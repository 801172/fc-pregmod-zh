# -*- coding: utf-8 -*-
r"""抽查「字面量比上游少」的文件：到底是整段文本被删，还是翻译把多句合并了。

只读：按行骨架（去中文、去空白）做 difflib 比对，统计
  * 上游有、我们没有的行（疑似丢失）
  * 我们有、上游没有的行（疑似新增/合并）
并打印前若干示例。
用法：python tools/dbg_drop.js.py <相对路径> [行数]
"""
import difflib
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
HAN = re.compile(r"[\u4e00-\u9fff]")


def sk(s):
    s = re.sub(r'"((?:[^"\\]|\\.)*)"', '""', s)
    return re.sub(r"\s+", " ", s).strip()


def main():
    rel = sys.argv[1]
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 12
    a = io.open(os.path.join(SRC, rel), encoding="utf-8", errors="ignore").read().split("\n")
    b = io.open(os.path.join(UP, rel[4:] if rel.startswith("src/") else rel),
                encoding="utf-8", errors="ignore").read().split("\n")
    sm = difflib.SequenceMatcher(None, [sk(x) for x in a], [sk(x) for x in b], autojunk=False)
    lost = added = 0
    samples = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "delete":
            lost += i2 - i1
            if len(samples) < n:
                samples.append(("我们有/上游无", i1 + 1, a[i1][:100]))
        elif tag == "insert":
            added += j2 - j1
            if len(samples) < n:
                samples.append(("上游有/我们无", j1 + 1, b[j1][:100]))
    print("%s：我们 %d 行，上游 %d 行；我们有上游无 %d 行，上游有我们无 %d 行"
          % (rel.split("/")[-1], len(a), len(b), lost, added))
    for tag, line, txt in samples:
        print("  [%s @%d] %s" % (tag, line, txt.strip()))


if __name__ == "__main__":
    main()
