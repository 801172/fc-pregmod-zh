App.Events.RESSDesperateBreeder = class RESSDesperateBreeder extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => canPenetrate(V.PC),
			() => V.PC.belly < 100000,
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.sexualFlaw === SexualFlaw.BREEDER,
				s => canGetPregnant(s, !fertKnown(s)),
				s => canImpreg(s, V.PC, !fertKnown(s)),
				s => ((s.mpreg === 0 && s.vagina > 0) || (s.mpreg === 1 && s.anus > 0)),
				s => s.preg === 0,
				s => s.counter.PCChildrenBeared > 2,
				s => s.belly < 100,
				s => s.trust > 50,
				s => s.devotion > 20,
				s => overpowerCheck(s, V.PC) < 0,
				canSee,
				canHear,
				hasBothArms,
				canWalk
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const {womenPC} = getPronouns(V.PC).appendSuffix("PC");

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`偶尔有比较多情的奴隶夜里来访并不罕见，所以当你被性癖好从睡梦中唤醒时`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
		t.push(`你很容易猜到${girl}想要什么。`);
		if (canTalk(eventSlave)) {
			t.push(`"${Master}," ${he} whispers. "${Spoken(eventSlave, `我再也受不了了，我需要怀上孩子。`)}"`);
			t.push(`${His} 声音开始提高，因为想到有可能拥有 ${his} addiction sated comes closer.`);
			t.push(`"${Spoken(eventSlave, `我能感觉到体内的卵, ${Master}, and I want, no, NEED you to fertilize it for me. You'll do that, right? You've done it before...`)}"`);
			t.push(`${He}开始把${his} ${eventSlave.mpreg === 1 ? "rear" : "pussy"}贴着你的胯部磨蹭，希望引诱你勃起。你的身体很快有了反应，${he}调整${himself}的位置以便被插入。`);
			t.push(`"${Spoken(eventSlave, `参见 ${Master}? He wants it too!`)}"`);
			t.push(`${He} 在顶端上扭动着，闪烁着贪婪的光芒 ${his} eye${hasBothEyes(eventSlave) ? "s" : ""}.`);
			t.push(`"${Spoken(eventSlave, `He knows I'm ready to be knocked up... So stop trying to deny your feelings and FUCK ME! KNOCK ME UP! NOW!`)}"`);
		} else {
			t.push(`${He}用手势表示${he}想立刻让${him}怀上孩子；既然你以前做过，你现在就要再做一次。随着${he}开始把${his} ${eventSlave.mpreg === 1 ? "rear" : "pussy"}贴在你的胯部磨蹭，想让你勃起，${His}的动作变得越来越紊乱。你的身体迅速作出反应，${he}调整好${himself}的姿势准备承受插入。${his}眼${hasBothEyes(eventSlave) ? "s" : ""}中的渴望显而易见，${he}努力表达着${him}不怀孕有多难受，以及你多么想把再一两个小面包放进${his}的烤箱里。${He}贴着你的鸡巴前端扭动，迫使你支撑${his}的重量，同时${he}拼命打手势让你把${him}套到你的肉棒上。`);
		}
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`你知道 ${his} 对怀孕的痴迷，因此 ${he} 很可能会冷静下来并停止 ${canTalk(eventSlave) ? "大喊大叫" : `${his} outburst`} 一旦你在 ${him} 释放了你的能量，但你将失去对局势的控制。`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}${he}想要的东西`, matingPress),
			new App.Events.Result(`让 ${him} 随 ${his} 的意`, cowgirl),
			new App.Events.Result(`Push ${him} off`, reverseRape),
		]);

		function matingPress() {
			let frag = document.createDocumentFragment();
			t = [];

			t.push(`那好吧，既然${he}这么想要个孩子，你就给${him}一个。你引导${him}躺到${his}的背上，同时${he}`);
			if (canTalk(eventSlave)) {
				t.push(`试图向${say}道谢，`);
			} else {
				t.push(`试图签署${his}的感谢信，`);
			}
			t.push(`但你不让${him}完事。你抓住${him}的双腿，把${him}压成交配体位，将你自己整根没入${his}的${eventSlave.mpreg === 1 ? "asspussy" : "vagina"}，彻底打乱${he}可能有的任何思绪。你或许是在给${him}${he}想要的东西，但你不会让${him}用腿锁困住你，把${he}能榨出的每一滴精液都榨干。你慢慢地来，在${he}期待地喘息时享受着快感，然后释放你的种子`);
			if (V.PC.dick > 2) {
				t.push(`deep `);
			} else {
				t.push(`as deep as you can`);
			}
			t.push(`射进${him}体内，引发${his}的高潮，让${him}扭动着，而你懒洋洋地让最后几股滑进${him}。心满意足后，你滚回床上继续睡，${he}则依偎在你身旁。除了沉重的呼吸声，至少${he}现在安静多了。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`那天早上晚些时候你醒来，发现${him}正捧着${his} ${eventSlave.bellySagPreg > 0 ? "softly sagging" : "lower"}的肚子，<span class="devotion inc">品味着你种在${him}体内的礼物</span>。`);
			if (canTalk(eventSlave)) {
				t.push(`"${Spoken(eventSlave, `我'对不起，我昨晚有点失控了，${Master}。谢谢你包容我，我'm not sure many ${womenPC} would.`)}"`);
			} else {
				t.push(`当${he}注意到你起来了，${he}迅速为${his}的行为道歉，并感谢你愿意容忍${his}的心理障碍。`);
			}
			t.push(`<span class="trust inc">${He}很幸运能有你，而且 ${he} 也知道这一点。</span>`);
			App.Events.addParagraph(frag, t);
			eventSlave.devotion += 3;
			eventSlave.trust += 2;
			tryKnockMeUp(eventSlave, 100, 2, V.PC);
			if (eventSlave.mpreg === 1) {
				seX(eventSlave, "anal", V.PC, "penetrative", 1);
			} else {
				seX(eventSlave, "vaginal", V.PC, "penetrative", 1);
			}

			return frag;
		}

		function cowgirl() {
			let facialDiverted = true;
			let frag = document.createDocumentFragment();
			t = [];

			t.push(`如果${he}想包揽全部工作，那您就只管躺下来欣赏表演吧。`);
			if (canTalk(eventSlave)) {
				t.push(`${He} 高兴地尖叫起来，`);
				t.push(`"${Spoken(eventSlave, `Sure thing! 第一次装载应该快好了，所以我们'肯定还会再去的。你't mind that, right ${Master}?`)}"`);
			} else {
				t.push(`${He} 开心地笑着，${he} 开始骑在你的阴茎上。`);
			}
			t.push(`一直被吊着这么久，在${his}对你这裆部的猛烈攻击下你没撑多久，很快就把一炮射进了${his}深处。`);
			if (canTalk(eventSlave)) {
				t.push(`"${Spoken(eventSlave, `Oh no, ${Master}, that felt small, there'没有可能仅仅通过那样就怀孕。你需要更加努力地工作，才能真正被精液充满，但不要'别担心，全都交给我吧。`)}"`);
			} else {
				t.push(`${He}皱起眉头，显然对你半睡半醒时的射精不满。${He}加快节奏，拼命想从你身上榨出一次真正的射精。`);
			}
			App.Events.addParagraph(frag, t);
			t = [];
			if (V.PC.belly >= 30000) {
				t.push(`尽管你很想想看${him}晃来晃去，但你所能看到的只有自己的${V.PC.bellyPreg > 100 ? "pregnant" : "bulging"}肚子在${his}的努力下被向前顶起。`);
				if (canTalk(eventSlave)) {
					if (V.PC.bellyPreg > 100) {
						t.push(`"${Spoken(eventSlave, `You're a nasty ${girl}, ${Master},`)}"`);
						t.push(`${he} ${say}s,`);
						t.push(`"${Spoken(eventSlave, `teasing me with that bump. You better make it up to me by filling me with babies.`)}"`);
					} else {
						t.push(`"${Spoken(eventSlave, `You're such a tease, ${Master},`)}"`);
						t.push(`${he} ${say}s,`);
						t.push(`"${Spoken(eventSlave, `你知道我等不及想有个那么大的孕肚了。`)}"`);
					}
				} else {
					t.push(`You can tell ${he} 羡慕你圆润的肚子，渴望拥有 ${his} own expanding to match.`);
				}
				if (eventSlave.dick > 0 && eventSlave.chastityPenis === 0 && canAchieveErection(eventSlave)) {
					t.push(`随着 ${he} 在你茎身上下起伏时，你注意到有坚硬的东西摩擦着你小腹的下侧; ${his} 自己的勃起不受控制地磨蹭着你，并且 ${he} 如此沉浸其中，以至于你怀疑 ${he}'ll have the respect to direct ${his} ejaculation away from you. Before long, ${he} 在高潮中绷紧身体，你感觉到正如你所预料的，喷洒在你的小腹上。`);
					facialDiverted = false;
				}
			} else {
				t.push(`你很享受看着 ${his}`);
				if (eventSlave.boobs >= 300) {
					if (eventSlave.boobs < 400) {
						t.push(`small breasts`);
					} else if ((eventSlave.boobsImplant / eventSlave.boobs) >= .75) {
						t.push(`fake tits`);
					} else if (eventSlave.boobs < 1000) {
						t.push(`large breasts`);
					} else if (eventSlave.boobs < 2500) {
						t.push(`heavy boobs`);
					} else {
						t.push(`enormous udders`);
					}
					t.push(`and`);
				}
				if (eventSlave.bellySagPreg > 0) {
					t.push(`身体，仍因之前的怀孕而松弛下垂,`);
				} else if (eventSlave.weight >= 95) {
					t.push(`wobbly body`);
				} else if (eventSlave.weight > 30) {
					t.push(`chubby body`);
				} else if (eventSlave.weight > 10) {
					t.push(`soft body`);
				} else if (eventSlave.muscles > 50) {
					t.push(`ripped body`);
				} else if (eventSlave.muscles > 10) {
					t.push(`toned body`);
				} else {
					t.push(`lithe body`);
				}
				t.push(`bouncing`);
				if (V.PC.belly >= 5000) {
					t.push(`上下起伏，越过你隆起的 ${V.PC.bellyPreg > 100 ? "pregnant" : "bulging"} 腹部。`);
				} else {
					t.push(`around as ${he} 在你的阴茎上上下晃动。`);
				}
				if (canTalk(eventSlave)) {
					if (V.PC.bellyPreg > 100) {
						t.push(`"${Spoken(eventSlave, `You're such a tease, ${Master},`)}"`);
						t.push(`${he} ${say}s as ${he} leans into your pregnancy,`);
						t.push(`"${Spoken(eventSlave, `你知道我迫不及待想让我的也开始变大。`)}"`);
					} else {
						t.push(`"${Spoken(eventSlave, `Do you like what you see, ${Master},`)}"`);
						t.push(`${he} ${say}s teasingly,`);
						t.push(`"${Spoken(eventSlave, `我是不可能不怀上个孩子就离开这里的，对吧？`)}"`);
					}
				}
				if (eventSlave.dick > 0 && eventSlave.chastityPenis === 0) {
					const cumShot = cumLoad(eventSlave);
					if (eventSlave.dick > 10) {
						t.push(`You're very aware of ${his} massive dick slapping against you and the precum from its tip getting dangerously close to dripping on you. You order ${him} 把它指向别处，可对方充耳不闻，你只好亲自动手把它推到一边，好让 ${he} 明天能射在更容易清理的地方。`);
					} else if (canAchieveErection(eventSlave)) {
						t.push(`You can't help but notice ${his} erection and the precum beading at its tip. You order ${him} to point it somewhere else, but ${he} is too lost in ${his} growing pleasure to listen. Worse still, you're pinned under ${his} weight and have no chance of avoiding the coming ejaculation, nor any that follow it.`);
						if (cumShot >= 1) {
							t.push(`从……流出的精液量 ${him} when ${he} cums is unreal, and there is no blocking it from washing across you.`);
						} else if (cumShot >= .1) {
							t.push(`You manage to block ${him} 用手给你颜射，但你最后还是被一道道精液糊满 ${his} cum.`);
						} else {
							t.push(`至少，仿佛这算是什么安慰似的 ${his} 精液稀薄无力，只是怯生生地溅落在你的下腹上，当 ${he} cums.`);
						}
						facialDiverted = false;
					} else {
						t.push(`You can't help but notice ${his} limp dick flopping about and the precum being flung from its tip. You order ${him} to get it under control, but ${he} is too lost in ${his} growing pleasure to listen. Worse still, you're pinned under ${his} weight and have no chance of avoiding the coming ejaculation, nor any that follow it.`);
						if (cumShot >= 1) {
							t.push(`Like a loose firehose, ${he} 胡乱地朝你喷射出一股精液, ${himself} and ${his} 周围，把范围内的一切都彻底浸透。`);
						} else if (cumShot >= .1) {
							t.push(`You block most of ${his} 精液溅到你的脸上，但最后还是弄得到处都是。`);
						} else {
							t.push(`至少，仿佛这算是什么安慰似的 ${his} loads are small even though ${he} still shakes them everywhere.`);
						}
						facialDiverted = false;
					}
				}
			}
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`${He} 骑在你身上，感觉过了好几个小时，几乎不顾你的感受; ${his} 唯一的目标就是尽可能多地把你的精液灌进 ${his} fertile womb as possible. With one last blast of ${eventSlave.balls > 0 ? "your " : ""}cum, ${he} 终于结束，醉醺醺地滑到你身旁，一只手搭在`);
			if (cumLoad(V.PC) >= 1) {
				t.push(`on the swell ${his} semen-filled`);
			} else {
				t.push(`over ${his} lower `);
			}
			t.push(`belly, <span class="trust inc">completely satisfied.</span>`);
			if (!facialDiverted) {
				if (V.PC.balls >= 50) {
					t.push(`而你则浑身沾满了 ${his} 精液，以及一对酸痛不已的睾丸，来自 ${he} was bouncing against them.`);
				} else {
					t.push(`另一方面，你只剩下一根酸痛的阴茎、隐隐作痛的骨盆，还有一层 ${his} ${eventSlave.geneMods.aggressiveSperm === 1 ? "lively" : "rapidly drying"} sperm.`);
				}
				if (canMove(V.PC)) {
					t.push(`你从床上滑下来去清理自己，并稍微 ${V.PC.refreshment} to calm yourself down.`);
				} else if (haremLength() + servantsLength() > 0) {
					t.push(`You call for ${servantsLength() > 0 ? "one of your servants" : "a member of your harem"} 来给你清理干净，并带来一点 ${V.PC.refreshment} to calm your nerves.`);
				} else if (S.Bodyguard) {
					t.push(`由于没有别人能做这件事，你可怜的保镖 ${S.Bodyguard.slaveName} is left to clean you up.`);
				} else {
					if (eventSlave.geneMods.aggressiveSperm === 1 && isVirile(eventSlave)) {
						t.push(`由于你自己动弹不得，你会就这样被困住，直到早晨的清洁时间，这意味着你什么都做不了，只能看着 ${his} energetic loads steadily make their way down to your crotch. By the time the sun rises,`);
						if (canImpreg(V.PC, eventSlave)) {
							if (tryKnockMeUp(V.PC, 100, 2, eventSlave)) {
								t.push(`<span class="pregnant">you've been thoroughly impregnated.</span>`);
							} else {
								t.push(`you've probably been impregnated.`);
							}
						} else {
							t.push(`most of ${his} 精液已经渗入你的体内; it's a good thing ${he} can't get you pregnant.`);
						}
					} else {
						t.push(`而既然你自己动不了，你就只能将就 ${his} loads all over you until your morning cleaning. Just great.`);
					}
				}
			} else if (V.PC.balls >= 50) {
				t.push(`而你呢，只能顶着一对疼得厉害的蛋蛋，努力重新入睡，这都是因为 ${he} was bouncing against them.`);
			} else {
				t.push(`而你呢，只能顶着酸痛的老二和隐隐作痛的骨盆，努力重新入睡。`);
			}
			App.Events.addParagraph(frag, t);
			eventSlave.trust += 4;
			tryKnockMeUp(eventSlave, 100, 2, V.PC);
			if (eventSlave.mpreg === 1) {
				seX(eventSlave, "anal", V.PC, "penetrative", 4);
			} else {
				seX(eventSlave, "vaginal", V.PC, "penetrative", 4);
			}

			return frag;
		}

		function reverseRape() {
			t = [];

			t.push(`When you try to reach for ${him}, ${he} grabs your ${hasBothArms(V.PC) ? "wrists" : "wrist"} and pins you down; ${he}'占了你的上风，并且打算加以利用。`);
			if (canTalk(eventSlave)) {
				t.push(`"${Spoken(eventSlave, `No! I need this! You WILL get me pregnant!`)}"`);
			} else {
				t.push(`${He} 恶狠狠地瞪着你，显然打算把 ${he} 自己来这里想要的东西强行夺走，必要时不惜动武。`);
			}
			t.push(`随着 ${he} 猛地坐到你的勃起阴茎上，很明显已经深入到了 ${he} planned this out; ${he} 一直让你处于临界边缘，因此只需几下快速的上下起伏就能让你达到高潮。`);
			if (canTalk(eventSlave)) {
				t.push(`${He} leans in close and whispers,`);
				t.push(`"${Spoken(eventSlave, `Thank you, ${Master}, you're the best,`)}"`);
				t.push(`before snapping back to ${his} senses and releasing you.`);
			} else {
				t.push(`随着 ${he} feels your warm ejaculate fill ${his} depths, ${he} 连连做着道歉的手势，徒劳地希望你能手下留情，然后才从你身上爬下来。`);
			}
			if (canTalk(eventSlave)) {
				t.push(`"${Spoken(eventSlave, `I'm sorry, I'm so sorry! 我本不想弄成这样的。..`)}"`);
			}
			t.push(`${He}迅速逃离现场，<span class="trust dec">害怕即将到来的后果。</span>`);
			eventSlave.trust -= 10;
			tryKnockMeUp(eventSlave, 100, 2, V.PC);
			if (eventSlave.mpreg === 1) {
				seX(eventSlave, "anal", V.PC, "penetrative", 1);
			} else {
				seX(eventSlave, "vaginal", V.PC, "penetrative", 1);
			}

			return t;
		}
	}
};
