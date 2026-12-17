"""Conservative local commit queue for cooperating agents; no init, branch or push.

Capture selected paths BEFORE edits, review the plan afterwards, then commit its
exact bytes. Dirty selected preimages and any existing staged changes are refused.
The exclusive queue file coordinates this helper, not arbitrary Git processes.
Git hooks/signing workflows require a separately reviewed manual procedure.
"""
from __future__ import annotations

import argparse
from contextlib import contextmanager
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import stat
import subprocess
import tempfile


class Refused(ValueError):
    """No safe automatic operation is available; preserve state for its owner."""


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def regular(path):
    """Return bytes of a single regular file, or None for an absent path."""
    for part in (path, *path.parents):
        if part.exists() or part.is_symlink():
            info = part.lstat()
            if stat.S_ISLNK(info.st_mode) or getattr(info, 'st_file_attributes', 0) & 0x400:
                raise Refused('linked path: ' + str(part))
    if not path.exists():
        return None
    info = path.stat()
    if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_size > 8 * 1024 * 1024:
        raise Refused('not a bounded single regular file: ' + str(path))
    return path.read_bytes()


def git(repo, *args, check=True):
    """Use explicit repo and inherited identity; reject alternate Git routing."""
    allowed_environment = {'GIT_OPTIONAL_LOCKS','GIT_TERMINAL_PROMPT'}
    if os.environ.get('GIT_CONFIG_NOSYSTEM') == '1':
        allowed_environment.add('GIT_CONFIG_NOSYSTEM')  # Excludes config; never redirects object/index writes.
    if any(key.upper().startswith('GIT_') and key.upper() not in allowed_environment for key in os.environ):
        raise Refused('alternate Git routing environment')
    if args and args[0] == 'diff':
        args = ('diff','--no-ext-diff','--no-textconv',*args[1:])
    result = subprocess.run(['git', '--no-optional-locks', '-C', str(repo), *args], capture_output=True)
    if check and result.returncode:
        raise Refused(result.stderr.decode('utf-8', errors='replace').strip() or 'Git command failed')
    return result


def layout(repo):
    """Resolve a real worktree root; missing Git/repo is diagnostic, never init."""
    repo = Path(repo).absolute()
    regular(repo / '.agents-common-path-probe')
    root = Path(git(repo, 'rev-parse', '--show-toplevel').stdout.decode().strip()).resolve()
    if root != repo:
        raise Refused('pass the actual repository worktree root')
    common = Path(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').stdout.decode().strip())
    index = Path(git(repo, 'rev-parse', '--path-format=absolute', '--git-path', 'index').stdout.decode().strip())
    regular(index)
    regular(common / '.agents-common-path-probe')
    return root, common, index


def paths_checked(repo, names):
    names = list(names)
    if not names or len(set(n.casefold() for n in names)) != len(names):
        raise Refused('empty or duplicate paths')
    for name in names:
        parts = PurePosixPath(name).parts
        if (not parts or PurePosixPath(name).is_absolute() or '\\' in name or ':' in name
                or any(p in ('.', '..') or p.casefold() == '.git' for p in parts)
                or str(PurePosixPath(name)) != name):
            raise Refused('unsafe relative file path')
        regular(repo / name)
    return sorted(names)


def state(repo, names):
    """Bind worktree, branch/HEAD, real index, full diff and chosen file bytes."""
    root, common, index = layout(repo)
    safe_configuration(root)
    names = paths_checked(root, names)
    branch = git(root, 'symbolic-ref', '-q', 'HEAD', check=False).stdout.decode().strip()
    head_result = git(root, 'rev-parse', '--verify', 'HEAD', check=False)
    head = head_result.stdout.decode().strip() if head_result.returncode == 0 else None
    if not branch:
        raise Refused('detached HEAD; no automatic branch switch')
    index_bytes = regular(index)
    revision = ('HEAD',) if head is not None else ()
    return dict(root=str(root), common=str(common), branch=branch, head=head,
                index_sha256=digest(index_bytes) if index_bytes is not None else None,
                status=digest(git(root, 'status', '--porcelain=v1', '-z', '--untracked-files=all').stdout),
                diff=digest(git(root, 'diff', '--no-ext-diff', '--no-textconv', '--binary', *revision, '--').stdout),
                foreign_diff=digest(git(root, 'diff', '--no-ext-diff', '--no-textconv', '--binary', *revision, '--', '.',
                                        *(':(exclude,literal)'+n for n in names)).stdout),
                files={n: digest(raw) if (raw := regular(root/n)) is not None else None for n in names})


def capture(repo, names):
    """Read-only pre-edit receipt. Store outside this worktree for stable status."""
    root, _, _ = layout(repo)
    names = paths_checked(root, names)
    initial = state(root, names)
    clean = {}
    for name in names:
        # Any tracked, staged or untracked pre-edit delta prevents whole-file attribution.
        status = git(root, 'status', '--porcelain=v1', '--untracked-files=all', '--ignored', '--', ':(literal)'+name).stdout
        clean[name] = not bool(status)
    return dict(schema='common-git-baseline-1', state=initial, clean=clean)


def safe_configuration(repo):
    """Refuse executable status/clean conversions before any status/diff/add."""
    filters = git(repo, 'config', '--get-regexp', r'^filter\..*\.(clean|process)$', check=False)
    monitor = git(repo, 'config', '--get', 'core.fsmonitor', check=False).stdout.strip().lower()
    if filters.stdout.strip() or monitor not in (b'', b'false', b'0'):
        raise Refused('configured filters/fsmonitor require a separately reviewed manual procedure')


def staged_empty(repo):
    if git(repo, 'diff', '--cached', '--quiet', check=False).returncode != 0:
        raise Refused('existing staged changes; owner must retain/resolve them, no automatic unstaging')


def plan(repo, baseline):
    """Bind an owned whole-file delta; mixed preimages are deliberately refused."""
    if baseline.get('schema') != 'common-git-baseline-1':
        raise Refused('invalid baseline')
    initial = baseline['state']
    current = state(repo, initial['files'])
    if current['head'] is None:
        raise Refused('unborn repository: use the separately reviewed initial-plan route')
    for key in ('root', 'common', 'head', 'branch'):
        if initial[key] != current[key]:
            raise Refused('stale baseline: ' + key)
    if current['branch'] != 'refs/heads/main':
        raise Refused('non-main needs an explicit reviewed exception/manual workflow')
    if set(baseline['clean']) != set(initial['files']) or not all(baseline['clean'].values()):
        raise Refused('mixed pre-edit changes in selected paths; no automatic whole-file commit')
    staged_empty(repo)
    if initial['files'] == current['files']:
        raise Refused('no selected content delta')
    return dict(schema='common-git-plan-1', baseline=baseline, state=current,
                patch_sha256=digest(git(repo, 'diff', '--binary', 'HEAD', '--',
                                        *(':(literal)'+n for n in initial['files'])).stdout))


def initial_plan(repo, names):
    """Bind explicitly selected initial content after the Chair's composition review.

    Requires unborn main, empty index and a selected .gitignore. Existing untracked
    files are expected; all selected bytes and the full status are bound to review.
    This is not an authorship claim and never grants permission to commit them.
    """
    current = state(repo, names)
    if current['head'] is not None or current['branch'] != 'refs/heads/main':
        raise Refused('initial-plan requires unborn main')
    staged_empty(repo)
    if '.gitignore' not in current['files'] or any(h is None for h in current['files'].values()):
        raise Refused('select existing regular files including reviewed .gitignore')
    if any(n.casefold().startswith(('docs/stats/', 'docs/reports/traces/', '.agent-audit/', '.common-transactions/')) for n in current['files']):
        raise Refused('private statistics, traces and transaction data require a separate review')
    return dict(schema='common-git-initial-plan-1', state=current)


@contextmanager
def queue(repo, owner):
    """Hold an exclusive cooperative queue slot; never steal an existing slot."""
    _, common, _ = layout(repo)
    path = common / 'agents-common-commit.lock'
    try:
        stream = path.open('x', encoding='utf-8', newline='\n')
    except FileExistsError as error:
        raise Refused('commit queue busy; no automatic stale-lock removal') from error
    try:
        with stream:
            stream.write(owner+'\n')
            stream.flush()
            yield
    finally:
        # Do not remove a replacement lock belonging to another process.
        if regular(path) == (owner+'\n').encode():
            path.unlink()


def attribution(task, provider, role, agent, creator):
    """Record actual identities without changing the user's Git author/config."""
    values = [task, provider, role, agent, creator]
    if any(not value.strip() or '\n' in value or '\r' in value for value in values):
        raise Refused('attribution values must be nonempty single lines; use UNKNOWN when unavailable')
    return '\n'.join(['Task: '+task, 'Agent-Provider: '+provider, 'Agent-Role: '+role,
                      'Agent-Instance: '+agent, 'Commit-Creator: '+creator])


def commit(repo, reviewed, *, allowed, trailers, message, before_stage=None, before_commit=None):
    """Commit the reviewed snapshot under a queue slot, failing closed on drift.

    Refuse existing staged/mixed changes, hooks and signing. No rollback/reset on
    failure: after staging, leave the exact visible index for owner-led recovery.
    Optional callbacks exercise boundary races in tests, never in the CLI.
    Noncooperating Git writers can still race the final check; exclusive use of
    the repository is a required precondition, not an OS isolation claim.
    """
    if not allowed:
        raise Refused('project commit policy denies or has not authorized commits')
    initial = reviewed.get('schema') == 'common-git-initial-plan-1'
    if reviewed.get('schema') not in {'common-git-plan-1', 'common-git-initial-plan-1'} or not message.strip():
        raise Refused('invalid reviewed plan/message')
    def replan():
        return initial_plan(repo, list(reviewed['state']['files'])) if initial else plan(repo, reviewed['baseline'])
    root, common, _ = layout(repo)
    with queue(root, trailers):
        if replan() != reviewed:
            raise Refused('reviewed plan is stale')
        safe_commit_configuration(root,common)
        if before_stage:
            before_stage()
        if replan() != reviewed:
            raise Refused('snapshot changed before staging')
        names = list(reviewed['state']['files'])
        git(root, 'add', '--', *(':(literal)'+name for name in names))
        prepared = state(root, names)
        if before_commit:
            before_commit()
        actual = state(root, names)
        if actual != prepared or any(actual[k] != reviewed['state'][k] for k in ('head','branch','files','foreign_diff')):
            raise Refused('snapshot changed after staging; preserve index, inspect and replan')
        staged = git(root, 'diff', '--cached', '--binary', '--').stdout
        # For new files the pre-stage working diff omits untracked content, so bind
        # the complete staged tree through chosen hashes and exact path membership.
        staged_names = git(root, 'diff', '--cached', '--name-only', '-z').stdout.decode().strip('\0').split('\0')
        expected_names = set(names) if initial else {n for n in names if reviewed['baseline']['state']['files'][n] != actual['files'][n]}
        if set(staged_names) != expected_names:
            raise Refused('unexpected staged path set; preserve index')
        if not staged:
            raise Refused('empty staged result')
        for name in staged_names:
            blob = git(root, 'show', ':'+name, check=False)
            blob_hash = digest(blob.stdout) if blob.returncode == 0 else None
            if blob_hash != actual['files'][name]:
                raise Refused('staged bytes differ from reviewed bytes (filters/line endings); preserve index')
        safe_commit_configuration(root,common)
        with tempfile.TemporaryDirectory(prefix='common-commit-', dir=common) as temporary:
            body = Path(temporary)/'message.txt'
            body.write_text(message.rstrip()+'\n\n'+trailers+'\n', encoding='utf-8')
            git(root, 'commit', '-F', str(body))
        result = git(root, 'rev-parse','HEAD').stdout.decode().strip()
        return dict(status='COMMITTED', commit=result, parent=reviewed['state']['head'],
                    changed_paths=staged_names, post_state=state(root, names),
                    guarantee='cooperative queue + rechecks; no protection from arbitrary concurrent Git writers')


def safe_commit_configuration(repo, common):
    """Recheck executable commit configuration at both preparation boundaries."""
    safe_configuration(repo)
    hooks = git(repo,'config','--get','core.hooksPath',check=False).stdout.strip()
    signing = git(repo,'config','--bool','--get','commit.gpgsign',check=False).stdout.strip()
    if hooks or signing == b'true' or any(p.is_file() and not p.name.endswith('.sample') for p in (common/'hooks').glob('*')):
        raise Refused('hooks/signing require a separately reviewed manual commit procedure')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('operation', choices=['capture','plan','initial-plan','commit'])
    parser.add_argument('--repo', required=True)
    parser.add_argument('--paths', nargs='+')
    parser.add_argument('--baseline')
    parser.add_argument('--plan')
    parser.add_argument('--expect-plan-sha256')
    parser.add_argument('--allow-commit', action='store_true', help='assert existing project authorization; not a permission grant')
    parser.add_argument('--task')
    parser.add_argument('--provider')
    parser.add_argument('--role')
    parser.add_argument('--agent')
    parser.add_argument('--creator', help='provider/role/instance of the agent creating this commit')
    parser.add_argument('--message')
    args = parser.parse_args()
    try:
        if args.operation == 'capture':
            result = capture(args.repo, args.paths or [])
        elif args.operation == 'initial-plan':
            result = initial_plan(args.repo, args.paths or [])
        elif args.operation == 'plan':
            result = plan(args.repo, json.loads(Path(args.baseline).read_bytes()))
        else:
            raw = regular(Path(args.plan).absolute())
            if digest(raw) != args.expect_plan_sha256:
                raise Refused('plan digest mismatch')
            trailers = attribution(args.task or '', args.provider or '', args.role or '', args.agent or '', args.creator or '')
            result = commit(args.repo, json.loads(raw), allowed=args.allow_commit, trailers=trailers, message=args.message or '')
        print(json.dumps(result, ensure_ascii=False, indent=2))
    except (OSError, ValueError, KeyError, TypeError) as error:
        parser.exit(2, 'REFUSED: '+str(error)+'\n')


if __name__ == '__main__':
    main()
