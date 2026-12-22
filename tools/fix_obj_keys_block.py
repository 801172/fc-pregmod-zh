# -*- coding: utf-8 -*-
r"""对象 key 收尾：按「对象块」配对缺失的上游英文 key。

思路（结构性，可复核）：
  1. 用状态机找出文件里每个对象块 {...}，块内收集 `"key": "value"` 对。
  2. 用块的「英文 key 指纹」（前 3 + 后 3 个英文 key）去上游同文件里找同一个块。
  3. 该块里：
       中文 key 数量 == 上游缺失英文 key 数量  →  按出现顺序一对一配对
       否则跳过（不猜）
  4. 配到的英文 key 必须满足：不含中文、且在我们文件里尚未被使用。
  5. 逐文件 node --check，失败回滚。

用法：python tools\fix_obj_keys_block.py [--up tools\upstream_keys] [--apply]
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
TRI = os.path.join(WC, "tools", "gate_triage.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def blocks(text):
    """返回 [(start, end)]，每个花括号块（跳过字符串与注释）。"""
    out = []
    i, n = 0, len(text)
    stack = []
    while i < n:
        ch = text[i]
        if ch == "/" and i + 1 < n and text[i + 1] == "/":
            j = text.find("\n", i)
            i = n if j < 0 else j
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            j = text.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if ch in "\"'`":
            q = ch
            i += 1
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == q:
                    break
                i += 1
            i += 1
            continue
        if ch == "{":
            stack.append(i)
        elif ch == "}":
            if stack:
                start = stack.pop()
                if i - start > 2:
                    out.append((start, i + 1))
        i += 1
    return out


def block_keys(text, span):
    pairs = PAIR.findall(text[span[0]:span[1]])
    return [k for k, _v in pairs]


def fingerprint(pairs):
    en = [k for k in pairs if not HAN.search(k)]
    if len(en) < 3:
        return None
    return tuple(en[:3]), tuple(en[-3:])


def main():
    a = sys.argv[1:]
    apply = "--apply" in a
    upreq = a[a.index("--up") + 1] if "--up" in a else r"tools\upstream_keys"
    updir = upreq if os.path.isabs(upreq) else os.path.join(WC, upreq)
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1

    hits = 0
    files_fixed, bad = [], []
    skipped_files = 0
    for rel in sorted(files, key=lambda x: -files[x]):
        p = os.path.join(SRC, rel)
        up = os.path.join(updir, rel.replace("/", os.sep))
        if not (os.path.exists(p) and os.path.exists(up)):
            skipped_files += 1
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        utext = io.open(up, encoding="utf-8", errors="ignore").read()
        s = orig
        used = {k for k, _v in PAIR.findall(orig) if not HAN.search(k)}

        up_blocks = []
        for sp in blocks(utext):
            pairs = block_keys(utext, sp)
            fp = fingerprint(pairs)
            if fp:
                up_blocks.append((sp, pairs, fp))

        loc = 0
        for sp in blocks(orig):
            ours = block_keys(orig, sp)
            cn = [k for k in ours if HAN.search(k)]
            if not cn:
                continue
            fp = fingerprint(ours)
            if not fp:
                continue
            match = [b for b in up_blocks if b[2] == fp]
            if len(match) != 1:
                continue
            up_pairs = match[0][1]
            missing = [k for k in up_pairs if not HAN.search(k) and k not in used]
            missing = list(dict.fromkeys(missing))          # 保序去重
            if len(missing) != len(cn):
                continue
            for k_cn, k_en in zip(cn, missing):
                rx = re.compile(r'"%s"(\s*):' % re.escape(esc(k_cn)))
                if not rx.search(s):
                    loc -= 1
                    break
                s = rx.sub(lambda m: '"%s"%s:' % (esc(k_en), m.group(1)), s, count=1)
                used.add(k_en)
                loc += 1
        if loc > 0:
            hits += loc
            files_fixed.append(rel)
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    hits -= loc
                    files_fixed.remove(rel)
    print("对象块级配对修复 %d 处 / %d 文件%s%s；无上游文件 %d"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if not apply else "", skipped_files))


if __name__ == "__main__":
    main()
