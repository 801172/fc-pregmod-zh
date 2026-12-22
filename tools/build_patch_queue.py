# -*- coding: utf-8 -*-
r"""T2 队列构建 v2：只收「纯散文」的半译/长度异常段；混进代码的段直接剔除（归 T1）。

产出 translation/patch_queue.jsonl（覆盖）
用法：python tools\build_patch_queue.py
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SEG = os.path.join(WC, "translation", "segments.jsonl")
DONE = os.path.join(WC, "translation", "done.jsonl")
OUT = os.path.join(WC, "translation", "patch_queue.jsonl")

CJK = re.compile(r"[\u4e00-\u9fff]")
EN_WORD6 = re.compile(r"[A-Za-z]{6,}")
EN_RUN = re.compile(r"[A-Za-z][A-Za-z'’-]*(?:\s+[A-Za-z][A-Za-z'’-]*){2,}")
CODE = re.compile(r"\br\.push\(|\bcase\s+\"|\bif\s*\(|\belse\b|=>|\bfunction\b|\bvar\b|\bconst\b|"
                  r"\breturn\b|\)\s*;\s*$|break\s*;|\bthis\.|`\)\s*;|\.length\b|\bV\.[A-Z]|⟦\d+⟧`\)")


def main():
    segs, order = {}, []
    for line in io.open(SEG, encoding="utf-8", errors="replace"):
        line = line.strip()
        if not line:
            continue
        o = json.loads(line)
        segs[o["id"]] = o
        order.append(o["id"])
    done = {}
    for line in io.open(DONE, encoding="utf-8", errors="replace"):
        line = line.strip()
        if not line:
            continue
        o = json.loads(line)
        done[o["id"]] = o

    half = ratio_n = skipped_code = 0
    with io.open(OUT, "w", encoding="utf-8", newline="\n") as out:
        for sid in order:
            en = segs[sid].get("text") or ""
            zh = (done.get(sid) or {}).get("zh") or ""
            if not en.strip() or not zh.strip() or not CJK.search(zh):
                continue
            tag = None
            if EN_WORD6.search(zh) or EN_RUN.search(zh):
                tag = "half"
            elif len(zh) / max(len(en), 1) < 0.15 or len(zh) / max(len(en), 1) > 0.85:
                tag = "ratio"
            if not tag:
                continue
            if CODE.search(en) or CODE.search(zh):
                skipped_code += 1
                continue
            half += tag == "half"
            ratio_n += tag == "ratio"
            out.write(json.dumps({"id": sid, "tag": tag, "en": en, "zh": zh,
                                  "tokens": segs[sid].get("tokens")}, ensure_ascii=False) + "\n")
    print("纯散文队列 %d 条（half %d / ratio %d），剔除代码污染 %d 条"
          % (half + ratio_n, half, ratio_n, skipped_code))


if __name__ == "__main__":
    main()
