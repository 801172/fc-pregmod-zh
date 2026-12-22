App.Events.SERecruiterSuccess = class SERecruiterSuccess extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.RecruiterID !== 0,
			() => {
				let progressThreshold = 13;

				// Recruiting takes longer if you're applying more specializations
				progressThreshold += 6 * getNumActiveRecruiterSpecializations();
				return V.recruiterProgress >= progressThreshold;
			}
		];
	}

	execute(node) {
		let r = [];

		App.UI.StoryCaption.encyclopedia = "奴役他人";
		V.recruiterProgress = 0;
		let slave;
		if (V.recruiterTarget === "young migrants") {
			slave = GenerateNewSlave(null, {maxAge: 22, disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "他为了获得更好的生存机会而接受了奴役，胜过 $He 作为移民时所拥有的。";
			slave.devotion = random(-15, 5);
			slave.trust = random(-10, 10);
			setHealth(slave, jsRandom(-80, 20));
			slave.anus = 0;
			if (slave.vagina > 0) {
				slave.vagina = random(1, 3);
				slave.skill.vaginal = random(15, 40);
			}
			slave.skill.anal = 0;
			slave.piercing.ear.weight = pierceMe();
		} else if (V.recruiterTarget === "recent divorcees") {
			slave = GenerateNewSlave(null, {minAge: 30, maxAge: 45, disableDisability: 1});
			slave.origin = "$He，胜过 $he。";
			slave.devotion = random(-15, 5);
			slave.trust = random(-10, 10);
			setHealth(slave, jsRandom(-40, 20));
			slave.anus = random(1, 3);
			if (slave.vagina > 0) {
				slave.vagina = random(1, 3);
				slave.skill.vaginal = random(15, 40);
			}
			if (slave.dick > 0 && canAchieveErection(slave)) {
				slave.skill.penetrative = jsRandom(15, 40);
			}
			slave.skill.anal = 0;
			slave.piercing.ear.weight = pierceMe();
		} else if (V.recruiterTarget === "reassignment candidates") {
			slave = GenerateNewSlave("XY", {disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "他服从奴役，因为这是他获得变性手术的唯一途径，以将自己变成一名女性。";
			slave.devotion = random(-15, 5);
			slave.trust = random(-10, 10);
			setHealth(slave, jsRandom(-40, 20));
			if (slave.balls === 0) {
				slave.balls = random(1, 3);
			}
			slave.skill.penetrative = jsRandom(0, 35);
			slave.piercing.tongue.weight = pierceMe();
			slave.piercing.ear.weight = pierceMe();
			slave.piercing.nose.weight = pierceMe();
			slave.behavioralFlaw = "hates women";
		} else if (V.recruiterTarget === "dissolute sissies") {
			slave = GenerateNewSlave("XY", {disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "$He。";
			slave.devotion = random(-15, 5);
			slave.trust = random(-10, 10);
			setHealth(slave, jsRandom(-40, 20));
			slave.anus = random(1, 3);
			if (slave.balls === 0) {
				slave.balls = random(1, 3);
			}
			slave.skill.penetrative = jsRandom(15, 40);
			slave.skill.oral = random(15, 40);
			slave.skill.anal = random(15, 40);
			slave.faceImplant = 20*pierceMe();
			slave.face = Math.clamp(slave.face+(slave.faceImplant), -100, 100);
			slave.piercing.lips.weight = pierceMe();
			slave.piercing.tongue.weight = pierceMe();
			slave.piercing.ear.weight = pierceMe();
			slave.piercing.nose.weight = pierceMe();
			slave.piercing.eyebrow.weight = pierceMe();
			slave.piercing.navel.weight = pierceMe();
			slave.piercing.nipple.weight = pierceMe();
			slave.piercing.genitals.weight = pierceMe();
			slave.behavioralFlaw = "hates women";
		} else if (V.recruiterTarget === "expectant mothers") {
			slave = GenerateNewSlave("XX", {minAge: Math.max(V.fertilityAge, V.minimumSlaveAge), ageOverridesPedoMode: 1, disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "$He。";
			slave.devotion = random(-15, 5);
			slave.trust = random(-10, 10);
			setHealth(slave, jsRandom(-80, 20));
			slave.vagina = random(1, 3);
			slave.preg = random(15, 39);
			slave.pregType = setPregType(slave);
			WombImpregnate(slave, slave.pregType, SID.GENERIC, slave.preg);
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			slave.boobs += 50*random(0, 6);
			slave.lactation = pierceMe();
			if (slave.lactation > 0) {
				slave.lactationDuration = 2;
			}
			slave.weight = random(0, 50);
		} else {
			slave = GenerateNewSlave(null, {minAge: 11, maxAge: 22, disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "$He。";
			slave.career = "a prostitute";
			slave.devotion = random(-15, 5);
			slave.trust = random(-10, 10);
			setHealth(slave, jsRandom(-80, 20));
			slave.anus = random(1, 3);
			if (slave.balls > 0) {
				slave.vagina = random(1, 3);
				slave.skill.vaginal = random(15, 40);
				slave.skill.penetrative = 15;
			}
			slave.skill.oral = random(15, 40);
			slave.skill.anal = random(15, 40);
			slave.skill.whoring = random(15, 40);
			slave.boobsImplant = random(0, 3)*200;
			slave.boobs += slave.boobsImplant;
			if (slave.boobsImplant > 0) {
				slave.boobsImplantType = "normal";
			}
			slave.buttImplant = random(0, 2);
			slave.butt = slave.buttImplant;
			if (slave.buttImplant > 0) {
				slave.buttImplantType = "normal";
			}
			slave.lipsImplant = either(0, 10);
			slave.lips += slave.lipsImplant;
			slave.piercing.lips.weight = pierceMe();
			slave.piercing.tongue.weight = pierceMe();
			slave.piercing.ear.weight = pierceMe();
			slave.piercing.nose.weight = pierceMe();
			slave.piercing.eyebrow.weight = pierceMe();
			slave.piercing.navel.weight = pierceMe();
			slave.piercing.nipple.weight = pierceMe();
			slave.piercing.genitals.weight = pierceMe();
		}

		// Recruiter specializations give you better slaves
		// TODO: Should recruiter skill influence the distribution?
		const specs = getActiveRecruiterSpecializations();
		if (specs.beauty === 1) {
			slave.face = random(40, 100);
		}
		if (specs.height === 1) {
			slave.natural.height = Height.mean(slave.nationality, slave.race, slave.genes, 20) + random(15, 30);
			slave.height = Height.forAge(slave.natural.height, slave);
		} else if (specs.height === 2) {
			slave.natural.height = Height.mean(slave.nationality, slave.race, slave.genes, 20) - random(15, 30);
			slave.height = Height.forAge(slave.natural.height, slave);
		}
		if (specs.intelligence === 1) {
			slave.intelligence = Intelligence.random({limitIntelligence: [40, 100]});
		} else if (specs.intelligence === 2) {
			slave.intelligence = Intelligence.random({limitIntelligence: [-100, -40]});
		}

		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		const {
			He,
			he, him, his
		} = getPronouns(slave);
		const {
			he2
		} = getPronouns(S.Recruiter).appendSuffix("2");

		if (V.recruiterTarget === "young migrants") {
			r.push(`你的招募者 ${S.Recruiter.slaveName} 已经成功；${he2} 说服了一位来自旧世界的饥饿年轻移民，认为 ${he} 作为你的奴隶之一会有更大的生存机会。`);
		} else if (V.recruiterTarget === "recent divorcees") {
			r.push(`你的招募者 ${S.Recruiter.slaveName} 已经成功；${he2} 说服了一位来自旧世界、最近刚离婚的人，认为 ${he} 作为你的奴隶之一会有更好的生活质量。`);
		} else if (V.recruiterTarget === "reassignment candidates") {
			r.push(`你的招募者 ${S.Recruiter.slaveName} 已经成功；${he2} 说服了一位迫切渴望现代性别重置手术的旧世界人，认为你如果 ${he} 同意在 ${he} 之后成为性奴隶，就会提供它作为女性的重塑。`);
		} else if (V.recruiterTarget === "dissolute sissies") {
			r.push(`你的招募者 ${S.Recruiter.slaveName} 已经成功；${he2} 让一个旧世界的伪娘相信 ${he} 在一个性观念如此彻底自由放纵、以至于任何接受鸡巴的人都被视为女性且体面的社会里当奴隶会更好。`);
		} else if (V.recruiterTarget === "expectant mothers") {
			r.push(`你的招募者 ${S.Recruiter.slaveName} 已经成功；${he2}'让一位不健康的孕妇相信你'll提供 ${him} 现代医学，以换取 ${his} 的奴役。`);
		} else {
			r.push(`你的招募者 ${S.Recruiter.slaveName} 已经成功；${he2}'说服了一位绝望的旧世界妓女，认为 ${he} 在……中当奴隶会更好 ${V.arcologies[0].name} 而不是在传统城市粗陋的街道上做自由妓女。`);
		}
		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];
		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费 ${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来 ${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}.`));
			V.recruiterProgress = 7;
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			return App.UI.newSlaveIntro(slave);
		}

		function sell() {
			cashX(cost, "slaveTransfer", S.Recruiter);
			return `${slave.slaveName} 毫无怨言地接受再次被转卖。 ${He}'s merely exchanged one unknown owner for another. For all ${he} knows ${his} 新买家不会像你那样虐待人。 ${He} would be less complacent if ${he} 知道谁 ${his} buyers are; ${he}'一小时内就会被关进拱廊里。`;
		}

		/** @returns {FC.PiercingType} */
		function pierceMe() {
			return either(0, 1);
		}
	}
};
