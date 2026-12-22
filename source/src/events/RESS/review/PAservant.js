// cSpell:ignore bluuuushing, Siiir, Ma'aaam,

App.Events.RESSPAServant = class RESSPAServant extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.assistant.appearance !== "normal",
			() => V.assistant.personality === 1,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.devotion >= -20,
				s => s.devotion <= 50,
				canSee,
				s => [Job.HOUSE, Job.QUARTER].includes(s.assignment),
				s => canDoVaginal(s) || canDoAnal(s),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;
		const {
			HeA, heA, himA, hisA, himselfA, girlA, womanA, loliA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`某天清晨，当你开始新的一天时，你听到了那轻柔的`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`却又无疑透着性感的声音，那是你的怪物${girlA}`);
				break;
			case "shemale":
				r.push(`却又无疑透着淫荡的声音，那是你的扶她`);
				break;
			case "amazon":
				r.push(`却又无疑透着凶悍的声音，那是你的亚马逊女战士`);
				break;
			case "businesswoman":
				r.push(`却又无疑透着强势支配意味的声音，那是你的商业伙伴${womanA}`);
				break;
			case "fairy":
			case "pregnant fairy":
				r.push(`但你那仙子无疑可爱动人的声音`);
				break;
			case "goddess":
			case "hypergoddess":
				r.push(`以及女神慈祥的声音`);
				break;
			case "loli":
				r.push(`你${loliA}幼稚的声音`);
				break;
			case "preggololi":
				r.push(`以及你怀孕的那孩子气、气喘吁吁的声音 ${loliA}`);
				break;
			case "angel":
				r.push(`但你那天使无疑充满关怀的声音`);
				break;
			case "cherub":
				r.push(`然而你那小天使过于欢快的声音`);
				break;
			case "incubus":
				r.push(`以及你那梦魔命令式却明显情欲高涨的声音`);
				break;
			case "succubus":
				r.push(`以及你魅魔那诱人却明显已动情的声音`);
				break;
			case "imp":
				r.push(`以及小恶魔骚扰的声音`);
				break;
			case "witch":
				r.push(`以及你女巫那奇怪地动情的声音`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`以及你化身那极为独特的声音`);
				break;
			case "schoolgirl":
				r.push(`但你学校那毫不掩饰的暗示性声音${girlA}`);
		}
		r.push(
			`私人助理从你的办公室走来。向里望去，你看到的景象是`,
			App.UI.DOM.combineNodes(contextualIntro(PC, eventSlave, true), "'s")
		);
		if (eventSlave.butt > 8) {
			r.push(`荒谬的臀部晃动`);
		} else if (eventSlave.butt > 4) {
			r.push(`丰满的臀部摇摆`);
		} else {
			r.push(`可爱的臀部`);
		}
		if (eventSlave.belly >= 5000) {
			r.push(r.pop() + `，以及${belly}圆滚滚的肚子垂在${his}双腿之间，`);
		}
		r.push(`as ${he} 拿着一块柔软的无尘布和一瓶屏幕清洁剂，伸手越过你桌子的玻璃表面。 ${capFirstChar(V.assistant.name)} is displaying ${hisA} 头像正好位于奴隶正在擦拭的玻璃屏幕下方，而且 ${heA}正在裸体展示它。 ${HeA}'s positioned ${himselfA} 以至于可怜的奴隶看起来像是在擦拭`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`${hisA} hair-tentacles`);
				break;
			case "shemale":
				r.push(`${hisA}巨大阴茎的 shaft`);
				break;
			case "amazon":
				r.push(`${hisA}肌肉发达大腿的内部`);
				break;
			case "businesswoman":
				r.push(`${hisA} pussy`);
				break;
			case "fairy":
				r.push(`${hisA}娇小的身体`);
				break;
			case "pregnant fairy":
				r.push(`${hisA}娇小却肿胀的身体`);
				break;
			case "goddess":
				r.push(`${hisA}母性的乳房`);
				break;
			case "hypergoddess":
				r.push(`${hisA}巨大怀孕的腹部`);
				break;
			case "loli":
				r.push(`${hisA}平坦的胸部`);
				break;
			case "preggololi":
				r.push(`${hisA} 怀孕的肚子`);
				break;
			case "angel":
				r.push(`${hisA} 张开的翅膀`);
				break;
			case "cherub":
				r.push(`${hisA} 可爱的阴部`);
				break;
			case "incubus":
				r.push(`${hisA} 跳动的阴茎`);
				break;
			case "succubus":
				r.push(`${hisA} 迷人的阴部`);
				break;
			case "imp":
				r.push(`${hisA} pussy`);
				break;
			case "witch":
				r.push(`${hisA} 圆润的乳房`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`${hisA} 阴茎状的触手`);
				break;
			case "schoolgirl":
				r.push(`${hisA} 挺拔的乳房`);
		}
		r.push(`用屏幕清洁剂擦拭着，并对涨红了脸的仆从说着下流话。 "Ohh, that feels good,"${heA} 呻吟着。 "Rub me right there, you ${SlaveTitle(eventSlave)} slut! I love it!" The poor slave is doing ${his} 最好赶紧离开，既尴尬又不知道该如何回应 ${V.assistant.name}'s behavior.`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`与你的私人助理分享这名奴隶`, share, virginityWarning()),
			canDoAnal(eventSlave)
				? new App.Events.Result(`用你的PA双插奴隶`, double, virginityWarning())
				: new App.Events.Result()
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项会夺走 ${his} 的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项会夺走 ${his} 的后庭童贞`;
			}
		}

		function share() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(
				`You enter, eliciting an embarrassed`,
				Spoken(eventSlave, `"呃，你好 ${Master}"`),
				`from ${eventSlave.slaveName} 和一个愉快的挥手来自 ${V.assistant.name}. 晨间洗漱进行到这一步，你正好赤身裸体，于是你`
			);
			if (PC.belly >= 5000) {
				r.push(`把自己举起来`);
			} else if (PC.belly >= 1500) {
				r.push(`爬上去`);
			} else {
				r.push(`跳上去`);
			}
			r.push(`到桌面上，跪直身体，双腿分开。 (当然，桌子正是为此加固并密封的。) You point meaningfully at your`);
			if (PC.dick !== 0) {
				r.push(`僵硬的阴茎`);
				if (PC.vagina !== -1) {
					r.push(`和红润的阴道`);
				}
				r.push(r.pop() + `, 以及顺从的奴隶`);
				if (eventSlave.belly >= 5000) {
					r.push(`hefts ${himself}`);
				} else {
					r.push(`clambers`);
				}
				r.push(`爬上去舔舐你`);
				if (PC.vagina !== -1) {
					r.push(`并舔舐你`);
				}
				r.push(r.pop() + `. 当你靠近时，你突然从${his}嘴里抽出你的阴茎，让${him}大吃一惊，把精液喷洒在玻璃上。`);
			} else {
				r.push(`滚烫的骚穴，以及顺从的奴隶`);
				if (eventSlave.belly >= 5000) {
					r.push(`hefts ${himself}`);
				} else {
					r.push(`clambers`);
				}
				r.push(`up to eat you out. 你慢条斯理地拖长口交过程，暗地里是为了尽可能多地把唾液和阴部汁液弄到玻璃上，让${him}大吃一惊。`);
			}
			r.push(`${capFirstChar(V.assistant.name)} shifts ${hisA} 化身，好让这些全都落到 ${hisA}`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`cocks.`);
					break;
				case "shemale":
					r.push(`巨大的阴茎。`);
					break;
				case "amazon":
					r.push(`肌肉发达的阴道。`);
					break;
				case "businesswoman":
					r.push(`成熟的阴道。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`娇小的身体。`);
					break;
				case "goddess":
					r.push(`肥沃的阴道。`);
					break;
				case "hypergoddess":
					r.push(`张开的阴道。`);
					break;
				case "loli":
				case "cherub":
					r.push(`紧致的处女阴道。`);
					break;
				case "preggololi":
					r.push(`紧致的年轻阴道。`);
					break;
				case "angel":
					r.push(`处女的小穴。`);
					break;
				case "incubus":
					r.push(`完美的阴茎。`);
					break;
				case "succubus":
					r.push(`迷人的阴道。`);
					break;
				case "imp":
					r.push(`荡妇的阴道。`);
					break;
				case "witch":
					r.push(`丰满的乳房。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`类似阴道的身体。`);
					break;
				case "schoolgirl":
					r.push(`漂亮的年轻阴道。`);
			}
			r.push(`"${eventSlave.slaveName}，帮我清理干净，" ${heA} 要求道，朝你广笑。奴隶知道来自 ${himA} 的命令就是你的命令，于是重新调整 ${himself} 的位置，舔舐`);
			if (PC.dick !== 0) {
				r.push(`ejaculate`);
				if (PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (PC.vagina !== -1) {
				r.push(`girlcum`);
			}
			r.push(r.pop() + `.`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`这让奴隶蹲伏下来，带着 ${his}臀部指向了你，`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina > 2) {
					r.push(`${his} 经验丰富的阴道简直是在乞求被狠狠抽插。`);
				} else if (eventSlave.vagina > 1) {
					r.push(`${his} 漂亮的阴道简直是在乞求被狠狠干一场。`);
				} else {
					r.push(`${his} 紧致的小阴道完全暴露无遗。`);
				}
				r.push(`当你`);
				if (PC.dick !== 0) {
					if (PC.vagina !== -1) {
						r.push(`用手刺激你的阴道，让你的阴茎`);
					} else {
						r.push(`自慰`);
					}
					r.push(`迅速恢复勃起，`);
				} else {
					r.push(`穿上 strapon，`);
				}
				r.push(`${V.assistant.name} 有帮助地说道，"嘿 ${eventSlave.slaveName}! You're about to get fucked!" 奴隶顺从地伸手向后掰开 ${his}臀部和放松，但${V.assistant.name}废墟${his}试图优雅地投降。`);
				if (PC.title === 1) {
					r.push(`"Siiir,`);
				} else {
					r.push(`"Ma'aaam,`);
				}
				r.push(`${he} 的脸一下子变得通红，"${he}" 嘲讽地说道，而奴隶因重新涌起的羞耻感而僵住，更不用说刺激感了，随着你插入 ${him}。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				if (eventSlave.anus > 2) {
					r.push(`${his} 肥大的屁股和肉穴简直在乞求被狠狠干。`);
				} else if (eventSlave.anus > 1) {
					r.push(`${his} 漂亮的小穴简直在乞求被好好狠操一顿。`);
				} else {
					r.push(`${his} 紧致的小菊花完全毫无防备。`);
				}
				r.push(`随着`);
				if (PC.dick !== 0) {
					if (PC.vagina !== -1) {
						r.push(`用手刺激你的阴道，让你的阴茎`);
					} else {
						r.push(`自慰`);
					}
					r.push(`迅速恢复勃起，`);
				} else {
					r.push(`穿上 strapon，`);
				}
				r.push(`${V.assistant.name} 有帮助地评论道，"嘿 ${eventSlave.slaveName}！你要被爆菊了！" 奴隶反应过来，顺从地伸手张开 ${his} 的臀部，并放松 ${his} 的肛门，但 ${V.assistant.name} 毁坏了 ${his} 试图优雅地进行肛交的尝试。`);
				if (PC.title === 1) {
					r.push(`Siiir,`);
				} else {
					r.push(`Ma'aaam,`);
				}
				r.push(`${he} 的脸一下子变得通红，"${heA}" 嘲弄地说道，当你插入时，奴隶因重新涌上的羞耻——更不用说不适——而绷紧了身体 ${him}。`);
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`${He} 继续舔舐着，清理你留下的狼藉，同时 ${V.assistant.name}做所有事情${he} 尽力让奴隶看起来像是在取悦 ${him}。中途，${V.assistant.name}伸出一只手想和你击掌，惹来一阵愤懑的咕哝声 <span class="mediumaquamarine">or perhaps even laughter</span> as${his}主人和${his}主人的个人助理程序击掌${his} back.`);
			eventSlave.trust += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function double() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(
				`You enter, eliciting an embarrassed`,
				Spoken(eventSlave, `"呃，你好 ${Master}"`),
				`来自 ${eventSlave.slaveName}，并询问 ${V.assistant.name} 是否 ${he} 想和你一起 DP 这个奴隶。`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`"哦，是的，" ${heA} 在奴隶忧虑的呻吟声中威胁般地低语，并 ${hisA} 角色开始意味深长地抚摸 ${hisA} 阴茎。`);
					break;
				case "shemale":
				case "incubus":
					r.push(`"操，是的，" ${heA} 在奴隶忧虑的呻吟声中发出低沉的哼声，并 ${hisA} avatar begins to stroke ${hisA} 阴茎意味深长地晃动。`);
					break;
				case "amazon":
					r.push(`"是啊！" ${heA} 在奴隶忧虑的呻吟声中大喊，并 ${hisA} 化身迅速戴上一个由猛犸象牙雕刻而成的大号假阳具。`);
					break;
				case "businesswoman":
					r.push(`"Oh yes," ${heA} 在奴隶忧虑的呻吟声中施虐般地低语，并 ${hisA} 化身迅速戴上一个仿真的假阳具。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`"哦，是啊！" ${heA} 在奴隶忧虑的呻吟声中大喊，并 ${hisA} 角色迅速召唤出一根魔法漂浮阴茎。`);
					break;
				case "goddess":
				case "hypergoddess":
					r.push(`"That would be lovely," ${heA} 在奴隶不安的呻吟声中光彩照人地说道，并且 ${hisA} avatar 获得了一根光之阳具。`);
					break;
				case "angel":
				case "cherub":
					r.push(`"If you insist," ${heA} 在奴隶不安的呻吟声中不情愿地说道，并且 ${hisA} avatar 获得了一根光之阳具。`);
					break;
				case "succubus":
					r.push(`"Just this once," ${heA} 说道，抚摸着 ${his} 阴蒂，随着它不断膨胀成一根功能齐全的阴茎。`);
					break;
				case "imp":
					r.push(`"Fuck yes," ${heA} 在奴隶忧虑的呻吟声中发出低沉的哼声，并 ${hisA} 角色迅速戴上一个巨大的带刺假阳具。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`"Of course," ${heA} 在奴隶忧虑的呻吟声中大喊，并 ${hisA} 角色迅速变出一个巨大的、肉质的、球状阴茎。`);
					break;
				default:
					r.push(`"操，太棒了！" ${heA} 为奴隶恐惧的呻吟而欢呼，并 ${hisA} 化身迅速戴上一个仿真的假阳具。`);
			}
			r.push(`你指向房间角落里的性爱机器，奴隶顺从地匆匆走过去。机器是竖直的，${he}跳上去，将${his}肛门对准它的`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`一对假阳具。它们自行插入`);
					break;
				case "shemale":
				case "incubus":
					r.push(`大得吓人的假阳具。它自行插入`);
					break;
				case "amazon":
					r.push(`带有野兽般棱纹的假阳具。它自行插入`);
					break;
				case "imp":
					r.push(`大得可怕、布满尖刺的假阳具。它自行插入`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`大得吓人、凹凸不平的假阳具。它自行插入`);
					break;
				default:
					r.push(`巨大的 strapon。它自行插入`);
			}
			r.push(`温柔而坚定地，然后停下，喘着气的奴隶的`);
			if (eventSlave.weight > 130) {
				r.push(`thick`);
			} else if (eventSlave.weight > 95) {
				r.push(`chubby`);
			} else if (eventSlave.muscles > 30) {
				r.push(`肌肉发达的`);
			} else if (eventSlave.preg >= eventSlave.pregData.normalBirth/8) {
				r.push(`motherly`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`feminine`);
			}
			r.push(`大腿因支撑 ${his} 的身体而微微颤抖，身体栖在机器顶端的座架上，从丰盈的 ${his} 肛门。`);
			r.push(VCheck.Anal(eventSlave, 3));
			r.push(`${He} 知道这会很有挑战性，正深呼吸着，正在做 ${his} 最好的事情来保持放松。你无法抗拒拍打你的`);
			if (PC.dick !== 0) {
				r.push(`粗壮的阴茎轻柔地`);
			} else {
				r.push(`润滑的 strapon`);
			}
			r.push(`against ${his} 脸颊，发出一声忧虑的呻吟。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`你轻轻将 ${him} 推回，让 ${him} 逐渐适应新的角度。`);
			if (eventSlave.boobs > 2000) {
				r.push(`${His} 硕大的乳房摊在两侧， ${his}`);
				if (eventSlave.belly >= 5000) {
					r.push(belly);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`belly,`);
				} else {
					r.push(`现在挺直的躯干，`);
				}
				r.push(`你花了一会儿工夫玩弄它们，而 ${he} 准备好 ${himself}。`);
			}
			if (canDoVaginal(eventSlave)) {
				r.push(`${He} 吸气，${he} 感觉到`);
				if (PC.dick !== 0) {
					r.push(`你炽热的阴茎头`);
				} else {
					r.push(`你那穿戴式假阳具湿滑的头部`);
				}
				r.push(`part ${his} 阴唇，无疑已经感觉被填满了。`);
				r.push(VCheck.Vaginal(eventSlave, 3));
				r.push(`当你完全进入后，`);
				if (V.assistant.appearance === "monstergirl") {
					r.push(`在 ${his} 的屁股里开始插入`);
				} else {
					r.push(`在 ${his} 的屁股里开始插入`);
				}
				r.push(`to fuck ${him}, 越来越困难，正如 ${V.assistant.name} moans happily. The all-encompassing feeling of fullness as ${his} 小穴和屁股都被操到了承受极限`);
			} else {
				r.push(`${He}倒吸一口气，${he}感觉到你用手指捅进${his}已经塞满的屁股，把${his}括约肌又撑开了一点。你抽出手指，换上`);
				if (PC.dick !== 0) {
					r.push(`你肿胀的阴茎`);
				} else {
					r.push(`你的 strapon`);
				}
				r.push(`奴隶不由自主地扭动着，${his} 身体试图抗拒又一根阳具的侵入。`);
				r.push(VCheck.Anal(eventSlave, 3));
				r.push(`当你完全进入后，`);
				if (V.assistant.appearance === "monstergirl") {
					r.push(`在你的旁边`);
					if (PC.dick !== 0) {
						r.push(`dick`);
					} else {
						r.push(`strap-on`);
					}
					r.push(`在 ${his} 的屁股里开始`);
				} else {
					r.push(`在你的旁边`);
					if (PC.dick !== 0) {
						r.push(`dick`);
					} else {
						r.push(`strap-on`);
					}
					r.push(`在 ${his} 的屁股里开始`);
				}
				r.push(`to fuck ${him}, harder and harder, as ${V.assistant.name} moans happily. The all-encompassing feeling of fullness as ${his} 屁股被操到了承受极限`);
			}
			r.push(`迅速驱散了可怜的奴隶身上所有的女性优雅、镇定，或者说, <span class="devotion inc">任何清醒的思绪。</span> 在短暂地求饶之后, ${he} 便沦为本能的呻吟，嘴角流着口水，泪水从 ${his} eyes as you and ${V.assistant.name} 去你妈的 ${him} 进入麻木。当你达到高潮， ${V.assistant.name} 射精，用温热的液体填满奴隶的肛门。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`到这时${he}已经无助至极，你便`);
			if (eventSlave.belly >= 300000 || eventSlave.weight > 190) {
				r.push(`必须努力抬起`);
			} else {
				r.push(`轻轻抬起`);
			}
			r.push(`${him} 下fuckmachine并抱着 ${him} 到淋浴间。你把 ${him} 放在那儿，然后 ${V.assistant.name} 启动水流，用强劲的水柱脉冲按摩，让你精疲力竭的性爱玩偶恢复生机。 ${His} avatar 出现在淋浴间后方的屏幕上，制造出一种视觉错觉，看起来就像 ${he}'s 随着水流的节奏抚摸着奴隶。 ${He} 向奴隶保证，就像 ${he} 做的一样：`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`“你是个乖巧的小鸡鸡套，”${he}温柔地说。`);
					break;
				case "shemale":
					r.push(`“我喜欢你的屁股眼，”${he}礼貌地说。`);
					break;
				case "amazon":
					r.push(`“我喜欢fuck你的屁股眼，”${he}温柔地说。`);
					break;
				case "businesswoman":
					r.push(`"我敢肯定你不会立刻被卖掉," ${he} says.`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`“你是个乖巧的${girl}，”${he}说。`);
					break;
				case "goddess":
				case "hypergoddess":
					r.push(`“那儿，那儿，”${he}温柔地说。"你是位乖巧的性奴隶。"`);
					break;
				case "angel":
				case "cherub":
					r.push(`“那儿，那儿，”${he}温柔地说。"你是位乖巧的${girl}。"`);
					break;
				case "incubus":
				case "succubus":
				case "imp":
					r.push(`“你是个乖巧的小鸡鸡套，”${he}诚实地说道。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`“你是个乖巧的小育婴室，”${he}说。`);
					break;
				default:
					r.push(`"我喜欢你，" ${he} 欢快地说。`);
			}
			eventSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
