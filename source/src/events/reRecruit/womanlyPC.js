App.Events.recWomanlyPC = class recWomanlyPC extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.PC.dick === 0,
			() => V.PC.boobs >= 300,
			() => V.PC.title === 0,
			() => ((V.rep/250) > random(1, 100)) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return "Womanly PC";
	}

	get weight() { return 2; }

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, woman} = getPronouns(slave);
		const {himselfA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];

		r.push(`${capFirstChar(V.assistant.name)}提醒你，一名恳求者来到了顶层公寓门口。源源不断的满怀希望者出现在你的门前，而${V.assistant.name}通过筛选他们，使${himselfA}变得无比宝贵。少数总是会被接纳的申请者类别之一，是出于某种原因愿意被奴役的人；这正是这样一位${woman}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"It's my husband,"`));
		r.push(`${he} says forthrightly.`);
		r.push(Spoken(slave, `"我很确定那个混蛋会把我变成奴隶。"`));
		r.push(`${He}倾诉着那套老套的故事；这无聊透顶，但听那些渴望被奴役的人把话说完是有好处的。只要你处理得当，这将是你今后需要向${him}表现出的唯一一次耐心。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(slave, `"So,"`));
		r.push(`${he} 总结道，叹着气，轻轻擦去眼泪，`);
		r.push(Spoken(slave, `"我知道你是奴隶主。我真的没有别的地方可去，所以我会做你的奴隶。我不蠢，也不丑，所以我知道这意味着我会成为性奴。但这总比公开市场好。"`));
		r.push(`没有明说的是${his}显而易见的期望：你会同情${his}的困境。`);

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
			r.push(`你让${him}接受了奴役程序。${He}看上去松了口气，仿佛${he}觉得${he}已经没有什么可担心的了。${He}确实比一般的受训者更显得安分。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`You put ${him} through the enslavement procedures. ${He} only realizes the true situation when ${his} purchaser's agent appears to take ${him} away. ${He} 看着你，完全不愿相信你会做出这种事; you observe politely that ${he}'被一家妓院买下，但年龄已经够大了 ${he}'ll probably only work there for ten years or so. During that time ${he}'ll only be fucked 30,000 times, give or take. ${He} 发出绝望至极的哀号，很快就被一个结实的袋子套住 ${his} 头部。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 28, maxAge: 32, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = "$He 请求被奴役，希望你能善待一名女性同胞。";
			slave.devotion = random(10, 15);
			slave.trust = random(-15, -10);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, 0, 0);
			slave.face = random(0, 20);
			slave.anus = 1;
			slave.skill.anal = 0;
			slave.skill.oral = 15;
			slave.vagina = 1;
			slave.behavioralFlaw = "hates men";
			slave.skill.vaginal = 15;
			slave.piercing.ear.weight = either(0, 1);
			slave.piercing.navel.weight = either(0, 1);
			slave.piercing.nose.weight = either(0, 1);
			slave.piercing.genitals.weight = either(0, 1);
			slave.piercing.nipple.weight = either(0, 1);
			slave.shouldersTat = either("flowers", "tribal patterns", 0, 0);
			slave.stampTat = either("flowers", "tribal patterns", 0, 0);
			return slave;
		}
	}
};
