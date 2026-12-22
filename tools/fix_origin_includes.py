# -*- coding: utf-8 -*-
r"""把「迁移器来源」的 origin 精确等值比较改成特征片段包含判断（更稳）。

背景：`cmp_verdicts.md` 里 16 条比较的中文是 `updateSlaveObject.js` 里 `slavetext = "…"`
的性别中性化目标值。精确 `===` 只在"已迁移"后命中；若原文仍是旧性别形式则不命中。
改成 `.includes("特征片段")` 两边都能命中（精确匹配是包含的子集，只放宽不收紧）。

特征片段：从字面量里取最长一段 ≥8 个汉字、不含 $ 宏、不含标点的连续文本。

用法：python tools\fix_origin_includes.py [--apply]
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
CMP = os.path.join(WC, "tools", "cmp_verdicts.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
CMPLINE = re.compile(r'`(\d+)` | `([\w.$]+)` | ')   # 不用，直接读 md 表太脆；见下
CMPPAT = re.compile(r'(\w[\w$.]*\.origin)\s*(===|==)\s*"((?:[^"\\]|\\.)*)"')


def frag(lit):
    parts = [p for p in re.split(r"[\$，。、；：！？'\"`\s…—]+", lit) if len(p) >= 8 and HAN.search(p)]
    if not parts:
        parts = [p for p in re.split(r"[\$，。、；：！？'\"`\s…—]+", lit) if len(p) >= 5 and HAN.search(p)]
    return max(parts, key=len) if parts else None


def main():
    apply = "--apply" in sys.argv
    # 迁移器文本（slavetext 的值）
    mig = set()
    for dp, dn, fn in os.walk(SRC):
        for f in fn:
            if f != "updateSlaveObject.js":
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r'slavetext\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
                mig.add(m.group(1))
    print("迁移器中性化文本 %d 条" % len(mig))
    # 只收紧"没有直接赋值证据"的那些：即 origin 从未被赋成该中性文本（迁移器才是唯一来源）
    assigns = set()
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r'\.origin\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t):
                assigns.add(m.group(1))
    targets = mig - assigns
    print("无直接赋值、仅迁移器来源 %d 条" % len(targets))

    hits = 0
    files_fixed, bad = [], []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            s = t
            loc = 0
            for m in CMPPAT.finditer(t):
                host, _op, lit = m.group(1), m.group(2), m.group(3)
                if lit not in targets:
                    continue
                fr = frag(lit)
                if not fr:
                    continue
                old = m.group(0)
                new = '%s.includes("%s")' % (host, fr)
                if old not in s:
                    continue
                s = s.replace(old, new, 1)
                loc += 1
            if loc:
                hits += loc
                files_fixed.append(rel)
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                        bad.append(rel)
                        hits -= loc
                        files_fixed.remove(rel)
    print("origin 精确比较 → includes 片段：%d 处 / %d 文件%s%s"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else ""))
    for f in files_fixed[:10]:
        print("   ", f.split("/")[-1])


if __name__ == "__main__":
    main()
