App.Events.recFSRepopulationEffortsTwo = class recFSRepopulationEffortsTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSRepopulationFocus > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const pram = {disableDisability: 1};
		if (V.pedoMode === 1) {
			pram.minAge = V.fertilityAge;
			pram.maxAge = 18;
			pram.ageOverridesPedoMode = 1;
		} else {
			pram.minAge = 18;
			pram.maxAge = 30;
		}
		const slave = GenerateNewSlave("XX", pram);
		slave.origin = "$He把$himself卖给你，希望有朝一日能生育孩子。";
		setHealth(slave, jsRandom(40, 60), undefined, undefined, 0, 0);
		slave.devotion = random(25, 35);
		slave.trust = random(20, 25);
		slave.vagina = 2;
		slave.trueVirgin = 1;
		slave.preg = -2;

		const {
			He, His,
			his, he, him
		} = getPronouns(slave);
		const {say} = getEnunciation(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于你的私人助理不得不采取极其残酷的手段来筛选。${HeA}只将那些真正至关重要的信息递到你面前。然而，有一类信息无论内容多么荒谬或低劣，总是能够毫无阻碍地穿越层层过滤，直达你手中——那就是那些自愿请求被奴役的卑微恳求。随着这个新世界的不断成形，这类请求已不再稀少，反而愈发频繁，仿佛无数卑微的躯体正渴望着被彻底支配与践踏。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(
			`这通电话来自一个公共信息亭，这通常意味着另一端的人是个流浪者，决定宁可当奴隶也不愿无家可归。结果并非如此，你自然感到惊讶；视频通话中的年轻女子衣着还算得体，只是似乎正为什么事相当心烦。`,
			Spoken(slave, `"我……不能生孩子，"`),
			`${he}含着渐涌的泪水${say}。`,
			Spoken(slave, `“我一直梦想成为母亲，但我天生不育……我听说有传言说${V.arcologies[0].name}有治疗不孕的方法，如果你愿意帮我，我很想${(V.PC.title === 1) ? "have your children" : "get pregnant for you"}。哪怕我的余生都奉献给做母亲……我也愿意……”`)
		);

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
			r.push(`当${he}到来时，${he}活脱脱是一个在极暗隧道尽头看见曙光的人。${He}迫不及待要开始为你生孩子了。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, ${he} 完全是一副在漆黑隧道尽头看到曙光之人的模样。 ${He} can't wait to get started making babies for you. A purchaser's agent arrives to take charge of ${him} and ${he} pleads not to leave ${him} infertile. You abate ${his} fears, ${his} fertility will be restored. ${His} 新主人喜欢用生育药剂做实验; ${he}'ll quickly be pregnant with ${(V.seeHyperPreg === 1) ? "dozens of children" : "multiples"}. ${His} 一想到这一点，脸上就露出光彩。 ${He}'ll finally have all the children ${he}'d dreamed of.`;
		}
	}
};
