# -*- coding: utf-8 -*-
r"""T1 切段体检：找出「从句子中间切开」和「混进代码」的段，产出合并配对清单。

只读 + 只写 translation/segfix.json
用法：python tools\segcheck.py
"""
import io
import json
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SEG = WC + r"\translation\segments.jsonl"
OUT = WC + r"\translation\segfix.json"

# 只有这些「缩写残片」才可能是被切坏的句首；真正的英文单词（as / is / to / a）不算
FRAG = re.compile(r"^\s*(ll|ve|re|nt|s|t|d|m)\s+[A-Za-z]")
CODE_MARK = re.compile(r"=>|=\s*0;|/\*|\*/|function\s*\(|this\.[a-z]|\belse\b|\bcase\b|\)\s*;|\bconst\b|\bvar\b")


def main():
    order, segs = [], {}
    with io.open(SEG, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            o = json.loads(line)
            order.append(o["id"])
            segs[o["id"]] = o

    broken, code = [], []
    for idx, sid in enumerate(order):
        t = segs[sid].get("text") or ""
        if not t.strip():
            continue
        if CODE_MARK.search(t):
            code.append({"id": sid, "head": t[:70]})
            continue
        if FRAG.match(t):
            broken.append({"id": sid,
                           "prev": order[idx - 1] if idx > 0 else None,
                           "next": order[idx + 1] if idx + 1 < len(order) else None,
                           "head": t[:70]})

    pairs = {}
    for b in broken:
        if b["prev"] and b["prev"] not in pairs:
            pairs[b["prev"]] = b["id"]

    data = {"stats": {"segments": len(order), "broken_start": len(broken),
                      "code_like": len(code), "merge_pairs": len(pairs)},
            "merge_pairs": [{"keep": k, "absorb": v} for k, v in pairs.items()],
            "broken": broken, "code_like": code}
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(data, ensure_ascii=False, indent=1))

    print("segments=%d  broken_start=%d  code_like=%d  merge_pairs=%d"
          % (len(order), len(broken), len(code), len(pairs)))
    for b in broken[:5]:
        print("  断头 %s | %s" % (b["id"], b["head"]))
    for c in code[:5]:
        print("  代码 %s | %s" % (c["id"], c["head"]))
    print("已写", OUT)


if __name__ == "__main__":
    main()
