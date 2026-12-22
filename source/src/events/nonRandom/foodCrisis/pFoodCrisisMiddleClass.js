App.Events.pFoodCrisisMiddleClass = class pFoodCrisisMiddleClass extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [];
	}

	eventPrerequisites() {
		return [];
	}

	execute(node) {
		const discount = V.PC.skill.trading >= 50 && ["capitalist", "entrepreneur", "商业少年"].includes(V.PC.career) || V.PC.skill.trading >= 100;
		const price = discount ? 7500 : 10000;

		App.Events.addParagraph(node, [`自从你的公民向你求助以来已经过去几周，自那以后情况并未改善。事实上变得更糟，食品价格达到历史新高。${V.arcologies[0].name}的紧张气氛显而易见，因食品纠纷已多次爆发小规模骚乱，人们互相撕扯、抓挠，鲜血和唾液在街头流淌。因此，当你接待更多公民来访时并不意外——不是穷人，但也不富裕。他们表示注意到你一直在向较贫穷的公民发放口粮，如今情况严峻，想知道你是否愿意也这样对待他们。他们用充满渴望和威胁的眼神盯着你，仿佛你拒绝的话，他们就会撕开你的喉咙，将你的内脏扔到街上去。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`也给他们丰厚的配给`, ample, `这将花费 ${cashFormat(price * 2)} 并 ${discount ? `部分维护费用，因你的贸易知识而减少` : `will incur significant upkeep costs`}.`),
			new App.Events.Result(`给他们足够维生的量`, enough, `这将花费 ${cashFormat(price)} 并 ${discount ? `部分维护费用，因你的贸易知识而减少` : `will incur significant upkeep costs`}.`),
			new App.Events.Result(`改变主意，完全不发放任何口粮`, refuse)
		]);

		function ample() {
			V.mods.food.rations = 4;
			cashX(forceNeg(price * 2), "farmyard");
			repX(3000, "event");

			App.Events.queueEvent(2, new App.Events.pFoodCrisisUpperClass());
			return `你仍然拥有充足的物资，因此你告诉那些领导人，你决定给予他们大量口粮，数量足以让最饥饿的市民也能吃得饱饱的。领导人听到你也在照顾他们，<span class="reputation inc">欣喜若狂，几乎要跪下来感谢你</span>。`;
		}

		function enough() {
			V.mods.food.rations = 3;
			cashX(forceNeg(price), "farmyard");
			repX(1500, "event");

			App.Events.queueEvent(2, new App.Events.pFoodCrisisUpperClass());
			return `尽管你很想为他们提供世上所有的食物，但在目前的情况下根本不现实。因此，你向首领们宣布，你只会提供足够维持生存的口粮。首领们表示理解，而且<span class="reputation inc">高兴得几乎要流下眼泪</span>听到你至少愿意供养他们。`;
		}

		function refuse() {
			V.mods.food.rations = 0;
			repX(-1500, "event");
			return `你心想，当初给大家发放口粮本身就是个错误。你自己已经有一大堆问题要处理，给所有买不起食物的人提供口粮，只会给你自己的处境增添不必要的负担。想到这一点，你告诉那些领头人，你眼下实在帮不了他们，并且决定今后不再向任何人提供食物援助。市民们对你出尔反尔自然感到<span class="reputation dec">愤怒</span>，他们的眼中燃烧着怒火，拳头紧握，唾沫飞溅，有些人甚至开始撕扯自己的衣服，露出满是污垢和伤痕的胸膛，仿佛要将所有的屈辱和愤怒都发泄在你的身上。`;
		}
	}
};
