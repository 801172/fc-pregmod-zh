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
	familyTech: { heaven: 520000, fallen: 520000, hell: 520000 },
	familyMult: 1.5,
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
	if (!r.blackMarket.familyTech || typeof r.blackMarket.familyTech !== "object") {
		r.blackMarket.familyTech = { heaven: false, fallen: false, hell: false };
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

/** 三族科技价格（同一套打折逻辑） */
App.Religion.familyTechPrice = function (realm) {
	const st = App.Religion.blackState();
	const base = (App.Religion.BLACK.familyTech && App.Religion.BLACK.familyTech[realm]) || 520000;
	return Math.round(base * (st.questDone ? App.Religion.BLACK.discount : 1));
};

App.Religion.FAMILY_CN = { heaven: "真天使", fallen: "堕落", hell: "恶魔" };

/** 三族科技各自的独立文案（不共用一套）：名字 / 黑市条目描述 / 买下时文本 */
App.Religion.FAMILY_TECH_TEXT = {
	heaven: {
		name: "圣咏共鸣",
		desc: "真天使的黑市科技：以纯净唱诗唤醒圣器。名下天国系建筑（白石教堂、圣卫兵营、白银工坊…）周收益 ×1.5。钟声里，羽翼擦过肌肤，暖得让人心头发软。",
		buy: "你换来一卷抄着圣咏的羊皮纸。钟声在夜里响起，白石上浮起柔光；羽毛扫过你的手背，像谁把体温轻轻贴上来。天国系的建筑从此周收益 ×1.5。"
	},
	fallen: {
		name: "金箔织体",
		desc: "堕天使的黑市科技：金箔、紫绸、镜面与缝合线，把血肉当布料重新裁剪。名下堕落系建筑（金箔妓院、谢幕剧场、堕落教堂…）周收益 ×1.5。",
		buy: "他们把你领进镜子围成的工坊，金箔贴上皮肤，紫绸勒进腰窝，缝合线顺着肋缘走。疼里带着酥麻。堕落系的建筑从此周收益 ×1.5。"
	},
	hell: {
		name: "血肉熔炉",
		desc: "恶魔的黑市科技：炉火里烧的是断肢与断角，处决后剩下的都送进去重铸。名下地狱系建筑（地狱决斗坑、硫磺农厂、地狱教堂…）周收益 ×1.5。",
		buy: "铁链把你拖到炉边，硫火舔上脚踝。残肢、断角、半截骨头被丢进炉膛，火光映着角盔上的血。地狱系的建筑从此周收益 ×1.5。"
	}
};

/** 买某一族的黑市科技：买下后，该族在我们名下建成的建筑都升到 2 级 */
App.Religion.buyFamilyTech = function (realm) {
	const st = App.Religion.blackState();
	if (!App.Religion.BLACK.familyTech || App.Religion.BLACK.familyTech[realm] === undefined) {
		return { ok: false, msg: "没有这门科技。" };
	}
	if (st.familyTech[realm]) { return { ok: false, msg: "这门科技已经买过了。" }; }
	const cost = App.Religion.familyTechPrice(realm);
	if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	st.familyTech[realm] = true;
	const tx = (App.Religion.FAMILY_TECH_TEXT && App.Religion.FAMILY_TECH_TEXT[realm]) || {};
	const cn = tx.name || (App.Religion.FAMILY_CN[realm] || realm) + "科技";
	return { ok: true, msg: "【" + cn + "】" + (tx.buy || "到手。该族建筑升到 2 级。"), cost: cost };
};

/** 某座工程当前是几级（1 级普通，2 级吃了对应族科技） */
App.Religion.workLevel = function (work) {
	if (!work || !work.realm) { return 1; }
	const st = App.Religion.blackState();
	return (st.familyTech && st.familyTech[work.realm]) ? 2 : 1;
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

/** 修复所收的两种：被俘后心智破碎，或被改造 */
App.Religion.mindDamaged = function (slave) {
	if (!slave) { return false; }
	return App.Religion.mindBroken(slave) || !!slave._relModified;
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
	if (!App.Religion.mindDamaged(slave)) { return { ok: false, msg: "她没有到那个地步。" }; }
	if (st.patients.some(p => p.id === slave.ID)) { return { ok: false, msg: "她已经在里面了。" }; }
	const cost = App.Religion.BLACK.fee;
	if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < cost) { return { ok: false, msg: "钱不够（要 " + cost + "）。" }; }
	if (typeof V !== "undefined") { V.cash -= cost; }
	const cause = slave._relBreakCause || "unknown";
	const kind = App.Religion.mindBroken(slave) ? "broken" : "modified";
	st.patients.push({ id: slave.ID, name: slave.slaveName || "无名", cause: cause, kind: kind, startWeek: (typeof V !== "undefined" && V.week) ? V.week : 0, weeks: App.Religion.recoverWeeks(), slave: slave });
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
			slave._relModified = false;
			slave._relLucky = true;
			if (typeof Fetish !== "undefined" && Fetish.NONE !== undefined) { slave.fetish = Fetish.NONE; }
			slave.devotion = Math.min(100, (slave.devotion || 0) + 20);
			slave.trust = Math.min(100, (slave.trust || 0) + 20);
			slave.fear = Math.max(0, (slave.fear || 0) - 10);
			const cause = (p.cause === "hell" || p.cause === "fallen") ? p.cause : "unknown";
			let txt = "";
			if (p.kind === "modified" && typeof ReligionText !== "undefined") {
				txt = ReligionText("recover.event.modified.L1.1", { name: slave.slaveName || p.name }, "");
			}
			if (!txt && typeof ReligionText !== "undefined") {
				txt = ReligionText("recover.event." + cause + ".L1.1", { name: slave.slaveName || p.name }, "");
			}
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
	/* —— 三族科技：可以升级我们建成的建筑 —— */
	D.appendNewElement("h3", frag, "三族科技");
	const ft = st.familyTech || { heaven: false, fallen: false, hell: false };
	for (const realm of ["heaven", "fallen", "hell"]) {
		const cn = App.Religion.FAMILY_CN[realm] || realm;
		const tx = (App.Religion.FAMILY_TECH_TEXT && App.Religion.FAMILY_TECH_TEXT[realm]) || { name: cn + "科技", desc: "" };
		const row = document.createElement("div");
		D.appendNewElement("div", row, "【" + tx.name + "】" + (ft[realm] ? '已买　—— 该族建筑已升到 2 级' : '未买　价格 ' + App.Religion.familyTechPrice(realm)));
		if (tx.desc) { D.appendNewElement("div", row, tx.desc, "note"); }
		if (!ft[realm]) {
			const btn = document.createElement("p");
			btn.append(App.UI.DOM.link("买" + tx.name + "（" + App.Religion.familyTechPrice(realm) + "）", () => {
				const res = App.Religion.buyFamilyTech(realm);
				App.UI.reload();
				return res.msg;
			}));
			row.append(btn);
		}
		frag.append(row);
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
			if (!App.Religion.mindDamaged(slave)) { continue; }
			if (st.patients.some(p => p.id === slave.ID)) { continue; }
			const tag = App.Religion.mindBroken(slave) ? '（心智破碎）' : '（被改造）';
			const p4 = document.createElement("p");
			p4.append(App.UI.DOM.link("送 " + (slave.slaveName || "她") + tag + "进去（" + App.Religion.BLACK.fee + "）", () => {
				const res = App.Religion.admitRecovery(slave);
				App.UI.reload();
				return res.msg;
			}));
			frag.append(p4);
		}
	}
	return frag;
};
