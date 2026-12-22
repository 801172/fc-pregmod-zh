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
		slave.boobsTat = either("advertisements", "degradation", "粗俗的词语");
		slave.buttTat = either("advertisements", "degradation", "粗俗的词语");
		slave.vaginaTat = either("advertisements", "degradation", "粗俗的词语");
		slave.dickTat = either("advertisements", "degradation", "粗俗的词语");
		slave.lipsTat = either("advertisements", "degradation", "粗俗的词语");
		slave.anusTat = either("advertisements", "degradation", "粗俗的词语");
		slave.shouldersTat = either("advertisements", "degradation", "粗俗的词语");
		slave.armsTat = either("advertisements", "degradation", "粗俗的词语");
		slave.legsTat = either("advertisements", "degradation", "粗俗的词语");
		slave.stampTat = either("advertisements", "degradation", "粗俗的词语");
		const {he, him} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);
		App.UI.DOM.appendNewElement("p", node, App.Events.jeCommon());
		r.push(`你的一个显赫租户指控另一位租户未能按照奴隶训练合同的条款为其训练奴隶。他强调合同中有一项要求奴隶必须精通“所有常见的性技能”。他趾高气昂地宣称，所提供的奴隶几乎没有任何阴道技能，甚至在性交时连最基本的快感都无法给予，他不希望因此而获得${him}，并要求你让他解除合同。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`训练师用带有嘲讽意味的言语回应指控者，承认在技术上他确实没错——奴隶的确完全没有阴道，更遑论任何阴道方面的技能。他指出，这完全是因为奴隶根本就没有阴道。他声称，指控者曾口头要求一个被彻底阉割的奴隶，尽管合同中对此并未有任何书面记录。他愤怒地辩解，自己已经竭尽全力训练出一位阉割技艺高超的“专家”，并拿出一大堆冗长的视频作为证据，画面中尽是奴隶被反复阉割、血肉模糊的惨状，以及训练师在旁冷眼旁观、甚至露出得意笑容的场景。`);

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
			r.push(`你提出直接买下这笔交易，支付训练师的费用并亲自带走奴隶，让买家免于支付款项。训练师公开表示你支持商人，他们可以信任你确保他们不会吃亏，<span class="green">增加繁荣</span>。买家私下告诉你，他最近一笔生意出了问题，眼下现金周转很困难；他对你在这种尴尬局面中出手相助感激不尽，于是连续几天<span class="green">热情洋溢</span>地向任何愿意倾听的人讲述你对弧形城市的低调管理。与此同时，奴隶抵达你的公寓，<span class="hotpink">相当乐观</span>地认为${he}会有一个好主人。`);
			V.arcologies[0].prosperity += 5;
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			frag.append(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
