/* demonRites.js —— 仪式输入口 + 恶魔束缚 + 敬虔的牙（G2/G3 + 束缚仪式）
 *
 * 为什么要有这个文件：
 *   · `Canonization.registerSacrifice()` 全仓 0 处调用 → 血腥度永远是 0，三分味门禁形同虚设
 *   · 敬虔只被周报显示，不影响任何行为 → 是个字符串
 *   · 恶魔没有任何"被压制"的机制 → 抓回来跟普通奴隶没差别
 *
 * 提供：
 *   App.Religion.rituals(slave)             三种仪式是否可办 + 理由
 *   App.Religion.perform(slave, key, lvl)   执行仪式，返回 {ok, line, summary, deltas}
 *   App.Religion.binding(slave)             束缚状态 {sealed, seal, clauses, breaking}
 *   App.Religion.tickAll(slaves)            每回合一次：束缚衰减 + 敬虔影响行为
 *   App.Religion.effectLine(slave)          周报里"敬虔影响"的一行
 *
 * 三种仪式：
 *   sacrifice   献祭    → blood↑ kink↑ piety↑ 服从↓（真天使直接拒绝）
 *   humiliate   调教羞辱 → kink↑ piety↓(若不自愿) 恐惧↑
 *   bindDemon   恶魔束缚 → 封印契约、角/尾锁死、服从锁下限、blood↑ kink↑，每 3 周衰减
 */
App.Religion = App.Religion || {};

App.Religion.RITUALS = {
	sacrifice: { cn: "献祭", kind: "blood", key: "ritual.sacrifice" },
	humiliate: { cn: "调教羞辱", kind: "degradation", key: "ritual.humiliate" },
	bindDemon: { cn: "恶魔束缚仪式", kind: "blood", key: "ritual.bind" }
};

/* 束缚衰减：每周 -3；封圣每升一阶 +1 条款（刻字变多，封印更牢） */
App.Religion.BIND = { sealMax: 100, decayPerWeek: 3, clauseBonus: 5, obeyFloor: 25 };

function _hasMod2() {
	return typeof Canonization !== "undefined" && typeof RaceProfile !== "undefined" && typeof SlavePiety !== "undefined";
}

/** 三种仪式的可办性 */
App.Religion.rituals = function (slave) {
	const out = [];
	if (!slave || !_hasMod2()) { return out; }
	const type = RaceProfile.typeOf(slave);
	const isDemon = (type === "demonBorn" || type === "demonMade");
	const r = Canonization.ensureV();

	for (const key of ["sacrifice", "humiliate", "bindDemon"]) {
		const def = App.Religion.RITUALS[key];
		let ok = true;
		let reason = "";

		if (key === "bindDemon" && !isDemon) {
			ok = false;
			reason = "只有恶魔能被束缚——人和天使束了也没用";
		}
		if (key === "bindDemon" && isDemon && App.Religion.binding(slave).sealed) {
			ok = false;
			reason = "契约还完整（封印 " + App.Religion.binding(slave).seal + "），无需重束";
		}
		const acc = RaceProfile.accepts(slave, def.kind);
		if (!acc.ok) {
			ok = false;
			reason = acc.reason || "这类存在不接受这种仪式";
		}
		if (key === "sacrifice" && type === "angelTrue") {
			reason = "真天使不碰血：献祭对她是死线";
		}
		/* 人类献祭：不是天生不接受，而是"见血就崩"——要先把人练过去 */
		if (key === "sacrifice" && type === "human") {
			const ready = (slave.obedience >= 70) || (slave.devotion >= 50) || ((slave.fear || 0) >= 40);
			if (ready) { ok = true; reason = ""; } else {
				ok = false;
				reason = "普通奴隶见血就崩：先把服从练到 70，或忠诚 50，或恐惧 40";
			}
		}
		/* 伪天使的献祭是表演：要求变态度够 */
		if (key === "sacrifice" && type === "angelFalse" && r.kink < 50) {
			ok = false;
			reason = "变态度只有 " + r.kink + "：她还演不出那种献祭";
		}
		out.push({ key: key, cn: def.cn, ok: ok, reason: reason });
	}
	if (!out.invDone && typeof App.Religion.maybeInvade === "function") {
		const inv = App.Religion.maybeInvade();
		out.invDone = true;
		if (inv) {
			out.lines = (out.lines || []).concat(["入侵：" + App.Religion.INV_ENEMY[inv.enemy].cn + "打过来了（守备 " + App.Religion.invasionDefense() + " / 对方 " + inv.power + "）。"]);
		}
	}

	if (typeof App.Religion.blackQuestNotice === "function") {
		const bq = App.Religion.blackQuestNotice();
		if (bq) { out.lines = (out.lines || []).concat([bq]); }
	}

	if (!out.recoverDone && typeof App.Religion.recoverTick === "function") {
		const recLines = App.Religion.recoverTick();
		out.recoverDone = true;
		if (recLines && recLines.length) { out.lines = (out.lines || []).concat(recLines); }
	}

	if (!out.fsDone && typeof App.Religion.applyFSAcceptance === "function") {
		const fsOut = App.Religion.applyFSAcceptance();
		out.fsDone = true;
		out.fsLines = fsOut.lines;
	}

	return out;
};

/** 执行仪式 */
App.Religion.perform = function (slave, key, level) {
	const res = { ok: false, line: "", summary: "", deltas: {} };
	if (!slave || !_hasMod2()) { return res; }
	const allowed = App.Religion.rituals(slave).find(x => x.key === key);
	if (!allowed || !allowed.ok) {
		res.summary = (allowed && allowed.reason) || "办不了";
		return res;
	}
	const lvl = (level === 2) ? 2 : 1;
	const pr = typeof getPronouns === "function" ? getPronouns(slave) : { He: "她", his: "她的" };
	SlavePiety.init(slave);
	slave.pietyKnown = 1;

	if (key === "sacrifice") {
		const b = lvl === 2 ? 14 : 7;
		const k = lvl === 2 ? 5 : 2;
		Canonization.registerSacrifice(b);
		Canonization.registerKink(k);
		slave.piety = Math.min(100, slave.piety + (lvl === 2 ? 4 : 2));
		slave.zeal = Math.max(-100, Math.min(100, slave.zeal + (lvl === 2 ? 5 : 3)));
		if (slave.sect === "none") { slave.sect = "old church"; }
		if (typeof slave.obedience === "number") { slave.obedience = Math.max(0, slave.obedience - (lvl === 2 ? 3 : 1)); }
		if (slave.sacrifices === undefined) { slave.sacrifices = 0; }
		slave.sacrifices += 1;
		res.deltas = { blood: b, kink: k, piety: lvl === 2 ? 4 : 2 };
	} else if (key === "humiliate") {
		const k = lvl === 2 ? 12 : 6;
		Canonization.registerKink(k);
		slave.zeal = Math.max(-100, Math.min(100, slave.zeal + (lvl === 2 ? 6 : 3)));
		/* 自愿的沉沦才涨敬虔；被迫的只涨恐惧 */
		if (RaceProfile.accepts(slave, "degradation").level >= 2) {
			slave.piety = Math.min(100, slave.piety + (lvl === 2 ? 2 : 1));
		} else {
			slave.piety = Math.max(0, slave.piety - 1);
		}
		if (slave.fear === undefined) { slave.fear = 0; }
		slave.fear = Math.min(100, (slave.fear || 0) + (lvl === 2 ? 5 : 2));
		res.deltas = { kink: k, piety: slave.piety };
	} else if (key === "bindDemon") {
		const b = lvl === 2 ? 10 : 5;
		Canonization.registerKink(4);
		Canonization.registerSacrifice(b);
		slave.bindSealed = 1;
		slave.bindSeal = App.Religion.BIND.sealMax;
		slave.bindClauses = (slave.bindClauses || 0) + 1;
		slave.bindWeek = V.week;
		if (typeof slave.obedience === "number") {
			slave.obedience = Math.max(App.Religion.BIND.obeyFloor, slave.obedience + 10);
		}
		if (typeof slave.devotion === "number") { slave.devotion = Math.min(100, slave.devotion + 3); }
		slave.piety = Math.min(100, slave.piety + 2);
		if (slave.sect === "none") { slave.sect = "chattel"; }
		res.deltas = { blood: b, kink: 4, seal: slave.bindSeal, clauses: slave.bindClauses };
	}
	const id = (key === "bindDemon")
		? (App.Religion.RITUALS[key].key + "." + RaceProfile.typeOf(slave) + ".L" + lvl + ".1")
		: (App.Religion.RITUALS[key].key + ".L" + lvl + ".1");
	const fallback = key === "bindDemon"
		? `锁链收紧，${pr.He}的角被按低，契约条款又刻深了一行。`
		: (key === "sacrifice" ? `祭台上落下东西，没有人说话。` : `她被迫抬起头来，所有人都在看。`);
	res.line = (typeof ReligionText === "function")
		? ReligionText(id, { name: slave.slaveName, pr: pr }, fallback)
		: fallback;
	/* act 文本矩阵接线：调教羞辱 → 羞辱贬低；献祭 → 见血；恶魔束缚 → 束缚 */
	const _actKind = (key === "humiliate") ? "degradation" : (key === "sacrifice" ? "blood" : "bondage");
	try {
		if (typeof App.Religion.actSceneText === "function") {
			const _actLine = App.Religion.actSceneMixedText ? App.Religion.actSceneMixedText(slave, _actKind) : App.Religion.actSceneText(slave, _actKind);
			if (_actLine) { res.line += " " + _actLine; }
		}
		if (key === "sacrifice" && typeof ReligionText === "function") {
			const _sacKinds = ["blood", "flesh", "soul", "mass"];
			const _wk = (typeof V !== "undefined" && V.week) ? V.week : 0;
			const _kk = _sacKinds[(Math.abs((slave.ID || 0) + _wk)) % 4];
			const _nn = 1 + (Math.abs((slave.ID || 0) + _wk)) % 4;
			const _sacTxt = ReligionText("sac." + _kk + ".L2." + _nn, { name: slave.slaveName, pr: pr }, "");
			if (_sacTxt) { res.line += " " + _sacTxt; }
		}
	} catch (e) { /* 宗教 mod 文本失败不能拖垮仪式 */ }
	res.ok = true;
	res.summary = (App.Religion.RITUALS[key].cn + "完成") + (slave.bindClauses ? `（契约 ${slave.bindClauses} 条，封印 ${slave.bindSeal}）` : "");
	return res;
};

/** 束缚状态 */
App.Religion.binding = function (slave) {
	const st = { sealed: false, seal: 0, clauses: 0, breaking: false };
	if (!slave) { return st; }
	st.clauses = slave.bindClauses || 0;
	if (!slave.bindSealed) { return st; }
	st.sealed = true;
	st.seal = Math.max(0, Math.min(100, typeof slave.bindSeal === "number" ? slave.bindSeal : 0));
	st.breaking = st.seal <= 20;
	return st;
};

/** 每回合一次：束缚衰减 + 敬虔影响行为（G2） */
App.Religion.tickAll = function (slaves) {
	const out = { broke: [], effects: [] };
	if (!_hasMod2() || !Array.isArray(slaves)) { return out; }
	const r = Canonization.ensureV();
	if (typeof App.Religion.applyWorksWeekly === "function" && !out.worksDone) {
		out.works = App.Religion.applyWorksWeekly(slaves);
		out.worksDone = true;
	}
	if (typeof App.Religion.restraintTick === "function" && !out.restraintDone) {
		out.restraint = [];
		for (const s of slaves) {
			if (!s) { continue; }
			const res = App.Religion.restraintTick(s);
			if (res && res.level > 0) { out.restraint.push({ name: s.slaveName, res: res }); }
		}
		out.restraintDone = true;
	}
	if (typeof App.Religion.applyGoodWeekly === "function" && !out.goodsDone) {
		out.goods = App.Religion.applyGoodWeekly(slaves);
		out.goodsDone = true;
	}
	if (typeof App.Religion.outpostTick === "function" && !out.outpostDone) {
		out.outpost = App.Religion.outpostTick();
		out.outpostDone = true;
	}
	if (typeof App.Religion.maybeOutpostRaid === "function" && !out.outpostRaidDone) {
		out.outpostRaid = App.Religion.maybeOutpostRaid();
		out.outpostRaidDone = true;
	}
	if (typeof App.Religion.saintBuffs === "function" && !out.saintDone) {
		out.saintBuffs = App.Religion.saintBuffs();
		out.saintDone = true;
	}
	for (const s of slaves) {
		if (!s) { continue; }
		Canonization.ensureSlave(s);
		SlavePiety.init(s);

		/* —— 束缚衰减 —— */
		if (s.bindSealed) {
			const bonus = r && r.chapelTier >= 3 ? 1 : 0; /* 教堂三级以上：封印更牢 */
			s.bindSeal = Math.max(0, (s.bindSeal || 0) - (App.Religion.BIND.decayPerWeek - bonus));
			if (s.bindSeal <= 0) {
				s.bindSealed = 0;
				s.bindBrokenWeek = V.week;
				out.broke.push(s);
			}
			if (typeof s.obedience === "number" && s.obedience < App.Religion.BIND.obeyFloor) {
				s.obedience = App.Religion.BIND.obeyFloor;
			}
		}

		/* —— 敬虔影响行为（小幅、可解释）—— */
		const type = RaceProfile.typeOf(s);
		let ob = 0;
			let dv = 0;
		if (s.piety >= 70) { ob += 1; dv += 1; }
		if (s.piety >= 90) { ob += 1; dv += 1; }
		if (s.zeal >= 60) { ob -= 1; dv += 2; }
		if (s.zeal <= -60) { ob += 1; dv -= 2; }
		if (type === "angelTrue") { dv += 1; }
		if (type === "demonBorn") { dv -= 1; }
		const rule = (typeof App.Religion.sectRule === "function") ? App.Religion.sectRule(s) : { ob: 0, dv: 0 };
		ob += rule.ob;
		dv += rule.dv;
		if (ob !== 0 && typeof s.obedience === "number") {
			s.obedience = Math.max(0, Math.min(100, s.obedience + ob));
		}
		if (dv !== 0 && typeof s.devotion === "number") {
			s.devotion = Math.max(-100, Math.min(100, s.devotion + dv));
		}
		if (ob !== 0 || dv !== 0) {
			out.effects.push({ slave: s, ob: ob, dv: dv });
		}
	}
	return out;
};

/** 周报里的一行：敬虔带来的行为变化 */
App.Religion.effectLine = function (info) {
	if (!info || (info.ob === 0 && info.dv === 0)) { return ""; }
	const parts = [];
	if (info.ob > 0) { parts.push("服从 +" + info.ob); }
	if (info.ob < 0) { parts.push("服从 " + info.ob); }
	if (info.dv > 0) { parts.push("忠诚 +" + info.dv); }
	if (info.dv < 0) { parts.push("忠诚 " + info.dv); }
	return "信仰的影响：" + parts.join("，");
};

/** 束缚破裂事件的一行（"wark" 事件：契约松了） */
App.Religion.breakLine = function (slave) {
	const pr = typeof getPronouns === "function" ? getPronouns(slave) : { He: "她" };
	const type = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "demonBorn";
	const id = "bind.break." + type + ".L1.1";
	const fallback = `${slave.slaveName} 身上的锁链松了一圈，${pr.He}把角抬起来了——契约需要重刻。`;
	return (typeof ReligionText === "function")
		? ReligionText(id, { name: slave.slaveName, pr: pr }, fallback)
		: fallback;
};

/** 市场估值倍率（供 markets 侧调用；现在只暴露，不改队列里的市场文件） */
App.Religion.valueMult = function (slave) {
	if (!slave || !_hasMod2()) { return 1; }
	let m = 1;
	SlavePiety.init(slave);
	if (slave.piety >= 70) { m *= 1.12; }
	if (slave.piety >= 90) { m *= 1.08; }
	if (slave.zeal >= 60) { m *= 0.94; }
	const type = RaceProfile.typeOf(slave);
	if (type === "angelTrue" || type === "demonBorn") { m *= 1.25; }
	if (slave.bindSealed) { m *= 1.1; }
	return m;
};
