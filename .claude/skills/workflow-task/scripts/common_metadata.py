"""Explicit NEW document header lint; never discover runtime or rewrite history."""
import argparse
import re
from pathlib import Path

_VALUE = r'`(?:[0-9]+\.[0-9]+\.[0-9]+(?:[A-Za-z0-9.+_-]*)?|UNKNOWN)`'
_SOURCE = r'\([^()\r\n]+\)'
_PREFIX = r'\*\*Common(?: \[[^\]\r\n]+\])?:\*\* '
_SEPARATE = rf'project-pinned {_VALUE} {_SOURCE}; runtime-observed {_VALUE} {_SOURCE}\.'
_EQUAL = rf'project-pinned = runtime-observed {_VALUE} {_SOURCE}\.'
_HEADER = re.compile(rf'^{_PREFIX}(?:{_SEPARATE}|{_EQUAL})$', re.MULTILINE)


def render_common(project_version='UNKNOWN', runtime_version='UNKNOWN', *,
                  project_source, runtime_source, phase=None):
    """Render supplied TASK-time observations; no implicit VERSION fallback."""
    for value in (project_version, runtime_version):
        if not re.fullmatch(_VALUE, f'`{value}`'):
            raise ValueError('version must be an observed version or UNKNOWN')
    for source in (project_source, runtime_source):
        if not source.strip() or any(c in source for c in '\r\n()'):
            raise ValueError('bounded nonempty source/reason required')
    if phase is not None and (not phase.strip() or any(c in phase for c in '\r\n[]')):
        raise ValueError('bounded nonempty phase required')
    label = '**Common' + (f' [{phase}]' if phase else '') + ':** '
    return (label + f'project-pinned `{project_version}` ({project_source}); '
            f'runtime-observed `{runtime_version}` ({runtime_source}).')


def check_new_document(text):
    """Only lint the new document header; source attestation is a human contract."""
    header = '\n'.join(text.splitlines()[:30])
    common_lines = [line for line in header.splitlines() if line.startswith('**Common')]
    if not common_lines or any(not _HEADER.fullmatch(line) for line in common_lines):
        raise ValueError('NEW document requires sourced project-pinned/runtime-observed Common header; UNKNOWN allowed')
    return {'status': 'COMMON_HEADER_VALID', 'observations': len(common_lines),
            'source_truth': 'NOT_VERIFIED'}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--new-document', type=Path, required=True,
                        help='explicit new TASK/REPORT/audit/review only; no history scan')
    args = parser.parse_args()
    try:
        result = check_new_document(args.new_document.read_text(encoding='utf-8'))
    except (ValueError, OSError) as exc:
        parser.exit(2, f'COMMON_HEADER_INVALID: {exc}\n')
    print(result['status'] + '; source_truth=NOT_VERIFIED')


if __name__ == '__main__':
    main()
