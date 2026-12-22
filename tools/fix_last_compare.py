# -*- coding: utf-8 -*-
r"""收尾：剩余 5 处死判断的确定性修复（值来自上游同版本 tag 的英文原文）。

用法：python tools\fix_last_compare.py [--apply]
"""
import io
import os
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")

REPL = [
    ("src/interaction/main/walkPast.js", '"一个巨大的共情孕肚"', '"a huge empathy belly"'),
    ("src/interaction/main/walkPast.js", '"一个大型共情孕肚"', '"a large empathy belly"'),
    ("src/js/utilsSlave.js", 'case "圣多美人":', 'case "São Toméan":'),
    ("src/events/RE/reNickname.js", 'case "圣多美人":', 'case "São Toméan":'),
    ("src/art/webgl/art.js", '.includes("极端平台高跟鞋")', '.includes("extreme heels")'),
]


def main():
    apply = "--apply" in sys.argv
    hits = 0
    for rel, old, new in REPL:
        p = os.path.join(SRC, rel)
        s = io.open(p, encoding="utf-8", errors="ignore").read()
        c = s.count(old)
        if not c:
            print("  未找到: %s | %s" % (rel.split("/")[-1], old[:24]))
            continue
        s2 = s.replace(old, new)
        hits += c
        if apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(s2)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                print("  回滚:", rel)
                hits -= c
        print("  替换 %2d 处: %s" % (c, rel.split("/")[-1]))
    print("合计替换 %d 处%s" % (hits, "" if apply else "（dry-run）"))


if __name__ == "__main__":
    main()
