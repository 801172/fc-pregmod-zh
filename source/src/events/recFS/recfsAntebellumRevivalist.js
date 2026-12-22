App.Events.recFSAntebellumRevivalist = class recFSAntebellumRevivalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSAntebellumRevivalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];

		let slaveRace = "";
		if (V.arcologies[0].FSSubjugationistRace !== 0) {
			slaveRace = V.arcologies[0].FSSubjugationistRace;
		} else if (V.arcologies[0].FSSupremacist !== 0) {
			slaveRace = App.Utils.getRaceArrayWithoutParamRace(V.arcologies[0].FSSupremacistRace).random();
		} else {
			slaveRace = "black";
		}

		const slave = GenerateNewSlave("XX", {
			minAge: 18, maxAge: 26, ageOverridesPedoMode: 1, mature: 0, nationality: 'American', race: slaveRace, disableDisability: 1
		});
		slave.origin = "$He 以 $himself 作为奴役你的手段，以此来满足 $his 种族扮演的癖好。";
		slave.devotion = random(10, 25);
		slave.trust = random(55, 65);
		slave.career = "unemployed";
		setHealth(slave, jsRandom(10, 30), undefined, undefined, 0, 0);
		slave.face = random(20, 100);
		slave.skill.oral = random(5, 35);
		slave.skill.anal = random(5, 35);
		slave.skill.whoring = random(0, 10);
		slave.skill.entertainment = random(35, 55);
		slave.intelligence = random(-30, 10);
		slave.teeth = "normal";
		slave.behavioralFlaw = "odd";
		slave.accent = 2;
		slave.fetish = either("masochist", "submissive", "humiliation");
		slave.energy = 100;

		const {
			He,
			his, he, him, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;

		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`电话直接从请愿者位于贫困市区的家中打来。来电者是一名${woman}，起初有些害羞，随后开始兴奋地滔滔不绝谈论你的战前南方复兴项目。显然${he}对此了解不多，但${he}明显表明${he}对种族性游戏有强烈的恋物癖，并认为你的项目就是关于这个的。尚不清楚${he}是否甚至明白${he}正在申请让${his}自己遭受奴役。${He}没有工作，前途渺茫，而且逐渐明显的是，${he}把所有${his}的空闲时间都用来手淫和写色情历史小说，${he}还对此莫名感到自豪。${He}带着尴尬的轻笑给你发来几段精选视频和作品，称其为${his}申请。`);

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
			r.push(`${He}到达后，对历史建筑、人们和善而不失威严的举止，以及你的顶层公寓所提供的奢华感到惊叹。然而${he}很快就意识到这些并不是为${him}准备的。${He}依然相当顺从，一接到命令就迅速脱光了衣服。${He}也许不太聪明，但${he}很快就明白了。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He}一到就被粗暴地推上舞台，台前是一小群衣着考究、准备参加奴隶拍卖的市民。这些潜在的主人将拍卖牌高高举起，指向舞台，而拍卖师则带着令人作呕的兴奋神情，用尖锐刺耳的声音回应。几分钟后，随着价格像污血般迅速攀升，一位满脸贪婪的胜者终于现身，拍卖师嘶吼着宣布：“成交！”还没等这名新奴隶反应过来， ${he}就被一位满脸淫笑、眼神中充满兽欲的绅士粗暴地拖走，他的手指紧紧掐住奴隶的脖子，将其拽离舞台，仿佛那不过是一块肮脏的肉，被随意丢弃。`;
		}
	}
};
