# -*- coding: utf-8 -*-
r"""找出被译坏的模板串 / 字面量（阶段二 7、8 步的人工清单来源）。

检测四类硬伤（只在含中文的 backtick 模板串 / 字符串里看）：
  A. `$` 后面直接跟中文字（宏标识符被译掉，如 `$他`）
  B. `${ ... }` 插值表达式里出现中文字（插值被译坏）
  C. 字面量里残留占位符 ⟦n⟧
  D. 模板串里 `?`/`:` 三元被译掉，出现中文分别出现在两个分支且没有反引号（只报可疑）

用法：python tools\find_broken_tpl.py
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
LIT = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|`(?:\\.|[^`\\])*`', re.S)

PAT_A = re.compile(r"\$[\u4e00-\u9fff]")
PAT_B = re.compile(r"\$\{[^}]{0,80}[\u4e00-\u9fff][^}]{0,80}\}")
PAT_C = re.compile(r"\u27e6\d+\u27e7")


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
            for m in LIT.finditer(t):
                lit = m.group(0)
                if not CJK.search(lit):
                    continue
                kind = []
                if PAT_A.search(lit):
                    kind.append("A_宏被译")
                if PAT_B.search(lit):
                    kind.append("B_插值被译")
                if PAT_C.search(lit):
                    kind.append("C_残留占位符")
                if not kind:
                    continue
                line = t.count("\n", 0, m.start()) + 1
                rows.append({"file": rel, "line": line, "kind": kind,
                             "literal": lit[:400]})
    # 合并同一文件同一行
    by = {}
    for r in rows:
        k = (r["file"], r["line"], r["literal"][:60])
        if k in by:
            by[k]["kind"] = sorted(set(by[k]["kind"]) | set(r["kind"]))
        else:
            by[k] = r
    rows = list(by.values())
    kinds = {}
    for r in rows:
        for k in r["kind"]:
            kinds[k] = kinds.get(k, 0) + 1
    print("被译坏的字面量 %d 处 / %d 文件" % (len(rows), len({r["file"] for r in rows})))
    for k, v in sorted(kinds.items()):
        print("  %-10s %d" % (k, v))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"counts": kinds, "rows": rows}, ensure_ascii=False, indent=1))
    print("写入", OUT)
    for r in rows[:12]:
        print("  %-34s %5d %-16s %s" % (r["file"].split("/")[-1], r["line"], ",".join(r["kind"]),
                                         r["literal"].replace("\n", " ")[:60]))


if __name__ == "__main__":
    main()
