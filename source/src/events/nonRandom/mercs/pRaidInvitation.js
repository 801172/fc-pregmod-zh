App.Events.PRaidInvitation = class PRaidInvitation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries > 0
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		App.Events.addParagraph(node, [
			`那个其公民曾对生态建筑城发动最终徒劳攻击的前国家，如今已彻底腐烂堕落。在一系列暴动、屠杀与小规模自然灾害的摧残下，邻近的大型城市正被其残存的居民们遗弃，只留下空荡荡的街道与腐烂的尸骸。一名冷血的地区军阀正挥舞着屠刀威胁这片区域，人们不得不三三两两地逃亡，朝着另一座尚未被其铁蹄践踏的城市蹒跚前行，眼中满是恐惧与绝望。`
		]);

		App.Events.addParagraph(node, [
			`${V.arcologies[0].name}的市民对他们的困窘毫无怜悯。倘若对自由城的袭击成功，这些人几乎肯定会像他们现在自身面临被虐待的危险那样，去虐待他们。如果你和你的雇佣兵分队抓住这个独特的机会，将其中一批难民围捕并加以控制，几乎不会有人提出异议。毕竟他们是难民；没人会为他们感到惋惜，甚至没人会记得他们曾经存在过。`
		]);

		const raidCost = 5000;
		App.Events.addParagraph(node, [`出资${cashFormat(raidCost)}对难民进行一次快速突袭，目标：`]);

		const choices = [];
		if (V.cash > raidCost) {
			choices.push(new App.Events.Result(`退役士兵`, exSoldiers));
			choices.push(new App.Events.Result(`健康平民`, healthyCiv));
			choices.push(new App.Events.Result(`尽可能最大的奴隶群体`, slaveDotMax));
		} else {
			choices.push(new App.Events.Result(null, null, `你连${cashFormat(raidCost)}都买不起`));
		}
		choices.push(new App.Events.Result(`或者，干脆放他们走`, free));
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

