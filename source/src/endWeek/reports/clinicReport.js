/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.clinicReport = function() {
	let beforeFrag = document.createDocumentFragment();

	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.clinic);
	let devBonus = (V.clinicDecoration !== "standard") ? 1 : 0;
	let healthBonus = 0;
	App.EndWeek.saVars.flSex = App.EndWeek.getFLSex(App.Entity.facilities.clinic);

	/** @returns {string} */
	function nurseText() {
		let r = [];
		let FLsFetish = 0;
		let idleBonus = 0;

		if (S.Nurse) {
			if (S.Nurse.health.condition < 100) {
				improveCondition(S.Nurse, 20);
			}
			if (S.Nurse.devotion <= 60) {
				S.Nurse.devotion++;
			}
			if (S.Nurse.trust < 60) {
				S.Nurse.trust++;
			}

			if (S.Nurse.rules.living !== "luxurious") {
				S.Nurse.rules.living = "luxurious";
			}
			if (S.Nurse.rules.rest !== "restrictive") {
				S.Nurse.rules.rest = "restrictive";
			}

			S.Nurse.devotion += devBonus;
			if (S.Nurse.fetishStrength <= 95) {
				if (S.Nurse.fetish !== Fetish.DOM) {
					if (fetishChangeChance(S.Nurse) > jsRandom(0, 100)) {
						FLsFetish = 1;
						S.Nurse.fetishKnown = 1;
						S.Nurse.fetish = Fetish.DOM;
						S.Nurse.fetishStrength = 10;
					}
				} else if (S.Nurse.fetishKnown === 0) {
					FLsFetish = 1;
					S.Nurse.fetishKnown = 1;
				} else {
					FLsFetish = 2;
					S.Nurse.fetishStrength += 4;
				}
			}
			const {He, he, His, his, him, himself, wife} = getPronouns(S.Nurse);
			r.push(`${SlaveFullName(S.Nurse)}正在担任临床护士。`);
			if (S.Nurse.relationship === -3 && S.Nurse.devotion > 50) {
				r.push(`${He}尽${his}所能，做一个体贴而会照顾人的${wife}。`);
				healthBonus += 2;
			}
			if (FLsFetish === 1) {
				r.push(`${His}的工作涉及给裸体的性奴隶下达对他们自己有利的命令。尽管大多数命令是医疗性质而非性相关，但${he}有时无法分辨这一点，因此<span class="fetish inc">变得更具支配性。</span>`);
			} else if (FLsFetish === 2) {
				r.push(`诊所里的每一位新病人都是 ${his} 权威的新目标。<span class="fetish inc">${He} 变得更具支配欲。</span>`);
			}
			if (App.Data.Careers.Leader.nurse.includes(S.Nurse.career)) {
				r.push(`${He}在${he}成为奴隶之前的${his}生活中拥有医学经验，常常甚至能在医疗扫描仪之前识别出病症。`);
				idleBonus++;
				healthBonus++;
			} else if (S.Nurse.skill.nurse >= Constant.MASTERED_XP) {
				r.push(`${He}为你工作期间积累了医疗经验，常常能在医疗扫描仪发现之前就辨认出病症。`);
				idleBonus++;
				healthBonus++;
			} else {
				const skillIncrease = jsRandom(1, 3 + Math.floor(S.Nurse.devotion / 15) + Math.floor((S.Nurse.intelligence + S.Nurse.intelligenceImplant) / 15));
				r.push(slaveSkillIncrease('nurse', S.Nurse, skillIncrease));
			}
			if (S.Nurse.fetish === Fetish.DOM) {
				r.push(`${He} 带着长期且部分涉及性的经验所赋予的自信，干脆利落地发号施令，因此病人们往往愿意遵从即使令人不适的医疗指示。`);
				idleBonus++;
				healthBonus++;
			}
			if (S.Nurse.muscles > 5) {
				r.push(`${He}足够强壮，能温和而坚定地制住抗拒的奴隶，让${him}可以少用那些无法避免但不太健康的束缚具。`);
				idleBonus++;
				healthBonus++;
			}
			if (S.Nurse.intelligence + S.Nurse.intelligenceImplant > 50) {
				r.push(`诊断设备是最先进的，但${he}足够聪明敏锐，有时${he}能为它的医学扫描提供有意义的补充。`);
				idleBonus++;
				healthBonus++;
			}
			if (S.Nurse.face > 40) {
				r.push(`病人很少会反对看到${his}美丽的脸庞悬在他们上方。`);
				idleBonus++;
				devBonus++;
			}
			if (S.Nurse.devotion >= 60) {
				healthBonus++;
			}
			for (const slave of slaves) {
				const {He2, His2, he2, his2, him2} = getPronouns(slave).appendSuffix('2');
				if (S.Nurse.rivalryTarget === slave.ID) {
					r.push(`${He} 故意忽视 ${his} ${rivalryTerm(S.Nurse)} 的需求，${slave.slaveName}，<span class="health dec">阻碍 ${his2} 的恢复</span>，并加深了彼此间的厌恶。`);
					slave.devotion--;
					slave.trust--;
					healthDamage(slave, 3);
					if (jsRandom(1, 100) > 65) {
						S.Nurse.rivalry++;
						slave.rivalry++;
					}
				} else if (S.Nurse.relationshipTarget === slave.ID) {
					r.push(`${He} 将 ${his} 的大部分注意力投入到 ${his} ${relationshipTerm(S.Nurse)}，${slave.slaveName}，确保 ${he2} 拥有 ${he2} 所需的一切甚至更多。这种过度的关注削弱了 ${his} 的整体效果。`);
					idleBonus -= 3;
					slave.devotion++;
					slave.trust++;
					improveCondition(slave, 3);
				} else if (areRelated(S.Nurse, slave)) {
					r.push(`${He} 确保花额外的时间照顾 ${his} ${relativeTerm(S.Nurse, slave)}，${slave.slaveName}。`);
					slave.trust++;
					improveCondition(slave, 1);
				}
				switch (slave.prestigeDesc) {
					case "$他是自由城邦中著名的男妓，能要到最高价。":
						r.push(`${He} 尽 ${his} 所能帮助这位著名的妓女 ${slave.slaveName}，确保特别注意 ${his2} 磨损的孔洞。`);
						improveCondition(slave, 2);
						break;
					case "$他是自由城邦中著名的骚货，能取悦任何人。":
						r.push(`${He}尽${his}所能帮助著名艺人${slave.slaveName}，确保${he2}能尽快展示自己。`);
						improveCondition(slave, 2);
						break;
					case "$他因作为榨精者赢得最佳展示奖而被铭记。":
						if (slave.balls > 4 && slave.dick !== 0) {
							r.push(`${He} 尽 ${his} 最大努力帮助流着口水的 ${slave.slaveName}，特别关注 ${his2} 巨大的鸡巴和睾丸，并确保榨取 ${his2}`);
							if (canAchieveErection(slave)) {
								r.push(`erect`);
							}
							r.push(`dick hourly.`);
							improveCondition(slave, 4);
							if (jsRandom(1, 100) > 65 && canTaste(S.Nurse)) {
								if (S.Nurse.fetish === Fetish.NONE) {
									r.push(`${him}脸上被射一发并不罕见；不久之后，<span class="fetish gain">${he}开始喜欢上这种味道。</span>`);
									S.Nurse.fetish = Fetish.CUMSLUT;
								} else if (S.Nurse.fetish === Fetish.CUMSLUT) {
									r.push(`${canSmell(S.Nurse) ? `The smell of ${his2}` : `${His2}`} 精液对 ${him} 有无法抗拒的吸引力，有时 ${he} 忍不住`);
									if (slave.chastityPenis === 0 && slave.rules.release.facilityLeader === 1) {
										r.push(`用${his}的双唇含住${him2}，直接品尝那东西，`);
										seX(S.Nurse, "oral", slave, "penetrative");
									} else {
										r.push(`用杯子接一点以便进一步"分析"，`);
									}
									r.push(`<span class="fetish inc">进一步沉迷于 ${his} 精液癖好。</span>`);
									S.Nurse.fetishStrength = Math.clamp(S.Nurse.fetishStrength + 4, 0, 100);
								}
							}
						}
						break;
					case "$她因作为奶牛赢得最佳展示奖而被铭记。":
						if (slave.lactation > 0 && App.Medicine.fleshSize(slave, 'boobs') > 6000) {
							r.push(`${He} 尽 ${his} 最大努力帮助漏奶的 ${slave.slaveName}，特别关注 ${his2} 巨大的乳房，并确保每小时榨取 ${him2} 一次。`);
							improveCondition(slave, 4);
							slave.lactationDuration = 2;
							if (jsRandom(1, 100) > 65 && canTaste(S.Nurse)) {
								if (S.Nurse.fetish === Fetish.NONE) {
									r.push(`那些迷人的圆球实在太诱人，${him}无法抗拒，<span class="fetish gain">${he}忍不住喝了一口${himself}。</span>`);
									S.Nurse.fetish = Fetish.BOOBS;
								} else if (S.Nurse.fetish === Fetish.BOOBS) {
									r.push(`${He}趁机与${his2}珍爱的乳房近距离接触，<span class="fetish gain">助长${his}的乳房恋物癖</span>。`);
									S.Nurse.fetishStrength = Math.clamp(S.Nurse.fetishStrength + 4, 0, 100);
								}
							}
						}
						break;
					case "$他作为繁育者，因赢得最佳展品奖而被人铭记。":
						if (slave.bellyPreg >= 1500) {
							r.push(`${He}尽${his}所能帮助怀孕的${slave.slaveName}，特别关注${his2}肿胀的腹部以及腹中生命的安危。`);
							improveCondition(slave, 6);
						} else if (slave.ovaries === 1 || slave.mpreg === 1) {
							r.push(`${He} 尽 ${his} 所能帮助繁殖者 ${slave.slaveName}，特别关注 ${his2} 的生育能力和生殖器官。`);
							improveCondition(slave, 4);
						} else {
							r.push(`${He}制定计划，要让繁殖者${slave.slaveName}恢复${his2}昔日怀胎的荣光。`);
						}
						break;
				}
				if (slave.bellyImplant > -1 && V.clinicInflateBelly === 1) {
					r.push(`<div class="indent"><span class="slave-name">${slave.slaveName}</span>本周花了很多时间待在类似静脉输液架的设备下，一袋袋惰性填充物稳定地流入${his2}的腹部植入物，慢慢把${his2}的肚子推得越来越鼓。精心的护理以及数次药物注射，确保了${his2}的身体能够安全适应植入物的快速生长。`);
					healthDamage(slave, 10);
					slave.bellyImplant += 5000;
					if (slave.devotion > 50) {
						slave.devotion += 4;
						slave.trust += 3;
					} else if (slave.devotion >= -20) {
						slave.trust -= 5;
					} else {
						slave.devotion -= 5;
						slave.trust -= 10;
					}
					if (slave.bellyImplant > (V.arcologies[0].FSTransformationFetishistResearch ? 800000 : 130000)) {
						slave.bellyImplant = (V.arcologies[0].FSTransformationFetishistResearch ? 800000 : 130000);
						r.push(`${He2}被填充到了${his2}植入物所能承受的最大限度。`);
					}
					r.push(`</div>`);
				}
				if (slave.pregKnown === 1 && slave.preg < slave.pregData.normalBirth && slave.pregControl === GestationDrug.FAST) {
					r.push(`<div class="indent"><span class="slave-name">${slave.slaveName}</span> 把大部分${his2}时间花在卧床休养上，身体被快速妊娠剂和浓缩奴隶食物填满。${he2}能做的只有`);
					if (hasAnyArms(slave) && canSee(slave)) {
						r.push(`看着并感受${his2}的肚子因孕育生命而越来越隆起。`);
					} else if (canSee(slave)) {
						r.push(`看着${his2}的肚子随着胎儿越长越大。`);
					} else if (hasAnyArms(slave)) {
						r.push(`感受${his2}的腹部在${his2}手指下随着其中的生命越来越向外隆起。`);
					} else {
						r.push(`感受到${his2}腹中不断增长的压力。`);
					}
					r.push(`细致的护理以及大量药物注射，被用来确保${his2}的身体能够安全适应${his2}怀孕期间的快速发育。`);
					healthDamage(slave, 10);
					if (slave.devotion > 50) {
						slave.devotion += 2;
						slave.trust += 1;
					} else if (slave.devotion >= -20) {
						slave.trust -= 5;
					} else {
						slave.devotion -= 5;
						slave.trust -= 10;
					}
					if (slave.preg >= slave.pregData.normalBirth && slave.pregControl === GestationDrug.FAST) {
						slave.pregControl = "none";
						r.push(`${His2} 孩子准备从……出来 ${his2} womb; <span class="yellow">${his2} 快速催孕疗程已结束。</span>`);
					}
					r.push(`</div>`);
				} else if (slave.preg > 2 && slave.pregKnown === 0) {
					r.push(`在${his}的检查中，${he}发现${slave.slaveName} <span class="lime">怀孕了。</span>`);
					discoverPregnancy(slave, true);
				}
			}

			const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(S.Nurse);
			healthBonus *= pMod;
			idleBonus *= pMod;
			if (pMod < 1) {
				r.push(`${his}一天中的一部分时间被${his}兼职工作占用，导致${him}效率降低。`);
			}

			if (slaves.length < V.clinic && !slaveResting(S.Nurse)) {
				const idlePay = Math.ceil(jsRandom(1, 10) + ((V.clinic - slaves.length) * (jsRandom(150, 170) + (idleBonus * 10))));
				cashX(idlePay, "clinic", S.Nurse);
				r.push(`<div class="indent">由于${he}没有足够的病人来占满${his}的全部时间，${V.clinicName}按合同接收公民的奴隶，${he}也帮助他们，赚取<span class="cash inc">${cashFormat(idlePay)}。</span></div>`);
			}
		}

		return r.join(" ");
	}

	const nurseEffects = App.UI.DOM.appendNewElement("p", beforeFrag, '', "indent");
	$(nurseEffects).append(nurseText());

	if (slaves.length > 0) {
		const intro = App.UI.DOM.appendNewElement("p", beforeFrag, '', "indent");
		if (slaves.length > 1) {
			$(intro).append(`<strong>有${slaves.length}名奴隶正在诊所接受治疗。</strong>`);
		} else {
			$(intro).append(`<strong>有一名奴隶正在诊所接受治疗。</strong>`);
		}
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (S.Nurse) {
		const slave = App.SlaveAssignment.reportSlave(S.Nurse);
		tired(slave);
		/* apply following SA passages to facility leader */
		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const nurseEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", nurseEntry);
			nurseEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `正在担任临床护士。`));
			nurseEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
			slaveReports.push({
				id: slave.ID,
				report: nurseEntry
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	let restedSlaves = 0;
	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		if (slave.devotion < 45) {
			slave.devotion += 4;
		}
		slave.devotion += devBonus;

		if (slave.health.condition < -80) {
			improveCondition(slave, 20 + (V.curativeUpgrade * 10) + healthBonus);
		} else if (slave.health.condition < -40) {
			improveCondition(slave, 10 + (V.curativeUpgrade * 10) + healthBonus);
		} else if (slave.health.condition < 0) {
			improveCondition(slave, 7 + (V.curativeUpgrade * 10) + healthBonus);
		} else if (slave.health.condition < 90) {
			improveCondition(slave, 3 + (V.curativeUpgrade * 10) + healthBonus);
		}

		/* the clinic is a well-equipped medical facility and can allow the Nurse or player to
		* directly cure serious wounds caused by injury and surgery with minimal side effects */
		if (slave.health.shortDamage >= 10) {
			if (S.Nurse) {
				healthCure(slave, 5 + healthBonus);
			} else {
				healthCure(slave, V.PC.skill.medicine / 15); /* maximum of 6...even a bad full-time nurse will be better than a player doctor */
			}
		}

		switch (V.clinicDecoration) {
			case "Eugenics":
			case "Gender Fundamentalist":
			case "Gender Radicalist":
			case "Hedonistic":
			case "Intellectual Dependency":
			case "Maturity Preferentialist":
			case "Paternalist":
			case "Petite Admiration":
			case "Repopulationist":
			case "Slimness Enthusiast":
			case "Statuesque Glorification":
			case "Youth Preferentialist":
			case "Neo-Imperialist":
				slave.rules.living = "luxurious";
				break;
			case "Arabian Revivalist":
			case "Aztec Revivalist":
			case "Chattel Religionist":
			case "Chinese Revivalist":
			case "Edo Revivalist":
			case "Egyptian Revivalist":
			case "Roman Revivalist":
			case "Antebellum Revivalist":
				slave.rules.living = "normal";
				break;
			default:
				slave.rules.living = "spare";
		}

		if (S.Nurse) {
			if (V.clinicSpeedGestation === 1 && slave.pregKnown === 1) {
				slave.pregControl = GestationDrug.FAST;
			}
			if (slave.chem > 10 && V.clinicUpgradeFilters >= 1) {
				if (slave.health.health > -50 && (V.clinicUpgradePurge > 0)) {
					slave.chem -= 100 * V.clinicUpgradePurge;
					healthDamage(slave, 15);
				}
				slave.chem = Math.max(slave.chem - 5, 0);
			}
			if (slave.lactation > 0) {
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
		}

		/* Evaluate why the slave even needs to be here, and eject her if she doesn't */
		const {He, he, his} = getPronouns(slave);
		const remainReasons = [];
		if (slave.health.illness > 0) {
			remainReasons.push(`since ${he} is still sick`);
		}
		if (slave.health.shortDamage >= 20) {
			remainReasons.push(`to recover from ${his} injuries`);
		}
		if (slave.health.condition < -20) {
			remainReasons.push(`since ${his} health is still poor`);
		} else if (slave.health.condition <= 40) {
			remainReasons.push(`since ${his} health could be better`);
		}
		if (S.Nurse) {
			if (slave.chem > 15 && V.clinicUpgradeFilters === 1) {
				remainReasons.push(`to have unhealthy chemicals flushed from ${his} system`);
			}
			if (slave.pregKnown === 1 && (V.clinicSpeedGestation > 0 || slave.pregControl === GestationDrug.FAST)) {
				remainReasons.push(`to hurry ${his} pregnancy along safely`);
			}
			if (V.clinicObservePregnancy !== 0) {
				const highRisk = (slave.pregAdaptation * 1000 < slave.bellyPreg && slave.geneMods.progenitor !== 1) || (slave.geneMods.rapidCellGrowth !== 1 && slave.bellyPreg >= 100000 && slave.belly > (slave.pregAdaptation * 3200) && (slave.bellyPreg >= 500000 || slave.wombImplant !== "restraint"));
				const closeToGivingBirth = slave.preg > slave.pregData.normalBirth / 1.33;
				if (highRisk || (V.clinicObservePregnancy === 1 && closeToGivingBirth)) {
					remainReasons.push(`to wait for childbirth`);
				}
			}
			if (V.clinicInflateBelly > 0 && slave.bellyImplant >= 0 && (slave.bellyImplant <= (V.arcologies[0].FSTransformationFetishistResearch ? 800000 : 130000))) {
				remainReasons.push(`as ${his} implants can still receive more filling`);
			}
		}

		if (remainReasons.length === 0) {
			const reassignment = App.UI.DOM.appendNewElement("p", beforeFrag, '');
			let r = [];
			r.push(`<span class="slave-name">${slave.slaveName}</span> has been cured${(S.Nurse && V.clinicUpgradeFilters > 0) ? ' and purified' : ''},`);
			r.push(`<span class="noteworthy">`);
			if (V.assignmentRecords[slave.ID]) {
				const oldJob = V.assignmentRecords[slave.ID];
				assignJobSafely(slave, oldJob);
				if (slave.choosesOwnAssignment === 1) {
					r.push(`and ${he} 正在休息，之后再选择另一项任务。`);
				} else if (slave.assignment === Job.REST) {
					if (oldJob !== Job.REST) {
						r.push(`and since ${he} was unable to return to ${his} old task to ${oldJob}, ${his} 该任务已默认设为休息。`);
					} else {
						r.push(`so ${he} has returned to rest.`);
					}
				} else {
					r.push(`so ${he} goes back to ${slave.assignment}.`);
				}
			} else {
				r.push(`so ${his} 该任务已默认设为休息。`);
				removeJob(slave, Job.CLINIC);
			}
			r.push(`</span>`);
			restedSlaves++;
			$(reassignment).append(r.join(" "));
			continue;
		}

		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `is receiving treatment in ${V.clinicName}.`));

			let r = [];
			r.push(He, App.SlaveAssignment.rest(slave));
			if (remainReasons.length > 0) {
				r.push(`${He} stays in the clinic ${toSentence(remainReasons)}.`);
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
		const rested = App.UI.DOM.appendNewElement("p", afterFrag, '', ["indent"]);
		rested.append((restedSlaves === 1) ? `One slave has` : `${restedSlaves} slaves have`, " been returned to ");
		App.UI.DOM.appendNewElement("span", rested, `health${(S.Nurse && V.clinicUpgradeFilters > 0) ? ' and purity' : ''}`, "green");
		rested.append(` 并将在本周末之前出院。`);

		if (V.clinicDecoration !== "standard") {
			App.Events.addNode(afterFrag, [`${capFirstChar(V.clinicName)}'s ${V.clinicDecoration} atmosphere <span class="hotpink">在他们接受治疗期间对他们产生了影响。</span>`], "p", ["indent"]);
		}
	}

	App.EndWeek.saVars.flSex = new Set();

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
