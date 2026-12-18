App.Events.RESSResistantGelding = class RESSResistantGelding extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.dick > 0,
				s => s.balls === 0,
				s => s.genes === "XY",
				s => s.devotion <= 50,
				s => s.trust < -50,
				s => s.anus > 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`You come across`,
			contextualIntro(V.PC, eventSlave, true),
			`站在浴室水槽前，一条腿搭在台面上，这样 ${he} 就可以检查 ${his} 的生殖器。`
		);
		if (canSee(eventSlave)) {
			r.push(`从信息流来看，${he}显然对${he}所看到的一切感到悲痛。`);
		} else {
			r.push(`从信息流来看，${he}显然为${he}的感受感到悲伤。`);
		}
		r.push(`你看着 ${he}安静地哭泣，颤抖的手伸向 ${his}的阴囊曾经所在的位置。显然， ${he}很难接受 ${his}作为被阉割的奴隶的地位。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Abuse ${his} ass`, abuse),
			new App.Events.Result(`让${him}对${his}的性价值放心`, reassure),
			new App.Events.Result(`Comfort ${him}`, comfort)
		]);

		function abuse() {
			r = [];
			r.push(`${He} 转过身，同时`);
			if (canHear(eventSlave)) {
				r.push(`${he} hears`);
			}
			r.push(`你走进浴室，${his}脸上满是恐惧与厌恶，但你抓住${his}的肩膀，一言不发地把${his}转了回去。你拽着${him}穿过台面，直到${his}的脸位于水槽上方，然后打开水龙头。${He}在完全不解中挣扎着，你一只手把${his}的头按在正在注水的水盆上方，另一只手粗暴地摸${his}的屁股。水槽满了之后，你叫${him}像个合格的屁眼婊子一样为你掰开${his}的臀瓣。${He}犹豫了，于是你把${his}的脸按到水面下，一直按到${he}照做。你猛推`);
			if (V.PC.dick === 0) {
				r.push(`a dildo`);
			} else {
				r.push(`your member`);
			}
			r.push(`你将${his}的肛门如此粗暴地捅入，以至于${he}痉挛并反射性地试图逃开，于是你再次把${him}按入水中，直到${he}停止挣扎。接下来的十分钟里，每当${he}对肛奸表现出丝毫抗拒，${he}就会被按入水中。很快，${his}的泪水便啪嗒啪嗒地落进水槽里。下次你决定肛交${him}时，出于极度的恐惧，${he}的<span class="trust dec">顺从。</span>`);
			eventSlave.trust -= 5;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function reassure() {
			r = [];
			r.push(`${He} 转过身，同时`);
			if (canHear(eventSlave)) {
				r.push(`${he} hears`);
			}
			r.push(`你走进浴室，${his}脸上带着恐惧和厌恶，却被……吓了一跳`);
			if (canSee(eventSlave)) {
				r.push(`your gentle expression.`);
			} else {
				r.push(`因你的步伐看起来如此从容。`);
			}
			r.push(`当你给${him}一个安慰的拥抱并亲吻${his}毫无抵抗的嘴时，${He}更加震惊。${He}如此无法弄明白发生了什么，以至于${he}最终放弃并放松地靠向你。你轻轻把${him}转过去再次面向镜子，并从${his}头顶开始，极其详细地描述${his}的身体，解释${he}作为性奴有多么漂亮、多么有价值。当你正要摸到${his}的屁股时，`);
			if (canTalk(eventSlave)) {
				r.push(`${he} 用手势恳求你不要强奸 ${him} 的屁股。`);
			} else {
				if (eventSlave.lips > 70) {
					r.push(`${he} 用 ${his} 巨大的吸屌嘴唇温顺地乞求，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`${he} 透过${his}满嘴的穿孔，温顺地哀求着，`);
				} else {
					r.push(`${he} begs meekly,`);
				}
				r.push(Spoken(eventSlave, `"${Master}，求求你，求求你别肛奸我。我觉得我受不了。"`));
			}
			r.push(`你耐心地解释说，采取`);
			if (V.PC.dick === 0) {
				r.push(`任何你想塞进${his}后门的东西`);
			} else {
				r.push(`your cock`);
			}
			r.push(`是${his}的职责，然后开始用一根温柔的手指按摩${his}的括约肌，将其撑开。${He}并不享受随后的肛交，但${he}也并非真的讨厌它，而且<span class="devotion inc">开始抱有希望</span>，成为你的臀奴终究不会那么痛苦。`);
			eventSlave.devotion += 4;
			r.push(slaveSkillIncrease('anal', eventSlave, 10));
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function comfort() {
			r = [];
			r.push(`${He} 转过身，同时`);
			if (canHear(eventSlave)) {
				r.push(`${he} hears`);
			}
			r.push(`你走进浴室，${his}脸上带着恐惧和厌恶，却被……吓了一跳`);
			if (canSee(eventSlave)) {
				r.push(`your gentle expression.`);
			} else {
				r.push(`因你的步伐看起来如此从容。`);
			}
			r.push(`当你给${him}一个安慰的拥抱并亲吻${his}毫无抵抗的嘴时，${He}更加震惊。${He}如此无法弄明白发生了什么，以至于${he}最终放弃并放松地靠向你。你的手沿着${his}的身体抚摸，并深深地亲吻${his}很长一段时间，然后向${him}保证${his}对你的价值。${He}看起来困惑，但眼睛干涩地继续做${his}的事。${He}对你的恨意少了一点，但心想${he}能否在保留一些独立性的同时蒙混过关。`);
			return r;
		}
	}
};
