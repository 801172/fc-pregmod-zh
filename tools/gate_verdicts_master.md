# 门禁定论总表

- 来源：`C:\FreeCities\fc-pregmod-zh\tools\gate_report.txt`（最新一次 `build_with_gate.bat`）
- 总条数：**362**

## 一、按类别汇总

| 类别 | 定论 | 条数 | 依据 |
|---|---|---|---|
| switch case | 设计如此-中文字段 | 221 | 字段/迁移器存中文，case 用中文正确（switch_triage.json） |
| 对象 key | 误报-三元表达式 | 61 | 三元 `? :`（含跨行/模板内嵌）被 `"键": "值"` 正则误匹配 |
| includes() | 设计如此-中文文本匹配 | 30 | 比较对象是中文迁移文本（origin/slavetext），已 16 处加固为片段包含 |
| 对象 key | 误报-数组字面量 | 23 | 数组元素相邻，被当成键值对 |
| 比较 === | 已证-中文域 | 20 | 该字段由中文赋值直接证实（cmp_verdicts.md） |
| 对象 key | 设计如此-双键查表 | 6 | 同值既有英文键又有中文键（接受两种输入） |
| 对象 key | 设计如此-汉化侧新增文件 | 1 | 上游无此文件，无法对照；中文键为该文件自身设计 |

## 二、逐条清单

| 类别 | 文件:行 | 片段 | 定论 |
|---|---|---|---|
| includes() | `backwardsCompatibility.js:1468` | `.includes("你在成为生态建筑所有者之前就认识$him"` | 设计如此-中文文本匹配 |
| includes() | `backwardsCompatibility.js:1473` | `.includes("你在成为生态建筑所有者之前就认识$him"` | 设计如此-中文文本匹配 |
| includes() | `backwardsCompatibility.js:1507` | `.includes("$He曾经和你一样，也是一位生态建筑所有者。"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:564` | `.includes("当时正在为公众服务"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:566` | `.includes("你的"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:569` | `.includes("曾是旧世界一位有权势女人的年轻花瓶丈夫，但她把他卖了"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:571` | `.includes("巨大的阴茎，要成为一个真正独特的奴隶"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:573` | `.includes("因企图强奸自由女性而被奴役"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:575` | `.includes("因强奸自由女性而被奴役作为惩罚"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:577` | `.includes("获得将$him变成女性的手术的唯一途径"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:579` | `.includes("离婚后被卖为奴隶，以支付她的配偶赡养费"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:581` | `.includes("请求被奴役，希望你能善待一位女性同胞"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:770` | `.includes("就被封进催熟舱直到"` | 设计如此-中文文本匹配 |
| includes() | `updateSlaveObject.js:772` | `.includes("He对外界的了解仅限于舱体灌输给"` | 设计如此-中文文本匹配 |
| includes() | `expire.js:122` | `.includes("him在契约有效期内归你所有"` | 设计如此-中文文本匹配 |
| includes() | `nextWeek.js:11` | `.includes("$He曾经和你一样，也是一位生态建筑所有者。"` | 设计如此-中文文本匹配 |
| includes() | `saDevotion.js:96` | `.includes("你在成为生态城领主之前就认识"` | 设计如此-中文文本匹配 |
| includes() | `saRelationships.js:148` | `.includes("你在成为生态城领主之前就认识"` | 设计如此-中文文本匹配 |
| includes() | `reShelterInspection.js:272` | `.includes("he带着破碎的心智来到收容所以来"` | 设计如此-中文文本匹配 |
| includes() | `reShelterInspection.js:277` | `.includes("He是在下层穹顶建筑中被发现的"` | 设计如此-中文文本匹配 |
| includes() | `reShelterInspection.js:496` | `.includes("he带着破碎的心智来到收容所以来"` | 设计如此-中文文本匹配 |
| includes() | `reShelterInspection.js:511` | `.includes("He是在下层穹顶建筑中被发现的"` | 设计如此-中文文本匹配 |
| includes() | `siRecords.js:271` | `.includes("你从弃尸场买下了"` | 设计如此-中文文本匹配 |
| includes() | `vagina.js:15` | `.includes("天生双性人"` | 设计如此-中文文本匹配 |
| includes() | `newSlaveIntro.js:164` | `.includes("He为了逃避旧世界妓女艰难的生活而自愿沦为奴隶"` | 设计如此-中文文本匹配 |
| includes() | `newSlaveIntro.js:166` | `.includes("为了获得现代产前护理而接受了奴役"` | 设计如此-中文文本匹配 |
| includes() | `newSlaveIntro.js:168` | `.includes("变成女人的唯一途径"` | 设计如此-中文文本匹配 |
| includes() | `newSlaveIntro.js:170` | `.includes("He出于加入性自由社会的错误愿望而自愿为奴"` | 设计如此-中文文本匹配 |
| includes() | `newSlaveIntro.js:172` | `.includes("作为移民时更好的生存机会"` | 设计如此-中文文本匹配 |
| includes() | `newSlaveIntro.js:676` | `.includes("He在一所激进的奴隶学校长大"` | 设计如此-中文文本匹配 |
| switch case | `updateSlaveObject.js:139` | `case "在她短暂但非常有前途的奴隶赛车生涯之后——期间她以处女之身完成了几场比赛——许多人仍深情地记得曾幻 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:142` | `case "她全身纹有详细的动脉图，再加上白化症，使她呈现出一种近乎半透明的质感。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:145` | `case "她的丈夫为了逃债把她卖为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:148` | `case "她的母亲把她献给你，作为收留她的激励。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:151` | `case "她那张容易辨认的脸表明她是一个被推翻的王室后裔。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:154` | `case "许多人记得她是因为在奴隶女孩比赛中，她将她的阴茎插入了无数被抓住的跑者的阴道中。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:157` | `case "在她的制作人告知她债务后，她来找你是为了逃避被卖给一个残忍的主人。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:160` | `case "她出身富贵世家，为了满足自己对奴隶制度的痴迷而把自己卖为奴隶，并相信家人之后会把她赎回去。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:163` | `case "她在奴隶色情作品中拥有追随者。成千上万的人喜欢看她无视自身快感的样子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:166` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她全心投入地取悦伴侣。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:169` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人乐于看她为了屁股里塞进一根鸡巴而什么都肯做。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:172` | `case "她右手手背上有一道小疤痕。那是在参加全国剑道锦标赛决赛时受的伤，她决定保留这道疤，用来提醒自己曾取 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:175` | `case "她体内植入了 GPS 追踪器，以防她跟踪漂亮女孩的癖好失控时能找到她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:178` | `case "她背部有巨大的C形夹穿刺，可以让她充当家具，而且她拥有一个真正巨大的阴道。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:181` | `case "她背上刺着数字，记录着你怀她时她父亲射在你体内的次数。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:184` | `case "她是一位著名的自由城市妓女，可以取悦任何人。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:187` | `case "她是一位著名的自由城市妓女，而且价格高昂。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:190` | `case "她是由“牛场”在当地一个经营失败的牧场送给你的珍贵奶牛。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:193` | `case "她是一名被奴役的自由之女。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:196` | `case "她是一个反奴隶制极端组织的被奴役成员。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:199` | `case "她因作为繁育者赢得最佳展示奖而被人铭记。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:202` | `case "她因作为榨精者赢得最佳展示奖而被人铭记。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:205` | `case "她因作为奶牛赢得最佳展示奖而被人铭记。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:208` | `case "她是一位富有旧世界商人的被宠坏的女儿。许多人愿意出高价利用她来败坏她父亲和家族的名声。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:211` | `case "她因在奴隶色情作品中的职业生涯而广为人知。她的众多粉丝爱看她虐待他人。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:214` | `case "她因在奴隶色情产业中的职业生涯而广为人知。她的许多粉丝都享受看到她被强奸的场面。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:217` | `case "她因在奴隶色情作品中的职业生涯而广为人知。她的众多粉丝爱看她被人使用。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:220` | `case "她因奴隶色情片生涯而闻名。她的众多粉丝津津乐道于她克制自己快感的样子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:223` | `case "她因在奴隶色情片中出演而闻名。她的众多粉丝喜欢看她为了有一根鸡巴插进屁股而愿意做任何事的样子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:226` | `case "她因在奴隶色情片中的职业生涯而小有名气。她的众多粉丝津津乐道于她为博关注而做的任何事。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:229` | `case "她因在奴隶色情片中的职业生涯而闻名。她的许多粉丝都享受看到她为了 cum 做任何事情。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:232` | `case "她因在奴隶色情作品中的职业生涯而闻名。她的许多粉丝喜欢看她因自己造成的痛苦而获得快感。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:235` | `case "她因奴隶色情片生涯而闻名。她的众多粉丝津津乐道于她怀孕隆起的模样。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:238` | `case "她因在奴隶色情产业中的职业生涯而世界闻名。数以百万计的人对她的被强奸场景非常熟悉。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:241` | `case "她因在奴隶色情片中的职业生涯而闻名世界。数百万人对她压抑自己快感的样子极为熟悉。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:244` | `case "她因在奴隶色情行业中的职业生涯而闻名世界。数百万人对她为博取关注而做任何事的画面都无比熟悉。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:247` | `case "她因在奴隶色情片中的职业生涯而世界闻名。数以百万计的人对她的形象非常熟悉，她为了精液做任何事情。" | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:250` | `case "她因奴隶色情片生涯而世界闻名。数百万人对她交合中的模样熟悉得不能再熟悉。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:253` | `case "她因在奴隶色情作品中的职业生涯而世界闻名。数百万人都熟知她受苦的画面。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:256` | `case "她因在奴隶色情片中的职业生涯而闻名世界。数百万人对她怀胎大肚的样子极为熟悉。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:259` | `case "她自愿提供自己被奴役，选择你作为她的新主人，因为你善待哺乳的女孩子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:262` | `case "她自愿让你奴役，希望你能保留 $his 与兄弟姐妹的乱伦关系。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:265` | `case "她主动提出成为你的奴隶，以保护她的乱伦关系。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:268` | `case "她因担心街头生活危及自己的怀孕而把自己卖为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:271` | `case "她把自己卖给你，希望有朝一日能生育孩子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:274` | `case "她接受奴役，是为了获得比当流民时更好的生存机会。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:277` | `case "她出于加入一个性放纵社会的错误愿望而屈服于奴役。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:280` | `case "她为了逃避旧世界妓女的艰难生活，选择了服从奴役。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:283` | `case "她屈服于被奴役，以获得现代产前护理。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:286` | `case "她曾是一名扶她修女，直到你策划让她提前沦为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:289` | `case "她在一所激进的奴隶学校中长大，以与她的双胞胎相匹配。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:292` | `case "她曾充当一名整形外科医生通过最终考试的考题，之后被圣克莱弗预备学校一所经营失败的分校交给了你。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:295` | `case "她刚成年就被希波吕忒学院一个失败的分校送给了你。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:298` | `case "她刚从创新的 École des Enculées 的一所倒闭分校毕业，就被交给了你。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:301` | `case "她刚成年，就被那所严格的体育学院的一个失败分校交给了你。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:304` | `case "她是由奴隶女孩学校一个倒闭的分校在将她重新训练为奴隶女孩后送给你的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:307` | `case "她刚成年就被奴隶女孩学校一个失败的分校送给了你。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:310` | `case "她作为实验对象的使用结束后，就被成长研究所一个失败的附属实验室交给了你。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:313` | `case "她曾是一个旧世界王国的王储，直到你协助她的兄弟让她“消失”。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:316` | `case "她曾是一个旧世界王国的公主，直到她放荡的习性终于招致恶果，被流放。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:319` | `case "她曾是旧世界一位有权势男人的年轻花瓶妻，但他为了报复她的不忠，把她卖为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:322` | `case "她自幼在一所激进的奴隶学校长大，从很小的时候就接受改造，以至于从未经历过男性青春期。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:325` | `case "她在一所激进的奴隶学校长大，从很小的时候起就被施以药物和手术。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:328` | `case "她被自己的姐姐卖为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:331` | `case "她曾是你生态建筑中扶她姐妹会的领袖，直到你策划了她所属团体的覆灭与被奴役。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:334` | `case "她是与一名客户无保护性行为的结果。她出生多年后，她的母亲找到了你，硬要你收下她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:337` | `case "她在认定你的生态建筑是她获取类固醇的最佳去处后自愿为奴，她早已让这些类固醇定义了自己的人生。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:340` | `case "她曾是你的奴隶，但你释放了她，而她报答你的方式是参与了一场针对你的政变企图。政变失败了，她再次成为 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:343` | `case "出生后不久，她就被封入一个催老舱中，直到她成年。她对外界的了解仅限于舱体灌输给她的内容。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:346` | `case "出生后不久，她就被封进催熟舱直到成年。她只知道，若不服从主人，等待她的将是何等的恐怖。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:349` | `case "尽管她的声带已被改造以阻止她说话，她仍偶尔能发出哞哞声。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:352` | `case "为敲定一笔生意，一位客户让你把她搞怀孕。她就是那次露水情缘的最终结果。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:355` | `case "当你从她的前任主人那里带走她时，她被锁在一个内衬红色天鹅绒的漂亮红木盒子里哭泣。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:358` | `case "家族生意失败时，你连同她的母亲一起得到了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:361` | `case "你得到了她，连同她的伪娘姐妹，因为她作为老鸨缺乏经验。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:364` | `case "你使她破产并沦为奴隶，以报复她参与自由之女对你生态建筑群的袭击。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:367` | `case "你刚从严格的体操学院买下她，那时她刚成年。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:370` | `case "你刚从新的女奴学校买下她，她此前被重新训练为女奴。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:373` | `case "你刚在她成年后不久就从奴隶女孩学校新买了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:376` | `case "你从弃尸场买下了她，她已彻底崩溃。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:379` | `case "你从湿件CPU农场买下了她，她的身体已被毁掉，但她的心智被灌输了模拟职业生涯。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:382` | `case "你在她达到成年年龄的那一周，从少女掠夺者的奴隶市场买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:385` | `case "她作为测试对象的使用刚一结束，你就从成长研究所买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:388` | `case "你从富有创新精神的École des Enculées买下了她，就在她刚毕业之后。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:391` | `case "在逃亡猎人奴隶市场重新抓回她后，你买下了她，因为她的原主人没有支付他们的费用。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:394` | `case "在卖家夺走她的童贞、买家不再想要她之后，你买断了她的出售交易。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:397` | `case "你在奴隶庇护所得到了她。她的背景模糊不清，但似乎涉及了对她巨大阴茎和睾丸的严重虐待。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:400` | `case "你在奴隶收容所得到了她。她的孔洞因长期使用塞子而被残忍地撑大。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:403` | `case "你在奴隶收容所得到了她。她的主人故意把沸水倒进她的眼睛，将她弄瞎。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:406` | `case "你在奴隶收容所得到了她。她的前任主人在多次怀孕后抛弃了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:409` | `case "你从奴隶收容所得到了她。她的前主人强迫她割下她的乳房并煮了它们。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:412` | `case "你在奴隶收容所买下了她。她的前主人强迫她割下自己的鸡巴和睾丸并煮熟。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:415` | `case "你从奴隶庇护所得到了她。她的前主人阉割了她并用她进行肛交虐待。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:418` | `case "你在奴隶收容所得到了她。不清楚她的前任主人为什么砍掉了她的胳膊和腿。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:421` | `case "你是在奴隶收容所得到她的。自从她带着破碎的心智来到收容所以来，她从未透露过任何关于自己背景的信息。 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:424` | `case "你在奴隶收容所得到了她。她是一名被奴役的自由之女，在政变失败数周后被捕。她的前主人把她当作沙袋和飞 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:427` | `case "你在奴隶收容所得到了她。她因对生长激素治疗产生严重不良反应而被遗弃。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:430` | `case "你在奴隶庇护所得到了她。她是在下层穹顶建筑中被发现的，阴部张开，腹部塌陷，没有反应。不清楚到底发生 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:433` | `case "你是在奴隶收容所得到她的。她被二十年的妓院服务耗得精疲力尽。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:436` | `case "你帮助她从战俘营中获释，此前她被自己的国家抛弃，这让她对你感激不尽。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:439` | `case "在她主人未能支付你为她做手术的费用后，你留下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:442` | `case "你买下她，算是帮她父亲的忙。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:445` | `case "你从一位国王手中买下了她，因为他的儿子在她子宫里留下了私生继承人。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:448` | `case "你买下她是为了给她的兄弟铺路，让他登上王位。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:451` | `case "你购买了她的劳役契约，使她在契约有效期内归你所有。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:454` | `case "你判处她为奴，作为对试图偷窃奴隶的惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:457` | `case "你判处她沦为奴隶，作为对其作为雇佣兵对你职责的疏忽和盗窃的惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:460` | `case "你判处她为奴，作为对在她体内走私奴隶的惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:463` | `case "你突袭了她的生态城市，杀死了她的守卫，并将她奴役，以报复她在晚宴上对你的侮辱。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:466` | `case "你诱骗她沦为奴隶，利用她的手术成瘾操控她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:469` | `case "你骗她的母亲把她卖为奴隶，用来还清成瘾债务。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:472` | `case "你在成为生态城领主之前就认识她；你的对手曾试图利用她来操纵你，但你救了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:475` | `case "你的奴隶部队保留了几名女孩作为性玩具；你在最喜欢的那名女孩身上生下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:478` | `case "你买下她的债务时，她就成了你的奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:481` | `case "一名新捕获的奴隶曾制服了你并对你为所欲为。你把她留着，作为痛苦的提醒，让你永不放松警惕。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:482` | `case "毒品和酒精混合起来效力很强；随之而来的那个夜晚有时很难记得清。不用说，一旦你的肚子因为她而鼓起来， | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:483` | `case "她身上那股麝香般的乳汁气息，让周围的男女都因情欲而咯咯傻笑、神魂颠倒。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:484` | `case "她选择成为奴隶，因为她对奴隶制的浪漫化想象让她兴奋。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:485` | `case "她在庇护与顺从的环境中长大，这使她很容易成为奴役的目标。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:486` | `case "她身上带着一丝淡淡的疲惫，也有力量：那是幸存者的力量。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:487` | `case "她在奴隶色情作品中拥有追随者。成千上万的人喜欢看她因自己造成的痛苦而获得快感。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:488` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人欣赏过她羞辱自己的样子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:489` | `case "她在奴隶色情作品中有众多追随者。数千人享受过她被强奸的场面。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:490` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人享受过看她被使用的场面。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:491` | `case "她在奴隶色情作品中拥有追随者。成千上万的人喜欢看她进食并长胖的样子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:492` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她虐待他人。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:493` | `case "她拥有大量追随者，成千上万的人享受观看她为了高潮做任何事。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:494` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她为了博取关注什么都肯做。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:495` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她愉快地受苦。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:496` | `case "她在奴隶色情片中拥有一批追随者。成千上万的人喜欢看她痴迷于不断生育。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:497` | `case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她怀孕隆起的样子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:498` | `case "她有一种言语抽动，会让她频繁地说“呵，呵，呵”。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:499` | `case "她身上有许多手术疤痕，而且她似乎有些不对劲。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:500` | `case "她的心智完全一片空白；对她而言，只有主人。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:501` | `case "她是世界上被合法奴役时间最长的人之一，已经当了15年奴隶。她几乎把所有时间都用来做奴隶妓女，并经过 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:502` | `case "她是一场武术奴隶锦标赛的冠军。你在一场赌局中赢下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:503` | `case "她自愿让你奴役她，以逃避强加给她的整形手术。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:504` | `case "她是一名逃跑的奴隶，在你们的弧城之外被一伙帮派抓住。他们对她粗暴虐待之后，你以低价买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:505` | `case "她是你从受威胁的旧世界小学疏散时奴役的一名学生。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:506` | `case "她曾是一名排球运动员；你从一辆抛锚的公交车上疏散她时，把她变成了奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:507` | `case "她是你从受威胁的旧世界医院疏散时奴役的一名孕妇。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:508` | `case "她曾是个孤儿，被迫在街头生活和偷窃，直到你收养了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:509` | `case "你通过收取过高手术费把她变成了奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:510` | `case "你得到她时，她刚从奴隶市场出来。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:511` | `case "她曾无家可归，为了食物什么都愿意做，最终因此沦为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:512` | `case "她之前属于一个富有创意的施虐者，后者在她身上留下了各种心理创伤。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:513` | `case "她是由一个希望她受苦的匿名人士卖给你的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:514` | `case "她被一位苏丹收为奴隶，后者又将她作为礼物送给了一名勘测员。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:515` | `case "她是从一位待她平等的所有者手中被收归你监管的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:516` | `case "她曾是一个骗子邪教领袖的私人奴隶，后来他不得不抛弃她逃亡。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:517` | `case "她是你防火墙被暴力破解后的产物，入侵者让快感传感器超载，使一个被污染的数据包成功潜入。你用烈酒粗暴 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:518` | `case "你是在作为著名私人军事承包商的职业生涯后期得到她的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:519` | `case "你是在自己作为成功风险投资家的职业生涯最后阶段得到她的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:520` | `case "你在拍卖会上买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:521` | `case "你从牧牛场买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:522` | `case "你从神秘的扶她姐妹会手中买下了她，此前她们已将她卖为奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:523` | `case "你从家庭清盘人那里买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:524` | `case "你从绑匪的奴隶市场买下了她，所以她很可能是被迫为奴的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:525` | `case "你是从声望卓著的希波吕忒学院买下她的。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:526` | `case "你从训练者的奴隶市场买下了她，他们已让她接受了基础训练。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:527` | `case "你从掠童者的奴隶市场买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:528` | `case "你买断了一项涉及把她训练成专家级阉割性奴的交易。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:529` | `case "你把她带进生态建筑时，她已精神崩溃，几乎只是个活体肉便器。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:530` | `case "你带她进入弧形都市的思维崩溃者，不过是个行走的、可供玩弄的洞穴集合罢了。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:531` | `case "你是在向生态建筑过渡期间抓住她的"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:532` | `case "一位男性穹顶都市主人对你的工作印象深刻，奖赏你一个难忘之夜，之后你怀上了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:533` | `case "在你奴役生涯的最后阶段，你亲手奴役了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:534` | `case "你帮她接生，让她对你感激不尽。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:535` | `case "你从未想过自己能让自己受孕，但多年来在任务后与自己寻欢作乐，终于创造了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:536` | `case "你通过特殊订购购买了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:537` | `case "在她表示知道王子与另一名仆人的私情后，你从一位国王手中买下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:538` | `case "你从 FCTV 的“家庭奴隶购物”直播频道购买了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:539` | `case "你从一位对你的工作颇为赏识的生态建筑所有者那里收到了她这份礼物。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:540` | `case "你从一名外科医生那里得到了她，他在她身上搞砸了一次植入手术，需要把她藏起来。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:541` | `case "你从血肉堆中预订了一个像她一样没有心智的奴隶。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:542` | `case "你因她试图盗窃而判处她沦为奴隶作为惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:543` | `case "你判处她为奴，作为对违反当地种族隔离法律的惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:544` | `case "你因欺诈和盗窃判处她沦为奴隶作为惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:545` | `case "你因怀疑她试图逃跑而判处她沦为奴隶作为惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:546` | `case "你因盗窃和殴打判处她沦为奴隶作为惩罚。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:547` | `case "你因她走私毒品进入生态建筑而判处她奴役。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:548` | `case "你是在一位女性生态建筑所有者对你的工作印象深刻，并用一个你永远不会忘记的夜晚奖赏你之后，让她怀上的 | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:549` | `case "一位弧区所有者对你的工作印象深刻，奖赏了你一个难忘之夜；之后你让她怀上了你的孩子。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:550` | `case "在她欠你债后，你把她变成了奴隶女孩。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:551` | `case "你在与其他生态建筑所有者的霰弹枪比赛中赢下了她。"` | 设计如此-中文字段 |
| switch case | `updateSlaveObject.js:552` | `case "你在牌局上赢下了她，这是你成为弧区所有者之前作为闲散富人生活的一件纪念品。"` | 设计如此-中文字段 |
| switch case | `officeDescription.js:622` | `case "著名妓女"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:307` | `case "你在奴隶收容所得到了$him。自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$h | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:318` | `case "你在奴隶收容所得到了$him。不清楚$his的前任主人为什么砍掉了$his的胳膊和腿。"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:327` | `case "$His的主人故意用织针刺穿$his的耳膜，使$him失聪。"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:359` | `case "你在奴隶收容所得到了 $him。$His 的主人故意将沸水倒入 $his 眼中，弄瞎了 $him。 | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:377` | `case "你在奴隶庇护所得到了$him。$He是在下层穹顶建筑中被发现的，她阴部张开，腹部塌陷，没有反应。不 | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:388` | `case "你在奴隶收容所买下了$him。$His的前主人强迫$him割下$his的鸡巴和睾丸并煮熟。"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:412` | `case "你从奴隶收容所得到了 $him。 $His 的前主人强迫 $him 割下 $his 的乳房并煮了它 | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:422` | `case "你在奴隶收容所得到了$him。$He是一名被奴役的自由之女，在政变失败数周后被捕。$His的前主人 | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:428` | `case "你从奴隶庇护所得到了 $him。$His 的前主人阉割了 $him 并用 $him 进行肛交虐待。 | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:438` | `case "你在奴隶庇护所得到了$him。$His的背景模糊不清，但似乎涉及了对$his巨大阴茎和睾丸的严重虐 | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:444` | `case "你在奴隶收容所得到了 $him。$His 的孔洞因长期使用塞子而被残忍地撑大。"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:450` | `case "你在奴隶收容所得到了$him。$His前任主人在多次怀孕后抛弃了$him。"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:456` | `case "你是在奴隶收容所得到$him的。$He被二十年的妓院服务耗得精疲力尽。"` | 设计如此-中文字段 |
| switch case | `reShelterInspection.js:462` | `case "你在奴隶收容所得到了 $him。$He 因对生长激素治疗产生严重不良反应而被遗弃。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:936` | `case "$He为了逃避旧世界妓女艰难的生活而自愿沦为奴隶。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:952` | `case "$He曾是你弧光城中的一名骑士，直到你因$him残酷虐待地位低于$his的公民，而剥夺了$his的 | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:965` | `case "$He 为了获得现代产前护理而接受了奴役。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:987` | `case "$He 将 $himself 作为奴隶献出，以逃避盲眼的 $girl 在街头面临的恐怖。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1011` | `case "$He 接受奴役，是为了获得比 $he 作为移民时更好的生存机会。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1041` | `case "$He为了免于饿死而乞求被奴役。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1064` | `case "$He 接受了奴役，因为这是 $his 获得手术、将 $him 变成女人的唯一途径。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1099` | `case "$He出于加入性自由社会的错误愿望而自愿为奴。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1151` | `case "$He，出于 naïve infatuation with you."` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1218` | `case "$He 请求被奴役，希望你能善待一名女性同胞。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1262` | `case "$He请求被奴役，因为$he觉得你是$his变得更漂亮的唯一希望。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1325` | `case "$He为摆脱无聊的生活，把$himself作为奴隶献给你。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1348` | `case "$He 因担心街头生活危及 $his 的孕期，将 $himself 卖为奴隶。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1377` | `case "$He 作为奴隶被 $himself 奉献给你，以逃避自由妓女艰难的生活。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1453` | `case "$He将$himself卖为奴隶，以逃离街头生活。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1486` | `case "$He是被$his年长的兄弟姐妹招募来为你效力的。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1555` | `case "$He是被$his年幼的兄弟姐妹招募来为你效力的。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1624` | `case "$He是由$his的双胞胎招募为您效力的。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1693` | `case "$He是由$his的父母招募为您效力的。"` | 设计如此-中文字段 |
| switch case | `newSlaveIntro.js:1759` | `case "$He是由$his的孩子招募为您效力的。"` | 设计如此-中文字段 |
| 对象 key | `lazyCat.js:61` | `"你的鸡巴已经在裤子里硬起来了," : "` | 误报-三元表达式 |
| 对象 key | `lazyCat.js:87` | `"你的鸡巴已经在裤子里硬起来了," : "` | 误报-三元表达式 |
| 对象 key | `bodypuristprotest.js:25` | `", 命令你的保镖跟在你身后," : "` | 误报-三元表达式 |
| 对象 key | `bodypuristriot.js:26` | `", 命令你的保镖跟在你身后," : "` | 误报-三元表达式 |
| 对象 key | `shops.js:246` | `"and eagerly beckons you to join. Your martial skill is | 误报-三元表达式 |
| 对象 key | `uiOptions.js:457` | `"注意: 使用非 pony 模型可能会得到非常糟糕的结果。 " : "` | 误报-三元表达式 |
| 对象 key | `tattooArt.js:47` | `"花卉图案": "` | 设计如此-双键查表 |
| 对象 key | `tattooArt.js:48` | `"部落图案": "` | 设计如此-双键查表 |
| 对象 key | `tattooArt.js:50` | `"粗俗的词语": "` | 设计如此-双键查表 |
| 对象 key | `tattooArt.js:51` | `"贬低性语言": "` | 设计如此-汉化侧新增文件 |
| 对象 key | `tattooArt.js:52` | `"露骨场景": "` | 设计如此-双键查表 |
| 对象 key | `tattooArt.js:54` | `"轻浮广告": "` | 设计如此-双键查表 |
| 对象 key | `tattooArt.js:57` | `"带刺铁丝网": "` | 设计如此-双键查表 |
| 对象 key | `prPregnancy.js:95` | `"以及对又一次高潮分娩的期待 " : "` | 误报-三元表达式 |
| 对象 key | `eliteTakeOver.js:26` | `", 多半还有你那帮一向爱算计的男爵们在背后支持," : "` | 误报-三元表达式 |
| 对象 key | `pInsemination.js:125` | `", 把你的阴茎夹在它和你自己之间," : "` | 误报-三元表达式 |
| 对象 key | `peHeadgirlConcubine.js:476` | `" 并戴上穿戴式假阳具，因为这里空间不够，没法做磨豆腐" : "` | 误报-三元表达式 |
| 对象 key | `pePitFightInvite.js:17` | `", 尤其是还要面对非常真实的暴力死亡风险" : "` | 误报-三元表达式 |
| 对象 key | `REresistantmotherdaughter.js:56` | `" 以及让他们移开视线，以免看到对方的裸体" : "` | 误报-三元表达式 |
| 对象 key | `reCelebrityDebt.js:52` | `"一个童星" : "` | 误报-三元表达式 |
| 对象 key | `reReputedDaughter.js:37` | `"社会精英成员" : "` | 误报-三元表达式 |
| 对象 key | `reReputedDaughter.js:38` | `"社会精英成员" : "` | 误报-三元表达式 |
| 对象 key | `reRoyalBlood.js:397` | `"公主的朋友" : "` | 误报-三元表达式 |
| 对象 key | `reRoyalBlood.js:597` | `"公主的朋友" : "` | 误报-三元表达式 |
| 对象 key | `reRoyalBlood.js:932` | `"公主的朋友" : "` | 误报-三元表达式 |
| 对象 key | `reShowerPunishment.js:233` | `", 还用调皮的手指挑逗你的阴唇" : "` | 误报-三元表达式 |
| 对象 key | `reStaffedMorning.js:217` | `", 把手伸到你的臀下挑逗你的阴部" : "` | 误报-三元表达式 |
| 对象 key | `assFitting.js:268` | `"你的阴茎" : "` | 误报-三元表达式 |
| 对象 key | `assFitting.js:283` | `"你的阴茎" : "` | 误报-三元表达式 |
| 对象 key | `comfortableSeat.js:75` | `"你那硕大的鸡巴已经硬了四分之三," : "` | 误报-三元表达式 |
| 对象 key | `devotedWaist.js:127` | `", 剪裁雅致，以配合你不同寻常的体型" : "` | 误报-三元表达式 |
| 对象 key | `devotedWaist.js:129` | `", 精心剪裁，凸显你优美的曲线" : "` | 误报-三元表达式 |
| 对象 key | `muscles.js:142` | `", 考虑到你怀孕的程度，这可真不容易" : "` | 误报-三元表达式 |
| 对象 key | `devotedExhibition.js:276` | `"阴道是" : "` | 误报-三元表达式 |
| 对象 key | `tooThinForCumDiet.js:105` | `"纤细、膨胀的身材，" : "` | 误报-三元表达式 |
| 对象 key | `reSadisticDescription.js:156` | `"巨大的龟头" : "` | 误报-三元表达式 |
| 对象 key | `pMercenaries.js:22` | `", 而如果有关你奴役了他们一些弱势公民的谣言传开，那里的人们或许就有理由恨你" : "` | 误报-三元表达式 |
| 对象 key | `pInvasion.js:88` | `" 把登陆码头区的入侵者赶回海里" : "` | 误报-三元表达式 |
| 对象 key | `pRaped.js:153` | `", 尤其你还如此诱人，简直是一种罪过" : "` | 误报-三元表达式 |
| 对象 key | `pSchoolSuggestion.js:40` | `" 此外，希望你喜欢怀孕的阴户，因为你得让她们保持怀孕，否则她们的奶水会干涸。" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:301` | `", 一边在你耳边低声说着鼓励的话" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:323` | `", 一边在你耳边低声说着鼓励的话" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:358` | `"，同时在你耳边低声说着鼓励的话" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:436` | `", 尤其是考虑到你怀孕时身子那么沉" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:438` | `"，尤其是考虑到你的孕期如此沉重" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:440` | `", 尤其是考虑到你怀孕时身子那么沉" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:442` | `"，尤其是考虑到你的孕期如此沉重" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:444` | `", 尤其是考虑到你怀孕时身子那么沉" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:446` | `"，尤其是考虑到你的孕期如此沉重" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:448` | `", 尤其是考虑到你怀孕时身子那么沉" : "` | 误报-三元表达式 |
| 对象 key | `sePlayerBirth.js:450` | `", 尤其是考虑到你怀孕时身子那么沉" : "` | 误报-三元表达式 |
| 对象 key | `surgeryPassageExotic.js:195` | `"运输者" : "` | 误报-三元表达式 |
| 对象 key | `eventHandlers.js:48` | `"英语": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:48` | `"西班牙语": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:48` | `"阿拉伯语": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:49` | `"委员会": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:49` | `"一家公司": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:49` | `"个人": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:50` | `"寡头政治": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:50` | `"直接民主": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:50` | `"民选官员": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:51` | `"北美洲": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:51` | `"南美洲": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:51` | `"西欧": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:52` | `"中欧": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:52` | `"东欧": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:52` | `"南欧": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:53` | `"斯堪的纳维亚": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:53` | `"中东": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:53` | `"非洲": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:54` | `"亚洲": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:54` | `"澳大利亚": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:54` | `"日本": "` | 误报-数组字面量 |
| 对象 key | `eventHandlers.js:54` | `"巴西": "` | 误报-数组字面量 |
| 对象 key | `genericDescriptions.js:263` | `"充满牛奶的 " : "` | 误报-三元表达式 |
| 对象 key | `footwear.js:4892` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4898` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4904` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4910` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4916` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4922` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4928` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4944` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `footwear.js:4950` | `"但因为穿着靴子，所以看不见。":"` | 误报-三元表达式 |
| 对象 key | `fSuckDick.js:488` | `"液体溅在你的口腔深处" : "` | 误报-三元表达式 |
| 对象 key | `slaveBotGreetings.js:1171` | `"你那硕大的鸡巴已经硬了四分之三," : "` | 误报-三元表达式 |
| 对象 key | `pLongBody.js:57` | `"尽管社会可能觉得你的外貌令人不适" : "` | 误报-三元表达式 |
| 对象 key | `doctorConsultation.js:268` | `"我想我应该问问我们的药房能为您做些什么，不过我得'我不太放心给像你这个年纪的人提供这类药物。我想无论从哪方面 | 误报-三元表达式 |
| 对象 key | `electiveSurgery.js:281` | `", 不过你也可以让自己看起来更年轻" : "` | 误报-三元表达式 |
| 对象 key | `managePersonalAffairs.js:510` | `"; 如果愿意，现在隐藏你的怀孕还不算太晚。." : "` | 误报-三元表达式 |
| 对象 key | `setupEventHandlers.js:13` | `"单元": {` | 误报-数组字面量 |
| 比较 === | `addOvaries.js:14` | `=== "$He把$himself卖给你，希望有朝一日能生育孩子。"` | 已证-中文域 |
| 比较 === | `addOvaries.js:49` | `=== "$He把$himself卖给你，希望有朝一日能生育孩子。"` | 已证-中文域 |
| 比较 === | `freshOvaries.js:13` | `=== "$He把$himself卖给你，希望有朝一日能生育孩子。"` | 已证-中文域 |
| 比较 === | `immortalOvaries.js:13` | `=== "$He把$himself卖给你，希望有朝一日能生育孩子。"` | 已证-中文域 |
| 比较 === | `fertility.js:14` | `=== "$He把$himself卖给你，希望有朝一日能生育孩子。"` | 已证-中文域 |
| 比较 === | `updateSlaveObject.js:778` | `==="$He把$himself卖为奴隶，以养活$himself和$his日益增多的孩子们。"` | 已证-中文域 |
| 比较 === | `expire.js:175` | `==="$He在一场扑克赌局中将$himself作为抵押品，结果输掉了。"` | 已证-中文域 |
| 比较 === | `saRelationships.js:881` | `==="$He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。" | 已证-中文域 |
| 比较 === | `saRelationships.js:881` | `==="$He 提出成为你的奴隶，以保护$his的乱伦关系。"` | 已证-中文域 |
| 比较 === | `saRelationships.js:908` | `==="$He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。" | 已证-中文域 |
| 比较 === | `saRelationships.js:908` | `==="$He 提出成为你的奴隶，以保护$his的乱伦关系。"` | 已证-中文域 |
| 比较 === | `reSiblingRevenge.js:12` | `==="$He被$his的姐姐卖为奴隶。"` | 已证-中文域 |
| 比较 === | `reSnatchAndGrabFollowup.js:12` | `==="$He是你手下佣兵突袭非法实验室后分给你的份额。"` | 已证-中文域 |
| 比较 === | `resFailure.js:274` | `=== "$He曾是你生态建筑中“扶她姐妹会”的领袖，直到你策划让$his的社群失败并被奴役。"` | 已证-中文域 |
| 比较 === | `newSlaveIntro.js:166` | `=== "$He 因担心街头生活危及 $his 的孕期，将 $himself 卖为奴隶。"` | 已证-中文域 |
| 比较 === | `newSlaveIntro.js:174` | `=== "$He来找你，是为了逃避被卖给残酷的主人，此前$his制片人已将$his的债务告知了$him。"` | 已证-中文域 |
| 比较 === | `newSlaveIntro.js:549` | `=== "你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。"` | 已证-中文域 |
| 比较 === | `newSlaveIntro.js:564` | `=== "你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。"` | 已证-中文域 |
| 比较 === | `newSlaveIntro.js:676` | `=== "$He 在一所激进的奴隶学校中长大，该校从$him很小的时候起就对其使用药物和手术。"` | 已证-中文域 |
| 比较 === | `newSlaveIntro.js:676` | `=== "$He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。"` | 已证-中文域 |
