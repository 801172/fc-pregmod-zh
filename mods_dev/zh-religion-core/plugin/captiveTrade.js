/* captiveTrade.js —— 俘虏、赎回、二手肉玩具市场、攻打老巢
 *
 * 你的规则：
 *   1. 两族（恶魔 / 堕天使）都会抓俘虏，都能赎回
 *   2. 市场加一档：堕天使玩剩下的"肉玩具"，买的时候带身世文本
 *      三套：心智破碎 / 被改造 / 幸运无事
 *   3. 打地狱或堕落神域的老巢，能找到被俘的奴隶：
 *      大概率心智破碎；另有「肢体损失或改造」与「完好」两种
 *      折磨口径按族：恶魔 = 肉体鞭打、血腥、截肢；堕天使 = 超级重口
 */
App.Religion = App.Religion || {};

/** 俘虏状态：broken 心智破碎 / modified 被改造 / intact 完好 */
App.Religion.CAPTIVE_STATE = {
	broken: { cn: "心智破碎", price: 18000, devotion: -40, trust: -30, fear: 40 },
	modified: { cn: "被改造", price: 42000, devotion: -15, trust: -12, fear: 20 },
	intact: { cn: "完好", price: 76000, devotion: 0, trust: 0, fear: 5 }
};

App.Religion.CAPTIVE_ORIGIN = { demon: "地狱", fallen: "堕落神域" };
App.Religion.MEAT_MARKET_NAME = "堕落神域·余肉市";

/** 建档：俘虏进册（带 clone，赎回/转卖要用） */
App.Religion.registerCapture = function (slave, enemy, state) {
	const r = App.Religion.ensureV();
	if (!Array.isArray(r.realmCaptives)) { r.realmCaptives = []; }
	if (!slave) { return null; }
	const origin = (enemy === "demon" || enemy === "succubus") ? "demon" : "fallen";
	const entry = {
		id: slave.ID,
		name: slave.slaveName || "无名",
		race: (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human",
		origin: origin,
		state: state || "modified",
		week: (typeof V !== "undefined" && V.week) ? V.week : 0,
		slave: slave
	};
	if (!r.realmCaptives.some(x => x.id === entry.id)) { r.realmCaptives.push(entry); }
	return entry;
};

App.Religion.captivesOf = function (origin) {
	const r = App.Religion.ensureV();
	if (!Array.isArray(r.realmCaptives)) { r.realmCaptives = []; }
	return r.realmCaptives.filter(x => !origin || x.origin === origin);
};

App.Religion.ransomCost = function (entry) {
	if (!entry) { return 0; }
	const s = App.Religion.CAPTIVE_STATE[entry.state] || App.Religion.CAPTIVE_STATE.modified;
	return s.price;
};

/** 赎回：钱换人 */
App.Religion.ransomCaptive = function (entry) {
	if (!entry) { return { ok: false, msg: "没有这个人。" }; }
	const cost = App.Religion.ransomCost(entry);
	if (typeof V !== "undefined" && (V.cash || 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof addSlave !== "function") { return { ok: false, msg: "现在没法往奴隶池里加人。" }; }
	if (!entry.slave) { return { ok: false, msg: "档案里没有她的身体。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	const cloneFn = (typeof window !== "undefined" && window.clone) ? window.clone : (typeof clone === "function" ? clone : (o => JSON.parse(JSON.stringify(o))));
	const back = cloneFn(entry.slave);
	back.assignment = "rest";
	App.Religion.applyCaptiveState(back, entry.state);
	addSlave(back);
	const list = App.Religion.captivesOf();
	const i = list.findIndex(x => x.id === entry.id);
	if (i >= 0) {
		const all = App.Religion.ensureV().realmCaptives;
		const j = all.findIndex(x => x.id === entry.id);
		if (j >= 0) { all.splice(j, 1); }
	}
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("ransom." + entry.state + ".L1.1", { name: entry.name }, "");
		return { ok: true, msg: txt || "她回来了。", cost: cost };
	}
	return { ok: true, msg: "她回来了。", cost: cost };
};

/** 状态落到人身上 */
App.Religion.applyCaptiveState = function (slave, state) {
	const s = App.Religion.CAPTIVE_STATE[state] || App.Religion.CAPTIVE_STATE.modified;
	slave.devotion = Math.max(-100, (slave.devotion || 0) + s.devotion);
	slave.trust = Math.max(-100, (slave.trust || 0) + s.trust);
	slave.fear = Math.min(100, (slave.fear || 0) + s.fear);
	if (state === "broken") {
		slave._relBroken = true;
		if (typeof Fetish !== "undefined" && Fetish.MINDBROKEN) { slave.fetish = Fetish.MINDBROKEN; }
		if (!slave._relBreakCause) { slave._relBreakCause = (slave._relOrigin === "fallen") ? "fallen" : "hell"; }
	}
	if (state === "modified") {
		slave._relModified = true;
		if (typeof App.Religion.applyModAttitude === "function") { App.Religion.applyModAttitude(slave); }
	}
	if (state === "intact") { slave._relLucky = true; }
	return slave;
};

/** 二手市场：这一周的货（从被俘名册里挑堕天使那边的） */
App.Religion.meatOffers = function () {
	const r = App.Religion.ensureV();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	if (!Array.isArray(r.meatOffers) || r.meatWeek !== week) {
		const avail = App.Religion.captivesOf("fallen");
		r.meatOffers = [];
		for (const c of avail.slice(0, 3)) {
			const ROLL = ((c.id || 0) * 17 + week) % 100;
			c.state = (ROLL < 20) ? "broken" : (ROLL < 85 ? "modified" : "intact");
			r.meatOffers.push(c);
		}
		r.meatWeek = week;
	}
	return r.meatOffers;
};

/** 买下一件"肉玩具"：带身世文本 */
App.Religion.buyMeatToy = function (entry) {
	if (!entry) { return { ok: false, msg: "货架上没有这个。" }; }
	const cost = App.Religion.ransomCost(entry);
	if (typeof V !== "undefined" && (V.cash || 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof addSlave !== "function" || !entry.slave) { return { ok: false, msg: "现在没法把她带回去。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	const cloneFn = (typeof window !== "undefined" && window.clone) ? window.clone : (typeof clone === "function" ? clone : (o => JSON.parse(JSON.stringify(o))));
	const back = cloneFn(entry.slave);
	back.assignment = "rest";
	App.Religion.applyCaptiveState(back, entry.state);
	addSlave(back);
	const all = App.Religion.ensureV().realmCaptives || [];
	const j = all.findIndex(x => x.id === entry.id);
	if (j >= 0) { all.splice(j, 1); }
	const r2 = App.Religion.ensureV();
	if (Array.isArray(r2.meatOffers)) { r2.meatOffers = r2.meatOffers.filter(x => x.id !== entry.id); }
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("meat.story." + entry.state + ".L1.1", { name: entry.name }, "");
		return { ok: true, msg: txt || "带回去了。", cost: cost, state: entry.state };
	}
	return { ok: true, msg: "带回去了。", cost: cost, state: entry.state };
};

/** 攻打老巢：地狱或堕落神域，找被俘的人 */
App.Religion.raidLair = function (realm) {
	const r = App.Religion.ensureV();
	const origin = (realm === "hell") ? "demon" : "fallen";
	const def = (typeof App.Religion.invasionDefense === "function") ? App.Religion.invasionDefense() : 60;
	const POWER = { demon: 220, fallen: 200 };
	const ratio = def / POWER[origin];
	const winPct = Math.max(15, Math.min(85, Math.round(50 + (ratio - 1) * 50)));
	let roll;
	if (typeof random === "function") { roll = random(1, 100); }
	else { roll = ((typeof V !== "undefined" && V.week ? V.week : 0) * 13) % 100 + 1; }
	const won = roll <= winPct;
	const out = { ok: true, won: won, realm: realm, roll: roll, winPct: winPct, freed: [], lost: 0, loot: 0 };

	if (!won) {
		out.lost = 2;
		if (typeof V !== "undefined") { V.cash = Math.round((V.cash || 0) * 0.94); }
		out.loot = -Math.round((typeof V !== "undefined" ? V.cash : 0) * 0.06);
		if (typeof ReligionText !== "undefined") {
			out.msg = ReligionText("raid.fail." + (origin === "demon" ? "hell" : "fallen") + ".L1.1", { name: "你" }, "") || "没打进去。";
		}
		return out;
	}

	/* 打进去了：带人回来 */
	const avail = App.Religion.captivesOf(origin);
	const take = Math.min(2, avail.length);
	for (let i = 0; i < take; i++) {
		const c = avail[i];
		const ROLL = ((c.id || 0) * 31 + ((typeof V !== "undefined" && V.week) ? V.week : 0)) % 100;
		c.state = (ROLL < 60) ? "broken" : (ROLL < 90 ? "modified" : "intact");
		out.freed.push(c);
	}
	const cash = (typeof V !== "undefined") ? Math.round((V.cash || 0) * 0.03) + 20000 : 20000;
	if (typeof V !== "undefined") { V.cash = (V.cash || 0) + cash; }
	out.loot = cash;
	if (typeof ReligionText !== "undefined") {
		const key = (origin === "demon") ? "hell" : "fallen";
		const TORTURE = ReligionText("raid.torture." + key + ".L1.1", {}, "") || "";
		const lines = [];
		if (TORTURE) { lines.push(TORTURE); }
		for (const c of out.freed) {
			const txt = ReligionText("raid." + key + "." + c.state + ".L1.1", { name: c.name }, "");
			if (txt) { lines.push(txt); }
		}
		out.msg = lines.join("\n") || "带回来了。";
	}
	return out;
};

/** 页面：俘虏名册（赎回）+ 肉玩具市场 + 攻打老巢 */
App.Religion.captivePanel = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	D.appendNewElement("h2", frag, "俘虏与肉玩具");
	D.appendNewElement("div", frag, "两族都会抓人。地狱抓的能赎、能抢回来；堕落神域玩剩下的会摆上市场。", "note");

	const all = App.Religion.captivesOf();
	D.appendNewElement("h3", frag, "被两族抓走的人（" + all.length + "）");
	if (!all.length) {
		D.appendNewElement("div", frag, "目前没有人被抓住。", "note");
	}
	for (const c of all) {
		const s = App.Religion.CAPTIVE_STATE[c.state] || App.Religion.CAPTIVE_STATE.modified;
		D.appendNewElement("div", frag, c.name + "　" + (App.Religion.CAPTIVE_ORIGIN[c.origin] || "?") + "　" + s.cn + "　赎回 " + s.price);
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("赎回她", () => {
			const res = App.Religion.ransomCaptive(c);
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p);
	}

	D.appendNewElement("h3", frag, "堕落神域·余肉市");
	const offers = App.Religion.meatOffers();
	if (!offers.length) {
		D.appendNewElement("div", frag, "本周没有货。", "note");
	}
	for (const o of offers) {
		const s = App.Religion.CAPTIVE_STATE[o.state] || App.Religion.CAPTIVE_STATE.modified;
		D.appendNewElement("div", frag, o.name + "　" + s.cn + "　" + s.price);
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("买下她", () => {
			const res = App.Religion.buyMeatToy(o);
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p);
	}

	D.appendNewElement("h3", frag, "攻打老巢");
	for (const realm of ["hell", "fallen"]) {
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("打" + ["地狱", "堕落神域"][realm === "hell" ? 0 : 1] + "的老巢", () => {
			const res = App.Religion.raidLair(realm);
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p);
	}
	return frag;
};
