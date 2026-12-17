"""Account weekly-window observations. No polling, credentials or allocation by tokens."""
from decimal import Decimal, InvalidOperation
from datetime import datetime, timezone
WEEK=10080

def number(value):
    if isinstance(value,bool) or not isinstance(value,(str,int,float,Decimal)):raise ValueError('invalid numeric observation')
    try:v=Decimal(str(value))
    except InvalidOperation as e:raise ValueError('invalid numeric observation') from e
    if not v.is_finite():raise ValueError('nonfinite observation')
    return v

def observed_time(value):
    if not isinstance(value,str):raise ValueError('missing observation timestamp')
    v=datetime.fromisoformat(value.replace('Z','+00:00'))
    if v.tzinfo is None:raise ValueError('observation timestamp needs timezone')
    return v

def snapshots(payload, at, source, account_key=None, precision=None):
    """Normalize documented account/rateLimits/read or token_count rate_limits payloads.

    account_key must be a non-secret local stable identity; absence prevents certified attribution, not observed arithmetic.
    precision is the declared observation step in percent (e.g. 1), never inferred.
    """
    observed_time(at)
    if not isinstance(payload,dict):raise ValueError('rate limits must be an object')
    if 'result' in payload:payload=payload['result']
    if not isinstance(payload,dict):raise ValueError('rate limits result must be an object')
    limits=payload.get('rateLimitsByLimitId',payload.get('rate_limits_by_limit_id'))
    if limits is None:
        single=payload.get('rateLimits',payload.get('rate_limits',payload))
        if not isinstance(single,dict):raise ValueError('missing rate limits')
        limits={single.get('limitId',single.get('limit_id')):single}
    if not isinstance(limits,dict):raise ValueError('limit buckets must be an object')
    if account_key is not None and (not isinstance(account_key,str) or not account_key.strip()):raise ValueError('account key must be a non-secret stable string')
    output=[]
    for key,limit in limits.items():
        if not isinstance(limit,dict):raise ValueError('invalid limit bucket')
        bucket=limit.get('limitId',limit.get('limit_id',key))
        plan=limit.get('planType',limit.get('plan_type'))
        if bucket is not None and (not isinstance(bucket,str) or not bucket.strip()):raise ValueError('invalid bucket identity')
        if plan is not None and (not isinstance(plan,str) or not plan.strip()):raise ValueError('invalid plan identity')
        for window_name in ('primary','secondary'):
            w=limit.get(window_name)
            if w is None:continue
            if not isinstance(w,dict):raise ValueError('invalid limit window')
            duration=w.get('windowDurationMins',w.get('window_minutes'))
            if duration!=WEEK:continue
            used=number(w.get('usedPercent',w.get('used_percent')))
            if not 0<=used<=100:raise ValueError('used percent outside 0..100')
            reset=w.get('resetsAt',w.get('resets_at'))
            if isinstance(reset,bool) or not isinstance(reset,(int,float)) or not number(reset)>0:raise ValueError('invalid window reset')
            step=None if precision is None else number(precision)
            if step is not None and not 0<step<=100:raise ValueError('invalid precision step')
            output.append({'observed_at':at,'source':source,'account_key':account_key,'bucket':bucket,'plan':plan,'window_minutes':WEEK,'resets_at':reset,'used_percent':str(used),'remaining_percent':str(100-used),'precision_step':str(step) if step is not None else None,'status':'observed'})
    return output

def _compare(start,end,cost,load_scope='unknown'):
    result={'status':'unknown','reason':'missing start or end observation','start':start,'end':end,'usage_percent':None,'observed_usage_percent':None,'observed_percent_per_dollar':None,'account_continuity_confirmed':False,'cost':cost,'percent_per_dollar':None,'scope':'account weekly bucket; task cost','load_scope':load_scope,'calibration_eligible':False}
    if not start or not end:return result
    for field in ('bucket','plan','window_minutes','resets_at'):
        if start.get(field) is None or end.get(field) is None or start[field]!=end[field]:
            result['reason']='missing or changed '+field;return result
    if start.get('account_key') is not None and end.get('account_key') is not None and start['account_key']!=end['account_key']:
        result['reason']='changed account_key';return result
    continuity=start.get('account_key') is not None and start.get('account_key')==end.get('account_key')
    result['account_continuity_confirmed']=continuity
    if start['window_minutes']!=WEEK:result['reason']='not a weekly window';return result
    try:
        a,b=observed_time(start['observed_at']),observed_time(end['observed_at'])
        reset=datetime.fromtimestamp(float(end['resets_at']),timezone.utc)
        if a>=b or b>=reset:result['reason']='reversed observations or reset crossed';return result
        u,v=number(start['used_percent']),number(end['used_percent'])
        if not 0<=u<=v<=100:result['reason']='counter decreased or invalid';return result
        delta=v-u
        result['observed_usage_percent']=str(delta)
        steps=[number(x['precision_step']) for x in (start,end) if x.get('precision_step') is not None]
        if delta==0:
            result['reason']='no discernible change; precision '+('known' if len(steps)==2 else 'unknown');return result
        result.update(status='observed',reason='account-wide change; other workloads may be included',usage_percent=str(delta) if continuity else None,observed_usage_percent=str(delta),precision_note='source precision '+('/'.join(map(str,steps)) if len(steps)==2 else 'unknown')+'%; preserve observed decimals')
        if not continuity:result['reason']='observed arithmetic only; account continuity unconfirmed; other workloads may be included'
        if isinstance(cost,dict) and cost.get('value') is not None and not cost.get('partial',True) and number(cost['value'])>0:
            result['observed_percent_per_dollar']=str(delta/number(cost['value']))
            result['percent_per_dollar']=result['observed_percent_per_dollar'] if continuity else None
            result['calibration_eligible']=continuity and load_scope=='verified_isolated' and len(steps)==2
            result['ratio_resolution_hint']=str(max(steps)/number(cost['value'])) if len(steps)==2 else None
        return result
    except (ValueError,KeyError,OverflowError,InvalidOperation) as e:
        result.update(status='unknown',reason='invalid observation: '+str(e));return result

def select_pair(starts,ends,cost,load_scope='unknown'):
    if len(starts)==1 and len(ends)==1:return compare(starts[0],ends[0],cost,load_scope)
    return dict(compare(None,None,cost,load_scope),reason='missing or ambiguous weekly bucket; select one bucket explicitly')

def render(summary, scope_kind='TASK'):
    def pct(value):return '—' if value is None else format(number(value),'f')+'%'
    def remaining(which):
        s=summary.get(which)
        return pct(s.get('remaining_percent')) if s else '—'
    c=summary.get('cost') or {};n=c.get('value')
    amount='—'
    if n is not None:
        from agent_activity import cell
        amount=cell({'value':n,'partial':c.get('partial',True)},True)
    ratio=summary.get('observed_percent_per_dollar',summary.get('percent_per_dollar'))
    if ratio is not None:
        resolution=summary.get('ratio_resolution_hint')
        places=max(0,-number(resolution).adjusted()) if resolution else 2
        ratio='≈'+format(number(ratio).quantize(Decimal(1).scaleb(-places)),'f')+'%/$'
    else:ratio='—'
    if scope_kind not in {'TASK','SESSION'}:raise ValueError('unsupported weekly cost scope')
    scope_name='Account / SESSION estimate' if scope_kind=='SESSION' else 'Account / TASK cost'
    result=['','### Weekly allowance observations','','| Scope | Remaining at start | Remaining at end | Usage, % | Est.Cost $ | % / $ |','| --- | ---: | ---: | ---: | ---: | ---: |',f"| {scope_name} | {remaining('start')} | {remaining('end')} | {('≈' if not summary.get('account_continuity_confirmed',True) and summary.get('observed_usage_percent') is not None else '')+pct(summary.get('observed_usage_percent',summary.get('usage_percent')))} | {amount} | {ratio} |",'','Status: '+summary['status']+'. '+summary['reason']+'.']
    for k in ('start','end'):
        s=summary.get(k)
        if s:result.append(k+': '+s['observed_at']+'; '+s['source']+'; bucket '+str(s.get('bucket'))+'; reset '+str(s.get('resets_at'))+'; precision step '+str(s.get('precision_step'))+'%.')
    result.append('Arithmetic observation is separate from confirmed account continuity and project attribution. Unknown account does not prohibit division; confirmed account changes prohibit pairing.')
    if scope_kind=='TASK' or summary.get('ratio_resolution_hint') is not None:
        result.append('Ratio resolution hint: '+str(summary.get('ratio_resolution_hint'))+' %/$. Unknown precision uses an approximate display, not a precision claim.')
    result.append('Ratio uses unrounded dollars. '+('Verified isolated observation with known precision; calibration candidate, not a universal conversion.' if summary.get('calibration_eligible') else 'Mixed/unknown workload or unknown precision: NOT FOR CALIBRATION; account change is not project consumption.'))
    result.append('Do not sum overlapping '+scope_kind+' percentages or separate buckets. Missing observations are unknown, not zero.')
    return '\n'.join(result)+'\n'


def compare(start,end,cost,load_scope='unknown'):
    """Add arithmetic of comparable observations; never promote calibration."""
    result=_compare(start,end,cost,load_scope)
    result['illustrative_percent_per_dollar']=None
    observed=result.get('observed_usage_percent')
    if observed is not None and isinstance(cost,dict) and cost.get('value') is not None:
        amount=number(cost['value'])
        if amount>0:
            result['illustrative_percent_per_dollar']=str(number(observed)/amount)
    result['illustration_scope']='Arithmetic only; NOT calibration or TASK attribution; partial/account-wide inputs'
    return result
