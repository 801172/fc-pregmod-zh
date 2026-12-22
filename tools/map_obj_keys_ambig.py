# -*- coding: utf-8 -*-
r"""对象 key 收尾（歧义集版）：候选 = 上游里「反向翻译等于该中文键」的那几个英文 key。

前两轮已用掉：唯一反向映射、值配对、ASCII 值规则、整文件候选、块内候选。
本轮针对剩下的「同义候选 2 个以上」情形：候选通常 2–5 个，模型闭集选择，答案必须在候选内。

build / run / apply；逐文件 node --check，失败回滚。
用法：
  python tools\map_obj_keys_ambig.py build --up tools\upstream_keys
  python tools\map_obj_keys_ambig.py run --limit 200
  python tools\map_obj_keys_ambig.py apply [--dry-run]
  python tools\map_obj_keys_ambig.py report            # 无法映射清单 → tools\objkey_residual.md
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
REV = os.path.join(WC, "tools", "zh_to_en_reverse.json")
QUEUE = os.path.join(TR, "objkey3_queue.jsonl")
DONE = os.path.join(TR, "objkey3_done.jsonl")
REPORT = os.path.join(WC, "tools", "objkey_residual.md")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

HAN = re.compile(r"[\u4e00-\u9fff]")
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')

SYS = ("你在修 JavaScript 里被误译成中文的对象键。候选英文键都是同一中文的合理英文写法，"
       "请选出与给定中文键语义完全相同、且最可能是原版所用的那一个（通常键名短小、小写开头）。"
       "只输出候选键原文；都不合适就输出 NONE。")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def norm(s):
    s = s.strip()
    while s and (s[-1] in "。.，, ") :
        s = s[:-1]
    return re.sub(r"\s+", "", s).lower()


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


def residual_targets(updir):
    """返回 [(rel, key, value, file_cands)]，只含仍未修的。"""
    rev = json.load(io.open(REV, encoding="utf-8"))["map"]
    norm_idx = defaultdict(set)
    for zh, en in rev.items():
        if HAN.search(zh) and en:
            norm_idx[norm(zh)].add(en)
    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = defaultdict(int)
    for r in tri["buckets"].get("未知-对象key", []):
        files[r["file"]] += 1
    out = []
    for rel in files:
        p = os.path.join(SRC, rel)
        up = os.path.join(updir, rel.replace("/", os.sep))
        if not os.path.exists(p):
            continue
        pairs = PAIR.findall(io.open(p, encoding="utf-8", errors="ignore").read())
        cn = [(k, v) for k, v in pairs if HAN.search(k)]
        up_keys = set()
        if os.path.exists(up):
            up_keys = {k for k, _v in PAIR.findall(io.open(up, encoding="utf-8", errors="ignore").read())
                       if not HAN.search(k)}
        for k, v in cn:
            cands = sorted(c for c in norm_idx.get(norm(k), set())
                           if not up_keys or c in up_keys)
            out.append((rel, k, v, cands, bool(up_keys)))
    return out


def cmd_build(updir, limit):
    rows = []
    for rel, k, v, cands, has_up in residual_targets(updir):
        if not (2 <= len(cands) <= 8):
            continue
        rows.append({"file": rel, "key": k, "value": v, "cands": cands})
        if limit and len(rows) >= limit:
            break
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print("歧义候选队列 %d 条 → %s" % (len(rows), QUEUE))


def ask(key, value, cands):
    user = "中文键：%s\n它的值：%s\n候选：\n%s\n只输出一个候选原文或 NONE。" % (
        key, value[:50], "\n".join("- " + c for c in cands))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0, "num_predict": 30},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def cmd_run(limit):
    q = load_jsonl(QUEUE)
    done = {(o["file"], o["key"]) for o in load_jsonl(DONE) if o.get("status") == "ok"}
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = rej = 0
    todo = [r for r in q if (r["file"], r["key"]) not in done][:limit]
    for i, r in enumerate(todo, 1):
        try:
            raw = ask(r["key"], r["value"], r["cands"]).strip().strip("`").strip().strip('"')
        except Exception as e:
            print("ERR", str(e)[:40])
            continue
        hit = raw if raw in r["cands"] else None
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
    print("歧义集回填 %d 处 / %d 文件%s%s"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if dry else ""))


def cmd_report(updir):
    rows = residual_targets(updir)
    out = ["# 对象 key 残余清单（无法唯一映射）", "",
           "共 %d 条。每条的候选与判定依据如下。" % len(rows), "",
           "| 文件 | 中文 key | 值 | 候选数 | 上游有该文件 |", "|---|---|---|---|---|"]
    cnt = defaultdict(int)
    for rel, k, v, cands, has_up in rows:
        kind = "候选0-上游无正文" if not has_up else ("候选0-无同义" if not cands else "候选%d-歧义" % len(cands))
        cnt[kind] += 1
        out.append("| `%s` | %s | %s | %d | %s |"
                   % (rel.split("/")[-1], k[:40].replace("|", "\\|"),
                      v[:34].replace("|", "\\|"), len(cands), "是" if has_up else "否"))
    out += ["", "## 汇总", ""] + ["- %s：**%d**" % (k, n) for k, n in cnt.items()]
    io.open(REPORT, "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
    print("残余 %d 条 → %s" % (len(rows), REPORT))
    for k, n in cnt.items():
        print("  %-16s %d" % (k, n))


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
    elif cmd == "report":
        cmd_report(updir)


if __name__ == "__main__":
    main()
