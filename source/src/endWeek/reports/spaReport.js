/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.spaReport = function() {
	const beforeFrag = new DocumentFragment();
	let r;

	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.spa);
	let healthBonus = 0;
	let restedSlaves = 0;
	let restedSlave;
	let devBonus = (V.spaDecoration !== "standard") ? 1 : 0;

	App.EndWeek.saVars.flSex = App.EndWeek.getFLSex(App.Entity.facilities.spa);

	if (S.Attendant) {
		let idleBonus = 0;
		let bonusToggle = 0;
		let FLsFetish = 0;
		r = [];

		if (S.Attendant.health.condition < 100) {
			improveCondition(S.Attendant, normalRandInt(20));
		}
		if (S.Attendant.devotion <= 60) {
			S.Attendant.devotion++;
		}
		if (S.Attendant.trust < 60) {
			S.Attendant.trust++;
		}
		if (S.Attendant.rules.living !== "luxurious") {
			S.Attendant.rules.living = "luxurious";
		}
		if (S.Attendant.fetishStrength <= 95) {
			if (S.Attendant.fetish !== Fetish.SUBMISSIVE) {
				if (fetishChangeChance(S.Attendant) > random(0, 100)) {
					FLsFetish = 1;
					S.Attendant.fetishKnown = 1;
					S.Attendant.fetish = Fetish.SUBMISSIVE;
					S.Attendant.fetishStrength = 10;
				}
			} else if (S.Attendant.fetishKnown === 0) {
				FLsFetish = 1;
				S.Attendant.fetishKnown = 1;
			} else {
				FLsFetish = 2;
				S.Attendant.fetishStrength += 4;
			}
		}
		if (S.Attendant.fetish === Fetish.NONE || S.Attendant.fetish === Fetish.SUBMISSIVE) {
			devBonus++;
		}
		S.Attendant.devotion += devBonus;
		const {
			He, His,
			he, his, him, himself, wife
		} = getPronouns(S.Attendant);
		const popup = App.UI.DOM.slaveDescriptionDialog(S.Attendant, SlaveFullName(S.Attendant));
		popup.classList.add("slave-name", "bold");
		r.push(popup, `正在担任水疗服务员。`);
		if (S.Attendant.relationship === -3 && S.Attendant.devotion > 50) {
			r.push(`${He} 尽${his}最大努力，做一个完美体贴、关怀备至、充满爱意的${wife}。`);
		}
		if (FLsFetish === 1) {
			r.push(`${he}接待一名有性方面问题需要解决的奴隶时，${he}会为对方提供一个善解人意、心甘情愿且乐于付出的伴侣。${He}在帮助你的奴隶获得性满足的过程中找到了真正的满足感，而<span class="lightsalmon">变得顺从了。</span>`);
		} else if (FLsFetish === 2) {
			r.push(`水疗馆里的每一个新奴隶都是${he}可以建立联系并服务的新对象。性方面的。<span class="lightsalmon">${He}变得更加顺从。</span>`);
		}
		if (App.Data.Careers.Leader.attendant.includes(S.Attendant.career)) {
			r.push(`${He} 从 ${he} 成为奴隶之前的 ${his} 生活中积累了疏导经验，这使 ${him} 更善于与有困扰的奴隶建立信任，也让 ${him} 更有机会将缺陷缓和为有益的怪癖。`);
			bonusToggle = 1;
			idleBonus++;
		} else if (S.Attendant.skill.attendant >= Constant.MASTERED_XP) {
			r.push(`${He}为你工作期间积累了咨询经验，这使${him}更善于与有困扰的奴隶建立融洽关系，也让${him}更有可能把缺陷转化为有益的怪癖。`);
			bonusToggle = 1;
			idleBonus++;
		} else {
			const skillIncrease = random(1, 3 + Math.floor(S.Attendant.devotion / 15) +
				Math.floor((S.Attendant.intelligence + S.Attendant.intelligenceImplant) / 15));
			r.push(slaveSkillIncrease('attendant', S.Attendant, skillIncrease));
		}
		if (!canSee(S.Attendant)) {
			r.push(`${His} 的失明使 ${him} 能够与 ${his} 的被照管者建立深厚的联系。`);
			idleBonus++;
		}
		if (S.Attendant.fetish === Fetish.NONE) {
			r.push(`${S.Attendant.slaveName} 尊重在水疗池里休憩的奴隶，让她们能够彻底放松。`);
			idleBonus++;
		} else if (S.Attendant.fetish === Fetish.SUBMISSIVE) {
			r.push(`${S.Attendant.slaveName}让在水疗区休息的奴隶在性方面主动，尽${his}所能取悦他们。`);
			idleBonus++;
		} else if (S.Attendant.fetishKnown === 1) {
			r.push(`${S.Attendant.slaveName}管不住${his} ${hasBothArms(S.Attendant) ? `hands` : `hand`} ${himself}，妨碍了温泉中的奴隶彻底放松。`);
		}
		if (S.Attendant.visualAge > 35) {
			r.push(`${His}明显成熟的气质让水疗馆里的奴隶们放松下来，向${him}倾诉自己的烦恼。`);
			healthBonus++;
			idleBonus++;
		}
		if (S.Attendant.intelligence + S.Attendant.intelligenceImplant > 15) {
			r.push(`${He}非常聪明，${he}能查明奴隶情绪问题的根源并有效地开导他们。`);
			idleBonus++;
		}
		if (isFertile(S.Attendant, true) || (S.Attendant.bellyPreg >= 1500) || (S.Attendant.counter.birthsTotal > 0) || (S.Attendant.bellyImplant >= 1500)) {
			r.push(`${He}有天然的母性本能，确实能让${his}照看的孩子感到宾至如归。`);
			idleBonus++;
			healthBonus++;
		}
		let attendantUsedCure = false;
		App.Events.addNode(beforeFrag, r, "div", "indent");
		r = [];
		const softenFlawBonus = bonusToggle ? 10 : 0;
		for (const slave of slaves) {
			const {he2, his2, him2} = getPronouns(slave).appendSuffix("2");
			if (slave.fetish === Fetish.MINDBROKEN && slave.health.condition > 20 && !attendantUsedCure && V.spaFix !== 2) {
				attendantUsedCure = true;
				if (random(1, 100) > 90 - S.Attendant.devotion) {
					const curedSlave = App.UI.DOM.makeElement("div", null, "indent");
					const curedArray = [`<span class="green">几乎可以说是奇迹般的事情发生了。</span> ${S.Attendant.slaveName}一直拒绝相信${slave.slaveName}无法触及，并在${V.spaName}中对${him2}倾注了耐心的温柔。${slave.slaveName}已经开始有所回应，正从${his2}精神麻木中苏醒过来。`];
					slave.devotion = -15;
					slave.sexualFlaw = SexualFlaw.APATHETIC;
					slave.behavioralFlaw = either(BehavioralFlaw.HATESMEN, BehavioralFlaw.ODD);
					slave.fetish = Fetish.NONE;
					slave.fetishKnown = 1;
					const gp = getGenePoolRecord(slave);
					if (gp.intelligence >= -70) {
						slave.intelligence = gp.intelligence - 30;
					} else {
						slave.intelligence = -100;
					}
					if (FutureSocieties.isActive('FSPaternalist') && V.arcologies[0].FSPaternalist > 0) {
						curedArray.push(`社会<span class="green">强烈赞同</span>${slave.slaveName}恢复理智，这推进了关于开明奴隶所有制的理念。`);
						V.arcologies[0].FSPaternalist += 0.01 * V.FSSingleSlaveRep;
						repX(2 * V.FSSingleSlaveRep * (V.arcologies[0].FSPaternalist / V.FSLockinLevel), "spa", slave);
					}
					App.Events.addNode(curedSlave, curedArray);
					r.push(curedSlave);
				}
			}
			if (bonusToggle === 1 && slave.trust < 60) {
				slave.trust++;
			}
			if (S.Attendant.rivalryTarget === slave.ID) {
				r.push(`${He} 不断骚扰 ${his} ${rivalryTerm(S.Attendant)}，${slave.slaveName}，使 ${him2} 无法安心，并迫使 ${him2} 时刻保持 ${his2} 警惕。`);
				slave.devotion -= 4;
				slave.trust -= 4;
				if (random(1, 100) > 35) {
					S.Attendant.rivalry++;
					slave.rivalry++;
				}
			} else if (S.Attendant.relationshipTarget === slave.ID) {
				r.push(`${He} 将 ${his} 的大部分注意力倾注于 ${his} ${relationshipTerm(S.Attendant)}，${slave.slaveName}，使 ${his2} 身心两方面的压力都消散殆尽。`);
				slave.devotion += 3;
				slave.trust += 3;
			} else if (areRelated(S.Attendant, slave)) {
				r.push(`${He} 确保花额外的时间照顾 ${his} ${relativeTerm(S.Attendant, slave)}，${slave.slaveName}。`);
				slave.trust++;
				improveCondition(slave, 1);
			}
			switch (slave.prestigeDesc) {
				case "$He is a famed Free Cities whore, and commands top prices.":
					r.push(`${He}尽${his}所能放松著名的妓女，${slave.slaveName}，确保`);
					if (slave.vagina > 2 || slave.anus > 2) {
						r.push(`特别注意${his2}磨损的孔洞。`);
					} else {
						r.push(`让 ${him2} 清洗干净并放松，为 ${his2} 的下一次使用做好准备。`);
					}
					slave.devotion += 3;
					slave.trust += 3;
					break;
				case "$He is a famed Free Cities slut, and can please anyone.":
					r.push(`${He} 尽 ${his} 所能安抚著名艺人 ${slave.slaveName}，让 ${him2} 在幸福的宁静中放松。`);
					slave.devotion += 3;
					slave.trust += 3;
					break;
				case "$He is remembered for winning best in show as a cockmilker.":
					if (slave.balls > 6 && slave.dick !== 0) {
						if (S.Attendant.fetish === Fetish.CUMSLUT) {
							r.push(`${He} 无法保持${his} ${hasBothArms(S.Attendant) ? `hands` : `hand`} 从 ${slave.slaveName} 的鸡巴和蛋蛋上弄下来，但 ${he2} 不介意被不停地榨取。不久之后，整个浴池里都能看到漂浮着的精液丝。`);
							S.Attendant.fetishStrength += 4;
						} else {
							r.push(`${He} 尽 ${his} 最大努力容纳 ${slave.slaveName} 巨大的生殖器，并照料 ${him2}，每当 ${he2} 感到需要释放时。`);
							if (random(1, 100) > 65 && S.Attendant.fetish === Fetish.NONE) {
								r.push(`在经历了多次巨大的射精击打脸部后，${S.Attendant.slaveName}开始在被精液覆盖时找到满足感。`);
								S.Attendant.fetish = Fetish.CUMSLUT;
							}
						}
					}
					slave.devotion += 3;
					slave.trust += 3;
					break;
				case "$He is remembered for winning best in show as a dairy cow.":
					if (slave.lactation > 0 && (slave.boobs - slave.boobsImplant) > 6000) {
						if (S.Attendant.fetish === Fetish.BOOBS) {
							r.push(`${He} 无法保持${his} ${hasBothArms(S.Attendant) ? `hands` : `hand`} 从${slave.slaveName}硕大的乳房挤出奶水，但${he2}并不介意一直被挤奶。没过多久，洗澡水就染上了一层白色。`);
							S.Attendant.fetishStrength += 4;
							S.Attendant.fetishStrength += 4;
						} else {
							r.push(`${He} 尽 ${his} 最大努力容纳 ${slave.slaveName} 硕大的乳房，并照料 ${him2}，每当 ${he2} 感到需要释放时。`);
							if (random(1, 100) > 65 && S.Attendant.fetish === Fetish.NONE) {
								r.push(`经过多次挤奶后，${S.Attendant.slaveName}开始发现${himself}也在幻想拥有巨大的奶乳房。`);
								S.Attendant.fetish = Fetish.BOOBS;
							}
						}
						slave.devotion += 3;
						slave.trust += 3;
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}
					break;
				case "$He is remembered for winning best in show as a breeder.":
					if (slave.bellyPreg >= 5000) {
						if (S.Attendant.fetish === Fetish.PREGNANCY) {
							r.push(`${He} 无法保持${his} ${hasBothArms(S.Attendant) ? `hands` : `hand`} 停止 ${slave.slaveName} 的怀孕，但 ${he2} 不介意 ${his2} 肥满的肚子被抚摸。`);
							S.Attendant.fetishStrength += 4;
							S.Attendant.fetishStrength += 4;
						} else {
							r.push(`${He}尽${his}所能来适应${slave.slaveName}的怀孕，并确保这位准妈妈开心舒适。`);
							if (random(1, 100) > 65 && S.Attendant.fetish === Fetish.NONE) {
								r.push(`在多次按摩 ${slave.slaveName} 日益隆起的肚子后，${S.Attendant.slaveName} 开始发现自己也幻想 ${himself} 怀上生命而腹部隆起。`);
								S.Attendant.fetish = Fetish.PREGNANCY;
							}
						}
						slave.devotion += 3;
						slave.trust += 3;
					} else {
						if (S.Attendant.fetish === Fetish.PREGNANCY) {
							r.push(`关于 ${his2} 那次出了名的怀孕，${He} 忍不住缠着 ${slave.slaveName} 问个不停，这让 ${his2} 难以真正放松下来。`);
							slave.devotion += 1;
							slave.trust += 1;
						} else if (canGetPregnant(slave, !fertKnown(slave))) {
							r.push(`${He}尽${his}所能鼓励${slave.slaveName}受精，采取${he}能做的任何提高生育力的行动。`);
							slave.devotion += 3;
							slave.trust += 3;
						}
					}
			}
			if (
				!attendantUsedCure &&
				(S.Attendant.intelligence + S.Attendant.intelligenceImplant > 15) &&
				(S.Attendant.intelligence + S.Attendant.intelligenceImplant + softenFlawBonus) > random(1, 200) &&
				(V.spaFix === 0)
			) {
				if (slave.behavioralFlaw !== BehavioralFlaw.NONE) {
					SoftenBehavioralFlaw(slave);
					attendantUsedCure = true;
					r.push(`${S.Attendant.slaveName}小心地与${slave.slaveName}配合，并成功`);
					r.push(App.UI.DOM.makeElement("span", `减轻${his2}的行为缺陷`, "green"));
					r.push(`变成一种讨喜的怪癖。`);
				} else if (slave.sexualFlaw !== SexualFlaw.NONE) {
					SoftenSexualFlaw(slave);
					attendantUsedCure = true;
					r.push(`${S.Attendant.slaveName}小心地与${slave.slaveName}配合，并成功`);
					r.push(App.UI.DOM.makeElement("span", `减轻${his2}的性缺陷`, "green"));
					r.push(`变成一种讨喜的怪癖。`);
				}
			}
			if (slave.lactation > 0) {
				r.push(`${S.Attendant.slaveName}细心地确保${slave.slaveName}的乳房得到舒适的排空。`);
				slave.lactationDuration = 2;
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
			App.Events.addNode(beforeFrag, r, "div", "indent");
			r = [];
		}

		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(S.Attendant);
		idleBonus *= pMod;
		if (pMod < 1) {
			r.push(`${his}一天中的一部分时间被${his}兼职工作占用，导致${him}效率降低。`);
		}

		if (slaves.length < V.spa) {
			const seed = Math.ceil(random(1, 10) + ((V.spa - slaves.length) * (random(150, 170) + (idleBonus * 10))));
			cashX(seed, "spa", S.Attendant);
			r.push(`由于${he}没有足够的奴隶填满${his}的全部时间，水疗馆便按合同接收市民的奴隶，${he}也会帮助他们，从而赚取<span class="yellowgreen"> ${cashFormat(seed)}。</span>`);
			if (V.arcologies[0].FSHedonisticDecadence > 0 && slaves.length === 0) {
				r.push(`社会<span class="green">喜爱</span>被允许在你的水疗中心休闲，这极大地推进了你的悠闲文化。`);
				FutureSocieties.Change("Hedonistic", 2);
			}
		}
		if (r.length > 0) {
			App.Events.addNode(beforeFrag, r, "div", "indent");
		}
	}

	if (slaves.length > 0) {
		r = [];
		if (slaves.length > 1) {
			r.push(`有 ${slaves.length} 名奴隶`);
		} else {
			r.push(`有一个奴隶`);
		}
		r.push(`在水疗中心休息调养。`);
		App.Events.addNode(beforeFrag, r, "p", ["indent", "bold"]);
	}

	if (App.EndWeek.saVars.poolJizz > ((S.Attendant && canSee(S.Attendant)) ? 5000 : 1000)) {
		r.push(`The filters${S.Attendant ? ` and ${S.Attendant.slaveName}` : ""} 已经被游泳池中大量顽强精子的数量所淹没。`);
		if (V.seePreg) {
			 r.push(`任何进入这片肥沃水域的女人都有可能被赐予新生命。`);
		}
		App.Events.addNode(beforeFrag, r, "div", "indent");
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (S.Attendant) {
		const slave = App.SlaveAssignment.reportSlave(S.Attendant);
		tired(slave);
		if (isFertile(slave) && slave.preg !== -1 && App.EndWeek.saVars.poolJizz > (canSee(S.Attendant) ? 5000 : 1000)) { // Free swimming sperm do not respect chastity and the Attendant cannot avoid going in the pool.
			const spermAtt = weightedRandom(App.EndWeek.saVars.poolJizzers);
			tryKnockMeUp(slave, 25, 2, getSlave(spermAtt.ID));
		}
		/* apply following SA passages to facility leader */
		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const attendantEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", attendantEntry);
			attendantEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `在${V.spaName}担任侍从。`));
			attendantEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
			slaveReports.push({
				id: slave.ID,
				report: attendantEntry
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		const {He, he, his, him} = getPronouns(slave);
		slave.devotion += devBonus;
		improveCondition(slave, 5 + healthBonus);
		if (slave.health.condition < -80) {
			improveCondition(slave, 15);
		} else if (slave.health.condition < -40) {
			improveCondition(slave, 10);
		} else if (slave.health.condition < 0) {
			improveCondition(slave, 5);
		}
		if (V.spaUpgrade === 1 && slave.health.condition < 100) {
			improveCondition(slave, normalRandInt(8));
		}
		if (slave.devotion < 60 && slave.trust < 60) {
			slave.devotion++;
			slave.trust++;
		} else if (slave.trust < 40) {
			if (slave.geneMods.aggressiveSperm === 1 && isVirile(slave) && S.Attendant && V.spaAggroSpermBan === 1) {
				slave.trust += 5;
			} else {
				slave.trust += 10;
			}
		} else if (slave.devotion < 40) {
			if (slave.geneMods.aggressiveSperm === 1 && isVirile(slave) && S.Attendant && V.spaAggroSpermBan === 1) {
				slave.devotion += 5;
			} else {
				slave.devotion += 10;
			}
		}
		if (App.EndWeek.saVars.poolJizz > ((S.Attendant && canSee(S.Attendant)) ? 5000 : 1000) && (V.spaAggroSpermBan === 0 || slave.breedingMark === 0)) { // 0 breeds all, 1 doesn't reach here, and 2 fails if .breedingMark is 0.
			if (slave.fetish === Fetish.CUMSLUT && (canSee(slave) || canTaste(slave) || canSmell(slave))) {
				slave.devotion++;
			}
			if (isFertile(slave) && slave.preg !== -1) { // Free swimming sperm do not respect chastity.
				const spermSlave = weightedRandom(App.EndWeek.saVars.poolJizzers);
				tryKnockMeUp(slave, 25, 2, getSlave(spermSlave.ID));
				if (slave.sexualFlaw === SexualFlaw.BREEDER && (canSee(slave) || canTaste(slave) || canSmell(slave))) {
					slave.devotion++;
				}
			}
		}
		switch (V.spaDecoration) {
			case "Chattel Religionist":
			case "Chinese Revivalist":
				slave.rules.living = "normal";
				break;
			case "Degradationist":
				slave.rules.living = "spare";
				break;
			default:
				slave.rules.living = "luxurious";
		}
		if (slave.health.condition >= 20 && slave.health.tired <= 30 && slave.trust > 60 && slave.devotion > 60 && slave.fetish !== Fetish.MINDBROKEN && (V.spaFix === 2 || (slave.sexualFlaw === SexualFlaw.NONE && slave.behavioralFlaw === BehavioralFlaw.NONE))) {
			const slaveFixed = App.UI.DOM.makeElement("p");
			App.Events.addNode(
				slaveFixed,
				[
					App.UI.DOM.makeElement("span", slave.slaveName, "slave-name"),
					`感觉好到足以离开 ${V.spaName}, `
				]
			);
			r = [];
			if (V.assignmentRecords[slave.ID]) {
				const oldJob = V.assignmentRecords[slave.ID];
				assignJobSafely(slave, oldJob);
				if (slave.choosesOwnAssignment === 1) {
					r.push(`and ${he} 正在休息，之后再选择另一项任务。`);
				} else if (slave.assignment === Job.REST) {
					if (oldJob !== Job.REST) {
						r.push(`and since ${he} was unable to return to ${his} old task to ${oldJob}, ${his} 该任务已默认设为休息。`);
					} else {
						r.push(`因此${he}已返回休息。`);
					}
				} else {
					r.push(`所以 ${he} 返回了 ${slave.assignment}。`);
				}
			} else {
				r.push(`so ${his} 该任务已默认设为休息。`);
				removeJob(slave, Job.SPA);
			}
			App.Events.addNode(slaveFixed, r, "span", "noteworthy");
			beforeFrag.append(slaveFixed);
			restedSlaves++;
			restedSlave = slave;
			continue;
		}

		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `正在 ${V.spaName} 休息。`));

			r = [];
			r.push(He);
			r.push(App.SlaveAssignment.rest(slave));

			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${He} 留在水疗中心，精神已彻底崩溃。`);
			} else if (slave.sexualFlaw !== SexualFlaw.NONE || slave.behavioralFlaw !== BehavioralFlaw.NONE) {
				r.push(`${He}仍留在水疗馆，固守着${his}的缺陷。`);
			} else if (slave.trust < 60 || slave.devotion < 60) {
				r.push(`${He} remains in the Spa, as ${he} 仍在学习接受作为奴隶的生活。`);
				if (slave.geneMods.aggressiveSperm === 1 && isVirile(slave) && S.Attendant && V.spaAggroSpermBan === 1) {
					if (slave.devotion < 40 || slave.trust < 40) {
						r.push(`${He}希望${S.Attendant.slaveName}能允许${him}享用主池。`);
					}
				}
			} else if (slave.health.condition < 20) {
				r.push(`${He} remains in the Spa, as ${he} 正在受益于其治疗功效。`);
			} else if (slave.health.tired > 30) {
				r.push(`${He} 留在水疗中心，继续泡着 ${his} fatigue.`);
			}
			App.Events.addNode(slaveEntry, r, "div", "indent");
			slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);

			slaveReports.push({
				id: slave.ID,
				report: slaveEntry,
			});
		} else {
			// discard return values silently
			App.SlaveAssignment.rest(slave);
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (restedSlaves > 0) {
		const {he, him} = getPronouns(restedSlave);
		r = [];
		if (restedSlaves === 1) {
			r.push(`One slave has rested until ${he} reached a state of <span class="hotpink">devotion</span> and <span class="mediumaquamarine">trust</span> 并将在本周末之前离开水疗中心。`);
		} else {
			r.push(`${restedSlaves} 奴隶们一直休息，直到达到这样的状态： <span class="hotpink">devotion</span> and <span class="mediumaquamarine">trust</span> 并将在本周末之前离开水疗中心。`);
		}
		App.Events.addNode(afterFrag, r, "p", "indent");
		if (V.spaDecoration !== "standard") {
			const subjectText = restedSlaves === 1 ? `${him} 而 ${he} 正在` : `他们而他们正在`;
			App.Events.addNode(afterFrag, [`${capFirstChar(V.spaName)}'s ${fsDecoCn(V.spaDecoration)} atmosphere <span class="hotpink">had an impact on ${subjectText}</span> resting.`], "p", ["indent"]);
		}
	}

	App.EndWeek.saVars.flSex = new Set();

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
