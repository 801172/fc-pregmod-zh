# -*- coding: utf-8 -*-
r"""状态字段中文值 → 英文：用上游同一位置的赋值字面量还原（上下文指纹对齐）。

对每个 `<obj>.field = "中文"`：
  取「上一行 / 后两行」的代码骨架（去掉中文字符）作为上下文指纹，
  在上游同文件里找唯一匹配处，读取那里 `.field = "英文"` 的字面量。

要求：指纹长度 ≥ 8 字符、上游唯一命中、上游该处字段名一致。
逐文件 node --check，失败回滚。

用法：python tools\fix_state_values_ucontext.py [--apply]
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
OUT = os.path.join(WC, "tools", "state_value_ucontext.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SET = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')


def strip_cn(s):
    s = re.sub(r'"[^"]*[\u4e00-\u9fff][^"]*"', '""', s)
    return re.sub(r"\s+", " ", s).strip()


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def collect():
    st = defaultdict(Counter)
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
            for i, line in enumerate(lines):
                for m in SET.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    L = "CN" if HAN.search(v) else "EN"
                    st[fld]["assign_" + L] += 1
                    if L == "CN":
                        sites[fld].append((rel, i, lines))
                for m in re.finditer(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"', line):
                    L = "CN" if HAN.search(m.group(2)) else "EN"
                    st[m.group(1)]["cmp_" + L] += 1
    return st, sites


def main():
    apply = "--apply" in sys.argv
    st, sites = collect()
    targets = [f for f, c in st.items()
               if c.get("assign_CN") and c.get("cmp_CN", 0) == 0
               and c.get("cmp_EN", 0) >= 100 and c.get("assign_EN", 0) > c.get("assign_CN", 0)]
    print("目标字段 %d 个：%s" % (len(targets), ", ".join(sorted(targets))))

    rows = []
    files = defaultdict(list)
    done = 0
    for fld in sorted(targets):
        for rel, idx, lines in sites[fld]:
            up_p = os.path.join(UP, rel.replace("/", os.sep))
            if not os.path.exists(up_p):
                rows.append((fld, rel, idx + 1, "", None, "上游无此文件"))
                continue
            up = io.open(up_p, encoding="utf-8", errors="ignore").read().split("\n")
            cur = lines[idx]
            m0 = SET.search(cur)
            val = m0.group(2)
            prev_sk = strip_cn(lines[idx - 1]) if idx > 0 else ""
            next_sk = " ".join(strip_cn(x) for x in lines[idx + 1:idx + 3])
            fp_tail = next_sk[:60]
            hits = set()
            if len(fp_tail) >= 8:
                for j, l in enumerate(up):
                    if j + 2 < len(up) and strip_cn(l).startswith(prev_sk[:40]) and prev_sk \
                            and fp_tail in " ".join(strip_cn(x) for x in up[j + 1:j + 3]):
                        for mm in SET.finditer(up[j]):
                            if mm.group(1) == fld and not HAN.search(mm.group(2)):
                                hits.add(mm.group(2))
            if len(hits) != 1:
                rows.append((fld, rel, idx + 1, val, None,
                             "上下文不唯一(%d)" % len(hits) if hits else "无上下文命中"))
                continue
            en = list(hits)[0]
            done += 1
            files[rel].append((fld, val, en))
            rows.append((fld, rel, idx + 1, val, en, "上游同上下文"))
    print("可还原 %d 处" % done)

    for rel, items in files.items():
        p = os.path.join(SRC, rel)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        s = t
        for fld, val, en in items:
            s = s.replace('.%s = "%s"' % (fld, esc(val)), '.%s = "%s"' % (fld, esc(en)), 1)
        if s != t and apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(s)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                print("  语法回滚", rel.split("/")[-1])

    head = ["# 状态字段还原（上游上下文对齐）", "",
            "| 字段 | 文件:行 | 中文值 | 还原为 | 依据 |", "|---|---|---|---|---|"]
    for fld, rel, line, val, en, why in rows:
        head.append("| `%s` | `%s:%d` | %s | %s | %s |"
                    % (fld, rel.split("/")[-1], line, (val or "")[:36].replace("|", "\\|"),
                       ("`%s`" % en[:36]) if en else "—", why))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT, "" if apply else "（dry-run，未写入）")


if __name__ == "__main__":
    main()
