# -*- coding: utf-8 -*-
r"""小诊断：done.jsonl 行数、可解析数、有 zh/en 的对数。"""
import io
import json
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
HAN = re.compile(r"[\u4e00-\u9fff]")
p = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\translation\done.jsonl"
n = bad = pair = 0
keys = None
for line in io.open(p, encoding="utf-8", errors="replace"):
    if not line.strip():
        continue
    n += 1
    if n == 1:
        keys = list(json.loads(line).keys())
    try:
        r = json.loads(line)
    except Exception:
        bad += 1
        continue
    if r.get("zh") and r.get("en") and HAN.search(r["zh"]) and not HAN.search(r["en"]):
        pair += 1
print("行 %d，解析失败 %d，合格 zh/en 对 %d" % (n, bad, pair))
print("字段：", keys)
