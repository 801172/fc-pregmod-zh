# -*- coding: utf-8 -*-
r"""A 步：全量上游结构漂移审计（只读）。

把我们 source\src 下每个 js 与上游 archive 的同路径文件对比三件事：
    1. 文件是否存在（我们多出 / 上游有而我们没有）
    2. 字符串字面量条数差（粗粒度：引号包裹的片段计数）
    3. `$` 宏总量差（`$He`、`$his`、`$slaveName` 这类）

差异超过阈值的文件进清单，供定位"整段丢失"的文本。
输出 tools\structure_drift.md
用法：python tools\structure_drift.py [--min 8]
"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
OURS = os.path.join(WC, "source", "src")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
OUT = os.path.join(WC, "tools", "structure_drift.md")

STR = re.compile(r'"((?:[^"\\]|\\.)*)"')
MACRO = re.compile(r"\$[A-Za-z][A-Za-z0-9]*")


def scan(p):
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    return len(STR.findall(t)), len(MACRO.findall(t)), len(t)


def walk(root):
    out = set()
    for dp, dn, fn in os.walk(root):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if f.endswith(".js"):
                out.add(os.path.relpath(os.path.join(dp, f), root).replace("\\", "/"))
    return out


def main():
    mn = int(sys.argv[sys.argv.index("--min") + 1]) if "--min" in sys.argv else 8
    a, b = walk(OURS), walk(UP)
    only_ours, only_up = sorted(a - b), sorted(b - a)
    print("我们 %d 个 js，上游 %d 个 js；仅我们 %d，仅上游 %d" % (len(a), len(b), len(only_ours), len(only_up)))

    rows = []
    for rel in sorted(a & b):
        so, mo, to = scan(os.path.join(OURS, rel.replace("/", os.sep)))
        su, mu, tu = scan(os.path.join(UP, rel.replace("/", os.sep)))
        ds, dm = so - su, mo - mu
        if abs(ds) >= mn or abs(dm) >= mn:
            rows.append((rel, so, su, ds, mo, mu, dm))
    rows.sort(key=lambda r: -(abs(r[3]) + abs(r[6])))
    print("超阈值文件 %d 个" % len(rows))

    head = ["# 全量上游结构漂移审计（A 步）", "",
            "- 我们：%d 个 js；上游：%d 个 js" % (len(a), len(b)),
            "- 仅我们有：**%d** 个；仅上游有：**%d** 个" % (len(only_ours), len(only_up)),
            "- 阈值：字面量条数差或宏数差 ≥ %d" % mn, "",
            "## 一、差异最大的文件", "",
            "| 文件 | 我们字面量 | 上游字面量 | 差 | 我们宏 | 上游宏 | 宏差 |",
            "|---|---|---|---|---|---|---|"]
    for rel, so, su, ds, mo, mu, dm in rows[:80]:
        head.append("| `%s` | %d | %d | %+d | %d | %d | %+d |" % (rel, so, su, ds, mo, mu, dm))
    head += ["", "## 二、仅我们有的文件", ""]
    head += ["- `%s`" % f for f in only_ours] or ["（无）"]
    head += ["", "## 三、仅上游有的文件", ""]
    head += ["- `%s`" % f for f in only_up] or ["（无）"]
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
