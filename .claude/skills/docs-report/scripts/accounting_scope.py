"""Bounded task/root provenance and optional interval guards; no usage reconstruction.

Only supported native metadata/task_started fields are read. CWD locates candidates,
but never proves task identity. No prompts, commands or private trace bodies export.
"""
import datetime as dt,hashlib,json,itertools,os
from pathlib import Path

def stamp(value):
    result=dt.datetime.fromisoformat(value.replace('Z','+00:00'))
    if result.tzinfo is None:raise ValueError('boundary needs timezone')
    return result

def digest(rates):return hashlib.sha256(json.dumps(rates,sort_keys=True,ensure_ascii=False).encode()).hexdigest()

def save_begin(target,out,task,rates,start=None,turn_id=None):
    """Preserve available time/rates before any root probe; no native checkpoint claim."""
    if target.exists():raise ValueError('checkpoint already exists; do not move the task start')
    boundary=stamp(start).astimezone(dt.timezone.utc).isoformat() if start else dt.datetime.now(dt.timezone.utc).isoformat()
    snapshot=out/'rates_snapshot.json'
    if snapshot.exists() and json.loads(snapshot.read_text(encoding='utf-8'))!=rates:
        raise ValueError('existing tariff snapshot differs; use a new scope directory')
    out.mkdir(parents=True,exist_ok=True);snapshot.write_text(json.dumps(rates,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    checkpoint={'task':task,'root':None,'turn_id':turn_id,'start':boundary,'rates_snapshot':str(snapshot.resolve()),'tariff_sha256':digest(rates),
                'native_checkpoint':False,'boundary':'time-bound; root-unknown; preparation before start excluded','weekly_start':[]}
    target.parent.mkdir(parents=True,exist_ok=True)
    fd=os.open(target,os.O_WRONLY|os.O_CREAT|os.O_EXCL|getattr(os,'O_NOFOLLOW',0),0o600)
    with os.fdopen(fd,'w',encoding='utf-8') as f:f.write(json.dumps(checkpoint,ensure_ascii=False,indent=2)+'\n')
    if os.name=='posix':snapshot.chmod(0o600)
    return checkpoint

def _parent(meta):
    if meta.get('parent_thread_id'):return meta['parent_thread_id']
    source=meta.get('source',{})
    if isinstance(source,dict):
        sub=source.get('subagent',{})
        if isinstance(sub,dict):
            spawn=sub.get('thread_spawn',{})
            if isinstance(spawn,dict):return spawn.get('parent_thread_id')
    return meta.get('parent_thread_id')

def _safe_ref(path, base, line=1):
    """Portable diagnostic reference, never native filename/ID/private path."""
    key=str(path.relative_to(base))
    return 'native:'+hashlib.sha256(key.encode()).hexdigest()[:16]+'#L'+str(line)


def _paths_bounded(base,max_paths,max_entries):
    import os
    paths=[];pending=[base];entries=0;skips={};limited=False
    while pending:
        directory=pending.pop()
        try:
            with os.scandir(directory) as scan:
                children=[]
                for entry in scan:
                    entries+=1
                    if entries>max_entries:limited=True;break
                    if entry.is_symlink():skips['SYMLINK_SKIPPED']=skips.get('SYMLINK_SKIPPED',0)+1;continue
                    if entry.is_dir(follow_symlinks=False):children.append(Path(entry.path))
                    elif entry.is_file(follow_symlinks=False) and entry.name.startswith('rollout-') and entry.name.endswith('.jsonl'):
                        paths.append(Path(entry.path))
                        if len(paths)>max_paths:limited=True;break
                pending.extend(sorted(children,reverse=True))
        except PermissionError:skips['ACCESS_DENIED']=skips.get('ACCESS_DENIED',0)+1
        except OSError:skips['DIRECTORY_UNREADABLE']=skips.get('DIRECTORY_UNREADABLE',0)+1
        if limited:break
    return sorted(paths[:max_paths]),limited,entries,skips


def probe_identity(home,project,task,explicit=None,turn_id=None,max_files=512,max_lines=512,
                   max_paths=4096,max_entries=32768,max_metadata_bytes=262144,max_bytes=33554432):
    """Read-only bounded native root/TASK discovery; no CWD/time/title inference.

    Exact caller ID is checked against actual metadata, not authenticated by a
    string. Filename priority accelerates lookup only. Incomplete global coverage
    never proves unique TASK linkage. Diagnostic refs are hashed, source IDs stay
    in the protected local root field only. Limits apply to bytes, not characters.
    """
    if any(type(v) is not int or v<1 for v in [max_files,max_lines,max_paths,max_entries,max_metadata_bytes,max_bytes]):raise ValueError('positive bounded discovery limits required')
    home=Path(home);base=home/'sessions';roots={};duplicates=set();links={};refs=[];skip={};errors=[]
    stats={'paths_seen':0,'metadata_read':0,'metadata_bytes':0,'index_lines':0,'turn_lines':0,'entries_seen':0,'readable_files':0}
    def omission(code):
        skip[code]=skip.get(code,0)+1
    try:base.stat();exists=True
    except FileNotFoundError:exists=False;omission('SESSIONS_DIRECTORY_MISSING')
    except PermissionError:exists=False;omission('ACCESS_DENIED')
    except OSError:exists=False;omission('SESSIONS_DIRECTORY_UNREADABLE')
    paths=[];limited=False
    if exists:
        paths,limited,entries,discovery_skips=_paths_bounded(base,max_paths,max_entries)
        stats['entries_seen']=entries;skip.update(discovery_skips);stats['paths_seen']=len(paths)
        if limited:omission('DISCOVERY_ENUMERATION_CAP')
    # Filename is only I/O priority. Every selected candidate must match session_meta.id.
    if explicit:paths.sort(key=lambda p:(explicit not in p.name,p.as_posix()))
    if len(paths)>max_files:limited=True;omission('METADATA_FILE_CAP')
    for path in paths[:max_files]:
        remaining=max_bytes-stats['metadata_bytes']
        if remaining<=0:limited=True;omission('METADATA_TOTAL_BYTE_CAP');break
        try:
            with path.open('rb') as f:line=f.readline(min(max_metadata_bytes+1,remaining))
            stats['readable_files']+=1;stats['metadata_read']+=1;stats['metadata_bytes']+=len(line)
            ref=_safe_ref(path,home);refs.append(ref)
            if len(line)>max_metadata_bytes or (not line.endswith(b'\n') and len(line)>=remaining):omission('METADATA_OVERSIZED');limited=True;continue
            try:rec=json.loads(line)
            except (ValueError,UnicodeError,RecursionError):omission('METADATA_MALFORMED');continue
            m=rec.get('payload') if isinstance(rec,dict) else None
            if not isinstance(m,dict) or rec.get('type')!='session_meta' or not isinstance(m.get('id'),str) or not m['id']:
                omission('METADATA_UNSUPPORTED');continue
            if _parent(m):continue
            tid=m['id']
            if tid in roots:duplicates.add(tid);omission('DUPLICATE_NATIVE_ID');continue
            roots[tid]={'path':path,'ref':ref}
            if m.get('task_id')==task or m.get('task_marker')==task:links.setdefault(tid,[]).append(ref)
        except PermissionError:omission('ACCESS_DENIED')
        except OSError:omission('METADATA_UNREADABLE')
    # Exact native TASK fields only; chat titles/thread_name and prompt bodies never establish linkage.
    index=home/'session_index.jsonl';remaining=max_lines
    try:
        with index.open('rb') as f:
            for n,line in enumerate(iter(lambda:f.readline(16385),b''),1):
                if remaining<=0:limited=True;omission('INDEX_LINE_CAP');break
                remaining-=1;stats['index_lines']+=1
                if len(line)>16384:limited=True;omission('INDEX_OVERSIZED');break
                try:item=json.loads(line)
                except (ValueError,UnicodeError,RecursionError):omission('INDEX_MALFORMED');continue
                if not isinstance(item,dict):omission('INDEX_UNSUPPORTED');continue
                tid=item.get('id') or item.get('thread_id')
                if not isinstance(tid,str) or tid not in roots:continue
                if item.get('task_id')==task or item.get('task_marker')==task:
                    ref=_safe_ref(index,home,n);refs.append(ref);links.setdefault(tid,[]).append(ref)
    except FileNotFoundError:pass
    except PermissionError:omission('INDEX_ACCESS_DENIED')
    except OSError:omission('INDEX_UNREADABLE')
    if turn_id:
        # Search only relevant exact root when supplied; no scan of private message text for TASK names.
        for tid,row in sorted(roots.items(),key=lambda x:(x[0]!=explicit,x[0])):
            if explicit and tid!=explicit:continue
            try:
                with row['path'].open('rb') as f:
                    # First metadata has its independent larger cap; then bounded event lines.
                    f.readline(max_metadata_bytes+1)
                    for n,line in enumerate(iter(lambda:f.readline(16385),b''),2):
                        if remaining<=0:limited=True;omission('TURN_LINE_CAP');break
                        remaining-=1;stats['turn_lines']+=1
                        if len(line)>16384:limited=True;omission('TURN_RECORD_OVERSIZED');break
                        try:rec=json.loads(line)
                        except (ValueError,UnicodeError,RecursionError):omission('TURN_MALFORMED');continue
                        p=rec.get('payload') if isinstance(rec,dict) else None
                        if isinstance(p,dict) and rec.get('type')=='event_msg' and p.get('type')=='task_started' and p.get('turn_id')==turn_id:
                            ref=_safe_ref(row['path'],home,n);links.setdefault(tid,[]).append(ref);refs.append(ref)
            except OSError:omission('TURN_UNREADABLE')
    # Any skipped potential identity is a loss of coverage, not evidence of uniqueness.
    incomplete=limited or bool(skip)
    selected=None;basis='unknown';stage='NO_TASK_LINK'
    if not exists:stage='SESSIONS_DIRECTORY_MISSING' if 'SESSIONS_DIRECTORY_MISSING' in skip else 'SESSIONS_DIRECTORY_UNREADABLE'
    elif not paths:stage='NO_READABLE_FILES' if skip else 'NO_ROLLOUT_FILES'
    elif not roots:stage='NO_READABLE_FILES' if not stats['readable_files'] else 'NO_SUPPORTED_METADATA'
    elif duplicates:stage='MULTIPLE_EXACT_ROOTS'
    elif explicit and explicit not in roots:stage='CALLER_ID_MISMATCH'
    elif incomplete:stage='INCOMPLETE_COVERAGE'
    elif explicit:
        selected=explicit;basis='caller_id_verified_against_native_metadata';stage='ROOT_TASK_LINKED' if explicit in links else 'ROOT_FOUND_TASK_LINK_UNKNOWN'
    elif len(links)>1:stage='MULTIPLE_TASK_ROOTS'
    elif len(links)==1:selected=next(iter(links));basis='native_exact_task_or_turn_link';stage='ROOT_TASK_LINKED'
    reason='ROOT_IDENTITY_CONFIRMED' if selected else 'ROOT_IDENTITY_AMBIGUOUS'
    return {'root':selected,'basis':basis,'reason_code':reason,'stage_code':stage,'task_scope_linked':bool(selected and selected in links),
            'native_id_verified':bool(selected),'candidate_count':len(roots),'matched_task_candidates':len(links),'candidate_hashes':[hashlib.sha256(i.encode()).hexdigest()[:16] for i in sorted(roots)][:64],
            'evidence_refs':list(dict.fromkeys(refs))[:64],'selected_refs':links.get(selected,[roots[selected]['ref']] if selected else []),
            'probe_count':1,'coverage_limited':incomplete,'errors':sorted(skip),'skip_counts':skip,'stats':stats,
            'limits':{'metadata_files':max_files,'enumerated_paths':max_paths,'directory_entries':max_entries,'metadata_line_bytes':max_metadata_bytes,'metadata_total_bytes':max_bytes,'index_turn_lines':max_lines},'product_may_continue':True}


def outcome(data=None,identity=None,runner_available=True):
    """Classify reason independently from runner exit and pricing completeness."""
    if not runner_available:return 'RUNNER_UNAVAILABLE'
    if identity and not identity.get('root'):return 'ROOT_IDENTITY_AMBIGUOUS'
    if not data:return 'NO_ATTRIBUTABLE_USAGE'
    if any(d.get('kind') in {'counter_conflict','counter_boundary_overlap'} for d in data.get('diagnostics',[])) or any('conflicting repeated snapshot' in s for s in data.get('warnings',[])):return 'COUNTER_CONFLICT'
    if data.get('total',{}).get('model_call_count',{}).get('value') in (None,0):return 'NO_ATTRIBUTABLE_USAGE'
    if identity and identity.get('task_scope_linked') is False:return 'PARTIAL_WINDOW'
    if any(data['total'].get(k,{}).get('partial',True) for k in ['in','cached_in','out','model_call_count']):return 'PARTIAL_WINDOW'
    return 'COMPLETE_RECORDED'

def correction_scope(kind,number=1):
    """Small notes do not create accounting; substantial continuation keeps original frozen."""
    if kind=='minor':return {'new_table':False,'rewrite_original':False,'scope':None}
    if kind=='substantial' and type(number) is int and number>0:return {'new_table':True,'rewrite_original':False,'scope':f'continuation-{number:02d}'}
    if kind=='new_task':return {'new_table':True,'rewrite_original':False,'scope':'new TASK boundary and REPORT'}
    raise ValueError('unknown correction scope')

def ensure_disjoint(scopes):
    """Require bounded same-root disjoint intervals/record IDs before any combined estimate."""
    for i,a in enumerate(scopes):
        if stamp(a['start'])>=stamp(a['end']):raise ValueError('invalid interval')
        for b in scopes[i+1:]:
            if not a.get('root') or not b.get('root'):raise ValueError('unknown provenance cannot certify disjoint scope')
            if a['root']==b['root'] and max(stamp(a['start']),stamp(b['start']))<min(stamp(a['end']),stamp(b['end'])):raise ValueError('overlapping scopes')
            if set(a.get('record_ids',[]))&set(b.get('record_ids',[])):raise ValueError('overlapping source records')
    return True

def seal_output(out,task):
    """Explicitly seal accepted artifact hashes; no automatic sealing at each snapshot."""
    marker=out/'sealed_interval.json'
    if marker.exists():raise ValueError('interval already sealed')
    files=['activity.json','activity.md','rates_snapshot.json','usage.jsonl','collection_status.json']
    if not all((out/n).is_file() for n in files):raise ValueError('complete artifact set needed to seal')
    data=json.loads((out/'activity.json').read_text())
    if data['task']!=task:raise ValueError('seal TASK mismatch')
    record={'task':task,'scope':data.get('scope'), 'sha256':{n:hashlib.sha256((out/n).read_bytes()).hexdigest() for n in files}}
    marker.write_text(json.dumps(record,indent=2)+'\n',encoding='utf-8')
    if os.name=='posix':marker.chmod(0o600)
    return record
