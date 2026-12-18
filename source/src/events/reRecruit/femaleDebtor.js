App.Events.recFemaleDebtor = class recFemaleDebtor extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "Female Debtor";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him,
		} = getPronouns(slave);
		let r = [];
		r.push(`你生态建筑中的一名租户已经有一段时间没交租金了。在自由城市，债务人一旦欠债达到足以公平抵偿其奴役价值的程度，就可能被奴役。你的租户已经达到了这个地步。${He}惊恐地哭着来见你；你欣喜地发现${he}是女性，而且年龄合适。`);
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
			r.push(`${He} 抽泣着，生物识别扫描仪一丝不苟地记录下 ${his} 每一个细节，将其归为一件人类财产，而非一个人。${He} 试图抗拒将 ${his} 生物特征签名录入，以证明 ${his} 债务的真实性，但当你指出另一种选择是死亡时，${he} 服从了。整个过程以一种颇为扫兴的平淡收场：${he} 现在已是你的奴隶之一。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} 抽泣着，生物识别扫描仪一丝不苟地记录下 ${his} 每一个细节，将其归为一件人类财产，而非一个人。${He} 试图抗拒将 ${his} 生物特征签名录入，以证明 ${his} 债务的真实性，但当你指出另一种选择是死亡时，${he} 服从了。一名采购代理出现，把 ${him} 带走了。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {minAge: 15, disableDisability: 1, race: "nonslave"});
			slave.origin = "$He是在$he欠你债后被奴役的。";
			slave.devotion = random(-45, -25);
			slave.trust = random(-15, 0);
			return slave;
		}
	}
};
