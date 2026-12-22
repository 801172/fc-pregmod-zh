# -*- coding: utf-8 -*-
r"""用 segments.jsonl（英文原文 + 中文译文）给被译坏的 case 值找回英文原文。

方法：候选 = 所有含 $He/$him 等标记的英文 segment；对每个坏值，取它的中文 4-gram，
与每个候选的译文做覆盖率打分（共享中文片段越多越像）。纯确定性，不猜。
用法：python tools\match_origin_segments.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SEG = os.path.join(WC, "translation", "segments.jsonl")
DONE = os.path.join(WC, "translation", "done.jsonl")
INTRO = os.path.join(WC, "source", "src", "npc", "generate", "newSlaveIntro.js")
OUT = os.path.join(WC, "tools", "origin_case_seg.json")
CJK_RUN = re.compile(r"[\u4e00-\u9fff]{3,}")
MARK = re.compile(r"\$\{?(He|he|him|his|His|Him)\}?|You sentenced|You sent")


def grams(s, n=4):
    runs = CJK_RUN.findall(s)
    out = set()
    for r in runs:
        for i in range(len(r) - n + 1):
            out.add(r[i:i + n])
    return out


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    pairs = []
    for line in io.open(SEG, encoding="utf-8", errors="replace"):
        if not line.strip():
            continue
        o = json.loads(line)
        pairs.append(o["id"])
    segs = {}
    for line in io.open(SEG, encoding="utf-8", errors="replace"):
        if line.strip():
            o = json.loads(line)
            segs[o["id"]] = o.get("text") or ""
    zh = {}
    for line in io.open(DONE, encoding="utf-8", errors="replace"):
        if line.strip():
            o = json.loads(line)
            zh[o["id"]] = o.get("zh") or ""
    cands = []
    for sid, en in segs.items():
        if not en or len(en) < 30:
            continue
        if "⟦" not in en and not re.search(r"\$\{?(He|he|him|his)", en):
            continue
        z = zh.get(sid)
        if not z:
            continue
        cands.append((sid, en, grams(z)))

    t = io.open(INTRO, encoding="utf-8", errors="ignore").read()
    start = t.find("switch (slave.origin)")
    seg = t[start:start + 40000]
    bad = [m.group(1) for m in re.finditer(r'case\s+"((?:\\.|[^"\\])*)"', seg)
           if re.search(r"[\u4e00-\u9fff]", m.group(1)) or "$" in m.group(1)]
    print("候选英文 origin segment %d 条，坏 case %d 条" % (len(cands), len(bad)))
    res = []
    for v in bad:
        g = grams(v)
        best, score = None, 0.0
        for sid, en, cg in cands:
            if not cg or not g:
                continue
            ov = len(g & cg) / len(g)
            if ov > score:
                best, score = en, ov
        res.append({"zh": v, "match": best, "score": round(score, 3)})
        print("  %.2f  %s\n        ↦ %s" % (score, v[:44], (best or "-")[:100]))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(res, ensure_ascii=False, indent=1))
    ok = [r for r in res if r["score"] >= 0.6]
    print("覆盖率 ≥0.6 的配对：%d / %d" % (len(ok), len(res)))
    if apply and ok:
        new = t
        for r in ok:
            new = new.replace('case "%s":' % r["zh"], 'case "%s":' % esc(r["match"]), 1)
        io.open(INTRO, "w", encoding="utf-8", newline="\n").write(new)
        rc = subprocess.run(["node", "--check", INTRO], capture_output=True)
        print("已回写 %d 条；node --check rc=%d" % (len(ok), rc.returncode))


if __name__ == "__main__":
    main()
