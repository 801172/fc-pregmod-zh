# -*- coding: utf-8 -*-
r"""用合并词表（zh_en_lines + zh_en_aligned）回填 includes / === / indexOf / startsWith 里的中文值。

范围：tools\upstream40 已抓文件。安全：同文件同模式出现 ≤3 次才替换；逐文件 node --check + 回滚。
用法：python tools\apply_map_extra2.py [--apply]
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


def main():
    apply = "--apply" in sys.argv
    m = {}
    for name in ("zh_en_lines.json", "zh_en_aligned.json"):
        p = os.path.join(WC, "tools", name)
        if os.path.exists(p):
            m.update(json.load(io.open(p, encoding="utf-8")))
    m = {k: v for k, v in m.items() if len(k) >= 2}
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
                for pat, rep in (('.includes("%s")' % zh, '.includes("%s")' % esc),
                                 ('indexOf("%s")' % zh, 'indexOf("%s")' % esc),
                                 ('startsWith("%s")' % zh, 'startsWith("%s")' % esc),
                                 ('=== "%s"' % zh, '=== "%s"' % esc),
                                 ('== "%s"' % zh, '== "%s"' % esc),
                                 ('!== "%s"' % zh, '!== "%s"' % esc),
                                 ('!= "%s"' % zh, '!= "%s"' % esc)):
                    c = s.count(pat)
                    if c and c <= 3:
                        s = s.replace(pat, rep)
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
    print("比较处回填 %d 次 / %d 文件%s" % (hits, len(files), ("，回滚 %d" % len(bad)) if bad else ""))
    for r, c in files[:8]:
        print("  %-64s %d" % (r.split("/")[-1], c))


if __name__ == "__main__":
    main()
