/**
 * Creates a full report of the Nursery
 * @returns {FC.EndWeek.FacilityReport}
 */
App.Facilities.Nursery.nurseryReport = function nurseryReport() {
	const beforeFrag = new DocumentFragment();

	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.nursery);
	const devBonus = (V.nurseryDecoration !== "standard") ? 1 : 0;
	const arcology = V.arcologies[0];
	const NL = App.Entity.facilities.nursery.employeesIDs().size;

	let matronBonus = 0;

	App.EndWeek.saVars.flSex = App.EndWeek.getFLSex(App.Entity.facilities.nursery);

	function matronChanges() {
		if (S.Matron) {
			S.Matron.devotion += devBonus;

			if (S.Matron.health.condition < -80) {
				improveCondition(S.Matron, 20);
			} else if (S.Matron.health.condition < -40) {
				improveCondition(S.Matron, 15);
			} else if (S.Matron.health.condition < 0) {
				improveCondition(S.Matron, 10);
			} else if (S.Matron.health.condition < 90) {
				improveCondition(S.Matron, 7);
			}

			if (S.Matron.devotion <= 60) {
				S.Matron.devotion++;
			}

			if (S.Matron.trust < 60) {
				S.Matron.trust++;
			}

			if (S.Matron.rules.living !== "luxurious") {
				S.Matron.rules.living = "luxurious";
			}
			if (S.Matron.rules.rest !== "restrictive") {
				S.Matron.rules.rest = "restrictive";
			}
		}
	}

	function matronText() {
		const frag = new DocumentFragment();

		if (S.Matron) {
			const {He, he, His, his, him} = getPronouns(S.Matron);

			let r = [];
			if (S.Matron.relationship === -3 && S.Matron.devotion > 50) {
				r.push(`${He} does ${his} best to ${V.nurseryChildren
					? `妥善抚养和照顾其中的孩子 ${V.nurseryName}`
					: `look after ${V.nurseryName} 并保持其整洁、运转顺畅`}.`);
			}

			if (S.Matron.health.condition < 10) {
				r.push(`${He}尽${his}所能，好好照顾${V.nurseryChildren ? `the children` : `${V.nurseryName}`}, 但 ${his} 贫弱的健康状况限制了 ${his} 去这么做。`);
			} else if (S.Matron.health.condition < 80) {
				r.push(`${His} 良好的健康状况使 ${him} 能够跟上 ${V.nurseryName} 的要求${NL ? `and <span class="yellowgreen">work</span> the nannies hard` : ``}.`);

				matronBonus += NL ? 50 : 0;
			} else {
				r.push(`${His} 完美的健康让 ${him} 在 ${V.nurseryName}中真正把事情处理得井井有条${NL > 0 ? ` and <span class="yellowgreen">really drive</span> the nannies hard.` : ``}`);

				matronBonus += NL ? 75 : 0;
			}

			if (App.Data.Careers.Leader.matron.includes(S.Matron.career)) {
				r.push(`${He} 在 ${he} 成为奴隶之前的 ${his} 生活中有照看孩子的经验。`);

				matronBonus += 25;
			} else if (S.Matron.skill.matron >= Constant.MASTERED_XP) {
				r.push(`${He}在为你工作期间积累了照顾孩子的相关经验。`);

				matronBonus += 25;
			} else {
				const skillIncrease = jsRandom(1, 3 + Math.floor(S.Matron.devotion / 15) +
					Math.floor((S.Matron.intelligence + S.Matron.intelligenceImplant) / 15));
				r.push(slaveSkillIncrease('matron', S.Matron, skillIncrease));
			}

			if (S.Matron.actualAge > 35) {
				r.push(`${His} 的年龄和经验使 ${him} 更加有效。`);

				matronBonus += 25;
			} else if (!V.AgePenalty) {
				matronBonus += 25;
			}

			if (S.Matron.intelligence + S.Matron.intelligenceImplant > 15) {
				r.push(`${He}足够聪明，因此${he}能更有效地照顾${V.nurseryName}${V.nurseryChildren ? ` and its children` : ``}.`);

				matronBonus += S.Matron.intelligence + S.Matron.intelligenceImplant;
			}

			if (V.nurseryChildren < V.nurseryCribs) {
				let seed = jsRandom(1, 10) + ((V.nurseryCribs - V.nurseryChildren) * (jsRandom(150, 170) + (matronBonus * 10)));
				cashX(seed, "nursery", S.Matron);

				r.push(`<p class="indent">由于${he}没有足够的孩子来占满${his}所有的时间，${V.nurseryName}便按合同收留市民的孩子，${he}也照顾他们，赚取<span class='yellowgreen'>${cashFormat(seed)}。</span></p>`);
			}

			if (arcology.FSRepopulationFocus > 0 && V.nurseryChildren > 0) {
				r.push(`社会 <span class='green'>喜爱</span> 你为 ${arcology.name} 养育更多孩子的方式。`);
				FutureSocieties.Change("Repopulationist", 2);
			}

			App.Events.addNode(beforeFrag, r);
		}

		return frag;
	}

	if (slaves) {
		let r = [];
		r.push(`<strong>${slaves.length > 1 ? `共有 ${slaves.length} slaves` : `There is one slave`} working in ${V.nurseryName}.</strong>`);

		if (arcology.FSRepopulationFocus > 0 && V.nurseryChildren > 0) {
			r.push(`社会<span class="green">赞成</span>你为这个世界带来更多孩子。`);
		} else if (arcology.FSGenderFundamentalist > 0) {
			r.push(`社会<span class="green">赞成</span>你指派奴隶担任传统女性角色。`);
		}

		App.Events.addNode(beforeFrag, r, "div", "indent");
	}

	if (S.Matron) {
		const slave = App.SlaveAssignment.reportSlave(S.Matron);

		matronChanges();

		if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const matronEntry = App.UI.DOM.appendNewElement("div", beforeFrag, '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", matronEntry);
			App.Events.addNode(matronEntry, [App.SlaveAssignment.saSlaveIntro(slave, `担任你的女总管。`), matronText()]);
			matronEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
		} else {
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	// FIXME: check these numbers over to make sure they make sense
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

		if (slave.trust < -20) {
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

		// TODO: add more cases
		switch (V.nurseryDecoration) {
			case "Repopulationist":
				slave.rules.living = "luxurious";
				break;
			case "Degradationist":
				slave.rules.living = "spare";
				break;
			default:
				slave.rules.living = "normal";
				break;
		}

		if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const {He} = getPronouns(slave);
			const slaveEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `在${V.nurseryName}工作。`));

			App.Events.addNode(slaveEntry, [He, App.SlaveAssignment.nanny(slave)], "div", ["indent"]);
			slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
			slaveReports.push({
				id: slave.ID,
				report: slaveEntry
			});
		} else {	// silently discard return values
			App.SlaveAssignment.nanny(slave);
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	const afterFrag = new DocumentFragment();
	if (V.nurseryDecoration !== "standard") {
		App.Events.addNode(afterFrag, [`${capFirstChar(V.nurseryName)}的${fsDecoCn(V.nurseryDecoration)}氛围<span class="devotion inc">对你的保姆有轻微影响。</span>`], "p", ["indent"]);
	}

	App.EndWeek.saVars.flSex = new Set();

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
