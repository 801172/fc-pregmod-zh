# -*- coding: utf-8 -*-
"""列出仍然「用英文比较 origin」的地方，并标注为什么没被自动修（供人工判断）。"""
import hashlib
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TR = os.path.join(WC, "translation")
HAN = re.compile(r"[\u4e00-\u9fff]")
PATTERNS = [
    re.compile(r'\.origin\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"'),
    re.compile(r'\.origin\.includes\s*\(\s*"((?:[^"\\]|\\.)*)"'),
    re.compile(r'\.origin\.startsWith\s*\(\s*"((?:[^"\\]|\\.)*)"'),
]


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    toks = {}
    for l in io.open(os.path.join(TR, "segments.jsonl"), encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            toks[o["id"]] = o.get("tokens") or []
    zh = {}
    for name in ("done.jsonl", "done2.jsonl"):
        p = os.path.join(TR, name)
        if not os.path.exists(p):
            continue
        for l in io.open(p, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            o = json.loads(l)
            if o.get("zh"):
                t = o["zh"]
                for i, tk in enumerate(toks.get(o["id"]) or []):
                    t = t.replace("⟦%d⟧" % i, tk)
                zh[o["id"]] = t

    rows = []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for pat in PATTERNS:
                for m in pat.finditer(t):
                    lit = m.group(1)
                    if HAN.search(lit):
                        continue
                    ln = t.count("\n", 0, m.start()) + 1
                    sid = hashlib.sha1(esc(lit).encode("utf-8")).hexdigest()[:16]
                    rows.append((os.path.relpath(p, SRC).replace("\\", "/"), ln, lit, sid,
                                 sid in zh))
    print("仍用英文比较 origin：%d 处" % len(rows))
    hit = sum(1 for r in rows if r[4])
    print("  其中有译文记录（可自动修）：%d；无记录：%d" % (hit, len(rows) - hit))
    for r in rows[:14]:
        print("  %-28s %-5d %s | 有译文=%s" % (r[0].split("/")[-1], r[1], r[2][:52], "是" if r[4] else "否"))


if __name__ == "__main__":
    main()
