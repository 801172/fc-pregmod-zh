# -*- coding: utf-8 -*-
"""Queue the player-visible English literals that are still untranslated in the tree."""
import hashlib, io, json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, r'C:\FC_translate\fc-pregmod-zh\tools')
from extract_templates import tokenize   # same placeholder scheme as the other queues

ROOT = r'C:\FC_translate\pregmod_zh_full\src'
OUT = r'C:\FC_translate\queue_leftover.jsonl'
DONE = r'C:\FC_translate\done.jsonl'

LIT = re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`((?:[^`\\]|\\.)*)`', re.S)
HAN = re.compile(r'[\u4e00-\u9fff]')
WORD = re.compile(r"[A-Za-z][A-Za-z'’-]{2,}")
BAD = re.compile(r'[;{}<>=_$\[\]\\`"|%#@^~*&:]')

translated = set()
for line in io.open(DONE, encoding='utf-8'):
    if line.strip():
        r = json.loads(line)
        if r.get('zh'):
            translated.add(r['id'])

out = {}
for dirpath, _, names in os.walk(ROOT):
    for name in sorted(names):
        if not name.endswith('.js'):
            continue
        p = os.path.join(dirpath, name)
        rel = os.path.relpath(p, ROOT).replace('\\', '/')
        if re.search(r'(jquery|lodash|tinymce|sugar|bootstrap|datepicker|/lib/|artTools|devTools)', rel, re.I):
            continue
        t = io.open(p, encoding='utf-8', errors='ignore').read()
        for m in LIT.finditer(t):
            raw = m.group(1) or m.group(2) or m.group(3) or ''
            if len(raw) < 6 or HAN.search(raw):
                continue
            probe = re.sub(r'\$\{[^{}]*\}', ' X ', raw)   # interpolation bodies are code
            s = probe.strip()
            vis = len(re.sub(r'\s', '', s)) or 1
            letters = len(re.findall(r'[A-Za-z]', s))
            if (BAD.search(s) or s.count(' ') < 3 or letters / vis < 0.6
                    or len(WORD.findall(s)) < 5 or re.search(r'\.\S', s)):
                continue
            sid = hashlib.sha1(raw.encode('utf-8')).hexdigest()[:16]
            if sid in translated or sid in out:
                continue
            text, toks = tokenize(raw)
            out[sid] = {'id': sid, 'text': text, 'tokens': toks, 'file': rel,
                        'line': t.count('\n', 0, m.start()) + 1, 'raw_len': len(raw)}

with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    for r in out.values():
        f.write(json.dumps(r, ensure_ascii=False) + '\n')
print('leftover queue: %d rows | %d chars' % (len(out), sum(r['raw_len'] for r in out.values())))
for r in list(out.values())[:4]:
    print('  %s  %s' % (r['file'], r['text'][:100]))
