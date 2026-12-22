# -*- coding: utf-8 -*-
r"""用本地模型（Ollama，零云端额度）把「仍为中文的对象 key」映射回上游英文 key。

闭集选择题：候选集 = 上游该文件里「我们文件缺失的英文 key」（up_keys - our_en_keys），
模型只能从候选集里选，答案不在候选集内则判 rejected。这样不可能凭空造 key。

build / run / apply 三段式，逐文件 node --check，失败回滚。
用法：
  python tools\map_obj_keys_model.py build --up tools\upstream_keys
  python tools\map_obj_keys_model.py run --limit 220
  python tools\map_obj_keys_model.py apply [--dry-run]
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
QUEUE = os.path.join(TR, "objkey_queue.jsonl")
DONE = os.path.join(TR, "objkey_done.jsonl")
ANS = os.path.join(WC, "tools", "objkey_answers.json")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')

SYS = ("你是 JavaScript 代码修复助手。用户给你一个被误译成中文的对象键，"
       "以及一个候选英文键集合（来自上游英文原版）。"
       "请从候选集中选出语义与该中文键完全相同的那一个，"
       "只输出候选键原文，不要标点、不要解释、不要加引号。")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def file_pairs(rel, uptdir, skip_unmapped):
    p = os.path.join(SRC, rel)
    up = os.path.join(uptdir, rel.replace("/", os.sep))
    if not os.path.exists(p) or not os.path.exists(up):
        return None
    our = io.open(p, encoding="utf-8", errors="ignore").read()
    utext = io.open(up, encoding="utf-8", errors="ignore").read()
    our_pairs = PAIR.findall(our)
    up_pairs = PAIR.findall(utext)
    our_en_keys = {k for k, _v in our_pairs if not HAN.search(k)}
    up_keys = {k for k, _v in up_pairs if not HAN.search(k)}
    cn_keys = [(k, v) for k, v in our_pairs if HAN.search(k)]
    missing = sorted(up_keys - our_en_keys)
    return cn_keys, missing, our


def cmd_build(limit, uptdir):
    tri = json.load(io.open(TRI, encoding="utf-8"))
    rev = json.load(io.open(os.path.join(WC, "tools", "zh_to_en_reverse.json"), encoding="utf-8"))["map"]
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1
    n = 0
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for rel in sorted(files, key=lambda x: -files[x]):
            info = file_pairs(rel, uptdir, True)
            if not info:
                continue
            cn_keys, missing, _our = info
            if not missing or len(missing) > 400:
                continue
            for k, v in cn_keys:
                if rev.get(k) or (not HAN.search(v) and v.strip() in missing):
                    continue  # 已被确定性规则覆盖
                f.write(json.dumps({"file": rel, "key": k, "value": v, "cands": missing},
                                   ensure_ascii=False) + "\n")
                n += 1
                if n >= limit:
                    break
            if n >= limit:
                break
    print("对象 key 选择题队列 %d 条 → %s" % (n, QUEUE))


def ask(key, value, cands):
    user = ("中文键：%s\n值：%s\n候选英文键：\n%s\n\n只输出一个候选键原文。"
            % (key, value[:60], "\n".join("- " + c for c in cands)))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0, "num_predict": 40},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def cmd_run(limit):
    q = [json.loads(l) for l in io.open(QUEUE, encoding="utf-8") if l.strip()]
    done = {}
    if os.path.exists(DONE):
        for l in io.open(DONE, encoding="utf-8", errors="replace"):
            if l.strip():
                o = json.loads(l)
                if o.get("status") == "ok":
                    done[(o["file"], o["key"])] = o["en"]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = rej = 0
    todo = [it for it in q if (it["file"], it["key"]) not in done][:limit]
    for i, it in enumerate(todo, 1):
        try:
            raw = ask(it["key"], it["value"], it["cands"]).strip().strip("`").strip().strip('"')
        except Exception as e:
            print("ERR", it["key"][:20], str(e)[:40])
            continue
        hit = None
        if raw in it["cands"]:
            hit = raw
        else:
            for c in it["cands"]:
                if raw.lower() == c.lower():
                    hit = c
                    break
        st = "ok" if hit else "rejected"
        ok += st == "ok"
        rej += st != "ok"
        out.write(json.dumps({"file": it["file"], "key": it["key"], "en": hit,
                              "raw": raw[:60], "status": st}, ensure_ascii=False) + "\n")
        if i % 20 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, rej))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, rej))


def cmd_apply(dry):
    ans = defaultdict(dict)
    for l in io.open(DONE, encoding="utf-8", errors="replace"):
        if not l.strip():
            continue
        o = json.loads(l)
        if o.get("status") == "ok" and o.get("en"):
            ans[o["file"]][o["key"]] = o["en"]
    hits, files_fixed, bad = 0, [], []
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
        if s != orig:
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
    print("对象 key 回填 %d 处 / %d 文件%s%s"
          % (hits, len(files_fixed), ("，回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if dry else ""))


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else "build"
    limit = int(a[a.index("--limit") + 1]) if "--limit" in a else 400
    uptdir = a[a.index("--up") + 1] if "--up" in a else r"tools\upstream_keys"
    uptdir = uptdir if os.path.isabs(uptdir) else os.path.join(WC, uptdir)
    if cmd == "build":
        cmd_build(limit, uptdir)
    elif cmd == "run":
        cmd_run(limit)
    elif cmd == "apply":
        cmd_apply("--dry-run" in a)
    else:
        print("用法: map_obj_keys_model.py build|run|apply")


if __name__ == "__main__":
    main()
