/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fSuckDick = function(slave) {
	const node = new DocumentFragment();

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	seX(slave, "penetrative", V.PC, "oral");

	const belly = slave.belly > 5000 ? bellyAdjective(slave) + " belly" : " belly";
	const amount = cumAmount(slave);
	let liquid = "precum";

	let genitals;
	if (slave.scrotum > 0) {
		if (slave.balls === 1) {
			genitals = "vestigial gonads";
		} else if (slave.balls === 2) {
			genitals = "small testes";
		} else if (slave.balls === 3) {
			genitals = "average balls";
		} else if (slave.balls === 4) {
			genitals = "large balls";
		} else if (slave.balls === 5) {
			genitals = "massive balls";
		} else if (slave.balls === 6) {
			genitals = "huge balls";
		} else if (slave.balls === 7) {
			genitals = "giant balls";
		} else if (slave.balls === 8) {
			genitals = "enormous balls";
		} else if (slave.balls === 9) {
			genitals = "monstrous balls";
		} else if (slave.balls === 0) {
			genitals = "soft scrotum";
		} else {
			genitals = "overly massive balls";
		}
	} else {
		if (slave.vagina !== -1) {
			genitals = "vaginal opening";
		} else {
			genitals = "soft perineum";
		}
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

	let lips;
	let lipsLong = "thin lips";
	if (V.PC.lips <= 10) {
		lips = "thin ";
	} else if (V.PC.lips <= 20) {
		lips = "attractive ";
	} else if (V.PC.lips <= 40) {
		lips = "full ";
	} else if (V.PC.lips <= 70) {
		lips = "plump ";
	} else if (V.PC.lips <= 95) {
		lips = "huge cartoon ";
	} else {
		lips = "puffy pussy-like ";
	}
	if (V.PC.lips > 10) {
		lipsLong = lips + (V.PC.lipsImplant > 0 ? "fake lips" : "natural lips");
	}
	lips += "lips";

	let r = [];

	if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
		r.push(`你让 ${slave.slaveName} 去你的办公室，并命令 ${him} 躺在地板上。${He} 照做了`);
		if (slave.devotion > 95) {
			r.push(`微笑着蹦跳过来快速亲了你一下，然后 ${he} 才遵从你的要求。`);
		} else if (slave.devotion > 50) {
			r.push(`毫不犹豫，随时准备服务和服从。`);
		} else if (slave.devotion > -50) {
			r.push(`带着惶恐的神情，仿佛害怕你会伤害${him}。`);
		} else if (slave.devotion <= -50) {
			r.push(`带着憎恨的表情，尽管只有在你威胁要惩罚${him}之后才这样。`);
		}
	} else {
		r.push(`你让人把${slave.slaveName}带进你的办公室，放在地板上。`);
	}

	r.push(`在${he}就位后，你走到${him}身边，欣赏${his}赤裸的身体，舔着你的${lipsLong}。${He}`);
	if (slave.devotion > 50) {
		r.push(`给你一个温柔的微笑。`);
	} else {
		r.push(`愤怒地瞪了你一眼。`);
	}

	if (hasAnyLegs(slave)) {
		if (hasBothLegs(slave)) {
			r.push(`你跪在${his}的双腿之间，`);
		} else {
			r.push(`你跪在${his}的腿旁，`);
		}
	} else {
		r.push(`You kneel`);
	}
	r.push(`在${his}胯前，握住${his}的${dickAdj}阴茎`);
	if (slave.dick > 6) {
		r.push(`with both hands`);
	} else if (slave.dick >2) {
		r.push(`with your hand`);
	} else {
		r.push(`在你的食指与拇指之间`);
	}

	r.push(`然后你低头靠近${his}龟头，同时`);
	if (canSee(slave)) {
		r.push(`你微笑着望进${his}的眼睛。`);
	} else {
		r.push(`你发出一声暗示性的声音。`);
	}
	r.push(`很明显，奴隶直到你伸出舌头舔到${his}阴茎的顶端之前，都不知道你的意图。`);

	switch (slave.fetish) {
		case Fetish.MINDBROKEN:
			r.push(`由于该奴隶心智崩溃，${he} 一动不动地躺着，${his} 脸上毫无反应，`);
			if (canAchieveErection(slave)) {
				r.push(`但习惯了性工作的要求，`);
			}
			break;
		case Fetish.BOOBS:
			if (hasAnyArms(slave)) {
				if (slave.boobs >= 300) {
					r.push(`奴隶抚摸着${his}的乳房，同时`);
				} else {
					r.push(`奴隶玩弄 ${his} 的乳头，同时`);
				}
			}
			break;
		case Fetish.BUTTSLUT:
			if (hasAnyArms(slave)) {
				r.push(`奴隶摩擦着${his}的肛门，同时`);
			}
			break;
		case Fetish.DOM:
			r.push(`奴隶将${his}的臀部向上挺起，同时`);
			break;
		default:
			r.push(`一声轻微的愉悦呻吟从奴隶唇间逸出，同时`);
	}
	if (canAchieveErection(slave)) {
		r.push(`${his} ${dickAdj} 的鸡巴开始膨胀变大。`);
	} else {
		r.push(`${his} 的阴茎稍微长大了一些，但由于 ${he} 无法勃起，所以仍然处于疲软状态。`);
	}

	if (slave.devotion >= 95) {
		r.push(`由于${slave.slaveName}爱你，${he}认为你即将做的事是对${his}忠诚的奖励。`);
	} else if (slave.devotion <= 20) {
		r.push(`由于 ${slave.slaveName} 厌恨你，${he} 对此感到矛盾，一方面想顺从你的意愿，另一方面又担心那个 ${he} 深恶痛绝的人会给予 ${him} 一个口交。第二种选择占了上风。`);
	}

	App.Events.addParagraph(node, r);
	r = [];

	r.push(`你停止正在做的事情，指示${him}在${he}即将射精时通知你。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He}专注于${his}`);
		r.push(canSee(slave) ? "dull" : "blind");
		r.push(`目光投向你。`);
	} else if (disobedience(slave) === 0) {
		r.push(`${He}点头。`);
	} else {
		r.push(`${He} 微微一笑。`);
	}

	r.push(`你再次为 ${him} 口交，这一次`);
	if (slave.foreskin > 0) {
		r.push(`撅起你的${lips}，含住${his}的龟头，将${his}的包皮向后滑开，同时用舌头在龟头上拨弄。`);
	} else {
		r.push(`用你的${lips}环住${his}阴茎的顶端，让龟头慢慢滑入你口中，同时用舌头拨弄。`);
	}

	r.push(`一旦龟头进入你的嘴里，你便开始缓慢地上下摆动头部，每次都再深入一点，直到`);
	if (slave.dick > 7) {
		r.push(`${his}巨大的龟头占满你的整个口腔。`);
	} else if (slave.dick > 5) {
		r.push(`${his}巨大的龟头撞到你的口腔后壁。`);
	} else if (canPenetrateThroat(slave)) {
		r.push(`${his}硕大的龟头正抵在你喉咙入口。`);
	} else if (slave.dick > 1) {
		r.push(`${his}的整个阴茎都深入你的口中。`);
	} else {
		r.push(`你嘴里含着${his}可爱的小阴茎，嘴唇紧贴着${his}的阴毛。`);
	}

	if (!canAchieveErection(slave)) { // Slaves unable to achieve an erection
		r.push(`只要${he}无法勃起，仅凭你用嘴就很难让${him}兴奋起来，所以`);
		if (slave.prostate > 0 && canDoAnal(slave)) { // Slaves with excitable prostate
			if (slave.dick > 2) {
				r.push(`左手握着${his}的阴茎，另一只手`);
			}
			r.push(`你把两个手指插进 ${his} 的肛门，去触碰 ${his} 的前列腺并按摩它。`);
		} else if (canDoVaginal(slave)) { // Slaves with non-virgin vagina and no chastity belt
			if (slave.dick > 2) {
				r.push(`左手握着${his}的阴茎，另一只手`);
			}
			if (slave.vagina < 3) {
				r.push(`你把两个手指插入${his}的阴道，粗暴地fuck${him}。`);
			} else {
				r.push(`你粗鲁地用拳头插入 ${his} 松弛的阴道。`);
			}
		} else if (slave.balls > 0) { // Slaves with balls outside the abdomen
			if (slave.dick > 2 && slave.scrotum > 0) {
				r.push(`左手握着${his}的阴茎，另一只手`);
			}
			r.push(`你抚摸 ${his} ${genitals}。`);
		} else if (V.seePee === 1 && jsRandom(1, 100) > 50) { // Involuntary urination ending
			r.push(`你继续吸吮奴隶的阴茎，但没有得到任何积极的反应。你注意到 ${he} ${slave.fetish === Fetish.MINDBROKEN ? "remains impassible" : "绷紧身体，紧张起来，拼命想为你高潮"}。突然，你注意到嘴里充满了苦涩和咸味，顺着喉咙流下，你赶紧把头移开，却迎面接了一股热尿流在脸上。`);

			App.Events.addParagraph(node, r);
			r = [];

			r.push(`最初的印象过后，你突然大笑起来，而 ${he} 仍留在地上，${slave.fetish === Fetish.MINDBROKEN ? "letting out the rest of the pee" : "trembling with fear"}。很明显这不是 ${his} 的错，${he} 已经尽 ${he} 所能去满足你的愿望，但你没有做出明智的选择，挑对给 ${him} 口交的奴隶。无论如何，发生的事不能就这样算了，必须给予适当的惩罚。`);
			if (canWalk(V.PC)) {
				r.push(`你站起身，站在 ${him} 面前，`);
			} else {
				r.push(`你爬到 ${him} 身上，`);
			}
			if (V.PC.dick > 0) {
				r.push(`将你的阴茎抽出来,`);
			} else if (slave.boobs > 5000) {
				r.push(`坐在 ${his} 巨大的乳房上，双腿张开，面对 ${him}，`);
			} else if (slave.boobs > 300) {
				r.push(`蹲在${his}的乳房上，面对${him}，`);
			} else {
				r.push(`蹲在${his}的胸口上，面向${him}，`);
			}
			r.push(`并把膀胱里的尿液全部排泄到${his}的脸上。`);
			if (slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`奴隶<span class="trust inc">松了一口气</span>，因为这只是${his}突然失禁的唯一后果。`);
				slave.trust += 2;
			}

			App.Events.addParagraph(node, r);
			r = [];

			liquid = "urine";

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			App.Events.addParagraph(node, r);

			return node;
		} else { // Player fails to orally please the slave
			r.push(`你继续吸吮奴隶的阴茎，持续了很长时间，却没有得到任何积极的反应。你注意到${he}如何努力挣扎，紧绷着身体，拼命想要为你射精，但毫无成效。对你来说，这似乎持续了数小时，你感到疲倦并放弃了。${He}露出了一张介于担忧和悲伤之间的表情。你让${him}明白，没有必要担心，你欣赏${his}的努力，并确信${he}会找到另一种方式来为你服务，以补偿你。`);

			App.Events.addParagraph(node, r);
			r = [];

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			App.Events.addParagraph(node, r);

			return node;
		}

		if (isMindbroken(slave)) {
			r.push(`没有任何警告，${his} ${dickAdj} 软垂的阴茎开始将精液释放到你的嘴里。就在那一刻，你移开了。`);
			r.push(`你本该知道对一个精神崩溃的奴隶会发生这种事。你转过头去，吐出嘴里的东西。`);
			r.push(cumFinal());

			App.Events.addParagraph(node, r);
			r = [];

			r.push(`斥责${him}没有意义，${his}的精神状态不允许${him}理解这一点。`);

			liquid = "cum";

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			App.Events.addParagraph(node, r);

			return node;
		} else {
			r.push(`你继续吸吮${his}那根软绵绵的${dickAdj}阴茎，决心要榨出${his}的精液。在某一刻，你感觉到${his}的阴茎微微颤动，${he}告诉你${his}的高潮即将到来。你最后一次用力吸吮，然后慢慢地将龟头从嘴里吐出，握住了${his}${dickAdj}阴茎${slave.dick > 2 ? "with your hand" : "with your forefinger and thumb"}的根部，用你的${lipsLong}轻轻摆弄着那柔软的阴茎，刚好及时地做着这些动作。`);
			r.push(cumFinal());
			r.push(`${He} 并不喜欢被迫高潮。`);

			App.Events.addParagraph(node, r);
			r = [];

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			slave.trust -= 2;
			slave.devotion -= 5;

			App.Events.addParagraph(node, r);
			return node;
		}
	} else {
		r.push(`你继续疯狂地吸吮 ${dickAdj} 奴隶的阴茎，舌头疯狂地舔舐着那根坚硬的肉柱，嘴唇紧紧包裹住它，用唾液不断润滑着那根不断勃起的阴茎。柔软的呻吟声从 ${his} 的嘴唇中不断溢出，像是痛苦又像是享受。就在某一刻，你嘴中的阴茎突然变得更加坚硬，几乎要刺穿你的喉咙，你知道你给予这根阴茎的狂热崇拜即将带来主人狂暴而强烈的高潮，那股快感几乎要将他撕裂。`);
		if (isHorny(V.PC)) {
			r.push(`这一切让你兴奋到几乎要自己达到高潮，除了嘴里含着一个阴茎外，没有任何身体上的刺激。`);
		}
		r.push(`你抬起头，直到只有${slave.dick > 4 ? " top half of the" : ""}龟头被你的${lips}含住，用舌头拨弄${slave.foreskin === 0 ? "the tip" : "the frenulum"}，然后`);
		if (slave.dick > 6) {
			r.push(`your hands`);
		} else if (slave.dick >2) {
			r.push(`your hand`);
		} else {
			r.push(`你的食指和拇指`);
		}
		r.push(`泵动阴茎，等待 ${him} 提醒你 ${he} 即将高潮。`);

		App.Events.addParagraph(node, r);
		r = [];

		if (slave.fetish === Fetish.MINDBROKEN) { // Mindbroken slaves don't warn the player
			r.push(`他精神已经崩溃，所以 ${he}'在 ${he} 做出高潮时无法反应。 ${He} 不't warn you, ${he} 没有给你任何线索，你只能感觉到 ${his} 阴茎微微颤动之前 ${his} 精液开始涌入你的嘴里。`);
			if (isHorny(V.PC)) {
				r.push(`口中的${His}精液让你超越极限，一阵强烈、极其愉悦且无休止的高潮掌控了你的心智。你本能地吞下奴隶射入你口中的精液，同时`);
				if (V.PC.dick > 0) {
					r.push(`你自己的精液洒落在你身下的地板上${V.PC.vagina >= 0 ? " and" : "."}`);
				}
				if (V.PC.vagina >= 0) {
					if (V.PC.vaginaLube === 0) {
						r.push(`你干燥的阴道有节奏地搏动着。`);
					} else if (V.PC.vaginaLube === 1) {
						r.push(`你自然的润滑液顺着双腿流下。`);
					} else {
						r.push(`你的阴道分泌物从双腿间涌出，汇成一滩。`);
					}
				} else if (V.PC.dick < 0) {
					r.push(`同时你的肛门有节奏地收缩着。`);
				}
				if (amount + (V.PC.belly > 5000 ? 100 : 0) > 150) {
					r.push(`${His} 射入的精液量大得让你的胃再也承受不住，你抬起头，释放出嘴里的东西。`);
					r.push(cumFinal(150));
				}
			} else {
				r.push(`你本该知道会发生这种事。你转过头，吐出嘴里的东西。`);
				r.push(cumFinal());
			}

			App.Events.addParagraph(node, r);
			r = [];

			r.push(`不值得责骂${him}，${his}的精神状态不允许${him}理解这件事。`);

			liquid = "cum";

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			App.Events.addParagraph(node, r);
			return node;
		} else if ((disobedience(slave) > 0 || (slave.fetish === Fetish.DOM && slave.devotion < 20 && slave.trust > 20)) && hasAnyArms(slave)) { // Disobedient slaves try to force the player to swallow, dominant slaves have a plus
			r.push(`你感到阴茎根部一阵搏动， ${amount <= 100 ? "liquid splatters in the back of your mouth" : "a thick spurt fills your mouth"}. 你感到 ${hasBothArms(slave) ? "the slave's hands" : "a hand"} 压在你的头上，把你往下按。`);
			if (canTalk(slave)) {
				r.push(`<span class="orangered">${Spoken(slave, "Yeah, now, I cum! All for you!")}</span>`);
			} else {
				r.push(`奴隶发出一声愉悦的哼叫，你明白了 <span class="orangered">${he} 确定要将所有 ${his} 精液射入你的口中.</span>`);
			}
			App.Events.addParagraph(node, r);
			r = [];

			if (isHorny(V.PC)) { // Horny player can't resist the disobedient slave
				r.push(`${his}的阴茎再次搏动，随之而来的精液射入口腔，让你超越极限，一阵强烈、极其愉悦且无休止的高潮掌控了你的心智。你没有力气也没有意愿抵抗，只是任由快感将你席卷，任由奴隶的双手引导你的头。`);
				r.push(swallow());
			} else if (overpowerCheck(slave, V.PC) >= jsRandom(1, 100)) {
				r.push(` 撞向 ${his} hand${hasBothArms(slave) ? "s" : ""} 并释放出 ${his} 抓住你的头，你设法把嘴从 ${his} 肉棒。`);
				if (canWalk(V.PC)) {
					if (slave.balls > 0 && slave.scrotum > 0) {
						r.push(`你站起身，狠狠踢${him}的${his} ${genitals}。`);
					} else if (slave.vagina >= 0) {
						r.push(`你愤怒地捏住并拧转${his}的阴唇。`);
					} else {
						r.push(` 你站起来并踢向 ${him} 在肛门里，硬得能进去半英尺。`);
					}
				} else {
					if (slave.balls > 0 && slave.scrotum > 0) {
						r.push(`你稍微挪开一点，然后 ${him} 两记强有力的拳头击中 ${his} ${genitals}.`);
					} else if (slave.vagina >= 0) {
						r.push(`你愤怒地捏住并拧转${his}的阴唇。`);
					} else {
						r.push(` 你击打 ${him} 在肛门里插得如此用力，以至于半只拳头卡在了里面。`);
					}
				}
				r.push(`尽管 ${his} 疼痛的面孔, ${his}高潮没有停止。`);

				r.push(cumFinal());

				slave.devotion--;
			} else {
				r.push(`你试图挣脱，但力气不够，而你徒劳的尝试只会让 ${him}再多一点。最终你放弃了，决定尽可能地合作，这样${he} 尽快结束。`);
				r.push(swallow());
				V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			}

			App.Events.addParagraph(node, r);
			r = [];

			r.push(`你看着 ${him}面带深深的愤怒。你内心清楚，发生的事情是你的错，你不应该让一个叛逆的奴隶把你置于危险之中。你决定不要严厉，只是简单地教训${him}关于奴隶的职责，他们必须遵守的规则，以及他们对主人应尽的尊重。你向${him}保证你信任${him} 会改好，好让你能为之感到骄傲 ${him}. <span class="trust inc">${He}点头了，但并没有多少信心。</span>`);

			liquid = "cum";

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			slave.trust += 10;

			App.Events.addParagraph(node, r);
			return node;
		} else if (!hasAnyArms(slave)) { // Slaves with no arms
			r.push(`你继续吸吮${him} until ${he} warns you that ${his}高潮即将到来。你移开嘴唇，抓住${his} 成员 ${slave.dick > 2 ? "with your hand" : "with your forefinger and thumb"}, 正好来得及感受到第一次收缩。`);

			r.push(cumFinal());

			App.Events.addParagraph(node, r);
			r = [];

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			slave.trust += 2;
			slave.devotion += 2;

			App.Events.addParagraph(node, r);
			return node;
		} else if (slave.skill.oral < 30 || (slave.skill.oral < 70 && jsRandom(1, 100) > 70)) { // Player decides to give an oral lesson to the slave
			r.push(`你翻阅了档案，意识到 ${slave.slaveName} 可以改进 ${his} 口交技巧，所以你决定给 ${him} 一堂关于如何彻底取悦阴茎的 master class。你采取 ${his} 双手放到你的头上，明确表示你想要 ${him} 来接手掌控，而你则专注于用你的 ${lipsLong}用言语和行动去教导${him}. 同时你抚摸着 ${his} 体征直到你采取 ${him}推到极限。你很了解你的奴隶，你也清楚 ${he}'即将在你口中喷发。`);
			r.push(swallow());

			App.Events.addParagraph(node, r);
			r = [];

			r.push(`你对 ${him}微笑，然后给 ${him} 你如何用嘴、嘴唇和舌头让 ${his}尽可能愉悦的高潮。你问 ${him} 好好记下，并在工作中或必要时加以运用。 ${He}点头，心怀感激。`);
			r.push(slaveSkillIncrease('oral', slave, 5));

			App.Events.addParagraph(node, r);
			r = [];

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			slave.trust += 2;
			slave.devotion += 2;

			App.Events.addParagraph(node, r);
			return node;
		} else if (isHorny(slave) && slave.devotion < 50 && slave.trust > 50 && jsRandom(1, 100) > 50) { // Slaves unable to warn with time enough
			r.push(`${He} warns you that ${his} 当你感到阴茎根部有搏动感时，高潮即将来临，并且 ${amount <= 100 ? "液体溅在你的口腔深处" : "a thick spurt fills your mouth"}.`);
			r.push(`你立刻退开，把嘴里的东西取了出来。 ${He}让 ${himself}走，${his}脸上露出担忧的神情，但 ${his} 快感和 ${his} 呻吟声愈发急促，在你口中射精让她更加兴奋 ${him}${isHorny(V.PC) ? ", and you too." : "."} 你看着 ${him}威胁地，你真的很生气。`);

			if (isHorny(V.PC)) {
				r.push(`你再也控制不住自己，一阵强烈、极其愉悦且无休止的高潮掌控了你的心智，`);
				if (V.PC.dick > 0) {
					r.push(`你自己的精液洒落在你身下的地板上${V.PC.vagina >= 0 ? " and" : "."}`);
				}
				if (V.PC.vagina >= 0) {
					if (V.PC.vaginaLube === 0) {
						r.push(`你干燥的阴道有节奏地搏动着。`);
					} else if (V.PC.vaginaLube === 1) {
						r.push(`你自然的润滑液顺着双腿流下。`);
					} else {
						r.push(`你的阴道分泌物从双腿间涌出，汇成一滩。`);
					}
				} else if (V.PC.dick < 0) {
					r.push(`同时你的肛门有节奏地收缩着。`);
				}
			}
			r.push(cumFinal(30));

			App.Events.addParagraph(node, r);
			r = [];

			r.push(`最后，你决定发生的事情并不严重到值得受到严厉的惩罚。你训诫 ${him} about self-control, the rules slaves must follow, and the respect they owe their owner. You assure ${him} that you trust ${him} 会改好，好让你能为之感到骄傲 ${him}. <span class="trust inc">${He} nods, without much conviction.</span>`);

			App.Events.addParagraph(node, r);
			r = [];

			liquid = "cum";

			r.push(cleanup());
			App.Events.addParagraph(node, r);

			r.push(newRumor.penetrative(slave));

			slave.devotion += 2;
			slave.trust += 5;
		} else if (V.week - slave.weekAcquired > 30 && slave.devotion > 90 && isPlayerLusting()) { // Senior devoted slaves can be rewarded by a horny player
			r.push(`This devoted slave has been serving you for quite some time. Horny as you are, you decide to reward ${him} 通过让 ${him} 继续前进。当 ${he} tells you that ${he} 即将射精，你没有把嘴移开，而是 ${his} 手与你的手相握，引导它放到你的头顶，让 ${him}知道你想要${him}主动并掌握正确的节奏。奴隶明白这一点，喘着粗气，${he} 准备非常愉快地满足你的愿望。`);
			r.push(swallow());

			App.Events.addParagraph(node, r);
			r = [];

			liquid = "cum";

			r.push(cleanup());
			App.Events.addParagraph(node, r);

			r.push(newRumor.penetrative(slave));

			slave.devotion += 5;
			slave.trust += 2;

			return node;
		} else { // Default
			r.push(`继续吸吮${him}, 用一只手抚摸${his}的身体，确保这个口交令人难忘。在某一刻你感觉到${his}的阴茎变硬，而${he}让你知道${his}的高潮即将到来。你最后一次用力吸吮后，慢慢地将龟头从嘴里吐出，取而代之的是${his} ${dickAdj} member ${slave.dick > 2 ? "with your hand" : "with your forefinger and thumb"}, 用你的 ${lipsLong}, 正好来得及感受到第一次收缩。`);
			r.push(cumFinal());

			if (isHorny(V.PC)) {
				r.push(`${His} 愉悦的呻吟让你超越极限，你与 ${him}, 一场无需用手、强烈、极其愉悦且无尽的高潮掌控了你的心神,`);
				if (V.PC.dick > 0) {
					r.push(`你自己的精液洒落在你身下的地板上${V.PC.vagina >= 0 ? " and" : "."}`);
				}
				if (V.PC.vagina >= 0) {
					if (V.PC.vaginaLube === 0) {
						r.push(`你干燥的阴道有节奏地搏动着。`);
					} else if (V.PC.vaginaLube === 1) {
						r.push(`你自然的润滑液顺着双腿流下。`);
					} else {
						r.push(`你的阴道分泌物从双腿间涌出，汇成一滩。`);
					}
				} else if (V.PC.dick < 0) {
					r.push(`同时你的肛门有节奏地收缩着。`);
				}
			}

			App.Events.addParagraph(node, r);
			r = [];

			r.push(cleanup());

			r.push(newRumor.penetrative(slave));

			slave.trust += 2;
			slave.devotion += 5;

			App.Events.addParagraph(node, r);
			return node;
		}
	}

	return node;

	/* FUNCTIONS */

	function swallow() {
		const text = [];

		text.push(`你把双手放在 ${his}身体来保持平衡,`);
		if (slave.dick > 7) {
			text.push(`as ${he} 用力把你的头向下按，试图把更多 ${his} ${dickAdj}将阴茎插入你体内，但苹果大小的龟头无法再深入。 ${His} 尿道口卡在你喉咙深处，正在排出液体 ${his} 直接射进你的肠道里。`);
		} else if (slave.dick > 4) {
			text.push(`while ${he}把你头按下去并 ${his} 抬起臀部，借助你充沛的唾液，尽管它很厚 ${his}阴茎，${he}成功地将它穿过你的喉咙并卡在食道里。你的膨胀的 ${lipsLong} 环绕阴茎宽大的根部，你的鼻子紧贴在 ${his}阴部。你感受到 ${his} ${dickAdj}阴茎在射精时的跳动 ${his} 在你的胃里。`);
		} else if (canPenetrateThroat(slave)) {
			text.push(`while ${he} pushes your head down and ${his} 抬起臀部，借助你丰富的唾液, ${he} 设法卡住 ${his} ${dickAdj} 阴茎在你的喉咙里。你的 ${lipsLong} 环绕阴茎的根部，你的鼻子紧贴在 ${his} 阴毛，当你感到 ${his} 阴茎跳动，迫使 ${his} 精液流进你的喉咙。`);
		} else {
			text.push(`as ${he} pushes your head down and ${his} 髋部向上，确保全部的 ${his} ${dickAdj} 阴茎都在你的嘴里。你的 ${lipsLong}环绕@${his}的基部@${his}阴茎，你的鼻子贴着@${his}阴毛，当你感到@${his} 精液射到你舌头的后部。`);
		}
		if (amount + (V.PC.belly > 5000 ? 100 : 0) > 150) {
			text.push(`${His} 精液量多到你的胃再也承受不住，你把手拍在 ${his} hips to let ${him}阴茎跳动，释放@${He} 明白了，松开了你的头，于是你可以释放 ${his}从你的@${canPenetrateThroat(slave) ? "throat" : "mouth"}.`);
			text.push(cumFinal(150));
		}

		return toSentence(text);
	}

	function cumFinal(partial = 0) {
		const text2 = [];
		let rest = amount - partial;

		if (rest < 0) {
			text2.push(`最后一滴精液从顶端渗出 ${his} 肉棒，黏稠地顺着茎身滑下。`);
		} else if (rest < 10) {
			text2.push(`${His} 肉棒抽搐了一下，一大滴黏稠的精液从顶端溢出，顺着茎身滑到根部。`);
		} else if (rest < 20) {
			text2.push(`${His}阴茎抽动，@${he} 羞怯地喷出几小股精液，洒在 ${his}阴毛。`);
		} else {
			let text3 = [];
			text3.push(`on ${his} ${belly}`);
			if (rest > 80) {
				text3.push(`超过 ${his} ${App.Desc.boobBits.noun(slave.boobs, false, true)}`);
				if (rest > 150) {
					text3.push(`on ${his}脸`);
					if (rest > 180) {
						text3.push(`${his} ${slave.hStyle === "bald" ? "bald head" : "hair"}`);
						if (rest >= 200) {
							text3.push(`在...上方的地板${his} head`);
						}
					}
				}
			}
			let where = toSentence(text3);

			if (amount <= 30) {
				text2.push(`${His} 阴茎抽动着，三股精液落在 ${where}.`);
			} else if (amount <= 60) {
				text2.push(`${His} 阴茎抽动着，几股精液落在 ${where}.`);
			} else if (amount <= 80) {
				text2.push(`${His} 阴茎抽动着，射出一大股精液 ${where}.`);
			} else if (amount <= 100) {
				text2.push(`${His} 鸡巴抽动着，大量精液喷落在 ${where}.`);
			} else if (amount <= 140) {
				text2.push(`${His} 阴茎抽动着跳起，巨大的精液喷涌而出，落在 ${where}.`);
			} else if (amount <= 160) {
				text2.push(`${His} 阴茎抽动着跳起，一股巨大而绵长的精液涌出，落在 ${where}.`);
			} else if (amount <= 180) {
				text2.push(`${His} 鸡巴抽动着跳起，射出一股绵长而丰沛的精液，落在 ${where}.`);
			} else if (amount <= 200) {
				text2.push(`${His} 阴茎抽动着跳起，一股骇人的绵长精液涌出，落在 ${where}.`);
			} else {
				text2.push(`${His} 阴茎抽动着跳起，一股过于巨大、无休无止的精液涌出，落在 ${where}.`);
			}
		}

		return toSentence(text2);
	}

	function cleanup() {
		const text = [];

		if (slaveCount() > 1) {
			text.push(`你命令你的另一名奴隶清理地板上的污物。`);
		} else if (canMove(slave)) {
			text.push(`你命令 ${slave.slaveName} 清理地板上的污物，这 ${he}做了。`);
		}

		if (canTaste(V.PC)) {
			text.push(`奴隶的${liquid}味道充满你的口腔，`);
		} else if (canSmell(V.PC)) {
			text.push(`你觉得自己的嘴里有那名奴隶的 ${liquid},`);
		} else {
			text.push(`你知道自己的嘴里有那名奴隶的 ${liquid},`);
		}
		if (V.PC.refreshmentType === 0) {
			text.push(`于是你抽起你偏爱的${V.PC.refreshment}来消除它。`);
		} else if (V.PC.refreshmentType === 1) {
			text.push(`于是你喝了一杯${V.PC.refreshment}来消除它。`);
		} else if (V.PC.refreshmentType === 2) {
			text.push(`于是你吃了一盘${V.PC.refreshment}来消除它。`);
		} else {
			text.push(`于是你漱口以去除那股味道。`);
		}

		if (canMove(slave) && slave.fetish !== Fetish.MINDBROKEN && V.postSexCleanUp > 0) {
			text.push(`你的${liquid === "cum" ? " satisfied" : ""}奴隶`);
			switch (slave.assignment) {
				case "whore":
					text.push(`前往浴室清理${himself}，然后回去继续公开出卖${his}的身体。`);
					break;
				case "serve the public":
					text.push(`头部去浴室清洁@${himself} 然后重新允许公众使用 ${his} 身体。`);
					break;
				case "rest":
					text.push(`前往浴室清理${himself}，然后爬回床上。`);
					break;
				case "get milked":
					text.push(`匆忙去浴室清洁@${himself}`);
					if (slave.lactation > 0) {
						text.push(`然后去把${his}胀奶胀得难受的乳房排空。`);
					} else {
						text.push(`然后休息到@${his} 睾丸已经准备好再次被榨干了。`);
					}
					break;
				case "please you":
					text.push(`hurries to the bathroom to clean ${himself} 然后重新等待你下次使用 ${his} 身体，仿佛什么都没发生过。`);
					break;
				case "be a subordinate slave":
					text.push(`移动到浴室清洁@${himself}, 不过迟早会有另一个奴隶决定轮到自己来享用 ${him}.`);
					break;
				case "be a servant":
					text.push(`hurries to the bathroom to clean ${himself}, since ${his} 你使用……的时候，杂务可不会自己完成 ${him}.`);
					break;
				case "be your Head Girl":
					text.push(`hurries to the bathroom to clean ${himself},担心@${his} 你使用……的时候，那些家伙可不会闲着惹麻烦 ${him}.`);
					break;
				case "guard you":
					text.push(`匆匆离开去清理${himself}，以便你无人看守的时间尽可能短。`);
					break;
				case "work in the brothel":
					text.push(`去清理${himself}，这样${his}的下一位顾客就完全不知道${he}刚才做了什么。`);
					break;
				case "serve in the club":
					text.push(`去清洗${himself}，让它看起来没被使用过。`);
					break;
				case "work in the dairy":
					text.push(`离开去仔细清洗${himself}，以免弄脏整洁的奶牛场。`);
					break;
				case "work as a farmhand":
					text.push(`去清洗${himself}，以免污染${V.farmyardName}里的食物。`);
					break;
				case "work as a servant":
					text.push(`急忙去清洗${himself}，迫不及待地想回去处理${his}尚未做完的杂务。`);
					break;
				case "work as a nanny":
					text.push(`匆匆离开去清理${himself}，然后返回${V.nurseryName}。`);
					break;
				default:
					text.push(`匆匆离开去清洗${himself}。`);
			}
		}

		return text.join(' ');
	}
};
