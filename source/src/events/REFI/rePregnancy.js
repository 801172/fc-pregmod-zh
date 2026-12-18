App.Events.REFIPregnancy = class REFIPregnancy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "pregnancy"),
				s => s.bellyPreg >= 5000,
				s => s.pregKnown === 1,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself, girl, His} = getPronouns(eventSlave);
		const {He2, he2, his2, him2, His2, girl2} = getPronouns(subSlave).appendSuffix("2");
		const {say, title: master} = getEnunciation(eventSlave);
		const subBelly = bellyAdjective(subSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);

		let t = [];
		t.push(`由于${he2}怀着身孕，`);
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`接受检查的频率比你的其他奴隶更高。${His2}的孕期进展尚可，但被检查${his2}的肚子会让${him2}`);
		if (subSlave.pregSource === SID.PC) {
			t.push(`极其渴望在 ${his2} 肥沃之处感受到更多 ${his2} ${getWrittenTitle(subSlave)} 的精液`);
			if (subSlave.mpreg === 1) {
				t.push(`后面。`);
			} else {
				t.push(`cunt.`);
			}
			t.push(`${subSlave.slaveName} 一直是个乖巧的 ${girl2}，`);
			if ((subSlave.mpreg === 1 && canDoAnal(subSlave) && subSlave.anus > 0) || (subSlave.mpreg === 0 && canDoVaginal(subSlave) && subSlave.vagina > 0)) {
				if (V.PC.belly >= 5000) {
					t.push(`so you take ${him2}`);
					if (subSlave.belly >= 300000) {
						t.push(`越过${his2}自己的${subBelly}肚子。这种不适并不会困扰${him2}，因为这意味着${he2}能享受你自己隆起的腹部摩擦${his2}后腰的感觉`);
					} else {
						t.push(`在书桌边缘。${He2}并不介意坚硬表面，尤其当这意味着你怀孕的腹部正压着${his2} ${subBelly}自己的`);
					}
					t.push(`当你慵懒地接纳${him2}时。`);
				} else {
					t.push(`于是你在沙发上揽过 ${him2}，侧身相拥，好让 ${his2}`);
					if (subSlave.belly >= 300000) {
						t.push(`巨大的孕腹可以垂在你两腿之间、朝向地面，而你慵懒地接纳${him2}。你尽可能把双臂环在${his2}腰间，`);
					} else {
						t.push(`${subBelly}沉重的腹部可以舒适地靠在你慵懒地抱着的${him2}上。你用双臂环抱着${his2}的胸部，托住两个乳房，`);
					}
					t.push(`而${he2}把${his2}的脖子扭回来吻你。`);
				}
				if (subSlave.mpreg === 0 && canDoVaginal(subSlave) && subSlave.vagina > 0) {
					seX(subSlave, "vaginal", V.PC, "penetrative");
				} else if (canDoAnal(subSlave) && subSlave.anus > 0 && subSlave.mpreg === 1) {
					seX(subSlave, "anal", V.PC, "penetrative");
				}
			} else {
				t.push(`但${his2}那急切的洞此刻不能再承受你的一次射精，所以${he2}只好将就着依偎一会儿。你在沙发上抱住${him2}，`);
				if (V.PC.belly >= 5000) {
					t.push(`尽可能地贴近你自己的怀孕状态，慵懒地抚摸着${him2}；一只手臂绕到背后抚摸着${his2}的乳房，另一只手臂则在丰腴的隆起之间来回游走。你们两人共享了一个深情的吻，你们的肚子相互摩擦着。`);
				} else {
					t.push(`侧躺搂抱，使${his2}`);
					if (subSlave.belly >= 300000) {
						t.push(`巨大的孕腹可以垂在你双腿之间、朝地面坠去，而你慵懒地抚摸着 ${him2}。你尽可能把双臂环在 ${his2} 的腰腹上，细细品味掌下的动静，`);
					} else {
						t.push(`${subBelly}沉重的肚子可以舒服地歇着，你慵懒地爱抚着${him2}。你一只手臂环着${his2}的腰，揉捏着${his2}${subBelly}的肚子，另一只手则抚弄着${his2}的乳房，`);
					}
					t.push(`同时${he2}扭过${his2}的脖子来亲吻你。`);
				}
			}
		} else if (V.PC.dick !== 0) {
			t.push(`非常渴望一次好的性交，而没有比${his2} ${getWrittenTitle(subSlave)}更好的阴茎了。${subSlave.slaveName}一直是个好 ${girl2}，`);
			if ((subSlave.mpreg === 1 && canDoAnal(subSlave) && subSlave.anus > 0) || (subSlave.mpreg === 0 && canDoVaginal(subSlave) && subSlave.vagina > 0)) {
				if (V.PC.belly >= 5000) {
					t.push(`so you take ${him2}`);
					if (subSlave.belly >= 300000) {
						t.push(`越过${his2}自己的${subBelly}肚子。这种不适并不会困扰${him2}，因为这意味着${he2}能享受你自己隆起的腹部摩擦${his2}后腰的感觉`);
					} else {
						t.push(`在书桌边缘。${He2}并不介意坚硬表面，尤其当这意味着你怀孕的腹部正压着${his2} ${subBelly}自己的`);
					}
					t.push(`当你慵懒地接纳${him2}时。`);
				} else {
					t.push(`于是你在沙发上揽过 ${him2}，侧身相拥，好让 ${his2}`);
					if (subSlave.belly >= 300000) {
						t.push(`巨大的孕腹可以垂在你两腿之间、朝向地面，而你慵懒地接纳${him2}。你尽可能把双臂环在${his2}腰间，`);
					} else {
						t.push(`${subBelly}沉重的腹部可以舒适地靠在你慵懒地抱着的${him2}上。你用双臂环抱着${his2}的胸部，托住两个乳房，`);
					}
					t.push(`而${he2}把${his2}的脖子扭回来吻你。`);
				}
				if (subSlave.mpreg === 0 && canDoVaginal(subSlave) && subSlave.vagina > 0) {
					seX(subSlave, "vaginal", V.PC, "penetrative");
				} else if (canDoAnal(subSlave) && subSlave.anus > 0 && subSlave.mpreg === 1) {
					seX(subSlave, "anal", V.PC, "penetrative");
				}
			} else {
				t.push(`但${his2}的受孕之穴目前不能碰，所以${he2}只好退而求其次，依偎温存一番。你在沙发上抱住${him2}，`);
				if (V.PC.belly >= 5000) {
					t.push(`尽可能地贴近你自己的怀孕状态，慵懒地抚摸着${him2}；一只手臂绕到背后抚摸着${his2}的乳房，另一只手臂则在丰腴的隆起之间来回游走。你们两人共享了一个深情的吻，你们的肚子相互摩擦着。`);
				} else {
					t.push(`侧躺搂抱，使${his2}`);
					if (subSlave.belly >= 300000) {
						t.push(`巨大的孕腹可以垂在你双腿之间、朝地面坠去，而你慵懒地抚摸着 ${him2}。你尽可能把双臂环在 ${his2} 的腰腹上，细细品味掌下的动静，`);
					} else {
						t.push(`${subBelly}沉重的肚子可以舒服地歇着，你慵懒地爱抚着${him2}。你一只手臂环着${his2}的腰，揉捏着${his2}${subBelly}的肚子，另一只手则抚弄着${his2}的乳房，`);
					}
					t.push(`同时${he2}扭过${his2}的脖子来亲吻你。`);
				}
			}
		} else {
			t.push(`浑身燥热难耐。${subSlave.slaveName} 一直是个听话的 ${girl2}，`);
			if ((subSlave.mpreg === 1 && canDoAnal(subSlave) && subSlave.anus > 0) || (subSlave.mpreg === 0 && canDoVaginal(subSlave) && subSlave.vagina > 0)) {
				t.push(`于是你戴上假阳具，上了${him2}`);
				if (V.PC.belly >= 5000) {
					if (subSlave.belly >= 300000) {
						t.push(`越过${his2}自己的${subBelly}肚子。这种不适并不会困扰${him2}，因为这意味着${he2}能享受你自己隆起的腹部摩擦${his2}后腰的感觉`);
					} else {
						t.push(`在书桌边缘。${He2}并不介意坚硬表面，尤其当这意味着你怀孕的腹部正压着${his2} ${subBelly}自己的`);
					}
					t.push(`当你慵懒地接纳${him2}时。`);
				} else {
					t.push(`在沙发上侧身相拥，好让${his2}`);
					if (subSlave.belly >= 300000) {
						t.push(`巨大的孕腹可以垂在你两腿之间、朝向地面，而你慵懒地接纳${him2}。你尽可能把双臂环在${his2}腰间，`);
					} else {
						t.push(`${subBelly}沉重的腹部可以舒适地靠在你慵懒地抱着的${him2}上。你用双臂环抱着${his2}的胸部，托住两个乳房，`);
					}
					t.push(`而${he2}把${his2}的脖子扭回来吻你。`);
				}
				if (subSlave.mpreg === 0 && canDoVaginal(subSlave) && subSlave.vagina > 0) {
					seX(subSlave, "vaginal", V.PC, "penetrative");
				} else if (canDoAnal(subSlave) && subSlave.anus > 0 && subSlave.mpreg === 1) {
					seX(subSlave, "anal", V.PC, "penetrative");
				}
			} else {
				t.push(`但${his2}的受孕之穴目前不能碰，所以${he2}只好退而求其次，依偎温存一番。你在沙发上抱住${him2}，`);
				if (V.PC.belly >= 5000) {
					t.push(`尽可能地贴近你自己的怀孕状态，慵懒地抚摸着${him2}；一只手臂绕到背后抚摸着${his2}的乳房，另一只手臂则在丰腴的隆起之间来回游走。你们两人共享了一个深情的吻，你们的肚子相互摩擦着。`);
				} else {
					t.push(`侧躺搂抱，使${his2}`);
					if (subSlave.belly >= 300000) {
						t.push(`巨大的孕腹可以垂在你双腿之间、朝地面坠去，而你慵懒地抚摸着 ${him2}。你尽可能把双臂环在 ${his2} 的腰腹上，细细品味掌下的动静，`);
					} else {
						t.push(`${subBelly}沉重的肚子可以舒服地歇着，你慵懒地爱抚着${him2}。你一只手臂环着${his2}的腰，揉捏着${his2}${subBelly}的肚子，另一只手则抚弄着${his2}的乳房，`);
					}
					t.push(`同时${he2}扭过${his2}的脖子来亲吻你。`);
				}
			}
		}
		t.push(`在你们两人都结束之后，${he2}心满意足地对你微笑着离开，你注意到`);
		t.push(contextualIntro(subSlave, eventSlave, true));
		t.push(`在你办公室门口。你把 ${him} 叫了进来。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if ((eventSlave.dick > 0) && (eventSlave.chastityPenis === 1)) {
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
		t.push(`看起来，在你享受身怀六甲的${subSlave.slaveName}时，${he}路过并发现了`);
		if (canSee(eventSlave)) {
			t.push(`sight`);
		} else if (canHear(eventSlave)) {
			t.push(`sounds`);
		} else {
			t.push(`sensations`);
		}
		t.push(`相当引人入胜。可以选择鼓励这种迷恋，或者暂时引导${him}远离它。`);


		App.Events.addParagraph(node, t);

		const responses = [];
		if (canPenetrate(eventSlave) && ((V.PC.preg >= 28 && V.PC.pregMood === 2) || V.PC.preg >= 36) && eventSlave.belly < 5000 && V.PC.vagina > 0) {
			responses.push(new App.Events.Result(`让${him}体验一次充满情欲的怀孕性爱，以满足你的性欲`, sate, "此选项会穿透你"));
		}

		if (isFertile(eventSlave, true) || ((eventSlave.ovaries === 1 || eventSlave.mpreg === 1) && eventSlave.pubertyXX === 0)) {
			responses.push(new App.Events.Result(`把${him}变成另一个生育妓女`, turnFertility));
		} else if (eventSlave.preg > 0) {
			responses.push(new App.Events.Result(`将 ${him} 转变为另一个怀孕成瘾的妓女`, turnPregnancy));
		} else if (V.PC.belly >= 5000) {
			responses.push(new App.Events.Result(`将${his}的兴趣调教成对怀孕的痴迷`, temperPregnancy));
		} else if (canAchieveErection(eventSlave)) {
			responses.push(new App.Events.Result(`将${his}的兴趣调教成受孕执念`, temperImpregnation, (isPlayerReceptive(eventSlave) && V.PC.vagina > 0 && canImpreg(V.PC, eventSlave)) ? "这个选项可能导致你怀孕" : null));
		} else {
			responses.push(new App.Events.Result(`尽管${his}不育，仍将${him}变成另一个生育妓女`, turnBarren, ));
		}
		responses.push(new App.Events.Result(`暂时引导${him}远离生育执念`, steer));

		App.Events.addResponses(node, responses);

		function turnIntro() {
			t = [];
			if (!canTalk(eventSlave)) {
				if (eventSlave.accent >= 3) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`${He} 花了漫长而令人沮丧的时间，才让 ${him} 明白：${he} 希望你能让 ${him} 感受到你刚才让 ${subSlave.slaveName} 感受到的那种感觉，因为 ${he} 不知道 ${V.language} 语中该怎么说，也没有手来做手势。`);
					} else {
						t.push(`${He} 笨拙地用手势解释：${he} 希望你能让 ${him} 感受到你刚才让 ${subSlave.slaveName} 感受到的那种感觉，因为 ${he} 不知道 ${V.language} 语中该怎么说。`);
					}
				} else if (eventSlave.voice === 0) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`${He}既不会说话也没有手，所以${him}花了漫长而令人沮丧的时间才表达出${he}想要`);
					} else {
						t.push(`${He}不能说话，所以${he}用手势询问`);
					}
					t.push(`你让${him}感受到你刚刚让${subSlave.slaveName}感受到的。`);
				} else {
					t.push(`${He} can't form`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`话语，而且没有手，所以${him}要花很长、令人沮丧的时间来传达${he}想要`);
					} else {
						t.push(`言语，所以${he}用手势来询问`);
					}
					t.push(`你让${him}感受到你刚刚让${subSlave.slaveName}感受到的。`);
				}
			} else {
				if (eventSlave.lips > 70) {
					t.push(`${He} 用${his}那专门吸屌的厚嘴唇问道，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					t.push(`${He} 透过${his}显眼的口部穿孔问道，`);
				} else {
					t.push(`${He} asks,`);
				}
				t.push(Spoken(eventSlave, `"${capFirstChar(master)}，我能——我能变成——我能像，你知道的，那样吗？"`));
			}
			t.push(`你让${him}说得更明确些，于是${he}又试了一次：`);
			return t;
		}

		function turnFertility() {
			t = [];

			t.push(...turnIntro());
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he} 扭动着身体，直到 ${his}`);
				if (eventSlave.mpreg === 1) {
					t.push(`ass`);
				}
				t.push(`阴蒂正对着你。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he} 疯狂地比划着怀孕的肚子，并淫秽地朝${his}做手势`);
				if (eventSlave.mpreg === 1) {
					t.push(`屁眼。`);
				} else {
					t.push(`cunt.`);
				}
			} else {
				t.push(Spoken(eventSlave, `"请让我怀上，${master}！"`));
			}
			t.push(`你把 ${him} 按倒在桌上，揉`);
			if (V.PC.dick !== 0) {
				t.push(`your hard dick`);
			} else {
				t.push(`a squirt dildo`);
			}
			if (eventSlave.mpreg === 1) {
				if (canDoAnal(eventSlave)) {
					t.push(`around ${his} asspussy,`);
				} else {
					t.push(`between ${his} buttocks,`);
				}
			} else {
				if (canDoVaginal(eventSlave)) {
					t.push(`along ${his} pussylips,`);
				} else {
					t.push(`贴着${his}大腿内侧，`);
				}
			}
			t.push(`并问 ${he} 是否想让你让 ${him} 怀孕。${He} 几乎贴在 ${himself} 身边，因这种挑逗而颤抖，但还没等 ${he} 回答，`);
			if (eventSlave.mpreg === 1) {
				if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					t.push(`you slide`);
					if (V.PC.dick === 0) {
						t.push(`a strap-on`);
					} else {
						t.push(`your cock`);
					}
					t.push(`插进 ${his} 的后庭，猛干 ${him}，让 ${him} 乞求接下来的欢愉。`);
					if (V.PC.dick !== 0) {
						t.push(`当你开始感觉到你的高潮即将到来时,`);
					} else {
						t.push(`一旦你尽情享受之后，`);
					}
					t.push(`你告诉 ${him}，怀孕是对非常优秀的奴隶的非常特别的奖赏，你也许有一天会给 ${him}——但 ${he} 还不配得到它。说完，你从 ${his} 的屁股里滑出来，并往 ${his} 的背上涂抹着`);
					if (V.PC.dick !== 0) {
						t.push(`your cum.`);
					} else {
						t.push(`从 dildo 喷出几滴液体。`);
					}
					t.push(VCheck.Anal(eventSlave, 1));
				} else {
					t.push(`你告诉 ${him}，怀孕是对非常优秀的奴隶的特别奖励，也许有一天你会把它赐给 ${him}——但 ${he} 还不配得到。说完，你的双手抚过颤抖的奴隶的腹部；比划着它因怀上孩子而隆起，把 ${him} 推过了临界点。`);
				}
			} else {
				if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					t.push(`you slide`);
					if (V.PC.dick === 0) {
						t.push(`a strap-on`);
					} else {
						t.push(`your cock`);
					}
					t.push(`进入 ${his} 的阴道，给 ${him} 一次让 ${him} 为接下来的事情苦苦哀求的猛烈冲击。`);
					if (V.PC.dick !== 0) {
						t.push(`当你开始感觉到你的高潮即将到来时,`);
					} else {
						t.push(`一旦你尽情享受之后，`);
					}
					t.push(`你告诉${him}，怀孕是对非常优秀的奴隶的一种非常特殊的奖励，也许有一天你会把它给予${him}——但那${he}还配不上。说完，你滑出${his}的阴道，用颜料在颤抖的奴隶腹部涂抹`);
					if (V.PC.dick !== 0) {
						t.push(`your cum.`);
					} else {
						t.push(`从 dildo 喷出几滴液体。`);
					}
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					t.push(`你告诉 ${him}，怀孕是对非常优秀的奴隶的特别奖励，也许有一天你会把它赐给 ${him}——但 ${he} 还不配得到。说完，你的双手抚过颤抖的奴隶的腹部；比划着它因怀上孩子而隆起，把 ${him} 推过了临界点。`);
				}
			}
			t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span>，而且<span class="fetish gain">${he}迫切地想要怀孕。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "pregnancy";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function turnPregnancy() {
			t = [];

			t.push(...turnIntro());
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he} 扭动着身体，直到 ${his}`);
				if (eventSlave.mpreg === 1) {
					t.push(`ass`);
				}
				t.push(`阴蒂正对着你。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he}`);
				if (eventSlave.belly >= 1500) {
					t.push(`抚摸${his}${bellyAdjective(eventSlave)}`);
				} else {
					t.push(`疯狂地比划着一个怀孕的`);
				}
				t.push(`肚子，并淫荡地朝${his}做手势`);
				if (eventSlave.mpreg === 1) {
					t.push(`屁眼。`);
				} else {
					t.push(`cunt.`);
				}
			} else {
				t.push(Spoken(eventSlave, `"请让我怀上，${master}！"`));
			}
			t.push(`你让${him}坐到沙发上，手沿着${his}的腹部抚过，提醒${him}，${he}已经怀孕了，再努力让${him}多怀上也无法满足${his}的渴望。不过，${he}已经解决了怀孕这一部分，${he}要感到完整，只需要用${his}孕态的身体取悦你。${He}意识到这一点，因期待而颤抖，而你`);
			if (eventSlave.belly >= 300000 || (V.PC.belly+eventSlave.belly >= 30000)) {
				t.push(`把${him}转过来以配合`);
				if (eventSlave.belly >= 300000) {
					t.push(`${his} belly`);
				} else {
					t.push(`your pregnancy`);
				}
				t.push(`and`);
			}
			if (eventSlave.mpreg === 1) {
				if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					t.push(`slide your`);
					if (V.PC.dick === 0) {
						t.push(`strap-on`);
					} else {
						t.push(`cock`);
					}
					t.push(`进入 ${his} 的臀部。你俯身用手抚摸颤抖的奴隶的腹部，专注于繁殖这个已经非常肥沃的母狗。`);
					if (V.PC.dick !== 0) {
						t.push(`当你开始感觉到你的高潮即将到来时,`);
					} else {
						t.push(`一旦你尽情享受之后，`);
					}
					t.push(`你告诉${him}，怀孕是对非常优秀的奴隶的特别奖赏，如果${he}继续做个好${girl}，你一定会让${him}怀上孩子。说完，你将自己整根没入，`);
					if (V.PC.dick !== 0) {
						t.push(`用你的精液淹没 ${his} 的直肠。`);
					} else {
						t.push(`反复将精液注入到 ${his} 的肠道中。`);
					}
					t.push(VCheck.Anal(eventSlave, 1));
				} else {
					t.push(`你告诉${him}，怀孕是对非常优秀的奴隶的特别奖励，如果${he}继续做个好${girl}，你一定会让${him}一直大着肚子怀孩子。说着，你的手抚过这个颤抖奴隶的${bellyAdjective(eventSlave)}腹部，比划着它因孩子而膨胀到淫靡的尺寸，把${him}推过了极限。`);
				}
			} else {
				if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					t.push(`slide your`);
					if (V.PC.dick === 0) {
						t.push(`strap-on`);
					} else {
						t.push(`cock`);
					}
					t.push(`进入 ${his} 的阴道。你俯身用手抚摸颤抖的奴隶的腹部，专注于繁殖这个已经非常肥沃的母狗。`);
					if (V.PC.dick !== 0) {
						t.push(`当你开始感觉到高潮即将到来时,`);
					} else {
						t.push(`一旦你尽情享受之后，`);
					}
					t.push(`你告诉${him}，怀孕是对非常优秀的奴隶的特别奖赏，如果${he}继续做个好${girl}，你一定会让${him}怀上孩子。说完，你将自己整根没入，`);
					if (V.PC.dick !== 0) {
						t.push(`用你的精液淹没 ${his} 的阴道。`);
					} else {
						t.push(`反复将精液注入${him}，直到它从你的玩具周围流出来。`);
					}
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					t.push(`你告诉${him}，怀孕是对非常优秀的奴隶的特别奖励，如果${he}继续做个好${girl}，你一定会让${him}一直大着肚子怀孩子。说着，你的手抚过这个颤抖奴隶的${bellyAdjective(eventSlave)}腹部，比划着它因孩子而膨胀到淫靡的尺寸，把${him}推过了极限。`);
				}
			}
			t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span>，而且<span class="fetish gain">${he}迫切地想要怀孕。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "pregnancy";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function temperIntro(kink1 = "insemination", kink2 = "sex"){
			t = [];

			if (!canTalk(eventSlave)) {
				if (eventSlave.accent >= 3) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`${him}花了漫长而令人沮丧的时间才表达清楚${he}对怀孕着迷，因为${he}不知道诸如${kink1}和隆起腹部这类事物的${V.language}说法，也没有手可以用来比划。`);
					} else {
						t.push(`${He} 笨拙地比划着解释，说 ${he} 对怀孕很着迷，因为 ${he} 不知道 ${V.language} 语中表示 ${kink1} 和大肚子之类事物的词汇。`);
					}
				} else if (eventSlave.voice === 0) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`${He} 又哑又没有手，因此 ${him} 要花上漫长而令人沮丧的时间才能传达出 ${he}'s 对怀孕很着迷。`);
					} else {
						t.push(`${He}是哑巴，所以${he}用手势向怀孕的${kink2}传达${his}的爱慕之情。`);
					}
				} else {
					t.push(`${He} can't form`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`无法言语且没有手，因此 ${him} 要花上漫长而令人沮丧的时间才能表达出 ${he} 对怀孕着迷。`);
					} else {
						t.push(`语言，所以 ${he} 用手势向怀孕的 ${kink2} 传达 ${his} 的爱慕。`);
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
				t.push(Spoken(eventSlave, `"${capFirstChar(master)}，我不知道。我只是觉得那真的很性感。"`));
			}
			return t;
		}

		function temperPregnancy() {
			t = [];

			t.push(...temperIntro("gravid", "figure"));
			t.push(`你轻轻把怀孕的身子放到沙发上，问${him}，${he}是否也想怀孕；当${he}开始回答时，你哼了一声，揉着你的`);
			if (V.PC.belly >= 120000) {
				t.push(`用双手捧着巨大的孕肚`);
			} else if (V.PC.belly >= 100000) {
				t.push(`massive baby bump`);
			} else if (V.PC.belly >= 60000) {
				t.push(`giant baby bump`);
			} else if (V.PC.belly >= 15000) {
				t.push(`huge baby bump`);
			} else if (V.PC.belly >= 10000) {
				t.push(`big baby bump`);
			} else if (V.PC.belly >= 5000) {
				t.push(`baby bump`);
			}
			t.push(`在告知${him}之前`);
			if (V.PC.pregType > 1) {
				t.push(`they've`);
			} else {
				t.push(`your child's`);
			}
			t.push(`最近一直这么活跃。你继续抚摸自己的孕肚，看着 ${his} 的脸越来越红，直到 ${he} 组织出回应：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				if (canPenetrate(eventSlave)) {
					t.push(`${he}扭动身体，直到${his}勃起的阴茎正对着你。`);
				} else {
					t.push(`${he} 竭尽${his}所能，朝你怀孕的腹部示意。`);
				}
			} else if (!canTalk(eventSlave)) {
				t.push(`${he} 指着你隆起的肚子，随后因情欲而颤抖。`);
			} else {
				t.push(Spoken(eventSlave, `"你太性感了，${master}！"`));
			}
			t.push(`你告诉 ${him}，能花时间陪伴你隆起的孕肚是对非常优秀的奴隶的特别奖赏，如果 ${he} 继续做个好 ${girl}，你会确保 ${he} 有机会尽情呵护它。说着，你把 ${him} 拉过来，将 ${him} 搂到自己的肚子上，让 ${him} 彻底失控。`);
			t.push(`<span class="devotion inc">${He} 对你更加忠诚了，</span> 而 <span class="fetish gain">${he} 则养成了怀孕癖好。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "pregnancy";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function temperImpregnation() {
			t = [];

			t.push(...temperIntro("impregnation"));
			t.push(`你问${him}，${he}是否也想怀孕，${he}红了脸，随后摇了摇${his}头。你逼着${him}给出一个回应：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he}扭动身体，直到${his}勃起的阴茎正对着你。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he}模仿出怀孕的肚子，然后抚摸着${his}的阴茎。`);
			} else {
				t.push(Spoken(eventSlave, `"我很想让某个人怀上孩子，${master}！"`));
			}
			if (isPlayerReceptive(eventSlave)) {
				if (V.PC.vagina === 0) {
					t.push(`你把${him}拉到沙发上，开始给${him}打飞机，并问${he}是否想让一个女孩怀孕。${He}几乎无法控制${himself}自己了，因这挑逗而颤抖，但在${he}能回答之前，你告诉${him}你的小穴还没被用过，而且你打算暂时保持这样。第一次插入你是对唯一最优秀奴隶的非常特别的奖励，而${he}还不配得到……但你挑逗地吊着未来可能的希望。说完，你加快速度，直到${he}把精液喷到${his}自己的肚子上。`);
				} else {
					t.push(`You push ${him} 到沙发上，将自己与 ${his} throbbing erection, and ask if ${he} wants to impregnate a girl. ${He}'s almost beside ${himself}, shuddering at the titillation, but before ${he} can answer, you tell ${him} that getting to use ${his} 鸡巴是对非常优秀的奴隶的特别奖励，你可能会把它给 ${him} one day — but that ${he} doesn't deserve it yet. With that, you tease the tip of ${his} penis with your pussy; a clear mistake, as this sets ${him} over the edge. ${He} 只能无言地喘息，因为刚刚不小心射在了 ${his} ${getWrittenTitle(eventSlave)}, something you take full advantage of. You clearly inform ${him} that you were fertile. <span style="italic">Were.</span> 你继续挑逗这位正处于萌芽期的怀孕癖好者，描述你身怀六甲会多么辛苦，以及如何 ${he} 最好打算承担责任。 ${He} 忍受不住，又喷出一股精液，这次喷到了 ${himself};`);
					if (canGetPregnant(V.PC)) {
						tryKnockMeUp(V.PC, 20, 0, eventSlave);
						t.push(`你不会再拿${him}冒险了。`);
					} else {
						t.push(`你现在其实不能怀孕，但${he}不需要知道这一点。`);
					}
				}
			} else {
				t.push(`你把${him}拉到沙发上，开始给${him}打飞机，并问${he}是否想让一个女孩怀孕。${He}几乎无法控制${himself}自己了，因这挑逗而颤抖，但在${he}能回答之前，你告诉${him}，能使用${his}的鸡巴是对非常优秀奴隶的非常特别的奖励，你也许有一天会给${him}——但${he}还不配得到。说完，你加快速度，直到${he}把精液喷到${his}自己的肚子上。`);
			}
			t.push(`<span class="devotion inc">${He} 对你更加忠诚了，</span> 而 <span class="fetish gain">${he} 则养成了怀孕癖好。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "pregnancy";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function turnBarren() {
			t = [];

			t.push(...temperIntro());
			t.push(`你问${him}，${he}是否也想怀孕，${he}脸红了，知道${he}不能。你强迫${him}组织一个回答：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he} 扭动着身体，直到 ${his}`);
				if (eventSlave.mpreg === 1) {
					t.push(`ass`);
				}
				t.push(`阴蒂正对着你。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he} 模仿怀孕的肚子，并用手势表示兴奋。`);
			} else {
				t.push(Spoken(eventSlave, `“我很想怀孕，${master}！”`));
			}
			t.push(`你把${him}按到桌子上，用你硬挺的鸡巴在${his}湿滑的大腿之间摩擦，并问${he}是否想让你让${him}怀孕。${He}几乎无法控制${himself}自己了，因这挑逗而颤抖，但在${he}能回答之前，你告诉${him}那是个毫无意义的梦，${he}永远不会怀孕，但这并不意味着${he}不能操怀孕的女孩。或者能生育的女孩。也许你甚至会花时间与${him}模拟怀孕，如果${he}表现得特别好，你一边说一边用手抚过颤抖奴隶的肚子。<span class="devotion inc">${He}对你更加忠诚了，</span>而<span class="fetish gain">${he}产生了怀孕癖。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "pregnancy";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function sate() {
			t = [];

			t.push(...temperIntro());
			if (V.PC.pregMood === 2) {
				t.push(`你问${him}，${he}是否会因孕期性爱而兴奋，这让${him}脸红了。在${he}来得及组织回答之前，你已经把${him}按在地板上，压在你这`);
				if (V.PC.belly >= 100000) {
					t.push(`crushingly`);
				}
				t.push(`沉甸甸的孕腹之下，${his}的阴茎深深插在你饥渴的蜜穴里。你抛开所有铺垫，又长又狠地骑乘${him}，直到${he}精疲力竭、你的性欲也稍稍减退。等你终于把${him}从你的欲望中放开时，${he}几乎站不起来`);
				if (hasBothLegs(eventSlave)) {
					t.push(`to ${his} feet`);
				} else {
					t.push(`up`);
				}
				t.push(`you may have ridden ${him} <span class="health dec">a little too hard.</span> 你提醒 ${him} that ${he} was saying something; in response,`);
				if (!canTalk(eventSlave)) {
					t.push(`${he}用手势比划出一个怀孕的肚子，你的孕肚，并用动作表示${he}在${him}上面时有多么享受。`);
				} else {
					t.push(Spoken(eventSlave, `“和怀孕的 ${master} 做爱最棒了！”`));
				}
				t.push(`${He}变得<span class="devotion inc">对你更加忠诚，</span><span class="gold">多半是出于对你性欲的恐惧，</span>但<span class="fetish gain">也新添了对孕期的迷恋，</span>尽管你变得有些霸道。`);
				eventSlave.devotion += 4;
				eventSlave.trust -= 4;
				healthDamage(eventSlave, 5);
				seX(eventSlave, "penetrative", V.PC, "vaginal", 3);
			} else if (V.PC.pregMood === 1) {
				t.push(`你问${him}，即使有着这样的……，${he}是否觉得你有吸引力`);
				if (V.PC.belly >= 100000) {
					t.push(`massive`);
				} else if (V.PC.belly >= 60000) {
					t.push(`giant`);
				} else if (V.PC.belly >= 15000) {
					t.push(`huge`);
				} else if (V.PC.belly >= 10000) {
					t.push(`big`);
				}
				t.push(`腹部，${he}脸红了，知道${he}无法拒绝。你和善地再次询问${him}，催促${him}组织回答：`);
				if (!canTalk(eventSlave)) {
					t.push(`${he}模仿着怀孕的肚子，你的怀孕肚子，并用手势表示兴奋。`);
				} else {
					t.push(Spoken(eventSlave, `“我当然觉得你有吸引力，${master}，但你肚子鼓得那么远，还有你使用我们时它动起来的样子……最近这让我太兴奋了！”`));
				}
				t.push(`你摇摇摆摆地走到沙发前，慢慢坐下去，双腿大大分开，露出隐隐作痛的私处。${He}几乎控制不住${himself}自己，因这邀请而颤抖，但还没等${he}回应，你就挣扎着向前，把${him}拉到自己身上。${He}不再浪费时间说话，而是${his}竭力把${his}的注意力分在填满你的蜜穴和揉弄你隆起的孕腹之间。你处在这样的荷尔蒙状态下，精神上根本无法控制${his}的动作，但${he}没有越过${his}的界限，尽职尽责地让你达到了高潮。更妙的是，${he}满足之后，${he}仍没有离开你脆弱的身侧，反而依偎过来，与${his}多产的${getWrittenTitle(eventSlave)}享受一段事后的温存时光。`);
				t.push(`${He}对您<span class="devotion inc">更加忠诚了，</span><span class="mediumaquamarine">更加信任您了，</span>而且<span class="fetish gain">${he}养成了怀孕癖。</span>`);
				eventSlave.devotion += 6;
				eventSlave.trust += 4;
				seX(eventSlave, "penetrative", V.PC, "vaginal");
			} else {
				t.push(`你命令 ${him} 躺到沙发上，这是一道命令 ${he} follows dutifully. You correct ${him}; ${he} should be on ${his} back for what's to come. ${He}'s almost beside ${himself}, 一想到怀孕时的性爱便浑身颤抖，但首先，你问 ${him} 被这样一个身怀六甲的女人骑乘的念头是否让 ${him} on. ${He} turns red, but before ${he} 还没来得及想好怎么回答，你已经 ${his} telltale erection lined up with your needy pussy. You force ${him} to frame a response:`);
				if (!canTalk(eventSlave)) {
					t.push(`${he}只得点了点头，然后你便贯穿在${his}的阴茎上。这事无论如何都会发生。`);
				} else {
					t.push(Spoken(eventSlave, `“是的，${master}，那一定感觉太——”`), `当你在${his}的阴茎上猛地坐下时，${his}的声音一哽。${His}的回答其实无关紧要，因为${his}的鸡巴早已吐露了${his}的心思。`);
				}
				t.push(`你开始骑乘${him}，急切地想挠一挠近来一直纠缠你的日益增长的痒意，却发现${his}`);
				if (hasAnyArms(eventSlave)) {
					t.push(`手${hasBothArms(eventSlave) ? "s" : ""}抚摸着你的`);
				} else {
					t.push(`face nuzzling your`);
				}
				if (V.PC.belly >= 100000) {
					t.push(`massive`);
				} else if (V.PC.belly >= 60000) {
					t.push(`giant`);
				} else if (V.PC.belly >= 15000) {
					t.push(`huge`);
				} else if (V.PC.belly >= 10000) {
					t.push(`big`);
				}
				t.push(`你上下颠动时，孕肚也随之起伏。${He}主动配合着被这样使用，这并不令你意外，但${his}对你腹部的兴趣正是你想看到的。你已经<span class="fetish gain">驱使${him}接受了${his}怀孕癖。</span>当你从${him}身上下来时，你提醒${him}，能够这样满足${his}`);
				t.push(`${getWrittenTitle(eventSlave)}日益增长的性欲能这样得到满足，是对非常优秀的奴隶的特别奖赏，${him}最好还是留在你的恩宠之中。<span class="devotion inc">${He}全心全意地赞同。</span>`);
				eventSlave.devotion += 6;
				seX(eventSlave, "penetrative", V.PC, "vaginal");
			}
			eventSlave.fetish = "pregnancy";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function steer() {
			t = [];
			let blueballs = false;
			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对怀孕的兴趣之前叫来 ${eventSlave.slaveName}，和`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`gently fuck ${him}`);
				if (V.PC.dick === 0) {
					t.push(`with a strap-on`);
				}
				if (eventSlave.mpreg === 1) {
					t.push(`明确地把性与生育分离开来。`);
				} else {
					t.push(`直到${he}次高潮，明确表明对于${him}来说，繁殖的想法完全不是感到愉悦的必要条件。`);
					blueballs = (V.PC.dick && canGetPregnant(eventSlave, !fertKnown(eventSlave)));
				}
				seX(eventSlave, "vaginal", V.PC, "penetrative");
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(`温柔地 fucking ${his} 的屁股`);
				if (V.PC.dick === 0) {
					t.push(`with a strap-on`);
				}
				t.push(`until ${he} orgasms,`);
				if (eventSlave.mpreg === 1) {
					t.push(`直到${he}次高潮，明确表明对于${him}来说，繁殖的想法完全不是感到愉悦的必要条件。`);
					blueballs = (V.PC.dick && canGetPregnant(eventSlave, !fertKnown(eventSlave)));
				} else {
					t.push(`明确地把性与生育分离开来。`);
				}
				seX(eventSlave, "anal", V.PC, "penetrative");
			} else {
				t.push(`温柔地挑逗 ${him} 直到 ${he} 达到高潮，明确表示对于 ${him} 来说，繁殖的想法完全不是感到愉悦的必要条件。`);
			}
			t.push(`你会留意 ${him}，而经过这次纠正，<span class="devotion inc">${he} 会对你更加顺从。</span>`);
			if (blueballs) {
				t.push(`你等到 ${he} 听不到之后才失去镇定，把积压已久的东西释放出来。让这样一个前途未卜的奴隶冒怀孕的风险，肯定会让 ${his} 的心理发展复杂化，所以有时候负担不得不承担起来。`);
			}
			eventSlave.devotion += 4;
			return t;
		}
	}
};
