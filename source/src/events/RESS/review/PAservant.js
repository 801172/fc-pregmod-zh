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
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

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
				r.push(`and kindly voice of your goddess`);
				break;
			case "loli":
				r.push(`and childish voice of your ${loliA}`);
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
				r.push(`and harassing voice of your imp`);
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
			`personal assistant coming from your office. Looking in, you are treated to the sight of`,
			App.UI.DOM.combineNodes(contextualIntro(PC, eventSlave, true), "'s")
		);
		if (eventSlave.butt > 8) {
			r.push(`ridiculous bottom jiggling`);
		} else if (eventSlave.butt > 4) {
			r.push(`big behind bouncing`);
		} else {
			r.push(`cute rear`);
		}
		if (eventSlave.belly >= 5000) {
			r.push(r.pop() + `, and the ${belly} rounded belly hanging between ${his} legs,`);
		}
		r.push(`as ${he} 拿着一块柔软的无尘布和一瓶屏幕清洁剂，伸手越过你桌子的玻璃表面。 ${capFirstChar(V.assistant.name)} is displaying ${hisA} 头像正好位于奴隶正在擦拭的玻璃屏幕下方，而且 ${heA}'s displaying it nude. ${HeA}'s positioned ${himselfA} 以至于可怜的奴隶看起来像是在擦拭`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`${hisA} hair-tentacles`);
				break;
			case "shemale":
				r.push(`the shaft of ${hisA} massive prick`);
				break;
			case "amazon":
				r.push(`the insides of ${hisA} muscular thighs`);
				break;
			case "businesswoman":
				r.push(`${hisA} pussy`);
				break;
			case "fairy":
				r.push(`${hisA} tiny body`);
				break;
			case "pregnant fairy":
				r.push(`${hisA} tiny yet swollen body`);
				break;
			case "goddess":
				r.push(`${hisA} motherly tits`);
				break;
			case "hypergoddess":
				r.push(`${hisA} huge pregnant belly`);
				break;
			case "loli":
				r.push(`${hisA} flat chest`);
				break;
			case "preggololi":
				r.push(`${hisA} pregnant belly`);
				break;
			case "angel":
				r.push(`${hisA} wide-spread wings`);
				break;
			case "cherub":
				r.push(`${hisA} cute pussy`);
				break;
			case "incubus":
				r.push(`${hisA} throbbing prick`);
				break;
			case "succubus":
				r.push(`${hisA} lovely pussy`);
				break;
			case "imp":
				r.push(`${hisA} pussy`);
				break;
			case "witch":
				r.push(`${hisA} plump tits`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`${hisA} phallic tentacles`);
				break;
			case "schoolgirl":
				r.push(`${hisA} perky tits`);
		}
		r.push(`用屏幕清洁剂擦拭着，并对涨红了脸的仆从说着下流话。 "Ohh, that feels good," ${heA} 呻吟着。 "Rub me right there, you ${SlaveTitle(eventSlave)} slut! I love it!" The poor slave is doing ${his} 最好赶紧离开，既尴尬又不知道该如何回应 ${V.assistant.name}'s behavior.`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Share the slave with your PA`, share, virginityWarning()),
			canDoAnal(eventSlave)
				? new App.Events.Result(`用你的PA双插奴隶`, double, virginityWarning())
				: new App.Events.Result()
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `This option will take ${his} virginity`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `This option will take ${his} anal virginity`;
			}
		}

		function share() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(
				`You enter, eliciting an embarrassed`,
				Spoken(eventSlave, `"Um, hi ${Master}"`),
				`from ${eventSlave.slaveName} and a cheery wave from ${V.assistant.name}. 晨间洗漱进行到这一步，你正好赤身裸体，于是你`
			);
			if (PC.belly >= 5000) {
				r.push(`heft yourself`);
			} else if (PC.belly >= 1500) {
				r.push(`clamber up`);
			} else {
				r.push(`leap up`);
			}
			r.push(`到桌面上，跪直身体，双腿分开。 (当然，桌子正是为此加固并密封的。) You point meaningfully at your`);
			if (PC.dick !== 0) {
				r.push(`stiff prick`);
				if (PC.vagina !== -1) {
					r.push(`and flushed pussy`);
				}
				r.push(r.pop() + `, and the obedient slave`);
				if (eventSlave.belly >= 5000) {
					r.push(`hefts ${himself}`);
				} else {
					r.push(`clambers`);
				}
				r.push(`up to suck you off`);
				if (PC.vagina !== -1) {
					r.push(`and eat you out`);
				}
				r.push(r.pop() + `. When you're close, you surprise ${him} by pulling your cock out of ${his} 嘴里，把精液喷洒在玻璃上。`);
			} else {
				r.push(`hot cunt, and the obedient slave`);
				if (eventSlave.belly >= 5000) {
					r.push(`hefts ${himself}`);
				} else {
					r.push(`clambers`);
				}
				r.push(`up to eat you out. You surprise ${him} 你慢条斯理地拖长口交过程，暗地里是为了尽可能多地把唾液和阴部汁液弄到玻璃上。`);
			}
			r.push(`${capFirstChar(V.assistant.name)} shifts ${hisA} 化身，好让这些全都落到 ${hisA}`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`cocks.`);
					break;
				case "shemale":
					r.push(`huge cock.`);
					break;
				case "amazon":
					r.push(`muscular pussy.`);
					break;
				case "businesswoman":
					r.push(`mature pussy.`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`tiny body.`);
					break;
				case "goddess":
					r.push(`fertile pussy.`);
					break;
				case "hypergoddess":
					r.push(`gaping pussy.`);
					break;
				case "loli":
				case "cherub":
					r.push(`tight virgin pussy.`);
					break;
				case "preggololi":
					r.push(`tight young pussy.`);
					break;
				case "angel":
					r.push(`处女的小穴。`);
					break;
				case "incubus":
					r.push(`perfect dick.`);
					break;
				case "succubus":
					r.push(`lovely pussy.`);
					break;
				case "imp":
					r.push(`slutty pussy.`);
					break;
				case "witch":
					r.push(`plump breasts.`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`pussy-like body.`);
					break;
				case "schoolgirl":
					r.push(`pretty young pussy.`);
			}
			r.push(`"Clean me off, ${eventSlave.slaveName}," ${heA} demands, winking broadly at you. The slave, knowing that commands from ${himA} are commands from you, repositions ${himself} to lick up the`);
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
			r.push(`这让奴隶蹲伏下来，带着 ${his} ass pointed at you,`);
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
						r.push(`stroke yourself`);
					}
					r.push(`rapidly back to full mast,`);
				} else {
					r.push(`don a strap-on,`);
				}
				r.push(`${V.assistant.name} opines helpfully, "Hey ${eventSlave.slaveName}! You're about to get fucked!" 奴隶顺从地伸手向后掰开 ${his} buttocks and relaxing, but ${V.assistant.name} ruins ${his} attempt at graceful submission.`);
				if (PC.title === 1) {
					r.push(`"Siiir,`);
				} else {
					r.push(`"Ma'aaam,`);
				}
				r.push(`${he}'s bluuuushing," ${he} 嘲讽地说道，而奴隶因重新涌起的羞耻感而僵住，更不用说刺激感了，随着你插入 ${him}.`);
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
						r.push(`stroke yourself`);
					}
					r.push(`rapidly back to full mast,`);
				} else {
					r.push(`don a strap-on,`);
				}
				r.push(`${V.assistant.name} opines helpfully, "Hey ${eventSlave.slaveName}! 你要被爆菊了！" 奴隶反应过来，顺从地伸手张开 ${his} 的臀部，并放松 ${his} 的肛门，但 ${V.assistant.name} 毁坏了 ${his} 试图优雅地进行肛交的尝试。"`);
				if (PC.title === 1) {
					r.push(`Siiir,`);
				} else {
					r.push(`Ma'aaam,`);
				}
				r.push(`${he}'s bluuuushing," ${heA} 嘲弄地说道，当你插入时，奴隶因重新涌上的羞耻——更不用说不适——而绷紧了身体 ${him}.`);
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`${He} 继续舔舐着，清理你留下的狼藉，同时 ${V.assistant.name} does everything ${he} 尽力让奴隶看起来像是在取悦 ${him}. Partway through, ${V.assistant.name} 伸出一只手想和你击掌，惹来一阵愤懑的咕哝声 <span class="mediumaquamarine">or perhaps even laughter</span> as ${his} owner and ${his} owner's personal assistant program high-five over ${his} back.`);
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
				Spoken(eventSlave, `"Um, hi ${Master}"`),
				`from ${eventSlave.slaveName}, and ask ${V.assistant.name} if ${he}'d like to DP the slave with you.`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`"Oh yes," ${heA} 在奴隶忧虑的呻吟声中威胁般地低语，并 ${hisA} avatar begins to stroke ${hisA} dicks meaningfully.`);
					break;
				case "shemale":
				case "incubus":
					r.push(`"Fuck yes," ${heA} 在奴隶忧虑的呻吟声中发出低沉的哼声，并 ${hisA} avatar begins to stroke ${hisA} cock meaningfully.`);
					break;
				case "amazon":
					r.push(`"Yeah!" ${heA} 在奴隶忧虑的呻吟声中大喊，并 ${hisA} 化身迅速戴上一个由猛犸象牙雕刻而成的大号假阳具。`);
					break;
				case "businesswoman":
					r.push(`"Oh yes," ${heA} 在奴隶忧虑的呻吟声中施虐般地低语，并 ${hisA} 化身迅速戴上一个仿真的假阳具。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`"Oh yeah!" ${heA} 在奴隶忧虑的呻吟声中大喊，并 ${hisA} avatar 迅速召唤出一根魔法漂浮阴茎。`);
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
					r.push(`"Just this once," ${heA} says stroking ${his} 阴蒂，随着它不断膨胀成一根功能齐全的阴茎。`);
					break;
				case "imp":
					r.push(`"Fuck yes," ${heA} 在奴隶忧虑的呻吟声中发出低沉的哼声，并 ${hisA} 角色迅速戴上一个巨大的带刺假阳具。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`"Of course," ${heA} 在奴隶忧虑的呻吟声中大喊，并 ${hisA} 角色迅速变出一个巨大的、肉质的、球状阴茎。`);
					break;
				default:
					r.push(`"Fuck yeah!" ${heA} 为奴隶恐惧的呻吟而欢呼，并 ${hisA} 化身迅速戴上一个仿真的假阳具。`);
			}
			r.push(`You indicate a fuckmachine in the corner of the room, and the slave obediently hurries over to it. It's vertical, and ${he} hops up on it, positioning ${his} anus over its`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`pair of dildos. They insert themselves`);
					break;
				case "shemale":
				case "incubus":
					r.push(`frighteningly big dildo. It inserts itself`);
					break;
				case "amazon":
					r.push(`animalistically ribbed dildo. It inserts itself`);
					break;
				case "imp":
					r.push(`terrifyingly spiked, huge dildo. It inserts itself`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`frighteningly big, lumpy and uneven dildo. It inserts itself`);
					break;
				default:
					r.push(`large dildo. It inserts itself`);
			}
			r.push(`温柔而坚定地，然后停下，喘着气的奴隶的`);
			if (eventSlave.weight > 130) {
				r.push(`thick`);
			} else if (eventSlave.weight > 95) {
				r.push(`chubby`);
			} else if (eventSlave.muscles > 30) {
				r.push(`heavily muscled`);
			} else if (eventSlave.preg >= eventSlave.pregData.normalBirth/8) {
				r.push(`motherly`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`feminine`);
			}
			r.push(`thighs quivering a little from supporting ${his} 身体栖在机器顶端的座架上，从丰盈的 ${his} 肛门。`);
			r.push(VCheck.Anal(eventSlave, 3));
			r.push(`${He} 知道这会很有挑战性，正深呼吸着，正在做 ${his} best to stay relaxed. You cannot resist slapping your`);
			if (PC.dick !== 0) {
				r.push(`big cock lightly`);
			} else {
				r.push(`lubricated strap-on`);
			}
			r.push(`against ${his} 脸颊，发出一声忧虑的呻吟。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`You push ${him} gently backward, letting ${him} 逐渐适应新的角度。`);
			if (eventSlave.boobs > 2000) {
				r.push(`${His} 硕大的乳房摊在两侧， ${his}`);
				if (eventSlave.belly >= 5000) {
					r.push(belly);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`belly,`);
				} else {
					r.push(`now upright torso,`);
				}
				r.push(`你花了一会儿工夫玩弄它们，而 ${he} prepares ${himself}.`);
			}
			if (canDoVaginal(eventSlave)) {
				r.push(`${He} gasps as ${he} feels`);
				if (PC.dick !== 0) {
					r.push(`your hot dickhead`);
				} else {
					r.push(`the slick head of your strap-on`);
				}
				r.push(`part ${his} 阴唇，无疑已经感觉被填满了。`);
				r.push(VCheck.Vaginal(eventSlave, 3));
				r.push(`当你完全进入后，`);
				if (V.assistant.appearance === "monstergirl") {
					r.push(`dildos in ${his} butt begin`);
				} else {
					r.push(`dildo in ${his} butt begins`);
				}
				r.push(`to fuck ${him}, harder and harder, as ${V.assistant.name} moans happily. The all-encompassing feeling of fullness as ${his} 小穴和屁股都被操到了承受极限`);
			} else {
				r.push(`${He} gasps as ${he} feels you push a finger up ${his} already-full butt and pull ${his} sphincter a bit wider. You withdraw it and replace it with`);
				if (PC.dick !== 0) {
					r.push(`your turgid cock`);
				} else {
					r.push(`your strap-on`);
				}
				r.push(`the slave writhes involuntarily, ${his} 身体试图抗拒又一根阳具的侵入。`);
				r.push(VCheck.Anal(eventSlave, 3));
				r.push(`当你完全进入后，`);
				if (V.assistant.appearance === "monstergirl") {
					r.push(`dildos alongside your`);
					if (PC.dick !== 0) {
						r.push(`dick`);
					} else {
						r.push(`strap-on`);
					}
					r.push(`in ${his} butt begin`);
				} else {
					r.push(`dildo alongside your`);
					if (PC.dick !== 0) {
						r.push(`dick`);
					} else {
						r.push(`strap-on`);
					}
					r.push(`in ${his} butt begins`);
				}
				r.push(`to fuck ${him}, harder and harder, as ${V.assistant.name} moans happily. The all-encompassing feeling of fullness as ${his} 屁股被操到了承受极限`);
			}
			r.push(`迅速驱散了可怜的奴隶身上所有的女性优雅、镇定，或者说, <span class="devotion inc">任何清醒的思绪。</span> 在短暂地求饶之后, ${he} 便沦为本能的呻吟，嘴角流着口水，泪水从 ${his} eyes as you and ${V.assistant.name} fuck ${him} into insensibility. When you climax, ${V.assistant.name} 射精，用温热的液体填满奴隶的肛门。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`By this point ${he}'s so helpless that you`);
			if (eventSlave.belly >= 300000 || eventSlave.weight > 190) {
				r.push(`have to struggle to lift`);
			} else {
				r.push(`gently lift`);
			}
			r.push(`${him} off the fuckmachine and carry ${him} to the shower. You set ${him} down there, and ${V.assistant.name} 启动水流，用强劲的水柱脉冲按摩，让你精疲力竭的性爱玩偶恢复生机。 ${His} avatar 出现在淋浴间后方的屏幕上，制造出一种视觉错觉，看起来就像 ${he}'s 随着水流的节奏抚摸着奴隶。 ${He} reassures to the slave as ${he} does:`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`"You're a good little cocksock," ${he} says kindly.`);
					break;
				case "shemale":
					r.push(`"I like your butthole," ${he} says politely.`);
					break;
				case "amazon":
					r.push(`"I like fucking your butthole," ${he} says kindly.`);
					break;
				case "businesswoman":
					r.push(`"我敢肯定你不会立刻被卖掉," ${he} says.`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`"You're a good ${girl}," ${he} says.`);
					break;
				case "goddess":
				case "hypergoddess":
					r.push(`"There, there," ${he} says kindly. "You are a good sex slave."`);
					break;
				case "angel":
				case "cherub":
					r.push(`"There, there," ${he} says kindly. "You are a good ${girl}."`);
					break;
				case "incubus":
				case "succubus":
				case "imp":
					r.push(`"You're a good little cocksleeve," ${he} says honestly.`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`"You're a good little nursery," ${he} says.`);
					break;
				default:
					r.push(`"I like you," ${he} says cheerily.`);
			}
			eventSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
