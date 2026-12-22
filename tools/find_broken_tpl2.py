# -*- coding: utf-8 -*-
r"""用小型词法器扫描 JS 字面量，找出被译坏的模板串（阶段二 7、8 步清单）。

不用正则跨行匹配（会把代码段落当成字面量，噪音极大）；改为逐字符状态机：
  "..."  '...'  `...`（后者允许 ${} 嵌套）——与 keypos 的做法一致。

检测：A `$` + 中文（宏标识符被译）、B `${...}` 内出现中文（插值被译坏）、C 残留 ⟦n⟧。

用法：python tools\find_broken_tpl2.py
输出：tools\broken_tpl.json
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "broken_tpl.json")

CJK = re.compile(r"[\u4e00-\u9fff]")
PAT_A = re.compile(r"\$[\u4e00-\u9fff]")
PAT_B = re.compile(r"\$\{[^}]{0,120}[\u4e00-\u9fff][^}]{0,120}\}")
PAT_C = re.compile(r"\u27e6\d+\u27e7")


def literals(text):
    """yield (start, quote, raw) for every JS string literal; skips line/block comments."""
    i, n = 0, len(text)
    while i < n:
        ch = text[i]
        if ch == "/" and i + 1 < n and text[i + 1] == "/":
            j = text.find("\n", i)
            i = n if j < 0 else j
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            j = text.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if ch in "\"'`":
            q = ch
            j = i + 1
            while j < n:
                c = text[j]
                if c == "\\":
                    j += 2
                    continue
                if c == q:
                    break
                if q == "`" and c == "$" and j + 1 < n and text[j + 1] == "{":
                    depth = 1
                    j += 2
                    while j < n and depth:
                        if text[j] == "{":
                            depth += 1
                        elif text[j] == "}":
                            depth -= 1
                        elif text[j] in "\"'`":
                            qq = text[j]
                            j += 1
                            while j < n:
                                if text[j] == "\\":
                                    j += 2
                                    continue
                                if text[j] == qq:
                                    break
                                j += 1
                        j += 1
                    continue
                j += 1
            yield (i, q, text[i + 1:j])
            i = j + 1
            continue
        i += 1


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
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for start, q, raw in literals(t):
                if not CJK.search(raw):
                    continue
                kind = []
                if PAT_A.search(raw):
                    kind.append("A_宏被译")
                if PAT_B.search(raw):
                    kind.append("B_插值被译")
                if PAT_C.search(raw):
                    kind.append("C_残留占位符")
                if not kind:
                    continue
                rows.append({"file": rel, "line": t.count("\n", 0, start) + 1,
                             "quote": q, "kind": kind, "literal": raw[:400]})
    kinds = {}
    for r in rows:
        for k in r["kind"]:
            kinds[k] = kinds.get(k, 0) + 1
    print("被译坏的字面量 %d 处 / %d 文件" % (len(rows), len({r["file"] for r in rows})))
    for k, v in sorted(kinds.items()):
        print("  %-10s %d" % (k, v))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"counts": kinds, "rows": rows}, ensure_ascii=False, indent=1))
    for r in rows[:14]:
        print("  %-32s %5d %-14s %s" % (r["file"].split("/")[-1], r["line"], ",".join(r["kind"]),
                                         r["literal"].replace("\n", " ")[:64]))
    print("写入", OUT)


if __name__ == "__main__":
    main()
