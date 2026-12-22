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

		App.Events.addParagraph(node, [`其中一个摊位出现在你的生态建筑市场里，你忍不住走了进去，因为摊位上展示着几只得意洋洋、精心打扮的猫娘，正竭力对任何可能的买家摆出诱人姿态。她们的皮毛被精心涂了油，滑腻的触感在灯光下泛着光泽，仿佛能让人忍不住伸手去抚摸。她们的姿态撩人，扭动的腰肢和翘起的屁股让每一个路过的人都忍不住多看几眼。`]);

		App.Events.addParagraph(node, [`你被眼前的景象深深吸引，忍不住推门走进店里，想亲眼看看这位商人究竟用什么手段改造出这些猫娘。店里的猫娘们立刻察觉到你的目光，纷纷转过身来，用湿漉漉的眼睛盯着你，一边用前爪轻轻梳理毛发，一边用性感的姿态扭动身体，试图吸引你的注意。你眼角余光瞥见，这位猫娘的主人正从后屋走来，而那里，几只巨大的培育舱静静地伫立着，舱内装满了猫娘……以及一些更加令人不安的东西。这位商人本身是个身材丰满、曲线玲珑的女人，脸上带着与猫相似的尖耳和胡须。她究竟是有意为之，还是纯粹的巧合？这个问题，现在还无人能说清。`]);

		App.Events.addParagraph(node, [`“欢迎光临我的收藏馆，尊贵的客人。如您所见，我有各种各样训练有素、随时准备满足您一切欲望的漂亮猫娘。价格虽然昂贵，但您给我的每一分信用点，都意味着我能培育出更多这样的宝贝。”为了强调这一点，她粗暴地抓起一个猫娘，狠狠地揉捏着她的乳房，后者发出诱人的、颤抖的喵叫声，伴随着一阵湿热的喘息。`]);

		const cash = 200000;
		const choices = [];
		if (V.cash >= cash) {
			choices.push(new App.Events.Result(`购买猫娘`, buy, `将花费${cashFormat(cash)}`));
		}
		choices.push(new App.Events.Result(`拒绝购买猫娘`, refuse));
		App.Events.addResponses(node, choices);

		function buy() {
			cashX(-cash, "slaveTransfer", slave);
			return [
				`其中一个四处走动的猫耳女郎引起了你的注意，你决定立刻买下她。商贩对你的决定感到满意，继续向你展示猫耳女郎的繁殖证明，以证明她的品质。当你带着新买的猫咪离开时，她用湿润的舌头沿着你的耳廓缓缓滑动，同时将柔软的爪子探入你的裤裆，用力揉捏着你的阴茎。"我迫不及待地想玩，喵～。"`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function refuse() {
			return `你礼貌地拒绝了这位商人，对方似乎很坦然地接受了拒绝。不过，猫娘们还是忍不住有些失落。“呜……”“可我想要抱抱嘛。”“你确定不想要些可爱的奶子猫咪吗？”离开摊位时，你不禁怀疑自己是不是做错了决定。`;
		}
	}
};
