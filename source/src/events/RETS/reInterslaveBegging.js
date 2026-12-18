// cSpell:ignore pregsluts, Pleeease

App.Events.RETSInterslaveBegging = class RETSInterslaveBegging extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.universalRulesConsent === 1,
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canStand,
				canTalk,
				canHear,
				canSee,
				s => s.devotion > 20,
				s => s.energy > 40,
				s => ((canDoVaginal(s) && s.vagina !== 0) || (canDoAnal(s) && s.anus !== 0)),
				canPenetrate,
				canSee,
				s => s.rules.release.slaves === 1,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				canTalk,
				canHear,
				isSlaveAvailable,
				s => s.devotion > 20,
				s => s.energy > 40,
				s => ((canDoVaginal(s) && s.vagina !== 0) || (canDoAnal(s) && s.anus !== 0)),
				s => s.rules.release.slaves === 1,
				s => s.assignment !== Job.CONCUBINE,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {say, title: master} = getEnunciation(eventSlave);
		const {
			He2, he2, His2, his2, him2, girl2, himself2
		} = getPronouns(subSlave).appendSuffix("2");
		const {say: say2, title: master2} = getEnunciation(subSlave);
		const {
			girlP
		} = getPronouns(V.PC).appendSuffix("P");

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");
		const vaginal = canDoVaginal(subSlave) && subSlave.vagina > 0;

		let t = [];

		t.push(`深夜经过奴隶区时，你听到`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s"));
		if (eventSlave.voice > 2) {
			t.push(`少女般的嗓音提高了，发出`);
		} else if (eventSlave.voice > 1) {
			t.push(`女性嗓音扬起`);
		} else {
			t.push(`低沉的嗓音提高，发出`);
		}
		if (eventSlave.trust <= 20 || (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishKnown)) {
			t.push(`${his} 惯常的乞求语气。${He} 的`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishKnown) {
				t.push(`一个不知羞耻的小 slut 奴隶，以及`);
			} else {
				t.push(`作为性奴隶，有很多值得害怕的事，所以`);
			}
			t.push(`对${him}来说，向${his}象征性地屈膝是每小时都会发生的事。`);
			if (hasAnyLegs(eventSlave)) {
				t.push(`（倒不是说${he}不会在${his}真正的`);
				if (hasBothLegs(eventSlave)) {
					t.push(`knees, too.)`);
				} else {
					t.push("knee, too.)");
				}
			}
		} else {
			t.push(`对${him}而言罕见的乞求语气。`);
		}
		t.push(Spoken(eventSlave, `"Pleeease let me fuck ${vaginal ? "you," : "your butt,"}"`));
		t.push(`${he} whines.`);

		App.Events.addParagraph(node, t);
		t = [];

		t.push(Spoken(subSlave, `"I'm tired,"`));
		t.push(`says`);
		if (eventSlave.voice > subSlave.voice) {
			t.push(`another, lower,`);
		} else if (eventSlave.voice < subSlave.voice) {
			t.push(`another, higher,`);
		} else {
			if (subSlave.voice > 2) {
				t.push(`a high-pitched`);
			} else if (subSlave.voice > 1) {
				t.push(`a soft`);
			} else {
				t.push(`a harsh`);
			}
		}
		t.push(`voice. It's`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(eventSlave, subSlave, true), `.`));
		if (subSlave.belly >= 120000 && eventSlave.dick > 3) {
			if (subSlave.bellyPreg >= 2000) {
				t.push(Spoken(subSlave, `"我怀孕得太厉害了；已经没有空间容纳你那么大的阴茎了。而且你还会吵醒他们，他们又会整晚踢来踢去。"`));
			} else if (subSlave.bellyImplant >= 2000) {
				t.push(Spoken(subSlave, `"我的肚子被植入物填得满满的，已经没有空间再容纳你那么大的鸡鸡了。"`));
			}
		} else if (subSlave.bellyFluid >= 10000 && eventSlave.dick > 3) {
			t.push(Spoken(subSlave, `"我真的很满 ${subSlave.inflationType}。我不知道如果你 fuck 我会发生什么。"`));
		} else if (subSlave.preg > subSlave.pregData.normalBirth/1.33 && eventSlave.dick > 3) {
			t.push(Spoken(subSlave, `"我真的怀孕了，像你这么大的阴茎让我感到很不舒服。"`));
		} else if (subSlave.assignment === Job.BROTHEL || subSlave.assignment === Job.WHORE) {
			t.push(Spoken(subSlave, `"而且我的 ${vaginal ? "pussy" : "ass"} 很疼。顾客 ${vaginal ? "fucked me" : "pounded it"} 一整天。"`));
		} else if (subSlave.assignment === Job.CLUB || subSlave.assignment === Job.PUBLIC) {
			t.push(Spoken(subSlave, `"而且我的 ${vaginal ? "pussy" : "ass"} 很疼。市民 ${vaginal ? "fucked me" : "pounded it"} 一整天。"`));
		} else {
			t.push(Spoken(subSlave, `"我累了，明天还得 ${subSlave.assignment !== Job.CHOICE ? subSlave.assignment : "work"}。我只想睡觉。"`));
		}
		t.push(`${His2}的反对听起来有点假，而且${he2}显然并不急着结束`);
		if (areRelated(eventSlave, subSlave)) {
			t.push(`让${his2}拥有${relativeTerm(subSlave, eventSlave)}并让${him2}乞求性爱，这种无与伦比的变态。`);
		} else if (eventSlave.assignment === Job.HEADGIRL) {
			t.push(`正在听女学生头子恳求被允许把 ${his} 的阴茎放进 ${him2}。通常，是 ${eventSlave.slaveName} 下命令。`);
		} else if (eventSlave.fetishKnown && (eventSlave.fetish === "dom" || eventSlave.fetish === "sadist")) {
			t.push(`让像${eventSlave.slaveName}这样强势的${SlaveTitle(eventSlave)}为${him2}乞求性爱。`);
		} else if (eventSlave.face > 40) {
			t.push(`having a`);
			if (eventSlave.face > 95) {
				t.push(`perfect`);
			} else {
				t.push(`really very pretty`);
			}
			t.push(`${SlaveTitle(eventSlave)}向${him2}乞求性爱。`);
		} else {
			t.push(`让某人哀求${him2}发生性关系。${He2}是性奴隶，而${he2}并不总能奢侈地感到自己如此被需要。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		const subBelly = bellyAdjective(subSlave);
		t.push(`奴隶们即将上床睡觉；他们赤裸着身体，而好色的${eventSlave.slaveName}`);
		if (eventSlave.dick > 5) {
			t.push(`巨大的勃起指向威胁性地`);
		} else if (eventSlave.dick > 2) {
			t.push(`坚硬的阴茎笔直指向`);
		} else {
			t.push(`可怜兮兮的鸡巴正对着`);
		}
		t.push(`在 ${subSlave.slaveName} 的 ${subBelly} 腰腹处。走投无路的 ${eventSlave.slaveName} 决定改用称赞试试。`);
		let lewd = false;
		if (vaginal && subSlave.labia > 0) {
			t.push(Spoken(eventSlave, `"你虽然有这么漂亮的阴道，不过，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `真漂亮。那对嘴唇看起来又软又诱人！`));
			t.push(`确实如此；${subSlave.slaveName}丰满的花瓣有点充血。`);
			lewd = true;
		} else if (vaginal && subSlave.vaginaLube > 0) {
			t.push(Spoken(eventSlave, `"你虽然有这么调皮的阴道，不过，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `“好烫啊。看，都湿透了，准备好了！”`));
			t.push(`确实如此；${subSlave.slaveName} 不可避免地湿润的阴道明显闪闪发亮。`);
			lewd = true;
		} else if (!vaginal && subSlave.analArea > 2) {
			t.push(Spoken(eventSlave, `"不过你那个屁眼逼真是绝了，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `"那个不听话的洞在呼唤我！"`));
			t.push(`确实如此；${subSlave.slaveName}的肛门周围有一大片漂亮的皱褶皮肤。${He2}显然是被人从后面上的。`);
			lewd = true;
		} else if (eventSlave.fetishKnown && eventSlave.fetish === "pregnancy" && subSlave.bellyPreg >= 5000) {
			t.push(Spoken(eventSlave, `"你挺着那个肚子真性感，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `“它就是那么大，那么圆，而且，呃，那么显眼。”`));
			t.push(`${He} 咽了口口水，分了神。`);
		} else if (subSlave.face > 95) {
			t.push(Spoken(eventSlave, `"你是整个生态建筑里最漂亮的 ${SlaveTitle(subSlave)}，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `"我无法看着你完美的 ${subSlave.faceShape} 脸庞而不想与 ${!vaginal ? "your butt": "you"} 亲热！"`));
		} else if (!vaginal && subSlave.butt > 3) {
			t.push(Spoken(eventSlave, `"你的屁股真好看，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `它就是那么大，那么圆，而且，呃，那么显眼。”`));
			t.push(`${He} 咽了口口水，分了神。`);
		} else if (subSlave.boobShape === "perky") {
			t.push(Spoken(eventSlave, `"你的乳房真令人难以置信，"`));
			t.push(`${he} wheedles.`);
			if (subSlave.boobs > 800) {
				t.push(Spoken(eventSlave, `"它们是魔法做的。不然没法解释为什么这么大还这么挺。"`));
			} else if (subSlave.boobs > 400) {
				t.push(Spoken(eventSlave, `“它们那么挺拔完美。”`));
			} else {
				t.push(Spoken(eventSlave, `“它们那么小巧可爱！”`));
			}
			t.push(Spoken(eventSlave, `"我非常想要${!vaginal ? "your ass" : "you"}！"`));
		} else if (subSlave.boobShape === "torpedo-shaped") {
			t.push(Spoken(eventSlave, `"你的鱼雷太厉害了，"`));
			t.push(`${he} wheedles.`);
			if (subSlave.boobs > 400) {
				t.push(Spoken(eventSlave, `"你一动它们就晃成那样，真该算违规。"`));
			} else {
				t.push(Spoken(eventSlave, `“它们那么小巧可爱！”`));
			}
			t.push(Spoken(eventSlave, `"我非常想要${!vaginal ? "your ass" : "you"}！"`));
		} else if (subSlave.muscles > 30) {
			t.push(Spoken(eventSlave, `"You're so jacked,"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `"I just want to`));
			if (vaginal) {
				t.push(Spoken(eventSlave, `感受那些巨大的大腿缠绕住我，当我操弄你时！"`));
			} else {
				t.push(Spoken(eventSlave, `感受那肌肉发达的臀部在我下面收缩，当我强奸你的屁股时！"`));
			}
		} else if (subSlave.skill.entertainment > 95) {
			t.push(Spoken(eventSlave, `你真是美丽优雅，"`));
			t.push(`${he} wheedles.`);
			t.push(Spoken(eventSlave, `"我喜欢看你走路。看看你，就站在那里，你如此完美地女性化。我想和 ${!vaginal ? "your ass" : "you"} 亲热！"`));
		} else {
			t.push(Spoken(eventSlave, `"你真是，嗯，很可爱，"`));
			t.push(`${he} 谄媚地讨好，努力想找出点话说。`);
			t.push(Spoken(eventSlave, `"而且你有，非常，呃，漂亮的${vaginal ? "vagina" : "anus"}吗？"`));
			lewd = true;
		}
		App.Events.addParagraph(node, t);
		t = [];

		t.push(subSlave.slaveName);
		if (lewd) {
			t.push(`blushes at the lewd`);
		} else {
			t.push(`smiles at the`);
		}
		t.push(`奉承，但犹豫片刻后${he2}仍保持${his2}的不情愿。`);
		if (eventSlave.rules.release.masturbation === 1) {
			t.push(Spoken(subSlave, `"你为什么不干脆自己撸一管，"`));
			t.push(`${he2} asks dismissively.`);
			t.push(Spoken(subSlave, `"说真的，你是被允许的。"`));
		} else {
			t.push(Spoken(subSlave, `"去找别人吧，"`));
			t.push(`${he2} asks dismissively.`);
			if (vaginal) {
				t.push(Spoken(subSlave, `"周围还有很多其他阴道可以让你玩。"`));
			} else {
				t.push(Spoken(subSlave, `"我相信你一定能找到其他${girl2}，她不会介意深夜的肛交。"`));
			}
		}
		t.push(`${He2} turns away.`);
		App.Events.addParagraph(node, t);
		t = [];
		const holeSize = vaginal ? subSlave.vagina : subSlave.anus;

		t.push(`${eventSlave.slaveName} 几乎要哭了。`);
		if (eventSlave.rules.release.masturbation === 1) {
			t.push(Spoken(eventSlave, `"I have,"`));
			t.push(`${he} 呻吟着，欲火难耐。`);
			if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
				t.push(Spoken(eventSlave, `“都是这些该死的催情药。我忍不住了。求你了，求你了，让我试试射在你里面吧。不然我睡不着。”`));
			} else {
				t.push(Spoken(eventSlave, `"这不一样。我太需要把我的鸡巴插进什么东西里了。求你了。"`));
			}
		} else {
			t.push(Spoken(eventSlave, `"But I want you,"`));
			t.push(`${he} 呻吟着，欲火难耐。`);
			if (eventSlave.dick > 4) {
				if (holeSize > 2) {
					t.push(Spoken(eventSlave, `"I'm t-too big,"`));
					t.push(`${he} 悲伤地补充道，指着 ${his} 巨大的勃起。`);
					t.push(Spoken(eventSlave, `“其他几个女孩受不了我，我得温柔些。求你了，让我用用你吧。我太想操了。”`));
				} else {
					t.push(Spoken(eventSlave, `"你的${vaginal ? "beautiful cunt" : "sphincter"}会让我爆炸。我今天还没fuck过任何东西，我非常需要。请。"`));
				}
			} else if (eventSlave.dick > holeSize+1) {
				t.push(Spoken(eventSlave, `"我整天都在梦到你紧致的${vaginal ? "cunt" : "ass"}。我的阴茎完美地适合它，它会让我感觉非常好。我非常想fuck它。请。"`));
			} else {
				t.push(Spoken(eventSlave, `“我不明白有什么问题。我真的很饥渴。我太想、想操了。求你了，就让我用你发泄一下吧。我需要你的洞。”`));
			}
		}


		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`满足可怜奴隶${he}的要求`, giveAsked),
			new App.Events.Result("Effect a trade", effectTrade),
			new App.Events.Result("Assert your dominance", assertDominance),
			new App.Events.Result("废除禁止强奸的规定", rescindRapeRule, "此选项将废除禁止奴隶之间强奸的普遍规则。"),
		]);


		function giveAsked() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你决心给这个可怜的奴隶你所要求的：${he}${subSlave.slaveName}${!vaginal ? "'s ass." : "."}`);
			t.push(`你的奴隶也许有权拒绝彼此，但她们必须服从你。你清了清嗓子，引起两个奴隶的注意，然后把目光固定在${subSlave.slaveName}身上。`);
			if (canSee(subSlave)) {
				t.push(`你微微歪了歪头`);
			} else {
				t.push(`你发出了一声微妙却明显带有性意味的声音`);
			}
			t.push(`朝${eventSlave.slaveName}的方向。这就足够了。`);
			t.push(Spoken(subSlave, `"Yes, ${master2}!"`));
			t.push(`${say2}顺从地${subSlave.slaveName}，并且`);
			if (vaginal) {
				t.push(`就伏在${eventSlave.slaveName}的脚边，仰面躺在${his2}的背上，双腿`);
				if (subSlave.belly >= 5000) {
					t.push(`向${his2}两侧分开`);
					if (subSlave.bellyPreg >= 3000) {
						t.push(`${subBelly} pregnancy,`);
					} else {
						t.push(`${subBelly} rounded belly,`);
					}
				} else {
					t.push(`spread,`);
				}
				t.push(`顺从地献出${his2}的阴道。`);
			} else {
				t.push(`${his2}背对${eventSlave.slaveName}，微微弯腰，翘起${his2}臀部，分开${his2}臀瓣，顺从地献上${his2}屁眼。`);
			}
			t.push(`${He2}归你所有，随你处置，而你已决定把${him2}交给${eventSlave.slaveName}，至少目前如此。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(Spoken(eventSlave, `"Thank you, ${master},"`));
			t.push(`${say}的${eventSlave.slaveName} <span class="hotpink">虔诚地。</span>`);
			if (!vaginal || subSlave.vaginaLube > 1) {
				t.push(`${He} 让一团 ${his} 唾液滴落到 ${his} 的龟头上，`);
				if (!vaginal) {
					t.push(`出于对${subSlave.slaveName}肛门的礼貌。`);
				} else if (subSlave.vaginaLube > 0) {
					t.push(`出于礼貌，因为${he}知道${subSlave.slaveName}对${him}可能并没有真的湿。`);
				} else {
					t.push(`因为${he}知道${subSlave.slaveName}的阴道一直很干。`);
				}
			}
			t.push(`然后 ${he}`);
			if (vaginal) {
				t.push(`俯身到 ${subSlave.slaveName} 双腿之间，引导 ${himself} 进入 ${SlaveTitle(subSlave)} 的阴户。${subSlave.slaveName} 吻上 ${eventSlave.slaveName} 的嘴唇，`);
				t.push(`无言地鼓励 ${him}，而兴奋的 ${SlaveTitle(eventSlave)} 开始更用力地与 ${him2} 交配，发出满足的呻吟。`);
			} else {
				t.push(`转向 ${subSlave.slaveName}，把 ${his} 的肉棒顶进 ${SlaveTitle(subSlave)} 的臀部。${subSlave.slaveName} 倒吸一口气，扭动 ${himself2} 调整到更舒服的姿势，然后稍微绷紧 ${his2} 的屁股，让那`);
				t.push(`${SlaveTitle(subSlave)}的阴茎在 ${his2}的肛门内的人知道 ${he}可以接受。 ${eventSlave.slaveName}这样做，愉快地 thrusting。`);
			}
			eventSlave.devotion += 5;
			if (vaginal) {
				seX(subSlave, "vaginal", eventSlave, "penetrative");
				if (canPenetrate(eventSlave)) {
					tryKnockMeUp(subSlave, 5, 0, eventSlave);
				}
			} else {
				seX(subSlave, "anal", eventSlave, "penetrative");
				if (canPenetrate(eventSlave)) {
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
			}
			App.Events.addParagraph(frag, t);
			return frag;
		}

		function effectTrade() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`${subSlave.slaveName} has a perfectly healthy libido; there has to be something ${he2}'d like getting from ${eventSlave.slaveName} in turn. You clear your throat, getting the slaves' attention, and ask ${subSlave.slaveName} if there's anything ${he2}'d like ${eventSlave.slaveName} to do for ${him2} in return for sex. ${eventSlave.slaveName} is so desperate that ${he} makes a suggestion before ${subSlave.slaveName} can open ${his2} mouth. Everyone knows ${subSlave.slaveName}`);
			switch (subSlave.fetish) {
				case "submissive":
					t.push(`是一个毫无羞耻的顺从者，喜欢被性交。${eventSlave.slaveName} 必须知道 ${he} 正在被操弄，至少有一点。"${subSlave.slaveName}，" ${he} 喃喃道，`);
					t.push(Spoken(subSlave, `"我会 fucking 你，${hasAnyLegs(subSlave) ? "until your toes curl" : "senseless"}。"`));
					break;
				case "cumslut":
					t.push(`喜欢 ${canTaste(subSlave) ? "the taste of" : "swallowing"} 的精液。`);
					t.push(Spoken(eventSlave, `“我保证会拔出来，让你直接从我的肉棒里喝我的精液，”`));
					t.push(`${he} purrs.`);
					seX(subSlave, "oral", eventSlave, "penetrative");
					break;
				case "humiliation":
					t.push(`喜欢被羞辱。`);
					t.push(Spoken(eventSlave, `"我们下去到宿舍，我会把你的${vaginal ? "pussy" : "butthole"}滑到我阴茎上，就在门口中间，这样每个人都要踩着你跨过，你骑在我 dick 上。"`));
					break;
				case "buttslut":
					t.push(`loves anal.`);
					if (canDoAnal(subSlave)) {
						t.push(`${eventSlave.slaveName}`);
						if (eventSlave.dick > 3) {
							t.push(`抚摸${himself}几下，展示${his}`);
							if (eventSlave.dick > 5) {
								t.push(`monstrous penis.`);
							} else {
								t.push(`big dick.`);
							}
							t.push(Spoken(eventSlave, `"来吧，你不想让这东西插进你屁股里吗？"`));
							t.push(`${he} asks.`);
						} else {
							t.push(`gestures to ${his} `);
							if (eventSlave.dick > 1) {
								t.push(`modest penis.`);
							} else {
								t.push(`pathetic penis.`);
							}
							t.push(Spoken(eventSlave, `“我知道它真的很小，”`));
							t.push(`${he} ${say}s.`);
							t.push(Spoken(eventSlave, `"但我也会用手指。我会确保你高潮。"`));
						}
					} else {
						t.push(Spoken(eventSlave, `"我知道你现在后面承受不了，"`));
						t.push(`${say}的 ${eventSlave.slaveName}，`);
						t.push(Spoken(eventSlave, `"可我不能先给你舔一会儿肛吗？"`));
						seX(subSlave, "oral", eventSlave, "penetrative");
					}
					break;
				case "boobs":
					if (subSlave.lactation) {
						t.push(`最喜欢 ${his2} 的乳房被深情地吸干。“我会把你榨干的，”${eventSlave.slaveName} 说着，伸出 ${his} 的舌头，下流地表明 ${his} 的意思。${Spoken(eventSlave, `"我会一直吸吮你，直到你高潮。"`)}`);
					} else {
						t.push(`忍不住想要 pamper ${his2}的乳房。${Spoken(eventSlave, `"我会给你做个乳房按摩，"`)} ${say}s ${eventSlave.slaveName}, and puts up ${his} ${hasBothArms(eventSlave) ? "arms" : "arm"}, flexing ${his} fingers lewdly. "A really good one. I'll be thorough!"`);
					}
					break;
				case "pregnancy":
					t.push(`喜欢被授精，`);
					if (subSlave.pregKnown === 1) {
						t.push(`even though ${he2}'s already pregnant. ${Spoken(eventSlave, `"来吧，你明知道你想要我的精液，"`)} ${say}s ${eventSlave.slaveName}, 漫不经心地摆弄着积聚在 ${his} tip.`);
						if (vaginal) {
							t.push(Spoken(eventSlave, `"我会尽我所能把精液射进你的子宫里。我甚至可能会让你怀上两次孩子，我会如此猛烈地射精。"`));
						} else {
							t.push(Spoken(eventSlave, `"我会把你的屁股填满。"`));
						}
						subSlave.lactationDuration = 2;
						subSlave.boobs -= subSlave.boobsMilk;
						subSlave.boobsMilk = 0;
					} else {
						t.push(`无论${he2}是否真的能怀孕`);
						if (vaginal) {
							t.push(`right this second.`);
						} else {
							t.push(`in ${his2} 肛门。`);
						}
						t.push(`${Spoken(eventSlave, `"来吧，你明知道你想要我的精液，"`)} ${say}s ${eventSlave.slaveName}, 漫不经心地摆弄着积聚在 ${his} tip. "I'll fill you up."`);
					}
					break;
				case "dom":
					t.push(`prefers to be on top. ${Spoken(eventSlave, `"当然，你也可以和我发生关系，"`)} ${eventSlave.slaveName} hurries to add.`);
					if (canDoVaginal(eventSlave)) {
						t.push(`${He} 伸手向下分开 ${his}`);
						if (subSlave.labia > 0) {
							t.push(`ample`);
						}
						t.push(`阴唇，展示着${his}粉色的通道。`);
					} else if (canDoAnal(eventSlave)) {
						t.push(`${He}旋转身体，抬起${his}的臀部，张开${his}的臀部，然后向${his}的肛门诱惑地眨了眨眼。`);
					} else {
						t.push(`${He} 直接跪倒在 ${his} 膝前，用 ${his} 双手把 ${his} 的嘴唇尽量往两边扒开。“你……可以……操……我的嘴，”${he} 艰难地挤出声音。`);
					}
					t.push(Spoken(eventSlave, `"You can go first! ${canAchieveErection(subSlave) ? "Get your cock out" : "Grab a strap-on"}, let's trade holes!"`));
					break;
				case "sadist":
					t.push(`是个性虐狂。${eventSlave.slaveName} 紧张地咽了口唾沫，明显在权衡 ${he} 是否愿意献上 ${he} 需要献上的东西，随后便狠下了心。${Spoken(eventSlave, `"You can hurt me,"`)} ${he} says in a small voice.`);
					break;
				case "masochist":
					t.push(`是个喜欢疼痛的贱人。"我会伤害你，" ${eventSlave.slaveName} 不确定地说。看到这被很好地接受，${he} 继续深入。${Spoken(eventSlave, `"我会强奸你。来吧，我会狠狠地把你压得动都动不了，直到你分不清是乳房还是你的${vaginal ? "cunt" : "butthole"}."`)}`);
					break;
				default:
					t.push(`在床上挺中规中矩的。“来吧，”${eventSlave.slaveName} 安慰道。${Spoken(eventSlave, `"你会比我射得更多，我保证。首先我会${subSlave.dick > 0 ? "blow you" : "eat you out"}. Then we'll make love.`)}`);
					if (eventSlave.dick > 2) {
						t.push(Spoken(eventSlave, `这根肉棒会让你浑身颤抖。"`));
					} else {
						t.push(Spoken(eventSlave, `我'我下面有点小，但我'll use my hands too."`));
					}
					seX(subSlave, "oral", eventSlave, "oral");
			}
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`${subSlave.slaveName} is a seasoned sex slave but that doesn't stop ${him2} 因如此直白的提议而有点脸红。 "Okay," ${he2} says, biting ${his2}`);
			if (eventSlave.lips > 40) {
				t.push(`absurdly generous`);
			} else if (eventSlave.lips > 10) {
				t.push(`full`);
			} else {
				t.push(`thin`);
			}
			t.push(`lower lip cutely.`);
			t.push(Spoken(subSlave, `"其实我本来就打算答应的，但它'能有像你这样的人这样向我索求，感觉真好。我'm sorry I made you beg."`));
			t.push(Spoken(eventSlave, `"Don't care!"`));
			t.push(`says ${eventSlave.slaveName} exultantly, and grabs ${his} conquest, planting a lusty kiss on ${subSlave.slaveName}'s giggling mouth and`);
			if (vaginal) {
				t.push(`rubbing ${his} erection against ${subSlave.slaveName}'s`);
				if (subSlave.labia > 0) {
					t.push(`puffy`);
				}
				t.push(`pussylips.`);
			} else {
				t.push(`reaching around ${subSlave.slaveName} to start teasing ${his2} 混蛋。`);
			}
			t.push(Spoken(eventSlave, `"无所谓，只要我能操你的 ${vaginal ? "hot cunt" : "beautiful ass"}!"`));
			t.push(`你在这里的工作已经完成了，一旦 ${he}'s done blowing ${his} load inside ${subSlave.slaveName}${!vaginal ? "'s anus" : ""},`);
			t.push(`${eventSlave.slaveName} should remember to be <span class="mediumaquamarine">grateful</span> 感谢你提醒我如何勾引`);
			switch (subSlave.fetish) {
				case "submissive":
					t.push(`coquettish subs.`);
					break;
				case "cumslut":
					t.push(`tired cumsluts.`);
					break;
				case "humiliation":
					t.push(`reluctant exhibitionists.`);
					break;
				case "buttslut":
					t.push(`tired anal whores.`);
					break;
				case "boobs":
					t.push(`coquettish mammary sluts.`);
					break;
				case "pregnancy":
					t.push(`reluctant pregsluts.`);
					break;
				case "dom":
					t.push(`tired doms.`);
					break;
				case "sadist":
					t.push(`tired sadists.`);
					break;
				case "masochist":
					t.push(`silly masochists.`);
					break;
				default:
					t.push(`vanilla`);
					t.push(`${girl2}s.`);
			}
			eventSlave.trust += 5;
			if (vaginal) {
				seX(subSlave, "vaginal", eventSlave, "penetrative");
				if (canPenetrate(eventSlave)) {
					tryKnockMeUp(subSlave, 5, 0, eventSlave);
				}
			} else {
				seX(subSlave, "anal", eventSlave, "penetrative");
				if (canPenetrate(eventSlave)) {
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
			}
			App.Events.addParagraph(frag, t);
			return frag;
		}

		function assertDominance() {
			const frag = document.createDocumentFragment();
			t = [];

			const domBelly = bellyAdjective(eventSlave);
			t.push(`You brush past ${eventSlave.slaveName} without a word. ${Spoken(eventSlave, `"Um, ${master},"`)} ${he} 开始向你打招呼，随即忘了自己在打招呼，因为 ${he} sees what you're doing. You stride forward, grab ${subSlave.slaveName} by ${his2}`);
			if (subSlave.hips > 2) {
				t.push(`door-jamming hips`);
			} else if (subSlave.belly >= 100000) {
				t.push(`expansive middle`);
			} else if (subSlave.butt > 12) {
				t.push(`gloriously immense ass`);
			} else if (subSlave.hips > 1) {
				t.push(`gloriously broad hips`);
			} else if (subSlave.butt > 8) {
				t.push(`monstrous ass`);
			} else if (subSlave.hips > 0) {
				t.push(`womanly hips`);
			} else if (subSlave.bellyPreg >= 5000) {
				t.push(`gravid middle`);
			} else if (subSlave.belly >= 5000) {
				t.push(`rounded middle`);
			} else if (subSlave.weight > 95) {
				t.push(`fat middle`);
			} else if (subSlave.butt > 5) {
				t.push(`huge ass`);
			} else if (subSlave.weight > 30) {
				t.push(`chubby middle`);
			} else if (subSlave.weight > 10) {
				t.push(`plush middle`);
			} else {
				t.push(`hips`);
			}
			t.push(`and set ${him2} on the nearest convenient waist-high object. Then you`);
			if (vaginal) {
				t.push(`pound ${his2} 小穴。`);
			} else {
				t.push(`fuck ${his2} 臀部。`);
			}
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`可怜的 ${eventSlave.slaveName} can do nothing but stand there and watch. You haven'…没有打发${him}走，所以${he}'被迫无奈地旁观，而你正做的正是 ${he} so desperately wants to do. You can'看不到${his}的脸，但你不't have to. ${subSlave.slaveName}`);
			if (vaginal) {
				if (subSlave.vagina === 1) {
					t.push(`has a tight pussy, and`);
				} else if (subSlave.vagina === 2) {
					t.push(`isn't tight, but`);
				} else {
					t.push(`has a loose pussy, but`);
				}
			} else {
				if (subSlave.anus === 1) {
					t.push(`has a tight little ass, and`);
				} else if (subSlave.anus === 2) {
					t.push(`is no anal virgin, but`);
				} else {
					t.push(`has a very experienced asshole, but`);
				}
			}
			if (V.PC.dick) {
				t.push(`you have a big dick`);
			} else {
				t.push(`you use a formidable strap-on`);
			}
			t.push(`and are ramming it into ${subSlave.slaveName}'s fuckhole industriously. ${He2} 呻吟扭动着，乖巧地当个性奴隶，用你的`);
			if (V.PC.dick) {
				t.push(`hard shaft`);
			} else {
				t.push(`instrument`);
			}
			t.push(`sliding in and out of ${him2}, in and out of ${him2}. You plunder ${him2} 毫无节制地弯下身，强势地亲吻 ${him2} panting mouth while you fuck ${him2}, 然后再次直起身，抓揉捏弄 ${his2}`);
			if (subSlave.boobsImplant / subSlave.boobs >= 0.60) {
				t.push(`fake tits`);
			} else {
				if (subSlave.boobShape !== "normal") {
					t.push(`${subSlave.boobShape}`);
				}
				t.push(`boobs`);
			}
			t.push(`with both hands.`);
			if (V.PC.dick) {
				t.push(`完事后，你深深地挺入，猛烈地 ${his2}`);
				if (vaginal) {
					t.push(`cervix`);
				} else {
					t.push(`bowels`);
				}
				t.push(`with a hot torrent of your`);
				if (V.PC.balls >= 30) {
					t.push(`semen until ${his2} 小腹开始因你的射入而明显鼓起。`);
				} else if (V.PC.balls >= 14) {
					t.push(`semen, thoroughly filling ${him2} with your massive load.`);
				} else {
					t.push(`semen.`);
				}
			} else {
				t.push(`终于你高潮了，用力将自己顶向假阳具束带，把它尽可能深地顶进你的玩物体内，并在高潮的颤栗中将它保持在那里。`);
			}
			t.push(`然后你抽出来，把 <span class="hotpink">dominated,</span> sweaty, fucked-out${V.PC.dick ? ", cum-dripping" : ""} ${subSlave.slaveName} towards the showers, giving ${him2} a swat on the butt when ${he2}'s slow to get moving. Then you turn to ${eventSlave.slaveName}.`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`${He}'s 痛苦地兴奋起来，当然。 ${He} just got to watch a`);
			if (V.PC.title) {
				t.push(`handsome guy fuck a`);
			} else {
				t.push(`hot ${girlP} fuck another`);
			}
			if (!vaginal) {
				t.push(`hot ${girl2}'s ass,`);
			} else {
				t.push(`hot ${girl2},`);
			}
			t.push(`right in front of ${him}. 而这还是在已经严重憋得难受的情况下。 ${Spoken(eventSlave, `"${capFirstChar(master)},"`)} ${he} ${say}s unspecifically. ${He} 知道你当着这些人的面做了那件事： ${him} for ${his} benefit, at least partly, and ${he} 即使是这样，也不知道该如何理解或回应： ${he} were in possession of ${his} faculties. Which ${he} isn't. All ${his} blood is very obviously located in`);
			if (eventSlave.vagina > -1) {
				t.push(`${his} lovely futanari hard-on.`);
			} else {
				t.push(`${his} desperately erect penis.`);
			}
			t.push(`You point to where ${subSlave.slaveName} just got fucked, and announce that ${eventSlave.slaveName} can get off if ${he} wants, but not by fucking ${subSlave.slaveName}. ${He} gets to come with`);
			if (V.PC.dick) {
				t.push(`your cock`);
			} else {
				t.push(`a strap-on`);
			}
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`fucking ${him}.`);
			} else {
				t.push(`up ${his} 臀部。`);
			}
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`${eventSlave.slaveName} 对你的性欲很熟悉，但即便如此, ${he}'s impressed. ${He}'也迫切需要缓解，而到了这个地步，${he}'欲火中烧到任何性爱都显得诱人，即便那不是那种性爱 ${he} was originally planning. So ${he} hops up eagerly enough and opens ${hasBothLegs(eventSlave) ? `${his} legs` : `${himself}`} for you, ${his} erect member`);
			if (eventSlave.belly >= 10000) {
				t.push(`uncomfortably trapped by ${his}`);
				if (eventSlave.bellyPreg >= 8000) {
					t.push(`${domBelly} pregnancy`);
				} else {
					t.push(`${domBelly} belly`);
				}
			} else {
				t.push(`sticking out forgotten`);
			}
			t.push(`as ${he}`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`spreads ${his} 小穴。`);
			} else {
				t.push(`offers you ${his} 混蛋。`);
			}
			t.push(`你操它，比操得还要粗暴 ${subSlave.slaveName}'s`);
			if (vaginal) {
				t.push(`cunt,`);
			} else {
				t.push(`anus,`);
			}
			t.push(`and since you've 刚刚高潮过不久，它'过一会儿你才会再次高潮。 ${eventSlave.slaveName} cums long before you, spattering ${himself} messily, moaning ${Spoken(eventSlave, `"Oh, ${master}, yes, oh fuck yes, my ${canDoVaginal(eventSlave) ? "pussy, my fucking pussy" : "ass, my fucking asshole"}"`)}`);
			t.push(`so <span class="hotpink">whorishly</span> that there's no indication ${he} 甚至从未考虑过要操任何人。`);
			eventSlave.devotion += 3;
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 0, V.PC);
				}
			} else {
				seX(eventSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				}
			}
			if (vaginal) {
				subSlave.devotion += 3;
				seX(subSlave, "vaginal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 15, 0, V.PC);
				}
			} else {
				subSlave.devotion += 3;
				seX(subSlave, "vaginal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 15, 1, V.PC);
				}
			}

			App.Events.addParagraph(frag, t);
			return frag;
		}

		function rescindRapeRule() {
			const frag = document.createDocumentFragment();
			t = [];

			V.universalRulesConsent = 0;
			const {HisA, heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

			t.push(`你清了清嗓子以引起奴隶们的注意，并口头命令 ${V.assistant.name} 撤销顶层公寓禁止奴隶之间强奸的规定。 ${HisA} avatar 出现在附近，确认了规则变更。`);
			if (V.assistant.personality > 0) {
				t.push(`"Done," ${heA} says. "我批准了。像 ${eventSlave.slaveName} 这样的可怜 ${girl} 应该能得到自己需要的东西。"`);
			} else {
				t.push(`"Done," ${heA} says.`);
			}
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`你没有对你面前的两名奴隶下达明确的命令，但她们完全明白了你的意思。 ${subSlave.slaveName} pales;`);
			if (subSlave.fetishKnown && subSlave.fetish === Fetish.SUBMISSIVE) {
				t.push(`${he2} 喜欢被操，但有人被命令去强奸 ${him2} is a bit much.`);
			} else if (subSlave.fetishKnown && subSlave.fetish === "masochist") {
				t.push(`${he2} 喜欢被伤害，但把调情的互动瞬间转变成一种情境，其中 ${he2} has no control at all kills ${his2} mood.`);
			} else {
				t.push(`${he2} wasn'对性行为非常抗拒，但被强迫打开时，无法避免被强奸't ${his2} idea of a good time.`);
			}
			t.push(`${eventSlave.slaveName}, meanwhile, looks`);
			if (subSlave.fetishKnown && subSlave.fetish === "dom") {
				t.push(`rather pleased. ${He} likes being on top enough that ${he}'愿意在必要时使用武力。`);
			} else if (subSlave.fetishKnown && subSlave.fetish === "sadist") {
				t.push(`positively predatory. The sadistic bitch actually prefers it this way.`);
			} else {
				t.push(`rather conflicted. ${He}'s obviously relieved ${he}'会得到纾解，但显然对用武力来得到自己想要的东西有些矛盾的心情 ${he} 欲望。`);
			}
			App.Events.addParagraph(frag, t);
			t = [];

			if (eventSlave.fetishKnown && (eventSlave.fetish === "dom" || eventSlave.fetish === "sadist")) {
				t.push(`${subSlave.slaveName} tries to get down on`);
				if (vaginal) {
					t.push(`the floor and offer ${his2} pussy`);
				} else {
					t.push(`${his2} knees and offer ${his2} asspussy`);
				}
				t.push(`without resistance, but ${eventSlave.slaveName} 另有打算，狠狠地把那可怜的奴隶推倒在地。 ${subSlave.slaveName}'s`);
				if (vaginal) {
					t.push(`屁股啪的一声撞在地板上`);
				} else {
					t.push(`knees hit the floor painfully`);
				}
				t.push(`and ${he2} moans unhappily as ${eventSlave.slaveName} penetrates ${him2}.`);
			} else {
				t.push(`${eventSlave.slaveName} clears ${his} 喉咙里很不舒服，不太确定该怎么办，而且显然不愿意去抓 ${subSlave.slaveName} and rape ${him}. ${subSlave.slaveName} resolves ${his} dilemma for ${him}, and`);
				if (vaginal) {
					t.push(`gets down on the ground, spreading ${his2} legs`);
					if (subSlave.belly >= 5000) {
						t.push(`to either side of ${his2} ${subBelly}`);
						if (subSlave.bellyPreg >= 3000) {
							t.push("pregnancy");
						} else {
							t.push("rounded belly");
						}
					}
					t.push(`and offering ${his2} pussy`);
				} else {
					t.push(`gets down on ${his2} knees, arching ${his2} back and presenting ${his2} asspussy`);
				}
				t.push(`without resistance. Relieved, ${eventSlave.slaveName} gets`);
				if (vaginal) {
					t.push(`on top of ${him2}`);
				} else {
					t.push(`behind ${him2}`);
				}
				t.push(`and starts to fuck.`);
			}
			t.push(Spoken(eventSlave, `"Thanks, ${master},"`));
			t.push(`pants ${eventSlave.slaveName} as ${he} humps away.`);
			t.push(Spoken(eventSlave, `"I'm <span class="mediumaquamarine">期待</span>能够随时这样做。"`));
			t.push(`${subSlave.slaveName} gasps, from`);
			if (vaginal) {
				t.push(`down under ${eventSlave.slaveName}.`);
			} else {
				t.push(`where ${eventSlave.slaveName} has ${his2} 脸贴着地面摩擦。`);
			}
			t.push(`显然, ${he2} hadn'意识到这并非't a one-time thing, and is <span class="gold">none too pleased</span> by having to give ${eventSlave.slaveName} ${his2}`);
			if (vaginal) {
				t.push(`pussy`);
			} else {
				t.push(`ass`);
			}
			t.push(`whenever ${he} wants it.`);
			eventSlave.trust += 3;
			if (vaginal) {
				subSlave.trust -= 3;
				seX(subSlave, "vaginal", eventSlave, "penetrative");
				if (canPenetrate(eventSlave)) {
					tryKnockMeUp(subSlave, 5, 0, eventSlave);
				}
			} else {
				subSlave.trust -= 3;
				seX(subSlave, "vaginal", eventSlave, "penetrative");
				if (canPenetrate(eventSlave)) {
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
			}

			App.Events.addParagraph(frag, t);


			return frag;
		}
	}
};
