#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""name_insert.py —— 只给缺 {{name}} 的文本补一个主语分句，其余一字不动

硬约束（校验不过就退回）：
  1) 新文本里必须有 {{name}}
  2) 原文必须是新文本的连续子串（"不动其余"的机器校验）
  3) 长度不超过 lenMax（超了自动按句读截断）
  4) 不新增该槽位的 forbidTokens
  5) 不许出现其它未声明的占位符

产物：text/inbox/namefill.<hhmmss>.jsonl（合并时覆盖旧稿）
"""
import argparse
import glob
import io
import json
import os
import re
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

SYSTEM = """你是中文情色小说的润色工。任务：给一段文本补一个"名字主语"，**其余一个字都不许改**。

规则：
1. 在最前面加一个短分句，主语必须是 {{name}}（就用这四个字符加大括号原样写），长度 6-14 字。
2. 加完之后，**把原文原封不动地接在后面**，一个字、一个标点都不许改，不许删句、不许改写、不许加第二句。
3. 不要解释，只输出 JSON 数组：[{"id":"…","zh":"…"}]"""


def load_slots():
    out = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            o = json.loads(line)
            out[o["id"]] = o
    return out


def merged_view():
    data = {}
    names = [n for n in sorted(os.listdir(INBOX)) if n.endswith(".jsonl") and not n.startswith("_")]
    names = [n for n in names if not n.startswith("polish.") and not n.startswith("namefill.")] + \
            [n for n in names if n.startswith("polish.") or n.startswith("namefill.")]
    for n in names:
        for line in io.open(os.path.join(INBOX, n), encoding="utf-8"):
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


def trim(zh, mx):
    if len(zh) <= mx:
        return zh
    seg, best = zh[:mx], -1
    for i, ch in enumerate(seg):
        if ch in "。！？；，…":
            best = i
    return seg[:best + 1] if best >= mx * 0.6 else seg


def build_user(items):
    payload = [{"id": it["id"], "zh": it["zh"], "flavor": it["tone"]} for it in items]
    return ("给下面每一条补名字主语。原文必须原样出现在你的输出里：\n"
            + json.dumps(payload, ensure_ascii=False, indent=1))


def parse(raw, wanted):
    got = []
    m = re.search(r"\[[\s\S]*\]", raw)
    if not m:
        return got
    try:
        arr = json.loads(m.group(0))
    except Exception:
        return got
    for o in arr:
        if isinstance(o, dict) and o.get("id") in wanted and isinstance(o.get("zh"), str):
            got.append({"id": o["id"], "zh": o["zh"]})
    return got


def check_one(spec, old, new):
    if "{{name}}" not in new:
        return "没有 {{name}}"
    if old not in new:
        return "原文被改写"
    extra = [p for p in re.findall(r"\{\{[^{}]*\}\}", new)
             if p not in (spec.get("placeholders") or []) and p != "{{name}}"]
    if extra:
        return "多出占位符 " + extra[0]
    for w in (spec.get("forbidTokens") or []):
        if w in new and w not in old:
            return "新增禁词 " + w
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chunk", type=int, default=6)
    ap.add_argument("--endpoint", default="http://127.0.0.1:11434/v1/chat/completions")
    ap.add_argument("--model", default="qwen3:14b")
    ap.add_argument("--temperature", type=float, default=0.5)
    ap.add_argument("--max-tokens", type=int, default=2500)
    ap.add_argument("--timeout", type=int, default=900)
    ap.add_argument("--retries", type=int, default=1)
    args = ap.parse_args()

    slots = load_slots()
    view = merged_view()
    done = set()
    for p in glob.glob(os.path.join(INBOX, "namefill.*.jsonl")):
        for line in io.open(p, encoding="utf-8"):
            line = line.strip()
            if line:
                try:
                    done.add(json.loads(line)["id"])
                except Exception:
                    pass

    todo = []
    for sid, spec in slots.items():
        if "{{name}}" not in (spec.get("placeholders") or []):
            continue
        zh = view.get(sid)
        if not isinstance(zh, str) or "{{name}}" in zh or sid in done:
            continue
        todo.append({"id": sid, "zh": zh, "tone": (spec.get("tone") or "")[:60], "spec": spec})
    print("待补名字 %d 条" % len(todo))
    if not todo:
        return 0

    out_path = os.path.join(INBOX, "namefill.%s.jsonl" % time.strftime("%H%M%S"))
    fout = io.open(out_path, "w", encoding="utf-8", newline="\n")
    ok = 0
    for i in range(0, len(todo), args.chunk):
        batch = todo[i:i + args.chunk]
        wanted = {b["id"]: b for b in batch}
        rows = []
        for attempt in range(args.retries + 1):
            if not wanted:
                break
            try:
                raw = mtr.call_model(args.endpoint, args.model,
                                     [{"role": "system", "content": SYSTEM},
                                      {"role": "user", "content": build_user(batch)}],
                                     args.timeout, args.temperature, args.max_tokens)
            except Exception as e:
                print("  请求失败：%s" % str(e)[:70])
                continue
            for g in parse(raw, wanted):
                it = wanted[g["id"]]
                zh = g["zh"].strip()
                mx = it["spec"].get("lenMax") or 200
                zh = trim(zh, mx)
                bad = check_one(it["spec"], it["zh"], zh)
                if bad:
                    print("  ✗ %s：%s" % (g["id"], bad))
                    continue
                rows.append({"id": g["id"], "zh": zh})
                ok += 1
                wanted.pop(g["id"], None)
        for r in rows:
            fout.write(json.dumps(r, ensure_ascii=False) + "\n")
        fout.flush()
        print("  进度 %d/%d 合格 %d" % (min(i + args.chunk, len(todo)), len(todo), ok))
    fout.close()
    print("补名完成：合格 %d → %s" % (ok, os.path.basename(out_path)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
