# -*- coding: utf-8 -*-
r"""模型基准：同一个 prompt 集跑两个模型，比速度 + 通过率（用于决定要不要上 30b-a3b）。

用法：
  python tools\bench_model.py --model qwen3:14b --n 12
  python tools\bench_model.py --model qwen3:30b-a3b --n 12

输出：每条耗时、生成速度（chars/s、估 tok/s）、校验通过率、以及和 polish_queue 原文的对照样例。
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
PQ = os.path.join(WC, "translation", "polish_queue.jsonl")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
PH = re.compile(r"⟦\d+⟧")
CJK = re.compile(r"[\u4e00-\u9fff]")
LOWER_EN = re.compile(r"\b[a-z]{4,}\b")
NUMS = re.compile(r"[0-9]+")

SYS = ("你是《Free Cities》的中文润色作者。把中文译文改写得更露骨、更暴力、更重口，"
       "但不得改变任何事实与数字，不得改动 ⟦0⟧ 占位符，人名地名保持原样，长度不超过 1.8 倍。")


def ask(model, en, zh):
    t0 = time.time()
    body = json.dumps({"model": model, "stream": False, "think": False, "keep_alive": "5m",
                       "options": {"temperature": 0.75, "num_predict": 900},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "EN:\n%s\n\nZH:\n%s" % (en, zh)}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=900).read().decode("utf-8"))
    msg = (d.get("message") or {}).get("content") or ""
    el = time.time() - t0
    ev = d.get("eval_count") or 0
    return msg.strip(), el, ev, (d.get("eval_duration") or 0)


def validate(old, new):
    p = []
    if PH.findall(old) != PH.findall(new):
        p.append("placeholder")
    if set(NUMS.findall(old)) - set(NUMS.findall(new)):
        p.append("lost_number")
    core = PH.sub("", new)
    if len(CJK.findall(core)) / max(len(core), 1) < 0.5:
        p.append("no_chinese")
    if LOWER_EN.search(core):
        p.append("english_left")
    r = len(new) / max(len(old), 1)
    if r < 0.9 or r > 1.8:
        p.append("ratio")
    return p


def main():
    a = sys.argv[1:]
    model = a[a.index("--model") + 1] if "--model" in a else "qwen3:14b"
    n = int(a[a.index("--n") + 1]) if "--n" in a else 12
    items = [json.loads(l) for l in io.open(PQ, encoding="utf-8", errors="replace") if l.strip()][:n]
    print("模型 %s，样本 %d 条" % (model, len(items)))
    t0 = time.time()
    oks = 0
    tps = []
    for i, it in enumerate(items, 1):
        try:
            msg, el, ev, evd = ask(model, it["en"], it["zh"])
        except Exception as e:
            print("ERR", it["id"], str(e)[:60])
            continue
        probs = validate(it["zh"], msg)
        oks += not probs
        t = (ev / (evd / 1e9)) if evd else 0
        tps.append(t)
        print("  %2d/%2d %5.1f s  生成 %4.1f tok/s  %s" % (i, len(items), el, t, "OK" if not probs else "/".join(probs)))
    el = time.time() - t0
    print("\n合计 %.0f s，平均 %.1f s/条，通过 %d/%d，平均生成 %s tok/s"
          % (el, el / max(len(items), 1), oks, len(items),
             ("%.1f" % (sum(tps) / len(tps))) if tps else "-"))


if __name__ == "__main__":
    main()
