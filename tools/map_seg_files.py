# -*- coding: utf-8 -*-
r"""给 segment 建「id → 首次出现文件」映射（不做翻译，只定位）。

id 规则与 extract 一致：sha1(字面量正文)[:16]。
输出 tools\seg_files.json
用法：python tools\map_seg_files.py
"""
import hashlib
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "seg_files.json")
LIT = re.compile(r'"((?:\\.|[^"\\])*)"|\'((?:\\.|[^\'\\])*)\'|`((?:\\.|[^`\\])*)`')


def main():
    m = {}
    n = 0
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            if any(x in dp for x in ("node_modules", ".git")):
                continue
            for f in fn:
                if not f.endswith(".js"):
                    continue
                rel = os.path.relpath(os.path.join(dp, f), SRC).replace("\\", "/")
                try:
                    s = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
                except Exception:
                    continue
                for mt in LIT.finditer(s):
                    raw = mt.group(0)[1:-1]
                    pid = hashlib.sha1(raw.encode("utf-8")).hexdigest()[:16]
                    n += 1
                    if pid not in m:
                        m[pid] = rel
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(m, ensure_ascii=False))
    print("字面量 %d 个，唯一 id %d 个 → %s" % (n, len(m), OUT))


if __name__ == "__main__":
    main()
