/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.cellblockReport = function() {
	const beforeFrag = new DocumentFragment();
	let r = [];
	let cellblock = App.Entity.facilities.cellblock;

	const slaves = App.Utils.sortedEmployees(cellblock);
	let brokenSlaves = 0;
	let idleBonus = 0;
	let softenedQuirks = 0;
	let trustMalus = 0;
	let FLsFetish = 0;
	let devBonus = (cellblock.decoration !== "standard") ? 1 : 0;
	let confinedResults;

	App.EndWeek.saVars.flSex = App.EndWeek.getFLSex(cellblock);

	if (S.Wardeness) {
		const {
			He, His,
			he, his, him, wife
		} = getPronouns(S.Wardeness);
		r = [];

		if (S.Wardeness.health.condition < -80) {
			improveCondition(S.Wardeness, 20);
		} else if (S.Wardeness.health.condition < -40) {
			improveCondition(S.Wardeness, 15);
		} else if (S.Wardeness.health.condition < 0) {
			improveCondition(S.Wardeness, 10);
		} else if (S.Wardeness.health.condition < 90) {
			improveCondition(S.Wardeness, 7);
		}
		if (S.Wardeness.devotion <= 60) {
			S.Wardeness.devotion += 2;
		}
		S.Wardeness.devotion += devBonus;
		if (S.Wardeness.trust < 60) {
			S.Wardeness.trust += 3;
		}
		if (S.Wardeness.rules.living !== "luxurious") {
			S.Wardeness.rules.living = "luxurious";
		}
		if (S.Wardeness.rules.rest !== "restrictive") {
			S.Wardeness.rules.rest = "restrictive";
		}
		if (S.Wardeness.fetishStrength <= 95) {
			if (S.Wardeness.fetish !== Fetish.SADIST) {
				if (fetishChangeChance(S.Wardeness) > random(0, 100)) {
					FLsFetish = 1;
					S.Wardeness.fetishKnown = 1;
					S.Wardeness.fetish = Fetish.SADIST;
					S.Wardeness.fetishStrength = 10;
				}
			} else if (S.Wardeness.fetishKnown === 0) {
				FLsFetish = 1;
				S.Wardeness.fetishKnown = 1;
			} else {
				FLsFetish = 2;
				S.Wardeness.fetishStrength += 4;
			}
		}
		if (S.Wardeness.energy > 95 || S.Wardeness.fetish === Fetish.SADIST) {
			devBonus++;
			trustMalus++;
			idleBonus++;
		}
		const popup = App.UI.DOM.slaveDescriptionDialog(S.Wardeness, SlaveFullName(S.Wardeness));
		popup.classList.add("slave-name", "bold");
		r.push(popup, `担任女看守。`);

		if (S.Wardeness.relationship === -3 && S.Wardeness.devotion > 50) {
			devBonus++;
			trustMalus++;
			idleBonus++;
			r.push(`作为你的${wife}，${he}会尽${his}最大努力使不听话的奴隶屈服于你的意志。`);
		}
		if (FLsFetish === 1) {
			r.push(`有一天，${he}要求服从。第二天，${he}在未得到服从时殴打奴隶。又过一天，${he}殴打囚犯时显得兴奋而非尴尬。很快，${he}开始找借口惩罚。${He}的<span class="pink">变得更像个施虐狂。</span>`);
		} else if (FLsFetish === 2) {
			r.push(`允许甚至鼓励在惩罚囚犯时让他们脱下衣服 <span class="lightsalmon">加深了 ${his} 悲剧性。</span>`);
		}
		if (App.Data.Careers.Leader.wardeness.includes(S.Wardeness.career)) {
			devBonus++;
			trustMalus++;
			idleBonus++;
			r.push(`${He}在${he}成为奴隶之前的${his}生活中，有发现安全隐患和压制潜在闹事者的经验，使${him}更有效率。`);
		} else if (S.Wardeness.skill.wardeness >= Constant.MASTERED_XP) {
			devBonus++;
			trustMalus++;
			idleBonus++;
			r.push(`${He}为你工作期间积累了发现安全问题、压制潜在闹事者的经验，这让${him}更有效率。`);
		} else {
			const skillIncrease = random(1, 3 + Math.floor(S.Wardeness.devotion / 15) + Math.floor((S.Wardeness.intelligence + S.Wardeness.intelligenceImplant) / 15) );
			r.push(slaveSkillIncrease('wardeness', S.Wardeness, skillIncrease));
		}
		if (S.Wardeness.fetish === Fetish.SADIST) {
			r.push(`${He} 利用囚犯来满足${his}的施虐欲，恐吓他们并迅速瓦解他们的抵抗。`);
		} else if (S.Wardeness.energy > 95) {
			r.push(`${He}淫乱至极，${he}不断骚扰囚犯，把他们摧残成奴仆般的生活。`);
		}
		if (S.Wardeness.sexualFlaw === SexualFlaw.MALICIOUS || S.Wardeness.sexualFlaw === SexualFlaw.ABUSIVE) {
			devBonus++;
			trustMalus += 2;
			idleBonus += 2;
			r.push(`对囚犯的性虐待对${him}而言已成为目的，而非手段。${He}激励${his}囚犯想方设法取得资格以摆脱${him}，即便${he}为此正慢慢消磨他们对性的兴趣。`);
		} else if (S.Wardeness.sexualQuirk === SexualQuirk.CARING) {
			devBonus--;
			trustMalus--;
			idleBonus--;
			r.push(`${His}的善良有时会透过${his}强硬的外表显露出来，让囚犯比应有的更轻易地蒙混过关。`);
		}
		if ((S.Wardeness.dick > 2 || S.Wardeness.clit > 3) && canPenetrateAny(S.Wardeness)) {
			devBonus++;
			trustMalus++;
			idleBonus++;
			if (S.Wardeness.dick > 2) {
				r.push(`${His} 对囚犯的虐待方式更加多样且有效，因为 ${he} 有阴茎可以用来性侵他们。`);
			} else if (S.Wardeness.clit > 3) {
				r.push(`${His}对囚犯的虐待更加多样化且有效，因为 ${he}有一个假阴茎状的阴蒂可以用来fuck他们。`);
			}
			slaveSkillIncrease('penetrative', S.Wardeness, 2);
		}
		if (S.Wardeness.muscles > 35) {
			devBonus++;
			trustMalus++;
			idleBonus++;
			r.push(`${He}足够强壮，能用${his}自己的双手制服任何想动手动脚的人。`);
		}
		if (S.Wardeness.devotion > 95) {
			devBonus++;
			trustMalus++;
			idleBonus++;
			r.push(`${His} 对你的忠诚是如此绝对，以至于 ${he} 将为了你的服务而折断那些女人视为一种高尚的使命。`);
		}
		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(S.Wardeness);
		devBonus *= pMod;
		trustMalus *= pMod;
		idleBonus *= pMod;
		if (pMod < 1) {
			r.push(`${his}一天中的一部分时间被${his}兼职工作占用，导致${him}效率降低。`);
		}
		App.Events.addNode(beforeFrag, r, "div", "indent");

		for (const slave of slaves) {
			r = [];
			if (S.Wardeness.rivalryTarget === slave.ID) {
				r.push(`${He}非常享受摧毁${his} ${rivalryTerm(S.Wardeness)}，${slave.slaveName}的意志。`);
				slave.devotion++;
				slave.trust -= 3;
				if (random(1, 100) > 30) {
					S.Wardeness.rivalry++;
					slave.rivalry++;
				}
			} else if (S.Wardeness.relationshipTarget === slave.ID) {
				r.push(`${He}讨厌不得不驯服${his} ${relationshipTerm(S.Wardeness)}，${slave.slaveName}，但${his}对你的忠诚最终占了上风。`);
				slave.devotion++;
				slave.trust -= 3;
				if (random(1, 100) >= 50) {
					r.push(`${His} 和${slave.slaveName}的关系已被这些事件彻底摧毁。`);
					S.Wardeness.relationship = 0;
					S.Wardeness.relationshipTarget = 0;
					slave.relationship = 0;
					slave.relationshipTarget = 0;
				}
			} else if (areRelated(S.Wardeness, slave)) {
				const {he2, his2} = getPronouns(slave).appendSuffix("2");
				r.push(`${He}对${his} ${relativeTerm(S.Wardeness, slave)} ${slave.slaveName}毫不留情，确保${he2}明白${his2}的本分。`);
				slave.devotion++;
				slave.trust--;
			}
			App.Events.addNode(beforeFrag, r, "div", "indent");
		}
		if (slaves.length < cellblock.capacity && !slaveResting(S.Wardeness)) {
			const seed = random(1, 10) + ((cellblock.capacity - slaves.length) * (random(150, 170) + (idleBonus * 10)));
			cashX(seed, "cellblock", S.Wardeness);
			App.Events.addNode(beforeFrag, [`由于${he}没有足够的囚犯让${him}忙起来，${he}便转而调教公民的奴隶，赚取了<span class="yellowgreen"> ${cashFormat(seed)}。</span>`], "div", "indent");
		}
	}

	if (slaves.length > 0) {
		const intro = App.UI.DOM.appendNewElement("p", beforeFrag, '', "indent");
		if (slaves.length > 1) {
			$(intro).append(`<strong>有${slaves.length}名奴隶正被关押在${cellblock.name}，直到他们愿意服从。</strong>`);
		} else {
			$(intro).append(`<strong>有一名奴隶正被关押在${cellblock.name}，直到愿意服从为止。</strong>`);
		}
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (S.Wardeness) {
		const slave = App.SlaveAssignment.reportSlave(S.Wardeness);
		tired(slave);
		/* apply following SA passages to facility leader */
		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const wardenessEntry = App.UI.DOM.appendNewElement("div", beforeFrag, '', "slave-report");
			const artSpan = App.UI.DOM.appendNewElement("span", wardenessEntry);
			wardenessEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `在${cellblock.name}担任女看守长。`));
			wardenessEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
			slaveReports.push({
				id: slave.ID,
				report: wardenessEntry
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		const {He} = getPronouns(slave);
		if (slave.devotion <= 20) {
			if (slave.trust >= -20) {
				if (
					(slave.hears === -1 && slave.earwear !== "hearing aids") ||
					(slave.hears === 0 && slave.earwear === "muffling ear plugs") ||
					(slave.hears === -2)
				) {
					slave.devotion -= 2;
					slave.trust -= 2;
				} else {
					slave.devotion -= 4;
					slave.trust -= 4;
				}
			} else {
				slave.devotion++;
			}
		}
		switch (cellblock.decoration) {
			case "Paternalist":
				slave.rules.living = "normal";
				if (slave.inflation > 0) {
					deflate(slave);
				}
				break;
			case "Pastoralist":
				slave.rules.living = "spare";
				if (slave.inflation === 0) {
					if (slave.pregKnown === 0 && slave.bellyImplant < 1500) {
						slave.inflation = 2;
						slave.inflationType = InflationLiquid.MILK;
						slave.inflationMethod = 1;
					} else {
						slave.inflation = 1;
						slave.inflationType = InflationLiquid.MILK;
						slave.inflationMethod = 1;
					}
					SetBellySize(slave);
				}
				break;
			case "Hedonistic":
				slave.rules.living = "spare";
				if (slave.weight < 200) {
					if (slave.weightDirection === 1) {
						slave.weight += 5;
					} else if (slave.weightDirection === -1) {
						slave.weight += 1;
					} else {
						slave.weight += 3;
					}
				}
				if (slave.muscles > -100) {
					slave.muscles -= 2;
				}
				if (slave.inflation === 0) {
					if (slave.pregKnown === 0 && slave.bellyImplant < 1500) {
						slave.inflation = 3;
						slave.inflationType = InflationLiquid.FOOD;
						slave.inflationMethod = 1;
					} else {
						slave.inflation = 1;
						slave.inflationType = InflationLiquid.FOOD;
						slave.inflationMethod = 1;
					}
					SetBellySize(slave);
				}
				break;
			default:
				slave.rules.living = "spare";
				if (slave.inflation > 0) {
					deflate(slave);
				}
		}
		if (V.cellblockUpgrade === 1) {
			if (slave.behavioralFlaw !== BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE) {
				SoftenBehavioralFlaw(slave);
				slave.devotion -= 10;
				softenedQuirks++;
			} else if (slave.sexualFlaw !== SexualFlaw.NONE && slave.sexualQuirk === SexualQuirk.NONE) {
				SoftenSexualFlaw(slave);
				slave.devotion -= 10;
				softenedQuirks++;
			}
		}
		slave.devotion += devBonus;
		slave.trust -= trustMalus;
		if (S.Wardeness && S.Wardeness.sexualFlaw === SexualFlaw.MALICIOUS && slave.energy >= 2) {
			slave.energy -= 2;
		}
		if (slave.health.condition < -80) {
			improveCondition(slave, 20);
		} else if (slave.health.condition < -40) {
			improveCondition(slave, 15);
		} else if (slave.health.condition < 0) {
			improveCondition(slave, 10);
		} else if (slave.health.condition < 40) {
			improveCondition(slave, 7);
		} else if (slave.health.condition < 100) {
			improveCondition(slave, 3);
		}

		if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `被关在 ${cellblock.name}。`));

			confinedResults = App.SlaveAssignment.stayConfined(slave);
			App.Events.addNode(slaveEntry, [He, confinedResults.text], "div", "indent");
			if (confinedResults.broken) {
				brokenSlaves++;
				continue; // slave has been reassigned; remaining report will run at her new assignment
			}
			slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);

			slaveReports.push({
				id: slave.ID,
				report: slaveEntry,
			});
		} else {
			// discard return values silently
			confinedResults = App.SlaveAssignment.stayConfined(slave);
			if (confinedResults.broken) {
				brokenSlaves++;
				continue; // slave has been reassigned; remaining report will run at her new assignment
			}
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (softenedQuirks || brokenSlaves) {
		r = [];
		if (softenedQuirks > 0) {
			r.push(`${cellblock.nameCaps}的先进顺从系统成功软化了`);
			if (softenedQuirks === 1) {
				r.push(`将一名奴隶的心理缺陷转变为<span class="green">讨人喜欢的怪癖，</span>不过持续的矫正给他们带来了<span class="mediumorchid">相当大的痛苦。</span>`);
			} else {
				r.push(`${softenedQuirks}把奴隶的精神缺陷转化为<span class="green">讨喜的怪癖，</span>尽管不断的矫正给他们带来了<span class="mediumorchid">相当大的痛苦。</span>`);
			}
		}
		if (brokenSlaves > 0) {
			if (brokenSlaves === 1) {
				r.push(`一名奴隶现在愿意<span class="hotpink">服从命令</span>，并已被释放。`);
			} else {
				r.push(`${brokenSlaves}的奴隶现在愿意<span class="hotpink">听从吩咐</span>，已被释放。`);
			}
		}
		App.Events.addNode(afterFrag, r, "p", "indent");

		// add the description block for both softening and breaking
		if (softenedQuirks + brokenSlaves > 0) {
			if (cellblock.decoration !== "standard") {
				App.Events.addNode(afterFrag, [`${cellblock.nameCaps}的${cellblock.decoration}氛围<span class="hotpink">在他们</span>被囚禁期间对他们产生了影响。`], "p", ["indent"]);
			}
		}
	}

	App.EndWeek.saVars.flSex = new Set();

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
