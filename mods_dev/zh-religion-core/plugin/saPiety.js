/* saPiety.js —— 游戏侧包装：把 SlavePiety 接进每周奴隶报告
 *
 * 挂点（唯一必须改的既有文件）：
 *   src/endWeek/standardSlaveReport.js:33-39
 *     App.SlaveAssignment.individualSlaveReport 返回的数组里加一项
 *     App.SlaveAssignment.piety(slave)
 *
 * 本文件只依赖：document / App / V / getSlaves / App.EndWeek.saVars
 */
App.SlaveAssignment.piety = function (slave) {
	const frag = document.createDocumentFragment();
	if (typeof SlavePiety === "undefined" || !slave) { return frag; }

	/* 淫秽作业（Creed===1 时决定 +1 / -1）—— 值必须与 assignment 字面量一致 */
	const LEWD_ASSIGNMENTS = new Set([
		"whore",
		"work a glory hole",
		"serve the public",
		"work in the brothel",
		"serve in the club",
		"be a public slave"
	]);

	/* 邻近传教：全城≥门槛虔诚者存在 → 每人每周 +1，用 saVars 缓存避免 O(n²) */
	let adjacentDevout = false;
	const vars = (App.EndWeek && App.EndWeek.saVars) ? App.EndWeek.saVars : null;
	if (vars) {
		if (typeof vars.pietyAdjacentDevout !== "boolean") {
			vars.pietyAdjacentDevout = getSlaves().some(s => s && typeof s.piety === "number" && s.piety >= SlavePiety.CONST.missionThreshold);
		}
		adjacentDevout = vars.pietyAdjacentDevout;
	}

	/* —— 宗教机械：每回合一次（束缚衰减 + 敬虔影响行为）——
	   必须放在"没变化就早退"之前，否则第一只没变化的奴隶会把整回合结算跳过 */
	if (typeof App.Religion !== "undefined" && typeof App.Religion.tickAll === "function" && vars && !vars.religionTickDone) {
		vars.religionTickDone = true;
		vars.religionTick = App.Religion.tickAll(getSlaves());
	}

	const arc = V.arcologies[0];
	const res = SlavePiety.weekly(slave, {
		assignment: slave.assignment,
		fsScore: arc.FSChattelReligionist || 0,
		creed: arc.FSChattelReligionistCreed || 0,
		lewdAssignment: LEWD_ASSIGNMENTS.has(slave.assignment),
		adjacentDevout: adjacentDevout,
		health: slave.health ? slave.health.health : undefined,
		zealDelta: 0
	});

	/* 每周都刷"12→13"会把周报淹掉：只在有意义的变化时输出 */
	const meaningful = Math.abs(res.delta) >= 2;
	if (!meaningful && res.lines.length === 0) { return frag; }

	const header = App.UI.DOM.makeElement("span", "[信仰] ", ["note"]);
	frag.append(header);
	for (const line of res.lines) {
		App.UI.DOM.appendNewElement("div", frag, line, ["indent"]);
	}
	if (Math.abs(res.delta) >= 2 && res.lines.length === 0) {
		App.UI.DOM.appendNewElement("div", frag, SlavePiety.describe(slave), ["indent"]);
	}

	/* —— 封圣体系：每周只结算一次，且只在"够格"时给提示 —— */
	if (typeof Canonization !== "undefined") {
		if (vars && !vars.canonTickDone) {
			vars.canonTickDone = true;
			Canonization.weeklyTick();
		}
		Canonization.ensureSlave(slave);
		const chk = Canonization.eligible(slave);
		if (chk.ok) {
			const hint = (typeof ReligionText === "function")
				? ReligionText("canon.hint.L0.1", { name: slave.slaveName, pr: getPronouns(slave) }, "她有资格被封圣了。")
				: "她有资格被封圣了。";
			App.UI.DOM.appendNewElement("div", frag, hint, ["indent", "note"]);
		}
	}
	/* —— 敬虔带来的行为变化 + 束缚破裂事件 —— */
	if (vars && vars.religionTick && typeof App.Religion !== "undefined") {
		const info = vars.religionTick.effects.find(e => e.slave && e.slave.ID === slave.ID);
		const effLine = App.Religion.effectLine(info);
		if (effLine) { App.UI.DOM.appendNewElement("div", frag, effLine, ["indent"]); }
		if (slave._relRecoveredText && slave._relRecoveredWeek === V.week) {
			App.UI.DOM.appendNewElement("div", frag, slave._relRecoveredText, ["indent"]);
		}
		if (vars.religionTick.broke.some(s => s && s.ID === slave.ID)) {
			App.UI.DOM.appendNewElement("div", frag, App.Religion.breakLine(slave), ["indent", "note"]);
		}
	}
	return frag;
};

/* 详情页/交互用：一句可复用的显示文本 */
App.SlaveAssignment.pietyLine = function (slave) {
	if (typeof SlavePiety === "undefined" || !slave) { return ""; }
	return SlavePiety.describe(slave);
};
