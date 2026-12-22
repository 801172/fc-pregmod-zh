# -*- coding: utf-8 -*-
r"""闭集映射：把剩余中文 case 值映射到上游英文候选中（模型只做选择题）。

流程：
  build : 从 cjk_compare_classified.json 的死判断里取中文值，配「同 switch 的上游英文候选集」
          写入 translation\case_map2_queue.jsonl
  run   : 逐条问本地模型（只输出候选之一），答案不在候选集里的一律丢弃
  apply : 回填 case "中文": → case "英文":（这些文件在上游清单内），逐文件 node --check + 回滚

用法：python tools\map_cases_by_model.py build|run|apply [--limit N] [--apply]
"""
import io
import json
import os
import re
import subprocess
import sys
import time
import urllib.request
from collections import defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream40")
CLS = os.path.join(WC, "tools", "cjk_compare_classified.json")
Q = os.path.join(WC, "translation", "case_map2_queue.jsonl")
A = os.path.join(WC, "tools", "case_map2_answers.json")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

CJK = re.compile(r"[\u4e00-\u9fff]")
ASCII = re.compile(r"^[\x20-\x7e]*$")
CASE = re.compile(r'case\s+"((?:\\.|[^"\\])*)"\s*:')
SWITCH = re.compile(r"switch\s*\(\s*([^)]{1,60})\)\s*\{")
SYS = ("你在给《Free Cities》做术语对齐。给定一个中文服装/物品名，以及一组英文原名候选，"
       "选出唯一对应的英文原名。只输出该英文原名本身，不要解释、不要改写。")


def blocks(t):
    out = []
    for m in SWITCH.finditer(t):
        subj = re.sub(r"\s+", "", m.group(1))
        i = m.end() - 1
        depth = 0
        j = i
        while j < len(t):
            if t[j] == "{":
                depth += 1
            elif t[j] == "}":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        cases = [c.group(1) for c in CASE.finditer(t[i:j + 1])]
        if cases:
            out.append((subj, cases))
    return out


def cmd_build():
    cls = json.load(io.open(CLS, encoding="utf-8"))
    dead = cls["死判断"]["all"]
    byfile = defaultdict(set)
    for h in dead:
        for x in re.findall(r'case\s+"((?:\\.|[^"\\])*)"', h["text"]) or []:
            if CJK.search(x):
                byfile[h["file"]].add(x)
    items = []
    for rel, zhs in byfile.items():
        up_p = os.path.join(UP, rel)
        if not os.path.exists(up_p):
            continue
        up = io.open(up_p, encoding="utf-8", errors="ignore").read()
        cands = set()
        for subj, cases in blocks(up):
            for c in cases:
                if ASCII.match(c) and c.strip():
                    cands.add(c)
        if not cands:
            continue
        for zh in sorted(zhs):
            items.append({"file": rel, "zh": zh, "cands": sorted(cands)[:150]})
    with io.open(Q, "w", encoding="utf-8", newline="\n") as f:
        for it in items:
            f.write(json.dumps(it, ensure_ascii=False) + "\n")
    print("闭集映射队列 %d 条（%d 文件）→ %s" % (len(items), len(byfile), Q))


def ask(zh, cands):
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0.0, "num_predict": 24},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "中文：%s\n候选：\n%s"
                                     % (zh, "\n".join("- " + c for c in cands))}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=300).read().decode("utf-8"))
    return ((d.get("message") or {}).get("content") or "").strip()


def cmd_run(limit):
    items = [json.loads(l) for l in io.open(Q, encoding="utf-8") if l.strip()][:limit]
    ans = json.load(io.open(A, encoding="utf-8")) if os.path.exists(A) else {}
    ok = 0
    t0 = time.time()
    for i, it in enumerate(items, 1):
        key = it["file"] + "|" + it["zh"]
        if key in ans:
            continue
        try:
            r = ask(it["zh"], it["cands"])
        except Exception as e:
            print("ERR", it["zh"], str(e)[:40])
            continue
        r = r.strip().strip('"').strip("`").strip()
        if r in it["cands"]:
            ans[key] = r
            ok += 1
        if i % 10 == 0:
            io.open(A, "w", encoding="utf-8", newline="\n").write(json.dumps(ans, ensure_ascii=False, indent=0))
            print("  %d/%d 命中 %d  %.1fs/条" % (i, len(items), ok, (time.time() - t0) / i))
    io.open(A, "w", encoding="utf-8", newline="\n").write(json.dumps(ans, ensure_ascii=False, indent=0))
    print("完成：答案 %d 条" % len(ans))


def cmd_apply(apply):
    ans = json.load(io.open(A, encoding="utf-8")) if os.path.exists(A) else {}
    print("可用映射 %d 条" % len(ans))
    per = defaultdict(list)
    for k, en in ans.items():
        rel, zh = k.split("|", 1)
        per[rel].append((zh, en))
    hits = touched = 0
    bad = []
    for rel, pairs in per.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        s = io.open(p, encoding="utf-8", errors="ignore").read()
        orig = s
        loc = 0
        for zh, en in pairs:
            pat = 'case "%s":' % zh
            c = s.count(pat)
            if c:
                s = s.replace(pat, 'case "%s":' % en.replace("\\", "\\\\").replace('"', '\\"'))
                loc += c
        if s != orig:
            hits += loc
            touched += 1
            if apply:
                io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                rc = subprocess.run(["node", "--check", p], capture_output=True)
                if rc.returncode != 0:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                    bad.append(rel)
                    hits -= loc
    print("回填 %d 处 / %d 文件%s" % (hits, touched, ("，回滚 %d" % len(bad)) if bad else ""))
    for b in bad[:5]:
        print("  已回滚", b)


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else "build"
    limit = int(a[a.index("--limit") + 1]) if "--limit" in a else 400
    if cmd == "build":
        cmd_build()
    elif cmd == "run":
        cmd_run(limit)
    elif cmd == "apply":
        cmd_apply("--apply" in a)


if __name__ == "__main__":
    main()
