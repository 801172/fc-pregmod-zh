# -*- coding: utf-8 -*-
r"""把「反推并验证过的」中文枚举值回填成英文（只动 case/includes/clothes 比较位）。

安全闸：中文值里含 $ 的一律不碰（说明是模板串被译坏，属另一类问题）。
每个文件写完立即 node --check，失败回滚。

用法：python tools\apply_case_proposals.py [--apply]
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
PROP = os.path.join(WC, "tools", "case_map_proposals.json")
LOG = os.path.join(WC, "tools", "apply_case_report.json")
CJK = re.compile(r"[\u4e00-\u9fff]")
SKIP = ("node_modules", ".git", "devTools")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    props = json.load(io.open(PROP, encoding="utf-8"))
    m = {}
    for o in props:
        zh, en = o.get("zh"), o.get("proposal")
        if not o.get("verified") or not zh or not en:
            continue
        if "$" in zh or "$" in en or "⟦" in zh:
            continue
        if not en.strip() or CJK.search(en):
            continue
        if len(en.strip()) > 40:
            continue
        m[zh.rstrip("。.!?！？，, \t")] = en.strip()
    print("可用映射 %d 个" % len(m))
    if not m:
        return
    hits, touched, bad = 0, set(), []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in SKIP):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            s = io.open(p, encoding="utf-8", errors="ignore").read()
            orig = s
            local = 0
            for zh, en in m.items():
                for pat in ('case "%s":' % zh, '.includes("%s")' % zh,
                            'case "%s。":' % zh, 'clothes === "%s"' % zh):
                    if pat in s:
                        rep = pat.replace(zh, en)
                        cnt = s.count(pat)
                        s = s.replace(pat, rep)
                        local += cnt
            if s != orig:
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                hits += local
                touched.add(rel)
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        hits -= local
    print("回填 %d 处，涉及 %d 文件%s" % (hits, len(touched), ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:6]:
        print("  已回滚", b)
    io.open(LOG, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "files": sorted(touched), "reverted": bad, "map": m}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
