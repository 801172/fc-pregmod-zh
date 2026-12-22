# -*- coding: utf-8 -*-
r"""用上游英文原文对齐，修被译坏的宏（$中文）与未展开的占位符 ⟦n⟧。

做法：
  1. 抓上游同 tag 的这些文件（tools\upstream_keys\…）。
  2. 用同一个词法器取出「我们的字面量」与「上游字面量」清单。
  3. 配对：字面量数量相同 → 按序号配对；不同 → 用 difflib 在「去掉中文后的 ASCII 骨架」上找最像的一条。
  4. 配对成功时：上游该字面量的第 k 个宏 → 换掉我们第 k 个 `$中文`（或第 k 个 ⟦k⟧）。
  5. 按位置切片重建文件，逐文件 node --check，失败回滚。

用法：python tools\fix_macro_upstream.py [--apply]
"""
import difflib
import io
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_keys")
BROKEN = os.path.join(WC, "tools", "broken_tpl_classified.json")
TAG = "4.0.0-alpha.40"

CJK = re.compile(r"[\u4e00-\u9fff]")
TOK = re.compile(r"\u27e6(\d+)\u27e7")
MACRO = re.compile(r"\$[A-Za-z]+")
DOLLAR_CJK = re.compile(r"\$[\u4e00-\u9fff]+")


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
            out.append((i, j + 1, q, text[i + 1:j]))
            i = j + 1
            continue
        i += 1
    return out


def ascii_skel(s):
    return re.sub(r"[\u4e00-\u9fff]{1,6}", "汉字", s)


def fetch(rel):
    dst = os.path.join(UP, rel.replace("/", os.sep))
    if os.path.exists(dst) and os.path.getsize(dst) > 200:
        return dst
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    base = "https://gitgud.io/pregmodfan/fc-pregmod/-/raw/%s/" % urllib.parse.quote(TAG)
    try:
        req = urllib.request.Request(base + urllib.parse.quote(rel), headers={"User-Agent": "curl/8"})
        data = urllib.request.urlopen(req, timeout=120).read()
        io.open(dst, "wb").write(data)
        return dst
    except Exception as e:
        print("  FAIL %s %s" % (rel.split("/")[-1], str(e)[:40]))
        return None


def main():
    apply = "--apply" in sys.argv
    d = json.load(io.open(BROKEN, encoding="utf-8"))
    hits = d["A"] + d["C"]
    files = defaultdict(list)
    for r in hits:
        files[r["file"]].append(r)
    print("待修文件 %d 个，条目 %d" % (len(files), len(hits)))

    fixed = 0
    files_fixed, bad = [], []
    miss = 0
    for rel, rows in files.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        up = fetch(rel)
        if not up:
            miss += len(rows)
            continue
        our_t = io.open(p, encoding="utf-8", errors="ignore").read()
        up_t = io.open(up, encoding="utf-8", errors="ignore").read()
        ours = literals(our_t)
        ups = literals(up_t)
        pairs = {}
        if len(ours) == len(ups):
            pairs = {i: i for i in range(len(ours))}
        else:
            skel_up = [ascii_skel(u[3]) for u in ups]
            for i, o in enumerate(ours):
                sk = ascii_skel(o[3])
                best, score = None, 0.0
                for j, su in enumerate(skel_up):
                    r = difflib.SequenceMatcher(None, sk, su).quick_ratio()
                    if r > score:
                        best, score = j, r
                if score >= 0.85:
                    pairs[i] = best
        by_pos = {}
        for start, end, q, raw in ours:
            by_pos[start] = (end, q, raw)
        edits = []
        for r in rows:
            # 找位置：按行号最接近的字面量
            cand = None
            for start, end, q, raw in ours:
                if raw == r["literal"] or raw.startswith(r["literal"][:80]):
                    cand = (start, end, q, raw)
                    break
            if not cand:
                miss += 1
                continue
            start, end, q, raw = cand
            i = [k for k, o in enumerate(ours) if o[0] == start][0]
            if i not in pairs:
                miss += 1
                continue
            uraw = ups[pairs[i]][3]
            macros = MACRO.findall(uraw)
            n_ph = len(DOLLAR_CJK.findall(raw)) + len(TOK.findall(raw))
            if not macros or n_ph == 0 or n_ph != len(macros):
                miss += 1
                continue
            k = [0]

            def rep(m):
                idx = k[0]
                k[0] += 1
                return macros[idx] if idx < len(macros) else m.group(0)

            new_raw = re.sub(r"\$[\u4e00-\u9fff]+|\u27e6\d+\u27e7", rep, raw)
            if new_raw == raw:
                miss += 1
                continue
            edits.append((start, end, q + new_raw + q))
        if not edits:
            continue
        new_t = []
        last = 0
        for start, end, rep in sorted(edits):
            new_t.append(our_t[last:start])
            new_t.append(rep)
            last = end
        new_t.append(our_t[last:])
        new_s = "".join(new_t)
        fixed += len(edits)
        files_fixed.append(rel)
        if apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(new_s)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(our_t)
                bad.append(rel)
                fixed -= len(edits)
                files_fixed.remove(rel)
    print("上游对齐修复 %d 处 / %d 文件%s%s，未配对 %d"
          % (fixed, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else "", miss))


if __name__ == "__main__":
    main()
