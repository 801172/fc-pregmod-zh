App.Events.recFSHedonisticDecadenceTwo = class recFSHedonisticDecadenceTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSHedonisticDecadence > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 24, disableDisability: 1});
		slave.origin = "$He为了不那么无聊，将$himself送去奴役。";
		setHealth(slave, jsRandom(0, 10), undefined, undefined, 0, 0);
		slave.devotion = random(0, 15);
		slave.trust = random(10, 25);
		slave.behavioralFlaw = "none";
		slave.behavioralQuirk = "none";
		slave.sexualFlaw = "none";
		slave.sexualQuirk = "none";
		slave.fetish = "none";
		slave.fetishStrength = 0;
		slave.attrXX = 30;
		slave.attrXY = 30;
		slave.vagina = 0;
		slave.trueVirgin = 1;
		slave.anus = 0;

		const {
			His, He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这份申请很有意思，即便以那些想成为奴隶的人发来的信息标准来看也是如此。此人既没有生病，也未受虐待，而且说话直截了当。`);
		r.push(Spoken(slave, `“我算是那种‘普通口味’的人，”`));
		r.push(`${he} sighs.`);
		r.push(Spoken(slave, `“而且，嗯，我想拓展自己的眼界，我听说人们在你的生态建筑里有多开心。你可以拿我来做实验。`));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`${he}到来时，${he}直接被带到你的顶层公寓接受奴役。${He}带着怀疑、恐惧和惊奇的神情，${he}感受着${V.arcologies[0].name}正在成形的新社会这头巨兽的景象与声响。奴役过程当然要求${him}赤身裸体，而这暴露出${he}完全不懂如何性感。${He}确实像${he}说的那样，${he}无聊得很。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${He} 带着怀疑、恐惧与惊奇的神情， ${he} 领略着正在……逐渐成形的新社会这头宏伟巨兽的声色景象 ${V.arcologies[0].name}. 一位买家的代理人前来接管 ${him}, and ${he} asks politely who bought ${him}. 你告诉对方，那是个有产卵癖好的男人 ${him}. ${He} fails to grasp the meaning. You explain to ${him} 蛋会被塞进所有 ${his} holes until ${he} can't stomach any more. ${He} 听到这段描述，脸涨得通红，于是你继续说了下去。 ${His} new owner will likely remodel ${his} 子宫颈，以便将卵子直接泵入 ${his} womb; ${he}'ll be lucky if ${he} can stand once he's done with ${him}. 然后 ${he}'你将不得不期待着把它们全部产下来，供他取乐。 ${His} hands have since moved to ${his} crotch, it seems ${he}'s getting into the fantasy.`;
		}
	}
};
