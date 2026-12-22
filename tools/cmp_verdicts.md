# 「比较 ===」36 条逐条定论

值域证据：`origin` 全树 478 处中文赋值 / 5 处英文 → **运行时存中文，比较用中文是正确的**。

| # | 文件:行 | 宿主 | 中文字面量 | 来源证据 | 定论 |
|---|---|---|---|---|---|
| 1 | `addOvaries.js:14` | `slave.origin` | $He把$himself卖给你，希望有朝一日能生育孩子。 | 直接赋值：`recfsRepopulationEffortsTwo.js` | ✅ 正确（门禁误报） |
| 2 | `addOvaries.js:49` | `slave.origin` | $He把$himself卖给你，希望有朝一日能生育孩子。 | 直接赋值：`recfsRepopulationEffortsTwo.js` | ✅ 正确（门禁误报） |
| 3 | `freshOvaries.js:13` | `slave.origin` | $He把$himself卖给你，希望有朝一日能生育孩子。 | 直接赋值：`recfsRepopulationEffortsTwo.js` | ✅ 正确（门禁误报） |
| 4 | `immortalOvaries.js:13` | `slave.origin` | $He把$himself卖给你，希望有朝一日能生育孩子。 | 直接赋值：`recfsRepopulationEffortsTwo.js` | ✅ 正确（门禁误报） |
| 5 | `fertility.js:14` | `slave.origin` | $He把$himself卖给你，希望有朝一日能生育孩子。 | 直接赋值：`recfsRepopulationEffortsTwo.js` | ✅ 正确（门禁误报） |
| 6 | `updateSlaveObject.js:770` | `slave.origin` | 出生后不久，$he 就被封进催熟舱直到 $he 成年。$He 只知道，如果 $he 不服从 $his 主人，等待 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 7 | `updateSlaveObject.js:772` | `slave.origin` | 出生后不久，$he就被封入一个催老舱中，直到$he成年。$He对外界的了解仅限于舱体灌输给$him的内容。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 8 | `updateSlaveObject.js:778` | `slave.origin` | $He把$himself卖为奴隶，以养活$himself和$his日益增多的孩子们。 | 直接赋值：`overwhelmedFarmgirl.js` | ✅ 正确（门禁误报） |
| 9 | `expire.js:122` | `slave.origin` | 你买下了$his的劳役契约，使$him在契约有效期内归你所有。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 10 | `expire.js:175` | `slave.origin` | $He在一场扑克赌局中将$himself作为抵押品，结果输掉了。 | 直接赋值：`rePokerNight.js` | ✅ 正确（门禁误报） |
| 11 | `saDevotion.js:96` | `slave.origin` | 你在成为生态城领主之前就认识 $him；你的对手曾试图利用 $him 来操纵你，但你救出了 $him. | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 12 | `saRelationships.js:148` | `slave.origin` | 你在成为生态城领主之前就认识 $him；你的对手曾试图利用 $him 来操纵你，但你救出了 $him. | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 13 | `saRelationships.js:881` | `slave.origin` | $He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。 | 直接赋值：`recfsEgyptianRevivalist.js` | ✅ 正确（门禁误报） |
| 14 | `saRelationships.js:881` | `slave.origin` | $He 提出成为你的奴隶，以保护$his的乱伦关系。 | 直接赋值：`recetsIncestTwinsMixed.js` | ✅ 正确（门禁误报） |
| 15 | `saRelationships.js:908` | `slave.origin` | $He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。 | 直接赋值：`recfsEgyptianRevivalist.js` | ✅ 正确（门禁误报） |
| 16 | `saRelationships.js:908` | `slave.origin` | $He 提出成为你的奴隶，以保护$his的乱伦关系。 | 直接赋值：`recetsIncestTwinsMixed.js` | ✅ 正确（门禁误报） |
| 17 | `reSiblingRevenge.js:12` | `s.origin` | $He被$his的姐姐卖为奴隶。 | 直接赋值：`recetsMismatchedPair.js` | ✅ 正确（门禁误报） |
| 18 | `reShelterInspection.js:272` | `inspectee.origin` | 你在奴隶收容所得到了$him。自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$his背景的信息 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 19 | `reShelterInspection.js:277` | `inspectee.origin` | 你在奴隶庇护所得到了$him。$He是在下层穹顶建筑中被发现的，她阴部张开，腹部塌陷，没有反应。不清楚到底发生了 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 20 | `reShelterInspection.js:496` | `inspectee.origin` | 你在奴隶收容所得到了$him。自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$his背景的信息 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 21 | `reShelterInspection.js:511` | `inspectee.origin` | 你在奴隶庇护所得到了$him。$He是在下层穹顶建筑中被发现的，她阴部张开，腹部塌陷，没有反应。不清楚到底发生了 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 22 | `reSnatchAndGrabFollowup.js:12` | `s.origin` | $He是你手下佣兵突袭非法实验室后分给你的份额。 | 直接赋值：`pSnatchAndGrabResult.js` | ✅ 正确（门禁误报） |
| 23 | `resFailure.js:274` | `s.origin` | $He曾是你生态建筑中“扶她姐妹会”的领袖，直到你策划让$his的社群失败并被奴役。 | 直接赋值：`resFailure.js` | ✅ 正确（门禁误报） |
| 24 | `siRecords.js:271` | `slave.origin` | 你从弃尸场买下了$him，她已彻底崩溃。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 25 | `newSlaveIntro.js:164` | `slave.origin` | $He为了逃避旧世界妓女艰难的生活而自愿沦为奴隶。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 26 | `newSlaveIntro.js:166` | `slave.origin` | $He 为了获得现代产前护理而接受了奴役。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 27 | `newSlaveIntro.js:166` | `slave.origin` | $He 因担心街头生活危及 $his 的孕期，将 $himself 卖为奴隶。 | 直接赋值：`desperatePreg.js` | ✅ 正确（门禁误报） |
| 28 | `newSlaveIntro.js:168` | `slave.origin` | $He 接受了奴役，因为这是 $his 获得手术、将 $him 变成女人的唯一途径。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 29 | `newSlaveIntro.js:170` | `slave.origin` | $He出于加入性自由社会的错误愿望而自愿为奴。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 30 | `newSlaveIntro.js:172` | `slave.origin` | $He 接受奴役，是为了获得比 $he 作为移民时更好的生存机会。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 31 | `newSlaveIntro.js:174` | `slave.origin` | $He来找你，是为了逃避被卖给残酷的主人，此前$his制片人已将$his的债务告知了$him。 | 直接赋值：`paternalistSwanSong.js` | ✅ 正确（门禁误报） |
| 32 | `newSlaveIntro.js:549` | `slave.origin` | 你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。 | 直接赋值：`reMalefactor.js` | ✅ 正确（门禁误报） |
| 33 | `newSlaveIntro.js:564` | `slave.origin` | 你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。 | 直接赋值：`reMalefactor.js` | ✅ 正确（门禁误报） |
| 34 | `newSlaveIntro.js:676` | `slave.origin` | $He在一所激进的奴隶学校长大，从很小的时候起就受到$him的调教，以至于$he从未经历过男性青春期。 | 迁移器文本：`updateSlaveObject.js` 的 slavetext | ✅ 正确（性别迁移后的统一文本，迁移后即命中） |
| 35 | `newSlaveIntro.js:676` | `slave.origin` | $He 在一所激进的奴隶学校中长大，该校从$him很小的时候起就对其使用药物和手术。 | 直接赋值：`schoolSale.js` | ✅ 正确（门禁误报） |
| 36 | `newSlaveIntro.js:676` | `slave.origin` | $He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。 | 直接赋值：`recetsMatchedPair.js` | ✅ 正确（门禁误报） |

## 汇总

- 直接赋值证实：**20** 条
- 迁移器来源：**16** 条
