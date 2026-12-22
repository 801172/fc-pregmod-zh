App.Events.recFSStatuesqueGlorificationTwo = class recFSStatuesqueGlorificationTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSStatuesqueGlorification > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {disableDisability: 1});
		slave.origin = "$He 提出让 $himself 自愿接受奴役，因为 $he 知道只有得到你的帮助才能融入。";
		slave.natural.height = 165;
		slave.height = Height.forAge(slave.natural.height, slave);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.shoes = "extreme heels";
		slave.devotion = random(30, 45);
		slave.trust = random(-20, 0);

		const {
			He,
			his, he, him, himself, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这份申请很有意思，即便以那些想成为奴隶的人发来的信息标准来看也是如此。此人既没有生病，也未受虐待，而且说话直截了当。`);
		r.push(Spoken(slave, `“到本周末我就要无家可归了，而且很可能不久之后就会沦为奴隶，”`));
		r.push(`${he} sighs.`);
		r.push(Spoken(slave, `“而且，呃，我听说你喜欢高大的${girl}，而${V.arcologies[0].name}在高跟鞋让人超过身高门槛这件事上可以通融，所以我希望你能可怜一个时运不济的${girl}，尽管${he}还不太达标。”`));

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
			r.push(`当 ${he} arrives, ${he} 活脱脱就是一个不自量力的 ${his} head. The only thing separating ${him} 嘲笑分隔开的，只是一双高跟鞋; a fact ${he} is very aware of as ${he} 在奴役的过程中与疑虑作斗争。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${He} 带着怀疑、恐惧与惊奇的神情， ${he} 领略着正在……逐渐成形的新社会这头宏伟巨兽的声色景象 ${V.arcologies[0].name}. 一位买家的代理人前来接管 ${him}, and ${he} asks politely who bought ${him}. A man with a means to fix ${his} height issue, you tell ${him}. ${He} 假设手术成功，应该能在一年内重新行走。 ${He} shudders at the concept and steels ${himself}; 毕竟不是每个人都能像你一样获得高端技术。`;
		}
	}
};

