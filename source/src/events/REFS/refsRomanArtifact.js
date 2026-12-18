App.Events.refsRomanArtifact = class refsRomanArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSRomanRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("roman") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`A group of Italian refugees ravaged by earthquakes recently made a historically significant find while attempting to seek shelter in a newly-created ravine. The desperate people came across the Crocea Mors, or "Yellow Death", Julius Caesar's legendary sword. Word of this discovery came to you from an aspiring Free Cities archaeologist after his mercenary escort gunned down the group. He is willing to sell the artifact to an arcology that he believes would revere such a find and keep it safe: an arcology like yours.`]);

		const choices = [];
		choices.push(new App.Events.Result(`Ignore the offer. Your city is Roman enough without pricey ancient artifacts.`, ignore));
		choices.push(new App.Events.Result(`买下这件武器并展出。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这件武器，尝试转手获利。`, resell, `Results may vary`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你让考古学家明白，你无意把钱浪费在小玩意儿上，哪怕是罗马的，然后继续你的一天。`;
		}

		function display() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSRomanRevivalist = Math.clamp(V.arcologies[0].FSRomanRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["roman"];
			} else {
				V.eventResults.artifactsBought.push("roman");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`You buy the ancient sword and put it on prominent display as the centerpiece of a new Museum of Roman Warfare. Visitors and citizens alike are <span class="reputation inc">wowed</span> 感受到了真正历史的存在，你发现自己建立一个新罗马的愿景获得了越来越多的支持。`]);
			App.Events.addParagraph(frag, [`你还用石膏模具制作了一件复制品，放在办公桌后的展示柜里，作为你传承的恒久提醒。`]);
			addTrinket("尤利乌斯·凯撒那把著名的宝剑“黄死”的复制品");
			return frag;
		}

		function resell() {
			const r = [`你买下这把古剑，开始联系你的罗马复兴主义者人脉，希望能迅速转手获利。`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
