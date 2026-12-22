# -*- coding: utf-8 -*-
r"""字段语言一致性静态审计（不需要跑游戏、不需要模型）。

对每个被赋值/被比较的字段统计四种语言证据：
    A 赋值中文   B 赋值英文    C case/比较中文   D case/比较英文
判据：**比较语言和赋值语言必须同侧**。
   - B 明显占优（EN ≥ 3 且 EN > CN*2）但存在 A  → 「英文域里的中文赋值」= 真错嫌疑（如 legAccessory="长袜"）
   - A 占优但存在 D                              → 「中文域里的英文比较」= 真错嫌疑
   - A 与 C 同侧、B 与 D 同侧                      → 正常

输出 tools\field_lang_audit.md，源码改动前只读，不改任何文件。
用法：python tools\field_lang_audit.py
"""
import io
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
OUT = os.path.join(WC, "tools", "field_lang_audit.md")

HAN = re.compile(r"[\u4e00-\u9fff]")
SET = re.compile(r"\.([\w$]+)\s*=(?!=)(?!>)\s*\"((?:[^\"\\]|\\.)*)\"")
CASE = re.compile(r"case\s*\"((?:[^\"\\]|\\.)*)\"\s*:")
SWEXPR = re.compile(r"switch\s*\(\s*(?:[\w$]+)\s*\.\s*([\w$]+)\s*\)")
CMP = re.compile(r"\.([\w$]+)\s*(?:===|!==|==|!=)\s*\"((?:[^\"\\]|\\.)*)\"")
INC = re.compile(r"\.([\w$]+)\s*\.includes\(\s*\"((?:[^\"\\]|\\.)*)\"")


def lang(s):
    return "CN" if HAN.search(s) else "EN"


def main():
    st = defaultdict(Counter)
    where = defaultdict(lambda: defaultdict(list))   # field -> lang -> [(file:line, text)]
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
            for i, line in enumerate(lines, 1):
                for m in SET.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    L = lang(v)
                    st[fld]["assign_" + L] += 1
                    if L == "CN":
                        where[fld]["assign_CN"].append(("%s:%d" % (rel, i), v))
                for m in SWEXPR.finditer(line):
                    fld = m.group(1)
                    # 该 switch 的 case 在后续行里
                    buf = "\n".join(lines[i - 1:i + 60])
                    body = buf[buf.find("{"):]
                    for c in CASE.findall(body)[:40]:
                        st[fld]["case_" + lang(c)] += 1
                        if lang(c) == "EN":
                            where[fld]["case_EN"].append(("%s:%d" % (rel, i), c))
                for m in CMP.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    st[fld]["cmp_" + lang(v)] += 1
                    if lang(v) == "EN":
                        where[fld]["cmp_EN"].append(("%s:%d" % (rel, i), v))
                for m in INC.finditer(line):
                    fld, v = m.group(1), m.group(2)
                    st[fld]["inc_" + lang(v)] += 1

    rows_bad_cn = []   # 英文域里的中文赋值
    rows_bad_en = []   # 中文域里的英文比较
    for fld, c in st.items():
        a_cn = c.get("assign_CN", 0)
        a_en = c.get("assign_EN", 0)
        cmp_cn = c.get("case_CN", 0) + c.get("cmp_CN", 0) + c.get("inc_CN", 0)
        cmp_en = c.get("case_EN", 0) + c.get("cmp_EN", 0) + c.get("inc_EN", 0)
        if a_en >= 3 and a_en > a_cn * 2 and a_cn > 0 and cmp_en > cmp_cn:
            rows_bad_cn.append((fld, a_cn, a_en, cmp_cn, cmp_en))
        elif a_cn >= 3 and a_cn > a_en * 2 and cmp_cn > 0 and cmp_en > 0 and cmp_cn > cmp_en:
            rows_bad_en.append((fld, a_cn, a_en, cmp_cn, cmp_en))

    out = ["# 字段语言一致性审计（静态，未改任何文件）", "",
           "判据：比较语言必须与赋值语言同侧。下列两条清单是**真错嫌疑**，其余字段都同侧。", "",
           "## 一、英文域里出现的中文赋值（会写坏存档值）", ""]
    if rows_bad_cn:
        out += ["| 字段 | 中文赋值 | 英文赋值 | 中文比较 | 英文比较 |", "|---|---|---|---|---|"]
        for fld, a_cn, a_en, cc, ce in sorted(rows_bad_cn, key=lambda x: -x[1]):
            out.append("| `%s` | %d | %d | %d | %d |" % (fld, a_cn, a_en, cc, ce))
            for loc, txt in where[fld]["assign_CN"][:12]:
                out.append("|  ↳ %s | `%s` | | | |" % (loc, txt[:60].replace("|", "\\|")))
    else:
        out.append("（无）")
    out += ["", "## 二、中文域里出现的英文比较（分支永不命中）", ""]
    if rows_bad_en:
        out += ["| 字段 | 中文赋值 | 英文赋值 | 中文比较 | 英文比较 |", "|---|---|---|---|---|"]
        for fld, a_cn, a_en, cc, ce in sorted(rows_bad_en, key=lambda x: -x[3]):
            out.append("| `%s` | %d | %d | %d | %d |" % (fld, a_cn, a_en, cc, ce))
            for loc, txt in where[fld]["case_EN"][:8] + where[fld]["cmp_EN"][:8]:
                out.append("|  ↳ %s | `%s` | | | |" % (loc, txt[:60].replace("|", "\\|")))
    else:
        out.append("（无）")
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
    print("字段总数 %d" % len(st))
    print("英文域里的中文赋值：%d 个字段" % len(rows_bad_cn))
    for fld, a_cn, a_en, cc, ce in sorted(rows_bad_cn, key=lambda x: -x[1])[:14]:
        print("   %-22s 中文赋值 %3d / 英文赋值 %4d" % (fld, a_cn, a_en))
    print("中文域里的英文比较：%d 个字段" % len(rows_bad_en))
    for fld, a_cn, a_en, cc, ce in sorted(rows_bad_en, key=lambda x: -x[3])[:10]:
        print("   %-22s 中文比较 %3d / 英文比较 %3d" % (fld, cc, ce))
    print("写入", OUT)


if __name__ == "__main__":
    main()
