// cSpell:ignore misandristic

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fBeg = function(slave) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, his, him, himself, woman, girl
	} = getPronouns(slave);

	const {
		hisP,
	} = getPronouns(V.PC).appendSuffix("P");

	const {womenU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
	const hands = hasBothArms(slave) ? "hands" : "hand";
	const knees = hasBothLegs(slave) ? "knees" : "knee";

	const {title: Master, say: say} = getEnunciation(slave);

	const text = new SpacedTextAccumulator(frag);

	// TODO: priority! femPC support!
	// TODO: checks for canWalk() to see how easily she can move, blindness checks, replacement for BoobsDesc, maybe devotion
	// TODO: catches for certain flaws

	text.push(
		intro(),
		setup(),
		consummation(),
	);

	if (random(1, 100) > (100 + slave.devotion)) {
		text.push(slaveGainsFlaw());
	} else if (random(1, 100) > (110 - slave.devotion)) {
		text.push(slaveGainsQuirk());
	}

	text.toParagraph();

	return frag;

	function intro() {
		const text = [];
		// TODO: this part needs expansion
		text.push(`你叫来${him}，让你检查。${App.Desc.boobs(slave)}`);

		return text.join(' ');
	}

	function setup() {
		const text = [];

		text.push(`你看着 ${him} ${isPlayerLusting() ? "lustfully " : ""}，并命令 ${him} 脱光衣服。`);

		if (slave.sexualFlaw === "shamefast") {
			text.push(`想到要向${his}展示自己的裸体，${his}的眼中涌出了泪水。`);
		} else if (slave.sexualQuirk === "tease") {
			text.push(`${He} 因兴奋而脸红。${He} 一直压抑着${his}与赤裸想法相关的天生羞耻感，但你已将其转化为强烈的兴奋。${His}的脸颊在${he}脱下${his}的衣服时变得通红，${he}一边这样做一边进行了一场相当撩人的脱衣舞。`);
		} else if (slave.sexualFlaw === "repressed") {
			text.push(`${He}下意识地用${his}的${hands}试图遮住${his}的身体。${He}仍在压抑着${his}自己的性欲。在旧世界，这种行为或许是可以接受的，但在自由之城，它没有容身之地。`);
		} else if (slave.sexualFlaw === "idealistic") {
			text.push(`${He} shakes ${his} head pleadingly. ${Spoken(slave, `"但我不同意，"`)} ${he} responds. You laugh in such a way that tells ${him} that ${his} consent is irrelevant. ${He} is still idealistic, believing that sex should be a consensual expression of love and intimacy. Such ideas were common in the Old World, but they have no place in a Free City. You decide to grab ${him} and forcefully rip ${his} clothes from ${his} 身体，因为顺从完全可以被视作同意。 ${He} screams and plead as you`);

			if (hasBothArms(slave)) {
				text.push(`pin ${his} arms,`);
			} else {
				text.push(`将${him}固定在原地，`);
			}

			text.push(`撕扯着遮挡${his}美丽的布料。`);
		} else if (slave.sexualFlaw === "neglectful") {
			text.push(`${He} replies ${Spoken(slave, `"是的，${slave.rudeTitle ? PoliteRudeTitle(slave) : Master}，""`)} ${he} replies contritely. ${He} 除了对你有用之外，没有自我意识 ${him}, and selflessly sacrifices ${his} 以自己的舒适换取你的欢愉。`);
		} else if (slave.sexualFlaw === "attention whore") {
			text.push(`${He} eagerly begins to shirk ${his} 穿着，尽可能让这一过程引人注目。`);
		} else {
			if (slave.devotion < -20) {
				text.push(`${He} resists, forcing you to undress ${him} yourself.`);
			} else if (slave.devotion >= -20) {
				text.push(`${He} 服从了，走到你办公室中央，为你宽衣解带。`);
			}
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];

		if (slave.devotion >= -20) {
			text.push(`${He} begins to undress with`);

			if (slave.skill.entertainment >= 100) {
				text.push(`娴熟的技巧，一路向下挑逗撩拨。 ${He} rolls ${his} hips and most sexual parts as ${he} removes ${his} 衣物。`);
			} else if (slave.skill.entertainment >= 80) {
				text.push(`arousing skill. Even though the goal is just to get ${him} naked, your slave knows that ${his} job is to entertain you with ${his} every move.`);
			} else if (slave.skill.entertainment >= 50) {
				text.push(`notable skill. ${He} 趁机给你来了一段轻佻的脱衣舞，同时 ${he} undresses.`);
			} else if (slave.skill.entertainment >= 20) {
				text.push(`a decent effort. ${He} isn't your most entertaining slave, but ${he} 仍然努力用以下方式挑逗你 ${his} undressing.`);
			} else if (slave.skill.entertainment >= 9) {
				text.push(`some effort to be sexy. ${His} 动作算不上娴熟，脱衣的过程与其说撩人，不如说务实。`);
			} else {
				text.push(`no effort to be sexy. ${He} 毫无娱乐技巧，唯一的目的是 ${his} 动作就是从穿着衣服到赤裸。`);
			}
		}

		if (slave.fetishStrength > 60) {
			switch (slave.fetish) {
				case "submissive":
					text.push(`随着 ${he} begins to strip you grab ${him} 毫无预兆地开始撕扯 ${his} clothes. Your slave expected you to allow ${him} to obey your command, and so ${he} 起初被这突如其来的力道弄得一愣，但 ${his} submissive nature keeps ${him} from resisting. ${He} 是如此顺从的骚货，以至于你觉得有义务进一步推高 ${his} status even further. You bind ${his} arms tightly behind ${his} 重新绑进皮革单手套里，系得更紧，直到 ${his} elbows are touching. ${He} 轻声呜咽了一下，但你们俩都知道这是为了你好，并非抗议。`);

					if (slave.piercing.nipple.weight >= 1) {
						text.push(`然后你取出沉重的铃铛，把它们系在 ${his} nipple rings.`);
					} else {
						text.push(`你把手伸进口袋，取出两个带铃铛的加重乳夹，紧紧夹在你奴隶娇嫩的乳头上。`);
					}

					text.push(`你告诉 ${him} 让它们晃动起来叮当作响，提醒 ${him} of ${his} status.`);

					break;
				case "masochist":
					text.push(`一旦 ${he} is fully exposed you give ${him} 一记重重的巴掌扇在乳房上。 ${He}'s a masochist and relishes the pain with sexual arousal. You ask your painslut if ${he} deserves to be punished. ${Spoken(slave, `"Oh yes, ${slave.rudeTitle === 1 ? PoliteRudeTitle(slave) : Master}. 请惩罚你的小荡妇。"`)} 察觉到你的奴隶从中获得了过多快感 ${his} beating, you cease.`);

					break;
			}
		}

		text.push(`你凝视着站在你面前的赤裸身影。`);

		if (canSee(slave)) {
			if (slave.boobsTat === "rude words") {
				text.push(`The words on ${his} chest stand out at you. You ask ${him} what ${his} tits say. ${Spoken(slave, `"Fuckslave,"`)} ${he} replies. You ask if that's what ${he} 是。`);

				if (slave.behavioralFlaw === "liberated") {
					text.push(`${Spoken(slave, `"I'm nobody's property. I'm a free ${woman}!"`)} ${he} shoots back. ${Spoken(slave, `"We shall see," you reply.`)}`);
				} else if (slave.devotion < -20) {
					text.push(`${He} does ${his} best to shake ${his} 头部。`);
				} else {
					text.push(Spoken(slave, `"Yes ${Master}, that's what I am."`));
				}
			} else if (slave.boobsTat === "possessive") {
				text.push(`The words on ${his} chest stand out at you. You ask ${him} what ${his} tits say. ${Spoken(slave, `"It's your personal symbol,"`)} ${he} replies. You ask if that's what ${he} 是。`);
				if (slave.behavioralFlaw === "liberated") {
					text.push(Spoken(slave, `"我不是任何人的财产。我是自由的${woman}！" ${he} shoots back. ${Spoken(slave, `"到时候就知道了，"你回答道。`)}`));
				} else if (slave.devotion < -20) {
					text.push(`${He} does ${his} best to shake ${his} 头部。`);
				} else {
					text.push(Spoken(slave, `"是的，${Master}，我就是这样的人。"`));
				}
			} else if (slave.boobsTat === "degradation") {
				text.push(`The words on ${his} chest stand out at you. You ask ${him} what ${his} tits say. " ${Spoken(slave, `${Master}'s Bitch,"`)} ${he} replies. You ask if that's what ${he} 是。`);

				if (slave.behavioralFlaw === "liberated") {
					text.push(Spoken(slave, `"I'm nobody's property. I'm a free ${woman}!" ${he} shoots back. ${Spoken(slave, `"We shall see," you reply.`)}`));
				} else if (slave.devotion < -20) {
					text.push(`${He} 竭尽${his}所能摇${his}头。`);
				} else {
					text.push(Spoken(slave, `"是的，${Master}，我就是这样。"`));
				}
			} else {
				text.push(`${His}的身体属于你，你的奴隶需要记住这一点。`);
			}
		} else {
			text.push(`${His}的身体属于你，你的奴隶需要记住这一点。`);
		}

		text.push(`然后你命令你的奴隶跪在你脚边。`);

		if (slave.behavioralFlaw === "bitchy") {
			text.push(`${He} rolls ${his} eyes at you. ${Spoken(slave, `"无论,"`)} ${he} scoffs and`);
		} else if (slave.behavioralFlaw === "arrogant") {
			text.push(`${He}站得比之前更直了，`);

			if (hasBothArms(slave)) {
				text.push(`交叉 ${his} 手臂并`);
			}

			text.push(`扩大${his}的站姿。${His}的傲慢使得听从这样的命令变得困难，但这不是你的担忧。你给${him}一个眼神，告诉${him}如果不服从，${he}将面临痛苦。${He}`);
		} else if (slave.behavioralQuirk === "confident") {
			text.push(`${He} 自信地依命而行。${He}`);
		} else if (slave.behavioralFlaw === "liberated") {
			text.push(`${He}站得比之前更直了，`);

			if (hasBothArms(slave)) {
				text.push(`交叉 ${his} 手臂并`);
			}

			text.push(`widening ${his} stance. ${Spoken(slave, `"我不是什么动物，"`)} ${he} protests, ${Spoken(slave, `"我是自由的 ${woman}。"`)} You laugh at ${his} continued delusions. Liberated ${womenU} have no place in a Free City. You remind ${him} that pain awaits ${him} should ${he} defy you further and ${he}`);
		} else if (slave.behavioralQuirk === "advocate") {
			text.push(`${He}对展示${his}作为低贱奴隶的应有地位而微笑。${He}`);
		} else if (slave.behavioralFlaw === "odd") {
			text.push(`${He}朝你伸出${his}舌头，吐舌发出噗噗的嘲弄声，做出徒劳的反抗。${He}真是个怪人。${He}`);
		} else if (slave.behavioralQuirk === "funny") {
			text.push(`${He}微笑着把${his}的屁股转向你，可爱地晃动着，作为${his}认可你命令的傻气方式。${He}`);
		} else {
			text.push(`${He}`);
		}

		if (slave.devotion < -20) {
			if (slave.trust < -50) {
				text.push(`吓得瘫倒在地。`);
			} else {
				if (!canTalk(slave)) {
					text.push(`gestures`);
				} else if (SlaveStatsChecker.checkForLisp(slave)) {
					text.push(`lisps`);
				} else {
					text.push(`declares`);
				}

				text.push(`愤怒地表示奴隶制是错的，${he}不会屈服。你看向助手，助手默默地从岗位上叫来另外两个更听话的奴隶。`);

				if (slave.piercing.nipple.weight > 1) {
					text.push(`你伸手抓住了${him}的${his}乳头链，用力地将${him}拉下来。${He}痛苦地叫了一声，但知道最好不要挣脱。`);
				} else if (slave.piercing.nose.weight > 1) {
					text.push(`你伸手抓住${him}的${his}鼻环，粗暴地把${him}拉过来。${He}痛得尖叫，但知道不该挣脱。`);
				} else {
					text.push(`你伸手紧紧抓住${him}的衣领。`);
				}

				text.push(`"再给你一次机会，贱人。"到这时候，其他奴隶已经到达，并忠诚地站在你身边。你忠诚的奴隶强迫${him}`);

				if (hasAnyLegs(slave)) {
					text.push(`${his} ${knees}.`);
				} else {
					text.push(`the ground.`);
				}
			}

			text.push(`"头到胯部的高度，"你澄清道，"记住你的职责。"`); // TODO: remove player voice
		} else if (slave.devotion < 20) {
			text.push(`虽不热情，但足够顺从，不用怎么威胁惩罚就会俯身口交。`);
		} else if (slave.devotion > 20) {
			if (slave.fetishKnown === 1) {
				switch (slave.fetish) {
					case "submissive":
						text.push(`低下 ${his} 头，谦卑地占据 ${his} 在 ${his} ${getWrittenTitle(slave)} 脚边的应有位置。`);
						break;
					case "dom":
						text.push(`宁愿站在你身边，让其他奴隶向你鞠躬，但 ${he} 仍然知道你是 ${his} ${getWrittenTitle(slave)}。`);
						break;
					case "sadist":
						text.push(`你更愿意让其他妓女痛苦地跪下，但${he}仍然服从。`);
						break;
					case "masochist":
						text.push(`等待足够长的时间以接受一次纪律性的抽打，让${him}因兴奋而脸红，而${he}则跪在你面前。`);
						break;
					case "cumslut":
						text.push(`很高兴能更接近你的`);

						if (canTaste(slave)) {
							text.push(`delicious`);
						} else {
							text.push(`heavenly`);
						}

						text.push(`裆部，并急忙让${his}的眼睛对上你的`);

						if (V.PC.dick > 0) {
							text.push(`package.`);
						} else {
							text.push(`crotch.`);
						}
						break;
					case "humiliation":
						text.push(`当${he}在你面前夸张地压低${himself}时，大张旗鼓地做戏。`);
						break;
					case "buttslut":
						text.push(`身体大幅前倾，让${his}的屁股夸张地撅得老远，同时${he}`);

						if (hasAnyLegs(slave)) {
							text.push(`弯曲${his}的${knees}并`);
						}

						text.push(`goes to the floor.`);
						break;
					case "pregnancy":
						text.push(`服从你的命令，前往`);

						if (hasBothLegs(slave)) {
							text.push(`${his} knees.`);
						} else {
							text.push(`the floor.`);
						}

						break;
					case "boobs":
						text.push(`用力将${his}的肩膀向后拉，同时身体前倾得足够远，以拖动${his}`);

						if (slave.boobs >= 10000) {
							text.push(`weighty mammaries`);
						} else if (slave.boobs >= 2000) {
							text.push(`cumbersome udders`);
						} else if (slave.boobs >= 1000) {
							text.push(`massive slave tits`);
						} else if (slave.boobs >= 800) {
							text.push(`forward-thrust breasts`);
						} else if (slave.boobs >= 500) {
							text.push(`meager chest`);
						} else if (slave.boobs <= 400) {
							text.push(`pathetic slave boobs`);
						} else {
							text.push(`tits`);
						}

						text.push(`当${he}向下移动时，掠过你的身体。`);
						break;
					default:
						text.push(`服从你的命令，前往`);

						if (hasBothLegs(slave)) {
							text.push(`${his} knees.`);
						} else {
							text.push(`the floor.`);
						}
				}
			} else {
				text.push(`服从你的命令，前往`);

				if (hasBothLegs(slave)) {
					text.push(`${his} knees.`);
				} else {
					text.push(`the floor.`);
				}
			}
		}

		if (slave.devotion < -20) {
			text.push(`其他奴隶引导${him}调整${his}的姿势，使${his}的双眼正好与你的`);

			if (V.PC.dick > 0) {
				text.push(`package.`);
			} else {
				text.push(`crotch.`);
			}
		} else {
			text.push(`${He}跪下，使${his}的双眼正好与你的齐平`);

			if (V.PC.dick > 0) {
				text.push(`package.`);
			} else {
				text.push(`crotch.`);
			}
		}

		if (V.PC.dick > 0) {
			if (slave.energy > 50) {
				text.push(`${He} 忍不住充满欲望地盯着你的`);
				if (V.PC.balls >= 30) {
					text.push(`巨大无比的、西瓜大小的睾丸。`);
				} else if (V.PC.balls >= 14) {
					text.push(`一对巨大沉重的睾丸。`);
				} else if (V.PC.balls >= 9) {
					text.push(`一对巨大的睾丸，像垒球一样从你的西装后面鼓出来。`);
				} else if (V.PC.balls >= 5) {
					text.push(`一大对睾丸，随着你的动作沉重地晃动。`);
				} else {
					text.push(`manly package.`);
				}
			} else if (V.PC.scrotum > 0) {
				text.push(`你的睾丸正悬在${his}的脸正前方。`);
			}
		}

		text.push(`现在，你的奴隶赤裸着跪在你面前，等待着 ${his} ${getWrittenTitle(slave)} 的命令。你花了一些时间来审视这个妓女完美展示的身体。`);

		if (slave.butt > 6) {
			text.push(`${His} 巨大的臀部大得离谱，${he} 它甚至会在 ${his} 周围挤成一团 ${hasBothLegs(slave) ? `heels` : `heel`}, almost reaching the floor.`);
		} else if (slave.butt > 4) {
			text.push(`${His} ${either("ass", "rear end")} 是如此圆润且巨大，以至于从 ${his} 的背部滚出，形成两个完美的隆起。脸颊如此厚实，以至于在它们之间形成了一个完美的凹槽，甚至超过了一点点`);

			if (V.showInches === 2) {
				text.push(`inches`);
			} else {
				text.push(`centimeters`);
			}

			text.push(`deep.`);
		} else if (slave.butt > 2) {
			text.push(`${His} 的 ${either("plump", "thick")} ${either("ass", "butt")} 曲线明显地突出，即使 ${he} 坐在 ${his} ${knees} 上。`);
		} else {
			text.push(`${His} 可爱紧致的臀部轻轻贴在 ${his} ${hasBothLegs(slave) ? `ankles` : `ankle`}.`);
		}

		if (slave.energy > 95) {
			text.push(`${His} 双眼在跪伏于你胯下的无助中充满情欲。`);
		}
		if (slave.fetishKnown === 1) {
			if (slave.fetishStrength > 60) {
				switch (slave.fetish) {
					case "submissive":
						text.push(`${He} 低垂着 ${his} 的眼睛，摆出 ${his} 的身体姿态，完全向 ${his} ${getWrittenTitle(slave)} 展示，试图为你呈现出完美的顺从形象。`);
						break;
					case "dom":
						text.push(`尽管 ${his} 跪着，${his} 的背依然挺直，双肩向后展开。`);
						break;
					case "masochist":
						text.push(`${He} positions ${himself} 令人不适，为你带来视觉上的享受，却给 ${himself}. ${He} accentuates ${his} 最敏感的部位带来痛苦，邀你拍打或掌掴它们。`);
						break;
					case "cumslut": {
						text.push(`${he} 走向${his} ${knees}，同时一直盯着你的`);

						const pcCrotch = [];

						if (V.PC.dick !== 0) {
							pcCrotch.push(`manly bulge`);
						}
						if (V.PC.vagina !== -1) {
							pcCrotch.push(`feminine mound`);
						}

						text.push(`${toSentence(pcCrotch)}.`);
						break;
					}
					case "humiliation":
						text.push(`${He} 急切地接受这个羞辱性的姿势，希望表现出 ${his} 愿意被 ${his} ${getWrittenTitle(slave)} 贬低。`);
						break;
					case "buttslut":
						text.push(`${He}为${himself}摆好姿势，把${his}的屁股尽量向外撅起，直到${he}能做到的极限，希望把你的注意力引向${his}最喜欢的部位。`);
						break;
					case "boobs":
						text.push(`${he} 跪下，${his} 的背部强烈地向后拱起，并勤奋地努力让 ${his} 的手肘触碰到 ${his} 背部的后方，以最佳方式展示 ${his}`);

						if (slave.boobs >= 10000) {
							text.push(`colossal mammaries`);
						} else if (slave.boobs >= 2000) {
							text.push(`gigantic udders`);
						} else if (slave.boobs >= 1000) {
							text.push(`massive slave tits`);
						} else if (slave.boobs >= 800) {
							text.push(`prominent breasts`);
						} else if (slave.boobs >= 400) {
							text.push(`modest chest`);
						} else if (slave.boobs <= 400) {
							text.push(`pathetic slave boobs`);
						}

						text.push(`为 ${his} ${getWrittenTitle(slave)}。`);

						if (slave.lactation > 0) {
							text.push(`牛奶顺着 ${his} 胸部的柔软曲线流下，这是 ${his} 兴奋的进一步表现。`);
						}

						text.push(`当然，所有奴隶都应该这样跪着，但${he}摆出这个姿势时格外尽心。`);
						break;
					default:
						text.push(`${He} 将 ${himself} 摆好姿势，${his} ${knees} 大大张开，希望你将会把注意力转向`);

						if (canDoVaginal(slave)) {
							text.push(`${his} wet pussy.`);
						} else if (canAchieveErection(slave)) {
							text.push(`${his} hard cock.`);
						} else {
							text.push(`${him}.`);
						}
				}
			}
		}

		text.push(`你给予${him}说话的权限，并告诉${him}，${he}可以向${his}${getWrittenTitle(slave)}乞求。`);

		if (slave.devotion < -20) {
			if (slave.trust < -50) {
				switch (slave.rules.punishment) {
					case "confinement":
						text.push(`Your slave simply`);

						if (hasAnyArms(slave)) {
							text.push(`将${his}的${hands}压在一起，并`);
						}

						text.push(`恳求你不要把${him}锁进坏${girl}箱子里。`);
						break;
					case "whipping":
						text.push(`Your slave simply`);

						if (hasAnyArms(slave)) {
							text.push(`将${his}的${hands}压在一起，并`);
						}

						text.push(`恳求你不要鞭打${him}。`);
						break;
					case "chastity":
						if (slave.energy > 60) {
							text.push(`你的奴隶只是将${his}和${hands}压在一起，并恳求你不要剥夺${his}的下一次高潮`);
						} else {
							text.push(`你的奴隶只是请求你不要改变 ${his} 的惩罚。 ${He} 害怕你，但用贞洁作为惩罚并不是一种有效的方式来命令 ${his} 的服从，因为 ${he} 没有性能量。`);
						}
				}
			} else {
				if (slave.behavioralFlaw === "bitchy") {
					text.push(`${He} turns ${his} nose up in utter disgust. ${Spoken(slave, `"为什么，为了喂饱你的 ${girl === "boy" ? `misandristic` : `misogynistic`} ego? Thanks, but no."`)} ${He} looks at your other slaves holding ${him} down, ${Spoken(slave, `"为什么不让这些无意识的贱女人来做呢？还是说她们不够热？"`)} ${He} 既不服管又泼辣刻薄，真是个糟糕的组合。`);
				} else if (slave.behavioralFlaw === "arrogant") {
					text.push(`${He} 尝试把 ${his} 的肩膀往后推，对着拿着 ${him} 的奴隶投去死亡凝视，${Spoken(slave, `"我不需要你提供任何东西，"`)} ${he} hisses. ${He} 既不服从又傲慢，真是糟糕的组合。`);
				} else if (slave.behavioralFlaw === "liberated") {
					text.push(`${He}尽${his}最大努力朝你脸上吐唾沫，但身高差距使得${he}只弄脏了你的衬衫。${Spoken(slave, `"我要求你放了我！"`)} ${he} scowls, ${Spoken(slave, `"不然我就报警了！"`)} You smile at ${his} pathetically outdated worldview. You tell ${him} 这是个好主意，因为你清楚叛逆的奴隶在监狱里会是什么下场。`);
				} else if (slave.behavioralFlaw === "odd") {
					text.push(`${He}抿着${his}的嘴唇，用${his}的高跟鞋徒劳地反抗。${Spoken(slave, `"Nuh-uh."`)} ${he} puffs, shaking ${his} head wildly.`);
				} else {
					text.push(`${He}只是坐在那里，挣扎着对抗按住${him}的手。`);
				}
			}

			text.push(`在${he}得到更好的训练之前，这显然是你从${him}身上能得到的最好结果。你`);

			if (slave.trust >= -50) {
				text.push(`示意你忠诚的奴隶把${him}抬到${his}脚边，并`);
			}

			text.push(`暂时把${him}打发走。`);
		} else if (slave.devotion < 20) {
			if (slave.behavioralFlaw === "bitchy") {
				text.push(`${He} turns ${his} nose up in utter disgust. ${Spoken(slave, `"为什么，为了喂饱你的 ${girl === "boy" ? `misandristic` : `misogynistic`} ego? Thanks, but no."`)} ${He} looks at your other slaves holding ${him} down, ${Spoken(slave, `"为什么不让这些无意识的贱女人来做呢？还是说她们不够热？"`)} ${He} 既不服管又泼辣刻薄，真是个糟糕的组合。`);
			} else if (slave.behavioralFlaw === "arrogant") {
				text.push(`${He} 尝试把 ${his} 的肩膀往后推，对着拿着 ${him} 的奴隶投去死亡凝视，${Spoken(slave, `"我不需要你提供任何东西，"`)} ${he} hisses. ${He} 既不服从又傲慢，真是糟糕的组合。`);
			} else if (slave.behavioralFlaw === "liberated") {
				text.push(`${He}尽${his}最大努力朝你脸上吐唾沫，但身高差距使得${he}只弄脏了你的衬衫。${Spoken(slave, `"我要求你放了我！"`)} ${he} scowls, ${Spoken(slave, `"不然我就报警了！"`)} You smile at ${his} pathetically outdated worldview. You tell ${him} 这是个好主意，因为你清楚叛逆的奴隶在监狱里会是什么下场。`);
			} else if (slave.behavioralFlaw === "odd") {
				text.push(`${He}抿着${his}的嘴唇，用${his}的高跟鞋徒劳地反抗。${Spoken(slave, `"Nuh-uh."`)} ${he} puffs, shaking ${his} head wildly.`);
			} else if (slave.sexualFlaw === "shamefast") {
				text.push(`${He}试图用你的目光遮住${his}的裸体 ${Spoken(slave, `"求你了，我能先穿上衣服吗？"`)}`);
			} else {
				text.push(`${He}突然满怀希望地抬头看着你，开始恳求，${Spoken(slave, `"Please, sir, please set me free. I don't want to be here.`)}`);

				if (slave.energy < 50) {
					text.push(Spoken(slave, `I have no desire for sex. I don't want to be your toy! Please let me go."`));
				} else {
					text.push(Spoken(slave, `I might even come back to share consensual love with you. I just don't want to be property. Please, let me go."`));
				}
			}

			text.push(`你让你的奴隶起身，走到 ${his} feet. Even though ${he} desired the impossible, it wasn't a total waste. You feel as though you have a pretty good understanding of where your slave stands. You send ${him} away with ${his} request denied, and you resolve to break ${him} more in the coming weeks.`);
		} else if (slave.devotion <= 60) {
			text.push(`Your slave looks at ${his} ${getWrittenTitle(slave)} with obedient eyes.`);
		} else if (slave.devotion <= 100) {
			text.push(`你忠诚的奴隶摆出乞求的姿势,`);
			if (slave.fetish !== "submissive") {
				text.push(`${he} even brings ${his} ${hands} up like a dog's paws.`);
			} else {
				if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
					text.push(`and ${he} bows ${his} head in total submission.`);

					if (slave.piercing.nipple.weight > 0) {
						text.push(`The armbinder thrusts ${his} tits out nicely, and ${his} 带重铃铛的重量拉扯着乳环，使它们绷得紧紧的。`);
					} else if (slave.piercing.nipple.weight > 1) {
						text.push(`The armbinder thrusts ${his} tits out nicely, and ensures that ${his} 乳链因⟦0⟧的角度而被拉紧 ${his} shoulders. The bells on ${his} nipple piercings jungle sweetly as ${he} breathes.`);
					} else {
						text.push(`The armbinder thrusts ${his} tits out nicely and ${his} 乳头现在因夹子紧紧压在上面而发红 ${his} sensitive flesh. Every painful shudder makes the bells jungle ever so sweetly.`);
					}
				} else {
					text.push(`${he} even brings ${his} ${hands} up like a dog's paws.`);
				}
			}

			text.push(Spoken(slave, `"是的，${Master}。谢谢你，${Master}。" ${He} 完全臣服于你，会做任何事来取悦你。`));
		}

		if (slave.devotion > 20) {
			// TODO: eventually plan to make a string of Paraphilia text, which will be stronger versions of their fetish counterparts.
			if (slave.fetishKnown === 1) {
				if (slave.fetishStrength > 60) {
					switch (slave.fetish) {
						case "submissive":
							text.push( `${He} adjusts ${his} monoglove behind ${his} back, jingling ${his} nipple bells as ${he} does. ${Spoken(slave, `"请 ${Master},"`)} ${he} begs with genuine humility, ${Spoken(slave, `“请以你认为合适的任何方式使用你的奴隶。这名奴隶除了取悦${his} ${Master}之外没有别的目的。”`)}`);
							break;
						case "dom":
							text.push( `${He} looks up at you. Even from ${his} kneeling position ${his} eyes carry confident domination. ${Spoken(slave, `“${Master}，我知道我的地位在你之下。给我支配你其他奴隶的权力，我就会强迫他们像我一样服侍你。”`)}`);
							break;
						case "masochist":
							text.push (`${Spoken(slave, `“我知道我没有违抗过，”`)} ${he} begins, ${Spoken(slave, `"但我只需要被惩罚。"`)} 你低头对着你的小疼痛婊微笑，手指沿着 ${his} chin. ${Spoken(slave, `"请 ${Master}，打我。打我的屁股直到它发红，夹住我的乳头直到它们流血。请！我需要感受到你的力量！"`)}`);
							break;
						case "cumslut":
							text.push(`你的小精液婊忍不住一直盯着你的`);

							if (V.PC.balls >= 30) {
								text.push(`monstrous, massive pair of watermelon sized balls.`);
							} else if (V.PC.balls >= 14) {
								text.push(`enormous, heavy pair of balls.`);
							} else if (V.PC.balls >= 9) {
								text.push(`huge pair of balls, bulging like softballs from behind your suit.`);
							} else if (V.PC.balls >= 5) {
								text.push(`large pair of balls, swinging heavily as you move.`);
							} else {
								text.push(`crotch.`);
							}

							text.push( `Drool begins to drip from ${his} 嘴唇，你得提醒你的奴隶 ${he} is here to beg. ${Spoken(slave, `"${Master},"`)} ${he} breathes heavily, ${Spoken(slave, `"Please let me`)}`);

							if (V.PC.dick !== 0) {
								text.push(Spoken(slave, `suck your magnificent`));
								if (V.PC.vagina !== -1) {
									text.push(Spoken(slave, `cock and eat you out,`));
								} else {
									text.push(Spoken(slave, `cock,`));
								}
							} else {
								text.push(Spoken(slave, `eat your delicious pussy,`));
							}

							text.push(Spoken(slave, `please." 你对这个小口交婊微笑，他如此渴望取悦你。`));
							break;
						case "humiliation":
							text.push(`${He} sits so that ${his} body is on full display, ${Spoken(slave, `"请 ${Master}, use me and humiliate me. Take me out to the public square so that everyone can see you overpower me."`)}`);
							break;
						case "buttslut":
							text.push(`${He} positions ${his} back so ${his} ass sticks out even further ${Spoken(slave, `"${Master},"`)} ${he} begs, ${Spoken(slave, `"use my ass!${(slave.sexualQuirk === 'painal queen') ? ' Make me squeal!' : ''}${V.PC.dick > 0 ? ' 我只是需要你的鸡巴插进我最派得上用场的骚穴里，求你了！' : ''}"`)}`);
							break;
						case "boobs":
							text.push(`${He}`);

							if (!hasAnyArms(slave)) {
								text.push(`leans ${his} head back and juts out ${his} tits, raising`);
							} else {
								text.push(`takes ${his} ${hands} and presses ${his} tits together, lifting`);
							}

							text.push(`them to display for you ${his} primary purpose in life.`);

							if (slave.lactation > 0) {
								text.push(`More milk`);

								if (!hasAnyArms(slave)) {
									text.push(`dribbles`);
								} else {
									text.push(`squirts`);
								}

								text.push(`from each teat as ${he} bears them.`);
							}

							text.push(Spoken(slave, `"I beg of you, ${Master}, I need you to use my tits. Suck them, squeeze them, fuck them, I cannot cum without you using my slave tits! I am nothing more than a ${canWalk(slave) ? `walking ` : ``}奶子容器，我唯一的存在意义就是把这对乳房献给你。"`));
							break;
						case "pregnancy":
							text.push(`${He} begins to`);

							if (hasAnyArms(slave)) {
								text.push(`caress`);
							} else {
								text.push(`stick out`);
							}

							text.push(`${his} 胃里。 ${Spoken(slave, `"Use me as your breeder, ${Master}, please! I just want to ${slave.pregSource === SID.PC ? 'be filled with your seed' : 'bear your children'} forever!"`)}`);
							break;
						default:
							text.push(`${He} kneels`);

							if (hasBothLegs(slave)) {
								text.push(`with ${his} legs far spread.`);
							} else {
								text.push(`on the floor.`);
							}

							text.push(Spoken(slave, `"Use my fuckhole ${Master}, I beg you. Please, I need you to fuck me!"`));
					}
				} else {
					text.push(Spoken(slave, `"${Master}, I exist to serve you." ${He} ${say}s, ${Spoken(slave, `"I have no other purpose in life. I beg of you, please never let me leave your service. Let me wait on you forever. I swear I will always be obedient. Let me cook your meals, clean your penthouse, care for your other slaves, even make me a cow. I don't care, as long as I'm here serving you." ${He} knows that ${his} rightful place is a slave, and ${he} 全身心地投入于将这个角色演绎到极致。`)}`));

					if (slave.behavioralQuirk === "advocate") {
						text.push(Spoken(slave, `"I see now," ${he} continues, "that slavery really is a ${woman}'s rightful place. ${He} has no purpose except to serve ${his} ${Master}."`));
					}
				}
			} else {
				text.push(Spoken(slave, `"${Master}, I exist to serve you." ${He} says, ${Spoken(slave, `"I have no other purpose in life. I beg of you, please never let me leave your service. Let me wait on you forever. I swear I will always be obedient. Let me cook your meals, clean your penthouse, care for your other slaves, even make me a cow. I don'不在乎，只要我'm here serving you."`)} ${He} knows that ${his} rightful place is a slave, and ${he} 全身心地投入于将这个角色演绎到极致。`));

				if (slave.behavioralQuirk === "advocate") {
					text.push(Spoken(slave, `"I see now," ${he} continues, ${Spoken(slave, `"that slavery really is a ${woman}'s rightful place. ${He} has no purpose except to serve ${his} ${Master}."`)}`));
				}
			}

			text.push(`你对着顺从的小奴隶微笑，同意满足 ${his} request.`);
		}

		return text.join(' ');
	}

	function slaveGainsFlaw() {
		if (slave.fetish !== "submissive" && slave.energy <= 95 && slave.behavioralFlaw !== "liberated") {
			slave.behavioralFlaw = "liberated";

			return `看到你的奴隶被要求做出的屈辱行为，使${him} <span class="flaw gain">下定决心要获得自由。</span>`;
		}

		return ``;
	}

	function slaveGainsQuirk() {
		if (slave.fetish === Fetish.NONE && slave.behavioralFlaw !== "liberated") {
			slave.fetish = "submissive";
			slave.fetishKnown = 1;

			return `感受到在如此强大的${getWrittenTitle(slave)}面前跪下，并在${hisP}脚下恳求的喜悦，这让<span class="fetish gain">鼓励${him}变得更加顺从。</span>`;
		}

		return ``;
	}
};
