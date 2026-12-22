# -*- coding: utf-8 -*-
"""汉化残留英文清理（三段式 build / run / apply）。本地 Ollama，零云端。

来源：tools/en_residue_audit.py 产出的 text/en_residue.json
口径：只处理"整段中文里夹着英文散文"的串；技术专名（Stable Diffusion / IndexedDB /
      Fuckdoll / TSS / FCTV …）与原版就有的缩写保持不动。

用法：
  python tools/en_residue_fix.py build
  python tools/en_residue_fix.py run --limit 200
  python tools/en_residue_fix.py apply [--dry-run]
  python tools/en_residue_fix.py stat
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TR = os.path.join(WC, "translation")
INP = os.path.join(WC, "text", "en_residue.json")
QUEUE = os.path.join(TR, "en_residue_queue.jsonl")
DONE = os.path.join(TR, "en_residue_done.jsonl")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")

HAN = re.compile(r"[\u4e00-\u9fff]")
MACRO = re.compile(r"\$[A-Za-z][A-Za-z0-9_]*")
WORD = re.compile(r"[A-Za-z]{3,}")
TAG = re.compile(r"<[^>]+>")

# 技术专名/缩写：出现这些不算"英文残留"
TECH = set("""
stable diffusion openpose comfyui indexeddb queueoverlay jobidmap fuckdoll
webgl html ascii json png jpg svg jpeg gif api url http https fps tss fctv
npc sci dj sat ceo omer mod mods arcology fs fc av hp xp ui id ok mp sp
kmeans sampler ksampler vae lora das checkpoint fbx os js css dom uuid
tensorflow pytorch torch cuda cpu gpu vram ram mm cm kg ml
""".split())

# 整文件跳过：代码/资源/技术面板/致谢名单（英文本来就该留着）
SKIP_FILES = (
    "src/art/genAI/", "src/art/webgl/", "src/art/assistantArt.js",
    "src/gui/Encyclopedia/encyclopediaCredits.js",
)

SYS = ("你在清理一款成人向文字游戏汉化文本里残留的英文。规则：\n"
       "1) 属于散文的英文单词/片段，全部译成中文，让整句成为通顺中文；\n"
       "2) 保留 $宏（如 $He/$his/$name）、HTML 标签、以及技术专名与缩写"
       "（Stable Diffusion / IndexedDB / Fuckdoll / TSS / FCTV 等）原样不动；\n"
       "3) 保留原有标点、括号、擦边与露骨程度，不删减信息；\n"
       "4) 只输出改写后的整段文本，不要解释、不要换行、不要引号。")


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


def word_residue(txt, allow_original=None):
    """返回文本里剩下的、不在技术白名单里的英文词。"""
    core = MACRO.sub("", txt)
    core = TAG.sub("", core)
    bad = []
    orig = (allow_original or "").lower()
    for w in WORD.findall(core):
        lw = w.lower()
        if lw in TECH:
            continue
        # 原文里本来就有的英文（专名），允许保留
        if lw and lw in orig:
            continue
        bad.append(w)
    return bad


def cmd_build():
    rows = load_jsonl_json(INP)
    q = []
    for r in rows:
        rel = r["file"]
        if any(rel.startswith(p) for p in SKIP_FILES):
            continue
        words = r.get("words") or []
        keep = allowed_tokens(r["text"])
        prose = [w for w in words if w.lower() not in keep]
        if not prose:
            continue
        q.append({"file": rel, "text": r["text"], "words": sorted(set(prose))})
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for r in q:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    from collections import Counter
    print("队列 %d 条 → %s" % (len(q), QUEUE))
    c = Counter(r["file"] for r in q)
    for f_, n in c.most_common(15):
        print("  %4d  %s" % (n, f_))


def load_jsonl_json(p):
    if not os.path.exists(p):
        return []
    return json.load(io.open(p, encoding="utf-8"))


def ask(text, words):
    user = ("待清理文本：%s\n其中属于散文、必须译成中文的英文：%s\n只输出改写后的中文文本。"
            % (text[:400], ", ".join(words[:12])))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0.2, "num_predict": 500},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def allowed_tokens(old):
    """允许保留的拉丁词：技术白名单 + 原文里的大写专名。"""
    keep = set(TECH)
    for w in WORD.findall(old):
        if len(w) > 2 and w[0].isupper():
            keep.add(w.lower())
    return keep


def valid(old, out, words):
    if not out or not HAN.search(out):
        return "无中文"
    if "\n" in out.strip() or "\r" in out:
        return "多行"
    if "⟦" in out or "⟧" in out:
        return "含非法标记"
    for w in words:
        if re.search(r"(?<![A-Za-z])" + re.escape(w) + r"(?![A-Za-z])", out, re.I):
            return "未译 " + w
    core = TAG.sub("", MACRO.sub("", out))
    keep = allowed_tokens(old)
    for w in WORD.findall(core):
        if w.lower() in keep:
            continue
        return "残留英文 " + w
    if out.count("$") != old.count("$"):
        return "宏数量变化"
    r = len(out) / max(1, len(old))
    if r < 0.2 or r > 4.0:
        return "长度异常 %.2f" % r
    return None


def literals_of(path):
    out = []
    if not os.path.exists(path):
        return out
    txt = io.open(path, encoding="utf-8", errors="ignore").read()
    i, n = 0, len(txt)
    while i < n:
        c = txt[i]
        if c in "'\"`":
            q, j, buf = c, i + 1, []
            while j < n:
                ch = txt[j]
                if ch == "\\":
                    buf.append(txt[j:j + 2]); j += 2; continue
                if ch == q:
                    break
                buf.append(ch); j += 1
            if j < n:
                out.append("".join(buf)); i = j + 1; continue
        i += 1
    return out


def upstream_text(rel, old):
    """用"同文件字面量总数相等 → 同序号"的方式拿英文原文；拿不到返回空串。"""
    up = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
    ours = os.path.join(SRC, rel)
    a = literals_of(ours)
    if not os.path.exists(up):
        return ""
    b = literals_of(up)
    if len(a) != len(b):
        return ""
    try:
        k = a.index(old)
    except ValueError:
        return ""
    return b[k]


SYS_REWRITE = ("你在重做一款成人向文字游戏汉化里『中英混杂、被改坏』的句子。规则：\n"
               "1) 对照英文原文，把整段重写成**纯中文**（该露骨的照原尺度写，不删信息）；\n"
               "2) 保留 $宏、HTML 标签、数字与专名缩写（TSS/FCTV/IndexedDB 等）原样；\n"
               "3) 不要保留任何英文散文单词；不要解释、不要换行、不要引号。")


def ask_rewrite(old, en):
    user = ("英文原文：%s\n现有中英混杂文本：%s\n只输出重写后的纯中文文本。" % (en[:500], old[:500]))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0.2, "num_predict": 700},
                       "messages": [{"role": "system", "content": SYS_REWRITE},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


SYS_FRESH = ("你在汉化一款成人向文字游戏。给你一句英文原文，输出它的中文译文。规则：\n"
             "1) 完整翻译，不删信息，露骨内容照原尺度写；\n"
             "2) 保留 $宏、HTML 标签、数字与专名缩写（TSS/FCTV/IndexedDB 等）原样；\n"
             "3) 译文里除专名与缩写外不要出现英文单词；不要解释、不要换行、不要引号。")


def ask_fresh(en):
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0.25, "num_predict": 700},
                       "messages": [{"role": "system", "content": SYS_FRESH},
                                    {"role": "user", "content": "英文原文：" + en[:600]}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def valid_fresh(en, out):
    if not out or not HAN.search(out):
        return "无中文"
    if "\n" in out.strip() or "\r" in out:
        return "多行"
    mac_en = set(MACRO.findall(en))
    mac_zh = set(MACRO.findall(out))
    missing = [m for m in mac_en if m not in mac_zh]
    if missing:
        return "缺宏 " + missing[0]
    core = TAG.sub("", MACRO.sub("", out))
    keep = allowed_tokens(en)
    for w in WORD.findall(core):
        if w.lower() in keep:
            continue
        return "残留英文 " + w
    r = len(out) / max(1, len(en))
    if r < 0.25 or r > 1.2:
        return "长度异常 %.2f" % r
    return None


def cmd_run_fresh(limit):
    q = load_jsonl(QUEUE)
    done = {o["old"] for o in load_jsonl(DONE) if o.get("status") == "ok" and o.get("old")}
    todo = [r for r in q if r["text"] not in done][:limit]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = bad = skip = 0
    for i, r in enumerate(todo, 1):
        en = upstream_text(r["file"], r["text"])
        if not en:
            skip += 1
            continue
        try:
            txt = ask_fresh(en).strip().strip("`").strip()
        except Exception as e:
            print("ERR", str(e)[:60]); continue
        why = valid_fresh(en, txt)
        st = "ok" if not why else "rejected"
        ok += st == "ok"; bad += st != "ok"
        out.write(json.dumps({"file": r["file"], "old": r["text"], "en": en[:300],
                              "zh": txt, "why": why, "status": st}, ensure_ascii=False) + "\n")
        if i % 10 == 0:
            out.flush(); print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, bad))
    out.close()
    print("完成 ok=%d rejected=%d 无英文原文跳过=%d" % (ok, bad, skip))


def cmd_run_rewrite(limit):
    q = load_jsonl(QUEUE)
    done = {o["old"] for o in load_jsonl(DONE) if o.get("status") == "ok" and o.get("old")}
    todo = [r for r in q if r["text"] not in done][:limit]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = bad = 0
    for i, r in enumerate(todo, 1):
        en = upstream_text(r["file"], r["text"])
        try:
            txt = ask_rewrite(r["text"], en).strip().strip("`").strip()
        except Exception as e:
            print("ERR", str(e)[:60]); continue
        why = valid(r["text"], txt, r["words"])
        st = "ok" if not why else "rejected"
        ok += st == "ok"; bad += st != "ok"
        out.write(json.dumps({"file": r["file"], "old": r["text"], "en": en[:200],
                              "zh": txt, "why": why, "status": st}, ensure_ascii=False) + "\n")
        if i % 10 == 0:
            out.flush(); print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, bad))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, bad))


def cmd_run(limit):
    q = load_jsonl(QUEUE)
    done = {o["old"] for o in load_jsonl(DONE) if o.get("status") == "ok" and o.get("old")}
    todo = [r for r in q if r["text"] not in done][:limit]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = bad = 0
    for i, r in enumerate(todo, 1):
        try:
            txt = ask(r["text"], r["words"]).strip().strip("`").strip()
        except Exception as e:
            print("ERR", str(e)[:60])
            continue
        why = valid(r["text"], txt, r["words"])
        st = "ok" if not why else "rejected"
        ok += st == "ok"
        bad += st != "ok"
        out.write(json.dumps({"file": r["file"], "old": r["text"], "zh": txt,
                              "why": why, "status": st}, ensure_ascii=False) + "\n")
        if i % 20 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, bad))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, bad))


def cmd_apply(dry):
    ans = {}
    files = {}
    for o in load_jsonl(DONE):
        if o.get("status") == "ok" and o.get("zh") and o.get("old"):
            ans[o["old"]] = o["zh"]
            files.setdefault(o["file"], []).append(o["old"])
    hits = bad = 0
    for rel, olds in files.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        t = orig
        applied = []
        # 逐条回填：单条改坏只回滚这一条，不牵连同文件其它已改好的句子
        for old in olds:
            new = ans.get(old)
            if not new or old not in t:
                continue
            # 安全闸：原串必须在本文件里唯一出现，且不含引号字符，否则替换会动到代码分隔符
            if t.count(old) != 1 or any(q in old for q in "'\"`"):
                continue
            cand = t.replace(old, new, 1)
            if dry:
                t = cand
                hits += 1
                continue
            io.open(p, "w", encoding="utf-8", errors="replace").write(cand)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                bad += 1
                print("  单条回滚", rel.split("/")[-1], "|", old[:40])
                continue
            t = cand
            applied.append(old)
            hits += 1
        if not dry:
            io.open(p, "w", encoding="utf-8", errors="replace").write(t)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                print("  整文件回滚", rel.split("/")[-1], "已应用", len(applied), "条")
                hits -= len(applied)
    print("回填 %d 处%s，单条回滚 %d" % (hits, "（dry-run）" if dry else "", bad))


def cmd_stat():
    q, d = load_jsonl(QUEUE), load_jsonl(DONE)
    ok = sum(1 for o in d if o.get("status") == "ok")
    print("队列 %d，已完成 %d，剩余 %d" % (len(q), ok, max(0, len(q) - ok)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", nargs="?", default="stat")
    ap.add_argument("--limit", type=int, default=300)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    if a.cmd == "build":
        cmd_build()
    elif a.cmd == "run":
        cmd_run(a.limit)
    elif a.cmd == "run-rewrite":
        cmd_run_rewrite(a.limit)
    elif a.cmd == "run-fresh":
        cmd_run_fresh(a.limit)
    elif a.cmd == "apply":
        cmd_apply(a.dry_run)
    else:
        cmd_stat()


if __name__ == "__main__":
    main()
