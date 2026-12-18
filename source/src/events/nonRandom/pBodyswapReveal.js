App.Events.PBodyswapReveal = class PBodyswapReveal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() > 45,
			() => V.bodyswapAnnounced === 0,
			() => V.surgeryUpgrade === 1,
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		V.bodyswapAnnounced = 1;
		App.Events.addParagraph(node, [`你一整天收到无数消息；大多是毫无价值的垃圾信息、几份无趣的商业报价，偶尔还有奴役请求。不过这一条引起了你的注意。它来自一位顶尖外科医生，此人最近一直在试验激进的新型手术。过去几周你一直大致关注着他们的工作——自从他们成功将一名奴隶的意识转移到另一名奴隶身上，且只要让对象持续服用一种特殊抑制剂，副作用就微乎其微——现在看来，他们正把自己的工作提供给任何拥有能实施该手术的手术室并愿意承担风险的人。`]);

		App.Events.addParagraph(node, [`这是个有趣的提议；如果你想比任何药物或植入物都更彻底地改造奴隶的身体，你的远程手术就足够了。不过，你需要一名奴隶来与之交换身体。如果你不想动用自己的库存，也许血肉堆里某个无脑奴隶正合你意。`]);
	}
};
