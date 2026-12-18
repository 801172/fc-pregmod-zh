/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.clubReport = function() {
	const beforeFrag = new DocumentFragment();
	let r;

	const dj = S.DJ ? App.SlaveAssignment.reportSlave(S.DJ) : undefined;
	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.club);

	// Statistics gathering; income is rep boosts in numbers, and profit will be rep per cash unit, or cash unit per rep
	V.facility = V.facility || {};
	V.facility.club = initFacilityStatistics(V.facility.club);
	const clubStats = document.createElement("div");
	beforeFrag.append(clubStats);

	if (S.DJ) {
		let FLsFetish = 0;
		r = [];
		if (S.DJ.health.condition < -80) {
			improveCondition(S.DJ, 20);
		} else if (S.DJ.health.condition < -40) {
			improveCondition(S.DJ, 15);
		} else if (S.DJ.health.condition < 0) {
			improveCondition(S.DJ, 10);
		} else if (S.DJ.health.condition < 90) {
			improveCondition(S.DJ, 7);
		}
		if (S.DJ.devotion <= 60) {
			S.DJ.devotion += 5;
		}
		if (S.DJ.trust < 60) {
			S.DJ.trust += 3;
		}
		if (S.DJ.fetishStrength <= 95) {
			if (S.DJ.fetish !== Fetish.HUMILIATION) {
				if (fetishChangeChance(S.DJ) > random(0, 100)) {
					FLsFetish = 1;
					S.DJ.fetishKnown = 1;
					S.DJ.fetish = Fetish.HUMILIATION;
					S.DJ.fetishStrength = 10;
				}
			} else if (S.DJ.fetishKnown === 0) {
				FLsFetish = 1;
				S.DJ.fetishKnown = 1;
			} else {
				FLsFetish = 2;
				S.DJ.fetishStrength += 4;
			}
		}
		if (S.DJ.rules.living !== "luxurious") {
			S.DJ.rules.living = "luxurious";
		}
		if (S.DJ.rules.rest !== "restrictive") {
			S.DJ.rules.rest = "restrictive";
		}
		/* Make sure we have registered living expenses as for any other slave */
		getSlaveStatisticData(S.DJ, V.facility.club);
		const {
			he, him, his, He, His, wife, himself
		} = getPronouns(S.DJ);
		r.push(`${SlaveFullName(S.DJ)}正在担任DJ。`);
		if (S.DJ.relationship === -3 && S.DJ.devotion > 50) {
			r.push(`${He} 尽 ${his} 所能，做你充满活力、开朗的 ${wife}。`);
		}
		if (FLsFetish === 1) {
			r.push(`${He}'s expected to be the innovative, beautiful DJ spinning beats one minute, and come out of ${his} 下一个要在地板上磨蹭的隔间; ${he} enjoys the interplay, and finds greater <span class="lightcoral">pleasure in exhibitionism.</span>`);
		} else if (FLsFetish === 2) {
			r.push(`每天 ${he} 都能享受数百道目光落在 ${his} 的皮肤上，并且 <span class="lightsalmon"> 变得更像个暴露狂。</span>`);
		}
		if (getBestVision(S.DJ) === 0) {
			r.push(`${His} lack of eyesight doesn't slow ${him} down; rather, it strengthens ${his} other senses. ${His} tracks have a distinct sound, since ${he} experiences noise as ${his} sight.`);
		}
		if (S.DJ.skill.entertainment <= 10) {
			r.push(`尽管${S.DJ.slaveName}尽${his}所能领导俱乐部，但由于${his}缺乏技巧，${he}能做的很少。`);
		} else if (S.DJ.skill.entertainment <= 30) {
			r.push(`${S.DJ.slaveName}的基本技能略微<span class="green">改善</span>了${V.clubName}的气氛。`);
		} else if (S.DJ.skill.entertainment <= 60) {
			r.push(`${S.DJ.slaveName} 的技能<span class="green">改善</span>了${V.clubName}中的氛围。`);
		} else if (S.DJ.skill.entertainment < 100) {
			r.push(`${S.DJ.slaveName}的技能大大<span class="green">改善</span>了${V.clubName}的氛围。`);
		} else if (S.DJ.skill.entertainment >= 100) {
			r.push(`${S.DJ.slaveName}的精通极大地<span class="green">改善</span>了${V.clubName}的氛围。`);
		}
		if (S.DJ.muscles > 5 && S.DJ.muscles <= 95) {
			r.push(`${His} 健美的身材帮助 ${him} 带领 ${his} 的俱乐部妓女们，让 ${him} 跳舞一整晚。`);
		}
		if (S.DJ.intelligence + S.DJ.intelligenceImplant > 15) {
			r.push(`${He}足够聪明，能对音乐做出实际贡献，大大提升整体体验。`);
		}
		if (S.DJ.face > 95) {
			r.push(`${His}出众的美貌是另一个吸引人的地方，即使${he}待在${his}DJ台里时也是如此，尤其当${he}出来跳舞时。`);
		}
		if (App.Data.Careers.Leader.DJ.includes(S.DJ.career)) {
			r.push(`${He}在${he}成为奴隶之前，从${his}的生活中积累了音乐经验，这种根基让${his}的曲目真正有了深度。`);
		} else if (S.DJ.skill.DJ >= Constant.MASTERED_XP) {
			r.push(`${He}在为你工作期间积累了音乐经验，让${his}的曲目有了真正的深度。`);
		} else if (S.DJ.skill.DJ > 120) {
			r.push(`${He} 懂得哪些曲目彼此搭配得好，以及如何根据${his}受众调整它们。`);
		} else if (S.DJ.skill.DJ > 60) {
			r.push(`${He}懂得如何妥善管理播放列表，让${him}有更多时间待在舞池里。`);
		} else if (S.DJ.skill.DJ > 20) {
			r.push(`${He} 具备基础的音乐知识，能让聚会继续热闹下去。`);
		}
		if (S.DJ.skill.DJ < Constant.MASTERED_XP) {
			const skillIncrease = random(1, 3 + Math.floor(S.DJ.devotion / 15) + Math.floor((S.DJ.intelligence + S.DJ.intelligenceImplant) / 15));
			r.push(slaveSkillIncrease('DJ', S.DJ, skillIncrease));
		}
		App.Events.addNode(beforeFrag, r, "p", "indent");

		if (slaves.length + V.clubSlavesGettingHelp < 10 * App.SlaveAssignment.PartTime.efficiencyModifier(dj) &&
			V.DJnoSex !== 1 && !slaveResting(S.DJ)) {
			App.Events.addNode(
				beforeFrag,
				[`由于${he}在${V.clubName}没有足够的荡妇，不足以让${him}全天候登台划算，${he}额外花${his}时间在${himself}到处卖弄风骚。${He}与${S.DJ.sexAmount}名市民发生性关系，<span class="green">令他们极为愉悦，</span>因为和DJ上床比和某个俱乐部荡妇上床更有吸引力。`],
				"div",
				"indent"
			);
			if ((V.favSeparateReport === 1 && V.favorites.includes(dj.ID)) || V.showEWD !== 0) {
				App.Events.addNode(
					beforeFrag,
					[
						He,
						App.SlaveAssignment.serveThePublic(dj)
					],
					"div",
					"indent"
				);
			} else {
				App.SlaveAssignment.serveThePublic(dj);
			}
		}
	}

	if (slaves.length > 0) {
		r = [];
		if (slaves.length !== 1) {
			r.push(App.UI.DOM.makeElement("span", `在${V.clubName}取悦市民的${slaves.length}奴隶`, "bold"));
		} else {
			r.push(App.UI.DOM.makeElement("span", `在 ${V.clubName} 取悦市民的那一名奴隶`, "bold"));
		}
		r.push(`本周努力<span class="green">提升你的声誉</span>。`);
		App.Events.addNode(beforeFrag, r, "p", "indent");
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (S.DJ) {
		tired(dj);
		/* apply following SA passages to facility leader */
		if ((V.favSeparateReport === 1 && V.favorites.includes(dj.ID)) || V.showEWD !== 0) {
			const DJEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", DJEntry);
			DJEntry.append(App.SlaveAssignment.saSlaveIntro(dj, `正在${V.clubName}担任DJ表演。`));
			DJEntry.append(App.SlaveAssignment.standardSlaveReport(dj, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, dj);
			slaveReports.push({
				id: dj.ID,
				report: DJEntry,
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(dj, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (slaves.length > 0) {
		for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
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

			if (slave.health.condition < -80) {
				improveCondition(slave, 20);
			} else if (slave.health.condition < -40) {
				improveCondition(slave, 15);
			} else if (slave.health.condition < 0) {
				improveCondition(slave, 10);
			} else if (slave.health.condition < 90) {
				improveCondition(slave, 7);
			}

			if (slave.rules.living !== "normal") {
				slave.rules.living = "normal";
			}

			if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
				const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
				const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
				slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `在${V.clubName}任职。`));

				const {He} = getPronouns(slave);
				App.Events.addNode(
					slaveEntry,
					[
						He,
						App.SlaveAssignment.serveThePublic(slave),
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
				App.SlaveAssignment.serveThePublic(slave);
				App.SlaveAssignment.standardSlaveReport(slave, true);
			}
		}

		App.Events.addNode(afterFrag, [App.Ads.report("club")], "p", "indent");

		// Record statistics gathering
		const b = V.facility.club;
		b.whoreIncome = 0;
		b.customers = 0;
		b.whoreCosts = 0;
		b.rep = 0;
		for (const si of b.income.values()) {
			b.whoreIncome += si.income;
			b.customers += si.customers;
			b.whoreCosts += si.cost;
			b.rep += si.rep;
		}
		b.adsCosts = V.clubAdsSpending;
		b.maintenance = V.club * V.facilityCost * (1.0 + 0.2 * V.clubUpgradePDAs);
		b.totalIncome = b.whoreIncome + b.adsIncome;
		b.totalExpenses = b.whoreCosts + b.adsCosts + b.maintenance;
		b.profit = b.totalIncome / b.totalExpenses;

		if (V.clubDecoration !== "standard") {
			App.Events.addNode(afterFrag, [`${capFirstChar(V.clubName)}的顾客喜欢<span class="green">在${V.clubDecoration}的环境中做爱。</span>`], "p", "indent");
		}

		// Club stats
		afterFrag.append(App.Facilities.Club.Stats(false));
		clubStats.append(App.Facilities.Club.Stats(true));
	}
	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
