App.Events.recetsIncestBrotherSister = class recetsIncestBrotherSister extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seeDicks !== 0,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Brother Sister Incest `;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const contractCost = 10000 * 2;
		const sis = GenerateNewSlave("XX", {
			minAge: Math.max(V.fertilityAge, V.potencyAge + 2, V.minimumSlaveAge + 2), maxAge: 20, ageOverridesPedoMode: 1, disableDisability: 1
		});
		sis.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		sis.career = "a dropout";
		sis.devotion = random(-15, 15);
		sis.trust = random(-15, 15);
		sis.oldDevotion = sis.devotion;
		sis.ovaries = 1;
		sis.vagina = 1;
		sis.face = random(15, 40);
		sis.skill.vaginal = 15;
		sis.clothes = "cutoffs and a t-shirt";
		setHealth(sis, jsRandom(20, 40), 0, 0, 0);
		sis.pubicHStyle = "in a strip";
		sis.energy = Math.max(sis.energy, 40);
		sis.attrXY = Math.max(sis.attrXY, 70);
		if (sis.behavioralFlaw === "hates men") {
			sis.behavioralFlaw = "none";
		}
		sis.behavioralQuirk = "sinful";
		setMissingParents(sis);
		sis.canRecruit = 0;
		sis.relationship = 3;

		const bro = generateRelatedSlave(sis, "younger brother");
		bro.pubicHStyle = "shaved";
		bro.energy = Math.max(bro.energy, 40);
		bro.attrXX = Math.max(bro.attrXX, 70);
		if (bro.behavioralFlaw === "hates women") {
			bro.behavioralFlaw = "none";
		}
		bro.relationship = 3;
		bro.relationshipTarget = sis.ID;

		sis.relationshipTarget = bro.ID;

		if (V.seePreg) {
			while (bro.actualAge < bro.pubertyAgeXY) {
				ageSlave(bro, true);
			}
			sis.preg = random(20, 30);
			sis.pregType = either(1, 1, 1, 1, 1, 2, 2, 3);
			sis.pregSource = bro.ID;
			sis.pregWeek = sis.preg;
			SetBellySize(sis);
			discoverPregnancy(sis, true);
			WombChangeGene(sis, "fatherName", bro.slaveName);
			WombChangeGene(sis, "motherName", sis.slaveName);
		}

		const {
			His, sister
		} = getPronouns(sis);
		const {
			sister2
		} = getPronouns(bro).appendSuffix("2");
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共亭，这通常表明电话那头的人是个居无定所、决定以奴隶身份代替无家可归的人。然而这次的情况更不寻常——来电者听起来很紧张，但除此之外还算正常。他们吞吞吐吐、低声解释说，他们是一对 ${sister2} 和 ${sister}，在父母发现他们彼此发生性关系后不得不逃离家门。${V.seePreg ?`${His} 隆起的腹部就是明证。 ` : ``}他们觉得，即使作为奴隶，一起住在生态建筑里也比他们现在在街上的生活要好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据对方发来的、描述其身体和技能的信息，整理出一份包含资料和照片的档案，用来代替当面检查。`]);

		App.UI.DOM.appendNewElement("p", node, `把她们两人变成奴隶需要花费 ${cashFormat(contractCost)}。`, ["detail"]);

		const newSlaves = [sis, bro];

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Buy them both`, both, `这将花费${cashFormat(contractCost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役他们所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {Array<string | HTMLElement>} */
		function both() {
			newSlave(bro);
			newSlave(sis);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", sis);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", bro);
			return [
				`他们开心地欢呼，紧紧拥抱在一起。他们应该会成为你顶层公寓里有趣的新成员。`,
				newSlaveIncestSex(sis, bro)
			];
		}
	}
};
