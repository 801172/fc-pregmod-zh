App.Events.RESSHormoneDysfunction = class RESSHormoneDysfunction extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.hormoneBalance >= 50,
				s => s.vagina === -1,
				s => s.balls >= 0,
				s => s.devotion > 20 || s.trust < -20,
				s => s.devotion <= 50,
				s => s.fetish !== "buttslut",
				s => s.rules.speech === "permissive"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`来看你。你正忙着别的事，所以 ${he} 耐心地等着，尽管 ${he} 显然非常不高兴。被要求解释 ${himself} 时，${he} 对着完全疲软的 ${his} 比划`
		);
		if (!canTalk(eventSlave)) {
			r.push(`penis.`);
		} else {
			if (eventSlave.lips > 70) {
				r.push(`阴茎和${say}s通过${his}巨大的嘴唇，`);
			} else if (eventSlave.piercing.lips.weight + eventSlave.piercing.tongue.weight > 2) {
				r.push(`阴茎和${say}的通过${his}的穿刺,`);
			} else {
				r.push(`penis and ${say}s,`);
			}
			r.push(Spoken(eventSlave, `"${Master}，我硬不起来。"`));
		}
		r.push(`自从规则允许这样做以来，${contextualIntro(V.PC, eventSlave)} 就一直频繁自慰。只要 ${he} 能避免，${he} 在吮吸或献出 ${his} 的屁股时，${his} 的两腿之间总有一只手在不停抽动。`);
		App.Events.addParagraph(node, r);

		r = [];
		if (!canTalk(eventSlave)) {
			r.push(`${He} 模仿自慰的动作，然后用手指沿着 ${his} 的脸颊滑下，仿佛那是眼泪。`);
		} else {
			r.push(Spoken(eventSlave, `“这样我没法高潮，${Master}。”`));
		}
		r.push(`这很有道理；${he} 可能从未在硬挺的阴茎下自慰过。${He} 显然迫切需要释放，而且对 ${he} 所服用的荷尔蒙导致 ${him} 阴茎勃起障碍感到相当难过。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}一些血管扩张剂，好让${he}得到缓解`, vasodilators),
			new App.Events.Result(`懦弱的奴隶${girl}不需要达到高潮就能服务`, serve),
			(eventSlave.prostate !== 0 && canDoAnal(eventSlave))
				? new App.Events.Result(`前列腺刺激应该能奏效`, prostate, eventSlave.anus === 0 && canDoAnal(eventSlave) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
		]);

		function vasodilators() {
			eventSlave.devotion -= 5;
			return `你给${him}打了一针，并让${him}踏上了${his}的路。几分钟内，这药就让${him}勃起得坚硬如铁，持续数小时。${He}一有空闲就疯狂自慰。当然，这只是权宜之计，只会让${his}的问题最终再次出现时更加令人失望。<span class="devotion dec">${He}感到极度挫败。</span>`;
		}

		function serve() {
			r = [];
			r.push(`你耐心地解释，${he} 需要停止把注意力放在自己爽上。${He} 是性奴隶，重要的是 ${he} 取悦他人。如果 ${he} 没能让 ${himself} 高潮，那是不幸，但并非真的重要。${He} 看起来非常凄凉，所以为了把这一点讲清楚，你把 ${him} 推倒在地，粗暴地操了 ${him} 的嘴，然后让 ${him} 头发凌乱地离开，`);
			if (V.PC.dick === 0) {
				r.push(`a tired tongue,`);
			} else {
				r.push(`一口精液，`);
			}
			r.push(`还有和之前一样疲软的鸡巴。<span class="devotion dec">这让${him}很沮丧。</span>`);
			eventSlave.devotion -= 2;
			if (!smartPiercingReinforcesFetish(eventSlave)) {
				r.push(`但是，${he}慢慢地<span class="fetish gain">接受了${his}作为顺从的小性玩具的新角色。</span>`);
				eventSlave.fetishStrength = 65;
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				eventSlave.fetish = "submissive";
			}
			seX(eventSlave, "oral", V.PC, "penetrative");
			return r;
		}

		function prostate() {
			r = [];
			r.push(`你解释说 ${he} 必须找到一种新的方式达到高潮，才能成为一个快乐的小 Shemale 淫妇。当你这样做时，你把 ${him} 推向墙边，并强迫 ${him} 用脚尖站立，这样 ${his} 的屁股就方便地摆好位置，然后你猛冲`);
			if (V.PC.dick === 0) {
				r.push(`一个振动式穿戴假阳具`);
			} else {
				r.push(`yourself`);
			}
			r.push(`顶进${his}的屁股。${He}尖叫着，踮着脚尖贴着墙扭动，被你的`);
			if (V.PC.dick === 0) {
				r.push(`fake cock.`);
			} else {
				r.push(`member.`);
			}
			r.push(`${He} 那么这次肛交不会高潮，或者下次你操她屁股时 ${him}, or the time after that; 但过了一段时间，一场漫长的肛交结束时 ${he} 轻轻颤抖了一下，呜咽一声，从……挤出一小股可怜的精液 ${his} still-limp dick. By the end of the week <span class="mediumaquamarine">${he}'s smiling trustingly</span> and offering you ${his} butt every chance ${he} gets.`);
			r.push(VCheck.Anal(eventSlave, 10));
			eventSlave.trust += 4;
			if (!smartPiercingReinforcesFetish(eventSlave)) {
				r.push(`<span class="fetish gain">${He}已经成为了确认的肛交成瘾者。</span>`);
				eventSlave.fetishStrength = 65;
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
				eventSlave.fetish = "buttslut";
			}
			return r;
		}
	}
};
