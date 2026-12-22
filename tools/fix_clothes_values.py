# -*- coding: utf-8 -*-
r"""修复 clothes 比较值被译成中文（存档里存英文 → 条件永不成立）。

只改「值」：把带 CJK 的 clothes 字面量换成 zh_en_map 里唯一确定的英文名；
映射不唯一的只记录到 tools\clothes_fix_review.json。
用法：python tools\fix_clothes_values.py [--apply]
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
MAPF = os.path.join(WC, "tools", "zh_en_map.json")
REV = os.path.join(WC, "tools", "clothes_fix_review.json")
CJK = re.compile(r"[\u4e00-\u9fff]")

RX = re.compile(r'(?:\.clothes\s*(?:===|==|!==|!=|\.includes\()|clothes\s*[:=]\s*)"((?:\\.|[^"\\])*)"')


def main():
    apply = "--apply" in sys.argv
    m = json.load(io.open(MAPF, encoding="utf-8"))
    fixed = files = 0
    review = []
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                t = io.open(p, encoding="utf-8", errors="ignore").read()
                new = t
                hit = 0
                for mt in RX.finditer(t):
                    v = mt.group(1)
                    if not v or not CJK.search(v):
                        continue
                    cands = m.get(v) or m.get(v.rstrip("。.!?！？，, \t")) or []
                    if len(cands) == 1:
                        new = new.replace('"%s"' % v, '"%s"' % cands[0])
                        hit += 1
                    else:
                        review.append({"file": rel, "line": t.count("\n", 0, mt.start()) + 1,
                                       "value": v, "candidates": cands[:3]})
                if hit:
                    fixed += hit
                    files += 1
                    if apply:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(new)
    io.open(REV, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"resolvable": fixed, "review": review}, ensure_ascii=False, indent=1))
    print("clothes 值：可修 %d 处（%d 文件）| 待人工 %d 处 | %s"
          % (fixed, files, len(review), "已写入" if apply else "dry-run"))
    for r in review[:6]:
        print("  待定 %s:%d  %s 候选=%s" % (r["file"], r["line"], r["value"][:16], r["candidates"]))


if __name__ == "__main__":
    main()
