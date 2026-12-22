App.Events.secExpSmilingMan1 = class secExpSmilingMan1 extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.secExpEnabled > 0,
		];
	}

	execute(node) {
		App.Events.queueEvent(5, new App.Events.secExpSmilingMan2());
		V.fcnn.push("...得益于近期一连串备受瞩目的攻击事件，网络安全市场正蓬勃发展...");
		V.SecExp.smilingMan.progress++;
		let r = [];
		const {hisA, heA, himA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		r.push(
			`你刚到达顶层公寓，你忠实的助手就出现在你面前，显然很兴奋。`,
			`“${properTitle()}，我刚收到微笑男发起新袭击的消息。看起来几小时前他潜入了另一座穹顶城市，并导致其发电厂发生灾难性故障。”`,
			`由于旧债和股份贬值，这位所有者在几分钟内就破产了。看来微笑男设法让一台小型辅助发电机维持运转，足以将他的标志以巨型全息影像投射到生态建筑的墙壁上，那标志如同巨兽的獠牙般狰狞，闪烁着令人作呕的光芒，仿佛在嘲讽着这座建筑里每一个苟延残喘的居民。`,
			`不管你怎么评价他的所作所为，但不能否认他很有风格……总之，这为我们自己控制这座建筑提供了大好机会。"`,
			`这确实是个大好机会，你无法抗拒。你迅速安排了这件事，几分钟后消息就传到了你的助手那里。`
		);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`"我该打开它吗？"你的助手问道。你默默点了点头。`]);
		App.Events.addParagraph(node, [`突然，房间闪起红光，你的助手消失了半秒。当${heA}再次出现时，${hisA}的脸已被一个风格化的笑脸取代。`]);
		r = [];
		r.push(
			`“你好，亲爱的${V.PC.birthName}。我可以叫你${V.PC.birthName}，对吧？我已经暗中盯着你那么久了，感觉我们早就该成为朋友了，甚至……更亲密的关系！很抱歉我毫无预兆地出现在你面前，但我想见你，真的想见你……面对面，虽然只是你的全息影像，但我会用我的眼睛，你的脸，你的每一个表情，每一个颤抖的瞬间来凝视你。”`,
			`它说着，发出一阵孩子气的咯咯笑声。`,
			`“我相信你已经知道我最近在我们这块石头——也就是我们这颗星球——上的活动了，嗯，简单来说，轮到你来为我的伟大计划做贡献了！我敢肯定，你看到它时会喜欢的！你那具身体，那具柔软、温热、充满汁液的身体，会为我的计划增添无与伦比的光彩！顺便说一句，感谢你的提议——看到人们如此慷慨地为崇高事业做贡献真是太好了！你的血液、你的汗水、你的恐惧，都会成为这个计划的养分！好了，我已经占用你够多时间了，回头见！期待你为我献上的一切！”`
		);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`灯光再次闪烁，片刻之后你的助手恢复了${hisA}往常的样子。`]);
		App.Events.addParagraph(node, [`"我……我——我没能拦住他！对不起，${properTitle()}。"`]);
		App.Events.addParagraph(node, [`你片刻不停地冲到控制台前查看财务状况。正如你所担心的，<span class="cash dec">你被抢了。</span>`]);
		r = [];
		let lostCash = Math.clamp(50000 * Math.trunc(V.week / 20), 50000, 1000000);
		if (V.assistant.power >= 1) {
			r.push(`幸运的是，${V.assistant.name}可用的计算能力使${himA}能够`);
			if (V.assistant.power === 1) {
				lostCash -= Math.min(20000, lostCash);
				r.push(`somewhat`);
			} else if (V.assistant.power === 2) {
				lostCash -= Math.min(30000, lostCash);
			} else if (V.assistant.power >= 3) {
				lostCash -= Math.min(40000, lostCash);
				r.push(`significantly`);
			}
			r.push(`限制损失。`);
			App.Events.addParagraph(node, r);
			r = [];
		}
		if (V.SecExp.buildings.secHub && V.SecExp.buildings.secHub.upgrades.security.cyberBots === 1) {
			lostCash -= Math.min(30000, lostCash);
			r.push(`获得并在安全总部 ${lostCash < 200000 ? 'further' : ''} 运行的额外网络防御限制了损害。`);
		}
		if (V.SecExp.smilingMan.investedFunds || this.params.investedFunds) {
			lostCash -= Math.min(20000, lostCash);
			r.push(`你投入到“微笑男人”案件中的资金挽救了一些原本会损失的资产。`);
			delete V.SecExp.smilingMan.investedFunds;
		}
		cashX(forceNeg(lostCash), "event");
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`我要他们死。立刻。`, kill),
			new App.Events.Result(`我想要他们，死活不论！`, find),
			new App.Events.Result(`如果我们不尽快找到他，我们会后悔的`, findFast),
			new App.Events.Result(`他得到了他想要的。希望我们能安宁度日。`, peace),
		]);

		function kill() {
			V.SecExp.smilingMan.relationship--;
			return `你命令你忠诚的特工加倍努力搜寻并消灭威胁。`;
		}
		function find() {
			V.SecExp.smilingMan.relationship++;
			return `你命令你忠诚的特工加倍努力搜寻并抓捕威胁。`;
		}
		function findFast() {
			V.SecExp.smilingMan.relationship += 2;
			return `你命令你忠诚的特工加倍努力搜寻并制服威胁。`;
		}
		function peace() {
			return `你不再采取任何行动。希望这场折磨已经结束。`;
		}
	}
};
