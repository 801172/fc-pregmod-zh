# -*- coding: utf-8 -*-
"""FS 注册机制 + 荣耀洞/妓院/俱乐部 调研（只读）。"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
os.chdir(r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\source")


def main():
    print("== futureSocieties 目录 ==")
    for d in sorted(os.listdir("src/futureSocieties")):
        print("  ", d)

    t = io.open("src/futureSocieties/futureSociety.js", encoding="utf-8").read()
    print("== futureSociety.js 行数 =", len(t.split("\n")))
    print("== 顶层函数 ==")
    for m in re.finditer(r"\n\tfunction\s+(\w+)\s*\(", t):
        print("  ", m.group(1))

    print("== FS 名单声明位置（displayName / 名称表） ==")
    for i, l in enumerate(t.split("\n"), 1):
        if re.search(r"displayName|FSData|futureSocietyData|const FS|FS\w+\s*:\s*\{", l):
            print("  %d %s" % (i, l.strip()[:110]))

    print("== 荣耀洞/设施相关 ==")
    pats = {"gloryhole": r"glory ?hole|gloryhole", "brothel": r"V\.brothel", "club": r"V\.club"}
    for label, pat in pats.items():
        hits = []
        for dp, dn, fn in os.walk("src"):
            if any(x in dp for x in ("001-lib", "node_modules")):
                continue
            for f in fn:
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                txt = io.open(p, encoding="utf-8", errors="ignore").read()
                n = len(re.findall(pat, txt, re.I))
                if n:
                    hits.append((n, p.replace("\\", "/")[4:]))
        hits.sort(reverse=True)
        print("  %s 命中 %d 处 / %d 文件；前 5：" % (label, sum(h[0] for h in hits), len(hits)))
        for n, p in hits[:5]:
            print("     %-55s %d" % (p, n))


main()
