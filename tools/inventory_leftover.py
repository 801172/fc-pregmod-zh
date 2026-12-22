# -*- coding: utf-8 -*-
r"""统计"未通过段"里残留的英文字，并估算词级修复的可行性。

输出 tools\leftover_words.json：
  {word: {"n": 出现段数, "samples": [中文语境 3 条]}}
用法：python tools\inventory_leftover.py
"""
import io
import json
import os
import re
import sys
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
QUEUE = os.path.join(WC, "translation", "patch_queue.jsonl")
DONE = os.path.join(WC, "translation", "patch_done.jsonl")
OUT = os.path.join(WC, "tools", "leftover_words.json")
WORD = re.compile(r"[A-Za-z][A-Za-z'’-]{3,}")
CJK = re.compile(r"[\u4e00-\u9fff]")


def main():
    recs = {}
    for l in io.open(DONE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            recs[o["id"]] = o
    q = {}
    for l in io.open(QUEUE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            q[o["id"]] = o
    w = defaultdict(lambda: {"n": 0, "samples": []})
    for k, it in q.items():
        r = recs.get(k)
        if r and r.get("status") == "ok":
            continue
        zh = it["zh"]
        for m in WORD.finditer(zh):
            x = m.group(0)
            w[x.lower()]["n"] += 1
            if len(w[x.lower()]["samples"]) < 3:
                a = max(0, m.start() - 25)
                w[x.lower()]["samples"].append(zh[a:m.end() + 25].replace("\n", " "))
    out = {k: v for k, v in sorted(w.items(), key=lambda kv: -kv[1]["n"]) if v["n"] >= 1}
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(out, ensure_ascii=False, indent=0))
    print("残留英文词种数 %d，总计出现 %d 次" % (len(out), sum(v["n"] for v in out.values())))
    for k, v in list(out.items())[:15]:
        print("  %-12s ×%-4d %s" % (k, v["n"], v["samples"][0][:60]))


if __name__ == "__main__":
    main()
