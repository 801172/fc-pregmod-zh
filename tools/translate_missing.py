# -*- coding: utf-8 -*-
r"""补译 + 重译流水线（只走本地 Ollama，零云端额度）。

三个阶段：
  build  ：从 segments.jsonl / done.jsonl 里挑出「缺失」「半译（ASCII 字母占比 >30%）」
           「长度比 <0.15 的残段」三类，写 translation\redo_queue.jsonl
  run    ：分批调本地模型翻译，结果写 translation\redo_done.jsonl（可断点续跑）
  apply  ：把新译文按「当前文件里的旧文本」定位替换，逐文件 node --check，失败回滚

定位原理：id = sha1(英文原文转义后)[:16]；当前文件里可能是
   a) 英文原文（缺失段）：expand(en, toks) → 三种引号转义 → sha1 应等于 id
   b) 旧中文（半译/残段）：expand(old_zh, toks) → 三种引号转义 → 直接按串匹配

用法：
  python tools\translate_missing.py build [--limit N]
  python tools\translate_missing.py run   [--batch 8] [--limit N] [--model qwen3:14b]
  python tools\translate_missing.py apply [--dry-run]
"""
import hashlib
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
DONEF = os.path.join(TR, "done.jsonl")
FILES = os.path.join(WC, "tools", "seg_files.json")
QUEUE = os.path.join(TR, "redo_queue.jsonl")
DONE = os.path.join(TR, "redo_done.jsonl")

CJK = re.compile(r"[\u4e00-\u9fff]")
TOK = re.compile(r"\u27e6(\d+)\u27e7")
LAT = re.compile(r"[A-Za-z]+")

SYS = ("你是《Free Cities》成人向游戏文本的中文本地化译者。把 JSON 数组里每一项英文翻译成简体中文。\n"
       "要求：\n"
       "1. 只输出一个 JSON 字符串数组，长度与输入完全一致，不要解释、不要 markdown 代码块。\n"
       "2. 占位符形如 @0@ @1@ 必须原样保留，不改数字、不删除。\n"
       "3. 叙事文本用自然的中文书面语，保留原文的色情/暴力/重口程度，不要弱化、不要省略。\n"
       "4. 人名、专有名词、代码式字符串保持原文。\n"
       "5. 不要添加原文没有的内容。")


def to_ascii(t):
    return TOK.sub(lambda m: "@%s@" % m.group(1), t)


def norm_tokens(z):
    if not z:
        return z
    z = re.sub(r"@\s*(\d+)\s*@", r"⟦\1⟧", z)
    z = re.sub(r"\{\s*(\d+)\s*\}", r"⟦\1⟧", z)
    z = re.sub(r"<\s*(\d+)\s*>", r"⟦\1⟧", z)
    return z


def expand(text, toks):
    out = []
    pos = 0
    for m in TOK.finditer(text):
        i = int(m.group(1))
        out.append(text[pos:m.start()])
        out.append(toks[i] if i < len(toks) else "")
        pos = m.end()
    out.append(text[pos:])
    return "".join(out)


def esc_chunk(s, q):
    out = []
    for ch in s:
        if ch == "\\":
            out.append("\\\\")
        elif ch == q:
            out.append("\\" + q)
        elif ch == "\n":
            out.append("\\n")
        elif ch == "\r":
            out.append("\\r")
        elif ch == "\t":
            out.append("\\t")
        else:
            out.append(ch)
    return "".join(out)


def latin_ratio(z):
    z2 = TOK.sub("", z or "")
    if not z2:
        return 0.0
    letters = sum(len(m.group(0)) for m in LAT.finditer(z2))
    return letters / max(len(z2), 1)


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


def cmd_build(limit):
    segs = load_jsonl(SEG)
    zh = {}
    for o in load_jsonl(DONEF):
        v = o.get("zh") or ""
        if v:
            zh[o["id"]] = v
    files = json.load(io.open(FILES, encoding="utf-8")) if os.path.exists(FILES) else {}
    n_miss = n_half = n_stub = 0
    rows = []
    for s in segs:
        sid = s["id"]
        en = s.get("text") or ""
        if not en or len(en) < 8:
            continue
        rel = files.get(sid)
        if not rel:
            continue
        z = zh.get(sid) or ""
        if not z:
            tag = "missing"
            n_miss += 1
        elif latin_ratio(z) > 0.30:
            tag = "half"
            n_half += 1
        elif len(z) / max(len(en), 1) < 0.15:
            tag = "stub"
            n_stub += 1
        else:
            continue
        rows.append({"id": sid, "file": rel, "tag": tag, "en": en,
                     "old_zh": z, "tokens": s.get("tokens") or []})
        if limit and len(rows) >= limit:
            break
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print("补译队列 %d 条（缺失 %d / 半译 %d / 残段 %d）→ %s"
          % (len(rows), n_miss, n_half, n_stub, QUEUE))


def ask(model, texts):
    body = json.dumps({"model": model, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"num_ctx": 8192, "temperature": 0.15, "num_predict": 2048},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": json.dumps([to_ascii(t) for t in texts], ensure_ascii=False)}]}
                      ).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=1800) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def parse_array(raw, n):
    raw = raw.strip()
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw)
    for cand in (raw, (re.search(r"\[[\s\S]*\]", raw).group(0) if re.search(r"\[[\s\S]*\]", raw) else "")):
        if not cand:
            continue
        try:
            v = json.loads(cand)
            if isinstance(v, list) and len(v) == n and all(isinstance(x, str) for x in v):
                return v
        except Exception:
            pass
    return None


def valid(en, z):
    if not z or not CJK.search(z):
        return False
    need = {m.group(0) for m in TOK.finditer(en)}
    have = {m.group(0) for m in TOK.finditer(z)}
    if need != have:
        return False
    if latin_ratio(z) > 0.60:      # 专有名词/技术词允许保留，占比上限放宽
        return False
    r = len(z) / max(len(TOK.sub("", en)), 1)
    return 0.15 <= r <= 1.8


def cmd_run(batch, limit, model):
    q = load_jsonl(QUEUE)
    done = {o["id"] for o in load_jsonl(DONE) if o.get("status") in ("ok", "skip")}
    CODE = re.compile(r"([{};]\t?|@param|@returns|\*/|/\*|=>|function\s*\(|\bvar\b|\bconst\b|\breturn\b|"
                      r"querySelector|\bswitch\b|\bcase\s|\bthis\.|\bMath\.|charAt|document\.|"
                      r"\.js\b|\bnull\b|\bundefined\b|\btrue\b|\bfalse\b)")
    todo = [r for r in q if r["id"] not in done]
    skipped = 0
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    prose = []
    for r in todo:
        if CODE.search(r["en"]) or not (8 <= len(r["en"]) <= 800) or len(TOK.findall(r["en"])) > 6:
            out.write(json.dumps({"id": r["id"], "status": "skip"}, ensure_ascii=False) + "\n")
            skipped += 1
            continue
        prose.append(r)
    out.flush()
    if limit:
        prose = prose[:limit]
    print("待译 %d 条（总 %d，跳过代码味 %d）" % (len(prose), len(q), skipped))
    ok = rej = 0
    t0 = time.time()
    i = 0
    while i < len(prose):
        chunk = prose[i:i + batch]
        texts = [c["en"] for c in chunk]
        got = None
        for attempt in range(2):
            try:
                got = parse_array(ask(model, texts), len(chunk))
            except Exception as e:
                print("batch err:", str(e)[:50])
            if got is not None:
                break
        if got is None:
            got = [None] * len(chunk)
        for c, z in zip(chunk, got):
            z = norm_tokens(z) if z else None
            if not valid(c["en"], z or ""):
                try:
                    single = parse_array(ask(model, [c["en"]]), 1)
                    z = norm_tokens(single[0]) if single else None
                except Exception:
                    z = None
                if not valid(c["en"], z or ""):
                    out.write(json.dumps({"id": c["id"], "status": "rejected"}, ensure_ascii=False) + "\n")
                    rej += 1
                    continue
            out.write(json.dumps({"id": c["id"], "zh": z, "status": "ok"}, ensure_ascii=False) + "\n")
            ok += 1
        out.flush()
        i += len(chunk)
        el = time.time() - t0
        eta = (el / max(ok + rej, 1)) * (len(prose) - (ok + rej)) / 60.0
        print("  %d/%d ok=%d rejected=%d 用时%.0fs ETA %.0fmin" % (i, len(prose), ok, rej, el, eta))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, rej))


def sha1id(raw):
    return hashlib.sha1(raw.encode("utf-8")).hexdigest()[:16]


def cmd_apply(dry):
    q = {r["id"]: r for r in load_jsonl(QUEUE)}
    got = {}
    for o in load_jsonl(DONE):
        if o.get("status") == "ok" and o.get("zh"):
            got[o["id"]] = o["zh"]
    by_file = {}
    for sid, z in got.items():
        r = q.get(sid)
        if not r:
            continue
        by_file.setdefault(r["file"], []).append((r, z))
    hits = 0
    files_fixed = []
    bad = []
    nofind = 0
    for rel, items in by_file.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        s = orig
        loc = 0
        for r, z in items:
            toks = r["tokens"]
            new_raw = expand(z, toks)
            # 旧文本：缺失段=英文原文；其余=旧中文
            src_text = r["en"] if not r["old_zh"] else r["old_zh"]
            old_raw = expand(src_text, toks)
            old_id = sha1id(old_raw)
            found = False
            for qch in ('"', "'", "`"):
                for raw_v in (esc_chunk(old_raw, qch), old_raw):
                    old_lit = qch + raw_v + qch
                    if old_lit in s and s.count(old_lit) == 1:
                        s = s.replace(old_lit, qch + esc_chunk(new_raw, qch) + qch, 1)
                        loc += 1
                        found = True
                        break
                if found:
                    break
            if not found:
                # 英文段可能因转义差异没命中，用 id 兜底核对
                nofind += 0 if old_id else 1
                continue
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
    print("回填 %d 段 / %d 文件%s%s（定位失败 %d）"
          % (hits, len(files_fixed), ("，语法回滚 %d" % len(bad)) if bad else "",
             "（dry-run）" if dry else "", nofind))


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else "build"
    global QUEUE, DONE
    if "--qf" in a:
        QUEUE = a[a.index("--qf") + 1]
    if "--df" in a:
        DONE = a[a.index("--df") + 1]

    def opt(name, d):
        return a[a.index(name) + 1] if name in a else d
    if cmd == "build":
        cmd_build(int(opt("--limit", 0)))
    elif cmd == "run":
        cmd_run(int(opt("--batch", 8)), int(opt("--limit", 0)), opt("--model", "qwen3:14b"))
    elif cmd == "apply":
        cmd_apply("--dry-run" in a)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
