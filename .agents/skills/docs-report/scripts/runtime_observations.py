"""Bounded metadata adapters. No prompts, commands, inferred resets or permissions."""
import datetime as dt,hashlib,json,re
from pathlib import Path
UNKNOWN='NOT_OBSERVABLE'
FIELDS={'fork_mode','parent_id','sandbox_policy','approval_policy','permission_profile','auto_review','slot_state'}
def fact(value=None,basis='unknown',evidence_ref=None,status=None):
 return {'value':value,'basis':basis,'status':status or ('unknown' if value is None else 'observed'),'evidence_ref':evidence_ref}
def bounded(value):
 # Policies may have a type tag; omit paths, allowlists and arbitrary nested data.
 if isinstance(value,dict):value=value.get('type')
 return value if isinstance(value,str) and re.fullmatch(r'[A-Za-z0-9_.:/-]{1,100}',value) else None
def source_ref(thread,index):
 return Path(thread.get('path','native-rollout')).name+'#L'+str(index+1)
def extract(thread,start,end):
 def timestamp(s):return dt.datetime.fromisoformat(s.replace('Z','+00:00'))
 lo,hi=timestamp(start),timestamp(end);policies={};events=[]
 for i,rec in enumerate(thread.get('records',[])):
  try:when=timestamp(rec['timestamp'])
  except (KeyError,ValueError,TypeError):continue
  if when>hi:continue
  p=rec.get('payload',{});p=p if isinstance(p,dict) else {};ref=source_ref(thread,i)
  if rec.get('type') in {'session_meta','turn_context'}:
   for f in ('sandbox_policy','approval_policy','permission_profile','auto_review'):
    val=bounded(p.get(f))
    if val is not None:policies[f]=fact(val,'configured',ref,'configured')
   # Explicit effective fields only; configured policy is not effective policy.
   for f in ('sandbox_policy','approval_policy','fork_mode','slot_state'):
    key='fork_turns_effective' if f=='fork_mode' else 'effective_'+f
    val=bounded(p.get(key))
    if val is not None:policies['effective_'+f]=fact(val,'native_rollout',ref)
  if when<=lo:continue
  kind=None
  if rec.get('type')=='compacted' or (rec.get('type')=='event_msg' and p.get('type')=='context_compacted'):kind='compaction'
  elif rec.get('type')=='event_msg' and p.get('type') in {'task_started','task_complete'}:kind=p['type']
  if kind:
   item={'kind':kind,'timestamp':rec['timestamp'],'basis':'native_rollout','evidence_ref':ref,'turn_id':bounded(p.get('turn_id'))}
   if kind=='compaction':
    for label,indices in [('usage_before_ref',range(i-1,-1,-1)),('usage_after_ref',range(i+1,len(thread['records'])))]:
     item[label]=None
     for j in indices:
      near=thread['records'][j]
      if near.get('type')=='event_msg' and near.get('payload',{}).get('type')=='token_count':
       try:within=timestamp(near['timestamp'])<=hi
       except (KeyError,ValueError):within=False
       if within:item[label]=source_ref(thread,j)
       break
   events.append(item)
 return policies,events

def adapter_events(path,task,ids,start,end):
 """Explicit adapter envelope, not arbitrary nested native/tool JSON.

 The caller supplies normalized, source-backed observations. This does not
 authenticate a provider nor establish host support. Provenance says adapter.
 """
 if path is None:return []
 lo=dt.datetime.fromisoformat(start.replace('Z','+00:00'));hi=dt.datetime.fromisoformat(end.replace('Z','+00:00'));result=[]
 for line in path.read_text(encoding='utf-8').splitlines():
  if not line.strip():continue
  item=json.loads(line)
  allowed={'schema','task','runtime_id','event_id','timestamp','kind','evidence_ref','field','value','operation_class','target_hash','channel','coverage_start','coverage_end'}
  if not isinstance(item,dict) or set(item)-allowed or item.get('schema')!='runtime-observation-1.0':raise ValueError('invalid normalized runtime adapter envelope')
  if item.get('task')!=task:continue
  if item.get('runtime_id') not in ids:raise ValueError('runtime adapter ID outside task scope')
  if not bounded(item.get('event_id')) or not isinstance(item.get('evidence_ref'),str) or not item['evidence_ref'] or len(item['evidence_ref'])>300 or '\n' in item['evidence_ref']:raise ValueError('runtime adapter needs bounded stable ID and source ref')
  when=dt.datetime.fromisoformat(item['timestamp'].replace('Z','+00:00'))
  if when.tzinfo is None:raise ValueError('runtime adapter timestamp needs timezone')
  if not lo<when<=hi:continue
  kind=item.get('kind')
  if kind not in {'policy','approval_request','telemetry_coverage','fork','release_confirmed','close_observed','slot','compaction','task_started','task_complete'}:raise ValueError('unsupported runtime adapter kind')
  if kind=='approval_request':
   if item.get('operation_class') not in {'workspace_write','process_exec','network','other'} or not re.fullmatch(r'[a-f0-9]{64}',str(item.get('target_hash'))):raise ValueError('approval requires operation class and SHA-256 target hash; no command/target text')
  elif kind=='telemetry_coverage':
   if item.get('channel')!='approval' or item.get('value') not in {'complete','partial','unavailable'}:raise ValueError('invalid approval coverage')
   if item['value']=='complete' and (item.get('coverage_start')!=start or item.get('coverage_end')!=end):raise ValueError('complete approval coverage must match collected interval')
  elif kind=='policy':
   if item.get('field') not in FIELDS or bounded(item.get('value')) is None:raise ValueError('invalid observed policy')
  elif kind=='slot' and bounded(item.get('value')) is None:raise ValueError('invalid observed slot state')
  elif kind=='fork' and item.get('value') not in {'none','all','default'}:raise ValueError('invalid effective fork')
  result.append(dict(item,basis='native_adapter_reported'))
 return result

def attach(data,threads,events=None):
 for row in data['rows']:
  policies,native=extract(threads[row['agent']],data['scope']['start'],data['scope']['end'])
  selected=[e for e in (events or []) if e['runtime_id']==row['agent']];seen={};issues=[];accepted=[]
  for event in selected:
   key=event['event_id']
   if key in seen:
    if seen[key]!=event:issues.append({'kind':'conflicting_adapter_event','event_id':key})
    continue
   seen[key]=event;accepted.append(event)
  bad={i['event_id'] for i in issues};accepted=[e for e in accepted if e['event_id'] not in bad]
  accepted.sort(key=lambda e:(e['timestamp'],e['event_id']))
  coverage='unavailable';approval=[];release=fact();fork=policies.get('effective_fork_mode',fact());slots=fact();close=fact()
  for e in accepted:
   f=lambda val:fact(val,e['basis'],e['evidence_ref'])
   if e['kind']=='policy':
    policies['effective_'+e['field']]=f(e['value'])
    if e['field']=='fork_mode':fork=f(e['value'])
    if e['field']=='parent_id' and row.get('parent_id') is not None and row['parent_id']!=e['value']:issues.append({'kind':'native_parent_discrepancy','event_id':e['event_id']})
   elif e['kind']=='fork':fork=f(e['value'])
   elif e['kind']=='release_confirmed':release=f(True);release['status']='confirmed'
   elif e['kind']=='close_observed':close=f(True)
   elif e['kind']=='slot':slots=f(bounded(e.get('value')))
   elif e['kind']=='telemetry_coverage':coverage=e['value']
   elif e['kind']=='approval_request':approval.append(e)
  groups={}
  for e in approval:
   key=e['operation_class']+':'+e['target_hash'];groups[key]=groups.get(key,0)+1
  count=len(approval) if approval or coverage=='complete' else None
  row['runtime_observations']={'policies':policies,'fork_effective':fork,'release_confirmed':release,'close_observed':close,'slot_state':slots,'events':native+accepted,'issues':issues,
   'approval_interruptions':{'value':count,'partial':coverage!='complete' or bool(issues),'coverage':coverage,'status':'observed' if count is not None else UNKNOWN,'repeated_target_class':sum(max(0,n-1) for n in groups.values()),'repeated_groups':[{'key':k,'count':v} for k,v in groups.items() if v>1]},
   'compaction_status':'observed' if any(e['kind']=='compaction' for e in native+accepted) else UNKNOWN}
  row['observed_parent_relation']=fact(row.get('parent_id'),'native_rollout' if row.get('parent_id') is not None else 'unknown',Path(threads[row['agent']].get('path','native-rollout')).name+'#session_meta' if row.get('parent_id') is not None else None)
  row['native_lifecycle_status']=next((e['kind'] for e in reversed(native) if e['kind'] in {'task_started','task_complete'}),None)
  row['fork_turns_observed']=fork['value']
  row['release_confirmed']=release
 data['runtime_observability']={'adapter':'explicit bounded envelope; native host coverage not certified','approval_status':'observed' if any(r['runtime_observations']['approval_interruptions']['value'] is not None for r in data['rows']) else UNKNOWN,'compaction_status':'observed' if any(r['runtime_observations']['compaction_status']=='observed' for r in data['rows']) else UNKNOWN}
 return data

def render(data):
 if 'runtime_observability' not in data:return ''
 rows=data['rows'];observations=[r.get('runtime_observations',{}).get('approval_interruptions',{'value':None,'partial':True}) for r in rows];known=[o['value'] for o in observations if o['value'] is not None]
 partial=any(o['partial'] for o in observations)
 count=str(sum(known))+(' observed / partial coverage' if partial else '') if known else UNKNOWN
 lines=['','Runtime / permissions: approval interruptions '+count+'. Compaction '+data['runtime_observability']['compaction_status']+'. Configured/requested policies do not prove effective permissions.']
 incidents=data.get('runtime_incidents',[])
 for i in incidents[:8]:lines.append('- User/Chair reported runtime incident: '+str(i.get('reason','unknown')).replace('|','\\|')+' (not native event count).')
 lines.append('Fork/release/slot evidence and per-thread sandbox/approval provenance remain in activity.json; completion is not release.')
 return '\n'.join(lines)+'\n'
