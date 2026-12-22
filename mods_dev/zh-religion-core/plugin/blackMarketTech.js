/* blackMarket.js —— 黑市科技：心智修复所 + 天国的魔法
 *
 * 你的规则：
 *   黑市科技非常贵；买下之后在主城升级里出现一个新设施「心智修复所」
 *   设施里能把心智破碎的人恢复心智
 *   挂到第 40 周会出一次文本任务，做完之后打折
 *   黑市里还有天国的一个特殊魔法，可以升级这个设施，加速心智恢复
 *   恢复当周的汇报会有特殊事件：写清她因什么原因心智破碎、这次发生了什么改变
 */
App.Religion = App.Religion || {};

App.Religion.BLACK = {
	tech: 780000,
	magic: 360000,
	questWeeks: 40,
	discount: 0.5,
	recoverWeeks: 8,
	magicWeeks: 3,
	fee: 12000
};

App.Religion.blackState = function () {
	const r = App.Religion.ensureV();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	if (!r.blackMarket || typeof r.blackMarket !== "object") {
		r.blackMarket = { tech: false, magic: false, questDone: false, since: week, patients: [] };
	}
	if (!Array.isArray(r.blackMarket.patients)) { r.blackMarket.patients = []; }
	if (typeof r.blackMarket.since !== "number") { r.blackMarket.since = week; }
	return r.blackMarket;
};

App.Religion.blackPrice = function (kind) {
	const st = App.Religion.blackState();
	const base = (kind === "magic") ? App.Religion.BLACK.magic : App.Religion.BLACK.tech;
	return Math.round(base * (st.questDone ? App.Religion.BLACK.discount : 1));
};

/** 40 周任务：挂满 40 周才有 */
App.Religion.blackQuestReady = function () {
	const st = App.Religion.blackState();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	return !st.questDone && (week - st.since) >= App.Religion.BLACK.questWeeks;
};

/** 做任务：做完打折（半价） */
App.Religion.doBlackQuest = function () {
	if (!App.Religion.blackQuestReady()) { return { ok: false, msg: "还没有活找上你。" }; }
	const st = App.Religion.blackState();
	st.questDone = true;
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("black.quest.L1.1", { name: "你" }, "");
		return { ok: true, msg: txt || "活干完了，价砍了一半。", discount: App.Religion.BLACK.discount };
	}
	return { ok: true, msg: "活干完了，价砍了一半。", discount: App.Religion.BLACK.discount };
};

/** 买黑市科技：主城升级里多出「心智修复所」 */
App.Religion.buyBlackTech = function () {
	const st = App.Religion.blackState();
	if (st.tech) { return { ok: false, msg: "你已经买了。" }; }
	const cost = App.Religion.blackPrice("tech");
	if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	st.tech = true;
	App.Religion.mindClinicProsperity(2);
	const r = App.Religion.ensureV();
	if (!r.facilities || typeof r.facilities !== "object") { r.facilities = {}; }
	r.facilities.mindClinic = 1;
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("black.buy.L1.1", { name: "你" }, "");
		return { ok: true, msg: txt || "心智修复所建起来了。", cost: cost };
	}
	return { ok: true, msg: "心智修复所建起来了。", cost: cost };
};

/** 黑市天国魔法：升级设施，加速心智恢复 */
App.Religion.buyHeavenMagic = function () {
	const st = App.Religion.blackState();
	if (!st.tech) { return { ok: false, msg: "先有设施，才谈得上升级。" }; }
	if (st.magic) { return { ok: false, msg: "魔法已经刻在墙上了。" }; }
	const cost = App.Religion.blackPrice("magic");
	if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	st.magic = true;
	App.Religion.mindClinicProsperity(1);
	const r = App.Religion.ensureV();
	if (r.facilities) { r.facilities.mindClinic = 2; }
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("black.magic.L1.1", { name: "你" }, "");
		return { ok: true, msg: txt || "墙上的字开始发亮。", cost: cost };
	}
	return { ok: true, msg: "墙上的字开始发亮。", cost: cost };
};

/** 心智修复所是主城升级：建成/升级都会加繁荣 */
App.Religion.mindClinicProsperity = function (n) {
	if (typeof V !== "undefined" && V.arcologies && V.arcologies[0]) {
		V.arcologies[0].prosperity = (V.arcologies[0].prosperity || 0) + (n || 0);
	}
};

/** 40 周任务到期：周报里只提示一次 */
App.Religion.blackQuestNotice = function () {
	const st = App.Religion.blackState();
	if (!App.Religion.blackQuestReady() || st.noticed) { return ""; }
	st.noticed = true;
	if (typeof ReligionText !== "undefined") {
		return ReligionText("black.notice.L1.1", { name: "你" }, "") || "";
	}
	return "";
};

/** 她是不是心智破碎 */
App.Religion.mindBroken = function (slave) {
	if (!slave) { return false; }
	if (slave._relBroken || slave._relMindBroken) { return true; }
	if (typeof Fetish !== "undefined" && Fetish.MINDBROKEN && slave.fetish === Fetish.MINDBROKEN) { return true; }
	return false;
};

/** 一次治疗要几周 */
App.Religion.recoverWeeks = function () {
	const st = App.Religion.blackState();
	return st.magic ? App.Religion.BLACK.magicWeeks : App.Religion.BLACK.recoverWeeks;
};

/** 送进修复所 */
App.Religion.admitRecovery = function (slave) {
	const st = App.Religion.blackState();
	if (!st.tech) { return { ok: false, msg: "还没有这个设施。" }; }
	if (!App.Religion.mindBroken(slave)) { return { ok: false, msg: "她没有到那个地步。" }; }
	if (st.patients.some(p => p.id === slave.ID)) { return { ok: false, msg: "她已经在里面了。" }; }
	const cost = App.Religion.BLACK.fee;
	if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	const cause = slave._relBreakCause || "unknown";
	st.patients.push({ id: slave.ID, name: slave.slaveName || "无名", cause: cause, startWeek: (typeof V !== "undefined" && V.week) ? V.week : 0, weeks: App.Religion.recoverWeeks(), slave: slave });
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("recover.admit.L1.1", { name: slave.slaveName || "她" }, "");
		return { ok: true, msg: txt || "她进去了。", weeks: App.Religion.recoverWeeks(), cause: cause };
	}
	return { ok: true, msg: "她进去了。", weeks: App.Religion.recoverWeeks(), cause: cause };
};

/** 每周结算：治好了的写进周报 */
App.Religion.recoverTick = function () {
	const st = App.Religion.blackState();
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	const lines = [];
	const done = [];
	for (const p of st.patients) {
		if (week - p.startWeek < p.weeks) { continue; }
		const slave = p.slave || ((typeof V !== "undefined" && V.slaves) ? V.slaves.get(p.id) : null);
		if (slave) {
			slave._relBroken = false;
			slave._relMindBroken = false;
			if (typeof Fetish !== "undefined" && Fetish.NONE !== undefined) { slave.fetish = Fetish.NONE; }
			slave.devotion = Math.min(100, (slave.devotion || 0) + 20);
			slave.trust = Math.min(100, (slave.trust || 0) + 20);
			slave.fear = Math.max(0, (slave.fear || 0) - 10);
			const cause = (p.cause === "hell" || p.cause === "fallen") ? p.cause : "unknown";
			const txt = (typeof ReligionText !== "undefined")
				? ReligionText("recover.event." + cause + ".L1.1", { name: slave.slaveName || p.name }, "")
				: "";
			lines.push(txt || "她恢复了。");
			slave._relRecoveredWeek = week;
			slave._relRecoveredText = txt;
		}
		done.push(p);
	}
	st.patients = st.patients.filter(p => done.indexOf(p) < 0);
	if (done.length) {
		const r = App.Religion.ensureV();
		if (!Array.isArray(r.recoverReports)) { r.recoverReports = []; }
		for (const ln of lines) { r.recoverReports.push({ week: week, text: ln }); }
	}
	return lines;
};

/** 页面 */
App.Religion.blackMarketPage = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	const st = App.Religion.blackState();
	D.appendNewElement("h2", frag, "黑市");
	D.appendNewElement("div", frag, "贵得离谱的东西都在这儿。主城升级里会多出一座设施。", "note");
	D.appendNewElement("div", frag, "心智修复所：" + ["未建", "已建成"][st.tech ? 1 : 0] + "　等级 " + [0, 1, 2][st.magic ? 2 : (st.tech ? 1 : 0)]);
	D.appendNewElement("div", frag, "治疗周期：" + App.Religion.recoverWeeks() + " 周　现在在里面的人 " + st.patients.length);

	if (!st.tech) {
		const p1 = document.createElement("p");
		p1.append(App.UI.DOM.link("买黑市科技（" + App.Religion.blackPrice("tech") + "）", () => {
			const res = App.Religion.buyBlackTech();
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p1);
	}
	if (st.tech && !st.magic) {
		const p2 = document.createElement("p");
		p2.append(App.UI.DOM.link("买天国的魔法（" + App.Religion.blackPrice("magic") + "）", () => {
			const res = App.Religion.buyHeavenMagic();
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p2);
	}
	if (App.Religion.blackQuestReady()) {
		const p3 = document.createElement("p");
		p3.append(App.UI.DOM.link("去做那活（做完打折）", () => {
			const res = App.Religion.doBlackQuest();
			App.UI.reload();
			return res.msg;
		}));
		frag.append(p3);
	} else if (!st.questDone) {
		const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
		D.appendNewElement("div", frag, "老熟人还有 " + Math.max(0, App.Religion.BLACK.questWeeks - (week - st.since)) + " 周才来找你。", "note");
	}
	if (st.tech) {
		D.appendNewElement("h3", frag, "送人进修复所");
		const slaves = (typeof V !== "undefined" && V.slaves && V.slaves.values) ? Array.from(V.slaves.values()) : [];
		for (const slave of slaves) {
			if (!App.Religion.mindBroken(slave)) { continue; }
			if (st.patients.some(p => p.id === slave.ID)) { continue; }
			const p4 = document.createElement("p");
			p4.append(App.UI.DOM.link("送 " + (slave.slaveName || "她") + " 进去（" + App.Religion.BLACK.fee + "）", () => {
				const res = App.Religion.admitRecovery(slave);
				App.UI.reload();
				return res.msg;
			}));
			frag.append(p4);
		}
	}
	return frag;
};
