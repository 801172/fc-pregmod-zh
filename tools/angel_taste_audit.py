#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""angel_taste_audit.py —— 扫「真天使」槽位里的血腥/重口违例，写队列

判据：
  slot 的 forbidTokens 含「血」类（天使）或 id 里带 angelTrue
  并且文本里出现 GORE 词表里的词

产物：text/angel_gore_queue.jsonl（{id, matched, level, tone}）
      纯扫描，不改任何文本。
"""
import glob
import io
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
INBOX = os.path.join(TEXT_DIR, "inbox")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")
OUT = os.path.join(TEXT_DIR, "angel_gore_queue.jsonl")

GORE = ["剥", "内脏", "骨", "尸", "胸腔", "腹腔", "眼球", "眼窝",
        "脑", "肠", "脂", "胃", "肺", "喉管", "钉穿", "贯穿", "撕开", "拆",
        "牙", "粉碎", "碾碎", "碎渣"]


def load_slots():
    out = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            o = json.loads(line)
            out[o["id"]] = o
    return out


def merged_rows():
    data = {}
    names = [n for n in sorted(os.listdir(INBOX)) if n.endswith(".jsonl") and not n.startswith("_")]
    names = [n for n in names if not n.startswith("polish.")] + [n for n in names if n.startswith("polish.")]
    for n in names:
        p = os.path.join(INBOX, n)
        for line in io.open(p, encoding="utf-8"):
            line = line.strip()
            if not line:
                continue
            try:
                o = json.loads(line)
            except Exception:
                continue
            sid, zh = o.get("id"), o.get("zh")
            if isinstance(zh, str) and sid:
                data[sid] = zh
    return data


def is_angel(spec):
    if "angelTrue" in spec["id"]:
        return True
    forb = spec.get("forbidTokens") or []
    return any(w == "血" for w in forb)


def main():
    slots = load_slots()
    rows = merged_rows()
    queue = []
    for sid, zh in rows.items():
        spec = slots.get(sid)
        if not spec or not is_angel(spec):
            continue
        hit = [w for w in GORE if w in zh]
        if hit:
            queue.append({"id": sid, "matched": hit, "level": spec["level"],
                          "tone": spec.get("tone") or ""})
    with io.open(OUT, "w", encoding="utf-8", newline="\n") as f:
        for q in queue:
            f.write(json.dumps(q, ensure_ascii=False) + "\n")
    print("真天使违例 %d 条 → %s" % (len(queue), os.path.basename(OUT)))
    for q in queue[:8]:
        print("  ", q["id"], q["matched"])


if __name__ == "__main__":
    main()
