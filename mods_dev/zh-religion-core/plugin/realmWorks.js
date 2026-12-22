/* realmWorks.js —— 圣所工程：把神域买的"科技/魔法/建筑"落成真正的设施升级
 *
 * 三项要求一次满足：
 *   1. 每座设施的升级都像正常建筑选项：在「圣所工程」页里按设施分组，买完即生效
 *   2. 每座设施都有 main 的城市升级（加繁荣 prosperity）
 *   3. 额外：武器制造（Weekly 收益 + 敬虔）、兵营（三族特殊奴隶兵）、克制三角
 *   4. 俱乐部不赚钱（原版就没钱），只给城市荣誉 + 阵营好感
 */
App.Religion = App.Religion || {};

/* 克制三角：天使打恶魔、恶魔打堕天使、堕天使打天使，各 +15% */
App.Religion.COUNTER = {
	angelTrue: ["demonBorn", "demonMade"],
	demonBorn: ["angelFalse"],
	demonMade: ["angelFalse"],
	angelFalse: ["angelTrue"]
};

/** 克制加成（attacker 打 defender）；返回 0 或 +0.15 */
App.Religion.counterBonus = function (attacker, defender) {
	if (!attacker || !defender) { return 0; }
	const ta = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(attacker) : "human";
	const td = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(defender) : "human";
	const list = App.Religion.COUNTER[ta];
	if (!list) { return 0; }
	return list.indexOf(td) !== -1 ? 0.15 : 0;
};

/* 工程表：facility 只是"挂在哪座设施下"，效果全部是我们自己结算的数值 */
App.Religion.WORKS = [
	/* —— 地狱 —— */
	{ id: "hellPit", realm: "hell", facility: "pit", facilityCn: "决斗坑", name: "地狱决斗坑",
		cost: { cash: 200000, blood: 8 }, prosperity: 2, weeklyCash: 40000,
		desc: "坑底铺了硫磺砖，血渗下去就干了。恶魔在这里打得最好。" , main: true },
	{ id: "hellGlory", realm: "hell", facility: "gloryHole", facilityCn: "光荣洞", name: "血洞",
		cost: { cash: 140000, blood: 5 }, prosperity: 1, weeklyCash: 26000, weeklyFear: 1,
		desc: "洞壁是热的。用过的人出来会安静好几天。", main: true },
	{ id: "hellFarmyard", realm: "hell", facility: "farmyard", facilityCn: "农厂", name: "硫磺农厂",
		cost: { cash: 180000, blood: 6 }, prosperity: 2, weeklyFood: 40, weeklyBlood: 1,
		desc: "土是黑的，长得比别处快；祭台就在田边。", main: true },
	{ id: "hellOrganFarm", realm: "hell", facility: "organFarm", facilityCn: "器官农场", name: "地狱器官农场",
		cost: { cash: 240000, blood: 10 }, prosperity: 2, weeklyCash: 55000, weeklyBlood: 2,
		desc: "器官在这里长得快，因为没人问它们从哪来。", main: true },
	{ id: "hellChurch", realm: "hell", facility: "church", facilityCn: "教堂", name: "地狱教堂",
		cost: { cash: 160000, blood: 7 }, prosperity: 2, weeklyPiety: 2, weeklyDevotionDemon: 1,
		desc: "祷词是反着念的。恶魔会自己走进来。", main: true },

	/* —— 堕落神域 —— */
	{ id: "fallenBrothel", realm: "fallen", facility: "brothel", facilityCn: "妓院", name: "金箔妓院",
		cost: { cash: 190000, kink: 7 }, prosperity: 3, weeklyCash: 60000, weeklyKink: 1,
		desc: "金箔贴满了墙。客人心甘情愿多付三成。", main: true },
	{ id: "fallenClub", realm: "fallen", facility: "club", facilityCn: "俱乐部", name: "谢幕剧场",
		cost: { cash: 210000, kink: 8 }, prosperity: 3, weeklyArena: 0.05, perSlave: true,
		desc: "台上挨打是节目，台下鼓掌是规矩。散场之后观众还站着不走，等一个谢幕。", main: true },
	{ id: "fallenChurch", realm: "fallen", facility: "church", facilityCn: "教堂", name: "堕落教堂",
		cost: { cash: 170000, kink: 6 }, prosperity: 2, weeklyPiety: 2, weeklyDevotionFallen: 1,
		desc: "金箔一直贴到祭坛。镜子里的人晚半拍才低头。", main: true },

	/* —— 天国 —— */
	{ id: "heavenChurch", realm: "heaven", facility: "church", facilityCn: "教堂", name: "白石教堂",
		cost: { rep: 22 }, prosperity: 3, weeklyPiety: 3, weeklyDevotionAngel: 1,
		desc: "石头是白的，钟声传得比城墙远。", main: true },
	{ id: "heavenBrothel", realm: "heaven", facility: "brothel", facilityCn: "妓院", name: "圣所妓院",
		cost: { rep: 18 }, prosperity: 2, weeklyCash: 45000, weeklyDevotionAngel: -1,
		desc: "她的拒绝被标上了价——这是天国唯一不肯承认的房间。", main: true },

	{ id: "heavenClub", realm: "heaven", facility: "club", facilityCn: "俱乐部", name: "忏悔室",
		cost: { rep: 20 }, prosperity: 2, perSlave: true,
		desc: "隔板后面不说话也能被听见。出来的人眼睛是红的，走的时候腰是直的。", main: true },

	/* —— 武器制造 / 兵营（两条主线，三条路线各有版本） —— */
	{ id: "forgeHell", realm: "hell", facility: "workshop", facilityCn: "工坊", name: "硫铁工坊",
		cost: { cash: 220000, blood: 9 }, prosperity: 2, weeklyCash: 70000, weeklyPiety: -1,
		desc: "造出来的刀会把伤口烧住。卖得很好，神职不太高兴。", main: true, weapon: true },
	{ id: "forgeFallen", realm: "fallen", facility: "workshop", facilityCn: "工坊", name: "金箔工坊",
		cost: { cash: 200000, kink: 6 }, prosperity: 2, weeklyCash: 65000, weeklyPiety: 1,
		desc: "武器镶金，买家认为贵的东西一定更利。", main: true, weapon: true },
	{ id: "forgeHeaven", realm: "heaven", facility: "workshop", facilityCn: "工坊", name: "白银工坊",
		cost: { rep: 20 }, prosperity: 2, weeklyCash: 58000, weeklyPiety: 3,
		desc: "白银打的刃不沾血。买家买的是这个说法。", main: true, weapon: true },
	{ id: "barracksHell", realm: "hell", facility: "barracks", facilityCn: "兵营", name: "恶魔兵营",
		cost: { cash: 250000, blood: 12 }, prosperity: 1, weeklyCash: -30000,
		desc: "角盔、硫铁甲，冲锋时不需要命令。", main: true, troops: "demon" },
	{ id: "barracksFallen", realm: "fallen", facility: "barracks", facilityCn: "兵营", name: "舞刃兵营",
		cost: { cash: 230000, kink: 10 }, prosperity: 1, weeklyCash: -28000,
		desc: "她们列队像登台。第一次冲锋也被编排过。", main: true, troops: "fallen" },
	{ id: "barracksHeaven", realm: "heaven", facility: "barracks", facilityCn: "兵营", name: "圣卫兵营",
		cost: { rep: 26 }, prosperity: 1, weeklyCash: -25000,
		desc: "白甲的卫队不喊口号，只站着。敌人先退半步。", main: true, troops: "angel" }
];

App.Religion.WORK_BY_ID = (function () {
	const m = {};
	for (const w of App.Religion.WORKS) { m[w.id] = w; }
	return m;
})();

/* 特殊奴隶兵：兵营工程解锁后，可把对应种族的奴隶训练成兵 */
App.Religion.TROOPS = {
	demon: { race: ["demonBorn", "demonMade"], cn: "恶魔兵", combat: 0.15 },
	fallen: { race: ["angelFalse"], cn: "舞刃兵", combat: 0.10 },
	angel: { race: ["angelTrue"], cn: "圣卫", combat: 0.10 }
};

/** 俱乐部按"上台的人是谁"算收益：每个奴隶按族给不同权重
 *  rep = 城市荣誉，piety = 敬虔，kink = 变态度，fallen/heaven = 阵营好感（可小数，汇总后取整） */
App.Religion.CLUB_WEIGHTS = {
	fallenClub: {
		angelFalse: { rep: 110, kink: 2, fallen: 0.4, piety: 0 },
		angelTrue: { rep: 150, kink: 3, fallen: 0.8, piety: 0, heaven: -0.5 },
		demonBorn: { rep: 70, kink: 3, fallen: 0.3, piety: 0 },
		demonMade: { rep: 60, kink: 2, fallen: 0.2, piety: 0 },
		human: { rep: 40, kink: 1, fallen: 0.1, piety: 0 }
	},
	heavenClub: {
		angelTrue: { rep: 120, piety: 2, heaven: 0.5, kink: 0 },
		angelFalse: { rep: 70, piety: 1, heaven: 0.2, kink: 0 },
		demonBorn: { rep: 30, piety: 0, heaven: -0.3, kink: 0 },
		demonMade: { rep: 50, piety: 1, heaven: 0.1, kink: 0 },
		human: { rep: 60, piety: 1, heaven: 0.3, kink: 0 }
	}
};

/** 这座俱乐部里每个奴隶的权重 */
App.Religion.clubSlaveWeight = function (workId, slave) {
	const table = App.Religion.CLUB_WEIGHTS[workId];
	if (!table) { return null; }
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return table[t] || table.human;
};

/** 汇总：扫所有在俱乐部上班的奴隶（Job.CLUB 全权重，Job.DJ 算一半上台权重的重要程度） */
App.Religion.clubContribution = function (workId) {
	const out = { count: 0, rep: 0, piety: 0, kink: 0, fallen: 0, heaven: 0, list: [] };
	if (typeof V === "undefined" || !V.slaves) { return out; }
	const CLUB_JOB = (typeof Job !== "undefined" && Job.CLUB !== undefined) ? Job.CLUB : "club";
	const DJ_JOB = (typeof Job !== "undefined" && Job.DJ !== undefined) ? Job.DJ : "DJ";
	for (const slave of V.slaves) {
		if (slave.assignment !== CLUB_JOB && slave.assignment !== DJ_JOB) { continue; }
		const w = App.Religion.clubSlaveWeight(workId, slave);
		if (!w) { continue; }
		const mult = (slave.assignment === DJ_JOB) ? 0.5 : 1;
		out.count += 1;
		out.rep += Math.round(w.rep * mult);
		out.piety += Math.round((w.piety || 0) * mult);
		out.kink += Math.round((w.kink || 0) * mult);
		out.fallen += (w.fallen || 0) * mult;
		out.heaven += (w.heaven || 0) * mult;
		out.list.push({
			name: slave.slaveName,
			race: (typeof App.Religion.RACE_CN !== "undefined" && App.Religion.RACE_CN[RaceProfile.typeOf(slave)])
				? App.Religion.RACE_CN[RaceProfile.typeOf(slave)] : RaceProfile.typeOf(slave),
			rep: Math.round(w.rep * mult),
			role: ["上台", "DJ（半权重）"][slave.assignment === DJ_JOB ? 1 : 0]
		});
	}
	return out;
};

App.Religion.builtWorks = function () {
	const r = App.Religion.ensureV();
	r.works = r.works || {};
	return r.works;
};

App.Religion.hasWork = function (id) {
	return App.Religion.builtWorks()[id] === true;
};

/** 是否已有某类兵营（返回兵种键或 null） */
App.Religion.barracksKind = function () {
	const b = App.Religion.builtWorks();
	if (b.barracksHell) { return "demon"; }
	if (b.barracksFallen) { return "fallen"; }
	if (b.barracksHeaven) { return "angel"; }
	return null;
};

/** 买下一项工程 */
App.Religion.buyWork = function (workId) {
	const w = App.Religion.WORK_BY_ID[workId];
	if (!w) { return { ok: false, msg: "没有这项工程。" }; }
	if (App.Religion.hasWork(workId)) { return { ok: false, msg: "已经建好了。" }; }
	const r = App.Religion.ensureV();
	const c = w.cost || {};
	if (typeof c.cash === "number" && V.cash < c.cash) { return { ok: false, msg: "钱不够：" + cashFormat(c.cash) + "。" }; }
	if (typeof c.blood === "number" && (r.blood || 0) < c.blood) { return { ok: false, msg: "血腥度不够：" + c.blood + "。" }; }
	if (typeof c.kink === "number" && (r.kink || 0) < c.kink) { return { ok: false, msg: "变态度不够：" + c.kink + "。" }; }
	if (typeof c.rep === "number" && App.Religion.realmRep(w.realm) < c.rep) { return { ok: false, msg: "好感不够：" + c.rep + "。" }; }

	if (typeof c.cash === "number") { cashX(-c.cash, "other"); }
	if (typeof c.blood === "number") { r.blood = Math.max(0, (r.blood || 0) - c.blood); }
	if (typeof c.kink === "number") { r.kink = Math.max(0, (r.kink || 0) - c.kink); }
	if (typeof c.rep === "number") { App.Religion.addRealmRep(w.realm, -c.rep); }

	App.Religion.builtWorks()[workId] = true;

	/* main 城市升级：立刻加繁荣 */
	if (w.main && typeof w.prosperity === "number") {
		App.Religion.addProsperity(w.prosperity);
	}
	const body = (typeof ReligionText !== "undefined") ? ReligionText("work." + workId + ".L1.1", {}, "") : "";
	return { ok: true, msg: `【${w.name}】建成。繁荣 +${w.prosperity || 0}。` + (body ? " " + body : "") };
};

/** 繁荣度：写进当前弧城 */
App.Religion.addProsperity = function (n) {
	if (!n) { return 0; }
	if (typeof V === "undefined" || !V.arcologies || !V.arcologies[0]) { return 0; }
	const a = V.arcologies[0];
	a.prosperity = Math.min(100, (a.prosperity || 0) + n);
	return n;
};

/** 每周结算：所有工程的收益与代价 */
App.Religion.applyWorksWeekly = function (slaves) {
	const b = App.Religion.builtWorks();
	const r = App.Religion.ensureV();
	const out = { cash: 0, food: 0, piety: 0, blood: 0, kink: 0, prosperity: 0, lines: [] };
	for (const w of App.Religion.WORKS) {
		if (!b[w.id]) { continue; }
		/* 三族科技（黑市）：该族建筑升到 2 级，周收益 ×familyMult */
		const wl = (typeof App.Religion.workLevel === "function") ? App.Religion.workLevel(w) : 1;
		const wm = wl >= 2 ? (App.Religion.BLACK.familyMult || 1.5) : 1;
		if (w.weeklyCash) { out.cash += Math.round(w.weeklyCash * wm); }
		if (w.weeklyFood) { out.food += Math.round(w.weeklyFood * wm); }
		if (w.weeklyPiety) { out.piety += Math.round(w.weeklyPiety * wm); }
		if (w.weeklyBlood) { out.blood += Math.round(w.weeklyBlood * wm); }
		if (w.weeklyKink) { out.kink += Math.round(w.weeklyKink * wm); }
		if (w.perSlave) {
			const cc = App.Religion.clubContribution(w.id);
			if (cc.count > 0) {
				const ccRep = Math.round(cc.rep * wm), ccPiety = Math.round(cc.piety * wm), ccKink = Math.round(cc.kink * wm);
				out.cityRep = (out.cityRep || 0) + ccRep;
				out.piety = (out.piety || 0) + ccPiety;
				out.kink = (out.kink || 0) + ccKink;
				if (typeof repX === "function") { repX(ccRep, "other"); }
				else if (typeof V !== "undefined") { V.rep = (V.rep || 0) + ccRep; }
				if (Math.abs(cc.fallen) >= 1) { App.Religion.addRealmRep("fallen", Math.round(cc.fallen * wm)); }
				if (Math.abs(cc.heaven) >= 1) { App.Religion.addRealmRep("heaven", Math.round(cc.heaven * wm)); }
				out.lines.push(w.name + (wl >= 2 ? '（2级）' : '') + "：上台 " + cc.count + " 人，城市荣誉 +" + ccRep
					+ (ccPiety ? "，敬虔 +" + ccPiety : "")
					+ (ccKink ? "，变态度 +" + ccKink : "")
					+ (Math.abs(cc.fallen) >= 1 ? "，堕落好感 " + (cc.fallen > 0 ? "+" : "") + Math.round(cc.fallen * wm) : "")
					+ (Math.abs(cc.heaven) >= 1 ? "，天国好感 " + (cc.heaven > 0 ? "+" : "") + Math.round(cc.heaven * wm) : ""));
			} else {
				out.lines.push(w.name + "（" + wl + "级）：台上没人，这一周什么也没有。");
			}
		}
		if (w.weeklyCityRep) {
			const repGain = Math.round(w.weeklyCityRep * wm);
			const before = (typeof V !== "undefined" && typeof V.rep === "number") ? V.rep : 0;
			if (typeof repX === "function") { repX(repGain, "other"); }
			else if (typeof V !== "undefined") { V.rep = (V.rep || 0) + repGain; }
			out.cityRep = (out.cityRep || 0) + repGain;
			out.lines.push(w.name + "：城市荣誉 +" + repGain + "（" + before + " → " + ((typeof V !== "undefined") ? V.rep : before) + "）");
		}
		if (w.weeklyRep) {
			out.rep = out.rep || {};
			for (const realmId of Object.keys(w.weeklyRep)) {
				const n = w.weeklyRep[realmId];
				App.Religion.addRealmRep(realmId, n);
				out.rep[realmId] = (out.rep[realmId] || 0) + n;
			}
		}
	}
	if (out.cash) { cashX(out.cash, "other"); }
	if (out.blood) { r.blood = Math.min(100, (r.blood || 0) + out.blood); }
	if (out.kink) { r.kink = Math.min(100, (r.kink || 0) + out.kink); }
	if (out.food && V.mods && V.mods.food && V.mods.food.enabled) {
		V.mods.food.lastWeek = (V.mods.food.lastWeek || 0) + out.food;
	}
	if (out.piety) {
		const list = Array.isArray(slaves) ? slaves : [];
		for (const s of list) {
			if (s && typeof s.piety === "number") { s.piety = Math.min(100, s.piety + out.piety); }
		}
	}
	/* 每周小繁荣漂移：城市自己在长 */
	const drift = App.Religion.WORKS.filter(w => b[w.id]).length;
	if (drift > 0) {
		out.prosperity = Math.min(2, Math.floor(drift / 3));
		if (out.prosperity > 0) { App.Religion.addProsperity(out.prosperity); }
	}
	return out;
};

/** 训练三族特殊奴隶兵 */
App.Religion.trainSoldier = function (slave) {
	if (!slave) { return { ok: false, msg: "没有人。" }; }
	const kind = App.Religion.barracksKind();
	if (!kind) { return { ok: false, msg: "先建一座兵营。" }; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const cfg = App.Religion.TROOPS[kind];
	if (cfg.race.indexOf(t) === -1) { return { ok: false, msg: "这座兵营不收她这种。" }; }
	if (slave.troop) { return { ok: false, msg: "她已经在编了。" }; }
	slave.troop = cfg.cn;
	slave.troopKind = kind;
	if (typeof slave.obedience === "number") { slave.obedience = Math.min(100, slave.obedience + 3); }
	const id = "troop." + kind + ".L1.1";
	const body = (typeof ReligionText !== "undefined")
		? ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "")
		: "";
	return { ok: true, msg: `她编入了${cfg.cn}。` + (body ? " " + body : ""), textId: id };
};

/** 奴隶兵的战斗力（在 combatMult 之外单独加） */
App.Religion.troopBonus = function (slave) {
	if (!slave || !slave.troop) { return 0; }
	const cfg = App.Religion.TROOPS[slave.troopKind];
	return cfg ? cfg.combat : 0;
};

/** 工程页（按设施分组，main 项就是"城市升级"） */
App.Religion.worksPage = function (refresh) {
	const frag = new DocumentFragment();
	const r = App.Religion.ensureV();
	App.UI.DOM.appendNewElement("h2", frag, "圣所工程");
	App.UI.DOM.appendNewElement("p", frag,
		"神域买来的东西在这里落成：每座设施一项主工程（城市升级，加繁荣），买完立刻生效，之后每周结算收益。", "note");
	App.UI.DOM.appendNewElement("p", frag,
		`血腥度 ${r.blood || 0}　变态度 ${r.kink || 0}　天国好感 ${App.Religion.realmRep("heaven")}　堕落好感 ${App.Religion.realmRep("fallen")}　地狱好感 ${App.Religion.realmRep("hell")}`, "note");

	const groups = {};
	for (const w of App.Religion.WORKS) {
		groups[w.facilityCn] = groups[w.facilityCn] || [];
		groups[w.facilityCn].push(w);
	}
	for (const fac of Object.keys(groups)) {
		App.UI.DOM.appendNewElement("h3", frag, "· " + fac);
		for (const w of groups[fac]) {
			const row = document.createElement("div");
			const owned = App.Religion.hasWork(w.id);
			const price = [];
			if (w.cost.cash) { price.push(cashFormat(w.cost.cash)); }
			if (w.cost.blood) { price.push("血 " + w.cost.blood); }
			if (w.cost.kink) { price.push("变态度 " + w.cost.kink); }
			if (w.cost.rep) { price.push("好感 " + w.cost.rep); }
			App.UI.DOM.appendNewElement("div", row, `${w.name}　${price.join(" + ")}　繁荣 +${w.prosperity || 0}`);
			App.UI.DOM.appendNewElement("div", row, w.desc, "note");
			const eff = [];
			if (w.weeklyCash) {
				const SIGN = ["周支出 ", "周收入 +"];
				eff.push(SIGN[w.weeklyCash > 0 ? 1 : 0] + cashFormat(Math.abs(w.weeklyCash)));
			}
			if (w.weeklyFood) { eff.push("周食物 +" + w.weeklyFood); }
			if (w.weeklyPiety) {
				const P_SIGN = ["", "+"];
				eff.push("周敬虔 " + P_SIGN[w.weeklyPiety > 0 ? 1 : 0] + w.weeklyPiety);
			}
			if (w.weeklyBlood) { eff.push("周血腥 +" + w.weeklyBlood); }
			if (w.weeklyKink) { eff.push("周变态度 +" + w.weeklyKink); }
			if (w.weeklyFear) { eff.push("周恐惧 +" + w.weeklyFear); }
			if (w.perSlave) { eff.push("按上台的奴隶逐人计权重"); }
			if (w.weeklyCityRep) { eff.push("周城市荣誉 +" + w.weeklyCityRep); }
			if (w.weeklyRep) {
				for (const realmId of Object.keys(w.weeklyRep)) {
					const CN = { hell: "地狱", heaven: "天国", fallen: "堕落" };
					eff.push("周好感 +" + w.weeklyRep[realmId] + "（" + (CN[realmId] || realmId) + "）");
				}
			}
			if (w.weapon) { eff.push("可造特殊武器贩卖"); }
			if (w.troops) { eff.push("可训练" + App.Religion.TROOPS[w.troops].cn); }
			if (eff.length) { App.UI.DOM.appendNewElement("div", row, eff.join("　"), "note"); }
			if (owned) {
				const wlv = (typeof App.Religion.workLevel === "function") ? App.Religion.workLevel(w) : 1;
				const famTx = (App.Religion.FAMILY_TECH_TEXT && App.Religion.FAMILY_TECH_TEXT[w.realm]) || null;
				const famName = (famTx && famTx.name) || ((App.Religion.FAMILY_CN && App.Religion.FAMILY_CN[w.realm]) || w.realm) + '科技';
				const lvLine = wlv >= 2
					? '（已建成 · 等级 2 · ' + famName + '已生效）'
					: '（已建成 · 等级 1 · 黑市买「' + famName + '」可升到 2 级）';
				App.UI.DOM.appendNewElement("div", row, lvLine, "note");
			} else {
				const btn = document.createElement("p");
				btn.append(App.UI.DOM.link("开工", () => {
					const res = App.Religion.buyWork(w.id);
					if (typeof refresh === "function") { refresh(); }
					return res.ok ? res.msg : "失败：" + res.msg;
				}));
				row.append(btn);
			}
			frag.append(row);
		}
	}

	/* 黑市科技买下的设施：也算城市升级里的一项 */
	if (typeof App.Religion.blackState === "function") {
		const bs = App.Religion.blackState();
		App.UI.DOM.appendNewElement("h3", frag, "· 黑市设施");
		if (!bs.tech) {
			App.UI.DOM.appendNewElement("div", frag, "心智修复所　未解锁（黑市科技）", "note");
		} else {
			const row = document.createElement("div");
			const lvl = [0, 1, 2][bs.magic ? 2 : 1];
			App.UI.DOM.appendNewElement("div", row,
				"心智修复所　等级 " + lvl + "　治疗周期 " + App.Religion.recoverWeeks() + " 周　已建成");
			App.UI.DOM.appendNewElement("div", row,
				"黑市买来的主城升级：能把心智破碎的人恢复心智。等级 2 用天国的魔法加速。", "note");
			if (!bs.magic) {
				const btn = document.createElement("p");
				btn.append(App.UI.DOM.link("升级（天国魔法 " + App.Religion.blackPrice("magic") + "）", () => {
					const res = App.Religion.buyHeavenMagic();
					if (typeof refresh === "function") { refresh(); }
					return res.msg;
				}));
				row.append(btn);
			}
			frag.append(row);
		}
	}

	App.UI.DOM.appendNewElement("h3", frag, "· 克制");
	App.UI.DOM.appendNewElement("p", frag, "天使克恶魔、恶魔克堕天使、堕天使克天使，克制方战斗力 +15%（与其它加成合计不超过 +20%）。", "note");
	return frag;
};
