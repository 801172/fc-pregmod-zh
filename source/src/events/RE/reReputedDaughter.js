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
		rDaughter.career = V.AgePenalty === 0 ? either("一名学生会主席", "一名学生会主席", "一名女童子军", "a scholar") : "出身于上层阶级家庭";
		rDaughter.clothes = either("一套啦啦队服装", "女学生装");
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
		const canBuy = !getSlaves().some(s => s.origin.includes("disinherited $him and sold $him into slavery") && V.week - s.weekAcquired < 6) && V.seeDicks !== 100; // we don't want a legion of reputed daughters
		const choices = [];
		choices.push(V.cash > compensation
			? new App.Events.Result(`提供 ${himF} ${cashFormat(compensation)} 作为经济补偿。`, money)
			: new App.Events.Result(null, null, `你缺乏足够补偿所需的资金 ${himF}.`));
		choices.push(new App.Events.Result(`提出给予 ${himF} ${slave.slaveName} 作为补偿。`, giveSlave));
		if (canBuy) {
			choices.push(V.cash > value
				? new App.Events.Result(`提供 ${himF} ${cashFormat(value)} ${V.debugMode ? `(of ${slaveCost(rDaughter)})` : ""} to purchase ${hisF} ${daughterD}.`, buyDaughter)
				: new App.Events.Result(null, null, `你缺乏购买该物品所需的资金 ${daughterD}'的债务。`));
			choices.push(new App.Events.Result(`提供 ${himF} ${slave.slaveName} 以换取 ${hisF} ${daughterD}。`, trade));
		}
		choices.push(new App.Events.Result(`你'不对${hisF} ${daughterD}负责's actions.`, evade));
		choices.push(new App.Events.Result(`将 ${hisF} ${daughterD} 教育不足归咎于 ${himF}。`, blame));
		if (canPenetrate(PC) && isFullyPotent(PC) && canBreed(slave, PC) && preggers) {
			choices.push(new App.Events.Result(`其实这是你的。`, oops));
		}
		choices.push(new App.Events.Result(`惩罚你的奴隶。`, punish));
		App.Events.addResponses(node, choices);

		return;

		/** @returns {DocumentFragment} */
		function money() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`你不想冒激怒最有影响力的人之一的风险 ${VIPs} 在你的生态建筑中，因此你提出优先提供治疗所需的医疗和药理资源 ${hisF} ${daughterD}, 此外还有一笔慷慨的经济补偿。 ${HeF} 接受了提议，似乎颇为满意，并指示 ${kid}让<span class="reputation inc">在外面等着。<span class="reputation inc">消息迅速传开，说你是一位尽责的 ${properMaster()}</span> 并且致力于弥补你的奴隶造成的任何损害。`);
			// FUTURE: lower authority. Allowing your slaves to do such things is a no no. Likewise in the other routes.
			repX(900, "event");
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你派遣 ${slave.slaveName} 返回 ${his} 的职责。`);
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
			r.push(`由于你不想冒险得罪 ${VIPs} 你在生态建筑中最有影响力的人物之一，你提出转让其所有权 ${slave.slaveName} to ${himF}, 以及优先获取治疗所需的医疗与药物资源 ${hisF} ${daughterD}。满意了， ${heF}点头并告诉${kid} and ${hisF} 新的奴隶在门外等待。你的前奴隶`);
			if (mindbroken) {
				r.push(`似乎明白了，由于 ${his} 智力有限，你不再是 ${his} 主人和`);
			} else {
				r.push(slave.devotion > 50 ? `sorrowfully` : slave.devotion > -50 ? `reluctantly` : `contemptuously`);
			}
			r.push(`遵守你的最后命令。<span class="reputation inc">消息传开，说你是一位有良心的 ${properMaster()}</span> 并且你要对奴隶可能造成的任何伤害承担责任。`);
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
			r.push(`由于你不想冒险得罪 ${VIPs} 在你的生态建筑中，你慷慨地提出购买 ${hisF} ${daughterD} 和消除 ${hisD} 债务。满意，${heF} 签署了转让……所有权的文件 ${child} 对你。 <span class="reputation inc">有消息传出，说你是一个慷慨而尽责的 ${properMaster()}</span> 他对其奴隶可能造成的任何伤害承担责任。`);
			repX(500, "event");
			cashX(forceNeg(value), "slaveTransfer", rDaughter);
			newSlave(rDaughter); // skip new slave intro
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你给你的新奴隶和 ${slave.slaveName} 下令在房间外等候，直到会议结束。`);
			if (!mindbroken && slave.devotion <= 50) {
				r.push(`${slave.slaveName}觉得${he} <span class="trust inc">做了${he}本不该做的事却侥幸逃脱了</span>`);
				if (slave.rules.relationship === "restrictive" || slave.relationship !== 0) {
					if (slave.rules.release.slaves === 0) {
						r.push(`并且<span class="devotion dec">很恼火</span>，因为你的规定意味着${he}不能再继续操${kid}了。`);
						slave.devotion -= 5;
						slave.trust += 3;
					} else {
						r.push(`和<span class="devotion inc">欣喜若狂</span>的${he} can now freely access ${his} little fucktoy${V.universalRulesConsent === 0 ? `, even when ${heD} doesn't feel like it` : ""}.`);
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
						r.push(`${He}对<span class="devotion inc">的感激</span>，是因为${he}现在可以随意使用${his}的小性玩具。`);
						slave.devotion += 5;
						slave.trust += 5;
					} else {
						r.push(`但${him}只能自认倒霉，因为你的规定，<span class="devotion dec">${he}不能再操${kid}了</span>。`);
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
			r.push(`由于你不想冒险得罪 ${VIPs} 在你的生态建筑中，你提出交换 ${slave.slaveName} for ${his} ${daughterD}; ${he} 从不需要看到 ${himD} 再次 和 ${heF} gets to do as ${heD} 对那个造成所有这些问题的奴隶酌情处置。 ${HeF}急忙与你签下合同，显然对结果感到兴奋。<span class="reputation inc">有消息传开，说你是一位公正且可靠的 ${properMaster()}</span> 他对其奴隶可能造成的任何伤害承担责任。`);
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
			r.push(`你愤怒地回应 ${VIP}，告知 ${himF}，${slave.slaveName} 的职责是在性方面取悦你的市民，而从 ${child} 的淫荡面容 ${preggers ? ` and swollen tummy` : ""}, ${he} 成功做到了这一点。你向 ${VIP} 解释，${hisF} ${daughterD} 的行为完全属于 ${hisD} 的责任，而不是 ${hisF}，也不是你自己的，更不是你奴隶的责任。不过，你告诉 ${himF}，既然 ${heF} 就是 ${heF}，你将给予 ${himF} 优先获取治疗所需药品和医疗资源 ${hisF} ${daughterD} 的折扣价格，如果 ${heF} 有此需求的话。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你派遣 ${slave.slaveName} 返回 ${his} 的职责。`);
			r = r.concat(slavesReaction("unpunished"));
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`会议期间紧张局势不断升级；毫无疑问，<span class="reputation dec"> 将会有谣言散布，说其是诡计多端的 ${properMaster()}</span> 不肯承认自己的奴隶可能引发的问题的人。`);
			repX(-700, "event");
			r.push(`当会议接近尾声时，你震惊地看到另一位宾客买下了 ${girlD}'的债务，价格低得离谱。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function blame() {
			let frag = new DocumentFragment();
			let r = [];
			r.push(`你愤怒地反驳${VIP}，告诉${himF}，${hisF}未能正确教导${hisF} ${daughterD}冲动控制才是真正的问题，而不是你奴隶所做的一切。你训斥${himF}，说${hisF} ${daughterD}的行为完全由${hisF}负责，不是你的责任，尤其不是你奴隶的责任。你不给${himF}机会回应，命令${slave.slaveName}返回${his}职责，然后继续向其他与会者讲话，开始会议。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r = r.concat(slavesReaction("unpunished"));
			App.Events.addParagraph(frag, r);
			r = [];
			if (random(0, V.rep) < 3000) {
				r.push(`会议期间紧张气氛上升；毫无疑问<span class="reputation dec">将会散布谣言说你是一个专制的${properMaster()}</span>并且不顾及${VIPs}。`);
				repX(-700, "event");
			} else if (random(0, V.rep) < 5000) {
				r.push(`会议令人尴尬地进行着；你怀疑<span class="reputation dec">消息会传开，说你举止令人不快且唐突</span>与${VIPs}。`);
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
			r.push(`你告诉${VIP}，${slave.slaveName}没有办法接触到毒品${hisF}，${daughterD}已经对某种毒品上瘾，然后才羞怯地透露那个孩子很可能是你的。${HeD}一直在做自由妓女，可能是为了换取${hisD}恶习，而且你一直在频繁地利用${himD}，同时在街头游荡。不过，你让${himF}知道，如果你${himF}需要治疗所需的药品和医疗资源${hisF}${daughterD}，你将免费提供，如果${heF}有此需求的话。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你派遣 ${slave.slaveName} 返回 ${his} 的职责。`);
			if (!mindbroken && slave.devotion <= 50) {
				r.push(`鉴于${slave.slaveName}实际上<span class="trust inc">胡作非为却逍遥法外</span>，${he}对这一消息似乎莫名<span class="devotion dec">恼火</span>。`);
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
			r.push(`尽管你有所怀疑，但与其惩罚你的奴隶，不如冒着冒犯你弧形建筑之一的风险。's most influential ${VIPs}.`);
			App.Events.addParagraph(frag, r);

			const choices = [];
			choices.push(new App.Events.Result(`句子 ${him}至两周 ${fcs.cellblock.established ? `在${fcs.cellblock.name}中` : `of confinement`}.`, confine));
			choices.push(new App.Events.Result(`Sentence ${him}至两周在 ${V.arcade > 0 && (slave.indenture < 0 || slave.indentureRestrictions === 0) ? V.arcadeName : `a gloryhole`}.`, sentence));
			if (slave.indenture > 0 && slave.indentureRestrictions !== 0) {
				choices.push(new App.Events.Result(null, null, `${His}契约限制了多远 ${he} 可能会因如此轻微的过错而受罚。`));
			} else if (V.cash < V.surgeryCost) {
				choices.push(new App.Events.Result(null, null, `你缺少进行残害所需的资金 ${him}.`));
			} else {
				if (V.seeExtreme) {
					choices.push(new App.Events.Result(`切除 ${his} 的阴茎。`, penis));
					choices.push(new App.Events.Result(`切除 ${his} 的生殖器。`, genitalia));
					if (slave.scrotum > 0) {
						choices.push(new App.Events.Result(`阉割 ${him}`, geld));
					}
					if (slave.vagina < 0) {
						choices.push(new App.Events.Result(`把${his}的阴茎由外向内翻转。`, vagina));
					}
				}
			}
			choices.push(new App.Events.Result(`给 ${him} 戴上贞操锁。`, chastity));
			choices.push(new App.Events.Result(`让 ${VIP} 惩罚 ${him}。`, VIPPunish));
			App.Events.addResponses(frag, choices);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function confine() {
			let frag2 = new DocumentFragment();
			let r = [];
			if (mindbroken) {
				r.push(`破碎的头脑的 ${slave.slaveName} accepts ${his} fate without any emotion; 继续关押可能对 ${him}.`);
			} else {
				r.push(`${slave.slaveName} 哭泣并恳求当你告诉 ${him} 什么 ${his} 惩罚会是，但你并不屈服。`);
				r.push(`接下来的两周， ${slave.slaveName}将花费 ${his}时间隔离在 ${fcs.cellblock.established ? fcs.cellblock.name : `a room`}, reflecting on what ${he} 据说做错了事情。`);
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
				r.push(`破碎的 ${slave.slaveName} 心灵接受 ${his} 的命运而没有任何情绪，就像 ${he} 会接受任何其他交给的任务 ${him}。`);
			} else {
				r.push(`${slave.slaveName} ${canTalk(slave) ? "screams and " : ""} 在 ${he} 意识到 ${his} 惩罚是什么时恳求，但你顽固不化。`);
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
					r.push(`在 ${he} 被妥善禁锢后，唯一能表明 ${his} 不安的是 ${his} ${slave.skin} 臀部轻微的移动，而 ${he} 则拼命扭动着对抗 ${his} 的束缚。`);
				} else {
					let holes = ["mouth"];
					if (slave.vagina >= 0 && slave.chastityVagina === 0) {
						holes.push("cunt");
					}
					if (slave.chastityAnus === 0) {
						holes.push("ass");
					}
					r.push(`接下来的两周内，${he} 将被锁在一个黑暗的箱子里，无事可做，只能让一根又一根阴茎从孔洞中伸进来，急不可耐地使用 ${his} ${toSentence(holes)}。`);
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
			let r = [`你给受辱的 ${fatherF} 以自由，允许其以 ${heF} 想要的任何方式惩罚 ${slave.slaveName}，并引导 ${himF} 去隔壁房间以保持隐私。然而，从房间中传出的声音表明，惩罚似乎更偏向于性方面的，而非预期的体罚。过了一会儿，${VIP} 回到会议室中坐下，这时传来一声湿屁，那 unmistakable ${himF}；一些人感到惊讶，一些人感到厌恶，而大多数人则感到好笑。其中一人突然大笑起来，这种笑声具有传染性，导致所有人都加入了进来。${womanF} 羞愧得满脸通红，迅速逃出房间，留下 ${hisF} ${daughterD} 一人呆在房间里。`];
			if (rumored) {
				r.push(`民众现在有新的话题可聊了, <span class="change positive">而不是专注于你非传统的性癖好。</span>`);
				softenRumors.penetrative(10);
			}
			r.push(`你和剩下的宾客只能讨论如何处理 ${kid}.`);
			App.Events.addParagraph(frag2, r);
			const choices = [];
			choices.push(new App.Events.Result(`让他们处理 ${himD}。`, giveDaughter));
			choices.push(new App.Events.Result(`将 ${himD} 送往 ${hisD} ${fatherF}。`, returnDaughter));
			if (canBuy) {
				choices.push(new App.Events.Result(`将 ${slave.slaveName} 送往 ${hisD} ${fatherF}，而不是 ${himD}。`, tradeBis));
			}
			choices.push(new App.Events.Result(`把 ${girlD} 留给自己。`, keepDaughter));
			App.Events.addResponses(frag2, choices);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function chastity() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`你将 ${his} 锁进贞操笼中，并收起了钥匙；${he} 在你改变主意之前，别想操任何人。`);
			if (!mindbroken) {
				r.push(`尽管 ${slave.slaveName} 喜欢被操，但 ${he} 觉得这算不上真正的惩罚。`);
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
			r.push(`你安排 ${him} 在认定将这个问题扼杀在萌芽中的最佳办法就是剪掉之后，被送去接受远程手术 ${his} 鸡巴。`);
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
					r.push(`这 ${VIPs} 对于竟被如此轻率地施加如此严厉的惩罚感到<span class="rep dec">震惊</span>。`);
					repX(-200, "event");
				} else if (FutureSocieties.isActive("FSDegradationist") && V.arcologies[0].FSDegradationist > 60) {
					r.push(`这 ${VIPs} 对于惩罚如此严厉感到<span class="rep dec">满意</span>。`);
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
			r.push(`你安排${him}在确定从根源上解决问题的最佳方式就是切掉后，被送去接受远程手术${his}睾丸。`);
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
			r.push(`你安排${him}在确定处理这个问题的最佳方式就是剥离后，被送去接受远程手术${him} of ${his}生殖器。`);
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
			r.push(`你安排${him}在确定适当的惩罚是替换后，将被送去接受远程手术${his}阴茎与阴道替换。`);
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
				r.push(`这个结局让${VIPs}措手不及。${girlD}脸上露出一抹忧郁的苦笑。令人意外的是，${hisD} ${fatherF}也是如此。`);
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
			let r = [`你通过告知 ${VIPs} 你有其他事情要处理。他们向你保证，他们会把 ${kid} 送回 ${hisD} ${fatherF} 的家。从他们离开时下流的手势和肮脏的评论来看，你确定这段旅程将会是 <span class="rep inc"> 一场令人愉快的经历。</span>`];
			repX(100, "event");
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function returnDaughter() {
			let frag2 = new DocumentFragment();
			let r = [`你通过告知 ${VIPs} 你有其他事情要处理，而且你会看到回来的 ${daughterD} to ${hisD} ${fatherF} 当天晚些时候。你命令 ${V.BodyguardID !== 0 ? "your bodyguard" : "one of your most trusted slaves"} 护送 ${child}, making sure ${heD} 不再因你而惹上任何麻烦。The ${VIPs} <span class="reputation dec">seem disappointed</span> 因为你的决定，但你不会再遇到任何涉及这个的问题 ${girlD} thrown at you; 如果她们想好色，有很多公共婊子会很乐意服侍她们。`];
			repX(-200, "event");
			App.Events.addParagraph(frag2, r);
			return frag2;
		}

		/** @returns {DocumentFragment} */
		function tradeBis() {
			let frag2 = new DocumentFragment();
			let r = [];
			r.push(`你通过告知 ${VIPs} 你有其他事情要处理，而且你会亲自照顾好被遗弃的 ${daughterD}。他们身上明显带着 <span class="reputation dec"> 嫉妒 </span> 的情绪。你发送了 ${slave.slaveName}，以及 ${his} 奴隶契约，而你则保留了 ${child}。这份 ${fatherF} 匆忙地把合同发给你，似乎急于正式获得 ${his} 对 ${slave.slaveName} 的控制权。`);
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
			r.push(`你通过告知 ${VIPs} 你有其他事情要处理，而且你会亲自照顾好被遗弃的 ${daughterD}。他们身上明显带着 <span class="reputation dec"> 嫉妒 </span> 的情绪。你刚准备开始检查你的新玩具，${hisD} ${fatherF} 就把 ${hisD} 的所有权转移给你了。${HeF} <span class="reputation dec"> 大概是指望得到些回报，但在把这份礼物送给你之前就该想到这一点。</span>`);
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
					r.push(`你的奴隶无法理解发生了什么，便回去向任何${[Job.WHORE, Job.CLUB].includes(slave.assignment) ? "will pay for it" : "asks"}献上${his}的身体。`);
				} else {
					r.push(`${He} 担心你会以某种残忍的方式惩罚 ${him}，`);
					if (slave.devotion <= -20) {
						if (slave.trust > 20) {
							r.push(`既然你还没有，${he} begins to wonder what ${he} <span class="trust inc">或许能够蒙混过关。</span>`);
							slave.trust += 2;
						} else {
							r.push(`工作 ${himself} 狂躁到 <span class="trust dec"> 偏执的状态。</span> ${He} <span class="devotion dec"> hates </span> 知道你可以随时改变主意。`);
							slave.devotion -=2;
							slave.trust -= 2;
						}
					} else if (slave.devotion <= 20) {
						r.push(`但既然你没有，<span class="trust inc">也许你觉得${him}很有价值？</span>`);
						slave.trust += 5;
					} else if (slave.devotion > 95) {
						r.push(`但你没有，<span class="trust inc">向${him}</span>保证，如果${he}被冤枉，你会为${him}挺身而出。`);
						slave.trust += 5;
					} else if (slave.trust <= 50) {
						r.push(`而且尽管你没有，<span class="trust dec">${he}仍害怕后果</span>，担心来自${his} ${[Job.WHORE, Job.CLUB].includes(slave.assignment) ? "clients" : "users"}中某一个的又一次指控会带来什么后果。`);
						slave.trust -= 3;
					} else {
						r.push(`but ${he} 庆幸你没有那样做。`);
					}
				}
				r.push(`当他们得知发生了什么后，你的其他奴隶 <span class="devotion inc"> glad that you'd protect them</span> 免遭诬陷，不过那些更叛逆的人觉得 <span class="defiant inc"> 他们可以利用你的仁慈。</span>`);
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
				r.push(`得知${slave.slaveName}在<span class="trust dec">的遭遇后，你的其他奴隶都很害怕</span>，担心任何针对他们的指控，无论多么捏造，都可能带来不可预测的后果。那些不忠于你的人开始对自己的未来产生<span class="devotion dec">严重怀疑</span>。`);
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
							r.push(relationSlave.slaveName + ` 无奈地接受你除掉……的决定 ${his2} ${relation}, 但 <span class="trust dec">${he2} 惊恐地想到 ${he2} could be the next</span> 被交给一个陌生人。`);
							relationSlave.trust -= (20 + slave.relationship * 5);
						} else if (relationSlave.devotion >= -50) {
							r.push(relationSlave.slaveName + ` <span class="devotion dec">因你的决定</span>而感到悲伤 ${his2} ${relation}, 和 <span class="trust dec">${he2} is terrified to think that ${he2} could be the next</span> 被交给一个陌生人。`);
							relationSlave.devotion -= slave.relationship * 5;
							relationSlave.trust -= (20 + slave.relationship * 5);
						} else {
							r.push(relationSlave.slaveName + ` <span class="devotion dec">憎恨你因你的决定</span>而摆脱${his2} ${relation}, and <span class="trust inc">的复仇念头浮现${his2} 心思。</span>`);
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
						r.push(`${rival.slaveName} <span class="devotion inc">很高兴</span>，因为${he2}不必再应付${his2} ${rivalryTerm(rival)}了，而且<span class="trust inc">希望</span>这意味着${his}的生活现在会轻松一些。`);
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
