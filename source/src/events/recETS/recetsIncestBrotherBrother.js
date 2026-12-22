App.Events.recetsIncestBrotherBrother = class recetsIncestBrotherBrother extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `兄弟乱伦`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "奴役他人";
		const contractCost = 10000 * 2;
		const brother1 = GenerateNewSlave("XY", {
			minAge: Math.max(V.potencyAge + 2, V.minimumSlaveAge + 2), maxAge: 20, ageOverridesPedoMode: 1, disableDisability: 1
		});
		brother1.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		brother1.career = "a dropout";
		brother1.devotion = random(-15, 15);
		brother1.trust = random(-15, 15);
		brother1.oldDevotion = brother1.devotion;
		brother1.face = random(15, 40);
		brother1.clothes = "conservative clothing";
		setHealth(brother1, jsRandom(20, 40), 0, 0, 0);
		brother1.pubicHStyle = "bushy";
		brother1.energy = Math.max(brother1.energy, 40);
		brother1.attrXY = Math.max(brother1.attrXY, 70);
		if (brother1.behavioralFlaw === "hates men") {
			brother1.behavioralFlaw = "none";
		}
		brother1.behavioralQuirk = "sinful";
		setMissingParents(brother1);
		brother1.canRecruit = 0;
		brother1.relationship = 3;

		const brother2 = generateRelatedSlave(brother1, "younger brother");
		brother2.career = "a dropout";
		brother2.pubicHStyle = "shaved";
		brother2.dick += 2;
		brother2.balls += 2;
		brother2.scrotum = brother2.balls;
		if (brother2.foreskin) {
			brother2.foreskin = brother2.dick;
		}
		brother2.energy = Math.max(brother2.energy, 40);
		brother2.attrXY = Math.max(brother2.attrXY, 70);
		if (brother2.behavioralFlaw === "hates men") {
			brother2.behavioralFlaw = "none";
		}
		brother2.relationship = 3;
		brother2.relationshipTarget = brother1.ID;
		brother1.relationshipTarget = brother2.ID;

		const {sister} = getPronouns(brother1);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共信息亭，通常意味着电话那头是一个决定选择奴役而非无家可归的流浪者。然而在这种情况下，事情更为不寻常——来电者听起来很紧张，但除此之外很正常。他们吞吞吐吐地低声解释说，他们是两个${sister}，在父母发现他们彼此发生性关系后不得不逃离家中。他们觉得，一起生活在生态建筑里，即使是作为奴隶，也比目前流落街头的生活更好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据对方发来的、描述其身体和技能的信息，整理出一份包含资料和照片的档案，用来代替当面检查。`]);

		App.UI.DOM.appendNewElement("p", node, `把她们两人变成奴隶需要花费 ${cashFormat(contractCost)}。`, ["detail"]);

		const newSlaves = [brother1, brother2];

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`把两个都买下`, both, `这将花费${cashFormat(contractCost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役他们所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {Array<string|HTMLElement>} */
		function both() {
			newSlave(brother2);
			newSlave(brother1);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", brother1);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", brother2);
			return [
				`他们紧紧相拥，年长的${sister}把手伸进年轻者的裤子里。他们应该会是你顶层公寓里有趣的添头。`,
				newSlaveIncestSex(brother1, brother2)
			];
		}
	}
};
