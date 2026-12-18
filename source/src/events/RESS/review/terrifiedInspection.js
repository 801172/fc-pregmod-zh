App.Events.RESSTerrifiedInspection = class RESSTerrifiedInspection extends App.Events.BaseEvent {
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
				s => s.assignment !== Job.QUARTER,
				s => s.trust < -50,
				s => s.devotion <= 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const hands = (hasBothArms(eventSlave)) ? `hands` : `hand`;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`按计划来你的办公室检查，出现在门口。${He}在门口犹豫着，`,
		);
		if (canSee(eventSlave)) {
			r.push(`带着巨大的${App.Desc.eyesColor(eventSlave)}，目不转睛地向下盯着，`);
		} else {
			r.push(`${his}的脸朝向地面，`);
		}
		r.push(`然后踉跄着走上前，站到你的办公桌前。${His}的胸口因惊慌的过度换气而起伏不定。可怜的${SlaveTitle(eventSlave)}不知为何怕你怕得要命。`);
		r.toParagraph();
		r.push(`你让${him}光着身子站在那里发抖，自己则继续完成手头的工作。${He}扶着${his}${eventSlave.skin}`);
		if (hasBothArms(eventSlave)) {
			r.push(`双手垂在 ${his} 身体两侧，正如 ${he} 本该做的那样，但它们抽动着`);
		} else {
			r.push(`手垂在 ${his} 身侧，正如 ${he} 本该做的那样，但它抽动着`);
		}
		r.push(`偶尔向内收拢，流露出${his}想要保护${his}的欲望`);
		if (eventSlave.nipples === "huge") {
			r.push(`prominent nipples`);
		} else if (eventSlave.boobs > 1000) {
			r.push(`big tits`);
		} else {
			r.push(`chest`);
		}
		r.push(`and`);
		if (eventSlave.dick >= 10) {
			r.push(`massive, limp dick`);
		} else if (eventSlave.dick > 7) {
			r.push(`huge, limp dick`);
		} else if (eventSlave.dick > 3) {
			r.push(`big, limp dick`);
		} else if (eventSlave.dick > 0) {
			r.push(`limp little prick`);
		} else if (eventSlave.clit > 1) {
			r.push(`absurd clit`);
		} else if (eventSlave.labia > 0) {
			r.push(`pretty petals`);
		} else if (eventSlave.vagina === -1) {
			r.push(`smooth, featureless groin`);
		} else {
			r.push(`pussy`);
		}
		r.push(`从你的视野中消失。这段等待给了${his}的恐惧可乘之机。${His}`);
		if (eventSlave.lips > 70) {
			r.push(`ridiculous`);
		} else if (eventSlave.lips > 0) {
			r.push(`plush`);
		}
		r.push(`嘴唇颤抖着，泪水迅速在${his}眼角汇聚。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`确认${his}对你的恐惧`, confirm),
			new App.Events.Result(`进行直接检查`, conduct),
		]);

		function confirm() {
			const r = new SpacedTextAccumulator();
			if (canSee(eventSlave)) {
				r.push(`你把一个黑布袋扔给${him}，让${him}把它套在${his}头上。${He}急忙照做，尽管${he}难以完全抑制${his}的泪水顺着${his}${eventSlave.skin}脸颊流下，${he}套上袋子，使${himself}看不见。`);
			}
			r.push(`${He} 颤抖着，看不见也惊恐万分，痛苦地熬了好几分钟，才终于挤出一声哽咽的抽泣 ${him}. ${He} immediately cringes, expecting to be punished, but nothing happens. You let ${him} 在那里站了将近一个小时，直到你确信 ${he}'s let ${his} guard down, and then approach ${him} quietly. You consider ${his} body, your personal property, carefully; 经过仔细考虑，你对⟦0⟧狠狠地弹了一下 ${his}`);
			if (eventSlave.balls > 3) {
				r.push(`nutsack.`);
			} else if (eventSlave.dick > 0) {
				r.push(`cockhead.`);
			} else if (eventSlave.clit > 1) {
				r.push(`prominent clit.`);
			} else if (eventSlave.labia > 0) {
				r.push(`prominent labia.`);
			} else if (eventSlave.nipples === "huge") {
				r.push(`${his} 的一个脆弱乳头`);
			} else {
				r.push(`${his} 的一个乳头。`);
			}
			r.push(`弹一下在你能对奴隶施加疼痛的方式中几乎排不上号，但经过如此多的感官剥夺后，它让${him}伴随着惊讶与痛苦的尖叫，半倒在地。${He}不由自主地蹲下，珍视着${his}的刺痛`);
			if (eventSlave.balls > 3) {
				r.push(`testicles`);
			} else if (eventSlave.dick > 0) {
				r.push(`prick`);
			} else if (eventSlave.clit > 1) {
				r.push(`bitch button`);
			} else if (eventSlave.labia > 0) {
				r.push(`pussylips`);
			} else {
				r.push(`nipple`);
			}
			r.push(`用双手，抽泣着。你`);
			if (canSee(eventSlave)) {
				r.push(`从${his}头上扯下袋子，并`);
			}
			r.push(`叫${him}滚出去。${He}半走半爬地离开，`);
			if (canSee(eventSlave)) {
				r.push(`遮住${his}的眼睛以挡住突然的强光，`);
			}
			r.push(`<span class="trust dec">被${his}的泪水呛到。</span>`);
			eventSlave.trust -= 5;
			r.toParagraph();
			return r.container();
		}

		function conduct() {
			const title = (eventSlave.rudeTitle === 1) ? PoliteRudeTitle(eventSlave) : Master;
			const r = new SpacedTextAccumulator();
			r.push(`你用就事论事的语气命令${him}原地慢慢转圈。${He}照做了，`);
			if (eventSlave.weight > 160) {
				r.push(`${his}肥胖的身体随着动作微微晃动。`);
			} else if (eventSlave.belly >= 10000) {
				r.push(`${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`${he}转身时肚子大幅度摆动。`);
			} else if (eventSlave.weight > 95) {
				r.push(`${his}胖乎乎的身体随着动作微微晃动。`);
			} else if (eventSlave.weight > 30) {
				r.push(`${his} 胖乎乎的肚子随着动作微微晃动。`);
			} else if (eventSlave.dick > 1) {
				r.push(`${his}疲软的阴茎随着动作微微摆动。`);
			} else if (eventSlave.boobs > 800) {
				r.push(`${his}的乳房随着动作微微晃动。`);
			} else if (eventSlave.butt > 4) {
				r.push(`${his} 的屁股随着动作微微晃动。`);
			} else if (eventSlave.muscles > 5) {
				r.push(`${his} 的腹肌在 ${his} 的腹部起伏，就像 ${he} 那样。`);
			} else {
				r.push(`${his} 修剪过的臀部吸引了你的目光。`);
			}
			r.push(`你用同样直率的语气询问 ${his} 的健康状况。${He} 紧张地咽了口唾沫，结结巴巴地说，`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth/8 && eventSlave.preg < eventSlave.pregData.normalBirth/3.33) {
				r.push(`我，我早上一直不太舒服，`);
			} else if (eventSlave.health.condition < -20) {
				r.push(`“我，我感觉不太舒服，`);
			} else if (eventSlave.preg.isBetween(0, eventSlave.pregData.normalBirth / 6.66)) {
				r.push(`"我、我感觉有点不对劲。那食物`);
				if (canTaste(eventSlave)) {
					r.push(Spoken(eventSlave, `tastes`));
				} else {
					r.push(Spoken(eventSlave, `seems`));
				}
				r.push(Spoken(eventSlave, `最近有些奇怪，我的乳房非常敏感，`));
			} else if (eventSlave.health.condition > 20) {
				r.push(`"I'm, I'm okay,`);
			} else {
				r.push(`"I, I feel healthy,`);
			}
			if (eventSlave.preg > eventSlave.pregData.normalBirth-2 && eventSlave.pregControl !== "labor suppressors") {
				r.push(`而且我觉得可能很快就到时候了，`);
			}
			r.push(`${title}."`);
			r.toParagraph();
			r.push(`然后你进行更彻底的检查，从${his}长着${eventSlave.hColor}色头发的头顶一路向下。${He}顺从地配合，显然预料到自己随时会被虐待。${He}顺从地`);
			if (eventSlave.boobs > 1000) {
				r.push(`依次抬起${his}对巨大的乳房，从各个角度展示每一对乳房。`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`让你可以对 ${his} 的孕肚为所欲为。`);
			} else {
				r.push(`听到命令便张开${his}的嘴并伸出${his}的舌头。`);
			}
			r.push(`${He} 甚至服从了这样的指令：`);
			if (eventSlave.dick > 1) {
				r.push(`抓住${himself}的龟头，把${his}的阴茎向上拉平贴在${his}的腹部上。`);
			} else if (eventSlave.dick > 0) {
				r.push(`用拇指和食指夹住${his}的小龟头，把${himself}拉直，露出${he}到底有多小。`);
			} else if (eventSlave.clit > 1) {
				r.push(`推开${his}的乳头罩，露出${his}巨大的阴蒂。`);
			} else if (eventSlave.labia > 1) {
				r.push(`张开 ${his} 肉质的阴唇，露出 ${his} 的阴户`);
			} else if (eventSlave.vagina === -1) {
				r.push(`真的充分展示 ${his} 光滑的腹股沟，展示它的每一个部分，直到那个唯一的特征——一个小孔。`);
			} else {
				r.push(`张开 ${his} 的阴唇，展示 ${his} 的阴户`);
			}
			r.toParagraph();
			r.push(`最后，检查来到${his}后门，于是你让${him}转过身，弯下腰，并尽${he}所能把${his}的臀瓣掰开。${He}因恐惧而绷紧身体，显然以为会遭到肛交强暴，但犹豫片刻后，${he}还是服从了。${He}转过身，`);
			if (eventSlave.belly >= 10000) {
				r.push(`carefully bends,`);
			} else {
				r.push(`bends,`);
			}
			r.push(`and`);
			if (eventSlave.butt > 5) {
				r.push(`一把抓住半边臀肉`);
				if (hasBothArms(eventSlave)) {
					r.push(`both hands,`);
				} else {
					r.push(`${his} hand,`);
				}
				r.push(`颤抖着，${he}分开${his}的臀部，露出`);
			} else if (eventSlave.butt > 2) {
				r.push(`粗暴地拉开${his}自己的臀瓣，显然希望如果${he}这样对待${himself}，你就不会这么做。${He}露出`);
			} else {
				r.push(`尽管 ${his} 紧致的屁股已经暴露了一切，还是用 ${his} ${hands} 把 ${himself} 撑得更开以展示`);
			}
			if (eventSlave.anus > 2) {
				r.push(`${his} 可怜且被过度使用的屁眼，尽管 ${his} 惊恐万分，它仍然微微张开着。`);
			} else if (eventSlave.anus > 1) {
				r.push(`${his} 的屁眼因恐惧而紧紧缩着。`);
			} else {
				r.push(`${his}诱人紧致的肛门因恐惧而紧紧绷缩着。`);
			}
			r.push(`保持中立的语气，你问${him}关于${he}对肛交的感觉。`);
			if (eventSlave.anus === 0) {
				r.push(
					Spoken(eventSlave, `"好、好可怕，${title}。我怕会、会疼，"`),
					`${he} gasps out.`
				);
			} else if (eventSlave.fetishKnown === 1 && eventSlave.fetish === "buttslut") {
				r.push(
					Spoken(eventSlave, `“没、没关系的，${title}。我、我不讨厌。”`),
					`${he} gasps out.`
				);
			} else if (eventSlave.sexualFlaw === "hates anal") {
				r.push(
					Spoken(eventSlave, `"我、我讨厌这样，${title}。它又、又脏又疼，"`),
					`${he} gasps out.`
				);
			} else if (eventSlave.anus > 2) {
				r.push(
					Spoken(eventSlave, `"也没那么糟，${title}。我想我已经习惯被操后面了，"`),
					`${he} ${say}s 支吾地。`
				);
			} else {
				r.push(
					Spoken(eventSlave, `“我、我讨厌这样，${title}。我、我不习惯，而且很疼，”`),
					`${he} gasps out.`
				);
			}
			r.push(`你没有再说一句话，告诉${him}，${he}可以走了。${He}环顾四周，茫然地瞪着你片刻，然后松开${his}的臀部，直起身，`);
			if (eventSlave.belly >= 10000) {
				r.push(`quickly waddling,`);
			} else {
				r.push(`fleeing,`);
			}
			r.push(`对你<span class="trust inc">没有使用${him}感到颇为困惑。</span>`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}
	}
};
