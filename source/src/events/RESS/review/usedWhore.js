App.Events.RESSUsedWhore = class RESSUsedWhore extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => [Job.PUBLIC, Job.WHORE].includes(s.assignment),
				s => s.vagina !== 0,
				s => s.anus !== 0,
				canDoAnal,
				s => s.devotion <= 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`漫长的一天结束后，你抽出片刻观看生态建筑里的人来人往，放松一下。看着看着，你注意到有个人显然比你度过了更漫长的一天。`,
			contextualIntro(PC, eventSlave, true),
			`is`
		);
		if (eventSlave.belly >= 5000) {
			r.push(`缓缓摇摆着走，一只手托在${his}的${belly}下`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`一只手放在肚子上，另一只手放在${his}的后腰，`);
		} else {
			r.push(`making`);
		}
		r.push(`${his} 疲惫地回到厨房吃饭，然后上床睡觉，结束了漫长的一天的性工作。${He} 已经脱下了 ${his} 脏衣服，显然太累了，根本不在乎是否裸露。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He} 从拐角处走来，`);
		if (PC.belly >= 100000) {
			r.push(`猛撞在你极度鼓胀的肚子上，差点把你撞倒。`);
		} else if (PC.belly >= 10000) {
			r.push(`撞上你沉甸甸的孕肚。`);
		} else if (PC.belly >= 5000) {
			r.push(`撞上了你圆隆的腹部。`);
		} else if (PC.balls >= 14) {
			r.push(`差点用膝盖撞到你那显眼的睾丸。`);
		} else if (PC.boobs >= 800) {
			r.push(`撞上你傲人的胸脯。`);
		} else {
			r.push(`差点撞上你。`);
		}
		r.push(`${He} stops and`);
		if (canSee(eventSlave)) {
			r.push(`stares,`);
		} else {
			r.push(`faces you,`);
		}
		r.push(`努力想找些合适的话说或事情做，但已经累得做不到。尽管${he}在每次做爱间隙都乖乖地清理${himself}，${he}看起来还是被用尽了。${His} ${eventSlave.skin}的皮肤到处泛红。`);
		if (eventSlave.belly >= 750000) {
			r.push(`${His} ${belly}的肚子淤伤严重，过度拉伸的皮肤几乎到了极限，承受着压在上面的重量和顶住它的力。`);
		} else if (eventSlave.belly >= 600000) {
			r.push(`${His} ${belly} 肚子呈深红色且严重淤青；很明显，至少有一位客户粗暴地在 ${him} 身上插过。`);
		} else if (eventSlave.belly >= 450000) {
			r.push(`${His} ${belly} 肚子看起来非常疼痛，很明显 ${he} 被狠狠地揍了一顿。`);
		} else if (eventSlave.belly >= 300000) {
			r.push(`${His} ${belly} 的腹部乌青，很明显 ${he} 在上面被狠狠地操过。`);
		} else if (eventSlave.belly >= 150000) {
			r.push(`${His}${belly}的腹部因摩擦地面而严重擦伤，当时${he}正拼命不让${his}的重量压在它上面。`);
		} else if (eventSlave.belly >= 100000) {
			r.push(`${His} ${belly} 的肚子因摩擦地面而严重擦伤。`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`${his}巨大肚子的最下端因摩擦地板而擦伤。`);
		}
		if (canDoVaginal(eventSlave)) {
			r.push(`${His}`);
			if (eventSlave.labia > 1) {
				r.push(`generous`);
			} else {
				r.push(`poor`);
			}
			r.push(`阴唇肿胀，你毫不怀疑${his}的阴道一定很疼痛。`);
		}
		if (canDoAnal(eventSlave)) {
			r.push(`${he}别扭的站姿表明${his}`);
			if (eventSlave.anus > 2) {
				r.push(`gaping`);
			} else if (eventSlave.anus > 1) {
				r.push(`big`);
			} else {
				r.push(`tight`);
			}
			r.push(`肛门最近被不止一根鸡巴插入过。`);
		}
		if (eventSlave.nipples !== "fuckable") {
			r.push(`即使${his}的乳头也比平常更粉红，因为被残忍地捏过。`);
			if (eventSlave.lactation > 0) {
				r.push(`and milked`);
			}
			r.push(r.pop() + `.`);
			if (eventSlave.lactation > 0) {
				eventSlave.lactationDuration = 2;
				eventSlave.boobs -= eventSlave.boobsMilk;
				eventSlave.boobsMilk = 0;
			} else {
				r.push(induceLactation(eventSlave, 2));
			}
		} else {
			r.push(`即使在这样的状态下，${his}的乳头也显示出磨损的迹象，因为过度使用而略微外翻。`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Use ${him} anyway`, anyway),
			new App.Events.Result(`操纵${him}主动请求为你口交`, manipulate),
			new App.Events.Result(`只要和${him}谈谈`, talk),
		]);

		function anyway() {
			r = [];
			r.push(`你伸出手，抓住${his}的肩膀，将${him}按在墙上。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He} 勉强做了一个手势，恳求你不要那样做，`);
			} else {
				r.push(
					`${He} 勉强哀求道，`,
					Spoken(eventSlave, `"Please no, ${Master}—"`)
				);
			}
			r.push(`随后你狠狠拍了${him}的屁股一下以示警告，让${him}闭嘴。${He}安静下来，但当${he}感觉到`);
			if (PC.dick === 0) {
				r.push(`穿戴式假阳具的龟头`);
			} else {
				r.push(`your cock`);
			}
			r.push(`against ${his}`);
			if (canDoAnal(eventSlave)) {
				r.push(`肛门。`);
				if (eventSlave.anus > 2) {
					r.push(`在你甚至还没触碰它之前，它就已经张开了，但很明显它疼痛得足以让${he}对肛交感到恐惧。`);
				} else if (eventSlave.anus > 1) {
					r.push(`它已经被fuck得松了，但显然疼痛得足够让${he}对肛交感到害怕。`);
				} else {
					r.push(`不知怎么的它还没被撑开，而${he}害怕又要被撑开一次。`);
				}
				if (eventSlave.height >= 185) {
					r.push(`${He}个子足够高，这个角度对${him}来说不算太难受。`);
				} else if (eventSlave.anus > 0) {
					r.push(`${He}拼命踮起${his}脚尖将${himself}抬高，让这个角度对${him}来说不那么难受。`);
				} else {
					r.push(`${He}拼命把${himself}往上提，让${his}踮起脚尖，但${he}太矮了，这个角度对${him}来说难受得要命。`);
				}
				r.push(`${He} 决定最后再试着乞求一次，然后`);
				if (canDoVaginal(eventSlave)) {
					if (!canTalk(eventSlave)) {
						r.push(`标示要求你使用 ${his} 的阴道`);
					} else {
						r.push(
							`whines,`,
							Spoken(eventSlave, `就用我的阴道吧，求你了！`)
						);
					}
				} else {
					if (!canTalk(eventSlave)) {
						r.push(`示意让你改让${him}给你口交`);
					} else {
						r.push(
							`whines,`,
							Spoken(eventSlave, `"求你了，让我给你口交吧！"`)
						);
					}
				}
				r.push(`as you shove`);
				if (PC.dick === 0) {
					r.push(`the strap-on`);
				} else {
					r.push(`yourself`);
				}
				r.push(`进入${his}的屁股。${He}反射性地试图往墙里躲，`);
				if (eventSlave.belly > 100000) {
					r.push(`${his} ${belly} 肚子向两侧摊开。`);
				} else if (eventSlave.boobs > 2000) {
					r.push(`${his}巨大的乳房向两侧挤压出去。`);
				} else if (eventSlave.boobs > 1000) {
					r.push(`${his} 大大的乳房向两侧挤压出去。`);
				} else if (eventSlave.boobs > 300) {
					r.push(`${his} 胸部撞击它。`);
				} else {
					r.push(`${his} 酸痛的乳头让 ${him} 一阵抽搐，因为 ${he} 正在这么做。`);
				}
				r.push(`在${his}泪流满面地继续哀求了一阵之后，${he}放弃了，只是<span class="trust dec">任由你</span>强奸${his}酸痛的屁股。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`pussy lips.`);
				if (eventSlave.vagina > 2) {
					r.push(`还没等你碰它，它就已经张开了，但显然疼得厉害，${he} 无论如何都害怕被插入。`);
				} else if (eventSlave.vagina > 1) {
					r.push(`它已经被弄松了，但显然使用过太多次，以至于 ${he} 甚至害怕被插入。`);
				} else {
					r.push(`不知怎么的它还没变松，而${he}害怕又要被撑开一次。`);
				}
				if (eventSlave.height >= 185) {
					r.push(`${He}个子足够高，这个角度对${him}来说不算太难受。`);
				} else if (eventSlave.anus > 0) {
					r.push(`${He}拼命踮起${his}脚尖将${himself}抬高，让这个角度对${him}来说不那么难受。`);
				} else {
					r.push(`${He}拼命把${himself}往上提，让${his}踮起脚尖，但${he}太矮了，这个角度对${him}来说难受得要命。`);
				}
				r.push(`${He} 决定最后再试着乞求一次，然后`);
				if (!canTalk(eventSlave)) {
					r.push(`示意让你改让${him}给你口交`);
				} else {
					r.push(
						`whines,`,
						Spoken(eventSlave, `"求你了，让我给你口交吧！"`)
					);
				}
				r.push(`as you shove`);
				if (PC.dick === 0) {
					r.push(`the strap-on`);
				} else {
					r.push(`yourself`);
				}
				r.push(`抬起 ${his} 的阴道。${He} 反射性地试图躲到墙边`);
				if (eventSlave.belly > 100000) {
					r.push(`${his} ${belly} 肚子向两侧摊开。`);
				} else if (eventSlave.boobs > 2000) {
					r.push(`${his}巨大的乳房向两侧挤压出去。`);
				} else if (eventSlave.boobs > 1000) {
					r.push(`${his} 大大的乳房向两侧挤压出去。`);
				} else if (eventSlave.boobs > 300) {
					r.push(`${his} 胸部撞击它。`);
				} else {
					r.push(`${his} 酸痛的乳头让 ${him} 一阵抽搐，因为 ${he} 正在这么做。`);
				}
				r.push(`在${his}泪流满面地继续哀求了一阵之后，${he}放弃了，只是<span class="trust dec">任由你</span>强奸${his}酸痛的阴道。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			r.push(`When you finally`);
			if (PC.dick !== 0) {
				r.push(`fill ${his}`);
				if (canDoAnal(eventSlave)) {
					r.push(`butt`);
				} else {
					r.push(`pussy`);
				}
				r.push(`带着你的精液拔出来，`);
				if (PC.vagina !== -1) {
					r.push(`运动释放出满足的 futa 的混合精液和阴道分泌物的气味。`);
				}
			} else {
				r.push(`因高潮颤抖并取下你的 strapon`);
			}
			r.push(`${he}垂头丧气地转身离开，不知为何显得有些难过。`);
			eventSlave.trust += 4;
			return r;
		}

		function manipulate() {
			r = [];
			r.push(`你伸出手，抓住${his}的肩膀，将${him}按在墙上。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He} 勉强做了一个手势，恳求你不要那样做，`);
			} else {
				r.push(
					`${He} 勉强哀求道，`,
					Spoken(eventSlave, `"Please no, ${Master}—"`)
				);
			}
			r.push(`随后你狠狠拍了${him}的屁股一下以示警告，让${him}闭嘴。${He}安静下来，但当${he}感觉到`);
			if (PC.dick === 0) {
				r.push(`穿戴式假阳具的龟头`);
			} else {
				r.push(`an invading`);
				if (PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(`cockhead`);
			}
			r.push(`against ${his}`);
			if (canDoAnal(eventSlave)) {
				r.push(`肛门。`);
				if (eventSlave.anus > 2) {
					r.push(`在你甚至还没触碰它之前，它就已经张开了，但很明显它疼痛得足以让${he}对肛交感到恐惧。`);
				} else if (eventSlave.anus > 1) {
					r.push(`它已经被fuck得松了，但显然疼痛得足够让${he}对肛交感到害怕。`);
				} else {
					r.push(`不知怎么的它还没被撑开，而${he}害怕又要被撑开一次。`);
				}
			} else {
				r.push(`pussy lips.`);
				if (eventSlave.vagina > 2) {
					r.push(`还没等你碰它，它就已经张开了，但显然疼得厉害，${he} 无论如何都害怕被插入。`);
				} else if (eventSlave.vagina > 1) {
					r.push(`它已经被弄松了，但显然使用过太多次，以至于 ${he} 甚至害怕被插入。`);
				} else {
					r.push(`不知怎么的它还没变松，而${he}害怕又要被撑开一次。`);
				}
			}
			r.push(`${He}`);
			if (!canTalk(eventSlave)) {
				r.push(`符号让 ${him} 改为给你口交。`);
			} else {
				r.push(
					`whines,`,
					Spoken(eventSlave, `"求你了，让我给你口交吧！"`)
				);
			}
			r.push(`让${him}乞求你一直想要的东西之后，你把${him}转过身，使${his}`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`fat`);
			} else if (eventSlave.muscles > 95) {
				r.push(`powerful`);
			} else if (eventSlave.muscles > 30) {
				r.push(`strong`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`feminine`);
			}
			r.push(`后背啪的一声撞上墙，然后将 ${him} 沿墙按下去，直到 ${his}`);
			if (eventSlave.lips > 70) {
				r.push(`massive`);
			} else if (eventSlave.lips > 40) {
				r.push(`pillowlike`);
			} else if (eventSlave.lips > 20) {
				r.push(`girlish`);
			} else if (eventSlave.lips > 10) {
				r.push(`average`);
			} else {
				r.push(`minuscule`);
			}
			r.push(`嘴唇与你的平齐`);
			if (PC.dick === 0) {
				r.push(`fake dick,`);
			} else {
				r.push(`dick,`);
			}
			if (eventSlave.belly >= 100000) {
				r.push(`跨坐在${his} ${belly}的腹部上，`);
			}
			r.push(`然后不等${him}准备好，就把它塞进${his}的嘴里。${He}干呕了一下，但还是尽${his}所能用${his}疲惫的嘴服务。当你终于满足并让${him}抬起头时，你又朝${his}扇了一巴掌`);
			if (eventSlave.butt > 12) {
				r.push(`inhuman ass`);
			} else if (eventSlave.butt > 5) {
				r.push(`massive ass`);
			} else if (eventSlave.butt > 2) {
				r.push(`big butt`);
			} else if (eventSlave.butt > 0) {
				r.push(`nice ass`);
			} else {
				r.push(`flat ass`);
			}
			r.push(`and let ${him} see it coming; ${he} <span class="devotion inc">accepts</span> 因害怕你可能做出什么而挨的打，如果 ${he} dodged before fleeing.`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return r;
		}

		function talk() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你牵起${him}的手，把${him}领到附近的沙发旁，与${him}一同坐下，让${him}安排${himself}坐在你身边，好让${he}能`);
			if (eventSlave.belly >= 5000) {
				r.push(`rest ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				}
				r.push(`bulk against you`);
			} else {
				r.push(`lean against you`);
			}
			r.push(`而不会给${his}那可怜、被过度使用的屁眼造成太大负担。你向${him}问起${his}的一天。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He}含着${his}泪，用手势把经过讲述了一遍。看来当时一个男人正在使用${his}的肛门，另一个人觉得这很刺激，就等着他完事后轮流使用${him}，一直不让${him}休息，也没让${himself}清理。直到第四个男人用过之后，才有另一个奴隶发现并救出了${him}。`);
			} else {
				r.push(
					`${He} ${say}道，带着些许泪意，`,
					Spoken(eventSlave, `“${Master}，这家伙想当众用我的屁股。我当然就让他用了，他让我坐在他腿上做，还抓着我的${hasBothLegs(eventSlave) ? `legs` : "腿"} 向后，让所有人都能看到！然后另一个男人觉得这很热，就等着，然后也从我屁股里 fuck 了我。另一个奴隶终于注意到了，救了我，当时已经有四个阴茎了，${Master}。我真的好疼。"`)
				);
			}
			r.push(`${He}`);
			if (canSee(eventSlave)) {
				r.push(`睁着大大的${App.Desc.eyesColor(eventSlave)}抬头看着你`);
			} else {
				r.push(`gazes at you`);
			}
			r.push(`好一会儿，最后一滴泪从${his}${eventSlave.skin}脸颊滑落，随后${he}突然`);
			if (!canTalk(eventSlave)) {
				r.push(`无声地笑得直抖。`);
			} else {
				r.push(`giggles.`);
			}
			r.push(`${He}过了一会儿向${himself}解释道：这并不是${he}以为${he}会拿${his}的人生去做的事，`);
			switch (eventSlave.career) {
				case "a bioreactor":
				case "a breeder":
				case "a breeding bull":
				case "a dairy cow":
				case "a dairy slave":
				case "a Fuckdoll":
				case "a Futanari Sister":
				case "a slave":
				case "a slave since birth":
					r.push(`once upon a time.`);
					break;
				default:
					r.push(`回到${he}还是${convertCareer(eventSlave)}的时候。`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`${He} 指着 ${himself}，用双手模仿肛交的动作，仿佛在暗示这就是 ${he} 的全部，然后给你一个苦涩的微笑。`);
			} else {
				r.push(
					Spoken(eventSlave, `"${eventSlave.slaveName}，那个屁眼婊子，就是我，"`),
					`${he} 难过地 ${say}，随后朝你露出一丝苦笑。`
				);
			}
			r.push(`${He}吻了你的脸颊，并<span class="trust inc">感谢你</span>倾听而不是强奸${him}。`);
			eventSlave.trust += 4;

			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, [
				new App.Events.Result(`Kiss ${him} back`, kiss),
				new App.Events.Result(`Rape ${him}`, rape),
			]);
			return frag;

			function kiss() {
				r = [];
				r.push(`你转身回吻${him}，这次吻在嘴唇上。${He}`);
				if (canSee(eventSlave)) {
					r.push(`sees`);
				} else {
					r.push(`feels`);
				}
				r.push(`你的意图，而<span class="trust inc">信任地顺从，</span>闭上${his}的眼睛，微微倾斜${his}的头，使你们的嘴唇完美地贴合。`);
				if (eventSlave.lips > 70) {
					r.push(`${His}可笑、枕头般的嘴唇轻轻分开。`);
				} else if (eventSlave.teeth === "pointy") {
					r.push(`${He} 大大张开 ${his} 下颚，小心地让 ${his} 鲨鱼牙远离你。`);
				} else if (eventSlave.teeth === "fangs") {
					r.push(`${He} 稳住 ${his} 的下颌，这样你就能更方便地处理 ${his} 的尖牙。`);
				} else if (eventSlave.teeth === "fang") {
					r.push(`你尽量避开${his}那颗孤零零的尖牙。`);
				}
				r.push(`几秒钟后，${he}意识到你并不打算很快结束这个吻，于是柔和下来，${his}`);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
				r.push(`身体靠着你放松下来。${He}向你挪近，把${his}双腿蜷到${him}身下的沙发坐垫上，好让${he}能舒服地面对你。${He}将一只`);
				if (eventSlave.weight > 160) {
					r.push(`extremely well padded`);
				} else if (eventSlave.weight > 95) {
					r.push(`well padded`);
				} else if (eventSlave.muscles > 30) {
					r.push(`muscular`);
				} else if (eventSlave.weight > 10) {
					r.push(`plush`);
				} else if (eventSlave.hips > -1) {
					r.push(`pretty`);
				}
				r.push(`髋部抵着你的腿，把${himself}半抬到你的大腿上，好让${he}能与你亲热，而不必把任何重量压在${his}疼痛的肛门上。`);
				eventSlave.trust += 2;
				return r;
			}

			function rape() {
				r = [];
				r.push(`但${he}这样信任你是错的。当${he}从亲吻中退开时，你悄悄把一只背叛的手伸到${his}的屁股和沙发之间，然后猛地一推`);
				if (eventSlave.anus <= 1) {
					r.push(`两个粗鲁的手指向上 ${his} 疼痛的小肛门。`);
				} else if (eventSlave.anus === 2) {
					r.push(`三根粗鲁的手指插入${his}疼痛的肛门。`);
				} else {
					r.push(`你的四根手指和拇指并拢成尖，尽可能深地插进${his}松软的屁股里。`);
				}
				r.push(`${He}痛苦地“哦”了一声，然后沉默下来。这么一声轻响，却承载着<span class="trust dec">被背叛的信任</span>的沉重分量。你将手指整根插入，让${him}不适地扭动，然后把${him}从沙发上推下去，落到`);
				if (eventSlave.belly >= 300000) {
					r.push(`横跨${his} ${belly}腹部`);
				} else {
					r.push(`face first`);
				}
				r.push(`你面前的地板上。${He}试着像乖巧的${girl}那样掰开${his}屁股、翘起${his}臀部，但你拍开${his}的手，把自己的`);
				if (PC.dick === 0) {
					r.push(`strap-on`);
				} else {
					r.push(`cock`);
				}
				r.push(`插进${him}体内，毫不顾及${his}可怜的肛门。${He}颤抖着哭了起来，在你蹂躏${his}屁眼时一直哭个不停。当你达到高潮并抽出来后，${he}仍在抽泣，但踉跄着去清洗了。当${he}回来时，${he}还在吸鼻子，但没等人催促，`);
				if (eventSlave.belly >= 300000) {
					r.push(`<span class="devotion inc">${he} 俯身在 ${his} 肚子上方，再次向你献上 ${his} 酸痛的肛门。</span>`);
				} else {
					r.push(`<span class="devotion inc">${he}再次${his}双膝跪下，向您献上${his}酸痛的后穴。</span>`);
				}
				eventSlave.trust -= 4;
				eventSlave.devotion += 5;
				r.push(VCheck.Anal(eventSlave, 1));
				return r;
			}
		}
	}
};
