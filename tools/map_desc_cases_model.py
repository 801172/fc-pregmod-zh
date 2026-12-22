# -*- coding: utf-8 -*-
r"""单文件版：用本地模型把「switch (desc) 里仍是中文的 case」映射到上游英文 case。

候选集 = 上游同文件该 switch 块里的英文 case 字面量（闭集，答案必须在其中）。
build / run / apply 三段式，最后 node --check，失败回滚。

用法：
  python tools\map_desc_cases_model.py build
  python tools\map_desc_cases_model.py run --limit 40
  python tools\map_desc_cases_model.py apply [--dry-run]
"""
import io
import json
import os
import re
import subprocess
import sys
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
TARGET_REL = "src/descriptions/officeDescription.js"
TARGET = os.path.join(WC, "source", TARGET_REL.replace("/", os.sep))
UP = os.path.join(WC, "tools", "upstream_keys", TARGET_REL.replace("/", os.sep))
QUEUE = os.path.join(WC, "translation", "desccase_queue.jsonl")
DONE = os.path.join(WC, "translation", "desccase_done.jsonl")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

HAN = re.compile(r"[\u4e00-\u9fff]")
CASE = re.compile(r'case\s*"((?:[^"\\]|\\.)*)"\s*:')
SW = re.compile(r"switch\s*\(\s*desc\s*\)\s*\{")

SYS = ("你是代码修复助手。用户给一个被误译成中文的 case 字面量（它来自一段英文描述文本），"
       "以及候选英文 case 集合。请从候选中选出语义完全相同的那一条，"
       "只输出候选原文，不要引号、不要解释。")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def our_cases():
    t = io.open(TARGET, encoding="utf-8", errors="ignore").read()
    m = SW.search(t)
    if not m:
        return [], []
    brace = t.index("{", m.end() - 1)
    depth, i = 1, brace + 1
    while i < len(t) and depth:
        if t[i] == "{":
            depth += 1
        elif t[i] == "}":
            depth -= 1
        i += 1
    body = t[brace + 1:i - 1]
    return [c for c in CASE.findall(body)], body


def up_cases():
    if not os.path.exists(UP):
        return []
    t = io.open(UP, encoding="utf-8", errors="ignore").read()
    m = SW.search(t)
    if not m:
        return [c for c in CASE.findall(t) if not HAN.search(c)]
    brace = t.index("{", m.end() - 1)
    depth, i = 1, brace + 1
    while i < len(t) and depth:
        if t[i] == "{":
            depth += 1
        elif t[i] == "}":
            depth -= 1
        i += 1
    body = t[brace + 1:i - 1]
    return [c for c in CASE.findall(body) if not HAN.search(c)]


def ask(zh, cands):
    user = ("中文 case：%s\n候选英文 case：\n%s\n\n只输出一个候选原文。"
            % (zh, "\n".join("- " + c for c in cands)))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0, "num_predict": 60},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def cmd_build():
    ours, _ = our_cases()
    cands = up_cases()
    cn = [c for c in ours if HAN.search(c)]
    print("我们中文 case %d 条，上游英文候选 %d 条" % (len(cn), len(cands)))
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for zh in cn:
            f.write(json.dumps({"zh": zh, "cands": cands}, ensure_ascii=False) + "\n")


def cmd_run(limit):
    q = [json.loads(l) for l in io.open(QUEUE, encoding="utf-8") if l.strip()]
    done = {}
    if os.path.exists(DONE):
        for l in io.open(DONE, encoding="utf-8", errors="replace"):
            if l.strip():
                o = json.loads(l)
                if o.get("status") == "ok":
                    done[o["zh"]] = o["en"]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = rej = 0
    todo = [it for it in q if it["zh"] not in done][:limit]
    for i, it in enumerate(todo, 1):
        try:
            raw = ask(it["zh"], it["cands"]).strip().strip("`").strip().strip('"')
        except Exception as e:
            print("ERR", str(e)[:40])
            continue
        en = raw if raw in it["cands"] else None
        if not en:
            for c in it["cands"]:
                if c.lower() == raw.lower():
                    en = c
                    break
        st = "ok" if en else "rejected"
        ok += st == "ok"
        rej += st != "ok"
        out.write(json.dumps({"zh": it["zh"], "en": en, "raw": raw[:70], "status": st},
                             ensure_ascii=False) + "\n")
        if i % 10 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, rej))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, rej))


def cmd_apply(dry):
    mp = {}
    if os.path.exists(DONE):
        for l in io.open(DONE, encoding="utf-8", errors="replace"):
            if l.strip():
                o = json.loads(l)
                if o.get("status") == "ok" and o.get("en"):
                    mp[o["zh"]] = o["en"]
    orig = io.open(TARGET, encoding="utf-8", errors="ignore").read()
    s = orig
    hits = 0
    for zh, en in mp.items():
        rx = re.compile(r'case\s*"%s"\s*:' % re.escape(esc(zh)))
        if rx.search(s):
            s = rx.sub(lambda m: 'case "%s":' % esc(en), s, count=1)
            hits += 1
    print("回填 %d 处%s" % (hits, "（dry-run）" if dry else ""))
    if hits and not dry:
        io.open(TARGET, "w", encoding="utf-8", errors="replace").write(s)
        rc = subprocess.run(["node", "--check", TARGET], capture_output=True)
        if rc.returncode != 0:
            io.open(TARGET, "w", encoding="utf-8", errors="replace").write(orig)
            print("语法失败，已回滚")


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else "build"
    limit = int(a[a.index("--limit") + 1]) if "--limit" in a else 60
    if cmd == "build":
        cmd_build()
    elif cmd == "run":
        cmd_run(limit)
    elif cmd == "apply":
        cmd_apply("--dry-run" in a)


if __name__ == "__main__":
    main()
