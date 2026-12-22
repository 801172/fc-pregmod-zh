# -*- coding: utf-8 -*-
r"""构建「中文译文 → 英文原文」反向映射（供把被误译的数据 key 修回英文）。

来源：segments.jsonl（id→英文原文 text）+ done.jsonl / done2.jsonl（id→中文译文 zh）。
中文译文里的 ⟦n⟧ 用该段的 tokens 展开成源树真字面量，英文原文同理（源码本来就带 $He 等宏）。

同一中文对应多个英文时标记为歧义（ambiguous），修复时只用唯一映射。

输出：tools\zh_to_en_reverse.json  {"map": {zh: en}, "ambiguous": {zh: [en,...]}}
用法：python tools\build_reverse_map.py
"""
import io
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
TR = os.path.join(WC, "translation")
OUT = os.path.join(WC, "tools", "zh_to_en_reverse.json")


def expand(text, tk):
    out = text
    for i, t in enumerate(tk):
        out = out.replace("⟦%d⟧" % i, t)
    return out


def main():
    segs = {}
    for l in io.open(os.path.join(TR, "segments.jsonl"), encoding="utf-8", errors="replace"):
        if not l.strip():
            continue
        o = json.loads(l)
        segs[o["id"]] = {"text": o.get("text") or "", "tokens": o.get("tokens") or []}

    zh = {}
    for name in ("done.jsonl", "done2.jsonl"):
        p = os.path.join(TR, name)
        if not os.path.exists(p):
            continue
        for l in io.open(p, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            try:
                o = json.loads(l)
            except Exception:
                continue
            if o.get("zh"):
                zh[o["id"]] = o["zh"]

    mapping = {}
    ambiguous = {}
    for sid, zraw in zh.items():
        s = segs.get(sid)
        if not s:
            continue
        tk = s["tokens"]
        en = expand(s["text"], tk)
        zc = expand(zraw, tk)
        if not zc or not en or zc == en:
            continue
        if zc in mapping and mapping[zc] != en:
            ambiguous.setdefault(zc, [mapping[zc]]).append(en)
        else:
            mapping[zc] = en

    for k in list(ambiguous):
        mapping.pop(k, None)

    print("反向映射：唯一 %d 条，歧义 %d 条" % (len(mapping), len(ambiguous)))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"map": mapping, "ambiguous": {k: v[:4] for k, v in list(ambiguous.items())[:2000]}},
        ensure_ascii=False, indent=0))
    print("写入", OUT)


if __name__ == "__main__":
    main()
