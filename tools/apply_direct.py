# -*- coding: utf-8 -*-
r"""直接回填 v2：结构式定位（不用正则转义，靠「分段顺序匹配」）。

对含 ⟦n⟧ 的旧译文：把它按占位符切成若干段，在源码里要求这些段按序出现、
段间距 ≤120 字符（中间夹的就是游戏宏：${his}、${slave.slaveName}、<span ...> 等），
替换时把夹在段之间的原文宏原样带回。

用法：
  python tools\apply_direct.py --dry-run
  python tools\apply_direct.py --apply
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
QUEUE = os.path.join(WC, "translation", "patch_queue.jsonl")
DONE = os.path.join(WC, "translation", "patch_done.jsonl")
LOG = os.path.join(WC, "tools", "apply_direct_report.json")
PH = re.compile(r"⟦\d+⟧")
SKIP = ("node_modules", ".git", "devTools")
GAP = 120


def esc_plain(s, q):
    out = []
    for ch in s:
        if ch == "\\":
            out.append("\\\\")
        elif ch == q:
            out.append("\\" + q)
        elif ch == "\n":
            out.append("\\n")
        else:
            out.append(ch)
    return "".join(out)


def variants(s):
    v = {s}
    v.add(esc_plain(s, '"'))
    v.add(esc_plain(s, "'"))
    v.add(s.replace('"', '\\"'))
    return [x for x in v if x]


def split_match(s, parts, start=0):
    """在 s 中找 parts 按序出现的位置，返回 (begin, end, macros)。"""
    first = parts[0]
    pos = s.find(first, start)
    while pos >= 0:
        i = pos + len(first)
        macs = []
        ok = True
        for p in parts[1:]:
            j = s.find(p, i, i + GAP + len(p))
            if j < 0:
                ok = False
                break
            macs.append(s[i:j])
            i = j + len(p)
        if ok:
            return pos, i, macs
        pos = s.find(first, pos + 1)
    return None, None, None


def main():
    apply = "--apply" in sys.argv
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
    exact = [dict(old=old[k], new=v) for k, v in new.items() if k in old and "⟦" not in old[k]]
    ph = [dict(old=old[k], new=v, parts=PH.split(old[k]), nparts=PH.split(v))
          for k, v in new.items() if k in old and "⟦" in old[k]]
    ph = [p for p in ph if len(p["parts"]) == len(p["nparts"])]
    print("待回填 %d 条（纯文本 %d / 含占位 %d）" % (len(exact) + len(ph), len(exact), len(ph)))

    hits = {"exact": 0, "ph": 0}
    touched = set()
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in SKIP):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            s = io.open(p, encoding="utf-8", errors="ignore").read()
            orig = s
            for it in exact:
                for q in ('"', "'"):
                    needle = esc_plain(it["old"], q)
                    repl = esc_plain(it["new"], q)
                    if needle and needle != repl and needle in s:
                        hits["exact"] += s.count(needle)
                        s = s.replace(needle, repl)
            for it in ph:
                parts = it["parts"]
                if not parts or not parts[0].strip():
                    continue
                pos = 0
                while True:
                    b, e, macs = split_match(s, parts, pos)
                    if b is None:
                        break
                    rep = it["nparts"][0]
                    for k, m in enumerate(macs):
                        rep += m + it["nparts"][k + 1]
                    s = s[:b] + rep + s[e:]
                    pos = b + len(rep)
                    hits["ph"] += 1
            if s != orig:
                touched.add(os.path.relpath(p, SRC).replace("\\", "/"))
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
    print("命中：纯文本 %d 次 / 含占位 %d 次；改动文件 %d 个" % (hits["exact"], hits["ph"], len(touched)))
    io.open(LOG, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"exact_hits": hits["exact"], "ph_hits": hits["ph"], "files": sorted(touched)},
        ensure_ascii=False, indent=1))
    if apply and touched:
        bad = 0
        for rel in sorted(touched):
            rc = subprocess.run(["node", "--check", os.path.join(SRC, rel)], capture_output=True)
            if rc.returncode != 0:
                bad += 1
                print("  BAD", rel)
        print("node --check：%d 文件，失败 %d" % (len(touched), bad))


if __name__ == "__main__":
    main()
