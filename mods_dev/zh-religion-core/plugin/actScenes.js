/* actScenes.js —— act 文本矩阵接线：个人互动 / 调教 / 惩罚 / 个人训练 场景出口
 *
 * 矩阵：act.<种族键>.<行为类>.L<0|1|2>.<n>（拒绝用 act.<种族键>.<行为类>.refuse.L1.<n>）
 *   种族键 = RaceProfile.textId() 里的 textKey（human/angelTrue/angelFalse/demonBorn/demonMade）
 *   行为类 = vanilla/oral/anal/bondage/pain/degradation/exhibition/blood/gore/soul
 *   接受度来自身份表 MATRIX：0 拒绝 / 1 勉强 / 2 接受 / 3 偏好
 * 映射：接受度 1 → 文本 L0（暗示）、2 → L1（明确）、3 → L2（极端）；0 → refuse 槽或拒绝理由
 */
App.Religion = App.Religion || {};

App.Religion.ACT_KIND_CN = {
	vanilla: "普通性交", oral: "口", anal: "肛", bondage: "束缚", pain: "痛",
	degradation: "羞辱贬低", exhibition: "展示", blood: "见血", gore: "拆解内脏", soul: "灵魂抽取"
};

/** 取一段 act 台词（核心）：返回 {ok, kind, level, textLevel, id, text, reason} */
App.Religion.actScene = function (slave, kind, opts) {
	const out = { ok: false, kind: kind, level: 0, textLevel: 0, id: "", text: "", reason: "" };
	if (!slave || typeof RaceProfile === "undefined") { out.reason = "没有奴隶或种族档案"; return out; }
	let acc = null;
	try { acc = RaceProfile.accepts(slave, kind); } catch (e) { acc = null; }
	if (!acc) { out.reason = "未知行为类别"; return out; }
	const pr = (typeof getPronouns === "function") ? getPronouns(slave) : { He: "她", his: "她的" };
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	const o = opts || {};

	if (!acc.ok) {
		/* 拒绝：先找 refuse 槽（有就用，没就出 acc.reason） */
		out.level = 0;
		out.reason = acc.reason || "她不接受这类事。";
		const o2 = o.n || 0;
		const nRef = o2 ? Math.max(1, Math.min(2, o2)) : (1 + (((slave.ID || 0) + week) % 2));
		let idRef = "";
		try {
			idRef = RaceProfile.textId(slave, kind, 1, nRef);
			idRef = idRef.replace(".L1.", ".refuse.L1.");
		} catch (e2) { idRef = ""; }
		let txt = "";
		if (idRef && typeof ReligionText === "function") { txt = ReligionText(idRef, { name: slave.slaveName || "", pr: pr }, ""); }
		if (txt) { out.id = idRef; out.text = txt; }
		else { out.text = out.reason; }
		return out;
	}

	const lvl = acc.level || 1;
	const textLevel = (lvl >= 3) ? 2 : (lvl === 2 ? 1 : 0);
	const nMax = (textLevel === 0) ? 1 : 2;
	const n = o.n ? Math.max(1, Math.min(nMax, o.n)) : (1 + (((slave.ID || 0) + week) % nMax));
	let id = "";
	let txt = "";
	try { id = RaceProfile.textId(slave, kind, textLevel, n); } catch (e3) { id = ""; }
	if (id && typeof ReligionText === "function") { txt = ReligionText(id, { name: slave.slaveName || "", pr: pr }, ""); }
	if (!txt && n > 1) {
		try { id = RaceProfile.textId(slave, kind, textLevel, 1); } catch (e4) { id = ""; }
		if (id && typeof ReligionText === "function") { txt = ReligionText(id, { name: slave.slaveName || "", pr: pr }, ""); }
	}
	out.ok = true;
	out.level = lvl;
	out.textLevel = textLevel;
	out.id = id;
	out.text = txt;
	return out;
};

/** 场景直接要一行字：接受 → act 台词；不接受 → refuse 台词或拒绝理由 */
App.Religion.actSceneText = function (slave, kind, opts) {
	const r = App.Religion.actScene(slave, kind, opts);
	if (!r) { return ""; }
	return r.text || r.reason || "";
};

/** 个人互动（亲自关注）的训练目标 → 行为类 */
App.Religion.ACT_OBJECTIVE_KIND = {
	"ravish": "vanilla",
	"ravished": "oral",
	"torture": "pain",
	'打破意志': "degradation",
	'严厉打破意志': "degradation",
	'建立奉献': "degradation",
	'探索性取向': "exhibition"
};

App.Religion.actKindForObjective = function (objective) {
	return App.Religion.ACT_OBJECTIVE_KIND[objective] || null;
};

App.Religion.actSceneForObjective = function (slave, objective) {
	const kind = App.Religion.actKindForObjective(objective);
	if (!kind) { return ""; }
	return App.Religion.actSceneText(slave, kind);
};


/* ===== 50/50 混编：原版亲密文本与 mod 文本各一半随机出 =====
 * 场景出口先用 actSceneMixedText / actSceneMixedForObjective：
 *   硬币正面 → 出 mod 的 act 台词；反面 → 返回空串（只有原版文本）。
 * 硬币按 (奴隶ID, 周, 行为类) 定，同周同一人不反复跳。
 */
App.Religion.sceneMixCoin = function (slave, kind) {
	const week = (typeof V !== "undefined" && V.week) ? V.week : 0;
	const id = (slave && typeof slave.ID === "number") ? slave.ID : 0;
	const h = Math.abs(id * 31 + week * 17 + String(kind || "").length * 7);
	return (h % 2) === 0;
};

App.Religion.actSceneMixedText = function (slave, kind, opts) {
	if (!App.Religion.sceneMixCoin(slave, kind)) { return ""; }
	return App.Religion.actSceneText(slave, kind, opts);
};

App.Religion.actSceneMixedForObjective = function (slave, objective) {
	const kind = App.Religion.actKindForObjective(objective);
	if (!kind) { return ""; }
	return App.Religion.actSceneMixedText(slave, kind);
};
