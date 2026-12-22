App.Events.recFSNeoImperialist = class recFSNeoImperialist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSNeoImperialist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {minAge: 22, maxAge: 28, disableDisability: 1});
		slave.origin = "一名前旧世界士兵因$he不愿谈及的原因被不光彩地退伍，$he在将你们尚武的帝国社会浪漫化之后，向您提供了$himself。";
		slave.devotion = random(5, 20);
		slave.trust = random(0, 5);
		slave.career = "a soldier";
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(-10, 10), undefined, undefined, 0, 0);
		slave.muscles = 60;
		slave.face = random(15, 50);
		slave.skill.whoring = 0;
		slave.skill.entertainment = 0;
		slave.skill.combat = 70;
		slave.intelligence = random(-50, 50);
		slave.intelligenceImplant = 0;
		slave.teeth = "normal";

		const {
			He,
			his, he, him, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自旧世界的一间私人公寓。来电者是一名${woman}，说话语气粗哑而严肃，解释说${he}曾是旧世界军队中的一名士兵，因表现出色服役多年，后来因某起事件被不光彩地退伍，而当你问起时，${he}拒绝谈论此事。${He}说，在旧世界摇摇欲坠的经济中，没有钱的人已经容不下疲惫的老狗，而${his}真正仅有的选择是屈就卑微的奴役或公开的奴隶制。${He}说，${he}听说你的帝国社会看重战士和荣誉，而且${he}更愿意生活在一个${his}的技能有价值的地方——哪怕是作为奴隶。应你的要求，${he}送来了一份包含${his}个人数据的档案。`);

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
			r.push(`${He} 粗声粗气、泰然自若地现身，或者至少受过足够训练，能装出粗声粗气、泰然自若的样子，在`);
			if (canSee(slave)) {
				r.push(`明亮的灯光`);
			} else if (canHear(slave)) {
				r.push(`刺耳的声音`);
			} else {
				r.push(`奇怪的感觉`);
			}
			r.push(`你的生态建筑，以及维持它们的超高科技与封建社会组织结构的结合。当你命令${him}脱光衣服时，${his}冷峻的面容有一瞬间的动摇，但随即恢复如常，${he}脱下${his}裤子，露出${his}肌肉发达的身体，没有再多说一句抗议的话。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He}到达时神色冷峻而粗犷，不让生态建筑中陌生的气味和声响对${his}的心智产生任何明显影响。看来${he}已经就沦为你的奴隶这一决定下定了${his}的决心，甚至不允许一丝一毫的疑虑渗入——直到你命令${him}把一块价格牌挂到${his}胸前。${He}用冰冷的眼睛盯着你片刻，那目光传达出一种深切的被背叛感，然后一言不发地离开了，由你的一名奴隶陪同。你无法判断${his}的顺从是为了不让你享受到反应带来的快感，还是单纯的坚忍。`;
		}
	}
};
