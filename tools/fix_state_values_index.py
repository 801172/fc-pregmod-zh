# -*- coding: utf-8 -*-
r"""状态字段中文值 → 英文：按「同文件同字段的赋值顺序」对齐上游。

适用：上游与本地该文件中 `.field = "…"` 的赋值条数相等 → 逐条按顺序对应，取上游字面量。
校验：上游字面量必须无中文；若它同时是该字段的英文 case/比较字面量（域成员）则标记「已确认」。

用法：python tools\fix_state_values_index.py [--apply]
"""
import io
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
OUT = os.path.join(WC, "tools", "state_value_index.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SET = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    st = defaultdict(Counter)
    domain = defaultdict(set)
    per_file = defaultdict(list)      # file -> [(field, value, has_cn)]
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            for i, line in enumerate(t.split("\n"), 1):
                for m in SET.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    L = "CN" if HAN.search(v) else "EN"
                    st[fld]["assign_" + L] += 1
                    per_file[rel].append((fld, v, L == "CN", i))
                    if L == "EN":
                        domain[fld].add(v)
                for m in re.finditer(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"', line):
                    if not HAN.search(m.group(2)):
                        domain[m.group(1)].add(m.group(2))
    # 目标字段来自 tools\field_lang_audit.md 的「英文域里的中文赋值」清单
    # （判据：cmp_CN == 0 且 cmp_EN ≥ 100 且赋值以英文为主），此处直接沿用，
    # 避免本脚本只统计 === 而漏掉 case 标签导致的重复判定偏差。
    targets = ["behavioralFlaw", "career", "nipples", "race", "sexualFlaw", "teeth", "type",
               "boobsImplantType", "sexualQuirk", "pregControl", "drugs", "behavioralQuirk",
               "buttImplantType", "pubicHStyle", "diet", "mouthAccessory", "earwear",
               "government", "shoes", "skin", "appearance"]
    print("目标字段 %d：%s" % (len(targets), ", ".join(sorted(targets))));

    rows, files = [], defaultdict(list)
    for rel, items in per_file.items():
        ups = defaultdict(list)
        up_p = os.path.join(UP, rel[4:].replace("/", os.sep) if rel.startswith("src/") else rel.replace("/", os.sep))
        if not os.path.exists(up_p):
            continue
        ut = io.open(up_p, encoding="utf-8", errors="ignore").read()
        for m in SET.finditer(ut):
            ups[m.group(1)].append(m.group(2))
        for fld in sorted(targets):
            ours = [(v, cn, line) for (f2, v, cn, line) in items if f2 == fld]
            if not ours or fld not in ups:
                continue
            # 只处理「我们全部条目数 == 上游条目数」的简单情形
            if len(ours) != len(ups[fld]):
                continue
            for (v, cn, line), u in zip(ours, ups[fld]):
                if not cn or HAN.search(u):
                    continue
                conf = "已确认-域成员" if u in domain[fld] else "顺序对齐"
                files[rel].append((fld, v, u))
                rows.append((fld, rel, line, v, u, conf))
    print("可还原 %d 处 / %d 文件" % (len(rows), len(files)))

    for rel, items in files.items():
        p = os.path.join(SRC, rel)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        s = t
        for fld, v, u in items:
            s = s.replace('.%s = "%s"' % (fld, esc(v)), '.%s = "%s"' % (fld, esc(u)), 1)
        if s != t and apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(s)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                print("  语法回滚", rel.split("/")[-1])

    head = ["# 状态字段还原（同文件同字段顺序对齐）", "",
            "| 字段 | 文件:行 | 中文值 | 上游英文 | 判定 |", "|---|---|---|---|---|"]
    for fld, rel, line, v, u, conf in rows:
        head.append("| `%s` | `%s:%d` | %s | `%s` | %s |"
                    % (fld, rel.split("/")[-1], line, v[:32].replace("|", "\\|"),
                       u[:32].replace("|", "\\|"), conf))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT, "" if apply else "（dry-run，未写入）")


if __name__ == "__main__":
    main()
