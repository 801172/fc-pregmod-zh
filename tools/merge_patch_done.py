# -*- coding: utf-8 -*-
r"""把 patch_done.jsonl 里 status=ok 的结果并回 translation/done.jsonl（后者后写覆盖先写）。

用法：
  python tools\merge_patch_done.py            # 只统计
  python tools\merge_patch_done.py --apply    # 追加进 done.jsonl
"""
import io
import json
import os
import shutil
import sys
import time

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
DONE = os.path.join(WC, "translation", "done.jsonl")
PD = os.path.join(WC, "translation", "patch_done.jsonl")


def main():
    apply = "--apply" in sys.argv
    last = {}
    n = 0
    with io.open(PD, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            o = json.loads(line)
            n += 1
            last[o["id"]] = o
    ok = {k: v for k, v in last.items() if v.get("status") == "ok" and v.get("zh")}
    rej = {k: v for k, v in last.items() if v.get("status") != "ok"}
    print("patch_done 记录 %d 条 → 唯一 id %d，其中 ok %d / rejected %d" % (n, len(last), len(ok), len(rej)))
    if not apply:
        print("dry-run，未写入")
        return
    shutil.copyfile(DONE, DONE + ".bak")
    with io.open(DONE, "a", encoding="utf-8", newline="\n") as out:
        for k, v in ok.items():
            out.write(json.dumps({"id": k, "zh": v["zh"]}, ensure_ascii=False) + "\n")
    print("已追加 %d 条到 done.jsonl（备份 done.jsonl.bak）" % len(ok))


if __name__ == "__main__":
    main()
