App.Events.secExpSmilingMan0 = class secExpSmilingMan0 extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.rival.state <= 1 || V.rival.state > 2,
			() => V.secExpEnabled > 0,
			() => V.SecExp.smilingMan.progress === 0,
			() => App.Events.effectiveWeek() >= 74,
		];
	}

	execute(node) {
		V.fcnn.push("……加密技术：如何保护你和你的亲人免受黑客侵害……");
		V.SecExp.smilingMan.progress++;
		V.SecExp.smilingMan.relationship = 0;
		let r = [];
		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const cost = 10000;
		const choices = [];

		r.push(
			`在你清晨例行的琐碎事务中，一份令人毛骨悚然的报告突兀地出现：数周以来，你的生态城一直在遭受一名神秘人物所实施的一连串网络犯罪的侵害。这个自恋狂般的罪犯显然对自身的行为感到极度满足，甚至在每次作案后都留下一个标志性符号——一张风格化的、带着嘲弄意味的笑脸。你的生态城并非唯一遭受此人阴谋袭击的目标，媒体迅速为他起了一个绰号。`,
			App.UI.DOM.makeElement("span", "微笑的男人。", ["note"])
		);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`尽管这名罪犯造成了巨大破坏，你仍不禁佩服每项罪行实施时的技巧——本世纪最恶劣的白领犯罪，执行得如此优雅，几乎像是自然规律的产物，而不是对数字市场的精湛操纵。在翻阅报告时，${V.assistant.name}保持着奇怪的沉默。“我很担心，${properTitle()}——这个人似乎能渗透任何引起他注意的系统。我……感到脆弱，甚至有种被他窥视、被他掌控的羞辱感，”${heA}低声说道，声音里带着一丝颤抖和屈辱。“这不是我习惯的感觉，我从未如此无助，仿佛他的手指正沿着我的脊椎滑动，把我剥得一丝不挂。”`]);
		App.Events.addParagraph(node, [`幸运的是，你还没有被这个罪犯直接击中——暂时没有。尽管如此，大量破产的余波仍冲击着你的巨型生态建筑，其<span class="red">繁荣度受到损害。</span>`]);
		V.arcologies[0].prosperity *= random(80, 90) * 0.01;

		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`拨款用于搜寻这名危险罪犯`, search, `这将花费 ${cashFormat(cost)}`));
			choices.push(new App.Events.Result(`尝试联系神秘人物`, contact, `这将花费 ${cashFormat(cost)}`));
			choices.push(new App.Events.Result(`投入资金以提高穹顶城的网络安全`, invest, `这将花费 ${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `资金不足，无法采取进一步行动。`));
		}
		choices.push(new App.Events.Result(`忽略此事`, bliss));
		App.Events.addResponses(node, choices);

		function search() {
			cashX(-10000, "event");
			App.Events.queueEvent(3, new App.Events.secExpSmilingMan1(), {investedFunds: V.SecExp.smilingMan.investedFunds || 1});
			V.SecExp.smilingMan.relationship++;
			return `你投入资金来抓捕并消除这一威胁。你不禁想知道这个“微笑的男人”的最终目的究竟是什么。金钱？名声？还是他在进行一场意识形态的征伐？`;
		}
		function contact() {
			cashX(-10000, "event");
			App.Events.queueEvent(3, new App.Events.secExpSmilingMan1(), {investedFunds: V.SecExp.smilingMan.investedFunds || 1});
			V.SecExp.smilingMan.relationship += 2;
			return `你投入资金，试图与那个微笑的男人取得联系。你不禁想知道这个“微笑男人”的最终目的究竟是什么。金钱？名望？还是他在进行某种意识形态的讨伐？`;
		}
		function invest() {
			cashX(-10000, "event");
			App.Events.queueEvent(3, new App.Events.secExpSmilingMan1(), {investedFunds: V.SecExp.smilingMan.investedFunds || 1});
			V.SecExp.smilingMan.relationship += random(5, 10);
			return `你投入资金改善生态建筑的网络安全。你不禁想知道这个“微笑之人”的最终目的究竟是什么。金钱？名声？还是他在进行一场意识形态圣战？`;
		}
		function bliss() {
			App.Events.queueEvent(3, new App.Events.secExpSmilingMan1());
			return `你不认为这个人是个威胁。`;
		}
	}
};
