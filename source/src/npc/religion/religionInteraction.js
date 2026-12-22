/* religionInteraction.js —— 奴隶详情页「信仰」标签 + 封圣入口 + 行为登记
 *
 * 提供的接口：
 *   App.UI.SlaveInteract.religion(slave, refresh)   详情页标签内容
 *   App.UI.SlaveInteract.canonizeSlave(slave)        封圣页（宣福/封圣）
 *   App.Religion.apotheosisBlock(node, slave)         教堂页「至圣」按钮块（P2 用）
 *   App.Religion.induceDevotion(slave, r)             个人关注作业钩子（P1）
 */
App.UI.SlaveInteract = App.UI.SlaveInteract || {};
App.Religion = App.Religion || {};
App.UI.SlaveInteract.religion = function (slave, refresh) {
	const frag = new DocumentFragment();
	if (typeof Canonization === "undefined" || typeof SlavePiety === "undefined") {
		frag.append("宗教模块未载入。");
		if (typeof App.Religion.fsAcceptancePanel === "function") {
		frag.append(App.Religion.fsAcceptancePanel());
	}
	return frag;
	}
	Canonization.ensureSlave(slave);
	const pr = getPronouns(slave);
	const r = Canonization.ensureV();

	/* —— 个人状态 —— */
	const p = document.createElement("p");
	p.append(SlavePiety.describe(slave));
	frag.append(p);

	const p2 = document.createElement("p");
	p2.append(`教派：${SlavePiety.describe(slave).split("·").pop().trim()}　狂热：${Math.round(slave.zeal)}/±100`);
	frag.append(p2);

	/* —— 城邦三轴 —— */
	const p3 = document.createElement("p");
	p3.append(
		`路线：${Canonization.PATH_CN[r.path]}（神格 ${r.selfGod}/100，${Canonization.godTier().name}）　` +
		`血腥度 ${r.blood}/100　变态度 ${r.kink}/100　崇拜 ${r.worship}/100`
	);
	frag.append(p3);

	/* —— 封圣状态 —— */
	const typeName = Canonization.TYPE_CN[Canonization.typeOf(slave)] || "未知";
	const p4 = document.createElement("p");
	p4.append(`封圣：${Canonization.STAGE_CN[Canonization.stageOf(slave)]}　类型：${typeName}`);
	if (slave.saintName) { p4.append(`　尊号：${slave.saintName}`); }
	frag.append(p4);

	/* —— 宣福/封圣按钮 —— */
	const chk = Canonization.eligible(slave);
	const p5 = document.createElement("p");
	if (chk.ok) {
		p5.append(App.UI.DOM.passageLink("封圣（推进一阶）", "Slave Canonize", () => { V.temp.AS = slave.ID; }));
		p5.append(`　→ ${Canonization.STAGE_CN[chk.targetStage]}`);
	} else {
		p5.append(`暂不可封圣：${chk.reason}`);
	}
	frag.append(p5);

	/* —— 至圣门禁（城市事件，在教堂触发）—— */
	if (slave.canonStage >= 2) {
		const p6 = document.createElement("p");
		const gate = Canonization.apotheosisGate(slave, V.week);
		p6.append(`至圣：${gate.ok ? "条件已满足，请到教堂页触发" : gate.reason}`);
		frag.append(p6);
	}

	/* —— 恶魔束缚状态 —— */
	if (typeof App.Religion.binding === "function") {
		const b = App.Religion.binding(slave);
		if (b.sealed || b.clauses > 0) {
			const pB = document.createElement("p");
			pB.append(`契约：${b.sealed ? "有效（封印 " + b.seal + "/100）" : "已破裂"}　条款 ${b.clauses} 条`);
			if (b.breaking && b.sealed) { pB.append("　⚠ 快散了，该重束"); }
			frag.append(pB);
		}
	}

	/* —— 仪式：献祭 / 调教羞辱 / 恶魔束缚 —— */
	if (typeof App.Religion.rituals === "function") {
		const pR = document.createElement("p");
		pR.append("仪式：");
		for (const it of App.Religion.rituals(slave)) {
			if (it.ok) {
				pR.append(App.UI.DOM.link(`${it.cn}·轻`, () => { App.Religion.runRitual(slave, it.key, 1); if (typeof refresh === "function") { refresh(); } }, [], "", it.cn));
				pR.append("　");
				pR.append(App.UI.DOM.link(`${it.cn}·重`, () => { App.Religion.runRitual(slave, it.key, 2); if (typeof refresh === "function") { refresh(); } }, [], "", it.cn));
				pR.append("　");
			} else {
				pR.append(`（${it.cn}：${it.reason}）　`);
			}
		}
		frag.append(pR);
		if (slave.lastRite && V.week === slave.lastRite.week) {
			const pL = document.createElement("p");
			pL.append(slave.lastRite.text);
			frag.append(pL);
		}
	}

	/* —— 已封圣名录 —— */
	const saints = Canonization.allSaints();
	if (saints.length > 0) {
		const p7 = document.createElement("p");
		const names = saints.map(s => `${s.name || "无名"}（${Canonization.TYPE_CN[s.type] || s.type}·${Canonization.STAGE_CN[s.stage] || s.stage}）`);
		p7.append(`封圣名录（${saints.length}/${Canonization.cap()}）：${names.join("；")}`);
		frag.append(p7);
	}

	/* —— 入口：信仰总览 —— */
	const pNav = document.createElement("p");
	pNav.append(App.UI.DOM.passageLink("前往信仰总览（神域 · 圣所工程 · 兵营 · 入侵 · 俘虏 · 黑市）", "Religion Overview", () => {}));
	frag.append(pNav);

	/* —— 手动刷新 —— */
	const p8 = document.createElement("p");
	p8.append(App.UI.DOM.link("刷新", () => { if (typeof refresh === "function") { refresh(); } }, [], ""));
	frag.append(p8);

	return frag;
};

/** 封圣页：执行一阶封圣并展示文本 */
App.UI.SlaveInteract.canonizeSlave = function (slave) {
	const frag = new DocumentFragment();
	if (typeof Canonization === "undefined") {
		frag.append("宗教模块未载入。");
		return frag;
	}
	const res = Canonization.canonize(slave, V.week);
	if (!res.ok) {
		frag.append(`封圣未成：${res.reason}`);
		return frag;
	}
	const pr = getPronouns(slave);
	const idx = res.stage === "blessed" ? 1 : 2;
	const slot = `canon.rite.${res.type}.S${idx}.L1.1`;
	const fallback = res.stage === "blessed"
		? `${slave.slaveName}跪下来，人群还没反应过来。`
		: `${slave.slaveName}的名字被念出来的时候，${pr.He}已经不是你的人了。`;
	const text = (typeof ReligionText === "function")
		? ReligionText(slot, { name: slave.slaveName, pr: pr }, fallback)
		: fallback;

	const p = document.createElement("p");
	p.append(text);
	frag.append(p);

	const p2 = document.createElement("p");
	p2.append(`已${Canonization.STAGE_CN[res.stage]}：${res.typeName}。神格 ${Canonization.ensureV().selfGod}/100。`);
	frag.append(p2);

	const p3 = document.createElement("p");
	p3.append(App.UI.DOM.passageLink("返回", "Slave Interact"));
	frag.append(p3);

	return frag;
};

/** 教堂页「至圣」块（P2 教堂设施建好后调用） */
App.Religion.apotheosisBlock = function (node, slave) {
	const gate = Canonization.apotheosisGate(slave, V.week);
	if (!gate.ok) {
		App.UI.DOM.appendNewElement("div", node, `至圣条件未满足：${gate.reason}`, ["note"]);
		return;
	}
	node.append(App.UI.DOM.passageLink("触发至圣（城市事件）", "Slave Apotheosis", () => { V.temp.AS = slave.ID; }));
};

/**
 * 个人关注作业钩子：诱导宗教虔诚
 * 保留既有 DEVOUT 语义与文案，只在其侧边加"信仰被看见"与数值推进。
 * @param {FC.SlaveState} slave
 * @param {Array<DocumentFragment|string>} r 报告行数组
 */
App.Religion.induceDevotion = function (slave, r) {
	if (typeof SlavePiety === "undefined") { return; }
	SlavePiety.init(slave);
	/* 你亲自出手，信仰立刻可见 */
	slave.pietyKnown = 1;
	if (slave.sect === "none") { slave.sect = "chattel"; }
	/* 宗教羞辱算"变态"：伪天使路线才吃这一套 */
	if (typeof Canonization !== "undefined") {
		Canonization.registerKink(2);
	}
	slave.piety = Math.min(100, slave.piety + 2);
	slave.zeal = Math.max(-100, Math.min(100, slave.zeal + 3));
	if (r && Array.isArray(r)) {
		const line = (typeof ReligionText === "function")
			? ReligionText("act.devote.L1.1", { name: slave.slaveName, pr: getPronouns(slave) }, `${slave.slaveName}开始把那些话当真了。`)
			: `${slave.slaveName}开始把那些话当真了。`;
		r.push(line);
	}
};

/** 信仰总览页（G7）：名额、名录、教派分布、三轴、来源概率 */
App.Religion.overviewPage = function () {
	const frag = new DocumentFragment();
	if (typeof App.Religion.overview !== "function") {
		frag.append("宗教模块未载入。");
		return frag;
	}
	const ov = App.Religion.overview(getSlaves());
	App.UI.DOM.appendNewElement("h2", frag, "信仰总览");
	App.UI.DOM.appendNewElement("p", frag,
		`路线：${ov.path}　神格：${ov.godTier}　封圣位：${ov.saints.length}/${ov.cap}`);
	App.UI.DOM.appendNewElement("p", frag,
		`血腥度 ${ov.blood}/100　变态度 ${ov.kink}/100　崇拜 ${ov.worship}/100　全城平均敬虔 ${ov.avgPiety}`);
	const typeLine = Object.keys(ov.counts).map(k => {
		const cn = (typeof RaceProfile !== "undefined" && RaceProfile.titleOf) ? RaceProfile.titleOf({ celestialType: (k === "angelTrue" || k === "angelFalse" || k === "angelUnknown") ? "angel" : (k === "human" ? "human" : "demon"), demonOrigin: k === "demonMade" ? "made" : "born", angelTruth: k === "angelTrue" ? 1 : (k === "angelFalse" ? 2 : 0) }) : k;
		return cn + " " + ov.counts[k];
	}).join("　");
	App.UI.DOM.appendNewElement("p", frag, "在册存在：" + (typeLine || "无"));
	const sectLine = Object.keys(ov.sectCount).map(k => k + " " + ov.sectCount[k]).join("　");
	App.UI.DOM.appendNewElement("p", frag, "教派分布：" + (sectLine || "无"));
	if (ov.saints.length) {
		const names = ov.saints.map(s => `${s.name || "无名"}（${(Canonization.TYPE_CN[s.type] || s.type)}·${(Canonization.STAGE_CN[s.stage] || s.stage)}）`);
		App.UI.DOM.appendNewElement("p", frag, `封圣名录：${names.join("；")}`);
	} else {
		App.UI.DOM.appendNewElement("p", frag, "封圣名录：空。");
	}
	const ruleLines = Object.keys(App.Religion.SECT_RULES || {}).map(k => App.Religion.SECT_RULES[k].cn);
	App.UI.DOM.appendNewElement("p", frag, "教派规矩：" + ruleLines.join("；"));
	const pR = document.createElement("p");
	pR.append(App.UI.DOM.passageLink("前往神域（地狱 / 天国 / 堕落神域）", "Celestial Realms", () => {}));
	frag.append(pR);
	const navLinks = [];
	for (const it of [["圣所工程", "Sacred Works"], ["入侵", "Invasions"], ["兵营", "Barracks"], ["真天使的孩子", "HerChild"], ["感受", "Feelings"], ["俘虏", "Captives"], ["黑市", "BlackMarket"]]) {
		navLinks.push(App.UI.DOM.passageLink(it[0], it[1]));
	}
	App.UI.DOM.appendNewElement("div", frag, App.UI.DOM.generateLinksStrip(navLinks), ["indent"]);
	App.UI.DOM.appendNewElement("p", frag, `神殿奴隶出现概率：${Math.round(ov.spawnRate * 100)}%（市场里遇到的「真伪未明」）`);
	return frag;
};


/** 主界面「宗教」小面板（12-22 补的入口汇总） */
App.Religion.mainPanel = function () {
	const frag = document.createElement("div");
	frag.className = "religion-main-panel";
	App.UI.DOM.appendNewElement("h3", frag, "宗教");
	let line = "";
	try {
		if (typeof App.Religion.overview === "function") {
			const ov = App.Religion.overview(getSlaves());
			line = `路线：${ov.path}　神格：${ov.godTier}　封圣位：${ov.saints.length}/${ov.cap}　血腥 ${ov.blood} / 变态 ${ov.kink} / 崇拜 ${ov.worship}`;
		}
	} catch (e) { line = ""; }
	if (line) {
		App.UI.DOM.appendNewElement("p", frag, line);
	}
	const links = [
		App.UI.DOM.passageLink("信仰总览", "Religion Overview"),
		App.UI.DOM.passageLink("神域", "Celestial Realms"),
		App.UI.DOM.passageLink("圣所工程", "Sacred Works"),
		App.UI.DOM.passageLink("入侵", "Invasions"),
		App.UI.DOM.passageLink("兵营", "Barracks"),
		App.UI.DOM.passageLink("真天使的孩子", "HerChild"),
		App.UI.DOM.passageLink("感受", "Feelings"),
		App.UI.DOM.passageLink("俘虏", "Captives"),
		App.UI.DOM.passageLink("黑市", "BlackMarket")
	];
	App.UI.DOM.appendNewElement("div", frag, App.UI.DOM.generateLinksStrip(links), ["indent"]);
	return frag;
};


/* ===== 教堂：顶替原版「奴隶宗教主义」（Chattel Religionist）的商铺格 =====
 * 原版 FS 的店铺建筑（arcology Cell.Shop 的 type="Chattel Religionist"）现在就是我们的教堂：
 *   - 名字改叫 教堂 / 小教堂 / 大教堂 / 圣殿 / 至圣所（按 chapelTier 0..4）
 *   - 文本取 fac.chapel.L{级}.{1..3}
 *   - 在该格的 _body 里给「升级教堂」和「触发至圣」按钮
 */
App.Religion.CHAPEL_TIER_NAMES = ["教堂", "小教堂", "大教堂", "圣殿", "至圣所"];
App.Religion.CHAPEL_UPGRADE_COST = [0, 150000, 300000, 600000];

App.Religion.chapelTier = function () {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	return (r && typeof r.chapelTier === "number") ? r.chapelTier : 0;
};

App.Religion.setChapelTier = function (n) {
	const r = (typeof App.Religion.ensureV === "function") ? App.Religion.ensureV() : null;
	if (!r) { return; }
	const v = Math.max(0, Math.min(4, n | 0));
	r.chapelTier = Math.max(r.chapelTier || 0, v);
};

App.Religion.chapelName = function () {
	const lv = App.Religion.chapelTier();
	return App.Religion.CHAPEL_TIER_NAMES[lv] || "教堂";
};

/** 把某个商铺格改造成教堂时调用：至少 1 级 */
App.Religion.chapelBuilt = function () {
	App.Religion.setChapelTier(Math.max(1, App.Religion.chapelTier()));
	return App.Religion.chapelTier();
};

/** 教堂格的外观描述（替代原版 Chattel Religionist 商铺那段） */
App.Religion.chapelSetting = function () {
	const frag = document.createDocumentFragment();
	const lv = Math.max(0, Math.min(4, App.Religion.chapelTier()));
	let text = "";
	if (typeof ReligionText === "function") {
		for (const i of [1, 2, 3]) {
			const s = ReligionText("fac.chapel.L" + lv + "." + i, {}, "");
			if (s) { text += s; }
		}
	}
	frag.append(text || "这座教堂空着，长椅上落着灰。");
	return frag;
};

/** 教堂格里的操作区：升级教堂 + 至圣按钮 */
App.Religion.chapelCellBody = function (cell) {
	const frag = document.createDocumentFragment();
	const lv = App.Religion.chapelTier();
	App.UI.DOM.appendNewElement("div", frag, "当前教堂：" + App.Religion.chapelName() + "（" + lv + " 级 / 满 4 级）", "note");
	if (lv < 4) {
		const cost = App.Religion.CHAPEL_UPGRADE_COST[lv] || 0;
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("升级教堂 → " + App.Religion.CHAPEL_TIER_NAMES[lv + 1] + "（" + cashFormat(cost) + "）", () => {
			if ((typeof V !== "undefined" ? (V.cash || 0) : 0) < cost) { return; }
			if (typeof cashX === "function") { cashX(-cost, "other"); } else { V.cash -= cost; }
			App.Religion.setChapelTier(lv + 1);
			if (cell && typeof V !== "undefined" && V.building && typeof V.building.refresh === "function") { V.building.refresh(); }
			App.UI.reload();
		}));
		frag.append(p);
	} else {
		App.UI.DOM.appendNewElement("div", frag, "教堂已到顶：至圣所。至圣只能在这里触发。", "note");
	}
	/* 至圣：已封圣且门禁满足的奴隶 */
	if (typeof Canonization !== "undefined" && typeof App.Religion.apotheosisBlock === "function") {
		const slaves = (typeof getSlaves === "function") ? Array.from(getSlaves()) : [];
		let any = false;
		for (const slave of slaves) {
			if (!slave || (slave.canonStage || 0) < 2) { continue; }
			if (!any) {
				App.UI.DOM.appendNewElement("h3", frag, "至圣（城市事件）");
				any = true;
			}
			App.Religion.apotheosisBlock(frag, slave);
		}
	}
	return frag;
};
