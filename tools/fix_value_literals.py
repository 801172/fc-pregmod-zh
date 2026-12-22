# -*- coding: utf-8 -*-
r"""把「被误译的数据值」在全树改回英文原值（值域证据充分、上游可查）。

案例：pubicHStyle 的合法值是英文枚举
  ["bald","hairless","waxed","shaved","in a strip","neat","bushy",
   "bushy in the front and neat in the rear","very bushy"]
但树里出现中文「前面浓密，后面修剪整齐」（slaveMods.js 的 Set、generateNewSlaveJS 的随机种子、
fPCImpreg 的 includes 数组、pLongCrotch 的比较）——同一语义四处不一致，等于该发型永远不生效。

做法：VALUE_REPL 逐条全树替换 + 逐文件 node --check + 失败回滚。
用法：python tools\fix_value_literals.py [--apply]
"""
import io
import os
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")

VALUE_REPL = [
    ("前面浓密，后面修剪整齐", "bushy in the front and neat in the rear"),
]


def main():
    apply = "--apply" in sys.argv
    total = 0
    touched, bad = [], []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            orig = io.open(p, encoding="utf-8", errors="ignore").read()
            s = orig
            loc = 0
            for zh, en in VALUE_REPL:
                c = s.count(zh)
                if c:
                    s = s.replace(zh, en)
                    loc += c
            if loc:
                total += loc
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                touched.append((rel, loc))
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        total -= loc
    print("值字面量改英文：%d 处 / %d 文件%s" % (total, len(touched), ("，回滚 %d" % len(bad)) if bad else ""))
    for rel, loc in touched[:10]:
        print("  %-46s %d" % (rel.split("/")[-1], loc))


if __name__ == "__main__":
    main()
