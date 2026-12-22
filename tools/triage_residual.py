# -*- coding: utf-8 -*-
r"""给门禁里「未知-无赋值证据」的剩余条目逐条定论（阶段一第 3 步）。

分类依据（机械、可复核）：
  case "…"          → 找回所属 switch 表达式，看该 expression 的字段值域
  中文 "…":          → 对象 key（值域表 → 已属「对象 key」类）
  含 === / includes → 比较点，看宿主字段值域（同 triage_cmp）
  其余             → 标记「需人工」

输出：tools\residual_verdicts.md（每条一行，含定论与证据）
用法：python tools\triage_residual.py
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
OUT = os.path.join(WC, "tools", "residual_verdicts.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SW = re.compile(r"switch\s*\(\s*([^)]*)\)")
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"')
KEYK = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:')
FIELDCMP = re.compile(r'([\w$][\w$.\[\]]*)\.([\w$]+)\s*(===|!==|==|!=)\s*"')


def stats_all():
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


def field_of(expr):
    e = expr.strip()
    m = re.search(r"\.([\w$]+)\s*$", e) or re.search(r"\.([\w$]+)", e)
    return m.group(1) if m else e if re.match(r"^[\w$]+$", e) else None


def local_stats(p):
    """同文件内局部/裸变量的字符串赋值语言统计。"""
    if not os.path.exists(p):
        return {}
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    st = defaultdict(Counter)
    for m in re.finditer(r'(?<![\w$.])([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
        st[m.group(1)]["CN" if HAN.search(m.group(2)) else "EN"] += 1
    return st


def main():
    tri = json.load(io.open(TRI, encoding="utf-8"))
    rows = tri["buckets"].get("未知-无赋值证据", [])
    st = stats_all()
    out = ["# 门禁「无赋值证据」条目逐条定论", "",
           "共 %d 条。判据：case 行回溯 switch 表达式；对象 key 归值域表；比较点看宿主字段赋值语言。" % len(rows), "",
           "| # | 文件:行 | 片段 | 类型 | 宿主 | 定论 |", "|---|---|---|---|---|---|"]
    cnt = Counter()
    for i, r in enumerate(rows, 1):
        p = os.path.join(SRC, r["file"])
        text = io.open(p, encoding="utf-8", errors="ignore").read() if os.path.exists(p) else ""
        line_no = r["line"]
        snippet = (r["snippet"] or "").strip()
        kind, host, verdict = "其它", "-", "需人工"
        if snippet.startswith('case "'):
            kind = "case"
            # 往前找最近的 switch(
            m = None
            for mm in SW.finditer(text):
                l = text.count("\n", 0, mm.start()) + 1
                if l <= line_no:
                    m = mm
            if m:
                host = field_of(m.group(1)) or m.group(1).strip()[:20]
                s = st.get(host, {})
                if not s:
                    s = local_stats(p).get(host, {})
                cn, en = s.get("CN", 0), s.get("EN", 0)
                if cn > en:
                    verdict = "误报-该中文正确"
                elif en > cn:
                    verdict = "真错-该英文"
                else:
                    verdict = "需人工-无该字段赋值"
        elif KEYK.match(snippet):
            kind = "对象key"
            verdict = "归入对象 key 类"
        elif "===" in snippet or "includes(" in snippet:
            kind = "比较"
            m = FIELDCMP.search(snippet)
            if m:
                host = m.group(2)
                s = st.get(host, {})
                cn, en = s.get("CN", 0), s.get("EN", 0)
                if cn > en:
                    verdict = "误报-该中文正确"
                elif en > cn:
                    verdict = "真错-该英文"
            else:
                verdict = "需人工-宿主不明"
        cnt[(kind, verdict)] += 1
        out.append("| %d | `%s:%d` | %s | %s | `%s` | %s |"
                   % (i, r["file"].split("/")[-1], line_no,
                      snippet.replace("|", "\\|")[:54], kind, host, verdict))
    out += ["", "## 汇总", ""]
    for (k, v), n in cnt.most_common():
        out.append("- %s / %s：**%d**" % (k, v, n))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
    print("条目 %d" % len(rows))
    for (k, v), n in cnt.most_common(12):
        print("  %-8s %-18s %d" % (k, v, n))
    print("写入", OUT)


if __name__ == "__main__":
    main()
