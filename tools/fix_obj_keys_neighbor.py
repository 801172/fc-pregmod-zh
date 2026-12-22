# -*- coding: utf-8 -*-
r"""用「邻居键位置」把残留的中文对象 key 配对回上游英文 key。

思路（结构性，不用模型）：
  在某文件的对象字面量序列里，中文 key 的**前后邻居**往往已经是英文（或能确认）。
  到上游同文件里找到「前一个键 == 我们的前一个键」且「后一个键 == 我们的后一个键」的唯一位置，
  该位置上的键就是原英文 key。

用法：python tools\fix_obj_keys_neighbor.py [--up tools\upstream_keys] [--apply]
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

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    a = sys.argv[1:]
    apply = "--apply" in a
    upreq = a[a.index("--up") + 1] if "--up" in a else r"tools\upstream_keys"
    updir = upreq if os.path.isabs(upreq) else os.path.join(WC, upreq)
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1
    hits = 0
    files_fixed, bad = [], []
    for rel in files:
        p = os.path.join(SRC, rel)
        up = os.path.join(updir, rel.replace("/", os.sep))
        if not (os.path.exists(p) and os.path.exists(up)):
            continue
        our = PAIR.findall(io.open(p, encoding="utf-8", errors="ignore").read())
        ups = PAIR.findall(io.open(up, encoding="utf-8", errors="ignore").read())
        up_keys = [k for k, _v in ups if not HAN.search(k)]
        up_index = {}
        for i, (k, _v) in enumerate(ups):
            up_index.setdefault(k, []).append(i)
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        loc = 0
        for i, (k, _v) in enumerate(our):
            if not HAN.search(k):
                continue
            prev_k = our[i - 1][0] if i > 0 else None
            next_k = our[i + 1][0] if i + 1 < len(our) else None
            cands = []
            for j in up_index.get(next_k, []) if next_k else []:
                if prev_k and (j == 0 or ups[j - 1][0] != prev_k):
                    continue
                cand = ups[j][0]
                if not HAN.search(cand) and cand not in {kk for kk, _ in our}:
                    cands.append(cand)
            if len(set(cands)) != 1:
                continue
            target = cands[0]
            rx = re.compile(r'"%s"(\s*):' % re.escape(esc(k)))
            if not rx.search(s):
                continue
            s = rx.sub(lambda m: '"%s"%s:' % (esc(target), m.group(1)), s, count=1)
            loc += 1
        if loc:
            hits += loc
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    hits -= loc
                    files_fixed.remove(rel)
    print("邻居键配对修复 %d 处 / %d 文件%s%s"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else ""))


if __name__ == "__main__":
    main()
