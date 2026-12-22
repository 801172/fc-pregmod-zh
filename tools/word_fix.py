# -*- coding: utf-8 -*-
r"""词级修复：把未通过段里残留的"普通英文单词"译成中文（不动句子结构），
再把整段重新过一遍校验，通过的直接写入 patch_done（tag=wordfix）。

设计要点：
  * 只处理"真散文段"——含 ${...}、===、V.、slave. 等代码痕迹的段直接跳过（归 T1）
  * 只对"普通单词"问模型；带驼峰/下划线/数字的标识符一律跳过
  * 问法：给出该词 + 它所在的中文句子，只要求输出中文词（≤8 字）
  * 替换后必须仍然"占位符齐、无残留英文、中文占比达标"才落地

用法：python tools\word_fix.py [--limit N]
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
WORD = re.compile(r"[A-Za-z][A-Za-z'’-]{3,}")
LOWER_EN = re.compile(r"\b[a-z]{4,}\b")
CODE = re.compile(r"\${|===|\bV\.|\bslave\.|\beventSlave|\bchild\.|\bcanPenetrate|"
                  r"\bhasBoth|\bappendagesEffect|\bsummaryStats|\bslaveName|"
                  r"\bif\s+|\belse\b|=>|\bfunction\b")
IDENT = re.compile(r"^(?:\w*[A-Z]\w*)$|_|\d")

SYS = ("你在给《Free Cities》中文译文做词级校对。用户给出一个英文单词和它所在的中文句子，"
       "只需给出这个单词在这句里最自然的中文对应词（1~4 个汉字为宜），"
       "不要解释、不要改句子、不要加标点。")


def ask(word, ctx):
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0.1, "num_predict": 16},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "单词：%s\n句子：%s" % (word, ctx)}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=300).read().decode("utf-8"))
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


def load_last():
    d = {}
    for l in io.open(DONE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            d[o["id"]] = o
    return d


def main():
    args = sys.argv[1:]
    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else 200
    q = [json.loads(l) for l in io.open(QUEUE, encoding="utf-8", errors="replace") if l.strip()]
    last = load_last()
    cand = []
    for it in q:
        r = last.get(it["id"])
        if r and r.get("status") == "ok":
            continue
        zh = it["zh"]
        if CODE.search(zh) or CODE.search(it["en"]):
            continue
        if not LOWER_EN.search(PH.sub("", zh)):
            continue
        cand.append(it)
    print("可做词级修复的真散文段 %d 条" % len(cand))

    gloss = {}
    if os.path.exists(GLOSS):
        gloss = json.load(io.open(GLOSS, encoding="utf-8"))
    todo_words = []
    for it in cand:
        for m in LOWER_EN.finditer(PH.sub("", it["zh"])):
            w = m.group(0)
            if IDENT.search(w):
                continue
            if w not in gloss:
                todo_words.append((w, it["zh"]))
    todo_words = list(dict(todo_words).items())[:limit]
    print("待问词 %d 个" % len(todo_words))
    t0 = time.time()
    for i, (w, ctx) in enumerate(todo_words, 1):
        try:
            ans = ask(w, ctx[:200])
        except Exception as e:
            print("ERR", w, str(e)[:40])
            continue
        ans = ans.strip().strip('"').strip("`").strip("。")
        if ans and CJK.search(ans) and not CJK.search(w) and len(ans) <= 8:
            gloss[w] = ans
        if i % 20 == 0:
            print("  词进度 %d/%d  %.1fs/词" % (i, len(todo_words), (time.time() - t0) / i))
    io.open(GLOSS, "w", encoding="utf-8", newline="\n").write(json.dumps(gloss, ensure_ascii=False, indent=0))
    print("词表累计 %d 个" % len(gloss))

    fixed = 0
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    for it in cand:
        zh = it["zh"]
        new = zh
        for w, cn in gloss.items():
            new = re.sub(r"\b%s\b" % re.escape(w), cn, new)
        if new == zh:
            continue
        probs = validate(it["en"], new)
        if probs:
            continue
        out.write(json.dumps({"id": it["id"], "zh": new, "status": "ok",
                              "problems": [], "tag": "wordfix"}, ensure_ascii=False) + "\n")
        fixed += 1
    out.close()
    print("词级修复落地 %d 段" % fixed)


if __name__ == "__main__":
    main()
