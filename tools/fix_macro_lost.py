# -*- coding: utf-8 -*-
r"""修「宏被译坏」的字面量：`$中文` → 真宏（`$He`/`$his`…），残留 ⟦n⟧ → 展开成真宏。

确定性做法（不靠模型）：
  1. 从 done.jsonl 建「中文译文（含 ⟦n⟧）→ tokens」精确索引。
  2. 对坏字面量 L：把它里面的 `$中文` 依次替换成 ⟦0⟧⟦1⟧…，得到的字符串若命中索引，
     说明这些位置原本就是占位符 → 用 tokens[k] 换回去。
  3. L 里若还留着 ⟦n⟧（占位符根本没展开），直接 expand(L, tokens)。
  4. 逐文件 node --check，失败回滚。

用法：python tools\fix_macro_lost.py [--apply]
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
BROKEN = os.path.join(WC, "tools", "broken_tpl_classified.json")

TOK = re.compile(r"\u27e6(\d+)\u27e7")
DOLLAR_CJK = re.compile(r"\$[\u4e00-\u9fff]+")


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


def build_index():
    zh2toks = {}
    for o in load_jsonl(os.path.join(TR, "done.jsonl")):
        if o.get("zh"):
            zh2toks[o["zh"]] = o  # 只存 id，后面再取 tokens
    segs = {}
    for s in load_jsonl(os.path.join(TR, "segments.jsonl")):
        segs[s["id"]] = s.get("tokens") or []
    idx = {}
    for z, o in zh2toks.items():
        if TOK.search(z):
            idx[z] = segs.get(o["id"], [])
    return idx


def main():
    apply = "--apply" in sys.argv
    idx = build_index()
    print("含占位符的中文译文索引 %d 条" % len(idx))
    d = json.load(io.open(BROKEN, encoding="utf-8"))
    hits = d["A"] + d["C"]
    files = defaultdict(list)
    for r in hits:
        files[r["file"]].append(r)

    fixed = 0
    files_fixed, bad = [], []
    miss_detail = []
    for rel, rows in files.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        loc = 0
        for r in rows:
            lit = r["literal"]
            new = None
            if DOLLAR_CJK.search(lit):
                # 依次把 $中文 换成 ⟦k⟧ 后查索引
                n = [0]

                def rep(_m):
                    k = n[0]
                    n[0] += 1
                    return "⟦%d⟧" % k

                probe = DOLLAR_CJK.sub(rep, lit)
                toks = idx.get(probe)
                if toks is not None:
                    n2 = [0]

                    def rep2(_m):
                        k = n2[0]
                        n2[0] += 1
                        return toks[k] if k < len(toks) else _m.group(0)

                    cand = DOLLAR_CJK.sub(rep2, lit)
                    if cand != lit:
                        new = cand
            if new is None and TOK.search(lit):
                if lit in idx:
                    new = expand(lit, idx[lit])
            if not new or new == lit:
                miss_detail.append((rel, r["line"]))
                continue
            if s.count(lit) == 1:
                s = s.replace(lit, new, 1)
                loc += 1
            elif s.count(lit) > 1:
                s = s.replace(lit, new, 1)  # 同串多处：逐次替换，行内再出现会重复处理
                loc += 1
            else:
                miss_detail.append((rel, r["line"]))
                continue
        if loc:
            fixed += loc
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    fixed -= loc
                    files_fixed.remove(rel)
    print("宏/占位符修复 %d 处 / %d 文件%s%s，未匹配 %d"
          % (fixed, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else "", len(miss_detail)))
    for m in miss_detail[:8]:
        print("  未匹配 %-34s %d" % (m[0].split("/")[-1], m[1]))


if __name__ == "__main__":
    main()
