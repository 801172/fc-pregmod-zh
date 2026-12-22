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

		App.Events.addParagraph(node, [`猫娘的新鲜感在你的生态建筑集市上依然十分浓厚。在各个摊位间，你能看到杂志自豪地宣传新的改造潮流，介绍如何将猫耳移植到毫无反抗能力的躯体上，或用简化版N计划技术“在家改造”猫娘，甚至用各种为猫形奴隶身体量身定制的装备和器材，比如带锁链的项圈、嵌有金属环的臀部夹具、以及能将脊椎压成猫科动物弧度的矫正器，主要面向那些买不起完整猫娘、却渴望拥有一个可供随意虐待和支配的奴隶的人。`]);

		App.Events.addParagraph(node, [`当然，这一持久趋势的部分原因在于猫娘如此稀有，N项目的技术不仅昂贵，而且难以掌握，通常需要价值数十万信用点的设备和训练有素的科研团队才能完成。正因如此，当你注意到一个市场摊贩正在出售——正如其店外招牌上赫然写着的——“打折猫娘”时，你的心脏猛地一跳，血液仿佛瞬间沸腾，一股强烈的欲望和好奇让你无法移开目光。`]);

		App.Events.addParagraph(node, [`你刚一跨进店门，一个身型瘦长、头发油亮乌黑的男人便几乎迎面拦住你，热情地打招呼，夸夸其谈，几乎将你堵在原地，让你难以看清他身后那些笼子。但即便这滑舌的推销员挡在你面前，你也能一眼看出，这些不过是些普通女人，只经过一些外科手术改造，让她们看起来像是猫娘罢了。她们身上连一根毛都没有，也没有真正的猫耳，你实在想不出，除了彻底的白痴，还有谁会真的以为她们是货真价实的猫娘。`]);

		App.Events.addParagraph(node, [`“给您，特价只要两千信用点！多划算！通常猫女要这个价的六倍、七倍、二十倍！不过我相信您比谁都清楚，对吧？哈哈……”`]);


		const cash = 2000;
		const choices = [];
		if (V.cash >= cash) {
			choices.push(new App.Events.Result(`购买“猫娘”`, buy, `将花费${cashFormat(cash)}`));
		}

		choices.push(new App.Events.Result(`拒绝购买明显是假的猫娘`, refuse));

		App.Events.addResponses(node, choices);

		function buy() {
			cashX(-cash, "slaveTransfer", slave);
			return [
				`你叹了口气，将几千信用点塞进商人颤抖的手里。他脸上露出难以置信的狂喜，仿佛刚刚见证了一个奇迹——他那群“打折”猫女竟然真的被买走了。他迫不及待地冲向笼子，嘴角咧到耳根，像只贪婪的野兽般拖出你的新奴隶，那女孩被他粗暴地拽着手臂，衣裙下摆被扯得凌乱不堪。“玩得开心！”他冲着你的背影大喊，声音里充满了扭曲的快感。那“猫女”挣扎着调整头带，被你拽着手腕拖出店铺时，发出一声虚弱的呜咽，像是被撕裂的猫叫，带着痛苦与屈辱，混杂着一丝人性的哀鸣。`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function refuse() {
			return `你问推销员是不是觉得你是白痴，并告诉他这些显然不是正规猫娘。他羞怯地笑笑，像个挨训的孩子一样耸了耸肩，露出一丝狡黠的神情。“当然，当然，但她们仍然是很不错的姑娘。再说了，这也是给所有买不起真正猫娘的人准备的，对吧？哈哈。所以，总之，你要买一个吗，还是……？”你对着这个纠缠不休的推销员翻了个白眼，语气中带着一丝讽刺和不屑。你离开时，他还在向你推销，甚至伸手拦住你的去路，嘴里喋喋不休地重复着那些肮脏的推销词，仿佛你不买下一只猫娘，他便无法完成自己的任务。`;
		}
	}
};
