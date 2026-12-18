App.Events.refsChineseArtifact = class refsChineseArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSChineseRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("chinese") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`An arcology owner in China has contacted you with an offer to buy a large wooden statue of the Guan Yin Bodhisattva. He says it has no place in the society he is forming, but he cannot bring himself to destroy the Jin Dynasty relic, as it is said to provide calming and peace to those who view it. Whether the statue is magical or not, he is willing to sell it to fund further expansion of his arcology.`]);

		const choices = [];
		choices.push(new App.Events.Result(`Ignore the offer. You're not going to pay that for a hunk of wood.`, ignore));
		choices.push(new App.Events.Result(`Buy the statue. Maybe it will calm down new slaves during inspection.`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这尊雕像，试着转手牟利。`, resell, `Results may vary`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你让弧塔主人知道，你没兴趣靠买下他被淘汰的造物来资助他的社会实验，然后继续过你的日子。`;
		}

		function display() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSChineseRevivalist = Math.clamp(V.arcologies[0].FSChineseRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["chinese"];
			} else {
				V.eventResults.artifactsBought.push("chinese");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`You buy the ancient statue and put it on prominent display in the room where you conduct new slave intakes, making sure that it's clearly visible through the glass windows when the room is not in use. Visitors and citizens alike are <span class="reputation inc">reassured</span> 被这件遗物所震撼，你发现越来越多人支持你对天命的主张。`]);
			App.Events.addParagraph(frag, [`你还让人制作了一件小型复制品，放在你办公桌后的展示柜里，作为对你所受祝福的恒久提醒。`]);
			addTrinket("一尊小型木雕观音菩萨像");
			return frag;
		}

		function resell() {
			const r = [`你买下这尊古雕像，开始四处联系你的中国熟人，希望能迅速转手获利。`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
