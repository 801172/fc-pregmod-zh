# -*- coding: utf-8 -*-
r"""从源码里挖「英文键 → 中文显示值」的对照表，用于把被译掉的枚举值反推回英文。

扫描两类形态：
  1. 对象字面量  "English": "中文"
  2. 赋值        foo = "English";  ...  display: "中文"  （不处理，避免误伤）

产出 tools\zh_en_map.json：中文 → [候选英文]（按出现次数排序）
用法：python tools\build_zh_en_map.py
"""
import io
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "zh_en_map.json")

PAIR = re.compile(r'"((?:\\.|[^"\\]){1,60})"\s*:\s*"((?:\\.|[^"\\])*[\u4e00-\u9fff](?:\\.|[^"\\])*)"')
CJK = re.compile(r"[\u4e00-\u9fff]")


def main():
    mapd = defaultdict(Counter)
    files = 0
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                files += 1
                t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
                for m in PAIR.finditer(t):
                    en, zh = m.group(1), m.group(2)
                    if CJK.search(en) or not en.strip():
                        continue
                    mapd[zh][en] += 1
                    key = zh.rstrip("。．.!?！？，,、;；:： \t")
                    if key != zh:
                        mapd[key][en] += 1
    out = {}
    # 追加：衣物/配饰数据目录里所有 .set("英文名", {... name: "中文显示名"})
    cdir = os.path.join(SRC, "js", "003-data", "clothes")
    nsets = 0
    if os.path.isdir(cdir):
        for f in sorted(os.listdir(cdir)):
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(cdir, f), encoding="utf-8", errors="ignore").read()
            sets = [(m.start(), m.group(1)) for m in re.finditer(r'\.set\("((?:\\.|[^"\\])*)"', t)]
            nsets += len(sets)
            for i, (pos, en) in enumerate(sets):
                end = sets[i + 1][0] if i + 1 < len(sets) else len(t)
                m = re.search(r'name:\s*"((?:\\.|[^"\\])*)"', t[pos:end])
                if m and CJK.search(m.group(1)):
                    zh = m.group(1)
                    mapd[zh][en] += 3
                    mapd[zh.rstrip("。．.!?！？，,、;；:： \t")][en] += 3
        print("衣物表 .set 条目:", nsets)
    for zh, c in mapd.items():
        out[zh] = [k for k, _ in c.most_common(4)]
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(out, ensure_ascii=False, indent=0))
    print("扫描 %d 个 js，得到 %d 个中文→英文候选" % (files, len(out)))
    for zh in list(out)[:5]:
        print("  %s → %s" % (zh[:20], out[zh]))


if __name__ == "__main__":
    main()
