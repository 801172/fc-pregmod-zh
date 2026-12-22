# -*- coding: utf-8 -*-
"""修复「中文塞进英文句子中间」的历史损坏串（按字符串内容对齐，不靠序号）。

背景：早期汉化把中文插进了英文原句中间（例："Because of your arcology'对胸小的奴隶有极大的热情，乳制品's 挤奶系统…"）。
这类串的修复方式：用串里残留的英文词去上游归档里**按内容**找出原句，整句重译，再原位替换。

用法：
  python tools/mangled_fix.py scan                 # 列出损坏串 + 对齐结果（不调模型）
  python tools/mangled_fix.py run --limit 60       # 本地模型重译（可断点续跑）
  python tools/mangled_fix.py apply [--dry-run]    # 回填，逐条 node --check
  python tools/mangled_fix.py stat
"""
import argparse
import difflib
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
QUEUE = os.path.join(TR, "mangled_queue.jsonl")
DONE = os.path.join(TR, "mangled_done.jsonl")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")

HAN = re.compile(r"[\u4e00-\u9fff]")
MACRO = re.compile(r"\$[A-Za-z][A-Za-z0-9_]*")
WORD = re.compile(r"[A-Za-z]{3,}")
TAG = re.compile(r"<[^>]+>")

FUNC = set("""the and you your with of to is are was were his her she he that this
for on in it its they them their not have has had but as at be been from by or an
will would can could should do does did who which what when where why how all any
more most some such no nor only own same than too very just now then there here
about into over after before under again""".split())

TECH = set("""stable diffusion openpose comfyui indexeddb queueoverlay jobidmap
fuckdoll webgl html ascii json png jpg svg api url tss fctv npc sci dj sat ceo omer
mod mods arcology fs fc av hp xp ui id ok mp sp inc ps ml cm kg hiv std
loader cole des lora""".split())

MACRO_DROP = {
    "He", "he", "She", "she", "Him", "him", "His", "his", "Her", "her",
    "Hers", "hers", "Himself", "himself", "Herself", "herself",
    "HePossessive", "ShePossessive", "HisPossessive", "HerPossessive",
}


# --------------------------------------------------------------- JS 字面量
def literals(path):
    """返回 [(start, end, content)]：start/end 是内容在文件里的区间（不含引号）。

    必须跳过注释：注释里的撇号（it's）会被当成字符串起点，一路吞到下一个撇号，
    把整段代码当字面量（上一次扫描就是这么产出 3.5 万条假阳性的）。
    """
    out = []
    txt = io.open(path, encoding="utf-8", errors="ignore").read()
    i, n = 0, len(txt)
    while i < n:
        c = txt[i]
        if c == "/" and i + 1 < n and txt[i + 1] == "/":
            k = txt.find("\n", i)
            i = n if k < 0 else k + 1
            continue
        if c == "/" and i + 1 < n and txt[i + 1] == "*":
            k = txt.find("*/", i + 2)
            i = n if k < 0 else k + 2
            continue
        if c in "'\"`":
            q = c
            s = i + 1
            j = s
            buf = []
            while j < n:
                ch = txt[j]
                if ch == "\\":
                    buf.append(txt[j:j + 2])
                    j += 2
                    continue
                if ch == q:
                    break
                buf.append(ch)
                j += 1
            if j < n:
                out.append((s, j, "".join(buf)))
                i = j + 1
                continue
        i += 1
    return out


def is_damaged(s):
    """中文 + 出现英文功能词 → 判定为中英混排损坏串。

    注意先剥掉模板插值 `${his}`：否则 "his" 会被当成英文功能词，
    把全部正常的模板串都判成损坏（上一次扫描就是这么炸出 4 万条假阳性的）。
    """
    if not HAN.search(s):
        return False
    core = TAG.sub("", MACRO.sub("", re.sub(r"\$\{[^}]*\}", "", re.sub(r"\{\{[^}]*\}\}", "", s))))
    ws = WORD.findall(core)
    if any(w.lower() in FUNC for w in ws):
        return True
    # 短残片没有功能词（例："natural brother, Martin"）也要抓：≥2 个小写非技术英文词
    low = [w for w in ws if w[0].islower() and w.lower() not in TECH]
    return len(low) >= 2


_UP_CACHE = {}


def upstream_literals(rel):
    """上游同文件的字面量（带缓存；没有缓存每次都要重扫 1700 个文件，慢得离谱）。"""
    if rel in _UP_CACHE:
        return _UP_CACHE[rel]
    up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
    if not os.path.exists(up_p):
        _UP_CACHE[rel] = []
        return []
    cands = [c for _, _, c in literals(up_p) if len(c) >= 12]
    _UP_CACHE[rel] = cands
    return cands


def skeleton(s):
    """剥掉汉字、模板插值与多余空白，只留"英文骨架"，用于对齐。"""
    s = re.sub(r"\$\{[^}]*\}", " ", s)
    s = re.sub(r"\{\{[^}]*\}\}", " ", s)
    s = MACRO.sub(" ", s)
    s = TAG.sub(" ", s)
    s = re.sub(r"[\u4e00-\u9fff，。、；：！？『』「」“”‘’（）《》…—]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()


def align_by_index(rel, ours, k, our_text):
    """字面量总数相等时，第 k 个对第 k 个（最可靠）；不等时在 k±4 窗口里按骨架挑最像的。"""
    up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
    if not os.path.exists(up_p):
        return ""
    up = literals(up_p)
    if len(up) == len(ours):
        return up[k][2]
    best, best_score = "", 0.0
    for j in range(max(0, k - 4), min(len(up), k + 5)):
        r = difflib.SequenceMatcher(None, skeleton(our_text), skeleton(up[j][2])).ratio()
        if r > best_score:
            best_score, best = r, up[j][2]
    return best if best_score >= 0.15 else ""


def align_upstream(rel, our_text, k=None, ours_len=None):
    """按"英文骨架"对齐上游原句。

    不能靠残留英文词的词集重合度：译文可能把整句英文翻掉、只剩几个通用词
    （They're / publish），会匹配到别的句子（上一版就这么对错了）。
    现在用骨架的**最长公共子串**打分：损坏串的英文残片越长越能定位。
    """
    cands = upstream_literals(rel)
    if not cands:
        return ""
    if k is not None and ours_len is not None:
        up_p = os.path.join(UP, rel[4:] if rel.startswith("src/") else rel)
        if os.path.exists(up_p):
            _all = literals(up_p)
            if len(_all) == ours_len:
                return _all[k][2]
    sk_ours = skeleton(our_text)
    if len(sk_ours) < 8:
        return ""
    best, best_score = "", 0.0
    for c in cands:
        sk_c = skeleton(c)
        if not sk_c:
            continue
        m = difflib.SequenceMatcher(None, sk_ours, sk_c).find_longest_match(
            0, len(sk_ours), 0, len(sk_c))
        score = m.size / len(sk_ours)
        if score > best_score:
            best_score, best = score, c
    if best_score >= 0.5:
        return best
    # 兜底 1：整串骨架相似度
    best2, best2_score = "", 0.0
    for c in cands:
        sk_c = skeleton(c)
        if not sk_c:
            continue
        r = difflib.SequenceMatcher(None, sk_ours, sk_c).ratio()
        if r > best2_score:
            best2_score, best2 = r, c
    if best2_score >= 0.5:
        return best2
    # 兜底 2：按短语做子串定位（"y. they're planning to publish an exposé" 这种残片）
    phrases = [ph.strip() for ph in re.split(r"[.,;:!?]", sk_ours) if len(ph.split()) >= 3]
    phrases.sort(key=lambda ph: -len(ph))
    for ph in phrases[:3]:
        if len(ph) < 12:
            continue
        for c in cands:
            if ph in skeleton(c):
                return c
    return ""


# --------------------------------------------------------------- 模型
SYS = ("你在修复一款成人向文字游戏汉化里『中文被塞进英文句子中间』的损坏译文。"
       "给你一句英文原文，输出完整的中文译文。规则：\n"
       "1) 完整翻译，不删信息，露骨内容照原尺度写；\n"
       "2) 保留 $宏、HTML 标签、数字与专名缩写（TSS/FCTV/IndexedDB/École des Enculées 等）原样；\n"
       "3) 除专名与缩写外不要出现任何英文单词，包括性俚语（fucks/orgy/nymphomaniac/barely 之类）全部译成中文；"
       "4) 不要解释、不要换行、不要引号。")


def ask(en):
    body = json.dumps({"model": MODEL, "stream": False, "think": False,
                       "options": {"temperature": 0.25, "num_predict": 800},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "英文原文：" + en[:800]}]}).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.loads(r.read().decode("utf-8"))["message"]["content"]


def allowed_tokens(en):
    keep = set(TECH)
    for w in WORD.findall(en):
        if w[0].isupper():
            keep.add(w.lower())
    return keep


def valid(en, out):
    if not out or not HAN.search(out):
        return "无中文"
    if "\n" in out.strip() or "\r" in out:
        return "多行"
    need = [m for m in set(MACRO.findall(en)) if m.lstrip("$") not in MACRO_DROP]
    for m in need:
        if m not in out:
            return "缺宏 " + m
    core = re.sub(r"<code>.*?</code>", "", out, flags=re.S)
    core = TAG.sub("", MACRO.sub("", re.sub(r"\$\{[^}]*\}", "", core)))
    keep = allowed_tokens(en)
    for w in WORD.findall(core):
        if w.lower() in keep:
            continue
        return "残留英文 " + w
    r = len(out) / max(1, len(en))
    if r < 0.12 or r > 1.6:
        return "长度异常 %.2f" % r
    return None


# --------------------------------------------------------------- 三段式
TARGETS = [
    'src/events/RE/reFSNonconformist.js',
    'src/player/desc/pLongBelly.js',
    'src/npc/databases/slavesDatabase_XX.js',
    'src/npc/databases/slavesDatabase_XY.js',
    'src/Mods/SpecialForce/SpecialForceFS.js',
    'src/art/genAI/stableDiffusion.js',
    'src/art/genAI/uiOptions.js',
    'src/art/genAI/uiSlaveInteract.js',
    'src/endWeek/events/retire.js',
    'src/endWeek/player/prDiet.js',
    'src/endWeek/player/prHealth.js',
    'src/endWeek/player/prLongTermEffects.js',
    'src/endWeek/reports/dairyReport.js',
    'src/events/nonRandom/rival/pRivalryActions.js',
    'src/events/RE/reStandardPunishment.js',
    'src/events/RESS/review/birthdaySex.js',
    'src/events/RETS/reSiblingTussle.js',
    'src/facilities/farmyard/food/food.js',
    'src/gui/Encyclopedia/encyclopediaBeingInCharge.js',
    'src/gui/Encyclopedia/encyclopediaGuide.js',
    'src/gui/Encyclopedia/encyclopediaSlaves.js',
    'src/npc/generate/generateMarketSlave.js',
    'src/player/electiveSurgery.js',
    'src/player/pcSurgeryDegradation.js',
    'src/player/pDildoAss.js',
    'src/pregmod/blackMarket.js',
    'src/pregmod/FCTV/channels/channel-00-news.js',
    'src/pregmod/FCTV/channels/channel-09-fs-documentaries.js',
    'src/pregmod/FCTV/channels/channel-10-game-shows.js',
    'src/pregmod/FCTV/channels/channel-12-drama-series-about-a-girl.js',
    'src/pregmod/FCTV/channels/channel-15-the-pirate-channel.js',
    'src/pregmod/FCTV/channels/channel-16-adult-variety.js',
]


def cmd_scan(targets=None):
    rows = []
    files = targets or TARGETS
    for rel in files:
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            print("  缺文件", rel)
            continue
        _ours = literals(p)
        for k, (s, e, c) in enumerate(_ours):
                if not is_damaged(c):
                    continue
                en = align_upstream(rel, c, k=k, ours_len=len(_ours))
                rows.append({"file": rel, "zh": c, "en": en, "len": len(c), "k": k})
    with io.open(QUEUE, "w", encoding="utf-8", newline="\n") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    noalign = sum(1 for r in rows if not r["en"])
    print("损坏串 %d 条，其中能按内容对齐上游 %d 条，未对齐 %d 条 → %s"
          % (len(rows), len(rows) - noalign, noalign, QUEUE))
    from collections import Counter
    for fn, n in Counter(r["file"] for r in rows).most_common():
        print("  %3d %s" % (n, fn))
    for r in rows:
        if not r["en"]:
            print("  [未对齐]", r["file"].split("/")[-1], "|", r["zh"][:90])


def load(p):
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


def cmd_run(limit):
    q = load(QUEUE)
    okd = {o["zh"] for o in load(DONE) if o.get("status") == "ok"}
    todo = [r for r in q if r["zh"] not in okd and r["en"]][:limit]
    out = io.open(DONE, "a", encoding="utf-8", newline="\n")
    ok = bad = 0
    for i, r in enumerate(todo, 1):
        try:
            txt = ask(r["en"]).strip().strip("`").strip()
        except Exception as e:
            print("ERR", str(e)[:70])
            continue
        why = valid(r["en"], txt)
        st = "ok" if not why else "rejected"
        ok += st == "ok"
        bad += st != "ok"
        out.write(json.dumps({"file": r["file"], "zh": r["zh"], "en": r["en"][:400],
                              "new": txt, "why": why, "status": st}, ensure_ascii=False) + "\n")
        if i % 5 == 0:
            out.flush()
            print("  %d/%d ok=%d rejected=%d" % (i, len(todo), ok, bad))
    out.close()
    print("完成 ok=%d rejected=%d" % (ok, bad))


def cmd_apply(dry):
    ans = {}
    for o in load(DONE):
        if o.get("status") == "ok" and o.get("new") and o.get("zh"):
            ans[(o["file"], o["zh"])] = o["new"]
    hits = bad = 0
    byfile = {}
    for (rel, zh), new in ans.items():
        byfile.setdefault(rel, []).append((zh, new))
    for rel, items in byfile.items():
        p = os.path.join(SRC, rel)
        if not os.path.exists(p):
            continue
        orig = io.open(p, encoding="utf-8", errors="ignore").read()
        t = orig
        for zh, new in items:
            if t.count(zh) != 1:
                continue
            cand = t.replace(zh, new, 1)
            if dry:
                t = cand
                hits += 1
                continue
            io.open(p, "w", encoding="utf-8", errors="replace").write(cand)
            rc = subprocess.run(["node", "--check", p], capture_output=True)
            if rc.returncode != 0:
                bad += 1
                print("  回滚", rel.split("/")[-1], "|", zh[:40])
                continue
            t = cand
            hits += 1
        if not dry:
            io.open(p, "w", encoding="utf-8", errors="replace").write(t)
    print("回填 %d 处%s，回滚 %d" % (hits, "（dry-run）" if dry else "", bad))


def cmd_stat():
    q, d = load(QUEUE), load(DONE)
    okn = sum(1 for o in d if o.get("status") == "ok")
    print("队列 %d，ok %d，rejected %d" % (len(q), okn, len(d) - okn))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", nargs="?", default="stat")
    ap.add_argument("--limit", type=int, default=120)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    if a.cmd == "scan":
        cmd_scan()
    elif a.cmd == "run":
        cmd_run(a.limit)
    elif a.cmd == "apply":
        cmd_apply(a.dry_run)
    else:
        cmd_stat()


if __name__ == "__main__":
    main()
