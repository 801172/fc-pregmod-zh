App.Events.recetsIdenticalHermPair = class recetsIdenticalHermPair extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeDicks !== 100,
			() => V.seeIncest !== 0,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Identical Hermaphrodite Pair`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const thing1 = GenerateNewSlave("XX", {
			minAge: Math.max(V.fertilityAge, V.potencyAge), maxAge: 21, ageOverridesPedoMode: 1, disableDisability: 1
		});
		thing1.origin = "$He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。";
		thing1.career = "a slave";
		thing1.devotion = random(25, 45);
		thing1.trust = random(-15, 15);
		thing1.oldDevotion = thing1.devotion;
		setHealth(thing1, jsRandom(0, 20), undefined, undefined, 0, 10);
		thing1.anus = 1;
		thing1.dick = 5;
		thing1.foreskin = thing1.dick += either(-1, 0);
		thing1.balls = 6;
		thing1.scrotum = thing1.balls += either(-2, -1, -1, -1, 0, 0);
		thing1.clit = 0;
		thing1.vagina = 2;
		thing1.weight = 0;
		thing1.face = 15;
		thing1.faceShape = "cute";
		if (thing1.physicalAge >= 12) {
			thing1.teeth = "normal";
		}
		thing1.skill.vaginal = 15;
		thing1.skill.penetrative = 15;
		thing1.skill.oral = 15;
		thing1.skill.anal = 15;
		if (thing1.physicalAge >= random(13, 17)) {
			thing1.boobs = either(500, 600);
			thing1.natural.boobs = thing1.boobs;
			thing1.boobsImplant = 0;
			thing1.boobsImplantType = "none";
			thing1.butt = either(2, 3);
			thing1.buttImplant = 0;
			thing1.buttImplantType = "none";
		}
		thing1.pubertyXX = 1;
		thing1.pubertyXY = 1;
		thing1.hStyle = "tails";
		thing1.pubicHStyle = "waxed";
		thing1.energy = Math.max(thing1.energy, 40);
		thing1.attrXX = Math.max(thing1.attrXX, 70);
		thing1.attrXY = Math.max(thing1.attrXY, 70);
		thing1.sexualQuirk = "perverted";
		thing1.sexualFlaw = "none";
		thing1.behavioralFlaw = "none";
		setMissingParents(thing1);
		thing1.canRecruit = 0;
		thing1.relationship = 4;
		const contractCost = slaveCost(thing1) * 2;

		const thing2 = generateRelatedSlave(thing1, "twin");
		thing2.career = "a slave";
		thing2.energy = Math.max(thing2.energy, 40);
		thing2.attrXX = Math.max(thing2.attrXX, 70);
		thing2.attrXY = Math.max(thing2.attrXY, 70);
		thing2.sexualQuirk = "perverted";
		thing2.sexualFlaw = "none";
		thing2.behavioralFlaw = "none";
		thing2.relationship = 4;

		thing2.relationshipTarget = thing1.ID;
		thing1.relationshipTarget = thing2.ID;

		if (V.seePreg) {
			WombFlush(thing1);
			thing1.preg = 30;
			thing1.pregType = 2;
			thing1.pregSource = thing2.ID;
			thing1.pregWeek = thing1.preg;
			thing1.belly = 14000;
			thing1.bellyPreg = 14000;
			thing1.fetish = "pregnancy";
			thing1.fetishStrength = 100;
			WombChangeGene(thing1, "fatherName", thing2.slaveName);
			SetBellySize(thing1);
			discoverPregnancy(thing1, true);

			WombFlush(thing2);
			thing2.preg = 30;
			thing2.pregType = 2;
			thing2.pregSource = thing1.ID;
			thing2.pregWeek = thing2.preg;
			thing2.belly = 14000;
			thing2.bellyPreg = 14000;
			thing2.fetish = "pregnancy";
			thing2.fetishStrength = 100;
			WombChangeGene(thing2, "fatherName", thing1.slaveName);
			SetBellySize(thing2);
			discoverPregnancy(thing2, true);
		}

		const {His} = getPronouns(thing1);
		const {He2, sister2} = getPronouns(thing2).appendSuffix("2");

		App.Events.addParagraph(node, [
			`一对年轻奴隶正挨家挨户替主人推销自己。奴隶能听话到被托付自行出售，实属罕见；光看价格就知道其中有点意思，于是你让他们上楼。他们站在你书桌前，彼此搂着对方，等待指示。他们看起来是双胞胎，穿着完全相同：超短迷你裙根本遮不住他们半勃起的阴茎，比基尼上衣短小得让乳晕在每颗乳头上的那小片布料周围清晰可见，以及什么也没穿 ${V.seePreg ? `over their huge pregnant bellies` : `else to speak of`}. 你吩咐他们说说自己的情况。`
		]);

		App.Events.addParagraph(node, [
			`他们振作起来，带着他们的${V.seePreg ? `gravid middles` : `unique bodies`} 紧紧贴在一起。其中一人开口道。`,
			Spoken(thing1, `“我们是双胞胎，${(V.PC.title !== 0) ? "sir" : "ma'am"}。同卵双胞胎。我们还接受过训练${(thing2.actualAge > V.minimumSlaveAge) ? `ever since we turned ${num(V.minimumSlaveAge)}` : ``}完全服从，${(V.PC.title !== 0) ? "sir" : "ma'am"}，在所有方面，并且精通性事。"`)
		]);

		if (V.seePreg) {
			App.Events.addParagraph(node, [
				`另一人脱口而出。`,
				Spoken(thing2, `"但我们有点太投入彼此了，不止一个方面！"`),
				`${He2} winks.`
			]);
		}

		App.Events.addParagraph(node, [Spoken(thing2, `"我们花了 ${cashFormat(contractCost)}，${(V.PC.title !== 0) ? "sir" : "ma'am"}。"`)]);
		App.UI.DOM.appendNewElement("p", node, `${His} ${sister2} 完全相同。`, ["detail"]);

		const newSlaves = [thing1, thing2];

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
			newSlave(thing1);
			newSlave(thing2);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", thing1);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", thing2);
			return [
				`她们咯咯笑着，相当热情地互相亲吻，她们的迷你裙 ${V.seePreg ? `becoming pinned against their pregnancies` : `being lifted toward their navels`}因为他们的阴茎硬挺起来。他们训练有素，但纪律性不强，不过他们的变态会很有趣。`,
				Spoken(thing2, `"你知道我们 ${V.seePreg ? `each are carrying the other's twins` : `took each other's virginities`}, right?"`),
				newSlaveIncestSex(thing1, thing2)
			];
		}
	}
};
