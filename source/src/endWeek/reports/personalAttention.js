/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.PersonalAttention.slaveReport = function(slave) {
	const el = new DocumentFragment();
	if (V.personalAttention.task !== PersonalAttention.TRAINING) {
		return el; // not training any slaves this week
	}
	const pa = V.personalAttention.slaves.find((s) => s.ID === slave.ID);
	if (!pa) {
		return el; // not training this slave this week
	}

	// trying to train this slave this week
	const {
		He, His,
		he, his, him, himself, wife, girl, hers,
	} = getPronouns(slave);
	const {hisP, womenP, womanP, girlP} = getPronouns(V.PC).appendSuffix("P");
	const pcFrigid = isPlayerFrigid();
	let r = [];

	if (onBedRest(V.PC, true)) {
		r.push(`你`);
		if (pa.objective === "health") {
			r.push(`想要照顾`);
		} else if (pa.objective === "ravish") {
			r.push(`真的很想在其中满足你的欲望`);
		} else if (pa.objective === "ravished") {
			r.push(`真的很想用……来满足你的冲动`);
		} else if (pa.objective === "torture") {
			r.push(`想要折磨`);
		} else {
			r.push(`想要训练`);
		}
		r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
		r.push(`这周，但你提不起劲。`);
		App.Events.addNode(el, r, "div", "indent");
		return el;
	} else if (["战斗训练", "spar"].includes(pa.objective) && (!canWalk(V.PC) || !hasAnyArms(V.PC) || !hasAnyArms(slave) || !canWalk(slave) || slave.fetish === Fetish.MINDBROKEN || !canSee(slave))) {
		r.push(`尽管你很想训练`);
		r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
		r.push(`本周，`);
		if (!canWalk(V.PC)) {
			r.push(`在你重新振作起来之前，你无法做到。`);
			if (!hasBothLegs(V.PC) || V.PC.physicalImpairment > 1) {
				r.push(`既然那永远不会发生，`);
				r.push(App.UI.DOM.makeElement("span", `你暂时会专注于培养${his}的忠诚度。`, ["yellow"]));
				pa.objective = "建立奉献";
			}
		} else if (!hasAnyArms(V.PC)) {
			r.push(`没有帮手你做不到，而且那样也就不真的是你在训练 ${him} 了，不是吗？`);
			r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚。`, ["yellow"]));
			pa.objective = "建立奉献";
		} else if (!canWalk(slave)) {
			r.push(`在找到让${him}重新用${his}的双脚站起来的办法之前，你无法做到；`);
			r.push(App.UI.DOM.makeElement("span", `${his} 分配已默认改为培养虔诚。`, ["yellow"]));
			pa.objective = "建立奉献";
		} else {
			r.push(`${he}无力反抗；`);
			r.push(App.UI.DOM.makeElement("span", `${his} 分配已默认改为培养虔诚。`, ["yellow"]));
			pa.objective = "建立奉献";
		}
		App.Events.addNode(el, r, "div", "indent");
		return el;
	} else if (pa.objective === "ravish") {
		if (pcFrigid) {
			r.push(`你刚刚没心情去 fucking`);
			r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
			r.push(`最近一直`);
			r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚。`, ["yellow"]));
			pa.objective = "建立奉献";
			App.Events.addNode(el, r, "div", "indent");
			return el;
		} else if (!canAchieveErection(V.PC) && V.PC.vagina === -1 && V.PC.clit < 3) {
			r.push(`Plowing`);
			r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
			r.push(`当你自己也从中得不到任何快感时，毫无知觉可就不是那么回事了。`);
			r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚`, ["yellow"]));
			r.push(`为了更好地让${him}为将来的性交做准备。`);
			pa.objective = "建立奉献";
			App.Events.addNode(el, r, "div", "indent");
			return el;
		} else if (!canDoVaginal(slave) && !canDoAnal(slave)) {
			r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
			r.push(`被完全锁在贞操装置中，没有任何可供频繁性交的孔洞。`);
			r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚`, ["yellow"]));
			r.push(`直到你决定如何处置${him}。`);
			pa.objective = "建立奉献";
			App.Events.addNode(el, r, "div", "indent");
			return el;
		}
	} else if (pa.objective === "ravished") {
		if (pcFrigid) {
			r.push(`你就是不想与`);
			r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
			r.push(`现在。`);
			r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚。`, ["yellow"]));
			pa.objective = "建立奉献";
			App.Events.addNode(el, r, "div", "indent");
		} else if (!canPenetrate(slave)) {
			r.push(`你发现当……时很难被干`);
			r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
			if (canAchieveErection(slave)) {
				r.push(`不适合你的阴道。`);
			} else {
				r.push(`的那个已经不能用了。`);
			}
			r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚`, ["yellow"]));
			r.push(`直到你想好怎么处理${him}为止。`);
			pa.objective = "建立奉献";
			App.Events.addNode(el, r, "div", "indent");
			return el;
		}
	}

	// actually training this slave
	let currentSlaveValue = slave.training < 100 ? 0.2 : 0.5;
	let coloredText;
	let trainingEfficiency;
	let vaginalTrainingEfficiency;
	let dickTrainingEfficiency;
	let analTrainingEfficiency;
	let seed;
	let skillgainS = false;
	let skillgainP = false;
	let cumTotal = 0;
	let milkTotal = 0;
	let oldSkill;
	const hindranceMod = isHinderedDegree(V.PC);
	const pcHorny = isPlayerLusting();
	const nymphoMod = pcHorny ? .75 : 1;
	if (pa.objective === "health") {
		r.push(App.UI.DOM.makeElement("span", `你照料`, ["bold"]));
	} else if (pa.objective === "spar") {
		r.push(App.UI.DOM.makeElement("span", `你与……一起训练`, ["bold"]));
	} else if (pa.objective === "torture") {
		if (isAmputee(slave)) {
			r.push(`你系上安全带，`);
		} else if (hasBothArms(slave)) {
			r.push(`你戴上手铐，`);
		} else {
			r.push(`你紧紧捆绑并`);
		}
		r.push(App.UI.DOM.makeElement("span", `残酷折磨`, ["bold"]));
	} else if (pa.objective === "ravish" || pa.objective === "ravished") {
		r.push(App.UI.DOM.makeElement("span", `每当你的欲望达到顶峰，你便趁机`, ["bold"]));
	} else {
		r.push(App.UI.DOM.makeElement("span", `你训练`, ["bold"]));
	}
	r.push(App.UI.DOM.makeElement("span", slave.slaveName, ["slave-name"]));
	if (pa.objective === "ravish" || pa.objective === "ravished") {
		r.push(`控制你的兴奋感。`);
	} else {
		r.push(`当${he}没有其他事情时。`);
	}
	slave.training = Math.clamp(slave.training, 0, 100);
	slave.training += 50 + Math.trunc((V.PC.intelligence + V.PC.intelligenceImplant) / 4.33) - (slave.intelligence + slave.intelligenceImplant) / 5 + ((slave.devotion + slave.trust) / 10);
	if (hindranceMod <= .5 && slave.training >= 20) { // .training check to prevent worst case scenarios from going negative here.
		slave.training -= 10;
	}
	if ((V.PC.skill.slaving >= 100) && V.personalAttention.slaves.length === 1) {
		slave.training += 20; // negate bonus when splitting focus among slaves
	}
	switch (pa.objective) {
		case "build devotion": {
			let enjoyable = true;
			if (pcHorny && isHorny(slave)) {
				r.push(`其实很简单。你和 ${slave.slaveName} 都非常渴望，所以你们做爱，继续做爱，然后继续做爱。一旦你们都精疲力尽，几乎无法动弹，${he}`);
				r.push(App.UI.DOM.makeElement("span", `凑上前给你一个吻。`, ["devotion", "inc"]));
				SimpleSexAct.Player(slave, 15);
				V.PC.need = 0;
			} else if (V.PC.visualAge <= 12 && V.PC.visualAge < V.minimumSlaveAge && !acceptsUnderage(slave)) {
				if (pcHorny) {
					r.push(`你当然操了${slave.slaveName}，但尽管欲火中烧，你还是尽量缓慢而温柔地做。${He}习惯了奴隶生活，所以这种体验对${him}来说应该很新鲜，但${he}对你的年龄感到很不自在，以至于${he}无法享受多少。尽管你努力了，${he}还是更`);
					r.push(App.UI.DOM.makeElement("span", `被你的挑逗吓住`, ["devotion", "inc"]));
					r.push(`而非被你的爱意触碰。`);
					enjoyable = false;
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						seX(slave, "oral", V.PC, "penetrative", 4);
					} else if (V.PC.vagina >= 0) {
						seX(slave, "oral", V.PC, "vaginal", 4);
					}
					SimpleSexAct.Player(slave, 12);
				} else {
					r.push(`由于${slave.slaveName}对你的年龄感到不适，你`);
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`邀请${him}和你一起做些幼稚的恶作剧。`);
					if (slave.actualAge <= 12) {
						r.push(`年轻的${girl}急切地答应了，你们度过了一段愉快的玩乐时光。`);
					} else {
						r.push(`${He} 起初有些犹豫，但游戏开始后就放松了下来。`);
						if (random(1, 2) === 1) {
							r.push(`${He} 毫不留情地碾压了你，不过稍微撅了撅嘴之后，你不得不承认这仍然很有趣。`);
						} else {
							r.push(`你觉得${he}是故意让你赢的，不过无论如何都挺有意思。`);
						}
					}
				}
			} else if (pcHorny) {
				r.push(`你当然会 fucking ${slave.slaveName}，但你试图慢慢地、温柔地进行，尽管你内心充满欲望。 ${He} 习惯了奴隶的生活，所以对 ${him} 来说，这应该是一次全新的体验，但你却太过火了，破坏了气氛。尽管你努力了， ${he} 更是`);
				r.push(App.UI.DOM.makeElement("span", `被你的挑逗吓住`, ["devotion", "inc"]));
				r.push(`而非被你的爱意触碰。`);
				enjoyable = false;
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					seX(slave, "oral", V.PC, "penetrative", 4);
				} else if (V.PC.vagina >= 0) {
					seX(slave, "oral", V.PC, "vaginal", 4);
				}
				SimpleSexAct.Player(slave, 12);
			} else if (pcFrigid) {
				r.push(`由于你对性没什么兴趣，你转而与${slave.slaveName}共度了一些美好时光。${He}习惯了奴隶生活，所以只是和你坐在一起看场电影，对${him}来说就是一种新奇的体验，而${he}则`);
				r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
				r.push(`${He}不习惯被邀请参加不以性爱收场的活动，${he}觉得偶尔能放下${his}的戒备也不错。`);
			} else if (slave.anus === 3 && slave.vagina === 3 && slave.geneMods.rapidCellGrowth !== 1 && random(1, 100) > 75) { // consider upping frequency?
				r.push(`${slave.slaveName}是个久经沙场、被撑松了的婊子。有些人喜欢松垮的洞，但大多数人还是更中意被操时不会发出噗嗤水声的屄和屁股。于是，你花了一些精心护理的时间陪着${him}，用精油和乳液仔细按摩${his}饱受蹂躏的洞。${He}当然高潮了，不过${his}的屄和屁眼确实从这番护理中受益。你允许${him}用${his}的嘴来服侍你，以免马上毁掉你的护理成果。之后，${he}`);
				if (hasAnyArms(slave)) {
					r.push(App.UI.DOM.makeElement("span", `拥抱你并吻了你一下。`, ["devotion", "inc"]));
				} else {
					r.push(App.UI.DOM.makeElement("span", `给了你一个吻，并试图抱住你，`, ["devotion", "inc"]));
					r.push(`但没有手臂，${he}能做的只是一种蹭蹭般的亲昵。`);
				}
				slave.vagina--;
				slave.anus--;
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					seX(slave, "oral", V.PC, "penetrative", 5);
				} else if (V.PC.vagina >= 0) {
					seX(slave, "oral", V.PC, "vaginal", 5);
				}
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`既然${slave.slaveName}是顺从的，你`);
				r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
				r.push(`通过满足${his}被支配的欲望。已经对${himself}露出微笑，${he}换上了束缚装备，`);
				if (canSee(slave)) {
					r.push(`窗帘 ${him},`);
				} else {
					r.push(`遮住${his}的脸，`);
				}
				if (hasAnyArms(slave)) {
					r.push(`迫使 ${his} ${(hasBothArms(slave)) ? `arms` : `arm`} 后面 ${his} 返回，`);
				}
				if (slave.vagina <= 0 && slave.anus <= 0) {
					r.push(`and`);
				}
				r.push(`强迫${him}展示${his}的乳房`);
				if (slave.vagina > 0 || slave.anus > 0) {
					r.push(`不舒服地，强行将一个非常大的 dildo 插入${his}的`);
					if (slave.vagina > 0) {
						r.push(`vagina${(slave.anus > 0) ? ` and anus` : ``}.`);
					} else if (slave.anus > 0) {
						r.push(`肛门。`);
					}
				} else {
					r.push(`uncomfortably.`);
				}
				r.push(`这样装扮好后，${he}被迫以你能想到的任何琐碎方式为你服务。你工作时，${He}用${his}翘起的屁股为你托着平板电脑；你吃饭时，${his}用仰起的嘴为你叼着一只薄饮料杯；并静静躺着，好让你每次躺下都能把${his}的${slave.boobs >= 300 ? "tits" : "chest"}当枕头。${He}很喜欢这样。`);
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.DOM) {
				r.push(`由于${slave.slaveName}是一个困在顺从者世界中的支配者，你`);
				r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
				r.push(`给${him}一个放纵${himself}的机会。短时间内，你允许${him}以${his}的方式对你为所欲为。`);
				if (V.policies.sexualOpenness === 1 || slave.toyHole === ToyHole.DICK) {
					r.push(`以${he}喜欢的任何方式，`);
					if (V.PC.vagina === 0 || V.PC.anus === 0) {
						r.push(`例外之处在于${he}不会留下永久痕迹，也不会夺走你的童贞。`);
					} else {
						r.push(`只要${he}不留下永久痕迹。`);
					}
				} else {
					r.push(`只要在合理范围内且不留下明显痕迹就行；毕竟你还要维护自己的名声。`);
				}
				r.push(`已经微笑着，${he}`);
				if (hasAnyArms(slave)) {
					r.push(`把你压下去`);
				} else {
					r.push(`把你压在${his}身下`);
				}
				r.push(`当${he}决定如何处置你时。你甚至稍微挣扎，只为让${him}更兴奋，因为若${he}想从中得到什么，${he}就得真正压制你。`);
				SimpleSexAct.Player(slave, 5);
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.CUMSLUT && isVirile(V.PC)) {
				r.push(`由于 ${slave.slaveName} 对口交和精液有特殊的 ${canTaste(slave) ? "taste" : "desire"}，你`);
				r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
				r.push(`通过纵容${him}。你允许${him}在${his}的空闲时间里跟随你。${He}被允许作为你的私人精液接收器。如果你使用其他奴隶，你通常`);
				if (canPenetrate(V.PC)) {
					r.push(`拔出`);
				} else if (V.PC.clit >= 3) {
					r.push(`将${him}置于你的尿道下方`);
				} else if (V.PC.dick === 0) {
					r.push(`将 ${him} 代入`);
				} else {
					r.push(`redirect`);
				}
				r.push(`并给${his}带着笑意的脸来一次颜射。当你改在另一个奴隶体内射精时，${slave.slaveName}无论如何都允许得到你的精液，不管那需要另一个奴隶把它吐进${his}的嘴里，还是${slave.slaveName}从另一个奴隶的阴道或直肠里吸出来。无论哪种方式，${he}`);
				if (hasAnyArms(slave)) {
					r.push(`揉 ${his} 的肚子`);
				} else {
					r.push(`舔 ${his} 的嘴唇`);
				}
				r.push(`在${he}将它咽下后，开心地。`);
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					seX(slave, "oral", V.PC, "penetrative", 20);
				} else { // nulls get counted as this for now
					seX(slave, "oral", V.PC, "vaginal", 20);
				}
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.BOOBS) {
				if (slave.boobs >= 300) {
					r.push(`由于${slave.slaveName}对被玩弄${his}的乳房有不寻常的喜好，你`);
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${him}。你把${him}留在身边，当作某种活体减压球。每当你空出一只手，无论是在处理事务还是操弄另一个奴隶，你都会伸手去玩弄${him}。${He}有时会在你揉捏${his}乳房时自慰，并且`);
					if (slave.nipples === NippleShape.FUCKABLE) {
						r.push(`finger`);
					} else {
						r.push(`pinch`);
					}
					r.push(`${his} 胸部，但 ${he} 很少需要。`);
					seX(slave, "mammary", V.PC, "penetrative", 10);
				} else if (V.PC.boobs >= 300) {
					r.push(`由于 ${slave.slaveName} 喜欢胸部，所以你`);
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容 ${him}。`);
					if (hasAnyArms(slave)) {
						r.push(`你打赌${him} ${he}不可能一整天都把${his} ${hasBothArms(slave) ? "hands" : "hand"}放在你的乳房上，始终不取下${hasBothArms(slave) ? "them" : "it"}，${he}兴致勃勃地接受了这个挑战。无论你是在处理事务、操弄另一个奴隶，还是只是享用一顿饭，${he}都会在那里玩弄你的胸口，仿佛如果${he}赢了，${he}就能获得${V.PC.lactation > 0 ? "drinking your milk" : "sucking on your nipples"}的特权。`);
					} else if (V.PC.belly >= 1500 || onBedRest(V.PC)) {
						r.push(`由于你的身体限制了你与无手臂的奴隶玩耍的乐趣，你选择只是侧躺，露出胸部让${him}玩耍。${He}有时会在吸吮你的乳头并把${his}的脸埋在你胸部之间时自慰，但${he}经常甚至不需要这样做。`);
					} else if (slave.height <= V.PC.height || !hasAnyLegs(slave)) {
						r.push(`你把${him}安置在你的腿上，让${his}的头夹在你的双乳之间，并在${him}上方穿好衣服，然后开始你的一天。你确保自己的动作总是让胸口摩擦着${him}。等你处理完事务时，${he}几乎已经因性兴奋而扭动不已。`);
					}
				} else {
					r.push(`由于 ${slave.slaveName} 喜欢巨乳，你`);
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${him}。你`);
					if (!onBedRest(V.PC)) {
						r.push(`在衣柜里找出最大号的胸罩，拿上足够填满罩杯的床单和枕头，把它布置在 ${him} 上，然后再把这一切塞进一件特大号衬衫里。`);
					} else {
						r.push(`索取衣柜里最大的胸罩、布草柜里所有备用床单和枕头，以及一件超大号衬衫来容纳这一切。备齐所需后，你便开始在 ${him} 身上布置起来。`);
					}
					r.push(`一旦${he}设法适应了${himself}身上挂着如此巨大的胸部，你就把${him}留在身边，当作某种活体减压球。每当你空出一只手，无论是在处理事务还是操弄另一个奴隶，你都会伸手捏一把${his}的假胸。偶尔你会更关注${him}，确保让${him}弹跳起来，同时抚摸${him}。${He}有时会在你没有抚摸${him}时自慰，享受着${his}丰满的身材，但通常${he}甚至都不需要这样做。`);
				}
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.BUTTSLUT) {
				r.push(`由于 ${slave.slaveName} 喜欢肛交，你`);
				r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
				r.push(`通过纵容${him}。你把${him}留在身边，当作某种活体减压球。每当你有一只手空着，无论是在谈生意还是在操另一个奴隶，你都会伸手去玩弄${him}。${He}有时控制不住${himself}，在你揉捏${his}臀部、挑逗${his}肛门时自慰起来，但当${he}设法等到许可时，你会用一次令人满足的肛交来奖励${him}。`);
				r.push(VCheck.Anal(slave, 10));
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.PREGNANCY) {
				r.push(`由于${slave.slaveName}对大孕肚有着不同寻常的喜好，你`);
				if (slave.belly >= 1500) {
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${him}。你把${him}留在身边，当作某种活体减压球。每当你有一只手空着，无论是在谈生意还是在操另一个奴隶，你都会伸手去抚摸${his}圆隆的腹部以求好运。偶尔你会多关注${him}，在抚摸${his}丰满的腰腹、感受${his}母性身体的同时，确保好好揉捏一番。${He}有时会在你没摸${him}的时候自慰，欣赏${his}孕态的身形，但往往${he}甚至都不需要。`);
				} else if (V.PC.bellyPreg >= 1500) {
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${him}。你让${him}百般关注你的${V.PC.preg > V.PC.pregData.normalBirth * .75 ? "turgid" : "growing"}肚子，并满足你突发的任何怀孕渴望。`);
				// } else if (V.PC.belly < 1500) {
					// 5.0.0, female PC dons belly to tease male slave
				} else {
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${him}。你`);
					if (isItemAccessible.entry("一个小小的共情肚子", "bellyAccessory") && slave.weight < 130) {
						r.push(`给${him}绑上巨大的同情肚，然后`);
					} else {
						r.push(`在${his}腰间绑个枕头，给${him}一件超大号衬衫，然后`);
					}
					r.push(`把${him}留在身边，当作某种活体减压球。每当你有一只手空着，无论是在谈生意还是在操另一个奴隶，你都会伸手去抚摸${his}圆隆的腹部以求好运。偶尔你会多关注${him}，在抚摸${his}丰满的腰腹、感受${his}母性身体的同时，确保好好揉捏一番。${He}有时会在你没摸${him}的时候自慰，欣赏${his}孕态的身形，但往往${he}甚至都不需要。`);
				}
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.HUMILATION && !onBedRest(V.PC)) {
				if ((canDoVaginal(slave) && slave.vagina > 0) || (canDoAnal(slave) && slave.anus > 0)) {
					r.push(`由于 ${slave.slaveName} 的性取向非同寻常，你`);
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${his}的变态癖好。既然${he}是个彻头彻尾的受虐淫妇，你就尽可能让${him}在特别的摄像室里卖弄风骚。当你外出并想表演一番时，你会用牵引绳带着${him}，当众操${him}。当你把${his}赤裸的身体推到拥挤的公共生态建筑电梯墙上，对${him}动手动脚时，${He}高潮得比以往任何时候都更猛烈。`);
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						seX(slave, "oral", V.PC, "penetrative", 4);
					} else if (V.PC.vagina >= 0) {
						seX(slave, "oral", V.PC, "vaginal", 4);
					}
					r.push(VCheck.Both(slave, 4, 2));
				} else {
					r.push(`由于 ${slave.slaveName} 的性取向非同寻常，你`);
					r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
					r.push(`通过纵容${his}的变态癖好。既然${he}是个彻底沉迷于羞辱的骚货，你尽可能让${him}在特殊摄像室里卖身接客。当你外出并想表演一番时，你`);
					if (hasBothLegs(slave)) {
						r.push(`用牵引绳带着${him}，让${him}在公共场合服侍你。当你在一部拥挤的公共生态建筑电梯里把${him}按倒在${his}的膝上，并操${him}的嘴时，${He}高潮得比以往任何时候都更猛烈，而${he}`);
					} else {
						r.push(`把${him}带出去，让${him}在公共场合为你服务。${He}比以往任何时候都来得更猛烈，当你把${his}的脸按向你的`);
						if (V.PC.dick !== 0) {
							r.push(`dick`);
						} else if (V.PC.clit >= 3) {
							r.push(`阴茎状的阴蒂`);
						} else if (V.PC.vagina >= 0) {
							r.push(`pussy`);
						} else {
							r.push(`crotch`);
						}
						r.push(`在拥挤的公共生态建筑电梯里，一边${he}一边操${him}的嘴`);
					}
					if (hasAnyArms(slave)) {
						r.push(`激烈地自慰。`);
					} else {
						r.push(`试图 ${his} 最努力地自慰。`);
					}
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						seX(slave, "oral", V.PC, "penetrative", 8);
					} else if (V.PC.vagina >= 0) {
						seX(slave, "oral", V.PC, "vaginal", 8);
					}
				}
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.SADIST) {
				r.push(`由于${slave.slaveName}对制造痛苦有不同寻常的嗜好，你`);
				r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
				r.push(`通过纵容 ${him}。你允许 ${him} 选择本周如何惩罚不听话的奴隶，当然要在合理范围内； ${he} 不允许造成任何永久性伤害。 ${He} 有时在`);
				if (canSee(slave)) {
					r.push(`看着你的其他奴隶受苦以取悦${his}，`);
				} else if (canHear(slave)) {
					r.push(`享受着你的其他奴隶为 ${his} 取乐而受苦的声音，`);
				} else {
					r.push(`想象你的其他奴隶正在遭受${his}折磨，`);
				}
				r.push(`但通常${he}甚至不需要这样做。`);
			} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish === Fetish.MASOCHIST) {
				r.push(`由于${slave.slaveName}对疼痛有不同寻常的偏好，你`);
				r.push(App.UI.DOM.makeElement("span", `培养${his}对你的忠诚`, ["devotion", "inc"]));
				r.push(`通过纵容${him}。你把${him}留在身边，当作某种活人沙袋。每当你感到压力、烦躁或只是无聊时，你就抓起短鞭，狠狠抽${him}几下。${He}有时会在你殴打${him}时自慰，但很多时候${he}甚至不需要。`);
			} else if (slave.vagina === 0) {
				r.push(`${slave.slaveName}习惯了奴隶生活，所以这种体验对${him}来说几乎很新奇，而${he}是`);
				r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
				r.push(`${He}不习惯被亲吻、挑逗和按摩。当明确你并不打算夺走${his}的童贞时，${He}几乎有些失望。你轻柔地刺激${his}`);
				if (slave.dick) {
					r.push(`dick`);
				} else if (slave.clit) {
					r.push(`clit`);
				} else {
					r.push(`nipples`);
				}
				if (slave.rules.release.master && (V.PC.dick > 0 || V.PC.vagina >= 0)) {
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						r.push(`当${he}为你口交时，`);
					} else {
						r.push(`当${he}舔弄你时，`);
					}
					r.push(`在你引导下，${him}达到呻吟的高潮。`);
					if (V.PC.clit >= 3) {
						r.push(`对着 ${his} 的脸顶撞。`);
					} else {
						r.push(`精液进入 ${his} 的口中。`);
					}
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						seX(slave, "oral", V.PC, "penetrative", 5);
					} else if (V.PC.vagina >= 0) {
						seX(slave, "oral", V.PC, "vaginal", 5);
					}
				} else {
					r.push(`当你玩弄${his}的身体时，潜意识里让${him}更加习惯你的存在。`);
				}
			} else if (slave.anus === 0 && slave.vagina < 0) {
				r.push(`你还没有决定是否要取用 ${slave.slaveName} 的肛门，所以你有 ${him}`);
				if (slave.rules.release.master) {
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						r.push(`吸你`);
					} else if (V.PC.vagina >= 0) {
						r.push(`请你吃饭`);
					} else {
						r.push(`按摩你的大腿根`);
					}
					r.push(`并允许${him}在${he}做事时与${himself}玩耍。你抚摸着${his}的头发，`);
					if (slave.boobs >= 300) {
						r.push(`玩弄 ${his} 的乳房,`);
					} else {
						r.push(`揉${his}胸部，`);
					}
					r.push(`并且通常一边溺爱${him}，一边让${he}用嘴服侍你。${He}已经习惯了奴隶生活，所以这种温情的体验对${him}来说很新鲜，而${he}则`);
					r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
					r.push(`${He}不习惯被亲吻、挑逗和按摩。当明确你并不打算占有${his}的处女穴时，${He}几乎有些失望。`);
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						seX(slave, "oral", V.PC, "penetrative", 5);
					} else if (V.PC.vagina >= 0) {
						seX(slave, "oral", V.PC, "vaginal", 5);
					}
				} else {
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						r.push(`手淫你`);
					} else if (V.PC.vagina >= 0) {
						r.push(`玩弄你的阴道`);
					} else {
						r.push(`探索你的大腿根`);
					}
					r.push(`并允许${him}在${he}做事时与${himself}玩耍。你抚摸着${his}的头发，`);
					if (slave.boobs >= 300) {
						r.push(`玩弄 ${his} 的乳房,`);
					} else {
						r.push(`揉${his}胸部，`);
					}
					r.push(`并百般宠爱 ${him}，同时让 ${he} 服侍你。${He} 习惯了奴隶生活，所以这种关爱的体验对 ${him} 来说很新奇，而 ${he} 则`);
					r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
					r.push(`${He}不习惯被亲吻、挑逗和按摩。当明确你并不打算占有${his}的处女穴时，${He}几乎有些失望。`);
				}
			} else if (slave.anus === 0 && slave.vagina > 0 && canDoVaginal(slave)) {
				r.push(`你当然会操 ${slave.slaveName}，但你做得缓慢而温柔，过程中小心避开 ${his} 仍是处女的屁眼。${He} 习惯了奴隶生活，所以这种体验对 ${him} 来说几乎很新奇，而 ${he} 则令人动容地`);
				r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
				r.push(`${He} 不习惯在 ${he} 接受阴茎之前被亲吻、挑逗和按摩。奴隶通常被使用的时候没人顾及她们的性高潮，所以当你煞费苦心地延缓自己的高潮，好让它与 ${his} 自己的高潮同时到来时，${he} 也感到惊讶又欣慰。${He} 在你手下已经化成了床单上的一滩水。`);
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					seX(slave, "oral", V.PC, "penetrative", 4);
				} else if (V.PC.vagina >= 0) {
					seX(slave, "oral", V.PC, "vaginal", 4);
				}
				r.push(VCheck.Vaginal(slave, 4));
			} else if (slave.anus === 0) {
				r.push(`${slave.slaveName}习惯了奴隶生活，所以这种体验对${him}来说几乎很新奇，而${he}是`);
				r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
				r.push(`${He} 不习惯被亲吻、调情和按摩。当 ${He} 明白你并不打算夺走 ${his} 的处女膜时，感到有些失望。你温柔地刺激着 ${his}`);
				if (slave.dick) {
					r.push(`dick`);
				} else if (slave.clit) {
					r.push(`clit`);
				} else {
					r.push(`nipples`);
				}
				r.push(`同时${he}`);
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					r.push(`吸你，`);
				} else if (V.PC.vagina >= 0) {
					r.push(`请你吃饭，`);
				} else {
					r.push(`揉你的大腿根，`);
				}
				r.push(`在你引导下，${him}达到呻吟的高潮。`);
				if (V.PC.clit >= 3) {
					r.push(`对着 ${his} 的脸顶撞。`);
				} else if (V.PC.dick > 0 || V.PC.vagina >= 0) {
					r.push(`精液进入 ${his} 的口中。`);
				} else {
					r.push(`贴着${his}的脸磨蹭。`);
				}
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					seX(slave, "oral", V.PC, "penetrative", 5);
				} else if (V.PC.vagina >= 0) {
					seX(slave, "oral", V.PC, "vaginal", 5);
				}
			} else {
				r.push(`你当然会插${slave.slaveName}，但你做得很缓慢且充满爱意。${He}已经习惯了奴隶的生活，所以对${him}和${he}来说，这几乎是一种全新的体验。`);
				r.push(App.UI.DOM.makeElement("span", `被这份情意所触动。`, ["devotion", "inc"]));
				r.push(`${He} 不习惯在 ${he} 接受阴茎之前被亲吻、挑逗和按摩。奴隶通常被使用的时候没人顾及她们的性高潮，所以当你煞费苦心地延缓自己的高潮，好让它与 ${his} 自己的高潮同时到来时，${he} 也感到惊讶又欣慰。${He} 在你手下已经化成了床单上的一滩水。`);
				if (V.PC.dick > 0 || V.PC.clit >= 3) {
					seX(slave, "oral", V.PC, "penetrative", 4);
				} else if (V.PC.vagina >= 0) {
					seX(slave, "oral", V.PC, "vaginal", 4);
				}
				if (slave.vagina === 0) {
					r.push(VCheck.Vaginal(slave, 4));
				} else {
					r.push(VCheck.Both(slave, 4, 2));
				}
			}
			if (V.PC.skill.slaving >= 100) {
				r.push(`你的`);
				r.push(App.UI.DOM.makeElement("span", `奴隶训练经验`, ["skill", "player"]));
				r.push(`允许你`);
				r.push(App.UI.DOM.makeElement("span", `使${him}屈从于你的意志`, ["devotion", "inc"]));
				r.push(`更快地而不引起抵抗。`);
				slave.devotion += 1;
			}
			if (enjoyable) {
				slave.devotion += 6;
				r.push(`与你共度时光`);
				if (slave.trust > 10) {
					r.push(App.UI.DOM.makeElement("span", `在${his} ${getWrittenTitle(slave)}心中建立${his}信任。`, ["trust", "inc"]));
					slave.trust += 4;
				} else {
					r.push(App.UI.DOM.makeElement("span", `降低 ${his} 对你的恐惧。`, ["trust", "inc"]));
					slave.trust += 6;
				}
			} else {
				slave.devotion += 3;
				r.push(`与你度过如此不愉快的插曲`);
				if (slave.trust > 10) {
					r.push(App.UI.DOM.makeElement("span", `在${his}的${getWrittenTitle(slave)}中埋下疑虑。`, ["trust", "dec"]));
					slave.trust -= 4;
				} else {
					r.push(App.UI.DOM.makeElement("span", `提醒${him}为什么${he}害怕你。`, ["trust", "dec"]));
					slave.trust -= 8;
				}
			}
			currentSlaveValue = 0.2;
			slave.training = 0;
			break;
		}
		case "health": {
			if (slave.relationship === -3 && slave.fetish === Fetish.MINDBROKEN) {
				r.push(`由于 ${slave.slaveName} 是你的 ${wife} 且神志不太清醒，你留心照看 ${him}，确保这个破碎的 ${girl} 不会受到伤害。${He} 在你的照料下似乎精神还好了些，不过一两个小时后这也就无关紧要了。`);
				if (slave.kindness) {
					slave.kindness++;
				} else {
					slave.kindness = 1;
				}
			}
			if (pcHorny) {
				if (slave.health.condition < 100) {
					r.push(`你的密切关注以药物治疗或单纯医疗干预无法做到的方式改善了${his}的健康，不过如果你在“检查”时少花点时间猥亵${him}，大概会做得更好。`);
					r.push(App.UI.DOM.makeElement("span", `${His} 的健康状况有所改善。`, ["health", "inc"]));
					improveCondition(slave, 5);
				}
				if (slave.health.tired > 10) {
					r.push(`在${he}熟睡时，你注视着${him}，确保${he}得到`);
					r.push(App.UI.DOM.makeElement("span", `一段不受打扰的休息，`, ["health", "inc"]));
					r.push(`即使你一边看着 ${his} 赤裸的身体一边自慰。`);
					slave.health.tired = Math.clamp(slave.health.tired - 5, 0, 1000);
				}
			} else {
				if (slave.health.condition < 100) {
					const skillBonus = Math.trunc(V.PC.skill.medicine / 20);
					r.push(`你${V.PC.skill.medicine >= 40 ? " and expert" : ""}密切的关注以药物治疗或单纯医疗干预无法企及的方式改善了${his}的健康。`);
					r.push(App.UI.DOM.makeElement("span", `${His} 的健康状况有所改善。`, ["health", "inc"]));
					improveCondition(slave, 10 + skillBonus);
				}
				if (slave.health.tired > 10) {
					r.push(`你在 ${he} 睡觉时照看 ${him}，并保证`);
					r.push(App.UI.DOM.makeElement("span", `一夜安眠。`, ["health", "inc"]));
					slave.health.tired = Math.clamp(slave.health.tired - 10, 0, 1000);
				}
			}
			if ((slave.anus >= 3 || slave.vagina >= 3) && slave.geneMods.rapidCellGrowth !== 1) {
				r.push(`${slave.slaveName}是一名资深性奴，历经长期使用。让奴隶恢复紧致很困难，但通过密切监督和照料可以做到。你和其他奴隶小心地为她注射、涂抹药膏并按摩，同时谨慎安排${his}的其他工作，以减少损耗。`);
				if (pcHorny) {
					r.push(`你必须调动全部的意志力才能不立刻通过猛烈的性交毁掉它，但你还是成功地坚持了下来。至少现在是这样。`);
				}
				if (slave.anus >= 3 && (random(1, 100)) > 50) {
					r.push(App.UI.DOM.makeElement("span", `${His} 的肛门已恢复，现在只是松弛的。`, ["change", "positive"]));
					slave.anus--;
				} else if (slave.anus >= 3) {
					r.push(`${His} 肛门膨胀的情况这周没有改善。`);
				}
				if (slave.vagina >= 3 && random(1, 100) > 50) {
					r.push(App.UI.DOM.makeElement("span", `${His} 肉体已经收紧了。`, ["change", "positive"]));
					slave.vagina--;
				} else if (slave.vagina >= 3) {
					r.push(`${His} 松弛的阴道这周没有恢复。`);
				}
			}
			currentSlaveValue = 0.1;
			slave.training = 0;
			if (V.PC.skill.medicine < 10) {
				r.push(IncreasePCSkills('medicine', currentSlaveValue));
			}
			break;
		}
		case "soften behavioral flaw":
			if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
				r.push(`${slave.slaveName} 没靠你就克服了${his}行为缺陷；`);
				coloredText = [];
				coloredText.push(`${his} 的训练任务已默认设为`);
				if (App.Data.misc.paraphiliaList.includes(slave.sexualFlaw) && slave.sexualFlaw !== SexualFlaw.NONE) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						coloredText.push(`打破 ${his} 将会。`);
						pa.objective = "打破意志";
					} else {
						coloredText.push(`培养虔诚。`);
						pa.objective = "建立奉献";
					}
				} else {
					coloredText.push(`正在减轻${his}的性缺陷。`);
					pa.objective = "缓解性缺陷";
				}
				r.push(App.UI.DOM.makeElement("span", coloredText.join(" "), ["noteworthy"]));
			} else {
				if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
					r.push(`${slave.slaveName}认为${he}比所有人都优秀。${He}对${himself}有如此高的评价并非毫无根据；否则你也不会`);
					if (pcHorny) {
						r.push(`对着`);
					} else {
						r.push(`费心于`);
					}
					r.push(`${him}.`);
					if (pcHorny) {
						r.push(`你的小表演大多只是<span class="stat drop">强化${his}的傲慢</span>，而不是把它磨砺成某种特别的东西。`);
						slave.training *= 0.5;
					} else {
						r.push(`你尽力让${his}保持信念，相信${he}有特别的东西可以奉献，同时训练${him}毫无异议地将其献给你。`);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY) {
					r.push(`${slave.slaveName}总是随时备着一句刻薄话。有些其实相当不错，你更愿意保留${his}的犀利才思。你在${him}身上小心地把握着平衡，`);
					if (pcHorny) {
						r.push(`迫使${him}因在错误的时间说了错误的话而为你服务，但用适当的咬人评论作为奖励。这主要只是让${him}<span class="stat drop">抱怨你的教学方法。</span>`);
						if (V.PC.dick > 0 || V.PC.clit >= 3) {
							seX(slave, "oral", V.PC, "penetrative", 7);
						} else if (V.PC.vagina >= 0) {
							seX(slave, "oral", V.PC, "vaginal", 7);
						}
						SimpleSexAct.Player(slave, 5);
						slave.training *= 0.25;
					} else {
						r.push(`惩罚在错误的时间说错话的人，但对恰当的尖刻评论给予适当的奖励。`);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.ODD) {
					r.push(`${slave.slaveName}很古怪。${He}通常很烦人，但偶尔${his}的怪癖能带来极好的喜剧效果。你与${him}保持着微妙的平衡，`);
					if (pcHorny) {
						r.push(`因${him}惹你烦而强迫${him}为你服务，却用性来奖励${his}那些无害的小怪癖。${He}似乎从你的教导策略中收到了一些<span class="stat drop">混乱的信号</span>。`);
						if (V.PC.dick > 0 || V.PC.clit >= 3) {
							seX(slave, "oral", V.PC, "penetrative", 7);
						} else if (V.PC.vagina >= 0) {
							seX(slave, "oral", V.PC, "vaginal", 7);
						}
						SimpleSexAct.Player(slave, 5);
						slave.training *= 0.25;
					} else {
						r.push(`惩罚${him}当${he}激怒你时，但允许甚至奖励无害的小怪癖。`);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN) { // These two need all sorts of retooling in 5.0.0
					r.push(`${slave.slaveName}不喜欢`);
					if (pcHorny) {
						if (V.PC.dick > 0) { // 5.0.0 check
							r.push(`男人，所以显然克服这个的最好办法就是教${him}去喜爱男人的触碰；结果<span class="stat drop">彻底适得其反。</span>`);
							slave.training = 0;
						} else {
							r.push(`男人，所以显然最好的克服办法是女人的抚触；进展<span class="stat gain">比预期更好。</span>`);
							slave.training += 5;
							SimpleSexAct.Player(slave, 5);
						}
					} else {
						r.push(`男人。不过${He}迫切需要社交接触，所以你鼓励${him}依靠女性来满足${his}的情感${pcHorny ? " and sexual" : ""}需求。这很容易，因为`);
						if (V.PC.vagina !== -1) { // 5.0.0 check
							r.push(`你他妈自己也是个怂包。`);
						} else {
							r.push(`有几个现成的可用。`);
						}
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) {
					r.push(`${slave.slaveName}不喜欢`);
					if (pcHorny) { // 5.0.0 check
						if (V.PC.dick === 0) { // 5.0.0 check
							r.push(`姑娘们，所以显然克服这一点最好的方法就是教会${him}喜欢这种触碰；结果它<span class="stat drop">彻底适得其反。</span>`);
							slave.training = 0;
						} else {
							r.push(`女孩们，所以显然克服这一点的最好办法就是狠狠地操${him}一顿；效果<span class="stat gain">比预期的还要好。</span>`);
							slave.training += 5;
							seX(slave, "oral", V.PC, "penetrative", 7);
							if (slave.vagina > 0) {
								seX(slave, "vaginal", V.PC, "penetrative", 6);
							}
							if (slave.anus > 0) {
								seX(slave, "anal", V.PC, "penetrative", 3);
							}
						}
					} else {
						r.push(`女孩们。不过，${He} 迫切需要社交接触，所以你鼓励 ${him} 依靠男人来满足 ${his} 的情感需求。这很容易，因为`);
						if (V.PC.dick === 0) { // 5.0.0 check
							r.push(`有几个现成的可用。`);
						} else {
							r.push(`你他妈自己也有个鸡巴。`);
						}
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					r.push(`${slave.slaveName} 患有厌食症。你与${him}一起努力`);
					if (pcHorny) {
						r.push(`勤勉地，<span class="stat gain">利用你的性欲</span>来应对这一令人困扰的状况。这通常是自尊心低下的产物，所以大量给予${him}性方面的赞美应该能树立${hers}的自尊，同时不会削弱${his}与你的羁绊。至少，${he}在被彻底累垮之后更愿意进食了。`);
						slave.training += 5;
						SimpleSexAct.Player(slave, 15);
					} else {
						r.push(`耐心地采用现代最好的疗法来治疗这种令人困扰的状况。这通常是自卑的产物，你尽力增强${hers}的自尊，同时不削弱${his}对你的顺从。`);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`${slave.slaveName}的饮食已经受到严格控制，但暴食的冲动在${him}身上很强烈，而且和大多数贪食者一样，${he}相当狡猾。你对${him}采取强硬态度，并尽力用对运动释放内啡肽的依赖来取代${his}对进食释放内啡肽的依赖。`);
					if (pcHorny) {
						r.push(`你让${him}长时间拼命工作到深夜，虽然这很累人，但这种<span class="stat drop">也许并不是${he}为戒掉恶习所需要的锻炼</span>。`);
						slave.training *= 0.75;
						SimpleSexAct.Player(slave, 20);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.LIBERATED) {
					r.push(`${slave.slaveName}能够有理有据地论证为什么把${him}当作性奴隶是不对的。通过反复训练、讨论和强化相结合，你尽力将这一点转变为对奴隶制在道德上正当性的真诚信念。`);
					if (pcHorny) {
						r.push(`不幸的是，你被欲望冲昏的头脑<span class="stat drop">未能给${him}留下多少持久印象</span>。`);
						slave.training *= 0.25;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					r.push(`${slave.slaveName}仍然忠于一种旧世界信仰，这为${him}提供了精神韧性的储备。像所有这类信仰一样，${hers}也有某些性元素；`);
					if (pcHorny) {
						r.push(`你急切地驯服她们，想借此击垮 ${him}，却只是 <span class="stat drop">迫使 ${him} 更加珍视她们。</span>`);
						slave.training = 0;
						SimpleSexAct.Player(slave, 4);
					} else {
						r.push(`你以强迫${him}打破它们自娱，并在${he}照做时慷慨奖赏${him}。`);
					}
				}
				if (slave.training <= 0) {
					r.push(`你在修复${his}缺陷方面毫无进展，甚至可以说让情况更糟了。你需要重新考虑你的策略。`);
				} else if (slave.training < 100) {
					r.push(`你取得了进展，但到周末时${he}的情况依旧。`);
					if (hindranceMod <= .5) {
						r.push(`你的身体让你行动迟缓，给了${him}充足的机会避开这些不愉快的情况。`);
					}
				} else {
					slave.training = 0;
					r.push(`到本周末，`);
					r.push(App.UI.DOM.makeElement("span", `你把${his}的缺陷变成特别之处。`, ["flaw", "break"]));
					r.push(App.UI.DOM.makeElement("span", `${His} 的服从度提高了。`, ["devotion", "inc"]));
					SoftenBehavioralFlaw(slave);
					slave.devotion += 4;
				}
				if (slave.fetishKnown !== 1) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${He}真的很喜欢你的密切关注；`);
						r.push(App.UI.DOM.makeElement("span", `${he} 天生就是顺从者！`, ["pink"]));
						slave.fetishKnown = 1;
					} else if (slave.fetish === Fetish.CUMSLUT) {
						r.push(`当你给予${him}个人关注时，你偶然发现`);
						r.push(App.UI.DOM.makeElement("span", `${he}有口欲固着！`, ["pink"]));
						slave.fetishKnown = 1;
					} else if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`当你给予${him}个人纠正时，你偶然发现`);
						r.push(App.UI.DOM.makeElement("span", `${he}喜欢疼痛！`, ["pink"]));
						slave.fetishKnown = 1;
					} else if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`当你在公共场合给予${him}个人关注时，你偶然发现`);
						r.push(App.UI.DOM.makeElement("span", `${he}喜欢羞辱！`, ["pink"]));
						slave.fetishKnown = 1;
					}
				}
				if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
					r.push(`随着 ${his} 行为缺陷被缓和，`);
					coloredText = [];
					r.push(`${his} 的训练任务已默认设为`);
					if (slave.sexualFlaw === SexualFlaw.NONE) {
						if (isHorny(V.PC) && (canPenetrate(V.PC) || V.PC.clit >= 3) && (canDoAnal(slave) || canDoVaginal(slave))) {
							coloredText.push(`缓解你的性紧张。`);
							pa.objective = "ravish";
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							coloredText.push(`打破 ${his} 将会。`);
							pa.objective = "打破意志";
						} else {
							coloredText.push(`培养虔诚。`);
							pa.objective = "建立奉献";
						}
					} else {
						coloredText.push(`正在减轻${his}的性缺陷。`);
						pa.objective = "缓解性缺陷";
					}
					r.push(App.UI.DOM.makeElement("span", coloredText.join(" "), ["noteworthy"]));
				}
			}
			break;
		case "soften sexual flaw": // TODO: Review for canPenetrateThroat(V.PC)
			if (slave.sexualFlaw === SexualFlaw.NONE) {
				r.push(`${slave.slaveName} 没靠你就克服了${his}性方面的缺陷；`);
				coloredText = [];
				coloredText.push(`${his} 的训练任务已默认设为`);
				if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
					if (isHorny(V.PC) && (canPenetrate(V.PC) || V.PC.clit >= 3) && (canDoAnal(slave) || canDoVaginal(slave))) {
						coloredText.push(`缓解你的性紧张。`);
						pa.objective = "ravish";
					} else if (slave.devotion <= 20 && slave.trust >= -20) {
						coloredText.push(`打破 ${his} 将会。`);
						pa.objective = "打破意志";
					} else {
						coloredText.push(`培养虔诚。`);
						pa.objective = "建立奉献";
					}
				} else {
					coloredText.push(`正在减轻${his}的行为缺陷。`);
					pa.objective = "缓和行为缺陷";
				}
				r.push(App.UI.DOM.makeElement("span", coloredText.join(" "), ["noteworthy"]));
			} else {
				r.push(`${slave.slaveName}`);
				switch (slave.sexualFlaw) {
					case SexualFlaw.HATESORAL:
						r.push(`有极强的喉部反射。尽管训练${him}将其彻底消除会更加简单，但你仍竭尽全力训练${him}在承受粗暴的面部性交时，仍能保留那种强迫奴隶吞咽阳具的快感——比如奴隶的挣扎、剧烈的干呕、口水和眼泪混合在一起的狼狈模样，以及他们被羞辱至极时的惨叫与抽搐。`);
						if (pcHorny) {
							r.push(`你的性欲经常<span class="stat drop">碍事，</span>迫使你停止在${his}的脸上摩擦，并让自己重新控制住自己。`);
							seX(slave, "oral", V.PC, "penetrative", 10);
							slave.training *= 0.75;
						}
						seX(slave, "oral", V.PC, "penetrative", 10);
						break;
					case SexualFlaw.HATESANAL:
						r.push(`不喜欢被肛交。虽然训练${him}改掉这个习惯会更简单，但你尽最大努力训练${him}能够安全地接受粗暴的肛交，同时保留肛交强奸的乐趣，比如挣扎、哀叫和流泪。`);
						if (canDoAnal(slave) && pcHorny) {
							r.push(VCheck.Anal(slave, 10));
							r.push(`你的性欲经常<span class="stat drop">妨碍你，</span>迫使你放慢速度，控制自己，以免把之前对${his}屁股所取得的进展全都搞砸了。`);
							seX(slave, "anal", V.PC, "penetrative", 10);
							slave.training *= 0.75;
						} else {
							r.push(`然而，无法真正插入${his}的屁股阻碍了你的努力。`);
							slave.training -= 20; // more difficult training
						}
						break;
					case SexualFlaw.HATESPEN:
						if (canDoVaginal(slave)) {
							r.push(`不喜欢性爱。虽然训练${him}改掉这一点会更简单，但你尽力训练${him}安全地承受猛烈抽插，同时不失去强迫性爱的乐趣，比如挣扎、呜咽和眼泪。`);
							r.push(VCheck.Vaginal(slave, 10));
						} else if (canDoAnal(slave)) {
							r.push(`不喜欢被肛交。虽然训练${him}改掉这个习惯会更简单，但你尽最大努力训练${him}能够安全地接受粗暴的肛交，同时保留肛交强奸的乐趣，比如挣扎、哀叫和流泪。`);
							r.push(VCheck.Anal(slave, 10));
						} else {
							r.push(`不会将阴茎插入${his}的口中。虽然训练${him}改掉这个习惯会更简单，但你努力训练${him}在承受粗暴的口交时保持安全，同时不失去强迫奴隶吞咽阴茎时的乐趣，比如挣扎、喉咙发出的干呕声、口水与泪水混合的滑腻感，以及那副被强迫吞咽时扭曲的痛苦表情。`);
							seX(slave, "oral", V.PC, "penetrative", 10);
						}
						if (pcHorny) {
							r.push(`你的性欲经常<span class="stat drop">碍事，</span>迫使你停下来重新考虑自己的行为，以免你加深${his}的仇恨而不是化解它。`);
							slave.training *= 0.50;
						}
						break;
					case SexualFlaw.APATHETIC:
						r.push(`做爱时不太卖力。你尽力把这种冷淡转化为对${his}伴侣的照料；既然${he}显然不怎么看重${himself}，${he}可以省下这份力气。`);
						if (V.PC.dick > 0 || V.PC.clit >= 3) {
							seX(slave, "oral", V.PC, "penetrative", 5);
						} else if (V.PC.vagina >= 0) {
							seX(slave, "oral", V.PC, "vaginal", 5);
						}
						SimpleSexAct.Player(slave, 5);
						if (pcHorny) {
							r.push(`你常常<span class="stat drop">忘乎所以地</span>干${him}，完全忘了${his}的迟钝并不是你更用力地操${him}的理由。`);
							slave.training *= 0.75;
							SimpleSexAct.Player(slave, 7);
						}
						break;
					case SexualFlaw.CRUDE:
						r.push(`在性爱时不怎么注意规范，导致说出粗俗的话和发出不性感的声音。`);
						if (pcHorny) {
							r.push(`不幸的是，你常常<span class="stat drop">如此饥渴</span>，以至于陷入同样的习惯，在你们两人之间形成一潭毫无性感的粗俗。`);
							slave.training = 0;
							SimpleSexAct.Player(slave, 15);
						} else {
							r.push(`为了弥补这一点，你让${him}定期为你口交：这是一种牺牲，但你会为了奴隶的进步做出牺牲。口交很难做得优雅，但你和${him}一起努力让它尽可能赏心悦目，即使你要求${him}用${his}的嘴去照顾一些不太常见的敏感带。你尽力保留${his}的性开放态度，同时让${him}在外表上更具性吸引力。`);
							if (V.PC.dick > 0 || V.PC.clit >= 3) {
								seX(slave, "oral", V.PC, "penetrative", 10);
								if (V.PC.vagina >= 0) {
									seX(slave, "oral", V.PC, "vaginal", 5);
								}
							} else if (V.PC.vagina >= 0) {
								seX(slave, "oral", V.PC, "vaginal", 10);
							}
						}
						break;
					case SexualFlaw.JUDGEMENT:
						r.push(`有个坏习惯，对性方面评头论足，贬低任何达不到 ${his} 自诩标准的人。你`);
						if (pcHorny) {
							r.push(`ram`);
							if (V.PC.dick > 0) {
								r.push(`你的阴茎`);
							} else if (V.PC.clit >= 3) {
								r.push(`你的阴蒂`);
							} else {
								r.push(`a dildo`);
							}
							r.push(`每次${he}想对尺寸说风凉话时，就捅进${his}喉咙深处并操${him}的脸。`);
							if (V.PC.dick > 3 || V.PC.clit >= 5) {
								r.push(`你的尺寸足够满足${his}的偏好，但目标本来是培养对巨屌的喜好，同时仍让${him}能享受各种屌，所以你在这里稍微<span class="stat drop">偏离了目标</span>。`);
								slave.training *= 0.75;
							} else {
								r.push(`实际上，你只是在教${him} <span class="stat drop">如何避免让你察觉${him}在做这件事</span>。`);
								slave.training = 0;
							}
							seX(slave, "oral", V.PC, "penetrative", 20);
						} else {
							r.push(`尽力训练${him}无论${his}伴侣的禀赋如何都能表现良好，目标是达成一种微妙的平衡，让${him}能与任何人获得高潮，同时允许${him}保留甚至增强${his}对大屌的欲望。你只允许${him}在${he}配合得很好时才获得释放`);
							if (V.PC.dick > 3) {
								r.push(`你粗壮的阴茎`);
							} else if (V.PC.clit >= 5) {
								r.push(`你的肥唇`);
							} else {
								r.push(`一个肥大的 dildo`);
							}
							if (slave.vagina > 0 && canDoVaginal(slave)) {
								r.push(`嵌入到${his}阴道中。`);
								r.push(VCheck.Vaginal(slave, 10));
							} else if (slave.anus > 0 && canDoAnal(slave)) {
								r.push(`塞在${his}的屁股里。`);
								r.push(VCheck.Anal(slave, 10));
							} else {
								r.push(`向下 ${his} 喉咙。`);
								seX(slave, "oral", V.PC, "penetrative", 10);
							}
						}
						break;
					case SexualFlaw.SHAMEFAST:
						r.push(`感到羞耻。你`);
						if (pcHorny) {
							r.push(`干脆在${his}还穿着衣服时操${him}，等到${he}让${his}放松警惕时偷看${he}藏着什么。这引发的羞窘尖叫，加上你汹涌的性欲，只会助长你的本能冲动。${He}也许还没意识到，但${he}正在<span class="stat gain">稳步学习</span>如何用${his}身体来挑逗和唤起观看者，即使${he}并非有意如此。`);
							SimpleSexAct.Player(slave, 15);
							slave.training += 10;
						} else {
							r.push(`尽你所能训练${him}使其摆脱这一点，但要小心保留羞耻感的核心本质，目标是让奴隶能够用${his}的身体挑逗观看者，然后在${himself}时露出真实的红晕。`);
							SimpleSexAct.Player(slave, 10);
						}
						break;
					case SexualFlaw.IDEAL:
						r.push(`仍然以天真眼光看待性，希望被浪漫、被挑逗至兴奋，并被请求许可。`);
						if (pcHorny) {
							r.push(`把${him}按倒并像野兽一样操${him}会彻底击碎可怜的${girl}的世界，所以无论你多想狠狠干${him}，都需要让性爱保持特别。<span class="stat drop">这很艰难，</span>但你设法控制住了自己，即便算上${he}经历的所有‘额外’训练课程。`);
							slave.training *= 0.9;
							SimpleSexAct.Player(slave, 14);
						} else {
							r.push(`直接从这个状态开始训练${him}会彻底击碎可怜的${girl}的世界，所以你小心地和${him}配合，尽力让性对${him}来说保持特殊。`);
							SimpleSexAct.Player(slave, 7);
						}
						break;
					case SexualFlaw.REPRESSED:
						r.push(`被压抑了。`);
						if (pcHorny) {
							r.push(`幸运的是，打破这种习惯的最好方法，就是尽可能多地通过<span class="stat gain">操弄来教会${him}性的欢愉。</span> ${He}自然而然地开始把${himself}视为一个扭曲、变态的人，但你正好借此机会提醒${him}，只要${he}接受这就是${he}的本性，事情会有多么刺激有趣。`);
							slave.training += 5;
							SimpleSexAct.Player(slave, 20);
						} else {
							r.push(`你在${him}身上取得了微妙的平衡，一方面尽力把${him}训练成性奴该有的样子去操人，另一方面又试图保留那种违禁之事的刺激感，让${him}脸红、颤抖、呻吟。`);
							SimpleSexAct.Player(slave, 10);
						}
						break;
					case SexualFlaw.ABUSIVE:
					case SexualFlaw.ANALADDICT:
					case SexualFlaw.ATTENTION:
					case SexualFlaw.BREASTEXP:
					case SexualFlaw.BREEDER:
					case SexualFlaw.CUMADDICT:
					case SexualFlaw.MALICIOUS:
					case SexualFlaw.NEGLECT:
					case SexualFlaw.SELFHATING:
						r.push(`有特殊性癖。常规方法对这类缺陷无效。`);
						slave.training = 0;
						coloredText = [];
						coloredText.push(`${His}训练任务已默认设为`);
						if (isHorny(V.PC) && (canPenetrate(V.PC) || V.PC.clit >= 3) && (canDoAnal(slave) || canDoVaginal(slave))) {
							coloredText.push(`缓解你的性紧张。`);
							pa.objective = "ravish";
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							coloredText.push(`打破 ${his} 将会。`);
							pa.objective = "打破意志";
						} else {
							coloredText.push(`培养虔诚。`);
							pa.objective = "建立奉献";
						}
						r.push(App.UI.DOM.makeElement("span", coloredText.join(" "), ["noteworthy"]));
						break;
					default:
						r.push(`出了点状况。你可能应该上报此事，因为目前没人知道正在发生什么。${His} 的缺陷本应是 ${slave.sexualFlaw}。`);
				}
				if (slave.training <= 0) {
					r.push(`你在修复${his}的缺陷方面毫无进展，甚至可以说让情况更糟了。你需要新的方法。`);
				} else if (slave.training < 100) {
					r.push(`你取得了进展，但到周末时${he}的情况依旧。`);
					if (hindranceMod <= .5) {
						r.push(`你的身体让你行动迟缓，给了${him}充足的机会避开这些不愉快的情况。`);
					}
				} else {
					slave.training = 0;
					r.push(`到本周末，`);
					r.push(App.UI.DOM.makeElement("span", `你把${his}的缺陷变成特别之处。`, ["flaw", "break"]));
					r.push(App.UI.DOM.makeElement("span", `${His} 的服从度提高了。`, ["devotion", "inc"]));
					SoftenSexualFlaw(slave);
					slave.devotion += 4;
				}
				if (slave.fetishKnown !== 1) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${He}真的很喜欢你的密切关注；`);
						r.push(App.UI.DOM.makeElement("span", `${he} 天生就是顺从者！`, ["pink"]));
						slave.fetishKnown = 1;
					} else if (slave.fetish === Fetish.CUMSLUT) {
						r.push(`当你给予${him}个人关注时，你偶然发现`);
						r.push(App.UI.DOM.makeElement("span", `${he}有口欲固着！`, ["pink"]));
						slave.fetishKnown = 1;
					} else if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`当你给予${him}个人纠正时，你偶然发现`);
						r.push(App.UI.DOM.makeElement("span", `${he}喜欢疼痛！`, ["pink"]));
						slave.fetishKnown = 1;
					} else if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`当你在公共场合给予${him}个人关注时，你偶然发现`);
						r.push(App.UI.DOM.makeElement("span", `${he}喜欢羞辱！`, ["pink"]));
						slave.fetishKnown = 1;
					}
				}
				if (slave.sexualFlaw === SexualFlaw.NONE) {
					r.push(`随着 ${his} 性缺陷被缓和，`);
					coloredText = [];
					r.push(`${his} 的训练任务已默认设为`);
					if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
						if (isHorny(V.PC) && (canPenetrate(V.PC) || V.PC.clit >= 3) && (canDoAnal(slave) || canDoVaginal(slave))) {
							coloredText.push(`缓解你的性紧张。`);
							pa.objective = "ravish";
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							coloredText.push(`打破 ${his} 将会。`);
							pa.objective = "打破意志";
						} else {
							coloredText.push(`培养虔诚。`);
							pa.objective = "建立奉献";
						}
					} else {
						coloredText.push(`正在减轻${his}的行为缺陷。`);
						pa.objective = "缓和行为缺陷";
					}
					r.push(App.UI.DOM.makeElement("span", coloredText.join(" "), ["noteworthy"]));
				}
			}
			break;
		case "learn skills": {
			trainingEfficiency = 2 + Math.floor(slave.devotion / 30) + Math.floor((V.PC.intelligence + V.PC.intelligenceImplant) / 32) + Math.floor(slave.devotion / 30) +
				Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);
			const hindranceModSex = isHinderedDegree(V.PC, true);
			if (isPCCareerInCategory("escort")) {
				r.push(`你精通性技巧及其运用，这让你在教导${him}时更有优势。`);
				trainingEfficiency += 10;
			}
			if (pcHorny) {
				// wip
			} else if (pcFrigid) {
				r.push(`需要教授性事，却对性毫无欲望，这让事情变得复杂。到了实践课时，你已尽力表现出投入，但这点努力远远不够，难以奏效。`);
				trainingEfficiency *= .25;
			}
			trainingEfficiency *= hindranceModSex;
			/*
			if (hindranceModSex <= .3) {
				r.push(`由于你行动如此困难，你最终只接下了平时会考虑的工作中的一小部分。这还没算上像你这样体格的人在公众中多么容易被认出来。`);
			} else if (hindranceModSex <= .5) {
				r.push(`由于身体拖慢了你太多，你最终只接下了平时会考虑的工作中的一小部分。更糟的是，你的这些障碍正成为一种越来越独特的特征，可以被用来对付你。`);
			} else if (hindranceModSex <= .7) {
				r.push(`由于行动不便，你很难到达各处，再加上身体障碍使你更容易被人认出，你不断错失机会。`);
			}
			*/
			Math.max(1, trainingEfficiency);

			if (slave.vagina >= 0) {
				if (!canDoVaginal(slave) && slave.vagina === 0) {
					vaginalTrainingEfficiency = Math.trunc(trainingEfficiency / 4);
				} else if (slave.vagina === 0 || !canDoVaginal(slave)) {
					vaginalTrainingEfficiency = Math.trunc(trainingEfficiency / 2);
				}
			}
			if (!canDoAnal(slave) && slave.anus === 0) {
				analTrainingEfficiency = Math.trunc(trainingEfficiency / 4);
			} else if (slave.anus === 0 || !canDoAnal(slave)) {
				analTrainingEfficiency = Math.trunc(trainingEfficiency / 2);
			}
			if (slave.dick === 0 || !canAchieveErection(slave)) {
				dickTrainingEfficiency = Math.trunc(trainingEfficiency / 4);
			} else {
				dickTrainingEfficiency = Math.trunc(trainingEfficiency / 2);
			}
			if (slave.devotion > 50) {
				r.push(`${He} 对你忠心耿耿，这让性训练容易得多。`);
			} else if (slave.devotion > 20) {
				r.push(`${He} 已接受了${his}作为性奴隶的定位，使性训练更容易。`);
			} else if (slave.devotion < -20) {
				r.push(`${He} 对当性奴隶感到不快，这让性训练更加困难。`);
			}
			if (slave.intelligence + slave.intelligenceImplant > 15) {
				r.push(`${His}的智力使${him}能够迅速领会${his}的课程。`);
			} else if (slave.intelligence + slave.intelligenceImplant < -15) {
				r.push(`${His}的愚蠢让${him}缓慢地吸收${his}的课程。`);
			}
			if (V.PC.visualAge <= 12 && V.PC.visualAge < V.minimumSlaveAge && !acceptsUnderage(slave)) {
				r.push(`${He} 明显`);
				r.push(App.UI.DOM.makeElement("span", `不舒服`, ["devotion", "dec"]));
				r.push(`被未成年的${girlP}教授性技巧。`);
				slave.devotion -= 2;
			}
			if (slave.skill.oral <= 10) {
				r.push(`由于${he}口技生疏，你先从${his}的嘴开始。${He}`);
				if (V.PC.dick !== 0) {
					r.push(`吸你的 dick,`);
				} else {
					r.push(`请你吃饭，`);
				}
				r.push(`当然，但${his}训练比那更有创意。你给${him}`);
				if (canTaste(slave)) {
					r.push(`delicious`);
				} else {
					r.push(`sugary`);
				}
				r.push(`硬糖供${him}吮吸，并喂${he}像阴茎形状的水果和蔬菜，${he}必须先深喉吞咽它们，${he}才能进食。随着${his}技巧提高，${he}会戴着一种带有向内阳具的口塞，并时不时换成更大的尺寸。你只在${he}吮吸时才允许${him}高潮，不久之后，${he}就会把给予他人口交快感与自身获得快感${himself}联系起来。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的口交技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
			} else if (slave.skill.vaginal <= 10 && slave.vagina > 0 && canDoVaginal(slave)) {
				r.push(`由于${he}阴道方面缺乏技巧，而且不是处女，你从${his}的阴道开始。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 阴道技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
			} else if (slave.skill.anal <= 10 && slave.anus > 0 && canDoAnal(slave)) {
				r.push(`由于 ${he} 肛交技术不熟练，而且不是处女，你从 ${his} 的肛门开始。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 的肛交技巧已提升。`, "lime"));
				r.push(slaveSkillIncrease('anal', slave, trainingEfficiency));
			} else if (slave.skill.penetrative <= 10 && slave.dick > 0 && canPenetrate(slave)) { // WIP
				r.push(`由于${he}不擅长使用${his}的阴茎，你从${his}的阴茎开始`);
				r.push(App.UI.DOM.makeElement("span", `${His}的插入技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('penetrative', slave, trainingEfficiency));
			} else if (slave.skill.oral <= 30) {
				r.push(`既然 ${he} 性经验丰富，你便与 ${him} 一起琢磨口交的细节技巧。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的口交技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
			} else if (slave.skill.vaginal <= 30 && slave.vagina > 0 && canDoVaginal(slave)) {
				r.push(`既然${he}已有性经验，你就和${him}一起琢磨插入式性爱的精妙之处。${He}已经操得相当不错了，但${his}的肌肉控制力还可以提高。${He}整周都在锻炼${his}的凯格尔肌，用手指、阳具和你的`);
				if (V.PC.dick === 0) {
					r.push(`strap-on`);
				} else {
					r.push(`cock`);
				}
				r.push(`作为训练工具。${He}变得足够熟练以至于${he} 能在你完全不抽插、对方也不骑乘的情况下让你高潮 ${him}; ${he}只是随意展示${his}肌肉足以`);
				if (V.PC.dick === 0) {
					r.push(`将假阴茎磨蹭回你的阴道。`);
				} else {
					r.push(`刺激你。`);
				}
				r.push(App.UI.DOM.makeElement("span", `${His} 阴道技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
			} else if (slave.skill.anal <= 30 && slave.anus > 0 && canDoAnal(slave)) {
				r.push(`由于${he}在肛交方面经验丰富，你与${him}一起钻研插入式性爱的细节。${He}已经能承受插入${his}的肛门，但${his}的肌肉控制还有待提高。${He}整周都在锻炼${his}的凯格尔肌和肛门括约肌，使用手指、假阳具以及你的`);
				if (V.PC.dick === 0) {
					r.push(`strap-on`);
				} else {
					r.push(`cock`);
				}
				r.push(`作为训练工具。${He}变得足够熟练以至于${he} 能在你完全不抽插、对方也不骑乘的情况下让你高潮 ${him}; ${he}只是随意展示${his}肌肉足以`);
				if (V.PC.dick === 0) {
					r.push(`挤压那根假阳具。`);
				} else {
					r.push(`刺激你。`);
				}
				r.push(App.UI.DOM.makeElement("span", `${His} 的肛交技巧已提升。`, "lime"));
				r.push(slaveSkillIncrease('anal', slave, trainingEfficiency));
			} else if (slave.skill.penetrative <= 30 && slave.dick > 0 && canPenetrate(slave)) { // wip
				r.push(`由于${he}在插入他人方面经验丰富，你与${him}一起钻研如何用${his}的阴茎取悦对方的细节。${He}已经能顺畅地进入任何孔洞，但${his}对每一刻所需的插入节奏、深度和力度的控制还有待提高。${He}锻炼${his}的凯格尔肌以提升${his}的性表现，并练习使用`);
				let orifices = [];
				if (V.policies.sexualOpenness === 1 || slave.toyHole === "dick") {
					if (V.PC.vagina > 0 && canDoVaginal(V.PC) && getPCPreferredHole() === "vagina") {
						orifices.push("vagina");
					}
					if (V.PC.anus > 0 && canDoAnal(V.PC)) {
						orifices.push("anus");
					}
					orifices.push("mouth");
					orifices[0] = "your " + orifices[0];
				}
				orifices.push("你所指的其他奴隶的洞。");
				r.push(toSentence(orifices));
				r.push(App.UI.DOM.makeElement("span", `${His}的插入技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('penetrative', slave, trainingEfficiency));
			} else if (slave.skill.vaginal <= 10 && slave.vagina >= 0) {
				r.push(`既然${he}阴道技巧生疏,`);
				if (slave.vagina === 0 && !canDoVaginal(slave)) {
					r.push(`戴着贞操锁，还是个处女，`);
				} else if (slave.vagina === 0) {
					r.push(`和一个处女,`);
				} else {
					r.push(`并且保持贞洁，`);
				}
				r.push(`你向${him}解释了性爱的基本知识。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 阴道技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('vaginal', slave, vaginalTrainingEfficiency));
			} else if (slave.skill.anal <= 10) {
				r.push(`由于${he}不擅长肛交，`);
				if (slave.anus === 0 && !canDoAnal(slave)) {
					r.push(`处女肛门，且保持贞洁，`);
				} else if (slave.anus === 0) {
					r.push(`并且是处女，`);
				} else {
					r.push(`以及在肛门贞洁状态下，`);
				}
				r.push(`你向 ${him} 解释肛交的基本知识。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 的肛交技巧已提升。`, "lime"));
				r.push(slaveSkillIncrease('anal', slave, analTrainingEfficiency));
			} else if (slave.skill.penetrative <= 10) { // wip
				r.push(`由于${he}不擅长插入他人，`);
				if (slave.chastityPenis) {
					r.push(`并且${his}的阴茎被关在笼子里，`);
				} else if (!canAchieveErection(slave)) {
					r.push(`并且无法勃起，`);
				} else {
					r.push(`而且无法插入普通的孔洞，`);
				}
				r.push(`你向${him}解释插入式性爱的基本知识。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的插入技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('penetrative', slave, dickTrainingEfficiency));
			} else if (slave.skill.oral < 100) {
				r.push(`${He} 已经是个熟练的口交妓女，但 ${his} 的技能还可以进一步打磨。你训练 ${him} 学习`);
				if (V.seePee === 1) {
					r.push(`尿液游戏，`);
				}
				r.push(`按摩、宠物扮演、针刺游戏以及许多其他小众技巧。你还提升了${his}的口交耐力，使${him}能够长时间深喉。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的口交技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
			} else if (slave.skill.vaginal < 100 && slave.vagina > 0 && canDoVaginal(slave)) {
				r.push(`${He} 已经是个熟练的阴道妓女，但 ${his} 的技能还可以进一步打磨。你训练 ${him} 学习`);
				if (V.seePee === 1) {
					r.push(`尿液游戏，`);
				}
				r.push(`按摩、宠物游戏、针灸游戏以及许多其他小众技能。你还会与 ${him} 一起制定一套个人的阴道肌肉锻炼方案。这将使 ${him} 能够用 ${his} 练习过的阴道壁来挤压和按摩阴茎。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 阴道技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
			} else if (slave.skill.anal < 100 && slave.anus > 0 && canDoAnal(slave)) {
				r.push(`${He} 已经是个熟练的肛交奴婢，但 ${his} 的技能还可以进一步打磨。你训练 ${him} 学习`);
				if (V.seePee === 1) {
					r.push(`尿液游戏，`);
				}
				r.push(`按摩、宠物玩、针灸玩以及其他许多小众技能。你还会扩展${his}对性爱姿势的知识。${He}学会让${himself}踮起脚尖，以挑战在没有支撑的情况下进行站立式肛交。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的性技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('anal', slave, trainingEfficiency));
			} else if (slave.skill.whoring <= 10) {
				r.push(`由于${he}对卖淫天真得危险，你教${him}自我保护与生意的基本常识。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的卖淫技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('whoring', slave, trainingEfficiency));
			} else if (slave.skill.entertainment <= 10) {
				r.push(`由于${he}在娱乐方面粗鲁且不熟练，你教${him}礼貌交谈、音乐和舞蹈的基础。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 娱乐技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('entertainment', slave, trainingEfficiency));
			} else if (slave.skill.whoring <= 30) {
				r.push(`由于 ${he} 只有基本的娱乐技能，你教 ${him} 引导客户转向更有利可图的性行为。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的卖淫技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('whoring', slave, trainingEfficiency));
			} else if (slave.skill.entertainment <= 30) {
				r.push(`由于 ${he} 只有基本的娱乐技能，你教 ${him} 更多关于仪态和自由城市礼仪的知识。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 娱乐技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('entertainment', slave, trainingEfficiency));
			} else if (slave.skill.whoring <= 60 && isPCCareerInCategory("escort")) {
				r.push(`${He}已经是个熟练的妓女，所以你教${him}一些你个人的技巧，以从顾客身上榨取最后一点汁液。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的卖淫技巧有所提高。`, "lime"));
				r.push(slaveSkillIncrease('whoring', slave, trainingEfficiency));
			} else if (slave.skill.entertainment <= 60 && isPCCareerInCategory("escort")) {
				r.push(`${He}已经很擅长引诱伴侣，所以你教了${him}一些你的性诱惑技巧。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 娱乐技能已提升。`, "lime"));
				r.push(slaveSkillIncrease('entertainment', slave, trainingEfficiency));
			} else if (slave.skill.vaginal <= 30 && slave.vagina >= 0) {
				r.push(`由于 ${he} 只有基础的阴道技能，`);
				if (slave.vagina === 0 && !canDoVaginal(slave)) {
					r.push(`保持着贞洁，而且还是处女，`);
				} else if (slave.vagina === 0) {
					r.push(`并且仍是处女，`);
				} else {
					r.push(`并且保持贞洁，`);
				}
				r.push(`你花时间教${him}各种性交体位，以及将来如何充分发挥${his}的阴道的潜力。你让${him}整周锻炼${his}的凯格尔肌，为${him}将来做好准备。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 阴道技能已提升，`, "lime"));
				r.push(`但没有实践经验，这个过程会很缓慢。`);
				r.push(slaveSkillIncrease('vaginal', slave, vaginalTrainingEfficiency));
			} else if (slave.skill.anal <= 30) {
				r.push(`由于${he}只有基础的肛门技能，`);
				if (slave.anus === 0 && !canDoAnal(slave)) {
					r.push(`是一个处女，而且为了彻底保持贞洁，她还戴着贞洁装置。`);
				} else if (slave.anus === 0) {
					r.push(`并且是处女肛门，`);
				} else {
					r.push(`并且处于肛门贞洁状态，`);
				}
				r.push(`你花时间教${him}各种性交体位，以及将来如何充分发挥${his}的肛门的潜力。你让${him}整周锻炼${his}的凯格尔肌和肛门括约肌，为${him}将来做好准备。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 操纵技巧已提升，`, "lime"));
				r.push(`但没有实践经验，这个过程会很缓慢。`);
				r.push(slaveSkillIncrease('anal', slave, analTrainingEfficiency));
			} else if (slave.skill.penetrative <= 30 && canAchieveErection(slave)) { // wip
				r.push(`由于${he}的插入技巧还很生疏，`);
				if (slave.chastityPenis) {
					r.push(`并且${his}的阴茎被关在笼子里，`);
				} else {
					r.push(`而且无法插入普通的孔洞，`);
				}
				r.push(`你花时间教导${him}各种性交体位，以及有朝一日如何发挥${his}阴茎的潜力。你一整周都在用${him}锻炼${his}的凯格尔肌，为${him}的未来做准备。`);
				r.push(App.UI.DOM.makeElement("span", `${His}的插入技巧有所提高，`, "lime"));
				r.push(`但没有实践经验，这个过程会很缓慢。`);
				r.push(slaveSkillIncrease('penetrative', slave, dickTrainingEfficiency));
			} else if (slave.skill.vaginal < 100 && slave.vagina >= 0) {
				r.push(`${He}已经是熟练的阴道妓女了，`);
				if (slave.vagina === 0 && !canDoVaginal(slave)) {
					r.push(`尽管${his}守贞且仍是处女，`);
				} else if (slave.vagina === 0) {
					r.push(`尽管仍是处女，`);
				} else {
					r.push(`尽管${his}贞洁，`);
				}
				r.push(`但缺乏实践经验。你训练${him}的基础`);
				if (V.seePee === 1) {
					r.push(`尿液游戏，`);
				}
				r.push(`按摩、宠物游戏、针灸游戏，以及许多其他小众技能。你还与${him}一起制定了一套阴道肌肉锻炼的个人计划。这将使${him}能够用${his}经过训练的阴道壁挤压和按摩阴茎。你花时间扩展了${his}对性爱姿势的知识。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 阴道技能已提升，`, "lime"));
				r.push(`但没有适当的训练，这个过程会很缓慢。`);
				r.push(slaveSkillIncrease('vaginal', slave, vaginalTrainingEfficiency));
			} else if (slave.skill.anal < 100) {
				r.push(`${He}已经是熟练的肛门妓女了，`);
				if (slave.anus === 0 && !canDoAnal(slave)) {
					r.push(`尽管 ${his} 的肛门处女膜和贞洁，`);
				} else if (slave.anus === 0) {
					r.push(`尽管仍然还是处女，`);
				} else {
					r.push(`尽管 ${his} 的肛门贞洁，`);
				}
				r.push(`但缺乏实践经验。你训练${him}的基础`);
				if (V.seePee === 1) {
					r.push(`尿液游戏，`);
				}
				r.push(`按摩、宠物玩、针灸玩以及其他许多小众技能。你还会扩展${his}对性爱姿势的知识。${He}学会让${himself}踮起脚尖，以挑战在没有支撑的情况下进行站立式肛交。`);
				r.push(App.UI.DOM.makeElement("span", `${His} 操纵技巧已提升，`, "lime"));
				r.push(`但没有适当的训练，这个过程会很缓慢。`);
				r.push(slaveSkillIncrease('anal', slave, analTrainingEfficiency));
			} else {
				r.push(`${He}已经学会了你能教的一切，如今已是娴熟的`);
				if (slave.skill.vaginal >= 100) {
					r.push(`slut;`);
				} else if (slave.vagina === 0) {
					r.push(`virgin slut;`);
				} else if (slave.dick === 0 && slave.scrotum === 0 && slave.vagina === -1) {
					r.push(`null slave;`);
				} else if (slave.dick > 0 && slave.balls === 0) {
					r.push(`gelded bitch;`);
				} else if (slave.dick > 0 && slave.boobs > 300 && slave.vagina === -1) {
					r.push(`shemale slut;`);
				} else if (slave.chastityVagina) {
					r.push(`妓女，尽管 ${his} 有贞洁带；`);
				} else {
					r.push(`slave;`);
				}
				r.push(App.UI.DOM.makeElement("span", `${his} 分配已默认改为培养虔诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			}
			currentSlaveValue = 0.1;
			slave.training = 0;
			break;
		}
		case "combat training":
			trainingEfficiency = Math.max(1, Math.round((7 + (slave.devotion / 30) + (slave.intelligence / 32) - (isHindered(slave) ? 2 : 0) - Math.floor(slave.health.tired/ 10)) * hindranceMod * nymphoMod));
			r.push(`你专注于将你的战斗技巧传授给${him}。`);
			if (hindranceMod <= .3) {
				r.push(`以你现在的身体状况，根本不可能亲自妥善训练别人，因此你只能依靠理论而非示范。由于缺乏恰当的示范，即便是最基础的技巧，${him} 也需要更长时间才能掌握。`);
			} else if (hindranceMod <= .5) {
				r.push(`由于你的身体状况，你不得不更多依赖理论而非示范，这削弱了训练效果。`);
			} else if (hindranceMod <= .7) {
				r.push(`你的身体老是碍事，很难示范正确的技巧。`);
			} else if (hindranceMod < 1) {
				r.push(`你的身体有时会碍事，迫使你重新考虑究竟该如何以正确的姿势示范技巧。`);
			}
			if (slave.intelligence + slave.intelligenceImplant > 15) {
				r.push(`${His}的智力使${him}能够迅速领会${his}的课程。`);
			} else if (slave.intelligence + slave.intelligenceImplant < -15) {
				r.push(`${His}的愚蠢让${him}缓慢地吸收${his}的课程。`);
			} else {
				r.push(`${He}还算适应你的课程。`);
			}
			if (isHindered(slave)) {
				r.push(`${He} 的身体条件并不适合战斗，这阻碍了${his}的提升`);
			}
			if (slave.health.tired > 30) {
				r.push(`${His}的疲劳减少了${he}可用于训练的时间。`);
			}
			if (nymphoMod < 1) {
				r.push(`像这样的活动绝对得裸着进行，而${his}的景象`);
				if (slave.weight > 160) {
					r.push(`起伏的肉体`);
				} else if (slave.weight > 95) {
					r.push(`柔软的身体`);
				} else if (slave.muscles > 95) {
					r.push(`撕裂的身体`);
				} else if (slave.muscles > 30) {
					r.push(`肌肉发达的身体`);
				} else if (slave.muscles > 5) {
					r.push(`线条分明的身体`);
				} else if (slave.weight > 30) {
					r.push(`柔软的身体`);
				} else {
					r.push(`柔韧的身体`);
				}
				if (slave.weight > 160) {
					r.push(`蹦蹦跳跳`);
				} else {
					r.push(`处于运动中`);
				}
				r.push(`正是你的性欲所渴望的。它确实会削弱你的教学，但当课程以`);
				if (canDoVaginal(slave) && slave.vagina > 0 && (canPenetrate(V.PC) || V.PC.vagina >= 0)) {
					if (canPenetrate(V.PC)) {
						r.push(`一些出汗的性行为。`);
						seX(slave, "vaginal", V.PC, "penetrative");
						tryKnockMeUp(slave, 5, 0, V.PC);
					} else {
						r.push(`一些出汗的摩擦。`);
						seX(slave, "vaginal", V.PC, "vaginal");
						tryKnockMeUp(slave, 3, 0, V.PC);
						tryKnockMeUp(V.PC, 3, 0, slave);
					}
				} else if (canDoAnal(slave) && slave.anus > 0 && canPenetrate(V.PC)) {
					r.push(`一些汗湿的肛门。`);
					seX(slave, "anal", V.PC, "penetrative");
					tryKnockMeUp(slave, 5, 1, V.PC);
				} else if ((V.policies.sexualOpenness === 1 || slave.toyHole === ToyHole.DICK) && (V.PC.dick > 0 || V.PC.vagina >= 0) && ((slave.dick > 0 && slave.chastityPenis === 0) || canDoVaginal(slave)) && V.PC.belly + slave.belly < 5000) {
					r.push(`a sweaty 69.`);
					if (V.PC.dick > 0) {
						seX(V.PC, "penetrative", slave, "oral");
					} else {
						seX(V.PC, "vaginal", slave, "oral");
					}
					if (slave.dick > 0 && slave.chastityPenis === 0) {
						seX(slave, "penetrative", V.PC, "oral");
					} else {
						seX(slave, "vaginal", V.PC, "oral");
					}
				} else if ((V.policies.sexualOpenness === 1 || slave.toyHole === ToyHole.DICK) && (V.PC.vagina > 0 || V.PC.anus > 0) && canPenetrate(slave)) {
					r.push(`你被${his}的阴茎填满。`);
					if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") {
						seX(slave, "penetrative", V.PC, "vaginal");
						tryKnockMeUp(V.PC, 5, 0, slave);
					} else {
						seX(slave, "penetrative", V.PC, "anal");
						tryKnockMeUp(V.PC, 5, 1, slave);
					}
				} else if (V.PC.dick > 0) {
					r.push(`你被人吸吮阴茎。`);
					seX(slave, "oral", V.PC, "penetrative");
				} else if (V.PC.vagina >= 0) {
					r.push(`你被舔舐着。`);
					seX(slave, "oral", V.PC, "vaginal");
				} else {
					r.push(`对${his}汗津津的身体进行彻底猥亵。`);
				}
			}
			r.push(slaveSkillIncrease('combat', slave, trainingEfficiency));
			slave.health.tired = Math.clamp(slave.health.tired + 10, 0, 100);
			if (slave.skill.combat >= V.PC.skill.combat - (130 - (V.PC.intelligence + V.PC.intelligenceImplant))) {
				Math.clamp(slave.skill.combat, 0, V.PC.skill.combat);
				if (slave.skill.combat >= 100) {
					r.push(`${He}已经学会了你所能教给${him}的一切；如果${he}不是对你如此忠诚，你可能会担心自己没有留下对付${him}的优势。`);
				} else {
					r.push(`${He}已经学会了你所能教${him}的一切，但你们俩通过对练也许还能发现更多战斗心得。`);
				}
				r.push(App.UI.DOM.makeElement("span", `${His}的任务已默认转为培养虔诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			}
			currentSlaveValue = 0.1;
			slave.training = 0;
			break;
		case "spar":
			if (nymphoMod < 1) {
				r.push(`你赤身裸体地对练，好尽情欣赏 ${his} 的身姿。`);
				if (slave.weight > 160) {
					r.push(`起伏的肉体`);
				} else if (slave.weight > 95) {
					r.push(`柔软的身体`);
				} else if (slave.muscles > 95) {
					r.push(`撕裂的身体`);
				} else if (slave.muscles > 30) {
					r.push(`肌肉发达的身体`);
				} else if (slave.muscles > 5) {
					r.push(`线条分明的身体`);
				} else if (slave.weight > 30) {
					r.push(`柔软的身体`);
				} else {
					r.push(`柔韧的身体`);
				}
				if (slave.weight > 160) {
					r.push(`战斗时晃来晃去，`);
				} else {
					r.push(`在运动中，`);
				}
				r.push(`很快你的动作带上了性爱的`);
				if (isHorny(slave)) {
					r.push(`轮到你时，却被同样兴奋的奴隶${girl}所匹配。很快，这场会话就退化成只能被描述为“冥想式摔跤”的状态，直到你们两人精疲力尽才结束。你们谁都没有考虑过提高自己的战斗技巧，但你们都发现这场比赛是`);
					r.push(App.UI.DOM.makeElement("span", `相当刺激`, ["hotpink"]));
					r.push(`而且这种事应该再来一次。没过多久，${he} 就向你挑战再进行一场对练，你欣然应允。`);
					SimpleSexAct.Player(slave, 30);
					slave.devotion += 5;
					V.PC.need = 0;
				} else if (slave.skill.combat > 60) {
					r.push(`转身，迫使${him} 迅速把你按倒在地。 ${He}原本以为你会认真对待这件事；为何邀请${him}来磨练${his} 技能，只为借机偷瞄 ${him}? ${He}`);
					r.push(App.UI.DOM.makeElement("span", `结束会面时心怀怨恨`, ["mediumorchid"]));
					r.push(`白白浪费了时间，并固执地拒绝更多挑战。`);
					r.push(App.UI.DOM.makeElement("span", `${His}的指派已默认恢复${his}对你的忠诚。`, ["yellow"]));
					pa.objective = "建立奉献";
					slave.devotion -= 20;
				} else if (slave.energy > 20) {
					r.push(`轮到。${He}不太确定这是哪种性游戏，但很快就进入了状态并配合起来。你们俩都没学到什么新东西，但`);
					r.push(App.UI.DOM.makeElement("span", `${he}玩得很开心`, ["hotpink"]));
					r.push(`正在做这件事。`);
					SimpleSexAct.Player(slave, 3);
					slave.devotion += 2;
				} else {
					r.push(`回合. ${He} 不期待被强奸，而且给 ${him} 一个机会来捍卫 ${himself} 抵抗你`);
					r.push(App.UI.DOM.makeElement("span", `增强${his}的信心。`, ["mediumorchid"]));
					r.push(`${He}瞪着你在地板上喘息的身影看了一会儿`);
					const judgement = overpowerCheck(slave, V.PC);
					if (slave.devotion < -20 && slave.trust > 20 && judgement < 20) {
						r.push(`下流的念头在${his}脑海中闪过。如果${he}趁${He}这般状态占你便宜并被抓到，${He}就麻烦大了，但既然你此刻欲火中烧，${he}说不定还能蒙混过去。${He}向你靠近，`);
						if (canPenetrate(slave)) {
							if (slave.dick === 1) {
								r.push(`令人失望的勃起已准备就绪，`);
							} else if (slave.dick === 2) {
								r.push(`小东西已经准备好了，`);
							} else if (slave.dick === 3) {
								r.push(`手握勃起，`);
							} else if (slave.dick === 4) {
								r.push(`抚摸 ${his} 显著的勃起,`);
							} else if (slave.dick === 5) {
								r.push(`抚摸着一个令人印象深刻的勃起状态，准备就绪`);
							} else if (slave.dick === 6) {
								r.push(`${his} 巨大的勃起渴望着你的孔洞，`);
							} else if (slave.dick === 7) {
								r.push(`${his}巨大、异常勃起的阴茎蓄势待发，准备把你撑到极限，`);
							}
							r.push(`并摆好姿势。`);
						} else if (canDoVaginal(slave)) {
							if (slave.vaginaLube > 1) {
								r.push(`一串阴道分泌物跟随在 ${him} 后面，`);
							} else if (slave.vaginaLube > 0) {
								r.push(`滴着 ${he} 的阴道汁液，`);
							} else {
								r.push(`${his} 干涩的阴道渴望着关注，`);
							}
							r.push(`并将 ${himself} 置于你的脸上方。`);
						} else if (canDoAnal(slave)) {
							r.push(`屁眼因期待而发痒，并把${his}的屁股向你压低。`);
						} else {
							r.push(`由于没有任何释放的途径，把一根手指伸进你嘴里。`);
						}
						r.push(`在${he}更进一步之前，你恢复理智，抓住${him}，迫使${him}与你挣扎。`);
						if (overpowerCheck(slave, V.PC) < random(1, 100)) {
							r.push(`${He} 设法占了上风`);
							if (canPenetrate(slave)) {
								if (V.PC.vagina > 0) {
									r.push(`然后迅速插入了你。抽插了几下，你的性欲就重新占了上风，随着${he}不带套地干你，你也迎着${him}挺动起来。${He}没多少性耐力，也没时间慢慢来，所以${he}以${he}能达到的最快速度把${his}精液灌进你体内，然后趁别人还没注意到这边的情况赶紧离开了。`);
									seX(slave, "penetrative", V.PC, "vaginal");
									tryKnockMeUp(V.PC, 5, 0, slave);
								} else if (V.PC.anus > 0) {
									if (V.PC.vagina === 0) {
										r.push(`并考虑了一下你的处女阴部，但决定不冒险，而是直接把它塞进你的肛门里。`);
									} else {
										r.push(`并迅速将其塞进你的屁股。`);
									}
									r.push(`抽插了几下，你的性欲便重新占了上风，在 ${he} 不戴套地干你时，身体不断迎着 ${him} 挺动。${He} 没什么性耐力，也没时间慢慢来，于是 ${he} 一等到 ${he} 能射，就把 ${his} 的精液灌进你体内，随后赶在其他人察觉之前匆匆离去。`);
									cumTotal = (cumAmount(slave) / 70);
									seX(slave, "penetrative", V.PC, "anal");
									tryKnockMeUp(V.PC, 5, 1, slave);
								} else {
									if (V.PC.vagina === 0 || V.PC.anus === 0) {
										r.push(`在考虑了一会儿你的童贞之后，决定不冒这个险，转而把它塞进你嘴里。`);
									} else {
										r.push(`并迅速将其塞进你的嘴里。`);
									}
									if (canTaste(V.PC)) {
										r.push(`${his}前列腺液的味道让你的性欲飙升`);
									} else if (canSmell(V.PC)) {
										r.push(`${his}的前列腺液和裆部的气味让你的性欲亢进`);
									} else {
										r.push(`嘴里含着阳具状之物，你的性欲便占了上风`);
									}
									r.push(`并且在将${his}的精液射入你的喉咙之后，被困住`);
									if (slave.dick > 5) {
										r.push(`拼命试图将 ${his} 的巨大阴茎从你的喉咙中拉出，以免你在试图从 ${him} 那里吸出更多精液时窒息。`);
									} else if (slave.dick > 2) {
										r.push(`试图把${his}的阴茎从你的喉咙里拉出来，这样${he}就可以在你从${him}体内抽出更多精液之前溜走。`);
									} else {
										r.push(`拼命想把${his}小小的老二从你钳子般的吸力中拔出来，好让${he}溜走。`);
									}
									cumTotal = (cumAmount(slave) / 70);
									seX(slave, "penetrative", V.PC, "oral");
								}
							} else if (canDoVaginal(slave)) {
								r.push(`用 ${his} 阴道把你闷住，强迫你吃出 ${him}。${canSmell(V.PC) ? `The scent of ${his} arousal` : `A little motivation`} 让你再次兴奋起来，你的舌头开始行动。${He} 最终对 ${slave.scrotum > 0 ? "teabagging you" : "humiliating the willing"} 厌倦了，等 ${he} 达到高潮后偷偷离开了`);
								if ((slave.prostate > 0 || cumTotal >= 1) && slave.dick === 0) {
									r.push(`并用 ${isVirile(slave) ? "semen and " : ""} 的性液体彻底淋湿了你。`);
								} else if (slave.balls > 0 && slave.dick === 0) {
									r.push(`并射了一股到你脸上。`);
								} else if (slave.vaginaLube > 0) {
									r.push(`并将女精涂满了你的脸。`);
								} else {
									r.push(`在你的脸上。`);
								}
								seX(slave, "vaginal", V.PC, "oral");
							} else if (canDoAnal(slave)) {
								r.push(`骑上你的脸，强迫你为${him}舔舐阴茎。一点点刺激再次点燃了你的欲望，你的舌头开始疯狂地蠕动。${He}最终厌倦了羞辱这个甘愿服从的奴隶，当明显看出${he}无法从这种屈辱中获得高潮时，悄悄地溜走了。`);
								seX(slave, "anal", V.PC, "oral");
							} else {
								r.push(`迫使你回到地面`);
								if (slave.lactation > 0) {
									r.push(`然后把一颗泌乳的乳头塞进你嘴里。很快你的性欲便驱使你不停吮吸，浑然不觉${him}正玩弄着${himself}享受释放的快感。当${he}觉得你已经喝够了${his}的乳汁，${He}便悄悄溜走。`);
									slave.boobs -= slave.boobsMilk;
									slave.boobsMilk = 0;
									slave.lactationDuration = 2;
								} else {
									r.push(`在将乳头抵在你唇边之前。很快你的欲望让你开始吸吮，完全没注意到 ${him} 正在探索你的身体，同时试图让 ${himself} 情绪高涨。最终 ${he} 只是感到疼痛，所以 ${he} 放弃并偷偷溜走了。`);
								}
							}
							r.push(`你回过神来，对发生过性爱的记忆模糊不清，`);
							if (cumTotal >= 10) {
								r.push(`以及紧实如鼓的腹部，`);
							} else if (cumTotal >= 5) {
								r.push(`还有一个鼓胀、充满液体的肚子，`);
							} else if (cumTotal >= 1.5) {
								r.push(`还有一个鼓胀的肚子，里面有什么在晃荡，`);
							} else if (cumTotal >= .1) {
								r.push(`和一个饱腹的胃，`);
							}
							r.push(`while ${he}`);
							r.push(App.UI.DOM.makeElement("span", `基本上强暴了你却逍遥法外。`, ["mediumaquamarine"]));
							slave.trust += 10;
							V.PC.need -= 5;
						} else {
							r.push(`你成功制伏了${him}，把${him}扔到你身旁的地板上，并按住${him}直到${he}屈服。`);
							r.push(App.UI.DOM.makeElement("span", `${his} 脸上掠过一丝恐惧`, ["gold"]));
							r.push(`当 ${him} 意识到 ${he} 处境有多糟时。${He} 显然需要重新认清 ${his} 的本分，所以`);
							r.push(App.UI.DOM.makeElement("span", `${his}的任务已被调整为严厉摧毁${his}的意志。`, ["yellow"]));
							pa.objective = "严厉打破意志";
							slave.trust -= 20;
						}
					} else if (slave.devotion <= 20 && slave.trust > 20 && judgement < 50) {
						r.push(`在决定给你想要的东西之前。当然，${he}这样做可能会惹上麻烦，但如果${he}狠狠地把你干一次，你因欲望而混乱的头脑可能只会记得性爱。${He}朝你走来，`);
						if (canPenetrate(slave)) {
							if (slave.dick === 1) {
								r.push(`令人失望的勃起已准备就绪，`);
							} else if (slave.dick === 2) {
								r.push(`小东西已经准备好了，`);
							} else if (slave.dick === 3) {
								r.push(`手握勃起，`);
							} else if (slave.dick === 4) {
								r.push(`抚摸 ${his} 显著的勃起,`);
							} else if (slave.dick === 5) {
								r.push(`抚摸着一个令人印象深刻的勃起状态，准备就绪`);
							} else if (slave.dick === 6) {
								r.push(`${his} 巨大的勃起渴望着你的孔洞，`);
							} else if (slave.dick === 7) {
								r.push(`${his}巨大、异常勃起的阴茎蓄势待发，准备把你撑到极限，`);
							}
							r.push(`并摆好姿势。`);
						} else if (canDoVaginal(slave)) {
							if (slave.vaginaLube > 1) {
								r.push(`一串阴道分泌物跟随在 ${him} 后面，`);
							} else if (slave.vaginaLube > 0) {
								r.push(`滴着 ${he} 的阴道汁液，`);
							} else {
								r.push(`${his} 干涩的阴道渴望着关注，`);
							}
							r.push(`并将 ${himself} 置于你的脸上方。`);
						} else if (canDoAnal(slave)) {
							r.push(`肛门因期待而发痒，并把${his}的屁股朝你的脸压下来。`);
						} else {
							r.push(`由于没有任何释放的途径，把一根手指伸进你嘴里。`);
						}
						r.push(`在${he}更进一步之前，你恢复理智，抓住${him}，迫使${him}与你挣扎。`);
						if (overpowerCheck(slave, V.PC) < random(1, 100)) {
							r.push(`${He}设法占了上风，并`);
							if (canPenetrate(slave)) {
								if (V.PC.vagina >= 0) {
									if (V.PC.vagina > 0) {
										r.push(`然后迅速插入你体内。`);
									} else {
										r.push(`然后慢慢将它推入，希望`);
										r.push(App.UI.DOM.makeElement("span", `让你的第一次没那么难忘，`, ["red"]));
										r.push(`为了${his}的缘故。`);
										V.PC.vagina++;
									}
									r.push(`抽插了几下，你的性欲便重新占了上风，随着 ${he} 无套地猛干你，你迎着 ${him} 不断挺动。${He} 的性耐力并不强，但 ${he} 确保花上 ${his} 时间，好提高把你操到神魂颠倒的几率。${He} 还彻彻底底地内射了你，权当额外保险，然后才继续赶 ${his} 的路。`);
									seX(slave, "penetrative", V.PC, "vaginal");
									tryKnockMeUp(V.PC, 15, 0, slave);
								} else if (V.PC.anus >= 0) {
									if (V.PC.anus > 0) {
										r.push(`并迅速将其塞进你的屁股。`);
									} else {
										r.push(`并慢慢开发你的后穴，希望`);
										r.push(App.UI.DOM.makeElement("span", `让你的第一次没那么难忘，`, ["red"]));
										r.push(`会让你记不起这件事。`);
										V.PC.anus++;
									}
									r.push(`几下抽插之后，你的性欲重新占了上风，随着 ${he} 无套干你，你迎着 ${him} 扭动迎合。${He} 的性耐力不算好，但 ${he} 确保花 ${his} 时间，好让自己更有把握把你干得失去理智。${He} 在继续 ${his} 路之前，彻底把精液 ${his} 进你体内。`);
									cumTotal = (cumAmount(slave) / 70);
									if (cumTotal >= 5) {
										r.push(`${He}短暂考虑过试着排空${he}把你变成的精液气球，但认定不值得冒这个额外的风险。`);
									}
									seX(slave, "penetrative", V.PC, "anal");
									tryKnockMeUp(V.PC, 15, 1, slave);
								} else {
									r.push(`并迅速将其塞进你的嘴里。`);
									if (canTaste(V.PC)) {
										r.push(`${his}前列腺液的味道让你的性欲飙升`);
									} else if (canSmell(V.PC)) {
										r.push(`${his}的前列腺液和裆部的气味让你的性欲亢进`);
									} else {
										r.push(`嘴里含着阳具状之物，你的性欲便占了上风`);
									}
									r.push(`并且在将${his}的精液射入你的喉咙之后，被困住`);
									if (slave.dick > 5) {
										r.push(`拼命试图将 ${his} 的疼痛阴茎从你的喉咙中拉出，以免你在试图从 ${him} 那里吸出更多精液时窒息。`);
									} else if (slave.dick > 2) {
										r.push(`试图把${his}那根疼痛的阴茎从你的喉咙里拉出来，这样${he}才能在你从${him}体内抽出更多精液之前逃走。`);
									} else {
										r.push(`拼命想把${his}酸痛的老二从你钳子般的吸力中拔出来，好让${he}脱身。`);
									}
									cumTotal = (cumAmount(slave) / 70);
									if (cumTotal >= 5) {
										r.push(`${He}看着你的肚子因${his}的精液而膨胀得如此之大，希望这不会被追溯到${him}身上。`);
									}
									seX(slave, "penetrative", V.PC, "oral");
								}
							} else if (canDoVaginal(slave)) {
								r.push(`用 ${his} 阴道把你闷住，强迫你吃出 ${him}。${canSmell(V.PC) ? `The scent of ${his} arousal` : `A little motivation`} 让你再次兴奋起来，你的舌头开始行动。${He} 最终对你未经训练的舌头感到厌倦，等 ${he} 达到高潮后离开了`);
								if ((slave.prostate > 0 || cumTotal >= 1) && slave.dick === 0) {
									r.push(`并用 ${isVirile(slave) ? "semen and " : ""} 的性液体彻底淋湿了你。`);
								} else if (slave.balls > 0 && slave.dick === 0) {
									r.push(`并射了一股到你脸上。`);
								} else if (slave.vaginaLube > 0) {
									r.push(`并将女精涂满了你的脸。`);
								} else {
									r.push(`在你的脸上。`);
								}
								seX(slave, "vaginal", V.PC, "oral");
							} else if (canDoAnal(slave)) {
								r.push(`坐到你脸上，逼着你给${him}舔肛。一点小小的刺激让你的性欲再次燃起，你的舌头开始卖力工作。${he}高潮之后，还额外花了点时间确保${his}臀部的味道留在你舌头上，${he}这才继续${his}的路。`);
								seX(slave, "anal", V.PC, "oral");
							} else {
								r.push(`迫使你回到地面`);
								if (slave.lactation > 0) {
									r.push(`然后把一个渗着乳汁的乳头塞进你嘴里。很快你的欲望就让你吮吸起来，浑然不觉${him}正在玩弄你的身体并享受着释放。直到你把${him}的${his}乳汁全部吸干，让${his}的乳头疼得发麻，${He}才离开让你沉沉睡去。`);
									milkTotal = (milkAmount(slave) / 14);
									if (milkTotal >= 5) {
										r.push(`${He}盯着你的肚子被${his}的奶水胀得有多大，希望你会把这当作一段美好时光，而不要想太多。`);
									}
									slave.boobs -= slave.boobsMilk;
									slave.boobsMilk = 0;
									slave.lactationDuration = 2;
								} else {
									r.push(`然后把乳头抵到你的嘴唇上。很快你的欲望就让你吮吸起来，浑然不觉${him}一边玩弄你的身体一边试图让${himself}高潮。最后${he}只是又累又痛，于是${he}放弃了，继续赶${his}的路。`);
								}
							}
							r.push(`你从昏沉中醒来，感到满足，`);
							if (cumTotal + milkTotal >= 10) {
								r.push(`即使你的肚子感觉快要胀破，`);
							} else if (cumTotal + milkTotal >= 5) {
								r.push(`如果从你晃荡的肚子来判断，`);
							} else if (cumTotal + milkTotal >= 1.5) {
								r.push(`如果有点胀胀的，`);
							} else if (cumTotal + milkTotal >= .1) {
								r.push(`并且感到舒适满足，`);
							}
							r.push(`while ${he}`);
							r.push(App.UI.DOM.makeElement("span", `强奸了你却逍遥法外。`, ["mediumaquamarine"]));
							slave.trust += 15;
							V.PC.need -= 5;
						} else {
							r.push(`你成功制伏了${him}，把${him}扔到你身旁的地板上，并按住${him}直到${he}屈服。`);
							r.push(App.UI.DOM.makeElement("span", `${his} 脸上掠过一丝迟疑`, ["gold"]));
							r.push(`当${him}意识到${he}不可能靠${his}的巧舌摆脱这件事时。${He}显然需要重新认清${his}的位置，所以`);
							r.push(App.UI.DOM.makeElement("span", `${his} 的任务已被更正为摧毁 ${his} 的意志。`, ["yellow"]));
							pa.objective = "打破意志";
							slave.trust -= 5;
						}
					} else {
						r.push(`在扶你站起来以便结束这次疗程之前。`);
					}
					slave.devotion -= 5;
				}
			} else if (Math.abs(V.PC.skill.combat - slave.skill.combat) > 30) {
				r.push(`你们之间的技艺差距实在太大，你们的对局不可能不瞬间结束；`);
				r.push(App.UI.DOM.makeElement("span", `${his} 分配已默认改为培养虔诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			} else {
				r.push(`你们互相切磋战斗技巧，力求完善已知的技艺，并发现新的自我提升方法。`);
				if (isHindered(V.PC) && isHindered(slave)) {
					r.push(`你们俩动作都非常笨拙，大部分时间都在摸索如何在身体相互妨碍的情况下勉强搏斗。如果不是你们都认真投入，你们的对练会显得很滑稽。`);
					if (V.PC.skill.combat < 100 && random(1, 200) < Math.max(V.PC.intelligence, 20)) {
						skillgainP = true;
					}
					if (slave.skill.combat < 100 && random(1, 200) < Math.max(slave.intelligence, 20)) {
						skillgainS = true;
					}
				} else if (isHindered(V.PC)) {
					r.push(`你的动作极其笨拙，大部分时间都在学习如何克服身体的阻碍勉强作战，实际上拖了${him}的后腿。${He}尽${he}所能帮你适应，但你们的对练仍然毫无疑问是一边倒。`);
					if (V.PC.skill.combat < 100 && random(1, 200) < Math.max(V.PC.intelligence, 20)) {
						skillgainP = true;
					}
					if (slave.skill.combat < 100 && random(1, 100) < Math.max(slave.intelligence, 20)) {
						skillgainS = true;
					}
				} else if (isHindered(slave)) {
					r.push(`${He} 行动极其笨拙，大部分 ${his} 时间都在学习如何在 ${his} 身体碍手碍脚、不断撞到你、压在你身上、扭动着缠住你的四肢的情况下勉强战斗，实际上拖了你的后腿。你尽其所能帮助你适应，甚至一次次把你按在地上，用身体压住你，让你动弹不得，但你们的对练仍然无疑是一边倒的。`);
					if (V.PC.skill.combat < 100 && random(1, 100) < Math.max(V.PC.intelligence, 20)) {
						skillgainP = true;
					}
					if (slave.skill.combat < 100 && random(1, 200) < Math.max(slave.intelligence, 20)) {
						skillgainS = true;
					}
				} else {
					r.push(`你们的较量很激烈，胜负很容易逆转，但无论输赢，${he}都很有风度。`);
					if (V.PC.skill.combat < 100 && random(1, 100) < Math.max(V.PC.intelligence, 20)) {
						skillgainP = true;
					}
					if (slave.skill.combat < 100 && random(1, 100) < Math.max(slave.intelligence, 20)) {
						skillgainS = true;
					}
				}
				if (slave.skill.combat >= 100 && V.PC.skill.combat >= 100) {
					r.push(`你们俩从对练中都学不到更多东西了，所以现在大多只是打着玩。`);
				} else if (V.PC.skill.combat >= 100) {
					r.push(`对练已经学不到更多东西了，所以你主要专注于提高 ${his} 的技巧。`);
				} else if (slave.skill.combat >= 100) {
					r.push(`${he}从对练中已学不到多少东西，因此${he}主要试着帮你提升技巧。`);
				}
				oldSkill = V.PC.skill.combat;
				if (skillgainP) {
					V.PC.skill.combat++;
					if (oldSkill <= 60 && V.PC.skill.combat > 60) {
						r.push(`你已成为<span class="green">战斗专家。</span>`);
					} else if (oldSkill < 100 && V.PC.skill.combat >= 100) {
						r.push(`你<span class="green">已精通战斗的艺术。</span>`);
					}
				}
				if (skillgainS) {
					r.push(slaveSkillIncrease('combat', slave));
				}
				r.push(`像这样与${him}共度空闲时间`);
				r.push(App.UI.DOM.makeElement("span", `有助于加强${his}与你的羁绊，`, ["hotpink"]));
				r.push(`同时也向${him}证明你是`);
				r.push(App.UI.DOM.makeElement("span", `一个${he}可以信任的人。`, ["mediumaquamarine"]));
				slave.devotion += 4;
				slave.trust += 4;
			}
			currentSlaveValue = 0.1;
			slave.training = 0;
			break;
		case "break will":
			slave.devotion -= 4;
			if (slave.trust > 20) {
				slave.trust -= 15;
			} else {
				slave.trust -= 10;
			}
			if (slave.devotion < -80) {
				r.push(`你把${him}牢牢绑在你的一把特制椅子上`);
				if (!canDoAnal(slave) || (slave.vagina > -1 && !canDoVaginal(slave))) {
					r.push(`办公室里，${his}的孔洞暴露在外、毫无防备。`);
				} else {
					r.push(`office.`);
				}
				r.push(`你这周很忙，有许多商务面试，所以每当面试者令你满意，你就在对方离开时让其使用那个可怜奴隶的身体。椅子经过特殊设计，座椅、靠背和扶手可相对地面垂直旋转，因此可以转动 ${his} 的身体，让 ${his} 任何一个可用的孔穴都便于使用。幸运的是，椅子下方还有一个托盘，用来接住从 ${him} 滴落的大量精液和润滑液，以免弄脏地板。${He} 忍不住`);
				r.push(App.UI.DOM.makeElement("span", `习惯了虐待`, ["gold"]));
				r.push(`尽管 ${his}`);
				r.push(App.UI.DOM.makeElement("span", `怨恨。`, ["mediumorchid"]));
				r.push(VCheck.Both(slave, 10, 5));
			} else if (slave.devotion < -60 && slave.anus !== 0) {
				r.push(`${slave.slaveName}实在太过狂野，必须采取严厉措施。所以，${he}被`);
				if (!canDoAnal(slave) || (slave.vagina > -1 && !canDoVaginal(slave))) {
					r.push(`被剥去${his}的贞操保护，并且`);
				}
				r.push(`${him}挣扎尖叫着被强行套上一件乳胶服，这件乳胶服让${him}完全看不见、听不见，也无法动弹。如此穿戴后，除了无尽的乳胶黑暗之外，${he}唯一还能感受到任何感觉的部位就是${his}`);
				if (slave.dick !== 0 && slave.vagina !== -1) {
					r.push(`宝贝，和阴茎`);
				} else if (slave.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`pussy`);
				}
				r.push(`以及后门。对 ${him} 来说，时间变成了一种没有特征的、折磨人的无聊，只有偶尔的强奸才能打破这种无聊。最终，${he} 变得如此`);
				r.push(App.UI.DOM.makeElement("span", `绝望`, ["mediumorchid"]));
				r.push(`盼着有什么东西、随便什么来打破这种单调，${he}开始期待下一次阴茎将`);
				r.push(App.UI.DOM.makeElement("span", `强迫`, ["gold"]));
				r.push(`探入${him}。`);
				r.push(VCheck.Both(slave, 6, 3));
			} else if (slave.devotion < -50 && slave.hStyle !== "shaved" && random(1, 100) > 90) {
				r.push(`${slave.slaveName}需要被挫挫锐气。幸运的是，你正好知道该怎么做。你把${him}带进浴室，在浴缸里放了一把椅子，把${him}牢牢绑在椅子上。${He}倒不太惊慌——${he}大概以为是在流水下被口交之类的——但${he}开始哭了起来，当${he}`);
				if (canHear(slave)) {
					r.push(`听到你打开`);
				} else if (canSee(slave)) {
					r.push(`看到你拿出`);
				} else {
					r.push(`感受到……的清凉触感`);
				}
				r.push(`一个电动剃须刀。${He} 沉浸于 ${his}头发，每次机会都炫耀它${he} gets; 在黯淡的奴隶世界里，这是有价值的东西，而且 ${he} 哭泣着看着你把它剃掉 ${him}. 之后， ${he} 咳嗽和`);
				r.push(App.UI.DOM.makeElement("span", `恐惧地看着你`, ["gold"]));
				r.push(`and`);
				r.push(App.UI.DOM.makeElement("span", `不快`, ["mediumorchid"]));
				r.push(`当你抚摸 ${his} 刚剃光的光头时。当然，如果你觉得 ${he} 已经配得上让 ${his} 重新长出头发，随时可以去找身体改造工作室。`);
				slave.hStyle = "shaved";
				slave.hLength = 0;
			} else if (canDoAnal(slave) && (random(1, 100) < 10)) {
				r.push(`有时候，不需要耍小聪明。${he} 第一次得知你决定本周训练 ${him}，是在 ${he} 半夜突然醒来，感到一阵灼烧感，那是一个`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`被塞进${his}的屁股里。${he}不知道发生了什么，挣扎着，但因为${he}已经躺在${his}的床上，你只是压在${him}身上，把${his}扭动的身体按进床单里，同时鸡奸${him}。接下来的一周里，${he}发现${himself}被抓住并被操。${He}忍不住`);
				r.push(App.UI.DOM.makeElement("span", `习惯了虐待`, ["gold"]));
				r.push(`尽管 ${his}`);
				r.push(App.UI.DOM.makeElement("span", `怨恨。`, ["mediumorchid"]));
				r.push(VCheck.Anal(slave, 6));
			} else if (canDoVaginal(slave) && (random(1, 100) < 10)) {
				r.push(`有时候，不需要耍小聪明。${he} 第一次得知你决定本周训练 ${him}，是在 ${he} 半夜突然醒来，感到被填满的感觉，那是一个`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`被塞进${his}的阴道里。${he}不知道发生了什么，挣扎着，但因为${he}已经躺在${his}的床上，你只是压在${him}身上，把${his}扭动的身体按进床单里，同时强奸${him}。接下来的一周里，${he}发现${himself}被抓住并被操。${He}忍不住`);
				r.push(App.UI.DOM.makeElement("span", `习惯了虐待`, ["gold"]));
				r.push(`尽管 ${his}`);
				r.push(App.UI.DOM.makeElement("span", `怨恨。`, ["mediumorchid"]));
				r.push(VCheck.Vaginal(slave, 6));
			} else {
				r.push(`只要${he}能，${slave.slaveName}就会剧烈反抗你。这是不能允许的，因此在一次特别严重的肢体反抗之后，你决定采用一种古老的方法：在不损伤身体的情况下摧毁心智。你把${him}固定在木板上，用湿布轻轻擦拭${his}的脸。${He}轻蔑地吐了口唾沫，却在你将木板放低，使${his}的双脚高于${his}的头部时吃了一惊。你把布绑在${his}脸上。一股细水流浇在布上，会带来全部的感觉，却完全没有缓慢溺水而死的真实。水刑对套取情报没多大用处，但很适合用于`);
				r.push(App.UI.DOM.makeElement("span", `奴隶驯化。`, ["gold"]));
			}
			if (V.PC.skill.slaving >= 100) {
				r.push(`你的`);
				r.push(App.UI.DOM.makeElement("span", `奴隶驯化经验`, ["skill", "player"]));
				r.push(`允许你应用`);
				r.push(App.UI.DOM.makeElement("span", `精细校准的`, ["gold"]));
				r.push(`心理压力。`);
				slave.trust -= 2;
			}
			if (slave.trust < -20 && slave.fetishKnown === 0) {
				r.push(`${He} 现在已被彻底驯服；`);
				r.push(App.UI.DOM.makeElement("span", `${his}的训练安排已默认转为探索${his}的性取向。`, ["yellow"]));
				pa.objective = "探索性取向";
			} else if (slave.trust < -20) {
				r.push(`${He} 现在已被彻底驯服；`);
				r.push(App.UI.DOM.makeElement("span", `${his}的训练任务已默认改为培养忠诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			} else if (slave.devotion > 20 && slave.fetishKnown === 0) {
				r.push(`${He} 现在顺从且专注；`);
				r.push(App.UI.DOM.makeElement("span", `${his}的训练安排已默认转为探索${his}的性取向。`, ["yellow"]));
				pa.objective = "探索性取向";
			} else if (slave.devotion > 20) {
				r.push(`${He} 现在顺从且专注；`);
				r.push(App.UI.DOM.makeElement("span", `${his}的训练任务已默认改为培养忠诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			}
			currentSlaveValue = 0.7;
			slave.training = 0;
			break;
		case "harshly break will":
			slave.devotion -= 5;
			slave.trust -= 10;
			healthDamage(slave, 1);
			if (slave.fetish === Fetish.MINDBROKEN) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`${slave.slaveName}的精神已经崩溃。${He}只是一个无聊的奴隶，尽管${his}的身体仍会偶尔对剧烈的疼痛做出反应。无论你尝试什么，都无法真正触及${his}那被摧毁的灵魂。痛苦确实`);
				r.push(App.UI.DOM.makeElement("span", `影响${his}的健康，使${him}留下${slave.minorInjury}。`, ["health", "dec"]));
			} else if (slave.devotion < -90) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`古老的传统不应被遗忘。鞭刑是人类已知最古老的驯奴工具，对于没有好好服从${womenP}的奴隶${girl}，理应如此。整整一周里，只要${slave.slaveName}不服从你，或者你一时兴起，就把${him}牢牢捆住，毫不留情地鞭打${him}。你使用柔软的皮革器具，事后给予医疗护理，因此不会留下永久疤痕，但`);
				r.push(App.UI.DOM.makeElement("span", `${his} 的健康受到影响，殴打给 ${him} 留下了 ${slave.minorInjury}。`, ["health", "dec"]));
				r.push(`${He} 遭受`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从。`, ["gold"]));
			} else if (slave.devotion < -50 && canDoAnal(slave)) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`${slave.slaveName}愿意为了保护${himself}免受性侵犯而进行身体反抗。把${him}的这种反叛训练掉，是一种不错的性爱调剂。整整一周里，只要${he}犯下一点小错，你就把${him}打到身体屈服的状态，然后鸡奸${him}。这通常需要长时间殴打使${him}安静下来，再按住${him}，好让${his}的挣扎不会使你的`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`来自 ${his} 令人愉悦地抽搐的肛门。${He} 正承受着`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但极度的压力`);
				r.push(App.UI.DOM.makeElement("span", `影响${his}的健康，使${him}留下${slave.minorInjury}。`, ["health", "dec"]));
				r.push(VCheck.Anal(slave, 6));
			} else if (slave.scrotum > 0) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`${slave.slaveName} 有着无可辩驳、显而易见的严厉调教目标。每当 ${he} 有最细微的不足，你就以某种方式束缚 ${him}，让 ${his}`);
				if (slave.dick) {
					r.push(`阴茎和`);
				}
				r.push(`睾丸无助地悬垂着，而${he}无法移动来躲避打击。然后你尽情发挥创意，对${his}施加夹子、重物和简单的殴打`);
				if (slave.dick) {
					r.push(`成员和`);
				}
				r.push(`麻袋，同时彻底殴打${him}的其余部分。${He}被迫遭受`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但殴打`);
				r.push(App.UI.DOM.makeElement("span", `影响${his}的健康，使${him}留下${slave.minorInjury}。`, ["health", "dec"]));
			} else if (slave.dick > 0) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`${slave.slaveName}有一个无法防御的明显目标可供严厉驯服。只要${he}有最微小的失误，你就把${him}捆绑起来，使${his}的鸡巴无助地悬垂着，而${he}无法移动来躲避打击。然后你尽情发挥创意，对${his}的器官施加夹子、重物和简单的殴打，同时彻底殴打${him}的其余部位。${He}遭受`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但殴打`);
				r.push(App.UI.DOM.makeElement("span", `影响${his}的健康，使${him}留下${slave.minorInjury}。`, ["health", "dec"]));
			} else if (slave.clit > 0) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`${slave.slaveName}有一个无从防护的、明显的残酷调教目标。每当${he}有一丁点做得不够好，你就把${him}绑起来，让${his}异常巨大的阴蒂暴露在外、毫无防备，而${he}无法移动来躲避打击。然后你尽情发挥创意，把夹子、重物和简单的拍打施加到${his}的阴部上，同时彻底殴打${him}的其余部分。${He}被迫承受`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但殴打`);
				r.push(App.UI.DOM.makeElement("span", `影响${his}的健康，使${him}留下${slave.minorInjury}。`, ["health", "dec"]));
			} else if (slave.nipples === NippleShape.HUGE) {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`${slave.slaveName}的乳头渴求惩罚。每当${he}有一丁点做得不够好，你就把${him}绑起来，让双乳悬垂，${his}的乳头自由暴露、任你处置，而${he}只能勉强移动，导致${his}的乳房在${he}因疼痛而畏缩时淫靡地晃动。然后你尽情发挥创意，把夹子、重物和简单的虐待施加到${his}的乳头上，同时彻底殴打${him}的其余部分。${He}被迫承受`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但殴打`);
				r.push(App.UI.DOM.makeElement("span", `影响${his}的健康，使${him}留下${slave.minorInjury}。`, ["health", "dec"]));
			} else if (slave.anus > 0 && canDoAnal(slave)) {
				r.push(`你把${slave.slaveName}绑好，让一个尺寸大得令人不适的假阳具的头部刚好抵进${his}的肛门。这个布置给${him}一个选择：${he}要么站着，只让前端顶在${his}的臀部，要么${he}可以把${his}的重量从${his}的双腿上移开，让一根巨大的阳具捅进屁股。你就这样让${him}保持数小时之久。起初${he}一直试图站着。然后，${he}试着短时间靠在上面休息，但意识到这种上下起伏实际上只会导致${him}鸡奸${himself}。最后，${he}变得如此`);
				r.push(App.UI.DOM.makeElement("span", `疲惫而麻木`, ["red"]));
				r.push(`那个 ${he} 接受将 dildo 插入肛门，然后坐下来。${He} 被迫`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但极度的压力`);
				r.push(App.UI.DOM.makeElement("span", `影响 ${his} 的健康。`, ["health", "dec"]));
				slave.health.tired = Math.clamp(slave.health.tired + 20, 0, 1000);
			} else {
				slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
				r.push(`这周你第一次强迫${slave.slaveName}取悦你时，${he}若认为性虐待就是${his}的判决，也是情有可原的。到周末时，${he}只记得害怕被强奸是一种美梦。这种变化要归因于你的计划：粗暴地使用${him}，只要${he}表现出任何睡意。你偶尔用短暂的小睡奖励${him}，但${he}正慢慢被削弱到一种几乎失去知觉的状态，`);
				r.push(App.UI.DOM.makeElement("span", `痛苦的疲劳。`, ["red"]));
				r.push(`${He} 遭受`);
				r.push(App.UI.DOM.makeElement("span", `巨大的精神压力`, ["mediumorchid"]));
				r.push(App.UI.DOM.makeElement("span", `赞成服从，`, ["gold"]));
				r.push(`但极度的压力和粗暴的对待`);
				r.push(App.UI.DOM.makeElement("span", `影响 ${his} 的健康，并给 ${him} 留下一个 ${slave.minorInjury}。`, ["health", "dec"]));
				if (slave.health.tired < 120) {
					slave.health.tired = 120;
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				seed = random(1, 100);
				if (seed > 90) {
					r.push(`这种虐待已经击碎了${his}本已脆弱的自我；`);
					r.push(App.UI.DOM.makeElement("span", `${his} 的精神已经崩溃。`, ["red"]));
					applyMindbroken(slave);
				} else if (seed > 80 && slave.behavioralFlaw !== BehavioralFlaw.HATESMEN && slave.behavioralFlaw !== BehavioralFlaw.HATESWOMEN) {
					r.push(`这种虐待已关联`);
					if (V.PC.dick !== 0) {
						r.push(`鸡鸡和阳刚之气，带着${his}心中的痛苦；`);
						r.push(App.UI.DOM.makeElement("span", `${he} 现在本能地憎恨男人。`, ["red"]));
						slave.behavioralFlaw = BehavioralFlaw.HATESMEN;
					} else {
						r.push(`懦弱和女性气质伴随着${his}内心的痛苦;`);
						r.push(App.UI.DOM.makeElement("span", `${he} 现在本能地憎恨女人。`, ["red"]));
						slave.behavioralFlaw = BehavioralFlaw.HATESWOMEN;
					}
				} else if (seed > 70 && slave.behavioralFlaw !== BehavioralFlaw.ODD) {
					r.push(`这种虐待让${him}有了一些改变；`);
					r.push(App.UI.DOM.makeElement("span", `${he}开始举止怪异。`, ["red"]));
					slave.behavioralFlaw = BehavioralFlaw.ODD;
				}
			}
			r.push(`一周的痛苦`);
			if (slave.trust > 20) {
				r.push(App.UI.DOM.makeElement("span", `降低 ${his} 的信任`, ["gold"]));
				r.push(`在你身上。`);
				slave.trust -= 10;
			} else {
				r.push(App.UI.DOM.makeElement("span", `助长 ${his} 的恐惧`, ["gold"]));
				r.push(`对你。`);
				slave.trust -= 10;
			}
			if (V.PC.skill.slaving >= 100) {
				r.push(`你的`);
				r.push(App.UI.DOM.makeElement("span", `奴隶驯化经验`, ["skill", "player"]));
				r.push(`允许你应用`);
				r.push(App.UI.DOM.makeElement("span", `极致的痛苦`, ["gold"]));
				r.push(`而伤害没有任何增加。`);
				slave.trust -= 5;
			}
			if (slave.trust < -20) {
				r.push(`${He} 现在已被彻底驯服；`);
				r.push(App.UI.DOM.makeElement("span", `${his}的训练任务已默认改为培养忠诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			} else if (slave.devotion > 20) {
				r.push(`${He} 现在顺从且专注；`);
				r.push(App.UI.DOM.makeElement("span", `${his}的训练任务已默认改为培养忠诚。`, ["yellow"]));
				pa.objective = "建立奉献";
			}
			currentSlaveValue = 1.4;
			slave.training = 0;
			break;
		case "torture": {
			let FSApproves = 0;
			// Effectively sacrifices a slave's health to terrify your penthouse slaves. Does not affect deaf slaves. Mute slaves give no benefit.
			r.push(`当你积攒了精力时，你会殴打 ${him}. 当你感到无聊时，你会抽打 ${him}. 如果你甚至看到 ${him} 因疲惫或疼痛而昏厥时，你会电击 ${him} 回到清醒状态。如果 ${he} 不在绝望中呻吟，那'就是你所需的全部理由来使 ${him} 流血。`);
			if (V.PC.energy > 20) {
				r.push(`作为额外的羞辱，你选择粗暴地强暴 ${him} 一整天；有些出其不意，有些则刻意拖长，好让对即将到来之事的恐惧加以补足 ${his} 痛苦。`);
			}
			r.push(`你对${him}毫不留情`);
			r.push(App.UI.DOM.makeElement("span", `痛苦；`, ["mediumorchid"]));
			r.push(`在你身边度过的每一秒，都是度过的一秒`);
			r.push(App.UI.DOM.makeElement("span", `恐惧`, ["gold"]));
			r.push(`你的下一次攻击。`);
			if (App.EndWeek.saVars.slaveTortured === "broken") {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					r.push(`你迫不及待想听到 ${him} 正确地在下周尖叫现在 ${he}'恢复了${his}意识。你不禁想知道${he}还能持续多久'll manage to keep them for.`);
				} else {
					r.push(`这是很好的减压方式，但因为 ${he} 对其毫无反应，你很快就感到无聊了。`);
					if (slave.kindness) {
						slave.kindness = 0;
					}
				}
			} else if (App.EndWeek.saVars.slaveTortured === "mute") {
				r.push(`这是很好的压力释放，但由于${he}是哑巴，无法痛苦地叫喊，这实际上只会降低${his}的转售价值。`);
			} else if (App.EndWeek.saVars.slaveTortured === "self hating") {
				r.push(`关于${he}`);
				r.push(App.UI.DOM.makeElement("span", `享受并鼓励此举`, ["hotpink"]));
				r.push(`有些诡异，让乐趣打了些折扣`);
				slave.devotion += 5;
				slave.trust -= 1;
			} else if (App.EndWeek.saVars.slaveTortured === "fetish") {
				if (slave.fetish !== Fetish.MASOCHIST) {
					r.push(`看来你已经把受虐的毛病从 ${him}. 也许下周 ${his} 惨叫声会更真实。`);
				} else {
					r.push(`不幸的是， ${he} 对此有点过于享受了，所以回荡在顶层公寓走廊里的只有`);
					r.push(App.UI.DOM.makeElement("span", `愉悦的尖叫，`, ["hotpink"]));
					r.push(`而这并不算太反常。`);
					if (slave.fetishStrength > random(80, 180)) {
						r.push(`在你不断的折磨下， ${his} 受虐倾向加深，转变为对……的性愉悦欣赏 ${his} 作为人肉沙包的生活。<span class="paraphilia gain">${He}'s 已陷入真正的自我厌恶。</span>`);
						FSApproves = 1;
						slave.sexualFlaw = SexualFlaw.SELFHATING;
						slave.fetishStrength = 100;
					}
					slave.devotion += 3;
					slave.trust -= 5;
				}
			} else if (App.EndWeek.saVars.slaveTortured === "love") {
				r.push(`令人不快的哭喊声来自一个 ${girl} 被背叛者尤其令人痛心，应有助于让你的其他奴隶感到不安。`);
			} else {
				r.push(`${His} 痛苦的哭喊声日夜回荡在顶层公寓的走廊里，应能提醒你的其他奴隶你能做出什么事来。`);
				if (slave.devotion + slave.trust < -195) {
					r.push(`${He}陷入绝望如此之深，以至于 ${he}完全失去了反应能力。无论你尝试什么，似乎都无法从 ${him}那里引出任何多于身体反射的回应；看起来<span class="mindbreak">${his} 精神崩溃</span>之前 ${his}身体之前就已经崩溃了。`);
					applyMindbroken(slave);
				} else if (slave.fetish === Fetish.MASOCHIST) {
					r.push(`你不禁觉得${he}开始享受这个了。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN && slave.fetish !== Fetish.MASOCHIST) {
				slave.trust -= 30;
				slave.devotion -= 30;
			}
			healthDamage(slave, 50);
			if (V.PC.energy > 20) {
				SimpleSexAct.Player(slave, Math.max(Math.round(V.PC.need / 10), 1)); // review with .need
				V.PC.need = 0;
			}
			slave.minorInjury = either("黑眼圈", "bruise", "嘴唇裂开");
			// App.Medicine.Modification.addScourged(slave); Needs improvement first.
			r.push(`${He}彻底结束${his}周`);
			r.push(App.UI.DOM.makeElement("span", `被殴打`, ["health", "dec"]));
			r.push(`and`);
			r.push(App.UI.DOM.makeElement("span", `精疲力竭。`, ["red"]));
			if (slave.health.tired < 120) {
				slave.health.tired = 120;
			}
			if (slave.pregKnown === 1 && slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`你小心地避免伤害 ${his} 怀孕，但 ${he} 不需要知道那个。如果你真的想以这种方式堕掉它，你'd make more a show of it to ${him}.`);
			}
			if (FSApproves) {
				if (FutureSocieties.isActive('FSHedonisticDecadence')) {
					r.push(`沉溺于 ${his} 痴迷直到 ${he} 变得痴迷于此，助长享乐主义，并且 <span class="reputation inc">bolsters your reputation.</span>`);
					FutureSocieties.Change("Hedonistic", 2);
				}
			}
			break;
		}
		case "ravish": { // make sure these clear the slave's .need and make sure anaphrodisiacs can be used in place of this!
			const tinyDick = canAchieveErection(V.PC) && (V.PC.dick === 1 || (V.PC.dick < 3 && V.PC.physicalAge > 12) || (slave.sexualQuirk === SexualQuirk.SIZEQUEEN && V.PC.dick < 4));
			const holeCheck = canDoVaginal(slave) ? "vaginal" : "anal";
			let bigDick = canAchieveErection(V.PC) && (V.PC.dick > 5 || V.PC.dick - (holeCheck === "vaginal" ? slave.vagina : slave.anus) > 3 || (slave.physicalAge <= 12 && V.PC.dick > 2));
			if (canAchieveErection(V.PC) && !canPenetrate(V.PC)) {
				r.push(`你花了大半个星期试图想出一个办法，把你的鸡巴与 ${his} ${holeCheck === "vaginal" ? "genitals" : "rear"} 同时尽可能从中榨取快感 ${him} 尽可能地。最终，这些冲动再也无法被忽视；你的阴茎将不得不进入 ${him} 无论哪种方式。当你将你那非人类的勃起对准 ${his} ${holeCheck === "vaginal" ? "vagina" : "anus"} 变得无比清楚地表明，你并不'不会那么容易塞进去，但那's not going to stop you; 你需要干，而且现在就要！ ${He} 在 ${slave.fetish === Fetish.MASOCHIST && slave.devotion > 20 ? "anticipation" : "fear"} 中猛烈地插入 ${him} 中，直到无法再深入，然后开始剧烈地抽插，这种紧致感很快让你达到了高潮。在高潮过后的一刻清醒中，你意识到你已经`);
				if (V.seeExtreme) {
					r.push(App.UI.DOM.makeElement("span", `将 ${his} 的 ${holeCheck === "vaginal" ? "pussy" : "asshole"} 彻底撕裂`, ["health", "dec"]));
					r.push(`而失血正迅速夺走 ${him}.`);
				} else {
					r.push(App.UI.DOM.makeElement("span", `严重受伤`, ["health", "dec"]));
					r.push(`${him}.`);
				}
				r.push(`你按捺住再来一轮的冲动，急忙 ${him} 赶往自动手术室，试图把一切归回原位。`);
				healthDamage(slave, 70);
				if (slave.fetish === Fetish.MASOCHIST && slave.devotion > 20) {
					slave.trust -= 10;
					slave.devotion += 2;
					r.push(`当 ${he} 醒来了， ${he}'s`);
					r.push(App.UI.DOM.makeElement("span", `明显心烦意乱`, ["trust", "dec"]));
					r.push(`从这场磨难中，但总体上似乎`);
					r.push(App.UI.DOM.makeElement("span", `觉得性爱妙不可言。`, ["devotion", "inc"]));
				} else if (slave.fetish !== Fetish.MINDBROKEN) {
					slave.trust -= 40;
					slave.devotion -= 20;
					r.push(`当 ${he} 醒来了， ${he}'s`);
					r.push(App.UI.DOM.makeElement("span", `完全吓坏了`, ["trust", "dec"]));
					r.push(`关于你和你那话儿，还有`);
					r.push(App.UI.DOM.makeElement("span", `被残酷地提醒`, ["devotion", "dec"]));
					r.push(`那 ${he} 终究只是一个性玩具，用坏了就扔掉。`);
				}
				seX(slave, holeCheck, V.PC, "penetrative");
				r.push(`不用说，已经没剩下多少 ${his}`);
				if (holeCheck === "vaginal") {
					if (slave.vagina === 0) {
						r.push(App.UI.DOM.makeElement("span", `曾经是处女的穴。`, ["virginity", "loss"]));
						slave.vagina = 6;
					} else if (slave.vagina < 6) {
						r.push(`除了`);
						r.push(App.UI.DOM.makeElement("span", `洞穴式开凿`, ["change", "negative"]));
						r.push(`你留下的。`);
						slave.vagina = 6;
					} else {
						r.push(`，但你不能说一开始就有。至少你可以确定 ${he} 在 ${him}, 这本身就是一项成就。`);
					}
				} else if (holeCheck === "anal") {
					if (slave.anus === 0) {
						r.push(App.UI.DOM.makeElement("span", `曾经是处女的穴。`, ["virginity", "loss"]));
						slave.anus = 4; // 6 -> 4, TODO: Expand "肛门尺寸" to account for values above 4
					} else {
						r.push(`除了的直肠`);
						r.push(App.UI.DOM.makeElement("span", `洞穴式开凿`, ["change", "negative"]));
						r.push(`你留下的。`);
						slave.anus = 4; // 6 -> 4, TODO: Expand "肛门尺寸" to account for values above 4
					}
				}
				// Attempt to scramble fetus
				if (V.dangerousPregnancy === 1 && !isInLabor(slave) && slave.pregAdaptation < 500 && slave.broodmother < 1 && slave.preg > slave.pregData.normalBirth / 2 && slave.geneMods.progenitor !== 1) {
					let aborted = false;
					if (slave.preg >= slave.pregData.normalBirth / 1.33) {
						startLabor(slave);
					} else if (slave.preg > slave.pregData.normalBirth / 1.81) {
						slave.prematureBirth = 1;
						startLabor(slave);
					} else if (slave.fetish === Fetish.MASOCHIST && slave.devotion > 20) {
						r.push(`你对${his}生殖器官造成的破坏，毫不意外地`);
						r.push(App.UI.DOM.makeElement("span", `导致${him}流产，`, ["miscarriage"]));
						r.push(`内部感受到了你，但似乎 ${he} 你踏入的那一刻便接受了这一必然 ${him}.`);
						aborted = true;
					} else if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`你对${his}生殖器官造成的破坏，毫不意外地`);
						r.push(App.UI.DOM.makeElement("span", `导致${him}流产，`, ["miscarriage"]));
						r.push(`但 ${his} 残破的心智在诸多损伤之中未能察觉这一点。`);
						aborted = true;
					} else {
						r.push(`你对${his}生殖器官造成的破坏，毫不意外地`);
						r.push(App.UI.DOM.makeElement("span", `导致${him}流产。`, ["miscarriage"]));
						if (slave.sexualFlaw === SexualFlaw.BREEDER) {
							r.push(`${He} is`);
							r.push(App.UI.DOM.makeElement("span", `充满了狂暴的、吞噬一切的仇恨`, ["devotion", "dec"]));
							r.push(`对你做这件事${him}。`);
							if (slave.pregType > 4) {
								r.push(`一次性失去如此多的孩子`);
								r.push(App.UI.DOM.makeElement("span", `彻底击垮了这位悲痛欲绝的配种者的心智。`, ["mindbreak"]));
								applyMindbroken(slave);
							} else {
								r.push(`${He}不在乎${his}的行为会招致什么惩罚。`);
								slave.devotion -= 25 * slave.pregType;
							}
						} else {
							r.push(`添加额外的`);
							r.push(App.UI.DOM.makeElement("span", `侮辱`, ["devotion", "dec"]));
							r.push(`对${his}的伤害。`);
							slave.devotion -= 10;
						}
						aborted = true;
					}
					if (aborted) {
						slave.preg = 0;
						if (rulesDemandContraceptives(slave, V.defaultRules)) {
							slave.contraceptives = 1;
						}
						TerminatePregnancy(slave);
						actX(slave, "abortions");
						if (slave.abortionTat > -1) {
							slave.abortionTat++;
							r.push(`孩子的临时纹身已被替换为 ${his} ${ordinalSuffix(slave.abortionTat)} 已经被划掉了婴儿。`);
							cashX(forceNeg(V.modCost), "slaveMod", slave);
						}
					}
				}
			} else {
				r.push(`你最近积压了太多性冲动，常常需要一个宣泄口来控制欲望、保持头脑清醒。`);
				if (canPenetrate(V.PC)) {
					r.push(`你那坚硬如石的勃起如此渴望 ${his} ${holeCheck === "vaginal" ? "pussy" : "ass"} 以至于你顾不上前戏就直接插了进去。`);
				} else if (V.PC.clit >= 3) {
					r.push(`你的阴蒂又大又敏感，成了绝佳的工具，可以来回抽插 ${his} ${holeCheck === "vaginal" ? "pussy" : "ass"} 直到快感让你的身体变得麻木。`);
				} else if (V.PC.vagina === 0) {
					r.push(`你不在乎它`);
					r.push(App.UI.DOM.makeElement("span", `弄破了你的处女膜，毁了你的童贞,`, ["virginity", "loss"]));
					r.push(`你需要被双头假阳具插入带来的刺激，一边操着 ${his} ${holeCheck === "vaginal" ? "pussy" : "ass"}使用它。`);
					V.PC.vagina++;
				} else {
					r.push(`一个简单的假阳具不够；你需要被一根双头假阳具插入带来的刺激，一边操着 ${his} ${holeCheck === "vaginal" ? "pussy" : "ass"}以满足你的需求。`);
				}
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`至少你是在追求数量而非质量，因为那个心智被摧毁的 ${V.PC.balls > 0 ? "cumdump" : "slut"} 在床上几乎派不上用场。`);
				} else if (slave.energy < 20) {
					r.push(`自从 ${he} 性冷淡，这样的存在不过是`);
					r.push(App.UI.DOM.makeElement("span", `折磨`, ["devotion", "dec"]));
					r.push(`to ${him}.`);
					if (bigDick) {
						r.push(`随着 ${he}承受你阴茎扭曲 ${his}的身体屈从于你的欲望， ${he}无法摆脱`);
						r.push(App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]));
						r.push(`那 ${he}'对你来说不过是个用完即弃的性玩具。`);
						slave.devotion -= 10;
						slave.trust -= 10;
					} else {
						r.push(`${He} is`);
						r.push(App.UI.DOM.makeElement("span", `惊恐`, ["trust", "dec"]));
						r.push(`那 ${he}'终将沦落到不过是个用完即弃的性玩具的地步。`);
						slave.devotion -= 8;
						slave.trust -= 8;
					}
				} else if (slave.devotion < -20 && slave.trust < -20) {
					if (bigDick) {
						r.push(`被如此硕大的阳具彻底支配，要求 ${his}`);
						r.push(App.UI.DOM.makeElement("span", `顺从你，`, ["devotion", "inc"]));
						r.push(`但也强化了`);
						r.push(App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]));
						r.push(`这就是全部的人生，而且将永远如此，对于 ${him}.`);
						slave.devotion += 1;
						slave.trust -= 8;
					} else {
						r.push(`被连环强奸是一种`);
						r.push(App.UI.DOM.makeElement("span", `可怕的经历`, ["devotion", "dec"]));
						r.push(`并用于确认${his}`);
						r.push(App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]));
						r.push(`身为奴隶意味着什么。`);
						slave.devotion -= 8;
						slave.trust -= 8;
					}
				} else if (slave.energy > 95) {
					r.push(`${He}'s像你一样性欲旺盛，而且自然`);
					r.push(App.UI.DOM.makeElement("span", `更加亲近`, ["devotion", "inc"]));
					r.push(`对任何能跟得上的人 ${his}的性欲； ${he}明白这一点${he}可以`);
					r.push(App.UI.DOM.makeElement("span", `对你的信任`, ["trust", "inc"]));
					r.push(`以满足 ${his} 需求，哪怕只是为了你自己。`);
					slave.energy = Math.clamp(slave.energy + 1, 0, 100);
					slave.devotion += 6;
					slave.trust += 6;
				} else if (slave.devotion > 20) {
					if (slave.energy > 60) {
						r.push(`虽然这可能比……更频繁一些 ${he}'d like, ${he} is`);
						r.push(App.UI.DOM.makeElement("span", `开心`, ["devotion", "inc"]));
						r.push(`你觉得${him}有用，而且`);
						r.push(App.UI.DOM.makeElement("span", `满意`, ["trust", "inc"]));
						r.push(`看到你愿意坚持到 ${he}也会感到满意。经常被fuck`);
						r.push(App.UI.DOM.makeElement("span", `增强${his}本就健康的性欲`, ["libido", "inc"]));
						r.push(`as ${his} 身体逐渐习惯了这不停歇的性爱。`);
						slave.energy = Math.clamp(slave.energy + 2, 0, 100);
						slave.devotion += 3;
						slave.trust += 5;
					} else if (tinyDick) {
						r.push(`而 ${he} is`);
						r.push(App.UI.DOM.makeElement("span", `满意`, ["devotion", "inc"]));
						r.push(`为了对你有用，${he}情不自禁地`);
						r.push(App.UI.DOM.makeElement("span", `觉得你没有威胁`, ["trust", "inc"]));
						r.push(`当你只有这么寒酸的家伙时。`);
						slave.devotion += 1;
						slave.trust += 3;
					} else if (bigDick && slave.sexualQuirk !== SexualQuirk.SIZEQUEEN) {
						r.push(`不断被你的鸡巴填满，令人难以招架, ${he}只能`);
						r.push(App.UI.DOM.makeElement("span", `顺从`, ["devotion", "inc"]));
						r.push(`${himself} 对你。`);
						slave.devotion += 3;
					} else {
						r.push(`虽然可能有点过分，${he}是`);
						r.push(App.UI.DOM.makeElement("span", `开心`, ["devotion", "inc"]));
						r.push(`帮助你保持自控。`);
						slave.devotion += 2;
					}
				} else if (slave.trust > 20) {
					if (slave.energy > 80) {
						r.push(`虽然这可能比……更频繁一些 ${he}想要的，${he}`);
						r.push(App.UI.DOM.makeElement("span", `感激`, ["trust", "inc"]));
						r.push(`保持 ${him}满意；${he}找到${himself} 开始`);
						r.push(App.UI.DOM.makeElement("span", `热络起来`, ["devotion", "inc"]));
						r.push(`对你。一直被操`);
						r.push(App.UI.DOM.makeElement("span", `增强${his}本就健康的性欲`, ["libido", "inc"]));
						r.push(`as ${his} 身体逐渐习惯了这不停歇的性爱。`);
						slave.energy = Math.clamp(slave.energy + 2, 0, 100);
						slave.devotion += 2;
						slave.trust += 2;
					} else if (tinyDick) {
						r.push(`${He} 很快意识到你如此之小，以至于${he}能一直忍受你对它的性行为。${He}'s`);
						r.push(App.UI.DOM.makeElement("span", `震惊`, ["devotion", "dec"]));
						r.push(`被这个念头，但感觉你会`);
						r.push(App.UI.DOM.makeElement("span", `减少对${him}的审视`, ["trust", "inc"]));
						r.push(`如果 ${he} 给了你想要的。`);
						slave.devotion -= 2;
						slave.trust += 6;
					} else if (bigDick && slave.sexualQuirk !== SexualQuirk.SIZEQUEEN) {
						r.push(`不断被你的鸡巴填满有助于消磨 ${his} 叛逆的 streak。 ${He} 意识到 ${he} is`);
						r.push(App.UI.DOM.makeElement("span", `正慢慢把${himself}输给你；`, ["devotion", "inc"]));
						r.push(`a`);
						r.push(App.UI.DOM.makeElement("span", `令人担忧`, ["trust", "dec"]));
						r.push(`prospect.`);
						slave.devotion += 2;
						slave.trust -= 2;
					} else {
						r.push(`虽然这可能比……更频繁一些 ${he}想要的，${he} 无法否认 ${he}`);
						r.push(App.UI.DOM.makeElement("span", `享受`, ["trust", "inc"]));
						r.push(`你在满足 ${his} 的需要。${he} 没有意识到的是 ${he} 开始`);
						r.push(App.UI.DOM.makeElement("span", `容忍`, ["devotion", "inc"]));
						r.push(`你的公司。`);
						slave.devotion += 1;
						slave.trust += 2;
					}
				} else {
					if (slave.energy > 80) {
						r.push(`虽然这可能比……更频繁一些 ${he}想要的，${he}`);
						r.push(App.UI.DOM.makeElement("span", `享受`, ["devotion", "inc"]));
						r.push(`你花在性交上的时间。尽管 ${he} 能感觉到`);
						r.push(App.UI.DOM.makeElement("span", `${his} 的催促愈发强烈，`, ["libido", "inc"]));
						r.push(`${he}感觉${he}可以`);
						r.push(App.UI.DOM.makeElement("span", `依赖你`, ["trust", "inc"]));
						r.push(`来控制他们。`);
						slave.energy = Math.clamp(slave.energy + 2, 0, 100);
						slave.devotion += 2;
						slave.trust += 1;
					} else if (tinyDick) {
						r.push(`在不断的性交下，${he} 不禁`);
						r.push(App.UI.DOM.makeElement("span", `失望`, ["devotion", "dec"]));
						r.push(`被你阴茎的大小。${He} 开始`);
						r.push(App.UI.DOM.makeElement("span", `渐渐陷入例行公事，`, ["trust", "inc"]));
						r.push(`迅速让你释放出来，好让${he}继续${his}的一天。`);
						slave.devotion -= 1;
						slave.trust += 1;
					} else if (bigDick && slave.sexualQuirk !== SexualQuirk.SIZEQUEEN) {
						r.push(`不断被你的鸡巴填满真的很有帮助 ${him} to`);
						r.push(App.UI.DOM.makeElement("span", `理解`, ["devotion", "inc"]));
						r.push(`那 ${his} 不过，身体正为了你的享乐而被扭曲。 ${he}'s`);
						r.push(App.UI.DOM.makeElement("span", `惊恐`, ["trust", "dec"]));
						r.push(`你可能会对 ${him} 并丢弃你被玩坏的性玩具。`);
						slave.devotion += 3;
						slave.trust -= 3;
					} else {
						r.push(`这条锁链迫使${him}`);
						r.push(App.UI.DOM.makeElement("span", `顺从`, ["devotion", "inc"]));
						r.push(`顺从你的欲望，但 ${he} 却忍不住觉得`);
						r.push(App.UI.DOM.makeElement("span", `可随意丢弃的。`, ["trust", "dec"]));
						slave.devotion += 2;
						slave.trust -= 2;
					}
				}
				healthDamage(slave, 5);
				slave.health.tired = Math.clamp(slave.health.tired + 10, 0, 100);
				if (bigDick) {
					r.push(`${He}'s left`);
					r.push(App.UI.DOM.makeElement("span", `疲惫酸痛`, ["health", "dec"]));
					r.push(`因为所有猛烈的撞击，但最糟糕的莫过于`);
					if (canDoVaginal(slave)) {
						r.push(App.UI.DOM.makeElement("span", `钝痛`, ["health", "dec"]));
						r.push(`在${his}的阴道深处，你的阴茎不断猛击着${him}。`);
					} else {
						r.push(App.UI.DOM.makeElement("span", `钝痛`, ["health", "dec"]));
						r.push(`在${his}的直肠里，你的鸡巴不停地猛击${him}。`);
					}
					healthDamage(slave, 5);
				} else {
					r.push(`到本周末, ${he}'s`);
					r.push(App.UI.DOM.makeElement("span", `疲惫酸痛`, ["health", "dec"]));
					r.push(`来自所有猛烈的撞击。`);
				}
				if (!canLift(V.PC, slave)) {
					r.push(`${He}无法好好支撑你的体重，实际上是`);
					r.push(App.UI.DOM.makeElement("span", `压碎 ${him}`, ["health", "dec"]));
					r.push(`在你身下，在狂乱的性爱中。`);
					healthDamage(slave, 5);
				}
				if (holeCheck === "vaginal") {
					if (slave.vagina === 0) {
						r.push(`如果 ${he} 是一个处女，`);
						r.push(App.UI.DOM.makeElement("span", `${he} 现在肯定不是了；`, ["virginity", "loss"]));
						r.push(`开始时你并没有想过这件事，现在也肯定没有 ${his}毕竟经历了那么多高潮之后。`);
						slave.vagina += 1;
					} else if (bigDick) {
						if (slave.vagina === 1) {
							r.push(`考虑到你花了多少时间深深插在 ${him}，它并不令人感到意外的是 ${his} pussy has`);
							r.push(App.UI.DOM.makeElement("span", `已适应你的尺寸。`, ["change", "positive"]));
							slave.vagina += 1;
						} else if (slave.vagina === 2) {
							if (V.PC.dick > 4 && random(1, 100) > 80) {
								r.push(`用多少 ${he} 每次你挺入时都会在你周围撑开 ${him}, 它并不令人感到意外，当 ${his} 该内容无法显示`);
								r.push(App.UI.DOM.makeElement("span", `保持张开`, ["change", "positive"]));
								r.push(`期待着下一轮。`);
								slave.vagina += 1;
							}
						} else if (slave.vagina === 3) {
							if (V.PC.dick > 5 && random(1, 100) > 80) {
								r.push(`用多少 ${he} 每次你插入时都会向外鼓出 ${him}, 它并不令人感到意外，当 ${his} 该内容无法显示`);
								r.push(App.UI.DOM.makeElement("span", `保持撑开`, ["change", "positive"]));
								r.push(`期待着下一轮。`);
								slave.vagina += 1;
							}
						}
					}
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, 100, 0, V.PC);
					}
				} else {
					if (slave.anus === 0) {
						r.push(`如果 ${he} was a anal virgin,`);
						r.push(App.UI.DOM.makeElement("span", `你肯定已经把 ${his} 的后庭开发好了；`, ["virginity", "loss"]));
						r.push(`it'你开始猛干时并没有想着它，而且它肯定不是't on ${his} with the asspain.`);
						slave.anus += 1;
					} else if (bigDick) {
						if (slave.anus === 1) {
							r.push(`With how much time you'已整根没入 ${him} 之中，它's not very surprising that ${his} anus has`);
							r.push(App.UI.DOM.makeElement("span", `被撑开以更好地容纳你的粗度。`, ["change", "positive"]));
							slave.anus += 1;
						} else if (slave.anus === 2) {
							if (V.PC.dick > 4 && random(1, 100) > 80) {
								r.push(`用多少 ${his} 每次抽插时肛门都围绕着你被撑开，因此毫不奇怪它会`);
								r.push(App.UI.DOM.makeElement("span", `保持撑开`, ["change", "positive"]));
								r.push(`满怀期待地等待下一轮。`);
								slave.anus += 1;
							}
						} else if (slave.anus === 3) {
							if (V.PC.dick > 5 && random(1, 100) > 80) {
								r.push(`用多少 ${his} 每次抽插时小腹都会向外鼓出，因此毫不奇怪 ${his} 肛门`);
								r.push(App.UI.DOM.makeElement("span", `保持撑开`, ["change", "positive"]));
								r.push(`从你的粗度把它撑开了多少来看 ${him}.`);
								slave.anus += 1;
							}
						}
					}
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, 100, 1, V.PC);
					}
				}
				let fuckCount = random(35, 56);
				if (getSharedPersonalAttention()) {
					fuckCount = Math.trunc(fuckCount / 2);
				}
				seX(slave, holeCheck, V.PC, "penetrative", fuckCount);
				if (V.PC.visualAge <= 12 && V.PC.visualAge < V.minimumSlaveAge && slave.fetish !== Fetish.MINDBROKEN && slave.career !== "a slave since birth") {
					if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
						r.push(`${He} 可能会试图否认，但你看得出来 ${he}`);
						r.push(App.UI.DOM.makeElement("span", `享受`, ["devotion", "inc"]));
						r.push(`与未成年${girlP}发生性关系。`);
						slave.devotion += 2;
					} else if (slave.devotion < 50 && slave.trust < 50) {
						r.push(`很明显，${he} 是`);
						r.push(App.UI.DOM.makeElement("span", `不舒服`, ["devotion", "dec"]));
						r.push(`被推入与未成年人的性情境中 ${girlP}.`);
						slave.devotion -= 2;
					}
				}
				// Frantic pounding sets off labor
				if (slave.preg > slave.pregData.normalBirth / 1.1111 && slave.pregControl !== GestationDrug.LABOR && slave.broodmother < 1 && !isInLabor(slave)) {
					if (WombBirthReady(slave, slave.pregData.normalBirth) > 0) {
						startLabor(slave);
					} else if (WombBirthReady(slave, slave.pregData.normalBirth / 1.1111) > 0 && (random(1, 100) > 50) && slave.geneMods.progenitor !== 1) {
						startLabor(slave);
					}
				}
			}
			V.PC.need = 0;
			if (V.PC.energy < 100) {
				V.PC.energy += 11 - Math.max(Math.round(V.PC.energy / 10), 1);
			}
			if (canAchieveErection(V.PC) && !canPenetrate(V.PC)) {
				// send to clinic/rest
				if (V.clinic > App.Entity.facilities.clinic.employeesIDs().size) {
					r.push(`${He}将会`);
					r.push(App.UI.DOM.makeElement("span", `花些时间在 ${V.clinicName} 里恢复，`, ["job", "change"]));
					r.push(`所以眼下你得另找别的东西来操了。`);
					r.push(assignJob(slave, Job.CLINIC));
				} else {
					r.push(`${He}将需要`);
					r.push(App.UI.DOM.makeElement("span", `休息恢复`, ["job", "change"]));
					r.push(`after being split in half;`);
					r.push(App.UI.DOM.makeElement("span", `${his} 训练任务已默认分配为照料 ${his} 健康`, ["noteworthy"]));
					r.push(`以便你能留意 ${him}. 不过你仍然相当饥渴。`);
					pa.objective = "health";
					r.push(assignJob(slave, Job.REST));
				}
			} else if (!isHorny(V.PC)) {
				r.push(`随着你的性欲重新得到控制，你把注意力转向布置 ${his} pieces back where they belong;`);
				r.push(App.UI.DOM.makeElement("span", `${his} 训练任务已默认分配为照料 ${his} 健康值。`, ["noteworthy"]));
				pa.objective = "health";
			} else {
				r.push(`虽然你设法控制住了自己的性欲,`);
				r.push(App.UI.DOM.makeElement("span", `你仍在不断沉溺于淫欲之中。`, ["libido", "inc"]));
			}
			break;
		}
		case "ravished": {
			const inControl = (slave.trust > 20 && slave.devotion < 20 && overpowerCheck(slave, V.PC) < 120 - slave.trust) ? false : true; // may need fine tuning
			const playerOnTop = canMove(V.PC) && inControl;
			const bigDick = (slave.dick > 5 || (slave.dick - V.PC.vagina > 3) || (V.PC.physicalAge <= 12 && slave.dick > 2));
			let enjoyed = false;

			r.push(`你最近积压了太多性欲，以至于经常需要借助 ${his} 鸡巴，好让自己被操回点理智。`);
			if (V.PC.vagina === 0) {
				r.push(`你被填满的欲望如此强烈，以至于你愿意`);
				r.push(App.UI.DOM.makeElement("span", `抛弃你的童贞`, ["virginity", "loss"]));
				r.push(`只为了暂时止痒。`);
			}
			if (!inControl) {
				r.push(`像你这样放荡的婊子显然需要被调教 ${hisP}放置并 ${he}决定由 ${his}来完成这项工作。在短暂的权力斗争之后，你发现自己被困在 ${him} as ${he} 用即将到来的东西挑逗你的阴缝，驱散任何关于 ${his} 抗命到了简直丧失理智的地步。`);
			} else if (!playerOnTop) {
				r.push(`你被迫将控制权让给 ${him}，因为你身体上无法担任领导；你得留意 ${him}，确保它不't go to ${his} 头部。`);
			}
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`而 ${his} 身体很乐意满足你，但心智已被摧毁的肉玩具在床上毫无贡献，迫使你独自承担所有活儿。`);
			} else if (slave.devotion < -20 && slave.trust < -20) {
				if (slave.drugs === Drug.PRIAPISM) {
					r.push(`这些勃起障碍特工已经 ${him}准备就绪，无论 ${he} 想要它，而且作为额外好处，还能保持 ${him}是否对你软弱下来。`);
				} else {
					r.push(`虽然你可以强迫 ${him} 稍加挑逗就会不自觉地勃起，但不可能保持 ${him} 硬得足够久以完全满足你。幸运的是，当 ${he}开始失去动力。`);
				}
				if (!playerOnTop) {
					r.push(`${He} 可以被允许拥有一些自主权，只要 ${he}达到了你的标准，${he} still finds your manipulation over ${his}身体`);
					r.push(App.UI.DOM.makeElement("span", `可怕`, ["trust", "dec"]));
					r.push(`and`);
					r.push(App.UI.DOM.makeElement("span", `憎恨`, ["devotion", "dec"]));
					r.push(`被迫服侍你。`);
					slave.devotion -= 8;
					slave.trust -= 5;
				} else {
					r.push(`被强行骑在身上并强奸至高潮是一种`);
					r.push(App.UI.DOM.makeElement("span", `可怕的经历`, ["devotion", "dec"]));
					r.push(`只会让情况更糟的`);
					r.push(App.UI.DOM.makeElement("span", `恐怖`, ["trust", "dec"]));
					r.push(`level of control you exert over ${his} 身体。`);
					slave.devotion -= 10;
					slave.trust -= 10;
				}
			} else if (slave.energy < 20) {
				if (!inControl) {
					r.push(`${He} 可能性冷，但 ${he} 绝不会放过……的机会`);
					r.push(App.UI.DOM.makeElement("span", `进行一点性报复`, ["devotion", "dec"]));
					r.push(`在你身上。 ${He} 放慢节奏，将你一步步推到高潮边缘，却在最后一秒将其毁掉。 ${He} 设法让你一直保持在边缘状态，足以`);
					r.push(App.UI.DOM.makeElement("span", `逃避惩罚，`, ["trust", "inc"]));
					r.push(`但最终发现 ${himself} 当你开始迎合着顶撞时，只能任凭饥渴的性欲摆布 ${him} 以将自己推向高潮。`);
					slave.devotion -= 6;
					slave.trust += 8;
				} else if (!playerOnTop) {
					r.push(`${He} 可能性冷淡且对与你做爱毫无兴趣，但`);
					r.push(App.UI.DOM.makeElement("span", `机会`, ["trust", "inc"]));
					r.push(`如此占你便宜的机会并不常有。 ${He}试图享受 ${himself}但很快发现 ${he} 要么达到你的标准，要么会被注射药物使其 ${him}这样做；两种选择`);
					r.push(App.UI.DOM.makeElement("span", `酸`, ["devotion", "dec"]));
					r.push(`这其中原本存在的任何快感 ${him}.`);
					slave.devotion -= 4;
					slave.trust += 4;
				} else {
					r.push(`自从 ${he}她性冷淡且身体无法持续数小时,`);
					if (slave.drugs === Drug.PRIAPISM) {
						r.push(`幸好 ${he}'关于阴茎异常勃起药物的内容，以及为你硬如坚石。`);
					} else {
						r.push(`快速注射血管扩张剂得到了 ${him} 硬得足以让你骑上去了。`);
					}
					r.push(`仅仅作为满足你欲望的肉制假阳具，是`);
					r.push(App.UI.DOM.makeElement("span", `折磨`, ["devotion", "dec"]));
					r.push(`为 ${him} 而备，而你骑乘 ${him} 如此粗暴，只留给 ${him}`);
					r.push(App.UI.DOM.makeElement("span", `惊恐`, ["trust", "dec"]));
					r.push(`如果${he}无法满足你，${he}最终会被处理掉。`);
					slave.devotion -= 10;
					slave.trust -= 10;
				}
			} else if (slave.energy > 95) {
				if (!inControl) {
					r.push(`${He}'s got you right where ${he} wants you and wastes no time with foreplay, instead skipping straight to plowing you. Of course, you quickly adjust to ${his} pace and bounce against ${him} 恰好是以能同时满足你们两人的角度。`);
				} else if (!playerOnTop) {
					r.push(`面对如此诱人的机会， ${he} 不浪费时间做前戏，而是直接开始猛烈进攻。你很快适应了 ${his} pace and bounce against ${him} 恰好是以能同时满足你们两人的角度。`);
				} else {
					r.push(`你狠狠地骑乘着 ${him}，而 ${he} 更用力地顶撞着你。你们都知道明早会酸痛不已，但感觉如此美妙，谁都不在乎。`);
				}
				r.push(`在一起多次高潮之后，而且丝毫看不到结束的迹象, ${he}不得不`);
				r.push(App.UI.DOM.makeElement("span", `产生依恋`, ["devotion", "inc"]));
				r.push(`到${womanP}能够跟上${his}性欲的节奏。就在${he}以为结束了的时候，你发出"再来一次"的信号，${he}知道${he}可以`);
				r.push(App.UI.DOM.makeElement("span", `对你的信任`, ["trust", "inc"]));
				r.push(`来满足${his}的需求。`);
				slave.energy = Math.clamp(slave.energy + 1, 0, 100);
				slave.devotion += 6;
				slave.trust += 6;
				enjoyed = true;
			} else if (slave.devotion > 20) {
				if (slave.energy > 60) {
					r.push(`虽然这可能比……更频繁一些 ${he}'d like, ${he} is`);
					r.push(App.UI.DOM.makeElement("span", `开心`, ["devotion", "inc"]));
					if (!playerOnTop) {
						r.push(`成为`);
						r.push(App.UI.DOM.makeElement("span", `值得信赖`, ["trust", "inc"]));
						r.push(`尽职尽责地操着你。${He} 竭尽 ${his} 所能，想让你达到猛烈的高潮，希望周到的服务比单纯的数量更能让你满足。可你最终还是把 ${him} 榨取得更多了。`);
						slave.trust += 2;
					} else {
						r.push(`为你效劳。${He}的`);
						r.push(App.UI.DOM.makeElement("span", `满意`, ["trust", "inc"]));
						r.push(`那将是你永远无法离开的地方${him} 欲求不满，因为你非常乐意继续骑乘 ${him}早已${his} 极限。`);
					}
					r.push(`对性的持续需求`);
					r.push(App.UI.DOM.makeElement("span", `增强${his}本就健康的性欲`, ["libido", "inc"]));
					r.push(`as ${his} 身体逐渐习惯了你的索求。`);
					slave.energy = Math.clamp(slave.energy + 2, 0, 100);
					slave.devotion += 3;
					slave.trust += 5;
				} else {
					r.push(`虽然可能有点过分，${he}是`);
					r.push(App.UI.DOM.makeElement("span", `开心`, ["devotion", "inc"]));
					if (!playerOnTop) {
						r.push(`成为`);
						r.push(App.UI.DOM.makeElement("span", `值得信赖`, ["trust", "inc"]));
						r.push(`肩负着让你保持自我控制的责任。`);
						slave.trust += 2;
					} else {
						r.push(`帮助你保持自我控制。`);
					}
					slave.devotion += 2;
				}
				enjoyed = true;
			} else if (slave.trust > 20) {
				if (slave.energy > 80) {
					if (!inControl) {
						r.push(`${He}的${himself}相当饥渴，所以幸好${he}有`);
						r.push(App.UI.DOM.makeElement("span", `像你这样的精液容器来供${himself}发泄。`, ["trust", "inc"]));
						r.push(`当然，所有的性行为都是`);
						r.push(App.UI.DOM.makeElement("span", `进一步提升${his}的性欲，`, ["libido", "inc"]));
						r.push(`但只要 ${he} 能让你彻底兴奋， ${he}'总有个洞可以填。`);
						slave.trust += 8;
					} else if (!playerOnTop) {
						r.push(`虽然这可能比 ${he} 就会喜欢， ${he} 仍然忠实地为你服务。虽然 ${he} 知道所有这些性行为只是`);
						r.push(App.UI.DOM.makeElement("span", `进一步积累${his}的性欲，`, ["libido", "inc"]));
						r.push(`${he} 没有理由担心，因为 ${he} 有个洞`);
						r.push(App.UI.DOM.makeElement("span", `简直是在渴求`, ["trust", "inc"]));
						r.push(`${his}的阴茎来填满它。`);
						slave.trust += 4;
					} else {
						r.push(`虽然这可能比 ${he}想要的，${he}`);
						r.push(App.UI.DOM.makeElement("span", `感激`, ["trust", "inc"]));
						r.push(` 得到把 ${his} 阴茎派上用场的机会; ${he}找到${himself} 开始`);
						r.push(App.UI.DOM.makeElement("span", `习惯`, ["devotion", "inc"]));
						r.push(`与你配对。所有的性生活开始让${his}`);
						r.push(App.UI.DOM.makeElement("span", `本就旺盛的性欲变得过度炽烈`, ["libido", "inc"]));
						r.push(`as ${his} 身体开始渴望插入你。`);
						slave.devotion += 2;
						slave.trust += 2;
					}
					enjoyed = true;
					slave.energy = Math.clamp(slave.energy + 2, 0, 100);
				} else {
					if (!inControl) {
						r.push(`${He} gets to fuck you to ${his} 心满意足，然而 ${he}想要。而且最好的是，只要 ${he} 使你的阴道充满阴茎， ${he} 能比……更过分而不被发现 ${he} 可以梦想的。`);
						r.push(App.UI.DOM.makeElement("span", `真是天大的好事！`, ["trust", "inc"]));
						slave.trust += 15;
						enjoyed = true;
					} else if (!playerOnTop) {
						r.push(`虽然你要求的性爱次数可能比 ${he} wants to give, ${he}'不会放过操你小穴的机会。 ${He} does the deed at ${his} 节奏，同时始终让你清楚`);
						r.push(App.UI.DOM.makeElement("span", `究竟是谁在给你。`, ["trust", "inc"]));
						slave.trust += 8;
						enjoyed = true;
					} else {
						r.push(`虽然这可能比 ${he}想要的，${he}当然`);
						r.push(App.UI.DOM.makeElement("span", `喜欢让${his}的鸡巴插进你体内。`, ["trust", "inc"]));
						r.push(`如果你不像${he}那样骑着${him}`);
						r.push(App.UI.DOM.makeElement("span", `仅此而已`, ["devotion", "dec"]));
						r.push(`比一个肉体的假阴茎，${he} 甚至可能本来会享受你的陪伴。`);
						slave.devotion -= 2;
						slave.trust += 2;
					}
				}
			} else {
				if (slave.energy > 80) {
					if (!playerOnTop) {
						r.push(`虽然这可能比 ${he}想要的，${he}`);
						r.push(App.UI.DOM.makeElement("span", `享受`, ["devotion", "inc"]));
						r.push(`能操到你。虽然 ${he} 能感觉到`);
						r.push(App.UI.DOM.makeElement("span", `${his}的冲动不断加剧`, ["libido", "inc"]));
						r.push(`与你的相配，${he} 觉得 ${he} 能`);
						r.push(App.UI.DOM.makeElement("span", `只是继续利用你`, ["trust", "inc"]));
						r.push(`来控制他们。`);
						slave.energy = Math.clamp(slave.energy + 2, 0, 100);
						slave.devotion += 1;
						slave.trust += 3;
					} else {
						r.push(`虽然这可能比 ${he}想要的，${he}`);
						r.push(App.UI.DOM.makeElement("span", `享受`, ["devotion", "inc"]));
						r.push(`你花在性交上的时间。尽管 ${he} 能感觉到`);
						r.push(App.UI.DOM.makeElement("span", `${his}的冲动不断加剧`, ["libido", "inc"]));
						r.push(`与你的相配，${he} 觉得 ${he} 能`);
						r.push(App.UI.DOM.makeElement("span", `依赖你`, ["trust", "inc"]));
						r.push(`来控制他们。`);
						slave.energy = Math.clamp(slave.energy + 2, 0, 100);
						slave.devotion += 2;
						slave.trust += 1;
					}
				} else {
					if (!playerOnTop) {
						r.push(`${He} 只要……就被允许拥有一些自主权 ${he}持续满足你的欲望，但${he}仍然感觉你`);
						r.push(App.UI.DOM.makeElement("span", `只利用${him}`, ["trust", "dec"]));
						r.push(` 因为 ${his} 鸡巴。`);
						slave.trust -= 2;
					} else {
						r.push(`被强行骑上并强奸至高潮会迫使 ${him}`);
						r.push(App.UI.DOM.makeElement("span", `顺从`, ["devotion", "inc"]));
						r.push(`迎合你的欲望，但 ${he} 忍不住觉得你`);
						r.push(App.UI.DOM.makeElement("span", `只在乎 ${his} 鸡巴。`, ["trust", "dec"]));
						slave.devotion += 2;
						slave.trust -= 2;
					}
				}
				enjoyed = true;
			}
			if (V.PC.visualAge <= 12 && V.PC.visualAge < V.minimumSlaveAge && slave.fetish !== Fetish.MINDBROKEN && slave.career !== "a slave since birth") {
				if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
					r.push(`${He} 可能会试图否认，但你看得出来 ${he}`);
					r.push(App.UI.DOM.makeElement("span", `享受`, ["devotion", "inc"]));
					r.push(`与未成年${girlP}发生性关系。`);
					slave.devotion += 2;
					enjoyed = false;
				} else if (slave.devotion < 50 && slave.trust < 50) {
					r.push(`很明显，${he} 是`);
					r.push(App.UI.DOM.makeElement("span", `不舒服`, ["devotion", "dec"]));
					r.push(`被推入与未成年人的性情境中 ${girlP}.`);
					slave.devotion -= 2;
					enjoyed = false;
				}
			}
			if (enjoyed) {
				if (slave.trust > 20 && slave.devotion <= 20 && slave.energy <= 80) {
					let increaseDev = 0;
					if (slave.fetish === Fetish.BOOBS && V.PC.boobs > 1000 && (canSee(slave) || hasAnyArms(slave))) {
						if (hasAnyArms(slave)) {
							r.push(`${he} 操你的时候，${he} 对你的奶子倾注了那么多关注，`);
						} else {
							r.push(`以多硬 ${he} 不停抽送，好让你的乳房晃来晃去,`);
						}
						if (slave.fetishKnown === 0) {
							r.push(`${him} 不可能隐藏 ${his}`);
							r.push(App.UI.DOM.makeElement("span", `对乳房的渴望。`, ["fetish", "gain"]));
							slave.fetishKnown = 1;
						} else {
							r.push(`那个乳房狂魔显然玩得很开心。`);
						}
						increaseDev++;
					}
					if (slave.fetish === Fetish.PREGNANCY && V.PC.bellyPreg >= 1500) {
						r.push(`${He} 费尽心机与你怀着孩子的腹部保持身体接触;`);
						if (slave.fetishKnown === 0) {
							r.push(`一个明显的迹象表明 ${he} 有`);
							r.push(App.UI.DOM.makeElement("span", `怀孕癖。`, ["fetish", "gain"]));
							slave.fetishKnown = 1;
						} else {
							r.push(`难怪 ${he} 迫切地想让你仰面躺下。`);
						}
						increaseDev++;
					}
					if (slave.fetish === Fetish.DOM && !playerOnTop) {
						r.push(`脸上毫不掩饰地挂着饥渴的欢欣 ${his}脸；`);
						if (slave.fetishKnown === 0) {
							r.push(`很明显，${he} 有一种`);
							r.push(App.UI.DOM.makeElement("span", `支配欲。`, ["fetish", "gain"]));
							slave.fetishKnown = 1;
						} else {
							r.push(`${he} 成功扭转局面并重新掌控局势，并 ${him}没有比这更大的荣耀。`);
						}
						increaseDev++;
					}
					if (increaseDev > 0) {
						r.push(`看来 ${he} is`);
						r.push(App.UI.DOM.makeElement("span", `逐渐产生依恋`, ["devotion", "inc"]));
						r.push(`成为 ${his} 的玩物。`);
						slave.devotion += increaseDev;
					}
				} else {
					if (slave.fetish === Fetish.BOOBS && V.PC.boobs > 1000 && canSee(slave)) {
						r.push(`你的奶子一晃荡起来，${he}就`);
						r.push(App.UI.DOM.makeElement("span", `被迷住`, ["devotion", "inc"]));
						r.push(`而且${his}的眼睛无法从你身上移开。`);
						if (slave.fetishKnown === 0) {
							r.push(`很明显 ${he}`);
							r.push(App.UI.DOM.makeElement("span", `非常喜欢乳房。`, ["fetish", "gain"]));
							slave.fetishKnown = 1;
						}
						slave.devotion++;
					}
					if (slave.fetish === Fetish.PREGNANCY && V.PC.bellyPreg >= 1500) {
						r.push(`你能感受到 ${him}`);
						r.push(App.UI.DOM.makeElement("span", `兴奋得颤抖`, ["devotion", "inc"]));
						r.push(`当您那丰腴的隆起紧抵着${him}时。`);
						if (slave.fetishKnown === 0) {
							r.push(`Somebody`);
							r.push(App.UI.DOM.makeElement("span", `喜欢怀孕的${girlP}`, ["fetish", "gain"]));
							r.push(`再也隐瞒不住了。`);
							slave.fetishKnown = 1;
						}
					}
					if (slave.fetish === Fetish.DOM && !playerOnTop) {
						r.push(`${He}`);
						r.push(App.UI.DOM.makeElement("span", `非常享受`, ["devotion", "inc"]));
						r.push(`得以主导着让你达到高潮。`);
						if (slave.fetishKnown === 0) {
							r.push(`${He} 显然是一名`);
							r.push(App.UI.DOM.makeElement("span", `天生具有支配倾向。`, ["fetish", "gain"]));
							slave.fetishKnown = 1;
						}
						slave.devotion++;
					}
					if (slave.fetish === Fetish.SUB && playerOnTop) {
						r.push(`${He}`);
						r.push(App.UI.DOM.makeElement("span", `非常享受`, ["devotion", "inc"]));
						r.push(`遭受你咄咄逼人的追求。`);
						if (slave.fetishKnown === 0) {
							r.push(`${He} 看起来 ${he} 有`);
							r.push(App.UI.DOM.makeElement("span", `有顺从的一面。`, ["fetish", "gain"]));
							slave.fetishKnown = 1;
						}
						slave.devotion++;
					}
				}
			}
			if (playerOnTop && !canLift(V.PC, slave)) {
				r.push(`当你骑在${his}的鸡巴上上下起伏时，${He}无法好好支撑你的体重，实际上是`);
				r.push(App.UI.DOM.makeElement("span", `压碎 ${him}`, ["health", "dec"]));
				r.push(`在你身下，在狂乱的性爱中。`);
				healthDamage(slave, 10);
			}
			healthDamage(slave, 5);
			slave.health.tired = Math.clamp(slave.health.tired + 20, 0, 100);
			r.push(`到本周末, ${he}'s left`);
			if (playerOnTop) {
				r.push(App.UI.DOM.makeElement("span", `饱受摧残、浑身淤伤，精疲力竭。`, ["health", "dec"]));
			} else {
				r.push(App.UI.DOM.makeElement("span", `精疲力竭且浑身酸痛`, ["health", "dec"]));
				r.push(`因为你不断要求做爱。`);
			}
			if (bigDick) {
				r.push(`虽然你的冲动得到了认可 ${his} 大阴茎，你阴道的深处是`);
				r.push(App.UI.DOM.makeElement("span", `有点酸痛`, ["health", "dec"]));
				r.push(`从那场殴打中。`);
				healthDamage(V.PC, 5);
				if (V.PC.vagina === 0) {
					V.PC.vagina++;
				} else if (V.PC.vagina === 1 && !V.PC.newVag) {
					r.push(`你肯定`);
					r.push(App.UI.DOM.makeElement("span", `更松了`, ["change", "negative"]));
					r.push(`来自它，尽管如此。`);
					V.PC.vagina += 1;
				} else if (V.PC.vagina === 2 && !V.PC.newVag) {
					if (slave.dick > 4 && random(1, 100) > 80) {
						r.push(`它也让你`);
						r.push(App.UI.DOM.makeElement("span", `彻底被撑松了。`, ["change", "negative"]));
						V.PC.vagina += 1;
					}
				} else if (V.PC.vagina === 3 && !V.PC.newVag) {
					if (slave.dick > 5 && random(1, 100) > 80) {
						r.push(`你本来就不紧，然而 ${he}仍然设法`);
						r.push(App.UI.DOM.makeElement("span", `把你撑开`, ["change", "negative"]));
						r.push(`更加痛苦。`);
						V.PC.vagina += 1;
					}
				}
			} else if (V.PC.vagina === 0) {
				V.PC.vagina++;
			}
			tryKnockMeUp(V.PC, 100, 0, slave);
			let fuckCount = random(35, 56);
			if (getSharedPersonalAttention()) {
				fuckCount = Math.trunc(fuckCount / 2);
			}
			seX(slave, "penetrative", V.PC, "vaginal", fuckCount);
			// Sex sets off labor
			if (V.PC.preg > V.PC.pregData.normalBirth / 1.1111 && V.PC.pregControl !== GestationDrug.LABOR && !isInLabor(V.PC)) {
				if (WombBirthReady(V.PC, V.PC.pregData.normalBirth) > 0) {
					startLabor(V.PC);
				} else if (WombBirthReady(V.PC, V.PC.pregData.normalBirth / 1.1111) > 0 && (random(1, 100) > 50) && V.PC.geneMods.progenitor !== 1) {
					startLabor(V.PC);
				}
			}
			V.PC.need = 0;
			if (V.PC.energy < 100) {
				V.PC.energy += 11 - Math.max(Math.round(V.PC.energy / 10), 1);
			}
			if (!isHorny(V.PC)) {
				r.push(`随着你的性欲重新得到控制，你把注意力转向确保 ${his} 破损的阴茎不会在你身上出现;`);
				r.push(App.UI.DOM.makeElement("span", `${his} 训练任务已默认分配为照料 ${his} 健康值。`, ["noteworthy"]));
				pa.objective = "health";
			} else {
				r.push(`虽然你设法控制住了自己的性欲,`);
				r.push(App.UI.DOM.makeElement("span", `你仍在不断沉溺于淫欲之中。`, ["libido", "inc"]));
			}
			break;
		}
		case "fix behavioral flaw":
			if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
				r.push(`${slave.slaveName}似乎认为 ${he}'s better than everyone else. Naturally, as ${his} owner 你有办法纠正这个令人遗憾的误解。随着你训练 ${him} 在一周内，你确保 ${he} 顺从于任何人。 ${He} 在您的教导下很少被允许享受性爱，而是被要求用 ${his} 嘴和手让别人达到高潮。 ${He} 清洁、洗涤并呈上。`);
				seX(slave, "oral", V.PC, "penetrative", 10);
			} else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY) {
				r.push(`${slave.slaveName} always has a cutting remark ready. The more obedient ${he}'${he}的感受，${he}越是把这些感受指向${his} ${getWrittenTitle(slave)}以外的人，但它's still a serious problem. When you train ${him} 本周，你一直留心倾听 ${him}. 每当 ${he} 暴怒了，你需要 ${him} 以及时向 ${his} pissiness the use of ${his} 嘴。 ${He}'ll either shut ${his} 嘴，或者让它被粗暴地塞满。`);
				seX(slave, "oral", V.PC, "penetrative", 10);
			} else if (slave.behavioralFlaw === BehavioralFlaw.ODD) {
				r.push(`${slave.slaveName} is odd. ${He} behaves strangely, speaking randomly at times and doing things for no apparent reason. In earlier times this might have been considered 'adorable' or 'unique,' but in a slave it's just annoying. You punish ${him} severely whenever ${he} 未能出于正确的理由做对事、说对话。`);
			} else if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN) {
				r.push(`${slave.slaveName} does not like spending time around men. This is of course a huge obstacle to ${him} 执行 ${his} 职责良好。打破 ${him} 要做到这一点是异常困难的任务,`);
				if (V.PC.dick !== 0) {
					r.push(`所以你得委婉地接近它。你只需要 ${him} 尽可能多地待在你身边，吃饭、睡觉，处理日常事务。 ${He} 已经明白自己对于奴隶而言在性方面意味着什么; ${he} 现在已经习惯了你那话儿不在一个舒服的洞里猛干时的样子。`);
				} else {
					r.push(`更加如此，因为你不能用自己作为教学工具。幸运的是，有许多人像你一样来来往往地做生意，强迫他们做这件事轻而易举。${him} 依靠他们来进行社交接触。`);
				}
				seX(slave, "oral", V.PC, "penetrative", 10);
			} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) {
				r.push(`${slave.slaveName} 不喜欢花时间在女孩身边。这当然是对 ${him} performing ${his} duties well. Breaking ${him} 要做到这一点是异常困难的任务,`);
				if (V.PC.dick !== 0) {
					r.push(`更加如此，因为你不能用你那装备了阴茎的身体作为教学工具。幸运的是，周围有许多女孩，强迫她们做这件事轻而易举。${him} 依靠他们来进行社交接触。`);
				} else {
					r.push(`so you approach it subtly. You simply require ${him} 尽可能多地待在你身边，吃饭、睡觉，处理日常事务。 ${He} 已经明白自己对于奴隶而言在性方面意味着什么; ${he} 现在已经习惯了你不在性交时的模样。`);
				}
				seX(slave, "oral", V.PC, "penetrative", 10);
			} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
				r.push(`${slave.slaveName} 有一种不合理的、基于心理的信念，认为 ${he} 太胖了。从临床角度来看，这是一个严重的问题，通常的惩罚程序对它无效。相反，你采用一种积极强化的制度：${he} 被给予关注和认可，因为 ${his}当它们生长时会弯曲。`);
			} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
				r.push(`${slave.slaveName}'的饮食已经受到严格控制，但暴饮暴食的冲动在 ${him} 和大多数贪吃的人一样 ${he} 竟然相当狡猾。你注视着 ${him} 密切地……并施以严厉惩罚，使暴食与痛苦联系在一起 ${his} 心思。`);
			} else if (slave.behavioralFlaw === BehavioralFlaw.LIBERATED) {
				r.push(`${slave.slaveName} has not yet accepted that ${his}世界已经改变。你可以等待形势的重量让你明白${him}, 但你通过下达加速了这一过程 ${him} 尽可能多的琐碎命令。 ${He} 被要求接受命令，去执行最丢人现眼的明显任务。`);
			} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
				r.push(`${slave.slaveName} 仍然忠于一种旧世界信仰，它充当 ${him} as a reservoir of mental resilience. You carefully select pressure points to break ${him}通过强制实现这一点${him} 违反 ${his} 信仰的纯洁准则，不断。 ${He} 被迫以某种方式进食、穿衣和性交，以此说服 ${him} that ${he} 必须谴责 ${himself} 为不可救药的罪人，或放弃 ${his} 信仰。`);
			}
			slave.training += 40; // fixing is easier than softening
			if (slave.training < 100) {
				r.push(`你取得进展，但 ${he}'s在周末时也是如此。`);
			} else {
				slave.training = 0;
				r.push(`到本周末,`);
				r.push(App.UI.DOM.makeElement("span", `你让${him}改掉了${his}个坏习惯。`, "green"));
				r.push(App.UI.DOM.makeElement("span", `${His}的服从度提高了。`, ["hotpink"]));
				slave.behavioralFlaw = BehavioralFlaw.NONE;
				slave.devotion += 4;
			}
			if (slave.fetishKnown !== 1) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`${He} really takes to your close attention;`);
					r.push(App.UI.DOM.makeElement("span", `${he}天生就是个顺从者！`, "pink"));
					(slave.fetishKnown = 1);
				} else if (slave.fetish === Fetish.CUMSLUT) {
					r.push(`当你给予 ${his} 在亲自关注下，你偶然发现`);
					r.push(App.UI.DOM.makeElement("span", `${he}有口欲癖！`, "pink"));
					(slave.fetishKnown = 1);
				} else if (slave.fetish === Fetish.MASOCHIST) {
					r.push(`While you're giving ${his} 个人矫正，你偶然发现`);
					r.push(App.UI.DOM.makeElement("span", `${he}喜欢疼痛！`, "pink"));
					(slave.fetishKnown = 1);
				} else if (slave.fetish === Fetish.HUMILIATION) {
					r.push(`While you're giving ${his} 公开场合的个人关注，你偶然发现`);
					r.push(App.UI.DOM.makeElement("span", `${he}喜欢羞辱！`, "pink"));
					(slave.fetishKnown = 1);
				}
			}
			if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
				r.push(`随着 ${his} 行为缺陷被训练消除，`);
				if (slave.sexualFlaw === SexualFlaw.NONE) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						r.push(App.UI.DOM.makeElement("span", `${his}的训练任务已默认改为摧毁${his}的意志。`, ["yellow"]));
						pa.objective = "打破意志";
					} else {
						r.push(App.UI.DOM.makeElement("span", `${his} 训练任务已默认设为培养忠诚。`, ["yellow"]));
						pa.objective = "建立奉献";
					}
				} else {
					r.push(App.UI.DOM.makeElement("span", `${his}的训练任务已默认改为纠正${his}在性方面的缺陷。`, ["yellow"]));
					pa.objective = "修复性缺陷";
				}
			}
			break;
		case "fix sexual flaw":
			switch (slave.sexualFlaw) {
				case SexualFlaw.HATESORAL:
					r.push(`${slave.slaveName} 有强烈的干呕反射。因此，接受口交相当不舒服。${him}, 不管多么努力 ${he} 尝试。你尝试各种富有创意的方法来解决这个问题，所有方法都涉及要求 ${him} 反复为某个物件做深喉。`);
					seX(slave, "oral", V.PC, "penetrative", 10);
					break;
				case SexualFlaw.HATESANAL:
					if (canDoAnal(slave)) {
						r.push(`${slave.slaveName} 不喜欢被插入后庭。 ${He} 将 ${his} 肛门视为一个肮脏的地方，不应该参与性行为。自然地，这种观点对于一个自由城市性奴隶来说是不可接受的。解决这种愚蠢想法的最佳方式是通过长期的实践，因此你抓住每一个机会，用 dildo 把东西插进 ${his} 后面，等你对此感到厌倦了，你就要求 ${him} 的屁股里进行肛交。${himself} 将 `);
						r.push(VCheck.Anal(slave, 10));
					} else {
						r.push(`${slave.slaveName} 不喜欢被插入后庭。 ${He} views ${his} 肛门视为一个肮脏的地方，不应该参与性行为。自然地，这种观点对于一个自由城市性奴隶来说是不可接受的。解决这种愚蠢想法的最佳方式是通过长期的实践，因此你抓住每一个机会，用玩具逗弄 ${his} 臀部。无法真正插入 ${his} 不过，屁股却妨碍了你的努力。`);
						slave.training -= 20; // more difficult training
					}
					break;
				case SexualFlaw.HATESPEN:
					if (slave.vagina > -1) {
						r.push(`${slave.slaveName} does not like sex. In earlier times, it was accepted and understood that some, particularly some women, had a low sex drive. No Free Cities sex slave is allowed to engage in such foolishness. It's a hard flaw to fix, and for now you substitute obedience for honest enjoyment, and just get ${him} 习惯强烈的刺激，而不往里面放任何东西 ${him}.`);
					} else if (canDoAnal(slave)) {
						r.push(`${slave.slaveName} 不喜欢被插入后庭。 ${He} views ${his} rectum as a dirty place that should not be involved in sex. Naturally, this is an unacceptable view for a Free Cities slut to hold. The best way to address this foolishness is by long practice, so you take every opportunity to stick things up ${his} 后面，等你对此感到厌倦了，你就要求 ${him} to assfuck ${himself}而不是。`);
						r.push(VCheck.Anal(slave, 10));
					} else {
						r.push(`${slave.slaveName} 不喜欢被插入后庭。 ${He} views ${his} rectum as a dirty place that should not be involved in sex. Naturally, this is an unacceptable view for a Free Cities slut to hold. It's a hard flaw to fix when you can't introduce ${his} 肛门去接纳各种事物，但眼下你用顺从来代替真正的享受，只是得到 ${him} 习惯强烈的刺激，而不往里面放任何东西 ${him}.`);
					}
					break;
				case SexualFlaw.APATHETIC:
					r.push(`你很擅长强迫奴隶让你离开，否则就会遭受惩罚。为了解决 ${slave.slaveName}'的性冷淡，你调整方法，要求 ${him} 以工作 ${his} 你办公时桌下的嘴。 ${He} 从头到尾包揽所有工作，并且 ${he} does it well if ${he} wants to avoid pain.`);
					seX(slave, "oral", V.PC, "penetrative", 10);
					break;
				case SexualFlaw.CRUDE:
					r.push(`${slave.slaveName} does not pay enough attention to standards when having sex, leading to crude comments and unsexy noises. To remedy this, you have ${him}定期给你口交：一种牺牲，但你为奴隶的提升而做出牺牲。口交可能难以优雅地进行，但你与@${him} 尽可能让它优美，并拍打 ${him}残忍地对待@${he}失败时。`);
					seX(slave, "oral", V.PC, "penetrative", 10);
					break;
				case SexualFlaw.JUDGEMENT:
					r.push(`${slave.slaveName} 有个坏习惯，在性方面爱评头论足，贬低任何达不到 ${his}对标准的虚伪要求。要${his}后悔，${he}频繁地暗示${he}更喜欢有大阴茎的伴侣：后悔，因为每当${he}被抓住做这件事时，你就有${him} brought to you and`);
					if (V.PC.dick !== 0) {
						r.push(`将你的大阴茎`);
					} else {
						r.push(`将一个大 dildo`);
					}
					if (slave.anus > 0 && canDoAnal(slave)) {
						r.push(`毫不留情地施加到 ${his} 的肛门上。`);
						r.push(VCheck.Anal(slave, 10));
					} else {
						r.push(`施加到 ${his} 咽喉上，让它窒息。`);
						seX(slave, "oral", V.PC, "penetrative", 10);
					}
					break;
				case SexualFlaw.SHAMEFAST:
					r.push(`Fortunately, shamefastness is a simple problem to break. Whenever you feel the inclination, you strip ${slave.slaveName}光着身子，拖着${him} 走到外面任何你心仪的公共场所，强行 ${him} to`);
					if (V.PC.dick !== 0) {
						r.push(`吸你的 dick。`);
					} else {
						r.push(`吃掉你。`);
					}
					r.push(`为了确保${he}在${his}羞耻感下确实起了作用，尽管${his}脸埋在你身上，你强迫${him}分开${his}臀部，展示${his}肛门，同时${he}`);
					if (V.PC.dick !== 0) {
						r.push(`sucks.`);
					} else {
						r.push(`舔了你。`);
					}
					seX(slave, "oral", V.PC, "penetrative", 10);
					break;
				case SexualFlaw.IDEAL:
					r.push(`${slave.slaveName}仍天真地看待性，希望能被追求、被挑逗到兴奋，并被征求同意。若不是打破这种观念如此有趣，这种无知的观点或许会令人恼火。到第十次，每当${his}稍有犹豫，你就扇${slave.skin}耳光时，`);
					if (V.PC.dick !== 0) {
						r.push(`吸你的 cock,`);
					} else {
						r.push(`吃你的小鸡鸡，`);
					}
					r.push(`${his} 的幻象正在逐渐消散。`);
					seX(slave, "oral", V.PC, "penetrative", 10);
					break;
				case SexualFlaw.REPRESSED:
					r.push(`${slave.slaveName}'的天真以及对性的犹疑恐怕撑不了多久了，但你决定加快这一进程，通过让 ${him}`);
					if (V.PC.dick !== 0) {
						r.push(`吃屎`);
					} else {
						r.push(`吃你的小鸡鸡`);
					}
					r.push(`while masturbating. ${He}'s 压抑得足够深，以至于自慰仍是一种部分惩罚，对 ${him}, but ${he} 通常会 ${himself} 无论如何都要高潮，颤抖着释放，为破碎的幻想而抽泣。`);
					seX(slave, "oral", V.PC, "penetrative", 10);
					break;
				case SexualFlaw.CUMADDICT:
					r.push(`${slave.slaveName} 对精液极度上瘾。你一直 ${him} 只要有空就在你的办公室里，并让 ${him}严格限制性饮食的`);
					if (canDoVaginal(slave)) {
						r.push(`sex,`);
					} else if (canDoAnal(slave)) {
						r.push(`buttsex,`);
					} else {
						r.push(`胸部游戏，`);
					}
					r.push(`不允许口交，无论多么 ${he}请求许可`);
					if (V.PC.dick !== 0) {
						r.push(`吸你，`);
					} else {
						r.push(`吃掉你。`);
					}
					if (canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else if (canDoAnal(slave)) {
						VCheck.Anal(slave, 10);
					}
					break;
				case SexualFlaw.ANALADDICT:
					r.push(`${slave.slaveName} 对屁股性行为完全上瘾。你一直 ${him} 只要有空就在你的办公室里，并让 ${him} to a strict sexual diet of`);
					if (canDoVaginal(slave)) {
						r.push(`普通性爱，`);
					} else {
						r.push(`口交和手淫，`);
					}
					r.push(`无论多么想要，也不允许肛交 ${he} 恳求你随便塞点什么东西进去 ${his} 臀部。`);
					if (slave.vagina > -1 && canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else {
						seX(slave, "oral", V.PC, "penetrative", 10);
					}
					break;
				case SexualFlaw.ATTENTION:
					r.push(`${slave.slaveName} 是个令人讨厌的爱出风头的人。你一直 ${him} 在你的办公室里，一有机会就与 ${him} 你可以在任何时候进行，但只有在办公室里独自一人时才能进行。你甚至会指导 ${V.assistant.name} 在奴隶接受的时候不要打扰你 ${his} 治疗。`);
					if (canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else if (canDoAnal(slave)) {
						VCheck.Anal(slave, 10);
					}
					break;
				case SexualFlaw.BREASTEXP:
					r.push(`${slave.slaveName}完全沉迷于${his}自己的乳房。你尽可能让${him}待在你的办公室里，`);
					if (canDoVaginal(slave)) {
						r.push(`fucking ${him}`);
					} else if (canDoAnal(slave)) {
						r.push(` 他妈的 ${his} 肛门`);
					} else {
						r.push(` fucking ${his} 脸`);
					}
					r.push(`在提供 ${his} 乳房没有任何刺激的姿势中。当你没有拓宽${his}的性视界，${he}'s 被束缚以防止 ${him} 触摸 ${his} 自己的乳头，尽管可怜的乞求。`);
					if (canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else if (canDoAnal(slave)) {
						VCheck.Anal(slave, 10);
					}
					break;
				case SexualFlaw.ABUSIVE:
				case SexualFlaw.MALICIOUS:
					r.push(`${slave.slaveName} 看起来似乎忘记了 ${he}'是你的小狗，所以你提醒${him}。你每次${he}在办公室时都会让${him}待在那里's not otherwise occupied, and hold ${him} down and fuck ${him} 你想什么时候做就什么时候做。已经很久没有 ${he} 这么频繁地处于下位了。`);
					if (canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else if (canDoAnal(slave)) {
						VCheck.Anal(slave, 10);
					}
					break;
				case SexualFlaw.SELFHATING:
					r.push(`${slave.slaveName} 讨厌 ${himself} 远超一个训练有素的性奴的正常程度，以至于 ${he} 积极寻找不健康且具有破坏性的任务。你逐渐积累 ${his} 性自尊，靠的是源源不断的`);
					if (canDoVaginal(slave)) {
						r.push(`传教士式做爱，`);
					} else if (canDoAnal(slave)) {
						r.push(`温柔的肛交，`);
					} else {
						r.push(`温和的口交，`);
					}
					r.push(`和确保称赞 ${him} 和保留 ${his} 尽可能让自己振作精神。`);
					if (canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else if (canDoAnal(slave)) {
						VCheck.Anal(slave, 10);
					}
					break;
				case SexualFlaw.NEGLECT:
					r.push(`${slave.slaveName}在某种程度上已经放弃了${his}自己的性快感，只专注于让别人达到高潮。你把${him}留在办公室里，定期玩弄${him}，把尽可能频繁地让${him}高潮当作一种游戏。你很小心地使用其他奴隶来满足自己的快感。`);
					if (canDoVaginal(slave)) {
						VCheck.Vaginal(slave, 10);
					} else if (canDoAnal(slave)) {
						VCheck.Anal(slave, 10);
					}
					break;
				case SexualFlaw.BREEDER:
					r.push(`${slave.slaveName} 对怀孕的性痴迷已经到了如此地步，以至于让受孕对她来说已没什么吸引力 ${him} 而是怀孕。`);
					if (slave.pregKnown === 1) {
						r.push(`自从 ${he}'s pregnant, getting ${him} 摆脱这种变态癖好比单纯地操她更难 ${him}.`);
					} else if (!canDoAnal(slave)) {
						r.push(`幸运的是，所有奴隶都有一个方便的洞，可以尽情操弄而完全不必担心怀孕。`);
						r.push(`自从 ${his} 屁股是禁区，你通过操弄来解决这个问题 ${his}喉咙，并确保 ${he}也享受它。`);
						seX(slave, "oral", V.PC, "penetrative", 10);
					} else if (slave.mpreg === 1) {
						r.push(`幸运的是，所有奴隶都有一个方便的洞，可以随意操弄而完全不必担心怀孕，这，在 ${his}这种情况，不是 ${his}肥沃的屁股。`);
						r.push(`所以，你通过操弄来解决这一情况 ${his} throat, and making sure ${he} enjoys it, too.`);
						seX(slave, "oral", V.PC, "penetrative", 10);
					} else {
						r.push(`幸运的是，所有奴隶都有一个方便的洞，可以尽情操弄而完全不必担心怀孕。`);
						r.push(`所以，你通过操弄来解决这一情况 ${him}插入屁股，并确保 ${he}也对此感到兴奋。`);
						r.push(VCheck.Anal(slave, 10));
					}
			}
			slave.training += 40; // fixing is easier than softening
			if (slave.training < 100) {
				r.push(`You make progress, but ${he}'s在周末时也是如此。`);
			} else {
				slave.training = 0;
				r.push(`到本周末,`);
				r.push(App.UI.DOM.makeElement("span", `你让${him}改掉了${his}个坏习惯。`, "green"));
				r.push(App.UI.DOM.makeElement("span", `${His}的服从度提高了。`, ["hotpink"]));
				slave.sexualFlaw = SexualFlaw.NONE;
				slave.devotion += 4;
			}
			if (slave.fetishKnown !== 1) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`${He} really takes to your close attention;`);
					r.push(App.UI.DOM.makeElement("span", `${he}天生就是个顺从者！`, "pink"));
					(slave.fetishKnown = 1);
				} else if (slave.fetish === Fetish.CUMSLUT) {
					r.push(`While you're giving ${him} 在亲自关注下，你偶然发现`);
					r.push(App.UI.DOM.makeElement("span", `${he}有口欲癖！`, "pink"));
					(slave.fetishKnown = 1);
				} else if (slave.fetish === Fetish.MASOCHIST) {
					r.push(`While you're giving ${him} 个人矫正，你偶然发现`);
					r.push(App.UI.DOM.makeElement("span", `${he}喜欢疼痛！`, "pink"));
					(slave.fetishKnown = 1);
				} else if (slave.fetish === Fetish.HUMILIATION) {
					r.push(`While you're giving ${him} 公开场合的个人关注，你偶然发现`);
					r.push(App.UI.DOM.makeElement("span", `${he}喜欢羞辱！`, "pink"));
					(slave.fetishKnown = 1);
				}
			}
			if (slave.sexualFlaw === SexualFlaw.NONE) {
				r.push(`随着 ${his}性缺陷被训练消除，`);
				coloredText = [];
				coloredText.push(`${his} 训练任务已默认为`);
				if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						coloredText.push(`打破 ${his} 将会。`);
						pa.objective = "打破意志";
					} else {
						coloredText.push(`培养虔诚。`);
						pa.objective = "建立奉献";
					}
				} else {
					coloredText.push(`针对 ${his} 的行为缺陷。`);
					pa.objective = "修复行为缺陷";
				}
				r.push(App.UI.DOM.makeElement("span", coloredText.join(" "), ["yellow"]));
			}
			break;
		case "explore sexuality":
			slave.attrKnown = 1;
			r.push(`你着手调查${his}的性取向。`);
			if (slave.devotion < -20 && slave.trust >= -20) {
				r.push(`${He}'如此抗拒，以至于你必须填满 ${him}使用致幻药物和束缚 ${him}痛苦地才能学到任何东西。这种虐待`);
				r.push(App.UI.DOM.makeElement("span", `增加${his}的憎恨。`, ["mediumorchid"]));
				slave.devotion -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`你预见到 ${he} 不会足够顺从于你打算调查的一些极端做法，所以你给 ${him} 一大剂催情药，然后把 ${him}穿着束缚装备。 ${He}不高兴，但很快 ${he}太兴奋了，根本不在乎。`);
			} else {
				r.push(`${He}'足够顺从，以至于你施加给${him}的任何性癖好都不会有麻烦。有些${he}更喜欢，但${he}不享受 ${himself}, ${he}咬紧牙关 ${his} 牙齿，专心服从你。`);
			}
			r.push(`你先让${him}观看各种色情内容的合集，同时${V.assistant.name}监测${him}是否产生性兴奋。看来${he}是`);
			if (slave.attrXY <= 5) {
				r.push(App.UI.DOM.makeElement("span", `对男人感到恶心`, ["red"]));
			} else if (slave.attrXY <= 15) {
				r.push(App.UI.DOM.makeElement("span", `对男人性致全无`, ["red"]));
			} else if (slave.attrXY <= 35) {
				r.push(App.UI.DOM.makeElement("span", `对男人没有性趣`, ["red"]));
			} else if (slave.attrXY <= 65) {
				r.push(`对人类漠不关心，`);
			} else if (slave.attrXY <= 85) {
				r.push(App.UI.DOM.makeElement("span", `对男人有性趣`, "green"));
			} else if (slave.attrXY <= 95) {
				r.push(App.UI.DOM.makeElement("span", `被男人唤起性欲`, "green"));
			} else {
				r.push(App.UI.DOM.makeElement("span", `对男人充满激情`, "green"));
			}
			r.push(`and`);
			if (slave.attrXX <= 5) {
				r.push(App.UI.DOM.makeElement("span", `对女人感到恶心。`, ["red"]));
			} else if (slave.attrXX <= 15) {
				r.push(App.UI.DOM.makeElement("span", `对女人性致全无。`, ["red"]));
			} else if (slave.attrXX <= 35) {
				r.push(App.UI.DOM.makeElement("span", `对女人没有性趣。`, ["red"]));
			} else if (slave.attrXX <= 65) {
				r.push(`对女性漠不关心。`);
			} else if (slave.attrXX <= 85) {
				r.push(App.UI.DOM.makeElement("span", `对女人有性趣。`, "green"));
			} else if (slave.attrXX <= 95) {
				r.push(App.UI.DOM.makeElement("span", `被女人唤起性欲。`, "green"));
			} else {
				r.push(App.UI.DOM.makeElement("span", `对女性充满热情。`, "green"));
			}
			if (slave.fetishKnown !== 1) {
				slave.fetishKnown = 1;
				r.push(`然后你对${him}进行了一番仔细的探索性抚摸。你玩弄${his}的乳头和${his}的每一个孔穴，并判断${his}的反应。`);
				if (slave.fetish === Fetish.BOOBS) {
					r.push(`你才刚刚触碰 ${his}乳头之前 ${he}呻吟。经过一些尝试，很明显，${his} 乳头简直就像一对稍微不那么敏感的`);
					if (slave.nipples === NippleShape.FUCKABLE) {
						r.push(`阴户。`);
					} else {
						r.push(`clits.`);
					}
					r.push(`发现${his}对你的乳房依恋已经`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.fetish === Fetish.BUTTSLUT) {
					if (slave.vagina >= 0) {
						r.push(`当你从用手指抚弄${his}的小穴转向${his}的肛门时，`);
					} else {
						r.push(`当你从抚弄${his}的嘴转向${his}的肛门时，`);
					}
					r.push(`你几乎还没碰过 ${his}屁股之前 ${he}会突然爆发。经过一些尝试，很明显，${his} G点或许位于 ${his}肛门。发现${his}你对肛交有执念`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He} 当你的手指从一个孔移到另一个孔时并没有真正的反应，因为 ${he} 似乎对任何一个孔里的手指都会产生性奋反应。`);
				} else {
					r.push(`没有发生任何异常的事情。`);
				}
				r.push(`接下来，你要求对方极度服从 ${him}. 您让 ${him} 更换为使盲的束缚装备 ${him}, 限制 ${his} 移动，力量 ${him} 以展示 ${his} 不适地挺起胸部，将振动器抵住 ${him}. 因此着装， ${he} 被迫以你能想到的任何琐碎方式为你服务。`);
				if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`在这种治疗的第一小时里, ${he} 抵着振动器猛烈高潮。 ${He}'s a natural submissive! 发现她这一点 ${himself}在你手中的`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He} 顺从照做，对此表现出与对其他性行为一样的热情。`);
				} else {
					r.push(`${He}顺从了，但${he}并不是天生的顺从者。`);
				}
				r.push(`Before you let ${him} 从极端束缚中出来后，你一连串轻打落在 ${his}乳头和臀部。`);
				if (slave.fetish === Fetish.MASOCHIST) {
					r.push(`${He} 因刺痛几乎达到高潮。 ${He}'是个受虐狂！这一发现让`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He}喜欢疼痛游戏，但${he} 似乎很享受你尝试的一切。`);
				} else {
					r.push(`${He} 挣扎着试图躲避击打。`);
				}
				App.Events.addNode(el, r, "div", "indent");
				r = [];
				r.push(`第二天，${he}继续陪伴你。每当你的日常事务中涉及到精液，你都需要${him}用${his} 嘴。`);
				if (slave.fetish === Fetish.CUMSLUT) {
					r.push(`${He}享受这种治疗。${He}'是个精液狂！发现她这一点${himself} under your hands has`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He}享受使用${his} 口交，但不比其他类型的性行为更多。`);
				} else {
					r.push(`如果 ${he} 如果对精液有任何特殊喜好，你会知道的，而且 ${he}不享受。`);
				}
				const {himU, hisU, girlU} = getNonlocalPronouns(0).appendSuffix('U');
				r.push(`你仔细观察${his} reaction as you let ${him} 花片刻时间与怀孕的奴隶一起放松。`);
				if (slave.fetish === Fetish.PREGNANCY) {
					r.push(`${He}着迷了。${He}对生育有恋物癖！与你一起发现这一点已经`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He} 其余大部分时间都色眯眯地盯着怀孕奴隶的胸部。`);
				} else {
					r.push(`${He}只是享受剩下的部分。`);
				}
				r.push(`你束缚住怀孕的奴隶，并短暂地抽打 ${hisU} 裸露的臀部，确保造成的疼痛足以让她流下几滴眼泪、哀求几声并挣扎几下。`);
				if (slave.fetish === Fetish.SADIST) {
					r.push(`${He}几乎痛苦地被激发了。${He}'因造成痛苦的想法而兴奋不已！ 发现她这一点 ${himself}在你的指导下已经`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He} 喜欢看着可怜的怀孕奴隶扭动身体，但 ${he}正在观察${hisU} 臀部而不是鞭打。`);
				} else {
					r.push(`${He}有点被`);
					if (canSee(slave)) {
						r.push(`sight`);
					} else if (canHear(slave)) {
						r.push(`sound`);
					} else {
						r.push(`idea`);
					}
					r.push(`对怀孕的${girlU}进行惩罚。`);
				}
				r.push(`在放走可怜的怀孕奴隶之前，你要求 ${slave.slaveName} 在束缚装置上加一个眼罩。`);
				if (slave.fetish === Fetish.DOM) {
					r.push(`${He} 似乎真的很喜欢蒙住可怜的 ${girlU}，令人安心${himU} as ${he} does. ${He}'s a natural sexual top! 发现她这一点 ${himself} under your direction has`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He} 喜欢与奴隶走得更近，主要是为了 ${he} 可以给予 ${hisU} 彻底抚摸怀孕的阴部。`);
				} else {
					r.push(`${He} 只是服从命令。`);
				}
				r.push(`最后，你放置 ${him}在你豪宅中一个特别的房间里，那里布满了实时视频设备。他们可以看到 ${him} 被抚摸、深喉、颜射、挑逗和折磨。`);
				if (slave.fetish === Fetish.HUMILIATION) {
					r.push(`观众越多 ${he}得到的，越难 ${he} 来了。 ${He}'s a slut for humiliation! 发现她这一点 ${himself} under your hands has`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献增加了。`, ["hotpink"]));
					slave.devotion += 4;
				} else if (slave.energy > 95) {
					r.push(`${He} 喜欢炫耀自己的性魅力，但首先专注于性爱。 ${He}对一切都感到兴奋，显然是个 nympho。发现这一点的 ${himself} under your hands has`);
					r.push(App.UI.DOM.makeElement("span", `使${his}对你的奉献大幅增加了。`, ["hotpink"]));
					slave.devotion += 9;
				} else {
					r.push(`${He}熬了过去，但${he}似乎并不享受`);
					if (canSee(slave)) {
						r.push(`在屏幕上看到 ${his} 的观众。`);
					} else if (canHear(slave)) {
						r.push(`听到 ${his} 屏幕上嘲笑声不断的观众。`);
					} else {
						r.push(`被注视的感觉。`);
					}
				}
			} else {
				r.push(`你已经知道 ${he}`);
				switch (slave.fetish) {
					case Fetish.BUTTSLUT:
					case Fetish.CUMSLUT:
					case Fetish.DOM:
					case Fetish.MASOCHIST:
					case Fetish.SADIST:
					case Fetish.SUBMISSIVE:
						r.push(`is a`);
						r.push(App.UI.DOM.makeElement("span", `${slave.fetish},`, ["coral"]));
						break;
					case Fetish.MINDBROKEN:
						r.push(`is`);
						r.push(App.UI.DOM.makeElement("span", `精神崩溃，`, ["red"]));
						break;
					case Fetish.BOOBS:
					case Fetish.HUMILIATION:
					case Fetish.PREGNANCY:
						r.push(`loves`);
						r.push(App.UI.DOM.makeElement("span", `${slave.fetish},`, ["coral"]));
						break;
					default:
						r.push(`缺乏一种癖好，`);
				}
				r.push(`这样你的调查就完成了。`);
			}
			r.push(basicTrainingDefaulter(slave));
			break;
		case "induce arrogance":
			r.push(`你决定煽动${him}的傲慢，你热情洋溢地称赞${him}，并下令其他人也这样做。其他奴隶因${he}而受到惩罚's allowed to get away with.`);
			r.push(induceFlawLenityEffects(slave));
			if (slave.training < 100) {
				r.push(`${He}没受到严重影响；你'下周得更加隐蔽一些。`);
			} else {
				slave.training = 0;
				r.push(`${He} 开始觉得 ${himself} 很特别，现在`);
				r.push(App.UI.DOM.makeElement("span", `傲慢。`, ["red"]));
				slave.behavioralFlaw = BehavioralFlaw.ARROGANT;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce bitchiness":
			r.push(`既然你决定诱导 ${him} 变得尖酸刻薄，你就把 ${him} 留在办公室里，诱导 ${him} 去批评其他奴隶，当 ${he} 格外刻薄时奖励 ${him}。`);
			r.push(induceFlawLenityEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} 配合了，但仍保持谨慎，还需要更多练习。`);
			} else {
				r.push(`${He} 开始发表`);
				r.push(App.UI.DOM.makeElement("span", `刻薄`, ["red"]));
				r.push(`未经提示的评论。`);
				slave.behavioralFlaw = BehavioralFlaw.BITCHY;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce odd behavior":
			r.push(`既然你决定滥用 ${him}导致奇怪的行为，你针对 ${him}展开一场突如其来的性爱活动。你不断突袭 ${him}, 推 ${him} 到地上，然后 fuck ${him}。有时候 ${he} 从噩梦中醒来，发现你正在插入 ${him}.`);
			r.push(induceFlawAbuseEffects(slave));
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He} 尽 ${his} 最大努力去忍受这种虐待。`);
			} else {
				r.push(`${He} 开始`);
				r.push(App.UI.DOM.makeElement("span", `举止古怪，`, ["red"]));
				r.push(`对噪音做出反应并低声对 ${himself} 说话。`);
				slave.behavioralFlaw = BehavioralFlaw.ODD;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce hatred of men":
			r.push(`为了让 ${him} 憎恨男人，你有时干脆`);
			if (V.PC.dick !== 0) {
				r.push(`不问一声就把你的鸡巴插进 ${him}，`);
			} else {
				r.push(`不询问一声就把一根假阳具塞进${him}体内，`);
			}
			r.push(`有时还强行对他人实施极其幼稚的恶作剧 ${him}. ${He} 经常被软塌塌的假阳具扇在脸上。`);
			r.push(induceFlawAbuseEffects(slave));
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He}更关注你，而不是这件事中男性化的方面。下周你需要更隐晦一些。`);
			} else {
				r.push(`你注意到 ${him} 开始`);
				r.push(App.UI.DOM.makeElement("span", `投去憎恨的目光`, ["red"]));
				r.push(`在任何男人 ${he} 看见的地方。`);
				slave.behavioralFlaw = BehavioralFlaw.HATESMEN;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce hatred of women":
			r.push(`为了让${him}憎恨女人，当${he}没有其他安排时，你把${him}留在你的办公室里，并且`);
			if (V.PC.vagina === -1) {
				r.push(`让${him}舔其他奴隶的下体`);
			} else {
				r.push(`坐在 ${his} 的脸上`);
			}
			r.push(`直到 ${he} 彻底厌倦阴道。`);
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He}更关注你，而不是这件事中女性化的方面。下周你需要更隐晦一些。`);
			} else {
				r.push(`你注意到 ${him} 开始`);
				r.push(App.UI.DOM.makeElement("span", `投去憎恨的目光`, ["red"]));
				r.push(`在任何阴道 ${he} 看见的地方。`);
				slave.behavioralFlaw = BehavioralFlaw.HATESWOMEN;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce gluttony":
			r.push(`诱发暴食比诱发性厌食更困难; you force ${him} 在高潮时，当 ${he}吃东西时，会 effusively 赞美 ${him}，当 ${he} 增加体重时。你也会提供 ${him} 充足的口粮，以便应对压力进食。`);
			slave.training -= 20; // more difficult training
			if (slave.training < 100) {
				r.push(`${He} eats when ordered, but isn'没有受到深刻影响。${He}'还需要更多练习才能当好一头猪。`);
			} else {
				r.push(`你注意到 ${him} 开始`);
				r.push(App.UI.DOM.makeElement("span", `喜欢进食`, ["red"]));
				r.push(`只为吃而吃，即使${he}并不饿。`);
				slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce anorexia":
			r.push(`每当${he}吃东西时，你就残忍地批评${him}，并一有机会就在${his}面前夸赞更瘦的奴隶。`);
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} continues consuming ${his} 接到命令时才会吃口粮，还需要进一步训练。`);
			} else {
				r.push(`${He} 开始`);
				r.push(App.UI.DOM.makeElement("span", `只有被反复命令才会进食。`, ["red"]));
				slave.behavioralFlaw = BehavioralFlaw.ANOREXIC;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce religious devotion":
			r.push(`你对以下对象展开了一场辱骂与威胁的行动： ${him}, 并暗中确保一点来自 ${his} 祖国的消息辗转流入位于……的一处藏身处 ${his} 生活区。`);
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} 保留 ${his} 低着头，看不出有任何宗教反省的迹象，至少本周如此。`);
			} else {
				r.push(`当${he}以为${he}独自一人时，${He}开始读它，并且`);
				r.push(App.UI.DOM.makeElement("span", `与上帝交谈`, ["red"]));
				r.push(`当 ${he} 认为只有祂在倾听。`);
				slave.behavioralFlaw = BehavioralFlaw.DEVOUT;
				r.push(basicTrainingDefaulter(slave));
			}
			App.Religion.induceDevotion(slave, r);
			break;
		case "induce liberation":
			r.push(`你对以下对象展开了一场辱骂与威胁的行动： ${him}, making sure to threaten ${him}与你在摩天大楼中所经历的最糟糕的奴隶制相比。你还会安排 ${him} to witness other citizen'让奴隶处于并不't much fun.`);
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} does ${his} 最好忍受虐待，在不知不觉中连累了 ${himself}前往更多。`);
			} else {
				r.push(`A deep`);
				r.push(App.UI.DOM.makeElement("span", `对奴役制度感到愤怒`, ["red"]));
				r.push(`在 ${him} 内部建立`);
				slave.behavioralFlaw = BehavioralFlaw.LIBERATED;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce hatred of oral":
			r.push(`Since you'决定强迫${him}讨厌口交，你'被迫使用复杂而精细的奴隶驯服技巧: constantly raping ${his} 脸上。`);
			r.push(induceFlawAbuseEffects(slave));
			seX(slave, "oral", V.PC, "penetrative", 10);
			if (slave.training < 100) {
				r.push(`${He} does ${his} 最好顺从这些言语辱骂，不知不觉地谴责 ${himself} to more.`);
			} else {
				r.push(`在干呕了足够多次之后，${he}终于开始`);
				r.push(App.UI.DOM.makeElement("span", `讨厌口交。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.HATESORAL;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce hatred of anal":
			r.push(`Since you'你决定强迫 ${him} 不喜欢肛交，你'被迫使用复杂而精细的奴隶驯服技巧: constantly raping ${his} 臀部。`);
			if (!canDoAnal(slave)) {
				r.push(`每次你捕获 ${him} with ${his}贞洁关闭，你来这里是为了穿透${his} 直肠。`);
			}
			r.push(induceFlawAbuseEffects(slave));
			r.push(VCheck.Anal(slave, 10));
			if (slave.training < 100) {
				r.push(`${He} does ${his} 最好顺从你对 ${his}屁股眼，不知不觉地定罪${himself} to more assrape.`);
			} else {
				r.push(`在感觉到${his}可怜的括约肌越来越酸痛之后，${he}开始`);
				r.push(App.UI.DOM.makeElement("span", `讨厌肛交。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.HATESANAL;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce hatred of penetration":
			r.push(`既然你决定强行 ${him} 不喜欢被插入，你被迫使用复杂而精细的奴隶驯服技巧: constantly raping ${him}.`);
			r.push(induceFlawAbuseEffects(slave));
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He} does ${his} 最好顺从你的虐待，不知不觉地谴责 ${himself} to more of it.`);
			} else {
				r.push(`在感觉${his}可怜的洞越来越酸痛之后，${he}开始`);
				r.push(App.UI.DOM.makeElement("span", `讨厌被操。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.HATESPEN;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce shame":
			r.push(`既然你决定把羞耻强加给 ${him}, 你继续${him}在你的办公室 whenever ${he}'反正也没别的安排，便大肆嘲弄 ${him} 抓住一切机会，甚至邀请访客一起议论其多么缺乏魅力、多么一文不值 ${he} 是。`);
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He}尽${his}所能让${his}振作起来，却不知不觉地让${himself}遭受更多这种虐待。`);
			} else {
				r.push(`${He} 只想躲在角落里哭泣，而现在`);
				r.push(App.UI.DOM.makeElement("span", `羞怯。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.SHAMEFAST;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce sexual idealism":
			r.push(`由于你决定引发 ${him} 至于性理想主义，你保持 ${him} 在你的办公室里，当你们两人独处时，闲聊 ${him} 关于其他奴隶甚至公民的情况。你尽你所能去鼓励 ${him}相信荒谬之言。`);
			r.push(induceFlawLenityEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} doesn'不明白这是怎么回事；你'll have to keep at it.`);
			} else {
				r.push(`${He} 跟随而来，现在是`);
				r.push(App.UI.DOM.makeElement("span", `对性抱有理想主义。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.IDEAL;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce sexual repression":
			r.push(`Since you'已决定强迫${him}变得性压抑，每当${he}时，你就把${him}留在你的办公室。's not otherwise occupied. You use the monitoring systems to reveal ${his} 无论何时出现的性唤起，并严加训斥和惩罚 ${him} 为此。`);
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He}尽${his}所能让${his}振作起来，却不知不觉地让${himself}遭受更多这种虐待。`);
			} else {
				r.push(`${He} 拼命试图避免甚至去思考那些会引发 ${him}受到惩罚，现在`);
				r.push(App.UI.DOM.makeElement("span", `性压抑。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.REPRESSED;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce sexual apathy":
			r.push(`Since you'已决定强迫${him}变得性冷淡，每当${he}时，你就把${him}留在你的办公室。's not otherwise occupied. You use ${him} regularly, and punish ${him}每当@${he} 表现出任何享受的迹象。`);
			r.push(induceFlawAbuseEffects(slave));
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He} 在被操时仍持续体验到性唤起，需要更多此类对待。`);
			} else {
				r.push(`${He} 拼命试图避免性唤起，现在`);
				r.push(App.UI.DOM.makeElement("span", `对性冷淡。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.APATHETIC;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce crudity":
			r.push(`Since you'已决定强迫${him}变得性粗俗，每当${he}时，你就把${him}留在你的办公室。's not otherwise occupied, and degrade ${him}残酷地。你放松了正常的清洁规则，并要求 ${him}离开${his}一直保留这些洞穴直到${he}'太肮脏了，无法进行性行为。`);
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			r.push(induceFlawAbuseEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} does ${his} 最好忍受这种不洁的感觉，谴责 ${himself}想要更多这样的事情。`);
			} else {
				r.push(`${He}慢慢变得不在意了，现在`);
				r.push(App.UI.DOM.makeElement("span", `言语粗俗。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.CRUDE;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce judgement":
			r.push(`既然你决定让${him}在性方面变得挑剔，你就把${him}留在办公室里操${him}，`);
			if (V.PC.dick !== 0) {
				r.push(`每当${he}好好承受你的大鸡巴时就称赞${him}。`);
			} else {
				r.push(`用巨大的假阳具操弄${him}，并在${he}像听话的${girl}一样承受时称赞${him}。`);
			}
			r.push(induceFlawLenityEffects(slave));
			if (slave.training < 100) {
				r.push(`${He} 把这当作虚张声势，还需要更多训练。`);
			} else {
				r.push(`${He}开始考虑${himself} 留作特殊性的性对待，现在是`);
				r.push(App.UI.DOM.makeElement("span", `对性爱评头论足。`, ["red"]));
				slave.sexualFlaw = SexualFlaw.JUDGEMENT;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce cum addiction":
			r.push(`当你下令时，这个精液婊子相当满意 ${him}只要在你的办公室里待着${he}可以作为你的个人口腔玩具之一。你小心地限制${his}在...时达到高潮`);
			if (V.PC.dick !== 0) {
				r.push(`你把精液灌进${his}的喉咙，`);
			} else {
				r.push(`${he} 正在吞咽你的阴道分泌物，`);
			}
			r.push(`并让${his}的口交经历变得一成不变地规律。`);
			seX(slave, "oral", V.PC, "penetrative", 10);
			if (slave.training < 100) {
				r.push(`${He} 喜欢为你做大量囗交，但还需要更多训练才能对此产生心理成瘾。`);
			} else {
				r.push(`${He} 开始发展出一种心理上的`);
				r.push(App.UI.DOM.makeElement("span", `对精液上瘾。`, ["yellow"]));
				slave.sexualFlaw = SexualFlaw.CUMADDICT;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce anal addiction":
			r.push(`当您下令时，这个屁股荡妇非常高兴 ${him}留在办公室`);
			if (!canDoAnal(slave)) {
				r.push(`并移除 ${his} 的贞洁`);
			}
			r.push(`无论何时 ${he}可以用于作为你的个人肛交玩具之一。你制作 ${his} 肛门高潮按预期规律发生，尽您所能培养对它们的依赖。`);
			r.push(VCheck.Anal(slave, 10));
			if (slave.training < 100) {
				r.push(`${He} 享受所有对肛门的关注，但需要更多训练才能形成对肛交的心理成瘾。`);
			} else {
				r.push(`${He} 开始发展出一种心理上的`);
				r.push(App.UI.DOM.makeElement("span", `对肛交上瘾。`, ["yellow"]));
				slave.sexualFlaw = SexualFlaw.ANALADDICT;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce attention whoring":
			r.push(`当您下令时，这个羞辱荡妇非常高兴 ${him} to stay in your office whenever ${he}可以，并且 fucking ${him}无论其他奴隶是否在场。你尽你所能专注于 ${his} 注意力集中在其他人对这一场景的反应上。`);
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He} 享受这一切羞辱，但还需要更多训练才能成为真正的爱出风头者。`);
			} else {
				r.push(`${He}变成一个`);
				r.push(App.UI.DOM.makeElement("span", `十足的关注成瘾者，`, ["yellow"]));
				r.push(`比起性爱，更在意观众。`);
				slave.sexualFlaw = SexualFlaw.ATTENTION;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce breast growth obsession":
			r.push(`你检查 ${his} 每天多次乳房，并称赞 ${him}热情洋溢地当它们开始生长时。你把它当作某种 ${he}可以亲自控制。`);
			if (slave.training < 100) {
				r.push(`${He}喜欢你对${his}最喜欢的部分是${himself}, 但并未真正将你对她们成长的关注内化于心。`);
			} else {
				r.push(`${He}不顾${himself}，开始相信你，并变得`);
				r.push(App.UI.DOM.makeElement("span", `痴迷于乳房发育。`, ["yellow"]));
				slave.sexualFlaw = SexualFlaw.BREASTEXP;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce abusiveness":
			r.push(`当你下令时，主人会感到满意 ${him} to stay in your office whenever ${he} 可以随意拉来任何你想上的奴隶 ${his}方式。你尽力限制${his} 对不情愿甚至叛逆的奴隶使用菜单项，并给予赞美 ${him} 当 ${he}力量${himself}在他们身上。`);
			seX(slave, "penetrative", "slaves", "penetrative", 10);
			if (slave.training < 100) {
				r.push(`${He}玩得开心，但${he} 继续更享受获得性满足，而不是去使用那些婊子。 ${He}需要更多练习。`);
			} else {
				r.push(`${He} 变成`);
				r.push(App.UI.DOM.makeElement("span", `性虐待倾向，`, ["yellow"]));
				r.push(`打量每一个走进你办公室的奴隶，希望他们会反抗。`);
				slave.sexualFlaw = SexualFlaw.ABUSIVE;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce maliciousness":
			r.push(`当你发号施令时，施虐者会感到满足 ${him} to stay in your office whenever ${he} 可以拥有 ${his} 对任何你想扔过来的奴隶为所欲为 ${his} way. You do your best to limit ${his} 对叛逆奴隶的菜单选项，以及称赞 ${him} when ${his} 悲惨主义使 ${him} 成为一种有效的惩罚工具。`);
			seX(slave, "penetrative", "slaves", "penetrative", 10);
			if (slave.training < 100) {
				r.push(`${He} 享受 ${himself}, 但当奴隶真的被这些彻底摧垮时，仍偶尔流露出关心 ${he} 对他们所做的。${He}'ll need more practice.`);
			} else {
				r.push(`${He} becomes`);
				r.push(App.UI.DOM.makeElement("span", `性恶意，`, ["yellow"]));
				r.push(`甚至到了舔掉眼泪的地步 ${his} 受害者的脸。`);
				slave.sexualFlaw = SexualFlaw.MALICIOUS;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce self hatred":
			r.push(`你命令这个受虐狂待在你的办公室，每当 ${he}'s 不在工作或休息。你他妈的 ${him} 残忍地，超越痛苦 ${he}享受着残酷的堕落。每次你使用@${him}时，一定要告诉@${him}多么享受@${he} 是。`);
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He}的痛苦，但@${his} 自我意识本周未受到严重影响。`);
			} else {
				r.push(`${He} becomes`);
				r.push(App.UI.DOM.makeElement("span", `性自我厌恶，`, ["yellow"]));
				r.push(`并含泪乞求你更狠地对待 ${him}，无论情况多么糟糕。`);
				slave.sexualFlaw = SexualFlaw.SELFHATING;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce sexual self neglect":
			r.push(`你命令这名奴隶待在你的办公室里，只要 ${he}'她不工作或不休息，并使用 ${his}的身体来取乐。你一达到高潮，就回到你的工作或另一个奴隶身边，对待@${him} 像用过的纸巾一样。`);
			if (canDoVaginal(slave)) {
				VCheck.Vaginal(slave, 10);
			} else if (canDoAnal(slave)) {
				VCheck.Anal(slave, 10);
			} else {
				seX(slave, "oral", V.PC, "penetrative", 10);
			}
			if (slave.training < 100) {
				r.push(`${He}接受@${his}完全顺从的角色，但${his} 自我意识本周未受到严重影响。`);
			} else {
				r.push(`${He} becomes`);
				r.push(App.UI.DOM.makeElement("span", `性自我忽视，`, ["yellow"]));
				r.push(`并彻底不再指望那些使用 ${him} 将会处理 ${his} 一点也不愉快。`);
				slave.sexualFlaw = SexualFlaw.NEGLECT;
				r.push(basicTrainingDefaulter(slave));
			}
			break;
		case "induce breeding obsession":
			r.push(`你命令那个怀孕的骚货待在办公室里，每当 ${he}'不在工作或休息时。`);
			if (slave.pregKnown === 0) {
				r.push(`自从 ${he}'没有怀孕时，当 ${he} 时你会一直给 ${him} 装上巨大的同情孕肚's there.`);
			}
			r.push(`与其 fucking ${him}，你称赞 ${his} 怀孕热情洋溢，只允许 ${him} 在你这样做时让你发泄。`);
			if (slave.training < 100) {
				r.push(`${He} enjoys ${himself}, 但主要是因为快感。 ${He}你将需要更多的训练。`);
			} else {
				r.push(`${He} 发展出一个`);
				r.push(App.UI.DOM.makeElement("span", `对生育的执念，`, ["yellow"]));
				r.push(`并开始抚摸 ${his} 腹部，以一种令人不安的自慰式方式。`);
				slave.sexualFlaw = SexualFlaw.BREEDER;
				r.push(basicTrainingDefaulter(slave));
			}
	}
	r.push(IncreasePCSkills('slaving', currentSlaveValue));
	V.PC.skill.slaving = Math.clamp(V.PC.skill.slaving, -100, 100);
	/* 宗教 mod：act 文本矩阵接线（按亲自关注的目标选行为类；不接受时出拒绝理由） */
	try {
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedForObjective === "function") {
			const _relActLine = App.Religion.actSceneMixedForObjective(slave, pa.objective);
			if (_relActLine) { r.push(_relActLine); }
		}
	} catch (e) { /* 宗教 mod 文本失败不能拖垮报告 */ }
	App.Events.addNode(el, r, "div", "indent");
	return el;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {DocumentFragment}
	 */
	function induceFlawAbuseEffects(slave) {
		const el = new DocumentFragment();
		const {He, His, him, his} = getPronouns(slave);
		slave.devotion -= 5;
		slave.trust -= 5;
		el.append(`${He}'s `);
		if (slave.devotion > 20) {
			App.UI.DOM.appendNewElement("span", el, `极度困惑`, ["mediumorchid"]);
			el.append(` 因这种疗法而受益，因为如果你向解释，效果就会被破坏 ${him}, and ${his} `);
			App.UI.DOM.appendNewElement("span", el, `对你的信任降低了。`, ["gold"]);
		} else if (slave.devotion >= -20) {
			App.UI.DOM.appendNewElement("span", el, `困惑、抑郁`, ["mediumorchid"]);
			el.append(` and `);
			App.UI.DOM.appendNewElement("span", el, `惊恐`, ["gold"]);
			el.append(` 因这种疗法而受益，因为如果你向解释，效果就会被破坏 ${him}. `);
		} else {
			App.UI.DOM.appendNewElement("span", el, `愤怒`, ["mediumorchid"]);
			el.append(` and `);
			App.UI.DOM.appendNewElement("span", el, `害怕`, ["gold"]);
			el.append(` 你会这样对待${him}。 `);
		}
		if (slave.energy > 10) {
			slave.energy -= 2;
			el.append(`${His} `);
			App.UI.DOM.appendNewElement("span", el, `对性的欲望也会降低。 `, ["libido", "dec"]);
		}
		return el;
	}
	/**
	 * @param {FC.SlaveState} slave
	 * @returns {DocumentFragment}
	 */
	function induceFlawLenityEffects(slave) {
		const el = new DocumentFragment();
		if (slave.devotion <= 20) {
			const {He, him} = getPronouns(slave);
			slave.trust += 5;
			el.append(`${He} 不明白你这种奇怪疗法意欲何为，但它确实让 ${him} `);
			App.UI.DOM.appendNewElement("span", el, `不恰当的信任。`, ["mediumaquamarine"]);
		}
		return el;
	}
	/**
	 * @param {FC.SlaveState} slave
	 * @returns {HTMLElement}
	 */
	function basicTrainingDefaulter(slave) {
		const el = App.UI.DOM.makeElement("div", "", ["indent"]);
		const {He, His, his, he} = getPronouns(slave);
		if (slave.devotion > 20 && slave.behavioralFlaw !== BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE) {
			el.append(`自从 ${he}'s obedient, `);
			App.UI.DOM.appendNewElement("span", el, `${his} 的训练任务已默认设定为软化 ${his} 的行为缺陷。`, ["yellow"]);
			pa.objective = "缓和行为缺陷";
		} else if ((slave.devotion > 20) && (slave.sexualQuirk === SexualQuirk.NONE) && !App.Data.misc.paraphiliaList.includes(slave.sexualFlaw) && slave.sexualFlaw !== SexualFlaw.NONE) {
			el.append(`自从 ${he}'s obedient, `);
			App.UI.DOM.appendNewElement("span", el, `${his} 的训练任务已默认设定为软化 ${his} 的性缺陷。`, ["yellow"]);
			pa.objective = "缓解性缺陷";
		} else if (slave.devotion > 20 && slave.behavioralFlaw !== BehavioralFlaw.NONE && slave.behavioralQuirk !== BehavioralQuirk.NONE) {
			el.append(`自从 ${he}'s 顺从且已有一个行为怪癖, `);
			App.UI.DOM.appendNewElement("span", el, `${his} 的训练任务已默认设定为消除 ${his} 的行为缺陷。`, ["yellow"]);
			pa.objective = "修复行为缺陷";
		} else if ((slave.devotion > 20) && !App.Data.misc.paraphiliaList.includes(slave.sexualFlaw) && slave.sexualFlaw !== SexualFlaw.NONE) {
			el.append(`自从 ${he}'s 顺从且已有一个性怪癖, `);
			App.UI.DOM.appendNewElement("span", el, `${his} 的训练任务已默认设定为消除 ${his} 的性缺陷。`, ["yellow"]);
			pa.objective = "修复性缺陷";
		} else if (slave.devotion <= 20 && slave.trust >= -20) {
			App.UI.DOM.appendNewElement("span", el, `${His} 的训练任务已默认设定为击垮 ${his} 的意志。`, ["yellow"]);
			pa.objective = "打破意志";
		} else {
			el.append(`${He} is now fully broken; `);
			App.UI.DOM.appendNewElement("span", el, `${his} 训练任务已默认设为培养忠诚。 `, ["yellow"]);
			pa.objective = "建立奉献";
		}
		slave.training = 0;
		return el;
	}
};
