App.Events.recTgAddict = class recTgAddict extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "Transgender Addict";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him} = getPronouns(slave);
		let r = [];
		r.push(`你的一名租户请求面谈。他是个女气的年轻人；看来他有手术瘾。他听说你有一台远程手术装置，并提出支付远高于公平价格的费用来租用。你感到好奇，调查后发现他因欠费被正规医院禁止入内。你可以轻易地重新编程手术装置，忽略他的输入，转而将他性别重置为一名可出售的年轻女子，同时让他陷入可被奴役的债务。‘她’会苗条、缺乏经验，而且非常不快乐。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `你可以先同意，然后在他失去意识后重新编程远程手术，将其改造为女性。或者，你也可以先改造他，再把 ${him} 卖掉。`, "note"));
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
			r.push(`当 ${he} awakes from surgery, ${he} slowly realizes that whatever ${he} 预先设定的远程手术没有执行; instead, ${he}'s a young woman with a flat chest and a new virgin pussy. It takes a while for you to get ${him} to understand, through ${his} tears, that ${he} 现在因以下原因被迫接受奴役 ${his} extreme debts. Eventually ${he} 弄明白后，恶狠狠地瞪着你，就像 ${he} signs ${his} life away.`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`当 ${he} awakes from surgery, ${he} slowly realizes that whatever ${he} 预先设定的远程手术没有执行; instead, ${he}'s a young woman with a flat chest and a new virgin pussy. It takes a while for you to get ${him} to understand, through ${his} tears, that ${he} 现在因以下原因被迫接受奴役 ${his} extreme debts. Eventually ${he} 在一位采购代理的协助下弄明白了，后者制止了 ${him} for transportation despite ${his} grief.`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {maxAge: 25, disableDisability: 1, race: "nonslave"});
			slave.origin = "你诱骗$him沦为奴隶，利用$his的手术成瘾操控$him。";
			slave.devotion = random(-75, -60);
			slave.trust = random(-15, 0);
			slave.hStyle = either("neat");
			slave.hLength = random(10, 30);
			generateSalonModifications(slave);
			slave.weight = random(-40, 5);
			slave.vagina = 0;
			slave.skill.vaginal = 0;
			slave.skill.penetrative = 0;
			slave.dick = 0;
			slave.foreskin = 0;
			slave.balls = 0;
			slave.face = 0;
			slave.preg = -2;
			return slave;
		}
	}
};
