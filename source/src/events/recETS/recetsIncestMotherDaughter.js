App.Events.recetsIncestMotherDaughter = class recetsIncestMotherDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `母女乱伦`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "奴役他人";
		const contractCost = 10000 * 2;
		const mother = GenerateNewSlave("XX", {
			minAge: Math.max(V.fertilityAge + 20, V.minimumSlaveAge + 20), maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1
		});
		mother.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		mother.career = "a housewife";
		mother.devotion = random(-15, 15);
		mother.trust = random(-15, 15);
		mother.oldDevotion = mother.devotion;
		mother.vagina = 2;
		mother.ovaries = 1;
		mother.counter.birthsTotal++;
		mother.face = random(15, 60);
		mother.skill.vaginal = 35;
		mother.anus = 1;
		mother.boobs += 600;
		mother.lactation = 1;
		mother.lactationDuration = 2;
		mother.boobsImplant = 0;
		mother.boobsImplantType = "none";
		mother.butt += 2;
		mother.buttImplant = 0;
		mother.buttImplantType = "none";
		mother.clothes = "conservative clothing";
		setHealth(mother, jsRandom(20, 40), 0, 0, 0);
		mother.pubicHStyle = "bushy";
		mother.energy = Math.max(mother.energy, 40);
		mother.attrXX = Math.max(mother.attrXX, 70);
		if (mother.behavioralFlaw === "hates women") {
			mother.behavioralFlaw = "none";
		}
		mother.behavioralQuirk = "sinful";
		mother.canRecruit = 0;
		mother.relationship = 3;

		const daughter = generateRelatedSlave(mother, "daughter");
		daughter.career = "a student";
		daughter.vagina = 0;
		daughter.counter.birthsTotal = 0;
		daughter.skill.vaginal = 15;
		daughter.anus = 0;
		daughter.boobs = Math.max(daughter.boobs - 300, 0);
		daughter.lactation = 0;
		daughter.lactationDuration = 0;
		daughter.boobsImplant = 0;
		daughter.boobsImplantType = "none";
		daughter.energy = Math.max(daughter.energy, 40);
		daughter.attrXX = Math.max(daughter.attrXX, 70);
		if (daughter.behavioralFlaw === "hates women") {
			daughter.behavioralFlaw = "none";
		}
		daughter.relationship = 3;
		daughter.relationshipTarget = mother.ID;

		mother.relationshipTarget = daughter.ID;

		const {
			He,
			he, his
		} = getPronouns(mother);
		const {
			daughter2, his2, him2
		} = getPronouns(daughter).appendSuffix("2");
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共电话亭，这通常意味着电话那头是个决定宁可当奴隶也不愿无家可归的流浪者。然而这次的情况更为不同寻常——来电者听起来很紧张，但除此之外很正常。他们吞吞吐吐、低声解释说，他们是一位母亲和${daughter2}，在${his}丈夫发现${he}与他们的${daughter2}发生性关系后，不得不逃离家园。他们觉得一起在生态建筑里生活，哪怕是当奴隶，也比现在流落街头要好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据对方发来的、描述其身体和技能的信息，整理出一份包含资料和照片的档案，用来代替当面检查。`]);

		App.UI.DOM.appendNewElement("p", node, `把她们两人变成奴隶需要花费 ${cashFormat(contractCost)}。`, ["detail"]);

		const newSlaves = [mother, daughter];

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`把两个都买下`, both, `这将花费${cashFormat(contractCost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役他们所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {Array<string | HTMLElement>} */
		function both() {
			newSlave(daughter);
			newSlave(mother);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", mother);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", daughter);
			return [
				`${daughter2}高兴地欢呼，并拥抱${his2}如释重负的母亲。${He}俯身深深亲吻${him2}。他们应该会成为你顶层公寓里有趣的成员。`,
				newSlaveIncestSex(mother, daughter)
			];
		}
	}
};
