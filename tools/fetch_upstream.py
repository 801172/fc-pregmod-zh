# -*- coding: utf-8 -*-
r"""从上游英文仓库抓取「死判断」涉及的源文件，存到 tools\upstream\ 便于离线对齐。

上游：https://gitgud.io/pregmodfan/fc-pregmod  （pregmod-master 分支）
用法：python tools\fetch_upstream.py
"""
import io
import json
import os
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
CLS = os.path.join(WC, "tools", "cjk_compare_classified.json")
OUT = os.path.join(WC, "tools", "upstream")
BASE = "https://gitgud.io/pregmodfan/fc-pregmod/-/raw/pregmod-master/"


def main():
    os.makedirs(OUT, exist_ok=True)
    cls = json.load(io.open(CLS, encoding="utf-8"))
    files = sorted({h["file"] for h in cls["死判断"]["all"]} |
                   {h["file"] for h in cls.get("待查", {}).get("all", [])})
    print("待抓文件 %d 个" % len(files))
    ok = fail = 0
    for rel in files:
        url = BASE + urllib.parse.quote(rel)
        dst = os.path.join(OUT, rel.replace("/", os.sep))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if os.path.exists(dst) and os.path.getsize(dst) > 200:
            ok += 1
            continue
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "curl/8"})
            data = urllib.request.urlopen(req, timeout=90).read()
            io.open(dst, "wb").write(data)
            ok += 1
        except Exception as e:
            print("  FAIL %-70s %s" % (rel, str(e)[:50]))
            fail += 1
    print("成功 %d，失败 %d → %s" % (ok, fail, OUT))


if __name__ == "__main__":
    main()
