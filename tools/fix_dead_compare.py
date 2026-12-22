# -*- coding: utf-8 -*-
r"""修「死判断」：把死判断里的中文 case/比较值回填成英文（只在有确定性映射时动手）。

映射来源：
  1. tools\zh_en_map.json（衣物表 .set("英文",{name:"中文"}) + slaveSummaryData 等）
  2. 本脚本内置 EXTRA（今晚人工确认过的少量常见衣物名）

安全闸：每个文件写完 node --check，失败回滚；值里含 $ 或 ⟦ 的一律跳过。

用法：python tools\fix_dead_compare.py [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
CLS = os.path.join(WC, "tools", "cjk_compare_classified.json")
MAPF = os.path.join(WC, "tools", "zh_en_map.json")
LOG = os.path.join(WC, "tools", "dead_compare_fix_report.json")
CJK = re.compile(r"[\u4e00-\u9fff]")
CASE = re.compile(r'case\s+"((?:\\.|[^"\\])*)"')
EQ = re.compile(r'(?:===|!==|==|!=)\s*"((?:\\.|[^"\\])*)"')
EXTRA = {
    "一件侍女礼服": "a servant's dress",
    "晚礼服": "evening gown",
    "一件孕妇裙": "a maternity dress",
    "一套兔女郎服装": "a bunny girl outfit",
    "性感女仆装": "sexy maid costume",
    "性感护士装": "sexy nurse costume",
    "一套性感的服装": "a sexy outfit",
    "一套傻瓜装": "a silly outfit",
    "哥特洛丽塔连衣裙": "a gothic lolita dress",
    "一件吊带裙": "a slip dress",
    "一条迷你裙": "a mini dress",
    "一件奴隶长袍": "a slave robe",
    "有吸引力的内衣": "attractive lingerie",
    "性感珠宝": "sexy jewelry",
    "性感的职业装": "sexy business attire",
}


def main():
    apply = "--apply" in sys.argv
    dead = json.load(io.open(CLS, encoding="utf-8"))["死判断"]["all"]
    zmap = json.load(io.open(MAPF, encoding="utf-8"))
    values = set()
    for h in dead:
        for m in CASE.finditer(h["text"]):
            if CJK.search(m.group(1)):
                values.add(m.group(1))
        for m in EQ.finditer(h["text"]):
            if CJK.search(m.group(1)):
                values.add(m.group(1))
    print("死判断样本里出现的中文值 %d 个" % len(values))
    mapping = {}
    for v in values:
        if "$" in v or "⟦" in v:
            continue
        cands = zmap.get(v) or zmap.get(v.rstrip("。.!?！？，, \t")) or []
        if len(cands) == 1:
            mapping[v] = cands[0]
        elif v in EXTRA:
            mapping[v] = EXTRA[v]
    print("可确定性回填 %d 个值" % len(mapping))
    hits, touched, bad = 0, set(), []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("node_modules", ".git", "devTools", "devNotes")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            s = io.open(p, encoding="utf-8", errors="ignore").read()
            orig = s
            local = 0
            for zh, en in mapping.items():
                pat = 'case "%s":' % zh
                if pat in s:
                    local += s.count(pat)
                    s = s.replace(pat, 'case "%s":' % en.replace("\\", "\\\\").replace('"', '\\"'))
            if s != orig:
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                touched.add(rel)
                hits += local
                if apply:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                        bad.append(rel)
                        hits -= local
    print("回填 %d 处 / %d 文件%s" % (hits, len(touched), ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:5]:
        print("  已回滚", b)
    io.open(LOG, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "files": sorted(touched), "reverted": bad, "mapping": mapping}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
