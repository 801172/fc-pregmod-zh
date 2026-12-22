/* raceProfile.js —— 种族档案：决定"这个奴隶能接受什么、身体长什么样、性格偏哪边"
 *
 * 所有下游系统（性行为文本、忠诚/敬虔修正、行为癖好、穿戴、立绘）都只读这一张表，
 * 所以它是"最该先立"的那块地基：表定死了，文本和美术才有稳定的键可对。
 *
 * 五类（复用 Canonization.typeOf 的判定）：
 *   human       人类奴隶
 *   angelTrue   真天使   —— 色色可以，变态色色不行，一滴血都不行
 *   angelFalse  伪天使   —— 变态色色是主场，但用"禁欲/羞辱"的表演包装；嗜血只作点缀
 *   demonBorn   原生恶魔 —— 什么都接，血与超级重口是标配
 *   demonMade   转化恶魔 —— 同恶魔，但还留着人的羞耻与名字
 *
 * 行为大类（KINDS），1..3 = 接受度，0 = 直接拒绝：
 *   vanilla 普通性交 / oral 口 / anal 肛 / bondage 束缚 / pain 痛 / degradation 羞辱贬低
 *   exhibition 展示 / blood 见血 / gore 拆解内脏 / soul 灵魂抽取
 */
globalThis.RaceProfile = (function () {
	"use strict";

	const KINDS = ["vanilla", "oral", "anal", "bondage", "pain", "degradation", "exhibition", "blood", "gore", "soul"];
	const KIND_CN = {
		vanilla: "普通性交", oral: "口", anal: "肛", bondage: "束缚", pain: "痛",
		degradation: "羞辱贬低", exhibition: "展示", blood: "见血", gore: "拆解内脏", soul: "灵魂抽取"
	};

	/* 接受度矩阵：0 拒绝 / 1 勉强（要条件、要代价）/ 2 接受 / 3 主动偏好 */
	const MATRIX = {
		human: { vanilla: 3, oral: 3, anal: 2, bondage: 2, pain: 2, degradation: 1, exhibition: 2, blood: 0, gore: 0, soul: 0 },
		angelTrue: { vanilla: 3, oral: 3, anal: 2, bondage: 1, pain: 1, degradation: 0, exhibition: 2, blood: 0, gore: 0, soul: 0 },
		angelFalse: { vanilla: 1, oral: 2, anal: 2, bondage: 3, pain: 2, degradation: 3, exhibition: 3, blood: 1, gore: 0, soul: 0 },
		demonBorn: { vanilla: 3, oral: 3, anal: 3, bondage: 3, pain: 3, degradation: 3, exhibition: 3, blood: 3, gore: 3, soul: 3 },
		demonMade: { vanilla: 2, oral: 3, anal: 3, bondage: 3, pain: 3, degradation: 2, exhibition: 2, blood: 2, gore: 2, soul: 3 }
	};

	/* 拒绝理由（给 UI 用，不是文本槽：这里是机制反馈，走固定中文） */
	const REFUSE = {
		angelTrue: {
			degradation: "真天使不接受把人踩进泥里的玩法 —— 她要的是自愿的沉沦，不是羞辱。",
			blood: "真天使不碰血。这条线对她不存在。",
			gore: "真天使不碰切割与内脏。",
			soul: "灵魂不属于她的领域。"
		},
		angelFalse: {
			gore: "伪天使只做表演性的血，不做拆解。"
		},
		demonBorn: {},
		demonMade: {},
		human: {
			blood: "普通奴隶见血就崩，得先训练。",
			gore: "普通奴隶承受不了拆解。",
			soul: "灵魂抽取需要恶魔类的容器。"
		}
	};

	/* 忠诚/敬虔的漂移修正：同一件事，不同种族反应不同 */
	const MODIFIER = {
		human: { devotion: 1.0, piety: 1.0, fear: 1.0 },
		angelTrue: { devotion: 0.7, piety: 1.6, fear: 0.6 },
		angelFalse: { devotion: 0.8, piety: 1.3, fear: 1.2 },
		demonBorn: { devotion: 0.5, piety: 0.3, fear: 0.4 },
		demonMade: { devotion: 0.7, piety: 0.6, fear: 1.0 }
	};

	/* 身体差异（立绘/描述/事件都用这些开关） */
	const BODY = {
		human: { wings: 0, horns: 0, tail: 0, halo: 0, skin: "normal", scent: "none", bodyTemp: 0, pupils: "round", bloodSurface: "normal" },
		angelTrue: { wings: 1, horns: 0, tail: 0, halo: 1, skin: "marble", scent: "clean", bodyTemp: -1, pupils: "round", bloodSurface: "none" },
		angelFalse: { wings: 1, horns: 0, tail: 0, halo: 1, skin: "goldLeaf", scent: "incense", bodyTemp: 0, pupils: "round", bloodSurface: "gold" },
		demonBorn: { wings: 0, horns: 1, tail: 1, halo: 0, skin: "sulfur", scent: "sulfur", bodyTemp: 2, pupils: "vertical", bloodSurface: "black" },
		demonMade: { wings: 0, horns: 1, tail: 1, halo: 0, skin: "scar", scent: "ash", bodyTemp: 1, pupils: "round", bloodSurface: "red" }
	};

	/* 穿戴/装扮套装 id —— 美术流水线按这个 id 找图层，先只立 id，不出图 */
	const OUTFIT = {
		human: ["slave_base"],
		angelTrue: ["angel_marble", "angel_wing_white", "angel_halo_thin"],
		angelFalse: ["angel_purple", "angel_gold_leaf", "angel_wing_gilded"],
		demonBorn: ["demon_chain", "demon_horn", "demon_tail"],
		demonMade: ["demon_made_scar", "demon_horn_small", "demon_tail_new"]
	};

	/* 性格偏向：这个种族更容易/更不容易长成哪种 flaw（只给权重，不强制） */
	const FLAW_BIAS = {
		human: { devout: 1.0, liberated: 1.0, anorexic: 1.0, "hates oral": 1.0 },
		angelTrue: { devout: 2.5, liberated: 0.6, anorexic: 0.3, "hates oral": 0.8 },
		angelFalse: { devout: 2.0, liberated: 1.2, anorexic: 0.5, "hates oral": 1.4 },
		demonBorn: { devout: 0.4, liberated: 0.4, anorexic: 0.2, "hates oral": 0.2 },
		demonMade: { devout: 0.8, liberated: 0.8, anorexic: 0.4, "hates oral": 0.5 }
	};

	/* 文本键前缀：文本槽按 "act.<race>.<kind>.<level>.<n>" 走，方便一次换一批 */
	const TEXT_KEY = {
		human: "human",
		angelTrue: "angelTrue",
		angelFalse: "angelFalse",
		demonBorn: "demonBorn",
		demonMade: "demonMade"
	};

	function typeOf(slave) {
		if (typeof Canonization !== "undefined") { return Canonization.typeOf(slave); }
		if (!slave) { return "human"; }
		if (slave.celestialType === "angel") {
			return slave.angelTruth === 1 ? "angelTrue" : (slave.angelTruth === 2 ? "angelFalse" : "angelUnknown");
		}
		if (slave.celestialType === "demon") { return slave.demonOrigin === "made" ? "demonMade" : "demonBorn"; }
		return "human";
	}

	function get(slave) {
		const type = typeOf(slave);
		const row = MATRIX[type === "angelUnknown" ? "human" : type];
		return {
			type: type,
			matrix: row,
			modifier: MODIFIER[type === "angelUnknown" ? "human" : type],
			body: BODY[type === "angelUnknown" ? "human" : type],
			outfit: OUTFIT[type === "angelUnknown" ? "human" : type],
			flawBias: FLAW_BIAS[type === "angelUnknown" ? "human" : type],
			textKey: TEXT_KEY[type === "angelUnknown" ? "human" : type]
		};
	}

	/** 这个奴隶对某类行为的态度：{ok, level, reason, modifier} */
	function accepts(slave, kind) {
		const type = typeOf(slave);
		if (type === "angelUnknown") {
			return { ok: false, level: 0, reason: "真伪未明：先做揭示，才知道她能接什么", type: type };
		}
		const row = MATRIX[type];
		const level = row[kind];
		if (level === undefined) { return { ok: false, level: 0, reason: "未知行为类别：" + kind, type: type }; }
		const mod = MODIFIER[type];
		if (level === 0) {
			const reason = (REFUSE[type] && REFUSE[type][kind]) || (KIND_CN[kind] + "：这一类她不接受。");
			return { ok: false, level: 0, reason: reason, type: type, modifier: { devotion: 0, piety: 0, fear: 1 } };
		}
		const retreat = level === 1;
		return {
			ok: true,
			level: level,
			retreat: retreat,
			type: type,
			modifier: {
				devotion: mod.devotion * (retreat ? 0.5 : (level === 3 ? 1.3 : 1)),
				piety: mod.piety * (retreat ? 0.6 : (level === 3 ? 1.2 : 1)),
				fear: mod.fear * (retreat ? 1.4 : 1)
			}
		};
	}

	/** 供文本系统拿键：act.angelTrue.degradation.L2.3 */
	function textId(slave, kind, level, n) {
		const key = get(slave).textKey;
		return "act." + key + "." + kind + ".L" + level + "." + (n || 1);
	}

	/** 立绘/描述用 */
	function body(slave) { return get(slave).body; }
	function outfit(slave) { return get(slave).outfit.slice(); }
	function flawBias(slave) { return get(slave).flawBias; }

	/** 按 flawBias 权重从 [anorexic, gluttonous, devout, liberated] 里抽一个（返回 1..4，与 mentalTension 的 effect 同号） */
	function flawPick(slave, roll) {
		const b = flawBias(slave) || {};
		const keys = ["anorexic", "gluttonous", "devout", "liberated"];
		const w = keys.map(k => {
			const v = (b[k] === undefined) ? 1 : b[k];
			return Math.max(1, Math.round(v * 10));
		});
		const tot = w.reduce((a, c) => a + c, 0);
		let x = Math.floor((roll === undefined ? Math.random() : roll) * tot);
		if (x < 0) { x = 0; }
		if (x >= tot) { x = tot - 1; }
		for (let i = 0; i < w.length; i++) {
			if (x < w[i]) { return i + 1; }
			x -= w[i];
		}
		return 4;
	}

	/** 对某个行为把"忠诚/敬虔/恐惧"三个乘数打包给调用方 */
	function applyTo(slave, kind, deltas) {
		const a = accepts(slave, kind);
		if (!a.ok) { return { ok: false, reason: a.reason, deltas: { devotion: 0, piety: 0, fear: 0 } }; }
		const out = {};
		for (const k of Object.keys(deltas || {})) {
			out[k] = deltas[k] * (a.modifier[k] === undefined ? 1 : a.modifier[k]);
		}
		return { ok: true, retreat: a.retreat, level: a.level, deltas: out };
	}

	/** 种族简介（详情页/图鉴一行） */
	function summary(slave) {
		const t = typeOf(slave);
		const cn = (typeof Canonization !== "undefined" && Canonization.TYPE_CN[t]) || t;
		const likes = KINDS.filter(k => MATRIX[t === "angelUnknown" ? "human" : t][k] === 3).map(k => KIND_CN[k]);
		const bans = KINDS.filter(k => MATRIX[t === "angelUnknown" ? "human" : t][k] === 0).map(k => KIND_CN[k]);
		return cn + "：偏好「" + (likes.join("、") || "无") + "」；不接受「" + (bans.join("、") || "无") + "」";
	}

	return {
		KINDS: KINDS, KIND_CN: KIND_CN, MATRIX: MATRIX, MODIFIER: MODIFIER,
		BODY: BODY, OUTFIT: OUTFIT, FLAW_BIAS: FLAW_BIAS, REFUSE: REFUSE, TEXT_KEY: TEXT_KEY,
		typeOf: typeOf, get: get, accepts: accepts, applyTo: applyTo,
		textId: textId, body: body, outfit: outfit, flawBias: flawBias, flawPick: flawPick, summary: summary
	};
})();

/* —— 称谓：恶魔分男女（男=恶魔，女=魅魔）；堕天使不分性别 —— */
App.RaceProfile = App.RaceProfile || {};
if (typeof RaceProfile !== "undefined") { App.RaceProfile = RaceProfile; }

const TITLE = {
	human: "人类",
	angelTrue: "真天使",
	angelUnknown: "天使（未明）",
	angelFalse: "堕天使",
	demonBorn: { m: "恶魔", f: "魅魔" },
	demonMade: { m: "转化恶魔", f: "转化魅魔" }
};

/** 判定性别：有阴茎记为男，否则女（缺字段时按女，避免旧档误判） */
RaceProfile.isFemale = function (slave) {
	if (!slave) { return true; }
	if (typeof slave.dick === "number" && slave.dick > 0) { return false; }
	return true;
};

/** 种族称谓（带性别）：玩家看到的是"魅魔"而不是"恶魔（女）" */
RaceProfile.titleOf = function (slave) {
	const t = RaceProfile.typeOf(slave);
	const v = TITLE[t];
	if (typeof v === "string") { return v; }
	if (v && typeof v === "object") { return RaceProfile.isFemale(slave) ? v.f : v.m; }
	return "人类";
};
