# -*- coding: utf-8 -*-
r"""从 patch_done 的 rejected 记录里挑出需要重试的段，生成 patch_queue_retry.jsonl。

用法：python tools\build_retry_queue.py
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
PQ = os.path.join(WC, "translation", "patch_queue.jsonl")
PD = os.path.join(WC, "translation", "patch_done.jsonl")
OUT = os.path.join(WC, "translation", "patch_queue_retry.jsonl")

CODE = re.compile(r"\br\.push\(|⟦\d+⟧`\)|\bcase\s+\"|\bif\s*\(|=>|\bfunction\b|\bV\.[A-Z]")


def main():
    items = {}
    for l in io.open(PQ, encoding="utf-8"):
        if l.strip():
            o = json.loads(l)
            items[o["id"]] = o
    last = {}
    for l in io.open(PD, encoding="utf-8"):
        if l.strip():
            o = json.loads(l)
            last[o["id"]] = o
    n = 0
    with io.open(OUT, "w", encoding="utf-8", newline="\n") as f:
        for k, r in last.items():
            if r.get("status") == "ok":
                continue
            it = items.get(k)
            if not it:
                continue
            if CODE.search(it["en"]) or CODE.search(it["zh"]):
                continue
            f.write(json.dumps(it, ensure_ascii=False) + "\n")
            n += 1
    print("重试队列 %d 条 → %s" % (n, OUT))


if __name__ == "__main__":
    main()
