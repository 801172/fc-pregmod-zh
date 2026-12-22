App.Events.refsEdoArtifact = class refsEdoArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSEdoRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("edo") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`最近，日本的盗墓者洗劫了宫本武藏的坟墓，试图夺走他著名的刀剑。盗墓者被一名神秘剑客击倒，这名剑客现在正在寻找一个能让武藏的武器得到安全保存与尊崇的地方。他愿意以高价将这套武器卖给你，打算用所得款项加固坟墓周边地区。`]);

		const choices = [];
		choices.push(new App.Events.Result(`拒绝那个陌生人的提议。说不定那些剑根本不是真品。`, ignore));
		choices.push(new App.Events.Result(`买下这些剑。也许有一天你能把它们配合使用，但目前它们会是一件象征性的陈列品。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下刀剑，试图高价转卖给一位武士大师牟利。`, resell, `结果可能因人而异`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你告诉那个陌生人，你不想把钱浪费在真伪存疑的小玩意上，然后继续做自己的事。`;
		}

		function display() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSEdoRevivalist = Math.clamp(V.arcologies[0].FSEdoRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["edo"];
			} else {
				V.eventResults.artifactsBought.push("edo");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`你购买了这把古代的太刀和胁差，并将它们放在你的办公室中显眼的位置，乐于支持这位奇怪男子保护宫本墓地的高尚目标。访客们<span class="reputation inc">面对真正的历史心生敬畏</span>，而你发现支持你复兴江户日本愿景的人越来越多。`]);
			addTrinket("宫本武藏的传奇武士刀与胁差");
			return frag;
		}

		function resell() {
			const r = [`你购买了那把古老的太刀和胁差，开始联系你的江户复兴派人士，希望能找到一位配得上它们、并且愿意支付的武士大师...`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
