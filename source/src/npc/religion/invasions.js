/* invasions.js —— 三族入侵现实：随机事件 + 战斗 + 俘虏两种处置
 *
 * 你的规则：
 *   · 恶魔入侵现实、堕天使入侵、以及"走恶魔主义或堕天使主义会招来天使入侵"
 *   · 都是战斗：胜利/战败各有不同表现
 *   · 俘虏两种处置（处决 / 抓走）也按「自己阵营 × 对面阵营」换文本
 *
 * 文本槽（invasions.*，共 39 条）：
 *   inv.intro.<enemy>              3 条   入侵开场（恶魔/堕天使/天使）
 *   inv.win.<own>.<enemy>          9 条   胜利
 *   inv.lose.<own>.<enemy>         9 条   战败
 *   inv.exec.<own>.<enemy>         9 条   处决俘虏
 *   inv.cap.<own>.<enemy>          9 条   抓走俘虏
 *   own = hell / fallen / heaven；enemy = demon / fallen / angel
 */
App.Religion = App.Religion || {};

App.Religion.INV_ENEMY = {
	demon: { cn: "恶魔", race: ["demonBorn"], power: 1.0 },
	succubus: { cn: "魅魔", race: ["demonBorn"], power: 0.95 },
	fallen: { cn: "堕天使", race: ["angelFalse"], power: 1.05 },
	angel: { cn: "真天使", race: ["angelTrue"], power: 1.10 }
};

App.Religion.INV_OWN_CN = { hell: "地狱", fallen: "堕落神域", heaven: "天国", none: "无阵营" };

/** 战败时各族对城市的破坏口径（这就是"毁坏参数"）
 *  prosperity 繁荣损失 / cashPct 现金比例 / blood fear kink piety 城市值
 *  health 奴隶健康损失 / killPct 直接死亡比例 / bredChance 受孕几率
 *  capture 抓走人数 / demonOnly 只杀恶魔族 / heavenRep 天国好感 */
App.Religion.INV_DAMAGE = {
	demon: { prosperity: 3, cashPct: 0.12, blood: 25, fear: 15, kink: 8, health: 35, killPct: 0.25, capture: 1, rep: 60, desc: "极致嗜血：杀、撕、把血留在墙上" },
	succubus: { prosperity: 1, cashPct: 0.05, blood: 5, fear: 5, kink: 20, health: 18, bredChance: 0.30, devotion: 6, trust: 12, rep: 30, desc: "色色到半死：不是杀，是把你的人用到站不起来" },
	fallen: { prosperity: 2, cashPct: 0.08, blood: 8, kink: 15, health: 10, capture: 2, rep: 80, desc: "玩弄之后抓走：折磨或者贩卖，两样她都做" },
	angel: { prosperity: 2, cashPct: 0.06, piety: 10, blood: -5, health: 15, demonOnly: true, killPct: 0.35, capture: 1, heavenRep: 3, rep: 0, desc: "只杀恶魔族，杀完弥撒：血被擦干净，钟照常响；也会带走一个人，最轻的那种带走" }
};

/** 自己现在算哪一边（由主义 + 神域好感决定） */
App.Religion.invasionOwnFaction = function () {
	const fs = (typeof App.Religion.fsActive === "function") ? App.Religion.fsActive : () => false;
	if (fs("FSInfernal")) { return "hell"; }
	if (typeof App.Religion.ascensionBranch === "function" && App.Religion.ascensionBranch() === "fallen") { return "fallen"; }
	if (fs("FSPhysicalIdealist") || fs("FSPaternalist")) { return "heaven"; }
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	const rep = r && r.realmRep ? r.realmRep : {};
	const F = { hell: rep.hell || 0, fallen: rep.fallen || 0, heaven: rep.heaven || 0 };
	let best = "none";
	let top = 24;
	for (const k of Object.keys(F)) {
		if (F[k] > top) { top = F[k]; best = k; }
	}
	return best;
};

/** 谁会来：走地狱/堕落 → 天使来讨伐；否则恶魔或堕天使互相踩 */
App.Religion.invasionEnemy = function (rnd) {
	const own = App.Religion.invasionOwnFaction();
	const roll = rnd;
	if (own === "hell" || own === "fallen") { return "angel"; }
	if (roll > 70) { return "fallen"; }
	if (roll > 40) { return "demon"; }
	return "succubus";
};

/** 每周掷一次；返回 null 或 {enemy, own, power} */
App.Religion.maybeInvade = function () {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (!r) { return null; }
	if (r.invasion && !r.invasion.resolved) { return null; }   /* 上一场还没处理 */
	const own = App.Religion.invasionOwnFaction();
	if (own === "none") { return null; }
	let roll;
	if (typeof random === "function") { roll = random(1, 100); }
	else { roll = ((r.piety || 0) + (typeof V !== "undefined" && V.week ? V.week : 0) * 13) % 100 + 1; }
	const CHANCE = { hell: 22, fallen: 20, heaven: 14, none: 0 };
	if (roll > CHANCE[own]) { return null; }
	const enemy = App.Religion.invasionEnemy(typeof random === "function" ? random(1, 100) : roll);
	const enemyPower = App.Religion.INV_ENEMY[enemy].power;
	r.invasion = {
		enemy: enemy,
		own: own,
		power: Math.round((90 + roll) * enemyPower),
		week: (typeof V !== "undefined" && V.week) ? V.week : 0,
		resolved: false
	};
	return r.invasion;
};

/** 自己的守备力量：兵营里的兵 + 繁荣 + 敬虔（天国系）/血腥（地狱系） */
App.Religion.invasionDefense = function () {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	const own = App.Religion.invasionOwnFaction();
	let power = 60;
	if (typeof V !== "undefined" && V.slaves) {
		for (const s of V.slaves) {
			if (s.troop) { power += 45; }
		}
	}
	const pros = (typeof V !== "undefined" && V.arcologies && V.arcologies[0] && V.arcologies[0].prosperity) ? V.arcologies[0].prosperity : 0;
	power += Math.round(pros * 0.6);
	if (typeof App.Religion.barracksDefenseBonus === "function") {
		const BAR = { hell: "barracksHell", fallen: "barracksFallen", heaven: "barracksHeaven" };
		const bid = BAR[own];
		if (bid) { power += App.Religion.barracksDefenseBonus(bid); }
	}
	if (own === "heaven") { power += Math.round((r ? r.piety : 0) * 0.4); }
	if (own === "hell" || own === "fallen") { power += Math.round(((r ? r.blood : 0)) * 0.3); }
	return power;
};

/** 打完一场：mode = "fight" | "hide" */
App.Religion.resolveInvasion = function (mode) {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (!r || !r.invasion || r.invasion.resolved) { return { ok: false, msg: "现在没有入侵。" }; }
	const inv = r.invasion;
	inv.resolved = true;

	if (mode === "hide") {
		const LOSS = 60000;
		if (typeof V !== "undefined") { V.cash = (V.cash || 0) - LOSS; }
		r.invasion.lastResult = "hide";
		return { ok: true, result: "hide", msg: "你把门关上，让它们自己走。城被搜了一遍，钱少了，人没少。", loss: LOSS };
	}

	const ownBase = App.Religion.invasionDefense();
	let wcEdge = 0, wcLabel = "";
	if (typeof App.Religion.warCounter === "function") {
		const wc = App.Religion.warCounter(inv.own, inv.enemy);
		wcEdge = wc.edge;
		wcLabel = wc.label;
	}
	const own = Math.round(ownBase * (1 + wcEdge));
	const ratio = own / Math.max(1, inv.power);
	let roll;
	if (typeof random === "function") { roll = random(1, 100); }
	else { roll = ((typeof V !== "undefined" && V.week ? V.week : 0) * 7) % 100 + 1; }
	const winThreshold = Math.max(10, Math.min(90, Math.round(50 + (ratio - 1) * 60)));
	const win = roll <= winThreshold;
	r.invasion.lastResult = win ? "win" : "lose";
	if (!win) {
		const dmg = App.Religion.applyDefeat(inv.enemy);
		r.invasion.damage = dmg;
	} else {
		/* 打赢 → 解锁对面那族的前哨站 */
		const enemyRealm = (inv.enemy === "demon" || inv.enemy === "succubus") ? "hell" : (inv.enemy === "fallen" ? "fallen" : "heaven");
		if (typeof App.Religion.unlockOutpost === "function") { App.Religion.unlockOutpost(enemyRealm); }
	}
	r.invasion.ownPower = own;
	r.invasion.counterEdge = wcEdge;
	r.invasion.counterLabel = wcLabel;
	return {
		ok: true,
		result: ["lose", "win"][win ? 1 : 0],
		own: own,
		enemy: inv.power,
		threshold: winThreshold,
		roll: roll,
		counterEdge: wcEdge,
		counterLabel: wcLabel,
		msg: ["没挡住。", "挡住了。"][win ? 1 : 0]
	};
};

/** 战败：按敌人族结算破坏 */
App.Religion.applyDefeat = function (enemy) {
	const r = App.Religion.ensureV();
	const D = App.Religion.INV_DAMAGE[enemy] || App.Religion.INV_DAMAGE.demon;
	const out = { enemy: enemy, lines: [], killed: 0, captured: 0, bred: 0 };
	if (typeof V !== "undefined") {
		if (V.arcologies && V.arcologies[0]) {
			V.arcologies[0].prosperity = Math.max(0, (V.arcologies[0].prosperity || 0) - D.prosperity);
		}
		V.cash = Math.round((V.cash || 0) * (1 - D.cashPct));
		V.rep = Math.max(0, (V.rep || 0) - (D.rep || 0));
	}
	const bump = (k, v) => { if (typeof v === "number" && v !== 0) { r[k] = Math.max(0, Math.min(100, (r[k] || 0) + v)); } };
	bump("blood", D.blood);
	bump("fear", D.fear);
	bump("kink", D.kink);
	bump("piety", D.piety);
	if (D.heavenRep && typeof App.Religion.addRealmRep === "function") { App.Religion.addRealmRep("heaven", D.heavenRep); }

	const slaves = (typeof V !== "undefined" && V.slaves && V.slaves.values) ? Array.from(V.slaves.values()) : [];
	for (const slave of slaves) {
		const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
		if (D.demonOnly && t !== "demonBorn" && t !== "demonMade") { continue; }
		slave.health = Math.max(0, (slave.health === undefined ? 100 : slave.health) - (D.health || 0));
		slave.fear = Math.min(100, (slave.fear || 0) + (D.fear || 0));
		if (D.devotion) { slave.devotion = Math.min(100, (slave.devotion || 0) + D.devotion); }
		if (D.trust) { slave.trust = Math.max(-100, (slave.trust || 0) - D.trust); }
		/* 直接击杀 */
		if (D.killPct) {
			let roll;
			if (typeof random === "function") { roll = random(1, 100); }
			else { roll = ((slave.ID || 0) * 37 + ((typeof V !== "undefined" && V.week) ? V.week : 0)) % 100 + 1; }
			if (roll <= Math.round(D.killPct * 100)) {
				out.killed += 1;
				if (typeof removeSlave === "function") { removeSlave(slave); }
				else { slave.health = 0; slave._relSlain = true; }
			}
		}
		/* 受孕 */
		if (D.bredChance) {
			let roll;
			if (typeof random === "function") { roll = random(1, 100); }
			else { roll = ((slave.ID || 0) * 11 + 7) % 100 + 1; }
			if (roll <= Math.round(D.bredChance * 100)) { slave._relBred = true; out.bred += 1; }
		}
		/* 抓走 */
		if (D.capture) {
			if (!Array.isArray(r.realmCaptives)) { r.realmCaptives = []; }
			if (out.captured < D.capture) {
				const origin = (typeof App.Religion.originFromEnemy === "function") ? App.Religion.originFromEnemy(enemy) : ((enemy === "demon" || enemy === "succubus") ? "demon" : "fallen");
				const state = (typeof App.Religion.captiveStateOnCapture === "function") ? App.Religion.captiveStateOnCapture(origin) : ((origin === "demon") ? "broken" : "modified");
				const cloneForKeep = (typeof window !== "undefined" && window.clone) ? window.clone
					: (typeof clone === "function" ? clone : (o => JSON.parse(JSON.stringify(o))));
				if (typeof App.Religion.registerCapture === "function") {
					App.Religion.registerCapture(cloneForKeep(slave), enemy, state);
				} else {
					if (!Array.isArray(r.realmCaptives)) { r.realmCaptives = []; }
					r.realmCaptives.push({ id: slave.ID, name: slave.slaveName, race: t, origin: origin, state: state, week: (typeof V !== "undefined" && V.week) ? V.week : 0, slave: cloneForKeep(slave) });
				}
				if (typeof removeSlave === "function") { removeSlave(slave); }
				out.captured += 1;
			}
		}
	}
	out.lines.push(D.desc);
	out.lines.push("繁荣 −" + D.prosperity + "　现金 −" + Math.round(D.cashPct * 100) + "%"
		+ (D.killPct ? "　当场死亡 " + out.killed : "")
		+ (out.bred ? "　受孕 " + out.bred : "")
		+ (out.captured ? "　被抓走 " + out.captured : ""));
	return out;
};

/** 俘虏处置：execute 处决 / capture 抓走 */
App.Religion.resolveCaptives = function (how) {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (!r || !r.invasion) { return { ok: false, msg: "没有战事。" }; }
	const inv = r.invasion;
	const own = inv.own;
	const enemy = inv.enemy;
	const out = { ok: true, how: how, line: "", loot: {} };

	if (how === "execute") {
		if (own === "heaven") {
			r.piety = Math.min(100, (r.piety || 0) + 3);
			out.loot.piety = 3;
		} else {
			r.blood = Math.min(100, (r.blood || 0) + 4);
			out.loot.blood = 4;
			if (typeof V !== "undefined") { V.cash = (V.cash || 0) + 15000; }
			out.loot.cash = 15000;
		}
		out.line = "处决了。";
	} else {
		const cash = 40000;
		if (typeof V !== "undefined") { V.cash = (V.cash || 0) + cash; }
		out.loot.cash = cash;
		if (typeof V !== "undefined") { V.rep = (V.rep || 0) + 40; }
		out.loot.rep = 40;
		if (own === "heaven") {
			r.piety = Math.min(100, (r.piety || 0) + 1);
			out.loot.piety = 1;
		}
		out.line = "带走了。";
	}
	r.invasion.settled = how;
	return out;
};

/** 文本取用：inv.<kind>.<own>.<enemy> */
App.Religion.invasionText = function (kind, own, enemy) {
	if (typeof ReligionText === "undefined") { return ""; }
	const id = ["inv." + kind + "." + own + "." + enemy + ".L1.1", "inv.intro." + enemy + ".L1.1"][kind === "intro" ? 1 : 0];
	return ReligionText(id, {}, "");
};

/** 战报：一段完整文本（可供信仰标签或事件页直接插入） */
App.Religion.invasionReport = function (kind) {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (!r || !r.invasion) { return ""; }
	const inv = r.invasion;
	const own = inv.own;
	const enemy = inv.enemy;
	const T = App.Religion.invasionText(kind, own, enemy);
	return T || "";
};

/** 页面：显示当前入侵 + 应战/避战 + 处决/抓走 */
App.Religion.invasionPage = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	const r = App.Religion.ensureV();
	D.appendNewElement("h2", frag, "入侵与战事");
	/* —— 前哨站告急（反攻），与城市入侵分开显示 —— */
	if (typeof App.Religion.outpostRaidState === "function") {
		const rs = App.Religion.outpostRaidState();
		if (rs.outpostRaid && !rs.outpostRaid.resolved) {
			const raid = rs.outpostRaid;
			const defCn = (App.Religion.OUTPOSTS[raid.realm] && App.Religion.OUTPOSTS[raid.realm].cn) || "前哨站";
			const enemyCn = (App.Religion.OUTPOST_RAIDER_CN && App.Religion.OUTPOST_RAIDER_CN[raid.enemy]) || raid.enemy;
			D.appendNewElement("h3", frag, "前哨站告急");
			D.appendNewElement("div", frag, enemyCn + "正在反攻你的" + defCn + "（来袭 " + raid.power + "）。到「俘虏」页的前哨站区或下方按钮迎战。", "note");
			const pr = document.createElement("p");
			pr.append(App.UI.DOM.link("迎战（守住有奖励；守输前哨站被毁、一名奴隶被俘）", () => {
				const res = App.Religion.resolveOutpostRaid();
				App.UI.reload();
				return res.msg;
			}));
			frag.append(pr);
		}
	}

	if (!r.invasion) {
		D.appendNewElement("div", frag, "没有战事。城市暂时安静得让人不习惯。", "note");
		r.invasion = null;
		return frag;
	}

	const inv = r.invasion;
	const enemyCn = App.Religion.INV_ENEMY[inv.enemy].cn;
	D.appendNewElement("h3", frag, enemyCn + "打过来了");
	const intro = App.Religion.invasionReport("intro");
	if (intro) { D.appendNewElement("div", frag, intro); }
	D.appendNewElement("div", frag,
		"守备 " + App.Religion.invasionDefense() + "　对方 " + inv.power + "　（第 " + inv.week + " 周）", "note");
	if (inv.counterLabel) { D.appendNewElement("div", frag, "兵种克制（我方 " + inv.own + " 对 " + inv.enemy + "）：" + inv.counterLabel, "note"); }

	if (!inv.resolved) {
		const p1 = document.createElement("p");
		p1.append(App.UI.DOM.link("应战", () => {
			const res = App.Religion.resolveInvasion("fight");
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p1);
		const p2 = document.createElement("p");
		p2.append(App.UI.DOM.link("闭门避战", () => {
			const res = App.Religion.resolveInvasion("hide");
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p2);
	} else if (inv.lastResult === "win") {
		const body = App.Religion.invasionReport("win");
		if (body) { D.appendNewElement("div", frag, body); }
		if (!inv.settled) {
			const p3 = document.createElement("p");
			p3.append(App.UI.DOM.link("处决俘虏", () => {
				App.Religion.resolveCaptives("execute");
				App.UI.reload();
				return "处决了。";
			}));
			frag.append(p3);
			const p4 = document.createElement("p");
			p4.append(App.UI.DOM.link("抓走俘虏", () => {
				App.Religion.resolveCaptives("capture");
				App.UI.reload();
				return "带走了。";
			}));
			frag.append(p4);
		} else {
			const body2 = App.Religion.invasionReport(["cap", "exec"][inv.settled === "execute" ? 1 : 0]);
			if (body2) { D.appendNewElement("div", frag, body2); }
		}
	} else if (inv.lastResult === "lose") {
		const body3 = App.Religion.invasionReport("lose");
		if (body3) { D.appendNewElement("div", frag, body3); }
	} else {
		D.appendNewElement("div", frag, "你闭门不出。它们搜完就走了，街上有几天没人在夜里走路。", "note");
	}
	return frag;
};
