# -*- coding: utf-8 -*-
r"""用本地模型把「被译坏的 slave.origin case 值」对回候选英文原句（答案限定在候选列表内）。

用法：
  python tools\match_origin_llm.py            # 只输出配对结果
  python tools\match_origin_llm.py --apply    # 回写 newSlaveIntro.js 并做 node --check
"""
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
INTRO = os.path.join(SRC, "src", "npc", "generate", "newSlaveIntro.js")
OUT = os.path.join(WC, "tools", "origin_case_llm.json")
HOST = os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")
MODEL = os.environ.get("LOCAL_MODEL", "qwen3:14b")
CJK = re.compile(r"[\u4e00-\u9fff]")
LIT = re.compile(r'"((?:\\.|[^"\\])*)"|`((?:\\.|[^`\\])*)"')
MARK = re.compile(r"(?:\$he|\$him|\$his|\$He|\$His|\$Him|You sentenced)")

SYS = ("给定一句被机器翻译弄坏的中文句子，和一份候选英文原句列表（编号 1..N）。"
       "判断这句中文原本对应哪一条英文，只输出编号数字；都不像就输出 UNKNOWN。")


def collect():
    cands = set()
    for base in ("src", "js"):
        for dp, dn, fn in os.walk(os.path.join(SRC, base)):
            for f in fn:
                if not f.endswith(".js"):
                    continue
                t = io.open(os.path.join(dp, f), encoding="utf-8", errors="ignore").read()
                for m in LIT.finditer(t):
                    s = m.group(1) if m.group(1) is not None else m.group(2)
                    if s and not CJK.search(s) and len(s) >= 30 and MARK.search(s):
                        cands.add(s)
    return sorted(cands)


def ask(zh, cands):
    listing = "\n".join("%d. %s" % (i + 1, c) for i, c in enumerate(cands))
    body = json.dumps({"model": MODEL, "stream": False, "think": False, "keep_alive": "30m",
                       "options": {"temperature": 0, "num_predict": 12},
                       "messages": [{"role": "system", "content": SYS},
                                    {"role": "user", "content": "中文：%s\n\n候选：\n%s" % (zh, listing)}]},
                      ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(HOST.rstrip("/") + "/api/chat", data=body,
                                headers={"Content-Type": "application/json"})
    d = json.loads(urllib.request.urlopen(req, timeout=300).read().decode("utf-8"))
    return ((d.get("message") or {}).get("content") or "").strip()


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    apply = "--apply" in sys.argv
    t = io.open(INTRO, encoding="utf-8", errors="ignore").read()
    start = t.find("switch (slave.origin)")
    seg = t[start:start + 40000]
    bad = []
    for m in re.finditer(r'case\s+"((?:\\.|[^"\\])*)"', seg):
        v = m.group(1)
        if CJK.search(v) or "$" in v:
            bad.append(v)
    cands = collect()
    print("候选 %d 条，坏 case %d 条" % (len(cands), len(bad)))
    res = []
    for i, v in enumerate(bad, 1):
        try:
            a = ask(v, cands)
        except Exception as e:
            print("ERR", str(e)[:50])
            continue
        m = re.search(r"\d+", a or "")
        idx = int(m.group(0)) - 1 if m else -1
        hit = cands[idx] if 0 <= idx < len(cands) else None
        res.append({"zh": v, "match": hit, "raw": (a or "")[:20]})
        print("  %d/%d %s → %s" % (i, len(bad), v[:34], (hit or "UNKNOWN")[:70]))
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(res, ensure_ascii=False, indent=1))
    ok = [r for r in res if r["match"]]
    print("配对成功 %d / %d" % (len(ok), len(res)))
    if not apply:
        return
    new = t
    for r in ok:
        new = new.replace('case "%s":' % r["zh"], 'case "%s":' % esc(r["match"]), 1)
    io.open(INTRO, "w", encoding="utf-8", newline="\n").write(new)
    rc = subprocess.run(["node", "--check", INTRO], capture_output=True)
    print("已回写 %d 条；node --check rc=%d" % (len(ok), rc.returncode))


if __name__ == "__main__":
    main()
