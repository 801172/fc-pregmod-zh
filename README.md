# Free Cities PregMod — 简体中文 + 矢量美术补全

基于 **Free Cities PregMod 4.0.0-alpha.40**（release 1302，上游 `https://gitgud.io/pregmodfan/fc-pregmod`）
的中文发行版，附带对原版矢量美术包的补全与重画。许可证 **GNU GPL v3**（见 `LICENSE`）。

## 内容

| 目录 | 说明 |
| --- | --- |
| `release/FC_pregmod.html` | 可直接在浏览器打开玩的中文单文件版（约 78 MB） |
| `source/` | 完整改动后的源码树，可用其中脚本自行编译 |
| `translation/` | 翻译数据（原文段、译文、两条队列） |
| `tools/` | 抽取 / 翻译 / 回填 / 图层生成脚本 |
| `upstream.md` | 本仓库相对上游的全部改动清单 |

## 翻译进度

- 语料共 **59,846 段**，已译 **57,669 段（96.4%）**
- 玩家可见的散文条目：**23,566 条已译 / 27,803 条（84.8%，条目等权；按字数加权更高）**
- 剩余 2,177 段全部属于同一类：**模板字符串里的代码碎片**（含 `${...}`、`&&`、`===`、
  注释尾巴、被换行切开的 `case` 块），单段里代码和散文混在一起，硬译必破语法，当前保留英文。
  后续方案：拆出代码段 → 只译纯文本段 → 按原顺序拼回（需要改 `extract.py` 的分段策略）
- 只译"显示给玩家看的长文本"：散文段落译，服装键名、物品键名、变量名、`case` 标签、data key 一律不动
- 未译段落在游戏里回退显示英文原文
- **未译清单**：`translation/UNTRANSLATED.md`（人工索引，按文件分组、带 `行号`）
  + `translation/untranslated.jsonl`（机器可读，字段 file/line/col/kind/words/chars/id/text）。
  当前共 17,603 条、约 651 万字符，其中 **16,880 条属于「需要翻译」**（散文 3,379 + 模板碎片 13,501），
  另 723 条是开发者注释与纯代码（保留英文）。重新生成：`python tools/list_untranslated.py`
- **关键修复**：早期机器翻译把 2,579 处**代码 key 当真散文译成了中文**（`case "a sundress"`、
  `clothes:` 值、`isItemAccessible.entry()` 参数、`contains: [...]` 条目、数据表键），
  这些 switch / 过滤 / 查表于是永远匹配不上，分支静默失效。已全部回改成英文原文，
  并在 `tools/fix_keys.py` + `tools/keypos.py` 里固化了检测规则，`apply.py` 回填时也会跳过这些位置。

## 翻译是怎么做的

1. `tools/extract.py`：抽出所有可见字符串，把 `<< >>`、`$变量`、`[[链接]]` 等宏替换成 ASCII 占位符 token，写 `translation/segments.jsonl`
2. `translation/queue_cloud.jsonl`（云端批量）与 `translation/queue_local.jsonl`（本地模型兜底）分两路
3. `tools/translate.py`：按队列翻译，结果进 `translation/done.jsonl`（以 sha1 为主键，可断点续跑）
4. `tools/apply.py`：把占位符 token 还原回宏，写回 `src/`；幂等，可反复执行

## 怎么构建

```bash
cd source
./simple-compiler.bat --no-wait        # Windows
./simple-compiler.sh                   # Linux / macOS
# 产物：source/bin/FC_pregmod.html
```

只想要能玩的成品就直接用 `release/FC_pregmod.html`，不需要编译。

首次编译需 `setup.bat` 装依赖（Node 工具链）。编译结束后若产物出现在 `bin/` 下，直接双击打开即可。

## 游戏内美术改动（可选部分）

这套源码同时包含对**原版矢量美术包**的补全（全部改动都在 `src/art/vector/` 内，不改上游玩法代码）：

- 46 件原本没有美术的服装补上了图层（39 件自绘几何 + 7 件从上游跳过列表解锁）
- 11 件踝饰 × 4 种腿型 = 44 个图层
- 12 种原本无专属图层的发型（double buns / chignon / french twist / drills / bangs / hime /
  crown braid / dutch braid / double dutch braid / trimmed / pixie cut / bob cut）补齐
  Back/Fore × 3 长度 = 72 个图层，并在 `VectorArtJS.js` 的头发 switch 中注册
- 服装颜色选择器对所有新服装开放（主色路径统一挂 `class="outfit_base"`）

详见 `upstream.md`。

### 后续新增（同一套源码里）

- **7 种四足动物义肢**（Felidae / Canidae / FelidaeCombat / CanidaeCombat / Bovine / Vulpine / Equine）
  的腿、脚、臀部、手臂与尾巴图层（774 个图层，新增几何而非改色），以及 `VectorArtJS.js`
  中 limb ID 7–13 的绘制分支
- **5 件重点服装 B 类重画**：WeddingDress、EveningDress、SantaDress、CourtesanDress、Valkyrie
  （抹胸 / 单肩 / 束胸 / 胸甲、鱼尾 / 蓬裙 / 短裙 / 腿甲）
- **退休公民系统**：奴隶退休成公民后不再直接消失，而是保存快照进 `V.retiredCitizens`；
  主菜单出现「退休公民」入口，可对其「聊聊 / 送份礼物 / 共度一夜 / 道别」，累计来访与好感。
  场景文本（含成人向）由本地 Qwen3-14B 生成，中英两版各 12 段。
  改动文件：`src/npc/retiredCitizens.js`（新）、`src/endWeek/events/retire.js`、
  `src/js/main.js`、`src/005-passages/managePassages.js`、`js/003-data/gameVariableData.js`
- **贴身重建（25 件服装 / 两树共 1000 个图层）**：早期批次的裙摆是固定梯形硬编码 + `scale()`
  缩放出来的，看起来像贴图、不贴身体；`Sundress` 等几件的 Leg 层甚至只剩 x208–226 一条
  18px 宽的碎片。现全部改为**从真实身体轮廓求几何**：
  取 `Art_Vector_Torso_*` / `Leg_*` / `Butt_*` 的皮肤路径 → shapely 多边形 → 外扩 2.2–2.4px
  后按 y 逐行切片 ∩ 裁切；裙摆再按「膝上贴合、膝下按幂函数外扩」生成鱼尾形；裤子按左右腿
  中间的空隙生成独立内缝。重建后几何误差：躯干与裤子 **2.3–2.5px**（等于贴着皮肤），
  裙摆 **4–7.6px**（为造型留出的外扩）。同时补掉原本全空或只剩碎片的
  `RevealingSchoolgirl` / `Valkyrie` 腿层和 `SluttyMagicalGirlCostume` 缺失的躯干/臀层。
  生成脚本：`tools/fit/gen_fitted_outfits.py`（配合 `bodyfit.py`、`garment.py`）

## 工具用法

```bash
# 抽取
python tools/extract.py

# 翻译（云端队列 / 本地队列 / 自定义队列）
python tools/translate.py --queue cloud
python tools/translate.py --queue local --queue-file queue_rest.jsonl --skip-file skipped_junk.jsonl --batch 8 --chars 4000 --workers 3

# 回填（幂等；自动跳过代码 key）
python tools/apply.py --src <pregmod源码目录> --dst <输出目录>

# 修复被误译成中文的代码 key（先干跑看清单，再 --apply）
python tools/fix_keys.py
python tools/fix_keys.py --apply

# 重建服装图层几何（需 shapely、svgpathtools）
python tools/fit/gen_fitted_outfits.py
```

## 许可

上游 Free Cities PregMod 以 **GPL v3** 发布（见 `LICENSE`）。本仓库的修改、翻译与美术改动
同样以 GPL v3 发布，完整改动源码已随 `source/` 提供，修改点见 `upstream.md`。
