App.Events.REBusyDairy = class REBusyDairy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.dairy.employeesIDs().size > 3,
			() => V.dairyRestraintsSetting < 2
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`${capFirstChar(V.dairyName)}正稳定地运转着。它出产的高品质产品<span class="reputation inc">为你增光，</span>有一天你视察场地时如此思忖。挤奶器轻柔的气动声与奶牛被挤奶时的低鸣，为这个念头构成了悦耳的陪衬。`]);
		App.Events.addParagraph(node, [`即使使用大剂量的现代药物，人奶牛产出的奶量也实在不算多。这算不上什么经营问题，因为这只不过意味着产品能以高价出售。不过，一些关于如何利用牛奶的更为宏大的设想，不得不等到你有足够多的奶牛产出足够多的奶之后才能付诸实现。`]);

		repX(500, "event");

		const choices = [];
		choices.push(new App.Events.Result("与奶牛们共浴牛奶", share, `这将花费 ${cashFormat(1000)}`));
		if (V.club !== 0) {
			choices.push(new App.Events.Result("向俱乐部添加一天的新鲜牛奶以作宣传", advertise, `这将花费 ${cashFormat(2000)}`));
		}
		if (cumSlaves().length >= 5) {
			choices.push(new App.Events.Result("Cum in, milk out", cumLoop, `这将花费 ${cashFormat(1000)}`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {string} */
		function share() {
			const dairySlaves = getSlaves().filter(s => s.assignment === Job.DAIRY);
			cashX(-1000, "event");
			for (const slave of dairySlaves.values()) {
				slave.devotion += 4;
				SimpleSexAct.Slaves(slave, dairySlaves.filter(s => s.ID !== slave.ID).randomValue());
				if (slave.actualAge < 24) {
					SimpleSexAct.Player(slave);
				} else {
					if (canDoVaginal(slave)) {
						actX(slave, "vaginal", 1);
					}
					if (slave.dick > 0 && slave.chastityPenis === 0) {
						actX(slave, "penetrative", 1);
					}
				}
				if (slave.boobs > 300) {
					actX(slave, "mammary", 2);
				}
				slave.health.tired = 0;
			}
			return `牛奶在自由城市是一种时尚的皮肤护理方式，许多奶牛都迷恋自己的乳房和乳汁。当你把她们都带到一个大型的水疗房间，里面装满了她们新鲜的牛奶时，她们会非常高兴地咯咯笑。虽然销售会因此损失一些收入，但当你在温暖、坚果味的母乳中游泳和嬉戏，身边有这么多丰满乳房的奴隶，其中许多人正在往浴缸里倒自己的乳汁时，很难去考虑这些事情。一些年长的奶牛则会放松并享受，温柔地自我哺乳，或根据自己的喜好互相取乐。年轻的奶牛则更喜欢蹭着你，轮流被你插入。无论如何，她们都 <span class="devotion inc">欣赏这样的特殊体验。</span>`;
		}

		/** @returns {string} */
		function advertise() {
			cashX(-2000, "event");
			repX(2500, "event");
			return `性爱的景象和声音在穹顶建筑中随处可见。然而，俱乐部的路人却惊讶地发现，某天早上，一个原本正常的宣传你牛奶品牌的屏幕，竟然出现了丰满的乳房，高度正好与头部齐平。广告鼓励任何人尝试免费样品。奴隶们不断轮换，将新鲜的乳房挤进屏幕的缝隙中，供公众吮吸。人们普遍认为 <span class="reputation inc">你的产品是最高品质的</span>，甚至有人询问如果能提高产量，是否可以将你的产品出口到穹顶建筑之外。`;
		}

		/** @returns {string} */
		function cumLoop() {
			repX(5000, "event");
			cashX(-1000, "event");
			return `作为一项促销噱头，你以相当大的声势宣布了一种特殊的实验性牛奶，仅在短时间内以正常价格出售。这种牛奶的独特之处在于，它来自主要以奴隶精液为食的奶牛；而被人工取精的奴隶则会尽可能多地获得牛奶，以生产出一种“纯奴隶产品”，从而形成递归关系。营养的残酷现实使它无法成为更多东西，但它无疑是一个 <span class="reputation inc">成功的</span>尝试，以激发讨论。`;
		}
	}
};
