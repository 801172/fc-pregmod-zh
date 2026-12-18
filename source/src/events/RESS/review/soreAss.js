App.Events.RESSSoreAss = class RESSSoreAss extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion <= 50,
				s => s.minorInjury === "sore ass",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`One night, you see`,
			contextualIntro(V.PC, eventSlave, true)
		);

		if (!hasAnyLegs(eventSlave)) {
			r.push(`不适地左右挪动着${himself}，`);
		} else if (eventSlave.heels === 1 && shoeHeelCategory(eventSlave) === 0) {
			r.push(`crawling gingerly,`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			r.push(`tottering along painfully,`);
		} else {
			r.push(`走路有点别扭，`);
		}
		r.push(`仿佛${he}屁股疼似的。你把${him}叫过来检查${his}的后门，看看${he}是否需要照料，`);
		if (!hasAnyLegs(eventSlave)) {
			r.push(`并将 ${his} 无助的身体放下来，展开 ${his} 的臀部以检查 ${his} 的肛门。`);
		} else {
			r.push(`并命令 ${him} 敞开 ${his} 的臀部，让你可以检查 ${his} 的肛门。`);
		}
		r.push(`${His} 的肛门还好，只是被粗暴的后入弄得有点酸痛。${He} 顺从着你，但当你用手指轻轻探入 ${him} 时，`);
		if (!canTalk(eventSlave) && (!hasAnyArms(eventSlave))) {
			r.push(`${he} 拼命扭动，转头对你张嘴说道：“${getWrittenTitle(eventSlave)} 好疼，求你别肛我。”`);
		} else if (!canTalk(eventSlave)) {
			r.push(`${he} 拼命打着手势，告诉你${his}屁股疼，求你不要肛交${him}。`);
		} else {
			r.push(
				`${he} bursts out,`,
				Spoken(eventSlave, `"${Master}，我的屁股好痛！求你别用我的后面，${Master}。求你了。"`)
			);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`惩罚${his}的屁股以示傲慢`, punish),
			new App.Events.Result(`给${him}一些照顾`, care),
		]);

		function punish() {
			r = [];
			r.push(`你严厉地告诉${him}，你将确保${he}不会受到永久性损伤，否则的话，${he}就得像一个好屁股奴隶一样承受肛门疼痛。${He}开始哀求并抱怨，而你则靠在椅子上`);
			if (V.PC.dick === 0) {
				r.push(`将${him}倒置在你的胸口，让${he}舔舐你的阴道，而你用一个 dildo 对着${his}的屁股使用。`);
			} else {
				r.push(`将${him}放在你的胸口，然后绕到后面将你的阴茎对准${his}那疼痛的洞口。${He}在你开始往里面推的时候颤抖并扭动着。`);
			}
			r.push(`你用力捏 ${his} 的乳头来惩罚 ${his} 的呜咽，迫使 ${him} 在沉默中承受漫长而痛苦的后庭抽插。<span class="gold">${He} 变得更加害怕你了。</span>`);
			if (V.seeStretching === 1 && eventSlave.anus < 3) {
				r.push(`${His} 周的艰难肛交经历使 <span class="lime"> 的 ${his} 肛门永久松弛。</span>`);
				eventSlave.anus += 1;
			}
			eventSlave.trust -= 5;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function care() {
			r = [];
			r.push(`${He}满心焦虑，而你`);
			if (eventSlave.belly < 1500) {
				r.push(`让${him}面朝下趴在你的桌上，`);
			} else {
				r.push(`指示${him}以${his}侧躺在你的桌子上`);
				if (eventSlave.belly >= 300000) {
					r.push(`与${his}一起，${belly}的肚子垂在边缘外`);
				}
				r.push(r.pop() + `,`);
			}
			r.push(`但当${he}被插入时，对方不是一个`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`turgid`);
				if (V.PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(`cock`);
			}
			r.push(`而是用一根涂着清凉愈合药膏的轻柔手指。镇痛与消炎的混合药效减轻了酸痛感，并有助于让 ${his} 的屁股恢复到能挨操的状态。<span class="trust inc">${He} 变得更加接受肛门奴役了，</span> 而 <span class="health inc">${his} 的屁眼感觉好多了。</span>`);
			if (eventSlave.anus > 2) {
				r.push(`你专业的护理<span class="orange">使${his}松弛的屁眼恢复了一些自然的形状和大小。</span>`);
				eventSlave.anus -= 1;
			}
			eventSlave.trust += 4;
			eventSlave.minorInjury = 0;
			return r;
		}
	}
};
