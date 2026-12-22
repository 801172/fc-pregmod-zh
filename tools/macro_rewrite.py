# -*- coding: utf-8 -*-
r"""宏缺失逐句重写（三段式：build / run / apply）。本地 Ollama，零云端。

背景：tools\macro_loss.md 统计出 268 处字面量在翻译时丢掉了 `$He/$his/$him` 这类宏。
前置插入被证伪（语序不同），所以只能逐句重写。

配对方式（唯一可靠）：同文件「我们与上游字符串字面量总数相等」→ 第 k 个字面量对第 k 个。
队列里记下 k，apply 时按同一个 k 定位，绝不靠文本匹配。

用法：
  python tools\macro_rewrite.py build                 # 生成队列（不跑模型）
  python tools\macro_rewrite.py run --limit 300       # 跑本地模型（可断点续跑）
  python tools\macro_rewrite.py apply [--dry-run]     # 回填，逐文件 node --check
  python tools\macro_rewrite.py stat                  # 看进度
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
SRC = os.path.join(WC, "source")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
TR = os.path.join(WC, "translation")
QUEUE = os.path.join(TR, "macro_queue.jsonl")
DONE = os.path.join(TR, "macro_done.jsonl")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

LIT = re.compile(r'"((?:[^"\\]|\\.)*)"')
MAC = re.compile(r"\$[A-Za-z][A-Za-z0-9]*")

# 中文可以合法省略的宏：人称代词。中文常省主语，硬塞 "$He" 只会生成别扭句子。
# 其余宏（$name/$title/$slave/$girl/$woman/$desc/$daughter…）承载信息，必须保留。
MACRO_DROP = {
    "He", "he", "She", "she", "Him", "him", "His", "his", "Her", "her",
    "Hers", "hers", "Himself", "himself", "Herself", "herself",
    "HePossessive", "ShePossessive", "HisPossessive", "HerPossessive",
    "He_possessive", "he_possessive", "his_possessive", "her_possessive",
}


def need_hard(need):
    """真正必须出现的宏（过滤掉可省的人称代词宏）。"""
    return [m for m in need if m.lstrip("$") not in MACRO_DROP]

HAN = re.compile(r"[\u4e00-\u9fff]")
GENDER_CN = re.compile(r"^[\u4e00-\u9fff]+", re.U)

SYS = ("你在修一款成人向文字游戏的汉化文本。英文原文里用 $He/$his/$him/$her 这类宏"
       "在运行时替换成对应性别/称呼的代词。汉化时这些宏被漏掉了，句中直接写了「他」或「她」。\n"
       "任务：把中文句子改写一遍，**在原本该出现代词的位置改用对应宏**，保持语义、语气、露骨程度不变，"
       "不要加解释、不要换行、不要引号。\n"
       "宏对照：$He=主语（他/她）、$his=所有格（他的/她的）、$him=宾语（他/她）、"
       "$her=所有格（她的，用于被拥有物）、$girl=女孩称呼、$woman=女人称呼、$slave=奴隶自称。\n"
       "只输出改写后的中文文本本身。")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def unesc(s):
    return s.replace('\\"', '"').replace("\\\\", "\\")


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


def pairs():
    """按顺序对齐，产出 (rel, k, 我们的字面量, 上游字面量, 缺的宏集合)。"""
    out = []
    for dp, dn, fn in os.walk(SRC):
        if any(x in dp for x in ("001-lib", "node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, SRC).replace("\\", "/")
            up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
            if not os.path.exists(up_p):
                continue
            a = LIT.findall(io.open(p, encoding="utf-8", errors="ignore").read())
            b = LIT.findall(io.open(up_p, encoding="utf-8", errors="ignore").read())
            if len(a) != len(b) or not a:
                continue
            for k, (ours, theirs) in enumerate(zip(a, b)):
                mu = set(MAC.findall(theirs))
                mo = set(MAC.findall(ours))
                if not mu - mo or not HAN.search(ours):
                    continue
                out.append({"file": rel, "k": k, "zh": unesc(ours),
                            "en": unesc(theirs), "need": sorted(mu - mo)})
    return out


def cmd_build():
    rows = pairs()
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    from collections import Counter
    print("队列 %d 条 → %s" % (len(rows), QUEUE))
    c = Counter()
    for r in rows:
        for m in r["need"]:
            c[m] += 1
    print("缺的宏分布：", dict(c))
    for r in rows[:3]:
        print("--- %s#%d  need=%s" % (r["file"].split("/")[-1], r["k"], r["need"]))
        print("    EN:", r["en"][:96])
        print("    ZH:", r["zh"][:96])


def ask(zh, en, need):
    hard = need_hard(need)
    if hard:
        rule = ("必须原样出现的宏：%s（一个都不能漏）。" % ", ".join(hard)
                + "人称代词宏（$He/$his/$him/$her 等）中文可省略，不要为了凑宏硬塞。")
    else:
        rule = ("本句没有必须保留的宏；人称代词宏（$He/$his/$him/$her）中文可省略，"
                "不要硬塞宏，把英文残留词翻成中文即可。")
    user = ("英文原文：%s\n现有中文：%s\n要求：%s\n只输出改写后的中文。"
            % (en[:400], zh[:400], rule))
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0.2, "num_predict": 400},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": user}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def valid(zh, out, need, en=""):
    if not out or not HAN.search(out):
        return "无中文"
    for m in need_hard(need):
        if m not in out:
            return "缺宏 " + m
    if "⟦" in out or "⟧" in out or "${" in out:
        return "含非法标记"
    if "\n" in out.strip() or "\r" in out:
        return "多行"
    # 残留英文词：宏之外的拉丁词，除非它本来就在英文原文里（专名/缩写如 FCTV、TSS）
    core = MAC.sub("", out)
    enl = en.lower()
    for w in re.findall(r"[A-Za-z]{3,}", core):
        if w.lower() in enl:
            continue
        return "残留英文 " + w
    r = len(out) / max(1, len(zh))
    if r < 0.25 or r > 4.5:
        return "长度异常 %.2f" % r
    return None


def cmd_run(limit):
    q = load_jsonl(QUEUE)
    done = {(o["file"], o["k"]) for o in load_jsonl(DONE) if o.get("status") == "ok"}
    todo = [r for r in q if (r["file"], r["k"]) not in done][:limit]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = bad = 0
    for i, r in enumerate(todo, 1):
        try:
            txt = ask(r["zh"], r["en"], r["need"]).strip().strip("`").strip()
        except Exception as e:
            print("ERR", str(e)[:50])
            continue
        why = valid(r["zh"], txt, r["need"], r.get("en", ""))
        st = "ok" if not why else "rejected"
        ok += st == "ok"
        bad += st != "ok"
        out.write(json.dumps({"file": r["file"], "k": r["k"], "zh": txt, "why": why,
                              "status": st}, ensure_ascii=False) + "\n")
        if i % 20 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, bad))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, bad))


def cmd_apply(dry):
    ans = {}
    for o in load_jsonl(DONE):
        if o.get("status") == "ok" and o.get("zh"):
            ans[(o["file"], o["k"])] = o["zh"]
    files = {}
    for (rel, k), zh in ans.items():
        files.setdefault(rel, []).append((k, zh))
    hits, bad = 0, 0
    for rel, items in files.items():
        p = os.path.join(SRC, rel)
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        t = orig
        for k, zh in items:
            ms = list(LIT.finditer(t))
            if k >= len(ms):
                continue
            m = ms[k]
            t = t[:m.start(1)] + esc(zh) + t[m.end(1):]
            hits += 1
        if t != orig and not dry:
            io.open(p, "w", encoding="utf-8", errors="replace").write(t)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                io.open(p, "w", encoding="utf-8", errors="replace").write(orig)
                bad += 1
                print("  语法回滚", rel.split("/")[-1])
    print("回填 %d 处%s，语法回滚 %d" % (hits, "（dry-run）" if dry else "", bad))


def cmd_stat():
    q, d = load_jsonl(QUEUE), load_jsonl(DONE)
    ok = sum(1 for o in d if o.get("status") == "ok")
    print("队列 %d，已完成 %d，剩余 %d" % (len(q), ok, max(0, len(q) - ok)))


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else "stat"
    limit = int(a[a.index("--limit") + 1]) if "--limit" in a else 300
    if cmd == "build":
        cmd_build()
    elif cmd == "run":
        cmd_run(limit)
    elif cmd == "apply":
        cmd_apply("--dry-run" in a)
    else:
        cmd_stat()


if __name__ == "__main__":
    main()
