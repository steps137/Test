"""NEW TASK/REPORT names and legacy read-only identities; never rename history."""
import argparse
import json
import re

TOPIC = r'[A-Za-z0-9]+(?:_[A-Za-z0-9]+)*'
REPORT = re.compile(r'REPORT_(\d{3,})_(\d{2,})_(' + TOPIC + r')\.md')


def _number(value, width):
    """Canonical minimum width, growing without truncation or extra padding."""
    return value == str(int(value)).zfill(width)


def parse_report(path):
    """Parse a NEW identity; opaque legacy names return None.

    Numeric REPORT families that resemble NEW names but violate their contract
    fail explicitly, before a consumer can publish a misleading STAT family.
    """
    name = _basename(path)
    match = REPORT.fullmatch(name)
    if match and _number(match[1], 3) and _number(match[2], 2):
        return match.groups()
    if re.match(r'REPORT_\d+_\d+_', name):
        raise ValueError('noncanonical REPORT numeric family/topic; manual legacy review required')
    return None


def _identity(task):
    match = re.fullmatch(r'TASK_(\d{3,})(?:_(\d{2,}))?', task)
    if not match or not _number(match[1], 3) or (match[2] is not None and (int(match[2]) == 0 or not _number(match[2], 2))):
        raise ValueError('logical main TASK_XXX or subtask TASK_XXX_YY (01+), widths 3+/2+ required')
    return match[1], match[2] or '00'


def report_name(task, description):
    """Return a new canonical name, preserving every digit of the logical ID."""
    main, sub = _identity(task)
    if not re.fullmatch(TOPIC, description):
        raise ValueError('semantic ASCII topic required')
    return f'REPORT_{main}_{sub}_{description}.md'


def canonical_reports(tasks, reports):
    """Enforce one mapping per logical TASK; existing paths remain opaque."""
    if len(set(reports.values())) != len(reports) or len(reports) != len(tasks) or any(t not in reports for t in tasks):
        raise ValueError('one canonical REPORT per full TASK ID; overview is supplementary')
    return True


def _basename(path):
    return str(path).replace('\\', '/').rsplit('/', 1)[-1]


def stats_stem(report):
    """Return the canonical STAT stem, or None for an opaque legacy REPORT path."""
    name = _basename(report)
    parsed = parse_report(name)
    return 'STAT_' + '_'.join(parsed) if parsed else None


def check_new_report(task, path, task_path=None):
    """Check explicit NEW paths/paired topics only; no filesystem/history scan."""
    name = _basename(path)
    parsed = parse_report(name)
    if not parsed or name != report_name(task, parsed[2]):
        raise ValueError('NEW report must match REPORT_XXX_YY_topic.md; main YY=00')
    if task_path is not None and _basename(task_path) != 'TASK_' + name[len('REPORT_'):]:
        raise ValueError('NEW TASK/REPORT must share full number, subtask and topic')
    return {'task': task, 'new_report': name, 'status': 'NAME_VALID'}


def main():
    parser = argparse.ArgumentParser(description='Check explicitly NEW TASK/REPORT paths; legacy paths are read-only and never renamed.')
    parser.add_argument('--task', required=True, help='logical TASK_XXX or subtask TASK_XXX_YY (01+)')
    parser.add_argument('--new-report', required=True, help='explicit NEW REPORT_XXX_YY_topic.md; existence not checked')
    parser.add_argument('--new-task', help='optional paired NEW TASK_XXX_YY_topic.md; same topic required')
    args = parser.parse_args()
    try:
        result = check_new_report(args.task, args.new_report, args.new_task)
    except ValueError as exc:
        parser.exit(2, f'NEW_REPORT_NAME_INVALID: {exc}\n')
    print(json.dumps(result, sort_keys=True))


if __name__ == '__main__':
    main()
