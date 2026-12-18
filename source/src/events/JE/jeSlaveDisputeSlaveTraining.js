App.Events.JESlaveDisputeSlaveTraining = class JESlaveDisputeSlaveTraining extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.justiceEvents.includes("slave training"),
			() => V.seeExtreme !== 0,
			() => V.seeDicks !== 0
		];
	}

	get weight() {
		return V.justiceEvents.length > 2 ? 2 : 1;
	}

	execute(node) {
		let r = [];
		const index = V.justiceEvents.indexOf("slave training");
		V.justiceEvents.splice(index, 1);

		const contractCost = 10000;
		const slave = GenerateNewSlave("XY", {disableDisability: 1});
		slave.origin = "你买断了一项涉及将$him训练成专家级阉割性奴的交易。";
		slave.devotion = random(30, 40);
		slave.trust = slave.devotion;
		slave.oldDevotion = slave.devotion;
		setHealth(slave, jsRandom(60, 80), 0, 0, 0, jsRandom(10, 30));
		slave.balls = 0;
		slave.scrotum = 0;
		slave.anus = 2;
		slave.skill.penetrative = 35;
		slave.skill.anal = 35;
		slave.skill.oral = 35;
		slave.skill.whoring = 35;
		slave.skill.entertainment = 35;
		slave.piercing.nipple.weight = 1;
		slave.piercing.genitals.weight = 1;
		slave.piercing.dick.weight = 1;
		slave.piercing.anus.weight = 1;
		slave.piercing.lips.weight = 1;
		slave.piercing.tongue.weight = 1;
		slave.piercing.ear.weight = 1;
		slave.piercing.nose.weight = 1;
		slave.piercing.eyebrow.weight = 1;
		slave.piercing.navel.weight = 1;
		slave.boobsTat = either("advertisements", "degradation", "rude words");
		slave.buttTat = either("advertisements", "degradation", "rude words");
		slave.vaginaTat = either("advertisements", "degradation", "rude words");
		slave.dickTat = either("advertisements", "degradation", "rude words");
		slave.lipsTat = either("advertisements", "degradation", "rude words");
		slave.anusTat = either("advertisements", "degradation", "rude words");
		slave.shouldersTat = either("advertisements", "degradation", "rude words");
		slave.armsTat = either("advertisements", "degradation", "rude words");
		slave.legsTat = either("advertisements", "degradation", "rude words");
		slave.stampTat = either("advertisements", "degradation", "rude words");
		const {he, him} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());
		r.push(`你的一个显赫租户指控另一位租户未能按照奴隶训练合同的条款为其训练奴隶。他强调合同中有一项要求奴隶必须精通"所有常见的性技能"。他自以为是地宣称，所提供的奴隶几乎没有任何阴道技能，他不希望因此而获得${him}，并要求你让他解除合同。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`训练师用一些责难回应指控者，称指控者在技术上是正确的：奴隶根本没有阴道技能。然而，这是由于奴隶根本没有阴道。他声称指控者曾口头要求一个被阉割的奴隶，尽管合同中对此并没有任何说明。他抗议说自己已经尽力训练出一个专业的阉割专家，并提供了许多冗长的视频来证明这一点。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`私下告知双方，你会把这事判给出价更慷慨的一方`, bribe,));
		choices.push(new App.Events.Result(`裁决纠纷，支持控告者`, accuser,));
		choices.push(new App.Events.Result(`裁决纠纷，支持繁育者`, trainer,));
		choices.push(new App.Events.Result(`提出买断交易`, buy, `这将花费${cashFormat(contractCost)}，并把该奴隶给你`));
		App.Events.addResponses(node, choices);

		function bribe() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你私下告知双方，你会把这件事判给出手更大方的一方。你立刻收到两份第三方托管付款通知，条件是案件判给付款方。你选择了<span class="yellowgreen">两者中较大的那份</span>，心情愉快地作出裁决，然后回到床上继续睡觉。然而第二天事情就变得明显起来：尽管败诉方还没蠢到公开指控你贪腐，但他正到处宣称，他对你的司法管理<span class="red">很不满</span>。`);
			repX(-100, "event");
			cashX(random(150, 200)*10, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function accuser() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你把这场纠纷判给了富有的指控者。他私下告诉你，他最近一笔生意出了问题，所以眼下现金状况很紧张；他非常感激你在这种尴尬局面中给予的协助，以至于一连几天<span class="green">滔滔不绝地</span>向任何愿意听的人讲述你对生态建筑的良好管理。不幸的是，愤怒的训练师收拾好他的设备和阉马，前往另一座生态建筑，这在一定程度上<span class="red">降低了繁荣度。</span>`);
			V.arcologies[0].prosperity -= 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function trainer() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你以有利于奴隶训练师的方式解决了这场纠纷。结果发现，那位富有的指控者其实已经不再富有，他只是想摆脱这笔交易；他怒不可遏，花了整整一天向任何愿意听的人<span class="red">破口大骂</span>你，然后才逃回老世界。另一方面，训练师则放出话来，说你支持生意人，他们可以信任你维护他们的利益，<span class="green">从而增加繁荣。</span>`);
			V.arcologies[0].prosperity += 5;
			repX(-500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function buy() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`You offer to simply buy out the deal, paying the trainer and taking the slave yourself, and letting the buyer out of the payment. The trainer lets it be known that you support businessmen, who can trust you to ensure they don't come out second best, <span class="green">increasing prosperity.</span> 买家私下告诉你，他最近一笔生意出了问题，眼下现金周转很困难; 他对你在这种尴尬局面中出手相助感激不尽，于是连续几天 <span class="green">effusively</span> for days to anyone who will listen about your discreet administration of the arcology. The slave, meanwhile, arrives at your penthouse, <span class="hotpink">rather hopeful</span> that ${he}'s going to a good master.`);
			V.arcologies[0].prosperity += 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
