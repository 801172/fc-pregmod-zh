App.Events.recetsIncestMotherSon = class recetsIncestMotherSon extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seeDicks !== 0,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Mother Son Incest`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const contractCost = 10000 * 2;
		const mother = GenerateNewSlave("XX", {
			minAge: Math.max(V.fertilityAge + 20, V.potencyAge + 20, V.minimumSlaveAge + 20), maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1
		});
		mother.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		mother.career = "a housewife";
		mother.devotion = random(-15, 15);
		mother.trust = random(-15, 15);
		mother.oldDevotion = mother.devotion;
		mother.oldTrust = mother.trust;
		mother.vagina = 2;
		mother.ovaries = 1;
		mother.counter.birthsTotal++;
		mother.face = 15;
		mother.skill.vaginal = 35;
		mother.anus = 1;
		mother.boobs += 600;
		mother.boobsImplant = 0;
		mother.boobsImplantType = "none";
		mother.butt += 2;
		mother.buttImplant = 0;
		mother.buttImplantType = "none";
		mother.clothes = "conservative clothing";
		setHealth(mother, jsRandom(20, 40), 0, 0, 0);
		mother.pubicHStyle = "bushy";
		mother.energy = Math.max(mother.energy, 40);
		mother.attrXY = Math.max(mother.attrXY, 70);
		if (mother.behavioralFlaw === "hates men") {
			mother.behavioralFlaw = "none";
		}
		mother.behavioralQuirk = "sinful";
		mother.canRecruit = 0;
		mother.relationship = 3;

		const son = generateRelatedSlave(mother, "son");
		son.career = "a student";
		son.faceShape = "cute";
		son.boobs = 100;
		son.anus = 0;
		son.skill.penetrative = 15;
		son.energy = Math.max(son.energy, 40);
		son.attrXX = Math.max(son.attrXX, 70);
		if (son.behavioralFlaw === "hates women") {
			son.behavioralFlaw = "none";
		}
		son.behavioralQuirk = "none";
		son.sexualQuirk = "perverted";
		son.relationship = 3;
		son.relationshipTarget = mother.ID;

		mother.relationshipTarget = son.ID;

		if (V.seePreg) {
			while (son.actualAge < son.pubertyAgeXY) {
				ageSlave(son, true);
			}
			mother.lactation = 1;
			mother.lactationDuration = 2;
			mother.preg = random(20, 30);
			mother.pregType = either(1, 1, 1, 1, 1, 2, 2, 3);
			mother.pregSource = son.ID;
			mother.pregWeek = mother.preg;
			SetBellySize(mother);
			discoverPregnancy(mother, true);
			WombChangeGene(mother, "fatherName", son.slaveName);
			WombChangeGene(mother, "motherName", mother.slaveName);
		}

		const {He, his} = getPronouns(mother);
		const {
			daughter2, his2, him2
		} = getPronouns(son).appendSuffix("2");
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const children = mother.pregType > 1 ? "children" : "child";

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共信息亭，这通常表明电话那头的人是个暂住者，选择以被奴役代替无家可归。不过这一次情况更不寻常——来电者似乎很紧张，但除此之外很正常。他们断断续续地低声解释说，他们是一位母亲和 ${daughter2}，在 ${his} 丈夫 ${V.seePreg ?`found out ${his} rounded middle contained not his ${children}, but his ${daughter2}'s` : `当场抓到他们乱伦`}. 她们觉得，即使作为奴隶一起生活在生态建筑里，也比她们在街头的新生活要好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据他们发送的、描述自己身体和技能的信息，汇编成一份包含资料和照片的档案，用作当面检查的替代。`]);

		App.UI.DOM.appendNewElement("p", node, `It would cost ${cashFormat(contractCost)} to enslave the two of them.`, ["detail"]);

		const newSlaves = [mother, son];

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Buy them both`, both, `This will cost ${cashFormat(contractCost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `You lack the necessary funds to enslave them.`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {Array<string | HTMLElement>} */
		function both() {
			newSlave(son);
			newSlave(mother);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", mother);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", son);
			return [
				`这 ${daughter2} cheers happily and hugs ${his2} relieved mother. ${He} leans in and kisses ${him2} deeply. They ought to be an interesting addition to your penthouse.`,
				newSlaveIncestSex(mother, son)
			];
		}
	}
};
