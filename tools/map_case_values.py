# -*- coding: utf-8 -*-
r"""用本地模型反推「被译掉的中文枚举值 → 英文原名」，并做存在性验证。

策略：
  1. 每个唯一中文值问一次，附带同块英文兄弟值作提示；
  2. 答案必须是纯 ASCII、无 CJK、长度 ≤40；
  3. 验证：该英文是否在源码里作为字面量出现过（出现 ≥1 次才算"可验证"）；
  4. 只有「可验证」的才写入 proposals_verified.jsonl，供 fix_case_values 之类脚本自动回填。

用法：python tools\map_case_values.py [--limit N]
"""
import io
import json
import os
import re
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
REV = os.path.join(WC, "tools", "case_fix_review.json")
CLO = os.path.join(WC, "tools", "clothes_fix_review.json")
OUT = os.path.join(WC, "tools", "case_map_proposals.json")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")
CJK = re.compile(r"[\u4e00-\u9fff]")
LIT = re.compile(r'"((?:\\.|[^"\\])*)"')

SYS = ("你在做《Free Cities》PregMod 的中文本地化反向工程。"
       "给定一个被译成中文的游戏枚举值（衣物名/身体特征名等）和同组英文值，"
       "回答它原本的英文值。只输出英文本身，不要解释、不要加引号；不确定就输出 UNKNOWN。")


def literals():
    s = set()
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
                for m in LIT.finditer(t):
                    v = m.group(1)
                    if v and len(v) <= 60 and not CJK.search(v):
                        s.add(v)
    return s


def ask(zh, sibs):
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0.1, "num_predict": 50},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "中文值：%s\n同组英文值：%s" %
                                     (zh, ", ".join(sibs[:10]) if sibs else "（无）")}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=300).read().decode("utf-8"))
    return ((d.get("message") or {}).get("content") or "").strip()


def main():
    args = sys.argv[1:]
    limit = int(args[args.index("--limit") + 1]) if "--limit" in args else 10 ** 6
    rev = json.load(io.open(REV, encoding="utf-8"))["review"]
    items = {}
    for r in rev:
        items.setdefault(r["zh"], r.get("english_siblings") or [])
    if os.path.exists(CLO):
        for r in json.load(io.open(CLO, encoding="utf-8"))["review"]:
            items.setdefault(r["value"], [])
    print("唯一待定值 %d 个" % len(items))
    lits = literals()
    print("源码字面量集合 %d 个" % len(lits))

    out = []
    t0 = time.time()
    for i, (zh, sibs) in enumerate(sorted(items.items())[:limit], 1):
        try:
            ans = ask(zh, sibs)
        except Exception as e:
            print("ERR", zh[:20], str(e)[:50])
            continue
        ans = ans.strip().strip('"').strip("`").strip()
        if ans.upper().startswith("UNKNOWN") or not ans or CJK.search(ans) or len(ans) > 40:
            out.append({"zh": zh, "proposal": None, "verified": False, "raw": ans[:40]})
            continue
        verified = ans in lits
        out.append({"zh": zh, "proposal": ans, "verified": verified, "siblings": sibs[:6]})
        if i % 25 == 0:
            print("进度 %d/%d  %.1fs/个" % (i, len(items), (time.time() - t0) / i))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(out, ensure_ascii=False, indent=0))
    v = sum(1 for o in out if o.get("verified"))
    print("完成：%d 个值，其中可验证的英文原名 %d 个 → %s" % (len(out), v, OUT))
    for o in out[:8]:
        print("  %-14s → %-24s %s" % (o["zh"][:14], str(o.get("proposal")), "✓" if o.get("verified") else "×"))


if __name__ == "__main__":
    main()
