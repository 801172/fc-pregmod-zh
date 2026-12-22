# -*- coding: utf-8 -*-
r"""按「词法跨度」修全部被译坏的字面量（不再依赖 400 字截断的清单串）。

对每个含中文的字面量（用状态机取完整跨度）：
  * 含 ⟦n⟧ → 用 segments 的中文译文归一化索引找 tokens 展开
  * 含 $中文 → 按词表还原成 $He/$his/$color…（位置决定大小写形态）
按位置切片重建文件，逐文件 node --check，失败回滚。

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

TOK = re.compile(r"\u27e6(\d+)\u27e7")
DOLLAR_CJK = re.compile(r"\$[\u4e00-\u9fff]+")
CJK = re.compile(r"[\u4e00-\u9fff]")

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


def literals(text):
    out = []
    i, n = 0, len(text)
    while i < n:
        ch = text[i]
        if ch == "/" and i + 1 < n and text[i + 1] == "/":
            j = text.find("\n", i)
            i = n if j < 0 else j
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            j = text.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if ch in "\"'`":
            q = ch
            j = i + 1
            while j < n:
                c = text[j]
                if c == "\\":
                    j += 2
                    continue
                if c == q:
                    break
                if q == "`" and c == "$" and j + 1 < n and text[j + 1] == "{":
                    depth = 1
                    j += 2
                    while j < n and depth:
                        if text[j] == "{":
                            depth += 1
                        elif text[j] == "}":
                            depth -= 1
                        elif text[j] in "\"'`":
                            qq = text[j]
                            j += 1
                            while j < n:
                                if text[j] == "\\":
                                    j += 2
                                    continue
                                if text[j] == qq:
                                    break
                                j += 1
                        j += 1
                    continue
                j += 1
            out.append((i, j, q, text[i + 1:j]))
            i = j + 1
            continue
        i += 1
    return out


def expand(text, toks):
    out, pos = [], 0
    for m in TOK.finditer(text):
        i = int(m.group(1))
        out.append(text[pos:m.start()])
        out.append(toks[i] if i < len(toks) else "")
        pos = m.end()
    out.append(text[pos:])
    return "".join(out)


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


def main():
    apply = "--apply" in sys.argv
    tidx = build_tok_index()
    print("占位符段索引 %d 条" % len(tidx))
    fixed_c = fixed_a = 0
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
            edits = []
            loc_c = loc_a = 0
            for start, end, q, raw in literals(t):
                if not CJK.search(raw):
                    continue
                new = None
                if TOK.search(raw):
                    toks = tidx.get(TOK.sub("¤", raw))
                    if toks:
                        new = expand(raw, toks)
                if new is None and DOLLAR_CJK.search(raw):
                    def rep(m, _raw=raw):
                        word = m.group(0)[1:]
                        pair = WORDS.get(word)
                        if not pair:
                            return word          # 不是代词：$ 是误插的，去掉
                        upper = (m.start() == 0) or (_raw[m.start() - 1] in "。！？\"'「 \n")
                        return pair[0] if upper else pair[1]

                    cand = DOLLAR_CJK.sub(rep, raw)
                    if cand != raw:
                        new = cand
                if new is None and TOK.search(raw):
                    new = TOK.sub("", raw)           # 兜底：没人认领的占位符直接摘掉
                if not new or new == raw:
                    continue
                if TOK.search(raw) and new == raw:
                    continue
                edits.append((start, end, q + new + q))
                if TOK.search(raw):
                    loc_c += 1
                else:
                    loc_a += 1
            if not edits:
                continue
            out = []
            last = 0
            for start, end, rep in sorted(edits):
                out.append(t[last:start])
                out.append(rep)
                last = end
            out.append(t[last:])
            s = "".join(out)
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(t)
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
