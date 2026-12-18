App.Events.RESSRestrictedProfession = class RESSRestrictedProfession extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.rules.speech === "restrictive",
				s => s.devotion > 60,
				s => s.trust >= -20,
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
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`is`
		);
		if (!hasAnyLegs(eventSlave)) {
			r.push(`sitting`);
			if (hasAnyArms(eventSlave)) {
				r.push(`helplessly`);
			} else {
				r.push(`limblessly`);
			}
		} else if (!canWalk(eventSlave)) {
			r.push(`kneeling`);
		} else {
			r.push(`standing`);
		}
		r.push(`在你桌前接受${his}例行检查。${He}正刻意严格遵守禁止说话的规则，并尽${his}所能让你的检查尽可能高效。${His}取悦你的渴望几乎以可感知的波浪从${him}身上散发出来。${He}显然想向你传达些什么，但不能在不违反规则的情况下做到。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`如果 ${he} 很安静，就让 ${him} 简短说几句`, briefly),
			new App.Events.Result(`让 ${him} 当众说出来`, make),
			new App.Events.Result(`让 ${him} 保持安静，但花些时间陪 ${him}`, quiet),
		]);

		function briefly() {
			r = [];
			r.push(`你从办公桌前站起来，非常靠近${him}却没有触碰${him}。直视`);
			if (hasAnyEyes(eventSlave)) {
				r.push(`进入 ${his} ${hasBothEyes(eventSlave) ? "eyes" : "eye"}，`);
				r.push(`which are`);
				if (canSee(eventSlave)) {
					r.push(`无助地定格在你身上，`);
				} else {
					r.push(`大致朝你的方向凝视，`);
				}
			} else {
				r.push(`at ${him},`);
			}
			r.push(`你告诉${him}，你会让${him}把${he}想对你说的话说出来，但前提是${he}非常安静。${He}`);
			if (canSee(eventSlave)) {
				r.push(`睁大眼睛看着你，但`);
			}
			r.push(`用力点头。${He}等你凑近${him}，让你靠近时${him}不禁颤抖，然后才把${his}`);
			if (eventSlave.lips > 70) {
				r.push(`ridiculous`);
			} else if (eventSlave.lips > 40) {
				r.push(`enormous`);
			} else if (eventSlave.lips > 20) {
				r.push(`pillowlike`);
			} else {
				r.push(`girlish`);
			}
			r.push(`嘴唇凑到你耳边，紧张地低语：“我爱你，${Master}。” ${He} 因 ${his} 话语的大胆而像被烫到一样退缩了一点，但在你把 ${his} 揽入怀中之前只勉强退开了一点`);
			if (isAmputee(eventSlave)) {
				r.push(`limbless`);
			} else if (eventSlave.bellyPreg >= 1500) {
				r.push(`gravid`);
			} else if (eventSlave.belly >= 1500) {
				r.push(belly);
			} else {
				r.push(`rocking`);
			}
			r.push(`将躯干搂入你的怀中，一只手托着${his}的后脑勺，另一只手抚摸着${his}颤抖的后背。最终，${he}放松下来，靠进`);
			if (PC.boobs >= 300) {
				if (PC.boobsImplant !== 0) {
					r.push(`your fake breasts,`);
				} else {
					r.push(`your soft chest,`);
				}
			} else {
				r.push(`you,`);
			}
			r.push(`明知${his} ${getWrittenTitle(eventSlave)}永远不能也永远不会回报，但<span class="devotion inc">接受</span>这种充满爱意的身体接触是主人做出的极其仁慈的举动。`);
			eventSlave.devotion += 4;
			return r;
		}

		function make() {
			r = [];
			r.push(`由于你猜得到${he}想说什么，你`);
			if (!hasAnyLegs(eventSlave)) {
				r.push(`carry ${him} out`);
			} else if (hasAnyArms(eventSlave)) {
				r.push(`牵着${him}的手`);
			} else {
				r.push(`让${him}跟随你`);
			}
			r.push(`onto the club, busy with citizens. You tell ${him} quietly that ${he}'s to shout whatever it is ${he} 想说，如果这是所有人都该听到的事; otherwise ${he}'s to keep it to ${himself}. ${He}`);
			if (canSee(eventSlave)) {
				r.push(`looks around`);
			} else if (canHear(eventSlave)) {
				r.push(`listens`);
			} else {
				r.push(`opens ${his} mouth`);
			}
			r.push(`紧张地，${his}${eventSlave.skin}的皮肤透出越来越明显的红晕，随后${his}清了两次嗓子，舔了舔${his}嘴唇，用尽${his}的肺活量吼道“我爱我的${Master.toUpperCase()}”。这话一出口，${him}${he}就有些瘫软下来，仿佛一直把这句话憋在心里的压力在支撑着${him}。这引来了相当多的注意，几乎全是<span class="reputation inc">正面</span>的，许多路人被这有趣的一幕逗笑，而你的奴隶主同行们则向你投来心照不宣的眼色，低声祝贺。`);
			repX(750, "event", eventSlave);
			return r;
		}

		function quiet() {
			r = [];
			r.push(`你宣布当天的事务已经结束，想要一些安静的时间。${He}无法保持`);
			if (canSee(eventSlave)) {
				r.push(`${his}眼中闪过一丝幽默`);
			} else {
				r.push(`防止 ${his} 的嘴角微微上扬`);
			}
			r.push(`at`);
			if (canHear(eventSlave)) {
				r.push(`hearing`);
			} else {
				r.push(`the phrase`);
			}
			r.push(`“安静时间，”以及 ${he}`);
			if (!hasAnyLegs(eventSlave)) {
				r.push(`呈上${himself}以供搬运`);
			} else {
				r.push(`follows you`);
			}
			r.push(`相当愉快。当${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`realizes`);
			}
			r.push(`你正走向卧室，${he} 开始期待 ${his} ${getWrittenTitle(eventSlave)} 的`);
			if (PC.dick === 0) {
				r.push(`strap-on,`);
			} else {
				r.push(`cock,`);
			}
			r.push(`但惊讶地发现，你没有使用${him}，而只是`);
			if (isAmputee(eventSlave)) {
				r.push(`把${him}放上床，蜷缩在${his}无四肢的躯干旁。`);
			} else if (eventSlave.bellyPreg >= 5000) {
				r.push(`扶${him}上床，与${him}蜷缩在一起，你的双臂环着${his}隆起的孕肚。`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`扶${him}上床，与${him}蜷缩在一起，你的手臂环抱着${his}${belly}隆起的肚子。`);
			} else {
				r.push(`爬上床，把${him}拉进被窝里和你一起。`);
			}
			r.push(`${He}几乎有些失望，但注视着你放松的面庞片刻后，把${his}头依偎到你宽阔的胸膛上，${his}脸上带着<span class="devotion inc">满足的神情</span>睡着了。当你们从短暂的小憩中醒来时，你问${him}，${he}是否还有别的什么想对你说。${He}睡眼惺忪地笑了笑，摇摇${his}头表示没有。`);
			eventSlave.devotion += 4;
			return r;
		}
	}
};
