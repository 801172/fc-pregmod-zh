App.Events.recetsPoshMotherDaughter = class recetsPoshMotherDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Posh Mother Daughter`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		let r = [];

		let pram = new GenerateNewSlavePram();
		Object.assign(pram, {
			minAge: Math.max(V.fertilityAge + V.minimumSlaveAge + 1, 16), maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1, race: "nonslave"
		});
		const contractCost = 1500;
		const mother = GenerateNewSlave("XX", pram);
		mother.origin = "$He是在你催收$his商业债务后被奴役的。";
		mother.career = "a business owner";
		mother.devotion = random(-15, 15);
		mother.trust = random(-15, 15);
		mother.oldDevotion = mother.devotion;
		mother.oldTrust = mother.trust;
		mother.vagina = 2;
		mother.ovaries = 1;
		mother.counter.birthsTotal++;
		mother.face = 15;
		mother.skill.vaginal = 15;
		mother.anus = 0;
		mother.skill.anal = 0;
		mother.boobs += 400;
		mother.boobsImplant = 400;
		mother.boobsImplantType = "normal";
		mother.butt++;
		mother.buttImplant = 1;
		mother.buttImplantType = "normal";
		mother.clothes = "nice business attire";
		setHealth(mother, jsRandom(20, 40), 0, 0, 0);
		mother.pubicHStyle = "neat";
		mother.underArmHStyle = "shaved";
		mother.canRecruit = 0;
		let cost = slaveCost(mother);
		cost -= 1500;

		const daughter = generateRelatedSlave(mother, "daughter");
		daughter.origin = "家族生意失败时，你连同$his的母亲一起获得了$him。";
		daughter.career = daughter.actualAge < 16 ? "一名私立学校的学生" : "an intern";
		daughter.devotion -= 25;
		daughter.trust -= 10;
		daughter.oldDevotion = daughter.devotion;
		daughter.oldTrust = daughter.trust;
		daughter.boobs = Math.max(daughter.boobs - 200, 100);
		if (daughter.boobs >= 400) { // if daughter is physically mature enough to have at least natural B-cups, she's had them enhanced
			daughter.boobs += 200;
			daughter.boobsImplant = 200;
			daughter.boobsImplantType = "normal";
		} else { // otherwise, clear implants inherited from mother's data
			daughter.boobsImplant = 0;
			daughter.boobsImplantType = "none";
		}
		daughter.buttImplant = 0;
		daughter.buttImplantType = "none";
		daughter.vagina = 0;
		daughter.skill.vaginal = 0;
		daughter.behavioralQuirk = "none";
		daughter.behavioralFlaw = "arrogant";

		const {
			His, He,
			his, he, him, woman
		} = getPronouns(mother);
		const {
			He2, His2,
			daughter2, he2, his2, him2
		} = getPronouns(daughter).appendSuffix("2");

		App.Events.addParagraph(node, [`一个${mother.actualAge > 24 ? "n older" : " young"} ${woman} 代表${his}家族企业前来见你。${He} 长得够漂亮，但极难打交道。${He} 极力推动一笔对${him}极为有利的交易，甚至不惜俯身在你办公桌前，让你透过${his}的商务装大饱眼福，那乳沟多半是动过手脚的。就在你争辩时，办公桌上悄然出现一条提醒：${his}家族企业实际上已濒临破产。你只需用拇指一按，就能收购足够多的${his}债务，从而奴役${him}。更有甚者，${his} ${daughter2} ${daughter.actualAge === V.minimumSlaveAge ? "just came of age and became" : "is"} 还是这门生意里的合伙人。${He2} 也在局中。根据桌上的报告，${he2} 很可能是个被宠坏的小贱人。`]);

		App.Events.addParagraph(node, [`奴役母亲将花费${cashFormat(contractCost)}。或者，你可以将你的权利卖给${him}。包括成本在内，这将带来${cashFormat(cost - contractCost)}。作为第三种选择，你可以在${cashFormat(contractCost * 2)}的情况下奴役母亲和${daughter2}，但你将无法先检查${daughter2}。`]);

		const newSlaves = [mother]; /* caller doesn'不想让亲戚牵扯进来，所以你不't get to inspect her even if you can force a sale */

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave the mother`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来 ${cashFormat(cost - contractCost)}`));
			if (V.cash >= (contractCost * 2)) {
				choices.push(new App.Events.Result(`操纵${him}把母亲和${daughter2}都变成奴隶`, both, `这将花费 ${cashFormat(contractCost * 2)}`));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			newSlave(mother);
			cashX(forceNeg(contractCost), "slaveTransfer", mother);
			return `你用拇指按下桌面界面，然后让${him}阅读显示内容、脱光衣服，并向你展示${his}的身体。${He}困惑地皱起${his}的眉头，开始咒骂你，但还是照读了。${him}恍然大悟，${he}直视你的眼睛好一会儿——然后垂下了${his}的目光。${He}对自由城市了解得足够多，能够理解。${He}站起身，难过地脱掉${his}的衬衫和长裤。按照命令，${he}缓慢地为你转身。然后，${he}背对着你弯下腰，掰开${his}的臀部展示${his}的孔洞。不出所料，${he}的小穴已经用得不少，但显然从未被操过屁眼。这会改变的。`;
		}

		function sell() {
			cashX((cost - contractCost), "slaveTransfer", mother);
			return `${mother.slaveName} 毫无怨言地接受再次被转卖。 ${He}'s merely exchanged one unknown owner for another. For all ${he} knows ${his} 新买家不会像你那样虐待人。 ${He} would be less complacent if ${he} knew who ${his} buyers are; ${he}'一小时内就会被关进拱廊里。`;
		}

		function both() {
			const frag = new DocumentFragment();
			r = [];
			newSlave(mother);
			cashX(forceNeg(contractCost), "slaveTransfer", mother);
			newSlave(daughter);
			cashX(forceNeg(contractCost), "slaveTransfer", daughter);

			mother.devotion -= 25;
			r.push(`你用拇指按下桌面界面，然后让${him}阅读显示内容、脱光衣服，并向你展示${his}的身体。${He}困惑地皱起${his}的眉头，开始咒骂你，但还是照读了。${him}恍然大悟，${he}直视你的眼睛好一会儿——随后垂了下去`);
			if (hasBothLegs(mother)) {
				r.push(`${his} knees`);
			} else {
				r.push(`the floor`);
			}
			r.push(`并开始为${his} ${daughter2}的自由求情。${He}对自由城市了解得足够多，对于你完全无视${him}并不感到意外。${He}站起身，难过地脱掉${his}的衬衫和长裤。按照命令，${he}缓慢地为你转身。然后，${he}背对着你弯下腰，掰开${his}的臀部展示${his}的孔洞。不出所料，${he}的小穴已经用得不少，但显然从未被操过屁眼。这会改变的。`);
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`${His} ${daughter2}怒气冲冲地走进来，质问你为什么把${him2}叫到这里。${He2}看到${his2}的母亲赤身裸体跪在你旁边，听到${him2}身后的门咔哒一声关上并锁住，等明白过来时已经太晚，来不及逃跑了。${He2}开始用${his2}最大的嗓门对你和${his2}的母亲尖叫，并且一直保持着惊人的音量，直到你把${him2}的嘴堵上。当你剥光并捆绑${his} ${daughter2}挣扎的身体时，${His2}的母亲没有动身阻拦。`]);
			return frag;
		}
	}
};
