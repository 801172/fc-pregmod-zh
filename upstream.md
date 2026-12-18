# 上游与改动说明

## 上游

- 项目：Free Cities — pregmod
- 仓库：`https://gitgud.io/pregmodfan/fc-pregmod`
- 版本：4.0.0-alpha.40（release 1302，使用 original 矢量美术包 `imageChoice = 1`）
- 许可：GNU GPL v3（见 `LICENSE`）

本仓库在其基础上做三类改动：简体中文翻译、矢量美术补全与重画、退休公民系统。
所有改动都在源码层，**玩法数值与机制不加不改**。

## 本仓库相对上游的改动

### 1. 简体中文翻译（`translation/` + `tools/`）

全部由脚本回填：只译显示用的长文本字面量（散文），服装键名、物品键名、变量名、
`case` 标签、data key 一律未动。

- `translation/done.jsonl`：译文（以 sha1 为主键）
- `translation/segments.jsonl`：原文 + 宏占位符 token 表
- `translation/queue_local.jsonl` / `queue_cloud.jsonl`：分两路队列
- `tools/extract.py` / `translate.py` / `apply.py`：抽取、翻译、回填
- 覆盖 57,204 / 57,792 段（99.0%），余下 588 段为纯代码/十六进制/CSS 片段，保留英文

### 2. 原版矢量美术包补全（`src/art/vector/layers/`、`src/art/vector/VectorArtJS.js`）

- 新增 39 件服装的 `Art_Vector_*_Outfit_<Name>_*.svg` 图层（参照 `MiniDress` /
  `BallGown` / `RedArmyUniform` / `Schoolgirl` / `Bunny` 等现成剪影，或按原版身体轮廓
  重新绘制几何）
- 新增 11 件踝饰 × 4 种腿型 = 44 个 `Art_Vector_Leg_Accessory_Anklet_*_<LegSize>.svg`
- 新增 12 种发型 × 3 长度 × 2 层 = 72 个 `Art_Vector_Hair_*` 图层，并在 `VectorArtJS.js`
  的头发 `switch` 中注册
- 新增 7 种四足动物义肢（Felidae / Canidae / FelidaeCombat / CanidaeCombat / Bovine /
  Vulpine / Equine）共 774 个图层：`Art_Vector_Arm/Leg/Feet/Butt/…_Prosthetic*`，
  以及 `VectorArtJS.js` 中 limb ID 7–13 的绘制分支（`patch_prosthetics_js.py` 生成）
- 重画 5 件重点服装（B 类，新增几何而非改色）：WeddingDress、EveningDress、SantaDress、
  CourtesanDress、Valkyrie
- **贴身重建 25 件服装**（1000 个图层，两树各 500）：早期批次的裙摆为固定梯形 +
  `scale()` 缩放，视觉上像贴图。现改为从 `Art_Vector_Torso_*` / `Leg_*` / `Butt_*`
  皮肤路径取多边形、外扩 2.2–2.4px 后逐行切片裁切；裙摆用「膝上贴合 + 膝下幂函数外扩」
  生成鱼尾形，裤子用左右腿空隙生成内缝。误差：躯干/裤 2.3–2.5px，裙摆 4–7.6px。
  生成脚本 `tools/fit/gen_fitted_outfits.py`
- `VectorArtJS.js`：从 4 个"不画衣服"的 `switch` 中移除 8 个服装的跳过 `case`；
  新增 `a cardigan`、`a frilly bikini`、`a nipple bikini` 的无下装处理；
  新增 `ArtVectorFeet()` 里的踝饰绘制分支；为 11 件带袖服装补手臂层并加入白名单
- `artJS.js` / `siWardrobe.js`：服装颜色选择器对所有服装开放（主色路径统一挂
  `class="outfit_base"`）
- `data/patches/releases/1302_originalArtPack.js`：确保使用原版矢量美术包
  （`imageChoice = 1`）

### 3. 退休公民系统（`src/npc/`）

- `src/npc/retiredCitizens.js`（新）：`App.RetiredCitizens`，负责记录、渲染与互动
  （聊聊 / 送礼物 ₥100 / 共度一夜 / 道别，累计来访与好感，最多保留 40 条记录）
- `src/endWeek/events/retire.js`：退休去向为 `citizen` 时保存快照
- `src/js/main.js`：主菜单新增「退休公民」入口（有记录时出现）
- `src/005-passages/managePassages.js`：注册 `Retired Citizens` 通道
- `js/003-data/gameVariableData.js`：新增 `retiredCitizens: []` 默认值（进存档白名单）
- 场景文本由本地 Qwen3-14B 生成（中英各 12 段），机器生成、无人工校对

### 4. 翻译覆盖说明

- 语料 59,846 段，已译 57,669 段（96.4%）
- 玩家可见散文条目 23,566 已译 / 27,803（84.8%，条目等权）
- 未译 2,177 段全是模板字符串代码碎片（`${…}`、注释、换行切开的 `case` 块），保留英文，
  需改造 `extract.py` 的拆段策略后再译
- 24 个源文件中有部分字面量因模板字符串碎片而保留英文（共 3,784 条已逐条修复，
  1 个文件整体保留英文）
- 未译段落保留英文原文

### 5. 代码 key 误译修复（`tools/fix_keys.py`、`tools/keypos.py`）

早期机器翻译把作为 **key** 使用的字符串当散文译了，导致查表/`switch`/过滤静默失效。
共修复 2,579 处：

| 类别 | 数量 | 例子 |
| --- | --- | --- |
| `switch (slave.clothes)` 的 `case` 标签 | 2,454 | `case "a sundress":` |
| `clothes:` 属性值 | 60 | `clothes: "a slutty nurse outfit"` |
| `isItemAccessible.entry()` 参数 | 28 | `isItemAccessible.entry("a cutoffs and a t-shirt")` |
| `.clothes = "..."` 赋值 | 16 | 事件里给奴隶换装 |
| `contains: [...]` 商店条目 | 21 | 衣柜整批购买的商品清单 |

判定规则：字面量落在 key 位置（`case` 标签且 `switch` 主语不是显示文本、`clothes:` 值、
`.clothes=`、`isItemAccessible.entry()`、`contains:` 数组、数据表对象键、`querySelector*` /
`getElementById` 选择器）就禁止翻译。
`apply.py` 已接入同一套规则，回填时直接跳过，避免回归。
剩余 186 个中文 `case` 标签全部属于 `pronounReplacer`（`switch (slavetext)`），
那里必须用中文，属正确保留。

同时修复了两类**结构性**误译：

- `js/001-lib/` 下 8 个第三方库（d3 / idb / jszip / marked / popper / sha1 / tippy / viz）
  被翻译了 920 个汉字（选择器、错误信息、库内部标识），已整文件还原为上游原文；
  第三方库不应参与本地化
- `js/artInfrastructure.js` 的两个 SVG 选择器被译成了中文
  （`[name^="Art_Vector_Revamp"]` → 中文、`[name="world"]` → 中文），导致
  `App.Data.Art.VectorRevamped` 与 `App.Data.Art.OtherSVG` 缓存为空、重绘版矢量美术整批
  加载不出来；已还原并加入禁译规则
