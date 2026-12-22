/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.schoolroomReport = function() {
	const beforeFrag = new DocumentFragment();

	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.schoolroom);
	const devBonus = (V.schoolroomDecoration !== "standard") ? 1 : 0;
	App.EndWeek.saVars.flSex = App.EndWeek.getFLSex(App.Entity.facilities.schoolroom);

	/** @returns {DocumentFragment} */
	function schoolteacherText() {
		const frag = new DocumentFragment();

		let r = [];
		let FLsFetish = 0;
		let idleBonus = 0;

		if (S.Schoolteacher) {
			if (S.Schoolteacher.health.condition < -80) {
				improveCondition(S.Schoolteacher, 20);
			} else if (S.Schoolteacher.health.condition < -40) {
				improveCondition(S.Schoolteacher, 15);
			} else if (S.Schoolteacher.health.condition < 0) {
				improveCondition(S.Schoolteacher, 10);
			} else if (S.Schoolteacher.health.condition < 90) {
				improveCondition(S.Schoolteacher, 7);
			}
			if (S.Schoolteacher.devotion <= 60) {
				S.Schoolteacher.devotion++;
			}
			if (S.Schoolteacher.trust < -30) {
				S.Schoolteacher.trust++;
			}
			S.Schoolteacher.devotion += devBonus;
			if (S.Schoolteacher.rules.living !== "luxurious") {
				S.Schoolteacher.rules.living = "luxurious";
			}
			if (S.Schoolteacher.rules.rest !== "restrictive") {
				S.Schoolteacher.rules.rest = "restrictive";
			}
			if (S.Schoolteacher.fetishStrength <= 95) {
				if (S.Schoolteacher.fetish !== Fetish.DOM) {
					if (fetishChangeChance(S.Schoolteacher) > jsRandom(0, 100)) {
						FLsFetish = 1;
						S.Schoolteacher.fetishKnown = 1;
						S.Schoolteacher.fetish = Fetish.DOM;
						S.Schoolteacher.fetishStrength = 10;
					}
				} else if (S.Schoolteacher.fetishKnown === 0) {
					FLsFetish = 1;
					S.Schoolteacher.fetishKnown = 1;
				} else {
					FLsFetish = 2;
					S.Schoolteacher.fetishStrength += 4;
				}
			}

			const {He, he, His, his, him, himself, wife} = getPronouns(S.Schoolteacher);
			if (S.Schoolteacher.relationship === -3 && S.Schoolteacher.devotion > 50) {
				r.push(`作为你亲爱的${wife}，${he}尽${his}最大努力教导${his}的学生如何取悦你。`);
			}
			if (FLsFetish === 1) {
				r.push(`${He}'s 被允许甚至被期望使用 ${his}为学生提供${his} 满足自己的性欲，并以他们自己的方式 ${his}学生参与其中，以性交易换取课堂上的便利。不久之后，${he}'贪婪地扫视着新学员的胸脯和屁股; ${he}现在<span class="lightcoral">更加主导。</span>`);
			} else if (FLsFetish === 2) {
				r.push(`课堂上的每一位新学生都是 ${his}个人教学关注的新目标。<span class="lightsalmon">${He} 变得更具支配欲。</span>`);
			}
			if (App.Data.Careers.Leader.schoolteacher.includes(S.Schoolteacher.career)) {
				r.push(`${He} 有与学生相处的经验，并从 ${his} 在 ${he} 成为奴隶前的生活中学习，使 ${him} 更有效率。`);
				idleBonus++;
			} else if (S.Schoolteacher.skill.teacher >= Constant.MASTERED_XP) {
				r.push(`${He} 有与学生相处的经验，并从为你工作中学习，使 ${him} 更有效率。`);
				idleBonus++;
			} else {
				const skillIncrease = jsRandom(1, 3 + Math.floor(S.Schoolteacher.devotion / 15) +
					Math.floor((S.Schoolteacher.intelligence + S.Schoolteacher.intelligenceImplant) / 15));
				r.push(slaveSkillIncrease('teacher', S.Schoolteacher, skillIncrease));
			}
			if (S.Schoolteacher.visualAge > 35) {
				r.push(`${His}的年纪为${him}赢得了${his}学生的尊敬。`);
				idleBonus++;
			}
			if (S.Schoolteacher.intelligence > 15) {
				r.push(`${He}足够聪明，能当个好老师。`);
				idleBonus++;
			}
			if (S.Schoolteacher.intelligenceImplant >= 15) {
				r.push(`既然${he}的${himself}受过教育，${he}明白`);
				if (V.schoolroomRemodelBimbo !== 0) {
					r.push(`如何最好地应用新课程计划。`);
				} else {
					r.push(`${his}学生。`);
				}
				idleBonus++;
			}
			if (S.Schoolteacher.face > 40) {
				r.push(`${His}的学生都想和他们美丽的老师一样。`);
				idleBonus++;
			}
			if (S.Schoolteacher.accent >= 2) { // really accent === 2, because accent > 2 can't teach anyway
				r.push(`${He}被委派教导${V.language}，但${he}的${himself}几乎让人听不懂。`);
				r.push(`这个 <span class="warning">减缓了${his}学生在</span>语言方面的进步。`);
				if (S.Schoolteacher.devotion > 50) {
					r.push(`${He} 想要做得更好，并把所有额外的时间 ${he}可以找到提高 ${his}自身能力的 ${V.language}.`);
					idleBonus--;
					if (S.Schoolteacher.intelligence + S.Schoolteacher.intelligenceImplant > random(-110, 110)) { // similar chances to saTakeClasses.speechLessons
						r.push(`本周, ${he}取得突破，<span class="improvement">减少 ${his}口音</span> 投入到一种鲜明、怡人的异域情调中。`);
						S.Schoolteacher.accent--;
					}
				}
			}

			for (const slave of slaves) {
				const {he2} = getPronouns(slave).appendSuffix('2');
				if (S.Schoolteacher.rivalryTarget === slave.ID) {
					r.push(`自从 ${his} ${rivalryTerm(S.Schoolteacher)}被录取后， ${he} 开始拎着一块大桨板在教室里来回巡视，令 ${slave.slaveName}的恐惧。`);
					slave.devotion -= 4;
					slave.trust -= 4;
					if (jsRandom(1, 100) > 35) {
						S.Schoolteacher.rivalry++;
						slave.rivalry++;
					}
				} else if (S.Schoolteacher.relationshipTarget === slave.ID) {
					r.push(`${He}把${his}的大部分注意力都放在${his}的${relationshipTerm(S.Schoolteacher)}、${slave.slaveName}上，确保${he2}理解当天的课程。`);
					slave.devotion += 2;
					slave.trust += 2;
				} else if (areRelated(S.Schoolteacher, slave)) {
					r.push(`${He} 确保花额外的时间教导 ${his} ${relativeTerm(S.Schoolteacher, slave)}, ${slave.slaveName}.`);
					slave.trust++;
				}
			}
			const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(S.Schoolteacher);
			idleBonus *= pMod;
			if (pMod < 1) {
				r.push(`${his}每天有一部分时间被${his}的兼职工作占用，导致${him}的效果降低。`);
			}

			if (slaves.length < V.schoolroom && !slaveResting(S.Schoolteacher)) {
				const idlePay = Math.ceil(jsRandom(1, 10) + ((V.schoolroom - slaves.length) * (jsRandom(150, 170) + (idleBonus * 10))));
				cashX(idlePay, "school", S.Schoolteacher);
				r.push(`<div class="indent">自从 ${he}没有足够的学生来占满${his}的全部时间，${V.schoolroomName}便收留市民' slaves on a contract basis and ${he}也教他们，赚取<span class="yellowgreen">${cashFormat(idlePay)}.</span></div>`);
			}

			App.Events.addNode(frag, r);
		}

		return frag;
	}

	if (slaves.length > 0) {
		const intro = App.UI.DOM.appendNewElement("p", beforeFrag, '', ["indent"]);
		const r = [];
		if (slaves.length > 1) {
			r.push(`<strong>共有 ${slaves.length} slaves studying in ${V.schoolroomName}.</strong>`);
		} else {
			r.push(`<strong>这里有一个奴隶在学习${V.schoolroomName}.</strong>`);
		}
		App.Events.addNode(intro, r);
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (S.Schoolteacher) {
		const slave = App.SlaveAssignment.reportSlave(S.Schoolteacher);
		tired(slave);
		/* apply following SA passages to facility leader */
		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const schoolteacherEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", schoolteacherEntry);
			schoolteacherEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `正担任你的学校教师。`));
			App.Events.addNode(schoolteacherEntry, [schoolteacherText()], "div", ["indent"]);
			schoolteacherEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);
			slaveReports.push({
				id: slave.ID,
				report: schoolteacherEntry
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	let restedSlaves = 0;
	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		slave.devotion += devBonus;
		if (slave.health.condition < -80) {
			improveCondition(slave, 20);
		} else if (slave.health.condition < -40) {
			improveCondition(slave, 10);
		} else if (slave.health.condition < 0) {
			improveCondition(slave, 7);
		} else if (slave.health.condition < 90) {
			improveCondition(slave, 3);
		}
		if (slave.rules.living !== "normal") {
			slave.rules.living = "normal";
		}
		/* Education done? Has to be here before we run the standard slave report or there will be double entries for slave */
		if (slave.fetish === Fetish.MINDBROKEN) {
			if (V.assignmentRecords[slave.ID]) {
				assignJobSafely(slave, V.assignmentRecords[slave.ID]);
			} else {
				removeJob(slave, Job.SCHOOL);
			}
			restedSlaves++;
			continue;
		} else if (	((slave.intelligenceImplant >= 30 && V.schoolroomRemodelBimbo !== 1) || (slave.intelligenceImplant <= -15 && V.schoolroomRemodelBimbo === 1)) &&
					((slave.voice === 0) || (slave.accent <= 1) || ((V.schoolroomUpgradeLanguage === 0) && (slave.accent <= 2))) &&
					((slave.skill.oral > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.oral > 10))) &&
					((slave.skill.whoring > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.whoring > 10))) &&
					((slave.skill.entertainment > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.entertainment > 10))) &&
					((slave.skill.anal > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.anal > 10))) &&
					((slave.skill.vaginal > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.vaginal > 10)) || (slave.vagina < 0)) &&
					((slave.skill.penetrative > 30) || ((V.schoolroomUpgradeSkills === 0) && (slave.skill.penetrative > 10)) || (penetrativeSocialUse() < 40)) &&
					(!needsTutoring(slave))) {
			const reassignment = App.UI.DOM.appendNewElement("p", beforeFrag, '');
			const {he, his} = getPronouns(slave);
			let r = [];
			r.push(`<span class="slave-name">${slave.slaveName}</span>无法从更多课程中学到什么，`);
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
						r.push(`因此${he}已返回休息。`);
					}
				} else {
					r.push(`所以 ${he} 返回了 ${slave.assignment}。`);
				}
			} else {
				r.push(`so ${his} 该任务已默认设为休息。`);
				removeJob(slave, Job.SCHOOL);
			}
			r.push(`</span>`);
			restedSlaves++;
			App.Events.addNode(reassignment, r);
			continue;
		}

		if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const {He} = getPronouns(slave);
			const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			let leaderTraining = '';
			for (const role of Object.keys(V.slaveTutor)) {
				if (V.slaveTutor[role].includes(slave.ID)) {
					leaderTraining = `在成为 ${role} 时`; break;
				}
			}
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `正在 ${V.schoolroomName}${leaderTraining} 学习。`));
			App.Events.addNode(slaveEntry, [He, App.SlaveAssignment.takeClasses(slave)], "div", ["indent"]);
			slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);

			slaveReports.push({
				id: slave.ID,
				report: slaveEntry,
			});
		} else {
			// discard return values silently
			App.SlaveAssignment.takeClasses(slave);
			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (restedSlaves > 0) {
		const r = [];
		r.push((restedSlaves === 1) ? `有一个奴隶有 ` : `${restedSlaves} 名奴隶`);
		r.push(App.UI.DOM.makeElement("span", "有学识", ["green"]));
		r.push(`尽其所能，并将在本周结束前从教室放出来。`);
		App.Events.addNode(afterFrag, r, "p", ["indent"]);
	}

	if (V.schoolroomDecoration !== "standard") {
		const r = [];
		r.push(`${capFirstChar(V.schoolroomName)}'s ${fsDecoCn(V.schoolroomDecoration)} atmosphere <span class="hotpink">对学生有轻微影响。</span>`);
		if (App.Entity.facilities.schoolroom.revivalistLanguageDecorationBonus()) {
			r.push(`在这种环境中，他们也会<span class="positive">更快地学习${V.language}</span>。`);
		}
		App.Events.addNode(afterFrag, r, "p", ["indent"]);
	}

	App.EndWeek.saVars.flSex = new Set();

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
