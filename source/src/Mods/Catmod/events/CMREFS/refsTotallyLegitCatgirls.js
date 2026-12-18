App.Events.refsTotallyLegitCatgirls = class refsTotallyLegitCatgirls extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.public === 1,
			() => !!V.seeCats, // TODO: was not hooked up in TW, what else should gate be? Project N something?
		];
	}

	execute(node) {
		const slave = GenerateNewSlave("XX", {minAge: 16, maxAge: 24});
		slave.origin = "你从一位信誉良好的街头商人那里购买了$him，他向你出售完全合法的猫娘。";
		slave.tailShape = "cat";
		slave.tailColor = slave.hColor;
		slave.collar = "uncomfortable leather";
		slave.clothes = "kitty lingerie";
		setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`猫娘的新鲜感在你的生态建筑集市上依然十分浓厚。在各个摊位间，你能看到杂志自豪地宣传新的改造潮流，介绍如何移植猫耳，或用简化版N计划技术“在家改造”猫娘，还有各种为猫形奴隶身体量身定制的装备和器材，主要面向买不起猫娘的人。`]);

		App.Events.addParagraph(node, [`当然，这一持久趋势的部分原因在于猫娘如此稀缺，N项目的技术昂贵且难以应用，通常需要价值数十万信用点的设备和训练有素的科研团队。所以当你注意到一个市场摊贩正在出售——正如其店外招牌所写——“打折猫娘”时，你不禁提起了兴趣。`]);

		App.Events.addParagraph(node, [`你刚一走进去，一个梳着油亮黑发的瘦高男人就几乎迎面拦住你，向你问候和夸赞，差点挡住你的路，让你没法好好看看他身后的笼子。但即使这个油嘴滑舌的销售员挡着路，你也能看出这些显然只是经过外科改造、看起来隐约像猫娘的普通女人，尽管考虑到她们没有毛发也没有真正的猫耳，你无法想象除了十足的傻瓜还会有谁上当。`]);

		App.Events.addParagraph(node, [`“给您，特价只要两千信用点！多划算！通常猫女要这个价的六倍、七倍、二十倍！不过我相信您比谁都清楚，对吧？哈哈……”`]);


		const cash = 2000;
		const choices = [];
		if (V.cash >= cash) {
			choices.push(new App.Events.Result(`Buy a "catgirl"`, buy, `将花费${cashFormat(cash)}`));
		}

		choices.push(new App.Events.Result(`拒绝购买明显是假的猫娘`, refuse));

		App.Events.addResponses(node, choices);

		function buy() {
			cashX(-cash, "slaveTransfer", slave);
			return [
				`你叹了口气，递给商人几千信用点。他似乎欣喜若狂，又有点震惊，因为他的“打折”猫女居然真的卖出去了；但他还是冲向笼子，咧着嘴笑得合不拢嘴，把你的新奴隶牵了出来。“玩得开心！”你离开时他朝你喊道。这个“猫女”调整了一下头带，在你带她走出店铺时，试着发出了一声非常像人的喵叫。`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function refuse() {
			return `你问推销员是不是觉得你是白痴，并告诉他这些显然不是正规猫娘。他羞怯地笑笑，像个挨训的孩子一样耸了耸肩。“当然，当然，但她们仍然是很不错的姑娘。再说了，这也是给所有买不起真正猫娘的人准备的，对吧？哈哈。所以，总之，你要买一个吗，还是……？”你对着这个纠缠不休的推销员翻了个白眼。你离开时，他还在向你推销。`;
		}
	}
};
