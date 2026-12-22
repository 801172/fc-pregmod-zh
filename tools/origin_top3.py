# -*- coding: utf-8 -*-
r"""给 newSlaveIntro.js 里 21 个被译坏的 case 值找回英文原文（top-3 候选，带 $He 宏展开）。

输出 tools\origin_case_top3.json：每个坏值 + 3 个候选（展开后英文 + 分数）。
用法：python tools\origin_top3.py
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SEG = os.path.join(WC, "translation", "segments.jsonl")
DONE = os.path.join(WC, "translation", "done.jsonl")
INTRO = os.path.join(WC, "source", "src", "npc", "generate", "newSlaveIntro.js")
OUT = os.path.join(WC, "tools", "origin_case_top3.json")
CJK_RUN = re.compile(r"[\u4e00-\u9fff]{3,}")
PH = re.compile(r"⟦(\d+)⟧")


def grams(s, n=4):
    out = set()
    for r in CJK_RUN.findall(s):
        for i in range(len(r) - n + 1):
            out.add(r[i:i + n])
    return out


def expand(en, toks):
    def rep(m):
        i = int(m.group(1))
        return toks[i] if i < len(toks) else m.group(0)
    return PH.sub(rep, en)


def main():
    segs, toks = {}, {}
    for line in io.open(SEG, encoding="utf-8", errors="replace"):
        if line.strip():
            o = json.loads(line)
            segs[o["id"]] = o.get("text") or ""
            toks[o["id"]] = o.get("tokens") or []
    zh = {}
    for line in io.open(DONE, encoding="utf-8", errors="replace"):
        if line.strip():
            o = json.loads(line)
            zh[o["id"]] = o.get("zh") or ""
    cands = []
    for sid, en in segs.items():
        if not en or len(en) < 25 or "⟦" not in en:
            continue
        z = zh.get(sid)
        if not z:
            continue
        cands.append((sid, expand(en, toks[sid]), grams(z)))

    t = io.open(INTRO, encoding="utf-8", errors="ignore").read()
    start = t.find("switch (slave.origin)")
    seg = t[start:start + 40000]
    bad = [m.group(1) for m in re.finditer(r'case\s+"((?:\\.|[^"\\])*)"', seg)
           if re.search(r"[\u4e00-\u9fff]", m.group(1)) or "$" in m.group(1)]
    print("候选 %d，坏 case %d" % (len(cands), len(bad)))
    out = []
    for v in bad:
        g = grams(v)
        scored = []
        for sid, en, cg in cands:
            if not g or not cg:
                continue
            ov = len(g & cg) / len(g)
            if ov:
                scored.append((ov, en))
        scored.sort(reverse=True, key=lambda x: x[0])
        top = [{"score": round(s, 3), "en": e} for s, e in scored[:3]]
        out.append({"zh": v, "top3": top})
        print("\n[%s]" % v[:60])
        for k in top:
            print("   %.2f %s" % (k["score"], k["en"][:110]))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
