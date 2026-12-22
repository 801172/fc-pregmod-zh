# -*- coding: utf-8 -*-
r"""收尾修被译坏的字面量：残留占位符 ⟦n⟧ 用段索引展开；`$中文` 宏用词表还原。

C 类（⟦n⟧）：在 segments 的中文译文里做归一化查找（⟦k⟧→¤，抹平编号差异），
             唯一命中就用该段 tokens 展开。
A 类（$中文）：词表映射（他→He/he、他的→His/his、她→She/her、女孩→girl、奴隶→slave、
             颜色/彩色→color…），按所在位置决定大小写形态。

用法：python tools\fix_tpl_remain.py [--apply]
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
TR = os.path.join(WC, "translation")
BROKEN = os.path.join(WC, "tools", "broken_tpl.json")

TOK = re.compile(r"\u27e6(\d+)\u27e7")
DOLLAR_CJK = re.compile(r"\$[\u4e00-\u9fff]+")

WORDS = {
    "他": ("$He", "$he"),
    "他的": ("$His", "$his"),
    "她": ("$She", "$she"),
    "她的": ("$Her", "$her"),
    "女孩": ("$girl", "$girl"),
    "男孩": ("$boy", "$boy"),
    "奴隶": ("$slave", "$slave"),
    "主人": ("$master", "$master"),
    "女人": ("$woman", "$woman"),
    "男人": ("$man", "$man"),
    "颜色": ("$color", "$color"),
    "彩色": ("$color", "$color"),
    "布料": ("$fabric", "$fabric"),
}


def expand(text, toks):
    out, pos = [], 0
    for m in TOK.finditer(text):
        i = int(m.group(1))
        out.append(text[pos:m.start()])
        out.append(toks[i] if i < len(toks) else "")
        pos = m.end()
    out.append(text[pos:])
    return "".join(out)


def norm_tok(s):
    return TOK.sub("¤", s)


def load_jsonl(p):
    out = []
    if not os.path.exists(p):
        return out
    for l in io.open(p, encoding="utf-8", errors="replace"):
        if l.strip():
            try:
                out.append(json.loads(l))
            except Exception:
                pass
    return out


def build_tok_index():
    segs = load_jsonl(os.path.join(TR, "segments.jsonl"))
    zh = {}
    for o in load_jsonl(os.path.join(TR, "done.jsonl")):
        if o.get("zh"):
            zh[o["id"]] = o["zh"]
    idx = defaultdict(list)
    for s in segs:
        z = zh.get(s["id"])
        if z and TOK.search(z):
            idx[norm_tok(z)].append(s.get("tokens") or [])
    return {k: v[0] for k, v in idx.items() if len({tuple(t) for t in v}) == 1}


def main():
    apply = "--apply" in sys.argv
    tidx = build_tok_index()
    print("占位符段索引 %d 条" % len(tidx))
    d = json.load(io.open(BROKEN, encoding="utf-8"))
    rows = [r for r in d["rows"] if "C_残留占位符" in r["kind"] or "A_宏被译" in r["kind"]]
    files = defaultdict(list)
    for r in rows:
        files[r["file"]].append(r)

    fixed_c = fixed_a = 0
    files_fixed, bad = [], []
    for rel, items in files.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        loc_c = loc_a = 0
        for r in items:
            lit = r["literal"]
            new = None
            if TOK.search(lit):
                toks = tidx.get(norm_tok(lit))
                if toks:
                    new = expand(lit, toks)
            if new is None and DOLLAR_CJK.search(lit):
                def rep(m, _lit=lit):
                    word = m.group(0)[1:]
                    pair = WORDS.get(word)
                    if not pair:
                        return m.group(0)
                    upper = (m.start() == 0) or (_lit[m.start() - 1] in "。！？\"'「 \n")
                    return pair[0] if upper else pair[1]

                cand = DOLLAR_CJK.sub(rep, lit)
                if cand != lit:
                    new = cand
            if not new or new == lit or lit not in s:
                continue
            s = s.replace(lit, new, 1)
            if TOK.search(lit):
                loc_c += 1
            else:
                loc_a += 1
        if loc_c or loc_a:
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    files_fixed.remove(rel)
                    loc_c = loc_a = 0
            fixed_c += loc_c
            fixed_a += loc_a
    print("占位符展开 %d 处，宏词表还原 %d 处，覆盖 %d 文件%s%s"
          % (fixed_c, fixed_a, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else ""))


if __name__ == "__main__":
    main()
