// cSpell:ignore AAGHHH

App.Events.RESSVocalDisobedience = class RESSVocalDisobedience extends App.Events.BaseEvent {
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
				s => s.devotion < -50,
				s => s.trust >= -20,
				s => s.rules.speech === "restrictive"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const rudeTitle = eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master;
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`一天早上，尽管${he}不被允许在未先被问话时开口，`,
			contextualIntro(V.PC, eventSlave, true),
		);
		if (canSee(eventSlave)) {
			r.push(`直视你的眼睛`);
		} else {
			r.push(`faces you`);
		}
		r.push(`and asks`);
		if (SlaveStatsChecker.checkForLisp(eventSlave)) {
			r.push(`boldly through ${his}`);
			if (eventSlave.lips > 70) {
				r.push(`巨大而适合吮吸阴茎的嘴唇，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`inconvenient oral piercings,`);
			} else {
				r.push(`lisp,`);
			}
			r.push(
				Spoken(eventSlave, `"我累了，今天能请个假吗？"`),
				`${He} 甚至没有叫你${getWrittenTitle(eventSlave)}。`
			);
		} else {
			r.push(
				`boldly,`,
				Spoken(eventSlave, `我累了，今天能休息吗，${rudeTitle}？`)
			);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}一顿狠狠的打屁股`, spanking, virginityWarning()),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`判处${him}供公众使用`, sentence, virginityWarning())
				: new App.Events.Result(),
			new App.Events.Result(`给${him}放一天假`, off),
		]);

		function virginityWarning() {
			if ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function spanking() {
			r = [];
			if (hasAnyLegs(eventSlave)) {
				r.push(`你把抗议的奴隶绑在你的桌子上`);
				if (eventSlave.belly >= 5000) {
					r.push(`${his}的胸部抵在桌面上，${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`腹部垂向一侧，以至于`);
				} else {
					r.push(`使${his}的胸部贴着桌面，并且`);
				}
				r.push(`${he} 直立着，把 ${his} 屁股撅在空中。`);
			} else {
				if (eventSlave.belly >= 300000) {
					r.push(`你小心翼翼地把那具反抗着、毫无防备的躯干平衡在${his}自己的${belly}上`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy.`);
					} else {
						r.push(`胃里。`);
					}
				} else if (eventSlave.belly >= 5000) {
					r.push(`你将抗议着、毫无防备的躯干放在你的腿上，面朝下，${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`肚子在你的双腿之间。`);
				} else {
					r.push(`你把那具抗议着、毫无防备的躯干面朝下放到你的桌上。`);
				}
			}
			r.push(`你狠狠地打 ${him} 的屁股，把 ${his} 的臀部打得通红。${He} 必须数着每一下，否则 ${his} 惩罚就得从头开始。${he} 抽泣着数道`);
			if (eventSlave.lips > 70) {
				r.push(`透过${his}巨大、擅长吮吸阴茎的嘴唇，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`穿过${his}碍事的口部穿孔`);
			}
			r.push(
				Spoken(eventSlave, `"Six, AAGHHH, seven, AAGHHH, seven"`),
				`然后意识到${his}的错误并求饶——当然是徒劳的。你用粗暴的方式解决了${him}`
			);
			if (canDoVaginal(eventSlave)) {
				r.push(`操，${him} 每次你抚摸 ${his} 疼痛的臀部时，都会反抗 ${his} 的束缚。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				r.push(`肛交，每次你顶进${his}酸痛的臀部时，${him}都会在${his}束缚中猛地一颤。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`${canPenetrateThroat(V.PC) ? `throatfuck` : `facefuck`}，每次你整根插入并拍打 ${his} 的屁股时，${him} 都会在 ${his} 的束缚中猛地一颤。`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			r.push(`<span class="trust dec">${He}从这次经历中学到了东西。</span>`);
			eventSlave.trust -= 5;
			return r;
		}

		function sentence() {
			r = [];
			r.push(`当 ${he}`);
			if (canSee(eventSlave)) {
				r.push(`看到${he}被带到性爱隔间，`);
			} else if (canHear(eventSlave)) {
				r.push(`听到公共性爱厅堂的声音，`);
			} else {
				r.push(`终于弄清了${his}的目的地，`);
			}
			r.push(`${he}开始哭泣。${He}恳求`);
			if (eventSlave.lips > 70) {
				r.push(`透过${his}巨大、擅长吮吸阴茎的嘴唇，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`穿过${his}碍事的口部穿孔，`);
			} else {
				r.push(`through ${his} tears,`);
			}
			r.push(
				Spoken(eventSlave, `“求你了，不要，${Master}，我会乖乖的——”`),
				`但当机器在 ${his} 头部周围合拢时，话被截断了。它将提供 ${his}`
			);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(`ass and pussy`);
			} else if (canDoAnal(eventSlave)) {
				r.push(`ass`);
			} else {
				r.push(`pussy`);
			}
			r.push(`向任何为本週剩余时间付钱的人，并保证 ${him} 有饭吃、被清洗干净。${His} 的世界将只剩下寂静、毫无特征的黑暗和鸡巴。<span class="cash inc">你从 ${him} 身上赚了一些钱，</span> 到夜晚结束时 ${his}`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(`holes get`);
			} else {
				r.push(`hole gets`);
			}
			if ((canDoAnal(eventSlave) && eventSlave.anus === 0) || (canDoVaginal(eventSlave) && eventSlave.vagina === 0)) {
				r.push(`well stretched.`);
			} else {
				r.push(`<span class="lime">充分拉伸。</span>`);
			}
			r.push(`<span class="devotion inc">${He}从这次经历中吸取了教训。</span>`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`<span class="virginity loss">${He}失去了${his}的处女膜和肛门处女膜。</span>`);
				} else if (eventSlave.vagina === 0) {
					r.push(`<span class="virginity loss">${He}失去了${his}的童贞。</span>`);
				} else if (eventSlave.anus === 0) {
					r.push(`<span class="virginity loss"> ${He}失去了${his}的肛门处女膜。</span>`);
				}
				eventSlave.vagina++;
				eventSlave.anus++;
				seX(eventSlave, "vaginal", "public", "penetrative", 10);
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 25, 2, -2));
				}
			} else if (canDoAnal(eventSlave)) {
				if (eventSlave.anus === 0) {
					r.push(`<span class="virginity loss"> ${He}失去了${his}的肛门处女膜。</span>`);
				}
				eventSlave.anus++;
				seX(eventSlave, "anal", "public", "penetrative", 5);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 50, 1, -2));
				}
			} else {
				if (eventSlave.vagina === 0) {
					r.push(`<span class="virginity loss">${He}失去了${his}的童贞。</span>`);
				}
				eventSlave.vagina++;
				seX(eventSlave, "vaginal", "public", "penetrative", 20);
				if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
					r.push(knockMeUp(eventSlave, 50, 0, -2));
				}
			}
			eventSlave.devotion += 4;
			cashX(50, "event", eventSlave);
			return r;
		}

		function off() {
			eventSlave.devotion -= 5;
			let r = [];
			r.push(`${He} 高高兴兴地蹦跳着离开，余下一天都懒散地消磨过去。${His}对你的服从<span class="devotion dec">下降了。</span>`);
			r.push(newRumor.weakness());
			return r;
		}
	}
};
