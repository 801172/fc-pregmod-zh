/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fondleBoobs = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, hers, him, himself, woman, girl
	} = getPronouns(slave);

	const {title: Master, say: say} = getEnunciation(slave);

	r.push(`你把${him}叫过来，好让你抚摸${his}`);
	if (slave.boobs >= 20000) {
		r.push(`colossal tits.`);
	} else if (slave.boobs >= 10000) {
		r.push(`massive tits.`);
	} else if (slave.boobs >= 5000) {
		r.push(`monster tits.`);
	} else if (slave.boobs >= 1000) {
		r.push(`huge tits.`);
	} else if (slave.boobsImplant > 250) {
		r.push(`fake tits.`);
	} else if (slave.boobs >= 650) {
		r.push(`big tits.`);
	} else if (slave.boobs >= 300) {
		r.push(`small tits.`);
	} else {
		r.push(`flat tits.`);
	}

	if (slave.nipples === "huge") {
		r.push(`${His}的乳头非常大，以至于它们向外突出时，给${his}的乳房带来不可避免的淫秽吸引力。`);
	} else if (slave.nipples === "puffy") {
		r.push(`${His}饱满的乳头渴望被亲吻。`);
	} else if (slave.nipples === "flat") {
		r.push(`${His}的乳头在${his}的乳晕中形成淫秽的小圆圈。`);
	} else if (slave.nipples === "partially inverted" && slave.piercing.nipple.weight === 0) {
		r.push(`${His} 的部分倒置乳头在最轻微的刺激下应会突出。`);
	} else if (slave.nipples === "inverted" && slave.piercing.nipple.weight === 0) {
		r.push(`${His} 的倒置乳头在 ${his} 的乳晕上形成淫秽的小褶皱。`);
	} else if (slave.nipples === "fuckable") {
		if (slave.lactation) {
			r.push(`${His} 的乳头阴道正在渗出乳汁，并渴望被插入。`);
		} else {
			r.push(`${His} 的乳头阴蒂在 ${his} 的乳晕上形成了淫秽的小裂口。`);
		}
	} else {
		r.push(`${His}的 erect 乳头诱人地向外指向。`);
	}

	if (slave.boobsTat === "tribal patterns") {
		r.push(`在${his}乳房上的纹身无疑吸引了${his}的乳头。`);
	}

	if (slave.piercing.nipple.weight > 1 && !hasAnyLegs(slave)) {
		r.push(`你玩弄着 ${his} 的乳头之间的链条。`);
	} else if (slave.piercing.nipple.weight > 1) {
		r.push(`你拉着${him}，通过${his}乳头之间的链条。`);
	} else if (slave.piercing.nipple.weight === 1) {
		r.push(`${His} 乳头穿刺闪闪发光，极具诱惑力。`);
	}

	if (isAmputee(slave)) {
		r.push(`${His} limbless`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`躯干令人叹为观止。你将手放在 ${his} 的乳房上，轻轻按摩`);
		if (slave.boobs >= 20000) {
			r.push(`${his} 巨大的乳房，努力不漏掉任何地方`);
			if (V.showInches === 2) {
				r.push(`an inch`);
			} else {
				r.push(`a centimeter`);
			}
			r.push(`由于其巨大的尺寸，`);
		} else if (slave.boobs >= 10000) {
			r.push(`${his} 巨大的乳房，你的手深深陷入其中柔软的肉体中。`);
		} else if (slave.boobs >= 5000) {
			r.push(`${his} 怪物胸部，沉重的躯体在你手中晃动，`);
		} else if (slave.boobs > 1000) {
			r.push(`${his} 巨大的胸部，在你的手中上下摆动，同时`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指揉搓${his}${slave.nipples}的乳头，`);
			}
		} else if (slave.boobs > 650) {
			r.push(`${his} 大大的乳房，用你的手诱人的摇晃着，`);
		} else if (slave.boobs > 300) {
			r.push(`${his} 可爱的乳房，捧着它们并轻柔地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		} else {
			r.push(`${his} 平坦的乳房，轻柔`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		}
		r.push(`撩拨他们并轻轻将他们拉向你。把头靠近${his}的乳房，用嘴唇亲吻乳头，甚至用舌头温柔地舔舐它。`);
		if (slave.nipples !== "fuckable") {
			r.push(`然后你交替着，用牙齿轻轻啃咬另一个乳头。你挤压着 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用你的拇指和手指捏住乳头，然后用指尖轻轻拨弄，接着用拇指蘸取${his}并朝不同方向轻 flick 乳头。`);
		} else {
			r.push(`然后你交替轻柔地探触对方另一侧的乳头。你深入探索着两处 ${his} 乳房，挑逗着曾经是 ${his} 的尖端`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用手指轻抚乳头，然后用力地用手指插入 ${his} 的乳房。`);
		}
		r.push(`${He}开始剧烈喘息，而${he}则无助地躺在那里，任你摆布${his}的乳房和${he}无法阻止你无情地抚摸。${He}在持续的刺激下扭动挣扎，被你熟练地摆弄${his}的胸部和乳头的方式所激起欲望。`);
	} else if (slave.fetish === "boobs" && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He}兴奋地跑过来，想到${his}的乳房被触摸。${He}站在你和你的桌子之间，已经为你展示了${his}的乳房。你把手放在${his}的乳房上，轻轻按摩`);
		if (slave.boobs >= 20000) {
			r.push(`${his} 巨大的乳房，然后将你的身体沉入她们巨大的柔软之中，`);
		} else if (slave.boobs >= 10000) {
			r.push(`${his} 巨大的乳房，你将手臂沉入其中柔软的肉中。`);
		} else if (slave.boobs >= 5000) {
			r.push(`${his} 怪物胸部，沉重的躯体在你手中晃动，`);
		} else if (slave.boobs > 1000) {
			r.push(`${his} 巨大的胸部，在你的手中上下摆动，同时`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指揉搓${his}${slave.nipples}的乳头，`);
			}
		} else if (slave.boobs > 650) {
			r.push(`${his} 大大的乳房，用你的手诱人的摇晃着，`);
		} else if (slave.boobs > 300) {
			r.push(`${his} 可爱的乳房，捧着它们并轻柔地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		} else {
			r.push(`${his} 平坦的胸部轻柔地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指滑入 ${his} 膨胀的 ${slave.nipples} 乳头中，`);
			} else {
				r.push(`用你的手指和拇指玩弄${his}坚硬挺立的乳头。`);
			}
		}
		r.push(`撩拨他们并轻轻将他们拉向你。把头靠近${his}的乳房，用嘴唇亲吻乳头，甚至用舌头温柔地舔舐它。`);
		if (slave.nipples !== "fuckable") {
			r.push(`然后你交替着，用牙齿轻轻啃咬另一个乳头。你挤压着 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用你的拇指和手指轻柔地按摩${his}的乳头，用指尖轻轻拨弄，然后用你的拇指轻点${his}的乳头，向不同的方向轻 flick。${He}在你玩弄${his}的乳房时发出呜咽声，一边抚摸${himself}，一边变得越来越兴奋，对你熟练地在${his}的乳房和乳头上移动感到非常激动。你继续，用手指和拇指在${his} ${slave.nipples}的乳头之间滚动，而${he}则因持续的刺激而越来越狂热。当看起来${he}快要到达高潮时，你猛地拉了一下，让${him}喘着气达到极致的快感。`);
		} else {
			r.push(`然后你交替轻柔地探触对方另一侧的乳头。你深入探索着两处 ${his} 乳房，挑逗着曾经是 ${his} 的尖端`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用你的手指轻柔地按摩${his}的乳头，然后用力地用手指插入${his}的乳房。${He}在你玩弄${his}的乳房时发出呜咽声，一边抚摸${himself}，一边变得越来越兴奋，对你熟练地在${his}的乳房和乳头上移动感到非常激动。你继续，将更多的手指插入${his} ${slave.nipples}的乳头，而${he}则因持续的刺激而越来越狂热。当看起来${he}快要到达高潮时，你将整个拳头塞进去，让${him}喘着气达到极致的快感。`);
		}
	} else if (slave.devotion > 50 && slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`${He} 急切地走到你面前，把 ${his} 的胸膛挺向你。当你把手放到 ${his} 上`);
		if (slave.boobs >= 20000) {
			r.push(`colossal tits,`);
		} else if (slave.boobs >= 10000) {
			r.push(`massive tits,`);
		} else if (slave.boobs >= 5000) {
			r.push(`monster tits,`);
		} else if (slave.boobs >= 1000) {
			r.push(`huge tits,`);
		} else if (slave.boobsImplant > 250) {
			r.push(`fake tits,`);
		} else if (slave.boobs >= 650) {
			r.push(`big tits,`);
		} else if (slave.boobs >= 300) {
			r.push(`cute breasts,`);
		} else {
			r.push(`flat breasts,`);
		}
		if (hasAnyArms(slave)) {
			r.push(`${he} 把 ${his} ${(hasBothArms(slave)) ? "hands" : "hand"}放在你的`);
			if (V.PC.boobs >= 300) {
				r.push(`bosom`);
			} else if (V.PC.title === 0) {
				r.push(`flat chest`);
			} else {
				r.push(`manly chest`);
			}
			r.push(`而 ${his} 倾向于性支配，又会鼓励 ${him} 在互相抚摸时与你一争高下。`);
		}
		r.push(`你们轮流用嘴去含弄${his}`);
		if (slave.lactation > 0) {
			r.push(`milky`);
		}
		r.push(`将乳头和 ${hers} 与你的相贴，温柔地蹭着、啃咬着，同时互相抚摸。你们两人继续热情地舔舐、啃咬、抚摸对方，直到疲倦地，${he} 减慢了动作。当你们最终停止时，${he} 高兴地看着你。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达兴奋`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`face,`);
			}
			r.push(`因为${he}的${V.language}说得不够好，无法表达${himself}。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达兴奋`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`脸上。`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}喜欢那样。`);
		} else {
			r.push(Spoken(slave, `"真有趣，${Master}，"`));
			r.push(`${he}愉快地${say}。`);
		}
		if (canSee(slave)) {
			r.push(`${He} 带着${his} ${App.Desc.eyesColor(slave)}看着你，微笑着。`);
		} else {
			r.push(`${He} 对你微笑。`);
		}
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 急切地走到你面前，站在你和你的办公桌之间。你弯下身，而 ${he} 顺从地躺在桌子上，面朝上，挺起 ${his} 的胸部朝向空中。你将手放在 ${his}`);
		if (slave.boobs >= 20000) {
			r.push(`巨大的乳房，然后沉入它们巨大的柔软之中，`);
		} else if (slave.boobs >= 10000) {
			r.push(`巨乳，将手臂沉入柔软的胸部中，`);
		} else if (slave.boobs >= 5000) {
			r.push(`巨大的乳房，它们沉重的重量在你手中摇摆，`);
		} else if (slave.boobs > 1000) {
			r.push(`巨大的胸部，在你手中上下摆动，同时`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指揉搓${his}${slave.nipples}的乳头，`);
			}
		} else if (slave.boobs > 650) {
			r.push(`丰满的乳房，用手诱人地摇晃着它们，`);
		} else if (slave.boobs > 300) {
			r.push(`可爱的乳房，捧着它们并温柔地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		} else {
			r.push(`flat breasts, gently`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指滑入 ${his} 膨胀的 ${slave.nipples} 乳头中，`);
			} else {
				r.push(`用你的手指和拇指玩弄${his}坚硬挺立的乳头。`);
			}
		}
		r.push(`撩拨他们并轻轻将他们拉向你。把头靠近${his}的乳房，用嘴唇亲吻乳头，甚至用舌头温柔地舔舐它。`);
		if (slave.nipples !== "fuckable") {
			r.push(`然后你交替着，用牙齿轻轻啃咬另一个乳头。你挤压着 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用你的拇指和手指捏住乳头，然后用指尖轻轻拨弄，接着用拇指蘸取${his}并朝不同方向轻 flick 乳头。`);
		} else {
			r.push(`然后你交替轻柔地探触对方另一侧的乳头。你深入探索着两处 ${his} 乳房，挑逗着曾经是 ${his} 的尖端`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用手指轻抚乳头，然后用力地用手指插入 ${his} 的乳房。`);
		}
		r.push(`${He} 激动地呻吟着，${his} 的乳房和乳头持续受到刺激。当你终于停下时，${he} 用 ${his} 的手伸向你的脸，温柔地抚摸着，${his} ${slave.skin} 的脸上露出幸福的表情。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达忠诚`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`face,`);
			}
			r.push(`因为${he}不相信${his}能用${V.language}表达出来。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达忠诚`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`脸上。`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}爱你。`);
		} else {
			r.push(Spoken(slave, `"请不要停，${Master}，"`));
			r.push(`${he} ${say}s 轻声地。`);
		}
		r.push(`${He}`);
		if (canSee(slave)) {
			r.push(`looks`);
		} else {
			r.push(`gazes`);
		}
		r.push(`渴望地看着你，想要更多。`);
	} else if (slave.fetish === "masochist" && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 急忙走到你身边，站在你和你的桌子之间。你俯身下去，而 ${he} 躺在桌子上，面朝上，${his} 的乳房朝向空中。${He} 吃惊地发出一声轻呼，当你把手放在 ${his} 上。`);
		if (slave.boobs >= 20000) {
			r.push(`在巨大的乳房上，然后将你的身体沉入它们巨大的柔软之中，再拉回并努力同时抓住两个乳头，`);
		} else if (slave.boobs >= 10000) {
			r.push(`巨大的乳房，用你整个手臂粗暴地摇晃它们，然后收回去揉捏${his}的乳头，`);
		} else if (slave.boobs >= 5000) {
			r.push(`怪物的胸部，用尽全力粗暴地摇晃着那沉重的乳房，然后将手滑向${his}乳头，`);
		} else if (slave.boobs > 1000) {
			r.push(`巨大的乳房，粗暴地上下晃动着，同时`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指插进和拔出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指用力地轻弹 ${his} 的乳头，`);
			}
		} else if (slave.boobs > 650) {
			r.push(`丰满的乳房，用手诱人地摇晃着它们，`);
		} else if (slave.boobs > 300) {
			r.push(`可爱的乳房，捧着它们并粗暴地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		} else {
			r.push(`flat breasts, roughly`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指滑入 ${his} 膨胀的 ${slave.nipples} 乳头中，`);
			} else {
				r.push(`用你的手指和拇指玩弄${his}坚硬挺立的乳头。`);
			}
		}
		r.push(`挑逗它们，并牢牢地将它们拉向各个方向。`);
		if (slave.nipples !== "fuckable") {
			r.push(`将你的头靠近${his}的乳房，你用嘴唇贴上乳头，并紧紧地将嘴唇包裹住它，用力地吸吮。然后你交替进行，用牙齿狠狠地咬住另一边。你紧紧地挤压${his}的乳头尖端`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用拇指和手指夹住乳头，用指尖捻弄，然后你推入 ${his} 用拇指拨弄乳头，朝不同方向用力弹拨。`);
		} else {
			r.push(`你把头靠近 ${his} 的乳房，用嘴唇覆盖住乳头，紧紧地吸吮。然后你交替动作，用牙齿狠狠地咬另一边。你坚定地将手指尖推入 ${his} 的深处`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`乳头用来挑逗曾经的乳头尖端。`);
		}
		r.push(`${He} 激动地呻吟着，${his} 的乳房和乳头持续受到惩罚。你粗暴的玩法在 ${his} 的乳房和乳头上留下了红印，${he} 变得更加兴奋。当你终于停下时，${he} 用 ${his} 的手抚摸着 ${his} 乳房上的红印，${his} ${slave.skin} 的脸上露出狂喜的表情。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达愉悦`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`face,`);
			}
			r.push(`因为${he}不相信${his}能用${V.language}表达出来。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 所能，向 ${his} 传达 ${his} 的快感`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`脸上。`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}很喜欢。`);
		} else {
			r.push(Spoken(slave, `"请更严厉地惩罚我，${Master}，"`));
			r.push(`${he} ${say}s 轻声地。`);
		}
		r.push(`${He}`);
		if (canSee(slave)) {
			r.push(`looks`);
		} else {
			r.push(`gazes`);
		}
		r.push(`渴望地看着你，渴求更多。`);
	} else if (slave.devotion > 50) {
		r.push(`${He} 忠心地来到你身边，站在你和书桌之间，${his} 宠溺地`);
		r.push(App.Desc.eyesColor(slave));
		r.push(`深深凝视着你的眼睛。你把手放在${his}上`);
		if (slave.boobs >= 20000) {
			r.push(`巨大的乳房，然后沉入它们巨大的柔软之中，`);
		} else if (slave.boobs >= 10000) {
			r.push(`巨大的胸部，在落入你环抱的柔软躯体之前，`);
		} else if (slave.boobs >= 5000) {
			r.push(`巨大的乳房，它们沉重的重量在你手中摇摆，`);
		} else if (slave.boobs > 1000) {
			r.push(`巨大的胸部，在你手中上下摆动，同时`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指揉搓${his}${slave.nipples}的乳头，`);
			}
		} else if (slave.boobs > 650) {
			r.push(`丰满的乳房，用手诱人地摇晃着它们，`);
		} else if (slave.boobs > 300) {
			r.push(`可爱的乳房，捧着它们并温柔地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		} else {
			r.push(`flat breasts, gently`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指滑入 ${his} 膨胀的 ${slave.nipples} 乳头中，`);
			} else {
				r.push(`用你的手指和拇指玩弄${his}坚硬挺立的乳头。`);
			}
		}
		r.push(`逗弄它们，并轻轻把它们拉向你。`);
		if (slave.nipples !== "fuckable") {
			r.push(`将你的头靠近 ${his} 的乳房，你用嘴唇亲吻乳头，甚至用舌头轻轻地舔舐。然后你交替着，用牙齿轻轻地咬另一侧的乳头。你挤压 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用你的拇指和手指捏住乳头，然后用指尖轻轻拨弄，接着用拇指蘸取${his}并朝不同方向轻 flick 乳头。`);
		} else {
			r.push(`将你的头靠近 ${his} 的乳房，你用嘴唇蹭到一个乳头裂口，甚至用舌头轻轻地舔它。然后你交替着，温柔地探入另一个乳头的深处。你深入挖掘 ${his} 的乳房，挑逗曾经 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用手指轻抚乳头，然后用力地用手指插入 ${his} 的乳房。`);
		}
		r.push(`${He} 激动地呻吟着，${his} 的乳房和乳头持续受到刺激。当你终于停下时，${he} 用 ${his} 的手伸向你的脸，温柔地抚摸着，${his} ${slave.skin} 的脸上露出幸福的表情。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达忠诚`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`face,`);
			}
			r.push(`因为${he}不相信${his}能用${V.language}表达出来。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达忠诚`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`脸上。`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}爱你。`);
		} else {
			r.push(Spoken(slave, `"我爱你，${Master}，"`));
			r.push(`${he} ${say}s 兴高采烈地。`);
		}
		r.push(`${He}`);
		if (canSee(slave)) {
			r.push(`looks`);
		} else {
			r.push(`gazes`);
		}
		r.push(`渴望地看着你，想要更多。`);
	} else if (slave.devotion > 20) {
		r.push(`${He} 心甘情愿地把${himself}交给你。你把双手放在${his}上`);
		if (slave.boobs >= 20000) {
			r.push(`巨大的乳房，然后沉入它们巨大的柔软之中，`);
		} else if (slave.boobs >= 10000) {
			r.push(`巨大的胸部，在落入你环抱的柔软躯体之前，`);
		} else if (slave.boobs >= 5000) {
			r.push(`巨大的乳房，它们沉重的重量在你手中摇摆，`);
		} else if (slave.boobs > 1000) {
			r.push(`巨大的胸部，在你手中上下摆动，同时`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指揉搓${his}${slave.nipples}的乳头，`);
			}
		} else if (slave.boobs > 650) {
			r.push(`丰满的乳房，用手诱人地摇晃着它们，`);
		} else if (slave.boobs > 300) {
			r.push(`可爱的乳房，捧着它们并温柔地`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指伸入并抽出 ${his} ${slave.nipples} 的乳头，`);
			} else {
				r.push(`用手指和拇指在 ${his} 的乳头之间玩耍，`);
			}
		} else {
			r.push(`flat breasts, gently`);
			if (slave.nipples === "fuckable") {
				r.push(`将手指滑入 ${his} 膨胀的 ${slave.nipples} 乳头中，`);
			} else {
				r.push(`用你的手指和拇指玩弄${his}坚硬挺立的乳头。`);
			}
		}
		r.push(`挑逗他们并将他们拉向你。`);
		if (slave.nipples !== "fuckable") {
			r.push(`将你的头靠近 ${his} 的乳房，你用嘴唇亲吻乳头，甚至用舌头轻轻地舔舐。然后你交替着，用牙齿轻轻地咬另一侧的乳头。你挤压 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用你的拇指和手指捏住乳头，然后用指尖轻轻拨弄，接着用拇指蘸取${his}并朝不同方向轻 flick 乳头。`);
		} else {
			r.push(`将你的头靠近 ${his} 的乳房，你用嘴唇蹭到一个乳头裂口，甚至用舌头轻轻地舔它。然后你交替着，温柔地探入另一个乳头的深处。你深入挖掘 ${his} 的乳房，挑逗曾经 ${his} 的乳头尖端。`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`用手指轻抚乳头，然后用力地用手指插入 ${his} 的乳房。`);
		}
		r.push(`你察觉到相当明显的不安，在`);
		if (slave.physicalAge > 30) {
			r.push(`${woman};`);
		} else {
			r.push(`${girl};`);
		}
		r.push(`${he}正在作为奴隶履行${his}的职责，顺从你的意愿，可能正挣扎于抵抗、服从甚至可能是被你抚摸${his}乳房时，${his}脑海中被迫浮现的复杂情感。${He}逐渐在你温柔双手的触碰中迷失了${himself}。当你终于停下时，${his}`);
		if (canSee(slave)) {
			r.push(App.Desc.eyesColor(slave));
			r.push(`gaze`);
		} else {
			r.push(`face gazes`);
		}
		r.push(`困惑地看着你。尽管${he}已经接受了性奴隶的生活，${he}看起来却像是${he}不知道该如何看待这件事。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes beg`);
			} else {
				r.push(`expression begs`);
			}
			r.push(`以求回答：就这些吗？`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 迟疑地打着手势，问是不是就这样。`);
		} else {
			r.push(`${He} 犹豫地问："就、就这样吗，${Master}？"`);
		}
	} else if (slave.devotion >= -20 && slave.trust < -20) {
		r.push(`${He}在你的触碰下恐惧地发抖。当你轻轻把手放在${his}`);
		if (slave.boobs >= 20000) {
			r.push(`colossal tits,`);
		} else if (slave.boobs >= 10000) {
			r.push(`massive tits,`);
		} else if (slave.boobs >= 5000) {
			r.push(`monster tits,`);
		} else if (slave.boobs >= 1000) {
			r.push(`huge tits,`);
		} else if (slave.boobs > 650) {
			r.push(`large tits,`);
		} else if (slave.boobs > 300) {
			r.push(`cute breasts,`);
		} else {
			r.push(`flat breasts,`);
		}
		r.push(`${his} 避免惩罚的急切心情使 ${him} 在你开始按摩它们时变得僵硬。随着你继续用 ${his} 的乳房按摩，${He} 最终开始放松。`);
		if (V.PC.title === 1) {
			r.push(`manly`);
		} else {
			r.push(`feminine`);
		}
		r.push(`hands,`);
		if (slave.nipples !== "fuckable") {
			r.push(`playing with ${his}`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`让${slave.nipples}的乳头在你的手指和拇指之间变得坚硬。你用拇指和手指挤压${his}乳头的尖端，并用指尖轻轻拨弄它们，然后用拇指轻点${his}的乳头，向不同方向轻弹。当你牢牢地拉住${his}的乳头时`);
			if (slave.lactation > 0) {
				r.push(`乳汁从中流出，`);
			}
			r.push(`${he} 倒吸一口气。`);
		} else {
			r.push(`playing with ${his}`);
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`${slave.nipples} 胸部，使它们在你的手指周围变得湿润。你深入到 ${his} 胸部的阴蒂，并用力地刺激这个不寻常的孔洞。当你最终从 ${his} 胸部抽离时，`);
			if (slave.lactation > 0) {
				r.push(`一股积存的乳汁在你之后流出，并且`);
			}
			r.push(`${he} 倒吸一口气。`);
		}
		r.push(`${His} 的身体变柔软，随着`);
		if (canSee(slave)) {
			r.push(`${his} ${App.Desc.eyesColor(slave)}猛地抬起到你脸上，随后明显带着提醒捕捉到${himself}`);
		} else {
			r.push(`${he} remembers`);
		}
		r.push(`得知${he}是奴隶，而你是${his}的主人。当你终于停下时，${he}颤抖着但什么也没说，对你接下来要做什么感到不安。`);
	} else if (slave.trust < -50) {
		r.push(`${He}吓得几乎僵住，在你开始按摩${his}时也没有反抗。`);
		if (slave.boobs >= 20000) {
			r.push(`colossal tits.`);
		} else if (slave.boobs >= 10000) {
			r.push(`massive tits.`);
		} else if (slave.boobs >= 5000) {
			r.push(`monster tits.`);
		} else if (slave.boobs >= 1000) {
			r.push(`huge tits.`);
		} else if (slave.boobs > 650) {
			r.push(`large tits.`);
		} else if (slave.boobs > 300) {
			r.push(`cute breasts.`);
		} else {
			r.push(`flat breasts.`);
		}
		r.push(`事实上，${he}几乎毫无反应。${He}`);
		if (canSee(slave)) {
			r.push(`stares`);
		} else {
			r.push(`glowers`);
		}
		r.push(`盯着你，但${he}仍然一动不动。${He}充满了恐惧，以至于${he}即使明白你不会伤害${him}，仍然僵硬着。${He}颤抖着，当你继续用${his}的手按摩${him}的乳房时，`);
		if (V.PC.title === 1) {
			r.push(`manly`);
		} else {
			r.push(`feminine`);
		}
		r.push(`双手，摆弄着${his}`);
		if (slave.nipples !== "fuckable") {
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`让${slave.nipples}的乳头在你的手指和拇指之间变得坚硬。你用拇指和手指挤压${his}乳头的尖端，并用指尖轻轻拨弄它们，然后用拇指轻点${his}的乳头，向不同方向轻弹。当你牢牢地拉住${his}的乳头时，`);
			if (slave.lactation > 0) {
				r.push(`乳汁从中流出，`);
			}
			r.push(`${he}发出明显的喘息声，无法抑制${himself}对${his}乳头的无情攻击所产生的震惊。当你将嘴放在${his}的乳房上，轻咬${his}的乳头时，${he}咬住了${his}的嘴唇，拼命试图隐藏${his}因${his}被刺激的乳头而产生的兴奋感。`);
		} else {
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`让 ${slave.nipples} 的乳头紧贴你的手指。你更深地插入，轻轻摩擦它们的侧面，然后将你的整个手都塞进 ${his} 的乳房中。当你停止挤压 ${his} 的乳头并抽出时${(slave.lactation > 0) ? ` 伴随一股积存的乳汁流出` : ``}，${he}发出明显的喘息声，在你对${his}胸部的无情侵袭下无法抑制${himself}。当你把嘴凑上${his}的乳房舔舐${his}的缝隙时，${he}咬住${his}的嘴唇，拼命想掩饰${his}因${his}受刺激的乳头而生的兴奋。`);
		}
		r.push(`当你终于停下来时，${he}无法控制地颤抖着，但什么也没说，担心你接下来要做什么。`);
	} else {
		r.push(`${He}试图拒绝你，于是你将${him}推到桌子上，挤压着${his} ${slave.skin}的乳房`);
		if (V.PC.title === 1) {
			r.push(`manly`);
		} else {
			r.push(`feminine`);
		}
		r.push(`手。${He}试图把你从${his}推开`);
		if (slave.boobs >= 20000) {
			r.push(`colossal tits.`);
		} else if (slave.boobs >= 10000) {
			r.push(`massive tits.`);
		} else if (slave.boobs >= 5000) {
			r.push(`monster tits.`);
		} else if (slave.boobs >= 1000) {
			r.push(`huge tits,`);
		} else if (slave.boobs > 650) {
			r.push(`large tits,`);
		} else if (slave.boobs > 300) {
			r.push(`cute breasts,`);
		} else {
			r.push(`flat breasts,`);
		}
		r.push(`但你继续按摩它们，摆弄着 ${his}`);
		if (slave.nipples !== "fuckable") {
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`让${slave.nipples}的乳头在你的手指和拇指之间变得坚硬。你用拇指和手指挤压${his}乳头的尖端，并用指尖轻轻拨弄它们，然后用拇指轻点${his}的乳头，向不同方向轻弹。当你牢牢地拉住${his}的乳头时，`);
			if (slave.lactation > 0) {
				r.push(`乳汁从中流出，`);
			}
			r.push(`${he}发出明显的喘息声，无法抑制${himself}对${his}乳头的无情攻击所产生的震惊。当你将嘴放在${his}的乳房上，轻咬${his}的乳头时，${he}咬住了${his}的嘴唇，拼命试图隐藏${his}因${his}被刺激的乳头而产生的兴奋感。`);
		} else {
			if (slave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`让 ${slave.nipples} 的乳头紧贴你的手指。你更深地插入，轻轻摩擦它们的侧面，然后将你的整个手都塞进 ${his} 的乳房中。当你停止挤压 ${his} 的乳头并抽出时${(slave.lactation > 0) ? ` 伴随一股积存的乳汁流出` : ``}，${he}发出明显的喘息声，在你对${his}胸部的无情侵袭下无法抑制${himself}。当你把嘴凑上${his}的乳房舔舐${his}的缝隙时，${he}咬住${his}的嘴唇，拼命想掩饰${his}因${his}受刺激的乳头而生的兴奋。`);
		}
		r.push(`当你终于停下时，${he} 无法控制地颤抖着，对你接下来要做的事感到忐忑不安。`);
	}

	if (slave.lactation > 0) {
		slave.lactationDuration = 2;
		slave.boobs -= slave.boobsMilk;
		slave.boobsMilk = 0;
	} else {
		r.push(induceLactation(slave));
	}
	App.Events.addParagraph(node, r);
	return node;
};
