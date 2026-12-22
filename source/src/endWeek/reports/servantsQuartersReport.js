/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.servantsQuartersReport = function() {
	let facility = App.Entity.facilities.servantsQuarters;
	const beforeFrag = new DocumentFragment();
	App.EndWeek.saVars.flSex = App.EndWeek.getFLSex(App.Entity.facilities.servantsQuarters);
	App.EndWeek.saVars.flImpreg = {};

	const slaves = App.Utils.sortedEmployees(facility);
	const devBonus = (facility.decoration !== "standard") ? 1 : 0;
	let stewardessBonus = 0;

	/** @returns {DocumentFragment} */
	function stewardessText() {
		const frag = new DocumentFragment();

		let r = [];
		let FLsFetish = 0;
		let stewardessImpregnated = 0;
		let stewardessTookVirginity = 0;

		if (S.Stewardess) {
			S.Stewardess.devotion += devBonus;
			if (S.Stewardess.health.condition < -80) {
				improveCondition(S.Stewardess, 20);
			} else if (S.Stewardess.health.condition < -40) {
				improveCondition(S.Stewardess, 15);
			} else if (S.Stewardess.health.condition < 0) {
				improveCondition(S.Stewardess, 10);
			} else if (S.Stewardess.health.condition < 90) {
				improveCondition(S.Stewardess, 7);
			}
			if (S.Stewardess.devotion <= 60) {
				S.Stewardess.devotion++;
			}
			if (S.Stewardess.trust < 60) {
				S.Stewardess.trust++;
			}
			if (S.Stewardess.fetishStrength <= 95) {
				if (S.Stewardess.fetish !== Fetish.DOM) {
					if (fetishChangeChance(S.Stewardess) > jsRandom(0, 100)) {
						FLsFetish = 1;
						S.Stewardess.fetishKnown = 1;
						S.Stewardess.fetish = Fetish.DOM;
						S.Stewardess.fetishStrength = 10;
					}
				} else if (S.Stewardess.fetishKnown === 0) {
					FLsFetish = 1;
					S.Stewardess.fetishKnown = 1;
				} else {
					FLsFetish = 2;
					S.Stewardess.fetishStrength += 4;
				}
			}
			if (S.Stewardess.rules.living !== "luxurious") {
				S.Stewardess.rules.living = "luxurious";
			}
			if (S.Stewardess.rules.rest !== "restrictive") {
				S.Stewardess.rules.rest = "restrictive";
			}

			const {He, he, His, his, him, wife} = getPronouns(S.Stewardess);
			if (S.Stewardess.relationship === -3 && S.Stewardess.devotion > 50) {
				r.push(`${He}尽${his}所能，成为你完美可爱的家庭${wife}。`);
			}

			if (App.Entity.facilities.servantsQuarters.rule('stewardessImpregnates') === 1 && canPenetrate(S.Stewardess) && isVirile(S.Stewardess) && !slaveResting(S.Stewardess)) {
				let potentiallyFertile = false;
				let cumLeft = resetHGCum(S.Stewardess); // get max slaves she can impregnate
				for (const slave of slaves) {
					if (!fertKnown(slave)) {
						potentiallyFertile = true;
					}
					if (cumLeft > 0 && canImpreg(slave, S.Stewardess, !fertKnown(slave)) && slave.pregKnown === 0) {
						const pregnancyConfirmed = tryKnockMeUp(slave, 100, 2, S.Stewardess);
						let virginityLoss = false;
						if (slave.mpreg === 1) {
							seX(S.Stewardess, "penetrative", slave, "anal", jsRandom(8, 12));
							if (slave.anus === 0) {
								slave.anus = 1;
								stewardessTookVirginity++;
								virginityLoss = true;
							}
						} else {
							seX(S.Stewardess, "penetrative", slave, "vaginal", jsRandom(8, 12));
							if (slave.vagina === 0) {
								slave.vagina = 1;
								stewardessTookVirginity++;
								virginityLoss = true;
							}
						}
						slave.need -= slave.fetish === Fetish.PREGNANCY ? 40 : 20;
						stewardessImpregnated++;
						cumLeft--;
						App.EndWeek.saVars.flImpreg[slave.ID] = {success: pregnancyConfirmed, virginityLoss};
					}
				}
				if (stewardessImpregnated > 0) {
					r.push(`让${his}的受监护者保持怀孕是${his}的责任，所以`);
					if (stewardessImpregnated === 1) {
						r.push(`${he} cums in the only ${potentiallyFertile ? `potentially fertile` : `fertile`} slave's pussy all week.`);
					} else {
						r.push(`${he}确保${stewardessImpregnated} ${potentiallyFertile ? `potentially fertile` : `fertile`} 仆人们总是满身${his}精液。`);
					}
					if (S.Stewardess.career === "a breeding bull") {
						r.push(`${He}被调教成用来填补空虚子宫的，因此${he}对${his}的工作怀有<span class="devotion inc">深切的快感</span>。`);
						S.Stewardess.devotion++;
					}
					if (stewardessTookVirginity > 0) {
						r.push(`${He} 需要磨合`);
						if (stewardessImpregnated === 1) {
							r.push(`他们的洞口`);
						} else {
							r.push(`几个洞口`);
						}
						r.push(`来确定 ${his} 的种子已经扎根；一种 ${he} <span class="devotion inc">颇为享受的</span>乐事。`);
						S.Stewardess.devotion += stewardessTookVirginity;
					}
					S.Stewardess.need -= stewardessImpregnated * (S.Stewardess.fetish === Fetish.PREGNANCY ? 40 : 20);
				}
			}
			if (FLsFetish === 1) {
				r.push(`${He}被允许、甚至被期望使用${his}的费用来满足${his}自己的欲望，有时他们甚至会主动挑起与${him}的顺从性行为，只为讨好对方。${He}逐渐适应了<span class="lightcoral">性支配者的角色。</span>`);
			} else if (FLsFetish === 2) {
				r.push(`有一大群仆人争相应答${his}的日常命令，<span class="lightsalmon">让${him}更加强势。</span>`);
			}
			if (S.Stewardess.health.condition < 10) {
				r.push(`尽管${he}试图监督仆人，${his}不佳的健康状况妨碍了${him}。`);
			} else if (S.Stewardess.health.condition < 80) {
				stewardessBonus += 50;
				r.push(`${His}的良好健康状况让${him}能够长时间工作，并<span class="yellowgreen">狠狠驱使</span>仆人们。`);
			} else {
				stewardessBonus += 75;
				r.push(`${His}完美的健康让${him}能工作极长的时间，并<span class="yellowgreen">驱使</span>仆人们非常卖力。`);
			}
			if (App.Data.Careers.Leader.stewardess.includes(S.Stewardess.career)) {
				stewardessBonus += 25;
				r.push(`${He}在${he}成为奴隶之前的${his}生活中，积累了处理日常账目和组织琐事的适用经验。`);
			} else if (S.Stewardess.skill.stewardess >= Constant.MASTERED_XP) {
				stewardessBonus += 25;
				r.push(`${He}为您工作，积累了处理日常账目和组织琐事的适用经验。`);
			} else if (S.Stewardess.skill.stewardess > 120) {
				stewardessBonus += 15;
				r.push(`${He} 已掌握让仆从高效工作所需的技能。`);
			} else if (S.Stewardess.skill.stewardess > 60) {
				stewardessBonus += 10;
				r.push(`${He}明白该如何让你的仆从们守规矩。`);
			} else if (S.Stewardess.skill.stewardess > 20) {
				stewardessBonus += 5;
				r.push(`${He} 懂得维持顶层公寓运转所需的基本知识。`);
			}
			if (S.Stewardess.skill.stewardess < Constant.MASTERED_XP) {
				const skillIncrease = jsRandom(1, 3 + Math.floor(S.Stewardess.devotion / 15) +
					Math.floor((S.Stewardess.intelligence + S.Stewardess.intelligenceImplant) / 15));
				r.push(slaveSkillIncrease('stewardess', S.Stewardess, skillIncrease));
			}
			if (S.Stewardess.actualAge > 35) {
				stewardessBonus += 25;
				r.push(`${His} 的年龄与经验让 ${him} 的效果得到额外提升。`);
			} else if (V.AgePenalty === 0) {
				stewardessBonus += 25;
			}
			if (S.Stewardess.intelligence + S.Stewardess.intelligenceImplant > 15) {
				stewardessBonus += S.Stewardess.intelligence + S.Stewardess.intelligenceImplant;
				r.push(`${He}很聪明，${he}几乎不会漏掉什么。`);
			}
			stewardessBonus *= restEffects(S.Stewardess);
			const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(S.Stewardess);
			stewardessBonus *= pMod;
			if (pMod < 1) {
				r.push(`${his}一天中的一部分时间被${his}兼职工作占用，导致${him}效率降低。`);
			}

			const bonusToggle = S.Stewardess.energy > 95 || (S.Stewardess.fetishKnown === 1 && S.Stewardess.fetish === Fetish.DOM);
			for (const slave of slaves) {
				const {he2, him2, his2} = getPronouns(slave).appendSuffix('2');
				if (S.Stewardess.rivalryTarget === slave.ID) {
					r.push(`${He} 对 ${his} ${rivalryTerm(S.Stewardess)}（${slave.slaveName}）施加重压，迫使 ${him2} 加倍努力工作，否则就要遭受惩罚。`);
					slave.devotion--;
					slave.trust--;
					if (jsRandom(1, 100) > 65) {
						S.Stewardess.rivalry++;
						slave.rivalry++;
					}
				} else if (S.Stewardess.relationshipTarget === slave.ID) {
					r.push(`${He} 宠爱着 ${his} ${relationshipTerm(S.Stewardess)}（${slave.slaveName}），确保 ${he2} 懂得如何做好工作，并让 ${him2} 备足 ${he2} 所需的一切。`);
					slave.devotion++;
				} else if (areRelated(S.Stewardess, slave)) {
					r.push(`${He} 特别关注 ${his} ${relativeTerm(S.Stewardess, slave)}（${slave.slaveName}），确保 ${he2} 不会因为亲属关系而偷懒。`);
					slave.trust++;
				}
				switch (slave.prestigeDesc) {
					case "$He is a famed Free Cities whore, and commands top prices.":
						r.push(`${He} 竭尽 ${his} 所能去激励那位名妓 ${slave.slaveName}，尽管 ${he} 不明白 ${he2} 为何在这里。`);
						break;
					case "$He is a famed Free Cities slut, and can please anyone.":
						r.push(`${He}无视${his}的职责，只为讨好著名艺人${slave.slaveName}。`);
						break;
					case "$He is remembered for winning best in show as a cockmilker.":
						if (slave.dick !== 0 && slave.balls !== 0 && slave.prostate > 1) {
							r.push(`${slave.slaveName}在${he2}走过的任何地方都留下了一条精液的痕迹，并经常停下来自慰，这让${S.Stewardess.slaveName}非常恼火。`);
							if (jsRandom(1, 100) > 90 && S.Stewardess.rivalry === 0 && slave.rivalry === 0) {
								S.Stewardess.rivalryTarget = slave.ID;
								S.Stewardess.rivalry++;
								slave.rivalryTarget = S.Stewardess.ID;
								slave.rivalry++;
							}
						}
						break;
					case "$He is remembered for winning best in show as a dairy cow.":
						if (slave.lactation > 0 && (slave.boobs-slave.boobsImplant) > 6000) {
							r.push(`${slave.slaveName}巨大的乳房经常妨碍${his2}的工作，而且${he2}的乳汁到处泄漏，极大地烦扰了${S.Stewardess.slaveName}。`);
							if (jsRandom(1, 100) > 90 && S.Stewardess.rivalry === 0 && slave.rivalry === 0) {
								S.Stewardess.rivalryTarget = slave.ID;
								S.Stewardess.rivalry++;
								slave.rivalryTarget = S.Stewardess.ID;
								slave.rivalry++;
							}
						}
						break;
					case "$He is remembered for winning best in show as a breeder.":
						if (slave.bellyPreg >= 10000) {
							r.push(`${slave.slaveName}的大孕肚经常妨碍${his2}工作。不过，${S.Stewardess.slaveName}愿意对此睁一只眼闭一只眼，并允许${him2}做轻松的活儿，因为${his2}的子宫实在太有价值了。`);
						}
						break;
				}
				if (bonusToggle && slave.devotion < 45) {
					slave.devotion += 5;
				}
			}
			if (slaves.length > 0) {
				if (S.Stewardess.fetishKnown === 1 && S.Stewardess.fetish === Fetish.DOM) {
					r.push(`${He}在畏缩的仆人们之间走动，如同女王走在农民之间，完美地扮演着支配者的角色，并提高${his}所负责者的<span class="hotpink">服从度。</span>`);
				} else if (S.Stewardess.energy > 95) {
					r.push(`${He} 在瑟瑟发抖的仆人中走动，寻找借口从那些偷懒的人身上榨取性作为 <span class="hotpink"> 的惩罚。</span>`);
				}
				cashX(stewardessBonus * slaves.length, "servantsQuarters", S.Stewardess);
			}
			if (FutureSocieties.isActive('FSRestart') && stewardessImpregnated > 0 && V.eugenicsFullControl !== 1) {
				r.push(`<br>社会精英们知道你命令${S.Stewardess.slaveName}让你的女仆怀孕。<span class="red">他们对你不关心优生学感到不满。</span>`);
				V.failedElite += 10;
			}
			App.Events.addNode(frag, r);
		}
		return frag;
	}

	const stewardessEffects = App.UI.DOM.appendNewElement("p", beforeFrag, '', "indent");
	$(stewardessEffects).append(stewardessText());

	if (slaves.length > 0) {
		let r = [];
		if (slaves.length > 1) {
			r.push(`<strong>有${num(slaves.length)}名奴隶从仆从区被派出去工作。</strong>他们工作是为了`);
		} else {
			const {He} = getPronouns(slaves[0]);
			r.push(`<strong>有一名 ${num(1)} 奴隶在仆人区工作。</strong> ${He} 致力于`);
		}

		r.push(`<span class="yellowgreen">减少</span>你的家庭开支；人手充足的宅邸会略微<span class="green">提高</span>你的声望。`);
		App.Events.addNode(beforeFrag, r, "div", "indent");
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (S.Stewardess) {
		const slave = App.SlaveAssignment.reportSlave(S.Stewardess);
		tired(slave);
		/* apply following SA passages to facility leader */
		if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const stewardessEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", stewardessEntry);
			stewardessEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `担任你的女管家。`));
			App.Events.addNode(stewardessEntry, [stewardessText()], "div", ["indent"]);
			stewardessEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
			slaveReports.push({
				id: slave.ID,
				report: stewardessEntry,
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	let SQMilk = 0;
	let SQMilkSale = 0;

	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		slave.devotion += devBonus;
		if (slave.devotion <= 20 && slave.trust >= -20) {
			slave.devotion -= 5;
			slave.trust -= 5;
		} else if (slave.devotion <= 10) {
			slave.devotion += 2;
		} else if (slave.devotion >= 80) {
			slave.devotion -= 2;
		}
		if (slave.devotion < -20) {
			slave.trust += 3;
		} else if (slave.trust < -50) {
			slave.trust += 2;
		} else if (slave.trust < -30) {
			slave.trust += 1;
		}
		if (slave.health.condition < -80) {
			improveCondition(slave, 20);
		} else if (slave.health.condition < -40) {
			improveCondition(slave, 10);
		} else if (slave.health.condition < 0) {
			improveCondition(slave, 7);
		} else if (slave.health.condition < 90) {
			improveCondition(slave, 3);
		}
		switch (facility.decoration) {
			case "Arabian Revivalist":
			case "Aztec Revivalist":
			case "Chattel Religionist":
			case "Chinese Revivalist":
			case "Degradationist":
			case "Edo Revivalist":
			case "Egyptian Revivalist":
			case "Roman Revivalist":
			case "Subjugationist":
			case "Supremacist":
				slave.rules.living = "spare";
				break;
			case "Slave Professionalism":
				if (slave.intelligence+slave.intelligenceImplant > 15) {
					slave.rules.living = "normal";
				} else {
					slave.rules.living = "spare";
				}
				break;
			case "Petite Admiration":
			case "Statuesque Glorification":
				if (heightPass(slave)) {
					slave.rules.living = "normal";
				} else {
					slave.rules.living = "spare";
				}
				break;
			default:
				slave.rules.living = "normal";
		}

		if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const {He} = getPronouns(slave);
			const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `在${facility.name}工作。`));
			App.Events.addNode(slaveEntry, [He, App.SlaveAssignment.servant(slave, stewardessBonus)], "div", ["indent"]);
			if (V.servantMilkers === 1 && slave.lactation > 0) {
				const milkResults = App.SlaveAssignment.getMilked(slave, 0.5);
				App.Events.addNode(slaveEntry, [He, milkResults.text], "div", ["indent"]);
				SQMilk += milkResults.milk;
				SQMilkSale += milkResults.milkSale;
			}
			slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);

			slaveReports.push({
				id: slave.ID,
				report: slaveEntry,
			});
		} else {
			// discard return values silently
			App.SlaveAssignment.servant(slave, stewardessBonus);
			if (V.servantMilkers === 1 && slave.lactation > 0) {
				const milkResults = App.SlaveAssignment.getMilked(slave, 0.5);
				SQMilk += milkResults.milk;
				SQMilkSale += milkResults.milkSale;
			}
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (SQMilk > 0) {
		App.Events.addNode(afterFrag, [`由于你的哺乳仆人大多数时间都在顶层公寓工作，她们使用那里的挤奶器，每周产出 ${SQMilk} 升牛奶，这些牛奶以 <span class="yellowgreen">${cashFormat(SQMilkSale)} 的价格出售。</span>`], "p", ["indent"]);
	}

	if (facility.decoration !== "standard") {
		App.Events.addNode(afterFrag, [`${capFirstChar(facility.name)}的${facility.decoration}氛围<span class="hotpink">对你的仆从产生了轻微影响。</span>`], "p", ["indent"]);
	}

	repX(slaves.length * 20, "servantsQuarters");
	App.EndWeek.saVars.flSex = new Set();
	App.EndWeek.saVars.flImpreg = {};

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
