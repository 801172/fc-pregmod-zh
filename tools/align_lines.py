# -*- coding: utf-8 -*-
r"""行级对齐：用 difflib 把「我们的中文文件」和「上游英文文件」按行配对，
把仅差一个字面量的行（case / === / includes）的中文还原成英文。

比 switch 计数对齐更稳：不要求 case 数量相等，只要整行结构一致。

输出 tools\zh_en_lines.json（词表）+ tools\align_lines_report.json
用法：python tools\align_lines.py [--apply]
"""
import difflib
import io
import json
import os
import re
import subprocess
import sys
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
_a = sys.argv[1:]
UP = (_a[_a.index("--up") + 1] if "--up" in _a else "tools")
UP = UP if os.path.isabs(UP) else os.path.join(WC, UP)
_suffix = os.path.basename(os.path.normpath(UP)).replace("upstream", "")
MAPF = os.path.join(WC, "tools", "zh_en_lines%s.json" % _suffix)
REPORT = os.path.join(WC, "tools", "align_lines_report%s.json" % _suffix)
CJK = re.compile(r"[\u4e00-\u9fff]")
ASCII = re.compile(r"^[\x20-\x7e]*$")
LIT = re.compile(r'"((?:\\.|[^"\\])*)"')
CASE_L = re.compile(r'case\s+"((?:\\.|[^"\\])*)"')
STRUCT = re.compile(r'^(.*?)"((?:\\.|[^"\\])*)"(.*)$')


def pairs_from_line(a, b):
    """两行之间只差字符串内容时，返回 (中文, 英文) 列表。"""
    out = []
    ma, mb = STRUCT.match(a.strip()), STRUCT.match(b.strip())
    if ma and mb and ma.group(1) == mb.group(1) and ma.group(3) == mb.group(3):
        x, y = ma.group(2), mb.group(2)
        if CJK.search(x) and ASCII.match(y) and y.strip():
            out.append((x, y))
            return out
    # 多重 case 行（case "a": case "b":）逐字面量配对
    la = CASE_L.findall(a)
    lb = CASE_L.findall(b)
    if la and lb and len(la) == len(lb):
        for x, y in zip(la, lb):
            if CJK.search(x) and ASCII.match(y) and y.strip():
                out.append((x, y))
    return out


def main():
    apply = "--apply" in sys.argv
    raw = defaultdict(set)
    files = []
    for dp, dn, fn in os.walk(UP):
        for f in fn:
            if not f.endswith(".js"):
                continue
            rel = os.path.relpath(os.path.join(dp, f), UP).replace("\\", "/")
            ours_p = os.path.join(SRC, rel)
            if not os.path.exists(ours_p):
                continue
            up = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read().split("\n")
            our = io.open(ours_p, encoding="utf-8", errors="ignore").read().split("\n")
            sm = difflib.SequenceMatcher(None, our, up, autojunk=False)
            n = 0
            for tag, i1, i2, j1, j2 in sm.get_opcodes():
                if tag != "replace":
                    continue
                if (i2 - i1) != (j2 - j1):
                    continue
                for k in range(i2 - i1):
                    for x, y in pairs_from_line(our[i1 + k], up[j1 + k]):
                        raw[x].add(y)
                        n += 1
            if n:
                files.append((rel, n))
    final = {}
    conflict = 0
    for x, ys in raw.items():
        if len(ys) == 1:
            final[x] = next(iter(ys))
        else:
            conflict += 1
    print("行对齐：%d 文件有差异行配对，候选中文值 %d，唯一映射 %d，冲突 %d"
          % (len(files), len(raw), len(final), conflict))
    io.open(MAPF, "w", encoding="utf-8", newline="\n").write(json.dumps(final, ensure_ascii=False, indent=0))
    hits = 0
    touched, bad = [], []
    for dp, dn, fn in os.walk(UP):
        for f in fn:
            if not f.endswith(".js"):
                continue
            rel = os.path.relpath(os.path.join(dp, f), UP).replace("\\", "/")
            p = os.path.join(SRC, rel)
            if not os.path.exists(p):
                continue
            s = io.open(p, encoding="utf-8", errors="ignore").read()
            orig = s
            loc = 0
            for zh, en in final.items():
                esc = en.replace("\\", "\\\\").replace('"', '\\"')
                for pat, rep in (('case "%s"' % zh, 'case "%s"' % esc),
                                 ('.includes("%s")' % zh, '.includes("%s")' % esc),
                                 ('=== "%s"' % zh, '=== "%s"' % esc),
                                 ('== "%s"' % zh, '== "%s"' % esc),
                                 ('startsWith("%s")' % zh, 'startsWith("%s")' % esc)):
                    c = s.count(pat)
                    if c and c <= 4:
                        s = s.replace(pat, rep)
                        loc += c
            if s != orig:
                hits += loc
                touched.append(rel)
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        hits -= loc
    print("回填 %d 处 / %d 文件%s" % (hits, len(touched), ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:5]:
        print("  已回滚", b)
    io.open(REPORT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "files": touched, "reverted": bad, "pairs": len(final)}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
