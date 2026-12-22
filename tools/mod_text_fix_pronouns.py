#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""mod_text_fix_pronouns.py —— 把写死的「他/他的/她/她的」改回占位符

只在该槽位的 placeholders 里有 {{He}} / {{his}} 时才改（其余槽不动）。
- 他的 → {{his}}（若槽有 {{his}}）
- 她的 → {{his}}（若槽有 {{his}}）
- 他/她 → {{He}}（排除 其他/他们/他人/其她 等）
就地改 text/inbox/*.jsonl（polish.done.jsonl 也在内）。
"""
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
INBOX = os.path.join(TEXT_DIR, "inbox")
SLOTS = os.path.join(TEXT_DIR, "slots.jsonl")

HE = re.compile(r"(?<!其)他(?!们|人|者|乡|处|方)")
SHE = re.compile(r"(?<!其)她(?!们)")


def main():
    slots = {}
    for line in io.open(SLOTS, encoding="utf-8"):
        line = line.strip()
        if line:
            o = json.loads(line)
            slots[o["id"]] = o

    files = [os.path.join(INBOX, n) for n in sorted(os.listdir(INBOX)) if n.endswith(".jsonl")]
    touched = 0
    changed_rows = 0
    for p in files:
        if os.path.basename(p).startswith("_"):
            continue
        rows = []
        changed_here = False
        for raw in io.open(p, encoding="utf-8"):
            raw = raw.strip()
            if not raw:
                continue
            try:
                o = json.loads(raw)
            except Exception:
                continue
            sid = o.get("id")
            zh = o.get("zh")
            spec = slots.get(sid)
            if not spec or not isinstance(zh, str):
                rows.append(raw)
                continue
            ph = spec.get("placeholders") or []
            # 占位符大小写先归一（模型爱写 {{His}}/{{he}}）
            new = (zh.replace("{{His}}", "{{his}}").replace("{{HE}}", "{{He}}")
                       .replace("{{he}}", "{{He}}").replace("{{She}}", "{{He}}")
                       .replace("{{Her}}", "{{her}}").replace("{{Him}}", "{{him}}")
                       .replace("{{NAME}}", "{{name}}"))
            if "{{his}}" in ph:
                new = new.replace("他的", "{{his}}").replace("她的", "{{his}}")
            if "{{He}}" in ph:
                new = HE.sub("{{He}}", new)
                new = SHE.sub("{{He}}", new)
            else:
                # 槽里没声明 He 占位符：误写进来的占位符还成"她"，写死的"他"也改成"她"
                new = new.replace("{{His}}", "她的").replace("{{his}}", "她的")
                new = new.replace("{{He}}", "她").replace("{{her}}", "她").replace("{{him}}", "她")
                new = new.replace("他的", "她的")
                new = HE.sub("她", new)
            # 任何未声明的占位符一律还原成汉字
            for m in list(re.findall(r"\{\{[^{}]*\}\}", new)):
                if m not in ph:
                    lit = "她的" if m.lower() in ("{{his}}", "{{her}}", "{{him}}") else "她"
                    new = new.replace(m, lit)
            # 未声明的占位符还原成汉字
            for ph_name, lit in (("{{She}}", "她"), ("{{she}}", "她"), ("{{Her}}", "她"),
                                 ("{{her}}", "她"), ("{{Him}}", "她"), ("{{him}}", "她"),
                                 ("{{He}}", None), ("{{his}}", None), ("{{His}}", None)):
                if ph_name in new and ph_name not in ph:
                    if lit:
                        new = new.replace(ph_name, lit)
                    else:
                        new = new.replace(ph_name, "她" if ph_name != "{{his}}" else "她的")
            # 声明了却没写：把第一个"她/她的"换成占位符
            if "{{his}}" in ph and "{{his}}" not in new and "{{His}}" not in new:
                if "她的" in new:
                    new = new.replace("她的", "{{his}}", 1)
            if "{{He}}" in ph and "{{He}}" not in new:
                m = HE.search(new) or SHE.search(new)
                if m:
                    new = new[:m.start()] + "{{He}}" + new[m.end():]
            if new != zh:
                o["zh"] = new
                changed_here = True
                changed_rows += 1
            rows.append(json.dumps(o, ensure_ascii=False))
        if changed_here:
            touched += 1
            io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(rows) + "\n")
    print("改了 %d 行 / %d 个文件" % (changed_rows, touched))


if __name__ == "__main__":
    main()
