/* marriageRites.js —— 婚礼三式 × 五种存在（R 结婚线）
 *
 * 游戏原有三种"有文本的"婚礼（V.weddingPlanned）：
 *   1 简约仪式   straightforward ceremony   —— fMarry.js: straightforward()
 *   2 纵欲仪式   orgiastic ceremony         —— fMarry.js: orgiastic()
 *   3 受孕仪式   impregnation ceremony      —— fMarry.js: impregnation()
 * 三者的执行文本都在 events/scheduled/seWedding.js（weddingIntro / 仪式段落）。
 *
 * 这个模块只做"判定与选词"，不改那三段旧文本：
 *   avail(slave)           → 每种仪式对这类存在是否可行 + 不可行理由
 *   note(slave)            → 给 fMarry 页面追加一行的种族提示（中文，非文本槽）
 *   riteId(...)            → wed.<仪式>.<种族>.<阶段>.L<级>.<n>，交给文本系统
 *   flavor(slave)          → 这类存在婚礼的"味道"关键词（给生成用）
 *
 * 三式 × 五种存在 × 三个阶段（求婚反应 ask / 誓言或契约 vow / 婚夜 night）
 */
App.Marriage = App.Marriage || {};
App.Marriage.METHODS = {
	simple: { key: 1, cn: "简约仪式", en: "straightforward ceremony" },
	orgy: { key: 2, cn: "纵欲仪式", en: "orgiastic ceremony" },
	breed: { key: 3, cn: "受孕仪式", en: "impregnation ceremony" }
};
App.Marriage.PHASES = ["ask", "vow", "night"];
App.Marriage.PHASE_CN = { ask: "求婚反应", vow: "誓言/契约", night: "婚夜" };

App.Marriage.FLAVOR = {
	human: "人类的婚礼：誓词、亲友、她哭你却不哄",
	angelTrue: "真天使的婚礼：大理石、自然光、少量金线；自愿，不索供；不碰血与羞辱",
	angelFalse: "伪天使的婚礼：金箔、紫绸、镜面；表演式的圣洁，底下是羞辱与调教；血只作点缀",
	demonBorn: "原生恶魔的婚礼：不是誓词是契约，条款刻在皮肤上；血与超级重口可以是仪式的一部分",
	demonMade: "转化恶魔的婚礼：它还记得自己原来的名字，用那个名字说完誓词"
};

/* 三族婚姻的好感门槛：< 30 不能结婚；30~59 只能简约仪式；≥ 60 三式全开（人类不受限） */
App.Marriage.REALM_OF_TYPE = { angelTrue: "heaven", angelFalse: "fallen", demonBorn: "hell", demonMade: "hell" };
App.Marriage.REALM_CN = { heaven: "天国", fallen: "堕落神域", hell: "地狱" };
App.Marriage.REP_MIN = 30;
App.Marriage.REP_FULL = 60;

App.Marriage.realmGate = function (slave) {
	const type = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	const realm = App.Marriage.REALM_OF_TYPE[type] || null;
	if (!realm) { return { ok: true, realm: null, rep: 0, min: 0, full: 0, fullOpen: true, reason: "" }; }
	let rep = 0;
	if (typeof App.Religion !== "undefined" && typeof App.Religion.realmRep === "function") { rep = App.Religion.realmRep(realm); }
	const cn = App.Marriage.REALM_CN[realm] || realm;
	if (rep < App.Marriage.REP_MIN) {
		return { ok: false, realm: realm, rep: rep, min: App.Marriage.REP_MIN, full: App.Marriage.REP_FULL, fullOpen: false,
			reason: cn + "好感 " + rep + "/" + App.Marriage.REP_MIN + "：她那边还不认这门亲事" };
	}
	return { ok: true, realm: realm, rep: rep, min: App.Marriage.REP_MIN, full: App.Marriage.REP_FULL, fullOpen: rep >= App.Marriage.REP_FULL,
		reason: rep < App.Marriage.REP_FULL ? (cn + "好感 " + rep + "/" + App.Marriage.REP_FULL + "：只肯办简约仪式") : "" };
};

/** 这类存在在这三种仪式上的可行性与理由 */
App.Marriage.avail = function (slave) {
	if (typeof RaceProfile === "undefined") { return []; }
	const type = RaceProfile.typeOf(slave);
	const kindOf = { simple: "vanilla", orgy: "exhibition", breed: "vanilla" };
	const out = [];
	const gate = App.Marriage.realmGate(slave);
	for (const m of Object.keys(App.Marriage.METHODS)) {
		const a = RaceProfile.accepts(slave, kindOf[m]);
		let ok = a.ok;
		let reason = "";
		if (!gate.ok) {
			ok = false;
			reason = gate.reason;
		} else if (!gate.fullOpen && m !== "simple") {
			ok = false;
			reason = gate.reason;
		}
		if (type === "angelTrue" && typeof Canonization !== "undefined") {
			const r = Canonization.ensureV();
			if (r && r.blood > 25) {
				ok = false;
				reason = "血腥度 " + r.blood + "：真天使的婚礼不能沾血";
			}
		}
		if (type === "angelFalse" && typeof Canonization !== "undefined") {
			const r = Canonization.ensureV();
			if (r && r.kink < 40 && m === "simple") {
				ok = false;
				reason = "变态度只有 " + r.kink + "：太素的婚礼她演不出来";
			}
		}
		if (!ok && !reason) { reason = (a.reason || (App.Marriage.METHODS[m].cn + "不适合这类存在")); }
		out.push({
			method: m,
			methodCN: App.Marriage.METHODS[m].cn,
			planned: App.Marriage.METHODS[m].key,
			ok: ok,
			reason: reason,
			retreat: !!(a && a.retreat),
			type: type
		});
	}
	return out;
};

/** 文本键：wed.orgy.demonBorn.night.L2.1 */
App.Marriage.riteId = function (slave, method, phase, level, n) {
	const typeOf = (typeof RaceProfile !== "undefined")
		? RaceProfile.typeOf(slave)
		: (slave && slave.celestialType === "angel" ? "angelTrue" : (slave && slave.celestialType === "demon" ? "demonBorn" : "human"));
	const t = typeOf === "angelUnknown" ? "human" : typeOf;
	return "wed." + method + "." + t + "." + phase + ".L" + (level || 1) + "." + (n || 1);
};

/** 取一条婚礼文本：优先槽位，缺了走兜底 */
App.Marriage.line = function (slave, method, phase, level, n, fallback) {
	const id = App.Marriage.riteId(slave, method, phase, level, n);
	if (typeof ReligionText === "function") {
		return ReligionText(id, { name: slave ? slave.slaveName : "她", pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, fallback || "");
	}
	return fallback || "";
};

/** fMarry 页面顶部一行提示：这类存在的婚礼该怎么选 */
App.Marriage.note = function (slave) {
	const av = App.Marriage.avail(slave);
	if (!av.length) { return ""; }
	const type = typeof RaceProfile !== "undefined" ? RaceProfile.typeOf(slave) : "human";
	const cn = (typeof Canonization !== "undefined" && Canonization.TYPE_CN[type]) || "人类";
	const good = av.filter(x => x.ok).map(x => x.methodCN);
	const bad = av.filter(x => !x.ok).map(x => x.methodCN + "（" + x.reason + "）");
	let s = "【" + cn + "】";
	s += good.length ? "可办：" + good.join("、") + "。" : "三种仪式都办不了。";
	if (bad.length) { s += "不可办：" + bad.join("；") + "。"; }
	s += App.Marriage.FLAVOR[type] || "";
	return s;
};

/** 追加到 fMarry 的 DocumentFragment（一处调用即可） */
App.Marriage.appendNote = function (el, slave) {
	const text = App.Marriage.note(slave);
	if (!text) { return; }
	const p = document.createElement("p");
	p.append(text);
	el.append(p);
};
