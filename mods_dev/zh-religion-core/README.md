# zh-religion-core —— 奴隶宗教基座（P0 敬虔 + P0.5 封圣 + P1 界面/作业）

给每个奴隶加一层"敬虔"维度。**只加维度，不改既有语义**：`devout` 这个 flaw 在全树 47 处
`switch/case` 里的含义完全不动，我们只在旁边做概率互转。

## 文件

```
mods_dev/zh-religion-core/
├── plugin/
│   ├── slavePiety.js           核心：字段、迁移、每周漂移、显示文本（纯逻辑，无 UI 依赖）
│   ├── saPiety.js              游戏侧包装：接进每周奴隶报告 + 每周封圣结算
│   ├── canonization.js         封圣：三路线 / 五类三阶 / 三分味门禁 / 至圣城市事件
│   ├── religionInteraction.js  详情页「信仰」标签 + 封圣页 + 教堂至圣块 + 作业钩子
│   ├── religionPassages.js     两个 passage：Slave Canonize / Slave Apotheosis
│   ├── textRegistry.js         文本查表 + 占位符插值 + 缺文本兜底
│   └── textData.js             自动生成（tools/text_slot_merge.py）
├── test/
│   ├── sim_piety.js            离线数值模拟（8 情景 × 2000 奴隶）
│   ├── test_reveal.js          信仰显露与未知/已知显示
│   ├── test_canonization.js    封圣 8 组（三分味门禁、至圣事件、撤销、迁移）
│   └── test_ui_smoke.js        详情页/封圣页/作业钩子的运行时冒烟（最小 DOM 桩）
├── text/
│   ├── slots.jsonl             874 槽位（含 heavyTokens / forbidTokens）
│   ├── batches/                六批（136/118/131/136/223/130）可直接喂本地模型
│   ├── PROMPT-本地写文本.md     指令包（三分味规则）
│   └── inbox/                  本地模型产出丢这里
└── README.md
```

## 落进游戏：7 个新文件 + 3 处各一行

一键同步（会逐个 `node --check`，失败不动源码）：

```bat
python tools\sync_mod_to_source.py
```

它做的映射：

| 来源 | 目标 |
|---|---|
| `plugin/slavePiety.js` `canonization.js` `textRegistry.js` `textData.js` `saPiety.js` `religionInteraction.js` | `source/src/npc/religion/` |
| `plugin/religionPassages.js` | `source/src/005-passages/` |

**3 处既有文件改动（各 1 行/1 段）**：

1. `source/src/endWeek/standardSlaveReport.js` — 报告数组加一项
   ```js
   App.SlaveAssignment.piety(slave),
   ```
2. `source/src/interaction/slaveInteract.js` — `tabs` 数组加一节
   ```js
   { title: "信仰", id: "religion-tab", get node() { return App.UI.SlaveInteract.religion(slave, refresh); } },
   ```
3. `source/src/endWeek/reports/personalAttention.js` — `case "induce religious devotion"` 末尾加
   ```js
   App.Religion.induceDevotion(slave, r);
   ```

> 这三处都**不在**宏重写队列的 13 个文件里，`literal_index_snapshot.py verify` 仍应通过。

## 三分味（数值门禁 + 文本禁用词）

| 类型 | 门禁 | 文本禁用词 |
|---|---|---|
| 真天使 `angelTrue` | `blood ≤ 25` + 连续 8 周无献祭 | 血/割/剥/内脏/骨/断 |
| 伪天使 `angelFalse` | `kink ≥ 60` | 内脏/剥/骨/断/尸 |
| 原生恶魔 `demonBorn` | `blood ≥ 60` 且 `kink ≥ 50` 且 `soul ≤ 40` | 无 |
| 转化恶魔 `demonMade` | 同上 + `corruptions ≥ 1` | 无 |
| 人类 `human` | 只看敬虔/忠诚 | 无 |

行为登记：`Canonization.registerSacrifice(n)`（血上调、无献祭周归零）、
`Canonization.registerKink(n)`（变态上调）。

## 封圣位与至圣

- 封圣位固定 **3**；详情页可推 `宣福 → 封圣`。
- **至圣是城市事件**：`apotheosisGate()` 需 已封圣 + 敬虔95/忠诚85 + 教堂Ⅳ + 神格30 + 冷却20周，
  满足后在教堂页调 `Canonization.triggerApotheosis()`。

## 测试

```bat
node test\sim_piety.js
node test\test_reveal.js
node test\test_canonization.js
node test\test_ui_smoke.js
```

实测关键数值：不做任何事 52 周中位敬虔 13；每周作业到 50 分第 16 周、70 分第 23 周（devout 73%）；
主义 80 + 教义第 7/11 周（86%）；传教扩散第 6/8 周（92%）；压迫环境 0。

## 文本回填

```bat
python tools\mod_text_run.py --ping          REM 探本地模型
python tools\mod_text_run.py --all --merge   REM 四批 + 自动合并
python tools\text_slot_check.py              REM 校验
python tools\sync_mod_to_source.py           REM 同步进源码
tools\build_with_gate.bat                    REM 重编（门禁应 362）
```

## 回滚

```bat
rmdir /s /q source\src\npc\religion
del source\src\005-passages\religionPassages.js
```

再撤掉上面 3 处改动，重编即可；门禁应回到 362（本 mod 不引入任何新字面量假阳性）。
