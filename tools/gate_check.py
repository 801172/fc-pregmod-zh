# -*- coding: utf-8 -*-
"""门禁：扫全树，找出「必须英文/标识符的字面量被翻成中文」的地方。"""
import os, io, re, sys, json, datetime
sys.stdout.reconfigure(encoding="utf-8")
WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\source"
OUT = r"C:\FreeCities\fc-pregmod-zh\tools\gate_report.txt"
HAN = r"[\u4e00-\u9fff]"
checks = [
    ("passage名 DomPassage", re.compile(r'DomPassage\(\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("passage名 Engine.play", re.compile(r'Engine\.play\(\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("nextLink", re.compile(r'V?\.?(?:nextLink|returnTo)\s*=\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("passageLink 目标", re.compile(r'passageLink\([^,]+,\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("jumpTo", re.compile(r'\.jumpTo\(\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("addOption key", re.compile(r'addOption\(\s*"[^"]*"\s*,\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("addValue key", re.compile(r'addValue\(\s*"[^"]*"\s*,\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("className", re.compile(r'get\s+className\s*\(\s*\)\s*\{\s*return\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("switch case", re.compile(r'\bcase\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("比较 ===", re.compile(r'(?:===|!==|==|!=)\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("includes()", re.compile(r'\.includes\(\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("style 值", re.compile(r'\bstyle\s*:\s*"([^"]*' + HAN + r'[^"]*)"')),
    ("对象 key", re.compile(r'"([^"]*' + HAN + r'[^"]*)"\s*:\s*[\[{"]')),
]
# Job enum
JOB = re.compile(r'Job\s*=\s*Object\.freeze\(\{(.*?)\}\);', re.S)
JOBVAL = re.compile(r'\b[A-Z_]+:\s*[\'"]([^\'"]*' + HAN + r'[^\'"]*)[\'"]')

red = []
def scan(rel, t, pat, label):
    for m in pat.finditer(t):
        ln = t.count("\n", 0, m.start()) + 1
        red.append((label, rel, ln, m.group(0)[:120].replace("\n", " ")))

for sub in ("src", "js"):
    root = os.path.join(WC, sub)
    for dp, dn, fn in os.walk(root):
        if "001-lib" in dp or "node_modules" in dp or "\\.git" in dp: continue
        for f in fn:
            if not f.endswith(".js"): continue
            p = os.path.join(dp, f)
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            rel = os.path.relpath(p, WC).replace("\\", "/")
            for label, pat in checks:
                scan(rel, t, pat, label)
            if f == "constants.js":
                m = JOB.search(t)
                if m:
                    for mm in JOBVAL.finditer(m.group(1)):
                        ln = t.count("\n", 0, m.start(1) + mm.start()) + 1
                        red.append(("Job枚举值", rel, ln, mm.group(0)[:120]))

# sort by kind then file
red.sort(key=lambda r: (r[0], r[1], r[2]))
lines = ["# 门禁报告：必须英文/标识符的字面量被翻成中文的地方\n",
         "生成时间：%s\n" % datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
         "总计：%d 条\n\n" % len(red),
         "| 类别 | 文件 | 行 | 片段 |\n| --- | --- | --- | --- |\n"]
for label, rel, ln, snip in red:
    lines.append("| %s | %s | %d | `%s` |\n" % (label, rel, ln, snip.replace("|", "\\|")[:90]))
io.open(OUT, "w", encoding="utf-8", newline="\n").write("".join(lines))
print("RED:", len(red), "report ->", OUT)
from collections import Counter
c = Counter(r[0] for r in red)
for k, v in c.most_common():
    print("  ", v, k)
sys.exit(1 if red else 0)
