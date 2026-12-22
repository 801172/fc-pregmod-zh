# -*- coding: utf-8 -*-
"""诊断：英文 origin 比较字面量为何查不到中文（看是哪一道闸没过）。"""
import hashlib
import io
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
TR = os.path.join(WC, "translation")


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    zh = {}
    for name in ("done.jsonl", "done2.jsonl", "done3.jsonl"):
        p = os.path.join(TR, name)
        if not os.path.exists(p):
            print("缺文件:", name)
            continue
        for l in io.open(p, encoding="utf-8", errors="replace"):
            if not l.strip():
                continue
            try:
                o = json.loads(l)
            except Exception:
                continue
            if o.get("zh"):
                zh[o["id"]] = o["zh"]
    print("done 词条 %d" % len(zh))

    # 取 newSlaveIntro.js 里所有英文 origin 比较字面量做样本
    p = os.path.join(SRC, "src/npc/generate/newSlaveIntro.js")
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    lits = re.findall(r'\.origin\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"', t)
    en = [x for x in lits if not re.search(r"[\u4e00-\u9fff]", x)]
    print("该文件英文 origin 比较 %d 处 / 中文 %d 处" % (len(en), len(lits) - len(en)))
    for lit in en[:4]:
        sid = hashlib.sha1(esc(lit).encode("utf-8")).hexdigest()[:16]
        print("  id=%s  done命中=%s  lit=%s" % (sid, "是" if sid in zh else "否", lit[:48]))
        # 换一种转义再试（不转义双引号）
        sid2 = hashlib.sha1(lit.encode("utf-8")).hexdigest()[:16]
        print("     备用 id=%s 命中=%s" % (sid2, "是" if sid2 in zh else "否"))

    # 该文件 origin 赋值
    asg = re.findall(r'\.origin\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"', t)
    print("该文件 origin 赋值 %d 处，前 3：" % len(asg))
    for a in asg[:3]:
        print("  ", a[:60])


if __name__ == "__main__":
    main()
