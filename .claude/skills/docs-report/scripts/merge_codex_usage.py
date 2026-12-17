#!/usr/bin/env python3
"""Merge explicitly attributed Codex source directories, without reading rollouts."""
import argparse,hashlib,json
from pathlib import Path
import agent_activity
from collect_codex_usage import stamp

def merge(sources,task):
 rows=[];calls=[];scopes=[];warnings=[];diagnostics=[];seen_agents=set();seen_calls=set();rates=None;partial={k:False for k in ('in','cached_in','out','cost')}
 for source in sources:
  source=Path(source)
  data=json.loads((source/'activity.json').read_text(encoding='utf-8'))
  tariff=json.loads((source/'rates_snapshot.json').read_text(encoding='utf-8'))
  if data.get('task')!=task:raise ValueError('source TASK mismatch')
  checksum=hashlib.sha256(json.dumps(tariff,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
  if data.get('tariff_sha256')!=checksum:raise ValueError('tariff snapshot hash mismatch')
  if rates is None:rates=tariff
  elif tariff!=rates:raise ValueError('sources require the same archived tariff')
  scope=data.get('scope')
  if not isinstance(scope,dict) or not all(scope.get(k) for k in ('root','start','end')):raise ValueError('source scope missing')
  start,end=stamp(scope['start']),stamp(scope['end'])
  if start>=end:raise ValueError('invalid source interval')
  scopes.append({'source':str(source),'scope':scope,'snapshot_time':data.get('snapshot_time'),'last_token_count':data.get('last_token_count',{}),'assurance':data.get('assurance')})
  warnings.extend(data.get('warnings',[]));diagnostics.extend(data.get('diagnostics',[]))
  for k in partial:partial[k]|=bool(data['total'].get(k,{'partial':True})['partial'])
  for row in data['rows']:
   agent=row['agent']
   if agent in seen_agents:raise ValueError('overlapping agent rows; collect one nonoverlapping scope per agent')
   seen_agents.add(agent);rows.append(row)
  for line in (source/'usage.jsonl').read_text(encoding='utf-8').splitlines():
   if not line.strip():continue
   call=json.loads(line)
   if call.get('task')!=task or call.get('agent') not in {v['agent'] for v in data['rows']}:raise ValueError('call TASK/agent mismatch')
   basis=call.get('identity_basis');key=call.get('snapshot_id') if basis=='runtime_snapshot' else call.get('response_id') if basis=='provider_response' else None
   if not key:raise ValueError('invalid source usage identity')
   if not start<stamp(call.get('timestamp'))<=end:raise ValueError('usage outside verified source interval')
   identity=(call.get('provider'),basis,key)
   if identity in seen_calls:raise ValueError('overlapping source usage')
   seen_calls.add(identity);calls.append(call)
 result=agent_activity.aggregate(rows,calls,task,rates or {})
 for k in partial:result['total'][k]['partial']|=partial[k]
 result['cost_coverage']['scope_complete']=not result['total']['cost']['partial']
 result.update(source_scopes=scopes,warnings=warnings,diagnostics=diagnostics,tariff_sha256=hashlib.sha256(json.dumps(rates or {},sort_keys=True,ensure_ascii=False).encode()).hexdigest(),assurance='Explicit source attribution; runtime counters only. Hidden inherited usage and billing completeness are not certified.')
 return result,calls,rates or {}

def main():
 import sys
 for stream in (sys.stdout,sys.stderr):
  if hasattr(stream,'reconfigure'):stream.reconfigure(encoding='utf-8')
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--source',type=Path,action='append',required=True);p.add_argument('--task',required=True);p.add_argument('--output-dir',type=Path,required=True);p.add_argument('--participants',type=Path);a=p.parse_args()
 try:
  if not a.task or any(x in a.task for x in ('/','\\','..')):raise ValueError('task must be a plain identifier')
  out=a.output_dir.resolve()
  if any(out==v.resolve() or out.is_relative_to(v.resolve()) or v.resolve().is_relative_to(out) for v in a.source):raise ValueError('output must not overlap a source directory')
  data,calls,rates=merge(a.source,a.task)
  if a.participants:agent_activity.apply_participants(data,json.loads(a.participants.read_text(encoding='utf-8')))
  out.mkdir(parents=True,exist_ok=True)
  def write(name,value):(out/name).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
  write('activity.json',data);write('rates_snapshot.json',rates)
  write('collection_status.json',{'task':a.task,'status':'PARTIAL' if any(v['partial'] for v in data['total'].values()) else 'OK','warnings':data['warnings']})
  (out/'usage.jsonl').write_text(''.join(json.dumps(c,ensure_ascii=False)+'\n' for c in calls),encoding='utf-8')
  (out/'activity.md').write_text(agent_activity.render(data)+'\n'+data['assurance']+'\n\nSource scopes: see activity.json.\n',encoding='utf-8')
  print(out/'activity.md')
 except (ValueError,OSError,KeyError,TypeError,ArithmeticError) as e:p.exit(2,str(e)+'\n')
if __name__=='__main__':main()
