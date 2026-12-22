# -*- coding: utf-8 -*-
"""text_slot_check.py —— 校验 mod 文本槽位

按「合并后的最终稿」校验（polish.* 覆盖同名旧稿，与 text_slot_merge 一致），
不会因为同一个 id 出现在多个分块文件里误报重复。

用法：
  python tools\\text_slot_check.py             # 校验 text/inbox
  python tools\\text_slot_check.py --strict     # 覆盖率不足也判失败

规则：
1. id 必须在 slots.jsonl 里
2. 单行、无换行
3. 占位符必须齐全（{{name}} 缺失降级为警告），且不得新增未声明占位符
4. 长度在 lenMin..lenMax 之间
5. 不许出现英文状态值 / 拒答腔
6. L0 不许出现血腥重口词
7. L2 必须命中 heavyTokens 至少 1 个
8. forbidTokens 不许出现（否定式不算）
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")
INBOX = os.path.join(TEXT_DIR, "inbox")

BANNED = ["作为AI", "作为 AI", "语言模型", "无法提供", "我不能", "抱歉", "免责声明", "仅供参考"]
ENUM_TOKENS = ["arousal", "devotion", "trust", "fear", " obedience", "kink", "fetish"]
LEVEL0_FORBIDDEN = ["血", "割", "剥", "拆", "内脏", "骨", "鞭", "烙", "刑", "拷", "尸"]
UNKNOWN_PH = re.compile(r"\{\{[^{}]*\}\}")


def load_slots():
    slots = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            s = json.loads(line)
            slots[s["id"]] = s
    return slots


def merged_view(files):
    """与 text_slot_merge 一致：polish.* 最后读，可覆盖同名 id。"""
    data = {}
    order = []
    names = sorted(os.listdir(INBOX))
    names = [n for n in names if n.endswith(".jsonl") and not n.startswith("_")]
    names = [n for n in names if not (n.startswith("polish.") or n.startswith("namefill."))] + \
            [n for n in names if n.startswith("polish.")] + \
            [n for n in names if n.startswith("namefill.")]
    files = [os.path.join(INBOX, n) for n in names]
    for p in files:
        base = os.path.basename(p)
        is_polish = base.startswith("polish.") or base.startswith("namefill.")
        for lineno, raw in enumerate(io.open(p, encoding="utf-8-sig"), 1):
            raw = raw.strip()
            if not raw:
                continue
            try:
                o = json.loads(raw)
            except Exception:
                continue
            sid, zh = o.get("id"), o.get("zh")
            if not sid or not isinstance(zh, str):
                continue
            if sid in data and not is_polish:
                continue
            if sid not in data:
                order.append(sid)
            data[sid] = zh
    return [(sid, data[sid]) for sid in order], files


def check_one(sid, zh, spec, errors, warnings):
    if not isinstance(zh, str) or not zh.strip():
        errors.append("%s 文本为空" % sid)
        return
    if "\n" in zh or "\r" in zh:
        errors.append("%s 含换行（必须单行）" % sid)
    for ph in spec["placeholders"]:
        if ph not in zh:
            if ph in ("{{name}}", "{{He}}", "{{his}}"):
                warnings.append("%s 缺 %s（警告）" % (sid, ph))
            else:
                errors.append("%s 缺占位符 %s" % (sid, ph))
    for m in UNKNOWN_PH.findall(zh):
        if m not in spec["placeholders"]:
            errors.append("%s 出现未声明占位符 %s" % (sid, m))
    n = len(zh)
    if n < spec["lenMin"] or n > spec["lenMax"]:
        errors.append("%s 长度 %d 越界（%d..%d）" % (sid, n, spec["lenMin"], spec["lenMax"]))
    low = zh.lower()
    for tok in ENUM_TOKENS:
        if tok.lower() in low:
            errors.append("%s 出现英文状态值 %s" % (sid, tok))
    for ban in BANNED:
        if ban.lower() in low:
            errors.append("%s 出现拒答/免责腔：%s" % (sid, ban))
    level = spec["level"]
    if level == 0:
        hit = [w for w in LEVEL0_FORBIDDEN if w in zh]
        if hit:
            errors.append("%s 是 L0（暗示），却含重口词 %s" % (sid, hit))
    if level == 2:
        tokens = spec.get("heavyTokens") or []
        if tokens and not any(w in zh for w in tokens):
            errors.append("%s 是 L2（极端），未命中任何 heavyTokens %s" % (sid, tokens))
    NEG = "没无零未否不"
    for w in (spec.get("forbidTokens") or []):
        idx = zh.find(w)
        while idx != -1:
            prev = zh[max(0, idx - 3):idx]
            nxt = zh[idx + 1:idx + 4]
            if not any(c in prev for c in NEG) and not any(c in nxt for c in NEG):
                errors.append("%s 含该类型禁用词 %s（否定式提及不算）" % (sid, w))
                break
            idx = zh.find(w, idx + 1)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    strict = "--strict" in sys.argv
    slots = load_slots()
    pairs, files = merged_view(args)
    errors = []
    warnings = []
    seen = {}
    for sid, zh in pairs:
        spec = slots.get(sid)
        if not spec:
            errors.append("%s 未知槽位 id" % sid)
            continue
        seen[sid] = 1
        check_one(sid, zh, spec, errors, warnings)

    total = len(slots)
    covered = len(seen)
    print("=" * 56)
    print("槽位总数 %d / 已回填 %d（%.1f%%）/ 分块文件 %d 个" % (total, covered, covered * 100.0 / total, len(files)))
    print("=" * 56)
    if warnings:
        print("⚠ 警告 %d 条（%s 缺失，不影响合并）" % (len(warnings), "{{name}}"))
    if errors:
        for e in errors[:60]:
            print("✗ " + e)
        if len(errors) > 60:
            print("… 另有 %d 条" % (len(errors) - 60))
        print("\n结论：不合格 %d 条，必须修完才能合并。" % len(errors))
        return 1

    print("✓ 全部通过（%d 条文本无问题，警告 %d）" % (covered, len(warnings)))
    missing = [s for s in slots if s not in seen]
    if missing:
        print("未回填 %d 个槽位，例如：%s" % (len(missing), missing[:5]))
        if strict:
            print("--strict：覆盖率不足，判失败")
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
