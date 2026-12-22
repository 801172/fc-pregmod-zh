# -*- coding: utf-8 -*-
"""宗教扩展调研：把现有宗教相关钩子全部列出来（只读）。"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
os.chdir(r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\source")

PATS = [
    ("个人作业：诱导宗教虔诚", r"induce religious devotion", 5),
    ("BehavioralFlaw 枚举", r"DEVOUT\s*:", 6),
    ("V.nicaea 结构", r"V\.nicaea\s*=", 5),
    ("assignment 判定", r'\.assignment\s*===\s*"', 4),
    ("宗教相关作业键", r'chas"|"indentured|religious', 6),
    ("奴隶描述里的宗教量", r"devout|religious", 8),
]


def main():
    for label, pat, limit in PATS:
        rx = re.compile(pat)
        print("==", label)
        shown = 0
        for dp, dn, fn in os.walk("src"):
            if any(x in dp for x in ("001-lib", "node_modules")):
                continue
            for f in sorted(fn):
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                for i, l in enumerate(io.open(p, encoding="utf-8", errors="ignore").read().split("\n"), 1):
                    if rx.search(l):
                        print("  %s:%d  %s" % (p.replace("\\", "/")[4:], i, l.strip()[:110]))
                        shown += 1
                        if shown >= limit:
                            break
                if shown >= limit:
                    break
            if shown >= limit:
                break
        print()


main()
