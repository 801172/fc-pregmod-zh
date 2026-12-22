/**
 * All of the code in this file is legacy. Changing it will likely break old saves, as the patching system still uses it.
 *
 * To create a new patch (BC) see the instructions at the top of `/src/data/patches/patch.js`.
 */

// @ts-nocheck this is legacy, all of it'在实现时是正确的地方存在缺失/错误值。对于1258版本及之前的存档数据结构，这没有问题。而1258之后的存档/新游戏不应't be running this code

/**
 * @deprecated Future cleanup should be handled in `/src/data/patches/patch.js` and `/src/data/verification/zVerify.js`.
 * @param {FC.SlaveState} slave
 * @param {boolean} [genepool=false]
 */
App.Update.Slave = function(slave, genepool = false) {
	slave.career = slave.career || "a slave";
	slave.origin = slave.origin || "";
	const quirks = {};
	App.Data.geneticQuirks.forEach((value, q) => quirks[q] = 0);
	slave.geneticQuirks = Object.assign(clone(quirks), slave.geneticQuirks);

	App.Utils.setNonexistentProperties(slave, {
		earShape: "normal",
		earT: "none",
		earTColor: "hairless",
		earTEffect: "none",
		earTEffectColor: "none",
		horn: "none",
		hornColor: "none",
		tail: "none",
		tailShape: "none",
		tailColor: "none",
		appendages: "none",
		wingsShape: "none",
		appendagesColor: "none",
		hColor: "black",
		hEffect: "none",
		hEffectColor: "none",
		tailEffect: "none",
		tailEffectColor: "none",
		appendagesEffect: "none",
		appendagesEffectColor: "none",
		daughters: 0,
		sisters: 0,
		wombImplant: "none",
		induceLactation: 0,
		weightDirection: 0,
		clone: 0,
		abortionTat: -1,
		birthsTat: -1,
		readyProsthetics: [],
		overrideRace: 0,
		overrideSkin: 0,
		overrideEyeColor: 0,
		overrideHColor: 0,
		overridePubicHColor: 0,
		overrideArmHColor: 0,
		pregControl: "none",
		pregNoticeDefault: "none",
		pregNoticeBypass: false,
	});

	if (slave.prostateImplant !== undefined) {
		if (slave.prostateImplant === 1) {
			slave.prostate = 3;
		}
		delete slave.prostateImplant;
	}
	if (slave.pregGenerator !== undefined) { delete slave.pregGenerator; }
	if (slave.pregAdaptation === undefined) {
		if (slave.physicalAge <= 3) {
			slave.pregAdaptation = 10;
		} else if (slave.physicalAge <= 12 || slave.genes === "XY") {
			slave.pregAdaptation = 20;
		} else if (slave.physicalAge <= 17) {
			slave.pregAdaptation = 30;
		} else {
			slave.pregAdaptation = 50;
		}
	}
	if (slave.pregKnown === undefined) {
		if (slave.preg > 0) {
			slave.pregKnown = 1;
		} else {
			slave.pregKnown = 0;
		}
	}
	if (slave.pregWeek === undefined) {
		if (slave.preg > 0) {
			slave.pregWeek = slave.preg;
		} else {
			slave.pregWeek = 0;
		}
	}
	if (slave.pubertyXX === undefined) {
		if (slave.physicalAge >= slave.pubertyAgeXX) {
			slave.pubertyXX = 1;
			slave.fertKnown = 1;
		} else {
			slave.pubertyXX = 0;
			slave.fertKnown = 0;
		}
	}
	if (slave.pubertyXY === undefined) {
		if (slave.physicalAge >= slave.pubertyAgeXY) {
			slave.pubertyXY = 1;
		} else {
			slave.pubertyXY = 0;
		}
	}
	if (slave.genetics !== undefined) { delete slave.genetics; }
	slave.geneMods = Object.assign({
		NCS: 0, rapidCellGrowth: 0, immortality: 0, flavoring: 0, aggressiveSperm: 0, livestock: 0, progenitor: 0
	}, slave.geneMods);
	if (slave.inducedNCS !== undefined) {
		slave.geneMods.NCS = slave.inducedNCS;
		delete slave.inducedNCS;
	}
	if (slave.geneMods.bioEngineeredMilkFlavoring !== undefined) {
		delete slave.geneMods.bioEngineeredMilkFlavoring;
	}
	if (slave.milkFlavor === undefined) { slave.milkFlavor = "none"; }
	if (slave.PCSlutContacts !== undefined) { delete slave.PCSlutContacts; }
	if (slave.superfetation !== undefined) { delete slave.superfetation; }
	if (slave.lactationDuration === undefined) {
		if (slave.lactation === 0) {
			slave.lactationDuration = 0;
		} else {
			slave.lactationDuration = 2;
		}
	}

	/**
	 * Takes a string with a baked in pronoun ("她的母亲向她提议") and returns it with SC variable pronouns("$His 的母亲提供了 $him")
	 * @param {string} slavetext
	 * @returns {string}
	 */
	function pronounReplacer(slavetext) {
		switch (slavetext) {
			case "在她短暂但非常有前途的奴隶赛车生涯之后——期间她以处女之身完成了几场比赛——许多人仍深情地记得曾幻想占有她。":
				slavetext = "在$his短暂但非常有前途的奴隶赛车生涯之后——期间$he以处女之身完成了几场比赛——许多人仍深情地记得曾幻想占有$him.";
				break;
			case "她全身纹有详细的动脉图，再加上白化症，使她呈现出一种近乎半透明的质感。":
				slavetext = "$His的整个身体纹着$his动脉的详细地图，再加上$his的白化症，使$him呈现出一种近乎半透明的质感。";
				break;
			case "她的丈夫为了逃债把她卖为奴隶。":
				slavetext = "$His丈夫为了逃债把$him卖为奴隶。";
				break;
			case "她的母亲把她献给你，作为收留她的激励。":
				slavetext = "$His 的母亲把 $him 献给你，作为收留他们的激励。";
				break;
			case "她那张容易辨认的脸表明她是一个被推翻的王室后裔。":
				slavetext = "$His那易于辨认的面部印记表明$him是被推翻的王室后裔。";
				break;
			case "许多人记得她是因为在奴隶女孩比赛中，她将她的阴茎插入了无数被抓住的跑者的阴道中。":
				slavetext = "许多人记得$him是因为在奴隶女孩比赛中，$he在抓住她们后将$his的阴茎插入了无数跑者的阴道中。";
				break;
			case "在她的制作人告知她债务后，她来找你是为了逃避被卖给一个残忍的主人。":
				slavetext = "$He来找你，是为了逃避被卖给残酷的主人，此前$his制片人已将$his的债务告知了$him。";
				break;
			case "她出身富贵世家，为了满足自己对奴隶制度的痴迷而把自己卖为奴隶，并相信家人之后会把她赎回去。":
				slavetext = "$He出身于老钱家族，为了满足$his对这种做法的痴迷而把$himself卖为奴隶，并相信$his家族之后会把$him赎出奴隶身份。";
				break;
			case "她在奴隶色情作品中拥有追随者。成千上万的人喜欢看她无视自身快感的样子。":
				slavetext = "$He在奴隶色情作品中拥有拥趸。成千上万的人喜欢看$him无视$his自己的快感。";
				break;
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她全心投入地取悦伴侣。":
				slavetext = "$He在奴隶色情作品中拥有拥趸。成千上万的人喜欢看$him将$himself奉献给$his伴侣们的快感。";
				break;
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人乐于看她为了屁股里塞进一根鸡巴而什么都肯做。":
				slavetext = "$He在奴隶色情片领域有一批追随者。成千上万的人都喜欢看$him为了能让一根鸡巴插进$his的屁股而做任何事。";
				break;
			case "她右手手背上有一道小疤痕。那是在参加全国剑道锦标赛决赛时受的伤，她决定保留这道疤，用来提醒自己曾取得的成就。":
				slavetext = "$He在$his右手手背上有一道小疤痕。$He在全国剑道锦标赛决赛中受伤，并决定保留这道疤痕，以提醒$him铭记$his的成就。";
				break;
			case "她体内植入了 GPS 追踪器，以防她跟踪漂亮女孩的癖好失控时能找到她。":
				slavetext = "$He体内植入了GPS追踪器，以便在$his跟踪漂亮女孩的习性压过$him.时找到$him。";
				break;
			case "她背部有巨大的C形夹穿刺，可以让她充当家具，而且她拥有一个真正巨大的阴道。":
				slavetext = "$He 的 $his 背部有巨大的 C 型夹钳穿刺，使 $him 能够充当家具，并且还有一个真正巨大的阴道。";
				break;
			case "她背上刺着数字，记录着你怀她时她父亲射在你体内的次数。":
				slavetext = "$He把$his的父亲在你怀着$him时内射你的次数纹在了$his的背上。";
				break;
			case "她是一位著名的自由城市妓女，可以取悦任何人。":
				slavetext = "$He 是自由之城中著名的妓女，可以取悦任何人。";
				break;
			case "她是一位著名的自由城市妓女，而且价格高昂。":
				slavetext = "$He 是自由之城中著名的妓女，价格昂贵。";
				break;
			case "她是由“牛场”在当地一个经营失败的牧场送给你的珍贵奶牛。":
				slavetext = "$He 是当地一个经营失败的养牛场赠予你的一头珍贵奶牛。";
				break;
			case "她是一名被奴役的自由之女。":
				slavetext = "$He 是被奴役的自由之女。";
				break;
			case "她是一个反奴隶制极端组织的被奴役成员。":
				slavetext = "$He 是一个反奴隶制极端组织的被奴役成员。";
				break;
			case "她因作为繁育者赢得最佳展示奖而被人铭记。":
				slavetext = "$He 因作为繁育者赢得全场最佳而为人铭记。";
				break;
			case "她因作为榨精者赢得最佳展示奖而被人铭记。":
				slavetext = "$He 因在榨精比赛中赢得全场最佳而被人铭记。";
				break;
			case "她因作为奶牛赢得最佳展示奖而被人铭记。":
				slavetext = "$He 因作为奶牛赢得最佳展品而被人铭记。";
				break;
			case "她是一位富有旧世界商人的被宠坏的女儿。许多人愿意出高价利用她来败坏她父亲和家族的名声。":
				slavetext = "$He是一位旧世界富商的娇纵$daughter。许多人愿意出高价利用$him来败坏$his父亲和家族的名声。";
				break;
			case "她因在奴隶色情作品中的职业生涯而广为人知。她的众多粉丝爱看她虐待他人。":
				slavetext = "$He 因$his在奴隶色情作品中的职业生涯而广为人知。$His 许多粉丝热衷于看到$him虐待他人。";
				break;
			case "她因在奴隶色情产业中的职业生涯而广为人知。她的许多粉丝都享受看到她被强奸的场面。":
				slavetext = "$He因在$his的奴隶色情产业生涯而广为人知。$His许多粉丝都享受看到$him被强奸的场面。";
				break;
			case "她因在奴隶色情作品中的职业生涯而广为人知。她的众多粉丝爱看她被人使用。":
				slavetext = "$He 因$his在奴隶色情作品中的职业生涯而广为人知。$His 许多粉丝热衷于看到$him被人使用。";
				break;
			case "她因奴隶色情片生涯而闻名。她的众多粉丝津津乐道于她克制自己快感的样子。":
				slavetext = "$He因$his在奴隶色情片中的生涯而闻名。$His许多粉丝乐于看到$him拒绝给$himself快感。";
				break;
			case "她因在奴隶色情片中出演而闻名。她的众多粉丝喜欢看她为了有一根鸡巴插进屁股而愿意做任何事的样子。":
				slavetext = "$He因$his在奴隶色情片中的职业生涯而闻名。$His许多粉丝喜欢看$him为了有根鸡巴插进$his的屁股而做任何事。";
				break;
			case "她因在奴隶色情片中的职业生涯而小有名气。她的众多粉丝津津乐道于她为博关注而做的任何事。":
				slavetext = "$He因$his在奴隶色情片中的职业生涯而闻名。$His许多粉丝乐于看到$him为了博取关注而做出任何事。";
				break;
			case "她因在奴隶色情片中的职业生涯而闻名。她的许多粉丝都享受看到她为了 cum 做任何事情。":
				slavetext = "$He 因其在奴隶色情产业中的 $his 职业生涯而广为人知。 $His 许多粉丝都热衷于看到 $him 为了射精而做任何事情。";
				break;
			case "她因在奴隶色情作品中的职业生涯而闻名。她的许多粉丝喜欢看她因自己造成的痛苦而获得快感。":
				slavetext = "$He 因 $his 在奴隶色情片行业的职业生涯而广为人知。$His 许多粉丝津津乐道于看到 $him 因 $he 造成的痛苦而获得快感。";
				break;
			case "她因奴隶色情片生涯而闻名。她的众多粉丝津津乐道于她怀孕隆起的模样。":
				slavetext = "$He因$his在奴隶色情作品中的职业生涯而闻名。$His许多粉丝喜爱看到$him怀有身孕的样子。";
				break;
			case "她因在奴隶色情产业中的职业生涯而世界闻名。数以百万计的人对她的被强奸场景非常熟悉。":
				slavetext = "$He 因 $his 在奴隶色情产业中的职业生涯而世界闻名。数百万人对 $him 被强奸的场景都非常熟悉。";
				break;
			case "她因在奴隶色情片中的职业生涯而闻名世界。数百万人对她压抑自己快感的样子极为熟悉。":
				slavetext = "$He因$his在奴隶色情片中的职业生涯而世界闻名。数百万人对$him不让$himself获得快感的景象十分熟悉。";
				break;
			case "她因在奴隶色情行业中的职业生涯而闻名世界。数百万人对她为博取关注而做任何事的画面都无比熟悉。":
				slavetext = "$He因$his的奴隶色情生涯而闻名世界。数百万人都对$him为了博取关注什么都做得出来的样子非常熟悉。";
				break;
			case "她因在奴隶色情片中的职业生涯而世界闻名。数以百万计的人对她的形象非常熟悉，她为了精液做任何事情。":
				slavetext = "$He 因 $his 在奴隶色情产业中的职业生涯而世界闻名。数百万人对 $him 为了射精而做任何事的场景都非常熟悉。";
				break;
			case "她因奴隶色情片生涯而世界闻名。数百万人对她交合中的模样熟悉得不能再熟悉。":
				slavetext = "$He因$his在奴隶色情作品中的职业生涯而世界闻名。数百万人对$him交媾中的景象了如指掌。";
				break;
			case "她因在奴隶色情作品中的职业生涯而世界闻名。数百万人都熟知她受苦的画面。":
				slavetext = "$He 因$his在奴隶色情作品中的职业生涯而世界闻名。数百万人对$him受苦的景象极为熟悉。";
				break;
			case "她因在奴隶色情片中的职业生涯而闻名世界。数百万人对她怀胎大肚的样子极为熟悉。":
				slavetext = "$He因$his在奴隶色情片中的职业生涯而世界闻名。数百万人对$him怀有身孕、腹部隆起的模样十分熟悉。";
				break;
			case "她自愿提供自己被奴役，选择你作为她的新主人，因为你善待哺乳的女孩子。":
				slavetext = "$He 提供 $himself 作为自愿奴役的选项，选择你作为 $his 的新主人，因为你善待哺乳期女孩。";
				break;
			case "她自愿让你奴役，希望你能保留 $his 与兄弟姐妹的乱伦关系。":
				slavetext = "$He 将 $himself 献给你为奴，希望你能保全 $his 与 $his 兄弟姐妹的乱伦关系。";
				break;
			case "她主动提出成为你的奴隶，以保护她的乱伦关系。":
				slavetext = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
				break;
			case "她因担心街头生活危及自己的怀孕而把自己卖为奴隶。":
				slavetext = "$He 因担心街头生活危及 $his 的孕期，将 $himself 卖为奴隶。";
				break;
			case "她把自己卖给你，希望有朝一日能生育孩子。":
				slavetext = "$He把$himself卖给你，希望有朝一日能生育孩子。";
				break;
			case "她接受奴役，是为了获得比当流民时更好的生存机会。":
				slavetext = "$He 接受奴役，是为了获得比 $he 作为移民时更好的生存机会。";
				break;
			case "她出于加入一个性放纵社会的错误愿望而屈服于奴役。":
				slavetext = "$He出于加入性自由社会的错误愿望而自愿为奴。";
				break;
			case "她为了逃避旧世界妓女的艰难生活，选择了服从奴役。":
				slavetext = "$He为了逃避旧世界妓女艰难的生活而自愿沦为奴隶。";
				break;
			case "她屈服于被奴役，以获得现代产前护理。":
				slavetext = "$He 为了获得现代产前护理而接受了奴役。";
				break;
			case "她曾是一名扶她修女，直到你策划让她提前沦为奴隶。":
				slavetext = "$He曾是一名扶她修女，直到你策划让$his被提前奴役。";
				break;
			case "她在一所激进的奴隶学校中长大，以与她的双胞胎相匹配。":
				slavetext = "$He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。";
				break;
			case "她曾充当一名整形外科医生通过最终考试的考题，之后被圣克莱弗预备学校一所经营失败的分校交给了你。":
				slavetext = "$He 是由圣克莱弗预备学校一所失败的分校交给您的，此前 $he 被用作一名整形外科医生的及格毕业考试对象。";
				break;
			case "她刚成年就被希波吕忒学院一个失败的分校送给了你。":
				slavetext = "$He 是希波吕忒学院一所倒闭的分校在 $his 刚成年后交给你的。";
				break;
			case "她刚从创新的 École des Enculées 的一所倒闭分校毕业，就被交给了你。":
				slavetext = "$He是在$his毕业后，由富有创新精神的埃科勒·德斯·安库勒斯的一所失败分校交给你的。";
				break;
			case "她刚成年，就被那所严格的体育学院的一个失败分校交给了你。":
				slavetext = "$He是由严格的文理中学—学院一个失败的分校在$his成年后送给你的。";
				break;
			case "她是由奴隶女孩学校一个倒闭的分校在将她重新训练为奴隶女孩后送给你的。":
				slavetext = "$He是由奴隶女孩学校一个失败的分校交给你的，此前$he被重新训练成了奴隶$girl。。";
				break;
			case "她刚成年就被奴隶女孩学校一个失败的分校送给了你。":
				slavetext = "$He 是在 $his 刚成年后不久，由奴隶女孩学校一个失败的分校交给你的。";
				break;
			case "她作为实验对象的使用结束后，就被成长研究所一个失败的附属实验室交给了你。":
				slavetext = "$He是在$his作为测试对象的使用结束后，由生长研究所一家失败的附属实验室交给你的。";
				break;
			case "她曾是一个旧世界王国的王储，直到你协助她的兄弟让她“消失”。":
				slavetext = "$He曾是一个旧世界王国的王储，直到你协助$his兄弟让$him‘消失’。";
				break;
			case "她曾是一个旧世界王国的公主，直到她放荡的习性终于招致恶果，被流放。":
				slavetext = "$He曾是旧世界一个王国的公主，直到$his的放荡习惯让$him自食其果，$he被流放。";
				break;
			case "她曾是旧世界一位有权势男人的年轻花瓶妻，但他为了报复她的不忠，把她卖为奴隶。":
				slavetext = "$He曾是旧世界中一位有权势男人的年轻花瓶$wife，但他为了报复$his的不忠，把$him卖为奴隶。";
				break;
			case "她自幼在一所激进的奴隶学校长大，从很小的时候就接受改造，以至于从未经历过男性青春期。":
				slavetext = "$He在一所激进的奴隶学校长大，从很小的时候起就受到$him的调教，以至于$he从未经历过男性青春期。";
				break;
			case "她在一所激进的奴隶学校长大，从很小的时候起就被施以药物和手术。":
				slavetext = "$He 在一所激进的奴隶学校中长大，该校从$him很小的时候起就对其使用药物和手术。";
				break;
			case "她被自己的姐姐卖为奴隶。":
				slavetext = "$He被$his的姐姐卖为奴隶。";
				break;
			case "她曾是你生态建筑中扶她姐妹会的领袖，直到你策划了她所属团体的覆灭与被奴役。":
				slavetext = "$He曾是你生态建筑中“扶她姐妹会”的领袖，直到你策划让$his的社群失败并被奴役。";
				break;
			case "她是与一名客户无保护性行为的结果。她出生多年后，她的母亲找到了你，硬要你收下她。":
				slavetext = "$He是你与一名客户发生无保护性行为的结果。$His母亲在$his出生数年后找到你，强迫你接受$him。";
				break;
			case "她在认定你的生态建筑是她获取类固醇的最佳去处后自愿为奴，她早已让这些类固醇定义了自己的人生。":
				slavetext = "$He在$he认定你的生态建筑是$him获取类固醇的最佳去处后自愿成为奴隶；$he曾允许这些类固醇定义$his的人生。";
				break;
			case "她曾是你的奴隶，但你释放了她，而她报答你的方式是参与了一场针对你的政变企图。政变失败了，她再次成为你的财产。":
				slavetext = "$He曾是你的奴隶，但你释放了$him，而$he却以参与针对你的政变企图来回报。政变失败了，$he再次成为你的所有物。";
				break;
			case "出生后不久，她就被封入一个催老舱中，直到她成年。她对外界的了解仅限于舱体灌输给她的内容。":
				slavetext = "出生后不久，$he就被封入一个催老舱中，直到$he成年。$He对外界的了解仅限于舱体灌输给$him的内容。";
				break;
			case "出生后不久，她就被封进催熟舱直到成年。她只知道，若不服从主人，等待她的将是何等的恐怖。":
				slavetext = "出生后不久，$he 就被封进催熟舱直到 $he 成年。$He 只知道，如果 $he 不服从 $his 主人，等待 $him 的将是何等的恐怖。";
				break;
			case "尽管她的声带已被改造以阻止她说话，她仍偶尔能发出哞哞声。":
				slavetext = "尽管$his的声带已被改造以阻止$him说话，$he仍偶尔能发出哞哞声。";
				break;
			case "为敲定一笔生意，一位客户让你把她搞怀孕。她就是那次露水情缘的最终结果。":
				slavetext = "为敲定一笔生意，一位客户让你把她搞怀孕。$He就是那次露水情缘的最终结果。";
				break;
			case "当你从她的前任主人那里带走她时，她被锁在一个内衬红色天鹅绒的漂亮红木盒子里哭泣。":
				slavetext = "当你从$his前任主人那里带走$him时，$he被锁在一个内衬红色天鹅绒的漂亮红木盒子里哭泣。";
				break;
			case "家族生意失败时，你连同她的母亲一起得到了她。":
				slavetext = "家族生意失败时，你连同$his的母亲一起获得了$him。";
				break;
			case "你得到了她，连同她的伪娘姐妹，因为她作为老鸨缺乏经验。":
				slavetext = "你得到了$him，连同$his的伪娘姐妹，因为$his作为老鸨缺乏经验。";
				break;
			case "你使她破产并沦为奴隶，以报复她参与自由之女对你生态建筑群的袭击。":
				slavetext = "你使 $him 破产并沦为奴隶，以报复 $his 参与自由之女对你生态建筑群的袭击。";
				break;
			case "你刚从严格的体操学院买下她，那时她刚成年。":
				slavetext = "你刚从严格的体操学院买下$him，当时$his刚成年。";
				break;
			case "你刚从新的女奴学校买下她，她此前被重新训练为女奴。":
				slavetext = "你刚从新的女奴学校买下$him，$he此前被重新训练为奴隶$girl。";
				break;
			case "你刚在她成年后不久就从奴隶女孩学校新买了她。":
				slavetext = "你刚在$his成年后不久就从奴隶女孩学校新买了$him。";
				break;
			case "你从弃尸场买下了她，她已彻底崩溃。":
				slavetext = "你从弃尸场买下了$him，她已彻底崩溃。";
				break;
			case "你从湿件CPU农场买下了她，她的身体已被毁掉，但她的心智被灌输了模拟职业生涯。":
				slavetext = "你从湿件CPU农场买下了$him，$his的身体已被毁掉，但$his的心智被灌输了模拟职业生涯。";
				break;
			case "你在她达到成年年龄的那一周，从少女掠夺者的奴隶市场买下了她。":
				slavetext = "你在$he达到$his成年的那一周，从$girl掠夺者的奴隶市场买下了$him。";
				break;
			case "她作为测试对象的使用刚一结束，你就从成长研究所买下了她。":
				slavetext = "在$his作为测试对象的使用结束后，你立刻从成长研究所买下了$him。";
				break;
			case "你从富有创新精神的École des Enculées买下了她，就在她刚毕业之后。":
				slavetext = "你在$his刚毕业后就从富有创新精神的École des Enculées买下了$him。";
				break;
			case "在逃亡猎人奴隶市场重新抓回她后，你买下了她，因为她的原主人没有支付他们的费用。":
				slavetext = "在逃亡猎人奴隶市场重新抓回$him后，你买下了$him，因为$his原主人没有支付他们的费用。";
				break;
			case "在卖家夺走她的童贞、买家不再想要她之后，你买断了她的出售交易。":
				slavetext = "在卖家夺走$his的童贞、买家不再想要$him.之后，你出钱买断了$his的出售交易。";
				break;
			case "你在奴隶庇护所得到了她。她的背景模糊不清，但似乎涉及了对她巨大阴茎和睾丸的严重虐待。":
				slavetext = "你在奴隶庇护所得到了$him。$His的背景模糊不清，但似乎涉及了对$his巨大阴茎和睾丸的严重虐待。";
				break;
			case "你在奴隶收容所得到了她。她的孔洞因长期使用塞子而被残忍地撑大。":
				slavetext = "你在奴隶收容所得到了 $him。$His 的孔洞因长期使用塞子而被残忍地撑大。";
				break;
			case "你在奴隶收容所得到了她。她的主人故意把沸水倒进她的眼睛，将她弄瞎。":
				slavetext = "你在奴隶收容所得到了 $him。$His 的主人故意将沸水倒入 $his 眼中，弄瞎了 $him。";
				break;
			case "你在奴隶收容所得到了她。她的前任主人在多次怀孕后抛弃了她。":
				slavetext = "你在奴隶收容所得到了$him。$His前任主人在多次怀孕后抛弃了$him。";
				break;
			case "你从奴隶收容所得到了她。她的前主人强迫她割下她的乳房并煮了它们。":
				slavetext = "你从奴隶收容所得到了 $him。 $His 的前主人强迫 $him 割下 $his 的乳房并煮了它们。";
				break;
			case "你在奴隶收容所买下了她。她的前主人强迫她割下自己的鸡巴和睾丸并煮熟。":
				slavetext = "你在奴隶收容所买下了$him。$His的前主人强迫$him割下$his的鸡巴和睾丸并煮熟。";
				break;
			case "你从奴隶庇护所得到了她。她的前主人阉割了她并用她进行肛交虐待。":
				slavetext = "你从奴隶庇护所得到了 $him。$His 的前主人阉割了 $him 并用 $him 进行肛交虐待。";
				break;
			case "你在奴隶收容所得到了她。不清楚她的前任主人为什么砍掉了她的胳膊和腿。":
				slavetext = "你在奴隶收容所得到了$him。不清楚$his的前任主人为什么砍掉了$his的胳膊和腿。";
				break;
			case "你是在奴隶收容所得到她的。自从她带着破碎的心智来到收容所以来，她从未透露过任何关于自己背景的信息。":
				slavetext = "你在奴隶收容所得到了$him。自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$his背景的信息。";
				break;
			case "你在奴隶收容所得到了她。她是一名被奴役的自由之女，在政变失败数周后被捕。她的前主人把她当作沙袋和飞镖靶，之后玩腻了她，便在她全身刺满淫秽字样，然后把她扔掉了。":
				slavetext = "你在奴隶收容所得到了$him。$He是一名被奴役的自由之女，在政变失败数周后被捕。$His的前主人把$him当作沙袋和飞镖靶，之后玩腻了$him，便在$his全身刺满淫秽字样，然后把$him扔掉了。";
				break;
			case "你在奴隶收容所得到了她。她因对生长激素治疗产生严重不良反应而被遗弃。":
				slavetext = "你在奴隶收容所得到了 $him。$He 因对生长激素治疗产生严重不良反应而被遗弃。";
				break;
			case "你在奴隶庇护所得到了她。她是在下层穹顶建筑中被发现的，阴部张开，腹部塌陷，没有反应。不清楚到底发生了什么到她身上。":
				slavetext = "你在奴隶庇护所得到了$him。$He是在下层穹顶建筑中被发现的，她阴部张开，腹部塌陷，没有反应。不清楚到底发生了什么到$him.";
				break;
			case "你是在奴隶收容所得到她的。她被二十年的妓院服务耗得精疲力尽。":
				slavetext = "你是在奴隶收容所得到$him的。$He被二十年的妓院服务耗得精疲力尽。";
				break;
			case "你帮助她从战俘营中获释，此前她被自己的国家抛弃，这让她对你感激不尽。":
				slavetext = "你帮助$him从战俘营中获释，此前$him被$his国抛弃，这让$him对你感激不尽。";
				break;
			case "在她主人未能支付你为她做手术的费用后，你留下了她。":
				slavetext = "在$his的主人未能支付你为$him.做手术的费用后，你留下了$him";
				break;
			case "你买下她，算是帮她父亲的忙。":
				slavetext = "你买下$him，算是帮$his父亲的忙。";
				break;
			case "你从一位国王手中买下了她，因为他的儿子在她子宫里留下了私生继承人。":
				slavetext = "你从一位国王手中买下了$him，因为他的儿子在$his子宫里留下了私生继承人。";
				break;
			case "你买下她是为了给她的兄弟铺路，让他登上王位。":
				slavetext = "你买下$him是为了给$his的兄弟铺路，让他登上王位。";
				break;
			case "你购买了她的劳役契约，使她在契约有效期内归你所有。":
				slavetext = "你买下了$his的劳役契约，使$him在契约有效期内归你所有。";
				break;
			case "你判处她为奴，作为对试图偷窃奴隶的惩罚。":
				slavetext = "你判处 $him 为奴，作为对试图偷窃奴隶的惩罚。";
				break;
			case "你判处她沦为奴隶，作为对其作为雇佣兵对你职责的疏忽和盗窃的惩罚。":
				slavetext = "你判处 $him 为奴，作为对其作为雇佣兵时对 $his 职责的疏忽以及盗窃行为的惩罚。";
				break;
			case "你判处她为奴，作为对在她体内走私奴隶的惩罚。":
				slavetext = "你判处 $him 为奴，作为对在 $his 身体内走私奴隶的惩罚。";
				break;
			case "你突袭了她的生态城市，杀死了她的守卫，并将她奴役，以报复她在晚宴上对你的侮辱。":
				slavetext = "你突袭了 $his 的生态城市，杀死了 $his 的守卫，并奴役了 $him，以报复其在晚宴上对你的侮辱。";
				break;
			case "你诱骗她沦为奴隶，利用她的手术成瘾操控她。":
				slavetext = "你诱骗$him沦为奴隶，利用$his的手术成瘾操控$him。";
				break;
			case "你骗她的母亲把她卖为奴隶，用来还清成瘾债务。":
				slavetext = "你骗 $his 的母亲把 $him 卖为奴隶，用来还清成瘾债务。";
				break;
			case "你在成为生态城领主之前就认识她；你的对手曾试图利用她来操纵你，但你救了她。":
				slavetext = "你在成为生态城领主之前就认识 $him；你的对手曾试图利用 $him 来操纵你，但你救出了 $him.";
				break;
			case "你的奴隶部队保留了几名女孩作为性玩具；你在最喜欢的那名女孩身上生下了她。":
				slavetext = "你的奴隶部队保留了几名女孩作为性玩具；你在最喜欢的那名女孩身上生下了 $him。";
				break;
			case "你买下她的债务时，她就成了你的奴隶。":
				slavetext = "$He是在你买下$his债务时被你奴役的。";
				break;
			case "一名新捕获的奴隶曾制服了你并对你为所欲为。你把她留着，作为痛苦的提醒，让你永不放松警惕。":
			case "毒品和酒精混合起来效力很强；随之而来的那个夜晚有时很难记得清。不用说，一旦你的肚子因为她而鼓起来，你就不得不暂时在佣兵团里改做文书工作。":
			case "她身上那股麝香般的乳汁气息，让周围的男女都因情欲而咯咯傻笑、神魂颠倒。":
			case "她选择成为奴隶，因为她对奴隶制的浪漫化想象让她兴奋。":
			case "她在庇护与顺从的环境中长大，这使她很容易成为奴役的目标。":
			case "她身上带着一丝淡淡的疲惫，也有力量：那是幸存者的力量。":
			case "她在奴隶色情作品中拥有追随者。成千上万的人喜欢看她因自己造成的痛苦而获得快感。":
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人欣赏过她羞辱自己的样子。":
			case "她在奴隶色情作品中有众多追随者。数千人享受过她被强奸的场面。":
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人享受过看她被使用的场面。":
			case "她在奴隶色情作品中拥有追随者。成千上万的人喜欢看她进食并长胖的样子。":
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她虐待他人。":
			case "她拥有大量追随者，成千上万的人享受观看她为了高潮做任何事。":
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她为了博取关注什么都肯做。":
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她愉快地受苦。":
			case "她在奴隶色情片中拥有一批追随者。成千上万的人喜欢看她痴迷于不断生育。":
			case "她在奴隶色情作品中拥有一批追随者。成千上万的人喜欢看她怀孕隆起的样子。":
			case "她有一种言语抽动，会让她频繁地说“呵，呵，呵”。":
			case "她身上有许多手术疤痕，而且她似乎有些不对劲。":
			case "她的心智完全一片空白；对她而言，只有主人。":
			case "她是世界上被合法奴役时间最长的人之一，已经当了15年奴隶。她几乎把所有时间都用来做奴隶妓女，并经过大量改造以保持生产力。":
			case "她是一场武术奴隶锦标赛的冠军。你在一场赌局中赢下了她。":
			case "她自愿让你奴役她，以逃避强加给她的整形手术。":
			case "她是一名逃跑的奴隶，在你们的弧城之外被一伙帮派抓住。他们对她粗暴虐待之后，你以低价买下了她。":
			case "她是你从受威胁的旧世界小学疏散时奴役的一名学生。":
			case "她曾是一名排球运动员；你从一辆抛锚的公交车上疏散她时，把她变成了奴隶。":
			case "她是你从受威胁的旧世界医院疏散时奴役的一名孕妇。":
			case "她曾是个孤儿，被迫在街头生活和偷窃，直到你收养了她。":
			case "你通过收取过高手术费把她变成了奴隶。":
			case "你得到她时，她刚从奴隶市场出来。":
			case "她曾无家可归，为了食物什么都愿意做，最终因此沦为奴隶。":
			case "她之前属于一个富有创意的施虐者，后者在她身上留下了各种心理创伤。":
			case "她是由一个希望她受苦的匿名人士卖给你的。":
			case "她被一位苏丹收为奴隶，后者又将她作为礼物送给了一名勘测员。":
			case "她是从一位待她平等的所有者手中被收归你监管的。":
			case "她曾是一个骗子邪教领袖的私人奴隶，后来他不得不抛弃她逃亡。":
			case "她是你防火墙被暴力破解后的产物，入侵者让快感传感器超载，使一个被污染的数据包成功潜入。你用烈酒粗暴地清空了内存与缓存，却完全不清楚是谁将她植入了你的子宫。":
			case "你是在作为著名私人军事承包商的职业生涯后期得到她的。":
			case "你是在自己作为成功风险投资家的职业生涯最后阶段得到她的。":
			case "你在拍卖会上买下了她。":
			case "你从牧牛场买下了她。":
			case "你从神秘的扶她姐妹会手中买下了她，此前她们已将她卖为奴隶。":
			case "你从家庭清盘人那里买下了她。":
			case "你从绑匪的奴隶市场买下了她，所以她很可能是被迫为奴的。":
			case "你是从声望卓著的希波吕忒学院买下她的。":
			case "你从训练者的奴隶市场买下了她，他们已让她接受了基础训练。":
			case "你从掠童者的奴隶市场买下了她。":
			case "你买断了一项涉及把她训练成专家级阉割性奴的交易。":
			case "你把她带进生态建筑时，她已精神崩溃，几乎只是个活体肉便器。":
			case "你带她进入弧形都市的思维崩溃者，不过是个行走的、可供玩弄的洞穴集合罢了。":
			case "你是在向生态建筑过渡期间抓住她的":
			case "一位男性穹顶都市主人对你的工作印象深刻，奖赏你一个难忘之夜，之后你怀上了她。":
			case "在你奴役生涯的最后阶段，你亲手奴役了她。":
			case "你帮她接生，让她对你感激不尽。":
			case "你从未想过自己能让自己受孕，但多年来在任务后与自己寻欢作乐，终于创造了她。":
			case "你通过特殊订购购买了她。":
			case "在她表示知道王子与另一名仆人的私情后，你从一位国王手中买下了她。":
			case "你从 FCTV 的“家庭奴隶购物”直播频道购买了她。":
			case "你从一位对你的工作颇为赏识的生态建筑所有者那里收到了她这份礼物。":
			case "你从一名外科医生那里得到了她，他在她身上搞砸了一次植入手术，需要把她藏起来。":
			case "你从血肉堆中预订了一个像她一样没有心智的奴隶。":
			case "你因她试图盗窃而判处她沦为奴隶作为惩罚。":
			case "你判处她为奴，作为对违反当地种族隔离法律的惩罚。":
			case "你因欺诈和盗窃判处她沦为奴隶作为惩罚。":
			case "你因怀疑她试图逃跑而判处她沦为奴隶作为惩罚。":
			case "你因盗窃和殴打判处她沦为奴隶作为惩罚。":
			case "你因她走私毒品进入生态建筑而判处她奴役。":
			case "你是在一位女性生态建筑所有者对你的工作印象深刻，并用一个你永远不会忘记的夜晚奖赏你之后，让她怀上的。":
			case "一位弧区所有者对你的工作印象深刻，奖赏了你一个难忘之夜；之后你让她怀上了你的孩子。":
			case "在她欠你债后，你把她变成了奴隶女孩。":
			case "你在与其他生态建筑所有者的霰弹枪比赛中赢下了她。":
			case "你在牌局上赢下了她，这是你成为弧区所有者之前作为闲散富人生活的一件纪念品。":
				slavetext = slavetext.replace(/\bherself\b/g, "$himself");
				slavetext = slavetext.replace(/\bHerself\b/g, "$Himself");
				slavetext = slavetext.replace(/\bshe\b/g, "$he");
				slavetext = slavetext.replace(/\bShe\b/g, "$He");
				slavetext = slavetext.replace(/\bher\b/g, "$him");
				slavetext = slavetext.replace(/\bHer\b/g, "$His");
				slavetext = slavetext.replace(/\b girl\b/g, " $girl");
				slavetext = slavetext.replace(/\b woman\b/g, " $woman");
				slavetext = slavetext.replace(/\${2,}/g, '');
				break;
			default:
				if ((slavetext.includes("当时正在为公众服务")) || (slavetext.includes("You bought her from"))) {
					slavetext = slavetext.replace(/\bher\b/g, "$him");
				} else if (((slavetext.includes("Your lurcher")) && (slavetext.includes("coursing"))) || ((slavetext.includes("你的")) && (slavetext.includes("while raiding")))) {
					slavetext = slavetext.replace(/\bher\b/g, "$him");
					slavetext = slavetext.replace(/\bshe\b/g, "$he");
				} else if (slavetext.includes("曾是旧世界一位有权势女人的年轻花瓶丈夫，但她把他卖了")) {
					slavetext = "$He曾是旧世界中一位有权势女人的年轻花瓶丈夫，但她为了报复$his的不忠，把$him卖为奴隶。";
				} else if (slavetext.includes("巨大的阴茎，要成为一个真正独特的奴隶")) {
					slavetext = "$He 尽管 $his 有着巨大的阴茎，仍被当作女孩抚养，以成为真正独特的奴隶。";
				} else if (slavetext.includes("因企图强奸自由女性而被奴役")) {
					slavetext = "你判处$him沦为奴隶，因其试图强奸一名自由女性。";
				} else if (slavetext.includes("因强奸自由女性而被奴役作为惩罚")) {
					slavetext = "你判处 $him 为奴，作为对一名自由女性被强奸的惩罚。";
				} else if (slavetext.includes("获得将$him变成女性的手术的唯一途径")) {
					slavetext = "$He 接受了奴役，因为这是 $his 获得手术、将 $him 变成女人的唯一途径。";
				} else if (slavetext.includes("离婚后被卖为奴隶，以支付她的配偶赡养费")) {
					slavetext = "曾经，$he 是一名生态建筑安保人员，被 $his 老板（也是前妻）引诱染上催情剂成瘾并被女性化；$he 被卖给她当奴隶，以满足她离婚后的配偶赡养费。";
				} else if (slavetext.includes("请求被奴役，希望你能善待一位女性同胞")) {
					slavetext = "$He 请求被奴役，希望你能善待一名女性同胞。";
				} else {
					slavetext = slavetext.replace(/\bherself\b/g, "$himself");
					slavetext = slavetext.replace(/\bHerself\b/g, "$Himself");
					slavetext = slavetext.replace(/\bshe\b/g, "$he");
					slavetext = slavetext.replace(/\bShe\b/g, "$He");
					slavetext = slavetext.replace(/\bher\b/g, "$his");
					slavetext = slavetext.replace(/\bHer\b/g, "$His");
					slavetext = slavetext.replace(/\b girl\b/g, " $girl");
					slavetext = slavetext.replace(/\b woman\b/g, " $woman");
					slavetext = slavetext.replace(/\${2,}/g, '');
				}
				break;
		}
		return slavetext;
	}

	if (slave.reservedChildren !== undefined) { delete slave.reservedChildren; }
	if (slave.origin !== undefined && slave.origin !== "") { slave.origin = pronounReplacer(slave.origin); }
	if (slave.custom !== undefined) {
		if (slave.custom.desc !== undefined && slave.custom.desc !== "") {
			slave.custom.desc = pronounReplacer(slave.custom.desc);
		}
		if (slave.custom.tattoo !== undefined && slave.custom.tattoo !== "") {
			slave.custom.tattoo = pronounReplacer(slave.custom.tattoo);
		}
	}
	if (slave.prestigeDesc !== undefined && slave.prestigeDesc !== 0) { slave.prestigeDesc = pronounReplacer(slave.prestigeDesc); }
	if (slave.pornPrestigeDesc !== undefined && slave.pornPrestigeDesc !== 0) { // This must be defined first, hence the previous line.
		if (V.releaseID < 1050 && slave.prestigeDesc !== undefined && slave.prestigeDesc !== 0) { /* BC absolutely FUCKED this */
			const genre = App.Porn.getGenreByFameName(slave.pornFameType);
			if (jsDef(genre)) {
				if (slave.pornPrestige === 1) {
					slave.pornPrestigeDesc = `$He在奴隶色情作品中有追随者。${genre.prestigeDesc1}`;
				} else if (slave.pornPrestige === 2) {
					slave.pornPrestigeDesc = `$He因$his在奴隶色情业中的职业生涯而广为人知。${genre.prestigeDesc2}`;
				} else if (slave.pornPrestige === 3) {
					slave.pornPrestigeDesc = `$He因$his在奴隶色情业中的职业生涯而举世闻名。${genre.prestigeDesc3}`;
				} else {
					slave.pornPrestigeDesc = 0;
				}
			} else {
				slave.pornPrestigeDesc = 0;
			}
		} else {
			slave.pornPrestigeDesc = pronounReplacer(slave.pornPrestigeDesc);
		}
	}

	if (slave.amp !== undefined) {
		if (slave.amp === 1) {
			slave.arm = {left: null, right: null};
			slave.leg = {left: null, right: null};
		} else {
			const newID = ((slave.amp * -1) + 1);
			slave.arm = {
				left: new App.Entity.LimbState(),
				right: new App.Entity.LimbState()
			};
			slave.leg = {
				left: new App.Entity.LimbState(),
				right: new App.Entity.LimbState()
			};
			slave.arm.left.type = newID;
			slave.arm.right.type = newID;
			slave.leg.left.type = newID;
			slave.leg.right.type = newID;
			/* no need to check partial amputation, since it is not possible to create prior to this */
		}
		delete slave.amp;
		delete slave.missingLegs;
		delete slave.missingArms;
	} else if (slave.arm === undefined) {
		slave.arm = {
			left: new App.Entity.LimbState(),
			right: new App.Entity.LimbState()
		};
		slave.leg = {
			left: new App.Entity.LimbState(),
			right: new App.Entity.LimbState()
		};
	}

	if (hasAnyProstheticLimbs(slave)) {
		slave.PLimb = 1;
		if (getLimbCount(slave, 6) > 0) {
			slave.PLimb = 2;
		}
	}

	if (slave.eyeball !== undefined) { delete slave.eyeball; }

	if (slave.auricle !== undefined) { delete slave.auricle; }

	if (slave.readyLimbs !== undefined) {
		for (let k = 0; k < slave.readyLimbs.length; k++) {
			switch (slave.readyLimbs[k].type) {
				case -1:
					addProsthetic(slave, "basicL");
					break;
				case -2:
					addProsthetic(slave, "sexL");
					break;
				case -3:
					addProsthetic(slave, "beautyL");
					break;
				case -4:
					addProsthetic(slave, "combatL");
					break;
				case -5:
					addProsthetic(slave, "cyberneticL");
					break;
			}
		}
		delete slave.readyLimbs;
	}

	if (slave.hStyle === "Salon") { slave.hStyle = "trimmed"; }


	if (!App.Medicine.Modification.Color.Primary.find(c => c.value === slave.hColor)) {
		const colorExtract = (/with (.*?) highlights/g).exec(slave.hColor);
		slave.hEffectColor = colorExtract ? colorExtract[1] : "none";
		slave.hEffect = `${slave.hEffectColor} highlights`;
		if (slave.hColor.includes("with")) {
			slave.hColor = slave.hColor.replace(/ with.*/g, "");
		}
	}


	if (V.releaseID < 1052) {
		const prosthetics = slave.readyProsthetics;
		slave.readyProsthetics = [];
		for (const p of prosthetics) {
			addProsthetic(slave, p.id);
		}
	}

	if (V.releaseID < 1058) {
		if (slave.albinism === 2) {
			let temp;
			temp = slave.origSkin;
			slave.origSkin = slave.albinismOverride.skin;
			slave.albinismOverride.skin = temp;
			temp = slave.origEye;
			slave.origEye = slave.albinismOverride.eyeColor;
			slave.albinismOverride.eyeColor = temp;
			temp = slave.origHColor;
			slave.origHColor = slave.albinismOverride.hColor;
			slave.albinismOverride.hColor = temp;
		}
	}

	if (!slave.eye) {
		slave.eye = new App.Entity.EyeState();
		const origEye = getProp(slave, "origEye", "brown");
		setGeneticEyeColor(slave, origEye);
		if (getProp(slave, "eyes") === -4) {
			eyeSurgery(slave, "both", "remove");
		} else {
			if (getProp(slave, "eyesImplant") === 1) {
				eyeSurgery(slave, "both", "cybernetic");
			}
			if (getProp(slave, "eyes") === -3) {
				eyeSurgery(slave, "both", "glass");
			} else if (getProp(slave, "eyes") === -2) {
				eyeSurgery(slave, "both", "blind");
			} else if (getProp(slave, "eyes") === -1) {
				eyeSurgery(slave, "both", "blur");
			}
			const eyeColor = getProp(slave, "eyeColor", "brown");
			const pupil = getProp(slave, "pupil", "circular");
			const sclerae = getProp(slave, "sclerae", "white");
			setEyeColorFull(slave, eyeColor, pupil, sclerae, "both");
			if (typeof slave.geneticQuirks.heterochromia === "string") {
				setEyeColor(slave, slave.geneticQuirks.heterochromia, "left");
			}
		}
	}
	deleteProps(slave, "origEye", "eyes", "eyesImplant", "eyeColor", "pupil", "sclerae");

	if (slave.eyes !== undefined) { delete slave.eyes; }
	if (slave.eyeColor !== undefined) { delete slave.eyeColor; }
	if (slave.eyesImplant !== undefined) { delete slave.eyesImplant; }
	if (slave.origEye !== undefined) { delete slave.origEye; }
	if (slave.pupil !== undefined) { delete slave.pupil; }
	if (slave.sclerae !== undefined) { delete slave.sclerae; }

	if (slave.origin.includes("出生后不久，就被封进催熟舱直到成年。他只知道若不听从主人，等待他的只有恐怖。")) {
		slave.tankBaby = 2;
	} else if (slave.origin.includes("出生后不久，他便被封存在一个老旧的舱体内，直到他成年。他对外界的了解仅限于舱体灌输给他的信息。")) {
		slave.tankBaby = 1;
	} else if (slave.tankBaby === undefined) {
		slave.tankBaby = 0;
	}

	if (slave.origin ==="$He把$himself卖为奴隶，以养活$himself和$his日益增多的孩子们。") {
		if (slave.pregAdaptation < 750) {
			slave.pregAdaptation = 750;
		}
	}

	if (slave.rivalry !== 0) {
		const test = getSlave(slave.rivalryTarget, true);
		if (!test) {
			slave.rivalry = 0;
			slave.rivalryTarget = 0;
		}
	}
	if (slave.relationship > 0) {
		const test = getSlave(slave.relationshipTarget, true);
		if (!test) {
			slave.relationship = 0;
			slave.relationshipTarget = 0;
		}
	}

	if (slave.race ==="surgically altered to look amerindian") {
		slave.race = "amerindian";
	} else if (slave.race ==="surgically altered to look asian") {
		slave.race = "asian";
	} else if (slave.race ==="surgically altered to look black") {
		slave.race = "black";
	} else if (slave.race ==="surgically altered to look indo-aryan") {
		slave.race = "indo-aryan";
	} else if (slave.race ==="surgically altered to look latina") {
		slave.race = "latina";
	} else if (slave.race ==="surgically altered to look malay") {
		slave.race = "malay";
	} else if (slave.race ==="surgically altered to look middle eastern") {
		slave.race = "middle eastern";
	} else if (slave.race ==="surgically altered to look mixed race" || slave.race ==="surgically altered to look mixed") {
		slave.race = "mixed race";
	} else if (slave.race ==="surgically altered to look pacific islander" || slave.race ==="surgically altered to look like a pacific islander") {
		slave.race = "pacific islander";
	} else if (slave.race ==="surgically altered to look southern european" || slave.race === "southern European") {
		slave.race = "southern european";
	} else if (slave.race ==="surgically altered to look semitic") {
		slave.race = "semitic";
	} else if (slave.race ==="surgically altered to look white") {
		slave.race = "white";
	}

	switch (slave.skin) {
		case "red dyed":
			slave.skin = "dyed red";
			break;
		case "green dyed":
			slave.skin = "dyed green";
			break;
		case "blue dyed":
			slave.skin = "dyed blue";
			break;
		case "tanned":
			slave.skin = "tan";
			break;
		case "lightened":
			slave.skin = "light";
			break;
		case "bronzed":
			slave.skin = "bronze";
			break;
		case "darkened":
			slave.skin = "dark";
			break;
	}

	switch (slave.origSkin) {
		case "blue dyed":
		case "dyed blue":
		case "dyed green":
		case "dyed red":
		case "green dyed":
		case "red dyed":
			slave.origSkin = randomRaceSkin(slave.origRace);
			break;
		case "tanned":
			slave.origSkin = "tan";
			break;
		case "lightened":
			slave.origSkin = "light";
			break;
		case "bronzed":
			slave.origSkin = "bronze";
			break;
		case "darkened":
			slave.origSkin = "dark";
			break;
	}

	if (slave.markings === "heavily") {
		slave.markings = "heavily freckled";
	} else if (slave.markings === "beauty") {
		slave.markings = "beauty mark";
	}

	if (slave.underArmHColor === "slave.hColor") {
		slave.underArmHColor = slave.hColor;
	}
	if (slave.eyebrowHColor === "slave.hColor") {
		slave.eyebrowHColor = slave.hColor;
	}

	if (slave.genes === undefined) {
		if (slave.ovaries === 1) {
			slave.genes = "XX";
		} else {
			slave.genes = "XY";
		}
	}

	if (V.releaseID < 1000) {
		if (slave.face === -3) {
			slave.face = -100;
		} else if (slave.face === -2) {
			slave.face = -50;
		} else if (slave.face === -1) {
			slave.face = -20;
		} else if (slave.face === 0) {
			slave.face = 0;
		} else if (slave.face === 1) {
			slave.face = 20;
		} else if (slave.face === 2) {
			slave.face = 50;
		} else {
			slave.face = 100;
		}
	}
	if (V.releaseID < 1031) {
		if (slave.intelligence === -3) {
			slave.intelligence = -100;
		} else if (slave.intelligence === -2) {
			slave.intelligence = -60;
		} else if (slave.intelligence === -1) {
			slave.intelligence = -30;
		} else if (slave.intelligence === 0) {
			slave.intelligence = 0;
		} else if (slave.intelligence === 1) {
			slave.intelligence = 30;
		} else if (slave.intelligence === 2) {
			slave.intelligence = 60;
		} else {
			slave.intelligence = 99;
		}
		if (slave.intelligenceImplant === 1) {
			slave.intelligenceImplant = 30;
		}
	}

	if (slave.teeth === 0) {
		slave.teeth = "normal";
	} else if (slave.teeth === "straightening") {
		slave.teeth = "straightening braces";
	} else if (slave.teeth === "cosmetic") {
		slave.teeth = "cosmetic braces";
	}

	if (slave.areolaeShape === undefined) {
		if (slave.areolae === 4) {
			slave.areolaeShape = "heart";
			slave.areolae = 3;
		} else if (slave.areolae === 5) {
			slave.areolaeShape = "star";
			slave.areolae = 3;
		} else {
			slave.areolaeShape = "circle";
		}
	}

	if (V.releaseID < 1061) {
		if (slave.boobsImplantType === 1) {
			slave.boobsImplantType = "string";
		} else if (slave.boobsImplant >= 10000) {
			slave.boobsImplantType = "hyper fillable";
		} else if (slave.boobsImplant >= 2000) {
			slave.boobsImplantType = "advanced fillable";
		} else if (slave.boobsImplant >= 800) {
			slave.boobsImplantType = "fillable";
		} else if (slave.boobsImplant > 0) {
			slave.boobsImplantType = "normal";
		} else {
			slave.boobsImplantType = "none";
		}
		if (slave.buttImplantType === 1) {
			slave.buttImplantType = "string";
		} else if (slave.buttImplant > 7) {
			slave.buttImplantType = "hyper fillable";
		} else if (slave.buttImplant >= 5) {
			slave.buttImplantType = "advanced fillable";
		} else if (slave.buttImplant >= 3) {
			slave.buttImplantType = "fillable";
		} else if (slave.buttImplant > 0) {
			slave.buttImplantType = "normal";
		} else {
			slave.buttImplantType = "none";
		}
	}

	if (V.releaseID < 1059) {
		if (slave.eyeColor === undefined) {
			slave.eyeColor = slave.eyes;
			slave.eyes = 1;
			if (slave.eyeColor === undefined) {
				slave.eyeColor = "brown";
			}
		}

		if (slave.pupil === undefined) {
			if (slave.eyeColor === "catlike") {
				slave.pupil = "catlike";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "serpent-like") {
				slave.pupil = "serpent-like";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "devilish") {
				slave.pupil = "devilish";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "demonic") {
				slave.pupil = "demonic";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "hypnotic") {
				slave.pupil = "hypnotic";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "heart-shaped") {
				slave.pupil = "heart-shaped";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "wide-eyed") {
				slave.pupil = "wide-eyed";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "almond-shaped") {
				slave.pupil = "almond-shaped";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "bright") {
				slave.pupil = "bright";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "teary") {
				slave.pupil = "teary";
				slave.eyeColor = "brown";
			} else if (slave.eyeColor === "vacant") {
				slave.pupil = "vacant";
				slave.eyeColor = "brown";
			} else {
				slave.pupil = "circular";
			}
		}
	}

	if (slave.pitkills !== undefined) { delete slave.pitkills; }
	if (slave.penetrationCount !== undefined) { delete slave.penetrationCount; }
	if (slave.oralTotal !== undefined) { delete slave.oralTotal; }
	if (slave.vaginaCount !== undefined) { delete slave.vaginaCount; }

	if (((V.ver.startsWith("0.6") && !V.ver.startsWith("10.6")) || (V.ver.startsWith("0.7")) || (V.ver.startsWith("0.8"))) && (!V.ver.startsWith("0.8.9")) && (!V.ver.startsWith("0.8.10")) && (!V.ver.startsWith("0.8.11")) && (!V.ver.startsWith("0.8.12"))) {
		if (slave.attrXX === 2) {
			slave.attrXX = 90;
		} else if (slave.attrXX === 1) {
			slave.attrXX = 70;
		} else if (slave.attrXX === 0) {
			slave.attrXX = 50;
		} else if (slave.attrXX === -1) {
			slave.attrXX = 30;
		} else {
			slave.attrXX = 10;
		}
		if (slave.attrXY === 2) {
			slave.attrXY = 90;
		} else if (slave.attrXY === 1) {
			slave.attrXY = 70;
		} else if (slave.attrXY === 0) {
			slave.attrXY = 50;
		} else if (slave.attrXY === -1) {
			slave.attrXY = 30;
		} else {
			slave.attrXY = 10;
		}
	}

	if ((V.ver.startsWith("0.6") && !V.ver.startsWith("10.6")) || (V.ver.startsWith("0.7")) || (V.ver.startsWith("0.8"))) {
		if (slave.health <= -9) {
			slave.health = -90;
		} else if (slave.health <= -7) {
			slave.health = jsRandom(-89, -70);
		} else if (slave.health <= -5) {
			slave.health = jsRandom(-69, -50);
		} else if (slave.health <= -3) {
			slave.health = jsRandom(-49, -30);
		} else if (slave.health <= -1) {
			slave.health = jsRandom(-29, -10);
		} else if (slave.health <= 1) {
			slave.health = jsRandom(-9, 10);
		} else if (slave.health <= 3) {
			slave.health = jsRandom(11, 30);
		} else if (slave.health <= 5) {
			slave.health = jsRandom(31, 50);
		} else if (slave.health <= 7) {
			slave.health = jsRandom(51, 70);
		} else if (slave.health <= 8) {
			slave.health = jsRandom(71, 80);
		} else if (slave.health <= 9) {
			slave.health = jsRandom(81, 90);
		} else if (slave.health <= 10) {
			slave.health = jsRandom(91, 100);
		} else if (slave.health <= 15) {
			slave.health = jsRandom(101, 150);
		} else if (slave.health <= 20) {
			slave.health = jsRandom(151, 200);
		} else if (slave.health >= 50) {
			slave.health = 500;
		} else if (slave.health > 20) {
			slave.health = 205;
		}

		slave.devotion = (slave.devotion * 5);
		slave.oldDevotion = (slave.oldDevotion * 5);
		slave.trust = (slave.trust * 5);
		slave.oldTrust = (slave.oldTrust * 5);

		if (slave.fetishStrength === 0) {
			slave.fetishStrength = jsRandom(0, 60);
		} else if (slave.fetishStrength === 1) {
			slave.fetishStrength = jsRandom(61, 80);
		} else if (slave.fetishStrength === 2) {
			slave.fetishStrength = jsRandom(96, 100);
		}

		if (slave.weight === -3) {
			slave.weight = jsRandom(-110, -96);
		} else if (slave.weight === -2) {
			slave.weight = jsRandom(-95, -31);
		} else if (slave.weight === -1) {
			slave.weight = jsRandom(-30, -11);
		} else if (slave.weight === 0) {
			slave.weight = jsRandom(-11, 10);
		} else if (slave.weight === 1) {
			slave.weight = jsRandom(11, 30);
		} else if (slave.weight === 2) {
			slave.weight = jsRandom(31, 95);
		} else if (slave.weight === 3) {
			slave.weight = jsRandom(96, 110);
		}

		if (slave.lips !== 0) {
			if (slave.lips === 3) {
				slave.lips = 85;
			} else if (slave.lips === 2) {
				slave.lips = 55;
			} else if (slave.lips === 1) {
				slave.lips = 35;
			}
		}
	}

	if (((V.ver.startsWith("0.6") && !V.ver.startsWith("10.6")) || (V.ver.startsWith("0.7")) || (V.ver.startsWith("0.8")) || (V.ver.startsWith("0.9"))) && (!V.ver.startsWith("0.9.5")) && (!V.ver.startsWith("0.9.6")) && (!V.ver.startsWith("0.9.7")) && (!V.ver.startsWith("0.9.8")) && (!V.ver.startsWith("0.9.9")) && (!V.ver.startsWith("0.9.10"))) {
		if (slave.skill === undefined) {
			if (slave.oralSkill > 0) {
				if (slave.oralSkill === 3) {
					slave.oralSkill = 100;
				} else if (slave.oralSkill === 2) {
					slave.oralSkill = 65;
				} else {
					slave.oralSkill = 35;
				}
			}
			if (slave.vaginalSkill > 0) {
				if (slave.vaginalSkill === 3) {
					slave.vaginalSkill = 100;
				} else if (slave.vaginalSkill === 2) {
					slave.vaginalSkill = 65;
				} else {
					slave.vaginalSkill = 35;
				}
			}
			if (slave.analSkill > 0) {
				if (slave.analSkill === 3) {
					slave.analSkill = 100;
				} else if (slave.analSkill === 2) {
					slave.analSkill = 65;
				} else {
					slave.analSkill = 35;
				}
			}
			if (slave.whoreSkill > 0) {
				if (slave.whoreSkill === 3) {
					slave.whoreSkill = 100;
				} else if (slave.whoreSkill === 2) {
					slave.whoreSkill = 65;
				} else {
					slave.whoreSkill = 35;
				}
			}
			if (slave.entertainSkill > 0) {
				if (slave.entertainSkill === 3) {
					slave.entertainSkill = 100;
				} else if (slave.entertainSkill === 2) {
					slave.entertainSkill = 65;
				} else {
					slave.entertainSkill = 35;
				}
			}
		}

		if (V.ver !== "0.9.4") {
			slave.aphrodisiacs = 0;
			if (slave.drugs === "curatives") {
				slave.curatives = 2;
				slave.drugs = "no drugs";
			} else if (slave.drugs === "preventatives") {
				slave.curatives = 1;
				slave.drugs = "no drugs";
			} else if (slave.drugs === "aphrodisiacs") {
				slave.aphrodisiacs = 1;
				slave.drugs = "no drugs";
			} else if (slave.drugs === "extreme aphrodisiacs") {
				slave.aphrodisiacs = 2;
				slave.drugs = "no drugs";
			}
			if (slave.muscles >= 3) {
				slave.muscles = 100;
			} else if (slave.muscles >= 2) {
				slave.muscles = 50;
			} else if (slave.muscles >= 1) {
				slave.muscles = 20;
			} else {
				slave.muscles = 0;
			}
		}
	}

	const tatMap = v => {
		switch (v) {
			case "floral designs":
				return "flowers";
			case "demeaning inscriptions":
				return "粗鲁的词语";
			case "lewd scenes":
				return "scenes";
			case "degrading language":
				return "degradation";
			case "slutty advertisements":
				return "advertisements";
			default:
				return v;
		}
	};

	slave.boobsTat = tatMap(slave.boobsTat);
	slave.buttTat = tatMap(slave.buttTat);
	slave.vaginaTat = tatMap(slave.vaginaTat);
	slave.dickTat = tatMap(slave.dickTat);
	slave.anusTat = tatMap(slave.anusTat);
	slave.backTat = tatMap(slave.backTat);
	slave.shouldersTat = tatMap(slave.shouldersTat);
	slave.armsTat = tatMap(slave.armsTat);
	slave.legsTat = tatMap(slave.legsTat);
	slave.stampTat = tatMap(slave.stampTat);
	slave.lipsTat = tatMap(slave.lipsTat);

	if (slave.currentRules === undefined || slave.currentRules.length < 1) {
		slave.currentRules = [];
	}

	if (slave.height < -1) {
		slave.height = jsRandom(140, 149);
	} else if (slave.height < 0) {
		slave.height = jsRandom(150, 159);
	} else if (slave.height < 1) {
		slave.height = jsRandom(160, 169);
	} else if (slave.height < 2) {
		slave.height = jsRandom(170, 184);
	} else if (slave.height <= 3) {
		slave.height = jsRandom(185, 200);
	}

	if (V.releaseID < 1059) {
		if (slave.eyeColor === "no default value") {
			slave.eyeColor = slave.origEye;
		}
	}

	if (slave.birthSurname === undefined) { slave.birthSurname = 0; }
	if (slave.slaveSurname === undefined) { slave.slaveSurname = 0; }

	if (slave.faceImplant === 1) {
		slave.faceImplant = 15;
	} else if (slave.faceImplant === 2) {
		slave.faceImplant = 65;
	}

	if (slave.areoleaPiercing !== undefined) { delete slave.areoleaPiercing; }

	if (slave.pregControl === "labor supressors") {
		slave.pregControl = "labor suppressors";
	}

	// Fix dickAccessory
	if (slave.dickAccessory === "combined chastity") {
		slave.chastityAnus = 1;
		slave.chastityPenis = 1;
		slave.dickAccessory = "none";
	} else if (slave.dickAccessory === "chastity") {
		slave.chastityPenis = 1;
		slave.dickAccessory = "none";
	} else if (slave.dickAccessory === "anal chastity") {
		slave.chastityAnus = 1;
		slave.dickAccessory = "none";
	}
	// Fix vaginalAccessory
	if (slave.vaginalAccessory === "combined chastity") {
		slave.chastityAnus = 1;
		slave.chastityVagina = 1;
		slave.vaginalAccessory = "none";
	} else if (slave.vaginalAccessory === "chastity belt") {
		slave.chastityVagina = 1;
		slave.vaginalAccessory = "none";
	} else if (slave.vaginalAccessory === "anal chastity") {
		slave.chastityAnus = 1;
		slave.vaginalAccessory = "none";
	}

	if (slave.rules !== undefined && slave.rules.rest === undefined) {
		slave.rules.rest = "restrictive";
	}

	// migrate to extended family mode if we detected it was needed
	if (V.relationLinks !== undefined) {
		let link = V.relationLinks[slave.ID];
		if (link) {
			// we already know who your parents are
			slave.mother = link.mother;
			slave.father = link.father;
		} else {
			if (slave.relationTarget > 0) {
				switch (slave.relation) {
					case "sister":
					case "twin": {
						const otherLink = V.relationLinks[slave.relationTarget];
						if (otherLink) {
							// we don'不认识你的父母，但我们确实认识你的姐妹's parents
							// this shouldn'不会发生，但有时可能会，而且's an obviously correct thing to do - use your sister's parents for you too
							slave.mother = otherLink.mother;
							slave.father = otherLink.father;
						} else {
							// don't know your parents, generate new IDs for them
							setMissingParents(slave);
						}
						V.relationLinks[slave.ID] = {mother: slave.mother, father: slave.father};
						// your sister's parents are the same as your parents
						if (!V.relationLinks[slave.relationTarget]) {
							V.relationLinks[slave.relationTarget] = V.relationLinks[slave.ID];
						}
						break;
					}
					case "daughter":
						// we know your mother. that's easy.
						slave.mother = slave.relationTarget;
						V.relationLinks[slave.ID] = {mother: slave.mother, father: 0};
						break;
					case "mother":
						// we know you are your daughter'的母亲。记下这一点，以防她's forgotten somehow.
						if (!V.relationLinks[slave.relationTarget]) {
							V.relationLinks[slave.relationTarget] = {mother: slave.ID, father: 0};
						}
						break;
					default:
						throw Error(`无法识别 ${SlaveFullName(slave)} 的关系。`);
				}
			}
		}

		// if the slave still had a valid recruitment target, allow her to recruit, otherwise don't
		slave.canRecruit = (slave.recruiter === 0) ? 0 : 1;
	}
	delete slave.relation;
	delete slave.relationTarget;
	delete slave.recruiter;

	if (slave.spermY === undefined) {
		slave.spermY = normalRandInt(50, 3); // narrower range to avoid surprises
	}

	if (slave.geneticQuirks.albinism === 2 && !slave.albinismOverride) {
		induceAlbinism(slave, 2);
	}
	if (genepool) {
		slave.womb = [];
	} else {
		WombInit(slave);
	}
	if (V.releaseID <= 1141) {
		const animalMap = new Map([
			["neko", "cat"],
			["inu", "dog"],
			["kit", "fox"],
			["ushi", "cow"],
			["tanuki", "raccoon"],
			["usagi", "rabbit"],
			["risu", "squirrel"],
			["uma", "horse"],
		]);
		const tail = animalMap.get(slave.tailShape);
		if (tail) {
			slave.tailShape = tail;
		}
		const earShape = animalMap.get(slave.earShape);
		if (earShape) {
			slave.earShape = earShape;
		}
		const earT = animalMap.get(slave.earT);
		if (earT) {
			slave.earT = earT;
		}
	}
	if (V.releaseID < 1247) {
		if ((slave.earShape === "none") && slave.earT === "none" && slave.race !== "catgirl") {
			slave.earShape = "holes";
		}
	}
	if (V.releaseID < 1036) {
		for (let pmw = 0; pmw < slave.womb.length; pmw++) {
			if (slave.womb[pmw].genetics.mother !== slave.womb[pmw].motherID || slave.womb[pmw].genetics.father !== slave.womb[pmw].fatherID) {
				slave.womb[pmw].genetics = generateGenetics(slave, slave.womb[pmw].fatherID, pmw);
			}
		}
	}

	if (!jsDef(slave.inbreedingCoeff)) {
		slave.inbreedingCoeff = ibc.coeff(slave);
		slave.womb.forEach(f => {
			// Use null as the ID, since fetuses are missing it
			f.genetics.inbreedingCoeff = ibc.coeff(
				{ID: null, mother: f.genetics.mother, father: f.genetics.father}
			);
		});
	}
	slave.womb.forEach(f => {
		f.genetics.geneticQuirks = Object.assign(clone(quirks), f.genetics.geneticQuirks);
	});

	if (!genepool) {
		// transfer scars from body to limbs if needed.
		const scars = slave.scar;
		const brands = slave.brand;
		slave.scar = {};
		slave.brand = {};
		if (slave.leg.left) {
			slave.leg.left.scar = slave.leg.left.scar || {};
			slave.leg.left.brand = slave.leg.left.brand || {};
		}
		if (slave.leg.right) {
			slave.leg.right.scar = slave.leg.right.scar || {};
			slave.leg.right.brand = slave.leg.right.brand || {};
		}
		if (slave.arm.left) {
			slave.arm.left.scar = slave.arm.left.scar || {};
			slave.arm.left.brand = slave.arm.left.brand || {};
		}
		if (slave.arm.right) {
			slave.arm.right.scar = slave.arm.right.scar || {};
			slave.arm.right.brand = slave.arm.right.brand || {};
		}
		for (const location in scars) {
			for (const design in scars[location]) {
				App.Medicine.Modification.addScar(slave, location, design, scars[location][design]);
			}
		}
		for (const location in brands) {
			App.Medicine.Modification.addBrand(slave, location, brands[location]);
		}
	}

	if (V.releaseID < 1182) {
		if (slave.skill?.combat === 1) {
			slave.skill.combat = 70;
		}
	}

	// eslint-disable-next-line jsdoc/require-jsdoc
	function updateSlaveBoobPotential(slave) {
		const slaveGenes = genepool ? slave : Array.isArray(V.genePool) ? V.genePool.find(s => s.ID === slave.ID): getGenePoolRecord(slave);
		if (!slaveGenes || (slaveGenes.boobs <= 200 && slaveGenes.genes === "XY") || (slaveGenes.boobsImplant > 0 && App.Medicine.fleshSize(slaveGenes, 'boobs') < 300)) {
			slave.natural.boobs = adjustBreastSize(slave);
		} else {
			slave.natural.boobs = Math.clamp(App.Medicine.fleshSize(slaveGenes, 'boobs'), 200, 2000);
		}
	}

	if (!slave.natural) {
		slave.natural = new App.Entity.GeneticState();
		slave.natural.artSeed = slave.ID; // used to use the ID as the seed; copy it on old slaves so they don't suddenly change appearance
		if (slave.physicalAge >= 20) {
			slave.natural.height = slave.height - slave.heightImplant * 10;
		} else {
			// find and set a reasonable natural height for this immature slave
			if (slave.geneticQuirks.dwarfism === 2 && slave.geneticQuirks.gigantism !== 2) {
				slave.natural.height = Height.randomAdult(slave, {limitMult: [-4, -1], spread: 0.15});
			} else if (slave.geneticQuirks.gigantism === 2) {
				slave.natural.height = Height.randomAdult(slave, {limitMult: [3, 10], spread: 0.15});
			} else {
				slave.natural.height = Height.randomAdult(slave);
			}
		}
		updateSlaveBoobPotential(slave);
	}
	if (!isFinite(slave.natural.boobs)) {
		updateSlaveBoobPotential(slave);
	}
};
