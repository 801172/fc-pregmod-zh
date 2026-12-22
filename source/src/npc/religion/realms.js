/* realms.js —— 三神域（地狱 / 天国 / 堕落神域）：谁住哪、谁能被买、谁能被抢
 *
 * 设计已锁定要点：
 *   · 地狱（hell）      = 恶魔的地盘：原生恶魔 + 转化恶魔（男=恶魔、女=魅魔）
 *   · 天国（heaven）    = 真天使的地盘：不卖，只"认可"
 *   · 堕落神域（fallen）= 堕天使（原"伪天使"）的地图，专属，不出别的种族
 *
 * 本文件只放数据与判定，不放 UI：UI 在 religionRealmPage 里（R-C1 再做）。
 */
App.Religion = App.Religion || {};

App.Religion.REALMS = {
	hell: {
		id: "hell",
		name: "地狱",
		gate: "地狱门",
		types: ["demonBorn", "demonMade"],
		cn: "恶魔与魅魔的地盘：血腥度越高门越开，代价是血。",
		/* 交易货币：血 + 现金；不认"认可" */
		currency: "blood",
		sellable: true,
		cooldown: 3
	},
	heaven: {
		id: "heaven",
		name: "天国",
		gate: "天国门",
		types: ["angelTrue"],
		cn: "真天使的地盘：不卖，只给认可。付钱反而降好感。",
		currency: "recognition",
		sellable: false,
		cooldown: 1
	},
	fallen: {
		id: "fallen",
		name: "堕落神域",
		gate: "堕落神域",
		types: ["angelFalse"],
		cn: "堕天使的地图：她本来就属于这里，只有这里出的她才算「回家」。",
		currency: "kink",
		sellable: true,
		cooldown: 2
	}
};

/** 这只奴隶属于哪个神域（人类返回 null） */
App.Religion.realmOf = function (slave) {
	if (!slave || typeof RaceProfile === "undefined") { return null; }
	const t = RaceProfile.typeOf(slave);
	for (const id of Object.keys(App.Religion.REALMS)) {
		if (App.Religion.REALMS[id].types.indexOf(t) !== -1) { return App.Religion.REALMS[id]; }
	}
	return null;
};

/** 该神域能否"买"这种奴隶（天国永远 false：只给认可） */
App.Religion.canBuy = function (realmId, slave) {
	const r = App.Religion.REALMS[realmId];
	if (!r || !r.sellable || !slave) { return false; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return r.types.indexOf(t) !== -1;
};

/** 关系值（−100..100）：三个轴各自独立 */
App.Religion.realmRep = function (realmId) {
	const r = App.Religion.ensureV();
	r.realmRep = r.realmRep || { hell: 0, heaven: 0, fallen: 0 };
	if (typeof r.realmRep[realmId] !== "number") { r.realmRep[realmId] = 0; }
	return r.realmRep[realmId];
};

/** 改关系值，返回变化后的值 */
App.Religion.addRealmRep = function (realmId, delta) {
	const r = App.Religion.ensureV();
	r.realmRep = r.realmRep || { hell: 0, heaven: 0, fallen: 0 };
	const cur = App.Religion.realmRep(realmId);
	let v = cur + delta;
	if (v > 100) { v = 100; }
	if (v < -100) { v = -100; }
	r.realmRep[realmId] = v;
	return v;
};

/** 每个神域现在"进不进得去"：门槛按设计锁定值 */
App.Religion.realmAccess = function (realmId) {
	const r = App.Religion.ensureV();
	const out = { ok: true, reason: "", rep: App.Religion.realmRep(realmId) };
	if (realmId === "hell") {
		/* sacrificeStreak = 连续无献祭周数；地狱要的是"最近的血"，所以它要小 */
		if ((r.blood || 0) < 40) { out.ok = false; out.reason = "地狱门要血腥度 40 才认得你（现在 " + (r.blood || 0) + "）"; }
		if ((r.sacrificeStreak || 0) > 2) { out.ok = false; out.reason = out.reason || "献祭太久了：地狱门要闻得到最近的血（2 周内）"; }
	} else if (realmId === "heaven") {
		if (App.Religion.realmRep("heaven") < 60) { out.ok = false; out.reason = "天国还没认可你（好感 " + App.Religion.realmRep("heaven") + "/60）"; }
		if ((r.blood || 0) > 25) { out.ok = false; out.reason = "血腥度太高，天国门不会为你开（" + (r.blood || 0) + "/25）"; }
		if ((r.sacrificeStreak || 0) < 8) { out.ok = false; out.reason = out.reason || "最近有过献祭：天国闻得到血（需连续 8 周干净，现 " + (r.sacrificeStreak || 0) + " 周）"; }
	} else if (realmId === "fallen") {
		if ((r.kink || 0) < 50) { out.ok = false; out.reason = "堕落神域只对变态度 50 以上的人开门（现在 " + (r.kink || 0) + "）"; }
		if (r.path !== "self" && r.path !== "ascension" && r.path !== "infernal") {
			out.ok = false; out.reason = out.reason || "先选一条路线，神域才认你";
		}
	}
	return out;
};

/** 三势力一览（给页面用） */
App.Religion.realmsOverview = function () {
	const lines = [];
	for (const id of Object.keys(App.Religion.REALMS)) {
		const r = App.Religion.REALMS[id];
		const acc = App.Religion.realmAccess(id);
		lines.push({
			id: id,
			name: r.name,
			gate: r.gate,
			cn: r.cn,
			rep: acc.rep,
			ok: acc.ok,
			reason: acc.reason,
			sellable: r.sellable,
			types: r.types.slice()
		});
	}
	return lines;
};


/* ===== 神域外交：三族两两之间的关系（-100..100） =====
 * 固定底子 + 你与两方的好感差（每 4 点差 = 1 点关系），实时计算、不做存档字段。
 */
App.Religion.REALM_PAIRS = [
	{ id: "hell-heaven", a: "hell", b: "heaven", base: -80, why: "神与魔共祀一座城是不可能的：天国看见地狱门就不肯再开门" },
	{ id: "hell-fallen", a: "hell", b: "fallen", base: -35, why: "魔鬼瞧不上堕天使：一个还念着旧主，一个早就反了" },
	{ id: "fallen-heaven", a: "fallen", b: "heaven", base: -60, why: "天国把堕天使当叛徒：金箔、紫绸、镜面全是她堕落的证据" }
];

App.Religion.relationLabel = function (v) {
	if (v >= 50) { return "同盟"; }
	if (v >= 10) { return "友好"; }
	if (v > -10) { return "中立"; }
	if (v > -50) { return "冷淡"; }
	return "死敌";
};

App.Religion.realmRelation = function (pairId) {
	const p = (App.Religion.REALM_PAIRS || []).find(x => x.id === pairId);
	if (!p) { return { value: 0, label: "中立", why: "" }; }
	const ra = App.Religion.realmRep(p.a);
	const rb = App.Religion.realmRep(p.b);
	let v = p.base + Math.round((ra - rb) / 4);
	if (v > 100) { v = 100; }
	if (v < -100) { v = -100; }
	return { value: v, label: App.Religion.relationLabel(v), why: p.why, a: p.a, b: p.b };
};

App.Religion.realmDiplomacy = function () {
	return (App.Religion.REALM_PAIRS || []).map(p => {
		const rel = App.Religion.realmRelation(p.id);
		return { id: p.id, a: p.a, b: p.b, value: rel.value, label: rel.label, why: rel.why };
	});
};
