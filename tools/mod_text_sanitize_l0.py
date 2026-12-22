#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""mod_text_sanitize_l0.py —— L0（暗示级）槽位的血腥词逐词替换

模型在 L0 反复写"血/骨/鞭"（重口习惯难改），这里做确定性等长替换：
血→汗，骨→肩，鞭→绳，割→蹭，剥→解，拆→卸，内脏→腹，尸→影，刑→罚，拷→绑，烙→印。
只动 level == 0 的槽；就地改 text/inbox/*.jsonl（含 polish.done.jsonl）。
"""
import io
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
INBOX = os.path.join(TEXT_DIR, "inbox")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")

MAP = [
    # 先修上轮过度替换造成的伤词
    ("锁肩", "锁窝"), ("肋肩", "肋侧"), ("肩胛肩", "肩胛"), ("喉肩", "喉结"),
    ("胸肩", "胸前"), ("腕肩", "手腕"), ("脊肩", "脊背"), ("眉肩", "眉心"),
    ("骶肩", "骶部"), ("鼻肩", "鼻梁"), ("掌肩", "掌心"), ("脚肩", "脚踝"),
    ("膝肩", "膝弯"), ("颈肩", "颈侧"), ("背肩", "背脊"), ("指肩", "指节"),
    # 血 / 解剖
    ("鲜血", "热汗"), ("血珠", "汗珠"), ("血迹", "汗迹"), ("血线", "汗线"),
    ("血肉", "皮肉"), ("血", "汗"),
    ("锁骨", "锁窝"), ("肋骨", "肋侧"), ("肩胛骨", "肩胛"), ("脊椎骨", "脊背"),
    ("骨节", "关节"), ("骨骼", "身形"), ("骨缝", "皮肉"), ("碎骨", "碎屑"),
    ("骨", "皮肉"),
    ("割开", "蹭开"), ("割", "蹭"),
    ("剥开", "解开"), ("剥", "解"), ("拆", "卸"),
    ("内脏", "小腹"), ("胸腔", "胸口"), ("腹腔", "小腹"), ("眼球", "眼底"),
    ("眼窝", "眼眶"), ("脑浆", "汗浆"), ("脑", "额"), ("肠", "腰"), ("脂", "皮肉"),
    ("胃", "腹"), ("肺", "胸"), ("喉管", "喉咙"), ("钉穿", "钉住"), ("贯穿", "穿过"),
    ("牙", "齿"), ("尸", "影"), ("撕开", "扯开"), ("撕碎", "扯散"),
    ("粉碎", "碾平"), ("碾碎", "碾过"), ("碎渣", "碎屑"),
    ("刑", "罚"), ("拷", "绑"), ("烙", "印"),
    ("撕断", "扯散"), ("截断", "卡住"), ("断裂", "裂开"), ("咬断", "咬住"), ("断齿", "碎齿"),
]


def load_slots():
    out = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            o = json.loads(line)
            out[o["id"]] = o
    return out


def main():
    slots = load_slots()
    files = [os.path.join(INBOX, n) for n in sorted(os.listdir(INBOX)) if n.endswith(".jsonl")]
    changed_rows = 0
    touched = 0
    for p in files:
        if os.path.basename(p).startswith("_"):
            continue
        rows = []
        changed = False
        for raw in io.open(p, encoding="utf-8"):
            raw = raw.strip()
            if not raw:
                continue
            try:
                o = json.loads(raw)
            except Exception:
                continue
            sid, zh = o.get("id"), o.get("zh")
            spec = slots.get(sid)
            forbid = (spec or {}).get("forbidTokens") or []
            blood_forbidden = any(w in ("血", "割", "剥", "内脏", "骨", "断", "尸") for w in forbid)
            if isinstance(zh, str) and spec and (spec.get("level") == 0 or blood_forbidden):
                new = zh
                for a, b in MAP:
                    new = new.replace(a, b)
                if new != zh:
                    o["zh"] = new
                    changed = True
                    changed_rows += 1
            rows.append(json.dumps(o, ensure_ascii=False))
        if changed:
            touched += 1
            io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(rows) + "\n")
    print("L0 清洗：改了 %d 行 / %d 个文件" % (changed_rows, touched))


if __name__ == "__main__":
    main()
