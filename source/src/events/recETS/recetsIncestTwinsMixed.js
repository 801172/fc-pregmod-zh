App.Events.recetsIncestTwinsMixed = class recetsIncestTwinsMixed extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeDicks !== 100,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Twins Mixed Incest`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const contractCost = 10000 * 2;
		const sis = GenerateNewSlave("XX", {
			minAge: Math.max(V.fertilityAge, V.potencyAge, V.minimumSlaveAge), maxAge: 20, ageOverridesPedoMode: 1, disableDisability: 1
		});
		sis.origin = "$He 提出成为你的奴隶，以保护$his的乱伦关系。";
		sis.vagina = 1;
		sis.devotion = random(-15, 15);
		sis.trust = random(-15, 15);
		sis.oldDevotion = sis.devotion;
		sis.oldTrust = sis.trust;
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

		const bro = generateRelatedSlave(sis, "twin", true);
		bro.vagina = -1;
		bro.dick = 2;
		bro.foreskin = 2;
		bro.ovaries = 0;
		bro.balls = 2;
		bro.scrotum = 2;
		bro.skill.vaginal = 0;
		bro.skill.penetrative = 15;
		bro.faceShape = "masculine";
		bro.boobs = 100;
		bro.anus = 0;
		bro.pubicHStyle = "bushy";
		bro.energy = Math.max(bro.energy, 40);
		bro.attrXX = Math.max(bro.attrXX, 70);
		if (bro.behavioralFlaw === "hates women") {
			bro.behavioralFlaw = "none";
		}
		bro.behavioralQuirk = "none";
		bro.sexualQuirk = "perverted";
		bro.clothes = "conservative clothing";
		bro.relationship = 3;
		bro.relationshipTarget = sis.ID;

		sis.relationshipTarget = bro.ID;

		if (V.seePreg) {
			sis.ovaries = 1;
			sis.preg = random(20, 30);
			sis.pregType = either(1, 1, 1, 1, 1, 2, 2, 3);
			sis.pregSource = bro.ID;
			sis.pregWeek = sis.preg;
			SetBellySize(sis);
			discoverPregnancy(sis, true);
			WombChangeGene(sis, "fatherName", bro.slaveName);
			WombChangeGene(sis, "motherName", sis.slaveName);
		}

		const {he, his} = getPronouns(sis);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const children = sis.pregType > 1 ? "children" : "child";

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`]);

		App.Events.addParagraph(node, [`这通电话来自一个公共电话亭，通常这意味着电话那头的人是个决定宁愿为奴也不愿无家可归的流浪者。但这次的情况更不寻常——打电话的是一男一女两个孩子，彼此长得一模一样；他们看起来很紧张，但除此之外并无异常。女孩吞吞吐吐地低声解释说，他们是双胞胎，在父母发现${V.seePreg ? `${he} was bearing ${his} twin brother's ${children}` : `他们在互相发生性关系`}. 她们觉得，即使作为奴隶一起生活在生态建筑里，也比她们目前在街头的生活要好。`]);

		App.Events.addParagraph(node, [`${capFirstChar(V.assistant.name)} 根据他们发送的、描述自己身体和技能的信息，汇编成一份包含资料和照片的档案，用作当面检查的替代。`]);

		App.UI.DOM.appendNewElement("p", node, `It would cost ${cashFormat(contractCost)} to enslave the two of them.`, ["detail"]);

		const newSlaves = [sis, bro];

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
			newSlave(bro);
			newSlave(sis);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", sis);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", bro);
			return [
				`They cheer happily and hug each other tightly. They ought to be an interesting addition to your penthouse.`,
				newSlaveIncestSex(sis, bro)
			];
		}
	}
};
