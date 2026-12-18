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
		load = "a giant and drawn out gush";
	} else if (amount <= 180) {
		load = "an enormous and belly swelling load";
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
			text.push(`You direct ${slave.slaveName} to lie down and ready ${himself} as you step over to ${him} and align your`);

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
				text.push(`pierced cock-head.`);
			} else if (slave.piercing.vagina.weight === 1 && slave.dick !== 0) {
				text.push(`pierced cock.`);
			} else {
				text.push(`肉棒。`);
			}

			if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
				if (slave.devotion > 20) {
					text.push(`${He} thought ${he} would be fucking another slave, not ${his} ${getWrittenTitle(slave)}, so to say ${he}'s 感到喜出望外，这种说法都算是轻描淡写。`);
				} else if (slave.devotion >= -20) {
					text.push(`${He} thought ${he} would be fucking another slave, not ${his} ${getWrittenTitle(slave)} ${he} has mixed feelings about this, but ${his} 身体迫不及待地想刺入你的深处。`);
				} else {
					if (slave.trust < -20) {
						text.push(`${He} 一想到被命令躺下、让另一个奴隶强暴，就已经惊恐万分， ${his} dick, but when ${he} 意识到换成是你时，那份恐惧便化作了困惑与极度惊骇交织。`);
					} else {
						text.push(`${His} 一想到要刺入你的深处，阴茎便立刻勃起; this may be ${his} 换个机会反过来压你一头。`);
					}
				}
			}

			text.push(`You slowly lower yourself onto ${his} ${dickAdj} dick, savoring every`);

			if (V.showInches === 2) {
				text.push(`inch,`);
			} else {
				text.push(`centimeter,`);
			}

			if (slave.dick <= 6) {
				text.push(`直到你发现自己将它完全吞入，坐在 ${his} pelvis.`);
			} else {
				text.push(`直到你觉得自己再也承受不住 ${him} inside you.`);
			}

			text.push(`Making eye contact${!canSee(slave) ? `（尽你所能）` : ``}, you reach`);

			if (V.PC.belly < 5000 && slave.belly < 5000) {
				text.push(`back`);
			} else {
				text.push(`down`);
			}

			if (slave.scrotum > 0) {
				text.push(`and stroke ${his} ${ballSize} balls,`);
			} else if (slave.vagina > -1) {
				text.push(`and tease ${his} neglected pussy,`);
			} else {
				text.push(`and stroke ${his} soft perineum,`);
			}

			text.push(`明确无误地表明你想要 ${his} cum.`);

			if (slave.fetish === Fetish.MINDBROKEN) {
				text.push(`Like a doll, ${he} dumbly remains still, completely indifferent that ${he}'深陷于${his} ${getWrittenTitle(slave)}之中's`);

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

				text.push(`it seems ${slave.slaveName} came too. Since ${he} is mindbroken, ${his} 对你的反应纯粹是生理性的，你的行为对 ${him} mentally. You leave your toy for one of your other slaves to clean and maintain.`);
			} else if (slave.devotion > 50) {
				if (slave.trust < -20) {
					text.push(`已经以尽可能快的速度遵从了你的指示 ${he} could in fear of your wrath, ${he} tries ${his} 在你颠动时尽力取悦你`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} obedient cock. ${He} timidly warns you that ${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} squeaks lewdly, overwhelmed by your orgasmic ${cunt} spasms, and unloads ${load} 进入你体内，随后顺从地道歉。`);
				} else if (slave.trust <= 20) {
					text.push(`迅速而顺从地遵从了你的指示, ${he} tries ${his} 在你颠动时尽力取悦你`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} eager cock. ${He} grabs your hips and warns you ${he} is about to cum; 作为回应，你加快节奏，鼓励着 ${him} to impale you on ${his} throbbing shaft. ${He} squeals lewdly, overwhelmed by your orgasmic ${cunt} spasms, and unloads ${load} 进入你体内，然后扶你起来。`);
				} else {
					text.push(`Having followed your instructions with gusto, ${he} energetically pounds you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} eager cock. ${He} 抓住你的腰，拼命地警告你 ${he} can't hold out any longer; 作为回应，你加快节奏，身体前倾 ${him} over the edge and forcing ${him} to impale you on ${his} twitching shaft. ${He} moans loudly, overwhelmed by your orgasmic ${cunt} spasms, and unloads ${load} 进入你体内，然后将你拉入性爱后的拥抱中。`);
				}
			} else if (slave.devotion >= -20) {
				if (slave.trust < -20) {
					text.push(`Having hesitatingly followed your instructions, ${he} lies as still as ${he} can beneath you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} terrified cock. While ${he} is too afraid to enjoy pleasuring you, ${he} obediently thrusts into you. ${He} timidly warns you that ${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} 惊讶地叫出声来，被你的高潮快感所淹没 ${cunt} spasms, and blows ${load} 在你体内，像个乖巧的小奴隶。`);
				} else if (slave.trust <= 20) {
					text.push(`Having obediently followed your instructions, ${he} lies as still as ${he} can beneath you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} willing cock. While ${he} is too uncertain of ${his} 在等级体系中的位置才能真正享受 ${himself}, ${he} hesitatingly thrusts into you. When ${he} feels ${he} is nearing ${his} limit, ${he} gives you proper warning that ${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} 惊讶地叫出声来，被你的高潮快感所淹没 ${cunt} spasms and boldness, and blows ${load} 在混乱中进入你体内。`);
				} else {
					text.push(`Having obediently followed your instructions, ${he} energetically pounds you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} eager cock. ${He} 抓住你的臀部，过于急切地撞击你，甚至在你开始感到 ${him} tense with orgasm. Without so much as a warning to you, ${he} trembles with orgasm, pumping ${his} load deep into your ${cunt} and setting off your own. You glare daggers at ${him} as ${he} profusely apologizes for ${his} lack of restraint.`);
				}
			} else {
				if (slave.trust < -20) {
					text.push(`已经以尽可能快的速度遵从了你的指示 ${he} could, ${he} lies as still as ${he} can beneath you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} reluctant cock. While ${he} 太害怕主动参与取悦你，你只好将就着用 ${he}'s giving. ${He} timidly warns you that ${he} is about to cum; 作为回应，你加快节奏，并用力夹紧 ${his} throbbing shaft. ${He} 淫荡地叫出声，被你的高潮所淹没 ${cunt} spasms, and unloads ${load} inside of you despite ${his} fear.`);
				} else if (slave.trust <= 20) {
					text.push(`已经以尽可能快的速度遵从了你的指示 ${he} could, ${he} lies as still as ${he} can beneath you while you bounce`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} reluctant cock. While ${he} is too hateful to be an active participant in pleasuring you, you make do with what ${he}'s got. ${He} 淫荡地叫出声，被你的高潮所淹没 ${cunt} spasms, and unloads ${load} 毫无预兆地深深插入你体内。 ${He} <span class="orangered">smirks a little</span> as you glare daggers at ${him}.`);

					slave.trust++;
				} else if (overpowerCheck(slave, V.PC) < random(1, 100)) {
					text.push(`Without warning, ${he} 将你翻成侧卧，仍保持完全插入,`);

					if (slave.belly >= 300000) {
						text.push(`一边用着，一边把你摆成双手双膝撑地的姿势 ${his} ${belly} belly to pin you under ${him}.`);
					} else if (V.PC.belly >= 5000) {
						text.push(`将你翻成传教士体位，同时按住你的手臂和腿。`);
					} else if (V.PC.boobs >= 1000) {
						text.push(`pushes your face down into your`);
						if (V.PC.boobsImplant > 0) {
							text.push(`fake`);
						}
						text.push(`乳沟，同时按住你的手臂和腿。`);
					} else {
						text.push(`翻过你的身体让你仰面躺下，同时按住你的双臂，强迫你摆出交配按压的姿势。`);
					}

					text.push(`如此大胆的举动让你完全措手不及，并给予你 ${him} the edge ${he} needs to pull it off. ${He} 毫不顾及你的感受，在你体内猛烈地抽送${(V.PC.pregKnown === 1) ? ` or your pregnancy` : ``}, fucking you senseless until ${he} 已经忍到了极限，深深地射进你的`);
					if (!anusFirst) {
						text.push(`小穴。`);
					} else {
						text.push(`臀部。`);
					}

					if (canImpreg(V.PC, slave) && slave.fetish === "pregnancy") {
						if (hasAnyArms(slave)) {
							text.push(`Running a hand across`);
						} else {
							text.push(`Grinding against`);
						}

						text.push(`your firm belly, ${he} decides ${his} job is not yet done`);
						if (anusFirst && V.PC.mpreg !== 1) {
							text.push(`so ${he} 把肉棒从你的后穴中抽出，戳进你的 ${V.PC.vagina < 2 ? "pussy" : "cunt"},`);
							if (V.PC.vagina === 0) {
								text.push(`<span class="virginity loss">taking your virginity in the way</span>,`);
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
							text.push(`<span class="orangered">通过让你怀上 ${his} child.</span>`);
						} else {
							text.push(`通过试图让你怀上 ${his} child.`);
						}
						text.push(`${He} manages to empty ${his} balls in your ${V.PC.mpreg ? "anal " : ""}在子宫里又来了几次，直到精疲力竭，迫使 ${him} 让你浑身抽搐、嘴角流着精液。`)
						if (V.PC.mpreg) {
							seX(V.PC, "anal", slave, "penetrative", 5);
						} else {
							seX(V.PC, "vaginal", slave, "penetrative", 5);
						}
					} else {
						text.push(`Contently sighing, ${he} pulls ${his} 从你被压垮的身体里抽出依然坚硬的阴茎，强行塞进你嘴里，准备再射一次，给你一个 <span class="orangered">taste of your place,</span> 然后留下你浑身抽搐、嘴角淌着精液。`);
						seX(V.PC, "oral", slave, "penetrative");
					}
					slave.trust += 5;
					V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
				} else {
					text.push(`你感到 ${him} 在你身下强势地挪动身体，并作为回应`);

					if (slave.scrotum > 0) {
						text.push(`clamp down on ${his} balls`);
					} else {
						text.push(`twist ${his} dick at an odd angle`);
					}

					text.push(`until ${he} behaves. ${He} 在你起伏时，发出一声混杂着厌恶与快感的呻吟`);

					if (V.PC.belly >= 5000) {
						text.push(`your gravid bulk`);
					}

					text.push(`on ${his} traitorous cock. ${He} 也许不愿顺从你的意愿，但你已经 ${his} 身体已完全被你掌控，尽管仍要你包揽所有体力活。 ${He} 淫荡地叫出声，被你的高潮所淹没 ${cunt} 痉挛起来，毫无预兆地在你体内深处释放。 ${He} <span class="orangered">smirks a little</span> as you glare daggers at ${him}.`);

					slave.trust++;
				}
			}
		} else {
			text.push(`You step over to pick up ${slave.slaveName}, lie ${him} down and get ${him} ready. Then you align your`);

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
				text.push(`${his} pierced cock-head.`);
			} else if (slave.piercing.vagina.weight === 1 && slave.dick !== 0) {
				text.push(`${his} pierced cock`);
			} else {
				text.push(`${his} cock`);
			}

			text.push(`and lower yourself onto ${his} ${dickAdj} dick`);

			if (slave.dick <= 6) {
				text.push(`until you are sitting on ${his} loins.`);
			} else {
				text.push(`直到你觉得自己再也承受不住 ${him} inside you.`);
			}

			text.push(`You reach back`);

			if (slave.scrotum > 0) {
				text.push(`and stroke ${his} ${ballSize} 睾丸。`);
			} else if (slave.vagina > -1) {
				text.push(`and tease ${his} neglected pussy.`);
			} else {
				text.push(`and stroke ${his} soft perineum.`);
			}

			if (slave.fetish === Fetish.MINDBROKEN) {
				text.push(`Like a broken doll, ${he} dumbly remains still, watching you without interest. You start moving up and on ${his} 肉棒，直到你高潮，并注意到⟦0⟧也高潮了 ${slave.slaveName}. 自从 ${he} is mindbroken, ${his} 对你的反应纯粹是生理性的，你的行为对 ${him} mentally. You leave your toy for one of your other slaves to clean and maintain.`);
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
					text.push(`${He} heads to the bathroom to clean ${his} dick before returning to selling ${his} body publicly.`);
					break;
				case "serve the public":
					text.push(`${He} heads to the bathroom to clean ${his} 阴茎，然后重新允许公众使用 ${his} 身体。`);
					break;
				case "rest":
					text.push(`${He} heads to the bathroom to clean ${his} 阴茎，然后爬回床上。`);
					break;
				case "get milked":
					text.push(`${He} hurries to the bathroom to clean ${his} dick`);
					if (slave.lactation > 0) {
						text.push(`before going to get ${his} uncomfortably milk-filled tits drained.`);
					} else {
						text.push(`and then rests until ${his} 睾丸已经准备好再次被榨干了。`);
					}
					break;
				case "please you":
					text.push(`${He} hurries to the bathroom to clean ${his} 肉棒，然后回去等待你下次使用 ${his} 身体，仿佛什么都没发生过。`);
					break;
				case "be a subordinate slave":
					text.push(`${He} moves to the bathroom to clean ${his} 肉棒，不过另一个奴隶决定来轮番使用它只是时间问题 ${his} 肉棒。`);
					break;
				case "be a servant":
					text.push(`${He} hurries to the bathroom to clean ${his} dick, since ${his} 你使用……的时候，杂务可不会自己完成 ${him}.`);
					break;
				case "be your Head Girl":
					text.push(`${He} hurries to the bathroom to clean ${his} dick, worried that ${his} 你使用……的时候，那些家伙可不会闲着惹麻烦 ${him}.`);
					break;
				case "guard you":
					text.push(`${He} hurries off to wash ${his} 鸡巴，这样你无人看守的时间就会尽可能短。`);
					break;
				case "work in the brothel":
					text.push(`${He} goes to wash ${his} dick so ${his} next customer has no idea what ${he}'s been up to.`);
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
					text.push(`${He} rushes to wash ${his} dick, impatient to get back to ${his} undiminished chores.`);
					break;
				case "work as a nanny":
					text.push(`${He} hurries off to wash off ${his} dick before heading back to the ${V.nurseryName}.`);
			}
		}

		return text.join(' ');
	}
};
