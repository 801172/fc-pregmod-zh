# -*- coding: utf-8 -*-
r"""逐条定论门禁里的「比较 ===」条目（36 条）。

对每一条给出：
  * 宿主表达式（`X.field === "…"` / 局部变量 === / 数组.includes）
  * 该宿主的赋值证据（全树 `.field = "…"` 中文/英文计数；局部变量则在同文件里统计）
  * 定论：门禁误报（该中文正确）/ 真错（该英文）/ 未知

输出 tools\cmp_triage.json + 终端表格。
用法：python tools\triage_cmp.py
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
OUT = os.path.join(WC, "tools", "cmp_triage.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
# 形式一：X.field === "…" / X.field !== "…" 等
CMP_FIELD = re.compile(r'([\w$][\w$.\[\]]*)\.([\w$]+)\s*(===|!==|==|!=)\s*"')
# 形式二：局部变量 === "…"
CMP_LOCAL = re.compile(r'([\w$]+)\s*(===|!==|==|!=)\s*"' + r'((?:[^"\\]|\\.)*' + r'[\u4e00-\u9fff]' + r'(?:[^"\\]|\\.)*)"')
# 形式三：数组/字符串.includes("…")
CMP_ARRAY = re.compile(r'\]\.includes\(\s*"' + r'((?:[^"\\]|\\.)*[\u4e00-\u9fff](?:[^"\\]|\\.)*)"')


def global_stats():
    st = defaultdict(Counter)
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
                st[m.group(1)]["CN" if HAN.search(m.group(2)) else "EN"] += 1
    return st


def local_stats(path):
    """同文件内某局部变量的赋值中文/英文计数。"""
    t = io.open(path, encoding="utf-8", errors="ignore").read()
    st = defaultdict(Counter)
    for m in re.finditer(r'(?<![\w$.])([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
        st[m.group(1)]["CN" if HAN.search(m.group(2)) else "EN"] += 1
    return st


def main():
    tri = json.load(io.open(TRI, encoding="utf-8"))
    items = [r for b in tri["buckets"].values() for r in b if r["label"] == "比较 ==="]
    seen, uniq = set(), []
    for r in items:
        k = (r["file"], r["line"], r["snippet"])
        if k not in seen:
            seen.add(k)
            uniq.append(r)
    gs = global_stats()
    loc_cache = {}
    rows = []
    for r in uniq:
        p = os.path.join(SRC, r["file"])
        if not os.path.exists(p):
            continue
        if r["file"] not in loc_cache:
            loc_cache[r["file"]] = local_stats(p)
        lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
        line = lines[r["line"] - 1] if 0 < r["line"] <= len(lines) else ""
        host, verdict, evidence = "?", "未知", ""
        m = CMP_FIELD.search(line)
        if m:
            host = "%s.%s" % (m.group(1), m.group(2))
            fld = m.group(2)
            s = gs.get(fld, {})
            cn, en = s.get("CN", 0), s.get("EN", 0)
            evidence = "全树 %-12s 赋值 CN=%d EN=%d" % (fld, cn, en)
            if cn > en:
                verdict = "门禁误报-存中文"
            elif en > cn:
                verdict = "真错-存英文"
            else:
                verdict = "未知-无赋值证据"
        else:
            m2 = CMP_LOCAL.search(line)
            if m2:
                var = m2.group(1)
                host = "%s (局部/裸变量)" % var
                s = loc_cache[r["file"]].get(var, {})
                cn, en = s.get("CN", 0), s.get("EN", 0)
                evidence = "同文件 %s 赋值 CN=%d EN=%d" % (var, cn, en)
                if cn > en:
                    verdict = "门禁误报-存中文"
                elif en > cn:
                    verdict = "真错-存英文"
                else:
                    verdict = "未知-无赋值证据"
            else:
                m3 = CMP_ARRAY.search(line)
                if m3:
                    host = "数组.includes"
                    evidence = "数组字面量枚举（需看数组成员语言）"
                    verdict = "未知-数组includes"
        rows.append({"file": r["file"], "line": r["line"], "snippet": r["snippet"][:80],
                     "host": host, "verdict": verdict, "evidence": evidence})

    buckets = defaultdict(list)
    for x in rows:
        buckets[x["verdict"]].append(x)
    print("「比较 ===」条目 %d" % len(rows))
    for k in sorted(buckets, key=lambda x: -len(buckets[x])):
        print("  %-16s %d" % (k, len(buckets[k])))
    print()
    for x in rows:
        print("%-30s %-5d %-34s %-16s %s"
              % (x["file"].split("/")[-1], x["line"], x["host"][:34], x["verdict"][:16], x["snippet"][:44]))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"counts": {k: len(v) for k, v in buckets.items()}, "buckets": dict(buckets)},
        ensure_ascii=False, indent=1))
    print("\n写入", OUT)


if __name__ == "__main__":
    main()
