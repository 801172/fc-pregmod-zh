App.Events.RESSImpregnationPlease = class RESSImpregnationPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seePreg !== 0,
			() => V.PC.dick !== 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => (s.fetish === "pregnancy" || s.energy > 95),
				s => s.devotion > 50,
				s => s.vagina !== 0,
				s => s.anus > 0,
				hasAnyArms,
				canWalk,
				isFertile, // This is fine for fery cycle, since this is the slave being in heat from their natural cycle.
				s => s.eggType === "human",
				s => s.fetishKnown === 1,
				s => !(s.geneticQuirks.superfetation === 2 && (s.intelligence + s.intelligenceImplant > 15) && s.womb.length > 0) || (s.belly < (s.pregAdaptation * 1750)) // Material conditional: only false if first condition is true and second is false
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let isFaceUp = true;
		const isPregnantAndSuperfetation = (eventSlave.geneticQuirks.superfetation === 2 && eventSlave.pregKnown === 1);

		let r = [];
		r.push(`Taken by a mood,`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		if (isPregnantAndSuperfetation) {
			if (eventSlave.belly >= 750000) {
				r.push(`勉强走进你的办公室，随后转身靠在${his} ${belly}的肚子上。等${he}终于在紧绷的肚腹上靠得舒服后，${he}扭动着${his}露出的部位`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`带着奇异的光芒`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				isFaceUp = false;
			} else if (eventSlave.belly >= 450000) {
				r.push(`带着奇异的光芒慢慢摇摇摆摆走进你的办公室`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				r.push(`${He}小心地在你的书桌前转身，闷哼一声向前倾身，靠在${his} ${belly}的肚子上，让肚子分开${his}的双腿，同时露出${his}`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`对你。${He}小心翼翼地揉着${his}翻腾的肚子，${he}则对着你扭动${his}屁股。`);
				isFaceUp = false;
			} else if (eventSlave.belly >= 300000) {
				r.push(`带着奇异的光芒慢慢摇摇摆摆走进你的办公室`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				r.push(`${He}小心地在你的书桌前转身，闷哼一声向前倾身，靠在${his} ${belly}的肚子上，让肚子分开${his}的双腿，同时露出${his}`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`对你。`);
				isFaceUp = false;
			} else if (eventSlave.belly >= 150000) {
				r.push(`在${his}自身的重量下几乎绊倒，${he}摇摇摆摆地走进你的办公室，带着一种奇怪的光芒`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				r.push(`${He}挪到沙发边，随着${his} ${belly}的肚子压向地板，闷哼一声向前倾身，分开${his}的双腿并露出${his}`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`对你。`);
				isFaceUp = false;
			} else if (eventSlave.belly >= 60000) {
				r.push(`带着奇异的光摇摇摆摆地走进你的办公室`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				r.push(`${He}挪到沙发旁，向前倾身，分开${his}的双腿，露出${his}`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`对你。`);
				isFaceUp = false;
			} else if (eventSlave.belly >= 10000) {
				r.push(`带着奇异的光彩匆匆摇摇摆摆走进你的办公室`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				r.push(`${He}在沙发上坐下，往下挪了挪，让${his}的屁股正好位于沙发边缘，${his} ${belly}的肚子高高翘在空中。随后${He}分开${his}的双腿，露出${his}`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`对你。`);
			} else {
				r.push(`带着奇异的光芒匆匆走进你的办公室`);
				if (canSee(eventSlave)) {
					r.push(`in ${his} 目光。`);
				} else {
					r.push(`on ${his} 脸上。`);
				}
				r.push(`${He}在沙发上坐下，往下挪了挪，让${his}的屁股正好贴在沙发边缘。随后${He}张开${his}双腿，并用${hasBothArms(eventSlave) ? "one" : `${his}`} hand to spread ${his}`);
				if (eventSlave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`pussylips`);
				}
				r.push(`for you.`);
			}
			if (!canTalk(eventSlave)) {
				r.push(`${He} 用手比划怀孕的样子`);
				if (!hasBothArms(eventSlave)) {
					r.push(`${his}`);
				} else if (eventSlave.belly < 10000) {
					r.push(`${his} other`);
				} else {
					r.push(`one`);
				}
				r.push(`用手，淫秽地做手势，示意你将精液射入${his}仍然非常肥沃的`);
				if (eventSlave.mpreg === 1) {
					r.push(`asspussy.`);
				} else {
					r.push(`小穴。`);
				}
			} else {
				r.push(Spoken(eventSlave, `"请再放一个孩子进我身体里，${Master}，我还有的是地方，"`));
				if (eventSlave.lips > 70) {
					r.push(`${he} 透过 ${his} 吸吮阴茎的嘴唇哀求道。`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`${he}透过${his}可笑的穿孔哀求。`);
				} else {
					r.push(`${he} begs.`);
				}
				r.push(Spoken(eventSlave, `“我受不了了。我需要再给你造一个奴隶，${Master}。请把我的身体塞满，塞进我的子宫能容纳的尽可能多的未来奴隶。让我成为你的奴隶生产线。”`));
			}
		} else {
			r.push(`带着奇异的光芒匆匆走进你的办公室`);
			if (canSee(eventSlave)) {
				r.push(`in ${his} 目光。`);
			} else {
				r.push(`on ${his} 脸上。`);
			}
			r.push(`${He}在沙发上坐下，往下挪了挪，让${his}的屁股正好贴在沙发边缘。随后${He}张开${his}双腿，并用${hasBothArms(eventSlave) ? "one" : `${his}`} hand to spread ${his}`);
			if (eventSlave.mpreg === 1) {
				r.push(`asshole`);
			} else {
				r.push(`pussylips`);
			}
			r.push(`for you.`);
			App.Events.addParagraph(node, r);
			r = [];

			if (!canTalk(eventSlave)) {
				r.push(`${He}`);
				if (hasBothArms(eventSlave)) {
					r.push(`用 ${his} 另一只手比划着怀孕的样子，`);
				} else {
					r.push(`转而用${his}的手比划怀孕的样子，`);
				}
				r.push(`向你做着猥亵的手势，让你在 ${his} 肥沃的体内射精`);
				if (eventSlave.mpreg === 1) {
					r.push(`ass`);
				}
				r.push(`小穴。`);
			} else {
				r.push(Spoken(eventSlave, `"请让我怀上，${Master}，"`));
				if (eventSlave.lips > 70) {
					r.push(`${he} 透过 ${his} 吸吮阴茎的嘴唇哀求道。`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`${he}透过${his}可笑的穿孔哀求。`);
				} else {
					r.push(`${he} begs.`);
				}
				r.push(Spoken(eventSlave, `“我受不了了。我需要为你再制造一个奴隶，${Master}。请把我的身体当作你的奴隶工厂吧。”`));
			}
		}
		if (canSee(eventSlave)) {
			r.push(`${He}睁大眼睛凝视着你，`);
		} else {
			r.push(`${He}摆出一副小孩讨糖吃的表情面对你，`);
		}
		r.push(`急切地等待你的答复。`);
		App.Events.addParagraph(node, r);

		let responses = [new App.Events.Result(`把奴隶放进${him}`, impregnate)];
		if (eventSlave.mpreg === 0) {
			responses.push(new App.Events.Result(`使用${his}的屁股，但给${him}${he}想要的东西`, impregnateAss));
			responses.push(new App.Events.Result(`改为偷偷塞进${his}的屁股里`, sneak));
		} else {
			responses.push(new App.Events.Result(`使用 ${his} 的屁股，但射在 ${his} 的背上`, back));
		}
		if (cumSlaves().length >= 5) {
			responses.push(new App.Events.Result(`用乳品房的阴茎奶让${him}受孕`, dairy));
		}
		App.Events.addResponses(node, responses);

		function impregnate() {
			r = [];
			if (eventSlave.mpreg === 1) {
				if (!canDoAnal(eventSlave)) {
					r.push(`你缓缓解开${his}的贞操装置，让${him}对即将发生的事充满期待。`);
				}
			} else if (eventSlave.chastityVagina) {
				r.push(`你缓缓解开${his}的贞操装置，让${him}对即将发生的事充满期待。`);
			}
			r.push(`尽管有${himself}，当${he}感受到你的阴茎进入${his}时，${he}还是崩溃了`);
			if (eventSlave.mpreg === 1) {
				if (eventSlave.anus === 1) {
					r.push(`deliciously tight`);
				} else if (eventSlave.anus === 2) {
					r.push(`well experienced`);
				} else {
					r.push(`fucked-out`);
				}
				r.push(`臀部。`);
			} else {
				if (eventSlave.vagina === 1) {
					r.push(`deliciously tight`);
				} else if (eventSlave.vagina === 2) {
					r.push(`well experienced`);
				} else {
					r.push(`fucked-out`);
				}
				r.push(`cunt.`);
			}
			if (isPregnantAndSuperfetation) {
				r.push(`${He} 贴着你摩擦`);
			} else {
				r.push(`${He}抬头对你露出安慰的微笑`);
			}
			r.push(`好让你知道${he}并没有痛苦或难受，眨去${his}喜悦的泪水。`);
			if (isFaceUp) {
				r.push(`${He} 伸手把 ${himself} 紧紧搂向你，`);
				if (eventSlave.bellyPreg >= 5000) {
					r.push(`但 ${his} 当前怀孕的饱满隆起阻碍了 ${his} 的努力，而你正接纳 ${him}。`);
				} else if (eventSlave.belly >= 5000 && eventSlave.boobs < 600) {
					r.push(`${his} 被 ${eventSlave.inflationType} 塞满的大肚子在你接纳 ${him} 时顶着你。`);
				} else if (V.PC.belly >= 5000) {
					r.push(`但${he}最多也只能把${himself}贴在你鼓起的肚子上。`);
				} else if (eventSlave.boobs < 600 && eventSlave.belly < 5000) {
					r.push(`${his}小巧的乳房让${him}能紧贴着你依偎，面对面，而你则进入${him}。`);
				} else if (eventSlave.boobs < 10000) {
					r.push(`and ${his} big tits`);
					if (eventSlave.bellyFluid >= 2000) {
						r.push(`以及塞满${eventSlave.inflationType}的肚子`);
					}
					r.push(`当你进入${him}时，在你们之间形成柔软的缓冲。`);
				} else {
					r.push(`但${his}巨大的乳房阻止了${him}将${himself}带得太靠近你，当你接受${him}时。`);
				}
			} else {
				r.push(`${He}向后伸手握住你的手，缓缓将它带回${his}隆起的孕肚上。`);
			}
			r.push(`${He} 极其享受 ${himself}，但 ${he} 又再次失控，当 ${he} 感受到你的`);
			if (V.PC.balls >= 30) {
				if (isPregnantAndSuperfetation) {
					r.push(`种子撑大 ${his} 的子宫，直到 ${his} 的肚子`);
					if (eventSlave.belly >= 2000) {
						r.push(`明显比${he}刚开始时大了不少。`);
					} else {
						r.push(`膨胀并随着精液的注入而摇晃。`);
					}
				} else {
					r.push(`种子填满${his}狭窄的子宫并开始倒流。`);
				}
			} else if (V.PC.balls >= 14) {
				r.push(`将种子泵入${him}，直到${his}的子宫被精液填满。`);
			} else if (V.PC.balls >= 9) {
				r.push(`精液注入${him}。`);
			} else {
				r.push(`种子。`);
			}
			r.push(`${He}开始笨拙地嚎啕大哭，并且`);
			if (!canTalk(eventSlave)) {
				r.push(`gesturing`);
			} else if ((eventSlave.lips > 70) || (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2)) {
				r.push(`lisping`);
			} else {
				r.push(`whimpering`);
			}
			r.push(`<span class="devotion inc">${his} 谢谢。</span>`);
			eventSlave.devotion += 4;
			if (eventSlave.mpreg === 1) {
				seX(eventSlave, "anal", V.PC, "penetrative");
			} else {
				seX(eventSlave, "vaginal", V.PC, "penetrative");
			}
			tryKnockMeUp(eventSlave, 50, 2, V.PC);
			return r;
		}

		function impregnateAss() {
			r = [];
			r.push(`你告诉${him}，只要${he}做个乖巧的，受孕就会成为${his}奖励`);
			if (eventSlave.chastityVagina || eventSlave.chastityAnus) {
				r.push(`在你解开${his}的贞操锁时，叫${his}淫臀荡妇。`);
			} else {
				r.push(`buttslut.`);
			}
			r.push(`${He}明显下定决心要尽全力完成${his}的肛交。你躺在沙发上，而${he}则蹲在你身上，一条腿放在地上，另一条腿弯曲着放在垫子上，`);
			if (isPregnantAndSuperfetation && isFaceUp && eventSlave.belly >= 5000) {
				r.push(`${his} ${belly} 的肚子紧贴着你。`);
			} else if (hasBothArms(eventSlave)) {
				r.push(`一只手放在沙发的后背，另一只手在揉搓${his}的阴蒂。`);
			} else {
				r.push(`${his}的手搭在沙发靠背上。`);
			}
			r.push(`${He}`);
			if (eventSlave.anus === 1) {
				r.push(`当${he}放下${his}紧绷时，疼痛地皱起眉`);
			} else if (eventSlave.anus === 2) {
				r.push(`当${he}放低${his}紧致处时，不适地呻吟着`);
			} else {
				r.push(`当 ${he} 放下 ${his} 巨大的`);
			}
			r.push(`把屁股压在你的阴茎上。${He}得到相当大的锻炼，抬高和降低${his}的身体来fuck ${his}自己的屁股在你不动的阴茎上。`);
			if (isFaceUp) {
				r.push(`由于${he}正面对着你，你能很好地看到${his}身体的动态。`);
			} else {
				r.push(`${He}怀着孩子，身子沉重，随着${he}渐渐疲惫，你最终不得不扶${him}一把。`);
			}
			r.push(`${His}`);
			if (eventSlave.clit) {
				r.push(`clitoral`);
			}
			r.push(`刺激产生了效果，过了一段时间${he}`);
			if (!canTalk(eventSlave)) {
				r.push(`${his}把手抽走，做出一个令人费解的手势。${he}重复了一遍之后，你明白了${he}的意思是${he}希望${he}能通过肛门受孕。`);
			} else {
				r.push(`pants,`, Spoken(eventSlave, `"感觉真好，${Master}。我真希望你能让我的屁股怀上孕。"`));
			}
			r.push(`当你快要高潮时，你向后挪动身体抽出来，${he}随即把${his}的屄猛地向下套到你的鸡巴上。感觉的骤然变化将你推向猛烈的高潮，${he} <span class="devotion inc">因感受到你的滚烫而喜悦地叫喊</span>`);
			if (V.PC.balls >= 30) {
				if (isPregnantAndSuperfetation) {
					r.push(`种子撑大 ${his} 的子宫，直到 ${his} 的肚子`);
					if (eventSlave.belly >= 2000) {
						r.push(`明显比${he}刚开始时大了不少。`);
					} else {
						r.push(`膨胀并随着精液的注入而摇晃。`);
					}
				} else {
					r.push(`种子填满${his}狭窄的子宫并开始倒流。`);
				}
				if (eventSlave.belly >= 30000) {
					r.push(`你勉强抓住${him}，因为${his}的腹部在你俩之间鼓胀起来。`);
				}
			} else if (V.PC.balls >= 14) {
				r.push(`将种子泵入${him}，直到${his}的子宫被精液填满。`);
			} else if (V.PC.balls >= 9) {
				r.push(`精液注入${him}。`);
			} else {
				r.push(`种子。`);
			}
			eventSlave.devotion += 4;
			seX(eventSlave, "vaginal", V.PC, "penetrative");
			seX(eventSlave, "anal", V.PC, "penetrative");
			tryKnockMeUp(eventSlave, 50, 0, V.PC);
			return r;
		}

		function sneak() {
			r = [];
			r.push(`尽管${himself}，${he}在${he}时崩溃`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else if (canHear(eventSlave)) {
				r.push(`hears`);
			} else {
				r.push(`notices`);
			}
			r.push(`你走过来跪下，将你的阴茎对准 ${his} 的入口。`);
			if (eventSlave.vagina === 1) {
				r.push(`deliciously tight`);
			} else if (eventSlave.vagina === 2) {
				r.push(`well experienced`);
			} else {
				r.push(`fucked-out`);
			}
			r.push(`阴户。当 ${His} 的快乐泪水变成一阵痛苦和惊讶的喘息时，你`);
			if (eventSlave.chastityAnus) {
				r.push(`解除 ${his} 的肛门贞操锁，`);
			}
			r.push(`将你的龟头向下滑到${his}`);
			if (eventSlave.anus === 1) {
				r.push(`painfully inexperienced`);
			} else if (eventSlave.anus === 2) {
				r.push(`tight`);
			} else {
				r.push(`loose`);
			}
			r.push(`屁股，把它塞进那里。${He}识趣地没有抗议，但当${he}接受肛交时，${his}脸上的表情是顺从、痛苦与失望的绝妙混合。为了让${his}不再陷入失望的恍惚，你轻轻拍了一下${him}的脸颊以引起${his}的注意，然后告诫${him}，那不是${his}该待的地方`);
			if (isPregnantAndSuperfetation) {
				r.push(`决定${he}能怀孕到什么程度。`);
			} else {
				r.push(`规划${his}的怀孕。`);
			}
			r.push(`该来的总会来，在那之前${he}会像个乖巧的骚货一样用屁股承受。${He} <span class="trust dec">点头擦去${his}的眼泪</span>，即便`);
			if (eventSlave.anus === 1) {
				r.push(`${he} 在你痛苦地使用${his}紧致的肛门时不由自主地龇牙咧嘴。`);
			} else if (eventSlave.anus === 2) {
				r.push(`${he} 把你的阴茎插入 ${his} 紧紧的肛门。`);
			} else {
				r.push(`${his} 张开的肛门在你猛烈撞击时偶尔发出淫秽的声音。`);
			}
			eventSlave.trust -= 5;
			seX(eventSlave, "anal", V.PC, "penetrative");
			return r;
		}


		function back() {
			r = [];
			r.push(`你告诉${him}，只要${he}做个乖巧的，受孕就会成为${his}奖励`);
			if (eventSlave.chastityVagina || eventSlave.chastityAnus) {
				r.push(`在你解开${his}的贞操锁时，叫${his}淫臀荡妇。`);
			} else {
				r.push(`buttslut.`);
			}
			r.push(`${He}明显下定决心要尽全力完成${his}的肛交。你躺在沙发上，而${he}则蹲在你身上，一条腿放在地上，另一条腿弯曲着放在垫子上，`);
			if (isPregnantAndSuperfetation && isFaceUp && eventSlave.belly >= 5000) {
				r.push(`${his} ${belly} 的肚子紧贴着你。`);
			} else if (hasBothArms(eventSlave)) {
				r.push(`一只手放在沙发靠背上，另一只`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`pinching`);
				} else {
					r.push(`fingering`);
				}
				r.push(`a nipple.`);
			} else {
				r.push(`${his}的手搭在沙发靠背上。`);
			}

			r.push(`${He}`);
			if (eventSlave.anus === 1) {
				r.push(`当${he}放下${his}紧绷时，疼痛地皱起眉`);
			} else if (eventSlave.anus === 2) {
				r.push(`当${he}放低${his}紧致处时，不适地呻吟着`);
			} else {
				r.push(`当 ${he} 放下 ${his} 巨大的`);
			}
			r.push(`把屁股压在你的阴茎上。${He}得到相当大的锻炼，抬高和降低${his}的身体来fuck ${his}自己的屁股在你不动的阴茎上。`);
			if (isFaceUp) {
				r.push(`由于${he}正面对着你，你能很好地看到${his}身体的动态。`);
			} else {
				r.push(`${He}怀着孩子，身子沉重，随着${he}渐渐疲惫，你最终不得不扶${him}一把。`);
			}
			r.push(`${His} 刺激起了作用，过一会儿${he}`);
			if (!canTalk(eventSlave)) {
				r.push(`把${his}的手拿开，做了一个难以理解的手势。在${he}重复之后，你明白了${he}的意思是${he}很高兴能够肛门受孕`);
				if (isPregnantAndSuperfetation) {
					r.push(`已怀孕，并且即将再次受孕`);
				} else {
					r.push(`pregnant.`);
				}
			} else {
				r.push(`pants,`, Spoken(eventSlave, `"感觉真好，${Master}。我真高兴我的屁股能生育。"`));
			}
			r.push(`当你到达极限时，你迅速拔出`);
			if (isFaceUp) {
				r.push(`出来，稍微再滑到${him}下面`);
			} else {
				r.push(`out`);
			}
			r.push(`并向上挺入${his}的臀缝之间，将滚烫的精液射入其中`);
			if (V.PC.balls >= 30) {
				r.push(`横跨${his}整个背部。`);
			} else if (V.PC.balls >= 9) {
				r.push(`across ${his} back.`);
			} else {
				r.push(`横跨${his}下背部。`);
			}
			r.push(`${He}停止骑乘你并`);
			if (canSee(eventSlave)) {
				r.push(`stares at`);
			} else {
				r.push(`faces`);
			}
			r.push(`你露出<span class="devotion dec">难以置信的神情。</span>你耸耸肩；那一定是在 ${his} 的热情之下脱口而出的。`);
			eventSlave.devotion -= 5;
			seX(eventSlave, "anal", V.PC, "penetrative");
			return r;
		}

		function dairy() {
			r = [];
			r.push(`你告诉${him}，${he}将会给所有人生孩子。${He}一脸困惑，直到你把${him}放到沙发上，双腿分开`);
			if ((eventSlave.mpreg === 1 && eventSlave.chastityAnus) || eventSlave.chastityVagina) {
				r.push(`and chastity removed`);
			}
			r.push(r.pop() + `,`);
			r.push(`and produce a large, soft injector full of fresh cum. At this ${he} giggles and thanks you; ${he} rapturously rubs ${his} ${belly} belly as you gently push the injector home. For the rest of the week, ${he} 早晚都会出现在你的办公室，接受你目前正榨取精液的每个奴隶的种子。 ${He} goes about ${his} other business with a <span class="devotion inc">deeply pleased</span> expression on ${his} face. Whenever ${he} has a spare moment ${he} 偷偷溜到乳品厂去拥抱那里的奴隶，或以其他方式向她们表达一点关爱。`);
			eventSlave.devotion += 10;
			if (cumSlaves().length > 0) {
				tryKnockMeUp(eventSlave, 90, 2, cumSlaves().random());
			}
			return r;
		}
	}
};
