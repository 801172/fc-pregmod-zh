App.Events.RESSPenitent = class RESSPenitent extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canStand,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.clothes === "一件忏悔修女袍",
				s => s.devotion >= -20 && s.devotion <= 50
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave);
		node.appendChild(artDiv);

		let r = [];
		r.push(`随着`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`来到您面前接受例行检查时，很明显${his}的忏悔服正在起效。${He}动作极其小心，拼命想要尽量减少`);
		if (eventSlave.pregKnown === 1 && eventSlave.belly >= 1500) {
			r.push(`会摩擦不适，尤其是在${his}日渐隆起的孕肚上。`);
		} else {
			r.push(`chafing.`);
		}
		r.push(`${He}似乎完全专注于服从：持续的不适往往会产生一种效果，迫使奴隶调动${his}所有心智能力来避免疼痛。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`对${His}例行问题的回答如此机械而诚实，以至于你临时起意让${His}坦白了。你要求${him}讲述所有${his}轻微违规行为的全部经过，甚至命令${him}向你坦白${his}抗拒的念头。${he}再也无法抵抗，倾泻出一连串关于${his}内心恐惧、希望以及作为性奴对${his}生活的感受。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`要求 ${him} 自我鞭笞`, flagellate),
			(canImpreg(eventSlave, V.PC, !fertKnown(eventSlave)))
				? new App.Events.Result(`在${he}祈祷时让${him}怀上孩子`, babyPray, virginityWarning())
				: new App.Events.Result(),
			(canDoVaginal(eventSlave))
				? new App.Events.Result(`在 ${he} 祈祷时与 ${him} 交配`, fuckPray, (eventSlave.vagina === 0 ? `此选项将夺走${his}的童贞` : null))
				: new App.Events.Result(),
			(canDoAnal(eventSlave))
				? new App.Events.Result(`在${he}祈祷时虐待${him}`, analPray, (eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null))
				: new App.Events.Result(),
		]);

		function flagellate() {
			r = [];
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "no clothing");

			r.push(`你告诉${him}，你将给${him}提供一种赎清${his}深重而令人不安的罪孽的方法。${He}闻言几乎露出希望之色，直到你领着${him}到阳台上，命令${him}脱光衣服，然后递给${him}一段普通的麻绳。${He}已经知道接下来会发生什么，但当${he}服从命令跪下时，${he}崩溃了。${He}卑怯地抽泣着，但你甚至不必下达下一道命令：${he}已经用绳子抽打${his}自己的后背，希望以顺从换取宽恕。你大声数着抽打的次数，数到一下就停下，对${he}抽打${himself}如此之轻表示不满。${He}越来越用力地抽打${himself}，一边尖叫着，一边因疼痛和恐惧而哭泣，而你固执地拒绝说出“二”。当${he}抽得如此之重，以至于${he}流了一点血时，你终于说出了那个可怕的字眼。当你终于对${his}的自虐感到满意时，${he}已筋疲力尽，你抱着瘫软的${his}，`);
			if (V.seePee === 1) {
				r.push(`血迹斑斑，隐约有尿味`);
			} else {
				r.push(`bloody`);
			}
			if (eventSlave.bellyPreg >= 1500) {
				r.push(r.pop() + `, gravid`);
			}
			r.push(`走进淋浴间，清洗${him}，并涂上治疗药，<span class="health dec">尽管${he}仍伤得不轻。</span> ${He}醒来，发现${himself}蜷缩在你的腿上；${he}短暂地僵住，随后<span class="devotion inc">放松下来靠在你的胸前，</span>轻声哭泣。`);
			if (eventSlave.fetish !== "submissive" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "submissive";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">顺从</span>与性满足联系起来。`);
			}
			if ((eventSlave.behavioralFlaw !== "odd") && (random(1, 100) > 50)) {
				eventSlave.behavioralFlaw = "odd";
				r.push(`可怕的经历给${him}留下了<span class="flaw gain">令人不适的神经抽搐。</span>`);
			}
			eventSlave.devotion += 10;
			healthDamage(eventSlave, 10);
			return r;
		}

		function virginityWarning() {
			if (eventSlave.anus === 0 && eventSlave.mpreg === 1) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			} else if (eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function babyPray() {
			r = [];
			r.push(`${eventSlave.slaveName}发现${himself}站在你面前，感觉到你粗鲁地用两根手指抠弄${his}`);
			if (eventSlave.mpreg === 1) {
				r.push(`asspussy.`);
			} else {
				r.push(`小穴。`);
			}
			r.push(`${He} gasps out:`);
			r.push(Spoken(eventSlave, `“哦，${Master}，我的主人、保护者和我孩子的父亲，请宽恕我的罪过，正如你宽恕在我之前沦为奴隶的姐妹们一样。不要计算我违背你规则的过失，而要数算我子宫的泪水。不要记住我的不义，而要记住我愿为你孕育子嗣的心意。我渴望侍奉你的`));
			if (V.PC.vagina !== -1) {
				r.push(`futa`);
			}
			r.push(Spoken(eventSlave, `阴茎，并恳求你使用我，用你的后代祝福我的身体。我承诺在服侍你的每一天里，都作为你的繁殖奴隶服从你，并一次次地怀孕。"`));
			r.push(`${He} 在 ${he} 感觉到你在 ${his} 背诵到一半时抽回插入的手指时，如释重负地呻吟起来；但等到 ${he} 结束时，你已经把鸡巴捅进 ${his} 等待`);
			if (eventSlave.mpreg === 1) {
				r.push(`asshole`);
			} else {
				r.push(`pussy`);
			}
			r.push(`并且快要赐给 ${him} 一注精液了。${He} <span class="devotion inc">尽${his}最大努力</span>放松并继续，`, Spoken(eventSlave, `"Oh, ${Master}..."`));
			if (eventSlave.mpreg === 1) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			const outcome = tryKnockMeUp(eventSlave, 100, 2, V.PC);
			if (eventSlave.fetish !== "humiliation" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "humiliation";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">羞辱</span>与性满足联系起来。`);
			} else if (eventSlave.fetish !== "submissive" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "submissive";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">顺从</span>与性满足联系起来。`);
			} else if (eventSlave.fetish !== "pregnancy" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "pregnancy";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经开始把<span class="fetish gain">${!fertKnown(eventSlave) && outcome ? `carrying your children` : `being bred`}</span> with sexual fulfillment.`);
			}
			eventSlave.devotion += 4;
			return r;
		}

		function fuckPray() {
			r = [];
			r.push(`${eventSlave.slaveName} 发现 ${himself} 站在你面前，感觉你粗暴地用两根手指在 ${his} 的阴道里插来插去。${He} 惊呼出：`);
			r.push(Spoken(eventSlave, `"哦 ${Master}，主人和保护者，原谅我的罪孽，就像你之前原谅我之前那些在奴隶制下受苦的姐妹一样。不要将我的过失算作对你的规则的违背，而是我的服务之泪。不要记得我的罪行，但记得我愿意被你强奸的意愿。我渴望为你服务`));
			if (V.PC.dick === 0) {
				r.push(Spoken(eventSlave, `pussy,`));
			} else {
				if (V.PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(Spoken(eventSlave, `dick,`));
			}
			r.push(Spoken(eventSlave, `并乞求你使用我，将你的居所安置在我的`));
			if (eventSlave.vagina === 0) {
				r.push(Spoken(eventSlave, `virgin folds.`));
			} else {
				r.push(Spoken(eventSlave, `feminine slit.`));
			}
			r.push(Spoken(eventSlave, `我承诺在服侍的日子里，作为你的阴道奴隶完全服从你。"`));
			r.push(`当 ${he} 感觉到你在 ${his} 背诵到一半时抽回插入的手指，${He} 如释重负地呻吟起来；但等到 ${he} 结束时，你已经塞入`);
			if (V.PC.dick === 0) {
				r.push(`a strap-on`);
			} else {
				r.push(`your dick`);
			}
			r.push(`捅进 ${his} 等待中的小穴。${He} <span class="devotion inc">尽${his}最大努力</span>放松并继续，`, Spoken(eventSlave, `"Oh ${Master}..."`));
			r.push(VCheck.Vaginal(eventSlave, 1));
			if (eventSlave.fetish !== "humiliation" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "humiliation";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">羞辱</span>与性满足联系起来。`);
			} else if (eventSlave.fetish !== "submissive" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "submissive";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">顺从</span>与性满足联系起来。`);
			}
			eventSlave.devotion += 4;
			return r;
		}

		function analPray() {
			r = [];
			r.push(`${eventSlave.slaveName}发现${himself}站在你面前，感觉到你用两根手指粗暴地探弄${his}的屁股。${He}倒吸一口气说：`);
			r.push(Spoken(eventSlave, `"哦 ${Master}，主人和保护者，宽恕我的罪孽，就像你宽恕我之前在奴隶制中的姐妹们一样。不要计算我对你的规则的违犯，而是计算我的肛交服务的泪水。请记住我的罪行，而不是我的愿意被你肛交的意愿。我渴望为你`));
			if (V.PC.dick === 0) {
				r.push(Spoken(eventSlave, `pussy,`));
			} else {
				if (V.PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(Spoken(eventSlave, `dick,`));
			}
			r.push(Spoken(eventSlave, `并恳求你使用我，让我成为你住所的肛门。我承诺在服侍你的每一天里，都作为你的肛交妓女服从你。"`));
			r.push(`当 ${he} 感觉到你在 ${his} 背诵到一半时抽回插入的手指，${He} 如释重负地呻吟起来；但等到 ${he} 结束时，你已经塞入`);
			if (V.PC.dick === 0) {
				r.push(`a strap-on`);
			} else {
				r.push(`your dick`);
			}
			r.push(`捅进 ${his} 松弛的屁股。${He} <span class="devotion inc">尽${his}最大努力</span>放松并继续，`, Spoken(eventSlave, `"Oh ${Master}..."`));
			r.push(VCheck.Anal(eventSlave, 1));
			if (eventSlave.fetish !== "humiliation" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "humiliation";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">羞辱</span>与性满足联系起来。`);
			} else if (eventSlave.fetish !== "submissive" && fetishChangeChance(eventSlave) > random(1, 100)) {
				eventSlave.fetish = "submissive";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				r.push(`${He}已经将<span class="fetish gain">顺从</span>与性满足联系起来。`);
			}
			eventSlave.devotion += 4;
			return r;
		}
	}
};
