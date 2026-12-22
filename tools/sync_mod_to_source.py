#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""sync_mod_to_source.py —— 把 mods_dev/zh-religion-core 的插件同步进游戏源码

做的事：
  plugin/*.js            → source/src/npc/religion/            （核心 + 交互）
  plugin/religionPassages.js → source/src/005-passages/        （passage）
  逐个 node --check，任何一个失败就整体中止（不改源码）

用法：python tools\\sync_mod_to_source.py [--check-only]
"""
from __future__ import print_function
import argparse
import io
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
WC = os.path.dirname(HERE)
PACK = os.path.join(WC, "mods_dev", "zh-religion-core", "plugin")
SRC = os.path.join(WC, "source", "src")
NPC_REL = os.path.join(SRC, "npc", "religion")
PASS_DIR = os.path.join(SRC, "005-passages")

CORE = ["slavePiety.js", "canonization.js", "raceProfile.js", "marriageRites.js", "demonRites.js", "celestialSource.js", "realms.js", "religionRealmPage.js", "celestialCombat.js", "realmShop.js", "celestialDefile.js", "hellBindings.js", "realmWorks.js", "dairyRaces.js", "birthRaces.js", "fsAcceptance.js", "invasions.js", "childRaces.js", "retireRaces.js", "barracksUpgrades.js", "angelChild.js", "feelings.js", "captiveTrade.js", "blackMarketTech.js", "textRegistry.js", "textData.js", "saPiety.js", "religionInteraction.js"]
PASSAGES = ["religionPassages.js"]


def node_check(path):
    try:
        r = subprocess.run(["node", "--check", path], capture_output=True, text=True)
    except FileNotFoundError:
        print("  ！找不到 node，跳过语法检查")
        return True
    return r.returncode == 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check-only", action="store_true")
    args = ap.parse_args()

    plan = []
    for name in CORE:
        src = os.path.join(PACK, name)
        dst = os.path.join(NPC_REL, name)
        if not os.path.exists(src):
            print("✗ 缺文件：%s" % src)
            return 1
        plan.append((src, dst))
    for name in PASSAGES:
        src = os.path.join(PACK, name)
        dst = os.path.join(PASS_DIR, name)
        if not os.path.exists(src):
            print("✗ 缺文件：%s" % src)
            return 1
        plan.append((src, dst))

    ok = True
    for src, dst in plan:
        if not node_check(src):
            print("✗ 语法失败：%s" % src)
            ok = False
    if not ok:
        print("中止：有文件语法不过，源码未改动。")
        return 1

    if args.check_only:
        print("✓ 全部语法通过（%d 个文件），未写入。" % len(plan))
        return 0

    if not os.path.isdir(NPC_REL):
        os.makedirs(NPC_REL)
    changed = 0
    for src, dst in plan:
        same = False
        if os.path.exists(dst):
            try:
                same = io.open(src, encoding="utf-8").read() == io.open(dst, encoding="utf-8").read()
            except Exception:
                same = False
        if same:
            print("  = %s" % os.path.relpath(dst, WC))
            continue
        shutil.copy2(src, dst)
        changed += 1
        print("  → %s" % os.path.relpath(dst, WC))

    print("\n同步完成：%d 个文件更新，%d 个未变。" % (changed, len(plan) - changed))
    if changed:
        print("提示：要重新编译（tools\\build_with_gate.bat）才进游戏")
    return 0


if __name__ == "__main__":
    sys.exit(main())
