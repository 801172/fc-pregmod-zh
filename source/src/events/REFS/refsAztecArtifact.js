// cSpell:ignore tecpatl

App.Events.refsAztecArtifact = class refsAztecArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSAztecRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("aztec") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`一位看起来非常阴沉的生态建筑主人联系了你，他的设施位于墨西哥城附近。他用单调的声音解释说，几个月前，他的施工队发现了一块巨大的石头，上面刻有台阶，通往一个上层平台。经鉴定这是一块祭祀石，随后对该地区进行了勘测，发现了一把华丽的黑曜石匕首，据信是准备在平台上使用的。这位生态建筑主人解释说，他和手下已经厌倦了在平台上献祭奴隶，转而去做其他事情。他愿意收取高额费用，将平台和匕首出售并运送给你。`]);

		const choices = [];
		choices.push(new App.Events.Result(`无视这个提议。用那个价钱，你可以建造自己的平台，甚至好几个。`, ignore));
		choices.push(new App.Events.Result(`买下平台和匕首供自己使用。`, buy, `Costs ${cashFormat(cost)}`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你让生态建筑的所有者知道，你无意把钱浪费在运输一块巨大的石头上，哪怕它是阿兹特克祭坛，然后继续做自己的事。`;
		}

		function buy() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSAztecRevivalist = Math.clamp(V.arcologies[0].FSAztecRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["aztec"];
			} else {
				V.eventResults.artifactsBought.push("aztec");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`你购买了这尊古老的阿兹特克祭坛，并让人将它运进来，安置在你祭祀房间的中央。移动它确实很痛苦，但你肯定会找到它的用处的。`]);
			const t = [`你在办公桌后的展示柜里为这把黑曜石tecpatl找到了一处稳妥的位置，让它时刻提醒你的血统传承。`];
			if (FutureSocieties.isActive('FSPaternalist')) { // no blood sacrifice allowed for paternalists
				t.push(`方便的是，当你想要献祭奴隶时，也很容易取用。`);
			}
			App.Events.addParagraph(frag, t);
			addTrinket("一把古老的黑曜石tecpatl，沾满献祭奴隶的血迹");
			if (FutureSocieties.isActive('FSPaternalist')) {
				App.Events.addResponses(frag, [new App.Events.Result(`选择一名奴隶，让这把tecpatl再次尝到鲜血。`, sacrifice, `你选中的奴隶将会死去。`)]);
			}
			return frag;
		}

		function sacrifice() {
			// always register the full impact from this sacrifice, even if we've already sacrificed slaves earlier this week
			V.slavesSacrificedThisWeek = 0;

			App.Events.addNode(node, [chooseSlave()]);

			return `你通知 ${V.assistant.name} 准备献祭。`;

			function chooseSlave() {
				const frag = App.UI.DOM.makeElement("div", null, ['margin-top']);

				frag.append(`选择一名奴隶献祭。这名奴隶将会死亡。`);

				getSlaves()
					.filter(s => (s.breedingMark === 0 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart')))
					.forEach(slave => {
						App.Events.addNode(frag, [
							App.UI.DOM.link(`献祭${SlaveFullName(slave)}`, () => {
								App.UI.DOM.replace(frag, App.UI.SlaveInteract.aztecSlaveSacrificeLife(slave));
							}),
							slave.custom.label ? App.UI.DOM.makeElement('span', `(${slave.custom.label})`, ["custom-label"]) : ``,
							isShelterSlave(slave) ? App.UI.DOM.makeElement("span", "（庇护所）", ["red"]) : ``,
							App.UI.DOM.slaveDescriptionDialog(slave, "(Inspect)"),
						], "div", ['indent']);
					});

				return frag;
			}
		}
	}
};
