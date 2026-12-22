# -*- coding: utf-8 -*-
r"""把已对齐出的词表（zh_en_lines.json + zh_en_aligned.json）回填到剩余中文 case。

只在上游已抓取的文件里做（tools\upstream40），逐文件 node --check + 回滚。
用法：python tools\apply_gap_dict.py [--apply]
"""
import io
import json
import os
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream40")

DICTS = ("zh_en_lines.json", "zh_en_aligned.json")


def main():
    apply = "--apply" in sys.argv
    m = {}
    for name in DICTS:
        p = os.path.join(WC, "tools", name)
        if os.path.exists(p):
            m.update(json.load(io.open(p, encoding="utf-8")))
    print("词表 %d 条" % len(m))
    hits = 0
    files, bad = [], []
    for dp, dn, fn in os.walk(UP):
        for f in fn:
            if not f.endswith(".js"):
                continue
            rel = os.path.relpath(os.path.join(dp, f), UP).replace("\\", "/")
            p = os.path.join(SRC, rel)
            if not os.path.exists(p):
                continue
            s = io.open(p, encoding="utf-8", errors="ignore").read()
            orig = s
            loc = 0
            for zh, en in m.items():
                esc = en.replace("\\", "\\\\").replace('"', '\\"')
                pat = 'case "%s":' % zh
                c = s.count(pat)
                if c:
                    s = s.replace(pat, 'case "%s":' % esc)
                    loc += c
            if s != orig:
                hits += loc
                files.append((rel, loc))
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        hits -= loc
    print("回填 case %d 处 / %d 文件%s" % (hits, len(files), ("，回滚 %d" % len(bad)) if bad else ""))
    for r, c in files[:10]:
        print("  %-70s %d" % (r.split("/")[-1], c))
    for b in bad[:5]:
        print("  已回滚", b)


if __name__ == "__main__":
    main()
