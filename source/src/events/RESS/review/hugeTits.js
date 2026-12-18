App.Events.RESSHugeTits = class RESSHugeTits extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.boobAccessibility !== 1,
			() => V.ballsAccessibility !== 1,
			() => V.pregAccessibility !== 1,
			() => slaveCount() > 2,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.boobs > 10000,
				s => s.devotion >= -20,
				s => (canDoAnal(s) || canDoVaginal(s))
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`淋浴间里传来可怕的巨响。你冲进去，看到`,
			contextualIntro(V.PC, eventSlave, true),
			`脸朝下，浑身是肥皂。${He}没有受伤，但${his}的乳房太大了，尽管${he}满身泡沫，${he}似乎还是站不起来了。${His}的乳房把${him}压在地上，${his}的腿伸在淋浴间外。${He}恳求道`
		);
		if (eventSlave.lips > 70) {
			r.push(`穿过${his}巨大的嘴唇，`);
		} else if ((eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2)) {
			r.push(`through ${his} piercings,`);
		} else {
			r.push(`piteously,`);
		}
		r.push(Spoken(eventSlave, `"Help me, ${Master}!"`));

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`与 ${him} 一起洗澡`, join, virginityWarning()),
			new App.Events.Result(`操被束缚的${his}身体`, immobilized, ((eventSlave.anus === 0) || (eventSlave.vagina === 0)) ? `此选项将夺走${his}的童贞` : null),
			new App.Events.Result(`让 ${him} 自己想办法`, figure),
		]);

		function virginityWarning() {
			if ((eventSlave.vagina === 0) && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			} else if ((eventSlave.vagina === -1) && (eventSlave.anus === 0) && canDoAnal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function join() {
			r = [];
			r.push(`你走进流水中，以夸张的殷勤扶${him}站到${his}脚边。${He}似乎很惊讶`);
			if (canSee(eventSlave)) {
				r.push(`and stares at`);
			} else {
				r.push(`faces`);
			}
			r.push(`透过蒸汽看了你一会儿，然后红着脸移开了视线。不久，你便将${his}抵在淋浴间的墙上，${his}那对硕大的乳房`);
			if (eventSlave.belly >= 5000) {
				r.push(`and ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			}
			r.push(`在你们做爱时，她们滑稽地在你们之间滑动，带来一种有趣的挑战。${He}很快就来了，而对${his}巨大而肥皂泡般的乳头进行短暂的按摩，则引发了阵阵抽搐的余波高潮。`);
			if (canSee(eventSlave)) {
				r.push(`${His} ${App.Desc.eyesColor(eventSlave)}直视你的眼睛`);
			} else {
				r.push(`你凝视着 ${his} ${App.Desc.eyesColor(eventSlave)}`);
			}
			r.push(`当${he}因过度刺激而扭动时，<span class="devotion inc">${his}对你掌管${his}的快感完全信任。</span>`);
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.devotion += 4;
			return r;
		}

		function immobilized() {
			let didAnal = false;
			let didVaginal = false;
			r = [];
			r.push(`你没有回答，摸索着${his}沾满肥皂`);
			if (V.seeRace === 1) {
				r.push(eventSlave.race);
			}
			r.push(`buttocks.`);
			if ((eventSlave.anus > 2) && canDoAnal(eventSlave)) {
				r.push(`${His} 的肛门被彻底撕裂，松弛得你的手几乎能滑进去。`);
			} else if ((eventSlave.vagina > 2) && canDoVaginal(eventSlave)) {
				r.push(`${His}的阴道被彻底破坏并变得松弛，以至于你的手几乎滑入其中。`);
			} else {
				r.push(`你用手指插弄了${him}一会儿，肥皂刺激${his}敏感内壁的刺痛让${him}倒吸一口气。`);
			}
			r.push(`你当然可以随时把${him}绑起来，随心所欲地玩弄${him}，但来回滑动在${his}那充满泡沫的身体上也挺舒服的。`);
			if (V.PC.dick === 0) {
				r.push(`你骑在 ${him} 上直到你达到高潮`);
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
			} else if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.devotion += 4;
			return r;
		}

		function figure() {
			eventSlave.devotion -= 5;
			return `${He}磨蹭了好一阵子，直到你失去了兴趣，把${him}留给自己处理。最终，${his}的呻吟声引来了另一名奴隶，${him}帮了忙。奴隶之间的这种相互依赖<span class="devotion dec">降低了${his}的忠诚度。</span>`;
		}
	}
};
