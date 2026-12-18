App.Events.RESSMindbrokenMorning = class RESSMindbrokenMorning extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.weatherToday.severity < 3
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish === Fetish.MINDBROKEN,
				canWalk,
				s => s.clothes !== "a Fuckdoll suit",
				isFaceVisible
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];

		r.push(`这是一个阳光明媚的早晨，天气难得温和，而你像往常一样被困在办公桌前。早餐时间过后，奴隶们照例匆匆离开厨房，你看到一个奴隶脱离队伍，在阳台上站了一会儿，让光线照在${his}脸上。你没怎么在意这种小事，但随后注意到那是`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`你走出去，发现 ${he} 正仰望着太阳，${his} ${App.Desc.eyesColor(eventSlave)} 闭着，任由温暖和光线笼罩 ${his}`);
		if (eventSlave.face > 95) {
			r.push(`incredible`);
		} else if (eventSlave.face > 40) {
			r.push(`gorgeous`);
		} else if (eventSlave.face > 10) {
			r.push(`pretty`);
		} else {
			r.push(`homely`);
		}
		if (eventSlave.belly >= 5000) {
			r.push(`脸和紧绷的、${belly}圆隆的腹部`);
		} else {
			r.push(`脸上。`);
		}
		r.push(`${He}今天还没有完全为${his}做好准备，${his} ${eventSlave.skin}皮肤洁净，几乎一丝不挂。尽管${his}剩余的心智能力所剩无几，${he}似乎仍能享受到阳光带来的微小愉悦。这很可能是${he}今天唯一能感受到的乐事。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Let ${him} be`, leave),
			(canDoVaginal(eventSlave) || canDoAnal(eventSlave))
				? new App.Events.Result(`看看高潮能否让 ${him} 高兴起来`, orgasm, virginityWarning())
				: new App.Events.Result(),
		]);

		function leave() {
			if (eventSlave.relationship === -3) {
				if (eventSlave.kindness) {
					eventSlave.kindness += 2;
				} else {
					eventSlave.kindness = 2;
				}
			}
			return `确信无需立即干预后，你回到办公桌前。几分钟后，${he}走进来，完成准备并开始工作，省得${V.assistant.name}再去指挥${him}。那个被摧毁的奴隶经过你的办公室时，你有一瞬间觉得看到${his}眼中闪着一点湿润，但很快纠正了自己：那只是生态建筑玻璃墙的反光。${He}准时到达${his}岗位，今天没人注意到${him}有任何异常。`;
		}

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function orgasm() {
			r = [];
			r.push(`你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`双手环抱 ${his}`);
			if (eventSlave.belly >= 150000) {
				r.push(`${belly} distended`);
			} else if (eventSlave.weight > 95) {
				r.push(`fat`);
			} else if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy-swollen`);
				} else if (eventSlave.bellyImplant >= 3000) {
					r.push(`implant-swollen`);
				} else {
					r.push(`${eventSlave.inflationType}-bloated`);
				}
			} else if (eventSlave.weight > 30) {
				r.push(`pudgy`);
			} else if (eventSlave.waist < -95) {
				r.push(`cartoonishly narrow`);
			} else if (eventSlave.muscles > 30) {
				r.push(`ripped`);
			} else if (eventSlave.waist < -10) {
				r.push(`wasp`);
			} else if (eventSlave.weight > 10) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else if (eventSlave.weight >= -10) {
				r.push(`trim`);
			} else {
				r.push(`skinny`);
			}
			r.push(`腰部，感受着 ${his} 肌肤的温暖，轻轻向前迈步，直到 ${he} 位于你和阳台栏杆之间。${He} 默默地顺从着，除了遵从你关于 ${he} 该往哪去的指示之外，没有任何反应。例如，当 ${he} 感到`);
			if (V.PC.dick === 0) {
				r.push(`the phallus`);
			} else {
				r.push(`your hardening dick`);
			}
			r.push(`紧贴着${him}，${he}`);
			if (eventSlave.height >= 170) {
				r.push(`不自觉地向前倾身，翘起 ${his} 的臀部以调整 ${himself} 的位置`);
			} else {
				r.push(`踮起${his}的脚尖，把${his}矮小的身体带到合适的高度`);
			}
			if (canDoVaginal(eventSlave)) {
				r.push(`for penetration. ${His}`);
				if (eventSlave.vagina > 2) {
					r.push(`loose cunt`);
				} else if (eventSlave.vagina > 1) {
					r.push(`pussy`);
				} else {
					r.push(`tight little pussy`);
				}
				r.push(`已经因期待而湿润，使进入变得容易。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(`用于肛交。${He}放松${his}`);
				if (eventSlave.anus > 2) {
					r.push(`loose anus`);
				} else if (eventSlave.anus > 1) {
					r.push(`asshole`);
				} else {
					r.push(`tight little asshole`);
				}
				r.push(`完全，使进入变得容易。`);
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`你的手游走着，挑逗着 ${his} ${eventSlave.nipples} 的乳头，`);
			if (eventSlave.boobs > 1000) {
				r.push(`托起 ${his} 的丰满乳房，`);
			} else if (eventSlave.boobs > 300) {
				r.push(`挤压 ${his} 健康的乳房,`);
			} else {
				r.push(`压着${him}平坦的胸部，`);
			}
			if (eventSlave.belly >= 1500) {
				r.push(`massaging ${his} rounded`);
				if (eventSlave.belly > 10000) {
					r.push(`肚子，并抚弄${his}凸出的肚脐。`);
				} else {
					r.push(`腹部。`);
				}
			} else {
				r.push(`and`);
				if (eventSlave.weight > 130) {
					r.push(`抚摸着${his}巨大的肚子。`);
				} else if (eventSlave.weight > 95) {
					r.push(`抚摸着${his}肥胖的肚子。`);
				} else if (eventSlave.muscles > 30) {
					r.push(`fondling ${his} abs.`);
				} else if (eventSlave.weight > 10) {
					r.push(`抚摸着${his}丰腴的肚子。`);
				} else {
					r.push(`抚摸 ${his} 平坦的腹部。`);
				}
			}
			r.push(`${His} 即使 ${his} 的身体有了反应，脸上依然自得而无动于衷，`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`因为${his}的身体已经习惯于它的阴茎被忽视，而更倾向于${his}的。`);
				if (eventSlave.vagina > -1) {
					r.push(`小穴。`);
				} else {
					r.push(`asspussy.`);
				}
			} else if (eventSlave.dick > 0 && eventSlave.hormoneBalance >= 100) {
				r.push(`${his}没用的阴茎上挂着一滴前液。`);
			} else if (eventSlave.dick > 0 && (eventSlave.balls === 0 || eventSlave.ballType === "sterile")) {
				r.push(`${his} 疲软的阴茎无力地抽动着。`);
			} else if (eventSlave.dick > 4) {
				r.push(`${his} 栏杆缝隙中突出的巨大阴茎。`);
			} else if (eventSlave.dick > 2) {
				r.push(`${his} 阴茎紧紧地压在栏杆上。`);
			} else if (eventSlave.dick > 0) {
				r.push(`${his}可怜的勃起勉强从${his}双腿之间探出。`);
			} else if (eventSlave.clit > 0) {
				r.push(`${his} 巨大的阴蒂在你的手指轻抚下变得坚硬。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`${his}的屁眼在你的手指轻抚下做好准备并放松下来。`);
			} else {
				r.push(`${his} 的阴道在你手指的轻抚下温暖而湿润。`);
			}
			r.push(`即使${his}最终的高潮完全是机械性的，只是${his}的简单收缩`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 2) {
					r.push(`gaping cunt,`);
				} else if (eventSlave.vagina > 1) {
					r.push(`traveled pussy,`);
				} else {
					r.push(`tight vagina,`);
				}
			} else {
				if (eventSlave.anus > 2) {
					r.push(`gaping`);
				} else if (eventSlave.anus > 1) {
					r.push(`loosened`);
				} else {
					r.push(`tight`);
				}
				r.push(`sphincter,`);
			}
			r.push(`一口空气吸入${his}的肺中，并带来一阵轻微的颤抖。${his}嘴角有一丝抽动，那可能是短暂的愉悦，但一看`);
			if (canSee(eventSlave)) {
				r.push(`into ${his}`);
				if (hasBothEyes(eventSlave)) {
					r.push(`eyes`);
				} else {
					r.push(`eye`);
				}
			} else {
				r.push(`at ${his} face`);
			}
			r.push(`确认事实并非如此。`);
			return r;
		}
	}
};
