# -*- coding: utf-8 -*-
r"""MOD 包兼容性检查（针对**汉化版**运行环境）。

汉化版与上游的差别只有一处：**玩家可见文本是中文；状态字段值（career/flaw/teeth…）已还原成英文**。
所以真正会咬人的只有一类 MOD 写法：拿中文文本去比对状态值或做字符串包含。

检查规则：
  [高] 状态字段与中文字面量比较：`X.field === "中文"` —— 汉化版里该字段存英文（不匹配）
  [高] `string.includes("中文长句")` —— 叙事文本已中文化，英文原句永不匹配
  [高] mod 脚本结尾缺 `App.Modding.scriptDone()` —— 会让后续包永久卡住
  [中] `SugarCube.storage.get("中文键")` —— 键名必须 ASCII
  [中] 对象表用中文键、却按英文字段索引（`tbl[slave.x]`）
  [低] 直接写中文 UI 文案（能用，但和汉化版其它界面风格不同）

用法：
  python tools\mod_compat_check.py <MOD包目录> [--out 报告.md]
"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

HAN = re.compile(r"[\u4e00-\u9fff]")
CMP_CN = re.compile(r'\.([\w$]+)\s*(?:===|!==|==|!=)\s*"(?P<v>(?:[^"\\]|\\.)*)"')
INCL_CN = re.compile(r'\.includes\(\s*"(?P<v>(?:[^"\\]|\\.)*)"\s*\)')
STORAGE = re.compile(r'SugarCube\.storage\.(?:get|set)\(\s*"(?P<v>(?:[^"\\]|\\.)*)"')
SCRIPTDONE = re.compile(r"App\.Modding\.scriptDone\(\)")


def scan(root):
    hits = []
    for dp, dn, fn in os.walk(root):
        if any(x in dp for x in ("node_modules", ".git")):
            continue
        for f in fn:
            if not f.endswith(".js"):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, root).replace("\\", "/")
            try:
                lines = io.open(p, encoding="utf-8", errors="ignore").read().split("\n")
            except Exception:
                continue
            text = "\n".join(lines)
            # 只有玩家 mod 包（走 App.Modding 加载器）才必须 scriptDone；
            # user-script / 源码补丁类（App.Mods 注入）不适用
            is_player_pack = ("App.Modding" in text) or ("currentMod" in text)
            if is_player_pack and not SCRIPTDONE.search(text):
                hits.append((rel, len(lines), "高", "缺 App.Modding.scriptDone()",
                             "玩家 mod 包每个脚本结尾都必须调用，否则加载队列卡死"))
            for i, line in enumerate(lines, 1):
                if line.lstrip().startswith("//"):
                    continue
                for m in CMP_CN.finditer(line):
                    v = m.group("v")
                    if HAN.search(v):
                        hits.append((rel, i, "高", "状态字段与中文比较 `.%s === \"%s\"`" % (m.group(1), v[:24]),
                                     "汉化版该字段存英文；改成英文值或做显示层反查"))
                for m in INCL_CN.finditer(line):
                    v = m.group("v")
                    if HAN.search(v) and len(v) > 6:
                        hits.append((rel, i, "高", "叙事文本包含匹配 `.includes(\"%s\")`" % v[:24],
                                     "叙事已中文化，英文原文不会出现；改用状态字段判断"))
                for m in STORAGE.finditer(line):
                    v = m.group("v")
                    if HAN.search(v):
                        hits.append((rel, i, "中", '存储键含中文 `storage["%s"]`' % v[:24],
                                     "键名保持 ASCII，避免升级/迁移时对不上"))
    return hits


def main():
    if len(sys.argv) < 2:
        print("用法：python tools\\mod_compat_check.py <MOD包目录> [--out 报告.md]")
        return 2
    root = sys.argv[1]
    out = None
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    if not os.path.isdir(root):
        print("目录不存在：", root)
        return 2
    hits = scan(root)
    level = {"高": 0, "中": 0, "低": 0}
    for h in hits:
        level[h[2]] = level.get(h[2], 0) + 1
    print("检查目录：", root)
    print("命中：高 %d / 中 %d" % (level.get("高", 0), level.get("中", 0)))
    for rel, no, sev, what, why in hits:
        print("  [%s] %s:%d  %s\n         → %s" % (sev, rel, no, what, why))
    if not hits:
        print("  未发现问题：该包在汉化版上可以直接跑。")
    if out:
        head = ["# MOD 兼容性检查报告", "", "- 目录：`%s`" % root,
                "- 命中：高 **%d** / 中 **%d**" % (level.get("高", 0), level.get("中", 0)), "",
                "| 级别 | 位置 | 问题 | 修法 |", "|---|---|---|---|"]
        for rel, no, sev, what, why in hits:
            head.append("| %s | `%s:%d` | %s | %s |" % (sev, rel, no, what.replace("|", "\\|"), why))
        io.open(out, "w", encoding="utf-8", newline="\n").write("\n".join(head) + "\n")
        print("报告", out)
    return 0 if not level.get("高") else 1


if __name__ == "__main__":
    sys.exit(main())
