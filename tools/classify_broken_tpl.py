# -*- coding: utf-8 -*-
r"""细化被译坏的模板串分类：只有「中文出现在插值代码里」才算 B 类真错。

B 窄化：把 ${...} 内部所有引号字符串剥掉后，若仍出现中文 → 真坏（变量名/运算符被译）。
A 归类：`$` + 中文，按文件族统计（art prompt 里应为 `$color` 占位）。
C：残留 ⟦n⟧ —— 一律真坏（占位符没展开）。

用法：python tools\classify_broken_tpl.py
输出：tools\broken_tpl_classified.json
"""
import io
import json
import os
import re
import sys
from collections import Counter

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
IN = os.path.join(WC, "tools", "broken_tpl.json")
OUT = os.path.join(WC, "tools", "broken_tpl_classified.json")

CJK = re.compile(r"[\u4e00-\u9fff]")
PAT_A = re.compile(r"\$[\u4e00-\u9fff]")
PAT_C = re.compile(r"\u27e6\d+\u27e7")
INTERP = re.compile(r"\$\{")
QUOTED = re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|`(?:\\.|[^`\\])*`', re.S)


def strip_quotes(expr):
    return QUOTED.sub("", expr)


def interp_bodies(raw):
    """取出模板串里所有 ${...} 的内层文本（顶层）。"""
    out = []
    for m in INTERP.finditer(raw):
        i = m.end()
        depth = 1
        start = i
        while i < len(raw) and depth:
            c = raw[i]
            if c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
            elif c == "\\":
                i += 2
                continue
            i += 1
        out.append(raw[start:i - 1])
    return out


def main():
    d = json.load(io.open(IN, encoding="utf-8"))
    rows = d["rows"]
    fam = Counter()
    real = {"A": [], "B": [], "C": []}
    for r in rows:
        lit = r["literal"]
        isart = "/art/" in r["file"] or r["file"].startswith("js/")
        if PAT_A.search(lit):
            real["A"].append(r)
            fam[("A", "art" if isart else "game")] += 1
        b_hit = any(CJK.search(strip_quotes(b)) for b in interp_bodies(lit))
        if b_hit:
            real["B"].append(r)
        if PAT_C.search(lit):
            real["C"].append(r)
    # B 类里去掉已经是 A 的
    print("真坏统计（剥掉插值内字符串后仍见中文才算插值坏）：")
    for k in "ABC":
        print("  %s 类：%d 处 / %d 文件" % (k, len(real[k]), len({r['file'] for r in real[k]})))
    print("A 类按文件族：")
    for k, v in fam.most_common():
        print("   %s %-5s %d" % (k[0], k[1], v))
    print("\nA 样本（按文件）：")
    seen = Counter()
    for r in real["A"]:
        f = r["file"].split("/")[-1]
        if seen[f] >= 2:
            continue
        seen[f] += 1
        m = PAT_A.search(r["literal"])
        ctx = r["literal"][max(0, m.start() - 18):m.start() + 18].replace("\n", " ")
        print("  %-34s %5d  …%s…" % (f, r["line"], ctx))
    print("\nC 样本：")
    for r in real["C"][:8]:
        print("  %-34s %5d  %s" % (r["file"].split("/")[-1], r["line"], r["literal"].replace("\n", " ")[:70]))
    print("\nB 样本（真·插值代码含中文）：")
    for r in real["B"][:8]:
        print("  %-34s %5d  %s" % (r["file"].split("/")[-1], r["line"], r["literal"].replace("\n", " ")[:80]))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {k: [{"file": r["file"], "line": r["line"], "literal": r["literal"]} for r in v]
         for k, v in real.items()}, ensure_ascii=False, indent=1))
    print("\n写入", OUT)


if __name__ == "__main__":
    main()
