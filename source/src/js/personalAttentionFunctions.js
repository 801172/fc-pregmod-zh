App.PersonalAttention.reset = function() {
	if (V.PC.health.condition < -20 || V.PC.health.illness > 1 || onBedRest(V.PC, true)) {
		V.personalAttention = {task: PersonalAttention.RELAX};
	} else if (isHorny(V.PC)) {
		V.personalAttention = {task: PersonalAttention.SEX};
	} else if (isPCCareerInCategory("escort")) {
		V.personalAttention = {task: PersonalAttention.WHORING};
	} else if (isPCCareerInCategory("servant")) {
		V.personalAttention = {task: PersonalAttention.MAID};
	} else {
		V.personalAttention = {task: PersonalAttention.BUSINESS};
	}
};

/**
 * @template {string} In
 * @param {In} input
 * @returns {FC.PersonalAttentionTrainingObjective|In}
 */
App.PersonalAttention.update = function(input) {
	switch (input) {
		case "soften her behavioral flaw":
			return "缓和行为缺陷";
		case "fix her behavioral flaw":
			return "修复行为缺陷";
		case "soften her sexual flaw":
			return "缓解性缺陷";
		case "fix her sexual flaw":
			return "修复性缺陷";
		case "break her will":
			return "打破意志";
		case "harshly break her will":
			return "严厉打破意志";
		case "build her devotion":
			return "建立奉献";
		case "look after her health":
			return "health";
		case "teach her":
			return "学习技能";
		case "train her":
			return "战斗训练";
		case "spar with her":
			return "spar";
		case "explore her sexuality":
			return "探索性取向";
		case "manage your libido":
			return "ravish";
		case "sate your lust":
			return "ravished";
		case "torture her":
			return "torture";
	}
	// settings for inducing flaws/paraphilias are unchanged
	return input;
};

/**
	* @param {FC.PersonalAttentionTrainingObjective} objective
	* @param {FC.SlaveState} slave
	* @returns {string}
	*/
App.PersonalAttention.getText = function(objective, slave) {
	const {his, him} = getPronouns(slave);
	switch (objective) {
		case "soften behavioral flaw":
			return `减轻${his}的行为缺陷`;
		case "fix behavioral flaw":
			return `修复 ${his} 的行为缺陷`;
		case "soften sexual flaw":
			return `减轻${his}的性缺陷`;
		case "fix sexual flaw":
			if (App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) {
				return `移除 ${his} 的恋物癖`;
			} else {
				return `修复 ${his} 的性缺陷`;
			}
		case "break will":
			return `击碎 ${his} 的意志`;
		case "harshly break will":
			return `粗暴地摧毁${his}的意志`;
		case "build devotion":
			return `建立 ${his} 的忠诚`;
		case "health":
			return `照顾${his}的健康`;
		case "learn skills":
			return `teach ${him}`;
		case "combat training":
			return `教授${him}战斗技巧`;
		case "spar":
			return `与${him}切磋`;
		case "explore sexuality":
			return `探索${his}的性取向`;
		case "ravish":
			return `管理你的性欲`;
		case "ravished":
			return `满足你的欲望`;
		case "torture":
			return `torture ${him}`;
	}
	// settings for inducing flaws/paraphilias can be printed as-is
	return objective;
};

/**
 * @param {FC.HumanID} ID
 * @param {FC.PersonalAttentionTrainingObjective} objective
 * @returns {boolean}
 */
globalThis.getPersonalAttention = function(ID, objective = null) {
	const tasks = ["缓和行为缺陷", "修复行为缺陷", "缓解性缺陷", "修复性缺陷", "打破意志", "严厉打破意志", "建立奉献", "health", "学习技能", "战斗训练", "spar", "探索性取向"]; // Not counting rutting and torture as training.
	if (typeof V.personalAttention.slaves === "undefined") {
		return false;
	} else if (!ID) {
		if (!objective) {
			return false;
		} else if (objective === "training") {
			return (tasks.includes(V.personalAttention.slaves[0].objective) || tasks.includes(V.personalAttention.slaves[1]?.objective));
		} else {
			return (V.personalAttention.slaves[0].objective === objective || V.personalAttention.slaves[1]?.objective === objective);
		}
	} else {
		if (!objective) {
			return (V.personalAttention.slaves[0].ID === ID || V.personalAttention.slaves[1]?.ID === ID);
		} else if (objective === "training") {
			return ((V.personalAttention.slaves[0].ID === ID && tasks.includes(V.personalAttention.slaves[0].objective)) || (V.personalAttention.slaves[1]?.ID === ID && tasks.includes(V.personalAttention.slaves[1]?.objective)));
		} else {
			return ((V.personalAttention.slaves[0].ID === ID && V.personalAttention.slaves[0].objective === objective) || (V.personalAttention.slaves[1]?.ID === ID && V.personalAttention.slaves[1]?.objective === objective));
		}
	}
};

/**
 * @param {FC.HumanID} ID
 * @returns {"none" | FC.PersonalAttentionTrainingObjective}
 */
globalThis.getPersonalAttentionType = function(ID) {
	if (typeof V.personalAttention.slaves === "undefined") {
		return "none";
	} else {
		if (V.personalAttention.slaves[0].ID === ID) {
			return V.personalAttention.slaves[0].objective;
		} else if (V.personalAttention.slaves[1]?.ID === ID) {
			return V.personalAttention.slaves[1].objective;
		}
	}
	return "none";
};

/** @returns {boolean} */
globalThis.getSharedPersonalAttention = function() {
	if (typeof V.personalAttention.slaves === "undefined") {
		return false;
	} else {
		return V.personalAttention.slaves[0].objective === V.personalAttention.slaves[1]?.objective;
	}
};
