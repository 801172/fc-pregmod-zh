/* dairyRaces.js —— 三族的奶：产多少、卖多贵、尝起来是什么
 *
 * 接进两处原版代码（都在非宏重写队列里）：
 *   source/src/js/storyJS.js        milkAmount() 末尾 → 产量倍率
 *   source/src/endWeek/saGetMilked.js  奶价计算 → 单价倍率
 *
 * 表（人类是基线）：
 *   真天使  圣乳：产得最少（0.5），单价最高（2.6 倍）
 *   堕天使  金箔乳：产量略低（0.9），单价 1.7 倍 —— 总量最赚
 *   恶魔    硫乳：产量最高（1.6），单价 0.8 倍（带硫味，认的人少）
 *   转化恶魔 转化乳：产量 1.35，单价 0.95 倍
 */
App.Religion = App.Religion || {};

App.Religion.MILK = {
	human: { vol: 1.0, price: 1.0, name: "人乳", cn: "人乳：普通", color: "淡白", sweet: 1.0, stim: 0 },
	angelTrue: { vol: 0.5, price: 2.6, name: "圣乳", cn: "圣乳：产得少，卖得贵，尝起来干净", color: "近透明", sweet: 1.2, stim: 1 },
	angelFalse: { vol: 0.9, price: 1.7, name: "金箔乳", cn: "金箔乳：甜到发腻，一口就够", color: "带金丝", sweet: 2.4, stim: 3 },
	demonBorn: { vol: 1.6, price: 0.8, name: "硫乳", cn: "硫乳：产得多，腥，认的人少", color: "发灰", sweet: 0.4, stim: 2 },
	demonMade: { vol: 1.35, price: 0.95, name: "转化乳", cn: "转化乳：介于两者之间", color: "偏黄", sweet: 0.6, stim: 1 }
};

App.Religion.milkProfile = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return App.Religion.MILK[t] || App.Religion.MILK.human;
};

/** 产量倍率（milkAmount 用） */
App.Religion.milkMult = function (slave) {
	const base = App.Religion.milkProfile(slave).vol;
	return (slave && slave._relMilkOver) ? base * 0.88 : base;
};

/** 单价倍率（卖奶用） */
App.Religion.milkPriceMult = function (slave) {
	return App.Religion.milkProfile(slave).price;
};

/** 卖价调整（原版算完之后乘一次；返回整数） */
App.Religion.milkPriceAdjust = function (slave, base) {
	if (typeof base !== "number" || !isFinite(base)) { return base; }
	const m = App.Religion.milkPriceMult(slave);
	const over = (slave && slave._relMilkOver) ? 1.15 : 1;
	return Math.trunc(base * m * over);
};

/** 奶的名字（UI 用） */
App.Religion.milkName = function (slave) {
	return App.Religion.milkProfile(slave).name;
};

/** 一行说明（信仰标签/牛奶报告用） */
App.Religion.milkLine = function (slave) {
	const p = App.Religion.milkProfile(slave);
	const vol = Math.round(p.vol * 100);
	const price = Math.round(p.price * 100);
	return p.cn + "（产量 " + vol + "%，单价 " + price + "%）";
};

/** 挤奶时的文本（本地写的 milk.assign.* 槽） */
App.Religion.milkAssignLine = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const id = "milk.assign." + t + ".L1.1";
	if (typeof ReligionText === "undefined") { return ""; }
	return ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "");
};

/** 买家喝到时的文本（milk.taste.*） */
App.Religion.milkTasteLine = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const id = "milk.taste." + t + ".L1.1";
	if (typeof ReligionText === "undefined") { return ""; }
	return ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "");
};

/** 甜到什么程度（1 = 人类基准） */
App.Religion.milkSweet = function (slave) {
	return App.Religion.milkProfile(slave).sweet;
};

/** 挤她的奶本身就是一次刺激：0 = 无，1 = 轻微，2 = 强，3 = 过载 */
App.Religion.milkStim = function (slave) {
	return App.Religion.milkProfile(slave).stim;
};

/** 挤奶时结算感官刺激（saGetMilked 里调用，每周一次） */
App.Religion.milkStimTick = function (slave) {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (!r || !slave) { return { ok: false }; }
	const level = App.Religion.milkStim(slave);
	if (!level) { return { ok: true, level: 0 }; }
	const KINK = [0, 1, 3, 5];
	const FEAR = [0, 0, 1, 2];
	r.kink = Math.min(100, (r.kink || 0) + KINK[level]);
	r.fear = Math.min(100, (r.fear || 0) + FEAR[level]);
	slave.devotion = (slave.devotion || 0) + (level >= 3 ? 2 : 1);
	/* 过载：产量打折，单价反而更高（越腻越贵） */
	const over = (level >= 3) && ((slave.devotion || 0) + (r.kink || 0) >= 120);
	if (over) {
		slave._relMilkOver = true;
		return { ok: true, level: level, over: true, volMult: 0.88, priceMult: 1.15 };
	}
	slave._relMilkOver = false;
	return { ok: true, level: level, over: false, volMult: 1, priceMult: 1 };
};

/** 甜度的品感句（给文本用） */
App.Religion.milkSweetLine = function (slave) {
	if (typeof ReligionText === "undefined") { return null; }
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t === "human") { return null; }
	const txt = ReligionText("milk.sweet." + ((t === "demonMade") ? "demonBorn" : t) + ".L1.1", { name: slave.slaveName || "她" }, "");
	return txt || null;
};
