
App.Events.REFIButtslut = class REFIButtslut extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave /InterestTargetID
				isSlaveAvailable,
				s => (s.fetish === Fetish.NONE || s.fetishStrength <= 60),
				s => (canSee(s) || canHear(s)),
				s => s.rules.speech !== "restrictive",
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "buttslut"),
				s => s.anus > 0,
				canDoAnal
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {he2, his2, himself2} = getPronouns(subSlave).appendSuffix("2");
		const {say, title: master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);

		if (canPenetrate(V.PC)) {
			tryKnockMeUp(subSlave, 5, 1, V.PC);
		}
		seX(subSlave, "anal", V.PC, "penetrative");

		let t = [];
		t.push(`在下午的中间，你从工作中抽出时间去进行性行为`);
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`在你的办公室里。${subSlave.slaveName} 真是个十足的屁股荡妇，以至于 ${he2} 享受 ${himself2} 到几乎不成体统的程度：呻吟、乞求，或者只是 ${his2} 嘴张开、${his2} 舌头耷拉着傻笑。你完事之后，${he2} 离开，你注意到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`在你办公室门口。你把 ${him} 叫了进来。`);
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.hormoneBalance >= 100)) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.balls === 0)) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`看来在你肛交……的时候，${he}从旁经过`, contextualIntro(eventSlave, subSlave), `and found the`);
		if (canSee(eventSlave)) {
			t.push(`sight`);
		} else {
			t.push(`sounds`);
		}
		t.push(`相当引人入胜。可以选择鼓励这种迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}变成另一个肛交妓女`, turn, virginityWarning()),
			new App.Events.Result(`暂时让 ${him} 远离肛门痴迷`, steer),
		]);

		function virginityWarning() {
			if (canDoAnal(eventSlave) && eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function turn() {
			t = [];
			if (!canTalk(eventSlave)) {
				if (eventSlave.accent >= 3) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`由于${he}不熟悉${V.language}，又没有手可以比划，所以${him}花了很长时间、令人沮丧地才传达出${he}希望你对${him}做你对${subSlave.slaveName}做过的事。`);
					} else {
						t.push(`由于${he}不熟悉${V.language}，所以${he}用手势请求你对${him}做你对${subSlave.slaveName}做过的事。`);
					}
				} else if (eventSlave.voice === 0) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`${He}既不会说话也没有手，所以${him}花了很长时间、令人沮丧地才传达出${he}希望你对${him}做你对${subSlave.slaveName}做过的事。`);
					} else {
						t.push(`${He}不会说话，所以${he}用手势请你对${him}做你之前对${subSlave.slaveName}做过的事。`);
					}
				} else {
					t.push(`${He} can't form`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`话语，也没有手，因此${him}花了漫长而令人沮丧的时间才表达清楚${he}希望你像对${subSlave.slaveName}做过的那样对${him}做。`);
					} else {
						t.push(`言语，所以${he}用手势请求你对${him}做你对${subSlave.slaveName}做过的事。`);
					}
				}
			} else {
				if (eventSlave.lips > 70) {
					t.push(`${He}透过${his}巨大的吮吸肉棒嘴唇${say}着，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					t.push(`${He} ${say}s 透过 ${his} 大号口腔穿孔，`);
				} else {
					t.push(`${He} ${say}s,`);
				}
				t.push(Spoken(eventSlave, `“${capFirstChar(master)}，你能对我那样做吗？”`));
			}
			t.push(`你让${him}说得更明确些，于是${he}又试了一次：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he}扭动着身子，直到${his}的屁股正对着你，`);
				if (canDoAnal(eventSlave)) {
					t.push(`长出一口气，${his} 的括约肌明显放松下来。`);
				} else {
					t.push(`并诱人地向后翘起 ${his}。`);
				}
			} else if (!canTalk(eventSlave)) {
				t.push(`${he} 尝试用手势描绘肛交，然后放弃了，转身指向了${his}的屁股。`);
			} else {
				t.push(Spoken(eventSlave, `"请${master}狠狠地肛我！"`));
			}
			if (canDoAnal(eventSlave)) {
				t.push(`当你把${him}扔到沙发上时，${He}惊讶地吱了一声，但${his}的急切显而易见。${He}做对了一切，随着你放松`);
				if (V.PC.dick === 0) {
					t.push(`把穿戴式阳具推进`);
				} else {
					t.push(`enter`);
				}
				t.push(`${his} 背和享受 ${himself} 一路到底。${He} 高潮强烈`);
				if (V.PC.dick === 0) {
					t.push(`the phallus`);
				} else {
					t.push(`the cock`);
				}
				t.push(`插入${his}的屁眼。<span class="devotion inc">${He}对你更加忠诚了，</span>而<span class="fetish gain">${his}的性趣如今集中在${his}的肛门上。</span>`);
				t.push(VCheck.Anal(eventSlave, 1));
			} else if (V.PC.dick !== 0) {
				t.push(`当你推入 ${him} 时，${He} 惊讶地轻叫了一声`);
				if (eventSlave.belly >= 300000) {
					t.push(`到${his}的${bellyAdjective(eventSlave)}上`);
					if (eventSlave.bellyPreg >= 1500) {
						t.push(`pregnancy`);
					} else {
						t.push(`belly`);
					}
				} else if (eventSlave.belly >= 5000) {
					t.push(`against the couch`);
				} else {
					t.push(`onto the couch`);
				}
				t.push(`and`);
				if (eventSlave.butt >= 6) {
					t.push(`hug ${his}`);
					if (eventSlave.butt <= 6) {
						t.push(`gigantic`);
					} else if (eventSlave.butt <= 7) {
						t.push(`ridiculous`);
					} else if (eventSlave.butt <= 10) {
						t.push(`immense`);
					} else if (eventSlave.butt <= 14) {
						t.push(`inhuman`);
					} else if (eventSlave.butt <= 20) {
						t.push(`absurdly massive`);
					}
					t.push(`环绕着你的阴茎。在它颤动的深处`);
					if (eventSlave.buttImplant / eventSlave.butt > .60) {
						t.push(`firmness,`);
					} else {
						t.push(`softness,`);
					}
					t.push(`你能清楚地感觉到${he}对${his}的后臀终于得到应有的关注有多兴奋。虽然${he}或许以为会被肛交，但你另有打算，于是你开始细细品味${his}臀瓣的深处。${He}是`);
					if (!canTalk(eventSlave)) {
						t.push(`practically`);
					}
					t.push(`在你射精到 ${him} 的时候发出呜咽，与你一同达到高潮，当 ${he} 感受到你的精液顺着 ${his} 的下背部流到 ${his} 的贞洁带时。`);
				} else if (eventSlave.butt >= 2) {
					t.push(`将你的阴茎滑入 ${his}`);
					if (eventSlave.butt <= 3) {
						t.push(`big`);
					} else if (eventSlave.butt <= 4) {
						t.push(`huge`);
					} else if (eventSlave.butt <= 5) {
						t.push(`enormous`);
					}
					if (eventSlave.buttImplant / eventSlave.butt > .60) {
						t.push(`firm`);
					} else {
						t.push(`soft`);
					}
					t.push(`臀部，压在${his}的肛门贞操带之上。你让${him}满怀期待地颤抖了一会儿，随后提醒${him}：取下带子是对优秀奴隶的奖赏，也许有一天你会让${him}从中解脱——但${he}还不配。说完，你开始朝${his}的后臀顶撞，享受着两瓣肉体贴在你掌心的触感。${He}是`);
					if (!canTalk(eventSlave)) {
						t.push(`practically`);
					}
					t.push(`在你射精到 ${him} 的时候发出呜咽，与你一同达到高潮，当 ${he} 感受到你的精液顺着 ${his} 的下背部流到 ${his} 的贞洁带时。`);
				} else {
					t.push(`将你的阴茎放在 ${his} 上休息`);
					if (eventSlave.butt <= 0) {
						t.push(`flat`);
					} else {
						t.push(`small`);
					}
					t.push(`臀部，压在${his}的肛门贞操带之上。你让${him}满怀期待地颤抖了一会儿，随后提醒${him}：取下带子是对优秀奴隶的奖赏，也许有一天你会让${him}从中解脱——但${he}还不配。说完，你开始在几乎称不上是屁股的部位之间顶撞。${He}是`);
					if (!canTalk(eventSlave)) {
						t.push(`practically`);
					}
					t.push(`在你射精到 ${him} 的时候发出呜咽，与你一同达到高潮，当 ${he} 感受到你的精液顺着 ${his} 的下背部流到 ${his} 的贞洁带时。`);
				}
				t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span>而<span class="fetish gain">${his}的性欲现在集中在${his}的臀部上。</span>`);
				seX(subSlave, "anal", V.PC, "penetrative");
			} else {
				t.push(`你用假阳具在${his}的肛部贞操带周围绕圈，随后提醒${him}，取下贞操带是对优秀奴隶的奖励，也许有一天你会让${him}从中解脱——但${he}还不配。说完，你的手拂过这名颤抖奴隶的臀部，把${him}送上了高潮。`);
				t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span>而<span class="fetish gain">${his}的性欲现在集中在${his}的臀部上。</span>`);
			}
			eventSlave.devotion += 4;
			eventSlave.fetish = "buttslut";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function steer() {
			t = [];
			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对肛交的兴趣之前叫来 ${eventSlave.slaveName}，`);
			if (canDoVaginal(eventSlave) || (eventSlave.dick > 0 && !(eventSlave.chastityPenis))) {
				t.push(`and let ${him} masturbate while`);
				if (V.PC.dick === 0) {
					t.push(`eating you out,`);
					seX(eventSlave, "oral", V.PC, "vaginal");
				} else {
					t.push(`sucking you off,`);
					seX(eventSlave, "oral", V.PC, "penetrative");
				}
				t.push(`将非肛交与愉悦联系起来。`);
			} else {
				t.push(`并玩弄 ${him} 直到 ${he} 喷射而出，同时小心地不刺激 ${his} 的臀部。`);
			}
			t.push(`你会留意 ${him}，而经过这次纠正，<span class="devotion inc">${he} 会对你更加顺从。</span>`);
			eventSlave.devotion += 4;
			return t;
		}
	}
};
