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

		App.Events.addParagraph(node, [`You are contacted by a very dour looking arcology owner who is set up near Mexico City. In a monotone voice, he explains that several months ago his construction crews found a large stone object with stairs carved into it, leading to an upper platform. It was determined to be a sacrificial stone, and a survey of the area was conducted, which led to the discovery of an ornate obsidian dagger believed to be intended for use on the platform. The arcology owner explains that he and his people have grown tired of sacrificing slaves on the platform, and have moved onto other things. He is willing to sell and transport both the platform and knife to you for a large fee.`]);

		const choices = [];
		choices.push(new App.Events.Result(`Ignore the offer. For that price you could build your own platform, or several.`, ignore));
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
			App.Events.addParagraph(frag, [`You buy the ancient Aztec altar and have it hauled in and set up in the center of your sacrifice room. It'移动起来确实很痛苦，但你'肯定会找到它的用处的。`]);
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

				frag.append(`Choose a slave to sacrifice. This slave will die.`);

				getSlaves()
					.filter(s => (s.breedingMark === 0 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart')))
					.forEach(slave => {
						App.Events.addNode(frag, [
							App.UI.DOM.link(`Sacrifice ${SlaveFullName(slave)}`, () => {
								App.UI.DOM.replace(frag, App.UI.SlaveInteract.aztecSlaveSacrificeLife(slave));
							}),
							slave.custom.label ? App.UI.DOM.makeElement('span', `(${slave.custom.label})`, ["custom-label"]) : ``,
							isShelterSlave(slave) ? App.UI.DOM.makeElement("span", "(Shelter)", ["red"]) : ``,
							App.UI.DOM.slaveDescriptionDialog(slave, "(Inspect)"),
						], "div", ['indent']);
					});

				return frag;
			}
		}
	}
};
