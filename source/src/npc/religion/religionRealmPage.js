/* religionRealmPage.js —— 神域页面（R-C1）：三个入口、三种拿法
 *
 * 地狱（hell）      ：花钱 + 流血，买恶魔/魅魔
 * 天国（heaven）    ：不卖，只给"认可"——召见一位真天使，一周一次
 * 堕落神域（fallen）：堕落天使（原伪天使）的地盘，用变态度换
 *
 * 拿到的奴隶走原版的"批量奴隶介绍"流程（V.market.newSlaves + introType="multi"），
 * 这样入队、开场白、存档全部沿用既有代码，不在 mod 里另造一套。
 */
App.Religion = App.Religion || {};

/* —— 价格表：现金 + 轴消耗 —— */
App.Religion.SUMMON = {
	hell: { cash: 120000, blood: 8, cooldown: 3 },
	fallen: { cash: 90000, kink: 5, cooldown: 2 },
	heaven: { cash: 0, rep: 10, cooldown: 1 }
};

App.Religion.realmCd = function (realmId) {
	const r = App.Religion.ensureV();
	r.realmCd = r.realmCd || {};
	return r.realmCd[realmId] || 0;
};

App.Religion.setRealmCd = function (realmId, weeks) {
	const r = App.Religion.ensureV();
	r.realmCd = r.realmCd || {};
	r.realmCd[realmId] = (V.week || 0) + weeks;
};

App.Religion.realmReady = function (realmId) {
	const access = App.Religion.realmAccess(realmId);
	if (!access.ok) { return { ok: false, reason: access.reason }; }
	const cd = App.Religion.realmCd(realmId);
	if (cd > (V.week || 0)) {
		return { ok: false, reason: "门还没冷却完：还要 " + (cd - (V.week || 0)) + " 周" };
	}
	if (realmId === "heaven") {
		/* 认可需要"有真天使替你说情"：至少一位已封圣的真天使在册 */
		const saints = (typeof Canonization !== "undefined") ? Canonization.allSaints() : [];
		const hasWitness = saints.some(s => s.type === "angelTrue");
		if (!hasWitness) { return { ok: false, reason: "天国要先认识你：至少一位真天使在你这里封圣（她替你说情）" }; }
	}
	return { ok: true, reason: "" };
};

/** 生成一只该神域的奴隶（不负责扣费、不负责入队） */
App.Religion.makeRealmSlave = function (realmId) {
	if (typeof generateMarketSlave !== "function") { return null; }
	const {slave} = generateMarketSlave("corporate", (V.market && V.market.numArcology) || 1);
	if (!slave) { return null; }
	if (realmId === "hell") {
		const made = App.Religion.realmRep("hell") >= 50 && Math.random() < 0.35;
		App.Religion.celestialize(slave, "demon", made ? 2 : 1);
	} else if (realmId === "fallen") {
		App.Religion.celestialize(slave, "angel", 2);
	} else if (realmId === "heaven") {
		App.Religion.celestialize(slave, "angel", 1);
	}
	return slave;
};

/** 把奴隶送进原版入队流程 */
App.Religion.enqueueSlave = function (slave) {
	if (!slave) { return false; }
	if (typeof App === "undefined" || !App.Markets || typeof App.Markets.Global !== "function") { return false; }
	if (!V.market) { V.market = new App.Markets.Global("corporate"); }
	V.market.newSlaves = V.market.newSlaves || [];
	V.market.introType = "multi";
	V.market.newSlaves.push(slave);
	return true;
};

/** 执行一次"召唤/购买/召见"，返回 {ok, msg, slave} */
App.Religion.summon = function (realmId) {
	const realm = App.Religion.REALMS[realmId];
	const price = App.Religion.SUMMON[realmId];
	if (!realm || !price) { return { ok: false, msg: "未知的神域。" }; }
	const ready = App.Religion.realmReady(realmId);
	if (!ready.ok) { return { ok: false, msg: ready.reason }; }
	const r = App.Religion.ensureV();

	if (realmId === "hell") {
		if (V.cash < price.cash) { return { ok: false, msg: "钱不够：要 " + cashFormat(price.cash) + "。" }; }
		if ((r.blood || 0) < price.blood) { return { ok: false, msg: "血不够：地狱门要 " + price.blood + " 点血腥度。" }; }
		cashX(-price.cash, "slaveTransfer");
		r.blood = Math.max(0, (r.blood || 0) - price.blood);
		App.Religion.addRealmRep("hell", -3);
		App.Religion.setRealmCd("hell", price.cooldown);
	} else if (realmId === "fallen") {
		if (V.cash < price.cash) { return { ok: false, msg: "钱不够：要 " + cashFormat(price.cash) + "。" }; }
		if ((r.kink || 0) < price.kink) { return { ok: false, msg: "变态度不够：堕落神域收 " + price.kink + " 点。" }; }
		cashX(-price.cash, "slaveTransfer");
		r.kink = Math.max(0, (r.kink || 0) - price.kink);
		App.Religion.addRealmRep("fallen", -2);
		App.Religion.setRealmCd("fallen", price.cooldown);
	} else {
		/* 天国：不收钱，收你的记录 */
		App.Religion.addRealmRep("heaven", -price.rep);
		App.Religion.setRealmCd("heaven", price.cooldown);
	}

	const slave = App.Religion.makeRealmSlave(realmId);
	if (!slave) { return { ok: false, msg: "门开了，但那边没人应。" }; }
	App.Religion.enqueueSlave(slave);
	const cn = (typeof RaceProfile !== "undefined" && RaceProfile.titleOf) ? RaceProfile.titleOf(slave) : realm.name;
	const textId = "realm." + realmId + "." + (realmId === "heaven" ? "recognition" : "buy") + ".L1.1";
	const body = (typeof ReligionText !== "undefined")
		? ReligionText(textId, { name: slave.slaveName, pr: getPronouns(slave) }, "")
		: "";
	const msg = `【${realm.name}】${cn} ${slave.slaveName} 跟你回来了。` + (body ? " " + body : "");
	return { ok: true, msg: msg, slave: slave };
};

/** 页面本体 */
App.Religion.realmsPage = function (refresh) {
	const frag = new DocumentFragment();
	App.UI.DOM.appendNewElement("h2", frag, "神域");
	App.UI.DOM.appendNewElement("p", frag,
		"三个地方，三种拿法。地狱收血与钱，堕落神域收变态度，天国谁的都不收——它只收你的记录。");

	const rows = App.Religion.realmsOverview();

	/* —— 神域外交：三族两两之间的关系 —— */
	if (typeof App.Religion.realmDiplomacy === "function") {
		const NAME = { hell: "地狱", heaven: "天国", fallen: "堕落神域" };
		App.UI.DOM.appendNewElement("h2", frag, "神域外交");
		App.UI.DOM.appendNewElement("p", frag, "三族两两之间的关系（−100 死敌 … +100 同盟）：底子＋你与两方的好感差（每 4 点差 = 1 点），实时计算。", "note");
		for (const d of App.Religion.realmDiplomacy()) {
			const line = document.createElement("p");
			line.append(App.UI.DOM.makeElement("b", NAME[d.a] + " ↔ " + NAME[d.b] + "　"));
			line.append(`关系 ${d.value > 0 ? "+" : ""}${d.value}（${d.label}）　`);
			App.UI.DOM.appendNewElement("span", line, d.why, "note");
			frag.append(line);
		}
	}

	for (const row of rows) {
		const box = document.createElement("div");
		box.style.margin = "0 0 12px 0";
		const head = document.createElement("p");
		head.append(App.UI.DOM.makeElement("b", row.name + "　"));
		head.append(App.UI.DOM.makeElement("span", `好感 ${row.rep}/100　`));
		const sellTag = ["只给认可", "可交易"][row.sellable ? 1 : 0];
		head.append(App.UI.DOM.makeElement("span", sellTag, "note"));
		box.append(head);
		App.UI.DOM.appendNewElement("p", box, row.cn, "note");

		const ready = App.Religion.realmReady(row.id);
		if (!ready.ok) {
			App.UI.DOM.appendNewElement("p", box, "🔒 " + ready.reason, "note");
		} else {
			const price = App.Religion.SUMMON[row.id];
			const priceLine = (row.id === "hell")
				? `代价：${cashFormat(price.cash)} + 血腥度 ${price.blood}`
				: (row.id === "fallen")
					? `代价：${cashFormat(price.cash)} + 变态度 ${price.kink}`
					: `代价：天国好感 ${price.rep}（不收钱）`;
			App.UI.DOM.appendNewElement("p", box, priceLine, "note");
			const btn = document.createElement("p");
			const buyLabel = ["买下一只", "求见（一周一次）"][row.id === "heaven" ? 1 : 0];
			btn.append(App.UI.DOM.link(
				buyLabel,
				() => {
					const res = App.Religion.summon(row.id);
					if (typeof refresh === "function") { refresh(); }
					return res.ok
						? `${res.msg}　→ ${App.UI.DOM.passageLink("办理入队", "Bulk Slave Intro", () => {})}`
						: `失败：${res.msg}`;
				}
			));
			box.append(btn);
		}
		if (typeof App.Religion.renderShop === "function") {
			box.append(App.Religion.renderShop(row.id, refresh));
		}
		frag.append(box);
	}
	return frag;
};
