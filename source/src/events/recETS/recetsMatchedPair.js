App.Events.recetsMatchedPair = class recetsMatchedPair extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeDicks !== 100,
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Matched Pair`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const sis1 = GenerateNewSlave("XY", {minAge: 12, maxAge: 21, disableDisability: 1});
		sis1.origin = "$He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。";
		sis1.career = "a slave";
		sis1.devotion = random(25, 45);
		sis1.trust = random(-15, 15);
		sis1.oldDevotion = sis1.devotion;
		setHealth(sis1, jsRandom(0, 20), undefined, undefined, 0, 0);
		sis1.anus = 1;
		sis1.vagina = -1;
		sis1.dick = 1;
		if (sis1.foreskin > 0) {
			sis1.foreskin = sis1.dick;
		}
		if (sis1.balls > 0) {
			sis1.scrotum = sis1.balls;
		}
		sis1.balls = 1;
		sis1.ovaries = 0;
		sis1.clit = 0;
		sis1.weight = 0;
		sis1.face = 15;
		sis1.skill.vaginal = 0;
		sis1.skill.oral = 15;
		sis1.skill.anal = 15;
		sis1.skill.penetrative = 15;
		sis1.boobs = either(500, 600);
		sis1.natural.boobs = sis1.boobs; // This is for sis2 to inherit.
		sis1.boobsImplant = 400;
		sis1.boobsImplantType = "normal";
		sis1.butt = either(2, 3);
		sis1.buttImplant = 1;
		sis1.buttImplantType = "normal";
		sis1.preg = -3;
		sis1.hStyle = "tails";
		sis1.pubicHStyle = "waxed";
		sis1.underArmHStyle = "waxed";
		sis1.energy = Math.max(sis1.energy, 40);
		sis1.attrXX = Math.max(sis1.attrXX, 70);
		sis1.sexualFlaw = "none";
		sis1.behavioralFlaw = "none";
		setMissingParents(sis1);
		sis1.canRecruit = 0;
		sis1.relationship = 2;
		const contractCost = slaveCost(sis1) * 2;

		const sis2 = generateRelatedSlave(sis1, "twin", true);
		sis2.career = "a slave";
		sis2.vagina = 1;
		sis2.preg = 0;
		sis2.contraceptives = 1;
		sis2.dick = 0;
		sis2.scrotum = 0;
		sis2.clit = 2;
		sis2.ovaries = 1;
		sis2.balls = 0;
		sis2.skill.vaginal = 15;
		sis2.skill.penetrative = 0;
		sis2.boobsImplant = 0;
		sis2.boobsImplantType = "none";
		sis2.buttImplant = 0;
		sis2.buttImplantType = "none";
		sis2.energy = Math.max(sis2.energy, 40);
		sis2.attrXX = Math.max(sis2.attrXX, 70);
		sis2.attrXY = Math.max(sis2.attrXY, 70);
		sis2.sexualFlaw = "none";
		sis2.behavioralFlaw = "none";
		sis2.relationship = 2;

		sis2.relationshipTarget = sis1.ID;
		sis1.relationshipTarget = sis2.ID;

		const {His, his} = getPronouns(sis1);
		const {he2, sister2} = getPronouns(sis2).appendSuffix("2");

		let r = [];

		App.Events.addParagraph(node, [
			`A pair of young slaves is going door to door offering themselves for sale on behalf of their owner. It's rare to see a slave obedient enough to be entrusted with their own sale, and the price alone suggests there's something interesting, so you let them up. They stand in front of your desk and wait for instructions. They appear to be twins, and are dressed identically: they're wearing very skimpy miniskirts and bikini tops so brief that their areolae are clearly visible around the scrap of cloth over each nipple. You instruct them to tell you about themselves.`
		]);

		App.Events.addParagraph(node, r);
		r = [];
		r.push(
			`其中一人开口了。`,
			Spoken(sis2, `“我们是双胞胎，${(V.PC.title !== 0) ? "sir" : "ma'am"}。异卵双胞胎。我们接受了激素治疗和手术，好让彼此更相像，只差一个细节。”`),
			`她们掀起裙子；说话者拥有一个因荷尔蒙萎缩而变小的阴茎，而${his}${sister2}则拥有一个阴道，还有一个几乎与${his}兄弟的阴茎大小相当的大阴蒂。`,
			Spoken(sis2, `“我们从${num(V.minimumSlaveAge)}岁起就接受训练，${(V.PC.title !== 0) ? "sir" : "ma'am"}，要在一切事情上完全服从，并且精通性事。”`)
		);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(Spoken(sis2, `"我们花了 ${cashFormat(contractCost)}，${(V.PC.title !== 0) ? "sir" : "ma'am"}。"`));
		App.Events.addParagraph(node, r);
		App.UI.DOM.appendNewElement("p", node, `${His}${sister2}完全相同，只是${he2}天生就是女性，没有植入物，是通过正常方式长到那个尺寸的。`, ["detail"]);

		const newSlaves = [sis1, sis2];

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
			newSlave(sis1);
			newSlave(sis2);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", sis1);
			cashX(forceNeg(contractCost / 2), "slaveTransfer", sis2);
			return [
				`她们咯咯笑着，颇为情色地互相亲吻，几乎一模一样的身躯紧紧贴在一起，让臀部与匀称的屁股遮住了任何差异的迹象。她们显然训练有素。`,
				newSlaveIncestSex(sis1, sis2)];
		}
	}
};
