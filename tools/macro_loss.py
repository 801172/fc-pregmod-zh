# -*- coding: utf-8 -*-
r"""宏缺失量化：按「同文件字面量顺序」对齐上游，统计我们丢掉的 `$` 宏。

只做只读量化，不改文件。
统计项：
  * 顺序对齐的条数（字面量总数相等才对齐）
  * 上游有宏、我们没有 → 缺失处
  * 其中「上游宏出现在字面量开头」的（可安全前置还原）
输出 tools\macro_loss.md
用法：python tools\macro_loss.py [--top 20]
"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
OUT = os.path.join(WC, "tools", "macro_loss.md")

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')
MAC = re.compile(r"\$[A-Za-z][A-Za-z0-9]*")
HAN = re.compile(r"[\u4e00-\u9fff]")


def lits(p):
    return LIT.findall(io.open(p, encoding="utf-8", errors="ignore").read())


def leading_macros(s):
    m = re.match(r"^((?:\$[A-Za-z][A-Za-z0-9]*[ ,]*)+)", s)
    return m.group(1) if m else ""


def main():
    top = int(sys.argv[sys.argv.index("--top") + 1]) if "--top" in sys.argv else 20
    rows, total_pairs, total_missing, total_safe = [], 0, 0, 0
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
            if not os.path.exists(up_p):
                continue
            l_o, l_u = lits(p), lits(up_p)
            if len(l_o) != len(l_u) or not l_o:
                continue
            pairs = missing = safe = 0
            for a, b in zip(l_o, l_u):
                mu = set(MAC.findall(b))
                mo = set(MAC.findall(a))
                if not mu - mo:
                    continue
                pairs += 1
                missing += len(mu - mo)
                if leading_macros(b) and not leading_macros(a):
                    safe += 1
            if pairs:
                rows.append((rel, pairs, missing, safe))
                total_pairs += pairs
                total_missing += missing
                total_safe += safe
    rows.sort(key=lambda r: -r[1])
    print("顺序可对齐且有缺宏的文件 %d 个；缺宏字面量 %d 处，缺宏总数 %d，其中开头可安全前置 %d"
          % (len(rows), total_pairs, total_missing, total_safe))
    for rel, pairs, missing, safe in rows[:top]:
        print("   %-46s 缺 %4d 处（安全前置 %4d）" % (rel.split("/")[-1], pairs, safe))
    head = ["# 宏缺失量化（按字面量顺序对齐上游）", "",
            "- 可对齐并缺宏的文件：**%d**" % len(rows),
            "- 缺宏字面量：**%d** 处（宏总数 %d），其中开头可安全前置 **%d**" % (total_pairs, total_missing, total_safe),
            "", "| 文件 | 缺宏条数 | 其中开头可前置 |", "|---|---|---|"]
    for rel, pairs, missing, safe in rows:
        head.append("| `%s` | %d | %d |" % (rel, pairs, safe))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
