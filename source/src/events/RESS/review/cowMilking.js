App.Events.RESSCowMilking = class RESSCowMilking extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.lactation > 0,
				s => s.boobs > 800,
				s => s.nipples !== "fuckable",
				s => s.devotion > 20,
				s => s.trust > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		const r = new SpacedTextAccumulator(node);
		r.push(
			`处理完一件小事后，你正返回办公室，途中遇到`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`, 前往顶层公寓的挤奶工。`);
		if (eventSlave.assignment === Job.MILKED) {
			r.push(`虽然当人牛是${his}的职责，但当${he}没有被挤奶、喂食或忙于其他事情时，${he}可以随${he}的心意四处活动，而${he}当时一定在别处。`);
		} else {
			r.push(`${He}没有被安排做全职人牛，因为${his}的主要精力放在${eventSlave.assignment}上，但${he}仍然必须定期去挤奶器那里。`);
		}
		r.push(`无论如何，${he}显然急需一次milking。${He}正匆忙地和${his}一起行动。`);
		if (eventSlave.boobs > 4000) {
			r.push(`absurd`);
		} else {
			r.push(`heavy`);
		}
		r.push(`双臂拢住乳房，拼命遮挡，以免走路时晃动带来的不适。`);
		r.toParagraph();

		if (canSee(eventSlave)) {
			r.push(`Seeing`);
		} else {
			r.push(`Noticing`);
		}
		r.push(`你，${he}突然停下，然后皱眉，因为${his}充满乳汁的乳房停止了晃动。`);
		if (!canTalk(eventSlave)) {
			r.push(`${He}做了一个顺从的问候手势，随后犹豫起来，可爱地用${his}的上牙咬住${his}的下唇。接着${he}礼貌地问你是否愿意给${him}挤奶。`);
		} else {
			r.push(
				Spoken(eventSlave, `"Hi ${Master},"`),
				`${he} ${say}s 致意，随后犹豫了一下，可爱地把${his}的下唇收在${his}的上牙后面。`,
				Spoken(eventSlave, `“呃，你能帮我挤奶吗？”`)
			);
		}
		if (eventSlave.fetish === "boobs") {
			r.push(`这个毫无顾忌地痴迷于乳房的奶牛很少错过请求乳房性交或任何类似事情的机会。像让你从 ${his} 的乳头中挤出 ${milkFlavor(eventSlave)} 的牛奶这样亲密的事情肯定符合要求。`);
		} else {
			r.push(`${He}并不是特别迷恋胸部，但对${him}来说，挤奶仍然是一项情感上非常重要的活动；持续泌乳的神经化学效应非常强烈。${He}如此忠于你，以至于${he}可能认为这是一个令人安心的亲密行为。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Treat ${him} right`, right),
			new App.Events.Result(`把${him}当作奶牛对待`, cow, virginityWarning())
		]);

		function right() {
			const r = new SpacedTextAccumulator();
			r.push(`你安抚地拍了一下${him}的臀部，并告诉${him}你很乐意。你朝有挤奶器的实用区走去，${he}急切地跟在你身后，`);
			if (eventSlave.fetish === "boobs") {
				r.push(`非常乐意让你触摸${his}最喜欢的${his}身体部位。`);
			} else {
				r.push(`很高兴你愿意为${him}做这件事，并且非常准备好缓解${his}乳房的压力。`);
			}
			r.push(`令${his}惊讶的是，你坐到凳子上，把${him}拉到你的腿上，而不是让${him}坐在挤奶机前。你伸手到身后，把一个宽口桶递给腿上的${SlaveTitle(eventSlave)}，并让${him}拿好。`);
			if (eventSlave.belly >= 5000) {
				r.push(`在 ${his} 胸部之下，尽 ${he} 所能，鉴于 ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(belly);
				}
				r.push(`腹部。`);
			} else {
				r.push(`on ${his} 膝上。`);
			}
			r.push(`然后你伸手绕过 ${him}，握住 ${his}`);
			if (eventSlave.boobs > 6000) {
				r.push(`gargantuan`);
			} else if (eventSlave.boobs > 2000) {
				r.push(`huge`);
			} else {
				r.push(`heavy`);
			}
			r.push(`你手中有乳头。${He}惊呼起来，${he}意识到你打算怎么这么做，调整了桶的位置，使其同时位于${his}两个乳头下方。`);
			r.toParagraph();

			r.push(`${He}本能地期待着挤奶器通常带来的有节奏的拉扯，但${he}得到的却是有条不紊地同时按摩${his}的双乳。它们大得一只手都握不住，于是你一点一点地揉按，确保${his}的乳房没有任何一处被遗漏。这样过了片刻，${His}的乳头开始不需外力就涌出${milkFlavor(eventSlave)}乳汁，${he}如释重负又满足地呻吟起来，因为${he}感到${his}的乳房开始排空，并享受着按摩的感觉。`);
			if (eventSlave.fetish === "boobs") {
				r.push(`${He} 在第一次喷出 ${milkFlavor(eventSlave)}milk 后不久就会强烈地达到高潮，产生特别浓稠的喷射。`);
			}
			r.push(`当你满意后，将你的手移动到${his}乳头，并像牛一样挤出${him}的奶，挤出${milkFlavor(eventSlave)}奶的最后几滴来自${him}`);
			if (eventSlave.fetish === "boobs") {
				r.push(`并引发一连串战栗的余震。`);
			} else {
				r.push(`并让 ${him} 意外达到高潮。`);
			}
			r.push(`当${he}结束后，${he}依偎着你向后靠了片刻，才把奶桶放下，这是一种无言的表现，体现出<span class="trust inc">极大的信任。</span> 你愿意亲自为${him}挤奶，这对${him}来说意义重大。`);
			eventSlave.trust += 4;
			seX(eventSlave, "mammary", V.PC, "penetrative");
			eventSlave.lactationDuration = 2;
			eventSlave.boobs -= eventSlave.boobsMilk;
			eventSlave.boobsMilk = 0;
			r.toParagraph();
			return r.container();
		}

		function cow() {
			const hands = hasBothArms(eventSlave) ? "hands" : "hand";
			const r = new SpacedTextAccumulator();
			r.push(`你问${him}，${he}是否真的想被当作奶牛对待。${He}有些迟疑地点了点头，察觉到某种危险，却又不太知道还能怎么做。你把${him}带到顶层公寓的杂物区，那里放着挤奶器，但当${he}走向其中一台时，你拦住了${him}。相反，你`);
			if (eventSlave.belly >= 300000) {
				r.push(`把${him}拉过${his} ${belly}的腹部，${his}的乳房垂在${his}下方`);
				if (eventSlave.boobs > 5000) {
					r.addToLast(`，那两团女性肉体几乎垂到地面`);
				}
				r.addToLast(`.`);
			} else {
				r.push(`取来一对矮凳，让 ${him} 跪在一张上，把 ${his} ${hands} 放到另一张上，这样 ${he} 的`);
				if (hasAllLimbs(eventSlave)) {
					r.push(`on all fours`);
				} else {
					r.push(`bent over`);
				}
				r.push(`${his} 的乳房垂在 ${him} 下方`);
				if (eventSlave.boobs > 5000) {
					r.addToLast(`，那两团女性肉体几乎垂到地面`);
				}
				r.addToLast(`.`);
			}
			r.toParagraph();

			r.push(`你把桶荡到${his}的乳头下方，用手给${him}挤奶，仿佛${he}是一头奶牛。这并不完全是${he}所设想的，但你的双手覆在${his}的乳头上，拉扯着${milkFlavor(eventSlave)}的奶水从${him}中涌出、落入下方的桶里，那种感觉`);
			if (eventSlave.fetish === "boobs") {
				r.push(`让 ${him} 非常接近高潮。`);
			} else {
				r.push(`eventually relaxes ${him}.`);
			}
			r.push(`看到这一幕，你像是自言自语般出声寻思：既然这里除了你和一头奶牛之外再无他人，稍微来点农场兽交也无妨。你占有欲十足地抚摸着奶牛的后躯，挑衅般地用手指${him}，然后决定`);
			if (canDoVaginal(eventSlave) && V.PC.dick !== 0) {
				r.push(`一点小牛的阴道。你绕到 ${him} 身后，用力地插入 ${him}，以至于 ${milkFlavor(eventSlave)} 仍挂在 ${his} 疼痛的乳头上滴落的牛奶被震落到下方的桶里。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
				r.push(`当你结束时，你走开，留下你的精液从 ${his} 的阴道流出，顺着 ${his} 的大腿流下，`);
			} else if (canDoAnal(eventSlave) && V.PC.dick !== 0) {
				r.push(`一些奶牛的屁股。你走到${him}的背后，用力地从后面插入${his}，让${milkFlavor(eventSlave)}牛奶滴落在${his}疼痛的乳头上，滴入下方的桶中。`);
				r.push(VCheck.Anal(eventSlave, 1));
				r.push(`当你完成后，你走开，留下精液从${his}张开的肛门滴出，`);
			} else {
				r.push(`一点牛舌般的舔弄。`);
				if (V.PC.vagina !== -1) {
					r.push(`你站起来，将阴部摩擦在牛翻转的嘴上，用力顶着${his}的脸，直到那些仍黏附在${his}肿胀乳头上的${milkFlavor(eventSlave)}牛奶滴落进下方的桶里。`);
					if (V.PC.dick !== 0) {
						r.push(`当你快要到达时，你会抽离，然后将你的阴茎插入到${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`} instead.`);
					}
					r.push(`完事后，你退开，留下${his}满脸沾满女性的爱液`);
					if (V.PC.dick !== 0) {
						r.push(`而且 ${his} 的嘴里满是你的精液`);
					}
					r.addToLast(`,`);
				} else { // do nothing
				}
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			r.push(`并问${him}奶牛怎么叫。“嗯，哞？”${he}小声回答道，`);
			r.push(`<span class="devotion inc">顺从</span>的声音。`);
			eventSlave.devotion += 4;
			seX(eventSlave, "mammary", V.PC, "penetrative");
			eventSlave.lactationDuration = 2;
			eventSlave.boobs -= eventSlave.boobsMilk;
			eventSlave.boobsMilk = 0;
			r.toParagraph();
			return r.container();
		}

		function virginityWarning() {
			if (V.PC.dick !== 0) {
				if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
					return `此选项将夺走${his}的童贞`;
				} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
			}
		}
	}
};
