App.Events.RESSRestrictedSmart = class RESSRestrictedSmart extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				canHear,
				s => s.assignment !== Job.QUARTER,
				s => s.rules.speech === "restrictive",
				s => s.intelligence > 15,
				s => s.trust >= -20,
				s => s.devotion <= 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`在对`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
		r.push(`你注意到${he}表现得有点奇怪。${He}几乎以狂热的专注投入检查，努力揣测你的指示，拼命抓住你说的每一个字。片刻之后，你想到${he}是个聪明的${girl}，大概正因缺少交谈而难受。当你端详${him}`);
		if (!hasAnyLegs(eventSlave)) {
			r.push(`sitting`);
			if (hasAnyArms(eventSlave)) {
				r.push(`helplessly`);
			} else {
				r.push(`limblessly`);
			}
		} else if (!canStand(eventSlave)) {
			r.push(`kneeling`);
		} else {
			r.push(`standing`);
		}
		r.push(`there, ${his}`);
		if (canSee(eventSlave)) {
			r.push(`eyes almost scream`);
		} else {
			r.push(`face almost screams`);
		}
		r.push(`向你寻求某种刺激。${His}的生活并非没有精神上的趣味，但说话是人类最典型的行为之一，而对像${him}这样聪明的人来说，被剥夺说话能力是非常难受的。哑巴奴隶也许还好受些，因为${he}同样被剥夺了通过手语进行表达的能力，而限制较少的哑奴通常可以享有这种能力。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`与${him}讨论${his}的未来`, discuss),
			canDoAnal(eventSlave)
				? new App.Events.Result(`让${him}在粗暴的肛交中说话`, buttfuck, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result(),
			canDoVaginal(eventSlave)
				? new App.Events.Result(`让${him}在激烈的性交过程中尝试说话`, fucking, eventSlave.vagina === 0 ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
		]);

		function discuss() {
			r = [];
			r.push(`你若无其事地宣布，${he}获准暂时开口说话，并且你将讨论${he}现在的处境，以及${he}认为${himself}在不久的将来会怎样。${He}对这个话题感到不安，但${he}实在太渴望交谈了，所以还是欣喜若狂。`);
			r.push(Spoken(eventSlave, `“我明白你在做什么，${Master}，”`), `${he} ${say}s 直率地。`, Spoken(eventSlave, `我将被调教成一个忠实的奴隶。`), `${He} looks thoughtful.`, Spoken(eventSlave, `"这个我来帮你处理。有我帮忙会更容易，对吧？"`), `${He} 抬起头，而你`);
			if (canSee(eventSlave)) {
				r.push(`nod in affirmation.`);
			} else {
				r.push(`acknowledge ${him}.`);
			}
			r.push(`${He}朝你露出一个懊恼的微笑，`, Spoken(eventSlave, `"一个好妓女现在就会主动给你口交，我想。所以，${Master}，请允许我${V.PC.dick === 0 ? "lick your pussy" : "suck your cock"}吧？"`));
			if (canSee(eventSlave)) {
				r.push(`You nod,`);
			} else {
				r.push(`You acknowledge,`);
			}
			r.push(`并告诉${him}规则重新生效了。`);
			if (isAmputee(eventSlave)) {
				r.push(`当你把 ${his} 无助的身躯摆好姿势，`);
			} else if (eventSlave.belly >= 300000) {
				r.push(`当${he}因为${his} ${belly}的肚子挡着而艰难地调整姿势时，`);
			} else if (!canStand(eventSlave)) {
				r.push(`当 ${he} 移动就位时，`);
			} else if (eventSlave.belly >= 10000) {
				r.push(`当 ${he} 轻轻放下 ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`bloated`);
				}
				r.push(`form to`);
				if (hasBothLegs(eventSlave)) {
					r.push(`its knees,`);
				} else {
					r.push(`the ground,`);
				}
			} else {
				r.push(`当 ${he} 趴伏在`);
				if (hasBothLegs(eventSlave)) {
					r.push(`${his} knees,`);
				} else {
					r.push(`the ground,`);
				}
			}
			r.push(`${he} <span class="devotion inc">全神贯注于眼前的任务</span>，在${him}面前拿出${his}全部出众才智，显然已决定为${himself}减轻负担而顺从${his}新生活。`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			return r;
		}

		function buttfuck() {
			r = [];
			if (isAmputee(eventSlave)) {
				r.push(`你把${his}的fuck傀儡躯干铺开`);
			} else if (!canStand(eventSlave)) {
				r.push(`你帮 ${him} 躺下，靠在`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`You tip ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`motherly`);
				} else {
					r.push(`swollen`);
				}
				r.push(`body backwards onto`);
			} else {
				r.push(`你把${him}向后推倒在`);
			}
			r.push(`你的书桌，摸索着${his}`);
			if (eventSlave.butt > 15) {
				r.push(`absurd`);
			} else if (eventSlave.butt > 10) {
				r.push(`immense`);
			} else if (eventSlave.butt > 7) {
				r.push(`huge`);
			} else if (eventSlave.butt > 4) {
				r.push(`big`);
			} else if (eventSlave.butt > 1) {
				r.push(`moderate`);
			} else {
				r.push(`meager`);
			}
			r.push(`屁股。你指示${him}，如果${he}想说话，${he}可以被允许开口，但现在还不行，因为你`);
			if (V.PC.dick === 0) {
				r.push(`将两根手指向上推入`);
			} else {
				r.push(`将你的阴茎对准`);
			}
			if (eventSlave.anus > 2) {
				r.push(`${his} gaping asshole.`);
			} else if (eventSlave.anus > 1) {
				r.push(`${his} sizable asshole.`);
			} else {
				r.push(`${his} tight asshole.`);
			}
			r.push(`当你进入${him}时，你告诉${him}现在是谈话的时候了。`);
			if (eventSlave.anus > 2) {
				r.push(`为了让性爱足够不舒服，你`);
				if (V.PC.dick === 0) {
					r.push(`finger fuck`);
				} else {
					r.push(`dick`);
				}
				r.push(`${him} without mercy.`);
			} else if (eventSlave.anus > 1) {
				r.push(`为了让性行为足够不舒服，你每次抽插时都会把自己拔出来，让 ${him} 一遍又一遍地经历最初的肛门穿透。`);
			} else {
				r.push(`${His}的屁股太紧了，仅仅一次简单的肛交就让${him}相当不适。`);
			}
			r.push(`${He}张开${his}嘴，又闭上，因你粗暴使用${his}可怜的屁股而灼痛地哼了一声，然后闭嘴了。你问${him}，${he}确定${he}没什么话要说吗，${he}发表了${his}今天唯一的一句口头评论：`, Spoken(eventSlave, `"不, ${Master}."`), `${He}明白了这里的教训：不<span class="devotion inc">顺从，</span> <span class="trust dec">就会被肏屁股。</span> 就这么简单。`);
			eventSlave.devotion += 3;
			eventSlave.trust -= 3;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function fucking() {
			r = [];
			if (isAmputee(eventSlave)) {
				r.push(`你把${his}的fuck傀儡躯干铺开`);
			} else if (!canStand(eventSlave)) {
				r.push(`你帮 ${him} 躺下，靠在`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`You tip ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`motherly`);
				} else {
					r.push(`swollen`);
				}
				r.push(`body backwards onto`);
			} else {
				r.push(`你把${him}向后推倒在`);
			}
			r.push(`你的书桌，摸索着${his}`);
			if (eventSlave.butt > 15) {
				r.push(`absurd`);
			} else if (eventSlave.butt > 10) {
				r.push(`immense`);
			} else if (eventSlave.butt > 7) {
				r.push(`huge`);
			} else if (eventSlave.butt > 4) {
				r.push(`big`);
			} else if (eventSlave.butt > 1) {
				r.push(`moderate`);
			} else {
				r.push(`meager`);
			}
			r.push(`屁股。你指示${him}，如果${he}想说话，${he}可以被允许开口，但现在还不行，因为你`);
			if (V.PC.dick === 0) {
				r.push(`push a dildo into`);
			} else {
				r.push(`将你的阴茎对准`);
			}
			r.push(`${his}`);
			if (eventSlave.anus > 2) {
				r.push(`gaping`);
			} else if (eventSlave.anus > 1) {
				r.push(`sizable`);
			} else {
				r.push(`tight`);
			}
			r.push(`阴道。当你插入${him}时，你告诉${him}现在是谈话的时候了。`);
			if (eventSlave.vagina > 2) {
				r.push(`为了让性爱足够令人难以招架，你`);
				if (V.PC.dick === 0) {
					r.push(`ram`);
				} else {
					r.push(`dick`);
				}
				r.push(`${him} without mercy.`);
			} else if (eventSlave.vagina > 1) {
				r.push(`为了让性爱足够令人难以承受，你每次抽动都完全抽出，让${him}一遍又一遍地经历最初的插入。`);
			} else {
				r.push(`${His} 的屁股紧得连最简单的 fucking 都能让 ${him} 感到无比的愉悦。`);
			}
			r.push(`${He}张开${his}嘴，又闭上，因你粗暴使用${his}身体的感觉而呻吟，然后不再尝试。你问${him}，${he}确定${he}没什么话要说吗，${he}发出一声高潮般的呻吟。<span class="devotion inc">无需多言</span>，当你的主人正<span class="trust inc">把你肏得魂飞魄散</span>时。`);
			eventSlave.devotion += 3;
			eventSlave.trust += 3;
			r.push(VCheck.Vaginal(eventSlave, 1));
			return r;
		}
	}
};
