# -*- coding: utf-8 -*-
r"""发布前回归检查（一条命令跑完，输出 tools\release-check.md）。

检查项：
  1 产物：存在 / 体积 / 时间 / `⟦` `⟧` 残留数
  2 语法：全树 js `node --check`，统计失败文件
  3 门禁：gate_report.txt 总数 + 定论分布（若已生成 gate_verdicts_master.md）
  4 状态字段：英文域里的中文赋值残余字段数（调用 field_lang_audit 的核心统计）
  5 宏队列：macro_rewrite 剩余条数
  6 体积对比：我们 source js 总字节 vs 上游 archive js 总字节（相对膨胀率）

用法：python tools\release_check.py
"""
import io
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
SRC = os.path.join(WC, "source")
HTML = os.path.join(SRC, "bin", "FC_pregmod.html")
UP = os.path.join(WC, "tools", "upstream_archive", "fc-pregmod-4.0.0-alpha.40", "src")
REPORT = r"C:\FreeCities\fc-pregmod-zh\tools\gate_report.txt"
MASTER = os.path.join(WC, "tools", "gate_verdicts_master.md")
TR = os.path.join(WC, "translation")
OUT = os.path.join(WC, "tools", "release-check.md")
TOOLS = os.path.join(WC, "tools")

HAN = re.compile(r"[\u4e00-\u9fff]")
SETF = re.compile(r'\.([\w$]+)\s*=(?!=)(?!>)\s*"((?:[^"\\]|\\.)*)"')
CMPF = re.compile(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"((?:[^"\\]|\\.)*)"')


def js_files(root):
    for dp, dn, fn in os.walk(root):
        if "node_modules" in dp or ".git" in dp:
            continue
        for f in fn:
            if f.endswith(".js"):
                yield os.path.join(dp, f)


def main():
    res = []

    # 1 产物
    if os.path.exists(HTML):
        size = os.path.getsize(HTML)
        cnt = 0
        with io.open(HTML, encoding="utf-8", errors="replace") as f:
            for chunk in iter(lambda: f.read(1 << 20), ""):
                cnt += chunk.count("⟦") + chunk.count("⟧")
        import datetime
        mt = datetime.datetime.fromtimestamp(os.path.getmtime(HTML)).strftime("%Y-%m-%d %H:%M")
        res.append(("产物", "PASS" if cnt == 0 else "FAIL",
                    "%.1f MB，时间 %s，占位符残留 %d" % (size / 1048576, mt, cnt)))
    else:
        res.append(("产物", "FAIL", "缺少 source\\bin\\FC_pregmod.html"))

    # 2 语法
    bad, tot = [], 0
    for p in js_files(SRC):
        tot += 1
        rc = subprocess.run(["node", "--check", p], capture_output=True)
        if rc.returncode != 0:
            bad.append(os.path.relpath(p, SRC))
    res.append(("语法", "PASS" if not bad else "FAIL",
                "%d 个 js，失败 %d%s" % (tot, len(bad), ("：" + ", ".join(bad[:5])) if bad else "")))

    # 3 门禁
    if os.path.exists(REPORT):
        total = None
        for l in io.open(REPORT, encoding="utf-8", errors="replace"):
            m = re.search(r"总计：(\d+) 条", l)
            if m:
                total = int(m.group(1))
        verdicts = ""
        if os.path.exists(MASTER):
            c = Counter()
            KINDS = ("设计如此-中文字段", "设计如此-中文文本匹配", "设计如此-双键查表",
                     "设计如此-汉化侧新增文件", "误报-三元表达式", "误报-数组字面量",
                     "已证-中文域", "待核")
            for l in io.open(MASTER, encoding="utf-8", errors="replace"):
                if not l.startswith("| "):
                    continue
                if not any(l.strip().startswith('| ' + c0 + ' ') for c0 in ('switch case','对象 key','includes()','比较 ===')):
                    continue
                for k in KINDS:
                    if k in l:
                        c[k] += 1
                        break
            verdicts = "；定论 " + "，".join("%s %d" % (k, v) for k, v in c.most_common())
        res.append(("门禁", "PASS" if total is not None else "WARN",
                    "总计 %s 条%s" % (total, verdicts)))
    else:
        res.append(("门禁", "WARN", "无 gate_report.txt（先跑 build_with_gate.bat）"))

    # 4 状态字段
    st = defaultdict(Counter)
    for p in js_files(SRC):
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        for m in SETF.finditer(t):
            st[m.group(1)]["CN" if HAN.search(m.group(2)) else "EN"] += 1
        for m in CMPF.finditer(t):
            st[m.group(1)]["CMP_" + ("CN" if HAN.search(m.group(2)) else "EN")] += 1
    audit_bad = None
    tmp = os.path.join(TOOLS, "_audit_tmp.txt")
    try:
        with io.open(tmp, "w", encoding="utf-8") as fh:
            subprocess.run([sys.executable, os.path.join(TOOLS, "field_lang_audit.py")],
                           stdout=fh, stderr=subprocess.STDOUT, timeout=1200)
        for l in io.open(tmp, encoding="utf-8", errors="replace"):
            m = re.search(r"英文域里的中文赋值：(\d+)", l)
            if m:
                audit_bad = int(m.group(1))
    except Exception as e:
        audit_bad = None
    res.append(("状态字段", "PASS" if (audit_bad is not None and audit_bad <= 20) else ("WARN" if audit_bad is not None else "WARN"),
                "英文域仍有中文赋值的字段 %s 个（口径=field_lang_audit）" % (audit_bad if audit_bad is not None else "未测")))

    # 5 宏队列
    q = d = 0
    if os.path.exists(os.path.join(TR, "macro_queue.jsonl")):
        q = sum(1 for l in io.open(os.path.join(TR, "macro_queue.jsonl"), encoding="utf-8") if l.strip())
    if os.path.exists(os.path.join(TR, "macro_done.jsonl")):
        for l in io.open(os.path.join(TR, "macro_done.jsonl"), encoding="utf-8"):
            if l.strip() and '"ok"' in l:
                d += 1
    res.append(("宏重写", "PASS" if q == 0 or d >= q else "WARN", "队列 %d，已完成 %d" % (q, d)))

    # 6 体积
    ours = sum(os.path.getsize(p) for p in js_files(SRC) if "001-lib" not in p)
    ups = sum(os.path.getsize(p) for p in js_files(UP)) if os.path.exists(UP) else 0
    ratio = (ours / ups) if ups else 0
    res.append(("体积", "PASS" if 0.8 <= ratio <= 1.4 else "WARN",
                "我们 %.1f MB / 上游 %.1f MB（比率 %.2f）" % (ours / 1048576, ups / 1048576, ratio)))

    print("发布前回归检查")
    for name, st_, detail in res:
        print("  [%s] %-8s %s" % (st_, name, detail))
    head = ["# 发布前回归检查", ""]
    head += ["| 项 | 结果 | 详情 |", "|---|---|---|"]
    for name, st_, detail in res:
        head.append("| %s | **%s** | %s |" % (name, st_, detail.replace("|", "\\|")))
    fails = [r for r in res if r[1] == "FAIL"]
    head += ["", "结论：%s" % ("**存在 FAIL，不可发布**" if fails else "无 FAIL，可以进入打包（WARN 需人工确认）")]
    io.open(OUT, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
    print("报告", OUT)
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
