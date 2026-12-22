# -*- coding: utf-8 -*-
r"""修「表键是中文、但该表按英文字段索引」的 art/映射表。

判据（值域证据）：
  表形如  const x = { "键": "值", … }[slave.FIELD]  或  }[App.…]
  若 FIELD 全树的字符串赋值以英文为主（EN > CN），则该表键必须是英文，
  于是用 zh_to_en 反向映射把中文键改回英文，并要求英文结果确实出现在 FIELD 的英文字面量集合里。

用法：python tools\fix_art_tables.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TRI = os.path.join(WC, "tools", "gate_triage.json")
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')
INDEXED = re.compile(r"\}\s*\[\s*(?:slave|PC|inspectee|s|V|App\.\w+)\s*\.?[\w.$]*\s*\]")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def norm(s):
    s = s.strip()
    while s and s[-1] in "。.，, ":
        s = s[:-1]
    return re.sub(r"\s+", "", s).lower()


def field_values():
    st = defaultdict(Counter)
    val = defaultdict(lambda: {"CN": set(), "EN": set()})
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
                fld, v = m.group(1), m.group(2)
                lang = "CN" if HAN.search(v) else "EN"
                st[fld][lang] += 1
                val[fld][lang].add(v)
    return st, val


def main():
    apply = "--apply" in sys.argv
    st, val = field_values()
    rev = json.load(io.open(REV, encoding="utf-8"))["map"]
    norm_idx = defaultdict(set)
    for zh, en in rev.items():
        if HAN.search(zh):
            norm_idx[norm(zh)].add(en)
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1

    hits = 0
    files_fixed, bad = [], []
    for rel in files:
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        fields = set()
        for m in INDEXED.finditer(t):
            seg = t[max(0, m.start() - 3000):m.start()]
            for fw in re.finditer(r"(slave|PC|inspectee|s|V)\s*\.\s*([\w$]+)", m.group(0)):
                fields.add(fw.group(2))
        good = [f for f in fields if f in st and st[f].get("EN", 0) > st[f].get("CN", 0) * 3
                and st[f].get("EN", 0) >= 5]
        if not good:
            continue
        en_vals = set()
        for f in good:
            en_vals |= val[f]["EN"]
        s = t
        loc = 0
        for m in PAIR.finditer(t):
            k = m.group(1)
            v = m.group(2)
            if not HAN.search(k):
                continue
            cands = norm_idx.get(norm(k), set())
            ok = [c for c in cands if c in en_vals]
            if len(ok) != 1 and not HAN.search(v) and v.strip():
                # 值本身是英文（art 后缀）→ 用「字段英文值里包含该 token」的唯一解
                tok = v.strip().split("#")[-1].strip()
                hits2 = [fv for fv in en_vals if tok and tok.lower() in fv.lower()]
                ok = hits2 if len(hits2) == 1 else ok
            if len(ok) != 1:
                continue
            target = ok[0]
            rx = re.compile(r'"%s"(\s*):' % re.escape(esc(k)))
            if not rx.search(s):
                continue
            s = rx.sub(lambda mm: '"%s"%s:' % (esc(target), mm.group(1)), s, count=1)
            loc += 1
        if loc:
            hits += loc
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                    bad.append(rel)
                    hits -= loc
                    files_fixed.remove(rel)
    print("art/映射表中文键改英文 %d 处 / %d 文件%s%s"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else ""))


if __name__ == "__main__":
    main()
