/* barracksUpgrades.js —— 三座兵营：正常奴隶兵 + 无人机 + 特色兵种，以及升级
 *
 * 你的话：特殊兵营和正常兵营一样——可以招正常奴隶兵、也可以招无人机、
 *         当然也能招特色兵种；升级和正常兵营一样该有很多，慢慢加。
 *
 * 三层兵源（每座特殊兵营都能用）：
 *   奴隶兵  Job.SOLDIER 的奴隶，本来就是你的人，兵营给他们编制和战力
 *   无人机  要原版 V.arcologyUpgrade.drones === 1（原版无人机巡逻升级），
 *           每座最多 2 + 扩建等级，买一架 25,000
 *   特色兵  恶魔兵 / 舞刃兵 / 圣卫兵（realmWorks.TROOPS，用原训练入口）
 *
 * 升级：每座 3 条（首批），都挂在 r.works[key].upgrades 上，按级叠加。
 */
App.Religion = App.Religion || {};

App.Religion.BARRACK_UPGRADES = {
	barracksHell: [
		{ id: "ironFang", cn: "铁牙", cost: 90000, req: null, eff: { combat: 0.04, soldiers: 2 }, note: "给每个兵换一口更好的牙；奴隶兵的战力也跟着涨" },
		{ id: "bloodTrough", cn: "血槽", cost: 140000, req: "ironFang", eff: { combat: 0.03, weeklyFear: 1, weeklyBlood: 1 }, note: "门口那条槽里常年有血，走进去的人会更快" },
		{ id: "expansion", cn: "兵营扩建", cost: 200000, req: "bloodTrough", eff: { droneCap: 1, soldiers: 2, combat: 0.02 }, note: "多出两排铺位，无人机也有地方停" }
	],
	barracksFallen: [
		{ id: "mirrorPlate", cn: "镜面甲", cost: 90000, req: null, eff: { combat: 0.03, weeklyKink: 1 }, note: "甲面打磨到能照见对手，她们喜欢这个" },
		{ id: "stageGin", cn: "舞台绞索", cost: 140000, req: "mirrorPlate", eff: { combat: 0.03, capture: 0.05 }, note: "行刑台上练出来的手法，抓活的更容易" },
		{ id: "rehearsalHall", cn: "排练厅", cost: 200000, req: "stageGin", eff: { droneCap: 1, soldiers: 3, combat: 0.02 }, note: "把杀人练成节目，也把节目练成杀人" }
	],
	barracksHeaven: [
		{ id: "whiteShield", cn: "白石盾", cost: 90000, req: null, eff: { combat: 0.03, weeklyPiety: 1 }, note: "盾上刻着名字，挡的时候会念出来" },
		{ id: "hymnWall", cn: "圣歌墙", cost: 140000, req: "whiteShield", eff: { combat: 0.02, weeklyPiety: 2 }, note: "墙上开口，风过去就是歌；守夜的人不困" },
		{ id: "chapelWard", cn: "祈祷室", cost: 200000, req: "hymnWall", eff: { droneCap: 1, soldiers: 2, combat: 0.02 }, note: "伤兵在这里包扎，无人机在这里充电" }
	]
};

App.Religion.workStore = function (workId) {
	const r = App.Religion.ensureV();
	if (typeof V !== "undefined" && V.arcologies && V.arcologies[0]) {
		/* 工程状态挂在原本的 works 记录上 */
	}
	if (!r.works) { r.works = {}; }
	if (!r.works[workId]) { r.works[workId] = {}; }
	return r.works[workId];
};

/** 某座兵营已买的升级列表 */
App.Religion.barracksUpgradesOwned = function (workId) {
	const store = App.Religion.workStore(workId);
	if (!Array.isArray(store.upgrades)) { store.upgrades = []; }
	return store.upgrades;
};

App.Religion.hasUpgrade = function (workId, upId) {
	return App.Religion.barracksUpgradesOwned(workId).includes(upId);
};

/** 下一批可买的升级（前置已满足、还没买） */
App.Religion.barracksUpgradesAvailable = function (workId) {
	const table = App.Religion.BARRACK_UPGRADES[workId] || [];
	const owned = App.Religion.barracksUpgradesOwned(workId);
	return table.filter(u => !owned.includes(u.id) && (!u.req || owned.includes(u.req)));
};

/** 买一条升级 */
App.Religion.buyBarracksUpgrade = function (workId, upId) {
	const table = App.Religion.BARRACK_UPGRADES[workId] || [];
	const up = table.find(u => u.id === upId);
	if (!up) { return { ok: false, msg: "没有这条升级。" }; }
	if (App.Religion.hasUpgrade(workId, upId)) { return { ok: false, msg: "已经买了。" }; }
	if (up.req && !App.Religion.hasUpgrade(workId, up.req)) { return { ok: false, msg: "前置没买。" }; }
	if (typeof V !== "undefined" && (V.cash || 0) < up.cost) { return { ok: false, msg: "钱不够。" }; }
	if (typeof V !== "undefined") { V.cash -= up.cost; }
	App.Religion.barracksUpgradesOwned(workId).push(upId);
	const frag = new DocumentFragment();
	App.UI.DOM.appendNewElement("div", frag, up.cn + " 建好了。" + up.note, "note");
	return { ok: true, msg: up.cn + " 建好了。", frag: frag };
};

/** 累计效果 */
App.Religion.barracksBonus = function (workId) {
	const table = App.Religion.BARRACK_UPGRADES[workId] || [];
	const owned = App.Religion.barracksUpgradesOwned(workId);
	const sum = { combat: 0, soldiers: 0, droneCap: 0, weeklyPiety: 0, weeklyFear: 0, weeklyKink: 0, weeklyBlood: 0, capture: 0 };
	for (const up of table) {
		if (!owned.includes(up.id)) { continue; }
		for (const k of Object.keys(up.eff)) { sum[k] += up.eff[k]; }
	}
	return sum;
};

/** 三层兵源 */
App.Religion.barracksRoster = function (workId) {
	const store = App.Religion.workStore(workId);
	const bonus = App.Religion.barracksBonus(workId);
	const SOLDIER_JOB = (typeof Job !== "undefined" && Job.SOLDIER !== undefined) ? Job.SOLDIER : "soldier";
	let soldiers = 0;
	if (typeof V !== "undefined" && V.slaves) {
		for (const s of V.slaves) {
			if (s.assignment === SOLDIER_JOB) { soldiers += 1; }
		}
	}
	const drones = store.drones || 0;
	const droneCap = 2 + bonus.droneCap;
	const Drones = (typeof V !== "undefined" && V.arcologyUpgrade) ? (V.arcologyUpgrade.drones === 1) : false;
	return {
		soldiers: soldiers,
		soldierPower: soldiers * (25 + bonus.soldiers * 5),
		drones: drones,
		droneCap: droneCap,
		droneAvail: Drones,
		troops: (function () {
			const KIND = { barracksHell: "demon", barracksFallen: "fallen", barracksHeaven: "angel" };
			const kind = KIND[workId] || null;
			let n = 0;
			if (kind && typeof V !== "undefined" && V.slaves) {
				for (const s of V.slaves) { if (s && s.troop && s.troopKind === kind) { n += 1; } }
			}
			return n;
		})(),
		troopCn: (function () {
			const KIND = { barracksHell: "demon", barracksFallen: "fallen", barracksHeaven: "angel" };
			const kind = KIND[workId] || null;
			return (kind && App.Religion.TROOPS && App.Religion.TROOPS[kind]) ? App.Religion.TROOPS[kind].cn : "特色兵";
		})()
	};
};

/** 买一架无人机（要原版无人机巡逻升级） */
App.Religion.buyDrone = function (workId) {
	const roster = App.Religion.barracksRoster(workId);
	if (!roster.droneAvail) { return { ok: false, msg: "城市还没解锁无人机巡逻。" }; }
	if (roster.drones >= roster.droneCap) { return { ok: false, msg: "停机位满了，得先扩建。" }; }
	const COST = 25000;
	if (typeof V !== "undefined" && (V.cash || 0) < COST) { return { ok: false, msg: "钱不够。" }; }
	if (typeof V !== "undefined") { V.cash -= COST; }
	const store = App.Religion.workStore(workId);
	store.drones = (store.drones || 0) + 1;
	return { ok: true, msg: "多了一架无人机，停在兵营后墙。" };
};

/** 这座兵营给城市防御加多少 */
App.Religion.barracksDefenseBonus = function (workId) {
	const roster = App.Religion.barracksRoster(workId);
	const bonus = App.Religion.barracksBonus(workId);
	let power = roster.soldierPower + roster.drones * 30;
	if (roster.troops > 0) { power += roster.troops * 45; }
	power = Math.round(power * (1 + bonus.combat));
	return power;
};

/** 页面：兵营升级 + 兵源 */
App.Religion.barracksPage = function (workId) {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	const W = (App.Religion.WORKS || []).find(w => w.id === workId);
	const roster = App.Religion.barracksRoster(workId);
	D.appendNewElement("h2", frag, (W ? W.name : "兵营") + "：兵源与升级");
	D.appendNewElement("div", frag,
		"奴隶兵 " + roster.soldiers + " 人（战力 " + roster.soldierPower + "）　"
		+ "无人机 " + roster.drones + "/" + roster.droneCap + (roster.droneAvail ? "" : "（未解锁）") + "　"
		+ roster.troopCn + " " + roster.troops + " 人　"
		+ "合计守备 +" + App.Religion.barracksDefenseBonus(workId), "note");
	if (typeof App.Religion.warCounter === "function") {
		const ownF = (typeof App.Religion.invasionOwnFaction === "function") ? App.Religion.invasionOwnFaction() : "none";
		const parts = ["demon", "fallen", "angel"].map(e => e + "：" + App.Religion.warCounter(ownF, e).label);
		D.appendNewElement("div", frag,
			"兵种克制：天使克恶魔、恶魔克堕天使、堕天使克天使（克制方 +15%，与其它加成合计封顶 +20%）。我方（" + ownF + "）对 " + parts.join("　"), "note");
	}
	if (roster.droneAvail && roster.drones < roster.droneCap) {
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("买一架无人机（25,000）", () => {
			App.Religion.buyDrone(workId);
			App.UI.reload();
			return "买了。";
		}));
		frag.append(p);
	}
	const avail = App.Religion.barracksUpgradesAvailable(workId);
	if (!avail.length) {
		D.appendNewElement("div", frag, "暂时没有新的升级。", "note");
	} else {
		for (const up of avail) {
			const p = document.createElement("p");
			p.append(App.UI.DOM.link("升级：" + up.cn + "（" + up.cost + "）", () => {
				App.Religion.buyBarracksUpgrade(workId, up.id);
				App.UI.reload();
				return up.note;
			}));
			D.appendNewElement("div", frag, up.note, "note");
			frag.append(p);
		}
	}
	const owned = App.Religion.barracksUpgradesOwned(workId);
	if (owned.length) {
		const names = owned.map(id => (App.Religion.BARRACK_UPGRADES[workId].find(u => u.id === id) || {}).cn || id);
		D.appendNewElement("div", frag, "已建：" + names.join("、"), "note");
	}
	/* —— 编入特色兵（trainSoldier 入口） —— */
	const KIND_OF = { barracksHell: "demon", barracksFallen: "fallen", barracksHeaven: "angel" };
	const _kind = KIND_OF[workId] || null;
	const _cfg = (_kind && App.Religion.TROOPS) ? App.Religion.TROOPS[_kind] : null;
	if (_cfg && typeof App.Religion.trainSoldier === "function" && typeof V !== "undefined" && V.slaves) {
		D.appendNewElement("h3", frag, "编入" + _cfg.cn);
		let shown = 0;
		for (const sl of V.slaves) {
			if (!sl || sl.troop) { continue; }
			const tt = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(sl) : "human";
			if (_cfg.race.indexOf(tt) === -1) { continue; }
			shown += 1;
			const pT = document.createElement("p");
			pT.append(App.UI.DOM.link("把 " + (sl.slaveName || "她") + " 编入" + _cfg.cn, () => {
				const res = App.Religion.trainSoldier(sl);
				App.UI.reload();
				return res.msg || "";
			}));
			frag.append(pT);
		}
		if (!shown) { D.appendNewElement("div", frag, "城里没有可编入的" + _cfg.cn + "人选。", "note"); }
	}
	return frag;
};
