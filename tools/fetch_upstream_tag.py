# -*- coding: utf-8 -*-
r"""按指定 tag 抓取上游英文源文件（用于精确对齐：tag 与本地版本一致，代码结构几乎逐行相同）。

用法：python tools\fetch_upstream_tag.py [--tag 4.0.0-alpha.40] [--out tools\upstream40]
源文件清单来自 tools\cjk_compare_classified.json 里的「死判断」+「待查」文件。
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


def main():
    a = sys.argv[1:]
    tag = a[a.index("--tag") + 1] if "--tag" in a else "4.0.0-alpha.40"
    outreq = a[a.index("--out") + 1] if "--out" in a else "tools\\upstream40"
    outdir = outreq if os.path.isabs(outreq) else os.path.join(WC, outreq)
    base = "https://gitgud.io/pregmodfan/fc-pregmod/-/raw/%s/" % urllib.parse.quote(tag)
    cls = json.load(io.open(CLS, encoding="utf-8"))
    files = sorted({h["file"] for h in cls["死判断"]["all"]} |
                   {h["file"] for h in cls.get("待查", {}).get("all", [])})
    ok = fail = 0
    for rel in files:
        dst = os.path.join(outdir, rel.replace("/", os.sep))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if os.path.exists(dst) and os.path.getsize(dst) > 200:
            ok += 1
            continue
        try:
            req = urllib.request.Request(base + urllib.parse.quote(rel), headers={"User-Agent": "curl/8"})
            data = urllib.request.urlopen(req, timeout=90).read()
            io.open(dst, "wb").write(data)
            ok += 1
        except Exception as e:
            print("  FAIL %-64s %s" % (rel.split("/")[-1], str(e)[:40]))
            fail += 1
    print("tag %s：成功 %d / 失败 %d → %s" % (tag, ok, fail, outdir))


if __name__ == "__main__":
    main()
