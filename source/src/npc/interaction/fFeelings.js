// cSpell:ignore fat-assed, kissy
// TODO: expand this to have slaves with low devotion / trust speak more
// TODO: give hostage slave her opinions about her desires, state, and your other slaves

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fFeelings = function(slave) {
	const frag = new DocumentFragment();

	const {
		He,
		he, his, him, wife, woman, girl
	} = getPronouns(slave);

	const {title: Master, say} = getEnunciation(slave);

	const lisps = canTalk(slave) && SlaveStatsChecker.checkForLisp(slave);

	const text = new SpacedTextAccumulator(frag);
	text.push(
		intro(),
		setup(),
	);

	if (slave.devotion > 20) {
		text.push(
			consummation(),
			aftermath(),
		);
	}

	text.toParagraph();

	return frag;

	function intro() {
		return `下次见到${him}时，你用不容撒谎的语气问${him}，${he}对你和作为奴隶的生活究竟感受如何。`;
	}

	function setup() {
		const text = [];

		if (slave.devotion < -50) {
			text.push(`${He}`);

			if (slave.trust >= -20) {
				if (!canTalk(slave)) {
					text.push(`gestures`);
				} else if (lisps) {
					text.push(`lisps`);
				} else {
					text.push(`declares`);
				}

				text.push(`愤怒地说把${him}当作奴隶是不对的，你应该释放${him}。`);
			} else if (slave.trust >= -50) {
				if (!canTalk(slave)) {
					text.push(`gestures`);
				} else if (lisps) {
					text.push(`lisps`);
				} else {
					text.push(`mutters`);
				}

				text.push(`犹豫地说，让${him}继续当奴隶是不对的，你应该解放${him}。`);
			} else {
				if (!canTalk(slave)) {
					text.push(`敷衍地做了个手势，恳请不要伤害${him}。`);
				} else {
					text.push(`mutters a perfunctory ${Spoken(slave, `"请不要伤害我，${(slave.rudeTitle === 1) ? PoliteRudeTitle(slave) : Master}。"`)}`);
				}
			}
		} else if (slave.devotion < -20) {
			text.push(`${He}`);

			if (!canTalk(slave)) {
				text.push(`gestures`);
			} else if (lisps) {
				text.push(`lisps`);
			} else {
				text.push(`mutters`);
			}

			if (slave.trust >= -20) {
				text.push(`迟疑地说${he}不喜欢做奴隶，然后`);

				if (!canTalk(slave)) {
					text.push(`让${his} ${(hasBothArms(slave)) ? `hands` : `hand`} fall to ${his} sides.`);
				} else {
					text.push(`falls silent.`);
				}
			} else if (slave.trust >= -50) {
				text.push(`害怕${he}不喜欢当奴隶，然后`);

				if (!canTalk(slave)) {
					text.push(`让${his} ${(hasBothArms(slave)) ? `hands` : `hand`} fall to ${his} sides, shaking a little.`);
				} else {
					text.push(`沉默下来，微微颤抖。`);
				}
			} else {
				text.push(`a perfunctory`);

				if (!canTalk(slave)) {
					text.push(`恳求不要伤害${him}。`);
				} else {
					text.push(`${Spoken(slave, `"请不要伤害我，${Master}。"`)}`);
				}
			}
		} else if (slave.devotion <= 20) {
			text.push(`${He}`);

			if (!canTalk(slave)) {
				text.push(`gestures`);
			} else {
				text.push(`${say}s`);
			}

			if (slave.trust >= -20) {
				text.push(`earnestly`);
			} else if (slave.trust >= -50) {
				text.push(`fearfully`);
			} else {
				text.push(`shakily`);
			}

			text.push(`${he}会服从你命令${him}做的任何事，因为${he}不想被`);

			switch (slave.rules.punishment) {
				case "confinement":
					text.push(`被关在黑暗中，这当然是 ${his} 标准的惩罚。`);
					break;
				case "whipping":
					text.push(`被抽打，这当然是 ${his} 的标准惩罚。`);
					break;
				case "chastity":
					text.push(`将你放入限制性的贞洁装置中，这当然是${his}的标准惩罚。`);
					break;
				default:
					text.push(`被惩罚，不知道当${he}表现糟糕时会受到什么惩罚。`);
					break;
			}

			text.push(`一旦${he}学会接受奴役，${he}就能更好地敞开心扉。`);
		} else {
			if (slave.devotion <= 50) {
				if (!canTalk(slave)) {
					text.push(`${He} 做出手势表示你 ${his} ${getWrittenTitle(slave)}，而 ${he} 会尽 ${his} 所能服从你。${He} 继续用手语${(slave.accent === 3 && slave.voice !== 0) ? `, using gestures to supplant ${his} poor ${V.language}` : ``}:`);
				} else {
					text.push(`${Spoken(slave, `"你是我的 ${Master}，我会尽力服从你，"`)} ${he} ${say}s.`);
				}
			} else if (slave.devotion <= 95) {
				if (!canTalk(slave)) {
					text.push(`${He} 比划着表示你 ${his} 受 ${Master} 爱。${He} 继续${(slave.accent === 3) ? 签名`, using gestures to supplant ${his} poor ${V.language}` : ``}:`);
				} else {
					text.push(`${Spoken(slave, `"${(slave.relationship === -3) ? `I'm content with being your ${wife},` : `你是`} my beloved ${Master}, 而且你知道什么对我最好,"`)} ${he} ${say}s.`);
				}
			} else {
				if (!canTalk(slave)) {
					text.push(`${He}做了一个简单的手势，意思是“我爱你。”${He}继续打手语${(slave.accent === 3) ? `, using gestures to supplant ${his} poor ${V.language}` : ``}:`);
				} else {
					text.push(`${Spoken(slave, `"I love you,"`)} ${he} ${say}s in ${his}`);

					if (slave.voice === 1) {
						if (slave.voiceImplant < 0) {
							text.push(`guttural`);
						} else {
							text.push(`deep`);
						}
					} else if (slave.voice === 2) {
						text.push(`pretty`);
					} else {
						if (slave.voiceImplant > 0) {
							text.push(`high bimbo`);
						} else {
							text.push(`girly`);
						}
					}

					text.push(`voice.`);
				}
			}
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];

		const spoken = [
			trust(),
			speech(),
			health(),
			pregnancy(),
			fetish(),
			sexuality(),
			favoriteBodyPart(),
			futa(),
			need(),
			favoritePCBodyPart(),
		]
			.filter(t => !!t)
			.map(t => Spoken(slave, t));

		text.push(
			...spoken,
			fantasies(),
			hormones(),
			curatives(),
			inflation(),
			diet(),
			drugs(),
			assignment(),
			skills(),
			relationships(),
			FS(),
			devotion(),
		);

		return text.join(' ');

		function trust() {
			if (slave.trust < -50) {
				return `"我害怕你。`;
			} else if (slave.trust < -20) {
				return `"有时候你真让我害怕。`;
			} else if (slave.trust < 20) {
				return `"我知道你对我拥有绝对的控制权。`;
			} else if (slave.trust < 50) {
				return `"你知道什么对我最好。`;
			} else if (slave.trust < 95) {
				return `我相信你知道什么对我最好。`;
			} else {
				return `“我完全信任你。`;
			}
		}

		function speech() {
			if (slave.rules.speech === "restrictive") {
				if (slave.devotion > 20) {
					return `非常感谢你给我一点交谈的机会，${Master}。我明白为什么我必须保持沉默，但能有机会说话真好。`;
				} else {
					return `非常感谢你给我机会说几句话，${Master}。一直不说话真的很难受。`;
				}
			}
		}

		function health() {
			const text = [];

			if (slave.devotion > 50 && slave.health.condition < -20) {
				text.push(`I feel`);

				if (slave.health.condition < -50) {
					text.push(`really`);
				}

				text.push(`sick, ${Master}.`);

				if (slave.trust > 20) {
					text.push(`我希望你能给我点东西来缓解疼痛。`);
				}
			}

			return text.join(' ');
		}

		function pregnancy() {
			const text = [];

			if (slave.devotion > 20 && slave.devotion <= 90 && slave.trust >= -20 && slave.fetish !== "pregnancy" && slave.bellyPreg > (slave.pregAdaptation * 2000)) {
				if (slave.belly > (slave.pregAdaptation * 4500)) {
					text.push(`${Master}，我的身体已经满了……`);

					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						text.push(`我再也装不下更多了……那为什么每次接近破裂的感觉都如此他妈的好？`);
					} else if (slave.sexualFlaw === "self hating") {
						text.push(`我肯定连……都不行`);

						if (V.PC.dick > 2) {
							text.push(`现在就想办法把你的鸡巴塞进我里面。`);
						} else if (V.PC.dick === 0) {
							text.push(`现在就找地方把那根巨大的假阳具插进我里面。`);
						} else {
							text.push(`现在再往我体内多塞进哪怕一点点；连你都会觉得自己在我里面大得惊人。`);
						}

						text.push(`也许你该直接把我按倒，然后强行插进来？让我直接越过极限？求你了？`);
					} else {
						text.push(`我总会在某个时候爆发的，对吧？`);
					}
				} else if (slave.belly > (slave.pregAdaptation * 3200)) {
					text.push(`My body feels full,`);

					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						text.push(`像一个准备爆炸成我一生中最大高潮的气球。我是不是疯了？`);
					} else {
						text.push(`再大一点我几乎就要爆开了。${Master}，我……我会没事吧？`);
					}
				} else {
					text.push(`我的身体感觉很紧，真的非常紧。`);

					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						text.push(`而且感觉还不错，就像随时可能射精一样。`);
					} else {
						text.push(`我知道我怀孕得厉害，但应该疼成这样吗？`);
					}
				}
			}

			return text.join(' ');
		}

		function fetish() {
			const text = [];

			if (slave.fetishKnown === 1) {
				if (slave.energy > 95) {
					return `我最喜欢当你的淫荡小妓女。`;
				} else if (slave.fetishStrength > 60) {
					switch (slave.fetish) {
						case "submissive":
							return `我喜欢你利用我。`;
						case "dom":
							return `我喜欢操其他奴隶。`;
						case "sadist":
							return `我喜欢伤害其他奴隶。`;
						case "masochist":
							return `我喜欢你伤害我。`;
						case "cumslut":
							text.push(`I love`);
							if (V.PC.dick !== 0) {
								text.push(`吸吮你的阴茎${(V.PC.vagina !== -1) ? ` and eating you out` : ``}.`);
							} else {
								text.push(`eating you out.`);
							}

							return text.join(' ');
						case "humiliation":
							return `我喜欢你在公共场合使用我。`;
						case "buttslut":
							return `我喜欢你使用我的屁股。`;
						case "pregnancy":
							if (slave.counter.births > 0) {
								return `我喜欢做你的繁殖者。`;
							} else if (slave.counter.birthsTotal > 0) {
								return `I love being bred.`;
							} else {
								return `我迫不及待想被配种。`;
							}
						case "boobs":
							return `我喜欢你捏我的乳头。`;
						default:
							return `我这么说可能很无聊，${Master}，但我真的很喜欢普通的性爱。`;
					}
				}
			}

			return text.join(' ');
		}

		function sexuality() {
			const text = [];

			if (slave.attrKnown === 1) {
				if (slave.attrXX > 80) {
					text.push(`我喜欢操其他女孩。`);
				} else if (slave.attrXX > 60) {
					text.push(`和别的女孩发生关系感觉很好。`);
				}

				if (slave.attrXY > 80 && V.seeDicks > 0) {
					text.push(`我喜欢和有鸡巴的奴隶共度时光，${Master}。`);
				} else if (slave.attrXY > 60 && V.seeDicks > 0) {
					text.push(`和长着鸡巴的奴隶共度时光真不错，${Master}。`);
				}
			} else {
				text.push(`我希望自己能更了解自己的性取向。`);
			}

			return text.join(' ');
		}

		function favoriteBodyPart() {
			const text = [];

			text.push(`我身体最喜欢的部位`);

			if (slave.fetishKnown === 1) {
				if (slave.sexualFlaw === "neglectful" && slave.fetishStrength > 95) {
					text.push(`这不重要，${Master}。<span class="note">你</span>喜欢我哪一部分？我、我不是说你需要喜欢我！只是你开心的时候，我也很开心。`);
				} else if (slave.sexualFlaw === "malicious" && slave.fetishStrength > 95 && slave.muscles > 30) {
					text.push(`是我的肌肉，我喜欢如何用它们强迫这里的荡妇做我想让她们做的事。当她们在我展示肌肉时尖叫时，每次都让我感到兴奋。`);
				} else if (slave.sexualFlaw === "abusive" && slave.fetishStrength > 95 && slave.muscles > 30) {
					text.push(`是我的肌肉。我喜欢用它们来伤害其他奴隶，${Master}。他们哭泣的样子，他们的泪水，他们的血。我有多久没把一个婊子打得失去知觉了？我迫不及待要在下一个玩具身上发泄一些压力。`);
				} else if (slave.sexualFlaw === "self hating" && slave.fetishStrength > 95) {
					text.push(`是我的血。它如此漂亮而鲜红，当你和其他奴隶<span class="note">真的</span>对我施暴时，流出来的血非常多。我现在非常兴奋，想着你们能对我这肮脏的身体做些什么。`);
				} else if (slave.sexualFlaw === "cum addict" && slave.fetishStrength > 95) {
					if (slave.lips > 40) {
						text.push(`is my`);
						if (slave.lips > 70) {
							text.push(`huge`);
						}
						text.push(`嘴唇，我喜欢每个人都想着骑脸操我，喜欢我的嘴唇裹住他们的阴茎，把那一切都`);
						if (canTaste(slave)) {
							text.push(`yummy`);
						} else {
							text.push(`warm`);
						}
						text.push(`在肚子里射精。哦！我也喜欢我的肚子，当它被宝宝的汁液填满时那种温暖、晃动的感觉。这真是——对不起，${Master}。我想我的嘴在流口水。请给我一点时间平复一下自己。`);
					} else if (V.PC.dick !== 0) {
						text.push(`是我的肚子${(slave.vagina > -1) ? ` — and my womb` : ``}！当我前后都被精液灌满时，那种晃荡的感觉让我兴奋得难以置信。有时我会想，如果我只是一只鼓胀的${woman}精液气球，无助地被精液一次又一次地灌满——对不起，${Master}。我又在说怪话了，对吧？`);
					} else {
						text.push(`是我的嘴，我喜欢——喜欢吃阴道的感觉，${Master}。我喜欢舔你的阴道。尤其是当它被填满了`);
						if (canTaste(slave)) {
							text.push(`yummy`);
						} else {
							text.push(`warm`);
						}
						text.push(`cum。也许你可以让我很快舔你的阴道吃精液？`);
					}
				} else if (slave.sexualFlaw === "attention whore" && slave.fetishStrength > 95) {
					text.push(`是我的整个 ${slave.skin} 身体，以及我身上最能让我看起来像个彻底的荡妇的部分。`);
				} else if (slave.sexualFlaw === "anal addict" && slave.fetishStrength > 95) {
					if (slave.anus > 3) {
						text.push(`是我的张开的肛门。它被<span class="note">如此</span>地彻底地操弄和美丽。我几乎记不起肛门疼痛是什么感觉了，但想到现在我们可以往里面放的各种东西，让我感到非常兴奋。`);
					} else if (slave.anus > 2) {
						text.push(`是我的屁穴——我什么都能承受！它比我那……<span class="note">好</span>得太多了`);
						if (slave.dick > 0) {
							text.push(`肉棒。`);
						} else {
							text.push(`小穴。`);
						}
						text.push(`它带给我如此多的快感……还有痛苦……还有……抱歉，${Master}，我们刚才说到哪了？哦！对了。`);
					} else if (slave.anus > 1) {
						text.push(`是我的屁股，我喜欢我能接受任何人的阴茎。这比我的 <span class="note">so</span> 好多了`);
						if (slave.dick > 0) {
							text.push(`肉棒。`);
						} else {
							text.push(`小穴。`);
						}
						text.push(`它带给我如此多的快感……还有痛苦……还有……抱歉，${Master}，我们刚才说到哪了？哦！对了。`);
					} else if (slave.anus === 1) {
						text.push(`是我的小紧屁股，我喜欢感觉它被撑开接受fuck。它比我的<span class="note">so</span>好太多了`);
						if (slave.dick > 0) {
							text.push(`肉棒。`);
						} else {
							text.push(`小穴。`);
						}
						text.push(`它带给我如此多的快感……还有痛苦……还有……抱歉，${Master}，我们刚才说到哪了？哦！对了。`);
					} else if (slave.anus === 0) {
						text.push(`是我的小处女屁股。我迫不及待想第一次从后面 fucking 你——不知道会不会疼。`);
					}
				} else if (slave.sexualFlaw === "breeder" && slave.fetishStrength > 95) {
					if (slave.bellyPreg >= 600000) {
						text.push(`是……嗯……我们那不可能怀孕的肚子，当然了。我们喜欢被生命填满到如此程度，以至于我们现在比${woman}更像是个宝宝。而且我们的肚子让我们的性感怀孕的身体紧紧压在地板上，动弹不得！光是想到那饱满的子宫里挤满了黏腻的胚胎，那些湿漉漉的羊水不断从我们紧绷的阴道中溢出，我们就忍不住全身颤抖，双腿痉挛，整个人都浸在滚烫的淫欲中。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你培育我们，${Master}！我们的子宫任你受孕。`);
						}
						text.push(`什么？哦，我在想我自己和我的`);
						if (slave.pregType >= 2 || slave.broodmother >= 1) {
							text.push(`babies`);
						} else {
							text.push(`baby`);
						}
						text.push(`又变回一个人了，不是吗？对不起，${Master}。只是当我的子宫在各方面都远比我庞大时，真的很难记住。`);
					} else if (slave.bellyPreg >= 300000) {
						text.push(`是……呃……当然是我们巨大的孕肚。我们喜欢感受子宫因生命而膨胀。现在动起来好难！光是想想我们就兴奋得不行。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你培育我们，${Master}！我们的子宫任你受孕。`);
						}
						text.push(`什么？哦，我在想我自己和我的`);
						if (slave.pregType >= 2 || slave.broodmother >= 1) {
							text.push(`babies`);
						} else {
							text.push(`baby`);
						}
						text.push(`又变回一个人了，不是吗？对不起，${Master}。只是当我的子宫在各方面都远比我庞大时，真的很难记住。`);
					} else if (slave.bellyPreg >= 15000) {
						text.push(`是……呃……当然是我们隆起的孕肚。我们喜欢感受子宫因孕育生命而胀大。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你培育我们，${Master}！我们的子宫任你受孕。`);
						}
						text.push(`什么？哦，我在想我自己和我的`);
						if (slave.pregType >= 2 || slave.broodmother >= 1) {
							text.push(`babies`);
						} else {
							text.push(`baby`);
						}
						text.push(`又变回一个人了，不是吗？对不起，${Master}。只是当我的子宫在各方面都远比我庞大时，真的很难记住。`);
					} else if (slave.bellyPreg >= 100) {
						text.push(`是……呃……当然是我们的孕肚了。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你培育我们，${Master}！我们的子宫任你受孕。`);
						}
						text.push(`什么？哦，我在想我自己和我的`);
						if (slave.pregType >= 2) {
							text.push(`babies`);
						} else {
							text.push(`baby`);
						}
						text.push(`又变回一个人了，不是吗？对不起，${Master}。只是当我的子宫在各方面都远比我庞大时，真的很难记住。`);
					} else if (slave.pregKnown === 1) {
						text.push(`是我的肚子，既然它已经`);
						if (slave.pregType >= 2) {
							text.push(`the babies`);
						} else {
							text.push(`a baby`);
						}
						text.push(`在里面不断长大。光是想到肚子越来越大，我就浑身发颤。真希望我们能一直不停地往我身体里灌满宝宝。`);
						if (slave.pregSource === SID.PC) {
							text.push(`谢谢你让我怀上了，${Master}！`);
						}
					} else if (slave.dick > 0 && slave.balls > 4) {
						text.push(`是我这用于配种的大睾丸。我只想永远让其他奴隶怀上孩子。`);
					} else if (slave.dick > 0 && slave.balls > 0) {
						text.push(`是我的阴茎。我只是想永远地让其他奴隶怀孕。`);
					} else if (slave.weight > 95) {
						text.push(`是我大大的肚子。想想我们能把它撑大来怀多少个孩子！不，真的。拜托，${Master}。想想看。`);
					} else if (slave.weight > 10) {
						text.push(`是我丰满柔软的肚子。想想我们能把它撑大来怀多少个孩子！不，真的。拜托，${Master}。想想看。`);
					} else if (slave.counter.birthsTotal > 10 && isFertile(slave, true)) {
						text.push(`是我的子宫。它生过那么多孩子。现在感觉好悲伤、好空虚。我真希望我们能一直让它塞满孩子。`);
					} else if (isFertile(slave, true)) {
						text.push(`是我的子宫。它准备好了，${Master}。它现在感觉好悲伤、好空虚。我真的希望我们能一直让它塞满宝宝。`);
					} else {
						text.push(`是我的紧致小腹，我喜欢想象如果怀孕它会怎样隆起。我……我真的希望我们能让我怀上孩子，${Master}。`);
					}
					if (slave.geneticQuirks.superfetation === 2 && slave.womb.length > 0 && slave.pregKnown === 1) {
						if (slave.intelligence + slave.intelligenceImplant > 15) {
							if (slave.belly < (slave.pregAdaptation * 1750)) {
								if (V.PC.dick !== 0) {
									text.push(`你知道，${Master}，如果你愿意利用我的状况，我想这里还能再怀一两个宝宝……`);
								} else {
									text.push(`你知道，如果你愿意的话，我觉得这里还能再怀上几个孩子……`);
								}
							} else {
								text.push(`哦 ${Master}，我觉得又到了那个糟糕的时刻，为了大家我不得不让一个鸡蛋浪费掉。我希望事情不必如此，我真希望能继续不断地怀孕生下更多的孩子。`);
							}
						} else {
							if (V.PC.dick !== 0) {
								text.push(`你知道吗，${Master}，我觉得我能感觉到深处那种酥麻……你知道的，那种让我更加受孕的酥麻感……你不觉得我体内还需要再怀一个孩子吗？`);
							} else {
								text.push(`我觉得是时候了，实际上……哦对，当然是时候运用我的天赋，让我体内孕育更多宝宝了。`);
							}
						}
					}
				} else if (slave.sexualFlaw === "breast growth" && slave.fetishStrength > 95) {
					if (slave.boobs > 10000) {
						text.push(`是我的巨乳，${Master}。有时候，我觉得我在<span class="note">am</span>我的乳房。我是说，它们比我的其他部分更像我本人，对吧？字面上来说，它们比我的身体其他部分都大，而唯一让我更开心的事情就是它们变得<span class="note">更大</span>。`);
					} else if (slave.boobs > 2000) {
						text.push(`是我的大胸，${Master}。有时候，我觉得我<span class="note">就是</span>我的大胸。我是说，它们比‘我’的其他部分更像是我，对吧？这么大，这么美，还这么沉……抱歉，${Master}，我们刚才说到哪了？哦，对了！`);
					} else if (slave.nipples === "fuckable") {
						text.push(`当然是我的乳头阴蒂。当它们被虐待时，感觉非常热，我总是试图想出新方法用它们来取悦你。`);
					} else if (slave.lactation > 0) {
						text.push(`当然是我的乳白色乳头。尤其是当你一段时间不碰它们时，我的乳房会变得又大又饱满。`);
					} else if (slave.nipples === "huge" || slave.nipples === "puffy") {
						text.push(`这是我的大乳头，就像在胸部有阴蒂一样。我唯一的愿望是它们能再大一些。`);
					} else if (slave.boobs > 700) {
						text.push(`是我的硕大乳房。我喜欢它们紧紧缠绕住阴茎的感觉，那种被挤压、被填满的快感让我欲罢不能，它们是我世界的核心。有时候，我觉得我<span class="note">am</span>我的乳房。我的意思是，它们比‘我’的其他部分更像我，更真实，更属于我，对吧？`);
					} else {
						text.push(`当然是我的乳房，它们如此美丽，是世界的中心。`);
					}
				} else if (slave.energy > 95) {
					text.push(`是——是——我决定不了！`);
					if (slave.vagina > -1) {
						text.push(`我当然喜欢我的阴道。`);
						if (slave.clit > 0) {
							text.push(`让另一个奴隶吸吮我的大阴蒂是不可思议的。`);
						}
						text.push(`但是`);
					} else {
						text.push(`Of course`);
					}
					if (slave.anus > 1) {
						text.push(`让大鸡巴插进我的屁股里非常有趣。`);
					} else if (slave.anus > 0) {
						text.push(`在紧绷的肛门中插入阴茎非常有趣`);
					} else {
						text.push(`我爱我的小处女屁眼，但我等不及第一次被操屁股了。`);
					}
					if (slave.dick > 3) {
						text.push(`当我从后面被肛交时，我的大阴茎会摆动，这感觉很棒。`);
					} else if (slave.dick > 1) {
						text.push(`当我从背后被肛交时，我的阴茎会四处晃动，这很棒。`);
					} else if (slave.dick > 0) {
						text.push(`我那小小的母狗阴茎适合鼓励人们骚扰我的肛门。`);
					}
					if (slave.nipples === "fuckable") {
						text.push(`我喜欢我可被插入的乳头，感觉就像我在胸前有两个阴道。`);
					} else if (slave.nipples === "huge" || slave.nipples === "puffy") {
						text.push(`我爱我的大乳头，就像胸部有阴蒂一样。`);
					}
					if (slave.lactation > 0) {
						text.push(`能够哺乳真的很性感，我总是想在之后或在哺乳时进行性行为。`);
					}
					if (slave.boobs > 2000) {
						text.push(`我的巨大乳房很棒，就像一个我想去强奸的广告。`);
					} else if (slave.boobs > 700) {
						text.push(`我喜欢炫耀我的大乳房。`);
					}
					if (slave.lips > 40) {
						text.push(`忘不了我这双吸屌的嘴唇，真不知道没有它们我该怎么办。`);
					} else {
						text.push(`不能忘了我的嘴唇和舌头，用它们让人高潮也很有趣。`);
					}
				} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60) {
					text.push(`是我裸露的${slave.skin}肌肤，我喜欢你把我浑身上下看个遍再占有我时的感觉。`);
				} else if (slave.fetish === "dom" && slave.fetishStrength > 60 && slave.muscles > 30) {
					text.push(`是我的肌肉，我喜欢强壮的感觉，强迫另一个奴隶。`);
				} else if (slave.fetish === "sadist" && slave.fetishStrength > 60 && slave.muscles > 30) {
					text.push(`是我的肌肉，我喜欢强壮的感觉，强迫另一个奴隶。`);
				} else if (slave.fetish === "masochist" && slave.fetishStrength > 60) {
					text.push(`是${slave.skin}我的${slave.skin}皮肤，我喜欢它出现淤青时的样子。`);
				} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60) {
					if (slave.lips > 40) {
						text.push(`is my`);
						if (slave.lips > 70) {
							text.push(`huge`);
						}
						text.push(`嘴唇，我喜欢大家都想操我的脸。`);
					} else if (V.PC.dick !== 0) {
						text.push(`是我的嘴，我喜欢吸吮阴茎并喝下所有精液的感觉。`);
					} else {
						text.push(`是我的嘴，我喜欢吃阴蒂的感觉。`);
					}
				} else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) {
					text.push(`是我的整个 ${slave.skin}身体，我喜欢当大家盯着我看我被性交时的感觉。`);
				} else if (slave.fetish === "buttslut" && slave.fetishStrength > 60) {
					if (slave.anus > 3) {
						text.push(`是我的大张着的屁股眼，不过我很伤心它现在烂得这么厉害。我几乎记不起肛门疼痛是什么感觉了。`);
					} else if (slave.anus > 2) {
						text.push(`是我的屁眼小穴——我什么都能承受！它基本上已经取代了我的`);
						if (slave.dick > 0) {
							text.push(`cock`);
						} else {
							text.push(`pussy`);
						}
						text.push(`作为我的主要性器官。`);
					} else if (slave.anus > 1) {
						text.push(`是我的屁股，我喜欢我能接受任何人的阴茎。这基本上取代了我的`);
						if (slave.dick > 0) {
							text.push(`cock`);
						} else {
							text.push(`pussy`);
						}
						text.push(`作为我的主要性器官。`);
					} else {
						text.push(`是我的紧小肛门，我喜欢它被撑开以接受一次强奸。它基本上取代了我的`);
						if (slave.dick > 0) {
							text.push(`cock`);
						} else {
							text.push(`pussy`);
						}
						text.push(`作为我的主要性器官。`);
					}
				} else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
					if (slave.bellyPreg >= 600000) {
						text.push(`当然是我那超巨大的孕肚。我喜欢被生命填满到虚弱无力的感觉。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你让我受孕，${Master}！我的子宫是你的，你可以随时让我怀孕。我无法想象还有什么比永远被你繁殖更美好的事情了。`);
						}
					} else if (slave.bellyPreg >= 300000) {
						text.push(`当然是我巨大的孕肚。我喜欢被生命塞得满满的感觉。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你让我受孕，${Master}！我的子宫是你的，你可以随时让我怀孕。我无法想象还有什么比永远被你繁殖更美好的事情了。`);
						}
					} else if (slave.bellyPreg >= 15000) {
						text.push(`当然是我鼓起的孕肚。我喜欢感受子宫因孕育生命而膨胀。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你让我受孕，${Master}！我的子宫是你的，你可以随时让我怀孕。我无法想象还有什么比永远被你繁殖更美好的事情了。`);
						}
					} else if (slave.bellyPreg >= 100) {
						text.push(`当然是我的孕肚。`);
						if (slave.pregSource === SID.PC) {
							text.push(`感谢你培育我， ${Master}！请随时使用我来生宝宝。`);
						}
					} else if (slave.pregKnown === 1) {
						text.push(`是我的肚子，既然它 ${slave.pregType >= 2 ? `the babies` : `a baby`}在里面生长。我迫不及待想看到它开始显怀。`);
						if (slave.pregSource === SID.PC) {
							text.push(`谢谢你让我怀上了，${Master}！`);
						}
					} else if (slave.dick > 0 && slave.balls > 4) {
						text.push(`是我那对硕大的育种睾丸，我总想象着让另一个奴隶怀孕。`);
					} else if (slave.dick > 0 && slave.balls > 0) {
						text.push(`是我的阴茎，我想象着一直用它让另一个奴隶怀孕。`);
					} else if (slave.weight > 95) {
						text.push(`是我大大的肚子，我能想象自己怀孕的样子。`);
					} else if (slave.weight > 10) {
						text.push(`是我软乎乎的肚子，我能想象自己怀孕的样子。`);
					} else if (slave.counter.birthsTotal > 10 && isFertile(slave, true)) {
						text.push(`是我的子宫，它已经孕育了这么多孩子，我迫不及待想再生更多。`);
					} else if (isFertile(slave, true)) {
						text.push(`是我的肥沃阴道，我非常渴望被精液充满。`);
					} else {
						text.push(`是我紧致的小腹，我喜欢想象如果我怀孕了它会怎样隆起。`);
					}
				} else if (slave.fetish === "boobs" && slave.fetishStrength > 60) {
					if (slave.boobs > 2000) {
						text.push(`是我的大胸部，我喜欢它们大得成为关注的中心。`);
					} else if (slave.nipples === "fuckable") {
						text.push(`当然是我的乳头阴蒂。`);
					} else if (slave.lactation > 0) {
						text.push(`当然是我的乳白色乳头。`);
					} else if (slave.nipples === "huge" || slave.nipples === "puffy") {
						text.push(`是我的大乳头，就像是胸部上的阴蒂。`);
					} else if (slave.boobs > 700) {
						text.push(`是我的大乳房，我喜欢它们包裹着阴茎的感觉。`);
					} else {
						text.push(`是我的胸部，当然是。`);
					}
				} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
					if (slave.lips > 70) {
						text.push(`是我丰满的双唇，我喜欢其他女孩为了让我给她们口交而什么都愿意做。`);
					} else if (slave.dick > 1 && slave.balls > 0) {
						text.push(`这是我的阴茎；我仍然喜欢强奸阴道。`);
					} else if (slave.lips > 40) {
						text.push(`是我的亲吻唇，我喜欢和其他女孩亲热时的感觉。`);
					} else {
						text.push(`大概是我的嘴唇吧。这是我让女孩们喜欢我的最好办法。`);
					}
				} else if (slave.attrKnown === 1 && slave.attrXY > 80) {
					if (slave.lips > 70) {
						text.push(`是我肥厚的嘴唇，我喜欢任何有鸡巴的人都想让我口交。`);
					} else if (slave.dick > 1 && slave.balls > 0) {
						text.push(`是我的阴茎。和两个阴茎一起做爱真的很有趣！`);
					} else if (slave.lips > 40) {
						text.push(`是我的亲吻唇，我喜欢任何有阴茎的人看到它们时都想与它们发生性关系。`);
					} else if (slave.vagina > -1) {
						text.push(`是我的小屁股，我喜欢被强壮的阴茎插入。`);
					} else {
						text.push(`大概是我的屁股吧。这是我让男孩们喜欢我的最好办法。`);
					}
				} else {
					text.push(`is my face,`);
					if (slave.face > 10) {
						text.push(`漂亮真好。`);
					} else {
						text.push(`I guess.`);
					}
				}
			} else {
				text.push(`is my face,`);
				if (slave.face > 10) {
					text.push(`漂亮真好。`);
				} else {
					text.push(`I guess.`);
				}
			}

			return text.join(' ');
		}

		function futa() {
			if (slave.pregSource === SID.FUTA && slave.bellyPreg >= 5000 && slave.devotion > 0) {
				return `我妹妹越长越大了；你觉得她以后会像我一样成为乖巧的小扶她吗？`;
			}
		}

		function need() {
			const text = [];

			if (slave.need) {
				const touch = (hasAnyArms(slave)) ? `touch myself,` : `用身体蹭着东西，`;

				if (slave.rules.release.masturbation === 1) {
					text.push(`感谢您让我`);

					if (slave.fetishKnown === 1) {
						if (slave.energy > 95 && !canSee(slave)) {
							text.push(`${touch} ${Master}。幸好我不会因此变得更瞎了。`);
						} else if (slave.energy > 95) {
							text.push(`${touch}${Master}。幸好我不会真的因此瞎掉。`);
						} else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) {
							text.push(`${touch} ${Master}。我喜欢在众目睽睽之下做这件事。`);
						} else if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
							text.push(`${touch} ${Master}。我尽量在母狗被惩罚时靠近，这样我可以一边看着一边手淫。`);
						} else if (slave.fetish === "buttslut" && slave.fetishStrength > 60) {
							text.push(`fuck 我自己的肛门，${Master}。`);
						} else if (slave.fetish === "boobs" && slave.fetishStrength > 60) {
							text.push(`抚慰我的乳房，${Master}。`);
						} else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
							text.push(`${touch} ${Master}.`);

							if (slave.bellyPreg >= 5000) {
								text.push(`我喜欢在自慰时感受自己那大大的怀孕肚子。`);
							} else if (slave.dick > 1 && slave.balls > 0) {
								text.push(`我喜欢想象我的阴茎让所有性感女孩怀孕的情景。`);
							} else {
								text.push(`我喜欢想象自己肚子因怀上宝宝而鼓起时的样子。`);
							}
						} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60) {
							text.push(`${touch} ${Master}.`);

							if (slave.dick > 0 && slave.balls > 0) {
								text.push(`能够喝下自己的精液真的很有趣，`);
							} else if (slave.dietCum === 1 || slave.dietCum === 2 ) {
								text.push(`我喜欢在食物里有精液，吃完后能马上自慰的感觉太满足了。`);
							}
						} else if (slave.attrKnown === 1 && slave.attrXX > 80 && !canSee(slave)) {
							text.push(`${touch} ${Master}。周围全是这些火辣的女孩，幸好我没法因此变得更瞎了。`);
						} else if (slave.attrKnown === 1 && slave.attrXY > 80 && !canSee(slave)) {
							text.push(`${touch} ${Master}。有这么多热乎的阴茎在周围，我很高兴自己已经不能再从它那里得到更多的盲目了。`);
						} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
							text.push(`${touch} ${Master}。周围有这么多火辣的女孩，幸好我不会真的因此失明。`);
						} else if (slave.attrKnown === 1 && slave.attrXY > 80) {
							text.push(`${touch} ${Master}。有这么多热辣的阴茎在周围，我很庆幸自己实际上不会因此失明。`);
						} else {
							text.push(`${touch} ${Master}.`);
						}
					} else {
						text.push(`${touch} ${Master}.`);
					}
				} else if (slave.rules.release.slaves === 1) {
					text.push(`感谢你让`);

					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`me fuck everyone,`);
						} else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) {
							text.push(`其他奴隶与我发生关系，我喜欢在宿舍里做，他们都能看到我。`);
						} else if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
							text.push(`我虐待其他奴隶，`);
						} else if (slave.fetish === "buttslut" && slave.fetishStrength > 60) {
							text.push(`其他的奴隶在操我的肛门，`);
						} else if (slave.fetish === "boobs" && slave.fetishStrength > 60) {
							text.push(`其他奴隶玩弄我的乳房，`);
						} else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
							if (slave.bellyPreg >= 5000) {
								text.push(`其他奴隶轮流与我发生关系，怀孕并被强奸的感觉真是太棒了，`);
							} else if (slave.dick > 1 && slave.balls > 0) {
								text.push(`我操其他奴隶，每当我想象用婴儿填满他们时，我就射得非常厉害，`);
							} else {
								text.push(`其他奴隶与我发生关系，我喜欢想象自己腹部因怀孕而隆起的样子，`);
							}
						} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60) {
							text.push(`其他奴隶用我的嘴射精。`);

							if (slave.dick > 0 && slave.balls > 0) {
								text.push(`能够喝下自己的精液真的很有趣，`);
							} else if (slave.dietCum === 1 || slave.dietCum === 2 ) {
								text.push(`我喜欢在食物里吃到精液，有时还会从朋友那里得到额外的一次射精，`);
							}
						} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
							text.push(`me bone the ladies,`);
						} else {
							text.push(`让我和其他女孩亲热，`);
						}
					} else {
						text.push(`让我和其他女孩亲热，`);
					}

					text.push(`${Master}.`);
				} else if (App.Utils.hasFamilySex(slave)) {
					text.push(`感谢你让`);

					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`me fuck my family,`);
						} else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) {
							text.push(`我的家人会和我发生关系，我喜欢在宿舍里做，这样每个人都能看到我们。`);
						} else if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
							text.push(`me abuse my family,`);
						} else if (slave.fetish === "buttslut" && slave.fetishStrength > 60) {
							text.push(`我的家人操我的肛门，`);
						} else if (slave.fetish === "boobs" && slave.fetishStrength > 60) {
							text.push(`我的家人玩弄我的乳房，`);
						} else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
							if (slave.bellyPreg >= 5000) {
								text.push(`我的家人操我，怀孕和被操是惊人的，`);
							} else if (slave.dick > 1 && slave.balls > 0) {
								text.push(`我操我的家人，每当我想象用婴儿填满他们时，我就射得非常厉害，`);
							} else {
								text.push(`我的家人fuck我，我喜欢想象如果我的肚子因怀孕而隆起会是什么样子，`);
							}
						} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60) {
							text.push(`我的家人用我的嘴射精。`);

							if (slave.dick > 0 && slave.balls > 0) {
								text.push(`能够喝下自己的精液真的很有趣，`);
							} else if (slave.dietCum === 1 || slave.dietCum === 2 ) {
								text.push(`我喜欢在食物里吃到精液，有时还会从亲戚那里得到额外的一次射精，`);
							}
						} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
							text.push(`让我操我家的女人们，`);
						} else {
							text.push(`让我和家族里的其他女孩一起获得快感，`);
						}
					} else {
						text.push(`让我和家族里的其他女孩一起获得快感，`);
					}

					text.push(`${Master}.`);
				} else {
					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`我觉得我要疯了，${Master}，我太饥渴了。`);
						} else if (slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case "submissive":
									text.push(`我好想你，${Master}。我无法停止想着你把我压在身下，然后fuck我。`);
									break;
								case "masochist":
									text.push(`我好想要，${Master}。我止不住地想着你打我那一文不值的屁股。`);
									break;
								case "humiliation":
									text.push(`我太性奋了，${Master}。我忍不住一直想着所有人都在盯着我淫荡的身体。`);
									break;
								case "dom":
									text.push(`我好想你，${Master}。我无法停止想着其他奴隶，想着和他们发生关系的感觉。`);
									break;
								case "sadist":
									text.push(`我好饥渴，${Master}。我满脑子都是其他奴隶，想着伤害她们会是什么感觉。`);
									break;
								case "cumslut":
									text.push(`我太欲火焚身了，${Master}。我忍不住一直盯着`);
									if (V.PC.dick !== 0) {
										text.push(`阴茎和想象它们滑入我的喉咙，不断射精。`);
									} else {
										text.push(`阴蒂和想象她们的分泌物`);
										if (canTaste(slave)) {
											text.push(`品尝。`);
										} else {
											text.push(`feel on my skin.`);
										}
									}
									break;
								case "buttslut":
									text.push(`我好饥渴，${Master}。`);
									if (plugWidth(slave) === 1 && slave.anus > 2) {
										text.push(`我戴着你给我的肛塞，但它太小了……它让我想起被肛交的感觉，但我几乎感觉不到它。它让我发疯。`);
									} else if (
										(plugWidth(slave) === 1 && slave.anus < 3) ||
												(plugWidth(slave) === 2 && slave.anus === 3) ||
												(plugWidth(slave) === 3 && slave.anus >= 4)
									) {
										text.push(`谢谢你的臀部插头。整天让我的屁股充满真的非常有趣。`);
									} else if (
										(plugWidth(slave) === 2 && slave.anus < 3) ||
												(plugWidth(slave) > 2 && slave.anus < 4)
									) {
										text.push(`我喜欢被插屁股，但你让我戴的肛塞太大了。真的很疼。不是那种舒服的疼。`);
									} else {
										text.push(`我的肛门疼得要命，我只想去碰它、按摩它、填满它。`);
									}
									break;
								case "boobs":
									text.push(`我好想你啊，${Master}。我想用乳头去摩擦一切东西。`);
									break;
								case "pregnancy":
									text.push(`我希望我能${touch} ${Master}。我摆脱不了这些关于`);

									if (slave.preg < 30) {
										text.push(`pregnancy`);
									} else {
										text.push(`birth`);
									}

									text.push(`out of my head.`);
									break;
							}
						} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
							text.push(`我好想你，${Master}。我无法停止想着其他奴隶美丽的屁股和胸部，我真的好想和他们发生关系。`);
						} else {
							text.push(`我一直没碰自己，${Master}，就像你说的那样，可我真的好想要。`);
						}
					} else {
						text.push(`我一直没碰自己，${Master}，就像你说的那样，可我真的好想要。`);
					}
				}
			}

			return text.join(' ');
		}

		function favoritePCBodyPart() {
			const text = [];

			if (slave.fetishKnown === 1) {
				if (slave.energy > 95) {
					text.push(`${Spoken(slave, `I love your`)}`);

					if (V.PC.dick !== 0) {
						if (canDoAnal(slave) && canDoVaginal(slave)) {
							if (slave.vagina === 0) {
								if (V.PC.vagina !== -1) {
									text.push(`${Spoken(slave, `body, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我等不及让你进入我体内了，你的小穴真是美味。`)}`);
								} else {
									text.push(`${Spoken(slave, `cock, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我迫不及待想让你进入我体内。`)}`);
								}
							} else {
								if (V.PC.vagina !== -1) {
									text.push(`${Spoken(slave, `body, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我喜欢你的鸡巴插在我的洞里，你的小穴太好吃了。`)}`);
								} else {
									text.push(`${Spoken(slave, `cock, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"I love it inside my holes.`)}`);
								}
							}
						} else {
							if (V.PC.vagina !== -1) {
								text.push(`${Spoken(slave, `body, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我只想要你进入我体内，你的小穴太好吃了。`)}`);
							} else {
								text.push(`${Spoken(slave, `cock, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"I just need you inside me.`)}`);
							}
						}
					} else {
						text.push(`${Spoken(slave, `pussy, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我可以想象你的阴蒂贴着我的舌头。`)}`);
					}
				} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60) {
					if (V.PC.boobs < 300) {
						text.push(`你强壮的手臂按住我时，感觉真好。`);
					} else {
						if (V.PC.boobs >= 1000) {
							text.push(`${Spoken(slave, `你把我按住时，你的乳房压在我背上的重量感觉真好。`)}`);
						} else {
							text.push(`${Spoken(slave, `你把我按住时，你的乳房贴在我背上的感觉真棒。`)}`);
						}
					}
				} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60) {
					if (V.PC.balls !== 0) {
						text.push(`${Spoken(slave, `Your cum is incredible, ${Master}. 如果可以的话，我愿意把每一滴都喝下去。`)}`);
						if (V.PC.scrotum > 0) {
							text.push(`${Spoken(slave, `你的`)}`);

							if (V.PC.balls >= 14) {
								text.push(`${Spoken(slave, `massive`)}`);
							} else if (V.PC.balls >= 9) {
								text.push(`${Spoken(slave, `huge`)}`);
							} else {
								text.push(`${Spoken(slave, `big`)}`);
							}

							text.push(`${Spoken(slave, `balls are amazing; 我想随时都待在你的鸡巴下面亲吻和揉捏`)}`);

							if (canSee(slave)) {
								text.push(`${Spoken(slave, `I see you.`)}`);
							} else {
								text.push(`${Spoken(slave, `I'm near you.`)}`);
							}
						}

						if (V.PC.vagina === 1) {
							text.push(`${Spoken(slave, `哦，我也爱你的爱液！`)}`);
						}
					}
				} else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) {
					if (V.PC.dick !== 0) {
						text.push(`${Spoken(slave, `I love, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"I love your cock, ${Master}.`)}`);

						if (V.PC.vagina !== -1) {
							text.push(`${Spoken(slave, `Um, and your vagina, too.`)}`);
						}
					}
				} else if (slave.fetish === "buttslut" && slave.fetishStrength > 60) {
					if (V.PC.dick !== 0) {
						text.push(`${Spoken(slave, `I love your cock, ${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我${(slave.anus === 0 || !canDoAnal(slave)) ? `'d` : ``} love it in my backdoor.`)}`);
					}
				} else if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
					if (V.PC.belly >= 10000) {
						text.push(`${Spoken(slave, `You, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"你的肚子又大又美妙，我只想摸一摸它，`)}`);
					} else if (V.PC.belly >= 5000) {
						text.push(`${Spoken(slave, `You, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `“你的肚子真可爱，`)}`);
					} else if (V.PC.boobs >= 300) {
						text.push(`${Spoken(slave, `You, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"你有非常漂亮的乳房，`)}`);
					} else if (V.PC.dick !== 0 && V.PC.scrotum > 0) {
						text.push(`${Spoken(slave, `You, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"你的蛋蛋真不错，`)}`);
					} else if (V.PC.dick !== 0) {
						text.push(`${Spoken(slave, `You, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"你有很棒的鸡巴，`)}`);
					} else {
						text.push(`${Spoken(slave, `You, um."`)} ${He} looks down, hesitating. ${Spoken(slave, `“你会是个很棒的母亲，`)}`);
					}
					text.push(`${Spoken(slave, `${Master}.`)}`);
				} else if (slave.fetish === "boobs" && slave.fetishStrength > 60) {
					if (V.PC.boobs >= 1400) {
						text.push(`${Spoken(slave, `你的乳房巨大，${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"我只想把脸埋进她们中间。`)}`);
					} else if (V.PC.boobs >= 1200) {
						text.push(`${Spoken(slave, `你的乳房巨大，${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"I love them.`)}`);
					} else if (V.PC.boobs >= 1000) {
						text.push(`${Spoken(slave, `你的乳房又大又漂亮，${Master}，`)} ${he} ${say}s eagerly. ${Spoken(slave, `"I love them.`)}`);
					} else if (V.PC.boobs >= 800) {
						text.push(`${Spoken(slave, `你的乳房令人难以置信，${Master},"`)} ${he} ${say}s eagerly. ${Spoken(slave, `"I love them.`)}`);
					} else if (V.PC.boobs >= 300) {
						text.push(`${Spoken(slave, `你的胸部真可爱，${Master}，"`)} ${he} ${say}s eagerly. ${Spoken(slave, `“我只是想捏捏它们。`)}`);
					}
				} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
					if (V.PC.boobs >= 300) {
						text.push(`${Spoken(slave, `You're, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"你真的很性感，${Master}。`)}`);
					}
				} else if (slave.attrKnown === 1 && slave.attrXY > 80) {
					if (V.PC.dick !== 0) {
						text.push(`${Spoken(slave, `Your, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"你的鸡巴真的很热，${Master}。`)}`);
					}
				} else {
					text.push(`${Spoken(slave, `You're, uh."`)} ${He} looks down, hesitating. ${Spoken(slave, `"You're really`)}`);

					if (V.PC.title === 1) {
						text.push(`${Spoken(slave, `handsome,`)}`);
					} else {
						text.push(`${Spoken(slave, `pretty,`)}`);
					}

					text.push(`${Spoken(slave, `${Master}.`)}`);
				}
			}

			return text.join(' ');
		}

		function fantasies() {
			const text = [];

			if (slave.dick > 0) {
				if (slave.balls === 0) {
					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`${Spoken(slave, `我喜欢被阉割。"`)} ${He} giggles. ${Spoken(slave, `"我不需要硬起来也能被fuck！`)}`);
						} else if (slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case "submissive":
									text.push(`${Spoken(slave, `我不介意被阉割。我喜欢属于底层。`)}`);
									break;
								case "masochist":
									text.push(`${Spoken(slave, `被阉割了，"${he}颤抖着，"有时会疼。让人想伤害你。我喜欢这样。`)}`);
									break;
								case "humiliation":
									text.push(`${Spoken(slave, `我不介意被剪掉。" ${He} 颤抖着。"所有人都知道！太羞人了。`)}`);
									break;
								case "dom":
									text.push(`${Spoken(slave, `我有时会想念自己的睾丸。没有它们，想要占据主导更难。`)}`);
									break;
								case "sadist":
									text.push(`${Spoken(slave, `我有时会想念自己的睾丸。我仍然幻想着强奸其他女孩。`)}`);
									break;
								case "pregnancy":
									text.push(`${Spoken(slave, `我有时会想念我的睾丸。我仍然幻想着让其他姑娘怀孕。`)}`);
									break;
								case "cumslut":
									text.push(`${Spoken(slave, `没有我的睾丸，我几乎无法射精。我怀念，你知道的，用我的嘴来清理自己。`)}`);
									break;
								case "buttslut":
									text.push(`${Spoken(slave, `我真的很喜欢被夹住。我觉得这样没那么分心，你懂的，不会老想着我的屁眼。`)}`);

									if (slave.prostate > 0) {
										text.push(`${Spoken(slave, `而且我仍然有我的前列腺，这才是最重要的。`)}`);
									}
									break;
								case "boobs":
									text.push(`${Spoken(slave, `我不介意被夹住。在那和我的胸部之间，我觉得自己像一个可爱的小奴隶${girl}。`)}`);
									break;
							}
						} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
							text.push(`${Spoken(slave, `我有时会想念自己的睾丸。我仍然幻想着和其他女孩做爱。`)}`);
						} else {
							if (slave.devotion > 75) {
								text.push(`${Spoken(slave, `我喜欢做您被阉割的奴隶 ${girl}，${Master}。`)}`);
							} else {
								text.push(`${Spoken(slave, `说实话，${Master}，我有时确实怀念有睾丸的日子。`)}`);
							}
						}
					} else {
						if (slave.devotion > 75) {
							text.push(`${Spoken(slave, `我喜欢做您被阉割的奴隶 ${girl}，${Master}。`)}`);
						} else {
							text.push(`${Spoken(slave, `说实话，${Master}，我有时确实怀念有睾丸的日子。`)}`);
						}
					}
				} else if (slave.hormoneBalance >= 200) {
					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`${Spoken(slave, `我有时希望自己还能硬起来。"`)} ${He} looks pensive. ${Spoken(slave, `“其实，我并不太在意，被操也不错。”`)}`);
						} else if (slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case "submissive":
									text.push(`${Spoken(slave, `我不介意荷尔蒙让我保持柔软。反正我喜欢被强奸。`)}`);
									break;
								case "masochist":
									text.push(`${Spoken(slave, `我不介意激素让我保持柔软。我觉得这会促使人们按我应得的方式对待我。`)}`);
									break;
								case "humiliation":
									text.push(`${Spoken(slave, `我不介意阳痿。" ${He} 颤抖着。"所有人都知道！太羞人了。`)}`);
									break;
								case "dom":
									text.push(`${Spoken(slave, `我真希望激素没有让我无法勃起。浑身发软的时候很难保持主导地位。`)}`);
									break;
								case "sadist":
									text.push(`${Spoken(slave, `我真希望激素没有阻止我勃起。我仍然幻想着强奸别的女孩。`)}`);
									break;
								case "cumslut":
									text.push(`${Spoken(slave, `在这些荷尔蒙的作用下，我射得少多了。我怀念，你知道的，用我的嘴来清理自己。`)}`);
									break;
								case "buttslut":
									text.push(`${Spoken(slave, `我不介意激素让我硬不起来。反正我更喜欢被上。”${He}转过身，撅起${his}的屁股。“插屁眼。`)}`);
									break;
								case "boobs":
									text.push(`${Spoken(slave, `我不介意荷尔蒙让我保持柔软。再加上我的胸部，我觉得自己就像一个可爱的奴隶女孩。`)}`);
									break;
								case "pregnancy":
									text.push(`${Spoken(slave, `我希望激素没有阻止我勃起。我仍然幻想着让其他女孩怀孕。`)}`);
									break;
							}
						} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
							text.push(`${Spoken(slave, `我真希望激素没有阻止我勃起。我仍然幻想着和别的女孩上床。`)}`);
						} else {
							if (slave.devotion > 75) {
								text.push(`${Spoken(slave, `我爱你，${Master}，所以如果你想要我这样，我不介意我用的激素让我保持柔软。`)}`);
							} else {
								text.push(`${Spoken(slave, `我有时希望我服用的荷尔蒙能让我变得坚硬。`)}`);
							}
						}
					} else {
						if (slave.devotion > 75) {
							text.push(`${Spoken(slave, `我爱你，${Master}，所以如果你想要我这样，我不介意我用的激素让我保持柔软。`)}`);
						} else {
							text.push(`${Spoken(slave, `我有时希望我服用的荷尔蒙能让我变得坚硬。`)}`);
						}
					}
				}
			} else if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
				if (slave.fetishKnown === 1) {
					if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我幻想自己的肚子因为怀孕而变得沉重，而我唯一的愿望就是你永远不要让我的卵子浪费掉。`)}`);
					}
				}
			} else if (slave.mpreg === 1) {
				if (slave.fetishKnown === 1) {
					if (slave.fetish === "pregnancy" && slave.fetishStrength > 0) {
						text.push(`${Spoken(slave, `我会幻想自己的肚子因怀孕而变得沉重，真高兴你让我能够怀孕！`)}`);

						if (slave.contraceptives === 1 && slave.pregKnown === 0) {
							text.push(`${Spoken(slave, `要是有人在我们开始做之前忘了给我避孕药就好了……`)}`);
						}
					}
				}
			} else if (slave.contraceptives === 1 && slave.pregKnown === 0) {
				if (slave.fetishKnown === 1) {
					if (slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我幻想自己的肚子因怀孕而变得沉重，但我知道只要我还在避孕，这就不会发生。`)}`);
					}
				}
			}

			return text.join(' ');
		}

		function hormones() {
			if (Math.abs(slave.hormoneBalance) >= 200) {
				if (slave.physicalAge > 35) {
					if (slave.devotion > 50) {
						if (slave.energy > 40) {
							return `${Spoken(slave, `在所有这些荷尔蒙的影响下，我几乎又要重新经历青春期了。以我的年龄来说，这有点令人惊讶。" ${He} 带着暗示的微笑说道。"我会尽力像一个青少年一样行事，${Master}。`)}`;
						}
					}
				}
			}
		}

		function curatives() {
			if (slave.curatives > 1 || slave.inflationType === "curative") {
				if (slave.inflationType === "curative") {
					if (slave.health.condition < 0) {
						return `${Spoken(slave, `我感觉不太好，但我几乎能感觉到药物在修复我，尽管肚子有点不舒服。谢谢你，${Master}。`)}`;
					} else if (slave.physicalAge > 35) {
						return `${Spoken(slave, `我几乎能感觉到治疗药物在起作用。它们让我感觉自己像个年轻、怀孕的${girl}！谢谢你，${Master}。`)}`;
					} else {
						return `${Spoken(slave, `我几乎能感觉到治疗药剂在起作用。它们真是不可思议，尽管肚子有点不舒服。谢谢你，${Master}。`)}`;
					}
				} else {
					if (slave.health.condition < 0) {
						return `${Spoken(slave, `我感觉不太好，但我几乎能感觉到治疗剂正在修复我。谢谢你，${Master}。`)}`;
					} else if (slave.physicalAge > 35) {
						return `${Spoken(slave, `我几乎能感觉到疗效在起作用。它们让我感觉自己如此年轻！谢谢你，${Master}。`)}`;
					} else {
						return `${Spoken(slave, `我几乎能感觉到治疗药物起效了。它们相当了不起。谢谢你，${Master}。`)}`;
					}
				}
			}
		}

		function inflation() {
			const text = [];

			if (slave.inflationType === "aphrodisiac") {
				text.push(`${Spoken(slave, `这个肚子好烫！我感觉好热……你一定要fuck我${Master}！我需要一个 dick 插进我里面，请你！`)}`);
			}

			if (slave.inflationType === "tightener") {
				text.push(`${Spoken(slave, `我几乎能感觉到我的屁股变紧了。太棒了，我很快就能像新的一样。谢谢你，${Master}。`)}`);
			}

			if (slave.inflation > 0) {
				let fluid;

				if (SlaveStatsChecker.checkForLisp(slave)) {
					fluid = lispReplace(slave.inflationType);
				} else {
					fluid = slave.inflationType;
				}

				if (slave.behavioralFlaw === "gluttonous" && ["food", "milk"].includes(fluid) && [1, 3].includes(slave.inflationMethod) && slave.fetish === "humiliation" && slave.fetishStrength > 60) {
					if (slave.bellyFluid >= 10000) {
						text.push(`${Spoken(slave, `我的肚子有点疼，但值得让大家都知道我是个多么可耻、贪婪的猪。`)}`);
					} else if (slave.bellyFluid >= 5000) {
						text.push(`${Spoken(slave, `我简直不敢相信我能把${fluid}吃个痛快，还能炫耀一番！谢谢你，${Master}。`)}`);
					} else if (slave.bellyFluid >= 2000) {
						text.push(`${Spoken(slave, `这个${fluid}很美味，但要是你的小猪肚子更大、让人盯着看，岂不更火辣？`)}`);
					}
				} else if (slave.behavioralFlaw === "gluttonous" && ["food", "milk"].includes(fluid) && [1, 3].includes(slave.inflationMethod)) {
					if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `这个${fluid}太好吃了，我的肚子撑得好舒服……我真希望自己能真的吃到撑破。`)}`);
					} else if (slave.bellyFluid >= 10000) {
						text.push(`${Spoken(slave, `我的肚子有点疼，但大吃特吃的感觉真好……`)}`);
					} else if (slave.bellyFluid >= 5000) {
						text.push(`${Spoken(slave, `真不敢相信我能这样把自己塞得满满的！谢谢你，${Master}。`)}`);
					} else if (slave.bellyFluid >= 2000) {
						text.push(`${Spoken(slave, `谢谢你让我享用这么多美味的${fluid}，${Master}。`)}`);
					}
				} else if (slave.sexualFlaw === "cum addict" && fluid === "cum" && [1, 3].includes(slave.inflationMethod)) {
					if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我满得痛，${Master}。我想这就是天堂的感觉……`)}`);
					} else if (slave.bellyFluid >= 10000) {
						text.push(`${Spoken(slave, `有点疼，但我觉得被满满的热而美味的精液充满时，自己是如此完整。`)}`);
					} else if (slave.bellyFluid >= 5000) {
						text.push(`${Spoken(slave, `能够一直喝到这么多美妙的热精，就像梦想成真一样，${Master}。`)}`);
					} else if (slave.bellyFluid >= 2000) {
						text.push(`${Spoken(slave, `谢谢你让我享受到这么多美味的精液，${Master}。`)}`);
					}
				} else if (slave.sexualFlaw === "cum addict" && fluid === "cum" && slave.inflationMethod === 2) {
					if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `感觉我体内充满了精液，${Master}。即使尝不到，也很美妙。`)}`);
					} else if (slave.bellyFluid >= 10000) {
						text.push(`${Spoken(slave, `有点疼，但我觉得自己充满了精液，感觉如此完整。我只希望我能尝到它……`)}`);
					} else if (slave.bellyFluid >= 5000) {
						text.push(`${Spoken(slave, `我喜欢充满热精的感觉，${Master}。如果我能尝到它，我会更开心。`)}`);
					} else if (slave.bellyFluid >= 2000) {
						text.push(`${Spoken(slave, `这 cum 在我体内暖暖的，${Master}，我还想再来一些。也许下次我可以喝掉它……`)}`);
					}
				} else if (slave.fetish === "humiliation" && slave.fetishStrength > 60) {
					if (slave.bellyFluid >= 2000) {
						text.push(`${Spoken(slave, `这鼓胀的肚子太不体面了……`)}`);
						if (slave.bellyFluid >= 10000) {
							text.push(`${Spoken(slave, `有点疼，但是`)}`);
						}
						text.push(`${Spoken(slave, `我喜欢人们盯着它看的样子。`)}`);
					}
				} else {
					if (slave.bellyFluid >= 10000 && slave.fetish === "masochist" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我的肠子都被撑满了，${Master}，疼得真舒服……`)}`);
					} else if (slave.bellyFluid >= 10000) {
						text.push(`${Spoken(slave, `我感觉真的很满，我可以让那 ${fluid} out now?`)}`);
					} else if (slave.bellyFluid >= 5000) {
						text.push(`${Spoken(slave, `我感觉好满，能让我把 ${fluid} out now?`)}`);
					} else if (slave.bellyFluid >= 2000) {
						text.push(`${Spoken(slave, `我感觉很不舒服，现在可以放出${fluid}吗？`)}`);
					}
				}
			}

			return text.join(' ');
		}

		function diet() {
			const text = [];

			switch (slave.diet) {
				case "fertility":
					text.push(`${Spoken(slave, `我的肚子有种刺痒感，尤其是想到鸡巴的时候，但这很正常，对吧？`)}`);

					if (V.PC.dick > 0) {
						text.push(`${Spoken(slave, `哦！现在开始了！我敢打赌我们都知道原因……`)}`);
					}
					break;
				case "cum production":
					text.push(`${Spoken(slave, `我最近的量变多了。那饮食一定对我有影响。`)}`);
					break;
				case "cleansing":
					text.push(`${Spoken(slave, `我感觉非常好，${Master}，节食一定起作用了。`)}`);

					if (canTaste(slave)) {
						text.push(`${Spoken(slave, `不过味道真的很难吃……`)}`);
					}
					break;
			}
			if (slave.geneMods.livestock === 1) {
				text.push(`Ah! You heard my stomach rumble just now, didn't you? I've been so hungry lately, I'm not sure why.`);
				if (canGetPregnant(slave, true)) {
					text.push(`Am I pregnant?`);
				}
			}

			return text.join(' ');
		}

		function drugs() {
			const text = [];

			switch (slave.drugs) {
				case "intensive penis enhancement":
				case "intensive clitoris enhancement":
					if (slave.dick > 0) {
						if (slave.balls === 0) {
							text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}, but it's still so soft. I guess it'll just flop around more when I get buttfucked.`)}`);
						} else if (slave.fetishKnown === 1) {
							if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. I can just imagine pushing it into some poor struggling girl's asshole.`)}`);
							} else if (slave.fetish === "dom" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. 我能想象把它塞进某个小骚货的脸里。`)}`);
							} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. 我能想象把它插进一个温暖湿润的屄里。`)}`);
							} else {
								text.push(`${Spoken(slave, `我几乎能感觉到我的鸡巴在变大, ${Master}. It's kind of uncomfortable.`)}`);
							}
						} else {
							text.push(`${Spoken(slave, `我几乎能感觉到我的鸡巴在变大, ${Master}. It's kind of uncomfortable.`)}`);
						}
					} else {
						if (slave.fetishKnown === 1) {
							if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my clit growing, ${Master}. 我完全能想象把它推进某个可怜挣扎的女孩的屁眼里。`)}`);
							} else if (slave.fetish === "dom" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my clit growing, ${Master}. 我能想象把它塞进某个小骚货的脸里。`)}`);
							} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
								text.push(`${Spoken(slave, `I can feel my clit growing, ${Master}. 我能想象把它插进一个温暖湿润的屄里。`)}`);
							} else {
								text.push(`${Spoken(slave, `我几乎能感觉到我的阴蒂在变大, ${Master}. It's kind of uncomfortable.`)}`);
							}
						} else {
							text.push(`${Spoken(slave, `我几乎能感觉到我的阴蒂在变大, ${Master}. It's kind of uncomfortable.`)}`);
						}
					}
					break;
				case "hyper penis enhancement":
					if (slave.dick > 0) {
						if (slave.balls === 0) {
							text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}, but it's still so soft. I guess it'll just flop around more when you buttfuck me, until it touches the floor, that is.`)}`);
						} else if (slave.fetishKnown === 1) {
							if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. 我能想象把它塞进某个可怜挣扎的女孩的屁眼里，在里面越胀越大。`)}`);
							} else if (slave.fetish === "dom" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. 我能想象用它把某个可怜的小荡妇按在地板上。`)}`);
							} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. 我能想象把它插进温暖湿润的屄里。`)}`);
							} else {
								text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. It's kind of painful.`)}`);
							}
						} else {
							text.push(`${Spoken(slave, `I can feel my dick growing, ${Master}. It's kind of painful.`)}`);
						}
					} else {
						if (slave.fetishKnown === 1) {
							if (slave.fetish === "sadist" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my clit growing, ${Master}. 我能想象把它塞进某个可怜挣扎的女孩的屁眼里，在里面越胀越大。`)}`);
							} else if (slave.fetish === "dom" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `I can feel my clit growing, ${Master}. 我能想象用它堵住某个荡妇的嘴。`)}`);
							} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
								text.push(`${Spoken(slave, `I can feel my clit growing, ${Master}. 我能想象把它插进温暖湿润的屄里。`)}`);
							} else {
								text.push(`${Spoken(slave, `我几乎能感觉到我的阴蒂在变大, ${Master}. It's kind of painful.`)}`);
							}
						} else {
							text.push(`${Spoken(slave, `我几乎能感觉到我的阴蒂在变大, ${Master}. It's kind of painful.`)}`);
						}
					}
					break;
				case "intensive testicle enhancement":
					text.push(`${Spoken(slave, `My balls feel incredibly full, ${Master}. They're really uncomfortable.`)}`);
					if (
						slave.fetishKnown === 1 &&
							(slave.fetish === "dom" || slave.fetish === "sadist") &&
							slave.fetishStrength > 60
					) {
						text.push(`${Spoken(slave, `但我等不及要强迫某个婊子把全部精液吞下去。`)}`);
					} else if (slave.fetishKnown === 1 && slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我感觉自己光靠一次高潮就能把某个女孩的子宫射满精液。`)}`);
					} else {
						text.push(`${Spoken(slave, `I really need to cum. After we finish talking, would you please, please fuck me so I can cum? I can barely stand it.`)}`);
					}
					break;
				case "hyper testicle enhancement":
					text.push(`${Spoken(slave, `My balls feel so incredibly full, ${Master}. They're really painful.`)}`);
					if (
						slave.fetishKnown === 1 &&
							(slave.fetish === "dom" || slave.fetish === "sadist") &&
							slave.fetishStrength > 60
					) {
						text.push(`${Spoken(slave, `But I can'迫不及待地想把我的精液灌进一个 bitch 里。他们'等我弄完，我会看起来像怀孕了。`)}`);
					} else if (slave.fetishKnown === 1 && slave.fetish === "pregnancy" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我感觉我的精液能让一个女孩所有的卵子都受精。`)}`);
					} else {
						text.push(`${Spoken(slave, `I really need to cum. After I finish, would you please, please fuck me? I can barely stand it.`)}`);
					}
					break;
				case "intensive breast injections":
					if (slave.fetishKnown === 1 && (slave.fetish === "boobs" || slave.energy > 95)) {
						text.push(`${Spoken(slave, `我几乎能感觉到自己的胸部在胀大, ${Master}. 谢谢你给我注射激素，请千万不要停下。`)}`);
					} else {
						text.push(`${Spoken(slave, `我几乎能感觉到自己的胸部在胀大, ${Master}. It's kind of uncomfortable.`)}`);
					}
					break;
				case "hyper breast injections":
					if (slave.fetishKnown === 1) {
						if (slave.fetish === "boobs" || slave.energy > 95) {
							text.push(`${Spoken(slave, `I can feel my boobs swelling, ${Master}. 谢谢你给我注射激素，请千万不要停下。`)}`);
						} else {
							text.push(`${Spoken(slave, `I can feel my boobs swelling, ${Master}. It's kind of painful.`)}`);
						}
					} else {
						text.push(`${Spoken(slave, `I can feel my boobs swelling, ${Master}. It's kind of painful.`)}`);
					}
					break;
				case "intensive butt injections":
					if (slave.fetishKnown === 1 && (slave.fetish === "buttslut" || slave.energy > 95)) {
						text.push(`${Spoken(slave, `我几乎能感觉到自己的臀部在变大, ${Master}. 我迫不及待想感受到一根肉棍滑入我的臀缝之间。`)}`);
					} else {
						text.push(`${Spoken(slave, `我几乎能感觉到自己的臀部在变大, ${Master}. It's kind of uncomfortable.`)}`);
					}
					break;
				case "hyper butt injections":
					if (slave.fetishKnown === 1) {
						if (slave.fetish === "buttslut" || slave.energy > 95) {
							text.push(`${Spoken(slave, `I can feel my butt growing, ${Master}. 我迫不及待想让一根肉棍埋进我的臀缝之间。`)}`);
						} else {
							text.push(`${Spoken(slave, `I can feel my butt growing, ${Master}. It's kind of painful.`)}`);
						}
					} else {
						text.push(`${Spoken(slave, `I can feel my butt growing, ${Master}. It's kind of painful.`)}`);
					}
					break;
				case "lip injections":
					if (slave.fetishKnown === 1 && (slave.fetish === "cumslut" || slave.energy > 95)) {
						text.push(`${Spoken(slave, `我几乎能感觉到自己的嘴唇在发胀, ${Master}. 我迫不及待想把它们包裹住一根肉棒。`)}`);
					} else {
						text.push(`${Spoken(slave, `我几乎能感觉到自己的嘴唇在发胀, ${Master}. It's kind of uncomfortable.`)}`);
					}
					break;
				case "fertility drugs":
					if (fertKnown(slave) && isFertile(slave)) {
						text.push(`${Spoken(slave, `我觉得我需要生个孩子, ${Master}, like right now.`)}`);
						if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case Fetish.SUBMISSIVE:
									text.push(`${Spoken(slave, `我等不及有人把我按住，把我操到怀孕。`)}`);
									break;
								case Fetish.DOM:
									text.push(`${Spoken(slave, `让我想按住一个可爱的小`)}`);
									if (V.seeDicks !== 0) {
										text.push(`${Spoken(slave, `dickslave`)}`);
									} else {
										text.push(`${Spoken(slave, `citizen`)}`);
									}
									text.push(`${Spoken(slave, `and claim their sperm.`)}`);
									break;
								case Fetish.BOOBS:
									text.push(`${Spoken(slave, `大而圆的肚子和一对饱满溢奶的妈妈大奶子，简直是绝配，对吧？`)}`);
									break;
								case Fetish.BUTTSLUT:
									if (slave.mpreg > 0) {
										text.push(`${Spoken(slave, `我还是很难相信我运气这么好，居然能被人从后面搞大肚子！ How about it, ${Master}?`)}`);
									} else {
										text.push(`${Spoken(slave, `可惜我的屁眼没法被搞大肚子。`)}`);
									}
									break;
								case Fetish.CUMSLUT:
									text.push(`${Spoken(slave, `我就是止不住地想着又浓又热又带劲的精液 — more than usual, I mean.`)}`);
									break;
								case Fetish.HUMILIATION:
									text.push(`${Spoken(slave, `我老是幻想着在公共场合被人搞大肚子。`)}`);
									break;
								case Fetish.MASOCHIST:
									text.push(`${Spoken(slave, `被狠狠地强奸，然后怀着一个贱种被扔掉，那该有多他妈刺激。`)}`);
									break;
								case Fetish.SADIST:
									text.push(`${Spoken(slave, `让我想找一对温柔的蛋蛋，然后 <span class="note">squeeze</span> all the cum out into me.`)}`);
									break;
								case Fetish.PREGNANCY:
									text.push(`${Spoken(slave, `我迫不及待想等我的肚子大得能把我压住。`)}`);
									break;
							}
						} else {
							text.push(`${Spoken(slave, `这些会让我怀孕吧？`)}`);
						}
					}
					break;
				case "super fertility drugs":
					if (fertKnown(slave) && isFertile(slave)) {
						text.push(`${Spoken(slave, `My womb feels so full, ${Master}, I need to be fertilized!`)}`);
						if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case Fetish.SUBMISSIVE:
									text.push(`${Spoken(slave, `我迫不及待想被自己孕育生命的肚子压在地板上。`)}`);
									break;
								case Fetish.DOM:
									text.push(`${Spoken(slave, `我迫不及待想让我的肚子变得足够大，大到真的能要求别人来崇拜它。`)}`);
									break;
								case Fetish.BOOBS:
									text.push(`${Spoken(slave, `我迫不及待想让我的奶子胀成我肚子上方的两座喷奶喷泉。`)}`);
									break;
								case Fetish.BUTTSLUT:
									if (slave.mpreg > 0) {
										text.push(`${Spoken(slave, `I can'迫不及待想感受我的屁股被那些婴儿撑开'll be popping out.`)}`);
									} else {
										text.push(`${Spoken(slave, `我不敢相信自己会这么说，但现在我的小穴比我的屁眼更想要鸡巴。`)}`);
									}
									break;
								case Fetish.CUMSLUT:
									text.push(`${Spoken(slave, `我迫不及待想真正挑战自己的极限，看看能有多少精液灌满我的 ${slave.mpreg > 0 ? `ass` : ``}pussy can hold in.`)}`);
									break;
								case Fetish.HUMILIATION:
									text.push(`${Spoken(slave, `我迫不及待想让大家一看到我肚子的尺寸，就立刻知道我是个多么淫荡的骚货。`)}`);
									break;
								case Fetish.MASOCHIST:
									text.push(`${Spoken(slave, `I can almost feel how my belly would stretch and strain around a whole litter of kids... let me taste that pain, ${Master}, please.`)}`);
									break;
								case Fetish.SADIST:
									text.push(`${Spoken(slave, `我迫不及待想试试用肚子的重量把别人压扁。`)}`);
									break;
								case Fetish.PREGNANCY:
									text.push(`${Spoken(slave, `我迫不及待想让肚子胀得和我一样大。`)}`);
									break;
							}
						} else {
							text.push(`${Spoken(slave, `这些会让我怀孕吧？ 就是，怀到那么大的肚子，最后连站都站不起来了？`)}`);
						}
					}
					break;
				case "psychostimulants":
					text.push(`${Spoken(slave, `My thoughts are so sharp ${Master}, 我感觉自己真的变聪明了。`)}`);
					break;
				case "anti-aging cream":
					if (slave.visualAge+20 < slave.actualAge) {
						text.push(`${Spoken(slave, `I look so young, ${Master}, 我几乎认不出自己了。`)}`);
					} else {
						text.push(`${Spoken(slave, `我几乎能感觉到岁月在从我身上褪去, ${Master}.`)}`);
					}
					break;
				case "sag-B-gone":
					if (slave.fetishKnown === 1) {
						if (slave.fetish === "boobs" || slave.energy > 95) {
							text.push(`${Spoken(slave, `I love all the breast massages, but I don't think the cream is doing anything. They look the same as always, not that that means I want you to stop, ${Master}!`)}`);
						} else {
							text.push(`${Spoken(slave, `我觉得你买这种紧致乳霜可能被坑了, ${Master}; 我的胸部没什么不一样的感觉。`)}`);
						}
					} else {
						text.push(`${Spoken(slave, `我觉得你买这种紧致乳霜可能被坑了, ${Master}; 我的胸部没什么不一样的感觉。`)}`);
					}
			}

			return text.join(' ');
		}

		function assignment() {
			const text = [];

			switch (slave.assignment) {
				case Job.WHORE:
				case Job.BROTHEL:
					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`${Spoken(slave, `It's great being a whore. I can't imagine being satisfied doing anything else.`)}`);
						} else if (slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case "submissive":
									text.push(`${Spoken(slave, `It's nice being a whore; 我得到了我应得的对待。`)}`);
									break;
								case "dom":
									text.push(`${Spoken(slave, `当妓女也没什么，有时候有人想被支配。`)}`);
									break;
								case "sadist":
									text.push(`${Spoken(slave, `当妓女也没什么，有时候有人想让我替他们伤害他们的一个奴隶。`)}`);
									break;
								case "masochist":
									text.push(`${Spoken(slave, `It's nice being a whore; I get hurt like I deserve.`)}`);
									break;
								case "cumslut":
									text.push(`${Spoken(slave, `It's great being a whore. If I was still free, I would fantasize about getting to suck this many dicks.`)}`);
									break;
								case "humiliation":
									text.push(`${Spoken(slave, `It's great being a whore; 这种羞耻让我一直欲火焚身。`)}`);
									break;
								case "buttslut":
									text.push(`${Spoken(slave, `It's great being a whore. If I was still free, I would fantasize about taking this much anal.`)}`);
									break;
								case "boobs":
									text.push(`${Spoken(slave, `It's nice being a whore; 有时候客人光玩我的奶子就能玩上好几个小时。`)}`);
									break;
								case "pregnancy":
									if (slave.belly >= 5000) {
										text.push(`${Spoken(slave, `It's nice being a whore; 有时候客人光玩我的肚子就能玩上好几个小时。`)}`);
									} else if (isFertile(slave, true)) {
										text.push(`${Spoken(slave, `它'的伟大的事情是当妓女；我'我就要怀孕了，而我没办法阻止。`)}`);
									} else if (slave.preg > slave.pregData.normalBirth/4) {
										text.push(`${Spoken(slave, `It's great being a pregnant whore; I get to watch my belly swell as I get fucked. Every week it gets a little bigger.`)}`);
									} else if (slave.pregKnown === 1) {
										text.push(`${Spoken(slave, `当妓女也还行，不过等我的肚子大起来就更棒了。`)}`);
									} else if (slave.preg > 0) {
										text.push(`${Spoken(slave, `当妓女也还行，我只是希望自己已经怀上了。`)}`);
									} else {
										text.push(`${Spoken(slave, `当妓女也还行，有时候我可以假装自己能怀孕。`)}`);
									}
							}
						} else if (slave.attrKnown === 1 && slave.attrXY > 60) {
							text.push(`${Spoken(slave, `It's nice being a whore; 我被很多帅哥操。`)}`);
						} else if (slave.attrKnown === 1 && slave.attrXX > 60) {
							text.push(`${Spoken(slave, `It's okay being a whore; 我有时候也会有女客人。`)}`);
						}
					}
					break;
				case Job.PUBLIC:
				case Job.CLUB:
					if (slave.fetishKnown === 1) {
						if (slave.energy > 95) {
							text.push(`${Spoken(slave, `It'当公共婊子真是太棒了。我可以't imagine being satisfied doing anything else.`)}`);
						} else if (slave.fetishStrength > 60) {
							switch (slave.fetish) {
								case "submissive":
									text.push(`${Spoken(slave, `当个公开的荡妇挺好的，我得到了应得的对待。`)}`);
									break;
								case "dom":
									text.push(`${Spoken(slave, `做个公共荡妇也没什么，有时候有人就是想被支配。`)}`);
									break;
								case "sadist":
									text.push(`${Spoken(slave, `当个公共荡妇也没什么，有时候有人想让我替他们伤害他们的某个奴隶。`)}`);
									break;
								case "masochist":
									text.push(`${Spoken(slave, `当个公共婊子挺好的，我受伤是活该的。`)}`);
									break;
								case "cumslut":
									text.push(`${Spoken(slave, `It's great being a public slut. If I was still free, I would fantasize about getting to suck this many dicks.`)}`);
									break;
								case "humiliation":
									text.push(`${Spoken(slave, `做个公共婊子真棒，羞耻感让我欲火焚身。`)}`);
									break;
								case "buttslut":
									text.push(`${Spoken(slave, `It's great being a public slut. If I was still free, I would fantasize about taking this much anal.`)}`);
									break;
								case "boobs":
									text.push(`${Spoken(slave, `做个公共婊子挺好，有时候市民会玩我的奶子好几个小时。`)}`);
									break;
								case "pregnancy":
									if (slave.belly >= 5000) {
										text.push(`${Spoken(slave, `做个公共婊子挺好，有时候市民会玩我的肚子好几个小时。`)}`);
									} else if (isFertile(slave, true)) {
										text.push(`${Spoken(slave, `It's是个公开的妓女，我'我就要怀孕了，而我没办法阻止。`)}`);
									} else if (slave.preg > slave.pregData.normalBirth/4) {
										text.push(`${Spoken(slave, `当个怀孕的公共荡妇真棒，我可以随时炫耀自己的肚子。`)}`);
									} else if (slave.pregKnown === 1) {
										text.push(`${Spoken(slave, `当公共荡妇还不错，但等我的肚子大起来就更棒了。`)}`);
									} else if (slave.preg > 0) {
										text.push(`${Spoken(slave, `当公共荡妇还不错，我只是希望能快点怀上。`)}`);
									} else {
										text.push(`${Spoken(slave, `当公共荡妇还不错，有时我可以假装自己能怀孕。`)}`);
									}
							}
						} else if (slave.attrKnown === 1 && slave.attrXY > 60) {
							text.push(`${Spoken(slave, `当公共荡妇挺好的，很多帅哥都会操我。`)}`);
						} else if (slave.attrKnown === 1 && slave.attrXX > 60) {
							text.push(`${Spoken(slave, `It's okay being a public slut; 我有时会得到女性公民。`)}`);
						}
					}
					break;
				case Job.MILKED:
				case Job.DAIRY:
					if (slave.balls === 0) {
						if (slave.fetishKnown === 1) {
							if (slave.energy > 95) {
								text.push(`${Spoken(slave, `被挤奶的感觉挺不错。`)}`);
							} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `被挤奶的感觉很好，我得到了应得的待遇。`)}`);
							} else if (slave.fetish === "boobs" && slave.fetishStrength > 60) {
								text.push(`${Spoken(slave, `被挤奶的感觉真是太、太美妙了。`)}`);
							} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
								text.push(`${Spoken(slave, `被挤奶的感觉还行，周围全是女孩和乳房。`)}`);
							} else {
								text.push(`${Spoken(slave, `Being milked is hard work.`)}`);
							}
						}
					} else {
						if (slave.fetishKnown === 1) {
							if (slave.fetish === "buttslut" || slave.energy > 95) {
								text.push(`${Spoken(slave, `Getting buttfucked to orgasm whenever I can get hard is a dream come true. Actually, getting buttfucked until I cum`)}`);
								if (slave.prostate > 0) {
									text.push(`${Spoken(slave, `even when I'm soft`)}`);
								}
								text.push(`${Spoken(slave, `is pretty nice too.`)}`);
							} else if (slave.attrKnown === 1 && slave.attrXY > 80) {
								text.push(`${Spoken(slave, `被榨精也无所谓，我喜欢周围全是鸡巴。`)}`);
							} else {
								text.push(`${Spoken(slave, `整天都在射，没想到还挺累的。`)}`);
							}
						}
					}
					break;
				case Job.FARMYARD:
					// TODO: expand this with devotion, trust, etc
					if (V.farmyardShows === 0) {
						text.push(Spoken(slave, `在田里干活很辛苦，${Master}，但我知道我们需要食物才能生存。`));
					} else if (V.farmyardShows === 1) {
						text.push(Spoken(slave, `在田里干活是件苦差事，${Master}，尤其是在${V.seeBestiality ? `fucking animals` : `putting on shows with animals`} for hours on end.`));
					} else if (V.farmyardShows === 2) {
						text.push(Spoken(slave, `我喜欢 ${V.seeBestiality ? `fucking your animals` : `putting on shows with your animals`} is my only job.`));
					}
					break;
				case Job.FUCKTOY:
				case Job.MASTERSUITE:
				case Job.CONCUBINE:
					if (slave.fetishKnown === 1) {
						if (slave.toyHole === "mouth" && (slave.fetish === "cumslut" && slave.fetishStrength > 60 && V.PC.dick !== 0)) {
							text.push(`${Spoken(slave, `I love sucking your cock every`)}`);
							if (V.PC.balls >= 14) {
								text.push(`${Spoken(slave, `天，而且我爱死每一个能崇拜你蛋蛋的机会了; 它们又大又射了那么多精，我只想一辈子亲吻你的蛋蛋、吸吮你的鸡巴，靠你的精液活着。..`)}`);
							} else if (V.PC.balls >= 9) {
								text.push(`${Spoken(slave, `天，我喜欢崇拜你巨大的睾丸。`)}`);
								if (hasAnyArms(slave)) {
									text.push(`${Spoken(slave, `你的蛋蛋大得一个睾丸就能塞满我的手。; 我甚至不用碰自己就能高潮，这样我才能好好服侍你。`)}`);
								} else {
									text.push(`${Spoken(slave, `在你抽插我嘴巴的间隙，感受你的蛋蛋贴在我脸上，对我来说简直是天堂。`)}`);
								}
							} else if (V.PC.balls >= 5) {
								text.push(`${Spoken(slave, `day, and I love pleasuring your big balls too. They're the perfect size to fill my mouth as I suck on them, and I love feeling them tense against my chin when you shoot cum down my throat.`)}`);
							} else if (V.PC.scrotum > 0) {
								text.push(`${Spoken(slave, `天，我也喜欢玩弄你的蛋蛋。`)}`);
							} else {
								text.push(`${Spoken(slave, `day.`)}`);
							}
						} else if (slave.toyHole !== "dick") {
							if (slave.energy > 95 && V.PC.dick !== 0) {
								text.push(`${Spoken(slave, `我喜欢把你的鸡巴当成我唯一的工作${fuckSlavesLength() > 0 ? `, 我也很喜欢和你其他的玩具一起做爱` : ``}.`)}`);
							} else {
								text.push(`${Spoken(slave, `It's nice being your ${girl}.`)}`);
							}
						} else {
							if (slave.energy > 95 && V.PC.vagina !== -1) {
								text.push(`${Spoken(slave, `I love how fucking your`)}`);
								if (V.PC.vagina !== -1) {
									text.push(`${Spoken(slave, `pussy`)}`);
								} else {
									text.push(`${Spoken(slave, `ass`)}`);
								}
								text.push(`${Spoken(slave, `是我唯一的工作，我很高兴你足够信任我，让我射在你体内。`)}`);
							} else {
								text.push(`${Spoken(slave, `我喜欢让你把我的鸡巴当作你的玩具，也很高兴你足够信任我，愿意和我一起高潮。`)}`);
							}
						}
					}
					break;
				case Job.REST:
				case Job.SPA:
					text.push(`${Spoken(slave, `谢谢你让我休息。`)}`);
					break;
				case Job.NURSERY:
					text.push(`${Spoken(slave, `I love taking care of the babies. I hope I get to`)}`);
					if (canSee(slave)) {
						text.push(`${Spoken(slave, `see`)}`);
					} else {
						text.push(`${Spoken(slave, `have`)}`);
					}
					text.push(`${Spoken(slave, `看着他们长大，成为你的好奴隶。`)}`);
					break;
				default:
					text.push(`${Spoken(slave, `做性奴隶是份苦差事。`)}`);
			}

			return text.join(' ');
		}

		function skills() {
			const text = [];

			if ((adjustedPenSkill(slave, true)) >= 100 && canPenetrate(slave)) {
				text.push(`${Spoken(slave, `我真的很自豪自己这么会用鸡巴; 想要它的人这么多，真有点令人意外。`)}`);
			} else if ((slave.skill.oral + slave.skill.anal) >= 120 && slave.vagina === -1) {
				text.push(`${Spoken(slave, `我很为自己的性技巧感到自豪; it's nice to be good at what you do. Without a cunt my poor`)}`);
				if (slave.anus === 0 || !canDoAnal(slave)) {
					text.push(`${Spoken(slave, `mouth just gets so sore after pulling triple duty. I know how to put my butt to use, if you'd let me. It would certainly help alleviate the strain.`)}`);
				} else {
					if (slave.anus > 2) {
						text.push(`${Spoken(slave, `asspussy`)}`);
					} else if (slave.anus === 2) {
						text.push(`${Spoken(slave, `butthole`)}`);
					} else {
						text.push(`${Spoken(slave, `little anus`)}`);
					}
					text.push(`${Spoken(slave, `干两份活，但我受得了。`)}`);
				}
			} else if ((slave.skill.oral + slave.skill.vaginal + slave.skill.anal + adjustedPenSkill(slave, true)) >= 180) {
				text.push(`${Spoken(slave, `我'我为自己的性技巧非常自豪；这'擅长自己所做的事感觉很好。`)}`);
			} else if (slave.skill.whoring >= 100) {
				text.push(`${Spoken(slave, `我真的很为自己的卖淫技巧感到自豪; 卖淫是一份我知道自己能做好的工作。`)}`);
			} else if (slave.skill.entertainment >= 100) {
				text.push(`${Spoken(slave, `I'm really proud of my skills; 我觉得我能让任何人想要我。`)}`);
			} else if (slave.skill.anal >= 100) {
				if (slave.vagina === -1) {
					text.push(`${Spoken(slave, `我真的很为自己的肛交技巧感到自豪; 我承受阴茎的能力不输任何人。`)}`);
				} else {
					text.push(`${Spoken(slave, `我真的很为自己的肛交技巧感到自豪; 有三个可以操的洞真好玩。`)}`);
				}
			} else if (slave.skill.anal <= 30 && slave.anus > 0) {
				text.push(`${Spoken(slave, `真希望我更擅长肛交; 要是我能学会放松，被操屁股就不会那么疼了。`)}`);
			} else if (slave.skill.vaginal <= 30 && slave.vagina > 0) {
				text.push(`${Spoken(slave, `I wish I were better at sex; 有时候我唯一能想到的就是躺在那儿。`)}`);
			} else if (slave.skill.penetrative <= 10 && canPenetrate(slave) && slave.counter.penetrative > 0) {
				text.push(`${Spoken(slave, `I wish I were better at sex; 上次我进去时笨手笨脚的，被大家笑话了。`)}`);
			} else if (slave.skill.oral <= 30) {
				if (slave.counter.oral > 0) {
					text.push(`${Spoken(slave, `我希望自己口交技术能更好; 要是能不那么容易干呕就好了。`)}`);
				} else {
					text.push(`${Spoken(slave, `我希望自己能更懂口交; I feel like I'根本不知道我'一有机会就会做。`)}`);
				}
			}

			return text.join(' ');
		}

		function relationships() {
			const text = [];

			if (slave.relationship > 0) {
				const partner = getSlave(slave.relationshipTarget);
				const {
					He: He2, His: His2,
					he: he2, his: his2, him: him2, daughter: daughter2, mother: mother2,
				} = getPronouns(partner);
				const milf2 = ((V.diversePronouns === 1) && (partner.pronoun === App.Data.Pronouns.Kind.male)) ? `DILF` : `MILF`;

				let partnerName;

				if (partner) {
					if (lisps) {
						partnerName = lispReplace(partner.slaveName);
					} else {
						partnerName = partner.slaveName;
					}
				} else {
					text.push(`${Spoken(slave, `<span class="red">Error, relationshipTarget not found.</span>`)}`);
				}
				if (slave.relationship <= 2) {
					text.push(`${Spoken(slave, `I really like`)}`);
					if (canSee(slave)) {
						text.push(`${Spoken(slave, `seeing`)}`);
					} else {
						text.push(`${Spoken(slave, `hanging out with`)}`);
					}
					text.push(Spoken(slave, `${partnerName}每天，${he2}都是个好朋友。`));
					if (partner.face > 40) {
						text.push(text.pop() + `"`);
						text.push(`${He} blushes. ${Spoken(slave, `"${He2}'s kind of hot, too.`)}`);
					}
				} else if (slave.relationship <= 3) {
					text.push(`${Spoken(slave, `I really like`)}`);
					if (canSee(slave)) {
						text.push(`${Spoken(slave, `seeing`)}`);
					} else {
						text.push(`${Spoken(slave, `hanging out with`)}`);
					}
					text.push(`${Spoken(slave, `${partnerName} every day, ${he2}'s a good friend —" ${He} blushes. "— 即使我们没有在做爱。`)}`);
				} else if (slave.relationship <= 4) {
					text.push(`${Spoken(slave, `I really love ${partnerName}." ${He} blushes. "谢谢你让我们能在一起, ${Master}.`)}`);
				} else {
					text.push(`${Spoken(slave, `I'm so happy with ${partnerName}." ${He} blushes. "Thank you for ${him2}, ${Master}.`)}`);
				}
				if (slave.relationship >= 3) {
					if (slave.mother === partner.ID) {
						text.push(`${Spoken(slave, `"我 — I'm fucking my mother,"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"It's so fucking wrong, but ${he2}'是个如此火辣的熟女，我简直'停不下来。`)}`);
					} else if (slave.father === partner.ID) {
						text.push(`${Spoken(slave, `我 — I'm fucking my father,"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"It's so fucking wrong, but ${he2} 对插入知道得那么多，我停不下来。`)}`);
					} else if (partner.mother === slave.ID) {
						text.push(`${Spoken(slave, `我 — I'm fucking my ${daughter2},"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"It's 太他妈的不对劲了，但${he2}有如此热辣的小身体，我'停不下来。`)}`);
					} else if (partner.father === slave.ID) {
						text.push(`${Spoken(slave, `我 — I'm fucking my ${daughter2},"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"It's so fucking wrong, but ${he2} has such a hot little body. ${He2} looks so much like ${his2} mother, I can't stop.`)}`);
					} else if (areSisters(slave, partner) > 0) {
						const sibling = siblingTerm(slave, partner);
						text.push(`${Spoken(slave, `我 — I'm fucking my ${sibling},"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"它'的如此他妈的错误，但${he2}'s so hot, I can't stop.`)}`);
					} else if (areCousins(slave, partner)) {
						text.push(`${Spoken(slave, `我 — I'm fucking my cousin,"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"它'的如此他妈的错误，但${he2}'s so hot, I can't stop.`)}`);
					} else if (isAunt(slave, partner)) {
						const aunt = relativeTerm(slave, partner);
						text.push(`${Spoken(slave, `我 — I'm fucking my ${aunt},"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"它'的如此他妈的错误，但${he2}'s so hot, I can't stop.`)}`);
					} else if (isAunt(partner, slave)) {
						const niece = relativeTerm(slave, partner);
						text.push(`${Spoken(slave, `我 — I'm fucking my ${niece},"`)} ${he} 脱口而出，脸更红了。 ${Spoken(slave, `"It's 太他妈的不对劲了，但${he2}有如此热辣的小身体，我'停不下来。`)}`);
					} else if ((slave.actualAge + 14) < partner.actualAge) {
						text.push(`${Spoken(slave, `${He2}'s old enough to be my ${mother2}."`)} ${He} 低下头，脸又红了一些。 ${Spoken(slave, `"But I'm lucky, ${he2}'s such a hot ${milf2}.`)}`);
					} else if ((slave.actualAge - 14) > partner.actualAge) {
						text.push(`${Spoken(slave, `${He2}'s young enough to be my ${daughter2}."`)} ${He} 低下头，脸又红了一些。 ${Spoken(slave, `"But I love ${his2} hot young body.`)}`);
					}
					if ((slave.actualAge - 5) > partner.actualAge && partner.actualAge < 13) {
						text.push(`${Spoken(slave, `${He2}'有时候当然很幼稚，但是 ${he2} has so much energy!`)}`);
					} else if ((slave.actualAge - 5) > partner.actualAge && partner.actualAge < 20) {
						text.push(`${Spoken(slave, `${He2}'有时有点不成熟，但和青少年做爱真是太棒了，值得。`)}`);
					}
					if (hasAnyProstheticLimbs(partner)) {
						const sex = getLimbCount(partner, 103);
						const beauty = getLimbCount(partner, 104);
						const combat = getLimbCount(partner, 105);
						if (sex > 0 && beauty > 0 && combat > 0) {
							text.push(`${Spoken(slave, `${His2} P-Limbs 确实看起来很酷，我喜欢它们能变得多强壮 ${him2} but they scare me a little, sometimes. Though of course ${he2} 我们在一起时会禁用武器。"`)} ${He} giggles. ${Spoken(slave, `"${He2} 有振动手指，所以那太棒了。`)}`);
						} else if (sex > 0 && beauty > 0) {
							text.push(`${Spoken(slave, `I really like ${his2} P-Limbs. They're very pretty, but kind of cold. That's just how ${he2} 是。"`)} ${He} giggles. ${Spoken(slave, `" ${He2} has vibe fingers. So that's awesome.`)}`);
						} else if (beauty > 0 && combat > 0) {
							text.push(`${Spoken(slave, `${His2} P-Limbs 确实看起来很酷，我喜欢它们能变得多强壮 ${him2} but they scare me a little, sometimes. Though of course ${he2} 我们在一起时会禁用武器。`)}`);
						} else if (sex > 0 && combat > 0) {
							text.push(`${Spoken(slave, `${His2} P-Limbs do scare me a little, sometimes. Though of course ${he2} 我们在一起时会禁用武器。"`)} ${He} giggles. ${Spoken(slave, `"${He2} has vibe fingers. So that's awesome.`)}`);
						} else if (sex > 0) {
							text.push(`${Spoken(slave, `And, um."`)} ${He} giggles. ${Spoken(slave, `"${He2} has vibe fingers. So that's awesome.`)}`);
						} else if (beauty > 0) {
							text.push(`${Spoken(slave, `I really like ${his2} P-Limbs. They'很漂亮，但有点冷淡。那's just how ${he2} 是。`)}`);
						} else if (combat > 0) {
							text.push(`${Spoken(slave, `${His2} P-Limbs do scare me a little, sometimes. Though of course ${he2} 我们在一起时会禁用武器。"`)} ${He} giggles. ${Spoken(slave, `"Though I did get ${him2} to extend ${his2} 刀刃一次，这样我就能亲吻它们讨个好运。`)}`);
						} else {
							text.push(`${Spoken(slave, `I really do like ${his2} P-Limbs. They're a little awkward, and kind of cold, but that's just how ${he2} 是。`)}`);
						}
					} else if (getLimbCount(partner, 0) > 0) {
						text.push(`${Spoken(slave, `${He2}'是个截肢者，当然，这有点令人难过。`)}`);
					}
				}
			} else if (slave.relationship === -3) {
				if (slave.devotion+slave.trust >= 175) {
					text.push(`${Spoken(slave, `Of course, I'm your ${wife}, ${Master}."`)} ${He} laughs. ${Spoken(slave, `"不算是传统的婚姻生活，但我会尽力帮助重新定义它。`)}`);
				} else if (slave.devotion < -20 && slave.trust > 20) {
					text.push(`${Spoken(slave, `Of course, I'm your ${wife}, ${Master}." `)} ${He} sighs. ${Spoken(slave, `"Any other questions?`)}`);
				} else if (slave.devotion < -20) {
					text.push(`${Spoken(slave, `I'm your ${wife},`)}`);

					if (slave.rudeTitle === 1) {
						text.push(`${Spoken(slave, `${PoliteRudeTitle(slave)},"`)}`);
					} else {
						text.push(`${Spoken(slave, `${Master},"`)}`);
					}

					text.push(`${he} ${say}s, ${his} voice wavering. ${Spoken(slave, `"Please let me go...`)}`);
				} else {
					text.push(`${Spoken(slave, `Of course, I'm your ${wife}, ${Master},"`)} ${he} ${say}s. ${Spoken(slave, `"其实没那么糟，我开始喜欢上了。`)}`);
				}
			} else if (slave.relationship === -2) {
				text.push(`${Spoken(slave, `我和其他一些奴隶是好朋友,"`)}`);

				if (!canTalk(slave)) {
					text.push(`${he} gestures`);
				} else {
					text.push(`${he} mutters`);
				}

				text.push(`hesitantly, looking suddenly embarrassed. ${Spoken(slave, `"I really like you, though, ${Master}. Like, <span class="note">like</span> you, like you."`)} ${He} clears ${his} throat`);

				if (!canTalk(slave)) {
					text.push(`silently and pointlessly`);
				} else {
					text.push(`nervously`);
				}

				text.push(`然后赶紧转向更安全的话题。 ${Spoken(slave, `"Yeah.`)}`);
			} else if (slave.relationship === -1) {
				text.push(`${Spoken(slave, `As far as relationships go, ${Master},"`)} ${he} laughs, ${Spoken(slave, `"I'm such a fucking slut. It's so liberating, not having to worry about any of that crap anymore.`)}`);
			}

			return text.join(' ');
		}

		function FS() {
			const text = [];

			if (FutureSocieties.HighestDecoration() >= 60) {
				if (slave.devotion > 75) {
					text.push(`${Spoken(slave, `我会尽我所能支持你对未来的愿景。`)}`);
				} else if (slave.devotion > 50) {
					text.push(`${Spoken(slave, `我尽力支持你对未来的愿景。`)}`);
				} else {
					text.push(`${Spoken(slave, `我努力顺应你对未来的愿景。`)}`);
				}

				if (V.arcologies[0].FSRomanRevivalist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `The new Rome is fascinating, ${Master}. 我很高兴能成为其中一员。`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `我为成为新罗马的奴隶而感到自豪。`)}`);
					} else {
						text.push(`${Spoken(slave, `在新罗马当奴隶有点可怕, ${Master}. 我有时会听到奴隶们打架。`)}`);
					}
				}
				if (V.arcologies[0].FSNeoImperialist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `这个新帝国很奇怪，但也很迷人, ${Master}. 我感觉自己正在参与创造历史。`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `我自豪能为您的帝国效力, ${Master}.`)}`);
					} else {
						text.push(`${Spoken(slave, `我对这个新帝国不太了解, ${Master}... 成为财产是一回事，但成为农奴完全是另一回事。`)}`);
					}
				}
				if (V.arcologies[0].FSAztecRevivalist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `The new Aztec Empire is enthralling, ${Master}. 我'我惊讶于人们竟如此轻易地投身于牺牲与放荡，当他们're offered.`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `我自豪能侍奉诸神的旨意和您。`)}`);
					} else {
						text.push(`${Spoken(slave, `Please, don't sacrifice me ${Master}, I'll do anything.`)}`);
					}
				}
				if (V.arcologies[0].FSEgyptianRevivalist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `This new Egypt is fascinating, ${Master}. 我很高兴能成为其中一员。`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `我自豪能成为新法老的奴隶。`)}`);
					} else {
						text.push(`${Spoken(slave, `Being a slave in this new Egypt is a little reassuring. Some of the other slaves say they used to use slaves for great things, anyway.`)}`);
					}
				}
				if (V.arcologies[0].FSAntebellumRevivalist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `南方是个奇怪的地方，但也很迷人, ${Master}. 像你这样的奴隶主，当年真的是社会上最重要的人吗？`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `I am proud to serve Dixie, ${Master}.`)}`);
					} else {
						text.push(`${Spoken(slave, `我对旧南方了解不多, ${Master}, 但他们不是对女士很尊重吗？`)}`);
					}
				}
				if (V.arcologies[0].FSChattelReligionist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `有意思，看着一种新信仰能多快扎根。`)}`);
					} else if (slave.fetishKnown === 1 && slave.fetish === "masochist" && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我 — I always thought pain was good for me. It'有人这样告诉你真好，它's true at last.`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `我'我为自己是奴隶而自豪，因为那's what's right for me.`)}`);
					} else {
						text.push(`${Spoken(slave, `有时我对新信仰心存疑虑，但我尽力不去理会。`)}`);
					}
				}
				if (V.arcologies[0].FSIntellectualDependency >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 10) {
						text.push(`${Spoken(slave, `我只希望能分享事物的简单之处。`)}`);
					} else if (slave.intelligence+slave.intelligenceImplant <= -50) {
						text.push(`${Spoken(slave, `不用再自己思考，真是太好了。`)}`);
					} else if (slave.energy > 50) {
						text.push(`${Spoken(slave, `我很高兴这种文化鼓励做一个好色的小骚货。`)}`);
					} else {
						text.push(`${Spoken(slave, `我在这里觉得格格不入，但我会试着放松下来，别想太多。`)}`);
					}
				}
				if (V.arcologies[0].FSDegradationist >= 10) {
					if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60) {
						text.push(`${Spoken(slave, `我 — 我一直知道自己是个没用的贱货，所以很容易接受被贬低。`)}`);
					} else if (slave.devotion > 20) {
						text.push(`${Spoken(slave, `I'm your worthless little degraded fuckpuppet, ${Master}.`)}`);
					} else {
						text.push(`${Spoken(slave, `I'm trying to accept the degradation, ${Master}.`)}`);
					}
				}
				if (V.arcologies[0].FSSlaveProfessionalism >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 100) {
						text.push(`${Spoken(slave, `I'm so glad that I can be of such service to you. I never thought slavery could be so intellectually stimulating, I expected so much less.`)}`);
					} else if (slave.intelligence+slave.intelligenceImplant > 10) {
						text.push(`${Spoken(slave, `这里有时挺难熬的，但至少能让我保持头脑敏锐。`)}`);
					} else {
						text.push(`${Spoken(slave, `I kind of hate it here, ${Master}. Everything's so complicated and people always laugh at me when I need help. You don't think I'm stupid too, do you?`)}`);
					}
				}
				if (V.arcologies[0].FSAssetExpansionist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `我'最近一直在留意所有显露出来的身体不适；它's certainly novel.`)}`);
					} else if (slave.energy > 95) {
						text.push(`${Spoken(slave, `非常感谢你支持这个新的T&A expansion culture, ${Master}. It's like you made it just for me. So much eye candy!`)}`);
					} else if (slave.boobs > 1000) {
						text.push(`${Spoken(slave, `有点奇怪，待在一个这些奶子不会让我显得特别的地方。`)}`);
					} else {
						text.push(`${Spoken(slave, `不过我有点担心，我的奶子不够大，配合不了这种新的扩张文化。`)}`);
					}
				}
				if (V.arcologies[0].FSTransformationFetishist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `我在观察美的标准如何变化的过程中，学到了很多关于男人的事。`)}`);
					} else if (slave.energy > 95) {
						text.push(`${Spoken(slave, `这座生态建筑现在简直像个胸大无脑女人的天堂了, ${Master}. It's so hot`)}`);
					} else {
						text.push(`${Spoken(slave, `I like getting hotter, ${Master}, 但所有手术还是有点吓人。`)}`);
					}
				}
				if (V.arcologies[0].FSGenderRadicalist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `我想，一个任何人都能成为奴隶的地方，迟早会把任何一个奴隶都当成女孩对待，这也是不可避免的。`)}`);
					} else if (slave.attrKnown === 1 && slave.attrXY > 80) {
						text.push(`${Spoken(slave, `我真的很喜欢你鼓励奴隶制把注意力放在鸡巴上。"`)} ${He} giggles. ${Spoken(slave, `"I like cocks!`)}`);
					} else if (slave.dick > 0) {
						text.push(`${Spoken(slave, `It isn'做奴隶${girl}从来都不容易，但它'在一个把这当成正常事的地方，感觉还挺好的。`)}`);
					} else {
						text.push(`${Spoken(slave, `在一个谁都有可能成为奴隶的地方当奴隶，感觉还不错，你懂的。`)}`);
					}
				}
				if (V.arcologies[0].FSGenderFundamentalist >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `在一个以奴隶制为核心的新文化中，强化传统价值观竟然如此容易，我不该感到惊讶。`)}`);
					} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
						text.push(`${Spoken(slave, `我真的很喜欢你鼓励奴隶制以女孩为中心。"`)} ${He} giggles. ${Spoken(slave, `"I like girls!`)}`);
					} else if (slave.dick > 0) {
						text.push(`${Spoken(slave, `I know I'我并不完全符合你对未来的构想，但我'会尽力做个乖女孩。`)}`);
					} else {
						text.push(`${Spoken(slave, `我很欣慰自己能符合你对奴隶制未来的构想。`)}`);
					}
				}
				if (V.arcologies[0].FSRepopulationFocus >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `我真心希望我们能这样拯救人类。`)}`);
					} else if (slave.fetishKnown === 1 && slave.fetish === "pregnancy") {
						text.push(`${Spoken(slave, `我真的很喜欢你鼓励女孩们怀孕的做法。"`)} ${He} giggles. ${Spoken(slave, `"我真的很喜欢大大的孕肚！`)}`);
					} else if (slave.preg > slave.pregData.normalBirth/4) {
						text.push(`${Spoken(slave, `I'm relieved I fit into your vision of the future. I hope I can give you lots of healthy children.`)}`);
					} else {
						text.push(`${Spoken(slave, `I know I'我并不完全符合你对未来的构想，但我'll do my best to be a good ${girl}.`)}`);
					}
				}
				if (V.arcologies[0].FSRestart >= 10) {
					if (slave.intelligence+slave.intelligenceImplant > 50) {
						text.push(`${Spoken(slave, `我真心希望我们能这样拯救人类。`)}`);
					} else if (slave.preg < 0 || slave.ovaries === 0) {
						text.push(`${Spoken(slave, `我很欣慰自己能符合你对未来的设想。`)}`);
					} else {
						text.push(`${Spoken(slave, `我知道自己并不完全符合你对未来的设想，但我会尽力做一个好的 ${girl}.`)}`);
					}
				}
				if (V.arcologies[0].FSPhysicalIdealist >= 10) {
					if (slave.muscles <= 5) {
						text.push(`${Spoken(slave, `我知道自己并不完全符合你对未来的设想，但我'我会尽我所能服务每一位's built.`)}`);
					} else {
						text.push(`${Spoken(slave, `我很欣慰自己能符合你对人类身体未来的设想。`)}`);
					}
				}
				if (V.arcologies[0].FSHedonisticDecadence >= 10) {
					if (slave.weight < 10 && slave.behavioralFlaw === "anorexic") {
						text.push(`${Spoken(slave, `I want to keep food down for you, but I can't. I'm sorry, I just can't get fat for anyone.`)}`);
					} else if (slave.weight < 10) {
						text.push(`${Spoken(slave, `I know I'我并不完全符合你对未来的构想，但我'我会尽我所能多吃一些，为你变得更胖。`)}`);
					} else {
						text.push(`${Spoken(slave, `我'我很欣慰自己能符合你对人类身体未来的构想。我现在能再吃点东西吗？我'm hungry.`)}`);
					}
				}
				if (V.arcologies[0].FSPetiteAdmiration >= 10) {
					if (!heightPass(slave)) {
						if (V.arcologies[0].FSPetiteAdmirationLaw === 0) {
							text.push(`${Spoken(slave, `我知道自己因为身高而在所有奴隶中显得很出格，但我会尽力为我的主人们好好利用这一点。`)}`);
						} else {
							text.push(`${Spoken(slave, `我知道我太高了，在这里算不上有魅力，但我发誓我会更加努力地跟上。`)}`);
						}
					} else {
						text.push(`${Spoken(slave, `I'我很高兴能和其他所有奴隶融为一体。这's a relief to not be singled out for my height.`)}`);
					}
				}
				if (V.arcologies[0].FSStatuesqueGlorification >= 10) {
					if (!heightPass(slave)) {
						if (V.arcologies[0].FSStatuesqueGlorificationLaw === 0) {
							text.push(`${Spoken(slave, `我知道我太矮了，不会有人在意我，但我仍然会尽最大努力跟上我的主人们。`)}`);
						} else {
							text.push(`${Spoken(slave, `我知道我太矮了，在这里算不上有吸引力，但我发誓我会尽力达到标准。`)}`);
						}
					} else {
						text.push(`${Spoken(slave, `I'm glad I fit in with everyone. It's a relief to not be mocked for being short.`)}`);
					}
				}
				if (V.arcologies[0].FSSubjugationist >= 10) {
					if (slave.race === V.arcologies[0].FSSubjugationistRace) {
						text.push(`${Spoken(slave, `I know that as ${addA(V.arcologies[0].FSSubjugationistRace)} 作为奴隶，服侍就是我的本分。`)}`);
					} else {
						text.push(`${Spoken(slave, `since I'我不是${addA(V.arcologies[0].FSSubjugationistRace)}的奴隶，我'我有点担心我不符合你对未来的设想。`)}`);
					}
				}
				if (V.arcologies[0].FSSupremacist >= 10) {
					if (slave.race !== V.arcologies[0].FSSupremacistRace) {
						text.push(`${Spoken(slave, `我知道，服侍我的……才是我的本分 ${V.arcologies[0].FSSupremacistRace} betters.`)}`);
					} else {
						text.push(`${Spoken(slave, `I know that ${V.arcologies[0].FSSupremacistRace} 现在奴隶很稀少，所以我会尽力为……争光 ${V.arcologies[0].FSSupremacistRace} 种族。`)}`);
					}
				}
				if (V.arcologies[0].FSPaternalist >= 10) {
					text.push(`${Spoken(slave, `I'm so lucky to be a slave here. The future looks better all the time.`)}`);
				}
				if (V.arcologies[0].FSBodyPurist >= 10) {
					if (slave.boobsImplant > 0) {
						text.push(`${Spoken(slave, `我知道我不完全符合你对未来的设想，因为我的胸部又丑又是假的。`)}`);
					} else {
						text.push(`${Spoken(slave, `我很庆幸我的胸部在这里不需要植入假体。`)}`);
					}
				}
				if (V.arcologies[0].FSSlimnessEnthusiast >= 10) {
					if (slave.weight > 30) {
						text.push(`${Spoken(slave, `I know I'm an ugly fat slut. I wish I were slim.`)}`);
					} else if (slave.belly >= 1500 && FutureSocieties.isActive('FSRepopulationFocus') && V.propOutcome === 0 && slave.breedingMark === 0) {
						text.push(`${Spoken(slave, `I know I'm 一个丑陋肥胖的妓女。我希望我的肚子't so big.`)}`);
					} else if (slave.butt > 3) {
						text.push(`${Spoken(slave, `I know I'm an ugly, fat-assed slut. I wish it was smaller.`)}`);
					} else if (slave.boobs > 500) {
						text.push(`${Spoken(slave, `I know I'm an ugly, big-boobed slut. I wish my chest was smaller.`)}`);
					} else {
						text.push(`${Spoken(slave, `它'真好，住在一个我不'不需要大胸也能漂亮。`)}`);
					}
				}
				if (V.arcologies[0].FSMaturityPreferentialist >= 10) {
					if (slave.actualAge < 30) {
						text.push(`${Spoken(slave, `I know I'm just a young bitch. I try to be good to my elders.`)}`);
					} else {
						text.push(`${Spoken(slave, `住在一个懂得欣赏年长女士的地方，真好。`)}`);
					}
				}
				if (V.arcologies[0].FSYouthPreferentialist >= 10) {
					if (slave.actualAge < 30) {
						text.push(`${Spoken(slave, `在这里年轻真好。`)}`);
					} else {
						text.push(`${Spoken(slave, `I know I'm just an old bitch. I try to serve younger and better slaves well.`)}`);
					}
				}
				if (V.arcologies[0].FSPastoralist >= 10) {
					if (slave.lactation > 0 && slave.balls > 0) {
						text.push(`${Spoken(slave, `我会尽我所能，为这座大穹顶城市多产奶、多产精。`)}`);
					} else if (slave.lactation > 0) {
						text.push(`${Spoken(slave, `我会尽我所能，为这座大穹顶城市多产奶。`)}`);
					} else if (slave.dick > 0 && slave.balls > 0) {
						text.push(`${Spoken(slave, `我会尽我所能，为这座大穹顶城市多产精。`)}`);
					} else {
						text.push(`${Spoken(slave, `我希望我能为生态建筑产奶。`)}`);
					}
				}
			}

			return text.join(' ');
		}

		function devotion() {
			const text = [];

			if (slave.devotion > 75) {
				if (slave.tankBaby > 0 || isParentP(slave, V.PC) || (areSisters(slave, V.PC) && slave.actualAge <= V.PC.actualAge) || slave.weekAcquired + slave.actualAge*52 + slave.birthWeek === 0) {
					text.push(`${Spoken(slave, `I've known you my whole life, ${Master}, I can'真想不出有哪次你不't there for me.`)}`);
				} else if ((areSisters(slave, V.PC) && slave.actualAge > V.PC.actualAge) || isParentP(V.PC, slave)) {
					text.push(`${Spoken(slave, `你'是我的亲爱的 ${Master}。我'从你出生起我就认识你了，无论发生什么，我都会一直守护着你。`)}`);
				} else if (slave.weekAcquired === 0 && V.week > 104) {
					text.push(`${Spoken(slave, `我觉得我好像认识你一辈子了, ${Master}, 我愿意跟随你到天涯海角。`)}`);
				} else if ((V.week - slave.weekAcquired) > 104) {
					text.push(`${Spoken(slave, `我觉得我对你相当了解, ${Master}.`)}`);
				}
			}

			return text.join(' ');
		}
	}

	function aftermath() {
		const text = [];

		text.push(`${Spoken(slave, `So, ${Master},"`)} ${he} concludes,`);

		if (slave.fetishKnown === 1) {
			if (slave.fetishStrength > 60) {
				switch (slave.fetish) {
					case "submissive":
						text.push(`${Spoken(slave, `"Can I serve you somehow?"`)}`);
						break;
					case "dom":
						text.push(`${Spoken(slave, `"我能帮你按住一个婊子吗？"`)}`);
						break;
					case "sadist":
						text.push(`${Spoken(slave, `"我能帮你打一个婊子的屁股吗？"`)}`);
						break;
					case "masochist":
						text.push(`${Spoken(slave, `"我现在能做你的疼痛奴隶了吗？"`)}`);
						break;
					case "cumslut":
						text.push(`${Spoken(slave, `"Can I blow you now?"`)}`);
						break;
					case "humiliation":
						text.push(`${Spoken(slave, `"Can I be humiliated now?"`)}`);
						break;
					case "boobs":
						text.push(`${Spoken(slave, `"我现在能给你乳交了吗？"`)}`);
						break;
					case "buttslut":
						text.push(`${Spoken(slave, `"我现在能做你的肛门肉套了吗？"`)}`);
						break;
					case "pregnancy":
						if (slave.dick > 0 && slave.balls > 0) {
							text.push(`${Spoken(slave, `"你有没有想让她怀上的奴隶？"`)}`);
						} else if (slave.preg > -2 && slave.ovaries > 0) {
							if (slave.pregKnown === 1) {
								text.push(`${Spoken(slave, `"能再往我怀孕的屄里灌点精液吗？"`)}`);
							} else {
								if (V.PC.dick) {
									text.push(`${Spoken(slave, `"Can you breed me now?"`)}`);
								} else {
									text.push(`${Spoken(slave, `"Can I be bred?"`)}`);
								}
							}
						} else {
							text.push(`${Spoken(slave, `"有没有怀孕的奴隶，可以让我，呃，陪一陪？"`)}`);
						}
						break;
					default:
						text.push(`${Spoken(slave, `"Can I serve you somehow?"`)}`);
				}
			} else if (slave.energy > 95) {
				text.push(`${Spoken(slave, `"Please fuck me. Please."`)}`);
			} else if (slave.attrKnown === 1 && slave.attrXX > 80) {
				text.push(`${Spoken(slave, `"我能在这儿等着，让下一个奴隶给我口交吗？"`)}`);
			} else if (slave.attrKnown === 1 && slave.attrXY > 80) {
				text.push(`${Spoken(slave, `"我能在这儿等着，给下一个吸屌吗？"`)}`);
			} else {
				text.push(`${Spoken(slave, `"Can I serve you somehow?"`)}`);
			}
		} else {
			text.push(`${Spoken(slave, `"Can I serve you somehow?"`)}`);
		}

		return text.join(' ');
	}
};
