App.Events.recPrincelyBetrayal = class recPrincelyBetrayal extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.rep > 16000,
			() => ((random(1, 100) < V.rep/1000) || (V.debugMode > 0 && V.debugModeEventSelection > 0)),
			() => V.cash >= 100000
		];
	}

	get eventName() {
		return "Princely Betrayal";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			he, his, him, sister
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];

		r.push(`作为新自由城市世界的一位知名巨擘，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息通过给你。不过，有一类信息无论内容如何总能送到你面前，那就是与权势人物的有利可图交易。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这通电话来自一个公共信息亭，这通常意味着电话那头是个决定宁可当奴隶也不愿无家可归的流浪者，而非上流社会人士。不过这通电话正如你所料，有所不同。电话那头的人一自我介绍，你就立刻明白助手为何要引起你的注意。来电者是一个旧世界王国的王子，由于他的提议带有阴谋性质，他通过无法追踪的方式联系你。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`他解释说自己是两位王子中较年幼的那位，正准备实施毒杀父亲、夺取王位的计划。然而，他的兄长${sister}挡在了他的计划前面，仅仅因为对方是王位顺位继承人。他认为把${sister}卖给你是处理${him}更人道的方式，毕竟他不想多杀不必要的亲人。而且这还能让他赚上一大笔钱，何乐而不为。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `他的出价固定为${cashFormat(100000)}，但你见识过他的${sister}；如果你接受这笔交易，你的奴隶财产将大有增加。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 100000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你同意买下这位王子并电汇款项。第二天，一架看起来相当昂贵的垂直起降飞行器飞来，放下一个愤怒的奴隶，身穿精美衣服，四肢各戴着一副镣铐。尽管有${his}束缚，${he}在合法手续和生物识别扫描完成前还是奋力反抗。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {
				minAge: (V.pedoMode === 1 ? 16 : 20),
				maxAge: (V.pedoMode === 1 ? 20 : 35),
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			slave.face = random(80, 100);
			slave.intelligence = random(60, 100);
			slave.intelligenceImplant = 30;
			slave.origin = "你买下$him是为了给$his的兄弟铺路，让他登上王位。";
			slave.career = "a prince";
			slave.prestige = 2;
			slave.prestigeDesc = "$He曾是一个旧世界王国的王储，直到你协助$his兄弟让$him‘消失’。";
			slave.teeth = "normal";
			slave.devotion = random(-100, -90);
			slave.trust = random(25, 85);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, 0, 0);
			slave.weight = random(-10, 10);
			slave.muscles = random(10, 40);
			slave.anus = 0;
			slave.balls = Math.max(slave.balls, 2);
			slave.scrotum = slave.balls;
			slave.boobs = 100;
			slave.skill.oral = 0;
			slave.skill.anal = 0;
			slave.skill.whoring = 0;
			slave.skill.entertainment = random(5, 9) * 5;
			slave.behavioralFlaw = "arrogant";
			slave.hStyle = "luxurious";
			slave.hLength = 2;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.accent = 0;
			slave.canRecruit = 0;
			return slave;
		}
	}
};
