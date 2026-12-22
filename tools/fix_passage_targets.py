# -*- coding: utf-8 -*-
r"""T4 修复：passage 定位符被译成中文（点进去会报 the passage "…" does not exist）。

做法：从 src/gui/quicklinks.js 的 cnNames 表建立「中文显示名 → 英文 passage 名」反向表，
把 returnTo / passageLink 目标 / jumpTo / Engine.play / nextLink / DomPassage 里的中文值改回英文。
映射不到的不动，写入 tools\passage_fix_review.json。

用法：
  python tools\fix_passage_targets.py
  python tools\fix_passage_targets.py --apply
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
QL = os.path.join(SRC, "src", "gui", "quicklinks.js")
REVIEW = os.path.join(WC, "tools", "passage_fix_review.json")

CJK = re.compile(r"[\u4e00-\u9fff]")
# cnNames 覆盖不到的（人工对照 DomPassage 名表确认）
EXTRA = {
    "计划事件": "Scheduled Event",
    "PC传闻介绍": "PC Rumor Intro",
    "接管目标": "Takeover Target",
    "地点介绍": "Terrain Intro",
    "托儿所取回变通方法": "Nursery Retrieval Workaround",
    "义体配置": "Prosthetics Configuration",
    "与邻居互动": "Neighbor Interact",
}
PAIRS = [
    re.compile(r'DomPassage\(\s*"((?:\\.|[^"\\])*)"'),
    re.compile(r'Engine\.play\(\s*"((?:\\.|[^"\\])*)"'),
    re.compile(r'nextLink\s*=\s*"((?:\\.|[^"\\])*)"'),
    re.compile(r'returnTo\s*=\s*"((?:\\.|[^"\\])*)"'),
    re.compile(r'\.jumpTo\(\s*"((?:\\.|[^"\\])*)"'),
    re.compile(r'passageLink\(\s*(?:\\.|[^,()])+,\s*"((?:\\.|[^"\\])*)"'),
]


def reverse_map():
    t = io.open(QL, encoding="utf-8", errors="ignore").read()
    m = re.search(r"const cnNames = \{(.*?)\n\t\}", t, re.S)
    body = m.group(1) if m else t
    rev = {}
    for k, v in re.findall(r'"((?:\\.|[^"\\])*)"\s*:\s*"((?:\\.|[^"\\])*)"', body):
        rev.setdefault(v, k)
    return rev


def main():
    apply = "--apply" in sys.argv
    rev = reverse_map()
    print("cnNames 反查表 %d 条" % len(rev))

    fixed, review, files = 0, [], 0
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                text = io.open(p, encoding="utf-8", errors="ignore").read()
                new = text
                hit = 0
                for rx in PAIRS:
                    for m in rx.finditer(text):
                        val = m.group(1)
                        if not val or not CJK.search(val):
                            continue
                        en = rev.get(val) or EXTRA.get(val)
                        if en:
                            new = new.replace('"%s"' % val, '"%s"' % en)
                            hit += 1
                        else:
                            review.append({"file": rel,
                                           "line": text.count("\n", 0, m.start()) + 1,
                                           "zh": val})
                if hit:
                    fixed += hit
                    files += 1
                    if apply:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(new)
    io.open(REVIEW, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"resolvable": fixed, "files": files, "review": review}, ensure_ascii=False, indent=1))
    print("可改 %d 处（%d 个文件）| 映射不到 %d 处 | %s"
          % (fixed, files, len(review), "已写入" if apply else "dry-run"))
    for r in review[:8]:
        print("  待定 %s:%d  %s" % (r["file"], r["line"], r["zh"]))


if __name__ == "__main__":
    main()
