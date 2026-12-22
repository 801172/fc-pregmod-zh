/**
 * Retired citizens —— 修正版
 *
 * 相对原版（source/src/npc/retiredCitizens.js）的改动：
 *  1. 场景文本全部重写为中文单语，不再出现中英混排；玩家一律用「你」（中文不需要玩家代词）
 *  2. 退休者代词只取一次（p.he / p.his），避免同一句里 {his} 同时指两个人的错乱
 *  3. 送礼改走 cashX(-100, "event")，进周报预算账；不再直接 V.cash -=
 *  4. 每周每位退休者只能互动一次（原来 lastVisit 字段写了从不读，且可无限刷好感）
 *  5. 好感度真正起作用：≥20 才解锁「共度一夜」，≥60 场景文本升级
 *  6. 点完链接就地刷新「探访次数 / 好感度」那一行，不用退出去重进
 *  7. 年龄统一用 actualAge（FC 的奴隶没有 age 字段）；种族走 skinRaceCn
 *  8. V.arcologies 未初始化时不再崩（备用文案）
 *
 * 用法：整段替换 source/src/npc/retiredCitizens.js，然后重新编译。
 */
App.RetiredCitizens = {
	giftCost: 100,
	maxRecords: 40,
	minAffectionForIntimacy: 20,
	minAffectionForClose: 60,

	list() {
		if (!Array.isArray(V.retiredCitizens)) {
			V.retiredCitizens = [];
		}
		return V.retiredCitizens;
	},

	/** 在奴隸退休、去向为 citizen 时调用 */
	remember(slave) {
		if (!slave || !slave.ID) {
			return null;
		}
		const list = this.list();
		const existing = list.find(r => r.id === slave.ID);
		if (existing) {
			return existing;
		}
		const rec = {
			id: slave.ID,
			race: (typeof App !== "undefined" && App.Religion && typeof App.Religion.retireRaceOf === "function")
				? App.Religion.retireRaceOf(slave) : "human",
			name: SlaveFullName(slave),
			slave: clone(slave),
			retiredWeek: V.week,
			retiredYear: V.year,
			visits: 0,
			affection: 0,
			lastVisit: -1,
		};
		list.push(rec);
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.registerReturnee === "function") {
			App.Religion.registerReturnee(rec);
		}
		while (list.length > this.maxRecords) {
			list.shift();
		}
		return rec;
	},

	/** 该退休者本周是否还能互动 */
	availableThisWeek(rec) {
		return rec.lastVisit !== V.week;
	},

	/** 占位符替换：{name} 姓名、{she} 她/他、{her} 她的/他的、{She}/{Her} 句首大写 */
	fill(text, rec) {
		const p = getPronouns(rec.slave);
		const map = {
			"{name}": rec.name,
			"{She}": capFirstChar(p.he),
			"{she}": p.he,
			"{Her}": capFirstChar(p.his),
			"{her}": p.his,
		};
		let out = text;
		for (const k in map) {
			out = out.split(k).join(map[k] || "");
		}
		return out;
	},

	/** 记录一周一次的互动并返回场景文本 */
	interact(rec, kind) {
		if (!this.availableThisWeek(rec)) {
			return "这周你已经见过" + rec.name + "了。她还有自己的日子要过，下周再来吧。";
		}
		rec.visits = (rec.visits || 0) + 1;
		rec.lastVisit = V.week;
		let delta = 1;
		if (kind === "gift") {
			delta = 4;
		} else if (kind === "intimate") {
			delta = 6;
		} else if (kind === "leave") {
			delta = 0;
		}
		rec.affection = Math.min(100, (rec.affection || 0) + delta);
		return this.renderScene(rec, kind);
	},

	renderScene(rec, kind) {
		/* 宗教 mod：三族各有自己的退休口径；人类照旧走下面原版场景库 */
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.retireScene === "function") {
			const religScene = App.Religion.retireScene(rec, kind);
			if (religScene) { return religScene; }
		}
		const tiers = this.scenes[kind] || this.scenes.chat;
		let pool = tiers;
		if (Array.isArray(tiers.ruin) && Array.isArray(tiers.close)) {
			if ((rec.affection || 0) >= this.minAffectionForClose) {
				pool = tiers.close;
			} else {
				pool = tiers.ruin;
			}
		}
		if (!pool || !pool.length) {
			return "";
		}
		const text = pool[Math.floor(Math.random() * pool.length)];
		return this.fill(text, rec);
	},

	render() {
		const list = this.list();
		const frag = document.createDocumentFragment();
		App.UI.DOM.appendNewElement("h1", frag, "退休公民", ["center"]);

		const arcName = (V.arcologies && V.arcologies[0] && V.arcologies[0].name) ? V.arcologies[0].name : "这座城市";
		App.UI.DOM.appendNewElement("div", frag, `曾经的奴隶，如今已是${arcName}的公民。她们散居在城里，你仍然找得到她们，也仍然可以花些时间在一起。`, "note");

		if (!list.length) {
			App.UI.DOM.appendNewElement("div", frag, "你目前还没有任何奴隶获得公民身份。");
			return frag;
		}

		for (let i = list.length - 1; i >= 0; i--) {
			frag.append(this.renderRecord(list[i]));
		}
		return frag;
	},

	/** 单条记录卡片：状态行会就地刷新 */
	renderRecord(rec) {
		const s = rec.slave;
		const div = App.UI.DOM.makeElement("div");
		div.classList.add("retired-citizen");

		App.UI.DOM.appendNewElement("h3", div,
			`${rec.name} · ${s.actualAge} · ${skinRaceCn(s.race)}`);

		const stats = App.UI.DOM.appendNewElement("div", div,
			`于第${rec.retiredWeek}周退休 · 探访${rec.visits}次 · 好感度${rec.affection}`
			+ (this.availableThisWeek(rec) ? "" : " · 本周已探访"),
			"note");

		const sceneDiv = App.UI.DOM.appendNewElement("div", div, "", "scene-intro");

		const refresh = () => {
			stats.textContent = `于第${rec.retiredWeek}周退休 · 探访${rec.visits}次 · 好感度${rec.affection}`
				+ (this.availableThisWeek(rec) ? "" : " · 本周已探访");
			App.Utils.scheduleSidebarRefresh();
		};

		const say = (kind) => {
			sceneDiv.textContent = App.RetiredCitizens.interact(rec, kind);
			refresh();
		};

		const links = [];
		links.push(App.UI.DOM.link("聊天", () => say("chat")));
		links.push(App.UI.DOM.link(`赠送礼物（₥${this.giftCost}）`, () => {
			if (!this.availableThisWeek(rec)) {
				sceneDiv.textContent = "这周你已经见过" + rec.name + "了。";
				return;
			}
			if (V.cash < this.giftCost) {
				sceneDiv.textContent = "你手头的钱不够买一份像样的礼物。";
				return;
			}
			cashX(-this.giftCost, "event");
			say("gift");
		}));
		if ((rec.affection || 0) >= this.minAffectionForIntimacy) {
			links.push(App.UI.DOM.link("共度一夜", () => say("intimate")));
		} else {
			links.push(App.UI.DOM.makeElement("span", "共度一夜", ["gray"]));
		}
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.canRecall === "function"
			&& App.Religion.canRecall(rec)) {
			links.push(App.UI.DOM.link("叫她回来", () => {
				const res = App.Religion.recallReturnee(rec);
				sceneDiv.textContent = res.msg;
				if (res.ok) { App.UI.reload(); }
			}));
		} else if (typeof App !== "undefined" && App.Religion && typeof App.Religion.canRecall === "function"
			&& rec.race && rec.race !== "human") {
			links.push(App.UI.DOM.makeElement("span", "叫她回来（好感 60 才行）", ["gray"]));
		}
		links.push(App.UI.DOM.link("道别", () => say("leave")));

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), "indent");
		return div;
	},
};

/** 场景库：中文单语；{name} 姓名、{she}/{her} 退休者本人 */
App.RetiredCitizens.scenes = {
	chat: [
		"{She}在集市拐角撞见你，先是愣了一下，随即笑起来：“还认得我？我现在可是自己掏钱买东西的人了。”{she}把手里的纸袋提起来给你看，里面是几颗便宜的橘子。",
		"你在一家小酒馆里找到{name}。{she}正一个人坐着，面前是一杯没怎么动过的酒。“坐吧，”{she}朝对面的椅子抬了抬下巴，“反正这周剩下的时间是我的。”",
		"{name}正在清扫街道，扫帚停在半空。“这活儿不体面，”{she}说，“但没人替我数日子，也没人替我定规矩。”{she}继续扫，动作比在你那儿时慢了许多，也松弛了许多。",
		"你在旧宅门口遇见{name}。{she}的目光越过你，落在楼上那扇窗上，看了好一会儿才收回来。“我只是路过，”{she}说，“不是来讨什么的。”",
	],
	gift: {
		ruin: [
			"你把一小盒东西递过去。{name}拆开，是一对做工精细的骰子，{she}掂了掂分量，笑了：“你还记得我喜欢这个。”",
			"你把一个钱袋放进{name}手里。{she}掂了掂，没有推回来：“我不会假装不需要，但这份情我记着。”",
		],
		close: [
			"你把礼物递过去时，{name}没有先看东西，而是先看你的脸。“你还是这样，”{she}轻声说，“什么都要亲手交到别人手里才安心。”然后{she}才低头拆开包装。",
			"这一次{name}连盒子都没接，先握住了你的手。“东西我收下，”{she}说，“但下回别带东西了，来就行。”",
		],
	},
	intimate: {
		ruin: [
			"{name}把你拉进屋，门在身后合上。{she}没有急着做什么，只是抵着门框看你，像在确认这件事真的会发生。然后{she}伸手，先是解开你的衣扣，动作慢得几乎像在数。",
			"屋里只点着一盏灯。{name}褪下外衣，背对着你站了一会儿，肩胛的线条在昏光里起伏。“我这副身子你熟，”{she}说，“可今天它是我自己的。”{she}转过身来时，眼睛是亮的。",
			"{she}的呼吸贴在你颈侧，手顺着你的背一路按下去，按到你腰上时停住。“别急，”{she}低声说，声音里带着笑，“今晚没人催。”",
		],
		close: [
			"{name}把你按在床沿，俯身下来时头发扫过你的脸。{she}吻你，吻得很慢，中间停了几次，只是盯着你看，好像要把这一刻存起来。后来{she}的手滑进你的衣料里，指尖凉，掌心是热的。",
			"你们没有开灯。{name}在你耳边说话，说得零碎，一半是笑，一半是喘。{she}的腿缠上来时，你听见自己心跳得很响，而{she}的手正按在你胸口上，像是要确认那声音是真的。",
			"完事之后{name}没有起身，整个人压在你身上，下巴搁在你肩窝里。“別急着走，”{she}说，“天亮前这间屋子归我们俩。”窗外有夜班的人推车经过，声音很远。",
		],
	},
	leave: [
		"你送{name}到门口。{she}回头摆了摆手：“下次来别挑日子，来了就是日子。”",
		"{name}走出几步又停下，没有回头：“我过得不错，真的。你也要过得不错。”然后{she}走进人群里，很快看不见了。",
	],
};
