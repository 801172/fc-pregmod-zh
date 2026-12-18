App.Events.RESSShiftSleep = class RESSShiftSleep extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.corp.Incorporated !== 0,
		];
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
				s => (s.chastityPenis !== 1) || (s.dick === 0),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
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

		r.push(`虽然已经很晚，${he}还是惊讶地发现主套房的灯关着。你今天过得格外艰难，所以已经就寝；就在你快要睡着时，${he}走了进来`);
		if (S.Concubine && S.Concubine.ID !== eventSlave.ID) {
			r.addToLast(`, ${S.Concubine.slaveName} nestled under your arm`);
		}
		r.addToLast(`。犹豫片刻后，${eventSlave.slaveName}安静地脱光衣服，然后`);
		if (eventSlave.belly >= 100000) {
			r.push(`轻轻将${his}极其沉重的孕身放到`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`gently lowers ${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			} else {
				r.push(`heavily swollen`);
			}
			r.push(`body onto`);
		} else if (eventSlave.weight > 95) {
			r.push(`轻轻将 ${his} 沉重的身体放到`);
		} else {
			r.push(`sits on`);
		}
		r.push(`床边，准备悄悄爬进来。${He}显然以为你睡着了，正尽${his}最大努力不吵醒你。夜晚卧室昏暗的蓝色调光线冲淡了${his} ${eventSlave.skin}的肤色，也夺走了${his} ${App.Desc.eyesColor(eventSlave)}的色彩，却凸显出`);
		if (eventSlave.belly >= 100000) {
			r.push(`${his} ${belly} 圆顶般的肚子，`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`因孕育生命而高高隆起。`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`被${his}植入物撑得大幅膨胀。`);
			}
		} else if (eventSlave.nipples === "huge") {
			r.push(`从${his}的肉体中突出的美妙乳头，在凉爽的夜风中变得坚硬。`);
		} else if (eventSlave.weight > 130) {
			r.push(`${his}肥硕的肚子，每一道褶皱都投下自己的阴影沟壑，而${his}的肚脐在${his}柔软的腹部形成一个幽暗的小凹陷。`);
		} else if (eventSlave.belly >= 5000) {
			r.push(`${his} rounded belly,`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`swollen with life.`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`因${his}植入物而变得丰满。`);
			} else {
				r.push(`因${eventSlave.inflationType}而胀大。`);
			}
		} else if (eventSlave.weight > 95) {
			r.push(`${his}肥肚子，${his}的肚脐在${his}柔软的腹部形成一个小小的暗窝。`);
		} else if (eventSlave.weight > 10) {
			r.push(`${his}丰满的肚子，${his}的肚脐在${his}漂亮的腹部形成一个小小的暗窝。`);
		} else if (eventSlave.muscles > 30) {
			r.push(`${his}搓衣板般的腹肌，每一块肌肉都投下自己细小的阴影。`);
		} else if (eventSlave.boobs > 1000) {
			r.push(`那${his}乳房的巨大曲线，一个巨大的黑暗存在。`);
		} else if (eventSlave.dick > 2) {
			r.push(`${his}双腿之间的存在。`);
		} else {
			r.push(`${his} pretty face.`);
		}
		if (canSee(eventSlave)) {
			r.push(`${He}察觉到你睁开的眼睛里闪过的光芒，`);
		} else if (canHear(eventSlave)) {
			r.push(`${He} 听到你的呼吸发生变化，`);
		} else {
			r.push(`${He} 猜得没错，你完全清醒着，`);
		}
		r.push(`然后停下来，耐心等待你给出指示，示意想让${him}做什么。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Relaxed sex`, relaxed),
			eventSlave.belly < 150000 && canDoVaginal(eventSlave)
				? new App.Events.Result(`Surprise sex`, surprise, (eventSlave.vagina === 0) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			eventSlave.belly < 150000 && canDoAnal(eventSlave)
				? new App.Events.Result(`Surprise buttsex`, surprise2, (eventSlave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result(),
		]);

		function relaxed() {
			const r = new SpacedTextAccumulator();
			r.push(`你掀开盖在你赤裸身体上的床单，露出你已经`);
			if (V.PC.dick === 0) {
				r.push(`wet pussy`);
			} else {
				r.push(`stiff prick`);
				if (V.PC.vagina !== -1) {
					r.push(`并位于它下方的湿润阴蒂`);
				}
			}
			r.addToLast(`. ${He} 将 ${himself} 滑下，压着 ${his}`);
			if (eventSlave.boobs > 2000) {
				r.push(`ridiculous tits`);
			} else if (eventSlave.boobs > 800) {
				r.push(`big breasts`);
			} else if (eventSlave.boobs > 300) {
				r.push(`nice boobs`);
			} else {
				r.push(`trim chest`);
			}
			r.push(`贴着你的腿，把${his}温暖的鼻子和湿润的舌头蹭向`);
			if (V.PC.balls >= 9) {
				r.push(`your oversized nuts.`);
			} else if (V.PC.vagina !== -1) {
				r.push(`your moist folds.`);
			} else {
				r.push(`your ballsack.`);
			}
			r.push(`你用慵懒的手抚过${his}的头发，但很快便放松下来，陷入愉悦而疲倦的恍惚之中，任由自己享受${his}的侍奉。在缓慢的口交爱抚下你几乎要睡过去，但突然一阵凉意贴上来，让你又半醒过来：${he}把${his}的嘴从你身上移开了，让夜风吹在被唾液浸湿的`);
			if (V.PC.vagina !== -1) {
				r.push(`pussylips.`);
			} else {
				r.push(`肉棒。`);
			}
			r.push(`${He}很快意识到错误，并认真地将${himself}应用到你身上，不让那种温暖的感觉再次消失。你两次达到高潮，而${he}在不停吸收的同时，抬头在昏暗中看着你，表情难以辨认。但当你终于伸手抚摸${his}`);
			if (eventSlave.belly >= 10000) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly a light pat`);
			} else {
				r.push(`肩膀被轻轻一拉`);
			}
			r.push(`为了让${him}知道适可而止，${he} <span class="mediumaquamarine">紧偎到你身边</span>，毫不迟疑。`);
			eventSlave.trust += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			r.toParagraph();
			return r.container();
		}

		function surprise() {
			const r = new SpacedTextAccumulator();
			r.push(`你像出击的毒蛇般从床单下弹起，扑向${his}，把${eventSlave.skin}的身体撞下床沿`);
			if (eventSlave.bellyPreg >= 1500) {
				r.addToLast(`, twisting in midair,`);
			}
			r.push(`然后轰然摔在地上。${him}被撞得喘不过气，发出一声清晰可闻的闷哼，同时`);
			if (eventSlave.bellyPreg >= 1500) {
				r.push(`${he} 落到了你身上，翻了个身。`);
			} else {
				r.push(`你落在${him}身上。`);
			}
			if (eventSlave.bellyPreg < 1500) {
				if (eventSlave.belly >= 10000) {
					r.push(`${His} ${belly} 的肚子从 ${his} 躯干两侧挤出来，`);
				} else if (eventSlave.boobs > 2000) {
					r.push(`${His} 的巨大乳房挤压到 ${his} 躯干的两侧，`);
				} else if (eventSlave.dick > 0) {
					r.push(`${He} 拼命挪动身体，想减轻${his}被压住的阴茎的重量，`);
				} else {
					r.push(`${He} squirms reflexively,`);
				}
			} else if (eventSlave.boobs > 2000) {
				r.push(`${His} 的巨大乳房在 ${his} 的躯干两侧摇晃，`);
			} else {
				r.push(`${He} squirms reflexively,`);
			}
			r.push(`但你的注意力转向更下方：你一只手臂环住${his}的腰臀，抬起${him}，把垫子塞到${his}身下，然后分开${his}`);
			if (eventSlave.butt > 5) {
				r.push(`inconveniently plush butt`);
			} else if (eventSlave.butt > 2) {
				r.push(`big buttocks`);
			} else {
				r.push(`trim buttocks`);
			}
			r.push(`用一只手去触碰${his}的阴部。你感觉到${him}在你下面深呼吸，而${he}在你压迫时呼出气来，`);
			if (V.PC.dick === 0) {
				r.push(`你假阳具的顶端`);
			} else {
				r.push(`your dickhead`);
			}
			r.push(`抵着${his}湿润的缝隙。那份松弛`);
			if (eventSlave.vagina > 2) {
				r.push(`张开${his}的阴道，毫无抵抗地欢迎你进入。`);
			} else if (eventSlave.vagina > 1) {
				r.push(`欢迎你进入，只给你一点美妙的抗拒让你去突破。`);
			} else {
				r.push(`欢迎你进入，不过${he}在第一次插入时确实有些抗拒。`);
			}
			r.push(`You surprised ${him} 很糟，但随着你进进出出地抽插，肾上腺素化作了情欲 ${his} cunt. ${He} grinds shamelessly against the cushion; since ${he}'s being a good ${girl}, 你伸手到床边，却没有给予 ${him} any respite to fetch`);
			if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`一枚蛋形振动器。你把它塞到${him}和坐垫之间，给${his}疲软的阴茎一些刺激。`);
			} else if (eventSlave.dick > 4) {
				r.push(`一个巨大的 onahole。你把它放在 ${him} 和垫子之间，让 ${he} 可以使用它。`);
			} else if (eventSlave.dick > 0) {
				r.push(`一个阴道扩张器。你把它放在 ${him} 和垫子之间，让 ${he} 可以fuck它。`);
			} else if (eventSlave.clit > 1) {
				r.push(`一个浅浅震动的自慰器。你把它放在 ${him} 和垫子之间，让 ${he} 把 ${his} 假阴茎插入其中。`);
			} else if (canDoAnal(eventSlave)) {
				r.push(`一个蛋形振动器。你把它推进${his}的肛门以刺激${his}`);
				if (eventSlave.prostate > 0) {
					r.push(`prostate.`);
				} else {
					r.push(`insides.`);
				}
			} else {
				r.push(`一枚蛋形震动器。你把它放在${him}下面，好让它刺激${his}双腿之间敏感的皮肤，就在${his}的屁眼正下方。`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`${His} 的双手在黑暗中痉挛地比出一个感谢手势，`);
			} else {
				r.push(`${He} 无声地轻吟致谢，`);
			}
			r.push(`and ${he} starts humping away. If ${he} 还以为你累得做不了爱了，你可真是 <span class="hotpink">impress ${him};</span> 当你花了一个小时精疲力竭地顶弄着 ${his} vagina, ${he} wonders whether ${his} ${getWrittenTitle(eventSlave)} is ever too tired to fuck.`);
			eventSlave.devotion += 4;
			r.push(VCheck.Vaginal(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}

		function surprise2() {
			const r = new SpacedTextAccumulator();
			r.push(`你像出击的毒蛇般从床单下弹起，扑向${his}，把${eventSlave.skin}的身体撞下床沿`);
			if (eventSlave.bellyPreg >= 1500) {
				r.addToLast(`, twisting in midair,`);
			}
			r.push(`然后轰然摔在地上。${him}被撞得喘不过气，发出一声清晰可闻的闷哼，同时`);
			if (eventSlave.bellyPreg >= 1500) {
				r.push(`${he} 落到了你身上，翻了个身。`);
			} else {
				r.push(`你落在${him}身上。`);
			}
			if (eventSlave.bellyPreg < 1500) {
				if (eventSlave.belly >= 10000) {
					r.push(`${His} ${belly} 的肚子从 ${his} 躯干两侧挤出来，`);
				} else if (eventSlave.boobs > 2000) {
					r.push(`${His} 的巨大乳房挤压到 ${his} 躯干的两侧，`);
				} else if (eventSlave.dick > 0) {
					r.push(`${He} 拼命挪动身体，想减轻${his}被压住的阴茎的重量，`);
				} else {
					r.push(`${He} squirms reflexively,`);
				}
			} else if (eventSlave.boobs > 2000) {
				r.push(`${His} 的巨大乳房在 ${his} 的躯干两侧摇晃，`);
			} else {
				r.push(`${He} squirms reflexively,`);
			}
			r.push(`但你的注意力转向更下方：你一只手臂环住${his}的腰臀，抬起${him}，把垫子塞到${his}身下，然后分开${his}`);
			if (eventSlave.butt > 5) {
				r.push(`inconveniently plush butt`);
			} else if (eventSlave.butt > 2) {
				r.push(`big buttocks`);
			} else {
				r.push(`trim buttocks`);
			}
			r.push(`用一只手去够${his}的屁眼。你感觉到身下的${him}深吸了一口气，而当你按压时，${he}把气呼了出来`);
			if (V.PC.dick === 0) {
				r.push(`你假阳具的顶端`);
			} else {
				r.push(`your dickhead`);
			}
			r.push(`抵着${his}的肛门。放松`);
			if (eventSlave.anus > 2) {
				r.push(`把${his}的屁眼大大张开，毫无抵抗地欢迎你进入。`);
			} else if (eventSlave.anus > 1) {
				r.push(`欢迎你进入，只给你一点美妙的抗拒让你去突破。`);
			} else {
				r.push(`减轻了${him}过多的肛门疼痛，尽管${he}在第一次插入时有些挣扎`);
			}
			r.push(`You surprised ${him} 很糟，但随着你进进出出地抽插，肾上腺素化作了情欲 ${his} 臀部。 ${He} grinds shamelessly against the cushion; since ${he}'s being a good ${girl}, 你伸手到床边，却没有给予 ${him} any respite to fetch`);
			if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`一枚蛋形振动器。你把它塞到${him}和坐垫之间，给${his}疲软的阴茎一些刺激。`);
			} else if (eventSlave.dick > 4) {
				r.push(`一个巨大的 onahole。你把它放在 ${him} 和垫子之间，让 ${he} 可以使用它。`);
			} else if (eventSlave.dick > 0) {
				r.push(`一个阴道扩张器。你把它放在 ${him} 和垫子之间，让 ${he} 可以fuck它。`);
			} else if (eventSlave.clit > 1) {
				r.push(`一个浅浅震动的自慰器。你把它放在 ${him} 和垫子之间，让 ${he} 把 ${his} 假阴茎插入其中。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`一枚蛋形震动器。你把它放在${him}下面，好让它刺激${his}双腿之间敏感的皮肤，就在${his}的屁眼正下方。`);
			} else {
				r.push(`一个蛋形振动器。你把它推到${him}和坐垫之间，好让${he}摩擦${his}`);
				if (!canDoVaginal(eventSlave)) {
					r.push(`chaste`);
				}
				r.push(`pussy against it.`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`${His} 的双手在黑暗中痉挛地比出一个感谢手势，`);
			} else {
				r.push(`${He} 无声地轻吟致谢，`);
			}
			r.push(`and ${he} starts humping away. If ${he} 还以为你累得做不了爱了，你可真是 <span class="hotpink">impress ${him};</span> 当你花了一个小时精疲力竭地顶弄着 ${his} asshole, ${he} wonders whether ${his} ${getWrittenTitle(eventSlave)} 永远不会累到操不动屁股。`);
			eventSlave.devotion += 4;
			r.push(VCheck.Anal(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}
	}
};
