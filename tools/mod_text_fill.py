#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""mod_text_fill.py —— 只补「还没写」的槽位（读 slots.jsonl，写 inbox/fill.partN.jsonl）

用法：
  python tools\\mod_text_fill.py --chunk 4
  python tools\\mod_text_fill.py --chunk 4 --limit 20
"""
import argparse
import glob
import io
import json
import os
import sys
import time

sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import mod_text_run as mtr  # noqa: E402

ROOT = os.path.dirname(HERE)
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
INBOX = os.path.join(TEXT_DIR, "inbox")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chunk", type=int, default=4)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--endpoint", default="http://127.0.0.1:11434/v1/chat/completions")
    ap.add_argument("--model", default="qwen3:14b")
    ap.add_argument("--timeout", type=int, default=1200)
    ap.add_argument("--temperature", type=float, default=0.85)
    ap.add_argument("--max-tokens", type=int, default=3000)
    ap.add_argument("--retries", type=int, default=1)
    args = ap.parse_args()

    slots = []
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            slots.append(json.loads(line))
    have = set()
    for p in glob.glob(os.path.join(INBOX, "*.jsonl")):
        if os.path.basename(p).startswith("_"):
            continue
        for line in io.open(p, encoding="utf-8"):
            line = line.strip()
            if not line:
                continue
            try:
                o = json.loads(line)
            except Exception:
                continue
            if o.get("id") and o.get("zh"):
                have.add(o["id"])
    todo = [s for s in slots if s["id"] not in have]
    if args.limit:
        todo = todo[:args.limit]
    print("还缺 %d 条" % len(todo))
    if not todo:
        return 0

    system = mtr.load_prompt()
    os.makedirs(INBOX, exist_ok=True)
    out_path = os.path.join(INBOX, "fill.%s.jsonl" % time.strftime("%H%M%S"))
    fout = io.open(out_path, "w", encoding="utf-8", newline="\n")
    ok = 0
    for i in range(0, len(todo), args.chunk):
        chunk = todo[i:i + args.chunk]
        wanted = {c["id"] for c in chunk}
        rows = []
        for attempt in range(args.retries + 1):
            try:
                raw = mtr.call_model(args.endpoint, args.model, mtr.build_messages(system, chunk),
                                     args.timeout, args.temperature, args.max_tokens)
            except Exception as e:
                print("  请求失败：%s" % str(e)[:80])
                continue
            got, _ = mtr.parse_output(raw, wanted)
            for g in got:
                if g["id"] not in wanted:
                    continue
                rows.append({"id": g["id"], "zh": g["zh"]})
                wanted.discard(g["id"])
            if not wanted:
                break
        for r in rows:
            fout.write(json.dumps(r, ensure_ascii=False) + "\n")
        fout.flush()
        ok += len(rows)
        print("  %d/%d 写成 %d" % (min(i + args.chunk, len(todo)), len(todo), len(rows)))
    fout.close()
    print("本轮补写 %d 条 → %s" % (ok, os.path.basename(out_path)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
