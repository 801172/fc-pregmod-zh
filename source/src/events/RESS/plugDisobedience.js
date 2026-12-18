App.Events.RESSPlugDisobedience = class RESSPlugDisobedience extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canMove,
				s => plugWidth(s) > 1 || plugLength(s) > 0,
				s => s.devotion <= 20,
				s => s.trust >= -50,
				s => s.anus < 3,
				s => s.assignment !== Job.CONFINEMENT,
				isSlaveAvailable,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`一天早晨，你看到`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		if (!canWalk(eventSlave)) {
			r.push(`crawl`);
		} else if (canMove(eventSlave) && eventSlave.rules.mobility === "permissive") {
			r.push(`hobble`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			r.push(`totter`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`waddle`);
		} else {
			r.push(`walk`);
		}
		r.push(`匆匆从你的门前经过，仿佛 ${he} 不想让你注意到 ${him}。当然，这反而让你注意到了 ${him}，于是你命令 ${him} 进来。当 ${he} 不情愿地服从时，你注意到 ${his} ${canWalk(eventSlave) ? "gait" : "movements"} 有些不对劲。${He} 应该会因为那`);
		if (plugWidth(eventSlave) > 1 && plugLength(eventSlave) > 0) {
			r.push(`massive`);
		} else if (plugLength(eventSlave) > 0) {
			r.push(`long`);
		} else {
			r.push(`big`);
		}
		r.push(`必须穿戴${he}的肛塞，但${he}似乎没有。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`你命令 ${him} 转过身，把 ${his} 肛门呈上接受检查。${He} 并不算拒绝，但 ${he} 也没有服从。${He} 固执地把 ${his} 屁股背对着你，还稍稍后退。你三步跨过你们之间的距离，用一只临床检查般的手`);
		if (plugLength(eventSlave) > 0) {
			r.push(`横过惊恐奴隶的下腹。`);
		} else {
			r.push(`在惊恐的奴隶的臀部之间。`);
		}
		r.push(`正如你所怀疑的，${he} 并没有佩戴 ${his} 的肛塞。`);
		if (!canTalk(eventSlave)) {
			r.push(`${He} 可怜地比划着，抱怨塞子疼。`);
		} else {
			r.push(`${He} whines pitifully,`);
			r.push(Spoken(eventSlave, `"那东西很痛，${Master}。我的屁眼受不了那么大。请不要逼我戴它。"`));
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`伤害是 ${his} 的职责`, hurt),
			new App.Events.Result(`惩罚${him}的不服从，但处理${his}的肛门疼痛`, punish),
			new App.Events.Result(`处理 ${his} 令人担忧的肛门疼痛`, address),
		]);

		function hurt() {
			r = [];
			r.push(`Without a word, you`);
			if (V.PC.dick === 0) {
				r.push(`戴上一根布满残忍凸节的假阳具，`);
			}
			r.push(`把${him}扔到沙发上，一手抓住${his}的两只脚踝，把它们强行压到${his}的头顶上方，让${his}那可怜又注定遭殃的屁眼完全无法防备。然后你朝${his}的穴口吐了口唾沫，握住你的`);
			if (V.PC.dick === 0) {
				r.push(`instrument,`);
			} else {
				r.push(`rock-hard dick,`);
				if (V.PC.vagina !== -1) {
					r.push(`收集一点你自己的淫水，涂在你的龟头上，`);
				}
			}
			r.push(`把它塞进扭动挣扎的奴隶${girl}痉挛的直肠里。你具备必要的技巧，能准确判断肛交疼痛与肛交损伤之间的界限，并让${his}刚好逼近那条线。漫长的肛奸进行到一半时，${he}放弃了挣扎，只是浑身瘫软地抽泣。${He}<span class="trust dec">惧怕你，</span>并且也开始<span class="flaw gain">厌恶肛交。</span>`);
			eventSlave.trust -= 5;
			eventSlave.sexualFlaw = "hates anal";
			seX(eventSlave, "anal", V.PC, "penetrative");
			return r;
		}

		function punish() {
			r = [];
			r.push(`你耐心而平静地向${him}解释，不服从命令是不可接受的，但${his}的肛塞造成过于剧烈的疼痛也说明有些不对劲。首先，你告知${him}，${he}必须因为不服从命令而受到惩罚，因为${he}本应把${his}的麻烦带给你，而不是违抗命令。你让${him}弯下腰时，${He}几乎是心甘情愿的`);
			if (eventSlave.belly >= 300000) {
				r.push(`${his} ${belly} middle`);
			} else {
				r.push(`the desk`);
			}
			r.push(`并狠狠地打${his}的臀部，${his}不知该怨恨这体罚，还是该感激你克制的回应。等你把${his}的屁股打够后，${he}惊讶地感到一根冰凉、涂了润滑剂的手指正慢慢探入${his}的肛门。${He}略微僵了一下，但最终放松到能容纳一根手指，然后两根，最后三根，之后你轻柔而缓慢地放入${his}的肛塞。你善意地指导${him}，将来${he}凭${his}自己动手插入时该如何放松。${He}<span class="devotion inc">感激</span>你的处理方式。`);
			eventSlave.devotion += 4;
			return r;
		}

		function address() {
			eventSlave.trust += 4;
			return `你善意地讲解了如何放松并为这种插入做好准备。${He} 已经被告知过了，但你让 ${him} 取来 ${his} 肛塞，并在你面前把步骤走一遍，好让你检查 ${his} 的做法。${He} 离开时被提醒该如何佩戴 ${his} 肛塞，但 <span class="trust inc">暗自松了口气</span>，${he} 的不服从只挨了一顿训斥就蒙混过去了。`;
		}
	}
};
