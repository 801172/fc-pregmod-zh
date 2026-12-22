# -*- coding: utf-8 -*-
r"""给「比较 ===」的每条中文比较找「运行值证据」：该中文串是否真的会被赋给 origin。

对 tools\cmp_triage.json 的每一行：
  1. 取出中文字面量 L
  2. 全树搜 `origin = "L"` 形式的赋值（含 s.origin / slave.origin / inspectee.origin 等）
  3. 有赋值 → 「已被赋值点证实」；无 → 「可疑：无赋值来源」

用法：python tools\verify_cmp_origin.py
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
ASSIGN = re.compile(r'\.origin\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')


def main():
    d = json.load(io.open(CMP, encoding="utf-8"))
    rows = [r for b in d["buckets"].values() for r in b]
    assigned = {}
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in ASSIGN.finditer(t):
                assigned[m.group(1)] = assigned.get(m.group(1), 0) + 1

    ok = gap = 0
    print("比较 === 条目 %d" % len(rows))
    print("%-28s %-5s %-8s %s" % ("文件", "行", "证据", "中文字面量"))
    for r in rows:
        lit = None
        for m in LIT.finditer(r["snippet"]):
            if HAN.search(m.group(1)):
                lit = m.group(1)
                break
        if not lit:
            print("%-28s %-5d %-8s %s" % (r["file"].split("/")[-1], r["line"], "无字面量", r["snippet"][:40]))
            continue
        cnt = assigned.get(lit, 0)
        if cnt:
            ok += 1
            print("%-28s %-5d %-8s %s" % (r["file"].split("/")[-1], r["line"], "有赋值×%d" % cnt, lit[:52]))
        else:
            gap += 1
            print("%-28s %-5d %-8s %s" % (r["file"].split("/")[-1], r["line"], "无赋值!", lit[:52]))
    print("\n已被赋值点证实 %d 条，无赋值来源 %d 条" % (ok, gap))


if __name__ == "__main__":
    main()
