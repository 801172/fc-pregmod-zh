# -*- coding: utf-8 -*-
r"""把对齐得到的 zh→en 词表（tools\zh_en_aligned.json）也用到 includes / === 等比较上。

只在上游已抓取的那批文件里做，逐文件 node --check + 回滚。
安全条件：中文值长度 ≥3，且该模式在同一文件里出现次数 ≤3。

用法：python tools\align_upstream_extra.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream")
MAPF = os.path.join(WC, "tools", "zh_en_aligned.json")
REPORT = os.path.join(WC, "tools", "align_extra_report.json")


def main():
    apply = "--apply" in sys.argv
    zmap = json.load(io.open(MAPF, encoding="utf-8"))
    zmap = {k: v for k, v in zmap.items() if len(k) >= 3 and not k.startswith("要")}
    rels = []
    for dp, dn, fn in os.walk(UP):
        for f in fn:
            if f.endswith(".js"):
                rels.append(os.path.relpath(os.path.join(dp, f), UP).replace("\\", "/"))
    hits = 0
    files, bad = [], []
    kinds = {"includes": 0, "eq": 0}
    for rel in rels:
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        s = io.open(p, encoding="utf-8", errors="ignore").read()
        orig = s
        for zh, en in zmap.items():
            esc = en.replace("\\", "\\\\").replace('"', '\\"')
            for pat, rep, key in (
                ('.includes("%s")' % zh, '.includes("%s")' % esc, "includes"),
                ('indexOf("%s")' % zh, 'indexOf("%s")' % esc, "includes"),
                ('=== "%s"' % zh, '=== "%s"' % esc, "eq"),
                ('== "%s"' % zh, '== "%s"' % esc, "eq"),
                ('!== "%s"' % zh, '!== "%s"' % esc, "eq"),
                ('!= "%s"' % zh, '!= "%s"' % esc, "eq"),
                ('startsWith("%s")' % zh, 'startsWith("%s")' % esc, "includes"),
            ):
                c = s.count(pat)
                if c and c <= 3:
                    s = s.replace(pat, rep)
                    hits += c
                    kinds[key] += c
        if s != orig:
            files.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
    print("词表 %d，比较处回填 %d 次（includes %d / 相等 %d）/ %d 文件%s"
          % (len(zmap), hits, kinds["includes"], kinds["eq"], len(files),
             ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:5]:
        print("  已回滚", b)
    io.open(REPORT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "kinds": kinds, "files": files, "reverted": bad}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
