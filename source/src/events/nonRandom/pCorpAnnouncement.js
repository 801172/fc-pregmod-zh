App.Events.PCorpAnnouncement = class PCorpAnnouncement extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.cash > 120000,
			() => V.rep > 4000,
			() => V.corp.Announced === 0,
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		V.corp.Announced = 1;
		App.Events.addParagraph(node, [`直到你自己积累了如此多的财富，你才真正理解金钱的力量。如果你要向一个没有这种力量的人解释，你会强调它能为你买到接近他人的机会。你可以和任何人谈论任何事；向任何人提出任何事。而最近，你开始遇到过于强大所带来的麻烦。`]);

		App.Events.addParagraph(node, [`在如今这个动荡不安的世界里，好的投资机会可遇不可求。政府债券稳定收益的时代正在结束。市场变幻莫测，又饱受各种它们既无法掌控、也无从预料的力量冲击。在某些地方，近五十年来一直维系着现代资本主义的那点共识正遭受围攻。自由城市里有一个可靠的增长市场：奴隶。而在这个市场上，追逐寥寥投资机会的资本又太多了。`]);

		App.Events.addParagraph(node, [`坐在你的办公桌前——你这个不断壮大的帝国的神经中枢——审视着局势，你心想：何乐而不为？你拥有足够的声望和资本，只要愿意开口，就能成为奴隶市场上的重要玩家。如果你宣布成立一家致力于奴隶产业的上市公司，自由城市的投资者们会排着队、手捧现金、准备好购买股票。`]);
	}
};
