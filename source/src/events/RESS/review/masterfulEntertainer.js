App.Events.RESSMasterfulEntertainer = class RESSMasterfulEntertainer extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.assignment === Job.PUBLIC,
				s => s.skill.entertainment >= 100,
				s => s.trust > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`现在是周五晚上，这是${V.arcologies[0].name}一周中社交上最重要的时段。`,
			contextualIntro(PC, eventSlave, true, false, true),
			`恰好今晚有空，而你的日程也空着。最近，每当${he}有机会吸引某人的目光时，${he}都会献上一场融合了诱惑、情色舞蹈和淫靡娱乐的精彩表演`
		);
		if (eventSlave.belly >= 5000) {
			r.push(r.pop() + `, even with ${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`advanced pregnancy`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`${belly} rounded belly`);
			} else {
				r.push(`晃荡着装满 ${eventSlave.inflationType} 的胃`);
			}
		}
		r.push(r.pop() + `. 今晚有几场活动，你可以挽着${him}出席。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Go clubbing`, clubbing),
			(eventSlave.belly < 15000)
				? new App.Events.Result(`Attend a milonga`, milonga)
				: new App.Events.Result(),
			new App.Events.Result(`别提周五晚了；月亮出来了，阳台上很浪漫`, romantic, (eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave) ? PCPenetrationWarning() : virginityWarning()),
		]);

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		/** @returns {string[]} */
		function clubbing() {
			r = [];
			r.push(`你把计划告知 ${eventSlave.slaveName}，并让 ${him} 穿得得体些。${He} 在门口与你碰面，穿着闪亮的高跟鞋和一条极短的裙子`);
			if (eventSlave.belly >= 5000) {
				r.push(`在${his}${belly}下几乎看不出来`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			}
			r.push(r.pop() + `，还有一件细带比基尼上衣，布料少得让${his}的乳晕清晰可见。当你沿着${V.arcologies[0].name}往下走时，节拍变得更快，低音也变得更沉重。等你到达那家今晚有自由城最炙手可热DJ演出的俱乐部时，${eventSlave.slaveName}已经化作一团舞动中的情欲能量旋风，正舞动着`);
			if (canHear(eventSlave)) {
				r.push(`with every beat`);
			} else {
				r.push(`wildly`);
			}
			r.push(`并吸引所有人的目光`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth/1.33) {
				r.push(r.pop() + `, despite how far along ${he} is`);
			} else if (eventSlave.belly >= 5000 || eventSlave.weight > 130) {
				r.push(r.pop() + `, despite how big ${he} is`);
			}
			r.push(r.pop() + `. ${His}的技能可以让一半的俱乐部成员排队来支付费用与${him}发生关系，但今晚${he}全都是你的。随着夜晚的继续，整个地板的人都嫉妒你，而${his}的舞蹈逐渐变成了为你提供性服务`);
			if (canHear(eventSlave)) {
				r.push(`随着音乐的节拍`);
			}
			r.push(r.pop() + `.`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`${his}的精液味即使盖过了汗水的臭味也依然明显。`);
			} else if (eventSlave.dick > 0 && canAchieveErection(eventSlave)) {
				r.push(`${His}的小短裙无法遮住${his}的勃起。`);
			} else if (eventSlave.clit > 0) {
				r.push(`${His} 短小的裙子展示了 ${his} 大而肿胀的阴蒂。`);
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`${His}弓起的背部和翘起的臀部清楚地表明，${he}想要被${his}的肛门和阴道强奸。`);
			} else {
				r.push(`即使在汗水的臭味中，也能闻到 ${his} 兴奋的气味。`);
			}
			if (eventSlave.boobs > 1000) {
				r.push(`${His} 的乳房整晚都被摸和撕扯。`);
			} else if (eventSlave.butt > 5) {
				r.push(`${He}整晚把${his}的臀部贴着你的胯部磨蹭。`);
			} else {
				r.push(`库姆加入了汗水从${him}流下的行列。`);
			}
			r.push(`人群印象深刻；<span class="green">你的声望提高了。</span>`);
			repX(500, "event", eventSlave);
			return r;
		}

		/** @returns {string[]} */
		function milonga() {
			r = [];
			r.push(`你把计划告诉${eventSlave.slaveName}，并让${him}穿得得体一些。${He}在门口迎接你，穿着优雅的高跟鞋和一条华丽的长裙，裙子巧妙地贴合${him}，同时${he}仍能舞动，尽管它展露了整条腿和${his}整个背部，`);
			if (eventSlave.belly >= 5000) {
				r.push(`${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly,`);
			}
			r.push(`裂开，以及双乳的两侧。${He}有着${his}精心梳理成的完美发髻，点缀着最新款的珠宝，妆容浓重，使${him}看起来时而贵族优雅。这场milonga的主办方是一位热爱传统探戈的旧世界爱好者，深知社交礼仪，作为最突出的宾客，邀请你表演开场的传统示范探戈。表演非常精彩，整个聚会的人都发出赞叹之声。你放下了${eventSlave.slaveName}`);
			if (eventSlave.belly >= 10000 || eventSlave.weight > 130) {
				r.push(`'s heavy body`);
			}
			r.push(`gracefully and pull ${him} back up into a close embrace, and breath catches in more than one throat. As tradition dictates ${he} dances with many partners throughout the night. One concession to Free Cities sensibilities is that the male and female roles in the tango may be filled by anyone, and ${eventSlave.slaveName} switches flawlessly between playing the female role to the elderly host one dance and the male role to his teenage granddaughter the next. The poor girl spends the rest of the evening staring at ${eventSlave.slaveName} with her tongue tied. Whoever ${eventSlave.slaveName} dances with, ${he} 总是通过眼神和手势微妙地表明那是你 ${he} truly wants. Everyone is quite envious of you; <span class="green">your reputation has increased.</span>`);
			repX(500, "event", eventSlave);
			return r;
		}

		/** @returns {string[]} */
		function romantic() {
			r = [];
			r.push(`你告诉 ${eventSlave.slaveName} 你的计划，并让 ${him} 穿上合适的衣服。 ${He} 在门口迎接你时完全赤裸着`);
			if (eventSlave.bellyPreg >= 1500) {
				r.push(r.pop() + `, ${his} motherly body on full display`);
			}
			r.push(r.pop() + `. ${He}脸上带着半丝疑问，${his}琢磨着这是否太过火了，但它消失了，当你`);
			if (canSee(eventSlave)) {
				r.push(`smile reassuringly at`);
			} else {
				r.push(`compliment`);
			}
			r.push(`${him}。你牵起${him}的手，把${him}领到你办公室外的私人阳台上。这是一个无云的夜晚，满月当空。你命令拱顶都市播放一首经典舞曲串烧，${eventSlave.slaveName}变得纯真优雅，成为完美的舞伴`);
			if (eventSlave.bellyPreg >= 10000) {
				r.push(r.pop() + `, despite ${his} heavy pregnancy`);
			} else if (eventSlave.belly >= 10000 || eventSlave.weight > 130) {
				r.push(r.pop() + `, despite ${his} weight`);
			}
			r.push(r.pop() + `。 ${his}裸体的唯一真正后果是`);
			if (eventSlave.boobs >= 300) {
				r.push(`${his}乳房额外的摇摆，`);
			}
			if (canPenetrate(eventSlave)) {
				r.push(`${his} 可见的勃起，和`);
			} else if (eventSlave.clit > 0) {
				r.push(`${his} 明显肿胀的阴蒂和`);
			} else if (eventSlave.boobs >= 300) {
				r.push(`and`);
			}
			if (eventSlave.nipples !== "fuckable") {
				r.push(`${his} 乳头的硬度`);
			} else {
				r.push(`看看 ${his} 的乳头有多肿胀`);
			}
			r.push(`在凉爽的夜晚，舞蹈让你们彼此靠近。${He}非常享受${himself}，转眼间，${he}便温顺地请求你带${him}进去，与${him}在床上共舞。你自然欣然应允。`);
			eventSlave.devotion += 3;
			eventSlave.trust += 3;
			if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
				if (PC.vagina >= 0) {
					seX(eventSlave, "penetrative", PC, "vaginal");
					tryKnockMeUp(PC, 20, 0, eventSlave);
					if (PC.vagina === 0) {
						r.push(r.pop().replace(/.$/, ` <span class="virginity loss">把初夜给${him}。</span>`));
						PC.vagina++;
					}
				} else {
					seX(eventSlave, "penetrative", PC, "anal");
					tryKnockMeUp(PC, 20, 1, eventSlave);
					if (PC.anus === 0) {
						r.push(r.pop().replace(/.$/, `<span class="virginity loss">将你的肛门处女膜交给${him}。</span>`));
						PC.anus++;
					}
				}
			} else if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (eventSlave.boobs >= 1000) {
				seX(eventSlave, "mammary", PC, "penetrative");
			} else {
				seX(eventSlave, "oral", PC, "penetrative");
			}
			r.push(`${His} <span class="devotion inc">对你的忠诚</span>和<span class="mediumaquamarine">对你的信任</span>有所增加。`);
			return r;
		}
	}
};
