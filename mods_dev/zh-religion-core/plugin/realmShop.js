/* realmShop.js —— 神域商店：物品 / 科技 / 魔法 / 建筑扩展
 *
 * 三个地方各卖自己的东西，货币也不同：
 *   地狱      ：钱 + 血（越买地狱越认你，天国越不认你）
 *   堕落神域  ：钱 + 变态度
 *   天国      ：只收好感，不收钱
 *
 * 买过的东西记在 V.religion.goods = {hell: [], fallen: [], heaven: []}，
 * 被动效果由 goodBonuses() 汇总，由 tickAll / combatMult / arenaEdge 读取。
 */
App.Religion = App.Religion || {};

App.Religion.GOODS = {
	hell: [
		{ id: "hornGauntlet", kind: "item", name: "角钉护手", cost: { cash: 45000, blood: 4 },
			/* 恶魔/魅魔战斗力再 +8% */
			desc: "从地狱门里递出来的护手，钉尖是活的。（战斗力 +8%，与其它加成合计不超过 +20%）" },
		{ id: "sulfurSalt", kind: "item", name: "硫磺盐", cost: { cash: 30000, blood: 3 },
			/* 献祭血腥收益 ×1.5 */
			desc: "撒在祭台上，血的味道会浓一半。" },
		{ id: "contractKnife", kind: "tech", name: "契约刻刀", cost: { cash: 80000, blood: 6 },
			/* 束缚封印每周衰减 −1 */
			desc: "刻条款的刀：刻得深，松得慢。" },
		{ id: "hellfire", kind: "magic", name: "硫火", cost: { cash: 120000, blood: 10 },
			/* 每周：恶魔/魅魔服从 +1，人类恐惧 +2 */
			desc: "不灭的火，烧的不是肉。" },
		{ id: "gateForge", kind: "building", name: "地狱门加固", cost: { cash: 150000, blood: 12 },
			/* 地狱门冷却 −1 周 */
			desc: "给门加上铁箍，它就开得更勤。" }
	],
	fallen: [
		{ id: "goldMask", kind: "item", name: "金箔面具", cost: { cash: 40000, kink: 4 },
			/* 每周 kink +2 */
			desc: "戴上它，脸就永远是那一张。" },
		{ id: "lagMirror", kind: "item", name: "慢半拍的镜子", cost: { cash: 55000, kink: 5 },
			/* 堕天使忠诚 +1/周 */
			desc: "镜子里的人总是晚一点才动。" },
		{ id: "showChoreo", kind: "tech", name: "演出编排", cost: { cash: 70000, kink: 6 },
			/* 堕天使竞技场加成再 +15% */
			desc: "把挨打排练成节目单。（竞技场加成 +15%，合计封顶 +20%）" },
		{ id: "charmIncense", kind: "magic", name: "魅惑香", cost: { cash: 110000, kink: 9 },
			/* 每周 kink +2，堕天使服从 +1 */
			desc: "点起来，房间里的人会自己靠过来。" },
		{ id: "fallenAltar", kind: "building", name: "堕落祭坛", cost: { cash: 160000, kink: 12 },
			/* 解锁堕落神域前哨站（R-C3 用） */
			desc: "祭坛立在城边，算是把门搬进了家。" }
	],
	heaven: [
		{ id: "holyFeather", kind: "item", name: "圣羽", cost: { rep: 12 },
			/* 真天使忠诚 +1/周 */
			desc: "一根不肯落地的羽毛。" },
		{ id: "silverCraft", kind: "tech", name: "银器工艺", cost: { rep: 18 },
			/* 教堂升级花费 −20% */
			desc: "银子敲得薄，声音才干净。" },
		{ id: "silentPrayer", kind: "magic", name: "静默祷", cost: { rep: 25 },
			/* 每周全城敬虔 +2 */
			desc: "不出声的祈祷，反而传得远。" },
		{ id: "bellTower", kind: "building", name: "钟塔", cost: { rep: 30 },
			/* 教堂最高等级 +1（可到 Ⅳ） */
			desc: "钟一响，全城都知道该抬头。" }
	]
};

App.Religion.GOOD_BY_ID = (function () {
	const map = {};
	for (const realmId of Object.keys(App.Religion.GOODS)) {
		for (const g of App.Religion.GOODS[realmId]) {
			map[g.id] = Object.assign({ realm: realmId }, g);
		}
	}
	return map;
})();

/** 已购清单 */
App.Religion.goods = function () {
	const r = App.Religion.ensureV();
	r.goods = r.goods || { hell: [], fallen: [], heaven: [] };
	for (const id of ["hell", "fallen", "heaven"]) {
		if (!Array.isArray(r.goods[id])) { r.goods[id] = []; }
	}
	return r.goods;
};

App.Religion.hasGood = function (goodId) {
	const g = App.Religion.goods();
	return g.hell.indexOf(goodId) !== -1 || g.fallen.indexOf(goodId) !== -1 || g.heaven.indexOf(goodId) !== -1;
};

/** 买一件：扣对应货币，记入清单 */
App.Religion.buyGood = function (realmId, goodId) {
	const g = App.Religion.GOOD_BY_ID[goodId];
	if (!g || g.realm !== realmId) { return { ok: false, msg: "神域不卖这个。" }; }
	if (App.Religion.hasGood(goodId)) { return { ok: false, msg: "已经买过了。" }; }
	const r = App.Religion.ensureV();
	const cost = g.cost || {};
	if (typeof cost.cash === "number" && V.cash < cost.cash) {
		return { ok: false, msg: "钱不够：要 " + cashFormat(cost.cash) + "。" };
	}
	if (typeof cost.blood === "number" && (r.blood || 0) < cost.blood) {
		return { ok: false, msg: "血不够：要 " + cost.blood + " 点血腥度。" };
	}
	if (typeof cost.kink === "number" && (r.kink || 0) < cost.kink) {
		return { ok: false, msg: "变态度不够：要 " + cost.kink + " 点。" };
	}
	if (typeof cost.rep === "number" && App.Religion.realmRep(realmId) < cost.rep) {
		return { ok: false, msg: "好感不够：要 " + cost.rep + " 点。" };
	}

	if (typeof cost.cash === "number") { cashX(-cost.cash, "other"); }
	if (typeof cost.blood === "number") { r.blood = Math.max(0, (r.blood || 0) - cost.blood); }
	if (typeof cost.kink === "number") { r.kink = Math.max(0, (r.kink || 0) - cost.kink); }
	if (typeof cost.rep === "number") { App.Religion.addRealmRep(realmId, -cost.rep); }

	App.Religion.goods()[realmId].push(goodId);
	const body = (typeof ReligionText !== "undefined")
		? ReligionText("good." + realmId + "." + goodId + ".L1.1", {}, "")
		: "";
	return { ok: true, msg: "【" + g.name + "】到手。" + (body ? " " + body : ""), good: g };
};

/** 汇总被动效果（tickAll / 战斗 / 教堂读这里） */
App.Religion.goodBonuses = function () {
	const out = {
		demonCombat: 1,          /* 恶魔系战斗力额外倍率 */
		fellenArena: 0,          /* 堕天使竞技场额外加成 */
		sealDecayCut: 0,         /* 封印衰减减少量 */
		sacrificeBlood: 1,       /* 献祭血腥收益倍率 */
		kinkPerWeek: 0,
		pietyPerWeek: 0,
		fellenDevotionPerWeek: 0,
		trueAngelDevotionPerWeek: 0,
		demonObediencePerWeek: 0,
		humanFearPerWeek: 0,
		fellenObediencePerWeek: 0,
		hellCooldownCut: 0,
		chapelMaxBonus: 0,
		chapelCostFactor: 1,
		outpostUnlocked: { fallen: false }
	};
	if (App.Religion.hasGood("hornGauntlet")) { out.demonCombat = 1.08; }
	if (App.Religion.hasGood("showChoreo")) { out.fellenArena = 0.15; }
	if (App.Religion.hasGood("contractKnife")) { out.sealDecayCut = 1; }
	if (App.Religion.hasGood("sulfurSalt")) { out.sacrificeBlood = 1.5; }
	if (App.Religion.hasGood("hellfire")) { out.demonObediencePerWeek = 1; out.humanFearPerWeek = 2; }
	if (App.Religion.hasGood("gateForge")) { out.hellCooldownCut = 1; }
	if (App.Religion.hasGood("goldMask")) { out.kinkPerWeek += 2; }
	if (App.Religion.hasGood("charmIncense")) { out.kinkPerWeek += 2; out.fellenObediencePerWeek = 1; }
	if (App.Religion.hasGood("lagMirror")) { out.fellenDevotionPerWeek = 1; }
	if (App.Religion.hasGood("holyFeather")) { out.trueAngelDevotionPerWeek = 1; }
	if (App.Religion.hasGood("silentPrayer")) { out.pietyPerWeek += 2; }
	if (App.Religion.hasGood("silverCraft")) { out.chapelCostFactor = 0.8; }
	if (App.Religion.hasGood("bellTower")) { out.chapelMaxBonus = 1; }
	if (App.Religion.hasGood("fallenAltar")) { out.outpostUnlocked.fallen = true; }
	return out;
};

/** 每周被动：由 tickAll 调用一次 */
App.Religion.applyGoodWeekly = function (slaves) {
	const b = App.Religion.goodBonuses();
	const r = App.Religion.ensureV();
	const out = { kink: 0, piety: 0, lines: [] };
	if (b.kinkPerWeek) {
		r.kink = Math.min(100, (r.kink || 0) + b.kinkPerWeek);
		out.kink = b.kinkPerWeek;
	}
	if (b.pietyPerWeek) {
		const list = Array.isArray(slaves) ? slaves : [];
		for (const s of list) {
			if (s && typeof s.piety === "number") { s.piety = Math.min(100, s.piety + b.pietyPerWeek); }
		}
		out.piety = b.pietyPerWeek;
	}
	if (b.demonObediencePerWeek || b.humanFearPerWeek || b.fellenObediencePerWeek
		|| b.fellenDevotionPerWeek || b.trueAngelDevotionPerWeek) {
		const list = Array.isArray(slaves) ? slaves : [];
		for (const s of list) {
			if (!s) { continue; }
			const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(s) : "human";
			if (t === "demonBorn" || t === "demonMade") {
				if (b.demonObediencePerWeek && typeof s.obedience === "number") { s.obedience = Math.min(100, s.obedience + b.demonObediencePerWeek); }
			} else if (t === "human") {
				if (b.humanFearPerWeek && typeof s.fear === "number") { s.fear = Math.min(100, s.fear + b.humanFearPerWeek); }
			} else if (t === "angelFalse") {
				if (b.fellenObediencePerWeek && typeof s.obedience === "number") { s.obedience = Math.min(100, s.obedience + b.fellenObediencePerWeek); }
				if (b.fellenDevotionPerWeek && typeof s.devotion === "number") { s.devotion = Math.min(100, s.devotion + b.fellenDevotionPerWeek); }
			} else if (t === "angelTrue") {
				if (b.trueAngelDevotionPerWeek && typeof s.devotion === "number") { s.devotion = Math.min(100, s.devotion + b.trueAngelDevotionPerWeek); }
			}
		}
	}
	return out;
};

/** 商店渲染（挂在神域页面每个势力下面） */
App.Religion.renderShop = function (realmId, refresh) {
	const frag = new DocumentFragment();
	const list = App.Religion.GOODS[realmId] || [];
	if (!list.length) { return frag; }
	App.UI.DOM.appendNewElement("p", frag, "—— 货架 ——", "note");
	const KIND_CN = { item: "物品", tech: "科技", magic: "魔法", building: "建筑扩展" };
	for (const g of list) {
		const row = document.createElement("div");
		const owned = App.Religion.hasGood(g.id);
		const price = [];
		if (g.cost.cash) { price.push(cashFormat(g.cost.cash)); }
		if (g.cost.blood) { price.push("血 " + g.cost.blood); }
		if (g.cost.kink) { price.push("变态度 " + g.cost.kink); }
		if (g.cost.rep) { price.push("好感 " + g.cost.rep); }
		App.UI.DOM.appendNewElement("div", row, `[${KIND_CN[g.kind] || g.kind}] ${g.name}　${price.join(" + ")}`);
		App.UI.DOM.appendNewElement("div", row, g.desc, "note");
		if (owned) {
			App.UI.DOM.appendNewElement("div", row, "（已拥有）", "note");
		} else {
			const btn = document.createElement("p");
			btn.append(App.UI.DOM.link("买下", () => {
				const res = App.Religion.buyGood(realmId, g.id);
				if (typeof refresh === "function") { refresh(); }
				return res.ok ? res.msg : "失败：" + res.msg;
			}));
			row.append(btn);
		}
		frag.append(row);
	}
	return frag;
};
