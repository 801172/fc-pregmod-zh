App.Events.RESSHugelyPregnant = class RESSHugelyPregnant extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seePreg !== 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.bellyPreg >= 10000,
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
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(eventSlave), "'s"),
			`日常护理包括频繁地将特制护肤品涂抹在${his} ${eventSlave.skin}极度肿胀的腹部上，以防${his}怀孕时难看的妊娠纹毁掉${his}的外表。每天数次，${he}会去洗手间去`
		);
		if (!hasAnyArms(eventSlave)) {
			r.push(`have another slave`);
		} else {
			r.push(`carefully`);
		}
		r.push(`把那种东西涂满${his}整个${belly}肚子。${He}怀得太厉害了，很难够到`);
		if (eventSlave.belly >= 150000) {
			r.push(`most of its mass.`);
		} else {
			r.push(`the underside.`);
		}
		r.push(`这项杂活会让${him}忙上很长一段时间且停留在原地；在${he}完成它时，没必要让${him}在性上闲着。`);

		App.Events.addParagraph(node, r);

		let choices = [new App.Events.Result(`帮${him}清洁那些难以够到的部位`, reach)];
		if ((canDoAnal(eventSlave) && eventSlave.mpreg === 1) || canDoVaginal(eventSlave)) {
			choices.push(new App.Events.Result(`在帮助${him}涂抹乳液的同时温柔地fuck ${him}`, lotion, virginityWarning()));
		}
		if (canDoAnal(eventSlave)) {
			choices.push(new App.Events.Result(`${His}的后门已经不能再怀孕了`, backdoor, virginityWarning(true)));
		} else {
			choices.push(new App.Events.Result(`${His} 后门未怀孕`, unPregnant, virginityWarning(true)));
		}
		if ((canDoAnal(eventSlave) && eventSlave.mpreg === 1) || canDoVaginal(eventSlave) && eventSlave.belly >= 300000) {
			choices.push(new App.Events.Result(`把${him}翻过来并fuck${him}`, tip, virginityWarning()));
		}
		App.Events.addResponses(node, choices);

		function virginityWarning(anusOnly = false) {
			if (anusOnly) {
				if (eventSlave.anus === 0) {
					return `此选项将夺走${his}的童贞`;
				}
			}
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0) && eventSlave.mpreg === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function reach() {
			r = [];
			r.push(`${He}全神贯注于${his}上，以至于当你从背后轻轻抱住${him}时，${he}惊讶地吓了一跳`);
			if (V.PC.belly >= 5000) {
				r.push(r.pop() + `，将自己沉重的孕腹顶在${his}的后腰上`);
			}
			r.push(r.pop() + `. 当你拿起乳液，开始深情地将其按摩进${his}较难触及的部位时，${he}愉悦地叹了口气，靠在你身上。`);
			if (hasAnyArms(eventSlave) && V.PC.belly >= 1500) {
				r.push(`${He} 接过乳液，开始回报你的好意。在剩下的 ${his} 休息时间里，你们小心地互相按摩着彼此的孕肚。`);
			}
			if (!canTalk(eventSlave)) {
				if (eventSlave.voice === 0) {
					r.push(`${He}看起来像是${he}很想感谢你，只可惜${he}不能说话。`);
				} else if (eventSlave.accent >= 3) {
					r.push(`${He}看起来${he}很想感谢你，如果${he}知道该怎么感谢的话。`);
				}
			} else {
				if (eventSlave.lips > 70) {
					r.push(`${He} 透过 ${his} 厚实的嘴唇嘟囔着，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`${He} 透过 ${his} 的穿孔低语道，`);
				} else {
					r.push(`${He} murmurs,`);
				}
				r.push(Spoken(eventSlave, `"刚才那感觉真舒服，${Master}。"`));
				if (V.PC.belly >= 1500) {
					r.push(`你不得不承认，它放在你日渐隆起的腹部上感觉挺不错。`);
				}
			}
			r.push(`<span class="trust inc">${He} 对你更加信任了。</span>`);
			eventSlave.trust += 4;
			return r;
		}

		function lotion() {
			r = [];
			r.push(`${He}全神贯注于${his}上，以至于当你从背后轻轻抱住${him}时，${he}惊讶地吓了一跳`);
			if (V.PC.belly >= 5000) {
				r.push(r.pop() + `，将自己沉重的孕腹顶在${his}的后腰上`);
			}
			r.push(r.pop() + `. 当你拿起乳液，开始深情地将其按摩进${his}较难触及的部位时，${he}愉悦地叹了口气，向后靠进你怀里。${He}感觉`);
			if (V.PC.dick === 0) {
				r.push(`你逐渐增强的兴奋感的温暖`);
			} else {
				r.push(`your erection hard`);
			}
			r.push(`贴着${him}，因此${he}`);
			if (isAmputee(eventSlave)) {
				r.push(`在地板上扭动${his}无肢的躯体，以便把${himself}献给你。`);
			} else {
				r.push(`缓缓与你一起跪坐到浴室地板上，摆成舒适的莲花坐姿。`);
			}
			if (eventSlave.mpreg === 1) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			r.push(`像这样交合，你可做不到`);
			if (V.PC.dick === 0) {
				r.push(`scissor`);
			} else {
				r.push(`fuck`);
			}
			r.push(`${him} 干得那么辛苦，不过考虑到这些倒也还好`);
			if (V.PC.preg >= 5000) {
				r.push(`your condition.`);
			} else {
				r.push(`${his} 状况。`);
			}
			r.push(`${He} 依偎回你怀里，你一边温柔地做爱，一边照看${his}紧绷如鼓的皮肤。`);
			if (!canTalk(eventSlave)) {
				if (eventSlave.voice === 0) {
					r.push(`${He}看起来像是${he}很想感谢你，只可惜${he}不能说话。`);
				} else if (eventSlave.accent >= 3) {
					r.push(`${He}看起来${he}很想感谢你，如果${he}知道该怎么感谢的话。`);
				}
			} else {
				if (eventSlave.lips > 70) {
					r.push(`${He} 透过 ${his} 厚实的嘴唇嘟囔着，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`${He} 透过 ${his} 的穿孔低语道，`);
				} else {
					r.push(`${He} murmurs,`);
				}
				r.push(Spoken(eventSlave, `"那感觉真舒服，${Master}。"`));
			}
			r.push(`<span class="trust inc">${He} 对你更加信任了。</span>`);
			eventSlave.trust += 4;
			return r;
		}

		function backdoor() {
			r = [];
			r.push(`${He}全神贯注于${his}的涂抹，当你抓住${his}的臀部、把${him}按在洗手池上快速肛交时，${he}惊讶地一颤。`);
			r.push(VCheck.Anal(eventSlave, 1));
			if (hasAnyArms(eventSlave)) {
				r.push(`${He} 尽 ${his} 所能让 ${himself} 抵住水槽站稳，但 ${his}`);
				if (!hasBothArms(eventSlave)) {
					r.push(`hand is`);
				} else {
					r.push(`hands are`);
				}
				r.push(`因乳液而滑溜溜的，${he} 来回滑动了一阵，直到 ${he} 放弃并接受 ${he} 将度过一段不适的时光。`);
			}
			r.push(`挺着大肚子被肛交并不是最舒服的性爱方式，但性奴的生活就是如此。`);
			if (eventSlave.lactation === 1) {
				r.push(`当你捶打${him}时，${his}乳房因哺乳而疼痛，带来${him}相当多的不适。`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`当你猛击 ${him} 时，${his} 巨大的乳房加剧了不适感。`);
			}
			r.push(`当你终于结束并抽出你的`);
			if (V.PC.dick === 0) {
				r.push(`vibrating strap-on,`);
			} else {
				r.push(`cock,`);
			}
			r.push(`${he} 如释重负地呻吟。<span class="devotion inc">${He} 变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			return r;
		}

		function unPregnant() {
			r = [];
			r.push(`${He}全神贯注于${his}的涂抹，当你抓住${his}的臀部、把${him}按在洗手池上快速肛交时，${he}惊讶地一颤。`);
			r.push(VCheck.Anal(eventSlave, 1));
			if (hasAnyArms(eventSlave)) {
				r.push(`${He} 尽 ${his} 所能让 ${himself} 抵住水槽站稳，但 ${his}`);
				if (!hasBothArms(eventSlave)) {
					r.push(`hand is`);
				} else {
					r.push(`hands are`);
				}
				r.push(`因乳液而滑溜溜的，${he} 来回滑动了一阵，直到 ${he} 放弃并接受 ${he} 将度过一段不适的时光。`);
			}
			r.push(`挺着大肚子被肛交并不是最舒服的性爱方式，但性奴的生活就是如此。`);
			if (eventSlave.lactation === 1) {
				r.push(`当你捶打${him}时，${his}乳房因哺乳而疼痛，带来${him}相当多的不适。`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`当你猛击 ${him} 时，${his} 巨大的乳房加剧了不适感。`);
			}
			r.push(`当你终于结束并抽出你的`);
			if (V.PC.dick === 0) {
				r.push(`vibrating strap-on,`);
			} else {
				r.push(`cock,`);
			}
			r.push(`${he} 如释重负地呻吟。<span class="devotion inc">${He} 变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			return r;
		}

		function tip() {
			r = [];
			r.push(`当${He}正全神贯注于${his}的涂抹，你抓住${his}的臀部，把${him}按到${his} ${belly}的肚子上快速干上一场时，${he}惊讶地一颤。`);
			if (eventSlave.mpreg === 1) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			if (hasAnyArms(eventSlave)) {
				r.push(`${He}尽${his}所能让${himself}在扭动的人堆上保持平衡，但${his}`);
				if (!hasBothArms(eventSlave)) {
					r.push(`hand is`);
				} else {
					r.push(`hands are`);
				}
				r.push(`因乳液而滑溜溜的，${he} 来回滑动了一阵，直到 ${he} 放弃并接受 ${he} 将度过一段不适的时光。`);
			}
			if (eventSlave.mpreg === 1) {
				r.push(`被肛交`);
			} else {
				r.push(`Getting roughly fucked`);
			}
			r.push(`虽然大着肚子做爱不是最舒服的方式，被迫给已经过度充盈的器官施加更多压力也同样不舒服，但性奴隶的生活就是如此。`);
			if (eventSlave.lactation === 1) {
				r.push(`当你捶打${him}时，${his}乳房因哺乳而疼痛，带来${him}相当多的不适。`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`当你猛击 ${him} 时，${his} 巨大的乳房加剧了不适感。`);
			}
			r.push(`当你终于结束并抽出你的`);
			if (V.PC.dick === 0) {
				r.push(`vibrating strap-on,`);
			} else {
				r.push(`cock,`);
			}
			r.push(`${he}如释重负地呻吟一声，翻身侧躺到${his}的一侧。<span class="devotion inc">${He}变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			return r;
		}
	}
};
