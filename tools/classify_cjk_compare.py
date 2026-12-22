# -*- coding: utf-8 -*-
r"""把 759 处「中文比较」分成三类：有意为之 / 死判断 / 待查。

判定规则（确定性，无猜测）：
  * 命中点在 slavetext / origin / 兼容层（backwardsCompatibility、updateSlaveObject）
    → 有意为之（中文构建下用中文原文做匹配是对的）
  * 命中点是衣物/部位/枚举值（.clothes、.boobs、.nipples、.race、.eyes、.hair 等）
    或被开关主体是这些字段 → 死判断（变量存英文，中文永远不成立）
  * 其余 → 待查

输出 tools\cjk_compare_classified.json + 摘要
"""
import io
import json
import os
import re
import sys
from collections import Counter

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
IN = os.path.join(WC, "tools", "cjk_compare_report.json")
OUT = os.path.join(WC, "tools", "cjk_compare_classified.json")

TEXTISH = ("slavetext", "origin", "backwardsCompatibility", "updateSlaveObject",
           "slaveText", "desc", "narration")
ENUMISH = ("clothes", "boobs", "nipples", "areola", "race", "eyes", "hair", "dick",
           "lips", "teeth", "belly", "butt", "fetish", "assignment", "job", "Result",
           "result", "svgQueue", "Art_Vector")


def classify(h):
    s = (h["file"] + " " + h["text"])
    if any(k in s for k in TEXTISH):
        return "有意为之"
    if any(k in s for k in ENUMISH):
        return "死判断"
    return "待查"


def refine_with_file(hits, cache={}):
    """对「待查」项：找最近的外层 switch 主体 + 判断该 switch 里是否中英混杂。"""
    out = []
    for h in hits:
        p = os.path.join(WC, "source", h["file"])
        if p not in cache:
            try:
                cache[p] = io.open(p, encoding="utf-8", errors="ignore").read()
            except Exception:
                cache[p] = ""
        t = cache[p]
        if not t:
            out.append(("待查", h, ""))
            continue
        # 命中点在文件里的偏移：用行号近似截取
        lines = t.split("\n")
        pos = sum(len(x) + 1 for x in lines[:max(0, h["line"] - 1)])
        pre = t[max(0, pos - 4000):pos]
        sw = None
        for m in re.finditer(r"switch\s*\(\s*([^)]{1,40})\)", pre):
            sw = m.group(1).strip()
        mixed = False
        if sw is not None:
            # 取该 switch 附近 3000 字符，判断是否中英 case 混杂
            seg = t[max(0, pos - 200):pos + 3000]
            has_cn = re.search(r'case\s+"[\u4e00-\u9fff]', seg) is not None
            has_en = re.search(r'case\s+"[A-Za-z]', seg) is not None
            mixed = has_cn and has_en
        if sw and any(k in sw for k in ENUMISH):
            out.append(("死判断", h, sw))
        elif mixed and not any(k in (sw or "") for k in TEXTISH):
            out.append(("死判断", h, sw or ""))
        else:
            out.append(("待查", h, sw or ""))
    return out



def main():
    hits = json.load(io.open(IN, encoding="utf-8"))["hits"]
    buckets = {"有意为之": [], "死判断": [], "待查": []}
    pending = []
    for h in hits:
        c = classify(h)
        if c == "待查":
            pending.append(h)
        else:
            buckets[c].append(h)
    for c, h, sw in refine_with_file(pending):
        h["switch"] = sw
        buckets[c].append(h)
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {k: {"count": len(v), "hot": Counter(x["file"] for x in v).most_common(8),
             "first": v[:12], "all": v} for k, v in buckets.items()}, ensure_ascii=False, indent=1))
    for k, v in buckets.items():
        print("%s：%d 处" % (k, len(v)))
        for f, c in Counter(x["file"] for x in v).most_common(4):
            print("   %-58s %d" % (f, c))
        if k == "死判断" and v:
            for h in v[:4]:
                print("     例 %s:%d switch=%s" % (h["file"].split("/")[-1], h["line"], h.get("switch", "")[:30]))


if __name__ == "__main__":
    main()
