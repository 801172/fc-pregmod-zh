App.Events.recetsAddictMotherDaughter = class recetsAddictMotherDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `Addict Mother Daughter`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		let r = [];
		const contractCost = 1000;

		let pram = new GenerateNewSlavePram();
		Object.assign(pram, {
			minAge: V.fertilityAge + V.minimumSlaveAge + 1, maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1, race: "nonslave"
		});
		const mother = GenerateNewSlave("XX", pram);
		mother.origin = "$He为了摆脱成瘾债务将$himself卖为奴隶。";
		mother.career = App.Data.Careers.General.uneducated.random();
		mother.devotion = random(-15, 15);
		mother.trust = random(-15, 15);
		mother.oldDevotion = mother.devotion;
		mother.addict = 8;
		mother.boobs += 100;
		mother.face = -15;
		mother.butt++;
		if (mother.vagina > -1) {
			mother.vagina++;
		}
		mother.anus++;
		setHealth(mother, jsRandom(-60, 20), Math.max(normalRandInt(5, 3), 0), Math.max(normalRandInt(5, 3), 0));
		mother.pubicHStyle = "waxed";
		mother.underArmHStyle = "waxed";
		mother.canRecruit = 0;
		mother.counter.birthsTotal++;
		let cost = slaveCost(mother);
		cost -= 1000;

		const daughter = generateRelatedSlave(mother, "daughter");
		daughter.origin = "你骗 $his 的母亲把 $him 卖为奴隶，用来还清成瘾债务。";
		daughter.intelligenceImplant = 0;
		daughter.career = randomCareer(daughter);
		daughter.slaveName = daughter.birthName;
		daughter.devotion += 10;
		daughter.trust += 10;
		daughter.oldDevotion = daughter.devotion;
		daughter.oldTrust = daughter.trust;

		const {
			He,
			his, he, him, himself
		} = getPronouns(mother);
		const {
			daughter2, he2, his2
		} = getPronouns(daughter).appendSuffix("2");

		App.Events.addParagraph(node, [`一位妇人泪流满面地来到你的顶层公寓。看来${he}是你的租户，因催情药成瘾而深陷债务。${He}提出把${himself}卖为奴隶，只要你愿意偿还${his}的债务。${He}对此异常急切，经过一番探问，显然${he}正与${his}${daughter2}同住，想避免让${his}${daughter2}卷入这笔债务。`]);

		App.Events.addParagraph(node, [`奴役${him}将花费${cashFormat(contractCost)}。或者，你可以把权利出售给${him}。算上成本，这将带来${cashFormat(cost - contractCost)}。第三种选择是，花${cashFormat(contractCost * 2)}操纵${him}，将母亲和${daughter2}一并绑定，但你就无法事先检查${daughter2}了。`]);

		const newSlaves = [mother]; /* caller doesn'不想让亲戚牵扯进来，所以你不't get to inspect her even if you can force a sale */

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`接受${his}的提议并奴役${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来 ${cashFormat(cost - contractCost)}`));
			if (V.cash >= (contractCost * 2)) {
				choices.push(new App.Events.Result(`操纵${him}把母亲和${daughter2}都变成奴隶`, both, `这将花费 ${cashFormat(contractCost * 2)}`));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			seX(mother, "oral", V.PC, "penetrative");
			newSlave(mother);
			cashX(forceNeg(contractCost), "slaveTransfer", mother);
			r.push(`尽管 ${himself}，当你同意时，${he} 如释重负地抽泣起来。${He} 主动提出`);
			if (V.PC.dick !== 0) {
				r.push(`suck you off`);
				if (V.PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (V.PC.vagina !== -1) {
				r.push(`eat you out`);
			}
			r.push(`你一边办完必要的法律手续，一边用……`);
			if (V.PC.dick !== 0) {
				r.push(`一对慈母般的嘴唇包裹着你的阴茎`);
			} else {
				r.push(`母语愉悦你的阴蒂`);
			}
			r.push(`当${he}在桌下兴奋地抽插时。${He}肯定服用了春药。${He}一边自慰，一边被${he}吸吮。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function sell() {
			cashX((cost - contractCost), "slaveTransfer", mother);
			return `${mother.slaveName} 毫无怨言地接受再次被转卖。 ${He}'s merely exchanged one unknown owner for another. For all ${he} knows ${his} 新买家不会像你那样虐待人。 ${He} would be less complacent if ${he} knew who ${his} buyers are; ${he}'一小时内就会被关进拱廊里。`;
		}

		function both() {
			const frag = new DocumentFragment();
			r = [];
			newSlave(mother);
			cashX(forceNeg(contractCost), "slaveTransfer", mother);
			newSlave(daughter);
			cashX(forceNeg(contractCost), "slaveTransfer", daughter);
			mother.devotion -= 50;

			r.push(`尽管 ${himself}，当你同意时，${he} 如释重负地抽泣起来。${He} 主动提出`);
			if (V.PC.dick !== 0) {
				r.push(`suck you off`);
			} else {
				r.push(`eat you out`);
			}
			r.push(`在你完成必要的法律手续时，你却闲散地在桌上放了一大剂催情药，并告诉${him}安静等待。经过十分钟的精心操控，${he}在不知不觉中签掉了${his}自己的自由以及${his} ${daughter2}的自由，以换取药物。当${his} ${daughter2}到来时，${He}正坐在椅子上疯狂自慰。${He}立刻意识到发生了什么，${his}眼中充满彻骨的仇恨，但${he}无法停止摩擦。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`不出所料，${daughter2}也是个瘾君子，没过多久，${he2}就得到了${his2}的签名，并坐在另一把椅子上，服用了大剂量的催情药。`);
			if (daughter.dick > 0) {
				r.push(`母亲和${daughter2}拼命地弄着，`);
			} else {
				r.push(`母亲和${daughter2}拼命地自慰，`);
			}
			r.push(`一边绝望地抽泣，一边催促你尽快完成那讨厌又复杂的文书。这会很有趣。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
