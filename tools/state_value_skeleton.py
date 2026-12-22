# -*- coding: utf-8 -*-
r"""量一下：状态字段里的中文值，有多少能在 done.jsonl 里找到「汉字骨架相同」的英文对。

汉字骨架 = 只保留汉字，去掉标点/空格/宏/数字。命中且唯一 → 可进入下一步还原。
输出 tools\state_value_skeleton.md
用法：python tools\state_value_skeleton.py
"""
import io
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
DONE = os.path.join(WC, "translation", "done.jsonl")
OUT = os.path.join(WC, "tools", "state_value_skeleton.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SET = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')


def skel(s):
    return "".join(HAN.findall(s))


def main():
    st = defaultdict(Counter)
    sites = defaultdict(list)
    domain = defaultdict(set)
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
            for i, line in enumerate(lines, 1):
                for m in SET.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    L = "CN" if HAN.search(v) else "EN"
                    st[fld]["assign_" + L] += 1
                    if L == "EN":
                        domain[fld].add(v)
                    else:
                        sites[fld].append((rel, i, v))
                for m in re.finditer(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"', line):
                    L = "CN" if HAN.search(m.group(2)) else "EN"
                    st[m.group(1)]["cmp_" + L] += 1
                    if L == "EN":
                        domain[m.group(1)].add(m.group(2))

    idx = defaultdict(set)
    seg = os.path.join(WC, "translation", "segments.jsonl")
    en_by_id = {}
    if os.path.exists(seg):
        for l in io.open(seg, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            try:
                r = json.loads(l)
            except Exception:
                continue
            if r.get("id") and r.get("text"):
                en_by_id[r["id"]] = r["text"]
    print("segments 英文 %d 条" % len(en_by_id))
    if os.path.exists(DONE):
        for l in io.open(DONE, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            try:
                r = json.loads(l)
            except Exception:
                continue
            zh = r.get("zh") or ""
            en = en_by_id.get(r.get("id") or "", "")
            if HAN.search(zh) and en and not HAN.search(en):
                k = skel(zh)
                if k:
                    idx[k].add(en)
    print("骨架索引 %d 条" % len(idx))

    targets = [f for f, c in st.items()
               if c.get("assign_CN") and c.get("cmp_CN", 0) == 0
               and c.get("cmp_EN", 0) >= 100 and c.get("assign_EN", 0) > c.get("assign_CN", 0)]
    rows, good = [], 0
    for fld in sorted(targets):
        for rel, line, val in sites[fld]:
            cands = idx.get(skel(val), set())
            in_dom = [c for c in cands if c in domain[fld]]
            verdict = ("可还原" if len(in_dom) == 1 else
                       ("骨架命中" if len(in_dom) > 1 else "骨架命中-非域成员" if cands else "无骨架命中"))
            if len(in_dom) == 1:
                good += 1
            rows.append((fld, rel, line, val, sorted(in_dom)[:2], verdict))
    print("目标字段 %d，站点 %d，可还原 %d" % (len(targets), len(rows), good))
    cnt = Counter(r[5] for r in rows)
    for k, n in cnt.items():
        print("   %-18s %d" % (k, n))
    head = ["# 状态字段值：汉字骨架匹配结果", "",
            "| 字段 | 文件:行 | 中文值 | 英文候选 | 判定 |", "|---|---|---|---|---|"]
    for fld, rel, line, val, cands, verdict in rows:
        head.append("| `%s` | `%s:%d` | %s | %s | %s |"
                    % (fld, rel.split("/")[-1], line, val[:34].replace("|", "\\|"),
                       ", ".join("`%s`" % c[:30] for c in cands) or "—", verdict))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
