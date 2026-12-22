# -*- coding: utf-8 -*-
r"""把 slave.origin 的英文原始串找出来，给 newSlaveIntro.js 里 21 个被译坏的 case 值配对。

判据：英文、无 CJK、含 $he/$him/$his/$He 之类标记、长度 > 40。
配对：用中文 case 里残留的 ASCII 片段与候选串的共有片段打分。
用法：python tools\match_origin_cases.py
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
INTRO = os.path.join(SRC, "src", "npc", "generate", "newSlaveIntro.js")
OUT = os.path.join(WC, "tools", "origin_case_match.json")

CJK = re.compile(r"[\u4e00-\u9fff]")
LIT = re.compile(r'"((?:\\.|[^"\\])*)"|`((?:\\.|[^`\\])*)"')
MARK = re.compile(r"(?:\$he|\$him|\$his|\$He|\$His|\$Him|You sentenced|\$girl|\$boy)")


def collect():
    cands = {}
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
                for m in LIT.finditer(t):
                    s = m.group(1) if m.group(1) is not None else m.group(2)
                    if not s or CJK.search(s) or len(s) < 40:
                        continue
                    if not MARK.search(s):
                        continue
                    cands[s] = cands.get(s, 0) + 1
    return cands


def frags(s, n=6):
    parts = [p.strip() for p in re.split(r"[^\x20-\x7e]+", s) if len(p.strip()) >= n]
    return set(parts)


def main():
    t = io.open(INTRO, encoding="utf-8", errors="ignore").read()
    cases = []
    start = t.find("switch (slave.origin)")
    if start < 0:
        start = 0
    for m in re.finditer(r'case\s+"((?:\\.|[^"\\])*)"', t[start:start + 40000]):
        v = m.group(1)
        if CJK.search(v) or "$" in v:
            cases.append(v)
    cands = collect()
    print("候选英文 origin 串 %d 个；被译坏 case %d 个" % (len(cands), len(cases)))
    res = []
    for c in cases:
        fc = frags(c, 5)
        best, score = None, 0
        for s in cands:
            fs = frags(s, 5)
            n = len(fc & fs)
            if n > score:
                best, score = s, n
        res.append({"zh": c[:80], "match": best, "score": score,
                    "matched": bool(best) and score > 0})
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(res, ensure_ascii=False, indent=1))
    ok = sum(1 for r in res if r["matched"])
    print("可配对 %d / %d" % (ok, len(res)))
    for r in res[:6]:
        print("  [%d] %s\n      ↦ %s" % (r["score"], r["zh"][:60], (r["match"] or "")[:90]))


if __name__ == "__main__":
    main()
