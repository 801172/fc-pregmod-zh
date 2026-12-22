# -*- coding: utf-8 -*-
r"""token 精确回填：用 segments.jsonl 的 tokens 重建「当前源码里的字面量原文」，做纯字符串替换。

为什么可靠：源码里的字面量 = 旧译文 + 宏展开（tokens），逐字相同；
所以 needle 不是猜的，而是重建出来的。替换完逐文件 node --check，失败即回滚该文件。

用法：
  python tools\apply_tokens.py --dry-run
  python tools\apply_tokens.py --apply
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
SEG = os.path.join(WC, "translation", "segments.jsonl")
QUEUE = os.path.join(WC, "translation", "patch_queue.jsonl")
DONE = os.path.join(WC, "translation", "patch_done.jsonl")
LOG = os.path.join(WC, "tools", "apply_tokens_report.json")
PH = re.compile(r"⟦(\d+)⟧")
SKIP = ("node_modules", ".git", "devTools")


def expand(text, toks):
    def rep(m):
        i = int(m.group(1))
        return toks[i] if i < len(toks) else m.group(0)
    return PH.sub(rep, text)


def variants(s):
    out = [s]
    if '"' in s:
        out.append(s.replace('"', '\\"'))
    if "'" in s:
        out.append(s.replace("'", "\\'"))
    if "\n" in s:
        out.append(s.replace("\n", "\\n"))
    return out


def main():
    apply = "--apply" in sys.argv
    toks = {}
    for l in io.open(SEG, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            toks[o["id"]] = o.get("tokens") or []
    old, new = {}, {}
    for l in io.open(QUEUE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            old[o["id"]] = o["zh"]
    for l in io.open(DONE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            if o.get("status") == "ok" and o.get("zh"):
                new[o["id"]] = o["zh"]

    pairs = []
    for k, v in new.items():
        if k not in old:
            continue
        t = toks.get(k)
        if t is None:
            continue
        o_raw = expand(old[k], t)
        n_raw = expand(v, t)
        if o_raw == n_raw or len(o_raw) < 6:
            continue
        pairs.append({"id": k, "old": o_raw, "new": n_raw})
    print("可精确回填 %d 条" % len(pairs))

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
            for it in pairs:
                for nv in variants(it["old"]):
                    if nv in s:
                        for rv in variants(it["new"]):
                            if nv != rv:
                                cnt = s.count(nv)
                                s = s.replace(nv, rv)
                                hits += cnt
                                break
                        break
            if s != orig:
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                touched.add(rel)
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
    print("命中 %d 次，改动文件 %d 个%s" % (hits, len(touched), ("，回滚 %d 个" % len(bad)) if bad else ""))
    for b in bad[:8]:
        print("  已回滚", b)
    io.open(LOG, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "files": sorted(touched), "reverted": bad}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
