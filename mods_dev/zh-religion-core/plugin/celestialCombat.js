/* celestialCombat.js —— 三种存在的战斗力差异 + 战斗文本入口
 *
 * 战斗力（deadliness 倍率，已接进 source/src/js/utilsSlave.js 的 deadliness() 末尾）：
 *   human       ×1.00  —— 基线：会怕、会崩
 *   angelTrue   ×0.85  —— 娇贵，不擅斗；但意志高、不肯崩
 *   angelFalse  ×1.05  —— 华丽型：竞技场观众加成，输也输得像节目
 *   demonBorn   ×1.25  —— 凶悍，怕的东西少
 *   demonMade   ×1.15  —— 同恶魔但还留着人的犹豫
 *
 * 战斗文本（本地模型写，槽位批 7 的 fight.*）：
 *   fight.guard.<类型>.L1.x     —— 当保镖时的一幕
 *   fight.pit.<类型>.L1/L2.x    —— 竞技场
 *   fight.lose.<类型>.L1/L2.x   —— 战败后的色色
 */
App.Religion = App.Religion || {};

/* 战斗加成封顶：任何来源的额外加成最高 +20% */
App.Religion.BONUS_CAP = 0.20;

/* 战斗倍率表（种族键与 Canonization.TYPES 一致） */
App.Religion.RACE_COMBAT = {
	human: { mult: 1.0, fear: 0, will: 0, cn: "人类：会怕会崩" },
	angelTrue: { mult: 1.05, fear: 0, will: 15, cn: "真天使：与堕天使同战力，不崩" },
	angelFalse: { mult: 1.05, fear: 0, will: 8, cn: "堕天使：把打架变成节目" },
	demonBorn: { mult: 1.25, fear: -10, will: 10, cn: "恶魔/魅魔：凶悍，怕得少" },
	demonMade: { mult: 1.15, fear: -5, will: 5, cn: "转化恶魔/魅魔：凶，但还会犹豫" }
};

/** 对战某目标时的总战斗倍率（含克制与兵种） */
App.Religion.combatVs = function (attacker, defender) {
	let mult = App.Religion.combatMult(attacker);
	const bonus = (typeof App.Religion.counterBonus === "function") ? App.Religion.counterBonus(attacker, defender) : 0;
	const troop = (typeof App.Religion.troopBonus === "function") ? App.Religion.troopBonus(attacker) : 0;
	const extra = Math.min(App.Religion.BONUS_CAP, bonus + troop);
	return mult * (1 + extra);
};

/** 该奴隶的战斗倍率（未识别的种族按人类算） */
App.Religion.combatMult = function (slave) {
	if (!slave) { return 1; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const row = App.Religion.RACE_COMBAT[t];
	let mult = (row && typeof row.mult === "number") ? row.mult : 1;
	if (typeof App.Religion.goodBonuses === "function") {
		const b = App.Religion.goodBonuses();
		if (b.demonCombat !== 1 && (t === "demonBorn" || t === "demonMade")) {
			const extra = Math.min(App.Religion.BONUS_CAP, b.demonCombat - 1);
			mult *= (1 + extra);
		}
	}
	return mult;
};

/** 战败后恐惧变化倍率：恶魔不那么怕，天使反而更不容易崩 */
App.Religion.defeatFearMult = function (slave) {
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const row = App.Religion.RACE_COMBAT[t];
	if (!row) { return 1; }
	/* fear 字段是"恐惧偏移"，正数=更容易怕 */
	return 1 + (row.fear / 100);
};

/** 竞技场表现加成：堕天使在观众面前额外发挥 */
App.Religion.arenaEdge = function (slave) {
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const extra = (typeof App.Religion.goodBonuses === "function") ? App.Religion.goodBonuses().fellenArena : 0;
	let edge = 0;
	if (t === "angelFalse") { edge = 0.10 + extra; }
	else if (t === "demonBorn") { edge = 0.05; }
	return Math.min(App.Religion.BONUS_CAP, edge);
};

/** 战斗文本槽 id：scene = guard / pit / lose */
App.Religion.fightId = function (slave, scene, level, n) {
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const lvl = (level === 2) ? 2 : 1;
	return "fight." + scene + "." + t + ".L" + lvl + "." + (n || 1);
};

/** 取战斗文本（未回填时返回空串，游戏侧不退化成乱码） */
App.Religion.fightLine = function (slave, scene, level, n) {
	if (typeof ReligionText === "undefined" || !slave) { return ""; }
	const id = App.Religion.fightId(slave, scene, level, n);
	return ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "");
};

/** 战败结算：按种族给不同后果（供竞技场/据点战斗复用时调用） */
App.Religion.onDefeat = function (slave) {
	if (!slave) { return { fear: 0, devotion: 0, cn: "" }; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const out = { fear: 0, devotion: 0, cn: App.Religion.RACE_COMBAT[t] ? App.Religion.RACE_COMBAT[t].cn : "" };
	if (t === "angelTrue") { out.fear = 1; out.devotion = -1; }
	else if (t === "angelFalse") { out.fear = 2; out.devotion = 1; }
	else if (t === "demonBorn") { out.fear = 3; out.devotion = -2; }
	else if (t === "demonMade") { out.fear = 2; out.devotion = -1; }
	else { out.fear = 4; out.devotion = -1; }
	return out;
};

/** 页面/提示用的一行说明 */
App.Religion.combatLine = function (slave) {
	if (!slave) { return ""; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const row = App.Religion.RACE_COMBAT[t];
	if (!row) { return ""; }
	const mult = Math.round(row.mult * 100);
	return row.cn + "（战斗力 " + mult + "%，加成上限 +20%）";
};


/* ===== 三族兵种克制：接进真实战事（入侵 / 攻打老巢）===== */
App.Religion.FACTION_TYPE = { hell: "demonBorn", fallen: "angelFalse", heaven: "angelTrue" };
App.Religion.ENEMY_TYPE = { demon: "demonBorn", succubus: "demonMade", fallen: "angelFalse", angel: "angelTrue" };

/** 造一个只带种族字段的假对象，喂给 counterBonus（它只读 RaceProfile.typeOf） */
App.Religion.typeFakeSlave = function (type) {
	if (type === "angelTrue") { return { celestialType: "angel", angelTruth: 1 }; }
	if (type === "angelFalse") { return { celestialType: "angel", angelTruth: 2 }; }
	if (type === "demonBorn") { return { celestialType: "demon", demonOrigin: "born" }; }
	if (type === "demonMade") { return { celestialType: "demon", demonOrigin: "made" }; }
	return { celestialType: "human" };
};

/** 我方阵营 vs 敌方类型：返回 { edge: -0.15..+0.15, label, ours, theirs } */
App.Religion.warCounter = function (ownFaction, enemyKey) {
	const oursT = App.Religion.FACTION_TYPE[ownFaction] || "human";
	const theirsT = App.Religion.ENEMY_TYPE[enemyKey] || "human";
	const ours = App.Religion.typeFakeSlave(oursT);
	const theirs = App.Religion.typeFakeSlave(theirsT);
	const a = (typeof App.Religion.counterBonus === "function") ? (App.Religion.counterBonus(ours, theirs) || 0) : 0;
	const b = (typeof App.Religion.counterBonus === "function") ? (App.Religion.counterBonus(theirs, ours) || 0) : 0;
	let edge = a - b;
	if (edge > 0.15) { edge = 0.15; }
	if (edge < -0.15) { edge = -0.15; }
	const pct = Math.round(edge * 100);
	const label = edge > 0 ? ("克制 +" + pct + "%") : (edge < 0 ? ("被克制 " + pct + "%") : "互不克制");
	return { edge: edge, label: label, ours: oursT, theirs: theirsT };
};
