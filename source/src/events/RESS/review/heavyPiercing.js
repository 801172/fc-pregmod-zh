App.Events.RESSHeavyPiercing = class RESSHeavyPiercing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.piercing.vagina.weight > 1,
				s => s.piercing.nipple.weight > 1,
				s => s.piercing.genitals.weight > 1,
				s => s.devotion > 20 || s.trust < -20,
				s => s.devotion <= 50,
				s => canDoAnal(s) || canDoVaginal(s)
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`私密部位`,
			contextualIntro(V.PC, eventSlave, true),
			`被大量穿孔。这很好；它能让人注意到${his}的洞，并让${him}看起来就像${he}这个性奴隶。不过，这确实需要一些额外的维护。一天结束了，${eventSlave.slaveName}正在浴室里`
		);
		if (canSee(eventSlave)) {
			r.push(`仔细检查${his}身上的每一处穿孔。`);
		} else {
			r.push(`一丝不苟地清洁${his}的每一处穿孔。`);
		}
		r.push(`她们中的许多人经常接触液体，所以${he}会认真清洗它们。`);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`当你看着${him}时，你想到，既然${eventSlave.slaveName}还没有完全忠于你，你完全可以用各种富有创意的方式找点乐子，同时增加${his}对你的顺从。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`给${his}的穿刺增加重量，然后狠狠地fuck ${him}，让它们摇晃`, weigh, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null),
			new App.Events.Result(`用${his}穿孔固定${him}以供公共使用`, secure, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null),
		]);

		function weigh() {
			r = [];
			r.push(`你命令 ${him} 确保 ${his} 的所有穿孔都戴上环，并在 ${he} 做完后过来与你会合。${He} 走进你的办公室，${his} 脸上带着恐惧与好奇交织的神情。你把 ${him} 放在`);
			if (hasAllLimbs(eventSlave)) {
				r.push(`all fours`);
			} else {
				r.push(`the ground`);
			}
			if (hasBothLegs(eventSlave)) {
				r.push(`${his} 双腿分开，`);
			}
			if (eventSlave.belly >= 50000) {
				r.push(r.pop() + `, belly brushing the floor,`);
			}
			if (canSee(eventSlave)) {
				r.push(`blindfold ${him},`);
			}
			r.push(`然后开始将小金属砝码用短链子一个个地系在 ${his} 的穿刺上。不久之后，${his} 的乳头在拉扯下痛苦地被拉伸着，`);
			if (eventSlave.dick > 0) {
				r.push(`并且上下移动在 ${his} 阴茎上的重量，给 ${his} 带来相当大的不适。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`尽管${he}没有外部生殖器可以称重，但你确保${his}的屁股感受到灼烧。`);
			} else {
				r.push(`${his} 肉唇正在被向下拉，甚至 ${his} 阴蒂也正被痛苦地折磨着。`);
			}
			r.push(`你彻底操了${him}，猛烈撞击${him}，让重物随之晃动。${He}啜泣着哀求。<span class="devotion inc">${He}对你变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			return r;
		}

		function secure() {
			r = [];
			r.push(`你命令${him}确保${his}的所有穿孔都戴上环，然后等${he}完成后到你这来。${He}带着恐惧与好奇交织的神情走进你的办公室，${his}脸上。你领着${him}出去，把${him}固定在一间侧厅里，好让${his}的屁股呈现在任何感兴趣的人面前。${He}被迫靠一条细链保持这个确切姿势，链子系在`);
			if (eventSlave.belly > 10000) {
				r.push(`${his}凸出的肚脐和地上的一个环。`);
			} else if (eventSlave.dick > 0) {
				r.push(`${his} 龟头和地上的一个环。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`${his}的乳头和地上的一个环。`);
			} else {
				r.push(`${his}的阴道和地上的一个环。`);
			}
			r.push(`你操 ${his} ass to check the bondage; it's good. The chain is out of the way, and ${he} 滑稽地抽搐挣扎，不让它拉扯 ${him} painfully. You pull out to leave ${his} 操了她的屁股，精液从里面滴出来，然后离开 ${him} 任由不断聚集的人群摆布。 <span class="reputation inc">人群中的施虐者对此感激不已。</span>`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`他们以夺取<span class="virginity loss">处女膜和肛门处女膜${his}为乐。</span>`);
				} else if (eventSlave.vagina === 0) {
					r.push(`他们乐于宣称夺走了<span class="virginity loss">${his}的童贞。</span>`);
				} else if (eventSlave.anus === 0) {
					r.push(`他们以声称 <span class="virginity loss">${his} 的肛门处女膜为乐。</span>`);
				}
				eventSlave.vagina++;
				eventSlave.anus++;
				seX(eventSlave, "anal", "public", "penetrative", 5);
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 10, 2, -2));
				}
			} else if (canDoAnal(eventSlave)) {
				if (eventSlave.anus === 0) {
					r.push(`他们以声称 <span class="virginity loss">${his} 的肛门处女膜为乐。</span>`);
				}
				eventSlave.anus++;
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 25, 1, -2));
				}
			} else {
				if (eventSlave.vagina === 0) {
					r.push(`他们乐于宣称夺走了<span class="virginity loss">${his}的童贞。</span>`);
				}
				eventSlave.vagina++;
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 25, 0, -2));
				}
			}
			repX(2500, "event", eventSlave);
			return r;
		}
	}
};
