App.Events.refsEgyptianArtifact = class refsEgyptianArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSEgyptianRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("egyptian") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`一位试图重现古埃及文化的生态建筑城（arcology）所有者 (他的生态建筑城恰好位于开罗城外的沙漠之中) has explored and raided a series of tombs and gathered a mass of artifacts. With his surplus of rare artifacts, he is willing to let go of other globally-acquired pieces for a fee. He is offering the Bust of Cleopatra, originally purchased overseas from a crumbling museum near Ontario and painstakingly restored. He is no doubt overcharging, but this could be a boon for your blooming Egyptian society.`]);

		const choices = [];
		choices.push(new App.Events.Result(`Ignore the offer. Let the new Pharaoh drown in his mass of artifacts.`, ignore));
		choices.push(new App.Events.Result(`买下这尊半身像并展出。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这尊半身像，试着转手获利。`, resell, `Results may vary`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你让这位自封的法老明白，你无意通过购买他的淘汰品来资助他的盗墓活动，然后继续自己的日常。`;
		}

		function display() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSEgyptianRevivalist = Math.clamp(V.arcologies[0].FSEgyptianRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["egyptian"];
			} else {
				V.eventResults.artifactsBought.push("egyptian");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`You buy the ancient bust and put it on display in your arcology promenade. Visitors and citizens alike are <span class="reputation inc">inspired</span> 当他们走过克利奥帕特拉那撩人的目光之下，你发现支持你新埃及愿景的人越来越多。`]);
			App.Events.addParagraph(frag, [`你还让人制作了一件较小的复制品，放在办公桌后的展示柜里，时刻提醒自己的 heritage。`]);
			addTrinket("a bust of Cleopatra");
			return frag;
		}

		function resell() {
			const r = [`你买下这尊古老半身像，开始四处联系埃及复兴主义人脉，希望能迅速转手获利。`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
