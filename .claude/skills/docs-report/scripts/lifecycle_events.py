#!/usr/bin/env python3
"""Explicit bounded lifecycle metadata; never infers platform controls or tokens."""
import argparse,json,datetime as dt
from pathlib import Path
EVENTS={'task_start','spawn','turn_start','checkpoint','budget_trigger','completed','interrupt','close_requested','close_observed','spawn_blocked','product_work_end','reporting_end','runtime_incident'}
FIELDS={'reporter','runtime_id','parent_id','role','fork_turns_requested','block','revision','evidence_ref','reason','session_history_state','root_session_control','spawn_authority','requested_sandbox_mode','requested_approval_policy','scope','project_context','usage_checkpoint','mode','max_workers','max_concurrency','model_call_count','current_input_tokens','cumulative_input_tokens','collector_run_count','raw_trace_investigation'}
def record(path,task,event,values):
 if event not in EVENTS or not task or any(x in task for x in ('/','\\','..')):raise ValueError('invalid event/task')
 if not isinstance(values,dict) or set(values)-FIELDS:raise ValueError('unsupported lifecycle fields; no prompts/raw evidence')
 for key,v in values.items():
  if key in {'max_workers','max_concurrency','model_call_count','current_input_tokens','cumulative_input_tokens','collector_run_count'}:
   if type(v) is not int or v<0:raise ValueError('numeric lifecycle field invalid')
  elif v is not None and (not isinstance(v,str) or not v.strip() or '\n' in v or len(v)>1000):raise ValueError('metadata must be bounded single-line text or null')
 if values.get('fork_turns_requested') not in (None,'none','all','default','unsupported'):raise ValueError('invalid requested fork mode')
 if event=='task_start':
  validate_readiness(values)
 if event=='close_observed':raise ValueError('use native runtime observations for close/release evidence')
 item={'schema':'agent-lifecycle-1.1','task':task,'event':event,'timestamp':dt.datetime.now(dt.timezone.utc).isoformat(),**values}
 path.parent.mkdir(parents=True,exist_ok=True)
 with path.open('a',encoding='utf-8') as f:f.write(json.dumps(item,ensure_ascii=False)+'\n')
 return item

def validate_readiness(values):
 if values.get('session_history_state') not in {'fresh','continuing','unknown'}:raise ValueError('session_history_state required')
 if values.get('root_session_control') not in {'available','unavailable','unknown'}:raise ValueError('root_session_control required')

def readiness_action(history,control,authorized_continuation=False):
 validate_readiness({'session_history_state':history,'root_session_control':control})
 if history=='fresh':return 'ready_current_fresh_thread'
 if history=='unknown':return 'record_uncertainty_and_check_frontier'
 if authorized_continuation:return 'authorized_continuation_with_saved_frontier'
 return 'save_frontier_then_fresh_session' if control=='available' else 'save_frontier_and_continuation_command'

def evaluate_budget(observed,settings):
 """No universal thresholds; unavailable metrics stay unknown, not a pass."""
 mode=settings.get('mode','off')
 if mode not in {'off','shadow','enforce'}:raise ValueError('invalid budget mode')
 triggers=[];unknown=[]
 for field in ('model_call_count','current_input_tokens','cumulative_input_tokens','completed_blocks'):
  limit=settings.get('max_'+field)
  if limit is None:continue
  if type(limit) is not int or limit<=0:raise ValueError('budget limits must be positive integers')
  value=observed.get(field)
  if value is None:unknown.append(field);continue
  if type(value) is not int or value<0:raise ValueError('invalid budget observation')
  if value>=limit:triggers.append(field)
 return {'mode':mode,'triggers':triggers,'unknown_metrics':unknown,'action':'checkpoint_then_fresh_worker' if mode=='enforce' and triggers else 'record_shadow_trigger' if mode=='shadow' and triggers else 'no_configured_guard' if mode=='off' else 'continue_with_unknown_monitoring' if unknown else 'continue'}


def main():
 p=argparse.ArgumentParser();p.add_argument('--path',type=Path,required=True);p.add_argument('--task',required=True);p.add_argument('--event',choices=sorted(EVENTS),required=True);p.add_argument('--metadata-json',required=True);a=p.parse_args()
 try:print(json.dumps(record(a.path,a.task,a.event,json.loads(a.metadata_json)),ensure_ascii=False))
 except (ValueError,OSError) as e:p.exit(2,str(e)+'\n')
if __name__=='__main__':main()


def start_gate(history, control, standalone_major=True, authorized=False, offered=False):
    """Route root readiness without pretending to control root reset or compaction."""
    validate_readiness({'session_history_state': history, 'root_session_control': control})
    if not standalone_major or history == 'fresh' or authorized:
        return {'action': 'continue', 'offer_fresh_root': False, 'reason': 'fresh/local/already authorized'}
    if history == 'continuing' and control == 'unavailable':
        return {'action': 'handoff_wait_choice', 'offer_fresh_root': not offered,
                'reason': 'one fresh-root offer before costly standalone work; no repeated approval'}
    return {'action': readiness_action(history, control), 'offer_fresh_root': False, 'reason': 'retain uncertainty or supported root control'}
