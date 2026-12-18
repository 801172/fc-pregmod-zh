App.Events.REReputedDaughter = class REReputedDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !onBedRest(V.PC),
		];
	}

	actorPrerequisites() {
		return [
			[
				(s) => s.skill.penetrative > 60 || s.fetish === Fetish.MINDBROKEN,
				(s) => s.dick > 3,
				(s) => s.actualAge > V.fertilityAge, // the slave is older than the addict daughter
				(s) => s.visualAge > V.minimumSlaveAge,
				(s) => s.prestige > 0 || s.porn.prestige > 0 || slaveCost(s) > 20000 || Beauty(s) > 150, // the slave must be worth a minimum or be very attractive
				(s) => isFullyPotent(s) ? V.week - s.weekAcquired > 12 : V.week - s.weekAcquired > 8, // if the slave is potent must have been able to impregnate the daughter to the point of showing
				canWalk,
				canPenetrate,
				(s) => [Job.BROTHEL, Job.CLUB, Job.WHORE, Job.PUBLIC].includes(s.assignment),
			]
		];
	}

	execute(node) {
		let fcs = App.Entity.facilities;
		const PC = V.PC;
		const [slave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(slave);
		const {HeF, heF, hisF, himF, womanF, fatherF} = getNonlocalPronouns(PC.title === 0 && FutureSocieties.isActive("FSGenderRadicalist") ? 0 : 100).appendSuffix('F');
		const newAge = Math.max(V.minimumSlaveAge, V.fertilityAge - (V.precociousPuberty ? V.pubertyHormones ? 3 : 1 : 0));
		const rDaughter = GenerateNewSlave("XX", {
			minAge: newAge, maxAge: newAge, race: "nonslave", disableDisability: 1
		});
		const {HisD, HeD, heD, hisD, himD, girlD, daughterD} = getPronouns(rDaughter).appendSuffix('D');
		const kid = rDaughter.actualAge > 12 ? rDaughter.actualAge < 18 ? "teenager" : "young "+ girlD : "kid";
		const child = rDaughter.actualAge > 12 ? girlD : "child";
		const VIP = FutureSocieties.isActive("FSRestart") ? V.arcologies[0].FSNeoImperialistLaw2 === 1 ? "Baron" : "社会精英成员" : "slaveowner";
		const VIPs = FutureSocieties.isActive("FSRestart") ? V.arcologies[0].FSNeoImperialistLaw2 === 1 ? "Barons" : "社会精英成员" : "slaveowners";

		rDaughter.anus = slave.dick > 5 ? 3 : 2;
		rDaughter.analArea = either(1, 1, 2);
		rDaughter.vagina = slave.dick > 5 ? 4 : 3;
		rDaughter.vaginaLube = either(1, 2);
		rDaughter.pubertyXX = 1;
		rDaughter.preg = 0;
		rDaughter.attrXY = 100;
		rDaughter.energy = 100;
		rDaughter.addict = 12;
		rDaughter.canRecruit = 0;
		const attitude = random(0, 20);
		rDaughter.devotion = -40 - attitude;
		rDaughter.trust = 60 - attitude;
		rDaughter.fetish = Fetish.PREGNANCY;
		rDaughter.behavioralFlaw = either(BehavioralFlaw.ARROGANT, BehavioralFlaw.ARROGANT, BehavioralFlaw.BITCHY, BehavioralFlaw.ODD, BehavioralFlaw.HATESWOMEN, rDaughter.behavioralFlaw);
		rDaughter.behavioralQuirk = either(BehavioralQuirk.ADORESMEN, BehavioralQuirk.FUNNY, BehavioralQuirk.SINFUL, rDaughter.behavioralQuirk);
		rDaughter.sexualFlaw = either(SexualFlaw.ATTENTION, SexualFlaw.BREEDER, SexualFlaw.JUDGEMENT, rDaughter.sexualFlaw);
		rDaughter.sexualQuirk = either(SexualQuirk.PERVERT, SexualQuirk.TEASE, SexualQuirk.UNFLINCHING, SexualQuirk.SIZEQUEEN, SexualQuirk.SIZEQUEEN, rDaughter.sexualQuirk);
		rDaughter.career = V.AgePenalty === 0 ? either("一名学生会主席", "一名学生会主席", "a girl scout", "a scholar") : "出身于上层阶级家庭";
		rDaughter.clothes = either("a cheerleader outfit", "a schoolgirl outfit");
		rDaughter.intelligenceImplant = Math.min(12 + newAge, 30);
		rDaughter.intelligence = random(30, 95 - rDaughter.intelligenceImplant); // intelligence + education = smart or very smart
		rDaughter.prestige = 2;
		rDaughter.prestigeDesc = `$He曾是显赫富裕家庭的一员。`;
		rDaughter.origin = `$He曾是显赫家族的${daughterD}，直到$his ${fatherF}剥夺了$him的继承权，并因$his对毒品和性的成瘾而将$him卖为奴隶。`;
		rDaughter.custom.tattoo = `$He把$his家族徽记纹在了$his右腕上。`;
		rDaughter.skill.anal = Math.max(rDaughter.anus * 15, rDaughter.skill.anal);
		rDaughter.skill.vaginal = Math.max(rDaughter.vagina * 20, rDaughter.skill.vaginal);
		rDaughter.skill.oral = Math.max(rDaughter.skill.oral, 15);
		rDaughter.skill.whoring = 0;
		rDaughter.skill.entertainment = Math.max(rDaughter.skill.entertainment, 40);
		const genetics = random(0, 12);
		if (genetics === 0) {
			rDaughter.geneticQuirks.fertility = 2;
		} else if (genetics === 1 && V.seeHyperPreg) {
			rDaughter.geneticQuirks.hyperFertility = 2;
		} else if (genetics <= 3) {
			rDaughter.geneticQuirks.uterineHypersensitivity = 2;
		} else if (genetics <= 5) {
			rDaughter.geneticQuirks.pFace = 2;
			rDaughter.geneticQuirks.uFace = 0;
			rDaughter.face = 100;
		} else if (genetics === 6) {
			rDaughter.geneticQuirks.albinism = 2;
			rDaughter.albinismOverride = makeAlbinismOverride(rDaughter.race);
			applyGeneticColor(rDaughter);
		}
		const sDrugs = random(0, 10);
		if (sDrugs < 3) {
			rDaughter.hormoneBalance = Math.min(rDaughter.hormoneBalance + random(400, 600), 1000); // took femenine hormones
		} else if (sDrugs < 5) {
			rDaughter.lips = Math.min(rDaughter.lips + random(40, 70), 100); // took lips growth
		} else if (sDrugs < 7) {
			rDaughter.boobs = Math.min(rDaughter.boobs + random(500, 900), 1200); // took boobs growth
		} else if (sDrugs === 7) {
			rDaughter.clit = either(3, 4, 5); // took clit enhancer
			rDaughter.foreskin = either(rDaughter.foreskin, rDaughter.clit, rDaughter.clit - 1, Math.min(rDaughter.clit + 1, 5));
			rDaughter.skill.penetrative = rDaughter.skill.penetrative + random(30, 50);
		} else if (sDrugs === 8) {
			rDaughter.butt = Math.min(rDaughter.butt + random(2, 4), 7); // took butt growth
		} else if (sDrugs === 9) {
			rDaughter.drugs = V.superFertilityDrugs ? Drug.SUPERFERTILITY : Drug.FERTILITY; // took fertility drugs
		} else if (sDrugs === 10) {
			rDaughter.nipples = "huge"; // took nipple enhancer
		}
		if (canImpreg(rDaughter, slave, true, true)) {
			WombImpregnate(rDaughter, setPregType(rDaughter), slave.ID, random(12, Math.min(V.week - slave.weekAcquired, 20)));
			SetBellySize(rDaughter);
		}
		rDaughter.drugs = Drug.NONE;
		setHealth(rDaughter);
		const preggers = rDaughter.preg > 0;
		const mindbroken = slave.fetish === Fetish.MINDBROKEN;
		const rumored = V.policies.sexualOpenness === 0 && getRumors("penetrative") > 2 && penetrativeSocialUse() < 40;
		App.Events.drawEventArt(node, [slave, rDaughter]);

		let r = [];

		r.push(`你与生态建筑里的几位显要${VIPs}会面，向他们详细说明你近来取得的进展和改善；倾听他们发表意见有助于赢得他们的好感，哪怕只是做做样子。最后到场的与会者是当地一个颇有影响力的家族的族长，奇怪的是，他由${hisD}${rDaughter.actualAge}岁的${daughterD}和你的奴隶陪同，`, contextualIntro(PC, slave, true, true), ".");
		r.push(`${womanF}公开对你的奴隶表达${hisF}愤怒，指责${him}腐化并毁掉了${hisF} ${daughterD}。${HeF}声称${girlD}`);
		if (preggers) {
			r.push(`怀了${slave.slaveName}的孩子，而且${heD}`);
		}
		r.push(`已花费大量金钱用于${V.policies.sexualOpenness === 0 ? ` aberrant` : ""} 性、春药和其他专为奴隶准备的药物。在其他宾客面前，${heF} 宣布 ${heF} 再也不把 ${himD} 视为 ${hisF} ${daughterD}，并宣布 ${heD} 已被逐出家族名册。此外，尽管 ${heF} 希望再也不见 ${himD}，${heD} 将继续作为奴隶在 ${hisF} 家中服役，以此作为补偿。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你观察着${kid}，${kid}看起来既紧张又兴奋。${HisD}对催情剂的明显依赖毋庸置疑。考虑到${hisD}优越的成长环境和良好的背景，有理由认为${heD}有能力成为一名出色的性奴，而不仅仅是充当家务仆役。`);
		r.push(`${fatherF}转身面对你，要求你弥补你的奴隶对${himF}和${hisF}家人造成的伤害。与此同时，${heF}色眯眯地盯着${slave.slaveName}，带着淫荡的表情${rumored ? `, 这会让人联想到一直流传的关于奇特性偏好的谣言 ${himF}` : ""}.`);
		App.Events.addParagraph(node, r);
		r = [];

		const compensation = 1000 + (Math.min(Math.round(V.cash / 5000), 4) * 500); // from 1,000 to 3,000
		const value = 30000 + Math.clamp((Math.round(((slaveCost(rDaughter) - 35000) * .9) / 500) * 500), 0, 30000); // from 30,000 to 60,000
		const canBuy = !getSlaves().some(s => s.origin.includes("剥夺了$him的继承权，并将$him卖为奴隶") && V.week - s.weekAcquired < 6) && V.seeDicks !== 100; // we don't want a legion of reputed daughters
		const choices = [];
		choices.push(V.cash > compensation
			? new App.Events.Result(`Offer ${himF} ${cashFormat(compensation)} as financial compensation.`, money)
			: new App.Events.Result(null, null, `你缺乏足够补偿所需的资金 ${himF}.`));
		choices.push(new App.Events.Result(`Offer to give ${himF} ${slave.slaveName} as compensation.`, giveSlave));
		if (canBuy) {
			choices.push(V.cash > value
				? new App.Events.Result(`Offer ${himF} ${cashFormat(value)} ${V.debugMode ? `(of ${slaveCost(rDaughter)})` : ""} to purchase ${hisF} ${daughterD}.`, buyDaughter)
				: new App.Events.Result(null, null, `你缺乏购买该物品所需的资金 ${daughterD}'s debt.`));
			choices.push(new App.Events.Result(`Offer ${himF} ${slave.slaveName} in return for ${hisF} ${daughterD}.`, trade));
		}
		choices.push(new App.Events.Result(`你'不对${hisF} ${daughterD}负责's actions.`, evade));
		choices.push(new App.Events.Result(`Blame ${himF} for ${hisF} ${daughterD}'s inadequate education.`, blame));
		if (canPenetrate(PC) && isFullyPotent(PC) && canBreed(slave, PC) && preggers) {
			choices.push(new App.Events.Result(`It's actually yours.`, oops));
		}
		choices.push(new App.Events.Result(`Punish your slave.`, punish));
		App.Events.addResponses(node, choices);

		return;

		/** @returns {DocumentFragment} */
		function money() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`你不想冒激怒最有影响力的人之一的风险 ${VIPs} 在你的生态建筑中，因此你提出优先提供治疗所需的医疗和药理资源 ${hisF} ${daughterD}, 此外还有一笔慷慨的经济补偿。 ${HeF} 接受了提议，似乎颇为满意，并指示 ${kid} to wait outside. <span class="reputation inc">消息迅速传开，说你是一位尽责的 ${properMaster()}</span> 并且致力于弥补你的奴隶造成的任何损害。`);
			// FUTURE: lower authority. Allowing your slaves to do such things is a no no. Likewise in the other routes.
			repX(900, "event");
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You dispatch ${slave.slaveName} back to ${his} 职责。`);
			r = r.concat(slavesReaction("unpunished"));
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			cashX(forceNeg(compensation), "event", slave);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function giveSlave() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`由于你不想冒险得罪 ${VIPs} 你在生态建筑中最有影响力的人物之一，你提出转让其所有权 ${slave.slaveName} to ${himF}, 以及优先获取治疗所需的医疗与药物资源 ${hisF} ${daughterD}. Satisfied, ${heF} nods and tells the ${kid} and ${hisF} new slave to wait outside. Your former slave`);
			if (mindbroken) {
				r.push(`seems to understand, with ${his} 智力有限，你不再是 ${his} master and`);
			} else {
				r.push(slave.devotion > 50 ? `sorrowfully` : slave.devotion > -50 ? `reluctantly` : `contemptuously`);
			}
			r.push(`obeys your final order. <span class="reputation inc">消息传开，说你是一位有良心的 ${properMaster()}</span> 并且你要对奴隶可能造成的任何伤害承担责任。`);
			repX(1000, "event");
			App.Events.addParagraph(frag, r);
			r = [];
			r = r.concat(slavesReaction("given"));
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			if (rumored) {
				r.push(`谣言迅速传开，说那位卖掉了 ${hisF} ${daughterD} 沦为奴隶后喜欢与……共度一天 ${slave.slaveName}'s turgid dick buried in ${hisF} asshole, <span class="change positive">转移人们对你自身癖好的注意力。</span>`);
				softenRumors.penetrative(5);
				App.Events.addParagraph(frag, r);
			}
			removeSlave(slave);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function buyDaughter() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`由于你不想冒险得罪 ${VIPs} 在你的生态建筑中，你慷慨地提出购买 ${hisF} ${daughterD} and eliminate ${hisD} debt. Satisfied, ${heF} 签署了转让……所有权的文件 ${child} 对你。 <span class="reputation inc">有消息传出，说你是一个慷慨而尽责的 ${properMaster()}</span> 他对其奴隶可能造成的任何伤害承担责任。`);
			repX(500, "event");
			cashX(forceNeg(value), "slaveTransfer", rDaughter);
			newSlave(rDaughter); // skip new slave intro
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You give your new slave and ${slave.slaveName} 命令在房间外等候，直到会议结束。`);
			if (!mindbroken && slave.devotion <= 50) {
				r.push(`${slave.slaveName} feels like that ${he} <span class="trust inc">got away with something ${he} shouldn't have</span>`);
				if (slave.rules.relationship === "restrictive" || slave.relationship !== 0) {
					if (slave.rules.release.slaves === 0) {
						r.push(`and is <span class="devotion dec">annoyed</span> that your rules mean ${he} can't keep fucking the ${kid}.`);
						slave.devotion -= 5;
						slave.trust += 3;
					} else {
						r.push(`and is <span class="devotion inc">thrilled</span> that ${he} can now freely access ${his} little fucktoy${V.universalRulesConsent === 0 ? `, even when ${heD} doesn't feel like it` : ""}.`);
						slave.devotion += 3;
						slave.trust += 5;
					}
				} else {
					slave.relationship = slave.rules.relationship === "just friends" ? App.Utils.sexAllowed(slave, rDaughter) ? 3 : 2 : 4;
					slave.relationshipTarget = rDaughter.ID;
					rDaughter.relationship = slave.relationship;
					rDaughter.relationshipTarget = slave.ID;
					r.push(`而从两人交换的眼神中可以看出，他们的关系远不止于性。`);
					if (App.Utils.sexAllowed(slave, rDaughter)) {
						r.push(`${He}'s <span class="devotion inc">grateful</span> that ${he} can now freely access ${his} little fucktoy.`);
						slave.devotion += 5;
						slave.trust += 5;
					} else {
						r.push(`But that's just too bad for ${him}, since <span class="devotion dec">${he} can't fuck the ${kid} anymore</span> because of your rules.`);
						slave.devotion -= 10;
						slave.trust += 5;
					}
				}
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function trade() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`由于你不想冒险得罪 ${VIPs} 在你的生态建筑中，你提出交换 ${slave.slaveName} for ${his} ${daughterD}; ${he} never has to see ${himD} again and ${heF} gets to do as ${heD} 对那个造成所有这些问题的奴隶酌情处置。 ${HeF} 急忙与你签下合同，显然对结果感到兴奋。 <span class="reputation inc">有消息传开，说你是一位公正且可靠的 ${properMaster()}</span> 他对其奴隶可能造成的任何伤害承担责任。`);
			repX(500, "event");
			newSlave(rDaughter); // skip new slave intro
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你命令你的新奴隶在房间外等候，直到会议结束。`);
			r = r.concat(slavesReaction("given"));
			App.Events.addParagraph(frag, r);
			r = [];
			if (rumored) {
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`谣言迅速传开，说那位卖掉了 ${hisF} ${daughterD} 沦为奴隶后喜欢与……共度一天 ${slave.slaveName}'s turgid dick buried in ${hisF} asshole, <span class="change positive">转移人们对你自身癖好的注意力。</span>`);
				softenRumors.penetrative(5);
				App.Events.addParagraph(frag, r);
			}
			removeSlave(slave);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function evade() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`You respond angrily to the ${VIP}, informing ${himF} that ${slave.slaveName}'s的职责是在性方面取悦你的市民，而从 ${child}'s lustful face${preggers ? ` and swollen tummy` : ""}, ${he} succeeded at it. You explain to the ${VIP} that ${hisF} ${daughterD}'s actions are entirely ${hisD} responsibility, not ${hisF}, not yours, and especially not your slave's. Nevertheless, you tell ${himF} that since ${heF} is who ${heF} is, you will grant ${himF} 优先获取治疗所需的药品和医疗资源 ${hisF} ${daughterD} at a discounted rate, should ${heF} so desire.`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You dispatch ${slave.slaveName} back to ${his} 职责。`);
			r = r.concat(slavesReaction("unpunished"));
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`Tensions only rise during the meeting; no doubt <span class="reputation dec">将会有谣言散布，说其是诡计多端的 ${properMaster()}</span> 不肯承认自己的奴隶可能引发的问题的人。`);
			repX(-700, "event");
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function blame() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`You retort angrily at the ${VIP}, telling ${himF} that ${hisF} failure to properly teach ${hisF} ${daughterD} impulse control is the real problem, not anything your slave has done. You lecture ${himF} that ${hisF} ${daughterD}'的行为完全由${hisF}负责，不是你的责任，尤其不是你奴隶的责任's. Not giving ${himF} the opportunity to reply, you instruct ${slave.slaveName} to return to ${his} 职责，然后继续向其他与会者讲话，开始会议。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r = r.concat(slavesReaction("unpunished"));
			App.Events.addParagraph(frag, r);
			r = [];
			if (random(0, V.rep) < 3000) {
				r.push(`Tensions rise during the session; no doubt <span class="reputation dec">将会散布谣言说你是一个专制的 ${properMaster()}</span> 并且不顾及 ${VIPs}.`);
				repX(-700, "event");
			} else if (random(0, V.rep) < 5000) {
				r.push(`The session goes by uncomfortably; you have suspicions that <span class="reputation dec">消息会传开，说你举止令人不快且唐突</span> with the ${VIPs}.`);
				repX(-300, "event");
			} else {
				r.push(`整个会议期间，没有人说任何话。 <span class="reputation inc">有消息传开，说你是一位性格强硬、难以击垮的严格巨构城市所有者。</span>`);
				repX(700, "event");
			}
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function oops() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`你向 ${VIP} that ${slave.slaveName} 没有办法接触到毒品 ${hisF} ${daughterD} 已经对某种毒品上瘾，然后才羞怯地透露那个孩子很可能是你的。 ${HeD} 一直在做自由妓女，可能是为了换取 ${hisD} 恶习，而且你一直在频繁地利用 ${himD} while touring the streets. Nevertheless, you let ${himF} know that you will grant ${himF} 优先获取治疗所需的药品和医疗资源 ${hisF} ${daughterD} for free, if ${heF} should desire.`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`You dispatch ${slave.slaveName} back to ${his} 职责。`);
			if (!mindbroken && slave.devotion <= 50) {
				r.push(`Given that ${slave.slaveName} effectively <span class="trust inc">got away with being naughty,</span> ${he} seems oddly <span class="devotion dec">miffed</span> over the revelation.`);
				slave.devotion -= 5;
				slave.trust += 5;
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`会议期间，有人拿你开了几个玩笑; you get the feeling <span class="reputation dec">父亲们会设法管住他们的 ${daughterD}s away from you,</span> 以免你不小心让她们怀上。`);
			repX(-300, "event");
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function punish() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`Despite your doubts, it'与其惩罚你的奴隶，不如冒着冒犯你弧形建筑之一的风险。's most influential ${VIPs}.`);
			App.Events.addParagraph(frag, r);

			const choices = [];
			choices.push(new App.Events.Result(`Sentence ${him} to two weeks ${fcs.cellblock.established ? `在${fcs.cellblock.name}中` : `of confinement`}.`, confine));
			choices.push(new App.Events.Result(`Sentence ${him} to two weeks in ${V.arcade > 0 && (slave.indenture < 0 || slave.indentureRestrictions === 0) ? V.arcadeName : `a gloryhole`}.`, sentence));
			if (slave.indenture > 0 && slave.indentureRestrictions !== 0) {
				choices.push(new App.Events.Result(null, null, `${His} indenture limits how far ${he} 可能会因如此轻微的过错而受罚。`));
			} else if (V.cash < V.surgeryCost) {
				choices.push(new App.Events.Result(null, null, `你缺少进行残害所需的资金 ${him}.`));
			} else {
				if (V.seeExtreme) {
					choices.push(new App.Events.Result(`Remove ${his} penis.`, penis));
					choices.push(new App.Events.Result(`Remove ${his} genitalia.`, genitalia));
					if (slave.scrotum > 0) {
						choices.push(new App.Events.Result(`Geld ${him}`, geld));
					}
					if (slave.vagina < 0) {
						choices.push(new App.Events.Result(`把${his}的阴茎由外向内翻转。`, vagina));
					}
				}
			}
			choices.push(new App.Events.Result(`Lock ${him} in chastity.`, chastity));
			choices.push(new App.Events.Result(`Let the ${VIP} punish ${him}.`, VIPPunish));
			App.Events.addResponses(frag, choices);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function confine() {
			let frag2 = new DocumentFragment();
			let r = [];
			if (mindbroken) {
				r.push(`The broken mind of ${slave.slaveName} accepts ${his} fate without any emotion; 继续关押可能对 ${him}.`);
			} else {
				r.push(`${slave.slaveName} cries and begs when you tell ${him} what ${his} 惩罚会是，但你并不屈服。`);
				r.push(`For the next two weeks, ${slave.slaveName} will spend ${his} time isolated in ${fcs.cellblock.established ? fcs.cellblock.name : `a room`}, reflecting on what ${he} supposedly did wrong.`);
				slave.devotion -= fcs.cellblock.established ? 10 : 5;
				slave.trust -= 5;
			}
			assignJob(slave, fcs.cellblock.established ? Job.CELLBLOCK : Job.CONFINEMENT);
			slave.sentence = 3;
			r = r.concat(slavesReaction("punished"));
			App.Events.addParagraph(frag2, r);
			r = [];
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function sentence() {
			let frag2 = new DocumentFragment();
			let r = [];
			const arcade = V.arcade > 0 && (slave.indenture < 0 || slave.indentureRestrictions === 0);
			if (mindbroken) {
				r.push(`The broken mind of ${slave.slaveName} accepts ${his} fate without any emotion, just as ${he} 会接受任何其他交给的任务 ${him}.`);
			} else {
				r.push(`${slave.slaveName} ${canTalk(slave) ? "screams and " : ""}begs when ${he} realizes what ${his} 惩罚是什么，但你顽固不化。`);
				if (arcade) {
					if (slave.muscles > 30) {
						r.push(`${His} 强大的身躯必须被镇静，才能囚禁于 ${V.arcadeName}.`);
					} else if (slave.weight >= 190) {
						r.push(`${He}实在太胖了，以至于将${him}塞入${V.arcadeName}都很费力，即使${he}并未试图挣扎。`);
					} else if (slave.belly >= 120000) {
						r.push(`${He}怀孕得肚子极大，以至于将${him}塞入${V.arcadeName}颇为麻烦，尽管${his} ${bellyAdjective(slave)}的腰腹限制了${his}挣扎的能力。`);
					} else if (slave.weight >= -10) {
						r.push(`${His}拼命的挣扎使得将${him}塞入${V.arcadeName}变得困难。`);
					} else if (slave.belly >= 1500) {
						r.push(`${His}`);
						if (slave.bellyPreg >= 3000) {
							r.push(`pregnant`);
						} else {
							r.push(bellyAdjective(slave));
						}
						r.push(`身体使其略难装入 ${him} 妥善地装入束缚装置，以便囚禁于 ${V.arcadeName}.`);
					} else if (slave.muscles < -15) {
						r.push(`${His} 虚弱的身体让把 ${him} 囚禁在 ${V.arcadeName} 中变得可悲地容易。`);
					} else {
						r.push(`${His}纤瘦的身形使得将${him}囚禁在${V.arcadeName}中变得轻而易举。`);
					}
					r.push(`After ${he}'被妥善禁锢后，唯一能表明 ${his} discomfiture is a slight movement of ${his} ${slave.skin} butt as ${he} wriggles desperately against ${his} restraints.`);
				} else {
					let holes = ["mouth"];
					if (slave.vagina >= 0 && slave.chastityVagina === 0) {
						holes.push("cunt");
					}
					if (slave.chastityAnus === 0) {
						holes.push("ass");
					}
					r.push(`For the next two weeks, ${he} 将被锁在一个黑暗的箱子里，无事可做，只能让一根又一根阴茎从孔洞中伸进来，急不可耐地使用 ${his} ${toSentence(holes)}.`);
				}
				slave.devotion -= arcade ? 15 : 10;
				slave.trust -= 10;
			}
			assignJob(slave, arcade ? Job.ARCADE : Job.GLORYHOLE);
			slave.sentence = 3;
			r = r.concat(slavesReaction("punished"));
			App.Events.addParagraph(frag2, r);
			r = [];
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function VIPPunish() {
			let frag2 = new DocumentFragment();
			let r = [`You offer the offended ${fatherF} the freedom to punish ${slave.slaveName} however ${heF} wants, directing ${himF} to an adjacent room for privacy. However, the sounds emanating from the room suggest a more sexual punishment over the expected corporal one. After a while, the ${VIP} 回到会议中坐下，这时传来一声湿屁， unmistakable ${himF}; some with surprise, others with disgust and most with amusement. One of them bursts out laughing, and it is contagious, causing everyone to join in. The ${womanF}, 羞愧得满脸通红，迅速逃出房间，留下 ${hisF} ${daughterD} behind.`];
			if (rumored) {
				r.push(`民众现在有新的话题可聊了, <span class="change positive">而不是专注于你非传统的性癖好。</span>`);
				softenRumors.penetrative(10);
			}
			r.push(`你和剩下的宾客只能讨论如何处理 ${kid}.`);
			App.Events.addParagraph(frag2, r);
			const choices = [];
			choices.push(new App.Events.Result(`Let them take care of ${himD}.`, giveDaughter));
			choices.push(new App.Events.Result(`Send ${himD} to ${hisD} ${fatherF}.`, returnDaughter));
			if (canBuy) {
				choices.push(new App.Events.Result(`Send ${slave.slaveName} to ${hisD} ${fatherF} instead of ${himD}.`, tradeBis));
			}
			choices.push(new App.Events.Result(`Keep the ${girlD} for yourself.`, keepDaughter));
			App.Events.addResponses(frag2, choices);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function chastity() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`You lock ${his} 被关在贞操笼里的鸡巴，并把钥匙收起来; ${he} 在你改变主意之前，别想操任何人。`);
			if (!mindbroken) {
				r.push(`尽管 ${slave.slaveName} enjoys a good fuck, ${he} 觉得这算不上真正的惩罚。`);
			}
			r = r.concat(slavesReaction("unpunished"));
			App.Events.addParagraph(frag2, r);
			r = [];
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			slave.chastityPenis = 1;
			App.Events.refreshEventArt([slave, rDaughter]);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function penis() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`You arrange for ${him} 在认定将这个问题扼杀在萌芽中的最佳办法就是剪掉之后，被送去接受远程手术 ${his} 鸡巴。`);
			let procedure = new App.Medicine.Surgery.Procedures.ChopPenis(slave);
			const result = App.Medicine.Surgery.apply(procedure, false);
			if (result === null) {
				r.push(`${slave.slaveName} <span class="health dec">死于手术并发症。</span>`);
				r.push(`这个结局让 ${VIPs} 措手不及。${girlD} 的脸上浮现出一丝忧郁的苦笑。出乎意料的是，${hisD} ${fatherF} 的脸上也是如此。`);
				r = r.concat(slavesReaction("exitus"));
				App.Events.addParagraph(frag2, r);
				r = [];
				removeSlave(slave, {dead: true});
			} else {
				const [diff, reaction] = result;
				if (FutureSocieties.isActive("FSPaternalist") && V.arcologies[0].FSPaternalist > 60) {
					r.push(`这 ${VIPs} are <span class="rep dec">horrified</span> 竟被如此轻率地施加如此严厉的惩罚。`);
					repX(-200, "event");
				} else if (FutureSocieties.isActive("FSDegradationist") && V.arcologies[0].FSDegradationist > 60) {
					r.push(`这 ${VIPs} seem <span class="rep dec">pleased</span> 惩罚如此严厉。`);
					repX(200, "event");
				}
				r.push(`不悦的苦相出现在 ${girlD}'s face. Unexpectedly, the same goes for ${hisD} ${fatherF}'s.`);
				r = r.concat(slavesReaction("mutilated"));
				App.Events.addParagraph(frag2, r);
				r = [];
				App.Events.addParagraph(frag2, [App.Medicine.Surgery.makeSlaveReaction(procedure.originalSlave, diff, reaction)]);
				r = [];
				App.Utils.Diff.applyDiff(procedure.originalSlave, diff);
				App.Events.refreshEventArt([slave, rDaughter]);
			}
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function geld() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`You arrange for ${him} 在确定从根源上解决问题的最佳方式就是切掉后，被送去接受远程手术 ${his} 睾丸。`);
			slave.balls = 0;
			slave.ballType = "human";
			slave.scrotum = 0;
			slave.vasectomy = 0;
			if ([Drug.GROWTESTICLE, Drug.HYPERTESTICLE, Drug.ATROPHYTESTICLE].includes(slave.drugs)) {
				slave.drugs = Drug.NONE;
			}
			if (FutureSocieties.isActive("FSPaternalist") && V.arcologies[0].FSPaternalist > 60) {
				r.push(`这 ${VIPs} are <span class="rep dec">horrified</span> 竟被如此轻率地施加如此严厉的惩罚。`);
				repX(-200, "event");
			} else if (FutureSocieties.isActive("FSDegradationist") && V.arcologies[0].FSDegradationist > 60) {
				r.push(`这 ${VIPs} seem <span class="rep dec">pleased</span> 惩罚如此严厉。`);
				repX(200, "event");
			}
			r.push(`不悦的苦相出现在 ${girlD}'的脸。出乎意料的是，${hisD} ${fatherF}也是如此's.`);
			r = r.concat(slavesReaction("mutilated"));
			App.Events.addParagraph(frag2, r);
			r = [];
			App.Events.refreshEventArt([slave, rDaughter]);
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function genitalia() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`You arrange for ${him} 在确定处理这个问题的最佳方式就是剥离后，被送去接受远程手术 ${him} of ${his} genitals.`);
			let procedure = new App.Medicine.Surgery.Procedures.ChopPenis(slave); // the most important part removed, since there is no surgery for convert to null
			if (slave.vagina >= 0) {
				surgeryAmp(slave, "vagina"); // make sure vagina, ovaries and related attributes are set to 0 and the health damage is applied
			}
			slave.balls = 0;
			slave.ballType = "human";
			slave.scrotum = 0;
			slave.vasectomy = 0;
			if ([Drug.GROWTESTICLE, Drug.HYPERTESTICLE, Drug.ATROPHYTESTICLE].includes(slave.drugs)) {
				slave.drugs = Drug.NONE;
			}
			const result = App.Medicine.Surgery.apply(procedure, false);
			if (result === null) {
				r.push(`${slave.slaveName} <span class="health dec">死于手术并发症。</span>`);
				r.push(`这个结局让 ${VIPs} 措手不及。${girlD} 的脸上浮现出一丝忧郁的苦笑。出乎意料的是，${hisD} ${fatherF} 的脸上也是如此。`);
				r = r.concat(slavesReaction("exitus"));
				App.Events.addParagraph(frag2, r);
				r = [];
				removeSlave(slave, {dead: true});
			} else {
				const [diff, reaction] = result;
				if (FutureSocieties.isActive("FSPaternalist") && V.arcologies[0].FSPaternalist > 60) {
					r.push(`这 ${VIPs} are <span class="rep dec">horrified</span> 竟被如此轻率地施加如此严厉的惩罚。`);
					repX(-200, "event");
				} else if (FutureSocieties.isActive("FSDegradationist") && V.arcologies[0].FSDegradationist > 60) {
					r.push(`这 ${VIPs} seem <span class="rep dec">pleased</span> 惩罚如此严厉。`);
					repX(200, "event");
				}
				r.push(`不悦的苦相出现在 ${girlD}'s face. Unexpectedly, the same goes for ${hisD} ${fatherF}'s.`);
				r = r.concat(slavesReaction("mutilated"));
				App.Events.addParagraph(frag2, r);
				r = [];
				App.Events.addParagraph(frag2, [App.Medicine.Surgery.makeSlaveReaction(procedure.originalSlave, diff, reaction)]);
				r = [];
				App.Utils.Diff.applyDiff(procedure.originalSlave, diff);
				App.Events.refreshEventArt([slave, rDaughter]);
			}
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function vagina() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`You arrange for ${him} 在确定适当的惩罚是替换后，将被送去接受远程手术 ${his} penis with a vagina.`);
			let procedure = new App.Medicine.Surgery.Procedures.MaleToFemale(slave);
			const keepBalls = slave.balls;
			const keepSperm = slave.ballType;
			const keepProstate = slave.prostate;
			const keepScrotum = slave.balls >= 2 ? slave.scrotum : 0;
			const keepVasectomy = slave.vasectomy;
			const keepDrugs = slave.drugs.includes("penis") ? Drug.NONE : slave.drugs;
			const result = App.Medicine.Surgery.apply(procedure, false);
			if (result === null) {
				r.push(`[${slave.slaveName} <span class="health dec">死于手术并发症。</span>`);
				r.push(`This denouement caught the ${VIPs} off guard. A melancholic grimace appears on the ${girlD}'的脸。出乎意料的是，${hisD} ${fatherF}也是如此's.`);
				r = r.concat(slavesReaction("exitus"));
				App.Events.addParagraph(frag2, r);
				r = [];
				removeSlave(slave, {dead: true});
			} else {
				const [diff, reaction] = result;
				diff.balls = keepBalls;
				diff.ballType = keepSperm;
				diff.prostate = keepProstate;
				diff.scrotum = keepScrotum;
				diff.vasectomy = keepVasectomy;
				diff.drugs = keepDrugs;
				if (FutureSocieties.isActive("FSPaternalist") && V.arcologies[0].FSPaternalist > 60) {
					r.push(`这 ${VIPs} are <span class="rep dec">horrified</span> 竟被如此轻率地施加如此严厉的惩罚。`);
					repX(-200, "event");
				} else if (FutureSocieties.isActive("FSDegradationist") && V.arcologies[0].FSDegradationist > 60) {
					r.push(`这 ${VIPs} seem <span class="rep dec">pleased</span> 惩罚如此严厉。`);
					repX(200, "event");
				}
				r.push(`不悦的苦相出现在 ${girlD}'的脸。出乎意料的是，${hisD} ${fatherF}也是如此's.`);
				r = r.concat(slavesReaction("mutilated"));
				App.Events.addParagraph(frag2, r);
				r = [];
				App.Events.addParagraph(frag2, [App.Medicine.Surgery.makeSlaveReaction(procedure.originalSlave, diff, reaction)]);
				r = [];
				App.Utils.Diff.applyDiff(procedure.originalSlave, diff);
				App.Events.refreshEventArt([slave, rDaughter]);
			}
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function giveDaughter() {
			let frag2 = new DocumentFragment();
			let r = [`你通过告知 ${VIPs} that you have other matters to take care of. They assure you that they'll take the ${kid} back to ${hisD} ${fatherF}'s house. From their lewd gestures and filthy comments as they make their way out, you are certain that the journey will be <span class="rep inc">an entertaining one.</span>`];
			repX(100, "event");
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function returnDaughter() {
			let frag2 = new DocumentFragment();
			let r = [`你通过告知 ${VIPs} 你有其他事情要处理，而且你会看到回来的 ${daughterD} to ${hisD} ${fatherF} later that day. You order ${V.BodyguardID !== 0 ? "your bodyguard" : "one of your most trusted slaves"} to escort the ${child}, making sure ${heD} doesn't get into any more trouble involving you. The ${VIPs} <span class="reputation dec">seem disappointed</span> 因为你的决定，但你不会再遇到任何涉及这个的问题 ${girlD} thrown at you; 如果她们想好色，有很多公共婊子会很乐意服侍她们。`];
			repX(-200, "event");
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function tradeBis() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`你通过告知 ${VIPs} 你有其他事情要处理，而且你会照顾好被遗弃的 ${daughterD} personally. There is a clear air of <span class="reputation dec">jealousy</span> about them. You send ${slave.slaveName}, along with ${his} slave contract, while you keep the ${child}. 这 ${fatherF} 匆忙把合同发给你，似乎急于正式获得 ${his} hands on ${slave.slaveName}.`);
			repX(-400, "event");
			newSlave(rDaughter); // skip new slave intro
			App.Events.addParagraph(frag2, r);
			r = [];
			r = r.concat(slavesReaction("given"));
			App.Events.addParagraph(frag2, r);
			r = [];
			removeSlave(slave);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function keepDaughter() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`你通过告知 ${VIPs} 你有其他事情要处理，而且你会照顾好被遗弃的 ${daughterD} personally. There is a clear air of <span class="reputation dec">jealousy</span> about them. You barely have time to start your inspection of your new toy before ${hisD} ${fatherF} transfers ${hisD} ownership to you. ${HeF} <span class="reputation dec">大概是指望得到些回报，但在把这份礼物送给你之前就该想到这一点。</span>`);
			repX(-800, "event");
			newSlave(rDaughter); // skip new slave intro
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/**
		 * @param {"unpunished" | "given" | "punished" | "mutilated" | "exitus"} action
		 * @returns {string[]|undefined}
		 */
		function slavesReaction(action) {
			let r = [];
			if (action === "unpunished") {
				if (mindbroken) {
					r.push(`Unable to understand what is happening, your slave heads back to offer ${his} body to whoever ${[Job.WHORE, Job.CLUB].includes(slave.assignment) ? "will pay for it" : "asks"}. `);
				} else {
					r.push(`${He} 担心你会以某种残忍的方式惩罚 ${him}，`);
					if (slave.devotion <= -20) {
						if (slave.trust > 20) {
							r.push(`and since you haven't, ${he} begins to wonder what ${he} <span class="trust inc">或许能够蒙混过关。</span>`);
							slave.trust += 2;
						} else {
							r.push(`working ${himself} up into a <span class="trust dec">paranoid state.</span> ${He} <span class="devotion dec">hates</span> 知道你可以随时改变主意。`);
							slave.devotion -=2;
							slave.trust -= 2;
						}
					} else if (slave.devotion <= 20) {
						r.push(`but because you haven't, <span class="trust inc">perhaps you find ${him} valuable?</span>`);
						slave.trust += 5;
					} else if (slave.devotion > 95) {
						r.push(`but you haven't, <span class="trust inc">reassuring ${him}</span> that you will stand up for ${him} if ${he} is unfairly accused.`);
						slave.trust += 5;
					} else if (slave.trust <= 50) {
						r.push(`and although you haven't, <span class="trust dec">${he} fears the consequences</span> that another accusation from one of ${his} ${[Job.WHORE, Job.CLUB].includes(slave.assignment) ? "clients" : "users"} could have.`);
						slave.trust -= 3;
					} else {
						r.push(`but ${he} 庆幸你没有那样做。`);
					}
				}
				r.push(`当他们得知发生了什么后，你的其他奴隶 <span class="devotion inc">glad that you'd protect them</span> 免遭诬陷，不过那些更叛逆的人觉得 <span class="defiant inc">他们可以利用你的仁慈。</span>`);
				getSlaves().forEach(s => {
					if (s.devotion < -20 && s.trust > 50) {
						s.devotion--;
						s.trust += 5;
					} else {
						s.devotion++;
					}
				});
				return r;
			} else if (action === "given" || action === "punished") {
				r.push(`After learning of what happened to ${slave.slaveName}, <span class="trust dec">your other slaves are afraid</span> that any accusation against them, no matter how fabricated, could have unpredictable consequences. Those not devoted to you begin to have <span class="devotion dec">serious doubts</span> about their futures.`);
				getSlaves().forEach(s => {
					s.trust -= 5;
					if (s.devotion <= 50) {
						s.devotion -= 5;
					}
				});
				if (action === "punished") {
					return r;
				}
				if (slave.relationship > 0) {
					const relationSlave = getSlave(slave.relationshipTarget);
					const {he2, his2} = getPronouns(relationSlave).appendSuffix('2');
					const family = relativeTerm(relationSlave, slave);
					let relation = relationshipTerm(relationSlave);
					if (family) {
						relation += ` and ${family}`;
					}
					if (relationSlave.fetish !== Fetish.MINDBROKEN) {
						if (relationSlave.devotion > 50) {
							r.push(relationSlave.slaveName + ` 无奈地接受你除掉……的决定 ${his2} ${relation}, but <span class="trust dec">${he2} is terrified to think that ${he2} could be the next</span> 被交给一个陌生人。`);
							relationSlave.trust -= (20 + slave.relationship * 5);
						} else if (relationSlave.devotion >= -50) {
							r.push(relationSlave.slaveName + ` <span class="devotion dec">is saddened by your decision</span> to get rid of ${his2} ${relation}, and <span class="trust dec">${he2} is terrified to think that ${he2} could be the next</span> 被交给一个陌生人。`);
							relationSlave.devotion -= slave.relationship * 5;
							relationSlave.trust -= (20 + slave.relationship * 5);
						} else {
							r.push(relationSlave.slaveName + ` <span class="devotion dec">hates you for your decision</span> to get rid of ${his2} ${relation}, and <span class="trust inc">thoughts of revenge come to ${his2} 心思。</span>`);
							relationSlave.devotion -= (10 + slave.relationship * 5);
							relationSlave.trust += (20 + slave.relationship * 5);
						}
					} else {
						r.push(`${relationSlave.slaveName}破碎的心智甚至不会注意到${his2} ${relation}已经消失了。`);
					}
				}
				if (slave.rivalry > 0) {
					const rival = getSlave(slave.rivalryTarget);
					const {he2, his2} = getPronouns(rival).appendSuffix('2');
					if (rival.fetish !== Fetish.MINDBROKEN) {
						r.push(`${rival.slaveName} is <span class="devotion inc">pleased</span> that ${he2} won't have to deal with ${his2} ${rivalryTerm(rival)} any more, and <span class="trust inc">hopes</span> this means ${his} life will now be easier.`);
						rival.devotion += rival.rivalry;
						rival.trust += rival.rivalry;
					}
				}
				return r;
			} else if (action === "mutilated" || action === "exitus") {
				const exitus = action === "exitus";
				r.push(`After learning of what happened to ${slave.slaveName}, <span class="trust dec">${his} peers are terrified</span> 任何针对他们的指控，无论多么子虚乌有, ${exitus ? `可能导致他们死亡` : `可能产生严重后果`}. 那些未对你忠心耿耿的人开始相信 <span class="devotion dec">you'll be their demise.</span>`);
				if (mindbroken) {
					r.push(`这种对你的看法还因以下事实而进一步受损： ${slave.slaveName} ${exitus ? "was" : "is"} 精神崩溃，无法故意做错任何事。`);
				}
				getSlaves().forEach(s => {
					s.trust -= (8 + (exitus ? 2 : 0) + (mindbroken ? 1 : 0));
					s.devotion -= ((exitus ? 1 : 0) + (mindbroken ? 2 : 0));
					if (s.devotion <=51) {
						s.devotion -= (6 + (exitus ? 2 : 0) + (mindbroken ? 1 : 0));
					}
				});
				return r;
			}
		}
	}
};
