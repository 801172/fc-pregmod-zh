# -*- coding: utf-8 -*-
r"""诊断补译被拒的原因：打印英文、模型原始输出、以及每一条校验的结论。

用法：python tools\diag_translate.py [--n 5]
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
sys.path.insert(0, os.path.join(WC, "tools"))
import translate_missing as T  # noqa: E402


def main():
    n = int(sys.argv[sys.argv.index("--n") + 1]) if "--n" in sys.argv else 5
    q = {r["id"]: r for r in T.load_jsonl(T.QUEUE)}
    rejected = [o["id"] for o in T.load_jsonl(T.DONE) if o.get("status") == "rejected"]
    print("被拒 %d 条，取前 %d 条诊断" % (len(rejected), n))
    for sid in rejected[:n]:
        r = q.get(sid)
        if not r:
            continue
        en = r["en"]
        raw = T.ask("qwen3:14b", [en])
        arr = T.parse_array(raw, 1)
        z = T.norm_tokens(arr[0]) if arr else None
        print("=" * 70)
        print("EN :", en[:110].replace("\n", " "))
        print("RAW:", (raw or "")[:160].replace("\n", " "))
        if not z:
            print("  ⇒ 数组解析失败")
            continue
        need = {m.group(0) for m in T.TOK.finditer(en)}
        have = {m.group(0) for m in T.TOK.finditer(z)}
        lr = T.latin_ratio(z)
        ratio = len(z) / max(len(T.TOK.sub("", en)), 1)
        print("ZH :", z[:110])
        print("  CJK=%s  占位符 need=%s have=%s  拉丁占比=%.2f  长度比=%.2f"
              % (bool(T.CJK.search(z)), need, have, lr, ratio))


if __name__ == "__main__":
    main()
