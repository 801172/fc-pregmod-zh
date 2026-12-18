App.Events.RESSDesperatelyHorny = class RESSDesperatelyHorny extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.rules.release.masturbation === 0,
				s => !App.Utils.hasNonassignmentSex(s),
				s => s.lusty > 0,
				s => s.devotion >= -20,
				s => s.trust >= -50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`看上去极度不快，偶尔瑟瑟发抖，`,
			contextualIntro(PC, eventSlave, true),
			`comes to see you.`
		);
		if (eventSlave.rules.speech === "restrictive") {
			r.push(`由于 ${he} 不被允许说话，${he} 只是走进你的办公室站在那里，不知所措。`);
		} else {
			if (!canTalk(eventSlave)) {
				r.push(`${He}试图向${his}传达些什么`);
				if (hasBothArms(eventSlave)) {
					r.push(`hands,`);
				} else {
					r.push(`hand,`);
				}
				r.push(`但 ${he} 太分心了，${he} 应付不来。${He} 开始有点发抖，然后放弃了。`);
			} else {
				r.push(
					Spoken(eventSlave, `"${Master}，求求您！求求您——我——求您了，我需要——哦，${Master}——"`),
					he
				);
				if (SlaveStatsChecker.checkForLisp(eventSlave)) {
					r.push(`lisps frantically.`);
				} else {
					r.push(`babbles.`);
				}
				r.push(`${He}开始微微发抖，然后陷入沉默。`);
			}
		}
		r.push(`${his} 痛苦的原因很明显：`);
		if (eventSlave.chastityPenis === 1) {
			r.push(`${his}的贞操笼大部分是实心的，但在${his}阴茎头被固定住的位置下方有一个小孔，正滴着前列腺液。${He}在性方面毫无办法，而且性兴奋过度到${he}滴出的前列腺液比普通扶她正常射出的还要多。`);
		} else if (eventSlave.dick > 0 && eventSlave.hormoneBalance >= 100 && !canAchieveErection(eventSlave)) {
			r.push(`不过激素让它保持柔软, ${his} 阳具正滴下一股前液; droplets of the stuff spatter ${his} legs. One of ${his} spasms brings ${his} dickhead brushing against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile" && !canAchieveErection(eventSlave)) {
			r.push(`though ${he}'s chemically castrated, ${his} 柔软的阳具正滴下一股稀薄的前液; droplets of the stuff spatter ${his} legs. One of ${his} spasms brings ${his} dickhead brushing against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
		} else if (eventSlave.dick > 0 && eventSlave.balls === 0 && !canAchieveErection(eventSlave)) {
			r.push(`though ${he}'s gelded, ${his} 柔软的阳具正滴下一股稀薄的前液; droplets of the stuff spatter ${his} legs. One of ${his} spasms brings ${his} dickhead brushing against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
		} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`though ${he}'s far too large to get hard, ${his} 充血的阳具正滴下一股稀薄的前液; droplets of the stuff spatter the floor. One of ${his} spasms brushes the length of ${his} cock against ${his} thigh, and the stimulation almost brings ${him} to orgasm.`);
		} else if (eventSlave.dick > 0) {
			if (eventSlave.dick > 4) {
				r.push(`${his}巨大的阴茎痛苦地挺立着，每当${he}动一下，就会散落出前列腺液滴。${his}的一次痉挛使${his}龟头擦过${his}`);
			} else if (eventSlave.dick > 2) {
				r.push(`${his}傲人的阴茎痛苦地挺立着，每当${he}动一下，就会散落出前列腺液滴。${his}的一次痉挛使${his}龟头擦过${his}`);
			} else {
				r.push(`${his}的小阴茎痛苦地挺出，每当${he}一动都会散落出几滴前液。${his}的一次痉挛让${his}龟头蹭到${his}`);
			}
			if (eventSlave.belly >= 10000 || eventSlave.weight > 95) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy,`);
				} else {
					r.push(`belly,`);
				}
			} else {
				r.push(`abdomen,`);
			}
			r.push(`并且这种刺激几乎让 ${him} 达到高潮。`);
		} else if (eventSlave.chastityVagina) {
			r.push(`女性的分泌物从${his}的贞洁带后面渗出。${His}的阴道非常渴望被fuck，正在分泌天然的润滑液，以帮助阴茎穿透那保护性的盾牌。`);
		} else if (eventSlave.clit > 3) {
			r.push(`${his}类似阴茎的阴蒂痛苦地肿胀，突出得非常明显。空气对${his}阴蒂的刺激让${him}始终处于即将高潮的边缘。`);
		} else if (eventSlave.clit > 0) {
			r.push(`${his}可爱的阴蒂痛苦地充血肿胀，${his}的小穴湿得淌出细细的水流，顺着${his}大腿内侧流下。${his}的一次痉挛让${his}的阴蒂无意间蹭到${his}的手，这刺激几乎让${him}达到高潮。`);
		} else if (eventSlave.labia > 0) {
			r.push(`${his}可爱的阴唇痛苦地充血肿胀，${his}的小穴湿得淌出细细的水流，顺着${his}大腿内侧流下。${his}的一次痉挛让${his}丰厚的阴唇蹭到${his}的大腿，这刺激几乎让${him}达到高潮。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`虽然 ${he} 没有外生殖器可以展示它，但 ${he} 的脸红且不舒服，不自觉地展示了 ${his} 的屁股，因为那是 ${his} 唯一真正能达到高潮的途径。`);
		} else {
			r.push(`${his}的小穴湿得淌出细细的水流，顺着${his}大腿内侧流下。${his}的一次痉挛给${him}带来足够的刺激，几乎让${him}达到高潮。`);
		}
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`这是连续几天在营养系统提供的奴隶饮食下没有释放的结果。${his} 食物中含有的温和催情成分会增强 ${his} 的性欲，而这种高涨的欲望若不定期纾解便会不断累积。看来 ${he} 已经好几天没有真正 ${hers} 了，可怜的 ${girl} 大概满脑子只想着这件事。${He} 欲火难耐，${he} 会为了一泄而做任何事。不过，${he} 确实带着 ${his} 的困扰来找你，而不是偷偷自慰。`]);

		let choices = [new App.Events.Result(`触摸${him}足够久，让${him}高潮`, touch)];
		if (eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE) {
			choices.push(new App.Events.Result(`奖励 ${him} 前来找你`, reward, virginityWarning()));
		}
		choices.push(new App.Events.Result(null, null, `Let ${him} get off:`));
		const unknownWeakFetish = (eventSlave.fetishKnown !== 1 || eventSlave.fetishStrength <= 95);
		if (eventSlave.fetish !== "cumslut" || unknownWeakFetish) {
			choices.push(new App.Events.Result(`while ${he} sucks`, sucks));
		}
		if (eventSlave.fetish !== "boobs" || unknownWeakFetish) {
			choices.push(new App.Events.Result(`during nipple play`, nipple));
		}
		if ((eventSlave.fetish !== "pregnancy" || unknownWeakFetish) && canDoVaginal(eventSlave)) {
			choices.push(new App.Events.Result(`during insemination play`, insemination, eventSlave.vagina === 0 ? `此选项将夺走${his}的童贞` : null));
		}
		if ((eventSlave.fetish !== "buttslut" || unknownWeakFetish) && canDoAnal(eventSlave)) {
			choices.push(new App.Events.Result(`而 ${he} 被插进后庭`, ass, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null));
		}
		if (eventSlave.fetish !== "humiliation" || unknownWeakFetish) {
			choices.push(new App.Events.Result(`in public`, inPublic));
		}
		if (eventSlave.fetish !== "submissive" || unknownWeakFetish) {
			choices.push(new App.Events.Result(`在臣服于您之后`, submitting, virginityWarning()));
		}
		if (eventSlave.fetish !== "masochist" || unknownWeakFetish) {
			choices.push(new App.Events.Result(`while in pain`, pain, virginityWarning()));
		}
		App.Events.addResponses(node, choices);

		function touch() {
			r = [];
			r.push(`你告诉 ${him} that ${he} lai 主动来找你，值得奖励。 ${He} almost bursts into tears and nods jerkily, unable to do anything else. You brush a finger across ${his} cheek, ${his} ear, ${his} lips; at each touch ${he}`);
			if (!canTalk(eventSlave)) {
				r.push(`breathes in sharply.`);
			} else {
				r.push(`gasps.`);
			}
			r.push(`你绕到 ${him} 身后，一只手沿着 ${his} 的侧腹滑到 ${his} 的臀部，然后绕到 ${his}`);
			if (eventSlave.belly >= 10000 || eventSlave.bellyPreg >= 5000) {
				r.push(`popped`);
			}
			r.push(`肚脐，一直到杯 ${his} 胸部。你的跑一个拇指`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`over`);
			} else {
				r.push(`into`);
			}
			r.push(`每个乳头都几乎让${him}快要失控。你的手再次向下移动，`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(`掰开 ${his} 的臀瓣，挑逗 ${his} 紧收的肛门，然后向前划过 ${his} 会阴。从那里，你描摹 ${his} 阴唇，最后捏了一下 ${his} ${eventSlave.dick > 0 ? "cockhead" : "clit"}——这就足够了。`);
			} else if (canDoAnal(eventSlave)) {
				r.push(`张开 ${his} 的臀部，逗弄 ${his} 紧绷的肛门，然后向前滑过 ${his} 的会阴 —— 这就足够了。`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`抚摸 ${his} 的阴唇，然后继续到 ${his} ${eventSlave.dick > 0 ? "cockhead" : "clit"} ——这就已经足够了。`);
			} else {
				r.push(`先给${his}的臀瓣揉搓一番，再挑逗${his}的贞操——而这已经足够了。`);
			}
			r.push(`${He} 一阵痉挛，向前扑倒`);
			if (eventSlave.belly >= 300000) {
				r.push(`到${his}淫靡的肚子上。`);
			} else {
				r.push(`and almost falling.`);
			}
			r.push(`${He} hurries to clean up after ${himself}, sobbing with relief and thanking you; ${his} submissiveness to you <span class="devotion inc">has increased.</span>`);
			eventSlave.devotion += 4;
			eventSlave.lusty = 0;
			return r;
		}

		function reward() {
			const {heU, hisU, himU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
			const child = eventSlave.pregType > 1 ? "children" : "child";
			r = [];
			r.push(`当你告诉 ${him} 时，${He} 几乎如释重负地哭了出来`);
			switch (eventSlave.fetish) {
				case "submissive":
					r.push(`以胎儿姿势侧躺在你的桌子上，${his} 侧朝下。${He} 急忙爬上来，抱住 ${his} 的膝盖`);
					if (eventSlave.belly >= 10000) {
						r.push(`用${his} ${belly}尽${he}所能`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnancy`);
						}
						r.push(`in the way`);
					}
					r.push(r.pop() + `，在光滑的表面上把 ${himself} 转了一圈，让 ${his} 的臀部正对着你。你站起身把 ${him} 拉过来，${his} ${eventSlave.skin} 的肌肤滑过冰凉的玻璃桌面，直到 ${his}`);
					if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
						r.push(`屁股正好在桌子边缘。你先用阴道性交暖身，然后将注意力转移到 ${his} 被忽视的肛门上。`);
						r.push(VCheck.Both(eventSlave, 3));
						r.push(`当你结束时，你`);
					} else if (canDoAnal(eventSlave)) {
						r.push(`臀部正好在桌子边缘。`);
						r.push(VCheck.Anal(eventSlave, 3));
						r.push(`你好好地 fuck 了它，然后`);
					} else if (canDoVaginal(eventSlave)) {
						r.push(`阴道正好在桌子的边缘。`);
						r.push(VCheck.Vaginal(eventSlave, 3));
						r.push(`你好好地 fuck 了它，然后`);
					} else {
						r.push(`嘴巴就在桌子边缘。你狠狠地fuck它，然后`);
						seX(eventSlave, "oral", PC, "penetrative", 3);
					}
					r.push(`粗鲁地命令${him}清理干净后立刻回来。你把${him}当作一个不错的小桌面`);
					if (PC.dick !== 0) {
						r.push(`cockholster`);
					} else {
						r.push(`sex toy`);
					}
					r.push(`在当天余下的时间里。`);
					break;
				case "cumslut":
					r.push(`钻到你的书桌下，并`);
					if (PC.dick !== 0) {
						r.push(`suck a dick`);
						if (PC.vagina !== -1) {
							r.push(`and eat a pussy`);
						}
					} else {
						r.push(`eat pussy`);
					}
					r.push(`while you work.`);
					if (eventSlave.belly >= 120000) {
						r.push(`当${his}的${belly}肚子撞到你时，你叹了口气，把椅子转到一边；${he}以${his}胀大的状态根本塞不进那下面。`);
					}
					r.push(`${He}如此饥渴，${he}几乎没能`);
					if (PC.dick !== 0) {
						r.push(`你的阴茎进入 ${his} 的嘴巴`);
					} else {
						r.push(`${his} 嘴唇和舌头在你的阴道上`);
					}
					r.push(`在 ${he} 自行高潮之前，颤抖着发出美妙的呻吟。你将 ${him} 保持在那儿一段时间，做一些轻柔的工作，偶尔高潮，而 ${he} 温柔地`);
					if (PC.dick !== 0) {
						r.push(`blows you`);
						if (PC.vagina !== -1) {
							r.push(`and eats you out`);
						}
					} else {
						r.push(`温柔地抚摸你湿润的阴道`);
					}
					r.push(r.pop() + `.`);
					seX(eventSlave, "oral", PC, "penetrative", 3);
					break;
				case "humiliation":
					r.push(`赤身裸体地跑过 ${V.arcologies[0].name}，给一位市民送一条无关紧要的消息。${He} 满脸通红，既尴尬又期待。${He} 憋得太久，以至于还没走出顶层公寓门口十步、朝 ${his} 的目标前进，那些毫不掩饰地盯着 ${his} 赤裸发情身体的目光，就已经把 ${him} 推到了临界点。`);
					if (eventSlave.chastityPenis === 1) {
						r.push(`随着 ${he}`);
						if (eventSlave.belly >= 10000) {
							r.push(`waddles`);
						} else {
							r.push(`walks`);
						}
						r.push(`与此同时，${his} 的贞操笼不断渗出前液，溅在 ${his} 的腿上，使 ${his} 的绝望对任何看向 ${him} 的人来说都显而易见`);
						if (eventSlave.belly >= 150000) {
							r.push(`from behind`);
						}
						r.push(r.pop() + `.`);
					} else if (canAchieveErection(eventSlave)) {
						r.push(`${His} 岩石坚硬的阴茎，`);
						if (eventSlave.belly >= 150000) {
							r.push(`${his} ${belly}的尺寸逼得它低垂，`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`stomach`);
							}
							r.push(`as ${he}`);
							if (eventSlave.belly >= 10000) {
								r.push(`waddles`);
							} else {
								r.push(`walks`);
							}
							r.push(`匆忙前行，突然抽动并射出一小股精液到 ${his}腹部的下方。`);
						} else {
							r.push(`笔直向前伸出，如同${he}`);
							if (eventSlave.belly >= 10000) {
								r.push(`waddles`);
							} else {
								r.push(`walks`);
							}
							r.push(`匆忙地前进，突然向上抽动并射出一小股精液。`);
							if (eventSlave.belly >= 10000) {
								r.push(`沿着${his}的下侧`);
								if (eventSlave.bellyPreg >= 3000) {
									r.push(`pregnant`);
								}
								r.push(`belly`);
							}
							r.push(r.pop() + `.`);
						}
						r.push(`当 ${he} 踉跄向前时，每走一步都会再喷出一股。`);
					} else if (eventSlave.dick > 0) {
						r.push(His);
						if (eventSlave.dick > 6) {
							r.push(`enormous`);
						}
						r.push(`柔软的阴茎，随着${he}摆动，`);
						if (eventSlave.belly >= 10000) {
							r.push(`waddles`);
						} else {
							r.push(`walks`);
						}
						r.push(`匆忙地向前走，开始虚弱地抽搐并渗出少量的精液。当 ${he} 跌跌撞撞地向前走时，每一步都会再渗出一些精液。`);
					} else if (eventSlave.anus > 2) {
						r.push(`当 ${he} 因高潮而踉跄了一下，${his}`);
						if (canDoAnal(eventSlave)) {
							r.push(`裸露的肛门从${him}背后很容易看到，其淫秽的痉挛吸引着注意。`);
						} else {
							r.push(`肛门在${his}的贞操下淫荡地痉挛，而${his}的奇怪动作引起了注意。`);
						}
					} else if (canDoVaginal(eventSlave)) {
						r.push(`${He}把${his}的注意力集中在${his}的阴户上，笨拙地踉跄前行，因为${he}一边试着走路，一边用手指插弄${himself}。`);
					} else if (canDoAnal(eventSlave)) {
						r.push(`${He}把${his}的注意力集中在${his}的后穴上，笨拙地踉跄前行，因为${he}一边试着走路，一边玩弄${his}自己的屁股。`);
					} else if (eventSlave.vagina > 0) {
						r.push(`当 ${he} 踉跄前行时，${He} 将些许女性爱液喷溅到 ${his} 的大腿内侧，在 ${him} 身后留下一股女人欢愉的气味。`);
					} else {
						r.push(`${He} 将 ${his} 的注意力集中在 ${his} 的乳房上，笨拙地走着，而 ${he} 尝试行走时`);
						if (eventSlave.nipples !== "fuckable") {
							r.push(`tweak`);
						} else {
							r.push(`finger`);
						}
						r.push(`${his} 自己的乳头同时。`);
					}
					r.push(`路人指指点点并大笑，令 ${him} 兴奋不已。`);
					break;
				case "buttslut":
					r.push(`sit on your lap.`);
					if (canDoAnal(eventSlave)) {
						r.push(`${He} 在你的`);
						if (PC.dick !== 0) {
							r.push(`dickhead`);
						} else {
							r.push(`strap-on`);
						}
						r.push(`touches ${his}`);
						if (eventSlave.anus > 2) {
							r.push(`anal gape,`);
						} else {
							r.push(`pucker,`);
						}
						r.push(`但 ${he} 知道这只是开始，${he} 愉快地笑着，同时 ${his}`);
						if (eventSlave.anus > 2) {
							r.push(`淫荡的括约肌松松地收缩`);
						} else {
							r.push(`sphincter tightens against`);
						}
						r.push(`the base of`);
						if (PC.dick !== 0) {
							r.push(`你的阴茎。`);
						} else {
							r.push(`the strap-on.`);
						}
						r.push(`你`);
						if (eventSlave.belly >= 5000) {
							r.push(`把腿再张开些，然后把那`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnant,`);
							}
							r.push(`咯咯笑着让这个屁股奴伏低身子，使${his} ${belly}的腹部和胸部位于你双腿之间，把椅子稍微放低，然后向后滑向书桌继续工作。`);
						} else {
							r.push(`把咯咯笑的屁股奴按下去，让 ${his} 的胸部抵在你的大腿上，把椅子稍微放低，然后把自己滑回书桌前去工作。`);
						}
						r.push(`${He}用${his}双腿缠住椅背，并用${his}双臂抱住你的膝盖，固定住${himself}`);
						if (eventSlave.belly >= 100000) {
							r.push(`作为你的肛门阴茎套使用，只要你愿意，就可以一直这样使用`);
							if (PC.dick !== 0) {
								r.push(`你的阴茎卡在了一个顺从的肛门里。`);
							} else {
								r.push(`幸福的屁股婊子被填得满满当当。`);
							}
						} else {
							r.push(`在桌子下作为肛交用的阴茎套，尽可能长时间地保持`);
							if (PC.dick !== 0) {
								r.push(`你的阴茎卡在了一个顺从的肛门里。`);
							} else {
								r.push(`幸福的屁股婊子被压在下面。`);
							}
						}
						r.push(VCheck.Anal(eventSlave, 1));
					} else {
						r.push(`${He} 在你的`);
						if (PC.dick !== 0) {
							r.push(`dickhead`);
						} else {
							r.push(`strap-on`);
						}
						r.push(`squeezes between ${his}`);
						if (eventSlave.butt < 2) {
							r.push(`flat, tight cheeks,`);
						} else if (eventSlave.butt <= 2) {
							r.push(`cute cheeks,`);
						} else if (eventSlave.butt <= 3) {
							r.push(`round, firm cheeks,`);
						} else if (eventSlave.butt <= 4) {
							r.push(`curvy, enticing buttcheeks,`);
						} else if (eventSlave.butt <= 5) {
							r.push(`huge cheeks,`);
						} else if (eventSlave.butt <= 6) {
							r.push(`massive, alluring cheeks,`);
						} else if (eventSlave.butt <= 7) {
							r.push(`enormous cheeks,`);
						} else if (eventSlave.butt <= 10) {
							r.push(`gigantic, jiggly cheeks,`);
						} else if (eventSlave.butt <= 14) {
							r.push(`非人的、柔软厚实的臀瓣，`);
						} else if (eventSlave.butt <= 20) {
							r.push(`像沙发一样厚实、超级抖动的臀瓣，`);
						}
						r.push(`但${he}知道这只是开始，${he}愉快地笑着，同时环抱住${his}的臀部`);
						if (PC.dick !== 0) {
							r.push(`你的阴茎。`);
						} else {
							r.push(`the strap-on.`);
						}
						r.push(`你`);
						if (eventSlave.belly >= 5000) {
							r.push(`把腿再张开些，然后把那`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnant,`);
							}
							r.push(`咯咯笑着让这个屁股奴伏低身子，使${his} ${belly}的腹部和胸部位于你双腿之间，把椅子稍微放低，然后向后滑向书桌继续工作。`);
						} else {
							r.push(`把咯咯笑的屁股奴按下去，让 ${his} 的胸部抵在你的大腿上，把椅子稍微放低，然后把自己滑回书桌前去工作。`);
						}
						r.push(`${He}用${his}双腿缠住椅背，并用${his}双臂抱住你的膝盖，固定住${himself}`);
						if (eventSlave.belly >= 100000) {
							r.push(`作为肉棒套子供你想留多久就留多久`);
							if (PC.dick !== 0) {
								r.push(`你的阴茎裹在一个快乐的屁股 slut 中。`);
							} else {
								r.push(`让快乐的肛奴得到消遣。`);
							}
						} else {
							r.push(`在桌子底下当肉便器，只要你想让这个快乐的臀奴一直被关在下面多久都行。`);
						}
						r.push(`在桌子底下当阴茎垫，只要你愿意，想让这个快乐的屁股骚货被困在下面多久就多久。`);
					}
					break;
				case "boobs":
					r.push(`躺在你的办公桌上。你没有费心说明${he}应该躺在${his}的背上，因为胸部奴隶立刻跳起来，没有指示就展示了${his}的胸部。你一边继续工作，一边闲着逗弄和`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`flick`);
					} else {
						r.push(`finger`);
					}
					r.push(`the nearest`);
					if (eventSlave.lactation > 0) {
						r.push(`milky`);
					}
					r.push(`用另一只手揉弄乳头。${He}如此欲火焚身，以至于${he}立刻经历了一次毫不遮掩的高潮，${his}的背从冰凉的玻璃桌面上弓起，${he}在余波中起伏。${He}轻笑了一声，然后在你重新开始玩弄${him}时倒吸一口气。`);
					seX(eventSlave, "mammary", PC, "penetrative");
					if (eventSlave.lactation > 0) {
						eventSlave.lactationDuration = 2;
						eventSlave.boobs -= eventSlave.boobsMilk;
						eventSlave.boobsMilk = 0;
					} else {
						r.push(induceLactation(eventSlave, 4));
					}
					break;
				case "pregnancy":
					if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
						r.push(`在沙发上和你一起。自从`);
						if (eventSlave.vagina >= 0) {
							r.push(`你在拯救 ${his} 的阴户，`);
						} else {
							r.push(`这个奴隶 ${girl} 没有阴道,`);
						}
						r.push(`而${his}那紧致的小花蕾是禁区，你的选择就有些有限了。但你只能利用手头现有的，玩弄着${his}`);
						if (isFertile(eventSlave, true)) {
							if (eventSlave.lactation === 0) {
								r.push(`乳头和低声描述怀孕会如何让她们渗出奶油。`);
							} else {
								r.push(`谈论并描述如果${he}怀孕，它们会膨胀得多大。`);
							}
						} else if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
							if (eventSlave.lactation === 1) {
								r.push(`乳头并低声描述 ${he} 与 ${milkFlavor(eventSlave)} 奶水的肿胀有多舒服。`);
							} else {
								r.push(`谈论并描述${he}的乳房有多大，自从${he}怀孕以来。`);
							}
						} else if (eventSlave.preg > 0) {
							if (eventSlave.lactation === 0) {
								r.push(`乳头并低声描述 ${his} 的怀孕很快会让它们滴出奶油。`);
							} else {
								r.push(`描述着如何${his}的怀孕将会使它们肿胀起来以喂养${his} ${child}。`);
							}
						} else {
							if (eventSlave.lactation === 0) {
								r.push(`乳头并低声描述如果只有${he}能怀孕，它们会如何滴出乳汁。`);
							} else {
								r.push(`描述着如果${he}能怀孕的话，它们会变得多么肿胀。`);
							}
						}
						r.push(`${He}喘息着颤抖，紧贴着你。`);
						seX(eventSlave, "mammary", PC, "penetrative");
					} else if (eventSlave.anus === 0 && eventSlave.vagina <= 0) {
						r.push(`在沙发上和你一起。自从`);
						if (eventSlave.vagina === 0) {
							r.push(`${he}还是处女，你还没决定让${him}体验阴道性交，`);
						} else {
							r.push(`这个奴隶 ${girl} 没有阴道,`);
						}
						r.push(`而${his}紧致的小玫瑰蕾鲜嫩未损，你的选择有点有限。但你只能就着手头有的来，玩弄${his}`);
						if (isFertile(eventSlave, true)) {
							if (eventSlave.lactation === 0) {
								r.push(`乳头和低声描述怀孕会如何让她们渗出奶油。`);
							} else {
								r.push(`谈论并描述如果${he}怀孕，它们会膨胀得多大。`);
							}
						} else if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
							if (eventSlave.lactation === 1) {
								r.push(`乳头并低声描述 ${he} 与 ${milkFlavor(eventSlave)} 奶水的肿胀有多舒服。`);
							} else {
								r.push(`谈论并描述${he}的乳房有多大，自从${he}怀孕以来。`);
							}
						} else if (eventSlave.preg > 0) {
							if (eventSlave.lactation === 0) {
								r.push(`乳头并低声描述 ${his} 的怀孕很快会让它们滴出奶油。`);
							} else {
								r.push(`描述着如何${his}的怀孕将会使它们肿胀起来以喂养${his} ${child}。`);
							}
						} else {
							if (eventSlave.lactation === 0) {
								r.push(`乳头并低声描述如果只有${he}能怀孕，它们会如何滴出乳汁。`);
							} else {
								r.push(`描述着如果${he}能怀孕的话，它们会变得多么肿胀。`);
							}
						}
						r.push(`${He}喘息着颤抖，紧贴着你。`);
						seX(eventSlave, "mammary", PC, "penetrative");
					} else if (eventSlave.pregKnown === 1) {
						r.push(`来沙发上陪你。`);
						if (PC.dick !== 0) {
							r.push(`你迅速在${him}体内达到高潮，然后告诉${him}你会把你的种子留在${him}体内让它发挥作用，而你则去进行${him}。`);
						} else {
							r.push(`你使用了一根带有储液囊的穿戴式假阳具，并立刻触发它，将一股温热的液体释放进${him}。你告诉${him}，你会把它留在${him}里发挥作用，同时你再和${him}做一次。`);
						}
						r.push(`${He} 为这个主意的诱人之处倒吸一口气，饥渴地把 ${himself} 贴着你磨蹭。`);
						if (!canDoVaginal(eventSlave)) {
							if (eventSlave.mpreg === 1) {
								r.push(`${He}已经怀孕，但这并未妨碍${his}幻想自己怀得更重。`);
							} else {
								r.push(`你正在强奸的是${his}的屁股，但这并不妨碍${his}的幻想。`);
							}
							r.push(VCheck.Anal(eventSlave, 1));
						} else {
							r.push(`${He}已经怀孕，但这并未妨碍${his}幻想自己怀得更重。`);
							r.push(VCheck.Vaginal(eventSlave, 1));
						}
					} else {
						r.push(`来沙发上陪你。`);
						if (PC.dick !== 0) {
							r.push(`你迅速在${him}体内达到高潮，然后告诉${him}你会把你的种子留在${him}体内让它发挥作用，而你则去进行${him}。`);
						} else {
							r.push(`你使用了一根带有储液囊的穿戴式假阳具，并立刻触发它，将一股温热的液体释放进${him}。你告诉${him}，你会把它留在${him}里发挥作用，同时你再和${him}做一次。`);
						}
						r.push(`${He} 为这个主意的诱人之处倒吸一口气，饥渴地把 ${himself} 贴着你磨蹭。`);
						if (!canDoVaginal(eventSlave)) {
							if (eventSlave.mpreg === 1) {
								r.push(`${He}急切地想怀孕，打算好好用上${his}的臀穴。`);
							} else {
								r.push(`你正在强奸的是${his}的屁股，但这并不妨碍${his}的幻想。`);
							}
							r.push(VCheck.Anal(eventSlave, 1));
						} else {
							r.push(`${He}渴望怀孕，并打算利用${his}的阴道。`);
							r.push(VCheck.Vaginal(eventSlave, 1));
						}
					}
					break;
				case "dom":
					r.push(`等一会儿，因为你知道${he}需要什么。${He}感到困惑，但还是让${himself}镇定下来并等待着。另一名奴隶出现接受检查，${heU}发现${heU}要与${eventSlave.slaveName}的一起接受检查`);
					if (canPenetrate(eventSlave)) {
						r.push(`搞砸了 ${hisU} 去你的。`);
					} else {
						r.push(`fingers assfucking ${himU}.`);
					}
					r.push(`主导者 ${eventSlave.slaveName} 立刻达到高潮，以 ${his} 的方式使用贫穷的奴隶，摩擦`);
					if (eventSlave.belly >= 5000) {
						r.push(`${his} ${belly}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnant`);
						}
						r.push(`belly`);
					} else {
						r.push(`${himself}`);
					}
					r.push(`全都弄在另一个奴隶的臀部上，而${he}继续猛干${hisU}的后门。`);
					seX(eventSlave, "penetrative", "slaves", "anal");
					break;
				case "sadist":
					r.push(`等一会儿，因为你知道${he}需要什么。${He}感到困惑，但还是让${himself}硬起心肠等待。另一个奴隶因微不足道的惩罚出现，${heU}发现${heU}要受${eventSlave.slaveName}的惩罚`);
					if (canPenetrate(eventSlave)) {
						r.push(`dick,`);
					} else {
						r.push(`fingers,`);
					}
					r.push(`被强行塞入 ${hisU} 的肛门。支配的 ${eventSlave.slaveName} 很快达到高潮，但很快恢复并继续虐待可怜的 ${girlU}。`);
					seX(eventSlave, "penetrative", "slaves", "anal");
					break;
				case "masochist":
					r.push(`把${his}的屁股弄到你的书桌上，然后`);
					if (eventSlave.belly >= 300000) {
						r.push(`侧躺在${his} ${belly}的肚子上。`);
					} else if (eventSlave.belly < 1500) {
						r.push(`lie on ${his} 身旁。`);
					} else {
						r.push(`lie face-down.`);
					}
					r.push(`${He}`);
					if (eventSlave.belly >= 10000) {
						r.push(`费力地举起${his}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`gravid`);
						}
						r.push(`body`);
					} else {
						r.push(`clambers`);
					}
					r.push(`up, and you let ${his} 躺在那里好一会儿，被期待和情欲折磨着，然后给了 ${his} nearest buttock a harsh open-handed slap. The shock and pain send ${him} over the edge immediately, and ${he} grinds forward into the desk involuntarily; 冰凉的桌面贴着 ${his}`);
					if (eventSlave.dick > 0) {
						r.push(`dickhead`);
					} else if (eventSlave.vagina === -1) {
						r.push(`crotch`);
					} else {
						r.push(`mons`);
					}
					r.push(`将${him}猛推至第二次高潮，而${he}因过度刺激而抽泣。你将${him}留在那里许久，用${him}当作桌面玩具，敲打它时会发出有趣的声音。`);
					break;
			}
			if (eventSlave.fetishStrength > 95) {
				r.push(`既然${he}完全确定什么能让${him}兴奋，这个证明你也知道这一点，让${him} <span class="trust inc">信任你。</span>`);
				eventSlave.trust += 5;
			} else {
				r.push(`既然${he}正在发展${his}的性癖，这种对${his}性身份的强化<span class="fetish inc">促进了${his}的恋物癖。</span>`);
				eventSlave.fetishStrength += 4;
			}
			eventSlave.lusty = 0;
			return r;
		}

		function sucks() {
			r = [];
			r.push(`你告诉${him}，${he}因为来向你报告而不是违反规则，应该得到一种释放的方式。从现在起，${he}可以来找你，请求`);
			if (PC.dick === 0) {
				r.push(`为你进行口交`);
			} else {
				r.push(`blow you`);
				if (PC.vagina !== -1) {
					r.push(`and eat you out`);
				}
			}
			r.push(r.pop() + `，并且自慰，同时${he}也这样做。${He}含着${his}的泪水点头，匆忙跪到${his}的膝前，在${his}笨拙的急切中干呕，当${he}猛烈自慰时，因宽慰而哭了一点`);
			if (PC.vagina !== -1 && PC.dick !== 0) {
				r.push(`并尽${his}所能同时用一张嘴取悦一个阴茎和一个阴道`);
			}
			r.push(r.pop() + `. ${He} doesn't even pause after ${his} first orgasm; ${his} acceptance of sexual slavery <span class="devotion inc">has increased.</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", PC, "penetrative", 5);
			const givingHead = PC.dick === 0 ? `giving head` : `sucking cock`;
			if (eventSlave.fetish === "cumslut" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对${givingHead}的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "cumslut";
				eventSlave.fetishKnown = 1;
				r.push(`还没等${he}明白发生了什么，<span class="fetish gain">${he}一想到${givingHead}就兴奋起来了。</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function nipple() {
			r = [];
			r.push(`你告诉 ${him} that ${he} deserves a way to get off for coming to tell you rather than breaking the rules. From now on, ${he} 可以来找你并向你提供 ${his} breasts; ${he} 在你这样做的时候，会被允许自慰。 ${He} nods through ${his} tears and hurriedly presents ${his} 胸口，因如释重负而微微哭了起来，当 ${he} feels`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`你用牙齿轻咬了一下乳头。`);
			} else if (PC.dick !== 0) {
				r.push(`你的阴茎滑入了乳头。`);
			} else {
				r.push(`你的舌头插入 ${his} 的乳头。`);
			}
			r.push(`${He} masturbates furiously, not even pausing after ${his} first orgasm; ${his} acceptance of sexual slavery <span class="devotion inc">has increased.</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "mammary", PC, "penetrative", 5);
			if (eventSlave.fetish === "boobs" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对乳房游戏的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "boobs";
				eventSlave.fetishKnown = 1;
				r.push(`Before ${he} realizes what's happening, <span class="fetish gain">${he}'每次被擦碰都会兴奋起来 ${his} 乳房。</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function insemination() {
			r = [];
			r.push(`你告诉${him}，${he}没有违反规则而是来告诉你，理应得到一种发泄方式。本周剩余时间里，${he}可以来找你，向你提供${his}`);
			if (eventSlave.vagina > 3) {
				r.push(`hopelessly gaped pussy;`);
			} else if (eventSlave.vagina > 2) {
				r.push(`loose pussy;`);
			} else if (eventSlave.vagina > 1) {
				r.push(`nice pussy;`);
			} else {
				r.push(`tight pussy;`);
			}
			r.push(`${he}将被允许在你往${him}体内射精时自慰。${He}在${his}的泪水间点头，`);
			if (eventSlave.belly >= 10000) {
				r.push(`struggles to get`);
			} else {
				r.push(`hurriedly gets`);
			}
			r.push(`在你的书桌上，侧躺在${his}一侧，一只手分开${his}的臀部，另一只手则准备触碰${himself}。${He}因释然而微微哭了起来，${he}感觉到你缓缓插入`);
			if (PC.dick === 0) {
				r.push(`a spurting strap-on`);
			} else {
				r.push(`your cock`);
			}
			r.push(`into ${his} spasming cunt. ${He} masturbates furiously, not even pausing after ${his} first orgasm; ${his} acceptance of sexual slavery <span class="devotion inc">has increased.</span>`);
			r.push(VCheck.Vaginal(eventSlave, 5));
			eventSlave.devotion += 4;
			if (eventSlave.fetish === "pregnancy" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His} 对怀孕游戏的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "pregnancy";
				eventSlave.fetishKnown = 1;
				r.push(`在 ${he} 意识到发生什么之前，<span class="fetish gain">${he} 一想到怀孕就感到兴奋。</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function ass() {
			r = [];
			r.push(`你告诉${him}，${he}没有违反规则而是来告诉你，理应得到一种发泄方式。本周剩余时间里，${he}可以来找你，向你提供${his}`);
			if (eventSlave.anus > 3) {
				r.push(`hopelessly gaped rectum;`);
			} else if (eventSlave.anus > 2) {
				r.push(`肛门阴户的大裂口；`);
			} else if (eventSlave.anus > 1) {
				r.push(`nice asspussy;`);
			} else {
				r.push(`tight asshole;`);
			}
			r.push(`${he} 将被允许在你肛交 ${him} 的时候自慰。${He} 带着 ${his} 的泪水点头通过，`);
			if (eventSlave.belly >= 10000) {
				r.push(`struggles to get`);
			} else {
				r.push(`hurriedly gets`);
			}
			r.push(`在你的书桌上，侧躺在${his}一侧，一只手分开${his}的臀部，另一只手则准备触碰${himself}。${He}因释然而微微哭了起来，${he}感觉到你缓缓插入`);
			if (PC.dick === 0) {
				r.push(`a strap-on`);
			} else {
				r.push(`your cock`);
			}
			r.push(`into ${his} spasming rectum. ${He} masturbates furiously, not even pausing after ${his} first orgasm; ${his} acceptance of sexual slavery <span class="devotion inc">has increased.</span>`);
			r.push(VCheck.Anal(eventSlave, 5));
			eventSlave.devotion += 4;
			if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对肛门的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "buttslut";
				eventSlave.fetishKnown = 1;
				r.push(`在 ${he} 意识到发生什么之前，<span class="fetish gain">${he} 已经因为想到肛交而兴奋起来。</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function inPublic() {
			r = [];
			r.push(`你告诉 ${him} that ${he} deserves a way to get off for coming to tell you rather than breaking the rules. For the rest of the week, ${he} can masturbate in public, sitting with ${his} ，双腿张开，尽可能多地暴露出来。 ${He} nods through ${his} 泪流满面地冲出你的办公室，一路滴着 ${he} goes. ${He} throws ${himself} 滴到外面的地上，令路人看得津津有味， ${his} legs painfully wide. ${He} masturbates furiously, not even pausing after ${his} first orgasm; ${his} acceptance of sexual slavery <span class="devotion inc">has increased.</span>`);
			eventSlave.devotion += 4;
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对羞辱的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "humiliation";
				eventSlave.fetishKnown = 1;
				r.push(`在${he}意识到发生了什么之前，<span class="fetish gain">${he}已经开始渴望受辱。</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function submitting() {
			r = [];
			r.push(`你告诉${him}，${he}来向你报告而不是违反规则，理应得到一种发泄的方式。`);
			if (canDoVaginal(eventSlave)) {
				r.push(`在本周剩余时间里，${he}可以来找你并提供${his}`);
				if (eventSlave.vagina > 3) {
					r.push(`hopelessly loose pussy;`);
				} else if (eventSlave.vagina > 2) {
					r.push(`巨大的阴唇裂开的阴道；`);
				} else if (eventSlave.vagina > 1) {
					r.push(`nice pussy;`);
				} else {
					r.push(`tight pussy;`);
				}
				r.push(`${he}将在你完成${him}之后才能进行自慰。${He}含着${his}的泪水点头`);
				if (eventSlave.belly >= 10000) {
					r.push(`struggles to get`);
				} else {
					r.push(`hurriedly gets`);
				}
				r.push(`在你的书桌上，侧躺在${his}一侧，一只手分开${his}的阴唇，另一只手则准备触碰${himself}。${He}因释然而微微哭了起来，${he}感觉到你缓缓插入`);
				if (PC.dick === 0) {
					r.push(`a strap-on`);
				} else {
					r.push(`your cock`);
				}
				r.push(`进入 ${his} 抽搐的阴道。你并不温柔，尽管刺激着 ${he} 却在你`);
				if (PC.dick === 0) {
					r.push(`高潮来自 strapon 的震动，以及与贱人交配的愉悦。`);
				} else {
					r.push(`在 ${his} 的阴道里射精。`);
				}
				r.push(`${He}太急着高潮了，${he}都懒得动，只是`);
				if (eventSlave.belly >= 1500) {
					r.push(`把手伸下去抚摸${himself}。`);
				} else {
					r.push(`翻身趴在${his}脸上，把${himself}往${his}的手上顶，抵着桌子。`);
				}
				if (PC.dick === 0) {
					r.push(`在你高潮的短暂暂停之后，你`);
					if (PC.vagina !== -1) {
						r.push(`使用一点手动刺激你的阴道，迫使自己再次达到完全坚硬的状态，并`);
					}
					r.push(`resume thrusting;`);
				} else {
					r.push(`你的精液从${his}使用过的阴道漏出，流到${his}工作的手上；`);
				}
				r.push(`${his} 对性奴役的接受度 <span class="devotion inc">已经提高了。</span>`);
				r.push(VCheck.Vaginal(eventSlave, 5));
			} else if (canDoAnal(eventSlave)) {
				r.push(`在本周剩余时间里，${he}可以来找你并提供${his}`);
				if (eventSlave.anus > 3) {
					r.push(`hopelessly gaped rectum;`);
				} else if (eventSlave.anus > 2) {
					r.push(`肛门阴户的大裂口；`);
				} else if (eventSlave.anus > 1) {
					r.push(`nice asspussy;`);
				} else {
					r.push(`tight asshole;`);
				}
				r.push(`${he}将在你完成${him}之后才能进行自慰。${He}含着${his}的泪水点头`);
				if (eventSlave.belly >= 10000) {
					r.push(`struggles to get`);
				} else {
					r.push(`hurriedly gets`);
				}
				r.push(`在你的书桌上，侧躺在${his}一侧，一只手分开${his}的臀部，另一只手则准备触碰${himself}。${He}因释然而微微哭了起来，${he}感觉到你缓缓插入`);
				if (PC.dick === 0) {
					r.push(`a strap-on`);
				} else {
					r.push(`your cock`);
				}
				r.push(`进入 ${his} 抽搐的肛门。你并不温柔，尽管有肛交刺激，但 ${he} 在你完成之前仍未达到高潮。`);
				if (PC.dick === 0) {
					r.push(`高潮来自 strapon 的震动，以及肛交贱人的愉悦。`);
				} else {
					r.push(`把精液射进${his}的屁股里。`);
				}
				r.push(`${He}太急着高潮了，${he}都懒得动，只是`);
				if (eventSlave.belly >= 1500) {
					r.push(`把手伸下去抚摸${himself}。`);
				} else {
					r.push(`翻身趴在${his}脸上，把${himself}往${his}的手上顶，抵着桌子。`);
				}
				if (PC.dick === 0) {
					r.push(`在你高潮的短暂暂停之后，你`);
					if (PC.vagina !== -1) {
						r.push(`使用一点手动刺激你的阴道，迫使自己再次达到完全坚硬的状态，并`);
					}
					r.push(`resume thrusting;`);
				} else {
					r.push(`你的精液从${his}使用过的后门漏出，流到${his}工作的手上；`);
				}
				r.push(`${his} 对性奴役的接受度 <span class="devotion inc">已经提高了。</span>`);
				r.push(VCheck.Anal(eventSlave, 5));
			} else {
				r.push(`在本周剩余时间里，${he}可以来找你并礼貌地请求`);
				if (PC.dick !== 0) {
					r.push(`suck you off;`);
				} else {
					r.push(`eat you out;`);
				}
				r.push(`${he}在你满足之后才被允许自慰。${He}含着${his}的泪水点头，`);
				if (eventSlave.belly >= 300000) {
					r.push(`俯身凑近${his} ${belly}的腹部，`);
				} else {
					if (eventSlave.belly >= 10000) {
						r.push(`struggles`);
					} else {
						r.push(`hurriedly gets`);
					}
					r.push(`to ${his} knees,`);
				}
				r.push(`在那里 ${he} 把 ${his} 的脸凑到你的`);
				if (PC.dick !== 0) {
					r.push(`erect cock`);
				} else {
					r.push(`moist pussy`);
				}
				r.push(`而${his}的手放到${his}的胯部。${He}感到如释重负，开始微微哭泣，因为${he}感觉到你慢慢`);
				if (PC.dick === 0) {
					r.push(`把你的缝隙抵向`);
				} else {
					r.push(`将你的阴茎插入`);
				}
				r.push(`${his}的嘴。你并不温柔，等到你`);
				if (PC.dick !== 0) {
					r.push(`把你的精液射${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`},`);
				} else {
					r.push(`把淫水溅到${his}脸上，`);
				}
				r.push(`${he}还没有达到${his}的高潮。${He}太急于释放了，${he}懒得挪动，只是让${himself}抵着${his}的手蹭动，抵着`);
				if (eventSlave.belly >= 300000) {
					r.push(`${his} 腹部。`);
				} else {
					r.push(`your leg.`);
				}
				if (PC.dick === 0) {
					r.push(`在你高潮的短暂暂停之后，你`);
					if (PC.vagina !== -1) {
						r.push(`使用一点手动刺激你的阴道，迫使自己再次达到完全坚硬的状态，并`);
					}
					r.push(`resume thrusting;`);
				} else {
					r.push(`在你高潮的短暂暂停后，你将${his}的脸拉回你的胯部，进行第二轮；`);
				}
				r.push(`${his} 对性奴役的接受度 <span class="devotion inc">已经提高了。</span>`);
				seX(eventSlave, "oral", PC, "penetrative", 5);
			}
			eventSlave.devotion += 4;
			if (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对顺从的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "submissive";
				eventSlave.fetishKnown = 1;
				r.push(`在${he}意识到发生了什么之前，<span class="fetish gain">${he}因想到服从而变得兴奋。</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function pain() {
			r = [];
			r.push(`你告诉${him}，${he}主动来报告而不是违反规矩，理应得到一次发泄的机会。在这周剩下的时间里，${he}可以来找你自慰：但${him}做的时候你会虐待${he}。${He}吓得哭了起来，但`);
			if (eventSlave.belly >= 10000) {
				r.push(`struggles to get`);
			} else {
				r.push(`hurriedly gets`);
			}
			r.push(`还是爬上了你的桌子。你把${his}的大腿拍开，好让${he}能把一只手伸下去。${He}绝望地犹豫着，才去碰${himself}，因为${he}知道一旦碰下去疼痛就会开始，但${his}的欲火占了上风。你瞄准${his}狠狠弹了一下`);
			if (eventSlave.nipples === "huge") {
				r.push(`absurd nipples`);
			} else if (eventSlave.nipples !== "tiny") {
				r.push(`big nipples`);
			} else {
				r.push(`nipples`);
			}
			r.push(`然后从你的书桌里拿出一根鞭子，抽打 ${his}`);
			if ((eventSlave.boobsImplant/eventSlave.boobs) >= 0.60) {
				r.push(`fake`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`jiggling`);
			} else {
				r.push(`firm`);
			}
			r.push(`breasts without mercy. ${He} finally orgasms and flees, falling over ${his} own feet in ${his} desperation; ${his} acceptance of sexual slavery <span class="devotion inc">has increased.</span>`);
			eventSlave.devotion += 4;
			if (eventSlave.fetish === "masochist" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对疼痛的享受增加了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetishStrength = 65;
				eventSlave.fetish = "masochist";
				eventSlave.fetishKnown = 1;
				r.push(`Before ${he} realizes what's happening, <span class="fetish gain">${he}'一想到就兴奋起来 ${his} ${getWrittenTitle(eventSlave)} beating ${him}.</span>`);
			}
			eventSlave.lusty = 0;
			return r;
		}

		function virginityWarning() {
			if ((canDoVaginal(eventSlave) && eventSlave.vagina === 0) || (canDoAnal(eventSlave) && eventSlave.anus === 0)) {
				return `此选项可能会夺走${his}的童贞`;
			}
		}
	}
};
