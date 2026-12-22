# -*- coding: utf-8 -*-
"""定位 slave.origin 的真实赋值点（排除比较运算），判断运行时存中还是英。"""
import io
import os
import re
import sys
from collections import Counter

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
ROOT = os.path.join(WC, "source")
PAT = re.compile(r"\.origin\s*=(?!=)(?!>)\s*(.{0,110})")
HAN = re.compile(r"[\u4e00-\u9fff]")


def main():
    rows = []
    for dp, dn, fn in os.walk(ROOT):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for m in PAT.finditer(t):
                g = m.group(1).replace("\n", " ")
                rows.append((os.path.basename(p), "CN" if HAN.search(g) else "EN", g[:88]))
    cnt = Counter(r[1] for r in rows)
    print("真·赋值 %d 处：%s" % (len(rows), dict(cnt)))
    for r in rows[:14]:
        print(" %-20s %s %s" % (r[0], r[1], r[2]))


if __name__ == "__main__":
    main()
