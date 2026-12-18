# -*- coding: utf-8 -*-
"""Extract English prose runs embedded inside JS literals.

The sentence-level counterpart of the whole-literal queue: it finds runs of plain
English words (bounded by non-word characters, no quotes / code punctuation) inside
every .js file, so text that the literal extractor had to skip - dialogs assembled
from JS snippets - can still be translated and put back in place.
"""
import hashlib, io, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

ROOT = r'C:\FC_translate\pregmod_zh_full\src'
OUT = r'C:\FC_translate\queue_runs.jsonl'
DONE = r'C:\FC_translate\done.jsonl'

RUN = re.compile(r'(?<![A-Za-z0-9])((?:[A-Za-z][A-Za-z0-9]*(?:[ ,.\u2019\'-]+|[!?:;]+))*[A-Za-z][A-Za-z0-9]*[.!?]?)(?![A-Za-z0-9])')
BAD = re.compile(r'[;{}<>=_$\[\]\\`"|%#@^~*&:]')
HAN = re.compile(r'[\u4e00-\u9fff]')
WORD = re.compile(r"[A-Za-z][A-Za-z\u2019'-]*")


def ok(run):
    s = run.strip()
    if len(s) < 28 or HAN.search(s) or BAD.search(s) or s.count(' ') < 3:
        return False
    if re.search(r'\.\S', s):          # dots glued to the next token = code, not a sentence
        return False
    if re.search(r'[a-z]/[a-z]', s):   # paths
        return False
    words = WORD.findall(s)
    if len(words) < 5:
        return False
    letters = len(re.findall(r'[A-Za-z]', s))
    if letters / len(s.replace(' ', '')) < 0.72:
        return False
    if not re.search(r'[.!?]', s) and len(words) < 7:
        return False
    short = [w for w in words if len(w) <= 2 and w.lower() not in ('a', 'i', 'an', 'is', 'it',
                                                                  'to', 'of', 'in', 'on', 'at',
                                                                  'be', 'as', 'or', 'by', 'he',
                                                                  'she', 'they', 'we', 'you', 'us',
                                                                  'me', 'my', 'his', 'her', 'no',
                                                                  'so', 'do', 'if', 'up', 'are')]
    return len(short) <= 1


LIB = re.compile(r'(jquery|lodash|tinymce|sugar|sugarcube|bootstrap|datepicker|vendored|\bmin\.js|polyfill|/lib/|/libs/|artTools|devTools)', re.I)

translated = set()
for line in io.open(DONE, encoding='utf-8'):
    if line.strip():
        r = json.loads(line)
        if r.get('zh'):
            translated.add(r['id'])

found = {}
files = 0
for dirpath, _, names in os.walk(ROOT):
    for name in sorted(names):
        if not name.endswith('.js'):
            continue
        p = os.path.join(dirpath, name)
        rel = os.path.relpath(p, ROOT).replace('\\', '/')
        if LIB.search('/' + rel):
            continue
        t = io.open(p, encoding='utf-8', errors='ignore').read()
        files += 1
        for m in RUN.finditer(t):
            run = m.group(1).strip()
            if not ok(run):
                continue
            sid = hashlib.sha1(run.encode('utf-8')).hexdigest()[:16]
            if sid in translated:
                continue
            line_start = t.rfind('\n', 0, m.start()) + 1
            line_end = t.find('\n', m.end())
            line = t[line_start:line_end if line_end > 0 else len(t)]
            code_part = line[:max(0, m.start() - line_start)]
            # a run that sits inside a quoted literal is player-visible text, a run after // or /* is a comment
            kind = 'comment' if code_part.strip().startswith(('//', '/*', '*')) else 'text'
            e = found.setdefault(sid, {'id': sid, 'text': run, 'chars': len(run), 'hits': 0,
                                       'file': rel, 'kind': kind})
            e['hits'] += 1

with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    for r in found.values():
        f.write(json.dumps(r, ensure_ascii=False) + '\n')
print('scanned %d files | prose runs %d | chars %d | words average %.1f'
      % (files, len(found), sum(r['chars'] for r in found.values()),
         sum(len(r['text'].split()) for r in found.values()) / max(1, len(found))))
for k in ('text', 'comment'):
    v = [r for r in found.values() if r['kind'] == k]
    print('  %-8s %6d runs %8d chars' % (k, len(v), sum(x['chars'] for x in v)))
for r in [x for x in found.values() if x['kind'] == 'text'][:4]:
    print('  [text] %s (%d hits) %s' % (r['id'], r['hits'], r['text'][:105]))
