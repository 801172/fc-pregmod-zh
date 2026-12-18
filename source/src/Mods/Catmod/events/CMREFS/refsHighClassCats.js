App.Events.refsHighClassCats = class refsHighClassCats extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.public === 1,
			() => !!V.seeCats, // TODO: was not hooked up in TW, what else should gate be? Project N something?
		];
	}

	execute(node) {
		const slave = GenerateNewSlave("XX", {minAge: 16, maxAge: 24, race: "catgirl"});
		slave.origin = "你从一家高级精品店买下了$him，那家店精心培育他们的猫，以追求最高的血统。";
		slave.tailShape = "cat";
		slave.tailColor = slave.hColor;
		slave.collar = "silk ribbon";
		slave.clothes = "body oil";
		setHealth(slave, jsRandom(60, 100), 0, 0, 0, 0);
		slave.devotion = 100;
		slave.trust = 100;
		slave.face = 100;
		slave.muscles = 50;
		slave.skill.entertainment = 100;
		slave.skill.combat = 60;
		slave.intelligence = random(60, 100);
		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`随着N项目技术的传播，一些更富有的商人特意为口味挑剔的客户培育定制猫娘。`]);

		App.Events.addParagraph(node, [`其中一个摊位出现在你的生态建筑市场里，你忍不住走了进去，因为摊位上展示着几只得意洋洋、精心打扮的猫娘，正竭力对任何可能的买家摆出诱人姿态。不过话说回来，她们的皮毛被精心涂了油，大概也起了作用。`]);

		App.Events.addParagraph(node, [`你被眼前的景象吸引，决定进去看看这个商人究竟是如何改造他们的猫娘的。店里的猫娘立刻把注意力转向你，竭尽全力梳理自己并摆出诱人的姿势。你用眼角余光看到这些猫娘的主人从后屋出来，在那里你能辨认出几个装满猫娘……以及其他东西的培育舱。那位商人本身是个身材曲线玲珑、带有猫类特征的女子。那究竟是刻意为之还是幸运的巧合，尚可争论。`]);

		App.Events.addParagraph(node, [`“欢迎光临我的收藏馆，尊贵的客人。如您所见，我有各种各样训练有素、随时满足您一切需求的漂亮猫娘。价格可能不菲，但您给我的每一分信用点，都意味着我能培育出更多这样的宝贝。”为了强调这一点，她抓揉其中一个猫娘，后者发出诱人的喵叫声。`]);

		const cash = 200000;
		const choices = [];
		if (V.cash >= cash) {
			choices.push(new App.Events.Result(`Buy a catgirl`, buy, `将花费${cashFormat(cash)}`));
		}
		choices.push(new App.Events.Result(`拒绝购买猫娘`, refuse));
		App.Events.addResponses(node, choices);

		function buy() {
			cashX(-cash, "slaveTransfer", slave);
			return [
				`其中一个四处走动的猫耳女郎引起了你的注意，你决定立刻买下她。商贩对你的决定感到满意，继续向你展示猫耳女郎的繁殖证明，以证明她的品质。当你带着新买的猫咪离开时，她性感地舔着你的耳朵，同时抚摸着你。"我迫不及待地想玩，喵～。"`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function refuse() {
			return `你礼貌地拒绝了这位商人，对方似乎很坦然地接受了拒绝。不过，猫娘们还是忍不住有些失落。“呜……”“可我想要抱抱嘛。”“你确定不想要些可爱的奶子猫咪吗？”离开摊位时，你不禁怀疑自己是不是做错了决定。`;
		}
	}
};
