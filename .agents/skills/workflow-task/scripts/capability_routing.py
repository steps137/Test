"""Classify bounded command observations; never executes, escalates or repairs a host.

The caller supplies recorded exit/surface evidence. Decisions are recommendations,
not effective permissions, attribution counters or machine-wide interpreter facts.
"""
import argparse
import json
import re
from pathlib import Path

CATEGORIES = {'sandbox_ok', 'command_ok_in_context', 'profile_or_device_boundary', 'interpreter_not_found_in_context',
              'access_denied', 'setup_failure', 'setup_acl_failure', 'host_denied',
              'host_unavailable', 'ambiguous_session', 'collector_no_attributable_records',
              'command_failed', 'unknown'}

def classify(record):
    """Classify a bounded recorded command result and recommend one safe next step.

    record contains context/source refs, optional integer exit_code, explicit
    started/permission/scope facts, a <=16KiB diagnostic excerpt and nonnegative
    attributable-record count when known. Missing values remain unknown.
    Return category/provenance/stop recommendations, not execution, permissions
    or product verification. Raise ValueError for malformed/unbounded metadata.
    No files, commands, global state or security settings are changed.
    """
    allowed = {'command_label', 'context', 'observed_user', 'exit_code', 'started', 'diagnostic',
               'source_ref', 'host_permission', 'scope_status', 'attributable_records',
               'profile_device_blocker', 'blocker_source_ref', 'common_setup_confirmed',
               'same_failure_seen', 'new_evidence', 'operation_scope'}
    if not isinstance(record, dict) or set(record) - allowed:
        raise ValueError('unsupported observation fields')
    for field in ['command_label', 'context', 'observed_user', 'source_ref', 'blocker_source_ref', 'operation_scope']:
        value = record.get(field)
        if value is not None and (not isinstance(value, str) or len(value) > 500 or '\n' in value):
            raise ValueError('observation labels must be bounded single-line text')
    for field in ['started', 'profile_device_blocker', 'common_setup_confirmed', 'same_failure_seen', 'new_evidence']:
        if field in record and type(record[field]) is not bool:
            raise ValueError('explicit boolean required: ' + field)
    if record.get('exit_code') is not None and type(record['exit_code']) is not int:
        raise ValueError('exit_code must be integer or unknown')
    if record.get('attributable_records') is not None and (type(record['attributable_records']) is not int or record['attributable_records'] < 0):
        raise ValueError('attributable_records must be nonnegative or unknown')
    if record.get('host_permission') not in {None, 'approved', 'denied', 'unavailable', 'unknown'}:
        raise ValueError('invalid permission state')
    if record.get('scope_status') not in {None, 'confirmed', 'ambiguous', 'unknown'}:
        raise ValueError('invalid scope state')
    diagnostic = record.get('diagnostic', '')
    if not isinstance(diagnostic, str) or len(diagnostic) > 16384:
        raise ValueError('diagnostic must be a bounded excerpt')
    line = next((s for s in diagnostic.splitlines() if 'deny ace failed' in s.lower()), None)
    text = diagnostic.lower()
    supported = bool(record.get('source_ref'))
    if record.get('host_permission') == 'denied':
        category, action = 'host_denied', 'blocked_handoff'
    elif record.get('host_permission') == 'unavailable':
        category, action = 'host_unavailable', 'blocked_handoff'
    elif line and supported:
        category, action = 'setup_acl_failure', 'user_inspect_specific_owner_acl_read_only'
    elif record.get('started') is False and ('setup refresh' in text or 'helper_unknown_error' in text):
        category, action = 'setup_failure', 'read_bounded_setup_diagnostics_if_tool_available'
    elif record.get('scope_status') == 'ambiguous':
        category, action = 'ambiguous_session', 'confirm_root_and_interval_no_guess'
    elif record.get('profile_device_blocker') and record.get('blocker_source_ref') and supported:
        category = 'profile_or_device_boundary'
        action = ('one_narrow_host_operation_through_supported_approval'
                  if record.get('operation_scope') else 'prepare_exact_operation_scope')
    elif ('access denied' in text or 'permission denied' in text) and record.get('exit_code') not in (None, 0):
        category, action = 'access_denied', 'inspect_context_do_not_infer_machine_absence'
    elif any(s in text for s in ['no installed python found', 'not recognized', 'command not found']) and record.get('exit_code') not in (None, 0):
        category, action = 'interpreter_not_found_in_context', 'inspect_existing_project_or_host_interpreter'
    elif record.get('exit_code') == 0 and record.get('started') is True:
        if record.get('attributable_records') == 0:
            category, action = 'collector_no_attributable_records', 'preserve_unknown_accounting_confirm_scope'
        else:
            category = 'sandbox_ok' if record.get('context') == 'sandbox' else 'command_ok_in_context'
            action = 'continue_recorded_command_scope'
    elif record.get('exit_code') is not None:
        category, action = 'command_failed', 'bounded_diagnosis'
    else:
        category, action = 'unknown', 'request_missing_observation'
    repeated = bool(record.get('same_failure_seen') and not record.get('new_evidence'))
    return {'category': category, 'next_step': action, 'evidence_ref': record.get('source_ref'),
            'basis': 'supplied_observation' if supported else 'unverified_observation',
            'context': record.get('context', 'unknown'), 'observed_user': record.get('observed_user'),
            'command_label': record.get('command_label'), 'cause_line': line[:500] if line and supported else None,
            'automatic_execution': False, 'automatic_security_changes': False,
            'stop_identical_retry': repeated,
            'stop_repeated_spawn': bool(record.get('common_setup_confirmed') and supported and category in {'setup_failure', 'setup_acl_failure'}),
            'accounting_status': 'unknown' if category in {'ambiguous_session', 'collector_no_attributable_records'} else 'not_evaluated',
            'product_status': 'not_evaluated', 'verification_status': 'not_evaluated',
            'machine_wide_absence': 'unknown'}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--observation', type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(classify(json.loads(args.observation.read_text(encoding='utf-8'))), ensure_ascii=False, indent=2))

if __name__ == '__main__':
    main()
