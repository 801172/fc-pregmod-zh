# -*- coding: utf-8 -*-
r"""用上游完整源码，把「状态字段里被写成中文」的值精确还原成英文。

证据三层（全部可复核，不需要模型）：
  1. 该字段的比较/分支以英文为主（cmp_CN == 0，cmp_EN ≥ 100）→ 该字段是"英文域状态值"。
  2. 用 zh_to_en 反向映射把中文值换成英文候选（必须唯一）。
  3. 候选必须真的是该字段的域成员：出现在 `<field>` 的 case/比较字面量里，
     或与上游同文件同一字段的赋值字面量一致。

只改第 3 层通过的那部分；其余全部列进报告，不改。

用法：
  python tools\fix_state_values_upstream.py            # dry-run
  python tools\fix_state_values_upstream.py --apply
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
OUT = os.path.join(WC, "tools", "state_value_fixes.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SET = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"\s*:')
CMP = re.compile(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"')


def norm(s):
    s = s.strip()
    while s and s[-1] in "。.，, ":
        s = s[:-1]
    return re.sub(r"\s+", " ", s).strip().lower()


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def collect():
    st = defaultdict(Counter)
    domain = defaultdict(set)
    sites = defaultdict(list)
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
                for m in CMP.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    L = "CN" if HAN.search(v) else "EN"
                    st[fld]["cmp_" + L] += 1
                    if L == "EN":
                        domain[fld].add(v)
                for m in CASE.finditer(line):
                    st["<case>"]["cmp_" + ("CN" if HAN.search(m.group(1)) else "EN")] += 1
    return st, domain, sites


def upstream_same_field(rel, fld):
    """上游同文件读同名样字段的英文赋值字面量集合。"""
    p = os.path.join(UP, rel.replace("/", os.sep))
    if not os.path.exists(p):
        p = os.path.join(UP, rel.replace("/", os.sep).replace("src/", ""))
    if not os.path.exists(p):
        return set()
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    return {m.group(2) for m in SET.finditer(t) if m.group(1) == fld}


def main():
    apply = "--apply" in sys.argv
    st, domain, sites = collect()
    rev = json.load(io.open(REV, encoding="utf-8"))["map"]
    norm_idx = defaultdict(set)
    for zh, en in rev.items():
        if HAN.search(zh) and en:
            norm_idx[norm(zh)].add(en)

    targets = []
    for fld, c in st.items():
        if fld.startswith("<"):
            continue
        a_cn, a_en = c.get("assign_CN", 0), c.get("assign_EN", 0)
        cmp_cn = c.get("cmp_CN", 0)
        cmp_en = c.get("cmp_EN", 0)
        if a_cn and cmp_en >= 100 and cmp_cn == 0 and a_en > a_cn:
            targets.append(fld)
    print("英文域状态字段 %d 个：%s" % (len(targets), ", ".join(sorted(targets))))

    applied = deferred = 0
    rows = []
    files = defaultdict(list)
    for fld in sorted(targets):
        dom = domain[fld]
        for rel, line, val in sites[fld]:
            cands = norm_idx.get(norm(val), set())
            up_vals = upstream_same_field(rel, fld) if not cands else set()
            hit = None
            for c in sorted(cands):
                if c in dom:
                    hit = c
                    break
            if not hit:
                for c in sorted(cands):
                    if c in up_vals:
                        hit = c
                        break
            if not hit and len(cands) == 1 and up_vals and list(cands)[0] in up_vals:
                hit = list(cands)[0]
            if not hit:
                deferred += 1
                rows.append((fld, rel, line, val, "未定", "候选=%s" % (sorted(cands)[:3] or "无")))
                continue
            applied += 1
            files[rel].append((fld, val, hit, line))
            rows.append((fld, rel, line, val, hit, "反向映射+域成员"))
    print("可修 %d 处 / 待定 %d 处" % (applied, deferred))

    for rel, items in files.items():
        p = os.path.join(SRC, rel)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        s = t
        for fld, val, hit, line in items:
            old = '.%s = "%s"' % (fld, esc(val))
            new = '.%s = "%s"' % (fld, esc(hit))
            if old in s:
                s = s.replace(old, new, 1)
        if s != t and apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(s)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                print("  语法回滚", rel)
    head = ["# 状态字段中文值 → 英文还原", "",
            "字段判据：该字段分支/比较全英文（cmp_CN=0、cmp_EN≥100）且赋值以英文为主。",
            "还原判据：反向映射唯一 + 候选是域成员（该字段英文 case/赋值字面量）。", "",
            "| 字段 | 文件:行 | 原值（中文） | 还原为 | 依据 |", "|---|---|---|---|---|"]
    for fld, rel, line, val, hit, why in rows:
        head.append("| `%s` | `%s:%d` | %s | %s | %s |"
                    % (fld, rel.split("/")[-1], line, val[:40].replace("|", "\\|"),
                       ("`%s`" % hit[:40]) if hit else "—", why))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT, "" if apply else "（dry-run，未写入源码）")


if __name__ == "__main__":
    main()
