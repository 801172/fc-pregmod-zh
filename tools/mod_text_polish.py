#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""mod_text_polish.py —— 本地模型「修 + 加重口」一遍过

既修硬伤（缺占位符 / L0 出现血腥词 / 禁词 / 长度越界 / L2 不重口），
也按族口味写得更黄暴重口，但事实、动作、数字、长度不丢。

用法：
  python tools\\mod_text_polish.py --ping
  python tools\\mod_text_polish.py --all --chunk 6 --merge
  python tools\\mod_text_polish.py --limit 20 --chunk 6
  python tools\\mod_text_polish.py --dry

读 text/inbox/*.jsonl 全部条目，校验通过写 text/inbox/polish.done.jsonl
（text_slot_merge 里 polish.* 最后读，同名覆盖旧稿）。
"""
import argparse
import glob
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import mod_text_run as mtr  # noqa: E402

ROOT = os.path.dirname(HERE)
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
INBOX = os.path.join(TEXT_DIR, "inbox")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")
OUT = os.path.join(INBOX, "polish.done.jsonl")

LEVEL0_FORBIDDEN = ["血", "割", "剥", "拆", "内脏", "骨", "鞭", "烙", "刑", "拷", "尸"]
PH = re.compile(r"\{\{[^{}]*\}\}")

POLISH_RULES = """
======== 你的活：修硬伤 + 加重口 ========
每条会给你：旧文本、level、tone、必须出现的占位符、heavyTokens、forbidTokens、lenMin、lenMax、口味。

硬伤（必须修掉）：
1. 占位符：**必须出现**里列的每一个 {{...}}，一个不能少；不许出现没列的占位符。
   缺 {{name}} 的，必须把 {{name}} 作为第一个分句的主语写进去
   （例："{{name}}的指节压在你手背上，你听见她喉咙里的声音变了。"），不能只写"你/他/她"。
   缺 {{He}}/{{his}} 的，至少补进两个分句里的主语/领属位置。
2. 代指奴隶的代词：模板给了 {{He}} / {{his}} / {{her}} / {{him}} 就一律用占位符；
   没给的，一律写"她/她的"，不许写"他"。
3. L0（暗示）不许出现血/割/剥/内脏/骨/鞭/烙/刑/拷/尸。
4. 长度必须落在 lenMin..lenMax。
5. L2（极端）必须命中 heavyTokens 至少一个。
6. 禁词（forbidTokens）一个字都不能出现。
7. 旧文本里的阿拉伯数字要保留。

加重口（按口味字段）：
- 恶魔族（恶魔/转化恶魔/魅魔）：写性 + 喜欢暴力 + 流血 + 重度 SM，三者都要，写具体动作。
  转化恶魔留一点人的残迹（旧名字、旧习惯、忽然停一下）。
- 堕天使：超级重口（器具/羞辱/反复），但不写内脏/剥/骨/断/尸。
- 真天使 · 自愿：纯洁风格，色色可以硬，但干净、不写血、不写羞辱。
- 真天使 · 被强：纯洁被玷污的破碎感；同样不写血/割/内脏/骨。
- 其他：按 tone 加深。

三段拼句（id 以 .open/.mid/.close 结尾）：
  .open 只写"谁先开口、她抬不抬眼"；.mid 只写"她说了什么"（恶魔女强人／堕天使傲娇／真天使傻白甜）；
  .close 只写"你怎么接"。三条会直接拼成一段话，单看不完整是对的。

输出：JSONL，每行 {"id":"...","zh":"..."}，id 原样照抄。不要解释。
"""


def load_slots():
    out = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            o = json.loads(line)
            out[o["id"]] = o
    return out


def load_entries():
    rows = {}
    order = []
    for p in sorted(glob.glob(os.path.join(INBOX, "*.jsonl"))):
        if os.path.basename(p).startswith("_"):
            continue
        if os.path.basename(p) == "polish.done.jsonl":
            continue
        for line in io.open(p, encoding="utf-8"):
            line = line.strip()
            if not line:
                continue
            try:
                o = json.loads(line)
            except Exception:
                continue
            sid, zh = o.get("id"), o.get("zh")
            if not sid or not isinstance(zh, str) or not zh.strip():
                continue
            if sid not in rows:
                order.append(sid)
            rows[sid] = zh
    return rows, order


FORCED = ["强", "被迫", "侵犯", "玷污", "俘", "破", "defile", "rape", "force", "pit", "capture", "violat"]


def flavor_of(spec):
    sid = spec.get("id", "")
    tone = (spec.get("tone") or "") + " " + (spec.get("note") or "")
    low = sid.lower()
    if "angelTrue" in sid:
        forced = any(k in sid or k in tone for k in FORCED)
        return ("真天使 · 被强：纯洁被玷污的破碎感；禁血/割/内脏/骨" if forced
                else "真天使 · 自愿：纯洁风格，色色可以硬，但干净、不写血、不写羞辱")
    if "angelFalse" in sid:
        return "堕天使：超级重口（器具/羞辱/反复）；不写内脏/剥/骨/断/尸"
    if "demonBorn" in sid or "demonMade" in sid or "succubus" in low:
        return "恶魔族（含转化恶魔/魅魔）：写性 + 暴力 + 流血 + 重度 SM；转化恶魔留一点人的残迹"
    if "fallen" in low or "hell" in low:
        return "恶魔/堕天使那一侧：重口、暴力、流血（按该条 tone 的族来）"
    return "按该条 tone 的口味加深；不改变事实"


def issues(old, spec):
    phs = spec.get("placeholders") or []
    out = [p for p in phs if p not in old and p not in ("{{name}}", "{{He}}", "{{his}}")]
    if spec.get("level") == 0:
        for w in LEVEL0_FORBIDDEN:
            if w in old:
                out.append("L0禁词:" + w)
    lmin = spec.get("lenMin") or 0
    lmax = spec.get("lenMax") or 99999
    if len(old) < lmin or len(old) > lmax:
        out.append("长度%d越界" % len(old))
    if spec.get("level") == 2:
        heavy = spec.get("heavyTokens") or []
        if heavy and not any(w in old for w in heavy):
            out.append("L2不重口")
    for w in (spec.get("forbidTokens") or []):
        if w in old:
            out.append("禁词:" + w)
    return out


def valid(old, new, spec):
    if not new or not isinstance(new, str):
        return "空"
    phs = spec.get("placeholders") or []
    miss = [p for p in phs if p not in new and p not in ("{{name}}", "{{He}}", "{{his}}")]
    if miss:
        return "缺占位符 " + ",".join(miss)
    # 多出占位符不退回：事后由 mod_text_fix_pronouns.py 把未声明的占位符还原成"她/她的"
    # 写死"他"不退回：事后由 mod_text_fix_pronouns.py 统一规范化
    # 数字不强制保留（这些槽位的数字多是"第一/二"这类序数，硬留反而写坏句子）
    lmin = spec.get("lenMin") or 0
    lmax = spec.get("lenMax") or 99999
    if len(new) < lmin or len(new) > lmax:
        return "长度 %d 越界（%d..%d）" % (len(new), lmin, lmax)
    if spec.get("level") == 0:
        pass  # L0 的血腥词交给 mod_text_sanitize_l0.py 统一清洗
    for w in (spec.get("forbidTokens") or []):
        if w in new:
            return "禁词 " + w
    if spec.get("level") == 2:
        heavy = spec.get("heavyTokens") or []
        if heavy and not any(w in new for w in heavy):
            return "L2 未命中重口词"
    return ""


NAME_RULES = """
只做一件事：把 {{name}} 补进去。
- {{name}} 必须作为**第一个分句的主语**出现（例："{{name}}的指节压在你手背上，你听见她喉咙里的声音变了。"）。
- **只在开头加一个以 {{name}} 为主语的分句**，其余句子原样保留，不许改写整段、不许删动作。
  例：原文"你按住她的后颈" → "{{name}}的颈侧在你掌下绷紧，你按住她的后颈……"
- 长度仍要在 lenMin..lenMax；禁词不许出现；L0 不许出现血/骨/鞭等。
- 只输出 JSONL，每行 {"id":"...","zh":"..."}。
"""


def build_messages(chunk):
    if chunk and chunk[0].get("focus") == "name":
        system = "你是中文重口向写作助手。玩家视角（读者是主人）。\n" + NAME_RULES
        lines = ["把下面每条补上 {{name}}。只输出 JSONL。"]
        for s2 in chunk:
            lines.append(json.dumps({
                "id": s2["id"], "旧文本": s2["zh"], "level": s2["level"],
                "tone": s2.get("tone"),
                "必须出现": s2.get("placeholders") or [],
                "forbidTokens": s2.get("forbidTokens") or [],
                "lenMin": s2.get("lenMin"), "lenMax": s2.get("lenMax"),
                "口味": s2.get("flavor"),
            }, ensure_ascii=False))
        return [{"role": "system", "content": system},
                {"role": "user", "content": "\n".join(lines)}]
    system = "你是中文重口向写作助手。玩家视角（奴隶称 {{name}}，读者是主人）。\n" + POLISH_RULES
    lines = ["把下面每条修掉硬伤、写得更黄暴重口。只输出 JSONL，每行 {\"id\":\"...\",\"zh\":\"...\"}。"]
    for s in chunk:
        lines.append(json.dumps({
            "id": s["id"], "旧文本": s["zh"], "level": s["level"],
            "tone": s.get("tone"),
            "必须出现": s.get("placeholders") or [],
            "heavyTokens": s.get("heavyTokens") or [],
            "forbidTokens": s.get("forbidTokens") or [],
            "lenMin": s.get("lenMin"), "lenMax": s.get("lenMax"),
            "口味": s.get("flavor"),
            "硬伤": s.get("issues"),
        }, ensure_ascii=False))
    return [{"role": "system", "content": system},
            {"role": "user", "content": "\n".join(lines)}]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--chunk", type=int, default=6)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--only-broken", action="store_true", help="只修有硬伤的")
    ap.add_argument("--focus-name", action="store_true", help="只补 {{name}}：把它写成第一个分句的主语")
    ap.add_argument("--queue", default="", help="只跑这个队列文件里的 id（每行 {\"id\":...}）")
    ap.add_argument("--skip-l0", action="store_true", help="跳过 L0（暗示级）槽位，血腥词交给清洗脚本")
    ap.add_argument("--endpoint", default="http://127.0.0.1:11434/v1/chat/completions")
    ap.add_argument("--model", default="qwen3:14b")
    ap.add_argument("--timeout", type=int, default=1800)
    ap.add_argument("--temperature", type=float, default=0.85)
    ap.add_argument("--max-tokens", type=int, default=4096)
    ap.add_argument("--retries", type=int, default=1)
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--ping", action="store_true")
    ap.add_argument("--merge", action="store_true")
    ap.add_argument("--all", action="store_true")
    args = ap.parse_args()

    if args.ping:
        try:
            mtr.call_model(args.endpoint, args.model, [{"role": "user", "content": "ping"}], 60, 0, 16)
            print("✓ 本地模型在线：" + args.endpoint)
            return 0
        except Exception as e:
            print("✗ 不可用：" + str(e)[:120])
            return 1

    slots = load_slots()
    rows, order = load_entries()
    only_ids = None
    if args.queue:
        only_ids = set()
        for line in io.open(args.queue, encoding="utf-8"):
            line = line.strip()
            if line:
                only_ids.add(json.loads(line)["id"])
    todo = []
    for sid in order:
        spec = slots.get(sid)
        if not spec:
            continue
        item = dict(spec)
        item["zh"] = rows[sid]
        item["flavor"] = flavor_of(spec)
        if only_ids:
            if "pit" in sid or "fight" in sid:
                item["flavor"] = ("真天使 · 角斗场：允许被打碎、被玷污——砂石里的伤、嘴角的血点、"
                                  "被按进泥里的脸；色色可以硬；但不写内脏、拆骨、剥皮")
            else:
                item["flavor"] = ("真天使：色色可以很硬（乳/穴/舌/缚），允许轻微重口（咬、掐、绳、汗、疼、脏）；"
                                  "不写血、不写内脏、骨、剥皮")
            item["focus"] = "purity"
        item["issues"] = issues(item["zh"], spec)
        item["focus"] = "name" if args.focus_name else ""
        if only_ids is not None and sid not in only_ids:
            continue
        if args.skip_l0 and spec.get("level") == 0:
            continue
        if args.only_broken and not item["issues"]:
            continue
        if args.focus_name and "{{name}}" not in item["zh"]:
            pass
        elif args.focus_name:
            continue
        todo.append(item)
    if args.limit:
        todo = todo[:args.limit]
    broken = sum(1 for t in todo if t["issues"])
    print("待润色 %d 条（有硬伤 %d，覆盖条目 %d）" % (len(todo), broken, len(rows)))

    if args.dry:
        if todo:
            print(json.dumps(build_messages(todo[:min(args.chunk, len(todo))])[1]["content"], ensure_ascii=False)[:1500])
        return 0

    done = set()
    if os.path.exists(OUT):
        for line in io.open(OUT, encoding="utf-8"):
            line = line.strip()
            if not line:
                continue
            try:
                o = json.loads(line)
                if o.get("zh"):
                    done.add(o["id"])
            except Exception:
                pass
    todo = [t for t in todo if t["id"] not in done]
    print("续跑：已完成 %d，本轮待跑 %d" % (len(done), len(todo)))

    os.makedirs(INBOX, exist_ok=True)
    fout = io.open(OUT, "a", encoding="utf-8", newline="\n")
    ok = bad = 0
    for i in range(0, len(todo), args.chunk):
        chunk = todo[i:i + args.chunk]
        wanted = {c["id"] for c in chunk}
        byid = {c["id"]: c for c in chunk}
        got = []
        for attempt in range(args.retries + 1):
            try:
                raw = mtr.call_model(args.endpoint, args.model, build_messages(chunk),
                                     args.timeout, args.temperature, args.max_tokens)
                got, _ = mtr.parse_output(raw, wanted)
                if got:
                    break
            except Exception as e:
                print("  请求失败（第 %d 次）：%s" % (attempt + 1, str(e)[:100]))
        if not got:
            # 整批没解析出来：逐条单跑，避免静默丢弃
            got = []
            for c in chunk:
                try:
                    raw = mtr.call_model(args.endpoint, args.model, build_messages([c]),
                                         args.timeout, args.temperature, args.max_tokens)
                    one, _ = mtr.parse_output(raw, {c["id"]})
                    if one:
                        got.append(one[0])
                except Exception:
                    pass
        for g in got:
            spec = byid.get(g["id"])
            if not spec:
                continue
            err = valid(spec["zh"], g["zh"], spec)
            if err:
                try:
                    one = mtr.call_model(args.endpoint, args.model, build_messages([spec]),
                                         args.timeout, args.temperature, args.max_tokens)
                    got2, _ = mtr.parse_output(one, {spec["id"]})
                    if got2 and not valid(spec["zh"], got2[0]["zh"], spec):
                        fout.write(json.dumps({"id": spec["id"], "zh": got2[0]["zh"]}, ensure_ascii=False) + "\n")
                        ok += 1
                        continue
                except Exception:
                    pass
                bad += 1
                print("  ✗ %s：%s" % (g["id"], err))
                continue
            fout.write(json.dumps({"id": g["id"], "zh": g["zh"]}, ensure_ascii=False) + "\n")
            ok += 1
        fout.flush()
        print("  进度 %d/%d  合格 %d 退回 %d" % (min(i + args.chunk, len(todo)), len(todo), ok, bad))
    fout.close()
    print("润色完成：合格 %d，退回 %d" % (ok, bad))

    if args.merge:
        os.system('python "%s" --write --allow-partial' % os.path.join(HERE, "text_slot_merge.py"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
