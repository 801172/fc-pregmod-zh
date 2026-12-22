# 例行检视（zh-inspection）—— 玩家 mod 包

给符合条件的奴隶每周加两个可抽取的随机事件：**办公室例行检视**、**晨间报数**。

## 放哪里

```
FC_pregmod.html
mods/
└─ zh-inspection/
   ├─ index.js
   ├─ card.json
   └─ events/
      ├─ inspection.js
      └─ morningRoll.js
```

`mods` 目录必须和 `FC_pregmod.html` 同一层。

## 怎么启用

1. 打开游戏 → **Options → Player mods**
2. 在列表里加 `zh-inspection`（或直接从下拉里选），保存
3. reload 游戏
4. 控制台可验证：`App.Mods.events.random.individual.length`（会多 2 条）

抽不到事件时最快的排查手段：开 `V.debugMode` 与 `V.debugModeEventSelection`，
进「Random Individual Event」页，会列出该奴隶全部候选事件及其未通过的条件。

## 设计约束（为什么它不会跟汉化打架）

| 约束 | 本包的做法 |
|---|---|
| 不比较状态字段文本 | 只读 `devotion` / `trust` / `skill.whoring` 这类数值字段 |
| 不匹配叙事英文 | 不调用任何 `.includes()` 做文本判定 |
| 代词不写死 | 一律 `getPronouns(slave)` 后按 `pronoun` 取「他/她」 |
| 不卡加载队列 | 每个脚本结尾都有 `App.Modding.scriptDone()` |

自检：

```bash
python tools\mod_compat_check.py mods_dev\zh-inspection
```
预期输出：`命中：高 0 / 中 0`。
