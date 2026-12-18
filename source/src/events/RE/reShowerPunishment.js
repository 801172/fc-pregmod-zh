App.Events.REShowerPunishment = class REShowerPunishment extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.HeadGirlID !== 0,
		];
	}

	actorPrerequisites() {
		return [[
			(s) => s.devotion <= 50,
			(s) => s.anus !== 0,
			(s) => s.fetish !== Fetish.MINDBROKEN,
			canDoAnal,
			hasAnyLegs,
			hasAnyArms,
			canTalk,
		]];
	}

	execute(node) {
		const r = new SpacedTextAccumulator(node);
		const slave = getSlave(this.actors[0]);

		const {
			He,
			he, his, him, himself, girl, women
		} = getPronouns(slave);

		const {title: Master} = getEnunciation(slave);

		const {
			He2, His2,
			he2, his2, him2, woman2, girl2
		} = getPronouns(S.HeadGirl).appendSuffix("2");

		App.Events.drawEventArt(node, [slave, S.HeadGirl], "no clothing");


		if (V.HGSuite === 1) {
			r.push(`你在${his2}的套房里查看你的首席女奴，听到${his2}私人淋浴间的水声，便朝那边走去。透过淋浴在最高档位产生的浓密蒸汽，你看到`);
		} else {
			r.push(`路过淋浴间时，透过滚烫淋浴的水汽，你看到，`);
		}
		r.push(`a`);
		if (slave.height > 180) {
			r.push(`tall,`);
		} else if (slave.height < 150) {
			r.push(`tiny,`);
		}
		r.push(
			`${slave.skin}的身影正忙碌地围绕着一个${S.HeadGirl.skin}身影移动，后者自信地站在温暖潮湿的空间中央。当你走近时，你认出那个静止不动的奴隶是你的首席女仆，`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(S.HeadGirl), "."),
			`${His2} attendant is`,
			App.UI.DOM.combineNodes(contextualIntro(S.HeadGirl, slave, true), `,`),
			`而且 ${he} 正用一块大海绵给 ${his} 的上司洗澡。`,
		);

		if (V.HGSeverity > 0) {
			r.push(`由于不是强奸，这是一次异常温和的惩罚，如果这确实算是惩罚的话。但也许${he2}将更严厉的惩罚留到以后。而根据忙碌的小浴室女仆畏缩、害怕的表情来看，这可能就是全部了。`);
		} else if (V.HGSeverity === 0) {
			r.push(`你的Head Girl尽${his2}所能将惩罚与罪行相匹配，因此${slave.slaveName}的失败可能只是轻微的。由于${S.HeadGirl.slaveName}对诗意正义的偏好，可能只是个人卫生方面的小缺陷。`);
		} else {
			r.push(`这是你所要求的尊重与尊严制度所应施加的轻微惩罚${him2}，仅适用于除最严重过错之外的所有情况。因此受到限制，${he2}会尽${his2}最大努力想出一些新颖的小惩罚，以保持${his2}的警觉。`);
		}
		r.toParagraph();
		r.push(`${slave.slaveName}做得非常彻底。当你刚出现时，${he}正一路向上${his} ${S.HeadGirl.slaveName}的 `);
		if (S.HeadGirl.muscles > 30) {
			r.push(`muscle-corded`);
		} else if (S.HeadGirl.weight > 10) {
			r.push(`soft`);
		} else if (S.HeadGirl.vagina > -1) {
			r.push(`feminine`);
		} else {
			r.push(`pretty`);
		}
		r.push(`大腿，显然是从下面开始的。${He}跳过${S.HeadGirl.slaveName}的胯部，大概是奉命把它留到最后。你这位首席女郎忙碌的一天已到尾声，当硬海绵开始在${his2}上来回擦洗时，你听到${his2}在水流声中发出放松的呻吟。`);
		if (S.HeadGirl.belly >= 60000) {
			r.push(`enormously`);
			if (S.HeadGirl.preg > 0) {
				r.push(`pregnant`);
			} else {
				r.push(`rounded`);
			}
			r.push(`腹部。`);
		} else if (S.HeadGirl.weight > 190) {
			r.push(`massively fat gut.`);
		} else if (S.HeadGirl.belly >= 10000) {
			r.push(`hugely`);
			if (S.HeadGirl.preg > 0) {
				r.push(`pregnant`);
			} else {
				r.push(`rounded`);
			}
			r.push(`腹部。`);
		} else if (S.HeadGirl.weight > 95) {
			r.push(`big soft belly.`);
		} else if (S.HeadGirl.belly >= 5000) {
			if (S.HeadGirl.preg > 0) {
				r.push(`pregnant`);
			} else {
				r.push(`round`);
			}
			r.push(`腹部。`);
		} else if (S.HeadGirl.weight > 30) {
			r.push(`soft belly.`);
		} else if (S.HeadGirl.belly >= 1500) {
			r.push(`bloated belly.`);
		} else if (S.HeadGirl.muscles > 30) {
			r.push(`shredded abs.`);
		} else if (S.HeadGirl.weight > 10) {
			r.push(`plush belly.`);
		} else if (S.HeadGirl.piercing.navel.weight > 0) {
			r.push(`pierced belly button.`);
		} else if (S.HeadGirl.waist < -10) {
			if (S.HeadGirl.waist < -95) {
				r.push(`absurdly`);
			}
			r.push(`narrow waist.`);
		} else {
			r.push(`腹部。`);
		}
		r.toParagraph();

		const choices = [];
		choices.push(new App.Events.Result(`Just spectate`, spectate));
		choices.push(new App.Events.Result(`也做个刷洗`, scrub));
		choices.push(new App.Events.Result(`Focus on your Head Girl`, HG));
		App.Events.addResponses(node, choices);

		function spectate() {
			const r = new SpacedTextAccumulator();
			r.push(`你本可以脱下西装，走进蒸汽中，享受奴隶们的服侍，但有时，雅致裸露的身体所呈现的美感也是一种令人愉悦的调剂。你靠在墙上，离得足够远，她们没有察觉你的存在，你静静欣赏着这一幕。${S.HeadGirl.slaveName}让悔过的${girl}以婆罗门式的细致完成这项工作，把${his}上级的${S.HeadGirl.race}身体清洁到最后一个毛孔。当${slave.slaveName}费力地围着首席女奴转，尽${his}最大努力以勤快讨好${himself}时，这对赤裸的`);
			if (girl === girl2) {
				r.push(`${women}`);
			} else {
				r.push(`slaves`);
			}
			r.push(`呈现出迷人的对比。她们同样一丝不挂，水从她们身上流下，毫无区别，但即便是旧世界的傻瓜也不会看不出她们之间巨大的鸿沟。`);
			r.toParagraph();
			r.push(`当${slave.slaveName}终于结束时，${S.HeadGirl.slaveName}的`);
			if (V.HGSeverity > 0) {
				r.push(`双手抓住${him}的耳朵，将${his}的头拉近，进行一次将支配融入爱意中的亲吻。然后${he2}戳了戳${his2}的母狗，迫使奴隶以刚好合适的方式倒下。`);
			} else if (V.HGSeverity === 0) {
				r.push(`双臂环住${him}，这个拥抱既带有控制欲，又令人安心，还带着不容拒绝的性暗示。奴隶没有反抗，任由女仆长用${his2}双手抚过温暖湿润的性奴身体。`);
			} else {
				r.push(`情欲显而易见。尽管你要求的尊重制度使${him}不必担心被利用，${slave.slaveName}仍以非语言的方式向${his}提供优质的口交，显然是感激于无论${he}做了什么都被如此宽大地对待，也许还出于想讨${S.HeadGirl.slaveName}欢心的愿望。`);
			}
			r.push(`很快，${slave.slaveName}的${slave.hColor}头就下降到遮住了${S.HeadGirl.slaveName}的裆部。`);
			if (S.HeadGirl.face > 95) {
				r.push(`heartrendingly gorgeous`);
			} else if (S.HeadGirl.face <= 95) {
				r.push(`wonderfully pretty`);
			} else if (S.HeadGirl.face <= 40) {
				r.push(`approachably lovely`);
			} else if (S.HeadGirl.face <= 10) {
				r.push(`not unattractive`);
			} else {
				r.push(`homely`);
			}
			if (S.HeadGirl.physicalAge > 25) {
				r.push(`${woman2}'s`);
			} else {
				r.push(`${girl2}'s`);
			}
			r.push(`头部很快因高潮而向后仰；那个勤快的擦洗者一定非常刺激。`);
			r.toParagraph();
			r.push(`${slave.slaveName}留在淋浴间里清洗${himself}，于是${S.HeadGirl.slaveName}走出来，看到你正在观看这一幕的收尾。${He2} <span class="devotion inc">微笑着，</span>低声打了个招呼，然后赶紧过来在你脸颊上轻吻一下，尽${he2}所能倾身向前，以免${his2}湿润的身体碰到你的西装。“这才是生活，${Master}，”${he2}低声说道。`);
			seX(slave, "oral", S.HeadGirl, "penetrative");
			S.HeadGirl.devotion += 4;
			r.toParagraph();

			return r.container();
		}

		function scrub() {
			const r = new SpacedTextAccumulator();
			r.push(`你脱掉西装，走进淋浴间。等你进去时，${S.HeadGirl.slaveName}的海绵擦洗已接近完成。${He2}半眯着眼睛转身迎接你，对${his2}彻底的擦洗十分满意。${His2} ${S.HeadGirl.skin}的皮肤因湿润洁净而泛着光泽，而${his2} ${S.HeadGirl.nipples}的乳头开始`);
			if (S.HeadGirl.nipples === "fuckable") {
				r.push(`swell with arousal`);
			} else {
				r.push(`stiffen`);
			}
			r.push(`当${he2}看到你注视着${his2}裸露的身体时。${He2}粗暴地命令${slave.slaveName}也来为你擦洗，预判了你的意图。海绵粗糙的去角质感确实令人愉悦，你闭上眼睛享受这种感觉，奴隶将它上下摩擦着你的小腿和膝盖后侧。`);
			r.toParagraph();
			if (V.HGSeverity > 0) {
				r.push(`你察觉到其中恐惧的颤抖`);
				if (hasAnyArms(slave)) {
					r.push(`奴隶的${hasBothArms(slave) ? "hands" : "hand"}；`);
				} else {
					r.push(`slave;`);
				}
				r.push(`${he}知道${he}还没有彻底根除${his}的不当行为——不管那是什么——暂时还没有。不过你让你的女仆长去处理，而${he2}确实这么做了。当${slave.slaveName}因为需要清洗你的大腿而短暂地保持一个姿势时，你听到一声喘息，睁开眼便看到你的女仆长蹲在${him}身后，正用手指对${him}进行肛门指交。当${slave.slaveName}为你清洗完毕后，你的女仆长把奴隶的头按向你的`);
			} else {
				r.push(`当擦洗到你的肩膀时，动作变得笨拙起来，${slave.slaveName}湿漉漉的身体开始轻轻撞上你的躯干。你睁开眼睛，看见你的女仆长正在承受${him}，而${he}正为你洗完澡。在${he}被操时，${slave.slaveName}正尽${his}最大努力好好表现，而${he}做得还算不错。当${he}完事后，${S.HeadGirl.slaveName}把${his}的头向下按向你的`);
			}
			if (V.PC.dick !== 0) {
				r.push(`下腹部足够${he}来吸吮你${(V.PC.vagina !== -1) ? "and stroke your cunt" : ""}。`);
			} else {
				r.push(`阴道如此之深，以至于${he}可以把你舔出来。`);
			}
			r.push(`${slave.slaveName} complies, and afterward, ${he} seems to feel that <span class="trust inc">${he} came off reasonably well;</span> it could have been worse.`);
			seX(slave, "anal", S.HeadGirl, "penetrative");
			seX(slave, "oral", V.PC, "penetrative")
			if (canPenetrate(S.HeadGirl) && tryKnockMeUp(slave, 10, 1, S.HeadGirl)) {
				r.push( `<span class="pregnant">${He}已经怀孕了。</span>`);
			}
			slave.trust += 4;
			r.toParagraph();
			return r.container();
		}

		function HG() {
			const r = new SpacedTextAccumulator();
			const {hersP} = getPronouns(V.PC).appendSuffix("P");
			r.push(`你脱掉西装，走进蒸汽中，你的首席女仆发出一声惊讶却欢迎的问候，${slave.slaveName} 则发出一声闷闷的、顺从的声音。${S.HeadGirl.slaveName} 被奴隶 ${he2} 的跨坐压得几乎动弹不得，于是你走上前，用一只强势的手臂搂住 ${his2} 的腰，亲吻 ${him2}。在这座弧城里，只有一个人被允许把 ${him2} 当作 ${hersP} 来对待，那就是你。当你承担起在这片小小帝国区域中作为领导者的重担、暂时把它从 ${his2} 的肩上卸下时，${He2} 带着感激放松地靠向你。`);
			r.toParagraph();
			r.push(`你一只手沿着 ${his2} 的颈侧向上抚摸，让手指托住 ${him2} 的耳下，拇指沿着 ${his2} 的太阳穴向上滑去。${He2} 颤抖着，尽管 ${his2} 保持着所有镇定，却无法集中注意力，持续的口交服务与你强烈的贴近感融为一体。此刻，${he2} 是`);
			if (S.HeadGirl.physicalAge > 25) {
				r.push(`${woman2}`);
			} else {
				r.push(`${girl2}`);
			}
			r.push(`为了你，于是你在奴隶耳边打了个响指`);
			if (S.HeadGirl.vagina > -1) {
				r.push(`eating ${him2} out,`);
			} else {
				r.push(`blowing ${him2},`);
			}
			r.push(`指向掉在地上的海绵，然后指向自己。口交停了下来，${slave.slaveName} 赶忙为你擦洗，从你的脚开始，但你的首席女仆并不在意。你正在亲吻 ${him2}。`);
			r.toParagraph();
			r.push(`${He2} 轻轻抚摸你的 `);
			if (V.PC.dick !== 0) {
				r.push(`迅速变硬的阴茎，微笑着进入你的口中，看着它迅速变硬 ${(V.PC.vagina !== -1) ? ", 还用调皮的手指挑逗你的阴唇" : ""}。`);
			} else {
				r.push(`涨红的脸蛋，微笑着将湿润的液体立刻涂满${his2}的手指。`);
			}
			r.push(`你依次伸出手，`);
			if (S.HeadGirl.vagina > -1) {
				r.push(`抚摸着 ${his2} 的阴唇，然后慢慢将一根手指插入 ${his2} 的温热之中，同时用拇指指节蹭着 ${his2} 的阴蒂。当第一次真正擦过 ${his2} 的阴蒂时，过度刺激的 ${S.HeadGirl.slaveName} 高潮了，把 ${his2} 的嘴从你身上拉开，喊出你的名字，然后抽泣着在你耳边道谢。`);
			} else {
				r.push(`将手指勾入${his2}会阴下方，摸索${his2}的肛门。挑逗${his2}的屁眼片刻后，你把手缓缓移过${his2}的会阴${(S.HeadGirl.scrotum > 0) ? `until ${his2} ballsack rests against your wrist` : ""}. 过度刺激的 ${S.HeadGirl.slaveName} 在你的手碰到 ${his2} 阴茎根部的瞬间就射了。${He2} 尖叫着喊出你的名字。`);
			}
			r.toParagraph();
			r.push(`${He2} 与你温情共浴做爱并没有让他受到多大触动; 毕竟，这对……来说并不算新鲜 ${him2}. ${slave.slaveName} 不过，他当时在场见证，一边给你搓背，一边 ${S.HeadGirl.slaveName} clung to it with orgasm. ${He} can't help but be <span class="devotion inc">impressed.</span> Maybe, just maybe, that could be ${him} someday. ${He} seems distinctly uncomfortable.`);

			seX(slave, "oral", S.HeadGirl, "oral");

			slave.devotion += 4;

			r.toParagraph();
			return r.container();
		}
	}
};
