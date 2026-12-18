App.Events.recImmigrant = class recImmigrant extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => ((V.rep/250) > random(1, 100)) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "Immigrant";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him
		} = getPronouns(slave);
		let r = [];

		r.push(`Your desk flags a video message as having potential. It's a desperate refugee from outside the Free Cities, begging you to pay ${his} steep immigration fees. ${He} 承诺会连本带利偿还你。 ${He} clearly isn't too well informed; 这些费用太高了，如果你借出 ${him} the money so ${he} 能够移民，你就能称 ${his} debt in and enslave ${him} 立刻。`);

		App.Events.addParagraph(node, r);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He}立即从移民中心来到你的生态建筑。你耐心地向${him}解释实际情况。${He}不太聪明，花了好一会儿才明白过来。不过，扫描器最终还是起了作用。${He}抽泣着，生物特征扫描器一丝不苟地记录下${his}的每一项特征，将其归为一件人类财产，而非一个人。${He}试图抗拒将${his}的生物特征签名作为${his}债务属实的证明，但当你指出另一种选择就是死亡时，${he}服从了。整个过程以一种明显平淡的方式结束了：${he}现在成了你的奴隶之一。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He}从移民中心直接来到你的生态建筑。你耐心地向${him}解释现实的处境。${He}不太聪明，过了一阵子才慢慢明白过来。不过，最终是扫描仪让她明白了。${He}抽泣着，生物识别扫描仪一丝不苟地记录下${his}的每一个细节，认定这些特征不属于一个人，而属于一件人类财产。${He}试图抗拒录入${his}的生物识别签名，以证明${his}债务的真实性，但当你指出另一条路就是死亡时，${he}服从了。你补充说${he}已经被一家妓院买下，最好继续乖乖服从。${He}听到这话彻底崩溃了。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave(null, {race: "nonslave"});
			generateSalonModifications(slave);
			slave.origin = "$He把$himself卖为奴隶，以支付$his移民费用。";
			slave.devotion = random(-45, -25);
			slave.trust = random(-15, 0);
			return slave;
		}
	}
};
