#!/usr/bin/env python3
"""Read-only local Codex runtime accounting. Never exports prompts/tool arguments."""
import argparse,datetime as dt,hashlib,json,os
from pathlib import Path
import agent_activity
import weekly_usage
import runtime_observations
import accounting_scope
import task_accounting
import native_binding
FIELDS=('input_tokens','cached_input_tokens','output_tokens')
def stamp(value):
 if not isinstance(value,str):raise ValueError('missing timestamp')
 parsed=dt.datetime.fromisoformat(value.replace('Z','+00:00'))
 if parsed.tzinfo is None:raise ValueError('timestamps need timezone')
 return parsed

def nested(obj,key):
 if isinstance(obj,str):
  try:return nested(json.loads(obj),key)
  except ValueError:return None
 if isinstance(obj,dict):
  if key in obj:return obj[key]
  for value in obj.values():
   found=nested(value,key)
   if found is not None:return found
 if isinstance(obj,list):
  for value in obj:
   found=nested(value,key)
   if found is not None:return found
 return None

def scan(home, project=None, explicit=None, retain_missing=False):
 """Bounded metadata inventory and selected lineage records, never whole-file read_bytes.

 Source omissions remain errors/partial. Defaults:4096paths/32768entries,
 256KiB metadata,32MiB metadata total,16MiB per record,64MiB selected records,100000records. All records are parsed; oversized/unsupported records never count as safe skips.
 """
 paths,limited,_,skips=accounting_scope._paths_bounded(home/'sessions',4096,32768)
 errors=['native inventory incomplete'] if limited or skips else []
 metadata={};meta_bytes=0
 for path in paths:
  try:
   if meta_bytes>=33554432:errors.append('native metadata total cap');break
   with path.open('rb') as stream:first_line=stream.readline(min(262145,33554432-meta_bytes+1))
   meta_bytes+=len(first_line)
   if len(first_line)>262144 or meta_bytes>33554432:errors.append('native metadata byte cap');continue
   first=json.loads(first_line);data=first.get('payload') if isinstance(first,dict) else None
   if not isinstance(data,dict) or first.get('type')!='session_meta' or not isinstance(data.get('id'),str):errors.append('unsupported native metadata');continue
   tid=data['id']
   if tid in metadata:raise ValueError('duplicate rollout identity')
   metadata[tid]={'meta':data,'parent':accounting_scope._parent(data),'path':path,'created':first.get('timestamp') or data.get('timestamp')}
  except (OSError,UnicodeError,StopIteration,json.JSONDecodeError,RecursionError):errors.append('unreadable native metadata');continue
 if project is not None:
  root=select(metadata,project,explicit);selected=descendants(metadata,root)
  for tid in list(selected):
   parent=metadata[tid]['parent'];seen=set()
   while parent in metadata:
    if parent in seen:raise ValueError('cyclic parent metadata')
    seen.add(parent);selected.add(parent);parent=metadata[parent]['parent']
 else:selected=set(metadata)
 threads={};total_bytes=0;total_records=0
 for tid in sorted(selected):
  row=metadata[tid];records=[];broken=False;path=row['path']
  try:
   with path.open('rb') as stream:
    while True:
     if total_bytes>=67108864 or total_records>=100000:broken=True;errors.append('selected trace resource cap');break
     line=stream.readline(min(16777217,67108864-total_bytes+1))
     if not line:break
     total_bytes+=len(line);total_records+=1
     if len(line)>16777216 or total_bytes>67108864:broken=True;errors.append('selected trace byte cap');break
     if not line.strip():continue
     try:record=json.loads(line)
     except (ValueError,UnicodeError,RecursionError):broken=True;continue
     if not isinstance(record,dict) or not isinstance(record.get('payload'),dict):broken=True;continue
     records.append(record)
  except (OSError,UnicodeError):
   errors.append('unreadable selected native trace')
   if not retain_missing:continue
   broken=True;records=[]
  meta=next((x for x in records if x.get('type')=='session_meta'),None)
  if not meta:
   if not retain_missing:continue
   meta={'type':'session_meta','timestamp':row['created'],'payload':row['meta']};records=[meta];broken=True
  data=meta['payload']
  if data.get('id')!=tid:raise ValueError('native metadata changed during collection')
  threads[tid]={'meta':data,'path':str(path),'records':records,'created':meta.get('timestamp') or data.get('timestamp'),'broken':broken,'parent':row['parent']}
 return threads,errors


def select(threads,project,explicit=None):
 if explicit:
  if explicit not in threads:raise ValueError('requested session not found')
  return explicit
 roots=[i for i,t in threads.items() if not t['parent'] and not nested(t['meta'].get('source'),'subagent') and Path(t['meta'].get('cwd','/')).resolve()==project]
 if len(roots)!=1:raise ValueError('session selection ambiguous or missing; pass --session-id. Candidates: '+', '.join(roots))
 return roots[0]

def descendants(threads,root):
 ids={root}
 while True:
  more={i for i,t in threads.items() if t['parent'] in ids and 'guardian' not in str(t['meta'].get('source','')).lower()}
  if more<=ids:return ids
  ids|=more

def scope(threads,root,turn):
 starts=[];ends=[]
 for rec in threads[root]['records']:
  p=rec.get('payload',{})
  if rec.get('type')=='event_msg' and p.get('turn_id')==turn:
   if p.get('type')=='task_started':starts.append(rec['timestamp'])
   if p.get('type')=='task_complete':ends.append(rec['timestamp'])
 if len(starts)!=1 or len(ends)>1:raise ValueError('runtime turn boundaries missing or ambiguous')
 return starts[0],ends[0] if ends else None

def inherited_prefix(threads, tid):
 """Recognize only a coherent replay prefix from an ancestor before child spawn.

 Two distinct cumulative snapshots are required without stable request identity.
 A single matching snapshot is ambiguous: exclude it with incomplete coverage.
 No timestamp proximity or model mismatch alone is evidence of ownership.
 """
 def request_identity(rec):
  p=rec.get('payload',{});info=p.get('info',{})
  for key in ('response_id','request_id'):
   value=p.get(key) or info.get(key)
   if isinstance(value,str) and value:return key,value
  return None
 t=threads[tid];parent=t['parent'];ancestry=set();ancestor=[]
 created=stamp(t['created'])
 while parent in threads:
  if parent in ancestry:raise ValueError('cyclic parent metadata')
  ancestry.add(parent);items=[]
  for rec in threads[parent]['records']:
   p=rec.get('payload',{})
   if p.get('type')!='token_count' or not p.get('info'):continue
   try:
    if stamp(rec.get('timestamp'))>created:continue
   except ValueError:continue
   key=json.dumps(p['info'],sort_keys=True)
   if not items or items[-1][0]!=key:items.append((key,rec))
  ancestor.append((parent,items));parent=threads[parent]['parent']
 child=[(idx,rec) for idx,rec in enumerate(t['records']) if rec.get('type')=='event_msg' and rec.get('payload',{}).get('type')=='token_count' and rec['payload'].get('info')]
 best=[];owner=None
 for parent,items in ancestor:
  for start in range(len(items)):
   matches=[];pos=start
   for idx,rec in child:
    key=json.dumps(rec['payload']['info'],sort_keys=True)
    if matches and key==matches[-1][2]:matches.append((idx,rec,key));continue
    if pos>=len(items) or key!=items[pos][0]:break
    child_id,parent_id=request_identity(rec),request_identity(items[pos][1])
    if child_id is not None and parent_id is not None and child_id!=parent_id:break
    matches.append((idx,rec,key));pos+=1
   if len({x[2] for x in matches})>len({x[2] for x in best}):best=matches;owner=parent
 if not best:return set(),None,False,[]
 distinct=len({x[2] for x in best});last=best[-1][1]['payload']['info'].get('total_token_usage')
 if not isinstance(last,dict) or any(type(last.get(k)) is not int or last[k]<0 for k in ('input_tokens','output_tokens')):return set(),None,True,[{'agent':tid,'kind':'invalid_inherited_baseline','affects_scope':True}]
 first=best[0][1];rid=request_identity(first)
 stable=rid is not None and any(request_identity(rec)==rid and json.dumps(rec.get('payload',{}).get('info'),sort_keys=True)==best[0][2] for rec in threads[owner]['records'])
 ambiguous=distinct<2 and not stable
 diagnostics=[{'agent':tid,'kind':'ambiguous_inherited_prefix' if ambiguous else 'inherited_prefix_excluded','ancestor':owner,'records':len(best),'affects_scope':ambiguous,'validated_by':'stable request identity and ancestor payload' if stable else 'coherent ancestor usage prefix before child creation; timestamps may differ'}]
 return {x[0] for x in best},last,ambiguous,diagnostics


def response_records(thread, task, rates):
 """Explicit response adapters only. Never recursively mine arbitrary tool JSON."""
 result=[];issues=[];turn=None;turn_begin=None;model=None;reason=None;root_turn=None;typed_turn_valid=True
 typed_usage=any(rec.get('type')=='token_usage_record' for rec in thread['records'])
 for rec_index,rec in enumerate(thread['records']):
  payload=rec.get('payload',{});typ=rec.get('type')
  if not isinstance(payload,dict):continue
  if typ=='turn_context':
   model=payload.get('model') if isinstance(payload.get('model'),str) else None
   reason=payload.get('effort') or payload.get('reasoning_effort');turn=payload.get('turn_id',turn)
   root_turn=payload.get('root_turn_id',turn if not thread.get('parent') else None)
   if typed_usage:
    meta=thread['meta']
    typed_turn_valid=typed_turn_valid and native_binding.typed_identity_matches(rec,payload,meta['id'],meta.get('session_id',meta['id']),turn,root_turn) and (bool(thread.get('parent')) or root_turn==turn)
  if typ=='event_msg' and payload.get('type')=='task_started':
   turn=payload.get('turn_id');turn_begin=rec.get('timestamp')
   if typed_usage:
    meta=thread['meta'];event_root=payload.get('root_turn_id') if thread.get('parent') else turn
    typed_turn_valid=native_binding.typed_identity_matches(rec,payload,meta['id'],meta.get('session_id',meta['id']),turn,event_root)
  if typed_usage and typ!='token_usage_record':continue
  response=None
  if typ=='token_usage_record':
   # This typed native record is per response, unlike cumulative token_count.
   # Require every supplied identity to agree with this thread and active turn.
   meta=thread['meta'];expected_session=meta.get('session_id',meta['id'])
   root_turn_valid=native_binding._id(root_turn) and payload.get('root_turn_id')==root_turn and (bool(thread.get('parent')) or root_turn==turn)
   if not typed_turn_valid or payload.get('thread_id')!=meta['id'] or payload.get('session_id')!=expected_session or not turn or payload.get('turn_id')!=turn or not root_turn_valid or not native_binding.typed_identity_matches(rec,payload,meta['id'],expected_session,turn,root_turn):
    issues.append({'kind':'typed_usage_identity_conflict','timestamp':rec.get('timestamp'),'affects_scope':True});continue
   response={'id':payload.get('response_id'),'usage':payload.get('usage')}
  if typ=='response.completed' and isinstance(payload.get('response'),dict):response=payload['response']
  elif typ=='event_msg' and payload.get('type')=='model_response' and isinstance(payload.get('response'),dict):response=payload['response']
  elif typ=='response_item' and payload.get('type')=='response' and isinstance(payload.get('usage'),dict):response=payload
  elif typ=='raw_response_event' and payload.get('type')=='response.completed' and isinstance(payload.get('response'),dict):response=payload['response']
  if response is None:continue
  usage=response.get('usage');identity=response.get('id') or response.get('response_id')
  if not isinstance(usage,dict) or not isinstance(identity,str) or not identity:
   issues.append({'kind':'unsupported_response_usage','timestamp':rec.get('timestamp'),'affects_scope':True});continue
  inp=usage.get('input_tokens');out=usage.get('output_tokens');cache=usage.get('cached_input_tokens',usage.get('input_tokens_details',{}).get('cached_tokens') if isinstance(usage.get('input_tokens_details',{}),dict) else None)
  if any(type(v) is not int or v<0 for v in (inp,out)) or cache is not None and (type(cache) is not int or not 0<=cache<=inp):
   issues.append({'kind':'invalid_response_usage','response_id':identity,'timestamp':rec.get('timestamp'),'affects_scope':True});continue
  execution=response.get('model');execution=execution if isinstance(execution,str) and execution else None
  actual=execution or model
  result.append({'task':task,'kind':'model','provider':'codex-local-runtime','identity_basis':'provider_response','response_id':identity,'agent':thread['meta']['id'],'model':actual,'model_basis':'execution_reported' if execution else 'configured' if model else 'unknown','reasoning':reason,'reasoning_basis':'configured' if reason else 'unknown','rate_id':rates.get(actual,{}).get('rate_id'),'timestamp':rec.get('timestamp'),'turn_id':turn,'turn_start_timestamp':turn_begin,'input_tokens':inp,'cached_input_tokens':cache,'output_tokens':out,'source_channel':'token_usage_record' if typ=='token_usage_record' else 'response_usage','native_root_turn_id':payload.get('root_turn_id') if typ=='token_usage_record' else None,'source_ref':runtime_observations.source_ref(thread,rec_index)})
 return result,issues

def reconcile_responses(local, responses, gaps, start, end, snapshots, diagnostics, tid):
 """Replace linked snapshots, fill exact gaps; unresolved anonymous overlap stays partial."""
 lo,hi=stamp(start),stamp(end);unresolved=False;reconciled=False;used=set();grouped={}
 for c in responses:
  try:when=stamp(c['timestamp'])
  except ValueError:unresolved=True;continue
  grouped.setdefault(c['response_id'],[]).append(c)
 unique={}
 for rid,items in grouped.items():
  # Repeated notifications may have later timestamps, but must agree on identity/usage/settings.
  keys=FIELDS+('model','model_basis','reasoning','agent','turn_id')
  nonzero=[x for x in items if x.get('input_tokens')!=0 or x.get('output_tokens')!=0]
  zero=[x for x in items if x.get('input_tokens')==0 and x.get('output_tokens')==0 and x.get('cached_input_tokens') in (None,0)]
  if nonzero and zero and len(nonzero)+len(zero)==len(items) and all(all(x.get(k)==nonzero[0].get(k) for k in keys) for x in nonzero) and all(all(x.get(k)==nonzero[0].get(k) for k in ('model','model_basis','reasoning','agent','turn_id')) for x in zero):
   # Keep source-backed nonzero usage, but do not silently certify that zero was
   # merely a notification. Its provenance remains a coverage discrepancy.
   unresolved=True;diagnostics.append({'agent':tid,'kind':'zero_response_duplicate_nonzero_retained','response_id':rid,'affects_scope':True})
   items=nonzero
  if any(any(x.get(k)!=items[0].get(k) for k in keys) for x in items[1:]):
   unresolved=True;diagnostics.append({'agent':tid,'kind':'response_usage_conflict','response_id':rid,'affects_scope':True});continue
  first=min(items,key=lambda c:stamp(c['timestamp']))
  if lo<stamp(first['timestamp'])<=hi:unique[rid]=first
 result=[]
 for c in local:
  rid=c.get('response_id')
  if rid in unique:
   r=unique.get(rid)
   if r is None or any(c.get(k)!=r.get(k) for k in FIELDS if c.get(k) is not None and r.get(k) is not None) or c.get('model_basis')=='execution_reported' and r.get('model_basis')=='execution_reported' and c['model']!=r['model']:
    unresolved=True;used.add(rid);diagnostics.append({'agent':tid,'kind':'snapshot_response_conflict','response_id':rid,'affects_scope':True});continue
   result.append(r);used.add(rid);reconciled=True
  else:result.append(c)
 for gap in gaps:
  candidates=[c for rid,c in unique.items() if rid not in used and stamp(gap['after'])<stamp(c['timestamp'])<=stamp(gap['through'])]
  expected=gap['expected'];valid=candidates and all(all(type(c.get(k)) is int for c in candidates) and sum(c[k] for c in candidates)==v for k,v in expected.items())
  if valid:
   result.extend(candidates);used.update(c['response_id'] for c in candidates);reconciled=True
   gap['resolved']=True;diagnostics.append({'agent':tid,'kind':'response_gap_reconciled','records':len(candidates),'validated_by':'stable response IDs and exact cumulative delta','affects_scope':False})
 for rid,c in unique.items():
  if rid in used:continue
  # Stable identity proves non-overlap only when snapshots all expose response IDs,
  # or there are no snapshots at all. Anonymous snapshots require exact delta proof.
  if not snapshots or all(x.get('response_id') for x in snapshots):
   if rid in {x.get('response_id') for x in snapshots}:
    linked=[x for x in snapshots if x.get('response_id')==rid]
    if any(x.get('last') and any(x['last'].get(k) not in (None,0,c.get(k)) for k in FIELDS) for x in linked):
     unresolved=True;diagnostics.append({'agent':tid,'kind':'unresolved_linked_response','response_id':rid,'affects_scope':True});continue
   result.append(c);used.add(rid);reconciled=True
  else:
   unresolved=True;diagnostics.append({'agent':tid,'kind':'response_overlap_unresolved','response_id':rid,'affects_scope':True})
 return result,unresolved,reconciled

def collect(threads,root,task,start,end,rates):
 lo,hi=stamp(start),stamp(end);calls=[];rows=[];warnings=[];last_observed={};diagnostics=[]
 if lo>=hi:raise ValueError('empty or reversed task interval')
 ids=descendants(threads,root)
 ancestor_signatures=set()
 for i in ids:
  if i==root:continue
  parent=threads[i]['parent']
  ancestry=set()
  while parent in threads:
   if parent in ancestry:raise ValueError('cyclic parent metadata')
   ancestry.add(parent)
   for rec in threads[parent]['records']:
    p=rec.get('payload',{})
    if p.get('type')=='token_count':ancestor_signatures.add((i,rec.get('timestamp'),json.dumps(p.get('info'),sort_keys=True)))
   parent=threads[parent]['parent']
 for tid in sorted(ids):
  t=threads[tid];model=None;reason=None;prev=None;complete=not t['broken'];activity=False;local=[];groups={};previous_record_total=None;turn=None;turn_start=None;turn_info={};gaps=[];snapshots=[];previous_time=start;coverage_problem=False
  typed_usage=any(x.get('type')=='token_usage_record' for x in t['records'])
  inherited,baseline,ambiguous,replay_diagnostics=inherited_prefix(threads,tid) if tid!=root else (set(),None,False,[])
  diagnostics.extend(replay_diagnostics);prev=baseline
  if ambiguous:complete=False;warnings.append(tid+': ambiguous inherited prefix; coverage incomplete')
  if t['broken']:warnings.append(tid+': malformed/incomplete JSONL')
  # Group repeats before attribution so a zero notification may precede or follow
  # its real usage. Never select an arbitrary nonzero conflicting record.
  for rec_index,rec in enumerate(t['records']):
   if rec_index in inherited:continue
   p=rec.get('payload',{});typ=rec.get('type')
   if typ=='event_msg' and p.get('type')=='task_started':
    turn=p.get('turn_id');turn_start=rec.get('timestamp');continue
   if typ=='turn_context':
    turn=p.get('turn_id',turn)
    model=p.get('model') if isinstance(p.get('model'),str) and p['model'].strip() else None;reason=p.get('effort') or p.get('reasoning_effort') or nested(p.get('collaboration_mode'),'reasoning_effort');continue
   if typ!='event_msg' or p.get('type')!='token_count' or not p.get('info'):continue
   # Native typed response records and token_count are duplicate channels. When
   # the typed channel exists, use it exclusively and leave gaps unknown.
   if typed_usage:
    total=p['info'].get('total_token_usage')
    typed_totals=[x['payload'].get('thread_token_usage') for x in t['records'] if x.get('type')=='token_usage_record']
    if isinstance(total,dict) and not any(isinstance(value,dict) and all(value.get(k)==total.get(k) for k in FIELDS) for value in typed_totals):
     try:inside=lo<stamp(rec.get('timestamp'))<=hi
     except ValueError:inside=True
     if inside:
      complete=False;diagnostics.append({'agent':tid,'kind':'typed_channel_coverage_gap','affects_scope':True})
    continue
   try:when=stamp(rec.get('timestamp'));created=stamp(t['created'])
   except ValueError:complete=False;continue
   if when>hi or when<created:continue
   info=p['info'];total=info.get('total_token_usage');last=info.get('last_token_usage')
   if (tid,rec.get('timestamp'),json.dumps(info,sort_keys=True)) in ancestor_signatures and not (p.get('response_id') or p.get('request_id')):continue
   valid=isinstance(total,dict) and isinstance(last,dict) and all(type(total.get(k)) is int and total[k]>=0 and type(last.get(k)) is int and last[k]>=0 for k in ('input_tokens','output_tokens'))
   if not valid:
    if when>lo:complete=False;warnings.append(tid+': invalid token_count in interval')
    continue
   if previous_record_total is not None and any(total[k]<previous_record_total[k] for k in ('input_tokens','output_tokens')):
    complete=False;warnings.append(tid+': cumulative counter reset; dedup coverage incomplete')
   previous_record_total=total
   sig=json.dumps(total,sort_keys=True)
   turn_info[id(rec)]=(turn,turn_start)
   snapshots.append({'response_id':p.get('response_id') or info.get('response_id'),'last':last,'timestamp':rec['timestamp']})
   execution_model=p.get('model') or info.get('model')
   if not isinstance(execution_model,str) or not execution_model.strip():execution_model=None
   event_model=execution_model or model
   basis='execution_reported' if execution_model else 'configured' if model else 'unknown'
   groups.setdefault(sig,[]).append((when,rec,last,event_model,reason,basis))
  for sig,group in groups.items():
   total=json.loads(sig)
   nonzero=[v for v in group if not all(type(x) is int and x==0 for x in v[2].values())]
   chosen=(nonzero or group)[0];when,rec,last,model,reason,basis=chosen
   conflict=any(v[2]!=last or v[3:]!=chosen[3:] for v in nonzero)
   cached_valid=all(type(x.get('cached_input_tokens')) is int and 0<=x['cached_input_tokens']<=x['input_tokens'] for x in (total,last))
   keys=('input_tokens','output_tokens')+ (('cached_input_tokens',) if cached_valid and (prev is None or type(prev.get('cached_input_tokens')) is int) else ())
   expected={k:total[k]-(prev[k] if prev else 0) for k in keys};prev=total
   prior_time=previous_time;previous_time=rec['timestamp']
   last_observed[tid]=rec['timestamp']
   # Any nonzero record straddling the start is ambiguous attribution.
   straddles=nonzero and min(v[0] for v in group)<=lo<max(v[0] for v in nonzero)
   in_scope=any(v[0]>lo for v in nonzero or group)
   if not in_scope:
    if conflict:diagnostics.append({'agent':tid,'kind':'prior_counter_conflict','timestamp':rec['timestamp'],'affects_scope':False})
    continue
   activity=True
   if conflict or straddles:
    complete=False;warnings.append(tid+': conflicting repeated snapshot' if conflict else tid+': repeated snapshot crosses task boundary')
    diagnostics.append({'agent':tid,'kind':'counter_conflict' if conflict else 'counter_boundary_overlap','affects_scope':True,'cumulative':total,'source_records':[{'timestamp':v[1]['timestamp'],'last_usage':v[2],'model':v[3],'model_basis':v[5],'source_ref':runtime_observations.source_ref(t,t['records'].index(v[1]))} for v in group[:16]],'omitted_records':max(0,len(group)-16),'resolution':'unresolved; original exclusion arithmetic retained'})
    continue
   if any(expected[k]!=last[k] for k in keys):
    complete=False;gaps.append({'after':prior_time,'through':rec['timestamp'],'expected':expected,'resolved':False});warnings.append(tid+': counter gap/reset/inherited baseline; request excluded');continue
   if not nonzero:continue
   if len(nonzero)<len(group):diagnostics.append({'agent':tid,'kind':'zero_repeat_ignored','timestamp':rec['timestamp'],'validated_by':'cumulative delta equals nonzero last usage'})
   tariff=rates.get(model,{})
   identity=hashlib.sha256((tid+'\n'+sig).encode()).hexdigest()
   rid=rec['payload'].get('response_id') or rec['payload']['info'].get('response_id')
   call_turn,call_begin=turn_info.get(id(rec),(None,None))
   local.append({'task':task,'kind':'model','provider':'codex-local-runtime','identity_basis':'runtime_snapshot','snapshot_id':identity,'response_id':rid,'turn_id':call_turn,'turn_start_timestamp':call_begin,'turn_start_complete':bool(call_begin and stamp(call_begin)>=lo),'agent':tid,'model':model,'model_basis':basis,'reasoning':reason,'reasoning_basis':'configured' if reason else 'unknown','rate_id':tariff.get('rate_id'),'timestamp':rec['timestamp'],**{k:(last.get(k) if k!='cached_input_tokens' or cached_valid else None) for k in FIELDS}})
  responses,response_issues=response_records(t,task,rates)
  # Stable response IDs copied from ancestors remain ancestor-owned even if retimestamped.
  ancestor=t.get('parent');ancestor_ids={};seen_ancestors=set()
  while ancestor in threads:
   if ancestor in seen_ancestors:raise ValueError('cyclic parent metadata')
   seen_ancestors.add(ancestor)
   earlier,_=response_records(threads[ancestor],task,rates)
   for c in earlier:
    if stamp(c['timestamp'])<=stamp(t['created']):ancestor_ids[c['response_id']]=c
   ancestor=threads[ancestor].get('parent')
  filtered=[]
  for c in responses:
   prior=ancestor_ids.get(c['response_id'])
   if prior and all(prior.get(k)==c.get(k) for k in FIELDS):
    diagnostics.append({'agent':tid,'kind':'inherited_response_excluded','response_id':c['response_id'],'affects_scope':False})
   elif prior:
    response_issues.append({'kind':'inherited_response_conflict','response_id':c['response_id'],'affects_scope':True})
   elif stamp(c['timestamp'])<stamp(t['created']):
    response_issues.append({'kind':'response_before_creation','timestamp':c['timestamp'],'affects_scope':True})
   else:filtered.append(c)
  responses=filtered
  scoped_issues=[]
  for issue in response_issues:
   try:inside=lo<stamp(issue.get('timestamp'))<=hi
   except ValueError:inside=True
   diagnostics.append(dict(issue,agent=tid,affects_scope=inside))
   if inside:scoped_issues.append(issue)
  response_issues=scoped_issues
  before_warnings=[w for w in warnings if w.startswith(tid+':')]
  local,unresolved_response,reconciled=reconcile_responses(local,responses,gaps,start,end,snapshots,diagnostics,tid)
  if gaps and all(g['resolved'] for g in gaps):
   warnings=[w for w in warnings if w!=tid+': counter gap/reset/inherited baseline; request excluded']
   other=[w for w in before_warnings if 'counter gap/reset/inherited baseline' not in w]
   complete=not t['broken'] and not ambiguous and not other
  if unresolved_response or response_issues:complete=False
  if reconciled:diagnostics.append({'agent':tid,'kind':'response_reconciliation_applied','affects_scope':False})
  for c in local:
   begin=c.get('turn_start_timestamp')
   c['turn_start_complete']=bool(begin and stamp(begin)>=lo)
  activity=activity or bool(local)
  # Include root and active children; preserve unknown when no counters available.
  if tid!=root and not activity and not (t['created'] and lo<=stamp(t['created'])<=hi):continue
  if not local:complete=False;warnings.append(tid+': no attributable token_count in interval')
  path=t['meta'].get('agent_path') or t['meta'].get('agent_role') or 'default'
  role='Chair' if tid==root else str(path).replace('\\','/').split('/')[-1].removesuffix('.toml')
  nickname=t['meta'].get('agent_nickname')
  extra={'instance_name':nickname} if isinstance(nickname,str) and nickname.strip() else {}
  rows.append({'agent':tid,'role':role,**extra,'contribution':'runtime recorded usage','result':'observed snapshot','usage_complete':complete,'start_usage_complete':complete and (lo<=stamp(t['created']) or bool(local and local[0].get('turn_start_complete'))),'parent_id':t.get('parent'),'fork_turns_requested':nested(t['meta'],'fork_turns'),'fork_turns_observed':t['meta'].get('fork_turns_effective'),'lifecycle_status':None,'model':model,'reasoning':reason})
  for item in local:
   if item.get('response_id') is None:item.pop('response_id',None)
  calls.extend(local)
 data=agent_activity.aggregate(rows,calls,task,rates)
 data['recording_status']='unresolved' if any(x.get('affects_scope') for x in diagnostics) else 'partial' if any(data['total'][k]['partial'] for k in ('in','cached_in','out')) else 'reconciled' if any(x['kind']=='response_reconciliation_applied' for x in diagnostics) else 'recorded'
 data['usage_diagnostics']={'new_usage_records':len(calls),'average_input_tokens':sum(c['input_tokens'] for c in calls)/len(calls) if calls else None,'max_input_tokens':max((c['input_tokens'] for c in calls),default=None),'inherited_records_excluded':sum(d.get('records',0) for d in diagnostics if 'inherited_prefix' in d.get('kind','')),'model_basis_counts':{b:sum(c.get('model_basis')==b for c in calls) for b in ('execution_reported','configured','unknown')},'unit':'runtime usage record; API call correspondence not certified'}
 data.update(scope={'root':root,'start':start,'end':end,'boundary':'explicit task interval'},snapshot_time=dt.datetime.now(dt.timezone.utc).isoformat(),last_token_count=last_observed,warnings=warnings,diagnostics=diagnostics,assurance='Runtime counters only; provider response IDs, hidden inherited usage and billing completeness are not certified.',cost_basis='Selected project tariff; API-equivalent estimate, not subscription billing; model_basis distinguishes configured from execution-reported identity')
 runtime_observations.attach(data,threads)
 return data,calls

def read_limit_envelope(path):
 envelope=json.loads(path.read_text(encoding='utf-8'))
 return weekly_usage.snapshots(envelope['payload'],envelope['observed_at'],envelope.get('source','explicit account/rateLimits/read snapshot'),envelope.get('account_key'),envelope.get('precision_step'))

def recorded_limits(thread,boundary,account_key,bucket=None):
 selected=[]
 for rec in thread['records']:
  p=rec.get('payload',{})
  limits=p.get('rate_limits') if isinstance(p,dict) else None
  if not limits or not rec.get('timestamp'):continue
  if stamp(rec['timestamp'])>stamp(boundary):continue
  try:items=weekly_usage.snapshots(limits,rec['timestamp'],'rollout token_count.rate_limits',account_key)
  except ValueError:continue
  # Snapshot must be close enough to the boundary to represent an observation.
  if (stamp(boundary)-stamp(rec['timestamp'])).total_seconds()>120:continue
  if bucket:items=[x for x in items if x['bucket']==bucket]
  if items:selected=items
 return selected

def write(path,data):task_accounting.private_write(path,data)


def jsonl(path):
 return [json.loads(line) for line in path.read_text(encoding='utf-8').splitlines() if line.strip()]

def apply_lifecycle(data,events):
 rows={r['agent']:r for r in data['rows']};selected=[]
 for event in events:
  if event.get('schema') in {1,2}:
   event=dict(event)
   event['schema']='agent-lifecycle-1.1' if event['schema']==2 else 'agent-lifecycle-1.0'
   event['event']={'spawn_decision':'spawn','handoff_assessment':'checkpoint','repeat_call':'turn_start','task_outcome':'checkpoint'}.get(event['event'],event['event'])
  if event.get('schema') not in {'agent-lifecycle-1.0','agent-lifecycle-1.1'}:raise ValueError('unsupported lifecycle schema')
  if event.get('task')!=data['task']:continue
  tid=event.get('runtime_id')
  if tid and tid not in rows:raise ValueError('lifecycle runtime ID outside collected task scope')
  selected.append(event)
  if event['event']=='task_start':
   if event.get('schema')=='agent-lifecycle-1.1':
    import lifecycle_events
    lifecycle_events.validate_readiness(event)
   data['session_readiness']={k:event.get(k,'unknown') for k in ('session_history_state','root_session_control')}
   data['session_readiness']['basis']='declared'
   if event.get('main_session_mode'):data['session_readiness']['legacy_uninterpreted_mode']=event['main_session_mode']
  if event['event']=='runtime_incident':data.setdefault('runtime_incidents',[]).append(event)
  if not tid:continue
  row=rows[tid]
  for key in ('parent_id','fork_turns_requested','block','revision','spawn_authority','requested_sandbox_mode','requested_approval_policy'):
   value=event.get(key)
   if value is None:continue
   if key=='parent_id' and row.get(key) is not None and row[key]!=value:raise ValueError('lifecycle parent conflicts with runtime metadata')
   row[key]=value
  row.setdefault('lifecycle_events',[]).append(event)
  row['lifecycle_status']=event['event']
  row['lifecycle_basis']='declared'
  # Explicit records are declarations/requests, never proof of native effective mode or release.
  if event.get('fork_turns_observed') or event['event']=='close_observed':row.setdefault('unverified_lifecycle_claims',[]).append(event)
 data['lifecycle_events']=selected
 return data

def reporting_boundaries(from_path,to_path,task):
 if not from_path or not to_path:raise ValueError('reporting mode requires --from R0 --to R1')
 first=json.loads(from_path.read_text(encoding='utf-8'));last=json.loads(to_path.read_text(encoding='utf-8'))
 def boundary(obj):return obj.get('scope',{}).get('end') or obj.get('boundary_time') or obj.get('start')
 def root(obj):return obj.get('scope',{}).get('root') or obj.get('root')
 if first.get('task')!=task or last.get('task')!=task or (root(first) and root(last) and root(first)!=root(last)):raise ValueError('reporting snapshots task/root mismatch')
 start,end=boundary(first),boundary(last)
 if stamp(start)>=stamp(end):raise ValueError('reporting boundaries empty/reversed')
 if not first.get('tariff_sha256') or first.get('tariff_sha256')!=last.get('tariff_sha256'):raise ValueError('reporting tariff snapshots mismatch or missing')
 rates=Path(first.get('rates_snapshot') or from_path.parent/'rates_snapshot.json')
 if not rates.is_file():raise ValueError('reporting frozen rates missing')
 digest=hashlib.sha256(json.dumps(json.loads(rates.read_text(encoding='utf-8')),sort_keys=True,ensure_ascii=False).encode()).hexdigest()
 if digest!=first['tariff_sha256']:raise ValueError('reporting frozen rates changed')
 upstream=next((obj.get('accounting_status') or (obj.get('identity') or {}).get('reason_code') for obj in [first,last] if not root(obj)),None) or 'TASK_SCOPE_UNKNOWN'
 provenance=first.get('checkpoint_provenance');latest=last.get('checkpoint_provenance')
 if provenance or latest:
  if not provenance or provenance!=latest:raise ValueError('reporting checkpoint lineage mismatch')
  if provenance.get('task')!=task or provenance.get('tariff_sha256')!=digest:raise ValueError('reporting checkpoint task/rates mismatch')
 fi,li=first.get('identity') or {},last.get('identity') or {}
 if fi.get('turn_id') and li.get('turn_id') and fi['turn_id']!=li['turn_id']:raise ValueError('reporting turn lineage mismatch')
 binding=last.get('original_binding')
 if binding:
  if not provenance or any(binding.get(k)!=provenance.get(k) for k in ('checkpoint_sha256','task','start','tariff_sha256')):raise ValueError('reporting original binding mismatch')
  if first.get('original_binding') and first['original_binding']!=binding:raise ValueError('reporting proof substitution')
 linked=li.get('task_scope_linked') and li.get('turn_verified') and bool(binding and provenance)
 return {'root':root(last) if linked else root(first) if root(first) and root(last) else None,'known_root':root(first) or root(last),'upstream_reason':upstream,'start':start,'end':end,'rates':rates,'tariff_sha256':digest,'work':first,'binding':binding,'checkpoint_provenance':provenance,'turn_id':li.get('turn_id') or fi.get('turn_id')}

def add_reporting(data,bounds,calls=None):
 from decimal import Decimal
 chair=next((r for r in data['rows'] if r['agent']==data['scope']['root']),{})
 others=[r for r in data['rows'] if r['agent']!=data['scope']['root']]
 other={}
 for key in ('in','cached_in','out','cost','model_call_count'):
  known=[Decimal(str(r[key]['value'])) for r in others if r[key]['value'] is not None]
  other[key]={'value':str(sum(known)) if known else '0' if not others else None,'partial':any(r[key]['partial'] for r in others)}
 observed_other=any(v['value'] is not None and Decimal(v['value'])>0 for v in other.values())
 complete=not any(data['total'][k]['partial'] for k in ('in','cached_in','out','model_call_count'))
 status='NO' if observed_other else 'PASS' if complete else 'UNKNOWN'
 work=bounds['work'].get('total',{})
 def share(key):
  a=data['total'][key];b=work.get(key,{})
  if a['value'] is None or b.get('value') is None or a['partial'] or b.get('partial'):return None
  x,y=Decimal(str(a['value'])),Decimal(str(b['value']));return str(x/(x+y)) if x+y>0 else None
 data['mode']='reporting';data['reporting']={'chair_only_status':status,'reporting_other_agents':other,'measurement_status':'partial-tail','elapsed_seconds':(stamp(bounds['end'])-stamp(bounds['start'])).total_seconds(),'report_cost_share_of_observed_task':share('cost'),'report_input_share_of_observed_task':share('in'),'chair':{k:chair.get(k) for k in ('model_call_count','first_input_tokens','first_cached_input_tokens','in','cached_in','out','cost')},'total':data['total'],'final_tail':'not observed in live snapshot'}
 for label,row in [('chair',chair),('total',data['total'])]:
  metrics=data['reporting'].setdefault('metrics',{}).setdefault(label,{})
  for target,source in [('report_model_calls','model_call_count'),('report_input_tokens','in'),('report_cached_input_tokens','cached_in'),('report_output_tokens','out'),('report_est_cost','cost')]:metrics[target]=row.get(source,{'value':None,'partial':True})
  subset=[x for x in (calls or []) if label=='total' or x['agent']==data['scope']['root']]
  metrics['max_input_tokens']=max((x['input_tokens'] for x in subset if x.get('input_tokens') is not None),default=None)
  metrics['report_elapsed']=data['reporting']['elapsed_seconds']
  metrics['first_input_tokens']=row.get('first_input_tokens',{'value':None,'partial':True})
  metrics['tool_calls']=None
 data['reporting']['collector_runs']=None
 data['reporting']['raw_trace_investigation']=None
 return data

def exact_task_fields(home,threads,root,turn,task):
 """Legacy native TASK fields are independent proof, never a checkpoint receipt."""
 if not turn:return False
 for rec in threads[root]['records']:
  p=rec.get('payload')
  if not isinstance(p,dict):continue
  if (rec.get('type')=='event_msg' and p.get('type')=='task_started' or rec.get('type')=='turn_context') and p.get('turn_id')==turn and any(p.get(k)==task for k in ('task_id','task_marker')):return True
 index=home/'session_index.jsonl'
 if index.is_symlink():return False
 try:
  with index.open('rb') as f:
   for n in range(512):
    line=f.readline(16385)
    if not line:break
    if len(line)>16384:return False
    try:item=json.loads(line)
    except (ValueError,UnicodeError):continue
    if isinstance(item,dict) and (item.get('id') or item.get('thread_id'))==root and item.get('turn_id')==turn and any(item.get(k)==task for k in ('task_id','task_marker')):return True
 except OSError:pass
 return False

def native_spawn_turn(thread,child):
 """Match typed started activity to its unique native spawn call in one turn."""
 active=None;context=None;calls={};events=[]
 for rec in thread['records']:
  p=rec.get('payload',{});typ=rec.get('type')
  if typ=='event_msg' and p.get('type')=='task_started':active=p.get('turn_id');context=None
  elif typ=='turn_context':context=p.get('turn_id')
  elif typ=='event_msg' and p.get('type') in ('task_complete','task_completed','turn_aborted'):active=None;context=None
  elif typ=='response_item' and p.get('type')=='function_call' and p.get('name') in ('spawn_agent','collaboration.spawn_agent','functions.spawn_agent'):
   cid=p.get('call_id')
   if not native_binding._id(cid):continue
   valid=active and context==active and native_binding._attribution_matches(rec,p,active)
   calls.setdefault(cid,[]).append((active if valid else None,rec.get('timestamp')))
  elif typ=='event_msg' and p.get('type')=='sub_agent_activity' and p.get('kind')=='started' and p.get('agent_thread_id')==child:
   valid=active and context==active and native_binding._attribution_matches(rec,p,active)
   events.append((p.get('event_id'),active if valid else None,rec.get('timestamp')))
 if len(events)!=1:return None
 cid,event_turn,event_time=events[0];matches=calls.get(cid,[])
 if len(matches)!=1 or not event_turn or matches[0][0]!=event_turn or stamp(matches[0][1])>stamp(event_time):return None
 return event_turn


def scoped_turn_calls(data,calls,threads,root,turn,task,rates,expected=(),spawn_start=None):
 """Filter by proven turn/lineage; reporting retains the original spawn boundary."""
 selected=[];uncertain=set()
 for call in calls:
  if call['agent']==root:
   if call.get('turn_id')==turn and call.get('native_root_turn_id') in (None,turn):selected.append(call)
  else:
   current=call['agent'];seen=set();proven=True
   if stamp(threads[current]['created'])<stamp(spawn_start or data['scope']['start']):proven=False
   if call.get('native_root_turn_id') is not None and call['native_root_turn_id']!=turn:proven=False
   while current!=root:
    if current in seen or current not in threads:proven=False;break
    seen.add(current);meta=threads[current]['meta'];parent=threads[current].get('parent')
    source=meta.get('source');spawn=source.get('subagent',{}).get('thread_spawn',{}) if isinstance(source,dict) and isinstance(source.get('subagent'),dict) else {}
    parent_turn=meta.get('parent_turn_id') or (spawn.get('parent_turn_id') if isinstance(spawn,dict) else None)
    observed_turn=native_spawn_turn(threads[parent],current) if parent in threads else None
    if parent_turn and observed_turn and parent_turn!=observed_turn:proven=False;break
    parent_turn=parent_turn or observed_turn
    # A child connected directly to the original root must name its original turn.
    if parent==root and parent_turn!=turn:proven=False;break
    if not parent:proven=False;break
    current=parent
   if proven:selected.append(call)
   else:uncertain.add(call['agent'])
 for row in data['rows']:
  if row['agent'] in uncertain or not any(call['agent']==row['agent'] for call in selected):
   row['usage_complete']=False;row['start_usage_complete']=False;row['model']='—';row['reasoning']='—'
 reduced=agent_activity.aggregate(data['rows'],selected,task,rates);data.update(reduced)
 excluded=len(calls)-len(selected)
 data['usage_diagnostics']['excluded_other_turn_records']=excluded;data['usage_diagnostics']['new_usage_records']=len(selected)
 if excluded:data['warnings'].append('Excluded other native turns or unproven child lineage')
 if uncertain or set(expected)-{turn}:
  for value in data['total'].values():value['partial']=True
  data['cost_coverage']['scope_complete']=False
  if set(expected)-{turn}:data['warnings'].append('PARTIAL_WINDOW: declared native turns not proven')
 return data,selected

def attach_checkpoint_provenance(data,path,checkpoint):
 if path and checkpoint:
  data['checkpoint_provenance']={'checkpoint_sha256':task_accounting.checkpoint_sha(path),'task':checkpoint['task'],'start':checkpoint['start'],'tariff_sha256':checkpoint.get('tariff_sha256')}
  data.setdefault('scope',{})['initial_boundary']=checkpoint.get('boundary')
  side=path.with_name(path.name+'.binding.json')
  if side.exists():data['original_binding']=json.loads(side.read_text(encoding='utf-8'))
 return data

def effective_boundary(identity):
 """Describe corroborated effective identity, never a requested CLI selector."""
 proven=bool(identity.get('root') and identity.get('turn_id')) and all(identity.get(k) is True for k in ('native_id_verified','root_verified','turn_verified','task_scope_linked')) and identity.get('stage_code')=='ROOT_TASK_LINKED'
 return 'runtime turn' if proven else 'known calendar window only; attribution unknown'

def main():
 import sys
 for stream in (sys.stdout,sys.stderr):
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf-8')
 p=argparse.ArgumentParser();p.add_argument('--bind',action='store_true');p.add_argument('--expect-turn-id',action='append',default=[]);p.add_argument('--begin-marker');p.add_argument('--native-call-id');p.add_argument('--refresh-identity',action='store_true');p.add_argument('--identity-evidence-ref');p.add_argument('--seal',action='store_true');p.add_argument('--runtime-events',type=Path);p.add_argument('--lifecycle-events',type=Path);p.add_argument('--mode',choices=['full','reporting'],default='full');p.add_argument('--from',dest='from_snapshot',type=Path);p.add_argument('--to',dest='to_snapshot',type=Path);p.add_argument('--project',type=Path,default=Path.cwd());p.add_argument('--codex-home',type=Path);p.add_argument('--session-id');p.add_argument('--task',required=True);p.add_argument('--turn-id');p.add_argument('--start');p.add_argument('--end');p.add_argument('--begin',action='store_true');p.add_argument('--checkpoint',type=Path);p.add_argument('--rates',type=Path);p.add_argument('--output-dir',type=Path);p.add_argument('--participants',type=Path);p.add_argument('--limit-start-json',type=Path);p.add_argument('--limit-end-json',type=Path);p.add_argument('--limit-account-key');p.add_argument('--limit-bucket');p.add_argument('--limit-load-scope',choices=['unknown','mixed','verified_isolated'],default='unknown');a=p.parse_args()
 if a.codex_home is None:a.codex_home=Path(os.environ['CODEX_HOME']) if os.environ.get('CODEX_HOME') else Path.home()/'.codex'
 project=a.project.resolve();out=a.output_dir or project/'docs/reports/traces'/a.task
 if not a.task or any(x in a.task for x in ('/','\\','..')):p.error('task must be a plain identifier')
 out.mkdir(parents=True,exist_ok=True)
 if a.begin and (a.checkpoint or out/'checkpoint.json').exists():p.error('CHECKPOINT_ALREADY_EXISTS: preserve original boundary')
 if (out/'sealed_interval.json').exists():p.error('accepted interval sealed; use a distinct continuation scope, never overwrite')
 if not a.begin and a.mode=='full' and not a.end:a.end=dt.datetime.now(dt.timezone.utc).isoformat()
 checkpoint=None;identity=None;reporting_bounds=None;start=a.start;end=a.end;rates=None
 try:
  reporting_bounds=reporting_boundaries(a.from_snapshot,a.to_snapshot,a.task) if a.mode=='reporting' else None
  if a.mode=='reporting' and (a.begin or a.turn_id or a.start or a.end or a.checkpoint):raise ValueError('reporting mode uses only --from/--to boundaries')
  if reporting_bounds and (not a.output_dir or a.output_dir.resolve() in {a.from_snapshot.parent.resolve(),a.to_snapshot.parent.resolve()}):raise ValueError('reporting output-dir must be separate from R0/R1 source directories')
  if reporting_bounds:
   a.start=reporting_bounds['start'];a.end=reporting_bounds['end'];a.rates=a.rates or reporting_bounds['rates'];start=a.start;end=a.end
   if a.session_id and reporting_bounds.get('known_root') and a.session_id!=reporting_bounds['known_root']:raise ValueError('reporting new root conflicts with known snapshot root')
   if not a.session_id and not reporting_bounds['root']:
    rates=json.loads(reporting_bounds['rates'].read_text(encoding='utf-8'))
    participants=json.loads(a.participants.read_text(encoding='utf-8')) if a.participants else None
    data=task_accounting.write_unknown(out,a.task,reporting_bounds['upstream_reason'],start,end,participants=participants,rates=rates,reporting=True)
    write(out/'collection_status.json',{'status':'PARTIAL','reason_code':reporting_bounds['upstream_reason'],'task':a.task,'stages':data['stages']})
    if a.seal:
     (out/'usage.jsonl').write_text('',encoding='utf-8')
     if os.name=='posix':(out/'usage.jsonl').chmod(0o600)
     accounting_scope.seal_output(out,a.task)
    print(str(out/'activity.md'));return
   a.session_id=a.session_id or reporting_bounds['root']
  if not a.begin and not a.checkpoint and a.mode=='full' and (out/'checkpoint.json').exists():a.checkpoint=out/'checkpoint.json'
  checkpoint=task_accounting.load_checkpoint(a.checkpoint,a.task) if a.checkpoint and not a.begin else None
  if a.begin:
   target=a.checkpoint or out/'checkpoint.json'
   rate_path=a.rates or project/'config/model_rates.json'
   rates=json.loads(rate_path.read_text(encoding='utf-8')) if rate_path.exists() else {}
   checkpoint=accounting_scope.save_begin(target,out,a.task,rates,a.start,a.turn_id)
   candidates=native_binding.capture_runtime_candidates(session_id=a.session_id,turn_id=a.turn_id)
   binding=task_accounting.save_binding(target,project,candidates,a.begin_marker,a.native_call_id)
   identity=native_binding.probe(a.codex_home,project,a.task,marker=binding['marker'],call_id=binding['call_id'],candidates=candidates,receipt=binding.get('begin_receipt'))
   limits=[]
   if identity.get('root'):
    threads,errors=scan(a.codex_home,project,identity['root'])
    limits=read_limit_envelope(a.limit_start_json) if a.limit_start_json else recorded_limits(threads[identity['root']],checkpoint['start'],a.limit_account_key,a.limit_bucket)
    if a.limit_bucket:limits=[x for x in limits if x['bucket']==a.limit_bucket]
    if any(stamp(x['observed_at'])>stamp(checkpoint['start']) or (stamp(checkpoint['start'])-stamp(x['observed_at'])).total_seconds()>120 for x in limits):raise ValueError('start limit observation outside checkpoint boundary tolerance')
   # Weekly observations are bound to immutable checkpoint, never written into it.
   if limits:
    task_accounting.private_write(target.with_name(target.name+'.observations.json'),{'checkpoint_sha256':task_accounting.checkpoint_sha(target),'weekly_start':limits})
   task_accounting.claim_turn(target,project,identity)
   task_accounting.bind_checkpoint(target,checkpoint,identity,identity.get('turn_id'))
   checkpoint=task_accounting.load_checkpoint(target,a.task)
   write(out/'collection_status.json',{'status':'PARTIAL' if not identity['root'] or not identity.get('task_scope_linked') else 'OK','reason_code':identity['reason_code'],'stage_code':identity['stage_code'],'diagnostic_code':identity.get('diagnostic_code'),'task_scope_linked':identity['task_scope_linked'],'task':a.task,'native_checkpoint':checkpoint['native_checkpoint'],'stages':task_accounting.flags(checkpoint,identity)})
   if not identity['root']:
    participants=json.loads(a.participants.read_text()) if a.participants else None
    data=agent_activity.unknown_summary(a.task,identity['reason_code'],participants);data['scope']={'start':checkpoint['start'],'end':None,'root':None,'boundary':checkpoint['boundary']};data['identity']=identity;data['tariff_sha256']=checkpoint['tariff_sha256'];data['stages']=task_accounting.flags(checkpoint,identity)
    write(out/'activity.json',data);(out/'activity.md').write_text(task_accounting.portable_report(agent_activity.render(data),data),encoding='utf-8')
   print('ACCOUNTING_BEGIN_RECEIPT '+json.dumps(binding['begin_receipt'],sort_keys=True,separators=(',',':')))
   print(str(target));return
  # Recheck original source evidence; an old verified receipt is never authority.
  current=native_binding.capture_runtime_candidates(session_id=a.session_id or ((checkpoint or {}).get('root') if not (a.checkpoint and a.checkpoint.with_name(a.checkpoint.name+'.binding.json').exists()) else None),turn_id=a.turn_id or ((checkpoint or {}).get('turn_id') if not (a.checkpoint and a.checkpoint.with_name(a.checkpoint.name+'.binding.json').exists()) else None))
  binding=task_accounting.load_binding(a.checkpoint,project) if checkpoint else (reporting_bounds or {}).get('binding')
  if binding and binding.get('project')!=str(project):raise ValueError('original binding project mismatch')
  legacy_binding=False
  if binding:
   task_accounting.check_candidates(binding['candidates'],current)
   if a.begin_marker and a.begin_marker!=binding.get('marker') or a.native_call_id and a.native_call_id!=binding.get('call_id'):raise ValueError('original tool proof conflict')
   legacy_binding=not binding.get('marker') and not binding.get('call_id') and bool(binding['candidates'].get('session_id') or a.session_id or (checkpoint or {}).get('root'))
   selected_candidates=native_binding.capture_runtime_candidates(env={},session_id=a.session_id or (checkpoint or {}).get('root'),turn_id=a.turn_id or (checkpoint or {}).get('turn_id') or (reporting_bounds or {}).get('turn_id')) if legacy_binding else binding['candidates']
   identity=native_binding.probe(a.codex_home,project,a.task,marker=binding.get('marker'),call_id=binding.get('call_id'),candidates=selected_candidates,receipt=binding.get('begin_receipt'))
  else:
   if not current.get('session_id') and current.get('reason_code')=='RUNTIME_CANDIDATES_CAPTURED':
    discovered=accounting_scope.probe_identity(a.codex_home,project,a.task,turn_id=None)
    if discovered.get('root') and discovered.get('task_scope_linked'):
     current=native_binding.capture_runtime_candidates(env={},session_id=discovered['root'],turn_id=current.get('turn_id'))
   identity=native_binding.probe(a.codex_home,project,a.task,candidates=current)
  if binding and any(current.get(k) and identity.get(v) and current[k]!=identity[v] for k,v in [('session_id','root'),('turn_id','turn_id')]):raise ValueError('RUNTIME_ID_CONFLICT: current context differs from original proof')
  root=identity.get('root')
  if not root:raise ValueError('ROOT_IDENTITY_AMBIGUOUS: '+identity.get('stage_code','unknown'))
  threads,errors=scan(a.codex_home,project,root)
  if (not binding or legacy_binding) and identity.get('turn_verified') and exact_task_fields(a.codex_home,threads,root,identity.get('turn_id'),a.task):
   identity['task_scope_linked']=True;identity['stage_code']='ROOT_TASK_LINKED';identity['reason_code']='LEGACY_EXACT_NATIVE_TASK_FIELDS'
  if checkpoint:
   task_accounting.claim_turn(a.checkpoint,project,identity)
   task_accounting.bind_checkpoint(a.checkpoint,checkpoint,identity,identity.get('turn_id'))
   checkpoint=task_accounting.load_checkpoint(a.checkpoint,a.task)
  if a.bind:
   if not checkpoint:raise ValueError('bind requires original --checkpoint')
   write(out/'collection_status.json',{'status':'OK' if identity.get('task_scope_linked') else 'PARTIAL','reason_code':identity.get('reason_code'),'stage_code':identity.get('stage_code'),'diagnostic_code':identity.get('diagnostic_code'),'task':a.task,'stages':task_accounting.flags(checkpoint,identity)})
   print(str(a.checkpoint));return
  start,end=a.start,a.end
  turn=identity.get('turn_id')
  if turn:
   native_start,native_end=scope(threads,root,turn)
   start=max([native_start,checkpoint['start']],key=stamp) if checkpoint else max([native_start,a.start],key=stamp) if reporting_bounds else native_start
   end=min([v for v in [end,native_end] if v],key=stamp) if end or native_end else None
  elif checkpoint:start=checkpoint['start']
  if not start:raise ValueError('task boundaries unknown; use --turn-id, --checkpoint or --start/--end')
  end=end or dt.datetime.now(dt.timezone.utc).isoformat()
  rate_path=a.rates or (Path(checkpoint['rates_snapshot']) if checkpoint and checkpoint.get('rates_snapshot') else out/'rates_snapshot.json' if (out/'rates_snapshot.json').exists() else project/'config/model_rates.json')
  if checkpoint and checkpoint.get('rates_snapshot') and not a.rates and not rate_path.exists():raise ValueError('checkpoint tariff snapshot missing; recover the archived file')
  rates=json.loads(rate_path.read_text()) if rate_path.exists() else {}
  if checkpoint and checkpoint.get('tariff_sha256') and hashlib.sha256(json.dumps(rates,sort_keys=True,ensure_ascii=False).encode()).hexdigest()!=checkpoint['tariff_sha256']:raise ValueError('checkpoint tariff snapshot changed')
  data,calls=collect(threads,root,a.task,start,end,rates);data['warnings']+=errors
  if turn:data,calls=scoped_turn_calls(data,calls,threads,root,turn,a.task,rates,a.expect_turn_id,spawn_start=((checkpoint or (reporting_bounds or {}).get('checkpoint_provenance') or {}).get('start')))
  if not identity.get('task_scope_linked'):
   participants=json.loads(a.participants.read_text(encoding='utf-8')) if a.participants else None
   data=task_accounting.write_unknown(out,a.task,'TASK_SCOPE_UNKNOWN',start,end,identity,participants,rates,reporting=reporting_bounds)
   attach_checkpoint_provenance(data,a.checkpoint,checkpoint)
   data['stages']=task_accounting.flags(checkpoint,identity,data)
   write(out/'activity.json',data);(out/'usage.jsonl').write_text('',encoding='utf-8')
   if os.name=='posix':(out/'usage.jsonl').chmod(0o600)
   write(out/'collection_status.json',{'status':'PARTIAL','reason_code':'TASK_SCOPE_UNKNOWN','stage_code':identity.get('stage_code'),'diagnostic_code':identity.get('diagnostic_code'),'task':a.task,'stages':data['stages']})
   if a.seal:accounting_scope.seal_output(out,a.task)
   print(str(out/'activity.md'));return
  if a.runtime_events:runtime_observations.attach(data,threads,runtime_observations.adapter_events(a.runtime_events,a.task,{r['agent'] for r in data['rows']},start,end))
  if a.lifecycle_events:apply_lifecycle(data,jsonl(a.lifecycle_events))
  if a.participants:agent_activity.merge_participants_unknown(data,json.loads(a.participants.read_text(encoding='utf-8')))
  if data.get('participants_status')!='known_usage_unattributed' and not errors and len(descendants(threads,root))==1 and all(not t['broken'] for t in threads.values()):data['participants_status']='complete_root_only'
  elif 'participants_status' not in data:data['participants_status']='observed' if len(data['rows'])>1 else 'unknown'
  if not identity.get('task_scope_linked'):
   data['warnings'].append('Root verified; native TASK link unknown: bounded interval subtotal only')
   for values in data['total'].values():values['partial']=True
  if errors:
   for values in data['total'].values():values['partial']=True
   data['cost_coverage']['scope_complete']=False
  starts=(checkpoint or {}).get('weekly_start',[])
  observations=a.checkpoint.with_name(a.checkpoint.name+'.observations.json') if a.checkpoint else None
  if observations and observations.exists():
   saved=json.loads(observations.read_text(encoding='utf-8'))
   if saved.get('checkpoint_sha256')!=task_accounting.checkpoint_sha(a.checkpoint):raise ValueError('weekly observation checkpoint mismatch')
   starts=saved.get('weekly_start',[])
  if a.limit_start_json:starts=read_limit_envelope(a.limit_start_json)
  elif not checkpoint:starts=recorded_limits(threads[root],start,a.limit_account_key,a.limit_bucket)
  ends=read_limit_envelope(a.limit_end_json) if a.limit_end_json else recorded_limits(threads[root],end,a.limit_account_key,a.limit_bucket)
  if a.limit_bucket:
   starts=[x for x in starts if x['bucket']==a.limit_bucket];ends=[x for x in ends if x['bucket']==a.limit_bucket]
  boundary_ok=all(0<=(stamp(boundary)-stamp(x['observed_at'])).total_seconds()<=120 for items,boundary in ((starts,start),(ends,end)) for x in items)
  data['weekly_allowance']=weekly_usage.select_pair(starts,ends,data['total']['cost'],a.limit_load_scope) if boundary_ok else dict(weekly_usage.compare(None,None,data['total']['cost']),reason='limit observations outside task boundary tolerance')
  attach_checkpoint_provenance(data,a.checkpoint,checkpoint)
  if reporting_bounds:
   data['checkpoint_provenance']=reporting_bounds.get('checkpoint_provenance');data['original_binding']=reporting_bounds.get('binding')
   if 'initial_boundary' in reporting_bounds['work'].get('scope',{}):data['scope']['initial_boundary']=reporting_bounds['work']['scope']['initial_boundary']
  data['schema']='activity-summary-1.6'
  data['identity']=identity;data['accounting_status']=accounting_scope.outcome(data,identity);data['stages']=task_accounting.flags(checkpoint,identity,data)
  missing_models=sorted({str(c.get('model')) for c in calls if c.get('model') not in rates})
  if missing_models:data['warnings'].append('Missing exact tariff models: '+', '.join(missing_models)+'; counts retained, cost unknown/partial. Project-owned rates are not replaced.')
  data['scope']['boundary']=effective_boundary(identity)
  existing_snapshot=out/'rates_snapshot.json'
  if existing_snapshot.exists() and json.loads(existing_snapshot.read_text(encoding='utf-8'))!=rates:raise ValueError('tariff snapshot already exists with different rates; use a new output directory for explicit repricing')
  raw=json.dumps(rates,sort_keys=True,ensure_ascii=False).encode();data['tariff_sha256']=hashlib.sha256(raw).hexdigest()
  write(out/'collection_status.json',{'status':'PARTIAL' if data['accounting_status']!='COMPLETE_RECORDED' or any(v['partial'] for v in data['total'].values()) else 'OK','task':a.task,'warnings':data['warnings'],'reason_code':data['accounting_status'],'stage_code':identity.get('stage_code'),'diagnostic_code':identity.get('diagnostic_code'),'stages':data['stages']})
  data['diagnostic_evidence']=['activity.json','collection_status.json']
  write(out/'rates_snapshot.json',rates);write(out/'activity.json',data)
  (out/'usage.jsonl').write_text(''.join(json.dumps(c,ensure_ascii=False)+'\n' for c in calls),encoding='utf-8')
  if os.name=='posix':(out/'usage.jsonl').chmod(0o600)
  if reporting_bounds and data['tariff_sha256']!=reporting_bounds['tariff_sha256']:raise ValueError('reporting repricing forbidden; use frozen R0 tariff')
  if a.mode=='reporting':
   add_reporting(data,reporting_bounds,calls);write(out/'activity.json',data)
  report=(agent_activity.render_reporting(data) if a.mode=='reporting' else agent_activity.render(data))+'\nScope: '+start+' → '+end+'\n\n'+data['assurance']+'\n\nTariff SHA-256: `'+data['tariff_sha256']+'`. '+data['cost_basis']+'\n'
  if data['warnings']:report+='\n'+'\n'.join('- '+x for x in data['warnings'])+'\n'
  (out/'activity.md').write_text(task_accounting.portable_report(report,data),encoding='utf-8')
  if a.seal:accounting_scope.seal_output(out,a.task)
  print(str(out/'activity.md'))
 except (ValueError,OSError,KeyError,TypeError,ArithmeticError) as e:
  reason='ROOT_IDENTITY_AMBIGUOUS' if 'ROOT_IDENTITY_AMBIGUOUS' in str(e) else 'PARTIAL_WINDOW'
  write(out/'collection_status.json',{'status':'BLOCKED','execution_error':'PERMISSION_DENIED' if isinstance(e,PermissionError) else None,'reason':str(e),'reason_code':reason,'task':a.task})
  try:
   participants=json.loads(a.participants.read_text(encoding='utf-8')) if a.participants else None
   if checkpoint:
    start=checkpoint['start']
    snap=Path(checkpoint['rates_snapshot'])
    if rates is None and snap.is_file():rates=json.loads(snap.read_text(encoding='utf-8'))
   data=task_accounting.write_unknown(out,a.task,reason,start,end,identity,participants,rates,reporting=reporting_bounds,execution_error='PERMISSION_DENIED' if isinstance(e,PermissionError) else None)
   attach_checkpoint_provenance(data,a.checkpoint,checkpoint)
   data['stages']=task_accounting.flags(checkpoint,identity,data);write(out/'activity.json',data)
   write(out/'collection_status.json',{'status':'BLOCKED','execution_error':'PERMISSION_DENIED' if isinstance(e,PermissionError) else None,'reason':str(e),'reason_code':reason,'stage_code':(identity or {}).get('stage_code'),'diagnostic_code':(identity or {}).get('diagnostic_code'),'task':a.task,'stages':data['stages']})
  except (ValueError,OSError,TypeError,KeyError):
   task_accounting.write_unknown(out,a.task,reason,start,end,identity)
  p.exit(2,str(e)+'\n')
if __name__=='__main__':main()
