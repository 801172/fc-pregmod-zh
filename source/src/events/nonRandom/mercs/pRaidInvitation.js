App.Events.PRaidInvitation = class PRaidInvitation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries > 0
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		App.Events.addParagraph(node, [
			`那个其公民对生态建筑城发动了最终徒劳攻击的前国家，持续走向衰败。在一系列内乱和轻微自然灾害之后，最近的大城市正被其仅剩的少数居民抛弃。一名地区军阀正在威胁该地区，因此他们正以小股队伍涌向另一座尚未落入其阴影的城市。`
		]);

		App.Events.addParagraph(node, [
			`${V.arcologies[0].name}的市民对他们的困窘没有多少怜悯。倘若对自由城的袭击得逞，这些人几乎肯定会像他们现在自身面临被虐待的危险那样，去虐待他们。如果你和你的雇佣兵分队抓住这个独特的机会收拢其中一批难民，几乎不会有人提出批评。毕竟他们是难民；没人会惦记他们。`
		]);

		const raidCost = 5000;
		App.Events.addParagraph(node, [`出资${cashFormat(raidCost)}对难民进行一次快速突袭，目标：`]);

		const choices = [];
		if (V.cash > raidCost) {
			choices.push(new App.Events.Result(`Ex-soldiers`, exSoldiers));
			choices.push(new App.Events.Result(`Healthy civilians`, healthyCiv));
			choices.push(new App.Events.Result(`尽可能最大的奴隶群体`, slaveDotMax));
		} else {
			choices.push(new App.Events.Result(null, null, `你连${cashFormat(raidCost)}都买不起`));
		}
		choices.push(new App.Events.Result(`Or, just let them go`, free));
		App.Events.addResponses(node, choices);

		function exSoldiers() {
			cashX(-raidCost, "war");
			App.Events.queueEvent(1, new App.Events.PRaidResult(), {raidTarget: 1});
			return `你的雇佣兵在最近这场战斗之前或许就已经很热心了，但如今他们更是跃跃欲试。商定的分成方式是：凡是不属于性奴材料的物品，出售所得归他们；凡是属于的，归你。`;
		}

		function healthyCiv() {
			cashX(-raidCost, "war");
			App.Events.queueEvent(1, new App.Events.PRaidResult(), {raidTarget: 2});
			return `你的雇佣兵在最近这场战斗之前或许就已经很热心了，但如今他们更是跃跃欲试。商定的分成方式是：凡是不属于性奴材料的物品，出售所得归他们；凡是属于的，归你。`;
		}

		function slaveDotMax() {
			cashX(-raidCost, "war");
			App.Events.queueEvent(1, new App.Events.PRaidResult(), {raidTarget: 3});
			return `你的雇佣兵在最近这场战斗之前或许就已经很热心了，但如今他们更是跃跃欲试。商定的分成方式是：凡是不属于性奴材料的物品，出售所得归他们；凡是属于的，归你。`;
		}

		function free() {
			return `有些难民成功抵达了安全之地，有些则没有。`;
		}
	}
};

