# -*- coding: utf-8 -*-
r"""用上游英文源码做「开关对齐」，恢复被译成中文的 case 值（确定性，不靠模型）。

方法：
  1. 分别解析「我们中文文件」与「上游英文文件」里的 switch 块（主体 + 有序 case 值列表）
  2. 按 (switch 主体, 序号) 配对；要求两边 case 数量相等
  3. 同位置：中文 ↔ 英文 → 得到 zh→en 词对
  4. 全局一致性检查：同一个中文值只允许映射到唯一英文值，冲突的丢弃
  5. 回填 `case "中文":` → `case "英文":`（只做 case，不动 includes），逐文件 node --check + 回滚

输出：tools\zh_en_aligned.json（词表）、tools\align_upstream_report.json（执行报告）
用法：python tools\align_upstream.py [--apply]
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
UP = os.path.join(WC, "tools", "upstream")
MAPF = os.path.join(WC, "tools", "zh_en_aligned.json")
REPORT = os.path.join(WC, "tools", "align_upstream_report.json")
CJK = re.compile(r"[\u4e00-\u9fff]")
ASCII_ONLY = re.compile(r"^[\x20-\x7e]*$")
CASE = re.compile(r'case\s+"((?:\\.|[^"\\])*)"\s*:')
SWITCH = re.compile(r"switch\s*\(\s*([^)]{1,60})\)\s*\{")


def find_switch_blocks(t):
    """返回 [(subject, [case 值, ...])]，只取 case 块内的顶层 case。"""
    out = []
    for m in SWITCH.finditer(t):
        subj = m.group(1).strip()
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
        body = t[i:j + 1]
        cases = [c.group(1) for c in CASE.finditer(body)]
        if cases:
            out.append((subj, cases, m.start()))
    return out


def normalize_subj(s):
    return re.sub(r"\s+", "", s)


def main():
    apply = "--apply" in sys.argv
    pairs = defaultdict(set)
    ok_blocks = eq_blocks = 0
    files_done = []
    for dp, dn, fn in os.walk(UP):
        for f in fn:
            if not f.endswith(".js"):
                continue
            rel = os.path.relpath(os.path.join(dp, f), UP).replace("\\", "/")
            ours_p = os.path.join(SRC, rel)
            if not os.path.exists(ours_p):
                continue
            up_t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            our_t = io.open(ours_p, encoding="utf-8", errors="ignore").read()
            up_blocks = find_switch_blocks(up_t)
            our_blocks = find_switch_blocks(our_t)
            # 用「主体 + 出现序号」配对
            up_idx = {}
            for subj, cases, pos in up_blocks:
                k = normalize_subj(subj)
                up_idx.setdefault(k, []).append(cases)
            for subj, cases, pos in our_blocks:
                k = normalize_subj(subj)
                cands = up_idx.get(k)
                if not cands:
                    continue
                for up_cases in cands:
                    if len(up_cases) != len(cases):
                        continue
                    eq_blocks += 1
                    hits = 0
                    for zh, en in zip(cases, up_cases):
                        if CJK.search(zh) and ASCII_ONLY.match(en) and en.strip():
                            pairs[zh].add(en)
                            hits += 1
                    if hits:
                        ok_blocks += 1
                    break
            files_done.append(rel)
    map_final = {}
    conflict = 0
    for zh, ens in pairs.items():
        if len(ens) == 1:
            map_final[zh] = next(iter(ens))
        else:
            conflict += 1
    print("对齐文件 %d，等长 switch 块 %d，产出中文值 %d 个（唯一映射 %d，冲突丢弃 %d）"
          % (len(files_done), eq_blocks, len(pairs), len(map_final), conflict))
    io.open(MAPF, "w", encoding="utf-8", newline="\n").write(json.dumps(map_final, ensure_ascii=False, indent=0))

    hits = touched = 0
    bad = []
    files_touched = []
    for rel in files_done:
        p = os.path.join(SRC, rel)
        s = io.open(p, encoding="utf-8", errors="ignore").read()
        orig = s
        local = 0
        for zh, en in map_final.items():
            pat = 'case "%s":' % zh
            if pat in s:
                local += s.count(pat)
                s = s.replace(pat, 'case "%s":' % en.replace("\\", "\\\\").replace('"', '\\"'))
        if s != orig:
            hits += local
            touched += 1
            files_touched.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    hits -= local
    print("回填 case %d 处 / %d 文件%s" % (hits, touched, ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:5]:
        print("  已回滚", b)
    io.open(REPORT, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "files": files_touched, "reverted": bad, "pairs": len(map_final)},
        ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
