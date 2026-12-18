// cSpell:ignore pened

App.Events.RESSCoolerLockin = class RESSCoolerLockin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canHear,
				canSee,
				s => s.devotion <= 95,
				s => [Job.QUARTER, Job.HOUSE].includes(s.assignment),
				s => s.intelligence + s.intelligenceImplant < -50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`你正在 ${V.clubName} 中四处走动，巡视你的产业，但主要是让自己露面，这时你的私人助理悄悄提醒你。`);
		if (V.assistant.personality <= 0) {
			r.push(`"${properTitle()},"`);
		} else {
			r.push(`"Baby,"`);
		}
		r.push(`${heA} says,"`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`无法从冰箱里出来。"`);
		if (V.assistant.personality <= 0) {
			r.push(`私人助理解释道：“${He}被派去从步入式冷藏库里取些东西。${He}不小心让门在${him}身后关上了，没注意到，在里面待得太久，现在冻得搞不清怎么打开紧急释放装置。我可以远程解锁，或者你可以亲自把${him}放出来。”`);
		} else {
			r.push(`你的私人助理咯咯笑着解释道：“那个傻乎乎的${girl}被派去从步入式冷藏库里取些东西。${He}不小心让门在${him}身后关上了，没注意到，在里面待得太久，现在冻得搞不清怎么打开紧急释放装置。我可以远程解锁，或者你可以亲自过去，和${him}找点乐子。”`);
		}
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`步入式冷藏室专为你和客人的食物冷藏而设计，因为奴隶们喝的是不需要冷藏的营养液。只有仆人才有理由进去，但${he}确实被吩咐去取一些你计划中的娱乐活动所需的饮料。里面很凉，但不会结冰，所以${he}没有立即危险。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Just direct ${V.assistant.name} to let ${him} out`, direct),
			new App.Events.Result(`由你亲自放${him}出去`, yourself),
			new App.Events.Result(`因${his}的健忘惩罚${him}`, punish, virginityWarning()),
		]);


		function direct() {
			r = [];
			r.push(`${capFirstChar(V.assistant.name)}远程打开冷藏室门，并训斥${eventSlave.slaveName}。冻僵的奴隶急忙从冷气中跑出来，揉着${his}`);
			if (eventSlave.bellyPreg >= 1500) {
				r.push(`${belly} 孕腹的`);
			}
			r.push(`揉搓${eventSlave.skin}的皮肤，让它重新暖和起来。${He}冻得厉害，只能呆呆地点头听着${V.assistant.name}讲解如何操作释放装置，但下次${he}被派进去时，${he}会小心得多。`);
			return r;
		}

		function yourself() {
			r = [];
			r.push(`You're not close to the penthouse kitchen area, so it takes you some time to make your way there. By the time you get there, the poor ${girl} 正无力地拍打着冰箱门，试图引起某人的注意。 ${capFirstChar(V.assistant.name)} was right, ${he} 一定是太冷了，脑子都转不过弯来; if ${he} weren't ${he} 可能会注意到紧挨着那里的醒目释放按钮 ${he}'s striking the door. ${His} desperate ${eventSlave.skin} face is visible in the window. You hit the exterior release and the door swings open quickly, dumping ${him} into your arms.`);
			if (eventSlave.devotion < -50) {
				r.push(`尽管恨你，<span class="devotion inc">${he}仍像久别重逢的恋人般依恋着你，</span> ${his}`);
				eventSlave.devotion += 6;
			} else if (eventSlave.devotion <= 20) {
				r.push(`尽管<span class="devotion inc">${he}并未对你倾心奉献，却像久别重逢的恋人般紧紧依偎着你，</span> ${his}`);
				eventSlave.devotion += 4;
			} else {
				r.push(`${He} 紧紧依附于救星 ${his}，${his}`);
			}
			if (eventSlave.height >= 185) {
				r.push(`big cold`);
			} else if (eventSlave.height >= 160) {
				r.push(`cold`);
			} else {
				r.push(`cold little`);
			}
			if (eventSlave.belly >= 1500) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
			}
			r.push(`身体抽搐般颤抖着。${He}甚至试图钻`);
			if (V.PC.boobs >= 650) {
				r.push(`更深地夹在你的乳房之间，`);
			} else {
				r.push(`closer to you,`);
			}
			r.push(`吸收着你的温暖。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He} 颤抖着向${his}比划致谢。`);
			} else {
				r.push(
					Spoken(eventSlave, `“谢——谢谢你，${Master}。我——我不知道如果你没过来的话会发——发生什么，”`),
					`${he} ${say}，牙齿打战。`
				);
			}
			r.push(`${He} 显然完全不知道 ${V.assistant.name} 本可以随时放 ${him} 出来。你上下搓着 ${his}`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`后背，帮 ${him} 暖和起来。你指出了释放把手，${he} 急忙道歉说忘了。等 ${he} 暖和过来，你轻声叫 ${him} 回去继续干活，并轻轻推了 ${him} 一把，让 ${his}`);
			if (eventSlave.butt > 5) {
				r.push(`massive ass.`);
			} else if (eventSlave.butt > 2) {
				r.push(`big butt.`);
			} else {
				r.push(`nice little butt.`);
			}
			r.push(`${He} <span class="trust inc">感激地对你微笑</span>，然后回去拿那些饮料。`);
			eventSlave.trust += 4;
			return r;
		}

		function punish() {
			r = [];
			r.push(`你离顶层公寓的厨房区域不近，所以花了一些时间才赶到那里。等你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`get there, the poor`);
			if (eventSlave.pregKnown === 1) {
				r.push(`pregnant`);
			}
			r.push(`${girl} 有气无力地拍打着冰箱门，想引起别人的注意。你打开门时，${He} 一脸如释重负，但 ${his} 的宽慰在你随手关上门后化为灰烬。${He} 又冷又怕地发着抖，你严厉地指出位于门上高处的释放把手，然后要求 ${his}`);
			if (hasBothArms(eventSlave)) {
				r.push(`双手。你把它们绑在一起，套过释放装置，然后把 ${his} 的双腿抬离地面，让 ${his} 的背贴着冰冷的金属门，所有 ${his} 的重量都通过 ${his} 的双臂挂在释放装置上。`);
			} else {
				r.push(`手。你把它紧紧绑住，套过释放装置，然后把 ${his} 的双腿抬离地面，让 ${his} 的背贴着冰冷的金属门，所有 ${his} 的重量都通过 ${his} 的手臂挂在释放装置上。`);
			}
			r.push(`${He} doesn't struggle until you tell ${him} ${he} can leave — if ${he} 这样就能把释放装置打开了。 ${He} tries, but ${he} can't get enough leverage;`);
			if (canDoVaginal(eventSlave) || canDoAnal(eventSlave)) {
				r.push(`${his}痉挛般的挣扎随着你拉扯${his}而逐渐变弱`);
				if (eventSlave.butt > 5) {
					r.push(`massive ass`);
				} else if (eventSlave.butt > 2) {
					r.push(`big butt`);
				} else {
					r.push(`nice little butt`);
				}
				r.push(`远离门和队列`);
				if (V.PC.dick === 0) {
					r.push(`the strap-on`);
				} else {
					r.push(`your cock`);
				}
				r.push(`up with ${his}`);
				if (canDoVaginal(eventSlave)) {
					if (eventSlave.vagina > 2) {
						r.push(`loose pussy.`);
					} else if (eventSlave.vagina > 1) {
						r.push(`小穴。`);
					} else {
						r.push(`tight pussy.`);
					}
					VCheck.Vaginal(eventSlave, 1);
				} else {
					if (eventSlave.anus > 2) {
						r.push(`loose asspussy.`);
					} else if (eventSlave.anus > 1) {
						r.push(`混蛋。`);
					} else {
						r.push(`tight little asshole.`);
					}
					VCheck.Anal(eventSlave, 1);
				}
				r.push(`牙齿打战，双腿因寒冷而颤抖，${he} 在冰冷的冷藏室里被 ${!canDoVaginal(eventSlave) ? "butt" : ""} 操，吊在 ${he} 本该用来放出 ${himself} 的地方。`);
			} else if (V.PC.dick === 0) {
				r.push(`${his}痉挛般的挣扎渐渐变弱，你用假阳具戳弄${his}的敏感部位。${he}牙齿打颤，双腿冻得发抖，吊在${he}本该用来放${himself}出来的东西上，在冰冷的冷藏室里承受你的玩弄。`);
			} else {
				r.push(`${his}痉挛般的挣扎渐渐变弱，你握住自己的鸡巴搓弄，直到它硬得发胀、阵阵跳动。${he}牙齿打颤，双腿冻得发抖，吊在${he}本该用来放${himself}出来的东西上，在冰冷的冷藏室里承受你的精液。`);
			}
			r.push(`完事后，你自己动手拍了一下，放下${his}的腿，让${him}解开${himself}的挂钩，逃向外面温暖的地方。${He} <span class="trust dec">卑躬屈膝地乞求你的宽恕</span>，一边${he}揉搓着${his}`);
			if (eventSlave.belly >= 5000) {
				r.push(`${belly} ${eventSlave.skin} 腹部`);
			} else {
				r.push(`${eventSlave.skin} shoulders`);
			}
			r.push(`to warm ${himself}`);
			if (V.PC.dick > 0) {
				r.push(`向上，忽略精液`);
				if (canDoVaginal(eventSlave)) {
					if (eventSlave.vagina > 2) {
						r.push(`从 ${his}被使用过的阴道中渗出。`);
					} else if (eventSlave.vagina > 1) {
						r.push(`从${his}分开的阴道中渗出。`);
					} else {
						r.push(`填满${his}仍然紧闭的阴道。`);
					}
				} else if (canDoAnal(eventSlave)) {
					if (eventSlave.anus > 2) {
						r.push(`从 ${his}被操烂的肛门中渗出。`);
					} else if (eventSlave.anus > 1) {
						r.push(`从${his}如今大张的后穴中流出。`);
					} else {
						r.push(`填满${his}仍然紧闭的肛门。`);
					}
				} else {
					r.push(`顺着${his}的身体滴落。`);
				}
			} else {
				r.push(`起来。`);
			}
			eventSlave.trust -= 5;
			return r;
		}

		function virginityWarning() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};
