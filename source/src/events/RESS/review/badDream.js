// cSpell:ignore anyth

App.Events.RESSBadDream = class RESSBadDream extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => canTalk(s, false),
				s => s.assignment !== Job.QUARTER,
				s => s.devotion <= 20,
				s => s.trust < -20,
				s => s.rules.living === "spare",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`深夜经过奴隶宿舍附近时，你听到里面传来一声细微的哭泣。这很奇怪；住在那里的大多数奴隶要么没兴趣，要么不被允许在半夜发生性行为，而且无论如何，那声音听起来不像欢愉。你往里看，看到门附近有个抽搐般的动作。那是`,
			App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","),
			`而且 ${he} 显然在做噩梦。${He} 抬起`
		);
		if (hasBothArms(eventSlave)) {
			r.push(`an`);
		} else {
			r.push(`${his}`);
		}
		r.push(`手臂挥动，像是要挡开某种想象中的危险，结果把床单推到了${his}的腰间。${He}和你所有的奴隶一样裸睡，这一动作使${his}暴露出来。`);
		if (eventSlave.boobs > 2000) {
			r.push(`udders`);
		} else if (eventSlave.boobs > 1000) {
			r.push(`heavy breasts`);
		} else if (eventSlave.boobs > 400) {
			r.push(`boobs`);
		} else {
			r.push(`little tits`);
		}
		if (eventSlave.belly >= 5000) {
			r.push(`and ${belly}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`belly`);
		}
		r.push(`吹向凉爽的夜风。低沉的蓝色光线勾勒出${his}的乳头，它们`);
		if (eventSlave.nipples !== "fuckable") {
			r.push(`stiffen`);
		} else {
			r.push(`swell`);
		}
		r.push(`面对温度的骤变，`);
		switch (eventSlave.nipples) {
			case "tiny":
				r.push(`竖起成为小花蕾。`);
				break;
			case "flat":
				r.push(`在${his}乳晕的衬托下显露出来。`);
				break;
			case "puffy":
				r.push(`那对更加向外凸出的丰满隆起。`);
				break;
			case "partially inverted":
				r.push(`才刚刚开始从内陷中探出。`);
				break;
			case "inverted":
				r.push(`由它们内陷的形状形成的双峰变得更加突出。`);
				break;
			case "huge":
				r.push(`变得如此巨大，在 ${his} 的床上投下长长的影子。`);
				break;
			case "fuckable":
				r.push(`可被插入的孔洞逐渐闭合并开始向外突出。`);
				break;
			default:
				r.push(`becoming attractively erect.`);
		}
		r.push(`仍在梦中，${he}紧握着${his}`);
		if (hasBothArms(eventSlave)) {
			r.push(`arms`);
		} else {
			r.push(`arm`);
		}
		r.push(`protectively over ${his}`);
		if (eventSlave.pregKnown === 1) {
			r.push(`unborn`);
			if (eventSlave.pregType > 1) {
				r.push(`children,`);
			} else {
				r.push(`child,`);
			}
		} else {
			r.push(`vulnerable chest,`);
		}
		r.push(`然后滚向一侧。${he}半蜷成胎儿姿势，把${his}的头转向${his}的枕头，喃喃着`);
		if (eventSlave.accent <= 2) {
			r.push(Spoken(eventSlave, `“不、不——求你了不要——我、我什么都愿意做——不……”`));
		} else {
			r.push(`用${his}的母语恳切地抗议。`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
		/* TODO: add a positive variant */
			new App.Events.Result(`Let ${him} be`, leave),
			new App.Events.Result(`Hug ${him}`, hug),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`Rape ${him}`, rape, ((eventSlave.vagina === 0 && canDoVaginal(eventSlave)) || (eventSlave.anus === 0) && canDoAnal(eventSlave)) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
		]);

		function leave() {
			return `你决定，最好不要打扰${his}不安的睡眠。你多欣赏了一会儿那迷人的景象，然后转身走向自己的床。第二天早上，${eventSlave.slaveName}似乎完全不记得这个噩梦了。`;
		}

		function hug() {
			r = [];
			r.push(`你伸手去拥抱${him}，但你的手一碰到${his}的肩膀，${he}就本能地扭动挣脱。`);
			if (canSee(eventSlave)) {
				r.push(`${His}猛地睁开眼睛，疯狂地寻找${his}的袭击者。看到是你后，${he}尖叫起来，更加拼命地手脚并用往后退。退开几英尺后，${he}才勉强恢复${his}理智，让${himself}停下来并停止尖叫，但${he}仍在抽泣，惊恐地盯着你。`);
			} else {
				r.push(`${He}疯狂地摸索着${his}的袭击者，随后碰到了你。${He}尖叫着爬开，直到${he}撞上最近的固体物体才停下。`);
				if (canHear(eventSlave)) {
					r.push(`直到你喊了好几声表明是自己后，${he}才停止尖叫，但${he}仍继续抽泣，惊恐地听着你的每一次呼吸。`);
				} else {
					r.push(`把${himself}喊得嗓子嘶哑后，${he}意识到${his}的袭击已经突然结束，于是用颤抖的手轻轻摸索${his}的周围，发现${himself}回到了${his}的房间。`);
				}
			}
			r.push(`${He}僵在原地，你慢慢向${him}走近，轻轻拥抱了${him}。${His}的泪水渐渐止住，但${he}仍未放松，`);
			if (canSee(eventSlave)) {
				r.push(`remaining dumbly stiff`);
			} else {
				r.push(`继续恐惧地颤抖`);
			}
			r.push(`在你的怀抱中。最终你放开了${him}，${he}可怜巴巴地爬回${his}的床单下，仍在轻声啜泣。看来${he}<span class="trust dec">比以往更害怕你</span>了，如果你以为一个简单的拥抱就能让${him}回心转意，那你就错了。`);
			if (canSee(eventSlave)) {
				eventSlave.trust -= 4;
			} else if (canHear(eventSlave)) {
				eventSlave.trust -= 5;
			} else {
				eventSlave.trust -= 6;
			}
			return r;
		}

		function rape() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你一把扯下${him}身上的床单，把${his}靠上的肩膀向下按，让${his}的脸埋进枕头里，然后双膝压到${his}两腿之间，将它们分开以强行撑开${hers}。你用没有控制${his}躯干的那只手去摸索${his}`); // TODO: add support for one-handed PC?
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 2) {
					r.push(`amusingly loose cunt`);
				} else if (eventSlave.vagina > 1) {
					r.push(`large womanhood`);
				} else if (eventSlave.vagina > 0) {
					r.push(`tight pussy`);
				} else {
					r.push(`poor virgin pussy`);
				}
			} else {
				if (eventSlave.anus > 2) {
					r.push(`amusingly broad asshole`);
				} else if (eventSlave.anus > 1) {
					r.push(`big butthole`);
				} else if (eventSlave.anus > 0) {
					r.push(`tight rosebud`);
				} else {
					r.push(`poor virgin anus`);
				}
			}
			r.push(`在黑暗中，${he}开始<span class="trust dec">挣扎并尖叫</span>。当${he}感觉到你粗糙的手指在摸索，然后找到${his}时，${He}彻底清醒过来`);
			if (eventSlave.vagina >= 0 && canDoVaginal(eventSlave)) {
				r.push(`vagina,`);
			} else {
				r.push(`crinkled hole,`);
			}
			r.push(`而${his}的声音越来越大，大到令人烦躁。你把${his}的脸塞进枕头里，毫不留情地干${him}，每当${he}挣扎得太厉害时就用枕头阻断${his}的呼吸，直到逼近的窒息迫使${him}安静下来，像听话的小婊子一样承受。`);
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`<span class="devotion dec">有时梦想确实会成真。</span>`]);
			App.Events.addParagraph(frag, [VCheck.Simple(eventSlave, 1)]);
			eventSlave.trust -= 4;
			eventSlave.devotion -= 4;
			return frag;
		}
	}
};
