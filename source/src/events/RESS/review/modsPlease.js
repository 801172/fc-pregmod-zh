App.Events.RESSModsPlease = class RESSModsPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.modRequestsAllowed > 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.trust > 50,
				s => s.devotion > 20,
				s => s.dick !== 0 || s.vagina !== -1,
				s => s.nipples !== "fuckable",
				s => s.rules.speech === "permissive",
				s => s.piercing.corset.weight === 0,
				s => s.piercing.tongue.weight === 0,
				s => s.piercing.anus.weight === 0,
				s => s.piercing.nipple.weight === 0,
				s => s.piercing.dick.weight === 0,
				s => s.piercing.vagina.weight === 0,
				s => s.lipsTat === 0 || s.lipsTat === "none",
				s => s.vaginaTat === 0 || s.vaginaTat === "none",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`是个如此优秀的${SlaveTitle(eventSlave)}，以至于${he}很享受被检查，即使检查不会立刻演变成性爱。此刻，${he}正惬意地沐浴在你的目光下，急切地展示着每一处`
		);
		if (V.showInches === 2) {
			r.push(`inch`);
		} else {
			r.push(`centimeter`);
		}
		r.push(`与 ${his} 裸露的身体一起。 ${He} 对 ${his} 的外表充满信心，并且非常乐意与你分享。`);
		App.Events.addParagraph(node, r);

		r = [];
		if (canSee(eventSlave)) {
			r.push(`Seeing`);
		} else {
			r.push(`Feeling`);
		}
		r.push(`你专注的凝视，${he}`);
		if (SlaveStatsChecker.checkForLisp(eventSlave)) {
			r.push(`lisps,`);
		} else {
			r.push(`asks,`);
		}
		r.push(Spoken(eventSlave, `"${Master}，我能向您请求一件事吗？"`));

		r.push(`At your`);
		if (canSee(eventSlave)) {
			r.push(`nod,`);
		} else {
			r.push(`acknowledgment,`);
		}
		r.push(he);
		if (eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE) {
			if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				r.push(
					`顺从地打了个寒颤，然后转身向你展示${his}裸露的背部。`,
					Spoken(eventSlave, `"${Master}，我可以做束腰穿孔吗？我很想感觉更，呃，被束缚。被绑起来。可以吗？"`)
				);
				r.push(`${He} 娇媚地等着你的回答，`);
				if (canSee(eventSlave)) {
					r.push(`${his} ${App.Desc.eyesColor(eventSlave)} 巨大。`);
				} else {
					r.push(`${his} 脸上露出乞求的神情。`);
				}
			} else if (eventSlave.fetish === "cumslut") {
				r.push(
					`给你一个湿吻。`,
					Spoken(eventSlave, `"${Master}，我可以打舌钉吗？这会让我的口交技术更上一层楼。求你了？"`)
				);
				r.push(`${He} 把 ${his} 的舌头伸出来，方便你看到 ${his} 最喜欢的fuckhole，以及 ${his} 饥饿的喉咙。`);
			} else if (eventSlave.fetish === "humiliation") {
				r.push(`blushes with humiliation.`,
					Spoken(eventSlave, `"${Master}，我能要个……纹、纹身吗？就、就纹在脸上。要凶狠的那种。求你了？"`)
				);
				r.push(`${He} 垂下 ${his} 的头。`);
			} else if (eventSlave.fetish === "buttslut") {
				r.push(`转过身来展示${his}最喜欢的性器官，弯下腰`);
				if (eventSlave.belly >= 5000) {
					r.push(`以${he}使用${his} ${belly}所能达到的最远程度`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`belly in the way`);
				} else {
					r.push(`farther than usual`);
				}
				r.push(`以标示它与……之间的区域`);
				if (eventSlave.vagina > -1) {
					r.push(`${his} cunt.`);
				} else if (eventSlave.balls > 0 && eventSlave.scrotum > 0) {
					r.push(`${his} ballsack.`);
				} else if (eventSlave.dick === 0) {
					r.push(`${his}平滑无特色的阴部及其小阴唇。`);
				} else {
					r.push(`${his}柔软的阴蒂根部。`);
				}
				r.push(Spoken(eventSlave, `“${Master}，我能在这里打个孔吗？就在我屁眼下面？这会让我随时准备好被肛交。我是说，比我现在更准备好。可以吗？”`));
				r.push(`这个不知羞耻的屁股奴开始意味深长地眨动${his}肛门。`);
			} else if (eventSlave.fetish === "boobs") {
				r.push(`扭动${his}的肩膀，让${his}的乳房动起来。`,
					Spoken(eventSlave, `"${Master}，我可以要一些乳头穿刺吗？这会像有人一直不停地玩弄我的乳头。请答应我好吗？"`)
				);
				r.push(`${He}开始卖弄风情地蹦跳。`);
			} else if (eventSlave.fetish === "pregnancy") {
				r.push(`${his}突然脸红，低下头。`);
				if (eventSlave.belly >= 10001) {
					r.push(Spoken(eventSlave, `“${Master}，我可以打个孔吗？就这里？大一点的？”${He}指了指${his}凸出的肚脐。“我感觉这会让我的肚子更受关注，而且我可不想不利用一下我的新凸肚脐。求你了？`));
				} else {
					r.push(Spoken(eventSlave, `"${Master}，我可以纹个身吗？就这里？"`),
						`${He} indicates ${his}`);
					if (eventSlave.belly > 1500) {
						r.push(`rounded belly.`);
					} else {
						r.push(`abdomen.`);
					}
					r.push(Spoken(eventSlave, `"我想要一则让我想要被，呃，填满的广告。`));
					if (eventSlave.pregKnown === 1) {
						r.push(Spoken(eventSlave, `好吧，等我再次排空之后。`));
					}
					r.push(Spoken(eventSlave, `Please?"`));
				}
				r.push(`${He}`);
				if (canSee(eventSlave)) {
					r.push(`looks`);
				} else {
					r.push(`gazes`);
				}
				r.push(`at you hopefully.`);
			} else if (eventSlave.fetish === "dom") {
				r.push(`甩了甩 ${his} 的头，一`);
				if (canSee(eventSlave)) {
					r.push(`gleam in ${his} eye`);
				} else {
					r.push(`${his}脸上露出狡黠的神情`);
				}
				r.push(
					Spoken(eventSlave, `"${Master}，我可以纹个身吗？就这里？"`),
					`${He}指向${his}的眉毛、太阳穴和脸颊。`,
					Spoken(eventSlave, `"如果其他女孩看到我，都说‘我要去和你发生关系’，那会很酷吗？请答应我好吗？"`)
				);
				r.push(`${He}满怀希望地对你微笑。`);
			} else if (eventSlave.fetish === "sadist") {
				r.push(`甩了甩 ${his} 的头，一`);
				if (canSee(eventSlave)) {
					r.push(`${his} 眼中闪过光芒。`);
				} else {
					r.push(`${his} 脸上露出恶意的神情。`);
				}
				if (canAchieveErection(eventSlave)) {
					r.push(Spoken(eventSlave, `“${Master}，我可以做个阴茎穿刺吗？如果我能把它插进另一个女孩体内，我很想`));
					if (canSee(eventSlave)) {
						r.push(Spoken(eventSlave, `see her face`));
					} else {
						r.push(`feel her shudder`);
					}
					r.push(Spoken(eventSlave, `当那多出来的一点点金属滑入${him}体内时。可以吗？"`));
				} else if (eventSlave.dick > 0) {
					r.push(Spoken(eventSlave, `“${Master}，我能打个舌钉吗？要是还能再给别的女孩口交，我真想听听那点金属刮到她时她发出的尖叫。求你了？求你了？”`));
				} else {
					r.push(Spoken(eventSlave, `"${Master}，我可以做阴唇穿孔吗？如果我能和别的女孩磨豆腐，我会很想`));
					if (canSee(eventSlave)) {
						r.push(Spoken(eventSlave, `see her face`));
					} else {
						r.push(Spoken(eventSlave, `feel her shudder`));
					}
					r.push(Spoken(eventSlave, `当那一小块金属摩擦到她的身体时。求你了？"`));
				}
				r.push(`${He}一想到这便颤抖起来，`);
				if (canSee(eventSlave)) {
					r.push(`looking`);
				} else {
					r.push(`gazing`);
				}
				r.push(`at you hopefully.`);
			} else if (eventSlave.fetish === "masochist") {
				r.push(`咬住 ${his} 的下唇，看起来很兴奋。`);
				if (eventSlave.dick > 0) {
					r.push(Spoken(eventSlave, `"${Master}，我可以穿个洞在你的阴茎上吗？直接穿过我的阴茎。哦，天啊，那会很疼。请答应我好吗？"`));
				} else {
					r.push(Spoken(eventSlave, `"${Master}，我可以有一个 pussy 穿刺吗？直接穿过我。哦 f-fuck 会很疼。请吗？"`));
				}
				r.push(`${He}一想到这便打了个寒颤，`);
				if (canSee(eventSlave)) {
					r.push(`looking`);
				} else {
					r.push(`gazing`);
				}
				r.push(`at you hopefully.`);
			}
		} else {
			r.push(`用${his}的眼睛看着你，然后转身一半以展示${his}的胸部侧面。`,
				Spoken(eventSlave, `"${Master}，我可以穿刺我的乳头吗？这很傻气和女孩气，但我想——我想拥有一些傻气和女孩气的东西。请吗？"`));
			r.push(`${He} 娇羞地脸红了，并`);
			if (canSee(eventSlave)) {
				r.push(`looks`);
			} else {
				r.push(`gazes`);
			}
			r.push(`at you hopefully.`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Perform it yourself`, perform),
			new App.Events.Result(`${He} 就 ${he} 现在的样子就已经很美了`, beautiful),
			new App.Events.Result(`不，而且奴隶不应提出此类请求`, no),
		]);

		function perform() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你从办公桌后站起身，朝身体改造工作室走去，`);
			if (canSee(eventSlave)) {
				r.push(`朝……勾了勾手指`);
			} else {
				r.push(`calling`);
			}
			r.push(`${him}在你走的时候说。${He}蹦蹦跳跳地跟着，连声道谢，而当${him}看出你打算亲自做身体艺术时，又再次道谢。${He}蜷进椅子里，在束缚带将${him}绑住时放松下来。要改造一个心甘情愿的${girl}，这些其实并不必要，更别提这么一个热情的，但它们也许能防止${him}畏缩，而且${he}此刻也并不反感被绑着。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你操作着机器，`);
			if (eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE) {
				if (eventSlave.fetish === Fetish.SUBMISSIVE) {
					r.push(`你穿上第一根穿刺，引得${eventSlave.slaveName}发出一声混合着轻微疼痛与彻底臣服的哼声。穿刺的过程持续了很久，奴隶沉入一种软绵无力、神志恍惚的状态，${his}的整个存在完全掌握在你手中。当你终于解开${him}时，${He}几乎已经昏昏欲睡，但${he}还是站起来，`);
					if (canSee(eventSlave)) {
						r.push(`转过身，伸长脖子从镜子里看。`);
					} else {
						r.push(`小心翼翼地摸索${his}的新穿孔。`);
					}
					r.push(`${He} <span class="devotion inc">虔诚地微笑着，</span>，并问你${he}什么时候能痊愈到可以把${he}束紧。`);
					eventSlave.piercing.corset.weight = 1;
				} else if (eventSlave.fetish === "cumslut") {
					r.push(`让${his}张大嘴，然后放上第一个穿孔饰物。${He}在${his}嘴张得那么大的情况下做不出什么面部表情，但有一种淫荡的`);
					if (canSee(eventSlave)) {
						r.push(`glint in ${his} eye`);
					} else {
						r.push(`look on ${his} face`);
					}
					r.push(`当${he}意识到${he}要承受的不止一次时。当你结束后，${he}已经痛得够呛，${he}感激地向${his}做了个手势，<span class="devotion inc">深情地微笑着，</span>并恳求你等${him}痊愈后再试试${he}。`);
					eventSlave.piercing.tongue.weight = 2;
				} else if (eventSlave.fetish === "humiliation") {
					r.push(`启动纹身枪，低沉的嗡嗡声引得${eventSlave.slaveName}发出一声充满期待的呻吟。你在触摸屏上操作着，施展你的艺术才华，在${his}的额头上刻下这名奴隶作为性工具的标记。疼痛剧烈，但${he}忍受了下来，泪水从${his}的眼角飞快地涌出，低沉的呻吟从${his}的喉咙里升起。当${he}终于被允许起身时`);
					if (canSee(eventSlave)) {
						r.push(`并在镜中看到 ${himself}，`);
					} else if (canHear(eventSlave)) {
						r.push(`并专注地听你描述${his}的新面容，`);
					}
					r.push(`${he} 涨红了脸，哭得更凶了，因为${his}知道，自己作为羞辱婊子的身份如今已永久确立。${his}那种深入骨髓的变态自我认知最终<span class="devotion inc">让${him}对你更加亲近。</span>`);
					eventSlave.lipsTat = "degradation";
				} else if (eventSlave.fetish === "buttslut") {
					r.push(`放上一个扩张器，让${his}的双腿和脸颊保持分开，然后开始穿刺。${He}因疼痛而哀鸣，随后当${he}意识到穿刺进行的时间远远超出${he}的预料时，${him}倒吸一口凉气。你在${his}的肛门下方给它打上几个巨大的穿孔，大到${he}永远无法摆脱它们摩擦${his}那淫荡的屁眼。还没完，你又在其周围加上一些小而光滑的饰钉，只为确保没人会误解该往这婊子的哪里操。${He}小心翼翼地起身，但<span class="devotion inc">笑得一副荡妇模样。</span>`);
					eventSlave.piercing.anus.weight = 2;
				} else if (eventSlave.fetish === "boobs") {
					if (eventSlave.nipples.includes("inverted")) {
						r.push(`使用几个执行器刺激${his}的乳头，直到它们几乎完全突出，然后引导它们完全拉出。${He}因疼痛而全心全意地尖叫，不停地喊叫，直到${he}气喘吁吁，放松在束缚中，喘息并哭泣。`);
					} else {
						r.push(`使用其执行器将${his}的乳头拉到最远的位置，迫使${him}发出痛苦的喘息。`);
					}
					r.push(`${He} 原本只期待一个简单的乳头穿孔，每边乳房各一个; what ${he} 得到的却是每边乳头都穿上一组沉重的环。 ${He}'不是受虐狂，所以快感要稍后才会到来，但 ${he} moans as ${he} 感到重量正逐渐加到 ${his} nipples. ${He} rises very carefully, trying to keep ${his} boobs still, and <span class="devotion inc">smiles devotedly</span> at you. Soon enough, ${he}'就能靠走路达到高潮。`);
					eventSlave.piercing.nipple.weight = 2;
				} else if (eventSlave.fetish === "pregnancy") {
					if (eventSlave.belly >= 10001) {
						r.push(`稳住${his} ${belly}的腹部，用现有最大最重的环刺穿${his}的肚脐。有一种淫靡的`);
						if (canSee(eventSlave)) {
							r.push(`glint in ${his} eye`);
						} else {
							r.push(`look on ${his} face`);
						}
						r.push(`当 ${he} 感到新的重量落在 ${his} 腰腹上时，${He} 非常小心地起身，尽量不让 ${his} 的新穿孔移动，<span class="devotion inc">深情地</span>对你微笑。很快，当 ${he} 摇摇摆摆地走过时，所有的目光都会落在 ${his} 的肚子上。`);
						eventSlave.piercing.navel.weight = 2;
					} else {
						r.push(`启动纹身枪，它低沉的嗡鸣声引得${eventSlave.slaveName}发出一声期待的呻吟。你在触摸屏上操作，施展你的艺术才华，美化${his}`);
						if (eventSlave.belly >= 150) {
							r.push(`${belly} stomach`);
						} else {
							r.push(`abdomen`);
						}
						r.push(`以勾引 ${him} 的方式。`);
						if (canSee(eventSlave)) {
							if (eventSlave.belly >= 5000) {
								r.push(`${He}看不见你在${his}腹部下方纹刺什么，但${he}还是努力想看。`);
							} else {
								r.push(`${He}勉强能伸长${his}脖子看清活计，热切地注视着。`);
							}
							r.push(`当你完成后，${he}长时间地盯着${himself}，`);
						} else {
							r.push(`你完成${his}的新纹身后，向${him}详细描述了它。${He}停顿了片刻，`);
						}
						r.push(`a curiously mixed expression on ${his} face. This is ${his} life now; it's permanently a part of ${him}, and <span class="devotion inc">${he} knows it.</span>`);
						eventSlave.vaginaTat = "lewd crest";
					}
				} else if (eventSlave.fetish === "dom") {
					r.push(`启动纹身枪，它低沉的嗡鸣引得 ${eventSlave.slaveName} 发出一声期待的低吟。你在触摸屏上操作，施展自己的艺术才华，让 ${his} 的脸侧布满凶悍的部落纹样。在如此薄而敏感的皮肤上纹身极其疼痛，但 ${he} 忍受了下来，只任由一声低沉而持续的低吼逸出。当 ${he} 终于被允许起身时，${He} 显然已被疼痛折磨得筋疲力尽，但 ${he}`);
					if (canSee(eventSlave)) {
						r.push(`在镜中看着 ${himself}`);
					} else if (canHear(eventSlave)) {
						r.push(`听你的描述`);
					} else {
						r.push(`用${his}的指尖描摹着图案`);
					}
					r.push(`带着<span class="devotion inc">明显的赞许。</span>`);
					eventSlave.lipsTat = "tribal patterns";
				} else if (eventSlave.fetish === "sadist") {
					if (canAchieveErection(eventSlave)) {
						r.push(`抓住 ${his} 最私密的部位，将一组巨大的穿孔钉直接穿过 ${his} 的阴茎。${He} 痛苦地尖叫，叫声持续不断，最后减弱为喘不上气的抽泣。很久以后，当 ${he} 小心翼翼地从椅子上起身时，${he} 看起来并不急着把 ${his} 的阴茎插进任何地方，但 ${he} 还是 <span class="devotion inc">足够感激。</span>`);
						eventSlave.piercing.dick.weight = 2;
					} else if (eventSlave.dick > 0) {
						r.push(`让${his}张大嘴，然后放上第一个穿孔饰物。${He}在${his}嘴张得那么大的情况下做不出什么面部表情，但有一种淫荡的`);
						if (canSee(eventSlave)) {
							r.push(`glint in ${his} eye`);
						} else {
							r.push(`look on ${his} face`);
						}
						r.push(`when ${he} realizes ${he}'s getting more than one. When you're done, ${he}'s sore enough that ${he} gestures ${his} thanks, <span class="devotion inc">smiling devotedly;</span> ${he} looks eager to try out ${his} 在鲜嫩的小穴上新打的穿孔。`);
						eventSlave.piercing.tongue.weight = 2;
					} else {
						r.push(`抓住 ${his} 最私密的部位，将一组巨大的穿孔钉直接穿过 ${his} 的阴唇。${He} 痛苦地尖叫，叫声持续不断，最后减弱为喘不上气的抽泣。很久以后，当 ${he} 小心翼翼地从椅子上起身时，${he} 看起来并不急着去磨蹭任何东西，但 ${he} 还是 <span class="devotion inc">足够感激。</span>`);
						eventSlave.piercing.vagina.weight = 2;
					}
				} else if (eventSlave.fetish === "masochist") {
					r.push(`抓住 ${his} 最私密的部位，将一系列巨大的穿刺直接穿过 ${his}`);
					if (eventSlave.dick > 0) {
						r.push(`茎身的抚弄。`);
						eventSlave.piercing.dick.weight = 2;
					} else {
						r.push(`pussylips.`);
						eventSlave.piercing.vagina.weight = 2;
					}
					r.push(`${He}痛苦地尖叫起来，随后达到了你见过的奴隶高潮中最强烈的一次，${his}每一根纤维都紧绷着对抗束缚。${he}花了很久很久才勉强能呼吸，过度刺激慢慢消退。当你终于让${him}起身时，${he}还没想起该怎么说话，但${his}的目光已经替${him}说了一切。看起来${he}刚刚经历了<span class="devotion inc">最棒的性爱，在${his}一生中。</span>`);
				}
			} else {
				if (eventSlave.nipples.includes("inverted")) {
					r.push(`使用几个执行器刺激${his}的乳头，直到它们几乎完全突出，然后引导它们完全拉出。${He}因疼痛而全心全意地尖叫，不停地喊叫，直到${he}气喘吁吁，放松在束缚中，喘息并哭泣。`);
				} else {
					r.push(`使用其执行器将${his}的乳头拉到最远的位置，迫使${him}发出痛苦的喘息。`);
				}
				r.push(`做完这些后，你给${him}戴上一对简单的杠铃乳环。机器让这件事花的时间比描述它还要短，在一阵震惊的疼痛尖叫后，${he}被放开了。${He}小心地起身，努力让${his}的双乳保持不动，<span class="devotion inc">感激地冲你微笑</span>。${He}`);
				if (canSee(eventSlave)) {
					r.push(`在镜子里瞥了一眼${himself}，`);
				} else {
					r.push(`听着你对 ${him} 的描述，`);
				}
				r.push(`looking pleased.`);
				eventSlave.piercing.nipple.weight = 1;
			}
			eventSlave.devotion += 5; // TODO: consider surgeryDamage
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function beautiful() {
			eventSlave.trust += 4;
			return `你坚定地告诉${him}，${he}就以${he}现在的样子就很美。${He}对这个荒谬而老套的陈述感到脸红并咯咯笑起来。你结束了检查，${he}继续前往${his}生活中作为性奴的下一个项目，<span class="trust inc">感到</span>欣慰和安心，因为你对${he}应该是什么样子已经有了计划。`;
		}

		function no() {
			V.modRequestsAllowed = 0;
			return `你坚定地告诉${him}，你无意对${him}进行身体改造，你的语气传达出你不再允许就这个话题提出进一步的请求。${He}清楚地明白了，看起来有些沮丧，但相信${he}不会因为违反你尚未颁布的规则而受到惩罚。你立即纠正了这个疏忽，指示你的私人助理通知大家，关于身体改造的决定只由你一个人做。`;
		}
	}
};
