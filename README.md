# Free Cities PregMod — 简体中文 + 矢量美术补全

[![license](https://img.shields.io/badge/license-GPL--3.0-blue.svg)](LICENSE)
[![中文覆盖](https://img.shields.io/badge/%E7%8E%A9%E5%AE%B6%E5%8F%AF%E8%A7%81%E6%96%87%E6%9C%AC-96.6%25-brightgreen.svg)](#翻译进度)
[![base](https://img.shields.io/badge/base-4.0.0--alpha.40%20(release%201302)-informational.svg)](upstream.md)
[![build](https://img.shields.io/badge/release%2F-79%20MB%20single%20file-yellow.svg)](release/FC_pregmod.html)

基于 **Free Cities PregMod 4.0.0-alpha.40**（release 1302，上游 `https://gitgud.io/pregmodfan/fc-pregmod`）
的中文发行版，附带对原版矢量美术包的补全与重画。许可证 **GNU GPL v3**（见 [`LICENSE`](LICENSE)）。

---

## 三步速览

**① 下载即玩**：`release/FC_pregmod.html` 是编译好的单文件版，双击用 Chrome / Edge 打开就能玩，不需要装任何东西。

```bash
git clone https://github.com/801172/fc-pregmod-zh.git
# 然后打开 fc-pregmod-zh/release/FC_pregmod.html
```

**② 自己编译**：改完 `source/` 里的东西重编一份。

```bash
cd source
./simple-compiler.bat --no-wait     # Windows
./simple-compiler.sh                # Linux / macOS
# 产物：source/bin/FC_pregmod.html
```

首次编译前先跑一次 `setup.bat` 装 Node 工具链。**编译产物路径不进版本库**（见 `.gitignore`）。

**③ 已知问题**：都在下面「已知问题」小节，主要是 1,857 条英文残留、背面槽位没有正面图层、79 MB 首屏加载 3–6 秒。

---

## 内容

| 目录 | 说明 |
| --- | --- |
| `release/FC_pregmod.html` | 可直接在浏览器打开玩的中文单文件版（约 79 MB） |
| `source/` | 完整改动后的源码树，可用其中脚本自行编译 |
| `translation/` | 翻译数据（`done.jsonl` 译文主库、`untranslated.jsonl` 未译清单、`UNTRANSLATED.md` 人工索引） |
| `tools/` | 抽取 / 翻译 / 回填 / 图层生成脚本 |
| `upstream.md` | 本仓库相对上游的全部改动清单 |

## 存档兼容

| 场景 | 结果 |
| --- | --- |
| 英文原版存档 → 本中文版 | **可以直接导入**。存档里只存变量与状态，不含已渲染的文案，所以导入后所有文本按当前构建显示，即中文 |
| 本中文版存档 → 英文原版 | **也可以导入**。文本层改动不参与存档，英文原版读档后显示英文；`V.retiredCitizens`（本仓库新增的退休公民数据）会被原版忽略 |
| 中文版 ↔ 中文版 | 完全互通 |
| 旧中文版存档 → 本版 | **读档时自动修复**：早期翻译曾把 `V.language`（“英语”）、`V.continent`、`arcology.government`（“委员会”）等**内部值**误写成中文，读档钩子会把它们改回英文（显示仍走中文名映射） |
| 存档文件本身 | 与上游 `4.0.0-alpha.40 / release 1302` 同构，未改字段名、未改数值语义 |

用存档时的三条纪律：

1. **存档存在浏览器的 localStorage 里**：Chromium 系（Edge / Chrome）所有 `file://` 页面共用一份存储，移动 `FC_pregmod.html` 的位置不会丢档；Firefox 等按文件路径隔离，换位置请用游戏内「存档 → 导出」再导入。跨机器同样用导出/导入。
2. **从上游存档导入后，第一次进「退休公民」界面会看到空列表**——那是本仓库新增的字段，需要先有奴隶退休才会填充，不影响读档。
3. **反向导回英文原版不会报错**，但新增字段的数据在英文版里不会被使用；再导回中文版时数据仍在。

## 翻译进度

按**当前源码里的字符串字面量**实测（`python tools/coverage_now.py` 可复现）：

| 指标 | 数值 |
| --- | --- |
| 扫描文件 | 1,443 个 js（已排除 jquery / sugar / lodash 等第三方库） |
| 字符串字面量总数 | 202,375 |
| **已含中文** | **85,436 条 / 5,652,410 字符** |
| 仍是英文的真句子 | 3,049 条 / 260,255 字符 |
| 代码、键名、路径（本身不该翻） | 113,888 条 |
| **玩家可见字符串中文覆盖** | **96.6%（85,436 / 88,485）** |

翻译原则：只译"显示给玩家看的长文本"，服装键名、物品键名、变量名、`case` 标签、data key 一律不动；未译处回退显示英文原文。

**关键修复**：早期机器翻译曾把 2,579 处**代码 key 当真散文译成中文**（`case "a sundress"`、`clothes:` 值、`isItemAccessible.entry()` 参数、`contains: [...]` 条目、数据表键），导致 switch / 过滤 / 查表永远匹配不上、分支静默失效。已全部回改成英文原文，并在 `tools/fix_keys.py` + `tools/keypos.py` 里固化了检测规则，回填时自动跳过这些位置。

## 翻译是怎么做的

1. `tools/extract_templates.py`：抽出字面量，把 `${...}`、HTML 标签、宏替换成 ASCII 占位符 token（`⟦0⟧`），写 `translation/queue_*.jsonl`
2. `tools/translate.py`：按队列翻译，云端用 `deepseek-flash`，本地用 `ollama` 的 `qwen3:14b` 兜底；结果写 `translation/done.jsonl`（以 sha1 为主键，可断点续跑）
3. `tools/apply_templates.py`：把 token 还原、写回 `src/`；幂等，可反复执行
4. `tools/extract_runs.py` + `tools/apply_runs.py`：字面量里夹杂代码时，按**句段级**处理——抽纯英文句段 → 翻译 → 只在**字符串内部且不在 `${}` 插值里**的位置回填（这一层判断缺失过一次，把 `const {him, himself, his}` 这类解构语句翻成中文，导致 125 个文件语法错误；现在 `apply_runs.py` 会逐字符分词校验）
5. `tools/extract_leftover.py`：扫出仍然整条是英文的字面量，补最后一轮

## 工具用法

```bash
# 抽取（含占位符 token）
python tools/extract_templates.py C:\path\to\queue.jsonl

# 句段级抽取（字面量里混代码时用）
python tools/extract_runs.py

# 队列翻译：云端 / 本地
python tools/translate.py --queue cloud --queue-file queue.jsonl --batch 4 --chars 4000 --workers 4
python tools/translate.py --queue local --queue-file queue.jsonl --batch 2 --chars 1800 --workers 2

# 回填（幂等；自动跳过代码 key）
python tools/apply_templates.py --queue queue.jsonl
python tools/apply_runs.py            # 只替换字符串内部，加 --dry-run 先看命中数
python tools/extract_leftover.py && python tools/apply_templates.py --queue queue_leftover.jsonl

# 复核玩家可见覆盖率和界面语言
python tools/coverage_now.py
```

## 游戏内美术改动

全部改动都在 `src/art/` 内，**不碰上游玩法数值与机制**。

- **纹身系统 247 个图层**：11 个部位（颈 / 胸 / 肋 / 腹 / 肩 / 前臂 / 腕 / 大腿 / 小腿 / 踝 / 唇）× 13 种风格
  （Barbed / Tribal / Chevrons / Flowers / Script / Scenes / Degradation / Adverts / Sacrilege /
  Geometric / Dotwork / Chain / 竖排 Script），左右成对。风格由 `slave.<部位>Tat` 的原文按
  `tatMap` 词表映射（flowers / tribal patterns / rude words / degrading language / lewd scenes /
  slutty advertisements / sacrilege），未命中的自由文本按 FNV-1a 哈希固定落到某一种风格。
- **烙印系统 88 个图层**：11 个正面可见部位（颊 / 耳 / 胸 / 肩 / 上臂 / 前臂 / 腕 / 大腿 / 小腿 / 踝 / 脚）×
  2 侧 × 4 种徽记（盾 / 菱 / 椭圆 / 旗帜）= 44 种设计。每个徽记带
  `<textPath data-transform="brand_text_<部位><侧>">` 文字钩子，由 `slave.brand` 的**每个键**分别生成
  `text-content` 规则，所以左颊与右肩可以写不同的烙印文字。
- **几何全部取自身体轮廓**：区域由 revamped 身体图层（`Art_Vector_Revamp_Torso/Leg/Arm/Head/Feet`）
  的皮肤路径求多边形后裁切，图案沿切片中线排布，不是贴图。每层**双层裁剪**：外层
  `data-transform="torso|torso_outfit_belly|leg_size"` 让引擎按体型裁剪（大肚子、粗腿时跟着收），
  内层再套该部位自己的精确 clipPath。全量审计：16,075 个墨迹顶点里 **99.6%** 落在皮肤多边形内，
  可见溢出为 0（越界部分被内层 clip 吃掉）。
- 46 件原本没有美术的服装补上了图层（39 件自绘几何 + 7 件从上游跳过列表解锁）
- 11 件踝饰 × 4 种腿型 = 44 个图层
- 12 种原本无专属图层的发型补齐 Back/Fore × 3 长度 = 72 个图层
- 7 种四足动物义肢（Felidae / Canidae / FelidaeCombat / CanidaeCombat / Bovine / Vulpine / Equine）
  的腿、脚、臀部、手臂与尾巴图层（774 个图层）
- 5 件重点服装 B 类重画（WeddingDress / EveningDress / SantaDress / CourtesanDress / Valkyrie）
- 25 件服装的贴身重建：改为从真实身体轮廓求几何（躯干与裤子误差 2.3–2.5px，裙摆 4–7.6px），
  生成脚本 `tools/fit/gen_fitted_outfits.py`
- **退休公民系统**（玩法层新增）：奴隶退休后存快照进 `V.retiredCitizens`，主菜单有入口，
  可「聊聊 / 送份礼物 / 共度一夜 / 道别」；改动文件见 `upstream.md`

详见 [`upstream.md`](upstream.md)。

## 已知问题

1. **3,049 条英文残留 / 260,255 字符**：绝大多数是第三方库、内部键名、日志与开发者注释，玩家基本碰不到；若遇到真显示出来的英文，欢迎提 issue 带文件名。
2. **背面槽位没有正面图层**：`backTat` / `buttTat` / `anusTat` / `stampTat` 在正面单视图里看不到，目前不绘制图形；背后的纹身/烙印做出来也只会是隐藏图层。
3. **烙印的 `hands` 与 `buttocks` 键未接图层**：手心和臀部同样在正面视图不可见。
4. **首屏加载 3–6 秒**：单文件 79 MB，首次打开要解压载入，之后有浏览器缓存会快。请用 Chrome / Edge。
5. **存档路径绑定**：见上面「存档兼容」第 1 条。
6. 纹身/烙印只在**奴隶详情**的美术视图里渲染；不装 `imageChoice` 相关选项时看不到美术层。

## 许可

上游 Free Cities PregMod 以 **GPL v3** 发布（见 [`LICENSE`](LICENSE)）。本仓库的修改、翻译与美术改动
同样以 GPL v3 发布，完整改动源码已随 `source/` 提供，修改点见 [`upstream.md`](upstream.md)。
