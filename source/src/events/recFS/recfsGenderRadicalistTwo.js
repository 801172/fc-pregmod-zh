App.Events.recFSGenderRadicalistTwo = class recFSGenderRadicalistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSGenderRadicalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XY", {
			minAge: 32, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1
		});
		generateSalonModifications(slave);
		slave.origin = "$He 因 $his 的性倾向而一生被排斥，之后将 $himself 献出接受自愿奴役。";
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 0);
		slave.devotion = random(15, 20);
		slave.trust = random(0, 10);
		slave.anus = random(1, 2);
		slave.behavioralFlaw = "hates women";

		const {
			He,
			his, he, him, himself
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一位来自旧世界一个极为保守、传统的地方，年纪不小，看起来却颇为富裕。显然，${he}已经听闻了自由城市中，尤其是在${V.arcologies[0].name}，那对性别问题的颠覆性、令人震惊的新观念。`);
		r.push(Spoken(slave, `我这辈子在这里都活得低人一等，`));
		r.push(`${he} says.`);
		r.push(Spoken(slave, `"在你的城市里，做你的性奴隶比在这里做我更容易被接受。"`));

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
			r.push(`当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${He} 带着怀疑、恐惧与惊奇的神情， ${he} 领略着正在……逐渐成形的新社会这头宏伟巨兽的声色景象 ${V.arcologies[0].name}. The enslavement process requires ${him} to be nude, of course, so ${he} doesn't need to strip to offer ${himself} to you when it's over. ${He} doesn't even have to be prompted: ${he} 只是在你办公桌前的地板上跪下，向你献上 ${his} fuckhole.`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${He} 带着怀疑、恐惧与惊奇的神情， ${he} 领略着正在……逐渐成形的新社会这头宏伟巨兽的声色景象 ${V.arcologies[0].name}. 一位买家的代理人前来接管 ${him}, and ${he} asks politely who bought ${him}. A salon, you tell ${him}; ${he}'将被训练端盘上菜、斟酒，并用其招待顾客 ${his} mouth and anus.`;
		}
	}
};
