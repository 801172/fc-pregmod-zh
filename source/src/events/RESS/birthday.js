App.Events.RESSBirthday = class RESSBirthday extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeAge !== 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				s => s.devotion > 50,
				s => s.rules.speech !== "restrictive",
				s => s.birthWeek >= 51,
				s => V.week - s.weekAcquired > 50, // I need a better way to determine a slave has been a slave for a long time outside of the player's ownership.
				s => s.tankBaby === 0
			]
		];
	}

	get weight() {
		return 8;
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`你遇到了`,
			contextualIntro(V.PC, eventSlave, true),
			`在厨房里。${He}面前放着一盘普通的奴隶餐 ${him}，但同时也有一包来自你的性爱装备的热蜡烛。奇怪的是，${he}把一支蜡烛竖在食物里，并试图点燃它。你问${he}在干什么，${he}怯生生地解释道，`,
			Spoken(eventSlave, `“我不知道，${Master}。我当奴隶太久了。我只是`)
		);
		if (canSee(eventSlave)) {
			r.push(Spoken(eventSlave, `saw`));
		} else if (canHear(eventSlave)) {
			r.push(Spoken(eventSlave, `heard`));
		} else {
			r.push(Spoken(eventSlave, `realized`));
		}
		r.push(
			Spoken(eventSlave, `今天日期，这似乎是我该做的事。对不起。"`),
			`它'大概是${his}的生日。显然${he}正在失去对${his}概念的把握。`
		);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}烤个蛋糕`, cake, virginityWarning()),
			new App.Events.Result(`教${him}生日的全新意义`, meaning),
			new App.Events.Result(`因弄出乱子而惩罚${him}`, punish),

		]);

		/** @returns {string[]} */
		function cake() {
			r = [];
			r.push(`你烤了一个简单的蛋糕，同时耐心地讲解生日的意义。${He}慢慢地记起来了，并`);
			if (canSee(eventSlave)) {
				r.push(`反复看着日期显示`);
			} else {
				r.push(`专注地盯着日期，${he} 正把它重复给 ${himself} 听`);
			}
			r.push(`为了将${his}的生日重新植入${his}的脑海。当蛋糕做好后，你迅速在上面撒上糖粉，将一支热蜡烛插在蛋糕中央，然后邀请${him}许个愿，再把蜡烛吹灭。${He}坐在你的腿上，你们两人轮流喂对方吃热乎乎的蛋糕。当蛋糕吃完后，${he}起身去洗碗，而你则转身准备离开。当你离开时，${he}问`);
			if (eventSlave.lips > 70) {
				r.push(`穿过${his}巨大的舔舐嘴唇，`);
			} else if ((eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2)) {
				r.push(`穿过${his}不方便的口腔穿刺，`);
			}
			r.push(Spoken(eventSlave, `"${Master}，我可以告诉你我的愿望是什么吗？"`));
			if (isPlayerReceptive(eventSlave) && canPenetrate(eventSlave)) {
				r.push(
					`你点点头，${he} 闭着 ${his} 的眼睛，阴茎勃起，慢慢转过身来，`,
					Spoken(eventSlave, `"感受你的温暖拥抱我，${Master}。"`)
				);
				if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") {
					r.push(`你把 ${him} 推倒在沙发上，跨坐在 ${him} 身上，让 ${his} 的阴茎贯穿自己，轻柔地骑乘 ${him} 直至高潮。`);
					seX(eventSlave, "penetrative", V.PC, "vaginal");
					tryKnockMeUp(V.PC, 20, 0, eventSlave);
				} else if (V.PC.anus > 0) {
					r.push(`你把 ${him} 推倒在沙发上，跨坐在 ${him} 身上，轻轻将 ${his} 硬挺的阴茎推入自己的后庭，骑乘 ${him} 直至高潮。`);
					seX(eventSlave, "penetrative", V.PC, "anal");
					tryKnockMeUp(V.PC, 20, 1, eventSlave);
				} else {
					r.push(`你把 ${him} 推倒在沙发上，跪跨在 ${his} 的脸前，将 ${his} 硬挺的阴茎含入口中，吮吸 ${him} 直至射精，同时 ${he} 用 ${his} 的嘴让你达到高潮。`);
					seX(eventSlave, "penetrative", V.PC, "oral");
				}
			} else {
				r.push(`你点点头，${he} 跪在厨房椅子上，${his} 眼睛闭着，`);
				if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
					r.push(`${his} ${hands}传播${his} buttocks; ${his}阴户湿润且诱人，${his}肛门渴望被插入。"带我，${Master}."`);
					r.push(VCheck.Both(eventSlave, 1));
				} else if (canDoVaginal(eventSlave)) {
					r.push(`${his} ${hands} spreading ${his} buttocks; ${his}阴户湿润且诱人。"带我，${Master}."`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else if (canDoAnal(eventSlave)) {
					r.push(
						`${his} ${hands} 分开 ${his} 的臀瓣，${his} 张着嘴。`,
						Spoken(eventSlave, `"肛交，${Master}."`)
					);
					r.push(VCheck.Anal(eventSlave, 1));
				} else {
					r.push(
						`${hands} to ${his} 乳房，嘴巴大张。`,
						Spoken(eventSlave, `"为了 ${canTaste(eventSlave) ? `taste you` : `have you inside me`}, ${Master}."`)
					);
					seX(eventSlave, "oral", V.PC, "penetrative");
				}
			}
			r.push(`${He}感觉比之前 <span class="devotion inc">更贴近你</span>得多。`);
			eventSlave.devotion += 4;
			return r;
		}

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (isPlayerReceptive(eventSlave) && canPenetrate(eventSlave)) {
				return `此选项会插入你`;
			} else if (canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.vagina === 0 && eventSlave.anus === 0)) {
				return `此选项会夺走 ${his} 个童贞`;
			} else if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项会夺走 ${his} 的童贞`;
			} else if (canDoAnal(eventSlave) && eventSlave.anus === 0) {
				return `此选项会夺走 ${his} 的后庭童贞`;
			}
		}

		/** @returns {string} */
		function meaning() {
			eventSlave.devotion += 4;
			return `你详细地解释说，${he}每年都会感到这样，而今天是特别的一天。在让${him}感到这样的一天，${he}要给${his}在乳头上挤上打发奶油，用巧克力糖浆画出花纹，各点缀一颗樱桃，然后端上${himself}到${his}${getWrittenTitle(eventSlave)}。${He}点头表示理解，开始工作。当${he}完成后，你帮助${him}拿到${his}左胸上的甜点${himself}，而你吃掉${his}右胸上的那个。当你完成时，${he}<span class="devotion inc">冲动地吻了你。</span>${He}尝起来像打发奶油和巧克力。`;
		}

		/** @returns {string} */
		function punish() {
			eventSlave.devotion -= 5;
			return `${He} 乞求你的原谅，并迅速收拾好食物和蜡烛。 ${He} 似乎怎么也摆脱不掉这种感觉： <span class="devotion dec">这有些不对劲。</span>`;
		}
	}
};
