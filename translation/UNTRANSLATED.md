# 仍为英文的文本清单

自动生成，请勿手改；重新生成：`python tools/list_untranslated.py`

- 源码树：`C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\source`
- 条目：**4603** 条，共 **1062116 字符**（约 10 万英文词）
- 机器可读版：`translation/untranslated.jsonl`（字段 file / line / col / kind / words / chars / id / in_corpus / text）
- `kind` 含义：`散文` = 干净英文段可直接送翻译；`模板碎片` = 散文与 `${…}`/`&&`/`===` 等代码混在同一字符串，需先拆段再译；`注释` = JSDoc/行注释；`代码` = 根本没有散文（纯代码/变量拼接）
- 已排除：服装/物品等代码 key（那些必须保持英文）、`js/001-lib/` 第三方库、已译条目
- 与旧口径的关系：按「语料段」算是剩 2,177 段（`translation/skipped_junk.jsonl` 1,607 段 + `queue_rest.jsonl` 里未译的 570 段），那是按行切片统计的；本清单按**源码字面量**重算，范围更大（需要翻译的 16,880 条），因为多行模板段落从来没进过语料。
- 为什么还剩这么多：`extract.py` 原先对「多行模板字符串」整段跳过，这些段落从来没进过语料，`done.jsonl` 里也没有对应条目。要翻它们得先给 extract 加「按 `${…}` 拆代码段、只抽纯文本段」的模式。

## 分类统计

| 类型 | 条目 | 字符 |
| --- | --- | --- |
| 模板碎片 | 2505 | 615859 |
| 散文 | 1590 | 190528 |
| 注释 | 271 | 238928 |
| 代码 | 237 | 16801 |

## 英文量最大的 40 个文件（翻译优先级）

| 文件 | 字符 | 条目 |
| --- | --- | --- |
| `src/js/economyJS.js` | 53486 | 33 |
| `src/npc/generate/slaveGenerationJS.js` | 49594 | 1 |
| `src/js/birth/birth.js` | 43304 | 297 |
| `src/endWeek/saPleaseYou.js` | 42215 | 149 |
| `src/endWeek/saPregnancy.js` | 42009 | 239 |
| `src/npc/surgery/bodySwap/bodySwapReaction.js` | 27076 | 234 |
| `src/js/utilsPC.js` | 26169 | 134 |
| `src/js/utilsSlave.js` | 21240 | 32 |
| `src/npc/generate/generateGenetics.js` | 20000 | 15 |
| `src/endWeek/economics/neighborsDevelopment.js` | 19701 | 134 |
| `src/endWeek/player/prLongTermEffects.js` | 19082 | 43 |
| `src/npc/interaction/fFeelings.js` | 16592 | 135 |
| `src/player/managePersonalAffairs.js` | 16451 | 124 |
| `src/endWeek/reports/personalAttention.js` | 16243 | 125 |
| `src/data/verification/verifyGameVariables.js` | 15608 | 4 |
| `src/js/pregJS.js` | 15246 | 5 |
| `src/endWeek/saLongTermEffects.js` | 14762 | 57 |
| `src/data/verification/verifyHumanState.js` | 13584 | 13 |
| `src/art/artJS.js` | 12910 | 21 |
| `src/endWeek/healthFunctions.js` | 11954 | 6 |
| `src/endWeek/saDevotion.js` | 11872 | 78 |
| `src/endWeek/saRecruitGirls.js` | 11820 | 79 |
| `src/npc/slaveBot/slaveBotGreetings.js` | 11404 | 50 |
| `src/js/DefaultRules.js` | 10797 | 37 |
| `src/js/wombJS.js` | 10776 | 11 |
| `src/js/states/002-HumanState.js` | 10698 | 5 |
| `src/endWeek/saLiveWithHG.js` | 10608 | 62 |
| `src/player/electiveSurgery.js` | 10503 | 81 |
| `src/events/scheduled/seWedding.js` | 10462 | 72 |
| `src/endWeek/saServeYourOtherSlaves.js` | 10352 | 68 |
| `src/npc/generate/newSlaveIntro.js` | 10231 | 84 |
| `src/js/slaveSummaryHelpers.js` | 10169 | 16 |
| `src/npc/generate/generateRelatedSlave.js` | 9068 | 6 |
| `src/npc/slaveBot/generateSlaveBot.js` | 8954 | 59 |
| `src/js/states/001-GenePoolRecord.js` | 8760 | 4 |
| `src/endWeek/saRelationships.js` | 8733 | 53 |
| `src/player/desc/pLongBoobs.js` | 8692 | 75 |
| `src/endWeek/saDrugs.js` | 7735 | 55 |
| `src/endWeek/saAgent.js` | 7335 | 1 |
| `src/npc/generate/generateNewSlaveJS.js` | 6851 | 1 |

## 目录分布

| 目录 | 条目 |
| --- | --- |
| `src/endWeek` | 956 |
| `src/js` | 393 |
| `src/js/birth` | 297 |
| `src/player` | 241 |
| `src/npc/surgery/bodySwap` | 235 |
| `src/endWeek/reports` | 184 |
| `src/npc/interaction` | 179 |
| `src/endWeek/economics` | 174 |
| `src/events/RE` | 154 |
| `src/npc/generate` | 129 |
| `src/events/scheduled` | 127 |
| `src/npc/slaveBot` | 109 |
| `src/endWeek/player` | 99 |
| `src/player/desc` | 85 |
| `src/npc/descriptions` | 84 |
| `src/npc/children` | 78 |
| `src/events/RESS` | 75 |
| `src/npc/descriptions/boobs` | 57 |
| `src/art/genAI` | 50 |
| `src/events/RETS` | 47 |
| `src/descriptions` | 45 |
| `src/events/RESS/review` | 35 |
| `src/interaction` | 34 |
| `src/interaction/main` | 33 |
| `src/Mods/SecExp/js` | 31 |
| `src/js/states` | 28 |
| `src/events/nonRandom/rival` | 27 |
| `src/pregmod/FCTV/channels` | 27 |
| `src/data/backwardsCompatibility` | 24 |
| `src/facilities/farmyard/shows` | 24 |

## 逐条清单

分两部分：**A = 需要翻译的（散文 / 模板碎片）**，**B = 不建议翻译的（注释 / 代码残余），只作记录，避免之后误判**。
条目格式：``- `:行号` [类型, 词数, 字符数] 原文``

# A. 需要翻译（散文 + 模板碎片）

`散文` 可直接送翻译；`模板碎片` 是散文与 `${…}` 代码混在一起，需先按代码段/文本段拆开再译。

## `src/004-base/000-proxies.js` （5 条，2438 字符）

- `:22` [模板碎片, 65 词, 721 字符] ) { if (bannedMethodNames.includes(prop)) { /** * Throws when a banned mutating method is called * @throws {Error} */ return function() { throw Error(errorMessage); }; } return val.bind(target); } return createReadonlyPr
- `:50` [模板碎片, 11 词, 118 字符] ], "Cannot modify a readonly array"); } else if (_.isMap(target)) { return createProxyWithBannedMethods(target, [
- `:52` [模板碎片, 11 词, 116 字符] ], "Cannot modify a readonly Map"); } else if (_.isSet(target)) { return createProxyWithBannedMethods(target, [
- `:54` [模板碎片, 116 词, 1127 字符] ], "Cannot modify a readonly Set"); } else if (_.isObject(target)) { return new Proxy(target, { /** * Resolves property access on readonly object proxies * @param {any} o * @param {string|symbol} prop * @returns {any} */
- `:94` [模板碎片, 39 词, 356 字符] ].includes(prop)) { /** * Executes an array mutation and sets the cheater flag * @param {any} el * @returns {any} */ return function(el) { const retval = Array.prototype[prop].apply(o, arguments); // Make sure we set che

## `src/004-base/facility.js` （1 条，1366 字符）

- `:623` [模板碎片, 148 词, 1366 字符] ; } /** * @protected * @param {string} jobName * @returns {App.Entity.Facilities.Job} */ _createJob(jobName) { /* eslint-disable-line no-unused-vars*/ return new App.Entity.Facilities.Job(); } }; /** * Job for a facility

## `src/Corporation/005-divisionBase.js` （1 条，76 字符）

- `:475` [散文, 8 词, 76 字符] , 1); this.developmentCount = this._const.founding.size; this.setStored(

## `src/Corporation/corporate-constants.js` （8 条，2796 字符）

- `:75` [散文, 47 词, 358 字符] s slaves and how they are removed from the workforce. present: the department is {exploiting} 5 slaves. future: the department will {exploit} 5 slaves. past: Over the past week, the department {wore out} 5 slaves. market
- `:119` [散文, 5 词, 73 字符] : 5 } } ] }), new App.Corporate.Division.Acquiring( { 
- `:156` [散文, 5 词, 74 字符] : 5 } } ] }), new App.Corporate.Division.Processing( { 
- `:207` [散文, 5 词, 74 字符] : 5 } } ] }), new App.Corporate.Division.Processing( { 
- `:434` [散文, 5 词, 71 字符] : 3 } } ] }), new App.Corporate.Division.Working( { 
- `:476` [散文, 242 词, 1912 字符] : 3 } } ] }) ]; // divisionCategoriesList: Division maintenance categories are used to calculate the overhead that occurs from having multiple divisions within the same category. // id: The identifier that will be used i
- `:498` [散文, 5 词, 117 字符] , freeDivisions: 0, divisionCost: 25000, freeDevelopment: 100, developmentCost: 2 }, { id: 
- `:505` [散文, 5 词, 117 字符] , freeDivisions: 0, divisionCost: 25000, freeDevelopment: 200, developmentCost: 1 }, { id: 

## `src/Corporation/manageCorporation.js` （3 条，313 字符）

- `:192` [模板碎片, 9 词, 125 字符] : 10} ]; if (!buySlaveArray.some(function(x) { return x.count === fillSlaveCount; })) { buySlaveArray.push({
- `:237` [散文, 7 词, 110 字符] : 10} ]; if (division.heldSlaves >= nextDiv.availableRoom) { sendSlaveArray.push({ 
- `:242` [散文, 5 词, 78 字符] : nextDiv.availableRoom }); } else { sendSlaveArray.push({

## `src/Mods/Catmod/generateCatgirl.js` （5 条，661 字符）

- `:48` [散文, 21 词, 175 字符] , arc)) { slave.natural.height = Math.min(slave.natural.height + 10, 274); slave.height = Height.forAge(slave.natural.height, slave); } else if (FutureSocieties.isActive(
- `:51` [散文, 20 词, 170 字符] , arc)) { slave.natural.height = Math.max(slave.natural.height - 10, 85); slave.height = Height.forAge(slave.natural.height, slave); } if (FutureSocieties.isActive(
- `:55` [散文, 11 词, 111 字符] , arc)) { slave.intelligence = Math.max(slave.intelligence - 15, -100); } else if (FutureSocieties.isActive(
- `:57` [散文, 10 词, 106 字符] , arc)) { slave.intelligence = Math.min(slave.intelligence + 15, 100); } if (FutureSocieties.isActive(
- `:60` [散文, 10 词, 99 字符] , arc)) { slave.natural.boobs += 500; slave.boobs += 500; } else if (FutureSocieties.isActive(

## `src/Mods/DinnerParty.js` （20 条，1649 字符）

- `:552` [散文, 14 词, 102 字符] ); if (slave.clit >= 2) { // These would all need to take into account clitoral hoods r.push(
- `:579` [散文, 7 词, 71 字符] ); if (slave.preg >= slave.pregData.normalBirth/1.6) { r.push(
- `:581` [散文, 8 词, 76 字符] ); } else if (slave.preg >= slave.pregData.normalBirth/2) { r.push(
- `:583` [散文, 9 词, 98 字符] ); dishRating--; } else if (slave.preg >= slave.pregData.normalBirth/2.66) { r.push(
- `:597` [散文, 8 词, 108 字符] ); dishRating = 0; repX(-500, "event"); } else { if (slave.boobs >= 4800) { r.push(
- `:604` [散文, 6 词, 75 字符] ); dishRating--; } else if (slave.boobs >= 1600) { r.push(
- `:607` [散文, 6 词, 77 字符] ); dishRating -= 2; } else if (slave.boobs >= 800) { r.push(
- `:610` [散文, 6 词, 77 字符] ); dishRating -= 3; } else if (slave.boobs >= 500) { r.push(
- `:616` [散文, 5 词, 79 字符] ); dishRating -= 5; } if (slave.lactation >= 2) { r.push(
- `:623` [散文, 10 词, 135 字符] ); dishRating = 0; repX(-1000, "event"); cashX(-10000, "event"); } else if (slave.lactation > 0) { r.push(
- `:636` [散文, 5 词, 75 字符] ); dishRating++; } if (slave.physicalAge >= 60) { r.push(
- `:640` [散文, 6 词, 79 字符] ); dishRating -= 2; } else if (slave.physicalAge >= 40) { r.push(
- `:643` [散文, 6 词, 76 字符] ); dishRating--; } else if (slave.physicalAge >= 20) { r.push(
- `:652` [散文, 6 词, 73 字符] ); dishRating -= 2; } else if (slave.weight > 30) { r.push(
- `:655` [散文, 6 词, 70 字符] ); dishRating--; } else if (slave.weight > 10) { r.push(
- `:658` [散文, 6 词, 77 字符] ); dishRating += 0.5; } else if (slave.weight >= -10) { r.push(
- `:663` [散文, 6 词, 77 字符] ); dishRating -= 0.5; } else if (slave.weight >= -95) { r.push(
- `:673` [散文, 6 词, 76 字符] ); dishRating -= 0.5; } else if (slave.muscles > 50) { r.push(
- `:676` [散文, 6 词, 75 字符] ); dishRating += 0.5; } else if (slave.muscles > 5) { r.push(
- `:681` [散文, 5 词, 73 字符] ); dishRating--; } if (slave.lipsImplant > 0) { r.push(

## `src/Mods/SecExp/buildings/SecExpBuildingsBC.js` （3 条，179 字符）

- `:148` [散文, 7 词, 49 字符] combined training regimens with the special force
- `:150` [散文, 10 词, 66 字符] a variant of the stimulant cocktail that the special force created
- `:152` [散文, 11 词, 64 字符] a mesh network based off the custom network of the special force

## `src/Mods/SecExp/buildings/weaponsManufacturing.js` （9 条，631 字符）

- `:191` [散文, 11 词, 90 字符] )); text = []; App.UI.DOM.appendNewElement("div", div, App.UI.tradeMenials(true), [
- `:235` [模板碎片, 12 词, 101 字符] ]); return div; } function upgrades() { const div = App.UI.DOM.makeElement("div", null, [
- `:410` [模板碎片, 12 词, 107 字符] ]); }); return div; } function research() { const div = App.UI.DOM.makeElement("div", null, [
- `:446` [模板碎片, 5 词, 57 字符] ).attack >= 4 || App.Mods.SecExp.getAppliedUpgrades(
- `:447` [模板碎片, 5 词, 53 字符] ).hp >= 4 || App.Mods.SecExp.getAppliedUpgrades(
- `:448` [模板碎片, 5 词, 58 字符] ).morale >= 40 || App.Mods.SecExp.getAppliedUpgrades(
- `:451` [模板碎片, 5 词, 56 字符] ).attack >= 2 || App.Mods.SecExp.getAppliedUpgrades(
- `:452` [模板碎片, 5 词, 52 字符] ).hp >= 2 || App.Mods.SecExp.getAppliedUpgrades(
- `:453` [模板碎片, 5 词, 57 字符] ).morale >= 20 || App.Mods.SecExp.getAppliedUpgrades(

## `src/Mods/SecExp/js/Unit.js` （18 条，6596 字符）

- `:956` [模板碎片, 244 词, 2717 字符] ) { if (V.SecExp.buildings.weapManu.upgrades.completed.includes(0)) { attack++; } if (V.SecExp.buildings.weapManu.upgrades.completed.includes(1)) { def++; } if (V.SecExp.buildings.weapManu.upgrades.completed.includes(2))
- `:1052` [模板碎片, 15 词, 144 字符] ).attack + App.Mods.SecExp.getEdictUpgradeVal("militia", "attack"); } static get defense() { return 5 + App.Mods.SecExp.getAppliedUpgrades(
- `:1056` [模板碎片, 15 词, 147 字符] ).defense + App.Mods.SecExp.getEdictUpgradeVal("militia", "defense"); } static get morale() { return 140 + App.Mods.SecExp.getAppliedUpgrades(
- `:1060` [模板碎片, 15 词, 139 字符] ).morale + App.Mods.SecExp.getEdictUpgradeVal("militia", "morale"); } static get hp() { return 3 + App.Mods.SecExp.getAppliedUpgrades(
- `:1072` [模板碎片, 15 词, 142 字符] ).attack + App.Mods.SecExp.getEdictUpgradeVal("slave", "attack"); } static get defense() { return 3 + App.Mods.SecExp.getAppliedUpgrades(
- `:1076` [模板碎片, 15 词, 145 字符] ).defense + App.Mods.SecExp.getEdictUpgradeVal("slave", "defense"); } static get morale() { return 110 + App.Mods.SecExp.getAppliedUpgrades(
- `:1080` [模板碎片, 15 词, 137 字符] ).morale + App.Mods.SecExp.getEdictUpgradeVal("slave", "morale"); } static get hp() { return 3 + App.Mods.SecExp.getAppliedUpgrades(
- `:1091` [模板碎片, 15 词, 141 字符] ).attack + App.Mods.SecExp.getEdictUpgradeVal("merc", "attack"); } static get defense() { return 4 + App.Mods.SecExp.getAppliedUpgrades(
- `:1095` [模板碎片, 15 词, 144 字符] ).defense + App.Mods.SecExp.getEdictUpgradeVal("merc", "defense"); } static get morale() { return 125 + App.Mods.SecExp.getAppliedUpgrades(
- `:1099` [模板碎片, 15 词, 136 字符] ).morale + App.Mods.SecExp.getEdictUpgradeVal("merc", "morale"); } static get hp() { return 4 + App.Mods.SecExp.getAppliedUpgrades(
- `:1110` [模板碎片, 9 词, 86 字符] ).attack; } static get defense() { return 3 + App.Mods.SecExp.getAppliedUpgrades(
- `:1114` [模板碎片, 13 词, 123 字符] ).defense; } static get morale() { return 200; } static get hp() { return 3 + App.Mods.SecExp.getAppliedUpgrades(
- `:1122` [模板碎片, 177 词, 1826 字符] ).hp; } }; /** @implements {BaseUnit} */ App.Mods.SecExp.BaseRaiderUnit = class BaseRaiderUnit { static get attack() { return 7 + (V.SecExp.buildings.weapManu ? V.SecExp.buildings.weapManu.sellTo.raiders : 0); } static g
- `:1205` [模板碎片, 9 词, 86 字符] ).attack; } static get defense() { return 4 + App.Mods.SecExp.getAppliedUpgrades(
- `:1209` [模板碎片, 9 词, 88 字符] ).defense; } static get morale() { return 140 + App.Mods.SecExp.getAppliedUpgrades(
- `:1213` [模板碎片, 9 词, 81 字符] ).morale; } static get hp() { return 4 + App.Mods.SecExp.getAppliedUpgrades(
- `:1424` [模板碎片, 21 词, 197 字符] ).attack) * (1 + equipmentFactor); } get defense() { const equipmentFactor = this._data.equip * App.Mods.SecExp.equipMod; return (this._baseUnit.defense - App.Mods.SecExp.getAppliedUpgrades(
- `:1429` [模板碎片, 12 词, 117 字符] ).defense) * (1 + equipmentFactor); } get hp() { return (this._baseUnit.hp - App.Mods.SecExp.getAppliedUpgrades(

## `src/Mods/SecExp/js/authorityReport.js` （12 条，1872 字符）

- `:309` [模板碎片, 44 词, 444 字符] s always a min 5% chance nothing happens const roll = random(1, slave + citizen); slave = Math.trunc(slave * V.SecExp.settings.rebellion.speed); citizen = Math.trunc(citizen * V.SecExp.settings.rebellion.speed); if (V.Se
- `:318` [模板碎片, 7 词, 84 字符] ; } else if (roll > slave && random(1, 100) < citizen) { rebellionEventFires = 
- `:320` [散文, 23 词, 220 字符] ; } const oldTension = V.SecExp.rebellions.tension; if (rebellionEventFires) { // if there is an advancement selects a random mini event let miniEvent; let rand; V.SecExp.rebellions[rebellionEventFires + 
- `:327` [模板碎片, 8 词, 109 字符] ] += random(1, 5); if (V.SecExp.rebellions.tension !== 0) { V.SecExp.rebellions[rebellionEventFires + 
- `:329` [模板碎片, 13 词, 175 字符]  ? 1 : 4; V.SecExp.rebellions.tension += random(1, 5); rand = random(0, 6); } else if (V.SecExp.rebellions.tension <= 66) { miniEvent = rebellionEventFires === 
- `:333` [模板碎片, 9 词, 137 字符]  ? 2 : 5; V.SecExp.rebellions.tension += random(5, 10); rand = random(0, 5); } else { miniEvent = rebellionEventFires === 
- `:434` [模板碎片, 10 词, 111 字符] ); if (V.SecExp.buildings.riotCenter && V.SecExp.buildings.riotCenter.upgrades.freeMedia >= 1) { r.push(
- `:436` [散文, 16 词, 168 字符] ); V.SecExp.rebellions.tension = Math.trunc(Math.clamp(V.SecExp.rebellions.tension - V.SecExp.buildings.riotCenter.upgrades.freeMedia / 2, 0, 100)); } r.push(
- `:439` [散文, 16 词, 169 字符] ); V.SecExp.rebellions.tension = Math.trunc(Math.clamp(V.SecExp.rebellions.tension * 0.97, 0, 100)); } if (V.SecExp.rebellions.tension < oldTension) { r.push(
- `:444` [模板碎片, 10 词, 109 字符] ); } else if (V.SecExp.rebellions.tension === oldTension && V.SecExp.rebellions.tension !== 0) { r.push(
- `:446` [散文, 7 词, 70 字符] ); } else if (V.SecExp.rebellions.tension > oldTension) { r.push(
- `:448` [散文, 8 词, 76 字符] ); } else if (!Number.isInteger(V.SecExp.rebellions.tension)) { r.push(

## `src/Mods/SpecialForce/SpecialForceFS.js` （7 条，4710 字符）

- `:104` [散文, 129 词, 801 字符] The Firebase is clean and posh; whatever the festivity or facility, the staff and soldiery carry themselves with an air of superior esteem and dignity and are given only the finest of materials and tools to use when perf
- `:172` [散文, 169 词, 1084 字符] A fully furnished, equipped, and staffed high-capacity military hospital complex has been established on the outskirts of the Firebase entrance. With its large rooftop helipads and a spacious reinforced parking lot, it c
- `:184` [模板碎片, 55 词, 324 字符] Each bed unit has 4 pairs of shackles attached; one for each corner post. As they please, soldiers will chain their favorite personal slave to their bed to wait for them until their return from duties, a meal, or a deplo
- `:279` [散文, 72 词, 458 字符] The darkened lobby of the drug laboratory facility is a great hall, built entirely from stone. However, it is a shadowy and quiet place; one that speaks of many secrets laboriously accumulated over time. Reinforcing this
- `:334` [散文, 93 词, 616 字符] The population of the Firebase is big-bodied. All personnel, from cooks, to pilots, to infantry, have some form of size increase to bear; genital enlargement, breast enlargement, and buttocks enlargement options are all 
- `:374` [散文, 76 词, 490 字符] The hulls of many of the ground vehicles in the garage are mildly enlarged, and it is easy to see why. All around the garage there are impressively large [and sometimes even downright massive] engines, auxiliary systems,
- `:420` [散文, 145 词, 937 字符] Some would say that the Firebase's garage is ruled by superstition. Of course, the garage staff disagrees with this notion; in the garage, there is only Rite and Rote. The colorfully robed technological priests of the ga

## `src/Mods/SpecialForce/upgrades/SpecialForceUpgradeText.js` （2 条，102 字符）

- `:638` [散文, 6 词, 44 字符] ; allowing the gunship to eliminate infantry
- `:656` [散文, 8 词, 58 字符] ; a 40 mm autocannon, and a 105 mm howitzer are mounted on

## `src/arcologyBuilding/ManageArcology.js` （5 条，784 字符）

- `:478` [模板碎片, 10 词, 86 字符] t clear to the player App.UI.DOM.makeElement("span", ` ${cashFormat(1000)}. `, [
- `:569` [模板碎片, 22 词, 219 字符] ]), ); return div; } /** * Renders special arcology upgrades and assistant personality effects. * * @returns {HTMLDivElement} */ function upgrades() { const div = App.UI.DOM.makeElement("div", null, [
- `:625` [模板碎片, 21 词, 202 字符] )); } return div; } /** * Renders cumulative activity records for the arcology. * * @returns {HTMLDivElement} */ function records() { const div = App.UI.DOM.makeElement("div", null, [
- `:813` [模板碎片, 10 词, 93 字符] ) === 1 ? `won` : `lost`}` }.`); } App.UI.DOM.appendNewElement("div", div, text.join(
- `:817` [模板碎片, 19 词, 184 字符] )); return div; } /** * Renders optional arcology event actions. * * @returns {HTMLDivElement} */ function events() { const div = App.UI.DOM.makeElement("div", null, [

## `src/arcologyBuilding/customLayout.js` （1 条，128 字符）

- `:305` [模板碎片, 18 词, 128 字符] display:inline-block; width:0.8em; height:0.8em; margin:0 0.2em 0 0.6em; border:3px solid ${entry.color}; vertical-align:middle;

## `src/arcologyBuilding/shops.js` （7 条，1195 字符）

- `:218` [散文, 6 词, 39 字符] s selling something that even you haven
- `:218` [模板碎片, 56 词, 320 字符] s always good to see and be seen. The slave sales${girl}s are welcoming, and most are so well-trained that despite knowing who you are, they treat you with the same friendly courtesy that they offer everyone. They all of
- `:246` [散文, 62 词, 404 字符] re familiar with the forms, and join them seamlessly. Much later, when the exercise is done, the students are extremely pleased to discover exactly who their skillful temporary classmate was." : "and gives you a doubtful
- `:269` [模板碎片, 17 词, 138 字符] ); if (V.PC.preg > 20 && (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE)) { fragment.append(App.UI.DOM.linkReplace(
- `:301` [散文, 9 词, 77 字符] ); if (V.PC.height >= 170) { fragment.append(App.UI.DOM.linkReplace(
- `:314` [散文, 9 词, 77 字符] ); if (V.PC.height >= 170) { fragment.append(App.UI.DOM.linkReplace(
- `:378` [模板碎片, 10 词, 140 字符] ; }, cost, containingBuilding )); } return fragment; } /** * @returns {boolean} */ canBeSold() { return this.type === 

## `src/art/artJS.js` （17 条，10524 字符）

- `:202` [散文, 13 词, 136 字符] s Webgl */ const width = 300 * newState.setImageSize; const height = 530 * newState.setImageSize; App.Art.dynamicCSS.innerHTML = 
- `:213` [模板碎片, 15 词, 127 字符] ; } }; /** * Add empty style sheet for art-pack specific css */ (function() { App.Art.dynamicCSS = document.createElement(
- `:483` [散文, 10 词, 76 字符] float:right; border:3px hidden; object-fit:contain; height:100%; width:100%;
- `:503` [散文, 10 词, 76 字符] float:right; border:3px hidden; object-fit:contain; height:100%; width:100%;
- `:537` [散文, 29 词, 1026 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M12.9998 14L9.99985 11M15.0102 3.5V2M18.9495 5.06066L20.0102 4M18.9495 13L20.0102 
- `:543` [散文, 29 词, 870 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M13 19H17.2942C19.1594 19 20.092 19 20.6215 18.6092C21.0832 18.2685 21.3763 17.745
- `:548` [散文, 29 词, 754 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16 6V5.2C16 4.0799 16 3.51984 15.782 3.09202C15.5903 2.71569 15.2843 2.40973 14.9
- `:554` [散文, 35 词, 1657 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16.25 7.75H16.255M16.25 11.75H16.255M16.25 16.25H16.255M7.75 7.75H7.755M7.75 11.7
- `:559` [散文, 41 词, 1314 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)"><g id="SVGRepo_tra#000000erCarrier" stroke-linecurrectcap="round" stroke-linejoin="round"></g><g i
- `:564` [散文, 29 词, 1176 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16 4C16.93 4 17.395 4 17.7765 4.10222C18.8117 4.37962 19.6204 5.18827 19.8978 6.2
- `:569` [散文, 30 词, 1338 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16 5L19 2M19 2L22 5M19 2V8M12.5 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354
- `:574` [散文, 29 词, 519 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M21 15V16.2C21 17.8802 21 18.7202 20.673 19.362C20.3854 19.9265 19.9265 20.3854 19
- `:592` [散文, 29 词, 375 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M12 6V12L16 14M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.477
- `:602` [散文, 29 词, 352 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M4 15C4 15 5 14 8 14C11 14 13 16 16 16C19 16 20 15 20 15V3C20 3 19 4 16 4C13 4 11 
- `:608` [散文, 29 词, 544 字符]  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M2 14C2 14 2.12132 14.8492 5.63604 18.364C9.15076 21.8787 14.8492 21.8787 18.364 1
- `:639` [模板碎片, 11 词, 109 字符] ]); // set classes based on settings container.classList.toggle("static-caching", V.aiCachingStrategy === 
- `:642` [模板碎片, 6 词, 75 字符] ); container.classList.toggle("reactive-caching", V.aiCachingStrategy === 

## `src/art/genAI/illustriousPrompts/clothesIllustriousPromptPart.js` （4 条，215 字符）

- `:66` [散文, 7 词, 45 字符] $color pants, g-string, lace trim, $color bra
- `:106` [散文, 8 词, 63 字符] cupless bikini, string bikini, crotchless bikini, $color bikini
- `:550` [散文, 6 词, 51 字符] $color babydoll nightgown, transparent fabric, bows
- `:662` [散文, 7 词, 56 字符] rave clothing, fishnet clothing, $color bodysuit, choker

## `src/art/genAI/illustriousPrompts/collarIllustriousPromptPart.js` （1 条，74 字符）

- `:7` [模板碎片, 9 词, 74 字符] t wear collars } if (this.slave.collar === "bell collar") { // Doesn

## `src/art/genAI/prompts/clothesPromptPart.js` （4 条，1071 字符）

- `:102` [散文, 7 词, 48 字符] floral pattern, $color bikini top, bikini bottom
- `:916` [模板碎片, 17 词, 180 字符] , availableColorsLatex[randomIndex] ); randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableColors.length); prompt = prompt.replaceAll(
- `:919` [模板碎片, 17 词, 178 字符] , availableColors[randomIndex] ); randomIndex = Math.floor(seededRandom(this.slave.natural.artSeed - prompt.length) * availableMaterials.length); prompt = prompt.replaceAll(
- `:922` [模板碎片, 56 词, 665 字符] , availableMaterials[randomIndex] ); return prompt; } /** * Adds missing words to the negative prompt is aiAgeControl is active * @param {string} negPrompt * @returns {string} */ addNegativeControl(negPrompt) { const toA

## `src/art/genAI/prompts/collarPromptPart.js` （1 条，74 字符）

- `:7` [模板碎片, 9 词, 74 字符] t wear collars } if (this.slave.collar === "bell collar") { // Doesn

## `src/art/genAI/prompts/tattooPromptPart.js` （2 条，394 字符）

- `:21` [散文, 27 词, 176 字符] t work the best with tattoos, so they have also been excluded - franklygeorge // TODO: add tattoo descriptions back in where/when they work if (loc.arm) { parts.push(
- `:110` [散文, 32 词, 218 字符] )); } } else if (this.helper.hasLora("womb_tattoo")) { // Note that this lora seems to work with all the SD1.X models I tested to some degree or another // except for Life Like where it doesn

## `src/art/genAI/reactiveImageDB.js` （2 条，2385 字符）

- `:77` [模板碎片, 26 词, 246 字符]  } }; const ALL_STORES = [EVENT_STORE]; let initialized = false; async function waitForInit() { while (!initialized) { await sleep(); } initialized = true; } /** * Create an IndexedDB and initialize objectStore if it doe
- `:378` [模板碎片, 220 词, 2139 字符] , size: App.Art.ArtSizes.SMALL, forceRegenerate: false, isEventImage: false, ...options }; const sortedSlaves = slaves.sort((a, b) => b.ID - a.ID); // Data is optional /** @type {Omit<App.Art.GenAI.EventStore.Entry, "dat

## `src/art/genAI/stableDiffusion.js` （3 条，1256 字符）

- `:1030` [模板碎片, 11 词, 130 字符] metadata["modelspec.architecture"] === "${metadata["modelspec.architecture"]}" was not handled in getCheckpointPotentialBaseModels
- `:1749` [模板碎片, 114 词, 968 字符] ); return; } const imageData = getImageData(base64Image); const imagePreexisting = await compareExistingImages(slave, imageData); const vSlave = getSlave(slave.ID); // if `slave` is owned but the variable has become deta
- `:1771` [散文, 15 词, 158 字符] ); slave.custom.aiDisplayImageIdx = imagePreexisting; } } }; App.Art.GenAI.reactiveCache = new App.Art.GenAI.ReactiveCaching(); /** * Search slave

## `src/art/genAI/stableDiffusionHelpers.js` （1 条，128 字符）

- `:383` [散文, 16 词, 128 字符] `); } postString = postString ?? ""; preString = preString ?? ""; // we want to be able to continue even if the lora isn

## `src/art/genAI/staticImageDB.js` （10 条，2430 字符）

- `:34` [模板碎片, 5 词, 57 字符] , 1); request.onerror = function() { console.log(
- `:38` [模板碎片, 15 词, 139 字符] ); initialized = true; // stop waiting and just fail any pending operations }; request.onsuccess = function() { console.log(
- `:43` [模板碎片, 35 词, 368 字符] ); db = request.result; initialized = true; // stop waiting and process pending operations resolve(db); }; /** * Creates or upgrades the IndexedDB object stores * @param {IDBVersionChangeEvent} e * @returns {void} */ req
- `:57` [模板碎片, 48 词, 394 字符] , autoIncrement: true}); }; }); } /** * Add an image to the IndexedDB * @param {App.Art.GenAI.StaticImage} imageData - The image data to store * @returns {Promise<number>} Promise object that resolves with the ID of the 
- `:71` [模板碎片, 17 词, 187 字符] ); let request = objectStore.put(imageData); request.onsuccess = function() { resolve(Number(request.result)); }; transaction.oncomplete = function() { console.log(
- `:80` [模板碎片, 5 词, 64 字符] ); }; transaction.onerror = function() { console.log(
- `:85` [模板碎片, 46 词, 368 字符] ); }; }); } /** * Get an image from the IndexedDB * @param {number} id - The ID of the image to retrieve * @returns {Promise<App.Art.GenAI.StaticImage>} Promise object that resolves with the retrieved image data */ async
- `:155` [模板碎片, 29 词, 285 字符] ); let request = objectStore.delete(id); request.onsuccess = function() { resolve(); }; }); } /** * Purge all the images from DB */ async function clear() { await waitForInit(); return new Promise((resolve, reject) => { 
- `:171` [模板碎片, 33 词, 329 字符] ); let request = objectStore.clear(); request.onsuccess = function() { resolve(); }; }); } /** * Count the images currently in the DB * @returns {Promise<string>} */ async function sizeInfo() { await waitForInit(); const
- `:208` [模板碎片, 24 词, 239 字符] }`; } /** * Returns alls the indexes in the indexedDB. * @returns {Promise<number[]>} */ async function getIndexesList() { await waitForInit(); return new Promise((resolve, reject) => { const transaction = db.transaction

## `src/art/genAI/uiOptions.js` （22 条，2399 字符）

- `:234` [散文, 11 词, 72 字符] Helps make Pony checkpoints look better; Less artifacts and better hands
- `:520` [散文, 7 词, 88 字符] , ``); if (!samplers.includes(V.aiSamplingMethod)) { samplerSpan.classList.add(
- `:538` [散文, 7 词, 94 字符] , ``); if (!schedulers.includes(V.aiSchedulingMethod)) { schedulerSpan.classList.add(
- `:567` [散文, 5 词, 97 字符] ); if (V.aiTimeoutPerStep < 0.01) { V.aiTimeoutPerStep = 0.01; } options.addOption(
- `:573` [散文, 5 词, 89 字符] ); if (V.aiSamplingSteps < 2) { V.aiSamplingSteps = 2; } let stepsComment = 
- `:578` [模板碎片, 5 词, 78 字符] ; if (V.aiBaseModel === 7) { if (V.aiAnimaTurbo) { stepsComment = 
- `:588` [散文, 8 词, 142 字符] ).showTextBox() .addComment(stepsComment); if (V.aiSamplingStepsEvent < 2) { V.aiSamplingStepsEvent = 2; } options.addOption(
- `:593` [散文, 9 词, 120 字符] ).showTextBox() .addComment(eventStepsComment); V.aiHeight = Math.max(V.aiHeight, 10); let suggestedHeight = 
- `:598` [模板碎片, 7 词, 113 字符] ; switch (V.aiBaseModel) { case 0: if ((V.aiWidth + V.aiHeight) !== 1024) { suggestedHeight += 
- `:602` [散文, 5 词, 72 字符] ; } break; case 1: case 2: case 6: suggestedHeight = 
- `:614` [模板碎片, 6 词, 111 字符] ; if ((V.aiWidth * V.aiHeight) > 1100000 || (V.aiWidth * V.aiHeight) < 900000) { suggestedHeight += 
- `:723` [散文, 24 词, 168 字符] ).showTextBox() .addComment(App.UI.DOM.combineNodes(`The model used for applying the pose to the image. Enter the entire model name, including the checksum (i.e. 
- `:742` [散文, 8 词, 96 字符] , false).off().addComment(cfgCheckSpan); if (V.aiDynamicCfgEnabled) { options.addOption(
- `:746` [散文, 5 词, 96 字符] ); if (V.aiDynamicCfgMimic < 0) { V.aiDynamicCfgMimic = 0; } options.addOption(
- `:751` [散文, 5 词, 105 字符] ); if (V.aiDynamicCfgMinimum < 0) { V.aiDynamicCfgMinimum = 0; } } options.addOption(
- `:871` [模板碎片, 23 词, 242 字符] ; } } else { return link; } }; /** * @param {RecommendedLora} lora * @param {boolean} [installed=false] * @returns {HTMLDivElement} */ const loraDiv = (lora, installed = false) => { const lDiv = App.UI.DOM.makeElement(
- `:905` [散文, 8 词, 76 字符] ), ); if (installed) { const enableLinksDiv = App.UI.DOM.makeElement(
- `:908` [模板碎片, 8 词, 112 字符] ); /** * @param {HTMLDivElement} div */ const refreshEnableLinks = (div) => { div.innerHTML = 
- `:913` [散文, 10 词, 86 字符] ; let enableLink = (V.aiDisabledLoRAs.includes(lora.name)) ? App.UI.DOM.link(
- `:920` [散文, 10 词, 90 字符] ]); let disableLink = (!V.aiDisabledLoRAs.includes(lora.name)) ? App.UI.DOM.link(
- `:922` [模板碎片, 16 词, 180 字符] , () => { V.aiDisabledLoRAs.push(lora.name); // TODO:@franklygeorge requeue the preview rendering refreshEnableLinks(div); }) : App.UI.DOM.disabledLink(
- `:938` [模板碎片, 8 词, 72 字符] ), ); return lDiv; }; const contentDiv = App.UI.DOM.makeElement(

## `src/art/webgl/art.js` （1 条，38 字符）

- `:694` [散文, 7 词, 38 字符] the number of children $he has birthed

## `src/art/webgl/bundles.js` （3 条，128 字符）

- `:103` [散文, 7 词, 55 字符] attractive lingerie for a pregnant woman#long stockings
- `:294` [散文, 5 词, 36 字符] a slutty nurse outfit#pretty jewelry
- `:654` [散文, 5 词, 37 字符] slutty business attire#long stockings

## `src/art/webgl/engine.js` （6 条，2212 字符）

- `:32` [散文, 51 词, 496 字符] #version 300 es precision highp float; layout(location = 0) out vec3 gPosition; layout(location = 1) out vec3 gNormal; uniform sampler2D alpha; uniform float d; in vec2 textureCoord; in vec3 pos; in vec3 normal; void mai
- `:77` [散文, 29 词, 303 字符] #version 300 es precision highp float; uniform sampler2D alpha; uniform float d; in vec2 textureCoord; out float gShadowDepth; void main() { float map_d = d * texture(alpha, textureCoord).r; if (map_d < 0.85) discard; gS
- `:167` [散文, 61 词, 686 字符] #version 300 es precision highp float; out float ao; in vec2 textureCoord; uniform sampler2D ssaoInput; uniform float blur; void main() { vec2 texelSize = 1.0 / vec2(textureSize(ssaoInput, 0)); float ref = texture(ssaoIn
- `:257` [散文, 47 词, 537 字符] #version 300 es precision highp float; out float iao; in vec2 textureCoord; uniform sampler2D sssInput; uniform float blur; void main() { vec2 texelSize = 1.0 / vec2(textureSize(sssInput, 0)); float result = 0.0; for (fl
- `:1405` [模板碎片, 5 词, 61 字符] ; modelParams.morphs.forEach(m => checkString += m.value + 
- `:1406` [模板碎片, 10 词, 129 字符]  + m.offset); modelParams.figures.forEach(f => checkString += f.visible); checkString += sceneParams.settings.morphOffsetA + 

## `src/art/webgl/ui.js` （6 条，581 字符）

- `:70` [散文, 9 词, 80 字符] left: 82.5%; top: 5%; position: absolute; width: 15%; border: 0px; padding: 0px;
- `:78` [散文, 12 词, 105 字符] display: flex; width: 100%; position: relative; border: 0px; padding: 0px; background-color: transparent;
- `:83` [散文, 12 词, 105 字符] display: flex; width: 100%; position: relative; border: 0px; padding: 0px; background-color: transparent;
- `:88` [散文, 12 词, 105 字符] display: flex; width: 100%; position: relative; border: 0px; padding: 0px; background-color: transparent;
- `:93` [散文, 12 词, 105 字符] display: flex; width: 100%; position: relative; border: 0px; padding: 0px; background-color: transparent;
- `:340` [散文, 11 词, 81 字符] right: 20px; top: 5%; position: absolute; width: 40px; border: 0px; padding: 0px;

## `src/cheats/cheatEditActor.js` （6 条，817 字符）

- `:44` [模板碎片, 19 词, 230 字符] real; player: ${realPlayer !== undefined}, infant: ${realInfant !== undefined}, child: ${realChild !== undefined}, tankSlave: ${realTankSlave !== undefined}, slave: ${realSlave !== undefined}, citizen: ${realCitizen !== 
- `:2410` [模板碎片, 30 词, 307 字符] ); } }; /** * @param {FC.HumanState} actor * @param {InstanceType<App.UI.OptionsGroup>} options * @param {boolean} [cheat] */ App.Interact.ActorEdit.fetusFatherSelector = (actor, options, cheat=(V.cheatMode === 1)) => { 
- `:2423` [散文, 8 词, 81 字符] , "a", {a: actor.pregSource}); if (canBreed(V.PC, actor)) { option.addValue(
- `:2425` [散文, 8 词, 66 字符] , SID.PC); } if (canBreed(actor, actor)) { option.addValue(
- `:2460` [散文, 6 词, 67 字符] , -10532052305); if (canBreed(V.PC, actor)) { option.addValue(
- `:2462` [散文, 8 词, 66 字符] , SID.PC); } if (canBreed(actor, actor)) { option.addValue(

## `src/data/backwardsCompatibility/backwardsCompatibility.js` （3 条，2036 字符）

- `:210` [散文, 28 词, 229 字符] { \"Styles\\Concept Art DarkSide Style LoRA_Pony XL v6.safetensors\": 0.5, \"Styles\\Digital Art Style SDXL_LoRA_Pony Diffusion V6 XL.safetensors\": 0.2, \"Styles\\Photo 2 Style SDXL_LoRA_Pony Diffusion V6 XL.safetensors
- `:3426` [散文, 31 词, 206 字符] , node); prompt.id = "location-prompt"; // so we can replace the whole prompt later after the user clicks a link V.continent = "Central Europe"; // picks a valid default right now in case the user doesn
- `:4149` [模板碎片, 167 词, 1601 字符] s saves with it) is actually a bad idea V.imageChoice = 5; } } if (V.releaseID < 1207) { V.slaves.forEach(s => { if (s.geneMods.NCS === 1 || (s.geneticQuirks.neoteny >= 2 && s.geneticQuirks.progeria !== 2)) { s.ovaryAge 

## `src/data/backwardsCompatibility/datatypeCleanup.js` （1 条，505 字符）

- `:400` [模板碎片, 63 词, 505 字符] s 0 if (slave.scars === 5) { App.Medicine.Modification.addScar(slave, "left cheek", "menacing"); // old location was not defined, but surgery described it as facial. Putting it on left cheek for a default. } else if (sla

## `src/data/backwardsCompatibility/updateSlaveObject.js` （13 条，1041 字符）

- `:770` [散文, 30 词, 153 字符] Shortly after birth, $he was sealed in an aging tank until $he was of age. $He knows only of the terror that awaits $him should $he not obey $his master.
- `:772` [散文, 29 词, 151 字符] Shortly after birth, $he was sealed in an aging tank until $he was of age. $He knows nothing of the world outside of what the tank imprinted $him with.
- `:778` [散文, 12 词, 71 字符] $He sold $himself into slavery to feed $himself and $his growing brood.
- `:799` [散文, 5 词, 37 字符] surgically altered to look amerindian
- `:805` [散文, 6 词, 37 字符] surgically altered to look indo-aryan
- `:811` [散文, 6 词, 41 字符] surgically altered to look middle eastern
- `:813` [散文, 6 词, 37 字符] surgically altered to look mixed race
- `:815` [散文, 6 词, 43 字符] surgically altered to look pacific islander
- `:815` [散文, 7 词, 50 字符] surgically altered to look like a pacific islander
- `:817` [散文, 6 词, 44 字符] surgically altered to look southern european
- `:819` [散文, 5 词, 34 字符] surgically altered to look semitic
- `:1461` [散文, 15 词, 144 字符] ) < 300)) { slave.natural.boobs = adjustBreastSize(slave); } else { slave.natural.boobs = Math.clamp(App.Medicine.fleshSize(slaveGenes, 
- `:1464` [散文, 30 词, 199 字符] ), 200, 2000); } } if (!slave.natural) { slave.natural = new App.Entity.GeneticState(); slave.natural.artSeed = slave.ID; // used to use the ID as the seed; copy it on old slaves so they don

## `src/data/patches/patch.js` （2 条，1186 字符）

- `:129` [模板碎片, 128 词, 1014 字符] .`); } // remove all unneeded patch versions from the array patchVersions = patchVersions.filter((patchID) => { return Number(patchID) > V.releaseID; }); // get the amount of the patches we are going to apply for later u
- `:370` [模板碎片, 25 词, 172 字符] <span class="error">Patching Failed when applying patch ${App.Patch.Utils.current.patch}["${App.Patch.Utils.current.type}"] to ${App.Patch.Utils.current.identifier}!</span>

## `src/data/patches/patchUtils.js` （1 条，393 字符）

- `:106` [模板碎片, 49 词, 393 字符]  /\\ /\\ /\\`); } }; /** * Patches fetuses in wombs if they exist * @param {string} identifier a string that helps identify where an actor came from * @param {FC.HumanState} actor * @param {HTMLDivElement} [div] * @param

## `src/data/patches/releases/1277_missingRecordAdditions.js` （1 条，557 字符）

- `:20` [模板碎片, 66 词, 557 字符] s child relative = getSlaves().find(s => s.pregSource === record.ID).value; } else if (getTankSlaves().some(s => s.father === record.ID)) { // incubator occupants fathered by the King relative = getTankSlaves().find(s =>

## `src/data/verification/verifyGameVariables.js` （3 条，9632 字符）

- `:194` [模板碎片, 616 词, 8982 字符] ; }; /** * @type {App.Verify.Utils.FunctionGameVariables} */ App.Verify.I.facilityBrothel = () => { /* ads */ V.brothelAdsSpending = Math.clamp(+V.brothelAdsSpending, 0, 5000) ?? 0; V.brothelAdsStacked = Math.clamp(+V.br
- `:440` [模板碎片, 23 词, 251 字符] , 0, -1].includes(direction)) { return -1; } if (!V.arcologies.find(a => a.direction === direction)) { return -1; } return direction; } for (const arc of V.arcologies) { if (typeof arc.government !== 'string') { arc.gove
- `:451` [模板碎片, 46 词, 399 字符] ; } arc.honeymoon = Number(arc.honeymoon) ?? 0; arc.prosperity = Number(arc.prosperity) ?? 0; arc.ownership = Number(arc.ownership) ?? 0; arc.minority = Number(arc.minority) ?? 0; arc.PCminority = Number(arc.PCminority) 

## `src/data/verification/verifyHumanState.js` （2 条，4525 字符）

- `:36` [模板碎片, 297 词, 2568 字符] t need to process this actor as they are in an incubator tank } let minAge = V.minimumSlaveAge; if ( location === "infant slave pool" || // Infants in cribs location === "PC" || (actor.ID === -1 && isPlayer(actor)) || //
- `:145` [模板碎片, 201 词, 1957 字符] ) < 0) { // should never get here, but if it does, just immediately abort! actor.boobsMilk = 0; } actor.lactationAdaptation = Math.clamp(+actor.lactationAdaptation, 0, 200) ?? 0; actor.boobsImplant = Math.clamp(+actor.bo

## `src/data/verification/verifyPlayerState.js` （1 条，70 字符）

- `:196` [散文, 6 词, 70 字符] t want to error out V.upgradeMultiplierArcology = upgradeMultiplier(

## `src/debugging/debugJS.js` （1 条，680 字符）

- `:60` [模板碎片, 83 词, 680 字符] t change the "var" to "let" recurse(cur[i], prop + "[" + i + "]"); } // eslint-disable-next-line block-scoped-var if (l === 0) { result[prop] = []; } } else { let isEmpty = true; for (let p in cur) { isEmpty = false; rec

## `src/descriptions/arcologyDescription.js` （39 条，3190 字符）

- `:16` [散文, 12 词, 91 字符] t bother adding blank divs } const para = App.UI.DOM.appendNewElement("div", fragment, 
- `:81` [散文, 13 词, 90 字符] t bothering anyone too much. The breeze is almost refreshing, walking through the arcology
- `:89` [模板碎片, 9 词, 102 字符] ); } break; case 3: if (V.weatherToday.name === "Extreme T-Storms") { buffer.push(
- `:94` [模板碎片, 9 词, 80 字符] ); } else if (V.weatherToday.name === "Heavy Acid Rain") { buffer.push(
- `:799` [模板碎片, 6 词, 109 字符] ); } if (A.FSPhysicalIdealistDecoration >= 80) { if (A.FSPhysicalIdealistLaw === 1) { buffer.push(
- `:812` [散文, 5 词, 69 字符] ); } else if (A.FSNeoImperialistDecoration >= 80) { buffer.push(
- `:814` [散文, 5 词, 70 字符] ); } else if (A.FSAztecRevivalistDecoration >= 80) { buffer.push(
- `:816` [散文, 5 词, 73 字符] ); } else if (A.FSEgyptianRevivalistDecoration >= 80) { buffer.push(
- `:818` [散文, 5 词, 68 字符] ); } else if (A.FSEdoRevivalistDecoration >= 80) { buffer.push(
- `:820` [散文, 5 词, 72 字符] ); } else if (A.FSArabianRevivalistDecoration >= 80) { buffer.push(
- `:822` [散文, 5 词, 72 字符] ); } else if (A.FSChineseRevivalistDecoration >= 80) { buffer.push(
- `:824` [散文, 5 词, 75 字符] ); } else if (A.FSAntebellumRevivalistDecoration >= 80) { buffer.push(
- `:826` [模板碎片, 7 词, 139 字符] ); } if (A.FSGenderRadicalistDecoration >= 80) { if (A.FSGenderRadicalistResearch === 1 && !A.FSRestartSMR === 1) { buffer.push(
- `:836` [模板碎片, 6 词, 114 字符] ); } if (A.FSChattelReligionistDecoration >= 80) { if (A.FSChattelReligionistLaw2 === 1) { buffer.push(
- `:934` [模板碎片, 5 词, 99 字符] ); } if (A.FSRomanRevivalistDecoration >= 80 && A.FSRomanRevivalistSMR === 1) { buffer.push(
- `:937` [散文, 6 词, 74 字符] ); if (FutureSocieties.isActive('FSPaternalist', A)) { buffer.push(
- `:945` [散文, 5 词, 70 字符] ); } else if (A.FSAztecRevivalistDecoration >= 80) { buffer.push(
- `:947` [散文, 5 词, 69 字符] ); } else if (A.FSNeoImperialistDecoration >= 80) { buffer.push(
- `:949` [散文, 5 词, 73 字符] ); } else if (A.FSEgyptianRevivalistDecoration >= 80) { buffer.push(
- `:951` [散文, 5 词, 68 字符] ); } else if (A.FSEdoRevivalistDecoration >= 80) { buffer.push(
- `:953` [散文, 5 词, 72 字符] ); } else if (A.FSArabianRevivalistDecoration >= 80) { buffer.push(
- `:955` [散文, 5 词, 72 字符] ); } else if (A.FSChineseRevivalistDecoration >= 80) { buffer.push(
- `:957` [散文, 5 词, 75 字符] ); } else if (A.FSAntebellumRevivalistDecoration >= 80) { buffer.push(
- `:959` [模板碎片, 5 词, 61 字符] ); } return buffer.join(" "); } const citizenCount = 
- `:965` [模板碎片, 8 词, 94 字符] ; function fsLaws() { let buffer = []; if (A.FSSupremacistLawME === 1) { buffer.push(
- `:991` [模板碎片, 5 词, 68 字符] ); } else if (A.FSYouthPreferentialistLaw === 1) { buffer.push(
- `:996` [模板碎片, 5 词, 68 字符] ); } else if (A.FSGenderFundamentalistSMR === 1) { buffer.push(
- `:1001` [模板碎片, 5 词, 75 字符] ); } else if (A.FSEgyptianRevivalistIncestPolicy === 1) { buffer.push(
- `:1003` [模板碎片, 7 词, 107 字符] ); } if (A.FSSubjugationistLawME === 1 && typeof A.FSSubjugationistRace === "string") { buffer.push(
- `:1012` [模板碎片, 5 词, 62 字符] ); } else if (A.FSDegradationistLaw === 1) { buffer.push(
- `:1017` [模板碎片, 7 词, 124 字符] ); } else if (A.FSTransformationFetishistSMR === 1) { if (A.FSTransformationFetishistResearch === 1) { buffer.push(
- `:1026` [模板碎片, 5 词, 68 字符] ); } else if (A.FSSlaveProfessionalismSMR === 1) { buffer.push(
- `:1031` [模板碎片, 5 词, 65 字符] ); } else if (A.FSAssetExpansionistSMR === 1) { buffer.push(
- `:1043` [模板碎片, 6 词, 81 字符] ); } if (A.FSRestartLaw === 1) { if (V.ACitizens < 600) { buffer.push(
- `:1062` [模板碎片, 12 词, 121 字符] ); } if (V.animals.canine.length > 0 || V.animals.hooved.length > 0 || V.animals.feline.length > 0) { buffer.push(
- `:1068` [模板碎片, 8 词, 92 字符] ); } return buffer.join(" "); } addParagraph(deco80part2(), citizenCount, fsLaws(), 
- `:1089` [散文, 6 词, 79 字符] ); } } else { if (V.peacekeepers.strength >= 50) { frag.append(
- `:1093` [散文, 5 词, 64 字符] ); if (V.peacekeepers.attitude >= 100) { frag.append(
- `:1115` [散文, 5 词, 65 字符] ); if (V.peacekeepers.undermining > 0) { fragment.append(

## `src/descriptions/familySummaries.js` （3 条，571 字符）

- `:805` [模板碎片, 14 词, 176 字符] )); } /* Player is grandparent */ if (V.showDistantRelatives) { children = getSlaves().filter((s) => isGrandparentP(s, V.PC)); if (children.size > 0) { r.push(
- `:817` [模板碎片, 5 词, 68 字符] ); } if (V.inbreeding && V.PC.inbreedingCoeff > 0) { r.push(
- `:821` [散文, 28 词, 327 字符] ); if (V.PC.inbreedingCoeff >= 0.5) { r.push("extremely"); } else if (V.PC.inbreedingCoeff >= 0.25) { r.push("very"); } else if (V.PC.inbreedingCoeff >= 0.125) { // no adjective here } else if (V.PC.inbreedingCoeff >= 0.

## `src/descriptions/officeDescription.js` （1 条，63 字符）

- `:654` [模板碎片, 8 词, 63 字符] holding hands above text reading "I LUV U ${V.PC.title !== 0 ? 

## `src/endWeek/economics/arcmgmt.js` （38 条，5663 字符）

- `:184` [模板碎片, 5 词, 72 字符] ); } else if (V.arcologies[0].FSRepopulationFocusSMR === 1) { r.push(
- `:186` [模板碎片, 5 词, 62 字符] ); } else if (V.arcologies[0].FSRestartLaw === 1) { r.push(
- `:188` [模板碎片, 5 词, 62 字符] ); } else if (V.arcologies[0].FSRestartSMR === 1) { r.push(
- `:201` [模板碎片, 7 词, 82 字符] ); if (V.policies.idealAge) { if (V.targetIdealAge !== V.idealAge) { r.push(
- `:214` [散文, 7 词, 51 字符] find it <span class="green">accepted wholeheartedly
- `:214` [散文, 6 词, 40 字符] <span class="green">quickly gain support
- `:214` [模板碎片, 8 词, 102 字符] ); } else if (V.idealAge === V.targetIdealAge) { // TODO: } else { r.push(r.pop() + 
- `:218` [散文, 8 词, 150 字符] ); } V.idealAgeAdoption = V.idealAgeAdoption - (100 * adoptionModifier); } else { if (V.idealAgeAdoption <= 0) { r.push(r.pop() + 
- `:225` [散文, 14 词, 148 字符] ); } } } else { V.policies.idealAge = 0; } } if (V.ACitizens > V.ASlaves * 2) { /* This will need to go away Eventually*/ r.push(
- `:242` [模板碎片, 9 词, 131 字符] ); } App.Events.addParagraph(el, r); r = []; if (V.arcologies[0].FSPaternalistLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:249` [模板碎片, 5 词, 97 字符] ); } if (V.arcologies[0].FSYouthPreferentialistLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:253` [模板碎片, 6 词, 104 字符] ); } else if (V.arcologies[0].FSMaturityPreferentialistLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:256` [模板碎片, 5 词, 93 字符] ); } if (V.arcologies[0].FSPetiteAdmirationLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:260` [模板碎片, 6 词, 104 字符] ); } else if (V.arcologies[0].FSStatuesqueGlorificationLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:263` [模板碎片, 5 词, 94 字符] ); } if (V.arcologies[0].FSRepopulationFocusLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:267` [模板碎片, 6 词, 88 字符] ); } else if (V.arcologies[0].FSRestartLaw === 1) { rentMultiplier *= 1.05; r.push(
- `:270` [模板碎片, 5 词, 96 字符] ); } if (V.arcologies[0].FSHedonisticDecadenceLaw === 1) { rentMultiplier *= 0.95; r.push(
- `:274` [模板碎片, 16 词, 222 字符] ); } if (V.secExpEnabled > 0) { const movement = random(0, 3); if (V.SecExp.edicts.alternativeRents === 1 && movement > 0) { V.menials += movement; V.NPCSlaves -= movement; rentMultiplier *= 0.95; r.push(
- `:282` [模板碎片, 6 词, 76 字符] ); } if (V.SecExp.edicts.defense.discountMercenaries === 1) { r.push(
- `:285` [模板碎片, 8 词, 108 字符] ); rentMultiplier *= 0.98; } if (V.SecExp.edicts.defense.privilege.militiaSoldier === 1) { r.push(
- `:289` [模板碎片, 6 词, 125 字符] ); rentMultiplier *= 0.98; } } if (V.arcologies[0].FSArabianRevivalistLaw === 1) { rentMultiplier *= 1.05; r.push(
- `:295` [模板碎片, 5 词, 92 字符] ); } if (V.arcologies[0].FSNeoImperialistLaw2 === 1) { rentMultiplier *= 1.05; r.push(
- `:299` [散文, 28 词, 333 字符] ); } App.Events.addParagraph(el, r); r = []; rentMultiplier *= 1 + (5 - V.baseDifficulty) / 20; const rents = Math.trunc((V.lowerClass * V.rent.lowerClass + V.middleClass * V.rent.middleClass + V.upperClass * V.rent.uppe
- `:311` [模板碎片, 15 词, 195 字符] ); if (V.difficultySwitch === 0) { if (V.localEcon < 100) { let bribes = (V.week * 100) + random(-100, 100); if (V.cash > 1000) { bribes += Math.trunc(V.cash * 0.02); } r.push(
- `:318` [散文, 15 词, 200 字符] ); cashX(forceNeg(bribes), "rents"); } } if (V.menials + V.menialBioreactors + V.fuckdolls > 0) { let menialEarnings = 0; let bioreactorEarnings = 0; let fuckdollsEarnings = 0; r.push(
- `:327` [散文, 28 词, 394 字符] ); if (V.menials > 0) { const sweatshops = sweatshopCount(); const menialsInSweatshops = Math.min(sweatshops * 500, V.menials); const menialsWorking = V.menials - menialsInSweatshops; const menialWorkDone = Math.min(meni
- `:339` [模板碎片, 10 词, 145 字符] ); } if (V.illegalDeals.menialDrug === 1) { menialEarnings = Math.trunc(menialEarnings * 1.5); } if (V.menials > 1) { r.push(
- `:363` [模板碎片, 69 词, 821 字符] ); } cashX(bioreactorEarnings, "menialBioreactors"); } if (V.fuckdolls > 0) { const arcadeFreeSpace = V.arcade - App.Entity.facilities.arcade.employeesIDs().size; const fuckdollsArcade = arcadeFreeSpace > 0 ? Math.min(ar
- `:386` [模板碎片, 5 词, 72 字符] ); } else if (fuckdollsArcade === 1 && V.fuckdolls > 1) { r.push(
- `:409` [散文, 6 词, 88 字符] ); } } if (AWeekGrowth + V.arcologies[0].prosperity > V.AProsperityCap) { r.push(
- `:414` [散文, 7 词, 94 字符] ); } else if ((2 * AWeekGrowth) + V.arcologies[0].prosperity >= V.AProsperityCap) { r.push(
- `:416` [散文, 8 词, 110 字符] ); V.arcologies[0].prosperity += AWeekGrowth; } else { if (V.arcologies[0].ownership >= 100) { r.push(
- `:420` [散文, 7 词, 95 字符] ); AWeekGrowth += 3; } else if (V.arcologies[0].ownership >= random(40, 100)) { r.push(
- `:423` [散文, 6 词, 87 字符] ); AWeekGrowth++; } if (V.arcologies[0].prosperity < (V.rep / 100)) { r.push(
- `:893` [散文, 8 词, 107 字符] )) { FSScore += Math.min(V.arcologies[0].FSSlimnessEnthusiast, 100); } if (FutureSocieties.isActive(
- `:896` [散文, 8 词, 103 字符] )) { FSScore += Math.min(V.arcologies[0].FSAssetExpansionist, 100); if (FutureSocieties.isActive(
- `:898` [散文, 24 词, 337 字符] )) { expirationFS *= 1 + (Math.trunc(Math.min(V.arcologies[0].FSAssetExpansionist, 100) / 20) * 0.05) * (1 + (Math.trunc(Math.min(V.arcologies[0].FSBodyPurist, 100) / 20) * -0.1)); } else { expirationFS *= 1 + Math.trunc
- `:904` [散文, 22 词, 283 字符] )) { FSScore += Math.min(V.arcologies[0].FSPastoralist, 100); slaveDemandU *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralist, 100) / 20) * 0.04; slaveDemandT *= 1 + Math.trunc(Math.min(V.arcologies[0].FSPastoralis

## `src/endWeek/economics/neighborsDevelopment.js` （134 条，19701 字符）

- `:461` [模板碎片, 11 词, 120 字符] )) { if (V.corp.Incorporated === 1) { if (!V.corp.SpecRaces.includes(arc.FSSupremacistRace)) { r.push(`It
- `:540` [散文, 5 词, 68 字符] ); } } else if (arc.FSRepopulationFocus < 0) { r.push(
- `:543` [模板碎片, 14 词, 183 字符] ); arc.FSRepopulationFocus = null; } } if (arcInfo.fsActive('FSRepopulationFocus')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecMilk > 0) { r.push(
- `:554` [模板碎片, 12 词, 153 字符] ); arc.FSRepopulationFocus += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } else if (V.corp.SpecInjection === 5) { r.push(
- `:579` [模板碎片, 8 词, 94 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecBalls === -1) { r.push(`It
- `:582` [模板碎片, 12 词, 143 字符] ); arc.FSRestart += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecSexEd === 2) { r.push(
- `:588` [模板碎片, 6 词, 68 字符] ); } else if (V.corp.SpecIntelligence === 3) { r.push(`It
- `:606` [散文, 5 词, 67 字符] ); } } else if (arc.FSGenderRadicalist < 0) { r.push(
- `:609` [模板碎片, 14 词, 185 字符] ); arc.FSGenderRadicalist = null; } } if (arcInfo.fsActive('FSGenderRadicalist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecHormones > 0) { r.push(
- `:618` [模板碎片, 7 词, 86 字符] ); } if (V.corp.SpecPussy === 1 && V.corp.SpecDick === 1) { r.push(`It
- `:621` [模板碎片, 12 词, 149 字符] ); arc.FSGenderRadicalist += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } else if (V.corp.SpecBalls === -1) { r.push(
- `:627` [模板碎片, 6 词, 88 字符] ); } if ((V.corp.SpecGender === 2) || (V.seeDicks === 100)) { r.push(`It
- `:643` [散文, 5 词, 71 字符] ); } } else if (arc.FSGenderFundamentalist < 0) { r.push(
- `:675` [模板碎片, 8 词, 91 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecTrust > 3) { r.push(`It
- `:678` [模板碎片, 11 词, 147 字符] ); arc.FSPaternalist += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } if (V.corp.SpecCosmetics === 1) { r.push(
- `:703` [模板碎片, 14 词, 178 字符] ); arc.FSDegradationist = null; } } if (arcInfo.fsActive('FSDegradationist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecTrust < 3) { r.push(
- `:715` [模板碎片, 12 词, 148 字符] ); arc.FSDegradationist += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } else if (V.corp.SpecAmputee === 1) { r.push(
- `:741` [模板碎片, 8 词, 100 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecIntelligence === 1) { r.push(`It
- `:744` [模板碎片, 12 词, 162 字符] ); arc.FSIntellectualDependency += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecEducation === 0) { r.push(
- `:768` [模板碎片, 8 词, 100 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecIntelligence === 3) { r.push(`It
- `:771` [散文, 11 词, 158 字符] ); arc.FSSlaveProfessionalism += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } if (V.corp.SpecEducation > 1) { r.push(
- `:780` [模板碎片, 11 词, 152 字符] ); arc.FSSlaveProfessionalism += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } if (V.corp.SpecSexEd === 2) { r.push(
- `:835` [模板碎片, 8 词, 96 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecImplants === 1) { r.push(`It
- `:838` [模板碎片, 12 词, 158 字符] ); arc.FSTransformationFetishist += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } else if (V.corp.SpecImplants === 2) { r.push(
- `:871` [模板碎片, 8 词, 91 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecAge === 1) { r.push(`It
- `:887` [散文, 5 词, 74 字符] ); } } else if (arc.FSMaturityPreferentialist < 0) { r.push(
- `:890` [模板碎片, 14 词, 196 字符] ); arc.FSMaturityPreferentialist = null; } } if (arcInfo.fsActive('FSMaturityPreferentialist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecAge === 3) { r.push(
- `:919` [模板碎片, 8 词, 94 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecHeight === 1) { r.push(`It
- `:922` [模板碎片, 12 词, 153 字符] ); arc.FSPetiteAdmiration += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecHeight === 2) { r.push(
- `:946` [模板碎片, 8 词, 94 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecHeight === 5) { r.push(`It
- `:949` [模板碎片, 12 词, 160 字符] ); arc.FSStatuesqueGlorification += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecHeight === 4) { r.push(
- `:976` [模板碎片, 11 词, 131 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecInjection < 2) { if (V.corp.SpecWeight < 3) { r.push(`It
- `:995` [散文, 5 词, 68 字符] ); } } else if (arc.FSAssetExpansionist < 0) { r.push(
- `:998` [模板碎片, 14 词, 190 字符] ); arc.FSAssetExpansionist = null; } } if (arcInfo.fsActive('FSAssetExpansionist')) { if (V.corp.Incorporated === 1) { if (V.corp.SPecInjection === 4) { r.push(
- `:1009` [模板碎片, 12 词, 153 字符] ); arc.FSAssetExpansionist += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } else if (V.corp.SPecInjection === 3) { r.push(
- `:1035` [模板碎片, 8 词, 97 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecInjection === 5) { r.push(`It
- `:1038` [散文, 12 词, 144 字符] ); arc.FSPastoralist += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecMilk > 0) { r.push(
- `:1062` [模板碎片, 8 词, 97 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecInjection === 5) { r.push(`It
- `:1065` [模板碎片, 12 词, 148 字符] ); arc.FSCummunism += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecHormones === 2) { r.push(
- `:1071` [模板碎片, 8 词, 86 字符] ); } else if (V.corp.SpecDick === 1 && V.corp.SpecBalls === 1) { r.push(`It
- `:1088` [散文, 5 词, 67 字符] ); } } else if (arc.FSPhysicalIdealist < 0) { r.push(
- `:1091` [模板碎片, 14 词, 185 字符] ); arc.FSPhysicalIdealist = null; } } if (arcInfo.fsActive('FSPhysicalIdealist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecMuscle === 5) { r.push(
- `:1102` [散文, 12 词, 147 字符] ); arc.FSPhysicalIdealist += 1; App.Corporate.earnRevenue(corpBonus, 'foreign'); } else if (V.corp.SpecHeight > 3) { r.push(
- `:1127` [模板碎片, 8 词, 91 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecTrust > 3) { r.push(`It
- `:1130` [模板碎片, 12 词, 155 字符] ); arc.FSHedonisticDecadence += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecSexEd === 2) { r.push(
- `:1156` [模板碎片, 8 词, 91 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecAge === 3) { r.push(`It
- `:1174` [散文, 5 词, 69 字符] ); } } else if (arc.FSChattelReligionist < 0) { r.push(
- `:1177` [模板碎片, 14 词, 188 字符] ); arc.FSChattelReligionist = null; } } if (arcInfo.fsActive('FSChattelReligionist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecSexEd === 2) { r.push(
- `:1203` [散文, 5 词, 66 字符] ); } } else if (arc.FSRomanRevivalist < 0) { r.push(
- `:1206` [模板碎片, 14 词, 184 字符] ); arc.FSRomanRevivalist = null; } } if (arcInfo.fsActive('FSRomanRevivalist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecEducation > 0) { r.push(
- `:1233` [模板碎片, 8 词, 95 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecEducation > 0) { r.push(`It
- `:1249` [散文, 5 词, 66 字符] ); } } else if (arc.FSAztecRevivalist < 0) { r.push(
- `:1252` [模板碎片, 14 词, 183 字符] ); arc.FSAztecRevivalist = null; } } if (arcInfo.fsActive('FSAztecRevivalist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecAccent === 1) { r.push(
- `:1279` [模板碎片, 8 词, 94 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecAccent === 1) { r.push(`It
- `:1298` [模板碎片, 14 词, 179 字符] ); arc.FSEdoRevivalist = null; } } if (arcInfo.fsActive('FSEdoRevivalist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecAccent === 2) { r.push(
- `:1325` [模板碎片, 8 词, 96 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecDevotion === 5) { r.push(`It
- `:1328` [模板碎片, 12 词, 156 字符] ); arc.FSArabianRevivalist += 2; App.Corporate.earnRevenue(corpBonus * 2, 'foreign'); } else if (V.corp.SpecDevotion === 4) { r.push(
- `:1352` [模板碎片, 8 词, 100 字符] )) { if (V.corp.Incorporated === 1) { if (V.corp.SpecIntelligence === 3) { r.push(`It
- `:1368` [散文, 5 词, 71 字符] ); } } else if (arc.FSAntebellumRevivalist < 0) { r.push(
- `:1371` [模板碎片, 14 词, 194 字符] ); arc.FSAntebellumRevivalist = null; } } if (arcInfo.fsActive('FSAntebellumRevivalist')) { if (V.corp.Incorporated === 1) { if (V.corp.SpecEducation > 0) { r.push(
- `:1529` [散文, 6 词, 92 字符] ); V.peacekeepers.attitude = 100; repX(100, "peacekeepers"); } else { r.push(
- `:1533` [散文, 7 词, 89 字符] ); } V.menials += prisoners; } else if (V.peacekeepers.strength < 0) { r.push(
- `:1548` [散文, 8 词, 122 字符] ); V.peacekeepers.strength -= V.peacekeepers.undermining / 10000; if (V.peacekeepers.strength < 10) { r.push(
- `:1784` [模板碎片, 13 词, 198 字符] ); arc.FSRepopulationFocus = 5; return; } } else if (V.arcologies[0].FSRepopulationFocus > random(5, 60)) { if (validFSes.includes("FSRestart")) { r.push(
- `:1803` [模板碎片, 12 词, 199 字符] ); arc.FSGenderRadicalist = 5; return; } } if (V.arcologies[0].FSPaternalist > random(5, 60)) { if (validFSes.includes("FSDegradationist")) { r.push(
- `:1810` [模板碎片, 13 词, 196 字符] ); arc.FSDegradationist = 5; return; } } else if (V.arcologies[0].FSDegradationist > random(5, 60)) { if (validFSes.includes("FSPaternalist")) { r.push(
- `:1881` [模板碎片, 12 词, 198 字符] ); arc.FSSlimnessEnthusiast = 5; return; } } if (V.arcologies[0].FSPastoralist > random(5, 60)) { if (validFSes.includes("FSPastoralist")) { r.push(
- `:1888` [模板碎片, 13 词, 186 字符] ); arc.FSPastoralist = 5; return; } } else if (V.arcologies[0].FSCummunism > random(5, 60)) { if (validFSes.includes("FSCummunism")) { r.push(
- `:1894` [模板碎片, 12 词, 199 字符] ); arc.FSCummunism = 5; return; } } if (V.arcologies[0].FSPhysicalIdealist > random(5, 60)) { if (validFSes.includes("FSPhysicalIdealist")) { r.push(
- `:1944` [模板碎片, 43 词, 472 字符] ); arc.FSEdoRevivalist = 5; return; } } } } } /* AGENT ADOPTION*/ if (arc.government === "your agent") { const leader = App.currentAgent(i); const {he, his, himself, woman, him, hers} = getPronouns(leader); /** @type {Ar
- `:1961` [模板碎片, 16 词, 171 字符] }); } if ((leader.preg < -1 || (leader.ovaries === 0 && leader.mpreg !== 1)) && leader.genes === GenderGenes.FEMALE) { candidates.push({fs: "FSRestart", msg: 
- `:1964` [散文, 8 词, 90 字符] }); } if (leader.dick > 0) { candidates.push({fs: "FSGenderRadicalist", msg: 
- `:1980` [模板碎片, 10 词, 133 字符] }); } if (leader.behavioralFlaw === BehavioralFlaw.ARROGANT) { candidates.push({fs: "FSIntellectualDependency", msg: 
- `:1983` [模板碎片, 10 词, 135 字符] }); } if (leader.behavioralQuirk === BehavioralQuirk.INSECURE) { candidates.push({fs: "FSIntellectualDependency", msg: 
- `:1986` [散文, 8 词, 92 字符] }); } } if (leader.chem > 50) { candidates.push({fs: "FSBodyPurist", msg: 
- `:1990` [散文, 8 词, 108 字符] }); } if (leader.boobsImplant > 1000) { candidates.push({fs: "FSTransformationFetishist", msg: 
- `:1993` [散文, 8 词, 101 字符] }); } if (leader.actualAge <= 25) { candidates.push({fs: "FSYouthPreferentialist", msg: 
- `:1996` [散文, 8 词, 103 字符] }); } if (leader.actualAge > 35) { candidates.push({fs: "FSMaturityPreferentialist", msg: 
- `:1999` [模板碎片, 14 词, 181 字符] }); } if (leader.behavioralQuirk === BehavioralQuirk.INSECURE || leader.behavioralFlaw === BehavioralFlaw.ANOREXIC) { candidates.push({fs: "FSSlimnessEnthusiast", msg: 
- `:2002` [模板碎片, 10 词, 106 字符] }); } if (leader.fetish === Fetish.BOOBS) { candidates.push({fs: "FSAssetExpansionist", msg: 
- `:2008` [模板碎片, 10 词, 100 字符] }); } if (leader.fetish === Fetish.CUMSLUT) { candidates.push({fs: "FSCummunism", msg: 
- `:2011` [模板碎片, 10 词, 100 字符] }); } if (leader.fetish === Fetish.BOOBS) { candidates.push({fs: "FSPastoralist", msg: 
- `:2014` [模板碎片, 10 词, 125 字符] }); } if (leader.behavioralQuirk === BehavioralQuirk.FITNESS) { candidates.push({fs: "FSPhysicalIdealist", msg: 
- `:2017` [模板碎片, 10 词, 129 字符] }); } if (leader.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) { candidates.push({fs: "FSHedonisticDecadence", msg: 
- `:2020` [模板碎片, 12 词, 139 字符] }); } if (leader.fetish !== Fetish.NONE && leader.fetishStrength >= 100) { candidates.push({fs: "FSHedonisticDecadence", msg: 
- `:2023` [散文, 8 词, 102 字符] }); } if (leader.height >= 200) { candidates.push({fs: "FSStatuesqueGlorification", msg: 
- `:2026` [模板碎片, 12 词, 127 字符] }); } if (leader.height >= 170 && leader.fetish === Fetish.DOM) { candidates.push({fs: "FSPetiteAdmiration", msg: 
- `:2029` [模板碎片, 12 词, 133 字符] }); } if (leader.height < 160 && leader.fetish !== Fetish.SUBMISSIVE) { candidates.push({fs: "FSPetiteAdmiration", msg: 
- `:2037` [模板碎片, 12 词, 144 字符] }); } if (lover.assignment === Job.AGENTPARTNER && leader.relationship > 3) { candidates.push({fs: "FSEgyptianRevivalist", msg: 
- `:2047` [模板碎片, 9 词, 108 字符] }); } if (leader.nationality === "Chinese") { candidates.push({fs: "FSChineseRevivalist", msg: 
- `:2050` [模板碎片, 10 词, 106 字符] }); } else if (leader.nationality === "Japanese") { candidates.push({fs: "FSEdoRevivalist", msg: 
- `:2052` [模板碎片, 10 词, 107 字符] }); } else if (leader.nationality === "Mexican") { candidates.push({fs: "FSAztecRevivalist", msg: 
- `:2054` [模板碎片, 10 词, 113 字符] }); } else if (leader.nationality === "American") { candidates.push({fs: "FSAntebellumRevivalist", msg: 
- `:2056` [模板碎片, 10 词, 111 字符] }); } else if (leader.nationality === "Egyptian") { candidates.push({fs: "FSEgyptianRevivalist", msg: 
- `:2058` [散文, 14 词, 145 字符] }); } else if (["English", "French", "German", "Spanish"].includes(leader.nationality)) { candidates.push({fs: "FSNeoImperialist", msg: 
- `:2066` [模板碎片, 11 词, 118 字符] }); } const chosen = candidates.filter(c => validFSes.includes(c.fs)).random(); if (chosen) { r.push(
- `:2070` [模板碎片, 71 词, 616 字符] , chosen.msg); arc[chosen.fs] = 5; return; } } /* CROSS-FS ADOPTION */ /** Map from source to an array of destination FSes. On the destination side, order matters; adoption is attempted in sequence through the array. * I
- `:2085` [散文, 7 词, 91 字符] , }, [ // pick one at random { fs: "FSAztecRevivalist", msg: 
- `:2111` [模板碎片, 7 词, 121 字符]  }, { fs: "FSChineseRevivalist", prereqs: () => arc.FSSupremacistRace === "asian", msg: 
- `:2330` [散文, 7 词, 91 字符]  }, [ // pick one at random { fs: "FSPetiteAdmiration", msg: 
- `:2488` [模板碎片, 271 词, 2871 字符]  }, ]] ]); const validChoice = /** @param {crossFSDest} dest */ (dest) => validFSes.includes(dest.fs) && (!dest.prereqs || dest.prereqs()); const candidates = []; for (const [source, destArray] of crossFS) { if (arc[sour
- `:2582` [模板碎片, 12 词, 155 字符] ); } if (usableCandidates.length > 0) { const chosen = usableCandidates.random(); if (chosen.candidate === "FSSubjugationist") { r.push(
- `:2587` [模板碎片, 13 词, 167 字符] ); arc.FSSubjugationist = 5; arc.FSSubjugationistRace = chosen.arc2.FSSubjugationistRace; } else if (chosen.candidate === "FSSupremacist") { r.push(
- `:2591` [散文, 9 词, 116 字符] ); arc.FSSupremacist = 5; arc.FSSupremacistRace = chosen.arc2.FSSupremacistRace; } else { r.push(
- `:2641` [模板碎片, 10 词, 169 字符] ); arc.FSSupremacist = 5; arc.FSSupremacistRace = supremacistRace; return; } break; } case "FSGenderRadicalist": r.push(
- `:2649` [模板碎片, 6 词, 100 字符] ); arc.FSGenderRadicalist = 5; return; case "FSGenderFundamentalist": r.push(
- `:2653` [模板碎片, 6 词, 95 字符] ); arc.FSGenderFundamentalist = 5; return; case "FSPaternalist": r.push(
- `:2657` [模板碎片, 6 词, 89 字符] ); arc.FSPaternalist = 5; return; case "FSDegradationist": r.push(
- `:2661` [模板碎片, 6 词, 88 字符] ); arc.FSDegradationist = 5; return; case "FSBodyPurist": r.push(
- `:2665` [模板碎片, 6 词, 97 字符] ); arc.FSBodyPurist = 5; return; case "FSTransformationFetishist": r.push(
- `:2669` [模板碎片, 6 词, 107 字符] ); arc.FSTransformationFetishist = 5; return; case "FSYouthPreferentialist": r.push(
- `:2673` [模板碎片, 6 词, 107 字符] ); arc.FSYouthPreferentialist = 5; return; case "FSMaturityPreferentialist": r.push(
- `:2677` [模板碎片, 6 词, 105 字符] ); arc.FSMaturityPreferentialist = 5; return; case "FSSlimnessEnthusiast": r.push(
- `:2681` [模板碎片, 6 词, 99 字符] ); arc.FSSlimnessEnthusiast = 5; return; case "FSAssetExpansionist": r.push(
- `:2685` [模板碎片, 6 词, 92 字符] ); arc.FSAssetExpansionist = 5; return; case "FSPastoralist": r.push(
- `:2689` [模板碎片, 6 词, 91 字符] ); arc.FSPastoralist = 5; return; case "FSPhysicalIdealist": r.push(
- `:2693` [模板碎片, 6 词, 98 字符] ); arc.FSPhysicalIdealist = 5; return; case "FSChattelReligionist": r.push(
- `:2697` [模板碎片, 6 词, 97 字符] ); arc.FSChattelReligionist = 5; return; case "FSRomanRevivalist": r.push(
- `:2701` [模板碎片, 6 词, 94 字符] ); arc.FSRomanRevivalist = 5; return; case "FSAztecRevivalist": r.push(
- `:2705` [模板碎片, 6 词, 97 字符] ); arc.FSAztecRevivalist = 5; return; case "FSEgyptianRevivalist": r.push(
- `:2709` [模板碎片, 6 词, 95 字符] ); arc.FSEgyptianRevivalist = 5; return; case "FSEdoRevivalist": r.push(
- `:2713` [模板碎片, 6 词, 94 字符] ); arc.FSEdoRevivalist = 5; return; case "FSArabianRevivalist": r.push(
- `:2717` [模板碎片, 6 词, 98 字符] ); arc.FSArabianRevivalist = 5; return; case "FSChineseRevivalist": r.push(
- `:2721` [模板碎片, 6 词, 98 字符] ); arc.FSChineseRevivalist = 5; return; case "FSRepopulationFocus": r.push(
- `:2725` [模板碎片, 6 词, 88 字符] ); arc.FSRepopulationFocus = 5; return; case "FSRestart": r.push(
- `:2729` [模板碎片, 6 词, 90 字符] ); arc.FSRestart = 5; return; case "FSHedonisticDecadence": r.push(
- `:2733` [模板碎片, 6 词, 92 字符] ); arc.FSHedonisticDecadence = 5; return; case "FSCummunism": r.push(
- `:2737` [模板碎片, 6 词, 88 字符] ); arc.FSCummunism = 5; return; case "FSIncestFetishist": r.push(
- `:2741` [模板碎片, 6 词, 101 字符] ); arc.FSIncestFetishist = 5; return; case "FSIntellectualDependency": r.push(
- `:2745` [模板碎片, 6 词, 106 字符] ); arc.FSIntellectualDependency = 5; return; case "FSSlaveProfessionalism": r.push(
- `:2749` [模板碎片, 6 词, 100 字符] ); arc.FSSlaveProfessionalism = 5; return; case "FSPetiteAdmiration": r.push(
- `:2753` [模板碎片, 6 词, 103 字符] ); arc.FSPetiteAdmiration = 5; return; case "FSStatuesqueGlorification": r.push(
- `:2757` [模板碎片, 6 词, 101 字符] ); arc.FSStatuesqueGlorification = 5; return; case "FSNeoImperialist": r.push(
- `:2761` [模板碎片, 6 词, 98 字符] ); arc.FSNeoImperialist = 5; return; case "FSAntebellumRevivalist": r.push(

## `src/endWeek/economics/reputation.js` （2 条，195 字符）

- `:554` [散文, 16 词, 101 字符] Society favors the strong; your muscles help to <span class="green">improve</span> your public image.
- `:557` [散文, 16 词, 94 字符] Society abhors the weak; your lack of muscles <span class="red">mars</span> your public image.

## `src/endWeek/endWeekUtils.js` （1 条，434 字符）

- `:11` [模板碎片, 56 词, 434 字符]  in slave) { slave.fetishChanged = 1; } }; /** * Make a report slave proxy. This binds extra temporary data to a specific slave as she runs through all the SA reports. * Use the {FC.ReportSlave} type to denote that your 

## `src/endWeek/events/death.js` （3 条，327 字符）

- `:170` [模板碎片, 10 词, 111 字符] ); } } else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) { r.push(
- `:191` [模板碎片, 9 词, 118 字符] ); } } break; } case "lowHealth": { if (slave.assignment === Job.ARCADE) { r.push(
- `:199` [模板碎片, 8 词, 98 字符] ); } else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) { r.push(

## `src/endWeek/events/expire.js` （2 条，141 字符）

- `:122` [散文, 14 词, 81 字符] You purchased $his indenture contract, making $him yours for as long as it lasts.
- `:175` [散文, 11 词, 60 字符] $He put $himself up as collateral at a poker game, and lost.

## `src/endWeek/events/retire.js` （1 条，197 字符）

- `:163` [模板碎片, 38 词, 197 字符] The ring ${he} wore when ${he} was your slave ${wife} is nowhere to be seen; ${he}'s likely taken it with ${him} to either try and pawn or to dispose of. It doesn't matter: you can always get more.

## `src/endWeek/facilityLeaderSex.js` （1 条，284 字符）

- `:58` [模板碎片, 38 词, 284 字符] s spouse } // only the warden or a non-frigid stewardess will routinely rape frigid/unhappy slaves if (horny(emp) || fl.assignment === Job.WARDEN || (fl.assignment === Job.STEWARD && S.Stewardess.energy > 20)) { if (App.

## `src/endWeek/healthFunctions.js` （3 条，1243 字符）

- `:37` [模板碎片, 143 词, 1056 字符] s ability to resist the player, increasing devotion and fear. Health The aggregate of condition, short term damage and long term damage to provide an indication of the current overall state of the slave. The slave will d
- `:161` [模板碎片, 13 词, 93 字符]  ${He} has come down with <span class="health dec">${addA(sicknessDegree[H.illness])}.</span>
- `:201` [模板碎片, 13 词, 94 字符]  ${He} has <span class="health dec">caught ${addA(sicknessDegree[H.illness])}</span> from you.

## `src/endWeek/nextWeek/nextWeek.js` （1 条，112 字符）

- `:575` [散文, 18 词, 112 字符] ) { // executing this between DOM loads still picks up the "temporary-images" tag of the event passages, so we

## `src/endWeek/player/playerReportUtils.js` （5 条，386 字符）

- `:95` [散文, 7 词, 78 字符] ; } } else if (oldCupSize >= 800) { if (PC.boobs >= 1000) { outcome = 
- `:99` [散文, 7 词, 77 字符] ; } } else if (oldCupSize >= 650) { if (PC.boobs >= 800) { outcome = 
- `:103` [散文, 7 词, 77 字符] ; } } else if (oldCupSize >= 500) { if (PC.boobs >= 650) { outcome = 
- `:107` [散文, 7 词, 77 字符] ; } } else if (oldCupSize >= 400) { if (PC.boobs >= 500) { outcome = 
- `:111` [散文, 7 词, 77 字符] ; } } else if (oldCupSize >= 300) { if (PC.boobs >= 400) { outcome = 

## `src/endWeek/player/prHealth.js` （4 条，171 字符）

- `:266` [散文, 8 词, 40 字符] you are in <span class="red">poor health
- `:268` [散文, 8 词, 46 字符] you are in <span class="yellow">average health
- `:270` [散文, 8 词, 42 字符] you are in <span class="green">good health
- `:272` [散文, 8 词, 43 字符] you are in <span class="green">great health

## `src/endWeek/player/prInflation.js` （27 条，3143 字符）

- `:117` [模板碎片, 5 词, 57 字符] ; } else if (PC.inflation === 2) { distensionTerm = 
- `:125` [散文, 10 词, 110 字符] ; } switch (PC.inflationType) { case InflationLiquid.WATER: case InflationLiquid.URINE: r.push(
- `:131` [模板碎片, 10 词, 119 字符] ); if (PC.inflation === 3) { healthDamage(PC, 10); } break; case InflationLiquid.APHRO: r.push(
- `:141` [模板碎片, 6 词, 74 字符] ); } r.push(stateTerm); if (PC.inflation === 3) { r.push(
- `:145` [模板碎片, 7 词, 79 字符] ); healthDamage(PC, 10); } else if (PC.inflation === 2) { r.push(
- `:153` [散文, 9 词, 92 字符] ); PC.energy += 5 * PC.inflation; } else if (canAchieveErection(PC)) { r.push(
- `:158` [模板碎片, 5 词, 101 字符] ); } if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) { r.push(
- `:161` [模板碎片, 30 词, 352 字符] ); healthDamage(PC, 5); } PC.chem += 2 * PC.inflation; if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) < PC.hormoneBalance && PC.lactation === 0) { PC.inappropriateLactation = 1; } if (PC.addict > 0) { PC.addic
- `:171` [模板碎片, 10 词, 118 字符] ); PC.addict = 1; } break; case InflationLiquid.MILK: if (PC.inflationMethod === 1) { r.push(
- `:181` [散文, 9 词, 109 字符] ); cow.lactationDuration = 2; cow.boobs -= cow.boobsMilk; cow.boobsMilk = 0; } r.push(
- `:186` [模板碎片, 13 词, 154 字符] ); if (PC.inflation === 3) { healthDamage(PC, 10); } break; case InflationLiquid.CUM: if (PC.inflationMethod === 1) { r.push(
- `:199` [模板碎片, 10 词, 118 字符] ); if (PC.inflation === 3) { healthDamage(PC, 10); } break; case InflationLiquid.FOOD: r.push(
- `:207` [模板碎片, 7 词, 79 字符] ); healthDamage(PC, 10); } else if (PC.inflation === 2) { r.push(
- `:210` [散文, 9 词, 94 字符] ); // gender overhaul stuff if (PC.vagina >= 0) { // female appearance r.push(
- `:219` [模板碎片, 12 词, 143 字符] ); } break; } } function foodMeansFat() { if (PC.inflationType === InflationLiquid.MILK) { if (PC.weight < 200) { r.push(
- `:228` [模板碎片, 13 词, 191 字符] ); PC.weight += 2; if (PC.weightDirection === 1) { PC.weight += 2; } } if (jsRandom(1, 100) > 50 / gigantomastiaMod && boobSize < 3000 * gigantomastiaMod) { r.push(
- `:235` [模板碎片, 8 词, 139 字符] ); PC.boobs += 200; } if (jsRandom(1, 100) > (50 / rearQuirkDivider) && buttSize < 7 + ((7 / 2) * rearLipedemaMod)) { r.push(
- `:239` [模板碎片, 12 词, 121 字符] ); PC.butt += 1; } } else if (PC.inflationType === InflationLiquid.FOOD) { if (PC.weight < 200) { r.push(
- `:244` [模板碎片, 13 词, 191 字符] ); PC.weight += 4; if (PC.weightDirection === 1) { PC.weight += 2; } } if (jsRandom(1, 100) > 50 / gigantomastiaMod && boobSize < 3000 * gigantomastiaMod) { r.push(
- `:251` [模板碎片, 8 词, 139 字符] ); PC.boobs += 200; } if (jsRandom(1, 100) > (50 / rearQuirkDivider) && buttSize < 7 + ((7 / 2) * rearLipedemaMod)) { r.push(
- `:255` [模板碎片, 11 词, 158 字符] ); PC.butt += 1; } } } function cervixImplantFluidConversion() { if (PC.inflationMethod === 2 && PC.cervixImplantTarget !== "none") { r.push(
- `:263` [模板碎片, 5 词, 57 字符] ); if (PC.cervixImplantTarget === "all") { r.push(
- `:265` [模板碎片, 6 词, 64 字符] ); } else if (PC.cervixImplantTarget === "TnA") { r.push(
- `:267` [模板碎片, 6 词, 67 字符] ); } else if (PC.cervixImplantTarget === "mombod") { r.push(
- `:269` [模板碎片, 6 词, 72 字符] ); } else if (PC.cervixImplantTarget === "bottomHeavy") { r.push(
- `:271` [模板碎片, 6 词, 73 字符] ); } else if (PC.cervixImplantTarget === "boobsImplant") { r.push(
- `:273` [模板碎片, 6 词, 72 字符] ); } else if (PC.cervixImplantTarget === "buttImplant") { r.push(

## `src/endWeek/player/prLongTermEffects.js` （43 条，19082 字符）

- `:170` [散文, 10 词, 113 字符] ); PC.boobsImplant += 50; PC.boobs += 50; effect = random(1, 10); if (PC.boobs > 50000) { r.push(
- `:175` [模板碎片, 10 词, 119 字符] ); PC.boobs -= 100; PC.boobsImplant -= 100; } else if (PC.boobsImplant > 25000 && effect >= 2) { r.push(
- `:179` [模板碎片, 8 词, 96 字符] ); healthDamage(PC, 20); } else if (PC.boobsImplant > 15000 && effect >= 3) { r.push(
- `:182` [模板碎片, 8 词, 96 字符] ); healthDamage(PC, 10); } else if (PC.boobsImplant > 10000 && effect >= 4) { r.push(
- `:185` [模板碎片, 8 词, 95 字符] ); healthDamage(PC, 10); } else if (PC.boobsImplant > 8000 && effect >= 5) { r.push(
- `:188` [模板碎片, 8 词, 95 字符] ); healthDamage(PC, 10); } else if (PC.boobsImplant > 6000 && effect >= 6) { r.push(
- `:191` [模板碎片, 8 词, 95 字符] ); healthDamage(PC, 10); } else if (PC.boobsImplant > 4500 && effect >= 7) { r.push(
- `:194` [模板碎片, 8 词, 95 字符] ); healthDamage(PC, 10); } else if (PC.boobsImplant > 3000 && effect >= 8) { r.push(
- `:197` [模板碎片, 8 词, 94 字符] ); healthDamage(PC, 7); } else if (PC.boobsImplant > 2000 && effect >= 9) { r.push(
- `:200` [模板碎片, 8 词, 93 字符] ); healthDamage(PC, 5); } else if (PC.boobsImplant > 1000 && effect > 9) { r.push(
- `:203` [模板碎片, 21 词, 183 字符] ); healthDamage(PC, 3); } } if (PC.boobsImplant >= PC.boobs + PC.boobsMilk && PC.boobsImplant > 0) { /* catch in case breast implants get larger than boobs */ r.push(
- `:209` [模板碎片, 52 词, 660 字符] ); PC.boobs = PC.boobsImplant + PC.boobsMilk + 10; } else if (PC.boobsImplant > 1000) { if (PC.boobs - PC.boobsImplant < 1000) { if (random(1, 100) > 60 - rapidCellGrowthMod) { implantsSwellBoobs = 1; } } } else if (PC.b
- `:234` [模板碎片, 7 词, 82 字符] ); } PC.boobs += 50; } if (PC.buttImplantType === "string") { r.push(
- `:239` [模板碎片, 12 词, 121 字符] ); PC.buttImplant += .25; PC.butt += .25; if (PC.butt + PC.buttImplant > 10 && PC.buttImplant > 1) { r.push(
- `:243` [模板碎片, 11 词, 132 字符] ); PC.butt -= 1; PC.buttImplant -= 1; } effect = random(1, 8); if (PC.buttImplant > 7 && effect >= 2) { r.push(
- `:249` [模板碎片, 8 词, 91 字符] ); healthDamage(PC, 20); } else if (PC.buttImplant > 6 && effect >= 2) { r.push(
- `:252` [模板碎片, 8 词, 91 字符] ); healthDamage(PC, 20); } else if (PC.buttImplant > 5 && effect >= 3) { r.push(
- `:255` [模板碎片, 8 词, 91 字符] ); healthDamage(PC, 10); } else if (PC.buttImplant > 4 && effect >= 4) { r.push(
- `:258` [模板碎片, 8 词, 91 字符] ); healthDamage(PC, 10); } else if (PC.buttImplant > 3 && effect >= 5) { r.push(
- `:261` [模板碎片, 8 词, 90 字符] ); healthDamage(PC, 5); } else if (PC.buttImplant > 2 && effect >= 6) { r.push(
- `:264` [模板碎片, 8 词, 90 字符] ); healthDamage(PC, 5); } else if (PC.buttImplant > 1 && effect >= 7) { r.push(
- `:267` [模板碎片, 8 词, 89 字符] ); healthDamage(PC, 3); } else if (PC.buttImplant > 0 && effect > 7) { r.push(
- `:270` [模板碎片, 144 词, 1473 字符] ); healthDamage(PC, 3); } } } function hormoneBalance() { const selfManufactured = V.consumerDrugs; const hormonePower = selfManufactured ? V.hormoneUpgradePower : 1; // Prescribed ones are better to match their base pri
- `:317` [模板碎片, 122 词, 1192 字符] ); } } /* NCS helps primary sexual maturity */ if (PC.geneMods.NCS === 1) { if (PC.genes === GenderGenes.FEMALE && PC.hormoneBalance > 0 && PC.pubertyXX === 0) { PC.hormoneBalance = Math.clamp(PC.hormoneBalance * 1.5, -4
- `:349` [模板碎片, 352 词, 3861 字符] ); PC.energy--; } if (PC.hormoneBalance > 0) { PC.hormoneBalance -= 5; } else if (PC.hormoneBalance < 0) { PC.hormoneBalance += 5; } } if (PC.genes === GenderGenes.FEMALE) { if ((PC.ovaries === 1 || PC.mpreg === 1) && PC
- `:455` [模板碎片, 9 词, 114 字符] ); if (App.Medicine.fleshSize(PC, 'boobs') < 400 * gigantomastiaMod && random(1, 100) < 30) { r.push(
- `:457` [模板碎片, 8 词, 125 字符] ); PC.boobs += 50; } if (PC.hips < 2 && random(1, 100) < 10 * uterineHypersensitivityMod) { r.push(
- `:461` [模板碎片, 8 词, 112 字符] ); PC.hips += 1; } if (PC.butt < 4 && random(1, 100) < 10 + (5 * rearQuirk)) { r.push(
- `:579` [模板碎片, 46 词, 610 字符] ); } } if (PC.geneticQuirks.gigantomastia === 3 && random(1, 100) < PC.hormoneBalance) { PC.geneticQuirks.gigantomastia = 2; } if (PC.geneticQuirks.macromastia === 3 && random(1, 100) < PC.hormoneBalance) { PC.geneticQui
- `:595` [模板碎片, 25 词, 265 字符] ); PC.energy++; } } } if (PC.balls > 0 && PC.ballType !== "sterile") { if (PC.pubertyXY === 0) { if (PC.physicalAge >= PC.pubertyAgeXY) { PC.pubertyXY = 1; if (PC.energy.isBetween(0, 41)) { PC.energy += 20; } r.push(
- `:616` [模板碎片, 26 词, 336 字符] ); } if (PC.geneticQuirks.galactorrhea === 3) { PC.geneticQuirks.galactorrhea = 2; if (random(1, 100) < PC.hormoneBalance && PC.lactation === 0) { PC.inappropriateLactation = 1; } } } else if (PC.physicalAge >= PC.pubert
- `:626` [模板碎片, 28 词, 280 字符] ); PC.energy++; } } } } function period() { // TODO: progenitor mod causes periods to be heavy. if ((V.PC.ovaries === 1 && V.PC.vagina >= 0) || V.PC.mpreg === 1) { if (isMenstruating(V.PC)) { if (!fertKnown(V.PC) && V.PC
- `:638` [模板碎片, 6 词, 60 字符] ); if (PC.genes === GenderGenes.FEMALE) { r.push(
- `:652` [模板碎片, 259 词, 2842 字符] ); } } } } function bellySagging() { if (PC.belly >= 1000000) { if (PC.bellySag < 50) { PC.bellySag += 1; if (PC.preg > 0) { PC.bellySagPreg += 1; } } else if (PC.preg > 0 && PC.bellySagPreg < 50) { PC.bellySagPreg += 1;
- `:779` [散文, 8 词, 116 字符] ); bellySagReduction = 0.5; } } else if (PC.muscles >= 30) { if (random(1, 100) > 20) { r.push(
- `:788` [散文, 8 词, 122 字符] ); } bellySagReduction = 0.4; } } else if (PC.muscles >= 5) { if (random(1, 100) > 40) { r.push(
- `:798` [散文, 5 词, 101 字符] ); } bellySagReduction = 0.3; } } else { if (random(1, 100) > 60) { r.push(
- `:808` [模板碎片, 43 词, 493 字符] ); } bellySagReduction = 0.2; } } PC.bellySag -= bellySagReduction; PC.bellySagPreg -= bellySagReduction; PC.bellySag = Math.max(0, PC.bellySag); PC.bellySagPreg = Math.max(0, PC.bellySagPreg); } } /** * @param {FC.Playe
- `:827` [模板碎片, 72 词, 739 字符] ); PC.energy = oldEnergy + maxEnergyGain; } } function mainLaborTriggers() { if (PC.pregControl !== GestationDrug.LABOR) { if (WombBirthReady(PC, PC.pregData.normalBirth * 1.075) > 0) { // check for really ready fetuses 
- `:849` [模板碎片, 180 词, 2083 字符] ); } } /* if (V.dangerousPregnancy === 1 && !isInLabor(PC)) { let miscarriage = 0; if ((PC.pregAdaptation < 500) || (PC.preg > slave.pregData.normalBirth / 2 && PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramni
- `:910` [散文, 11 词, 134 字符] ); TerminatePregnancy(PC); actX(PC, "abortions"); if (PC.abortionTat > -1) { PC.abortionTat++; r.push(
- `:915` [模板碎片, 99 词, 1141 字符] ); cashX(forceNeg(V.modCost), "slaveMod", PC); } miscarriage = 1; } } } if (V.seeExtreme === 1) { if (miscarriage !== 1 && PC.bellyPreg >= 100000 && PC.geneMods.rapidCellGrowth !== 1) { // If she can't relieve the pressu
- `:949` [模板碎片, 5 词, 81 字符] ); if (PC.geneticQuirks.uterineHypersensitivity === 2) { r.push(

## `src/endWeek/player/prLongTermPhysicalEffects.js` （16 条，5504 字符）

- `:559` [模板碎片, 89 词, 667 字符] s effect on ovaryAge PC.ovaryAge += 5; // Since we are using .physicalAge, we need to manipulate things to prevent the possibility of pregnancy. } } } } function NCSEffects() { // NCS youthening and shrinkage of giant or
- `:930` [模板碎片, 23 词, 261 字符] ); } PC.lactationDuration = 2; cashX(milkSale, "personalBusiness"); } if (PC.lactation === 1) { if (PC.boobsMilk > 0) { const milkToFleshRatio = PC.boobsMilk / App.Medicine.fleshSize(PC, 'boobs'); if (milkToFleshRatio > 
- `:939` [散文, 6 词, 83 字符] ); healthDamage(PC, 20); } else if (milkToFleshRatio > 0.5) { r.push(
- `:945` [模板碎片, 11 词, 154 字符] ); } } if (PC.lactationDuration === 0) { if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) <= PC.lactationAdaptation) { r.push(
- `:952` [散文, 17 词, 177 字符] ); } PC.boobsMilk = Math.round(PC.boobsMilk / 2); PC.boobs -= PC.boobsMilk; PC.lactationDuration = 1; } else { if (PC.boobsMilk > 0) { r.push(
- `:961` [模板碎片, 60 词, 599 字符] ); } PC.boobs -= PC.boobsMilk; PC.boobsMilk = 0; PC.lactation = 0; } } } if (PC.lactation > 0 && PC.geneMods.livestock === 1 && PC.lactationAdaptation < 200) { PC.lactationAdaptation = Math.min(PC.lactationAdaptation + 4
- `:979` [模板碎片, 11 词, 112 字符] ); PC.boobShape = BreastShape.TORPEDO; } else if (PC.boobShape !== BreastShape.SAGGY) { r.push(
- `:982` [模板碎片, 23 词, 252 字符] ); PC.boobShape = BreastShape.SAGGY; } } } else if (PC.boobsImplant / PC.boobs >= .90 && PC.boobs > 2000 && ![BreastShape.SAGGY, BreastShape.DOWNWARD, BreastShape.SPHERICAL].includes(PC.boobShape) && random(1, 100) > 70)
- `:987` [模板碎片, 85 词, 1087 字符] ); PC.boobShape = BreastShape.SPHERICAL; } } // Oversized breast shrinkage let triggerSize; if (V.oversizedBoobShrinkage === 2) { triggerSize = 50000; } else if (V.oversizedBoobShrinkage === 1) { if (PC.physicalAge <= 12
- `:1020` [模板碎片, 12 词, 156 字符] ); PC.boobs -= 50 / Math.floor(gigantomastiaMod); } if (PC.geneMods.NCS === 1 && random(1, 100) > 50 * gigantomastiaMod) { r.push(
- `:1024` [模板碎片, 19 词, 203 字符] ); PC.boobs -= Math.round(boobSize * .1); } } } } } // boobs size nipple effects if (PC.nipples === NippleShape.FUCKABLE && (PC.boobs - PC.boobsImplant < 500)) { r.push(
- `:1033` [模板碎片, 15 词, 134 字符] ); PC.nipples = NippleShape.HUGE; } else if (PC.nipples === NippleShape.FLAT && (PC.boobsImplant / PC.boobs < 0.75)) { r.push(
- `:1036` [模板碎片, 33 词, 282 字符] ); PC.nipples = NippleShape.HUGE; } else if (PC.boobShape === BreastShape.SPHERICAL && PC.nipples !== NippleShape.FLAT && PC.lactation === 0 && PC.piercing.nipple.weight === 0) { // Lactation and piercings discourage fla
- `:1039` [模板碎片, 87 词, 1031 字符] ); PC.nipples = NippleShape.FLAT; } } function bellyEffects() { if (PC.pregAdaptation > 40 && (PC.belly < 5000 && PC.preg < 1 && PC.pregWeek === 0) && PC.geneticQuirks.uterineHypersensitivity !== 2 && PC.geneMods.livesto
- `:1071` [模板碎片, 13 词, 158 字符] ); PC.boobsImplant -= 1000; PC.boobs -= 1000; } else if (PC.boobsImplantType === "advanced fillable" && PC.boobsImplant >= 10500) { r.push(
- `:1075` [模板碎片, 12 词, 148 字符] ); PC.boobsImplant -= 1000; PC.boobs -= 1000; } else if (PC.boobsImplantType === "fillable" && PC.boobsImplant >= 2050) { r.push(

## `src/endWeek/player/prPregnancy.js` （1 条，86 字符）

- `:502` [模板碎片, 5 词, 86 字符] ) && (s.race !== V.arcologies[0].FSSupremacistRace)) || (FutureSocieties.isActive(

## `src/endWeek/reports/brothelReport.js` （9 条，831 字符）

- `:168` [散文, 10 词, 58 字符] $He is a famed Free Cities whore, and commands top prices.
- `:170` [散文, 10 词, 55 字符] $He is a famed Free Cities slut, and can please anyone.
- `:172` [散文, 11 词, 58 字符] $He is remembered for winning best in show as a dairy cow.
- `:207` [散文, 10 词, 59 字符] $He is remembered for winning best in show as a cockmilker.
- `:213` [模板碎片, 13 词, 163 字符] ); } } else { if (((slave.balls > 5) && (slave.dick !== 0)) || ((slave.balls > 4) && (slave.dick !== 0) && (slave.prostate > 1))) { r.push(
- `:225` [模板碎片, 18 词, 175 字符] ); } } } } else if (slave.prestigeDesc ==="$He is remembered for winning best in show as a breeder.") { if (slave.bellyPreg >= 5000) { r.push(
- `:235` [模板碎片, 6 词, 78 字符] ); if (slave.pregKnown === 1 && slave.bellyPreg < 1500) { r.push(
- `:237` [模板碎片, 7 词, 85 字符] ); } else if (slave.pregKnown === 1 && slave.bellyPreg < 5000) { r.push(
- `:418` [模板碎片, 8 词, 100 字符] ], "p", ["indent"]); if (V.brothelDecoration !== "standard") { App.Events.addNode(afterFrag, [

## `src/endWeek/reports/clinicReport.js` （5 条，286 字符）

- `:122` [散文, 10 词, 58 字符] $He is a famed Free Cities whore, and commands top prices.
- `:126` [散文, 10 词, 55 字符] $He is a famed Free Cities slut, and can please anyone.
- `:130` [散文, 10 词, 59 字符] $He is remembered for winning best in show as a cockmilker.
- `:156` [散文, 11 词, 58 字符] $He is remembered for winning best in show as a dairy cow.
- `:172` [散文, 10 词, 56 字符] $He is remembered for winning best in show as a breeder.

## `src/endWeek/reports/dairyReport.js` （9 条，1674 字符）

- `:243` [模板碎片, 9 词, 121 字符] , S.Milkmaid, 3)); } if (S.Milkmaid.sexualQuirk === SexualQuirk.CARING) { V.milkmaidTrustBonus++; r.push(`${He}
- `:247` [模板碎片, 7 词, 106 字符] ); } if (S.Milkmaid.behavioralQuirk === BehavioralQuirk.FUNNY) { V.milkmaidTrustBonus++; r.push(
- `:300` [散文, 6 词, 77 字符] ); slave.devotion += 3; slave.trust += 3; } else { r.push(
- `:304` [模板碎片, 25 词, 232 字符] ); } } if (slave.prestigeDesc ==="$He is remembered for winning best in show as a cockmilker.") { if ((slave.balls > 6 && slave.dick !== 0) || (slave.balls > 4 && slave.dick !== 0 && slave.prostate > 1)) { r.push(
- `:309` [散文, 6 词, 77 字符] ); slave.devotion += 3; slave.trust += 3; } else { r.push(
- `:1037` [模板碎片, 35 词, 417 字符] )) { cashValue = seed * (random(25, 35) + Math.trunc(V.arcologies[0].FSPastoralist / 10)); } else { cashValue = seed * random(25, 35); } cashX(cashValue, "menialBioreactors"); seed = (BF.XX.femCum * V.bioreactorsXX) + (B
- `:1048` [散文, 36 词, 392 字符] )) { cashValue = seed * (random(25, 35) + Math.trunc(V.arcologies[0].FSPastoralist / 10)); } else { cashValue = seed * random(25, 35); } cashX(cashValue, "menialBioreactors"); seed = (BF.XX.milk * V.bioreactorsXX) + (BF.
- `:1057` [模板碎片, 12 词, 162 字符] ) && V.arcologies[0].FSPastoralistLaw === 1) { cashValue = seed * (13 + Math.trunc(V.arcologies[0].FSPastoralist / 30)); } else if (FutureSocieties.isActive(
- `:1113` [模板碎片, 9 词, 90 字符] ); } else if (horrified.length > 0) { const {he} = getPronouns(horrified[0]); r.push(

## `src/endWeek/reports/masterSuiteReport.js` （7 条，462 字符）

- `:20` [散文, 21 词, 117 字符] You bankrupted and enslaved $him in revenge for $his part in the attack on your arcology by the Daughters of Liberty.
- `:29` [散文, 10 词, 58 字符] $He is a famed Free Cities whore, and commands top prices.
- `:37` [散文, 10 词, 55 字符] $He is a famed Free Cities slut, and can please anyone.
- `:40` [散文, 10 词, 59 字符] $He is remembered for winning best in show as a cockmilker.
- `:73` [散文, 11 词, 58 字符] $He is remembered for winning best in show as a dairy cow.
- `:84` [散文, 10 词, 56 字符] $He is remembered for winning best in show as a breeder.
- `:107` [散文, 10 词, 59 字符] $He is remembered for winning best in show as a cockmilker.

## `src/endWeek/reports/penthouseReport.js` （8 条，2541 字符）

- `:479` [模板碎片, 25 词, 300 字符] ); } // TODO: flaw specific sex acts SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2)); } else if (headGirlsTraining === "soften") { effectiveness -= (slave.intelligence + slave.intelligenceI
- `:486` [散文, 6 词, 72 字符] ); if (slave.training > 150) { slave.training = 0; r.push(
- `:504` [模板碎片, 48 词, 540 字符] ); skillIncrease += random(1, 6); if (slave.balls > 0) { if (slave.dick > 0 && slave.chastityPenis > 0) { seX(S.HeadGirl, 'oral', slave, 'penetrative', Math.trunc(sexAmount / 2)); } else if (canDoVaginal(slave)) { seX(S.
- `:532` [模板碎片, 28 词, 346 字符] ); skillIncrease += random(1, 6); if (canPenetrateAny(slave) && canDoAnal(S.HeadGirl)) { seX(S.HeadGirl, 'anal', slave, 'penetrative', Math.trunc(sexAmount / 2)); if (slave.dick > 0) { tryKnockMeUp(S.HeadGirl, 0, 1, slav
- `:550` [散文, 12 词, 128 字符] , jsRandom(sexAmount, sexAmount + 4)); const maxIncrease = S.HeadGirl.skill.anal - slave.skill.anal; slaveSkillIncrease(
- `:575` [散文, 12 词, 134 字符] , jsRandom(sexAmount, sexAmount + 4)); const maxIncrease = S.HeadGirl.skill.vaginal - slave.skill.vaginal; slaveSkillIncrease(
- `:586` [模板碎片, 28 词, 356 字符] ); skillIncrease += random(1, 6); seX(S.HeadGirl, 'vaginal', slave, 'penetrative', sexAmount + 4); if (canPenetrate(slave)) { tryKnockMeUp(S.HeadGirl, sexAmount + 10, 0, slave); } } else if (S.HeadGirl.anus > 0 && canDoA
- `:654` [模板碎片, 75 词, 665 字符] ) || SlaveStatsChecker.modScore(slave).total < 13)) { piercingCheck(); } } App.Events.addNode(el, r, "div", "indent"); return el; /** * Gives a back a clone with RA applied to it. The original is not modified. * Call and

## `src/endWeek/reports/personalAttention.js` （125 条，16243 字符）

- `:2163` [模板碎片, 12 词, 117 字符] ); if (App.EndWeek.saVars.slaveTortured === "broken") { if (slave.fetish !== Fetish.MINDBROKEN) { r.push(
- `:2168` [模板碎片, 13 词, 141 字符] ); if (slave.kindness) { slave.kindness = 0; } } } else if (App.EndWeek.saVars.slaveTortured === "mute") { r.push(
- `:2174` [模板碎片, 9 词, 82 字符] ); } else if (App.EndWeek.saVars.slaveTortured === "self hating") { r.push(
- `:2178` [模板碎片, 17 词, 170 字符] ); slave.devotion += 5; slave.trust -= 1; } else if (App.EndWeek.saVars.slaveTortured === "fetish") { if (slave.fetish !== Fetish.MASOCHIST) { r.push(
- `:2187` [散文, 5 词, 67 字符] ); if (slave.fetishStrength > random(80, 180)) { r.push(
- `:2227` [散文, 7 词, 102 字符] ); } if (FSApproves) { if (FutureSocieties.isActive('FSHedonisticDecadence')) { r.push(
- `:2231` [模板碎片, 70 词, 685 字符] ); FutureSocieties.Change("Hedonistic", 2); } } break; } case "ravish": { // make sure these clear the slave's .need and make sure anaphrodisiacs can be used in place of this! const tinyDick = canAchieveErection(V.PC) &&
- `:2242` [散文, 8 词, 70 字符] ); if (V.seeExtreme) { r.push(App.UI.DOM.makeElement("span", 
- `:2245` [散文, 7 词, 59 字符] ); } else { r.push(App.UI.DOM.makeElement("span", 
- `:2250` [模板碎片, 14 词, 162 字符] ); healthDamage(slave, 70); if (slave.fetish === Fetish.MASOCHIST && slave.devotion > 20) { slave.trust -= 10; slave.devotion += 2; r.push(
- `:2266` [散文, 6 词, 68 字符] ); } seX(slave, holeCheck, V.PC, "penetrative"); r.push(
- `:2269` [模板碎片, 12 词, 113 字符] ); if (holeCheck === "vaginal") { if (slave.vagina === 0) { r.push(App.UI.DOM.makeElement("span", 
- `:2272` [散文, 9 词, 100 字符] , ["virginity", "loss"])); slave.vagina = 6; } else if (slave.vagina < 6) { r.push(
- `:2280` [模板碎片, 13 词, 122 字符] ); } } else if (holeCheck === "anal") { if (slave.anus === 0) { r.push(App.UI.DOM.makeElement("span", 
- `:2304` [模板碎片, 9 词, 92 字符] ); aborted = true; } else if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:2313` [模板碎片, 7 词, 88 字符] , ["miscarriage"])); if (slave.sexualFlaw === SexualFlaw.BREEDER) { r.push(
- `:2320` [散文, 5 词, 82 字符] , ["mindbreak"])); applyMindbroken(slave); } else { r.push(
- `:2323` [散文, 6 词, 88 字符] ); slave.devotion -= 25 * slave.pregType; } } else { r.push(
- `:2343` [散文, 7 词, 101 字符] ); cashX(forceNeg(V.modCost), "slaveMod", slave); } } } } else { r.push(
- `:2360` [模板碎片, 6 词, 67 字符] ); } if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:2377` [模板碎片, 13 词, 154 字符] ); slave.devotion -= 8; slave.trust -= 8; } } else if (slave.devotion < -20 && slave.trust < -20) { if (bigDick) { r.push(
- `:2387` [散文, 6 词, 81 字符] ); slave.devotion += 1; slave.trust -= 8; } else { r.push(
- `:2395` [散文, 9 词, 109 字符] ); slave.devotion -= 8; slave.trust -= 8; } } else if (slave.energy > 95) { r.push(
- `:2416` [散文, 14 词, 154 字符] ); slave.energy = Math.clamp(slave.energy + 2, 0, 100); slave.devotion += 3; slave.trust += 5; } else if (tinyDick) { r.push(
- `:2425` [模板碎片, 12 词, 141 字符] ); slave.devotion += 1; slave.trust += 3; } else if (bigDick && slave.sexualQuirk !== SexualQuirk.SIZEQUEEN) { r.push(
- `:2436` [散文, 10 词, 115 字符] ); slave.devotion += 2; } } else if (slave.trust > 20) { if (slave.energy > 80) { r.push(
- `:2447` [散文, 14 词, 154 字符] ); slave.energy = Math.clamp(slave.energy + 2, 0, 100); slave.devotion += 2; slave.trust += 2; } else if (tinyDick) { r.push(
- `:2501` [散文, 6 词, 81 字符] ); slave.devotion += 3; slave.trust -= 3; } else { r.push(
- `:2535` [模板碎片, 9 词, 117 字符] ); healthDamage(slave, 5); } if (holeCheck === "vaginal") { if (slave.vagina === 0) { r.push(
- `:2542` [模板碎片, 9 词, 101 字符] ); slave.vagina += 1; } else if (bigDick) { if (slave.vagina === 1) { r.push(
- `:2547` [模板碎片, 13 词, 159 字符] , ["change", "positive"])); slave.vagina += 1; } else if (slave.vagina === 2) { if (V.PC.dick > 4 && random(1, 100) > 80) { r.push(
- `:2553` [模板碎片, 11 词, 144 字符] ); slave.vagina += 1; } } else if (slave.vagina === 3) { if (V.PC.dick > 5 && random(1, 100) > 80) { r.push(
- `:2560` [模板碎片, 13 词, 188 字符] ); slave.vagina += 1; } } } if (canPenetrate(V.PC)) { tryKnockMeUp(slave, 100, 0, V.PC); } } else { if (slave.anus === 0) { r.push(
- `:2572` [模板碎片, 9 词, 97 字符] ); slave.anus += 1; } else if (bigDick) { if (slave.anus === 1) { r.push(
- `:2577` [模板碎片, 13 词, 155 字符] , ["change", "positive"])); slave.anus += 1; } else if (slave.anus === 2) { if (V.PC.dick > 4 && random(1, 100) > 80) { r.push(
- `:2583` [模板碎片, 11 词, 140 字符] ); slave.anus += 1; } } else if (slave.anus === 3) { if (V.PC.dick > 5 && random(1, 100) > 80) { r.push(
- `:2590` [模板碎片, 44 词, 546 字符] ); slave.anus += 1; } } } if (canPenetrate(V.PC)) { tryKnockMeUp(slave, 100, 1, V.PC); } } let fuckCount = random(35, 56); if (getSharedPersonalAttention()) { fuckCount = Math.trunc(fuckCount / 2); } seX(slave, holeCheck
- `:2608` [模板碎片, 9 词, 102 字符] ); slave.devotion += 2; } else if (slave.devotion < 50 && slave.trust < 50) { r.push(
- `:2613` [模板碎片, 73 词, 795 字符] ); slave.devotion -= 2; } } // Frantic pounding sets off labor if (slave.preg > slave.pregData.normalBirth / 1.1111 && slave.pregControl !== GestationDrug.LABOR && slave.broodmother < 1 && !isInLabor(slave)) { if (WombBi
- `:2635` [散文, 7 词, 71 字符] ); r.push(assignJob(slave, Job.CLINIC)); } else { r.push(
- `:2642` [散文, 13 词, 123 字符] ); pa.objective = "health"; r.push(assignJob(slave, Job.REST)); } } else if (!isHorny(V.PC)) { r.push(
- `:2648` [散文, 6 词, 72 字符] , ["noteworthy"])); pa.objective = "health"; } else { r.push(
- `:2652` [模板碎片, 43 词, 420 字符] , ["libido", "inc"])); } break; } case "ravished": { const inControl = (slave.trust > 20 && slave.devotion < 20 && overpowerCheck(slave, V.PC) < 120 - slave.trust) ? false : true; // may need fine tuning const playerOnTo
- `:2726` [散文, 11 词, 129 字符] ); slave.devotion -= 10; slave.trust -= 10; } } else if (slave.energy > 95) { if (!inControl) { r.push(
- `:2763` [散文, 12 词, 135 字符] ); slave.energy = Math.clamp(slave.energy + 2, 0, 100); slave.devotion += 3; slave.trust += 5; } else { r.push(
- `:2776` [散文, 14 词, 161 字符] ); } slave.devotion += 2; } enjoyed = true; } else if (slave.trust > 20) { if (slave.energy > 80) { if (!inControl) { r.push(
- `:2818` [散文, 8 词, 95 字符] , ["trust", "inc"])); slave.trust += 8; enjoyed = true; } else { r.push(
- `:2826` [散文, 11 词, 146 字符] ); slave.devotion -= 2; slave.trust += 2; } } } else { if (slave.energy > 80) { if (!playerOnTop) { r.push(
- `:2840` [散文, 12 词, 140 字符] ); slave.energy = Math.clamp(slave.energy + 2, 0, 100); slave.devotion += 1; slave.trust += 3; } else { r.push(
- `:2851` [散文, 14 词, 171 字符] ); slave.energy = Math.clamp(slave.energy + 2, 0, 100); slave.devotion += 2; slave.trust += 1; } } else { if (!playerOnTop) { r.push(
- `:2866` [模板碎片, 29 词, 332 字符] , ["trust", "dec"])); slave.devotion += 2; slave.trust -= 2; } } enjoyed = true; } if (V.PC.visualAge <= 12 && V.PC.visualAge < V.minimumSlaveAge && slave.fetish !== Fetish.MINDBROKEN && slave.career !== "a slave since b
- `:2877` [模板碎片, 11 词, 121 字符] ); slave.devotion += 2; enjoyed = false; } else if (slave.devotion < 50 && slave.trust < 50) { r.push(
- `:2883` [模板碎片, 30 词, 328 字符] ); slave.devotion -= 2; enjoyed = false; } } if (enjoyed) { if (slave.trust > 20 && slave.devotion <= 20 && slave.energy <= 80) { let increaseDev = 0; if (slave.fetish === Fetish.BOOBS && V.PC.boobs > 1000 && (canSee(sla
- `:2899` [散文, 6 词, 83 字符] , ["fetish", "gain"])); slave.fetishKnown = 1; } else { r.push(
- `:2902` [模板碎片, 9 词, 124 字符] ); } increaseDev++; } if (slave.fetish === Fetish.PREGNANCY && V.PC.bellyPreg >= 1500) { r.push(
- `:2910` [散文, 6 词, 83 字符] , ["fetish", "gain"])); slave.fetishKnown = 1; } else { r.push(
- `:2913` [模板碎片, 8 词, 108 字符] ); } increaseDev++; } if (slave.fetish === Fetish.DOM && !playerOnTop) { r.push(
- `:2921` [散文, 6 词, 83 字符] , ["fetish", "gain"])); slave.fetishKnown = 1; } else { r.push(
- `:2931` [模板碎片, 14 词, 153 字符] ); slave.devotion += increaseDev; } } else { if (slave.fetish === Fetish.BOOBS && V.PC.boobs > 1000 && canSee(slave)) { r.push(
- `:2941` [模板碎片, 14 词, 178 字符] , ["fetish", "gain"])); slave.fetishKnown = 1; } slave.devotion++; } if (slave.fetish === Fetish.PREGNANCY && V.PC.bellyPreg >= 1500) { r.push(
- `:2953` [模板碎片, 9 词, 117 字符] ); slave.fetishKnown = 1; } } if (slave.fetish === Fetish.DOM && !playerOnTop) { r.push(
- `:2963` [模板碎片, 13 词, 161 字符] , ["fetish", "gain"])); slave.fetishKnown = 1; } slave.devotion++; } if (slave.fetish === Fetish.SUB && playerOnTop) { r.push(
- `:2974` [模板碎片, 12 词, 162 字符] , ["fetish", "gain"])); slave.fetishKnown = 1; } slave.devotion++; } } } if (playerOnTop && !canLift(V.PC, slave)) { r.push(
- `:2984` [散文, 13 词, 143 字符] ); healthDamage(slave, 10); } healthDamage(slave, 5); slave.health.tired = Math.clamp(slave.health.tired + 20, 0, 100); r.push(
- `:3055` [模板碎片, 12 词, 127 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); } else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY) { r.push(
- `:3061` [模板碎片, 7 词, 80 字符] ); } else if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN) { r.push(
- `:3067` [模板碎片, 12 词, 137 字符] ); } seX(slave, "oral", V.PC, "penetrative", 10); } else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) { r.push(
- `:3075` [模板碎片, 12 词, 135 字符] ); } seX(slave, "oral", V.PC, "penetrative", 10); } else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) { r.push(
- `:3079` [模板碎片, 7 词, 82 字符] ); } else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) { r.push(
- `:3094` [模板碎片, 16 词, 187 字符] , ["hotpink"])); slave.behavioralFlaw = BehavioralFlaw.NONE; slave.devotion += 4; } if (slave.fetishKnown !== 1) { if (slave.fetish === Fetish.SUBMISSIVE) { r.push(
- `:3101` [模板碎片, 10 词, 104 字符] , "pink")); (slave.fetishKnown = 1); } else if (slave.fetish === Fetish.CUMSLUT) { r.push(
- `:3105` [模板碎片, 10 词, 106 字符] , "pink")); (slave.fetishKnown = 1); } else if (slave.fetish === Fetish.MASOCHIST) { r.push(
- `:3113` [模板碎片, 9 词, 119 字符] , "pink")); (slave.fetishKnown = 1); } } if (slave.behavioralFlaw === BehavioralFlaw.NONE) { r.push(
- `:3118` [模板碎片, 16 词, 150 字符] ); if (slave.sexualFlaw === SexualFlaw.NONE) { if (slave.devotion <= 20 && slave.trust >= -20) { r.push(App.UI.DOM.makeElement("span", 
- `:3136` [散文, 13 词, 138 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); break; case SexualFlaw.HATESANAL: if (canDoAnal(slave)) { r.push(
- `:3144` [散文, 13 词, 150 字符] ); slave.training -= 20; // more difficult training } break; case SexualFlaw.HATESPEN: if (slave.vagina > -1) { r.push(
- `:3159` [散文, 10 词, 104 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); break; case SexualFlaw.CRUDE: r.push(
- `:3163` [散文, 10 词, 108 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); break; case SexualFlaw.JUDGEMENT: r.push(
- `:3177` [散文, 10 词, 116 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); } break; case SexualFlaw.SHAMEFAST: r.push(
- `:3192` [散文, 10 词, 111 字符] ); } seX(slave, "oral", V.PC, "penetrative", 10); break; case SexualFlaw.IDEAL: r.push(
- `:3203` [散文, 10 词, 108 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); break; case SexualFlaw.REPRESSED: r.push(
- `:3213` [散文, 10 词, 108 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); break; case SexualFlaw.CUMADDICT: r.push(
- `:3252` [散文, 18 词, 196 字符] ); if (canDoVaginal(slave)) { VCheck.Vaginal(slave, 10); } else if (canDoAnal(slave)) { VCheck.Anal(slave, 10); } break; case SexualFlaw.BREASTEXP: r.push(
- `:3314` [模板碎片, 10 词, 104 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); } else if (slave.mpreg === 1) { r.push(
- `:3318` [散文, 7 词, 81 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); } else { r.push(
- `:3322` [散文, 15 词, 155 字符] ); r.push(VCheck.Anal(slave, 10)); } } slave.training += 40; // fixing is easier than softening if (slave.training < 100) { r.push(
- `:3344` [模板碎片, 10 词, 106 字符] , "pink")); (slave.fetishKnown = 1); } else if (slave.fetish === Fetish.MASOCHIST) { r.push(
- `:3352` [模板碎片, 9 词, 111 字符] , "pink")); (slave.fetishKnown = 1); } } if (slave.sexualFlaw === SexualFlaw.NONE) { r.push(
- `:3359` [模板碎片, 12 词, 137 字符] ); if (slave.behavioralFlaw === BehavioralFlaw.NONE) { if (slave.devotion <= 20 && slave.trust >= -20) { coloredText.push(
- `:3387` [散文, 9 词, 73 字符] ); if (slave.attrXY <= 5) { r.push(App.UI.DOM.makeElement("span", 
- `:3389` [散文, 11 词, 91 字符] , ["red"])); } else if (slave.attrXY <= 15) { r.push(App.UI.DOM.makeElement("span", 
- `:3391` [散文, 11 词, 91 字符] , ["red"])); } else if (slave.attrXY <= 35) { r.push(App.UI.DOM.makeElement("span", 
- `:3395` [散文, 10 词, 81 字符] ); } else if (slave.attrXY <= 85) { r.push(App.UI.DOM.makeElement("span", 
- `:3397` [散文, 11 词, 91 字符] , "green")); } else if (slave.attrXY <= 95) { r.push(App.UI.DOM.makeElement("span", 
- `:3399` [散文, 8 词, 67 字符] , "green")); } else { r.push(App.UI.DOM.makeElement("span", 
- `:3403` [散文, 9 词, 73 字符] ); if (slave.attrXX <= 5) { r.push(App.UI.DOM.makeElement("span", 
- `:3405` [散文, 11 词, 91 字符] , ["red"])); } else if (slave.attrXX <= 15) { r.push(App.UI.DOM.makeElement("span", 
- `:3407` [散文, 11 词, 91 字符] , ["red"])); } else if (slave.attrXX <= 35) { r.push(App.UI.DOM.makeElement("span", 
- `:3411` [散文, 10 词, 81 字符] ); } else if (slave.attrXX <= 85) { r.push(App.UI.DOM.makeElement("span", 
- `:3413` [散文, 11 词, 91 字符] , "green")); } else if (slave.attrXX <= 95) { r.push(App.UI.DOM.makeElement("span", 
- `:3415` [散文, 8 词, 67 字符] , "green")); } else { r.push(App.UI.DOM.makeElement("span", 
- `:3417` [模板碎片, 7 词, 90 字符] , "green")); } if (slave.fetishKnown !== 1) { slave.fetishKnown = 1; r.push(
- `:3423` [模板碎片, 6 词, 67 字符] ); if (slave.nipples === NippleShape.FUCKABLE) { r.push(
- `:3430` [模板碎片, 13 词, 137 字符] , ["hotpink"])); slave.devotion += 4; } else if (slave.fetish === Fetish.BUTTSLUT) { if (slave.vagina >= 0) { r.push(
- `:3439` [散文, 8 词, 91 字符] , ["hotpink"])); slave.devotion += 4; } else if (slave.energy > 95) { r.push(
- `:3446` [模板碎片, 6 词, 61 字符] ); if (slave.fetish === Fetish.SUBMISSIVE) { r.push(
- `:3459` [散文, 8 词, 91 字符] , ["hotpink"])); slave.devotion += 4; } else if (slave.energy > 95) { r.push(
- `:3464` [散文, 7 词, 80 字符] ); } App.Events.addNode(el, r, "div", "indent"); r = []; r.push(
- `:3468` [模板碎片, 6 词, 58 字符] ); if (slave.fetish === Fetish.CUMSLUT) { r.push(
- `:3492` [散文, 8 词, 91 字符] , ["hotpink"])); slave.devotion += 4; } else if (slave.energy > 95) { r.push(
- `:3520` [散文, 8 词, 91 字符] , ["hotpink"])); slave.devotion += 4; } else if (slave.energy > 95) { r.push(
- `:3550` [散文, 12 词, 121 字符] , ["red"])); break; case Fetish.BOOBS: case Fetish.HUMILIATION: case Fetish.PREGNANCY: r.push(
- `:3579` [散文, 7 词, 88 字符] ); r.push(induceFlawLenityEffects(slave)); if (slave.training < 100) { r.push(
- `:3644` [散文, 7 词, 87 字符] ); r.push(induceFlawAbuseEffects(slave)); if (slave.training < 100) { r.push(
- `:3657` [散文, 9 词, 97 字符] ); slave.training -= 20; // more difficult training if (slave.training < 100) { r.push(
- `:3670` [散文, 7 词, 87 字符] ); r.push(induceFlawAbuseEffects(slave)); if (slave.training < 100) { r.push(
- `:3682` [散文, 7 词, 87 字符] ); r.push(induceFlawAbuseEffects(slave)); if (slave.training < 100) { r.push(
- `:3695` [散文, 7 词, 87 字符] ); r.push(induceFlawAbuseEffects(slave)); if (slave.training < 100) { r.push(
- `:3708` [散文, 12 词, 135 字符] ); r.push(induceFlawAbuseEffects(slave)); seX(slave, "oral", V.PC, "penetrative", 10); if (slave.training < 100) { r.push(
- `:3723` [散文, 11 词, 127 字符] ); } r.push(induceFlawAbuseEffects(slave)); r.push(VCheck.Anal(slave, 10)); if (slave.training < 100) { r.push(
- `:3834` [散文, 7 词, 93 字符] ); } r.push(induceFlawLenityEffects(slave)); if (slave.training < 100) { r.push(
- `:3853` [散文, 9 词, 93 字符] ); seX(slave, "oral", V.PC, "penetrative", 10); if (slave.training < 100) { r.push(
- `:3869` [散文, 8 词, 80 字符] ); r.push(VCheck.Anal(slave, 10)); if (slave.training < 100) { r.push(
- `:3911` [散文, 9 词, 104 字符] ); seX(slave, "penetrative", "slaves", "penetrative", 10); if (slave.training < 100) { r.push(
- `:3924` [散文, 9 词, 104 字符] ); seX(slave, "penetrative", "slaves", "penetrative", 10); if (slave.training < 100) { r.push(

## `src/endWeek/reports/schoolroomReport.js` （5 条，3009 字符）

- `:141` [模板碎片, 22 词, 222 字符] ); } App.Events.addNode(frag, r); } return frag; } if (slaves.length > 0) { const intro = App.UI.DOM.appendNewElement("p", beforeFrag, '', ["indent"]); const r = []; if (slaves.length > 1) { r.push(
- `:171` [模板碎片, 199 词, 2375 字符] )); App.Events.addNode(schoolteacherEntry, [schoolteacherText()], "div", ["indent"]); schoolteacherEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false)); App.SlaveAssignment.appendSlaveArt(artSpan, slave); 
- `:221` [模板碎片, 16 词, 185 字符] ); if (V.assignmentRecords[slave.ID]) { const oldJob = V.assignmentRecords[slave.ID]; assignJobSafely(slave, oldJob); if (slave.choosesOwnAssignment === 1) { r.push(
- `:226` [模板碎片, 11 词, 96 字符] ); } else if (slave.assignment === Job.REST) { if (oldJob !== Job.REST) { r.push(
- `:278` [模板碎片, 10 词, 131 字符] ); App.Events.addNode(afterFrag, r, "p", ["indent"]); } if (V.schoolroomDecoration !== "standard") { const r = []; r.push(

## `src/endWeek/reports/servantsQuartersReport.js` （5 条，286 字符）

- `:194` [散文, 10 词, 58 字符] $He is a famed Free Cities whore, and commands top prices.
- `:197` [散文, 10 词, 55 字符] $He is a famed Free Cities slut, and can please anyone.
- `:200` [散文, 10 词, 59 字符] $He is remembered for winning best in show as a cockmilker.
- `:211` [散文, 11 词, 58 字符] $He is remembered for winning best in show as a dairy cow.
- `:222` [散文, 10 词, 56 字符] $He is remembered for winning best in show as a breeder.

## `src/endWeek/reports/spaReport.js` （5 条，286 字符）

- `:161` [散文, 10 词, 58 字符] $He is a famed Free Cities whore, and commands top prices.
- `:171` [散文, 10 词, 55 字符] $He is a famed Free Cities slut, and can please anyone.
- `:176` [散文, 10 词, 59 字符] $He is remembered for winning best in show as a cockmilker.
- `:192` [散文, 11 词, 58 字符] $He is remembered for winning best in show as a dairy cow.
- `:212` [散文, 10 词, 56 字符] $He is remembered for winning best in show as a breeder.

## `src/endWeek/saDevotion.js` （78 条，11872 字符）

- `:96` [散文, 24 词, 134 字符] You were acquainted with $him before you were an arcology owner; your rival tried to use $him to manipulate you, but you rescued $him.
- `:334` [散文, 8 词, 93 字符] ); slave.devotion += 1; slave.trust += 1; } else if (effectiveInt < -15) { r.push(
- `:338` [模板碎片, 13 词, 169 字符] ); slave.devotion += 1; } } /** * @param {FC.SlaveState} slave * */ function FSImpacts(slave) { if (V.arcologies[0].FSPaternalistLaw === 1) { r.push(
- `:349` [散文, 8 词, 98 字符] ); slave.trust += 1; } else if (V.arcologies[0].FSPaternalist >= random(1, 120)) { r.push(
- `:352` [模板碎片, 6 词, 93 字符] ); slave.trust += 1; } if (V.arcologies[0].FSChattelReligionistLaw === 1) { r.push(
- `:356` [散文, 8 词, 105 字符] ); slave.trust += 1; } else if (V.arcologies[0].FSChattelReligionist >= random(1, 120)) { r.push(
- `:359` [模板碎片, 15 词, 181 字符] ); slave.trust += 1; } if (FutureSocieties.isActive('FSRestart')) { if (slave.bellyPreg >= 1500 && slave.devotion <= 20) { if (slave.breedingMark === 1) { r.push(
- `:368` [模板碎片, 9 词, 107 字符] ); slave.trust -= 10; } } else if (slave.pregKnown === 1 && slave.devotion <= 20) { r.push(
- `:398` [模板碎片, 12 词, 170 字符] ); slave.devotion -= 50; slave.trust = 100; } } } /** * @param {FC.SlaveState} slave */ function retirementToCitizenIsSoonThoughts(slave) { r.push(
- `:413` [散文, 5 词, 72 字符] ); FutureSocieties.Change("Paternalist", 2); } else { r.push(
- `:416` [散文, 9 词, 111 字符] ); repX(V.FSSingleSlaveRep * 2, "retirement", slave); } } else if (slave.devotion >= -20) { r.push(
- `:420` [散文, 6 词, 69 字符] ); slave.devotion += 2; slave.trust += 2; } else { r.push(
- `:424` [模板碎片, 10 词, 131 字符] ); slave.trust += 2; } } /** * @param {FC.SlaveState} slave */ function retirementToCitizenThoughts(slave) { r.push(
- `:437` [散文, 5 词, 72 字符] ); FutureSocieties.Change("Paternalist", 2); } else { r.push(
- `:440` [散文, 9 词, 107 字符] ); repX(V.FSSingleSlaveRep, "retirement", slave); } } else if (slave.devotion >= -20) { r.push(
- `:444` [散文, 6 词, 69 字符] ); slave.devotion += 1; slave.trust += 1; } else { r.push(
- `:448` [模板碎片, 13 词, 163 字符] ); slave.trust += 1; } } /** * @param {FC.SlaveState} slave */ function cruelRetirementIsSoonThoughts(slave) { if (slave.devotion > 95) { r.push(
- `:463` [模板碎片, 15 词, 181 字符] ); slave.devotion -= 3; slave.trust -= 3; } } /** * @param {FC.SlaveState} slave */ function cruelRetirementThoughts(slave) { if (slave.devotion > 95) { r.push(
- `:681` [模板碎片, 292 词, 3314 字符] ); } } slave.devotion += App.EndWeek.saVars.freeSexualEnergy; if (PC.dick > 0) { seX(slave, "oral", PC, "penetrative", App.EndWeek.saVars.freeSexualEnergy); } else { seX(slave, "oral", PC, "vaginal", App.EndWeek.saVars.f
- `:847` [模板碎片, 15 词, 199 字符] ); if (slave.hears === -1) { slave.devotion -= 5; } else { slave.devotion -= 10; } } } else if (slave.fetish === Fetish.SADIST) { r.push(
- `:855` [模板碎片, 10 词, 106 字符] ); slave.devotion++; } else if (App.EndWeek.saVars.slaveTortured === "love") { r.push(
- `:860` [模板碎片, 13 词, 162 字符] ); slave.trust -= 10; } else { slave.trust -= 15; } } else if (App.EndWeek.saVars.slaveTortured === "normal") { r.push(
- `:868` [模板碎片, 24 词, 321 字符] ); slave.trust -= 5; } else { slave.trust -= 10; } } } } } } if (getRumors("penetrative") > 2) { if ((canPenetrate(slave) || slave.clit >= 3) && V.policies.sexualOpenness === 0) { if (slave.toyHole !== ToyHole.DICK && sl
- `:884` [模板碎片, 11 词, 126 字符] ); slave.devotion -= 5; slave.trust += 5; } else if (slave.devotion < 20 && slave.trust > 20) { r.push(
- `:888` [散文, 7 词, 77 字符] ); slave.trust += 5; } else if (slave.trust < -20) { r.push(
- `:891` [散文, 9 词, 108 字符] ); slave.trust -= 2; } else if (slave.devotion > 95) { r.push(r.pop() + ","); r.push(
- `:900` [模板碎片, 14 词, 151 字符] ); slave.devotion -= 2; } } else if (slave.toyHole === ToyHole.DICK) { if (slave.devotion > 95 && slave.trust > 50) { r.push(
- `:905` [散文, 7 词, 80 字符] ); slave.trust -= 5; } else if (slave.devotion < -50) { r.push(
- `:908` [模板碎片, 11 词, 127 字符] ); slave.trust += 5; slave.devotion -= 5; } else if (slave.devotion < -20 && slave.trust > 20) { r.push(
- `:912` [散文, 9 词, 103 字符] ); slave.trust += 2; slave.devotion -= 2; } else if (slave.trust < 20) { r.push(
- `:926` [模板碎片, 14 词, 130 字符] ); if (slave.devotion <= -20) { if (slave.fetish === Fetish.PREGNANCY && canImpreg(V.PC, slave, true, true)) { r.push(
- `:929` [模板碎片, 11 词, 95 字符] ); } else if (slave.fetish === Fetish.DOM || slave.fetish === Fetish.SADIST) { r.push(
- `:933` [散文, 7 词, 81 字符] ); } slave.trust += 10; } else if (slave.devotion <= 20) { r.push(
- `:937` [散文, 9 词, 95 字符] ); slave.devotion -= 5; slave.trust +=5; } else if (slave.trust <= 50) { r.push(
- `:941` [散文, 6 词, 71 字符] ); slave.devotion -=5; slave.trust -=5; } else { r.push(
- `:945` [模板碎片, 19 词, 218 字符] ); slave.devotion++; } } } /** * @param {FC.SlaveState} slave * */ function statCrossovers(slave) { if (slave.trust >= -20) { if (slave.devotion > 95) { if (slave.trust <= 20) { r.push(
- `:959` [散文, 7 词, 74 字符] ); slave.trust += 1; } else if (slave.trust <= 50) { r.push(
- `:962` [散文, 10 词, 110 字符] ); slave.trust += 1; } } else if (slave.devotion > 60) { if (slave.trust <= 20) { r.push(
- `:967` [散文, 10 词, 110 字符] ); slave.trust += 1; } } else if (slave.devotion < -50) { if (slave.trust > 20) { r.push(
- `:975` [散文, 9 词, 109 字符] ); slave.trust -= 2; } } } if (slave.trust > 95) { if (slave.devotion < -20) { r.push(
- `:982` [散文, 7 词, 78 字符] ); slave.devotion -= 10; } else if (slave.devotion <= 20) { r.push(
- `:985` [散文, 7 词, 77 字符] ); slave.devotion += 1; } else if (slave.devotion <= 50) { r.push(
- `:988` [散文, 10 词, 108 字符] ); slave.devotion += 1; } } else if (slave.trust > 50) { if (slave.devotion < -20) { r.push(
- `:993` [散文, 7 词, 77 字符] ); slave.devotion -= 5; } else if (slave.devotion <= 20) { r.push(
- `:996` [散文, 13 词, 143 字符] ); slave.devotion += 1; } } else if (slave.trust < -50) { if (slave.devotion >= -20) { if (slave.devotion <= 50) { r.push(
- `:1002` [散文, 13 词, 148 字符] ); slave.devotion += 2; } } } else if (slave.trust < -20) { if (slave.devotion > 20) { if (slave.devotion <= 50) { r.push(
- `:1009` [模板碎片, 16 词, 199 字符] ); slave.devotion -= 2; } } } } /** * @param {FC.SlaveState} slave * */ function statRebounding(slave) { if (slave.tankBaby > 0) { if (slave.devotion <= 95) { r.push(
- `:1029` [散文, 9 词, 107 字符] ); slave.devotion += 2; } } else if (V.menstruation) { if (isMenstruating(slave)) { r.push(
- `:1034` [散文, 6 词, 61 字符] ); if (slave.devotion < slave.oldDevotion) { r.push(
- `:1036` [散文, 15 词, 139 字符] ); slave.devotion -= Math.trunc((slave.oldDevotion - slave.devotion) / 2); } else if (slave.trust > slave.oldTrust) { r.push(
- `:1039` [散文, 10 词, 96 字符] ); slave.trust += Math.trunc((slave.oldTrust - slave.trust) / 2); } else { r.push(
- `:1042` [模板碎片, 14 词, 162 字符] ); } } } if (slave.sexualQuirk === SexualQuirk.UNFLINCHING) { if (slave.devotion <= 95) { if (slave.devotion < slave.oldDevotion) { r.push(
- `:1183` [散文, 10 词, 95 字符] ); } else if (slave.devotion > 50) { if (slave.devotion > slave.oldDevotion) { r.push(
- `:1190` [散文, 10 词, 102 字符] ); } } else if (slave.devotion >= -20) { if (slave.devotion > slave.oldDevotion) { r.push(
- `:1194` [模板碎片, 7 词, 68 字符] ); } else if (slave.devotion === slave.oldDevotion) { r.push(
- `:1198` [散文, 7 词, 75 字符] ); } } else { if (slave.devotion > slave.oldDevotion) { r.push(
- `:1206` [散文, 7 词, 80 字符] ); } } if (slave.devotion < -20) { if (slave.trust > 95) { r.push(
- `:1211` [模板碎片, 12 词, 109 字符] ); } else if (slave.trust > 20) { if (slave.trust > 20 && slave.trust > slave.oldTrust) { r.push(
- `:1214` [模板碎片, 9 词, 84 字符] ); } else if (slave.trust > 20 && slave.trust === slave.oldTrust) { r.push(
- `:1218` [散文, 7 词, 73 字符] ); } } else { if (slave.trust > slave.oldTrust) { r.push(
- `:1222` [模板碎片, 7 词, 64 字符] ); } else if (slave.trust === slave.oldTrust) { r.push(
- `:1231` [模板碎片, 12 词, 109 字符] ); } else if (slave.trust > 20) { if (slave.trust > 20 && slave.trust > slave.oldTrust) { r.push(
- `:1234` [模板碎片, 9 词, 84 字符] ); } else if (slave.trust > 20 && slave.trust === slave.oldTrust) { r.push(
- `:1238` [散文, 7 词, 73 字符] ); } } else { if (slave.trust > slave.oldTrust) { r.push(
- `:1242` [模板碎片, 7 词, 64 字符] ); } else if (slave.trust === slave.oldTrust) { r.push(
- `:1246` [模板碎片, 6 词, 85 字符] ); } } } if (slave.devotion > 50 && slave.oldDevotion <= 50) { r.push(
- `:1252` [模板碎片, 9 词, 100 字符] ); slave.devotion += 1; } else if (slave.devotion > 20 && slave.oldDevotion <= 20) { r.push(
- `:1255` [模板碎片, 9 词, 102 字符] ); slave.devotion += 1; } else if (slave.devotion >= -20 && slave.oldDevotion < -20) { r.push(
- `:1258` [模板碎片, 9 词, 102 字符] ); slave.devotion += 1; } else if (slave.devotion >= -50 && slave.oldDevotion < -50) { r.push(
- `:1261` [模板碎片, 11 词, 124 字符] ); slave.devotion += 1; } if (slave.devotion < -20) { if (slave.trust > 50 && slave.oldTrust <= 50) { r.push(
- `:1267` [模板碎片, 9 词, 91 字符] ); slave.trust++; } else if (slave.trust > 20 && slave.oldTrust <= 20) { r.push(
- `:1270` [模板碎片, 9 词, 93 字符] ); slave.trust++; } else if (slave.trust >= -20 && slave.oldTrust < -20) { r.push(
- `:1273` [模板碎片, 9 词, 93 字符] ); slave.trust++; } else if (slave.trust >= -50 && slave.oldTrust < -50) { r.push(
- `:1276` [模板碎片, 9 词, 100 字符] ); slave.trust++; } } else { if (slave.trust > 50 && slave.oldTrust <= 50) { r.push(
- `:1281` [模板碎片, 9 词, 94 字符] ); slave.trust += 1; } else if (slave.trust > 20 && slave.oldTrust <= 20) { r.push(
- `:1284` [模板碎片, 9 词, 96 字符] ); slave.trust += 1; } else if (slave.trust >= -20 && slave.oldTrust < -20) { r.push(
- `:1287` [模板碎片, 9 词, 96 字符] ); slave.trust += 1; } else if (slave.trust >= -50 && slave.oldTrust < -50) { r.push(
- `:1290` [模板碎片, 11 词, 129 字符] ); slave.trust += 1; } } if (slave.trust < -20 && slave.oldTrust >= -20) { if (slave.devotion <= 20) { r.push(

## `src/endWeek/saDrugs.js` （55 条，7735 字符）

- `:1178` [模板碎片, 10 词, 139 字符] ; slave.balls += 1; } else if (jsRandom(1, 100) > 110 - (slave.anus * 10) && slave.geneMods.rapidCellGrowth !== 1) { r += 
- `:1181` [模板碎片, 10 词, 140 字符] ; slave.anus -= 1; } else if (jsRandom(1, 100) > 110 - (slave.vagina * 10) && slave.geneMods.rapidCellGrowth !== 1) { r += 
- `:1184` [模板碎片, 9 词, 118 字符] ; slave.vagina -= 1; } else if (slave.face - slave.faceImplant > 10 && jsRandom(1, 100) > 95) { r += 
- `:1187` [散文, 9 词, 114 字符] ; slave.face -= 5; } } break; case Drug.ANTIAGE: if (slave.visualAge <= 18) { r += 
- `:1197` [散文, 9 词, 141 字符] ; slave.visualAge -= 1; } if (FutureSocieties.isActive('FSYouthPreferentialist')) { if (slave.visualAge > 30) { r += 
- `:1202` [散文, 9 词, 148 字符] ; slave.trust += 2; } } if (FutureSocieties.isActive('FSMaturityPreferentialist')) { if (slave.visualAge > 30) { r += 
- `:1208` [模板碎片, 14 词, 208 字符] ; slave.trust -= 2; } } break; case Drug.SUPERFERTILITY: if (slave.pregKnown === 1) { if (slave.geneticQuirks.superfetation === 2 && V.geneticMappingUpgrade !== 0) { r += 
- `:1223` [模板碎片, 12 词, 143 字符] ; discoverPregnancy(slave, true); } else if (slave.vagina === -1 && slave.mpreg !== 1) { if (slave.lactation === 0) { r += 
- `:1229` [模板碎片, 6 词, 48 字符] s impossible to impregnate ${his} butthole. That
- `:1234` [模板碎片, 8 词, 98 字符] ; } else if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) { r += 
- `:1269` [模板碎片, 12 词, 143 字符] ; discoverPregnancy(slave, true); } else if (slave.vagina === -1 && slave.mpreg !== 1) { if (slave.lactation === 0) { r += 
- `:1275` [模板碎片, 6 词, 48 字符] s impossible to impregnate ${his} butthole. That
- `:1280` [模板碎片, 8 词, 98 字符] ; } else if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) { r += 
- `:1609` [模板碎片, 14 词, 164 字符] ; slave.pregControl = "none"; } else if ((slave.preg >= slave.pregData.normalBirth / 2.5) || (slave.bellyPreg >= 1500 && slave.weight <= 130)) { r += 
- `:1614` [散文, 12 词, 130 字符] ; } break; case GestationDrug.FAST: slave.chem += 2; if (slave.preg >= slave.pregData.normalBirth) { r += 
- `:1620` [模板碎片, 13 词, 149 字符] ; slave.pregControl = "none"; } else if ((slave.assignment !== Job.CLINIC || !S.Nurse) && slave.geneMods.rapidCellGrowth !== 1) { r += 
- `:1631` [散文, 12 词, 135 字符] ; } healthDamage(slave, (slave.preg + slave.pregType - slave.bellySag)); if (slave.health.condition < -90) { r += 
- `:1645` [散文, 8 词, 114 字符] ; slave.devotion -= 25; slave.trust -= 25; } else if (slave.devotion < -20) { r += 
- `:1649` [散文, 8 词, 114 字符] ; slave.devotion -= 10; slave.trust -= 20; } else if (slave.devotion <= 20) { r += 
- `:1653` [散文, 8 词, 112 字符] ; slave.devotion -= 5; slave.trust -= 5; } else if (slave.devotion <= 50) { r += 
- `:1659` [散文, 7 词, 124 字符] ; slave.devotion += 4; } } if (slave.abortionTat > -1) { slave.abortionTat++; r += 
- `:1676` [散文, 9 词, 121 字符] ; } else if (WombBirthReady(slave, slave.pregData.normalBirth * 1.25) > 0) { healthDamage(slave, 20); r += 
- `:1679` [散文, 9 词, 114 字符] ; } else if (WombBirthReady(slave, slave.pregData.normalBirth) > 0) { healthDamage(slave, 10); r += 
- `:1682` [模板碎片, 15 词, 182 字符] ; } break; } } /** * @param {FC.SlaveState} slave * */ function curativeEffects(slave) { if (slave.health.condition > 90 && slave.health.illness < 1) { r += 
- `:1694` [模板碎片, 23 词, 239 字符] ; slave.curatives = 1; } else if ((slave.assignment === Job.REST || slave.assignment === Job.SPA) && (slave.fetish !== Fetish.MINDBROKEN)) { if (slave.inflationType !== InflationLiquid.CURATIVE || slave.inflation === 0) 
- `:1700` [散文, 7 词, 91 字符] ; } improveCondition(slave, 4); } else if (slave.health.condition < -20) { r += 
- `:1707` [模板碎片, 7 词, 82 字符] ; } if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { r += 
- `:1710` [模板碎片, 26 词, 339 字符] ; slave.trust += 1; } if (slave.curatives === 2) { if (slave.health.condition <= 90) { improveCondition(slave, 6); improveCondition(slave, V.curativeUpgrade * 6); } slave.chem += 1; } } /** * @param {FC.SlaveState} slave
- `:1733` [模板碎片, 7 词, 85 字符] ; } if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { r += 
- `:1736` [模板碎片, 6 词, 120 字符] ; slave.devotion += 5; } if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) { r += 
- `:1740` [散文, 5 词, 74 字符] ; healthDamage(slave, 5); } slave.chem += 1; } else { r += 
- `:1750` [模板碎片, 7 词, 85 字符] ; } if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { r += 
- `:1753` [模板碎片, 41 词, 438 字符] ; slave.devotion += 3; } slave.chem += 0.5; } } /** * @param {FC.SlaveState} slave * */ function healthAndWellness(slave) { slave.chem = Math.clamp(slave.chem - 0.5, 0, 1000); // illness if (slave.curatives < 2 && slave.
- `:1775` [模板碎片, 8 词, 98 字符] ; } if (slave.fuckdoll === 0) { if (slave.fetish === Fetish.MINDBROKEN) { r += 
- `:1783` [散文, 14 词, 145 字符] ; slave.devotion -= slave.health.illness * 2; slave.trust -= slave.health.illness; } else if (slave.devotion < 50) { r += 
- `:1787` [散文, 15 词, 154 字符] ; slave.devotion -= slave.health.illness * 3; slave.trust -= slave.health.illness * 2; } else if (slave.health.illness > 3) { r += 
- `:1791` [散文, 6 词, 74 字符] ; slave.trust -= slave.health.illness * 3; } else { r += 
- `:1797` [模板碎片, 12 词, 142 字符] ; } } if (slave.fuckdoll === 0) { if (slave.fetish !== Fetish.MINDBROKEN) { if (slave.health.condition < -50) { r += 
- `:1803` [散文, 7 词, 87 字符] ; slave.devotion -= 2; } else if (slave.health.condition > 50) { r += 
- `:1812` [模板碎片, 34 词, 324 字符] ; // tiredness if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { if (slave.drugs !== Drug.STIM && slave.inflationType !== InflationLiquid.STIM) { if (slave.assignment !== Job.SPA && slave.assignment !== J
- `:1820` [散文, 8 词, 107 字符] ; slave.devotion += 1; slave.trust -= 2; } else if (slave.devotion < 50) { r += 
- `:1827` [散文, 7 词, 92 字符] ; slave.devotion -= 2; } } else if (slave.health.tired > 60) { r += 
- `:1836` [模板碎片, 17 词, 218 字符] ; } } } } } // addiction if (slave.addict > 0) { if (slave.aphrodisiacs > 0) { slave.addict += slave.aphrodisiacs; } else if (slave.inflationType === InflationLiquid.APHRO) { r += 
- `:1849` [模板碎片, 5 词, 77 字符] ; slave.addict = 0; } else if (V.aphrodisiacUpgrade === 1) { r += 
- `:1855` [散文, 12 词, 171 字符] ; slave.addict -= 2; slave.devotion -= 10; } } else { if (slave.aphrodisiacs > 0) { if (jsRandom(1, 100) < 40 + (20 * slave.aphrodisiacs)) { r += 
- `:1862` [模板碎片, 37 词, 424 字符] ; slave.addict = 1; } } } // suppository drug delivery if (slave.fuckdoll === 0) { if (V.suppository === 1) { if ((slave.aphrodisiacs > 0) || (slave.curatives > 0) || (slave.drugs === Drug.PSYCHOSUPP) || (slave.drugs ===
- `:1878` [模板碎片, 8 词, 106 字符] ; } slave.anus = 1; } else { if (slave.fetish === Fetish.MINDBROKEN) { r += 
- `:1883` [模板碎片, 8 词, 113 字符] ; } else if (slave.sexualFlaw === SexualFlaw.HATESANAL) { if (jsRandom(1, 100) > 80) { r += 
- `:1886` [散文, 5 词, 75 字符] ; slave.sexualFlaw = SexualFlaw.NONE; } else { r += 
- `:1889` [模板碎片, 11 词, 144 字符] ; slave.devotion -= 4; } } else if (slave.fetish === Fetish.BUTTSLUT) { if (slave.fetishKnown === 0) { r += 
- `:1894` [模板碎片, 8 词, 117 字符] ; slave.fetishKnown = 1; } else if (slave.fetishStrength <= 95 && slave.devotion > 20) { r += 
- `:1897` [散文, 6 词, 109 字符] ; slave.fetishStrength += 5; } } else { if (slave.devotion < -20) { r += 
- `:1902` [散文, 7 词, 110 字符] ; slave.devotion -= 2; } else if (fetishChangeChance(slave) > jsRandom(0, 100)) { r += 
- `:2002` [散文, 11 词, 126 字符] ; slave.drugs = Drug.NONE; } break; case Drug.PSYCHOSTIM: if (!canImproveIntelligence(slave)) { r += 
- `:2008` [模板碎片, 11 词, 124 字符] ; slave.drugs = Drug.NONE; } break; } if (slave.pregControl !== "none" && slave.pregKnown === 0) { r += 

## `src/endWeek/saGetMilked.js` （20 条，2259 字符）

- `:651` [模板碎片, 8 词, 92 字符] ; slave.devotion -= 2; slave.trust -= 2; if (slave.anus === 0) { r.text += 
- `:655` [模板碎片, 16 词, 187 字符] ; slave.anus = 1; } } if (slave.balls < 3 && isVirile(slave)) { if (slave.balls < 2) { if (jsRandom(1, 100) > (70 + (slave.geneMods.NCS * 15))) { r.text += 
- `:663` [散文, 9 词, 117 字符] ; slave.balls += 1; } } else if (jsRandom(1, 100) > (90 + (slave.geneMods.NCS * 5))) { r.text += 
- `:667` [模板碎片, 18 词, 227 字符] ; slave.balls += 1; } } } /** * @param {FC.SlaveState} slave * @param {number} multiplier */ function harvestGirlCum(slave, multiplier) { r.fluid = girlCumAmount(slave) * multiplier; r.text += 
- `:679` [模板碎片, 7 词, 79 字符] ; if (slave.vagina >= 0) { if (slave.vaginaLube === 2) { r.text += 
- `:688` [散文, 11 词, 120 字符] ; } if (slave.energy > 10) { if (slave.health.condition > 50) { if (slave.energy > 90) { r.text += 
- `:695` [散文, 6 词, 64 字符] ; } else if (slave.health.condition < -50) { r.text += 
- `:705` [散文, 17 词, 200 字符] ; if (arcology.FSPastoralist > 30) { r.fluidSale = (Math.trunc(r.fluidSale * (1 + (arcology.FSPastoralist - 30) / 140))); /* fully accepted pastoralism gives +50% on the price */ r.text += 
- `:710` [模板碎片, 19 词, 207 字符] ; } /** * @param {FC.ReportSlave} slave */ function physicalEffects(slave) { if (r.milk + r.cum + r.fluid > 0) { if (slave.health.illness > 0 || slave.health.tired > 60) { r.text += 
- `:729` [模板碎片, 8 词, 89 字符] ; } if (slave.health.illness > 0 && slave.health.tired > 60) { r.text += 
- `:739` [模板碎片, 8 词, 107 字符] ; } if (slave.assignment === Job.DAIRY) { if (V.dairyRestraintsSetting > 1) { r.text += 
- `:743` [散文, 7 词, 100 字符] ; } else if (V.dairyRestraintsSetting > 0) { if (slaveResting(slave)) { r.text += 
- `:746` [模板碎片, 8 词, 95 字符] ; } else if (slave.health.tired + 9 >= 90 && !willWorkToDeath(slave)) { r.text += 
- `:754` [散文, 7 词, 97 字符] ; slave.devotion += 2; } else { if (slave.devotion > 20) { r.text += 
- `:758` [散文, 5 词, 111 字符] ; if (V.dairyFeedersSetting + V.dairyStimulatorsSetting + V.dairyPregSetting > 0) { r.text += 
- `:764` [散文, 5 词, 111 字符] ; if (V.dairyFeedersSetting + V.dairyStimulatorsSetting + V.dairyPregSetting > 0) { r.text += 
- `:850` [模板碎片, 8 词, 59 字符] }, <span class="pregnant">${he} has become pregnant.</span>
- `:902` [模板碎片, 10 词, 68 字符] <span class="devotion dec">reducing ${his} acceptance of you.</span>
- `:906` [模板碎片, 10 词, 66 字符] <span class="devotion dec">increasing ${his} hatred of you.</span>
- `:927` [模板碎片, 10 词, 63 字符] <span class="trust dec">increasing ${his} terror of you.</span>

## `src/endWeek/saLiveWithHG.js` （62 条，10608 字符）

- `:66` [模板碎片, 5 词, 53 字符] )) { return 1; } else if (arcologyInfo.fsActive(
- `:68` [模板碎片, 5 词, 53 字符] )) { return 4; } else if (arcologyInfo.fsActive(
- `:70` [模板碎片, 5 词, 53 字符] )) { return 1; } else if (arcologyInfo.fsActive(
- `:72` [模板碎片, 5 词, 53 字符] )) { return 3; } else if (arcologyInfo.fsActive(
- `:74` [模板碎片, 5 词, 53 字符] )) { return 3; } else if (arcologyInfo.fsActive(
- `:76` [模板碎片, 22 词, 264 字符] )) { return 3; } return 2; } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG * @returns {string[]} */ function HGSetsDiet(slave, HG) { const t = []; if ((arcology.FSRepopulationFocusPregPolicy === 1 || (!a
- `:239` [模板碎片, 15 词, 165 字符] ); } } else if (canImpreg(slave, HG, true) && !arcologyInfo.fsActive('FSRestart') && (getHGTastes() === 4 || HG.fetish === Fetish.PREGNANCY)) { t.push(
- `:242` [模板碎片, 13 词, 143 字符] ); slave.drugs = Drug.FERTILITY; } else if (arcology.FSRepopulationFocusPregPolicy === 1 && canImpreg(slave, HG, true)) { t.push(
- `:245` [散文, 16 词, 153 字符] ); slave.drugs = Drug.FERTILITY; } else if (getHGTastes() > 1) { // need to consider things here if (slave.lips <= 70) { t.push(
- `:250` [散文, 13 词, 115 字符] ); slave.drugs = Drug.GROWLIP; } else if (slave.boobs > (125 * Math.pow(slave.butt, 2))) { t.push(
- `:253` [散文, 6 词, 65 字符] ); slave.drugs = Drug.GROWBUTT; } else { t.push(
- `:256` [散文, 10 词, 118 字符] ); slave.drugs = Drug.GROWBREAST; } } } } else { if (slave.health.condition < 90) { t.push(
- `:263` [模板碎片, 48 词, 480 字符] ); slave.curatives = 2; } } return t; } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG */ function HGSetsLivingConditions(slave, HG) { // Room for expansion if (slave.rules.living !== "luxurious") { slave
- `:290` [散文, 10 词, 97 字符] ); } } else if (slave.trust < -20) { if (App.EndWeek.saVars.HGSlaveSuccess) { r.push(
- `:296` [散文, 7 词, 74 字符] ); } } else { if (App.EndWeek.saVars.HGSlaveSuccess) { r.push(
- `:333` [散文, 9 词, 106 字符] ); slave.fetishKnown = 1; } slave.need = 0; } else if (slave.devotion < -20) { r.push(
- `:338` [散文, 9 词, 100 字符] ); slave.devotion -= 10; slave.trust -= 10; } else if (slave.devotion > 20) { r.push(
- `:342` [散文, 12 词, 132 字符] ); slave.devotion -= 5; slave.trust -= 5; } } else if (slave.devotion < -20) { if (slave.trust >= -20) { r.push(
- `:351` [散文, 7 词, 80 字符] ); slave.devotion += 5; } } else if (slave.devotion <= 20) { r.push(
- `:355` [散文, 7 词, 74 字符] ); slave.devotion += 4; } else if (slave.devotion <= 50) { r.push(
- `:361` [模板碎片, 22 词, 217 字符] ); slave.devotion += 1; } } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG */ function slaveHGRelations(slave, HG) { if (HG.rivalry !== 0 && HG.rivalryTarget === slave.ID) { r.push(
- `:372` [模板碎片, 18 词, 199 字符] ); HG.rivalry = 0; HG.rivalryTarget = 0; slave.rivalry = 0; slave.rivalryTarget = 0; } else if (HG.relationship === 0) { if (areRelated(slave, HG) && V.seeIncest === 1) { r.push(
- `:381` [模板碎片, 9 词, 95 字符] ); HG.devotion += 1; } else if (HG.sexualQuirk === SexualQuirk.PERVERT) { r.push(
- `:384` [模板碎片, 9 词, 102 字符] ); HG.devotion += 1; } else if (HG.behavioralQuirk === BehavioralQuirk.SINFUL) { r.push(
- `:396` [模板碎片, 9 词, 101 字符] ); slave.devotion += 1; } else if (slave.sexualQuirk === SexualQuirk.PERVERT) { r.push(
- `:399` [模板碎片, 9 词, 108 字符] ); slave.devotion += 1; } else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) { r.push(
- `:406` [散文, 7 词, 79 字符] ); slave.devotion -= 2; } else if (slave.devotion > 20) { r.push(
- `:409` [散文, 7 词, 81 字符] ); slave.devotion -= 4; } else if (slave.devotion >= -20) { r.push(
- `:418` [模板碎片, 15 词, 175 字符] ); } if (HG.rules.relationship !== 'restrictive' && slave.rules.relationship !== 'restrictive') { if (slave.relationship === 0 && slave.devotion > 20) { r.push(
- `:422` [模板碎片, 20 词, 245 字符] ); HG.relationship = 1; HG.relationshipTarget = slave.ID; slave.relationship = 1; slave.relationshipTarget = V.HeadGirlID; } else if (slave.relationship === -2 && slave.devotion > 20 && slave.devotion < 50) { r.push(
- `:435` [模板碎片, 32 词, 402 字符] ); slave.relationship = 0; slave.relationshipTarget = 0; friend.relationship = 0; friend.relationshipTarget = 0; } } } else { if (HG.relationshipTarget === slave.ID) { if (areRelated(HG, slave) && V.seeIncest === 0) { if
- `:473` [模板碎片, 38 词, 453 字符] ); slave.trust += 2; slave.devotion += 2; HG.trust += 2; HG.devotion += 2; HG.relationship = 4; HG.relationshipTarget = slave.ID; slave.relationship = 4; slave.relationshipTarget = V.HeadGirlID; } else if (slave.relation
- `:487` [散文, 8 词, 125 字符] ); } HG.devotion += 3; slave.devotion -= 5; slave.trust -= 5; } else { r.push(
- `:493` [散文, 10 词, 145 字符] ); HG.devotion += 3; slave.devotion += 3; HG.trust += 2; slave.trust += 2; } } else { r.push(
- `:506` [模板碎片, 46 词, 506 字符] ); HG.devotion += 4; slave.devotion += 4; HG.trust += 3; slave.trust += 3; } } } HG.relationship = slave.relationship; } } } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG */ function HGTrainsSlave(slave,
- `:531` [模板碎片, 23 词, 242 字符] ); r.push(slaveSkillIncrease('vaginal', slave, skillIncrease)); } else if (((HG.vagina > 0 && canDoVaginal(HG)) || (HG.anus > 0 && canDoAnal(HG))) && slave.dick > 0 && canPenetrate(slave) && slave.skill.penetrative <= 30
- `:537` [散文, 11 词, 125 字符] ); r.push(slaveSkillIncrease('anal', slave, skillIncrease)); } else if (slave.skill.entertainment <= 30) { r.push(
- `:540` [模板碎片, 12 词, 139 字符] ); r.push(slaveSkillIncrease('entertainment', slave, skillIncrease)); } else if (slave.sexualFlaw !== SexualFlaw.NONE) { r.push(
- `:543` [模板碎片, 11 词, 116 字符] ); slave.sexualFlaw = SexualFlaw.NONE; } else if (slave.behavioralFlaw !== BehavioralFlaw.NONE) { r.push(
- `:546` [模板碎片, 23 词, 246 字符] ); slave.behavioralFlaw = BehavioralFlaw.NONE; } } } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG */ function HGStretchesHoles(slave, HG) { if (canDoVaginal(slave)) { if (slave.vagina === 0) { r.push(
- `:568` [模板碎片, 12 词, 127 字符] ); slave.vagina += 1; } } else if (slave.vagina === 2) { if (HG.dick > 5 && HG.energy > 95) { r.push(
- `:578` [模板碎片, 9 词, 114 字符] ); slave.vagina += 1; } } } } if (canDoAnal(slave)) { if (slave.anus === 0) { r.push(
- `:605` [模板碎片, 40 词, 389 字符] s monster cock eventually leaves it <span class="change positive">gaping.</span>`); slave.anus += 1; } } } } } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG */ function HGManagesPregnancy(slave, HG) { if
- `:645` [模板碎片, 9 词, 106 字符] ); HG.fetishKnown = 1; HG.devotion += 4; } } else if (HG.fetishKnown === 1) { r.push(
- `:650` [模板碎片, 17 词, 199 字符] ); } } else if (arcology.FSRepopulationFocusPregPolicy === 1 && canImpreg(slave, HG, !fertKnown(slave)) && slave.pregKnown === 0) { const outcome = tryKnockMeUp(slave, 100, 2, HG); r.push(
- `:654` [模板碎片, 8 词, 87 字符] ); } else if (slave.pregKnown === 1) { if (slave.breedingMark === 1) { r.push(
- `:657` [模板碎片, 7 词, 59 字符] ); } else if (slave.pregSource === SID.PC) { r.push(
- `:659` [模板碎片, 7 词, 62 字符] ); } else if (HG.fetish === Fetish.PREGNANCY) { r.push(
- `:661` [模板碎片, 17 词, 243 字符] ); if (slave.geneticQuirks.superfetation === 2 && V.geneticMappingUpgrade !== 0 && (slave.pregSource === V.HeadGirlID || FutureSocieties.isActive('FSRepopulationFocus'))) { const outcome = tryKnockMeUp(slave, 100, 2, HG)
- `:672` [模板碎片, 8 词, 113 字符] ); } } } else { if (HG.fetishKnown === 1) { if (slave.bellyPreg > 500) { r.push(
- `:924` [模板碎片, 19 词, 207 字符] ); if (canDoAnal(slave)) { analUse += 10; seX(slave, "anal", HG, "penetrative", 10); checkSlavePreg(10, 1); } } else if (HG.fetish === Fetish.CUMSLUT && HG.fetishKnown === 1) { r.push(
- `:931` [模板碎片, 19 词, 176 字符] ); seX(slave, "oral", HG, "penetrative", 20); seX(HG, "oral", slave, "penetrative", 10); } else if (HG.fetish === Fetish.MASOCHIST && HG.fetishKnown === 1) { r.push(
- `:1233` [模板碎片, 105 词, 831 字符] ); slave.hStyle = HG.hStyle; slave.hLength = HG.hLength; } } } } if (!hasEyeColorRule(slave, V.defaultRules)) { /* HG wants sub slave to have same eye color as her */ /* make sure the sub slave has both eyes, missing one
- `:1272` [模板碎片, 9 词, 103 字符] ); } if (getRightEyeColor(slave) !== right) { setEyeColor(slave, right, "right"); r.push(
- `:1351` [模板碎片, 30 词, 338 字符] ); r.push(rulesAutosurgery(slave, getHGSurgeryTargets())); } if (HG.fetishKnown === 1) { if (HG.fetish === Fetish.SADIST && HG.fetishStrength > 95 && V.seeExtreme === 1 && slave.fetish !== Fetish.MINDBROKEN) { if (slave.
- `:1388` [散文, 14 词, 193 字符] ); slave.devotion -= 20; slave.trust -= 20; slave.balls = 0; slave.scrotum = 0; surgeryDamage(slave, 20); } } if (slave.devotion < -90) { r.push(
- `:1412` [模板碎片, 25 词, 290 字符] ); slave.trust -= 10; slave.balls = 0; surgeryDamage(slave, 20); } } } else if (HG.energy > 95) { if (slave.health.condition > 40 && slave.heels === 0 && hasAnyNaturalLegs(slave) && slave.devotion <= 50 && slave.fetish !
- `:1436` [模板碎片, 24 词, 290 字符] ); slave.heightImplant = 1; slave.height += 10; surgeryDamage(slave, 20); } } } } /** * @param {FC.SlaveState} slave * @param {FC.SlaveState} HG */ function HGEnjoyment(slave, HG) { if (V.HGSuiteEquality !== 0) { if (sla
- `:1452` [散文, 6 词, 73 字符] ); HG.devotion += 1; slave.devotion += 1; } else { r.push(
- `:1456` [散文, 9 词, 134 字符] ); } } else { const hgEnjoyment = V.HGSuiteSurgery + V.HGSuiteDrugs + V.HGSuiteHormones; if (hgEnjoyment > 2) { r.push(
- `:1461` [模板碎片, 6 词, 71 字符] ); HG.devotion += 5; } else if (hgEnjoyment === 2) { r.push(
- `:1464` [模板碎片, 6 词, 71 字符] ); HG.devotion += 3; } else if (hgEnjoyment === 1) { r.push(

## `src/endWeek/saLongTermEffects.js` （57 条，14762 字符）

- `:1553` [模板碎片, 43 词, 529 字符] ); } } } } } } } /** * @param {FC.SlaveState} slave * */ function mentalTension(slave) { const pcTraining = V.personalAttention.task === PersonalAttention.TRAINING && !onBedRest(V.PC, true); const attentionObjective = V.
- `:1576` [模板碎片, 8 词, 93 字符] ); slave.devotion++; slave.trust++; } else if (effect === 1) { r.push(
- `:1580` [模板碎片, 8 词, 102 字符] ); slave.behavioralFlaw = BehavioralFlaw.ANOREXIC; } else if (effect === 2) { r.push(
- `:1583` [模板碎片, 8 词, 104 字符] ); slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS; } else if (effect === 3) { r.push(
- `:1586` [散文, 6 词, 82 字符] ); slave.behavioralFlaw = BehavioralFlaw.DEVOUT; } else { r.push(
- `:1589` [模板碎片, 20 词, 252 字符] ); slave.behavioralFlaw = BehavioralFlaw.LIBERATED; } } } } if (slave.sexualFlaw === SexualFlaw.NONE) { if (slave.devotion < -20) { if (random(1, 500) > 500 + slave.devotion) { const effect = random(1, 6); r.push(
- `:1604` [模板碎片, 8 词, 95 字符] ); slave.sexualFlaw = SexualFlaw.APATHETIC; } else if (effect === 2) { r.push(
- `:1613` [模板碎片, 8 词, 91 字符] ); slave.sexualFlaw = SexualFlaw.CRUDE; } else if (effect === 5) { r.push(
- `:1636` [模板碎片, 11 词, 130 字符] ); } } /** * @param {FC.SlaveState} slave * */ function breedingMark(slave) { if (slave.devotion < -20) { r.push(
- `:1646` [散文, 7 词, 75 字符] ); slave.devotion -= 10; } else if (slave.devotion <= 50) { r.push(
- `:1649` [模板碎片, 12 词, 148 字符] ); slave.devotion -= 5; if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk !== BehavioralQuirk.CONFIDENT) { r.push(
- `:1652` [散文, 6 词, 81 字符] ); slave.behavioralFlaw = BehavioralFlaw.ARROGANT; } } else { r.push(
- `:1671` [模板碎片, 7 词, 88 字符] ); } else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) { r.push(
- `:1732` [模板碎片, 9 词, 110 字符] ); slave.trust++; } else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) { r.push(
- `:1735` [模板碎片, 9 词, 114 字符] ); slave.devotion -= 2; } else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) { r.push(
- `:1738` [散文, 6 词, 82 字符] ); slave.trust++; slave.devotion += 2; } else { r.push(
- `:1748` [模板碎片, 9 词, 122 字符] ); slave.devotion--; slave.trust--; } } } else { if (slave.onDiet !== 1) { r.push(
- `:1755` [散文, 6 词, 81 字符] ); slave.devotion += 2; slave.trust -= 3; } else { r.push(
- `:1759` [模板碎片, 11 词, 147 字符] ); slave.devotion++; slave.trust++; } } } else { if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) { r.push(
- `:1766` [模板碎片, 9 词, 103 字符] ); slave.trust++; } else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) { r.push(
- `:1783` [模板碎片, 7 词, 86 字符] ); } else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) { r.push(
- `:1824` [散文, 8 词, 105 字符] ); slave.trust -= 5; slave.devotion++; slave.weight++; } else { r.push(
- `:1926` [散文, 16 词, 155 字符] ); slave.devotion += 5; slave.trust += 3; } else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) { r.push(
- `:1930` [散文, 7 词, 78 字符] ); slave.trust += 2; } else if (slave.devotion >= -20) { r.push(
- `:1939` [散文, 6 词, 79 字符] ); slave.devotion += 10; slave.trust -= 30; } else { r.push(
- `:1943` [模板碎片, 23 词, 242 字符] ); slave.devotion += 20; slave.trust -= 50; } } else if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs")) { if (slave.devotion > 50) { r.push(
- `:1949` [散文, 7 词, 76 字符] ); slave.trust += 4; } else if (slave.devotion > 20) { r.push(
- `:1972` [散文, 16 词, 155 字符] ); slave.devotion += 3; slave.trust += 1; } else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) { r.push(
- `:1976` [散文, 7 词, 78 字符] ); slave.trust += 2; } else if (slave.devotion >= -20) { r.push(
- `:1979` [散文, 6 词, 78 字符] ); slave.devotion += 5; slave.trust -= 10; } else { r.push(
- `:1983` [模板碎片, 16 词, 205 字符] ); slave.devotion += 10; slave.trust -= 25; } } visionFlag = -2; } else if (getBestVision(slave) === 1) { if (!canSeePerfectly(slave)) { if (slave.devotion > 50) { r.push(
- `:2010` [散文, 16 词, 133 字符] ); slave.devotion += 1; } else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) { r.push(
- `:2016` [模板碎片, 12 词, 164 字符] ); slave.devotion -= 1; } visionFlag = -1; } } if (visionFlag === -1) { if (slave.hears === -2) { if (slave.devotion > 50) { r.push(
- `:2025` [散文, 7 词, 76 字符] ); slave.trust += 3; } else if (slave.devotion > 20) { r.push(
- `:2028` [散文, 16 词, 155 字符] ); slave.devotion += 3; slave.trust += 3; } else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) { r.push(
- `:2032` [散文, 7 词, 78 字符] ); slave.trust += 5; } else if (slave.devotion >= -20) { r.push(
- `:2038` [模板碎片, 17 词, 185 字符] ); slave.trust -= 30; slave.devotion -= 10; } } else if (slave.hears === -1) { if (slave.earwear !== "hearing aids") { if (slave.devotion > 50) { r.push(
- `:2047` [散文, 18 词, 160 字符] ); slave.devotion += 3; slave.trust -= 3; } else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) { r.push(
- `:2054` [模板碎片, 16 词, 170 字符] ); slave.trust -= 5; } } } else if (slave.hears === 0) { if (slave.earwear === "muffling ear plugs") { if (slave.devotion > 50) { r.push(
- `:2063` [散文, 18 词, 160 字符] ); slave.devotion += 3; slave.trust -= 3; } else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) { r.push(
- `:2070` [模板碎片, 12 词, 154 字符] ); slave.devotion -= 5; } } } } else if (visionFlag !== -2) { if (slave.hears === -2) { if (slave.devotion > 50) { r.push(
- `:2078` [散文, 7 词, 76 字符] ); slave.trust += 1; } else if (slave.devotion > 20) { r.push(
- `:2099` [散文, 16 词, 136 字符] ); slave.devotion += 1; } else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) { r.push(
- `:2105` [模板碎片, 16 词, 170 字符] ); slave.trust -= 1; } } } else if (slave.hears === 0) { if (slave.earwear === "muffling ear plugs") { if (slave.devotion > 50) { r.push(
- `:2131` [散文, 16 词, 151 字符] ); slave.devotion += 3; slave.trust += 1; } else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) { r.push(
- `:2135` [散文, 7 词, 75 字符] ); slave.trust += 2; } else if (slave.devotion >= -20) { r.push(
- `:2138` [散文, 6 词, 74 字符] ); slave.devotion += 5; slave.trust -= 10; } else { r.push(
- `:2188` [模板碎片, 15 词, 178 字符] ); } } } else if (slave.accent >= 3) { if (weeksLearningLinguaFranca > minWeeks) { slave.accent -= 1; if (slave.voice === 0 || slave.lips > 95) { r.push(
- `:2277` [散文, 13 词, 178 字符] ); TerminatePregnancy(slave); actX(slave, "abortions"); cashX(-100000, "fines", slave); V.failedElite += 150; if (slave.abortionTat > -1) { r.push(
- `:2283` [模板碎片, 338 词, 4105 字符] ); slave.abortionTat++; cashX(forceNeg(V.modCost), "slaveMod", slave); } } } } } /** * @param {FC.SlaveState} slave * */ function mainLaborTriggers(slave) { if (slave.pregControl !== GestationDrug.LABOR && slave.assignme
- `:2404` [散文, 9 词, 118 字符] ); slave.devotion -= 25 * slave.pregType; } } else if (slave.devotion < -50) { r.push(
- `:2420` [散文, 9 词, 117 字符] ); slave.devotion -= 25; slave.trust -= 25; } else if (slave.devotion < -20) { r.push(
- `:2434` [模板碎片, 11 词, 140 字符] ); } slave.devotion -= 10; slave.trust -= 20; } else if (slave.fetish === Fetish.PREGNANCY) { r.push(
- `:2459` [散文, 9 词, 125 字符] ); } slave.devotion -= 5; slave.trust -= 5; } else if (slave.devotion <= 50) { r.push(
- `:2475` [模板碎片, 127 词, 1629 字符] ); cashX(forceNeg(V.modCost), "slaveMod", slave); } miscarriage = 1; } } } if (V.seeExtreme === 1) { if (miscarriage !== 1 && slave.bellyPreg >= 100000 && slave.geneMods.rapidCellGrowth !== 1) { // If she can't relieve t
- `:2523` [模板碎片, 5 词, 84 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:2529` [模板碎片, 166 词, 2005 字符] ); } } } } } } } /** * @param {FC.SlaveState} slave * */ function slaveDeath(slave) { let deathSeed; if (burstCheck(slave)) { // already scheduled for a different kind of death } else { if (slave.health.health <= -90 && 

## `src/endWeek/saLongTermPhysicalEffects.js` （1 条，725 字符）

- `:711` [模板碎片, 94 词, 725 字符] s effect on ovaryAge slave.ovaryAge += 5; // Since we are using .physicalAge, we need to manipulate things to prevent the possibility of pregnancy. } } } } /** * @param {FC.SlaveState} slave * */ function NCSEffects(slav

## `src/endWeek/saPleaseYou.js` （149 条，42215 字符）

- `:17` [模板碎片, 181 词, 1734 字符] t divide by zero const energyPerSlave = Math.max(Math.ceil((V.PC.need - (V.PCSlutContacts === 2 ? 50 : 0) + (V.personalAttention.task === PersonalAttention.SEX ? 20 : 0)) / fuckSlavesCount), 0); // lets say about 2~3 nee
- `:707` [模板碎片, 6 词, 88 字符] ); } } } if (slave.sexualFlaw === SexualFlaw.HATESPEN) { r.push(
- `:712` [模板碎片, 6 词, 74 字符] ); } if (slave.sexualFlaw === SexualFlaw.APATHETIC) { r.push(
- `:721` [模板碎片, 22 词, 268 字符] ); if (V.PC.dick === 0) { tryKnockMeUp(V.PC, (.1 * vaginalUse) - 50, 2, V.PC); } } if (slave.fetish !== Fetish.MINDBROKEN) { if (slave.sexualFlaw === SexualFlaw.HATESPEN && slave.devotion > 50 && excessSex < excessSexLim
- `:728` [模板碎片, 19 词, 225 字符] ); slave.sexualFlaw = SexualFlaw.NONE; } else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.STRUGGLE && excessSex >= excessSexLimit && excessSex >= random(-100, 100)) { r.push(
- `:731` [散文, 9 词, 107 字符] ); slave.sexualFlaw = SexualFlaw.HATESPEN; } if (slave.skill.vaginal < 100) { r.push(
- `:791` [模板碎片, 153 词, 1561 字符] ); if (nullPC || PCNoTool) { playerNeed -= (vaginalUse * .2); } else { playerNeed -= vaginalUse; } slaveNeed -= (vaginalUse * vaginalPleasure); excessSex = 0; } if (V.PC.dick !== 0 && canPenetrate(V.PC)) { tryKnockMeUp(s
- `:846` [模板碎片, 6 词, 59 字符] ); if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:848` [散文, 6 词, 69 字符] ); qualitySex = 1; } else if (slave.trust < -20) { r.push(
- `:851` [模板碎片, 8 词, 90 字符] ); qualitySex--; } else if (slave.trust > 20 && slave.devotion <= 20) { r.push(
- `:854` [散文, 6 词, 74 字符] ); qualitySex -= 10; } else if (slave.devotion < -20) { r.push(
- `:857` [散文, 6 词, 73 字符] ); qualitySex -= 5; } else if (slave.devotion <= 20) { r.push(
- `:860` [散文, 6 词, 70 字符] ); qualitySex--; } else if (slave.devotion <= 50) { r.push(
- `:863` [模板碎片, 10 词, 109 字符] ); qualitySex++; } else if (slave.fetishKnown === 1 && slave.fetish === Fetish.BUTTSLUT) { r.push(
- `:879` [模板碎片, 45 词, 529 字符] ); qualitySex += 2; } if (slave.assignment === Job.CONCUBINE) { qualitySex += 6; } else if (slave.assignment === Job.MASTERSUITE) { qualitySex += 3; } if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devot
- `:897` [模板碎片, 12 词, 140 字符] ); } analUse = qualitySex; } else if (slave.assignment === Job.MASTERSUITE) { if (excessSex >= excessSexLimit) { r.push(
- `:902` [散文, 5 词, 75 字符] ); analUse = qualitySex + excessSexLimit -1; } else { r.push(
- `:908` [模板碎片, 22 词, 267 字符] ); } // cull excess if satisfied if (excessSex > 0) { if (qualitySex * analQuality >= energyPerSlave) { analUse = analUse - excessSex; excessSex = 0; } } if (slave.fetish === Fetish.MINDBROKEN) { if (analUse >= 200) { r.
- `:931` [模板碎片, 10 词, 120 字符] ); excessSex = 0; } else if (slave.trust >= -20 && slave.devotion <= 20) { if (analUse >= 200) { r.push(
- `:935` [散文, 8 词, 99 字符] ); slave.devotion -= 15; slave.trust -= 30; } else if (analUse >= 100) { r.push(
- `:939` [散文, 8 词, 98 字符] ); slave.devotion -= 10; slave.trust -= 20; } else if (analUse >= 50) { r.push(
- `:943` [散文, 8 词, 97 字符] ); slave.devotion -= 7; slave.trust -= 15; } else if (analUse >= 14) { r.push(
- `:947` [散文, 8 词, 96 字符] ); slave.devotion -= 5; slave.trust -= 15; } else if (analUse >= 7) { r.push(
- `:951` [散文, 6 词, 77 字符] ); slave.devotion -= 3; slave.trust -= 9; } else { r.push(
- `:964` [模板碎片, 9 词, 47 字符] mostly just ended up using ${him} as a cum dump
- `:964` [散文, 7 词, 92 字符] ); } } } else if (slave.devotion <= 20) { if (analUse >= 200) { r.push(
- `:969` [散文, 6 词, 74 字符] ); slave.devotion += 6; } else if (analUse >= 100) { r.push(
- `:972` [散文, 6 词, 73 字符] ); slave.devotion += 5; } else if (analUse >= 50) { r.push(
- `:975` [散文, 6 词, 73 字符] ); slave.devotion += 4; } else if (analUse >= 14) { r.push(
- `:978` [散文, 6 词, 72 字符] ); slave.devotion += 3; } else if (analUse >= 7) { r.push(
- `:992` [模板碎片, 9 词, 47 字符] mostly just ended up using ${him} as a cum dump
- `:997` [散文, 8 词, 97 字符] ); slave.devotion += 3; slave.trust += 1; } else if (analUse >= 100) { r.push(
- `:1001` [散文, 8 词, 96 字符] ); slave.devotion += 3; slave.trust += 1; } else if (analUse >= 50) { r.push(
- `:1005` [散文, 8 词, 96 字符] ); slave.devotion += 3; slave.trust += 1; } else if (analUse >= 14) { r.push(
- `:1009` [散文, 8 词, 95 字符] ); slave.devotion += 3; slave.trust += 1; } else if (analUse >= 7) { r.push(
- `:1013` [散文, 6 词, 77 字符] ); slave.devotion += 2; slave.trust += 1; } else { r.push(
- `:1017` [模板碎片, 10 词, 124 字符] ); slave.devotion += 1; slave.trust += 1; } if (slave.sexualFlaw === SexualFlaw.ANALADDICT) { r.push(
- `:1026` [散文, 7 词, 90 字符] ); } slave.trust += 3; } else if (excessSex < excessSexLimit) { r.push(
- `:1030` [散文, 10 词, 89 字符] ); if (excessSex > 0) { // qualitySex should always be at least 1 here r.push(
- `:1032` [模板碎片, 10 词, 102 字符] ); } } else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape r.push(
- `:1035` [模板碎片, 9 词, 96 字符] ); slave.trust += 2; } else if (slave.sexualFlaw === SexualFlaw.NEGLECT) { r.push(
- `:1041` [模板碎片, 67 词, 893 字符] ); slave.trust -= Math.min(Math.trunc(excessSex / 3), 20); } } if (qualitySex >= analUse || slave.sexualFlaw === SexualFlaw.ANALADDICT || slave.fetish === Fetish.MINDBROKEN) { slaveNeed -= (analUse * (5 * analPleasure));
- `:1070` [模板碎片, 13 词, 136 字符] ); } } else if (qualitySex > 0) { if (slave.fetish !== Fetish.MINDBROKEN) { if (slave.skill.anal >= 100) { r.push(
- `:1132` [模板碎片, 19 词, 220 字符] ); slave.sexualFlaw = SexualFlaw.NONE; } else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.PAINAL && excessSex >= excessSexLimit && excessSex >= random(-100, 100)) { r.push(
- `:1135` [散文, 9 词, 101 字符] ); slave.sexualFlaw = SexualFlaw.HATESANAL; } if (slave.skill.anal < 100) { r.push(
- `:1139` [模板碎片, 14 词, 172 字符] ); r.push(slaveSkillIncrease('anal', slave, trainingEfficiency)); } } if (slave.fetish === Fetish.BUTTSLUT) { if (slave.fetishKnown === 1) { r.push(
- `:1158` [散文, 15 词, 186 字符] ); } slave.devotion += 2; } else if (fetishChange > random(0, 100)) { slave.fetishKnown = 1; slave.fetishStrength = 10; slave.fetish = Fetish.BUTTSLUT; r.push(
- `:1188` [模板碎片, 165 词, 1644 字符] ); if (nullPC || PCNoTool) { playerNeed -= (analUse * .2); } else { playerNeed -= analUse; } slaveNeed -= (analUse * analPleasure); excessSex = 0; } if (V.PC.dick !== 0 && canPenetrate(V.PC)) { tryKnockMeUp(slave, analUs
- `:1247` [模板碎片, 6 词, 59 字符] ); if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:1249` [散文, 6 词, 69 字符] ); qualitySex = 1; } else if (slave.trust < -20) { r.push(
- `:1252` [模板碎片, 6 词, 70 字符] ); if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) { r.push(
- `:1256` [模板碎片, 8 词, 99 字符] ); } qualitySex -= 2; } else if (slave.trust > 20 && slave.devotion <= 20) { r.push(
- `:1260` [模板碎片, 6 词, 70 字符] ); if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) { r.push(
- `:1268` [散文, 6 词, 74 字符] ); qualitySex -= 10; } else if (slave.devotion < -20) { r.push(
- `:1271` [模板碎片, 6 词, 70 字符] ); if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) { r.push(
- `:1279` [散文, 6 词, 79 字符] ); } qualitySex -= 5; } else if (slave.devotion <= 20) { r.push(
- `:1289` [散文, 6 词, 76 字符] ); } qualitySex--; } else if (slave.devotion <= 50) { r.push(
- `:1299` [模板碎片, 10 词, 114 字符] ); } qualitySex++; } else if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT) { r.push(
- `:1350` [模板碎片, 45 词, 536 字符] ); } qualitySex += 5; } if (slave.assignment === Job.CONCUBINE) { qualitySex += 10; } else if (slave.assignment === Job.MASTERSUITE) { qualitySex += 5; } if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.de
- `:1369` [模板碎片, 12 词, 140 字符] ); } oralUse = qualitySex; } else if (slave.assignment === Job.MASTERSUITE) { if (excessSex >= excessSexLimit) { r.push(
- `:1374` [散文, 5 词, 75 字符] ); oralUse = qualitySex + excessSexLimit -1; } else { r.push(
- `:1380` [模板碎片, 24 词, 278 字符] ); } // cull excess if satisfied if (excessSex > 0) { if (qualitySex * oralQuality >= energyPerSlave) { oralUse = oralUse - excessSex; excessSex = 0; } } if (slave.fetish === Fetish.MINDBROKEN) { if (V.PC.dick !== 0 || n
- `:1408` [模板碎片, 17 词, 157 字符] ); slave.need = 0; // maybe inflate her with cum? } else if (slave.trust >= -20 && slave.devotion <= 20) { if (V.PC.dick !== 0) { r.push(
- `:1420` [散文, 8 词, 99 字符] ); slave.devotion -= 15; slave.trust -= 30; } else if (oralUse >= 100) { r.push(
- `:1424` [散文, 8 词, 98 字符] ); slave.devotion -= 10; slave.trust -= 20; } else if (oralUse >= 50) { r.push(
- `:1428` [散文, 8 词, 97 字符] ); slave.devotion -= 7; slave.trust -= 15; } else if (oralUse >= 14) { r.push(
- `:1432` [散文, 8 词, 96 字符] ); slave.devotion -= 5; slave.trust -= 15; } else if (oralUse >= 7) { r.push(
- `:1436` [散文, 6 词, 77 字符] ); slave.devotion -= 3; slave.trust -= 9; } else { r.push(
- `:1449` [模板碎片, 8 词, 93 字符] ); } } } else if (slave.devotion <= 20) { if (V.PC.dick !== 0) { r.push(
- `:1461` [散文, 6 词, 74 字符] ); slave.devotion += 6; } else if (oralUse >= 100) { r.push(
- `:1464` [散文, 6 词, 73 字符] ); slave.devotion += 5; } else if (oralUse >= 50) { r.push(
- `:1467` [散文, 6 词, 73 字符] ); slave.devotion += 4; } else if (oralUse >= 14) { r.push(
- `:1470` [散文, 6 词, 72 字符] ); slave.devotion += 3; } else if (oralUse >= 7) { r.push(
- `:1493` [模板碎片, 13 词, 132 字符] ); } else if (nullPC) { if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT && V.PC.balls !== 0) { r.push(
- `:1504` [散文, 8 词, 97 字符] ); slave.devotion += 3; slave.trust += 1; } else if (oralUse >= 100) { r.push(
- `:1508` [散文, 8 词, 96 字符] ); slave.devotion += 3; slave.trust += 1; } else if (oralUse >= 50) { r.push(
- `:1512` [散文, 8 词, 96 字符] ); slave.devotion += 3; slave.trust += 1; } else if (oralUse >= 14) { r.push(
- `:1516` [散文, 8 词, 95 字符] ); slave.devotion += 3; slave.trust += 1; } else if (oralUse >= 7) { r.push(
- `:1520` [散文, 6 词, 77 字符] ); slave.devotion += 2; slave.trust += 1; } else { r.push(
- `:1524` [模板碎片, 12 词, 150 字符] ); slave.devotion += 1; slave.trust += 1; } if (slave.sexualFlaw === SexualFlaw.CUMADDICT) { if (!hasAnyFluids) { r.push(
- `:1530` [散文, 6 词, 81 字符] ); slave.devotion -= 5; slave.trust -= 2; } else { r.push(
- `:2434` [模板碎片, 10 词, 111 字符] ); } } } else if (V.PC.preg > V.PC.pregData.normalBirth * .66 && V.PC.pregMood === 2) { r.push(
- `:2440` [散文, 6 词, 77 字符] ); qualitySex -= 15; } else if (slave.devotion < -20) { r.push(
- `:2443` [散文, 6 词, 77 字符] ); qualitySex -= 10; } else if (slave.devotion <= 20) { r.push(
- `:2446` [模板碎片, 10 词, 117 字符] ); qualitySex -= 5; } else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE) { r.push(
- `:2454` [模板碎片, 51 词, 679 字符] ); qualitySex += 10; } if (slave.assignment === Job.CONCUBINE) { qualitySex += 10; } else if (slave.assignment === Job.MASTERSUITE) { qualitySex += 5; } if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.dev
- `:2474` [模板碎片, 8 词, 104 字符] ); if (slave.trust >= -20 && slave.devotion <= 20) { if (penetrativeUse >= 200) { r.push(
- `:2477` [散文, 8 词, 110 字符] ); slave.devotion -= 15; slave.trust -= 20; } else if (penetrativeUse >= 100) { r.push(
- `:2481` [散文, 8 词, 109 字符] ); slave.devotion -= 12; slave.trust -= 20; } else if (penetrativeUse >= 50) { r.push(
- `:2485` [散文, 8 词, 109 字符] ); slave.devotion -= 10; slave.trust -= 20; } else if (penetrativeUse >= 14) { r.push(
- `:2489` [散文, 8 词, 107 字符] ); slave.devotion -= 8; slave.trust -= 20; } else if (penetrativeUse >= 7) { r.push(
- `:2493` [散文, 6 词, 82 字符] ); slave.devotion -= 5; slave.trust -= 15; } else { r.push(
- `:2805` [散文, 9 词, 98 字符] , qualitySex + straponUse); tryKnockMeUp(V.PC, qualitySex, 0, slave); } else { seX(slave, 
- `:2820` [模板碎片, 88 词, 826 字符] ); acts = libidoToActs; if (acts > 200) { penetrativeUse = random(acts, acts + 35); } else if (acts > 100) { penetrativeUse = random(acts, acts + 30); } else if (acts > 50) { penetrativeUse = random(acts, acts + 15); } e
- `:2877` [模板碎片, 28 词, 380 字符] }.`); qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse); excessSex = penetrativeUse - qualitySex; // cull excess if satisfied if (excessSex > 0) { if (qualitySex * penetrativeQuality >= energyPerSlave) { pen
- `:3051` [散文, 7 词, 85 字符] ); slave.trust += 2; } } else if (slave.devotion <= 20) { r.push(
- `:3057` [散文, 6 词, 82 字符] ); slave.trust += 10; } else if (penetrativeUse >= 100) { r.push(
- `:3060` [散文, 6 词, 81 字符] ); slave.trust += 10; } else if (penetrativeUse >= 50) { r.push(
- `:3063` [散文, 6 词, 81 字符] ); slave.trust += 10; } else if (penetrativeUse >= 14) { r.push(
- `:3066` [散文, 6 词, 80 字符] ); slave.trust += 10; } else if (penetrativeUse >= 7) { r.push(
- `:3083` [散文, 8 词, 108 字符] ); slave.devotion += 3; slave.trust += 3; } else if (penetrativeUse >= 100) { r.push(
- `:3087` [散文, 8 词, 107 字符] ); slave.devotion += 3; slave.trust += 3; } else if (penetrativeUse >= 50) { r.push(
- `:3091` [散文, 8 词, 107 字符] ); slave.devotion += 3; slave.trust += 3; } else if (penetrativeUse >= 14) { r.push(
- `:3095` [散文, 8 词, 106 字符] ); slave.devotion += 3; slave.trust += 3; } else if (penetrativeUse >= 7) { r.push(
- `:3099` [散文, 6 词, 81 字符] ); slave.devotion += 2; slave.trust += 2; } else { r.push(
- `:3148` [模板碎片, 13 词, 172 字符] ); if (V.PC.dick === 0) { tryKnockMeUp(V.PC, (.1 * penetrativeUse) - 50, 2, V.PC); } } if (slave.sexualFlaw === SexualFlaw.APATHETIC) { r.push(
- `:3154` [模板碎片, 17 词, 205 字符] ); } } if (slave.fetish !== Fetish.MINDBROKEN) { if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && V.PC.dick === 0 && slave.devotion > 20) { r.push(
- `:3159` [模板碎片, 13 词, 158 字符] ); slave.behavioralFlaw = BehavioralFlaw.NONE; } if (slave.skill.penetrative < 100 && (slave.devotion >= -20 || slave.trust > 20)) { r.push(
- `:3163` [散文, 7 词, 110 字符] ); r.push(slaveSkillIncrease("penetrative", slave, trainingEfficiency)); } } } else { r.push(
- `:3182` [模板碎片, 34 词, 484 字符] ); if (!nullPC) { playerNeed -= ((qualitySex * 1) + (excessSex * 0.4)); } else { playerNeed += ((qualitySex * 0.1) + (excessSex * 0.1)); } slaveNeed -= ((qualitySex * penetrativePleasure) + (excessSex * penetrativePleasu
- `:3204` [散文, 8 词, 86 字符] ); slave.devotion += 3; slave.trust += 1; } else if (acts >= 100) { r.push(
- `:3208` [散文, 8 词, 85 字符] ); slave.devotion += 3; slave.trust += 1; } else if (acts >= 50) { r.push(
- `:3212` [散文, 8 词, 85 字符] ); slave.devotion += 3; slave.trust += 1; } else if (acts >= 14) { r.push(
- `:3216` [散文, 8 词, 84 字符] ); slave.devotion += 3; slave.trust += 1; } else if (acts >= 7) { r.push(
- `:3220` [散文, 6 词, 69 字符] ); slave.devotion += 2; slave.trust += 1; } else { r.push(
- `:3224` [模板碎片, 1072 词, 13342 字符] ); slave.devotion += 1; slave.trust += 1; } } /** * @param {FC.SlaveState} slave */ function useAllHoles(slave) { let showExcessReport = false; let oralUseQuality = 1; let analUseQuality = 1; let vaginalUseQuality = 1; l
- `:3814` [模板碎片, 8 词, 94 字符] ); if (slave.dick !== 0 && canAchieveErection(slave) && !slave.chastityPenis) { r.push(
- `:3819` [散文, 9 词, 105 字符] ); if (excessSex > 0) { showExcessReport = true; } } else if (slave.trust < -20) { r.push(
- `:3824` [模板碎片, 6 词, 64 字符] ); if (canDoAnal(slave) && canDoVaginal(slave)) { r.push(
- `:3826` [模板碎片, 10 词, 107 字符] ); if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) { r.push(
- `:3832` [模板碎片, 16 词, 164 字符] ); } else if (slave.vagina === -1 && canDoAnal(slave)) { if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) { r.push(
- `:3839` [模板碎片, 18 词, 186 字符] ); } else if (slave.vagina > -1 && !canDoVaginal(slave) && canDoAnal(slave)) { if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) { r.push(
- `:3848` [模板碎片, 10 词, 107 字符] ); if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) { r.push(
- `:3853` [模板碎片, 8 词, 94 字符] ); if (slave.dick !== 0 && canAchieveErection(slave) && !slave.chastityPenis) { r.push(
- `:3855` [模板碎片, 12 词, 130 字符] ); } if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) { if (showExcessReport) { r.push(
- `:3861` [模板碎片, 9 词, 103 字符] ); } } else if (slave.assignment === Job.MASTERSUITE) { if (showExcessReport) { r.push(
- `:3891` [散文, 9 词, 124 字符] ); if (excessSex > 0) { showExcessReport = true; } else { showExcessReport = false; } } else { r.push(
- `:3898` [模板碎片, 6 词, 70 字符] ); if (slave.dick !== 0 && canAchieveErection(slave)) { r.push(
- `:3900` [模板碎片, 8 词, 95 字符] ); } if (slave.assignment === Job.MASTERSUITE) { if (showExcessReport) { r.push(
- `:3912` [散文, 8 词, 92 字符] ); slave.devotion -= 15; slave.trust -= 30; } else if (acts >= 100) { r.push(
- `:3916` [散文, 8 词, 91 字符] ); slave.devotion -= 10; slave.trust -= 20; } else if (acts >= 50) { r.push(
- `:3920` [散文, 8 词, 90 字符] ); slave.devotion -= 7; slave.trust -= 15; } else if (acts >= 14) { r.push(
- `:3924` [散文, 8 词, 89 字符] ); slave.devotion -= 5; slave.trust -= 15; } else if (acts >= 7) { r.push(
- `:3928` [散文, 6 词, 73 字符] ); slave.devotion -= 3; slave.trust -= 9; } else { r.push(
- `:3936` [模板碎片, 19 词, 233 字符] ); showExcessReport = false; } if (showExcessReport && excessSex >= excessSexLimit) { if (slave.sexualFlaw !== SexualFlaw.SELFHATING && slave.sexualFlaw !== SexualFlaw.NEGLECT) { if (slave.devotion > 50) { r.push(
- `:3943` [散文, 9 词, 102 字符] ); slave.devotion -= 3; slave.trust -= 5; } else if (slave.devotion > 20) { r.push(
- `:3947` [散文, 7 词, 74 字符] ); slave.trust -= 3; } else if (slave.trust < -20) { r.push(
- `:3950` [模板碎片, 213 词, 3094 字符] ); slave.devotion -= 5; slave.trust -= 5; } } } if (slave.fuckdoll === 0) { if (qualitySex >= acts || slave.fetish === Fetish.MINDBROKEN) { if (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT) { playerNeed -= (oralU
- `:4045` [模板碎片, 15 词, 170 字符] ); r.push(slaveSkillIncrease('oral', slave, trainingEfficiency)); } else if (slave.skill.vaginal < 100 && slave.vagina > 0 && canDoVaginal(slave)) { r.push(
- `:4048` [模板碎片, 15 词, 167 字符] ); r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency)); } else if (slave.skill.anal < 100 && slave.anus !== 0 && canDoAnal(slave)) { r.push(
- `:4051` [模板碎片, 180 词, 2039 字符] ); r.push(slaveSkillIncrease('anal', slave, trainingEfficiency)); } } } else { if (!nullPC) { playerNeed -= (oralUse * oralQuality); } else { // No release due to null, so builds arousal. playerNeed += (oralUse * oralQua
- `:4131` [模板碎片, 37 词, 431 字符] ); } } /** * @param {FC.ReportSlave} slave * */ function cleanupSlaveNeed(slave) { if (slave.geneMods.aggressiveSperm === 1 && slave.balls > 0 && slave.vasectomy !== 1 && isVirile(slave)) { slaveNeed *= 2.1; } slave.need
- `:4152` [模板碎片, 9 词, 87 字符] ); if (slave.health.tired > 60) { if (slave.health.illness === 1) { r.push(
- `:4189` [模板碎片, 6 词, 87 字符] ); } } } if (slave.health.condition < 0 && random(1, 100) > 50) { r.push(
- `:4194` [模板碎片, 10 词, 115 字符] ); improveCondition(slave, 10); } if (slave.assignment === Job.MASTERSUITE) { if (!canFuck) { r.push(
- `:4201` [模板碎片, 12 词, 115 字符] ); } tired(slave); } else if (slave.assignment === Job.FUCKTOY) { if (slaveResting(slave)) { r.push(
- `:4206` [模板碎片, 8 词, 88 字符] ); } else if (slave.health.tired + 11 >= 90 && !willWorkToDeath(slave)) { r.push(
- `:4214` [散文, 6 词, 74 字符] ); slave.devotion -= 10; slave.trust -= 5; } else { r.push(
- `:4671` [散文, 7 词, 44 字符] <span class="red">Sex count mismatch!</span>

## `src/endWeek/saPregnancy.js` （239 条，42009 字符）

- `:94` [散文, 7 词, 72 字符] ); if (slave.preg > slave.pregData.normalBirth / 4) { r.push(
- `:98` [散文, 5 词, 76 字符] ); } discoverPregnancy(slave, true); } } else { r.push(
- `:103` [模板碎片, 14 词, 161 字符] ); } } } /** * @param {FC.SlaveState} slave */ function slowLibidoIncrease(slave) { if (slave.preg > slave.pregData.normalBirth / 4) { r.push(
- `:114` [模板碎片, 15 词, 147 字符] ); slave.energy += 1; } else if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) { r.push(
- `:140` [散文, 10 词, 101 字符] ); slave.energy += 5; } else if (slave.preg > slave.pregData.normalBirth / 1.33) { r.push(
- `:143` [散文, 10 词, 98 字符] ); slave.energy += 3; } else if (slave.preg > slave.pregData.normalBirth / 2) { r.push(
- `:146` [模板碎片, 18 词, 186 字符] ); slave.energy += 2; } else { slowLibidoIncrease(slave); } } else if (slave.fetish === Fetish.PREGNANCY) { if (slave.preg >= slave.pregData.normalBirth) { r.push(
- `:172` [散文, 10 词, 101 字符] ); slave.energy += 7; } else if (slave.preg > slave.pregData.normalBirth / 1.33) { r.push(
- `:175` [散文, 10 词, 98 字符] ); slave.energy += 5; } else if (slave.preg > slave.pregData.normalBirth / 2) { r.push(
- `:178` [模板碎片, 24 词, 256 字符] ); slave.energy += 3; } else { slowLibidoIncrease(slave); } } else { // not pregnancy fetish if (slave.energy < 41) { if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) {
- `:186` [散文, 10 词, 98 字符] ); slave.energy -= 3; } else if (slave.preg >= slave.pregData.normalBirth) { r.push(
- `:189` [散文, 10 词, 104 字符] ); slave.energy -= 4; } else if (slave.preg > slave.pregData.normalBirth / 1.33) { r.push(
- `:192` [散文, 10 词, 101 字符] ); slave.energy -= 3; } else if (slave.preg > slave.pregData.normalBirth / 2) { r.push(
- `:195` [散文, 7 词, 81 字符] ); slave.energy -= 2; } else if (slave.bellyPreg >= 1500) { r.push(
- `:198` [模板碎片, 18 词, 187 字符] ); slave.energy -= 1; } } else if (slave.energy < 61) { if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) { r.push(
- `:203` [散文, 10 词, 98 字符] ); slave.energy -= 1; } else if (slave.preg >= slave.pregData.normalBirth) { r.push(
- `:206` [散文, 10 词, 104 字符] ); slave.energy += 2; } else if (slave.preg > slave.pregData.normalBirth / 1.33) { r.push(
- `:209` [模板碎片, 18 词, 187 字符] ); slave.energy += 1; } } else if (slave.energy < 90) { if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) { r.push(
- `:214` [散文, 10 词, 98 字符] ); slave.energy -= 3; } else if (slave.preg >= slave.pregData.normalBirth) { r.push(
- `:217` [散文, 10 词, 104 字符] ); slave.energy += 4; } else if (slave.preg > slave.pregData.normalBirth / 1.33) { r.push(
- `:220` [散文, 10 词, 101 字符] ); slave.energy += 3; } else if (slave.preg > slave.pregData.normalBirth / 2) { r.push(
- `:223` [模板碎片, 15 词, 164 字符] ); slave.energy += 2; } } else { if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) { r.push(
- `:228` [散文, 10 词, 98 字符] ); slave.energy -= 3; } else if (slave.preg >= slave.pregData.normalBirth) { r.push(
- `:231` [散文, 10 词, 104 字符] ); slave.energy += 2; } else if (slave.preg > slave.pregData.normalBirth / 1.33) { r.push(
- `:234` [散文, 8 词, 77 字符] ); } else if (slave.preg > slave.pregData.normalBirth / 2) { r.push(
- `:236` [模板碎片, 27 词, 344 字符] ); } } } } /** * @param {FC.SlaveState} slave * */ function fetalAdjustment(slave) { const oldCount = slave.pregType; if (slave.preg <= 2 && slave.broodmother === 0) { fetalSplit(slave, 1000); WombCleanYYFetuses(slave); 
- `:254` [散文, 6 词, 57 字符] ); } else if (oldCount > slave.pregType) { r.push(
- `:258` [模板碎片, 104 词, 1235 字符] ); TerminatePregnancy(slave); } } } else if (oldCount > slave.pregType && slave.pregType === 0) { TerminatePregnancy(slave); } } /** * @param {FC.ReportSlave} slave * */ function pregnancyAdjustments(slave) { if (slave.g
- `:303` [模板碎片, 11 词, 105 字符] ); slave.devotion += 1; } else if (slave.devotion <= 20 && slave.pregSource === SID.PC) { r.push(
- `:306` [模板碎片, 6 词, 74 字符] ); slave.devotion -= 1; if (slave.relationship === -3) { r.push(
- `:309` [模板碎片, 13 词, 133 字符] ); slave.devotion -= 5; slave.trust -= -5; } } else if (slave.devotion > 50 && slave.pregSource === SID.PC) { r.push(
- `:314` [模板碎片, 6 词, 74 字符] ); slave.devotion += 1; if (slave.relationship === -3) { r.push(
- `:317` [模板碎片, 12 词, 150 字符] ); slave.devotion += 5; slave.trust += 5; } } if (slave.pregSource === slave.relationshipTarget && slave.relationship > 2) { r.push(
- `:323` [模板碎片, 9 词, 80 字符] ); slave.trust += 1; } else if (slave.pregSource === SID.FUTA) { r.push(
- `:339` [模板碎片, 13 词, 168 字符] ); slave.trust -= 1; } } if (slave.geneticQuirks.uterineHypersensitivity === 2) { if (slave.pregKnown === 1) { if (slave.belly <= 1500) { r.push(
- `:346` [散文, 11 词, 111 字符] ); } else if (slave.preg > slave.pregData.normalBirth / 2) { if (slave.belly <= 10000) { r.push(
- `:351` [模板碎片, 9 词, 105 字符] ); if (slave.fetish !== Fetish.PREGNANCY) { if (slave.fetishStrength > 10) { r.push(
- `:357` [散文, 10 词, 148 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishStrength = 60; slave.fetishKnown = 1; } } else { r.push(
- `:363` [散文, 13 词, 170 字符] ); slave.fetishStrength = Math.clamp(slave.fetishStrength + 1, 0, 100); slave.fetishKnown = 1; } } else if (slave.belly <= 60000) { r.push(
- `:368` [模板碎片, 9 词, 105 字符] ); if (slave.fetish !== Fetish.PREGNANCY) { if (slave.fetishStrength > 10) { r.push(
- `:374` [散文, 10 词, 148 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishStrength = 60; slave.fetishKnown = 1; } } else { r.push(
- `:380` [散文, 13 词, 171 字符] ); slave.fetishStrength = Math.clamp(slave.fetishStrength + 2, 0, 100); slave.fetishKnown = 1; } } else if (slave.belly <= 120000) { r.push(
- `:385` [模板碎片, 9 词, 105 字符] ); if (slave.fetish !== Fetish.PREGNANCY) { if (slave.fetishStrength > 10) { r.push(
- `:391` [散文, 10 词, 148 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishStrength = 60; slave.fetishKnown = 1; } } else { r.push(
- `:397` [散文, 13 词, 171 字符] ); slave.fetishStrength = Math.clamp(slave.fetishStrength + 3, 0, 100); slave.fetishKnown = 1; } } else if (slave.belly <= 300000) { r.push(
- `:402` [模板碎片, 9 词, 105 字符] ); if (slave.fetish !== Fetish.PREGNANCY) { if (slave.fetishStrength > 10) { r.push(
- `:408` [散文, 10 词, 148 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishStrength = 60; slave.fetishKnown = 1; } } else { r.push(
- `:414` [散文, 10 词, 144 字符] ); slave.fetishStrength = Math.clamp(slave.fetishStrength + 5, 0, 100); slave.fetishKnown = 1; } } else { r.push(
- `:419` [模板碎片, 9 词, 105 字符] ); if (slave.fetish !== Fetish.PREGNANCY) { if (slave.fetishStrength > 10) { r.push(
- `:425` [散文, 10 词, 148 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishStrength = 60; slave.fetishKnown = 1; } } else { r.push(
- `:431` [模板碎片, 33 词, 402 字符] ); slave.fetishStrength = Math.clamp(slave.fetishStrength + 10, 0, 100); slave.fetishKnown = 1; } } } } } switch (slave.pregControl) { case GestationDrug.FAST: if (!S.Nurse || slave.assignment !== Job.CLINIC) { if (slave
- `:444` [模板碎片, 8 词, 116 字符] ); slave.devotion += 10; } else if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:457` [模板碎片, 5 词, 71 字符] ); if (slave.geneMods.rapidCellGrowth !== 1) { r.push(
- `:463` [模板碎片, 12 词, 189 字符] ); applyMindbroken(slave); } slave.devotion -= 10; slave.trust -= 10; } } else if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:474` [模板碎片, 9 词, 110 字符] ); } slave.energy += 3; } else if (slave.devotion <= 20 && slave.trust <= 20) { r.push(
- `:478` [模板碎片, 11 词, 130 字符] ); slave.devotion -= 10; slave.trust -= 10; } else if (slave.devotion <= 80 && slave.trust <= 80) { r.push(
- `:492` [模板碎片, 13 词, 143 字符] ); } slave.devotion -= 10; slave.trust -= 10; } else if (slave.devotion <= 20 && slave.pregSource === SID.PC) { r.push(
- `:497` [模板碎片, 14 词, 149 字符] ); slave.devotion -= 5; } break; case GestationDrug.SLOW: if (slave.devotion <= 20 && slave.pregSource === SID.PC) { r.push(
- `:503` [散文, 7 词, 86 字符] ); slave.devotion -= 5; } break; } if (isInduced(slave)) { r.push(
- `:509` [模板碎片, 5 词, 74 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:515` [模板碎片, 7 词, 71 字符] ); } else if (slave.pregControl === GestationDrug.LABOR) { r.push(
- `:517` [模板碎片, 11 词, 108 字符] ); } else if (slave.broodmother === 0) { if (slave.preg > slave.pregData.normalBirth + 1) { r.push(
- `:520` [模板碎片, 5 词, 76 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:526` [模板碎片, 13 词, 119 字符] ); } else if (slave.preg > slave.pregData.normalBirth - 1 && slave.preg > slave.pregData.minLiveBirth) { r.push(
- `:528` [模板碎片, 5 词, 76 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:534` [模板碎片, 13 词, 119 字符] ); } else if (slave.preg > slave.pregData.normalBirth - 2 && slave.preg > slave.pregData.minLiveBirth) { r.push(
- `:536` [模板碎片, 5 词, 76 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:542` [模板碎片, 13 词, 119 字符] ); } else if (slave.preg > slave.pregData.normalBirth - 3 && slave.preg > slave.pregData.minLiveBirth) { r.push(
- `:544` [模板碎片, 5 词, 76 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:550` [模板碎片, 10 词, 111 字符] ); } } else if (slave.broodmother > 0 && slave.preg >= 37) { if (slave.broodmother === 2) { r.push(
- `:554` [模板碎片, 5 词, 76 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:562` [模板碎片, 5 词, 76 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:568` [模板碎片, 24 词, 298 字符] ); } } if (slave.preg > slave.pregData.normalBirth / 2 && random(1, 100) === 69) { if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE) { switch (random(1, 4)) { case 1: sla
- `:576` [散文, 7 词, 96 字符] ); break; case 2: slave.behavioralFlaw = BehavioralFlaw.HATESMEN; r.push(
- `:580` [散文, 7 词, 98 字符] ); break; case 3: slave.behavioralFlaw = BehavioralFlaw.HATESWOMEN; r.push(
- `:584` [散文, 7 词, 98 字符] ); break; case 4: slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS; r.push(
- `:595` [散文, 7 词, 89 字符] ); break; case 2: slave.sexualFlaw = SexualFlaw.HATESANAL; r.push(
- `:599` [散文, 7 词, 88 字符] ); break; case 3: slave.sexualFlaw = SexualFlaw.HATESPEN; r.push(
- `:603` [散文, 7 词, 89 字符] ); break; case 4: slave.sexualFlaw = SexualFlaw.SHAMEFAST; r.push(
- `:607` [散文, 7 词, 89 字符] ); break; case 5: slave.sexualFlaw = SexualFlaw.REPRESSED; r.push(
- `:611` [散文, 7 词, 89 字符] ); break; case 6: slave.sexualFlaw = SexualFlaw.APATHETIC; r.push(
- `:615` [散文, 7 词, 85 字符] ); break; case 7: slave.sexualFlaw = SexualFlaw.CRUDE; r.push(
- `:619` [散文, 7 词, 89 字符] ); break; case 8: slave.sexualFlaw = SexualFlaw.JUDGEMENT; r.push(
- `:623` [模板碎片, 21 词, 233 字符] ); break; } } } if (slave.fetishStrength <= 95 && fetishChangeChance(slave) > random(0, 100) && slave.counter.oral + slave.counter.vaginal + slave.counter.anal > 200 && slave.fetish !== Fetish.PREGNANCY) { r.push(
- `:629` [模板碎片, 182 词, 2189 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishKnown = 1; slave.fetishStrength = 65; } } /** * @param {FC.SlaveState} slave * */ function pregnancyPhysicalEffects(slave) { let boobTarget; const slimnessFoodMod = V.arcol
- `:703` [散文, 8 词, 111 字符] ); slave.weight += 1; } if (random(1, 100) > 60) { if (boobSize < boobTarget) { r.push(
- `:708` [模板碎片, 25 词, 268 字符] ); slave.boobs += 100; if (slave.boobs > 250 && slave.boobShape !== BreastShape.SAGGY && slave.preg > slave.pregData.normalBirth / 1.25 && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1 && slave.drugs
- `:711` [模板碎片, 11 词, 149 字符] ); slave.boobShape = BreastShape.SAGGY; } } if (slave.geneticQuirks.androgyny !== 2) { if (hipSize < 2) { r.push(
- `:717` [散文, 6 词, 94 字符] ); slave.hips += 1; } if (buttSize < 14 + (rearQuirk * 3)) { r.push(
- `:721` [模板碎片, 11 词, 154 字符] ); slave.butt += 1; } } } } else if (slave.pregType >= 10) { if (random(1, 100) > 80 && boobSize < boobTarget) { r.push(
- `:728` [模板碎片, 30 词, 318 字符] ); slave.boobs += 50; if (slave.boobs > 250 && slave.boobShape !== BreastShape.SAGGY && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1 && slave.drugs !== Drug.SAGBGONE) { if (slave.preg > random(slave
- `:732` [散文, 11 词, 150 字符] ); slave.boobShape = BreastShape.SAGGY; } } } } else if (boobSize < boobTarget) { if (random(1, 100) > 80) { r.push(
- `:739` [模板碎片, 29 词, 306 字符] ); slave.boobs += 25; if (slave.boobs > 250 && slave.boobShape !== BreastShape.SAGGY && slave.preg > random(slave.pregData.normalBirth / 1.25, slave.pregData.normalBirth * 2.5) && (slave.boobsImplant / slave.boobs < 0.5)
- `:742` [模板碎片, 19 词, 258 字符] ); slave.boobShape = BreastShape.SAGGY; } } } if (slave.preg > slave.pregData.normalBirth / 1.25 && slave.physicalAge >= 18 && slave.hips === 1 && slave.hipsImplant === 0 && random(1, 100) > 90 / uterineHypersensitivityM
- `:748` [模板碎片, 18 词, 224 字符] ); slave.hips += 1; } else if (slave.preg > slave.pregData.normalBirth / 1.42 && slave.physicalAge >= 16 && slave.hips <= 0 && slave.hipsImplant === 0 && random(1, 100) > 70 / uterineHypersensitivityMod) { r.push(
- `:751` [模板碎片, 16 词, 206 字符] ); slave.hips += 1; } if (slave.preg > slave.pregData.normalBirth / 1.42 && slave.physicalAge >= 12 && buttSize < (4 + (rearQuirk * 3)) && slave.weight >= -30 && random(1, 100) > 70) { r.push(
- `:755` [模板碎片, 19 词, 178 字符] ); slave.butt += 1; } } if (slave.preg === slave.pregData.normalBirth / 2.66) { // change me when nipple color gets hardset if (slave.pregKnown === 0) { r.push(
- `:761` [散文, 5 词, 62 字符] ); discoverPregnancy(slave, true); } else { r.push(
- `:764` [散文, 13 词, 126 字符] ); } } else if (slave.bellyPreg >= 1500) { if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) { r.push(
- `:768` [模板碎片, 16 词, 174 字符] ); slave.bellyAccessory = "none"; } if (slave.preg > slave.pregData.normalBirth / 2 && slave.lactation === 0) { if (slave.health.condition < -20) { r.push(
- `:775` [散文, 12 词, 123 字符] ); } else if (slave.preg > random(slave.pregData.normalBirth / 2.22, slave.pregData.normalBirth / 1.33)) { r.push(
- `:777` [模板碎片, 159 词, 1613 字符] ); slave.lactation = 1; } } if (slave.lactation === 1) { // If natural lactation, constantly refresh it. slave.lactationDuration = 2; } } } /** * @param {FC.SlaveState} slave * */ function failSafe(slave) { slave.pregTyp
- `:828` [散文, 8 词, 111 字符] ); slave.fetishStrength -= 5; } else if (fetishChangeChance(slave) > random(0, 100)) { r.push(
- `:831` [散文, 13 词, 168 字符] ); slave.fetish = Fetish.PREGNANCY; slave.fetishStrength = 60; slave.fetishKnown = 1; } } else if (slave.fetishStrength <= 95) { r.push(
- `:837` [散文, 8 词, 97 字符] ); slave.fetishStrength = Math.min(slave.fetishStrength + 5, 100); } else { r.push(
- `:840` [模板碎片, 19 词, 237 字符] ); } } } if (slave.fuckdoll === 0 && slave.contraceptives === 1 && slave.pregKnown === 0 && slave.devotion > 20 && slave.fetishStrength > 60 && slave.fetish === Fetish.PREGNANCY) { if (slave.fetishKnown === 0) { r.push(
- `:849` [模板碎片, 61 词, 667 字符] ); } slave.devotion -= 4; } } /** * @param {number} fatherId * @param {string} message * @param {(slave: FC.SlaveState) => void | undefined} callback */ function runPregEvent(fatherId, message, callback) { const father =
- `:886` [散文, 6 词, 71 字符] ); slave.sexualFlaw = SexualFlaw.HATESANAL; } else { r.push(
- `:889` [模板碎片, 71 词, 811 字符] ); slave.sexualFlaw = SexualFlaw.HATESPEN; } } } /** * @param {FC.SlaveState} slave * @returns {boolean} */ function pcCanKnockUpSlave(slave) { return !isPlayerFrigid() && ((canImpreg(slave, V.PC) && ( (slave.toyHole ===
- `:928` [模板碎片, 74 词, 770 字符] ); } } /** * Priority is universal rules -> pregEvent from SAs if present -> general preg logic * * @param {FC.SlaveState} slave */ function impregnation(slave) { const conceptionSeed = random(1, 100); let Stud = getSlav
- `:949` [模板碎片, 72 词, 820 字符] ; /** * @param {FC.SlaveState} slave * @param {FC.PlayerState} PC */ function tryImpreg(slave, PC) { if (!isVirile(PC)) { return false; } else if (!canBreed(slave, PC)) { return false; } else if (!canGetPregnant(slave, !
- `:975` [模板碎片, 13 词, 147 字符] ); } if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { if (slave.devotion <= 20 && slave.trust >= -20) { r.push(
- `:989` [散文, 9 词, 115 字符] ); } slave.devotion -= 5; slave.trust -= 5; } else if (slave.devotion <= 20) { r.push(
- `:994` [模板碎片, 9 词, 98 字符] ); } else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) { r.push(
- `:1067` [模板碎片, 10 词, 135 字符] ); slave.devotion += 5; slave.trust += 5; if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) { r.push(
- `:1071` [模板碎片, 7 词, 95 字符] ); slave.fetishStrength += 4; } else if (slave.fetishKnown === 0) { r.push(
- `:1074` [散文, 6 词, 90 字符] ); slave.fetishKnown = 1; } slave.need = 0; } else { r.push(
- `:1083` [模板碎片, 16 词, 196 字符] ); } slave.trust += 5; } } if (slave.mpreg === 1) { r.push(VCheck.Anal(slave, 10)); } else { r.push(VCheck.Vaginal(slave, 10)); } } else { r.push(
- `:1104` [模板碎片, 13 词, 147 字符] ); } if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { if (slave.devotion <= 20 && slave.trust >= -20) { r.push(
- `:1118` [模板碎片, 12 词, 163 字符] ); } slave.devotion -= 5; slave.trust -= 5; if (slave.behavioralFlaw === BehavioralFlaw.NONE && perceivedGender(V.PC) > 0) { r.push(
- `:1123` [散文, 9 词, 121 字符] ); slave.behavioralFlaw = BehavioralFlaw.HATESWOMEN; } } else if (slave.devotion <= 20) { r.push(
- `:1127` [模板碎片, 9 词, 98 字符] ); } else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) { r.push(
- `:1185` [散文, 7 词, 89 字符] ); } else { const pregKnown = tryKnockMeUp(slave, 100, 2, S.HeadGirl); r.push(
- `:1188` [模板碎片, 11 词, 141 字符] ); if (S.HeadGirl.fetish === Fetish.PREGNANCY && S.HeadGirl.fetishStrength > 60) { if (S.HeadGirl.fetishKnown === 1) { r.push(
- `:1193` [模板碎片, 9 词, 134 字符] ); S.HeadGirl.devotion += 2; if (S.HeadGirl.fetishStrength <= 95) { if (S.HeadGirl.fetishKnown === 1) { r.push(
- `:1197` [模板碎片, 9 词, 126 字符] ); } S.HeadGirl.fetishStrength += 4; } } else if (S.HeadGirl.career === "a breeding bull") { r.push(
- `:1202` [模板碎片, 12 词, 148 字符] ); S.HeadGirl.devotion += 1; } else if (S.HeadGirl.attrXX > 65 && S.HeadGirl.attrKnown === 1) { if (slave.mpreg === 1) { r.push(
- `:1213` [模板碎片, 15 词, 159 字符] ); } if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { if (slave.career === "a dairy cow" && slave.devotion <= 20) { r.push(
- `:1221` [模板碎片, 18 词, 208 字符] ); } } else if (slave.devotion <= 20 && slave.trust >= -20) { if ((S.HeadGirl.fetish === Fetish.SADIST || S.HeadGirl.fetish === Fetish.DOM) && S.HeadGirl.fetishStrength > 60) { r.push(
- `:1226` [散文, 6 词, 93 字符] ); S.HeadGirl.devotion += 2; slave.devotion -= 5; } else { r.push(
- `:1234` [模板碎片, 20 词, 249 字符] ); } slave.devotion -= 4; } addRapeFlaw(slave); } else if (slave.devotion <= 20) { if ((S.HeadGirl.fetish === Fetish.SADIST || S.HeadGirl.fetish === Fetish.DOM) && S.HeadGirl.fetishStrength > 60) { r.push(
- `:1245` [散文, 6 词, 103 字符] ); } S.HeadGirl.devotion += 2; slave.devotion -= 3; } else { r.push(
- `:1255` [模板碎片, 19 词, 242 字符] ); } slave.devotion -= 2; } addRapeFlaw(slave); } else if (slave.devotion < 75) { if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) { if (slave.fetishKnown === 1) { r.push(
- `:1271` [模板碎片, 8 词, 123 字符] ); } slave.devotion += 2; if (slave.fetishStrength <= 95 && slave.fetishKnown === 1) { r.push(
- `:1278` [散文, 6 词, 95 字符] ); slave.fetishKnown = 1; } slave.need = 0; } else { r.push(
- `:1287` [模板碎片, 12 词, 163 字符] ); } } } else { if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) { if (slave.fetishKnown === 1) { r.push(
- `:1301` [模板碎片, 8 词, 123 字符] ); } slave.devotion += 2; if (slave.fetishStrength <= 95 && slave.fetishKnown === 1) { r.push(
- `:1308` [散文, 6 词, 95 字符] ); slave.fetishKnown = 1; } slave.need = 0; } else { r.push(
- `:1317` [模板碎片, 65 词, 827 字符] ); } slave.devotion += 1; } } } App.EndWeek.saVars.HGCum -= 1; if (slave.mpreg === 1) { seX(slave, "anal", S.HeadGirl, "penetrative", 10); } else { seX(slave, "vaginal", S.HeadGirl, "penetrative", 10); } } } else if (Stu
- `:1335` [模板碎片, 11 词, 141 字符] ); } else if (V.universalHGImpregnateMasterSuiteToggle === 1 && [Job.MASTERSUITE, Job.CONCUBINE].includes(slave.assignment)) { r.push(
- `:1337` [模板碎片, 7 词, 64 字符] ); } else if (App.EndWeek.saVars.StudCum === 0) { r.push(
- `:1341` [散文, 21 词, 199 字符] ); } else { const pregKnown = tryKnockMeUp(slave, 100, 2, Stud); let StudRandiness = 0; // used to control the slave reaction. 1 - fucks slave, -1 - slave fucks stud, 0 - inert r.push(
- `:1345` [散文, 9 词, 79 字符] ); // stud's reaction to the role if (Stud.fuckdoll > 0) { r.push(
- `:1348` [模板碎片, 14 词, 131 字符] ); } else if (Stud.fetish === Fetish.MINDBROKEN) { if (Stud.career === "a breeding bull" && canMove(Stud)) { r.push(
- `:1354` [模板碎片, 17 词, 200 字符] ); StudRandiness = -1; } } else if (Stud.career === "a breeding bull") { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1359` [散文, 6 词, 82 字符] ); Stud.devotion += 3; if (Stud.fetishStrength <= 95) { r.push(
- `:1362` [模板碎片, 13 词, 157 字符] ); Stud.fetishStrength += 4; } } else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1366` [散文, 6 词, 82 字符] ); Stud.devotion += 2; if (Stud.fetishStrength <= 95) { r.push(
- `:1373` [模板碎片, 20 词, 240 字符] ); Stud.devotion += 1; } StudRandiness = 1; } else if (Stud.devotion < -20) { if (Stud.trust > 20) { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1382` [模板碎片, 13 词, 161 字符] ); Stud.fetishStrength += 4; } } else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1392` [模板碎片, 17 词, 210 字符] ); } Stud.trust += 3; StudRandiness = 1; } else if (Stud.trust >= -20) { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1398` [散文, 6 词, 82 字符] ); Stud.trust += 3; if (Stud.fetishStrength <= 95) { r.push(
- `:1401` [模板碎片, 13 词, 161 字符] ); Stud.fetishStrength += 2; } } else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1405` [散文, 6 词, 82 字符] ); Stud.trust += 3; if (Stud.fetishStrength <= 95) { r.push(
- `:1412` [模板碎片, 14 词, 188 字符] ); Stud.trust += 2; } StudRandiness = 1; } else { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1418` [散文, 6 词, 82 字符] ); Stud.trust += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1421` [模板碎片, 14 词, 193 字符] ); Stud.fetishStrength += 1; } StudRandiness = 1; } else if (Stud.fetish === Fetish.MASOCHIST && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1426` [散文, 6 词, 82 字符] ); Stud.trust += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1429` [模板碎片, 14 词, 195 字符] ); Stud.fetishStrength += 1; } StudRandiness = -1; } else if (Stud.fetish === Fetish.SUBMISSIVE && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1434` [散文, 6 词, 82 字符] ); Stud.trust += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1437` [散文, 5 词, 102 字符] ); Stud.fetishStrength += 1; } StudRandiness = -1; } else { r.push(
- `:1442` [模板碎片, 18 词, 227 字符] ); StudRandiness = -1; } } } else if (Stud.devotion <= 20) { if (Stud.trust >= -20) { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1449` [散文, 6 词, 85 字符] ); Stud.devotion += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1452` [模板碎片, 14 词, 194 字符] ); Stud.fetishStrength += 2; } StudRandiness = 1; } else if (Stud.fetish === Fetish.SUBMISSIVE && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1457` [散文, 6 词, 85 字符] ); Stud.devotion += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1460` [散文, 5 词, 102 字符] ); Stud.fetishStrength += 2; } StudRandiness = -1; } else { r.push(
- `:1465` [模板碎片, 12 词, 165 字符] ); StudRandiness = 1; } } else { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1470` [散文, 6 词, 85 字符] ); Stud.devotion += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1473` [模板碎片, 13 词, 167 字符] ); Stud.fetishStrength += 1; } } else if (Stud.fetish === Fetish.MASOCHIST && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1477` [散文, 6 词, 85 字符] ); Stud.devotion += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1480` [模板碎片, 13 词, 168 字符] ); Stud.fetishStrength += 1; } } else if (Stud.fetish === Fetish.SUBMISSIVE && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1484` [散文, 6 词, 85 字符] ); Stud.devotion += 1; if (Stud.fetishStrength <= 95) { r.push(
- `:1491` [模板碎片, 12 词, 168 字符] ); } StudRandiness = 1; } } else { if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1497` [散文, 6 词, 82 字符] ); Stud.devotion += 2; if (Stud.fetishStrength <= 95) { r.push(
- `:1500` [模板碎片, 13 词, 157 字符] ); Stud.fetishStrength += 4; } } else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) { r.push(
- `:1504` [散文, 6 词, 82 字符] ); Stud.devotion += 2; if (Stud.fetishStrength <= 95) { r.push(
- `:1511` [模板碎片, 24 词, 258 字符] ); } StudRandiness = 1; } // slave's response to the deed if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { if (Stud.fuckdoll > 0) { if (slave.career === "a dairy cow" && slave.devotion <= 20) { r.push(
- `:1523` [模板碎片, 9 词, 117 字符] ); } slave.devotion -= 2; } else if (slave.devotion <= 20 && slave.trust >= -20) { r.push(
- `:1531` [散文, 9 词, 120 字符] ); } slave.trust -= 4; slave.devotion -= 4; } else if (slave.devotion <= 20) { r.push(
- `:1540` [模板碎片, 18 词, 227 字符] ); } slave.trust -= 10; slave.devotion -= 10; } else if (slave.devotion <= 75) { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1550` [散文, 7 词, 132 字符] ); } slave.devotion += 1; satisfiedPregFetish = 1; slave.need -= 10; } else { r.push(
- `:1560` [模板碎片, 11 词, 156 字符] ); } } } else { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1569` [散文, 7 词, 132 字符] ); } slave.devotion += 1; satisfiedPregFetish = 1; slave.need -= 10; } else { r.push(
- `:1579` [模板碎片, 14 词, 176 字符] ); } slave.devotion += 1; } } } else if (Stud.dick === 0) { if (slave.career === "a dairy cow" && slave.devotion <= 20) { r.push(
- `:1592` [模板碎片, 11 词, 152 字符] ); } slave.devotion -= 1; } else if (slave.devotion <= 20 && slave.trust >= -20) { if (StudRandiness === 1) { r.push(
- `:1604` [散文, 7 词, 114 字符] ); slave.devotion -= 4; slave.trust -= 4; StudVaginal = 1; } else { r.push(
- `:1610` [模板碎片, 11 词, 152 字符] ); slave.trust += 4; slave.need = 0; } } else if (slave.devotion <= 20) { if (StudRandiness === 1) { r.push(
- `:1628` [模板碎片, 16 词, 211 字符] ); } slave.devotion -= 6; } } else if (slave.devotion <= 75) { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1644` [散文, 5 词, 117 字符] ); } } slave.devotion += 1; satisfiedPregFetish = 1; } else { r.push(
- `:1656` [模板碎片, 14 词, 179 字符] ); } slave.need -= 20; StudVaginal = 1; } else { if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) { r.push(
- `:1669` [模板碎片, 11 词, 167 字符] ); } } } } else { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1677` [散文, 7 词, 55 字符] <span class="pregnant">impregnated via tribbing.</span>
- `:1685` [散文, 5 词, 117 字符] ); } } slave.devotion += 1; satisfiedPregFetish = 1; } else { r.push(
- `:1706` [模板碎片, 34 词, 328 字符] ); } } slave.devotion += 1; } } } else if (canAchieveErection(Stud) && Stud.dick <= 7) { // chastity is temporarily removed, so the only diff between this and canPenetrate() is if the dick actually fits if (slave.career 
- `:1723` [模板碎片, 11 词, 149 字符] ); } slave.need -= 50; } else if (slave.devotion <= 20 && slave.trust >= -20) { if (StudRandiness === 1) { r.push(
- `:1732` [散文, 5 词, 99 字符] ); } slave.devotion -= 4; rapeAddsFlaw = 1; } else { r.push(
- `:1741` [模板碎片, 11 词, 162 字符] ); } slave.trust += 4; slave.need = 0; } } else if (slave.devotion <= 20) { if (StudRandiness === 1) { r.push(
- `:1752` [散文, 5 词, 99 字符] ); } slave.devotion -= 4; rapeAddsFlaw = 1; } else { r.push(
- `:1761` [模板碎片, 16 词, 211 字符] ); } slave.devotion -= 6; } } else if (slave.devotion <= 75) { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1776` [散文, 7 词, 130 字符] ); } slave.devotion += 2; satisfiedPregFetish = 1; slave.need = 0; } else { r.push(
- `:1784` [模板碎片, 11 词, 115 字符] ); } else { if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) { r.push(
- `:1795` [模板碎片, 13 词, 182 字符] ); } slave.need -= 20; } } else { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1810` [散文, 7 词, 130 字符] ); } slave.devotion += 2; satisfiedPregFetish = 1; slave.need = 0; } else { r.push(
- `:1818` [模板碎片, 11 词, 115 字符] ); } else { if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) { r.push(
- `:1829` [模板碎片, 18 词, 260 字符] ); } slave.devotion += 1; slave.need -= 30; } } StudPenetrative = 1; StudTakesV = 1; } else if (canAchieveErection(Stud)) { if (slave.career === "a dairy cow" && slave.devotion <= 20) { r.push(
- `:1846` [模板碎片, 13 词, 194 字符] ); slave.devotion -= 1; StudPenetrative = 1; StudTakesV = 1; } else if (slave.devotion <= 20 && slave.trust >= -20) { if (StudRandiness === 1) { r.push(
- `:1856` [散文, 7 词, 152 字符] ); } slave.devotion -= 4; rapeAddsFlaw = 1; StudPenetrative = 1; StudTakesV = 1; } else { r.push(
- `:1867` [模板碎片, 12 词, 191 字符] ); } slave.trust += 4; slave.need = 0; StudPenetrative = 1; } } else if (slave.devotion <= 20) { if (StudRandiness === 1) { r.push(
- `:1887` [模板碎片, 16 词, 211 字符] ); } slave.devotion -= 6; } } else if (slave.devotion <= 75) { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1902` [散文, 9 词, 183 字符] ); } slave.devotion += 2; satisfiedPregFetish = 1; slave.need = 0; StudPenetrative = 1; StudTakesV = 1; } else { r.push(
- `:1912` [模板碎片, 15 词, 197 字符] ); slave.need -= 20; StudPenetrative = 1; StudTakesV = 1; } else { if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) { r.push(
- `:1933` [模板碎片, 11 词, 156 字符] ); } } } else { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:1947` [散文, 9 词, 183 字符] ); } slave.devotion += 2; satisfiedPregFetish = 1; slave.need = 0; StudPenetrative = 1; StudTakesV = 1; } else { r.push(
- `:1957` [模板碎片, 13 词, 170 字符] ); StudPenetrative = 1; StudTakesV = 1; } else { if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) { r.push(
- `:1970` [模板碎片, 13 词, 181 字符] ); } slave.devotion += 1; slave.need -= 20; } } } else { if (slave.career === "a dairy cow" && slave.devotion <= 20) { r.push(
- `:1985` [模板碎片, 9 词, 108 字符] ); slave.devotion -= 1; } else if (slave.devotion <= 20 && slave.trust >= -20) { r.push(
- `:1992` [散文, 9 词, 116 字符] ); } slave.trust += 4; Stud.trust += 4; } else if (slave.devotion <= 20) { r.push(
- `:2001` [模板碎片, 18 词, 227 字符] ); } slave.devotion -= 4; Stud.devotion -= 4; } else if (slave.devotion <= 75) { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:2011` [散文, 5 词, 106 字符] ); } slave.devotion += 1; satisfiedPregFetish = 1; } else { r.push(
- `:2020` [模板碎片, 11 词, 156 字符] ); } } } else { if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) { r.push(
- `:2029` [散文, 5 词, 106 字符] ); } slave.devotion += 1; satisfiedPregFetish = 1; } else { r.push(
- `:2038` [散文, 11 词, 191 字符] ); } slave.devotion += 1; } } } } else { slave.need -= 30; } if (satisfiedPregFetish) { if (slave.fetishStrength <= 95) { r.push(
- `:2049` [模板碎片, 37 词, 411 字符] ); slave.fetishStrength += 4; } } if (rapeAddsFlaw) { addRapeFlaw(slave); } App.EndWeek.saVars.StudCum -= 1; if (StudPenetrative) { seX(slave, "anal", Stud, "penetrative", 10); seX(slave, "vaginal", Stud, "penetrative", 
- `:2063` [模板碎片, 7 词, 97 字符] ); slave.anus++; } } else { if (slave.vagina === 0) { r.push(
- `:2068` [模板碎片, 52 词, 668 字符] ); slave.vagina++; } } } } if (StudVaginal) { seX(Stud, "vaginal", slave, slave.mpreg === 1 ? "anal" : "vaginal", 10); } } } else if (V.universalRulesImpregnation === "Slaves" && slave.preg === 0 && slave.inseminationExc
- `:2081` [模板碎片, 42 词, 536 字符] ); } else { const score = (/** @type {FC.SlaveState} */s) => { let weight = 1; if (s.geneMods.aggressiveSperm === 1) { weight *= 20; } if (s.geneticQuirks.potent === 2) { weight *= 5; } return weight; }; const dadHash = 
- `:2102` [模板碎片, 13 词, 141 字符] ); if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) { if (slave.devotion <= 20 && slave.trust >= -20) { r.push(
- `:2111` [散文, 9 词, 107 字符] ); slave.devotion -= 5; slave.trust -= 5; } else if (slave.devotion <= 20) { r.push(
- `:2115` [模板碎片, 9 词, 98 字符] ); } else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) { r.push(
- `:2117` [模板碎片, 10 词, 135 字符] ); slave.devotion += 5; slave.trust += 5; if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) { r.push(
- `:2121` [模板碎片, 7 词, 95 字符] ); slave.fetishStrength += 4; } else if (slave.fetishKnown === 0) { r.push(
- `:2124` [散文, 6 词, 90 字符] ); slave.fetishKnown = 1; } slave.need = 0; } else { r.push(
- `:2129` [散文, 6 词, 94 字符] ); slave.trust += 5; } } if (potentialSlaveFathers.size > 1) { r.push(
- `:2145` [模板碎片, 24 词, 335 字符] ); } } } } else if (V.universalRulesImpregnation === "Citizens" && slave.eggType === "human" && slave.preg === 0 && slave.inseminationExclude !== 1 && ((![Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(slave.assig
- `:2158` [模板碎片, 7 词, 66 字符] ); } else if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:2166` [模板碎片, 7 词, 74 字符] ); } else if (slave.devotion <= 20 && slave.trust >= -20) { r.push(
- `:2175` [散文, 9 词, 99 字符] ); slave.devotion -= 7; slave.trust -= 7; } else if (slave.devotion <= 20) { r.push(
- `:2189` [模板碎片, 9 词, 100 字符] ); } } else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) { r.push(
- `:2257` [散文, 8 词, 95 字符] t doing this yourself.`); slave.devotion -= 5; } } if (FutureSocieties.isActive(

## `src/endWeek/saRecruitGirls.js` （79 条，11820 字符）

- `:1051` [模板碎片, 10 词, 100 字符] )) { if (slave.balls < 1 && slave.dick < 1 && slave.vagina >= 0) { if (arcologyInfo.fsActive(
- `:1105` [散文, 7 词, 121 字符] ); seed += 1; FSmatch++; arcology.FSDegradationist += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1117` [散文, 7 词, 121 字符] ); seed += 1; FSmatch++; arcology.FSDegradationist += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1133` [散文, 7 词, 136 字符] ); } seed += 1; FSmatch++; arcology.FSIntellectualDependency += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1139` [散文, 8 词, 97 字符] ); } seed += 1; } else if (slave.energy > 95) { if (totalInt < -50) { pushFS(
- `:1147` [散文, 7 词, 130 字符] ); } seed += 1; FSmatch++; arcology.FSIntellectualDependency += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1153` [散文, 32 词, 319 字符] ); } } else if (arcologyInfo.fsActive('FSSlaveProfessionalism')) { if (slave.accent <= 1) { if (totalInt > 50) { if (totalInt > 95) { if (slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.a
- `:1163` [散文, 27 词, 298 字符] ); } seed += 2; FSdefend++; arcology.FSSlaveProfessionalism += 0.01 * V.FSSingleSlaveRep * FSIntMod; } else if (slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.anal + slave.skill.vaginal 
- `:1172` [散文, 7 词, 134 字符] ); } seed += 1; FSmatch++; arcology.FSSlaveProfessionalism += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1181` [模板碎片, 21 词, 246 字符] ); } } if (arcologyInfo.fsActive('FSBodyPurist')) { if (slave.piercing.corset.weight === 0 && modScore.piercing < 3 && modScore.tat < 2) { if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.waist >= -95) { 
- `:1187` [模板碎片, 7 词, 85 字符] ); } else if (slave.boobsImplant === 0 && slave.buttImplant === 0) { pushFS(
- `:1191` [模板碎片, 26 词, 364 字符] ); } if (slave.boobsImplant === 0) { seed += 1; } if (slave.buttImplant === 0) { seed += 1; } if (slave.waist >= -95) { seed += 1; } seed += 1; FSmatch++; arcology.FSBodyPurist += 0.01 * V.FSSingleSlaveRep; } else if (sl
- `:1208` [模板碎片, 28 词, 325 字符] ); } } else if (arcologyInfo.fsActive('FSTransformationFetishist')) { if (slave.boobsImplant > 0 && slave.buttImplant > 0 && slave.lipsImplant > 0) { if (slave.waist < -95 || slave.teeth === "pointy" || slave.teeth === "
- `:1217` [模板碎片, 7 词, 71 字符] ); } else if (slave.vagina > -1 && slave.dick > 0) { pushFS(
- `:1221` [散文, 7 词, 86 字符] ); } else { // game settings prohibit greater transformations pushFS(
- `:1224` [散文, 7 词, 139 字符] ); } seed += 2; } FSmatch++; arcology.FSTransformationFetishist += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1273` [散文, 11 词, 134 字符] ); } } if (arcologyInfo.fsActive('FSRepopulationFocus')) { if (slave.preg > slave.pregData.normalBirth / 1.33) { pushFS(
- `:1278` [散文, 23 词, 291 字符] ); if (slave.pregType >= 30) { seed += 5; } else if (slave.pregType >= 10) { seed += 4; } else { seed += 3; } FSmatch++; arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep; } else if (slave.preg > slave.pregData.n
- `:1289` [散文, 21 词, 272 字符] ); if (slave.pregType >= 30) { seed += 4; } else if (slave.pregType >= 10) { seed += 3; } else { seed += 2; } FSmatch++; arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep; } else if (slave.counter.births > 0) { p
- `:1300` [散文, 7 词, 119 字符] ); seed += 1; FSmatch++; arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1308` [散文, 10 词, 135 字符] ); FSdefend++; arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep; } else if (slave.counter.births > 3) { pushFS(
- `:1312` [散文, 6 词, 105 字符] ); FSdefend++; arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1316` [模板碎片, 12 词, 155 字符] ); } } else if (arcologyInfo.fsActive('FSRestart')) { if (slave.bellyPreg >= 1500 && slave.breedingMark === 1 && V.propOutcome === 1) { pushFS(
- `:1320` [模板碎片, 11 词, 162 字符] ); seed += 4; FSmatch++; arcology.FSRestart += 0.01 * V.FSSingleSlaveRep; } else if (slave.breedingMark === 1 && V.propOutcome === 1) { pushFS(
- `:1325` [模板碎片, 11 词, 116 字符] ); seed += 1; } else if (slave.bellyPreg < 100) { if (slave.dick > 0 && slave.balls === 0) { pushFS(
- `:1329` [模板碎片, 14 词, 181 字符] ); seed += 4; FSmatch++; arcology.FSRestart += 0.01 * V.FSSingleSlaveRep; } else if ((slave.ovaries === 0 && slave.mpreg === 0) || slave.preg < -1) { pushFS(
- `:1334` [模板碎片, 12 词, 163 字符] ); seed += 2; FSmatch++; arcology.FSRestart += 0.01 * V.FSSingleSlaveRep; } else if (slave.chastityVagina || slave.chastityPenis) { pushFS(
- `:1339` [散文, 7 词, 114 字符] ); seed += 1; FSmatch++; arcology.FSRestart += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1347` [模板碎片, 14 词, 169 字符] ); } } if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) { if (slave.boobs < 500 && slave.butt < 3 && slave.weight <= 10 && slave.muscles <= 30) { pushFS(
- `:1352` [散文, 7 词, 120 字符] ); seed += 4; FSmatch++; arcology.FSSlimnessEnthusiast += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1357` [模板碎片, 15 词, 164 字符] ); } } else if (arcologyInfo.fsActive('FSAssetExpansionist')) { if (slave.boobs > 2000 || slave.butt > 7 || slave.balls > 4 || slave.dick > 8) { pushFS(
- `:1361` [散文, 7 词, 119 字符] ); seed += 4; FSmatch++; arcology.FSAssetExpansionist += 0.01 * V.FSSingleSlaveRep; } else { pushFS(
- `:1366` [模板碎片, 20 词, 270 字符] ); } } if (arcologyInfo.fsActive('FSPastoralist')) { if (V.dairy) { if (App.Entity.facilities.dairy.employeesIDs().size > 0 && FSIntMod > ((V.dairyRestraintsSetting + 1) * 30) && V.dairyRestraintsSetting < 2) { if (slave
- `:1377` [散文, 10 词, 151 字符] ); } seed += 3; FSdefend++; arcology.FSPastoralist += 0.01 * V.FSSingleSlaveRep; } else if (slave.lactation > 0) { pushFS(
- `:1383` [散文, 6 词, 95 字符] ); seed += 1; FSmatch++; } else if (V.dairyRestraintsSetting >= 2) { pushFS(
- `:1392` [模板碎片, 13 词, 167 字符] ); } } if (arcologyInfo.fsActive('FSPhysicalIdealist')) { let pass = false; if (slave.muscles >= 50 && arcology.FSPhysicalIdealistLaw === 0) { pushFS(
- `:1398` [模板碎片, 11 词, 131 字符] ); pass = true; } else if (slave.muscles >= 20 && slave.muscles <= 50 && arcology.FSPhysicalIdealistLaw === 1) { pushFS(
- `:1401` [模板碎片, 10 词, 98 字符] ); pass = true; } else if (slave.muscles > 40 && slave.health.condition > 80) { pushFS(
- `:1416` [模板碎片, 10 词, 130 字符] ); seed += 2; FSmatch++; } if (slave.weight > 95 || (slave.fetishStrength >= 95 && slave.weight > 10)) { pushFS(
- `:1425` [模板碎片, 12 词, 179 字符] ); } seed += 2; FSmatch++; arcology.FSHedonisticDecadence += 0.01 * V.FSSingleSlaveRep; } if (slave.weight > 10 && slave.health.condition > 80) { pushFS(
- `:1442` [模板碎片, 12 词, 143 字符] ); seed += 2; } else if (arcologyInfo.fsActive('FSNeoImperialist') && slave.clothes === "a tight Imperial bodysuit") { pushFS(
- `:1445` [模板碎片, 11 词, 132 字符] ); seed += 1; } else if (arcologyInfo.fsActive('FSNeoImperialist') && slave.clothes === "Imperial Plate") { pushFS(
- `:1448` [模板碎片, 10 词, 125 字符] ); seed += 1; } else if (arcologyInfo.fsActive('FSRomanRevivalist') && slave.clothes === "a toga") { pushFS(
- `:1458` [散文, 7 词, 98 字符] ); seed += 2; } else if (ChattelReligionistClothingPass(slave.clothes)) { pushFS(
- `:1461` [散文, 19 词, 137 字符] ); seed += 1; } else { // no free pass for any other clothing if you're going the Holy Nudist route, sorry pushFS(
- `:1465` [散文, 10 词, 164 字符] ); } } seed += 1; FSdefend++; arcology.FSChattelReligionist += 0.01 * V.FSSingleSlaveRep * FSIntMod; } else if (totalInt > 15) { pushFS(
- `:1472` [模板碎片, 7 词, 71 字符] ); } else if (slave.devotion > 95 || slave.trust > 95) { pushFS(
- `:1476` [散文, 6 词, 66 字符] ); } } else if (arcologyInfo.fsActive('FSNull')) { pushFS(
- `:1479` [散文, 5 词, 55 字符] ); if (slave.skill.entertainment > 10) { pushFS(
- `:1483` [模板碎片, 28 词, 289 字符] ); } seed += ((slave.skill.entertainment / 30) * arcology.FSNull / 10); } if (arcologyInfo.fsActive('FSRomanRevivalist')) { if (clothes.fs && clothes.fs.loves && clothes.fs.loves.has("FSRomanRevivalist")) { if (slave.fac
- `:1490` [散文, 18 词, 190 字符] ); // protip: it doesn't have to be YOUR pit seed += 5; FSmatch++; arcology.FSRomanRevivalist += 0.02 * V.FSSingleSlaveRep; } else if (slave.face > 10) { pushFS(
- `:1496` [散文, 6 词, 60 字符] ); } else if (slave.counter.pitKills > 0) { pushFS(
- `:1504` [模板碎片, 18 词, 196 字符] ); } } else if (arcologyInfo.fsActive('FSNeoImperialist')) { if (slave.clothes === "a tight Imperial bodysuit") { if (slave.face > 10 && slave.skill.entertainment >= 60) { pushFS(
- `:1509` [散文, 10 词, 142 字符] ); seed += 5; FSmatch++; arcology.FSNeoImperialist += 0.02 * V.FSSingleSlaveRep; } else if (slave.face > 10) { pushFS(
- `:1514` [散文, 6 词, 65 字符] ); } else if (slave.skill.entertainment >= 60) { pushFS(
- `:1518` [模板碎片, 12 词, 126 字符] ); } seed += 1; } else if (slave.clothes === "Imperial Plate") { if (slave.counter.pitKills > 0) { pushFS(
- `:1523` [散文, 7 词, 121 字符] ); seed += 5; FSmatch++; arcology.FSNeoImperialist += 0.02 * V.FSSingleSlaveRep; } else { pushFS(
- `:1541` [模板碎片, 6 词, 77 字符] ); if (canWalk(slave) || canWalk(recruiterRelation)) { pushFS(
- `:1545` [模板碎片, 6 词, 83 字符] ); if (hasAnyArms(slave) || hasAnyArms(recruiterRelation)) { pushFS(
- `:1551` [模板碎片, 12 词, 190 字符] ); seed += 6; FSmatch++; arcology.FSEgyptianRevivalist += 0.02 * V.FSSingleSlaveRep; } else if (slave.relationshipTarget === recruiterRelation.ID) { pushFS(
- `:1558` [模板碎片, 7 词, 93 字符] ); } } else if (slave.relationshipTarget === recruiterRelation.ID) { pushFS(
- `:1574` [散文, 7 词, 120 字符] ); seed += 6; FSmatch++; arcology.FSEdoRevivalist += 0.02 * V.FSSingleSlaveRep; } else { pushFS(
- `:1582` [散文, 9 词, 83 字符] ); } else if (App.Entity.facilities.club.employeesIDs().size <= 1) { pushFS(
- `:1597` [散文, 7 词, 124 字符] ); seed += 6; FSmatch++; arcology.FSArabianRevivalist += 0.02 * V.FSSingleSlaveRep; } else { pushFS(
- `:1602` [模板碎片, 12 词, 114 字符] ); } } else if (V.masterSuiteUpgradeLuxury === 0) { // covers if suite is not built as well pushFS(
- `:1606` [模板碎片, 6 词, 80 字符] ); } else if (V.masterSuiteDecoration !== "Arabian Revivalist") { pushFS(
- `:1610` [模板碎片, 22 词, 322 字符] ); } } else if (arcologyInfo.fsActive('FSChineseRevivalist')) { if (totalInt > 15 && V.HeadGirlID !== 0 && V.BodyguardID !== 0 && V.HGSuite > 0) { if ((S.HeadGirl.skill.entertainment / 30) + (S.HeadGirl.intelligenceImpla
- `:1619` [散文, 5 词, 76 字符] ); } } else if (S.HeadGirl.intelligenceImplant < 15) { pushFS(
- `:1624` [模板碎片, 23 词, 324 字符] ); } seed += (Math.min(((S.HeadGirl.skill.entertainment / 30) + (S.HeadGirl.intelligenceImplant / 10) + S.HeadGirl.prestige), 4) + Math.min(S.Bodyguard.prestige, 1)); FSdefend++; arcology.FSChineseRevivalist += 0.03 * V.
- `:1634` [模板碎片, 20 词, 233 字符] ); } } else if (arcologyInfo.fsActive('FSAztecRevivalist')) { if (arcologyInfo.fsActive('FSPaternalist')) { if (slave.health.condition >= 80 && slave.bellyPreg < 1500 && slave.trust + slave.devotion >= 175) { pushFS(
- `:1639` [散文, 14 词, 191 字符] ); healthDamage(slave, 2); FSmatch++; seed += 5; arcology.FSAztecRevivalist += 0.02 * V.FSSingleSlaveRep; } else if (slave.trust + slave.devotion < 175) { pushFS(
- `:1649` [模板碎片, 10 词, 113 字符] ); } } else { if (slave.health.condition >= -20 && slave.trust + slave.devotion >= 175) { pushFS(
- `:1653` [散文, 14 词, 191 字符] ); healthDamage(slave, 2); FSmatch++; seed += 5; arcology.FSAztecRevivalist += 0.02 * V.FSSingleSlaveRep; } else if (slave.trust + slave.devotion < 175) { pushFS(
- `:1684` [模板碎片, 7 词, 102 字符] ); seed += 3; } else if ( 0.33 >= (decorationScore / activeFacilities.length)) { pushFS(
- `:1690` [散文, 9 词, 152 字符] ); } FSmatch++; seed += 5; arcology.FSAntebellumRevivalist += 0.02 * V.FSSingleSlaveRep; } else if (slavesLength < 10) { pushFS(
- `:1697` [散文, 8 词, 83 字符] ); } else if (!App.Entity.facilities.servantsQuarters.established) { pushFS(
- `:1699` [散文, 9 词, 95 字符] ); } else if (App.Entity.facilities.servantsQuarters.employeesIDs().size <= 1) { pushFS(
- `:1703` [散文, 12 词, 128 字符] ); } } const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave); seed *= pMod; if (pMod < 1) { pushFS(
- `:1710` [散文, 17 词, 154 字符] ); } repX(Math.trunc(seed * 5), "futureSocieties", slave); // the summary lines always show, regardless of showEWM if (FSmatch > 0) { r.push(

## `src/endWeek/saRelationships.js` （52 条，8649 字符）

- `:84` [模板碎片, 20 词, 224 字符] ); slave.relationship = -2; } /** * @param {FC.ReportSlave} slave * @param {FC.SlaveState} friend */ function forcedApartReaction(slave, friend) { if (slave.devotion <= 50 && friend.devotion <= 50) { r.push(
- `:94` [散文, 9 词, 99 字符] ); slave.devotion -= 2; friend.devotion -= 2; } else if (slave.devotion <= 50) { r.push(
- `:98` [散文, 7 词, 75 字符] ); slave.devotion -= 2; } else if (friend.devotion <= 50) { r.push(
- `:101` [模板碎片, 21 词, 242 字符] ); friend.devotion -= 2; } } /** * @param {FC.ReportSlave} slave */ function generateRelationship(slave) { let randomSeed; if (slave.devotion + slave.trust > 175 && random(1, 3) === 1) { // player + emotional slut r.push
- `:113` [模板碎片, 14 词, 147 字符] ); if (slave.sexualQuirk === SexualQuirk.ROMANTIC) { bondEmotionally(slave); } else if (slave.assignment === Job.CONCUBINE) { r.push(
- `:120` [模板碎片, 13 词, 133 字符] ); slave.relationship = -1; } else if (slave.assignment === Job.FUCKTOY || slave.assignment === Job.MASTERSUITE) { r.push(
- `:133` [模板碎片, 26 词, 250 字符] ); slave.relationship = -1; } else if (slave.energy > 95 && (slave.counter.anal + slave.counter.vaginal + slave.counter.oral + slave.counter.mammary + slave.counter.penetrative > ((V.week - slave.weekAcquired) * random(2
- `:139` [模板碎片, 29 词, 352 字符] ); slave.relationship = -2; } } else if (slave.career === "a Futanari Sister" && slave.rules.relationship === "permissive") { const potentialFriend = getSlaves().find((s) => s.career === "a Futanari Sister" && s.rules.re
- `:176` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:187` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:198` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:209` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:220` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:231` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:242` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:253` [散文, 9 词, 143 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20) { r.push(
- `:264` [模板碎片, 13 词, 191 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (slave.devotion < -20 && potentialFriend.fetish !== Fetish.MINDBROKEN) { r.push(
- `:276` [模板碎片, 10 词, 106 字符] ); if (slave.assignment === Job.SCHOOL || slave.assignment === Job.CLASSES) { r.push(
- `:278` [模板碎片, 7 词, 77 字符] ); } else if (slave.assignment === Job.CLINIC) { r.push(
- `:280` [模板碎片, 7 词, 80 字符] ); } else if (slave.assignment === Job.CELLBLOCK) { r.push(
- `:282` [模板碎片, 7 词, 75 字符] ); } else if (slave.assignment === Job.REST) { r.push(
- `:288` [模板碎片, 8 词, 144 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { if (resentment === 0) { r.push(
- `:303` [模板碎片, 7 词, 106 字符] ); if (mutualChildren(slave, potentialFriend, getSlaves().asArray()) === 1) { r.push(
- `:309` [散文, 6 词, 109 字符] ); startFriendship(slave, potentialFriend, 1); break; } else { r.push(
- `:313` [模板碎片, 58 词, 649 字符] ); slave.devotion -= 2; slave.trust -= 2; } } } else if (potentialFriend.fetish === slave.fetish || (potentialFriend.fetish === Fetish.SADIST && slave.fetish === Fetish.MASOCHIST) || (slave.fetish === Fetish.SADIST && po
- `:321` [模板碎片, 8 词, 144 字符] ); startFriendship(slave, potentialFriend, 3); break; } else { if (resentment === 0) { r.push(
- `:541` [散文, 10 词, 140 字符] ); slave.devotion -= 10; slave.trust -= 10; repX(-100, "PCRelationships", slave); break; default: r.push(
- `:617` [模板碎片, 12 词, 142 字符] ); if (slave.sexualQuirk === SexualQuirk.ROMANTIC) { bondEmotionally(slave); } else if (slave.energy > 90) { r.push(
- `:631` [模板碎片, 20 词, 257 字符] ); slave.relationship++; friend.relationship = slave.relationship; } else if (mutualChildren(slave, friend, getSlaves().asArray()) > 0 && (random(1, 100) < (50 + (10 * mutualChildren(slave, friend, getSlaves().asArray())
- `:635` [模板碎片, 12 词, 152 字符] ); slave.relationship++; friend.relationship = slave.relationship; } else if (slave.energy > 95 && random(1, 100) > 70) { r.push(
- `:639` [模板碎片, 18 词, 215 字符] ); slave.relationship++; friend.relationship = slave.relationship; } else if (slave.attrXX > 85 && random(1, 100) > 70 && (friend.vagina > -1 || friend.faceShape !== FaceShape.MASC)) { r.push(
- `:643` [模板碎片, 18 词, 212 字符] ); slave.relationship++; friend.relationship = slave.relationship; } else if (slave.attrXY > 85 && random(1, 100) > 70 && (friend.dick > 0 || friend.faceShape === FaceShape.MASC)) { r.push(
- `:647` [散文, 10 词, 131 字符] ); slave.relationship++; friend.relationship = slave.relationship; } else if (random(1, 100) > 90) { r.push(
- `:651` [散文, 10 词, 131 字符] ); slave.relationship++; friend.relationship = slave.relationship; } break; case 2: // BFFs; r.push(
- `:657` [模板碎片, 6 词, 71 字符] ); if (slave.sexualQuirk === SexualQuirk.ROMANTIC) { r.push(
- `:659` [模板碎片, 16 词, 163 字符] ); seed = 10; } if (slave.devotion + slave.trust > 95 && random(1, 100) === 100) { // 1% chance to abandon best friend to ebond/eslut r.push(
- `:663` [模板碎片, 6 词, 73 字符] ); if (slave.sexualQuirk === SexualQuirk.ROMANTIC) { r.push(
- `:720` [模板碎片, 14 词, 170 字符] ); } else if ((friend.dick > 0 || friend.faceShape === FaceShape.MASC) && slave.behavioralFlaw === BehavioralFlaw.HATESMEN && random(1, 2) === 1) { r.push(
- `:739` [模板碎片, 19 词, 235 字符] ); slave.relationship++; friend.relationship = slave.relationship; } else if (V.seeIncest === 1 && slave.sexualQuirk === SexualQuirk.PERVERT && areRelated(slave, friend) && random(1, 100) > (80 - seed)) { r.push(
- `:836` [散文, 10 词, 115 字符] ); slave.trust -= slave.relationship; slave.devotion += slave.relationship; } else { r.push(
- `:848` [模板碎片, 11 词, 135 字符] ); } slave.trust += slave.relationship; } } else if (slave.devotion > 95 && slave.relationship > 4) { r.push(
- `:859` [模板碎片, 47 词, 472 字符] ); } } } } /** * @param {FC.ReportSlave} slave * @param {Relative} relative */ function incestReactions(slave, relative) { if (areRelated(slave, relative)) { const relationType = relativeTerm(slave, relative); const repT
- `:879` [模板碎片, 38 词, 291 字符] ); } if ((slave.origin ==="$He offered $himself to you for enslavement hoping you would preserve $his incestuous relationship with $his sibling." || slave.origin ==="$He offered to become your slave to protect $his inces
- `:882` [模板碎片, 11 词, 124 字符] ); slave.devotion += 2; slave.trust += 2; } else if (slave.sexualQuirk === SexualQuirk.PERVERT) { r.push(
- `:886` [散文, 7 词, 79 字符] ); slave.devotion += 1; } else if (slave.devotion > 95) { r.push(
- `:889` [模板碎片, 9 词, 108 字符] ); slave.devotion += 1; } else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) { r.push(
- `:896` [散文, 7 词, 79 字符] ); slave.devotion -= 2; } else if (slave.devotion > 20) { r.push(
- `:903` [模板碎片, 49 词, 411 字符] ); slave.devotion -= 4; slave.trust -= 4; } if (slave.pregKnown === 1 && slave.pregSource === relative.ID) { if ((slave.origin ==="$He offered $himself to you for enslavement hoping you would preserve $his incestuous rel
- `:909` [模板碎片, 9 词, 104 字符] ); slave.devotion += 2; } else if (slave.sexualQuirk === SexualQuirk.PERVERT) { r.push(
- `:912` [模板碎片, 9 词, 111 字符] ); slave.devotion += 1; } else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) { r.push(
- `:915` [模板碎片, 9 词, 102 字符] ); slave.devotion += 1; } else if (slave.sexualFlaw === SexualFlaw.BREEDER) { r.push(
- `:1347` [散文, 14 词, 79 字符] } hate being sex slaves, and is <span class="trust dec">afraid</span> for them.

## `src/endWeek/saRewardAndPunishment.js` （7 条，501 字符）

- `:265` [模板碎片, 6 词, 58 字符] ); if (slave.assignment === Job.SCHOOL) { r.push(
- `:269` [模板碎片, 10 词, 123 字符] ); healthDamage(slave, punishments); slave.trust -= 2 * punishments; return r; case "chastity": r.push(
- `:275` [模板碎片, 6 词, 59 字符] ); if (slave.assignment === Job.BROTHEL) { r.push(
- `:277` [模板碎片, 7 词, 63 字符] ); } else if (slave.assignment === Job.CLUB) { r.push(
- `:279` [模板碎片, 7 词, 68 字符] ); } else if (slave.assignment === Job.CELLBLOCK) { r.push(
- `:283` [模板碎片, 7 词, 66 字符] ); } else if (slave.assignment === Job.QUARTER) { r.push(
- `:285` [模板碎片, 7 词, 64 字符] ); } else if (slave.assignment === Job.DAIRY) { r.push(

## `src/endWeek/saRules.js` （6 条，997 字符）

- `:23` [散文, 37 词, 267 字符] t be missing, but just in case, 1 to prevent divide by 0 error below. const slots = houseServantEffectiveness(servant); if (workload <= slots * 2) { // Based on how busy servant is. Devotion influences their cap for havi
- `:238` [模板碎片, 21 词, 146 字符] ${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>
- `:431` [模板碎片, 21 词, 146 字符] ${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>
- `:1812` [模板碎片, 21 词, 146 字符] ${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>
- `:2127` [模板碎片, 21 词, 146 字符] ${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>
- `:2804` [模板碎片, 21 词, 146 字符] ${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>

## `src/endWeek/saServeYourOtherSlaves.js` （64 条，10080 字符）

- `:249` [模板碎片, 22 词, 241 字符] ); return; } const subSlaves = App.EndWeek.saVars.subSlaveMap.get(0) || []; if ((V.dormitoryPopulation + V.roomsPopulation - subSlaves.length) > 5) { const load = App.EndWeek.saVars.subSlaveRatio; if (load > 0.8) { r.pus
- `:269` [模板碎片, 23 词, 270 字符] ); healthDamage(slave, 10); if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 5) { if (canDoVaginal(slave) && slave.vagina.isBetween(0, 4)) { if ((slave.vagina * 40) - (App.EndWeek.saVars.averageDick * 5) < r
- `:281` [散文, 9 词, 138 字符] ); slave.anus++; actX(slave, "anal", 3); } } } cumdumpHeavyUseDevotion(slave); } } else { r.push(
- `:341` [模板碎片, 58 词, 574 字符] ); } } /** * @param {FC.SlaveState} slave */ function subLife(slave) { const { he2, him2, his2, himself2, } = getPronouns(domSlave).appendSuffix('2'); /** @type {FC.Race|""} */ let domRace; /** @type {FC.Race|""} */ let 
- `:370` [模板碎片, 11 词, 114 字符] ); } else if (otherSubs.length > 0) { const otherSub = getSlave(otherSubs[0]); if (otherSub) { r.push(
- `:376` [散文, 6 词, 68 字符] ); } else if (haveRelationshipP(slave, otherSub)) { r.push(
- `:378` [散文, 6 词, 61 字符] ); } else if (areRelated(slave, otherSub)) { r.push(
- `:380` [模板碎片, 8 词, 113 字符] ); } r.push(otherSub.slaveName); } } if (!assignmentVisible(domSlave) && domFacility) { r.push(
- `:388` [模板碎片, 6 词, 66 字符] ); } if (hasAnyLegs(domSlave) && !canMove(slave)) { r.push(
- `:393` [模板碎片, 13 词, 143 字符] ); } if (canPenetrate(domSlave)) { if (slave.anus === 0 && canDoAnal(slave) && slave.vagina === 0 && canDoVaginal(slave)) { r.push(
- `:400` [模板碎片, 7 词, 73 字符] ); } else if (slave.vagina === 0 && canDoVaginal(slave)) { r.push(
- `:402` [模板碎片, 33 词, 303 字符] ); } } const hands = hasBothArms(slave) ? "hands" : "hand"; if (domSlave.energy <= 20 || (!onBedRest(V.PC, true) && ["ravish", "ravished"].includes(getPersonalAttentionType(slave.ID)))) { // Dom doesn't fuck sub if frigi
- `:413` [模板碎片, 22 词, 264 字符] ); } else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.BUTTSLUT) { domSlaveUsedFetish = 1; if (canPenetrate(slave) && canDoAnal(domSlave) && (domSlave.anus !== 0)) { if (slave.devotion < -20) { if (domF
- `:424` [散文, 7 词, 82 字符] ); } else if (slave.devotion <= 50) { if (domFetishKnown) { r.push(
- `:463` [散文, 7 词, 82 字符] ); } else if (slave.devotion <= 50) { if (domFetishKnown) { r.push(
- `:479` [散文, 15 词, 173 字符] ); } oralUse = random(9, 12); seX(slave, "oral", domSlave, "anal", oralUse); } else { if (slave.devotion < -20) { if (domFetishKnown) { r.push(
- `:503` [散文, 7 词, 82 字符] ); } else if (slave.devotion <= 50) { if (domFetishKnown) { r.push(
- `:537` [模板碎片, 11 词, 112 字符] ); } } if (slave.need && slave.fetish === Fetish.BUTTSLUT) { if (slave.fetishKnown) { r.push(
- `:542` [模板碎片, 15 词, 217 字符] ); } subSlaveLikedFetish = 1; } } else if (slave.devotion >= -20 && domSlave.fetish === Fetish.SUBMISSIVE && domSlave.fetishStrength > 60) { domSlaveUsedFetish = 1; if (domFetishKnown) { r.push(
- `:554` [模板碎片, 14 词, 170 字符] ); if (canPenetrate(slave)) { penetrativeUse = random(9, 12); if (isAmputee(slave)) { if (canDoVaginal(domSlave) && domSlave.vagina !== 0) { r.push(
- `:559` [散文, 11 词, 137 字符] ); seX(domSlave, "vaginal", slave, "penetrative", penetrativeUse); if (tryKnockMeUp(domSlave, 30, 0, slave)) { r.push(
- `:562` [模板碎片, 7 词, 86 字符] ); } } else if (canDoAnal(domSlave) && domSlave.anus !== 0) { r.push(
- `:565` [散文, 5 词, 66 字符] ); knockUpAnal(slave, domSlave); } else { r.push(
- `:568` [模板碎片, 13 词, 163 字符] ); seX(domSlave, "oral", slave, "penetrative", penetrativeUse); } } else { if (canDoVaginal(domSlave) && domSlave.vagina !== 0) { r.push(
- `:573` [散文, 11 词, 137 字符] ); seX(domSlave, "vaginal", slave, "penetrative", penetrativeUse); if (tryKnockMeUp(domSlave, 30, 0, slave)) { r.push(
- `:576` [模板碎片, 7 词, 86 字符] ); } } else if (canDoAnal(domSlave) && domSlave.anus !== 0) { r.push(
- `:579` [散文, 11 词, 134 字符] ); seX(domSlave, "anal", slave, "penetrative", penetrativeUse); if (tryKnockMeUp(domSlave, 30, 1, slave)) { r.push(
- `:585` [散文, 14 词, 155 字符] ); seX(domSlave, "oral", slave, "penetrative", penetrativeUse); } } } else if (slave.clit > 2) { if (isAmputee(slave)) { r.push(
- `:595` [散文, 16 词, 192 字符] ); penetrativeUse = random(9, 12); seX(domSlave, "oral", slave, "penetrative", penetrativeUse); } else { if (isAmputee(slave)) { if (canDoVaginal(domSlave)) { r.push(
- `:601` [模板碎片, 15 词, 169 字符] ); oralUse = random(9, 12); seX(domSlave, "vaginal", slave, "oral", oralUse); } else if (!(domSlave.chastityPenis) && domSlave.dick > 0) { r.push(
- `:605` [散文, 10 词, 121 字符] ); oralUse = random(9, 12); seX(slave, "oral", domSlave, "penetrative", oralUse); } else { r.push(
- `:615` [模板碎片, 15 词, 183 字符] ); oralUse = random(9, 12); seX(slave, "oral", domSlave, "mammary", oralUse); } } else { if (canDoVaginal(domSlave) && domSlave.vagina !== 0) { r.push(
- `:621` [模板碎片, 15 词, 176 字符] ); fuckCount = random(9, 12); seX(domSlave, "vaginal", slave, "penetrative", fuckCount); } else if (canDoAnal(domSlave) && domSlave.anus !== 0) { r.push(
- `:625` [散文, 10 词, 125 字符] ); fuckCount = random(9, 12); seX(domSlave, "anal", slave, "penetrative", fuckCount); } else { r.push(
- `:643` [模板碎片, 19 词, 255 字符] ); } subSlaveLikedFetish = 1; } slave.devotion += 1; } else if (slave.devotion >= -20 && domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.DOM && canWalk(domSlave)) { domSlaveUsedFetish = 1; if (domFetishKnown) 
- `:668` [模板碎片, 6 词, 65 字符] ); if (slave.dick > 0 && !(slave.chastityPenis)) { r.push(
- `:678` [模板碎片, 13 词, 127 字符] ); slave.devotion += 1; if (slave.need && slave.fetish === Fetish.SUBMISSIVE) { if (slave.fetishKnown) { r.push(
- `:682` [模板碎片, 15 词, 209 字符] ); } subSlaveLikedFetish = 1; } } else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.SADIST && canWalk(domSlave)) { domSlaveUsedFetish = 1; if (domFetishKnown) { r.push(
- `:700` [模板碎片, 15 词, 153 字符] ); slave.devotion += 1; healthDamage(slave, 3); if (slave.need && slave.fetish === Fetish.MASOCHIST) { if (slave.fetishKnown) { r.push(
- `:705` [模板碎片, 15 词, 213 字符] ); } subSlaveLikedFetish = 1; } } else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.MASOCHIST && hasAnyLimbs(slave)) { domSlaveUsedFetish = 1; if (domFetishKnown) { r.push(
- `:730` [模板碎片, 15 词, 150 字符] ); slave.trust += 1; healthDamage(domSlave, 3); if (slave.need && slave.fetish === Fetish.SADIST) { if (slave.fetishKnown) { r.push(
- `:735` [模板碎片, 34 词, 366 字符] ); } subSlaveLikedFetish = 1; } } else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.BOOBS && domSlave.boobs >= 300) { // I require flat content - focus on subSlave's tits unless she too is flat. domSlav
- `:748` [散文, 15 词, 185 字符] ); penetrativeUse = random(9, 12); seX(domSlave, "mammary", slave, "penetrative", penetrativeUse); } else if (domSlave.lactation > 0) { if (domFetishKnown) { r.push(
- `:755` [散文, 6 词, 84 字符] ); domSlave.fetishKnown = 1; } if (slave.devotion < -20) { r.push(
- `:769` [散文, 6 词, 84 字符] ); domSlave.fetishKnown = 1; } if (slave.devotion < -20) { r.push(
- `:850` [模板碎片, 9 词, 103 字符] ); } else if (slave.dick > 0 && !canAchieveErection(slave)) { if (domFetishKnown) { r.push(
- `:1005` [模板碎片, 11 词, 104 字符] ); if (slave.need && slave.fetish === Fetish.HUMILIATION) { if (slave.fetishKnown) { r.push(
- `:1008` [模板碎片, 19 词, 249 字符] ); } subSlaveLikedFetish = 1; } } else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.PREGNANCY) { domSlaveUsedFetish = 1; if (canImpreg(slave, domSlave, !fertKnown(slave))) { if (domFetishKnown) { r.push
- `:1193` [模板碎片, 13 词, 138 字符] ); } addFuckCount(slave); } if (slave.need && slave.fetish === Fetish.PREGNANCY) { if (slave.fetishKnown) { r.push(
- `:1199` [散文, 9 词, 122 字符] ); } subSlaveLikedFetish = 1; } } else if (domSlave.energy > 95) { if (slave.devotion < -20) { r.push(
- `:1214` [模板碎片, 11 词, 71 字符] s being used. Not this week: ${subName} spends the week with ${domName}
- `:1216` [模板碎片, 11 词, 71 字符] s being used. Not this week: ${subName} spends the week with ${domName}
- `:1218` [模板碎片, 11 词, 71 字符] s being used. Not this week: ${subName} spends the week with ${domName}
- `:1218` [模板碎片, 24 词, 260 字符] ); } fuckCount = random(9, 12); r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount)); } else if (hasAnyArms(domSlave) && domSlave.attrXX > 85 && slave.dick === 0 && slave.vagina > -1) { // feminine check if (slave.dev
- `:1257` [散文, 8 词, 95 字符] ); } } else if (canAchieveErection(slave)){ if (slave.devotion < -20) { r.push(
- `:1291` [模板碎片, 93 词, 974 字符] ); fuckCount = random(9, 12); r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount)); } domSlave.devotion += 4; } /** * @param {FC.SlaveState} slave */ function sexualSatiation(slave) { /* This is here because SimpleSex
- `:1504` [模板碎片, 21 词, 166 字符] ${He} seems to enjoy being a toy; ${he}'s got a <span class="lightcoral"> ${slave.fetish === Fetish.MASOCHIST ? "masochistic" : "submissive"} streak</span> in ${him}.
- `:1569` [模板碎片, 17 词, 111 字符] ${He} seems to enjoy ${his} humiliating role; ${he} <span class="lightcoral">gets off to being degraded.</span>
- `:1633` [模板碎片, 7 词, 48 字符] </span> making ${him} rather unappealing to use.
- `:1678` [模板碎片, 12 词, 77 字符] ${subName} leverages sex with ${domName} in order to shirk ${his} other work;
- `:1722` [散文, 10 词, 66 字符] <span class="change positive">body is a little more bloated</span>
- `:1730` [散文, 9 词, 65 字符] <span class="change positive">boobs have expanded a little</span>
- `:1732` [散文, 9 词, 60 字符] <span class="change positive">butt has grown a little</span>
- `:1734` [散文, 9 词, 62 字符] <span class="change positive">belly is a little heavier</span>

## `src/endWeek/saSmartPiercingEffects.js` （1 条，151 字符）

- `:465` [模板碎片, 19 词, 151 字符] ); function doSmartToys() { // figure out how the slave is affected by smart toys let magnitude = 0; let plural = false; let subjectPhrase = 

## `src/endWeek/saSocialEffects.js` （28 条，3558 字符）

- `:99` [模板碎片, 10 词, 121 字符] )); if (slave.ovaries === 0) { if (slave.balls === 0 || slave.vasectomy === 1) { let r = []; r.push(
- `:125` [模板碎片, 15 词, 183 字符] )); } else if (V.arcologies[0].FSSubjugationistRace === "mixed race" && slave.race !== dad.race) { t.push(new SocialEffect("Subjugationist", -2, "Miscegenation", 
- `:229` [散文, 7 词, 101 字符] )); } repopRacialPregnancy(); } else if (slave.weight > 130) { let r = []; r.push(
- `:267` [散文, 6 词, 57 字符] s fake belly.`)); } else if (FutureSocieties.isActive(
- `:296` [模板碎片, 17 词, 196 字符] )); } if (slave.breedingMark === 1 && V.propOutcome === 1) { if (slave.pregKnown === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)) { let r = []; r.push(
- `:303` [模板碎片, 7 词, 66 字符] ); } else if (slave.pregSource === SID.ELITE) { r.push(
- `:353` [模板碎片, 13 词, 141 字符] )); } else if (slave.dick > 0 && slave.balls > 0 && slave.vasectomy === 1) { t.push(new SocialEffect("Eugenics", 1, "Vasectomy", 
- `:359` [模板碎片, 11 词, 118 字符] )); } else if (slave.dick > 0 && slave.balls === 0) { t.push(new SocialEffect("Eugenics", 2, "Castrated", 
- `:389` [模板碎片, 36 词, 428 字符] )); } else if (V.arcologies[0].FSGenderFundamentalistLawBimbo !== 1 && !FutureSocieties.isActive('FSIntellectualDependency') && slave.intelligenceImplant < 15) { if (slave.assignment !== Job.SCHOOL && slave.assignment !=
- `:394` [散文, 6 词, 90 字符] )); } else { t.push(new SocialEffect("Paternalist", 0, "Uneducated", 
- `:397` [散文, 9 词, 130 字符] )); } } } } if (slave.health.condition > 80) { t.push(new SocialEffect("Paternalist", 1, "Healthy", 
- `:483` [模板碎片, 13 词, 144 字符] )); } } if (slave.assignment === Job.GLORYHOLE || slave.assignment === Job.ARCADE) { t.push(new SocialEffect("Degradationist", 1, 
- `:492` [模板碎片, 11 词, 135 字符] )); } if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) { t.push(new SocialEffect("Degradationist", 1, 
- `:496` [模板碎片, 13 词, 186 字符] )); } if (slave.abortionTat > 0 && !FutureSocieties.isActive('FSRepopulationFocus')) { t.push(new SocialEffect("Degradationist", FutureSocieties.isActive('FSRestart') ? 2 : 1, 
- `:500` [模板碎片, 10 词, 114 字符] )); } if (slave.voice !== 0) { if (slave.lips > 95) { t.push(new SocialEffect("Degradationist", 1, 
- `:505` [模板碎片, 7 词, 108 字符] )); } } if (slave.choosesOwnAssignment === 1) { t.push(new SocialEffect("Degradationist", -1, 
- `:510` [散文, 7 词, 87 字符] )); } if (slave.fuckdoll > 0) { t.push(new SocialEffect("Degradationist", 1, 
- `:514` [模板碎片, 14 词, 146 字符] )); } else if (!canWalk(slave) && canMove(slave) && slave.rules.mobility === "restrictive") { t.push(new SocialEffect("Degradationist", 1, 
- `:530` [散文, 9 词, 116 字符] )); } else if (FutureSocieties.isActive('FSPaternalist')) { t.push(new SocialEffect("Paternalist", -1, 
- `:754` [模板碎片, 8 词, 81 字符] )) { if (slave.assignment === Job.QUARTER) { if (FutureSocieties.isActive(
- `:879` [模板碎片, 10 词, 57 字符] s frail state; ${he} needs to build some muscles if ${he}
- `:887` [散文, 12 词, 149 字符] )); } } else if (FutureSocieties.isActive('FSHedonisticDecadence')) { if (slave.weight > 160) { t.push(new SocialEffect("Hedonistic", 3, 
- `:892` [散文, 8 词, 84 字符] )); } else if (slave.weight > 95) { t.push(new SocialEffect("Hedonistic", 2, 
- `:895` [散文, 8 词, 84 字符] )); } else if (slave.weight > 30) { t.push(new SocialEffect("Hedonistic", 1, 
- `:898` [散文, 8 词, 86 字符] )); } else if (slave.weight < -30) { t.push(new SocialEffect("Hedonistic", -1, 
- `:1049` [散文, 14 词, 131 字符] ; className = "gray"; } App.UI.DOM.appendNewElement("span", el, text, className); const div = document.createElement(
- `:1071` [散文, 13 词, 136 字符]  + positiveSum.toString(), positiveSum > 0 ? "green" : "gray"); sumFrag.append(`/`); App.UI.DOM.appendNewElement("span", sumFrag, 
- `:1073` [散文, 8 词, 83 字符]  + Math.abs(negativeSum).toString(), negativeSum < 0 ? "red" : "gray"); // literal 

## `src/endWeek/saWorkAGloryHole.js` （35 条，5026 字符）

- `:91` [模板碎片, 5 词, 70 字符] ; if (slave.inflationType === InflationLiquid.CURATIVE) { r += 
- `:99` [散文, 16 词, 185 字符] ; healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1)); } else if (slave.health.condition < -10) { if (jsRandom(1, 100) < 10) { r += 
- `:103` [模板碎片, 17 词, 204 字符] ; healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1)); } } else if (!canDoVaginal(slave) && !canDoAnal(slave)) { if (jsRandom(1, 100) < 75) { r += 
- `:108` [散文, 15 词, 183 字符] ; healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1)); } } else if (!canDoVaginal(slave)) { if (jsRandom(1, 100) < 50) { r += 
- `:113` [散文, 12 词, 151 字符] ; healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1)); } } else if (jsRandom(1, 100) < 25) { r += 
- `:117` [模板碎片, 16 词, 173 字符] ; healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1)); } if (slave.health.illness > 0 || slave.health.tired > 60) { r += 
- `:132` [模板碎片, 7 词, 78 字符] ; } if (slave.health.illness > 0 && slave.health.tired > 90) { r += 
- `:142` [模板碎片, 8 词, 82 字符] ; } if (slave.assignment === Job.ARCADE) { if (!slave.fuckdoll) { r += 
- `:155` [模板碎片, 14 词, 148 字符] ; } } tired(slave); } else if (slave.assignment === Job.GLORYHOLE) { if (!slave.fuckdoll) { if (slaveResting(slave)) { r += 
- `:162` [模板碎片, 7 词, 87 字符] ; } else if (slave.health.tired + 20 >= 90 && !willWorkToDeath(slave)) { r += 
- `:164` [散文, 9 词, 123 字符] ; slave.devotion -= 10; slave.trust -= 5; repX(forceNeg(50), "disobedience", slave); } else { r += 
- `:169` [模板碎片, 7 词, 94 字符] ; } } tired(slave); } if (slave.vagina === 0 && canDoVaginal(slave)) { r += 
- `:182` [模板碎片, 17 词, 224 字符] ; slave.devotion -= 10; slave.trust -= 10; slave.vagina = 1; } else if (V.seeStretching === 1 && slave.vagina < 3 && canDoVaginal(slave) && jsRandom(1, 100) > ((220 - vaginalUse) + (slave.vagina * 10))) { r += 
- `:187` [模板碎片, 7 词, 83 字符] ; slave.vagina += 1; } if (slave.anus === 0 && canDoAnal(slave)) { r += 
- `:204` [模板碎片, 17 词, 210 字符] ; slave.devotion -= 5; slave.trust -= 5; slave.anus = 1; } else if (V.seeStretching === 1 && slave.anus < 3 && canDoAnal(slave) && jsRandom(1, 100) > ((200 - analUse) + (slave.anus * 10))) { r += 
- `:209` [模板碎片, 14 词, 162 字符] ; slave.anus += 1; } } /** * @param {FC.SlaveState} slave * */ function mentalEffects(slave) { if (slave.fetish === Fetish.MINDBROKEN) { r += 
- `:224` [模板碎片, 7 词, 77 字符] ; } else if (slave.skill.vaginal <= 10 && canDoVaginal(slave)) { r += 
- `:227` [模板碎片, 7 词, 71 字符] ; } else if (slave.skill.anal <= 10 && canDoAnal(slave)) { r += 
- `:230` [模板碎片, 33 词, 369 字符] ; } let acceptance = 0; acceptance += Math.trunc(slave.energy / 10); acceptance -= Math.trunc((slave.intelligence + slave.intelligenceImplant) / 10); if (slave.fetish === Fetish.MASOCHIST || slave.fetish === Fetish.HUMIL
- `:241` [模板碎片, 12 词, 154 字符] ; } else if (slave.sentence > 0) { if (slave.behavioralFlaw !== BehavioralFlaw.ODD && jsRandom(1, 100) > (100 + (slave.devotion / 5))) { r += 
- `:244` [散文, 7 词, 97 字符] ; slave.behavioralFlaw = BehavioralFlaw.ODD; } if (slave.devotion > 50) { r += 
- `:256` [模板碎片, 13 词, 182 字符] ; } slave.devotion -= 5; slave.trust -= 5; } else { if (slave.behavioralFlaw !== BehavioralFlaw.ODD && jsRandom(1, 100) > (70 + (slave.devotion / 5))) { r += 
- `:262` [散文, 7 词, 97 字符] ; slave.behavioralFlaw = BehavioralFlaw.ODD; } if (slave.devotion > 50) { r += 
- `:274` [模板碎片, 11 词, 151 字符] ; } slave.devotion -= 10; slave.trust -= 10; } } } /** * @param {FC.SlaveState} slave * */ function jobBody(slave) { r += 
- `:293` [模板碎片, 52 词, 558 字符] ; } /** * @param {FC.SlaveState} slave * */ function applyFSDecoration(slave) { if (slave.assignment === Job.ARCADE) { const impact = (0.0001 * beauty); FutureSocieties.DecorationBonus(V.arcadeDecoration, impact); } } /*
- `:319` [散文, 17 词, 191 字符] ; slave.need -= (analUse + vaginalUse); } break; case Fetish.DOM: case Fetish.SADIST: break; case Fetish.CUMSLUT: if (oralUse > 0) { r += 
- `:328` [散文, 9 词, 117 字符] ; slave.need -= oralUse; } break; case Fetish.BUTTSLUT: if (analUse > 0) { r += 
- `:342` [散文, 6 词, 104 字符] ; slave.need -= vaginalUse; } } else { if (analUse > 0) { r += 
- `:347` [散文, 7 词, 115 字符] ; slave.need -= analUse; } } } break; case Fetish.HUMILIATION: r += 
- `:354` [模板碎片, 10 词, 138 字符] ; slave.need -= beauty; break; } } } if (cervixPump > 0) { if (slave.cervixImplantTarget === "all") { r += 
- `:363` [模板碎片, 5 词, 64 字符] ; } else if (slave.cervixImplantTarget === "TnA") { r += 
- `:365` [模板碎片, 5 词, 67 字符] ; } else if (slave.cervixImplantTarget === "mombod") { r += 
- `:367` [模板碎片, 5 词, 72 字符] ; } else if (slave.cervixImplantTarget === "bottomHeavy") { r += 
- `:369` [模板碎片, 5 词, 73 字符] ; } else if (slave.cervixImplantTarget === "boobsImplant") { r += 
- `:371` [模板碎片, 5 词, 72 字符] ; } else if (slave.cervixImplantTarget === "buttImplant") { r += 

## `src/events/PE/UnderageConcubine.js` （10 条，1331 字符）

- `:148` [模板碎片, 15 词, 95 字符] I see... And would you say that this kind of relationship is common in ${V.arcologies[0].name}?
- `:148` [模板碎片, 21 词, 195 字符] ); App.Events.addParagraph(frag, t); const puberty = concubine.genes === "XX" ? !!concubine.pubertyXX : !!concubine.pubertyXY; App.Events.addResponses(frag, [ new App.Events.Result(
- `:154` [散文, 6 词, 51 字符] , slavesDuty), puberty ? new App.Events.Result(
- `:155` [散文, 9 词, 68 字符] , ephebophile) : new App.Events.Result(), new App.Events.Result(
- `:156` [模板碎片, 12 词, 187 字符] , pedophile) ]); return frag; /** @returns {DocumentFragment} */ function specialRelationship() { let frag2 = document.createDocumentFragment(); t = []; t.push(
- `:166` [散文, 19 词, 181 字符] ); App.Events.addParagraph(frag2, t); // let's see if she backs you up on that... t = []; switch (concubine.relationship) { case -3: { // married t.push(
- `:179` [散文, 9 词, 154 字符] ); } interviewPoints++; concubine.trust += 2; concubine.devotion += 2; break; } case -2: { // bonded t.push(
- `:189` [散文, 6 词, 105 字符] ); interviewPoints++; concubine.trust += 2; break; } default: { t.push(
- `:195` [散文, 6 词, 90 字符] ); if (concubine.intelligence + concubine.intelligenceImplant > 50) { t.push(
- `:306` [模板碎片, 25 词, 205 字符] >hailed as a spokes${womanP}.</span>`); App.Events.addParagraph(frag2, t); V.eventResults.youngConcubine = 2; // record persuasive success in case we want to use it in the future repX(1000, 

## `src/events/PE/concubineInterview.js` （4 条，291 字符）

- `:179` [散文, 6 词, 74 字符] `); } else if (eventSlave.bellyImplant > 1500) { t.push(speak(`
- `:181` [散文, 6 词, 72 字符] `)); } else if (eventSlave.bellyPreg > 1500) { t.push(speak(`
- `:183` [散文, 6 词, 72 字符] `)); } else if (eventSlave.bellyFluid > 100) { t.push(speak(`
- `:185` [散文, 6 词, 73 字符] `)); } else if (eventSlave.bellyImplant > -1) { t.push(speak(`

## `src/events/RE/incest/reSiblingRevenge.js` （1 条，47 字符）

- `:12` [散文, 9 词, 47 字符] $He was sold into slavery by $his older sister.

## `src/events/RE/reArcologyInspection.js` （1 条，212 字符）

- `:462` [模板碎片, 35 词, 212 字符] } over ${arcology.name}, and it would be a shame to let it pass unheeded. You spend the rest of the day helping pass judgement, and even administer a few whippings and assfuckings yourself, just for good measure.

## `src/events/RE/reBoomerang.js` （9 条，1126 字符）

- `:229` [模板碎片, 9 词, 93 字符] ); if (V.seePreg !== 0 && canGetPregnant(slave, true, true)) { r.push(Spoken(slave, 
- `:341` [散文, 14 词, 150 字符] ); if (slave.ovaries) { slave.ovaries = 0; WombFlush(slave); slave.vagina = 4; SetBellySize(slave); r.push(Spoken(slave, 
- `:382` [散文, 13 词, 119 字符] ); if (slave.hips > 0) { slave.butt = Math.clamp(slave.butt + random(2, 4), 0, 20); r.push(Spoken(slave, 
- `:386` [散文, 11 词, 118 字符] ); } else { slave.boobs = Math.clamp(slave.boobs + 50 * random(20, 40), 0, 50000); r.push(Spoken(slave, 
- `:643` [模板碎片, 15 词, 185 字符] `)); slave.anus = 4; if (slave.vagina !== -1) { slave.vagina = 4; } slave.intelligence = Math.clamp(slave.intelligence - 50, -100, 100); slave.behavioralFlaw = 
- `:731` [模板碎片, 8 词, 76 字符] `)); r.push(`${he} ${say}s with a grimace,`); r.push(Spoken(slave, `
- `:752` [模板碎片, 25 词, 165 字符] t stop after the shoot. They just kept fucking me and fucking me until they just tossed me aside, since that bitch`)); if (slave.pregKnown === 1) { r.push(`
- `:826` [散文, 11 词, 124 字符] `)); slave.devotion = 100; } else if (slave.intelligence + slave.intelligenceImplant < -15) { r.push(Spoken(slave, `
- `:831` [模板碎片, 12 词, 96 字符] `)); r.push(`That much you believe; ${he}'s an idiot.`); } else { r.push(Spoken(slave, `

## `src/events/RE/reCelebrityDebt.js` （1 条，207 字符）

- `:150` [模板碎片, 36 词, 207 字符] It's a rough auction; a number of rabid fans stretch their wallets as thin as they will go, but in the end, yours stretches further. You return to your penthouse and eagerly await the delivery of your prize.

## `src/events/RE/reDevotees.js` （2 条，305 字符）

- `:21` [模板碎片, 22 词, 174 字符] re fine as an array App.Events.drawEventArt(node, devotees); const slaveList = devotees.map(s => s.slaveName).reduce((res, ch, i, arr) => res + (i === arr.length - 1 ? 
- `:44` [模板碎片, 11 词, 131 字符] ); for (const s of devotees) { repX(600, "event", s); } return t; } function casino() { let t = []; t.push(

## `src/events/RE/reFSNonconformist.js` （37 条，3648 字符）

- `:60` [模板碎片, 6 词, 76 字符] ); } else if (FSNonconformist === "Maturity Preferentialist") { r.push(
- `:123` [模板碎片, 6 词, 76 字符] ); } else if (FSNonconformist === "Transformation Fetishist") { r.push(
- `:125` [模板碎片, 54 词, 388 字符] s rumored that the slave is being painstakingly returned to her natural, implant-free appearance. The oligarchs are concerned that the nonconformist may be planning some sort of public reveal of her naturalist makeover.`
- `:127` [模板碎片, 6 词, 70 字符] ); } else if (FSNonconformist === "Asset Expansionist") { r.push(
- `:135` [模板碎片, 6 词, 76 字符] ); } else if (FSNonconformist === "Statuesque Glorification") { r.push(
- `:137` [模板碎片, 6 词, 69 字符] ); } else if (FSNonconformist === "Physical Idealist") { r.push(
- `:139` [模板碎片, 6 词, 69 字符] ); } else if (FSNonconformist === "Decadent Hedonist") { r.push(
- `:147` [模板碎片, 6 词, 71 字符] ); } else if (FSNonconformist === "Chattel Religionist") { r.push(
- `:149` [模板碎片, 6 词, 68 字符] ); } else if (FSNonconformist === "Roman Revivalist") { r.push(
- `:151` [模板碎片, 6 词, 67 字符] ); } else if (FSNonconformist === "Neo-Imperialist") { r.push(
- `:248` [模板碎片, 8 词, 122 字符] ); V.arcologies[0].FSAssetExpansionist -= 10; } else if (FSNonconformist === "Youth Preferentialist") { r.push(
- `:251` [模板碎片, 8 词, 128 字符] ); V.arcologies[0].FSYouthPreferentialist -= 10; } else if (FSNonconformist === "Maturity Preferentialist") { r.push(
- `:254` [模板碎片, 8 词, 124 字符] ); V.arcologies[0].FSMaturityPreferentialist -= 10; } else if (FSNonconformist === "Petite Admiration") { r.push(
- `:257` [模板碎片, 8 词, 124 字符] ); V.arcologies[0].FSPetiteAdmiration -= 10; } else if (FSNonconformist === "Statuesque Glorification") { r.push(
- `:260` [模板碎片, 8 词, 124 字符] ); V.arcologies[0].FSStatuesqueGlorification -= 10; } else if (FSNonconformist === "Physical Idealist") { r.push(
- `:263` [模板碎片, 8 词, 117 字符] ); V.arcologies[0].FSPhysicalIdealist -= 10; } else if (FSNonconformist === "Decadent Hedonist") { r.push(
- `:266` [模板碎片, 8 词, 122 字符] ); V.arcologies[0].FSHedonisticDecadence -= 10; } else if (FSNonconformist === "Chattel Religionist") { r.push(
- `:269` [模板碎片, 8 词, 118 字符] ); V.arcologies[0].FSChattelReligionist -= 10; } else if (FSNonconformist === "Roman Revivalist") { r.push(
- `:272` [模板碎片, 8 词, 114 字符] ); V.arcologies[0].FSRomanRevivalist -= 10; } else if (FSNonconformist === "Neo-Imperialist") { r.push(
- `:275` [模板碎片, 8 词, 114 字符] ); V.arcologies[0].FSNeoImperialist -= 10; } else if (FSNonconformist === "Aztec Revivalist") { r.push(
- `:278` [模板碎片, 8 词, 113 字符] ); V.arcologies[0].FSAztecRevivalist -= 10; } else if (FSNonconformist === "Edo Revivalist") { r.push(
- `:281` [模板碎片, 8 词, 115 字符] ); V.arcologies[0].FSEdoRevivalist -= 10; } else if (FSNonconformist === "Arabian Revivalist") { r.push(
- `:284` [模板碎片, 8 词, 119 字符] ); V.arcologies[0].FSArabianRevivalist -= 10; } else if (FSNonconformist === "Chinese Revivalist") { r.push(
- `:287` [模板碎片, 8 词, 122 字符] ); V.arcologies[0].FSChineseRevivalist -= 10; } else if (FSNonconformist === "Antebellum Revivalist") { r.push(
- `:307` [散文, 18 词, 109 字符] s economy on the other hand is entirely negative, since the sudden loss of a major player within the arcology
- `:336` [模板碎片, 5 词, 65 字符] ); } else if (FSNonconformist === "Supremacist") { r.push(
- `:338` [模板碎片, 5 词, 68 字符] ); } else if (FSNonconformist === "Subjugationist") { r.push(
- `:340` [模板碎片, 5 词, 69 字符] ); } else if (FSNonconformist === "Repopulationist") { r.push(
- `:342` [模板碎片, 5 词, 62 字符] ); } else if (FSNonconformist === "Eugenics") { r.push(
- `:376` [模板碎片, 6 词, 73 字符] ); } else if (FSNonconformist === "Chattel Religionist") { r.push(
- `:378` [模板碎片, 6 词, 70 字符] ); } else if (FSNonconformist === "Roman Revivalist") { r.push(
- `:380` [模板碎片, 6 词, 69 字符] ); } else if (FSNonconformist === "Neo-Imperialist") { r.push(
- `:382` [模板碎片, 6 词, 70 字符] ); } else if (FSNonconformist === "Aztec Revivalist") { r.push(
- `:384` [模板碎片, 6 词, 68 字符] ); } else if (FSNonconformist === "Edo Revivalist") { r.push(
- `:386` [模板碎片, 6 词, 72 字符] ); } else if (FSNonconformist === "Arabian Revivalist") { r.push(
- `:388` [模板碎片, 6 词, 72 字符] ); } else if (FSNonconformist === "Chinese Revivalist") { r.push(
- `:390` [模板碎片, 6 词, 75 字符] ); } else if (FSNonconformist === "Antebellum Revivalist") { r.push(

## `src/events/RE/reFullBed.js` （1 条，66 字符）

- `:260` [散文, 10 词, 66 字符] } </span> and <span class="trust inc">snuggles even closer.</span>

## `src/events/RE/reMaleArcologyOwner.js` （3 条，1278 字符）

- `:110` [模板碎片, 78 词, 426 字符] You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone
- `:117` [模板碎片, 78 词, 426 字符] You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone
- `:123` [模板碎片, 78 词, 426 字符] You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone

## `src/events/RE/reNickname.js` （4 条，1256 字符）

- `:13` [模板碎片, 64 词, 538 字符] t have a nickname yet (s) => this.getQualifiedNicknames(s).size > 0 // qualifies for at least one nickname category ]]; if (this.params.type === "RNIE") { // if a slave could qualify for the individual variant of this ev
- `:946` [散文, 14 词, 163 字符] , }); } if (slave.balls > 5) { nickMap.set("bigballs", { nicknameArray: ["Berries", "Jewels", "Eggs", "Tackle", "Plums", "Deez"], situationDesc: 
- `:1210` [模板碎片, 16 词, 195 字符] , }); } if (slave.skill.penetrative > 95 && canPenetrate(slave)) { nickMap.set("gigolo", { nicknameArray: ["Casanova", "Gigolo", "Lothario", "Stallion", "Stud"], situationDesc: 
- `:1329` [模板碎片, 33 词, 360 字符] , }); } if (slave.dick > 0 && slave.balls === 0) { nickMap.set("gelding", { nicknameArray: ["Altered", "Ball-Less", "Castrated", "Clipped", "Cut", "Desexed", "Emasculate", "Empty", "Eunuch", "Fixed", "Gelded", "Gelding",

## `src/events/RE/rePregInventorShowOff.js` （40 条，3257 字符）

- `:75` [散文, 10 词, 108 字符] ); seX(slave, "vaginal", V.PC, "penetrative"); App.Events.addParagraph(frag, r); r = []; r.push(
- `:233` [散文, 7 词, 73 字符] ); } else if ((slave.boobsImplant / slave.boobs) >= .60) { r.push(
- `:243` [散文, 7 词, 70 字符] ); } else if ((slave.buttImplant / slave.butt) > .60) { r.push(
- `:267` [散文, 10 词, 112 字符] ); } } App.Events.addParagraph(frag, r); r = []; if (canTalk(slave)) { r.push(Spoken(slave, 
- `:290` [散文, 10 词, 107 字符] ); App.Events.addParagraph(frag, r); r = []; if (canTalk(slave)) { r.push( Spoken(slave, 
- `:316` [模板碎片, 5 词, 69 字符] ); } else if (V.spaDecoration === "Repopulationist") { r.push(
- `:318` [模板碎片, 5 词, 62 字符] ); } else if (V.spaDecoration === "Eugenics") { r.push(
- `:320` [模板碎片, 5 词, 65 字符] ); } else if (V.spaDecoration === "Pastoralist") { r.push(
- `:322` [模板碎片, 6 词, 72 字符] ); } else if (V.spaDecoration === "Asset Expansionist") { r.push(
- `:324` [模板碎片, 6 词, 78 字符] ); } else if (V.spaDecoration === "Transformation Fetishist") { r.push(
- `:326` [模板碎片, 6 词, 71 字符] ); } else if (V.spaDecoration === "Physical Idealist") { r.push(
- `:328` [模板碎片, 5 词, 64 字符] ); } else if (V.spaDecoration === "Hedonistic") { r.push(
- `:330` [模板碎片, 6 词, 73 字符] ); } else if (V.spaDecoration === "Chattel Religionist") { r.push(
- `:332` [模板碎片, 6 词, 75 字符] ); } else if (V.spaDecoration === "Youth Preferentialist") { r.push(
- `:334` [模板碎片, 6 词, 71 字符] ); } else if (V.spaDecoration === "Gender Radicalist") { r.push(
- `:336` [模板碎片, 6 词, 75 字符] ); } else if (V.spaDecoration === "Gender Fundamentalist") { r.push(
- `:338` [模板碎片, 6 词, 78 字符] ); } else if (V.spaDecoration === "Maturity Preferentialist") { r.push(
- `:340` [模板碎片, 6 词, 73 字符] ); } else if (V.spaDecoration === "Slimness Enthusiast") { r.push(
- `:342` [模板碎片, 5 词, 68 字符] ); } else if (V.spaDecoration === "Degradationist") { r.push(
- `:344` [模板碎片, 6 词, 70 字符] ); } else if (V.spaDecoration === "Roman Revivalist") { r.push(
- `:346` [模板碎片, 6 词, 70 字符] ); } else if (V.spaDecoration === "Aztec Revivalist") { r.push(
- `:348` [模板碎片, 6 词, 73 字符] ); } else if (V.spaDecoration === "Egyptian Revivalist") { r.push(
- `:350` [模板碎片, 6 词, 68 字符] ); } else if (V.spaDecoration === "Edo Revivalist") { r.push(
- `:352` [模板碎片, 6 词, 72 字符] ); } else if (V.spaDecoration === "Arabian Revivalist") { r.push(
- `:354` [模板碎片, 6 词, 72 字符] ); } else if (V.spaDecoration === "Chinese Revivalist") { r.push(
- `:356` [模板碎片, 6 词, 65 字符] ); } else if (V.spaDecoration === "Body Purist") { r.push(
- `:358` [模板碎片, 6 词, 69 字符] ); } else if (V.spaDecoration === "Neo-Imperialist") { r.push(
- `:360` [模板碎片, 6 词, 75 字符] ); } else if (V.spaDecoration === "Antebellum Revivalist") { r.push(
- `:375` [散文, 7 词, 73 字符] ); } else if ((slave.boobsImplant / slave.boobs) >= .60) { r.push(
- `:379` [散文, 10 词, 112 字符] ); } App.Events.addParagraph(frag, r); r = []; if (canTalk(slave)) { r.push( Spoken(slave, 
- `:397` [散文, 10 词, 107 字符] ); App.Events.addParagraph(frag, r); r = []; if (canTalk(slave)) { r.push( Spoken(slave, 
- `:410` [散文, 8 词, 101 字符] ); } } App.Events.addParagraph(frag, r); r = []; if (hasAnyArms(slave)) { r.push(
- `:424` [散文, 7 词, 73 字符] ); } else if ((slave.boobsImplant / slave.boobs) >= .60) { r.push(
- `:435` [散文, 10 词, 107 字符] ); App.Events.addParagraph(frag, r); r = []; if (canTalk(slave)) { r.push( Spoken(slave, 
- `:478` [散文, 7 词, 75 字符] ); } if (!canTalk(slave)) { if (hasAnyArms(slave)) { r.push(
- `:502` [散文, 7 词, 70 字符] ); } else if ((slave.buttImplant / slave.butt) > .60) { r.push(
- `:532` [散文, 10 词, 86 字符] , keep), ]; if (V.FCTV.receiver > 0) { responses.push(new App.Events.Result(
- `:535` [模板碎片, 17 词, 197 字符] )); } App.Events.addResponses(div, responses); return div; /** @returns {DocumentFragment} */ function halt() { const frag = new DocumentFragment(); let r = []; r.push(
- `:547` [散文, 7 词, 80 字符] ); applyMindbroken(slave); } else if (slave.trust < -20) { r.push(
- `:550` [散文, 6 词, 78 字符] ); slave.trust -= 4; slave.devotion -= 10; } else { r.push(

## `src/events/RE/reReputedDaughter.js` （4 条，622 字符）

- `:146` [模板碎片, 16 词, 131 字符] , blame)); if (canPenetrate(PC) && isFullyPotent(PC) && canBreed(slave, PC) && preggers) { choices.push(new App.Events.Result(
- `:150` [模板碎片, 17 词, 187 字符] , punish)); App.Events.addResponses(node, choices); return; /** @returns {DocumentFragment} */ function money() { let frag = new DocumentFragment(); let r = []; r.push(
- `:159` [散文, 25 词, 196 字符] ); // FUTURE: lower authority. Allowing your slaves to do such things is a no no. Likewise in the other routes. repX(900, "event"); App.Events.addParagraph(frag, r); r = []; r.push(
- `:164` [散文, 8 词, 108 字符] ); r = r.concat(slavesReaction("unpunished")); App.Events.addParagraph(frag, r); r = []; r.push(

## `src/events/RE/reRoyalBlood.js` （20 条，6542 字符）

- `:12` [散文, 27 词, 198 字符] s father id const queen = generateQueen(); // Queen second to get an ID for her children to relate to. const { He3, his3, he3, him3, himself3, wife3 } = getPronouns(queen).appendSuffix(
- `:18` [模板碎片, 12 词, 136 字符] ); const prince = generatePrince(); const { His2, his2, he2, himself2 } = getPronouns(prince || {pronoun: 1}).appendSuffix(
- `:400` [散文, 7 词, 64 字符]  ); if (buy) { App.UI.DOM.appendNewElement("p", text, 
- `:403` [散文, 27 词, 297 字符] ); const share = Math.trunc(courtLadiesCost / 3); // Ladies for (let i = 0; i < 3; i++) { const slave = generateOneCourtLady(); cashX(-share, "slaveTransfer", slave); newSlave(slave); // skip New Slave Intro } } else { A
- `:413` [散文, 28 词, 321 字符] ); const share = Math.trunc(courtLadiesCostSF / 3); // Ladies for (let i = 0; i < 3; i++) { const slave = generateOneCourtLady(); repX(-share, "event", slave); newSlave(slave); // skip New Slave Intro } V.arcologies[0].p
- `:425` [模板碎片, 17 词, 167 字符] ); return text; } function getPrincessAndCourt(buy = true) { const text = new DocumentFragment(); if (buy) { App.UI.DOM.appendNewElement("p", text, 
- `:433` [散文, 36 词, 412 字符] ); const costShare = queenAndCourtCost / 5; // Friends for (let i = 0; i < 3; i++) { const slave = generateOneCourtLady(); cashX(-costShare, "slaveTransfer", slave); newSlave(slave); // skip New Slave Intro } // Princess
- `:447` [散文, 37 词, 419 字符] ); V.arcologies[0].prosperity -= 17; const share = queenAndCourtSF / 17; // Friends for (let i = 0; i < 3; i++) { const slave = generateOneCourtLady(); repX(-share * 4, "event", slave); newSlave(slave); // skip New Slave
- `:463` [模板碎片, 17 词, 156 字符] ); return text; } function getQueen(buy = true) { const text = new DocumentFragment(); if (buy) { App.UI.DOM.appendNewElement("p", text, 
- `:472` [散文, 11 词, 119 字符] ); // Queen cashX(-queenCash, "slaveTransfer", queen); } else { App.UI.DOM.appendNewElement("p", text, 
- `:477` [散文, 13 词, 171 字符] ); V.arcologies[0].prosperity -= 12; // Queen repX(-queenSF, "event", queen); } commitKingToMissingTable(); App.UI.DOM.appendNewElement("p", text, 
- `:495` [散文, 31 词, 322 字符] ); const shares = princessAndQueenCash / 5; // Princess cashX(-shares * 4, "slaveTransfer", princess); newSlave(princess); // skip New Slave Intro // Queen cashX(-shares, "slaveTransfer", queen); newSlave(queen); // skip
- `:521` [模板碎片, 17 词, 164 字符] ); return text; } function getQueenAndCourt(buy = true) { const text = new DocumentFragment(); if (buy) { App.UI.DOM.appendNewElement("p", text, 
- `:529` [散文, 36 词, 405 字符] ); const costShare = queenAndCourtCost / 5; // Ladies for (let i = 0; i < 3; i++) { const slave = generateOneCourtLady(); cashX(-costShare, "slaveTransfer", slave); newSlave(slave); // skip New Slave Intro } // Queen cas
- `:543` [散文, 26 词, 308 字符] ); V.arcologies[0].prosperity -= 13; const share = queenAndCourtSF / 13; // Ladies for (let i = 0; i < 3; i++) { const slave = generateOneCourtLady(); repX(-share * 3, "event", slave); newSlave(slave); // skip New Slave 
- `:579` [散文, 5 词, 78 字符] ); } r.push(princessArrives()); if (V.seeDicks > 0) { r.push(
- `:605` [散文, 73 词, 834 字符] ); App.Events.addParagraph(text, r); App.Events.addParagraph(text, everyoneArrives()); const costShare = entireCourtCost / 250; // Princess cashX(-costShare * 110, "slaveTransfer", princess); newSlave(princess); // skip 
- `:639` [散文, 9 词, 98 字符] ); App.Events.addParagraph(text, r); App.Events.addParagraph(text, [...everyoneArrives(), 
- `:933` [模板碎片, 179 词, 1797 字符] ; slave.face = random(25, 76); if (["crooked", "gapped"].includes(slave.teeth)){ slave.teeth = "normal"; } if (V.pedoMode) { slave.devotion = random(-80, -60); slave.trust = random(-50, -60); } else { slave.devotion = ra
- `:1001` [模板碎片, 5 词, 76 字符] ; } function ladiesArrive() { const arrivalText = (V.pedoMode ? 

## `src/events/RE/reShelterInspection.js` （4 条，612 字符）

- `:272` [散文, 24 词, 146 字符] You got $him at the Slave Shelter. $He has never communicated anything about $his background, since $he arrived at the shelter with a broken mind.
- `:277` [散文, 28 词, 160 字符] You got $him at the Slave Shelter. $He was found unresponsive in the lower arcology with a gaping pussy and deflated belly. It is unclear what happened to $him.
- `:496` [散文, 24 词, 146 字符] You got $him at the Slave Shelter. $He has never communicated anything about $his background, since $he arrived at the shelter with a broken mind.
- `:511` [散文, 28 词, 160 字符] You got $him at the Slave Shelter. $He was found unresponsive in the lower arcology with a gaping pussy and deflated belly. It is unclear what happened to $him.

## `src/events/RE/reSiblingPlease.js` （25 条，2943 字符）

- `:6` [模板碎片, 14 词, 111 字符] s mother by potent PC; other paths are potentially possible but not written () => !FutureSocieties.isActive(
- `:68` [模板碎片, 10 词, 93 字符] ); } else if (slave.mpreg === 1 && canDoAnal(slave) && slave.anus === 0) { vir.push(
- `:74` [模板碎片, 21 词, 228 字符] ; } } /** Prepare and actually fuck the mom * @param {SpacedTextAccumulator} t * @param {boolean} disobedient */ function fuckMom(t, disobedient) { const mobile = canMove(mom); if (!mobile) { t.push(
- `:107` [散文, 6 词, 77 字符] ); } t.addToLast('.'); } else if (mom.devotion > 50) { t.push(
- `:119` [模板碎片, 9 词, 118 字符] ); } } t.toParagraph(); if (!mom.mpreg && mom.chastityVagina) { mom.chastityVagina = 0; t.push(
- `:127` [模板碎片, 9 词, 87 字符] ); } else if (mom.mpreg && mom.chastityAnus) { mom.chastityAnus = 0; t.push(
- `:134` [散文, 10 词, 82 字符] ); seX(dau, "oral", mom, "vaginal", 1); } else if (mom.mpreg) { t.push(
- `:140` [散文, 9 词, 88 字符] ); seX(dau, "oral", mom, "vaginal", 1); } if (mom.devotion > 50) { t.push(
- `:148` [散文, 14 词, 143 字符] ); if (!mom.mpreg) { const vCheckText = VCheck.Vaginal(mom, 7); if (vCheckText) { t.push(vCheckText); } else { t.push(
- `:154` [模板碎片, 12 词, 132 字符] ); if (mom.vagina > 2) { t.push("gaping"); } else if (mom.vagina === 1) { t.push("tight"); } t.push(
- `:160` [散文, 13 词, 146 字符] ); } } else { // mpreg const vCheckText = VCheck.Anal(mom, 7); if (vCheckText) { t.push(vCheckText); } else { t.push(
- `:167` [模板碎片, 12 词, 128 字符] ); if (mom.anus > 2) { t.push("gaping"); } else if (mom.anus === 1) { t.push("tight"); } t.push(
- `:197` [模板碎片, 10 词, 139 字符] ); t.toParagraph(); } /** Actually fuck the daughter * @param {SpacedTextAccumulator} t */ function fuckDau(t) { t.push(
- `:205` [模板碎片, 6 词, 57 字符] ); if (!dau.mpreg && dau.chastityVagina) { t.push(
- `:207` [模板碎片, 9 词, 89 字符] ); dau.chastityVagina = 0; } else if (dau.mpreg && dau.chastityAnus) { t.push(
- `:214` [散文, 14 词, 143 字符] ); if (!dau.mpreg) { const vCheckText = VCheck.Vaginal(dau, 7); if (vCheckText) { t.push(vCheckText); } else { t.push(
- `:220` [散文, 13 词, 146 字符] ); } } else { // mpreg const vCheckText = VCheck.Anal(dau, 7); if (vCheckText) { t.push(vCheckText); } else { t.push(
- `:238` [模板碎片, 7 词, 106 字符] ); t.toParagraph(); } function impregMom() { const t = new SpacedTextAccumulator(); t.push(
- `:265` [散文, 6 词, 87 字符] ); } } t.toParagraph(); dau.devotion += 2; dau.trust += 5; t.push(
- `:273` [散文, 7 词, 79 字符] ); if (disobedient) { mom.devotion -= 4; mom.trust -= 4; t.push(
- `:277` [模板碎片, 10 词, 102 字符] ); } else if (mom.devotion > 50 || mom.fetish === "pregnancy") { mom.devotion += 4; t.push(
- `:284` [模板碎片, 9 词, 137 字符] ); } t.toParagraph(); return t.container(); } function impregDau() { const t = new SpacedTextAccumulator(); t.push(
- `:301` [模板碎片, 15 词, 191 字符] )); t.toParagraph(); fuckDau(t); const outcomeKnown = fertKnown(dau) && tryKnockMeUp(dau, 100, 2, V.PC); if (dau.contraceptives === 1) { dau.contraceptives = 0; t.push(
- `:399` [模板碎片, 12 词, 122 字符] ); } else if (mom.devotion > 50 || mom.fetish === "pregnancy") { mom.devotion += 4; mom.trust += 2; t.push(
- `:406` [模板碎片, 8 词, 112 字符] ); } t.toParagraph(); return t.container(); } function decline() { dau.trust += 2; return [

## `src/events/RE/reSnatchAndGrabFollowup.js` （1 条，73 字符）

- `:12` [散文, 13 词, 73 字符] $He is your share of a raid on an illegal laboratory by your mercenaries.

## `src/events/RESS/birthday.js` （20 条，2006 字符）

- `:54` [散文, 12 词, 102 字符]  ); App.Events.addParagraph(node, r); App.Events.addResponses(node, [ new App.Events.Result(
- `:59` [散文, 6 词, 54 字符] , cake, virginityWarning()), new App.Events.Result(
- `:61` [模板碎片, 6 词, 89 字符] , punish), ]); /** @returns {string[]} */ function cake() { r = []; r.push(
- `:76` [散文, 11 词, 103 字符] ); } else if ((eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2)) { r.push(
- `:80` [模板碎片, 6 词, 89 字符] )); if (isPlayerReceptive(eventSlave) && canPenetrate(eventSlave)) { r.push( 
- `:84` [模板碎片, 6 词, 85 字符] ) ); if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") { r.push(
- `:87` [散文, 13 词, 145 字符] ); seX(eventSlave, "penetrative", V.PC, "vaginal"); tryKnockMeUp(V.PC, 20, 0, eventSlave); } else if (V.PC.anus > 0) { r.push(
- `:91` [散文, 10 词, 123 字符] ); seX(eventSlave, "penetrative", V.PC, "anal"); tryKnockMeUp(V.PC, 20, 1, eventSlave); } else { r.push(
- `:95` [散文, 7 词, 83 字符] ); seX(eventSlave, "penetrative", V.PC, "oral"); } } else { r.push(
- `:99` [模板碎片, 6 词, 76 字符] ); if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) { r.push(
- `:101` [散文, 9 词, 99 字符] ); r.push(VCheck.Both(eventSlave, 1)); } else if (canDoVaginal(eventSlave)) { r.push(
- `:104` [散文, 9 词, 106 字符] ); r.push(VCheck.Vaginal(eventSlave, 1)); } else if (canDoAnal(eventSlave)) { r.push( 
- `:109` [散文, 6 词, 83 字符] ) ); r.push(VCheck.Anal(eventSlave, 1)); } else { r.push( 
- `:115` [散文, 6 词, 82 字符] ) ); seX(eventSlave, "oral", V.PC, "penetrative"); } } r.push(
- `:120` [模板碎片, 14 词, 198 字符] ); eventSlave.devotion += 4; return r; } /** @returns {string|undefined} */ function virginityWarning() { if (isPlayerReceptive(eventSlave) && canPenetrate(eventSlave)) { return 
- `:128` [模板碎片, 11 词, 134 字符] ; } else if (canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.vagina === 0 && eventSlave.anus === 0)) { return 
- `:130` [模板碎片, 7 词, 82 字符] ; } else if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) { return 
- `:132` [模板碎片, 7 词, 77 字符] ; } else if (canDoAnal(eventSlave) && eventSlave.anus === 0) { return 
- `:134` [模板碎片, 7 词, 101 字符] ; } } /** @returns {string} */ function meaning() { eventSlave.devotion += 4; return 
- `:141` [模板碎片, 7 词, 95 字符] ; } /** @returns {string} */ function punish() { eventSlave.devotion -= 5; return 

## `src/events/RESS/cockfeederResistance.js` （3 条，282 字符）

- `:90` [模板碎片, 7 词, 79 字符] ); if (V.suppository !== 0 && eventSlave.drugs !== "no drugs") { t.push(
- `:94` [模板碎片, 8 词, 124 字符] ); eventSlave.trust -= 2; eventSlave.devotion += 2; return t; } function penetrate() { t = []; t.push(
- `:125` [模板碎片, 7 词, 79 字符] ); if (V.suppository !== 0 && eventSlave.drugs !== "no drugs") { t.push(

## `src/events/RESS/comfortableSeat.js` （8 条，783 字符）

- `:292` [模板碎片, 26 词, 250 字符] ); } App.Events.addParagraph(frag, t); eventSlave.trust += 5; t = []; /* need to clear the array before returning in this case because otherwise weird things happen */ return [frag]; } function service() { t = []; t.push
- `:309` [模板碎片, 9 词, 55 字符] hands to ${his} sides and stops communicating with them
- `:309` [模板碎片, 9 词, 51 字符] hand to ${his} side and stops communicating with it
- `:317` [模板碎片, 6 词, 74 字符] ); if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) { t.push(
- `:319` [模板碎片, 11 词, 119 字符] ); t.push(VCheck.Vaginal(eventSlave, 1)); } else if (canDoAnal(eventSlave) && eventSlave.anus > 0) { t.push(
- `:322` [散文, 6 词, 66 字符] ); t.push(VCheck.Anal(eventSlave, 1)); } else { t.push(
- `:342` [散文, 7 词, 74 字符] ); } else if (!App.Utils.hasNonassignmentSex(eventSlave)) { t.push(
- `:348` [模板碎片, 6 词, 94 字符] ); eventSlave.devotion += 5; return t; } function spank() { t = []; t.push(

## `src/events/RESS/desperateBreeder.js` （2 条，124 字符）

- `:230` [散文, 8 词, 59 字符] belly, <span class="trust inc">completely satisfied.</span>
- `:248` [散文, 9 词, 65 字符] <span class="pregnant">you've been thoroughly impregnated.</span>

## `src/events/RESS/devotedEducated.js` （1 条，77 字符）

- `:139` [模板碎片, 7 词, 77 字符] ; } else if (canDoAnal(eventSlave) && eventSlave.anus === 0) { return 

## `src/events/RESS/imScared.js` （3 条，304 字符）

- `:132` [模板碎片, 5 词, 80 字符] ); if (eventSlave.balls > 0 && V.dairyStimulatorsSetting === 2) { t.push(
- `:138` [模板碎片, 8 词, 112 字符] ); } else if ((eventSlave.ovaries === 1 || eventSlave.mpreg === 1) && V.dairyPregSetting === 2) { t.push(
- `:144` [模板碎片, 8 词, 112 字符] ); } else if ((eventSlave.ovaries === 1 || eventSlave.mpreg === 1) && V.dairyPregSetting === 3) { t.push(

## `src/events/RESS/moistPussy.js` （25 条，2334 字符）

- `:55` [模板碎片, 6 词, 87 字符] ); if (canAchieveErection(eventSlave) && eventSlave.chastityPenis !== 1) { t.push(
- `:70` [散文, 12 词, 99 字符] ); App.Events.addParagraph(node, t); App.Events.addResponses(node, [ new App.Events.Result(
- `:74` [散文, 6 词, 58 字符] , love, virginityWarningLove()), new App.Events.Result(
- `:75` [散文, 6 词, 60 字符] , pound, virginityWarningPound()), new App.Events.Result(
- `:76` [模板碎片, 8 词, 112 字符] , feed), ]); function love() { let container = document.createDocumentFragment(); t = []; t.push(
- `:84` [模板碎片, 14 词, 192 字符] ); if ((eventSlave.energy > 40) || (eventSlave.aphrodisiacs > 0) || eventSlave.inflationType === "aphrodisiac") { t.push("eagerly"); } else { t.push("willingly"); } t.push(
- `:124` [模板碎片, 9 词, 53 字符] slide your big dick into ${his} well-lubricated cunt.
- `:124` [模板碎片, 9 词, 57 字符] assertively press your own pussy against ${his} wet cunt.
- `:124` [散文, 5 词, 67 字符] ); App.Events.addParagraph(container, t); t = []; t.push(
- `:128` [模板碎片, 11 词, 124 字符] ); if (eventSlave.boobs > 2000 || eventSlave.belly >= 5000) { if (eventSlave.boobs > eventSlave.belly) { t.push(
- `:142` [散文, 6 词, 69 字符] ); t.push(VCheck.Vaginal(eventSlave, 1)); } else { t.push(
- `:145` [散文, 6 词, 71 字符] ); seX(eventSlave, "vaginal", V.PC, "penetrative"); } t.push(
- `:151` [模板碎片, 5 词, 62 字符] ); if (eventSlave.sexualQuirk === "romantic") { t.push(
- `:153` [模板碎片, 13 词, 179 字符] ); eventSlave.devotion += 3; } eventSlave.devotion += 5; App.Events.addParagraph(container, t); return container; } function pound() { t = []; t.push(
- `:178` [模板碎片, 7 词, 74 字符] ); if (V.PC.dick !== 0) { if (eventSlave.vagina > 1) { t.push(
- `:214` [模板碎片, 12 词, 178 字符] ); eventSlave.fetishKnown = 1; } } t.push(VCheck.Vaginal(eventSlave, 1)); eventSlave.devotion += 5; return t; } function feed() { t = []; t.push(
- `:235` [散文, 7 词, 80 字符] ); if (eventSlave.vagina > 0) { if (eventSlave.vagina > 1) { t.push(
- `:263` [模板碎片, 6 词, 84 字符] ); if ((eventSlave.boobsImplant === 0) && (eventSlave.boobs > 300)) { t.push(
- `:265` [散文, 7 词, 84 字符] ); } else if ((eventSlave.boobsImplant / eventSlave.boobs) >= 0.60) { t.push(
- `:269` [散文, 8 词, 97 字符] ); } else if (eventSlave.belly >= 5000) { if (eventSlave.bellyPreg >= 3000) { t.push(
- `:272` [散文, 5 词, 65 字符] ); } else if (eventSlave.bellyImplant >= 3000) { t.push(
- `:279` [模板碎片, 7 词, 93 字符] ); } else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) { t.push(
- `:291` [散文, 6 词, 62 字符] ); if (eventSlave.piercing.tongue.weight > 0) { t.push(
- `:297` [模板碎片, 10 词, 140 字符] ); eventSlave.trust += 5; return t; } function virginityWarningLove() { return (eventSlave.vagina === 0 && V.PC.dick !== 0) ? 
- `:303` [模板碎片, 6 词, 87 字符]  : null; } function virginityWarningPound() { return eventSlave.vagina === 0 ? 

## `src/events/RESS/passingDeclaration.js` （5 条，487 字符）

- `:85` [散文, 6 词, 69 字符] ); switch (eventSlave.assignment) { case "whore": t.push(
- `:103` [散文, 6 词, 62 字符] ); break; case "be a subordinate slave": t.push(
- `:125` [散文, 8 词, 65 字符] ); break; case "serve in the master suite": t.push(
- `:137` [模板碎片, 18 词, 145 字符] ll decide the slaves on display),`); break; case "be the Schoolteacher": t.push(`(${his} office in ${V.schoolroomName}, where ${he}
- `:140` [模板碎片, 17 词, 146 字符] s lesson),`); break; case "be the Stewardess": t.push(`(${his} office in ${App.Entity.facilities.servantsQuarters.name}, where ${he}

## `src/events/RESS/review/PAservant.js` （3 条，261 字符）

- `:315` [散文, 9 词, 101 字符] ); r.push(VCheck.Vaginal(eventSlave, 1)); } else { if (eventSlave.anus > 2) { r.push(
- `:515` [散文, 6 词, 76 字符] ); switch (V.assistant.appearance) { case "monstergirl": r.push(
- `:539` [散文, 8 词, 84 字符] ); break; case "incubus": case "succubus": case "imp": r.push(

## `src/events/RESS/review/birthdaySex.js` （1 条，66 字符）

- `:186` [模板碎片, 9 词, 66 字符] <span class="devotion inc">"I love fucking you, ${Master},"</span>

## `src/events/RESS/review/devotedExhibition.js` （12 条，1320 字符）

- `:286` [模板碎片, 6 词, 64 字符] ); if (eventSlave.fetish === Fetish.SUBMISSIVE) { r.push(
- `:288` [模板碎片, 17 词, 199 字符] ); repX(250, "event", eventSlave); if (canDoVaginal(eventSlave)) { didVaginal = true; } else { didAnal = true; } } else if (eventSlave.fetish === "cumslut") { r.push(
- `:309` [模板碎片, 14 词, 159 字符] ); } repX(250, "event", eventSlave); seX(eventSlave, "oral", V.PC, "penetrative"); } else if (eventSlave.fetish === "humiliation") { r.push(
- `:322` [模板碎片, 8 词, 95 字符] ); } else { if (V.PC.vagina !== -1) { if (V.PC.dick !== 0) { r.addToLast(
- `:339` [模板碎片, 11 词, 117 字符] ); repX(250, "event", eventSlave); didAnal = true; } else if (eventSlave.fetish === "boobs") { r.push(
- `:351` [模板碎片, 5 词, 62 字符] ); if (eventSlave.nipples !== "fuckable") { r.push(
- `:358` [模板碎片, 5 词, 62 字符] ); if (eventSlave.nipples !== "fuckable") { r.push(
- `:364` [模板碎片, 14 词, 160 字符] ); } repX(250, "event", eventSlave); seX(eventSlave, "mammary", V.PC, "penetrative"); } else if (eventSlave.fetish === "pregnancy") { r.push(
- `:375` [散文, 6 词, 62 字符] ); } else if (!isFertile(eventSlave, true)) { r.push(
- `:396` [模板碎片, 17 词, 198 字符] ); repX(250, "event", eventSlave); if (canDoVaginal(eventSlave)) { didVaginal = true; } else { didAnal = true; } } else if (eventSlave.fetish === "sadist") { r.push(
- `:424` [散文, 7 词, 82 字符] ); repX(250, "event", eventSlave); didAnal = true; } else { r.push(
- `:428` [模板碎片, 5 词, 60 字符] ); if (eventSlave.nipples !== "fuckable") { r.push(

## `src/events/RESS/review/hatesOral.js` （13 条，1166 字符）

- `:68` [模板碎片, 6 词, 74 字符] ); if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) { r.push(
- `:94` [模板碎片, 6 词, 78 字符] ); if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) { r.push(
- `:96` [模板碎片, 7 词, 83 字符] ); } else if (!canDoAnal(eventSlave) && eventSlave.vagina === 0) { r.push(
- `:98` [模板碎片, 7 词, 82 字符] ); } else if (eventSlave.vagina === 0 && eventSlave.anus === 0) { r.push(
- `:104` [散文, 6 词, 87 字符] ); if (eventSlave.intelligence+eventSlave.intelligenceImplant < -15) { r.push(
- `:126` [模板碎片, 6 词, 78 字符] ); if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) { r.push(
- `:153` [模板碎片, 6 词, 92 字符] ); eventSlave.devotion += 4; return r; } function brute() { r = []; r.push(
- `:164` [散文, 5 词, 74 字符] ); slaveSkillIncrease('oral', eventSlave, 10); } else { r.push(
- `:215` [散文, 9 词, 129 字符] ); eventSlave.fetish = "cumslut"; eventSlave.fetishKnown = 1; eventSlave.fetishStrength = 10; } else { r.push(
- `:223` [模板碎片, 11 词, 137 字符] ); eventSlave.devotion += 4; seX(eventSlave, "oral", PC, "penetrative"); return r; } function own() { r = []; r.push(
- `:271` [模板碎片, 6 词, 74 字符] ); if (eventSlave.belly >= 100 || eventSlave.weight > 30) { r.push(
- `:281` [模板碎片, 7 词, 100 字符] ); if ((eventSlave.aphrodisiacs > 0) || eventSlave.inflationType === "aphrodisiac") { r.push(
- `:289` [散文, 7 词, 78 字符] ); if (canDoAnal(eventSlave)) { if (eventSlave.anus > 2) { r.push(

## `src/events/RESS/suppositoryResistance.js` （2 条，424 字符）

- `:127` [模板碎片, 21 词, 196 字符] ); if (canSee(eventSlave)) { t.push("sees you"); } else if (canHear(eventSlave)) { t.push("hears you"); } else { t.push("feels you"); } if (PC.dick !== 0) { t.push(
- `:141` [模板碎片, 22 词, 228 字符] ); if (eventSlave.anus > 2) { t.push("gaping anus."); } else if (eventSlave.anus === 2) { t.push("big butthole."); } else { t.push("poor, abused little butt."); } if (V.cockFeeder !== 0) { t.push(

## `src/events/RETS/reDatePlease.js` （4 条，511 字符）

- `:65` [模板碎片, 11 词, 139 字符] ), ]); function nightOff() { $(artDiv).empty(); App.Events.drawEventArt(artDiv, [eventSlave, subSlave]); t = []; t.push(
- `:104` [模板碎片, 8 词, 119 字符] ); if (S.Attendant.bellyPreg >= 10000 && eventSlave.bellyPreg >= 10000 && subSlave.bellyPreg >= 10000) { t.push(
- `:106` [模板碎片, 9 词, 114 字符] ); } else if (S.Attendant.belly >= 10000 && eventSlave.belly >= 10000 && subSlave.belly >= 10000) { t.push(
- `:110` [模板碎片, 20 词, 139 字符] s body. Much later, the Attendant sends you a brief message relaying their <span class="devotion inc">heartfelt thanks,</span> which ${he3}

## `src/events/RETS/reFucktoyPrefersRelative.js` （18 条，3593 字符）

- `:17` [模板碎片, 40 词, 469 字符] d never know canSee, canHear ], [ // and a relative that they prefer over you s => s.fetish !== Fetish.MINDBROKEN, s => s.genes === RETSFucktoyPrefersRelative.preferredSex(getSlave(this.actors[0])), s => areRelated(s, ge
- `:146` [模板碎片, 6 词, 67 字符] ); if (fucktoy.devotion < -20 && fucktoy.trust > 20) { t.push(
- `:156` [模板碎片, 13 词, 153 字符] ); } if (RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XX") { // likes women if (relative.vagina > -1 && V.PC.vagina === -1) { t.push(
- `:160` [模板碎片, 7 词, 72 字符] ); } else if (relative.boobs > 300 && V.PC.boobs < 300) { t.push(
- `:162` [散文, 7 词, 65 字符] ); } else if (relative.boobs > V.PC.boobs * 1.2) { t.push(
- `:164` [模板碎片, 7 词, 67 字符] ); } else if (V.PC.title === 0) { // gender overhaul t.push(
- `:184` [散文, 6 词, 75 字符] ); // meh } } App.Events.addParagraph(node, t); t = []; t.push(
- `:271` [模板碎片, 8 词, 93 字符] ); if (enjoysIncest(relative) || relative.relationshipTarget === fucktoy.ID) { t.push(
- `:277` [模板碎片, 111 词, 1064 字符] ); } App.Events.addParagraph(frag, t); /* Double pen the fucktoy if she prefers dudes and can take it */ const doublePenFucktoy = RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XY" && (canDoAnal(fucktoy) || canDoV
- `:292` [模板碎片, 6 词, 74 字符] ); if (canDoAnal(recipient) && canDoVaginal(recipient)) { t.push(
- `:294` [散文, 10 词, 111 字符] ); t.push(VCheck.Both(recipient, 2, 2)); } else { const anal = canDoAnal(recipient); t.push(
- `:298` [模板碎片, 9 词, 96 字符] ); if (anal && recipient.anus < 3) { t.push(VCheck.Anal(recipient, 2)); t.push(
- `:301` [模板碎片, 12 词, 133 字符] ); recipient.anus++; } else if (!anal && recipient.vagina < 3) { t.push(VCheck.Vaginal(recipient, 2)); t.push(
- `:309` [模板碎片, 39 词, 421 字符] ); App.Events.addParagraph(frag, t); } else if (doubleCowgirl) { const onDick = canDoVaginal(fucktoy) ? fucktoy : canDoVaginal(relative) ? relative : canDoAnal(fucktoy) ? fucktoy : relative; // whee const onMouth = onDic
- `:320` [散文, 33 词, 236 字符] ); App.Events.addParagraph(frag, t); } else { /* FFS, really? You have two sex slaves here, one of whom is your *personal fucktoy*, and neither can do anything but oral? Fine, have an oral triangle. */ t = []; t.push(
- `:333` [散文, 10 词, 115 字符] ); seX(fucktoy, "oral", relative, "oral", 1); App.Events.addParagraph(frag, t); } t = []; t.push(
- `:339` [模板碎片, 19 词, 174 字符] ); fucktoy.devotion += 2; fucktoy.trust += 2; /* did one or both of them *really* have fun? */ if (enjoysIncest(fucktoy) && enjoysIncest(relative)) { t.push(
- `:345` [散文, 9 词, 108 字符] ); fucktoy.devotion += 4; relative.devotion += 4; } else if (enjoysIncest(fucktoy)) { t.push(

## `src/events/RETS/reInterslaveBegging.js` （2 条，153 字符）

- `:676` [模板碎片, 6 词, 79 字符] ); } if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) { t.push(
- `:697` [模板碎片, 6 词, 74 字符] ); if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) { t.push(

## `src/events/RETS/reSiblingTussle.js` （7 条，855 字符）

- `:79` [模板碎片, 17 词, 178 字符] ); App.Events.addParagraph(frag, t); if (V.seeIncest > 0 && (sib1.energy > 60 || sib2.energy > 60)) { if (App.Utils.sexAllowed(sib1, sib2)) { t = []; t.push(
- `:85` [散文, 9 词, 41 字符] ve set allow them to go further, and they
- `:93` [模板碎片, 12 词, 101 字符] s good and wet.`); } else if (sib1.boobs >= 300) { t.push(`${sib2.slaveName} moves ${his2}
- `:218` [模板碎片, 9 词, 106 字符] ); } seX(winner, "penetrative", loser, sexType); if (sexType === "vaginal") { t.push(
- `:222` [模板碎片, 11 词, 139 字符] ); if (canPenetrate(winner)) { tryKnockMeUp(loser, 10, 0, winner); } } else if (sexType === "anal") { t.push(
- `:227` [散文, 8 词, 115 字符] ); if (canPenetrate(winner)) { tryKnockMeUp(loser, 10, 1, winner); } } else { t.push(
- `:235` [散文, 12 词, 175 字符] ); if (fetishChangeChance(loser) > jsRandom(0, 100)) { loser.fetishKnown = 1; loser.fetish = "submissive"; loser.fetishStrength = 20; t.push(

## `src/events/RETS/slaveOnSlaveDick.js` （8 条，1148 字符）

- `:118` [模板碎片, 7 词, 89 字符] ); if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) { t.push(
- `:120` [散文, 7 词, 87 字符] ); eventSlave.devotion += 1; } t.push(VCheck.Anal(eventSlave, 1)); t.push(
- `:155` [模板碎片, 12 词, 159 字符] ); if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1 && subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) { t.push(
- `:157` [模板碎片, 12 词, 153 字符] ); eventSlave.devotion += 2; subSlave.devotion += 2; } else if (subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) { t.push(
- `:161` [模板碎片, 10 词, 127 字符] ); subSlave.devotion += 2; } else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) { t.push(
- `:164` [模板碎片, 9 词, 100 字符] ); eventSlave.devotion += 2; } else if (canSee(eventSlave) || canSee(subSlave)) { t.push(
- `:171` [模板碎片, 33 词, 362 字符] ); repX(500, "event", eventSlave); seX(eventSlave, "penetrative", subSlave, "vaginal"); tryKnockMeUp(subSlave, 10, 0, eventSlave); return t; } /** * * @param {FC.SlaveState} slave * @param {string} type * @param {string}
- `:186` [模板碎片, 7 词, 71 字符] ; } else if (type === "vaginal" && slave.vagina === 0) { return 

## `src/events/eventUtils.js` （7 条，4624 字符）

- `:378` [模板碎片, 7 词, 72 字符] ); if (slave.vagina > -1 || slave.mpreg === 1) { el.append(
- `:391` [散文, 6 词, 65 字符] ); switch (slave.fetish) { case "submissive": text = 
- `:406` [模板碎片, 207 词, 1926 字符] ; } App.UI.DOM.appendNewElement("span", el, text, "lightsalmon"); slave.fetishKnown = 1; } } return el; }; App.Events.effectiveWeek = function() { return V.week - V.nationHate; }; /** Returns whether a particular event c
- `:457` [模板碎片, 15 词, 139 字符] ; } else if (result < 75) { // small profit const profit = Math.trunc(basePrice * 0.1 * tradeRatio); cashX(profit, "event"); return 
- `:461` [模板碎片, 13 词, 129 字符] ; } else { // windfall profit const windfall = Math.trunc(basePrice * 0.5 * tradeRatio); cashX(windfall, "event"); return 
- `:465` [模板碎片, 265 词, 1864 字符] ; } }; /** Queue an event for scheduled execution on a later week. Queued events are executed automatically at the end of Nonrandom Event on the chosen week. * @param {number} weeks - the number of weeks to wait before e
- `:500` [模板碎片, 53 词, 429 字符] ); } App.Utils.PassageSwitchHandler.set(() => { V.event = null; }); // actually run the event try { event.execute(node); } catch (ex) { // add the event name to any exceptions thrown from events, without altering the sta

## `src/events/intro/acquisition.js` （3 条，3111 字符）

- `:175` [模板碎片, 153 词, 1582 字符] s easier to code it that way. (However, the keys and values for incestuous families remain are not reversed, because we need to be able to index by the second sibling in this case.) */ const secondFamilyMembers = {}; for
- `:217` [模板碎片, 58 词, 492 字符] s a small chance that lolification could reduce a positive age gap to 0. */ if (secondMemberTemplate.actualAge === heroSlaveTemplate.actualAge && secondMemberTemplate.birthWeek === heroSlaveTemplate.birthWeek) { secondMe
- `:227` [模板碎片, 100 词, 1037 字符] t been added right now because there are no slaves to test it on. */ const ageGap = secondMember.actualAge - slave.actualAge; if (ageGap === 1) { const minBirthWeek = slave.birthWeek - 10; if (secondMember.birthWeek < mi

## `src/events/nonRandom/daughters/pCoupAttempt.js` （6 条，958 字符）

- `:197` [模板碎片, 8 词, 91 字符] ); if (traitorActor !== 0 && !["agent", "trapper"].includes(traitor.type)) { r.push(
- `:250` [模板碎片, 10 词, 98 字符] ); traitorActor.assignment = Job.REST; } else if (traitor.type === "hostage") { r.push(
- `:264` [散文, 18 词, 170 字符] ); traitor.actor = 0; traitor.stats = {}; traitor.type = 0; } App.Events.addParagraph(node, r); const choices = []; choices.push(new App.Events.Result(
- `:275` [模板碎片, 21 词, 200 字符] , enslaveAll)); App.Events.addResponses(node, choices); function sell() { for (const slave of newSlaves) { const cost = slaveCost(slave); cashX(cost, "slaveTransfer"); } return 
- `:284` [模板碎片, 22 词, 212 字符] ; } function property() { const frag = new DocumentFragment(); let r = []; for (const slave of newSlaves) { const cost = slaveCost(slave); repX(Math.trunc(cost / 10), "war"); } r.push(
- `:294` [模板碎片, 20 词, 187 字符] ); App.Events.addParagraph(frag, r); return frag; } function enslaveAll() { for (const slave of newSlaves) { newSlave(slave); /* skip New Slave Intro */ } return 

## `src/events/nonRandom/daughters/pCoupLoss.js` （1 条，188 字符）

- `:72` [模板碎片, 25 词, 188 字符] "${properTitle()}," ${V.assistant.name} says, "the Daughters of Liberty are attempting a coup. They appear to have smuggled a significant quantity of arms and explosives into the arcology.

## `src/events/nonRandom/pRaped.js` （1 条，56 字符）

- `:652` [散文, 9 词, 56 字符] }. The public <span class="green">enjoys the fun.</span>

## `src/events/nonRandom/rival/pHostageAcquisition.js` （24 条，2522 字符）

- `:458` [散文, 7 词, 87 字符] )); } else if (V.rival.duration <= 20) { hostageActor.trust = 60; r.push(
- `:478` [散文, 7 词, 88 字符] ); } break; case "Paternalism": if (V.rival.duration <= 5) { r.push(
- `:737` [散文, 6 词, 69 字符] ); if (V.PC.visualAge < 35) { r.push(Spoken(hostageActor, 
- `:743` [散文, 7 词, 86 字符] ); } else if (V.rival.duration <= 20) { hostageActor.trust = 40; r.push(
- `:746` [散文, 6 词, 69 字符] ); if (V.PC.visualAge < 35) { r.push(Spoken(hostageActor, 
- `:748` [散文, 7 词, 77 字符] ); } else if (V.PC.visualAge >= 50) { r.push(Spoken(hostageActor, 
- `:864` [模板碎片, 7 词, 95 字符] ); if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) { r.push(
- `:883` [散文, 15 词, 192 字符] ); } break; case "Cummunism": setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10); if (V.rival.duration <= 5) { r.push(
- `:911` [散文, 7 词, 86 字符] ); } else if (V.rival.duration <= 20) { hostageActor.trust = 40; r.push(
- `:922` [模板碎片, 9 词, 50 字符] t think the same anymore. Odds are high that ${he}
- `:935` [散文, 13 词, 160 字符] ); setHealth(hostageActor, 0, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0); } else if (V.rival.duration <= 10) { r.push(
- `:946` [散文, 13 词, 162 字符] ); setHealth(hostageActor, -10, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0); } else if (V.rival.duration <= 15) { r.push(
- `:951` [散文, 13 词, 162 字符] ); setHealth(hostageActor, -30, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0); } else if (V.rival.duration <= 20) { r.push(
- `:956` [散文, 12 词, 164 字符] ); setHealth(hostageActor, -50, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 0); } else { hostageActor.trust = 80; r.push(
- `:963` [模板碎片, 10 词, 58 字符] t think the same anymore， either. Odds are high that ${he}
- `:978` [模板碎片, 7 词, 95 字符] ); if (closer && hostageActor.actualAge <= 16 && hostageActor.boobs > 800) { r.push(
- `:1048` [模板碎片, 16 词, 97 字符] My apologies, I did warn you ${he} was a handful. Please be careful when you unbind ${him}, ${he}
- `:1241` [散文, 7 词, 73 字符] ); /* player height check here */ r.push(Spoken(hostageActor, 
- `:1245` [散文, 7 词, 86 字符] ); } else if (V.rival.duration <= 20) { hostageActor.trust = 40; r.push(
- `:1248` [散文, 7 词, 73 字符] ); /* player height check here */ r.push(Spoken(hostageActor, 
- `:1258` [散文, 14 词, 182 字符] ); } break; default: setHealth(hostageActor, 40, hostageActor.health.shortDamage, hostageActor.health.longDamage, 0, 10); if (V.rival.duration <= 5) { r.push(
- `:1304` [模板碎片, 15 词, 163 字符] ); } } if (V.rival.duration <= 10 || (V.rival.FS.name === "Ethnic Supremacy" || V.rival.FS.name === "Paternalism") && V.rival.duration <= 20) { r.push(
- `:1317` [模板碎片, 8 词, 73 字符] ); } else if (V.rival.FS.name === "Slave Professionalism") { r.push(
- `:1319` [模板碎片, 8 词, 75 字符] ); } else if (V.rival.FS.name === "Intellectual Dependency") { r.push(

## `src/events/nonRandom/rival/pRivalryDispatch.js` （1 条，210 字符）

- `:12` [散文, 21 词, 210 字符] s all for this week node.append(App.Events.pRivalryHostage()); } else if ((V.rival.prosperity - V.rival.power + 10) / V.arcologies[0].prosperity < 0.5) { V.eventResults.rivalActionWeek = V.week; // that

## `src/events/nonRandom/rival/pRivalryHostage.js` （1 条，118 字符）

- `:425` [模板碎片, 12 词, 118 字符] t that right, ${SlaveFullName(hostageActor)}?" The slave nods uncertainly.`); break; default: r.push(`${he}

## `src/events/nonRandom/stripClubAftermath.js` （5 条，502 字符）

- `:121` [散文, 21 词, 93 字符] t easy, you know. But we get by. Those rooms you set up for us are nice and cheap, even if we
- `:127` [模板碎片, 18 词, 179 字符] ); } App.Events.addParagraph(node, r); const responses = []; if (V.eventResults.strip !== 3) { if (V.cash >= contractCost) { responses.push(new App.Events.Result(
- `:135` [模板碎片, 10 词, 78 字符] , enslave)); } else { responses.push(new App.Events.Result(null, null, 
- `:137` [散文, 9 词, 86 字符] )); } if ((cost - contractCost) > 0) { responses.push(new App.Events.Result(
- `:140` [散文, 8 词, 66 字符] , sell)); } } else { responses.push(new App.Events.Result(

## `src/events/randomEvent.js` （1 条，990 字符）

- `:572` [模板碎片, 104 词, 990 字符] t achieve its goal, do something else eligibleSlaves.forEach(s => { // try to play a rare event events = events.concat(App.Events.getValidEvents(validEvents.filter(e => (V.eventControl.events.find(fe => fe.name === e.eve

## `src/events/reRecruit/schoolTrap.js` （5 条，893 字符）

- `:36` [散文, 7 词, 75 字符] `)); App.Events.addParagraph(node, r); r = []; r.push(Spoken(slave, `
- `:63` [散文, 9 词, 132 字符] , { minAge: Math.max(V.minimumSlaveAge, 10), maxAge: 16, disableDisability: 1, ageOverridesPedoMode: 1 }); slave.origin = 
- `:67` [模板碎片, 22 词, 273 字符] ; slave.devotion = random(25, 45); slave.trust = random(25, 45); setHealth(slave, jsRandom(50, 60), undefined, undefined, 0, 0); slave.weight = 0; slave.face = 15; slave.boobs = random(5, 6) * 100; slave.boobsImplant = 4
- `:75` [散文, 7 词, 85 字符] ; slave.butt = random(2, 3); slave.buttImplant = 1; slave.buttImplantType = 
- `:78` [散文, 34 词, 328 字符] ; slave.dick = 1; if (slave.foreskin > 0) { slave.foreskin = slave.dick; } if (slave.balls > 0) { slave.scrotum = slave.balls; } slave.balls = 1; slave.anus = 0; slave.clit = 0; slave.skill.oral = 0; slave.skill.anal = 0

## `src/events/recETS/newSlaveIncestSex.js` （1 条，82 字符）

- `:42` [散文, 9 词, 82 字符] s blank const other = relativeTerm(relative, relative2); // relative2 is relative

## `src/events/recETS/recetsPoshMotherDaughter.js` （1 条，180 字符）

- `:58` [散文, 17 词, 180 字符] s had them enhanced daughter.boobs += 200; daughter.boobsImplant = 200; daughter.boobsImplantType = "normal"; } else { // otherwise, clear implants inherited from mother

## `src/events/recFS/recfsEgyptianRevivalist.js` （2 条，275 字符）

- `:68` [散文, 12 词, 115 字符]  ]); const totalValue = slaveCost(slave) + slaveCost(secondSlave); App.UI.DOM.appendNewElement("div", node, 
- `:72` [散文, 19 词, 160 字符] , "note"); node.append(App.UI.MultipleInspect(newSlaves, true)); const choices = []; if (V.cash >= contractCost) { choices.push(new App.Events.Result(

## `src/events/scheduled/seFCNNstation.js` （2 条，629 字符）

- `:23` [散文, 68 词, 381 字符] } and the price certainly seems outrageous, accepting the offer would likely be a boost to your public reputation, as well as the local economy. The network is clearly at the end of their rope; the fact they would even a
- `:44` [散文, 37 词, 248 字符] You decline the FCNN president's offer. There's very little change in his expression; he was probably expecting this response. He accepts your decision, thanks you for your time, and unenthusiastically claims the network

## `src/events/scheduled/sePCBirthday.desc.js` （16 条，3224 字符）

- `:169` [散文, 16 词, 127 字符] ; // once switch statements get involved, writing in SC no longer sounds fun switch (V.assistant.appearance) { case 
- `:191` [模板碎片, 5 词, 66 字符] ; break; } const genital1 = V.assistant.appearance === 
- `:230` [散文, 12 词, 132 字符] \\n\\t\\t\\t\\t</p>`; const frag = fragment(html); App.Events.addResponses( frag, [ new App.Events.Result(
- `:260` [模板碎片, 29 词, 311 字符] , () => this.renderStrangerScene(data)) ] ); return frag; } }, /** * Context: PC decides to have the assistant plan a party. * @param {App.Events.pcBirthday.EventData} data */ renderChoice_Party_Assistant: function(data)
- `:407` [模板碎片, 32 词, 277 字符] ; /* END */ return html; }, /** * Context: variant of the planner scene; PC has a vagina, planner has a vagina. * @param {App.Events.pcBirthday.EventData} data */ renderPlannerScene_Boneless: function(data) { const pn = 
- `:509` [模板碎片, 38 词, 290 字符] ; /* END */ return html; }, /** * Context: a one-on-one branch in which the PC has a woo-woo and the slave has a pee-pee. * @param {App.Events.pcBirthday.EventData} data */ renderPlannerScene_PCGetsBoned: function(data) 
- `:544` [散文, 9 词, 89 字符]  + this.renderPartyScene_Arrival(data) + afterParty; }), new App.Events.Result(
- `:562` [散文, 6 词, 61 字符] ; switch (data.attire) { case "formal": html += 
- `:586` [模板碎片, 45 词, 400 字符] ; if (V.PC.dick) { html += this.renderPartyScene_PCBones(data); } else { html += this.renderPartyScene_PCGetsBoned(data); } App.Events.pcBirthday.partyAward(data); return html; }, /** * Context: variant of the party scen
- `:630` [散文, 22 词, 142 字符] s pussy. They clasp their bodies together and, with a tender kiss, they are now joined at\n\t\t\t\tthe waist. You feel the hermaphroditic twin
- `:649` [模板碎片, 29 词, 234 字符] ; return html; }, /** * Context: variant of the party scene in which the PC has a vagina and no penis. * @param {App.Events.pcBirthday.EventData} data */ renderPartyScene_PCGetsBoned: function(data) { let html = 
- `:658` [散文, 24 词, 139 字符] s body, who has soon anchored her hands to the arms of your recliner. This motion, never broken, is so\n\t\t\t\tswift and dramatic that you
- `:658` [散文, 60 词, 391 字符] s two redhead twins who had been warming each other up to prepare themselves for you. In stark and provocative contrast to the athlete before\n\\t\\t\\t\\tthem, these girls slide upon you with full, soft bodies. They kis
- `:658` [散文, 13 词, 83 字符] s meaty cock is\n\\t\\t\\t\\tpoised at the lips of your pussy. Moreover, her sister
- `:726` [模板碎片, 27 词, 246 字符] ; /* END */ return html; }, /** * Context: variant of the stranger scene; PC has vagina, stranger has penis. * @param {App.Events.pcBirthday.EventData} data */ renderStrangerScene_PCGetsBoned: function(data) { let html =
- `:749` [模板碎片, 25 词, 236 字符] ; /* END */ return html; }, /** * Renders a small blurb used in the party scene. * @param {App.Events.pcBirthday.EventData} data */ renderPartyScene_NoiseBlurb(data) { if (data.attire === "casual") { return 

## `src/events/scheduled/sePCBirthday.js` （1 条，1951 字符）

- `:140` [模板碎片, 216 词, 1951 字符] ) { return false; } if (choice.slave && choice.slave.devotion < App.Events.pcBirthday.devotionThreshold) { return false; } if (!canSee(choice.slave) || !canHold(choice.slave) || !canTalk(choice.slave)) { return false; } 

## `src/events/scheduled/sePlayerBirth.js` （23 条，2309 字符）

- `:198` [模板碎片, 9 词, 109 字符] ); } } else if (V.BodyguardID !== 0) { const {he, his} = getPronouns(S.Bodyguard); r.push(
- `:233` [散文, 10 词, 172 字符] ); } } else { if (S.Concubine) { if (!canWalk(S.Concubine)) { concubinePresent = 2; } else { concubinePresent = 1; } } r.push(
- `:243` [散文, 8 词, 79 字符] ); if (S.Nurse) { const {he, him} = getPronouns(S.Nurse); r.push(
- `:254` [模板碎片, 11 词, 118 字符] ); } } else if (V.BodyguardID !== 0) { const {He, he, his, him} = getPronouns(S.Bodyguard); r.push(
- `:266` [模板碎片, 10 词, 111 字符] ); } } else if (V.HeadGirlID !== 0) { const {He, he, him} = getPronouns(S.HeadGirl); r.push(
- `:293` [散文, 14 词, 150 字符] ); } } if (badBirth > random(1, 100)) { /* shits going wrong */ if (S.Nurse) { const {he, his} = getPronouns(S.Nurse); r.push(
- `:352` [模板碎片, 11 词, 123 字符] ); wounded = 1; } else if (V.HeadGirlID !== 0) { const {he, his, him} = getPronouns(S.HeadGirl); r.push(
- `:368` [散文, 5 词, 64 字符] ); } else if (tooBigBelly(S.Concubine)) { r.push(
- `:374` [散文, 5 词, 64 字符] ); } else if (tooBigBalls(S.Concubine)) { r.push(
- `:406` [模板碎片, 5 词, 74 字符] ); wounded = 1; } else if (concubinePresent === 1) { r.push(
- `:431` [散文, 7 词, 106 字符] ); } } if (!canWalk(S.Concubine)) { if (tooBigBreasts(S.Concubine)) { r.push(
- `:436` [散文, 5 词, 62 字符] ); } else if (tooBigBelly(S.Concubine)) { r.push(
- `:442` [散文, 5 词, 62 字符] ); } else if (tooBigBalls(S.Concubine)) { r.push(
- `:444` [散文, 5 词, 62 字符] ); } else if (tooFatSlave(S.Concubine)) { r.push(
- `:464` [模板碎片, 6 词, 85 字符] ); if (V.PC.pregType === 1) { if (concubinePresent === 1) { r.push(
- `:517` [模板碎片, 8 词, 105 字符] ); } } else if (V.BodyguardID !== 0) { const {his} = getPronouns(S.Bodyguard); r.push(
- `:521` [模板碎片, 6 词, 85 字符] ); if (V.PC.pregType === 1) { if (concubinePresent === 1) { r.push(
- `:577` [模板碎片, 6 词, 85 字符] ); if (V.PC.pregType === 1) { if (concubinePresent === 1) { r.push(
- `:641` [模板碎片, 7 词, 88 字符] ); if (canPenetrate(S.Concubine) && canImpreg(V.PC, S.Concubine)) { r.push(
- `:871` [模板碎片, 8 词, 110 字符] ); } if (identicalChildGen === 1) { // TODO: fixme: completely unique variable. -_- r.push(
- `:958` [模板碎片, 15 词, 161 字符] ); if (babiesReduced.length > 2) { for (let spb = 0; spb < babiesReduced.length; spb++) { if (spb < babiesReduced.length - 1) { r.push(
- `:964` [模板碎片, 8 词, 123 字符] s`); } } } else if (babiesReduced.length > 1) { r.push(`${babiesReduced[0]} and ${babiesReduced[1]}
- `:968` [模板碎片, 8 词, 111 字符] ); } else { if (babiesReduced[0] !== "your own" && babiesReduced[0] !== "designer") { r.push(

## `src/events/scheduled/seRaiding.js` （1 条，66 字符）

- `:317` [模板碎片, 12 词, 66 字符] } belly is likely to preclude ${him} from escaping on foot at all.

## `src/events/scheduled/seRecruiterSuccess.js` （2 条，265 字符）

- `:190` [散文, 23 词, 200 字符] ); } App.Events.addParagraph(node, r); node.append(App.Desc.longSlave(slave, {market: "generic"})); const choices = []; if (V.cash >= contractCost) { choices.push(new App.Events.Result(
- `:199` [模板碎片, 9 词, 65 字符] )); } else { choices.push(new App.Events.Result(null, null, 

## `src/events/scheduled/seWedding.js` （72 条，10462 字符）

- `:920` [散文, 6 词, 40 字符] } in such an ostentatious fashion</span>
- `:1381` [散文, 7 词, 71 字符] ); } else if (slave.devotion + slave.trust >= 175) { r.push(
- `:1437` [模板碎片, 48 词, 546 字符] ); } } } App.Events.addNode(node, r, "div"); r = []; if (V.PC.slaveSurname && (brides.every(b => b.slaveSurname !== V.PC.slaveSurname))) { r.push(giveName()); } App.Events.addParagraph(node, r); r = []; for (const slave 
- `:1458` [模板碎片, 19 词, 197 字符] ); brides.forEach(b => b.anus += 1); } else { for (const slave of brides) { if (slave.anus < 3) { const {his} = getPronouns(slave); slave.anus += 1; r.push(
- `:1465` [模板碎片, 81 词, 963 字符] ); } } } } if (brides.some(b => b.relationship !== 0)) { /** @type {number[][]} */ const relationInWedding = []; for (const slave of brides) { if (V.marrying.includes(slave.relationshipTarget) && !relationInWedding.some(
- `:1491` [散文, 9 词, 123 字符] ); slave.devotion += 10; relSlave.devotion += 10; } else if (slave.devotion < -20) { r.push(
- `:1495` [散文, 9 词, 124 字符] ); slave.devotion += 15; relSlave.devotion += 15; } else if (slave.devotion >= -20) { r.push(
- `:1499` [模板碎片, 42 词, 464 字符] ); slave.devotion += 5; relSlave.devotion += 5; } } else { const reactions = []; for (let i = 0; i < pairID.length; i++) { // Run this twice, once for each slave in the relationship. const slave = getSlave(pairID[i]); co
- `:1510` [散文, 8 词, 101 字符] ); slave.devotion += 10; } else if (slave.devotion < -20) { reactions.push(
- `:1513` [散文, 6 词, 71 字符] ); } else if (slave.devotion >= -20) { reactions.push(
- `:1519` [模板碎片, 34 词, 403 字符] ); } } } else { for (const slave of brides) { const { he, his } = getPronouns(slave); const relSlave = getSlave(slave.relationshipTarget); if (slave.relationship !== 0) { if (slave.devotion + slave.trust >= 175) { if (sl
- `:1538` [模板碎片, 28 词, 425 字符] ); if (slave.relationship === 4) { relSlave.devotion -= 5; relSlave.trust -= 5; } else if (slave.relationship === 3) { relSlave.devotion -= 3; relSlave.trust -= 3; } else { relSlave.devotion -= 1; relSlave.trust -= 1; } 
- `:1558` [模板碎片, 13 词, 196 字符] ); relSlave.devotion -= 60; relSlave.trust -= 40; slave.devotion -= 40; slave.trust -= 40; } else if (slave.relationship === 3) { r.push(
- `:1564` [散文, 10 词, 166 字符] ); relSlave.devotion -= 30; relSlave.trust -= 30; slave.devotion -= 50; slave.trust -= 30; } else { r.push(
- `:1679` [模板碎片, 9 词, 133 字符] ); } } else if (slave.devotion < -20 && slave.trust > 20) { if (V.weddingPlanned === 3) { r.push(
- `:1685` [模板碎片, 7 词, 113 字符] ); } } else if (slave.devotion < -20) { if (V.weddingPlanned === 3) { r.push(
- `:1710` [散文, 7 词, 87 字符] ); } else if (trinketSlave.devotion + trinketSlave.trust >= 175) { addTrinket(
- `:1712` [模板碎片, 7 词, 92 字符] ); } else if (trinketSlave.devotion < -20 && trinketSlave.trust > 20) { addTrinket(
- `:1714` [散文, 5 词, 65 字符] ); } else if (trinketSlave.devotion < -20) { addTrinket(
- `:1718` [模板碎片, 9 词, 118 字符] ); } } else if (V.weddingPlanned === 2) { if (trinketSlave.fetish === Fetish.MINDBROKEN) { addTrinket(
- `:1722` [散文, 7 词, 87 字符] ); } else if (trinketSlave.devotion + trinketSlave.trust >= 175) { addTrinket(
- `:1724` [模板碎片, 7 词, 92 字符] ); } else if (trinketSlave.devotion < -20 && trinketSlave.trust > 20) { addTrinket(
- `:1726` [散文, 5 词, 65 字符] ); } else if (trinketSlave.devotion < -20) { addTrinket(
- `:1730` [模板碎片, 9 词, 118 字符] ); } } else if (V.weddingPlanned === 1) { if (trinketSlave.fetish === Fetish.MINDBROKEN) { addTrinket(
- `:1734` [散文, 7 词, 87 字符] ); } else if (trinketSlave.devotion + trinketSlave.trust >= 175) { addTrinket(
- `:1736` [模板碎片, 7 词, 92 字符] ); } else if (trinketSlave.devotion < -20 && trinketSlave.trust > 20) { addTrinket(
- `:1738` [散文, 5 词, 65 字符] ); } else if (trinketSlave.devotion < -20) { addTrinket(
- `:1742` [模板碎片, 9 词, 127 字符] ); } } } function ringCeremony() { const r = []; if (!solo && brides.every(b => hasAnyArms(b))) { r.push(
- `:1750` [模板碎片, 6 词, 81 字符] ); if (brides.every((b) => b.devotion < -20 && b.trust <= 20)) { r.push(
- `:1754` [散文, 17 词, 155 字符] ); } else { const ring = []; for (const slave of brides) { const {he} = getPronouns(slave); if (!hasAnyArms(slave)) { ring.push(
- `:1790` [模板碎片, 13 词, 188 字符] , "error"); } } if (marryingSlave.devotion + marryingSlave.trust >= 175) { if (marryingSlave.relationship !== 0) { if (marryingSlave.relationship === -1) { r.push(
- `:1796` [模板碎片, 5 词, 68 字符] ); } else if (marryingSlave.relationship === 4) { r.push(
- `:1798` [模板碎片, 5 词, 68 字符] ); } else if (marryingSlave.relationship === 3) { r.push(
- `:1800` [模板碎片, 6 词, 87 字符] ); } else if (marryingSlave.relationship > 0 && relationshipSlave) { r.push(
- `:1807` [模板碎片, 10 词, 140 字符] ); } } else if (marryingSlave.devotion < -20 && marryingSlave.trust > 20) { if (marryingSlave.relationship === -1) { r.push(
- `:1818` [模板碎片, 6 词, 85 字符] ); if (marryingSlave.vagina === 0 && marryingSlave.anus === 0) { r.push(
- `:1837` [模板碎片, 18 词, 298 字符] ); } if (marryingSlave.vagina < 4) { marryingSlave.vagina = 4; } if (canGetPregnant(marryingSlave) && (random(1, 100) > 70) && marryingSlave.eggType === "human") { knockMeUp(marryingSlave, 100, 0, 0); if (marryingSlave.p
- `:1853` [模板碎片, 15 词, 249 字符] ); } marryingSlave.anus = 4; if (canGetPregnant(marryingSlave) && (random(1, 100) > 70) && marryingSlave.eggType === "human") { knockMeUp(marryingSlave, 100, 1, 0); if (marryingSlave.pregKnown === 1) { r.push(
- `:1859` [散文, 8 词, 122 字符] ); } } } else { seX(marryingSlave, "oral", "public", "penetrative", random(30, 60)); r.push(
- `:1864` [模板碎片, 5 词, 73 字符] ); } } else if (marryingSlave.relationship === 4) { r.push(
- `:1869` [散文, 5 词, 72 字符] ); } else if (!isSlaveAvailable(relationshipSlave)) { r.push(
- `:1877` [模板碎片, 11 词, 191 字符] ); marryingSlave.vagina = 1; marryingSlave.anus = 1; } if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 2, relationshipSlave)) { r.push(
- `:1888` [模板碎片, 9 词, 160 字符] ); marryingSlave.vagina = 1; } if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 0, relationshipSlave)) { r.push(
- `:1898` [模板碎片, 9 词, 158 字符] ); marryingSlave.anus = 1; } if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 1, relationshipSlave)) { r.push(
- `:1902` [散文, 8 词, 122 字符] ); } } else { seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(15, 20)); r.push(
- `:1906` [模板碎片, 5 词, 73 字符] ); } } else if (marryingSlave.relationship === 3) { r.push(
- `:1911` [散文, 5 词, 72 字符] ); } else if (!isSlaveAvailable(relationshipSlave)) { r.push(
- `:1919` [模板碎片, 11 词, 191 字符] ); marryingSlave.vagina = 1; marryingSlave.anus = 1; } if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 2, relationshipSlave)) { r.push(
- `:1930` [模板碎片, 9 词, 160 字符] ); marryingSlave.vagina = 1; } if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 0, relationshipSlave)) { r.push(
- `:1940` [模板碎片, 9 词, 159 字符] ); marryingSlave.anus = 1; } if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 70, 1, relationshipSlave)) { r.push(
- `:1944` [散文, 8 词, 122 字符] ); } } else { seX(marryingSlave, "oral", relationshipSlave, "penetrative", random(15, 20)); r.push(
- `:1948` [模板碎片, 6 词, 92 字符] ); } } else if (marryingSlave.relationship > 0 && relationshipSlave) { r.push(
- `:1953` [模板碎片, 8 词, 112 字符] ); } } else if (marryingSlave.devotion < -20) { if (marryingSlave.relationship === -1) { r.push(
- `:1957` [模板碎片, 5 词, 66 字符] ); } else if (marryingSlave.relationship === 4) { r.push(
- `:1959` [模板碎片, 5 词, 66 字符] ); } else if (marryingSlave.relationship === 3) { r.push(
- `:1961` [模板碎片, 6 词, 85 字符] ); } else if (marryingSlave.relationship > 0 && relationshipSlave) { r.push(
- `:1965` [模板碎片, 5 词, 78 字符] ); } } else { if (marryingSlave.relationship === -1) { r.push(
- `:1969` [模板碎片, 5 词, 66 字符] ); } else if (marryingSlave.relationship === 4) { r.push(
- `:1971` [模板碎片, 11 词, 157 字符] ); if (canDoVaginal(marryingSlave) && marryingSlave.vagina !== 0) { seX(marryingSlave, "vaginal", relationshipSlave, "penetrative"); r.push(
- `:1974` [模板碎片, 7 词, 119 字符] ); if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 0, relationshipSlave)) { r.push(
- `:1976` [散文, 10 词, 136 字符] ); } } else if (canDoAnal(marryingSlave)) { seX(marryingSlave, "anal", relationshipSlave, "penetrative"); r.push(
- `:1980` [模板碎片, 7 词, 119 字符] ); if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 1, relationshipSlave)) { r.push(
- `:1982` [散文, 7 词, 106 字符] ); } } else { seX(marryingSlave, "oral", relationshipSlave, "penetrative"); r.push(
- `:1988` [散文, 5 词, 69 字符] ); } else if (canDoVaginal(relationshipSlave)) { r.push(
- `:1992` [模板碎片, 5 词, 81 字符] ); } } } else if (marryingSlave.relationship === 3) { r.push(
- `:1996` [模板碎片, 11 词, 157 字符] ); if (canDoVaginal(marryingSlave) && marryingSlave.vagina !== 0) { seX(marryingSlave, "vaginal", relationshipSlave, "penetrative"); r.push(
- `:1999` [模板碎片, 7 词, 119 字符] ); if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 0, relationshipSlave)) { r.push(
- `:2001` [散文, 10 词, 136 字符] ); } } else if (canDoAnal(marryingSlave)) { seX(marryingSlave, "anal", relationshipSlave, "penetrative"); r.push(
- `:2005` [模板碎片, 7 词, 119 字符] ); if (canPenetrate(relationshipSlave) && tryKnockMeUp(marryingSlave, 90, 1, relationshipSlave)) { r.push(
- `:2007` [散文, 7 词, 106 字符] ); } } else { seX(marryingSlave, "oral", relationshipSlave, "penetrative"); r.push(
- `:2013` [散文, 5 词, 69 字符] ); } else if (canDoVaginal(relationshipSlave)) { r.push(
- `:2017` [散文, 5 词, 79 字符] ); } } } else if (marryingSlave.relationship > 0) { r.push(

## `src/events/schools/resFailure.js` （1 条，117 字符）

- `:274` [散文, 17 词, 117 字符] $He was the leader of your arcology's Futanari Sisters until you engineered $his community's failure and enslavement.

## `src/facilities/dairy/dairy.js` （5 条，1712 字符）

- `:79` [散文, 42 词, 260 字符] } of shaft into each slave's rectum and pull it out again. When a slave's balls are ready to give cum, however, the pace quickens, and the agonized slave wriggles in involuntary desperation to escape until they finally s
- `:863` [模板碎片, 51 词, 524 字符] ); } /** * Effects for Anal Stimulator Options * @param {number} prevSetting */ _stimulatorEffects(prevSetting) { const text = []; let cowCount = this.facility.hostedSlaves(); let mpregCount = 0; // Ignores chastity as i
- `:881` [散文, 9 词, 102 字符] ); removeJob(slave, Job.DAIRY); cowCount--; continue; } else { text.push(
- `:925` [模板碎片, 54 词, 572 字符] ); } /** * Effects for Restraint Options * @param {number} prevSetting */ _restraintEffects(prevSetting) { const text = []; let cowCount = this.facility.hostedSlaves(); const {He: HeU, he: heU, him: himU, his: hisU, hims
- `:941` [模板碎片, 22 词, 254 字符] ); removeJob(slave, Job.DAIRY); cowCount--; } else if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) { const {He, he, him} = getPronouns(slave); 

## `src/facilities/dairy/industrialDairyAssignmentScene.js` （1 条，71 字符）

- `:788` [模板碎片, 5 词, 71 字符] ); } if (V.dairyStimulatorsSetting > 1 && slave.anus < 4) { r.push(

## `src/facilities/dressingRoom/dressingRoom.js` （14 条，2156 字符）

- `:234` [模板碎片, 6 词, 94 字符] ; if (customClothesPrompts[clothingName] && customClothesPrompts[clothingName][type] !== 
- `:274` [模板碎片, 47 词, 411 字符] ).children().show().not((i, elem) => { return ifClothesMatch(elem); }).hide(); /** * will match for: * clothing name, presence in prompts * FS Conformance, purchase status * Returns true if the element matches the search
- `:288` [散文, 8 词, 77 字符] : match = !!elem.id.toLowerCase().match(query); break; case 
- `:291` [模板碎片, 17 词, 181 字符] : match = !!customClothesPrompts[elem.id]?.positive.toLowerCase().match(query) || !!customClothesPrompts[elem.id]?.positive.toLowerCase().match(query); break; case 
- `:294` [模板碎片, 17 词, 181 字符] : match = !!customClothesPrompts[elem.id]?.negative.toLowerCase().match(query) || !!customClothesPrompts[elem.id]?.negative.toLowerCase().match(query); break; case 
- `:325` [模板碎片, 24 词, 176 字符] : match = (!!V.arcologies[0][App.Data.clothes.get(elem.id)?.fs?.unlocks] || !!App.Data.clothes.get(elem.id).requirements || !App.Data.clothes.get(elem.id).hasOwnProperty(
- `:326` [模板碎片, 7 词, 67 字符] )) && !!elem.id.toLowerCase().match(query); break; case 
- `:328` [模板碎片, 16 词, 125 字符] : match = (!V.cheatMode && !App.Data.clothes.get(elem.id).requirements && App.Data.clothes.get(elem.id).hasOwnProperty(
- `:329` [模板碎片, 7 词, 67 字符] )) && !!elem.id.toLowerCase().match(query); break; case 
- `:346` [模板碎片, 12 词, 187 字符] ]; let linkStrip; if (!searchMode) { searchMode = searchModes[1]; } if (V.imageChoice === 6 || (V.seeCustomImagesOnly && V.aiCustomImagePrompts)) { searchModes.push(
- `:354` [散文, 6 词, 89 字符] ); } if (FutureSocieties.activeCount(V.arcologies[0]) > 0) { searchModes.push(
- `:382` [散文, 12 词, 158 字符] ).empty().append(createLinks()); updateSearch(); } )); }); linkStrip = App.UI.DOM.generateLinksStrip(links); linkStrip.id = 
- `:389` [模板碎片, 18 词, 192 字符] ; return linkStrip; } } } /** * @returns {HTMLDivElement} Contains a few extra features for ai image users */ function aiImageExtras() { const cont = document.createElement(
- `:457` [模板碎片, 15 词, 151 字符] ).each((i, elem) => { let cellModel = structuredClone(model); // @ts-ignore cellModel.clothes = elem.id; jQuery(elem).find(

## `src/facilities/farmyard/shows/saFarmyardShows.js` （24 条，2511 字符）

- `:185` [模板碎片, 8 词, 71 字符] , arcology)) { if (isYoung(slave)) { text.push(`${arcology.name}
- `:193` [模板碎片, 8 词, 71 字符] , arcology)) { if (isYoung(slave)) { text.push(`${arcology.name}
- `:229` [散文, 10 词, 124 字符] ); } } if (FutureSocieties.isActive('FSHedonisticDecadence', arcology)) { if (slave.weight > 10) { text.push(
- `:237` [散文, 10 词, 121 字符] ); } } if (FutureSocieties.isActive('FSPetiteAdmiration', arcology)) { if (heightPass(slave)) { text.push(
- `:245` [散文, 10 词, 128 字符] ); } } if (FutureSocieties.isActive('FSStatuesqueGlorification', arcology)) { if (heightPass(slave)) { text.push(
- `:253` [模板碎片, 13 词, 158 字符] ); } } return text.join(' '); } function virginity() { if (V.seeBestiality) { if (slave.devotion > 50 && canBeDeflowered(slave)) { return 
- `:263` [模板碎片, 15 词, 141 字符] ; } } } function careers() { const text = []; if (App.Data.Careers.General.entertainment.includes(slave.career)) { text.push(
- `:276` [模板碎片, 12 词, 123 字符] ); } return text.join(' '); } function prestige() { const text = []; if (slave.prestige === 1) { text.push(
- `:294` [模板碎片, 7 词, 58 字符] ); } else if (slave.porn.prestige === 2) { text.push(
- `:296` [模板碎片, 7 词, 58 字符] ); } else if (slave.porn.prestige === 3) { text.push(
- `:298` [模板碎片, 10 词, 105 字符] ); } return text.join(' '); } function health() { if (slave.health.condition > 50) { return 
- `:306` [模板碎片, 6 词, 57 字符] ; } else if (slave.health.condition < -20) { return 
- `:308` [模板碎片, 13 词, 114 字符] ; } } // TODO: add checks for family and relationships function face() { if (slave.face > 40) { return 
- `:321` [模板碎片, 15 词, 162 字符] ; } } // TODO: incorporate seeBestiality, breeding, and restraints function devotion() { if (slave.devotion > 50) { if (slave.trust > 50) { return 
- `:331` [模板碎片, 8 词, 82 字符] ; } } else if (slave.devotion < -50) { if (slave.trust > 50) { return 
- `:337` [模板碎片, 11 词, 145 字符] ; } } } function weight() { if (slave.weight > 30) { if (!FutureSocieties.isActive('FSHedonisticDecadence', arcology)) { return 
- `:348` [模板碎片, 6 词, 71 字符] ; } } function muscles() { if (slave.muscles < -30) { return 
- `:421` [模板碎片, 8 词, 108 字符] ; } } case "humiliation": if (V.seeBestiality) { if (slave.fetishKnown) { return 
- `:427` [模板碎片, 8 词, 117 字符] ; } } } } function behavioralFlaw() { switch (slave.behavioralFlaw) { case "arrogant": return 
- `:439` [模板碎片, 8 词, 104 字符] ; } } function behavioralQuirk() { switch (slave.behavioralQuirk) { case "sinful": return 
- `:446` [模板碎片, 8 词, 97 字符] ; } } function sexualFlaw() { switch (slave.sexualFlaw) { case "shamefast": return 
- `:453` [模板碎片, 8 词, 99 字符] ; } } function sexualQuirk() { switch (slave.sexualQuirk) { case "perverted": return 
- `:460` [模板碎片, 6 词, 86 字符] ; } } function openness() { if (V.policies.bestialityOpenness > 0) { return 
- `:466` [模板碎片, 8 词, 111 字符] ; } } function rival() { if (slave.rivalry > 0 && V.seeBestiality && V.farmyardShows !== 0) { return 

## `src/facilities/nursery/utils/nurseryUtils.js` （4 条，747 字符）

- `:241` [模板碎片, 26 词, 190 字符] After some careful consideration, ${mother.slaveName} picks a name ${he2} hopes you'll like; from now on ${his2} daughter will be known as "${child.slaveName}". <</replace>> <</link>>
- `:252` [模板碎片, 27 词, 205 字符] After some careful consideration, ${father.slaveName} picks a name ${he2} thinks you might find attractive; from now on ${his2} daughter will be known as "${child.slaveName}". <</replace>> <</link>>
- `:282` [模板碎片, 26 词, 190 字符] After some careful consideration, ${father.slaveName} picks a name ${he2} hopes you'll like; from now on ${his2} daughter will be known as "${child.slaveName}". <</replace>> <</link>>
- `:393` [模板碎片, 20 词, 162 字符] <div class="possible" @id="${slaveID}" @data-preg-count="${WL}" @data-reserved-spots="${reservedNursery}" @data-preg-week="${pregWeek}" @data-name="${slaveName}">

## `src/facilities/pit/pit.js` （12 条，1039 字符）

- `:19` [散文, 20 词, 178 字符] ]); const tabs = new App.UI.Tabs.TabBar("arena_main"); const trainingFrag = new DocumentFragment(); App.UI.DOM.appendNewElement("div", trainingFrag, arenaDescription(), [
- `:24` [散文, 7 词, 71 字符] ]); App.UI.DOM.appendNewElement("div", trainingFrag, arenaSlaves(), [
- `:29` [散文, 7 词, 67 字符] ]); App.UI.DOM.appendNewElement("div", fightsFrag, pitSlaves(), [
- `:34` [散文, 7 词, 69 字符] ]); App.UI.DOM.appendNewElement("div", endWeekFrag, arenaRules(), [
- `:35` [散文, 7 词, 75 字符] ]); App.UI.DOM.appendNewElement("div", endWeekFrag, arenaScheduledBG(), [
- `:36` [散文, 7 词, 78 字符] ]); App.UI.DOM.appendNewElement("div", endWeekFrag, arenaScheduledFight(), [
- `:147` [散文, 7 词, 85 字符] ); } else if (FutureSocieties.isActive('FSAntebellumRevivalist')) { text.push(
- `:188` [散文, 10 词, 78 字符] , }; const res = FS[V.pit.decoration]; if (!res) { throw new Error(
- `:204` [散文, 14 词, 103 字符] ); if (pit.hostedSlaves("trainee") > 0) { App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
- `:221` [散文, 14 词, 103 字符] ); if (pit.hostedSlaves("fighter") > 0) { App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
- `:248` [模板碎片, 7 词, 66 字符] ); } else if (V.pit.audience === "free") { option.addComment(
- `:250` [模板碎片, 7 词, 66 字符] ); } else if (V.pit.audience === "paid") { option.addComment(

## `src/facilities/statistics.js` （2 条，604 字符）

- `:100` [散文, 18 词, 138 字符] ; } if (flags.showSign) { if (flags.forceNeg) { // if the real value is negative, - sign will come from commaNum prefix += 
- `:108` [模板碎片, 43 词, 466 字符] ; } } let fixedPrecision = 0; if (flags.type === "cash") { fixedPrecision = 2; } else if (flags.type === "reputation" || flags.type === "cum" || flags.type === "fluid") { fixedPrecision = 1; } const wholeValue = Math.tru

## `src/facilities/surgery/surgeryPassageFaceAndHair.js` （1 条，94 字符）

- `:153` [模板碎片, 11 词, 94 字符] t change to what you are slave.faceShape !== "androgynous" && key === "masculine" // Can

## `src/futureSocieties/fsDecoration.js` （5 条，578 字符）

- `:100` [散文, 7 词, 91 字符] ); if (V.arcologies[0][FS] >= 30) { costs = 10000; el.append( makePurchase(
- `:104` [模板碎片, 8 词, 136 字符] , costs, "capEx", { handler: () => { V.arcologies[0][FSDecoration] = 60; } }), ); } else { el.append(
- `:115` [散文, 7 词, 91 字符] ); if (V.arcologies[0][FS] >= 50) { costs = 10000; el.append( makePurchase(
- `:119` [模板碎片, 8 词, 136 字符] , costs, "capEx", { handler: () => { V.arcologies[0][FSDecoration] = 80; } }), ); } else { el.append(
- `:130` [模板碎片, 10 词, 124 字符] ); if (V.arcologies[0][FS] >= 70) { if (FS === "FSRestart") { costs = 75000; el.append( makePurchase(

## `src/futureSocieties/futureSociety.js` （1 条，286 字符）

- `:158` [模板碎片, 33 词, 286 字符] t actively support it for now } } const conflictingFS = neighborFSes.find(nfs => conflictingFSes(fs, nfs)); if (conflictingFS) { if (arc[conflictingFS] > 60) { return -2; // will actively oppose the FS } else { return -1

## `src/gui/Encyclopedia/encyclopediaBeingInCharge.js` （9 条，709 字符）

- `:230` [模板碎片, 9 词, 88 字符] , function() { const f = new DocumentFragment(); let r; App.UI.DOM.appendNewElement(
- `:247` [模板碎片, 9 词, 99 字符] , function() { const f = new DocumentFragment(); let r; r = []; r.push(App.Encyclopedia.topic(
- `:253` [散文, 7 词, 76 字符] ); App.Events.addParagraph(f, r); r = []; r.push(App.Encyclopedia.topic(
- `:258` [散文, 7 词, 76 字符] ); App.Events.addParagraph(f, r); r = []; r.push(App.Encyclopedia.topic(
- `:265` [散文, 7 词, 76 字符] ); App.Events.addParagraph(f, r); r = []; r.push(App.Encyclopedia.topic(
- `:272` [散文, 7 词, 76 字符] ); App.Events.addParagraph(f, r); r = []; r.push(App.Encyclopedia.topic(
- `:279` [散文, 7 词, 76 字符] ); App.Events.addParagraph(f, r); r = []; r.push(App.Encyclopedia.topic(
- `:300` [模板碎片, 7 词, 74 字符] , function() { const f = new DocumentFragment(); App.Events.addNode(f, [
- `:309` [模板碎片, 8 词, 68 字符] , function() { const links = []; links.push(App.Encyclopedia.link(

## `src/gui/Encyclopedia/encyclopediaGuide.js` （1 条，337 字符）

- `:67` [散文, 55 词, 337 字符] Read this, and note all the colored text. Pay particular attention to <span class='warning'>red,</span> <span class='trust dec'>gold,</span> or <span class='devotion dec'>orchid</span> text; these are generally bad. Bein

## `src/gui/Encyclopedia/encyclopediaLore.js` （3 条，845 字符）

- `:111` [散文, 101 词, 608 字符] These clothes will keep your good slaves happy. You know, women out in the old world still wear attractive lingerie UNDER clothing? Absurd. It's lovely on its own. If you're looking to be a bit more fun and a bit less cl
- `:199` [散文, 11 词, 80 字符] - Free Cities Dyes Department R&amp;D, "Announcing exciting Dyes of the Future,"
- `:700` [散文, 27 词, 157 字符] Oh, um, [sniff] Sir, the arcology detected that you came inside me, Sir. That means that I have a little time before I have to get fucked again, Sir. [sniff]

## `src/gui/Encyclopedia/encyclopediaMods.js` （1 条，912 字符）

- `:319` [散文, 158 词, 912 字符] Part of humanity's dream for thousands of years. As far back as the Ancient Egyptians, humans have looked at the sleek and smug nature of cats, and imagined them as tall, busty catgirls with which they could fornicate. Y

## `src/gui/Encyclopedia/encyclopediaRAActivationEditor.js` （2 条，376 字符）

- `:146` [散文, 23 词, 177 字符] <a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/raw/pregmod-master/devNotes/legacy files/slave%20variables%20documentation.md'>here.</a>
- `:148` [散文, 25 词, 199 字符] <a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/src/js/states/001-GenePoolRecord.js'>001-GenePoolRecord.js (most physical attributes)</a>,

## `src/gui/Encyclopedia/encyclopediaSlaves.js` （3 条，740 字符）

- `:139` [散文, 88 词, 604 字符] Slaves' <span class='encyclopedia topic'>health</span> is extremely important for the performance of your slaves and there are many ins and outs interacting with a slave's health. While slaves have an overarching health 
- `:400` [模板碎片, 6 词, 76 字符] , function() { const f = new DocumentFragment(); let r; r = []; r.push(
- `:434` [模板碎片, 6 词, 60 字符] , function() { const r = []; r.push(App.Encyclopedia.link(

## `src/gui/quicklinks.js` （1 条，88 字符）

- `:189` [散文, 7 词, 88 字符] : true, } }); // true means hidden const hiddenPassages = cleanPassageMapping({ 

## `src/interaction/main/walkPast.js` （33 条，4122 字符）

- `:165` [模板碎片, 22 词, 166 字符] ); const linkSpan = App.UI.DOM.appendNewElement("span", frag, App.UI.DOM.generateLinksStrip(links)); return frag; } /** Generate walkpast for the main slave we
- `:1737` [模板碎片, 12 词, 138 字符] ; } else if (seed > 60) { if ((slave.anus > 0 && canDoAnal(slave)) || (slave.vagina > 0 && canDoVaginal(slave))) { t += 
- `:1747` [模板碎片, 6 词, 78 字符] ; } else if (slave.dick > 0 && slave.chastityPenis !== 1) { t += 
- `:1749` [模板碎片, 6 词, 74 字符] ; } else if (canDoVaginal(slave) || canDoAnal(slave)) { t += 
- `:1755` [模板碎片, 8 词, 96 字符] ; } else if (seed > 20) { if (slave.vagina > 0 && canDoVaginal(slave)) { t += 
- `:1760` [模板碎片, 6 词, 74 字符] ; } else if (canDoVaginal(slave) || canDoAnal(slave)) { t += 
- `:1776` [模板碎片, 13 词, 161 字符] ; if (slave.fetishKnown === 1) { switch (slave.fetish) { case "buttslut": if (canDoAnal(slave) && slave.anus > 0) { t += 
- `:1793` [散文, 6 词, 91 字符] ; break; case "sadist": if (hasBothArms(slave)) { t += 
- `:1821` [模板碎片, 10 词, 122 字符] ; } else if ((slave.anus > 0 && canDoAnal(slave)) || (slave.vagina > 0 && canDoVaginal(slave))) { t += 
- `:1841` [散文, 7 词, 65 字符] ; break; case Job.ARCADE: case Job.GLORYHOLE: t += 
- `:1849` [模板碎片, 6 词, 84 字符] ; } if (seed > 80 && (canDoAnal(slave) || canDoVaginal(slave))) { t += 
- `:1864` [模板碎片, 6 词, 78 字符] ; break; case Job.CONCUBINE: if (jsRandom(1, 2) === 1) { t += 
- `:1878` [模板碎片, 6 词, 86 字符] ; } break; case Job.HEADGIRLSUITE: if (V.HeadGirlID !== 0) { t += 
- `:2312` [散文, 6 词, 81 字符] ; } break; case "battledress": if (slave.boobs < 300) { t += 
- `:2344` [散文, 17 词, 178 字符] ; } break; case "a military uniform": case "a police uniform": case "a schutzstaffel uniform": case "a mounty outfit": case "a red army uniform": t += 
- `:2352` [散文, 5 词, 60 字符] ; break; case "a confederate army uniform": t += 
- `:2378` [散文, 7 词, 84 字符] ; } break; case "a bunny outfit": if (slave.boobs < 300) { t += 
- `:2389` [散文, 7 词, 78 字符] ; break; case "slutty jewelry": if (slave.boobs < 300) { t += 
- `:2395` [散文, 7 词, 84 字符] ; } break; case "a bimbo outfit": if (slave.boobs < 300) { t += 
- `:2402` [散文, 7 词, 87 字符] ; } break; case "a courtesan dress": if (slave.boobs < 300) { t += 
- `:2409` [散文, 7 词, 80 字符] ; } break; case "slave rags": if (slave.boobs < 300) { t += 
- `:2416` [散文, 9 词, 99 字符] ; } break; case "a slutty magical girl costume": if (slave.boobs < 300) { t += 
- `:2423` [散文, 6 词, 76 字符] ; } break; // needs improvement case "a klan robe": t += 
- `:2432` [散文, 15 词, 116 字符] ; break; case "a tube top and thong": case "a tube top": case "leather pants and a tube top": t += 
- `:2437` [散文, 40 词, 324 字符] ; break; case "a button-up shirt and panties": case "a button-up shirt": case "a t-shirt": case "a t-shirt and thong": case "an oversized t-shirt and boyshorts": case "an oversized t-shirt": case "a t-shirt and jeans": c
- `:2448` [散文, 18 词, 158 字符] ; break; case "a bra": case "a striped bra": case "striped underwear": case "a sports bra": case "sport shorts and a sports bra": t += 
- `:2455` [散文, 9 词, 78 字符] ; break; case "a tank-top": case "a tank-top and panties": t += 
- `:2459` [散文, 11 词, 109 字符] ; break; case "a sweater": case "a sweater and panties": case "a sweater and cutoffs": t += 
- `:2467` [散文, 9 词, 84 字符] ; break; case "a nice pony outfit": case "a slutty pony outfit": t += 
- `:2471` [散文, 12 词, 109 字符] ; break; case "leather pants and pasties": case "panties and pasties": case "pasties": t += 
- `:2493` [散文, 5 词, 64 字符] ; break; case "a slutty schutzstaffel uniform": t += 
- `:2508` [散文, 78 词, 697 字符] ; break; // ends needs work block // WIP case "a superhero outfit": case "a streetwear outfit": case "a leather outfit": case "a tribal outfit": case "a tropical outfit": case "a valkyrie outfit": case "a coat and corset
- `:2535` [模板碎片, 14 词, 163 字符] ; break; // ends WIP block case "no clothing": if (slave.chastityAnus === 1 || slave.chastityVagina === 1 || slave.chastityPenis === 1) { t += 

## `src/interaction/policies/breederProposal.js` （13 条，1450 字符）

- `:32` [模板碎片, 7 词, 127 字符] `; }; const declineAsBreeder = function() { V.failedElite += 275; V.propOutcome = -1; unlock(); return `
- `:47` [模板碎片, 8 词, 137 字符] ); const usedAsBreeder = function() { V.failedElite -= 50; V.playerBred = 1; V.propOutcome = 1; unlock(); return 
- `:54` [模板碎片, 6 词, 100 字符] ; }; const declineAndLeverage = function() { V.propOutcome = 1; unlock(); return 
- `:60` [模板碎片, 6 词, 99 字符] ; }; const declineAsBreeder = function() { V.propOutcome = -1; unlock(); return 
- `:66` [散文, 8 词, 70 字符] ; }; const choices = []; choices.push(new App.Events.Result(
- `:70` [散文, 9 词, 87 字符] , usedAsBreeder)); if (V.failedElite <= 0) { choices.push(new App.Events.Result(
- `:72` [散文, 8 词, 75 字符] , declineAndLeverage)); } else { choices.push(new App.Events.Result(
- `:74` [模板碎片, 19 词, 197 字符] , declineAsBreeder)); } App.Events.addResponses(node, choices); } } else { if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.failedElite > 50) { App.UI.DOM.appendNewElement("div", node, 
- `:80` [模板碎片, 8 词, 129 字符] ); const agree = function() { V.failedElite -= 50; V.playerBred = 1; V.propOutcome = 1; unlock(); return 
- `:87` [模板碎片, 6 词, 98 字符] ; }; const declineWithdraw = function() { V.propOutcome = -1; unlock(); return 
- `:98` [模板碎片, 13 词, 125 字符] , declineWithdraw), ]); } else if (V.PC.dick !== 0 && V.PC.vagina !== -1) { App.UI.DOM.appendNewElement("div", node, 
- `:103` [模板碎片, 7 词, 106 字符] `); const agree = function() { V.playerBred = 1; V.propOutcome = 1; unlock(); return `
- `:109` [模板碎片, 6 词, 100 字符] `; }; const declineAsBreeder = function() { V.propOutcome = 1; unlock(); return `

## `src/interaction/rename.js` （2 条，182 字符）

- `:91` [模板碎片, 7 词, 82 字符] ); if (slave.slaveSurname === slaveWife.slaveSurname) { r.push(`${He}
- `:93` [模板碎片, 8 词, 100 字符] ); slave.trust += 5; } else if (oldSurname === slaveWife.slaveSurname) { r.push(

## `src/interaction/sellSlave.js` （20 条，2166 字符）

- `:2930` [散文, 7 词, 68 字符] ); } else { // is sufficient for current tastes r.push(
- `:2971` [模板碎片, 11 词, 199 字符] ); if (tasteRating >= 1 && attitudeChange >= 10 && !tastesChanged) { let peacekeepersRepWeek = V.lastWeeksRepIncome.peacekeepers; if (peacekeepersRepWeek < 1000) { r.push(
- `:2979` [模板碎片, 12 词, 190 字符] ); } } } return r; }, allowsBoomerang: false }); } let desc; if ((slave.visualAge < 20) && (slave.weight < -10) && (random(1, 100) > 80)) { desc = 
- `:2990` [模板碎片, 8 词, 99 字符] ; } else if ((slave.visualAge > 40) && (slave.weight > 10) && (random(1, 100) > 80)) { desc = 
- `:2992` [模板碎片, 8 词, 99 字符] ; } else if ((slave.dick > 3) && canAchieveErection(slave) && (random(1, 100) > 80)) { desc = 
- `:2994` [模板碎片, 8 词, 93 字符] ; } else if ((slave.dick > 3) && (slave.balls === 0) && (random(1, 100) > 80)) { desc = 
- `:2996` [模板碎片, 13 词, 149 字符] ; } else if ((slave.dick === 1) && (slave.balls === 0 || slave.ballType === "sterile") && (slave.anus === 3) && (random(1, 100) > 80)) { desc = 
- `:2998` [模板碎片, 8 词, 93 字符] ; } else if ((slave.dick > 0) && (slave.boobs < 300) && (random(1, 100) > 80)) { desc = 
- `:3000` [模板碎片, 10 词, 114 字符] ; } else if ((slave.dick > 0) && (slave.balls > 0) && (slave.boobs > 600) && (random(1, 100) > 80)) { desc = 
- `:3002` [模板碎片, 12 词, 124 字符] ; } else if ((slave.piercing.anus.weight > 1) && (slave.piercing.nipple.weight > 1) && (random(1, 100) > 80)) { desc = 
- `:3004` [模板碎片, 10 词, 119 字符] ; } else if (![0, "bleached"].includes(slave.anusTat) && (slave.buttTat !== 0) && (random(1, 100) > 80)) { desc = 
- `:3006` [模板碎片, 9 词, 110 字符] ; } else if ((slave.boobs > 800) && (slave.areolaeShape !== "circle") && (random(1, 100) > 80)) { desc = 
- `:3014` [模板碎片, 11 词, 126 字符] ; } else if ((slave.preg > slave.pregData.normalBirth / 2) && (slave.lactation === 1) && (random(1, 100) > 80)) { desc = 
- `:3016` [模板碎片, 8 词, 103 字符] ; } else if ((slave.ovaries === 1) && (slave.physicalAge < 25) && (random(1, 100) > 80)) { desc = 
- `:3022` [模板碎片, 7 词, 79 字符] ; } else if ((slave.skill.anal >= 100) && (random(1, 100) > 80)) { desc = 
- `:3024` [模板碎片, 7 词, 82 字符] ; } else if ((slave.skill.vaginal >= 100) && (random(1, 100) > 80)) { desc = 
- `:3026` [模板碎片, 7 词, 86 字符] ; } else if ((slave.skill.penetrative >= 100) && (random(1, 100) > 90)) { desc = 
- `:3028` [模板碎片, 7 词, 79 字符] ; } else if ((slave.skill.oral >= 100) && (random(1, 100) > 80)) { desc = 
- `:3030` [模板碎片, 7 词, 83 字符] ; } else if ((slave.health.condition > 80) && (random(1, 100) > 80)) { desc = 
- `:3032` [模板碎片, 6 词, 71 字符] ; } else if (slave.nationality && (random(1, 100) > 80)) { desc = 

## `src/interaction/siPhysicalRegimen.js` （6 条，1696 字符）

- `:565` [模板碎片, 9 词, 141 字符] ) ) && slave.indentureRestrictions < 1 && slave.broodmother === 0 && V.seePreg !== 0 ) { let title = document.createElement(
- `:742` [模板碎片, 30 词, 347 字符] ); const linkArray = []; if (V.incubator.capacity > 0) { if (slave.preg > 0 && slave.broodmother === 0 && slave.pregKnown === 1 && slave.eggType === "human") { if ((slave.assignment !== Job.DAIRY || V.dairyPregSetting ==
- `:839` [模板碎片, 46 词, 539 字符] ); if (V.nursery > 0) { const reservedChildrenNursery = FetusGlobalReserveCount("nursery"); let reservedIncubator = WombReserveCount(slave, "incubator"); let reservedNursery = WombReserveCount(slave, "nursery"); let WL =
- `:956` [散文, 7 词, 70 字符] ); if (slave.inflation > 0) { let intro = document.createElement(
- `:1212` [模板碎片, 9 词, 123 字符] ); let options = []; if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) { let title = document.createElement(
- `:1231` [模板碎片, 55 词, 476 字符] ); links.appendChild(App.UI.SlaveInteract.generateRows(options, slave, "", false, refresh)); links.className = "choices"; el.append(links); } return el; } /** Append a simple row of choices with a label to a container, i

## `src/interaction/siRecords.js` （1 条，52 字符）

- `:271` [散文, 8 词, 52 字符] You bought $him from a body dump, completely broken.

## `src/interaction/siUtilities.js` （1 条，109 字符）

- `:60` [散文, 12 词, 109 字符] ) { link = App.UI.DOM.disabledLink(item.text, [unlocked]); } else { link = document.createElement(

## `src/interaction/siWardrobe.js` （1 条，132 字符）

- `:1100` [散文, 16 词, 132 字符] ) { // is it just text? link = App.UI.DOM.disabledLink(item.name, [unlocked]); } else { link = document.createElement(

## `src/js/DefaultRules.js` （36 条，10616 字符）

- `:835` [模板碎片, 41 词, 399 字符] , sourceRecord.chastityAnus); } } } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessShoes(slave, rule) { // apply shoes to slave if ((rule.shoes !== undefined) && (rule.shoes !
- `:852` [模板碎片, 45 词, 470 字符] , sourceRecord.shoes); } } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessBellyAccessories(slave, rule) { // apply belly accessories to slave if ((rule.bellyAccessory !== unde
- `:867` [模板碎片, 15 词, 188 字符] , sourceRecord.bellyAccessory); slave.bellyAccessory = "none"; } else { slave.bellyAccessory = rule.bellyAccessory; if (slave.bellyAccessory === "none") { message(
- `:888` [模板碎片, 33 词, 352 字符] , sourceRecord.armAccessory); } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessLegAccessory(slave, rule) { if (rule.legAccessory !== undefined && rule.legAccessory !== null && h
- `:1037` [模板碎片, 74 词, 777 字符] , sourceRecord.buttplug); break; } } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessButtplugAttachments(slave, rule) { // apply buttplug accessories to slaves if (slave.buttpl
- `:1063` [模板碎片, 76 词, 704 字符] , sourceRecord.buttplugAttachment); break; } } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessBellyImplant(slave, rule) { // Here is belly implant size control, it's used in S
- `:1081` [模板碎片, 15 词, 191 字符] , sourceRecord.bellyImplantVol); slave.bellyImplant += 1000; slave.bellyPain += 2; BellySurgery(slave, diff); } else if (diff >= 500 && slave.bellyPain < 2) { message(
- `:1086` [散文, 13 词, 169 字符] , sourceRecord.bellyImplantVol); slave.bellyImplant += 500; slave.bellyPain += 1; BellySurgery(slave, diff); } else if (diff <= -5000) { message(
- `:1091` [散文, 11 词, 142 字符] , sourceRecord.bellyImplantVol); slave.bellyImplant -= 1000; BellySurgery(slave, diff); } else if (diff <= -500) { message(
- `:1095` [散文, 9 词, 127 字符] , sourceRecord.bellyImplantVol); slave.bellyImplant -= 500; BellySurgery(slave, diff); } } else { message(
- `:1100` [模板碎片, 154 词, 1650 字符] , sourceRecord.bellyImplantVol); } } } /** * @param {FC.SlaveState} slave * @param {number} volume */ function BellySurgery(slave, volume) { // this is a port of the belly implant portion of surgeryDegradation.tw // that
- `:1162` [模板碎片, 12 词, 131 字符] , sourceRecord.preg); slave.contraceptives = 1; } else if (slave.contraceptives === 1 && rule.preg === false) { message(
- `:1165` [模板碎片, 85 词, 847 字符] , sourceRecord.preg); slave.contraceptives = 0; } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessAbortions(slave, rule) { function conditionalTermination(slave, predicate) { l
- `:1202` [模板碎片, 5 词, 61 字符] ; if (slave.sexualFlaw === "breeder") { message(
- `:1204` [散文, 9 词, 113 字符] , sourceRecord.abortion); applyMindbroken(slave); } else if (slave.devotion < -50) { message(
- `:1207` [散文, 11 词, 137 字符] , sourceRecord.abortion); slave.trust -= 10; slave.devotion -= 25; } else if (slave.devotion < -20) { message(
- `:1211` [模板碎片, 12 词, 145 字符] , sourceRecord.abortion); slave.trust -= 10; slave.devotion -= 10; } else if (slave.fetish === "pregnancy") { message(
- `:1220` [散文, 11 词, 136 字符] , sourceRecord.abortion); slave.trust -= 10; slave.devotion -= 5; } else if (slave.devotion <= 50) { message(
- `:1224` [散文, 6 词, 82 字符] , sourceRecord.abortion); slave.trust -= 10; } else { message(
- `:1247` [模板碎片, 34 词, 282 字符] , sourceRecord.abortion); } } else if (ar.startsWith("race:")) { // ar is the race name in the notation "race:<lowercase_race_name>" const race = ar.substr("race:".length); if (conditionalTermination(slave, fetus => fetu
- `:1252` [模板碎片, 65 词, 685 字符] , sourceRecord.abortion); } } SetBellySize(slave); } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects */ function P
- `:1464` [散文, 5 词, 59 字符] ; if (action.drug.startsWith("intensive")) { m += 
- `:1484` [模板碎片, 11 词, 98 字符] , sourceRecord.drug); if (rule.drug === null) { slave.drugs = Drug.NONE; message(
- `:1692` [模板碎片, 42 词, 455 字符] , sourceRecord.drug); } } } /** * @param {FC.SlaveState} slave * @param {FC.RA.RuleSetters} rule */ function ProcessEnema(slave, rule) { if ((rule.inflationType !== undefined) && (rule.inflationType !== null)) { if (slav
- `:1705` [模板碎片, 23 词, 263 字符] , sourceRecord.inflationType); deflate(slave); } else if ((rule.inflationType === "curative" && slave.health.condition > 90) || (rule.inflationType === "tightener" && slave.anus <= 1 && slave.vagina <= 1)) { // empty blo
- `:1720` [模板碎片, 15 词, 189 字符] , sourceRecord.inflationType); slave.inflation = 1; SetBellySize(slave); } else if (slave.inflation > 1 && (slave.bellyPreg >= 1500 || slave.bellyImplant >= 1500)) { message(
- `:3325` [散文, 8 词, 58 字符] } and <span class="health dec">health</span> consequences.
- `:3334` [散文, 8 词, 58 字符] } and <span class="health dec">health</span> consequences.
- `:3409` [模板碎片, 16 词, 167 字符]  && slave.custom.label.includes(`[${removeTags[i]}]`)) { slave.custom.label = slave.custom.label.replace(`[${removeTags[i]}]`, ""); message(`${slave.slaveName}
- `:3411` [模板碎片, 13 词, 141 字符] , sourceRecord.removeLabel); } } for (i in addTags) { if (addTags[i] != null && addTags[i] !== '' && !slave.custom.label.includes(
- `:3490` [模板碎片, 43 词, 400 字符] , sourceRecord.positivePrompt); } else if (promptField === "negative" && rule.negativePrompt) { if (!slave.custom.aiPrompts) { slave.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts(); } slave.custom.aiPrompts.nega
- `:3557` [模板碎片, 18 词, 188 字符] , sourceRecord.facePrompt); } } // OpenPose set if (rule.openPoseType != null) { const c = slave.custom; if (rule.openPoseName == null) { if (c.aiPose) { message(
- `:3582` [模板碎片, 11 词, 130 字符] , sourceRecord.openPoseName); c.aiPose.name = rule.openPoseName; } else { if (rule.openPoseName === '') { message(
- `:3586` [模板碎片, 26 词, 230 字符] , sourceRecord.openPoseName); c.aiPose = null; } else { let success; if (c.aiPose.filename === rule.openPoseName) { return; } // TODO: fetch cannot be used from a local file system to find files fetch(
- `:3613` [散文, 7 词, 101 字符] , sourceRecord.aiAutoRegenExclude); } else { slave.custom.aiAutoRegenExclude = 0; message(
- `:3616` [模板碎片, 24 词, 291 字符] , sourceRecord.aiAutoRegenExclude); } } } /** * @param {string} text * @param {string|string[]} [origin] */ function message(text, origin = null) { r += "<br>"; if (origin) { if (_.isArray(origin)) { origin = removeDupli

## `src/js/SpacedTextAccumulator.js` （1 条，162 字符）

- `:81` [散文, 19 词, 162 字符] ) { // fast case - concatenate two strings this._accumulator.push(lastEl + text); } else if (lastEl instanceof DocumentFragment) { // fast case - if it

## `src/js/birth/birth.js` （291 条，43026 字符）

- `:222` [模板碎片, 43 词, 455 字符] ); } else if (slave.fuckdoll === 0) { if (slave.broodmother === 0 || slave.broodmotherCountDown === 1) { if (slave.assignment !== Job.DAIRY) { if (V.universalRulesCSec !== 1 && (slave.mpreg !== 0 || slave.vagina >= 0)) {
- `:239` [模板碎片, 7 词, 120 字符] ); } } } else { if (V.dairyRestraintsSetting > 1 && slave.career === "a bioreactor") { r.push(
- `:274` [模板碎片, 6 词, 87 字符] ); } else if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:298` [散文, 6 词, 69 字符] ); } else if (birthDamage > 10) { cSection = true; r.push(
- `:309` [模板碎片, 275 词, 2362 字符] ); } App.Events.addNode(el, r); return el; } function birthCalc() { slave.pregControl = "none"; if (slave.broodmother > 0) { babiesBeingBorn = WombBirth(slave, 37); // broodmothers - give birth for all 37+ week fetuses. 
- `:358` [散文, 9 词, 74 字符] ); if (burstCheck(slave)) { r.push(App.UI.DOM.makeElement("span", 
- `:362` [散文, 10 词, 96 字符] , ["health", "dec"])); slaveDead = 1; } else { r.push(App.UI.DOM.makeElement("span", 
- `:365` [模板碎片, 10 词, 95 字符] , "orange")); if (slave.prematureBirth === 1) { r.push(App.UI.DOM.makeElement("span", 
- `:377` [模板碎片, 16 词, 123 字符] ); // TODO: syntax wise this has problems. Will likely need to be reworked. } else if (numBeingBorn === 1) { r.push(
- `:432` [模板碎片, 6 词, 64 字符] ); } else if (babyDaddy.dick === 0) { fathers.push(
- `:436` [散文, 14 词, 177 字符] ); } } else { fathers.push("an unknown father"); } } } const fathersReduced = removeDuplicates(fathers); if (burstCheck(slave)) { r.push(
- `:452` [散文, 8 词, 73 字符] ); if (birthDamage > 5) { r.push(App.UI.DOM.makeElement("span", 
- `:455` [散文, 7 词, 59 字符] ); } else { r.push(App.UI.DOM.makeElement("span", 
- `:457` [散文, 8 词, 96 字符] , "orange")); } App.Events.addNode(el, r, "p"); // New paragraph r = []; r.push(
- `:464` [模板碎片, 10 词, 95 字符] , "orange")); if (slave.prematureBirth === 1) { r.push(App.UI.DOM.makeElement("span", 
- `:500` [模板碎片, 6 词, 75 字符] ); } if (cSection && slave.wombImplant === "restraint") { r.push(
- `:504` [模板碎片, 65 词, 543 字符] , ["health", "dec"])); slave.wombImplant = "none"; healthDamage(slave, 30); } } App.Events.addNode(el, r, "p"); return el; } function calcBirthDamage() { /* I think all this reactions should be showed only if no c'sectio
- `:522` [模板碎片, 11 词, 157 字符] , ["health", "dec"]) ]); compoundCondition = 1; birthDamage += 2; } if (slave.mpreg === 1) { if (slave.anus < 2) { r.push([ 
- `:531` [散文, 8 词, 119 字符] , ["health", "dec"]) ]); birthDamage += 3; } } else { if (slave.vagina < 2) { r.push([ 
- `:539` [模板碎片, 7 词, 113 字符] , ["health", "dec"]) ]); birthDamage += 3; } if (slave.vaginaLube === 0) { r.push([ 
- `:546` [模板碎片, 10 词, 142 字符] , ["health", "dec"]) ]); birthDamage += 1; } } if (slave.hips < 0 && slave.geneMods.progenitor !== 1) { r.push([ 
- `:554` [散文, 9 词, 118 字符] , ["health", "dec"]) ]); birthDamage += (2 - slave.hips); } if (slave.weight < -95) { r.push([ 
- `:561` [散文, 9 词, 133 字符] , ["health", "dec"]) ]); birthDamage += 7; compoundCondition = 1; } else if (slave.weight <= -30) { r.push([ 
- `:568` [散文, 8 词, 113 字符] , ["health", "dec"]) ]); birthDamage += 5; } if (slave.health.condition < -20) { r.push([ 
- `:575` [散文, 12 词, 171 字符] , ["health", "dec"]) ]); compoundCondition = 1; birthDamage += (4 - (slave.health.condition / 10)); } if (slave.health.illness >= 3) { r.push([ 
- `:583` [散文, 11 词, 152 字符] , ["health", "dec"]) ]); birthDamage += slave.health.illness; compoundCondition = 1; } if (slave.physicalAge < 6) { r.push([ 
- `:591` [散文, 9 词, 135 字符] , ["health", "dec"]) ]); birthDamage += 5; compoundCondition = 1; } else if (slave.physicalAge < 9) { r.push([ 
- `:599` [散文, 7 词, 116 字符]  ]); birthDamage += 3; compoundCondition = 1; } else if (slave.physicalAge < 13) { r.push([ 
- `:607` [散文, 7 词, 118 字符]  ]); birthDamage += 1; compoundCondition = 1; } else if (slave.physicalAge >= 100) { r.push([ 
- `:614` [散文, 9 词, 137 字符] , ["health", "dec"]) ]); birthDamage += 5; compoundCondition = 1; } else if (slave.physicalAge >= 85) { r.push([ 
- `:622` [散文, 7 词, 117 字符]  ]); birthDamage += 3; compoundCondition = 1; } else if (slave.physicalAge >= 70) { r.push([ 
- `:630` [散文, 7 词, 115 字符]  ]); birthDamage += 1; compoundCondition = 1; } if (slave.health.tired > 80) { r.push([ 
- `:638` [散文, 10 词, 138 字符] , ["health", "dec"]) ]); birthDamage += 20; compoundCondition = 1; } else if (slave.health.tired > 50) { r.push([ 
- `:645` [散文, 8 词, 131 字符] , ["health", "dec"]) ]); birthDamage += 2; compoundCondition = 1; } if (slave.muscles < -95) { r.push([ 
- `:653` [散文, 9 词, 134 字符] , ["health", "dec"]) ]); birthDamage += 30; compoundCondition = 1; } else if (slave.muscles < -30) { r.push([ 
- `:661` [散文, 7 词, 112 字符]  ]); birthDamage += 4; compoundCondition = 1; } else if (slave.muscles < -5) { r.push([ 
- `:669` [散文, 12 词, 138 字符]  ]); birthDamage += 2; } if (slave.preg > slave.pregData.normalBirth * 1.25) { // better get her a c-sec r.push([ 
- `:677` [模板碎片, 58 词, 767 字符] , ["health", "dec"]) ]); if (slave.preg >= slave.pregData.normalBirth * 1.5) { if (slave.physicalAge < 6) { birthDamage += 50; } else if (slave.physicalAge < 9) { birthDamage += 30; } else if (slave.physicalAge < 13) { b
- `:708` [模板碎片, 22 词, 262 字符]  ]); birthDamage += 2; } if (r.length > 0) { hasDamage = true; } for (const malus of r) { App.Events.addNode(p, malus, "div"); } // Bonuses r = []; if (slave.mpreg === 1) { if (slave.anus >= 2) { r.push([ 
- `:727` [散文, 8 词, 108 字符]  ]); } birthDamage -= slave.anus; } else { if (slave.vagina >= 2) { r.push([ 
- `:736` [散文, 7 词, 102 字符]  ]); birthDamage -= slave.vagina; } if (slave.vaginaLube > 0) { r.push([ 
- `:744` [散文, 6 词, 99 字符]  ]); birthDamage -= slave.vaginaLube; } } if (!newMother) { r.push([ 
- `:763` [散文, 7 词, 103 字符]  ]); birthDamage -= slave.hips; } if (slave.pregAdaptation >= 1000) { r.push([ 
- `:772` [散文, 6 词, 95 字符]  ]); birthDamage -= 10; } else if (slave.pregAdaptation >= 500) { r.push([ 
- `:779` [散文, 6 词, 94 字符]  ]); birthDamage -= 3; } else if (slave.pregAdaptation >= 100) { r.push([ 
- `:786` [模板碎片, 6 词, 97 字符]  ]); birthDamage -= 1; } if (slave.geneMods.progenitor === 1) { r.push([ 
- `:795` [散文, 5 词, 87 字符]  ]); birthDamage -= 200; } if (slave.curatives > 0) { r.push([ 
- `:804` [模板碎片, 17 词, 180 字符]  ]); birthDamage -= 3; } if (App.Data.Careers.Leader.nurse.includes(slave.career) && slave.fetish !== Fetish.MINDBROKEN && slave.muscles >= -95) { r.push([ 
- `:813` [散文, 6 词, 97 字符]  ]); birthDamage = 0; } else if (slave.intelligenceImplant >= 15) { r.push([ 
- `:820` [模板碎片, 8 词, 156 字符]  ]); birthDamage -= 2; } if (slave.geneticQuirks.uterineHypersensitivity === 2) { if (V.geneticMappingUpgrade > 0) { r.push([ 
- `:835` [模板碎片, 11 词, 142 字符] , ["health", "inc"]) ]); } birthDamage -= 5; } if (hasDamage && r.length > 0) { App.UI.DOM.appendNewElement("div", p, 
- `:842` [模板碎片, 23 词, 250 字符] ); } for (const boost of r) { App.Events.addNode(p, boost, "div"); } } return p; } function postBirthScene() { const el = new DocumentFragment(); const r = []; if (birthStorm) { if (slave.broodmother === 2) { r.push(
- `:885` [模板碎片, 6 词, 65 字符] ); } if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:889` [模板碎片, 6 词, 62 字符] ); } else if (slave.sexualFlaw === "breeder") { r.push(
- `:893` [模板碎片, 9 词, 105 字符] ) ); applyMindbroken(slave); } else if (slave.fetish === "pregnancy" && S.Nurse) { r.push(
- `:905` [模板碎片, 13 词, 143 字符] ); slave.trust += 5; slave.devotion -= 5; } else if (slave.fetish === "pregnancy") { if (slave.broodmother === 2) { r.push(
- `:912` [模板碎片, 7 词, 86 字符] ); applyMindbroken(slave); } else if (slave.broodmother === 1) { r.push(
- `:920` [散文, 8 词, 96 字符] , "hotpink")); slave.devotion += 3; } } else if (slave.devotion <= 20) { r.push(
- `:928` [散文, 9 词, 101 字符] ); slave.trust -= 40; slave.devotion -= 50; } else if (slave.devotion <= 50) { r.push(
- `:939` [散文, 8 词, 99 字符] ); slave.devotion += 4; } if (slave.birthsTat > -1) { slave.birthsTat++; r.push(
- `:971` [散文, 7 词, 80 字符] ); slave.devotion -= 10; } else if (slave.devotion > 50) { r.push(
- `:1610` [散文, 6 词, 39 字符] } purchased by the Futanari Sisters for
- `:2240` [模板碎片, 45 词, 433 字符] ; } function broodmotherBirth() { const el = document.createElement("p"); const birthScene = random(1, 100); let r = []; const tempSub = getSlave(slave.subTarget); const HGL = App.Entity.facilities.headGirlSuite.employee
- `:2255` [模板碎片, 5 词, 69 字符] ; const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? 
- `:2256` [模板碎片, 5 词, 58 字符] ; const firstText = (slave.counter.birthsTotal === 0) ? 
- `:2257` [模板碎片, 26 词, 253 字符] ; if (random(1, 2) === 1) { // at assignment else in halls/etc switch (slave.assignment) { case Job.REST: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2285` [模板碎片, 10 词, 139 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2331` [模板碎片, 8 词, 112 字符] ); } } else if (slave.subTarget === -1) { if (random(1, 20) > suddenBirth) { r.push(
- `:2335` [模板碎片, 7 词, 74 字符] ); } else if (slave.career === "a breeding bull") { r.push(
- `:2353` [模板碎片, 8 词, 126 字符] ); } } } else { if (slave.subTarget === 0) { if (random(1, 20) > suddenBirth) { r.push(
- `:2364` [模板碎片, 10 词, 119 字符] ); } } else if (slave.subTarget === -1) { if (slave.career === "a breeding bull") { r.push(
- `:2393` [模板碎片, 16 词, 193 字符] ); } } } break; case Job.WHORE: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2416` [模板碎片, 10 词, 139 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2435` [模板碎片, 16 词, 194 字符] ); } } } break; case Job.PUBLIC: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2445` [模板碎片, 6 词, 89 字符] ); } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:2448` [模板碎片, 6 词, 77 字符] ); } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:2463` [模板碎片, 6 词, 89 字符] ); } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:2472` [模板碎片, 7 词, 103 字符] ); humiliation = 1; } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:2481` [散文, 5 词, 83 字符] ); humiliation = 1; } else if (birthScene > 40) { r.push(
- `:2492` [模板碎片, 10 词, 149 字符] ); } } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2499` [模板碎片, 6 词, 89 字符] ); } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:2502` [模板碎片, 6 词, 77 字符] ); } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:2517` [模板碎片, 6 词, 89 字符] ); } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:2526` [模板碎片, 7 词, 103 字符] ); humiliation = 1; } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:2535` [散文, 5 词, 83 字符] ); humiliation = 1; } else if (birthScene > 40) { r.push(
- `:2552` [模板碎片, 13 词, 176 字符] ); } } } } break; case Job.GLORYHOLE: if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2564` [模板碎片, 7 词, 96 字符] ); r.push(clothingBirth()); if (slave.counter.birthsTotal === 0) { r.push(
- `:2585` [模板碎片, 12 词, 149 字符] ); } } break; case Job.MILKED: if (slave.fetish === Fetish.MINDBROKEN) { if (V.dairyPregSetting > 0) { r.push(
- `:2593` [散文, 8 词, 107 字符] ); } else { if (random(1, 20) > suddenBirth) { if (!canWalk(slave)) { r.push(
- `:2610` [散文, 9 词, 131 字符] ); humiliation = 1; } else { if (random(1, 20) > suddenBirth) { if (!canWalk(slave)) { r.push(
- `:2623` [模板碎片, 16 词, 193 字符] ); } } } break; case Job.FARMYARD: // TODO: this needs a rewrite if (slave.fetish === Fetish.MINDBROKEN) { if (V.farmyardPregSetting > 0) { r.push(
- `:2632` [散文, 8 词, 107 字符] ); } else { if (random(1, 20) > suddenBirth) { if (!canWalk(slave)) { r.push(
- `:2649` [散文, 9 词, 131 字符] ); humiliation = 1; } else { if (random(1, 20) > suddenBirth) { if (!canWalk(slave)) { r.push(
- `:2662` [模板碎片, 16 词, 195 字符] ); } } } break; case Job.FUCKTOY: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2676` [散文, 8 词, 120 字符] ); } } else { if (random(1, 20) > suddenBirth) { if (slave.devotion > 20) { r.push(
- `:2694` [模板碎片, 11 词, 61 字符]  where you are waiting to enjoy ${his} still very gravid body
- `:2706` [模板碎片, 10 词, 139 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2716` [散文, 8 词, 120 字符] ); } } else { if (random(1, 20) > suddenBirth) { if (slave.devotion > 20) { r.push(
- `:2728` [模板碎片, 11 词, 61 字符]  where you are waiting to enjoy ${his} still very gravid body
- `:2740` [模板碎片, 13 词, 168 字符] ); } } } break; case Job.CONFINEMENT: if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2762` [模板碎片, 16 词, 175 字符] ); } } break; case Job.QUARTER: case Job.HOUSE: if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:2807` [模板碎片, 13 词, 185 字符] ); if (S.Stewardess) { r.push(S.Stewardess.slaveName); } else if (V.HeadGirlID !== 0) { r.push(S.HeadGirl.slaveName); } else { r.push(
- `:2871` [模板碎片, 7 词, 157 字符] ); } } } } else { if (random(1, 20) > suddenBirth) { if (V.masterSuiteUpgradePregnancy === 1) { r.push(
- `:2956` [模板碎片, 7 词, 157 字符] ); } } } } else { if (random(1, 20) > suddenBirth) { if (V.masterSuiteUpgradePregnancy === 1) { r.push(
- `:3025` [模板碎片, 6 词, 81 字符] ); } else { if (slave.fetish === "humiliation") { r.push(
- `:3036` [模板碎片, 10 词, 149 字符] ); } } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3051` [模板碎片, 6 词, 81 字符] ); } else { if (slave.fetish === "humiliation") { r.push(
- `:3085` [模板碎片, 10 词, 139 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3099` [模板碎片, 6 词, 81 字符] ); } else { if (slave.fetish === "humiliation") { r.push(
- `:3136` [散文, 7 词, 107 字符] ); } } else { if (random(1, 20) > suddenBirth) { if (S.Attendant) { r.push(
- `:3145` [模板碎片, 5 词, 82 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3189` [模板碎片, 7 词, 112 字符] ); } } else { if (random(1, 20) > suddenBirth) { if (V.MatronID !== 0) { r.push(
- `:3198` [模板碎片, 5 词, 82 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3234` [模板碎片, 5 词, 82 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3246` [散文, 6 词, 104 字符] ); humiliation = 1; r.push(clothingBirth()); if (S.Schoolteacher) { r.push(
- `:3264` [模板碎片, 5 词, 82 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3276` [散文, 6 词, 104 字符] ); humiliation = 1; r.push(clothingBirth()); if (S.Schoolteacher) { r.push(
- `:3284` [散文, 8 词, 106 字符] ); } } break; case Job.CLASSES: if (random(1, 20) > suddenBirth) { r.push(
- `:3291` [模板碎片, 5 词, 80 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3307` [模板碎片, 16 词, 178 字符] ); } break; case Job.BROTHEL: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3315` [模板碎片, 6 词, 89 字符] ); } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:3318` [模板碎片, 6 词, 77 字符] ); } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:3337` [模板碎片, 7 词, 48 字符] , which even ${his} powerful orgasm can't erase,
- `:3345` [散文, 6 词, 41 字符] , which even powerful orgasm can't erase,
- `:3345` [模板碎片, 6 词, 99 字符] ); } } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:3355` [模板碎片, 7 词, 103 字符] ); humiliation = 1; } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:3364` [散文, 5 词, 83 字符] ); humiliation = 1; } else if (birthScene > 40) { r.push(
- `:3375` [模板碎片, 10 词, 149 字符] ); } } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3382` [模板碎片, 6 词, 89 字符] ); } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:3385` [模板碎片, 6 词, 77 字符] ); } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:3404` [模板碎片, 7 词, 48 字符] , which even ${his} powerful orgasm can't erase,
- `:3406` [散文, 6 词, 75 字符] ); if (hasAnyLegs(slave)) { r.push(hasBothLegs(slave) ? 
- `:3412` [模板碎片, 7 词, 48 字符] , which even ${his} powerful orgasm can't erase,
- `:3412` [模板碎片, 6 词, 99 字符] ); } } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:3422` [模板碎片, 7 词, 103 字符] ); humiliation = 1; } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:3431` [散文, 5 词, 83 字符] ); humiliation = 1; } else if (birthScene > 40) { r.push(
- `:3448` [散文, 11 词, 155 字符] ); } } } } break; case Job.TEACHER: if (!canWalk(slave)) { if (random(1, 20) > suddenBirth) { r.push(
- `:3480` [模板碎片, 15 词, 179 字符] ); } } break; case Job.CONCUBINE: if (slave.pregSource === SID.PC && slave.relationship === -3) { if (random(1, 20) > suddenBirth) { r.push(
- `:3492` [模板碎片, 6 词, 67 字符] ); if (slave.fetish !== Fetish.MINDBROKEN) { r.push(
- `:3499` [模板碎片, 13 词, 151 字符] ); } } else if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3516` [模板碎片, 10 词, 139 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3544` [模板碎片, 13 词, 162 字符] ); } } else { if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3562` [模板碎片, 10 词, 145 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3588` [模板碎片, 5 词, 78 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3603` [散文, 7 词, 91 字符] ); if (S.Nurse) { r.push(S.Nurse.slaveName); } else { r.push(
- `:3611` [散文, 7 词, 91 字符] ); if (S.Nurse) { r.push(S.Nurse.slaveName); } else { r.push(
- `:3621` [散文, 7 词, 91 字符] ); if (S.Nurse) { r.push(S.Nurse.slaveName); } else { r.push(
- `:3629` [散文, 7 词, 91 字符] ); if (S.Nurse) { r.push(S.Nurse.slaveName); } else { r.push(
- `:3635` [模板碎片, 13 词, 157 字符] ); } } break; case Job.CELLBLOCK: if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3655` [散文, 8 词, 101 字符] ); } } break; case Job.DJ: if (random(1, 20) > suddenBirth) { r.push(
- `:3770` [散文, 8 词, 104 字符] ); } } break; case Job.NURSE: if (random(1, 20) > suddenBirth) { r.push(
- `:3781` [散文, 8 词, 99 字符] ); } break; case Job.HEADGIRL: if (random(1, 20) > suddenBirth) { r.push(
- `:3802` [散文, 8 词, 100 字符] ); } break; case Job.BODYGUARD: if (random(1, 20) > suddenBirth) { r.push(
- `:3812` [散文, 8 词, 100 字符] ); } break; case Job.RECRUITER: if (random(1, 20) > suddenBirth) { r.push(
- `:3820` [散文, 6 词, 100 字符] ); humiliation = 1; r.push(clothingBirth()); if (birthScene > 50) { r.push(
- `:3830` [模板碎片, 13 词, 191 字符] ); } } } break; case Job.DAIRY: if (V.dairyRestraintsSetting > 1 && slave.career === "a bioreactor") { if (random(1, 20) > suddenBirth) { r.push(
- `:3855` [模板碎片, 12 词, 156 字符] ); } else if (V.dairyRestraintsSetting > 1) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3884` [模板碎片, 5 词, 84 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:3899` [模板碎片, 15 词, 209 字符] ); humiliation = 1; slave.trust -= 10; slave.devotion -= 10; } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3933` [散文, 12 词, 134 字符] ); } } } break; default: App.Events.addParagraph(el, r); App.UI.DOM.appendNewElement("div", el, 
- `:3941` [模板碎片, 13 词, 157 字符] , "note"); r = []; if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3964` [模板碎片, 10 词, 139 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (random(1, 20) > suddenBirth) { r.push(
- `:3988` [模板碎片, 19 词, 195 字符] ); } } } } } else { // add extra events here (moving between jobs | after work) if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) { r.push(
- `:4137` [模板碎片, 29 词, 314 字符] ); } } } } } App.Events.addParagraph(el, r); return el; } function hyperBroodmotherBirth() { const el = document.createElement("p"); let he2; let his2; const r = []; const tempSub = getSlave(slave.subTarget); const pbw =
- `:4155` [模板碎片, 5 词, 69 字符] ; const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? 
- `:4156` [模板碎片, 23 词, 210 字符] ; if (random(1, 2) === 1) { // at assignment else in halls/etc switch (slave.assignment) { case Job.REST: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4171` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4194` [模板碎片, 10 词, 110 字符] ); } else if (slave.subTarget === -1) { if (slave.career === "a breeding bull") { r.push(
- `:4211` [模板碎片, 10 词, 110 字符] ); } else if (slave.subTarget === -1) { if (slave.career === "a breeding bull") { r.push(
- `:4229` [模板碎片, 13 词, 141 字符] ); } } break; case Job.WHORE: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4244` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4261` [模板碎片, 15 词, 166 字符] ); } } break; case Job.PUBLIC: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (pbw > 80) { r.push(
- `:4309` [模板碎片, 10 词, 145 字符] ); humiliation = 1; } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (pbw > 80) { r.push(
- `:4367` [模板碎片, 14 词, 179 字符] ); humiliation = 1; } } } break; case Job.GLORYHOLE: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4383` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4393` [模板碎片, 13 词, 142 字符] ); } } break; case Job.MILKED: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4408` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4419` [模板碎片, 13 词, 143 字符] ); } } break; case Job.FUCKTOY: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4441` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4459` [模板碎片, 13 词, 147 字符] ); } } break; case Job.CONFINEMENT: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4474` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4485` [模板碎片, 15 词, 166 字符] ); } } break; case Job.QUARTER: case Job.HOUSE: if (slave.fetish === Fetish.MINDBROKEN) { if (random(0, 1) === 1) { r.push(
- `:4532` [模板碎片, 15 词, 195 字符] ); } } break; case Job.MASTERSUITE: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (V.masterSuiteUpgradeLuxury === 1) { r.push(
- `:4570` [模板碎片, 9 词, 144 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (V.masterSuiteUpgradeLuxury === 1) { r.push(
- `:4605` [模板碎片, 13 词, 149 字符] ); } } } break; case Job.CLUB: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4616` [模板碎片, 6 词, 68 字符] ); } else if (slave.fetish === "humiliation") { r.push(
- `:4626` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4632` [模板碎片, 6 词, 68 字符] ); } else if (slave.fetish === "humiliation") { r.push(
- `:4642` [散文, 8 词, 93 字符] ); } } break; case Job.CHOICE: if (!canWalk(slave)) { r.push(
- `:4651` [模板碎片, 6 词, 75 字符] ); } else { if (slave.fetish === "humiliation") { r.push(
- `:4661` [模板碎片, 13 词, 139 字符] ); } } break; case Job.SPA: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4685` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4705` [散文, 8 词, 102 字符] ); } } } break; case Job.SCHOOL: if (!canWalk(slave)) { r.push(
- `:4721` [散文, 8 词, 86 字符] ); } break; case Job.CLASSES: if (!canWalk(slave)) { r.push(
- `:4733` [模板碎片, 15 词, 159 字符] ); } break; case Job.BROTHEL: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (pbw > 80) { r.push(
- `:4780` [模板碎片, 10 词, 145 字符] ); humiliation = 1; } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (pbw > 80) { r.push(
- `:4838` [模板碎片, 15 词, 187 字符] ); humiliation = 1; } } } break; case Job.CONCUBINE: if (slave.fetish === Fetish.MINDBROKEN) { // TODO: fill out } else { r.push(
- `:4865` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4881` [散文, 12 词, 138 字符] ); break; case Job.CLINIC: if (S.Nurse) { ({he2, his2} = getPronouns(S.Nurse).appendSuffix("2")); } r.push(
- `:4888` [散文, 7 词, 83 字符] ); if (S.Nurse) { r.push(S.Nurse.slaveName); } else { r.push(
- `:4894` [模板碎片, 10 词, 100 字符] ); break; case Job.CELLBLOCK: if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4906` [模板碎片, 11 词, 126 字符] ); } break; default: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4925` [模板碎片, 7 词, 96 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:4932` [模板碎片, 6 词, 68 字符] ); } else if (slave.fetish === "humiliation") { r.push(
- `:4947` [模板碎片, 19 词, 195 字符] ); } } } } } else { // add extra events here (moving between jobs | after work) if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) { r.push(
- `:5608` [模板碎片, 10 词, 108 字符] ); } } else if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:5614` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:5620` [模板碎片, 15 词, 187 字符] ); } } break; case Job.HEADGIRLSUITE: ({He2, he2, his2} = getPronouns(S.HeadGirl).appendSuffix("2")); if (slave.pregSource === V.HeadGirlID) { r.push(
- `:5628` [模板碎片, 5 词, 80 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:5632` [模板碎片, 10 词, 100 字符] ); } else if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:5637` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:5721` [模板碎片, 15 词, 134 字符] ); break; case Job.WARDEN: if (slave.fetish === Fetish.MINDBROKEN) { // FIXME: can Wardens be mindbroken? r.push(
- `:5876` [模板碎片, 5 词, 82 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:5889` [模板碎片, 5 词, 82 字符] ); if (slave.geneticQuirks.uterineHypersensitivity === 2) { r.push(
- `:6125` [模板碎片, 6 词, 65 字符] ); if (slave.fetish !== Fetish.MINDBROKEN) { r.push(
- `:6224` [模板碎片, 7 词, 75 字符] ); } } else if (canDoAnal(slave) && slave.mpreg === 1) { r.push(
- `:6227` [模板碎片, 7 词, 75 字符] ); } else { if (canPenetrate(V.PC) || V.PC.clit >= 3) { r.push(
- `:6249` [模板碎片, 6 词, 62 字符] ); } else if (slave.fetish === "humiliation") { r.push(
- `:6265` [模板碎片, 22 词, 231 字符] ); } else if (birthScene > 66 && slave.rivalry === 3 && isSlaveAvailable(rival) && canWalk(rival)) { ({he2, his2, him2, He2} = getPronouns(rival).appendSuffix("2")); if (slave.pregSource === rival.ID) { r.push(
- `:6334` [模板碎片, 10 词, 110 字符] ); } else if (slave.subTarget === -1) { if (slave.career === "a breeding bull") { r.push(
- `:6362` [模板碎片, 10 词, 110 字符] ); } else if (slave.subTarget === -1) { if (slave.career === "a breeding bull") { r.push(
- `:6401` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:6430` [模板碎片, 6 词, 91 字符] ); } } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:6573` [模板碎片, 15 词, 148 字符] ); break; case Job.QUARTER: case Job.HOUSE: if (slave.fetish === Fetish.MINDBROKEN) { if (birthScene > 50) { r.push(
- `:6594` [散文, 13 词, 171 字符] ); if (S.Stewardess) { r.push(S.Stewardess.slaveName); } else if (S.HeadGirl) { r.push(S.HeadGirl.slaveName); } else { r.push(
- `:6629` [模板碎片, 15 词, 195 字符] ); } } break; case Job.MASTERSUITE: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { if (V.masterSuiteUpgradeLuxury === 1) { r.push(
- `:6673` [模板碎片, 9 词, 144 字符] ); } } } else { if (slave.fetish === Fetish.MINDBROKEN) { if (V.masterSuiteUpgradeLuxury === 1) { r.push(
- `:6714` [模板碎片, 13 词, 149 字符] ); } } } break; case Job.CLUB: if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:6725` [模板碎片, 6 词, 68 字符] ); } else if (slave.fetish === "humiliation") { r.push(
- `:6752` [散文, 8 词, 93 字符] ); } } break; case Job.CHOICE: if (!canWalk(slave)) { r.push(
- `:6842` [散文, 6 词, 100 字符] ); humiliation = 1; r.push(clothingBirth()); if (S.Schoolteacher) { r.push(
- `:6852` [散文, 6 词, 100 字符] ); humiliation = 1; r.push(clothingBirth()); if (S.Schoolteacher) { r.push(
- `:6860` [散文, 8 词, 86 字符] ); } break; case Job.CLASSES: if (!canWalk(slave)) { r.push(
- `:6874` [模板碎片, 14 词, 158 字符] ); } break; case Job.BROTHEL: if (slave.fetish === Fetish.MINDBROKEN) { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:6881` [模板碎片, 6 词, 73 字符] ); } else if (birthScene > 60 && canDoAnal(slave)) { r.push(
- `:6891` [模板碎片, 6 词, 91 字符] ); } } else { if (birthScene > 80 && canDoVaginal(slave)) { r.push(
- `:6951` [散文, 12 词, 127 字符] ); cashX((100 * birthScene), "birth", slave); break; case Job.TEACHER: if (!canWalk(slave)) { r.push(
- `:7003` [模板碎片, 10 词, 100 字符] ); break; case Job.CONCUBINE: if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7026` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7071` [散文, 12 词, 117 字符] ); } break; default: App.Events.addParagraph(el, r); App.UI.DOM.appendNewElement("div", el, 
- `:7077` [模板碎片, 10 词, 114 字符] , "note"); r = []; if (!canWalk(slave)) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7087` [模板碎片, 7 词, 87 字符] ); } } else { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7114` [散文, 7 词, 68 字符] ); switch (slave.assignment) { case Job.GLORYHOLE: r.push(
- `:7187` [模板碎片, 22 词, 249 字符] ); el.append(div); V.failedElite += 100; } return el; } function clothingBirth() { const el = document.createElement("p"); const r = []; let clothesSeed = random(1, 100); let undressed = 0; const babies = slave.pregType 
- `:7201` [模板碎片, 5 词, 69 字符] ; const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? 
- `:7202` [模板碎片, 537 词, 4823 字符] ; let babyIntro; if (slave.fetish === Fetish.MINDBROKEN) { clothesSeed += 20; } if (isInduced(slave)) { clothesSeed += 90; } switch (slave.bellyAccessory) { case "a corset": clothesSeed += 15; break; case "an extreme cor
- `:7398` [模板碎片, 15 词, 141 字符] ; } if (undressed === 0 && App.Data.clothes.get(slave.clothes).exposure <= 3) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7403` [模板碎片, 8 词, 93 字符] ); if (slave.broodmother > 0) { if (slave.counter.birthsTotal === 0) { r.push(
- `:7611` [模板碎片, 11 词, 116 字符] ); } break; case "nice business attire": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7907` [模板碎片, 9 词, 111 字符] ); } } break; case "a burqa": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7925` [模板碎片, 15 词, 151 字符] ); } } break; case "a hijab and abaya": case "a niqab and abaya": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7944` [模板碎片, 10 词, 115 字符] ); } } break; case "a klan robe": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:7962` [模板碎片, 43 词, 421 字符] ); } } break; case "a military uniform": case "a red army uniform": case "a confederate army uniform": case "a hijab and blouse": case "a slutty schutzstaffel uniform": case "a dirndl": case "a biyelgee costume": case "a
- `:7989` [模板碎片, 9 词, 115 字符] ); } } break; case "battledress": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8015` [模板碎片, 11 词, 114 字符] ); } break; case "a nice maid outfit": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8058` [模板碎片, 9 词, 102 字符] ); } break; case "chains": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8070` [模板碎片, 10 词, 117 字符] ); } } break; case "shibari ropes": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8097` [模板碎片, 9 词, 102 字符] ); } break; case "a toga": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8204` [模板碎片, 10 词, 114 字符] ); } break; case "a superhero outfit": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8214` [模板碎片, 6 词, 85 字符] ); } if (slave.pregType > 30 && slave.broodmother === 0) { r.push(
- `:8223` [模板碎片, 7 词, 84 字符] ); } else if (slave.pregType > 10 && slave.broodmother === 0) { r.push(
- `:8231` [模板碎片, 7 词, 83 字符] ); } else if (slave.pregType > 4 && slave.broodmother === 0) { r.push(
- `:8308` [模板碎片, 9 词, 106 字符] ); } break; case "a monokini": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8318` [模板碎片, 6 词, 85 字符] ); } if (slave.pregType > 30 && slave.broodmother === 0) { r.push(
- `:8327` [模板碎片, 7 词, 84 字符] ); } else if (slave.pregType > 10 && slave.broodmother === 0) { r.push(
- `:8335` [模板碎片, 7 词, 83 字符] ); } else if (slave.pregType > 4 && slave.broodmother === 0) { r.push(
- `:8413` [模板碎片, 14 词, 136 字符] ); } break; case "an evening dress": case "a ball gown": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8500` [模板碎片, 10 词, 108 字符] ); } break; case "a long qipao": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8517` [模板碎片, 12 词, 142 字符] ); } } break; case "battlearmor": case "Imperial Plate": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8573` [模板碎片, 9 词, 106 字符] ); } break; case "lederhosen": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8668` [模板碎片, 13 词, 146 字符] ); } } break; case "a gothic lolita dress": case "a hanbok": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8687` [模板碎片, 10 词, 112 字符] ); } } break; case "an apron": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8705` [模板碎片, 51 词, 451 字符] ); } } break; case "a button-up shirt and panties": case "a slutty klan robe": case "a slutty pony outfit": case "a sweater and panties": case "a t-shirt and panties": case "a tank-top and panties": case "an oversized t-
- `:8733` [模板碎片, 21 词, 203 字符] ); } } break; case "a t-shirt and thong": case "a thong": case "a tube top and thong": case "a bimbo outfit": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8761` [模板碎片, 27 词, 251 字符] ); } } break; case "cutoffs": case "sport shorts and a t-shirt": case "sport shorts and a sports bra": case "a sweater and cutoffs": case "sport shorts": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8783` [模板碎片, 11 词, 124 字符] ); } } break; case "a one-piece swimsuit": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8801` [模板碎片, 10 词, 121 字符] ); } } break; case "a courtesan dress": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8814` [模板碎片, 10 词, 123 字符] ); } } break; case "a streetwear outfit": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8933` [模板碎片, 9 词, 114 字符] ); } } break; case "a babydoll": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8951` [模板碎片, 10 词, 119 字符] ); } } break; case "a baroque dress": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8969` [模板碎片, 10 词, 119 字符] ); } } break; case "a wedding dress": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:8987` [模板碎片, 12 词, 133 字符] ); } } break; case "a slutty magical girl costume": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:9000` [模板碎片, 10 词, 114 字符] ); } } break; case "slave rags": if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:9018` [模板碎片, 8 词, 104 字符] ); } } break; default: if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:9036` [模板碎片, 15 词, 144 字符] ); } } } } else if (App.Data.clothes.get(slave.clothes).exposure > 3) { if (slave.fetish === Fetish.MINDBROKEN) { r.push(
- `:9042` [模板碎片, 8 词, 93 字符] ); if (slave.broodmother > 0) { if (slave.counter.birthsTotal === 0) { r.push(
- `:9410` [散文, 7 词, 78 字符] ); } else { r.push(his); if (slave.pregType > 1) { r.push(
- `:9420` [散文, 8 词, 79 字符] ); switch (slave.clothes) { case "a slutty pony outfit": r.push(
- `:9435` [散文, 6 词, 64 字符] ); break; case "a gothic lolita dress": r.push(
- `:9441` [散文, 6 词, 64 字符] ); break; case "a slutty nurse outfit": r.push(
- `:9447` [散文, 5 词, 63 字符] ); break; case "a cheerleader outfit": r.push(

## `src/js/economyJS.js` （25 条，21669 字符）

- `:650` [模板碎片, 12 词, 149 字符] ) ); } function getIncubatorSlavesCosts() { let incubator = App.Entity.facilities.incubator; const incubatorCostBase = incubator.upgrade(
- `:670` [模板碎片, 173 词, 2400 字符] ) * App.Entity.facilities.servantsQuarters.capacity * V.facilityCost); } function getMasterSuiteCosts() { let costs = 0; if (V.masterSuitePregnancySlaveLuxuries === 1) { costs += 500; } if (V.masterSuitePregnancyFertilit
- `:746` [模板碎片, 36 词, 416 字符] )) { mercCosts *= 0.5; } costs += mercCosts; } return costs; } function getMenialRetirementCosts() { return (V.policies.retirement.menial2Citizen === 1) ? V.menials * 2 : 0; } // policy and other expenses function getRec
- `:766` [模板碎片, 187 词, 2305 字符] ) { if (V[school].subsidize === 1 && ((V.PC.dick === 0) || (V.PC.vagina === -1) || (V.PC.boobs < 300))) { costs += 1000; } } else { if (V[school].subsidize === 1) { costs += 1000; } } } return costs; } function getPolicy
- `:860` [模板碎片, 97 词, 1059 字符] : costs -= foodCost; break; } if (V.PC.geneticQuirks.fertility === 2 && V.PC.geneticQuirks.hyperFertility === 2 && V.PC.preg === 0 && (V.PC.ovaries === 1 || V.PC.mpreg === 1)) { costs += Math.trunc(foodCost * 0.5); } if 
- `:891` [模板碎片, 61 词, 597 字符] ) { costs -= foodCost; } if (V.PC.lactation > 0) { costs += foodCost * V.PC.lactation * (1 + Math.trunc(V.PC.boobs / 10000)); } if (V.PC.preg > V.PC.pregData.normalBirth / 8) { costs += foodCost * V.PC.pregType; if (V.PC
- `:922` [模板碎片, 451 词, 4991 字符] ) { costs += 500; } return costs; } function getPCDrugCosts() { const drugsCost = V.drugsCost; let costs = 0; switch (V.PC.drugs) { case Drug.ANTIAGE: costs += Math.trunc(drugsCost * 10); break; case Drug.HORMONEFEMALE: 
- `:1126` [模板碎片, 5 词, 57 字符] ) { effectiveness *= 1.1; } else if (slave.fetish === 
- `:1128` [模板碎片, 46 词, 516 字符] ) { effectiveness *= 0.9; } if (slave.relationship < -1) { effectiveness *= 1.1; } if (slave.energy < 20) { effectiveness *= 1.1; } else if (slave.energy < 40) { effectiveness *= 1.05; } if (slave.lactation > 0) { effect
- `:1148` [模板碎片, 32 词, 387 字符] ) === 1) { effectiveness *= 1.1; } if (!canMove(slave)) { effectiveness *= 0.5; } else if (!canWalk(slave)) { effectiveness *= 0.9; } if (!canSeePerfectly(slave)) { effectiveness *= 0.95; } effectiveness = Math.trunc(eff
- `:2650` [模板碎片, 43 词, 399 字符] ); return 0; } // remove fractions from the money cost = Math.trunc(cost); // Spend the money V.cash += cost; // detailed record keeping performed for slaves only const whoSlave = asSlave(who); // INCOME if (cost > 0) { 
- `:2669` [模板碎片, 31 词, 351 字符] ); } // record the slave, if available if (whoSlave) { whoSlave.lastWeeksCashIncome += cost; whoSlave.lifetimeCashIncome += cost; } } else if (cost < 0) { // EXPENSES // record the action if (typeof V.lastWeeksCashExpens
- `:2682` [模板碎片, 104 词, 901 字符] ); } // record the slave, if available if (whoSlave) { if (what === "slaveTransfer") { whoSlave.slaveCost = cost; } else if (what === "indentureRenewal") { whoSlave.slaveCost += cost; } else { // whoSlave.lastWeeksCashEx
- `:2712` [模板碎片, 171 词, 1325 字符] ); return 0; } // round the change rep = Math.trunc(rep); // INCOME // These are all scaled relative to current rep except when recording the who, to keep comparisons between slaves possible across times. This quite dras
- `:2742` [模板碎片, 18 词, 206 字符] ); } } else if (rep < 0) { // EXPENSES // record the action if (typeof V.lastWeeksRepExpenses[what] !== 'undefined') { V.lastWeeksRepExpenses[what] += rep; } else { V.lastWeeksRepErrors.push(
- `:2749` [模板碎片, 396 词, 3689 字符] ); } // record the slave, if available if (typeof who !== 'undefined' && who.ID !== SID.PC) { who.lastWeeksRepExpenses += rep; who.lifetimeRepExpenses += rep; } } // Apply the reputation change V.rep += rep; // Check if 
- `:2873` [散文, 7 词, 69 字符] s millionaires</b>`; const dissatisfaction = `and their <span class=
- `:2885` [模板碎片, 17 词, 140 字符] >some more avenues for sexual relief</span> inside your arcology`; if (V.classSatisfied[varName] === 1) { r += `. They see <span class=
- `:2899` [散文, 8 词, 144 字符] ; } if (V.sexDemandResult[varName] > 1000) { overSupply = V.sexDemandResult[varName] - 1000; V.sexDemandResult[varName] = 1000; } r += 
- `:2910` [散文, 53 词, 536 字符] ; // charge supply barriers (unreported, since it's a flat amount that you were told when you enacted the policy) const supplyCosts = [0, 1000, 5000, 20000, 60000]; cashX(forceNeg(supplyCosts[V.sexSupplyBarriers[varName]
- `:2920` [散文, 10 词, 136 字符] ; cashX(subsidyCost, "subsidiesAndBarriers"); // warn about conflicting policies if (V.sexSupplyBarriers[varName] > 0) { r += 
- `:2927` [模板碎片, 59 词, 627 字符] ; } return r; }; /** * @param {boolean} short * @returns {DocumentFragment} */ globalThis.ownershipReport = function(short) { const fragment = new DocumentFragment(); const ownership = V.arcologies[0].ownership; const mi
- `:2957` [模板碎片, 6 词, 69 字符] ); if (V.assistant.power >= 1 && ownership < 100) { span.append(
- `:2959` [散文, 13 词, 113 字符] ); } fragment.append("(", span, ")"); } else { fragment.append("You own ", App.UI.DOM.makeElement("span", 
- `:2964` [散文, 10 词, 87 字符] ); if (minority > 0) { fragment.append("against ", App.UI.DOM.makeElement("span", 

## `src/js/extendedFamilyModeJS.js` （2 条，1901 字符）

- `:178` [模板碎片, 200 词, 1679 字符] s old master ); }; /** Returns true if the father of slave is a specific, unique character (current or former slave, or the PC) * @param {MinRelative} slave * @returns {boolean} */ globalThis.specificDad = function(slave
- `:229` [模板碎片, 26 词, 222 字符] s selfcest) } else if (slave1.mother === slave2.father && slave1.father === slave2.mother && specificMom(slave1) && specificDad(slave1) && slave1.mother !== slave1.father) { return 2; // both parents are shared but they

## `src/js/health.js` （2 条，540 字符）

- `:195` [散文, 16 词, 122 字符] ll compensate condition for it H.condition += excess; } else if (H.longDamage < 50) { // As long as long damage doesn
- `:197` [散文, 46 词, 418 字符] ll compensate by improving shortDamage and condition if (H.shortDamage - Math.ceil(excess / 2) > 0) { H.shortDamage -= Math.ceil(excess / 2); H.condition += Math.ceil(excess / 2); } else { excess -= H.shortDamage; H.shor

## `src/js/itemAvailability.js` （1 条，403 字符）

- `:79` [模板碎片, 59 词, 403 字符] t use the item. return slaveResults; } return false; } /** * @param {object} item * @param {string} [category="clothes"] that item is in clothing, collar, etc * @param {FC.SlaveState} [slave] * @returns {boolean|string} 

## `src/js/modification.js` （4 条，952 字符）

- `:457` [模板碎片, 76 词, 694 字符] ); } } slave.piercing[location].weight = weight; return r.join(" "); }; /** * Adds a tattoo to a slave. * @param {FC.SlaveState} slave * @param {string} location * @param {string|number} design (0 removes) * @param {bool
- `:485` [模板碎片, 7 词, 66 字符] ); } else if (slave.fetish === Fetish.SUBMISSIVE) { r.push(
- `:487` [模板碎片, 6 词, 62 字符] ); } else if (slave.fetish === "humiliation") { r.push(
- `:529` [模板碎片, 11 词, 130 字符] ); } } if (slave.fetishKnown && slave.fetish === "buttslut") { switch (design) { case "bleached": r.push(

## `src/js/originTranslations.js` （14 条，1093 字符）

- `:3` [散文, 14 词, 87 字符] You acquired $him in the last stages of your career as a successful venture capitalist.
- `:4` [散文, 8 词, 55 字符] You bought $him from the prestigious Hippolyta Academy.
- `:5` [散文, 16 词, 82 字符] $He chose to be a slave because the romanticized view of it $he had turns $him on.
- `:6` [散文, 15 词, 91 字符] You bought $him from the kidnappers' slave market, so $he was probably forced into slavery.
- `:8` [散文, 17 词, 91 字符] $He was raised to be a slave, since $he was mistakenly thought to be from good slave stock.
- `:9` [散文, 14 词, 85 字符] You purchased $his life at a prison sale. $He was locked away for child prostitution.
- `:10` [散文, 14 词, 92 字符] You took over $his indenture after $he launched a legal complaint against an abusive master.
- `:11` [散文, 18 词, 93 字符] $He was the private slave of a con artist cult leader before he had to abandon $him and flee.
- `:12` [散文, 19 词, 109 字符] $He offered $himself to you for enslavement because $he was swept up in the romanticism of a revival of Rome.
- `:13` [散文, 13 词, 73 字符] $He is your share of a raid on an illegal laboratory by your mercenaries.
- `:14` [散文, 9 词, 56 字符] You bought $him from the underage raiders' slave market.
- `:16` [散文, 8 词, 49 字符] $He was enslaved and trained by your corporation.
- `:17` [散文, 10 词, 57 字符] $He was enslaved after you called in $his business debts.
- `:18` [散文, 12 词, 73 字符] You acquired $him along with $his mother when the family business failed.

## `src/js/porn.js` （6 条，1172 字符）

- `:743` [模板碎片, 60 词, 481 字符] s the best we could come up with??? */ // eslint-disable-next-line jsdoc/require-jsdoc valid: function(slave) { return slave.sexualQuirk === "perverted"; }, // eslint-disable-next-line jsdoc/require-jsdoc uiName: functio
- `:756` [散文, 12 词, 97 字符]  pleasure", prestigeDesc3: "Millions are intimately familiar with $his devotion to $his partners
- `:763` [模板碎片, 18 词, 160 字符] ; }, // eslint-disable-next-line jsdoc/require-jsdoc uiName: function() { return capFirstChar(this.focusName); } }; App.Porn.Genre.unflinching = { fameVar: 
- `:781` [模板碎片, 18 词, 158 字符] ; }, // eslint-disable-next-line jsdoc/require-jsdoc uiName: function() { return capFirstChar(this.focusName); } }; App.Porn.Genre.sizeQueen = { fameVar: 
- `:799` [模板碎片, 24 词, 200 字符] ; }, // eslint-disable-next-line jsdoc/require-jsdoc uiName: function() { return capFirstChar(this.focusName); } }; /* Generic porn - leave this entry last */ App.Porn.Genre.general = { fameVar: 
- `:821` [散文, 9 词, 76 字符] ; } }; /** * Returns a given genre by its fame name. * @param {PornGenre[

## `src/js/pregJS.js` （2 条，11928 字符）

- `:30` [模板碎片, 791 词, 10445 字符] s always 1. let fertilityStack = 0; // adds an increasing bonus roll for stacked fertility drugs let wombCapacity = Math.floor(actor.pregAdaptation / 15); // Used for gene mods let minFertStack = 0; // reproduction formu
- `:474` [模板碎片, 130 词, 1483 字符] s their thing? } if (mother.eggType !== father.ballType) { // Special case for fantasy races to create half-breeds. chance -= 20; } if (random(0, 99) < chance) { if (mother.mpreg === hole || hole === 2) { if (mother.preg

## `src/js/sexActsJS.js` （1 条，385 字符）

- `:644` [散文, 45 词, 385 字符] ) { // someday we may track "slaves" and "assistant" recordWeeklyActs(slave1, slave2, act1, count); } else { actX(slave2, act2, count); addPartner(slave1, slave2); recordWeeklyActs(slave1, slave2.ID, act1, count); record

## `src/js/slaveCostJS.js` （4 条，694 字符）

- `:1482` [散文, 6 词, 76 字符] )) { adjustBeauty("Purity", 2); } } else if (arcologyInfo.fsActive(
- `:1497` [散文, 5 词, 63 字符] )) { physiquePass = 1; } else if (arcologyInfo.fsActive(
- `:1499` [模板碎片, 29 词, 317 字符] )) { /* no muscle malus for muscle loving societies */ if (arcology.FSPhysicalIdealistStrongFat === 1 && slave.weight <= 30) { /* reduced weight malus for fat loving societies */ physiquePass = 1; } else if (slave.weight
- `:1813` [散文, 22 词, 238 字符] ; for (const signStep of signSteps) { if (value > signStep) { signs += "+"; } else { break; } } App.UI.DOM.appendNewElement("div", gridDiv, signs, classNames); } else { let signs = 

## `src/js/slaveHistoryGraph.js` （8 条，3898 字符）

- `:19` [模板碎片, 70 词, 692 字符]  ); const tabBar = new App.UI.Tabs.TabBar("SlaveHistoryGraph"); const f = new DocumentFragment(); tabBar.customNode = f; for (const plotKey of plotKeys) { if (plotKey === "income") { tabBar.addTab(plotKey, plotKey, plotD
- `:47` [模板碎片, 79 词, 814 字符] ); const plotWidth = 800; const plotHeight = 450; const canvas = App.UI.DOM.createCanvas(800, 450); const leftPlotMargin = 50; const rightPlotMargin = 75; const innerPlotMargin = 50; container.appendChild(canvas); const 
- `:69` [散文, 20 词, 164 字符] ); ctx.clearRect(0, 0, plotWidth, plotHeight); // set the font height,cannot access parent ctx.font = "16px/1 Helmet,Freesans,sans-serif"; ctx.fillStyle = 
- `:74` [模板碎片, 69 词, 711 字符] ; // Calculate min and max values for y-axis let minVal = Math.min(...values); if (negValues) { minVal = Math.min(minVal, ...negValues); } const axisMinInc = 20; const minAxis = (Math.floor((minVal -1) / axisMinInc)) * a
- `:111` [模板碎片, 42 词, 430 字符] ; ctx.setLineDash([5, 15]); const botAxisMark = Math.round((minVal-1) / axisMinInc) * axisMaxInc; const yBotPos = 350 - (botAxisMark - minAxis) * yScale; ctx.beginPath(); ctx.moveTo(leftPlotMargin, yBotPos); ctx.lineTo(p
- `:130` [散文, 10 词, 82 字符] , 10, yZeroPos); } // Set white color for lines and text ctx.strokeStyle = 
- `:135` [模板碎片, 62 词, 660 字符] ; ctx.setLineDash([]); // Draw Box Border Over any tracing lines ctx.beginPath(); ctx.moveTo(leftPlotMargin, 350); ctx.lineTo(plotWidth - rightPlotMargin, 350); ctx.lineTo(plotWidth - rightPlotMargin, 50); ctx.lineTo(lef
- `:162` [模板碎片, 34 词, 345 字符] ; ctx.fillText(textKey, 100, 30); for (let i = 0; i < values.length; i++) { const xPos = innerPlotMargin + leftPlotMargin - 10 + i * xStep; const yPos = 350 - (values[i] - minAxis) * yScale; ctx.fillText(values[i].toStri

## `src/js/slaveListing.js` （1 条，69 字符）

- `:1126` [模板碎片, 6 词, 69 字符] : unfilteredIDs = getSlaves().map(s => s.ID); break; case 

## `src/js/slaveSummaryHelpers.js` （15 条，9697 字符）

- `:341` [模板碎片, 447 词, 4695 字符] ), cssClassName); } else if (slave.relationship === -2) { makeSpan(block, bits.emotionBind, cssClassName); } else if (slave.relationship === -1) { makeSpan(block, bits.emotionSlut, cssClassName); } if (block.textContent.
- `:520` [模板碎片, 11 词, 110 字符] , ["cyan", "strong"]); } else if (slave.chem <= 15 && slave.assignment === Job.CLINIC) { makeSpan(c, 
- `:522` [模板碎片, 18 词, 215 字符] , ["green", "strong"]); } } } /** * @param {FC.SlaveState} slave * @param {Node} c * @returns {void} */ function shortIllness(slave, c) { if (slave.health.illness > 2) { makeSpan(c, 
- `:534` [散文, 12 词, 108 字符] , ["red", "strong"], true, slave.health.illness); } else if (slave.health.illness > 0) { makeSpan(c, 
- `:536` [模板碎片, 56 词, 600 字符] , ["yellow", "strong"], true, slave.health.illness); } } /** * @param {FC.SlaveState} slave * @param {Node} c * @returns {void} */ function shortTired(slave, c) { helpers.makeRatedStyledSpan(c, data.short.health.tirednes
- `:558` [模板碎片, 10 词, 98 字符] , "cyan"); } else if (slave.chem <= 15 && slave.assignment === Job.CLINIC) { makeSpan(c, 
- `:560` [模板碎片, 57 词, 627 字符] , "green"); } } } /** * @param {FC.SlaveState} slave * @param {Node} c * @returns {void} */ function longIllness(slave, c) { makeRatedStyledSpan(c, data.long.health.illness, slave.health.illness, 0, true); } /** * @param
- `:590` [模板碎片, 66 词, 461 字符]  : App.Ratings.numeric(data.long.body.age, slave.actualAge), style, true); /* ** No NCS, then do the standard, However because of the wrinkles of Incubators, as long as visual age is greater ** than or equal to physical 
- `:597` [模板碎片, 8 词, 88 字符] , style, true); } if (slave.visualAge !== slave.physicalAge) { makeSpan(c, 
- `:612` [模板碎片, 40 词, 407 字符] , style, true); } if (slave.geneMods.NCS === 1) { makeSpan(c, "NCS", "orange", true); } if (slave.geneMods.immortality === 1) { makeSpan(c, "Immortal", "orange", true); } } /** * @param {FC.SlaveState} slave * @param {No
- `:805` [模板碎片, 6 词, 76 字符] ; } if (slave.visualAge !== slave.physicalAge) { r.textContent += 
- `:982` [模板碎片, 186 词, 2001 字符] , intelligenceRating.style, true, intelligence); } /** * @param {FC.SlaveState} slave * @param {Node} c * @returns {void} */ function shortSkills(slave, c) { const sd = data.short.skills; let SSkills = (slave.skill.anal 
- `:1415` [散文, 7 词, 84 字符] , "yellow"); break; case "abusive": case "malicious": makeSpan(c, 
- `:1422` [散文, 5 词, 65 字符] , "yellow"); break; case "neglectful": makeSpan(c, 
- `:1425` [散文, 5 词, 62 字符] , "yellow"); break; case "breeder": makeSpan(c, 

## `src/js/states/001-GenePoolRecord.js` （1 条，692 字符）

- `:100` [模板碎片, 82 词, 692 字符] `); } } } } }; // strip the record down to a valid GenePoolRecord stripKeys(record, new App.Entity.GenePoolRecord()); // remove all default keys from GenePoolRecord removeDefaults(record, V.genePoolDefaults); }; /** * Ad

## `src/js/utilsArcology.js` （7 条，465 字符）

- `:219` [模板碎片, 7 词, 69 字符] )) { return RevivalSociety.ANTEBELLUM; } else if (this.fsActive(
- `:221` [模板碎片, 7 词, 66 字符] )) { return RevivalSociety.ARABIAN; } else if (this.fsActive(
- `:223` [模板碎片, 7 词, 64 字符] )) { return RevivalSociety.AZTEC; } else if (this.fsActive(
- `:225` [模板碎片, 7 词, 66 字符] )) { return RevivalSociety.CHINESE; } else if (this.fsActive(
- `:227` [模板碎片, 7 词, 62 字符] )) { return RevivalSociety.EDO; } else if (this.fsActive(
- `:229` [模板碎片, 7 词, 67 字符] )) { return RevivalSociety.EGYPTIAN; } else if (this.fsActive(
- `:231` [模板碎片, 8 词, 71 字符] )) { return RevivalSociety.NEO_IMPERIAL; } else if (this.fsActive(

## `src/js/utilsAssessSlave.js` （1 条，2469 字符）

- `:101` [模板碎片, 249 词, 2469 字符]  && slave.vagina >= 0)))) ? 3 : clothes.exposure; }; /** * @param {FC.HumanState} slave * @returns {boolean} */ globalThis.canImproveIntelligence = function(slave) { let origIntel = getGenePoolRecord(slave)?.intelligence

## `src/js/utilsDOM.js` （2 条，1714 字符）

- `:23` [模板碎片, 103 词, 949 字符] ) { let res = document.createElement(elementType); res.setAttribute("data-passage", passage); res.onclick = (ev) => { ev.preventDefault(); if (handler) { handler(); } Engine.play(passage); }; if (tooltip) { res.title = t
- `:60` [模板碎片, 85 词, 765 字符] ) { SugarCube.Engine.play(passage); } }; return res; }; /** * Creates a markup for a SugarCube link which executes given function with given arguments * * @template {function(...any):void} F * @param {string} linkText li

## `src/js/utilsMisc.js` （4 条，1143 字符）

- `:706` [模板碎片, 97 词, 697 字符] ; } return gender; }; /** * Makes sure a given options object conforms to a given specification * @param {any} options The options to be sanitized. Will throw an error if it is not null, undefined, or an object * @param 
- `:720` [模板碎片, 7 词, 64 字符] ); } if (typeof defaultOptions !== 'object') { throw new Error(
- `:721` [散文, 35 词, 325 字符] ); } for (const key of Object.getOwnPropertyNames(defaultOptions)) { options[key] = options[key] ?? clone(defaultOptions[key]); } // Add missing properties to options if (errorOnUnknownKeys) { for (const key of Object.ge
- `:730` [散文, 7 词, 57 字符] t exist in defaultOptions`); } } // If the key doesn

## `src/js/utilsPC.js` （125 条，24538 字符）

- `:21` [模板碎片, 32 词, 287 字符] ; } }; /** * Helper function returning slave's title for PC in situations where getWrittenTitle() is inappropriate * @returns {string} */ globalThis.properMaster = function() { const PC = V.PC; if (PC.customTitle) { retu
- `:36` [模板碎片, 17 词, 197 字符] ; } }; /** * @returns {string} */ globalThis.PlayerName = function() { const names = V.PC.slaveSurname ? [V.PC.slaveName, V.PC.slaveSurname] : [V.PC.slaveName]; if ((V.surnameOrder !== 1 && [
- `:45` [模板碎片, 9 词, 100 字符] ].includes(V.PC.nationality)) || (V.surnameOrder === 2)) { names.reverse(); } return names.join(
- `:103` [模板碎片, 9 词, 104 字符] ); } if (V.plot === 1) { if (V.invasionVictory === 3) { if (V.PC.title === 1) { titles.push(
- `:111` [模板碎片, 5 词, 63 字符] ); } } else if (V.invasionVictory === 2) { titles.push(
- `:117` [模板碎片, 8 词, 87 字符] ); } else if (V.daughtersVictory === 2) { if (V.PC.title === 1) { titles.push(
- `:122` [模板碎片, 16 词, 149 字符] ); } } } if (V.SF.Toggle && V.SF.FS.Tension > 100) { switch (App.Mods.SF.fsIntegration.crisis()[1]) { case 'MIGRATION': titles.push(
- `:145` [模板碎片, 5 词, 78 字符] ); break; } } if (V.mercenaries >= 5) { if (V.mercenariesTitle === 
- `:167` [模板碎片, 7 词, 75 字符] ); } if (V.dispensary === 1) { if (V.PC.title === 1) { titles.push(
- `:174` [散文, 6 词, 88 字符] ); } } if (V.arcologies[0].FSSupremacist >= V.FSLockinLevel * 0.9) { titles.push(
- `:179` [散文, 7 词, 87 字符] ); } else if (V.arcologies[0].FSSupremacist >= V.FSLockinLevel * 0.6) { titles.push(
- `:181` [散文, 7 词, 87 字符] ); } else if (V.arcologies[0].FSSupremacist >= V.FSLockinLevel * 0.3) { titles.push(
- `:183` [散文, 6 词, 87 字符] ); } if (V.arcologies[0].FSSubjugationist >= V.FSLockinLevel * 0.9) { titles.push(
- `:187` [散文, 7 词, 90 字符] ); } else if (V.arcologies[0].FSSubjugationist >= V.FSLockinLevel * 0.6) { titles.push(
- `:189` [散文, 7 词, 90 字符] ); } else if (V.arcologies[0].FSSubjugationist >= V.FSLockinLevel * 0.3) { titles.push(
- `:191` [散文, 6 词, 89 字符] ); } if (V.arcologies[0].FSGenderRadicalist >= V.FSLockinLevel * 0.9) { titles.push(
- `:195` [散文, 7 词, 92 字符] ); } else if (V.arcologies[0].FSGenderRadicalist >= V.FSLockinLevel * 0.6) { titles.push(
- `:197` [模板碎片, 10 词, 119 字符] ); } else if (V.arcologies[0].FSGenderRadicalist >= V.FSLockinLevel * 0.3) { if (V.PC.title === 1) { titles.push(
- `:202` [模板碎片, 9 词, 124 字符] ); } } if (V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:210` [散文, 7 词, 100 字符] ); } } else if (V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.6) { titles.push(
- `:213` [散文, 7 词, 96 字符] ); } else if (V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.3) { titles.push(
- `:215` [模板碎片, 9 词, 111 字符] ); } if (V.arcologies[0].FSPaternalist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:222` [模板碎片, 10 词, 118 字符] ); } } else if (V.arcologies[0].FSPaternalist >= V.FSLockinLevel * 0.6) { if (V.PC.title === 1) { titles.push(
- `:228` [散文, 7 词, 91 字符] ); } } else if (V.arcologies[0].FSPaternalist >= V.FSLockinLevel * 0.3) { titles.push(
- `:231` [散文, 6 词, 90 字符] ); } if (V.arcologies[0].FSRepopulationFocus >= V.FSLockinLevel * 0.9) { titles.push(
- `:235` [散文, 7 词, 93 字符] ); } else if (V.arcologies[0].FSRepopulationFocus >= V.FSLockinLevel * 0.6) { titles.push(
- `:237` [散文, 7 词, 93 字符] ); } else if (V.arcologies[0].FSRepopulationFocus >= V.FSLockinLevel * 0.3) { titles.push(
- `:239` [散文, 6 词, 87 字符] ); } if (V.arcologies[0].FSDegradationist >= V.FSLockinLevel * 0.9) { titles.push(
- `:243` [散文, 7 词, 90 字符] ); } else if (V.arcologies[0].FSDegradationist >= V.FSLockinLevel * 0.6) { titles.push(
- `:245` [散文, 7 词, 90 字符] ); } else if (V.arcologies[0].FSDegradationist >= V.FSLockinLevel * 0.3) { titles.push(
- `:247` [散文, 6 词, 95 字符] ); } if (V.arcologies[0].FSIntellectualDependency >= V.FSLockinLevel * 0.9) { titles.push(
- `:251` [散文, 7 词, 98 字符] ); } else if (V.arcologies[0].FSIntellectualDependency >= V.FSLockinLevel * 0.6) { titles.push(
- `:253` [散文, 7 词, 98 字符] ); } else if (V.arcologies[0].FSIntellectualDependency >= V.FSLockinLevel * 0.3) { titles.push(
- `:255` [散文, 6 词, 93 字符] ); } if (V.arcologies[0].FSSlaveProfessionalism >= V.FSLockinLevel * 0.9) { titles.push(
- `:259` [散文, 7 词, 96 字符] ); } else if (V.arcologies[0].FSSlaveProfessionalism >= V.FSLockinLevel * 0.6) { titles.push(
- `:261` [散文, 7 词, 96 字符] ); } else if (V.arcologies[0].FSSlaveProfessionalism >= V.FSLockinLevel * 0.3) { titles.push(
- `:263` [散文, 6 词, 83 字符] ); } if (V.arcologies[0].FSBodyPurist >= V.FSLockinLevel * 0.9) { titles.push(
- `:267` [散文, 7 词, 86 字符] ); } else if (V.arcologies[0].FSBodyPurist >= V.FSLockinLevel * 0.6) { titles.push(
- `:269` [散文, 7 词, 86 字符] ); } else if (V.arcologies[0].FSBodyPurist >= V.FSLockinLevel * 0.3) { titles.push(
- `:271` [散文, 6 词, 90 字符] ); } if (V.arcologies[0].FSAssetExpansionist >= V.FSLockinLevel * 0.9) { titles.push(
- `:275` [散文, 7 词, 93 字符] ); } else if (V.arcologies[0].FSAssetExpansionist >= V.FSLockinLevel * 0.6) { titles.push(
- `:277` [模板碎片, 10 词, 120 字符] ); } else if (V.arcologies[0].FSAssetExpansionist >= V.FSLockinLevel * 0.3) { if (V.PC.title === 1) { titles.push(
- `:282` [模板碎片, 9 词, 127 字符] ); } } if (V.arcologies[0].FSStatuesqueGlorification >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:290` [散文, 7 词, 103 字符] ); } } else if (V.arcologies[0].FSStatuesqueGlorification >= V.FSLockinLevel * 0.6) { titles.push(
- `:293` [散文, 7 词, 99 字符] ); } else if (V.arcologies[0].FSStatuesqueGlorification >= V.FSLockinLevel * 0.3) { titles.push(
- `:295` [散文, 6 词, 89 字符] ); } if (V.arcologies[0].FSPetiteAdmiration >= V.FSLockinLevel * 0.9) { titles.push(
- `:299` [散文, 7 词, 92 字符] ); } else if (V.arcologies[0].FSPetiteAdmiration >= V.FSLockinLevel * 0.6) { titles.push(
- `:301` [散文, 7 词, 92 字符] ); } else if (V.arcologies[0].FSPetiteAdmiration >= V.FSLockinLevel * 0.3) { titles.push(
- `:303` [模板碎片, 9 词, 111 字符] ); } if (V.arcologies[0].FSPastoralist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:310` [散文, 7 词, 91 字符] ); } } else if (V.arcologies[0].FSPastoralist >= V.FSLockinLevel * 0.6) { titles.push(
- `:313` [散文, 7 词, 87 字符] ); } else if (V.arcologies[0].FSPastoralist >= V.FSLockinLevel * 0.3) { titles.push(
- `:315` [散文, 6 词, 89 字符] ); } if (V.arcologies[0].FSPhysicalIdealist >= V.FSLockinLevel * 0.9) { titles.push(
- `:319` [模板碎片, 10 词, 119 字符] ); } else if (V.arcologies[0].FSPhysicalIdealist >= V.FSLockinLevel * 0.6) { if (V.PC.title === 1) { titles.push(
- `:324` [散文, 7 词, 96 字符] ); } } else if (V.arcologies[0].FSPhysicalIdealist >= V.FSLockinLevel * 0.3) { titles.push(
- `:327` [模板碎片, 9 词, 119 字符] ); } if (V.arcologies[0].FSHedonisticDecadence >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:334` [散文, 7 词, 99 字符] ); } } else if (V.arcologies[0].FSHedonisticDecadence >= V.FSLockinLevel * 0.6) { titles.push(
- `:337` [散文, 7 词, 95 字符] ); } else if (V.arcologies[0].FSHedonisticDecadence >= V.FSLockinLevel * 0.3) { titles.push(
- `:339` [散文, 6 词, 96 字符] ); } if (V.arcologies[0].FSMaturityPreferentialist >= V.FSLockinLevel * 0.9) { titles.push(
- `:343` [散文, 7 词, 99 字符] ); } else if (V.arcologies[0].FSMaturityPreferentialist >= V.FSLockinLevel * 0.6) { titles.push(
- `:345` [模板碎片, 10 词, 126 字符] ); } else if (V.arcologies[0].FSMaturityPreferentialist >= V.FSLockinLevel * 0.3) { if (V.PC.title === 1) { titles.push(
- `:350` [散文, 6 词, 97 字符] ); } } if (V.arcologies[0].FSYouthPreferentialist >= V.FSLockinLevel * 0.9) { titles.push(
- `:355` [散文, 7 词, 96 字符] ); } else if (V.arcologies[0].FSYouthPreferentialist >= V.FSLockinLevel * 0.6) { titles.push(
- `:357` [散文, 7 词, 96 字符] ); } else if (V.arcologies[0].FSYouthPreferentialist >= V.FSLockinLevel * 0.3) { titles.push(
- `:359` [模板碎片, 5 词, 75 字符] ); } if (V.arcologies[0].FSChattelReligionistLaw === 1) { titles.push(
- `:363` [散文, 7 词, 94 字符] ); } else if (V.arcologies[0].FSChattelReligionist >= V.FSLockinLevel * 0.9) { titles.push(
- `:365` [散文, 7 词, 94 字符] ); } else if (V.arcologies[0].FSChattelReligionist >= V.FSLockinLevel * 0.6) { titles.push(
- `:367` [散文, 7 词, 94 字符] ); } else if (V.arcologies[0].FSChattelReligionist >= V.FSLockinLevel * 0.3) { titles.push(
- `:369` [散文, 6 词, 88 字符] ); } if (V.arcologies[0].FSRomanRevivalist >= V.FSLockinLevel * 0.9) { titles.push(
- `:373` [散文, 7 词, 91 字符] ); } else if (V.arcologies[0].FSRomanRevivalist >= V.FSLockinLevel * 0.6) { titles.push(
- `:375` [散文, 7 词, 91 字符] ); } else if (V.arcologies[0].FSRomanRevivalist >= V.FSLockinLevel * 0.3) { titles.push(
- `:377` [模板碎片, 9 词, 114 字符] ); } if (V.arcologies[0].FSNeoImperialist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:384` [模板碎片, 10 词, 121 字符] ); } } else if (V.arcologies[0].FSNeoImperialist >= V.FSLockinLevel * 0.6) { if (V.PC.title === 1) { titles.push(
- `:390` [模板碎片, 10 词, 121 字符] ); } } else if (V.arcologies[0].FSNeoImperialist >= V.FSLockinLevel * 0.3) { if (V.PC.title === 1) { titles.push(
- `:396` [散文, 6 词, 92 字符] ); } } if (V.arcologies[0].FSAztecRevivalist >= V.FSLockinLevel * 0.9) { titles.push(
- `:401` [散文, 7 词, 91 字符] ); } else if (V.arcologies[0].FSAztecRevivalist >= V.FSLockinLevel * 0.6) { titles.push(
- `:403` [散文, 7 词, 91 字符] ); } else if (V.arcologies[0].FSAztecRevivalist >= V.FSLockinLevel * 0.3) { titles.push(
- `:405` [模板碎片, 9 词, 118 字符] ); } if (V.arcologies[0].FSEgyptianRevivalist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:412` [散文, 7 词, 98 字符] ); } } else if (V.arcologies[0].FSEgyptianRevivalist >= V.FSLockinLevel * 0.6) { titles.push(
- `:415` [模板碎片, 10 词, 121 字符] ); } else if (V.arcologies[0].FSEgyptianRevivalist >= V.FSLockinLevel * 0.3) { if (V.PC.title === 1) { titles.push(
- `:420` [模板碎片, 9 词, 117 字符] ); } } if (V.arcologies[0].FSEdoRevivalist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:428` [散文, 7 词, 93 字符] ); } } else if (V.arcologies[0].FSEdoRevivalist >= V.FSLockinLevel * 0.6) { titles.push(
- `:431` [散文, 7 词, 89 字符] ); } else if (V.arcologies[0].FSEdoRevivalist >= V.FSLockinLevel * 0.3) { titles.push(
- `:433` [模板碎片, 9 词, 117 字符] ); } if (V.arcologies[0].FSArabianRevivalist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:440` [模板碎片, 10 词, 124 字符] ); } } else if (V.arcologies[0].FSArabianRevivalist >= V.FSLockinLevel * 0.6) { if (V.PC.title === 1) { titles.push(
- `:446` [散文, 7 词, 97 字符] ); } } else if (V.arcologies[0].FSArabianRevivalist >= V.FSLockinLevel * 0.3) { titles.push(
- `:449` [模板碎片, 9 词, 117 字符] ); } if (V.arcologies[0].FSChineseRevivalist >= V.FSLockinLevel * 0.9) { if (V.PC.title === 1) { titles.push(
- `:456` [模板碎片, 10 词, 124 字符] ); } } else if (V.arcologies[0].FSChineseRevivalist >= V.FSLockinLevel * 0.6) { if (V.PC.title === 1) { titles.push(
- `:462` [模板碎片, 10 词, 124 字符] ); } } else if (V.arcologies[0].FSChineseRevivalist >= V.FSLockinLevel * 0.3) { if (V.PC.title === 1) { titles.push(
- `:485` [散文, 7 词, 75 字符] ); } } if (facilities.club.employeesIDs().size >= 15) { titles.push(
- `:490` [散文, 7 词, 71 字符] ); } if (facilities.dairy.employeesIDs().size >= 15) { titles.push(
- `:493` [模板碎片, 8 词, 80 字符] ); } if (cumSlaves().length >= 15) { if (V.PC.title === 1) { titles.push(
- `:499` [模板碎片, 10 词, 113 字符] ); } } if (facilities.servantsQuarters.employeesIDs().size >= 15) { if (V.PC.title === 1) { titles.push(
- `:506` [模板碎片, 10 词, 107 字符] ); } } if (facilities.schoolroom.employeesIDs().size >= 10) { if (V.PC.title === 1) { titles.push(
- `:513` [散文, 7 词, 73 字符] ); } } if (facilities.spa.employeesIDs().size >= 10) { titles.push(
- `:517` [散文, 7 词, 72 字符] ); } if (facilities.arcade.employeesIDs().size >= 15) { titles.push(
- `:544` [模板碎片, 9 词, 85 字符] ); } else if (V.TFS.schoolPresent === 1) { if (V.PC.title === 1) { titles.push(
- `:549` [模板碎片, 7 词, 78 字符] ); } } if (slaveCount() > 50) { if (V.PC.title === 1) { titles.push(
- `:566` [散文, 9 词, 98 字符] ); } const corpValue = App.Corporate.calculateValue(); if (corpValue > 500000) { titles.push(
- `:574` [模板碎片, 8 词, 73 字符] ); } else if (corpValue > 0) { if (V.PC.title === 1) { titles.push(
- `:600` [模板碎片, 54 词, 548 字符] ); } return toSentence(titles); }; /** * @param {string|Array<string>} input * @param {number} [increase=1] * @returns {string} */ globalThis.IncreasePCSkills = function(input, increase = 1) { if (Array.isArray(input)) {
- `:650` [模板碎片, 60 词, 578 字符] ) { // consider if the player should be able to ignore contractions return true; } else if (actor.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20) && !workingFromBed) { return true; } els
- `:658` [模板碎片, 750 词, 7461 字符] )) { return true; } return false; }; /** Returns if the player is able to move via wheelchair. * Consider moving this to encompass slaves in the future. * Ridiculously far future proofing. * @param {FC.PlayerState} actor
- `:972` [模板碎片, 6 词, 60 字符] ; } return r; } else if (isHindered(actor)) { return 
- `:978` [模板碎片, 35 词, 283 字符] ; } }; /** Returns if the player can eat solid food. * Consider moving this to encompass slaves in the future. * @param {FC.PlayerState} actor * @returns {boolean} */ globalThis.canEatFood = function(actor) { if (!actor)
- `:990` [模板碎片, 74 词, 562 字符] ) { return false; } else if (actor.mpreg > 0) { return false; } else if (actor.cervixImplant >= 2) { return false; } return true; }; /** Returns if the player is thinking with their genitals. * Mainly for use in events a
- `:1008` [模板碎片, 9 词, 94 字符] )) { return false; } else { return true; } } return false; }; /** * Param takes 
- `:1037` [模板碎片, 27 词, 209 字符] ]; const careerGroups = Array.from(App.Data.player.career.values()); for (const grp of careerGroups) { for (const tier of tiers) { if (grp[tier] === career) { return tier; } } } console.log(`
- `:1047` [模板碎片, 38 词, 321 字符] ; }; /** Identifies which category the PC's career is in * @param {string} [career] * @returns {string} */ globalThis.PCCareerCategory = function(career = V.PC.career) { for (const [category, group] of App.Data.player.ca
- `:1069` [散文, 8 词, 72 字符] , escape = false) { let targets = []; let virgins = []; let result = 
- `:1082` [模板碎片, 7 词, 69 字符]  && targets.length === 0)) { if (V.PC.anus >= 0) { targets.push(
- `:1086` [模板碎片, 11 词, 113 字符] ); } } } if (targets.length === 0) { return result; } else if (targets.length === 2) { if (holes === 
- `:1120` [模板碎片, 26 词, 197 字符] ) { return true; // if argument is passed, it is a slave and toyHole is dick } else if (V.policies.sexualOpenness === 1) { return true; // penetrative campaign } else if (V.PC.drugs.includes(
- `:1124` [模板碎片, 16 词, 121 字符] )) { return true; // PC wants to be pregnant, even if not fertile } else if ( getSlaves().filter(s => s.toyHole === 
- `:1127` [模板碎片, 8 词, 97 字符] ).size * 4 > getSlaves().filter(s => s.dick > 0).size || getSlaves().filter(s => s.toyHole === 
- `:1128` [模板碎片, 5 词, 70 字符] ).size * 10 > slaveCount() || getSlaves().filter(s => s.toyHole === 
- `:1190` [模板碎片, 38 词, 336 字符] ) && result.weakness > 0) { result.weakness = 1 + Math.round((result.weakness - 1) * 0.5); // weakness is not as devastating as other bad rumors. if (result.penetrative + result.birth > 20) { result.weakness = Math.round
- `:1196` [模板碎片, 78 词, 830 字符]  ? result.penetrative + result.birth + result.weakness : result[rumorType]; }; /** Records possible harmful rumors about the player. */ globalThis.newRumor = (function() { return { penetrative: penetrated, birth: miscege
- `:1215` [模板碎片, 15 词, 198 字符] ; } let acceptance = 0; if (!slave || !asSlave(slave)) { acceptance = penetrativeSocialUse(); } else { acceptance = penetrativeSocialUse(slave); } if (acceptance > 70) { return 
- `:1224` [模板碎片, 27 词, 247 字符] ; } else if (acceptance > 40) { let luck = 70 - jsRandom(40, acceptance); // from 1 to 30 strength = Math.round(strength / 30 * luck); // the higher the acceptance, the highest chance of stength being 0 if (strength === 
- `:1229` [模板碎片, 16 词, 138 字符] ; } } V.PC.badRumors.penetrative = Math.round(V.PC.badRumors.penetrative + strength); return `Rumors spread that you <span class=
- `:1243` [模板碎片, 69 词, 762 字符] ) && V.arcologies[0].FSRepopulationFocus > 99 ? .1 : 2; let impregnator = findFather(V.PC.pregSource); if (FutureSocieties.isActive('FSSupremacist') && impregnator.race !== V.arcologies[0].FSSupremacistRace) { weight += 
- `:1259` [模板碎片, 5 词, 90 字符] ) && jsRandom(0, V.arcologies[0].FSPaternalist) > 50 ? 1 : 0) + (FutureSocieties.isActive(
- `:1259` [模板碎片, 23 词, 231 字符] ) && jsRandom(0, V.arcologies[0].FSDegradationist) > 50 ? 1 : 0); luck = Math.max(luck, 0); strength = Math.round(luck * strength); V.PC.badRumors.weakness += strength; return strength > 0 ? `Rumors spread that <span cla
- `:1263` [散文, 11 词, 63 字符] >you are not able to impose yourself on your slaves.</span>` : 
- `:1321` [模板碎片, 96 词, 863 字符] ) ? 1 : 0); V.PC.badRumors.birth -= jsRandom(0, luck) < 3 ? Math.min(strength, V.PC.badRumors.birth - 1) : 0; } } /** Softens rumors about the player's weakness of character. * @param {number} strength - multiplier, defa

## `src/js/utilsSC.js` （3 条，1302 字符）

- `:32` [模板碎片, 69 词, 538 字符] ) { let res = `<${elementType} data-passage="${passage}"`; if (setter) { res += ` data-setter="${App.Utils.escapeHtml(setter)}"`; } if (tooltip) { res += ` title="${tooltip}"`; } res += `>${linkText}</${elementType}>`; r
- `:53` [模板碎片, 72 词, 615 字符] , function() { State.temporary.linkHandlers = {}; counter = 0; }); return makeLink; /** * Creates a markup for a SugarCube link which executes given function with given arguments * @deprecated use App.UI.DOM.link() inste
- `:72` [散文, 16 词, 149 字符] ) { // pack handler and data State.temporary.linkHandlers[counter] = { f: handler, args: Array.isArray(args) ? args : [args] }; // can

## `src/js/utilsSlave.js` （17 条，8856 字符）

- `:996` [模板碎片, 22 词, 208 字符] s turned off V.slaveTutor[tutor].delete(slave.ID); return false; } return true; }; /** * @param {string} skill * @returns {number} */ globalThis.upgradeMultiplier = function(skill) { if (skill === 
- `:1347` [模板碎片, 5 词, 66 字符] ; pronouns = pronouns || [ // Object.getOwnPropertyNames(ps) ? 
- `:1789` [散文, 32 词, 221 字符] s nationality should ever be directly assigned Rhodesian, but it is occasionally used as an alias, so catch it just in case country = "Zimbabwe"; break; case "Stateless": case "slave": // old value which shouldn
- `:3444` [模板碎片, 89 词, 831 字符] t touch birth week, because messing with it can cause some problems with lolifying siblings.*/ const oldAge = (slave.bodySwap === 0 ? slave.actualAge : slave.physicalAge); const minAge = Math.max(V.minimumSlaveAge, 12); 
- `:4146` [散文, 17 词, 193 字符] ; break; } } } else if (slave.skill[targetSkill] < 100) { switch (targetSkill) { case 'oral': case 'vaginal': case 'anal': case 'penetrative': skillDec = 
- `:4165` [散文, 5 词, 74 字符] ; } if (slave.skill[targetSkill] + skillIncrease >= 100) { r = 
- `:4190` [模板碎片, 153 词, 1562 字符] ; break; } } } } slave.skill[targetSkill] += skillIncrease; return r; }; /** * Considers societal standards and returns slave penetration skill if expected * @param {FC.SlaveState} [slave] * @param {boolean} [specific=fa
- `:4359` [模板碎片, 73 词, 476 字符] ); } // @ts-expect-error read only map V.slaves.set(actor.ID, actor); }; /** * Overwrite the given ID in the main slave pool with the given slave object. * Will throw an error if slave is not an object or if the given ID
- `:4373` [模板碎片, 40 词, 363 字符] ); } if (V.slaves instanceof Map && V.slaves.has(ID)) { V.slaves.set(ID, slave); } else if (Array.isArray(V.slaves)) { const sArray = (/** @type {Array<FC.SlaveState>} */ (/** @type {unknown} */ (V.slaves))); const slave
- `:4386` [模板碎片, 166 词, 1248 字符] ); } }; /** * @returns {number} the amount of slaves in the main slave pool */ globalThis.slaveCount = () => { return V.slaves.size; }; /** * @param {boolean} [legacy=false] * @returns {Map<FC.HumanID, FC.InfantState>} *
- `:4439` [模板碎片, 73 词, 487 字符] ); } // @ts-expect-error read only map V.cribs.set(actor.ID, actor); }; /** * Overwrite the given ID in the infant slave pool with the given slave object. * Will throw an error if slave is not an object or if the given I
- `:4453` [散文, 18 词, 121 字符] ); } if (V.cribs.has(ID)) { // @ts-expect-error read only map V.cribs.set(ID, infant); } else { throw new Error(
- `:4459` [模板碎片, 175 词, 1342 字符] ); } }; /** * @returns {number} the amount of slaves in the infant slave pool */ globalThis.infantCount = () => { return V.cribs.size; }; /** * @param {boolean} [legacy=false] * @returns {Map<FC.HumanID, FC.TankSlaveStat
- `:4512` [模板碎片, 76 词, 497 字符] ); } // @ts-expect-error read only map V.incubator.tanks.set(actor.ID, actor); }; /** * Overwrite the given ID in the tank slave pool with the given tank slave object. * Will throw an error if tank slave is not an object
- `:4526` [散文, 20 词, 139 字符] ); } if (V.incubator.tanks.has(ID)) { // @ts-expect-error read only map V.incubator.tanks.set(ID, tank); } else { throw new Error(
- `:4532` [模板碎片, 55 词, 463 字符] ); } }; /** * @returns {number} the amount of slaves in the tank slave pool */ globalThis.tankSlaveCount = () => { return V.incubator.tanks.size; }; /** * @returns {number} the amount of slaves (that are not menial) that
- `:4775` [模板碎片, 62 词, 565 字符] ; } const isObj = (o) => (typeof o === "object" && o !== null); for (const key in edited) { const value = edited[key]; const originalValue = original[key]; if (isObj(value) && isObj(originalValue)) { App.Utils.showSlaveC

## `src/js/utilsSlaves.js` （1 条，2383 字符）

- `:149` [模板碎片, 255 词, 2383 字符] ) + V.sortSlavesBy]); } /** secondary-sort by ascending ID if the primary comparator would return 0 (equal), so we have a guaranteed stable order regardless of input * @param {slaveComparator} comparator * @returns {slav

## `src/js/utilsUnits.js` （9 条，3628 字符）

- `:261` [模板碎片, 140 词, 1088 字符] ) .value; }; /** * Converts the given number in weeks to a string in a years / months / weeks format. * @param {number} weeks The number of weeks to format. * @returns {string} Returns "_ years _ months _ weeks". */ glob
- `:340` [模板碎片, 107 词, 875 字符] }); }; /** * Formats the given number as currency. * @param {number} s The number to format. * @returns {string} Returns a string of the number formatted as a currency. */ globalThis.cashFormat = function(s = 0) { if (s 
- `:366` [模板碎片, 19 词, 177 字符] >${cashFormat(s)}</span>`; } else if (s === 0) { // White for exactly zero return `<span>${cashFormat(s)}</span>`; } else { // Yellow for positive return `<span class=
- `:372` [模板碎片, 109 词, 849 字符] >${cashFormat(s)}</span>`; } }; /** * Formats the given number as reputation. * * @param {number} s The number to format. * @param {boolean} [fuzzy] Only show an approximate value. * @returns {string} Returns a string of
- `:520` [模板碎片, 6 词, 76 字符] ; } if (V.showInches === 2) { return dickToInchString(dick); } return 
- `:535` [模板碎片, 6 词, 78 字符] ; } if (V.showInches === 2) { return ballsToInchString(balls); } return 
- `:550` [模板碎片, 6 词, 80 字符] ; } if (V.showInches === 2) { return cmToFootInchString(height); } return 
- `:555` [模板碎片, 41 词, 329 字符] ; }; /** * Converts the given value in cm to a string in either cm or inches, depending on the user's settings. * @param {number} length The value to convert. * @returns {string} Returns either "_cm (_ inches)", "_ inche
- `:565` [模板碎片, 6 词, 76 字符] ; } if (V.showInches === 2) { return cmToInchString(length); } return 

## `src/js/vignettes.js` （2 条，222 字符）

- `:1093` [散文, 20 词, 111 字符] $He was once a B-list actress, but fell on hard times and drug addiction and was recently enslaved due to debt.
- `:3145` [散文, 20 词, 111 字符] $He was once a B-list actress, but fell on hard times and drug addiction and was recently enslaved due to debt.

## `src/js/wombJS.js` （8 条，10133 字符）

- `:51` [模板碎片, 29 词, 261 字符] ) { actor.eggType = "human"; } // backward compatibility setup. Fully accurate for normal pregnancy only. if (actor.womb.length > 0 && actor.womb[0].genetics === undefined) { i = 0; actor.womb.forEach(function(fetus) { i
- `:59` [模板碎片, 6 词, 66 字符] ) { fetus.reserve = ""; } if (typeof fetus.motherID !== 
- `:62` [模板碎片, 22 词, 193 字符] ) { // setting missing biological mother ID for fetus. fetus.motherID = actor.ID; } if (fetus.ID === undefined) { fetus.ID = generateNewID(); } if (typeof fetus.realAge !== 
- `:68` [模板碎片, 49 词, 484 字符] ) { // setting missing chronological age fetus.realAge = fetus.age; } fetus.genetics = generateGenetics(actor, actor.pregSource, i); i++; }); } else if (actor.womb.length === 0 && actor.pregType > 0 && actor.broodmother 
- `:84` [模板碎片, 91 词, 754 字符] s emergency/backward compatibility code, and they not in game anyway. So minimum is 1 fetus in week. actor.preg = pregWeek; // fixing initial pregnancy week. } for (i = 0; i < pregWeek; i++) { WombImpregnate(actor, bCoun
- `:644` [模板碎片, 14 词, 144 字符] ; } else { actor.womb .filter((fetus) => (fetus.twinID === s.twinID)) .forEach((fetus, index) => { fetus.genetics.name = 
- `:649` [模板碎片, 65 词, 614 字符] ; }); } } } WombNormalizePreg(actor); /** * Returns the letter of the alphabet that matches the number * with startingAtZero = false: 1 = A, 26 = Z, etc * with startingAtZero = true: 0 = A, 25 = Z, etc * // Going over th
- `:673` [模板碎片, 880 词, 7617 字符] ); } return (number + 10).toString(36).toUpperCase(); } }; // safe alternative to .womb.length. globalThis.WombFetusCount = function(actor) { WombInit(actor); return actor.womb.length; }; // give reference to fetus objec

## `src/js/wombT+T.js` （12 条，1664 字符）

- `:347` [模板碎片, 62 词, 613 字符] , fetus: undefined, callback: Engine.play, callbackArgs: [passage()], }; options = options || {}; for (const key in defaultOptions) { if (!(key in options)) { options[key] = defaultOptions[key]; } } /** @type {App.Entity
- `:370` [散文, 9 词, 79 字符] ); let optionGroup = new App.UI.OptionsGroup(); let choice = { /** @type {
- `:402` [模板碎片, 7 词, 59 字符] ].forEach(key => { if (options[key] && options[key] !== 
- `:403` [模板碎片, 17 词, 178 字符] ) { options[key] = options[key].replace(/#transplantable/g, num(transplantable.length)); options[key] = options[key].replace(/#fetuses/g, (transplantable.length === 1) ? 
- `:409` [模板碎片, 7 词, 59 字符] ].forEach(key => { if (options[key] && options[key] !== 
- `:410` [模板碎片, 17 词, 172 字符] ) { options[key] = options[key].replace(/#terminatable/g, num(terminatable.length)); options[key] = options[key].replace(/#fetuses/g, (terminatable.length === 1) ? 
- `:415` [模板碎片, 6 词, 63 字符] , choice); if (transplantable.length > 0 && options.mode !== 
- `:416` [模板碎片, 11 词, 132 字符] ) { if (transplantable.length === fetuses.length && options.transplantAllText) { buttons.addValue(options.transplantAllText, 
- `:418` [散文, 5 词, 60 字符] ); } else { buttons.addValue(options.transplantText, 
- `:420` [模板碎片, 5 词, 62 字符] ); } } if (terminatable.length > 0 && options.mode !== 
- `:423` [模板碎片, 11 词, 128 字符] ) { if (terminatable.length === fetuses.length && options.terminateAllText) { buttons.addValue(options.terminateAllText, 
- `:425` [散文, 5 词, 59 字符] ); } else { buttons.addValue(options.terminateText, 

## `src/markets/gingering.js` （1 条，96 字符）

- `:85` [散文, 9 词, 96 字符] new Proxy($ReviveData$.slave, _makeGingeredSlaveHandler($ReviveData$.params, $ReviveData$.keys))

## `src/markets/specificMarkets/schoolFutanari.js` （1 条，245 字符）

- `:148` [散文, 46 词, 245 字符] You nod, and she turns back towards the orgy, not seeing any reason to lead you, since you know the way. You both sink back into the pile of cocks, pussies, mouths, asses, boobs; the hours go by without you noticing. You

## `src/markets/specificMarkets/schools.js` （8 条，882 字符）

- `:54` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 
- `:80` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 
- `:111` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 
- `:137` [散文, 9 词, 91 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); r = []; r.push(
- `:172` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 
- `:198` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 
- `:229` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 
- `:254` [散文, 13 词, 113 字符] ); } App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro"); App.UI.DOM.appendNewElement("p", el, 

## `src/neighbor/arcologyDiplomacy.js` （3 条，1588 字符）

- `:29` [散文, 8 词, 96 字符] , activeArcology)) { opinion += activeArcology.FSNull; } else if (FutureSocieties.isActive(
- `:31` [模板碎片, 116 词, 1260 字符] , targetArcology)) { opinion += targetArcology.FSNull; } } return opinion; }; /** set a new influence target for a given arcology * @param {number} arcID */ App.Neighbor.selectInfluenceTarget = function(arcID) { const no
- `:143` [模板碎片, 20 词, 232 字符] }.`); } // passive slowing influence arcology[fs] -= conflicting.size; if (V.showNeighborDetails && conflicting.size > 0) { /** @type {string} */ let actualDisplayName = FutureSocieties.displayName(fs); if (fs === 

## `src/npc/agent/agentCompany.js` （1 条，74 字符）

- `:38` [模板碎片, 9 词, 74 字符] `)); r.push(`${he} ${say}s in a syrupy tone.`); r.push(Spoken(lover, `

## `src/npc/children/childSummary.js` （2 条，156 字符）

- `:56` [模板碎片, 9 词, 92 字符] <strong><span class="coral">${desc}${abbreviate.physicals === 2 ? '.' : ''}</span></strong> 
- `:297` [模板碎片, 7 词, 64 字符] <span class="trust extremely-terrified">ETerr${V.summaryStats ? 

## `src/npc/children/longChildDescription.js` （40 条，2790 字符）

- `:1162` [散文, 6 词, 45 字符] }, large enough to be sexually inconvenient, 
- `:5153` [模板碎片, 6 词, 79 字符]  `; } else if (child.pregKnown && child.bellyPreg >= 100) { r += `
- `:5179` [散文, 8 词, 77 字符] Limp dick slave `; } else if (child.counter.births > 5) { r += `
- `:5804` [模板碎片, 13 词, 92 字符]  unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation and
- `:5804` [模板碎片, 11 词, 124 字符] ; } else if (child.dick !== 0 && child.balls > 0 && child.ballType === "sterile" && !hasAnyArms(child)) { r += 
- `:5808` [模板碎片, 13 词, 92 字符]  unconsciously humping ${his} ass against whatever's next to ${him} for anal stimulation and
- `:5808` [模板碎片, 6 词, 82 字符] ; } else if (child.dick !== 0 && child.hormoneBalance >= 100) { r += 
- `:5826` [模板碎片, 10 词, 71 字符]  and unconsciously rubbing ${his} ass against whatever's next to ${him}
- `:6126` [模板碎片, 12 词, 93 字符] <div class="imageRef lrgVector"><div class="mask">&nbsp;</div>${SlaveArt(child, 3, 0)}</div> 
- `:6128` [模板碎片, 12 词, 93 字符] <div class="imageRef lrgRender"><div class="mask">&nbsp;</div>${SlaveArt(child, 3, 0)}</div> 
- `:6136` [模板碎片, 10 词, 78 字符] <span id="childName" class="slave name simple">${SlaveFullName(child)}</span> 
- `:6488` [模板碎片, 15 词, 106 字符] ${He}'s a <span class="yellow">cum addict:</span> ${he} has a deep psychological addiction to ${PC.dick ? 
- `:6653` [模板碎片, 6 词, 51 字符] ${He}'s a <span class="green">nymphomaniac.</span> 
- `:6668` [模板碎片, 6 词, 51 字符] ${He}'s a <span class="green">nymphomaniac.</span> 
- `:6674` [模板碎片, 9 词, 59 字符] ${He} has a <span class="yellow">healthy sex drive.</span> 
- `:6676` [模板碎片, 9 词, 53 字符] ${He} has a <span class="red">weak sex drive.</span> 
- `:6777` [模板碎片, 8 词, 57 字符] ${He}'s <span class="green">passionate about men,</span> 
- `:6948` [模板碎片, 15 词, 106 字符] ${He}'s a <span class="yellow">cum addict:</span> ${he} has a deep psychological addiction to ${PC.dick ? 
- `:6984` [模板碎片, 17 词, 123 字符] ${He}'s a <span class="green">strugglefuck queen:</span> ${he} can gauge exactly how much resistance ${his} partners want. 
- `:7002` [模板碎片, 14 词, 97 字符] ${He}'s <span class="green">a size queen;</span> preferring big cock is almost ${his} trademark. 
- `:7040` [模板碎片, 8 词, 62 字符] ${He} enjoys <span class="lightcoral">humiliating</span> sex. 
- `:7042` [模板碎片, 8 词, 62 字符] ${He} likes <span class="lightcoral">embarrassing</span> sex. 
- `:7051` [模板碎片, 7 词, 52 字符] ${He} <span class="lightcoral">prefers anal.</span> 
- `:7053` [模板碎片, 9 词, 60 字符] ${He} has an <span class="lightcoral">anal fixation.</span> 
- `:7071` [模板碎片, 9 词, 76 字符] ${He} has a recurring <span class="lightcoral">impregnation fantasy.</span> 
- `:7096` [模板碎片, 8 词, 54 字符] ${He} is a <span class="lightcoral">pain slut.</span> 
- `:7113` [模板碎片, 6 词, 51 字符] ${He}'s a <span class="green">nymphomaniac.</span> 
- `:7119` [模板碎片, 9 词, 59 字符] ${He} has a <span class="yellow">healthy sex drive.</span> 
- `:7121` [模板碎片, 9 词, 53 字符] ${He} has a <span class="red">weak sex drive.</span> 
- `:7128` [模板碎片, 6 词, 51 字符] ${He}'s a <span class="green">nymphomaniac.</span> 
- `:7134` [模板碎片, 9 词, 59 字符] ${He} has a <span class="yellow">healthy sex drive.</span> 
- `:7136` [模板碎片, 9 词, 53 字符] ${He} has a <span class="red">weak sex drive.</span> 
- `:7142` [模板碎片, 9 词, 62 字符] ${He} <span class="red">finds men sexually disgusting,</span> 
- `:7146` [模板碎片, 9 词, 65 字符] ${He} <span class="red">considers men's bodies a turnoff,</span> 
- `:7163` [模板碎片, 10 词, 63 字符] ${He} is <span class="red">finds most men unattractive,</span> 
- `:7197` [模板碎片, 8 词, 55 字符] ${He} <span class="green">finds men attractive,</span> 
- `:7214` [模板碎片, 10 词, 57 字符] ${He} <span class="green">is aroused by most men,</span> 
- `:7235` [模板碎片, 8 词, 57 字符] ${He}'s <span class="green">passionate about men,</span> 
- `:7237` [模板碎片, 8 词, 57 字符] ${He}'s <span class="green">passionate about men,</span> 
- `:7398` [模板碎片, 8 词, 53 字符] an <span class="skill">expert working ${boy}.</span> 

## `src/npc/databases/slavesDatabase_XX.js` （5 条，301 字符）

- `:674` [散文, 8 词, 46 字符] $He has Yakuza-style tattoos across $his back.
- `:958` [散文, 8 词, 44 字符] $He claims that $he actually is Santa Claus.
- `:1218` [散文, 16 词, 87 字符] $He has a barcode tattooed on $his abdomen, and "cut here" lines on $his arms and legs.
- `:1376` [散文, 12 词, 81 字符] $He has a barcode of $his identifying information tattooed on $his left shoulder.
- `:1925` [散文, 7 词, 43 字符] $He has a barcode tattooed above $his butt.

## `src/npc/databases/slavesDatabase_XX_HyperPreg.js` （5 条，696 字符）

- `:89` [散文, 12 词, 186 字符] , actualAge: 25, visualAge: 25, physicalAge: 25, ovaryAge: 25, health: {condition: 60}, trust: 15, devotion: 35, weight: 20, muscles: 25, height: 158, nationality: 
- `:109` [散文, 7 词, 97 字符] , waist: -25, voice: 2, shoulders: -1, boobs: 750, natural: {boobs: 500}, boobShape: 
- `:116` [散文, 5 词, 76 字符] , lactationAdaptation: 55, hips: 2, butt: 5, face: 70, faceShape: 
- `:121` [散文, 13 词, 195 字符] , lips: 25, vagina: 1, vaginaLube: 1, preg: 0, contraceptives: 1, pregAdaptation: 70, anus: 1, ovaries: 1, intelligence: 85, energy: 55, attrXX: 40, attrXY: 80, fetish: 
- `:137` [散文, 10 词, 142 字符] , counter: {birthsTotal: 16}, bellySag: 5, skill: {vaginal: 35, oral: 15, servant: 15}, geneticQuirks: {hyperFertility: 2}, career: 

## `src/npc/descriptions/boobs/boobs.js` （45 条，6403 字符）

- `:781` [模板碎片, 9 词, 116 字符] }`; } break; case "a biyelgee costume": if (slave.boobs > 12000) { r += `${slave.slaveName}
- `:838` [散文, 7 词, 85 字符] ; } break; case "overalls": case "overalls and flannel": r += 
- `:880` [散文, 5 词, 69 字符] ; } break; case "a tight Imperial bodysuit": r += 
- `:908` [散文, 7 词, 84 字符] ; } break; case "attractive lingerie for a pregnant woman": r += 
- `:1137` [模板碎片, 17 词, 147 字符] ; } break; case "a tube top and thong": case "a tube top": case "leather pants and a tube top": r += `${slave.slaveName}
- `:1149` [散文, 31 词, 292 字符] ; } else { r += '.'; } break; case "a button-up shirt and panties": case "a button-up shirt": case "a t-shirt": case "a t-shirt and thong": case "a t-shirt and panties": case "sport shorts and a t-shirt": case "a t-shirt
- `:1248` [散文, 10 词, 125 字符] ; } else { r += '.'; } break; case "a nice pony outfit": case "a slutty pony outfit": r += 
- `:1273` [散文, 8 词, 116 字符] ; } else { r += '.'; } break; case "a gothic lolita dress": case "a hanbok": r += 
- `:1280` [模板碎片, 8 词, 90 字符] s blouse entirely conceals ${his} ${adjNoun}`; if (slave.boobs > 12000) { r += 
- `:1288` [模板碎片, 11 词, 110 字符] ; } break; case "a hijab and abaya": case "a niqab and abaya": r += `${slave.slaveName}
- `:1299` [散文, 9 词, 116 字符] ; } else { r += '.'; } break; case "a klan robe": case "a slutty klan robe": r += 
- `:1306` [模板碎片, 8 词, 88 字符] s robe entirely conceals ${his} ${adjNoun}`; if (slave.boobs > 12000) { r += 
- `:1330` [模板碎片, 8 词, 90 字符] s bikini entirely conceals ${his} ${adjNoun}`; if (slave.boobs > 12000) { r += 
- `:1352` [散文, 7 词, 85 字符] ; } break; case "slave rags": if (slave.boobs < 300) { r += 
- `:1363` [散文, 9 词, 104 字符] ; } break; case "a slutty magical girl costume": if (slave.boobs < 300) { r += 
- `:1370` [模板碎片, 154 词, 1523 字符] ; } break; // WIP case "a superhero outfit": case "a streetwear outfit": case "a leather outfit": case "a tribal outfit": case "a tropical outfit": case "a valkyrie outfit": case "a coat and corset": case "a babydoll": c
- `:1426` [散文, 8 词, 89 字符] ; if (potentialDesc) { if (V.showBoobCCs) { r += App.Desc.boobBits.format(
- `:1429` [散文, 8 词, 74 字符] , slave.natural.boobs); } else { r += App.Desc.boobBits.format(
- `:1431` [模板碎片, 9 词, 99 字符] , slave.natural.boobs); } } return r; } else if (slave.muscles >= 5) { let r = 
- `:1436` [散文, 8 词, 89 字符] ; if (potentialDesc) { if (V.showBoobCCs) { r += App.Desc.boobBits.format(
- `:1439` [散文, 8 词, 74 字符] , slave.natural.boobs); } else { r += App.Desc.boobBits.format(
- `:1441` [模板碎片, 6 词, 89 字符] , slave.natural.boobs); } } r += "."; return r; } else { let r = 
- `:1447` [散文, 8 词, 89 字符] ; if (potentialDesc) { if (V.showBoobCCs) { r += App.Desc.boobBits.format(
- `:1450` [散文, 8 词, 74 字符] , slave.natural.boobs); } else { r += App.Desc.boobBits.format(
- `:1452` [模板碎片, 31 词, 297 字符] , slave.natural.boobs); } } r += "."; return r; } } /** * Describes how well the slave can move at all given chest size and build. * @param {FC.SlaveState} slave * @returns {string} */ function movingAbility(slave) { if 
- `:1467` [散文, 8 词, 89 字符] ; if (potentialDesc) { if (V.showBoobCCs) { r += App.Desc.boobBits.format(
- `:1470` [散文, 8 词, 74 字符] , slave.natural.boobs); } else { r += App.Desc.boobBits.format(
- `:1472` [模板碎片, 9 词, 99 字符] , slave.natural.boobs); } } return r; } else if (slave.muscles >= 5) { let r = 
- `:1477` [散文, 8 词, 89 字符] ; if (potentialDesc) { if (V.showBoobCCs) { r += App.Desc.boobBits.format(
- `:1480` [散文, 8 词, 74 字符] , slave.natural.boobs); } else { r += App.Desc.boobBits.format(
- `:1482` [模板碎片, 6 词, 89 字符] , slave.natural.boobs); } } r += "."; return r; } else { let r = 
- `:1488` [散文, 8 词, 89 字符] ; if (potentialDesc) { if (V.showBoobCCs) { r += App.Desc.boobBits.format(
- `:1491` [散文, 8 词, 74 字符] , slave.natural.boobs); } else { r += App.Desc.boobBits.format(
- `:1549` [模板碎片, 8 词, 95 字符] ; } else if (slave.boobs < 25000 + (slave.muscles * 20) && slave.physicalAge <= 3) { r += 
- `:1557` [模板碎片, 10 词, 123 字符] ; } else if (slave.boobs < 25000 + (slave.muscles * 100) && slave.physicalAge < 18 && slave.physicalAge >= 13) { r += 
- `:1571` [模板碎片, 17 词, 174 字符] ; } else if (slave.boobs < 40000 + (slave.muscles * 200) && slave.physicalAge >= 18) { r += App.Desc.boobBits.noun(slave.boobs, false); if (V.showBoobCCs) { r += 
- `:1577` [散文, 10 词, 98 字符] ; } else { r += App.Desc.boobBits.noun(slave.boobs, false); if (V.showBoobCCs) { r += 
- `:1619` [模板碎片, 11 词, 145 字符] ; return rt; } /** * @param {slaveTestCallback} dairyTest * @returns {string} */ function walkingRestrictions(dairyTest) { let r = 
- `:1709` [散文, 11 词, 107 字符] ); res.push(walkingRestrictions(dairyTest)); } else if (slave.boobs >= dwarfSize) { res.push(
- `:1712` [散文, 7 词, 59 字符] ); } else if (slave.boobs >= bodySize) { res.push(
- `:1716` [模板碎片, 7 词, 68 字符] ); } if (canMove(slave) && !canWalk(slave)) { res.push(
- `:1777` [模板碎片, 9 词, 92 字符] ); } } else if (slave.markings ==="freckles") { if (slave.boobs > 250) { r.push(
- `:1783` [模板碎片, 36 词, 347 字符] ); } } } return r.join(' '); }; /** * @param {FC.SlaveState} slave * @param {DescType} descType * @returns {string} */ App.Desc.nipples = function(slave, descType) { const {he, him, his, He, His} = getPronouns(slave); co
- `:1804` [模板碎片, 12 词, 131 字符] ; } } else if ((slave.assignment === App.Data.Facilities.dairy.jobs.cow.assignment) && (V.dairyRestraintsSetting > 1)) { r += 
- `:1873` [散文, 6 词, 73 字符] ; } } else { switch (slave.nipples) { case "tiny": r += 

## `src/npc/descriptions/boobs/boobsShape.js` （7 条，939 字符）

- `:98` [散文, 8 词, 100 字符] ); } break; case "downward-facing": if (slave.boobs > 12000) { r.push(
- `:115` [散文, 8 词, 99 字符] ); } break; case "torpedo-shaped": if (slave.boobs > 12000) { r.push(
- `:206` [散文, 8 词, 132 字符] ); } } } if (slave.boobsImplant > 0) { if (FutureSocieties.isActive('FSTransformationFetishist')) { r.push(
- `:212` [散文, 21 词, 297 字符] ); } } } if (V.arcologies[0].FSTransformationFetishist > 20) { const boobThreshold = FutureSocieties.isActive('FSSlimnessEnthusiast') ? 400 : 600; if (slave.boobs >= boobThreshold) { if (slave.boobs >= 10000) { if (slave
- `:224` [散文, 10 词, 112 字符] ); } } else if (slave.boobs >= 2000) { if (slave.boobsImplant / slave.boobs < .50) { r.push(
- `:230` [散文, 10 词, 112 字符] ); } } else if (slave.boobs >= 1000) { if (slave.boobsImplant / slave.boobs < .25) { r.push(
- `:236` [散文, 7 词, 87 字符] ); } } else { if (slave.boobsImplant / slave.boobs < .10) { r.push(

## `src/npc/descriptions/butt/butt.js` （3 条，503 字符）

- `:1382` [散文, 33 词, 187 字符] } give off a luminescent glow when in the dark. The tail is graduated, meaning that the feathers are longest in the middle and decrease in length the further away they go from the middle.
- `:1388` [散文, 31 词, 178 字符] } have a slight upwards curve to them. The tail is graduated, meaning that the feathers are longest in the middle and decrease in length the further away they go from the middle.
- `:1402` [散文, 21 词, 138 字符] } made of advanced synthetic alloys. The tail ends in a sharp stinger that can fire projectiles. Its projectiles can kill or incapacitate.

## `src/npc/descriptions/crotch/vagina.js` （1 条，39 字符）

- `:698` [散文, 9 词, 39 字符] bushy in the front and neat in the back

## `src/npc/descriptions/descriptionWidgets.js` （1 条，84 字符）

- `:842` [散文, 9 词, 84 字符] ); }; /** * @param {FC.SlaveState} slave * @returns {string} Description of slave

## `src/npc/descriptions/drugs.js` （8 条，969 字符）

- `:824` [模板碎片, 12 词, 129 字符] ); } else if (slave.rules.release.masturbation === 0 && slave.rules.release.master === 0 && ignoredRule === 0) { r.push(
- `:826` [模板碎片, 6 词, 78 字符] ); if (canAchieveErection(slave) && !slave.chastityPenis) { r.push(
- `:828` [模板碎片, 18 词, 207 字符] ); } } else if (slave.vagina >= 0 && slave.dick > 0) { if (slave.rules.release.masturbation === 1 || ignoredRule === 1) { if (!canDoVaginal(slave) && slave.chastityPenis) { r.push(
- `:881` [模板碎片, 6 词, 80 字符] ); if (canAchieveErection(slave) && !slave.chastityPenis) { r.push(
- `:883` [模板碎片, 14 词, 174 字符] ); } } } else if (slave.vagina >= 0) { if (slave.rules.release.masturbation === 1 || ignoredRule === 1) { if (!canDoVaginal(slave)) { r.push(
- `:905` [模板碎片, 14 词, 162 字符] ); } } else if (slave.dick > 0) { if (slave.rules.release.masturbation === 1 || ignoredRule === 1) { if (slave.chastityPenis) { r.push(
- `:926` [模板碎片, 6 词, 80 字符] ); if (canAchieveErection(slave) && !slave.chastityPenis) { r.push(
- `:941` [散文, 6 词, 59 字符] ); } else if (slave.addict.isBetween(0, 10)) { r.push(

## `src/npc/descriptions/genericDescriptions.js` （4 条，530 字符）

- `:505` [模板碎片, 14 词, 149 字符] ; } else { return `unfathomable`; } } else if (slave.belly >= 750000) { if (slave.preg > slave.pregData.normalBirth / 4) { return 
- `:511` [模板碎片, 14 词, 147 字符] ; } else { return `monolithic`; } } else if (slave.belly >= 600000) { if (slave.preg > slave.pregData.normalBirth / 4) { return 
- `:517` [模板碎片, 14 词, 144 字符] ; } else { return `titanic`; } } else if (slave.belly >= 450000) { if (slave.preg > slave.pregData.normalBirth / 4) { return 
- `:523` [模板碎片, 8 词, 90 字符] ; } else { return `gigantic`; } } else if (slave.belly >= 300000) { return 

## `src/npc/descriptions/longSlave.js` （39 条，3985 字符）

- `:195` [模板碎片, 18 词, 195 字符] ); } if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0 && slave.origBodyOwnerID > 0) { const owner = getSlave(slave.origBodyOwnerID); if (owner !== undefined) { r.push(
- `:200` [散文, 10 词, 105 字符] , links ? App.UI.DOM.referenceSlaveWithPreview(owner, SlaveFullName(owner)) : SlaveFullName(owner), 
- `:230` [模板碎片, 8 词, 112 字符] ); } } else if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) { if (slimLawPass(slave) === 1) { r.push(
- `:234` [模板碎片, 12 词, 149 字符] ); } } else if (V.arcologies[0].FSHedonisticDecadenceLaw2 === 1) { if (slave.boobs >= 2000 && slave.butt >= 5 && slave.weight > 95) { r.push(
- `:238` [模板碎片, 16 词, 210 字符] ); } } if (V.arcologies[0].FSRestartSMR > 0 && V.arcologies[0].FSRestart > 80 && (slave.dick === 0) && (slave.balls === 0) && (slave.ovaries === 0) && (slave.mpreg === 0) && (slave.vagina < 0)) { r.push(
- `:247` [散文, 7 词, 74 字符] ); switch (Math.clamp(bimboScore(slave), 0, 6)) { case 6: r.push(
- `:270` [模板碎片, 15 词, 164 字符] ); } /* Needs contemplation. Slightly redundant with descriptionsWidgets. if(slave.visualAge === V.idealAge) { if(slave.actualAge === V.idealAge) { r.push(
- `:283` [模板碎片, 10 词, 105 字符] ); } } else if (slave.visualAge !== slave.actualAge && slave.visualAge === V.idealAge - 1) { r.push(
- `:286` [模板碎片, 10 词, 105 字符] ); } else if(slave.visualAge === V.idealAge - 1) { if(slave.actualAge === V.idealAge - 1) { r.push(
- `:296` [模板碎片, 9 词, 95 字符] ); } } else if(slave.actualAge === V.idealAge && slave.visualAge !== V.idealAge) { r.push(
- `:311` [散文, 8 词, 62 字符] , ["pink", "bold"])); r.push(App.UI.DOM.makeElement("span", 
- `:316` [散文, 8 词, 68 字符] , ["lightcoral", "bold"])); r.push(App.UI.DOM.makeElement("span", 
- `:317` [散文, 13 词, 107 字符] , ["lightcoral"])); r.push(App.UI.DOM.combineNodes(FResultTooltip(slave), App.UI.DOM.makeElement("span", 
- `:318` [模板碎片, 9 词, 106 字符] , ["lightcoral"]))); if (slave.assignment === Job.BODYGUARD || V.cheatMode || V.debugMode) { r.push(
- `:393` [模板碎片, 10 词, 100 字符] ); break; } else if ((slave.ID === V.BodyguardID) && scars[scarName].menacing > 0) { r.push(
- `:396` [模板碎片, 8 词, 87 字符] ); break; } else if ((slave.ID === V.WardenessID) && scarCounter > 1) { r.push(
- `:399` [模板碎片, 21 词, 214 字符] ); break; } scarCounter++; } if (slave.fuckdoll === 0) { if (slave.markings === "birthmark" && slave.prestige === 0 && slave.porn.prestige < 2) { const birthmarkSpan = App.UI.DOM.makeElement("span", 
- `:409` [模板碎片, 20 词, 198 字符] ); } if (slave.skin === "sun tanned") { if ((slave.rules.release.slaves === 1) || App.Utils.hasFamilySex(slave)) { if (slave.fetishStrength > 60 && slave.fetishKnown === 1) { r.push(
- `:422` [模板碎片, 10 词, 106 字符] ); } else if ((slave.fetish === "masochist") || (slave.fetish === Fetish.SUBMISSIVE)) { r.push(
- `:426` [模板碎片, 8 词, 100 字符] ); } else if ((slave.fetish === "pregnancy") && (jsRandom(0, 99) < V.seeDicks)) { r.push(
- `:445` [模板碎片, 6 词, 59 字符] ); if (slave.hColor !== slave.eyebrowHColor) { r.push(
- `:458` [模板碎片, 9 词, 103 字符] ); } } } } r.push(App.Desc.armpitHair(slave)); } if (slave.voice === 0) { r.push(
- `:480` [模板碎片, 19 词, 176 字符] ); } if (V.showBodyMods === 1) { if (slave.fuckdoll > 0) { if (slave.piercing.ear.weight + slave.piercing.eyebrow.weight + slave.piercing.nose.weight > 0) { r.push(
- `:517` [模板碎片, 11 词, 125 字符] ); } } else if (slave.relationship === -3) { if (hasAnyArms(slave)) { if (!hasLeftArm(slave)) { r.push(
- `:546` [散文, 9 词, 97 字符] ); span = document.createElement('span'); span.className = "red"; span.textContent = 
- `:551` [模板碎片, 8 词, 88 字符] ); } } } if (slave.health.illness > 0) { if (slave.fuckdoll === 0) { r.push(
- `:559` [模板碎片, 12 词, 126 字符] ); } span = document.createElement('span'); if (slave.health.illness === 1) { if (slave.fuckdoll === 0) { r.push(
- `:564` [散文, 5 词, 54 字符] ); span.className = "red"; span.textContent = 
- `:569` [散文, 5 词, 54 字符] ); span.className = "red"; span.textContent = 
- `:571` [模板碎片, 8 词, 78 字符] ; r.push(span); } } else if (slave.health.illness === 2) { r.push(
- `:575` [散文, 5 词, 52 字符] ); span.className = "red"; span.textContent = 
- `:577` [模板碎片, 8 词, 72 字符] ; r.push(span); } else if (slave.health.illness === 3) { r.push(
- `:580` [散文, 5 词, 52 字符] ); span.className = "red"; span.textContent = 
- `:582` [模板碎片, 8 词, 72 字符] ; r.push(span); } else if (slave.health.illness === 4) { r.push(
- `:585` [散文, 5 词, 52 字符] ); span.className = "red"; span.textContent = 
- `:587` [模板碎片, 8 词, 72 字符] ; r.push(span); } else if (slave.health.illness === 5) { r.push(
- `:590` [散文, 5 词, 52 字符] ); span.className = "red"; span.textContent = 
- `:687` [模板碎片, 5 词, 71 字符] ; } if (slave.gingering.detection === "mercenary") { t += 
- `:690` [模板碎片, 6 词, 68 字符] ; } else if (slave.gingering.detection === "force") { t += 

## `src/npc/descriptions/mind.js` （17 条，2195 字符）

- `:291` [模板碎片, 7 词, 72 字符] ); } else if (slave.attrXY >= 65 && slave.energy >= 40) { r.push(
- `:295` [模板碎片, 7 词, 73 字符] ); } } else if (slave.behavioralFlaw === "hates women") { r.push(
- `:427` [模板碎片, 28 词, 278 字符] ); break; } return r.join(" "); } /** * Builds description of the slave's sexual quirk (gagfuck queen, tease, size queen, etc.). * @returns {string} */ function sexualQuirk() { const r = []; switch (slave.sexualQuirk) { 
- `:465` [模板碎片, 30 词, 323 字符] ); } return r.join(" "); } /** * Builds description of the slave's known fetish (submissive, cumslut, etc.). * @returns {string} */ function fetish() { const r = []; if (slave.fetishKnown === 1) { switch (slave.fetish) {
- `:480` [模板碎片, 6 词, 71 字符] ); } else if (slave.behavioralFlaw === "arrogant") { r.push(
- `:488` [模板碎片, 9 词, 101 字符] ); } break; case "cumslut": if (slave.sexualFlaw === "hates oral") { r.push(
- `:499` [模板碎片, 8 词, 105 字符] ); } break; case "humiliation": if (slave.behavioralFlaw === "bitchy") { r.push(
- `:504` [模板碎片, 6 词, 68 字符] ); } else if (slave.sexualFlaw === "shamefast") { r.push(
- `:512` [模板碎片, 9 词, 102 字符] ); } break; case "buttslut": if (slave.sexualFlaw === "hates anal") { r.push(
- `:523` [散文, 7 词, 91 字符] ); } break; case "boobs": if (slave.fetishStrength > 95) { r.push(
- `:532` [散文, 7 词, 95 字符] ); } break; case "pregnancy": if (slave.fetishStrength > 95) { r.push(
- `:537` [模板碎片, 16 词, 171 字符] ); } else if (slave.fetishStrength > 60) { if ((canDoVaginal(slave) && slave.vagina > 0) || (slave.mpreg && canGetPregnant(slave, true, true))) { r.push(
- `:545` [模板碎片, 8 词, 96 字符] ); } break; case "dom": if (slave.sexualFlaw === "apathetic") { r.push(
- `:565` [散文, 7 词, 95 字符] ); } break; case "masochist": if (slave.fetishStrength > 95) { r.push(
- `:574` [散文, 8 词, 101 字符] ); } break; case Fetish.BESTIALITY: if (slave.fetishStrength > 95) { r.push(
- `:591` [模板碎片, 26 词, 276 字符] ); } return r.join(" "); } /** * Builds description of the slave's sex drive and attraction (nymphomaniac, frigid, orientation). * @returns {string} */ function attraction() { const r = []; if (slave.attrKnown === 1) { i
- `:614` [散文, 7 词, 77 字符] ); } if (slave.attrXY <= 5) { if (slave.attrXX <= 5) { r.push(

## `src/npc/descriptions/sceneIntro.js` （11 条，1363 字符）

- `:255` [模板碎片, 6 词, 68 字符] ); if (slave.rules.relationship === "permissive") { r.push(
- `:261` [散文, 8 词, 104 字符] ); } else if (slave.relationship <= 4) { r.push(slaveRelationshipSpan(slaveReference(relTarget), 
- `:283` [模板碎片, 8 词, 75 字符] ); } else if (slave.rules.relationship === "just friends") { r.push(
- `:287` [模板碎片, 46 词, 486 字符] ); } } return r; } /** * @param {Array<string|HTMLElement>} parts * @returns {HTMLSpanElement} */ function slaveRelationshipSpan(...parts) { const span = document.createElement("span"); span.classList.add("si-relationshi
- `:313` [模板碎片, 7 词, 74 字符] ); } else if ((slave.ID === V.BodyguardID) && (V.dojo > 1)) { r.push(
- `:315` [模板碎片, 11 词, 125 字符] ); } else if ([Job.MASTERSUITE, Job.CONCUBINE].includes(slave.assignment) && V.masterSuiteUpgradeLuxury === 1) { r.push(
- `:317` [模板碎片, 8 词, 96 字符] ); } else if ((slave.assignment === Job.DAIRY) && (V.dairyRestraintsSetting > 1)) { r.push(
- `:319` [模板碎片, 7 词, 60 字符] ); } else if (slave.rules.living === "spare") { r.push(
- `:321` [模板碎片, 7 词, 61 字符] ); } else if (slave.rules.living === "normal") { r.push(
- `:323` [模板碎片, 12 词, 134 字符] ); } else if (slave.relationship >= 4 && relTarget) { const {wife2, girl2} = getPronouns(relTarget).appendSuffix('2'); r.push(
- `:326` [模板碎片, 7 词, 80 字符] ); if (slave.relationship === 5) { r.push(wife2); } else { r.push(

## `src/npc/descriptions/womb/superfetation.js` （2 条，147 字符）

- `:71` [模板碎片, 7 词, 79 字符] ); } if (litCount === slaveWD.litters.length - 1) { r.push(r.pop() + 
- `:74` [模板碎片, 7 词, 68 字符] ); } else if (slaveWD.litters.length > 3) { r.push(r.pop() + 

## `src/npc/generate/generateGenetics.js` （6 条，3041 字符）

- `:206` [模板碎片, 58 词, 533 字符] s definitely a girl } else if (father.genes !== mother.genes) { gender = jsRandom(0, 99) < getSpermY(father, mother) ? "XY" : "XX"; // "normal" conception } else { // both parents have a Y chromosome that they could dona
- `:1439` [模板碎片, 13 词, 116 字符] , 2); return {pat: parts[0], mat: parts.length > 1 ? parts[1] : null}; } else { const parts = surname.split(
- `:1442` [模板碎片, 218 词, 2136 字符] , 2); if (V.surnameScheme === 7) { return {pat: parts[0], mat: parts.length > 1 ? parts[1] : null}; } else if (V.surnameScheme === 8) { if (parts.length === 1) { return {pat: parts[0], mat: null}; } else { return {pat: p
- `:1619` [模板碎片, 11 词, 97 字符] ; } } else if (genes.mother === SID.PC) { if (genes.father <= 0) { child.slaveName = 
- `:1625` [模板碎片, 11 词, 103 字符] s ${relString}`; } } else if (genes.father === SID.PC) { child.slaveName = `${genes.motherName}
- `:1628` [散文, 6 词, 56 字符] ; } else if (genes.father > 0) { child.slaveName = 

## `src/npc/generate/generateMarketSlave.js` （12 条，3911 字符）

- `:512` [散文, 6 词, 77 字符] , neighbor)) { healthTarget = 20; } else if (FutureSocieties.isActive(
- `:1078` [模板碎片, 16 词, 200 字符] ; slave.slaveName = App.Data.misc.romanSlaveNames.random(); if (jsRandom(0, 1) === 0) { slave.sexualQuirk = "unflinching"; } } else if (neighbor.FSAztecRevivalist > 20) { r += 
- `:1084` [模板碎片, 22 词, 273 字符] ; if (!canSee(slave)) { r += ", so to speak. "; } else { r += ". "; } slave.slaveName = App.Data.misc.aztecSlaveNames.random(); if (jsRandom(0, 1) === 0) { slave.trust = -30; } } else if (neighbor.FSNeoImperialist > 20) 
- `:1095` [模板碎片, 8 词, 125 字符] ; if (jsRandom(0, 1) === 0) { slave.trust = +20; } } else if (neighbor.FSEgyptianRevivalist > 20) { r += 
- `:1100` [模板碎片, 16 词, 206 字符] ; slave.slaveName = App.Data.misc.ancientEgyptianSlaveNames.random(); if (jsRandom(0, 1) === 0) { slave.sexualQuirk = "perverted"; } } else if (neighbor.FSEdoRevivalist > 20) { r += 
- `:1110` [模板碎片, 9 词, 135 字符] ; if (jsRandom(0, 1) === 0) { slave.sexualQuirk = "caring"; } } else if (neighbor.FSChineseRevivalist > 20) { r += 
- `:1123` [模板碎片, 8 词, 133 字符] ; if (jsRandom(0, 1) === 0) { slave.sexualQuirk = "romantic"; } } if (neighbor.FSIncestFetishist > 20) { r += 
- `:1129` [模板碎片, 102 词, 1361 字符] ; if (slave.sexualQuirk === "none" && slave.behavioralQuirk === "none") { if (jsRandom(0, 1) === 0) { slave.sexualQuirk = "perverted"; } else { slave.behavioralQuirk = "sinful"; } } else if (slave.sexualQuirk === "none" 
- `:1158` [模板碎片, 14 词, 189 字符] ; } else if (FutureSocieties.isActive('FSPaternalist') && FutureSocieties.isActive('FSDegradationist', neighbor)) { slave.devotion = jsRandom(60, 90); slave.trust = 20; r += 
- `:1162` [模板碎片, 23 词, 237 字符] ; } else if (opinion !== 0) { slave.devotion += opinion; slave.trust += opinion; slave.devotion = Math.clamp(slave.devotion, -100, 75); slave.trust = Math.clamp(slave.trust, -100, 75); if (opinion > 2) { r += 
- `:2996` [模板碎片, 38 词, 485 字符] ; r += "is incarcerated for tax evasion."; slave.devotion = jsRandom(-20, 0); slave.trust = jsRandom(20, 50); slave.intelligence = jsRandom(0, 99); slave.intelligenceImplant = 15; setHealth(slave, jsRandom(20, 60), Math.
- `:3018` [模板碎片, 40 词, 490 字符] ; r += "is incarcerated for malpractice."; slave.devotion = jsRandom(-50, 0); slave.trust = jsRandom(-100, -50); slave.intelligence = jsRandom(55, 99); slave.intelligenceImplant = 30; setHealth(slave, jsRandom(-40, 20), 

## `src/npc/generate/heroCreator.js` （3 条，1795 字符）

- `:206` [散文, 65 词, 451 字符] s database ID were saved before a slave ID is assigned, above, so that the database ID could be checked against "getHeroFamilies". */ const keepSlaveOld = App.Utils.oldIsGood(heroSlave); /* The following exceptions to ke
- `:214` [散文, 47 词, 276 字符] t need to worry about age updates during arcology acquisition). For pedo mode, we use a smaller age gap, which should be the gap that results from lolifying both siblings at the same time (under typical pedo setting of m
- `:299` [模板碎片, 104 词, 1068 字符] re meant to be close to the youngest heroes. */ if (newAge && newAge > 17 && heroSlave.actualAge !== newAge) { heroSlave.physicalAge += newAge - heroSlave.actualAge; heroSlave.visualAge += newAge - heroSlave.actualAge; h

## `src/npc/generate/newChildIntro.js` （4 条，684 字符）

- `:676` [模板碎片, 31 词, 179 字符] and <span class="devotion dec">notices the look of hatred</span> on ${his2} face; a <span class="trust dec">look of terror</span> across ${his} own when ${his} eyes return to you.
- `:680` [模板碎片, 27 词, 164 字符] and notices the <span class="devotion dec">look of defeat</span> on ${his2} face; ${he} starts to <span class="trust dec">feel uncertain</span> about ${his} future.
- `:990` [模板碎片, 25 词, 178 字符] After some careful consideration, ${parent.slaveName} picks a name ${he2} thinks you might find attractive; from now on ${his2} ${daughter} will be known as "${slave.slaveName}".
- `:1046` [模板碎片, 24 词, 163 字符] After some careful consideration, ${parent.slaveName} picks a name ${he2} hopes you'll like; from now on ${his2} ${daughter} will be known as "${slave.slaveName}".

## `src/npc/generate/newSlaveIntro.js` （82 条，10119 字符）

- `:37` [模板碎片, 38 词, 259 字符] s still attached } el.append(choices()); App.Utils.updateUserButton(); // Make sure the user button is up to date, since V.nextButton may have changed since it was created. return el; /** * use the secondary location if 
- `:164` [散文, 14 词, 75 字符] $He submitted to enslavement to escape the hard life of an old world whore.
- `:166` [散文, 11 词, 67 字符] $He submitted to enslavement to get access to modern prenatal care.
- `:166` [散文, 17 词, 99 字符] $He sold $himself into slavery out of fear that life on the streets was endangering $his pregnancy.
- `:168` [散文, 16 词, 95 字符] $He submitted to enslavement as $his only way to obtain surgery to transform $him into a woman.
- `:170` [散文, 13 词, 92 字符] $He submitted to enslavement out of a misguided desire to join a sexually libertine society.
- `:172` [散文, 14 词, 87 字符] $He submitted to enslavement for a better chance at survival than $he had as a migrant.
- `:174` [散文, 19 词, 102 字符] $He came to you to escape being sold to a cruel master after $his producer informed $him of $his debt.
- `:549` [散文, 13 词, 92 字符] You sentenced $him to enslavement as a punishment for defying local racial segregation laws.
- `:564` [散文, 13 词, 92 字符] You sentenced $him to enslavement as a punishment for defying local racial segregation laws.
- `:676` [散文, 24 词, 138 字符] $He was raised in a radical slave school that treated $him from a very young age, up to the point that $he never experienced male puberty.
- `:676` [散文, 18 词, 104 字符] $He was raised in a radical slave school that treated $him with drugs and surgery from a very young age.
- `:676` [散文, 12 词, 64 字符] $He was brought up in a radical slave school to match $his twin.
- `:1475` [模板碎片, 6 词, 91 字符] `)); slave.trust -= 4; slave.devotion += 4; } return r.join(
- `:1480` [散文, 8 词, 86 字符] ); }, }); break; // Written by DrPill, coded by Boney M case 
- `:1547` [模板碎片, 6 词, 86 字符] ); } slave.devotion += 4; slave.trust += 4; return r.join(
- `:1612` [模板碎片, 11 词, 71 字符] >eases ${slave.slaveName} into ${his} new life,</span> and <span class=
- `:1612` [模板碎片, 13 词, 100 字符] >gives ${him} hope</span> ${he} can find a place here.`); if (!doOral) { seX(slave2, 
- `:1616` [模板碎片, 6 词, 86 字符] ); } slave.devotion += 4; slave.trust += 4; return r.join(
- `:1681` [模板碎片, 11 词, 71 字符] >eases ${slave.slaveName} into ${his} new life,</span> and <span class=
- `:1681` [模板碎片, 13 词, 100 字符] >gives ${him} hope</span> ${he} can find a place here.`); if (!doOral) { seX(slave2, 
- `:1685` [模板碎片, 6 词, 86 字符] ); } slave.devotion += 4; slave.trust += 4; return r.join(
- `:1747` [模板碎片, 13 词, 100 字符] >gives ${him} hope</span> ${he} can find a place here.`); if (!doOral) { seX(slave2, 
- `:1751` [模板碎片, 6 词, 86 字符] ); } slave.devotion += 4; slave.trust += 4; return r.join(
- `:1810` [模板碎片, 11 词, 71 字符] >eases ${slave.slaveName} into ${his} new life,</span> and <span class=
- `:1810` [模板碎片, 13 词, 100 字符] >gives ${him} hope</span> ${he} can find a place here.`); if (!doOral) { seX(slave2, 
- `:1814` [模板碎片, 6 词, 86 字符] ); } slave.devotion += 4; slave.trust += 4; return r.join(
- `:1836` [散文, 7 词, 88 字符] , 15); if (slave.vagina > -1) { slave.vagina = 2; actX(slave, 
- `:1839` [模板碎片, 10 词, 154 字符] , 15); } if (canPenetrate(PC)) { tryKnockMeUp(slave, 100, 0, PC); } slave.devotion += 100; return r.join(
- `:1883` [散文, 15 词, 134 字符] >going to like it here.</span>`); if (slave.vagina > -1) { r.push(VCheck.Vaginal(slave, 1)); actX(slave, 
- `:1886` [散文, 13 词, 174 字符] ); if (canPenetrate(PC)) { tryKnockMeUp(slave, 100, 0, PC); } } else { r.push(VCheck.Anal(slave, 1)); actX(slave, 
- `:1924` [模板碎片, 6 词, 93 字符] , 2); } improveCondition(slave, 10); slave.trust += 4; return r.join(
- `:2161` [模板碎片, 12 词, 159 字符] , -2); } slave.devotion -= 5; slave.trust -= 10; healthDamage(slave, 10); App.Events.refreshEventArt(slave); return r.join(
- `:2188` [模板碎片, 6 词, 119 字符] ); }, }); } lineBreak(); if (V.arcologies[0].FSHedonisticDecadence >= 50 && slave.behavioralFlaw === 
- `:2311` [散文, 8 词, 113 字符] , 2); } TerminatePregnancy(slave); slave.preg = -3; slave.ovaries = 0; actX(slave, 
- `:2417` [模板碎片, 14 词, 187 字符] , 2); } slave.balls = 0; slave.scrotum = 0; surgeryDamage(slave, 10); slave.trust -= 50; App.Events.refreshEventArt(slave); return r.join(
- `:2661` [模板碎片, 9 词, 114 字符] ; slave.fetishStrength = 20; } } else if (slave.devotion > 20) { if (slave.fetish === 
- `:2912` [模板碎片, 8 词, 57 字符] >${his} beloved partner</span> finishes, but <span class=
- `:3031` [模板碎片, 9 词, 114 字符] ; slave.fetishStrength = 20; } } else if (slave.devotion > 20) { if (slave.fetish === 
- `:3161` [散文, 8 词, 92 字符] >reasonable.</span>`); slave.devotion += 4; slave.trust += 4; actX(slave, 
- `:3307` [模板碎片, 9 词, 114 字符] ; slave.fetishStrength = 20; } } else if (slave.devotion > 20) { if (slave.fetish === 
- `:3400` [散文, 6 词, 89 字符] ; slave.fetishStrength = 20; } seX(slave, canPenetrate(slave) ? 
- `:3415` [散文, 7 词, 103 字符] ; slave.fetishStrength = 20; } if (canPenetrate(slave)) { seX(slave, 
- `:3478` [模板碎片, 10 词, 148 字符] ); V.rapedThisWeek = (V.rapedThisWeek || 0) + 1; if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) { slave.fetish = 
- `:3548` [模板碎片, 6 词, 121 字符] )); } ) ); if (V.seeExtreme === 1) { App.UI.DOM.appendNewElement( 
- `:3568` [散文, 11 词, 180 字符] , 2); } slave.devotion -= 25; slave.trust -= 50; slave.balls = 0; App.Events.refreshEventArt(slave); jQuery(
- `:3691` [模板碎片, 8 词, 116 字符] , 1); } if (random(1, 100) > 40 && slave.fetish === Fetish.NONE) { slave.fetish = 
- `:3904` [散文, 10 词, 138 字符] ; slave.fetishStrength = 20; } App.Events.addNode(el, r); const result2 = document.createElement(
- `:3951` [模板碎片, 6 词, 133 字符] )); } ) ); if (V.seeExtreme === 1) { App.UI.DOM.appendNewElement( 
- `:3971` [散文, 11 词, 192 字符] , 2); } slave.devotion -= 25; slave.trust -= 50; slave.balls = 0; App.Events.refreshEventArt(slave); jQuery(
- `:4008` [散文, 12 词, 153 字符] ) { r.push(`tightened around yours.`); } else { r.push(`got very hard.`); } r.push(`<span class=
- `:4026` [模板碎片, 6 词, 71 字符]  && PC.boobs >= 400) || (slave.attrXY > 50 && slave.behavioralFlaw !== 
- `:4166` [模板碎片, 10 词, 128 字符] ; slave.inflationMethod = 1; SetBellySize(slave); App.Events.refreshEventArt(slave); return r.join(
- `:4210` [模板碎片, 9 词, 110 字符] ; slave.fetishStrength = 20; } } else if (slave.devotion > 20) { if (slave.fetish === 
- `:4307` [散文, 10 词, 58 字符] >worn down</span> and replaced with a germ of <span class=
- `:4311` [模板碎片, 6 词, 75 字符] ); slave.anus += 1; slave.vagina += 1; return r.join(
- `:4431` [散文, 7 词, 78 字符] ); if (slave.vagina > 0) { r.push(`vagina,`); actX(slave, 
- `:4514` [模板碎片, 13 词, 186 字符] ); } if (tankBorn) { slave.trust -= 100; slave.devotion -= 50; } else { slave.trust -= 10; slave.devotion -= 5; } return r.join(
- `:4523` [模板碎片, 9 词, 155 字符] ); }, }); } lineBreak(); if ((V.dairy > 0) && (V.dairyRestraintsSetting > 1) && (V.seeExtreme === 1)) { App.UI.DOM.appendNewElement(
- `:4730` [模板碎片, 10 词, 128 字符] ; slave.inflationMethod = 1; SetBellySize(slave); App.Events.refreshEventArt(slave); return r.join(
- `:4792` [模板碎片, 10 词, 128 字符] ; slave.inflationMethod = 1; SetBellySize(slave); App.Events.refreshEventArt(slave); return r.join(
- `:4797` [模板碎片, 10 词, 162 字符] ); }, }); } } lineBreak(); if (V.arcade > 0 && V.seeExtreme === 1 && slave.indentureRestrictions <= 0) { App.UI.DOM.appendNewElement(
- `:4876` [模板碎片, 10 词, 113 字符] >be a good ${girl}.</span>`); slave.devotion += 10; slave.trust -= 10; } return r.join(
- `:4929` [模板碎片, 11 词, 142 字符] , p, App.UI.DOM.generateLinksStrip(linkArray)); } linkArray = []; } function applyBrand() { if ( (V.brandDesign.primary === 
- `:4956` [模板碎片, 6 词, 66 字符] ); if (tankBorn) { let interestLine; if ((momInterest === 
- `:5022` [散文, 10 词, 127 字符] , slave); surgeryDamage(slave, 10); if (slave.boobsImplant / slave.boobs >= 0.90) { slave.boobShape = 
- `:5051` [散文, 10 词, 127 字符] , slave); surgeryDamage(slave, 10); if (slave.boobsImplant / slave.boobs >= 0.90) { slave.boobShape = 
- `:5057` [模板碎片, 47 词, 421 字符] ; } App.Events.refreshEventArt(slave); const r = []; r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`); if (hasAnyArms(slave)) { r.push(`keep ${his} 
- `:5087` [散文, 10 词, 127 字符] , slave); surgeryDamage(slave, 10); if (slave.boobsImplant / slave.boobs >= 0.90) { slave.boobShape = 
- `:5117` [散文, 10 词, 127 字符] , slave); surgeryDamage(slave, 10); if (slave.boobsImplant / slave.boobs >= 0.90) { slave.boobShape = 
- `:5123` [模板碎片, 46 词, 414 字符] ; } App.Events.refreshEventArt(slave); const r = []; r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`); if (hasAnyArms(slave)) { r.push(`keep ${his} 
- `:5140` [模板碎片, 11 词, 128 字符] )); }), `This option costs ${cashFormat(V.surgeryCost)}` )); } else { r.push( App.UI.DOM.makeElement(
- `:5153` [模板碎片, 10 词, 112 字符] ); linkArray = []; r = []; r.push(`You noticed ${his} interest in ${his}`); if (momInterest === 
- `:5251` [模板碎片, 10 词, 112 字符] ); linkArray = []; r = []; r.push(`You noticed ${his} interest in ${his}`); if (momInterest === 
- `:5263` [散文, 7 词, 58 字符] )); if (slave.dick < 1) { App.UI.DOM.makeElement(
- `:5308` [模板碎片, 10 词, 112 字符] ); linkArray = []; r = []; r.push(`You noticed ${his} interest in ${his}`); if (momInterest === 
- `:5320` [散文, 7 词, 59 字符] )); if (slave.balls < 1) { App.UI.DOM.makeElement(
- `:5365` [模板碎片, 10 词, 112 字符] ); linkArray = []; r = []; r.push(`You noticed ${his} interest in ${his}`); if (momInterest === 
- `:5421` [模板碎片, 11 词, 128 字符] )); }), `This option costs ${cashFormat(V.surgeryCost)}` )); } else { r.push( App.UI.DOM.makeElement(
- `:5434` [模板碎片, 10 词, 112 字符] ); linkArray = []; r = []; r.push(`You noticed ${his} interest in ${his}`); if (momInterest === 
- `:5543` [模板碎片, 49 词, 444 字符] , slave); surgeryDamage(slave, 10); App.Events.refreshEventArt(slave); const r = []; r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`); if (hasAnyArm
- `:5560` [模板碎片, 11 词, 128 字符] )); }), `This option costs ${cashFormat(V.surgeryCost)}` )); } else { r.push( App.UI.DOM.makeElement(

## `src/npc/generate/slaveGenerationJS.js` （1 条，49594 字符）

- `:140` [模板碎片, 3942 词, 49594 字符] )) { DegradingName(slave); } } else if (V.FSNamePref === 1) { slave.slaveName = jsSeededEither(nameSeed, App.Data.misc.chattelReligionistSlaveNames); slave.slaveSurname = 0; } else if (V.FSNamePref === 2) { slave.slaveNa

## `src/npc/infants/infantSummary.js` （1 条，92 字符）

- `:96` [模板碎片, 9 词, 92 字符] <strong><span class="coral">${desc}${abbreviate.physicals === 2 ? '.' : ''}</span></strong> 

## `src/npc/infants/longInfantDescription.js` （1 条，78 字符）

- `:55` [模板碎片, 10 词, 78 字符] <span id="childName" class="slave name simple">${SlaveFullName(child)}</span> 

## `src/npc/interaction/fAnimal.js` （3 条，269 字符）

- `:142` [模板碎片, 9 词, 81 字符] ); if (slave.fetish !== Fetish.BESTIALITY) { text.push(text.pop() + 
- `:763` [散文, 7 词, 108 字符] ); slave.devotion -= 10; slave.trust -= 10; } } } else { text.push(
- `:809` [散文, 6 词, 80 字符] ); slave.devotion -= 10; slave.trust -= 10; } text.push(

## `src/npc/interaction/fBeg.js` （6 条，647 字符）

- `:148` [模板碎片, 8 词, 80 字符] ); if (slave.behavioralFlaw === "liberated") { text.push(Spoken(slave, 
- `:154` [模板碎片, 7 词, 74 字符] )); } } else if (slave.boobsTat === "degradation") { text.push(
- `:498` [散文, 6 词, 56 字符]  ? `misandristic` : `misogynistic`} ego? Thanks, but no.
- `:519` [散文, 6 词, 56 字符]  ? `misandristic` : `misogynistic`} ego? Thanks, but no.
- `:519` [模板碎片, 11 词, 73 字符] )} ${He} looks at your other slaves holding ${him} down, ${Spoken(slave, 
- `:561` [模板碎片, 34 词, 308 字符] )); } if (slave.devotion > 20) { // TODO: eventually plan to make a string of Paraphilia text, which will be stronger versions of their fetish counterparts. if (slave.fetishKnown === 1) { if (slave.fetishStrength > 60) {

## `src/npc/interaction/fDick.js` （2 条，147 字符）

- `:192` [模板碎片, 7 词, 63 字符] ); if (slave.fetish === Fetish.MINDBROKEN) { text.push(
- `:211` [散文, 9 词, 84 字符] ); } else if (slave.devotion > 50) { if (slave.trust < -20) { text.push(

## `src/npc/interaction/fFeelings.js` （131 条，16217 字符）

- `:1058` [模板碎片, 12 词, 134 字符] ); } } else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) { if (V.PC.belly >= 10000) { text.push(
- `:1074` [模板碎片, 12 词, 122 字符] ); } else if (slave.fetish === "boobs" && slave.fetishStrength > 60) { if (V.PC.boobs >= 1400) { text.push(
- `:1085` [模板碎片, 11 词, 117 字符] ); } } else if (slave.attrKnown === 1 && slave.attrXX > 80) { if (V.PC.boobs >= 300) { text.push(
- `:1089` [模板碎片, 11 词, 115 字符] ); } } else if (slave.attrKnown === 1 && slave.attrXY > 80) { if (V.PC.dick !== 0) { text.push(
- `:1104` [模板碎片, 21 词, 230 字符] ); } } return text.join(' '); } function fantasies() { const text = []; if (slave.dick > 0) { if (slave.balls === 0) { if (slave.fetishKnown === 1) { if (slave.energy > 95) { text.push(
- `:1118` [散文, 11 词, 126 字符] ); } else if (slave.fetishStrength > 60) { switch (slave.fetish) { case "submissive": text.push(
- `:1150` [模板碎片, 9 词, 108 字符] ); break; } } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1166` [模板碎片, 12 词, 148 字符] ); } } } else if (slave.hormoneBalance >= 200) { if (slave.fetishKnown === 1) { if (slave.energy > 95) { text.push(
- `:1172` [散文, 11 词, 126 字符] ); } else if (slave.fetishStrength > 60) { switch (slave.fetish) { case "submissive": text.push(
- `:1200` [模板碎片, 9 词, 108 字符] ); break; } } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1216` [模板碎片, 19 词, 230 字符] ); } } } } else if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) { if (slave.fetishKnown === 1) { if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) { text.push(
- `:1223` [模板碎片, 15 词, 171 字符] ); } } } else if (slave.mpreg === 1) { if (slave.fetishKnown === 1) { if (slave.fetish === "pregnancy" && slave.fetishStrength > 0) { text.push(
- `:1229` [模板碎片, 7 词, 86 字符] ); if (slave.contraceptives === 1 && slave.pregKnown === 0) { text.push(
- `:1232` [模板碎片, 17 词, 214 字符] ); } } } } else if (slave.contraceptives === 1 && slave.pregKnown === 0) { if (slave.fetishKnown === 1) { if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) { text.push(
- `:1239` [模板碎片, 20 词, 236 字符] ); } } } return text.join(' '); } function hormones() { if (Math.abs(slave.hormoneBalance) >= 200) { if (slave.physicalAge > 35) { if (slave.devotion > 50) { if (slave.energy > 40) { return 
- `:1252` [模板碎片, 17 词, 224 字符] ; } } } } } function curatives() { if (slave.curatives > 1 || slave.inflationType === "curative") { if (slave.inflationType === "curative") { if (slave.health.condition < 0) { return 
- `:1267` [模板碎片, 6 词, 74 字符] ; } } else { if (slave.health.condition < 0) { return 
- `:1275` [模板碎片, 10 词, 133 字符] ; } } } } function inflation() { const text = []; if (slave.inflationType === "aphrodisiac") { text.push(
- `:1285` [模板碎片, 6 词, 69 字符] ); } if (slave.inflationType === "tightener") { text.push(
- `:1307` [模板碎片, 22 词, 259 字符] ); } } else if (slave.behavioralFlaw === "gluttonous" && ["food", "milk"].includes(fluid) && [1, 3].includes(slave.inflationMethod)) { if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength
- `:1317` [模板碎片, 21 词, 238 字符] ); } } else if (slave.sexualFlaw === "cum addict" && fluid === "cum" && [1, 3].includes(slave.inflationMethod)) { if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) { text.push(
- `:1327` [模板碎片, 20 词, 227 字符] ); } } else if (slave.sexualFlaw === "cum addict" && fluid === "cum" && slave.inflationMethod === 2) { if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) { text.push(
- `:1337` [模板碎片, 12 词, 141 字符] ); } } else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) { if (slave.bellyFluid >= 2000) { text.push(
- `:1345` [模板碎片, 11 词, 138 字符] ); } } else { if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) { text.push(
- `:1355` [模板碎片, 14 词, 156 字符] ); } } } return text.join(' '); } function diet() { const text = []; switch (slave.diet) { case "fertility": text.push(
- `:1381` [模板碎片, 7 词, 82 字符] ); } break; } if (slave.geneMods.livestock === 1) { text.push(
- `:1386` [散文, 6 词, 57 字符] ); if (canGetPregnant(slave, true)) { text.push(
- `:1388` [模板碎片, 26 词, 272 字符] ); } } return text.join(' '); } function drugs() { const text = []; switch (slave.drugs) { case "intensive penis enhancement": case "intensive clitoris enhancement": if (slave.dick > 0) { if (slave.balls === 0) { text.pu
- `:1403` [模板碎片, 12 词, 134 字符] ); } else if (slave.fetishKnown === 1) { if (slave.fetish === "sadist" && slave.fetishStrength > 60) { text.push(
- `:1406` [模板碎片, 17 词, 110 字符] I can feel my dick growing, ${Master}. I can just imagine pushing it into some poor struggling girl's asshole.
- `:1406` [模板碎片, 9 词, 94 字符] ); } else if (slave.fetish === "dom" && slave.fetishStrength > 60) { text.push(
- `:1408` [模板碎片, 8 词, 85 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1415` [模板碎片, 12 词, 149 字符] ); } } else { if (slave.fetishKnown === 1) { if (slave.fetish === "sadist" && slave.fetishStrength > 60) { text.push(
- `:1420` [模板碎片, 9 词, 94 字符] ); } else if (slave.fetish === "dom" && slave.fetishStrength > 60) { text.push(
- `:1422` [模板碎片, 8 词, 85 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1429` [模板碎片, 13 词, 141 字符] ); } } break; case "hyper penis enhancement": if (slave.dick > 0) { if (slave.balls === 0) { text.push(
- `:1436` [模板碎片, 29 词, 157 字符] I can feel my dick growing, ${Master}, but it's still so soft. I guess it'll just flop around more when you buttfuck me, until it touches the floor, that is.
- `:1436` [模板碎片, 12 词, 134 字符] ); } else if (slave.fetishKnown === 1) { if (slave.fetish === "sadist" && slave.fetishStrength > 60) { text.push(
- `:1439` [模板碎片, 9 词, 94 字符] ); } else if (slave.fetish === "dom" && slave.fetishStrength > 60) { text.push(
- `:1441` [模板碎片, 8 词, 85 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1445` [模板碎片, 10 词, 60 字符] I can feel my dick growing, ${Master}. It's kind of painful.
- `:1448` [模板碎片, 10 词, 60 字符] I can feel my dick growing, ${Master}. It's kind of painful.
- `:1448` [模板碎片, 12 词, 149 字符] ); } } else { if (slave.fetishKnown === 1) { if (slave.fetish === "sadist" && slave.fetishStrength > 60) { text.push(
- `:1453` [模板碎片, 9 词, 94 字符] ); } else if (slave.fetish === "dom" && slave.fetishStrength > 60) { text.push(
- `:1455` [模板碎片, 8 词, 85 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1462` [散文, 7 词, 88 字符] ); } } break; case "intensive testicle enhancement": text.push(
- `:1467` [模板碎片, 10 词, 71 字符] My balls feel incredibly full, ${Master}. They're really uncomfortable.
- `:1467` [模板碎片, 13 词, 168 字符] ); if ( slave.fetishKnown === 1 && (slave.fetish === "dom" || slave.fetish === "sadist") && slave.fetishStrength > 60 ) { text.push(
- `:1473` [模板碎片, 11 词, 123 字符] ); } else if (slave.fetishKnown === 1 && slave.fetish === "pregnancy" && slave.fetishStrength > 60) { text.push(
- `:1477` [散文, 21 词, 116 字符] I really need to cum. After we finish talking, would you please, please fuck me so I can cum? I can barely stand it.
- `:1477` [散文, 7 词, 76 字符] ); } break; case "hyper testicle enhancement": text.push(
- `:1481` [模板碎片, 11 词, 68 字符] My balls feel so incredibly full, ${Master}. They're really painful.
- `:1481` [模板碎片, 13 词, 168 字符] ); if ( slave.fetishKnown === 1 && (slave.fetish === "dom" || slave.fetish === "sadist") && slave.fetishStrength > 60 ) { text.push(
- `:1487` [模板碎片, 11 词, 123 字符] ); } else if (slave.fetishKnown === 1 && slave.fetish === "pregnancy" && slave.fetishStrength > 60) { text.push(
- `:1491` [散文, 16 词, 94 字符] I really need to cum. After I finish, would you please, please fuck me? I can barely stand it.
- `:1491` [模板碎片, 15 词, 165 字符] ); } break; case "intensive breast injections": if (slave.fetishKnown === 1 && (slave.fetish === "boobs" || slave.energy > 95)) { text.push(
- `:1498` [模板碎片, 16 词, 170 字符] ); } break; case "hyper breast injections": if (slave.fetishKnown === 1) { if (slave.fetish === "boobs" || slave.energy > 95) { text.push(
- `:1506` [模板碎片, 10 词, 62 字符] I can feel my boobs swelling, ${Master}. It's kind of painful.
- `:1509` [模板碎片, 10 词, 62 字符] I can feel my boobs swelling, ${Master}. It's kind of painful.
- `:1509` [模板碎片, 15 词, 166 字符] ); } break; case "intensive butt injections": if (slave.fetishKnown === 1 && (slave.fetish === "buttslut" || slave.energy > 95)) { text.push(
- `:1516` [模板碎片, 16 词, 171 字符] ); } break; case "hyper butt injections": if (slave.fetishKnown === 1) { if (slave.fetish === "buttslut" || slave.energy > 95) { text.push(
- `:1524` [模板碎片, 10 词, 60 字符] I can feel my butt growing, ${Master}. It's kind of painful.
- `:1527` [模板碎片, 10 词, 60 字符] I can feel my butt growing, ${Master}. It's kind of painful.
- `:1527` [模板碎片, 14 词, 154 字符] ); } break; case "lip injections": if (slave.fetishKnown === 1 && (slave.fetish === "cumslut" || slave.energy > 95)) { text.push(
- `:1534` [模板碎片, 11 词, 115 字符] ); } break; case "fertility drugs": if (fertKnown(slave) && isFertile(slave)) { text.push(
- `:1539` [模板碎片, 13 词, 151 字符] ); if (slave.fetishKnown === 1 && slave.fetishStrength > 60) { switch (slave.fetish) { case Fetish.SUBMISSIVE: text.push(
- `:1555` [散文, 9 词, 101 字符] ); break; case Fetish.BUTTSLUT: if (slave.mpreg > 0) { text.push(
- `:1581` [模板碎片, 12 词, 129 字符] ); } } break; case "super fertility drugs": if (fertKnown(slave) && isFertile(slave)) { text.push(
- `:1587` [模板碎片, 10 词, 58 字符] My womb feels so full, ${Master}, I need to be fertilized!
- `:1587` [模板碎片, 13 词, 151 字符] ); if (slave.fetishKnown === 1 && slave.fetishStrength > 60) { switch (slave.fetish) { case Fetish.SUBMISSIVE: text.push(
- `:1597` [散文, 9 词, 101 字符] ); break; case Fetish.BUTTSLUT: if (slave.mpreg > 0) { text.push(
- `:1613` [模板碎片, 22 词, 131 字符] I can almost feel how my belly would stretch and strain around a whole litter of kids... let me taste that pain, ${Master}, please.
- `:1628` [散文, 12 词, 109 字符] ); break; case "anti-aging cream": if (slave.visualAge+20 < slave.actualAge) { text.push(
- `:1634` [模板碎片, 15 词, 157 字符] ); } break; case "sag-B-gone": if (slave.fetishKnown === 1) { if (slave.fetish === "boobs" || slave.energy > 95) { text.push(
- `:1640` [模板碎片, 28 词, 159 字符] I love all the breast massages, but I don't think the cream is doing anything. They look the same as always, not that that means I want you to stop, ${Master}!
- `:1660` [散文, 11 词, 126 字符] ); } else if (slave.fetishStrength > 60) { switch (slave.fetish) { case "submissive": text.push(
- `:1673` [散文, 8 词, 51 字符] It's nice being a whore; I get hurt like I deserve.
- `:1676` [散文, 17 词, 103 字符] It's great being a whore. If I was still free, I would fantasize about getting to suck this many dicks.
- `:1682` [散文, 15 词, 93 字符] It's great being a whore. If I was still free, I would fantasize about taking this much anal.
- `:1685` [散文, 8 词, 101 字符] ); break; case "pregnancy": if (slave.belly >= 5000) { text.push(
- `:1689` [散文, 7 词, 69 字符] ); } else if (isFertile(slave, true)) { text.push(
- `:1691` [散文, 9 词, 88 字符] ); } else if (slave.preg > slave.pregData.normalBirth/4) { text.push(
- `:1693` [散文, 20 词, 117 字符] It's great being a pregnant whore; I get to watch my belly swell as I get fucked. Every week it gets a little bigger.
- `:1699` [模板碎片, 8 词, 103 字符] ); } } } else if (slave.attrKnown === 1 && slave.attrXY > 60) { text.push(
- `:1703` [模板碎片, 8 词, 83 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 60) { text.push(
- `:1705` [模板碎片, 15 词, 154 字符] ); } } break; case Job.PUBLIC: case Job.CLUB: if (slave.fetishKnown === 1) { if (slave.energy > 95) { text.push(
- `:1713` [散文, 11 词, 126 字符] ); } else if (slave.fetishStrength > 60) { switch (slave.fetish) { case "submissive": text.push(
- `:1729` [散文, 18 词, 109 字符] It's great being a public slut. If I was still free, I would fantasize about getting to suck this many dicks.
- `:1735` [散文, 16 词, 99 字符] It's great being a public slut. If I was still free, I would fantasize about taking this much anal.
- `:1738` [散文, 8 词, 101 字符] ); break; case "pregnancy": if (slave.belly >= 5000) { text.push(
- `:1742` [散文, 7 词, 69 字符] ); } else if (isFertile(slave, true)) { text.push(
- `:1744` [散文, 9 词, 88 字符] ); } else if (slave.preg > slave.pregData.normalBirth/4) { text.push(
- `:1752` [模板碎片, 8 词, 103 字符] ); } } } else if (slave.attrKnown === 1 && slave.attrXY > 60) { text.push(
- `:1756` [模板碎片, 8 词, 83 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 60) { text.push(
- `:1758` [模板碎片, 18 词, 188 字符] ); } } break; case Job.MILKED: case Job.DAIRY: if (slave.balls === 0) { if (slave.fetishKnown === 1) { if (slave.energy > 95) { text.push(
- `:1767` [模板碎片, 10 词, 106 字符] ); } else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60) { text.push(
- `:1769` [模板碎片, 9 词, 96 字符] ); } else if (slave.fetish === "boobs" && slave.fetishStrength > 60) { text.push(
- `:1771` [模板碎片, 8 词, 85 字符] ); } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(
- `:1775` [模板碎片, 12 词, 152 字符] ); } } } else { if (slave.fetishKnown === 1) { if (slave.fetish === "buttslut" || slave.energy > 95) { text.push(
- `:1781` [散文, 17 词, 115 字符] Getting buttfucked to orgasm whenever I can get hard is a dream come true. Actually, getting buttfucked until I cum
- `:1785` [模板碎片, 8 词, 85 字符] ); } else if (slave.attrKnown === 1 && slave.attrXY > 80) { text.push(
- `:1789` [模板碎片, 17 词, 178 字符] ); } } } break; case Job.FARMYARD: // TODO: expand this with devotion, trust, etc if (V.farmyardShows === 0) { text.push(Spoken(slave, 
- `:1797` [模板碎片, 7 词, 75 字符] )); } else if (V.farmyardShows === 1) { text.push(Spoken(slave, 
- `:1799` [模板碎片, 7 词, 75 字符] )); } else if (V.farmyardShows === 2) { text.push(Spoken(slave, 
- `:1801` [模板碎片, 26 词, 267 字符] )); } break; case Job.FUCKTOY: case Job.MASTERSUITE: case Job.CONCUBINE: if (slave.fetishKnown === 1) { if (slave.toyHole === "mouth" && (slave.fetish === "cumslut" && slave.fetishStrength > 60 && V.PC.dick !== 0)) { tex
- `:1820` [散文, 36 词, 188 字符] day, and I love pleasuring your big balls too. They're the perfect size to fill my mouth as I suck on them, and I love feeling them tense against my chin when you shoot cum down my throat.
- `:1824` [模板碎片, 12 词, 126 字符] ); } } else if (slave.toyHole !== "dick") { if (slave.energy > 95 && V.PC.dick !== 0) { text.push(
- `:1830` [模板碎片, 8 词, 99 字符] ); } } else { if (slave.energy > 95 && V.PC.vagina !== -1) { text.push(
- `:1852` [散文, 9 词, 49 字符] I love taking care of the babies. I hope I get to
- `:1861` [模板碎片, 15 词, 169 字符] ); } return text.join(' '); } function skills() { const text = []; if ((adjustedPenSkill(slave, true)) >= 100 && canPenetrate(slave)) { text.push(
- `:1871` [模板碎片, 12 词, 102 字符] ); } else if ((slave.skill.oral + slave.skill.anal) >= 120 && slave.vagina === -1) { text.push(
- `:1873` [模板碎片, 7 词, 67 字符] ); if (slave.anus === 0 || !canDoAnal(slave)) { text.push(
- `:1875` [散文, 28 词, 147 字符] mouth just gets so sore after pulling triple duty. I know how to put my butt to use, if you'd let me. It would certainly help alleviate the strain.
- `:1884` [散文, 16 词, 139 字符] ); } } else if ((slave.skill.oral + slave.skill.vaginal + slave.skill.anal + adjustedPenSkill(slave, true)) >= 180) { text.push(
- `:1887` [散文, 7 词, 61 字符] ); } else if (slave.skill.whoring >= 100) { text.push(
- `:1889` [散文, 7 词, 67 字符] ); } else if (slave.skill.entertainment >= 100) { text.push(
- `:1891` [模板碎片, 10 词, 90 字符] ); } else if (slave.skill.anal >= 100) { if (slave.vagina === -1) { text.push(
- `:1896` [模板碎片, 9 词, 81 字符] ); } } else if (slave.skill.anal <= 30 && slave.anus > 0) { text.push(
- `:1899` [模板碎片, 9 词, 80 字符] ); } else if (slave.skill.vaginal <= 30 && slave.vagina > 0) { text.push(
- `:1901` [模板碎片, 12 词, 120 字符] ); } else if (slave.skill.penetrative <= 10 && canPenetrate(slave) && slave.counter.penetrative > 0) { text.push(
- `:1903` [散文, 11 词, 92 字符] ); } else if (slave.skill.oral <= 30) { if (slave.counter.oral > 0) { text.push(
- `:1908` [模板碎片, 42 词, 427 字符] ); } } return text.join(' '); } function relationships() { const text = []; if (slave.relationship > 0) { const partner = getSlave(slave.relationshipTarget); const { He: He2, His: His2, he: he2, his: his2, him: him2, dau
- `:1935` [散文, 8 词, 61 字符] <span class="red">Error, relationshipTarget not found.</span>
- `:1983` [模板碎片, 14 词, 131 字符] s such a hot ${milf2}.`)}`); } else if ((slave.actualAge - 14) > partner.actualAge) { text.push(`${Spoken(slave, `${He2}
- `:2228` [模板碎片, 13 词, 107 字符] t get fat for anyone.`)}`); } else if (slave.weight < 10) { text.push(`${Spoken(slave, `I know I
- `:2283` [模板碎片, 13 词, 110 字符] m an ugly fat slut. I wish I were slim.`)}`); } else if (slave.belly >= 1500 && FutureSocieties.isActive(
- `:2284` [模板碎片, 8 词, 98 字符] ) && V.propOutcome === 0 && slave.breedingMark === 0) { text.push(`${Spoken(slave, `I know I
- `:2321` [模板碎片, 30 词, 306 字符] ); } function devotion() { const text = []; if (slave.devotion > 75) { if (slave.tankBaby > 0 || isParentP(slave, V.PC) || (areSisters(slave, V.PC) && slave.actualAge <= V.PC.actualAge) || slave.weekAcquired + slave.actu
- `:2377` [模板碎片, 13 词, 136 字符] `)}`); } else if (slave.preg > -2 && slave.ovaries > 0) { if (slave.pregKnown === 1) { text.push(`${Spoken(slave, `
- `:2396` [模板碎片, 10 词, 99 字符] `)}`); } else if (slave.attrKnown === 1 && slave.attrXX > 80) { text.push(`${Spoken(slave, `
- `:2398` [模板碎片, 10 词, 99 字符] `)}`); } else if (slave.attrKnown === 1 && slave.attrXY > 80) { text.push(`${Spoken(slave, `

## `src/npc/interaction/fPCImpreg.js` （6 条，522 字符）

- `:147` [散文, 8 词, 88 字符] ); slave.devotion += 10; loseVirginity(); } else if (hesitant) { text.push(
- `:200` [散文, 6 词, 53 字符] ); } else if (tooBigBreasts(slave)) { text.push(
- `:206` [散文, 6 词, 51 字符] ); } else if (tooBigBalls(slave)) { text.push(
- `:254` [散文, 7 词, 71 字符] ); } else if (resistant) { if (V.PC.prostate > 1) { fillHim = 
- `:302` [模板碎片, 10 词, 148 字符] ); } } if (FutureSocieties.isActive('FSRestart') && (!slave.breedingMark || V.propOutcome === 0) && V.eugenicsFullControl !== 1) { text.push(
- `:307` [模板碎片, 9 词, 111 字符] ); V.failedElite += 5; } if (FutureSocieties.isActive('FSGenderRadicalist') && slave.mpreg) { text.push(

## `src/npc/interaction/fSlaveSelfImpreg.js` （1 条，109 字符）

- `:472` [散文, 17 词, 109 字符] } having your slaves breed; the Societal Elite are <span class="red"> very displeased</span> by these rumors.

## `src/npc/interaction/fSuckDick.js` （1 条，110 字符）

- `:513` [模板碎片, 11 词, 110 字符] >${He} nods, without much conviction.</span>`); App.Events.addParagraph(node, r); r = []; liquid = 

## `src/npc/interaction/fVagina.js` （4 条，212 字符）

- `:563` [模板碎片, 8 词, 53 字符] upwards, in return you caress ${his} distended sides;
- `:579` [模板碎片, 8 词, 53 字符] upwards, in return you caress ${his} distended sides;
- `:987` [模板碎片, 8 词, 53 字符] upwards, in return you caress ${his} distended sides;
- `:1003` [模板碎片, 8 词, 53 字符] upwards, in return you caress ${his} distended sides;

## `src/npc/interaction/passage/fSlaveImpreg.js` （10 条，1099 字符）

- `:274` [散文, 6 词, 63 字符] ); if (slave.belly + impregnatrix.belly >= 5000) { r.push(
- `:317` [散文, 15 词, 194 字符] ); impregnatrix.devotion += 4; impregnatrix.vagina = 1; } seX(impregnatrix, "vaginal", V.PC, "penetrative", penCountBonus); } else if (canDoAnal(impregnatrix)) { r.push(
- `:347` [散文, 8 词, 84 字符] ); seX(slave, "anal", V.PC, "penetrative", penCountBonus); } else { r.push(
- `:382` [散文, 6 词, 77 字符] ); didImpregnatrix = 1; } else if (canDoAnal(impregnatrix)) { r.push(
- `:388` [散文, 7 词, 82 字符] ); seX(impregnatrix, "oral", V.PC, "penetrative", penCountBonus); } r.push(
- `:449` [模板碎片, 6 词, 97 字符] ); } } if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) { r.push(
- `:454` [模板碎片, 8 词, 108 字符] ); V.failedElite += 1; } if (FutureSocieties.isActive('FSGenderRadicalist') && slave.mpreg) { r.push(
- `:459` [散文, 12 词, 151 字符] ); FutureSocieties.Change("FSGenderRadicalist", 1); } else if (FutureSocieties.isActive('FSGenderFundamentalist')) { if (slave.mpreg) { r.push(
- `:463` [散文, 5 词, 81 字符] ); FutureSocieties.Change("FSGenderFundamentalist", -1); } else { r.push(
- `:466` [模板碎片, 10 词, 162 字符] ); FutureSocieties.Change("FSGenderFundamentalist", 1); } } r.toParagraph(); if (success && slave.pregKnown === 1 || V.pregnancyKnown !== 0) { r.push(

## `src/npc/interaction/passage/matchmaking.js` （1 条，569 字符）

- `:104` [散文, 102 词, 569 字符] You praise their total commitment to sexual slavery, and let them know they'll continue to be sex slaves, but tell them that it's time for them to settle down. They give you identical looks of horror, and fail to notice 

## `src/npc/interaction/slaveOnSlaveFeeding/fSlaveFeed.js` （22 条，2341 字符）

- `:206` [模板碎片, 7 词, 64 字符] ); } else if (slave.rivalryTarget === milkTap.ID) { r.push(
- `:225` [模板碎片, 7 词, 62 字符] ); } } else if (slave.mother === milkTap.ID) { r.push(
- `:228` [模板碎片, 9 词, 79 字符] ); } else if (slave.father === milkTap.ID) { if (incestTake) { r.push(
- `:238` [模板碎片, 7 词, 68 字符] ); } } } else if (milkTap.mother === slave.ID) { r.push(
- `:248` [模板碎片, 7 词, 57 字符] ); } else if (milkTap.father === slave.ID) { r.push(
- `:256` [模板碎片, 6 词, 62 字符] ); } else if (areSisters(slave, milkTap) === 1) { r.push(
- `:264` [模板碎片, 6 词, 62 字符] ); } else if (areSisters(slave, milkTap) === 2) { r.push(
- `:272` [模板碎片, 6 词, 62 字符] ); } else if (areSisters(slave, milkTap) === 3) { r.push(
- `:280` [模板碎片, 12 词, 143 字符] ); } else if ((slave.fetish === "boobs") && (slave.fetishKnown === 1) && (slave.fetishStrength > 60) && (slave.devotion >= -20)) { r.push(
- `:327` [模板碎片, 7 词, 64 字符] ); } else if (milkTap.rivalryTarget === slave.ID) { r.push(
- `:353` [模板碎片, 10 词, 107 字符] ); } else if (milkTap.relationshipTarget === slave.ID) { if (milkTap.relationship === 1) { r.push(
- `:450` [模板碎片, 7 词, 62 字符] ); } } else if (slave.mother === milkTap.ID) { r.push(
- `:471` [模板碎片, 7 词, 57 字符] ); } else if (slave.father === milkTap.ID) { r.push(
- `:621` [散文, 14 词, 157 字符] ); actX(milkTap, "vaginal"); if (canPenetrate(V.PC)) { tryKnockMeUp(milkTap, 40, 0, V.PC); } } else if (canDoAnal(milkTap)) { r.push(
- `:637` [模板碎片, 16 词, 171 字符] ); actX(milkTap, "anal"); if (canPenetrate(V.PC)) { tryKnockMeUp(milkTap, 40, 1, V.PC); } } else if (V.PC.dick !== 0 && milkTap.butt > 4) { r.push(
- `:643` [模板碎片, 7 词, 71 字符] ); } else if (V.PC.dick !== 0 && !hasAnyLegs(milkTap)) { r.push(
- `:797` [散文, 8 词, 82 字符] ); } actX(slave, "vaginal"); } else if (canDoAnal(slave)) { r.push(
- `:833` [模板碎片, 7 词, 69 字符] ); } else if (V.PC.dick !== 0 && hasBothLegs(slave)) { r.push(
- `:865` [模板碎片, 35 词, 394 字符] ); } if (canDoVaginal(slave) && (slave.vagina === 0)) { slave.vagina = 1; slave.devotion -= 5; } else if (canDoAnal(slave) && (slave.anus === 0)) { slave.anus = 1; slave.devotion -= 5; } slave.devotion -= 5; slave.trust 
- `:898` [模板碎片, 10 词, 90 字符] ); actX(slave, "anal"); } else if (V.PC.dick !== 0 && slave.butt > 4) { r.push(
- `:926` [模板碎片, 25 词, 268 字符] ); if (canDoVaginal(slave) && (slave.vagina === 0)) { slave.vagina = 1; } else if (canDoAnal(slave) && (slave.anus === 0)) { slave.anus = 1; } } else if ((slave.devotion <= 50) || (milkTap.devotion <= 50)) { if (canDoVag
- `:953` [模板碎片, 10 词, 90 字符] ); actX(slave, "anal"); } else if (V.PC.dick !== 0 && slave.butt > 4) { r.push(

## `src/npc/retiredCitizens.js` （5 条，994 字符）

- `:127` [散文, 27 词, 158 字符] {He} finds {name} at the tavern and sits down. 'Still drinking that same cheap wine, {name}?' {Name} raises {his} glass. 'Only the best for {his} old friend.'
- `:128` [散文, 27 词, 175 字符] {Name} is sweeping the streets when {he} stops {him}. 'Still working hard, {name}? I see {his} hands haven't changed.' {Name} smiles, 'And {his} eyes still see clearly, {he}.'
- `:131` [散文, 37 词, 218 字符] {He} hands {name} a small box wrapped in fine silk. 'A token of appreciation, {name}. For all the years {he} served.' {Name} opens it to find a set of finely carved dice. 'Thank you, {he}. I'll use {them} to remember.'
- `:136` [散文, 54 词, 322 字符] {His} breath is heavy as {he} pulls {him} close, {his} hands gripping {his} hips. {He} leans down, licking the sweat from {his} brow, {his} tongue sliding down {his} neck until {he} reaches the mark where {his} collar on
- `:141` [散文, 20 词, 121 字符] {He} walks {name} to the gate of {his} estate. 'Until next time, {name}.' {Name} turns, smiling. 'Until next time, {he}.'

## `src/npc/slaveBot/generateSlaveBot.js` （58 条，8870 字符）

- `:269` [模板碎片, 8 词, 83 字符] , btoa(new TextEncoder().encode(text).reduce((a, c) => a + String.fromCharCode(c), 
- `:289` [模板碎片, 33 词, 320 字符] , link); a.click(); return a; }; /** * Adapted from https://github.com/ZoltanAI/character-editor * * @param {object} characterCard Finished Character card * @returns {File} */ App.UI.SlaveInteract.SlaveBot.exportJsonFile
- `:302` [模板碎片, 22 词, 223 字符] }); return file; }; /** * @param {FC.SlaveState} slaveState Slave state */ App.UI.SlaveInteract.SlaveBot.exportFile = async (slaveState) => { try { /** @type {string} */ let imageUrl; if (V.aiCachingStrategy === 
- `:336` [模板碎片, 18 词, 150 字符] ); const png = App.UI.SlaveInteract.SlaveBot.Png.Generate(imageArrayBuffer, json); const file = new File([png], `${characterCardObj.data.name || 
- `:352` [模板碎片, 18 词, 150 字符] ); const png = App.UI.SlaveInteract.SlaveBot.Png.Generate(imageArrayBuffer, json); const file = new File([png], `${characterCardObj.data.name || 
- `:439` [散文, 6 词, 48 字符] ); // Slave age (consider visible age) r.push(
- `:493` [散文, 21 词, 175 字符] ); } // DESCRIPTION r.push("\r\nDescription: "); // Eyes // eye color (orig vs. current?), Add check for no eyes (does it matter?) if (slave.fuckdoll > 0) { r.push(
- `:507` [散文, 20 词, 166 字符] ); } if (slave.fuckdoll > 0) { r.push("mute, "); // Add fuckdoll additions (ADAPTATION) to any of above skipped descriptors here NG } else { // Skin r.push(
- `:550` [散文, 45 词, 358 字符] ); // Add "hair" to hairstyles that need it to make sense (e.g. "messy" becomes "messy hair" but "dreadlocks" stays as is) if (["braided", "curled", "eary", "bun", "messy bun", "tails", "drills", "luxurious", "messy", "n
- `:570` [散文, 6 词, 54 字符] ); } else if (slave.height > 180) { descParts.push(
- `:572` [散文, 8 词, 78 字符] ); } // Weight. Ignore average if (slave.weight < -95) { descParts.push(
- `:577` [散文, 6 词, 54 字符] ); } else if (slave.weight < -30) { descParts.push(
- `:579` [散文, 6 词, 53 字符] ); } else if (slave.weight > 95) { descParts.push(
- `:581` [散文, 6 词, 53 字符] ); } else if (slave.weight > 30) { descParts.push(
- `:583` [散文, 11 词, 95 字符] ); } // Boobs. Ignore Average. Add lactation? NG if (slave.boobs < 300) { descParts.push(
- `:594` [散文, 8 词, 73 字符] ); } // Butt. Ignore average if (slave.butt <= 1) { descParts.push(
- `:603` [散文, 6 词, 68 字符] ); } // Musculature if (slave.muscles < -31) { descParts.push(
- `:608` [散文, 6 词, 54 字符] ); } else if (slave.muscles > 50) { descParts.push(
- `:610` [散文, 12 词, 96 字符] ); } // Check amputee (add missing just arms/legs) if (isAmputee(slave)) { descParts.push(
- `:615` [散文, 7 词, 67 字符] ); } // Check pregnant if (slave.preg > 30) { descParts.push(
- `:622` [模板碎片, 13 词, 124 字符] ); } // Check teeth if (slave.teeth === "straightening braces" || slave.teeth === "cosmetic braces") { descParts.push(
- `:627` [模板碎片, 7 词, 63 字符] ); } else if (slave.teeth === "removable") { descParts.push(
- `:633` [模板碎片, 13 词, 131 字符] ); } // BACKGROUND if (!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN) { if (slave.career === "a slave") { r.push(
- `:647` [模板碎片, 14 词, 138 字符] ); if (!slave.fuckdoll) { // FETISH // Paraphilias listed and prompted if (slave.sexualFlaw === SexualFlaw.CUMADDICT) { r.push(
- `:653` [模板碎片, 7 词, 72 字符] ); } else if (slave.sexualFlaw === SexualFlaw.ANALADDICT) { r.push(
- `:655` [模板碎片, 7 词, 69 字符] ); } else if (slave.sexualFlaw === SexualFlaw.NEGLECT) { r.push(
- `:657` [模板碎片, 7 词, 71 字符] ); } else if (slave.sexualFlaw === SexualFlaw.ATTENTION) { r.push(
- `:659` [模板碎片, 7 词, 71 字符] ); } else if (slave.sexualFlaw === SexualFlaw.BREASTEXP) { r.push(
- `:661` [模板碎片, 10 词, 89 字符] ); // is this right } else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { r.push(
- `:663` [模板碎片, 11 词, 114 字符] ); } else if (slave.sexualFlaw === SexualFlaw.ABUSIVE || slave.sexualFlaw === SexualFlaw.MALICIOUS) { r.push(
- `:683` [散文, 7 词, 68 字符] ); } else if (slave.skill.entertainment > 61) { abilParts.push(
- `:734` [模板碎片, 16 词, 143 字符] ); } // RULES let rulesParts = []; if (!slave.fuckdoll) { // Speech (also check for mute) if (slave.voice === 0) { rulesParts.push(
- `:742` [模板碎片, 8 词, 75 字符] ); } else if (slave.rules.speech === "restrictive") { rulesParts.push(
- `:744` [模板碎片, 19 词, 162 字符] ); } // Masturbation rules, also check for ability to molest other slaves (release cases?) if (slave.rules.release.masturbation === 0) { rulesParts.push(
- `:748` [模板碎片, 13 词, 97 字符] ); } // How they address the user, if not mute if (slave.voice !== 0) { rulesParts.push(
- `:757` [散文, 16 词, 141 字符] ); } // TATTOOS - Too much context for impact? let tattooParts = []; if (!slave.fuckdoll) { if (slave.armsTat) { tattooParts.push(
- `:778` [模板碎片, 8 词, 97 字符] ); } } // CHASTITY let chasParts = []; if (slave.chastityVagina === 1) { chasParts.push(
- `:785` [模板碎片, 5 词, 57 字符] ); } if (slave.chastityPenis === 1) { chasParts.push(
- `:788` [模板碎片, 5 词, 56 字符] ); } if (slave.chastityAnus === 1) { chasParts.push(
- `:794` [模板碎片, 7 词, 101 字符] ); } // PROSTHETICS if (hasBothProstheticArms(slave) && hasBothProstheticLegs(slave)) { r.push(
- `:799` [散文, 5 词, 56 字符] ); } else if (hasBothProstheticArms(slave)) { r.push(
- `:801` [散文, 5 词, 56 字符] ); } else if (hasBothProstheticLegs(slave)) { r.push(
- `:803` [模板碎片, 49 词, 488 字符] ); } return r.join(""); }; /** * Generates relationships content for the slave * * @param {FC.SlaveState} slave Slavestate * @returns {string} */ App.UI.SlaveInteract.SlaveBot.Generate.relationships = (slave) => { let r 
- `:831` [模板碎片, 18 词, 179 字符] ); } } } // Rival if (!slave.fuckdoll) { const rival = slave.rivalry > 0 ? getSlave(slave.rivalryTarget) : null; if (rival) { if (slave.rivalry <= 1) { r.push(
- `:845` [模板碎片, 35 词, 316 字符] ); } } } return r.join(""); }; /** * * @returns {string} Standard prompt */ App.UI.SlaveInteract.SlaveBot.Generate.standardPrompt = () => { let r = []; // PERMANENT CHAR PROMPT PART - Does not rely on any slave attribute
- `:883` [散文, 9 词, 88 字符] ); } } else { r.push("{{char}} comes in, "); if (slave.trust < -95) { r.push(
- `:908` [散文, 6 词, 76 字符] ); } } // Devotion switches if (slave.devotion < -95) { r.push(
- `:926` [模板碎片, 14 词, 135 字符] ); } } r.push("\r\n"); // Check Voice and Vocal Rules if (slave.voice === 0 || slave.rules.speech === "restrictive") { r.push(
- `:935` [模板碎片, 29 词, 291 字符] ); } return r.join(""); }; /** * @param {FC.SlaveState} slave Slavestate * @returns {string} Personality description */ App.UI.SlaveInteract.SlaveBot.Generate.personality = (slave) => { let r = []; r.push("\r\n{{char}} i
- `:949` [模板碎片, 110 词, 1150 字符] ); // Devotion if (slave.fetish !== Fetish.MINDBROKEN) { if (slave.devotion < -95) { r.push("hate-filled, "); } else if (slave.devotion < -50) { r.push("hateful, "); } else if (slave.devotion < -20) { r.push("reluctant, 
- `:1001` [模板碎片, 29 词, 281 字符] ); } return r.join(""); }; /** * Generates player summary for character cards. * * @returns {string} Player summary */ App.UI.SlaveInteract.SlaveBot.Generate.playerSummary = () => { // sections here taken from pLongDescr
- `:1017` [模板碎片, 11 词, 126 字符] ); if (!PC.nationality || V.seeNationality !== 1 || PC.nationality === "Stateless" || PC.nationality === "slave") { r.push(
- `:1019` [模板碎片, 9 词, 82 字符] ); } else if (PC.nationality === "Zimbabwean" && PC.race === "white") { r.push(
- `:1021` [模板碎片, 6 词, 56 字符] ); } else if (PC.nationality === "Vatican") { r.push(
- `:1036` [模板碎片, 7 词, 62 字符] ); } else if (PC.markings === "heavily freckled") { r.push(
- `:1040` [散文, 14 词, 125 字符] ); r.push(App.Desc.Player.face(PC) + " "); let ageDifference = ''; if (PC.visualAge > PC.actualAge) { ageDifference = 
- `:1046` [散文, 7 词, 63 字符] ; } else if (PC.visualAge < PC.actualAge) { ageDifference = 
- `:1470` [模板碎片, 92 词, 883 字符] , constant: false, // selectively applied selective: false, insertion_order: 100, enabled: true, position: "after_char", extensions: { position: 1, exclude_recursion: false, display_index: 0, probability: 100, useProbabi

## `src/npc/slaveBot/slaveBotGreetings.js` （50 条，11404 字符）

- `:57` [模板碎片, 6 词, 85 字符] ); } else if (s.dick > 0 && s.balls === 0 && !canAchieveErection(s)) { r.push(
- `:68` [模板碎片, 8 词, 119 字符] ); } if (s.belly >= 10000 || s.weight > 95) { r.push(belly); if (s.bellyPreg >= 3000) { r.push(
- `:94` [模板碎片, 29 词, 380 字符] ); return r.join(" "); }, prereqs: [ /* TESTING */ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.devotion >= -20, s => s.trust >= -50, ] }, { getGreeting: (s) => { const { His, He, he, his, him, him
- `:218` [散文, 5 词, 71 字符] ); } else if (SlaveStatsChecker.checkForLisp(s)) { t.push( 
- `:252` [散文, 5 词, 75 字符] ); } else if (s.intelligence + s.intelligenceImplant > 50) { t.push(
- `:287` [模板碎片, 8 词, 59 字符]  (though, of course, ${he}'s anything but physically small)
- `:287` [模板碎片, 35 词, 416 字符] ); } return t.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canStand, hasAnyArms, s => s.devotion > 20, ] }, { getGreeting: (s) => { const { His, He, he, his, him, himself, girl } = getPronouns(s); const 
- `:312` [模板碎片, 5 词, 67 字符] ); } else if (s.dick > 4 && canAchieveErection(s)) { r.push(
- `:314` [模板碎片, 5 词, 67 字符] ); } else if (s.dick > 2 && canAchieveErection(s)) { r.push(
- `:316` [模板碎片, 5 词, 67 字符] ); } else if (s.dick > 0 && canAchieveErection(s)) { r.push(
- `:332` [模板碎片, 5 词, 80 字符] ); if (s.aphrodisiacs > 0 || s.inflationType === "aphrodisiac") { r.push(
- `:334` [模板碎片, 12 词, 128 字符] ); } else if (s.piercing.genitals.smart && s.clitSetting !== "none") { r.push(His); if (s.vagina > -1) { r.push(
- `:346` [模板碎片, 34 词, 457 字符] ); return r.join(" "); }, prereqs: [ // TESTING s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, canTalk, s => s.devotion <= 50, s => s.devotion >= -20 ] }, { getGreeting: (s) => { const { His, He, he, his, h
- `:416` [散文, 6 词, 76 字符] ); } } else if (s.preg > s.pregData.normalBirth / 1.33) { r.push(
- `:476` [散文, 5 词, 72 字符] ); if (s.dick > 0) { if (canAchieveErection(s)) { r.push(
- `:490` [散文, 8 词, 85 字符] ); if (canSee(s)) { r.push(App.Desc.eyesColor(s)); } else { r.push(
- `:500` [模板碎片, 28 词, 376 字符] ); } return r.join(" "); }, prereqs: [ /* TESTING */ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, canWalk, s => s.devotion > 20, s => s.trust > -10 ] }, { getGreeting: (s) => { const { His, He, he, his, him, himself 
- `:527` [模板碎片, 31 词, 404 字符] ); return r.join(" "); }, prereqs: [ /* TESTING */ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.trust > 20, s => s.devotion > 50 ] }, { getGreeting: (s) => { const { His, He, he, his, him, himself 
- `:596` [模板碎片, 38 词, 461 字符] ); return r.join(" "); }, prereqs: [ /* TESTING */ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, canTalk, s => s.trust < -50, s => s.devotion <= 20 ] }, { getGreeting: (s) => { const { His, He, he, his, hi
- `:695` [模板碎片, 37 词, 468 字符] ); } return r.join(" "); }, prereqs: [ /* TESTING */ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.vagina !== 0, s => s.anus !== 0, s => s.devotion <= 50 ] }, { getGreeting: (s) => { const { His, He
- `:736` [模板碎片, 39 词, 536 字符] ); return r.join(" "); }, prereqs: [ /* TESTING */ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.trust <= 20, s => s.trust >= -75, s => s.devotion <= 30, s => s.devotion >= -20 ] }, { getGreeting: (
- `:847` [模板碎片, 5 词, 66 字符] ); } else if (canDoAnal(s) && !canDoVaginal(s)) { r.push(
- `:907` [模板碎片, 5 词, 75 字符] ); } } else if (!canAchieveErection(s) && s.dick > 10) { r.push(
- `:910` [模板碎片, 5 词, 68 字符] ); } else if (!canAchieveErection(s) && s.dick > 0) { r.push(
- `:914` [模板碎片, 5 词, 63 字符] ); } else if (canDoAnal(s) && canDoVaginal(s)) { r.push(
- `:955` [模板碎片, 32 词, 394 字符] ); } return r.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, canTalk, s => s.devotion > 50, s => s.trust > 20 ] }, { getGreeting: (s) => { const { He, he, his, him, himself } = getP
- `:993` [模板碎片, 32 词, 393 字符] ); return t.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, canMove, canTalk, s => s.trust < -50, s => s.devotion <= 50, ] }, { getGreeting: (s) => { const {His, He, he, his, him} = getPronouns(
- `:1195` [模板碎片, 39 词, 492 字符] ); return t.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canStand, hasAnyArms, canSee, s => s.trust > 20, s => s.devotion > 20, s => s.belly < 300000 ] }, { getGreeting: (s) => { const { He, he, his, him
- `:1226` [模板碎片, 24 词, 332 字符] ); return r.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, s => s.devotion > 20, s => s.fetishKnown === 1, s => s.fetish === "cumslut" ] }, { getGreeting: (s) => { const { He, he, him, his, himself, girl }
- `:1259` [模板碎片, 37 词, 476 字符] ); return t.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canWalk, canSee, canHear, hasAnyArms, s => s.devotion >= 50, s => s.trust <= 20 ] }, { getGreeting: (s) => { const { His, He, he, his, him, girl }
- `:1319` [模板碎片, 51 词, 614 字符] ); return r.join(" "); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.devotion <= 20, s => s.devotion >= -50, ] }, { getGreeting: (s) => { const { He, he, His, his, him, himself, girl, 
- `:1658` [模板碎片, 11 词, 176 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.assignment !== Job.QUARTER, s => s.boobs > 600, s => s.boobShape === 
- `:1683` [模板碎片, 9 词, 136 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, canTalk, canHear, s => s.fetish === 
- `:1754` [散文, 17 词, 91 字符] I really enjoy my role as your slave, but I just don't feel like my new life stimulates me.
- `:1758` [模板碎片, 8 词, 120 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, s => (canWalk(s) || (canMove(s) && s.rules.mobility === 
- `:1787` [模板碎片, 7 词, 113 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canTalk, canSee, s => s.behavioralFlaw === 
- `:1817` [模板碎片, 10 词, 181 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canStand, hasAnyArms, s => s.devotion <= 20 && s.devotion >= -50, s => s.trust >= -20, s => s.fetish !== 
- `:1859` [模板碎片, 10 词, 181 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canStand, hasAnyArms, s => s.devotion <= 20 && s.devotion >= -50, s => s.trust >= -20, s => s.fetish !== 
- `:1889` [模板碎片, 6 词, 112 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, s => s.devotion <= 50, s => s.sexualFlaw === 
- `:1923` [模板碎片, 35 词, 393 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, s => canMove(s) || hasAnyLegs(s), s => s.devotion < 45 ] }, { getGreeting: (s) => { const { His, hers, He, he, his, him, himself, woman, girl, loli } = getPronouns(s)
- `:2335` [模板碎片, 29 词, 409 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, canMove, s => s.devotion >= -20, s => (canDoAnal(s) || canDoVaginal(s)), s => s.lactation > 1, s => s.boobs > 500 ] }, { getGreeting: (s) => { const { His, He, he, hi
- `:2376` [模板碎片, 10 词, 164 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, canTalk, s => s.slaveName !== s.birthName, s => s.birthName !== 
- `:2400` [散文, 25 词, 149 字符] I hate this shit. I come and come and come but it's just physical. I haven't felt close to anyone ever since I've been on these fucking aphrodisiacs.
- `:2404` [模板碎片, 8 词, 141 字符] ); }, prereqs: [ s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, s => s.aphrodisiacs > 0 || s.inflationType === 
- `:2410` [模板碎片, 21 词, 270 字符] , s => s.addict > 20, s => s.devotion > 20 || s.trust < -20 ] }, { getGreeting: (s) => { const { He, His, he, his, him, himself } = getPronouns(S.Stewardess); const { He2, he2, his2, him2, himself2 } = getPronouns(s).app
- `:2444` [模板碎片, 52 词, 538 字符] ); }, prereqs: [ // This one's unique in that it only exports if NPC is assigned as Servant () => !!S.Stewardess, () => S.Stewardess.actualAge >= 30 || V.AgePenalty === 0, s => [Job.HOUSE, Job.QUARTER].includes(s.assignm
- `:2488` [模板碎片, 6 词, 74 字符] ); if (canPenetrate(S.HeadGirl) && (S.HeadGirl.dick > 2)) { r.push(
- `:2589` [散文, 6 词, 76 字符] ); switch (V.assistant.appearance) { case "monstergirl": r.push(
- `:2645` [模板碎片, 31 词, 459 字符] ); return r.join(" "); }, prereqs: [ () => V.assistant.appearance !== "normal", () => V.assistant.personality === 1, s => s.fetish !== Fetish.MINDBROKEN, hasAnyArms, hasAnyLegs, canTalk, s => s.devotion >= -20, s => s.de
- `:2666` [模板碎片, 5 词, 99 字符] ); return r.join(" "); }, prereqs: [ (s) => s.trust > 0 ] }, { getGreeting: (s) => 

## `src/npc/startingGirls/startingGirls.js` （3 条，295 字符）

- `:2350` [模板碎片, 6 词, 67 字符] , () => slave.counter = new App.Entity.SlaveActionCountersState(), 
- `:2350` [模板碎片, 19 词, 148 字符] ); for (const key of counters) { const title = titles.get(key) || capFirstChar(key); options.addOption(title, key, slave.counter) .addValue(
- `:2364` [散文, 9 词, 80 字符] ]; // normally restricted, but allowed for starting girls const blacklist = [

## `src/npc/surgery/bodySwap/bodySwapReaction.js` （234 条，27076 字符）

- `:427` [模板碎片, 17 词, 175 字符] ); body.devotion += 5; } } else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/ r.push(
- `:436` [散文, 12 词, 144 字符] ); body.devotion += 5; } } else if (body.boobsImplant >= soul.boobsImplant + 20000) { /* (Extreme bigger implants)*/ r.push(
- `:440` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:446` [散文, 14 词, 154 字符] ); body.devotion -= 10; body.trust -= 10; } } else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/ r.push(
- `:451` [模板碎片, 6 词, 62 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:453` [模板碎片, 6 词, 69 字符] ); } if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:460` [模板碎片, 22 词, 226 字符] ); body.devotion -= 5; body.trust -= 5; } } else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/ if (body.devotion > 20) { r.push(
- `:674` [模板碎片, 16 词, 165 字符] ); body.devotion += 5; } } else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/ if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:683` [模板碎片, 23 词, 235 字符] ); body.devotion -= 5; } } else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/ if (body.devotion > 20) { r.push(
- `:690` [模板碎片, 18 词, 186 字符] ); } body.devotion -= 5; } else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/ if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:699` [模板碎片, 16 词, 157 字符] ); body.devotion -= 2; } } else { /* (No change (less than a 100 cc's of change)*/ if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:706` [散文, 7 词, 85 字符] ); if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/ r.push(
- `:711` [散文, 7 词, 85 字符] ); if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/ r.push(
- `:713` [模板碎片, 12 词, 148 字符] ); body.devotion += 2; } } } } if (body.piercing.areola.weight !== 0 && soul.piercing.areola.weight === 0) { r.push(
- `:720` [模板碎片, 18 词, 181 字符] ); } /* (if lactation status has changed)*/ if (body.lactation > 0 && soul.lactation === 0) { /* (lactating now, wasn't before)*/ if (body.boobs >= 300) { r.push(
- `:733` [模板碎片, 6 词, 66 字符] ); } if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:740` [模板碎片, 16 词, 153 字符] ); } } else if (body.fetish === Fetish.MINDBROKEN) { // TODO: write me } else if (body.lactation > 1 && soul.lactation === 1) { r.push(
- `:745` [模板碎片, 7 词, 76 字符] ); } else if (body.lactation === 1 && soul.lactation === 2) { r.push(
- `:747` [模板碎片, 7 词, 74 字符] ); } else if (body.lactation === 0 && soul.lactation > 0) { r.push(
- `:749` [模板碎片, 7 词, 72 字符] ); } else if (body.lactation > 0 && soul.lactation > 0) { r.push(
- `:754` [模板碎片, 15 词, 134 字符] ); } if (body.nipples !== soul.nipples && body.fetish !== Fetish.MINDBROKEN) { /* (if nipples have changed shape)*/ r.push(
- `:770` [散文, 6 词, 66 字符] ); switch (body.nipples) { case "fuckable": r.push(
- `:788` [模板碎片, 6 词, 64 字符] ); if (body.piercing.nipple.weight !== 0) { r.push(
- `:796` [模板碎片, 6 词, 64 字符] ); if (body.piercing.nipple.weight !== 0) { r.push(
- `:804` [模板碎片, 17 词, 175 字符] ); } if (body.piercing.nipple.weight !== 0 && soul.piercing.nipple.weight === 0 && body.nipples !== "inverted" && body.nipples !== "partially inverted") { r.push(
- `:807` [模板碎片, 17 词, 167 字符] ); } } /* (if breasts have changed shape)*/ if (body.boobShape !== soul.boobShape && body.boobs > 300 && body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:813` [模板碎片, 8 词, 78 字符] ); if (body.boobShape === "saggy") { /* (drooping or older)*/ r.push(
- `:815` [模板碎片, 7 词, 70 字符] ); } else if (body.boobShape === "downward-facing") { r.push(
- `:817` [模板碎片, 7 词, 63 字符] ); } else if (body.boobShape === "wide-set") { r.push(
- `:825` [模板碎片, 7 词, 76 字符] ); } } else if (body.boobShape === "torpedo-shaped") { r.push(
- `:832` [模板碎片, 6 词, 71 字符] ); } } else if (body.boobShape === "spherical") { r.push(
- `:842` [模板碎片, 15 词, 163 字符] ); } } if (canSee(body) && body.fetish !== Fetish.MINDBROKEN) { App.Events.addParagraph(el, r); r = []; if (soul.voice === 0) { r.push(
- `:884` [散文, 9 词, 92 字符] ); App.Events.addParagraph(el, r); r = []; } else if (canSee(body)) { r.push(
- `:892` [散文, 13 词, 155 字符] ); App.Events.addParagraph(el, r); r = []; } else { App.Events.addParagraph(el, r); r = []; } if (hasAnyLegs(body)) { r.push(
- `:905` [模板碎片, 9 词, 97 字符] ); } if (body.heels === 1 || !canWalk(body)) { if (body.heels === 1) { r.push(
- `:911` [模板碎片, 6 词, 69 字符] ); } if (body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:928` [散文, 8 词, 91 字符] ); } /* (height changes) */ if (body.height >= soul.height + 10) { r.push(
- `:932` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:939` [模板碎片, 14 词, 142 字符] ); body.trust += 1; } } else if (body.height <= soul.height - 10) { if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:967` [模板碎片, 15 词, 131 字符] ); if (body.fetish !== Fetish.MINDBROKEN && canSee(body)) { if (body.race !== soul.race) { /* (race changes)*/ r.push(
- `:979` [散文, 7 词, 87 字符] ); body.devotion -= 20; } } else if (body.devotion <= 50) { r.push(
- `:983` [模板碎片, 12 词, 138 字符] ); body.devotion += 1; } } if (body.bald === 1 && soul.bald === 0) { /* (+baldness)*/ if (canSee(body)) { r.push(
- `:994` [模板碎片, 6 词, 60 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1000` [模板碎片, 13 词, 139 字符] ); body.devotion -= 3; } } else if (body.bald === 0 && soul.bald === 1) { /* (-baldness)*/ if (canSee(body)) { r.push(
- `:1009` [模板碎片, 6 词, 60 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1016` [模板碎片, 10 词, 97 字符] ); } } else if (body.bald === 1 && soul.bald === 1) { if (canSee(body)) { r.push(
- `:1033` [模板碎片, 17 词, 215 字符] ); } } /* (age)*/ if (body.physicalAge >= soul.physicalAge + 5 || (body.physicalAge > 18 && soul.physicalAge < 16)) { /* (older)*/ if (body.physicalAge > 18 && soul.physicalAge < 16) { r.push(
- `:1053` [模板碎片, 6 词, 69 字符] ); } if (body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:1058` [模板碎片, 5 词, 78 字符] ); if (V.policies.retirement.physicalAgePolicy === 1) { r.push(
- `:1064` [模板碎片, 11 词, 145 字符] ); body.devotion -= (body.physicalAge - soul.physicalAge) * 2; if (V.policies.retirement.physicalAgePolicy === 1) { r.push(
- `:1069` [模板碎片, 19 词, 262 字符] ); body.trust -= (body.physicalAge - soul.physicalAge * 2); } } if ( (body.ovaries === 1 || body.mpreg === 1) && body.pubertyXX === 1 && soul.pubertyXX === 0 && isFertile(body, true) ) { r.push(
- `:1079` [模板碎片, 8 词, 101 字符] ); } if (body.balls > 0 && body.pubertyXY === 1 && soul.pubertyXY === 0) { r.push(
- `:1082` [模板碎片, 7 词, 82 字符] ); } } } else if (body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:1094` [模板碎片, 5 词, 76 字符] ); if (V.policies.retirement.physicalAgePolicy === 1) { r.push(
- `:1100` [模板碎片, 11 词, 142 字符] ); body.devotion -= (body.physicalAge - soul.physicalAge) * 2; if (V.policies.retirement.physicalAgePolicy === 1) { r.push(
- `:1105` [模板碎片, 20 词, 238 字符] ); body.trust -= (body.physicalAge - soul.physicalAge * 2); } } } } else if (body.physicalAge <= soul.physicalAge - 5 || (body.physicalAge < 18 && body.physicalAge < soul.physicalAge)) { /* (younger)*/ r.push(
- `:1115` [散文, 7 词, 83 字符] ); if (soul.physicalAge >= 18) { if (body.physicalAge < 4) { r.push(
- `:1126` [模板碎片, 27 词, 360 字符] ); } } if (body.fetish !== Fetish.MINDBROKEN) { let puberty = 0; if ( ( (body.physicalAge < body.pubertyAgeXX && (body.ovaries === 1 || body.mpreg === 1) ) || (body.physicalAge < body.pubertyAgeXY && body.balls > 0) ) &&
- `:1140` [模板碎片, 7 词, 101 字符] ); puberty = 1; } if (body.devotion > 20) { if (puberty === 1) { r.push(
- `:1147` [模板碎片, 13 词, 159 字符] ); body.devotion += Math.max(soul.physicalAge - body.physicalAge, 10); } if (V.policies.retirement.physicalAgePolicy === 1) { r.push(
- `:1159` [模板碎片, 15 词, 183 字符] ); body.devotion += Math.max(soul.physicalAge - body.physicalAge, 10); body.trust -= 5; } if (V.policies.retirement.physicalAgePolicy === 1) { r.push(
- `:1166` [模板碎片, 11 词, 131 字符] ); } } } } /* weight*/ if (body.weight >= soul.weight + 5 || body.weight <= soul.weight - 5) { r.push(
- `:1176` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1178` [模板碎片, 9 词, 105 字符] ); } else if (body.devotion > 50) { if (body.behavioralFlaw === "gluttonous") { r.push(
- `:1181` [模板碎片, 8 词, 99 字符] ); body.devotion += 1; } else if (body.behavioralFlaw === "anorexic") { r.push(
- `:1184` [模板碎片, 6 词, 73 字符] ); } else if (body.behavioralQuirk === "insecure") { r.push(
- `:1186` [模板碎片, 12 词, 143 字符] ); body.devotion += 1; body.trust += 1; } else if (body.behavioralQuirk === "fitness" && body.weight > 30) { r.push(
- `:1196` [模板碎片, 6 词, 98 字符] ); } } } else { if (body.behavioralFlaw === "gluttonous") { r.push(
- `:1203` [模板碎片, 8 词, 108 字符] ); } body.devotion += 1; } else if (body.behavioralFlaw === "anorexic") { r.push(
- `:1207` [模板碎片, 10 词, 124 字符] ); body.devotion -= 3; body.trust -= 3; } else if (body.behavioralQuirk === "insecure") { r.push(
- `:1211` [模板碎片, 8 词, 92 字符] ); } else if (body.behavioralQuirk === "fitness" && body.weight > 30) { r.push(
- `:1216` [散文, 7 词, 108 字符] ); body.devotion -= 5; if (FutureSocieties.isActive('FSSlimnessEnthusiast')) { r.push(
- `:1219` [散文, 8 词, 117 字符] ); body.devotion -= 5; } else if (FutureSocieties.isActive('FSHedonisticDecadence')) { r.push(
- `:1230` [模板碎片, 7 词, 78 字符] ); if (body.fetish === Fetish.MINDBROKEN) { /* mindbroken*/ r.push(
- `:1245` [模板碎片, 11 词, 135 字符] ); } } } } /* muscle*/ if (body.muscles >= soul.muscles + 5 || body.muscles <= soul.muscles - 5) { r.push(
- `:1255` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 50) { r.push(
- `:1260` [模板碎片, 8 词, 103 字符] ); if (body.genes === "XX" && !FutureSocieties.isActive('FSPhysicalIdealist')) { r.push(
- `:1275` [模板碎片, 28 词, 296 字符] ); body.devotion -= 3; body.trust -= 3; } } } /* (pregnancy/belly changes)*/ let weightChange = 0;/* used to segue to weight after pregnancy/belly implants*/ if (body.pregKnown === 1 && soul.preg > 0) { App.Events.addPar
- `:1287` [模板碎片, 8 词, 91 字符] ); if (body.bellyPreg < 100) { if (body.counter.birthsTotal === 0) { r.push(
- `:1290` [散文, 6 词, 64 字符] ); } else if (body.counter.birthsTotal > 0) { r.push(
- `:1305` [模板碎片, 15 词, 166 字符] ); } if (body.fetish !== Fetish.MINDBROKEN) { if (body.bellyPreg >= 100 || body.counter.birthsTotal > 0) { if (body.devotion > 50) { r.push(
- `:1318` [模板碎片, 17 词, 203 字符] ); body.devotion -= 3; } } } else if (body.fetish === "pregnancy") { if (body.bellyPreg >= 100 || body.counter.birthsTotal > 0) { if (body.devotion > 50) { r.push(
- `:1333` [模板碎片, 17 词, 214 字符] ); } } } weightChange = 1; } else if (body.bellyImplant > soul.bellyImplant && body.bellyImplant >= 100) { /* belly implant filled*/ App.Events.addParagraph(el, r); r = []; r.push(
- `:1364` [模板碎片, 13 词, 152 字符] ); body.devotion -= 1; } if (soul.pregKnown === 1) { if (body.fetish === "pregnancy") { if (body.devotion > 50) { r.push(
- `:1370` [散文, 7 词, 83 字符] ); body.devotion -= 5; } else if (body.devotion > 20) { r.push(
- `:1376` [模板碎片, 12 词, 138 字符] ); body.devotion -= 15; } } else if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 50) { r.push(
- `:1413` [散文, 19 词, 230 字符] ); body.devotion -= 10; body.trust -= 10; } } weightChange = 1; } else if (body.bellyImplant < soul.bellyImplant) { /* belly implant reduced*/ App.Events.addParagraph(el, r); r = []; r.push(
- `:1441` [模板碎片, 11 词, 163 字符] ); body.trust -= 1; } weightChange = 1; } /* stomach*/ if (weightChange !== 1) { App.Events.addParagraph(el, r); r = []; r.push(
- `:1453` [散文, 7 词, 75 字符] ); } if (body.weight >= soul.weight + 30) { /* (fatter)*/ r.push(
- `:1456` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1461` [模板碎片, 10 词, 115 字符] ); body.devotion -= 5; } } if (body.bellySag > soul.bellySag && body.belly < 100) { r.push(
- `:1466` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1471` [模板碎片, 11 词, 125 字符] ); body.devotion -= 2; } } } else if (body.bellySag < soul.bellySag && body.belly < 100) { r.push(
- `:1476` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1481` [散文, 10 词, 126 字符] ); body.devotion += 1; } } } } else if (body.weight <= soul.weight - 30) { /* (thinner)*/ r.push(
- `:1487` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1492` [模板碎片, 10 词, 115 字符] ); body.devotion += 1; } } if (body.bellySag > soul.bellySag && body.belly < 100) { r.push(
- `:1497` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1502` [模板碎片, 11 词, 125 字符] ); body.devotion -= 2; } } } else if (body.bellySag < soul.bellySag && body.belly < 100) { r.push(
- `:1507` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1512` [模板碎片, 13 词, 146 字符] ); body.devotion += 1; } } } } else if (body.bellySag > soul.bellySag && body.belly < 100) { /* (belly sag)*/ r.push(
- `:1518` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1523` [模板碎片, 12 词, 138 字符] ); body.devotion -= 2; } } } else if (body.bellySag < soul.bellySag && body.belly < 100) { /* (subtracted)*/ r.push(
- `:1528` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1533` [模板碎片, 11 词, 127 字符] ); body.devotion += 1; } } } else if (body.weight < 10 && body.muscles > 5 && body.belly < 100) { r.push(
- `:1538` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1548` [模板碎片, 10 词, 98 字符] ); } if (body.piercing.navel.weight !== 0 && soul.piercing.navel.weight === 0) { r.push(
- `:1556` [模板碎片, 6 词, 60 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1562` [散文, 9 词, 91 字符] ); body.devotion -= 1; } } else if (body.waist < soul.waist - 40) { r.push(
- `:1566` [模板碎片, 6 词, 60 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1572` [模板碎片, 16 词, 179 字符] ); body.devotion -= 1; body.trust += 1; } } /* corset piercing */ if (body.piercing.corset.weight !== 0 && soul.piercing.corset.weight === 0) { r.push(
- `:1585` [模板碎片, 15 词, 151 字符] ); /* (changed genitals)*/ if (soul.vagina > -1) { /* (had a vagina)*/ if (body.dick > 0 && soul.dick > 0) { /* (had a penis)*/ r.push(
- `:1590` [模板碎片, 10 词, 101 字符] ); if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:1592` [模板碎片, 9 词, 90 字符] ); } else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:1594` [模板碎片, 9 词, 90 字符] ); } else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) { r.push(
- `:1600` [模板碎片, 8 词, 80 字符] ); } else if (body.dick > 0 && soul.dick === 0) { /* (+penis)*/ r.push(
- `:1610` [散文, 9 词, 72 字符] ); } else { /* (did not keep vagina, +penis or not)*/ r.push(
- `:1612` [模板碎片, 9 词, 92 字符] ); } } else if (body.dick === 0 && soul.dick > 0) { /* (had a penis)*/ r.push(
- `:1633` [散文, 10 词, 96 字符] ); } } else if (soul.dick > 0) { /* (had a penis)*/ if (body.dick > 0) { r.push(
- `:1637` [模板碎片, 10 词, 101 字符] ); if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:1639` [模板碎片, 9 词, 90 字符] ); } else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:1641` [模板碎片, 9 词, 90 字符] ); } else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) { r.push(
- `:1652` [模板碎片, 10 词, 101 字符] ); if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:1663` [模板碎片, 10 词, 98 字符] ); if (body.dick > 0 && body.vagina > -1 && body.balls > 0 && body.scrotum > 0) { r.push(
- `:1677` [模板碎片, 14 词, 146 字符] ); } } let cockChanged = 0; /* (penis changes)*/ if (body.dick !== soul.dick && body.dick !== 0 && soul.dick !== 0) { r.push(
- `:1692` [模板碎片, 6 词, 60 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1694` [散文, 10 词, 91 字符] ); } else if (body.devotion > 20) { if (body.dick > soul.dick + 4) { r.push(
- `:1697` [散文, 9 词, 83 字符] ); body.devotion += 3; } else if (body.dick > soul.dick) { r.push(
- `:1724` [散文, 9 词, 80 字符] ); body.trust += 3; } else if (body.dick > soul.dick) { r.push(
- `:1747` [模板碎片, 13 词, 156 字符] ); body.devotion -= 5; } } cockChanged = 1; } if (body.piercing.dick.weight !== 0 && soul.piercing.dick.weight === 0) { r.push(
- `:1754` [模板碎片, 13 词, 144 字符] ); cockChanged = 1; } /* (ball changes)*/ if (body.balls !== soul.balls && body.scrotum !== 0 && soul.scrotum !== 0) { r.push(
- `:1762` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1781` [散文, 9 词, 87 字符] ); body.trust += 5; } } else if (body.balls > soul.balls) { r.push(
- `:1785` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1800` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1806` [模板碎片, 11 词, 150 字符] ); } } cockChanged = 1; } if (cockChanged === 1 && body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:1816` [模板碎片, 12 词, 147 字符] ); body.devotion -= 10; body.trust -= 10; } } /* (vagina)*/ if (body.vagina !== -1) { if (body.dick > 0) { r.push(
- `:1834` [模板碎片, 9 词, 92 字符] ); if (body.vagina > 0) { if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1841` [模板碎片, 14 词, 165 字符] ); body.devotion += 3; body.trust -= 3; } } } else if (soul.vagina !== -1 && body.vagina < soul.vagina) { /* (+tightness)*/ r.push(
- `:1847` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1853` [模板碎片, 12 词, 132 字符] ); body.devotion -= 2; } } else if (soul.vagina !== -1 && body.vagina > soul.vagina) { /* (-tightness)*/ r.push(
- `:1857` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1863` [模板碎片, 20 词, 161 字符] ); // TODO: This is not how vaginas work goddammit. - is that better? body.devotion -= 1; } } else if (body.vagina === soul.vagina) { r.push(
- `:1869` [模板碎片, 12 词, 127 字符] ); } } if (body.piercing.genitals.weight > 0 && soul.piercing.genitals.weight === 0 && body.dick === 0) { r.push(
- `:1873` [模板碎片, 10 词, 100 字符] ); } if (body.piercing.vagina.weight !== 0 && soul.piercing.vagina.weight === 0) { r.push(
- `:1880` [散文, 12 词, 126 字符] ); } } /* (butt) + hips*/ App.Events.addParagraph(el, r); r = []; if (body.hips > soul.hips) { r.push(
- `:1894` [模板碎片, 6 词, 60 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:1896` [模板碎片, 9 词, 93 字符] ); } else if (body.fetish === "pregnancy" && body.counter.birthsTotal > 0) { r.push(
- `:2363` [模板碎片, 16 词, 165 字符] ); body.devotion += 5; } } else if (body.boobs > soul.boobs + 100) { /* (Bigger breasts)*/ if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:2372` [模板碎片, 23 词, 235 字符] ); body.devotion -= 5; } } else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* (Smaller breasts + breast fetish)*/ if (body.devotion > 20) { r.push(
- `:2379` [模板碎片, 16 词, 171 字符] ); } body.devotion -= 5; } else if (body.boobs <= soul.boobs - 100 && soul.boobs > 300) { /* (Smaller breasts)*/ if (body.devotion > 20) { r.push(
- `:2390` [模板碎片, 16 词, 165 字符] ); } body.devotion -= 2; } } else { /* (No change (less than a 100 cc's of change)*/ if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:2398` [散文, 7 词, 85 字符] ); if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/ r.push(
- `:2403` [散文, 7 词, 85 字符] ); if (body.physicalAge < soul.physicalAge - 5) { /* (younger)*/ r.push(
- `:2405` [模板碎片, 19 词, 220 字符] ); body.devotion += 2; } } } } else { if (body.boobs <= 300 && soul.boobs > 300 && body.fetish === "boobs" && body.fetishKnown) { /* flat+fetish*/ if (body.devotion > 20) { r.push(
- `:2415` [模板碎片, 15 词, 160 字符] ); } body.devotion -= 5; } else if (body.boobs <= 300 && soul.boobs > 300) { /* flat*/ if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:2428` [模板碎片, 17 词, 175 字符] ); body.devotion -= 2; } } else if (body.boobs >= soul.boobs + 20000 && body.fetish === "boobs" && body.fetishKnown) { /* (Massive+breast fetish)*/ r.push(
- `:2437` [散文, 12 词, 129 字符] ); body.devotion += 5; } } else if (body.boobs >= soul.boobs + 20000) { /* (Extreme bigger breasts)*/ r.push(
- `:2441` [模板碎片, 6 词, 62 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:2443` [模板碎片, 6 词, 69 字符] ); } if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:2450` [模板碎片, 22 词, 226 字符] ); body.devotion -= 5; body.trust -= 5; } } else if (body.boobs > soul.boobs + 100 && body.fetish === "boobs" && body.fetishKnown) { /* (Bigger+breast fetish)*/ if (body.devotion > 20) { r.push(
- `:2547` [模板碎片, 15 词, 134 字符] ); } if (body.nipples !== soul.nipples && body.fetish !== Fetish.MINDBROKEN) { /* (if nipples have changed shape)*/ r.push(
- `:2551` [散文, 6 词, 66 字符] ); switch (body.nipples) { case "fuckable": r.push(
- `:2764` [模板碎片, 10 词, 127 字符] ); } if ( (body.smells !== 0 && soul.smells === 0) || (body.smells === 0 && soul.smells !== 0) ) { r.push(
- `:3093` [模板碎片, 17 词, 214 字符] ); } } } weightChange = 1; } else if (body.bellyImplant > soul.bellyImplant && body.bellyImplant >= 100) { /* belly implant filled*/ App.Events.addParagraph(el, r); r = []; r.push(
- `:3124` [模板碎片, 13 词, 152 字符] ); body.devotion -= 1; } if (soul.pregKnown === 1) { if (body.fetish === "pregnancy") { if (body.devotion > 50) { r.push(
- `:3130` [散文, 7 词, 83 字符] ); body.devotion -= 5; } else if (body.devotion > 20) { r.push(
- `:3136` [模板碎片, 12 词, 138 字符] ); body.devotion -= 15; } } else if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 50) { r.push(
- `:3173` [散文, 19 词, 230 字符] ); body.devotion -= 10; body.trust -= 10; } } weightChange = 1; } else if (body.bellyImplant < soul.bellyImplant) { /* belly implant reduced*/ App.Events.addParagraph(el, r); r = []; r.push(
- `:3201` [模板碎片, 11 词, 163 字符] ); body.trust -= 1; } weightChange = 1; } /* stomach*/ if (weightChange !== 1) { App.Events.addParagraph(el, r); r = []; r.push(
- `:3213` [散文, 7 词, 75 字符] ); } if (body.weight >= soul.weight + 30) { /* (fatter)*/ r.push(
- `:3216` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3221` [模板碎片, 10 词, 115 字符] ); body.devotion -= 5; } } if (body.bellySag > soul.bellySag && body.belly < 100) { r.push(
- `:3226` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3231` [模板碎片, 11 词, 125 字符] ); body.devotion -= 2; } } } else if (body.bellySag < soul.bellySag && body.belly < 100) { r.push(
- `:3236` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3241` [散文, 10 词, 126 字符] ); body.devotion += 1; } } } } else if (body.weight <= soul.weight - 30) { /* (thinner)*/ r.push(
- `:3247` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3252` [模板碎片, 10 词, 115 字符] ); body.devotion += 1; } } if (body.bellySag > soul.bellySag && body.belly < 100) { r.push(
- `:3257` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3262` [模板碎片, 11 词, 125 字符] ); body.devotion -= 2; } } } else if (body.bellySag < soul.bellySag && body.belly < 100) { r.push(
- `:3267` [模板碎片, 9 词, 95 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3272` [模板碎片, 13 词, 146 字符] ); body.devotion += 1; } } } } else if (body.bellySag > soul.bellySag && body.belly < 100) { /* (belly sag)*/ r.push(
- `:3278` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3283` [模板碎片, 12 词, 138 字符] ); body.devotion -= 2; } } } else if (body.bellySag < soul.bellySag && body.belly < 100) { /* (subtracted)*/ r.push(
- `:3288` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3293` [模板碎片, 11 词, 127 字符] ); body.devotion += 1; } } } else if (body.weight < 10 && body.muscles > 5 && body.belly < 100) { r.push(
- `:3298` [模板碎片, 9 词, 92 字符] ); if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3308` [模板碎片, 10 词, 98 字符] ); } if (body.piercing.navel.weight !== 0 && soul.piercing.navel.weight === 0) { r.push(
- `:3311` [模板碎片, 12 词, 126 字符] ); } /* waist */ if (body.belly < 30000 || body.weight <= 95) { if (body.waist > soul.waist + 40) { r.push(
- `:3317` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:3323` [散文, 9 词, 95 字符] ); body.devotion -= 1; } } else if (body.waist < soul.waist - 40) { r.push(
- `:3327` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:3333` [散文, 10 词, 142 字符] ); body.devotion -= 1; body.trust += 1; } } } /* (butt)*/ App.Events.addParagraph(el, r); r = []; r.push(
- `:3345` [散文, 12 词, 94 字符] ); if (body.butt >= soul.butt + 5) { /* (+to max size description or above)*/ r.push(
- `:3347` [散文, 9 词, 78 字符] ); } else if (body.butt > soul.butt + 1) { /* (+more sizes)*/ r.push(
- `:3351` [模板碎片, 9 词, 98 字符] ); } if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3429` [模板碎片, 8 词, 90 字符] ); if (body.fetish === "pregnancy" && body.counter.birthsTotal > 0) { r.push(
- `:3435` [模板碎片, 7 词, 79 字符] ); if (body.pregKnown && body.counter.birthsTotal > 0) { r.push(
- `:3441` [模板碎片, 7 词, 79 字符] ); if (body.pregKnown && body.counter.birthsTotal > 0) { r.push(
- `:3443` [模板碎片, 14 词, 175 字符] ); body.trust -= 5; } body.devotion -= 3; } } } if (body.piercing.anus.weight !== 0 && soul.piercing.anus.weight === 0) { r.push(
- `:3451` [模板碎片, 16 词, 189 字符] ); } } App.Events.addParagraph(el, r); r = []; let seeCrotch = 1; if (body.weight > 97 || body.belly >= 60000 || body.boobs >= 20000) { /* crotch blockers */ r.push(
- `:3465` [模板碎片, 6 词, 66 字符] ); } if (body.fetish !== Fetish.MINDBROKEN) { r.push(
- `:3468` [模板碎片, 10 词, 99 字符] ); if (body.piercing.corset.weight !== 0 && soul.piercing.corset.weight === 0) { r.push(
- `:3472` [模板碎片, 19 词, 192 字符] ); } if (body.weight > 160 || (body.boobs >= 20000 && ["saggy", "wide-set"].includes(body.boobShape)) || body.boobs >= 40000 || body.hips === 3) { /* still can't see */ r.push(
- `:3477` [模板碎片, 11 词, 107 字符] ); } else if (body.boobs >= 20000 && ["saggy", "wide-set"].includes(body.boobShape)) { r.push(
- `:3492` [模板碎片, 17 词, 186 字符] ); } if (seeCrotch === 1) { /* (changed genitals)*/ if (soul.vagina > -1) { /* (had a vagina)*/ if (body.dick > 0 && soul.dick > 0) { /* (had a penis)*/ r.push(
- `:3499` [模板碎片, 10 词, 103 字符] ); if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:3501` [模板碎片, 9 词, 92 字符] ); } else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:3503` [模板碎片, 9 词, 92 字符] ); } else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) { r.push(
- `:3509` [模板碎片, 8 词, 82 字符] ); } else if (body.dick > 0 && soul.dick === 0) { /* (+penis)*/ r.push(
- `:3519` [散文, 9 词, 74 字符] ); } else { /* (did not keep vagina, +penis or not)*/ r.push(
- `:3521` [模板碎片, 9 词, 95 字符] ); } } else if (body.dick === 0 && soul.dick > 0) { /* (had a penis)*/ r.push(
- `:3542` [散文, 10 词, 100 字符] ); } } else if (soul.dick > 0) { /* (had a penis)*/ if (body.dick > 0) { r.push(
- `:3546` [模板碎片, 10 词, 103 字符] ); if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:3548` [模板碎片, 9 词, 92 字符] ); } else if (body.balls === 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:3550` [模板碎片, 9 词, 92 字符] ); } else if (body.balls > 0 && body.scrotum > 0 && soul.balls === 0) { r.push(
- `:3556` [模板碎片, 8 词, 83 字符] ); if (body.vagina > -1 && body.balls < 6 && body.dick < 10) { r.push(
- `:3561` [模板碎片, 10 词, 103 字符] ); if (body.balls > 0 && body.scrotum > 0 && soul.balls > 0 && soul.scrotum > 0) { r.push(
- `:3572` [模板碎片, 10 词, 100 字符] ); if (body.dick > 0 && body.vagina > -1 && body.balls > 0 && body.scrotum > 0) { r.push(
- `:3586` [模板碎片, 14 词, 152 字符] ); } } let cockChanged = 0; /* (penis changes)*/ if (body.dick !== soul.dick && body.dick !== 0 && soul.dick !== 0) { r.push(
- `:3601` [模板碎片, 6 词, 62 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:3660` [散文, 9 词, 91 字符] ); body.trust += 5; } } else if (body.balls > soul.balls) { r.push(
- `:3664` [模板碎片, 6 词, 64 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:3679` [模板碎片, 6 词, 64 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:3685` [模板碎片, 11 词, 157 字符] ); } } cockChanged = 1; } if (cockChanged === 1 && body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 20) { r.push(
- `:3695` [模板碎片, 14 词, 180 字符] ); body.devotion -= 10; body.trust -= 10; } } /* (vagina)*/ if (body.vagina !== -1) { let seeVagina = 1; if (body.dick > 0) { r.push(
- `:3712` [散文, 6 词, 82 字符] ); seeVagina = 0; } } else if (body.scrotum > 0) { r.push(
- `:3807` [模板碎片, 11 词, 116 字符] ); body.trust += 30; body.devotion -= 15; } } else if (body.ID === body.cloneID) { r.push(
- `:3812` [模板碎片, 14 词, 105 字符] ); } } } } else { /* blind amp that needs you to detail the changes to ${his} body */ r.push(
- `:3817` [模板碎片, 11 词, 111 字符] ); if (sight === -2) { if (body.fetish !== Fetish.MINDBROKEN) { if (body.devotion > 50) { r.push(
- `:3835` [模板碎片, 6 词, 58 字符] ); if (body.fetish === Fetish.MINDBROKEN) { r.push(
- `:3839` [散文, 8 词, 73 字符] ); if (isAmputee(soul)) { /* (was already an amputee) */ r.push(
- `:3843` [散文, 11 词, 114 字符] ); body.trust -= 15; } } else { if (isAmputee(soul)) { /* (was already an amputee) */ r.push(

## `src/player/desc/pLongBoobs.js` （75 条，8692 字符）

- `:288` [模板碎片, 12 词, 131 字符] ); r.push(areolae()); break; default: if (PC.title !== 1 || PC.boobs >= 300 || PC.areolae !== 0) { r.push(
- `:293` [模板碎片, 12 词, 154 字符] ); r.push(areolae()); } } } return r.join(" "); } function areolae() { const r = []; switch (PC.areolae) { case 1: r.push(
- `:322` [模板碎片, 6 词, 58 字符] ); } else if (PC.areolaeShape !== "circle") { r.push(
- `:324` [模板碎片, 12 词, 141 字符] ); } return r.join(" "); } function lactation() { const r = []; if (PC.lactation === 1) { if (PC.boobs >= 12000) { r.push(
- `:355` [散文, 5 词, 61 字符] ); } else if (PC.lactationAdaptation > 50) { r.push(
- `:359` [散文, 8 词, 86 字符] ); } } } else if (PC.lactation > 1) { if (PC.boobs >= 12000) { r.push(
- `:370` [散文, 7 词, 98 字符] ); } if (PC.lactationAdaptation > 10) { if (PC.lactationAdaptation > 150) { r.push(
- `:374` [散文, 5 词, 61 字符] ); } else if (PC.lactationAdaptation > 50) { r.push(
- `:378` [模板碎片, 11 词, 167 字符] ); } } } return r.join(" "); } function boobAccessibility() { const r = []; if (PC.boobs >= 25000) { if (V.boobAccessibility === 1) { r.push(
- `:448` [散文, 11 词, 92 字符] ; // improve this block! // block unfinished for now! if (PC.boobs >= 90000) { r.push(
- `:453` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:460` [散文, 7 词, 73 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 70000) { r.push(
- `:464` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:471` [散文, 7 词, 73 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 55000) { r.push(
- `:475` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:482` [散文, 7 词, 73 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 40000) { r.push(
- `:486` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:493` [散文, 7 词, 73 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 25000) { r.push(
- `:497` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:504` [散文, 7 词, 73 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 15000) { r.push(
- `:508` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:515` [散文, 7 词, 73 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 10000) { r.push(
- `:519` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:526` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 9000) { r.push(
- `:530` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:537` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 8500) { r.push(
- `:541` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:548` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 8000) { r.push(
- `:552` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:559` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 7500) { r.push(
- `:563` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:570` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 7000) { r.push(
- `:574` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:581` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 6500) { r.push(
- `:585` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:592` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 5500) { r.push(
- `:596` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:603` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 5100) { r.push(
- `:607` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:614` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 4700) { r.push(
- `:618` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:625` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 4300) { r.push(
- `:629` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:636` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 3950) { r.push(
- `:640` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:647` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 3600) { r.push(
- `:651` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:658` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 3250) { r.push(
- `:662` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:669` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 2900) { r.push(
- `:673` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:680` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 2600) { r.push(
- `:684` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:691` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 2300) { r.push(
- `:695` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:702` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 2050) { r.push(
- `:706` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:713` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 1800) { r.push(
- `:717` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:724` [散文, 17 词, 131 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 1600) { // could use more breast descriptions on sizes here and up r.push(
- `:728` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:735` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 1400) { r.push(
- `:739` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:746` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 1200) { r.push(
- `:750` [散文, 13 词, 173 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(obviousImplants); } else { r.push(boobShape()); r.push(
- `:757` [散文, 7 词, 72 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 1000) { r.push(
- `:761` [散文, 8 词, 110 字符] ); if (implantRatio >= 0.75) { r.push(oversizedImplants); } else if (implantRatio >= 0.50) { r.push(
- `:768` [散文, 7 词, 71 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 800) { r.push(
- `:776` [散文, 6 词, 74 字符] ); } else if (implantRatio >= 0.25) { r.push(boobShape()); r.push(
- `:782` [散文, 7 词, 71 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 650) { r.push(
- `:790` [散文, 6 词, 74 字符] ); } else if (implantRatio >= 0.25) { r.push(boobShape()); r.push(
- `:796` [散文, 7 词, 71 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 500) { r.push(
- `:809` [散文, 7 词, 71 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 400) { r.push(
- `:822` [散文, 7 词, 71 字符] ); } r.push(boobVolume()); } else if (PC.boobs >= 300) { r.push(
- `:832` [模板碎片, 10 词, 105 字符] ); } else { r.push(boobShape()); } r.push(boobVolume()); } else if (PC.title === 1) { r.push(

## `src/player/desc/pLongButt.js` （1 条，434 字符）

- `:164` [模板碎片, 65 词, 434 字符] ;</span> with your ${PC.buttImplantType === "string" ? "engorged" : "oversized"} ${implantType} implants, it explodes outwards, artificially enticing, no matter your position. Despite its size and weight, it still moves 

## `src/player/desc/pLongDescription.js` （1 条，97 字符）

- `:13` [模板碎片, 13 词, 97 字符] ${raceA} <span class="race">${PC.race}</span> <span class="nationality">${PC.nationality}</span> 

## `src/player/doctorConsultation.js` （4 条，318 字符）

- `:25` [散文, 8 词, 78 字符]  ]); } else if (V.doctor.state > 0) { App.Events.addParagraph(frag, [ 
- `:29` [散文, 7 词, 76 字符]  ]); V.doctor.state = 2; } else { App.Events.addParagraph(frag, [ 
- `:121` [散文, 8 词, 51 字符] you are <span class="red">very malnourished.</span>
- `:176` [散文, 17 词, 113 字符] Your urine sample... You do know about protection, right? 'Cause, <span class="pregnancy">you're pregnant.</span>

## `src/player/electiveSurgery.js` （68 条，8670 字符）

- `:299` [散文, 10 词, 65 字符] Your face is <span class="intro question">nearly flawless.</span>
- `:302` [散文, 9 词, 58 字符] Your face is <span class="intro question">gorgeous.</span>
- `:304` [散文, 10 词, 65 字符] Your face is <span class="intro question">very attractive.</span>
- `:306` [散文, 9 词, 60 字符] Your face is <span class="intro question">attractive.</span>
- `:310` [散文, 12 词, 65 字符] Your face is <span class="intro question">hard to look at.</span>
- `:799` [模板碎片, 9 词, 131 字符] , () => { healthDamage(V.PC, 40); V.PC.shoulders++; V.PC.shouldersImplant++; cashX(forceNeg(applyDiscount(20000)), 
- `:807` [模板碎片, 9 词, 131 字符] , () => { healthDamage(V.PC, 40); V.PC.shoulders--; V.PC.shouldersImplant--; cashX(forceNeg(applyDiscount(20000)), 
- `:815` [模板碎片, 34 词, 276 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player adjust the width of their hips */ function hips() { const el = new DocumentFragment(); let r = []; const linkArr
- `:847` [散文, 11 词, 61 字符] t know who did your hips, but they did an impressive job... I
- `:855` [模板碎片, 9 词, 125 字符] , () => { healthDamage(V.PC, 50); V.PC.hips++; V.PC.hipsImplant++; cashX(forceNeg(applyDiscount(20000)), 
- `:863` [模板碎片, 9 词, 125 字符] , () => { healthDamage(V.PC, 50); V.PC.hips--; V.PC.hipsImplant--; cashX(forceNeg(applyDiscount(20000)), 
- `:872` [模板碎片, 31 词, 254 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player fix their cut tendons */ function heels() { const el = new DocumentFragment(); const linkArray = []; App.Events.
- `:885` [模板碎片, 7 词, 96 字符] , () => { healthDamage(V.PC, 10); V.PC.heels = 0; cashX(forceNeg(applyDiscount(5000)), 
- `:890` [模板碎片, 35 词, 302 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player change their skin tone */ function skin() { const el = new DocumentFragment(); const r = []; const linkArray = [
- `:907` [散文, 11 词, 69 字符] t cause cancer anymore! But still, mind your security systems. We won
- `:907` [散文, 16 词, 91 字符] s similar to a severe sunburn, across your entire body, all of it, even down there. Now don
- `:1005` [模板碎片, 9 词, 94 字符] ); } App.Events.addNode(el, r, "div"); r = []; if (V.PC.breastMesh === 1) { r.push(
- `:1012` [散文, 14 词, 102 字符] ); r.push(App.Desc.boobBits.format("%ADJ %CUP breasts, each %VOLUME CCs.", V.PC.boobs)); r.push(
- `:1288` [模板碎片, 31 词, 204 字符] re just round. And since your boobs are all implant, well, what shape do you expect them to be?"`); } else if (V.PC.breastMesh === 1) { App.Events.addNode(el, r, "div"); r = []; r.push(`"We can
- `:1472` [模板碎片, 7 词, 99 字符] , () => { healthDamage(V.PC, 10); V.PC.areolae--; cashX(forceNeg(applyDiscount(3000)), 
- `:1477` [模板碎片, 7 词, 99 字符] , () => { healthDamage(V.PC, 10); V.PC.areolae++; cashX(forceNeg(applyDiscount(6000)), 
- `:1501` [散文, 7 词, 62 字符] ); })); } /* works, but is kinda ugly linkArray.push(
- `:1505` [模板碎片, 13 词, 151 字符] , App.UI.DOM.makeTextBox( V.PC.areolaeShape, v => { healthDamage(V.PC, 10); V.PC.areolaeShape = v; cashX(forceNeg(applyDiscount(9000)), 
- `:1515` [模板碎片, 31 词, 266 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player apply the breastMesh augment */ function breastMesh() { const el = new DocumentFragment(); const linkArray = [];
- `:1543` [模板碎片, 12 词, 118 字符] ]); el.append(waist()); if (V.PC.bellyImplant > -1 && V.PC.cervixImplant === 0) { App.Events.addParagraph(el, [
- `:1546` [模板碎片, 8 词, 81 字符] ]); el.append(bellyImplant()); } return el; } /** * Appends a div to 
- `:1560` [散文, 7 词, 71 字符] ); } else if (V.PC.belly > (V.PC.pregAdaptation * 3200)) { r.push(
- `:1562` [散文, 8 词, 82 字符] ); } else if (V.PC.bellyImplant > -1) { if (nurse.belly >= 100) { r.push(
- `:1569` [散文, 8 词, 80 字符] ); } } else if (V.PC.preg > 3) { if (V.pSurgery.state > 1) { r.push(
- `:1591` [模板碎片, 38 词, 186 字符] Right, so looking at just how big you are, after the birth, your stomach is not going to return to anything even close to normal. But, we can easily fix that for you, so keep us in mind!
- `:1593` [散文, 28 词, 140 字符] I hope to never get that knocked up. At least we have the equipment to help you give birth, though I doubt we have the room for all of them.
- `:1716` [模板碎片, 7 词, 103 字符] , () => { V.PC.bellySag = 0; V.PC.bellySagPreg = 0; cashX(forceNeg(applyDiscount(500)), 
- `:1724` [模板碎片, 5 词, 58 字符] , () => { App.Medicine.Modification.removeScar(V.PC, 
- `:1726` [模板碎片, 13 词, 148 字符] ); })); } } if (V.PC.belly > (V.PC.pregAdaptation * 1000) && V.PC.belly <= (V.PC.pregAdaptation * 3200)) { App.Events.addNode(el, r, 
- `:1737` [模板碎片, 37 词, 310 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player adjust the width of their waist */ function waist() { const el = new DocumentFragment(); let r = []; const linkA
- `:1777` [散文, 13 词, 122 字符] s just too distorted..."`); } else if (V.PC.waist < -95) { App.Events.addNode(el, r, "div"); r = []; r.push(`"I
- `:1883` [散文, 14 词, 119 字符] >an empty belly implant.</span>`); } if (V.PC.belly > (V.PC.pregAdaptation * 3200)) { App.Events.addNode(el, r, 
- `:1888` [模板碎片, 12 词, 169 字符] `); } else if (V.PC.bellyImplant >= 750000 || (V.PC.bellyImplant >= 120000 && V.arcologies[0].FSTransformationFetishistResearch !== 1)) { App.Events.addNode(el, r, 
- `:1894` [模板碎片, 10 词, 138 字符] , () => { healthDamage(V.PC, 10); V.PC.bellyImplant += 600; V.PC.belly += 600; cashX(forceNeg(applyDiscount(3000, true)), 
- `:1900` [模板碎片, 10 词, 137 字符] , () => { healthDamage(V.PC, 5); V.PC.bellyImplant += 200; V.PC.belly += 200; cashX(forceNeg(applyDiscount(1000, true)), 
- `:1909` [模板碎片, 9 词, 136 字符] , () => { healthDamage(V.PC, 5); V.PC.bellyImplant -= 1000; V.PC.belly -= 1000; cashX(forceNeg(applyDiscount(500)), 
- `:1917` [模板碎片, 9 词, 134 字符] , () => { healthDamage(V.PC, 5); V.PC.bellyImplant -= 500; V.PC.belly -= 500; cashX(forceNeg(applyDiscount(500)), 
- `:1925` [模板碎片, 9 词, 134 字符] , () => { healthDamage(V.PC, 5); V.PC.bellyImplant -= 200; V.PC.belly -= 200; cashX(forceNeg(applyDiscount(500)), 
- `:1933` [模板碎片, 9 词, 132 字符] , () => { healthDamage(V.PC, 5); V.PC.bellyImplant = 0; SetBellySize(V.PC); cashX(forceNeg(applyDiscount(500)), 
- `:1940` [模板碎片, 9 词, 133 字符] , () => { healthDamage(V.PC, 5); V.PC.bellyImplant = 0; SetBellySize(V.PC); cashX(forceNeg(applyDiscount(5000)), 
- `:1947` [模板碎片, 9 词, 132 字符] , () => { healthDamage(V.PC, 20); V.PC.bellyImplant = -1; SetBellySize(V.PC); cashX(forceNeg(applyDiscount(30000)), 
- `:1954` [模板碎片, 7 词, 108 字符] , () => { healthDamage(V.PC, 15); V.PC.bellyImplant = -1; cashX(forceNeg(applyDiscount(15000)), 
- `:1961` [模板碎片, 32 词, 278 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player change their butt size */ function butt() { const el = new DocumentFragment(); let r = []; const linkArray = [];
- `:1979` [模板碎片, 7 词, 77 字符] ); } else if (V.PC.buttImplant < 3 && V.PC.buttImplant >= 2) { r.push(
- `:1981` [模板碎片, 7 词, 77 字符] ); } else if (V.PC.buttImplant < 5 && V.PC.buttImplant >= 4) { r.push(
- `:1983` [模板碎片, 10 词, 141 字符] ); } else if (V.PC.buttImplant < 9 && V.PC.buttImplant >= 8 && FutureSocieties.researchAvailable("TransformationFetishist")) { r.push(
- `:2215` [散文, 10 词, 95 字符] ]); } if (V.PC.vagina >= 0) { el.append(vaginaGroup()); App.Events.addParagraph(el, [
- `:2222` [模板碎片, 10 词, 88 字符] ]); if (V.PC.dick === 0) { el.append(dickGroup()); App.Events.addParagraph(el, [
- `:2227` [散文, 10 词, 94 字符] ]); } if (V.PC.vagina < 0) { el.append(vaginaGroup()); App.Events.addParagraph(el, [
- `:2245` [模板碎片, 12 词, 115 字符] ]); el.append(removeDick()); } else { el.append(addDick()); } return el; } /** * Appends a div to 
- `:2291` [模板碎片, 17 词, 141 字符] ); } } el.append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to 
- `:2339` [模板碎片, 8 词, 103 字符] , () => { healthDamage(V.PC, 20); V.PC.dick = 2; V.PC.foreskin = 2; cashX(forceNeg(70000), 
- `:2374` [模板碎片, 40 词, 358 字符] ) { el.append(refreshBalls()); App.Events.addParagraph(el, [``]); } el.append(prostate()); return el; } /** * Appends a div to `el` that lets the player change their ball size */ function balls() { const el = new Documen
- `:2395` [散文, 28 词, 147 字符] We could add gel around your testes to make your balls look bigger. Would also dampen any impacts to them as well, if that is anything to consider,
- `:2395` [模板碎片, 20 词, 131 字符] >${cashFormat(25000)}</span> for one round of therapy. I should also warn you that repeated doses tend to have an increased effect.
- `:2622` [模板碎片, 10 词, 125 字符] , () => { healthDamage(V.PC, 15); V.PC.scrotum = 0; V.PC.balls = 0; V.PC.vasectomy = 0; cashX(forceNeg(8000), 
- `:2629` [模板碎片, 33 词, 286 字符] , App.UI.DOM.generateLinksStrip(linkArray))); return el; } /** * Appends a div to `el` that lets the player remove their balls */ function relocate() { const el = new DocumentFragment(); const linkArray = []; if (V.pSurg
- `:2691` [模板碎片, 6 词, 75 字符] , () => { healthDamage(V.PC, 20); V.PC.balls = 2; V.PC.ballType = 
- `:2712` [模板碎片, 8 词, 117 字符] , () => { healthDamage(V.PC, 20); V.PC.prostate = 0; V.PC.prostateImplant = 0; cashX(forceNeg(7000), 
- `:2879` [散文, 7 词, 55 字符] <span class="intro question">a circumcised hood.</span>
- `:2881` [散文, 9 词, 56 字符] <span class="intro question">an ill-fitting hood.</span>
- `:2883` [散文, 7 词, 50 字符] <span class="intro question">a normal hood.</span>
- `:2931` [散文, 6 词, 39 字符] Yours are <span class="intro question">

## `src/player/managePersonalAffairs.js` （122 条，15865 字符）

- `:684` [散文, 13 词, 102 字符] ; // hack to prevent span breaking line and giving unusable tooltip innerSpan.style.marginRight = 
- `:757` [模板碎片, 39 词, 348 字符] ); } App.Events.addNode(partnersDiv, text); return partnersDiv; } /** * @returns {HTMLDivElement} a div with the count of slaves the player has fathered and the amount of slaves they have knocked up */ function knockedUp
- `:780` [模板碎片, 28 词, 262 字符] ); } App.Events.addNode(knockedUpDiv, text); return knockedUpDiv; } /** * @returns {HTMLDivElement} a div with the amount of slaves the player has fathered */ function fathered() { const text = []; if (PC.dick > 0) { tex
- `:797` [模板碎片, 32 词, 298 字符] ); } App.Events.addNode(fatheredDiv, text); return fatheredDiv; } /** * @returns {HTMLDivElement} a div that allows the player to provide their womb for breeding by the Societal Elite */ function breeding() { const text 
- `:815` [模板碎片, 11 词, 117 字符] , () => { V.playerBred = 1; App.UI.DOM.replace(breedingDiv, breeding); }), App.UI.DOM.link(
- `:819` [模板碎片, 10 词, 136 字符] , () => { V.playerBred = 2; App.UI.DOM.replace(breedingDiv, breeding); }) ]), ); } else { text.push(
- `:826` [散文, 10 词, 72 字符] ); if (PC.counter.birthElite > 0) { text.push(App.UI.DOM.link(
- `:829` [模板碎片, 14 词, 146 字符] , () => { V.playerBred = 0; App.UI.DOM.replace(breedingDiv, breeding); })); } else { text.push(App.UI.DOM.disabledLink(
- `:851` [散文, 9 词, 82 字符] ); const text = []; const links = []; if (!canEatFood(PC)) { text.push(
- `:861` [模板碎片, 7 词, 57 字符] ); } else if (PC.diet === "restricted") { text.push(
- `:865` [模板碎片, 11 词, 88 字符] ); } else if (PC.diet === "muscle building" || PC.diet === "slimming") { text.push(
- `:871` [模板碎片, 7 词, 57 字符] ); } else if (PC.diet === "corrective") { text.push(
- `:873` [模板碎片, 8 词, 61 字符] ); } else if (PC.diet === "cum production") { text.push(
- `:905` [模板碎片, 13 词, 101 字符] , ])); } else if (PC.health.condition < 90 || PC.chem >= 10) { links.push(App.UI.DOM.link(
- `:908` [模板碎片, 16 词, 138 字符] , () => { PC.diet = "cleansing"; App.UI.DOM.replace(dietDiv, diet); })); } else { links.push(App.UI.DOM.disabledLink(
- `:914` [模板碎片, 10 词, 92 字符] , ])); } } if (PC.diet === "restricted") { links.push(App.UI.DOM.disabledLink(
- `:920` [散文, 10 词, 73 字符] , ])); } else if (PC.weight >= -95) { links.push(App.UI.DOM.link(
- `:923` [模板碎片, 16 词, 134 字符] , () => { PC.diet = "restricted"; App.UI.DOM.replace(dietDiv, diet); })); } else { links.push(App.UI.DOM.disabledLink(
- `:929` [模板碎片, 14 词, 131 字符] , ])); } if (!canEatFood(PC) && V.feeder === 1) { if (PC.diet === "corrective") { links.push(App.UI.DOM.disabledLink(
- `:935` [模板碎片, 12 词, 93 字符] , ])); } else if (PC.weight > 10 || PC.weight < -10) { links.push(App.UI.DOM.link(
- `:938` [模板碎片, 16 词, 139 字符] , () => { PC.diet = "corrective"; App.UI.DOM.replace(dietDiv, diet); })); } else { links.push(App.UI.DOM.disabledLink(
- `:944` [模板碎片, 10 词, 91 字符] , ])); } } if (PC.diet === "fattening") { links.push(App.UI.DOM.disabledLink(
- `:950` [散文, 10 词, 73 字符] , ])); } else if (PC.weight <= 195) { links.push(App.UI.DOM.link(
- `:953` [模板碎片, 16 词, 133 字符] , () => { PC.diet = "fattening"; App.UI.DOM.replace(dietDiv, diet); })); } else { links.push(App.UI.DOM.disabledLink(
- `:959` [模板碎片, 11 词, 91 字符] , ])); } if (PC.diet === "muscle building") { links.push(App.UI.DOM.disabledLink(
- `:964` [模板碎片, 14 词, 109 字符] , ])); } else if (PC.muscles < 100 && !isAmputee(PC) && !onBedRest(PC)) { links.push(App.UI.DOM.link(
- `:973` [散文, 10 词, 78 字符] , ])); } else if (onBedRest(PC)) { links.push(App.UI.DOM.disabledLink(
- `:981` [模板碎片, 10 词, 84 字符] , ])); } if (PC.diet === "slimming") { links.push(App.UI.DOM.disabledLink(
- `:986` [模板碎片, 14 词, 104 字符] , ])); } else if (PC.muscles > 0 && canWalk(PC) && !onBedRest(PC)) { links.push(App.UI.DOM.link(
- `:989` [模板碎片, 19 词, 151 字符] , () => { PC.diet = "slimming"; App.UI.DOM.replace(dietDiv, diet); })); } else if (onBedRest(PC)) { links.push(App.UI.DOM.disabledLink(
- `:995` [散文, 10 词, 77 字符] , ])); } else if (!canWalk(PC)) { links.push(App.UI.DOM.disabledLink(
- `:1003` [模板碎片, 18 词, 164 字符] , ])); } if (!canEatFood(PC)) { if (PC.balls > 0 && V.cumProDiet === 1) { if (PC.diet === "cum production") { links.push(App.UI.DOM.disabledLink(
- `:1023` [模板碎片, 13 词, 122 字符] , ])); } else if (!isFertile(PC) || (PC.preg !== 0 && !superFetKnown)) { links.push(App.UI.DOM.disabledLink(
- `:1030` [模板碎片, 21 词, 194 字符] , () => { PC.diet = "fertility"; App.UI.DOM.replace(dietDiv, diet); })); } } if (V.feeder === 1) { if (PC.diet === "XX") { links.push(App.UI.DOM.disabledLink(
- `:1042` [模板碎片, 19 词, 157 字符] , () => { PC.diet = "XX"; App.UI.DOM.replace(dietDiv, diet); })); } if (PC.diet === "XY") { links.push(App.UI.DOM.disabledLink(
- `:1052` [模板碎片, 27 词, 243 字符] , () => { PC.diet = "XY"; App.UI.DOM.replace(dietDiv, diet); })); } if (V.dietXXY === 1 && PC.balls > 0 && (PC.ovaries === 1 || PC.mpreg === 1)) { if (PC.diet === "XXY") { links.push(App.UI.DOM.disabledLink(
- `:1063` [模板碎片, 20 词, 186 字符] , () => { PC.diet = "XXY"; App.UI.DOM.replace(dietDiv, diet); })); } } } } else { if (PC.diet === "exotic") { links.push(App.UI.DOM.disabledLink(
- `:1076` [模板碎片, 19 词, 162 字符] , () => { PC.diet = "exotic"; App.UI.DOM.replace(dietDiv, diet); })); } if (PC.diet === "medicinal") { links.push(App.UI.DOM.disabledLink(
- `:1126` [模板碎片, 14 词, 123 字符] ); if (PC.hormones !== 0) { const linkDiv = App.UI.DOM.makeElement("div", null, ['indent']); hormonesDiv.append(
- `:1129` [模板碎片, 8 词, 72 字符] ); if (V.consumerDrugs !== 1) { linkDiv.append(App.UI.DOM.link(
- `:1131` [模板碎片, 14 词, 137 字符] , () => { V.PC.hormones = 0; App.UI.DOM.replace(drugsDiv, drugs); })); App.UI.DOM.appendNewElement("div", linkDiv, 
- `:1135` [散文, 9 词, 72 字符] , ["indent", "note"]); } else { linkDiv.append(App.UI.DOM.link(
- `:1137` [模板碎片, 16 词, 184 字符] , () => { V.PC.hormones = 0; App.UI.DOM.replace(drugsDiv, drugs); })); } hormonesDiv.append(linkDiv); } else { const links = []; hormonesDiv.append(
- `:1146` [模板碎片, 14 词, 117 字符] , () => { V.PC.hormones = -1; App.UI.DOM.replace(drugsDiv, drugs); })); links.push(App.UI.DOM.link(
- `:1175` [散文, 5 词, 67 字符] , ["indent", "note"]); } } else { playerDrugsDiv.append(
- `:1270` [散文, 15 词, 181 字符] , ])); } } else { if (PC.clit < 5) { addApplyDrugLink(ConsumerDrug.GROW_CLIT); } else { links.push(App.UI.DOM.disabledLink(
- `:1290` [散文, 18 词, 196 字符] , ])); } } else if (PC.vagina >= 0) { if (PC.clit > 0) { addApplyDrugLink(ConsumerDrug.REDUCE_CLIT); } else { links.push(App.UI.DOM.disabledLink(
- `:1364` [模板碎片, 17 词, 193 字符] , () => { V.consumerDrugs = 1; cashX(forceNeg(drugsCash), "capEx"); App.UI.DOM.replace(drugsDiv, drugs); }), ); App.UI.DOM.appendNewElement("span", buyDrugsDiv, 
- `:1532` [散文, 10 词, 104 字符] , ])); } } /** else { if (PC.clit < 5) { links.push(App.UI.DOM.link(
- `:1697` [模板碎片, 25 词, 275 字符] , ["indent", "note"]); } } return slaveDrugsDiv; } } /** * @returns {HTMLDivElement} a div that allows the player to stop taking labor suppressors */ function pregDrugs() { const text = []; App.UI.DOM.appendNewElement("h
- `:1731` [散文, 8 词, 74 字符] ); if (PC.aphrodisiacs > 0) { if (PC.addict > 10) { text.push(
- `:1738` [散文, 10 词, 89 字符] ); } if (random(1, 100) > PC.addict * 4) { text.push( App.UI.DOM.link(
- `:1759` [模板碎片, 20 词, 194 字符] , () => { PC.aphrodisiacs = 0; App.UI.DOM.replace(appearanceDiv, appearance); App.UI.DOM.replace(drugsDiv, drugs); }) ); } else if (PC.addict > 10) { text.push(
- `:1768` [模板碎片, 17 词, 174 字符] , () => { PC.aphrodisiacs = 1; App.UI.DOM.replace(appearanceDiv, appearance); App.UI.DOM.replace(drugsDiv, drugs); }) ); } else { text.push(
- `:1775` [散文, 9 词, 66 字符] ); if (PC.addict > 0) { text.push( App.UI.DOM.link(
- `:1796` [模板碎片, 24 词, 245 字符] , ["indent", "note"]); } return aphrodisiacDiv; } } /** * @returns {HTMLDivElement} a div with options related to the players lactation or lack thereof */ function lactation() { App.UI.DOM.appendNewElement("h2", lactatio
- `:1807` [散文, 7 词, 63 字符] ); const text = []; if (PC.lactation > 1) { text.push(
- `:1812` [模板碎片, 7 词, 64 字符] ); if (PC.rules.lactation === "sell") { text.push( 
- `:1821` [模板碎片, 14 词, 144 字符] , () => { V.PC.rules.lactation = "maintain"; App.UI.DOM.replace(lactationDiv, lactation); }), App.UI.DOM.disabledLink(
- `:1826` [模板碎片, 8 词, 96 字符]  ]) ]) ); } else if (PC.rules.lactation === "maintain") { text.push( 
- `:1840` [模板碎片, 16 词, 176 字符] , () => { V.PC.rules.lactation = "sell"; App.UI.DOM.replace(lactationDiv, lactation); }), ]) ); } } else if (PC.lactation > 0) { text.push(
- `:1848` [模板碎片, 7 词, 64 字符] ); if (PC.rules.lactation === "sell") { text.push( 
- `:1854` [模板碎片, 14 词, 132 字符] , () => { V.PC.rules.lactation = "none"; App.UI.DOM.replace(lactationDiv, lactation); }), App.UI.DOM.link(
- `:1858` [模板碎片, 14 词, 144 字符] , () => { V.PC.rules.lactation = "maintain"; App.UI.DOM.replace(lactationDiv, lactation); }), App.UI.DOM.disabledLink(
- `:1863` [模板碎片, 8 词, 96 字符]  ]) ]) ); } else if (PC.rules.lactation === "maintain") { text.push( 
- `:1871` [模板碎片, 14 词, 140 字符] , () => { V.PC.rules.lactation = "none"; App.UI.DOM.replace(lactationDiv, lactation); }), App.UI.DOM.disabledLink(
- `:1878` [模板碎片, 13 词, 157 字符] , () => { V.PC.rules.lactation = "sell"; App.UI.DOM.replace(lactationDiv, lactation); }), ]) ); } else { text.push( 
- `:1891` [模板碎片, 14 词, 136 字符] , () => { V.PC.rules.lactation = "maintain"; App.UI.DOM.replace(lactationDiv, lactation); }), App.UI.DOM.link(
- `:1895` [模板碎片, 13 词, 154 字符] , () => { V.PC.rules.lactation = "sell"; App.UI.DOM.replace(lactationDiv, lactation); }), ]) ); } } else { text.push(
- `:1903` [模板碎片, 7 词, 66 字符] ); if (PC.rules.lactation === "induce") { text.push( 
- `:1908` [模板碎片, 17 词, 161 字符] , () => { V.PC.rules.lactation = "none"; App.UI.DOM.replace(lactationDiv, lactation); }) ); } else { text.push( App.UI.DOM.link(
- `:1951` [模板碎片, 67 词, 708 字符] ); pervertDiv.append( checkOutThisStrapon(), preferredHole(), dildoSelf(), ); // set these to use standard preg/inflation bars if (PC.preg === 0 && PC.pregWeek === 0 && PC.vagina > -1) { pervertDiv.append( cumTap(), impr
- `:1985` [散文, 7 词, 64 字符] ); if (canGetPregnant(PC, true, true)) { text.push(
- `:2003` [散文, 7 词, 64 字符] ); if (canGetPregnant(PC, true, true)) { text.push(
- `:2010` [模板碎片, 22 词, 253 字符] , () => { PC.preferredHole = 1; App.UI.DOM.replace(preferredHoleDiv, preferredHole); })); } if (PC.preferredHole === -1) { // no preference if (PC.vagina === 0 && PC.anus === 0) { // total virgin text.push(
- `:2019` [模板碎片, 10 词, 92 字符] ); } else if (PC.vagina !== 0 && PC.anus === 0) { // anal virgin text.push(
- `:2022` [散文, 7 词, 64 字符] ); if (canGetPregnant(PC, true, true)) { text.push(
- `:2024` [模板碎片, 10 词, 103 字符] ); } } else if (PC.vagina === 0 && PC.anus !== 0) { // vaginal virgin text.push(
- `:2028` [散文, 7 词, 64 字符] ); if (canGetPregnant(PC, true, true)) { text.push(
- `:2079` [模板碎片, 9 词, 108 字符] , 'pDildoVagina') ], 'div'); } if (V.PC.anus === 0) { App.Events.addNode(dildoSelfDiv, [ 
- `:2109` [模板碎片, 6 词, 70 字符] ; } else if (PC.inflation === 2) { requirement.textContent = 
- `:2111` [模板碎片, 6 词, 70 字符] ; } else if (PC.inflation === 1) { requirement.textContent = 
- `:2113` [散文, 11 词, 107 字符] ; } bloating.append(requirement); bloating.append(". "); let link = App.UI.DOM.link( 
- `:2119` [模板碎片, 39 词, 424 字符] , () => { deflate(PC); }, ); bloating.append(link); } return bloatingDiv; } /** * @returns {HTMLDivElement} a div that lets the player impregnate themselves using the fluids from the dairy farm */ function cumTap() { con
- `:2145` [散文, 6 词, 77 字符] , 'FSelf'), ); if (canGetPregnant(V.PC)) { text.push( 
- `:2175` [散文, 8 词, 67 字符] , 'FSelf'); if (canGetPregnant(PC)) { App.UI.DOM.link(
- `:2177` [模板碎片, 62 词, 633 字符] , () => { PC.preg = 1; PC.pregSource = SID.GENERIC; PC.pregKnown = 1; PC.pregType = setPregType(V.PC); WombImpregnate(PC, PC.pregType, SID.GENERIC, 1); App.UI.DOM.replace(cumTapDiv, cumTap); }); } ); } } */ App.Events.ad
- `:2213` [模板碎片, 13 词, 141 字符] , 'MpregSelf'), ); } } /* if ((canImpreg(PC, PC) || canFemPreg(PC, PC)) && PC.counter.birthSelf > 0) { text.push( 
- `:2221` [模板碎片, 12 词, 119 字符] , 'MpregSelf'), ); } else if (PC.balls > 0 && PC.energy > 20) { if (PC.vagina >= 0) { text.push( 
- `:2253` [模板碎片, 6 词, 61 字符] ); if (PC.cervixImplantTarget !== "none") { text.push(
- `:2255` [模板碎片, 6 词, 62 字符] ); if (PC.cervixImplantTarget === "all") { text.push(
- `:2257` [模板碎片, 7 词, 69 字符] ); } else if (PC.cervixImplantTarget === "TnA") { text.push(
- `:2259` [模板碎片, 7 词, 72 字符] ); } else if (PC.cervixImplantTarget === "mombod") { text.push(
- `:2261` [模板碎片, 7 词, 77 字符] ); } else if (PC.cervixImplantTarget === "bottomHeavy") { text.push(
- `:2263` [模板碎片, 7 词, 78 字符] ); } else if (PC.cervixImplantTarget === "boobsImplant") { text.push(
- `:2265` [模板碎片, 7 词, 77 字符] ); } else if (PC.cervixImplantTarget === "buttImplant") { text.push(
- `:2267` [模板碎片, 7 词, 78 字符] ); } else if (PC.cervixImplantTarget === "bellyImplant") { text.push(
- `:2288` [模板碎片, 13 词, 153 字符] , ])); } else { if (hasFillableBellyImplant) { if (PC.cervixImplantTarget === "bellyImplant") { links.push(App.UI.DOM.disabledLink(
- `:2447` [模板碎片, 27 词, 256 字符] , ); return listSpan; } } /** * @returns {HTMLDivElement} a div letting the player select how often they want to see FCTV */ function FCTV() { const text = []; const links = []; App.UI.DOM.appendNewElement("h2", FCTVDiv,
- `:2461` [模板碎片, 6 词, 64 字符] ); if (V.FCTV.pcViewership.frequency === 1) { text.push(
- `:2464` [模板碎片, 7 词, 70 字符] ); } else if (V.FCTV.pcViewership.frequency === 2) { text.push(
- `:2466` [模板碎片, 7 词, 70 字符] ); } else if (V.FCTV.pcViewership.frequency === 4) { text.push(
- `:2470` [模板碎片, 10 词, 94 字符] ); } if (V.FCTV.pcViewership.frequency === 1) { links.push(App.UI.DOM.disabledLink(
- `:2478` [模板碎片, 19 词, 189 字符] , () => { V.FCTV.pcViewership.frequency = 1; App.UI.DOM.replace(FCTVDiv, FCTV); })); } if (V.FCTV.pcViewership.frequency === 2) { links.push(App.UI.DOM.disabledLink(
- `:2488` [模板碎片, 19 词, 189 字符] , () => { V.FCTV.pcViewership.frequency = 2; App.UI.DOM.replace(FCTVDiv, FCTV); })); } if (V.FCTV.pcViewership.frequency === 4) { links.push(App.UI.DOM.disabledLink(
- `:2498` [模板碎片, 19 词, 190 字符] , () => { V.FCTV.pcViewership.frequency = 4; App.UI.DOM.replace(FCTVDiv, FCTV); })); } if (V.FCTV.pcViewership.frequency === -1) { links.push(App.UI.DOM.disabledLink(
- `:2508` [模板碎片, 15 词, 173 字符] , () => { V.FCTV.pcViewership.frequency = -1; App.UI.DOM.replace(FCTVDiv, FCTV); })); } if (V.saveImported > 0 && !V.FCTV.remote) { text.push( 
- `:2549` [模板碎片, 11 词, 142 字符] ); return skillsDiv; /** * @returns {string} */ function getPlayerTradingSkill() { if (PC.skill.trading >= 100) { return 
- `:2578` [模板碎片, 9 词, 129 字符] ; } } /** * @returns {string} */ function getPlayerWarfareSkill() { if (PC.skill.warfare >= 100) { return 
- `:2607` [模板碎片, 9 词, 129 字符] ; } } /** * @returns {string} */ function getPlayerSlavingSkill() { if (PC.skill.slaving >= 100) { return 
- `:2636` [模板碎片, 9 词, 137 字符] ; } } /** * @returns {string} */ function getPlayerEngineeringSkill() { if (PC.skill.engineering >= 100) { return 
- `:2645` [模板碎片, 6 词, 57 字符] ; } else if (PC.skill.engineering >= 80) { return 
- `:2647` [模板碎片, 6 词, 57 字符] ; } else if (PC.skill.engineering >= 60) { return 
- `:2649` [模板碎片, 6 词, 57 字符] ; } else if (PC.skill.engineering >= 40) { return 
- `:2651` [模板碎片, 6 词, 57 字符] ; } else if (PC.skill.engineering >= 20) { return 
- `:2653` [模板碎片, 6 词, 56 字符] ; } else if (PC.skill.engineering >= 0) { return 
- `:2655` [模板碎片, 6 词, 58 字符] ; } else if (PC.skill.engineering >= -20) { return 
- `:2657` [模板碎片, 6 词, 58 字符] ; } else if (PC.skill.engineering >= -40) { return 
- `:2659` [模板碎片, 6 词, 58 字符] ; } else if (PC.skill.engineering >= -60) { return 
- `:2661` [模板碎片, 6 词, 58 字符] ; } else if (PC.skill.engineering >= -80) { return 
- `:2665` [模板碎片, 9 词, 131 字符] ; } } /** * @returns {string} */ function getPlayerMedicineSkill() { if (PC.skill.medicine >= 100) { return 
- `:2694` [模板碎片, 9 词, 129 字符] ; } } /** * @returns {string} */ function getPlayerHackingSkill() { if (PC.skill.hacking >= 100) { return 

## `src/player/pcSurgeryDegradation.js` （25 条，3908 字符）

- `:44` [散文, 79 词, 456 字符] t completely worn off yet. You lie back down to sleep off the rest of the anesthesia before returning to your arcology.`); break; case "ageDown": r.push(`After a few hours, you awaken in the recovery wing with a face bot
- `:47` [散文, 15 词, 199 字符] ); V.PC.ageImplant--; /* roughly: 25 -> 19, 35 -> 25, 50 -> 32, 80 -> 40, 130 -> 50 */ V.PC.visualAge = Math.round(18.5 * Math.log(V.PC.visualAge) - 40); break; case "ageUp": r.push(
- `:53` [散文, 20 词, 287 字符] ); V.PC.ageImplant++; /* roughly: 5 -> 20, 35 -> 45, 50 -> 56, 60 -> 64, 79 -> 80 */ V.PC.visualAge = Math.round(0.8 * V.PC.visualAge + 16); break; case "faceUp": faceIncreaseAction(V.PC, 20); break; case "lipEnlargement
- `:63` [散文, 16 词, 142 字符] ); V.PC.lips = Math.min(100, V.PC.lips); V.PC.lipsImplant = Math.min(100, V.PC.lipsImplant); break; case "lipReduction": r.push(
- `:68` [散文, 16 词, 148 字符] ); V.PC.lips = Math.max(0, V.PC.lips); V.PC.lipsImplant = Math.max(0, V.PC.lipsImplant); break; case "breastReductionImplant": r.push(
- `:132` [散文, 9 词, 48 字符] Enjoying yourself are we? Let me finish you off.
- `:138` [散文, 27 词, 135 字符] I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around.
- `:222` [散文, 9 词, 48 字符] Enjoying yourself are we? Let me finish you off.
- `:228` [散文, 27 词, 135 字符] I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around.
- `:247` [散文, 9 词, 48 字符] Enjoying yourself are we? Let me finish you off.
- `:253` [散文, 27 词, 135 字符] I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around.
- `:305` [散文, 20 词, 94 字符] ll be set! Feel free to rest as long as you need before departing. If you need, or want, me, I
- `:391` [散文, 8 词, 85 字符] ); V.PC.scrotum = V.PC.balls+3; break; case "ballEnlargementHorm": r.push(
- `:541` [模板碎片, 7 词, 78 字符] ); if (V.PC.badRumors.penetrative > 0 && V.PC.vagina === 0) { r.push(
- `:543` [散文, 56 词, 556 字符] ); V.PC.badRumors.penetrative = Math.max(V.PC.badRumors.penetrative - 10, 0); /** -10 points */ if (V.PC.badRumors.penetrative > 0) { V.PC.badRumors.penetrative = V.PC.badRumors.penetrative - Math.max(Math.floor(V.PC.bad
- `:579` [模板碎片, 7 词, 78 字符] ); if (V.PC.badRumors.penetrative > 0 && V.PC.vagina === 0) { r.push(
- `:581` [散文, 56 词, 556 字符] ); V.PC.badRumors.penetrative = Math.max(V.PC.badRumors.penetrative - 10, 0); /** -10 points */ if (V.PC.badRumors.penetrative > 0) { V.PC.badRumors.penetrative = V.PC.badRumors.penetrative - Math.max(Math.floor(V.PC.bad
- `:618` [模板碎片, 8 词, 64 字符] , asks the surgeon's assistant, seating ${himselfU} beside you. 
- `:621` [模板碎片, 8 词, 64 字符] , asks the surgeon's assistant, seating ${himselfU} beside you. 
- `:669` [散文, 10 词, 103 字符] ); if (V.PC.boobs < 300) { V.PC.boobs = 500; } break; case "male2hermfemale": r.push(
- `:683` [散文, 12 词, 57 字符] t tell much more until you get a good feel of it, but you
- `:702` [散文, 9 词, 42 字符] ll be around. Oh! And before you leave, we
- `:723` [散文, 32 词, 174 字符] Not bad, though I'm sorry I couldn't pay more attention to your moist pussy. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around.
- `:726` [散文, 12 词, 57 字符] t tell much more until you get a good feel of it, but you
- `:729` [散文, 23 词, 119 字符] t pay more attention to your pussy. Feel free to rest as long as you need before departing. If you need, or want, me, I

## `src/pregmod/FCTV/channels/channel-03-home-slave-shopping.js` （10 条，3801 字符）

- `:5` [散文, 22 词, 161 字符] t be a balance issue or impact the game like a slave gift. tags: {}, loop: true, // @ts-ignore disableSelection: true, intro: `which is currently streaming 
- `:10` [模板碎片, 70 词, 647 字符] , /** * Generates the outro content for a slave episode, including purchase option and description * @param {object} slave - The slave object being displayed * @param {number} show - The show/episode number, used to calc
- `:41` [模板碎片, 52 词, 476 字符] , ["red", "note"]); } p.append(App.Desc.longSlave(slave, {market: "generic"})); return p; }, episode: [ {// premium virgin tags: {}, get slaves() { return [App.Data.FCTV.actors.premiumVirgin]; }, /** * Generates episode 
- `:57` [模板碎片, 41 词, 398 字符] ; } }, {// hyperpregnant tags: {}, get slaves() { return [App.Data.FCTV.actors.hyperPregnant]; }, /** * Generates episode text for hyperpregnant slave showcase * @param {object} slave - The slave being showcased * @retur
- `:73` [散文, 7 词, 70 字符] >super pregnancy.</span></i>`); } else { r.push(`<span class=
- `:78` [模板碎片, 45 词, 423 字符] ); } }, {// superfetation tags: {preg: true}, get slaves() { return [App.Data.FCTV.actors.superfetation]; }, /** * Generates episode text for superfetation slave showcase * @param {object} slave - The slave being showcas
- `:93` [模板碎片, 40 词, 370 字符] ); } }, {// MILF tags: {}, get slaves() { return [App.Data.FCTV.actors.MILF]; }, /** * Generates episode text for MILF slave showcase * @param {object} slave - The slave being showcased * @returns {string} HTML formatted
- `:111` [模板碎片, 48 词, 449 字符] ); } return r.join(" "); } }, {// discount young hottie tags: {}, get slaves() { return [App.Data.FCTV.actors.youngHottie]; }, /** * Generates episode text for discount young hottie slave showcase * @param {object} slave
- `:134` [模板碎片, 44 词, 399 字符] ); } }, {// huge balls tags: {dicks: true}, get slaves() { return [App.Data.FCTV.actors.hugeBalls]; }, /** * Generates episode text for huge balls slave showcase * @param {object} slave - The slave being showcased * @ret
- `:150` [模板碎片, 47 词, 408 字符] ); } }, {// mpreg dickgirl tags: {dicks: true, preg: true}, get slaves() { return [App.Data.FCTV.actors.mpreg]; }, /** * Generates episode text for mpreg dickgirl slave showcase * @param {object} slave - The slave being 

## `src/pregmod/FCTV/channels/channel-09-fs-documentaries.js` （12 条，3208 字符）

- `:31` [散文, 171 词, 1051 字符]  to become stable. She points out several economic reasons, including the drive to invest in research and infrastructure. She has interviews with experts explaining the need for independence; that the Free Cities are sti
- `:32` [散文, 24 词, 145 字符] s earlier lives has on them, and how developing the promise of the Free Cities will need a generation untainted by the old world. The documentary
- `:65` [散文, 66 词, 405 字符] s body no longer has any relation to their sexuality or ambition, that being free means choosing the body that pleases you most, and that society needs new criteria from which to determine gender.`); r.push(`<p>The crite
- `:66` [散文, 54 词, 356 字符] s a practical argument, and the documentary gives a long list of evidence supporting it, from expert interviews to ancient civilizations that followed a similar idea. The concept is somewhat appealing to you; after all, 
- `:66` [散文, 6 词, 81 字符] ); } else if (!FutureSocieties.isActive('FSGenderRadicalist')) { r.push(
- `:116` [散文, 6 词, 82 字符] ); } else if (!FutureSocieties.isActive('FSAssetExpansionist')) { r.push(
- `:118` [散文, 27 词, 153 字符] s a look that was popular for decades on fashion models in the old world, and it improves the attractiveness of her B- or C-cup breasts and taut butt. It
- `:118` [散文, 6 词, 57 字符] s commentator.`); r.push(`<p>Much of the documentary
- `:152` [模板碎片, 37 词, 378 字符] )) { slave = baseSlave(); slave.dick = 4; slave.boobs = 100; slave.hLength = 10; slave.hColor = "grey"; slave.clothes = "a military uniform"; // closest thing to a noir detective trenchcoat we have slave.shoes = "flats";
- `:166` [散文, 7 词, 61 字符] )) { r.push(`spreading Body Purist movement titled: "Don
- `:173` [模板碎片, 30 词, 334 字符] ); } }, { get slaves() { const slave = App.Data.FCTV.actors.FSmodel; slave.belly = 10000; if (V.seeHyperPreg === 1) { slave.belly *= 2; } if (V.imageChoice === 4) { // compensate for WebGL's smaller bellies slave.belly *
- `:189` [模板碎片, 9 词, 105 字符] ; return [slave]; }, get text() { const r = []; r.push(`surging Repopulation movement: 

## `src/pregmod/FCTV/channels/channel-12-drama-series-about-a-girl.js` （1 条，426 字符）

- `:47` [散文, 69 词, 426 字符] <p>Annie had a body that could give ancient fertility idols an inferiority complex. Some would say she was more boob than woman; she would say their description, while true, was woefully inadequate. Without her exosuit, 

## `src/pregmod/FCTV/channels/channel-15-the-pirate-channel.js` （4 条，728 字符）

- `:21` [散文, 32 词, 220 字符] </p>`); r.push(`<p>The camera angle switches again as the map of North America comes on screen overlaid with temperatures. Lusty slowly straightens up and stretches out with a smile clearly giving the camera a show. 
- `:22` [散文, 26 词, 151 字符]  across here, beware, this be the worst weather of them all, with dust storms and tornadoes and lightning storms across the continent. If ye be catchin
- `:38` [散文, 19 词, 128 字符] ve had worse," Cuttlefish replies, then mutters quietly "but not by much."</p>`); r.push(`<p>"I dunno, mate. As an accent it
- `:40` [散文, 39 词, 229 字符] </p>`); r.push(`<p>Orca shakes his head at the banter of his crew shaking the camera mount as well slightly before he turns to leave. He takes a step out before suddenly freezing and stopping. He clicks on his radio and 

## `src/pregmod/blackMarket.js` （9 条，1565 字符）

- `:353` [模板碎片, 6 词, 95 字符] ); if (V.thisWeeksIllegalWares !== 0) { if (V.thisWeeksIllegalWares.length > 1) { r.push(
- `:356` [模板碎片, 5 词, 66 字符] ); } else if (V.thisWeeksIllegalWares.length === 1) { r.push(
- `:364` [模板碎片, 27 词, 239 字符] ); r = []; if (V.thisWeeksIllegalWares !== 0 && V.thisWeeksIllegalWares.length > 0) { for (const ware of V.thisWeeksIllegalWares) { // TODO: why do we loop at all, instead of just checking if it's in array. switch (ware)
- `:378` [散文, 12 词, 100 字符] >Induced NCS</span> (genetic engineering and hormonal blend).`); App.Events.addNode(node, r, 
- `:601` [散文, 31 词, 185 字符] m not entirely sure how they work, something about increased cell growth or something. Probably not the safest thing to use, what with it pretty much being cancer in a vial. From what I
- `:601` [散文, 14 词, 75 字符] t shrink down when the implant was emptied. Yep, she was left with a big ol
- `:676` [散文, 43 词, 230 字符] ll be able to handle larger and larger pregnancies as the therapy pushes her to be more productive, but, you see, anything that makes her more fertile causes this to happen far faster than her body can keep up, and with 
- `:719` [模板碎片, 15 词, 217 字符] : if (V.asexualReproduction === 0) { if (V.seePreg === 1) { if (V.organFarmUpgrade > 0) { const asexualCash = 80000; if (V.cash >= asexualCash) { App.UI.DOM.appendNewElement(
- `:755` [模板碎片, 22 词, 358 字符] : if (V.seeBestiality) { if (V.experimental.animalOvaries) { if (V.animalOvaries === 0 || V.animalTesticles === 0 || V.animalMpreg === 0) { if (V.organFarmUpgrade > 0) { const animalGonadsCash = 25000; if (V.cash >= anim

# B. 不建议翻译（注释 + 纯代码）

开发者注释与纯代码/变量拼接，保留英文即可。

## `src/002-config/sugarCubeConfig.js` （1 条，129 字符）

- `:19` [代码, 17 词, 129 字符] ${App.Utils.isEndWeek() ? "EW! " : ""}${sv.arcologies[0].name}, Week ${sv.week}, ${sv.slaves.size} Slaves, ${cashFormat(sv.cash)}

## `src/004-base/000-proxies.js` （2 条，1024 字符）

- `:8` [注释, 50 词, 481 字符] t be accesses via the proxy * @param {string} errorMessage message for throwing exceptions */ const createProxyWithBannedMethods = (target, bannedMethodNames, errorMessage) => { return new Proxy(target, { /** * Resolves 
- `:177` [注释, 63 词, 543 字符] t be punished for accidentally setting the value. The attempt to make the change will simply be disregarded. * @template {Function} F * @param {F} callback * @returns {ReturnType<F>} */ globalThis.runWithReadonlyProxy = 

## `src/004-base/baseEvent.js` （1 条，1071 字符）

- `:36` [注释, 129 词, 1071 字符] t need any actors, or are overriding castActors. * @returns {Array<Array<actorPredicate>>} */ actorPrerequisites() { return []; } /** get the choice weight for the event. Weights should be integral; higher weight means h

## `src/004-base/facilityFramework.js` （1 条，79 字符）

- `:145` [代码, 7 词, 79 字符] } currently ${numberWithPluralOne(this.facility.hostedSlaves(), "slave")} here.

## `src/Corporation/010-divisionProcessing.js` （1 条，71 字符）

- `:54` [代码, 7 词, 71 字符]  <span class="positive">${numberWithPlural(newSlaves, 'slave')}.</span>

## `src/Corporation/corporateLedger.js` （1 条，88 字符）

- `:92` [代码, 7 词, 88 字符] Pays out on ${asDateString(V.week + V.dividendTimer, -1)}, ${V.dividendTimer === 1 ? 

## `src/Mods/Catmod/generateCatgirl.js` （1 条，185 字符）

- `:46` [注释, 25 词, 185 字符] re genetically engineered and very expensive, so go ahead and make their genes conform a bit better to local expectations... const arc = V.arcologies[0]; if (FutureSocieties.isActive(

## `src/Mods/SecExp/buildings/secBarracks.js` （1 条，75 字符）

- `:222` [代码, 9 词, 75 字符] ${capFirstChar(data.name || unit)}: ${(V.SecExp.units[unit].squads.length)}

## `src/Mods/SecExp/events/conflictHandler.js` （1 条，55 字符）

- `:126` [代码, 5 词, 55 字符] ${V.SecExp.war.result === 0 ? 'Failed' : 'Successful'}!

## `src/Mods/SecExp/events/conflictOptions.js` （1 条，73 字符）

- `:317` [代码, 7 词, 73 字符] ${isSlaveRebellion ? 'freeing their peers' : 'destroying your property'}.

## `src/Mods/SecExp/events/conflictReport.js` （3 条，267 字符）

- `:39` [代码, 6 词, 87 字符] ${result === 2 || result === -2 ? 'Partial ' : ''}${result > 0 ? 'Victory' : 'Defeat'}!
- `:104` [代码, 6 词, 61 字符] ${V.SecExp.war.losses > 0 ? 'a casualty' : 'zero casualties'}
- `:305` [代码, 15 词, 119 字符] <span class="yellowgreen">${result === 3 ? 'wealth worthy of the mightiest warlord' : 'a great amount of cash'}.</span>

## `src/Mods/SecExp/js/edicts.js` （1 条，59 字符）

- `:22` [代码, 5 词, 59 字符] ${detail.implement[i].conditional ? "Implement" : "Repeal"}

## `src/Mods/SpecialForce/SpecialForceFS.js` （1 条，67 字符）

- `:1052` [代码, 7 词, 67 字符] ${fsIncrease > 0 ? "<span class='red'>+" : "<span class='green'>-"}

## `src/Mods/SpecialForce/upgrades/SpecialForceUpgradeText.js` （2 条，248 字符）

- `:268` [代码, 14 词, 134 字符] ${text0} The firebase ${appear} ${barracks} ${comms} ${training} ${slave} ${common} ${garage}${drone} ${hangar} ${launch} ${artillery}
- `:698` [代码, 12 词, 114 字符] ${text12} ${loc1} ${gyro} ${thrusters} ${telemetry} ${solar} ${reactor} ${surviv} ${laser1} ${heat} ${lens} ${kin}

## `src/arcologyBuilding/customLayout.js` （2 条，1458 字符）

- `:58` [注释, 102 词, 911 字符] s default zone configuration from its preset building, so the editor starts from the * arcology the player would otherwise have been given. * * @param {string} terrain * @returns {arcologyZoneConfig} */ App.Arcology.defa
- `:109` [注释, 70 词, 547 字符] s envelope, then stores the result in V.customBuilding. Every change is clamped so * the building always stays valid, which keeps the Build action safe. * * @param {string} terrain * @param {function():void} [onBuild] ca

## `src/arcologyBuilding/decorative.js` （1 条，111 字符）

- `:38` [代码, 13 词, 111 字符] translate(${this._xOffset}${this._absoluteWidth ? "px" : "%"}, ${this._yOffset}px) rotate(${this._rotation}deg)

## `src/arcologyBuilding/envelope.js` （1 条，710 字符）

- `:65` [注释, 74 词, 710 字符] s default footprint plus * its headroom. Because the headroom is never negative, the default arcology always fits its own envelope. * * @param {string} terrain * @returns {arcologyEnvelope} */ App.Arcology.terrainEnvelop

## `src/arcologyBuilding/penthouse.js` （1 条，117 字符）

- `:68` [代码, 8 词, 117 字符] (${numberWithPluralOne(inc.capacity - (tankSlaveCount() + FetusGlobalReserveCount("incubator")), "empty tank")})

## `src/arcologyBuilding/shops.js` （1 条，241 字符）

- `:126` [代码, 32 词, 241 字符]  : "passes out" }. ${ V.PC.skill.slaving >= 100 ? "You're skilled at this. The trick is to stop just short of blows that will break the skin, applying all possible pain without any inconvenient blood." : 

## `src/art/artJS.js` （4 条，2386 字符）

- `:63` [注释, 184 词, 1596 字符] ll potentially need for every slave this._artSize = artSize; this._UIDisplay = UIDisplay; // initialize the batch map for use by the renderers this._slaveArtBatch = new Map(); for (const id of artSlaveIDs) { this._slaveA
- `:346` [注释, 9 词, 53 字符] re doing so asynchronously, so clone her first // it
- `:520` [代码, 12 词, 119 字符] ${slave.custom.aiDisplayImageIdx + 1}/${slave.custom.aiImageIds.length}${imageData.week ? " Week " + imageData.week:""}
- `:624` [注释, 75 词, 618 字符] t do it for temporary images because they might be intentionally using a copy of a slave for temporary changes if (vSlave && slave !== vSlave) { slave = vSlave; } } return slave; }; /** AI generated image that refreshes 

## `src/art/genAI/archivingAI.js` （1 条，331 字符）

- `:30` [注释, 13 词, 331 字符]  * { ID: * [ * { * 'path': Filepath in the container, * 'week': Week of image generation, or 'unknown' * } * ] * } * 

## `src/art/genAI/buildPrompt.js` （1 条，990 字符）

- `:55` [注释, 126 词, 990 字符] t render true photorealism, but we still emit a flowing // descriptive sentence so the model has the same content (age, eyes, clothing, build, // breasts, butt, bulge, etc.) that the Slave Interact "Description" page sur

## `src/art/genAI/illustriousPrompts/styleAnimaPromptPart.js` （4 条，180 字符）

- `:39` [代码, 5 词, 45 字符] masterpiece, best quality, score_7, ${safety}
- `:44` [代码, 5 词, 45 字符] masterpiece, best quality, score_7, ${safety}
- `:93` [代码, 5 词, 45 字符] masterpiece, best quality, score_7, ${safety}
- `:97` [代码, 5 词, 45 字符] masterpiece, best quality, score_7, ${safety}

## `src/art/genAI/prompts/hairPromptPart.js` （1 条，51 字符）

- `:39` [代码, 6 词, 51 字符] ${hairLength} ${this.slave.hColor} hair ${styleStr}

## `src/art/genAI/prompts/tattooPromptPart.js` （2 条，377 字符）

- `:62` [注释, 39 词, 253 字符] ); // } } else { // SD1.X and SDXL // SD1.X and SDXL models do really bad with tattoos - franklygeorge // Life Like is on or off with no sense of location and most of the others (SD1.X) just add weird artifacts - frankly
- `:109` [注释, 16 词, 124 字符] t work with most realistic models - franklygeorge parts.push(this.helper.lora("lewd_crest_crotch_tattoo_sdxl", 0.8, 

## `src/art/genAI/reactiveImageDB.js` （3 条，2088 字符）

- `:32` [注释, 173 词, 1431 字符] s desired face. * @property {string | undefined} [reactorModelId] The model name for the local blended ReActor model, if it exists */ /** * @typedef {XOR<App.Art.GenAI.EventStore.OverviewData, App.Art.GenAI.EventStore.He
- `:364` [注释, 57 词, 548 字符] , size=App.Art.ArtSizes.SMALL, forceRegenerate: false, isEventImage: false * * @returns {FC.PromiseWithProgress<App.Art.GenAI.EventStore.Entry | undefined>} Promise object that resolves with the retrieved image data */ f
- `:454` [注释, 15 词, 109 字符] s progress on generating an image * @param {(progress: number) => void} fn A function to call when there

## `src/art/genAI/stableDiffusion.js` （5 条，1678 字符）

- `:496` [注释, 41 词, 351 字符] s not an event image if (slaveID !== null && slaveID > 0) { // Deduplicate requests with the same body const comparisonFn = ((/** @type {App.Art.GenAI.SdQueueItem} */ x) => x.body === body); // if identical request is cu
- `:1389` [注释, 9 词, 62 字符] getLoraList(): Failed to get 'ss_output_name' for "${metaURL}"
- `:1429` [注释, 9 词, 56 字符] t happen, but if it does // call getLoraList, but don
- `:1620` [注释, 91 词, 830 字符] t do it for temporary images because they might be intentionally using a copy of a slave for temporary changes if (vSlave && slave !== vSlave) { slave = vSlave; } } // If new image, add or replace it in if (imagePreexist
- `:1784` [注释, 50 词, 379 字符] re updating * @param {string} newImageData - new image * @returns {Promise<number>} index of the image in aiImageIds or -1 */ async function compareExistingImages(slave, newImageData) { const aiImages = await Promise.all

## `src/art/genAI/staticImageDB.js` （1 条，219 字符）

- `:29` [注释, 25 词, 219 字符] t already exist. * @returns {Promise<IDBDatabase>} Promise object that resolves with the opened database */ async function createDB() { return new Promise((resolve, reject) => { const request = indexedDB.open(

## `src/art/genAI/uiOptions.js` （1 条，408 字符）

- `:436` [注释, 44 词, 408 字符] t have a known hash and now it does // so see if any checkpoints exist that start with the existing checkpoint path for (const entry of checkpoints) { if (entry.startsWith(V.aiCheckpoint)) { // and fix the checkpoint key

## `src/art/vector/VectorArtJS.js` （7 条，387 字符）

- `:73` [代码, 5 词, 55 字符] .${displayClass} .pubic_hair{ fill:${pubicHairColor}; }
- `:74` [代码, 5 词, 61 字符] .${displayClass} .underarm_hair{ fill:${underarmHairColor}; }
- `:75` [代码, 5 词, 59 字符] .${displayClass} .eyebrow_hair{ fill:${eyebrowHairColor}; }
- `:77` [代码, 5 词, 57 字符] .${displayClass} .shoe_shadow{ fill:${shoeShadowColor}; }
- `:78` [代码, 5 词, 49 字符] .${displayClass} .smart_piercing{ fill:#4DB748; }
- `:80` [代码, 5 词, 49 字符] .${displayClass} .steel_chastity{ fill:#BABABA; }
- `:82` [代码, 5 词, 57 字符] .${displayClass} .outfit_base{ fill:${outfitBaseColor}; }

## `src/art/vector_revamp/vectorRevampedArtControl.js` （1 条，43 字符）

- `:878` [注释, 5 词, 43 字符] slave variables documentation - Pregmod.txt

## `src/cheats/cheatEditActor.js` （3 条，908 字符）

- `:13` [注释, 34 词, 271 字符] t a PlayerState object, otherwise a PlayerState object */ const player = asPlayer(actor); /** a PlayerState object if baseActor has an ID that matches V.PC, otherwise undefined */ const realPlayer = actor.ID === SID.PC ?
- `:23` [注释, 44 词, 354 字符] t a ChildState object, otherwise a ChildState object */ const child = null; // TODO: replace null once ChildState is actually implemented /** a ChildState object if baseActor has an ID that exists in ???, otherwise undef
- `:33` [注释, 35 词, 283 字符] t a SlaveState object, otherwise a SlaveState object */ const slave = asSlave(actor); /** a SlaveState object if baseActor has an ID that exists in V.slaves, otherwise undefined */ const realSlave = getSlave(actor.ID) !=

## `src/data/backwardsCompatibility/backwardsCompatibility.js` （3 条，4562 字符）

- `:2641` [注释, 24 词, 210 字符] t properly defined, forcefully reset it to starting conditions */ if (typeof V.corp.Incorporated === "undefined") { V.corp = clone(App.Data.CorpInitData); } if (!("Name" in V.corp)) { V.corp.Name = 
- `:3383` [注释, 160 词, 1373 字符] t have specific parent information, but the "live" copy of the same slave does, copy it into the genepool const liveSlave = slave; if (liveSlave) { if (liveSlave.mother && V.genePool[index].mother === 0) { V.genePool[ind
- `:4058` [注释, 259 词, 2979 字符] s vision, so just overwrite it with the correct "normal" value V.PC.eye.left.vision = 2; V.PC.eye.right.vision = 2; // remove old compatibility state delete V.PC.origEye; } if (typeof V.PC.spermY === "undefined") { V.PC.

## `src/data/backwardsCompatibility/datatypeCleanup.js` （2 条，1823 字符）

- `:435` [注释, 98 词, 620 字符] ll either use Math.max, Math.min, Math.clamp, or none of them. * Finally, you need to consider the default value if the .max/.min/.clamp returned 0 (or NaN). To make a long story short, * Use slave.value = Math.max(+slav
- `:2958` [注释, 123 词, 1203 字符] t pick from the UI /** @type {PolicySelectorGroup} */ const FSPolicies = App.Data.Policies.Selection[society]; if (FSPolicies) { for (const [key, settings] of Object.entries(FSPolicies)) { const currentValue = _.get(V, k

## `src/data/backwardsCompatibility/updateSlaveObject.js` （2 条，3424 字符）

- `:1320` [注释, 14 词, 130 字符] s parents for you too slave.mother = otherLink.mother; slave.father = otherLink.father; } else { // don
- `:1351` [注释, 377 词, 3294 字符] t slave.canRecruit = (slave.recruiter === 0) ? 0 : 1; } delete slave.relation; delete slave.relationTarget; delete slave.recruiter; if (slave.spermY === undefined) { slave.spermY = normalRandInt(50, 3); // narrower range

## `src/data/dataUtils.js` （1 条，445 字符）

- `:6` [注释, 50 词, 445 字符] t already exist * @template {object} T * @template {keyof T} K * @param {T} obj * @param {Record<K, T[K]>} props */ App.Utils.setNonexistentProperties = function(obj, props) { for (const p of Object.getOwnPropertyNames(p

## `src/data/newGamePlus.js` （1 条，525 字符）

- `:173` [注释, 66 词, 525 字符] s the same number of weeks pregnant, with the same baby, so to the extent this is "really" happening, // the new PC must have acquired her this week. slave.weekAcquired = 0; } else { // V.week is getting reset to 0, new 

## `src/data/patches/patch.js` （7 条，2590 字符）

- `:10` [注释, 87 词, 589 字符] s files. * * Each patch file should have a single call to `App.Patch.register()` with a `App.Patch.Utils.PatchRecord` object as the only argument. * See {@link App.Patch.register} and {@link App.Patch.Utils.PatchRecord} 
- `:19` [注释, 27 词, 181 字符]  and under {@link App.Utils}. * You should use {@link App.Patch.log}() to report what you are doing in each patch function. * * ====== Patch functions and their use ====== * * 
- `:24` [注释, 7 词, 55 字符] ) that isn't covered by another function. * @see V * 
- `:32` [注释, 80 词, 600 字符] . * @see App.Entity.ChildState * * ====== How to create a legacy patch ====== * * Legacy patches are mostly the same as normal patches except for a few differences. * * Legacy patches should never assume that a property 
- `:43` [注释, 11 词, 71 字符] s releaseID].js`. * The releaseID of a legacy patch should be the save
- `:108` [注释, 138 词, 1005 字符] s that are less than the current releaseID * Updates the releaseID to match the last patch applied * @returns {DocumentFragment} a document fragment with the results of the patching */ App.Patch.applyAll = () => { // cre
- `:409` [注释, 14 词, 89 字符] t have any patches to apply but we still run verification App.UI.DOM.appendNewElement(

## `src/data/patches/releases/1268_convertServantsQuarters.js` （1 条，209 字符）

- `:22` [注释, 36 词, 209 字符] t have the same name for the monitoring upgrade, which messes up V.costs // calculation into a NaN if the save is set in Main. We must recalculate costs and set V.costs before // getting back to Main or we

## `src/data/verification/verifyGameVariables.js` （1 条，5976 字符）

- `:64` [注释, 446 词, 5976 字符] t be set normally V.genePoolDefaults = new App.Entity.GenePoolRecord(V.genePoolDefaults.seed); // add updated records back into the genePool updatedRecords.forEach((record) => { addToGenePool(record); }); // add any miss

## `src/data/verification/verifyHumanState.js` （11 条，9059 字符）

- `:93` [注释, 15 词, 118 字符]  is not assignable to type ... actor.shoulders = Math.clamp(+actor.shoulders, -2, 2) ?? 0; // @ts-expect-error Type 
- `:95` [注释, 129 词, 1236 字符]  is not assignable to type ... actor.hips = Math.clamp(+actor.hips, -2, 3) ?? 0; return actor; }; /** * @type {App.Verify.Utils.FunctionHumanState} */ App.Verify.I.humanSkin = (actor, location) => { if (actor.geneticQuir
- `:141` [注释, 33 词, 294 字符]  is not assignable to type ... actor.areolae = Math.clamp(+actor.areolae, 0, 4) ?? 0; actor.lactation = /** @type {FC.LactationType} */ (Math.clamp(+actor.lactation, 0, 2) ?? 0); actor.boobsMilk = Math.max(+actor.boobsMi
- `:198` [注释, 260 词, 2694 字符]  is not assignable to type ... actor.broodmother = Math.clamp(+actor.broodmother, 0, 3) ?? 0; actor.broodmotherFetuses = Math.max(+actor.broodmotherFetuses, 0) ?? 0; actor.broodmotherOnHold = Math.clamp(+actor.broodmothe
- `:268` [注释, 47 词, 453 字符]  is not assignable to type ... actor.ballsImplant = Math.clamp(+actor.ballsImplant, 0, actor.balls) ?? 0; return actor; }; /** * @type {App.Verify.Utils.FunctionHumanState} */ App.Verify.I.humanImplants = (actor, locatio
- `:280` [注释, 88 词, 940 字符]  actor.voiceImplant = Math.clamp(+actor.voiceImplant, -1, 1) ?? 0; actor.boobsImplant = Math.clamp(+actor.boobsImplant, 0, actor.boobs) ?? 0; if (actor.boobsImplant === 0) { actor.boobsImplantType = "none"; } else if (ac
- `:300` [注释, 10 词, 104 字符]  actor.shouldersImplant = Math.clamp(+actor.shouldersImplant, -10, 10) ?? 0; // @ts-expect-error Type 
- `:302` [注释, 262 词, 2578 字符]  actor.hipsImplant = Math.clamp(+actor.hipsImplant, -10, 10) ?? 0; return actor; }; /** * @type {App.Verify.Utils.FunctionHumanState} */ App.Verify.I.humanPiercings = (actor, location) => { actor.piercing = actor.piercin
- `:372` [注释, 10 词, 82 字符]  actor.smells = Math.clamp(+actor.smells, -1, 0) ?? 0; // @ts-expect-error Type 
- `:374` [注释, 42 词, 413 字符]  actor.tastes = Math.clamp(+actor.tastes, -1, 0) ?? 0; actor.heels = Math.clamp(+actor.heels, 0, 1) ?? 0; const pLimb = hasAnyProstheticLimbs(actor) ? (getLimbCount(actor, 6) > 0 ? 2 : 1) : 0; actor.PLimb = /** @type {0 
- `:381` [注释, 16 词, 147 字符]  actor.voice = Math.clamp(+actor.voice, 0, 3) ?? 1; actor.electrolarynx = Math.clamp(+actor.electrolarynx, 0, 1) ?? 0; // @ts-expect-error Type 

## `src/data/verification/verifyPlayerState.js` （1 条，148 字符）

- `:194` [注释, 21 词, 148 字符] t supposed to be editing `V` directly from `App.Verify.Utils.FunctionPlayerState` functions // but this does need to be handled whenever the player

## `src/data/verification/verifyUtils.js` （2 条，152 字符）

- `:146` [代码, 6 词, 81 字符] \\/ \\/ \\/ Verification started for '${setName}' on '${identifier}' \\/ \\/ \\/
- `:151` [代码, 5 词, 71 字符] Executing '${setName}.${instructionID}' on '${identifier}' \\/ \\/ \\/

## `src/data/verification/zVerify.js` （1 条，347 字符）

- `:262` [注释, 46 词, 347 字符] t exist const message = document.getElementById("patch-message") ?? App.UI.DOM.makeElement("div"); const verify = () => { // get the verification to run const func = funcs.pop(); // run the verification try { func.func.a

## `src/debugging/profileInclude.js` （2 条，311 字符）

- `:31` [代码, 16 词, 143 字符] <self>: ${selfTime.toFixed(0)}ms (${selfTimePercent.toFixed(2)}%); ${selfTimePerCall.toFixed(0)}ms per call over ${this.calls.toFixed(0)} calls
- `:36` [代码, 18 词, 168 字符] ${child.passage}: ${child.cumulativeTime.toFixed(0)}ms (${childTimePercent.toFixed(2)}%); ${childTimePerCall.toFixed(0)}ms per call over ${child.calls.toFixed(0)} calls

## `src/descriptions/familySummaries.js` （1 条，629 字符）

- `:96` [注释, 67 词, 629 字符] s special family summary) * @param {boolean} [allowLinks=false] Allow names of family members to be links to them. Should be disabled if the * passage is not safe to navigate from. * @returns {DocumentFragment} */ functi

## `src/descriptions/officeDescription.js` （1 条，54 字符）

- `:253` [代码, 5 词, 54 字符] ${his} ${hasBothLegs(modeledSlave) ? "knees" : "knee"}

## `src/endWeek/endWeekUtils.js` （1 条，271 字符）

- `:2` [注释, 29 词, 271 字符] s fetish * @param {FC.SlaveState|FC.ReportSlave} slave * @param {FC.Fetish} fetish * @param {number} strength */ globalThis.fetishChange = function(slave, fetish, strength = 65) { slave.fetish = fetish; slave.fetishStren

## `src/endWeek/events/death.js` （1 条，181 字符）

- `:17` [注释, 27 词, 181 字符] t want to try to kill slaves that are already gone for some other reason... const origIDs = [...V.slaveDeath.keys()]; for (const id of origIDs) { if (typeof getSlave(id) === 

## `src/endWeek/healthFunctions.js` （3 条，10711 字符）

- `:165` [注释, 22 词, 137 字符] ll get one from another slave if (![Job.CLINIC, Job.NURSE].includes(slave.assignment)) { // slaves in the clinic are monitored and can
- `:221` [注释, 848 词, 7654 字符] t have to check chances. * @param {FC.HumanState} human * @returns {boolean} */ globalThis.canCatchIllness = function(human) { if (V.seeIllness === 0) { // illness is disabled globally return false; } if (human.health.il
- `:483` [注释, 328 词, 2920 字符] t get too high if (H.condition > 150) { H.condition -= Math.trunc(Math.pow(H.condition - 150, 0.5)); } updateHealth(slave); }; /** * Health saving throw, to put it simply. * @param {FC.SlaveState} slave * @returns {numbe

## `src/endWeek/nextWeek/nextWeek.js` （1 条，106 字符）

- `:32` [注释, 16 词, 106 字符] t age quite as fast. */ /* Unsurprisingly, actual neoteny has the same effect as long as progeria isn

## `src/endWeek/player/prHealth.js` （1 条，54 字符）

- `:184` [代码, 6 词, 54 字符] (Transmission roll: ${catchIll} vs ${baseChance}*mods)

## `src/endWeek/player/prHormones.js` （1 条，2621 字符）

- `:565` [注释, 271 词, 2621 字符] t advance to cute */ } else if (PC.nipples !== NippleShape.TINY && PC.nipples !== NippleShape.FUCKABLE && PC.nipples !== NippleShape.FLAT) { effects.push(`<span class="change positive">nipples to become more masculine`);

## `src/endWeek/player/prPregnancy.js` （1 条，843 字符）

- `:477` [注释, 80 词, 843 字符] t putting out. if (PC.geneMods.aggressiveSperm === 1) { // But ejaculating with the sperm mod can result in splashback. More sex, more chances. if (random(1, 100) > (99 - (PC.energy / 2))) { tryKnockMeUp(PC, 0, 2, PC); /

## `src/endWeek/reports/childrenReport.js` （1 条，284 字符）

- `:230` [注释, 33 词, 284 字符] t line up at all if (V.nurseryMuscles) { const firstNanny = NL > 0 ? nannies[0] : null; const caretaker = Matron ? Matron.slaveName : NL > 1 ? `A nanny` : firstNanny.slaveName; const {His, He, he} = getPronouns(child); c

## `src/endWeek/reports/farmyardReport.js` （1 条，44 字符）

- `:423` [代码, 5 词, 44 字符] } working out of ${V.farmyardName}.</strong>

## `src/endWeek/reports/masterSuiteReport.js` （2 条，256 字符）

- `:349` [注释, 16 词, 97 字符] t drinking it, then someone is probably squeezing it, hence no milk to be spared. // But doesn
- `:368` [注释, 30 词, 159 字符] re not on fertility drugs and the toggle is active, stick them on (if they can take them). Otherwise take them off. */ /* Keeps them on as long as they aren

## `src/endWeek/reports/nurseryReport.js` （1 条，53 字符）

- `:56` [代码, 6 词, 53 字符] ${He} does ${his} best to ${V.nurseryChildren ? 

## `src/endWeek/reports/servantsQuartersReport.js` （1 条，46 字符）

- `:102` [代码, 6 词, 46 字符] ${he} cums in the only ${potentiallyFertile ? 

## `src/endWeek/saAgent.js` （1 条，7335 字符）

- `:278` [注释, 625 词, 7335 字符] t grow hips on NCS */ } else if (slave.preg > slave.pregData.normalBirth / 1.25 && slave.physicalAge >= 18 && slave.hips === 1 && slave.hipsImplant === 0 && random(1, 100) > 90) { slave.hips += 1; } else if (slave.preg >

## `src/endWeek/saGetMilked.js` （1 条，158 字符）

- `:616` [注释, 17 词, 158 字符] s virginity, so no check here. const sexCount = isHorny(S.Milkmaid) ? jsRandom(8, 12) : jsRandom(1, Math.trunc(S.Milkmaid.energy / 10)); seX(slave, 

## `src/endWeek/saInflation.js` （2 条，108 字符）

- `:424` [代码, 5 词, 54 字符] <span class="hotpink">${slave.inflationMethod === 2 ? 
- `:477` [代码, 5 词, 54 字符] <span class="hotpink">${slave.inflationMethod === 2 ? 

## `src/endWeek/saRelationships.js` （1 条，84 字符）

- `:1347` [代码, 8 词, 84 字符] ${slave.slaveName} knows that ${toSentence(groups)} ${hatefulRelatives.size === 2 ? 

## `src/endWeek/saReleaseRules.js` （1 条，212 字符）

- `:18` [注释, 20 词, 212 字符] t devoted yet! if (subSlaves.length > 1) { slave.devotion += 2; slave.trust += 6; } else { slave.devotion += 1; slave.trust += 4; } // no fetish effects/discovery here...saServeYourOtherSlaves

## `src/endWeek/saServeYourOtherSlaves.js` （4 条，272 字符）

- `:247` [注释, 15 词, 115 字符] s the only one...normally this should never happen if (App.EndWeek.saVars.subSlaveRatio === 0) { r.push(`${He}
- `:1369` [代码, 7 词, 56 字符] Frequent unprotected sex in ${his} ${fertKnown(slave) ? 
- `:1377` [代码, 7 词, 56 字符] Frequent unprotected sex in ${his} ${fertKnown(slave) ? 
- `:1635` [代码, 7 词, 45 字符] </span> making ${him} less enjoyable to fuck.

## `src/endWeek/saSharedVariables.js` （1 条，568 字符）

- `:2` [注释, 73 词, 568 字符] s still effectively global data (so use sparingly), but with some enforced scoping, and without getting SugarCube involved * Should always be null unless App.EndWeek.slaveAssignmentReport is running * @type {App.EndWeek.

## `src/endWeek/saSmartPiercingEffects.js` （1 条，138 字符）

- `:436` [代码, 10 词, 138 字符] ${hasSmartVibe ? "smart " : ""}${(hasBV || hasSmartBV) ? "bullet vibrator" : (hasDildoVibe || hasSmartDildoVibe) ? "vibrating dildo" : ""}

## `src/endWeek/shared/physicalDevelopment.js` （2 条，2118 字符）

- `:114` [注释, 20 词, 175 字符] t shrink but we CAN have growth spurts let thisYearsGrowth = thisYearsTarget - lastYearsTarget + jsRandom(-2, 1, undefined, actor.natural.artSeed + actor.height); // if we
- `:117` [注释, 169 词, 1943 字符] t interfere, this mechanism should always end up within 2cm of the target at age 20, with slightly "spurty" growth const deltaFromTarget = thisYearsTarget - (unalteredHeight + thisYearsGrowth); const yearsLeft = Math.min

## `src/endWeek/slaveAssignmentReport.js` （1 条，679 字符）

- `:316` [注释, 76 词, 679 字符] s slave will be drawn via a different mechanism (since they are larger and right-aligned) const undrawnJobs = [Job.AGENT, Job.AGENTPARTNER, Job.HEADGIRLSUITE]; const drawnSlaveIDs = getSlaves().filter(s => !assignmentVis

## `src/endWeek/standardSlaveReport.js` （1 条，916 字符）

- `:3` [注释, 97 词, 916 字符] s job in most facilities. * @param {FC.ReportSlave} slave * @param {boolean} silent * @returns {DocumentFragment|undefined} */ App.SlaveAssignment.standardSlaveReport = function(slave, silent = false) { const clothes = A

## `src/events/PE/UnderageConcubine.js` （1 条，81 字符）

- `:237` [代码, 6 词, 81 字符] ) { t = []; t.push(`${capFirstChar(concubine.slaveName)} <span class=

## `src/events/PE/concubineInterview.js` （2 条，159 字符）

- `:103` [代码, 8 词, 59 字符] m really ${eventSlave.actualAge}, believe it or not. Wouldn
- `:308` [注释, 10 词, 100 字符]  //FIXME: skirts are not a thing apparently // t.push(`dress.`); // break; case 

## `src/events/PESS/pessHeadgirlDickgirl.js` （1 条，55 字符）

- `:37` [代码, 8 词, 55 字符] } serving as a hole for ${S.HeadGirl.slaveName} to fuck

## `src/events/RE/reRelativeRecruiter.js` （1 条，101 字符）

- `:589` [注释, 19 词, 101 字符] t age) // we need to update the age based on the "live" copy of the event slave, otherwise we won

## `src/events/RE/reSiblingPlease.js` （1 条，496 字符）

- `:33` [注释, 60 词, 496 字符] t just ask for canGetPregnant here, because of contraceptives and chastity devices, which the PC can remove return isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave) && ((slave.ovaries === 1 && slave.vagina >=

## `src/events/RECI/adoptFollowUp.js` （1 条，71 字符）

- `:69` [代码, 8 词, 71 字符] "<span class="devotion inc">${canTalk(eventSlave) ? Spoken(eventSlave, 

## `src/events/RESS/cockfeederResistance.js` （1 条，52 字符）

- `:104` [代码, 9 词, 52 字符] can't watch you, since ${he} can't turn ${his} head,

## `src/events/RESS/desperateBreeder.js` （2 条，100 字符）

- `:47` [代码, 5 词, 51 字符] "${Master}," ${he} whispers. "${Spoken(eventSlave, 
- `:187` [代码, 8 词, 49 字符] ${he} ${say}s as ${he} leans into your pregnancy,

## `src/events/RESS/obedientAddict.js` （1 条，336 字符）

- `:38` [代码, 43 词, 336 字符] ${He} ${SlaveStatsChecker.checkForLisp(eventSlave) ? "lisps through huge, quivering lips" : "mutters"}, "${Master}, ${Spoken(eventSlave, "I hate this shit. I come and come and come but it's just physical. I haven't felt 

## `src/events/RESS/obedientBitchy.js` （1 条，48 字符）

- `:87` [代码, 7 词, 48 字符] ${eventSlave.slaveName} ends the day a sore toy;

## `src/events/RESS/review/birthdaySex.js` （4 条，262 字符）

- `:172` [代码, 8 词, 55 字符]  : ""}. Your body is bathed in sweat${isVirile(V.PC) ? 
- `:172` [代码, 8 词, 76 字符]  : ""} and the slave's ${eventSlave.vagina >= 0 ? "vaginal fluids" : "cum"}.
- `:185` [代码, 8 词, 55 字符]  : ""}. Your body is bathed in sweat${isVirile(V.PC) ? 
- `:185` [代码, 8 词, 76 字符]  : ""} and the slave's ${eventSlave.vagina >= 0 ? "vaginal fluids" : "cum"}.

## `src/events/RESS/review/firstPeriod.js` （1 条，57 字符）

- `:138` [代码, 6 词, 57 字符] }">fertilized by ${his} ${getWrittenTitle(slave)}.</span>

## `src/events/RESS/review/sexySuccubus.js` （1 条，71 字符）

- `:150` [代码, 8 词, 71 字符] , ${he} moves straight to a hard blowjob, ${canPenetrateThroat(V.PC) ? 

## `src/events/RESS/waistlineWoes.js` （1 条，59 字符）

- `:450` [代码, 7 词, 59 字符] ${App.Data.clothes.get(eventSlave.clothes).exposure <= 3 ? 

## `src/events/RETS/reSimpleAssault.js` （6 条，364 字符）

- `:75` [代码, 6 词, 50 字符] }, and greets you cheerfully. "${Spoken(domSlave, 
- `:77` [代码, 6 词, 54 字符] )}," the sadistic ${desc} gushes. "${Spoken(domSlave, 
- `:79` [代码, 5 词, 50 字符] )}," the dominant ${desc} admits conversationally.
- `:81` [代码, 8 词, 66 字符] t help myself`)}," the ${desc} admits. "${Spoken(domSlave, `${He2}
- `:124` [代码, 13 词, 88 字符] ${Spoken(domSlave, `Yes, thank you, ${Master}! Fuck me! Fuck me while I rape ${him2}!`)}
- `:226` [代码, 7 词, 56 字符] ${Spoken(subSlave, `Thank you, ${Master2}, thank you`)},

## `src/events/RETS/reTasteTest.js` （2 条，128 字符）

- `:97` [代码, 8 词, 71 字符] )} ${he} responds, patting ${his} rounded middle. ${Spoken(eventSlave, 
- `:104` [代码, 6 词, 57 字符] "Oh," ${say2}s ${subSlave.slaveName}. ${Spoken(subSlave, 

## `src/events/debugEvent.js` （1 条，143 字符）

- `:84` [注释, 17 词, 143 字符] s ID * @param {FC.SlaveState} slave * @param {number} index */ function castSlave(slave, index) { event.actors[index] = slave.ID; $(

## `src/events/eventUtils.js` （3 条，457 字符）

- `:11` [注释, 19 词, 135 字符]  clothing should be overridden, what should they be wearing? * @param {object|object[]} [extraClothes] - if other parts of the slaves
- `:16` [注释, 25 词, 188 字符] t want images if (!V.seeImages) { return; } // ensure that slaves is an array if (!Array.isArray(slaves)) { slaves = [slaves]; } // if we were asked to change the slave
- `:139` [注释, 19 词, 134 字符]  clothing should be overridden, what should they be wearing? * @param {object|object[]} [extraClothes] - if other parts of the slaves

## `src/events/intro/acquisition.js` （1 条，206 字符）

- `:172` [注释, 35 词, 206 字符] ll draw from to add her if the first member is acquired; leaving both in the list would essentially double the chance of acquiring them. Note that the keys of "secondFamilyMembers" are the database ID

## `src/events/intro/customizeSlaveTrade.js` （2 条，1456 字符）

- `:526` [注释, 24 词, 141 字符] s population * Basically this stabilizes the weight of the grid you clicked inside, so clicking at the center or the edge of the cell doesn
- `:536` [注释, 148 词, 1315 字符] s about the same. // the actual value for a square is around 0.3826, and for an equilateral triangle is 0.289. grid cells are almost square near the equator and almost triangular near the poles. return distanceInKmBetwee

## `src/events/nonRandom/daughters/pCoupCollaboration.js` （1 条，65 字符）

- `:71` [代码, 6 词, 65 字符] and spearheading the charge${(traitorActor.bellyPreg >= 15000) ? 

## `src/events/nonRandom/mercs/pMercenaries.js` （2 条，112 字符）

- `:34` [代码, 6 词, 54 字符] This will cost ${cashFormat(price)} ${discount ? 
- `:42` [代码, 6 词, 58 字符] This will cost ${cashFormat(price * 2)} ${discount ? 

## `src/events/nonRandom/pregnancyNotice.js` （2 条，236 字符）

- `:480` [代码, 18 词, 164 字符] The child${cheating ? " (wombIndex: " + mother.womb.indexOf(fetus) + ")": ""} is ${geneToGender(fetus.genetics.gender, {keepKaryotype: false, lowercase: true})} and
- `:497` [代码, 7 词, 72 字符] ; Father ${(typeof father === "string") ? father: SlaveFullName(father)}

## `src/events/nonRandom/rival/pRivalInitiation.js` （1 条，45 字符）

- `:136` [代码, 8 词, 45 字符] }</span> to pool on the floor beneath ${him}.

## `src/events/nonRandom/stripClubAftermath.js` （1 条，63 字符）

- `:208` [代码, 10 词, 63 字符] ll let us have it?" <span class="green">${V.arcologies[0].name}

## `src/events/nonRandomEvent.js` （1 条，457 字符）

- `:174` [注释, 62 词, 457 字符]  (pre-play!) history as well as current state so that it will serialize out correctly if saved from this passage // WARNING: THIS IS ***NOT*** THE ACTIVE STATE PAGE! // @ts-ignore - under-defined object State.current.var

## `src/events/randomEvent.js` （1 条，733 字符）

- `:446` [注释, 86 词, 733 字符] s no alternate weight in the array * @param {FC.SlaveState} [slave] - event slave (mandatory to cast in first actor slot). omit for nonindividual events. * @returns {Array<App.Events.BaseEvent>} */ App.Events.getValidEve

## `src/events/scheduled/seCoursing.js` （1 条，81 字符）

- `:421` [代码, 12 词, 81 字符] is ${addA(slave.race)} <span class="pink">${SlaveTitle(slave)}.</span> ${He2} has

## `src/events/scheduled/seCustomSlaveDelivery.js` （1 条，541 字符）

- `:128` [注释, 66 词, 541 字符] d otherwise have a one-year window at the low end. if (pram.minAge <= V.minimumSlaveAge + 1) { pram.minAge = V.minimumSlaveAge; } if (pram.maxAge > V.retirementAge -1) { pram.maxAge = V.retirementAge - 1; } // We generat

## `src/events/scheduled/seFctvWatch.js` （1 条，77 字符）

- `:253` [注释, 12 词, 77 字符] t work due to tags. * @param {string} text Reason this channel/episode can

## `src/events/scheduled/seNicaeaCouncil.js` （1 条，80 字符）

- `:203` [代码, 7 词, 80 字符] ${(V.nicaea.achievement === "slaves") ? "owning slaves" : V.nicaea.achievement}.

## `src/events/scheduled/sePCBirthday.desc.js` （3 条，262 字符）

- `:54` [注释, 13 词, 122 字符] t supported). * @param {App.Events.pcBirthday.EventData} data */ renderMood_Happy: function(data) { let html = 
- `:292` [代码, 12 词, 81 字符]  ${data.planner.pn.She}\n\t\t\t\twaves ${data.planner.pn.his} hand in dismissal. 
- `:443` [代码, 9 词, 59 字符] s working ${pn.his} hips with fierce urgency. ${pn.She}

## `src/events/scheduled/sePCBirthday.js` （2 条，1677 字符）

- `:34` [注释, 72 词, 498 字符] s assistant. * @property {App.Utils.Pronouns} marketPN Pronouns for the market assistant. * @property {string} attire Records the dress type chosen by the player in some branches. */ /** * The PC birthday event can trigg
- `:65` [注释, 138 词, 1179 字符] s not worry about // writing around a genitalless player, because that player is crazy anyway if (!V.PC.dick && V.PC.vagina < 0) { return false; } if (V.lastBDayEvent === V.week) { return false; } if (!V.playerAging) { r

## `src/events/scheduled/sePlayerBirth.js` （1 条，684 字符）

- `:30` [注释, 95 词, 684 字符] s just for future improvements. */ let stillBirth = V.PC.womb.length; let gender; if (curBabies === 1) { if (birthed[0].genetics.gender === "XX") { gender = "XX"; } else { gender = "XY"; } } /* Difference in code below: 

## `src/events/timeGatedPlotEvent.js` （1 条，377 字符）

- `:4` [注释, 50 词, 377 字符] t have to keep their own gating code or results variables, because this chain controller tracks when they should be executed. */ App.Events.TimeGatedPlotEvent = class TimeGatedPlotEvent extends App.Events.BaseEvent { con

## `src/facilities/arcade/arcade.js` （1 条，106 字符）

- `:94` [代码, 9 词, 106 字符] } currently ${numberWithPluralOne(this.facility.hostedSlaves(), "slave")} incarcerated in ${V.arcadeName}.

## `src/facilities/bodyModification/bodyModification.js` （1 条，78 字符）

- `:211` [代码, 6 词, 78 字符] ${slave.piercing[piercing].weight === 1 ? 'L': 'H'} ${capFirstChar(piercing)} 

## `src/facilities/brothel/brothelAds.js` （1 条，67 字符）

- `:199` [代码, 5 词, 67 字符] }, and cost ${cashFormatColor(V.lastWeeksCashExpenses.brothelAds)}.

## `src/facilities/cellblock/cellblock.js` （1 条，53 字符）

- `:92` [代码, 8 词, 53 字符] } kept in close confinement in ${this.facility.name}.

## `src/facilities/farmyard/food/foodMarket.js` （1 条，63 字符）

- `:110` [代码, 7 词, 63 字符] )} for about ${years(Math.trunc(foodAvailable / consumption))}.

## `src/facilities/farmyard/food/foodReport.js` （2 条，103 字符）

- `:27` [代码, 7 词, 50 字符] } was produced by your ${num(farmhands)} farmhands
- `:30` [代码, 7 词, 53 字符] } was produced by ${num(V.farmMenials)} menial slaves

## `src/facilities/nursery/nursery.js` （3 条，265 字符）

- `:95` [代码, 7 词, 77 字符] } taking care of ${numberWithPlural(V.nurseryChildren, 'child', 'children')}.
- `:838` [代码, 9 词, 107 字符] It can support ${numberWithPlural(V.nurseryCribs, 'child', 'children')}. There ${V.nurseryChildren === 1 ? 
- `:838` [代码, 9 词, 81 字符] } ${numberWithPlural(V.nurseryChildren, 'room')} in use in ${this.facility.name}.

## `src/facilities/nursery/nurseryDatatypeCleanup.js` （1 条，590 字符）

- `:571` [注释, 76 词, 590 字符] s ID if (getInfants().find((s) => s.ID === child.ID && (s.birthWeek !== child.birthWeek || s.actualAge !== child.actualAge)) !== undefined || // @ts-expect-error V.slaves and V.incubator.tanks were/are an array at this p

## `src/facilities/nursery/nurseryFramework.js` （2 条，242 字符）

- `:79` [代码, 10 词, 123 字符] ${V.nurseryChildren}/${V.nurseryCribs} babies, ${this.hostedSlaves()}/${V.nursery} nannies${this.manager.currentEmployee ? 
- `:80` [代码, 8 词, 119 字符] ${V.nurseryChildren}/${V.nurseryCribs}, ${this.hostedSlaves()}/${V.nursery}${this.manager.currentEmployee ? ", L" : ""}

## `src/facilities/nursery/utils/nurseryUtils.js` （14 条，895 字符）

- `:150` [代码, 8 词, 66 字符] ${child.birthName = child.slaveName}, ${App.UI.replace("#naming", 
- `:373` [代码, 7 词, 48 字符] ${App.UI.passageLink("Sort by Name", "Nursery", 
- `:374` [代码, 9 词, 66 字符] ${App.UI.passageLink("Sort by Reserved Nursery Spots", "Nursery", 
- `:375` [代码, 8 词, 58 字符] ${App.UI.passageLink("Sort by Pregnancy Week", "Nursery", 
- `:376` [代码, 9 词, 62 字符] ${App.UI.passageLink("Sort by Number of Children", "Nursery", 
- `:457` [代码, 8 词, 58 字符]  | ${App.UI.passageLink("Keep one less child", "Nursery", 
- `:478` [代码, 6 词, 52 字符] }<span class="lime">available room${freeCribs > 1 ? 
- `:529` [代码, 8 词, 58 字符]  | ${App.UI.passageLink("Keep one less child", "Nursery", 
- `:533` [代码, 9 词, 65 字符]  | ${App.UI.passageLink("Keep none of your children", "Nursery", 
- `:537` [代码, 10 词, 69 字符]  | ${App.UI.passageLink("Keep the rest of your children", "Nursery", 
- `:548` [代码, 5 词, 46 字符] } already reserved for ${V.incubator.name}</i>
- `:551` [代码, 6 词, 52 字符] }<span class="lime">available room${freeCribs > 1 ? 
- `:555` [代码, 9 词, 64 字符]  | ${App.UI.passageLink("Keep all of your children", "Nursery", 
- `:566` [代码, 9 词, 131 字符] ${getSlaves().forEach((slave) => WombCleanGenericReserve(slave, "nursery", 9999))}, ${WombCleanGenericReserve(PC, "nursery", 9999)}

## `src/facilities/penthouse/RecruiterSelect.js` （2 条，316 字符）

- `:118` [注释, 7 词, 56 字符] re using them if (eugenicsCheckbox.checked) { // Hasn
- `:141` [注释, 24 词, 260 字符] t skilled enough const chosenSpecs = checkboxes.filter((checkbox) => { if (!checkbox.checked) { return false; } if (checkbox.value === "0") { return false; } if (eugenicsCheckbox.checked && checkbox.dataset.smrActive) { 

## `src/facilities/pit/fights/0_lethalRandom.js` （1 条，73 字符）

- `:519` [代码, 8 词, 73 字符] } over ${his2} ruined breasts, gushing blood${loser.boobsImplant > 400 ? 

## `src/facilities/salon/salonPassage.js` （2 条，129 字符）

- `:381` [代码, 10 词, 64 字符] ${hasWig ? "Change wig style and length" : "Cut and style hair"}
- `:396` [代码, 10 词, 65 字符] ${hasWig ? "Find longer or shorter wig" : "Cut or lengthen hair"}

## `src/facilities/servantsQuarters/servantsQuartersUtil.js` （1 条，316 字符）

- `:8` [注释, 32 词, 316 字符] t allow confined slaves since this is a reward. const bannedAssignments = [Job.STEWARD, Job.CONFINEMENT, Job.CELLBLOCK]; return ( V.servantsQuarters.rules.sexualRelief === 1 && // Allowed slave.energy > 20 && slave.devot

## `src/facilities/statistics.js` （1 条，298 字符）

- `:86` [注释, 28 词, 298 字符] s zero */ /** Makes a value cell * @param {number} value - numeric value * @param {valueFragFlags} [flags] * @returns {DocumentFragment} */ makeValueFrag(value, flags = {}) { const f = new DocumentFragment(); if (value !

## `src/facilities/wardrobe/wardrobeShopping.js` （1 条，1655 字符）

- `:116` [注释, 194 词, 1655 字符] t immediately repeat */ function createCell(clothing, oldOutfit = "") { const el = document.createElement("div"); el.classList.add("wardrobe-shopping-cell"); el.onclick = () => { // Not AI if (V.imageChoice !== 6) { // R

## `src/futureSocieties/fsDecoration.js` （2 条，112 字符）

- `:130` [代码, 7 词, 56 字符] s media is supporting this goal; ${V.arcologies[0].name}
- `:164` [代码, 7 词, 56 字符] s media is supporting this goal; ${V.arcologies[0].name}

## `src/futureSocieties/fsPassage.js` （1 条，136 字符）

- `:742` [注释, 14 词, 136 字符]  health, mental well-being, and education.</span>*/ } } } App.Events.addNode(p, r, "div"); r = []; if (!arcInfo.fsActive(

## `src/futureSocieties/futureSociety.js` （4 条，1350 字符）

- `:144` [注释, 39 词, 350 字符] s opinion of whether the player should adopt an FS. * @param {FC.FutureSociety} fs * @param {FC.ArcologyState} arc * @returns {number} -2: actively opposes, -1: opposes, 0: no opinion, 1: supports, 2: actively supports *
- `:777` [注释, 54 词, 400 字符] s arcology * @returns {boolean} */ function isActive(fs, arcology) { return (arcology ?? V.arcologies[0])[fs] !== null; } /** * Tests if the given FS law is active (> 0) and optionally equals to the given value. * For th
- `:789` [注释, 15 词, 112 字符] ]} law * @param {number} [value] * @param {FC.ArcologyState} [arcology] Arcology to test, defaults to the PC
- `:803` [注释, 63 词, 488 字符] s arcology * @returns {number|null} modified society value */ function advance(fs, amount, arcology) { const arc = arcology ?? V.arcologies[0]; if (!FutureSocieties.isActive(fs, arc)) { return null; } return arc[fs] += a

## `src/gui/quicklinks.js` （1 条，823 字符）

- `:124` [注释, 90 词, 823 字符] s a link, otherwise only text. // category titles are never links to passages // Only two values are allowed: true or an object following the same rules const layout = addOtherCategory({ Main: true, Manage: { "Manage Pen

## `src/gui/storyCaption.js` （1 条，55 字符）

- `:334` [代码, 5 词, 55 字符]  | ${num(Math.trunc(0.1 * V.arcologies[0].prosperity))}

## `src/gui/tabs.js` （2 条，3369 字符）

- `:10` [注释, 325 词, 3194 字符] s also considered bad ui design) */ class TabBar { /** * @typedef tab * @property {string} name * @property {string} id * @property {Node} content * @property {string} [buttonClass] * @property {string} [contentClass] */
- `:144` [注释, 28 词, 175 字符] t need to have huge DOM trees floating around. */ function clear() { active = null; } /** * Open the tab to the left of the currently open tab. If there is none, don

## `src/init/storyInit.js` （1 条，665 字符）

- `:16` [注释, 75 词, 665 字符] t exist V.genePoolDefaults = V.genePoolDefaults || new App.Entity.GenePoolRecord(); /* These variables must be created AND set to default values, NG+ or not */ App.Utils.setExistentProperties(V, App.Data.resetOnNGPlus); 

## `src/interaction/selectPartner.js` （1 条，1289 字符）

- `:21` [注释, 146 词, 1289 字符] s decision * @param {FC.SlaveState} candidate * @param {ParentNode} container */ renderDetail(candidate, container) { } }; /** Allows the player to choose a second slave to participate in a slave interaction. * @param {A

## `src/interaction/sellSlave.js` （1 条，120 字符）

- `:2779` [代码, 10 词, 120 字符] ${tastes}: ${peacekeepersTasteEval[tastes](slave)} ${(V.peacekeepers.tastes === tastes) ? ' (Current tastes)' : ''} <br>

## `src/interaction/siUtilities.js` （1 条，2517 字符）

- `:1` [注释, 304 词, 2517 字符]  IDs based on the current sort order * @param {FC.SlaveState} slave * @returns {[FC.HumanID, FC.HumanID]} - previous and next slave ID */ App.UI.SlaveInteract.placeInLine = function(slave) { const useSlave = assignmentVi

## `src/interaction/useSlave/useSlaveHelpers.js` （5 条，2193 字符）

- `:47` [注释, 11 词, 82 字符] s lust. */ this.lust = 0; /** @type {number} The lust level when the character
- `:59` [注释, 9 词, 74 字符] s lap. */ this.onLap = false; /** Properties relating to the character
- `:63` [注释, 27 词, 225 字符] s clothing top. */ top: { /** @type {boolean} Whether the top is pulled up. */ pulledUp: false, /** @type {boolean} Whether the top is off. */ isOff: false, }, /** Properties relating to the character
- `:76` [注释, 193 词, 1589 字符] s waist. */ pulledDown: false, /** @type {boolean} Whether the bottom is off. */ isOff: false, }, /** @type {boolean} Whether the character is wearing a bra. */ bra: true, /** @type {boolean} Whether the character is wea
- `:131` [注释, 28 词, 223 字符] s crotch is accessible. */ get bottomFree() { return this.clothing.bottom.isOff || this.clothing.bottom.pulledDown; } }; /** * A class for creating a temporary clone of the slave. * Not to be confused with SlaveState

## `src/interaction/useSlave/useSlaveText.js` （3 条，209 字符）

- `:164` [代码, 11 词, 85 字符] You decide to finish inside ${slave.slaveName}'s ${slave.mpreg && slave.preg === 0 ? 
- `:1696` [代码, 9 词, 69 字符] "Tadaaa! *giggles* Do you like them, ${getEnunciation(slave).title}?"
- `:1822` [代码, 5 词, 55 字符] "${getEnunciation(slave).title}... ${V.PC.dick !== 0 ? 

## `src/js/DefaultRules.js` （1 条，181 字符）

- `:3405` [注释, 21 词, 181 字符] t remove tags we re-add again anyway. removeTags = removeTags.filter(tag => !addTags.includes(tag)); for (i in removeTags) { if (removeTags[i] !== null && removeTags[i] !== 

## `src/js/SpacedTextAccumulator.js` （1 条，81 字符）

- `:79` [注释, 11 词, 81 字符] s what she said) this._accumulator.push(text); } else if (typeof lastEl === 

## `src/js/assignJS.js` （1 条，280 字符）

- `:457` [注释, 32 词, 280 字符] t need their record: if (V.assignmentRecords[slave.ID]) { delete V.assignmentRecords[slave.ID]; } }; /** * @param {FC.SlaveState} slave * @param {FC.Assignment} assignment * @param {boolean} [saveRecord=false] * @param {

## `src/js/birth/birth.js` （6 条，278 字符）

- `:434` [代码, 7 词, 75 字符] s potent seed`); } else { fathers.push(`${babyDaddy.slaveName}
- `:1603` [代码, 5 词, 39 字符] } purchased by the ${societalElite} for
- `:2281` [代码, 5 词, 41 字符] , cradling ${his} heavily rounded middle,
- `:2305` [代码, 5 词, 41 字符] , cradling ${his} heavily rounded middle,
- `:3960` [代码, 5 词, 41 字符] , cradling ${his} heavily rounded middle,
- `:3984` [代码, 5 词, 41 字符] , cradling ${his} heavily rounded middle,

## `src/js/economyJS.js` （8 条，31817 字符）

- `:19` [注释, 20 词, 172 字符] s basic skills marginally <span class="green">improve</span> the atmosphere in V.clubName. } else if (S.DJ.skill.entertainment <= 60) { value += 0.1; // V.DJ.slaveName
- `:25` [注释, 19 词, 165 字符] s skills greatly <span class="green">improve</span> the atmosphere in V.clubName. } else if (S.DJ.skill.entertainment >= 100) { value += 0.20; // V.DJ.slaveName
- `:36` [注释, 28 词, 199 字符] s smart enough to make an actual contribution to the music, greatly enhancing the entire experience. } if (S.DJ.face > 95) { value += 0.05; // $His great beauty is a further draw, even when $he
- `:596` [注释, 137 词, 1966 字符] t overcount servant cost reduction when we have extra capacity const savedPerSlot = reducibleUpkeep / (servantCapacity > totalSlaveCount ? servantCapacity : totalSlaveCount); App.Utils.jobForAssignment(Job.QUARTER).emplo
- `:1864` [注释, 19 词, 180 字符] s basic skills marginally yellowgreen;improve business at V.brothelName. App.EndWeek.saVars.madamBonus += 0.05; } else if (madam.skill.whoring <= 60) { // S.Madam.slaveName
- `:1870` [注释, 14 词, 140 字符] s skills greatly yellowgreen;improve business at V.brothelName. App.EndWeek.saVars.madamBonus += 0.15; } else { // S.Madam.slaveName
- `:1883` [注释, 33 词, 225 字符] s bodies for sex. App.EndWeek.saVars.madamBonus += 0.05; } else if (madam.skill.madam >= Constant.MASTERED_XP) { // $He has experience from working for you that helps $him in the seedy business of selling other people
- `:1907` [注释, 2705 词, 28770 字符] $He tries to use $his turgid cock to keep the bitches in line, but $his lack of skill only leaves them off kilter. App.EndWeek.saVars.madamBonus -= 0.05; } } for (const slave of App.Entity.facilities.brothel.employees())

## `src/js/extendedFamilyModeJS.js` （2 条，2219 字符）

- `:15` [注释, 107 词, 902 字符] t exist. * @param {number} ID * @returns {MinRelative} */ globalThis.getMinRelative = function(ID) { const relative = getRelative(ID); if (relative) { return relative; } const missingEntry = V.missingTable[ID]; if (missi
- `:451` [注释, 141 词, 1317 字符] s daughter and her niece). * Performs distant relative checking if enabled. * @param {Relative} slave1 * @param {Relative} slave2 * @returns {string[]} */ globalThis.relativeTerms = function(slave1, slave2) { let relatio

## `src/js/familyTreeJS.js` （1 条，102 字符）

- `:112` [代码, 8 词, 102 字符] ${i} [label="${text(n)}",fontcolor="${fontcolor(n)}"${n.ID === filterID ? ',color="#ffff20"' : ''}];\n

## `src/js/findSlave.js` （1 条，49 字符）

- `:131` [代码, 6 词, 49 字符] ${ids.length} matching slave${ids.length === 1 ? 

## `src/js/health.js` （2 条，654 字符）

- `:78` [注释, 42 词, 404 字符] s medicine skill * @param {FC.SlaveState} slave * @param {number} damage * @param {boolean} [cheat] * @returns {void} */ globalThis.surgeryDamage = function(slave, damage, cheat = false) { if (!cheat) { const playerSkill
- `:192` [注释, 28 词, 250 字符] t go too low (and would lead to a very likely death) if (H.condition - H.shortDamage - H.longDamage < -100) { let excess = -100 + H.condition + H.shortDamage + H.longDamage; if (H.shortDamage + H.longDamage < 50) { // As

## `src/js/ibcJS.js` （3 条，1808 字符）

- `:120` [注释, 10 词, 124 字符] s simple) let p_ = p1; p1 = p2; p2 = p_; } // ...one-with-another coancestry is (one-with-other
- `:126` [注释, 176 词, 1505 字符] s-mother coancestry) / 2 return (this.kinship(p1, p2.mother) + this.kinship(p1, p2.father)) / 2; }); } kinshipCache(motherId, fatherId, calculateValue) { // this method exists solely for caching purposes let id1 = mother
- `:383` [注释, 23 词, 179 字符] s old master allSlaveRecords.push(oldMaster); // Gather the genetics of all current fetuses let allFetuses = world.getFetuses(); /** Recursively find all of the given ID

## `src/js/itemAvailability.js` （1 条，778 字符）

- `:55` [注释, 80 词, 778 字符] t be used with that slave. */ function isAvailable(item, category = "clothes", slave) { let slaveResults; if (slave) { slaveResults = isAvailableForSlave(item, category, slave); if (slaveResults === false) { return slave

## `src/js/modification.js` （2 条，613 字符）

- `:66` [注释, 40 词, 308 字符] t be branded. */ App.Medicine.Modification.brandObject = function(slave, location) { return App.Medicine.Modification.modifiableBodyPart(slave, location)?.brand; }; /** * Creates a new brand on a slaves body at a given l
- `:119` [注释, 40 词, 305 字符] t be scarred. */ App.Medicine.Modification.scarObject = function(slave, location) { return App.Medicine.Modification.modifiableBodyPart(slave, location)?.scar; }; /** * Creates a new scar on a slaves body at a given loca

## `src/js/porn.js` （2 条，626 字符）

- `:826` [注释, 25 词, 235 字符] ]} fameName * @returns {PornGenre} */ App.Porn.getGenreByFameName = function(fameName) { return _.values(App.Porn.Genre).find((g) => g.fameName === fameName); }; /** * Returns a given genre by its focus name. * @param {P
- `:835` [注释, 43 词, 391 字符] ]} focusName * @returns {PornGenre} */ App.Porn.getGenreByFocusName = function(focusName) { return _.values(App.Porn.Genre).find((g) => g.focusName === focusName); }; /** * Returns all the genres in the system. * @return

## `src/js/pregJS.js` （3 条，3318 字符）

- `:375` [注释, 192 词, 1924 字符] s the hole involved (0 - vagina, 1 - ass, 2 - both). .mpreg did this. * @param {number} [fatherID] is the ID of her sire or 0 if undefined. * @returns {string} Returns "${He} has become pregnant." if relevant */ globalTh
- `:441` [注释, 108 词, 1091 字符] s the hole involved (0 - vagina, 1 - ass, 2 - both). * @param {FC.HumanState} father is the actor doing the impregnating. * @returns {boolean} true = actor got pregnant, false = actor did not get pregnant or actor pregna
- `:529` [注释, 33 词, 303 字符] s the most common use. * @param {number} fatherID * @returns {FC.HumanState} */ globalThis.findFather = function(fatherID) { /** @type {FC.HumanState} */ let father; if (fatherID === -1) { father = V.PC; } father = getSl

## `src/js/relationshipChecks.js` （1 条，188 字符）

- `:68` [注释, 28 词, 188 字符] s not going to have any mechanical impact on the scene. * @param {FC.HumanState} context * @param {FC.HumanState} actor * @param {boolean} [asLink] When true, instead of using the slave

## `src/js/releaseRules.js` （1 条，529 字符）

- `:133` [注释, 54 词, 529 字符] s release rules * @param {FC.SlaveState} slave * @returns {string} */ App.Utils.releaseSummaryShort = function releaseSummaryShort(slave) { const rel = slave.rules.release; let ret = ""; if (rel.masturbation === 1) { ret

## `src/js/salon.js` （1 条，76 字符）

- `:19` [代码, 10 词, 76 字符] , ${hasBothEyes(entity) ? "they are" : "it is"} ${App.Desc.eyesType(entity)}

## `src/js/sexActsJS.js` （2 条，3711 字符）

- `:437` [注释, 103 词, 1120 字符] t even needed /** @type {FC.SlaveActs} */ let sex; /** @type {FC.SlaveActs} */ let sex2 = "penetrative"; fuckTarget = random(1, 100); if (subSlave.nipples === "fuckable" && canPenetrate(domSlave) && fuckTarget > 80) { se
- `:555` [注释, 296 词, 2591 字符] s personal counter and the global counter for a particular action. * @param {FC.HumanState} slave * @param {FC.SlaveActs} act oral, anal, etc * @param {number} count */ globalThis.actX = function(slave, act, count = 1) {

## `src/js/slaveHistoryGraph.js` （1 条，302 字符）

- `:3` [注释, 34 词, 302 字符] s attribute over time * any changes here should be reflected in historyChange.js * @param {FC.SlaveState} slave */ globalThis.slaveHistoryGraph = function(slave) { const frag = new DocumentFragment(); const history = sla

## `src/js/slaveListing.js` （1 条，58 字符）

- `:995` [代码, 6 词, 58 字符] ${ph.desc.jobs[jn].position}${V.useSlaveSummaryTabs > 0 ? 

## `src/js/slaveSummaryHelpers.js` （1 条，472 字符）

- `:196` [注释, 40 词, 472 字符] t really care, 1: fashionable * @type {-1|0|1} */ bigButts: 0, }; /** * * @param {ParentNode} container * @param {FC.SlaveState} slave * @param {string} text * @returns {HTMLSpanElement} */ function referenceSlaveWithPre

## `src/js/slaveSummaryWidgets.js` （2 条，163 字符）

- `:873` [代码, 8 词, 87 字符] Rules: ${V.defaultRules.filter(x => ruleApplied(slave, x)).map(x => x.name).join(", ")}
- `:1036` [代码, 5 词, 76 字符] ${capFirstChar(SlaveTitle(slave))}${abbrSettings.physicals === 2 ? '.' : ''}

## `src/js/states/000-SlaveDemographics.js` （1 条，223 字符）

- `:2` [注释, 28 词, 223 字符] s demographics (sex, nationality, and "race"), * and a function (generateSlaveDemographics) to generate an instance of this class randomly. Height.randomAdult uses sex, * nationality, and race are used to generate a slav

## `src/js/states/001-GenePoolRecord.js` （3 条，8068 字符）

- `:287` [注释, 329 词, 3194 字符] s name? * @type {FC.Zeroable<string>} * 0: no; string: yes */ this.clone = 0; /** ID they were cloned from */ this.cloneID = 0; /** @type {number} week they were born in (int between 0-51) */ this.birthWeek = jsRandom(0,
- `:985` [注释, 111 词, 1189 字符] s best friend! */ this.prostateImplant = 0; /** * @type {number} ball size * * 0: none * * 1: vestigial * * 2: small * * 3: average * * 4: large * * 5: massive * * 6: huge * * 7: giant * * 8: enormous * * 9: monstrous * 
- `:1105` [注释, 433 词, 3685 字符] ll make it to the point that neoteny really kicks in */ progeria: 0, /** has a flawless face. pFace + uFace - Depends on carrier status, may swing between average and above/below depending on it * Any code that sets this

## `src/js/states/002-HumanState.js` （5 条，10698 字符）

- `:5` [注释, 7 词, 53 字符] t return GenePoolRecords from the gene pool; * Doesn
- `:249` [注释, 14 词, 109 字符] s posture prompts with a custom string for user-specified poses */ this.pose = ""; /** replaces the slave
- `:253` [注释, 983 词, 8573 字符] s expression negative prompt with a custom string for user-specified expressions */ this.expressionNegative = ""; /** automatically adds to the dynamic positive prompt string */ this.positiveRA = ""; /** automatically ad
- `:615` [注释, 140 词, 1034 字符] s body then it likely belongs in `GenePoolRecord` instead super(seed); /** Their prestige */ this.prestige = 0; /** reason for their prestige * @type {FC.Zeroable<string>} */ this.prestigeDesc = 0; /** @type {string} The
- `:1434` [注释, 116 词, 929 字符] t exist on PlayerState will be lost. * This is costly because we do a deep clone op. * A new object is returned. The original is left untouched. * @param {FC.HumanState} slaveOrPC * @returns {FC.PlayerState} */ static Co

## `src/js/states/003-PlayerState.js` （13 条，3558 字符）

- `:13` [注释, 6 词, 57 字符] s friends with benefits */ this.FWBs = []; /** player
- `:17` [注释, 24 词, 253 字符] s friends */ this.friends = []; /** slaves player likes */ this.likes = []; /** slaves player dislikes */ this.dislikes = []; /** slaves player hates */ this.hates = []; /** slaves player loathes */ this.loathes = []; /*
- `:46` [注释, 11 词, 75 字符] ve carried for the SE */ this.birthElite = 0; /** how many children you
- `:50` [注释, 9 词, 71 字符] ve had */ this.birthDegenerate = 0; /** how many whoring babies you
- `:54` [注释, 12 词, 88 字符] ve carried for other arc owners */ this.birthArcOwner = 0; /** how many children you
- `:58` [注释, 11 词, 76 字符] ve had with the Sisters */ this.birthFutaSis = 0; /** how many times you
- `:62` [注释, 8 词, 63 字符] ve produced */ this.birthLab = 0; /** hoy many children you
- `:70` [注释, 57 词, 480 字符] ve been raped of forced to sex */ this.raped = 0; /** content for pInsemination */ this.moves = 0; this.quick = 0; this.crazy = 0; this.virgin = 0; this.futa = 0; this.preggo = 0; } }; /** * Defines how skilled they are 
- `:96` [注释, 6 词, 59 字符] s skill in engineering. */ this.engineering = 0; /** PC
- `:104` [注释, 8 词, 65 字符] s expected skill in arena fights */ this.fighting = 0; /** PC
- `:130` [注释, 58 词, 554 字符] s gender * * 0: female; 1: male */ this.title = 1; /** * How strong are the rumors about you doing things unbecoming of a respectable arcology owner * * 0: no rumors * * 1 - 10: occasional whispers * * 11 - 25: minor rum
- `:238` [注释, 6 词, 62 字符] s current name */ this.slaveName = "Anonymous"; /** Player
- `:246` [注释, 152 词, 1655 字符] s ID * @type {-1} */ this.ID = SID.PC; this.actualAge = 35; this.visualAge = 35; this.physicalAge = 35; this.ovaryAge = 35; this.readyOva = 0; this.health.condition = 60; this.muscles = 30; this.height = 185; this.natura

## `src/js/states/003-SlaveState.js` （5 条，4817 字符）

- `:5` [注释, 7 词, 53 字符] t return GenePoolRecords from the gene pool; * Doesn
- `:109` [注释, 120 词, 1225 字符] ve knocked them up. */ this.timesBred = 0; /** How many of your children has they borne. */ this.PCChildrenBeared = 0; /** In how many random events has been actor */ this.events = 0; } }; /** * Defines how skilled they 
- `:298` [注释, 60 词, 566 字符] s rivalry * * 0: none * * 1: dislikes rivalryTarget * * 2: rival of rivalryTarget * * 3: bitterly hates rivalryTarget * @type {FC.RivalryType} */ this.rivalry = 0; /** target of rival (ID) */ this.rivalryTarget = 0; /** 
- `:334` [注释, 136 词, 1481 字符] s trust. * * -96-: abjectly terrified * * -95 - -51: terrified * * -50 - -21: frightened * * -20 - 20: fearful * * 21 - 50: careful * * 51 - 95: trusting * * 96+: profoundly trusting */ this.trust = 0; /** used to calcul
- `:398` [注释, 188 词, 1492 字符]  of the sex a slave had with customers. High quality means they fetch a higher price for their services */ this.sexQuality = 0; /** Does this slave refer to you rudely? * @type {FC.Bool} * 0: not being rude; 1: insists o

## `src/js/statsChecker/statsChecker.js` （2 条，2346 字符）

- `:823` [注释, 22 词, 167 字符] t see perfectly and not corrected return false; } return true; }; /** * @param {FC.HumanState} actor * @returns {boolean | null} returns null if the actor doesn
- `:842` [注释, 242 词, 2179 字符] t exist, otherwise returns a boolean */ globalThis.canHear = function(actor) { if (!actor) { return null; } if (actor.earwear === "deafening ear plugs") { return false; } else if (actor.earShape === "none" && !workingTop

## `src/js/utilsAssessSlave.js` （1 条，377 字符）

- `:95` [注释, 44 词, 377 字符] s outfit is, after taking into consideration a topless outfit is more revealing for boobless slaves or female ones. * @param {FC.HumanState} slave * @returns {0|1|2|3|4} */ globalThis.getExposure = function(slave) { cons

## `src/js/utilsMisc.js` （2 条，2437 字符）

- `:424` [注释, 201 词, 2072 字符] s net worth. * * @returns {number} */ App.Utils.totalNetWorth = function() { const arcology = V.arcologies[0]; const assistant = V.assistant.power; const menialPrice = menialSlaveCost(); let total = 0; total += V.cash; f
- `:783` [注释, 32 词, 365 字符] s default value */ App.Utils.resetTransitionObject = () => { V.temp = {}; }; /** * How much work is done on a prosthetic every week, maximum. */ globalThis.prostheticsWorkSpeed = function() { if (V.prostheticsUpgrade >= 

## `src/js/utilsPC.js` （9 条，1631 字符）

- `:11` [注释, 24 词, 205 字符] s title * @returns {string} */ globalThis.properTitle = function() { const PC = V.PC; if (PC.customTitle) { return PC.customTitle; } else if (PC.title !== 0) { return "Sir"; } else { return "Ma
- `:1018` [注释, 18 词, 112 字符]  PC careers, and then function checks data to see if PC has that classic career or a 4.0 equivalent. * @param {
- `:1031` [注释, 8 词, 68 字符]  a particular career is in * @param {string} [career] * @returns {
- `:1033` [注释, 7 词, 78 字符] } */ globalThis.PCCareerTier = function(career = V.PC.career) { /** @type {(
- `:1065` [注释, 29 词, 241 字符] ] (vaginal | anal | both | either | vaginal first) * @param {boolean} [escape = false] (true | false) is there a way to escape the penetration or it is unavoidable * @returns {string} */ globalThis.PCPenetrationWarning =
- `:1115` [注释, 54 词, 321 字符]  if the player can be receptive to penetration, even if the sexualOpenness policy is not adopted. This function should only be used to offer options to the player, it does not imply true willingness. * @param {any} [pene
- `:1116` [注释, 13 词, 153 字符] . * @returns {boolean} */ globalThis.isPlayerReceptive = function(penetrator = null) { if (penetrator && penetrator.toyHole && penetrator.toyHole === 
- `:1171` [注释, 7 词, 81 字符] } rumorType * @returns {number} */ globalThis.getRumors = function(rumorType = 
- `:1348` [注释, 44 词, 372 字符] } */ globalThis.getPCPreferredHole = function() { if (V.PC.vagina > -1 && V.PC.preferredHole !== 0) { if (V.PC.preferredHole === -1) { const choices = []; // low chance of virgin hole (1 in 11) being chosen if a non virg

## `src/js/utilsSC.js` （1 条，500 字符）

- `:97` [注释, 61 词, 500 字符] ed new content * * The function is an analogue to the SugarCube <<replace>> macro (and is a simplified version of it) * @param {string} selector * @param {string} newContent */ App.UI.replace = function(selector, newCont

## `src/js/utilsSlave.js` （15 条，12384 字符）

- `:1` [注释, 128 词, 948 字符] Ivoire, Türkiye /** * Height.mean(nationality, race, genes, age) - returns the mean height for the given combination and age in years (>=2) * Height.mean(nationality, race, genes) - returns the mean adult height for the 
- `:21` [注释, 48 词, 348 字符] s explanation: * * Skew, spread, limitMult: These are statistics things. BTW, a gaussian distribution is a normal distribution. Just a naming thing. * * Skew: The shape parameter of a skew-normal distribution. See http:/
- `:2477` [注释, 19 词, 181 字符] ): vagina/dick, ovaries/balls, tits * @param {FC.HumanState} human * @returns {string} */ globalThis.phenotypeSex = function(human) { const encode = (haveFemale, haveMale) => 
- `:3288` [注释, 272 词, 2521 字符] t retire, they expire if (slave.indenture >= 0) { return false; } // retirement by age if (V.policies.retirement.physicalAgePolicy === 0 && slave.actualAge >= V.retirementAge) { return true; } else if (V.policies.retirem
- `:3360` [注释, 58 词, 649 字符] t in play. */ slave.ovaryAge += jsSeededEither(slave.natural.artSeed + slave.ovaryAge, [0.5, 0.6, 0.7, 0.7, 0.8, 0.9, 1.0]); } else { slave.visualAge++; slave.ovaryAge += jsSeededEither(slave.natural.artSeed + slave.ovar
- `:3383` [注释, 24 词, 148 字符] re integral to the character in question. * * The function turns 18-year-olds into the minimum legal age, and makes the oldest slaves 18, so there
- `:3464` [注释, 19 词, 145 字符]  is not assignable to type ... slave.hips = Math.max(slave.hips - 2, -2); } else if (slave.physicalAge <= 13) { // @ts-expect-error Type 
- `:3467` [注释, 20 词, 179 字符]  is not assignable to type ... slave.hips = Math.max(slave.hips - 1, -2); } } function adjustXYLowerTorso() { if (slave.physicalAge <= 11) { // @ts-expect-error Type 
- `:3474` [注释, 31 词, 288 字符]  is not assignable to type ... slave.hips = Math.min(slave.hips - 1, -2); } if (slave.physicalAge <= 13) { slave.waist = Math.clamp(Math.round(slave.waist / 2) + 5, -15, 25); } } function adjustXXUpperTorso() { if (slave
- `:3484` [注释, 20 词, 189 字符]  is not assignable to type ... slave.shoulders = Math.min(slave.shoulders - 1, -2); } } function adjustXYUpperTorso() { if (slave.physicalAge <= 11) { // @ts-expect-error Type 
- `:3491` [注释, 19 词, 155 字符]  is not assignable to type ... slave.shoulders = Math.max(slave.shoulders - 2, -2); } else if (slave.physicalAge <= 13) { // @ts-expect-error Type 
- `:3494` [注释, 468 词, 4682 字符]  is not assignable to type ... slave.shoulders = Math.max(slave.shoulders - 1, -2); } } function adjustVagina() { slave.vagina = Math.min(slave.vagina, 1); if (slave.physicalAge <= 11) { if (slave.clit > 0 && random(1, 3
- `:3655` [注释, 92 词, 1107 字符] s boobs to their natural boobs size. We do, however, account for boobs modified by weight and induced growth/shrinkage. */ const unnaturalBoobDifference = slave.boobs - slave.natural.boobs; if (slave.physicalAge <= 10) {
- `:4801` [注释, 68 词, 707 字符] s strictest cultural clothing requirements (either base or Holy Nudism) * @param {FC.Clothes} outfit * @returns {boolean} */ globalThis.ChattelReligionistClothingPass = function(outfit) { const clothes = App.Data.clothes
- `:4818` [注释, 17 词, 137 字符] t match (i.e. "anal" reinforces "buttslut") * @param {FC.SlaveState} slave * @param {FC.Fetish} [fetish] if unspecified, uses the slave

## `src/js/utilsUnits.js` （9 条，2058 字符）

- `:2` [注释, 17 词, 125 字符] s settings. * @param {number} x * @param {boolean} [printText=false] Whether to return the text form regardless of the user
- `:229` [注释, 22 词, 155 字符] s settings. * @param {number} s The number to format. * @returns {string} Returns the number either with or without comma dividers, depending on the user
- `:337` [注释, 15 词, 153 字符] s locale settings. */ globalThis.asDateString = function(weeks = null, bonusDay = 0) { return asDate(weeks, bonusDay).toLocaleString(undefined, {year: 
- `:460` [注释, 20 词, 200 字符] . */ globalThis.cmToFootInchString = function(cm) { if (Math.round(cm / 2.54) < 12) { return cmToInchString(cm); } return `${Math.trunc(Math.round(cm / 2.54) / 12)}'${Math.round(cm / 2.54) % 12}
- `:479` [注释, 36 词, 287 字符]  value to a number in cm. * @param {number} dick The value to convert. * @returns {number} Returns the value in cm. */ globalThis.dickToCM = function(dick) { if (dick < 9) { return dick * 5; } else if (dick === 9) { retu
- `:502` [注释, 33 词, 279 字符]  value to a number in cm. * @param {number} balls The value to convert. * @returns {number} Returns the value in cm. */ globalThis.ballsToCM = function(balls) { if (balls < 2) { return 0; } return (balls < 10 ? (balls - 
- `:514` [注释, 36 词, 286 字符]  value to a string in either cm or inches, depending on the user's settings. * @param {number} dick The value to convert. * @returns {string} Returns either "_cm (_ inches)", "_ inches", or "_cm". */ globalThis.dickToEit
- `:529` [注释, 36 词, 289 字符]  value to a string in either cm or inches, depending on the user's settings. * @param {number} balls The value to convert. * @returns {string} Returns either "_cm (_ inches)", "_ inches", or "_cm". */ globalThis.ballsToE
- `:544` [注释, 34 词, 284 字符]  value to a string in either cm or inches, depending on the user's settings. * @param {number} height The value to convert. * @returns {string} Returns either "_cm (_'_")", "_'_"", or "_cm". */ globalThis.heightToEitherU

## `src/js/wombJS.js` （3 条，643 字符）

- `:48` [注释, 8 词, 62 字符] t be made separate changes. } if (typeof actor.eggType !== 
- `:139` [注释, 33 词, 311 字符]  cheat menu accordion is collapsed */ cheatAccordionCollapsed: true, }; /** All identical multiples share the same twinID */ this.twinID = ""; this.motherID = mother.ID; const childNumber = ordinalSuffix(mother.counter.b
- `:635` [注释, 31 词, 270 字符]  if (twinsAlreadyExist) { let count = actor.womb.countWith((fetus) => (fetus.twinID === s.twinID)); // check if original twin has lettering if (s.genetics.name.match(/ \(twin [A-Z]\)$/) === null) { // if they don't then 

## `src/js/wombT+T.js` （2 条，678 字符）

- `:280` [注释, 12 词, 76 字符] s history functionality) // and so it gets the new contents that we don
- `:329` [注释, 59 词, 602 字符] ] * @property {App.Entity.Fetus} [fetus] the fetus to process, if undefined then we will process all eligible fetuses * @property {Function} [callback] calls Engine.play(passage()) if not defined * @property {any[]} [cal

## `src/markets/specificMarkets/customSlaveMarket.js` （2 条，782 字符）

- `:62` [注释, 39 词, 234 字符] t follow good coding practices, this list has to match the equivalent // if/else branches in seCustomSlaveDelivery.js. If you change it here, you have to change it there, too. These numbers // are the high ends of each b
- `:92` [注释, 73 词, 548 字符] t find "age" in the pre-defined list. if (ages[ages.length - 1] < (V.retirementAge - 1)) { const high = 0; options.push({key: high.toString(), name: `${ages[ages.length - 1] + 1}+`}); } el.append(App.UI.DOM.makeSelect(op

## `src/neighbor/arcologyDiplomacy.js` （1 条，967 字符）

- `:1` [注释, 99 词, 967 字符] s opinion of another * @param {FC.ArcologyState} activeArcology index * @param {FC.ArcologyState} targetArcology index * @returns {number} opinion */ App.Neighbor.opinion = function(activeArcology, targetArcology) { cons

## `src/neighbor/neighborDisplay.js` （1 条，72 字符）

- `:159` [代码, 6 词, 72 字符] ${100 - (arcology.ownership + arcology.minority + arcology.PCminority)}%

## `src/npc/agent/agentCompany.js` （1 条，471 字符）

- `:1` [注释, 53 词, 471 字符] s lover to the arcology run by your agent * @param {FC.SlaveState} lover * @returns {DocumentFragment} */ App.UI.SlaveInteract.agentCompany = function(lover) { const frag = document.createDocumentFragment(); const agent 

## `src/npc/children/childSummary.js` （14 条，862 字符）

- `:471` [代码, 5 词, 49 字符] <strong><span class="red">W---${V.summaryStats ? 
- `:476` [代码, 5 词, 48 字符] <strong><span class="red">W--${V.summaryStats ? 
- `:488` [代码, 5 词, 48 字符] <strong><span class="red">W++${V.summaryStats ? 
- `:494` [代码, 5 词, 49 字符] <strong><span class="red">W+++${V.summaryStats ? 
- `:500` [代码, 5 词, 50 字符] <strong><span class="red">W++++${V.summaryStats ? 
- `:506` [代码, 5 词, 51 字符] <strong><span class="red">W+++++${V.summaryStats ? 
- `:512` [代码, 5 词, 52 字符] <strong><span class="red">W++++++${V.summaryStats ? 
- `:679` [代码, 5 词, 50 字符] <strong><span class="yellow">H ${V.summaryStats ? 
- `:681` [代码, 5 词, 49 字符] <strong><span class="green">H ${V.summaryStats ? 
- `:1053` [代码, 10 词, 83 字符] ${child.race.charAt(0).toUpperCase() + child.race.charAt(1) + child.race.charAt(2)}
- `:1100` [代码, 7 词, 61 字符] ${child.race.charAt(0).toUpperCase() + child.race.slice(1)}. 
- `:1776` [代码, 9 词, 90 字符] ${child.nationality.charAt(0) + child.nationality.charAt(1) + child.nationality.charAt(2)}
- `:1877` [代码, 10 词, 83 字符] ${child.skin.charAt(0).toUpperCase() + child.skin.charAt(1) + child.skin.charAt(2)}
- `:2336` [注释, 19 词, 99 字符] ll appear the same. But once her birthday fires, if we ran with the above code it would // say: 

## `src/npc/children/longChildDescription.js` （22 条，1394 字符）

- `:396` [代码, 5 词, 56 字符] }${either("relaxed", "loose", "accommodating")} ${ass}, 
- `:551` [代码, 8 词, 71 字符] ${either("fashionable", "sleek and attractive", "small and enticing")} 
- `:553` [代码, 8 词, 65 字符] ${either("small, sleek", "small but rounded", "rounded, small")} 
- `:866` [代码, 8 词, 66 字符] "${40 - Math.ceil(child.preg)} ${40 - Math.ceil(child.preg) > 1 ? 
- `:4405` [代码, 8 词, 65 字符] ${child.skin === "sun tanned" || child.skin === "spray tanned" ? 
- `:4425` [代码, 8 词, 65 字符] ${child.skin === "sun tanned" || child.skin === "spray tanned" ? 
- `:4445` [代码, 8 词, 65 字符] ${child.skin === "sun tanned" || child.skin === "spray tanned" ? 
- `:6139` [代码, 8 词, 59 字符]  (<span class="custom-label">${child.custom.label}</span>) 
- `:7509` [代码, 5 词, 49 字符] ${either("perfectly curvy", "perfectly plush")}. 
- `:7511` [代码, 11 词, 100 字符] <span class="red">${either("dangerously fat", "dangerously overweight", "extremely obese")}.</span> 
- `:7515` [代码, 5 词, 57 字符] ${either("spectacularly curvy", "spectacularly plush")}. 
- `:7517` [代码, 9 词, 77 字符] <span class="red">${either("extremely fat", "extremely overweight")}.</span> 
- `:7521` [代码, 5 词, 49 字符] ${either("amazingly curvy", "amazingly plush")}. 
- `:7523` [代码, 10 词, 76 字符] <span class="red">${either("very overweight", "obese", "very fat")}.</span> 
- `:7529` [代码, 5 词, 49 字符] ${either("extremely curvy", "extremely plush")}. 
- `:7539` [代码, 9 词, 71 字符] <span class="red">${either("carrying extra weight", "chubby")}.</span> 
- `:7542` [代码, 5 词, 47 字符] ${either("nicely plush", "pleasingly curvy")}. 
- `:7544` [代码, 6 词, 55 字符] ${either("a healthy weight", "an attractive weight")}. 
- `:7546` [代码, 5 词, 52 字符] ${either("appealingly skinny", "pleasingly thin")}. 
- `:7553` [代码, 10 词, 78 字符] <span class="red">${either("rail thin", "too skinny", "underweight")}.</span> 
- `:7556` [代码, 8 词, 71 字符] <span class="red">${either("dangerously skinny", "emaciated")}.</span> 
- `:7767` [代码, 6 词, 51 字符] }extremely fat leg${s} with ${hasBothLegs(child) ? 

## `src/npc/databases/slavesDatabase_XX.js` （4 条，821 字符）

- `:305` [注释, 5 词, 47 字符] , tweaked obedience downwards, corrected tattoo
- `:1644` [注释, 8 词, 51 字符] $He has hairy, unshaven armpits, bush and asscrack.
- `:2214` [注释, 52 词, 555 字符] t find this slave in the thread or the submission page on the blog -BoneyM*/ ID: 900055, slaveName: "Mandy", birthName: "Mandy", actualAge: 21, physicalAge: 21, visualAge: 21, ovaryAge: 21, health: {condition: 20}, devot
- `:3031` [注释, 24 词, 168 字符] s sibling*/ /* also hates penetration */ /* Moved custom desc to origin. Added career to match origin. Added explicit birth surname to make sure hers matches Martin

## `src/npc/databases/slavesDatabase_XX_Extreme.js` （1 条，982 字符）

- `:12` [注释, 107 词, 982 字符] d been born a slave to an owner who planned from her birth to amputate all her limbs, which is possible but unlikely. -DerangedLoner */ ID: 908001, slaveName: "Mouse", actualAge: 21, physicalAge: 21, visualAge: 21, ovary

## `src/npc/databases/slavesDatabase_XX_HyperPreg.js` （1 条，98 字符）

- `:85` [注释, 11 词, 98 字符] s cheap enough to show up in arcology acquisition. -DerangedLonger */ ID: 904002, slaveName: "

## `src/npc/descriptions/boobs/boobs.js` （5 条，430 字符）

- `:768` [代码, 8 词, 106 字符] }`; } break; case "a dirndl": if (slave.boobs > 12000) { r += `${slave.slaveName}
- `:794` [代码, 7 词, 84 字符] }`; } break; case "a nice nurse outfit": r += `${slave.slaveName}
- `:1263` [代码, 7 词, 83 字符] ; } break; case "a one-piece swimsuit": r += `${slave.slaveName}
- `:1314` [代码, 7 词, 81 字符] ; } break; case "a hijab and blouse": r += `${slave.slaveName}
- `:1338` [代码, 6 词, 76 字符] ; } break; case "a Santa dress": r += `${slave.slaveName}

## `src/npc/descriptions/butt/butt.js` （1 条，57 字符）

- `:1360` [代码, 7 词, 57 字符] ${He} has a short, bushy ${slave.tailEffect === "none" ? 

## `src/npc/descriptions/crotch/vagina.js` （1 条，158 字符）

- `:630` [代码, 17 词, 158 字符] </span> ${(slave.skill.vaginal > 10 && slave.skill.penetrative > 10) || (slave.skill.vaginal <= 10 && slave.skill.penetrative <= 10) ? "and" : "but"} ${he} is

## `src/npc/descriptions/describeScars.js` （1 条，363 字符）

- `:7` [注释, 41 词, 363 字符] s scar. */ App.Desc.scar = function(slave, surface) { if (V.showBodyMods !== 1) { return ""; } const r = []; const bellyAccessory = slave.bellyAccessory; const { him, his, He, His } = getPronouns(slave); const scars = Ap

## `src/npc/descriptions/descriptionWidgets.js` （1 条，566 字符）

- `:827` [注释, 72 词, 566 字符] s mods. * @param {string|undefined} surface */ App.Desc.mods = function(slave, surface) { if (V.showBodyMods !== 1) { return undefined; } if (slave.fuckdoll !== 0 && !["anus", "lips", "vagina"].includes(surface)) { /* Fu

## `src/npc/descriptions/genericDescriptions.js` （2 条，182 字符）

- `:96` [代码, 6 词, 56 字符] ${jsEither(["micropenis", "tiny prick", "tiny weenie"])}
- `:268` [代码, 16 词, 126 字符] ${milk}${surgery}${shape}${withCup ? App.Desc.boobBits.cup(slave.boobs) + " " : ""}${App.Desc.boobBits.adjective(slave.boobs)}

## `src/npc/descriptions/style/collar.js` （3 条，198 字符）

- `:69` [代码, 8 词, 66 字符] "${37 - Math.ceil(slave.preg)} ${37 - Math.ceil(slave.preg) > 1 ? 
- `:75` [代码, 8 词, 66 字符] "${37 - Math.ceil(slave.preg)} ${37 - Math.ceil(slave.preg) > 1 ? 
- `:82` [代码, 8 词, 66 字符] "${40 - Math.ceil(slave.preg)} ${40 - Math.ceil(slave.preg) > 1 ? 

## `src/npc/generate/generateGenetics.js` （9 条，16959 字符）

- `:402` [注释, 36 词, 449 字符] s skintones const momSkinIndex = mother ? (skinToMelanin[mother.origSkin] || 13) : 8; if (father !== 0) { fatherSkin = father.origSkin; } else if (fatherRace !== 0) { fatherSkin = randomRaceSkin(fatherRace); } dadSkinInd
- `:454` [注释, 1213 词, 12366 字符] t have eyes, see if maybe he has an old eye color if (father !== 0) { if (jsDef(father.eye)) { fatherEye = father.eye.origColor; } else if (jsDef(father.eyeColor)) { fatherEye = father.eyeColor; } } if (father !== 0) { i
- `:1152` [注释, 18 词, 111 字符] s womb array * @param {boolean} [incubator=false] True if the child is destined for the incubator; false if it
- `:1428` [注释, 30 词, 281 字符] s universal rules /** @param {FC.Zeroable<string>} name */ function nameOrNull(name) { // handles names that are 0 or "" return name || null; } /** @param {string} surname */ function splitSurname(surname) { if (V.surnam
- `:1499` [注释, 10 词, 71 字符] t contain a patrilineal (primary) part, return both parts of the father
- `:1502` [注释, 281 词, 3197 字符] s surname return momPart; } else if (V.surnameArcology && !nameOrNull(child.slaveSurname)) { // neither surname contained a patrilineal (primary) part, but the player will grant an arcology surname return {pat: V.surname
- `:1610` [注释, 36 词, 343 字符] s genetic information */ function setSlaveName(child, genes) { const relString = child.genes === "XX" ? "daughter" : "son"; if (!(V.pregnancyMonitoringUpgrade) || genes.name.indexOf("ovum") === 0) { if (genes.clone) { if
- `:1630` [代码, 6 词, 69 字符] s ${relString}`; } else { child.slaveName = `${genes.motherName}
- `:1640` [注释, 12 词, 72 字符] s skin depending on if it has albinism * @param {string} race The child

## `src/npc/generate/generateNewSlaveJS.js` （1 条，6851 字符）

- `:333` [注释, 552 词, 6851 字符] s not strictly realistic to rule out these possibilities, // but leaving the quirks as-is would defeat the purpose of specifying height in the function parameters, while re- // generating these quirks based on the suppli

## `src/npc/generate/generateRelatedSlave.js` （6 条，9068 字符）

- `:11` [注释, 148 词, 1057 字符] t possible (e.g., generating the parent of an 18-year-old), but pedo mode may still produce extreme results (e.g., siblings aged 44 and 16). * @param {number} minAgeDifference - (integer) minimum age difference between e
- `:150` [注释, 153 词, 1525 字符] s age at 16-18, and and therefore can produce very large age gaps between older existing slaves and younger siblings. */ function makeYoungerSibling(slave, minAgeDifference=2, maxAgeDifference=6, usePedoMode) { // reduce
- `:322` [注释, 229 词, 2191 字符] t start out identical * @param {FC.SlaveState} slave */ function fuzzPhysicalTraits(slave) { // fuzz boobs/butt if (slave.boobs > 200) { const fuzz = either(-100, 0, 100); slave.boobs += fuzz; slave.natural.boobs += fuzz
- `:417` [注释, 179 词, 1621 字符] t be identical even on twins. Must be after age is recomputed. * @param {FC.SlaveState} slave - the new relative */ function resetStatus(slave) { // reset pregnancy WombFlush(slave); if (V.arcologies[0].FSRepopulationFoc
- `:477` [注释, 31 词, 212 字符] ve managed to *increase* breast size, just put it back */ if (origBoobs < slave.boobs) { slave.boobs = origBoobs; } /* breast shape - preserve if it would have been valid, otherwise reset to normal (don
- `:580` [注释, 251 词, 2462 字符] s sex from XY to XX. * @param {FC.SlaveState} slave - the slave to adjust */ function changeSexToXX(slave) { slave.genes = "XX"; slave.pronoun = App.Data.Pronouns.Kind.female; // activate/deactivate sex-linked genetic qu

## `src/npc/generate/heroCreator.js` （3 条，1247 字符）

- `:64` [注释, 45 词, 302 字符] s of related hero slaves, for use in randomly selecting slaves during arcology * acquisition. To make sure both family members will be included in the output of "buildHeroArray", use the appropriate checks * (see below, 
- `:139` [注释, 65 词, 569 字符] t a problem for "birthSurname", since its default of 0 evaluates as "False" and // therefore passes the first Boolean test in the block above. if ((!template.birthName && template.birthName !== "") || template.birthName 
- `:294` [注释, 66 词, 376 字符] re going to "lolify" slaves to fit them within the pedo age range (though not to younger than 12, since making them too young creates too much weirdness with origins, careers, and such). We do this close to the end of th

## `src/npc/generate/newSlaveIntro.js` （2 条，112 字符）

- `:2155` [代码, 10 词, 56 字符] >${he} does now,</span> and ${he}'s got the <span class=
- `:2175` [代码, 10 词, 56 字符] >${he} does now,</span> and ${he}'s got the <span class=

## `src/npc/infants/infantSummary.js` （8 条，592 字符）

- `:110` [代码, 7 词, 61 字符] ${child.race.charAt(0).toUpperCase() + child.race.slice(1)}. 
- `:231` [注释, 5 词, 50 字符] <strong><span class="yellow">H ${V.summaryStats ? 
- `:233` [注释, 5 词, 49 字符] <strong><span class="green">H ${V.summaryStats ? 
- `:301` [代码, 10 词, 83 字符] ${child.race.charAt(0).toUpperCase() + child.race.charAt(1) + child.race.charAt(2)}
- `:977` [代码, 9 词, 90 字符] ${child.nationality.charAt(0) + child.nationality.charAt(1) + child.nationality.charAt(2)}
- `:1089` [代码, 10 词, 83 字符] ${child.skin.charAt(0).toUpperCase() + child.skin.charAt(1) + child.skin.charAt(2)}
- `:1694` [代码, 9 词, 88 字符] ${V.missingTable[child.mother].fullName}'s <span class="lightgreen">${daughter}.</span> 
- `:1717` [代码, 9 词, 88 字符] ${V.missingTable[child.father].fullName}'s <span class="lightgreen">${daughter}.</span> 

## `src/npc/infants/longInfantDescription.js` （1 条，59 字符）

- `:59` [代码, 8 词, 59 字符]  (<span class="custom-label">${child.custom.label}</span>) 

## `src/npc/interaction/fAnimal.js` （1 条，50 字符）

- `:144` [代码, 5 词, 50 字符] s ${anAnimal}${slave.fetish === Fetish.CUMSLUT ? `

## `src/npc/interaction/fBeg.js` （3 条，190 字符）

- `:160` [代码, 9 词, 81 字符] "I'm nobody's property. I'm a free ${woman}!" ${he} shoots back. ${Spoken(slave, 
- `:176` [代码, 8 词, 48 字符] ${He} rolls ${his} eyes at you. ${Spoken(slave, 
- `:519` [代码, 10 词, 61 字符] ${He} turns ${his} nose up in utter disgust. ${Spoken(slave, 

## `src/npc/interaction/fDance.js` （11 条，715 字符）

- `:57` [代码, 8 词, 65 字符] } onto the platform. Circling to ${his} ${(hasBothLegs(slave)) ? 
- `:1221` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1238` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1255` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1272` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1289` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1320` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1337` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1354` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1371` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.
- `:1389` [代码, 8 词, 65 字符] ${His} ${either("androgynous", "flat")} breasts are barely there.

## `src/npc/interaction/fFeelings.js` （4 条，375 字符）

- `:2005` [代码, 13 词, 118 字符] s awesome.`)}`); } else if (beauty > 0) { text.push(`${Spoken(slave, `I really like ${his2} P-Limbs. They
- `:2285` [代码, 11 词, 92 字符] t so big.`)}`); } else if (slave.butt > 3) { text.push(`${Spoken(slave, `I know I
- `:2380` [代码, 8 词, 85 字符] `)}`); } else { if (V.PC.dick) { text.push(`${Spoken(slave, `
- `:2393` [代码, 8 词, 80 字符] `)}`); } } else if (slave.energy > 95) { text.push(`${Spoken(slave, `

## `src/npc/interaction/fLips.js` （3 条，135 字符）

- `:255` [代码, 5 词, 45 字符] }. When you cum ${canPenetrateThroat(V.PC) ? 
- `:270` [代码, 5 词, 45 字符] }. When you cum ${canPenetrateThroat(V.PC) ? 
- `:285` [代码, 5 词, 45 字符] }. When you cum ${canPenetrateThroat(V.PC) ? 

## `src/npc/interaction/fSlaveSelfImpreg.js` （1 条，88 字符）

- `:478` [注释, 10 词, 88 字符] s equal-or-more advanced than fundamentalism. const delta = (FutureSocieties.isActive(

## `src/npc/interaction/killSlave.js` （2 条，141 字符）

- `:203` [代码, 6 词, 58 字符] ${!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN ? 
- `:278` [代码, 8 词, 83 字符] } ${slave.slaveName} ${!slave.fuckdoll && slave.fetish !== Fetish.MINDBROKEN ? 

## `src/npc/interaction/slaveOnSlaveFeeding/fSlaveFeed.js` （1 条，51 字符）

- `:1264` [代码, 8 词, 51 字符] gets in position to suck ${his} ${relative}'s dick.

## `src/npc/slaveBot/generateSlaveBot.js` （1 条，84 字符）

- `:266` [注释, 13 词, 84 字符] t see the tEXt chunk if its after any IDAT chunks chunks.splice(-1, 0, { type: 

## `src/npc/startingGirls/startingGirls.js` （1 条，5304 字符）

- `:89` [注释, 539 词, 5304 字符] ll want something cruder that // actually references App.Data.StartingGirlsNonNumericPresets.genes to stay in sync, // as in coarsifySlaveValues(). if (slave.genes.includes("Y")) { slave.genes = App.Data.StartingGirlsNon

## `src/npc/startingGirls/startingGirlsPassage.js` （1 条，48 字符）

- `:384` [代码, 7 词, 48 字符] <starting girl with id ${V.temp.activeSlave.ID}>

## `src/npc/surgery/bodySwap/slaveSlaveSwap.js` （1 条，80 字符）

- `:72` [注释, 15 词, 80 字符] s reference to point to me // note that the original owner may also be me; we

## `src/npc/surgery/organFarm.js` （2 条，251 字符）

- `:334` [代码, 14 词, 118 字符] ${slave.slaveName}'s ${App.Medicine.OrganFarm.Organs.get(o.type).name}, ${weeks} ${weeks > 1 ? "weeks" : "week"} left.
- `:346` [代码, 13 词, 133 字符] ${tank.slaveName}'s ${App.Medicine.OrganFarm.Organs.get(o.type).name}, ${ weeksToCompletion(o.weeksToCompletion)} week(s) left.

## `src/personalAssistant/assistantOptions.js` （1 条，40 字符）

- `:241` [代码, 5 词, 40 字符] profile; ${hisA} current variation shows

## `src/player/desc/pLongCrotch.js` （8 条，403 字符）

- `:69` [代码, 6 词, 56 字符] ,</span> a staggering ${dickToEitherUnit(PC.dick)} long,
- `:214` [代码, 6 词, 47 字符] ,</span> over ${dickToEitherUnit(PC.dick)} long
- `:243` [代码, 6 词, 48 字符] ,</span> about ${dickToEitherUnit(PC.dick)} long
- `:270` [代码, 6 词, 48 字符] ,</span> about ${dickToEitherUnit(PC.dick)} long
- `:301` [代码, 6 词, 47 字符] ,</span> only ${dickToEitherUnit(PC.dick)} long
- `:353` [代码, 6 词, 48 字符] ,</span> only ${dickToEitherUnit(PC.dick)} long,
- `:371` [代码, 8 词, 58 字符] ,</span> only ${dickToEitherUnit(PC.dick)} long when hard,
- `:575` [代码, 6 词, 51 字符] ,</span> about ${ballsToEitherUnit(PC.balls)} long.

## `src/player/doctorConsultation.js` （2 条，135 字符）

- `:29` [代码, 8 词, 78 字符] ${V.PC.health.condition < 20 || V.PC.health.illness > 1 || V.PC.addict > 10 ? 
- `:572` [代码, 7 词, 57 字符] ${HeU} hands you a pill bottle. "${V.PC.actualAge > 12 ? 

## `src/player/electiveSurgery.js` （13 条，1833 字符）

- `:268` [代码, 11 词, 84 字符] ${V.PC.visualAge < 35 ? 'Make yourself look even younger' : 'Get another face lift'}
- `:284` [代码, 11 词, 82 字符] ${V.PC.visualAge < 35 ? 'Remodel your face to appear younger' : 'Get a face lift'}
- `:1553` [注释, 24 词, 214 字符]  that lets the player fix belly problems (sag, csec) */ function belly() { const el = new DocumentFragment(); let r = []; const linkArray = []; if (V.PC.belly > (V.PC.pregAdaptation * 4500)) { r.push(
- `:1981` [代码, 7 词, 60 字符] >${cashFormat(applyDiscount(5000))}</span> to take them out.
- `:1989` [代码, 7 词, 60 字符] >${cashFormat(applyDiscount(5000))}</span> to take them out.
- `:2254` [注释, 23 词, 208 字符]  that lets the player alter their foreskin */ function foreskin() { const el = new DocumentFragment(); let r = []; const linkArray = []; if (V.pSurgery.state > 1) { App.Events.addNode(el, [ 
- `:2299` [注释, 22 词, 193 字符]  that lets the player remove their dick */ function removeDick() { const el = new DocumentFragment(); const linkArray = []; if (V.pSurgery.state > 1) { App.Events.addNode(el, [ 
- `:2395` [代码, 8 词, 72 字符] >${cashFormat(applyDiscount(7500))}</span> for draining and <span class=
- `:2552` [注释, 20 词, 169 字符]  that lets the player get or reverse a vasectomy */ function vasectomy() { const el = new DocumentFragment(); const linkArray = []; App.Events.addNode(el, [ 
- `:2578` [注释, 21 词, 170 字符]  that lets the player tighten or lose their scrotum */ function scrotum() { const el = new DocumentFragment(); const linkArray = []; App.Events.addNode(el, [ 
- `:2608` [注释, 22 词, 195 字符]  that lets the player remove their balls */ function removeBalls() { const el = new DocumentFragment(); const linkArray = []; if (V.pSurgery.state > 1) { App.Events.addNode(el, [ 
- `:2658` [注释, 15 词, 139 字符]  that lets the player regenerate their balls */ function refreshBalls() { const el = new DocumentFragment(); const r = []; r.push(
- `:2677` [注释, 22 词, 187 字符]  that lets the player get new balls */ function addBalls() { const el = new DocumentFragment(); const linkArray = []; if (V.pSurgery.state > 1) { App.Events.addNode(el, [ 

## `src/player/managePersonalAffairs.js` （2 条，586 字符）

- `:668` [注释, 45 词, 502 字符] s sexual partners */ function partners() { const text = []; const slaves = [...PC.partners].filter(i => i > 0); const ownedSlaves = slaves.filter(s => getSlave(s)); const unownedSlaves = slaves.length - ownedSlaves.lengt
- `:1929` [注释, 7 词, 84 字符]  */ function breederExam() { App.UI.DOM.appendNewElement("h2", breederExamDiv, 

## `src/player/pcSalon.js` （2 条，133 字符）

- `:349` [代码, 10 词, 64 字符] ${hasWig ? "Change wig style and length" : "Cut and style hair"}
- `:365` [代码, 10 词, 69 字符] ${hasWig ? "Choose a longer or shorter wig" : "Cut or lengthen hair"}

## `src/player/personalAttentionSelect.js` （3 条，232 字符）

- `:361` [代码, 8 词, 78 字符] You will use your ${V.SecExp.proclamation.currency === "authority" ? 
- `:381` [代码, 8 词, 77 字符] You will use your ${V.SecExp.proclamation.currency === "authority" ? 
- `:394` [代码, 8 词, 77 字符] You will use your ${V.SecExp.proclamation.currency === "authority" ? 

## `src/pregmod/editGenetics.js` （1 条，78 字符）

- `:185` [代码, 7 词, 78 字符] ${s.genes} (${geneToGender(s.genes, {keepKaryotype: true, lowercase: false})})

# 附录：按文件汇总（全部条目）

| 文件 | 条数 | 字符 |
| --- | --- | --- |
| `src/js/economyJS.js` | 33 | 53486 |
| `src/npc/generate/slaveGenerationJS.js` | 1 | 49594 |
| `src/js/birth/birth.js` | 297 | 43304 |
| `src/endWeek/saPleaseYou.js` | 149 | 42215 |
| `src/endWeek/saPregnancy.js` | 239 | 42009 |
| `src/npc/surgery/bodySwap/bodySwapReaction.js` | 234 | 27076 |
| `src/js/utilsPC.js` | 134 | 26169 |
| `src/js/utilsSlave.js` | 32 | 21240 |
| `src/npc/generate/generateGenetics.js` | 15 | 20000 |
| `src/endWeek/economics/neighborsDevelopment.js` | 134 | 19701 |
| `src/endWeek/player/prLongTermEffects.js` | 43 | 19082 |
| `src/npc/interaction/fFeelings.js` | 135 | 16592 |
| `src/player/managePersonalAffairs.js` | 124 | 16451 |
| `src/endWeek/reports/personalAttention.js` | 125 | 16243 |
| `src/data/verification/verifyGameVariables.js` | 4 | 15608 |
| `src/js/pregJS.js` | 5 | 15246 |
| `src/endWeek/saLongTermEffects.js` | 57 | 14762 |
| `src/data/verification/verifyHumanState.js` | 13 | 13584 |
| `src/art/artJS.js` | 21 | 12910 |
| `src/endWeek/healthFunctions.js` | 6 | 11954 |
| `src/endWeek/saDevotion.js` | 78 | 11872 |
| `src/endWeek/saRecruitGirls.js` | 79 | 11820 |
| `src/npc/slaveBot/slaveBotGreetings.js` | 50 | 11404 |
| `src/js/DefaultRules.js` | 37 | 10797 |
| `src/js/wombJS.js` | 11 | 10776 |
| `src/js/states/002-HumanState.js` | 5 | 10698 |
| `src/endWeek/saLiveWithHG.js` | 62 | 10608 |
| `src/player/electiveSurgery.js` | 81 | 10503 |
| `src/events/scheduled/seWedding.js` | 72 | 10462 |
| `src/endWeek/saServeYourOtherSlaves.js` | 68 | 10352 |
| `src/npc/generate/newSlaveIntro.js` | 84 | 10231 |
| `src/js/slaveSummaryHelpers.js` | 16 | 10169 |
| `src/npc/generate/generateRelatedSlave.js` | 6 | 9068 |
| `src/npc/slaveBot/generateSlaveBot.js` | 59 | 8954 |
| `src/js/states/001-GenePoolRecord.js` | 4 | 8760 |
| `src/endWeek/saRelationships.js` | 53 | 8733 |
| `src/player/desc/pLongBoobs.js` | 75 | 8692 |
| `src/endWeek/saDrugs.js` | 55 | 7735 |
| `src/endWeek/saAgent.js` | 1 | 7335 |
| `src/npc/generate/generateNewSlaveJS.js` | 1 | 6851 |
| `src/npc/descriptions/boobs/boobs.js` | 50 | 6833 |
| `src/data/backwardsCompatibility/backwardsCompatibility.js` | 6 | 6598 |
| `src/Mods/SecExp/js/Unit.js` | 18 | 6596 |
| `src/events/RE/reRoyalBlood.js` | 20 | 6542 |
| `src/js/utilsUnits.js` | 18 | 5686 |
| `src/endWeek/economics/arcmgmt.js` | 38 | 5663 |
| `src/npc/startingGirls/startingGirls.js` | 4 | 5599 |
| `src/endWeek/player/prLongTermPhysicalEffects.js` | 16 | 5504 |
| `src/events/eventUtils.js` | 10 | 5081 |
| `src/endWeek/saWorkAGloryHole.js` | 35 | 5026 |
| `src/js/states/003-SlaveState.js` | 5 | 4817 |
| `src/Mods/SpecialForce/SpecialForceFS.js` | 8 | 4777 |
| `src/art/genAI/reactiveImageDB.js` | 5 | 4473 |
| `src/data/backwardsCompatibility/updateSlaveObject.js` | 15 | 4465 |
| `src/js/slaveHistoryGraph.js` | 9 | 4200 |
| `src/npc/children/longChildDescription.js` | 62 | 4184 |
| `src/interaction/main/walkPast.js` | 33 | 4122 |
| `src/js/extendedFamilyModeJS.js` | 4 | 4120 |
| `src/js/sexActsJS.js` | 3 | 4096 |
| `src/npc/descriptions/longSlave.js` | 39 | 3985 |
| `src/npc/generate/generateMarketSlave.js` | 12 | 3911 |
| `src/player/pcSurgeryDegradation.js` | 25 | 3908 |
| `src/pregmod/FCTV/channels/channel-03-home-slave-shopping.js` | 10 | 3801 |
| `src/data/patches/patch.js` | 9 | 3776 |
| `src/events/RE/reFSNonconformist.js` | 37 | 3648 |
| `src/events/scheduled/sePCBirthday.js` | 3 | 3628 |
| `src/events/RETS/reFucktoyPrefersRelative.js` | 18 | 3593 |
| `src/js/utilsMisc.js` | 6 | 3580 |
| `src/endWeek/saSocialEffects.js` | 28 | 3558 |
| `src/js/states/003-PlayerState.js` | 13 | 3558 |
| `src/events/scheduled/sePCBirthday.desc.js` | 19 | 3486 |
| `src/004-base/000-proxies.js` | 7 | 3462 |
| `src/events/RE/reSiblingPlease.js` | 26 | 3439 |
| `src/gui/tabs.js` | 2 | 3369 |
| `src/events/intro/acquisition.js` | 4 | 3317 |
| `src/events/RE/rePregInventorShowOff.js` | 40 | 3257 |
| `src/pregmod/FCTV/channels/channel-09-fs-documentaries.js` | 12 | 3208 |
| `src/descriptions/arcologyDescription.js` | 39 | 3190 |
| `src/endWeek/player/prInflation.js` | 27 | 3143 |
| `src/npc/generate/heroCreator.js` | 6 | 3042 |
| `src/endWeek/reports/schoolroomReport.js` | 5 | 3009 |
| `src/events/scheduled/sePlayerBirth.js` | 24 | 2993 |
| `src/art/genAI/stableDiffusion.js` | 8 | 2934 |
| `src/js/utilsAssessSlave.js` | 2 | 2846 |
| `src/art/genAI/uiOptions.js` | 23 | 2807 |
| `src/Corporation/corporate-constants.js` | 8 | 2796 |
| `src/art/genAI/staticImageDB.js` | 11 | 2649 |
| `src/interaction/siUtilities.js` | 2 | 2626 |
| `src/endWeek/player/prHormones.js` | 1 | 2621 |
| `src/neighbor/arcologyDiplomacy.js` | 4 | 2555 |
| `src/endWeek/reports/penthouseReport.js` | 8 | 2541 |
| `src/events/nonRandom/rival/pHostageAcquisition.js` | 24 | 2522 |
| `src/facilities/farmyard/shows/saFarmyardShows.js` | 24 | 2511 |
| `src/endWeek/saGetMilked.js` | 21 | 2417 |
| `src/npc/interaction/slaveOnSlaveFeeding/fSlaveFeed.js` | 23 | 2392 |
| `src/js/utilsSlaves.js` | 1 | 2383 |
| `src/js/statsChecker/statsChecker.js` | 2 | 2346 |
| `src/js/wombT+T.js` | 14 | 2342 |
| `src/events/RESS/moistPussy.js` | 25 | 2334 |
| `src/data/backwardsCompatibility/datatypeCleanup.js` | 3 | 2328 |
| `src/interaction/sellSlave.js` | 21 | 2286 |
| `src/art/webgl/engine.js` | 6 | 2212 |
| `src/npc/descriptions/mind.js` | 17 | 2195 |
| `src/interaction/useSlave/useSlaveHelpers.js` | 5 | 2193 |
| `src/facilities/dressingRoom/dressingRoom.js` | 14 | 2156 |
| `src/endWeek/shared/physicalDevelopment.js` | 2 | 2118 |
| `src/events/RESS/birthday.js` | 20 | 2006 |
| `src/Mods/SecExp/js/authorityReport.js` | 12 | 1872 |
| `src/js/ibcJS.js` | 3 | 1808 |
| `src/js/utilsSC.js` | 4 | 1802 |
| `src/js/porn.js` | 8 | 1798 |
| `src/cheats/cheatEditActor.js` | 9 | 1725 |
| `src/events/randomEvent.js` | 2 | 1723 |
| `src/js/utilsDOM.js` | 2 | 1714 |
| `src/facilities/dairy/dairy.js` | 5 | 1712 |
| `src/interaction/siPhysicalRegimen.js` | 6 | 1696 |
| `src/endWeek/reports/dairyReport.js` | 9 | 1674 |
| `src/facilities/wardrobe/wardrobeShopping.js` | 1 | 1655 |
| `src/Mods/DinnerParty.js` | 20 | 1649 |
| `src/facilities/nursery/utils/nurseryUtils.js` | 18 | 1642 |
| `src/futureSocieties/futureSociety.js` | 5 | 1636 |
| `src/arcologyBuilding/customLayout.js` | 3 | 1586 |
| `src/js/modification.js` | 6 | 1565 |
| `src/pregmod/blackMarket.js` | 9 | 1565 |
| `src/events/intro/customizeSlaveTrade.js` | 2 | 1456 |
| `src/interaction/policies/breederProposal.js` | 13 | 1450 |
| `src/arcologyBuilding/shops.js` | 8 | 1436 |
| `src/events/PE/UnderageConcubine.js` | 11 | 1412 |
| `src/004-base/facility.js` | 1 | 1366 |
| `src/npc/descriptions/sceneIntro.js` | 11 | 1363 |
| `src/events/RESS/review/devotedExhibition.js` | 12 | 1320 |
| `src/interaction/selectPartner.js` | 1 | 1289 |
| `src/events/RE/reMaleArcologyOwner.js` | 3 | 1278 |
| `src/events/RE/reNickname.js` | 4 | 1256 |
| `src/descriptions/familySummaries.js` | 4 | 1200 |
| `src/js/health.js` | 4 | 1194 |
| `src/js/itemAvailability.js` | 2 | 1181 |
| `src/events/RESS/review/hatesOral.js` | 13 | 1166 |
| `src/events/RETS/slaveOnSlaveDick.js` | 8 | 1148 |
| `src/events/RE/reBoomerang.js` | 9 | 1126 |
| `src/npc/databases/slavesDatabase_XX.js` | 9 | 1122 |
| `src/npc/interaction/passage/fSlaveImpreg.js` | 10 | 1099 |
| `src/js/originTranslations.js` | 14 | 1093 |
| `src/004-base/baseEvent.js` | 1 | 1071 |
| `src/art/genAI/prompts/clothesPromptPart.js` | 4 | 1071 |
| `src/facilities/pit/pit.js` | 12 | 1039 |
| `src/npc/children/childSummary.js` | 16 | 1018 |
| `src/endWeek/saRules.js` | 6 | 997 |
| `src/npc/retiredCitizens.js` | 5 | 994 |
| `src/art/genAI/buildPrompt.js` | 1 | 990 |
| `src/npc/databases/slavesDatabase_XX_Extreme.js` | 1 | 982 |
| `src/npc/descriptions/drugs.js` | 8 | 969 |
| `src/events/nonRandom/daughters/pCoupAttempt.js` | 6 | 958 |
| `src/npc/descriptions/boobs/boobsShape.js` | 7 | 939 |
| `src/endWeek/player/prPregnancy.js` | 2 | 929 |
| `src/endWeek/standardSlaveReport.js` | 1 | 916 |
| `src/gui/Encyclopedia/encyclopediaMods.js` | 1 | 912 |
| `src/gui/quicklinks.js` | 2 | 911 |
| `src/facilities/statistics.js` | 3 | 902 |
| `src/events/reRecruit/schoolTrap.js` | 5 | 893 |
| `src/markets/specificMarkets/schools.js` | 8 | 882 |
| `src/events/RETS/reSiblingTussle.js` | 7 | 855 |
| `src/Mods/Catmod/generateCatgirl.js` | 6 | 846 |
| `src/gui/Encyclopedia/encyclopediaLore.js` | 3 | 845 |
| `src/npc/interaction/fBeg.js` | 9 | 837 |
| `src/endWeek/reports/brothelReport.js` | 9 | 831 |
| `src/npc/databases/slavesDatabase_XX_HyperPreg.js` | 6 | 794 |
| `src/arcologyBuilding/ManageArcology.js` | 5 | 784 |
| `src/events/RESS/comfortableSeat.js` | 8 | 783 |
| `src/markets/specificMarkets/customSlaveMarket.js` | 2 | 782 |
| `src/art/genAI/prompts/tattooPromptPart.js` | 4 | 771 |
| `src/gui/Encyclopedia/encyclopediaSlaves.js` | 3 | 740 |
| `src/pregmod/FCTV/channels/channel-15-the-pirate-channel.js` | 4 | 728 |
| `src/endWeek/saLongTermPhysicalEffects.js` | 1 | 725 |
| `src/endWeek/reports/masterSuiteReport.js` | 9 | 718 |
| `src/npc/interaction/fDance.js` | 11 | 715 |
| `src/npc/descriptions/genericDescriptions.js` | 6 | 712 |
| `src/arcologyBuilding/envelope.js` | 1 | 710 |
| `src/gui/Encyclopedia/encyclopediaBeingInCharge.js` | 9 | 709 |
| `src/endWeek/endWeekUtils.js` | 2 | 705 |
| `src/js/slaveCostJS.js` | 4 | 694 |
| `src/futureSocieties/fsDecoration.js` | 7 | 690 |
| `src/npc/generate/newChildIntro.js` | 4 | 684 |
| `src/npc/infants/infantSummary.js` | 9 | 684 |
| `src/debugging/debugJS.js` | 1 | 680 |
| `src/endWeek/slaveAssignmentReport.js` | 1 | 679 |
| `src/init/storyInit.js` | 1 | 665 |
| `src/npc/descriptions/descriptionWidgets.js` | 2 | 650 |
| `src/Mods/SecExp/buildings/weaponsManufacturing.js` | 9 | 631 |
| `src/events/scheduled/seFCNNstation.js` | 2 | 629 |
| `src/events/RE/reReputedDaughter.js` | 4 | 622 |
| `src/events/RE/reShelterInspection.js` | 4 | 612 |
| `src/facilities/nursery/nurseryDatatypeCleanup.js` | 1 | 590 |
| `src/art/webgl/ui.js` | 6 | 581 |
| `src/npc/interaction/passage/matchmaking.js` | 1 | 569 |
| `src/endWeek/saSharedVariables.js` | 1 | 568 |
| `src/events/nonRandom/stripClubAftermath.js` | 6 | 565 |
| `src/npc/descriptions/butt/butt.js` | 4 | 560 |
| `src/data/patches/releases/1277_missingRecordAdditions.js` | 1 | 557 |
| `src/npc/agent/agentCompany.js` | 2 | 545 |
| `src/events/scheduled/seCustomSlaveDelivery.js` | 1 | 541 |
| `src/js/releaseRules.js` | 1 | 529 |
| `src/data/newGamePlus.js` | 1 | 525 |
| `src/npc/interaction/fPCImpreg.js` | 6 | 522 |
| `src/events/RETS/reDatePlease.js` | 4 | 511 |
| `src/endWeek/events/death.js` | 4 | 508 |
| `src/endWeek/saRewardAndPunishment.js` | 7 | 501 |
| `src/events/RESS/passingDeclaration.js` | 5 | 487 |
| `src/js/utilsArcology.js` | 7 | 465 |
| `src/events/nonRandomEvent.js` | 1 | 457 |
| `src/player/doctorConsultation.js` | 6 | 453 |
| `src/events/PE/concubineInterview.js` | 6 | 450 |
| `src/data/dataUtils.js` | 1 | 445 |
| `src/player/desc/pLongButt.js` | 1 | 434 |
| `src/pregmod/FCTV/channels/channel-12-drama-series-about-a-girl.js` | 1 | 426 |
| `src/events/RESS/suppositoryResistance.js` | 2 | 424 |
| `src/player/desc/pLongCrotch.js` | 8 | 403 |
| `src/data/patches/patchUtils.js` | 1 | 393 |
| `src/art/vector/VectorArtJS.js` | 7 | 387 |
| `src/endWeek/player/playerReportUtils.js` | 5 | 386 |
| `src/events/timeGatedPlotEvent.js` | 1 | 377 |
| `src/gui/Encyclopedia/encyclopediaRAActivationEditor.js` | 2 | 376 |
| `src/events/RETS/reSimpleAssault.js` | 6 | 364 |
| `src/npc/descriptions/describeScars.js` | 1 | 363 |
| `src/Mods/SpecialForce/upgrades/SpecialForceUpgradeText.js` | 4 | 350 |
| `src/data/verification/zVerify.js` | 1 | 347 |
| `src/gui/Encyclopedia/encyclopediaGuide.js` | 1 | 337 |
| `src/events/RESS/obedientAddict.js` | 1 | 336 |
| `src/events/RESS/cockfeederResistance.js` | 4 | 334 |
| `src/endWeek/reports/servantsQuartersReport.js` | 6 | 332 |
| `src/art/genAI/archivingAI.js` | 1 | 331 |
| `src/events/RESS/review/birthdaySex.js` | 5 | 328 |
| `src/npc/interaction/fAnimal.js` | 4 | 319 |
| `src/facilities/penthouse/RecruiterSelect.js` | 2 | 316 |
| `src/facilities/servantsQuarters/servantsQuartersUtil.js` | 1 | 316 |
| `src/Corporation/manageCorporation.js` | 3 | 313 |
| `src/debugging/profileInclude.js` | 2 | 311 |
| `src/events/RE/reDevotees.js` | 2 | 305 |
| `src/events/RESS/imScared.js` | 3 | 304 |
| `src/endWeek/saSmartPiercingEffects.js` | 2 | 289 |
| `src/endWeek/reports/clinicReport.js` | 5 | 286 |
| `src/endWeek/reports/spaReport.js` | 5 | 286 |
| `src/endWeek/facilityLeaderSex.js` | 1 | 284 |
| `src/endWeek/reports/childrenReport.js` | 1 | 284 |
| `src/js/assignJS.js` | 1 | 280 |
| `src/events/recFS/recfsEgyptianRevivalist.js` | 2 | 275 |
| `src/Mods/SecExp/events/conflictReport.js` | 3 | 267 |
| `src/events/scheduled/seRecruiterSuccess.js` | 2 | 265 |
| `src/facilities/nursery/nursery.js` | 3 | 265 |
| `src/events/RESS/review/PAservant.js` | 3 | 261 |
| `src/npc/surgery/organFarm.js` | 2 | 251 |
| `src/markets/specificMarkets/schoolFutanari.js` | 1 | 245 |
| `src/js/SpacedTextAccumulator.js` | 2 | 243 |
| `src/facilities/nursery/nurseryFramework.js` | 2 | 242 |
| `src/events/nonRandom/pregnancyNotice.js` | 2 | 236 |
| `src/player/personalAttentionSelect.js` | 3 | 232 |
| `src/endWeek/player/prHealth.js` | 5 | 225 |
| `src/events/RESS/desperateBreeder.js` | 4 | 224 |
| `src/js/states/000-SlaveDemographics.js` | 1 | 223 |
| `src/js/vignettes.js` | 2 | 222 |
| `src/data/verification/verifyPlayerState.js` | 2 | 218 |
| `src/endWeek/nextWeek/nextWeek.js` | 2 | 218 |
| `src/art/genAI/illustriousPrompts/clothesIllustriousPromptPart.js` | 4 | 215 |
| `src/endWeek/saReleaseRules.js` | 1 | 212 |
| `src/events/RE/reArcologyInspection.js` | 1 | 212 |
| `src/npc/interaction/fVagina.js` | 4 | 212 |
| `src/events/nonRandom/rival/pRivalryDispatch.js` | 1 | 210 |
| `src/data/patches/releases/1268_convertServantsQuarters.js` | 1 | 209 |
| `src/interaction/useSlave/useSlaveText.js` | 3 | 209 |
| `src/events/RE/reCelebrityDebt.js` | 1 | 207 |
| `src/npc/descriptions/style/collar.js` | 3 | 198 |
| `src/endWeek/events/retire.js` | 1 | 197 |
| `src/npc/descriptions/crotch/vagina.js` | 2 | 197 |
| `src/npc/interaction/fSlaveSelfImpreg.js` | 2 | 197 |
| `src/endWeek/economics/reputation.js` | 2 | 195 |
| `src/events/nonRandom/daughters/pCoupLoss.js` | 1 | 188 |
| `src/js/relationshipChecks.js` | 1 | 188 |
| `src/interaction/rename.js` | 2 | 182 |
| `src/art/genAI/illustriousPrompts/styleAnimaPromptPart.js` | 4 | 180 |
| `src/events/recETS/recetsPoshMotherDaughter.js` | 1 | 180 |
| `src/Mods/SecExp/buildings/SecExpBuildingsBC.js` | 3 | 179 |
| `src/js/slaveSummaryWidgets.js` | 2 | 163 |
| `src/events/RETS/reInterslaveBegging.js` | 2 | 153 |
| `src/data/verification/verifyUtils.js` | 2 | 152 |
| `src/npc/descriptions/womb/superfetation.js` | 2 | 147 |
| `src/npc/interaction/fDick.js` | 2 | 147 |
| `src/events/debugEvent.js` | 1 | 143 |
| `src/endWeek/events/expire.js` | 2 | 141 |
| `src/npc/interaction/killSlave.js` | 2 | 141 |
| `src/npc/infants/longInfantDescription.js` | 2 | 137 |
| `src/futureSocieties/fsPassage.js` | 1 | 136 |
| `src/npc/interaction/fLips.js` | 3 | 135 |
| `src/player/pcSalon.js` | 2 | 133 |
| `src/interaction/siWardrobe.js` | 1 | 132 |
| `src/002-config/sugarCubeConfig.js` | 1 | 129 |
| `src/facilities/salon/salonPassage.js` | 2 | 129 |
| `src/art/genAI/stableDiffusionHelpers.js` | 1 | 128 |
| `src/art/webgl/bundles.js` | 3 | 128 |
| `src/events/RETS/reTasteTest.js` | 2 | 128 |
| `src/js/slaveListing.js` | 2 | 127 |
| `src/events/nonRandom/rival/pRivalryHostage.js` | 1 | 118 |
| `src/arcologyBuilding/penthouse.js` | 1 | 117 |
| `src/descriptions/officeDescription.js` | 2 | 117 |
| `src/events/schools/resFailure.js` | 1 | 117 |
| `src/events/nonRandom/mercs/pMercenaries.js` | 2 | 112 |
| `src/arcologyBuilding/decorative.js` | 1 | 111 |
| `src/npc/interaction/fSuckDick.js` | 1 | 110 |
| `src/endWeek/saInflation.js` | 2 | 108 |
| `src/facilities/arcade/arcade.js` | 1 | 106 |
| `src/facilities/farmyard/food/foodReport.js` | 2 | 103 |
| `src/js/familyTreeJS.js` | 1 | 102 |
| `src/events/RE/reRelativeRecruiter.js` | 1 | 101 |
| `src/player/desc/pLongDescription.js` | 1 | 97 |
| `src/markets/gingering.js` | 1 | 96 |
| `src/facilities/surgery/surgeryPassageFaceAndHair.js` | 1 | 94 |
| `src/Corporation/corporateLedger.js` | 1 | 88 |
| `src/events/recETS/newSlaveIncestSex.js` | 1 | 82 |
| `src/events/scheduled/seCoursing.js` | 1 | 81 |
| `src/events/scheduled/seNicaeaCouncil.js` | 1 | 80 |
| `src/npc/surgery/bodySwap/slaveSlaveSwap.js` | 1 | 80 |
| `src/004-base/facilityFramework.js` | 1 | 79 |
| `src/facilities/bodyModification/bodyModification.js` | 1 | 78 |
| `src/pregmod/editGenetics.js` | 1 | 78 |
| `src/events/RESS/devotedEducated.js` | 1 | 77 |
| `src/events/scheduled/seFctvWatch.js` | 1 | 77 |
| `src/Corporation/005-divisionBase.js` | 1 | 76 |
| `src/js/salon.js` | 1 | 76 |
| `src/Mods/SecExp/buildings/secBarracks.js` | 1 | 75 |
| `src/art/genAI/illustriousPrompts/collarIllustriousPromptPart.js` | 1 | 74 |
| `src/art/genAI/prompts/collarPromptPart.js` | 1 | 74 |
| `src/events/RE/reSnatchAndGrabFollowup.js` | 1 | 73 |
| `src/facilities/pit/fights/0_lethalRandom.js` | 1 | 73 |
| `src/Mods/SecExp/events/conflictOptions.js` | 1 | 73 |
| `src/neighbor/neighborDisplay.js` | 1 | 72 |
| `src/Corporation/010-divisionProcessing.js` | 1 | 71 |
| `src/events/RECI/adoptFollowUp.js` | 1 | 71 |
| `src/events/RESS/review/sexySuccubus.js` | 1 | 71 |
| `src/facilities/dairy/industrialDairyAssignmentScene.js` | 1 | 71 |
| `src/facilities/brothel/brothelAds.js` | 1 | 67 |
| `src/events/RE/reFullBed.js` | 1 | 66 |
| `src/events/scheduled/seRaiding.js` | 1 | 66 |
| `src/events/nonRandom/daughters/pCoupCollaboration.js` | 1 | 65 |
| `src/facilities/farmyard/food/foodMarket.js` | 1 | 63 |
| `src/events/RESS/waistlineWoes.js` | 1 | 59 |
| `src/Mods/SecExp/js/edicts.js` | 1 | 59 |
| `src/events/RESS/review/firstPeriod.js` | 1 | 57 |
| `src/events/nonRandom/pRaped.js` | 1 | 56 |
| `src/events/PESS/pessHeadgirlDickgirl.js` | 1 | 55 |
| `src/gui/storyCaption.js` | 1 | 55 |
| `src/Mods/SecExp/events/conflictHandler.js` | 1 | 55 |
| `src/endWeek/reports/nurseryReport.js` | 1 | 53 |
| `src/facilities/cellblock/cellblock.js` | 1 | 53 |
| `src/interaction/siRecords.js` | 1 | 52 |
| `src/art/genAI/prompts/hairPromptPart.js` | 1 | 51 |
| `src/js/findSlave.js` | 1 | 49 |
| `src/events/RESS/obedientBitchy.js` | 1 | 48 |
| `src/npc/startingGirls/startingGirlsPassage.js` | 1 | 48 |
| `src/events/RE/incest/reSiblingRevenge.js` | 1 | 47 |
| `src/events/nonRandom/rival/pRivalInitiation.js` | 1 | 45 |
| `src/endWeek/reports/farmyardReport.js` | 1 | 44 |
| `src/art/vector_revamp/vectorRevampedArtControl.js` | 1 | 43 |
| `src/personalAssistant/assistantOptions.js` | 1 | 40 |
| `src/art/webgl/art.js` | 1 | 38 |
