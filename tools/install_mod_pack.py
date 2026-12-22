# -*- coding: utf-8 -*-
r"""把 mods_dev\<包> 安装进游戏（两种目标）：

  build  → 复制到 source\mods\dev\<包>，下次 tools\build_with_gate.bat 时自动进 bin\mods\
  htmldir→ 直接复制到 source\bin\mods\<包>，不用重编，立即可在产物旁边加载

安装前后都跑一次兼容性检查（tools\mod_compat_check.py），命中「高」直接中止。

用法：
  python tools\install_mod_pack.py zh-inspection            # 默认 build
  python tools\install_mod_pack.py zh-inspection --to htmldir
"""
import os
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
DEV = os.path.join(WC, "mods_dev")
TOOLS = os.path.join(WC, "tools")


def main():
    if len(sys.argv) < 2:
        print("用法：python tools\\install_mod_pack.py <包名> [--to build|htmldir]")
        return 2
    pack = sys.argv[1]
    target = "htmldir" if "--to" in sys.argv and sys.argv[sys.argv.index("--to") + 1] == "htmldir" else "build"
    src = os.path.join(DEV, pack)
    if not os.path.isdir(src):
        print("包不存在：", src)
        return 2

    chk = subprocess.run([sys.executable, os.path.join(TOOLS, "mod_compat_check.py"), src],
                         capture_output=True, text=True, encoding="utf-8")
    print((chk.stdout or "").strip()[:800])
    if chk.returncode != 0:
        print("兼容性检查命中「高」，已中止安装。")
        return 1

    dst_root = (os.path.join(WC, "source", "mods", "dev") if target == "build"
                else os.path.join(WC, "source", "bin", "mods"))
    dst = os.path.join(dst_root, pack)
    os.makedirs(dst_root, exist_ok=True)
    shutil.copytree(src, dst, dirs_exist_ok=True)
    print("已安装：%s → %s" % (pack, dst))
    if target == "build":
        print("下一步：tools\\build_with_gate.bat（重编后包自动出现在 source\\bin\\mods\\%s）" % pack)
    else:
        print("下一步：直接打开 source\\bin\\FC_pregmod.html → Options → Player mods 勾选 %s → reload" % pack)
    return 0


if __name__ == "__main__":
    sys.exit(main())
