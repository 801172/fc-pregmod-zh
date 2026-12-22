App.Events.recFSSlaveProfessionalismTwo = class recFSSlaveProfessionalismTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSSlaveProfessionalism > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {minAge: 20, maxAge: 36, disableDisability: 1});
		slave.career = "a servant";
		slave.origin = "$He 在 $himself 被 $his 已故主人的近亲释放后，将 $himself 献出接受自愿奴役。";
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.devotion = random(60, 80);
		slave.trust = random(60, 80);
		slave.intelligence = 100;
		slave.intelligenceImplant = 30;
		setHealth(slave, jsRandom(40, 60), undefined, undefined, 0, 0);
		slave.anus = 2;
		if (slave.vagina >= 0) {
			slave.vagina = 2;
			slave.skill.vaginal = 100;
		} else {
			slave.skill.penetrative = 100;
		}
		slave.weight = random(-10, 10);
		slave.skill.oral = 100;
		slave.skill.anal = 100;
		slave.skill.whoring = 100;
		slave.skill.entertainment = 100;
		slave.skill.combat = 40;
		slave.behavioralFlaw = "none";
		slave.sexualFlaw = "none";

		const {
			He,
			he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一位来自另一座生态建筑，这相当不寻常。出现在你面前的是一位谦逊却显然教养良好的自由公民。${He} 直接说道，`);
		r.push(Spoken(slave, `“我从骨子里就是个奴隶，毫无反抗的天性。我不浪费你的时间，长话短说——我的主人最近死了，他的继任者把我放了。我从小就被训练成一个顺从的奴隶，我的身体和灵魂都只为侍奉主人而存在，如今他已不在，我活着还有什么意义？我愿意把自己完全交给你，求你把我从这所谓的<i>自由</i>中拯救出来，让我重新沦为你的奴隶，只有在你的鞭子下，我才能找到真正的归属。”`));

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
			r.push(`从你见到${him}的第一刻起，${he}就表现得像个理想的奴隶。重新奴役${him}几乎不费吹灰之力。尽管${he}竭力礼貌地掩饰，你仍能感受到从${him}身上散发出的喜悦。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `从你第一眼看到${him}起，${he}就表现得像一个理想的奴隶。即使当买家的代理人来把${him}带走时，你仍能感觉到从${him}身上散发出的喜悦。`;
		}
	}
};
