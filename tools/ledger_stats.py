#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""ledger_stats.py —— 把真实数字写进 tools\\进度台账.md 的自动统计块

统计：
  · 文本槽总数 / 已回填 / 各批条数 / 各分级条数
  · 门禁 RED 计数（读 gate_report.txt 第一行）
  · 产物大小与时间
  · 状态统计（tools\\collect_status.py 的产物或 translation 下的状态文件，能读就读）
  · 测试通过情况（跑 5 个 node 测试，只记 通过/失败）
  · 最近一晚运行记录（若有 tools\\run_log.txt）

用法：python tools\\ledger_stats.py
"""
from __future__ import print_function
import io
import json
import os
import re
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
WC = os.path.dirname(HERE)
LEDGER = os.path.join(HERE, "进度台账.md")
SLOTS = os.path.join(WC, "mods_dev", "zh-religion-core", "text", "slots.jsonl")
INBOX = os.path.join(WC, "mods_dev", "zh-religion-core", "text", "inbox")
BATCH = os.path.join(WC, "mods_dev", "zh-religion-core", "text", "batches")
TEXTDATA = os.path.join(WC, "mods_dev", "zh-religion-core", "plugin", "textData.js")
ARTIFACT = os.path.join(WC, "source", "bin", "FC_pregmod.html")
GATE_REPORT = os.path.join(r"C:\FreeCities\fc-pregmod-zh", "tools", "gate_report.txt")
PACK = os.path.join(WC, "mods_dev", "zh-religion-core")

BEGIN = "<!--STATS:BEGIN-->"
END = "<!--STATS:END-->"


def read_slots():
    rows = []
    if not os.path.exists(SLOTS):
        return rows
    with io.open(SLOTS, encoding="utf-8-sig") as f:
        for line in f:
            line = line.strip()
            if line:
                rows.append(json.loads(line))
    return rows


def filled_count():
    n = 0
    if not os.path.isdir(INBOX):
        return 0
    seen = set()
    for name in os.listdir(INBOX):
        if not name.endswith(".jsonl"):
            continue
        try:
            with io.open(os.path.join(INBOX, name), encoding="utf-8-sig") as f:
                for line in f:
                    line = line.strip()
                    if not line:
                        continue
                    o = json.loads(line)
                    if isinstance(o, dict) and o.get("id") and o.get("zh"):
                        seen.add(o["id"])
        except Exception:
            continue
    n = len(seen)
    # 加上已经合并进 textData.js 的
    if os.path.exists(TEXTDATA):
        try:
            src = io.open(TEXTDATA, encoding="utf-8-sig").read()
            for m in re.finditer(r'\n\\s+"([a-zA-Z0-9._]+)"\\s*:', src):
                seen.add(m.group(1))
            n = max(n, len(seen))
        except Exception:
            pass
    return n


def gate_red():
    """门禁报告格式：第 3 行“总计：N 条”，之后是 | 类别 | 文件 | 行 | 片段 |"""
    if not os.path.exists(GATE_REPORT):
        return None, {}
    try:
        red = None
        counts = {}
        with io.open(GATE_REPORT, encoding="utf-8-sig") as f:
            for i, line in enumerate(f):
                line = line.rstrip("\n")
                if red is None:
                    m = re.search(r"总计：\s*(\d+)", line) or re.search(r"RED:\s*(\d+)", line)
                    if m:
                        red = int(m.group(1))
                        continue
                if not line.startswith("|"):
                    continue
                cells = [c.strip() for c in line.strip("|").split("|")]
                if len(cells) < 3:
                    continue
                k = cells[0]
                if k in ("类别", "---") or not k:
                    continue
                counts[k] = counts.get(k, 0) + 1
        return red, counts
    except Exception as e:
        return None, {}


def artifact_info():
    if not os.path.exists(ARTIFACT):
        return None, None
    st = os.stat(ARTIFACT)
    return round(st.st_size / 1048576.0, 1), time.strftime("%Y-%m-%d %H:%M", time.localtime(st.st_mtime))


def run_tests():
    out = []
    tdir = os.path.join(PACK, "test")
    for name in ["sim_piety.js", "test_reveal.js", "test_canonization.js", "test_raceProfile.js", "test_ui_smoke.js", "test_marriage.js", "test_rituals.js", "test_source.js", "test_realms.js", "test_summon.js", "test_combat.js", "test_shop.js", "test_defile.js", "test_restraint.js", "test_works.js", "test_milk.js", "test_birthpit.js", "test_fs.js", "test_invasion.js", "test_child.js", "test_retire.js", "test_barracks.js", "test_angelchild.js", "test_citydamage.js", "test_feelings.js", "test_captive.js", "test_blackmarket.js"]:
        p = os.path.join(tdir, name)
        if not os.path.exists(p):
            out.append((name, "缺失"))
            continue
        try:
            r = subprocess.run(["node", p], cwd=PACK, capture_output=True, text=True, encoding="utf-8", errors="replace")
            ok = (r.returncode == 0) and ("✗" not in r.stdout)
            fails = r.stdout.count("✗")
            out.append((name, "通过" if ok else "失败 %d 项" % fails))
        except Exception as e:
            out.append((name, "跑不起来：%s" % e))
    return out


def batch_counts():
    out = []
    if os.path.isdir(BATCH):
        for n in range(1, 10):
            p = os.path.join(BATCH, "batch%d.jsonl" % n)
            if not os.path.exists(p):
                continue
            with io.open(p, encoding="utf-8-sig") as f:
                c = sum(1 for l in f if l.strip())
            out.append((n, c))
    return out


def build_block():
    rows = read_slots()
    total = len(rows)
    filled = filled_count()
    pct = (100.0 * filled / total) if total else 0
    lv = {0: 0, 1: 0, 2: 0}
    heavy = 0
    for r in rows:
        lv[r.get("level", 0)] = lv.get(r.get("level", 0), 0) + 1
        if r.get("heavyTokens"):
            heavy += 1
    red, counts = gate_red()
    size, mtime = artifact_info()
    batches = batch_counts()
    tests = run_tests()

    L = []
    L.append("| 指标 | 值 |")
    L.append("|---|---|")
    L.append("| 文本槽总数 | **%d** |" % total)
    L.append("| 已回填 | **%d**（%.1f%%） |" % (filled, pct))
    L.append("| 分级 | L0 %d / L1 %d / L2 %d |" % (lv.get(0, 0), lv.get(1, 0), lv.get(2, 0)))
    L.append("| 要求含重口词的槽 | %d（%.0f%%） |" % (heavy, 100.0 * heavy / total if total else 0))
    if batches:
        L.append("| 批次 | %s |" % "，".join("批%d %d" % (n, c) for n, c in batches))
    if red is not None:
        detail = "，".join("%s %d" % (k, v) for k, v in sorted(counts.items(), key=lambda x: -x[1]) if v > 1)
        L.append("| 门禁 RED | **%d**（%s） |" % (red, detail or "—"))
    else:
        L.append("| 门禁 RED | 读不到 gate_report.txt |")
    if size:
        L.append("| 产物 | %.1f MB（%s） |" % (size, mtime))
    L.append("")
    L.append("| 测试 | 结果 |")
    L.append("|---|---|")
    for name, res in tests:
        L.append("| `%s` | %s |" % (name, res))
    L.append("")
    L.append("_以上数字由 `tools\\ledger_stats.py` 于 %s 自动写入。_" % time.strftime("%Y-%m-%d %H:%M"))
    return "\n".join(L)


def main():
    block = build_block()
    if not os.path.exists(LEDGER):
        print("✗ 找不到台账 %s" % LEDGER)
        return 1
    src = io.open(LEDGER, encoding="utf-8-sig").read()
    if BEGIN not in src or END not in src:
        print("✗ 台账里没有 STATS 标记")
        return 1
    head, rest = src.split(BEGIN, 1)
    _, tail = rest.split(END, 1)
    new = head + BEGIN + "\n" + block + "\n" + END + tail
    io.open(LEDGER, "w", encoding="utf-8").write(new)
    print("✓ 统计已写入台账")
    print(block)
    return 0


if __name__ == "__main__":
    sys.exit(main())
