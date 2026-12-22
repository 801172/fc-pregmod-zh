# -*- coding: utf-8 -*-
r"""门禁分诊：把 gate_report 的每条 RED 判成「门禁误报 / 真错 / 未知」。

判据不是关键字，而是**该字段在运行时的赋值证据**：
  取报错行的「宿主表达式」（switch (EXPR) / X.field === "…" / X.field.includes("…")），
  再从全树统计该 field 的赋值字面量是中文多还是英文多：
    赋值以中文为主 → 比较用中文是对的 → 门禁误报（白名单）
    赋值以英文为主 → 比较用中文是死分支 → 真错
    无赋值证据      → 未知（人工看）

输出：tools\gate_triage.json（含三类全量） + 终端汇总

用法：python tools\gate_triage.py
"""
import io
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
REPORT = r"C:\FreeCities\fc-pregmod-zh\tools\gate_report.txt"
OUT = os.path.join(WC, "tools", "gate_triage.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
ROW = re.compile(r"^\| *(.+?) *\| *(.+?) *\| *(\d+) *\| *`(.+?)` *\|$")
FIELD_IN_CMP = re.compile(r'(?:^|[^\w$])([\w$\[\]]+)\.([\w$]+)\s*(?:===|!==|==|!=|\.includes|\.startsWith|\.endsWith)')
SWITCH = re.compile(r'switch\s*\(\s*([^)]*)\)')


def build_assign_stats():
    """全树按「字段名」统计赋值字面量：中文 / 英文。"""
    stats = defaultdict(Counter)
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
                field, lit = m.group(1), m.group(2)
                stats[field]["CN" if HAN.search(lit) else "EN"] += 1
            # 对象字面量 key: {"中文": ...} 归到 key 统计
            for m in re.finditer(r'"((?:[^"\\]|\\.)*)"\s*:\s*[\[{"\']', t):
                if HAN.search(m.group(1)):
                    stats["__objkey__"]["CN"] += 1
                else:
                    stats["__objkey__"]["EN"] += 1
    return {k: dict(v) for k, v in stats.items()}


def owner_of(line_text, snippet):
    """从源码行里找出这段中文字面量挂在哪：返回 (field, expr)。"""
    m = SWITCH.search(line_text)
    if m:
        expr = m.group(1).strip()
        fm = re.search(r'\.([\w$]+)\s*$', expr) or re.search(r'\.([\w$]+)', expr)
        return (fm.group(1) if fm else expr, "switch(" + expr + ")")
    for m2 in FIELD_IN_CMP.finditer(line_text):
        tail = line_text[m2.end():]
        if snippet[:12] in tail or snippet[:12] in line_text:
            return (m2.group(2), "%s.%s" % (m2.group(1), m2.group(2)))
    m3 = FIELD_IN_CMP.search(line_text)
    if m3:
        return (m3.group(2), "%s.%s" % (m3.group(1), m3.group(2)))
    return (None, "?")


def main():
    stats = build_assign_stats()
    rows = []
    if not os.path.exists(REPORT):
        print("找不到门禁报告：", REPORT)
        return
    for l in io.open(REPORT, encoding="utf-8", errors="replace"):
        m = ROW.match(l.rstrip("\n"))
        if not m:
            continue
        label, rel, ln, snippet = m.group(1).strip(), m.group(2).strip(), int(m.group(3)), m.group(4)
        p = os.path.join(SRC, rel)
        field, expr = None, "?"
        if os.path.exists(p):
            lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
            if 0 < ln <= len(lines):
                field, expr = owner_of(lines[ln - 1], snippet)
        if label == "对象 key":
            s = stats.get("__objkey__", {})
            verdict = "未知-对象key"
        elif field and field in stats:
            s = stats[field]
            cn, en = s.get("CN", 0), s.get("EN", 0)
            if cn > en:
                verdict = "门禁误报-存中文"
            elif en > cn:
                verdict = "真错-存英文"
            else:
                verdict = "未知-持平"
        else:
            verdict = "未知-无赋值证据"
        rows.append({"label": label, "file": rel, "line": ln, "snippet": snippet,
                     "field": field, "expr": expr, "verdict": verdict})

    buckets = defaultdict(list)
    for r in rows:
        buckets[r["verdict"]].append(r)
    print("门禁条目 %d" % len(rows))
    for k in sorted(buckets, key=lambda x: -len(buckets[x])):
        print("  %-18s %d" % (k, len(buckets[k])))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"total": len(rows), "counts": {k: len(v) for k, v in buckets.items()},
         "buckets": {k: v for k, v in buckets.items()}}, ensure_ascii=False, indent=1))

    real = buckets.get("真错-存英文", [])
    if real:
        print("\n真错样本（存英文却拿中文比）：")
        for r in real[:12]:
            print("  %-26s %-5d %-16s %s" % (r["file"].split("/")[-1], r["line"], r["expr"][:16], r["snippet"][:56]))
    print("\n分诊结果写入", OUT)


if __name__ == "__main__":
    main()
