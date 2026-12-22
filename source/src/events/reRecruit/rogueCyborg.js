// cSpell:ignore robophile

App.Events.recRogueCyborg = class recRogueCyborg extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.PC.skill.hacking >= 100,
			() => (random(0, 100) > 95) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.cash >= 100000
		];
	}

	get eventName() {
		return "叛逆型赛博格";
	}

	execute(node) {
		const slave = makeSlave();
		const {him, loli} = getPronouns(slave);
		let r = [];

		r.push(`当你在一座强大旧政府最高安全与权限级别的数据库中翻找任何有价值的东西时，你发现了一个绝密项目的存在——该项目旨在开发有史以来最强大、最有效的儿童半机械人。整个构想荒谬至极，但他们似乎确实成功造出了某种东西。在实地测试中，人们发现它保留了过多的人性，导致其操控者被它撕碎了喉咙，惨叫着被拖入地下实验室的废墟中，尸体被丢弃在一堆生锈的金属零件之间。由于不知道该拿这个项目怎么办，它已被冷冻封存在一处秘密基地的深处，冰层中它的身体仍然保持着那种令人作呕的半人半机械状态，仿佛随时都会从冰中苏醒，舔舐着冰面上的血迹。只需几个简单的指令，你就能将它释放，并命令它前往你的生态建筑，那里将是它新的实验场，你的身体将成为它最完美的测试对象。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 100000;
		const cost = slaveCost(slave) - contractCost + 300000; // Cyborg very expensive!
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`收到你的订单后，目标很快找上门来。在一大笔信用点转手以确保它在顶层公寓安全可用后，法律手续和生物识别扫描也已完成，你现在自豪地拥有一名赛博${loli}。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`收到你的订单后，目标很快就找上了你。在一大笔信用点转手以确保安全后，法律手续和生物识别扫描都完成了，它被卖给了一个非常热切的机械性癖者。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {maxAge: 24, ageOverridesPedoMode: 1});
			slave.career = App.Data.Careers.Leader.bodyguard.random();
			slave.origin = "$He是一次失败的赛博格实验体，后来被释放了。";
			slave.devotion = random(0, 20);
			slave.trust = random(0, 20);
			setHealth(slave, 100);
			slave.weight = random(-11 - 30);
			slave.waist = random(-11, -40);
			slave.skill.combat = 70;
			configureLimbs(slave, "all", 6);
			slave.teeth = "pointy";
			slave.muscles = random(30, 70);
			slave.height = Height.random(slave, {skew: 3, spread: .2, limitMult: [1, 4]});
			slave.face = 100;
			slave.vagina = -1;
			slave.ovaries = 0;
			slave.anus = 0;
			slave.chem = 1500;
			slave.clothes = "a comfortable bodysuit";
			slave.intelligence = 100;
			slave.intelligenceImplant = 30;
			slave.energy = 0;
			slave.attrXX = 0;
			slave.attrXY = 0;
			// slave.custom.label = "Z-23系列"; // this is not an appropriate use of custom.label
			slave.behavioralFlaw = "none";
			slave.behavioralQuirk = "none";
			slave.sexualFlaw = "none";
			slave.sexualQuirk = "none";
			slave.fetish = "none";
			slave.fetishStrength = 96;
			slave.fetishKnown = 0;
			slave.piercing.genitals.weight = 0;
			slave.piercing.genitals.smart = false;
			slave.boobsTat = "$He的胸部印有字符'z-23'，印在$his的左胸上。";
			return slave;
		}
	}
};
