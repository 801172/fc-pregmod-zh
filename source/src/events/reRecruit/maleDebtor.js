App.Events.recMaleDebtor = class recMaleDebtor extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "Male Debtor";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, him, himself} = getPronouns(slave);
		let r = [];

		r.push(`你的生态建筑里有一名租户已经有一段时间没交租金了。在自由城市，债务人一旦欠债达到足以抵偿其奴役的合理价格，就可能被奴役。你的这名租户已经到了这一步。${He} 沮丧地来见你。${He} 目前还是男性，但奴役会改变这一身份，哪怕只是名义上的。更实质的女性化就由你决定了。`);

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
			r.push(`一旦你开始奴役流程，你、你的私人助理以及你正在填写的表格，都开始用女性代词来称呼这名奴隶。${He}显然备受折磨，眼下只能勉强让${himself}撑住，但已濒临崩溃。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`一旦你开始奴役流程，你、你的私人助理以及你正在填写的表格，都开始用女性代词来称呼这名奴隶。${He}显然备受折磨，眼下只能勉强让${himself}撑住，但已濒临崩溃。当采购员出现时，${he}彻底失控，采购员只好把${him}拖走。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {
				minAge: 15, maxAge: 30, disableDisability: 1, race: "nonslave"
			});
			slave.origin = "在$he欠你债务后，你把$him变成了奴隶$girl。";
			slave.devotion = random(-45, -25);
			slave.trust = random(-15, 0);
			slave.anus = 0;
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			slave.skill.whoring = 0;
			slave.hStyle = "neat";
			slave.hLength = random(1, 9);
			return slave;
		}
	}
};
