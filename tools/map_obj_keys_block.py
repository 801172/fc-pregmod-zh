# -*- coding: utf-8 -*-
r"""对象 key 收尾（小候选集版）：用「同块内缺失的上游英文 key」当候选，让本地模型闭集选。

候选集小（同块通常 2–12 个），比之前用整文件 400 个候选准得多。
build / run / apply 三段式；逐文件 node --check，失败回滚。

用法：
  python tools\map_obj_keys_block.py build --up tools\upstream_keys
  python tools\map_obj_keys_block.py run --limit 200
  python tools\map_obj_keys_block.py apply [--dry-run]
"""
import io
import json
import os
import re
import subprocess
import sys
import urllib.request
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TR = os.path.join(WC, "translation")
TRI = os.path.join(WC, "tools", "gate_triage.json")
QUEUE = os.path.join(TR, "objkey2_queue.jsonl")
DONE = os.path.join(TR, "objkey2_done.jsonl")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')

SYS = ("你在修 JavaScript 代码里被误译成中文的对象键。给定一个中文键和它所在对象块里"
       "「上游英文原版有、但本文件缺失」的候选英文键（数量很少），"
       "从中选出语义完全相同的那一个。只输出候选键原文，不要引号、不要解释。"
       "若确实没有对应项，输出 NONE。")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def blocks(text):
    out, stack = [], []
    i, n = 0, len(text)
    while i < n:
        ch = text[i]
        if ch == "/" and i + 1 < n and text[i + 1] == "/":
            j = text.find("\n", i)
            i = n if j < 0 else j
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            j = text.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if ch in "\"'`":
            q = ch
            i += 1
            while i < n:
                if text[i] == "\\":
                    i += 2
                    continue
                if text[i] == q:
                    break
                i += 1
            i += 1
            continue
        if ch == "{":
            stack.append(i)
        elif ch == "}":
            if stack:
                st = stack.pop()
                if i - st > 2:
                    out.append((st, i + 1))
        i += 1
    return out


def load_jsonl(p):
    out = []
    if not os.path.exists(p):
        return out
    for l in io.open(p, encoding="utf-8", errors="replace"):
        if l.strip():
            try:
                out.append(json.loads(l))
            except Exception:
                pass
    return out


def cmd_build(uptdir, limit):
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1
    rows = []
    for rel in sorted(files, key=lambda x: -files[x]):
        p = os.path.join(SRC, rel)
        up = os.path.join(uptdir, rel.replace("/", os.sep))
        if not (os.path.exists(p) and os.path.exists(up)):
            continue
        ours_t = io.open(p, encoding="utf-8", errors="ignore").read()
        up_t = io.open(up, encoding="utf-8", errors="ignore").read()
        used = {k for k, _v in PAIR.findall(ours_t) if not HAN.search(k)}
        up_blocks = [(sp, [k for k, _v in PAIR.findall(up_t[sp[0]:sp[1]])]) for sp in blocks(up_t)]
        for sp in blocks(ours_t):
            keys = [k for k, _v in PAIR.findall(ours_t[sp[0]:sp[1]])]
            cn = [k for k in keys if HAN.search(k)]
            en = [k for k in keys if not HAN.search(k)]
            if not cn or not en:
                continue
            scores = [(len([k for k in en if k in b[1]]), i) for i, b in enumerate(up_blocks)]
            scores.sort(reverse=True)
            if not scores or scores[0][0] < min(2, len(en)):
                continue
            if len(scores) > 1 and scores[1][0] == scores[0][0]:
                continue      # 并列最大 → 有歧义，跳过
            up_keys = up_blocks[scores[0][1]][1]
            cands = list(dict.fromkeys(k for k in up_keys if not HAN.search(k) and k not in used))
            if not (1 <= len(cands) <= 14):
                continue
            vals = dict(PAIR.findall(ours_t[sp[0]:sp[1]]))
            for k in cn:
                rows.append({"file": rel, "key": k, "value": vals.get(k, ""),
                             "cands": cands, "en_in_block": en})
                if limit and len(rows) >= limit:
                    break
            if limit and len(rows) >= limit:
                break
        if limit and len(rows) >= limit:
            break
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print("小候选集队列 %d 条（候选 1–14）→ %s" % (len(rows), QUEUE))


def ask(key, value, cands, peers):
    user = ("中文键：%s\n它的值：%s\n同块内其它英文键：%s\n候选英文键：\n%s\n只输出一个候选键原文，或 NONE。"
            % (key, value[:50], ", ".join(peers[:6]), "\n".join("- " + c for c in cands)))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0, "num_predict": 40},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def cmd_run(limit):
    q = load_jsonl(QUEUE)
    done = {(o["file"], o["key"]): o for o in load_jsonl(DONE) if o.get("status") == "ok"}
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = rej = 0
    todo = [r for r in q if (r["file"], r["key"]) not in done][:limit]
    for i, r in enumerate(todo, 1):
        try:
            raw = ask(r["key"], r["value"], r["cands"], r["en_in_block"]).strip().strip("`").strip().strip('"')
        except Exception as e:
            print("ERR", str(e)[:40])
            continue
        hit = raw if raw in r["cands"] else None
        if not hit:
            for c in r["cands"]:
                if c.lower() == raw.lower():
                    hit = c
                    break
        st = "ok" if hit else "rejected"
        ok += st == "ok"
        rej += st != "ok"
        out.write(json.dumps({"file": r["file"], "key": r["key"], "en": hit,
                              "raw": raw[:50], "status": st}, ensure_ascii=False) + "\n")
        if i % 20 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, rej))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, rej))


def cmd_apply(dry):
    ans = defaultdict(dict)
    for o in load_jsonl(DONE):
        if o.get("status") == "ok" and o.get("en"):
            ans[o["file"]][o["key"]] = o["en"]
    hits = 0
    files_fixed, bad = [], []
    for rel, mp in ans.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        loc = 0
        for k, en in mp.items():
            rx = re.compile(r'"%s"(\s*):' % re.escape(esc(k)))
            if not rx.search(s):
                continue
            s = rx.sub(lambda m: '"%s"%s:' % (esc(en), m.group(1)), s, count=1)
            loc += 1
        if loc:
            hits += loc
            files_fixed.append(rel)
            if not dry:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    hits -= loc
                    files_fixed.remove(rel)
    print("小候选集回填 %d 处 / %d 文件%s%s"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if dry else ""))


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else "build"
    upreq = a[a.index("--up") + 1] if "--up" in a else r"tools\upstream_keys"
    updir = upreq if os.path.isabs(upreq) else os.path.join(WC, upreq)
    limit = int(a[a.index("--limit") + 1]) if "--limit" in a else 0
    if cmd == "build":
        cmd_build(updir, limit)
    elif cmd == "run":
        cmd_run(limit or 200)
    elif cmd == "apply":
        cmd_apply("--dry-run" in a)


if __name__ == "__main__":
    main()
