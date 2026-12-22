/* fsAcceptance.js —— 地狱主义与飞升主义的公民接受度
 *
 * 原版事实（source/js/003-data/futureSocietyData.js）：
 *   互斥组里有 [FSDegradationist, FSPaternalist]、[FSPhysicalIdealist, FSHedonisticDecadence]，
 *   但 FSInfernal 与 FSAscension **不在任何互斥组里** —— 它们可以和任何主义共存。
 *   所以"谁推动它们"只能由我们自己的接受度模型来做，靠原版互斥是做不到的。
 *
 * 本文件的设计（依你的说法，前提是基础宗教主义 + 条件主义）：
 *   家长主义（FSPaternalist）      → 推 真飞升主义
 *   享乐主义（FSHedonisticDecadence）→ 推 堕落飞升主义
 *   地狱主义（FSInfernal）是家长主义的对立主义 → 被退化主义推、被家长主义压
 *
 * 飞升的两条分支由主义决定：
 *   家长主义在场 → 真飞升（真天使）
 *   享乐主义在场 → 堕落飞升（堕天使）
 *   都不在场   → 未定（两边都能拉）
 */
App.Religion = App.Religion || {};

/** 主义中文名 */
App.Religion.FS_CN = {
	FSInfernal: "地狱主义",
	FSAscension: "飞升主义",
	FSPaternalist: "家长主义",
	FSDegradationist: "退化主义",
	FSHedonisticDecadence: "享乐主义",
	FSPhysicalIdealist: "肉体理想主义",
	FSChattelReligionist: "宗教主义",
	FSSlaveProfessionalism: "奴隶职业化",
	FSSubjugationist: "征服主义",
	FSSupremacist: "至上主义"
};

/** 前提：基础宗教主义 + 条件主义
 *
 *  飞升主义：FSChattelReligionist（基础宗教） + 家长主义（真飞升）或享乐主义（堕落飞升）
 *  地狱主义：FSChattelReligionist（基础宗教） + 退化主义
 *  基础不在，条件再齐也立不起来。 */
App.Religion.FS_PREREQ = {
	FSAscension: {
		base: "FSChattelReligionist",
		conditions: ["FSPaternalist", "FSHedonisticDecadence"]
	},
	FSInfernal: {
		base: "FSChattelReligionist",
		conditions: ["FSDegradationist"]
	}
};

/** 前提状态：{base:bool, condition:命中的条件主义或null, ok:bool} */
App.Religion.fsPrereq = function (fsId) {
	const P = App.Religion.FS_PREREQ[fsId];
	if (!P) { return { base: true, condition: null, ok: true }; }
	const base = App.Religion.fsActive(P.base);
	let cond = null;
	for (const c of P.conditions) {
		if (App.Religion.fsActive(c)) { cond = c; break; }
	}
	return { base: base, condition: cond, ok: base && cond !== null };
};

/** 我们关心的两个主义 */
App.Religion.OUR_FS = ["FSInfernal", "FSAscension"];

App.Religion.fsValue = function (fsId) {
	const arc = (typeof V !== "undefined" && V.arcologies && V.arcologies[0]) ? V.arcologies[0] : null;
	if (!arc || typeof arc[fsId] !== "number") { return null; }
	return arc[fsId];
};

App.Religion.fsActive = function (fsId) {
	const v = App.Religion.fsValue(fsId);
	return v !== null && v > 0;
};

/** 飞升现在走哪一支：true / fallen / undecided */
App.Religion.ascensionBranch = function () {
	if (!App.Religion.fsActive("FSChattelReligionist")) { return "none"; }
	if (App.Religion.fsActive("FSPaternalist")) { return "true"; }
	if (App.Religion.fsActive("FSHedonisticDecadence")) { return "fallen"; }
	return "undecided";
};

App.Religion.ascensionBranchCn = function () {
	const B = {
		none: "立不起来（缺基础宗教主义）",
		true: "真飞升（宗教主义 + 家长主义）",
		fallen: "堕落飞升（宗教主义 + 享乐主义）",
		undecided: "未定（有宗教主义，但条件主义还没到）"
	};
	return B[App.Religion.ascensionBranch()];
};

/** 接受度明细：返回 [{label, value}]，value 正=推动，负=压制 */
App.Religion.acceptanceTerms = function (fsId) {
	const t = [];
	const has = (id) => (App.Religion.fsActive(id) ? 1 : 0);
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	const piety = (r && r.piety) || 0;
	const blood = (r && r.blood) || 0;
	const saints = (r && r.saints) ? r.saints.length : 0;
	const sacrifices = (r && r.sacrificeStreak !== undefined) ? r.sacrificeStreak : 0;

	const pre = App.Religion.fsPrereq(fsId);
	if (!pre.base) {
		t.push({ label: "缺基础宗教主义：这套东西没有根，谁也推不动", value: -6 });
	} else {
		t.push({ label: "基础宗教主义（前提已满足）", value: 1 });
		if (fsId === "FSAscension" && pre.condition === null) {
			t.push({ label: "缺条件主义：家长主义或享乐主义，一个都没有", value: -3 });
		}
		if (fsId === "FSInfernal" && pre.condition === null) {
			t.push({ label: "缺条件主义：退化主义（家长主义的对立面）", value: -3 });
		}
	}

	if (fsId === "FSAscension") {
		if (has("FSPaternalist")) { t.push({ label: "家长主义（真飞升的推手）", value: 3 }); }
		if (has("FSHedonisticDecadence")) { t.push({ label: "享乐主义（堕落飞升的推手）", value: 3 }); }
		if (has("FSPhysicalIdealist")) { t.push({ label: "肉体理想主义（身体越干净越好）", value: 1 }); }
		if (has("FSChattelReligionist")) { t.push({ label: "宗教主义", value: 2 }); }
		if (has("FSDegradationist")) { t.push({ label: "退化主义（不承认升华这类东西）", value: -2 }); }
		if (piety >= 60) { t.push({ label: "城市敬虔 " + piety + "（≥60）", value: 1 }); }
		if (piety < 20) { t.push({ label: "城市敬虔 " + piety + "（<20）", value: -1 }); }
		if (saints > 0) { t.push({ label: "已封圣 " + saints + " 位", value: 1 }); }
		if (blood >= 40) { t.push({ label: "血腥度 " + blood + "（太高，飞升不像飞升）", value: -2 }); }
	} else {
		if (has("FSDegradationist")) { t.push({ label: "退化主义（家长主义的对立面）", value: 3 }); }
		if (has("FSHedonisticDecadence")) { t.push({ label: "享乐主义", value: 1 }); }
		if (has("FSSubjugationist")) { t.push({ label: "征服主义", value: 1 }); }
		if (has("FSPaternalist")) { t.push({ label: "家长主义（地狱主义的天敌）", value: -3 }); }
		if (has("FSAscension")) { t.push({ label: "飞升主义（城市已经在往上看）", value: -1 }); }
		if (blood >= 40) { t.push({ label: "血腥度 " + blood + "（≥40）", value: 2 }); }
		if (sacrifices >= 4) { t.push({ label: "连续 " + sacrifices + " 周无献祭（祭台太冷）", value: -1 }); }
		if (piety >= 70) { t.push({ label: "城市敬虔 " + piety + "（太虔诚，地狱进不来）", value: -1 }); }
	}
	return t;
};

App.Religion.acceptanceScore = function (fsId) {
	return App.Religion.acceptanceTerms(fsId).reduce((a, x) => a + x.value, 0);
};

/** 每周推一次：只动已经被采纳的主义（没采纳的只给提示，不替玩家做决定） */
App.Religion.applyFSAcceptance = function () {
	const out = { lines: [], honest: true };
	const arc = (typeof V !== "undefined" && V.arcologies && V.arcologies[0]) ? V.arcologies[0] : null;
	if (!arc) { return out; }
	for (const fsId of App.Religion.OUR_FS) {
		const score = App.Religion.acceptanceScore(fsId);
		const cn = App.Religion.FS_CN[fsId];
		const cur = App.Religion.fsValue(fsId);
		if (cur === null) {
			if (score >= 4) {
				out.lines.push(cn + "：公民接受度 " + score + "，已经有人在公开场合提这件事了。");
			}
			continue;
		}
		const delta = Math.max(-2, Math.min(2, (score > 0 ? 1 : (score < 0 ? -1 : 0)) * Math.min(2, Math.abs(score))));
		if (delta === 0) {
			out.lines.push(cn + "：接受度 " + score + "，这一周没动。");
			continue;
		}
		const next = Math.max(0, Math.min(200, cur + delta));
		arc[fsId] = next;
		const D = ["往下掉", "往上走"];
		out.lines.push(cn + "：接受度 " + score + "，" + D[delta > 0 ? 1 : 0] + "（" + cur + " → " + next + "）");
		if (next === 0 && cur > 0) {
			out.lines.push(cn + "：" + "公民已经不接受这件事了，主义在你城里消失。");
		}
	}
	return out;
};

/** 面板（信仰总览里插一段） */
App.Religion.fsAcceptancePanel = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	D.appendNewElement("h2", frag, "主义与公民接受度");
	D.appendNewElement("div", frag,
		"飞升现在是：" + App.Religion.ascensionBranchCn(), "note");

	for (const fsId of App.Religion.OUR_FS) {
		const cn = App.Religion.FS_CN[fsId];
		const v = App.Religion.fsValue(fsId);
		const score = App.Religion.acceptanceScore(fsId);
		const pre = App.Religion.fsPrereq(fsId);
		const PREREQ_TXT = ["✗ 前提不成立", "✓ 前提成立"];
		const BASE_TXT = ["无", "有"];
		const COND_TXT = ["无", "：" + (pre.condition ? (App.Religion.FS_CN[pre.condition] || pre.condition) : "")];
		const CLS = ["red", "note"];
		D.appendNewElement("div", frag, PREREQ_TXT[pre.ok ? 1 : 0]
			+ "（基础宗教主义" + BASE_TXT[pre.base ? 1 : 0]
			+ "，条件主义" + COND_TXT[pre.condition ? 1 : 0] + "）",
			CLS[pre.ok ? 1 : 0]);
		const STA = ["还没被采纳", "已采纳"];
		D.appendNewElement("h3", frag, cn + "（" + STA[v === null ? 0 : 1] + (v === null ? "" : "，强度 " + v) + "，接受度 " + score + "）");
		for (const term of App.Religion.acceptanceTerms(fsId)) {
			const SIGN = ["压制 ", "推动 +"];
			D.appendNewElement("div", frag, SIGN[term.value > 0 ? 1 : 0] + Math.abs(term.value) + "　" + term.label, "note");
		}
		if (score === 0) {
			D.appendNewElement("div", frag, "两边扯平，这一周不会动。", "note");
		}
	}

	D.appendNewElement("div", frag,
		"规则：家长主义推真飞升、享乐主义推堕落飞升；地狱主义是家长主义的对立主义，被退化主义推。", "note");
	return frag;
};
