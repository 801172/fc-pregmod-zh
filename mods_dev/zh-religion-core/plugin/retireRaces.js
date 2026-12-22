/* retireRaces.js —— 三族的退休：告别与探访文本都换口径
 *
 * 退休公民 mod（source/src/npc/retiredCitizens.js）原本只有人类口径的 12 段场景。
 * 这里给真天使 / 堕天使 / 恶魔各写一套：
 *   退休当天 → retire.farewell.<race>
 *   平时聊天 → retire.chat.<race>
 *   送礼    → retire.gift.<race>
 *   共度一夜 → retire.intimate.<race>
 *   好感 ≥60 的亲近档 → retire.close.<race>
 *
 * 人类仍然用原版那 12 段，我们一个字不动。
 */
App.Religion = App.Religion || {};

App.Religion.RETIRE_RACES = { angelTrue: "真天使", angelFalse: "堕天使", demonBorn: "恶魔", demonMade: "转化恶魔" };

/** 退休记录 / 奴隶 → 种族 */
App.Religion.retireRace = function (rec) {
	if (!rec) { return "human"; }
	if (rec.race) { return rec.race; }
	/* 记录里存着一份 clone 的奴隶 */
	if (rec.slave && typeof RaceProfile !== "undefined") { return RaceProfile.typeOf(rec.slave); }
	return "human";
};

/** 直接对奴隶取种族（retiredCitizens 建档时用） */
App.Religion.retireRaceOf = function (slave) {
	if (!slave) { return "human"; }
	return (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
};

/** 探访场景：有专属文本就返回，没有就交回原版 */
App.Religion.retireScene = function (rec, kind) {
	if (typeof ReligionText === "undefined" || !rec) { return null; }
	const race = App.Religion.retireRace(rec);
	if (race === "human") { return null; }
	const t = (race === "demonMade") ? "demonBorn" : race;
	const close = (rec.affection || 0) >= 60;
	const KIND = { chat: "chat", gift: "gift", intimate: "intimate", intimate2: "intimate" };
	if (close) {
		const closeTxt = ReligionText("retire.close." + t + ".L1.1", { name: rec.name || "她" }, "");
		if (closeTxt) { return closeTxt; }
	}
	const k = KIND[kind] || "chat";
	const txt = ReligionText("retire." + k + "." + t + ".L1.1", { name: rec.name || "她" }, "");
	return txt || null;
};

/** 退休当天的一段（挂在 retire.js 的职工退休叙述后面） */
App.Religion.retireFarewell = function (slave) {
	if (typeof ReligionText === "undefined" || !slave) { return null; }
	const race = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (race === "human") { return null; }
	const t = (race === "demonMade") ? "demonBorn" : race;
	const txt = ReligionText("retire.farewell." + t + ".L1.1", { name: slave.slaveName || "她" }, "");
	return txt ? [txt] : null;
};

/* ===== 回自己族域，以及高好感把她叫回来 ===== */

/** 退休时登记：三族回各自的神域，不进公民名册 */
App.Religion.registerReturnee = function (rec) {
	if (!rec) { return null; }
	const race = App.Religion.retireRace(rec);
	if (race === "human") { return null; }
	const r = App.Religion.ensureV();
	if (!Array.isArray(r.realmReturnees)) { r.realmReturnees = []; }
	if (r.realmReturnees.some(x => x.id === rec.id)) { return null; }
	const REALM_OF = { angelTrue: "heaven", angelFalse: "fallen", demonBorn: "hell", demonMade: "hell" };
	const entry = {
		id: rec.id,
		name: rec.name,
		race: race,
		realm: REALM_OF[race] || "hell",
		week: rec.retiredWeek || 0,
		affection: rec.affection || 0,
		slave: rec.slave || null
	};
	r.realmReturnees.push(entry);
	return entry;
};

App.Religion.realmReturnees = function () {
	const r = App.Religion.ensureV();
	if (!Array.isArray(r.realmReturnees)) { r.realmReturnees = []; }
	return r.realmReturnees;
};

/** 高好感才叫得回来 */
App.Religion.canRecall = function (entry) {
	return !!entry && (entry.affection || 0) >= 60;
};

/** 召回：真的把她放回奴隶池 */
App.Religion.recallReturnee = function (entry) {
	if (!entry) { return { ok: false, msg: "没有这个人。" }; }
	if (!App.Religion.canRecall(entry)) {
		return { ok: false, msg: "她不会为这点感情回来。好感要到 60。" };
	}
	if (typeof addSlave !== "function") { return { ok: false, msg: "现在没法把奴隶加回池里。" }; }
	const clone = (typeof window !== "undefined" && window.clone) ? window.clone
		: ((typeof clone === "function") ? clone : null);
	if (!clone || !entry.slave) { return { ok: false, msg: "档案不完整，找不回她的身体。" }; }
	const back = clone(entry.slave);
	back.assignment = "rest";
	back.slaveName = entry.name;
	if (typeof V !== "undefined" && V.slaves && V.slaves.has && V.slaves.has(back.ID)) {
		return { ok: false, msg: "她已经在你的池里了。" };
	}
	addSlave(back);
	const list = App.Religion.realmReturnees();
	const i = list.findIndex(x => x.id === entry.id);
	if (i >= 0) { list.splice(i, 1); }
	if (typeof ReligionText !== "undefined") {
		const t = (entry.race === "demonMade") ? "demonBorn" : entry.race;
		const txt = ReligionText("retire.recall." + t + ".L1.1", { name: entry.name }, "");
		return { ok: true, msg: txt || "她回来了。", devotion: 0 };
	}
	return { ok: true, msg: "她回来了。" };
};

/** 退休当天的去向（三族专用） */
App.Religion.realmFarewell = function (slave) {
	if (typeof ReligionText === "undefined" || !slave) { return null; }
	const race = App.Religion.retireRaceOf(slave);
	if (race === "human") { return null; }
	const t = (race === "demonMade") ? "demonBorn" : race;
	const txt = ReligionText("retire.realm." + t + ".L1.1", { name: slave.slaveName || "她" }, "");
	return txt ? [txt] : null;
};
