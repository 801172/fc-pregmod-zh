App.Events.recForbiddenLove = class recForbiddenLove extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.rep > 16000,
			() => (random(1, 100) < V.rep/1000) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.cash >= 100000
		];
	}

	get eventName() {
		return "禁忌之爱";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, daughter} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		let r = [];

		r.push(`作为新自由城市世界的一位知名巨擘，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息通过给你。不过，有一类信息无论内容如何总能送到你面前，那就是与权势人物的有利可图交易。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这通电话来自一个公共信息亭，这通常意味着电话那头是个宁愿沦为奴隶也不愿流落街头的乞丐，而不是什么高贵的上流人士。然而，这通电话却与你预想的不同。电话那头的人一开口报上自己的身份，你就立刻明白为何助手会特别提醒你注意这通电话。来电者，是旧世界某个王国的国王，由于他的提议涉及阴谋，他不得不通过一种无法追踪的方式与你取得联系。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`他解释说，他的${daughter}，那位公主，试图嫁给一个身份不当的男人，并被对方夺去了贞操。因此，${his}准未婚夫被处决，${he}则被关进牢房。在杀掉${his}男友之后，他发现${daughter}实在难以管束，便决定宁可除掉${him}，也不愿继续背负王室中竟有如此不知检点的荡妇这一耻辱。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `他的出价固定为${cashFormat(100000)}，但你见识过${his}的事迹；如果你接受这笔交易，你的奴隶财产将大有增加。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 100000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你同意买下这位公主并汇款。第二天，一架看起来相当昂贵的垂直起降飞行器飞来，丢下一个怒气冲冲的奴隶，身着华丽的绸缎长袍，四肢被厚重的铁链紧紧锁住，每只手腕和脚踝上都挂着一副精致却残酷的镣铐。在奴役过程中，${he} 用尖锐的言语对你辱骂、讥讽、羞辱，每句都带着扭曲的恶意，让你恨不得 ${he} 被塞满污秽的布料堵住嘴，再被拖着肮脏的地面送过来，连一丝声音都发不出。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {minAge: 14, maxAge: 22, disableDisability: 1});
			slave.face = random(90, 100);
			slave.intelligence = random(60, 100);
			slave.intelligenceImplant = 30;
			slave.origin = "你买下$him，算是帮$his父亲的忙。";
			slave.career = "a princess";
			slave.prestige = 2;
			slave.prestigeDesc = "$He曾是旧世界一个王国的公主，直到$his的放荡习惯让$him自食其果，$he被流放。";
			slave.devotion = random(-100, -90);
			slave.trust = random(25, 85);
			setHealth(slave, jsRandom(0, 20), 0, 0, 0, 0);
			slave.skill.vaginal = 30;
			slave.skill.anal = 0;
			slave.skill.oral = 50;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 50;
			slave.vagina = 1;
			slave.vaginaLube = random(1, 2);
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.anus = 0;
			slave.weight = random(-20, 0);
			slave.waist = random(-40, 0);
			slave.muscles = 0;
			slave.shoulders = random(-2, 0);
			slave.behavioralFlaw = "arrogant";
			slave.canRecruit = 0;
			return slave;
		}
	}
};
