# -*- coding: utf-8 -*-
r"""判定每个「值域」在运行时到底存中文还是英文——用赋值点做证据，不靠猜。

对每个字段（origin / race / bellyAccessory / clothes / eyes / hair ...）：
  * 统计赋值字面量：中文 vs 英文
  * 统计比较字面量（case / === / includes）：中文 vs 英文
赋值以中文为主的，说明该字段存中文 → 比较也该是中文（我若改成英文就是错的）。

用法：python tools\audit_value_domains.py
"""
import io
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
ROOT = os.path.join(WC, "source")
HAN = re.compile(r"[\u4e00-\u9fff]")
FIELDS = ["origin", "race", "bellyAccessory", "clothes", "eyes", "hair", "boobs",
          "nipples", "pubicHStyle", "dick", "lips", "teeth"]


def scan():
    assign = defaultdict(Counter)
    compare = defaultdict(Counter)
    for dp, dn, fn in os.walk(ROOT):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for fld in FIELDS:
                # 赋值：.field = "..." / .field = '...'
                for m in re.finditer(r'\.%s\s*=(?!=)(?!>)\s*(["\'])(.{0,120}?)\1' % fld, t):
                    assign[fld]["CN" if HAN.search(m.group(2)) else "EN"] += 1
                # 比较
                for m in re.finditer(r'\.%s\s*(?:===|!==|==|!=)\s*(["\'])(.{0,120}?)\1' % fld, t):
                    compare[fld]["CN" if HAN.search(m.group(2)) else "EN"] += 1
                for m in re.finditer(r'switch\s*\([^)]*\.%s\s*\)' % fld, t):
                    compare[fld]["switch"] += 1
    return assign, compare


def main():
    assign, compare = scan()
    print("%-16s %-18s %-18s %s" % ("字段", "赋值(CN/EN)", "比较(CN/EN)", "判定"))
    for fld in FIELDS:
        a = assign[fld]
        c = compare[fld]
        acn, aen = a.get("CN", 0), a.get("EN", 0)
        ccn, cen = c.get("CN", 0), c.get("EN", 0)
        if acn + aen == 0:
            verdict = "无赋值证据"
        elif acn >= aen:
            verdict = "存中文 → 比较应为中文"
        else:
            verdict = "存英文 → 比较应为英文"
        print("%-16s %-18s %-18s %s" % (fld, "%d/%d" % (acn, aen), "%d/%d" % (ccn, cen), verdict))


if __name__ == "__main__":
    main()
