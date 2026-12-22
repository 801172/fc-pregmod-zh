# -*- coding: utf-8 -*-
r"""审计：源码里是否存在「拿中文串去比较」的死判断（=== / includes / indexOf / startsWith / case）。

这类判断几乎必然是翻译事故——游戏变量里存的是英文（衣物名、出身、种族、枚举），
比较对象被译成中文 → 条件永远不成立。

输出 tools\cjk_compare_report.json + 摘要
用法：python tools\audit_cjk_compare.py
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
OUT = os.path.join(WC, "tools", "cjk_compare_report.json")
CJK = r"[\u4e00-\u9fff]"

PATTERNS = [
    ("strict_eq", re.compile(r'(?:===|!==|==|!=)\s*(?:"%s|`%s|\'%s)' % (CJK, CJK, CJK))),
    ("includes", re.compile(r'\.includes\(\s*"%s' % CJK)),
    ("indexOf", re.compile(r'\.indexOf\(\s*"%s' % CJK)),
    ("startsWith", re.compile(r'\.startsWith\(\s*"%s' % CJK)),
    ("case", re.compile(r'case\s+"%s' % CJK)),
    ("filter_eq", re.compile(r'\bfilter\([^)]*(?:===|==)\s*"%s' % CJK)),
]
SKIP = ("node_modules", ".git", "devTools", "devNotes")


def main():
    hits = []
    kinds = Counter()
    files = Counter()
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            if any(x in dp for x in SKIP):
                continue
            for f in fn:
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                t = io.open(p, encoding="utf-8", errors="ignore").read()
                for kind, rx in PATTERNS:
                    for m in rx.finditer(t):
                        line = t.count("\n", 0, m.start()) + 1
                        snippet = t[m.start():m.start() + 70].replace("\n", " ")
                        hits.append({"kind": kind, "file": rel, "line": line, "text": snippet})
                        kinds[kind] += 1
                        files[rel] += 1
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"kinds": dict(kinds), "files": files.most_common(20), "hits": hits}, ensure_ascii=False, indent=1))
    print("可疑「中文比较」合计 %d 处" % len(hits))
    for k, v in kinds.items():
        print("  %-12s %d" % (k, v))
    print("热点文件：")
    for f, c in files.most_common(6):
        print("  %-60s %d" % (f, c))
    for h in hits[:8]:
        print("  %s:%d  %s" % (h["file"].split("/")[-1], h["line"], h["text"][:64]))


if __name__ == "__main__":
    main()
