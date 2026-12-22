# -*- coding: utf-8 -*-
"""定位 FS 记录表（App.Data.FutureSociety.records）的定义文件。"""
import io
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")
os.chdir(r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\source")


def main():
    rows = []
    for dp, dn, fn in os.walk("src"):
        if any(x in dp for x in ("001-lib", "node_modules")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            c1 = t.count("Chattel Religionism")
            c2 = t.count("Paternalism")
            c3 = t.count("App.Data.FutureSociety")
            if c1 and c2:
                rows.append((c1 + c2, p.replace("\\", "/")[4:], c1, c2, c3))
    rows.sort(reverse=True)
    for tot, p, c1, c2, c3 in rows[:12]:
        print("%-55s chattel=%d paternal=%d dataRef=%d" % (p, c1, c2, c3))


main()
