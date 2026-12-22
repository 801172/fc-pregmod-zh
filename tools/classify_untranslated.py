# -*- coding: utf-8 -*-
r"""T3 未译段分类：把「没有有效中文译文」的段分成 待合并 / 代码片段 / 非散文 / 真未译。

只读 + 只写 translation/untranslated_class.json
用法：python tools\classify_untranslated.py
"""
import io
import json
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SEG = WC + r"\translation\segments.jsonl"
DONE = WC + r"\translation\done.jsonl"
OUT = WC + r"\translation\untranslated_class.json"

CJK = re.compile(r"[\u4e00-\u9fff]")
FRAG = re.compile(r"^\s*(ll|ve|re|nt|s|t|d|m)\s+[A-Za-z]")
CODE_MARK = re.compile(r"=>|=\s*0;|/\*|\*/|function\s*\(|this\.[a-z]|\belse\b|\bcase\b|\)\s*;|\bconst\b|\bvar\b")
# 非散文：占位符、GLSL/着色器、压缩 JS、HTML/JSX 片段
NON_PROSE = re.compile(r"^\s*⟦\d+⟧\s*$|#version|precision\s+highp|uniform\s+|\bbool\s+|&&|\|\||===|/\w+\|/|<[a-z/]|\btextContent\b|\bvalue\s*=\s*\"")
PURE_PH = re.compile(r"^\s*(?:⟦\d+⟧|[\s\-–—·,:;.。，、])*\s*$")


def main():
    order, segs = [], {}
    with io.open(SEG, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            o = json.loads(line)
            order.append(o["id"])
            segs[o["id"]] = o
    done = {}
    with io.open(DONE, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            o = json.loads(line)
            done[o["id"]] = o

    b = {"merge": [], "code": [], "non_prose": [], "real": [], "missing_in_done": [], "missing_in_segs": []}
    for sid in order:
        en = segs[sid].get("text") or ""
        if not en.strip():
            continue
        zh = (done.get(sid) or {}).get("zh") or ""
        if zh.strip() and CJK.search(zh):
            continue
        item = {"id": sid, "head": en[:70]}
        if sid not in done:
            b["missing_in_done"].append(item)
            continue
        if PURE_PH.match(en) or NON_PROSE.search(en):
            b["non_prose"].append(item)
        elif CODE_MARK.search(en):
            b["code"].append(item)
        elif FRAG.match(en):
            b["merge"].append(item)
        else:
            b["real"].append(item)

    for sid in done:
        if sid not in segs:
            b["missing_in_segs"].append({"id": sid})

    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(b, ensure_ascii=False, indent=1))
    total = sum(len(v) for k, v in b.items() if k != "missing_in_segs")
    print("未译/无中文译文合计 %d" % total)
    print("  待合并 %d  代码片段 %d  非散文 %d  真未译 %d  done缺失 %d  孤儿译文 %d"
          % (len(b["merge"]), len(b["code"]), len(b["non_prose"]), len(b["real"]),
             len(b["missing_in_done"]), len(b["missing_in_segs"])))
    for k in ("merge", "code", "non_prose", "real", "missing_in_done"):
        for it in b[k][:3]:
            print("  [%s] %s | %s" % (k, it["id"], it.get("head", "")[:60]))
    print("已写", OUT)


if __name__ == "__main__":
    main()
