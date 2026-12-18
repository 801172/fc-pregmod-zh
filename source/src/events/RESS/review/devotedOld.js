App.Events.RESSDevotedOld = class RESSDevotedOld extends App.Events.BaseEvent {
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
				s => s.devotion > 60,
				s => s.trust > 20,
				s => s.physicalAge > 37,
				s => s.anus > 0,
				s => s.vagina > 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		App.Events.addParagraph(node, [
			`漫长的一周结束时，`,
			contextualIntro(V.PC, eventSlave, true),
			`从你的办公室旁走过，朝床铺走去。这完全是生态城日常中再正常不过的一幕，但当${he}经过时，你注意到${he}带着一副心事重重、近乎悲伤的神情。你把${him}叫过来，${he}明显努力振作起来，${he}走到你面前，询问你有何吩咐。你问${him}怎么了，${his}的脸一下子垮了下来。`
		]);
		r.push(Spoken(eventSlave, `"${Master}，很抱歉被你发现了，"`));
		if (eventSlave.lips > 70) {
			r.push(`${he}用${his}那张吮吸阴茎的嘴唇口齿不清地说着。`);
		} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
			r.push(`${he}隔着${his}那些可笑的穿孔口齿不清地说。`);
		} else {
			r.push(`${he} ${say}s 忏悔地。`);
		}
		r.push(Spoken(eventSlave, `“${Master}，我感觉有点僵硬和疲惫。我只是希望自己能再年轻一点，好更好地服侍你，仅此而已。”`));

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`Cheer ${him} up`, cheer)
				: new App.Events.Result(),
			new App.Events.Result(`亲自进行健康检查`, exam),
			(S.HeadGirl && V.HeadGirlID !== eventSlave.ID)
				? new App.Events.Result(`给 ${him} 放半天假，与你的女学生会主席共度美好时光`, quality, 	`此选项将花费${cashFormat(500)}`)
				: new App.Events.Result()
		]);

		/** @returns {string[]} */
		function cheer() {
			let didVaginal = false;
			let didAnal = false;
			r = [];
			r.push(`你靠近${him}，${he}出于长久养成的习惯开始向${himself}展示自己。然而，你牵起${him}的手，将${him}拉近，指尖沿着${his}的颧骨滑过，望进${his}的${App.Desc.eyesColor(eventSlave)}。`);
			if (canSee(eventSlave)) {
				r.push(`${He}只与你对视了片刻，就脸红了，又低下头，`);
			} else {
				r.push(`${he}感觉到你的手停下后，${he}迅速向下瞥了一眼，同时`);
			}
			r.push(`又低声嘟囔了一句道歉。你用手轻轻抬起${his}的下巴，给${him}一个深吻。片刻后${he}以几乎令人疼痛的力道抱住你`);
			if (eventSlave.belly >= 100000) {
				r.push(`凶猛，考虑到${his} ${belly}的体型，这算是一大壮举。`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				}
				r.push(`belly, where`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`凶猛，推着 ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				}
				r.push(`肚子抵进你的腹部，那里`);
			} else {
				r.push(`fierceness, and`);
			}
			r.push(`你能感觉到从 ${him} 散发出的热度。${He} 正要双膝跪地，用 ${his} 再次服侍你，但相反，你`);
			if (eventSlave.belly >= 300000) {
				r.push(`扶${him}起来并引导`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`轻轻抱起${him}并带着走`);
			} else {
				r.push(`把${him}抱起来带走`);
			}
			r.push(`带 ${him} 到床上，把茫然的 ${girl} 放躺下，然后从 ${him} 身后依偎过去。你们二人慵懒地做爱，你`);
			if (canHear(eventSlave)) {
				r.push(`在${his}耳边低声安慰，`);
			}
			r.push(`啃咬${his}的脖子，捧着${his}的乳房，`);
			if (eventSlave.belly >= 1500) {
				r.push(`揉着${his}鼓胀的腹部，`);
			}
			r.push(`并且轮流按摩 ${his} 的肩膀。在 ${his} 里一起达到美妙的高潮之后`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(` pussy ${he}俏皮地移动${himself}，将你正在恢复的阴茎对准${his}的屁股，`);
				didVaginal = true;
				didAnal = true;
			} else if (canDoVaginal(eventSlave)) {
				r.push(`阴部 ${he} 撩人地将 ${himself} 移动以面对你，`);
				didVaginal = true;
			} else {
				r.push(`臀部${he}娇媚地挪动${himself}转向你，`);
				didAnal = true;
			}
			if (canSee(eventSlave)) {
				r.push(`带着<span class="devotion inc">爱慕</span>和新的<span class="trust inc">自信</span>凝视着你的眼睛。`);
			} else {
				r.push(`带着<span class="devotion inc">爱慕</span>和新的<span class="trust inc">自信</span>凝视着你的脸。`);
			}
			eventSlave.devotion += 4;
			eventSlave.trust += 4;
			if (didVaginal && didAnal) {
				r.push(VCheck.Both(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			return r;
		}

		/** @returns {string[]} */
		function exam() {
			r = [];
			r.push(`${He}每周都会接受自动化系统的健康检查，这些系统也尽力监测${his}的健康状况，但${he}并没有抗议你带${him}去诊室并给${him}一个`);
			if (V.PC.skill.medicine >= 100) {
				r.push(`专业的检查。在一位有魅力的病人身上施展旧日的本领，感觉不错。`);
			} else {
				r.push(`thorough examination.`);
			}
			r.push(
				`除了${he}已经很久不是18岁之外，没什么问题。${He}看到一些结果时显得有些难过，但每当${he}这样时，你就把手放在${his}的脸颊上，给${him}一个吻。${He}明白了。`,
				Spoken(eventSlave, `"我明白，${Master}。我仍然可以服侍你，"`),
				`${he} ${say}s.`
			);
			r.push(`你稍微调整了${his}的饮食和锻炼，这应该会<span class="health inc">略微改善</span>${his}的健康`);
			if (V.PC.skill.medicine >= 100) {
				r.push(r.pop() + `，并开一些新的补充剂，或许能帮助${him} <span class="health inc">一直感觉${his}最佳</span>`);
				improveCondition(eventSlave, 10);
			}
			r.push(r.pop() + `。当${he}从椅子上起身，准备继续${his}的职责时，你轻轻拍了一下${him}的臀部。${He}尖叫一声，转过身来对<span class="trust inc">咯咯笑，</span>还朝你大大地眨了眨眼，并为你轻轻晃了晃${his}的乳房。`);
			eventSlave.trust += 4;
			improveCondition(eventSlave, 10);
			return r;
		}

		/** @returns {string} */
		function quality() {
			const {
				He2, his2, himself2
			} = getPronouns(S.HeadGirl).appendSuffix('2');
			cashX(-500, "event", eventSlave);
			improveCondition(eventSlave, 10);
			S.HeadGirl.devotion += 4;
			eventSlave.devotion += 4;
			return `${S.HeadGirl.slaveName}立刻明白了情况。${He2}给${himself2}和${eventSlave.slaveName}穿戴整齐，带他们去${V.clubName}进行一场美好的、非性性质的“约会”，并牵着${him}的手领${him}出门，还回头越过${his2}的肩膀朝你眨了眨眼。你的首席女仆清楚${eventSlave.slaveName}真正需要的是什么样的从性奴役中解脱的休息。他们享用了美餐，散步聊天，像朋友一样，还一起做了些无关紧要但令人放松的美容护理。他们俩<span class="devotion inc">都很享受这份放松</span>，而且${eventSlave.slaveName} <span class="health inc">休息之后也感觉好多了</span>。`;
		}
	}
};
