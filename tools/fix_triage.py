# -*- coding: utf-8 -*-
r"""按门禁分诊结果做「有证据的修复」，只修两类：

A. 对象 key 被误译：文件里英文 key 明显占多数（说明该表键本应是英文），
   把中文 key `"中文":` 用 zh→en 反向映射改回英文（歧义条目跳过）。
B. 比较/包含/switch case 中「字段存英文却拿中文比」的真错：按 label 精确替换成语义对应的英文。

全部走 tools\zh_to_en_reverse.json（唯一映射）+ 逐文件 node --check + 失败回滚。
用法：python tools\fix_triage.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TRIAGE = os.path.join(WC, "tools", "gate_triage.json")
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
KEY = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*[\[{"\']')
CMP = {
    "比较 ===": [r'(===|!==|==|!=)\s*"%s"'],
    "includes()": [r'\.includes\(\s*"%s"\s*\)', r'\.startsWith\(\s*"%s"\s*\)'],
    "switch case": [r'case\s*"%s"\s*:'],
}


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    tri = json.load(io.open(TRIAGE, encoding="utf-8"))
    rev = json.load(io.open(REV, encoding="utf-8"))["map"]

    # ---------- A. 对象 key ----------
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1
    key_hits, key_files, key_skip = 0, [], 0
    for rel, _n in sorted(files.items(), key=lambda x: -x[1]):
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        keys = [(m.group(1), m) for m in KEY.finditer(orig)]
        cn = [k for k in keys if HAN.search(k[0])]
        en = [k for k in keys if not HAN.search(k[0])]
        if not cn or len(en) < len(cn):
            key_skip += len(cn)
            continue
        s = orig
        loc = 0
        for lit, _m in cn:
            target = rev.get(lit)
            if not target or HAN.search(target):
                key_skip += 1
                continue
            pat = '"%s":' % esc(lit)
            # 容空格：用正则替换 key 本体
            rx = re.compile(r'"%s"(\s*):' % re.escape(esc(lit)))
            if not rx.search(s):
                continue
            s = rx.sub(lambda m: '"%s"%s:' % (esc(target), m.group(1)), s, count=1)
            loc += 1
        if s != orig:
            key_hits += loc
            key_files.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    key_hits -= loc
                    key_files.remove(rel)
    print("A 对象 key 改回英文：%d 处 / %d 文件（跳过无映射 %d）" % (key_hits, len(key_files), key_skip))

    # ---------- B. 真错比较 ----------
    cmp_hits, cmp_files = 0, []
    for r in tri["buckets"].get("真错-存英文", []):
        lit = None
        m = re.search(r'"((?:[^"\\]|\\.)*[\u4e00-\u9fff](?:[^"\\]|\\.)*)"', r["snippet"])
        if m:
            lit = m.group(1)
        if not lit:
            continue
        target = rev.get(lit)
        if not target or HAN.search(target):
            print("  B 跳过（无英文映射）：%s %s" % (r["file"].split("/")[-1], lit[:30]))
            continue
        pats = CMP.get(r["label"], [])
        if not pats:
            continue
        p = os.path.join(SRC, r["file"])
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        loc = 0
        for pt in pats:
            rx = re.compile(pt % re.escape(esc(lit)))
            n = len(rx.findall(s))
            if n:
                s = rx.sub(lambda mm: mm.group(0).replace(esc(lit), esc(target)), s)
                loc += n
        if s != orig:
            cmp_hits += loc
            cmp_files.append(r["file"])
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    cmp_hits -= loc
                    print("  B 回滚（语法失败）：", r["file"])
        print("  B %-24s %-22s → %s" % (r["file"].split("/")[-1], lit[:18], target[:34]))
    print("B 真错比较改英文：%d 处 / %d 文件" % (cmp_hits, len(cmp_files)))
    print("合计 %d 处%s" % (key_hits + cmp_hits, "" if apply else "（dry-run）"))


if __name__ == "__main__":
    main()
