/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.arena = function saArena(slave) {
	const {
		he, him, his, He, His
	} = getPronouns(slave);

	let skillIncrease = 0;
	let learningBlocked = false;

	const r = [];
	intro();
	health();
	body();
	mind();
	if (!learningBlocked) {
		effects();
		accidents();
	}
	result();

	/* 宗教 mod：竞技场（pit）训练的战斗文本（fight.pit.<种族>.L1.<n>） */
	try {
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.fightLine === "function") {
			const _relFight = App.Religion.fightLine(slave, "pit", 1, 1 + ((slave.ID || 0) % 2));
			if (_relFight) { r.push(_relFight); }
		}
	} catch (e) { /* 宗教 mod 文本失败不能拖垮竞技场训练报告 */ }

	return r.join(" ");

	function intro() {
		r.push(`${He}在${App.Entity.facilities.pit.name}训练，以磨练${his}战斗技能。`);
	}

	function health() {
		skillIncrease -= 0.5 * slave.health.illness;
		if (slave.health.illness > 1) {
			if (slave.health.illness < 4) {
				r.push(`${His} 的疾病使 ${him} 无法进行剧烈运动，因此 ${him} 本周专注于理论学习。`);
			} else {
				r.push(`${He}病得太重，${he}全程只能躺在场边。`);
				learningBlocked = true;
			}
		}
		if (slave.health.tired > 60) {
			r.push(`由于疲惫，${he}无法正常跟上${his}的锻炼。`);
			skillIncrease -= 1;
			if (slave.health.tired > 90) {
				skillIncrease -= 1;
			}
		}
		if (slave.health.illness <= 1 && slave.health.tired <= 30 && slave.health.condition > -20) {
			r.push(`${He} 在`);
			skillIncrease += 1;
			if (slave.health.condition > 50) {
				r.push(`perfect`);
				skillIncrease += 1;
			} else {
				r.push("good");
			}
			r.push(`状态，并且能更刻苦地训练。`);
		}
	}

	function body() {
		if (slave.muscles < -30) {
			r.push(`${His}虚弱的身体使${him}无法持续训练，阻碍了${his}的进步。`);
			skillIncrease -= 1;
		} else if (
			slave.muscles > 30) {
			r.push(`${He} 体格健壮，可以进行长时间训练。`);
			skillIncrease += 1;
		}
	}

	function mind() {
		if (slave.assignment === Job.BODYGUARD) {
			r.push(`你的保镖${he}格外刻苦地训练。`);
			skillIncrease += 1;
		}
	}

	function effects() {
		r.push(`除了${his}的日常职责外，每天训练会让${him} <span class="health dec">更加疲惫。</span>`);
		slave.health.tired += 5;
	}

	function accidents() {
		const accident = Math.random();
		if (accident > 0.9) {
			r.push(`${He}这周遭遇了一次<span class="health dec">严重的训练事故</span>，不得不缩短${his}的训练。`);
			healthDamage(slave, 20);
			skillIncrease -= 2;
		} else if (accident > 0.5) {
			r.push(`${His}的战斗训练让${him} <span class="health dec">疲惫不堪，</span>不过这也帮助${him}更快地学习。`);
			healthDamage(slave, 5);
			skillIncrease += 1;
		}
	}

	function result() {
		if (slave.skill.combat < 100) {
			if (learningBlocked || skillIncrease <= -4) {
				r.push(`${He} 本周未能取得任何进展。`);
			}

			skillIncrease = Math.clamp(skillIncrease, -4, 6);
			skillIncrease += 7 + Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);

			r.push(slaveSkillIncrease("combat", slave, skillIncrease));
		} else {
			r.push(`${He} 已经是战斗大师，并在 ${App.Entity.facilities.pit.name} 中练习以保持 ${his} 的战斗技能。`);
		}
	}
};
