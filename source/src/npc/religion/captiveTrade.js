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

App.Religion.CAPTIVE_ORIGIN = { demon: "地狱", fallen: "堕落神域", heaven: "天国" };

/** 谁抓的 → 来源键（天使抓的算天国；以前天使入侵抓人会被并进堕落神域，现在分开） */
App.Religion.originFromEnemy = function (enemy) {
	if (enemy === "demon" || enemy === "succubus") { return "demon"; }
	if (enemy === "angel") { return "heaven"; }
	return "fallen";
};

/** 12-21 口径：攻打老巢的状态掷骰 60% 心智破碎 / 30% 肢体损失或改造 / 10% 完好 */
App.Religion.CAPTIVE_STATE_ODDS = { broken: 60, modified: 30, intact: 10 };

/** 12-21 口径：入侵/反攻抓人按族定档（地狱抓的标 broken，堕天使抓的标 modified；今加的天国抓的标 intact，最轻） */
App.Religion.CAPTIVE_STATE_ON_CAPTURE = { demon: "broken", fallen: "modified", heaven: "intact" };
App.Religion.captiveStateOnCapture = function (origin) {
	return App.Religion.CAPTIVE_STATE_ON_CAPTURE[origin] || "modified";
};

App.Religion.rollCaptiveState = function (origin, roll) {
	const odds = App.Religion.CAPTIVE_STATE_ODDS;
	let r = roll;
	if (typeof r !== "number") {
		r = (typeof random === "function") ? random(1, 100) : (((typeof V !== "undefined" && V.week) ? V.week : 0) * 13 + 7) % 100 + 1;
	}
	if (r <= odds.broken) { return "broken"; }
	if (r <= odds.broken + odds.modified) { return "modified"; }
	return "intact";
};
App.Religion.MEAT_MARKET_NAME = "堕落神域·余肉市";

/** 建档：俘虏进册（带 clone，赎回/转卖要用） */
App.Religion.registerCapture = function (slave, enemy, state) {
	const r = App.Religion.ensureV();
	if (!Array.isArray(r.realmCaptives)) { r.realmCaptives = []; }
	if (!slave) { return null; }
	const origin = App.Religion.originFromEnemy(enemy);
	const entry = {
		id: slave.ID,
		name: slave.slaveName || "无名",
		race: (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human",
		origin: origin,
		state: state || App.Religion.captiveStateOnCapture(origin),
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
	back._relCaptureOrigin = entry.origin;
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
		let txt = ReligionText("ransom." + entry.origin + "." + entry.state + ".L1.1", { name: entry.name }, "");
		if (!txt) { txt = ReligionText("ransom." + entry.state + ".L1.1", { name: entry.name }, ""); }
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
		if (!slave._relBreakCause) {
			const og = slave._relCaptureOrigin || slave._relOrigin;
			slave._relBreakCause = (og === "fallen" || og === "heaven") ? og : "hell";
		}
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
	back._relCaptureOrigin = entry.origin;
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
	const defBase = (typeof App.Religion.invasionDefense === "function") ? App.Religion.invasionDefense() : 60;
	const POWER = { demon: 220, fallen: 200 };
	let wcRaid = null;
	if (typeof App.Religion.warCounter === "function") {
		const ownF = (typeof App.Religion.invasionOwnFaction === "function") ? App.Religion.invasionOwnFaction() : "none";
		wcRaid = App.Religion.warCounter(ownF, (origin === "demon") ? "demon" : "fallen");
	}
	const edgeRaid = wcRaid ? wcRaid.edge : 0;
	const ratio = (defBase * (1 + edgeRaid)) / POWER[origin];
	const winPct = Math.max(15, Math.min(85, Math.round(50 + (ratio - 1) * 50)));
	let roll;
	if (typeof random === "function") { roll = random(1, 100); }
	else { roll = ((typeof V !== "undefined" && V.week ? V.week : 0) * 13) % 100 + 1; }
	const won = roll <= winPct;
	const out = { ok: true, won: won, realm: realm, roll: roll, winPct: winPct, freed: [], lost: 0, loot: 0,
		counterEdge: edgeRaid, counterLabel: (wcRaid ? wcRaid.label : "") };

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
	const freedIds = [];
	const cloneFn = (typeof window !== "undefined" && window.clone) ? window.clone : (typeof clone === "function" ? clone : (o => JSON.parse(JSON.stringify(o))));
	for (let i = 0; i < take; i++) {
		const c = avail[i];
		const ROLL = ((c.id || 0) * 31 + ((typeof V !== "undefined" && V.week) ? V.week : 0)) % 100;
		c.state = App.Religion.rollCaptiveState(c.origin || origin, ROLL + 1);
		out.freed.push(c);
		freedIds.push(c.id);
	}
	/* 找回：把克隆体加回奴隶池，从俘虏名册/余肉市里划掉 */
	out.recovered = 0;
	for (const c of out.freed) {
		if (!c.slave || typeof addSlave !== "function") { continue; }
		const back = cloneFn(c.slave);
		back.assignment = "rest";
		back.troop = back.troop || null;
		back._relCaptureOrigin = c.origin;
		if (typeof App.Religion.applyCaptiveState === "function") { App.Religion.applyCaptiveState(back, c.state); }
		else { back._relRecovered = true; }
		addSlave(back);
		out.recovered += 1;
	}
	if (Array.isArray(r.realmCaptives)) {
		r.realmCaptives = r.realmCaptives.filter(x => freedIds.indexOf(x.id) === -1);
	}
	if (Array.isArray(r.meatOffers)) {
		r.meatOffers = r.meatOffers.filter(x => freedIds.indexOf(x.id) === -1);
	}
	/* 打赢 → 解锁该族前哨站 */
	if (typeof App.Religion.unlockOutpost === "function") { App.Religion.unlockOutpost(realm); }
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
		if (typeof ReligionText !== "undefined") {
			const story = ReligionText("captiveplay." + c.origin + "." + c.state + ".L1.1", { name: c.name }, "");
			if (story) { D.appendNewElement("div", frag, story, "note"); }
		}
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
		if (typeof App.Religion.warCounter === "function") {
			const ownF = (typeof App.Religion.invasionOwnFaction === "function") ? App.Religion.invasionOwnFaction() : "none";
			const wc = App.Religion.warCounter(ownF, (realm === "hell") ? "demon" : "fallen");
			D.appendNewElement("div", frag, "克制（我方 " + ownF + "）：" + wc.label + "；打进去可找回被俘的人，并解锁该族前哨站", "note");
		}
	}
	if (typeof App.Religion.outpostPanel === "function") { App.Religion.outpostPanel(frag, D); }
	return frag;
};


/* ===== 前哨站：打赢后解锁，建成后定期送来该族奴隶 ===== */
App.Religion.OUTPOSTS = {
	hell: { realm: "hell", cn: "地狱前哨站", cost: 300000, weeks: 5, provide: "恶魔" },
	fallen: { realm: "fallen", cn: "堕落前哨站", cost: 280000, weeks: 5, provide: "堕天使" },
	heaven: { realm: "heaven", cn: "天门前哨站", cost: 320000, weeks: 6, provide: "真天使" }
};

App.Religion.outpostState = function () {
	const r = App.Religion.ensureV();
	if (!r.outposts || typeof r.outposts !== "object") {
		r.outposts = { hell: { unlocked: false, built: false, next: 0 }, fallen: { unlocked: false, built: false, next: 0 }, heaven: { unlocked: false, built: false, next: 0 } };
	}
	for (const k of Object.keys(App.Religion.OUTPOSTS)) {
		if (!r.outposts[k] || typeof r.outposts[k] !== "object") { r.outposts[k] = { unlocked: false, built: false, next: 0 }; }
	}
	return r.outposts;
};

App.Religion.outpostUnlocked = function (realm) {
	if (!App.Religion.OUTPOSTS[realm]) { return false; }
	const st = App.Religion.outpostState();
	let ok = !!st[realm].unlocked;
	if (!ok && typeof App.Religion.goodBonuses === "function") {
		const b = App.Religion.goodBonuses();
		if (b && b.outpostUnlocked && b.outpostUnlocked[realm]) { ok = true; }
	}
	return ok;
};

App.Religion.unlockOutpost = function (realm) {
	if (!App.Religion.OUTPOSTS[realm]) { return false; }
	const st = App.Religion.outpostState();
	st[realm].unlocked = true;
	return true;
};

App.Religion.buildOutpost = function (realm) {
	const def = App.Religion.OUTPOSTS[realm];
	if (!def) { return { ok: false, msg: "没有这座前哨站。" }; }
	if (!App.Religion.outpostUnlocked(realm)) { return { ok: false, msg: "先打赢那边（打下老巢或打退入侵）才能建前哨站。" }; }
	const st = App.Religion.outpostState();
	if (st[realm].built) { return { ok: false, msg: "已经建好了。" }; }
	if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < def.cost) { return { ok: false, msg: "钱不够（要 " + def.cost + "）。" }; }
	if (typeof V !== "undefined") { V.cash -= def.cost; }
	st[realm].built = true;
	st[realm].next = ((typeof V !== "undefined" && V.week) ? V.week : 0) + def.weeks;
	if (typeof App.Religion.addProsperity === "function") { App.Religion.addProsperity(2); }
	return { ok: true, msg: def.cn + "建好了。每 " + def.weeks + " 周送来一名" + def.provide + "。繁荣 +2。", cost: def.cost };
};

App.Religion.outpostTick = function () {
	const out = { lines: [], produced: [] };
	const st = App.Religion.outpostState();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	for (const realm of ["hell", "fallen", "heaven"]) {
		const def = App.Religion.OUTPOSTS[realm];
		const s = st[realm];
		if (!def || !s || !s.built) { continue; }
		if (week < (s.next || 0)) { continue; }
		let slave = null;
		if (typeof App.Religion.makeRealmSlave === "function") { slave = App.Religion.makeRealmSlave(realm); }
		if (slave) {
			slave.assignment = "rest";
			if (typeof addSlave === "function") { addSlave(slave); }
			else if (typeof App.Religion.enqueueSlave === "function") { App.Religion.enqueueSlave(slave); }
			out.produced.push(slave.slaveName || realm);
		}
		s.next = week + def.weeks;
		out.lines.push(def.cn + "送来了一名" + def.provide + (slave && slave.slaveName ? "：" + slave.slaveName : "") + "。");
	}
	return out;
};

/** 俘虏页上的前哨站区 */
App.Religion.outpostPanel = function (frag, D) {
	D.appendNewElement("h3", frag, "前哨站（打赢后解锁，建成后定期送来该族奴隶）");
	const st = App.Religion.outpostState();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	/* —— 前哨站告急：反攻事件 —— */
	const rs = App.Religion.outpostRaidState();
	if (rs.outpostRaid && !rs.outpostRaid.resolved) {
		const raid = rs.outpostRaid;
		const defCn = App.Religion.OUTPOSTS[raid.realm].cn;
		const enemyCn = App.Religion.OUTPOST_RAIDER_CN[raid.enemy] || raid.enemy;
		const def = App.Religion.outpostRaidDefense(raid.realm, raid.enemy);
		D.appendNewElement("div", frag, "⚠ 前哨站告急：" + enemyCn + "正在打你的" + defCn + "！守备 " + def.power + " 对 来袭 " + raid.power + "（" + def.label + "）", "note");
		const pr = document.createElement("p");
		pr.append(App.UI.DOM.link("迎战（守住有奖励；守输前哨站被毁、一名奴隶被俘）", () => {
			const res = App.Religion.resolveOutpostRaid();
			App.UI.reload();
			return res.msg;
		}));
		frag.append(pr);
	} else if (rs.outpostRaid && rs.outpostRaid.lastResult) {
		D.appendNewElement("div", frag, "上一轮前哨站反攻：" + rs.outpostRaid.resultMsg, "note");
	}
	for (const realm of ["hell", "fallen", "heaven"]) {
		const def = App.Religion.OUTPOSTS[realm];
		const s = st[realm];
		const unlocked = App.Religion.outpostUnlocked(realm);
		let line;
		if (s.built) {
			line = def.cn + "　已建成 · 每 " + def.weeks + " 周送一名" + def.provide + " · 下次第 " + s.next + " 周（还剩 " + Math.max(0, (s.next || 0) - week) + " 周）";
		} else if (unlocked) {
			line = def.cn + "　已解锁 · 建造费 " + ((typeof cashFormat === "function") ? cashFormat(def.cost) : def.cost) + " · 每 " + def.weeks + " 周送一名" + def.provide;
		} else {
			const why = (realm === "heaven") ? '打退真天使的入侵' : ((realm === "hell") ? '打下地狱老巢' : '打下堕落神域老巢');
			line = def.cn + "　未解锁（" + why + "后解锁）";
		}
		D.appendNewElement("div", frag, line, "note");
		if (unlocked && !s.built) {
			const p = document.createElement("p");
			p.append(App.UI.DOM.link("建" + def.cn + "（" + ((typeof cashFormat === "function") ? cashFormat(def.cost) : def.cost) + "）", () => {
				const res = App.Religion.buildOutpost(realm);
				App.UI.reload();
				return res.msg;
			}));
			frag.append(p);
		}
	}
};


/* ===== 前哨站被不定时反攻：三族会挑时候来打你的前哨站 =====
 * 拆台的是克制你这一族的那一家：
 *   地狱前哨站 ← 真天使（天使克恶魔）
 *   堕落前哨站 ← 恶魔（恶魔克堕天使）
 *   天门前哨站 ← 堕天使（堕天使克天使）
 * 守赢：现金 + 繁荣 + 该族好感；守输：前哨站被毁 + 一名奴隶被俘走。
 */
App.Religion.OUTPOST_RAIDERS = { hell: "angel", fallen: "demon", heaven: "fallen" };
App.Religion.OUTPOST_RAIDER_CN = { angel: "真天使", demon: "恶魔", fallen: "堕天使" };
App.Religion.OUTPOST_RAID_CHANCE = 18;   /* 每周每个已建前哨站 18% */
App.Religion.OUTPOST_RAID_REWARD = 30000;

App.Religion.outpostRaidState = function () {
	const r = App.Religion.ensureV();
	if (r.outpostRaid === undefined) { r.outpostRaid = null; }
	if (typeof r.outpostRaidCd !== "number") { r.outpostRaidCd = 0; }
	return r;
};

/** 每周结算时掷一次：有已建前哨站才可能被反攻 */
App.Religion.maybeOutpostRaid = function () {
	const r = App.Religion.outpostRaidState();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	if (r.outpostRaid && !r.outpostRaid.resolved) { return r.outpostRaid; }
	if (r.outpostRaid && r.outpostRaid.resolved && week < (r.outpostRaidCd || 0)) { return null; }
	const st = App.Religion.outpostState();
	const targets = ["hell", "fallen", "heaven"].filter(k => st[k] && st[k].built);
	if (!targets.length) { return null; }
	let roll;
	if (typeof random === "function") { roll = random(1, 100); }
	else { roll = (week * 17 + 3) % 100 + 1; }
	if (roll > App.Religion.OUTPOST_RAID_CHANCE) { return null; }
	/* 挑一个已建前哨站（按周轮换，避免处处总挨打） */
	const realm = targets[week % targets.length];
	const enemy = App.Religion.OUTPOST_RAIDERS[realm] || "angel";
	const raid = {
		realm: realm,
		enemy: enemy,
		power: 80 + ((week * 11) % 40),
		week: week,
		resolved: false
	};
	r.outpostRaid = raid;
	return raid;
};

/** 守备力量：前哨站本身 + 繁荣 + 兵力 + 兵营加成，再算克制 */
App.Religion.outpostRaidDefense = function (realm, enemy) {
	const r = App.Religion.ensureV();
	let power = 60;
	if (typeof V !== "undefined" && V.slaves) {
		for (const s of V.slaves) { if (s && s.troop) { power += 40; } }
	}
	const pros = (typeof V !== "undefined" && V.arcologies && V.arcologies[0] && V.arcologies[0].prosperity) ? V.arcologies[0].prosperity : 0;
	power += Math.round(pros * 0.3);
	if (typeof App.Religion.barracksDefenseBonus === "function") {
		const BAR = { hell: "barracksHell", fallen: "barracksFallen", heaven: "barracksHeaven" };
		const bid = BAR[realm];
		if (bid) { power += App.Religion.barracksDefenseBonus(bid); }
	}
	let edge = 0, label = "互不克制";
	if (typeof App.Religion.warCounter === "function") {
		const wc = App.Religion.warCounter(realm, enemy);
		edge = wc.edge;
		label = wc.label;
	}
	power = Math.round(power * (1 + edge));
	return { power: power, edge: edge, label: label };
};

/** 迎战（唯一处置）：返回 {ok, won, msg, ...} */
App.Religion.resolveOutpostRaid = function () {
	const r = App.Religion.outpostRaidState();
	const raid = r.outpostRaid;
	if (!raid || raid.resolved) { return { ok: false, msg: "现在没有前哨站告急。" }; }
	const def = App.Religion.outpostRaidDefense(raid.realm, raid.enemy);
	const ratio = def.power / Math.max(1, raid.power);
	let roll;
	if (typeof random === "function") { roll = random(1, 100); }
	else { roll = ((typeof V !== "undefined" && V.week ? V.week : 0) * 7 + 11) % 100 + 1; }
	const threshold = Math.max(10, Math.min(90, Math.round(50 + (ratio - 1) * 60)));
	const won = roll <= threshold;
	const out = { ok: true, won: won, realm: raid.realm, enemy: raid.enemy, defense: def.power, power: raid.power, threshold: threshold, roll: roll, label: def.label };
	const defCn = App.Religion.OUTPOSTS[raid.realm].cn;
	const enemyCn = App.Religion.OUTPOST_RAIDER_CN[raid.enemy] || raid.enemy;
	if (won) {
		if (typeof V !== "undefined") { V.cash = (V.cash || 0) + App.Religion.OUTPOST_RAID_REWARD; }
		if (typeof App.Religion.addProsperity === "function") { App.Religion.addProsperity(2); }
		if (typeof App.Religion.addRealmRep === "function") { App.Religion.addRealmRep(raid.realm, 2); }
		out.reward = App.Religion.OUTPOST_RAID_REWARD;
		out.msg = "守住了" + defCn + "。" + enemyCn + "退回去了。缴获 " + App.Religion.OUTPOST_RAID_REWARD + "，繁荣 +2，该族好感 +2。";
	} else {
		/* 守输：前哨站被毁 + 一名奴隶被俘走 */
		const st = App.Religion.outpostState();
		if (st[raid.realm]) { st[raid.realm].built = false; st[raid.realm].next = 0; }
		if (typeof V !== "undefined") { V.cash = Math.round((V.cash || 0) * 0.94); }
		if (typeof App.Religion.addProsperity === "function") { App.Religion.addProsperity(-2); }
		let taken = null;
		if (typeof V !== "undefined" && V.slaves && typeof App.Religion.registerCapture === "function") {
			const slaves = Array.from(V.slaves.values ? V.slaves.values() : V.slaves);
			if (slaves.length) {
				const pick = slaves[(raid.week || 0) % slaves.length];
				const cloneFn = (typeof window !== "undefined" && window.clone) ? window.clone : (typeof clone === "function" ? clone : (o => JSON.parse(JSON.stringify(o))));
				App.Religion.registerCapture(cloneFn(pick), raid.enemy, App.Religion.captiveStateOnCapture(App.Religion.originFromEnemy(raid.enemy)));
				if (typeof removeSlave === "function") { removeSlave(pick); }
				taken = pick.slaveName || "一名奴隶";
			}
		}
		out.captured = taken;
		out.msg = "没守住" + defCn + "。" + enemyCn + "把它拆了，繁荣 −2，现金 −6%"
			+ (taken ? ('，' + taken + ' 被俘走（在俘虏名册里）') : '') + "。";
	}
	raid.resolved = true;
	raid.lastResult = won ? "win" : "lose";
	raid.resultMsg = out.msg;
	raid.settledWeek = (typeof V !== "undefined" && V.week) ? V.week : 0;
	r.outpostRaidCd = raid.settledWeek + 3;
	return out;
};
