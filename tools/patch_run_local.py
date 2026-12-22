# -*- coding: utf-8 -*-
r"""T2 执行器 v3：走 Ollama 原生 /api/chat，think=False（实测 6s/条，比 OpenAI 端点快 5 倍）。

校验（任一不过即 rejected）：占位符 ⟦N⟧ 顺序与数量一致 / 中文占比 ≥0.5 /
无小写英文连续词 / 长度比 0.10~0.75。

用法：
  python tools\patch_run_local.py --limit 2500
"""
import io
import json
import os
import re
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
QUEUE = os.path.join(WC, "translation", "patch_queue.jsonl")
DONEF = os.path.join(WC, "translation", "patch_done.jsonl")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

PH = re.compile(r"⟦\d+⟧")
CJK = re.compile(r"[\u4e00-\u9fff]")
LOWER_EN = re.compile(r"\b[a-z]{4,}\b")
THINK = re.compile(r"<think(?:ing)?>.*?</think(?:ing)?>", re.S)

SYS = (
    "你是《Free Cities》PregMod 的资深本地化校对。"
    "给定英文原文 EN 和它现有的中文译文 ZH，输出修订后的中文译文，只输出译文本身。"
    "要求：修掉残留英文与错译、理顺句子、代词指向正确；"
    "⟦0⟧⟦1⟧ 占位符原样保留、位置与数量不变；人名地名专有名词保持英文；不解释、不加引号。"
)


SYS_STRICT = (
    "你是《Free Cities》PregMod 的资深本地化校对。给定英文原文 EN 和中文译文 ZH，输出修订后的中文译文。"
    "硬性要求：除人名、地名、画师名、机构名（如 Elohiem、Hippolyta Academy、Firebase）之外，"
    "译文里不允许出现任何英文单词——包括引号内的英文对话，也必须译成中文；"
    "⟦0⟧⟦1⟧ 占位符原样保留、数量与位置不变；只输出译文本身。"
)


def load_done(only_ok=False):
    d = {}
    if os.path.exists(DONEF):
        with io.open(DONEF, encoding="utf-8", errors="replace") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                try:
                    o = json.loads(line)
                    if only_ok and o.get("status") != "ok":
                        continue
                    d[o["id"]] = o
                except Exception:
                    pass
    return d


def queue(path=None):
    items = []
    with io.open(path or QUEUE, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if line:
                items.append(json.loads(line))
    return items


def ask(en, zh, sys_prompt=None):
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0.2, "num_predict": 400},
                       "messages": [{"role": "system", "content": sys_prompt or SYS},
                                    {"role": "user", "content": "EN:\n%s\n\nZH:\n%s" % (en, zh)}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as resp:
        d = json.loads(resp.read().decode("utf-8"))
    return (d.get("message") or {}).get("content") or ""


def clean(t):
    t = THINK.sub("", t or "").strip()
    if t.startswith("{") or t.startswith("["):
        m = re.search(r'"zh"\s*:\s*"(.*)"', t, re.S)
        if m:
            t = m.group(1)
    return t.strip().strip("`").strip().strip('"').strip()


def validate(en, zh, out):
    p = []
    if not out:
        return ["empty"]
    if PH.findall(en) != PH.findall(out):
        p.append("placeholder")
    core = PH.sub("", out)
    if len(CJK.findall(core)) / max(len(core), 1) < 0.5:
        p.append("no_chinese")
    if LOWER_EN.search(core):
        p.append("english_left")
    r = len(out) / max(len(en), 1)
    if r < 0.10 or r > 0.75:
        p.append("ratio")
    return p


def main():
    args = sys.argv[1:]
    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else 300
    qpath = args[args.index("--queue") + 1] if "--queue" in args else QUEUE
    sp = SYS_STRICT if "--strict" in args else SYS
    done = load_done(only_ok=("--strict" in args))
    todo = [it for it in queue(qpath) if it["id"] not in done][:limit]
    print("队列 %d，已完成 %d，本次 %d，model=%s%s"
          % (len(queue(qpath)), len(done), len(todo), MODEL, "（strict）" if "--strict" in args else ""))
    ok = rej = err = 0
    t0 = time.time()
    out = io.open(DONEF, "a", encoding="utf-8", newline="\n")
    for i, it in enumerate(todo, 1):
        res = None
        for attempt in (1, 2):
            try:
                res = clean(ask(it["en"], it["zh"], sp))
                break
            except Exception as e:
                if attempt == 2:
                    err += 1
                    print("ERR", it["id"], str(e)[:60])
        if res is None:
            continue
        probs = validate(it["en"], it["zh"], res)
        st = "ok" if not probs else "rejected"
        ok += st == "ok"
        rej += st != "ok"
        out.write(json.dumps({"id": it["id"], "zh": res, "status": st,
                              "problems": probs, "tag": it.get("tag")}, ensure_ascii=False) + "\n")
        if i % 25 == 0:
            out.flush()
            el = time.time() - t0
            print("进度 %d/%d ok=%d rejected=%d err=%d  %.1fs/条  剩余 %.1f 小时"
                  % (i, len(todo), ok, rej, err, el / i, (len(todo) - i) * el / i / 3600))
    out.close()
    print("完成 ok=%d rejected=%d err=%d" % (ok, rej, err))


if __name__ == "__main__":
    main()
