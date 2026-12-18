App.Events.RESSExtremeAphrodisiacs = class RESSExtremeAphrodisiacs extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.aphrodisiacs > 1 || s.inflationType === "aphrodisiac",
				s => s.rules.speech === "restrictive",
				s => s.rules.release.master === 1,
				s => App.Utils.releaseRestricted(s)
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`当你准备就寝时，`,
			contextualIntro(PC, eventSlave, true)
		);
		if (!canWalk(eventSlave)) {
			r.push(`crawls`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			r.push(`totters`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`waddles`);
		} else {
			r.push(`walks`);
		}
		r.push(`走进你的卧室。由于 ${he} 不被允许提问，${he} 什么也没说，但 ${his} 来这里的原因再明显不过。${He} 服用了达到医学上危险剂量的催情药，${he} 正喘着气，${he}`);
		if (eventSlave.heels === 1 && shoeHeelCategory(eventSlave) === 0) {
			r.push(`kneels`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			r.push(`teeters`);
		} else {
			r.push(`stands`);
		}
		r.push(`那里。${His} 的乳头是`);
		if (eventSlave.nipples !== "fuckable") {
			r.push(`hard,`);
		} else {
			r.push(`swollen shut,`);
		}
		r.push(`${his} 上有明显的水光`);
		if (V.seeRace === 1) {
			r.push(`${eventSlave.race}`);
		}
		if (eventSlave.vagina !== -1) {
			r.push(`pussylips.`);
		} else if (eventSlave.dick !== 0) {
			r.push(`dickhead.`);
		} else {
			r.push(`小小的前穴。`);
		}
		r.push(`对于${him}来说，自慰也是违反规则的，所以${he}显然决定来找你而不是违反规则。无论如何，${he}都无法像这样入睡。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`发发慈悲，给${him}一点解脱`, relief),
			new App.Events.Result(`看看你能多粗暴，还能让 ${him} 达到高潮`, rough),
			new App.Events.Result(`Send ${him} away`, away)
		]);

		function relief() {
			eventSlave.devotion += 4;
			return `你坐在床边，把 ${him} 拉下来坐到你的腿上。这样一来，你就可以一边温柔地操着 ${him}，一边用手让 ${him} 一次又一次高潮。${He} 只会得到几个小时的缓解，但 ${he} <span class="devotion inc">泪眼婆娑地满心感激</span>。`;
		}

		function rough() {
			const r = new SpacedTextAccumulator();
			r.push(`你给 ${he} 用的春药剂量会让 ${him} 几乎对任何东西都能高潮。你花几分钟玩弄 ${his} 的乳头，熟练地让 ${him} 在高潮边缘徘徊，${he} 几乎因不适而颤抖。${He} 绝望至极，以至于当你命令 ${him} 去时，${he} 如释重负地抽泣起来`);
			if (eventSlave.heels === 1 && shoeHeelCategory(eventSlave) === 0) {
				r.push(`kneel`);
			} else if (shoeHeelCategory(eventSlave) > 1) {
				r.push(`totter up`);
			} else {
				r.push(`stand`);
			}
			if (eventSlave.belly >= 5000) {
				r.push(`${belly} belly`);
			}
			r.push(`抵在墙上，分开 ${his} 的臀瓣。一点唾液，然后`);
			if (V.PC.vagina !== -1) {
				r.push(`一点你自己的淫水，由两根手指沾上，还有`);
			}
			if (V.PC.dick === 0) {
				r.push(`你震动的穿戴式假阳具`);
			} else {
				r.push(`your dick`);
			}
			r.push(`插入 ${his} 主动献上的屁股。这个姿势对 ${him} 来说很不舒服，你也不温柔，但 ${he} 还是高潮了。到了夜晚结束时，${his} 的屁眼疼得如此厉害，以至于 ${he}`);
			if (eventSlave.belly >= 5000) {
				r.push(`lies on ${his} side`);
			} else {
				r.push(`趴在${his}的肚子上`);
			}
			r.push(`${he}一有机会就如此。${His}的顺从<span class="devotion inc">已增加。</span>`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		function away() {
			eventSlave.devotion -= 5;
			return `${He}带着难以掩饰的失望离开，面临着在偷偷摸摸、违反规则的自慰和无眠之夜之间做出选择。${His}对你的 <span class="devotion dec">已经减少了。</span>`;
		}
	}
};
