App.Events.recFSSubjugationistTwo = class recFSSubjugationistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSSubjugationist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1, race: V.arcologies[0].FSSubjugationistRace});
		generateSalonModifications(slave);
		slave.origin = "$He出于对$his同类的自我厌恶，来到你的生态建筑请求被奴役。";
		setHealth(slave, jsRandom(-40, 0), undefined, undefined, 0, 0);
		slave.trust = random(-25, -15);
		slave.devotion = random(-45, -25);
		slave.anus = random(1, 2);

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`The caller is ${V.arcologies[0].FSSubjugationistRace}, and a particularly self-hating one at that. It seems ${he} 尽管自由人进入拱顶城会受到严厉惩罚，还是进来了 ${V.arcologies[0].FSSubjugationistRace} subhumans found here in order to seek enslavement, a curious turn of events. You can easily enslave ${him}; 没人会反对你奴役一个 ${his} kind, especially when ${he} came so willingly.`);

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
			r.push(`奴役过程安静得令人失望，因为${he}除了茫然地盯着前方、对任何命令都作出回应之外，几乎没什么反应。到今天早上为止，${he}还是生态建筑中最后一批自由的${V.arcologies[0].FSSubjugationistRace}人之一。现在${he}只是劣等种族最新、或许也是最心甘情愿的性奴隶，占据了${his}应有的位置。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `奴役过程安静得令人失望，因为${he}除了茫然地盯着前方、对任何命令都作出回应之外，几乎没什么反应。到今天早上为止，${he}还是生态建筑中最后一批自由的${V.arcologies[0].FSSubjugationistRace}人之一。现在${he}只是劣等种族最新、或许也是最心甘情愿的性奴隶，占据了${his}应有的位置。${He}很快就被一名采购代理人带走了。`;
		}
	}
};
