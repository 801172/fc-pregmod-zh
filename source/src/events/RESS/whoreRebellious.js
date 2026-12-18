App.Events.RESSWhoreRebellious = class RESSWhoreRebellious extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment === Job.WHORE,
				s => s.devotion < -20,
				s => s.trust >= -20,
				s => (canDoAnal(s) || canDoVaginal(s))
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "restrictive latex"); // TODO: Add mouth-plug?


		let r = [];

		r.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		r.push(`一大早就被赶下床。${He}还不听话，但${he}还是得挣${his}的活命钱。这意味着出卖${his}的身体，或者就${his}这种特殊情况而言，是让${his}不情愿的身体被卖掉。${He}明白规矩，任由${himself}被塞进一套特制的乳胶公共妓女服里。${He}吃过苦头才明白，抗拒穿上这套东西只会意味着${he}在被迫穿上之前先遭到痛苦的惩罚。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这套服装非常特别。它由厚实耐用的乳胶制成，具有温度调节功能和用于束缚的固定点。它特别设计成能够适应穿戴者 ${eventSlave.boobs > 250 ? "tits" : "breast"}、腹部，`);
		if (V.seeDicks !== 0) {
			r.push(`dick, balls,`);
		}
		r.push(`以及臀部，无论多大。它在${his}嘴部有一个洞，能将${his}的下颌大大撑开，不使用时有一个塞子将其完全堵住。${He}通过${his}鼻子上的一处端口呼吸，该端口会减弱所有进出声音。`);
		if (eventSlave.dick > 0) {
			r.push(`${His}的阴茎被乳胶包裹着，无法进入。`);
		}
		if (eventSlave.vagina !== -1) {
			r.push(`当然，${his}的阴部有个洞。`);
		}
		r.push(`终于，在${his}的肛门上方有一个洞。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`${He}将被束缚着在公共场合度过一天，你的其他奴隶会不时停下来给${him}补充水分，并清洗${his}的洞。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`将${his}的分配时间增加到每天24小时`, H24, virginityWarning()),
			new App.Events.Result(`每天第一次和最后一次都使用`, firstLast, virginityWarning()),
			(V.arcade > 0)
				? new App.Events.Result(`判处 ${him} 在拱廊一个月`, arcade)
				: new App.Events.Result(),
		]);

		function virginityWarning() {
			if ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) {
				return `此选项将夺走${his}的童贞`;
			}
			return null;
		}

		function popCherry() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave) && eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				eventSlave.anus++;
				eventSlave.vagina++;
				VCheck.Both(eventSlave, 1);
				return `你确保在任何人之前声称 <span class="virginity loss"> 的 ${his} 处女膜和肛门处女膜</span>。`;
			} else if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				eventSlave.vagina++;
				VCheck.Vaginal(eventSlave, 1);
				return `你确保在别人之前夺走了<span class="virginity loss">${his}的童贞</span>。`;
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				eventSlave.anus++;
				VCheck.Anal(eventSlave, 1);
				return `你确保在其他人之前声称了<span class="virginity loss">${his}的肛门处女膜</span>。`;
			}
		}

		function H24() {
			r = [];
			r.push(`你没有向${contextualIntro(V.PC, eventSlave)}透露${his}的公共使用任务即将改变的任何迹象。当天晚些时候，当${his}的轮班通常该结束时，你的另一个奴隶只是像往常一样维护${him}，然后便不再管${him}。${eventSlave.slaveName}被剥夺了任何判断时间的方式，以至于${he}没有意识到${he}已经被搁置了一段时间。${he}第一次察觉有什么不对劲，是第二天早上液体食物被挤进${his}喉咙的时候。当${he}终于在一周结束时被剥下套装时，${he}面色苍白憔悴，${his}的孔洞红肿不堪。<span class="health dec">${His}的健康受到了损害。</span>然而，${his}的持续存在变得相当引人注目。<span class="reputation inc">你的声望提高了。</span>而当${he}从套装里出来时，${he}立刻恳求你允许${him}做任何事，以免${himself}再遭受那样的待遇。<span class="trust dec">${His}对你的恐惧增加了。</span>`);
			r.push(popCherry());
			repX(500, "event", eventSlave);
			healthDamage(eventSlave, 10);
			eventSlave.trust -= 10;
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 10);
				if (!canDoAnal(eventSlave)) {
					seX(eventSlave, "vaginal", "public", "penetrative", 10);
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 2, -2));
				}
			}
			if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (!canDoVaginal(eventSlave)) {
					seX(eventSlave, "anal", "public", "penetrative", 10);
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 1, -2));
				}
			}
			seX(eventSlave, "oral", "public", "penetrative", 10);
			return r;
		}

		function firstLast() {
			r = [];
			r.push(`当 ${contextualIntro(V.PC, eventSlave)} 感觉到一根肉棒在 ${he} 穿好拘束服后立刻进入 ${his} 的嘴里时，${he} 知道那是你，并在拘束服里竭尽 ${he} 所能地扭动。这没什么用，${his} 的挣扎也没能阻止你从 ${his} 的嘴移到 ${his} 的屁股。不过，说到底，那`);
			// There is a function planned for this in the male slave overhaul. DO NOT FORGET IT!
			if (girl === "girl") {
				r.push(`female-shaped`);
			} else {
				r.push(`male-shaped`);
			}
			r.push(`乳胶形态完全静止不动，当你`);
			if (V.PC.dick === 0) {
				r.push(`用两根手指粗暴地猥亵`);
			} else {
				r.push(`molest`);
			}
			r.push(`它的每一个孔洞。这需要`);
			if (canDoVaginal(eventSlave)) {
				r.push(`严重的阴道抽插`);
			} else {
				r.push(`猛烈坚硬的肛门插入`);
			}
			r.push(`几乎无法引起任何反应，即使有，也只是最轻微的一声呻吟。<span class="trust dec">${His}对你的恐惧增加了。</span>`);
			r.push(popCherry());
			eventSlave.trust -= 5;
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 6);
				if (!canDoAnal(eventSlave)) {
					seX(eventSlave, "vaginal", "public", "penetrative", 3);
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 2, -2));
				}
			}
			if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", "public", "penetrative", 6);
				if (!canDoVaginal(eventSlave)) {
					seX(eventSlave, "anal", "public", "penetrative", 3);
				}
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 1, -2));
				}
			}
			seX(eventSlave, "oral", "public", "penetrative", 7);

			return r;
		}

		function arcade() {
			r = [];
			r.push(`当 ${he} 意识到 ${his} 的惩罚是什么时，${contextualIntro(V.PC, eventSlave)} ${canTalk(eventSlave) ? "screams and " : ""} 哭求着，但你毫不动摇。`);
			if (eventSlave.muscles > 30) {
				r.push(`${His} 强大的形体必须被镇静，才能关押在拱廊中。`);
			} else if (eventSlave.weight >= 190) {
				r.push(`${He} 胖得惊人，以至于即使 ${he} 不反抗，把 ${him} 关进拱廊里也很费劲。`);
			} else if (eventSlave.belly >= 120000) {
				r.push(`${He}的孕肚如此巨大，以至于把${him}禁闭在拱廊里是件麻烦事，尽管${his} ${bellyAdjective(eventSlave)}的腰腹限制了${his}挣扎的能力。`);
			} else if (eventSlave.weight >= -10) {
				r.push(`${His} 的拼命挣扎使得把 ${him} 关在街机厅里变得困难。`);
			} else if (eventSlave.belly >= 1500) {
				r.push(`${His}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(bellyAdjective(eventSlave));
				}
				r.push(`身体让${him}很难被恰当地装进拱廊中用于禁闭的束缚装置里。`);
			} else if (eventSlave.muscles < -15) {
				r.push(`${His} 虚弱的身体让把 ${him} 关进街机厅变得轻而易举。`);
			} else {
				r.push(`${His} 瘦弱的身形让把 ${him} 关进街机厅变得轻而易举。`);
			}
			r.push(`在${he}被妥善束缚好之后，${his}不适的唯一迹象就是${his}臀部的轻微动作，因为${he}正拼命地在${his}的束缚中扭动。`);
			r.push(assignJob(eventSlave, Job.ARCADE));
			eventSlave.sentence = 4;
			return r;
		}
	}
};
