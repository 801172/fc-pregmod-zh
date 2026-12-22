# -*- coding: utf-8 -*-
r"""汇总夜间流水线的全部状态数字，供 09:00 晨报使用。

输出 translation\status_snapshot.json 并打印摘要。
用法：python tools\collect_status.py
"""
import io
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
TR = os.path.join(WC, "translation")

CJK = re.compile(r"[\u4e00-\u9fff]")
EN6 = re.compile(r"[A-Za-z]{6,}")


def lines(p):
    if not os.path.exists(p):
        return 0
    with io.open(p, encoding="utf-8", errors="replace") as f:
        return sum(1 for l in f if l.strip())


def load(p):
    out = []
    if not os.path.exists(p):
        return out
    with io.open(p, encoding="utf-8", errors="replace") as f:
        for l in f:
            if l.strip():
                try:
                    out.append(json.loads(l))
                except Exception:
                    pass
    return out


def main():
    segs = load(os.path.join(TR, "segments.jsonl"))
    done = load(os.path.join(TR, "done.jsonl"))
    pdone = load(os.path.join(TR, "patch_done.jsonl"))
    queue = load(os.path.join(TR, "patch_queue.jsonl"))
    dz = {}
    for o in done:
        dz[o["id"]] = o.get("zh") or ""
    st = {}
    half = ratio = clean = 0
    for s in segs:
        z = dz.get(s["id"]) or ""
        if not z:
            st["缺失"] = st.get("缺失", 0) + 1
            continue
        if EN6.search(z):
            half += 1
        elif len(z) / max(len(s.get("text") or ""), 1) < 0.15:
            ratio += 1
        else:
            clean += 1
    qids = {o["id"] for o in queue}
    ok = sum(1 for r in pdone if r["status"] == "ok")
    rej = sum(1 for r in pdone if r["status"] != "ok")
    covered = len(qids & {r["id"] for r in pdone})
    probs = os.path.join(WC, "tools", "case_map_proposals.json")
    verified = 0
    if os.path.exists(probs):
        try:
            verified = sum(1 for o in json.load(io.open(probs, encoding="utf-8")) if o.get("verified"))
        except Exception:
            verified = -1
    snap = {
        "segments": len(segs), "done": len(done),
        "clean": clean, "half": half, "ratio": ratio, "missing": st.get("缺失", 0),
        "队列": len(qids), "已覆盖": covered, "剩余": len(qids) - covered,
        "ok": ok, "rejected": rej, "良品率": round(ok / max(ok + rej, 1), 3),
        "枚举值可验证": verified,
        "case待人工": lines(os.path.join(WC, "tools", "case_fix_review.json")),
        "clothes待人工": lines(os.path.join(WC, "tools", "clothes_fix_review.json")),
        "origin待人工": lines(os.path.join(WC, "tools", "origin_case_manual.json")),
    }
    io.open(os.path.join(TR, "status_snapshot.json"), "w", encoding="utf-8", newline="\n").write(
        json.dumps(snap, ensure_ascii=False, indent=1))
    for k, v in snap.items():
        print("%-10s %s" % (k, v))


if __name__ == "__main__":
    main()
