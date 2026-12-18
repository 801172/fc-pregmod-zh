App.Events.PStripClubAftermath = class PStripClubAftermath extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	get eventName() {
		return "Strip Club Aftermath";
	}

	execute(node) {
		let r = [];
		let contractCost = 1000;
		/** @type {number} */
		let cost;
		const slave = GenerateNewSlave(null, {
			minAge: V.minimumSlaveAge, maxAge: 42, disableDisability: 1, race: "nonslave"
		});

		if (V.eventResults.strip === 1) {
			slave.origin = "$He 作为奴隶被 $himself 奉献给你，以逃避自由妓女艰难的生活。";
			slave.career = "a prostitute";
			slave.devotion = 20;
			slave.trust = 5;
			setHealth(slave, jsRandom(-90, 10), undefined, undefined, undefined, 40);
			slave.anus = 2;
			if (slave.dick === 0) {
				slave.vagina = 2;
				slave.skill.vaginal = 15;
			}
			slave.skill.oral = 15;
			slave.skill.penetrative = 15;
			slave.skill.anal = 15;
			slave.skill.whoring = 15;
			slave.addict = 2;
			cost = slaveCost(slave);
		} else if (V.eventResults.strip === 2) {
			slave.origin = "$He 把 $himself 献给了你，对你处理 $his 就业状况的方式印象深刻。";
			slave.career = "a prostitute";
			slave.devotion = 45;
			slave.trust = 25;
			setHealth(slave, 20, undefined, undefined, undefined, 20);
			if (slave.face < 15) {
				slave.face = random(15, 65);
			}
			slave.anus = 2;
			if (slave.dick === 0) {
				slave.vagina = 2;
				slave.skill.vaginal = 35;
				slave.skill.penetrative = 15;
			} else {
				slave.skill.penetrative = 35;
			}
			slave.skill.oral = 35;
			slave.skill.anal = 35;
			slave.skill.whoring = 35;
			slave.boobs += 600;
			slave.boobsImplant = 600;
			slave.boobsImplantType = "string";
			slave.piercing.lips.weight = 1;
			slave.piercing.ear.weight = 1;
			slave.piercing.nose.weight = 1;
			slave.piercing.eyebrow.weight = 1;
			slave.piercing.navel.weight = 1;
			slave.piercing.nipple.weight = 1;
			slave.piercing.genitals.weight = 1;
			slave.hStyle = "strip";
			cost = slaveCost(slave);
		}
		const {
			He,
			he, his, him, himself, girl
		} = getPronouns(slave);
		const {
			HeU,
			himU, hisU, heU, girlU, womanU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		const {say} = getEnunciation(slave);

		if (V.eventResults.strip === 1) {
			r.push(`有一天，你路过那家已经关门的脱衣舞俱乐部所在的商业铺面。现在它挂牌成了按摩院，但真正提供的货色显而易见。你能看到一个神情无聊、半裸的按摩师在给客人揉按，但后屋传来有人激烈做爱的声音，而价目表上列出的孔洞比按摩项目还多。`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你路过时，一个面容疲惫、穿着破洞牛仔裤和破烂上衣的站街女向你提供${himself}。${He}正说着${his}笨拙的搭讪说到一半，${he}便骂了一声，冲过来跪在你脚边。当${he}这么做时，${he}尖叫道，`);
			r.push(Spoken(slave, `"你拥有这座弧形建筑！你——你当初在旧地方关闭时曾提出要奴役我们这些脱衣舞女！请、请让我接受吧！对不起，我之前没有早点接受。对不起。我什么都愿意做！求你了！"`));
			App.Events.addParagraph(node, r);
			r = [];
			r.push(App.UI.DOM.makeElement("span", `奴役${him}将花费${cashFormat(contractCost)}。${((cost - contractCost) > 0) ? ` Alternatively, you could sell ${him}, bringing in ${cashFormat(cost - contractCost)}.` : ``}`, "note"));
			App.Events.addParagraph(node, r);
			r = [];
			r.push(App.Desc.longSlave(slave));
		} else if (V.eventResults.strip === 2) {
			r.push(`有一天，你路过那家已关闭的脱衣舞俱乐部所在的商业场所。现在它被宣传为按摩院，确实，你能看到几位看起来手法熟练、衣着得体的按摩师正在接待客人。旧式体面中唯一的破绽是那块详细标价的漂亮招牌，上面不仅列出了各种按摩，还列出了按摩师的手、胸部、嘴，`);
			if (V.seeDicks !== 100) {
				r.push(`pussies,`);
			}
			r.push(`and anuses.`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你路过时，一个穿着迷人俱乐部${girl}服装的漂亮站街女悄悄凑到你身边。${He}正说到${his}第一句调情搭讪的一半，${he}才认出你。${He}倒吸一口气，${say}说道，`);
			r.push(Spoken(slave, `"你拥有这座生态建筑！${(V.PC.title !== 0) ? `Sir` : `Ma'am`}, I was a stripper here! Thank you so much for helping us. That money set most of us up pretty well."`));
			r.push(`${He} hefts ${his} 胸口。`);
			r.push(Spoken(slave, `"It bought me new boobs, that's for sure. So, um,"`));
			r.push(`${he} bites ${his} lip in indecision,`);
			r.push(Spoken(slave, `"I hear —"`));
			r.push(`${he} 犹豫了一下，然后话一下子涌了出来。`);
			r.push(Spoken(slave, `"I hear your ${girl}s do really well. I've seen them, they look good. Can I come?"`));
			r.push(`你挑起一边眉毛，正要问是否 ${he} knows what that means.`);
			r.push(Spoken(slave, `"Yep,"`));
			r.push(`${he} interrupts.`);
			r.push(Spoken(slave, `"I'll be your sex slave."`));
			App.Events.addParagraph(node, r);
			r = [];
			r.push(App.UI.DOM.makeElement("span", `Enslaving ${him} will cost ${cashFormat(contractCost)}.${((cost - contractCost) > 0) ? ` Alternatively, you could sell ${him}, bringing in ${cashFormat(cost - contractCost)}.` : ``}`, "note"));
			App.Events.addParagraph(node, r);
			r = [];
			r.push(App.Desc.longSlave(slave));
		} else {
			r.push(`One day, you walk by the commercial space where the strip club that closed was located. The ${girlU}s you set up in cheap housing tried to run the place as a worker-owned strip bar for a while, but as you suspected, they were obliged to start whoring in short order. With the price of sex driven so low by slave competition, there's hardly any profit in bodies patrons can't even touch. The ${girlU}些人如今或许已经成了妓女，但她们仍然是自由人，而且活了下来。`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你经过时，一个漂亮的染金发女郎跑了出来。 "Hey," ${heU} calls, "you'你是主人！是你给我们安排了这个地方！”你问${himU}他们如何're doing. "Well," ${heU} says, smiling ruefully, "turning tricks ain't easy, you know. But we get by. Those rooms you set up for us are nice and cheap, even if we're packed in there like`);
			if (heU === "he") {
				r.push(`fraternity boys."`);
			} else {
				r.push(`sorority girls."`);
			}
			r.push(`${HeU} winks. "嘿，我想你还没操过一个自由的 ${womanU} lately? 我请你做一次生态建筑导览，免费，算我的一点心意。"`);
		}

		App.Events.addParagraph(node, r);

		const responses = [];
		if (V.eventResults.strip !== 3) {
			if (V.cash >= contractCost) {
				responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
			} else {
				responses.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}.`));
			}
			if ((cost - contractCost) > 0) {
				responses.push(new App.Events.Result(`Sell ${him}`, sell));
			}
		} else {
			responses.push(new App.Events.Result(`Take an Arcology Tour`, tour));
			responses.push(new App.Events.Result(`Politely decline`, decline));
		}

		App.Events.addResponses(node, responses);

		/** @returns {DocumentFragment} */
		function enslave() {
			const el = new DocumentFragment();
			const r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			if (V.eventResults.strip === 1) {
				r.push(`${He} 感激地抽泣着，生物识别扫描仪一丝不苟地记录着 ${his} every particular as belonging not to a person but to a piece of human property. The medical scan discloses that ${his} aphrodisiac addiction is very new: ${he} 如果你决定停止继续给药，大概很快就能戒掉这个瘾。`);
			} else {
				r.push(`${He} 面带感激地微笑，同时生物识别扫描仪一丝不苟地记录 ${his} 每一处细节都不属于一个人，而属于一件人类财产。 ${He}'已经见识过自由之城的生活，并且 ${he} 似乎得出了结论：在顶层公寓当奴隶比在下层当自由妓女更好。`);
			}
			App.Events.addParagraph(el, r);
			el.append(App.UI.newSlaveIntro(slave));
			return el;
		}

		/** @returns {DocumentFragment} */
		function sell() {
			const el = new DocumentFragment();
			const r = [];
			cashX((cost - contractCost), "slaveTransfer", slave);
			if (V.eventResults.strip === 1) {
				// wants to get out of poverty and starvation
				r.push(`${He} sobs with gratitude as you lead ${him} to your penthouse. ${He} 当买家的代理人前来完成交易时，露出担忧的神色，但 ${he} 保持沉默，交易和平完成。`);
				// TODO: suggested variation: violent/uncooperative transaction
			} else {
				// expects to become your sex slave
				r.push(`${He} smiles with gratitude as you lead ${him} to your penthouse. Before ${he} 知道正在发生什么，买家的代理人已经 ${him} 被制服了，交易很快完成。`);
			}
			App.Events.addParagraph(el, r);
			return el;
		}

		/** @returns {DocumentFragment} */
		function tour() {
			const el = new DocumentFragment();
			const r = [];
			r.push(`The cubicle ${heU} 带你回到一间虽小但干净整洁的屋子。 ${HeU} 在你脸颊上亲了一下。 "那不是生态建筑参观的一部分。抱歉。真正的参观现在开始。"`);
			if (V.PC.dick !== 0) {
				r.push(`${HeU} 一边脱着衣服，一边把你吸得完全勃起 ${hisU} skimpy clothing${(V.PC.vagina !== -1) ? `，对你的小穴发出赞赏的咯咯笑声，并用${hisU}的双手百般抚弄它` : ``}. 然后 ${heU} turns around and slides you into ${hisU}`);
				if (heU === "he") {
					r.push(`ass`);
				} else {
					r.push(`pussy`);
				}
				r.push(`with the ease of long practice. After a good long standing fuck, ${heU} begs you to "finish the tour" in ${hisU} ass and then "pay the tour guide" by coming in ${hisU} 嘴。`);
			} else {
				r.push(`${HeU} giggles. "像您这样的女士，参观会有些不同，夫人。这里，" ${heU} 说道，随后开始与你热吻，把你按回长椅上。 ${HeU} 以一系列巧妙的体位，用娴熟的口交侍奉你的小穴，将每一处 ${hisU} 身体部位依次呈现在你面前，供你抚摸、揉捏，并用手指插入。`);
			}
			r.push(`Afterward, as ${heU}'急忙穿回${hisU}的衣服，${heU}说：“我们'已经拿到你付钱布置那些房间的钱, <span class="yellowgreen">here it is.</span> And we'得相当不错，所以我们可以多用一点工作空间。我们'd like the vacant space next door. We'如果你……，我就会为它配备家具'll let us have it?" <span class="green">${V.arcologies[0].name}'s prosperity has increased.</span>`);
			App.Events.addParagraph(el, r);
			V.arcologies[0].prosperity += 2;
			cashX(500, "event");
			return el;
		}

		/** @returns {DocumentFragment} */
		function decline() {
			const el = new DocumentFragment();
			const r = [];
			r.push(`"Aw," ${heU} says, "you'真没意思。好吧，总之，我们'已经拿到你付钱布置那些房间的钱, <span class="yellowgreen">here it is.</span> And we'得相当不错，所以我们可以多用一点工作空间。我们'd like the vacant space next door. We'如果你……，我就会为它配备家具'll let us have it?" <span class="green">${V.arcologies[0].name}'s prosperity has increased.</span>`);
			App.Events.addParagraph(el, r);
			V.arcologies[0].prosperity += 2;
			cashX(500, "event");
			return el;
		}
	}
};
