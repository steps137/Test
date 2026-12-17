"""Read-only discovery of project-owned modules and reusable implementations.

One canonical Routing Index supplies browse/search/show/validate. No source is
executed or imported, no neighbor discovery or writes occur. Explicit dependency
roots are digest-bound by the primary index. See ../references/library-discovery.md
for schema, limits, error semantics and publication. Python 3.11+, stdlib only.
"""
from __future__ import annotations

import argparse
import ast
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import stat

INDEX = 'docs/architecture/ROUTING_INDEX.json'
LIMITS = dict(catalog_bytes=1048576, capabilities=2000, modules=200,
              vocabulary=128, dependencies=8, page_size=10, output_bytes=16384,
              detail_bytes=8192, query_chars=200)
ID = re.compile(r'[a-z][a-z0-9-]{0,63}\Z')


class CatalogError(ValueError):
    """Invalid declarations must never appear as an empty successful search."""


def unique(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise CatalogError('duplicate JSON key')
        result[key] = value
    return result


def fields(row, required, optional=()):
    if not isinstance(row, dict) or not set(required) <= row.keys() or row.keys() - set(required) - set(optional):
        raise CatalogError('missing or unknown declaration fields')


def string(value, maximum=160):
    if not isinstance(value, str) or not value.strip() or len(value) > maximum or any(ord(c) < 32 for c in value):
        raise CatalogError('invalid or oversized text field')
    return value


def identifier(value):
    if not isinstance(value, str) or not ID.fullmatch(value):
        raise CatalogError('invalid stable ID')
    return value


def sequence(value, maximum):
    if not isinstance(value, list) or len(value) > maximum:
        raise CatalogError('invalid or oversized list')
    return value


def strings(value, maximum=8, size=80):
    for item in sequence(value, maximum):
        string(item, size)
    if len(value) != len(set(value)):
        raise CatalogError('duplicate list entry')
    return value


def plain(path):
    """Check lexical ancestors before resolution, including Windows junctions."""
    path = Path(os.path.abspath(path))
    for part in (path, *path.parents):
        if part.exists() or part.is_symlink():
            info = part.lstat()
            if stat.S_ISLNK(info.st_mode) or getattr(info, 'st_file_attributes', 0) & 0x400:
                raise CatalogError('linked path component')
            if part.is_file() and info.st_nlink != 1:
                raise CatalogError('hard-linked file')
    return path


def reference(root, value):
    """Validate an existing local file and optional Markdown anchor, never its text in output."""
    string(value, 240)
    name, _, anchor = value.partition('#')
    rel = PurePosixPath(name)
    if (not name or rel.is_absolute() or '..' in rel.parts or '\\' in name or ':' in name
            or rel.as_posix() != name):
        raise CatalogError('reference must be normalized root-relative path')
    path = plain(root / name)
    if not path.is_relative_to(root) or not path.is_file():
        raise CatalogError('missing contract, card or entry point: ' + name[:120])
    if anchor:
        if path.stat().st_size > 262144:
            raise CatalogError('anchor source exceeds validation budget')
        text = path.read_text(encoding='utf-8')
        headings = re.findall(r'^#{1,6}\s+(.+?)\s*#*$', text, re.M)
        slugs = {re.sub(r'[^\w\- ]', '', h.lower()).replace(' ', '-') for h in headings}
        if anchor not in slugs and ('id="' + anchor + '"') not in text:
            raise CatalogError('missing contract/card anchor')
    return path


def table(rows, maximum, category=False):
    result = {}
    for row in sequence(rows, maximum):
        fields(row, ('id', 'label', 'aliases', 'parent') if category else ('id', 'label', 'aliases'))
        key = identifier(row['id'])
        if key in result:
            raise CatalogError('duplicate vocabulary ID')
        string(row['label'], 80)
        strings(row['aliases'])
        result[key] = row
    if category:
        for key in result:
            seen = {key}
            parent = result[key]['parent']
            while parent is not None:
                if parent not in result or parent in seen or len(seen) > 12:
                    raise CatalogError('invalid category tree')
                seen.add(parent)
                parent = result[parent]['parent']
    return result


def serialize(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode('utf-8')


def load(root):
    """Validate a bounded catalog, references and declared Python entry symbols.

    Syntax/symbol checks do not establish runtime behavior or callable semantics.
    Publication readiness remains an evidence-backed project decision.
    """
    root = plain(root)
    path = plain(root / INDEX)
    if not path.is_file():
        raise FileNotFoundError('catalog missing')
    if path.stat().st_size > LIMITS['catalog_bytes']:
        raise CatalogError('catalog exceeds byte budget')
    raw = path.read_bytes()
    data = json.loads(raw, object_pairs_hook=unique)
    fields(data, ('schema_version', 'catalog', 'modules', 'categories', 'operations', 'formats', 'capabilities', 'dependencies'))
    if type(data['schema_version']) is not int or data['schema_version'] != 1:
        raise CatalogError('unsupported catalog schema')
    fields(data['catalog'], ('id', 'revision', 'completeness'))
    identifier(data['catalog']['id'])
    string(data['catalog']['revision'], 80)
    if data['catalog']['completeness'] not in ('complete', 'partial'):
        raise CatalogError('unknown catalog completeness')
    categories = table(data['categories'], LIMITS['vocabulary'], True)
    operations = table(data['operations'], LIMITS['vocabulary'])
    formats = table(data['formats'], LIMITS['vocabulary'])
    modules = {}
    for row in sequence(data['modules'], LIMITS['modules']):
        fields(row, ('id', 'card'))
        key = identifier(row['id'])
        if key in modules:
            raise CatalogError('duplicate module ID')
        reference(root, row['card'])
        modules[key] = row
    caps = {}
    for row in sequence(data['capabilities'], LIMITS['capabilities']):
        fields(row, ('id', 'kind', 'summary', 'owner', 'related', 'contracts', 'evidence_revision', 'freshness', 'aliases', 'categories'), ('tool',))
        key = identifier(row['id'])
        if key in caps:
            raise CatalogError('duplicate capability ID')
        string(row['summary'])
        string(row['evidence_revision'], 80)
        if row['freshness'] not in ('CURRENT', 'STALE', 'UNKNOWN') or row['owner'] not in modules:
            raise CatalogError('unknown owner or freshness')
        if set(strings(row['related'])) - modules.keys() or set(strings(row['categories'])) - categories.keys():
            raise CatalogError('unknown related module or category')
        strings(row['aliases'])
        if not row['contracts']:
            raise CatalogError('public contract required')
        for ref in strings(row['contracts'], 8, 240):
            reference(root, ref)
        if row['kind'] == 'tool':
            tool = row.get('tool')
            fields(tool, ('offers', 'entry_point', 'readiness', 'verification_refs', 'limitations'))
            if tool['readiness'] not in ('candidate', 'verified'):
                raise CatalogError('unknown readiness')
            strings(tool['limitations'], 8, 160)
            if tool['readiness'] == 'verified' and not tool['verification_refs']:
                raise CatalogError('verified tool requires evidence')
            for ref in strings(tool['verification_refs'], 8, 240):
                reference(root, ref)
            entry = tool['entry_point']
            fields(entry, ('path',), ('symbol',))
            path = reference(root, entry['path'])
            if 'symbol' in entry:
                symbol = string(entry['symbol'], 80)
                if path.suffix != '.py' or path.stat().st_size > 262144:
                    raise CatalogError('symbol validation requires bounded Python source')
                tree = ast.parse(path.read_text(encoding='utf-8'))
                names = {node.name for node in tree.body if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef))}
                if symbol not in names:
                    raise CatalogError('entry point symbol missing')
            if not sequence(tool['offers'], 8):
                raise CatalogError('tool must declare an operation')
            for offer in tool['offers']:
                fields(offer, ('operation', 'inputs', 'outputs'))
                if (offer['operation'] not in operations or set(strings(offer['inputs'])) - formats.keys()
                        or set(strings(offer['outputs'])) - formats.keys()):
                    raise CatalogError('unknown operation or format')
        elif row['kind'] != 'module' or 'tool' in row:
            raise CatalogError('invalid capability kind')
        if len(serialize(row)) > LIMITS['detail_bytes'] - 1024:
            raise CatalogError('capability details exceed output budget')
        caps[key] = row
    dependencies = {}
    for dep in sequence(data['dependencies'], LIMITS['dependencies']):
        fields(dep, ('id', 'sha256'))
        key = identifier(dep['id'])
        if key in dependencies or not isinstance(dep['sha256'], str) or not re.fullmatch('[0-9a-f]{64}', dep['sha256']):
            raise CatalogError('invalid dependency identity/digest')
        dependencies[key] = dep
    return dict(root=root, data=data, categories=categories, operations=operations,
                formats=formats, modules=modules, caps=caps, dependencies=dependencies,
                sha256=hashlib.sha256(raw).hexdigest())


def catalogs(root, bindings):
    primary = load(root)
    result, gaps = [primary], []
    if set(bindings) - primary['dependencies'].keys():
        raise CatalogError('undeclared dependency binding')
    for key, dep in primary['dependencies'].items():
        if key not in bindings:
            gaps.append('UNBOUND_DEPENDENCY:' + key)
            continue
        other = load(bindings[key])
        if other['sha256'] != dep['sha256'] or other['data']['catalog']['id'] != key:
            raise CatalogError('dependency digest/ID mismatch')
        if other['dependencies']:
            gaps.append('TRANSITIVE_DEPENDENCY_UNSUPPORTED:' + key)
        result.append(other)
    ids = [c['data']['catalog']['id'] for c in result]
    if len(ids) != len(set(ids)):
        raise CatalogError('duplicate catalog ID')
    for cat in result:
        if cat['data']['catalog']['completeness'] == 'partial':
            gaps.append('PARTIAL_CATALOG:' + cat['data']['catalog']['id'])
    return result, gaps


def compact(cat, row):
    tool = row.get('tool', {})
    return dict(id=cat['data']['catalog']['id'] + '::' + row['id'], kind=row['kind'],
                summary=row['summary'], owner=row['owner'], freshness=row['freshness'],
                readiness=tool.get('readiness'), operations=sorted({o['operation'] for o in tool.get('offers', [])}))


def discover(root, command, *, bindings=None, query='', category=None, operation=None,
             input_format=None, output_format=None, capability=None, offset=0, limit=10,
             view='categories', include_candidates=False):
    """Return a byte-bounded result page; invalid/incomplete is distinct from absence.

    Filters use stable IDs; text uses casefolded AND-substrings against short
    declarations and aliases. A tool must satisfy operation/formats in ONE offer.
    Details expose refs only; callers decide suitability from the public contract.
    """
    if command not in ('browse', 'search', 'show', 'validate') or not 1 <= limit <= LIMITS['page_size'] or offset < 0 or len(query) > LIMITS['query_chars']:
        raise CatalogError('invalid command, page or query')
    cats, gaps = catalogs(root, bindings or {})
    envelope = dict(schema='library-result-1', status='OK', completeness='partial' if gaps else 'complete',
                    catalogs=[dict(id=c['data']['catalog']['id'], revision=c['data']['catalog']['revision'], sha256=c['sha256']) for c in cats],
                    gaps=gaps, limits=LIMITS)
    if command == 'validate':
        envelope.update(total=sum(len(c['caps']) for c in cats), records=[], next_offset=None)
    elif command == 'show':
        matches = [(c, r) for c in cats for r in c['caps'].values()
                   if capability in (r['id'], c['data']['catalog']['id'] + '::' + r['id'])]
        if len(matches) > 1:
            raise CatalogError('ambiguous ID; use catalog::capability')
        envelope.update(total=len(matches), records=[dict(catalog=c['data']['catalog']['id'], card=c['modules'][r['owner']]['card'], **r) for c, r in matches], next_offset=None)
    elif command == 'browse':
        records = []
        for cat in cats:
            if category is not None and category not in cat['categories']:
                continue
            for row in cat[view].values():
                if view != 'categories' or row['parent'] == category:
                    records.append(dict(catalog=cat['data']['catalog']['id'], **row))
        records.sort(key=lambda row: (row['catalog'], row['id']))
        envelope.update(total=len(records), records=records[offset:offset + limit], next_offset=offset + limit if offset + limit < len(records) else None)
    else:
        for name, value in (('categories', category), ('operations', operation), ('formats', input_format), ('formats', output_format)):
            if value and not any(value in c[name] for c in cats):
                raise CatalogError('unknown filter ID; browse vocabulary with show or browse')
        records, broader, excluded = [], 0, 0
        for cat in cats:
            for row in cat['caps'].values():
                text = ' '.join([row['id'], row['summary'], *row['aliases'],
                    *[cat['categories'][k]['label'] for k in row['categories']],
                    *[a for k in row['categories'] for a in cat['categories'][k]['aliases']]]).casefold()
                if any(term not in text for term in query.casefold().split()):
                    continue
                if category and not any(category == k or ancestor(cat['categories'], k, category) for k in row['categories']):
                    continue
                broader += 1
                if operation or input_format or output_format:
                    offers = row.get('tool', {}).get('offers', [])
                    if not any((not operation or o['operation'] == operation)
                               and (not input_format or input_format in o['inputs'])
                               and (not output_format or output_format in o['outputs']) for o in offers):
                        continue
                if not include_candidates and (row['freshness'] != 'CURRENT' or row.get('tool', {}).get('readiness', 'verified') != 'verified'):
                    excluded += 1
                    continue
                records.append(compact(cat, row))
        records.sort(key=lambda row: row['id'])
        envelope.update(total=len(records), excluded_total=excluded, records=records[offset:offset + limit], next_offset=offset + limit if offset + limit < len(records) else None)
        if not records:
            envelope['status'] = 'NO_SUITABLE' if excluded or broader and (operation or input_format or output_format) else 'NO_MATCH'
            envelope['next_action'] = 'Widen at most twice: drop category, then input format/text; browse constituent formats and inspect --include-candidates. Record reuse/extend/adopt/new with limitation.'
    if command == 'show' and not envelope['total']:
        envelope['status'] = 'NO_MATCH'
    if gaps:
        envelope['status'] = 'INCOMPLETE'
        envelope['next_action'] = 'Resolve catalog gaps before concluding absence or creating a duplicate.'
    envelope.update(offset=offset, returned=len(envelope['records']))
    while len(serialize(envelope)) > LIMITS['output_bytes'] and len(envelope['records']) > 1:
        envelope['records'].pop()
        envelope['returned'] = len(envelope['records'])
        envelope['next_offset'] = offset + envelope['returned']
    if len(serialize(envelope)) > LIMITS['output_bytes']:
        raise CatalogError('result exceeds byte budget')
    return envelope


def ancestor(categories, key, parent):
    while categories[key]['parent'] is not None:
        key = categories[key]['parent']
        if key == parent:
            return True
    return False


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=('browse', 'search', 'show', 'validate'))
    parser.add_argument('--project', type=Path, required=True)
    parser.add_argument('--dependency', action='append', default=[], metavar='ID=ABS_ROOT')
    parser.add_argument('--query', default='')
    parser.add_argument('--view', choices=('categories', 'operations', 'formats'), default='categories')
    parser.add_argument('--include-candidates', action='store_true')
    parser.add_argument('--category')
    parser.add_argument('--operation')
    parser.add_argument('--input', dest='input_format')
    parser.add_argument('--output', dest='output_format')
    parser.add_argument('--id', dest='capability')
    parser.add_argument('--offset', type=int, default=0)
    parser.add_argument('--limit', type=int, default=10)
    args = parser.parse_args(argv)
    try:
        bindings = {}
        for raw in args.dependency:
            key, sep, value = raw.partition('=')
            if not sep or key in bindings or not Path(value).is_absolute():
                raise CatalogError('dependency requires unique ID=ABS_ROOT')
            bindings[identifier(key)] = Path(value)
        result = discover(args.project, args.command, bindings=bindings, query=args.query,
                          category=args.category, operation=args.operation, input_format=args.input_format,
                          output_format=args.output_format, capability=args.capability, offset=args.offset, limit=args.limit,
                          view=args.view, include_candidates=args.include_candidates)
        code = 3 if result['status'] == 'INCOMPLETE' else 0
    except FileNotFoundError:
        result, code = dict(schema='library-result-1', status='INCOMPLETE', reason='catalog missing; establish or bind the index before concluding absence'), 3
    except (CatalogError, OSError, ValueError, KeyError, TypeError, RecursionError, SyntaxError) as exc:
        result, code = dict(schema='library-result-1', status='INVALID', reason=str(exc)[:240]), 2
    print(serialize(result).decode('utf-8'))
    return code


if __name__ == '__main__':
    raise SystemExit(main())
