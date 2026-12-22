# -*- coding: utf-8 -*-
r"""把「被译成中文的对象 key」按上游同 tag 英文表配对改回英文。

配对优先级（都要求唯一，否则跳过）：
  A. key 本身有唯一反向映射（中文→英文），且结果出现在上游该文件的 key 集合里；
  B. 该条目的**值**（中文描述）反向映射成英文，再在上游「值→key」表里查出唯一 key。
    值的比对做归一化（去末尾句号/空白、小写、压缩空格）。

逐文件 node --check，失败整文件回滚。
用法：python tools\fix_obj_keys_upstream.py --up tools\upstream_keys [--apply]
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
TRI = os.path.join(WC, "tools", "gate_triage.json")
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')


def norm(s):
    s = s.strip()
    while s.endswith("。") or s.endswith(".") or s.endswith(" ") or s.endswith("，"):
        s = s[:-1]
    s = re.sub(r"\s+", "", s)
    s = s.replace("，", ",").replace("。", ".").replace("；", ";")
    return s.lower()


def main():
    a = sys.argv[1:]
    apply = "--apply" in a
    upreq = a[a.index("--up") + 1] if "--up" in a else r"tools\upstream_keys"
    updir = upreq if os.path.isabs(upreq) else os.path.join(WC, upreq)

    rev = json.load(io.open(REV, encoding="utf-8"))["map"]
    # 归一化索引：norm(中文) → {英文候选}，用于抹平标点/空格差异
    norm_idx = defaultdict(set)
    for zh_k, en_v in rev.items():
        if HAN.search(zh_k) and en_v:
            norm_idx[norm(zh_k)].add(en_v)
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1

    hits = files_fixed = skipped = 0
    detail = []
    for rel, n in sorted(files.items(), key=lambda x: -x[1]):
        p = os.path.join(SRC, rel)
        up = os.path.join(updir, rel.replace("/", os.sep))
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        our_pairs = PAIR.findall(orig)
        cn_keys = [(k, v) for k, v in our_pairs if HAN.search(k)]
        if not cn_keys:
            continue
        if not os.path.exists(up):
            skipped += len(cn_keys)
            continue
        utext = io.open(up, encoding="utf-8", errors="ignore").read()
        up_pairs = PAIR.findall(utext)
        up_keys = {k for k, _v in up_pairs}
        up_by_val = defaultdict(set)
        for k, v in up_pairs:
            if not HAN.search(k):
                up_by_val[norm(v)].add(k)

        s = orig
        loc = 0
        for k, v in cn_keys:
            target = None
            cand = rev.get(k)
            if cand and cand in up_keys:
                target = cand
            if not target:
                cands = {c for c in norm_idx.get(norm(k), set()) if c in up_keys}
                if len(cands) == 1:
                    target = cands.pop()
            if not target:
                env = rev.get(v)
                if env:
                    cands = {c for c in up_by_val.get(norm(env), set()) if not HAN.search(c)}
                    if len(cands) == 1:
                        target = cands.pop()
            if not target and not HAN.search(v):
                # 规则 C/D：值是纯 ASCII 时，英文 key 往往就是该值本身
                #（例如 "缎面颈圈": "a bunny outfit#satin choker"、"纯白色": "porcelain-skinned"）
                vv = v.strip()
                for cand in (vv, vv.split("#")[-1].strip(), vv.split("#")[0].strip()):
                    if cand and cand in up_keys:
                        target = cand
                        break
            if not target:
                # 值也归一化后再试一次
                cands = {c for c in up_by_val.get(norm(v), set()) if not HAN.search(c)}
                if len(cands) == 1 and HAN.search(v):
                    pass
            if not target or HAN.search(target) or target == k:
                skipped += 1
                continue
            rx = re.compile(r'"%s"(\s*):' % re.escape(k.replace("\\", "\\\\").replace('"', '\\"')))
            m = rx.search(s)
            if not m:
                skipped += 1
                continue
            s = rx.sub(lambda mm: '"%s"%s:' % (target.replace("\\", "\\\\").replace('"', '\\"'), mm.group(1)), s, count=1)
            loc += 1
        if loc:
            hits += loc
            files_fixed += 1
            detail.append((rel, loc))
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    hits -= loc
                    files_fixed -= 1
                    detail.pop()
    print("对象 key 按上游配对改英文：%d 处 / %d 文件，跳过 %d%s"
          % (hits, files_fixed, skipped, "" if apply else "（dry-run）"))
    for rel, loc in detail[:12]:
        print("  %-56s %d" % (rel.split("/")[-1], loc))


if __name__ == "__main__":
    main()
