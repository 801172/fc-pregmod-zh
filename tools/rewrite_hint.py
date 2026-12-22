# -*- coding: utf-8 -*-
r"""带词表提示的整句重译：只针对"词级修复救不回来"的真散文段。

做法：把该段残留英文词 + 词表给的对应中文，作为硬约束塞进提示，
让模型给完整译文；仍用同一套校验（占位符/中文占比/无残留英文/长度比）。

用法：python tools\rewrite_hint.py [--limit N]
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
DONE = os.path.join(WC, "translation", "patch_done.jsonl")
GLOSS = os.path.join(WC, "tools", "word_glossary.json")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

PH = re.compile(r"⟦\d+⟧")
CJK = re.compile(r"[\u4e00-\u9fff]")
LOWER_EN = re.compile(r"\b[a-z]{4,}\b")
CODE = re.compile(r"\${|===|\bV\.|\bslave\.|\beventSlave|\bchild\.|\bcanPenetrate|"
                  r"\bhasBoth|\bappendagesEffect|\bsummaryStats|\bslaveName|\bif\s+|\belse\b|=>|\bfunction\b")
IDENT = re.compile(r"\d|_")

SYS = ("你在给《Free Cities》中文译文做最终校对。给出英文原文 EN、现有中文译文 ZH，"
       "以及必须遵守的词表。输出修订后的完整中文译文：词表里的英文词必须按词表译，"
       "其余英文专有名词（人名/地名/机构名）保留；⟦0⟧ 占位符数量与顺序不变；只输出译文。")


def ask(en, zh, hints):
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0.15, "num_predict": 1200},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "EN:\n%s\n\nZH:\n%s\n\n词表：%s"
                                     % (en, zh, "，".join("%s→%s" % h for h in hints))}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=600).read().decode("utf-8"))
    return ((d.get("message") or {}).get("content") or "").strip()


def validate(en, out):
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
    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else 200
    gloss = json.load(io.open(GLOSS, encoding="utf-8")) if os.path.exists(GLOSS) else {}
    q = [json.loads(l) for l in io.open(QUEUE, encoding="utf-8", errors="replace") if l.strip()]
    last = {}
    for l in io.open(DONE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            last[o["id"]] = o
    cand = []
    for it in q:
        r = last.get(it["id"])
        if r and r.get("status") == "ok":
            continue
        if CODE.search(it["zh"]) or CODE.search(it["en"]):
            continue
        if not LOWER_EN.search(PH.sub("", it["zh"])):
            continue
        cand.append(it)
    print("待重译的真散文段 %d 条" % len(cand))
    ok = rej = 0
    t0 = time.time()
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    for i, it in enumerate(cand[:limit], 1):
        hints = []
        for m in LOWER_EN.finditer(PH.sub("", it["zh"])):
            w = m.group(0)
            if IDENT.search(w):
                continue
            if w in gloss:
                hints.append((w, gloss[w]))
        if not hints:
            continue
        try:
            res = ask(it["en"], it["zh"], hints[:10])
        except Exception as e:
            print("ERR", it["id"], str(e)[:40])
            continue
        res = res.strip().strip("`").strip()
        probs = validate(it["en"], res)
        st = "ok" if not probs else "rejected"
        ok += st == "ok"
        rej += st != "ok"
        out.write(json.dumps({"id": it["id"], "zh": res, "status": st,
                              "problems": probs, "tag": "rewrite"}, ensure_ascii=False) + "\n")
        if i % 20 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d %.1fs/条" % (i, len(cand), ok, rej, (time.time() - t0) / i))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, rej))


if __name__ == "__main__":
    main()
