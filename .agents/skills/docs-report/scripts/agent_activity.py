#!/usr/bin/env python3
"""Task-scoped recorded usage accounting. Stdlib only; no inferred token usage."""
import argparse
import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path


def attributed_records(calls, task, ids):
    """Return unique attributable records, unresolved flag and affected identities.

    Identity conflicts exclude the whole group; inherited/copied records are never
    counted. Shared by the summary and optional SESSION projections.
    """
    grouped = {}
    affected = set()
    unresolved = False
    for c in calls:
        if c.get('task') != task or c.get('kind', 'model') != 'model' or c.get('copied', False):
            continue
        basis = c.get('identity_basis', 'provider_response')
        key = (c.get('provider'), basis, c.get('snapshot_id') if basis == 'runtime_snapshot' else c.get('response_id'))
        if basis not in {'provider_response', 'runtime_snapshot'}: key = (None, None)
        if not all(isinstance(x, str) and x for x in key):
            unresolved = True
            affected.add(c.get('agent'))
            continue
        grouped.setdefault(key, []).append(c)
    selected = []
    for group in grouped.values():
        c = group[0]
        if any(g != c for g in group[1:]) or c.get('agent') not in ids:
            unresolved = True
            affected.update(g.get('agent') for g in group)
        else:
            selected.append(c)
    return selected, unresolved, affected


def price_components(c, rates):
    """Price one validated record in exact Decimal USD, or return None (unpriced).

    Cached tokens are within input. The same input multiplier applies to cached
    and uncached input; output has its own multiplier. No rounding occurs here.
    Missing provenance/tokens are unknown; malformed numbers fail closed.
    """
    if c.get('provider') == 'claude-code':
        import claude_pricing
        return claude_pricing.price_components(c, rates)
    inp, cached, out = (c.get(k) for k in ('input_tokens', 'cached_input_tokens', 'output_tokens'))
    if any(v is not None and (type(v) is not int or v < 0) for v in (inp, cached, out)):
        raise ValueError('token counts must be nonnegative integers or null')
    if cached is not None and inp is not None and cached > inp:
        raise ValueError('cached input exceeds input')
    tariff = rates.get(c.get('model'))
    if isinstance(tariff,dict) and tariff.get('provider') == 'anthropic':
        return None  # Claude requires its separate cache-write/mode components.
    if not (tariff and tariff.get('currency') == 'USD' and tariff.get('source_ref') and tariff.get('effective_date')
            and tariff.get('rate_id') and c.get('rate_id') == tariff.get('rate_id') and None not in (inp, cached, out)):
        return None
    if tariff.get('unit', 'per_million_tokens') != 'per_million_tokens': return None
    if c.get('model_basis', 'unspecified') not in {'unspecified', 'configured', 'execution_reported', 'unknown'}: return None
    if c.get('reasoning_basis', 'unspecified') not in {'unspecified', 'configured', 'execution_reported', 'unknown'}: return None
    vals = [Decimal(str(tariff[k])) for k in ('input_per_million', 'cached_input_per_million', 'output_per_million')]
    if any(not v.is_finite() or v < 0 for v in vals): raise ValueError('invalid tariff')
    long = tariff.get('long_context', {})
    threshold = long.get('above_input_tokens')
    if threshold is not None and (type(threshold) is not int or threshold < 0): raise ValueError('invalid long-context threshold')
    mi = Decimal(str(long.get('input_multiplier', 1))) if threshold is not None and inp > threshold else Decimal(1)
    mo = Decimal(str(long.get('output_multiplier', 1))) if threshold is not None and inp > threshold else Decimal(1)
    if any(not v.is_finite() or v < 0 for v in (mi, mo)): raise ValueError('invalid long-context multiplier')
    parts = {'uncached_input': Decimal(inp-cached)*vals[0]*mi/Decimal(1000000),
             'cached_input': Decimal(cached)*vals[1]*mi/Decimal(1000000),
             'output': Decimal(out)*vals[2]*mo/Decimal(1000000)}
    return dict(parts, total=sum(parts.values()), input_multiplier=mi, output_multiplier=mo)


def aggregate(rows, calls, task, rates):
    ids = [r.get('agent', r.get('role')) for r in rows]
    if len(set(ids)) != len(ids) or any(not i for i in ids):
        raise ValueError('rows need unique nonempty agent identities')
    stats = {i: {k: [] for k in ('in', 'cached_in', 'out', 'cost')} for i in ids}
    incomplete = {i: not r.get('usage_complete', False) for i, r in zip(ids, rows)}
    selected, unresolved, affected = attributed_records(calls, task, ids)
    for identity in affected:
        if identity in incomplete: incomplete[identity] = True
    by_agent = {identity: [] for identity in ids}
    for c in selected:
        by_agent[c['agent']].append(c)
        s = stats[c['agent']]
        def count(key):
            x = c.get(key)
            if x is not None and (type(x) is not int or x < 0):
                raise ValueError('token counts must be nonnegative integers or null')
            return x
        inp, out, cached = count('input_tokens'), count('output_tokens'), count('cached_input_tokens')
        if cached is not None and inp is not None and cached > inp: raise ValueError('cached input exceeds input')
        s['in'].append(inp); s['cached_in'].append(cached); s['out'].append(out)
        priced = price_components(c, rates)
        s['cost'].append(priced['total'] if priced else None)
    coverage={'priced_records':0,'unpriced_records':0,'priced_tokens':{'input_tokens':0,'cached_input_tokens':0,'output_tokens':0},'unpriced_known_tokens':{'input_tokens':0,'cached_input_tokens':0,'output_tokens':0},'unknown_reasons':{},'cache_cost_value':'0','model_basis_counts':{}}
    result = []
    for agent, row in zip(ids, rows):
        item = dict(row, agent=agent)
        assigned = by_agent[agent]
        for c,cost in zip(assigned,stats[agent]['cost']):
            priced=cost is not None
            coverage['priced_records' if priced else 'unpriced_records']+=1
            target=coverage['priced_tokens' if priced else 'unpriced_known_tokens']
            for key in target:
                if c.get(key) is not None:target[key]+=c[key]
            basis=c.get('model_basis','unspecified')
            coverage['model_basis_counts'][basis]=coverage['model_basis_counts'].get(basis,0)+1
            if not priced:
                why='missing exact tariff or provenance' if not rates.get(c.get('model')) else 'missing tokens or invalid tariff provenance'
                coverage['unknown_reasons'][why]=coverage['unknown_reasons'].get(why,0)+1
            else:
                cache=price_components(c,rates)['cached_input']
                coverage['cache_cost_value']=str(Decimal(coverage['cache_cost_value'])+cache)
        ordered = sorted(enumerate(assigned), key=lambda pair: (pair[1].get('timestamp', ''), pair[0]))
        ordered = [c for _, c in ordered]
        start_partial = incomplete[agent] or not row.get('start_usage_complete', False)
        first = ordered[0] if ordered else {}
        item['model_call_count'] = {'value': len(assigned) if assigned or not incomplete[agent] else None, 'partial': incomplete[agent]}
        item['first_input_tokens'] = {'value': first.get('input_tokens'), 'partial': start_partial or first.get('input_tokens') is None}
        item['first_cached_input_tokens'] = {'value': first.get('cached_input_tokens'), 'partial': start_partial or first.get('cached_input_tokens') is None}
        item['first_observed_timestamp'] = first.get('timestamp')
        item['turn_start_usage'] = []
        seen_turns = set()
        for c in ordered:
            turn = c.get('turn_id')
            if not turn or turn in seen_turns: continue
            seen_turns.add(turn)
            item['turn_start_usage'].append({'turn_id': turn, 'first_input_tokens': c.get('input_tokens'), 'first_cached_input_tokens': c.get('cached_input_tokens'), 'first_output_tokens': c.get('output_tokens'), 'timestamp': c.get('timestamp'), 'partial': incomplete[agent] or not c.get('turn_start_complete', False)})
        for field in ('model','reasoning','model_basis','reasoning_basis'):
            observed = sorted({str(c.get(field) or '—') for c in assigned})
            item[field] = ', '.join(observed) if observed else row.get(field, '—')
        for k, values in stats[agent].items():
            known = [v for v in values if v is not None]
            complete = not incomplete[agent] and len(known) == len(values)
            value = sum(known) if known or complete else None
            item[k] = {'value': str(value) if isinstance(value, Decimal) else value, 'partial': not complete}
        result.append(item)
    total = {}
    for k in ('in','cached_in','out','cost'):
        known = [Decimal(str(r[k]['value'])) for r in result if r[k]['value'] is not None]
        total[k] = {'value': str(sum(known)) if known else None, 'partial': unresolved or any(r[k]['partial'] for r in result)}
    coverage['unresolved_identity']=unresolved
    coverage['scope_complete']=bool(coverage['priced_records']) and not total['cost']['partial'] and not unresolved
    value=total['cost']['value']
    coverage['cache_cost_share']=str(Decimal(coverage['cache_cost_value'])/Decimal(value)) if value is not None and Decimal(value)>0 else None
    call_values = [r['model_call_count']['value'] for r in result if r['model_call_count']['value'] is not None]
    total['model_call_count'] = {'value': sum(call_values) if call_values else None, 'partial': unresolved or any(r['model_call_count']['partial'] for r in result)}
    return {'schema': 'activity-summary-1.6', 'cost_coverage':coverage, 'task': task, 'rows': result, 'total': total, 'unresolved': unresolved}


def apply_participants(data, participants):
    """Explicit display metadata, never a replacement for runtime identity or usage."""
    if not isinstance(participants, dict) or participants.get('task') != data['task']:
        raise ValueError('participants TASK mismatch')
    mapping = participants.get('agents', {})
    if not isinstance(mapping, dict): raise ValueError('participants agents must be an object keyed by runtime ID')
    rows = {r['agent']: r for r in data['rows']}
    if set(mapping) - set(rows): raise ValueError('participants contain IDs outside collected scope')
    fields = {'canonical_role', 'instance_name', 'contribution', 'result', 'parent_id', 'fork_turns_requested', 'fork_turns_observed', 'block', 'revision', 'lifecycle_status', 'lifecycle_evidence_ref'}
    staged = []
    for agent, values in mapping.items():
        if not isinstance(values, dict) or set(values) - fields:
            raise ValueError('participants allow display metadata only')
        if any(not isinstance(v, str) or not v.strip() or '\n' in v or '\r' in v for v in values.values()):
            raise ValueError('participant metadata must be nonempty single-line strings')
        staged.append((rows[agent], values))
    for row, values in staged:
        claims={k:v for k,v in values.items() if k in {'parent_id','fork_turns_requested','fork_turns_observed','lifecycle_status','lifecycle_evidence_ref'}}
        if claims: row['participant_lifecycle_claims']=claims
        row.update({k:v for k,v in values.items() if k not in claims})
    return data


def display_labels(rows):
    """Readable labels with collision-safe short IDs; keep full IDs in JSON."""
    bases = []
    for row in rows:
        role = row.get('canonical_role') or row.get('role')
        if role in {'Chair', 'chair', 'Chairman'}: role = 'Председатель'
        if role in {None, '', '—', 'default', 'unknown'}: role = 'Агент'
        name = row.get('instance_name')
        bases.append(str(role) + (' · ' + str(name) if name else ''))
    labels = []
    ids = [str(r['agent']) for r in rows]
    for row, base, identity in zip(rows, bases, ids):
        # An unnamed instance always needs a visible distinguishing identity.
        if not row.get('instance_name') or bases.count(base) > 1:
            size = 8
            while size < len(identity) and any(v != identity and v[:size] == identity[:size] for v in ids): size += 1
            base += ' [' + identity[:size] + ']'
        labels.append(base)
    return labels


def cell(x, money=False):
    value=x['value']
    if value is None: return '—'
    n=Decimal(str(value))
    if money:
        v='<$0.01' if 0 < n < Decimal('0.01') else '$'+format(n.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP), ',.2f').replace(',', "'")
    else:
        v=format((n/1000).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP), ',.1f').replace(',', "'")
        if 0 < n < 50: v='<0.1'
    return v + (' partial' if x['partial'] else '')


def render(data, assessment=None, session_mode=False):
    def esc(v): return str(v or ('UNKNOWN' if session_mode else '—')).replace('|','\\|').replace('\n',' ')
    out=['## Activity summary','',summary_paragraph(data, session_mode=session_mode).strip(),'','| Agent | Role / contribution | Result | Model | Reasoning | Est.Cost $ | Calls | First In, k | First Cached, k | In, k | Cached In, k | Out, k |','| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |']
    def metric(value, money=False):
        shown=cell(value,money)
        return 'UNKNOWN' if session_mode and shown=='—' else shown
    def calls(value):
        shown=count_cell(value)
        return 'UNKNOWN' if session_mode and shown=='—' else shown
    labels = display_labels(data['rows'])
    unknown = {'value': None, 'partial': True}
    for r, label in zip(data['rows'], labels):
        contribution = r.get('contribution',r.get('summary',r.get('purpose','—')))
        out.append('| '+' | '.join([esc(label),esc(str(r.get('canonical_role',r.get('role','')))+' / '+str(contribution)),esc(r.get('result',r.get('assessment','—'))),esc(r.get('model')),esc(r.get('reasoning')),metric(r['cost'],True),calls(r.get('model_call_count',unknown)),metric(r.get('first_input_tokens',unknown)),metric(r.get('first_cached_input_tokens',unknown)),metric(r['in']),metric(r.get('cached_in',unknown)),metric(r['out'])])+' |')
    t=data['total'];out.append('| **total** | | | | | '+metric(t['cost'],True)+' | '+calls(t.get('model_call_count',unknown))+' | '+('n/a' if session_mode else '—')+' | '+('n/a' if session_mode else '—')+' | '+metric(t['in'])+' | '+metric(t.get('cached_in',unknown))+' | '+metric(t['out'])+' |')
    out += session_diagnostics(data) if session_mode else activity_diagnostics(data)
    if any(len(r.get('turn_start_usage',[]))>1 for r in data['rows']): out += ['', 'Multi-turn agent starts are retained in activity.json/turn_start_usage.']
    if data['rows']:
        out += ['', 'Cached In is part of In, not additional input. '+('Display aliases only (native identities and usage attribution unknown):' if data.get('identity_basis')=='display_only_unattributed' else 'Runtime identities:')]
        out += ['- '+esc(label)+' → '+('participation key (handoff evidence): ' if r.get('identity_basis')=='recorded_handoff' else 'native/display identity: ')+'`'+str(r['agent']).replace('`','')+'`' for r,label in zip(data['rows'],labels)]
    if data.get('participants_status')=='complete_root_only':out+=['','No subagents used (complete scanned local source).']
    elif not data['rows']:out+=['','participants UNKNOWN; absent rows do not prove absence of subagents.']
    elif data.get('identity_basis')=='display_only_unattributed' and not any(r.get('participation_provenance') for r in data['rows']):out+=['','Native participants UNKNOWN; display aliases are not source-attributed handoff evidence.']
    elif data.get('participants_status')=='known_usage_unattributed':out+=['','Known participants shown above; native billing attribution remains UNKNOWN for handoff-only rows. Completeness of the entire participant roster is not established.']
    if data['unresolved']:out+=['','Attribution unresolved; totals cover only attributable recorded usage (partial).']
    if data.get('cost_coverage'):
        c=data['cost_coverage']
        if session_mode:
            out += session_cost_coverage(c)
        else:
            out+=['','Cost coverage: '+str(c['priced_records'])+' priced / '+str(c['unpriced_records'])+' unpriced assigned runtime usage records. Model basis: '+str(c['model_basis_counts'])+'. Configured identity is an estimate basis, not confirmed execution identity. Cached-input cost share (known priced subtotal): '+str(c['cache_cost_share'])+'.']
    if assessment:out+=['','**Chairman assessment:** '+assessment]
    import weekly_usage
    weekly=data.get('weekly_allowance') or weekly_usage.compare(None,None,data['total']['cost'])
    if session_mode and (not weekly.get('start') or not weekly.get('end')):
        weekly_text='\nWeekly allowance: UNKNOWN (no paired start/end observations; SESSION tokens do not establish weekly usage).\n'
    else:
        weekly_text=weekly_usage.render(weekly, scope_kind='SESSION' if session_mode else 'TASK')
    import runtime_observations
    return '\n'.join(out)+'\n'+weekly_text+runtime_observations.render(data)


def count_cell(x):
    if x.get('value') is None: return '—'
    return format(int(x['value']), ',').replace(',', "'") + (' partial' if x.get('partial') else '')


def render_reporting(data):
    # Same 12-column table; only Chair and Total are displayed in reporting scope.
    root = data['scope']['root']
    chair = next((r for r in data['rows'] if r['agent'] == root), None)
    shown = dict(data, rows=[chair] if chair else [])
    result = render(shown).replace('## Activity summary', '## Reporting overhead', 1)
    # Full collected JSON still retains other participants and attribution status.
    return result.replace('| **total** |', '| Total / reporting |') + '\nChair-only reporting: ' + data['reporting']['chair_only_status'] + '\nMeasurement: partial-tail; the current response and final tail may not yet be recorded. Full per-agent detail remains in JSON.\n'


def unknown_summary(task, reason, participants=None):
    """Canonical fallback with NULL totals, even when no records/identity are available."""
    participants=participants or {'task':task,'agents':{}}
    if participants.get('task')!=task:raise ValueError('participants TASK mismatch')
    rows=[{'agent':key,'role':'unknown','usage_complete':False} for key in participants.get('agents',{})]
    data=aggregate(rows,[],task,{})
    for row in [*data['rows'],data['total']]:
        for field in ['cost','in','cached_in','out','model_call_count','first_input_tokens','first_cached_input_tokens']:
            row[field]={'value':None,'partial':True}
    if rows:apply_participants(data,participants)
    apply_roster(data,participants)
    data['cost_coverage']['scope_complete']=False
    data['identity_basis']='display_only_unattributed';data['accounting_status']=reason;data['warnings']=[reason];data['assurance']='Unknown attribution; no fabricated numeric totals.'
    return data


def summary_paragraph(data, session_mode=False):
    """One human paragraph from exact available metrics; no second default table."""
    cost=data['total']['cost'];calls=data['total'].get('model_call_count',{'value':None,'partial':True})
    reason=data.get('accounting_status','recorded scope with stated limitations')
    scope=data.get('scope',{});window=str(scope.get('start') or 'UNKNOWN')+' → '+str(scope.get('end') or 'UNKNOWN')
    known=[r for r in data['rows'] if r['cost'].get('value') is not None]
    dominant=max(known,key=lambda r:Decimal(str(r['cost']['value']))) if known else None
    lead=('; largest known subtotal: '+display_labels([dominant])[0]) if dominant else ''
    period='SESSION window: ' if session_mode else 'Calendar window: '
    money=cell(cost,True); count=count_cell(calls)
    if session_mode:
        if money=='—':money='UNKNOWN'
        if count=='—':count='UNKNOWN'
    return 'Наблюдаемая оценка стоимости: '+money+'; записанные Calls: '+count+lead+'. '+period+window+'. '+reason+'. API-equivalent estimate, not subscription billing; unavailable values are unknown, not zero.\n'

def merge_participants_unknown(data, participants):
    """Known handoffs add display-only rows, never counters/models or complete totals."""
    if not isinstance(participants,dict) or participants.get('task')!=data['task'] or not isinstance(participants.get('agents',{}),dict):raise ValueError('participants TASK/mapping mismatch')
    present={r['agent'] for r in data['rows']};missing=set(participants.get('agents',{}))-present
    if missing:
        extra=unknown_summary(data['task'],'NO_ATTRIBUTABLE_USAGE',{'task':data['task'],'agents':{k:participants['agents'][k] for k in sorted(missing)}})
        data['rows'].extend(extra['rows'])
        for value in data['total'].values():value['partial']=True
        data['participants_status']='known_usage_unattributed'
        data['cost_coverage']['scope_complete']=False
    apply_participants(data,participants)
    apply_roster(data,participants)
    return data


def apply_roster(data, participants):
    """Evidence-backed participation is independent from native billing identity.

    participation_id is a supplied report-local key, never an invented native ID.
    Only an explicit exact native_agent_id can join a collected billing row.
    """
    roster = participants.get('roster', [])
    if not isinstance(roster, list): raise ValueError('participants roster must be a list')
    fields = {'participation_id', 'evidence_ref', 'native_agent_id', 'canonical_role', 'instance_name', 'contribution', 'result'}
    seen, native_seen, staged = set(), set(), []
    for entry in roster:
        if not isinstance(entry, dict) or set(entry)-fields or not {'participation_id','evidence_ref','canonical_role'} <= set(entry):
            raise ValueError('roster requires participation_id, evidence_ref, canonical_role; display fields only')
        if any(not isinstance(v,str) or not v.strip() or any(c in v for c in '\n\r`') for v in entry.values()):
            raise ValueError('roster metadata must be nonempty single-line strings without backticks')
        key, native = entry['participation_id'], entry.get('native_agent_id')
        if key in seen or native and native in native_seen: raise ValueError('duplicate roster identity')
        seen.add(key)
        if native: native_seen.add(native)
        row = next((r for r in data['rows'] if native and r['agent']==native and r.get('identity_basis')!='recorded_handoff'),None)
        if row is None and any(r['agent']==key for r in data['rows']):
            raise ValueError('roster key collides with native identity; supply explicit native_agent_id')
        staged.append((row,entry))
    for row,entry in staged:
        if row is None:
            row=aggregate([{'agent':entry['participation_id'],'role':entry['canonical_role'],'usage_complete':False}],[],data['task'],{})['rows'][0]
            row['identity_basis']='recorded_handoff'
            data['rows'].append(row)
            for value in data['total'].values(): value['partial']=True
            data['cost_coverage']['scope_complete']=False
            data['participants_status']='known_usage_unattributed'
        row['participation_provenance']={'class':'attributed_handoff','participation_id':entry['participation_id'],'evidence_ref':entry['evidence_ref']}
        row.update({k:v for k,v in entry.items() if k in {'canonical_role','instance_name','contribution','result'}})
    return data


def session_diagnostics(data):
    """Display only meaningful SESSION caveats; TASK identity evidence is inapplicable."""
    out=[]
    if data.get('scope',{}).get('coverage')=='partial':
        out+=['', 'SESSION coverage: partial; local native journals cannot certify the complete descendant tree. Totals are known recorded subtotals.']
    if data.get('warnings'):
        out+=['', 'Native source warnings: '+str(len(data['warnings']))+'; inspect activity.json for details.']
    return out


def session_cost_coverage(coverage):
    """Brief cost explanation; preserve full numeric precision in activity.json."""
    counts=coverage.get('model_basis_counts') or {}
    labels={'configured':'configured (not execution-confirmed)', 'execution_reported':'execution-reported', 'unknown':'unknown'}
    basis=', '.join(str(counts[key])+' '+labels.get(key,key) for key in sorted(counts)) or 'UNKNOWN'
    priced=coverage.get('priced_records',0)
    unpriced=coverage.get('unpriced_records',0)
    sentence='Cost coverage: '+str(priced)+' priced / '+str(unpriced)+' unpriced assigned usage records. Model basis: '+basis+'.'
    share=coverage.get('cache_cost_share')
    if share is not None:
        percent=(Decimal(str(share))*100).quantize(Decimal('0.1'),rounding=ROUND_HALF_UP)
        sentence+=' Cached-input share of priced estimated cost: '+format(percent,'.1f')+'%.'
    return ['',sentence]


def activity_diagnostics(data):
    """Compact accounting-only diagnostics; no native text, OS message or path dump."""
    identity=data.get('identity') or {}; stages=data.get('stages') or {}
    status=data.get('accounting_status','UNKNOWN')
    clean=status=='COMPLETE_RECORDED' and not data.get('warnings') and not data.get('execution_error') and data.get('cost_coverage',{}).get('scope_complete') and identity.get('task_scope_linked') is True and identity.get('coverage_limited') is not True
    if clean: return []
    def safe(value):
        if value is None: return 'UNKNOWN'
        if isinstance(value,bool): return str(value).lower()
        return str(value).replace('|','\\|').replace('`','').replace('\n',' ').replace('\r',' ')[:180]
    scope=data.get('scope') or {}
    window=data.get('mode') or scope.get('window') or 'primary interval'
    result=['', '**Activity diagnostics — '+safe(status)+' ('+safe(window)+')**',
            '- Stage '+safe(identity.get('stage_code'))+'; reason '+safe(identity.get('reason_code'))+'; diagnostic '+safe(identity.get('diagnostic_code'))+'.',
            '- Root '+safe(identity.get('root_verified'))+'; turn '+safe(identity.get('turn_verified'))+'; TASK link '+safe(identity.get('task_scope_linked'))+'; usage observed '+safe(identity.get('usage_observed',stages.get('usage_observed')))+'; attributed '+safe(stages.get('usage_attributed'))+'.',
            '- Scan complete '+safe(identity.get('scan_complete'))+'; coverage limited '+safe(identity.get('coverage_limited'))+'; boundary '+safe(scope.get('boundary'))+'.']
    errors=identity.get('errors') or []
    if errors:
        result.append('- Observed errors: '+', '.join(safe(e) for e in errors)+'. Limits: '+', '.join(safe(k)+'='+safe(v) for k,v in sorted((identity.get('limits') or {}).items()) if k in {'trace_bytes','trace_lines','trace_line_bytes'})+'.')
    if data.get('execution_error'): result.append('- CLI execution: '+safe(data['execution_error'])+'; this does not establish a native attribution cause.')
    evidence=[name for name in data.get('diagnostic_evidence',[]) if name in {'activity.json','collection_status.json'}]
    result += ['- Unverified metrics remain —; participation evidence does not establish native billing identity.',
               '- Evidence: '+(', '.join(evidence) if evidence else 'summary identity/stages; evidence file UNKNOWN')+'. Next: inspect the existing accounting evidence.']
    return result


def main():
    import sys
    for stream in (sys.stdout,sys.stderr):
        if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf-8')
    p=argparse.ArgumentParser();p.add_argument('--unknown-reason');p.add_argument('--row-json',action='append',default=[]);p.add_argument('--events');p.add_argument('--usage');p.add_argument('--rates');p.add_argument('--task',default='unknown');p.add_argument('--chairman-assessment');p.add_argument('--json-output');p.add_argument('--participants',type=Path);a=p.parse_args()
    rows=[json.loads(x) for x in a.row_json]
    if a.events:
        events=[json.loads(x) for x in Path(a.events).read_text(encoding='utf-8').splitlines() if x.strip()]
        mapped={}
        for e in events:
            if a.task!='unknown' and e.get('task',e.get('task_id'))!=a.task:continue
            if e.get('event') not in {'spawn_decision','handoff_assessment','fallback','repeat_call'}:continue
            agent=e.get('agent',e.get('agent_task',e.get('role')))
            if not agent:continue
            row=mapped.setdefault(agent,{'agent':agent,'role':e.get('role','—')})
            row.update(contribution=e.get('summary',e.get('reason',row.get('contribution','—'))),result=e.get('result',e.get('assessment',row.get('result','—'))))
        rows.extend(mapped.values())
    calls=[json.loads(x) for x in Path(a.usage).read_text(encoding='utf-8').splitlines() if x.strip()] if a.usage else []
    if calls and a.task=='unknown':p.error('--task is required for usage accounting')
    rates=json.loads(Path(a.rates).read_text(encoding='utf-8')) if a.rates else {}
    data=unknown_summary(a.task,a.unknown_reason) if a.unknown_reason else aggregate(rows,calls,a.task,rates)
    if a.participants and a.unknown_reason:
        data=unknown_summary(a.task,a.unknown_reason,json.loads(a.participants.read_text(encoding='utf-8')))
    elif a.participants: merge_participants_unknown(data,json.loads(a.participants.read_text(encoding='utf-8')))
    if a.json_output:Path(a.json_output).write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
    print(render(data,a.chairman_assessment),end='')
if __name__=='__main__':main()
