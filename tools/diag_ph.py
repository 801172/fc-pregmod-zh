# -*- coding: utf-8 -*-
r"""诊断：含占位符的补丁在源码里长什么样（宏的真实写法）。"""
import io
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
QUEUE = os.path.join(WC, "translation", "patch_queue.jsonl")
DONE = os.path.join(WC, "translation", "patch_done.jsonl")
SKIP = ("node_modules", ".git", "devTools")

old = {}
for l in io.open(QUEUE, encoding="utf-8", errors="replace"):
    if l.strip():
        o = json.loads(l)
        old[o["id"]] = o["zh"]
new = {}
for l in io.open(DONE, encoding="utf-8", errors="replace"):
    if l.strip():
        o = json.loads(l)
        if o.get("status") == "ok":
            new[o["id"]] = o["zh"]

ph = [(old[k], new[k]) for k in new if k in old and "⟦" in old[k]]
print("含占位补丁 %d 条" % len(ph))

# 取每条的首段（≥8 字）作为探针
probes = []
for o, n in ph:
    head = o.split("⟦")[0]
    if len(head) >= 8:
        probes.append((head[:24], o, n))
print("可用探针 %d 条" % len(probes))

found = 0
for dp, dn, fn in os.walk(SRC):
    if any(x in dp for x in SKIP):
        continue
    for f in fn:
        if not f.endswith(".js"):
            continue
        p = os.path.join(dp, f)
        s = io.open(p, encoding="utf-8", errors="ignore").read()
        for head, o, n in probes:
            i = s.find(head)
            if i < 0:
                continue
            found += 1
            print("\n[%s:%d]" % (os.path.basename(p), s.count("\n", 0, i) + 1))
            print("  源码: %s" % s[max(0, i - 30):i + 160].replace("\n", " ").replace("\t", " "))
            print("  旧译: %s" % o[:120])
            if found >= 4:
                sys.exit(0)
print("探针命中 %d" % found)
