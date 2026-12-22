# -*- coding: utf-8 -*-
r"""按 gate_triage.json 里某个分诊桶的文件清单，抓取上游同 tag 的英文源文件。

用法：python tools\fetch_upstream_list.py --bucket 未知-对象key --out tools\upstream_keys
"""
import io
import json
import os
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
TRI = os.path.join(WC, "tools", "gate_triage.json")


def main():
    a = sys.argv[1:]
    bucket = a[a.index("--bucket") + 1] if "--bucket" in a else "未知-对象key"
    tag = a[a.index("--tag") + 1] if "--tag" in a else "4.0.0-alpha.40"
    outreq = a[a.index("--out") + 1] if "--out" in a else r"tools\upstream_keys"
    outdir = outreq if os.path.isabs(outreq) else os.path.join(WC, outreq)
    base = "https://gitgud.io/pregmodfan/fc-pregmod/-/raw/%s/" % urllib.parse.quote(tag)

    tri = json.load(io.open(TRI, encoding="utf-8"))
    files = sorted({r["file"] for r in tri["buckets"].get(bucket, [])})
    print("待抓 %d 个文件" % len(files))
    ok = skip = fail = 0
    fails = []
    for rel in files:
        dst = os.path.join(outdir, rel.replace("/", os.sep))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if os.path.exists(dst) and os.path.getsize(dst) > 200:
            skip += 1
            continue
        try:
            req = urllib.request.Request(base + urllib.parse.quote(rel), headers={"User-Agent": "curl/8"})
            data = urllib.request.urlopen(req, timeout=120).read()
            io.open(dst, "wb").write(data)
            ok += 1
        except Exception as e:
            fails.append((rel, str(e)[:50]))
            fail += 1
    print("抓取成功 %d / 已存在 %d / 失败 %d" % (ok, skip, fail))
    for rel, err in fails[:10]:
        print("  FAIL %-50s %s" % (rel.split("/")[-1], err))


if __name__ == "__main__":
    main()
