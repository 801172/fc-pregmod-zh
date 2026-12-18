App.Events.pessMadamStrategy = class pessMadamStrategy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Madam,
			() => App.Entity.facilities.brothel.employeesIDs().size >= 5,
			() => S.Madam.actualAge >= 35 || V.AgePenalty === 0,
			() => S.Madam.skill.whoring >= 100
		];
	}

	execute(node) {
		const {
			He,
			he, his, him, himself
		} = getPronouns(S.Madam);
		App.Events.drawEventArt(node, S.Madam);

		App.Events.addParagraph(node, [
			`Your madam`,
			App.UI.DOM.slaveDescriptionDialog(S.Madam),
			`is a perceptive whore mistress. You are a clever and well-informed manager, of course, and ${V.assistant.name} 对所内发生的一切都了如指掌，达到了物理上可能的极限 ${his} 传感器网络，但老鸨有着特殊的洞察力。 ${He} sees more sex in person than anyone in the arcology, not excepting you, and may even know some of your brothel slaves better than you do. This certainly extends to their sexualities and skills; if ${he} 对她们中的任何一个有过任何疑虑, ${he} usually fucks them ${himself} to get at the truth.`
		]);

		const choices = [];
		choices.push(new App.Events.Result(`与${him}一起查看${his}的受监护人的技能`, review));
		choices.push(new App.Events.Result(`谈论妓女的外貌并纠正任何缺陷`, surgery, "此选项将产生额外的手术费用"));

		App.Events.addResponses(node, choices);

		/** @returns {string} */
		function review() {
			S.Madam.devotion += 4;
			for (const slave of getSlaves().values()) {
				if (slave.assignment === Job.BROTHEL) {
					if (slave.skill.oral < 100) {
						slave.skill.oral += 5;
					} else if (slave.skill.vaginal < 100 && slave.vagina > 0) {
						slave.skill.vaginal += 5;
					} else if (slave.skill.anal < 100) {
						slave.skill.anal += 5;
					} else if (slave.skill.penetrative < 100 && penetrativeSocialUse(slave) >= 40) {
						slave.skill.penetrative += 5;
					}
				}
			}
			return `你唤 ${S.Madam.slaveName} up to your office; ${he} 带着明显的期待走进来，以为会被按倒在你的办公桌上，却发现 ${himself} 坐在桌子对面，参与你和……之间的三方战略会议 ${V.assistant.name}. 你们三人仔细审视了以下每一个人的性方面优势与劣势 ${his} 妓女。 ${He} is <span class="devotion inc">properly deferential,</span> but definitely has insight to offer about how many of them satisfy customers. With ${his} 的意见，你们共同制定了一项计划，以 <span class="skill inc">address</span> 通过指导和亲手纠正来弥补她们的不足。`;
		}

		/** @returns {string} */
		function surgery() {
			S.Madam.devotion += 4;
			for (const slave of getSlaves().values()) {
				if (slave.assignment === Job.BROTHEL) {
					if (slave.boobs < 400) {
						slave.boobs += 200;
						slave.boobsImplant += 200;
						if (slave.boobsImplantType === "none") {
							slave.boobsImplantType = "normal";
						}
						cashX(forceNeg(Math.trunc(200*V.upgradeMultiplierMedicine)), "slaveSurgery", slave);
					} else if (slave.butt < 3) {
						slave.butt += 1;
						slave.buttImplant += 1;
						if (slave.buttImplantType === "none") {
							slave.buttImplantType = "normal";
						}
						cashX(forceNeg(Math.trunc(200*V.upgradeMultiplierMedicine)), "slaveSurgery", slave);
					} else if (slave.face < 95 && slave.faceImplant <= 10) {
						slave.face = Math.clamp(slave.face+20, -100, 100);
						slave.faceImplant += 25-5*Math.trunc(V.PC.skill.medicine/100)-5*V.surgeryUpgrade;
						cashX(forceNeg(Math.trunc(200*V.upgradeMultiplierMedicine)), "slaveSurgery", slave);
					} else if (slave.waist > -10) {
						slave.waist -= 20;
						cashX(forceNeg(Math.trunc(200*V.upgradeMultiplierMedicine)), "slaveSurgery", slave);
					} else if (slave.visualAge > 35 && slave.ageImplant === 0 && slave.faceImplant <= 10) {
						applyAgeImplant(slave);
						slave.faceImplant += 25-5*Math.trunc(V.PC.skill.medicine/100)-5*V.surgeryUpgrade;
						cashX(forceNeg(Math.trunc(200*V.upgradeMultiplierMedicine)), "slaveSurgery", slave);
					} else if (slave.lips <= 40) {
						slave.lips += 10;
						slave.lipsImplant += 10;
						cashX(forceNeg(Math.trunc(200*V.upgradeMultiplierMedicine)), "slaveSurgery", slave);
					}
				}
			}
			return `你唤 ${S.Madam.slaveName} up to your office; ${he} 带着明显的期待走进来，以为会被按倒在你的办公桌上，却发现 ${himself} 坐在对面，与你一起进行三方盘点审查，并与 ${V.assistant.name}. 你们三人仔细审视着每一个的容貌 ${his} 妓女。 ${He} is <span class="devotion inc">properly deferential,</span> but definitely has insight to offer about how many of them appeal to customers. With ${his} 的意见，你们共同制定了一项计划，以 <span class="change positive">correct</span> 当她们能从班次中被抽出来做快速手术改善时，她们的缺陷。`;
		}
	}
};
