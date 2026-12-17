"""Frozen checkpoint lineage and degraded reporting. Local IDs stay in local artifacts."""
import datetime as dt,hashlib,json,os,secrets
from pathlib import Path
import accounting_scope as s

def private_write(path,data):
    path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
    fd=os.open(path,os.O_WRONLY|os.O_CREAT|os.O_TRUNC|getattr(os,'O_NOFOLLOW',0),0o600)
    with os.fdopen(fd,'w',encoding='utf-8') as f:json.dump(data,f,ensure_ascii=False,indent=2);f.write('\n')
    if os.name=='posix':path.chmod(0o600)

def checkpoint_sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()

def save_binding(path,project,candidates,marker=None,call_id=None,weekly_start=None):
    base=json.loads(path.read_text(encoding='utf-8'))
    record={'checkpoint_sha256':checkpoint_sha(path),'task':base['task'],'start':base['start'],'tariff_sha256':base.get('tariff_sha256'),'project':str(project.resolve()),'candidates':candidates,'marker':marker,'call_id':call_id,'weekly_start':weekly_start or []}
    record['begin_receipt']={'version':1,'nonce':secrets.token_hex(32),'checkpoint_sha256':record['checkpoint_sha256'],'start':base['start'],'task':base['task'],'marker':marker,'project_sha256':hashlib.sha256(record['project'].encode()).hexdigest()}
    side=path.with_name(path.name+'.binding.json')
    if side.exists():raise ValueError('original binding already frozen')
    private_write(side,record);return record

def load_binding(path,project):
    side=path.with_name(path.name+'.binding.json')
    if not side.exists():return None
    record=json.loads(side.read_text(encoding='utf-8'));base=json.loads(path.read_text(encoding='utf-8'))
    if record.get('checkpoint_sha256')!=checkpoint_sha(path) or record.get('task')!=base['task'] or record.get('start')!=base['start'] or record.get('tariff_sha256')!=base.get('tariff_sha256') or record.get('project')!=str(project.resolve()):raise ValueError('original binding lineage mismatch')
    return record

def check_candidates(original,current):
    for key in ('session_id','turn_id'):
        if current.get(key) and original.get(key) and current[key]!=original[key]:raise ValueError('RUNTIME_ID_CONFLICT: original '+key+' differs')
    if current.get('reason_code') in {'RUNTIME_ID_CONFLICT','RUNTIME_ID_INVALID'}:raise ValueError(current['reason_code'])

def claim_turn(path,project,identity):
    if not identity.get('task_scope_linked') or not identity.get('turn_verified'):return
    key=hashlib.sha256((str(project.resolve())+'\0'+identity['root']+'\0'+identity['turn_id']).encode()).hexdigest()
    directory=project/'docs/reports/traces/.native-turn-claims';directory.mkdir(parents=True,exist_ok=True)
    claim=directory/(key+'.json');record={'checkpoint_sha256':checkpoint_sha(path),'task':json.loads(path.read_text())['task'],'checkpoint_path_sha256':hashlib.sha256(str(path.resolve()).encode()).hexdigest()}
    try:
        fd=os.open(claim,os.O_WRONLY|os.O_CREAT|os.O_EXCL|getattr(os,'O_NOFOLLOW',0),0o600)
    except FileExistsError:
        if json.loads(claim.read_text())!=record:raise ValueError('TURN_ALREADY_CLAIMED: original turn belongs to another checkpoint')
        return
    with os.fdopen(fd,'w',encoding='utf-8') as f:json.dump(record,f)


def load_checkpoint(path,task):
    if not path.is_file():raise ValueError('CHECKPOINT_NOT_CREATED: begin checkpoint missing')
    raw=path.read_bytes();base=json.loads(raw);s.stamp(base['start'])
    if base.get('task')!=task:raise ValueError('checkpoint task mismatch')
    if base.get('tariff_sha256'):
        snapshot=Path(base.get('rates_snapshot',''))
        if not snapshot.is_file():raise ValueError('checkpoint frozen tariff snapshot missing')
        if s.digest(json.loads(snapshot.read_text(encoding='utf-8')))!=base['tariff_sha256']:raise ValueError('checkpoint frozen tariff snapshot changed')
    result=dict(base);proof=path.with_name(path.name+'.identity.jsonl')
    if proof.exists():
        if proof.stat().st_size>1048576:raise ValueError('checkpoint proof history cap')
        for line in proof.read_text(encoding='utf-8').splitlines():
            e=json.loads(line)
            if e.get('checkpoint_sha256')!=hashlib.sha256(raw).hexdigest() or e.get('task')!=task or e.get('start')!=base['start'] or e.get('tariff_sha256')!=base.get('tariff_sha256'):raise ValueError('checkpoint proof lineage mismatch')
            identity=e['identity']
            if not identity.get('root') or not identity.get('native_id_verified'):raise ValueError('unverified checkpoint proof')
            if result.get('root') and result['root']!=identity['root']:raise ValueError('checkpoint root binding conflict')
            result['root']=identity['root'];result['identity']=identity
            if e.get('turn_id'):result['turn_id']=e['turn_id']
    observations=path.with_name(path.name+'.observations.json')
    if observations.exists():
        observed=json.loads(observations.read_text(encoding='utf-8'))
        if observed.get('checkpoint_sha256')!=hashlib.sha256(raw).hexdigest():raise ValueError('weekly observation checkpoint mismatch')
        result['weekly_start']=observed.get('weekly_start',[])
    return result

def bind_checkpoint(path,checkpoint,identity,turn_id=None):
    """Append a corroborated refinement; frozen base checkpoint bytes never change."""
    if not identity.get('root') or not identity.get('native_id_verified'):return
    base=json.loads(path.read_text(encoding='utf-8'))
    if checkpoint.get('root') and checkpoint['root']!=identity['root']:raise ValueError('checkpoint root binding conflict')
    if checkpoint.get('turn_id') and turn_id and checkpoint['turn_id']!=turn_id:raise ValueError('checkpoint turn binding conflict')
    proof=path.with_name(path.name+'.identity.jsonl')
    if proof.exists() and proof.stat().st_size>1048576:raise ValueError('checkpoint proof history cap')
    # No repeated append for the same scope/turn/provenance.
    previous=load_checkpoint(path,base['task'])
    if previous.get('identity')==identity and previous.get('turn_id')==turn_id:return
    record={'task':base['task'],'start':base['start'],'tariff_sha256':base.get('tariff_sha256'),'checkpoint_sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'identity':identity,'turn_id':turn_id,'observed_at':dt.datetime.now(dt.timezone.utc).isoformat()}
    flags=os.O_WRONLY|os.O_APPEND|os.O_CREAT|getattr(os,'O_NOFOLLOW',0)
    fd=os.open(proof,flags,0o600)
    with os.fdopen(fd,'a',encoding='utf-8') as f:f.write(json.dumps(record,ensure_ascii=False)+'\n')
    if os.name=='posix':proof.chmod(0o600)

def flags(checkpoint=None,identity=None,data=None):
    total=(data or {}).get('total',{})
    return {'checkpoint_created':checkpoint is not None,'native_root_identified':bool((identity or {}).get('root')),
            'root_observed':bool((identity or {}).get('root')),'root_verified':bool((identity or {}).get('root_verified')),'turn_observed':bool((identity or {}).get('turn_id')),'turn_verified':bool((identity or {}).get('turn_verified')),'task_scope_linked':bool((identity or {}).get('task_scope_linked')),'usage_records_observed':bool((identity or {}).get('usage_observed')) or total.get('model_call_count',{}).get('value') not in (None,0), 'usage_observed':bool((identity or {}).get('usage_observed')) or total.get('model_call_count',{}).get('value') not in (None,0), 'usage_attributed':bool((identity or {}).get('task_scope_linked')) and total.get('model_call_count',{}).get('value') not in (None,0),
            'usage_complete':bool(total) and all(not total.get(k,{}).get('partial',True) for k in ['in','cached_in','out','model_call_count']),
            'model_execution_reported':bool((data or {}).get('cost_coverage',{}).get('model_basis_counts',{}).get('execution_reported')),'weekly_start_observed':bool((checkpoint or {}).get('weekly_start')),'weekly_end_observed':bool((data or {}).get('weekly_allowance',{}).get('end')),'tariff_snapshot_preserved':bool((checkpoint or {}).get('tariff_sha256') or (data or {}).get('tariff_sha256')),'tariff_known':bool((data or {}).get('cost_coverage',{}).get('priced_records')),'weekly_observation_available':bool((data or {}).get('weekly_allowance',{}).get('usage_percent') is not None)}


def write_unknown(out,task,reason,start=None,end=None,identity=None,participants=None,rates=None,reporting=None,execution_error=None):
    import agent_activity as a
    out.mkdir(parents=True,exist_ok=True);data=a.unknown_summary(task,reason,participants)
    data.update(scope={'root':(identity or {}).get('root'),'start':start,'end':end,'boundary':'known calendar window only; attribution unknown'},identity=identity,stages=flags(identity=identity))
    if execution_error: data['execution_error']=execution_error
    if rates is not None:
        data['tariff_sha256']=s.digest(rates)
        snap=out/'rates_snapshot.json'
        if snap.exists() and json.loads(snap.read_text(encoding='utf-8'))!=rates:raise ValueError('frozen output tariff mismatch')
        private_write(snap,rates)
    if reporting:
        data['mode']='reporting';data['reporting']={'chair_only_status':'UNKNOWN','measurement_status':'partial-tail','elapsed_seconds':(s.stamp(end)-s.stamp(start)).total_seconds(),'calendar_only':True,'upstream_reason':reason,'final_tail':'NOT_OBSERVABLE'}
    data['diagnostic_evidence']=['activity.json']+(['collection_status.json'] if (out/'collection_status.json').is_file() else [])
    private_write(out/'activity.json',data)
    text=a.render(data)
    if reporting:text=text.replace('## Activity summary','## Reporting overhead',1)+'\nCalendar elapsed only; active time/cost unknown; partial-tail.\n'
    (out/'activity.md').write_text(portable_report(text,data),encoding='utf-8');return data

def portable_report(text,data=None):
    """Human reports use stable hashes for native identities and physical paths."""
    import re
    values=[]
    if data:
        values.extend(str(r.get('agent','')) for r in data.get('rows',[]) if r.get('identity_basis')!='recorded_handoff')
        values.extend(str(x) for x in [(data.get('identity') or {}).get('root'),data.get('scope',{}).get('root')] if x)
    for value in sorted(set(values),key=len,reverse=True):
        if value:
            alias='native#'+hashlib.sha256(value.encode()).hexdigest()[:12]
            text=re.sub(r'\['+re.escape(value[:8])+r'[^\]]*\]', '['+alias+']',text)
            text=text.replace(value,alias)
    text=re.sub(r'\b[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}\b',lambda m:'native#'+hashlib.sha256(m[0].encode()).hexdigest()[:12],text)
    text=re.sub(r'(?<![\w:])(?:/[A-Za-z0-9_.-]+){2,}|[A-Za-z]:[\\/][^\s`|]+',lambda m:'path#'+hashlib.sha256(m[0].encode()).hexdigest()[:12],text)
    return text
