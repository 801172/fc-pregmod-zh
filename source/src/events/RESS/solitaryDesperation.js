App.Events.RESSSolitaryDesperation = class RESSSolitaryDesperation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				canHear,
				hasAnyLegs,
				s => s.assignment === Job.CONFINEMENT,
				s => s.devotion <= 50,
				s => s.trust <= 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave);
		eventSlave.devotion += 4;

		let r = [];
		r.push(`在禁闭室里坐在${himself}身旁是`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		r.push(`${He}会在需要执行奴隶任务时被放出来，但除非${he}正在服侍，${he}会在一个毫无特征的牢房里度过${his}天。牢房干净干燥，但旨在完全剥夺任何精神刺激。需要仔细监控以防止精神损伤。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`当你因其他事务经过${his}的牢房时，里面传来一阵微弱的动静。`);
		if (canSee(eventSlave)) {
			r.push(`${He}一定一直在透过${his}牢门上的小孔找你。`);
		} else if (canHear(eventSlave)) {
			r.push(`${He}想必隔着门听见了你隐约的脚步声。`);
		} else {
			r.push(`${He}一定是把${himself}放在门边，以防你顺路过来。`);
		}
		r.push(`牢房上有个用来送饭的小窗口，${he}对着它大喊，显然${his}嘴就紧贴在窗口上，`);
		r.push(Spoken(eventSlave, `“请别走！只要你再待一会儿，我什么都愿意做，不管你是谁！我只是需要有人陪陪我！求你了！”`));
		App.Events.addParagraph(node, r);

		let choices = [new App.Events.Result("Keep walking", walk), new App.Events.Result(`冒充奴隶并操纵 ${him}`, impersonate)];
		if (V.PC.belly < 5000){
			if (canPenetrate(V.PC) && (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) && canWalk(eventSlave)) {
				choices.push(new App.Events.Result(`利用 ${his} 对人际接触的需求`, exploit,
					((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null));
			}
			if (V.PC.vagina !== -1){
				choices.push(new App.Events.Result(`通过给${him}一个阴道来舔，利用${his}对个人接触的需求`, lick));
			}
		}
		if (V.PC.preg > 30 && V.PC.pregMood === 1 && V.PC.boobs >= 800 && V.PC.lactation > 0 && V.PC.boobsImplant === 0) {
			choices.push(new App.Events.Result(`${He} 只需要母亲的抚慰`, mother));
		}
		App.Events.addResponses(node, choices);

		function walk() {
			r = [];
			r.push(`当你从牢门走开时，恳求变成了绝望而无助的抽泣。在接下来的几天里，可以明显看出，当${he}向你恳求时，${eventSlave.slaveName}正处在精神悬崖的边缘。<span class="mindbreak">${He}已经陷入精神失能。</span> ${He}只是个`);
			if (eventSlave.pregKnown === 1) {
				r.push(`pregnant`);
			}
			r.push(`piece of meat, now.`);
			applyMindbroken(eventSlave);
			return r;
		}

		function impersonate() {
			r = [];
			r.push(`你跪在牢门上的递送口旁`);
			if (V.PC.title === 1 || V.PC.voice === 1) {
				r.push(`通过拱城系统设置语音过滤器，让你的声音听起来像女性。`);
			} else {
				r.push(`放弃你平时命令式的女性语调，采用奴隶的语调。`);
			}
			r.push(`你同情${eventSlave.slaveName}，听着${him}倾诉${his}的心声。${He}对能够避免惩罚感到绝望，并害怕你会伤害${him}或把${him}卖给一个廉价的`);
			if (eventSlave.pregKnown === 1) {
				r.push(`妓院或伤害${his}的婴儿。`);
			} else {
				r.push(`brothel.`);
			}
			r.push(`In your`);
			if (V.PC.title === 1 || V.PC.voice === 1) {
				r.push(`fake female`);
			} else {
				r.push(`slave's`);
			}
			r.push(`声音，你鼓励${him}继续尝试，甚至给${him}一些关于如何改正${his}过错的有用建议。${He}让${himself}镇定下来，并感谢你。就在这时，你突然把门打开，`);
			if (canSee(eventSlave)) {
				r.push(`揭示你真实的身份，并让`);
			} else {
				r.push(`and let`);
			}
			r.push(`your voice return to`);
			if (V.PC.title === 1 || V.PC.voice === 1) {
				r.push(`its masculine harshness.`);
			} else {
				r.push(`那是一个自信而强大的女人的姿态。`);
			}
			r.push(`当${he}意识到这可怕的真相时，${he}一言不发地${himself}俯伏在地，恐惧得浑身发抖。<span class="trust dec">${His}对你的恐惧加深了。</span>`);
			eventSlave.trust -= 5;
			return r;
		}

		function exploit(){
			r = [];
			r.push(`你一言不发地将勃起的阳具穿过洞口，伸进牢房。停顿片刻，你感到${him}开始以近乎绝望的专注为你口交。在${his}疯狂的侍奉下，你很快达到了高潮，随后开始抽出。就在你抽身时，${he}泪流满面地恳求你别走。${He}许诺会有更好的东西，什么都行，于是你又插了回去，却发现${he}已经${his}`);
			if (canDoVaginal(eventSlave)) {
				r.push(`pussy`);
			} else {
				r.push(`ass`);
			}
			r.push(`紧紧贴在狭缝上。隔着门你没法太用力地操${him}，所以只能由${he}来出力。每当${he}对${himself}稍有仁慈，你就开始往外抽，于是${he}便将${himself}重重撞向你，撞得${he}微微啜泣，即便你正与${him}说话——而那是${he}如此需要的生命线。`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`在${his}绝望的时刻，${he}甚至会引导你的阴茎进入${his}的屁股，而无需任何提示。`);
			}
			r.push(`<span class="devotion inc">${His}对你的顺从度提高了。</span>`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`${him}让<span class="virginity loss">献出${his}的童贞和后庭初夜</span>，真是体贴，但这不会让${him}早点从那里出来。`);
					eventSlave.vagina++;
					eventSlave.anus++;
				} else if (eventSlave.vagina === 0) {
					r.push(`${him} 肯献出 <span class="virginity loss">${his} 的童贞，</span> 真是体贴，但这不会让 ${him} 更早离开那里。`);
					eventSlave.vagina++;
				} else if (eventSlave.anus === 0) {
					r.push(`${him} 肯献出 <span class="virginity loss">${his} 的肛处女，</span> 真是体贴，但这不会让 ${him} 更早离开那里。`);
					eventSlave.anus++;
				}
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				seX(eventSlave, "anal", V.PC, "penetrative");
				seX(eventSlave, "oral", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 10, 2, V.PC);
				}
			} else if (canDoAnal(eventSlave)) {
				if (eventSlave.anus === 0) {
					r.push(`${him} 肯献出 <span class="virginity loss">${his} 的肛处女，</span> 真是体贴，但这不会让 ${him} 更早离开那里。`);
					eventSlave.anus++;
				}
				seX(eventSlave, "anal", V.PC, "penetrative");
				seX(eventSlave, "oral", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 15, 1, V.PC);
				}
			} else {
				if (eventSlave.vagina === 0) {
					r.push(`${him} 肯献出 <span class="virginity loss">${his} 的童贞，</span> 真是体贴，但这不会让 ${him} 更早离开那里。`);
					eventSlave.vagina++;
				}
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				seX(eventSlave, "oral", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 15, 0, V.PC);
				}
			}
			eventSlave.devotion += 10;
			return r;
		}

		function lick() {
			eventSlave.devotion += 10;
			return `你一言不发，把急切的骚穴顶向那个洞。停顿片刻后，你感到 ${him} 开始以近乎绝望的专注为你口交。在 ${his} 疯狂的侍奉下，你很快就高潮了，随后开始起身。你一起身，${he} 就含泪求你留下。${He} 保证会做得更好，会更卖力地让你爽，于是你又把身子降回原位。保持这个姿势很费力，所以最好值得。你开始每当 ${he} 对 ${himself} 稍有留情就往后退，于是 ${he} 极其卖力地舔你，以至于 ${he} 在 ${he} 试图缓过 ${his} 的气时呜咽了一声。${his} 的嘴忙得不可开交，${he} 连跟你说话的时间都没有，而那是 ${he} 如此需要的生命线，但 ${he} 似乎并未察觉。<span class="devotion inc">${His} 对你的顺从度提高了。</span>`;
		}

		function mother() {
			eventSlave.devotion += 15;
			eventSlave.trust += 5;
			return `You reassure the frightened ${SlaveTitle(eventSlave)} and beckon ${him} to return to the hole before settling your gravid body before the door and pushing a fat, milk-laden breast through the gap. You coax the nervous ${girl} to drink ${his} fill; ${he} must be starving in there, after all. After some hesitation, you finally feel a pair of lips wrap themselves around your erect nipple and begin to drink deep. You talk to the suckling slave, explaining to ${him} just what ${he} needs to do to thrive in ${his} new life, shushing ${him} whenever ${he} tries to object and asking ${him} to just listen. Before long, your teat is drained of all its mother's milk, and as you move to shift to the other closer to the door, the desperate slave begs you not to go. You slip a hand through the slat, caressing ${his} face as you let ${him} know you're just turning around. As ${he} suckles your remaining milk, you feel ${him} <span class="trust inc">relax and lower ${his} guard.</span> ${He} needed to connect to someone and ${he} 没想到会是你，尤其是没想到会是这样。 <span class="devotion inc">${His} 愿意听你说话的意愿提高了。</span>`;
		}
	}
};
