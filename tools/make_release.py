# -*- coding: utf-8 -*-
r"""打包发布（不 commit、不 push）。

产物目录：dist\fc-zh-<日期>\
     FC_pregmod.html          编译产物
     变更日志.md              本会话修复项汇总（数字写死，可核对）
     安装说明.md              覆盖式安装 / 全新开始 / 旧存档兼容
     gate_verdicts_master.md  门禁 362 条定论表（发布说明附件）
     release-check.md         回归检查结果
然后打 zip：dist\fc-zh-<日期>.zip

用法：
  python tools\make_release.py            # 打包
  python tools\make_release.py --dry-run  # 只列计划
"""
import io
import os
import shutil
import sys
import zipfile
from datetime import datetime

sys.stdout.reconfigure(encoding="utf-8")

WC = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本"
HTML = os.path.join(WC, "source", "bin", "FC_pregmod.html")
TOOLS = os.path.join(WC, "tools")
DIST = os.path.join(WC, "dist")

CHANGELOG = """# 变更日志

## 本版本做了什么

### 一、翻译管线与文本完整性
- 累计译文 **98,376** 条；未译/半译里的真句子已核为 **0**（2,140 "未译"与 1,719 "半译"经判定为哈希、颜色值、代码片段、专名与第三方库内部字符串，不属于游戏文本）。
- 模板串被译坏的三类问题全部清零：**A 类宏被译 362 → 0**、**C 类占位符残留 51 → 0**（共 355 处宏还原 + 55 处占位符处理，覆盖 36 文件）。
- 编译产物内 `⟦`/`⟧` 占位符残留 **0**。

### 二、功能性修复（会导致游戏逻辑静默失效的那类）
- **状态字段值还原 181 处**：`career`(49)、`sexualFlaw`(27)、`behavioralFlaw`(25)、`teeth`(10)、`type`、`shoes`、`skin`、`drugs`、`diet`、`pubicHStyle`、`mouthAccessory`、`earwear`、`government` 等 21 个字段里被写成中文的值，按上游原文还原为英文（这些字段的比较端 100% 是英文 case 标签）。
- **AI 出图 prompt 还原 1,227 处 / 49 文件**：`*PromptPart.js` 里被翻成中文的 prompt 词（如「布料连衣裙」）全部换回英文机器输入。
- **脚链图层修复**：`VectorArtJS.js` 的 `ankletArt` 表用了中文键、而索引字段 `slave.legAccessory` 存英文名 → 该图层此前永不渲染；已按 `footwear.js` 的 11 个 case 顺序对齐修回，并人工纠正 1 处 art 后缀错位。
- **`acquisition.js` 两处 `legAccessory = "长袜"` → `"long stockings"`**。
- **旧存档兼容加固 16 处 / 7 文件**：迁移器来源的 `slave.origin === "长句"` 改为特征片段 `includes`，迁移前/后两种文本都能命中。

### 三、对象 key：293 → 91，且 91 条已证为门禁误报
- 修复 **202 处**对象 key（上游对齐 + 块内小候选集 + 字面量与值域规则）。
- 余 91 条经逐条判定：**61 条三元表达式误报、23 条数组字面量误报、6 条双键查表设计如此、1 条汉化侧新增文件**，无一条可修。

### 四、门禁
- 红灯 **535 → 362**，且 362 条**逐条有书面定论**（见 `gate_verdicts_master.md`），**未处理真错 0**。

### 五、尚未完成（本版本已知项）
- 268 处（现 262 处）字面量在翻译时丢掉 `$He/$his/$him` 宏，需要逐句重写，队列已生成、待本地模型跑批。
- 状态值改回英文后，职业/癖好等名词在界面上会显示英文；如需中文显示，应加显示映射层（尚未实现）。
"""

README = """# 安装说明

## 方式一：覆盖式（推荐，保留存档）
1. 备份原游戏目录（至少保留 `resources/` 下的存档文件）。
2. 用本包里的 `FC_pregmod.html` **覆盖**原目录同名文件。
3. 用原始启动器（或浏览器）打开 `FC_pregmod.html`。

## 方式二：全新开始
把 `FC_pregmod.html` 放到一个空目录，直接打开即可开新档。

## 旧存档兼容
- 载入旧档时会自动修复历史误翻的状态值（`js/eventHandlers.js` 的 `MISTRANSLATED_VALUES`）与 origin 文本。
- 若旧档曾用更早的汉化版本，建议先另存一份再载入。

## 已知问题
- 职业、部分癖好/牙齿矫正器的名称在界面上显示为英文（为保证职业加成、癖好判定等逻辑生效）。
- 极少数句子里的人物代词可能不分性别（宏缺失，待修）。
"""


def main():
    dry = "--dry-run" in sys.argv
    day = datetime.now().strftime("%Y-%m-%d")
    outdir = os.path.join(DIST, "fc-zh-%s" % day)
    files = [("FC_pregmod.html", HTML),
             ("gate_verdicts_master.md", os.path.join(TOOLS, "gate_verdicts_master.md")),
             ("release-check.md", os.path.join(TOOLS, "release-check.md")),
             ("MOD兼容性-汉化版.md", os.path.join(TOOLS, "MOD兼容性-汉化版.md"))]
    plan = ["目录：%s" % outdir]
    for name, p in files:
        plan.append("  %-26s %s" % (name, "OK %.1f MB" % (os.path.getsize(p) / 1048576)
                                    if os.path.exists(p) else "缺失"))
    plan.append("  变更日志.md / 安装说明.md     由脚本内文生成")
    plan.append("输出：%s.zip" % outdir)
    if dry:
        print("\n".join(plan))
        return
    os.makedirs(outdir, exist_ok=True)
    for name, p in files:
        if os.path.exists(p):
            shutil.copy2(p, os.path.join(outdir, name))
    io.open(os.path.join(outdir, "变更日志.md"), "w", encoding="utf-8", newline="\n").write(CHANGELOG)
    io.open(os.path.join(outdir, "安装说明.md"), "w", encoding="utf-8", newline="\n").write(README)
    # mods 目录占位：玩家 mod 包与 FC_pregmod.html 并排放
    moddir = os.path.join(outdir, "mods")
    os.makedirs(moddir, exist_ok=True)
    io.open(os.path.join(moddir, "把MOD包放这里.txt"), "w", encoding="utf-8", newline="\n").write(
        "把 mod 包（形如 mods/<包名>/index.js）放在这个目录下，\n"
        "在游戏内 Options → Player mods 勾选包名并 reload 即可生效。\n"
        "汉化版上写 MOD 的 4 条硬规则见 MOD兼容性-汉化版.md。\n")
    # 若构建已产出 bin/mods，一并带上
    srcmods = os.path.join(WC, "source", "bin", "mods")
    if os.path.isdir(srcmods):
        for name in os.listdir(srcmods):
            sp = os.path.join(srcmods, name)
            dp = os.path.join(moddir, name)
            if os.path.isdir(sp):
                shutil.copytree(sp, dp, dirs_exist_ok=True)
            else:
                shutil.copy2(sp, dp)
    zpath = outdir + ".zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for dp, dn, fn in os.walk(outdir):
            for f in sorted(fn):
                full = os.path.join(dp, f)
                arc = os.path.relpath(full, outdir).replace("\\", "/")
                z.write(full, arc)
    print("\n".join(plan))
    print("打包完成：%s（%.1f MB）" % (zpath, os.path.getsize(zpath) / 1048576))


if __name__ == "__main__":
    main()
