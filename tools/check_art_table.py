# -*- coding: utf-8 -*-
r"""检查 art 表（如 ankletArt）的键值语言：值域字段存中文还是英文，上游原表长什么样。

用法：python tools\check_art_table.py [字段名] [文件名片段]
"""
import io
import os
import re
import sys
from collections import Counter

sys.stdout.reconfigure(encoding="utf-8")
WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_keys")

HAN = re.compile(r"[\u4e00-\u9fff]")


def stats(field):
    st = Counter()
    pat = re.compile(r"\." + field + r"\s*=(?!=)(?!>)\s*\"((?:[^\"\\]|\\.)*)\"")
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in pat.finditer(t):
                st["CN" if HAN.search(m.group(1)) else "EN"] += 1
    return st


def main():
    field = sys.argv[1] if len(sys.argv) > 1 else "legAccessory"
    print("%s 赋值语言：%s" % (field, dict(stats(field))))
    rel = "src/art/vector/VectorArtJS.js"
    up = os.path.join(UP, rel.replace("/", os.sep))
    if not os.path.exists(up):
        print("上游无此文件")
        return
    lines = io.open(up, encoding="utf-8", errors="ignore").read().split("\n")
    for i, l in enumerate(lines):
        if "ankletArt" in l:
            print("上游 %s:%d" % (rel.split("/")[-1], i + 1))
            for j in range(i, min(len(lines), i + 16)):
                print("   %s" % lines[j].rstrip()[:100])
            break


if __name__ == "__main__":
    main()
