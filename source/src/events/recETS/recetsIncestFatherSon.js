App.Events.recetsIncestFatherSon = class recetsIncestFatherSon extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `父子乱伦`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "奴役他人";
		const contractCost = 10000 * 2;
		const father = GenerateNewSlave("XY", {
			minAge: Math.max(V.potencyAge + 20, V.minimumSlaveAge + 20), maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1
		});
		father.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		father.devotion = random(-15, 15);
		father.trust = random(-15, 15);
		father.oldDevotion = father.devotion;
		father.dick = 4;
		father.balls = 3;
		father.scrotum = 3;
		father.face = random(15, 50);
		father.faceShape = "masculine";
		father.clothes = "conservative clothing";
		setHealth(father, jsRandom(20, 40), 0, 0, 0);
		father.energy = Math.max(father.energy, 40);
		father.attrXY = Math.max(father.attrXY, 70);
		if (father.behavioralFlaw === "hates men") {
			father.behavioralFlaw = "none";
		}
		father.behavioralQuirk = "sinful";
		father.canRecruit = 0;
		father.relationship = 3;

		const son = generateRelatedSlave(father, "son");
		son.career = "a student";
		son.energy = Math.max(son.energy, 40);
		son.attrXY = Math.max(son.attrXY, 70);
		if (son.behavioralFlaw === "hates men") {
			son.behavioralFlaw = "none";
		}
		son.relationship = 3;
		son.relationshipTarget = father.ID;

		father.relationshipTarget = son.ID;

		const {
			he, his
		} = getPronouns(father);
		const {
			daughter2, his2
		} = getPronouns(son).appendSuffix("2");
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共电话亭，这通常意味着电话那头是个决定宁可当奴隶也不愿无家可归的流浪者。然而这次的情况更为不同寻常——来电者听起来很紧张，但除此之外很正常。他们吞吞吐吐、低声解释说，他们是一位父亲和${daughter2}，在${his}妻子发现${he}与他们的${daughter2}发生性关系后，不得不逃离家园。他们觉得一起在生态建筑里生活，哪怕是当奴隶，也比现在流落街头要好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据对方发来的、描述其身体和技能的信息，整理出一份包含资料和照片的档案，用来代替当面检查。`]);

		App.UI.DOM.appendNewElement("p", node, `把她们两人变成奴隶需要花费 ${cashFormat(contractCost)}。`, ["detail"]);

		const newSlaves = [father, son];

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
			newSlave(son);
			newSlave(father);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", father);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", son);
			return [
				`那位父亲紧紧搂住${his}${daughter2}，一只手滑进了${his2}的裤子里。他们应该会是你顶层公寓里有趣的添头。`,
				newSlaveIncestSex(father, son)
			];
		}
	}
};
