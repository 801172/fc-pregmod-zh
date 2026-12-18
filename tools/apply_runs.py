# -*- coding: utf-8 -*-
"""Put translated prose runs back - only inside real string literals.

The extractor's regex is deliberately loose, so a code fragment such as
`{him, his, girl, woman}` can look like English words. Replacing that would rename
identifiers and break the build (it did: 125 files). This version tokenises each file
first and only substitutes runs that sit inside a ' " or ` literal and outside a
${...} interpolation, so identifiers, comments and expressions are never touched.
"""
import io, json, os, re, sys, bisect
sys.stdout.reconfigure(encoding='utf-8')

ROOT = r'C:\FC_translate\pregmod_zh_full\src'
Q = r'C:\FC_translate\queue_runs.jsonl'
DONE = r'C:\FC_translate\done.jsonl'
DRY = '--dry-run' in sys.argv

RUN = re.compile(r'(?<![A-Za-z0-9])((?:[A-Za-z][A-Za-z0-9]*(?:[ ,.\u2019\'-]+|[!?]+))*[A-Za-z][A-Za-z0-9]*[.!?]?)(?![A-Za-z0-9])')


def string_spans(t):
    """Return (start, end) spans of string literal bodies, excluding ${...} code."""
    spans = []
    i = 0
    n = len(t)
    while i < n:
        c = t[i]
        if c == '/' and i + 1 < n and t[i + 1] == '/':
            j = t.find('\n', i)
            i = n if j < 0 else j + 1
            continue
        if c == '/' and i + 1 < n and t[i + 1] == '*':
            j = t.find('*/', i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in ('"', "'", '`'):
            quote = c
            start = i + 1
            j = start
            depth = 0
            while j < n:
                d = t[j]
                if d == '\\':
                    j += 2
                    continue
                if quote == '`' and d == '$' and j + 1 < n and t[j + 1] == '{':
                    # skip the interpolation body, it is code
                    k = j + 2
                    depth = 1
                    while k < n and depth:
                        if t[k] == '{':
                            depth += 1
                        elif t[k] == '}':
                            depth -= 1
                        elif t[k] in ('"', "'", '`'):
                            # nested literals inside the interpolation
                            q2 = t[k]
                            k += 1
                            while k < n:
                                if t[k] == '\\':
                                    k += 2
                                    continue
                                if t[k] == q2:
                                    break
                                k += 1
                        k += 1
                    spans.append((start, j))
                    j = k
                    continue
                if d == quote:
                    break
                j += 1
            spans.append((min(j, n), min(j, n))) if False else None
            if start < j:
                spans.append((start, j))
            i = j + 1
            continue
        i += 1
    return sorted(spans)


zh = {}
for line in io.open(DONE, encoding='utf-8'):
    if line.strip():
        r = json.loads(line)
        if r.get('zh'):
            zh[r['id']] = r['zh']

table = {}
for line in io.open(Q, encoding='utf-8'):
    if not line.strip():
        continue
    r = json.loads(line)
    z = zh.get(r['id'])
    if not z:
        continue
    src = r['text'].strip()
    a = [p for p in re.split(r'(?<=[.!?])\s+', src) if p.strip()]
    b = [p for p in re.split(r'(?<=[。！？])\s*', z.strip()) if p.strip()]
    if len(a) == len(b) and len(a) > 1:
        for x, y in zip(a, b):
            table[x.strip()] = y.strip()
    else:
        table[src] = z.strip()

files = changed = hits = skipped = 0
for dirpath, _, names in os.walk(ROOT):
    for name in sorted(names):
        if not name.endswith('.js'):
            continue
        p = os.path.join(dirpath, name)
        t = io.open(p, encoding='utf-8', errors='ignore').read()
        files += 1
        spans = string_spans(t)
        if not spans:
            continue
        starts = [s for s, _ in spans]
        out, last, n = [], 0, 0
        for m in RUN.finditer(t):
            run = m.group(1).strip()
            tr = table.get(run)
            if not tr:
                continue
            k = bisect.bisect_right(starts, m.start(1)) - 1
            inside = k >= 0 and spans[k][0] <= m.start(1) and m.end(1) <= spans[k][1]
            if not inside:
                skipped += 1
                continue
            out.append(t[last:m.start(1)])
            out.append(tr)
            last = m.end(1)
            n += 1
        if not n:
            continue
        out.append(t[last:])
        changed += 1
        hits += n
        if not DRY:
            io.open(p, 'w', encoding='utf-8', newline='\n').write(''.join(out))
print('files %d | changed %d | replacements %d | rejected outside strings %d%s'
      % (files, changed, hits, skipped, ' (dry run)' if DRY else ''))
