App.Events.recFSIntellectualDependencyTwo = class recFSIntellectualDependencyTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSIntellectualDependency > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 16, maxAge: 20, disableDisability: 1, race: "nonslave"
		});
		generateSalonModifications(slave);
		slave.origin = "$He在$he过量服用掺有精神抑制剂的春药并烧坏$his大脑后自愿为奴。";
		const geneticInt = clone(slave.intelligence);/* for longSlaveDescription to report what the intelligence will be while keeping the original value safe for ${V.genePool} */
		slave.intelligence = -100;
		slave.devotion = random(20, 40);
		slave.trust = random(0, 50);
		setHealth(slave, jsRandom(-60, -40), undefined, undefined, 0, 20);
		slave.weight = random(-40, 0);
		slave.energy = 100;
		slave.attrXX = 100;
		slave.attrXY = 100;
		slave.addict = 50;
		slave.canRecruit = 0;

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`This one, unusually, is voice-only. The caller seems extremely intoxicated as ${he} struggles to explain ${his} 情况，而且你的这个假设也差不太远; ${he} overdosed on illicit drugs at a party and can't think straight any longer. ${He} apparently cannot remember where ${he} came from and is desperate for any sort of support, even if it means enslavement. It's not like ${he} has much freedom left with ${his} mind in tatters anyway.`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			slave.intelligence = geneticInt;
			r.push(`追踪${him}以便将其奴役花了好几个小时，而${he}一到，就明显看出${his}的精神状态已经进一步崩溃。${He}在大部分过程中都在自慰，并乞求你触碰${his}的身体。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `追踪${him}以实施奴役花了好几个小时，${he}一到，便明显看出${his}的精神状态已进一步崩溃。一名买家的代理人到来，接管了${him}，并握住${his}的手。他领着${him}离开，事情就此了结。`;
		}
	}
};
