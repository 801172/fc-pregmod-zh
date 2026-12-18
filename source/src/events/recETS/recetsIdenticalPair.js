App.Events.recetsIdenticalPair = class recetsIdenticalPair extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Identical Pair`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const thing1 = GenerateNewSlave("XX", {minAge: V.minimumSlaveAge, maxAge: 21, disableDisability: 1});
		thing1.origin = "$He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。";
		thing1.career = "a slave";
		thing1.devotion = random(25, 45);
		thing1.trust = random(-15, 15);
		thing1.oldDevotion = thing1.devotion;
		setHealth(thing1, jsRandom(0, 20), undefined, undefined, 0, 0);
		thing1.anus = 1;
		thing1.dick = 0;
		thing1.foreskin = 0;
		thing1.balls = 0;
		thing1.scrotum = 0;
		thing1.clit = 2;
		thing1.vagina = 1;
		thing1.weight = 0;
		thing1.face = 15;
		thing1.faceShape = "cute";
		thing1.energy = Math.max(thing1.energy, 40);
		thing1.attrXX = Math.max(thing1.attrXX, 70);
		if (thing1.physicalAge >= 12) {
			thing1.teeth = "normal";
		}
		thing1.skill.vaginal = 15;
		thing1.skill.oral = 15;
		thing1.skill.anal = 15;
		thing1.skill.penetrative = 0;
		if (thing1.physicalAge >= random(13, 17)) {
			thing1.boobs = either(500, 600);
			thing1.natural.boobs = thing1.boobs;
			thing1.boobsImplant = 0;
			thing1.boobsImplantType = "none";
			thing1.butt = either(2, 3);
			thing1.buttImplant = 0;
			thing1.buttImplantType = "none";
		}
		thing1.preg = 0;
		thing1.contraceptives = 1;
		thing1.hStyle = "tails";
		thing1.pubicHStyle = "waxed";
		thing1.sexualFlaw = "none";
		thing1.behavioralFlaw = "none";
		setMissingParents(thing1);
		thing1.canRecruit = 0;
		thing1.relationship = 2;
		const contractCost = slaveCost(thing1) * 2;

		const thing2 = generateRelatedSlave(thing1, "twin");
		thing2.career = "a slave";
		thing2.energy = Math.max(thing2.energy, 40);
		thing2.attrXX = Math.max(thing2.attrXX, 70);
		thing2.relationship = 2;
		thing2.relationshipTarget = thing1.ID;

		thing1.relationshipTarget = thing2.ID;

		const {His} = getPronouns(thing1);
		const {sister2} = getPronouns(thing2).appendSuffix("2");

		App.Events.addParagraph(node, [
			`一对年轻奴隶正挨家挨户替主人推销自己。奴隶能听话到被托付自行出售，实属罕见；光看价格就知道其中有点意思，于是你让他们上楼。他们站在你书桌前等待指示。他们看起来是双胞胎，穿着完全相同：他们穿着非常短小的迷你裙，比基尼上衣更是短小得让乳晕在每颗乳头上的那小片布料周围清晰可见。你吩咐他们讲讲自己的情况。`
		]);

		App.Events.addParagraph(node, [
			`其中一人开口了。`,
			Spoken(thing2, `“我们是双胞胎，${(V.PC.title !== 0) ? "sir" : "ma'am"}。同卵双胞胎。我们还接受过训练${(thing2.actualAge > V.minimumSlaveAge) ? `ever since we turned ${num(V.minimumSlaveAge)}` : ``} to be completely obedient, ${(V.PC.title !== 0) ? "sir" : "ma'am"}, 样样精通，而且在性方面也很娴熟。"`)
		]);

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

		/** @returns {DocumentFragment} */
		function both() {
			newSlave(thing1);
			newSlave(thing2);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", thing1);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", thing2);
			return App.UI.DOM.combineNodes(
				`她们咯咯笑着，颇为情色地彼此亲吻，把几乎一模一样的身体紧紧贴在一起。她们显然训练有素。`,
				newSlaveIncestSex(thing1, thing2)
			);
		}
	}
};
