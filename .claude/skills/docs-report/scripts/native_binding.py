"""Bounded native identity adapter. Synthetic format support is not live acceptance.

Typed metadata and original direct begin calls prove identity. The controlled
exec wrapper additionally requires its matched native output and frozen receipt.
Public evidence references are hashes; IDs stay local.
"""
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import re
import shlex
import stat

DEFAULT_LIMITS = dict(metadata_files=512, enumerated_paths=4096, directory_entries=32768,
                      metadata_line_bytes=262144, metadata_total_bytes=33554432,
                      trace_bytes=16777216, trace_lines=65536, trace_line_bytes=16777216)


def _id(value):
    return isinstance(value, str) and bool(re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_.:-]{0,255}', value))


def capture_runtime_candidates(env=None, session_id=None, turn_id=None):
    env = os.environ if env is None else env
    sessions = [('explicit', session_id), ('CODEX_THREAD_ID', env.get('CODEX_THREAD_ID')),
                ('CODEX_SESSION_ID', env.get('CODEX_SESSION_ID'))]
    turns = [('explicit', turn_id), ('CODEX_TURN_ID', env.get('CODEX_TURN_ID'))]
    result = {}
    invalid = False
    conflict = False
    for kind, values in [('session', sessions), ('turn', turns)]:
        rows = [{'source': source, 'value': value} for source, value in values if value is not None and value != '']
        invalid |= any(not _id(row['value']) for row in rows)
        distinct = {row['value'] for row in rows if _id(row['value'])}
        conflict |= len(distinct) > 1
        result[kind + '_candidates'] = rows
        result[kind + '_id'] = next(iter(distinct)) if len(distinct) == 1 else None
    result['reason_code'] = 'RUNTIME_ID_CONFLICT' if conflict else 'RUNTIME_ID_INVALID' if invalid else 'RUNTIME_CANDIDATES_CAPTURED'
    return result


def _reparse(info):
    return bool(getattr(info, 'st_file_attributes', 0) & 0x400)


def _check_path(path):
    path = Path(path).absolute()
    if '..' in path.parts:
        raise OSError('native traversal rejected')
    for component in [*reversed(path.parents), path]:
        info = component.lstat()
        if stat.S_ISLNK(info.st_mode) or _reparse(info):
            raise OSError('unsafe native component')


def _safe_open(path, base):
    """No symlink/reparse components, including portable no-O_NOFOLLOW fallback."""
    path, base = Path(path).absolute(), Path(base).absolute()
    path.relative_to(base)
    _check_path(path)
    for component in [base, *[base.joinpath(*path.relative_to(base).parts[:i])
                             for i in range(1, len(path.relative_to(base).parts) + 1)]]:
        info = component.lstat()
        if stat.S_ISLNK(info.st_mode) or _reparse(info):
            raise OSError('unsafe native path')
    before = path.lstat()
    fd = os.open(path, os.O_RDONLY | getattr(os, 'O_BINARY', 0) | getattr(os, 'O_NOFOLLOW', 0))
    try:
        after = os.fstat(fd)
        current = path.lstat()
        if not stat.S_ISREG(after.st_mode) or _reparse(current) or stat.S_ISLNK(current.st_mode):
            raise OSError('unsafe native file')
        if (before.st_dev, before.st_ino) != (after.st_dev, after.st_ino) or (current.st_dev, current.st_ino) != (after.st_dev, after.st_ino):
            raise OSError('native path changed')
        return os.fdopen(fd, 'rb')
    except BaseException:
        os.close(fd)
        raise


def _command_words(cmd):
    # A literal argv only: no shell expansion, escapes or compound commands.
    # Normalize Windows separators before POSIX quote splitting on every host;
    # native Windows traces must be inspectable read-only on Linux too.
    if isinstance(cmd, str) and cmd.startswith('& '):
        cmd = cmd[2:]
    if not isinstance(cmd, str) or any(c in cmd for c in '\n\r;&|<>`$%!'):
        return []
    try:
        return shlex.split(cmd.replace('\\', '/'), posix=True)
    except ValueError:
        return []


def _marker_count(cmd, marker):
    words = _command_words(cmd)
    return sum(word == '--begin-marker=' + marker or
               (word == '--begin-marker' and i + 1 < len(words) and words[i + 1] == marker)
               for i, word in enumerate(words)) if _id(marker) else 0


def _begin(cmd, task, marker, project, session_id=None, turn_id=None, call_id=None):
    argv = _command_words(cmd)
    if not argv:
        return None
    executable = argv[0].split('/')[-1]
    direct = False
    if executable in ('agents-common', 'agents-common.cmd') and argv[1:3] == ['usage', 'begin']:
        args = argv[3:]
    elif re.fullmatch(r'python(?:3(?:\.\d+)?)?(?:\.exe)?', executable) or executable in ('py', 'py.exe'):
        i = 1
        # Only the tested Python 3 launcher selector and exact harmless flags,
        # in this order. No -c/-m, arbitrary -X, env or shell wrappers.
        if executable in ('py', 'py.exe'):
            if argv[i:i + 1] != ['-3']:
                return None
            i += 1
        if argv[i:i + 1] == ['-B']:
            i += 1
        if argv[i:i + 2] == ['-X', 'utf8']:
            i += 2
        if i >= len(argv):
            return None
        script = argv[i]
        if script.endswith('/tools/common.py') or script == 'tools/common.py':
            if argv[i + 1:i + 3] != ['usage', 'begin']:
                return None
            args = argv[i + 3:]
        elif script.endswith('/collect_codex_usage.py') or script == 'collect_codex_usage.py':
            direct = True
            args = argv[i + 1:]
            if args.count('--begin') != 1:
                return None
        else:
            return None
    else:
        return None
    allowed = {'--task', '--project', '--begin-marker', '--session-id', '--turn-id',
               '--native-call-id', '--start', '--checkpoint', '--rates', '--output-dir',
               '--codex-home', '--participants', '--limit-start-json', '--limit-end-json',
               '--limit-account-key', '--limit-bucket', '--limit-load-scope'}
    if direct:
        allowed.add('--begin')
    options = {}
    i = 0
    while i < len(args):
        token = args[i]
        key, sep, value = token.partition('=')
        if key not in allowed or key in options:
            return None
        if key == '--begin':
            if sep:
                return None
            options[key] = True
        else:
            if not sep:
                i += 1
                if i >= len(args) or args[i].startswith('--'):
                    return None
                value = args[i]
            if not value:
                return None
            options[key] = value
        i += 1
    if options.get('--task') != task or (marker is not None and options.get('--begin-marker') != marker):
        return None
    for key, expected in (('--session-id', session_id), ('--turn-id', turn_id), ('--native-call-id', call_id)):
        if key in options and expected is not None and options[key] != expected:
            return None
    original = options.get('--project')
    if not isinstance(original, str) or not Path(original).is_absolute():
        return None
    if project is None or Path(original).resolve() != Path(project).resolve():
        return None
    return str(Path(original).resolve())


def controlled_exec(options):
    """Canonical single-command JS handshake; arbitrary JS is never interpreted."""
    return 'const result = await tools.exec_command(' + json.dumps(options, separators=(',', ':'), ensure_ascii=False) + '); text(result);'


def _exec_options(source):
    # Native custom-tool serialization may append one line terminator. Accept
    # exactly that transport suffix, never general whitespace or additional JS.
    if isinstance(source, str):
        if source.endswith('\r\n'):
            source = source[:-2]
        elif source.endswith('\n'):
            source = source[:-1]
    prefix, suffix = 'const result = await tools.exec_command(', '); text(result);'
    if not isinstance(source, str) or not source.startswith(prefix) or not source.endswith(suffix):
        return None
    try:
        options = json.loads(source[len(prefix):-len(suffix)])
    except (ValueError, TypeError):
        return None
    allowed = {'cmd', 'workdir', 'shell', 'login', 'max_output_tokens', 'yield_time_ms',
               'sandbox_permissions', 'justification', 'prefix_rule'}
    if not isinstance(options, dict) or set(options) - allowed or source != controlled_exec(options):
        return None
    return options


def _receipt_output_diagnostic(output, receipt):
    """Classify the documented envelope without exposing any native stdout.

    None means exact canonical receipt equality. Semantic JSON equality is used
    only to diagnose a rejected serialization, never to relax acceptance.
    """
    if not receipt:
        return 'EXPECTED_RECEIPT_MISSING'
    if output is None or output == []:
        return 'RECEIPT_OUTPUT_MISSING'
    if not isinstance(output, list):
        return 'RECEIPT_OUTPUT_UNPARSEABLE'
    results = []
    for block in output:
        if not isinstance(block, dict) or block.get('type') != 'input_text' or not isinstance(block.get('text'), str):
            return 'RECEIPT_OUTPUT_UNPARSEABLE'
        try:
            value = json.loads(block['text'])
        except (ValueError, RecursionError):
            continue  # Native completion/status text is a separate block.
        if isinstance(value, dict) and 'exit_code' in value and 'output' in value:
            results.append(value)
    if not results:
        return 'RECEIPT_OUTPUT_UNPARSEABLE'
    if len(results) != 1:
        return 'RECEIPT_OUTPUT_AMBIGUOUS'
    result = results[0]
    if type(result['exit_code']) is not int:
        return 'RECEIPT_OUTPUT_UNPARSEABLE'
    if result['exit_code'] != 0:
        return 'EXEC_NONZERO'
    if not isinstance(result['output'], str):
        return 'RECEIPT_OUTPUT_UNPARSEABLE'
    prefix = 'ACCOUNTING_BEGIN_RECEIPT '
    lines = [line for line in result['output'].splitlines() if line.startswith(prefix)]
    if not lines:
        return 'RECEIPT_LINE_MISSING'
    if len(lines) != 1:
        return 'RECEIPT_LINE_DUPLICATE'
    expected = json.dumps(receipt, sort_keys=True, separators=(',', ':'))
    actual = lines[0][len(prefix):]
    if actual == expected:
        return None
    try:
        # Re-encoding preserves JSON value types (e.g. true must not equal 1).
        parsed = json.loads(actual)
        canonical = json.dumps(parsed, sort_keys=True, separators=(',', ':'))
    except (ValueError, TypeError, RecursionError):
        return 'RECEIPT_LINE_UNPARSEABLE'
    return 'RECEIPT_SERIALIZATION_MISMATCH' if canonical == expected else 'RECEIPT_VALUE_MISMATCH'


def _receipt_output(output, receipt):
    """Compatibility predicate: only exact documented output proves receipt."""
    return _receipt_output_diagnostic(output, receipt) is None


def _attribution_matches(rec, payload, turn):
    for envelope in (rec, payload):
        for key in ('turn_id', 'root_turn_id'):
            if key in envelope and envelope[key] != turn:
                return False
        if 'turn_attribution' in envelope:
            attr = envelope['turn_attribution']
            if isinstance(attr, dict):
                fields = [attr[key] for key in ('turn_id', 'root_turn_id') if key in attr]
                if not fields or any(value != turn for value in fields):
                    return False
            elif attr != turn:
                return False
    metadata = payload.get('internal_chat_message_metadata_passthrough')
    return metadata is None or isinstance(metadata, dict) and metadata.get('turn_id') == turn


def typed_identity_matches(rec, payload, thread_id, session_id, turn_id, root_turn_id):
    """Reject conflicts in every supplied typed identity, including envelopes.

    Child turn and root turn are deliberately separate. Missing optional fields
    do not assert identity; callers separately require the native payload fields.
    """
    expected = dict(thread_id=thread_id, session_id=session_id, turn_id=turn_id, root_turn_id=root_turn_id)
    for envelope in (rec, payload):
        if any(key in envelope and envelope[key] != value for key, value in expected.items()):
            return False
        if 'turn_attribution' in envelope:
            attr = envelope['turn_attribution']
            if isinstance(attr, dict):
                fields = [key for key in expected if key in attr]
                if not fields or any(attr[key] != expected[key] for key in fields):
                    return False
            elif attr != turn_id:
                return False
        if 'internal_chat_message_metadata_passthrough' in envelope:
            metadata = envelope['internal_chat_message_metadata_passthrough']
            if not isinstance(metadata, dict) or metadata.get('turn_id') != turn_id:
                return False
            if any(key in metadata and metadata[key] != value for key, value in expected.items()):
                return False
    return True


def probe(home, project, task, session_id=None, turn_id=None, marker=None, call_id=None, *, candidates=None, limits=None, receipt=None):
    limits = dict(DEFAULT_LIMITS, **(limits or {}))
    if any(type(value) is not int or value < 1 for value in limits.values()):
        raise ValueError('positive bounded limits required')
    if any(limits[key] > value for key, value in DEFAULT_LIMITS.items()):
        raise ValueError('limits exceed fixed native proof budget')
    captured = candidates if candidates is not None else capture_runtime_candidates(session_id=session_id, turn_id=turn_id)
    result = dict(root=None, turn_id=None, native_id_verified=False, root_verified=False,
                  turn_verified=False, task_scope_linked=False, verified_turn_ids=[], usage_observed=False,
                  stage_code='ROOT_PENDING', reason_code='NO_RUNTIME_SESSION_ID', evidence_refs=[], selected_refs=[],
                  scan_complete=True, coverage_limited=False, errors=[], skip_counts={}, stats=dict(paths_seen=0,
                  entries_seen=0, metadata_read=0, metadata_bytes=0, turn_lines=0, trace_bytes=0), limits=limits,
                  call_id=None, call_timestamp=None, call_project=None, product_may_continue=True, probe_count=1,
                  diagnostic_code=None)
    def error(code):
        result['skip_counts'][code] = result['skip_counts'].get(code, 0) + 1
        result['errors'] = sorted(result['skip_counts'])
        result['scan_complete'] = False
        result['coverage_limited'] = True
    def finish(code, stage=None, diagnostic=None):
        result['reason_code'] = code
        result['diagnostic_code'] = diagnostic or code
        if stage:
            result['stage_code'] = stage
        return result
    if not isinstance(captured, dict):
        return finish('RUNTIME_ID_INVALID')
    if captured.get('reason_code') in ('RUNTIME_ID_CONFLICT', 'RUNTIME_ID_INVALID'):
        return finish(captured['reason_code'])
    sid, tid = captured.get('session_id'), captured.get('turn_id')
    if not _id(sid):
        return finish('NO_RUNTIME_SESSION_ID' if sid is None else 'RUNTIME_ID_INVALID')
    if tid is not None and not _id(tid):
        return finish('RUNTIME_ID_INVALID')
    base = Path(home).absolute() / 'sessions'
    paths, pending = [], [base]
    while pending:
        directory = pending.pop()
        try:
            # Validate directories without following any native ancestor.
            _check_path(directory)
            relative = directory.relative_to(base)
            for component in [base, *[base.joinpath(*relative.parts[:i]) for i in range(1, len(relative.parts) + 1)]]:
                info = component.lstat()
                if stat.S_ISLNK(info.st_mode) or _reparse(info):
                    raise OSError('unsafe directory')
            with os.scandir(directory) as scan:
                children = []
                for entry in scan:
                    result['stats']['entries_seen'] += 1
                    if result['stats']['entries_seen'] > limits['directory_entries']:
                        error('DISCOVERY_ENUMERATION_CAP'); pending.clear(); break
                    info = entry.stat(follow_symlinks=False)
                    if entry.is_symlink() or _reparse(info):
                        error('UNSAFE_PATH_SKIPPED'); continue
                    if entry.is_dir(follow_symlinks=False):
                        children.append(Path(entry.path))
                    elif entry.is_file(follow_symlinks=False) and entry.name.startswith('rollout-') and entry.name.endswith('.jsonl'):
                        paths.append(Path(entry.path))
                        if len(paths) >= limits['enumerated_paths']:
                            error('DISCOVERY_PATH_CAP'); pending.clear(); break
                else:
                    pending.extend(sorted(children, reverse=True))
        except FileNotFoundError:
            error('SESSIONS_DIRECTORY_MISSING')
        except PermissionError:
            error('ACCESS_DENIED')
        except OSError:
            error('UNSAFE_OR_UNREADABLE_DIRECTORY')
        if 'DISCOVERY_ENUMERATION_CAP' in result['errors'] or 'DISCOVERY_PATH_CAP' in result['errors']:
            break
    paths.sort()
    result['stats']['paths_seen'] = len(paths)
    exact = [path for path in paths if path.name.endswith('-' + sid + '.jsonl')]
    # Foreign metadata is deliberately not read for an exact candidate.
    if len(paths) > limits['metadata_files']:
        error('METADATA_FILE_CAP')
    if not exact:
        return finish('EXACT_NATIVE_PATH_NOT_FOUND')
    if len(exact) > limits['metadata_files']:
        error('EXACT_METADATA_FILE_CAP')
        return finish('INCOMPLETE_EXACT_COVERAGE')
    roots = []
    for path in exact:
        try:
            with _safe_open(path, base) as stream:
                remaining = limits['metadata_total_bytes'] - result['stats']['metadata_bytes']
                if remaining <= 0:
                    error('METADATA_TOTAL_BYTE_CAP'); continue
                line = stream.readline(min(limits['metadata_line_bytes'] + 1, remaining + 1))
            result['stats']['metadata_bytes'] += len(line)
            result['stats']['metadata_read'] += 1
            if len(line) > limits['metadata_line_bytes'] or len(line) > remaining:
                error('METADATA_OVERSIZED'); continue
            rec = json.loads(line)
            meta = rec.get('payload') if isinstance(rec, dict) else None
            if not isinstance(meta, dict) or rec.get('type') != 'session_meta':
                error('METADATA_UNSUPPORTED'); continue
            if meta.get('id') != sid or ('session_id' in meta and meta['session_id'] != sid):
                error('NATIVE_ID_MISMATCH'); continue
            source = meta.get('source')
            if meta.get('parent_thread_id') or (isinstance(source, dict) and 'subagent' in source):
                error('NATIVE_SESSION_IS_CHILD'); continue
            roots.append(path)
        except (ValueError, UnicodeError, RecursionError):
            error('METADATA_MALFORMED')
        except OSError:
            error('METADATA_UNREADABLE')
    if len(roots) != 1 or len(exact) != 1:
        return finish('MULTIPLE_EXACT_ROOTS' if len(exact) > 1 else 'NATIVE_ROOT_NOT_VERIFIED')
    path = roots[0]
    def ref(n):
        return 'native:' + hashlib.sha256(str(path.relative_to(base)).encode()).hexdigest()[:24] + '#L' + str(n)
    result.update(root=sid, root_verified=True, native_id_verified=True, stage_code='TURN_PENDING', evidence_refs=[ref(1)], selected_refs=[ref(1)])
    turns, active, contexts, calls = {}, None, None, []
    seen_calls, marker_occurrences, outputs = {}, 0, {}
    unrecognized_begin = False
    ambiguous = False
    complete = True
    try:
        with _safe_open(path, base) as stream:
            stream.readline(limits['metadata_line_bytes'] + 1)
            for n in range(2, limits['trace_lines'] + 2):
                remaining = limits['trace_bytes'] - result['stats']['trace_bytes']
                if remaining <= 0:
                    if stream.read(1): error('TRACE_BYTE_CAP'); complete = False
                    break
                line = stream.readline(min(limits['trace_line_bytes'] + 1, remaining + 1))
                if not line:
                    break
                result['stats']['trace_bytes'] += len(line)
                result['stats']['turn_lines'] += 1
                if len(line) > limits['trace_line_bytes'] or len(line) > remaining:
                    error('TRACE_RECORD_CAP' if len(line) > limits['trace_line_bytes'] else 'TRACE_BYTE_CAP'); result['evidence_refs'].append(ref(n)); complete = False; break
                try:
                    rec = json.loads(line)
                except (ValueError, UnicodeError, RecursionError):
                    error('TRACE_MALFORMED'); result['evidence_refs'].append(ref(n)); complete = False; continue
                p = rec.get('payload') if isinstance(rec, dict) else None
                if not isinstance(p, dict):
                    error('TRACE_UNSUPPORTED'); complete = False; continue
                typ = rec.get('type')
                # The expanded budget is for parsed, supported native records only.
                # Never discard a large unknown event as harmless text: it might
                # contain a boundary/command in an unsupported future format.
                if len(line) > 262144:
                    supported = (isinstance(typ,str) and isinstance(p.get('type',''),str) and (typ == 'response_item' and p.get('type') in {'message','reasoning','function_call','function_call_output','custom_tool_call','custom_tool_call_output','response'} or
                                 typ == 'event_msg' and p.get('type') in {'task_started','task_complete','task_completed','turn_aborted','token_count','model_response','agent_message','user_message'} or
                                 typ in {'turn_context','token_usage_record','response.completed'} or
                                 typ == 'raw_response_event' and p.get('type') == 'response.completed'))
                    if not supported:
                        error('TRACE_UNSUPPORTED'); result['evidence_refs'].append(ref(n)); complete = False; continue
                if typ == 'token_usage_record' and isinstance(p.get('usage'), dict):
                    result['usage_observed'] = True
                response = p.get('response')
                if ((typ == 'response.completed' or (typ == 'raw_response_event' and p.get('type') == 'response.completed') or
                     (typ == 'event_msg' and p.get('type') == 'model_response')) and
                        isinstance(response, dict) and isinstance(response.get('usage'), dict)):
                    result['usage_observed'] = True
                if typ == 'response_item' and p.get('type') == 'response' and isinstance(p.get('usage'), dict):
                    result['usage_observed'] = True
                if typ == 'event_msg' and p.get('type') == 'task_started':
                    new = p.get('turn_id')
                    if not _id(new):
                        ambiguous = True; active = None; continue
                    if not typed_identity_matches(rec, p, sid, sid, new, new):
                        ambiguous = True
                    if active is not None or new in turns:
                        ambiguous = True
                    active, contexts = new, None
                    turns[new] = {'start': ref(n), 'context': None}
                elif typ == 'turn_context':
                    context = p.get('turn_id')
                    if not _id(context) or context != active or not typed_identity_matches(rec, p, sid, sid, active, active):
                        ambiguous = True; contexts = None
                    else:
                        contexts = context
                        turns[active]['context'] = ref(n)
                elif typ == 'event_msg' and p.get('type') in ('task_complete', 'task_completed', 'turn_aborted'):
                    if p.get('turn_id') is not None and p.get('turn_id') != active:
                        ambiguous = True
                    active, contexts = None, None
                elif typ == 'event_msg' and p.get('type') == 'token_count':
                    result['usage_observed'] |= isinstance(p.get('info'), dict)
                elif typ == 'response_item' and p.get('type') == 'custom_tool_call_output':
                    cid = p.get('call_id')
                    if _id(cid):
                        outputs.setdefault(cid, []).append(dict(rec=rec, payload=p, turn=active, context=contexts, ref=ref(n), line=n))
                elif typ == 'response_item' and p.get('type') == 'custom_tool_call' and p.get('name') in ('exec', 'functions.exec'):
                    cid = p.get('call_id')
                    if _id(cid):
                        seen_calls[cid] = seen_calls.get(cid, 0) + 1
                    args = _exec_options(p.get('input'))
                    if args is None:
                        continue
                    occurrences = _marker_count(args.get('cmd'), marker)
                    marker_occurrences += occurrences
                    original = _begin(args.get('cmd'), task, marker, project, sid, active, cid) if _id(marker) else None
                    unrecognized_begin |= bool(original is None and _id(marker) and isinstance(args.get('cmd'), str) and marker in args['cmd'])
                    if original is None:
                        continue
                    if call_id is not None and cid != call_id:
                        continue
                    metadata = p.get('internal_chat_message_metadata_passthrough')
                    if not _id(cid) or active is None or contexts != active or not isinstance(metadata, dict) or metadata.get('turn_id') != active or not _attribution_matches(rec, p, active) or not typed_identity_matches(rec, p, sid, sid, active, active):
                        ambiguous = True
                    calls.append(dict(turn=active, call_id=cid, call_timestamp=rec.get('timestamp'), call_project=original, ref=ref(n), line=n, wrapped=True))
                elif typ == 'response_item' and p.get('type') == 'function_call' and p.get('name') in ('exec_command', 'functions.exec_command'):
                    try:
                        args = json.loads(p.get('arguments', ''))
                    except (ValueError, TypeError, RecursionError):
                        continue
                    if not isinstance(args, dict):
                        continue
                    cid = p.get('call_id')
                    if _id(cid):
                        seen_calls[cid] = seen_calls.get(cid, 0) + 1
                    occurrences = _marker_count(args.get('cmd'), marker)
                    marker_occurrences += occurrences
                    selector_valid = _id(marker) or (marker is None and _id(call_id))
                    original = _begin(args.get('cmd'), task, marker, project, sid, active, cid) if selector_valid else None
                    unrecognized_begin |= bool(original is None and (call_id == cid or
                        _id(marker) and isinstance(args.get('cmd'), str) and marker in args['cmd']))
                    if original is None or (call_id is not None and cid != call_id):
                        continue
                    # Inspect every supplied typed attribution separately: a matching
                    # payload turn must never hide a conflicting envelope/root turn.
                    if not _attribution_matches(rec, p, active) or not typed_identity_matches(rec, p, sid, sid, active, active):
                        ambiguous = True
                    if not _id(cid) or active is None or contexts != active:
                        ambiguous = True
                    calls.append(dict(turn=active, call_id=cid, call_timestamp=rec.get('timestamp'), call_project=original, ref=ref(n)))
            else:
                if stream.read(1): error('TRACE_LINE_CAP'); complete = False
    except OSError:
        error('TRACE_UNREADABLE'); complete = False
    if ambiguous or len(calls) > 1 or marker_occurrences > 1 or any(seen_calls.get(call['call_id'], 0) > 1 for call in calls):
        return finish('TURN_AMBIGUOUS', 'TURN_AMBIGUOUS', diagnostic='TURN_NOT_VERIFIED')
    if not complete:
        return finish('INCOMPLETE_TURN_COVERAGE')
    proof = calls[0] if len(calls) == 1 else None
    if proof and proof.get('wrapped'):
        matched = outputs.get(proof['call_id'], [])
        if len(matched) > 1:
            return finish('TURN_AMBIGUOUS', 'TURN_AMBIGUOUS', diagnostic='TURN_NOT_VERIFIED')
        if not matched:
            return finish('BEGIN_OUTPUT_PENDING', diagnostic='RECEIPT_OUTPUT_MISSING')
        output = matched[0]
        if output['line'] <= proof['line'] or output['turn'] != proof['turn'] or output['context'] != proof['turn'] or not _attribution_matches(output['rec'], output['payload'], proof['turn']) or not typed_identity_matches(output['rec'], output['payload'], sid, sid, proof['turn'], proof['turn']) or not isinstance(output['payload'].get('internal_chat_message_metadata_passthrough'), dict):
            return finish('TURN_AMBIGUOUS', 'TURN_AMBIGUOUS', diagnostic='TURN_NOT_VERIFIED')
        receipt_diagnostic = _receipt_output_diagnostic(output['payload'].get('output'), receipt)
        if receipt_diagnostic:
            return finish('BEGIN_RECEIPT_MISMATCH', diagnostic=receipt_diagnostic)
        try:
            times = [dt.datetime.fromisoformat(value.replace('Z', '+00:00')) for value in
                     (proof['call_timestamp'], receipt['start'], output['rec'].get('timestamp'))]
            bracketed = all(value.tzinfo is not None for value in times) and times[0] <= times[1] <= times[2]
        except (ValueError, TypeError, KeyError, AttributeError):
            bracketed = False
        if not bracketed:
            return finish('BEGIN_RECEIPT_REPLAY')
        result['evidence_refs'].append(output['ref'])
    selected = proof['turn'] if proof else tid
    if tid and proof and tid != proof['turn']:
        return finish('TURN_AMBIGUOUS', 'TURN_AMBIGUOUS', diagnostic='TURN_NOT_VERIFIED')
    if selected in turns and turns[selected]['context']:
        result.update(turn_id=selected, turn_verified=True, verified_turn_ids=[selected], stage_code='TURN_VERIFIED_TASK_PENDING')
        result['evidence_refs'].extend([turns[selected]['start'], turns[selected]['context']])
        if proof:
            result.update(task_scope_linked=True, call_id=proof['call_id'], call_timestamp=proof['call_timestamp'], call_project=proof['call_project'])
            result['evidence_refs'].append(proof['ref'])
            return finish('NATIVE_TASK_SCOPE_VERIFIED', 'ROOT_TASK_LINKED')
        return finish('NATIVE_TURN_VERIFIED_TASK_UNLINKED', diagnostic=
                      'BEGIN_COMMAND_NOT_RECOGNIZED' if unrecognized_begin else 'NATIVE_MARKER_NOT_FOUND')
    # Preserve legacy reason/stage fields for older checkpoint consumers; the
    # additive diagnostic separates parse failure, absent marker and turn proof.
    return finish('TURN_MARKER_NOT_FOUND' if marker else 'TURN_MARKER_MISSING', diagnostic=
                  'BEGIN_COMMAND_NOT_RECOGNIZED' if unrecognized_begin else
                  'TURN_NOT_VERIFIED' if proof else 'NATIVE_MARKER_NOT_FOUND')
