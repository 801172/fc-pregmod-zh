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

		App.Events.addParagraph(node, [`一位试图重现古埃及文化的生态建筑城所有者（他的生态建筑城恰好位于开罗城外的沙漠之中）已经探索并洗劫了一系列墓葬，收集了大量文物。凭借他手中过剩的稀有文物，他愿意以一定的费用出让其他从全球各地获得的文物。他正在出售克利奥帕特拉的半身像，这件半身像最初是从安大略省附近一座濒临坍塌的博物馆海外购得，并经过了精心修复。毫无疑问，他开的价格过高，但这对你的新兴埃及社会来说可能是个福音。`]);

		const choices = [];
		choices.push(new App.Events.Result(`拒绝这个提议。让新法老淹没在他的大量文物中吧。`, ignore));
		choices.push(new App.Events.Result(`买下这尊半身像并展出。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这尊半身像，试着转手获利。`, resell, `结果可能因人而异`));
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
			App.Events.addParagraph(frag, [`你购买了这件古董半身像，并将其陈列在生态建筑城的长廊中。游客和市民们<span class="reputation inc">受到启发</span>，当他们走过克利奥帕特拉那撩人的目光之下，你发现支持你新埃及愿景的人越来越多。`]);
			App.Events.addParagraph(frag, [`你还让人制作了一件较小的复制品，放在办公桌后的展示柜里，时刻提醒自己对遗产的重视。`]);
			addTrinket("一尊克利奥帕特拉的半身像");
			return frag;
		}

		function resell() {
			const r = [`你买下这尊古老半身像，开始四处联系埃及复兴主义人脉，希望能迅速转手获利。`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
