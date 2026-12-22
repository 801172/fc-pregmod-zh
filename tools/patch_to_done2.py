# -*- coding: utf-8 -*-
r"""把 patch_done 的 ok 结果转成「当前中文原文」的 sha1 键，供 apply2 回填。

原理：apply/extract 的 id = sha1(字面量转义后的正文)[:16]。
源码现在已是中文，所以用「旧译文」按三种引号分别转义、各算一个 id 作为候选键；
回填时只有与源码实际引号匹配的那个 id 会命中（其余是多余键，无害）。

产出：translation/done2.jsonl
用法：python tools\patch_to_done2.py
"""
import hashlib
import io
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
PQ = os.path.join(WC, "translation", "patch_queue.jsonl")
PD = os.path.join(WC, "translation", "patch_done.jsonl")
OUT = os.path.join(WC, "translation", "done2.jsonl")


def esc_chunk(s, quote):
    out = []
    for ch in s:
        if ch == "\\":
            out.append("\\\\")
        elif ch == quote:
            out.append("\\" + quote)
        elif ch == "\n":
            out.append("\\n")
        elif ch == "\r":
            out.append("\\r")
        elif ch == "\t":
            out.append("\\t")
        else:
            out.append(ch)
    return "".join(out)


def main():
    old = {}
    for l in io.open(PQ, encoding="utf-8"):
        if l.strip():
            o = json.loads(l)
            old[o["id"]] = o["zh"]
    last = {}
    for l in io.open(PD, encoding="utf-8"):
        if l.strip():
            o = json.loads(l)
            last[o["id"]] = o

    n = 0
    with io.open(OUT, "w", encoding="utf-8", newline="\n") as f:
        for kid, rec in last.items():
            if rec.get("status") != "ok" or not rec.get("zh"):
                continue
            o = old.get(kid)
            if not o:
                continue
            new = rec["zh"]
            for q in ('"', "'", "`"):
                pid = hashlib.sha1(esc_chunk(o, q).encode("utf-8")).hexdigest()[:16]
                f.write(json.dumps({"id": pid, "zh": new, "src_id": kid}, ensure_ascii=False) + "\n")
                n += 1
    print("写入 done2.jsonl：%d 条候选键（%d 个修补段 × 3 种引号）" % (n, n // 3))


if __name__ == "__main__":
    main()
