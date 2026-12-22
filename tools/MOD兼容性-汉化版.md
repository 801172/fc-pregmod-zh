# 汉化版还能做 MOD 吗 —— 结论与规则

结论：**能，而且一条路都没堵。** 我逐条验证了加载链，并写了自动检查工具。

---

## 一、实测证据（这台机器的汉化构建上）

| 检查 | 位置 | 结果 |
|---|---|---|
| mod 加载器本体 | `source/js/dynamicJSLoading.js` | `App.Modding` / `loadGroup` / `scriptDone` 共 **10 处**，完整 |
| 加载时机 | `source/src/js/eventHandlers.js:150` | `App.Modding.internal.load();` 仍在，游戏本体加载完后触发 |
| 构建配置 | `source/build.config.json` | `sources.mods = "mods/dev"`、`dirs.modOutput = "bin/mods"` → 编译自动把 `source/mods/dev/<包>` 复制到 `bin/mods/<包>` |
| 包规范说明 | `source/mods/mods.md` | 在 |
| 编译产物 | `source/bin/FC_pregmod.html` | 内含 `App.Modding` **6 次**，加载器没被翻译破坏 |

汉化只改**玩家能看见的字符串**，一行加载逻辑都没碰。所以：

- **路线 A（玩家 mod 包）**：`FC_pregmod.html` 旁边放 `mods/<包>/index.js`，游戏内 Options → Player mods 勾选即生效 —— 照旧。
- **路线 B（内置源码补丁）**：`source/src/**` 照旧编译进单文件 —— 照旧（你自己的「退休公民」就是这类）。
- **路线 C（事后注入）**：照旧，仍只建议当试验台。

唯一差别：**汉化版的文件里全是中文文本**，所以 MOD 的写法需要避开"拿中文文本比对"。

---

## 二、汉化版上 MOD 必须遵守的 4 条（否则静默失效）

| # | 规则 | 为什么 | 错误示范 |
|---|---|---|---|
| 1 | **状态字段值一律按英文写** | 汉化版已把 `career`/`flaw`/`teeth`/`shoes`/`race` 等 21 个字段的**存储值**还原成英文（`arcology owner`、`hates penetration`…），只有界面显示层可能翻成中文 | `slave.career === "摩天生态城主"` ✗ 应写 `"arcology owner"` |
| 2 | **不要用叙事文本做包含匹配** | 叙事段落已中文化，英文原句在运行时不出现 | `slave.origin.includes("was born")` ✗ |
| 3 | **对象表别用中文键按字段索引** | 表的键要和索引字段同语言 | `ankletArt[slave.legAccessory]` 里键写中文 ✗ |
| 4 | **玩家包脚本结尾必须 `App.Modding.scriptDone()`** | 少一行，后续所有包永久卡住（我们自己的 user-script 式示例不需遵守这一条，那是注入不是加载） | 忘了调用 ✗ |

补充：MOD 自己写的文本仍是你写的那种语言（英文），会夹在中文界面里；想在汉化版里显示中文，就在包里自带 `i18n/zh.js` 并自己 `App.UI` 显示——游戏不会替你翻 MOD 文本。

---

## 三、开发期流程（和以前一模一样）

```
1. 包放 source/mods/dev/<packId>/  （index.js + card.json + events/ + data/ + ui/ + i18n/）
2. 编译：tools\build_with_gate.bat
   → 产物 source/bin/FC_pregmod.html
   → 包自动复制到 source/bin/mods/<packId>/
3. 打开产物，Options → Player mods 勾选包名，reload
4. 改包内容后只需重新勾选/reload；改源码才需要重编
```

发包时：`FC_pregmod.html` + `mods/<packId>/` 两个一起给。

---

## 四、发布前自检：`tools\mod_compat_check.py`

```bash
python tools\mod_compat_check.py <MOD包目录> --out 报告.md
```

检查项与上面 4 条规则一一对应，输出「高/中」级别与修法：

- `[高]` 状态字段与中文字面量比较（`.field === "中文"`）
- `[高]` `.includes("中文长句")` 叙事文本匹配
- `[高]` 玩家包缺 `App.Modding.scriptDone()`
- `[中]` `SugarCube.storage` 键名含中文
- 命中「高」→ 退出码 1，可直接接进 CI 或发布脚本

我们自己的示例包（`FC_Mod_Kit\mods\`，4 个 user-script 式模组）实测：**高 0 / 中 0**，无需改动。
