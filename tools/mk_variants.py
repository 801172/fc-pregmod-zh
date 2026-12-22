# -*- coding: utf-8 -*-
r"""生成 WC 路径变体：extract2.py（输出 segments2.jsonl）与 apply2.py（用 done2/segments2）。"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
OUTDIR = os.path.join(WC, "translation")
TOOLS = os.path.join(WC, "tools")


def sub(src_name, dst_name, files):
    t = io.open(os.path.join(TOOLS, src_name), encoding="utf-8", errors="replace").read()
    t = re.sub(r"OUT = r'.*?'", lambda m: "OUT = r'" + OUTDIR + "'", t, count=1)
    for old, new in files:
        t = t.replace(old, new)
    io.open(os.path.join(TOOLS, dst_name), "w", encoding="utf-8", newline="\n").write(t)
    print(dst_name, "写出")


sub("extract.py", "extract2.py", [("'segments.jsonl'", "'segments2.jsonl'")])
sub("apply.py", "apply2.py", [("'done.jsonl'", "'done2.jsonl'"), ("'segments.jsonl'", "'segments2.jsonl'")])
