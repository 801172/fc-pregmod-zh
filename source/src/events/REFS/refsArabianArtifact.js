App.Events.refsArabianArtifact = class refsArabianArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSArabianRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("arabian") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`An arcology in France has raided the Louvre, killing and enslaving several squatters in the process. While they intend to keep most of what they have found, a few items have gone up for sale. ${capFirstChar(V.assistant.name)} 标出了一件可能对你有用的东西: 刻有《汉谟拉比法典》的黑色石碑。`]);

		const choices = [];
		choices.push(new App.Events.Result(`Ignore the offer. You have your own rules, and they are law.`, ignore));
		choices.push(new App.Events.Result(`买下石碑并把它陈列出来。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下石碑，试着转卖获利。`, resell, `Results may vary`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你让 ${V.assistant.name} 知道自己无意把钱浪费在死去的旧世界法律上，毕竟你的话就是法律，然后继续你的一天。`;
		}

		function display() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSArabianRevivalist = Math.clamp(V.arcologies[0].FSArabianRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["arabian"];
			} else {
				V.eventResults.artifactsBought.push("arabian");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`You buy the stele and put it on prominent display in your promenade. Visitors and citizens alike are <span class="reputation inc">wowed</span> 在古老法典的见证下，你发现越来越多人支持你建立新阿拉伯苏丹国的愿景。`]);
			App.Events.addParagraph(frag, [`你还让人制作了一个小型复制品，放在办公桌后的展示柜里，以提醒来访者你作为立法者的传承。`]);
			addTrinket("一座刻有《汉谟拉比法典》的黑色石碑的小型复制品，矗立在你的步道上");
			return frag;
		}

		function resell() {
			const r = [`你买下这座古老石碑，开始四处联系可能感兴趣的人，希望快速转售获利。`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
