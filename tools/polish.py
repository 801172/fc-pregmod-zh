# -*- coding: utf-8 -*-
r"""润色流水线（信息不丢，只加重口吻）：build → run → apply。

设计：
  * build：从 done.jsonl 里挑「纯中文、玩家可见目录、长度 40~500、无代码痕迹」的段
  * run  ：本地模型重写，只允许"加重描写"，禁止改事实/数字/逻辑；三项硬校验
           - ⟦n⟧ 占位符数量与顺序一致
           - 旧译文里的所有数字（数字串）必须保留
           - 长度 0.9~1.8 倍、中文占比 ≥0.5、无小写英文残留
  * apply：用 segments.jsonl 的 tokens 重建"源码里的字面量原文"，逐字替换；
           每个文件写完 node --check，失败立刻回滚

用法：
  python tools\polish.py build --limit 800
  python tools\polish.py run   --limit 800
  python tools\polish.py apply [--dry-run]
"""
import io
import json
import os
import re
import subprocess
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TR = os.path.join(WC, "translation")
SEG = os.path.join(TR, "segments.jsonl")
DONE = os.path.join(TR, "done.jsonl")
PQ = os.path.join(TR, "polish_queue.jsonl")
PD = os.path.join(TR, "polish_done.jsonl")
LOG = os.path.join(WC, "tools", "polish_apply_report.json")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

PH = re.compile(r"⟦(\d+)⟧")
CJK = re.compile(r"[\u4e00-\u9fff]")
LOWER_EN = re.compile(r"\b[a-z]{4,}\b")
NUMS = re.compile(r"[0-9]+")
CODEISH = re.compile(r"\${|===|\bV\.|\bslave\.|=>\bfunction|\bfunction\b|\.push\(")
VISIBLE = ("npc/descriptions", "interaction", "endWeek", "events", "personalAssistant",
           "facilities", "npc/children", "npc")

SYS = ("你是《Free Cities》的中文润色作者。给定中文译文 ZH（以及英文原文 EN 作参照），"
       "把它改写得更露骨、更色情、更暴力、更重口——加强身体与体液描写、感官细节、羞辱与支配的张力；"
       "硬性限制：不得改变任何事实（人物、数量、部位、动作、因果、数字），不得增删情节，"
       "不得改动 ⟦0⟧ 这类占位符（数量与顺序不变），人名地名专有名词保持原样；"
       "长度最多为原文 1.8 倍；只输出改写后的中文。")


def load_jsonl(p):
    out = []
    if os.path.exists(p):
        for l in io.open(p, encoding="utf-8", errors="replace"):
            if l.strip():
                try:
                    out.append(json.loads(l))
                except Exception:
                    pass
    return out


def expand(text, toks):
    def rep(m):
        i = int(m.group(1))
        return toks[i] if i < len(toks) else m.group(0)
    return PH.sub(rep, text)


def validator(old, new):
    p = []
    if not new:
        return ["empty"]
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


def ask(en, zh):
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0.75, "num_predict": 900},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "EN:\n%s\n\nZH:\n%s" % (en, zh)}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=600).read().decode("utf-8"))
    return ((d.get("message") or {}).get("content") or "").strip()


def cmd_build(limit):
    sf = {}
    sfp = os.path.join(WC, "tools", "seg_files.json")
    if os.path.exists(sfp):
        sf = json.load(io.open(sfp, encoding="utf-8"))
    seen = set()
    for fn in os.listdir(TR):
        if fn.startswith("polish_done") and fn.endswith(".jsonl"):
            for o in load_jsonl(os.path.join(TR, fn)):
                seen.add(o["id"])
    segs = {}
    for l in io.open(SEG, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            segs[o["id"]] = o
    zh = {}
    for l in io.open(DONE, encoding="utf-8", errors="replace"):
        if l.strip():
            o = json.loads(l)
            zh[o["id"]] = o.get("zh") or ""
    n = 0
    with io.open(PQ, "w", encoding="utf-8", newline="\n") as f:
        for sid, s in segs.items():
            if sid in seen:
                continue
            z = zh.get(sid) or ""
            en = s.get("text") or ""
            if not (25 <= len(z) <= 900):
                continue
            if CJK.search(z) is None:
                continue
            if len(LOWER_EN.findall(PH.sub("", z))) > 2:
                continue
            if CODEISH.search(z) or CODEISH.search(en):
                continue
            if len(PH.findall(z)) > 3:
                continue
            fpath = sf.get(sid, "")
            if any(k in fpath for k in ("art/", "devNotes", "001-lib", "test", "003-data", "tools/")):
                continue
            if any(k in fpath for k in ("Jquery", "min.js", ".min")):
                continue
            f.write(json.dumps({"id": sid, "file": fpath, "en": en, "zh": z,
                                "tokens": s.get("tokens") or []}, ensure_ascii=False) + "\n")
            n += 1
            if n >= limit:
                break
    print("润色队列 %d 段 → %s" % (n, PQ))


def cmd_run(limit):
    q = load_jsonl(PQ)[:limit]
    done = {}
    for o in load_jsonl(PD):
        done[o["id"]] = o
    ok = rej = 0
    t0 = time.time()
    out = io.open(PD, "a", encoding="utf-8", newline="\n")
    for i, it in enumerate(q, 1):
        if it["id"] in done and done[it["id"]].get("status") == "ok":
            continue
        try:
            res = ask(it["en"], it["zh"]).strip().strip("`").strip()
        except Exception as e:
            print("ERR", it["id"], str(e)[:40])
            continue
        probs = validator(it["zh"], res)
        st = "ok" if not probs else "rejected"
        ok += st == "ok"
        rej += st != "ok"
        out.write(json.dumps({"id": it["id"], "zh": res, "status": st, "problems": probs},
                             ensure_ascii=False) + "\n")
        if i % 20 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d %.1fs/条" % (i, len(q), ok, rej, (time.time() - t0) / i))
    out.close()
    print("润色完成 ok=%d rejected=%d" % (ok, rej))


def cmd_apply(dry):
    pairs = {}
    for o in load_jsonl(PD):
        if o.get("status") == "ok":
            pairs[o["id"]] = o["zh"]
    q = {it["id"]: it for it in load_jsonl(PQ)}
    work = []
    for sid, new in pairs.items():
        it = q.get(sid)
        if not it:
            continue
        old_raw = expand(it["zh"], it["tokens"])
        new_raw = expand(new, it["tokens"])
        if old_raw != new_raw and len(old_raw) >= 20:
            work.append((old_raw, new_raw))
    print("可回填 %d 条" % len(work))
    hits, touched, bad = 0, set(), []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("node_modules", ".git", "devTools")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            s = io.open(p, encoding="utf-8", errors="ignore").read()
            orig = s
            pending = []
            for old_raw, new_raw in work:
                if s.count(old_raw) != 1:
                    continue
                if set(new_raw) & {'"', "'", "`", "\n", "\r"} - set(old_raw):
                    continue
                s = s.replace(old_raw, new_raw)
                pending.append((old_raw, new_raw))
                hits += 1
            if s != orig:
                rel = os.path.relpath(p, SRC).replace("\\", "/")
                touched.add(rel)
                if not dry:
                    io.open(p, "w", encoding="utf-8", errors="replace").write(s)
                    rc = subprocess.run(["node", "--check", p], capture_output=True)
                    if rc.returncode != 0:
                        # 整文件失败 → 回到原稿后逐条重试，只保留仍能过语法闸的改动
                        good = orig
                        for old_raw, new_raw in pending:
                            trial = good.replace(old_raw, new_raw)
                            if trial == good:
                                continue
                            io.open(p, "w", encoding="utf-8", errors="replace").write(trial)
                            rc2 = subprocess.run(["node", "--check", p], capture_output=True)
                            if rc2.returncode == 0:
                                good = trial
                            else:
                                io.open(p, "w", encoding="utf-8", errors="replace").write(good)
                        io.open(p, "w", encoding="utf-8", errors="replace").write(good)
                        if good == orig:
                            bad.append(rel)
                            hits -= len(pending)
                        else:
                            hits -= sum(1 for o, n in pending if n not in good)
    print("命中 %d 次 / %d 文件%s" % (hits, len(touched), ("，回滚 %d" % len(bad)) if bad else ""))
    io.open(LOG, "w", encoding="utf-8", newline="\n").write(json.dumps(
        {"hits": hits, "files": sorted(touched), "reverted": bad}, ensure_ascii=False, indent=1))


def main():
    global PQ, PD
    a = sys.argv[1:]
    cmd = a[0] if a else "build"
    limit = int(a[a.index("--limit") + 1]) if "--limit" in a else 800
    if "--part" in a:
        part = a[a.index("--part") + 1]
        suffix = "" if part == "1" else part
        PQ = os.path.join(TR, "polish_queue%s.jsonl" % suffix)
        PD = os.path.join(TR, "polish_done%s.jsonl" % suffix)
    if cmd == "build":
        cmd_build(limit)
    elif cmd == "run":
        cmd_run(limit)
    elif cmd == "apply":
        cmd_apply("--dry-run" in a)
    else:
        print("用法: polish.py build|run|apply [--part N]")


if __name__ == "__main__":
    main()
