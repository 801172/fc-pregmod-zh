App.Events.RESSTendonFall = class RESSTendonFall extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => slaveCount() > 2,
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.devotion >= -20,
				s => s.heels === 1,
				s => shoeHeelCategory(s) > 0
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

		const r = new SpacedTextAccumulator(node);
		r.push(
			`浴室里传来可怕的巨响。你冲进去，看到`,
			contextualIntro(PC, eventSlave, true),
			`无助地蜷缩在淋浴间底部，水流冲刷着 ${his}`,
		);
		if (eventSlave.belly >= 5000) {
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`gravid`);
			} else {
				r.push(`rounded`);
			}
		} else {
			r.push(`altered`);
		}
		r.push(`身体上。${He}脱下${his}的高跟鞋去洗澡，使得${him}无法独立站立。显然，${he}在试图用肥皂洗${himself}的时候失去了${his}对扶手的抓握，摔倒后似乎无法再次够到扶手将${himself}拉上来。`);
		r.push(`${He} pleads`);
		if (canTalk(eventSlave)) {
			if (eventSlave.lips > 70) {
				r.push(`穿过${his}巨大的嘴唇`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`through ${his} piercings`);
			}
			r.addToLast(`, "Help me, ${Master}!"`);
		} else {
			r.push(`和你一起，拼命比划着${his}需要帮助。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`帮${him}清理${himself}`, clean),
			(canDoVaginal(eventSlave) || canDoAnal(eventSlave))
				?	new App.Events.Result(`操被俯卧的${his}身体`, prostate, (V.PC.dick !== 0 && ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave)))) ? `此选项将夺走${his}的童贞` : null)
				:	new App.Events.Result(),
			new App.Events.Result(`Let ${him} struggle`, struggle),
		]);

		function clean() {
			const r = new SpacedTextAccumulator();
			r.push(`你走进水流中，在淋浴下坐下，把${him}拉到你腿上。${He}似乎很惊讶，并且`);
			if (canSee(eventSlave)) {
				r.push(`透过蒸汽盯着你`);
			} else {
				r.push(`gazes towards you`);
			}
			r.push(`片刻，然后红着脸移开视线。${He}期待你`);
			if (V.PC.dick === 0) {
				r.push(`骑在${his}湿漉漉的脸上，`);
			} else {
				r.push(`将你的器物插入${his}湿润的身体，`);
			}
			r.push(`, 却发现你把肥皂递给了 ${him}。${he} 清洗时，你温柔地扶着 ${him}，享受着身体的贴近与扶持。<span class="devotion inc">${He} 对你更加依恋了。</span>`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		function prostate() {
			let didVaginal = false;
			let didAnal = false;
			const r = new SpacedTextAccumulator();
			r.push(`你没有回答，走进淋浴间，站在${him}俯伏的身躯上方。你伸手向下，摸索${him}满是肥皂的身体`);
			if (V.seeRace === 1) {
				r.push(`${eventSlave.race}`);
			}
			r.push(`臀部，试探的手指朝${his}的臀沟移动。`);
			if (eventSlave.anus > 2 && canDoAnal(eventSlave)) {
				r.push(`${His} 的肛门被彻底撕裂，松弛得你的手几乎能滑进去。`);
			} else if (eventSlave.vagina > 2 && canDoVaginal(eventSlave)) {
				r.push(`${His}的阴道被彻底破坏并变得松弛，以至于你的手几乎滑入其中。`);
			} else {
				r.push(`你用手指在${him}体内逗留了一会儿，肥皂对${his}敏感内壁的刺激让${him}发出一声惊呼。`);
			}
			r.push(`当 ${he} 趴在淋浴间地板上呻吟时，你躺在 ${him} 身后，贴着 ${his} 无助的身体。`);
			if (eventSlave.belly >= 5000) {
				r.addToLast(`, your hands encircling ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`middle`);
				}
			}
			r.addToLast(`.`);
			if (V.PC.dick !== 0) {
				r.push(`你的阴茎轻松地滑入${him}`);
			} else if (V.PC.boobs >= 300) {
				r.push(`${His}柔软的背部与你坚硬的乳头接触时非常美味`);
			} else {
				r.push(`${his} 柔软臀部的轮廓贴在你的女性花瓣上，感觉十分美妙`);
			}
			r.push(`温水在你们温暖的身体上流淌，是这场令人慰藉的性爱中令人慰藉的伴奏。`);
			if (V.PC.dick === 0) {
				r.push(`你骑在 ${his} 温热湿润的身体上，直到仅凭摩擦你就达到了高潮。`);
			} else {
				r.push(`You leave a load of cum in`);
				if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
					r.push(`${his}的每个洞`);
					didVaginal = true;
					didAnal = true;
				} else if (canDoAnal(eventSlave)) {
					r.push(`${his} loosened butthole`);
					didAnal = true;
				} else {
					r.push(`${his} loosened vagina`);
					didVaginal = true;
				}
				if (V.PC.vagina !== -1) {
					r.push(`并让 ${him} 吃你的阴道以获得快速的余震，`);
				}
			}
			r.push(`然后你才扶${him}重新站起，站回${his}双脚上。${He}滴着肥皂、水和`);
			if (V.PC.dick === 0) {
				r.push(`your juices.`);
			} else {
				r.push(`ejaculate.`);
			}
			r.push(`<span class="devotion inc">${He}变得更加顺从。</span>`);
			if (didVaginal && didAnal) {
				r.push(VCheck.Both(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (didAnal ) {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		function struggle() {
			eventSlave.devotion -= 5;
			return `${He}挣扎了一会儿，直到你感到厌烦，把${him}留在那儿自己折腾。最终，${his}的剧烈扭动引来了另一名奴隶，后者帮助了${him}。奴隶之间的这种相互依赖<span class="devotion dec">降低了${his}的忠诚。</span>`;
		}
	}
};
