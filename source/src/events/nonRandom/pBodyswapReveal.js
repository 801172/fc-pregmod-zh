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
		App.Events.addParagraph(node, [`你一整天都在不断收到消息；大多是毫无价值的垃圾信息、几份枯燥乏味的商业提议，偶尔还有些奴役请求。然而，这条消息却引起了你的注意。它来自一位顶尖的外科医生，这位医生最近一直在进行一些极端激进的新型手术试验。过去几周你一直默默关注着他们的研究——自从他们成功地将一名奴隶的意识移植到另一个奴隶体内，只要持续给受体服用某种特殊的抑制剂，副作用几乎可以忽略不计——现在看来，他们似乎正向任何拥有能够执行这种手术的手术室、并愿意承担风险的人开放这项服务。`]);

		App.Events.addParagraph(node, [`这是个有趣的提议；如果你想比任何药物或植入物都更彻底地改造奴隶的身体，你的远程手术就足够了。不过，你需要一名奴隶来与之交换身体。如果你不想动用自己的库存，也许血肉堆里某个毫无意识、任人摆布的奴隶正合你意。`]);
	}
};
