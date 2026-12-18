/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.brothelReport = function() {
	const beforeFrag = document.createElement("p");

	const brothelStats = document.createElement("span");
	beforeFrag.append(brothelStats);

	const madam = S.Madam ? App.SlaveAssignment.reportSlave(S.Madam) : undefined;
	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.brothel);
	const SL = slaves.length;
	let profits = 0;

	// Statistics gathering
	V.facility = V.facility || {};
	V.facility.brothel = initFacilityStatistics(V.facility.brothel);
	const brothelNameCaps = capFirstChar(V.brothelName);

	function madamText() {
		let FLsFetish = 0;
		let r = [];
		if (V.MadamID !== 0) {
			if (S.Madam.health.condition < -80) {
				improveCondition(S.Madam, 20);
			} else if (S.Madam.health.condition < -40) {
				improveCondition(S.Madam, 15);
			} else if (S.Madam.health.condition < 0) {
				improveCondition(S.Madam, 10);
			} else if (S.Madam.health.condition < 90) {
				improveCondition(S.Madam, 7);
			}
			if (S.Madam.devotion <= 45) {
				S.Madam.devotion += 5;
			}
			if (S.Madam.trust < 45) {
				S.Madam.trust += 5;
			}
			if (S.Madam.rules.living !== "luxurious") {
				S.Madam.rules.living = "luxurious";
			}
			if (S.Madam.rules.rest !== "restrictive") {
				S.Madam.rules.rest = "restrictive";
			}
			if (S.Madam.fetishStrength <= 95) {
				if (S.Madam.fetish !== Fetish.DOM) {
					if (fetishChangeChance(S.Madam) > random(0, 100)) {
						FLsFetish = 1;
						S.Madam.fetishKnown = 1;
						S.Madam.fetish = Fetish.DOM;
						S.Madam.fetishStrength = 10;
					}
				} else if (S.Madam.fetishKnown === 0) {
					FLsFetish = 1;
					S.Madam.fetishKnown = 1;
				} else {
					FLsFetish = 2;
					S.Madam.fetishStrength += 4;
				}
			}
			/* Make sure we have registered living expenses as for any other slave */
			getSlaveStatisticData(S.Madam, V.facility.brothel);
			const {
				he, him, his, himself, He, His, wife
			} = getPronouns(S.Madam);

			r = [];
			const popup = App.UI.DOM.referenceSlaveWithPreview(S.Madam, SlaveFullName(S.Madam));

			popup.classList.add("slave-name", "bold");
			r.push(popup, `担任老鸨。`);

			if (S.Madam.relationship === -3 && S.Madam.devotion > 50) {
				r.push(`作为你亲爱的${wife}，${he}尽${his}最大努力为你的妓院吸引注意力。`);
			}
			if (FLsFetish === 1) {
				r.push(`${He}并不介意先试用一下${himself}这件商品；不久之后，${his}的女孩们就明显看出${he}`);
				r.push(App.UI.DOM.makeElement("span", `真的很喜欢 fucking 它们。`, "fetish-gain"));
			} else if (FLsFetish === 2) {
				r.push(`${He}确保在${his}的监督下，所有妓女每天早上都已热身并准备好接受性交，而${he}`);
				r.push(App.UI.DOM.makeElement("span", `真的很喜欢 fucking 它们。`, ["fetish", "inc"]));
			}
			const improve = App.UI.DOM.makeElement("span", "improve", ["cash", "inc"]);
			if (S.Madam.skill.whoring <= 10) {
				r.push(`尽管${S.Madam.slaveName}尽了${his}最大努力管理妓院，但由于${his}缺乏技巧，${he}也做不了什么。`);
			} else if (S.Madam.skill.whoring <= 30) {
				r.push(`${S.Madam.slaveName} 的基础技能略微`, improve, `位于 ${V.brothelName} 的生意。`);
			} else if (S.Madam.skill.whoring <= 60) {
				r.push(`${S.Madam.slaveName} 的技能`, improve, `位于 ${V.brothelName} 的生意。`);
			} else if (S.Madam.skill.whoring < 100) {
				r.push(`${S.Madam.slaveName}的技能大幅`, improve, `位于 ${V.brothelName} 的生意。`);
			} else {
				r.push(`极大地体现了${S.Madam.slaveName}的精通`, improve, `位于 ${V.brothelName} 的生意。`);
			}
			if (S.Madam.actualAge > 35) {
				r.push(`${His}的年龄和经验也有影响。`);
			}
			if (App.Data.Careers.Leader.madam.includes(S.Madam.career)) {
				r.push(`${He}在${he}成为奴隶之前，从${his}的生活中获得的经验，帮助${him}从事出卖他人肉体牟利的肮脏生意。`);
			} else if (S.Madam.skill.madam >= Constant.MASTERED_XP) {
				r.push(`${He} 为你工作的经历帮助 ${him} 从事出卖他人身体换取性服务的肮脏生意。`);
			} else if (S.Madam.skill.madam > 120) {
				r.push(`${He} 知道如何对待妓女，同时让顾客满意。`);
			} else if (S.Madam.skill.madam > 60) {
				r.push(`${He}懂得如何察言观色，并有效地取悦顾客。`);
			} else if (S.Madam.skill.madam > 20) {
				r.push(`${He} 对如何经营妓院有基本的了解。`);
			}
			if (S.Madam.skill.madam < Constant.MASTERED_XP) {
				const skillIncrease = jsRandom(1, 3 + Math.floor(S.Madam.devotion / 15) + Math.floor((S.Madam.intelligence + S.Madam.intelligenceImplant) / 15));
				r.push(slaveSkillIncrease('madam', S.Madam, skillIncrease));
			}
			if (S.Madam.intelligence + S.Madam.intelligenceImplant > 15) {
				r.push(`${He} 是个精明的管理者。`);
			}
			if ((S.Madam.dick > 2 || S.Madam.clit > 3) && canPenetrateAny(S.Madam)) {
				if (S.Madam.skill.penetrative > 90) {
					if (S.Madam.dick > 2) {
						r.push(`${His} 技艺高超的阴茎让母狗们听话。`);
					} else if (S.Madam.clit > 3) {
						r.push(`${His} 技艺高超的阴蒂让母狗们听话。`);
					}
				} else if (S.Madam.skill.penetrative > 10) {
					if (S.Madam.dick > 2) {
						r.push(`${His} 肿胀的阴茎帮助 ${him} 管理母狗。`);
					} else if (S.Madam.clit > 3) {
						r.push(`${His} 的巨大肿胀阴蒂帮助 ${him} 管理那些母狗。`);
					}
				} else {
					if (S.Madam.dick > 2) {
						r.push(`${He}试图用${his}勃起的阴茎来维持对母狗的控制，但${his}的缺乏技巧只让它们变得混乱。`);
					} else if (S.Madam.clit > 3) {
						r.push(`${He}试图用${his}巨大而勃起的阴蒂来控制这些母狗，但${his}缺乏技巧，反而让她们更加混乱。`);
					}
				}
				slaveSkillIncrease('penetrative', S.Madam, 2);
			}
			App.Events.addParagraph(beforeFrag, r);

			r = [];
			for (const slave of slaves) {
				const {
					he2, him2, his2
				} = getPronouns(slave).appendSuffix('2');

				if (S.Madam.rivalryTarget === slave.ID) {
					r.push(`${He}强迫${his}${rivalryTerm(S.Madam)}，${slave.slaveName}，去接待妓院里的所有男人。`);
					slave.devotion -= 2;
					slave.trust -= 2;
					if (canDoVaginal(slave)) {
						seX(slave, "vaginal", "public", "penetrative", 10);
					}
					if (canDoAnal(slave)) {
						seX(slave, "anal", "public", "penetrative", 12);
					}
					seX(slave, "oral", "public", "penetrative", 10);
					if (random(1, 100) > 65) {
						S.Madam.rivalry++;
						slave.rivalry++;
					}
				} else if (S.Madam.relationshipTarget === slave.ID) {
					r.push(`${He} 溺爱着 ${his} ${relationshipTerm(S.Madam)}，${slave.slaveName}，确保 ${he2} 安全无虞，但遗憾的是这会把潜在顾客从 ${him2} 那里赶走。`);
					slave.devotion++;
				} else if (areRelated(S.Madam, slave)) {
					r.push(`${He} 特别关照 ${his} ${relativeTerm(S.Madam, slave)}，${slave.slaveName}，确保 ${he2} 得到良好对待，并炫耀 ${his2} 的手艺。`);
					slave.trust++;
				}
				if (slave.prestigeDesc === "$He 是自由之城中著名的妓女，价格昂贵。") {
					r.push(`${He} 确保提升 ${slave.slaveName} 的地位，这位著名的妓女，以利用 ${his2} 的受欢迎程度。`);
				} else if (slave.prestigeDesc === "$He 是自由之城中著名的妓女，可以取悦任何人。") {
					r.push(`${He}特意力捧著名艺人${slave.slaveName}，以利用${his2}的人气。`);
				} else if (slave.prestigeDesc === "$He 因作为奶牛赢得最佳展品而被人铭记。") {
					if (FutureSocieties.isActive('FSPhysicalIdealist')) {
						if (slave.muscles > 60 && slave.weight < 30 && slave.lactation > 0 && (slave.boobs - slave.boobsImplant) > 6000) {
							r.push(`${He}展示着，即便是${slave.slaveName}这样的奶牛也能达到身体的完美。`);
						} else {
							if (slave.muscles < 30) {
								r.push(`An unmuscled,`);
							} else {
								r.push(`一个`);
							}
							if (slave.weight > 30) {
								r.push(`fat,`);
							}
							r.push(`'prestigious'`);
							if (slave.lactation > 0) {
								r.push(`cow`);
							} else if ((slave.boobs - slave.boobsImplant) > 6000) {
								r.push(`mass of titflesh`);
							} else {
								r.push(`slave`);
							}
							r.push(`仿佛${slave.slaveName}极其过时，所以${S.Madam.slaveName}试图把注意力从${him2}身上引开。`);
						}
					} else {
						if (slave.lactation > 0 && (slave.boobs - slave.boobsImplant) > 6000) {
							r.push(`${He}确保先按摩${slave.slaveName}巨大的乳房以促进乳汁流动，然后再引诱客户来吮吸和玩弄${him2}。`);
						} else {
							r.push(`${He} 想炫耀 ${slave.slaveName} 硕大的乳房，但 ${slave.slaveName}`);
							if (slave.lactation === 0) {
								r.push(`不再产奶。`);
							} else {
								r.push(`已经不再拥有巨大的乳房了。`);
							}
						}
					}
				} else if (slave.prestigeDesc === "$He 因在榨精比赛中赢得全场最佳而被人铭记。") {
					if (FutureSocieties.isActive('FSGenderFundamentalist')) {
						/* this needs review - doesn't fit right. An XY slave would be expected to be masculine. */
						if (slave.balls === 0 && slave.dick === 0 && slave.vagina > -1) {
							r.push(`${He} uses ${slave.slaveName} 作为一个例子，说明即使是像 ${him2} 这样有着巨大睾丸的怪胎，也能被恢复成合适的女性气质。`);
						} else {
							r.push(`${He} tries to hide ${slave.slaveName}, '她的身体因公然违背传统女性气质而臭名昭著。`);
						}
					} else {
						if (((slave.balls > 5) && (slave.dick !== 0)) || ((slave.balls > 4) && (slave.dick !== 0) && (slave.prostate > 1))) {
							r.push(`${He} shows off ${slave.slaveName}'通过套上避孕套来承接大量精液 ${his2} dick and teasing ${him2} till ${he2} bursts it. The show draws multiple clients that want to play with ${his2} 尺寸过大的阳具并享受狼藉高潮的客人。`);
						} else {
							r.push(`${He} would love to show off ${slave.slaveName}'s copious loads, but`);
							if (slave.dick === 0) {
								r.push(`${slave.slaveName} doesn't have a dick.`);
							} else if (slave.balls === 0) {
								r.push(`${slave.slaveName}'s not producing cum.`);
							} else {
								r.push(`${slave.slaveName}'的高潮就是不够狼藉。`);
							}
						}
					}
				} else if (slave.prestigeDesc === "$他作为繁育者，因赢得最佳展品奖而被人铭记。") {
					if (slave.bellyPreg >= 5000) {
						r.push(`${He} makes sure ${slave.slaveName}'其日益隆起的孕肚得到了妥善照料，哪怕这意味着在准妈妈需要休息时赶走潜在顾客。`);
					} else if (canGetPregnant(slave, !fertKnown(slave))) {
						r.push(`${He} makes sure to play off ${slave.slaveName}'凭借名声与生育力，引诱潜在顾客成为认领 ${his2} 子宫、用自己的孩子将其填满的人。`);
					} else {
						r.push(`${He} would love to play off of ${slave.slaveName}'s fame and fertility, but unfortunately ${he2}`);
						if (slave.pregKnown === 1 && slave.bellyPreg < 1500) {
							r.push(`已经怀孕，但孕期尚短，还看不出来。`);
						} else if (slave.pregKnown === 1 && slave.bellyPreg < 5000) {
							r.push(`已经怀孕了，但还不足以令人兴奋。`);
						} else if (isMenstruating(slave)) {
							r.push(`is menstruating this week.`);
						} else {
							r.push(`is unable to get knocked up.`);
						}
					}
				}
			}
			App.Events.addNode(beforeFrag, r);

			if ((SL + V.brothelSlavesGettingHelp < 10 * App.SlaveAssignment.PartTime.efficiencyModifier(madam)) &&
				V.MadamNoSex !== 1 && !slaveResting(madam)) {
				const oldCash = V.cash;
				if ((V.favSeparateReport === 1 && V.favorites.includes(madam.ID)) || V.showEWD !== 0) {
					App.Events.addParagraph(
						beforeFrag,
						[
							He,
							App.SlaveAssignment.whore(madam)
						]
					);
				} else {
					App.SlaveAssignment.whore(madam);
				}
				App.Events.addParagraph(
					beforeFrag,
					[
						`${He} whores ${himself} because ${he} 没有足够的妓女来维持管理 ${him} busy, and makes`,
						App.UI.DOM.makeElement("span", `${cashFormat(S.Madam.lastWeeksCashIncome)}.`, ["cash", "inc"]),
						`${He} can charge more for ${his} 时间，因为许多市民觉得与夫人做爱很色情。`
					]
				);
				profits += V.cash - oldCash;
			}
		}
	}

	madamText();

	if (SL > 0) {
		const whoreNumber = document.createElement("p");
		whoreNumber.classList.add("indent", "bold");

		if (SL === 1) {
			whoreNumber.append(`有一名奴隶妓女在此接客： ${V.brothelName}.`);
		} else {
			whoreNumber.append(`共有 ${SL} slave whores working out of ${V.brothelName}.`);
		}
		beforeFrag.append(whoreNumber);
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (madam) {
		tired(madam);
		if ((V.favSeparateReport === 1 && V.favorites.includes(madam.ID)) || V.showEWD) {
			const madamEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", madamEntry);
			madamEntry.append(App.SlaveAssignment.saSlaveIntro(madam, `is serving as the Madam.`));
			madamEntry.append(App.SlaveAssignment.standardSlaveReport(madam, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, madam);
			slaveReports.push({
				id: madam.ID,
				report: madamEntry,
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(madam, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (SL > 0) {
		let healthBonus = 0;
		let aphrodisiacs = 0;
		if (V.brothelUpgradeDrugs === 1) {
			healthBonus += 1;
			aphrodisiacs = 1;
		} else if (V.brothelUpgradeDrugs === 2) {
			healthBonus += 3;
			aphrodisiacs = 2;
		}
		let oldCash = V.cash;
		for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
			/* Perform facility based rule changes */
			improveCondition(slave, healthBonus);
			slave.aphrodisiacs = aphrodisiacs;
			switch (V.brothelDecoration) {
				case "Degradationist":
				case "standard":
					slave.rules.living = "spare";
					break;
				default:
					slave.rules.living = "normal";
			}
			if (slave.health.condition < -80) {
				improveCondition(slave, 20);
			} else if (slave.health.condition < -40) {
				improveCondition(slave, 15);
			} else if (slave.health.condition < 0) {
				improveCondition(slave, 10);
			} else if (slave.health.condition < 90) {
				improveCondition(slave, 7);
			}
			if (slave.devotion <= 20 && slave.trust >= -20) {
				slave.devotion -= 5;
				slave.trust -= 5;
			} else if (slave.devotion < 45) {
				slave.devotion += 4;
			} else if (slave.devotion > 50) {
				slave.devotion -= 4;
			}
			if (slave.trust < 30) {
				slave.trust += 5;
			}
			if (slave.energy.isBetween(40, 95)) {
				slave.energy++;
			}

			if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
				const {He} = getPronouns(slave);
				const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
				const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
				slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `is working out of ${V.brothelName}.`));

				App.Events.addNode(
					slaveEntry,
					[
						He,
						App.SlaveAssignment.whore(slave),
					],
					"div",
					"indent"
				);
				slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
				App.SlaveAssignment.appendSlaveArt(artSpan, slave);

				slaveReports.push({
					id: slave.ID,
					report: slaveEntry,
				});
			} else {
				// discard return values silently
				App.SlaveAssignment.whore(slave);
				App.SlaveAssignment.standardSlaveReport(slave, true);
			}

			const seed = Math.max(App.Ads.getMatchedCategoryCount(slave, "brothel"), 1);
			const adsIncome = seed * random(50, 60) * Math.trunc(V.brothelAdsSpending / 1000);
			getSlaveStatisticData(slave, V.facility.brothel).adsIncome += adsIncome;
			cashX(adsIncome, "brothelAds");
		}

		App.Events.addNode(afterFrag, [App.Ads.report("brothel", false)]);

		profits += V.cash - oldCash;

		// Record statistics gathering
		const b = V.facility.brothel;
		b.whoreIncome = 0;
		b.customers = 0;
		b.whoreCosts = 0;
		b.rep = 0;
		const oldAdIncome = b.adsIncome;
		for (const si of b.income.values()) {
			b.whoreIncome += si.income + si.adsIncome;
			b.adsIncome += si.adsIncome;
			b.customers += si.customers;
			b.whoreCosts += si.cost;
			b.rep += si.rep;
		}
		b.adsCosts = V.brothelAdsSpending;
		b.maintenance = V.brothel * V.facilityCost * (1.0 + 0.2 * V.brothelUpgradeDrugs);
		b.totalIncome = b.whoreIncome + oldAdIncome;
		b.totalExpenses = b.whoreCosts + b.adsCosts + b.maintenance;
		b.profit = b.totalIncome - b.totalExpenses;

		App.Events.addNode(afterFrag, [`${brothelNameCaps} makes you <span class="cash inc">${cashFormat(profits)}</span> this week.`], "p", ["indent"]);

		if (V.brothelDecoration !== "standard") {
			App.Events.addNode(afterFrag, [`${brothelNameCaps}'s customers enjoyed <span class="reputation inc">fucking whores in ${V.brothelDecoration} surroundings.</span>`], "p", ["indent"]);
		}

		// Brothel stats
		afterFrag.append(App.Facilities.Brothel.Stats(false));
		brothelStats.append(App.Facilities.Brothel.Stats(true));
	}
	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
