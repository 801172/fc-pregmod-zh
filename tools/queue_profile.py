# -*- coding: utf-8 -*-
r"""统计补译队列的构成：真句子 / 代码碎片 / 短片段，并抽样看最新被拒原因。

用法：python tools\queue_profile.py [--diag 3]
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

CODE = re.compile(r"([{};]\t?|@param|@returns|\*/|/\*|=>|function\s*\(|\bvar\b|\bconst\b|\breturn\b|"
                  r"querySelector|\bswitch\b|\bcase\s|\bthis\.|\bMath\.|charAt|document\.|"
                  r"\.js\b|\bnull\b|\bundefined\b|\btrue\b|\bfalse\b)")


def is_sentence(en):
    e = en.strip()
    if not (20 <= len(e) <= 600):
        return False
    if CODE.search(e):
        return False
    if e[0].islower():
        return False  # 片段：从中词中间切开
    if not re.search(r'[.!?"\']\s*$', e):
        return False
    words = re.findall(r"[A-Za-z']{2,}", e)
    return len(words) >= 5


def main():
    q = T.load_jsonl(T.QUEUE)
    sent = [r for r in q if is_sentence(r["en"])]
    frag = len(q) - len(sent)
    print("队列 %d：像句子 %d 条 / 碎片或代码 %d 条" % (len(q), len(sent), frag))
    with io.open(os.path.join(WC, "translation", "redo_queue_prose.jsonl"), "w",
                 encoding="utf-8", newline="\n") as f:
        for r in sent:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print("已写 translation\\redo_queue_prose.jsonl")
    print("句子样张：")
    for r in sent[:5]:
        print("  ", r["en"][:90].replace("\n", " "))
    if "--diag" in sys.argv:
        n = int(sys.argv[sys.argv.index("--diag") + 1])
        rej = [o["id"] for o in T.load_jsonl(T.DONE) if o.get("status") == "rejected"][-n:]
        rows = {r["id"]: r for r in q}
        for sid in rej:
            r = rows.get(sid)
            if not r:
                continue
            en = r["en"]
            raw = T.ask("qwen3:14b", [en])
            print("=" * 60)
            print("EN :", en[:90].replace("\n", " "))
            print("RAW:", (raw or "")[:110].replace("\n", " "))


if __name__ == "__main__":
    main()
