# -*- coding: utf-8 -*-
r"""字面量索引快照 / 校验 —— 防止「做 mod」把汉化流水线的位置对齐搞乱。

为什么需要：
    宏重写队列、状态值还原、对象 key 还原，全部依赖「同文件第 k 个字符串字面量」
    这个位置对齐。任何新增/删除字符串字面量（写 mod、改剧情、手改文案）都会让 k 整体
    错位，回填就会打到别的字面量上。

用法：
    python tools\literal_index_snapshot.py snap     # 建基线（当前源码）
    python tools\literal_index_snapshot.py verify    # 校验现在是否还和基线一致
"""
import hashlib
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
SNAP = os.path.join(WC, "translation", "literal_index.json")
QUEUE = os.path.join(WC, "translation", "macro_queue.jsonl")

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')


def js_files():
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if f.endswith(".js"):
                yield os.path.join(dp, f)


def fingerprint(p):
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    lits = LIT.findall(t)
    h = hashlib.sha1("\x00".join(lits).encode("utf-8", "replace")).hexdigest()[:16]
    return len(lits), h


def which_files():
    if os.path.exists(QUEUE):
        fs = set()
        for l in io.open(QUEUE, encoding="utf-8"):
            l = l.strip()
            if l:
                fs.add(json.loads(l)["file"])
        if fs:
            return fs
    return None


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else "verify"
    only = which_files()
    cur = {}
    for p in js_files():
        rel = os.path.relpath(p, SRC).replace("\\", "/")
        if only and rel not in only:
            continue
        n, h = fingerprint(p)
        cur[rel] = [n, h]
    if cmd == "snap":
        os.makedirs(os.path.dirname(SNAP), exist_ok=True)
        io.open(SNAP, "w", encoding="utf-8", newline="\n").write(
            json.dumps(cur, ensure_ascii=False, indent=0, sort_keys=True))
        print("基线已建：%d 个文件 → %s" % (len(cur), SNAP))
        if only:
            print("范围：宏重写队列涉及的 %d 个文件" % len(only))
        return 0
    if not os.path.exists(SNAP):
        print("没有基线，先跑 snap")
        return 2
    base = json.load(io.open(SNAP, encoding="utf-8"))
    diff = []
    for rel, (n, h) in base.items():
        if rel not in cur:
            diff.append((rel, "文件消失", base[rel][0], 0))
        elif cur[rel][1] != h:
            diff.append((rel, "字面量变动", base[rel][0], cur[rel][0]))
    if not diff:
        print("校验通过：%d 个文件字面量顺序与数量未变，宏重写回填安全。" % len(base))
        return 0
    print("发现 %d 个文件字面量已变动 —— 此时回填会错位，先处理：" % len(diff))
    for rel, why, was, now in diff:
        print("  [%s] %s  字面量 %d → %d" % (why, rel, was, now))
    return 1


if __name__ == "__main__":
    sys.exit(main())
