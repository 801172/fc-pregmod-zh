// cSpell:ignore fuckin

App.Events.recHandsomePC = class recHandsomePC extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.PC.dick !== 0,
			() => V.PC.vagina === -1,
			() => V.PC.boobs < 300,
			() => V.PC.title === 1,
			() => ((V.rep/250) > random(1, 100)) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	get eventName() {
		return "Handsome PC";
	}

	get weight() { return 2; }

	execute(node) {
		const slave = makeSlave();
		const {
			He, His,
			he, his, him, girl,
		} = getPronouns(slave);
		const {HeA, heA, himselfA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];
		r.push(`${capFirstChar(V.assistant.name)}提醒你，一名恳求者来到了顶层公寓门口。源源不断的满怀希望者出现在你的门前，而${V.assistant.name}通过筛选他们，使${himselfA}变得无比宝贵。少数总是会被接纳的申请者类别之一，是出于某种原因愿意被奴役的人；这正是这样一位${girl}。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`被带进你办公室的年轻 ${girl} 一见到你就有些畏缩，你觉得其中还能察觉到几分迷恋。你无声地向 ${V.assistant.name} 示意询问，${heA} 便着手那项庞大的工作，翻查生态建筑档案以找出一种可能的解释。与此同时，你开始询问这个潜在的奴隶。看来 ${he} 刚过 ${his} ${ordinalSuffix(slave.actualAge)} 生日，就离开了生态建筑附近定居点中的家，直接来到这里。${He} 并非天真无知，也不穷困，你对 ${he} 做出如此愚蠢的事感到惊讶。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`过了一会儿，你的助手在你耳边低语道，`);
		if (V.assistant.personality <= 0) {
			r.push(`${properTitle()},`);
		} else {
			r.push(`"Sweetheart,`);
		}
		r.push(`“${he} 并不住在这里。看看这个。”${HeA} 调出几周前一场公开活动的影像，${girl} 就在人群中，用清澈的眼睛盯着你。你没有直接质问 ${him}，而是试探这个话题；经过一番回避，${he} 承认，没错，${he} 确实是因为迷恋你才来到这里。`);
		r.push(Spoken(slave, `"Pretty fuckin' stupid,"`));
		r.push(`${he} admits.`);
		r.push(Spoken(slave, `“但我已经走到这一步了。我真的只想住在这里。大概是和你一起。如果这意味着做你的奴隶，那也行。也许我能做你的家仆？”`));
		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`You put ${him} through the enslavement procedures. ${He} looks doubtful, obviously wondering whether ${he}'s made a huge mistake. ${He}'s legally your property, now; you can fulfill ${his} 希望能被安排到离你近些的温和差事，或者并不希望如此。 ${His} suspicion that ${he}'s 曾误入的可怕之事已不再重要。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`You put ${him} through the enslavement procedures. ${He} only realizes ${his} mistake when ${his} purchaser's agent appears to take ${him} away. ${He} 看着你，完全不愿相信你会做出这种事; you observe politely that ${he}'s likely to receive an easy assignment like being a house servant in about twenty years. In the meantime, you continue, ${he}'已被一家妓院买下，因此 ${he}'s going to be fucked about 70,000 times before then. ${He} 发出绝望至极的哀号，很快就被一个结实的袋子套住 ${his} 头部。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: random(12, 16), maxAge: 19, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = "$He因对你天真的迷恋而请求被奴役。";
			slave.devotion = random(25, 30);
			slave.trust = random(-15, -10);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, 0, 0);
			slave.anus = 1;
			slave.attrXY = random(70, 100);
			if (slave.behavioralFlaw === "hates men") {
				slave.behavioralFlaw = "none";
			}
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			if (slave.vagina > 0) {
				slave.vagina = 1;
				slave.skill.vaginal = 15;
			}
			slave.birthWeek = random(0, 2);
			slave.piercing.ear.weight = either(0, 1);
			return slave;
		}
	}
};
