App.Events.RESSShiftMasturbation = class RESSShiftMasturbation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				s => [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(s.assignment),
				s => s.devotion > 20,
				s => s.trust >= -20,
				s => canDoAnal(s) || canDoVaginal(s),
				s => (s.chastityPenis !== 1 || s.dick === 0),
				canWalk,
				s => s.rules.release.masturbation === 1,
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

		const r = new SpacedTextAccumulator(node);
		r.push(`Your fucktoys have to eat, sleep, and look after themselves, just like anyone, so they can't spend every moment offering themselves to you.`);
		if (S.Concubine) {
			r.push(`你的妾室，${S.Concubine.slaveName}`);
		} else if (V.HeadGirlID !== 0) {
			r.push(`你的首席女孩，${S.HeadGirl.slaveName}`);
		} else if (V.assistant.name === "your personal assistant") {
			r.push(`Your personal assistant`);
		} else {
			r.push(`你的私人助理，${capFirstChar(V.assistant.name)}，`);
		}
		r.push(`为他们制定一个日程表，不断改变以防止这些妓女变得可预测。`);
		r.push(contextualIntro(V.PC, eventSlave, true, false, true));
		r.push(`刚刚接班。`);
		r.toParagraph();

		r.push(`而 ${he} 上班时可曾这样过。${He} 几乎像跑着一样进入你的办公室，表现出明显的性兴奋迹象，红晕明显浮现在 ${his} ${eventSlave.skin} 的脸颊上。由于 ${his} 的工作、${his} 食物中的温和药物以及 ${his} 的生活，${he} 因渴望而几乎不能控制 ${himself}。${He} 意识到你正在工作，试图让 ${himself} 镇定下来，但短暂挣扎后就放弃了，把 ${himself} 扔到沙发上。${He} 向下挪了挪，好让 ${his}`);
		if (eventSlave.butt > 5) {
			r.push(`enormous`);
		} else if (eventSlave.butt > 2) {
			r.push(`healthy`);
		} else {
			r.push(`trim`);
		}
		r.push(`臀部悬在垫子边缘外，并将 ${his} 的双腿向上向后分开`);
		if (eventSlave.belly >= 5000) {
			r.push(`在${his} ${belly}的两侧`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`belly`);
		}
		r.push(`张到最大`);
		if (eventSlave.boobs > 1000) {
			r.addToLast(`，匆忙地把${his}的奶子拨到一边`);
		}
		r.addToLast(`. ${He} 用双手疯狂地`);
		if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			if (eventSlave.hormoneBalance >= 100) {
				r.push(`摩擦 ${his} 激素失调的阴茎,`);
			} else if (eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
				r.push(`摩擦 ${his} 松软、无用的阴茎,`);
			} else if (eventSlave.balls === 0) {
				r.push(`摩擦${his}松弛、无睾丸的阴茎，`);
			} else {
				r.push(`摩擦 ${his} 柔软的阴茎,`);
			}
		} else if (eventSlave.dick > 4) {
			r.push(`手淫 ${his} 巨大的勃起,`);
		} else if (eventSlave.dick > 2) {
			r.push(`jack ${himself} off,`);
		} else if (eventSlave.dick > 0) {
			r.push(`揉搓${his}可怜的小勃起，`);
		} else if (eventSlave.vagina === -1) {
			r.push(`疯狂地揉搓${his}后穴下方的敏感部位，`);
		} else if (eventSlave.clit > 0) {
			r.push(`摩擦 ${his} 巨大、充血的阴蒂,`);
		} else if (eventSlave.labia > 0) {
			r.push(`与 ${his} 阴蒂和 ${his} 宽大的阴唇一起玩耍，`);
		} else {
			r.push(`rub ${his} pussy,`);
		}
		r.push(`但过了一会儿，${he}显然认定这种刺激还不够。${He}`);
		if (eventSlave.dick > 0) {
			r.push(`用两根手指收集从${his}龟头滴下的前列腺液。`);
		} else {
			r.push(`用两个手指猛烈地操弄 ${himself} 以收集一些女孩的润滑液。`);
		}
		r.push(`${He}把这些手指举到${his}脸前检查${his}的成果，犹豫了一下，明显决定${he}不在乎，然后伸手向下`);
		if (eventSlave.anus > 2) {
			r.push(`将它们滑入${his}松弛的屁眼。${He}因这种感觉而愉悦地叹息。`);
		} else if (eventSlave.anus > 1) {
			r.push(`把它们塞进${his}的屁股里。${He}因为临时润滑扭动了一下，但显然很享受${himself}。`);
		} else {
			r.push(`推着 ${his} 那紧绷的屁股。仅用临时润滑剂进行肛交的痛苦让 ${him} 发出一声巨大的抽泣，而 ${he} 即使在 ${he} 狂热地自慰时也忍不住流下了眼泪。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Leave ${him} to it`, leave),
			new App.Events.Result(`给予${him}一些帮助`, lend, virginityWarning()),
			new App.Events.Result(`Show the slut off`, show),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function leave() {
			const r = new SpacedTextAccumulator();
			r.push(`你还有工作要做。你无视那个不知羞耻的荡妇，她很快就 ${himself} 了，`);
			if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) { // Review! Previously: <<if ($activeSlave.dick > 0) && !canAchieveErection($activeSlave.balls == 0)>>
				r.push(`${his} 松软的阴茎在 ${his} 上滴落精液。`);
				if (eventSlave.pregKnown === 1) {
					r.push(`pregnant`);
				}
				r.push(`胃里。`);
			} else if (eventSlave.dick > 0) {
				r.push(`强烈地达到高潮，以至于 ${he} 用 ${his} 自己的精液打到了 ${himself} 的脸上。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`沉溺于肛门自慰，这是 ${his} 唯一剩下的达到高潮的途径。`);
			} else {
				r.push(`女性欢愉的气味弥漫在办公室里。`);
			}
			r.push(`${He}起身，洗掉身上的${himself}，然后又在沙发上重新摆好${his}的身体，这次慵懒地。${He}继续自慰，一只手轻轻玩弄着${himself}，并且`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`teasing`);
			} else {
				r.push(`fingering`);
			}
			r.push(`另一个手指在乳头上。`);
			r.toParagraph();
			return r.container();
		}

		function lend() {
			let didAnal = false;
			let didVaginal = false;
			const r = new SpacedTextAccumulator();
			r.push(`你站起身，嘲弄地问${him}是否需要${he}帮点忙。${He}在情欲迷蒙中瞪着你片刻，然后开心地点头，`);
			if (!canTalk(eventSlave)) {
				r.push(`gesturing ${his} thanks.`);
			} else {
				r.push(
					`squealing,`,
					Spoken(eventSlave, `"Yes please, ${Master}!"`)
				);
			}
			r.push(`${He}停止撸动，移开${his}的${hasBothArms(eventSlave) ? "hands" : "hand"}，像一具淫荡的人肉自助餐一样为你把${himself}大敞四开。你装模作样地挑选了一番，但最终选定了${his}`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 2) {
					r.push(`slutty pussy.`);
				} else if (eventSlave.vagina > 1) {
					r.push(`experienced pussy.`);
				} else {
					r.push(`tight pussy.`);
				}
				didVaginal = true;
			} else {
				if (eventSlave.anus > 2) {
					r.push(`slutty anal slit.`);
				} else if (eventSlave.anus > 1) {
					r.push(`well prepared asshole.`);
				} else {
					r.push(`still-tight butt.`);
				}
				didAnal = true;
			}
			r.push(`${He} 在向你提供 ${himself} 时稍微平静了一些，因此 ${he} 设法没有立刻达到高潮当你`);
			if (V.PC.dick === 0) {
				r.push(`把你的穿戴式假阳具推进${him}，`);
			} else {
				r.push(`将你的肉棒插入${him}，`);
			}
			r.push(`但${he}难得来了兴致。你随着节奏加快而引导${his}的手回到${his}的胯间，以此奖励${him}，这时${he}抬头看着你，脸上带着一种无言的高兴。${He}又回到`);
			if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`玩弄着${his}疲软的鸡巴，`);
			} else if (eventSlave.dick > 4) {
				r.push(`手淫 ${his} 巨大的阴茎,`);
			} else if (eventSlave.dick > 2) {
				r.push(`jerking off,`);
			} else if (eventSlave.dick > 0) {
				r.push(`挑逗${his}那少女般的小鸡巴，`);
			} else if (eventSlave.clit > 2) {
				r.push(`手淫 ${his} 荒谬的阴蒂,`);
			} else if (eventSlave.labia > 0) {
				r.push(`拨开并挑逗${his}的花瓣，`);
			} else if (eventSlave.vagina === -1) {
				r.push(`玩弄${his}的后穴，`);
			} else {
				r.push(`rubbing ${his} clit,`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`发出细碎沙哑的愉悦呻吟。`);
			} else {
				r.push(`mewling with pleasure.`);
			}
			if (didAnal) { // Review! Moved this block up from below "skips off to wash" for better flow
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			r.push(`当你终于完事时，${he} 已经相当疲惫，但 ${he} 还是设法给了 ${his}`);
			if (eventSlave.butt > 5) {
				r.push(`huge,`);
			} else if (eventSlave.butt > 2) {
				r.push(`big,`);
			} else {
				r.push(`cute,`);
			}
			r.push(`一个被操得很爽的屁股，为了你轻轻扭动，<span class="trust inc">`);
			if (canSee(eventSlave)) {
				r.push(`looking`);
			} else {
				r.push(`smiling`);
			}
			r.push(`感激地看着你，</span>，${he} 蹦跳着去清洗了。`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}

		function show() {
			const r = new SpacedTextAccumulator();
			r.push(`只需在你的办公桌前发出一个微不足道的命令，就可以秘密地将办公室摄像头连接到${his}的即兴自慰会，并将视频发送到许多公共屏幕。几分钟后，`);
			if (canSee(eventSlave)) {
				r.push(`${he}透过办公室的一面玻璃墙注意到了布置。`);
			} else {
				r.push(`你告诉那个急不可待的自慰者，${his}的演出正在整个弧形建筑群中直播。`);
			}
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishStrength > 60 && eventSlave.fetishKnown === 1) {
				r.push(`${He} 在意识到这一点后几乎立刻达到高潮，这正符合 ${his} 的癖好。`);
			} else {
				r.push(`${He}意识到这一点后停顿了一下，但还是继续做${his}的事，脸更红了。`);
			}
			r.push(`${He}甚至为${his}的观众稍微卖力表现；当${he}`);
			if (eventSlave.belly >= 120000 && eventSlave.dick > 0) {
				r.push(`高潮时，${he}确保他们能看到${his}那极度膨胀的身体因高潮而痉挛。`);
			} else if (eventSlave.belly >= 10000 && eventSlave.dick > 0) {
				r.push(`终于高潮了，${he} 试图把 ${his} 的臀部抬过 ${his} 的头顶，将精液引导进 ${his} 的嘴里。然而，${his}`);
				if (eventSlave.bellyPreg >= 5000) {
					r.push(`advanced pregnancy`);
				} else {
					r.push(`${belly} belly`);
				}
				r.push(`挫败了 ${his} 的努力，${he} 最终射在了 ${his} 的腹部下侧。${He} 用 ${his} 的手指擦掉一些精液，送到 ${his} 的嘴边，微笑着看着`);
				if (canTaste(eventSlave)) {
					r.push(`品尝。`);
				} else {
					r.push(`sensation.`);
				}
			} else if (eventSlave.dick.isBetween(0, 5) && eventSlave.belly >= 5000) {
				r.push(`终于高潮了，${he} 试图把 ${his} 的臀部抬过 ${his} 的头顶，将精液引导进 ${his} 的嘴里。然而，${he} 最终只是覆盖了 ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy`);
				} else {
					r.push(`${belly} belly`);
				}
				r.push(`in ${his} own cum.`);
			} else if (eventSlave.dick > 4 && eventSlave.belly >= 5000) {
				r.push(`终于高潮了，${he} 试图把 ${his} 的臀部抬过 ${his} 的头顶，将精液引导进 ${his} 的嘴里。${His} 的阴茎足够大，能够伸过 ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy,`);
				} else {
					r.push(`${belly} belly,`);
				}
				r.push(`让${him}把${his}的精液射进${his}等候的嘴里。`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`终于从${his}疲软的阴茎中榨出一次高潮，${he}把${his}的臀部抬到${his}头顶上方，引导它进入${his}嘴里。`);
			} else if (eventSlave.dick > 0) {
				r.push(`终于清空了${his}的睾丸，${he}把${his}的臀部抬到${his}头顶上方，引导精液进入${his}嘴里。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`高潮时，${he}确保他们能看到${his}肛交处因高潮而痉挛的样子。`);
			} else {
				r.push(`终于达到高潮，${he} 小心地舔干净 ${his} 的手，展示出 ${his} 对 ${his} 自己的享受`);
				if (canTaste(eventSlave)) {
					r.push(`品尝。`);
				} else {
					r.push(`fluids.`);
				}
			}
			r.push(`真实性很难伪造，许多观看广播的市民并不怀疑 <span class="reputation inc">你训练</span>一个不知羞耻的妓女的能力。`);
			repX(1250, "event", eventSlave);
			r.toParagraph();
			return r.container();
		}
	}
};
