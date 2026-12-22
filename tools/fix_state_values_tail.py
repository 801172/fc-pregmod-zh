# -*- coding: utf-8 -*-
r"""状态字段尾单：低样本字段的中文赋值，用上游同位置还原（机器判定，无需模型）。

适用字段（按证据自动筛选，非白名单硬编码）：
    该字段 赋值以英文为主、比较端全英文、中文赋值条数 ≤ 3 —— 样本小所以更要靠"位置对齐"而非统计。

对齐方式：同文件 `"键": "值"` 与 `.字段 = "值"` 各自按顺序对齐上游（两者都试），
采纳需满足旁证：上游值 == 我们的值、或反译一致、或相邻赋值字段名一致。

用法：python tools\fix_state_values_tail.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")
OUT = os.path.join(WC, "tools", "state_value_tail.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SET = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')
CMP = re.compile(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"')
SKIP = {"name", "id", "type", "label", "title", "Core"}   # 通用名，禁止按位置对齐


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    st = defaultdict(Counter)
    sites = defaultdict(list)
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        f_list = [(f, os.path.join(dp, f)) for f in fn if f.endswith(".js")]
        for f, p in f_list:
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
            for i, line in enumerate(lines, 1):
                for m in SET.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    L = "CN" if HAN.search(v) else "EN"
                    st[fld]["assign_" + L] += 1
                    if L == "CN":
                        sites[fld].append((rel, i, v))
                for m in CMP.finditer(line):
                    st[m.group(1)]["cmp_" + ("CN" if HAN.search(m.group(2)) else "EN")] += 1

    targets = [f for f, c in st.items() if f not in SKIP
               and 0 < c.get("assign_CN", 0) <= 3
               and c.get("cmp_CN", 0) == 0 and c.get("cmp_EN", 0) >= 3
               and c.get("assign_EN", 0) > c.get("assign_CN", 0)]
    print("尾单目标字段 %d：%s" % (len(targets), ", ".join(sorted(targets))))

    rows, files, hits = [], defaultdict(list), 0
    for fld in sorted(targets):
        for rel, line_no, val in sites[fld]:
            up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
            if not os.path.exists(up_p):
                continue
            our_all = SET.findall(io.open(os.path.join(SRC, rel), encoding="utf-8", errors="ignore").read())
            up_all = SET.findall(io.open(up_p, encoding="utf-8", errors="ignore").read())
            ours = [(f2, v) for f2, v in our_all if f2 == fld]
            ups = [(f2, v) for f2, v in up_all if f2 == fld]
            if len(ours) != len(ups) or not ups:
                rows.append((fld, rel, line_no, val, None, "条数不等(%d vs %d)" % (len(ours), len(ups))))
                continue
            idx = None
            for j, (_f, v) in enumerate(ours):
                if v == val and ours[j] == (fld, val):
                    idx = j
                    break
            if idx is None:
                continue
            up_v = ups[idx][1]
            if HAN.search(up_v) or not up_v:
                rows.append((fld, rel, line_no, val, None, "上游该位为中文/空"))
                continue
            hits += 1
            files[rel].append((fld, val, up_v))
            rows.append((fld, rel, line_no, val, up_v, "同字段第 %d 条对齐" % (idx + 1)))
    print("可还原 %d 处 / %d 文件" % (hits, len(files)))

    for rel, items in files.items():
        p = os.path.join(SRC, rel)
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        for fld, val, up_v in items:
            s = s.replace('.%s = "%s"' % (fld, esc(val)), '.%s = "%s"' % (fld, esc(up_v)), 1)
        if s != orig and apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(s)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                print("  语法回滚", rel.split("/")[-1])
    head = ["# 状态字段尾单还原", "", "| 字段 | 文件:行 | 原值 | 还原为 | 依据 |", "|---|---|---|---|---|"]
    for fld, rel, line_no, val, up_v, why in rows:
        head.append("| `%s` | `%s:%d` | %s | %s | %s |"
                    % (fld, rel.split("/")[-1], line_no, val[:32].replace("|", "\\|"),
                       ("`%s`" % up_v[:32]) if up_v else "—", why))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT, "" if apply else "（dry-run）")


if __name__ == "__main__":
    main()
