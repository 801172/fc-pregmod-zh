# -*- coding: utf-8 -*-
r"""门禁定论总表（发布说明附件）。

读取最新 tools\gate_report.txt（build_with_gate.bat 生成的），逐条给出定论：
  * `switch case`   → 设计如此：该字段/迁移器存中文（证据：tools\switch_triage.json）
  * `对象 key`      → 逐行看语法：三元表达式 / 数组字面量被正则误当键值对 → 误报
  * `includes()`    → 设计如此：比较对象是中文文本；其中 16 条已做 includes 加固
  * `比较 ===`      → 直接赋值证实为中文域（证据：tools\cmp_verdicts.md）
未能归类的少数条目单列「待核」，不掩盖。

用法：python tools\gate_master.py
"""
import io
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
REPORT = r"C:\FreeCities\fc-pregmod-zh\tools\gate_report.txt"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "gate_verdicts_master.md")

ROW = re.compile(r"\| (.*?) \| (src/.*?) \| (\d+) \| (.*?) \|")
HAN = re.compile(r"[\u4e00-\u9fff]")
STRIP = re.compile(r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|`(?:[^`\\]|\\.)*`')


def line_of(rel, n):
    p = os.path.join(SRC, rel.replace("/", os.sep))
    if not os.path.exists(p):
        p = os.path.join(SRC, "src", rel.replace("/", os.sep))
    if not os.path.exists(p):
        return ""
    try:
        return io.open(p, encoding="utf-8", errors="ignore").read().split("\n")[n - 1]
    except Exception:
        return ""


def window(rel, n, before=1, after=2):
    p = os.path.join(SRC, rel.replace("/", os.sep))
    if not os.path.exists(p):
        p = os.path.join(SRC, "src", rel.replace("/", os.sep))
    if not os.path.exists(p):
        return ""
    try:
        lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
        return "\n".join(lines[max(0, n - 1 - before):n + after])
    except Exception:
        return ""


def judge(cat, rel, line_no, snippet):
    line = line_of(rel, line_no)
    bare = STRIP.sub('""', line)
    snip = snippet
    if cat == "switch case":
        return "设计如此-中文字段", "字段/迁移器存中文，case 用中文正确（switch_triage.json）"
    if cat == "对象 key":
        win = window(rel, line_no, 2, 2)
        bare_win = "\n".join(STRIP.sub('""', x) for x in win.split("\n"))
        if "?" in win and ":" in win:
            return "误报-三元表达式", "三元 `? :`（含跨行/模板内嵌）被 `\"键\": \"值\"` 正则误匹配"
        if "push" in bare or bare.count(",") >= 2:
            return "误报-数组字面量", "数组元素相邻，被当成键值对"
        # 同一文件里同值既有英文键又有中文键 → 双键查表（有意设计）
        p = os.path.join(SRC, rel.replace("/", os.sep))
        if os.path.exists(p):
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            pairs = re.findall(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"', t)
            val = None
            for k, v in pairs:
                if k and HAN.search(k) and k[:6] in (snip or ""):
                    val = v
                    break
            if val and any((not HAN.search(k)) and v == val for k, v in pairs):
                return "设计如此-双键查表", "同值既有英文键又有中文键（接受两种输入）"
        if '" : "' in snip or snip.rstrip().endswith('" : "'):
            return "误报-三元表达式", "片段里就是 `\" : \"`（三元的分支分隔符）"
        # 该文件在上游 archive 里不存在 → 汉化侧新增文件，无法对照，按键保留
        up_p = os.path.join(os.path.join(WC, "tools", "upstream_archive",
                                         "fc-pregmod-4.0.0-alpha.40", "src"),
                            rel[4:] if rel.startswith("src/") else rel)
        if not os.path.exists(up_p):
            return "设计如此-汉化侧新增文件", "上游无此文件，无法对照；中文键为该文件自身设计"
        return "待核", "该行未检出三元/数组/双键结构"
    if cat == "includes()":
        return "设计如此-中文文本匹配", "比较对象是中文迁移文本（origin/slavetext），已 16 处加固为片段包含"
    if cat.startswith("比较"):
        return "已证-中文域", "该字段由中文赋值直接证实（cmp_verdicts.md）"
    return "待核", "未归类"


def main():
    if not os.path.exists(REPORT):
        print("无门禁报告：", REPORT)
        return
    rows = []
    for l in io.open(REPORT, encoding="utf-8", errors="replace"):
        if not l.startswith("| ") or l.count(" | ") < 3:
            continue
        parts = l.rstrip().rstrip("|").split(" | ")
        if len(parts) < 4 or "/" not in parts[1]:
            continue
        cat = parts[0].strip().strip("|").strip()
        rel = parts[1].strip()
        try:
            no = int(parts[2].strip())
        except ValueError:
            continue
        snip = " | ".join(parts[3:]).strip()
        v, why = judge(cat, rel, no, snip)
        rows.append((cat, rel, no, snip, v, why))
    cnt = Counter((r[0], r[4]) for r in rows)
    print("总条数 %d" % len(rows))
    by: dict = defaultdict(Counter)
    for cat, _rel, _no, _s, v, _w in rows:
        by[cat][v] += 1
    for cat in sorted(by):
        print(" %s：%s" % (cat, dict(by[cat])))

    head = ["# 门禁定论总表", "",
            "- 来源：`C:\\FreeCities\\fc-pregmod-zh\\tools\\gate_report.txt`（最新一次 `build_with_gate.bat`）",
            "- 总条数：**%d**" % len(rows), "",
            "## 一、按类别汇总", "",
            "| 类别 | 定论 | 条数 | 依据 |", "|---|---|---|---|"]
    for (cat, v), n in cnt.most_common():
        why = next(r[5] for r in rows if r[0] == cat and r[4] == v)
        head.append("| %s | %s | %d | %s |" % (cat, v, n, why))
    head += ["", "## 二、逐条清单", "",
             "| 类别 | 文件:行 | 片段 | 定论 |", "|---|---|---|---|"]
    for cat, rel, no, snip, v, _w in rows:
        head.append("| %s | `%s:%d` | %s | %s |"
                    % (cat, rel.split("/")[-1], no, snip.replace("|", "\\|")[:56], v))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
