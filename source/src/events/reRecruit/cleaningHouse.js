App.Events.recCleaningHouse = class recCleaningHouse extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => V.rep > 16000,
			() => (random(1, 100) < V.rep/1000) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.cash >= 50000
		];
	}

	get eventName() {
		return "Cleaning House";
	}

	execute(node) {
		const slave = makeSlave();
		const {his, girl} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];

		r.push(`作为新自由城市世界的一位知名巨擘，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息通过给你。不过，有一类信息无论内容如何总能送到你面前，那就是与权势人物的有利可图交易。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这通电话来自一个公共信息亭，这通常意味着电话那头是个决定宁可当奴隶也不愿无家可归的流浪者，而非上流社会人士。不过这通电话正如你所料，有所不同。电话那头的人一自我介绍，你就立刻明白助手为何要引起你的注意。来电者是一个旧世界王国的国王，由于他的提议带有阴谋性质，他通过无法追踪的方式联系你。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`他解释说，他的一个${girl}仆人${slave.slaveName}被他那个蠢儿子弄怀孕了，他想把${girl}和${his}这两个爱管闲事的同事卖给你，好清理门户并掩盖此事。`);
		if (FutureSocieties.isActive('FSRepopulationFocus')) {
			r.push(`有机会得到一位孕妇和几个像样的奴隶，你感到颇为欣喜。`);
		} else {
			r.push(`你并不特别关心这次怀孕，但听起来你能从中得到几个不错的奴隶。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `他的报价是每人 ${cashFormat(10000)}，总计 ${cashFormat(50000)}。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 50000;
		const responses = [];
		responses.push(new App.Events.Result(`Accept the offer`, accept));
		const newSlaves = [slave];
		for (let reRec = 0; reRec < 4; reRec++) {
			const s = GenerateNewSlave("XX", {minAge: 8, maxAge: 32, disableDisability: 1});
			s.face = random(20, 100);
			s.intelligence = random(20, 60);
			s.intelligenceImplant = 0;
			s.origin = "在$he表示知道王子与另一名仆人的私情后，你从一位国王手中买下了$him。";
			s.career = "a maid";
			s.clothes = "a nice maid outfit";
			s.devotion = random(-20, 20);
			s.trust = random(-20, 20);
			setHealth(s, jsRandom(0, 20), undefined, undefined, 0, 0);
			s.weight = random(-20, 60);
			s.waist = random(-40, 0);
			newSlaves.push(s);
		}

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));

		App.Events.addResponses(node, responses);

		function accept() {
			const node = new DocumentFragment();
			let r = [];
			r.push(`你同意购买这些仆人并汇款。第二天，一架看起来相当昂贵的垂直起降飞行器飞来，卸下一群困惑而惊恐的奴隶，他们穿着女仆装，每套四肢上都戴着一副镣铐。`);
			for (const slave of newSlaves) {
				cashX(forceNeg(contractCost/5), "slaveTransfer", slave);
				newSlave(slave);
			}
			App.Events.addNode(node, r);
			return node;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {minAge: V.fertilityAge, maxAge: 22, disableDisability: 1});
			slave.face = random(60, 100);
			slave.intelligence = random(30, 100);
			slave.intelligenceImplant = 15;
			slave.origin = "你从一位国王手中买下了$him，因为他的儿子在$his子宫里留下了私生继承人。";
			slave.career = "a maid";
			slave.clothes = "a nice maid outfit";
			slave.devotion = random(-20, 20);
			slave.trust = random(-90, -80);
			setHealth(slave, jsRandom(0, 20), undefined, undefined, 0, 10);
			slave.skill.vaginal = 30;
			slave.skill.anal = 15;
			slave.skill.oral = 50;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 0;
			slave.vagina = 1;
			slave.anus = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.weight = random(-20, 0);
			slave.waist = random(-40, 0);
			slave.muscles = 0;
			slave.shoulders = random(-2, 0);
			slave.boobs += 100;
			slave.canRecruit = 0;
			slave.pubertyXX = 1;
			slave.preg = 20;
			slave.pregWeek = 20;
			slave.pregType = 1;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			return slave;
		}
	}
};
