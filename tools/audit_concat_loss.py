# -*- coding: utf-8 -*-
r"""拼接丢失审计：字面量条数不同、但行数相同的文件，查「表达式插值是否被并进字符串」。

对每个 js：统计四种记号，
    PLUS   `+` 运算符（字符串拼接）
    VAR    `变量.属性` 形式（slave.slaveName / V.cash …）
    DOLLA  `$宏`
    LIT    字符串字面量
与上游同文件对比，输出差异表（只读）。
用法：python tools\audit_concat_loss.py
"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
OUT = os.path.join(WC, "tools", "concat_loss.md")

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')
VARV = re.compile(r"\b[\w$]+(?:\.\w+)+")
DOLLA = re.compile(r"\$[A-Za-z][A-Za-z0-9]*")


def count(t):
    return (t.count("+"), len(VARV.findall(t)), len(DOLLA.findall(t)), len(LIT.findall(t)))


def main():
    rows = []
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
            a = count(io.open(p, encoding="utf-8", errors="ignore").read())
            b = count(io.open(up_p, encoding="utf-8", errors="ignore").read())
            d = tuple(x - y for x, y in zip(a, b))
            if abs(d[0]) >= 15 or abs(d[1]) >= 20:
                rows.append((rel, a, b, d))
    rows.sort(key=lambda r: -(abs(r[3][0]) + abs(r[3][1])))
    print("拼接/变量差异显著的文件 %d 个" % len(rows))
    for rel, a, b, d in rows[:16]:
        print("   %-40s PLUS %+d  VAR %+d  DOLLA %+d  LIT %+d"
              % (rel.split("/")[-1], d[0], d[1], d[2], d[3]))
    head = ["# 拼接丢失审计", "",
            "| 文件 | `+` 差 | 变量引用差 | `$宏` 差 | 字面量差 |", "|---|---|---|---|---|"]
    for rel, a, b, d in rows:
        head.append("| `%s` | %+d | %+d | %+d | %+d |" % (rel, d[0], d[1], d[2], d[3]))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
