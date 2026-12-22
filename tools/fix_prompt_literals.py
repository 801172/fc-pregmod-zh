# -*- coding: utf-8 -*-
r"""AI 出图 prompt 字符串还原成英文（不需要模型）。

判据：文件属 prompt 生成（`PromptPart` / `prompt` 命名），且该字面量与上游同序号字面量
一一对应（两边字面量总数相等）。prompt 文本是喂给图像模型的机器输入，出现中文即降质，
所以直接换回上游英文原文。

用法：python tools\fix_prompt_literals.py [--apply]
"""
import io
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
OUT = os.path.join(WC, "tools", "prompt_literal_fixes.md")

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')
HAN = re.compile(r"[\u4e00-\u9fff]")


def main():
    apply = "--apply" in sys.argv
    rows, hits = [], 0
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js") or "prompt" not in f.lower():
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
            if not os.path.exists(up_p):
                continue
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            ms = list(LIT.finditer(t))
            us = list(LIT.finditer(io.open(up_p, encoding="utf-8", errors="ignore").read()))
            if len(ms) != len(us) or not ms:
                continue
            plan = [(m, u.group(1)) for m, u in zip(ms, us)
                    if HAN.search(m.group(1)) and not HAN.search(u.group(1))]
            if not plan:
                continue
            orig = t
            for m, en in reversed(plan):
                t = t[:m.start(1)] + en + t[m.end(1):]
                rows.append((rel, m.start(), en[:70]))
                hits += 1
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    print("  语法回滚", f)
    print("prompt 字面量还原 %d 处%s" % (hits, "" if apply else "（dry-run）"))
    head = ["# AI prompt 字符串还原成英文", "", "| 文件 | 还原为 |", "|---|---|"]
    for rel, _pos, en in rows:
        head.append("| `%s` | `%s` |" % (rel.split("/")[-1], en.replace("|", "\\|")))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")


if __name__ == "__main__":
    main()
