App.Events.RESSInconvenientLabia = class RESSInconvenientLabia extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.labia > 1,
				s => s.vagina >= 0,
				s => s.muscles > 5 || s.diet === "muscle building",
				s => s.belly < 10000,
				s => s.devotion > 20,
				s => s.trust > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		/* "拉下 $he 正穿着的紧身短裤" */
		if (isItemAccessible.entry("sport shorts", "clothes")) {
			if (eventSlave.boobs >= 650) {
				App.Events.drawEventArt(node, eventSlave, "穿着短裤和运动内衣");
			} else {
				App.Events.drawEventArt(node, eventSlave, "sport shorts");
			}
		} else {
			App.Events.drawEventArt(node, eventSlave, "腿套和背心");
		}

		let r = [];
		App.Events.addParagraph(node, [
			`你看到`,
			contextualIntro(V.PC, eventSlave, true),
			`${he}小心翼翼地走出健身房，仿佛${he}的${his}腹股沟有些疼痛。由于${he}是刚锻炼完，而不是做了什么能解释阴部酸痛的任务，你便走到${him}身边去查看。${He}端正地向你打了招呼，神情略带懊恼。`
		]);
		if (!canTalk(eventSlave)) {
			r.push(`${He}不耐烦地指着${his}的阴部，拉下${he}穿着的紧身短裤，露出${his}丰满的阴唇。${He}滑稽地比划着它们在${he}锻炼时晃来晃去，并表示疼痛。`);
		} else {
			if (eventSlave.lips > 70) {
				r.push(`${He} 透过 ${his} 肥厚的嘴唇含糊地说，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`${He} 透过 ${his} 巨大的穿孔口齿不清地说，`);
			}
			r.push(
				Spoken(eventSlave, `“${Master}，我的阴唇真的很大。即使在穿着压缩短裤时，在跑步机上跑步也真的很痛，”`),
				`${he} explains.`,
				Spoken(eventSlave, `"它们有点碍事。"`)
			);
		}
		r.push(`${He} 看起来有些犹豫，仿佛 ${he} 在琢磨要不要提出请求。最后 ${he} 下定了 ${his} 的决心，问道：`);
		if (!canTalk(eventSlave)) {
			r.push(`${he}朝手术室挥手，并比划着${he}知道有些奴隶会接受的阴唇整形术，问你是否能让${he}把${hers}缩小。`);
		} else {
			r.push(Spoken(eventSlave, `"我可以做阴唇整形手术吗，${Master}？这会让我的小阴唇在锻炼时轻松很多。"`));
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}做阴唇整形来解决这个问题`, labiaplasty),
			canDoVaginal(eventSlave)
				? new App.Events.Result(`让${him}知道${he}有一个美妙的阴道`, reassure, eventSlave.vagina === 0 ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result()
		]);

		function labiaplasty() {
			r = [];
			r.push(`当你表示同意时，${he}立刻高兴起来，对于一个刚得知${his}的阴道即将接受手术的${girl}来说，显得格外开心。不过话说回来，当${he}跑步时，那些巨大的阴唇总是碍着${his}的事，肯定极不舒服，所以${he}会考虑用激进的办法解决${his}的问题也不足为奇。当${he}从远程手术中出来时，${he}看起来<span class="health dec">比以往任何时候都更酸痛，</span>当然，但${he} <span class="devotion inc">感激地对你微笑</span>下次${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`meets`);
			}
			r.push(`你，并让你知道${he}真的很期待恢复得足够好，好让${him}把${his}心爱的${getWrittenTitle(eventSlave)}放进${his} <span class="orange">新近精简的屄。</span>`);
			eventSlave.devotion += 4;
			eventSlave.labia = 0;
			surgeryDamage(eventSlave, 10);
			return r;
		}

		function reassure() {
			r = [];
			r.push(`作为回答，你拥抱了${him}，并在${his}上给了${him}一个深吻`);
			if (eventSlave.lips > 70) {
				r.push(`enormous`);
			} else if (eventSlave.lips > 40) {
				r.push(`pillowlike`);
			} else if (eventSlave.lips > 20) {
				r.push(`big`);
			} else {
				r.push(`pretty`);
			}
			r.push(`嘴唇，让${his} ${eventSlave.skin}双颊泛起红晕。你的手向下游走${his}`);
			if (eventSlave.belly >= 1500) {
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				} else {
					r.push(`swollen`);
				}
			} else if (eventSlave.weight > 190) {
				r.push(`expansive`);
			} else if (eventSlave.weight > 160) {
				r.push(`ponderous`);
			} else if (eventSlave.weight > 130) {
				r.push(`big, soft`);
			} else if (eventSlave.weight > 95) {
				r.push(`plump`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.weight < -10) {
				r.push(`thin`);
			} else {
				r.push(`nice`);
			}
			r.push(`身体，最终落在${his}上`);
			if (eventSlave.butt > 15) {
				r.push(`immeasurable`);
			} else if (eventSlave.butt > 10) {
				r.push(`mind-blowing`);
			} else if (eventSlave.butt > 7) {
				r.push(`spectacular`);
			} else if (eventSlave.butt > 5) {
				r.push(`magnificent`);
			} else if (eventSlave.butt > 3) {
				r.push(`rounded`);
			} else {
				r.push(`tight`);
			}
			r.push(`屁股。你把${him}抱起贴向自己，紧紧压着${his}`);
			if (eventSlave.boobs > 2000) {
				r.push(`titanic`);
			} else if (eventSlave.boobs > 800) {
				r.push(`big`);
			} else {
				r.push(`small`);
			}
			r.push(`breasts against`);
			const bust = V.PC.boobsImplant !== 0 ? "balloons" : "bust";
			if (V.PC.boobs >= 1400) {
				r.push(`your enormous ${bust}.`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`your huge ${bust}.`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`your big ${bust}.`);
			} else if (V.PC.boobs >= 300) {
				r.push(`yours.`);
			} else if (V.PC.title === 0) {
				r.push(`your flat ones.`);
			} else {
				r.push(`your manly chest.`);
			}
			r.push(`不久之后，被 ${his} 心爱的 ${getWrittenTitle(eventSlave)} 亲吻拥抱着的 ${him} 便在你怀里像个荡妇般放浪起来，而 ${he} 背靠着墙，随后把 ${his} 双腿缠上你的腰间，让 ${his} 小穴贴上你的`);
			const body = eventSlave.bellyPreg >= 3000 ? "gravid bulk" : "distended body";
			if (V.PC.dick === 0) {
				r.push(`own.`);
				if (eventSlave.belly >= 5000) {
					r.push(`你把双手移到 ${him} 下方，以便更好地托住 ${his} ${body}。`);
				}
				r.push(`${He} 在你夹住 ${his} 疼痛的阴道时痛苦地呻吟，`);
			} else {
				r.push(`stiff prick.`);
				if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
					r.push(`你把双手移到 ${him} 下方，以便更好地托住 ${his} ${body}。`);
				}
				r.push(`当你挤过${his}疼痛的阴唇时，${He}痛得倒吸一口气，`);
			}
			r.push(`但不久之后，${he}便让${his}背抵着墙，磨蹭着你，借着${his}强壮双腿的环抱提供力量，猛烈地抽插起来。当${he}终于从墙上滑下来重新站好时，${his}脸上带着<span class="devotion inc">深切的快感</span>，${he}让你知道${he}明白你的意思，而且${he}会忍受花瓣的酸痛，因为${his} ${getWrittenTitle(eventSlave)}更喜欢${him}那样。`);
			r.push(VCheck.Vaginal(eventSlave, 1));
			eventSlave.devotion += 4;
			return r;
		}
	}
};
