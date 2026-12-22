# -*- coding: utf-8 -*-
r"""把丢掉的「开头宏」按上游前置还原（保守子集）。

只处理同时满足：
  1. 该文件我们与上游的字符串字面量**总数相等**（可按顺序一一对齐）
  2. 上游该字面量以宏串开头（如 `$He is a` / `$his slave name`）
  3. 我们的字面量完全不含宏，且**不以性别代词字开头**（她/他/它/她/他的…）
然后在我们字面量开头插入同一串宏；上游宏串后若紧跟空格且我们首个字符是 ASCII，则补一个空格。

逐文件 node --check，失败回滚；只动字符串内容，不动代码结构。
用法：python tools\fix_macro_prefix.py [--apply]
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
OUT = os.path.join(WC, "tools", "macro_prefix_fixes.md")

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')
MAC = re.compile(r"\$[A-Za-z][A-Za-z0-9]*")
GENDERED = ("她", "他", "它", "祂")
HAN = re.compile(r"[\u4e00-\u9fff]")


def leading_run(s):
    m = re.match(r"^((?:\$[A-Za-z][A-Za-z0-9]*[ ,]*)+)", s)
    return m.group(1) if m else ""


def main():
    apply = "--apply" in sys.argv
    rows, files = [], []
    changed_total = 0
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
            if not os.path.exists(up_p):
                continue
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            ms = list(LIT.finditer(t))
            ut = io.open(up_p, encoding="utf-8", errors="ignore").read()
            ums = list(LIT.finditer(ut))
            if len(ms) != len(ums) or not ms:
                continue
            plan = []
            for m, um in zip(ms, ums):
                ours, theirs = m.group(1), um.group(1)
                run = leading_run(theirs)
                if not run or leading_run(ours) or ours.lstrip().startswith("$"):
                    continue
                if not HAN.search(ours) or ours.lstrip().startswith(GENDERED):
                    continue
                add = "".join(MAC.findall(run))
                if run.rstrip() != run and ours[:1].isascii():
                    add += " "
                plan.append((m.start(1), m.end(1), add + ours, ours, add, theirs))
            if not plan:
                continue
            if apply:
                for start, end, new, *_ in reversed(plan):
                    t = t[:start] + new + t[end:]
                orig = io.open(p, encoding="utf-8", errors="ignore").read()
                io.open(p, "w", encoding="utf-8", errors="replace").write(t)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    print("  语法回滚", rel.split("/")[-1])
                    continue
            files.append(rel)
            changed_total += len(plan)
            for _start, _end, _new, ours, add, theirs in plan[:200]:
                rows.append((rel, add.strip(), ours[:34], theirs[:34]))
    print("可前置还原 %d 处 / %d 文件%s" % (changed_total, len(files), "" if apply else "（dry-run）"))
    head = ["# 开头宏前置还原", "",
            "- 处理条数：**%d**；文件：**%d**" % (changed_total, len(files)),
            "- 判据：字面量总数与上游相等 → 顺序对齐；上游以宏开头、我们无宏且不以性别字开头。", "",
            "| 文件 | 补的宏 | 我们的文本 | 上游文本 |", "|---|---|---|---|"]
    for rel, add, ours, theirs in rows[:400]:
        head.append("| `%s` | `%s` | %s | %s |" % (rel.split("/")[-1], add,
                    ours.replace("|", "\\|"), theirs.replace("|", "\\|")))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
