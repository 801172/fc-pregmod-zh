/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fSuckle = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	seX(slave, "mammary", V.PC, "oral");
	let mood;
	if (V.PC.pregMood === 0 || V.PC.preg < 28) {
		mood = 0;
	} else if (V.PC.pregMood === 1) {
		mood = 1;
	} else if (V.PC.pregMood === 2) {
		mood = 2;
	}

	// still needed: breast implant support, nipple piercing support

	r.push(`你`);
	if (mood === 2) {
		r.push(`demand`);
	} else {
		r.push(`beckon`);
	}
	r.push(`${slave.slaveName} to`);
	if (!hasAnyLegs(slave)) {
		r.push(`让另一个奴隶把${him}放在你附近的地板上。`);
	} else if (tooBigBreasts(slave)) {
		r.push(`让另一个奴隶帮忙帮${him}托住${his}的胸部，这样${he}就可以坐在地板上，靠近你。`);
	} else if (tooBigBelly(slave)) {
		r.push(`让另一名奴隶帮${him}抬起${his}的肚子，好让${he}能在你身旁的地板上坐下。`);
	} else if (tooBigButt(slave)) {
		r.push(`让另一个奴隶帮 ${him} 托起 ${his} 的臀瓣，好让 ${he} 能坐到离你很近的地板上。`);
	} else if (tooBigDick(slave)) {
		r.push(`让另一个奴隶帮助${him}抬起${his}的阴茎，这样${he}就可以坐在地板上，靠近你。`);
	} else if (tooBigBalls(slave)) {
		r.push(`让另一名奴隶帮${him}托起${his}的睾丸，好让${he}能坐在你附近的地板上。`);
	} else if (tooFatSlave(slave)) {
		r.push(`让另一个奴隶扶${him}起来，好让${he}能坐在靠近你的地板上。`);
	} else {
		r.push(`在地板上紧挨着你坐下。`);
	}

	if (canMove(slave)) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} 想都没想就照做了。`);
		} else if (slave.devotion > 20 && slave.trust > 20) {
			r.push(`${He} complies,`);
			if (mood === 2) {
				r.push(`完全清楚你想要什么。`);
			} else {
				r.push(`对你为${him}制定的计划满怀期待，兴奋不已。`);
			}
		} else if (slave.trust < -20) {
			r.push(`${He} hurriedly complies,`);
			if (mood === 2) {
				r.push(`对你举止的突然转变感到恐惧。`);
			} else {
				r.push(`知道违抗的后果。`);
			}
		} else if (slave.devotion < -20) {
			if (mood === 2) {
				r.push(`${He} 被你的语气镇住了，知道不服从可能会给 ${him} 带来更糟的后果；${he} 不再多生事端，乖乖服从。`);
			} else {
				r.push(`${He}不情愿地照做了，不明白你的意图，但知道${his}若违抗会有更糟的事等着。`);
			}
		} else {
			if (mood === 2) {
				r.push(`${He}对你的突然严厉语气有些害怕，但还是坚定了${himself}，准备接受你对${him}想施加的任何惩罚。`);
			} else {
				r.push(`尽管有些犹豫，${he}还是毫无异议地服从了。`);
			}
		}
	} else {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}毫不在意，任由${he}被小心地摆好姿势供你使用。`);
		} else if (slave.devotion > 20 && slave.trust > 20) {
			r.push(`尽管 ${he} 对此没有自主权，`);
			if (mood === 2) {
				r.push(`${he} 对你突然的咄咄逼人姿态有些困惑。`);
			} else {
				r.push(`${he}明显因期待你的下一步行动而兴奋不已，同时${he}被扶着摆好姿势。`);
			}
		} else if (slave.trust < -20) {
			if (mood === 2) {
				r.push(`${He} 知道最好不要挣扎，因为 ${he} 正被帮助摆好姿势，尽管 ${he} 担心 ${his} 怀孕的 ${getWrittenTitle(slave)} 有什么计划。`);
			} else {
				r.push(`${He}知道不该挣扎，当${he}被扶到位置上时，${He}很清楚挣扎会带来什么后果。`);
			}
		} else if (slave.devotion < -20) {
			r.push(`尽管 ${he} 很叛逆，`);
			if (mood === 2) {
				r.push(`看到如此身怀六甲的人摆出如此具有掠夺性的姿态，动摇了 ${him}，${he} 变得更加顺从。`);
			} else {
				r.push(`${his} 无法移动，而且不喜欢摔倒在地，这让 ${him} 给 ${his} 帮忙没添多少麻烦。`);
			}
		} else {
			if (mood === 2) {
				r.push(`尽管 ${he} 被你突如其来的强势吓到了，${he} 还是服从了 ${his} 的帮手，任由 ${he} 被摆好姿势。`);
			} else {
				r.push(`尽管犹豫，${he} 还是顺从了 ${his} 的协助，因为 ${he} 已被摆好位置。`);
			}
		}
	}

	if (slave.boobs >= 20000) {
		r.push(`你`);
		if (mood === 1) {
			r.push(`caress`);
		} else {
			r.push(`take note of`);
		}
		r.push(`${his} massive udders,`);
		if (mood === 2) {
			if (slave.nipples === "puffy") {
				r.push(`抓起一个蓬松的乳头，把它抬起来，然后让它重重地掉下去，发出一声响亮的扑通声，并喷出一股牛奶。它们满溢着多余的牛奶，而你腹部一阵阵的踢动告诉你你需要做什么。`);
			} else if (slave.nipples === "inverted") {
				r.push(`从其中一个中撬出一个倒置的乳头，然后让它滑回去，伴随着一声响亮的“啪”声和一阵奶水喷涌而出。一个有力的踢腿告诉你，你需要自己取用一些奶油。`);
			} else if (slave.nipples === "flat") {
				r.push(`捏着一个凸起的乳头，引出一滴乳汁，导致你失去了抓握。一个有力的踢击迫使你用嘴唇包裹住它，并尽你所能地吸出一些乳汁。`);
			} else if (slave.nipples === "fuckable") {
				r.push(`用两根手指撬开乳头裂口，然后让它湿润地闭合。一个强烈的踢击告诉你里面藏着一些好东西，需要你努力才能发现。`);
			} else {
				r.push(`抓着乳头，却只让它掉下去，发出一声响亮的扑通声，并喷出一股奶水。一个有力的踢腿告诉你，你得为自己取一些奶油了。`);
			}
		} else {
			r.push(`滴着多余的乳汁，搁在${his}的腿上，正是你打算占为己有的地方，但这需要技巧。`);
		}
		r.push(`你抬起${his}丰满的乳房并`);
		if (V.PC.belly >= 10000) {
			r.push(`gently lower yourself`);
		} else {
			r.push(`lie`);
		}
		r.push(`down on ${his} lap,`);
		if (slave.belly >= 30000) {
			if (slave.bellyPreg > 1000) {
				r.push(`逐渐熟悉${his}因孕育而巨大隆起的孕肚，并`);
			} else {
				r.push(`熟悉${his}巨大肿胀的肚子，并`);
			}
		} else if (slave.belly >= 10000) {
			if (slave.bellyPreg >= 8000) {
				r.push(`在${his}的孕肚旁以及`);
			} else if (slave.bellyImplant >= 8000) {
				r.push(`在 ${his} 那肿胀如球的肚子旁，`);
			} else {
				r.push(`在${slave.inflationType}那鼓胀的容器旁，也就是${his}的腹部，以及`);
			}
		} else if (slave.belly >= 1000) {
			if (slave.bellyPreg >= 1000) {
				r.push(`在${him}体内孕育的生命旁，并且`);
			} else if (slave.bellyImplant >= 1000) {
				r.push(`在${his}腹部曲线旁，并且`);
			} else {
				r.push(`紧挨着${him}体内${slave.inflationType}那呻吟着的容器，还有`);
			}
		} else if (slave.weight > 95) {
			r.push(`逐渐熟悉${his}肥胖的肚子和`);
		}
		r.push(`放手让 ${his} 的胸部覆盖你的脸并`);
		if (V.PC.belly >= 5000) {
			r.push(`belly`);
		} else {
			r.push(`torso`);
		}
		r.push(`在天堂般的柔软中，${his}`);
		if (slave.nipples !== "fuckable") {
			if (slave.nipples === "puffy") {
				r.push(`异常柔软的乳头已经擦过你的嘴唇，用多余的乳汁覆盖你的脸，仿佛在恳求你将 ${him} 的乳汁排空。`);
			} else if (slave.nipples === "inverted" || slave.nipples === "partially inverted") {
				r.push(`内部弯曲的乳头提供了一个诱人的孔，供你用舌头去挑逗。`);
			} else if (slave.nipples === "flat") {
				r.push(`硬币大小的乳头轻触你的嘴唇，挑衅你去抓住它。`);
			} else {
				r.push(`过于用力的乳头已经戳到你的嘴边，仿佛在恳求被吸吮。`);
			}
			r.push(`Though muffled, you`);
			if (mood === 2) {
				r.push(`命令${him}去处理`);
				if (V.PC.dick !== 0) {
					r.push(`压迫着你腹部下方的庞大怪物。`);
				} else {
					r.push(`那饥渴的穴口淌出的液体流满了你的地板。`);
				}
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He}毫不质疑地服从，并机械地开始`);
					if (V.PC.dick !== 0) {
						r.push(`jerk you off.`);
					} else {
						r.push(`finger you.`);
					}
				} else if (slave.devotion >= -20) {
					r.push(`事实证明这没必要，因为在你话说完之前，${he}`);
					if (V.PC.dick !== 0) {
						r.push(`用${his}的手指缠绕着你渴望的阴茎`);
					} else {
						if (canSmell(slave)) {
							r.push(`smells`);
						} else {
							r.push(`recognizes`);
						}
						r.push(`your arousal`);
					}
					r.push(`并开始对 ${his} 进行护理，以照顾你${slave.nipples.endsWith("inverted") ? `, as the sensations to ${his} 乳头为原本已被包围的乳房肌肤增添更多` : ``}。你在 ${his} 的触碰下挺动身体，迫使 ${him} 努力稳住 ${his} 的乳房，同时你的孕肚鲜活地跳动着。`);
				} else if (slave.trust < -20) {
					r.push(`${He}开始质疑你的命令，但很快就意识到那是个错误，因为你抓住${his}的手，强行按到你的胯部。${he}急忙开始抚摸`);
					if (V.PC.dick !== 0) {
						r.push(`your dick`);
					} else {
						r.push(`your pussy`);
					}
					r.push(`直到从你充满情欲的呻吟和挺动中确认 ${he} 正取悦着你，才安下心来。${He} 竭尽 ${his} 所能，希望 ${he} 在压入时不会让你更加恼怒`);
					if (V.PC.dick !== 0) {
						r.push(`the head`);
					} else {
						r.push(`your lower lips`);
					}
					r.push(`对抗 ${his} 附近的乳头。`);
				} else {
					r.push(`虽然${he}皱着${his}的眉头，${he}决定还是尽快用${his}的手解决，以免在${he}被你的怀孕困在更加不利的位置之前。${slave.slaveName}开始`);
					if (V.PC.dick !== 0) {
						r.push(`拉扯你的阴茎，将头部按在${his}附近的乳头上，希望这不会`);
					} else {
						r.push(`抚摸你颤抖的阴道，用${his}的拇指摩擦你的阴蒂，希望这不会`);
					}
					r.push(`take too long.`);
				}
			} else {
				r.push(`指示${him}用${his}的手来安抚你双腿之间明显的兴奋。`);
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He}毫不质疑地服从，并机械地开始`);
					if (V.PC.dick !== 0) {
						r.push(`jerk you off.`);
					} else {
						r.push(`finger you.`);
					}
				} else if (slave.devotion >= -20) {
					r.push(`事实证明这没必要，因为在你话说完之前，${he}`);
					if (V.PC.dick !== 0) {
						r.push(`注意到你硬起来的阴茎`);
					} else {
						if (canSmell(slave)) {
							r.push(`smells`);
						} else {
							r.push(`recognizes`);
						}
						r.push(`your arousal`);
					}
					r.push(`并开始对 ${his} 进行护理，以照顾你${slave.nipples.endsWith("inverted") ? `, as the sensations to ${his} 乳头为原本已被包围的乳房肌肤增添更多` : ``}. 你进一步以肯定的“嗯嗯~”回应，这安抚了${his}的担忧；${he}则用一只手，尽${he}所能地取悦你。`);
				} else if (slave.trust < -20) {
					r.push(`${He} 开始质疑你的命令，但很快意识到`);
					if (V.PC.dick !== 0) {
						r.push(`你的阴茎已经完全勃起，并在戳弄 ${his} 的乳房。`);
					} else {
						r.push(`你浑身湿透，因渴望而颤抖。`);
					}
					r.push(`${he} 小心翼翼地开始抚摸`);
					if (V.PC.dick !== 0) {
						r.push(`it`);
					} else {
						r.push(`your pussy`);
					}
					r.push(`直到${he}一声肯定的“嗯哼~”让${He}确信自己正讨你欢心为止。${He}尽${his}所能，只求不惹你生气、不犯任何错误，同时${he}继续按压着`);
					if (V.PC.dick !== 0) {
						r.push(`the head`);
					} else {
						r.push(`your lower lips`);
					}
					r.push(`对抗 ${his} 附近的乳头。`);
				} else {
					r.push(`尽管${he}皱起${his}的眉头，${he}决定还是尽快在${his}手中解决，而不是通过其他孔洞或在更糟糕的情况下。${slave.slaveName}开始`);
					if (V.PC.dick !== 0) {
						r.push(`拉扯你坚硬的阴茎，将头部按在 ${his} 附近的乳头，希望这不会`);
					} else {
						r.push(`抚摸你颤抖的阴道，用${his}的拇指摩擦你的阴蒂，希望这不会`);
					}
					r.push(`take too long.`);
				}
			}
		} else {
			r.push(`异国风情的乳头擦过你的嘴唇，仿佛想要你的舌头进入它，而 ${his} 的另一个乳头`);
			if (mood === 2) {
				r.push(`brushes across your`);
				if (V.PC.dick !== 0) {
					r.push(`阴茎，只等被穿透。你努力调整自己的位置，试图穿透${his}的乳头，最终终于将尖端滑入了${him}`);
				} else {
					r.push(`阴蒂，仿佛在恳求加入。你努力调整自己的位置，以便将你的性器官连接到`);
				}
				r.push(`${his} nippleslit.`);
				if (slave.fetish === Fetish.MINDBROKEN) {
					if (V.PC.dick !== 0) {
						r.push(`${He}惊讶地喘息着，当你强行自己全部进入${him}时，你的怀孕肿胀部分${his}的乳房。`);
					} else {
						r.push(`${He}无法理解你的努力，让你只能在${his}的乳房上摩擦。`);
					}
				} else if (slave.devotion >= -20) {
					r.push(`${He}惊讶地倒抽一口气，随后明白了你的欲望，开始`);
					if (V.PC.dick !== 0) {
						r.push(`轻松地将 ${his} 的乳房塞入你的身体，以容纳你的全部长度。${He} 未能迅速做到，你强迫自己向上移动，怀孕的肿胀分开 ${his} 的乳房，你的阴茎深入 ${his} 的胸部深处。`);
					} else {
						r.push(`摇晃 ${his} 胸部以试图增加你的努力。`);
					}
				} else if (slave.trust < -20) {
					r.push(`${He} 开始质疑你的意图，但很快意识到你的`);
					if (V.PC.dick !== 0) {
						r.push(`阴茎正强行进入 ${his} 的乳房阴道，而 ${he} 最好习惯这一点。`);
					} else {
						r.push(`pussy is rubbing against ${his} nippleslit. ${He} begins to jiggle ${his} 乳房，试图为你的努力添上一份力。`);
					}
				} else {
					r.push(`尽管${he}皱起${his}眉头，${he}还是决定最好赶紧把事情了结，免得在更糟的情况下处理。${slave.slaveName}`);
					if (V.PC.dick !== 0) {
						r.push(`颤抖着，你的阴茎其余部分强行进入${his}的乳房阴道，`);
					} else {
						r.push(`开始摇晃${his}的乳房，试图让你兴奋，`);
					}
					r.push(`希望这不会花太长时间。`);
				}
				r.push(`你吸入了${his}的气味，发出一声呻吟，你的${(V.PC.pregType > 1) ? `children` : `child`} 对 ${his} 乳白色的深处包裹着你胯部的感觉感到满意。`);
			} else {
				r.push(`拂过你逐渐变硬的`);
				if (V.PC.dick !== 0) {
					r.push(`阴茎，仿佛在乞求被插入。你调整姿势，找准角度，然后向上挺动臀部，将肉棒的顶端插入`);
				} else {
					r.push(`阴蒂，仿佛在恳求参与。你调整姿势，找准角度，然后向上挺起臀部，试图将你的性器官连接到`);
				}
				r.push(`${his} nippleslit.`);
				if (slave.fetish === Fetish.MINDBROKEN) {
					if (V.PC.dick !== 0) {
						r.push(`${He}在你一路顶进${him}时惊讶地倒抽一口气。`);
					} else {
						r.push(`${He} 无法理解你的努力，让你只能摩擦着 ${his} 的乳房。`);
					}
				} else if (slave.devotion >= -20) {
					r.push(`${He}惊讶地倒抽一口气，随后明白了你的欲望，开始`);
					if (V.PC.dick !== 0) {
						r.push(`将${his}的乳房轻松地塞入你的长度中。`);
					} else {
						r.push(`摇晃 ${his} 胸部以试图增加你的努力。`);
					}
				} else if (slave.trust < -20) {
					r.push(`${He} 开始质疑你的意图，但很快意识到你的`);
					if (V.PC.dick !== 0) {
						r.push(`阴茎正在进入 ${his} 的乳房阴道，不管用什么方式，开始慢慢插入，直到你决定强行推进。`);
					} else {
						r.push(`pussy is rubbing against ${his} nippleslit. ${He} begins to jiggle ${his} 乳房，试图为你的努力添上一份力。`);
					}
				} else {
					r.push(`尽管 ${he} 皱起 ${his} 眉头，${he} 还是决定与其在更糟糕的情况下处理，不如尽快了结。${slave.slaveName} 开始`);
					if (V.PC.dick !== 0) {
						r.push(`将你其余的阴茎插入${his}乳房阴道中，`);
					} else {
						r.push(`摇晃${his}胸部试图让你离开，`);
					}
					r.push(`希望这不会花太长时间。`);
				}
				r.push(`你吸入了${his}的气味，发出一声叹息，满足地感受着${his}丰润的深处环绕着你的下体。`);
			}
		}
	} else if (slave.boobs >= 2000) {
		r.push(`你`);
		if (mood === 1) {
			r.push(`caress`);
		} else if (mood === 2) {
			r.push(`hungrily eye`);
		} else {
			r.push(`eye`);
		}
		r.push(`${his} ${slave.nipples} 胯部，`);
		if (slave.nipples === "puffy") {
			if (mood === 2) {
				r.push(`用手抓住乳头并用力挤压，以至于挤出了一股乳汁。一阵踢腿告诉你，你必须取其中一个肿胀、滴着乳汁的美丽乳房来喝一口。`);
			} else {
				r.push(`肿胀着，滴着多余的乳汁，唤起了你吸吮它们的本能。`);
			}
		} else if (slave.nipples === "inverted") {
			if (mood === 2) {
				r.push(`用手指尽可能深地戳进去。这个诱人的洞口锁住了所有美味的乳汁，你的本能坚持要自己撬开味道。中间的踢动决定了，无论${his}的乳头是否同意，你都要喝上一口。`);
			} else {
				r.push(`那诱人的孔洞把所有美味的乳汁锁在里面，你的本能坚持要你亲自撬出那滋味。`);
			}
		} else if (slave.nipples === "flat") {
			if (mood === 2) {
				r.push(`用指尖捏住乳头并用力挤压，直到挤出几滴乳汁。一阵踢击要求你用嘴唇包裹住它，将里面隐藏的少量乳汁吸出来。`);
			} else {
				r.push(`肿胀着，滴着多余的乳汁，唤起了你吮吸它们的本能。`);
			}
		} else if (slave.nipples === "fuckable") {
			if (mood === 2) {
				r.push(`用两根手指穿透并张开以欣赏内部。它们滴着多余的奶水，看起来像一个小阴户；一系列踢击坚持让你尝一尝。${(V.PC.dick !== 0) ? ` and a little stress relief` : ``}.`);
			} else {
				r.push(`滴着多余的乳汁，看起来像一个小阴唇，你的本能强烈地告诉你，你必须尝一尝。`);
			}
		} else {
			if (mood === 2) {
				r.push(`用拇指和食指夹住一侧，力道大到发疼。多余的乳汁从中滴落，子宫里一阵颇有力量的踢动坚持要你吃个饱；你自己也不介意尝一口。`);
			} else {
				r.push(`滴着多余的乳汁，唤起你吮吸它们的本能。`);
			}
		}
		r.push(`尽管你打算满足那些与生俱来的欲望，你也打算做得巧妙些。你`);
		if (V.PC.belly >= 10000) {
			r.push(`gently lower yourself`);
		} else {
			r.push(`lay`);
		}
		r.push(`在${his}的腿上，并`);
		if (slave.nipples === "fuckable") {
			r.push(`ease your head onto`);
		} else {
			r.push(`rest your head on`);
		}
		r.push(`${his} thigh,`);
		if (slave.belly >= 30000) {
			if (slave.bellyPreg > 1000) {
				r.push(`那因孕育生命而鼓胀的巨大圆球，也就是${his}的腹部，蹭着你，并且`);
			} else {
				r.push(`${his}腹部那巨大肿胀的球体擦过你，并且`);
			}
		} else if (slave.belly >= 10000) {
			if (slave.bellyPreg >= 8000) {
				r.push(`在${his}的孕肚旁以及`);
			} else if (slave.bellyImplant >= 8000) {
				r.push(`在 ${his} 那肿胀如球的肚子旁，`);
			} else {
				r.push(`在${slave.inflationType}那鼓胀的容器旁，也就是${his}的腹部，以及`);
			}
		} else if (slave.belly >= 1000) {
			if (slave.bellyPreg >= 1000) {
				r.push(`在${him}体内孕育的生命旁，并且`);
			} else if (slave.bellyImplant >= 1000) {
				r.push(`在${his}腹部曲线旁，并且`);
			} else {
				r.push(`紧挨着${him}体内${slave.inflationType}那呻吟着的容器，还有`);
			}
		} else if (slave.weight > 95) {
			r.push(`${his}肥软的肚子轻轻垫着你的脸颊，`);
		}
		r.push(`${his} 过于丰盈的乳房滴落香甜的奶油到你的脸上${(slave.nipples === "inverted") ? `, 等待从你上方紧致的凹陷孔洞中吸出的乳汁` : ``}${(V.PC.belly >= 10000) ? ` 你的腹部拂过……的下缘 ${his} tits` : ``}. 你`);
		if (mood === 2) {
			r.push(`命令${him}去处理`);
			if (V.PC.dick !== 0) {
				r.push(`压迫着你腹部下方的庞大怪物。`);
			} else {
				r.push(`那饥渴的穴口淌出的液体流满了你的地板。`);
			}
		} else {
			r.push(`指示${him}用${his}的手来安抚你双腿之间明显的兴奋。`);
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}毫不质疑地服从，并机械地开始`);
			if (V.PC.dick !== 0) {
				r.push(`jerk you off.`);
			} else {
				r.push(`finger you.`);
			}
		} else if (slave.devotion >= -20 || slave.trust < -20) {
			if (V.PC.dick !== 0) {
				r.push(`尽管${he}认为你最好使用${his}那一堆令人愉悦的孔洞中的另一个，但${he}并不质疑你的决定。`);
			} else {
				r.push(`${He} 高兴地开始处理你的阴蒂。`);
			}
		} else {
			r.push(`尽管${he}皱起${his}的眉头，${he}决定还是尽快在${his}手中解决，而不是通过其他孔洞或在更糟糕的情况下。${slave.slaveName}开始`);
			if (V.PC.dick !== 0) {
				r.push(`拉扯你坚硬的阴茎，`);
			} else {
				r.push(`尽可能地抚摸你颤抖的阴道，${he}`);
			}
			r.push(`希望这不会花太长时间。`);
		}
	}

	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`你`);
		if (mood === 1) {
			r.push(`努力向前倾斜，温柔地将嘴唇包裹住乳头，`);
		} else {
			r.push(`向前倾身，用嘴唇包裹住一个乳头，`);
		}
		r.push(`导致${him}因兴奋而颤抖，吸力使乳汁涌入口中以满足你的需求。`);
	} else if (slave.devotion <= 20 || slave.trust < -20) {
		r.push(`${He} 绷紧${himself}，当你`);
		if (mood === 1) {
			r.push(`努力向前倾斜，温柔地将嘴唇包裹住乳头，`);
		} else {
			r.push(`向前倾身，用嘴唇包裹住一个乳头，`);
		}
		r.push(`畏缩着，因为吸吮使乳汁涌入口中，满足你的需求。`);
	} else {
		r.push(`你`);
		if (mood === 1) {
			r.push(`努力向前倾斜，温柔地将嘴唇包裹住乳头，`);
		} else {
			r.push(`向前倾身，用嘴唇包裹住一个乳头，`);
		}
		r.push(`引得${him}愉悦地轻声呢喃`);
		if (mood === 1) {
			r.push(`并托住你的头`);
		}
		r.push(`吸力让乳汁涌进你的嘴里，满足你的需求。`);
	}
	if (mood === 2) {
		r.push(`你的`);
		if (V.PC.pregType > 1) {
			r.push(`babies calm`);
		} else {
			r.push(`baby calms`);
		}
		r.push(`随着${his}乳膏进入你的体内而平静下来。`);
	} else if (mood === 1) {
		r.push(`你的`);
		if (V.PC.pregType > 1) {
			r.push(`babies kick`);
		} else {
			r.push(`baby kicks`);
		}
		r.push(`当你把自己更紧地贴向${him}时，开心地。`);
	} else {
		r.push(`你发现自己因${his}的精液流入体内带来的快感而呻吟。`);
		if (V.PC.preg > 15) {
			r.push(`你子宫里的一阵悸动告诉你，另一个人也很欣赏这杯饮料。`);
		}
	}

	if (slave.boobs >= 20000) {
		r.push(`这样的感觉使你的呼吸急促，让你吸入更多${his}的女性体香。你用嘴唇和舌头来`);
		if (slave.nipples === "inverted" || slave.nipples === "partially inverted") {
			r.push(`挑逗出 ${his} 的乳头并以新的热情吮吸，`);
		} else if (slave.nipples === "flat") {
			r.push(`抓住 ${his} 的乳头并以全新的热情吮吸，`);
		} else if (slave.nipples === "fuckable") {
			r.push(`探索${his}乳房的内部，以充满欲望的狂热状态挤出更多的${his}的乳液。`);
		} else {
			r.push(`在情欲的狂乱中挤出更多 ${his} 的汁液，`);
		}
		r.push(`仿佛世界的其余部分都不存在。它也确实不妨不存在，因为你的整个上半身所看到、所感受到的只有${his}那令人着迷的乳房和`);
		if (slave.nipples === "puffy") {
			r.push(`你的嘴里含着${his}柔软的乳头，而你的性器官则专注于那只勤奋工作的柔软手掌。你狂热地吮吸着${his}的乳头，舌头翻腾不止，你的努力得到了更多乳汁的回报。`);
		} else if (slave.nipples === "flat") {
			r.push(`${his} 柔软的乳头在你口中蠕动，而你的性器官则被那只灵巧的手牢牢掌控，不停地揉搓与刺激。你疯狂地吸吮着 ${his} 的乳头，舌头在上面疯狂地舔舐与搅动，你的动作太过激烈，竟不小心将乳头从口中挤出，发出一声湿滑的 pop 声，但你仿佛毫不在意，立刻又张开嘴，像野兽般重新咬住那柔软的乳头，继续贪婪地吮吸。`);
		} else if (slave.nipples === "inverted" || slave.nipples === "partially inverted") {
			r.push(`${his} 将乳头含入口中，而你的性器官则专注于那双温柔的手，它正认真地揉弄着它。你疯狂地吸吮着 ${his} 的乳头，同时疯狂地搅动舌头，你的努力得到了更多奶水作为回报。`);
		} else if (slave.nipples === "fuckable") {
			r.push(`你的性器只感觉到湿润`);
			if (V.PC.dick !== 0) {
				r.push(`${his}乳房的内部。`);
			} else {
				r.push(`${his}乳房阴道的嘴唇。`);
			}
			r.push(`你在凹凸不平的腔体内狂热地搅动舌头，每一次有力的动作都让 ${him} 一阵颤抖，逼得 ${him} 发出喘息、呻吟并流出乳汁。`);
		} else {
			r.push(`${his} 的乳头在你的嘴里，而你的性器官则专注于那只灵巧的手温柔地抚摸着它。你疯狂地吮吸着 ${his} 的乳头，舌头翻滚着，你的努力得到了更多的乳汁作为回报。`);
		}
		r.push(`要不是它味道好得让你每喷出一次都吮吸得更用力，你本会担心被淹死。`);
	} else if (slave.boobs >= 2000) {
		r.push(`这样的感觉让你的注意力进一步集中到${his}的乳头上；当你`);
		if (slave.nipples === "inverted") {
			r.push(`tease ${his} nipple`);
		} else if (slave.nipples === "fuckable") {
			r.push(`探索 ${his} 内心的深处`);
		} else {
			r.push(`roll and prod`);
		}
		r.push(`用舌头舔舐，试图从${his}的乳房中获取最大的快感，你加快${his}的呼吸，带来${him}更多的愉悦${(slave.nipples === "inverted") ? ` 随着它慢慢变硬并脱离内翻状态` : ``}.`);
		if (slave.nipples === "puffy") {
			r.push(`你注意到${his}乳头的质地：柔软，甚至比${his}乳房的其他部分还要柔软。你持续的吸吮和舌头游戏得到了回报。`);
		} else if (slave.nipples === "flat") {
			r.push(`你感受着${his}乳头的质地：坚硬而粗糙，就像那紧绷的球体将它压平。你持续的吸吮和舌吻终于得到了回报`);
		} else if (slave.nipples === "fuckable") {
			r.push(`你在凹凸不平的包裹中狂热地搅动舌头，每一次有力的动作都让${him}浑身颤抖，令${him}喘息呻吟，同时也回报着你`);
		} else if (slave.nipples !== "inverted") {
			r.push(`你感受着 ${his} 的乳头：坚硬而粗糙，与 ${his} 乳房的其余部分形成鲜明对比——那是一片无可否认的柔软海洋。你持续的吸吮和舌头的刺激得到了回报。`);
		} else {
			r.push(`你坚持不懈的吮吸和舌戏得到了回报`);
		}
		r.push(`还有更多直接从源头流出的乳汁。`);
	}

	r.push(`乳汁不断溢入你的口中，而你继续吮吸着`);
	if (slave.nipples === "puffy") {
		r.push(`softness,`);
	} else if (slave.nipples === "flat") {
		r.push(`swollen bulge,`);
	} else if (slave.nipples === "inverted" || slave.nipples === "partially inverted") {
		r.push(`erect hardness,`);
	} else if (slave.nipples === "fuckable") {
		r.push(`milky slit,`);
	} else {
		r.push(`hardness,`);
	}
	r.push(`尽情舔舐那只有母亲乳房才能提供的甜美滋味；至少，在现代医学决定对此发表意见之前，情况确实如此。尽管这可能只是人工制造的替代品，但哺乳的行为依旧满足着一种根深蒂固的情感需求，这种需求几乎只能通过真正的母乳喂养才能得到满足。`);
	if (mood === 2) {
		r.push(`尽管怀孕带来的情绪低落，它仍给你带来了无可否认的情感慰藉，即便这只能在你与${him}相处期间持续。`);
	} else if (mood === 1) {
		r.push(`你只能希望，当你自己也奶水沉重时，${he} 会回报这份恩情。`);
	} else if (V.PC.preg > 30) {
		r.push(`你知道很快你也会有自己的${onlyPlural(V.PC.pregType, 'child', 'children')}来分享这种感觉，内心深处，你希望你能像${he}一样享受它。`);
	}

	if (slave.boobs >= 20000) {
		if (slave.nipples === "fuckable") {
			r.push(`${He}`);
			if (V.PC.dick !== 0) {
				r.push(`捧着${his}的乳房，粗暴地摇晃着它，试图配合你的冲刺，将快感与你的动作完美叠加。乳汁从${his}的乳头处不断涌出，润滑着那敏感的孔洞，而${his}那湿漉漉的乳房阴道紧紧包裹着你的阴茎，内部的吸力仿佛要把你吸进深处。你仿佛被塞进一台精密的阴茎吸乳机，每一次的撞击都让那柔软的肉壁剧烈震颤，挤压着你的阴茎，乳头上的孔洞不断吞吐着乳液，刺激得你几乎要崩溃。你的阴茎在那湿热的洞穴中来回摩擦，每一次的触碰都带来一阵令人窒息的快感，仿佛整个身体都被榨干，只剩下无尽的欲望与狂喜。`);
			} else {
				r.push(`你紧紧抓住 ${his} 的乳房，用力摇晃，试图与你的冲刺节奏配合，为你的动作增添更多快感。乳汁顺着 ${his} 的乳头滑落，那湿润的孔洞被不断挤压，而 ${his} 那个湿漉漉的乳房阴道则持续地吸吮着，仿佛你整个人都被一个顶级的阴道泵吞没，每一次抽动都比前一次更强烈、更湿润，仿佛那张充满黏液的阴道在贪婪地吮吸着你的每一寸肌肤，让你几乎无法承受这令人疯狂的快感。`);
			}
		} else {
			r.push(`当你忙着吮吸时，${he} 可绝没有闲着，${his} 尽可能地用 ${he} 的手带给你 ${he} 所能给予的最大快感。尽管没有使用润滑剂，${his} 的抚弄也足以不止一次地把你推到高潮的边缘。在你的`);
			if (V.PC.dick !== 0) {
				r.push(`already dazed state,`);
			} else {
				r.push(`lust addled haze,`);
			}
			r.push(`${his} 的手指仿佛在你的神经上放出闪电${(V.PC.dick !== 0) ? `; 指尖拂过你的茎身，逗弄着龟头，让你本能地挺动。 ${His} tugs, gentle yet firm` : `. ${His} 指尖拂过你的阴唇，挑逗你的阴蒂，让你本能地弓身挺动。 ${His} strokes, gentle yet decisive`}，几乎有一种母亲般的触感。这样的抚弄不禁让你准备好了去`);
			if (V.PC.dick !== 0) {
				r.push(`shoot your load`);
			} else {
				r.push(`come`);
			}
			r.push(`as hard as you can.`);
		}
	} else if (slave.boobs >= 2000) {
		r.push(`当你忙于吮吸时，${he} 可丝毫没有闲着，尽 ${he} 所能用 ${his} 的手带给你 ${he} 所能给予的最大快感。尽管没有涂抹润滑剂，${his} 的侍弄也足以不止一次地把你推到高潮的边缘。${His} 的手仍继续在你`);
		if (V.PC.dick !== 0) {
			r.push(`茎身，它的指尖拂过你的茎身，搔弄龟头，让你本能地挺动。${His}拉拽着，`);
		} else {
			r.push(`性，${his}指尖似乎沿着你的神经发送闪电。当${he}轻挠你的阴蒂时，你本能地扭动身体。${His}抚摸，`);
		}
		r.push(`温柔却坚定，带有一种近乎母性的感觉。这样的照料不禁让你准备好去`);
		if (V.PC.dick !== 0) {
			r.push(`shoot your load`);
		} else {
			r.push(`come`);
		}
		r.push(`as hard as you can.`);
	}

	r.push(`你们两人在追求愉悦的过程中投入了太多，以至于你们同时达到高潮，${his}发出一声巨大的喘息声与你的`);
	if (V.PC.dick !== 0) {
		if (V.PC.balls >= 10) {
			r.push(`flood`);
		} else {
			r.push(`jet`);
		}
		r.push(`of jizz flying`);
	} else {
		r.push(`自己喷射的阴道液体`);
	}
	if (slave.boobs >= 20000 && slave.nipples === "fuckable") {
		r.push(`into`);
	} else {
		r.push(`onto`);
	}
	r.push(`${his} 的另一个乳房${(V.PC.dick !== 0 && V.PC.balls >= 10) ? ` 并因你巨大的量而猛烈回流` : ``}。你“啪”的一声松开 ${his} 的乳头，欣喜地舔了舔嘴唇。`);
	if (slave.boobs >= 20000 && slave.nipples === "fuckable") {
		r.push(`你的`);
		if (V.PC.dick !== 0) {
			r.push(`dick slips out`);
		} else {
			r.push(`pussy separates`);
		}
		r.push(`从 ${his} 的另一只乳房上轻轻弹出，接着是淫秽的滴落声，以及`);
		if (V.PC.dick !== 0) {
			r.push(`semen`);
		} else {
			r.push(`girlcum`);
		}
		r.push(`以及从 ${his} 渗出的乳汁`);
		if (V.PC.dick !== 0) {
			r.push(`newly expanded hole.`);
		} else {
			r.push(`nippleslit.`);
		}
	}
	if (mood === 2) {
		r.push(`有一瞬间，${he}以为你已经结束了，但凭借你荷尔蒙驱动的性欲，到你厌倦了${his}的触碰之前，${he}会感到的远不止是乳头疼痛。`);
	} else if (mood === 1) {
		r.push(`你依偎在 ${him} 身边，紧抱着 ${him}，吃完奶水餐后打起了盹。`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}因不适而挣扎，你的怀孕体重压着${him}，直到${he}设法唤醒你的${onlyPlural(V.PC.pregType, 'child', 'children')}，让你动起来。`);
		} else if (slave.devotion > 20 && slave.trust > 20) {
			r.push(`${He}把你紧抱在怀里，在你休息时轻轻抚摸你的头和孕肚。`);
		} else if (slave.trust < -20) {
			r.push(`${He}因恐惧而僵在原地，不确定除了让你休息之外还能做些什么。`);
		} else if (slave.devotion < -20) {
			r.push(`${He}对压在${him}身上的重量呻吟了一声，不情愿地把${his}手臂搭在你怀孕的肚子上。`);
			if (V.PC.pregSource === slave.ID) {
				r.push(`${He}花了一点时间欣赏你肚子的尺寸，知道是${he}让你怀上的。${He}自豪地欣赏着${his}的作品。`);
			} else {
				r.push(`${He} 知道 ${he} 别无选择，只能忍受。`);
			}
		} else {
			r.push(`尽管有些犹豫，${he}还是在你休息时小心地抚摸着你紧绷的腹部隆起。`);
		}
	}

	if (slave.lactation > 0) {
		slave.lactationDuration = 2;
		slave.boobs -= slave.boobsMilk;
		slave.boobsMilk = 0;
	}

	r.push(`Once you`);
	if (mood === 1) {
		r.push(`醒来后慢慢站起身，你帮助${him}清理干净`);
	} else {
		r.push(`结束后，你让${him}清理干净`);
	}
	switch (slave.assignment) {
		case "work in the brothel":
			r.push(`在${his}将美丽的胸部带回妓院之前。`);
			break;
		case "serve in the club":
			r.push(`在继续${his}在俱乐部里迷人的弹跳之前。`);
			break;
		case "work in the dairy":
			r.push(`然后回到奶房。`);
			break;
		case "work as a farmhand":
			r.push(`以免污染${V.farmyardName}里的食物。`);
			break;
		case "work as a servant":
			r.push(`主要是为了不让${he}必须清理的一切变得更脏。`);
			break;
		case "work as a nanny":
			r.push(`然后才回去照顾孩子们。`);
			break;
		case "whore":
			r.push(`在返回出售 ${his} 诱人乳房之前。`);
			break;
		case "serve the public":
			r.push(`在重新提供 ${his} 诱人的胸部免费之前。`);
			break;
		case "rest":
			r.push(`然后爬回床上。`);
			break;
		case "get milked":
			r.push(`在休息直到${his}的乳房再次胀满乳汁之前。`);
			break;
		case "be a servant":
			r.push(`因为在你享用${him}时，${his}的家务并不会自己完成。`);
			break;
		case "please you":
			r.push(`然后回去等待你下次使用${his}的身体，仿佛什么都没发生过。`);
			break;
		case "be a subordinate slave":
			r.push(`虽然这只是时间问题，另一个奴隶会决定玩弄${his}的胸部。`);
			break;
		case "be your Head Girl":
			r.push(`担心${his}照看的人惹出了麻烦，而${he}却享受着${his}${getWrittenTitle(slave)}的使用。`);
			break;
		case "guard you":
			r.push(`这样即使 ${he} 在守护你本人，${he} 也能保持清新，随时可供更多性使用。`);
			break;
		case "be the Schoolteacher":
			r.push(`在 ${he} 回去教 ${his} 课程之前。`);
			break;
		default:
			r.push(`在${he}返回${slave.assignment}之前。`);
	}
	App.Events.addParagraph(node, r);
	return node;
};
