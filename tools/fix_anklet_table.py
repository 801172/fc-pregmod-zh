# -*- coding: utf-8 -*-
r"""修 VectorArtJS 的 ankletArt 表：中文键 → 真实存储的英文名。

证据链：
  * `slave.legAccessory` 实际存英文名（footwear.js / childSummary.js 里有
    "friendship anklets"、"beaded anklets" … 的 switch/if 比较）；
  * VectorArtJS 的表用 `[slave.legAccessory]` 索引，键却是中文 → 该层永远不渲染；
  * 表内 11 个键与 footwear.js 的 11 个 case 是同一族的顺序枚举，数量一致可对齐。

做法：从 footwear.js 抽 `switch (slave.legAccessory)` 的 case 列表，按顺序替换表键；
对齐校验：数量相等 + 值的英文 token 与对应 case 至少有 8/11 命中，否则不动。
逐文件 node --check，失败回滚。

用法：python tools\fix_anklet_table.py [--apply]
"""
import io
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TARGET = os.path.join(SRC, "src", "art", "vector", "VectorArtJS.js")
FOOT = os.path.join(SRC, "src", "npc", "descriptions", "style", "footwear.js")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"\s*:')
SW = re.compile(r"switch\s*\(\s*slave\.legAccessory\s*\)\s*\{")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def switch_cases(path):
    t = io.open(path, encoding="utf-8", errors="ignore").read()
    m = SW.search(t)
    if not m:
        return []
    brace = t.index("{", m.end() - 1)
    depth, i = 1, brace + 1
    while i < len(t) and depth:
        if t[i] == "{":
            depth += 1
        elif t[i] == "}":
            depth -= 1
        i += 1
    body = t[brace + 1:i - 1]
    return [c for c in CASE.findall(body) if not HAN.search(c)]


def main():
    apply = "--apply" in sys.argv
    names = [c for c in switch_cases(FOOT) if "anklet" in c.lower()]
    print("footwear.js 的 legAccessory case 共 %d 个：%s" % (len(names), names[:4]))
    t = io.open(TARGET, encoding="utf-8", errors="ignore").read()
    head = t.find("ankletArt")
    if head < 0:
        print("找不到 ankletArt")
        return
    brace = t.index("{", head)
    depth, i = 1, brace + 1
    while i < len(t) and depth:
        if t[i] == "{":
            depth += 1
        elif t[i] == "}":
            depth -= 1
        i += 1
    body = t[brace + 1:i - 1]
    pairs = PAIR.findall(body)
    cn = [(k, v) for k, v in pairs if HAN.search(k)]
    print("ankletArt 中文键 %d 条" % len(cn))
    if len(cn) != len(names):
        print("数量不一致（%d vs %d），不动" % (len(cn), len(names)))
        return
    denom = lambda s: re.sub(r"[^a-z]", "", s.lower())
    score = sum(1 for (k, v), n in zip(cn, names)
                if denom(v) and denom(v) in denom(n) or denom(n) in denom(v))
    print("顺序对齐校验：%d/%d 命中" % (score, len(cn)))
    if score < 8:
        print("校验不足，不动")
        return
    s = t
    for (k, v), n in zip(cn, names):
        rx = re.compile(r'"%s"(\s*):' % re.escape(esc(k)))
        s = rx.sub(lambda m: '"%s"%s:' % (esc(n), m.group(1)), s, count=1)
    if apply:
        io.open(TARGET, "w", encoding="utf-8", errors="replace").write(s)
        rc = subprocess.run(["node", "--check", TARGET], capture_output=True)
        if rc.returncode != 0:
            io.open(TARGET, "w", encoding="utf-8", errors="replace").write(t)
            print("语法失败，已回滚")
            return
    print("ankletArt 键改英文 %d 处%s" % (len(cn), "" if apply else "（dry-run）"))


if __name__ == "__main__":
    main()
