/* feelings.js —— 「询问感受」：三族看的是不同的数值，问出来的口气也不同
 *
 * 你的规则：
 *   恶魔   重点 好感（虔诚度）→ 主权重 devotion / piety
 *   堕天使 重点 信任        → 主权重 trust
 *   真天使 重点 恐惧（越少越好）→ 主权重 fear 反向；三个值都重要，恐惧稍高
 *   最信任 / 最好感时的风格：
 *     堕落 = 傲娇　恶魔 = 女强人　天使 = 傻白甜
 *   三个关键词：恶魔 = 征服　堕天使 = 信任　天使 = 相互失去陌生感
 *
 * 其他数值不是没用，只是权重低。
 */
App.Religion = App.Religion || {};

App.Religion.FEEL_WEIGHT = {
	demonBorn: { devotion: 1.6, piety: 1.2, trust: 0.7, fear: 0.5, invertFear: false },
	demonMade: { devotion: 1.5, piety: 1.1, trust: 0.8, fear: 0.5, invertFear: false },
	angelFalse: { trust: 1.8, devotion: 0.9, piety: 0.5, fear: 0.6, invertFear: false },
	angelTrue: { fear: 1.5, trust: 1.1, devotion: 1.0, piety: 1.0, invertFear: true }
};

App.Religion.FEEL_KEYWORD = { demonBorn: "征服", demonMade: "征服", angelFalse: "信任", angelTrue: "相互失去陌生感" };

/** 加权分：0..100 */
App.Religion.feelingScore = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const w = App.Religion.FEEL_WEIGHT[t] || App.Religion.FEEL_WEIGHT.demonBorn;
	const V_NUM = {
		devotion: (slave && typeof slave.devotion === "number") ? slave.devotion : 0,
		piety: (slave && typeof slave.piety === "number") ? slave.piety : 0,
		trust: (slave && typeof slave.trust === "number") ? slave.trust : 0,
		fear: (slave && typeof slave.fear === "number") ? slave.fear : 0
	};
	if (w.invertFear) { V_NUM.fear = 100 - V_NUM.fear; }
	let sum = 0;
	let wsum = 0;
	for (const k of ["devotion", "piety", "trust", "fear"]) {
		sum += V_NUM[k] * w[k];
		wsum += w[k];
	}
	return Math.round(sum / wsum);
};

/** 档次 0..4：冷 / 试探 / 习惯 / 亲近 / 极近 */
App.Religion.feelingTier = function (slave) {
	const s = App.Religion.feelingScore(slave);
	const TIER = [0, 1, 2, 3, 4];
	return TIER[s >= 75 ? 4 : (s >= 60 ? 3 : (s >= 42 ? 2 : (s >= 25 ? 1 : 0)))];
};

App.Religion.FEEL_TIER_CN = ["还没到可以问的地步", "试探着答", "答得习惯", "答得亲近", "答得很近"];

/** 最高档的三族风格 */
App.Religion.feelingStyle = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const tier = App.Religion.feelingTier(slave);
	const devotion = (slave && slave.devotion) || 0;
	const trust = (slave && slave.trust) || 0;
	const fear = (slave && typeof slave.fear === "number") ? slave.fear : 100;
	/* 满值口径：恶魔 好感≥90 / 堕天使 信任≥90 / 天使 恐惧≤20，且整体至少到"亲近"档 */
	const TOP = {
		demonBorn: devotion >= 90,
		demonMade: devotion >= 90,
		angelFalse: trust >= 90,
		angelTrue: fear <= 20
	};
	if (!TOP[t] || tier < 3) { return null; }
	const STYLE = { demonBorn: "女强人", demonMade: "女强人", angelFalse: "傲娇", angelTrue: "傻白甜" };
	return STYLE[t] || null;
};

/** 按原版做法拼句：三段拼起来，不是一句整话 */
App.Religion.feelPronouns = function (slave) {
	if (typeof getPronouns === "function") {
		const p = getPronouns(slave);
		return { name: (slave && slave.slaveName) || "她", He: p.He, his: p.his, her: p.her, him: p.him };
	}
	const name = (slave && slave.slaveName) || "她";
	return { name, He: "她", his: "她的", her: "她", him: "她" };
};

/** 三段：open（谁开口）/ mid（说了什么）/ close（你怎么接） */
App.Religion.feelParts = function (slave) {
	if (typeof ReligionText === "undefined" || !slave) { return []; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const race = (t === "demonMade") ? "demonBorn" : t;
	const tier = App.Religion.feelingTier(slave);
	const P = App.Religion.feelPronouns(slave);
	const out = [];
	for (const k of ["open", "mid", "close"]) {
		const txt = ReligionText("feel.ask." + race + ".t" + tier + "." + k + ".L1.1", P, "");
		if (txt) { out.push(txt); }
	}
	return out;
};

/** 问一次（每周一次）：小涨，按她一族的重点涨 */
App.Religion.askFeelings = function (slave) {
	if (!slave) { return { ok: false, msg: "没有人可问。" }; }
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	if (slave._relAskedWeek === week) { return { ok: false, msg: "这周已经问过了。" }; }
	slave._relAskedWeek = week;
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const tier = App.Religion.feelingTier(slave);
	const KEY = { demonBorn: "devotion", demonMade: "devotion", angelFalse: "trust", angelTrue: "fear" };
	const key = KEY[t] || "devotion";
	if (key === "fear") { slave.fear = Math.max(0, (slave.fear || 0) - 2); }
	else { slave[key] = Math.min(100, (slave[key] || 0) + 2); }
	if (typeof ReligionText === "undefined") { return { ok: true, msg: "" }; }
	const race = (t === "demonMade") ? "demonBorn" : t;
	const parts = App.Religion.feelParts(slave);
	return { ok: true, msg: parts.join(""), parts: parts, tier: tier, style: App.Religion.feelingStyle(slave), keyword: App.Religion.FEEL_KEYWORD[t] || "" };
};

/** 页面 */
App.Religion.feelingsPanel = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	D.appendNewElement("h2", frag, "询问感受");
	D.appendNewElement("div", frag, "恶魔看好感与虔诚，堕天使看信任，真天使看恐惧（越低越近）。三个关键词：征服、信任、相互失去陌生感。", "note");
	if (typeof V === "undefined" || !V.slaves || !V.slaves.values) { return frag; }
	const list = Array.from(V.slaves.values());
	for (const slave of list) {
		const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
		const score = App.Religion.feelingScore(slave);
		const tier = App.Religion.feelingTier(slave);
		const style = App.Religion.feelingStyle(slave);
		D.appendNewElement("h3", frag, slave.slaveName + "　" + score + "　" + App.Religion.FEEL_TIER_CN[tier]
			+ (style ? "　" + style : ""));
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("问她现在怎么想的", () => {
			const res = App.Religion.askFeelings(slave);
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p);
	}
	return frag;
};

/** 三族对「改造」的态度（用加减好感/信任/恐惧表现）
 *  恶魔：兴奋到极点　堕天使：兴奋到极点但讨厌　真天使：全都讨厌 */
App.Religion.MOD_ATTITUDE = {
	demonBorn: { cn: "兴奋到极点", devotion: 8, trust: 4, fear: -6 },
	demonMade: { cn: "兴奋", devotion: 6, trust: 3, fear: -5 },
	angelFalse: { cn: "兴奋到极点，又讨厌", devotion: 2, trust: -8, fear: 6 },
	angelTrue: { cn: "讨厌", devotion: -6, trust: -10, fear: 12 }
};

App.Religion.modAttitude = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return App.Religion.MOD_ATTITUDE[t] || null;
};

/** 改造落在她身上的反应 */
App.Religion.applyModAttitude = function (slave) {
	const a = App.Religion.modAttitude(slave);
	if (!a || !slave) { return { ok: false }; }
	slave.devotion = Math.min(100, (slave.devotion || 0) + a.devotion);
	slave.trust = Math.max(-100, (slave.trust || 0) + a.trust);
	slave.fear = Math.min(100, Math.max(0, (slave.fear || 0) + a.fear));
	if (typeof ReligionText !== "undefined") {
		const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
		const race = (t === "demonMade") ? "demonBorn" : t;
		const txt = ReligionText("mod.attitude." + race + ".L1.1", { name: slave.slaveName || "她" }, "");
		return { ok: true, cn: a.cn, deltas: a, msg: txt || "" };
	}
	return { ok: true, cn: a.cn, deltas: a };
};
