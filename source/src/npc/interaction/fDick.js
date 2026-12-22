/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fDick = function(slave) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	// TODO: .pregMood and more amp variants

	const anusFirst = (getPCPreferredHole() || V.PC.vagina === -1) === "anus";
	seX(slave, "penetrative", V.PC, !anusFirst ? "vaginal" : "anal");

	const cunt = !anusFirst ? "cunt" : "rectal"; // TODO: probably ought to be able to *choose* vaginal or anal sex if they're both valid
	const belly = bellyAdjective(slave);
	const amount = cumAmount(slave);

	let load;
	if (amount <= 30) {
		load = "a few timid spurts";
	} else if (amount <= 60) {
		load = "an average load";
	} else if (amount <= 80) {
		load = "a large load";
	} else if (amount <= 100) {
		load = "a massive spurt of seed";
	} else if (amount <= 140) {
		load = "a huge spurt of seed";
	} else if (amount <= 160) {
		load = "一股巨大而绵长的喷涌";
	} else if (amount <= 180) {
		load = "一股巨大到令腹部鼓起的量";
	} else if (amount <= 200) {
		load = "一股惊人的、持久而令腹部膨胀的精液";
	} else {
		load = "一股过于庞大、无穷无尽的精液喷涌";
	}

	let ballSize;
	if (slave.balls === 1) {
		ballSize = "vestigial";
	} else if (slave.balls === 2) {
		ballSize = "small";
	} else if (slave.balls === 3) {
		ballSize = "average";
	} else if (slave.balls === 4) {
		ballSize = "large";
	} else if (slave.balls === 5) {
		ballSize = "massive";
	} else if (slave.balls === 6) {
		ballSize = "huge";
	} else if (slave.balls === 7) {
		ballSize = "giant";
	} else if (slave.balls === 8) {
		ballSize = "enormous";
	} else if (slave.balls === 9) {
		ballSize = "monstrous";
	} else {
		ballSize = "overly massive";
	}

	let dickAdj;
	if (slave.dick === 1) {
		dickAdj = "tiny";
	} else if (slave.dick === 2) {
		dickAdj = "cute";
	} else if (slave.dick === 3) {
		dickAdj = "average";
	} else if (slave.dick === 4) {
		dickAdj = "big";
	} else if (slave.dick === 5) {
		dickAdj = "impressive";
	} else if (slave.dick === 6) {
		dickAdj = "huge";
	} else if (slave.dick === 7) {
		dickAdj = "gigantic";
	} else if (slave.dick === 8) {
		dickAdj = "titanic";
	} else if (slave.dick === 9) {
		dickAdj = "absurd";
	} else if (slave.dick === 10) {
		dickAdj = "inhuman";
	} else {
		dickAdj = "hypertrophied";
	}

	const text = new SpacedTextAccumulator(frag);

	text.push(
		consummation(),
		cleanup(),
	);

	if (slave.diet === "cum production") {
		const pregChance = (slave.balls * 5 * 1.2);
		tryKnockMeUp(V.PC, pregChance, anusFirst ? 1 : 0, slave);
	} else {
		const pregChance = (slave.balls * 5);
		tryKnockMeUp(V.PC, pregChance, anusFirst ? 1 : 0, slave);
	}

	text.push(newRumor.penetrative(slave, 2));

	text.toParagraph();

	return frag;

	function consummation() {
		const text = [];

		if (V.PC.vagina === 0 && !anusFirst) {
			text.push(`你已决定，今天就是最终……的那一天 <span class="virginity loss">lose your virginity,</span> and ${slave.slaveName} is going to help you do it.`);
		} else if (anusFirst && V.PC.anus === 0) {
			text.push(`你已决定，今天就是最终……的那一天 <span class="virginity loss">lose your anal virginity,</span> and ${slave.slaveName} is going to help you do it.`);
		}

		if (!isAmputee(slave)) {
			text.push(`你指示${slave.slaveName}躺下并准备好${himself}，同时跨步到${him}身旁，将你的`);

			if (!anusFirst) {
				if (V.PC.vagina === 0) {
					text.push(`untouched`);
					V.PC.vagina = 1;
				}
				text.push(`vagina`);
			} else {
				if (V.PC.anus === 0) {
					text.push(`untouched`);
					V.PC.anus = 1;
				}
				text.push(`ass`);
			}

			text.push(`with ${his}`);

			if (slave.piercing.vagina.weight > 1 && slave.dick !== 0) {
				text.push(`穿刺的鸡巴头。`);
			} else if (slave.piercing.vagina.weight === 1 && slave.dick !== 0) {
				text.push(`被刺穿的阴茎。`);
			} else {
				text.push(`肉棒。`);
			}

			if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
				if (slave.devotion > 20) {
					text.push(`${He} thought ${he} 会是另一个该死的奴隶，而不是 ${his} ${getWrittenTitle(slave)}，这么说吧${he}'s 感到喜出望外，这种说法都算是轻描淡写。`);
				} else if (slave.devotion >= -20) {
					text.push(`${He} thought ${he} would be fucking another slave, not ${his} ${getWrittenTitle(slave)} ${he} 对此感到复杂，但 ${his} 身体迫不及待地想刺入你的深处。`);
				} else {
					if (slave.trust < -20) {
						text.push(`${He} 一想到被命令躺下、让另一个奴隶强暴，就已经惊恐万分， ${his} 但当你 ${he} 意识到换成是你时，那份恐惧便化作了困惑与极度惊骇交织。`);
					} else {
						text.push(`${His} 一想到要刺入你的深处，阴茎便立刻勃起; this may be ${his} 换个机会反过来压你一头。`);
					}
				}
			}

			text.push(`你缓缓沉下身，坐到${his} ${dickAdj}的阴茎上，细细品味着每一`);

			if (V.showInches === 2) {
				text.push(`inch,`);
			} else {
				text.push(`centimeter,`);
			}

			if (slave.dick <= 6) {
				text.push(`直到你发现自己将它完全吞入，坐在 ${his} 骨盆。`);
			} else {
				text.push(`直到你觉得自己再也承受不住 ${him} 在你体内。`);
			}

			text.push(`进行眼神交流${!canSee(slave) ? `（尽你所能）` : ``}, you reach`);

			if (V.PC.belly < 5000 && slave.belly < 5000) {
				text.push(`back`);
			} else {
				text.push(`down`);
			}

			if (slave.scrotum > 0) {
				text.push(`并抚摸 ${his} ${ballSize} 睾丸，`);
			} else if (slave.vagina > -1) {
				text.push(`并挑逗 ${his} 被忽视的阴道，`);
			} else {
				text.push(`and stroke ${his}柔软的会阴，`);
			}

			text.push(`明确无误地表明你想要 ${his} cum.`);

			if (slave.fetish === Fetish.MINDBROKEN) {
				text.push(`像一个洋娃娃， ${he}呆滞地保持不动，完全对 ${he}'深陷于${his} ${getWrittenTitle(slave)}之中's`);

				if (!anusFirst) {
					text.push(`小穴。`);
				} else {
					text.push(`臀部。`);
				}

				text.push(`你开始向上挺动，继续动作 ${his} 抽送，持续直到你高潮并抬身离开 ${him}. 一缕精液从你的`);

				if (!anusFirst) {
					text.push(`slit;`);
				} else {
					text.push(`anus;`);
				}

				text.push(`似乎 ${slave.slaveName}也来了。自从 ${he} is mindbroken, ${his} 对你的反应纯粹是生理性的，你的行为对 ${him}在心理上。你把你的玩具留给其他奴隶之一去清理和维护。`);
			} else if (slave.devotion > 50) {
				if (slave.trust < -20) {
					text.push(`已经以尽可能快的速度遵从了你的指示 ${he}可能因为害怕你的愤怒， ${he} tries ${his} 在你颠动时尽力取悦你`);

					if (V.PC.belly >= 5000) {
						text.push(`你怀孕的臃肿身体`);
					}

					text.push(`on ${his}顺从的阴茎。${He}胆怯地警告你${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his}抽动的阴茎。${He}淫荡地呻吟着，被你狂暴的${cunt}痉挛所淹没，并释放出${load} 进入你体内，随后顺从地道歉。`);
				} else if (slave.trust <= 20) {
					text.push(`迅速而顺从地遵从了你的指示, ${he} tries ${his} 在你颠动时尽力取悦你`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his}渴望的阴茎。${He}抓住你的臀部并警告你${he} is about to cum; 作为回应，你加快节奏，鼓励着 ${him}将你刺穿${his} throbbing shaft. ${He}淫荡地尖叫着，被你狂暴的${cunt} spasms, and unloads ${load} 进入你体内，然后扶你起来。`);
				} else {
					text.push(`热情地遵照你的指示后，${he}在你起伏晃动时奋力地撞击着你`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} eager cock. ${He} 抓住你的腰，拼命地警告你 ${he} can't hold out any longer; 作为回应，你加快节奏，身体前倾 ${him}失控并迫使${him} to impale you on ${his}抽搐的阴茎。${He}大声呻吟，被你狂喜的${cunt} spasms, and unloads ${load} 进入你体内，然后将你拉入性爱后的拥抱中。`);
				}
			} else if (slave.devotion >= -20) {
				if (slave.trust < -20) {
					text.push(`在犹豫不决地遵循你的指示后，${he}像${he}一样静止地躺在你下面，而你则在`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his}害怕的阴茎。当${he}太害怕享受为你服务时，${he} 顺从地插入你体内。 ${He} timidly warns you that ${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} 惊讶地叫出声来，被你的高潮快感所淹没 ${cunt} 抽搐着，吹出 ${load} 在你体内，像个乖巧的小奴隶。`);
				} else if (slave.trust <= 20) {
					text.push(`乖乖听从了你的指示后，${he}躺在你身下，尽${he}所能保持不动，任由你起伏`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} 愿意的阴茎。当 ${he} 对于 ${his} 在等级体系中的位置才能真正享受 ${himself}, ${he} 犹豫地插入你体内。当 ${he} feels ${he} 接近 ${his} 极限时， ${he} 给你适当的警告，${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} 惊讶地叫出声来，被你的高潮快感所淹没 ${cunt}痉挛和大胆，以及击打${load} 在混乱中进入你体内。`);
				} else {
					text.push(`顺从地遵照你的指示后，${he}在你起伏晃动时奋力地撞击着你`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} eager cock. ${He} 抓住你的臀部，过于急切地撞击你，甚至在你开始感到 ${him}紧张得快要达到高潮。没有给你任何警告，${he}因高潮而颤抖，喷射着${his}将精液深深注入你的${cunt}并引发你自己的高潮。你怒视着${him} as ${he} profusely apologizes for ${his}缺乏自制力。`);
				}
			} else {
				if (slave.trust < -20) {
					text.push(`已经以尽可能快的速度遵从了你的指示 ${he} 可能， ${he} lies as still as ${he} can beneath you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his}不情愿的阴茎。虽然 ${he} 太害怕主动参与取悦你，你只好将就着用 ${he}'正在给予。 ${He} timidly warns you that ${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} 淫荡地叫出声，被你的高潮所淹没 ${cunt} spasms, and unloads ${load}在你体内，尽管 ${his}恐惧。`);
				} else if (slave.trust <= 20) {
					text.push(`已经以尽可能快的速度遵从了你的指示 ${he} could, ${he} lies as still as ${he} can beneath you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} reluctant cock. While ${he}太恨你，无法主动参与取悦你，你只能将就着 ${he}'所拥有的。 ${He} 淫荡地叫出声，被你的高潮所淹没 ${cunt} spasms, and unloads ${load} 毫无预兆地深深插入你体内。 ${He} <span class="orangered">露出一丝微笑</span>，当你怒视着 ${him}.`);

					slave.trust++;
				} else if (overpowerCheck(slave, V.PC) < random(1, 100)) {
					text.push(`毫无预警，${he} 将你翻成侧卧，仍保持完全插入,`);

					if (slave.belly >= 300000) {
						text.push(`一边用着，一边把你摆成双手双膝撑地的姿势 ${his} ${belly} 腹部将你压在下面 ${him}.`);
					} else if (V.PC.belly >= 5000) {
						text.push(`将你翻成传教士体位，同时按住你的手臂和腿。`);
					} else if (V.PC.boobs >= 1000) {
						text.push(`把你的脸按进你的`);
						if (V.PC.boobsImplant > 0) {
							text.push(`fake`);
						}
						text.push(`乳沟，同时按住你的手臂和腿。`);
					} else {
						text.push(`翻过你的身体让你仰面躺下，同时按住你的双臂，强迫你摆出交配按压的姿势。`);
					}

					text.push(`如此大胆的举动让你完全措手不及，并给予你 ${him} 边缘 ${he} 需要把它取下来。 ${He} 毫不顾及你的感受，在你体内猛烈地抽送${(V.PC.pregKnown === 1) ? ` or your pregnancy` : ``}, fucking you senseless until ${he} 已经忍到了极限，深深地射进你的`);
					if (!anusFirst) {
						text.push(`小穴。`);
					} else {
						text.push(`臀部。`);
					}

					if (canImpreg(V.PC, slave) && slave.fetish === "pregnancy") {
						if (hasAnyArms(slave)) {
							text.push(`用手抚摸着`);
						} else {
							text.push(`摩擦着`);
						}

						text.push(`你紧实的腹部，${he}认定${his}的工作还没做完`);
						if (anusFirst && V.PC.mpreg !== 1) {
							text.push(`so ${he} 把肉棒从你的后穴中抽出，戳进你的 ${V.PC.vagina < 2 ? "pussy" : "cunt"},`);
							if (V.PC.vagina === 0) {
								text.push(`<span class="virginity loss">以</span>的方式夺走了你的童贞，`);
								V.PC.vagina++;
							}
						} else if (!anusFirst && V.PC.mpreg === 1) {
							text.push(`so ${he} 把他的鸡巴从你没用的屄里抽出来，塞进你的 ${V.PC.anus < 2 ? "anus" : "backhole"},`);
							if (V.PC.anus === 0) {
								text.push(`<span class="virginity loss">就这样夺走你的肛门处女之身</span>,`);
								V.PC.anus++;
							}
						}
						text.push(`然后再次狠狠地操弄你，铁了心要借这个机会`);
						if (tryKnockMeUp(V.PC, 100, 2, slave)) {
							text.push(`<span class="orangered">通过让你怀孕 ${his}孩子。</span>`);
						} else {
							text.push(`通过试图让你怀上 ${his} 孩子。`);
						}
						text.push(`${He} 设法排空 ${his} 睾丸在你的 ${V.PC.mpreg ? "anal " : ""}在子宫里又来了几次，直到精疲力竭，迫使 ${him} 让你浑身抽搐、嘴角流着精液。`)
						if (V.PC.mpreg) {
							seX(V.PC, "anal", slave, "penetrative", 5);
						} else {
							seX(V.PC, "vaginal", slave, "penetrative", 5);
						}
					} else {
						text.push(` 满意地叹气，${he} pulls ${his} 从你被压垮的身体里抽出依然坚硬的阴茎，强行塞进你嘴里，准备再射一次，给你一个 <span class="orangered">taste of your place,</span> 然后留下你浑身抽搐、嘴角淌着精液。`);
						seX(V.PC, "oral", slave, "penetrative");
					}
					slave.trust += 5;
					V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
				} else {
					text.push(`你感到 ${him} 在你身下强势地挪动身体，并作为回应`);

					if (slave.scrotum > 0) {
						text.push(`夹紧 ${his} balls`);
					} else {
						text.push(`扭转 ${his}阴茎以奇怪的角度`);
					}

					text.push(`until ${he} 表现。 ${He} 在你起伏时，发出一声混杂着厌恶与快感的呻吟`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his}叛徒的阴茎。 ${He} 也许不愿顺从你的意愿，但你已经 ${his} 身体已完全被你掌控，尽管仍要你包揽所有体力活。 ${He} 淫荡地叫出声，被你的高潮所淹没 ${cunt} 痉挛起来，毫无预兆地在你体内深处释放。 ${He} <span class="orangered">smirks a little</span> as you glare daggers at ${him}.`);

					slave.trust++;
				}
			}
		} else {
			text.push(`你走过去抱起${slave.slaveName}，把${him}放下并让${him}做好准备。然后你调整好你的`);

			if (!anusFirst) {
				if (V.PC.vagina === 0) {
					text.push(`untouched`);
				}
				text.push(`vagina`);
			} else {
				if (V.PC.anus === 0) {
					text.push(`untouched`);
				}
				text.push(`ass`);
			}

			text.push(`with`);

			if (slave.piercing.vagina.weight > 1 && slave.dick !== 0) {
				text.push(`${his}被穿透的阴茎头。`);
			} else if (slave.piercing.vagina.weight === 1 && slave.dick !== 0) {
				text.push(`${his}被穿透的阴茎`);
			} else {
				text.push(`${his} 阴茎`);
			}

			text.push(`然后沉下身，坐到${his} ${dickAdj}的阴茎上`);

			if (slave.dick <= 6) {
				text.push(`直到你坐在${his}的胯部。`);
			} else {
				text.push(`直到你觉得自己再也承受不住 ${him} inside you.`);
			}

			text.push(`你向后伸手`);

			if (slave.scrotum > 0) {
				text.push(`and stroke ${his} ${ballSize} 睾丸。`);
			} else if (slave.vagina > -1) {
				text.push(`and tease ${his} 被忽视的阴道。`);
			} else {
				text.push(`and stroke ${his} 柔软的会阴。`);
			}

			if (slave.fetish === Fetish.MINDBROKEN) {
				text.push(`像一个破碎的娃娃， ${he} 愚钝地保持不动，无趣地看着你。你开始向上移动 ${his} 肉棒，直到你高潮，并注意到也高潮了 ${slave.slaveName}. 自从 ${he} is mindbroken, ${his} 对你的反应纯粹是生理性的，你的行为对 ${him} mentally. You leave your toy for one of your other slaves to clean and maintain.`);
			} else {
				text.push(`你骑乘着无助的奴隶，直到你们两人都高潮。`);
			}
		}

		return text.join(' ');
	}

	function cleanup() {
		const text = [];


		if (canMove(slave) && slave.fetish !== Fetish.MINDBROKEN && V.postSexCleanUp > 0) {
			switch (slave.assignment) {
				case "whore":
					text.push(`${He}去浴室清洗${his}的阴茎，然后回来继续公开售卖${his}的身体。`);
					break;
				case "serve the public":
					text.push(`${He} 去浴室清洁 ${his} 阴茎，然后重新允许公众使用 ${his} 身体。`);
					break;
				case "rest":
					text.push(`${He} heads to the bathroom to clean ${his} 阴茎，然后爬回床上。`);
					break;
				case "get milked":
					text.push(`${He}匆忙赶去浴室清洗${his}的阴茎`);
					if (slave.lactation > 0) {
						text.push(`然后去把${his}胀奶胀得难受的乳房排空。`);
					} else {
						text.push(`and then rests until ${his} 睾丸已经准备好再次被榨干了。`);
					}
					break;
				case "please you":
					text.push(`${He} 匆忙去浴室清洁 ${his} 肉棒，然后回去等待你下次使用 ${his} 身体，仿佛什么都没发生过。`);
					break;
				case "be a subordinate slave":
					text.push(`${He} 移动去浴室清洁 ${his} 肉棒，不过另一个奴隶决定来轮番使用它只是时间问题 ${his} 肉棒。`);
					break;
				case "be a servant":
					text.push(`${He} hurries to the bathroom to clean ${his} dick, since ${his} 你使用……的时候，杂务可不会自己完成 ${him}.`);
					break;
				case "be your Head Girl":
					text.push(`${He} hurries to the bathroom to clean ${his} 该死，担心那 ${his} 你使用……的时候，那些家伙可不会闲着惹麻烦 ${him}.`);
					break;
				case "guard you":
					text.push(`${He} 匆忙离开去洗 ${his} 鸡巴，这样你无人看守的时间就会尽可能短。`);
					break;
				case "work in the brothel":
					text.push(`${He}去清洗${his}的阴茎，好让${his}的下一位客人完全不知道${he}刚才干了什么。`);
					break;
				case "serve in the club":
					text.push(`${He} goes to wash ${his} 鸡巴，让它看起来没被用过。`);
					break;
				case "work in the dairy":
					text.push(`${He} goes off to carefully wash ${his} 鸡巴，以免弄脏干净的奶库。`);
					break;
				case "work as a farmhand":
					text.push(`${He} goes off to wash ${his} 鸡巴，以免污染里面的食物 ${V.farmyardName}.`);
					break;
				case "work as a servant":
					text.push(`${He}匆忙去清洗${his}的阴茎，急着回去继续${his}那没完没了的杂务。`);
					break;
				case "work as a nanny":
					text.push(`${He}急忙跑去洗掉${his}阴茎，然后回到${V.nurseryName}。`);
			}
		}

		return text.join(' ');
	}
};
