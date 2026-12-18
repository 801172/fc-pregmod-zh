App.Events.RESSHyperpregStuck = class RESSHyperpregStuck extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.dick !== 0
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.bellyPreg >= 300000,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl, woman, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		const r = new SpacedTextAccumulator(node);
		r.push(`你收到关于你的……的问题警报`);
		if (eventSlave.broodmother === 2 && eventSlave.preg >= 30) {
			r.push(`hyperbroodmother,`);
		} else if (eventSlave.broodmother === 1 && eventSlave.preg >= 30) {
			r.push(`broodmother,`);
		} else {
			r.push(`debilitatingly pregnant slave,`);
		}
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.addToLast(`. 看来`);
		if (V.pregAccessibility === 1 || V.ballsAccessibility === 1 || V.buttAccessibility === 1 || V.boobAccessibility === 1) {
			r.push(`尽管你改造了顶层公寓以容纳超宽的奴隶，`);
		} else {
			r.push(`由于你还没有改造顶层公寓来容纳${his}这般腰围的奴隶，`);
		}
		r.push(`可怜的${girl}卡在了出口的门框里`);
		if (eventSlave.rules.living === "luxurious") {
			r.push(`${his} 房间。`);
		} else if (eventSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
			r.push(`${his} suite.`);
		} else {
			r.push(`${he}睡觉的宿舍。`);
		}
		r.push(`被指派照顾${him}的仆役们已经连续几周努力让${his}通过这扇特定的门，但一直避免告诉你，因为他们的被监护人`);
		if (eventSlave.devotion > 95) {
			r.push(`不想让你担心。`);
		} else if (eventSlave.devotion > 50) {
			r.push(`担心你会担忧。`);
		} else if (eventSlave.devotion > 20) {
			r.push(`担心你会作何反应。`);
		} else if (eventSlave.trust < -20 && eventSlave.devotion > -10) {
			r.push(`担心你会如何反应。`);
		} else if (eventSlave.trust < -50) {
			r.push(`很害怕你会作何反应。`);
		} else {
			r.push(`争辩说你不可信。`);
		}
		r.push(`你记下要惩罚${his}的看护者，然后亲自去看看${his}的困境。`);
		r.toParagraph();
		r.push(`你到达时看到的景象既令人难以置信又十分有趣。在前往浴场的途中，那名奴隶试图离开`);
		if (eventSlave.rules.living === "luxurious") {
			r.push(`${his} room`);
		} else if (eventSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
			r.push(`${his} suite`);
		} else {
			r.push(`the dorm`);
		}
		r.push(`向后，因此你能将${his}的壮丽景色尽收眼底`);
		if (eventSlave.broodmother === 2 && eventSlave.preg >= 30) {
			r.push(`令人难以置信，淫靡地肿胀的腹部`);
		} else if (eventSlave.broodmother === 1 && eventSlave.preg >= 30) {
			r.push(`巨大、因孕育而膨胀的腹部`);
		} else {
			r.push(`inhumanly gravid belly`);
		}
		r.push(`被过窄的门框挤得生疼，同时框出${his}身体其余部分的迷人背影，包括${his}`);
		if (eventSlave.butt > 5) {
			r.push(`大得令人难以承受的硕大臀瓣。`);
		} else if (eventSlave.butt > 2) {
			r.push(`plush ass.`);
		} else {
			r.push(`cute little ass.`);
		}
		r.toParagraph();
		r.push(`${He} 伸长 ${his} 脖子，越过 ${his} 肩膀瞥了你一眼，投来恳求的目光。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Abuse ${him}`, abuse, virginityWarning()),
			new App.Events.Result(`Fuck ${him}`, fuck, virginityWarning()),
			new App.Events.Result(`Try the 'Butter Strategy'`, butter),
			new App.Events.Result(`让 ${him} 自己去想办法`, leave),
		]);

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		/** @returns {ContainerT} */
		function abuse() {
			const r = new SpacedTextAccumulator();
			r.push(`你靠在墙上，花点时间欣赏奴隶的不适。意识到${his} ${getWrittenTitle(eventSlave)}打算什么也不做，${he}脸红了，开始拉扯${his}的肚子，试图把${himself}弄出来。`);
			if (eventSlave.broodmother === 2 && eventSlave.preg >= 30) {
				r.push(`${His} 的无数后代被 ${his} 的努力唤醒，开始活动，试探着束缚他们的薄薄子宫壁，并使 ${his} 的腹部不祥地悸动。你数着那些在你可怜的超级孕母紧绷身体上轮廓分明的婴儿数量。`);
			} else if (eventSlave.broodmother === 1 && eventSlave.preg >= 30) {
				r.push(`育母吃力地呻吟着，设法把${his}的肚子从门口稍微再拉出来一点，但这一用力反而只是把它卡得更紧。额外的压力使它不祥地鼓胀起来。`);
			} else {
				r.push(`怀有巨大身孕的奴隶的肚子因假性宫缩而紧缩，${he}拉了几下`);
				if (V.showInches === 2) {
					r.push(`inches`);
				} else {
					r.push(`centimeters`);
				}
				r.push(`进一步探出门框，随后又膨胀起来，让${his}更加无可救药地卡住`);
			}
			r.toParagraph();
			if (!canTalk(eventSlave)) {
				r.push(`${He}呻吟着，上下抚摸${he}能触及的那一小部分${his}的肚子，同时更加急切地回头看你。很明显${he}正处于严重的痛苦中。`);
			} else {
				r.push(`"${Master}，"${he}咬紧牙关说道。`,
					Spoken(eventSlave, `"求你了。"`)
				);
			}
			r.toParagraph();
			r.push(`你觉得自己已经看得够多了，便继续前行。`);
			if (eventSlave.butt > 10) {
				r.push(`深入${his}巨大的臀瓣之间`);
			} else if (eventSlave.butt > 4) {
				r.push(`抓住一侧丰满的臀瓣，`);
			} else {
				r.push(`拍打一下挺翘的臀瓣，`);
			}
			if (canDoVaginal(eventSlave)) {
				r.push(`你将自己插入 ${his} 怀孕的阴道中并开始猛烈撞击。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				r.push(`你整根没入${his}的肛门，开始猛烈抽插。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`你将她们挤在一起围绕着你的阴茎并开始猛烈撞击。`);
			}
			r.push(`${His}的肚子在你的猛烈揉弄下前后变形，随后随着“噗”的一声，肚子、奴隶和主人一起翻滚着穿过门槛。${his}的肚子撞到地面时，${He}因<span class="trust dec">震惊</span>和<span class="health dec">疼痛</span>而尖叫；与此同时，${his}的声音再加上在你奴隶受虐的肚子上上下颠簸的感觉，把你推过了巅峰。你射精了`);
			if (canDoVaginal(eventSlave)) {
				r.push(`插入${his}肥沃、渴望的穴中`);
			} else if (canDoAnal(eventSlave)) {
				r.push(`进入 ${his} 饥渴的洞穴`);
			} else {
				r.push(`across ${his} back`);
			}
			r.push(`然后从${him}身上滑下来，指示你的仆人修好门框，再把${him}带去履行${his}当天的职责。`);
			eventSlave.trust -= 20;
			healthDamage(eventSlave, 20);
			r.toParagraph();
			return r.container();
		}

		/** @returns {ContainerT} */
		function fuck() {
			const r = new SpacedTextAccumulator();
			r.push(`你无法不被你肿胀无助的奴隶的景象所激起欲望，你脱下裤子，露出你的勃起。奴隶的`);
			if (canSee(eventSlave)) {
				r.push(`瞥向身后的目光落在你的阴茎上`);
			} else if (canHear(eventSlave)) {
				r.push(`ears perk up`);
			} else {
				r.push(`头歪过来面向你`);
			}
			r.push(`and ${he}`);
			if (eventSlave.devotion > 95) {
				r.push(`licks ${his} lips,`);
				if (hasAnyLegs(eventSlave)) {
					if (hasBothLegs(eventSlave)) {
						r.push(`spreading ${his} legs`);
					} else {
						r.push(`moving ${his} leg`);
					}
					r.push(`并露出更多${his}巨大的下腹，同时调整${his}以显得渴望`);
					if (canDoVaginal(eventSlave)) {
						r.push(`pussy`);
					} else {
						r.push(`ass`);
					}
					r.push(`在完美的角度进行性交。`);
				} else {
					r.push(`扭动着${his}双腿的残肢，并转动${his}的臀部，让你能清楚地对准${his}饥渴的`);
					if (canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`臀部。`);
					}
				}
			} else if (eventSlave.devotion > 50) {
				r.push(`脸红着扭动 ${his} 的臀部，方便你接触 ${his}`);
				if (canDoVaginal(eventSlave)) {
					r.push(`小穴。`);
				} else {
					r.push(`臀部。`);
				}
			} else if (eventSlave.devotion > 20) {
				r.push(`红着脸，靠向${his}的肚子，心里清楚会有什么。`);
			} else if (eventSlave.trust < -20 && eventSlave.devotion > -10) {
				r.push(`moans nervously.`);
			} else if (eventSlave.trust < -50) {
				r.push(`尖叫着，从你身边转开并`);
				if (canSee(eventSlave)) {
					r.push(`reflexively`);
				}
				r.push(`在${his}时紧闭${his}的双眼`);
				if (hasBothLegs(eventSlave)) {
					r.push(`双腿本能地夹紧以遮住${his}`);
					if (canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`臀部。`);
					}
				} else if (hasAnyLegs(eventSlave)) {
					r.push(`腿弯曲抽动，徒劳地试图遮掩${his}`);
					if (canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`臀部。`);
					}
				} else {
					r.push(`残肢互相推挤，显然在试图（但失败了）遮掩${his}`);
					if (canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`臀部。`);
					}
				}
			} else {
				r.push(`尽管 ${his} 十分脆弱，仍轻蔑地哼了一声。`);
			}
			r.toParagraph();
			r.push(`你走上前，赞赏地用手抚过${his}的腹部。${His}的子宫塞得如此之满，以至于${his}蠕动着的孩子们的轮廓在${his}绷得极薄的皮肉下清晰可见。${He}在你的触碰下呻吟，显然有些痛苦，你向${him}保证，等完事后就会把${him}放出来。`);
			if (eventSlave.devotion > 95) {
				r.push(`奴隶显然因你的抚摸而过于兴奋`);
				if (canHear(eventSlave)) {
					r.push(`听到你说的话`);
				} else {
					r.push(`解读你的肢体语言`);
				}
				r.push(`并向你靠后，伸展着抵住 ${his} 受折磨的腹部，轻咬你的耳朵。`);
			} else if (eventSlave.devotion > 50) {
				r.push(`奴隶什么也没说，但将 ${his} 的臀部贴着你的胯部扭动，表明 ${he} 已准备好。`);
			} else if (eventSlave.devotion > 20) {
				r.push(`你能看到因${he}正经历的不适，泪水从奴隶脸上流下，但${he}点头表示${he}准备好了。`);
			} else if (eventSlave.trust < -20 && eventSlave.devotion > -10) {
				r.push(`奴隶哭着求你快点完事，并帮助${him}，以免${he}爆开。`);
			} else if (eventSlave.trust < -50) {
				r.push(`与您身体接触的冲击让这名惊恐的奴隶皮肤紧缩，仿佛${he}正试图抽身逃离，尽管${his}身处当前现实，而${his}对您的承诺的唯一回应就是抽泣。`);
			} else {
				r.push(`The slave`);
				if (!canTalk(eventSlave)) {
					r.push(`motions for you to`);
				} else {
					r.push(`回应说让你`);
				}
				r.push(`赶紧把${him}操了，让${him}继续过${his}的日子吧。`);
			}
			r.push(`你的手向下游移`);
			if (canDoVaginal(eventSlave)) {
				r.push(`然后用手指和拇指按压 ${his} 阴蒂的基部，让 ${him} 咧嘴呻吟，接着收回手，将你的阴茎插入 ${him} 中。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				r.push(`用手指环绕着${his}的肛门，让${him}发出呜咽，然后收回手，将你的阴茎插入到${him}体内。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`并用手指沿着${his}的贞操带边缘滑动，让${him}发出呜咽声，然后你把手拿开，将${his}的臀部紧紧地包裹住你的阴茎。`);
			}
			r.push(`你操${him}的时候，${his}那可怜而饱受折磨的肚子抵着束缚它的门框来回晃动，连门框本身也发出抗议的呻吟。${He}随着你抽插的节奏研磨，直到${his}晃荡肚子的来回运动压过了${his}的努力，让${him}在子宫如潮的运动与你毫不温柔的摆弄之间来回摇晃。操一个完全沦为${his}自己子宫运动奴隶的${woman}，这种感觉把你逼到了极限，你拔了出来，射得${his}到处都是`);
			if (eventSlave.butt > 10) {
				r.push(`enveloping ass cleavage.`);
			} else if (eventSlave.butt > 4) {
				r.push(`肥厚而等待着的臀瓣。`);
			} else {
				r.push(`pert ass.`);
			}
			r.toParagraph();
			r.push(`你退后一步，最后赞赏地看了一眼被困住的奴隶，然后叫来一队仆役把门从门框上拆下来，好放出${him}。虽然你的奴隶被救出时毫发无伤，但你在救${him}之前先使用${him}的决定让${girl}<span class="trust dec">对你更不信任了。</span>你可以花钱把门加宽，但那样你就不会再得到这样的机会了，不是吗？`);
			eventSlave.trust -= 10;
			healthDamage(eventSlave, 10);
			r.toParagraph();
			return r.container();
		}

		/** @returns {ContainerT} */
		function butter() {
			const r = new SpacedTextAccumulator();
			r.push(`你思考了一会儿${his}的困境，然后定下解决方案。你弄来一大罐工业装、掺有治疗剂的保湿黄油——专门配制来缓解超巨大怀孕带来的压力——并向你的奴隶解释，为了解救${him}，你需要把${him}完全涂满，这样${he}才能挤出来。`);
			if (eventSlave.devotion > 95) {
				r.push(`${He} 对你咧嘴一笑，然后哼了一声，假装对这个主意感到不快。`);
			} else if (eventSlave.devotion > 50) {
				r.push(`${He}挑了挑眉，随后微笑，显然来了兴趣。`);
			} else if (eventSlave.devotion > 20) {
				r.push(`${He} 点头，乐意`);
				if (canHear(eventSlave)) {
					r.push(`hear`);
				} else {
					r.push(`know`);
				}
				r.push(`你已经考虑过一种释放 ${him} 而不会对 ${him} 造成不当伤害的方法。`);
			} else if (eventSlave.trust < -20 && eventSlave.devotion > -10) {
				r.push(`${He}在你最初描述想法时似乎有些不安，但等你说完后，${himself}似乎也只好接受了。`);
			} else if (eventSlave.trust < -50) {
				r.push(`睁大眼睛的奴隶在你描述想法时点头，显然希望你尽快释放${him}，好让${he}能离开你。`);
			} else {
				r.push(`${He} 在你描述完想法后嘲弄地笑了，然后示意你继续。`);
			}
			r.push(`你走向${him}，把大量这种东西涂抹在${his}的背部和`);
			if (eventSlave.butt > 10) {
				r.push(`couch-smothering ass,`);
			} else if (eventSlave.butt > 4) {
				r.push(`fat ass cheeks,`);
			} else {
				r.push(`petite ass,`);
			}
			r.push(`为了“彻底一点”。然后你向前移动，从后面尽可能覆盖${his}腹部的各个部位，并特别注意`);
			if (eventSlave.boobs >= 20000) {
				r.push(`把柔软的黄油揉进每一处`);
				if (V.showInches === 2) {
					r.push(`inch`);
				} else {
					r.push(`centimeter`);
				}
				r.push(`of ${his} 巨大的乳房，满意地注意到 ${his} 远处的乳头，被卡在门口的另一边，与 ${his} 填满房间的胸部紧贴在一起，因兴奋而变得坚硬。`);
			} else if (eventSlave.boobs >= 12000) {
				r.push(`按摩${his}巨大的乳房，它们在门框的拱形之间和${his}隆起的腹部之间挤压。你满意地注意到${his}的乳头因兴奋而变硬。`);
			} else if (eventSlave.boobs >= 7000) {
				r.push(`将柔软的黄油按摩进${his}巨大的乳房，享受用双手托起每个沾满黄油、闪闪发亮的乳房所需的挣扎。你满意地注意到${his}的乳头因兴奋而变硬。`);
			} else if (eventSlave.boobs >= 3000) {
				r.push(`把柔软的黄油揉进${his}每一只巨大的乳房。你的奴隶微微向后仰起${his}的头，以免在你把黄油揉进去时被${his}自己的乳房闷住，但你能看出${he}正因你的动作而情动——${his}的乳头已经硬得像石头。`);
			} else if (eventSlave.boobsImplant/eventSlave.boobs >= .60) {
				r.push(`将柔软的黄油按摩到 ${his} 肥胖的、假的胸部，满意地注意到 ${his} 肿胀的乳头因兴奋而变硬。`);
			} else if (eventSlave.boobs >= 650) {
				r.push(`将柔软的黄油按摩到 ${his} 的大乳房上，满意地注意到 ${his} 的乳头因兴奋而变硬。`);
			} else if (eventSlave.boobs >= 300) {
				r.push(`将柔软的黄油涂抹到 ${his} 小巧、少女般胸部，满意地注意到 ${his} 胸部因兴奋而变得坚硬。`);
			} else {
				r.push(`将柔软的黄油按摩到 ${his} 的平坦胸部上，满意地注意到 ${his} 的乳头因兴奋而变硬。`);
			}
			r.toParagraph();
			r.push(`对你给奴隶后半身涂满黄油感到满意后，你决定处理${his}的前面。你趴下用手和膝盖爬行，穿过奴隶巨大腹部底部、地板和门框之间的狭窄三角空间。空间很挤，你故意多花了一些时间，享受当你蹭上${his}汗湿、涂满黄油的肚子时奴隶发出的呻吟，不过你最终还是穿了过去。你抓起大把黄油，涂抹奴隶腹部的前半侧，从${his}被压力压平的肚脐小凸起开始，慢慢向上抹到被门框勒住的、圆鼓鼓塞满胎儿的那团皮肉。`);
			r.toParagraph();
			r.push(`奴隶的身体滴着厚厚的润肤膏，你叫${him}开始把${his}的肚子从门口拉出来，同时用身体顶住${his}的腹部帮忙推。你在给${his}怀孕的身躯涂黄油时没有费心脱掉衣服；当你一次次挤靠在${him}身上，拼命推顶${his}硕大的腹部时，湿滑的衣服在每次动作中贴着你的身体和${hers}摩擦，让你不禁情欲上涌。起初，${his}的肚子卡得很紧，纹丝不动，但劲头终于积攒起来，随着一声清晰的“噗”，这个可怜的孕母终于从${his}的束缚中挣脱出来，仰面倒在${his}背上，并把你也一起带进${him}，汇成一团荒诞又滑腻、四肢乱挥、咯咯直笑的混乱。你花了些时间把${him}翻到不会让${he}被${his}自己子宫的重量压住的位置，然后又花了一些时间享受你的劳动成果。`);
			r.toParagraph();
			r.push(`完事后，你让仆人们把你那位<span class="devotion inc">彻底满足的奴隶</span>抬去浴室，好好清洗一番。你本可以花钱把门拓宽，但那样的话，你不就没有这么完美的借口来给${him}涂抹乳霜了吗？`);
			eventSlave.devotion += 5;
			r.toParagraph();
			return r.container();
		}

		/** @returns {string} */
		function leave() {
			eventSlave.devotion -= 2;
			eventSlave.trust -= 2;
			return `你让 ${him} 去把 ${himself} 从这种处境中弄出来，自己则回到日常事务中，不过临走前还是先把镜头对准了那位心烦意乱的繁育者。接下来的几个小时里，你欣赏着 ${his} 的屁股努力挤过门口的样子，直到 ${he} 终于设法弄明白该怎么出来。${He} <span class="devotion dec">把这场羞辱怪到你头上</span>，<span class="trust dec">担心</span>你还有什么别的手段在等着折磨 ${him}。`;
		}
	}
};
