# -*- coding: utf-8 -*-
"""text_slot_merge.py —— 把校验通过的文本合并成 plugin/textData.js

用法：
  python tools/text_slot_merge.py            # 合并 text/inbox/*.jsonl
  python tools/text_slot_merge.py --write    # 真的写 plugin/textData.js（默认只报告）
  python tools/text_slot_merge.py --write --allow-partial   # 覆盖率不足也写

产物：mods_dev/zh-religion-core/plugin/textData.js
      App.Religion.textData = { "id": "文本", ... };
"""
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
OUT_JS = os.path.join(ROOT, "mods_dev", "zh-religion-core", "plugin", "textData.js")


def read_inputs():
    inbox = os.path.join(TEXT_DIR, "inbox")
    files = []
    if os.path.isdir(inbox):
        # polish.* 放最后读：同名 id 允许它覆盖旧稿（润色后的版本优先）
        names = [n for n in sorted(os.listdir(inbox)) if n.endswith(".jsonl")]
        names = [n for n in names if not (n.startswith("polish.") or n.startswith("namefill."))] + \
            [n for n in names if n.startswith("polish.")] + \
            [n for n in names if n.startswith("namefill.")]
        files = [os.path.join(inbox, n) for n in names]
    data = {}
    dup = []
    for p in files:
        is_polish = os.path.basename(p).startswith("polish.") or os.path.basename(p).startswith("namefill.")
        with open(p, "r", encoding="utf-8-sig") as f:
            for lineno, raw in enumerate(f, 1):
                if not raw.strip():
                    continue
                try:
                    obj = json.loads(raw)
                except Exception:
                    continue
                sid = obj.get("id")
                zh = obj.get("zh")
                if not sid or not isinstance(zh, str):
                    continue
                if sid in data and not is_polish:
                    dup.append((sid, os.path.basename(p), lineno))
                    continue
                data[sid] = zh
    return data, files, dup


def js_escape(s):
    return (s.replace("\\", "\\\\")
            .replace("\"", "\\\"")
            .replace("\n", "\\n"))


def build_js(data, slots_count, missing):
    lines = []
    lines.append("/* textData.js —— 自动生成，勿手改。来源：tools/text_slot_merge.py */")
    lines.append("App.Religion = App.Religion || {};")
    lines.append("App.Religion.textData = {")
    keys = sorted(data.keys())
    for i, k in enumerate(keys):
        comma = "" if i == len(keys) - 1 else ","
        lines.append("  \"%s\": \"%s\"%s" % (js_escape(k), js_escape(data[k]), comma))
    lines.append("};")
    lines.append("App.Religion.textDataMeta = { total: %d, filled: %d, missing: %d };"
                 % (slots_count, len(data), len(missing)))
    return "\n".join(lines) + "\n"


def main():
    slots_path = os.path.join(TEXT_DIR, "slots.jsonl")
    slots = []
    if os.path.isfile(slots_path):
        with open(slots_path, "r", encoding="utf-8") as f:
            slots = [json.loads(l)["id"] for l in f if l.strip()]
    data, files, dup = read_inputs()
    missing = [s for s in slots if s not in data]
    orphan = [k for k in data if slots and k not in slots]

    print("输入文件 %d 个 / 有效条目 %d / 重复 %d" % (len(files), len(data), len(dup)))
    if dup:
        for d in dup[:5]:
            print("  重复：%s（%s:%d）" % d)
    if orphan:
        print("  ⚠ 有 %d 条 id 不在 slots.jsonl：%s" % (len(orphan), orphan[:3]))
    pct = (len(data) * 100.0 / max(len(slots), 1))
    print("覆盖 %d/%d（%.1f%%）" % (len(data), len(slots), pct))

    if "--write" not in sys.argv:
        print("\n（预演）未写入。确认无误后加 --write。")
        return 0
    if missing and "--allow-partial" not in sys.argv:
        print("\n覆盖不完整（缺 %d），如确实要写入请加 --allow-partial。" % len(missing))
        return 1
    if orphan:
        print("\n有孤儿 id，先跑 text_slot_check.py 修掉再合并。")
        return 1

    js = build_js(data, len(slots), missing)
    with open(OUT_JS, "w", encoding="utf-8", newline="\n") as f:
        f.write(js)
    print("\n已写入 %s（%.1f KB）" % (OUT_JS, os.path.getsize(OUT_JS) / 1024.0))
    return 0


if __name__ == "__main__":
    sys.exit(main())
