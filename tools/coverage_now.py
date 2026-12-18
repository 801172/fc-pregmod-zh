# -*- coding: utf-8 -*-
"""Player-visible string coverage, measured on the source tree inside this repo.

Counts string literals in source/src and splits them into
  - already Chinese
  - still English prose (what a player would actually read)
  - code / identifiers / paths (nothing to translate)
Run from anywhere: paths resolve relative to this script.
"""
import io, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'source', 'src')
if len(sys.argv) > 1:
    ROOT = sys.argv[1]

LIT = re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'|`((?:[^`\\]|\\.)*)`', re.S)
HAN = re.compile(r'[\u4e00-\u9fff]')
WORD = re.compile(r"[A-Za-z][A-Za-z'’-]{2,}")
BAD = re.compile(r'[;{}<>=_$\[\]\\`"|%#@^~*&:]')
LIB = re.compile(r'(jquery|lodash|tinymce|sugar|bootstrap|datepicker|/lib/|artTools|devTools)', re.I)

total = zh_n = zh_chars = en_n = en_chars = 0
files = 0
for dirpath, _, names in os.walk(ROOT):
    for name in sorted(names):
        if not name.endswith('.js'):
            continue
        p = os.path.join(dirpath, name)
        rel = os.path.relpath(p, ROOT).replace('\\', '/')
        if LIB.search(rel):
            continue
        files += 1
        t = io.open(p, encoding='utf-8', errors='ignore').read()
        for m in LIT.finditer(t):
            raw = m.group(1) or m.group(2) or m.group(3) or ''
            if len(raw) < 6:
                continue
            total += 1
            if HAN.search(raw):
                zh_n += 1
                zh_chars += len(raw)
                continue
            s = re.sub(r'\$\{[^{}]*\}', ' X ', raw).strip()
            vis = len(re.sub(r'\s', '', s)) or 1
            letters = len(re.findall(r'[A-Za-z]', s))
            if (BAD.search(s) or s.count(' ') < 3 or letters / vis < 0.6
                    or len(WORD.findall(s)) < 5 or re.search(r'\.\S', s)):
                continue
            en_n += 1
            en_chars += len(s)

print('root   %s' % ROOT)
print('files  %d' % files)
print('literals %d' % total)
print('  chinese        %6d  %8d chars' % (zh_n, zh_chars))
print('  english prose  %6d  %8d chars' % (en_n, en_chars))
print('  code / keys    %6d' % (total - zh_n - en_n))
print('player-visible coverage: %.1f%% (%d / %d)'
      % (100.0 * zh_n / max(1, zh_n + en_n), zh_n, zh_n + en_n))
