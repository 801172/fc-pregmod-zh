/* celestialDefile.js —— 竞技场战败：真天使的两条命运
 *
 * 已接进原版竞技场（source/src/facilities/pit/fights/0_nonLethalRandom.js 的 923 行）：
 *   该行原本是 `App.Events.addParagraph(parent, [...rape(), ...rapeEffects()]);`
 *   现在先问 `App.Religion.pitDefile(loser, winner)`：
 *     · 返回数组 → 用我们的文本，原版那一段不出现（机制也不再跑）
 *     · 返回 null → 完全走原版
 *
 * 真天使两态：
 *   未飞升（V.religion.path !== "ascension" 或未封圣）→ **玷污**：纯洁被打破、她哭了
 *   已飞升 → **没事**：对手/野兽被直接赶走，她一根头发都没乱
 *
 * 其他种族：暂走原版（他们的差异由 fight.lose.* 与战败后果 onDefeat 负责）
 */
App.Religion = App.Religion || {};

/** 是否"已走真飞升线"：路线为圣耀，且她本人已封圣（或至圣） */
App.Religion.isAscended = function (slave) {
	if (!slave) { return false; }
	if (typeof Canonization === "undefined") { return false; }
	const r = Canonization.ensureV();
	if (r.path !== "ascension") { return false; }
	const stage = (typeof slave.canonStage === "number") ? slave.canonStage : 0;
	if (stage >= 2) { return true; }              /* canonized / apotheosis */
	if (typeof slave.saintName === "string" && slave.saintName.length > 0) { return true; }
	return false;
};

/** 她可以被玷污吗（人类/堕天使/恶魔都照原版走，这里只管真天使） */
App.Religion.canBeDefiled = function (slave) {
	if (!slave) { return true; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t !== "angelTrue") { return true; }
	return !App.Religion.isAscended(slave);
};

/** 取一段竞技场战败文本；返回 null 表示"交回原版" */
App.Religion.pitDefile = function (loser, winner) {
	if (!loser) { return null; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(loser) : "human";
	if (t !== "angelTrue") { return null; }

	const winName = (winner && winner.slaveName) ? winner.slaveName : "对手";
	const params = {
		name: loser.slaveName,
		winner: winName,
		pr: (typeof getPronouns === "function") ? getPronouns(loser) : {}
	};

	if (App.Religion.isAscended(loser)) {
		/* 飞升之后：碰不到她 */
		App.Religion.markAscendedEndurance(loser);
		const id = "fight.pit.angelTrue.ascended.L1.1";
		const line = (typeof ReligionText !== "undefined")
			? ReligionText(id, params, "")
			: "";
		return [
			line || `${winName} 冲上来的一瞬间，${loser.slaveName} 身上的光把整座场地照白了一秒。`,
			`等光收起来，${winName} 已经在墙边，站都站不稳。${loser.slaveName} 自己站起来，一根头发都没乱。`,
			`她看你的眼神没有变——像在等你解释，为什么把她放进这种地方。`
		];
	}

	/* 未飞升：纯洁被打破 */
	App.Religion.markDefiled(loser);
	const id2 = "fight.defile.angelTrue.L1.1";
	const line2 = (typeof ReligionText !== "undefined")
		? ReligionText(id2, params, "")
		: "";
	return [
		line2 || `${loser.slaveName} 倒下去的时候还在试图撑住，手指在垫子上抓了两下。`,
		`${winName} 压上来的时候，她第一次没有说"不"，只是把脸转开——那比反抗更难看。`,
		`她哭了。不是求饶的哭，是那种"原来真的会这样"的哭。`,
		`结束后她还躺在那儿，很久才自己坐起来，把散开的头发一根一根拨回去。`
	];
};

/** 被玷污的后果：破碎 */
App.Religion.markDefiled = function (slave) {
	if (!slave) { return; }
	if (typeof slave.fear === "number") { slave.fear = Math.min(100, slave.fear + 3); }
	if (typeof slave.devotion === "number") { slave.devotion = Math.max(-100, slave.devotion - 2); }
	if (typeof slave.piety === "number") { slave.piety = Math.max(0, slave.piety - 5); }
	slave.defiled = true;
	slave.defiledWeek = (typeof V !== "undefined" && V.week) ? V.week : 0;
	if (typeof App.Religion.ensureV === "function") {
		const rr = App.Religion.ensureV();
		rr.defiledCount = (rr.defiledCount || 0) + 1;
	}
};

/** 飞升之后被打也不折：反而更信 */
App.Religion.markAscendedEndurance = function (slave) {
	if (!slave) { return; }
	if (typeof slave.devotion === "number") { slave.devotion = Math.min(100, slave.devotion + 2); }
	if (typeof slave.piety === "number") { slave.piety = Math.min(100, slave.piety + 3); }
	slave.untouched = true;
	slave.untouchedWeek = (typeof V !== "undefined" && V.week) ? V.week : 0;
};

/** 状态一行（信仰标签用） */
App.Religion.defileLine = function (slave) {
	if (!slave) { return ""; }
	if (slave.defiled) { return "已被玷污过（第 " + (slave.defiledWeek || 0) + " 周）：她还记得。"; }
	if (slave.untouched) { return "飞升之后被打过，但没被碰到（第 " + (slave.untouchedWeek || 0) + " 周）。"; }
	return "";
};
