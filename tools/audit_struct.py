# -*- coding: utf-8 -*-
"""1) vendor/minified libs must never be translated  2) every passageLink target must exist."""
import io, os, re, sys, collections
sys.stdout.reconfigure(encoding='utf-8')

ZH = r'C:\FC_translate\pregmod_zh_full'
EN = r'C:\Users\疾驰往泰拉还有9小时\Desktop\FC_pregmod-4.0.0-alpha.40-orig\pregmod'
HAN = re.compile(r'[\u4e00-\u9fff]')


def walk(root):
    for dp, dn, fn in os.walk(root):
        if 'node_modules' in dp:
            continue
        for f in fn:
            if f.endswith('.js'):
                yield os.path.join(dp, f)


print('=== vendor files containing Chinese (must be restored from upstream)')
vend = []
for p in walk(ZH):
    rel = os.path.relpath(p, ZH)
    if '.min.js' in rel or rel.startswith(os.path.join('js', '001-lib')):
        t = io.open(p, encoding='utf-8', errors='ignore').read()
        if HAN.search(t):
            vend.append(rel)
            print('  ', rel, len(HAN.findall(t)), 'han chars')
print('vendor files to restore:', len(vend))
with io.open(r'C:\FC_translate\restore_vendor.lst', 'w', encoding='utf-8') as f:
    for r in vend:
        f.write(r + '\n')

print('\n=== passage registry vs passageLink targets')
reg = set()
link = []
DOM = re.compile(r'new App\.DomPassage\s*\(\s*"(?:\\.|[^"\\])*"')
DNAME = re.compile(r'new App\.DomPassage\s*\(\s*"((?:\\.|[^"\\])*)"')
PL = re.compile(r'passageLink\s*\(\s*"((?:\\.|[^"\\])*)"\s*(?:,\s*"((?:\\.|[^"\\])*)")?')
for p in walk(ZH):
    t = io.open(p, encoding='utf-8', errors='ignore').read()
    for m in DNAME.finditer(t):
        reg.add(m.group(1))
    for m in PL.finditer(t):
        target = m.group(2) if m.group(2) else m.group(1)
        link.append((os.path.relpath(p, ZH), m.group(1), target))
miss = [x for x in link if x[2] not in reg]
print('registered DomPassage names:', len(reg), '| passageLink calls:', len(link), '| unresolved:', len(miss))
for rel, disp, tgt in miss[:25]:
    print('  %-42s disp=%-30s target=%s' % (rel[-42:], disp[:30], tgt[:40]))
