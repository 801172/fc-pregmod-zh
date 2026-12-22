/* childRaces.js —— 三族的孩子去处：按「个体的虔诚与信任」决定，而不是阵营好感
 *
 * 原版（source/src/js/birth/birth.js destinationForBabies）三条去处，本来就是给人类孩子设计的：
 *   "an orphanage"    → V.slaveOrphanageTotal    奴隶孤儿院
 *   "a citizen school" → V.citizenOrphanageTotal  公民学校
 *   "a private school" → V.privateOrphanageTotal  私下培养
 *   另有 "breeder schools" / "the market"
 *
 * 人类：完全走原版，我们一个字都不动。
 * 三族：同一时刻有**自己的三条**（名字、效果、许可条件都不同），驱动量只有一个：
 *   虔诚 piety 与 信任 trust（个体数值），不看阵营好感。
 *
 * 在意程度：
 *   恶魔   care = (piety + trust) / 2      <20 不管不顾 / 20-59 有意见 / ≥60 很在意
 *   堕天使 care = min(piety, trust)         <25 野蛮（可吃）/ 40-69 认账 / ≥70 要面子
 *   真天使 不随数值变：永远极在意，永远不许送奴隶孤儿院
 *
 * 吃孩子：恶魔与堕天使，只在 piety < 20 且 trust < 25（或心智破碎）时出现。
 * 专属（最高好感 = piety ≥ 80 且 trust ≥ 70）：三族各一条。
 */
App.Religion = App.Religion || {};

App.Religion.CHILD_ROUTES = {
	demonBorn: {
		shelf: { cn: "市集货架", dest: "an orphanage", need: 0, note: "送到奴隶孤儿院，将来是货" },
		nest: { cn: "窝里养", dest: "a private school", need: 0, note: "养在自己身边，血腥味里长大" },
		barracks: { cn: "兵营摇篮", dest: "a private school", need: 60, note: "交给兵营，将来是兵" },
		special: { cn: "窝里的王", dest: "a private school", need: 90, note: "兵营与家之间，两边都认它" }
	},
	demonMade: {
		shelf: { cn: "市集货架", dest: "an orphanage", need: 0, note: "送到奴隶孤儿院，将来是货" },
		nest: { cn: "窝里养", dest: "a private school", need: 0, note: "养在自己身边，它还记得自己曾经是人" },
		barracks: { cn: "兵营摇篮", dest: "a private school", need: 60, note: "交给兵营，将来是兵" },
		special: { cn: "窝里的王", dest: "a private school", need: 90, note: "两边都认它，这很少见" }
	},
	angelFalse: {
		stage: { cn: "带着上台", dest: "a private school", need: 40, note: "在舞台边长大，观众都认识它" },
		gold: { cn: "金箔包着", dest: "a private school", need: 0, note: "藏起来，包好，等它值钱" },
		sale: { cn: "卖掉", dest: "an orphanage", need: 0, note: "换钱，她记账" },
		special: { cn: "谢幕继承", dest: "a private school", need: 90, note: "她把自己的节目留给孩子" }
	},
	angelTrue: {
		church: { cn: "交给教堂", dest: "a private school", need: 0, note: "教堂里长大，有人替它念" },
		own: { cn: "她自己养", dest: "a private school", need: 0, note: "她抱着，谁也不给" },
		school: { cn: "做公民", dest: "a citizen school", need: 0, note: "让它做公民，她心碎但同意" },
		special: { cn: "白石摇篮", dest: "a private school", need: 90, note: "记名于教堂，孩子的名字在白石上" }
	},
	human: {
		shelf: { cn: "奴隶孤儿院", dest: "an orphanage", need: 0, note: "原版" },
		school: { cn: "公民学校", dest: "a citizen school", need: 0, note: "原版" },
		private: { cn: "私下培养", dest: "a private school", need: 0, note: "原版" }
	}
};

/** 在意程度（0/1/2）：驱动量只有虔诚与信任 */
App.Religion.childCare = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const piety = (slave && typeof slave.piety === "number") ? slave.piety : 0;
	const trust = (slave && typeof slave.trust === "number") ? slave.trust : 0;
	if (t === "angelTrue") { return 2; }
	if (t === "angelFalse") {
		const m = Math.min(piety, trust);
		const LV = [0, 1, 2];
		return LV[m >= 70 ? 2 : (m >= 25 ? 1 : 0)];
	}
	if (t === "demonBorn" || t === "demonMade") {
		const c = (piety + trust) / 2;
		const LV = [0, 1, 2];
		return LV[c >= 60 ? 2 : (c >= 20 ? 1 : 0)];
	}
	return 0;
};

App.Religion.childCareCn = function (slave) {
	const CN = ["不管不顾", "有意见", "很在意"];
	return CN[App.Religion.childCare(slave)];
};

/** 能不能吃：恶魔与堕天使，低虔诚 + 低信任 */
App.Religion.canEatChild = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t !== "demonBorn" && t !== "demonMade" && t !== "angelFalse") { return false; }
	const MB = (typeof Fetish !== "undefined" && slave.fetish === Fetish.MINDBROKEN);
	const piety = (slave && typeof slave.piety === "number") ? slave.piety : 0;
	const trust = (slave && typeof slave.trust === "number") ? slave.trust : 0;
	return MB || (piety < 20 && trust < 25);
};

/** 这名奴隶现在可选的路（含 special，条件不足则不列） */
App.Religion.childRoutes = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const table = App.Religion.CHILD_ROUTES[t] || App.Religion.CHILD_ROUTES.human;
	const out = [];
	const care = App.Religion.childCare(slave);
	const piety = (slave && typeof slave.piety === "number") ? slave.piety : 0;
	const trust = (slave && typeof slave.trust === "number") ? slave.trust : 0;
	for (const id of Object.keys(table)) {
		const r = table[id];
		if (id === "special") {
			if (piety >= 80 && trust >= 70) { out.push(Object.assign({ id: id, race: t }, r)); }
			continue;
		}
		if (t === "angelTrue" && id === "shelf") { continue; }           /* 真天使永远不许送奴隶孤儿院 */
		if (r.need && care < r.need / 30) { continue; }                  /* 兵营摇篮要有在意度 */
		if ((t === "demonBorn" || t === "demonMade") && id === "shelf" && care >= 2) { continue; }
		out.push(Object.assign({ id: id, race: t }, r));
	}
	return out;
};

/** 玩家请求的原版去处 → 实际执行的去处；顺带把效果结算掉 */
App.Religion.childRouteFor = function (slave, requested) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t === "human" || !slave) { return requested; }
	const table = App.Religion.CHILD_ROUTES[t];
	slave._relChild = null;
	slave._relChildRerouted = null;
	slave._relChildClean = null;
	const routes = App.Religion.childRoutes(slave);
	let pick = null;
	for (const r of routes) {
		if (r.dest === requested && r.id !== "special") { pick = r; break; }
	}
	if (!pick) {
		/* 不许这条路：换成她愿意的，并记下"被挡回了" */
		const FALLBACK = {
			angelTrue: ["church", "own"],
			angelFalse: ["gold", "stage", "sale"],
			demonBorn: ["nest", "barracks", "shelf"],
			demonMade: ["nest", "barracks", "shelf"]
	};
		const ids = FALLBACK[t] || ["nest"];
		for (const id of ids) {
			const r = App.Religion.CHILD_ROUTES[t][id];
			if (r) { pick = Object.assign({ id: id, race: t }, r); break; }
		}
		slave._relChildRerouted = pick ? pick.id : null;
	}
	if (!pick) { return requested; }
	slave._relChild = pick.id;
	App.Religion.applyChildEffects(slave, pick);
	if (requested === pick.dest && !slave._relChildRerouted) { slave._relChildClean = true; }
	return pick.dest;
};

/** 效果：全部围绕虔诚与信任，以及城市的血/变态度 */
App.Religion.applyChildEffects = function (slave, route) {
	const t = route.race || (typeof RaceProfile !== "undefined" ? RaceProfile.typeOf(slave) : "human");
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	const bump = (k, v) => { if (r && typeof v === "number") { r[k] = Math.max(0, Math.min(100, (r[k] || 0) + v)); } };
	const ID = route.id;

	if (t === "demonBorn" || t === "demonMade") {
		if (ID === "shelf") { slave.trust = (slave.trust || 0) - 3; }
		if (ID === "nest") { slave.fear = (slave.fear || 0) + 2; slave.devotion = (slave.devotion || 0) + 1; }
		if (ID === "barracks") { slave.fear = (slave.fear || 0) + 3; bump("fear", 1); }
		if (ID === "special") { slave.fear = (slave.fear || 0) + 5; slave.devotion = (slave.devotion || 0) + 2; }
	}
	if (t === "angelFalse") {
		if (ID === "stage") { bump("kink", 2); slave.devotion = (slave.devotion || 0) + 1; }
		if (ID === "gold") { bump("kink", 2); slave.trust = (slave.trust || 0) + 1; }
		if (ID === "sale") { slave.trust = (slave.trust || 0) - 1; }
		if (ID === "special") { bump("kink", 4); slave.devotion = (slave.devotion || 0) + 2; }
	}
	if (t === "angelTrue") {
		if (ID === "church") { bump("piety", 1); slave.piety = (slave.piety || 0) + 2; }
		if (ID === "own") { slave.trust = (slave.trust || 0) + 2; slave._relChildSelfRaised = true; }
		if (ID === "school") { slave.devotion = (slave.devotion || 0) - 1; slave.piety = (slave.piety || 0) + 1; }
		if (ID === "special") { bump("piety", 1); slave.piety = (slave.piety || 0) + 4; }
	}
	return route;
};

/** 吃孩子：真的吃掉（孩子不进任何计数器） */
App.Religion.eatChild = function (slave) {
	if (!App.Religion.canEatChild(slave)) { return { ok: false, msg: "她不会这么做。" }; }
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (r) {
		r.blood = Math.min(100, (r.blood || 0) + 8);
		r.kink = Math.min(100, (r.kink || 0) + 5);
	}
	slave.trust = (slave.trust || 0) - 10;
	slave.devotion = (slave.devotion || 0) - 5;
	slave._relAte = true;
	return { ok: true, msg: "孩子没了。她舔了舔手指，然后去看你的脸。" };
};

/** 孩子被送走时的一段文字 */
App.Religion.childRouteParagraph = function (slave) {
	if (typeof ReligionText === "undefined" || !slave) { return null; }
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t === "human") { return null; }
	const DEFAULT_ROUTE = { demonBorn: "nest", demonMade: "nest", angelFalse: "gold", angelTrue: "church" };
	const routeId = slave._relChild || DEFAULT_ROUTE[t] || "nest";
	const lines = [];
	if (slave._relChildRerouted) {
		/* 她的路被玩家选过了，她挡回来了 */
		const REFUSE_ID = "child.refuse." + t + ".L1.1";
		const txt = ReligionText(REFUSE_ID, { name: slave.slaveName }, "");
		if (txt) { lines.push(txt); }
	} else {
		const ID = "child.route." + (t === "demonMade" ? "demonBorn" : t) + "." + routeId + ".L1.1";
		const txt = ReligionText(ID, { name: slave.slaveName }, "");
		if (txt) { lines.push(txt); }
	}
	const careTxt = ReligionText("child.care." + t + ".L" + (App.Religion.childCare(slave) + 1) + ".1", { name: slave.slaveName }, "");
	if (careTxt) { lines.push(careTxt); }
	return lines.length ? lines : null;
};

/** 可用性面板（信仰标签里给玩家看） */
App.Religion.childPanel = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	D.appendNewElement("h2", frag, "孩子的去处");
	D.appendNewElement("div", frag, "驱动量是个体的虔诚与信任，不是阵营好感。人类孩子仍走原版三条。", "note");
	if (typeof V === "undefined" || !V.slaves) { return frag; }
	for (const slave of V.slaves) {
		const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
		if (t === "human") { continue; }
		if (slave.womb <= 0 && slave.broodmother === 0) { continue; }
		const routes = App.Religion.childRoutes(slave);
		const RACE_CN = { angelTrue: "真天使", angelFalse: "堕天使", demonBorn: "恶魔", demonMade: "转化恶魔" };
		D.appendNewElement("h3", frag, slave.slaveName + "（" + (RACE_CN[t] || "恶魔") + "）"
			+ "　虔诚 " + (slave.piety || 0) + "　信任 " + (slave.trust || 0)
			+ "　" + App.Religion.childCareCn(slave));
		const list = routes.map(x => x.cn).join("｜");
		D.appendNewElement("div", frag, "可选：" + (list || "没有"), "note");
		if (App.Religion.canEatChild(slave)) {
			D.appendNewElement("div", frag, "另有一个她不会说出口的选择：吃掉。", "note");
		}
	}
	return frag;
};
