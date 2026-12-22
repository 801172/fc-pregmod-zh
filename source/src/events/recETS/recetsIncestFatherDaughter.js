App.Events.recetsIncestFatherDaughter = class recetsIncestFatherDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seeDicks !== 0,
			() => V.seeIncest !== 0,
			() => !FutureSocieties.isActive('FSRestart'),
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `父女乱伦`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "奴役他人";
		const contractCost = 10000 * 2;
		const father = GenerateNewSlave("XY", {
			minAge: Math.max(V.potencyAge + 20, V.fertilityAge + 20, V.minimumSlaveAge + 20), maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1
		});
		father.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		father.devotion = random(-15, 15);
		father.trust = random(-15, 15);
		father.oldDevotion = father.devotion;
		father.dick = 4;
		father.balls = 3;
		father.scrotum = 3;
		father.skill.penetrative = 60;
		father.face = 15;
		father.faceShape = "masculine";
		father.clothes = "conservative clothing";
		setHealth(father, jsRandom(20, 40), 0, 0, 0);
		father.energy = Math.max(father.energy, 40);
		father.attrXX = Math.max(father.attrXX, 70);
		if (father.behavioralFlaw === "hates women") {
			father.behavioralFlaw = "none";
		}
		father.behavioralQuirk = "sinful";
		father.canRecruit = 0;
		father.relationship = 3;

		const daughter = generateRelatedSlave(father, "daughter");
		daughter.career = "a student";
		daughter.vagina = 3;
		daughter.clit = 1;
		daughter.ovaries = 1;
		daughter.voice = 2;
		daughter.skill.vaginal = 50;
		daughter.boobs = (random(3, 6) * 100);
		daughter.faceShape = "cute";
		daughter.energy = Math.max(daughter.energy, 40);
		daughter.attrXY = Math.max(daughter.attrXY, 70);
		if (daughter.behavioralFlaw === "hates men") {
			daughter.behavioralFlaw = "none";
		}
		daughter.behavioralQuirk = "none";
		daughter.sexualQuirk = "perverted";
		daughter.relationship = 3;
		daughter.relationshipTarget = father.ID;

		father.relationshipTarget = daughter.ID;

		if (V.seePreg) {
			while (daughter.actualAge < daughter.pubertyAgeXX) {
				ageSlave(daughter, true);
			}
			daughter.preg = random(20, 30);
			daughter.pregType = either(1, 1, 1, 1, 1, 2, 2, 3);
			daughter.pregSource = father.ID;
			daughter.pregWeek = daughter.preg;
			SetBellySize(daughter);
			discoverPregnancy(daughter, true);
			WombChangeGene(daughter, "fatherName", father.slaveName);
			WombChangeGene(daughter, "motherName", daughter.slaveName);
		}

		const {
			He,
			he, his
		} = getPronouns(father);
		const {
			His2,
			daughter2, his2, him2
		} = getPronouns(daughter).appendSuffix("2");
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共电话亭，这通常表明另一头的人是一个决定把奴役看得比无家可归更重的流浪者。然而在这种情况下，事情更为不寻常——来电者听起来很紧张，但除此之外很正常。他们断断续续地、低声地解释说，他们是一位父亲和${daughter2}，在${his}妻子发现${he}与他们的${daughter2}发生性关系后，不得不逃离家中。${V.seePreg ? `${His2} 隆起的腹部就是明证。 ` : ``}她们觉得，即使作为奴隶一起生活在生态建筑里，也比她们目前在街头的生活要好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据对方发来的、描述其身体和技能的信息，整理出一份包含资料和照片的档案，用来代替当面检查。`]);

		App.UI.DOM.appendNewElement("p", node, `把她们两人变成奴隶需要花费 ${cashFormat(contractCost)}。`, ["detail"]);

		const newSlaves = [father, daughter];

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
			newSlave(father);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", father);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", daughter);
			return [
				`${daughter2}高兴地欢呼，并拥抱${his2}如释重负的父亲。${He}俯身深深亲吻${him2}。他们应该会成为你顶层公寓里有趣的成员。`,
				newSlaveIncestSex(father, daughter)
			];
		}
	}
};
