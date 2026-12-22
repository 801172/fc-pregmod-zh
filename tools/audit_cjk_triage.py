# -*- coding: utf-8 -*-
r"""审计 v2：把「中文比较」按被比较的变量归类，输出可直接派工的清单。

对每处命中：取命中点前 80 字符，抽出左侧表达式（如 slave.clothes、slave.origin、
switch (slave.origin) 的 subject），统计各变量的中文比较次数。

输出 tools\cjk_compare_triage.json
用法：python tools\audit_cjk_compare.py --triage
"""
import io
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "cjk_compare_triage.json")
CJK = r"[\u4e00-\u9fff]"
EQ = re.compile(r'(?:===|!==|==|!=)\s*(?:"%s|`%s|\'%s)' % (CJK, CJK, CJK))
INC = re.compile(r'\.(?:includes|indexOf|startsWith)\(\s*"%s' % CJK)
CASE = re.compile(r'case\s+"%s' % CJK)
SKIP = ("node_modules", ".git", "devTools", "devNotes")
IDENT = re.compile(r'(?:this\.)?[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*(?:\[\w+\])?)+')


def ctx_var(t, pos):
    pre = t[max(0, pos - 90):pos]
    m = None
    for m2 in IDENT.finditer(pre):
        m = m2
    return m.group(0) if m else ("<switch>" if "switch" in pre else "<expr>")


def main():
    triage = defaultdict(lambda: {"count": 0, "samples": [], "files": Counter()})
    total = 0
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            if any(x in dp for x in SKIP):
                continue
            for f in fn:
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                t = io.open(p, encoding="utf-8", errors="ignore").read()
                for rx in (EQ, INC, CASE):
                    for m in rx.finditer(t):
                        total += 1
                        v = ctx_var(t, m.start())
                        key = v.split(".")[0] + ".*" if v.count(".") >= 1 else v
                        d = triage[key]
                        d["count"] += 1
                        d["files"][rel] += 1
                        if len(d["samples"]) < 3:
                            d["samples"].append(t[m.start():m.start() + 48].replace("\n", " "))
    out = {k: {"count": v["count"], "files": v["files"].most_common(3), "samples": v["samples"]}
           for k, v in sorted(triage.items(), key=lambda kv: -kv[1]["count"])}
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(out, ensure_ascii=False, indent=1))
    print("中文比较合计 %d 处，按变量归类：" % total)
    for k, v in list(out.items())[:12]:
        print("  %-24s %-5d 热点=%s" % (k, v["count"], v["files"][0][0].split("/")[-1] if v["files"] else ""))
        if v["samples"]:
            print("      例: %s" % v["samples"][0][:60])


if __name__ == "__main__":
    main()
