# Free Cities 汉化：不可翻译条目清单
生成时间：2026-12-21 01:00:31
本文件由 `tools/gen_do_not_translate.py` 自动扫描生成，配套检查工具是 `tools/keypos.py`。
## 原因分类
| 类别 | 为什么不能翻 |
| --- | --- |
| passage 名（DomPassage / passageLink / Engine.play / nextLink / returnTo / jumpTo） | SugarCube 用名字定位 passage，翻了会报 `the passage "…" does not exist` |
| 设置项 key（addOption 第二参数 / addValue 第二参数） | 键名要跟存档、`V.sideBarOptions` 等读写匹配，改了选项失效 |
| 序列化类名（get className） | `toJSON` 生成的 reviver 用它反序列化，翻了读档时对象退化成普通对象（例如 `cell.renderCell is not a function`） |
| Job 枚举值 | 存档里 `slave.assignment` 存这些字符串，翻了 `jobForAssignment` 找不到职业 |
| 受保护词（PROTECTED） | 常量、标识符、比较值、专有缩写，翻了会让比较失配或显示错乱 |
| 对象键 / switch case / 存档存值 | 同样参与查找或比较，属于数据而非显示文本 |
| style 值（pink/red/green/devotion…） | CSS class / 评级样式，翻了样式失效 |
| 数字、缩写、占位符（$him/$his/${...}） | 模板占位符要保持原样才能展开 |
| 账目分类 key（cashX / repX 第二参数） | 必须命中 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一；翻了钱照扣但不进周报，还会多一条 `Unknown place …` 错误 |

## 自动扫描条目（共 1824 条）
| 类别 | 原文 | 位置 | 不能翻的原因 |
| --- | --- | --- | --- |
| passage 名（DomPassage） | `Backwards Compatibility` | src/005-passages/bcPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `BirthStorm` | src/005-passages/birthPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `csec` | src/005-passages/birthPassages.js:10 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Surrogacy` | src/005-passages/birthPassages.js:19 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Costs Budget` | src/005-passages/budgetPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Rep Budget` | src/005-passages/budgetPassages.js:9 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Slave Assignments Report` | src/005-passages/endWeekPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Next Week` | src/005-passages/endWeekPassages.js:20 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Economics` | src/005-passages/endWeekPassages.js:32 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `conflictReport` | src/005-passages/eventsPassages.js:3 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `conflictHandler` | src/005-passages/eventsPassages.js:11 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Random Individual Event` | src/005-passages/eventsPassages.js:19 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Random Nonindividual Event` | src/005-passages/eventsPassages.js:40 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Scheduled Event` | src/005-passages/eventsPassages.js:51 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Gameover` | src/005-passages/eventsPassages.js:62 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Arcade` | src/005-passages/facilitiesPassages.js:2 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Brothel` | src/005-passages/facilitiesPassages.js:4 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Cellblock` | src/005-passages/facilitiesPassages.js:6 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Clinic` | src/005-passages/facilitiesPassages.js:8 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Club` | src/005-passages/facilitiesPassages.js:10 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Dairy` | src/005-passages/facilitiesPassages.js:12 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Farmyard` | src/005-passages/facilitiesPassages.js:14 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Head Girl Suite` | src/005-passages/facilitiesPassages.js:16 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Incubator` | src/005-passages/facilitiesPassages.js:18 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Master Suite` | src/005-passages/facilitiesPassages.js:20 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Nursery` | src/005-passages/facilitiesPassages.js:22 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Pit` | src/005-passages/facilitiesPassages.js:24 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Schoolroom` | src/005-passages/facilitiesPassages.js:26 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Servants' Quarters` | src/005-passages/facilitiesPassages.js:28 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Spa` | src/005-passages/facilitiesPassages.js:30 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Transport Hub` | src/005-passages/facilitiesPassages.js:32 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Weapons Manufacturing` | src/005-passages/facilitiesPassages.js:33 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `securityHQ` | src/005-passages/facilitiesPassages.js:34 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `secBarracks` | src/005-passages/facilitiesPassages.js:35 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `riotControlCenter` | src/005-passages/facilitiesPassages.js:36 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `propagandaHub` | src/005-passages/facilitiesPassages.js:37 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Wardrobe` | src/005-passages/facilitiesPassages.js:40 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Dressing Room` | src/005-passages/facilitiesPassages.js:50 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Salon` | src/005-passages/facilitiesPassages.js:59 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Body Modification` | src/005-passages/facilitiesPassages.js:69 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Agent Select` | src/005-passages/facilitiesPassages.js:80 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Attendant Select` | src/005-passages/facilitiesPassages.js:90 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `BG Select` | src/005-passages/facilitiesPassages.js:100 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Concubine Select` | src/005-passages/facilitiesPassages.js:110 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `DJ Select` | src/005-passages/facilitiesPassages.js:120 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Head Girl Select` | src/005-passages/facilitiesPassages.js:126 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Madam Select` | src/005-passages/facilitiesPassages.js:136 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Milkmaid Select` | src/005-passages/facilitiesPassages.js:146 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Nurse Select` | src/005-passages/facilitiesPassages.js:156 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Recruiter Select` | src/005-passages/facilitiesPassages.js:166 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Schoolteacher Select` | src/005-passages/facilitiesPassages.js:176 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Stewardess Select` | src/005-passages/facilitiesPassages.js:186 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Wardeness Select` | src/005-passages/facilitiesPassages.js:196 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Farmer Select` | src/005-passages/facilitiesPassages.js:206 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Matron Select` | src/005-passages/facilitiesPassages.js:216 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Rules Assistant` | src/005-passages/facilitiesPassages.js:226 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Rules Assistant Summary` | src/005-passages/facilitiesPassages.js:237 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Toy Shop` | src/005-passages/facilitiesPassages.js:246 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Dispensary` | src/005-passages/facilitiesPassages.js:255 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Outfit Designer` | src/005-passages/facilitiesPassages.js:263 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Slave Interact` | src/005-passages/interactPassages.js:2 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `SlaveOnSlaveFeeding` | src/005-passages/interactPassages.js:12 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `KillSlave` | src/005-passages/interactPassages.js:21 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Slave Slave Swap Workaround` | src/005-passages/interactPassages.js:23 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Husk Slave Swap Workaround` | src/005-passages/interactPassages.js:32 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Incubator Retrieval Workaround` | src/005-passages/interactPassages.js:50 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Nursery Retrieval Workaround` | src/005-passages/interactPassages.js:60 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Agent Company` | src/005-passages/interactPassages.js:70 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Surgery Degradation` | src/005-passages/interactPassages.js:79 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Remote Surgery` | src/005-passages/interactPassages.js:88 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Import Slave` | src/005-passages/interactPassages.js:97 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Import Slave CC` | src/005-passages/interactPassages.js:106 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Export Slave` | src/005-passages/interactPassages.js:115 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Create Slave Bot` | src/005-passages/interactPassages.js:124 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Cheat Edit JS` | src/005-passages/interactPassages.js:135 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Cheat Edit JS Apply` | src/005-passages/interactPassages.js:143 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `MpregSelf` | src/005-passages/interactPassages.js:155 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `BreedingTest` | src/005-passages/interactPassages.js:164 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Aztec Slave Sacrifice Penance` | src/005-passages/interactPassages.js:172 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Aztec Slave Sacrifice Life` | src/005-passages/interactPassages.js:181 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Abort` | src/005-passages/interactPassages.js:190 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `FAnimalImpreg` | src/005-passages/interactPassages.js:198 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Matchmaking` | src/005-passages/interactPassages.js:206 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `FSelf` | src/005-passages/interactPassages.js:218 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `FMarry` | src/005-passages/interactPassages.js:226 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Discard Confirm` | src/005-passages/interactPassages.js:234 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Sell Slave` | src/005-passages/interactPassages.js:242 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Brothel Assignment Scene` | src/005-passages/interactPassages.js:250 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Industrial Dairy Assignment Scene` | src/005-passages/interactPassages.js:257 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Free Range Dairy Assignment Scene` | src/005-passages/interactPassages.js:264 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Personal Attention Select` | src/005-passages/interactPassages.js:272 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Agent Assignment Scene` | src/005-passages/interactPassages.js:278 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Artificial Insemination` | src/005-passages/interactPassages.js:287 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Neighbor Interact` | src/005-passages/interactPassages.js:295 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Slave Slave Swap` | src/005-passages/interactPassages.js:303 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Husk Slave Swap` | src/005-passages/interactPassages.js:310 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Prosthetics Configuration` | src/005-passages/interactPassages.js:317 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Multiple Organ Implant` | src/005-passages/interactPassages.js:324 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Surgery Death` | src/005-passages/interactPassages.js:330 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Walk Past List` | src/005-passages/interactPassages.js:343 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Find Slave` | src/005-passages/interactPassages.js:350 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Analyze Pregnancy` | src/005-passages/interactPassages.js:358 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Analyze PC Pregnancy` | src/005-passages/interactPassages.js:365 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Surrogacy Workaround` | src/005-passages/interactPassages.js:372 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Pit Workaround` | src/005-passages/interactPassages.js:379 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Cloning Workaround` | src/005-passages/interactPassages.js:387 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Subordinate Targeting` | src/005-passages/interactPassages.js:395 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Dinner Party Preparations` | src/005-passages/interactPassages.js:403 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Dinner Party Execution` | src/005-passages/interactPassages.js:411 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Inspect Tank Settings` | src/005-passages/interactPassages.js:420 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Inspect Fetus Tank Settings` | src/005-passages/interactPassages.js:428 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Inspect PC Fetus Tank Settings` | src/005-passages/interactPassages.js:436 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Alpha disclaimer` | src/005-passages/introPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `New Game Plus` | src/005-passages/introPassages.js:3 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PC Body Intro` | src/005-passages/introPassages.js:5 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Intro Summary` | src/005-passages/introPassages.js:7 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Acquisition` | src/005-passages/introPassages.js:9 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Customize Slave Trade` | src/005-passages/introPassages.js:16 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Starting Girls` | src/005-passages/introPassages.js:18 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Gender Intro` | src/005-passages/introPassages.js:20 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PC Experience Intro` | src/005-passages/introPassages.js:22 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Economy Intro` | src/005-passages/introPassages.js:24 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Trade Intro` | src/005-passages/introPassages.js:26 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Extreme Intro` | src/005-passages/introPassages.js:28 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Slave Age Intro` | src/005-passages/introPassages.js:30 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PC Rumor Intro` | src/005-passages/introPassages.js:32 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Terrain Intro` | src/005-passages/introPassages.js:34 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Takeover Target` | src/005-passages/introPassages.js:36 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PC Preg Intro` | src/005-passages/introPassages.js:38 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PC Appearance Intro` | src/005-passages/introPassages.js:40 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Location Intro` | src/005-passages/introPassages.js:42 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Main` | src/005-passages/managePassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Future Society` | src/005-passages/managePassages.js:11 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Slave FS Conformance` | src/005-passages/managePassages.js:13 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Manage Penthouse` | src/005-passages/managePassages.js:15 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Manage Personal Affairs` | src/005-passages/managePassages.js:24 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `pDildoVagina` | src/005-passages/managePassages.js:33 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `pDildoAss` | src/005-passages/managePassages.js:41 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `retire` | src/005-passages/managePassages.js:49 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Change Language` | src/005-passages/managePassages.js:57 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Neighbor Arcology Cheat` | src/005-passages/managePassages.js:65 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Manage Corporation` | src/005-passages/managePassages.js:73 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Manage Arcology` | src/005-passages/managePassages.js:82 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Policies` | src/005-passages/managePassages.js:89 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Universal Rules` | src/005-passages/managePassages.js:98 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Farmyard Animals` | src/005-passages/managePassages.js:106 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Doctor Consultation` | src/005-passages/managePassages.js:112 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Elective Surgery` | src/005-passages/managePassages.js:118 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Personal Appearance` | src/005-passages/managePassages.js:124 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Personal Wardrobe` | src/005-passages/managePassages.js:132 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Brothel Advertisement` | src/005-passages/managePassages.js:140 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Club Advertisement` | src/005-passages/managePassages.js:146 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Coursing Association` | src/005-passages/managePassages.js:152 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Personal assistant options` | src/005-passages/managePassages.js:160 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Assistant Appearance Pack Two` | src/005-passages/managePassages.js:168 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `The Black Market` | src/005-passages/managePassages.js:176 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `FirebaseTour` | src/005-passages/managePassages.js:186 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Prosthetic Lab` | src/005-passages/managePassages.js:194 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Gene Lab` | src/005-passages/managePassages.js:202 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Breeder Proposal` | src/005-passages/managePassages.js:211 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Implant Manufactory` | src/005-passages/managePassages.js:219 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Organ Farm` | src/005-passages/managePassages.js:228 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Barracks` | src/005-passages/managePassages.js:237 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `editSF` | src/005-passages/managePassages.js:245 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Firebase` | src/005-passages/managePassages.js:253 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `edicts` | src/005-passages/managePassages.js:262 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Media Studio` | src/005-passages/managePassages.js:270 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Retired Citizens` | src/005-passages/managePassages.js:279 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Options` | src/005-passages/optionsPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Description Options` | src/005-passages/optionsPassages.js:17 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Summary Options` | src/005-passages/optionsPassages.js:32 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Hotkey Settings` | src/005-passages/optionsPassages.js:45 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Edit Genetics` | src/005-passages/optionsPassages.js:54 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Variable Difference` | src/005-passages/optionsPassages.js:60 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `MOD_Edit Arcology Cheat` | src/005-passages/optionsPassages.js:67 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `MOD_Edit Arcology Cheat Datatype Cleanup` | src/005-passages/optionsPassages.js:75 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `MOD_Edit Neighbor Arcology Cheat Datatype Cleanup` | src/005-passages/optionsPassages.js:83 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Cheat Edit Actor` | src/005-passages/optionsPassages.js:91 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Cheat Edit Actor Apply` | src/005-passages/optionsPassages.js:99 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PCCheatMenu` | src/005-passages/optionsPassages.js:112 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `PCCheatMenuCheatDatatypeCleanup` | src/005-passages/optionsPassages.js:122 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Market` | src/005-passages/slaveMarketPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Buy Slaves` | src/005-passages/slaveMarketPassages.js:9 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Bulk Slave Intro` | src/005-passages/slaveMarketPassages.js:19 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Underperforming Slaves` | src/005-passages/slaveMarketPassages.js:21 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `StoryCaption` | src/005-passages/SpecialUIPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（DomPassage） | `Child Interact` | src/npc/children/childPassages.js:1 | passage 名，改动会导致 Engine.play/Story 找不到 passage |
| passage 名（Engine.play） | `Main` | src/005-passages/endWeekPassages.js:26 | 同上 |
| passage 名（Engine.play） | `Gameover` | src/endWeek/endWeek.js:322 | 同上 |
| passage 名（Engine.play） | `Gameover` | src/endWeek/endWeek.js:325 | 同上 |
| passage 名（Engine.play） | `Slave Assignments Report` | src/endWeek/endWeek.js:327 | 同上 |
| passage 名（Engine.play） | `Random Individual Event` | src/events/nonRandomEvent.js:192 | 同上 |
| passage 名（Engine.play） | `Random Nonindividual Event` | src/events/nonRandomEvent.js:194 | 同上 |
| passage 名（Engine.play） | `Next Week` | src/events/randomEvent.js:483 | 同上 |
| passage 名（Engine.play） | `Main` | src/events/intro/arcologySelection.js:367 | 同上 |
| passage 名（Engine.play） | `Takeover Target` | src/events/intro/economyIntro.js:9 | 同上 |
| passage 名（Engine.play） | `Trade Intro` | src/events/intro/economyIntro.js:82 | 同上 |
| passage 名（Engine.play） | `Intro Summary` | src/events/intro/economyIntro.js:86 | 同上 |
| passage 名（Engine.play） | `Gender Intro` | src/events/intro/extremeIntro.js:20 | 同上 |
| passage 名（Engine.play） | `Gender Intro` | src/events/intro/extremeIntro.js:26 | 同上 |
| passage 名（Engine.play） | `Gender Intro` | src/events/intro/extremeIntro.js:33 | 同上 |
| passage 名（Engine.play） | `Gender Intro` | src/events/intro/extremeIntro.js:40 | 同上 |
| passage 名（Engine.play） | `Slave Age Intro` | src/events/intro/genderIntro.js:20 | 同上 |
| passage 名（Engine.play） | `Slave Age Intro` | src/events/intro/genderIntro.js:26 | 同上 |
| passage 名（Engine.play） | `Slave Age Intro` | src/events/intro/genderIntro.js:33 | 同上 |
| passage 名（Engine.play） | `Slave Age Intro` | src/events/intro/genderIntro.js:39 | 同上 |
| passage 名（Engine.play） | `PC Rumor Intro` | src/events/intro/pcExperienceIntro.js:7 | 同上 |
| passage 名（Engine.play） | `Extreme Intro` | src/events/intro/tradeIntro.js:20 | 同上 |
| passage 名（Engine.play） | `Extreme Intro` | src/events/intro/tradeIntro.js:27 | 同上 |
| passage 名（Engine.play） | `Customize Slave Trade` | src/events/intro/tradeIntro.js:35 | 同上 |
| passage 名（Engine.play） | `Husk Slave Swap Workaround` | src/events/scheduled/seHuskSlaveDelivery.js:80 | 同上 |
| passage 名（Engine.play） | `Manage Personal Affairs` | src/facilities/surgery/analyzePlayerPregnancy.js:22 | 同上 |
| passage 名（Engine.play） | `Variable Difference` | src/gui/storyCaption.js:519 | 同上 |
| passage 名（Engine.play） | `Remote Surgery` | src/interaction/artificialInsemination.js:87 | 同上 |
| passage 名（Engine.play） | `Surrogacy` | src/js/wombT+T.js:167 | 同上 |
| passage 名（Engine.play） | `Gameover` | src/markets/specificMarkets/schoolFutanari.js:171 | 同上 |
| passage 名（Engine.play） | `Slave Interact` | src/npc/importSlave.js:18 | 同上 |
| passage 名（Engine.play） | `Slave Interact` | src/npc/importSlave.js:62 | 同上 |
| passage 名（Engine.play） | `Slave Interact` | src/npc/slaveBot/generateSlaveBot.js:50 | 同上 |
| passage 名（Engine.play） | `Surgery Death` | src/npc/surgery/organFarm.js:210 | 同上 |
| passage 名（Engine.play） | `Surgery Death` | src/npc/surgery/surgery.js:77 | 同上 |
| passage 名（Engine.play） | `Breeder Proposal` | js/003-data/policiesData.js:2202 | 同上 |
| passage 名（nextLink） | `Main` | src/005-passages/bcPassages.js:5 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/birthPassages.js:4 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/birthPassages.js:13 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/budgetPassages.js:4 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/budgetPassages.js:12 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Economics` | src/005-passages/endWeekPassages.js:3 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Scheduled Event` | src/005-passages/endWeekPassages.js:35 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Scheduled Event` | src/005-passages/eventsPassages.js:6 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Random Individual Event` | src/005-passages/eventsPassages.js:29 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Next Week` | src/005-passages/eventsPassages.js:32 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Random Individual Event` | src/005-passages/eventsPassages.js:43 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Scheduled Event` | src/005-passages/eventsPassages.js:54 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/facilitiesPassages.js:43 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/facilitiesPassages.js:53 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/facilitiesPassages.js:62 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/facilitiesPassages.js:72 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Neighbor Interact` | src/005-passages/facilitiesPassages.js:83 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Spa` | src/005-passages/facilitiesPassages.js:93 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/facilitiesPassages.js:103 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Master Suite` | src/005-passages/facilitiesPassages.js:113 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/facilitiesPassages.js:129 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Brothel` | src/005-passages/facilitiesPassages.js:139 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Dairy` | src/005-passages/facilitiesPassages.js:149 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Clinic` | src/005-passages/facilitiesPassages.js:159 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/facilitiesPassages.js:169 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Schoolroom` | src/005-passages/facilitiesPassages.js:179 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Servants' Quarters` | src/005-passages/facilitiesPassages.js:189 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Cellblock` | src/005-passages/facilitiesPassages.js:199 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Farmyard` | src/005-passages/facilitiesPassages.js:209 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Nursery` | src/005-passages/facilitiesPassages.js:219 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/facilitiesPassages.js:229 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Rules Assistant` | src/005-passages/facilitiesPassages.js:240 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/facilitiesPassages.js:249 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/facilitiesPassages.js:257 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/facilitiesPassages.js:266 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:5 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:15 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:27 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Scheduled Event` | src/005-passages/interactPassages.js:40 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:43 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Incubator` | src/005-passages/interactPassages.js:54 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Nursery` | src/005-passages/interactPassages.js:64 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Neighbor Interact` | src/005-passages/interactPassages.js:74 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Remote Surgery` | src/005-passages/interactPassages.js:83 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:92 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:101 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:110 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:119 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:128 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:147 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:158 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:167 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:175 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:184 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:193 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:201 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Incubator` | src/005-passages/interactPassages.js:209 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:211 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:220 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:229 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:237 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/005-passages/interactPassages.js:245 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Neighbor Interact` | src/005-passages/interactPassages.js:281 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Remote Surgery` | src/005-passages/interactPassages.js:290 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:297 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:332 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:346 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:353 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Pit` | src/005-passages/interactPassages.js:382 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gene Lab` | src/005-passages/interactPassages.js:390 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:406 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/interactPassages.js:414 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Incubator` | src/005-passages/interactPassages.js:423 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Analyze Pregnancy` | src/005-passages/interactPassages.js:431 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Analyze PC Pregnancy` | src/005-passages/interactPassages.js:439 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `End Week` | src/005-passages/managePassages.js:4 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:18 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:27 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Personal Affairs` | src/005-passages/managePassages.js:36 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Personal Affairs` | src/005-passages/managePassages.js:44 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:52 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:60 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `MOD_Edit Neighbor Arcology Cheat Datatype Cleanup` | src/005-passages/managePassages.js:68 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:76 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:92 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/managePassages.js:101 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Personal Affairs` | src/005-passages/managePassages.js:127 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Personal Affairs` | src/005-passages/managePassages.js:135 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:155 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:163 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Personal assistant options` | src/005-passages/managePassages.js:171 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:179 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Firebase` | src/005-passages/managePassages.js:189 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/managePassages.js:197 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/managePassages.js:205 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:214 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/managePassages.js:222 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/managePassages.js:231 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:240 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Firebase` | src/005-passages/managePassages.js:248 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:256 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:265 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Penthouse` | src/005-passages/managePassages.js:273 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/managePassages.js:282 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/optionsPassages.js:48 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `MOD_Edit Arcology Cheat Datatype Cleanup` | src/005-passages/optionsPassages.js:70 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/optionsPassages.js:78 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/optionsPassages.js:86 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/optionsPassages.js:103 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `PCCheatMenuCheatDatatypeCleanup` | src/005-passages/optionsPassages.js:115 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Personal Affairs` | src/005-passages/optionsPassages.js:125 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/005-passages/slaveMarketPassages.js:12 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Buy Slaves` | src/005-passages/slaveMarketPassages.js:24 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/arcologyBuilding/ManageArcology.js:10 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/arcologyBuilding/markets.js:150 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/endWeek/economics/persBusiness.js:43 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/endWeek/economics/persBusiness.js:56 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/endWeek/economics/persBusiness.js:393 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/events/nonRandom/pLoanshark.js:93 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/events/scheduled/sePlayerBirth.js:459 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/arcade/arcade.js:24 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/brothel/brothel.js:19 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/cellblock/cellblock.js:18 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/clinic/clinic.js:21 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/club/club.js:19 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Club` | src/facilities/club/DJSelect.js:4 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/dairy/dairy.js:31 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/farmyard/farmyard.js:59 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Farmyard` | src/facilities/farmyard/animals/animals.js:18 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/headGirlSuite/headGirlSuite.js:14 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/incubator/incubatorInteract.js:3 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/masterSuite/masterSuite.js:21 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/nursery/nursery.js:18 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/pit/pit.js:5 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/schoolroom/schoolroom.js:19 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/servantsQuarters/servantsQuarters.js:20 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/spa/spa.js:17 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/facilities/surgery/multiImplant.js:301 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/futureSocieties/fsPassage.js:9 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/interaction/discard.js:32 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:307 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:357 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/interaction/prostheticConfig.js:593 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:599 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:611 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:643 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:652 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:706 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:715 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/interaction/sellSlave.js:931 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Brothel` | src/interaction/slaveInteract.js:16 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Arcade` | src/interaction/slaveInteract.js:19 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Club` | src/interaction/slaveInteract.js:23 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Dairy` | src/interaction/slaveInteract.js:27 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Farmyard` | src/interaction/slaveInteract.js:31 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Spa` | src/interaction/slaveInteract.js:35 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Nursery` | src/interaction/slaveInteract.js:39 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Schoolroom` | src/interaction/slaveInteract.js:43 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Servants' Quarters` | src/interaction/slaveInteract.js:47 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Master Suite` | src/interaction/slaveInteract.js:51 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Cellblock` | src/interaction/slaveInteract.js:55 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Clinic` | src/interaction/slaveInteract.js:59 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Head Girl Suite` | src/interaction/slaveInteract.js:62 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Neighbor Interact` | src/interaction/slaveInteract.js:66 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/interaction/main/mainLinks.js:292 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/interaction/policies/policies.js:195 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Gameover` | src/interaction/policies/policies.js:198 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/interaction/policies/policies.js:201 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Future Society` | src/js/fsConformance.js:97 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/js/utilsDOM.js:629 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/js/birth/birth.js:99 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Bulk Slave Intro` | src/markets/marketUI.js:89 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Bulk Slave Intro` | src/markets/bulkSlave/bulkSlaveIntro.js:95 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/markets/specificMarkets/specialSlave.js:142 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Buy Slaves` | src/markets/theMarket/buySlaves.js:206 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Bulk Slave Intro` | src/markets/theMarket/buySlaves.js:212 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/Mods/SecExp/buildings/propagandaHub.js:26 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/Mods/SecExp/buildings/riotControlCenter.js:29 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/Mods/SecExp/buildings/secBarracks.js:19 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/Mods/SecExp/buildings/securityHQ.js:41 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/Mods/SecExp/buildings/transportHub.js:17 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/Mods/SecExp/buildings/weaponsManufacturing.js:134 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Nursery` | src/npc/children/childPassages.js:4 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Slave Interact` | src/npc/interaction/passage/fSlaveImpreg.js:47 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Manage Personal Affairs` | src/player/electiveSurgery.js:3532 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（nextLink） | `Main` | src/player/personalAttentionSelect.js:9 | 同上（V.nextLink 必须是真实 passage 名） |
| passage 名（returnTo） | `Main` | src/005-passages/facilitiesPassages.js:230 | 同上 |
| passage 名（returnTo） | `规则助手` | src/005-passages/facilitiesPassages.js:241 | 同上 |
| passage 名（returnTo） | `计划事件` | src/005-passages/interactPassages.js:41 | 同上 |
| passage 名（returnTo） | `Incubator` | src/005-passages/interactPassages.js:44 | 同上 |
| passage 名（returnTo） | `Main` | src/005-passages/interactPassages.js:53 | 同上 |
| passage 名（returnTo） | `Main` | src/005-passages/interactPassages.js:63 | 同上 |
| passage 名（returnTo） | `Main` | src/005-passages/managePassages.js:180 | 同上 |
| passage 名（returnTo） | `Main` | src/arcologyBuilding/markets.js:151 | 同上 |
| passage 名（returnTo） | `` | src/endWeek/nextWeek/nextWeek.js:559 | 同上 |
| passage 名（returnTo） | `农场动物` | src/facilities/farmyard/animals/animals.js:19 | 同上 |
| passage 名（returnTo） | `Incubator` | src/facilities/incubator/incubatorInteract.js:4 | 同上 |
| passage 名（returnTo） | `Slave Interact` | src/interaction/siWork.js:204 | 同上 |
| passage 名（returnTo） | `Main` | src/interaction/main/mainLinks.js:293 | 同上 |
| passage 名（returnTo） | `Main` | src/markets/marketUI.js:91 | 同上 |
| passage 名（returnTo） | `Main` | src/markets/marketUI.js:108 | 同上 |
| passage 名（returnTo） | `Main` | src/markets/marketUI.js:128 | 同上 |
| passage 名（returnTo） | `Buy Slaves` | src/markets/specificMarkets/householdLiquidator.js:75 | 同上 |
| passage 名（returnTo） | `Buy Slaves` | src/markets/theMarket/buySlaves.js:92 | 同上 |
| passage 名（returnTo） | `Buy Slaves` | src/markets/theMarket/buySlaves.js:108 | 同上 |
| passage 名（returnTo） | `Buy Slaves` | src/markets/theMarket/buySlaves.js:161 | 同上 |
| passage 名（returnTo） | `Buy Slaves` | src/markets/theMarket/buySlaves.js:176 | 同上 |
| passage 名（returnTo） | `Buy Slaves` | src/markets/theMarket/buySlaves.js:207 | 同上 |
| passage 名（returnTo） | `Main` | src/markets/theMarket/buySlaves.js:213 | 同上 |
| passage 名（returnTo） | `` | src/npc/descriptions/limbs.js:198 | 同上 |
| passage 名（passageLink） | `Main` | src/004-base/facilityFramework.js:123 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `MOD_Edit Arcology Cheat` | src/arcologyBuilding/ManageArcology.js:57 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `propagandaHub` | src/arcologyBuilding/ManageArcology.js:720 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `securityHQ` | src/arcologyBuilding/ManageArcology.js:734 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `secBarracks` | src/arcologyBuilding/ManageArcology.js:748 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `riotControlCenter` | src/arcologyBuilding/ManageArcology.js:762 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Dinner Party Preparations` | src/arcologyBuilding/ManageArcology.js:830 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Barracks` | src/arcologyBuilding/manufacturing.js:69 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Weapons Manufacturing` | src/arcologyBuilding/manufacturing.js:71 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Transport Hub` | src/arcologyBuilding/markets.js:63 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Market` | src/arcologyBuilding/markets.js:65 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Manage Penthouse` | src/arcologyBuilding/penthouse.js:27 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Incubator` | src/arcologyBuilding/penthouse.js:67 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetic Lab` | src/arcologyBuilding/penthouse.js:78 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Costs Budget` | src/budget/costsBudget.js:152 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Rep Budget` | src/budget/repBudget.js:60 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Manage Personal Affairs` | src/cheats/PCCheatMenu.js:11 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Random Nonindividual Event` | src/events/nonRandomEvent.js:165 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Random Nonindividual Event` | src/events/nonRandomEvent.js:167 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Random Nonindividual Event` | src/events/randomEvent.js:521 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Next Week` | src/events/randomEvent.js:522 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Random Individual Event` | src/events/randomEvent.js:671 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Next Week` | src/events/randomEvent.js:672 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Intro Summary` | src/events/intro/arcologySelection.js:6 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Intro Summary` | src/events/intro/locationIntro.js:41 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcAppearanceIntro.js:14 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Experience Intro` | src/events/intro/pcAppearanceIntro.js:20 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC传闻介绍` | src/events/intro/pcExperienceIntro.js:90 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:15 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:25 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:33 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:43 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:55 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:64 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:76 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Preg Intro` | src/events/intro/pcPregIntro.js:84 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Experience Intro` | src/events/intro/pcPregIntro.js:120 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `接管目标` | src/events/intro/pcRumorIntro.js:39 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Body Intro` | src/events/intro/slaveAgeIntro.js:7 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Body Intro` | src/events/intro/slaveAgeIntro.js:17 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Body Intro` | src/events/intro/slaveAgeIntro.js:24 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `PC Body Intro` | src/events/intro/slaveAgeIntro.js:33 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Terrain Intro` | src/events/intro/takeoverTarget.js:64 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `地点介绍` | src/events/intro/terrainIntro.js:100 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `特工任务场景` | src/facilities/AgentSelect.js:9 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Husk Slave Swap Workaround` | src/facilities/facilityRetrievalWorkaround.js:35 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Main` | src/facilities/facilityRetrievalWorkaround.js:36 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Universal Rules` | src/facilities/bodyModification/bodyModification.js:968 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Universal Rules` | src/facilities/bodyModification/bodyModification.js:999 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Club Advertisement` | src/facilities/club/club.js:354 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Farmyard Animals` | src/facilities/farmyard/farmyard.js:537 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Farmyard Animals` | src/facilities/farmyard/farmyard.js:553 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Farmyard Animals` | src/facilities/farmyard/farmyard.js:589 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Farmyard Animals` | src/facilities/farmyard/farmyard.js:606 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Farmyard Animals` | src/facilities/farmyard/farmyard.js:660 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Farmyard Animals` | src/facilities/farmyard/farmyard.js:677 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Cheat Edit Actor` | src/facilities/incubator/incubatorInteract.js:943 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Incubator Retrieval Workaround` | src/facilities/incubator/incubatorInteract.js:1660 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `托儿所取回变通方法` | src/facilities/nursery/utils/nurseryUtils.js:35 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery Workaround` | src/facilities/nursery/utils/nurseryUtils.js:150 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery Workaround` | src/facilities/nursery/utils/nurseryUtils.js:152 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:373 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:374 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:375 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:376 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:455 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:457 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:460 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:463 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:467 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:469 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:476 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:480 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:482 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:527 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:529 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:533 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:537 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:541 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:543 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:549 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:553 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:555 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Nursery` | src/facilities/nursery/utils/nurseryUtils.js:566 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `MOD_Edit Arcology Cheat` | src/facilities/penthouse/managePenthouse.js:25 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Firebase` | src/facilities/penthouse/managePenthouse.js:32 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Toy Shop` | src/facilities/penthouse/managePenthouse.js:183 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Dispensary` | src/facilities/penthouse/managePenthouse.js:212 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Implant Manufactory` | src/facilities/penthouse/managePenthouse.js:226 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Organ Farm` | src/facilities/penthouse/managePenthouse.js:240 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Gene Lab` | src/facilities/penthouse/managePenthouse.js:248 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Media Studio` | src/facilities/penthouse/managePenthouse.js:486 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `The Black Market` | src/facilities/penthouse/managePenthouse.js:502 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Pit Workaround` | src/facilities/pit/pit.js:84 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Main` | src/facilities/pit/pit.js:122 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Slave Swap Workaround` | src/facilities/surgery/surgeryPassageExotic.js:313 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Artificial Insemination` | src/facilities/surgery/surgeryPassageLower.js:258 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `MOD_Edit Arcology Cheat` | src/futureSocieties/fsPassage.js:15 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave FS Conformance` | src/futureSocieties/fsPassage.js:175 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Personal assistant options` | src/futureSocieties/fsPassage.js:1481 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Backwards Compatibility` | src/gui/quicklinks.js:486 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Costs Budget` | src/gui/storyCaption.js:258 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Rep Budget` | src/gui/storyCaption.js:347 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Economy Intro` | src/gui/mainMenu/AlphaDisclaimer.js:37 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Backwards Compatibility` | src/gui/options/options.js:68 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Sell Slave` | src/interaction/discard.js:36 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:63 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:72 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:80 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:91 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:100 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:108 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:118 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:126 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:133 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Salon` | src/interaction/prostheticConfig.js:142 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:170 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:176 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:182 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:216 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:222 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:228 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:234 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:280 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:287 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:294 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:304 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:354 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:365 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:378 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:385 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:392 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:399 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:406 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `义体配置` | src/interaction/prostheticConfig.js:421 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:501 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `义体配置` | src/interaction/prostheticConfig.js:511 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:525 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Prosthetics Configuration` | src/interaction/prostheticConfig.js:542 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `义体配置` | src/interaction/prostheticConfig.js:548 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Cheat Edit JS` | src/interaction/siNavigation.js:11 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Cheat Edit Actor` | src/interaction/siNavigation.js:19 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/interaction/siNavigation.js:42 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/interaction/siNavigation.js:47 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `csec` | src/interaction/siPhysicalRegimen.js:511 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `BirthStorm` | src/interaction/siPhysicalRegimen.js:524 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `retire` | src/interaction/siRecords.js:291 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Discard Confirm` | src/interaction/siRecords.js:298 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `KillSlave` | src/interaction/siRecords.js:313 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Export Slave` | src/interaction/siRecords.js:325 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Create Slave Bot` | src/interaction/siRecords.js:330 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Import Slave` | src/interaction/siRecords.js:336 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Import Slave CC` | src/interaction/siRecords.js:341 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Rules Assistant` | src/interaction/siRules.js:120 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Wardrobe` | src/interaction/siWardrobe.js:889 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Subordinate Targeting` | src/interaction/siWork.js:204 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Personal Attention Select` | src/interaction/main/mainLinks.js:117 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Head Girl Select` | src/interaction/main/mainLinks.js:130 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Head Girl Select` | src/interaction/main/mainLinks.js:139 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Recruiter Select` | src/interaction/main/mainLinks.js:150 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Recruiter Select` | src/interaction/main/mainLinks.js:153 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `BG Select` | src/interaction/main/mainLinks.js:163 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `BG Select` | src/interaction/main/mainLinks.js:166 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Multiple Organ Implant` | src/interaction/main/mainLinks.js:238 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Multiple Organ Implant` | src/interaction/main/mainLinks.js:243 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Multiple Organ Implant` | src/interaction/main/mainLinks.js:248 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Buy Slaves` | src/interaction/main/mainLinks.js:274 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Market` | src/interaction/main/mainLinks.js:286 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Walk Past List` | src/interaction/main/walkPast.js:161 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Gameover` | src/js/main.js:111 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Backwards Compatibility` | src/js/main.js:137 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Rules Assistant` | src/js/main.js:238 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Retired Citizens` | src/js/main.js:269 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Main` | src/js/main.js:320 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Main` | src/js/main.js:325 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/js/reminder.js:110 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Rules Assistant Summary` | src/js/rulesAssistantOptions.js:1267 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `与邻居互动` | src/js/slaveListing.js:269 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `与邻居互动` | src/js/slaveListing.js:279 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/js/slaveListing.js:462 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Head Girl Select` | src/js/slaveListing.js:766 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Head Girl Select` | src/js/slaveListing.js:776 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Recruiter Select` | src/js/slaveListing.js:806 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Recruiter Select` | src/js/slaveListing.js:812 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `BG Select` | src/js/slaveListing.js:827 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `BG Select` | src/js/slaveListing.js:834 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Town` | src/js/utilsDOM.js:21 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Backwards Compatibility` | src/js/utilsDOM.js:620 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Backwards Compatibility` | src/js/utilsDOM.js:624 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Backwards Compatibility` | src/js/utilsDOM.js:627 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Town` | src/js/utilsSC.js:30 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `批量奴隶介绍` | src/markets/marketUI.js:142 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Buy Slaves` | src/markets/specificMarkets/customSlaveMarket.js:1063 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Dinner Party Execution` | src/Mods/DinnerParty.js:53 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Main` | src/Mods/SecExp/buildings/transportHub.js:38 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Main` | src/Mods/SecExp/buildings/weaponsManufacturing.js:170 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `editSF` | src/Mods/SpecialForce/FireBase.js:12 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `FirebaseTour` | src/Mods/SpecialForce/FireBase.js:38 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Neighbor Arcology Cheat` | src/neighbor/neighborInteract.js:8 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Neighbor Interact` | src/neighbor/neighborInteract.js:245 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Neighbor Interact` | src/neighbor/neighborInteract.js:251 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Neighbor Interact` | src/neighbor/neighborInteract.js:255 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Neighbor Interact` | src/neighbor/neighborInteract.js:261 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Agent Select` | src/neighbor/neighborInteract.js:312 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Cheat Edit Actor` | src/npc/children/interactions/ciNavigation.js:11 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/npc/children/interactions/ciNavigation.js:36 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/npc/children/interactions/ciNavigation.js:41 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Starting Girls` | src/npc/startingGirls/startingGirlsPassage.js:53 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Starting Girls` | src/npc/startingGirls/startingGirlsPassage.js:204 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Starting Girls` | src/npc/startingGirls/startingGirlsPassage.js:229 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Starting Girls` | src/npc/startingGirls/startingGirlsPassage.js:342 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Starting Girls` | src/npc/startingGirls/startingGirlsPassage.js:371 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Acquisition` | src/npc/startingGirls/startingGirlsPassage.js:378 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Remote Surgery` | src/npc/surgery/organFarm.js:41 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Cheat Edit Actor` | src/player/managePersonalAffairs.js:20 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Doctor Consultation` | src/player/managePersonalAffairs.js:213 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Doctor Consultation` | src/player/managePersonalAffairs.js:216 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Elective Surgery` | src/player/managePersonalAffairs.js:234 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Elective Surgery` | src/player/managePersonalAffairs.js:238 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Personal Appearance` | src/player/managePersonalAffairs.js:256 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Personal Wardrobe` | src/player/managePersonalAffairs.js:264 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Slave Interact` | src/player/managePersonalAffairs.js:2446 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| passage 名（passageLink） | `Coursing Association` | js/003-data/policiesData.js:590 | 同上（第二参数是 passage 名，第一参数才是显示文字） |
| 设置项 key（addOption 第二参数） | `aiPrebuiltWorkflow` | src/art/genAI/uiOptions.js:388 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCustomWorkflow` | src/art/genAI/uiOptions.js:400 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiBaseModel` | src/art/genAI/uiOptions.js:404 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCheckpoint` | src/art/genAI/uiOptions.js:453 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiBaseModel` | src/art/genAI/uiOptions.js:475 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiAnimaTurbo` | src/art/genAI/uiOptions.js:486 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiPonyTurbo` | src/art/genAI/uiOptions.js:496 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiPonyLoraStack` | src/art/genAI/uiOptions.js:498 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiUpscale` | src/art/genAI/uiOptions.js:500 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiFaceDetailer` | src/art/genAI/uiOptions.js:502 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiSamplingMethod` | src/art/genAI/uiOptions.js:527 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiSchedulingMethod` | src/art/genAI/uiOptions.js:545 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCfgScale` | src/art/genAI/uiOptions.js:561 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiShiftValue` | src/art/genAI/uiOptions.js:566 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiTimeoutPerStep` | src/art/genAI/uiOptions.js:572 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiSamplingSteps` | src/art/genAI/uiOptions.js:588 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiSamplingStepsEvent` | src/art/genAI/uiOptions.js:593 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiHeight` | src/art/genAI/uiOptions.js:620 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiWidth` | src/art/genAI/uiOptions.js:623 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiRestoreFaces` | src/art/genAI/uiOptions.js:641 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiFaceDetailer` | src/art/genAI/uiOptions.js:654 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiFaceDetailer` | src/art/genAI/uiOptions.js:667 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiUpscale` | src/art/genAI/uiOptions.js:672 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiUpscaleScale` | src/art/genAI/uiOptions.js:676 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiUpscaler` | src/art/genAI/uiOptions.js:692 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiOpenPose` | src/art/genAI/uiOptions.js:706 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiOpenPoseModel` | src/art/genAI/uiOptions.js:723 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiDynamicCfgEnabled` | src/art/genAI/uiOptions.js:741 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiDynamicCfgMimic` | src/art/genAI/uiOptions.js:745 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiDynamicCfgMinimum` | src/art/genAI/uiOptions.js:750 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiSpectrumEnabled` | src/art/genAI/uiOptions.js:757 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiFaceReplacer` | src/art/genAI/uiOptions.js:761 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiLoraPack` | src/art/genAI/uiOptions.js:1014 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiStyle` | src/art/genAI/uiOptions.js:1051 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCustomStylePos` | src/art/genAI/uiOptions.js:1060 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCustomStyleNeg` | src/art/genAI/uiOptions.js:1062 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCustomArtist` | src/art/genAI/uiOptions.js:1065 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCustomArtistValue` | src/art/genAI/uiOptions.js:1069 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiBannedPromptWords` | src/art/genAI/uiOptions.js:1079 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiBannedNegativePromptWords` | src/art/genAI/uiOptions.js:1082 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiNationality` | src/art/genAI/uiOptions.js:1089 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiGenderHint` | src/art/genAI/uiOptions.js:1093 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiLocationBackgrounds` | src/art/genAI/uiOptions.js:1097 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiUseRAForEvents` | src/art/genAI/uiOptions.js:1101 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiAutoGen` | src/art/genAI/uiOptions.js:1118 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiAutoGenFrequency` | src/art/genAI/uiOptions.js:1126 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiQueueOverlay` | src/art/genAI/uiOptions.js:1131 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiApiUrl` | src/art/genAI/uiOptions.js:1179 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiUserInterface` | src/art/genAI/uiOptions.js:1185 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cash` | src/budget/costsBudget.js:139 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rep` | src/budget/repBudget.js:47 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthName` | src/cheats/cheatEditActor.js:109 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveName` | src/cheats/cheatEditActor.js:110 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthSurname` | src/cheats/cheatEditActor.js:111 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveSurname` | src/cheats/cheatEditActor.js:112 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `title` | src/cheats/cheatEditActor.js:115 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `actualAge` | src/cheats/cheatEditActor.js:121 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `physicalAge` | src/cheats/cheatEditActor.js:122 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `visualAge` | src/cheats/cheatEditActor.js:123 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaryAge` | src/cheats/cheatEditActor.js:124 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ageImplant` | src/cheats/cheatEditActor.js:125 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthWeek` | src/cheats/cheatEditActor.js:128 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `career` | src/cheats/cheatEditActor.js:133 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `active` | src/cheats/cheatEditActor.js:178 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `indenture` | src/cheats/cheatEditActor.js:187 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `indentureRestrictions` | src/cheats/cheatEditActor.js:189 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weekAcquired` | src/cheats/cheatEditActor.js:192 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `canRecruit` | src/cheats/cheatEditActor.js:193 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `career` | src/cheats/cheatEditActor.js:197 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rumor` | src/cheats/cheatEditActor.js:239 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `genes` | src/cheats/cheatEditActor.js:251 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prestige` | src/cheats/cheatEditActor.js:255 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prestigeDesc` | src/cheats/cheatEditActor.js:257 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `penetrative` | src/cheats/cheatEditActor.js:275 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birth` | src/cheats/cheatEditActor.js:277 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weakness` | src/cheats/cheatEditActor.js:279 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origin` | src/cheats/cheatEditActor.js:287 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `desc` | src/cheats/cheatEditActor.js:294 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `label` | src/cheats/cheatEditActor.js:296 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `artSeed` | src/cheats/cheatEditActor.js:300 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bald` | src/cheats/cheatEditActor.js:329 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `condition` | src/cheats/cheatEditActor.js:334 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shortDamage` | src/cheats/cheatEditActor.js:337 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `longDamage` | src/cheats/cheatEditActor.js:338 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `illness` | src/cheats/cheatEditActor.js:339 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tired` | src/cheats/cheatEditActor.js:348 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `premature` | src/cheats/cheatEditActor.js:350 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `addict` | src/cheats/cheatEditActor.js:353 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `chem` | src/cheats/cheatEditActor.js:354 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `physicalImpairment` | src/cheats/cheatEditActor.js:356 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `criticalDamage` | src/cheats/cheatEditActor.js:362 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `majorInjury` | src/cheats/cheatEditActor.js:365 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `minorInjury` | src/cheats/cheatEditActor.js:368 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `digestiveSystem` | src/cheats/cheatEditActor.js:377 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `inbreedingCoeff` | src/cheats/cheatEditActor.js:383 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hormoneBalance` | src/cheats/cheatEditActor.js:384 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `heightImplant` | src/cheats/cheatEditActor.js:441 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weight` | src/cheats/cheatEditActor.js:448 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `muscles` | src/cheats/cheatEditActor.js:451 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `waist` | src/cheats/cheatEditActor.js:453 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PLimb` | src/cheats/cheatEditActor.js:459 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PTail` | src/cheats/cheatEditActor.js:514 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tail` | src/cheats/cheatEditActor.js:521 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailShape` | src/cheats/cheatEditActor.js:529 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailColor` | src/cheats/cheatEditActor.js:559 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PBack` | src/cheats/cheatEditActor.js:563 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendages` | src/cheats/cheatEditActor.js:570 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wingsShape` | src/cheats/cheatEditActor.js:581 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesColor` | src/cheats/cheatEditActor.js:596 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `faceShape` | src/cheats/cheatEditActor.js:612 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `face` | src/cheats/cheatEditActor.js:619 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `faceImplant` | src/cheats/cheatEditActor.js:622 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origColor` | src/cheats/cheatEditActor.js:632 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `horn` | src/cheats/cheatEditActor.js:688 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hornColor` | src/cheats/cheatEditActor.js:698 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earShape` | src/cheats/cheatEditActor.js:702 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earT` | src/cheats/cheatEditActor.js:719 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTColor` | src/cheats/cheatEditActor.js:736 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hears` | src/cheats/cheatEditActor.js:743 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earImplant` | src/cheats/cheatEditActor.js:750 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lips` | src/cheats/cheatEditActor.js:756 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lipsImplant` | src/cheats/cheatEditActor.js:758 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `voice` | src/cheats/cheatEditActor.js:767 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `voiceImplant` | src/cheats/cheatEditActor.js:774 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `electrolarynx` | src/cheats/cheatEditActor.js:782 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `smells` | src/cheats/cheatEditActor.js:800 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tastes` | src/cheats/cheatEditActor.js:803 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `teeth` | src/cheats/cheatEditActor.js:808 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `markings` | src/cheats/cheatEditActor.js:830 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/cheats/cheatEditActor.js:849 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/cheats/cheatEditActor.js:861 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobsImplantType` | src/cheats/cheatEditActor.js:874 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobsImplant` | src/cheats/cheatEditActor.js:885 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `breastMesh` | src/cheats/cheatEditActor.js:900 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobShape` | src/cheats/cheatEditActor.js:905 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lactation` | src/cheats/cheatEditActor.js:919 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lactationAdaptation` | src/cheats/cheatEditActor.js:926 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `induceLactation` | src/cheats/cheatEditActor.js:928 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nipples` | src/cheats/cheatEditActor.js:931 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `areolae` | src/cheats/cheatEditActor.js:947 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `areolaeShape` | src/cheats/cheatEditActor.js:950 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shoulders` | src/cheats/cheatEditActor.js:960 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shouldersImplant` | src/cheats/cheatEditActor.js:964 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `underArmHStyle` | src/cheats/cheatEditActor.js:968 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellyImplant` | src/cheats/cheatEditActor.js:986 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellyPain` | src/cheats/cheatEditActor.js:998 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cervixImplant` | src/cheats/cheatEditActor.js:1006 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cervixImplantTubing` | src/cheats/cheatEditActor.js:1017 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellyFluid` | src/cheats/cheatEditActor.js:1023 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellySag` | src/cheats/cheatEditActor.js:1029 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellySag` | src/cheats/cheatEditActor.js:1031 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `burst` | src/cheats/cheatEditActor.js:1035 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hips` | src/cheats/cheatEditActor.js:1041 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hipsImplant` | src/cheats/cheatEditActor.js:1046 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `butt` | src/cheats/cheatEditActor.js:1050 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buttImplantType` | src/cheats/cheatEditActor.js:1055 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buttImplant` | src/cheats/cheatEditActor.js:1065 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `anus` | src/cheats/cheatEditActor.js:1076 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `analArea` | src/cheats/cheatEditActor.js:1099 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vagina` | src/cheats/cheatEditActor.js:1108 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `newVag` | src/cheats/cheatEditActor.js:1118 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `clit` | src/cheats/cheatEditActor.js:1125 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `foreskin` | src/cheats/cheatEditActor.js:1134 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `labia` | src/cheats/cheatEditActor.js:1144 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vaginaLube` | src/cheats/cheatEditActor.js:1147 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaries` | src/cheats/cheatEditActor.js:1150 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `eggType` | src/cheats/cheatEditActor.js:1154 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `mpreg` | src/cheats/cheatEditActor.js:1161 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyXX` | src/cheats/cheatEditActor.js:1166 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyAgeXX` | src/cheats/cheatEditActor.js:1173 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `preg` | src/cheats/cheatEditActor.js:1177 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `contraceptives` | src/cheats/cheatEditActor.js:1285 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthsTotal` | src/cheats/cheatEditActor.js:1300 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `broodmotherFetuses` | src/cheats/cheatEditActor.js:1302 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregAdaptation` | src/cheats/cheatEditActor.js:1304 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `readyOva` | src/cheats/cheatEditActor.js:1307 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `forcedFertDrugs` | src/cheats/cheatEditActor.js:1311 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wombImplant` | src/cheats/cheatEditActor.js:1318 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaImplant` | src/cheats/cheatEditActor.js:1323 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `breedingMark` | src/cheats/cheatEditActor.js:1335 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `preg` | src/cheats/cheatEditActor.js:1339 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fertKnown` | src/cheats/cheatEditActor.js:1343 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fertPeak` | src/cheats/cheatEditActor.js:1346 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregMood` | src/cheats/cheatEditActor.js:1350 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dick` | src/cheats/cheatEditActor.js:1361 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `foreskin` | src/cheats/cheatEditActor.js:1376 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `balls` | src/cheats/cheatEditActor.js:1384 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyAgeXY` | src/cheats/cheatEditActor.js:1398 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `scrotum` | src/cheats/cheatEditActor.js:1400 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyXY` | src/cheats/cheatEditActor.js:1415 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ballType` | src/cheats/cheatEditActor.js:1418 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vasectomy` | src/cheats/cheatEditActor.js:1423 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ballsImplant` | src/cheats/cheatEditActor.js:1429 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prostate` | src/cheats/cheatEditActor.js:1433 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prostateImplant` | src/cheats/cheatEditActor.js:1443 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubicHStyle` | src/cheats/cheatEditActor.js:1449 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `intelligence` | src/cheats/cheatEditActor.js:1466 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `intelligenceImplant` | src/cheats/cheatEditActor.js:1470 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `devotion` | src/cheats/cheatEditActor.js:1478 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `trust` | src/cheats/cheatEditActor.js:1480 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fetishKnown` | src/cheats/cheatEditActor.js:1485 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fetish` | src/cheats/cheatEditActor.js:1492 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fetishStrength` | src/cheats/cheatEditActor.js:1523 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attrKnown` | src/cheats/cheatEditActor.js:1529 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attrXY` | src/cheats/cheatEditActor.js:1534 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attrXX` | src/cheats/cheatEditActor.js:1536 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `energy` | src/cheats/cheatEditActor.js:1540 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `need` | src/cheats/cheatEditActor.js:1542 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lusty` | src/cheats/cheatEditActor.js:1545 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `behavioralFlaw` | src/cheats/cheatEditActor.js:1552 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `behavioralQuirk` | src/cheats/cheatEditActor.js:1557 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sexualFlaw` | src/cheats/cheatEditActor.js:1562 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sexualFlaw` | src/cheats/cheatEditActor.js:1567 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sexualQuirk` | src/cheats/cheatEditActor.js:1572 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `oral` | src/cheats/cheatEditActor.js:1590 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vaginal` | src/cheats/cheatEditActor.js:1592 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `anal` | src/cheats/cheatEditActor.js:1594 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `penetrative` | src/cheats/cheatEditActor.js:1596 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `whoring` | src/cheats/cheatEditActor.js:1599 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `entertainment` | src/cheats/cheatEditActor.js:1601 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `combat` | src/cheats/cheatEditActor.js:1604 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `headGirl` | src/cheats/cheatEditActor.js:1607 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `recruiter` | src/cheats/cheatEditActor.js:1609 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bodyguard` | src/cheats/cheatEditActor.js:1611 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `madam` | src/cheats/cheatEditActor.js:1613 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `DJ` | src/cheats/cheatEditActor.js:1615 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nurse` | src/cheats/cheatEditActor.js:1617 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `teacher` | src/cheats/cheatEditActor.js:1619 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attendant` | src/cheats/cheatEditActor.js:1621 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `matron` | src/cheats/cheatEditActor.js:1623 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `stewardess` | src/cheats/cheatEditActor.js:1625 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `milkmaid` | src/cheats/cheatEditActor.js:1627 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `farmer` | src/cheats/cheatEditActor.js:1629 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wardeness` | src/cheats/cheatEditActor.js:1631 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `servant` | src/cheats/cheatEditActor.js:1633 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `entertainer` | src/cheats/cheatEditActor.js:1635 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `whore` | src/cheats/cheatEditActor.js:1637 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `trading` | src/cheats/cheatEditActor.js:1641 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `warfare` | src/cheats/cheatEditActor.js:1643 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaving` | src/cheats/cheatEditActor.js:1645 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `engineering` | src/cheats/cheatEditActor.js:1647 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `medicine` | src/cheats/cheatEditActor.js:1649 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hacking` | src/cheats/cheatEditActor.js:1651 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fighting` | src/cheats/cheatEditActor.js:1653 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cumTap` | src/cheats/cheatEditActor.js:1655 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `oral` | src/cheats/cheatEditActor.js:1670 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vaginal` | src/cheats/cheatEditActor.js:1672 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `anal` | src/cheats/cheatEditActor.js:1674 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `mammary` | src/cheats/cheatEditActor.js:1676 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `penetrative` | src/cheats/cheatEditActor.js:1678 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `publicUse` | src/cheats/cheatEditActor.js:1681 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bestiality` | src/cheats/cheatEditActor.js:1687 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `milk` | src/cheats/cheatEditActor.js:1692 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cum` | src/cheats/cheatEditActor.js:1694 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pitWins` | src/cheats/cheatEditActor.js:1698 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pitLosses` | src/cheats/cheatEditActor.js:1700 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pitKills` | src/cheats/cheatEditActor.js:1702 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `births` | src/cheats/cheatEditActor.js:1706 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthsTotal` | src/cheats/cheatEditActor.js:1710 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `laborCount` | src/cheats/cheatEditActor.js:1712 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `miscarriages` | src/cheats/cheatEditActor.js:1714 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `abortions` | src/cheats/cheatEditActor.js:1718 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthElite` | src/cheats/cheatEditActor.js:1722 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthMaster` | src/cheats/cheatEditActor.js:1724 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthDegenerate` | src/cheats/cheatEditActor.js:1726 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthClient` | src/cheats/cheatEditActor.js:1728 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthArcOwner` | src/cheats/cheatEditActor.js:1730 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthCitizen` | src/cheats/cheatEditActor.js:1732 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthFutaSis` | src/cheats/cheatEditActor.js:1734 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthSelf` | src/cheats/cheatEditActor.js:1736 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthLab` | src/cheats/cheatEditActor.js:1738 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthRape` | src/cheats/cheatEditActor.js:1740 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthOther` | src/cheats/cheatEditActor.js:1742 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slavesFathered` | src/cheats/cheatEditActor.js:1745 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PCChildrenFathered` | src/cheats/cheatEditActor.js:1748 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slavesKnockedUp` | src/cheats/cheatEditActor.js:1751 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PCKnockedUp` | src/cheats/cheatEditActor.js:1754 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `timesBred` | src/cheats/cheatEditActor.js:1759 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PCChildrenBeared` | src/cheats/cheatEditActor.js:1762 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `reHymen` | src/cheats/cheatEditActor.js:1766 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `storedCum` | src/cheats/cheatEditActor.js:1770 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `raped` | src/cheats/cheatEditActor.js:1772 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `moves` | src/cheats/cheatEditActor.js:1774 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `quick` | src/cheats/cheatEditActor.js:1776 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `crazy` | src/cheats/cheatEditActor.js:1778 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `virgin` | src/cheats/cheatEditActor.js:1780 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `futa` | src/cheats/cheatEditActor.js:1782 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `preggo` | src/cheats/cheatEditActor.js:1784 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `events` | src/cheats/cheatEditActor.js:1788 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `albinism` | src/cheats/cheatEditActor.js:1802 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `gigantism` | src/cheats/cheatEditActor.js:1809 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dwarfism` | src/cheats/cheatEditActor.js:1815 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `neoteny` | src/cheats/cheatEditActor.js:1822 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `progeria` | src/cheats/cheatEditActor.js:1829 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `heterochromia` | src/cheats/cheatEditActor.js:1837 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `androgyny` | src/cheats/cheatEditActor.js:1842 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pFace` | src/cheats/cheatEditActor.js:1848 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `uFace` | src/cheats/cheatEditActor.js:1854 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `potent` | src/cheats/cheatEditActor.js:1860 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fertility` | src/cheats/cheatEditActor.js:1866 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hyperFertility` | src/cheats/cheatEditActor.js:1872 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `superfetation` | src/cheats/cheatEditActor.js:1878 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `polyhydramnios` | src/cheats/cheatEditActor.js:1885 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `uterineHypersensitivity` | src/cheats/cheatEditActor.js:1892 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `macromastia` | src/cheats/cheatEditActor.js:1898 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `gigantomastia` | src/cheats/cheatEditActor.js:1905 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `galactorrhea` | src/cheats/cheatEditActor.js:1912 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wellHung` | src/cheats/cheatEditActor.js:1919 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rearLipedema` | src/cheats/cheatEditActor.js:1925 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wGain` | src/cheats/cheatEditActor.js:1931 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wLoss` | src/cheats/cheatEditActor.js:1937 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `mGain` | src/cheats/cheatEditActor.js:1943 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `mLoss` | src/cheats/cheatEditActor.js:1949 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `twinning` | src/cheats/cheatEditActor.js:1955 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `girlsOnly` | src/cheats/cheatEditActor.js:1961 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `NCS` | src/cheats/cheatEditActor.js:1971 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rapidCellGrowth` | src/cheats/cheatEditActor.js:1974 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `immortality` | src/cheats/cheatEditActor.js:1977 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `flavoring` | src/cheats/cheatEditActor.js:1980 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aggressiveSperm` | src/cheats/cheatEditActor.js:1984 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `livestock` | src/cheats/cheatEditActor.js:1987 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `progenitor` | src/cheats/cheatEditActor.js:1990 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `milkFlavor` | src/cheats/cheatEditActor.js:1995 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fuckdoll` | src/cheats/cheatEditActor.js:2031 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `heels` | src/cheats/cheatEditActor.js:2045 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `a` | src/cheats/cheatEditActor.js:2397 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `name` | src/cheats/cheatEditArcology.js:51 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `direction` | src/cheats/cheatEditArcology.js:52 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `government` | src/cheats/cheatEditArcology.js:57 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `leaderID` | src/cheats/cheatEditArcology.js:61 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `honeymoon` | src/cheats/cheatEditArcology.js:65 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prosperity` | src/cheats/cheatEditArcology.js:66 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ownership` | src/cheats/cheatEditArcology.js:67 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `minority` | src/cheats/cheatEditArcology.js:68 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PCminority` | src/cheats/cheatEditArcology.js:69 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `demandFactor` | src/cheats/cheatEditArcology.js:70 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `embargo` | src/cheats/cheatEditArcology.js:71 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `embargoTarget` | src/cheats/cheatEditArcology.js:72 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `influenceTarget` | src/cheats/cheatEditArcology.js:78 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `influenceBonus` | src/cheats/cheatEditArcology.js:84 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `CyberEconomic` | src/cheats/cheatEditArcology.js:85 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `CyberEconomicTarget` | src/cheats/cheatEditArcology.js:86 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `CyberReputation` | src/cheats/cheatEditArcology.js:92 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `CyberReputationTarget` | src/cheats/cheatEditArcology.js:93 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rival` | src/cheats/cheatEditArcology.js:104 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `childhoodFertilityInducedNCSResearch` | src/cheats/cheatEditArcology.js:109 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fuckdoll` | src/cheats/cheatEditSlave.js:118 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `notifyCorp` | src/Corporation/manageCorporation.js:38 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `notifyCorp` | src/Corporation/manageCorporation.js:48 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vanillaShareSplit` | src/Corporation/manageCorporation.js:138 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `send` | src/Corporation/manageCorporation.js:333 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buy` | src/Corporation/manageCorporation.js:346 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `debugView` | src/events/intro/customizeSlaveTrade.js:401 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `language` | src/events/intro/introSummary.js:324 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Toggle` | src/events/intro/introSummary.js:340 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `secExpEnabled` | src/events/intro/introSummary.js:344 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeCats` | src/events/intro/introSummary.js:349 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/events/intro/introSummary.js:354 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `contraceptivesBan` | src/events/intro/introSummary.js:360 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `realRoyalties` | src/events/intro/introSummary.js:374 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `surnameOrder` | src/events/intro/introSummary.js:380 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `inbreeding` | src/events/intro/introSummary.js:387 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeAge` | src/events/intro/introSummary.js:395 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pedoMode` | src/events/intro/introSummary.js:398 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lolifier` | src/events/intro/introSummary.js:401 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `minimumSlaveAge` | src/events/intro/introSummary.js:405 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `retirementAge` | src/events/intro/introSummary.js:411 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `idealAge` | src/events/intro/introSummary.js:415 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fertilityAge` | src/events/intro/introSummary.js:419 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `potencyAge` | src/events/intro/introSummary.js:422 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `AgePenalty` | src/events/intro/introSummary.js:424 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `loliGrow` | src/events/intro/introSummary.js:427 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `baseDifficulty` | src/events/intro/introSummary.js:989 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `economy` | src/events/intro/introSummary.js:997 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `econRate` | src/events/intro/introSummary.js:1010 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `internationalTrade` | src/events/intro/introSummary.js:1041 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `internationalVariety` | src/events/intro/introSummary.js:1046 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `plot` | src/events/intro/introSummary.js:1061 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nationality` | src/events/intro/pcAppearance.js:8 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origRace` | src/events/intro/pcAppearance.js:16 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `genes` | src/events/intro/pcAppearance.js:20 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `skin` | src/events/intro/pcAppearance.js:62 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origSkin` | src/events/intro/pcAppearance.js:66 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origHColor` | src/events/intro/pcAppearance.js:71 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hColor` | src/events/intro/pcAppearance.js:74 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origColor` | src/events/intro/pcAppearance.js:78 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vision` | src/events/intro/pcAppearance.js:81 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `faceShape` | src/events/intro/pcAppearance.js:87 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `markings` | src/events/intro/pcAppearance.js:97 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `albinism` | src/events/intro/pcAppearance.js:101 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lips` | src/events/intro/pcAppearance.js:110 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weight` | src/events/intro/pcAppearance.js:117 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shoulders` | src/events/intro/pcAppearance.js:125 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/events/intro/pcAppearance.js:142 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/events/intro/pcAppearance.js:144 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobsImplant` | src/events/intro/pcAppearance.js:167 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobsImplantType` | src/events/intro/pcAppearance.js:174 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nipples` | src/events/intro/pcAppearance.js:183 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/events/intro/pcAppearance.js:195 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/events/intro/pcAppearance.js:197 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/events/intro/pcAppearance.js:199 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hips` | src/events/intro/pcAppearance.js:218 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `butt` | src/events/intro/pcAppearance.js:231 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buttImplant` | src/events/intro/pcAppearance.js:247 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buttImplantType` | src/events/intro/pcAppearance.js:254 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dick` | src/events/intro/pcAppearance.js:262 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `foreskin` | src/events/intro/pcAppearance.js:274 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `balls` | src/events/intro/pcAppearance.js:284 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `scrotum` | src/events/intro/pcAppearance.js:297 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyXY` | src/events/intro/pcAppearance.js:306 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyAgeXY` | src/events/intro/pcAppearance.js:310 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `clit` | src/events/intro/pcAppearance.js:316 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `foreskin` | src/events/intro/pcAppearance.js:322 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vagina` | src/events/intro/pcAppearance.js:331 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyXX` | src/events/intro/pcAppearance.js:334 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `anus` | src/events/intro/pcAppearance.js:350 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `preferredHole` | src/events/intro/pcAppearance.js:354 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `refreshmentType` | src/events/intro/pcAppearance.js:526 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `refreshment` | src/events/intro/pcAppearance.js:540 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveName` | src/events/intro/pcAppearance.js:556 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthName` | src/events/intro/pcAppearance.js:559 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveSurname` | src/events/intro/pcAppearance.js:563 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveSurname` | src/events/intro/pcAppearance.js:567 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthSurname` | src/events/intro/pcAppearance.js:571 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `title` | src/events/intro/pcAppearance.js:586 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `actualAge` | src/events/intro/pcAppearance.js:595 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `physicalAge` | src/events/intro/pcAppearance.js:596 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `visualAge` | src/events/intro/pcAppearance.js:597 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaryAge` | src/events/intro/pcAppearance.js:598 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ageImplant` | src/events/intro/pcAppearance.js:599 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `actualAge` | src/events/intro/pcAppearance.js:601 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `playerAging` | src/events/intro/pcAppearance.js:640 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `customTitle` | src/events/intro/pcAppearance.js:647 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `customTitleLisp` | src/events/intro/pcAppearance.js:653 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vaginaPenis` | src/events/intro/pcAppearance.js:673 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `career` | src/events/intro/pcAppearance.js:737 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rumor` | src/events/intro/pcAppearance.js:817 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vagina` | src/events/intro/pcAppearance.js:950 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `newVag` | src/events/intro/pcAppearance.js:951 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dick` | src/events/intro/pcAppearance.js:952 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `balls` | src/events/intro/pcAppearance.js:953 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ballsImplant` | src/events/intro/pcAppearance.js:960 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `preg` | src/events/intro/pcAppearance.js:964 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `contraceptives` | src/events/intro/pcAppearance.js:970 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregMood` | src/events/intro/pcAppearance.js:989 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregType` | src/events/intro/pcAppearance.js:1002 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregSource` | src/events/intro/pcAppearance.js:1003 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/events/intro/pcBodyIntro.js:42 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `open` | src/events/nonRandom/pregnancyNotice.js:218 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregNoticeDefault` | src/events/nonRandom/pregnancyNotice.js:228 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregNoticeBypass` | src/events/nonRandom/pregnancyNotice.js:236 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `choice` | src/events/nonRandom/pregnancyNotice.js:374 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/events/nonRandom/pregnancyNotice.js:541 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fate` | src/events/nonRandom/pregnancyNotice.js:709 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/events/nonRandom/pregnancyNotice.js:819 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `breedingMark` | src/facilities/bodyModification/bodyModification.js:516 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `modelDevotion` | src/facilities/dressingRoom/dressingRoom.js:50 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `modelTrust` | src/facilities/dressingRoom/dressingRoom.js:52 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `active` | src/facilities/pit/pit.js:239 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `audience` | src/facilities/pit/pit.js:243 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lethal` | src/facilities/pit/pit.js:255 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `virginities` | src/facilities/pit/pit.js:258 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTColor` | src/facilities/salon/salonPassage.js:173 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTEffectColor` | src/facilities/salon/salonPassage.js:179 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTEffect` | src/facilities/salon/salonPassage.js:185 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/facilities/salon/salonPassage.js:207 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `makeup` | src/facilities/salon/salonPassage.js:249 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `makeup` | src/facilities/salon/salonPassage.js:253 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nails` | src/facilities/salon/salonPassage.js:275 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nails` | src/facilities/salon/salonPassage.js:279 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origHColor` | src/facilities/salon/salonPassage.js:320 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hColor` | src/facilities/salon/salonPassage.js:344 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hEffectColor` | src/facilities/salon/salonPassage.js:353 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hEffect` | src/facilities/salon/salonPassage.js:359 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailColor` | src/facilities/salon/salonPassage.js:695 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailEffectColor` | src/facilities/salon/salonPassage.js:701 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailEffect` | src/facilities/salon/salonPassage.js:707 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesColor` | src/facilities/salon/salonPassage.js:740 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesEffectColor` | src/facilities/salon/salonPassage.js:746 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesEffect` | src/facilities/salon/salonPassage.js:752 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `milkFlavor` | src/facilities/surgery/surgeryPassageExotic.js:282 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `surnameOrder` | src/gui/options/descriptionOptions.js:11 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeRace` | src/gui/options/descriptionOptions.js:16 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeNationality` | src/gui/options/descriptionOptions.js:21 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showImplantEffects` | src/gui/options/descriptionOptions.js:27 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showClothing` | src/gui/options/descriptionOptions.js:30 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showAgeDetail` | src/gui/options/descriptionOptions.js:33 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showHeightCMs` | src/gui/options/descriptionOptions.js:36 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showBodyMods` | src/gui/options/descriptionOptions.js:39 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showSexualHistory` | src/gui/options/descriptionOptions.js:42 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showScores` | src/gui/options/descriptionOptions.js:45 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showBoobCCs` | src/gui/options/descriptionOptions.js:48 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showInches` | src/gui/options/descriptionOptions.js:51 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showPotentialSizes` | src/gui/options/descriptionOptions.js:54 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showDickCMs` | src/gui/options/descriptionOptions.js:59 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showNumbers` | src/gui/options/descriptionOptions.js:63 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `autosave` | src/gui/options/options.js:38 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Toggle` | src/gui/options/options.js:132 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `secExpEnabled` | src/gui/options/options.js:136 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeCats` | src/gui/options/options.js:142 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/gui/options/options.js:149 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showStats` | src/gui/options/options.js:160 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `difficulty` | src/gui/options/options.js:164 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `unitDescriptions` | src/gui/options/options.js:167 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/gui/options/options.js:171 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/gui/options/options.js:174 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `frequency` | src/gui/options/options.js:178 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `speed` | src/gui/options/options.js:183 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `allowSlavePrestige` | src/gui/options/options.js:188 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `force` | src/gui/options/options.js:193 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `force` | src/gui/options/options.js:197 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/gui/options/options.js:203 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `mult` | src/gui/options/options.js:209 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `force` | src/gui/options/options.js:212 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `gameOver` | src/gui/options/options.js:217 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `gameOver` | src/gui/options/options.js:222 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `disableOverhead` | src/gui/options/options.js:454 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `NPCSlaves` | src/gui/options/options.js:457 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `AProsperityCap` | src/gui/options/options.js:458 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shelterAbuse` | src/gui/options/options.js:459 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `studentsBought` | src/gui/options/options.js:478 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `schoolUpgrade` | src/gui/options/options.js:479 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `schoolPresent` | src/gui/options/options.js:485 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `schoolProsperity` | src/gui/options/options.js:488 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `schoolAnnexed` | src/gui/options/options.js:489 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `debugMode` | src/gui/options/options.js:512 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `debugModeCustomFunction` | src/gui/options/options.js:517 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `debugModeEventSelection` | src/gui/options/options.js:519 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `reportVerificationChanges` | src/gui/options/options.js:523 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `profiler` | src/gui/options/options.js:536 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cheatMode` | src/gui/options/options.js:546 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cheatModeM` | src/gui/options/options.js:553 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeAge` | src/gui/options/options.js:556 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `cheatClothes` | src/gui/options/options.js:559 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `farmyard` | src/gui/options/options.js:756 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/gui/options/options.js:761 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nursery` | src/gui/options/options.js:767 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveBotGeneration` | src/gui/options/options.js:772 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiChat` | src/gui/options/options.js:776 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiChatUrl` | src/gui/options/options.js:781 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiChatTemp` | src/gui/options/options.js:782 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiChatMinP` | src/gui/options/options.js:783 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `clitoralPenetration` | src/gui/options/options.js:785 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `animalOvaries` | src/gui/options/options.js:790 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dinnerParty` | src/gui/options/options.js:796 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `reportMissingClothing` | src/gui/options/options.js:802 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `raGrowthExpr` | src/gui/options/options.js:806 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tempEventToggle` | src/gui/options/options.js:810 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `interactions` | src/gui/options/options.js:813 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sexOverhaul` | src/gui/options/options.js:817 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveHistory` | src/gui/options/options.js:821 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `raSortOutput` | src/gui/options/options.js:825 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `menstruation` | src/gui/options/options.js:829 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `menstruationKnown` | src/gui/options/options.js:835 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregnancyKnown` | src/gui/options/options.js:838 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `level` | src/gui/options/options.js:843 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `otherTrack` | src/gui/options/options.js:851 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `RIEPerWeek` | src/gui/options/options.js:854 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showEWD` | src/gui/options/options.js:906 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showEWM` | src/gui/options/options.js:909 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `verboseDescriptions` | src/gui/options/options.js:912 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `compressSocialEffects` | src/gui/options/options.js:915 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useAccordion` | src/gui/options/options.js:918 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `favSeparateReport` | src/gui/options/options.js:921 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useTabs` | src/gui/options/options.js:925 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showEconomicDetails` | src/gui/options/options.js:928 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showNeighborDetails` | src/gui/options/options.js:931 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `formatNumbers` | src/gui/options/options.js:934 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `positionMainLinks` | src/gui/options/options.js:944 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `newModelUI` | src/gui/options/options.js:947 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `verticalizeArcologyLinks` | src/gui/options/options.js:950 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeArcology` | src/gui/options/options.js:953 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeDesk` | src/gui/options/options.js:956 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeFCNN` | src/gui/options/options.js:959 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showTipsFromEncy` | src/gui/options/options.js:962 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tooltipsEnabled` | src/gui/options/options.js:965 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `remindersFromTextSelection` | src/gui/options/options.js:970 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useSlaveSummaryTabs` | src/gui/options/options.js:973 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useSlaveListInPageJSNavigation` | src/gui/options/options.js:976 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useSlaveSummaryOverviewTab` | src/gui/options/options.js:979 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useSlaveArcologyTab` | src/gui/options/options.js:982 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fucktoyInteractionsPosition` | src/gui/options/options.js:985 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveInteractLongForm` | src/gui/options/options.js:988 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveInteractHideLabels` | src/gui/options/options.js:991 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `endweekSaveWarning` | src/gui/options/options.js:994 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `purchaseStyle` | src/gui/options/options.js:997 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `raDefaultMode` | src/gui/options/options.js:1000 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `raConfirmDelete` | src/gui/options/options.js:1003 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `addButtonsToSlaveLinks` | src/gui/options/options.js:1007 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `enabled` | src/gui/options/options.js:1013 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `accordionCollapsed` | src/gui/options/options.js:1018 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `renderFetus` | src/gui/options/options.js:1020 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nextLockout` | src/gui/options/options.js:1023 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Style` | src/gui/options/options.js:1039 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Cash` | src/gui/options/options.js:1042 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Upkeep` | src/gui/options/options.js:1045 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `SexSlaveCount` | src/gui/options/options.js:1048 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `roomPop` | src/gui/options/options.js:1051 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `GSP` | src/gui/options/options.js:1054 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Rep` | src/gui/options/options.js:1057 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `confirmWeekEnd` | src/gui/options/options.js:1060 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Authority` | src/gui/options/options.js:1065 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Security` | src/gui/options/options.js:1068 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `Crime` | src/gui/options/options.js:1071 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `notifyFS` | src/gui/options/options.js:1081 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `notifyIncubator` | src/gui/options/options.js:1084 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `notifyCorp` | src/gui/options/options.js:1087 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `baseDifficulty` | src/gui/options/options.js:1124 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `RIEPerWeek` | src/gui/options/options.js:1129 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeIllness` | src/gui/options/options.js:1133 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeExtreme` | src/gui/options/options.js:1137 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeStretching` | src/gui/options/options.js:1141 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeBestiality` | src/gui/options/options.js:1145 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seePee` | src/gui/options/options.js:1148 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeIncest` | src/gui/options/options.js:1151 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeDicks` | src/gui/options/options.js:1154 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `makeDicks` | src/gui/options/options.js:1168 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeCircumcision` | src/gui/options/options.js:1173 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seePreg` | src/gui/options/options.js:1178 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeDicksAffectsPregnancy` | src/gui/options/options.js:1183 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `adamPrinciple` | src/gui/options/options.js:1188 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeHyperPreg` | src/gui/options/options.js:1193 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dangerousPregnancy` | src/gui/options/options.js:1197 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `menstruation` | src/gui/options/options.js:1211 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `menstruationKnown` | src/gui/options/options.js:1217 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregnancyKnown` | src/gui/options/options.js:1221 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeRandomHair` | src/gui/options/options.js:1227 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `disableLisping` | src/gui/options/options.js:1239 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `disableLongDamage` | src/gui/options/options.js:1242 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `diversePronouns` | src/gui/options/options.js:1245 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `allowMaleSlaveNames` | src/gui/options/options.js:1249 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showMissingSlaves` | src/gui/options/options.js:1253 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `racialAttractivenessBonus` | src/gui/options/options.js:1256 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weightAffectsAssets` | src/gui/options/options.js:1270 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `oversizedBoobShrinkage` | src/gui/options/options.js:1274 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `curativeSideEffects` | src/gui/options/options.js:1282 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `maxErectionSizeOption` | src/gui/options/options.js:1286 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showAssignToScenes` | src/gui/options/options.js:1300 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `postSexCleanUp` | src/gui/options/options.js:1303 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showAppraisal` | src/gui/options/options.js:1306 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showVignettes` | src/gui/options/options.js:1309 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `newDescriptions` | src/gui/options/options.js:1312 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `allowFamilyTitles` | src/gui/options/options.js:1315 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `limitFamilies` | src/gui/options/options.js:1318 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showDistantRelatives` | src/gui/options/options.js:1322 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `familyTreeStyle` | src/gui/options/options.js:1325 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeImages` | src/gui/options/options.js:1398 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeCustomImagesOnly` | src/gui/options/options.js:1402 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `imageChoice` | src/gui/options/options.js:1408 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeFaces` | src/gui/options/options.js:1427 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeVectorArtHighlights` | src/gui/options/options.js:1430 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeHeight` | src/gui/options/options.js:1433 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showClothingErection` | src/gui/options/options.js:1436 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeMainFetishes` | src/gui/options/options.js:1443 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showClothingErection` | src/gui/options/options.js:1447 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setSuperSampling` | src/gui/options/options.js:1462 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setTextureResolution` | src/gui/options/options.js:1468 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setFaceCulling` | src/gui/options/options.js:1474 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setPanSpeed` | src/gui/options/options.js:1477 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setRotationSpeed` | src/gui/options/options.js:1479 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setZoomSpeed` | src/gui/options/options.js:1481 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setAutoFrame` | src/gui/options/options.js:1484 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setDefaultView` | src/gui/options/options.js:1487 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setImageSize` | src/gui/options/options.js:1490 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `set3QView` | src/gui/options/options.js:1492 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setSSAO` | src/gui/options/options.js:1495 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setSSS` | src/gui/options/options.js:1497 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setShadowMapping` | src/gui/options/options.js:1499 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeAnimation` | src/gui/options/options.js:1501 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `animFPS` | src/gui/options/options.js:1504 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setFaceBlending` | src/gui/options/options.js:1506 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `faceBlendCount` | src/gui/options/options.js:1510 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setBeautyModifer` | src/gui/options/options.js:1515 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `beautyModifierImpact` | src/gui/options/options.js:1519 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `setMinorFacial` | src/gui/options/options.js:1524 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `minorFacialMaxStrength` | src/gui/options/options.js:1528 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `aiCustomImagePrompts` | src/gui/options/options.js:1539 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeAvatar` | src/gui/options/options.js:1546 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeSummaryImages` | src/gui/options/options.js:1549 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeReportImages` | src/gui/options/options.js:1552 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `seeReportPCImage` | src/gui/options/options.js:1555 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rulesAssistantMain` | src/gui/options/summaryOptions.js:15 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `abbreviateSidebar` | src/gui/options/summaryOptions.js:18 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sortSlavesMain` | src/gui/options/summaryOptions.js:21 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sortSlavesOrder` | src/gui/options/summaryOptions.js:25 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sortSlavesBy` | src/gui/options/summaryOptions.js:28 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slavePanelStyle` | src/gui/options/summaryOptions.js:40 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `summaryStats` | src/gui/options/summaryOptions.js:49 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `displayAssignments` | src/gui/options/summaryOptions.js:52 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `showMissingSlavesSD` | src/gui/options/summaryOptions.js:56 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pronoun` | src/interaction/siCustom.js:566 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `universalRulesConsent` | src/interaction/universalRules.js:26 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `modRequestsAllowed` | src/interaction/universalRules.js:30 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `expansionRequestsAllowed` | src/interaction/universalRules.js:34 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `universalRulesFacilityWork` | src/interaction/universalRules.js:39 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `universalRulesAssignsSelfFacility` | src/interaction/universalRules.js:43 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `farmyardSlavesAssignThemselves` | src/interaction/universalRules.js:47 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `universalRulesImmobileSlavesMaintainMuscles` | src/interaction/universalRules.js:53 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `surnamesForbidden` | src/interaction/universalRules.js:85 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `surnameScheme` | src/interaction/universalRules.js:96 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `surnameArcology` | src/interaction/universalRules.js:130 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `surnamePCOverride` | src/interaction/universalRules.js:133 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nicknamesAllowed` | src/interaction/universalRules.js:138 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `useFSNames` | src/interaction/universalRules.js:143 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `FSNamePref` | src/interaction/universalRules.js:148 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `customLanguage` | src/interaction/policies/changeLanguage.js:49 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `underperformersCount` | src/js/fsConformance.js:92 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `underperformersCount` | src/js/underperformingSlaves.js:84 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/js/wombT+T.js:132 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/js/wombT+T.js:312 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/js/wombT+T.js:390 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `choice` | src/js/wombT+T.js:415 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `unitDescriptions` | src/Mods/SecExp/buildings/secBarracks.js:211 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `commander` | src/Mods/SecExp/events/conflictOptions.js:182 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `unitDescriptions` | src/Mods/SecExp/events/conflictOptions.js:436 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `relationship` | src/npc/startingGirls/editFamily.js:77 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `rivalry` | src/npc/startingGirls/editFamily.js:155 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `condition` | src/npc/startingGirls/startingGirls.js:775 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shortDamage` | src/npc/startingGirls/startingGirls.js:779 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `longDamage` | src/npc/startingGirls/startingGirls.js:780 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `illness` | src/npc/startingGirls/startingGirls.js:781 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tired` | src/npc/startingGirls/startingGirls.js:790 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `addict` | src/npc/startingGirls/startingGirls.js:792 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `chem` | src/npc/startingGirls/startingGirls.js:793 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hormoneBalance` | src/npc/startingGirls/startingGirls.js:794 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `heightImplant` | src/npc/startingGirls/startingGirls.js:851 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weight` | src/npc/startingGirls/startingGirls.js:859 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `muscles` | src/npc/startingGirls/startingGirls.js:862 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `waist` | src/npc/startingGirls/startingGirls.js:865 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PLimb` | src/npc/startingGirls/startingGirls.js:870 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PTail` | src/npc/startingGirls/startingGirls.js:929 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tail` | src/npc/startingGirls/startingGirls.js:936 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailShape` | src/npc/startingGirls/startingGirls.js:945 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailColor` | src/npc/startingGirls/startingGirls.js:975 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `PBack` | src/npc/startingGirls/startingGirls.js:983 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendages` | src/npc/startingGirls/startingGirls.js:990 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `wingsShape` | src/npc/startingGirls/startingGirls.js:1001 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesColor` | src/npc/startingGirls/startingGirls.js:1016 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `faceShape` | src/npc/startingGirls/startingGirls.js:1037 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `face` | src/npc/startingGirls/startingGirls.js:1044 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `faceImplant` | src/npc/startingGirls/startingGirls.js:1048 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origColor` | src/npc/startingGirls/startingGirls.js:1058 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earShape` | src/npc/startingGirls/startingGirls.js:1112 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earT` | src/npc/startingGirls/startingGirls.js:1129 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTColor` | src/npc/startingGirls/startingGirls.js:1146 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hears` | src/npc/startingGirls/startingGirls.js:1152 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earImplant` | src/npc/startingGirls/startingGirls.js:1160 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/npc/startingGirls/startingGirls.js:1179 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lips` | src/npc/startingGirls/startingGirls.js:1189 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lipsImplant` | src/npc/startingGirls/startingGirls.js:1193 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `voice` | src/npc/startingGirls/startingGirls.js:1202 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `smells` | src/npc/startingGirls/startingGirls.js:1206 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tastes` | src/npc/startingGirls/startingGirls.js:1209 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `teeth` | src/npc/startingGirls/startingGirls.js:1223 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/npc/startingGirls/startingGirls.js:1248 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobs` | src/npc/startingGirls/startingGirls.js:1260 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobsImplantType` | src/npc/startingGirls/startingGirls.js:1272 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobsImplant` | src/npc/startingGirls/startingGirls.js:1283 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `boobShape` | src/npc/startingGirls/startingGirls.js:1299 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lactation` | src/npc/startingGirls/startingGirls.js:1312 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `lactationAdaptation` | src/npc/startingGirls/startingGirls.js:1317 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nipples` | src/npc/startingGirls/startingGirls.js:1319 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `areolae` | src/npc/startingGirls/startingGirls.js:1336 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shoulders` | src/npc/startingGirls/startingGirls.js:1339 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `shouldersImplant` | src/npc/startingGirls/startingGirls.js:1341 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellyImplant` | src/npc/startingGirls/startingGirls.js:1361 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellyFluid` | src/npc/startingGirls/startingGirls.js:1373 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `bellySag` | src/npc/startingGirls/startingGirls.js:1380 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `burst` | src/npc/startingGirls/startingGirls.js:1382 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hips` | src/npc/startingGirls/startingGirls.js:1387 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hipsImplant` | src/npc/startingGirls/startingGirls.js:1392 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `butt` | src/npc/startingGirls/startingGirls.js:1395 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buttImplantType` | src/npc/startingGirls/startingGirls.js:1402 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `buttImplant` | src/npc/startingGirls/startingGirls.js:1412 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `anus` | src/npc/startingGirls/startingGirls.js:1422 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `analArea` | src/npc/startingGirls/startingGirls.js:1445 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vagina` | src/npc/startingGirls/startingGirls.js:1453 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `clit` | src/npc/startingGirls/startingGirls.js:1499 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `foreskin` | src/npc/startingGirls/startingGirls.js:1510 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `labia` | src/npc/startingGirls/startingGirls.js:1523 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vaginaLube` | src/npc/startingGirls/startingGirls.js:1526 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaries` | src/npc/startingGirls/startingGirls.js:1530 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `mpreg` | src/npc/startingGirls/startingGirls.js:1537 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyXX` | src/npc/startingGirls/startingGirls.js:1544 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyAgeXX` | src/npc/startingGirls/startingGirls.js:1552 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `preg` | src/npc/startingGirls/startingGirls.js:1555 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `contraceptives` | src/npc/startingGirls/startingGirls.js:1643 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthsTotal` | src/npc/startingGirls/startingGirls.js:1658 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregType` | src/npc/startingGirls/startingGirls.js:1660 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pregAdaptation` | src/npc/startingGirls/startingGirls.js:1661 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaImplant` | src/npc/startingGirls/startingGirls.js:1666 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `dick` | src/npc/startingGirls/startingGirls.js:1679 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `foreskin` | src/npc/startingGirls/startingGirls.js:1702 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `balls` | src/npc/startingGirls/startingGirls.js:1714 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyAgeXY` | src/npc/startingGirls/startingGirls.js:1730 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `scrotum` | src/npc/startingGirls/startingGirls.js:1733 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pubertyXY` | src/npc/startingGirls/startingGirls.js:1745 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ballType` | src/npc/startingGirls/startingGirls.js:1748 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vasectomy` | src/npc/startingGirls/startingGirls.js:1751 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prostate` | src/npc/startingGirls/startingGirls.js:1757 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthName` | src/npc/startingGirls/startingGirls.js:1826 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveName` | src/npc/startingGirls/startingGirls.js:1827 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthSurname` | src/npc/startingGirls/startingGirls.js:1828 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `slaveSurname` | src/npc/startingGirls/startingGirls.js:1829 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `career` | src/npc/startingGirls/startingGirls.js:1831 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `active` | src/npc/startingGirls/startingGirls.js:1880 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `indenture` | src/npc/startingGirls/startingGirls.js:1890 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `indentureRestrictions` | src/npc/startingGirls/startingGirls.js:1892 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `actualAge` | src/npc/startingGirls/startingGirls.js:1896 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `physicalAge` | src/npc/startingGirls/startingGirls.js:1901 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `visualAge` | src/npc/startingGirls/startingGirls.js:1902 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ovaryAge` | src/npc/startingGirls/startingGirls.js:1903 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `ageImplant` | src/npc/startingGirls/startingGirls.js:1904 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `birthWeek` | src/npc/startingGirls/startingGirls.js:1909 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `genes` | src/npc/startingGirls/startingGirls.js:1911 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prestige` | src/npc/startingGirls/startingGirls.js:1947 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origin` | src/npc/startingGirls/startingGirls.js:1989 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `weekAcquired` | src/npc/startingGirls/startingGirls.js:1998 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origin` | src/npc/startingGirls/startingGirls.js:2001 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `prestigeDesc` | src/npc/startingGirls/startingGirls.js:2007 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `desc` | src/npc/startingGirls/startingGirls.js:2011 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `label` | src/npc/startingGirls/startingGirls.js:2013 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `artSeed` | src/npc/startingGirls/startingGirls.js:2015 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `intelligence` | src/npc/startingGirls/startingGirls.js:2035 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `intelligenceImplant` | src/npc/startingGirls/startingGirls.js:2038 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `devotion` | src/npc/startingGirls/startingGirls.js:2041 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `trust` | src/npc/startingGirls/startingGirls.js:2063 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fetishKnown` | src/npc/startingGirls/startingGirls.js:2068 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fetish` | src/npc/startingGirls/startingGirls.js:2076 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `fetishStrength` | src/npc/startingGirls/startingGirls.js:2089 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attrKnown` | src/npc/startingGirls/startingGirls.js:2094 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attrXY` | src/npc/startingGirls/startingGirls.js:2104 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `attrXX` | src/npc/startingGirls/startingGirls.js:2106 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `energy` | src/npc/startingGirls/startingGirls.js:2108 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `behavioralFlaw` | src/npc/startingGirls/startingGirls.js:2113 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `behavioralQuirk` | src/npc/startingGirls/startingGirls.js:2118 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sexualFlaw` | src/npc/startingGirls/startingGirls.js:2123 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `sexualQuirk` | src/npc/startingGirls/startingGirls.js:2128 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `oral` | src/npc/startingGirls/startingGirls.js:2147 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `anal` | src/npc/startingGirls/startingGirls.js:2150 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `vaginal` | src/npc/startingGirls/startingGirls.js:2157 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `penetrative` | src/npc/startingGirls/startingGirls.js:2166 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `whoring` | src/npc/startingGirls/startingGirls.js:2172 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `entertainment` | src/npc/startingGirls/startingGirls.js:2175 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `combat` | src/npc/startingGirls/startingGirls.js:2178 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `applyCareerBonus` | src/npc/startingGirls/startingGirls.js:2249 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `counter` | src/npc/startingGirls/startingGirls.js:2350 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `limit` | src/personalAssistant/assistantOptions.js:161 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `pronoun` | src/player/managePersonalAffairs.js:392 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTColor` | src/player/pcSalon.js:139 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTEffectColor` | src/player/pcSalon.js:145 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `earTEffect` | src/player/pcSalon.js:151 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `do` | src/player/pcSalon.js:172 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `makeup` | src/player/pcSalon.js:215 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `makeup` | src/player/pcSalon.js:219 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nails` | src/player/pcSalon.js:243 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `nails` | src/player/pcSalon.js:247 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `origHColor` | src/player/pcSalon.js:287 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hColor` | src/player/pcSalon.js:311 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hEffect` | src/player/pcSalon.js:320 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `hEffectColor` | src/player/pcSalon.js:326 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailColor` | src/player/pcSalon.js:551 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailEffect` | src/player/pcSalon.js:557 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `tailEffectColor` | src/player/pcSalon.js:563 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesColor` | src/player/pcSalon.js:594 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesEffectColor` | src/player/pcSalon.js:600 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `appendagesEffect` | src/player/pcSalon.js:606 | 设置项键名，改名会导致存档/选项读写失配 |
| 设置项 key（addOption 第二参数） | `customMode` | js/rulesAssistant/conditionEditorSimple.js:205 | 设置项键名，改名会导致存档/选项读写失配 |
| 序列化类名（get className） | `App.Entity.Serializable` | src/002-config/Serializable.js:13 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.BaseCell` | src/004-base/arcologyBuilding.js:308 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Apartment` | src/arcologyBuilding/apartments.js:132 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Section` | src/arcologyBuilding/base.js:227 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Building` | src/arcologyBuilding/base.js:345 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Decorative` | src/arcologyBuilding/decorative.js:44 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Filler` | src/arcologyBuilding/filler.js:17 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Manufacturing` | src/arcologyBuilding/manufacturing.js:283 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Market` | src/arcologyBuilding/markets.js:171 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Penthouse` | src/arcologyBuilding/penthouse.js:141 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Arcology.Cell.Shop` | src/arcologyBuilding/shops.js:403 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| 序列化类名（get className） | `App.Entity.Animal` | src/facilities/farmyard/animals/Animal.js:152 | toJSON/reviver 用它反序列化，改了读档会丢类原型 |
| Job 枚举值 | `rest` | js/003-data/constants.js:19 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `please you` | js/003-data/constants.js:20 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `take classes` | js/003-data/constants.js:21 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be a servant` | js/003-data/constants.js:22 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `whore` | js/003-data/constants.js:23 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `serve the public` | js/003-data/constants.js:24 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be a subordinate slave` | js/003-data/constants.js:25 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `get milked` | js/003-data/constants.js:26 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `work a glory hole` | js/003-data/constants.js:27 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `stay confined` | js/003-data/constants.js:28 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `guard you` | js/003-data/constants.js:30 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be your Head Girl` | js/003-data/constants.js:31 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `live with your Head Girl` | js/003-data/constants.js:32 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `recruit girls` | js/003-data/constants.js:33 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be your agent` | js/003-data/constants.js:34 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `live with your agent` | js/003-data/constants.js:35 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be confined in the arcade` | js/003-data/constants.js:37 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Madam` | js/003-data/constants.js:38 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `work in the brothel` | js/003-data/constants.js:39 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Wardeness` | js/003-data/constants.js:40 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be confined in the cellblock` | js/003-data/constants.js:41 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the DJ` | js/003-data/constants.js:42 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `serve in the club` | js/003-data/constants.js:43 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Nurse` | js/003-data/constants.js:44 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `get treatment in the clinic` | js/003-data/constants.js:45 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Milkmaid` | js/003-data/constants.js:46 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `work in the dairy` | js/003-data/constants.js:47 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Farmer` | js/003-data/constants.js:48 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `work as a farmhand` | js/003-data/constants.js:49 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be your Concubine` | js/003-data/constants.js:50 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `serve in the master suite` | js/003-data/constants.js:51 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Matron` | js/003-data/constants.js:52 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `work as a nanny` | js/003-data/constants.js:53 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Schoolteacher` | js/003-data/constants.js:54 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `learn in the schoolroom` | js/003-data/constants.js:55 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Stewardess` | js/003-data/constants.js:56 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `work as a servant` | js/003-data/constants.js:57 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `be the Attendant` | js/003-data/constants.js:58 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `rest in the spa` | js/003-data/constants.js:59 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `labor in the production line` | js/003-data/constants.js:61 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `choose her own job` | js/003-data/constants.js:63 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `@Lurcher` | js/003-data/constants.js:65 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `@Pit` | js/003-data/constants.js:66 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `@Arena` | js/003-data/constants.js:67 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `@be imported` | js/003-data/constants.js:68 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| Job 枚举值 | `@lay in tank` | js/003-data/constants.js:69 | 存档里 slave.assignment 存的就是这个字符串，翻了 jobForAssignment 会找不到 |
| 受保护词（PROTECTED） | `AProsperityCap` | src/data/backwardsCompatibility/backwardsCompatibility.js:303; src/data/patches/releases/1257_patchingSystemImplemented.js:926; src/data/verification/verifyGameVariables.js:84 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Africa` | src/endWeek/nextWeek/weather.js:3; src/events/intro/arcologySelection.js:174; src/events/nonRandom/pAidInvitation.js:29 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Alpha disclaimer` | src/002-config/sugarCubeConfig.js:5; src/005-passages/introPassages.js:1; src/data/backwardsCompatibility/backwardsCompatibility.js:18 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Ancient Egyptian` | src/endWeek/economics/reputation.js:801; src/events/RE/reNickname.js:1253; src/gui/Encyclopedia/encyclopediaMods.js:319 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Arabic` | src/events/intro/arcologySelection.js:175; src/interaction/policies/changeLanguage.js:7; src/js/eventHandlers.js:48 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Asia` | src/art/genAI/prompts/tattooPromptPart.js:95; src/art/webgl/art.js:801; src/endWeek/economics/neighborsDevelopment.js:422 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Australia` | src/endWeek/nextWeek/weather.js:7; src/events/intro/arcologySelection.js:192; src/events/nonRandom/peacekeepers/pPeacekeepersIntro.js:19 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Authority` | src/data/backwardsCompatibility/backwardsCompatibility.js:1349; src/data/patches/releases/1257_patchingSystemImplemented.js:1972; src/endWeek/economics/economics.js:54 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Backwards Compatibility` | src/005-passages/bcPassages.js:1; src/gui/quicklinks.js:486; src/gui/options/options.js:68 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Brazil` | src/endWeek/nextWeek/weather.js:19; src/events/intro/arcologySelection.js:171; src/events/nonRandom/peacekeepers/pPeacekeepersIntro.js:27 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Central Europe` | src/data/backwardsCompatibility/backwardsCompatibility.js:3428; src/endWeek/nextWeek/weather.js:11; src/events/intro/initNationalities.js:492 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Chinese` | src/arcologyBuilding/shops.js:241; src/art/genAI/illustriousPrompts/locationIllustriousPromptPart.js:57; src/art/genAI/prompts/locationPromptPart.js:30 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Costs Budget` | src/005-passages/budgetPassages.js:1; src/budget/costsBudget.js:2; src/gui/quicklinks.js:37 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Eastern Europe` | src/data/backwardsCompatibility/backwardsCompatibility.js:3432; src/endWeek/nextWeek/weather.js:15; src/events/intro/initNationalities.js:493 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Economy Intro` | src/005-passages/introPassages.js:24; src/events/intro/economyIntro.js:59; src/gui/mainMenu/AlphaDisclaimer.js:39 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `English` | src/data/backwardsCompatibility/backwardsCompatibility.js:302; src/data/patches/releases/1257_patchingSystemImplemented.js:925; src/endWeek/economics/neighborsDevelopment.js:2059 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Free Range Dairy Assignment Scene` | src/005-passages/interactPassages.js:264; src/gui/quicklinks.js:52 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `German` | src/endWeek/economics/neighborsDevelopment.js:2059; src/events/intro/arcologySelection.js:179; src/events/nonRandom/peacekeepers/pPeacekeepersIntro.js:22 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Intro Summary` | src/005-passages/introPassages.js:7; src/events/intro/arcologySelection.js:6; src/js/economyJS.js:2729 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Italian` | src/art/genAI/prompts/nationalityPromptPart.js:8; src/events/intro/arcologySelection.js:185; src/events/nonRandom/peacekeepers/pPeacekeepersIntro.js:26 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Japan` | src/art/genAI/uiOptions.js:1091; src/Corporation/manageCorporation.js:707; src/data/patches/releases/1277_missingRecordAdditions.js:33 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Japanese` | src/art/genAI/uiOptions.js:1091; src/Corporation/manageCorporation.js:707; src/data/patches/releases/1277_missingRecordAdditions.js:33 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Latin` | src/endWeek/economics/neighborsDevelopment.js:425; src/events/intro/arcologySelection.js:208; src/events/RE/reNickname.js:354 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `MOD_Edit Arcology Cheat Datatype Cleanup` | src/005-passages/optionsPassages.js:70 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `MOD_Edit Neighbor Arcology Cheat Datatype Cleanup` | src/005-passages/managePassages.js:68 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Main` | src/002-config/sugarCubeConfig.js:3; src/004-base/facilityFramework.js:123; src/005-passages/bcPassages.js:5 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `NPCSlaves` | src/data/backwardsCompatibility/backwardsCompatibility.js:1202; src/data/patches/releases/1257_patchingSystemImplemented.js:1824; src/data/verification/verifyGameVariables.js:147 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Nahuatl` | src/endWeek/economics/reputation.js:761; src/npc/generate/slaveGenerationJS.js:885; js/003-data/futureSocietyData.js:81 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Next Week` | src/002-config/mousetrapConfig.js:307; src/005-passages/endWeekPassages.js:20; src/endWeek/endWeek.js:313 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `North America` | src/cheats/cheatEditArcology.js:174; src/data/backwardsCompatibility/backwardsCompatibility.js:300; src/data/patches/releases/1257_patchingSystemImplemented.js:923 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Norwegian` | src/data/patches/releases/1277_missingRecordAdditions.js:35; src/events/intro/arcologySelection.js:187; src/events/RE/reNickname.js:455 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Portuguese` | src/events/intro/arcologySelection.js:172; src/events/RE/reNickname.js:475; src/interaction/policies/changeLanguage.js:14 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `RIEPerWeek` | src/005-passages/eventsPassages.js:25; src/data/backwardsCompatibility/backwardsCompatibility.js:161; src/data/patches/releases/1257_patchingSystemImplemented.js:791 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Rep Budget` | src/005-passages/budgetPassages.js:9; src/budget/repBudget.js:60; src/gui/quicklinks.js:88 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Russian` | src/events/intro/arcologySelection.js:181; src/events/nonRandom/peacekeepers/pPeacekeepersIntro.js:24; src/events/RE/reNickname.js:483 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Scandinavia` | src/data/backwardsCompatibility/backwardsCompatibility.js:3433; src/endWeek/nextWeek/weather.js:13; src/events/intro/arcologySelection.js:186 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `SexSlaveCount` | src/data/backwardsCompatibility/backwardsCompatibility.js:1345; src/data/patches/releases/1257_patchingSystemImplemented.js:1968; src/gui/storyCaption.js:47 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `South America` | src/endWeek/nextWeek/weather.js:27; src/events/intro/arcologySelection.js:169; src/interaction/policies/changeLanguage.js:11 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Southern Europe` | src/data/backwardsCompatibility/backwardsCompatibility.js:3430; src/endWeek/nextWeek/weather.js:17; src/events/intro/initNationalities.js:495 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Spanish` | src/art/genAI/uiOptions.js:1091; src/data/patches/releases/1277_missingRecordAdditions.js:37; src/endWeek/economics/neighborsDevelopment.js:2059 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Starting Girls` | src/005-passages/introPassages.js:18; src/events/intro/introSummary.js:104; src/gui/storyCaption.js:99 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Variable Difference` | src/005-passages/optionsPassages.js:60; src/gui/storyCaption.js:519 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `Western Europe` | src/data/backwardsCompatibility/backwardsCompatibility.js:3431; src/endWeek/nextWeek/weather.js:9; src/events/intro/initNationalities.js:491 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `a committee` | src/cheats/cheatEditArcology.js:59; src/endWeek/economics/neighborsDevelopment.js:37; src/events/intro/initNationalities.js:146 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `a corporation` | src/cheats/cheatEditArcology.js:59; src/endWeek/economics/neighborsDevelopment.js:33; src/events/intro/initNationalities.js:146 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `an individual` | src/cheats/cheatEditArcology.js:59; src/data/backwardsCompatibility/datatypeCleanup.js:2995; src/data/verification/verifyGameVariables.js:451 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `an oligarchy` | src/cheats/cheatEditArcology.js:59; src/endWeek/economics/neighborsDevelopment.js:34; src/events/intro/initNationalities.js:146 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `be a subordinate slave` | src/events/RESS/kitchenMolestation.js:35; src/js/assignmentTranslations.js:8; src/npc/interaction/fAnus.js:480 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `be confined in the arcade` | src/events/nonRandom/pAbducted.js:208; src/events/RE/REBusyArcade.js:56; src/events/RESS/bondageGear.js:205 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `be confined in the cellblock` | src/interaction/slaveInteract.js:53; src/js/assignmentTranslations.js:22; js/003-data/constants.js:41 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `direct democracy` | src/cheats/cheatEditArcology.js:59; src/endWeek/economics/neighborsDevelopment.js:138; src/events/intro/initNationalities.js:146 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `elected officials` | src/cheats/cheatEditArcology.js:59; src/endWeek/economics/neighborsDevelopment.js:30; src/events/intro/initNationalities.js:146 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `generateAge` | src/npc/generate/generateNewSlaveJS.js:222 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `generateXXGeneticQuirks` | src/npc/generate/generateNewSlaveJS.js:185 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `generateXYGeneticQuirks` | src/npc/generate/generateNewSlaveJS.js:181 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `get treatment in the clinic` | src/events/reRecruit/desperateBirth.js:62; src/interaction/slaveInteract.js:57; src/js/assignmentTranslations.js:26 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `labor in the production line` | src/js/assignmentTranslations.js:41; js/003-data/constants.js:61 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `learn in the schoolroom` | src/events/RESS/kitchenMolestation.js:35; src/interaction/slaveInteract.js:41; src/js/assignmentTranslations.js:36 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `live with your Head Girl` | src/events/RESS/passingDeclaration.js:163; src/interaction/slaveInteract.js:61; src/js/assignmentTranslations.js:14 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `live with your agent` | src/interaction/slaveInteract.js:65; src/js/assignmentTranslations.js:17; js/003-data/constants.js:35 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `serve in the master suite` | src/events/nonRandom/mercs/pMercenaryRomeo.js:17; src/events/RE/reFullBed.js:12; src/events/RESS/passingDeclaration.js:127 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 受保护词（PROTECTED） | `the Middle East` | src/endWeek/nextWeek/weather.js:23; src/events/intro/arcologySelection.js:173; src/interaction/policies/changeLanguage.js:23 | 界面/数据键名或逻辑比较值，翻译会破坏比较或显示 |
| 账目分类 key（cashX / repX 第二参数） | `slaveMod` | src/interaction/budgets/recordTemplates.js:5 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveSurgery` | src/interaction/budgets/recordTemplates.js:6 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `birth` | src/interaction/budgets/recordTemplates.js:7 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `porn` | src/interaction/budgets/recordTemplates.js:8 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentRest` | src/interaction/budgets/recordTemplates.js:10 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentRestVign` | src/interaction/budgets/recordTemplates.js:11 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentFucktoy` | src/interaction/budgets/recordTemplates.js:12 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentClasses` | src/interaction/budgets/recordTemplates.js:13 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentHouse` | src/interaction/budgets/recordTemplates.js:14 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentHouseVign` | src/interaction/budgets/recordTemplates.js:15 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentWhore` | src/interaction/budgets/recordTemplates.js:16 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentWhoreVign` | src/interaction/budgets/recordTemplates.js:17 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentPublic` | src/interaction/budgets/recordTemplates.js:18 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentPublicVign` | src/interaction/budgets/recordTemplates.js:19 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentSubordinate` | src/interaction/budgets/recordTemplates.js:20 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMilked` | src/interaction/budgets/recordTemplates.js:21 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMilkedVign` | src/interaction/budgets/recordTemplates.js:22 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentExtraMilk` | src/interaction/budgets/recordTemplates.js:23 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentExtraMilkVign` | src/interaction/budgets/recordTemplates.js:24 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentGloryhole` | src/interaction/budgets/recordTemplates.js:25 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentConfinement` | src/interaction/budgets/recordTemplates.js:26 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentBodyguard` | src/interaction/budgets/recordTemplates.js:27 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentHeadgirl` | src/interaction/budgets/recordTemplates.js:28 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentHeadgirlsuite` | src/interaction/budgets/recordTemplates.js:29 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentRecruiter` | src/interaction/budgets/recordTemplates.js:30 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentConcubine` | src/interaction/budgets/recordTemplates.js:31 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMastersuite` | src/interaction/budgets/recordTemplates.js:32 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentAgent` | src/interaction/budgets/recordTemplates.js:33 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentAgentPartner` | src/interaction/budgets/recordTemplates.js:34 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentArcade` | src/interaction/budgets/recordTemplates.js:35 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMadam` | src/interaction/budgets/recordTemplates.js:36 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMadamVign` | src/interaction/budgets/recordTemplates.js:37 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentBrothel` | src/interaction/budgets/recordTemplates.js:38 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentBrothelVign` | src/interaction/budgets/recordTemplates.js:39 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentWarden` | src/interaction/budgets/recordTemplates.js:40 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentCellblock` | src/interaction/budgets/recordTemplates.js:41 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentDj` | src/interaction/budgets/recordTemplates.js:42 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentDjVign` | src/interaction/budgets/recordTemplates.js:43 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentClub` | src/interaction/budgets/recordTemplates.js:44 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentClubVign` | src/interaction/budgets/recordTemplates.js:45 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentNurse` | src/interaction/budgets/recordTemplates.js:46 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentClinic` | src/interaction/budgets/recordTemplates.js:47 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMilkmaid` | src/interaction/budgets/recordTemplates.js:48 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentDairy` | src/interaction/budgets/recordTemplates.js:49 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentDairyVign` | src/interaction/budgets/recordTemplates.js:50 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentFarmer` | src/interaction/budgets/recordTemplates.js:51 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentFarmyard` | src/interaction/budgets/recordTemplates.js:52 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentFarmyardVign` | src/interaction/budgets/recordTemplates.js:53 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentMatron` | src/interaction/budgets/recordTemplates.js:54 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentNursery` | src/interaction/budgets/recordTemplates.js:55 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentNurseryVign` | src/interaction/budgets/recordTemplates.js:56 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentTeacher` | src/interaction/budgets/recordTemplates.js:57 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentSchool` | src/interaction/budgets/recordTemplates.js:58 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentSteward` | src/interaction/budgets/recordTemplates.js:59 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentQuarter` | src/interaction/budgets/recordTemplates.js:60 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentQuarterVign` | src/interaction/budgets/recordTemplates.js:61 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentAttendant` | src/interaction/budgets/recordTemplates.js:62 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentSpa` | src/interaction/budgets/recordTemplates.js:63 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentBabyFactory` | src/interaction/budgets/recordTemplates.js:64 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveAssignmentChoice` | src/interaction/budgets/recordTemplates.js:65 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialTrades` | src/interaction/budgets/recordTemplates.js:67 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `fuckdolls` | src/interaction/budgets/recordTemplates.js:68 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialBioreactors` | src/interaction/budgets/recordTemplates.js:69 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `labScientists` | src/interaction/budgets/recordTemplates.js:71 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `labMenials` | src/interaction/budgets/recordTemplates.js:72 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveTransfer` | src/interaction/budgets/recordTemplates.js:73 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `indentureRenewal` | src/interaction/budgets/recordTemplates.js:74 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialTransfer` | src/interaction/budgets/recordTemplates.js:75 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `fuckdollsTransfer` | src/interaction/budgets/recordTemplates.js:76 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialBioreactorsTransfer` | src/interaction/budgets/recordTemplates.js:77 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialTransferA` | src/interaction/budgets/recordTemplates.js:78 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `fuckdollsTransferA` | src/interaction/budgets/recordTemplates.js:79 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialBioreactorsTransferA` | src/interaction/budgets/recordTemplates.js:80 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `labScientistsTransfer` | src/interaction/budgets/recordTemplates.js:81 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `babyTransfer` | src/interaction/budgets/recordTemplates.js:82 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `menialRetirement` | src/interaction/budgets/recordTemplates.js:83 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `masterSuite` | src/interaction/budgets/recordTemplates.js:86 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `arcade` | src/interaction/budgets/recordTemplates.js:87 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `brothel` | src/interaction/budgets/recordTemplates.js:88 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `brothelAds` | src/interaction/budgets/recordTemplates.js:89 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `cellblock` | src/interaction/budgets/recordTemplates.js:90 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `club` | src/interaction/budgets/recordTemplates.js:91 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `clubAds` | src/interaction/budgets/recordTemplates.js:92 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `clinic` | src/interaction/budgets/recordTemplates.js:93 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `dairy` | src/interaction/budgets/recordTemplates.js:94 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `farmyard` | src/interaction/budgets/recordTemplates.js:95 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `incubator` | src/interaction/budgets/recordTemplates.js:96 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `incubatorSlaves` | src/interaction/budgets/recordTemplates.js:97 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `nursery` | src/interaction/budgets/recordTemplates.js:98 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `pit` | src/interaction/budgets/recordTemplates.js:99 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `lab` | src/interaction/budgets/recordTemplates.js:100 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `labResearch` | src/interaction/budgets/recordTemplates.js:101 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `school` | src/interaction/budgets/recordTemplates.js:102 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `servantsQuarters` | src/interaction/budgets/recordTemplates.js:103 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `spa` | src/interaction/budgets/recordTemplates.js:104 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `environment` | src/interaction/budgets/recordTemplates.js:107 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `weather` | src/interaction/budgets/recordTemplates.js:108 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `mercenaries` | src/interaction/budgets/recordTemplates.js:110 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `peacekeepers` | src/interaction/budgets/recordTemplates.js:111 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `specialForces` | src/interaction/budgets/recordTemplates.js:112 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `specialForcesCap` | src/interaction/budgets/recordTemplates.js:113 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `securityExpansion` | src/interaction/budgets/recordTemplates.js:114 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `citizenOrphanage` | src/interaction/budgets/recordTemplates.js:116 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `privateOrphanage` | src/interaction/budgets/recordTemplates.js:117 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `capEx` | src/interaction/budgets/recordTemplates.js:119 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `futureSocieties` | src/interaction/budgets/recordTemplates.js:120 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `schoolBacking` | src/interaction/budgets/recordTemplates.js:121 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `policies` | src/interaction/budgets/recordTemplates.js:122 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `subsidiesAndBarriers` | src/interaction/budgets/recordTemplates.js:123 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `edicts` | src/interaction/budgets/recordTemplates.js:124 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `abortions` | src/interaction/budgets/recordTemplates.js:127 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `personalBusiness` | src/interaction/budgets/recordTemplates.js:130 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `personalLivingExpenses` | src/interaction/budgets/recordTemplates.js:131 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCSkills` | src/interaction/budgets/recordTemplates.js:132 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCtraining` | src/interaction/budgets/recordTemplates.js:133 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCdiet` | src/interaction/budgets/recordTemplates.js:134 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCdrugs` | src/interaction/budgets/recordTemplates.js:135 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCmedical` | src/interaction/budgets/recordTemplates.js:136 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCcosmetics` | src/interaction/budgets/recordTemplates.js:137 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCskills` | src/interaction/budgets/recordTemplates.js:138 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `stocksTraded` | src/interaction/budgets/recordTemplates.js:139 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `stocks` | src/interaction/budgets/recordTemplates.js:140 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `fines` | src/interaction/budgets/recordTemplates.js:141 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `event` | src/interaction/budgets/recordTemplates.js:142 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `war` | src/interaction/budgets/recordTemplates.js:143 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `loan` | src/interaction/budgets/recordTemplates.js:144 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `food` | src/interaction/budgets/recordTemplates.js:147 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `rents` | src/interaction/budgets/recordTemplates.js:149 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `cheating` | src/interaction/budgets/recordTemplates.js:151 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `total` | src/interaction/budgets/recordTemplates.js:152 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `fucktoy` | src/interaction/budgets/recordTemplates.js:157 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `publicServant` | src/interaction/budgets/recordTemplates.js:158 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `gloryholeArcade` | src/interaction/budgets/recordTemplates.js:159 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `gloryhole` | src/interaction/budgets/recordTemplates.js:160 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `disobedience` | src/interaction/budgets/recordTemplates.js:161 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `concubine` | src/interaction/budgets/recordTemplates.js:162 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `headGirl` | src/interaction/budgets/recordTemplates.js:163 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `bodyguard` | src/interaction/budgets/recordTemplates.js:164 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `recruiter` | src/interaction/budgets/recordTemplates.js:165 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `fuckdolls` | src/interaction/budgets/recordTemplates.js:168 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slaveTransfer` | src/interaction/budgets/recordTemplates.js:169 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `babyTransfer` | src/interaction/budgets/recordTemplates.js:170 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `birth` | src/interaction/budgets/recordTemplates.js:171 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `retirement` | src/interaction/budgets/recordTemplates.js:172 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `slavesViewOfPC` | src/interaction/budgets/recordTemplates.js:173 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `prestigiousSlave` | src/interaction/budgets/recordTemplates.js:174 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `vignette` | src/interaction/budgets/recordTemplates.js:175 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `porn` | src/interaction/budgets/recordTemplates.js:176 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `arcade` | src/interaction/budgets/recordTemplates.js:179 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `brothel` | src/interaction/budgets/recordTemplates.js:180 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `club` | src/interaction/budgets/recordTemplates.js:181 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `publicServantClub` | src/interaction/budgets/recordTemplates.js:182 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `clubAds` | src/interaction/budgets/recordTemplates.js:183 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `pit` | src/interaction/budgets/recordTemplates.js:184 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `servantsQuarters` | src/interaction/budgets/recordTemplates.js:185 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `spa` | src/interaction/budgets/recordTemplates.js:186 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `shows` | src/interaction/budgets/recordTemplates.js:188 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `architecture` | src/interaction/budgets/recordTemplates.js:189 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `capEx` | src/interaction/budgets/recordTemplates.js:192 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `futureSocieties` | src/interaction/budgets/recordTemplates.js:193 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `policies` | src/interaction/budgets/recordTemplates.js:194 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `subsidiesAndBarriers` | src/interaction/budgets/recordTemplates.js:195 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `edicts` | src/interaction/budgets/recordTemplates.js:196 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `war` | src/interaction/budgets/recordTemplates.js:197 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `food` | src/interaction/budgets/recordTemplates.js:198 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `peacekeepers` | src/interaction/budgets/recordTemplates.js:201 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `specialForces` | src/interaction/budgets/recordTemplates.js:202 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `securityExpansion` | src/interaction/budgets/recordTemplates.js:203 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `personalBusiness` | src/interaction/budgets/recordTemplates.js:206 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCappearance` | src/interaction/budgets/recordTemplates.js:207 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCactions` | src/interaction/budgets/recordTemplates.js:208 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `PCRelationships` | src/interaction/budgets/recordTemplates.js:209 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `SlaveRelationships` | src/interaction/budgets/recordTemplates.js:210 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `event` | src/interaction/budgets/recordTemplates.js:211 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `war` | src/interaction/budgets/recordTemplates.js:212 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `multiplier` | src/interaction/budgets/recordTemplates.js:215 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `overflow` | src/interaction/budgets/recordTemplates.js:216 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `curve` | src/interaction/budgets/recordTemplates.js:217 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `cheating` | src/interaction/budgets/recordTemplates.js:218 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `weather` | src/interaction/budgets/recordTemplates.js:219 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
| 账目分类 key（cashX / repX 第二参数） | `total` | src/interaction/budgets/recordTemplates.js:221 | 必须是 LastWeeksCash / LastWeeksRep 预置的 181 个英文分类名之一，翻了这笔收支不进周报并产生 Unknown place 错误 |
