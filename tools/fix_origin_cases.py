# -*- coding: utf-8 -*-
r"""回填 newSlaveIntro.js 里被译坏的 slave.origin case 值（按确定性配对结果）。

配对依据：segments.jsonl 里同一条 origin 英文原文的中文 4-gram 覆盖率 top-1/top-3
（见 tools\origin_case_top3.json），只有语义无歧义、且英文串里保留了 $He/$him 等宏的才回填。
用法：python tools\fix_origin_cases.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
INTRO = os.path.join(WC, "source", "src", "npc", "generate", "newSlaveIntro.js")
TOP3 = os.path.join(WC, "tools", "origin_case_top3.json")
REV = os.path.join(WC, "tools", "origin_case_manual.json")

# 用中文坏值里的特征片段 → 英文原文（$ 宏按游戏原样保留）
PAIRS = [
    ("逃离旧世界妓女的艰苦生活", "$He submitted to enslavement to escape the hard life of an old world whore."),
    ("生态建筑中的一名骑士", "$He used to be a Knight within your arcology, until you had $him stripped of $his title and summarily enslaved."),
    ("获得现代产前护理", "$He submitted to enslavement to get access to modern prenatal care."),
    ("更好的生存机会", "$He submitted to enslavement for a better chance at survival than $he had as a migrant."),
    ("免于饥饿", "$He begged to be enslaved to avoid starvation."),
    ("变性手术的唯一途径", "$He submitted to enslavement as $his only way to obtain surgery to transform $him into a woman."),
    ("性自由社会", "$He submitted to enslavement out of a misguided desire to join a sexually libertine society."),
    ("naïve infatuation", "$He asked to be enslaved out of a naïve infatuation with you."),
    ("希望你能善待一位女同胞", "$He asked to be enslaved in the hope you'd treat a fellow woman well."),
    ("更漂亮女人", "$He asked to be enslaved since $he felt you were $his only hope of becoming a prettier woman."),
    ("逃离无聊的生活", "$He offered $himself to you as a slave to escape a life of boredom."),
    ("街头生活危及", "$He sold $himself into slavery out of fear that life on the streets was endangering $his pregnancy."),
    ("逃离自由妓女的艰难生活", "$He offered $himself to you as a slave to escape the hard life of an old world whore."),
    ("为了逃离街头生活而自愿为奴", "$He sold $himself into slavery to escape life on the streets."),
    ("older sibling", "$He was recruited into your service by $his older sibling."),
    ("younger sibling", "$He was recruited into your service by $his younger sibling."),
    ("$his twin", "$He was recruited into your service by $his twin."),
    ("$his parent", "$He was recruited into your service by $his parent."),
    ("$his child", "$He was recruited into your service by $his child."),
]


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    t = io.open(INTRO, encoding="utf-8", errors="ignore").read()
    start = t.find("switch (slave.origin)")
    seg = t[start:start + 40000]
    bad = [m.group(1) for m in re.finditer(r'case\s+"((?:\\.|[^"\\])*)"', seg)
           if re.search(r"[\u4e00-\u9fff]", m.group(1)) or "$" in m.group(1)]
    new = t
    done, manual = [], []
    for v in bad:
        tgt = None
        for frag, en in PAIRS:
            if frag in v:
                tgt = en
                break
        if tgt:
            new = new.replace('case "%s":' % v, 'case "%s":' % esc(tgt), 1)
            done.append((v[:40], tgt[:60]))
        else:
            manual.append(v)
    print("回填 %d 条，留待人工 %d 条" % (len(done), len(manual)))
    for d in done:
        print("  %s\n    ↦ %s" % d)
    for m in manual:
        print("  [待人工] %s" % m[:70])
    io.open(REV, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"manual": manual, "applied": [d[1] for d in done]}, ensure_ascii=False, indent=1))
    if apply:
        io.open(INTRO, "w", encoding="utf-8", newline="\n").write(new)
        rc = subprocess.run(["node", "--check", INTRO], capture_output=True)
        print("已写入文件；node --check rc=%d" % rc.returncode)


if __name__ == "__main__":
    main()
