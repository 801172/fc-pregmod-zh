# -*- coding: utf-8 -*-
"""汉化残留英文审计：找出"中文串里还夹着英文单词"的句子。

排除项（避免把代码当文本）：
  - 含编程符号：=> ; { } == != && || .push() document. window. 等
  - 只有 1–2 字的缩写（ID、UI、HP 属于常识缩写，保留不报）
  - 宏 ${...} 与 HTML 标签内部的内容

用法：
  python tools/en_residue_audit.py            # 报告 + 写 text/en_residue.json
  python tools/en_residue_audit.py --list 20  # 顺便打印前 20 条
"""
import argparse
import io
import json
import os
import re
from collections import Counter

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source", "src")
OUT = os.path.join(WC, "text", "en_residue.json")

HAN = re.compile(r"[\u4e00-\u9fff]")
LIT = re.compile(r'"((?:[^"\\]|\\.)*)"' r"|'((?:[^'\\]|\\.)*)'" r"|`((?:[^`\\]|\\.)*)`")
WORD = re.compile(r"[A-Za-z]{3,}")
MACRO = re.compile(r"\$[A-Za-z][A-Za-z0-9_]*")
TAG = re.compile(r"<[^>]+>")
CODEY = re.compile(
    r"(=>|;[^\u4e00-\u9fff]*$|\{\s*|\}\s*|==|!=|&&|\|\||\.push|\.map|\.filter|"
    r"document\.|window\.|function|return |typeof|new |\.js|\.json|http|www\.|"
    r"#\{|\.length|\.indexOf|\.split|\.join|\.replace|\\n\\t)"
)
# 允许保留的常见缩写/专名
FUNC_WORDS = set("""the and you your with of to is are was were his her she he
that this for on in it its they them their not have has had but as at be been
from by or an a will would can could should do does did who whom which what
when where why how all any more most some such no nor only own same than too
very just now then there here about into over after before under again""".split())

WHITELIST = {
    "id", "ui", "hp", "xp", "npc", "sci", "tss", "fctv", "fc", "fs", "av", "dna",
    "ceo", "mp", "sp", "cm", "kg", "ml", "l", "pc", "tv", "dj", "omer", "sat",
    "arcology", "x", "y", "z", "bdsm", "hrt", "nca", "cap", "hp", "ek",
}


def iter_literals(txt):
    """状态机扫 JS 字面量：正确按引号配对，支持 ' " ` 三种引号与转义。

    比正则可靠：正则会在 `"div", `xxx`, ["cyan"]` 这种混排处把代码当成字符串内容，
    导致 apply 时误删分隔符（见过 blackMarket.js 被回滚）。
    """
    i, n = 0, len(txt)
    while i < n:
        c = txt[i]
        if c in "'\"`":
            q = c
            start = i + 1
            j = start
            buf = []
            while j < n:
                ch = txt[j]
                if ch == "\\":
                    buf.append(txt[j:j + 2])
                    j += 2
                    continue
                if ch == q:
                    break
                buf.append(ch)
                j += 1
            if j < n:
                yield i, "".join(buf)
                i = j + 1
                continue
        # 跳过注释
        if c == "/" and i + 1 < n and txt[i + 1] == "/":
            k = txt.find("\n", i)
            i = n if k < 0 else k + 1
            continue
        if c == "/" and i + 1 < n and txt[i + 1] == "*":
            k = txt.find("*/", i + 2)
            i = n if k < 0 else k + 2
            continue
        i += 1



def audit(min_words=1, min_len=4):
    rows = []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git", "002-config")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, os.path.join(WC, "source")).replace("\\", "/")
            txt = io.open(p, encoding="utf-8", errors="ignore").read()
            for pos, s in iter_literals(txt):
                if not HAN.search(s):
                    continue
                if CODEY.search(s):
                    continue
                # 结构化代码/资源块一律不算"描述里的英文"
                if any(k in s for k in ("base64", "App.UI", "DOM.", "linkReplace",
                                        "appendNewElement", "fragment.append",
                                        "case ", "break;", "data:image", "\\n")):
                    continue
                if len(s) > 400 or "\n" in s:
                    continue
                core = MACRO.sub("", s)
                core = TAG.sub("", core)
                core = re.sub(r"\${[^}]*}", "", core)
                core = re.sub(r"[A-Za-z]{1,2}\b", "", core)
                words = [w for w in WORD.findall(core)
                         if len(w) >= min_len and w.lower() not in WHITELIST]
                if len(words) < min_words:
                    continue
                # 只保留"真的夹着英文散文"的串：至少一个英文功能词
                func = [w for w in WORD.findall(core) if w.lower() in FUNC_WORDS]
                if not func and len(words) < 3:
                    continue
                rows.append({
                    "file": rel,
                    "pos": pos,
                    "nwords": len(words),
                    "words": sorted(set(words))[:8],
                    "text": s.strip()[:200],
                })
    return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", type=int, default=0)
    ap.add_argument("--min-words", type=int, default=1)
    ap.add_argument("--min-len", type=int, default=4)
    args = ap.parse_args()

    rows = audit(args.min_words, args.min_len)
    io.open(OUT, "w", encoding="utf-8").write(
        json.dumps(rows, ensure_ascii=False, indent=1))
    print("残留英文的汉化串：%d 条 → %s" % (len(rows), OUT))
    c = Counter(r["file"] for r in rows)
    print("\n按文件 Top 20：")
    for f, n in c.most_common(20):
        print("  %4d  %s" % (n, f))
    if args.list:
        print("\n前 %d 条：" % args.list)
        for r in rows[:args.list]:
            print("  - %s | %s | %s" % (r["file"], r["words"][:4], r["text"][:100]))


if __name__ == "__main__":
    main()
