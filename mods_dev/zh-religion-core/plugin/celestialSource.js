/* celestialSource.js —— 天使/恶魔从哪来（G1）+ 圣徒收益（G5）+ 教派规矩（G4）+ 总览数据（G7）
 *
 * 之前的问题：`celestialType` 全仓只出现在宗教模块自己的文件里，没有任何来源
 * → 每个奴隶都是 human → 种族矩阵、封圣、婚礼三式永远不会触发。
 *
 * 本文件给出三条来源与两处收益：
 *   1) 市场来源：`App.Religion.marketCelestialize(slave)` —— 在奴隶市场里按概率出现"神殿奴隶"
 *   2) 揭示：`App.Religion.revealAngel(slave, truth)` —— 真伪未知 → 真/伪
 *   3) 圣徒每回合收益：`App.Religion.saintBuffs()` —— 崇拜/声望/敬虔扩散
 *   4) 教派规矩：`App.Religion.sectRule(slave)` —— 四教派各自的乘数（喂给 tickAll）
 */
App.Religion = App.Religion || {};

/** 概率：默认 3% 的市场奴隶是"神殿奴隶"（可在存档里用 V.religion.spawnRate 调） */
App.Religion.SPAWN_RATE = 0.03;


/** 把一只普通奴隶变成天使/恶魔（市场来源用） */
App.Religion.celestialize = function (slave, kind, truth) {
	if (!slave) { return false; }
	if (typeof RaceProfile === "undefined") { return false; }
	const r = App.Religion.ensureV();
	if (kind === "angel") {
		slave.celestialType = "angel";
		slave.angelTruth = (truth === 1 || truth === 2) ? truth : 0;  /* 0 = 真伪未明 */
		slave.demonOrigin = undefined;
	} else if (kind === "demon") {
		slave.celestialType = "demon";
		slave.demonOrigin = (truth === 2) ? "made" : "born";
		slave.angelTruth = 0;
		slave.bindClauses = slave.bindClauses || 0;
		slave.bindSealed = 0;
		slave.bindSeal = 0;
	} else {
		slave.celestialType = "human";
		return false;
	}
	/* 种族一上手就带味道：天使高贵、恶魔贵且难管 */
	if (typeof slave.beauty === "number" && kind === "angel") { slave.beauty = Math.min(100, slave.beauty + 10); }
	if (typeof slave.obedience === "number" && kind === "demon") { slave.obedience = Math.max(0, slave.obedience - 20); }
	if (r) { r.celestialSeen = (r.celestialSeen || 0) + 1; }
	return true;
};

/** 市场入口：按概率把刚生成的奴隶变成神殿奴隶 */
App.Religion.marketCelestialize = function (slave) {
	if (!slave || typeof RaceProfile === "undefined") { return false; }
	if (typeof SlavePiety === "undefined") { return false; }
	if (slave.celestialType && slave.celestialType !== "human") { return false; }
	const r = App.Religion.ensureV();
	const rate = (r && typeof r.spawnRate === "number") ? r.spawnRate : App.Religion.SPAWN_RATE;
	if (Math.random() >= rate) { return false; }
	const kind = Math.random() < 0.5 ? "angel" : "demon";
	return App.Religion.celestialize(slave, kind, kind === "demon" ? (Math.random() < 0.3 ? 2 : 1) : 0);
};

/** 揭示真伪：0 → 1 真 / 2 伪 */
App.Religion.revealAngel = function (slave, truth) {
	if (!slave || slave.celestialType !== "angel") { return false; }
	const t = truth === 1 ? 1 : 2;
	slave.angelTruth = t;
	if (typeof getPronouns === "function" && typeof ReligionText === "function") {
		const id = "reveal.angel." + (t === 1 ? "true" : "false") + ".L1.1";
		slave.lastReveal = ReligionText(id, { name: slave.slaveName, pr: getPronouns(slave) }, "");
	}
	return true;
};

/** 市场里那一行提示（普通奴隶返回空） */
App.Religion.celestialLine = function (slave) {
	if (!slave || !slave.celestialType || slave.celestialType === "human") { return ""; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const cn = (typeof RaceProfile.titleOf === "function") ? RaceProfile.titleOf(slave) : ((typeof Canonization !== "undefined" && Canonization.TYPE_CN[t]) || "神殿奴隶");
	if (slave.celestialType === "angel") {
		return `【${cn}】来自神殿。真伪未明——先做揭示，才知道她能接什么。`;
	}
	return `【${cn}】契约刻在身上，条款编号 ${slave.bindClauses || 0}。`;
};

/** 教派规矩（G4）：返回作用于服从/忠诚的修正与一句中文说明 */
App.Religion.SECT_RULES = {
	none: { ob: 0, dv: 0, cn: "无信仰：无加成" },
	chattel: { ob: 2, dv: 0, cn: "畜奴教派：重服从（服从 +2）" },
	"old church": { ob: 0, dv: 2, cn: "旧教会：重仪式（忠诚 +2）" },
	ancestral: { ob: 0, dv: 1, cn: "祖灵教派：重血缘（忠诚 +1、生育倾向）" }
};
App.Religion.sectRule = function (slave) {
	const k = (slave && slave.sect) || "none";
	return App.Religion.SECT_RULES[k] || App.Religion.SECT_RULES.none;
};

/** 圣徒每回合收益（G5）：崇拜涨、声望涨、全城敬虔缓慢扩散 */
App.Religion.saintBuffs = function () {
	const out = { worship: 0, rep: 0, spread: 0 };
	if (typeof Canonization === "undefined") { return out; }
	const r = Canonization.ensureV();
	const saints = Canonization.allSaints();
	if (!saints.length) { return out; }
	/* 每名在册圣徒每周 +1 崇拜，上限 100 */
	const gain = Math.min(100 - (r.worship || 0), saints.length);
	/* 至圣者额外加成 */
	const hasApotheosis = saints.some(s => s.stage === "apotheosis");
	r.worship = Math.min(100, (r.worship || 0) + gain + (hasApotheosis ? 2 : 0));
	out.worship = gain + (hasApotheosis ? 2 : 0);
	/* 声望：每名圣徒 +1，至圣 +3（写进 rep 轴，供事件读取） */
	out.rep = saints.length + (hasApotheosis ? 3 : 0);
	r.saintRep = (r.saintRep || 0) + out.rep;
	r.saintRep = Math.min(100, r.saintRep);
	/* 敬虔扩散：有圣徒时，全城信仰传播门槛降低（saPiety 读 worship） */
	out.spread = 1;
	return out;
};

/** 总览数据（G7）：给页面用，纯数据，不渲染 */
App.Religion.overview = function (slaves) {
	const data = {
		cap: 3, saints: [], path: "", godTier: "", blood: 0, kink: 0, worship: 0,
		spawnRate: App.Religion.SPAWN_RATE, counts: {}, avgPiety: 0, sectCount: {}
	};
	if (typeof Canonization === "undefined") { return data; }
	const r = Canonization.ensureV();
	data.cap = Canonization.cap();
	data.saints = Canonization.allSaints();
	data.path = Canonization.PATH_CN[r.path] || r.path;
	data.godTier = Canonization.godTier().name;
	data.blood = r.blood || 0;
	data.kink = r.kink || 0;
	data.worship = r.worship || 0;
	data.spawnRate = (typeof r.spawnRate === "number") ? r.spawnRate : App.Religion.SPAWN_RATE;
	let sum = 0, n = 0;
	const list = Array.isArray(slaves) ? slaves : [];
	for (const s of list) {
		if (!s) { continue; }
		const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(s) : "human";
		data.counts[t] = (data.counts[t] || 0) + 1;
		if (typeof s.piety === "number") { sum += s.piety; n++; }
		const sect = s.sect || "none";
		data.sectCount[sect] = (data.sectCount[sect] || 0) + 1;
	}
	data.avgPiety = n ? Math.round(sum / n) : 0;
	return data;
};
