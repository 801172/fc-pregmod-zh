# -*- coding: utf-8 -*-
"""T4 高危 key 模式扫描（只扫描，不改源码）。

覆盖七类：clothes 值、switch case / switch 表达式、addOption/addValue 键、
appendSuffix 实参、generateRelatedSlave 关系词、style 值、passage 定位符。
产出 tools\keypattern_report.json，并用退出码提示是否有命中。

用法：python tools\scan_keypatterns.py [--fix-list]
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "keypattern_report.json")
CJK = re.compile(r"[\u4e00-\u9fff]")

PATTERNS = [
    ("clothes值", re.compile(r'(?:clothes\s*[:=]\s*|\.clothes\s*(?:===|==|!==|!=|\.includes\()\s*)"((?:\\.|[^"\\])*)"')),
    ("case值", re.compile(r'case\s+"((?:\\.|[^"\\])*)"\s*:')),
    ("switch表达式", re.compile(r'switch\s*\(\s*"((?:\\.|[^"\\])*)"\s*\)')),
    ("addOption键", re.compile(r'addOption\(\s*"(?:\\.|[^"\\])*"\s*,\s*"((?:\\.|[^"\\])*)"')),
    ("addValue键", re.compile(r'addValue\(\s*"(?:\\.|[^"\\])*"\s*,\s*"((?:\\.|[^"\\])*)"')),
    ("appendSuffix", re.compile(r'appendSuffix\(\s*"((?:\\.|[^"\\])*)"')),
    ("关系词", re.compile(r'generateRelatedSlave\(\s*[^,]+,\s*"((?:\\.|[^"\\])*)"')),
    ("style值", re.compile(r'(?:style\s*=\s*|style\s*:\s*)"((?:\\.|[^"\\])*)"')),
    ("passage名", re.compile(r'DomPassage\(\s*"((?:\\.|[^"\\])*)"')),
    ("Engine.play", re.compile(r'Engine\.play\(\s*"((?:\\.|[^"\\])*)"')),
    ("nextLink", re.compile(r'nextLink\s*=\s*"((?:\\.|[^"\\])*)"')),
    ("returnTo", re.compile(r'returnTo\s*=\s*"((?:\\.|[^"\\])*)"')),
    ("jumpTo", re.compile(r'\.jumpTo\(\s*"((?:\\.|[^"\\])*)"')),
    ("passageLink目标", re.compile(r'passageLink\(\s*(?:\\.|[^,()])+,\s*"((?:\\.|[^"\\])*)"')),
]


def main():
    hits = []
    files = 0
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                files += 1
                p = os.path.join(dp, f)
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                t = io.open(p, encoding="utf-8", errors="ignore").read()
                for kind, rx in PATTERNS:
                    for m in rx.finditer(t):
                        val = m.group(1)
                        if not val or not CJK.search(val):
                            continue
                        ln = t.count("\n", 0, m.start()) + 1
                        hits.append({"kind": kind, "value": val, "file": rel, "line": ln})
    by_kind = {}
    for h in hits:
        by_kind[h["kind"]] = by_kind.get(h["kind"], 0) + 1
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"files": files, "total": len(hits), "by_kind": by_kind, "hits": hits},
                   ensure_ascii=False, indent=1))
    print("扫描 %d 个 js，命中 %d 处" % (files, len(hits)))
    for k, v in sorted(by_kind.items(), key=lambda x: -x[1]):
        print("  %-14s %d" % (k, v))
    for h in hits[:10]:
        print("  %s:%d  [%s] %s" % (h["file"], h["line"], h["kind"], h["value"][:50]))
    print("已写", OUT)


if __name__ == "__main__":
    main()
