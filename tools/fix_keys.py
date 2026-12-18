# -*- coding: utf-8 -*-
"""Restore code keys that were accidentally translated into Chinese.

A switch on `slave.clothes`, a `clothes:` value, a `contains: [...]` entry or an
`isItemAccessible.entry()` argument must stay English: they are keys, not prose.
The Chinese tree got them translated, so those branches can never match.

Usage:
  python fix_keys.py            # dry run, print what would change
  python fix_keys.py --apply    # write files (zh tree only)
"""
import io, os, re, sys, collections

ZH = r'C:\FC_translate\pregmod_zh_full'
EN = r'C:\Users\疾驰往泰拉还有9小时\Desktop\FC_pregmod-4.0.0-alpha.40-orig\pregmod'
HAN = re.compile(r'[\u4e00-\u9fff]')

SCALARS = [
    ('clothes-value', re.compile(r'clothes:\s*"((?:\\.|[^"\\])*)"')),
    ('clothes-assign', re.compile(r'\.clothes\s*=\s*"((?:\\.|[^"\\])*)"')),
    ('clothes-includes', re.compile(r'\.clothes\.includes\("((?:\\.|[^"\\])*)"')),
    ('item-entry', re.compile(r'isItemAccessible\.entry\("((?:\\.|[^"\\])*)"')),
    ('contains-elem', re.compile(r'"(a |an |the |[a-z])[^"]*"')),
]
CONTAINS = re.compile(r'contains:\s*\[((?:\\.|[^\]\\])*)\]')
CASE = re.compile(r'case\s*"((?:\\.|[^"\\])*)"\s*:')
SWITCH = re.compile(r'switch\s*\(([^)]*)\)')


def js_files(root):
    for dp, dn, fn in os.walk(os.path.join(root, 'src')):
        if 'node_modules' in dp or os.sep + '.git' in dp:
            continue
        for f in fn:
            if f.endswith('.js'):
                yield os.path.join(dp, f)


def string_spans(text):
    """spans of JS string literals so brace/switch scanning can skip them."""
    spans = []
    i, n = 0, len(text)
    while i < n:
        c = text[i]
        if c in '"\'':
            j = i + 1
            while j < n:
                if text[j] == '\\':
                    j += 2
                    continue
                if text[j] == c:
                    break
                j += 1
            spans.append((i, j + 1))
            i = j + 1
            continue
        if c == '`':
            j = i + 1
            depth = 0
            while j < n:
                if text[j] == '\\':
                    j += 2
                    continue
                if text[j] == '$' and j + 1 < n and text[j + 1] == '{':
                    depth += 1
                    j += 2
                    continue
                if text[j] == '}' and depth:
                    depth -= 1
                elif text[j] == '`' and not depth:
                    break
                j += 1
            spans.append((i, j + 1))
            i = j + 1
            continue
        i += 1
    return spans


def in_span(spans, pos):
    for a, b in spans:
        if a <= pos < b:
            return True
    return False


def switch_blocks(text):
    """[(subject, start, end)] for each switch block; end = index of closing brace."""
    spans = string_spans(text)
    out = []
    for m in SWITCH.finditer(text):
        if in_span(spans, m.start()):
            continue
        j = m.end()
        while j < len(text) and text[j] in ' \t\n\r':
            j += 1
        if j >= len(text) or text[j] != '{':
            continue
        depth = 0
        k = j
        while k < len(text):
            if in_span(spans, k):
                for a, b in spans:
                    if a == k:
                        k = b
                        break
                continue
            if text[k] == '{':
                depth += 1
            elif text[k] == '}':
                depth -= 1
                if depth == 0:
                    break
            k += 1
        out.append((m.group(1), j, k))
    return out


def check_syntax(text):
    import subprocess, tempfile
    fd, p = tempfile.mkstemp(suffix='.js')
    os.close(fd)
    io.open(p, 'w', encoding='utf-8').write(text)
    r = subprocess.run(['node', '--check', p], capture_output=True)
    os.unlink(p)
    return r.returncode == 0


def main():
    apply = '--apply' in sys.argv
    stats = collections.Counter()
    files_touched = 0
    skipped = []
    changed = []
    for p in js_files(ZH):
        rel = os.path.relpath(p, ZH)
        e = os.path.join(EN, rel)
        if not os.path.exists(e):
            continue
        te = io.open(e, encoding='utf-8', errors='ignore').read()
        tz = io.open(p, encoding='utf-8', errors='ignore').read()
        edits = []           # (start, end, replacement)
        # 1. case labels inside switches whose subject is a data key (not display text)
        blocks = switch_blocks(tz)
        ce = CASE.findall(te)
        cz = CASE.findall(tz)
        if len(ce) == len(cz):
            for i, m in enumerate(CASE.finditer(tz)):
                subj = None
                for s, a, b in blocks:
                    if a <= m.start() <= b:
                        subj = s
                        break
                if subj is None or 'slavetext' in subj or 'text' in subj.lower() or 'msg' in subj.lower():
                    continue
                cur = m.group(1)
                if HAN.search(cur) and not HAN.search(ce[i]):
                    edits.append((m.start(1), m.end(1), ce[i]))
                    stats['case-label'] += 1
        else:
            skipped.append((rel, 'case count mismatch %d/%d' % (len(ce), len(cz)))
            )
        # 2. scalar key positions
        for name, rx in SCALARS[:4]:
            ae = rx.findall(te)
            az = rx.findall(tz)
            if len(ae) != len(az):
                skipped.append((rel, '%s count mismatch %d/%d' % (name, len(ae), len(az)))
                )
                continue
            for i, m in enumerate(rx.finditer(tz)):
                cur = m.group(1)
                if HAN.search(cur) and not HAN.search(ae[i]):
                    edits.append((m.start(1), m.end(1), ae[i]))
                    stats[name] += 1
        # 3. contains: [...] entry lists
        ae = [m.group(1) for m in CONTAINS.finditer(te)]
        az = [(m.start(1), m.end(1), m.group(1)) for m in CONTAINS.finditer(tz)]
        if len(ae) == len(az):
            for (a, b, body), ebody in zip(az, ae):
                els_e = re.findall(r'"(?:\\.|[^"\\])*"', ebody)
                for m in re.finditer(r'"(?:\\.|[^"\\])*"', body):
                    lit = m.group(0)
                    if not HAN.search(lit):
                        continue
                    idx = els_e.index(lit) if lit in els_e else None
                    # pair by position among literals
                    k = [x.group(0) for x in re.finditer(r'"(?:\\.|[^"\\])*"', body)]
                    pos = k.index(lit)
                    if pos < len(els_e) and not HAN.search(els_e[pos]):
                        edits.append((a + m.start() + 1, a + m.end() - 1, els_e[pos][1:-1]))
                        stats['contains-elem'] += 1
        else:
            skipped.append((rel, 'contains count mismatch %d/%d' % (len(ae), len(az))))
        if not edits:
            continue
        edits.sort()
        new = tz
        for a, b, rep in reversed(edits):
            new = new[:a] + rep + new[b:]
        if not check_syntax(new):
            skipped.append((rel, 'syntax check failed after edits'))
            continue
        files_touched += 1
        changed.append((rel, len(edits)))
        if apply:
            io.open(p, 'w', encoding='utf-8', newline='\n').write(new)
    print('--- key restorations:', dict(stats))
    print('files:', files_touched, 'edits:', sum(c for _, c in changed))
    for rel, c in sorted(changed, key=lambda x: -x[1])[:20]:
        print('  %5d  %s' % (c, rel))
    if skipped:
        print('--- skipped files:', len(skipped))
        for rel, why in skipped[:12]:
            print('  %-58s %s' % (rel, why))
    if not apply:
        print('\n(dry run; pass --apply to write)')


if __name__ == '__main__':
    main()
