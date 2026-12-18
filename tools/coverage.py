# -*- coding: utf-8 -*-
"""Player-facing coverage metric: prose literals still in English vs translated."""
import io, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')

ZH = r'C:\FC_translate\pregmod_zh_full'
HAN = re.compile(r'[\u4e00-\u9fff]')
LIT = re.compile(r'`(?:\\.|[^`\\])*`|\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*"', re.S)
WORDS = re.compile(r'[A-Za-z]{2,}')
CODE = re.compile(r'\$\{|&&|\|\||=>|\bfunction\b|\bcharAt\b|===|!==|\.length\b|\breturn\b')
TOK = re.compile(r'\u27e6\d+\u27e7')

zh_chars = 0
en_prose = 0
zh_prose = 0
files = 0
for dp, dn, fn in os.walk(os.path.join(ZH, 'src')):
    if 'node_modules' in dp:
        continue
    for f in fn:
        if not f.endswith('.js'):
            continue
        files += 1
        t = io.open(os.path.join(dp, f), encoding='utf-8', errors='ignore').read()
        zh_chars += len(HAN.findall(t))
        for m in LIT.finditer(t):
            raw = m.group(0)[1:-1]
            if CODE.search(TOK.sub(' ', raw)):
                continue
            if HAN.search(raw):
                zh_prose += 1
            else:
                w = WORDS.findall(raw)
                if len(w) >= 6 and sum(len(x) for x in w) >= 30:
                    en_prose += 1
print('js files %d | Chinese chars %d' % (files, zh_chars))
print('prose literals: translated %d | still English %d  -> coverage %.2f%%'
      % (zh_prose, en_prose, 100.0 * zh_prose / max(1, zh_prose + en_prose)))
