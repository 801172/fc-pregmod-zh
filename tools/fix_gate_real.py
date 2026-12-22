# -*- coding: utf-8 -*-
r"""门禁里两处真·断链/死判断的确定性修复。

1) src/facilities/AgentSelect.js：passageLink 目标被译成中文「特工任务场景」，
   而树里真正存在的是 "Agent Assignment Scene"（interactPassages.js / quicklinks.js）。
2) src/gui/options/options.js：用 `.includes("版本不匹配")` 判断 WebGL 报错，
   而 artJS.js 实际写入的是 "Version mismatch.\n使用游戏选项中的链接更新资源。"，
   中文串永不命中 → 改为匹配 "Version mismatch"。

用法：python tools\fix_gate_real.py [--apply]
"""
import io
import os
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")

REPL = [
    ("src/facilities/AgentSelect.js", '"特工任务场景"', '"Agent Assignment Scene"'),
    ("src/gui/options/options.js", '.includes("版本不匹配")', '.includes("Version mismatch")'),
]


def main():
    apply = "--apply" in sys.argv
    total = 0
    for rel, old, new in REPL:
        p = os.path.join(SRC, rel)
        s = io.open(p, encoding="utf-8", errors="ignore").read()
        c = s.count(old)
        if not c:
            print("  未找到：%s | %s" % (rel, old[:30]))
            continue
        total += c
        print("  替换 %d 处：%s" % (c, rel))
        if apply:
            io.open(p, "w", encoding="utf-8", errors="replace").write(s.replace(old, new))
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                print("    回滚（语法失败）：", rel)
                total -= c
    print("合计替换 %d 处%s" % (total, "" if apply else "（dry-run）"))


if __name__ == "__main__":
    main()
