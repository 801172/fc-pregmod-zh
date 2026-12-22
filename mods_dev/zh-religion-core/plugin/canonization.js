/* canonization.js —— 封圣体系（基础层，P0/P1 就生效）
 *
 * 三条信仰路线：
 *   ascension  圣耀（需 FSAscension ≥ 40）
 *   infernal   地狱（需 FSInfernal ≥ 40，且圣耀未扎根）
 *   self       我即神 —— 两边都不走，两边都抓，两边都封
 *
 * 封圣五类（文本与门禁都不同）：
 *   human      人类圣徒
 *   angelTrue  真天使：要"手不沾血"，但**接受重口性玩法**（血是唯一红线）
 *   angelFalse 伪天使：要"足够变态"（重口色色为主，嗜血只是表演，不追求高血腥）
 *   demonBorn  原生恶魔：要"血 + 超级重口"
 *   demonMade  转化恶魔：人转的，还要先做过转化（后期流程，字段先留）
 *
 * 阶位：none → blessed(宣福) → canonized(封圣) → apotheosis(至圣)
 *   · blessed / canonized 在奴隶详情页直接推进
 *   · **apotheosis 是城市事件**：条件满足后到教堂页点「至圣」按钮触发（不允许多位）
 *
 * 存档字段：
 *   V.religion.path / selfGod / saints[] / corruptions
 *   V.religion.blood  0-100 血腥度（献祭、处刑、切割…）
 *   V.religion.kink   0-100 变态度（重口性玩法、羞辱、器具、调教…）
 *   V.religion.worship 0-100 崇拜值
 *   V.religion.sacrificeStreak  连续无献祭周数
 *   V.religion.chapelTier       教堂等级（P2 由设施写入，基础层给默认 0）
 *   V.religion.lastApotheosisWeek / apotheosisHistory[]
 *   slave.celestialType / angelTruth / demonOrigin / canonStage / saintName
 */
globalThis.Canonization = (function () {
	"use strict";

	const TYPES = ["human", "angelTrue", "angelFalse", "demonBorn", "demonMade"];
	const TYPE_CN = {
		human: "人类圣徒",
		angelTrue: "真天使",
		angelFalse: "堕天使",
		demonBorn: "恶魔／魅魔",
		demonMade: "转化恶魔／魅魔"
	};
	/* 性别分支：恶魔分男女（男=恶魔，女=魅魔）；调用方优先用 RaceProfile.titleOf(slave) */
	const TYPE_CN_M = { demonBorn: "恶魔", demonMade: "转化恶魔" };
	const TYPE_CN_F = { demonBorn: "魅魔", demonMade: "转化魅魔" };
	const STAGES = ["none", "blessed", "canonized", "apotheosis"];
	const STAGE_CN = { none: "未封", blessed: "宣福", canonized: "封圣", apotheosis: "至圣" };
	const REQ = {
		blessed: { piety: 60, devotion: 40 },
		canonized: { piety: 80, devotion: 60 },
		apotheosis: { piety: 95, devotion: 85 }
	};
	const SELFGOD_BY_STAGE = { blessed: 1, canonized: 3, apotheosis: 5 };
	const PATHS = ["none", "ascension", "infernal", "self"];
	const PATH_CN = { none: "无路线", ascension: "圣耀", infernal: "地狱", self: "我即神" };
	const TYPE_PATHS = {
		human: ["none", "ascension", "infernal", "self"],
		angelTrue: ["ascension", "self"],
		angelFalse: ["ascension", "self"],
		demonBorn: ["infernal", "self"],
		demonMade: ["infernal", "self"]
	};

	/* 封圣位固定 3 个（不随神格扩张） */
	const CAP = 3;
	/* 至圣是城市事件：教堂等级、冷却、全城唯一 */
	const APOTHEOSIS_REQ = { chapelTier: 4, cooldownWeeks: 20, selfGod: 30 };

	/* 三分味的门禁边界：真天使只看血、伪天使只看变态、恶魔两样都要 */
	const GATE = {
		angelTrueBloodMax: 25,
		angelFalseKinkMin: 60,
		demonBloodMin: 60,
		demonKinkMin: 50,
		sacrificeFreeWeeks: 8
	};

	function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

	/* —— 状态初始化（幂等） —— */
	function ensureV() {
		if (typeof V === "undefined") { return null; }
		V.religion = V.religion || {};
		const r = V.religion;
		if (!Array.isArray(r.saints)) { r.saints = []; }
		if (PATHS.indexOf(r.path) === -1) { r.path = "none"; }
		if (typeof r.selfGod !== "number" || !Number.isFinite(r.selfGod)) { r.selfGod = 0; }
		if (typeof r.corruptions !== "number" || !Number.isFinite(r.corruptions)) { r.corruptions = 0; }
		if (typeof r.blood !== "number" || !Number.isFinite(r.blood)) { r.blood = 0; }
		if (typeof r.kink !== "number" || !Number.isFinite(r.kink)) { r.kink = 0; }
		if (typeof r.worship !== "number" || !Number.isFinite(r.worship)) { r.worship = 0; }
		if (typeof r.sacrificeStreak !== "number" || !Number.isFinite(r.sacrificeStreak)) { r.sacrificeStreak = 0; }
		if (typeof r.chapelTier !== "number") { r.chapelTier = 0; }
		if (typeof r.lastApotheosisWeek !== "number") { r.lastApotheosisWeek = -999; }
		if (!Array.isArray(r.apotheosisHistory)) { r.apotheosisHistory = []; }
		return r;
	}

	function ensureSlave(slave) {
		if (!slave) { return slave; }
		if (slave.celestialType !== "angel" && slave.celestialType !== "demon") {
			slave.celestialType = "human";
		}
		if (slave.celestialType === "angel" && typeof slave.angelTruth !== "number") { slave.angelTruth = 0; }
		if (slave.celestialType === "demon" && typeof slave.demonOrigin !== "string") { slave.demonOrigin = "born"; }
		if (typeof slave.canonStage !== "number" || !Number.isFinite(slave.canonStage)) { slave.canonStage = 0; }
		if (typeof slave.saintName !== "string") { slave.saintName = ""; }
		return slave;
	}

	function typeOf(slave) {
		ensureSlave(slave);
		if (slave.celestialType === "angel") {
			if (slave.angelTruth === 1) { return "angelTrue"; }
			if (slave.angelTruth === 2) { return "angelFalse"; }
			return "angelUnknown";
		}
		if (slave.celestialType === "demon") {
			return slave.demonOrigin === "made" ? "demonMade" : "demonBorn";
		}
		return "human";
	}

	function stageOf(slave) {
		ensureSlave(slave);
		return STAGES[clamp(slave.canonStage, 0, 3)];
	}

	/** 详情页可推进的下一阶（只到 canonized；至圣走城市事件） */
	function nextStage(slave) {
		ensureSlave(slave);
		const i = clamp(slave.canonStage, 0, 3);
		if (i >= 2) { return null; }
		return STAGES[i + 1];
	}

	function cap() { return CAP; }

	function saintsCount() {
		const r = ensureV();
		return r ? r.saints.length : 0;
	}

	function alreadySaint(slave) {
		const r = ensureV();
		if (!r || slave.ID === undefined) { return false; }
		return r.saints.some(function (s) { return s.id === slave.ID; });
	}

	/** 详细门禁，返回 {ok, reason, type, targetStage} */
	function eligible(slave) {
		const r = ensureV();
		if (!r) { return { ok: false, reason: "无存档状态" }; }
		ensureSlave(slave);
		const type = typeOf(slave);
		if (type === "angelUnknown") {
			return { ok: false, reason: "天使真伪未明，先做揭示", type: type };
		}
		const target = nextStage(slave);
		if (!target) { return { ok: false, reason: "封圣已满阶，至圣需在教堂触发", type: type }; }
		if ((TYPE_PATHS[type] || []).indexOf(r.path) === -1) {
			return { ok: false, reason: "当前路线（" + PATH_CN[r.path] + "）不容许封这类圣", type: type };
		}
		const req = REQ[target];
		if ((slave.piety || 0) < req.piety) {
			return { ok: false, reason: "敬虔不足（需 " + req.piety + "）", type: type, targetStage: target };
		}
		if ((slave.devotion || 0) < req.devotion) {
			return { ok: false, reason: "忠诚不足（需 " + req.devotion + "）", type: type, targetStage: target };
		}

		/* 三分味门禁：真天使看血、伪天使看变态、恶魔两样都要 */
		if (type === "angelTrue") {
			if (r.blood > GATE.angelTrueBloodMax) {
				return { ok: false, reason: "你的血腥度太高（" + r.blood + "），真天使不会接受", type: type };
			}
			if (r.sacrificeStreak < GATE.sacrificeFreeWeeks) {
				return {
					ok: false,
					reason: "需连续 " + GATE.sacrificeFreeWeeks + " 周无献祭（现 " + r.sacrificeStreak + " 周）",
					type: type
				};
			}
		}
		if (type === "angelFalse" && r.kink < GATE.angelFalseKinkMin) {
			return { ok: false, reason: "你的变态度不够（" + r.kink + "），伪天使看不上这种玩法", type: type };
		}
		if (type === "demonBorn" || type === "demonMade") {
			if (r.blood < GATE.demonBloodMin) {
				return { ok: false, reason: "血不够（" + r.blood + "），恶魔要的是血", type: type };
			}
			if (r.kink < GATE.demonKinkMin) {
				return { ok: false, reason: "玩法不够重（" + r.kink + "），恶魔要超级重口", type: type };
			}
			if (slave.soul !== undefined && slave.soul > 40) {
				return { ok: false, reason: "灵魂太完整：恶魔类封圣需 soul ≤ 40", type: type };
			}
		}
		if (type === "demonMade" && r.corruptions < 1) {
			return { ok: false, reason: "尚未完成过任何一次转化", type: type };
		}
		if (!alreadySaint(slave) && saintsCount() >= cap()) {
			return { ok: false, reason: "封圣位已满（上限 " + cap() + "）", type: type };
		}
		return { ok: true, type: type, targetStage: target };
	}

	/** 宣福 / 封圣（至圣不走这里） */
	function canonize(slave, week) {
		const chk = eligible(slave);
		if (!chk.ok) { return { ok: false, reason: chk.reason }; }
		const r = ensureV();
		const stage = chk.targetStage;
		slave.canonStage = STAGES.indexOf(stage);
		if (!slave.saintName) {
			slave.saintName = (slave.slaveName || "无名者") + "·" + STAGE_CN[stage];
		}
		const rec = {
			id: slave.ID !== undefined ? slave.ID : null,
			name: slave.slaveName || "",
			type: chk.type,
			stage: stage,
			week: typeof week === "number" ? week : (typeof V !== "undefined" && V.week ? V.week : 0),
			relic: null
		};
		const old = r.saints.filter(function (s) { return s.id !== null && s.id === rec.id; })[0];
		if (old) { old.stage = stage; old.week = rec.week; } else { r.saints.push(rec); }
		r.selfGod = clamp(r.selfGod + (SELFGOD_BY_STAGE[stage] || 1) + (r.path === "self" ? 2 : 0), 0, 100);
		return { ok: true, stage: stage, type: chk.type, typeName: TYPE_CN[chk.type], record: rec };
	}

	/** 至圣：城市事件，只能在教堂页触发 */
	function apotheosisGate(slave, week) {
		const r = ensureV();
		if (!r) { return { ok: false, reason: "无存档状态" }; }
		ensureSlave(slave);
		if (slave.canonStage < 2) {
			return { ok: false, reason: "需先封圣（当前 " + STAGE_CN[STAGES[clamp(slave.canonStage, 0, 3)]] + "）" };
		}
		if (slave.canonStage >= 3) { return { ok: false, reason: "已是至圣" }; }
		const req = REQ.apotheosis;
		if ((slave.piety || 0) < req.piety || (slave.devotion || 0) < req.devotion) {
			return { ok: false, reason: "敬虔/忠诚不足（需 " + req.piety + "/" + req.devotion + "）" };
		}
		if (r.chapelTier < APOTHEOSIS_REQ.chapelTier) {
			return { ok: false, reason: "需教堂 Ⅳ 级（现 " + r.chapelTier + " 级）" };
		}
		if (r.selfGod < APOTHEOSIS_REQ.selfGod) {
			return { ok: false, reason: "神格不足（需 " + APOTHEOSIS_REQ.selfGod + "）" };
		}
		const w = typeof week === "number" ? week : (typeof V !== "undefined" && V.week ? V.week : 0);
		if (w - r.lastApotheosisWeek < APOTHEOSIS_REQ.cooldownWeeks) {
			return { ok: false, reason: "上次至圣仅 " + (w - r.lastApotheosisWeek) + " 周前，需隔 " + APOTHEOSIS_REQ.cooldownWeeks + " 周" };
		}
		return { ok: true, type: typeOf(slave) };
	}

	function triggerApotheosis(slave, week) {
		const chk = apotheosisGate(slave, week);
		if (!chk.ok) { return { ok: false, reason: chk.reason }; }
		const r = ensureV();
		const w = typeof week === "number" ? week : (V && V.week ? V.week : 0);
		slave.canonStage = 3;
		r.lastApotheosisWeek = w;
		const rec = {
			id: slave.ID !== undefined ? slave.ID : null,
			name: slave.slaveName || "",
			type: chk.type,
			stage: "apotheosis",
			week: w,
			relic: null
		};
		const old = r.saints.filter(function (s) { return s.id !== null && s.id === rec.id; })[0];
		if (old) { old.stage = "apotheosis"; old.week = w; } else { r.saints.push(rec); }
		r.apotheosisHistory.push({ name: rec.name, type: chk.type, week: w });
		r.selfGod = clamp(r.selfGod + SELFGOD_BY_STAGE.apotheosis + (r.path === "self" ? 2 : 0), 0, 100);
		return { ok: true, type: chk.type, typeName: TYPE_CN[chk.type], record: rec, cityEvent: true };
	}

	/** 撤销封圣 */
	function defrock(slave) {
		const r = ensureV();
		if (!r) { return { ok: false, reason: "无存档状态" }; }
		ensureSlave(slave);
		if (slave.canonStage <= 0) { return { ok: false, reason: "尚未封圣" }; }
		const lost = slave.canonStage;
		slave.canonStage = 0;
		slave.saintName = "";
		if (slave.ID !== undefined) {
			r.saints = r.saints.filter(function (s) { return s.id !== slave.ID; });
		}
		r.selfGod = clamp(r.selfGod - 5 * lost, 0, 100);
		return { ok: true, lostStage: lost };
	}

	/** 每周：圣徒收益 + 自立神格 + 无献祭周数累积 */
	function weeklyTick() {
		const r = ensureV();
		if (!r) { return { rep: 0, selfGod: 0, saints: 0 }; }
		let rep = 0;
		for (const s of r.saints) {
			rep += { blessed: 1, canonized: 2, apotheosis: 4 }[s.stage] || 0;
		}
		r.sacrificeStreak = r.sacrificeStreak + 1;
		let god = 0;
		if (r.path === "self") {
			god = 1 + Math.min(r.saints.length, 3);
			if (r.worship >= 70) { god += 1; }
		}
		r.selfGod = clamp(r.selfGod + god, 0, 100);
		return { rep: rep, selfGod: god, saints: r.saints.length };
	}

	/** 行为登记：献祭会清零"无献祭周数"，并抬血腥度 */
	function registerSacrifice(amount) {
		const r = ensureV();
		if (!r) { return null; }
		r.sacrificeStreak = 0;
		r.blood = clamp(r.blood + (typeof amount === "number" ? amount : 8), 0, 100);
		return { blood: r.blood, streak: r.sacrificeStreak };
	}

	/** 行为登记：重口性玩法/调教抬变态度 */
	function registerKink(amount) {
		const r = ensureV();
		if (!r) { return null; }
		r.kink = clamp(r.kink + (typeof amount === "number" ? amount : 4), 0, 100);
		return { kink: r.kink };
	}

	function canSetPath(path) {
		const r = ensureV();
		if (!r) { return { ok: false, reason: "无存档状态" }; }
		if (PATHS.indexOf(path) === -1) { return { ok: false, reason: "未知路线" }; }
		if (path === "ascension") {
			const fs = arc("FSAscension");
			if (fs < 40) { return { ok: false, reason: "圣耀主义需 ≥ 40（现 " + fs + "）" }; }
		}
		if (path === "infernal") {
			const fs = arc("FSInfernal");
			if (fs < 40) { return { ok: false, reason: "地狱主义需 ≥ 40（现 " + fs + "）" }; }
			if (arc("FSAscension") >= 40) { return { ok: false, reason: "圣耀已扎根，无法转向地狱" }; }
		}
		if (path === "self") {
			if (arc("FSAscension") >= 40 || arc("FSInfernal") >= 40) {
				return { ok: false, reason: "两个主义都已扎根，无法自称我即神" };
			}
		}
		return { ok: true };
	}

	function arc(key) {
		if (typeof V === "undefined" || !V.arcologies || !V.arcologies[0]) { return 0; }
		return V.arcologies[0][key] || 0;
	}

	function setPath(path) {
		const chk = canSetPath(path);
		if (!chk.ok) { return chk; }
		const r = ensureV();
		r.path = path;
		return { ok: true, path: path, pathName: PATH_CN[path] };
	}

	function godTier() {
		const r = ensureV();
		const g = r ? r.selfGod : 0;
		if (g >= 100) { return { tier: 4, name: "成神" }; }
		if (g >= 80) { return { tier: 3, name: "显圣" }; }
		if (g >= 60) { return { tier: 2, name: "受祭" }; }
		if (g >= 30) { return { tier: 1, name: "被称神" }; }
		return { tier: 0, name: "凡人" };
	}

	function canCaptureBoth() {
		const r = ensureV();
		return !!r && r.path === "self";
	}

	function allSaints() {
		const r = ensureV();
		return r ? r.saints.slice() : [];
	}

	return {
		TYPES: TYPES, TYPE_CN: TYPE_CN, STAGES: STAGES, STAGE_CN: STAGE_CN,
		REQ: REQ, PATHS: PATHS, PATH_CN: PATH_CN, TYPE_PATHS: TYPE_PATHS,
		GATE: GATE, APOTHEOSIS_REQ: APOTHEOSIS_REQ, CAP: CAP,
		ensureV: ensureV, ensureSlave: ensureSlave,
		typeOf: typeOf, stageOf: stageOf, nextStage: nextStage,
		eligible: eligible, canonize: canonize,
		apotheosisGate: apotheosisGate, triggerApotheosis: triggerApotheosis,
		defrock: defrock, weeklyTick: weeklyTick,
		registerSacrifice: registerSacrifice, registerKink: registerKink,
		canSetPath: canSetPath, setPath: setPath,
		godTier: godTier, canCaptureBoth: canCaptureBoth,
		cap: cap, saintsCount: saintsCount, allSaints: allSaints
	};
})();
