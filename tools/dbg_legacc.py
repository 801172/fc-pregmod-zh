# -*- coding: utf-8 -*-
r"""调试：art 表（ankletArt 等）的索引字段到底存哪些英文值，能否把中文键映射回去。

用法：python tools\dbg_legacc.py
"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')
INDEXED = re.compile(r"\}\s*\[\s*(?:slave|PC|inspectee|s|V|App\.\w+)\s*\.\s*[\w$]+\s*\]")

vals = {}
for dp, dn, fn in os.walk(SRC):
    if any(x in dp for x in ("001-lib", "node_modules", ".git")):
        continue
    for f in fn:
        if not f.endswith(".js"):
            continue
        t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
        for m in re.finditer(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
            vals.setdefault(m.group(1), set()).add(m.group(2))

for fld in ("legAccessory",):
    vs = vals.get(fld, set())
    en = sorted(v for v in vs if not HAN.search(v))
    cn = sorted(v for v in vs if HAN.search(v))
    print("%s：英文 %d 个，中文 %d 个" % (fld, len(en), len(cn)))
    for v in en[:12]:
        print("   EN", v)
    for v in cn[:4]:
        print("   CN", v)

p = r"source/src/art/vector/VectorArtJS.js"
t = io.open(p, encoding="utf-8", errors="ignore").read()
print("\nVectorArtJS 里被索引的表：")
for m in INDEXED.finditer(t):
    line = t.count("\n", 0, m.start()) + 1
    print("  line %d  %s" % (line, m.group(0).replace("\n", " ")))
    # 找出该表里中文键及其值
    head = t.rfind("{", 0, m.start())
    body = t[head:m.start() + 1]
    pairs = PAIR.findall(body)
    cn = [(k, v) for k, v in pairs if HAN.search(k)]
    print("     中文键 %d 条，例如 %s" % (len(cn), cn[:3]))
    if cn:
        v0 = cn[0][1]
        en_hits = [x for x in sorted(vals.get("legAccessory", set())) if v0.lower() in x.lower()]
        print("     值「%s」在 legAccessory 英文值里命中：%s" % (v0, en_hits))
