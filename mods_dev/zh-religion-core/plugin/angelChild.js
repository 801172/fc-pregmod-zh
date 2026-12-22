/* angelChild.js —— 真天使的特殊机制：只能生一个孩子，孩子也是天使
 *
 * 你的规则：
 *   1. 真天使只能生一个孩子（出生即封，之后不再孕）
 *   2. 孩子也是天使（继承 angelTrue）
 *   3. 如果她选「她自己养」，孩子的去处页里出现一个**每周刷新一次**的选项：
 *      孩子参与的一次（写完就是写完了），点一次给好感与信任
 */
App.Religion = App.Religion || {};

/** 出生时封档：真天使只有一个 */
App.Religion.markAngelBirth = function (slave) {
	if (!slave) { return null; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t !== "angelTrue") { return null; }
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	const first = !slave._relAngelChildBorn;
	slave._relAngelChildBorn = true;
	slave._relChildInherit = true;
	/* 原版用 womb 管受孕：封了就是封了，不再有第二个 */
	slave.womb = 0;
	if (r) { r.angelChildren = (r.angelChildren || 0) + 1; }
	return { first: first, inherit: true };
};

/** 还会不会有下一个（birth 里用） */
App.Religion.angelChildBlocked = function (slave) {
	if (!slave) { return false; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t !== "angelTrue") { return false; }
	return !!slave._relAngelChildBorn;
};

/** 她自己养的孩子在不在 */
App.Religion.hasChildAtHome = function (slave) {
	if (!slave) { return false; }
	return !!(slave._relChildSelfRaised && slave._relAngelChildBorn);
};

/** 本周还能不能点（每周一次） */
App.Religion.childSceneAvailable = function (slave) {
	if (!App.Religion.hasChildAtHome(slave)) { return false; }
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	return slave._relChildSceneWeek !== week;
};

/** 点一次：好感与信任都涨 */
App.Religion.playChildScene = function (slave) {
	if (!App.Religion.childSceneAvailable(slave)) {
		return { ok: false, msg: "这周已经有过一次了。" };
	}
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	slave._relChildSceneWeek = week;
	slave.devotion = (slave.devotion || 0) + 3;
	slave.trust = (slave.trust || 0) + 4;
	if (typeof ReligionText !== "undefined") {
		const txt = ReligionText("angel.child.scene.L1." + (((slave.ID || 0) % 3) + 1), { name: slave.slaveName || "她" }, "");
		if (txt) { return { ok: true, msg: txt, devotion: 3, trust: 4 }; }
	}
	return { ok: false, msg: "" };
};

/** birth 里补一段：只有一个 / 孩子也是天使 */
App.Religion.angelChildParagraph = function (slave) {
	if (typeof ReligionText === "undefined" || !slave) { return null; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t !== "angelTrue") { return null; }
	const res = App.Religion.markAngelBirth(slave);
	const lines = [];
	const ONLY = ReligionText("angel.child.only.L1.1", { name: slave.slaveName || "她" }, "");
	const INHERIT = ReligionText("angel.child.inherit.L1.1", { name: slave.slaveName || "她" }, "");
	if (ONLY) { lines.push(ONLY); }
	if (INHERIT) { lines.push(INHERIT); }
	return lines.length ? lines : null;
};

/** 页面：谁能点、点不了为什么 */
App.Religion.angelChildPanel = function () {
	const frag = new DocumentFragment();
	const D = App.UI.DOM;
	D.appendNewElement("h2", frag, "她的孩子");
	D.appendNewElement("div", frag, "真天使一生只有一个孩子，孩子也是天使。她自己养着的时候，每周可以有一次。", "note");
	if (typeof V === "undefined" || !V.slaves) { return frag; }
	for (const slave of V.slaves) {
		if (!App.Religion.hasChildAtHome(slave)) { continue; }
		const can = App.Religion.childSceneAvailable(slave);
		D.appendNewElement("h3", frag, slave.slaveName + "　忠诚 " + (slave.devotion || 0) + "　信任 " + (slave.trust || 0));
		if (can) {
			const p = document.createElement("p");
			p.append(App.UI.DOM.link("这周的一次", () => {
				const res = App.Religion.playChildScene(slave);
				App.UI.reload();
				return res.ok ? res.msg : res.msg;
			}));
			frag.append(p);
		} else {
			D.appendNewElement("div", frag, "这周已经有过一次了。", "note");
		}
	}
	return frag;
};
