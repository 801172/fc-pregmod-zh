# -*- coding: utf-8 -*-
r"""修 officeDescription.js 里「desc 是英文文本、case 却是中文」的死分支。

证据：
  * 同文件 718 行起用英文做字符串操作（desc.replace("citizen", "citizens") 等）→ desc 是英文
  * switch (desc) 的 25 个 case 是中文 → 永不命中

做法：case 中文 → zh_to_en 反向映射（唯一）→ 英文；逐文件 node --check，失败回滚。
用法：python tools\fix_desc_cases.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
TARGET = os.path.join(WC, "source", "src", "descriptions", "officeDescription.js")
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"\s*:')


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    rev = json.load(io.open(REV, encoding="utf-8"))["map"]
    orig = io.open(TARGET, encoding="utf-8", errors="ignore").read()
    s = orig
    hits, miss = 0, 0
    shown = 0
    for m in list(CASE.finditer(orig)):
        lit = m.group(1)
        if not HAN.search(lit):
            continue
        en = rev.get(lit)
        if not en or HAN.search(en):
            miss += 1
            continue
        key = esc(lit)
        rx = re.compile(r'case\s*"%s"\s*:' % re.escape(key))
        if not rx.search(s):
            miss += 1
            continue
        s = rx.sub(lambda mm: 'case "%s":' % esc(en), s, count=1)
        hits += 1
        if shown < 4:
            shown += 1
            print("  %s\n    → %s" % (lit[:56], en[:56]))
    print("desc case 改英文 %d 处，未命中 %d 条%s" % (hits, miss, "" if apply else "（dry-run）"))
    if apply and hits:
        io.open(TARGET, "w", encoding="utf-8", errors="replace").write(s)
        rc = subprocess.run(["node", "--check", TARGET], capture_output=True)
        if rc.returncode != 0:
            io.open(TARGET, "w", encoding="utf-8", errors="replace").write(orig)
            print("语法失败，已回滚")


if __name__ == "__main__":
    main()
