# 字段语言一致性审计（静态，未改任何文件）

判据：比较语言必须与赋值语言同侧。下列两条清单是**真错嫌疑**，其余字段都同侧。

## 一、英文域里出现的中文赋值（会写坏存档值）

| 字段 | 中文赋值 | 英文赋值 | 中文比较 | 英文比较 |
|---|---|---|---|---|
| `nextButton` | 51 | 231 | 0 | 2 |
|  ↳ src/005-passages/facilitiesPassages.js:61 | `确认更改` | | | |
|  ↳ src/005-passages/facilitiesPassages.js:71 | `确认更改` | | | |
|  ↳ src/005-passages/facilitiesPassages.js:102 | `返回主界面` | | | |
|  ↳ src/005-passages/facilitiesPassages.js:128 | `返回主界面` | | | |
|  ↳ src/005-passages/facilitiesPassages.js:168 | `返回主界面` | | | |
|  ↳ src/005-passages/facilitiesPassages.js:228 | `返回主界面` | | | |
|  ↳ src/005-passages/interactPassages.js:4 | `确认更改` | | | |
|  ↳ src/005-passages/interactPassages.js:26 | `中止操作` | | | |
|  ↳ src/005-passages/interactPassages.js:35 | `中止操作` | | | |
|  ↳ src/005-passages/interactPassages.js:91 | `确认更改` | | | |
|  ↳ src/005-passages/interactPassages.js:166 | `确认更改` | | | |
|  ↳ src/005-passages/interactPassages.js:174 | `返回主界面` | | | |
| `name` | 8 | 41 | 0 | 56 |
|  ↳ bin/mods/zh-inspection/index.js:12 | `例行检视` | | | |
|  ↳ mods/dev/zh-inspection/index.js:12 | `例行检视` | | | |
|  ↳ src/endWeek/economics/neighborsDevelopment.js:359 | `生态穹顶 X-` | | | |
|  ↳ src/events/assistant/assistantName.js:244 | `你的个人助理` | | | |
|  ↳ src/events/intro/initNationalities.js:232 | `生态穹顶 X-4` | | | |
|  ↳ src/facilities/servantsQuarters/servantsQuarters.js:7 | `仆人宿舍` | | | |
|  ↳ src/js/rulesAssistant.js:577 | `顺从的奴隶` | | | |
|  ↳ src/personalAssistant/assistantOptions.js:29 | `你的个人助理` | | | |
| `clothes` | 8 | 178 | 19 | 4835 |
|  ↳ src/endWeek/saLiveWithHG.js:1139 | `忏悔修女的修道服` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1143 | `性感的职业装` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1151 | `鳞片铠甲比基尼` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1175 | `性感珠宝` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1186 | `性感女仆装` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1189 | `有吸引力的内衣` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1195 | `性感女仆装` | | | |
|  ↳ src/endWeek/saLiveWithHG.js:1199 | `性感女仆装` | | | |
| `birthSurname` | 7 | 24 | 0 | 10 |
|  ↳ src/events/RE/reRoyalBlood.js:748 | `萨克森-科堡和哥达` | | | |
|  ↳ src/events/RE/reRoyalBlood.js:764 | `阿勒萨德` | | | |
|  ↳ src/events/RE/reRoyalBlood.js:770 | `阿勒纳哈扬` | | | |
|  ↳ src/events/RE/reRoyalBlood.js:772 | `阿勒哈利法` | | | |
|  ↳ src/events/RE/reRoyalBlood.js:774 | `阿勒萨巴赫` | | | |
|  ↳ src/events/RE/reRoyalBlood.js:778 | `阿勒泰尼` | | | |
|  ↳ src/events/RE/reRoyalBlood.js:780 | `阿勒沙特` | | | |
| `storedLink` | 2 | 5 | 0 | 2 |
|  ↳ src/facilities/surgery/analyzePlayerPregnancy.js:7 | `管理个人事务` | | | |
|  ↳ src/facilities/surgery/analyzePregnancy.js:277 | `奴隶互动` | | | |
| `title` | 2 | 30 | 0 | 7 |
|  ↳ src/art/genAI/uiSlaveInteract.js:508 | `设为主脸图像` | | | |
|  ↳ src/art/genAI/uiSlaveInteract.js:512 | `主脸图像` | | | |
| `bellyAccessory` | 1 | 16 | 2 | 1000 |
|  ↳ src/endWeek/saLiveWithHG.js:1179 | `一个大的共情腹部` | | | |
| `id` | 1 | 94 | 0 | 46 |
|  ↳ src/markets/specificMarkets/JobFulfillmentCenterOrder.js:3 | `工作满足中心订单` | | | |
| `label` | 1 | 3 | 0 | 3 |
|  ↳ src/events/reRecruit/rogueCyborg.js:87 | `Z-23系列` | | | |
| `Core` | 1 | 4 | 0 | 13 |
|  ↳ src/Mods/SpecialForce/SpecialForceBC.js:350 | `震惊` | | | |

## 二、中文域里出现的英文比较（分支永不命中）

（无）
