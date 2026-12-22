# -*- coding: utf-8 -*-
r"""对「无赋值来源」的 origin 比较逐条定论：用特征片段在全树找回它真正的来源。

做法：取中文字面量中间的 8–12 字特征片段（跳过 $ 宏），全树搜索，
      打印命中处的行上下文，并判定该命中是否属于 `origin = …` 赋值。

用法：python tools\judge_cmp_gap.py
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
CMP = os.path.join(WC, "tools", "cmp_triage.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
LIT = re.compile(r'===?\s*"((?:[^"\\]|\\.)*)"')
ASSIGN = re.compile(r'\.origin\s*=(?!=)(?!>)')
MACRO = re.compile(r"\$[A-Za-z]+")


def frag(lit):
    """从字面量里挑一段 ≥6 字的中文特征片段。"""
    parts = [p for p in re.split(r"[\$，。、；：！？\"'`\s]+", lit) if len(p) >= 6 and HAN.search(p)]
    if not parts:
        return None
    best = max(parts, key=len)
    return best[:12]


def main():
    d = json.load(io.open(CMP, encoding="utf-8"))
    rows = [r for b in d["buckets"].values() for r in b]
    # 先建立全树行索引
    index = {}
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            for i, line in enumerate(io.open(p, encoding="utf-8", errors="ignore").read().split("\n"), 1):
                index.setdefault(rel, []).append((i, line))

    ok = suspicious = 0
    for r in rows:
        lit = None
        for m in LIT.finditer(r["snippet"]):
            if HAN.search(m.group(1)):
                lit = m.group(1)
                break
        if not lit:
            continue
        f8 = frag(lit)
        if not f8:
            continue
        hits = []
        for rel, lines in index.items():
            for i, line in lines:
                if f8 in line:
                    hits.append((rel, i, line.strip()))
        # 排除比较点本身
        hits = [h for h in hits if not (h[0] == r["file"] and h[1] == r["line"])]
        assign_hits = [h for h in hits if ASSIGN.search(h[2])]
        if assign_hits:
            ok += 1
            h = assign_hits[0]
            print("✅ %-26s %-5d 片段「%s」→ %s:%d 有 origin 赋值"
                  % (r["file"].split("/")[-1], r["line"], f8, h[0].split("/")[-1], h[1]))
        elif hits:
            suspicious += 1
            h = hits[0]
            print("❓ %-26s %-5d 片段「%s」→ 仅出现在 %s:%d（无 origin 赋值）：%s"
                  % (r["file"].split("/")[-1], r["line"], f8, h[0].split("/")[-1], h[1],
                     h[2][:60]))
        else:
            suspicious += 1
            print("❌ %-26s %-5d 片段「%s」→ 全树找不到来源（该 case 可能是死值）"
                  % (r["file"].split("/")[-1], r["line"], f8))
    print("\n找回来源 %d 条，仍可疑 %d 条" % (ok, suspicious))


if __name__ == "__main__":
    main()
