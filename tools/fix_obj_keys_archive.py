# -*- coding: utf-8 -*-
r"""对象 key 残余：用**全量上游 archive** 按「同文件第 k 个键值对」顺序对齐还原。

上一轮只有 90 个上游文件、且有 29 条 404；现在 archive 里 1,438 个 js 全在。

采纳条件（三重）：
  1. 该文件「我们」与「上游」的 `"键": "值"` 对**总数相等**（可整体顺序对齐）
  2. 对齐位置上：我们的键含中文、上游键为 ASCII
  3. 旁证至少一条：上游键的反向中文译名 == 我们的键，或我们的值 == 上游的值，
     或相邻对（前或后）两边键完全一致（说明对齐没错位）

逐文件 node --check，失败回滚。
用法：python tools\fix_obj_keys_archive.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
TRI = os.path.join(WC, "tools", "gate_triage.json")
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")
OUT = os.path.join(WC, "tools", "objkey_archive_fixes.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def norm(s):
    s = s.strip()
    while s and s[-1] in "。.，, ":
        s = s[:-1]
    return re.sub(r"\s+", "", s).lower()


def main():
    apply = "--apply" in sys.argv
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = {}
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] = files.get(r["file"], 0) + 1
    rev = json.load(io.open(REV, encoding="utf-8"))["map"]
    norm_idx = {}
    for zh, en in rev.items():
        if HAN.search(zh) and en:
            norm_idx.setdefault(norm(zh), set()).add(en)

    rows, files_fixed, bad = [], [], []
    hits = 0
    for rel in sorted(files):
        p = os.path.join(SRC, rel)
        up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
        if not (os.path.exists(p) and os.path.exists(up_p)):
            continue
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        ut = io.open(up_p, encoding="utf-8", errors="ignore").read()
        ours = PAIR.findall(t)
        ups = PAIR.findall(ut)
        if not ours or len(ours) != len(ups):
            continue
        plan = []
        for k, ((kz, vz), (ke, ve)) in enumerate(zip(ours, ups)):
            if not HAN.search(kz) or HAN.search(ke):
                continue
            side = None
            if norm(kz) in norm_idx and ke in norm_idx[norm(kz)]:
                side = "反译一致"
            elif vz == ve:
                side = "值一致"
            else:
                prev_ok = k > 0 and ours[k - 1][0] == ups[k - 1][0] and not HAN.search(ups[k - 1][0])
                next_ok = k + 1 < len(ours) and ours[k + 1][0] == ups[k + 1][0] and not HAN.search(ups[k + 1][0])
                if prev_ok or next_ok:
                    side = "邻键一致"
            if not side:
                continue
            plan.append((kz, ke, side))
        if not plan:
            continue
        s = t
        for kz, ke, side in plan:
            rx = re.compile(r'"%s"(\s*):' % re.escape(esc(kz)))
            if not rx.search(s):
                continue
            s = rx.sub(lambda m: '"%s"%s:' % (esc(ke), m.group(1)), s, count=1)
            rows.append((rel, kz, ke, side))
            hits += 1
        if s != t:
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                    bad.append(rel)
                    files_fixed.pop()
                    hits -= len(plan)
    print("顺序对齐还原 %d 处 / %d 文件%s%s" % (hits, len(files_fixed),
          ("，语法回滚 %d" % len(bad)) if bad else "", "（dry-run）" if not apply else ""))
    head = ["# 对象 key 还原（全量 archive 顺序对齐）", "",
            "| 文件 | 原中文键 | 还原为 | 旁证 |", "|---|---|---|---|"]
    for rel, kz, ke, side in rows:
        head.append("| `%s` | %s | `%s` | %s |" % (rel.split("/")[-1], kz[:30].replace("|", "\\|"),
                                                 ke[:40].replace("|", "\\|"), side))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
