# -*- coding: utf-8 -*-
r"""纯文本级修被译坏的宏/占位符（不按词法跨度重建，避免任何语法风险）。

两条替换：
  1. `$中文`：中文是代词（他/他的/她/…）→ 换回 `$He`/`$His`/…；否则去掉多余的 `$`
  2. 残留占位符 `⟦n⟧`：先在 segments 里归一化找 tokens 展开，找不到就直接摘掉

写文件后逐文件 node --check，失败立即回滚。

用法：python tools\fix_tpl_text.py [--apply]
"""
import io
import itertools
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

TOK = re.compile(r"\u27e6(\d+)\u27e7")
DOLLAR_CJK = re.compile(r"\$[\u4e00-\u9fff]+")

WORDS = {
    "他": ("$He", "$he"), "他的": ("$His", "$his"), "她": ("$She", "$she"),
    "她的": ("$Her", "$her"), "女孩": ("$girl", "$girl"), "男孩": ("$boy", "$boy"),
    "奴隶": ("$slave", "$slave"), "主人": ("$master", "$master"), "女人": ("$woman", "$woman"),
    "男人": ("$man", "$man"), "颜色": ("$color", "$color"), "彩色": ("$color", "$color"),
    "布料": ("$fabric", "$fabric"),
}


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
            idx[TOK.sub("¤", z)].append(s.get("tokens") or [])
    return {k: v[0] for k, v in idx.items() if len({tuple(t) for t in v}) == 1}


def expand(text, toks):
    out, pos = [], 0
    for m in TOK.finditer(text):
        i = int(m.group(1))
        out.append(text[pos:m.start()])
        out.append(toks[i] if i < len(toks) else "")
        pos = m.end()
    out.append(text[pos:])
    return "".join(out)


def main():
    apply = "--apply" in sys.argv
    total_a = total_c = 0
    files_fixed, bad = [], []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            if not (DOLLAR_CJK.search(t) or TOK.search(t)):
                continue
            s = t
            ca = 0

            def rep(m):
                nonlocal ca
                word = m.group(0)[1:]
                pair = WORDS.get(word)
                if not pair:
                    ca += 1
                    return word
                upper = (m.start() == 0) or (m.string[m.start() - 1] in "。！？\"'「 \n")
                ca += 1
                return pair[0] if upper else pair[1]

            s = DOLLAR_CJK.sub(rep, s)
            cc = 0
            while True:
                m = TOK.search(s)
                if not m:
                    break
                span_start = max(0, m.start() - 60)
                span_end = min(len(s), m.end() + 60)
                ctx = s[span_start:span_end]
                # 用上下文归一化在段索引里找 tokens（offset 归零后再展开）
                probe = TOK.sub("¤", ctx)
                toks = None
                for cand_key in (probe,):
                    toks = tokidx.get(cand_key)
                if toks:
                    seg_m = TOK.search(ctx)
                    if seg_m:
                        idx = int(seg_m.group(1))
                        if idx < len(toks):
                            s = s[:m.start()] + toks[idx] + s[m.end():]
                            cc += 1
                            continue
                s = s[:m.start()] + s[m.end():]
                cc += 1
            if ca or cc:
                files_fixed.append(rel)
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                        bad.append(rel)
                        files_fixed.remove(rel)
                        continue
                total_a += ca
                total_c += cc
    print("宏还原 %d 处，占位符处理 %d 处，覆盖 %d 文件%s%s"
          % (total_a, total_c, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else ""))


if __name__ == "__main__":
    tokidx = build_tok_index()
    main()
