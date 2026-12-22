# -*- coding: utf-8 -*-
r"""switch case 专项分诊：给每条 `case "中文"` 找到它所属的 switch 表达式，
再用该字段的赋值证据判「门禁误报 / 真错 / 未知」。

为什么单独写：gate_triage 是逐行判宿主，而 case 行离 switch 有若干行，宿主取不到。

用法：python tools\triage_switch.py
输出：工具终端汇总 + tools\switch_triage.json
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
TRI = os.path.join(WC, "tools", "gate_triage.json")
OUT = os.path.join(WC, "tools", "switch_triage.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
SW = re.compile(r"switch\s*\(\s*([^)]*)\)\s*\{")
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"\s*:')


def field_of(expr):
    e = expr.strip()
    m = re.search(r"\.([\w$]+)\s*$", e) or re.search(r"\.([\w$]+)", e)
    return m.group(1) if m else None


def build_stats():
    stats = defaultdict(Counter)
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
                stats[m.group(1)]["CN" if HAN.search(m.group(2)) else "EN"] += 1
    return stats


def switch_blocks(text):
    """返回 [(start_line, end_line, expr, [(case_line, case_lit, cn_flag)])]。"""
    out = []
    for m in SW.finditer(text):
        brace = text.index("{", m.end() - 1)
        depth = 1
        i = brace + 1
        while i < len(text) and depth:
            if text[i] == "{":
                depth += 1
            elif text[i] == "}":
                depth -= 1
            i += 1
        body = text[brace + 1:i - 1]
        base = text.count("\n", 0, brace + 1)
        cases = []
        depth2 = 0
        for cm in CASE.finditer(body):
            seg = body[:cm.start()]
            depth2 = seg.count("{") - seg.count("}")
            if depth2 != 0:
                continue
            ln = base + body.count("\n", 0, cm.start()) + 1
            cases.append((ln, cm.group(1), bool(HAN.search(cm.group(1)))))
        out.append((base + 1, text.count("\n", 0, i) + 1, m.group(1).strip(), cases))
    return out


def main():
    tri = json.load(io.open(TRI, encoding="utf-8"))
    items = [r for r in tri["buckets"].get("未知-无赋值证据", []) if r["label"] == "switch case"]
    items += [r for b in tri["buckets"].values() for r in b if r["label"] == "switch case"]
    seen = set()
    uniq = []
    for r in items:
        k = (r["file"], r["line"], r["snippet"])
        if k in seen:
            continue
        seen.add(k)
        uniq.append(r)
    print("switch case 条目 %d（去重后）" % len(uniq))

    stats = build_stats()
    blocks_cache = {}
    rows = []
    for r in uniq:
        rel = r["file"]
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        if rel not in blocks_cache:
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            blocks_cache[rel] = switch_blocks(t)
        expr, fld, block = None, None, None
        for b in blocks_cache[rel]:
            if b[0] <= r["line"] <= b[1]:
                expr, block = b[2], b
                fld = field_of(b[2])
                break
        if expr is None:
            verdict = "未知-找不到switch"
        elif fld and fld in stats:
            cn, en = stats[fld].get("CN", 0), stats[fld].get("EN", 0)
            verdict = "门禁误报-存中文" if cn > en else ("真错-存英文" if en > cn else "未知-持平")
        else:
            verdict = "未知-无赋值证据"
        rows.append({"file": rel, "line": r["line"], "snippet": r["snippet"],
                     "switch_expr": expr, "field": fld, "verdict": verdict,
                     "cases_cn": sum(1 for c in (block[3] if block else []) if c[2]),
                     "cases_total": len(block[3]) if block else 0})

    buckets = defaultdict(list)
    for r in rows:
        buckets[r["verdict"]].append(r)
    print("分诊：")
    for k in sorted(buckets, key=lambda x: -len(buckets[x])):
        print("  %-18s %d 处 / %d 个 switch 块"
              % (k, len(buckets[k]), len({(r["file"], r["switch_expr"]) for r in buckets[k]})))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"counts": {k: len(v) for k, v in buckets.items()}, "buckets": dict(buckets)},
        ensure_ascii=False, indent=1))
    real = buckets.get("真错-存英文", [])
    if real:
        print("\n真错 switch 块（字段存英文、case 却是中文）：")
        for r in real[:10]:
            print("  %-30s %-5d %-28s 中文case %d/%d"
                  % (r["file"].split("/")[-1], r["line"], (r["switch_expr"] or "")[:28],
                     r["cases_cn"], r["cases_total"]))


if __name__ == "__main__":
    main()
