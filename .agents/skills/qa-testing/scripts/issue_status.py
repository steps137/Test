"""Optional bounded bug-witness validator; no product execution or witness authentication.

Issue/test/task/accounting statuses are separate. Source references and current
artifact identity are necessary declarations, not proof a runtime action occurred.
"""
import argparse,json,math
from pathlib import Path
STATUSES=('OPEN','PARTLY_FIXED','AWAITING_QA','CLOSED')
OBSERVABLE={'visual':{'rendered_observation','user_observation','ui_execution'},
            'interactive':{'ui_execution','user_observation'},
            'service':{'execution','user_observation'},
            'performance':{'dynamic_execution'}}

def action_result(action,evidence,artifact):
    """Evaluate declared action evidence on the current artifact; missing stays unknown."""
    if not action.get('id') or not action.get('gesture') or not action.get('expected'):
        raise ValueError('original action needs ID, gesture and expected outcome')
    channel=action.get('channel','interactive')
    if channel not in OBSERVABLE:raise ValueError('unsupported evidence channel')
    good=[]
    for e in evidence:
        if e.get('action')!=action['id'] or e.get('artifact')!=artifact:continue
        if not e.get('environment') or not e.get('evidence_ref') or not e.get('observed'):continue
        if e.get('kind') not in OBSERVABLE[channel] or e.get('oracle_valid') is not True:continue
        if channel=='performance':
            c=e.get('comparison',{});before=c.get('before',{});after=c.get('after',{})
            if not all(isinstance(before.get(k),str) and before[k].strip() and before[k]==after.get(k) for k in ['harness','surface','environment','recording_mode']):continue
            m=e.get('measurements',{});criterion=e.get('stop_criterion',{})
            metric=action.get('metric');unit=action.get('unit')
            if not isinstance(metric,str) or not metric.strip() or not isinstance(unit,str) or not unit.strip():continue
            if not isinstance(m,dict) or not isinstance(criterion,dict):continue
            if m.get('metric')!=metric or m.get('unit')!=unit or criterion.get('metric')!=metric or criterion.get('unit')!=unit:continue
            values=[m.get('before'),m.get('after'),criterion.get('maximum')]
            if not all(type(v) in (int,float) and math.isfinite(v) and v>=0 for v in values):continue
            # The declared criterion is a bounded maximum for this original metric, not an unrelated resource count.
            measured='works' if m['after']<=criterion['maximum'] else 'fails'
            if e.get('outcome')!=measured:continue
        if e.get('outcome') in {'works','fails'}:good.append(e)
    outcomes={e['outcome'] for e in good}
    if len(outcomes)>1:return {'outcome':'unknown','reason':'conflicting current observations; reconcile sources','refs':[e['evidence_ref'] for e in good]}
    return {'outcome':next(iter(outcomes),'unknown'),'reason':'structured current-action evidence' if outcomes else 'no sufficient current original-action evidence','refs':[e['evidence_ref'] for e in good]}

def assess(issue):
    """Derive original issue status and independent regression gate; never upgrade by build PASS."""
    if not issue.get('id') or not issue.get('original') or not issue.get('artifact') or not issue.get('actions'):
        raise ValueError('issue needs original ID/text/current artifact and mandatory actions')
    ids=[a.get('id') for a in issue['actions']]
    if len(set(ids))!=len(ids):raise ValueError('duplicate original action ID')
    results={a['id']:action_result(a,issue.get('evidence',[]),issue['artifact']) for a in issue['actions']}
    outcomes=[r['outcome'] for r in results.values()]
    if all(v=='works' for v in outcomes):status='CLOSED'
    elif 'works' in outcomes and 'fails' in outcomes:status='PARTLY_FIXED'
    elif 'fails' in outcomes or not issue.get('implemented',False):status='OPEN'
    else:status='AWAITING_QA'
    regressions={a['id']:action_result(a,issue.get('regression_evidence',[]),issue['artifact']) for a in issue.get('regression_actions',[])}
    regress_ok=all(r['outcome']=='works' for r in regressions.values())
    return {'id':issue['id'],'original':issue['original'],'artifact':issue['artifact'],'environments':sorted({str(e.get('environment')) for e in issue.get('evidence',[]) if e.get('artifact')==issue['artifact'] and e.get('evidence_ref')}),'status':status,'action_results':results,'regressions':regressions,
            'qa_gate':'PASS' if status=='CLOSED' and regress_ok else 'PARTIAL',
            'basis':'validated structured witnesses, not runtime authentication','blocker':issue.get('blocker'),
            'change':issue.get('change','unknown'),'next_step':issue.get('next_step','check unmet original action on current artifact')}

def validate_register(issues,expected_ids=None,claimed_counts=None):
    """Count unique original IDs and validate claims; ordinary non-bug TASKs need no register."""
    ids=[i.get('id') for i in issues]
    if len(set(ids))!=len(ids) or any(not i for i in ids):raise ValueError('unique original issue IDs required')
    if expected_ids is not None and (len(set(expected_ids))!=len(expected_ids) or set(ids)!=set(expected_ids)):
        raise ValueError('original issue inventory mismatch')
    rows=[assess(i) for i in issues];counts={s:sum(r['status']==s for r in rows) for s in STATUSES}
    if claimed_counts is not None and claimed_counts!=counts:raise ValueError('claimed counts differ from unique original IDs')
    return {'total':len(rows),'counts':counts,'issues':sorted(rows,key=lambda r:(r['status']=='CLOSED',STATUSES.index(r['status']),r['id']))}

def render_register(data):
    """Open-first compact human account; technical details and Activity follow separately."""
    if not data['issues']:return ''
    def esc(x):return str(x).replace('|','\\|').replace('\n',' ')
    text='Исходных замечаний: '+str(data['total'])+'. '+', '.join(s+'='+str(data['counts'][s]) for s in STATUSES)+'.\n\n'
    text+='| ID | Исходное действие | Состояние / граница | Изменение | Следующий шаг |\n| --- | --- | --- | --- | --- |\n'
    for r in data['issues']:
        residual='; '.join(k+': '+v['outcome']+' ('+v['reason']+')' for k,v in r['action_results'].items())
        if r['status']=='CLOSED':residual+='; artifact='+str(r['artifact'])+'; environment='+', '.join(r['environments'])+'; refs='+', '.join(ref for v in r['action_results'].values() for ref in v['refs'])
        text+='| '+' | '.join(esc(v) for v in [r['id'],r['original'],r['status']+'; '+residual+(('; '+str(r['blocker'])) if r['blocker'] else ''),r['change'],r['next_step']])+' |\n'
    return text

def main():
    p=argparse.ArgumentParser();p.add_argument('--register',type=Path,required=True);a=p.parse_args()
    raw=json.loads(a.register.read_text(encoding='utf-8'));data=validate_register(raw['issues'],raw.get('expected_ids'),raw.get('claimed_counts'))
    print(render_register(data))
if __name__=='__main__':main()
