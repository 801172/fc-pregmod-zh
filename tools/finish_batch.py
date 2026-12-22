# -*- coding: utf-8 -*-
r"""收尾：把 patch_done 的 ok 结果并回 done → 生成 done2 → 重抽 segments2 → 回填源码。

用法：python tools\finish_batch.py [--no-apply]
"""
import os
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
TOOLS = os.path.join(WC, "tools")
PY = sys.executable


def run(args, title):
    print("\n=== %s ===" % title)
    r = subprocess.run([PY] + args, cwd=WC, capture_output=True, text=True, encoding="utf-8",
                       errors="replace")
    out = (r.stdout or "").strip().splitlines()
    for line in out[-6:]:
        print("  " + line)
    if r.returncode != 0:
        print("  [失败] rc=%d %s" % (r.returncode, (r.stderr or "")[-200:]))
    return r.returncode == 0


def main():
    no_apply = "--no-apply" in sys.argv
    run([os.path.join(TOOLS, "merge_patch_done.py"), "--apply"], "并回 done.jsonl")
    run([os.path.join(TOOLS, "patch_to_done2.py")], "生成 done2（中文 sha1 键）")
    run([os.path.join(TOOLS, "extract2.py")], "重抽 segments2")
    if not no_apply:
        run([os.path.join(TOOLS, "apply2.py"), "--src", "source"], "回填源码")
        ch = subprocess.run(["git", "--no-pager", "diff", "--name-only", "--", "source"],
                            cwd=WC, capture_output=True, text=True, encoding="utf-8", errors="replace")
        files = [f.strip() for f in (ch.stdout or "").splitlines() if f.strip().endswith(".js")]
        bad = 0
        for f in files:
            r = subprocess.run(["node", "--check", os.path.join(WC, f)],
                               capture_output=True, text=True, encoding="utf-8", errors="replace")
            if r.returncode != 0:
                bad += 1
                print("  BAD", f)
        print("\n=== 语法 ===")
        print("  检查 %d 个改动文件，失败 %d" % (len(files), bad))


if __name__ == "__main__":
    main()
