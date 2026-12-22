/* hellBindings.js —— 附魔囚具（地狱走私品）
 *
 * 一件东西，四种命运：
 *   1. 强戴（人类除外）→ 当场强烈反抗（文本）；每周结算看忠诚/信任
 *   2. 忠诚与信任都为正 → 不扣，甚至开始"习惯"
 *   3. 都高（≥70）→ 她自己主动戴上（三族都可以，人类不行）
 *   4. 婚礼 → 誓词里多一条：囚具作为"契约的证物"
 *
 * 数值规则（每周结算一次，由 tickAll 调 restraintTick）：
 *   强制佩戴 + 每周被要求做的事（服从被推高）
 *   · devotion > 0 且 trust > 0 → 不扣（"她习惯了"）
 *   · devotion > 0 且 trust ≤ 0 → 忠诚 −1
 *   · devotion ≤ 0 且 trust > 0 → 信任 −1
 *   · 两者都 ≤ 0 → 各 −2，每周还有一段反感文本
 *   · 两者都 ≥ 70（自愿态）→ 忠诚 +1、信任 +1
 */
App.Religion = App.Religion || {};

App.Religion.RESTRAINT = {
	id: "enchantRestraints",
	name: "附魔颈环",
	cost: { cash: 180000, blood: 8 },
	/* 每周强制动作数：忠诚越高，她"被要求做"的事越少（因为你不用逼） */
	taskPerWeek: function (slave) {
		if (slave && slave.restraintVoluntary) { return 1; }   /* 自己戴的：一周一件 */
		const dev = (slave && typeof slave.devotion === "number") ? slave.devotion : 0;
		if (dev >= 90) { return 1; }
		if (dev >= 60) { return 2; }
		if (dev >= 30) { return 3; }
		return 5;
	},
	/* 服从强制抬升 */
	obedienceLift: 6,
	voluntaryDevotion: 70,
	voluntaryTrust: 70
};

/** 人类不能戴（地狱的锁不认人） */
App.Religion.canWearRestraint = function (slave) {
	if (!slave) { return false; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return t !== "human";
};

/** 附魔颈环的项圈键（外观页的「附魔颈环」） */
App.Religion.ENCHANT_COLLAR = "附魔颈环";

App.Religion.hasRestraint = function (slave) {
	return !!(slave && (slave.restraint === true || slave.restraintVoluntary === true || slave.collar === App.Religion.ENCHANT_COLLAR));
};

/** 强制戴上：当场反抗 */
App.Religion.forceRestraint = function (slave) {
	if (!slave) { return { ok: false, msg: "没有人。" }; }
	if (!App.Religion.canWearRestraint(slave)) {
		return { ok: false, msg: "人类的脖子承不住它——扣环一合就自己弹开。" };
	}
	if (App.Religion.hasRestraint(slave)) { return { ok: false, msg: "已经戴着了。" }; }
	slave.restraint = true;
	slave.restraintVoluntary = false;
	slave.restraintWeek = (typeof V !== "undefined" && V.week) ? V.week : 0;
	slave.restraintTasks = App.Religion.RESTRAINT.taskPerWeek(slave);

	/* 当场反抗：恐惧与服从的拉扯 */
	if (typeof slave.fear === "number") { slave.fear = Math.min(100, slave.fear + 4); }
	if (typeof slave.obedience === "number") { slave.obedience = Math.min(100, slave.obedience + App.Religion.RESTRAINT.obedienceLift); }
	if (typeof slave.devotion === "number") { slave.devotion = Math.max(-100, slave.devotion - 3); }
	if (typeof slave.trust === "number") { slave.trust = Math.max(-100, slave.trust - 5); }

	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const id = "bind.wear." + t + ".L1.1";
	const body = (typeof ReligionText !== "undefined")
		? ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "")
		: "";
	return { ok: true, msg: `【${App.Religion.RESTRAINT.name}】扣上去了。` + (body ? " " + body : ""), textId: id };
};

/** 自己戴上（忠诚与信任都高时才允许） */
App.Religion.voluntaryRestraint = function (slave) {
	if (!slave) { return { ok: false, msg: "没有人。" }; }
	if (!App.Religion.canWearRestraint(slave)) { return { ok: false, msg: "人类不行。" }; }
	const dev = (slave.devotion || 0), tr = (slave.trust || 0);
	if (dev < App.Religion.RESTRAINT.voluntaryDevotion || tr < App.Religion.RESTRAINT.voluntaryTrust) {
		return { ok: false, msg: `她还不会自己戴上（忠诚 ${dev}/70，信任 ${tr}/70）。` };
	}
	slave.restraint = false;
	slave.restraintVoluntary = true;
	slave.restraintWeek = (typeof V !== "undefined" && V.week) ? V.week : 0;
	slave.restraintTasks = 1;
	if (typeof slave.obedience === "number") { slave.obedience = Math.min(100, slave.obedience + 2); }
	const id = "bind.wearVoluntary." + ((typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human") + ".L1.1";
	const body = (typeof ReligionText !== "undefined")
		? ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "")
		: "";
	return { ok: true, msg: `她自己把【${App.Religion.RESTRAINT.name}】扣上了。` + (body ? " " + body : ""), textId: id };
};

/** 取下 */
App.Religion.removeRestraint = function (slave) {
	if (!App.Religion.hasRestraint(slave)) { return { ok: false, msg: "她没戴。" }; }
	slave.restraint = false;
	slave.restraintVoluntary = false;
	if (slave.collar === App.Religion.ENCHANT_COLLAR) { slave.collar = "none"; }
	if (typeof slave.devotion === "number") { slave.devotion = Math.min(100, slave.devotion + 1); }
	return { ok: true, msg: "取下来了。她伸手摸了一下喉咙，像确认还能咽东西。" };
};

/** 每周结算：返回 {devotion, trust, tasks, textId, level} */
App.Religion.restraintTick = function (slave) {
	if (!App.Religion.hasRestraint(slave)) { return null; }
	const out = { devotion: 0, trust: 0, tasks: 0, textId: "", level: 1, voluntary: slave.restraintVoluntary === true };
	const dev = (typeof slave.devotion === "number") ? slave.devotion : 0;
	const tr = (typeof slave.trust === "number") ? slave.trust : 0;
	slave.restraintTasks = App.Religion.RESTRAINT.taskPerWeek(slave);
	out.tasks = slave.restraintTasks;

	if (slave.restraintVoluntary) {
		/* 自愿态：只加不减 */
		out.devotion = 1; out.trust = 1;
		if (typeof slave.devotion === "number") { slave.devotion = Math.min(100, slave.devotion + 1); }
		if (typeof slave.trust === "number") { slave.trust = Math.min(100, slave.trust + 1); }
		out.level = 0;   /* 0 = 没有反感 */
		return out;
	}

	if (dev > 0 && tr > 0) {
		/* 感情好了：不扣 */
		if (dev >= 70 && tr >= 70) {
			out.devotion = 1; out.trust = 1;
			if (typeof slave.devotion === "number") { slave.devotion = Math.min(100, slave.devotion + 1); }
			if (typeof slave.trust === "number") { slave.trust = Math.min(100, slave.trust + 1); }
			out.level = 1;   /* 开始习惯 */
		} else {
			out.level = 0;
		}
	} else if (dev > 0 && tr <= 0) {
		out.trust = -1;
		if (typeof slave.trust === "number") { slave.trust = Math.max(-100, slave.trust - 1); }
		out.level = 1;
	} else if (dev <= 0 && tr > 0) {
		out.devotion = -1;
		if (typeof slave.devotion === "number") { slave.devotion = Math.max(-100, slave.devotion - 1); }
		out.level = 1;
	} else {
		out.devotion = -2; out.trust = -2;
		if (typeof slave.devotion === "number") { slave.devotion = Math.max(-100, slave.devotion - 2); }
		if (typeof slave.trust === "number") { slave.trust = Math.max(-100, slave.trust - 2); }
		out.level = 2;   /* 强烈反感 */
	}

	/* 服从强制 */
	if (typeof slave.obedience === "number") {
		const lift = Math.max(1, Math.floor(App.Religion.RESTRAINT.obedienceLift / 2));
		slave.obedience = Math.min(100, slave.obedience + lift);
	}

	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (out.level > 0) {
		out.textId = "bind.resent." + t + ".L" + out.level + ".1";
	}
	return out;
};

/** 外观描述（本地写的 look.* 槽；没回填就给一句短的） */
App.Religion.restraintLook = function (slave) {
	if (!App.Religion.hasRestraint(slave)) { return ""; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const id = "look.restraint." + t + ".L1.1";
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText(id, { name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "");
		if (txt) { return txt; }
	}
	const LOOK_CN = ["颈环贴着喉侧，走动时有极轻的一声。", "她自己戴着，颈环贴在锁骨上方，扣环是暖的。"];
	return LOOK_CN[slave.restraintVoluntary ? 1 : 0];
};

/** 婚礼联动：誓词里多一条 */
App.Religion.restraintWeddingLine = function (slave) {
	if (!App.Religion.hasRestraint(slave)) { return ""; }
	const VOW_CN = ["誓词里多了一条：颈环作为证物摆在祭台上，链子的一端在他手里。", "誓词里多了一条：颈环由她自己扣上，契约写着她的名字。"];
	return VOW_CN[slave.restraintVoluntary ? 1 : 0];
};

/** 黑市走私者摊位：只卖这一件（附魔囚具） */
App.Religion.blackMarketStall = function () {
	const g = App.Religion.RESTRAINT;
	const frag = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", frag,
		"一个不吆喝的人站在灯外面，手里托着一枚颈环。环内侧有字，字在暗处也亮。");
	const price = [cashFormat(g.cost.cash), "血 " + g.cost.blood].join(" + ");
	App.UI.DOM.appendNewElement("p", frag, `${g.name}　${price}`, "note");
	const btn = document.createElement("p");
	btn.append(App.UI.DOM.link("买下（放进仓库）", () => {
		const r = App.Religion.ensureV();
		if (V.cash < g.cost.cash) { return "钱不够。"; }
		if ((r.blood || 0) < g.cost.blood) { return "血腥度不够：这东西要血当订金。"; }
		cashX(-g.cost.cash, "other");
		r.blood = Math.max(0, (r.blood || 0) - g.cost.blood);
		r.stock = r.stock || {};
		r.stock.restraints = (r.stock.restraints || 0) + 1;
		r.hellBindDeals = (r.hellBindDeals || 0) + 1;
		return `颈环进了你的仓库（现有 ${r.stock.restraints} 枚）。`;
	}));
	frag.append(btn);
	const r2 = App.Religion.ensureV();
	r2.stock = r2.stock || {};
	App.UI.DOM.appendNewElement("p", frag, `仓库：${r2.stock.restraints || 0} 枚`, "note");
	App.UI.DOM.appendNewElement("p", frag,
		"人类扣不上——环一合就自己弹开。天使、堕天使、恶魔可以。", "note");
	return frag;
};


/* ===== 附魔颈环 = 颈饰（外观页项圈）：点击戴上时弹附魔效果文本 ===== */
App.Religion.enchantCollarText = function (slave) {
	if (!slave) { return ""; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const pr = (typeof getPronouns === "function") ? getPronouns(slave) : {};
	let txt = "";
	if (typeof ReligionText === "function") {
		txt = ReligionText("look.restraint." + t + ".L1.1", { name: slave.slaveName, pr: pr }, "");
	}
	if (!txt) { txt = "附魔颈环扣在喉咙上，那一圈贴得很紧；她吞咽时，环内侧的字亮了一下。"; }
	return txt;
};

App.Religion.enchantCollarPopup = function (slave) {
	const txt = App.Religion.enchantCollarText(slave);
	try {
		if (typeof Dialog !== "undefined" && typeof $ === "function") {
			if (typeof Dialog.isOpen === "function" && Dialog.isOpen()) { Dialog.close(); }
			Dialog.create(App.Religion.ENCHANT_COLLAR);
			$(Dialog.body()).empty().append(txt);
			Dialog.open();
		}
	} catch (e) { /* 无 Dialog 环境（测试）就只返回文本 */ }
	return txt;
};

/** 黑市摊位：附魔已改成颈饰（外观页项圈），不限量、不设库存 */
App.Religion.blackMarketStall = function () {
	const frag = new DocumentFragment();
	const g = App.Religion.RESTRAINT;
	App.UI.DOM.appendNewElement("p", frag,
		"一个不吆喝的人站在灯外面，手里托着一枚颈环。环内侧有字，字在暗处也亮。");
	App.UI.DOM.appendNewElement("p", frag,
		`${g.name}　已改成颈饰：到奴隶详情 →「外观」→ 项圈里选「${App.Religion.ENCHANT_COLLAR}」，不限量、不设库存，也不用带血来换。`, "note");
	const btn = document.createElement("p");
	btn.append(App.UI.DOM.link("去奴隶详情页的「外观」页找它", () => {
		return "打开任一奴隶 →「外观」→ 项圈 →「" + App.Religion.ENCHANT_COLLAR + "」，点一下就能戴上，会弹出一段附魔文本。";
	}));
	frag.append(btn);
	return frag;
};
