#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""mod_text_fix_length.py —— 超长文本按句读截断到 lenMax

只处理「太长」的那一半；太短的交给模型重写。
就地改 text/inbox/*.jsonl（含 polish.done.jsonl）。
"""
import io
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
INBOX = os.path.join(TEXT_DIR, "inbox")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")

CUTS = "。！？；，…"


def load_slots():
    out = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            o = json.loads(line)
            out[o["id"]] = o
    return out


def trim(zh, mx):
    if len(zh) <= mx:
        return zh
    seg = zh[:mx]
    best = -1
    for i, ch in enumerate(seg):
        if ch in CUTS:
            best = i
    if best >= mx * 0.6:
        return seg[:best + 1]
    return seg


def main():
    slots = load_slots()
    names = [n for n in sorted(os.listdir(INBOX)) if n.endswith(".jsonl") and not n.startswith("_")]
    changed = 0
    touched = 0
    for n in names:
        p = os.path.join(INBOX, n)
        rows = []
        hit = False
        for raw in io.open(p, encoding="utf-8"):
            raw = raw.strip()
            if not raw:
                continue
            try:
                o = json.loads(raw)
            except Exception:
                continue
            sid, zh = o.get("id"), o.get("zh")
            spec = slots.get(sid)
            if isinstance(zh, str) and spec:
                mx = spec.get("lenMax") or 99999
                if len(zh) > mx:
                    o["zh"] = trim(zh, mx)
                    hit = True
                    changed += 1
            rows.append(json.dumps(o, ensure_ascii=False))
        if hit:
            touched += 1
            io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(rows) + "\n")
    print("截断：%d 行 / %d 文件" % (changed, touched))


if __name__ == "__main__":
    main()
