# -*- coding: utf-8 -*-
r"""T4 修复：switch 块里「中文 case 值」与英文枚举混用（存档值是英文 → 中文 case 永不命中）。

判据：同一个 switch 块内既有纯英文 case 值、又有中文 case 值 → 不一致，属 bug。
只映射字典里能确定的值；映射不到的写入 tools\case_fix_review.json 供人工定夺。

用法：
  python tools\fix_case_values.py            # dry-run，只报告
  python tools\fix_case_values.py --apply    # 写入源码（改完必须 node --check）
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
REVIEW = os.path.join(WC, "tools", "case_fix_review.json")

CJK = re.compile(r"[\u4e00-\u9fff]")
CASE = re.compile(r'case\s+"((?:\\.|[^"\\])*)"\s*:')
SWITCH = re.compile(r"switch\s*\(")

# 中文 → 英文（只放有把握的；来源：语言文件与游戏枚举）
MAP = {
    "白人": "white", "黑人": "black", "亚洲人": "asian",
    "中东人": "middle eastern", "中东": "middle eastern",
    "拉丁裔": "latina", "拉美裔": "latina",
    "印度-雅利安人": "indo-aryan", "印度雅利安人": "indo-aryan",
    "混血": "mixed race", "混血儿": "mixed race",
    "太平洋岛民": "pacific islander",
    "南欧人": "southern european", "南欧": "southern european",
    "美洲原住民": "amerindian", "马来人": "malay", "闪米特人": "semitic",
    "挺拔": "perky", "下垂": "saggy", "朝下": "downward-facing",
    "鱼雷形": "torpedo-shaped", "间距宽": "wide-set", "球形": "spherical",
    "蓬松": "puffy", "大": "large", "小": "small", "中等": "medium",
    "无": "none", "有": "yes",
}


def blocks(text):
    """粗粒度切块：从 switch( 到下一个 switch( 或文件末尾。"""
    pos = [m.start() for m in SWITCH.finditer(text)]
    for i, p in enumerate(pos):
        end = pos[i + 1] if i + 1 < len(pos) else len(text)
        ln = text.count("\n", 0, p) + 1
        yield p, end, ln


def main():
    apply = "--apply" in sys.argv
    zmap = {}
    zpath = os.path.join(WC, "tools", "zh_en_map.json")
    if os.path.exists(zpath):
        zmap = json.load(io.open(zpath, encoding="utf-8"))
    fixed_files, review, changed_total, blocks_mixed = 0, [], 0, 0
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                p = os.path.join(dp, f)
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                text = io.open(p, encoding="utf-8", errors="ignore").read()
                edits = []
                for start, end, ln in blocks(text):
                    cases = [(m.start(), m.group(1)) for m in CASE.finditer(text, start, end)]
                    if not cases:
                        continue
                    en = [c for _, c in cases if c and not CJK.search(c)]
                    zh = [(o, c) for o, c in cases if c and CJK.search(c)]
                    if not en or not zh:
                        continue
                    blocks_mixed += 1
                    for off, val in zh:
                        tgt = MAP.get(val)
                        if not tgt:
                            cands = zmap.get(val.rstrip("。.!?！？，, \t")) or zmap.get(val) or []
                            if len(cands) == 1:
                                tgt = cands[0]
                        if tgt and tgt not in en:
                            edits.append((off, val, tgt))
                        else:
                            review.append({"file": rel, "line": text.count("\n", 0, off) + 1,
                                           "zh": val, "english_siblings": en[:8]})
                if edits:
                    new = text
                    for off, val, tgt in edits:
                        new = new.replace('case "%s":' % val, 'case "%s":' % tgt, 1)
                    changed_total += len(edits)
                    fixed_files += 1
                    if apply:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(new)
    io.open(REVIEW, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"mixed_blocks": blocks_mixed, "resolvable": changed_total, "review": review},
                   ensure_ascii=False, indent=1))
    print("混合块 %d 个 | 可确定映射 %d 处 | 需人工定夺 %d 处 | %s"
          % (blocks_mixed, changed_total, len(review), "已写入" if apply else "dry-run"))
    for r in review[:8]:
        print("  待定 %s:%d  %s  ← 同块英文值: %s" % (r["file"], r["line"], r["zh"], "/".join(r["english_siblings"][:5])))


if __name__ == "__main__":
    main()
