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

		App.Events.addParagraph(node, [`一群因地震而流离失所的意大利难民最近在试图寻找庇护所时，在一个新形成的峡谷中发现了一项具有历史意义的文物。这群绝望的人发现了传说中的尤利乌斯·凯撒的剑——克罗切亚·莫尔斯（Crocea Mors），也就是“黄死”。这个发现的消息是通过一位有志于自由城市考古的学者传给你的，他在护送他的佣兵枪杀了这组人之后，愿意将这件文物卖给他认为会尊重这一发现并妥善保存它的弧形城市：比如你的弧形城市。`]);

		const choices = [];
		choices.push(new App.Events.Result(`拒绝这个提议。你的城市已经够罗马了，不需要昂贵的古代文物。`, ignore));
		choices.push(new App.Events.Result(`买下这件武器并展出。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这件武器，尝试转手获利。`, resell, `结果可能因人而异`));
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
			App.Events.addParagraph(frag, [`你购买了这把古代剑，并将其作为新罗马战争博物馆的中心展品进行突出展示。游客和市民都<span class="reputation inc">wowed</span>，感受到了真正历史的存在，你发现自己建立一个新罗马的愿景获得了越来越多的支持。`]);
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
