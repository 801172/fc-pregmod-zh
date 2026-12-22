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

		App.Events.addParagraph(node, [`中国的一位生态建筑主人联系你，提出出售一尊大型木制观音菩萨雕像。他说，在他正在建立的社会中，这尊雕像没有容身之地，但他不忍心毁掉这件金代遗物，因为据说它能给观者带来平静与安宁。无论这尊雕像是否具有魔力，他都愿意将其出售，以资助他的生态建筑进一步扩建。`]);

		const choices = [];
		choices.push(new App.Events.Result(`拒绝这个提议。你不会为一块木头付那个价。`, ignore));
		choices.push(new App.Events.Result(`买下雕像。也许它能在检查时让新奴隶平静下来。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这尊雕像，试着转手牟利。`, resell, `结果可能因人而异`));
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
			App.Events.addParagraph(frag, [`你购买了这尊古代雕像，并将其放在你接收新奴隶的房间中显眼的位置，确保当房间未使用时，雕像能透过玻璃窗清晰可见。访客和市民们<span class="reputation inc">被这件遗物所震撼</span>，你发现越来越多人支持你对天命的主张。`]);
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
