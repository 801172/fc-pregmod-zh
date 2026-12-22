# -*- coding: utf-8 -*-
r"""生成「36 条 === 比较」的逐条定论表（tools\cmp_verdicts.md）。

每条给三项证据：
  1. 宿主表达式与值域（origin → 存中文）
  2. 该中文是否真的会被赋给 origin（直接赋值 / 迁移器 slavetext / 无来源）
  3. 结论：正确（门禁误报） / 依赖迁移（迁移后正确） / 死值（无来源）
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
CMP = os.path.join(WC, "tools", "cmp_triage.json")
OUT = os.path.join(WC, "tools", "cmp_verdicts.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
LIT = re.compile(r'===?\s*"((?:[^"\\]|\\.)*)"')
ASSIGN = re.compile(r'\.origin\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')
MIG = re.compile(r'slavetext\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')


def frag(lit):
    parts = [p for p in re.split(r"[\$，。、；：！？\"'`\s]+", lit) if len(p) >= 6 and HAN.search(p)]
    return max(parts, key=len)[:12] if parts else None


def main():
    d = json.load(io.open(CMP, encoding="utf-8"))
    rows = [r for b in d["buckets"].values() for r in b]

    assigns, migs, lines = {}, {}, {}
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for m in ASSIGN.finditer(t):
                assigns[m.group(1)] = rel
            for m in MIG.finditer(t):
                migs[m.group(1)] = rel
            lines[rel] = t.split("\n")

    out = ["# 「比较 ===」36 条逐条定论", "",
           "值域证据：`origin` 全树 478 处中文赋值 / 5 处英文 → **运行时存中文，比较用中文是正确的**。", "",
           "| # | 文件:行 | 宿主 | 中文字面量 | 来源证据 | 定论 |", "|---|---|---|---|---|---|"]
    counts = Counter()
    for i, r in enumerate(rows, 1):
        lit = None
        for m in LIT.finditer(r["snippet"]):
            if HAN.search(m.group(1)):
                lit = m.group(1)
                break
        if not lit:
            continue
        if lit in assigns:
            src = "直接赋值：`%s`" % assigns[lit].split("/")[-1]
            verdict = "✅ 正确（门禁误报）"
            counts["直接赋值证实"] += 1
        elif lit in migs:
            src = "迁移器文本：`%s` 的 slavetext" % migs[lit].split("/")[-1]
            verdict = "✅ 正确（性别迁移后的统一文本，迁移后即命中）"
            counts["迁移器来源"] += 1
        else:
            f8 = frag(lit)
            found = None
            for rel, ls in lines.items():
                for j, l in enumerate(ls, 1):
                    if f8 and f8 in l and not (rel == r["file"] and j == r["line"]):
                        found = (rel, j, l.strip()[:70])
                        break
                if found:
                    break
            if found:
                src = "间接来源：`%s:%d`" % (found[0].split("/")[-1], found[1])
                verdict = "⚠️ 需人工确认"
                counts["需人工确认"] += 1
            else:
                src = "全树无来源"
                verdict = "❌ 死值（该 origin 从不产生，分支永不命中）"
                counts["死值"] += 1
        lit_s = lit.replace("|", "\\|")[:56]
        out.append("| %d | `%s:%d` | `%s` | %s | %s | %s |"
                   % (i, r["file"].split("/")[-1], r["line"], r["host"][:26], lit_s, src, verdict))
    out += ["", "## 汇总", ""]
    for k, v in counts.items():
        out.append("- %s：**%d** 条" % (k, v))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
    print("条目 %d" % len(rows))
    for k, v in counts.items():
        print("  %-12s %d" % (k, v))
    print("写入", OUT)


if __name__ == "__main__":
    main()
