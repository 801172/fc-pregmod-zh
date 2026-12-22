# -*- coding: utf-8 -*-
r"""B 步：art / 映射表系统化扫描（只读，先出清单不改）。

两类可疑结构：
  1. 字面量直接索引：`{ "键": "值", … }[obj.field]`
  2. 具名表 + 后置索引：`const NAME = { … };` 之后出现 `NAME[obj.field]`
若表内键含中文、且 obj.field 的赋值以英文为主（英文域），则该表键必须是英文，
否则该分支/图层永不命中。

输出 tools\art_table_scan.md
用法：python tools\art_table_scan.py
"""
import io
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "art_table_scan.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')
SETF = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')
CMPF = re.compile(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"')
DIRECT = re.compile(r"\}\s*\[\s*([\w$]+)\s*\.\s*([\w$]+)\s*\]")
NAMED = re.compile(r"(?:const|let|var)\s+([\w$]+)\s*=\s*\{")
USE = re.compile(r"([\w$]+)\s*\[\s*([\w$]+)\s*\.\s*([\w$]+)\s*\]")


def fields():
    st = defaultdict(Counter)
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
            for m in SETF.finditer(t):
                st[m.group(1)]["CN" if HAN.search(m.group(2)) else "EN"] += 1
            for m in CMPF.finditer(t):
                st[m.group(1)]["CMP_" + ("CN" if HAN.search(m.group(2)) else "EN")] += 1
    return st


def find_block(text, open_pos):
    """从 { 起始找配对 }（跳过字符串）。"""
    depth, i = 0, open_pos
    while i < len(text):
        c = text[i]
        if c in "\"'`":
            q = c
            i += 1
            while i < len(text):
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == q:
                    break
                i += 1
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return -1


def main():
    st = fields()
    rows = []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            t = io.open(p, encoding="utf-8", errors="ignore").read()
            # 1) 直接索引的表
            for m in DIRECT.finditer(t):
                obj, fld = m.group(1), m.group(2)
                head = t.rfind("{", 0, m.start())
                if head < 0:
                    continue
                end = find_block(t, head)
                pairs = PAIR.findall(t[head:end if end > 0 else m.start()])
                cn = [k for k, _v in pairs if HAN.search(k)]
                if not cn:
                    continue
                line = t.count("\n", 0, head) + 1
                s = st.get(fld, {})
                rows.append((rel, line, fld, len(cn), len(pairs),
                             s.get("EN", 0), s.get("CN", 0), "直接索引"))
            # 2) 具名表 + 后置索引
            for m in NAMED.finditer(t):
                name = m.group(1)
                head = m.end() - 1
                end = find_block(t, head)
                if end < 0:
                    continue
                pairs = PAIR.findall(t[head:end])
                cn = [k for k, _v in pairs if HAN.search(k)]
                if not cn:
                    continue
                fld = None
                for u in USE.finditer(t):
                    if u.group(1) == name:
                        fld = u.group(3)
                        break
                if not fld:
                    continue
                line = t.count("\n", 0, head) + 1
                s = st.get(fld, {})
                rows.append((rel, line, fld, len(cn), len(pairs),
                             s.get("EN", 0), s.get("CN", 0), "具名表+索引"))
    # 只保留"字段明显英文域"的
    suspicious = [r for r in rows if r[5] >= 5 and r[5] > r[6] * 2]
    suspicious.sort(key=lambda r: -(r[3]))
    print("表含中文键 %d 张；其中索引字段为英文域 %d 张" % (len(rows), len(suspicious)))
    for r in suspicious[:14]:
        print("   %-34s L%-5d 字段 %-18s 中文键 %2d/%2d  (字段 EN%d/CN%d)"
              % (r[0].split("/")[-1], r[1], r[2], r[3], r[4], r[5], r[6]))
    head = ["# art / 映射表扫描（B 步）", "",
            "判据：表键含中文，且该表按 `字段` 索引，而该字段的赋值以英文为主 → 键应为英文，否则分支/图层永不命中。", "",
            "## 可疑表（按中文键数量降序）", "",
            "| 文件 | 行 | 索引字段 | 中文键 | 总键 | 字段英文赋值 | 字段中文赋值 | 形式 |",
            "|---|---|---|---|---|---|---|---|"]
    for rel, line, fld, cn, tot, en, c2, kind in suspicious:
        head.append("| `%s` | %d | `%s` | %d | %d | %d | %d | %s |"
                    % (rel.split("/")[-1], line, fld, cn, tot, en, c2, kind))
    head += ["", "## 全部含中文键的表（含字段证据不足的）", ""]
    for rel, line, fld, cn, tot, en, c2, kind in sorted(rows, key=lambda r: -(r[3]))[:200]:
        head.append("- `%s:%d` 字段 `%s` 中文键 %d/%d（EN%d/CN%d，%s）"
                    % (rel.split("/")[-1], line, fld, cn, tot, en, c2, kind))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)


if __name__ == "__main__":
    main()
