# -*- coding: utf-8 -*-
r"""补漏：按 switch 内的「英文锚点 + 间隙等长」把剩余中文 case 对齐到上游英文值。

场景：整个 switch 被整体译过（如衣物名单），行级 difflib 因块太大失配。
做法：
  1. 取同一个 switch（主体相同）在我们的文件与上游文件里的 case 序列
  2. 用 LCS 找出两边都有的英文值（锚点）
  3. 锚点之间若「两侧间隙长度相同」，则按位置把中文 ↔ 英文配对
  4. 全局一致性（唯一映射）后回填，逐文件 node --check + 回滚

用法：python tools\align_switch_gap.py --up tools\upstream40 [--apply]
"""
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
UP = _a[_a.index("--up") + 1] if "--up" in _a else "upstream40"
UP = UP if os.path.isabs(UP) else os.path.join(WC, UP)
MAPF = os.path.join(WC, "tools", "zh_en_gap.json")
CJK = re.compile(r"[\u4e00-\u9fff]")
ASCII = re.compile(r"^[\x20-\x7e]*$")
CASE = re.compile(r'case\s+"((?:\\.|[^"\\])*)"\s*:')
SWITCH = re.compile(r"switch\s*\(\s*([^)]{1,60})\)\s*\{")


def blocks(t):
    out = []
    for m in SWITCH.finditer(t):
        subj = re.sub(r"\s+", "", m.group(1))
        i = m.end() - 1
        depth = 0
        j = i
        while j < len(t):
            if t[j] == "{":
                depth += 1
            elif t[j] == "}":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        cases = []
        depth2 = 0
        k = i
        while k < j:
            ch = t[k]
            if ch == "{":
                depth2 += 1
            elif ch == "}":
                depth2 -= 1
            elif depth2 == 1 and t.startswith("case", k) and (k == 0 or not t[k - 1].isalnum()):
                m2 = CASE.match(t, k)
                if m2:
                    cases.append(m2.group(1))
            k += 1
        if cases:
            out.append((subj, cases))
    return out


def lcs_anchors(our, up):
    """返回两边都出现且顺序一致的最长英文值序列（按值相等）。"""
    # 简单 DP LCS
    n, m = len(our), len(up)
    if n * m > 4_000_000:
        return []
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if our[i] == up[j] and not CJK.search(our[i]):
                dp[i][j] = dp[i + 1][j + 1] + 1
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
    a, b = [], []
    i = j = 0
    while i < n and j < m:
        if our[i] == up[j] and not CJK.search(our[i]) and dp[i][j] == dp[i + 1][j + 1] + 1:
            a.append(i)
            b.append(j)
            i += 1
            j += 1
        elif dp[i + 1][j] >= dp[i][j + 1]:
            i += 1
        else:
            j += 1
    return list(zip(a, b))


def main():
    apply = "--apply" in sys.argv
    raw = defaultdict(set)
    pairs = 0
    for dp, dn, fn in os.walk(UP):
        for f in fn:
            if not f.endswith(".js"):
                continue
            rel = os.path.relpath(os.path.join(dp, f), UP).replace("\\", "/")
            p = os.path.join(SRC, rel)
            if not os.path.exists(p):
                continue
            up = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            our = io.open(p, encoding="utf-8", errors="ignore").read()
            ub = defaultdict(list)
            for subj, cases in blocks(up):
                ub[subj].append(cases)
            for subj, cases in blocks(our):
                if not any(CJK.search(c) for c in cases):
                    continue
                for ucases in ub.get(subj, []):
                    anchors = lcs_anchors(cases, ucases)
                    if len(anchors) < 3:
                        continue
                    pts = [(-1, -1)] + anchors + [(len(cases), len(ucases))]
                    for (i1, j1), (i2, j2) in zip(pts, pts[1:]):
                        gap_o = cases[i1 + 1:i2]
                        gap_u = ucases[j1 + 1:j2]
                        if len(gap_o) != len(gap_u):
                            continue
                        for x, y in zip(gap_o, gap_u):
                            if CJK.search(x) and ASCII.match(y) and y.strip():
                                raw[x].add(y)
                                pairs += 1
                    break
    final = {k: next(iter(v)) for k, v in raw.items() if len(v) == 1}
    print("间隙对齐：候选对 %d，中文值 %d，唯一映射 %d，冲突 %d"
          % (pairs, len(raw), len(final), sum(1 for v in raw.values() if len(v) > 1)))
    io.open(MAPF, "w", encoding="utf-8", newline="\n").write(json.dumps(final, ensure_ascii=False, indent=0))
    hits = touched = 0
    bad = []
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
                pat = 'case "%s":' % zh
                c = s.count(pat)
                if c and c <= 8:
                    s = s.replace(pat, 'case "%s":' % en.replace("\\", "\\\\").replace('"', '\\"'))
                    loc += c
            if s != orig:
                hits += loc
                touched += 1
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        hits -= loc
    print("回填 %d 处 / %d 文件%s" % (hits, touched, ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:5]:
        print("  已回滚", b)


if __name__ == "__main__":
    main()
