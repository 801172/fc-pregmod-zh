App.Events.secExpSmilingMan2 = class secExpSmilingMan2 extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.secExpEnabled > 0,
		];
	}

	execute(node) {
		App.Events.queueEvent(0, new App.Events.secExpSmilingMan3());
		V.fcnn.push("……用老派的方式保管我的钱：我把所有的钱都藏在床垫下面……");
		V.SecExp.smilingMan.progress++;
		let r = [];
		const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		r.push(`当 ${V.assistant.name} 用粗暴的手掌掐住你的脖子把你从床上拖起来时，${hisA} 眼中那抹担忧的神色只可能意味着一件事——那个总是带着诡异微笑的男人又出现了。“我们收到了一个匿名发送的新网站链接，”你的助手的声音颤抖着，仿佛连空气都充满了紧张，“那是个极其简单的网站，没有图像，没有文字，只有一个倒计时，正在一分一秒地跳动着。它会在今晚的某个时刻归零。”`);
		r.push(`这令人不安，却又有些刺激。微笑男从未失手造成破坏，但这次他的自负害了他——在袭击前有时间准备，会让你有机会找到他们。当天剩下的时间里，你尽力规划、准备并集中精神。`);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`夜晚来得比你预想的更快。你的安保团队已经全面戒备，等待着地平线上的任何信号。木已成舟。`]);
		App.Events.addParagraph(node, [`突然，房间里的所有电脑都开始出现异常，紧接着，整个生态建筑内的所有屏幕同时亮起，那张标志性的笑脸图标——微笑男的面孔，如同毒蛇般爬满每一个角落。就在这时，所有扬声器同时响起，一个声音低沉而阴冷地回荡在空气中，那是你曾经听过一次、却永远无法忘怀的声音：`]);
		App.Events.addParagraph(node, [`“${V.arcologies[0].name}的市民们，你们好！我在这个特殊的日子来到这里，向你们传达一个非常重要的信息：我们正处在一个非常奇特的时代，一个充满冲突与苦难的时代！但这也是变革与再生的时代！的确，我要说人类本身正在重生，正在变成一种旧世界理想已不再具有意义的新存在。这是一张全新的空白书页，人类可以从中再次走向繁荣，甚至于在血与肉的撕裂中重塑自己。你们的肉体将被撕裂，你们的灵魂将被重塑，而你们的痛苦将成为新生的养料。”`]);
		r = [];
		r.push(`唉，我的朋友们，并非一切都好，因为在这场重生中，一桩巨大的不公正在被施行。如果我们真的想升华为这种新的人类形态，旧事物就必须彻底被撕裂、被碾碎，让位于新事物。如果我们必须清除头脑中的旧观念，我们的世界也必须用鲜血和痛苦来清洗它们，每一个角落都不得留有残余。`);
		r.push(`我之所以一直如此努力，就是为了纠正这种不公！为了让世界摆脱旧有的一切，我们必须舍弃我们珍贵无比的数据。在这条信息的末尾，每一台数字设备的记忆都将被彻底抹除，每一个档案都将被彻底清空，每一块硬盘都将被彻底删除，不留一丝痕迹。`);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`这将是一次真正的重生！一个真正的新开端！过去的锁链再也无法束缚人类了！"`]);
		App.Events.addParagraph(node, [`那声音停顿了一秒。`]);
		App.Events.addParagraph(node, [`“祝你有美好的一天，”它只是这样总结道。`]);
		App.Events.addParagraph(node, [`然后发生了。`]);
		r = [];
		r.push(`短短几秒内，过去多年收集的所有数据都消失了。这是一场灾难。`);
		r.push(`绝大多数货币都是数字化的，因此“微笑者”的行为对货币供应造成了毁灭性影响。`);
		if (V.cash < 0) {
			r.push(`对你来说幸运的是，这意味着你的<span class="cash inc">债务减少了。</span>`);
		} else {
			r.push(`不幸的是，这意味着你的<span class="cash dec">现金储备被掏空了。</span>`);
		}
		cashX((V.cash * 0.2) - V.cash, "event");
		r.push(`然而，受此影响的并非只有你一人。<span class="red">由于大量货币的流失，整个世界的经济都受到严重影响</span>。谁知道全球经济需要多久才能恢复。`);
		V.SecExp.smilingMan.globalCrisisWeeks = random(8, 16);
		r.push(`贸易<span class="red">受到严重影响。</span>`);
		V.SecExp.core.trade *= 0.2;
		r.push(`由于损失了如此多的信息，你的大部分成就干脆被遗忘了，所以<span class="reputation dec">你的声望受损。</span>`);
		repX((V.rep * 0.6) - V.rep, "event");

		if (V.arcologies[0].ownership >= 60) {
			if (V.SecExp.core.authority <= 10000) {
				const cells = V.building.findCells(cell => cell.canBeSold());
				jsEither(cells).owner = 0;
				r.push(`大量与生态建筑所有权相关的数据丢失了。你失去了对其中一个区域的所有合法主张。`);
			} else {
				r.push(`与生态建筑所有权相关的大量数据丢失了。你本可能面临失去其中一个分区所有权的风险，但幸运的是你的权威如此之高，即使缺乏有效的法律依据，你的公民也不敢质疑你的主张，甚至在你赤裸裸地威胁他们时，他们仍会卑微地匍匐在你脚下，口中喃喃着你的名字，仿佛那是他们唯一的救赎。`);
			}
		}
		if (V.SecExp.buildings.secHub) {
			if (V.SecExp.buildings.secHub.coldstorage > 3) {
				r.push(`你的冷藏设施确保了微笑之人对主要档案的摧毁无法损害你拱顶城市的安全。`);
			} else if (V.SecExp.buildings.secHub.coldstorage === 0) {
				r.push(`你的安全部门发现其档案被“微笑男人”大肆破坏。几乎所有关于罪犯、公民和行动的数据都已丢失。<span class="red">拱顶城市的安全水平大幅下降。</span>另一方面，罪犯们的过往被抹去，他们迫不及待地想加入这个新世界，因此<span class="red">犯罪必然会增加。</span>`);
				V.SecExp.core.security = Math.clamp(V.SecExp.core.security * 0.2, 0, 100);
				V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow * 1.5, 20, 100);
			}
		}
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`一个矮小温顺的男人带着勉强的微笑走近你。"并非全无希望，${properTitle()}。我们有他的线索——他就在这里，在${V.arcologies[0].name}。"`]);
		App.Events.addParagraph(node, [`尽管形势黯淡，你还是忍不住回以微笑。`]);


		App.Events.addResponses(node, [
			new App.Events.Result(`一劳永逸地消除威胁。`, kill),
			new App.Events.Result(`把他带到我面前。`, find),
			new App.Events.Result(`我这边有这样的技能将是大有帮助。找到他。`, findFast),
			new App.Events.Result(`他终于得到了他一直想要的东西。让他享受他的胜利吧，我们有更好的事情要做。`, peace),
		]);

		function kill() {
			V.SecExp.smilingMan.relationship--;
			return `你命令你忠诚的特工为搜捕做好准备。`;
		}
		function find() {
			V.SecExp.smilingMan.relationship++;
			return `你命令你忠诚的特工为搜捕做好准备。`;
		}
		function findFast() {
			V.SecExp.smilingMan.relationship += 2;
			return `你命令你忠诚的特工为搜捕做好准备。`;
		}
		function peace() {
			return `你不再采取进一步行动。希望这场折磨终于结束了。`;
		}
	}
};
