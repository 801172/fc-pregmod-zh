App.Facilities.Brothel.assignmentScene = function(slave) {
	const node = new DocumentFragment();

	V.nextButton = "Continue";
	V.nextLink = V.returnTo;
	const {
		He, His,
		he, him, himself, his, girl
	} = getPronouns(slave);
	const {
		say: say, title: Master
	} = getEnunciation(slave);
	const hands = hasBothArms(slave) ? "hands" : "hand";

	App.Events.drawEventArt(node, slave);
	let r = [];

	r.push(`你本可以指示${V.assistant.name}向${slave.slaveName}转达你的命令，但你决定避免过度依赖机器辅助。因此，只需指示${he}到你的办公室报到。那`);
	if (slave.devotion > 95) {
		r.push(`worshipful ${girl}`);
		if (hasAnyLegs(slave)) {
			r.push(`${he} 尽可能快地赶了进来，`);
		} else {
			r.push(`${he}一找到另一个奴隶把${him}抬进来，便立刻进来，`);
		}
		r.push(`${his} 很高兴心爱的 ${getWrittenTitle(slave)} 对 ${him} 产生了兴趣。`);
	} else if (slave.devotion > 50) {
		r.push(`devoted ${girl}`);
		if (hasAnyLegs(slave)) {
			r.push(`hurries in promptly,`);
		} else {
			r.push(`${he}一找到另一个奴隶把${him}抬进来，便立刻进来，`);
		}
		r.push(`渴望满足你对${him}的任何要求。`);
	} else if (slave.devotion > 20) {
		r.push(`${girl}，屈服于你的意志，`);
		if (hasAnyLegs(slave)) {
			r.push(`comes in promptly,`);
		} else {
			r.push(`${he}一找到另一个奴隶把${him}抬进来，便立刻进来，`);
		}
		r.push(`显然已准备好服从命令。`);
	} else if (slave.trust < -20 && slave.devotion > -10) {
		r.push(`fearful slave`);
		if (hasAnyLegs(slave)) {
			r.push(`comes in promptly,`);
		} else {
			r.push(`${he}一找到另一个奴隶把${him}抬进来，便立刻进来，`);
		}
		r.push(`担心如果 ${he} 不这样做，${him} 会遭遇什么。`);
	} else if (slave.trust < -50) {
		r.push(`terrified slave`);
		if (hasAnyLegs(slave)) {
			r.push(`comes in hurriedly,`);
		} else {
			r.push(`${he}一找到另一个奴隶把${him}抬进来，便立刻进来，`);
		}
		r.push(`几乎被恐惧吓得瘫软，害怕如果${he}不这么做，${him}会遭遇什么。`);
	} else {
		r.push(`rebellious slave`);
		if (hasAnyLegs(slave)) {
			r.push(`缓缓走进来，心想等${he}听到你的要求后，${he}总可以决定是否反抗。`);
		} else {
			r.push(`你一命令另一个奴隶把${him}抬进来，${he}就进来了，因为${he}没有就无法抗拒这件事。`);
			if (isAmputee(slave)) {
				r.push(`limbs.`);
			} else {
				r.push(`双腿。`);
			}
		}
	}
	r.push(`你告诉 ${him} ${he} 的人去报到`);
	if (V.MadamID !== 0) {
		r.push(`${S.Madam.slaveName}立即，前往${V.brothelName}服务`);
	} else {
		r.push(`${V.brothelName}立即前往那里服务`);
	}
	r.push(`until further notice.`);

	App.Events.addParagraph(node, r);
	r = [];
	if (slave.devotion > 50) {
		if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish !== Fetish.NONE) {
			r.push(`${He} looks excited.`);
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"${Master}，我一直盼着你能找个时候把我派下去！`));
				switch (slave.fetish) {
					case "submissive":
						r.push(
							Spoken(slave, `我是说，顾客付钱让我做什么，我就得做什么，对吧？"`),
							`${His} 双眼有些失焦。`,
							Spoken(slave, `“而且，他们会把我按住……”`),
							`${He} trails off.`
						);
						break;
					case "masochist":
						r.push(
							Spoken(slave, `我是说，当妓女很难吧？当我累了或疼了，我仍然会被卖掉。即使我再也不想继续做爱了。"`),
							`${His} 双眼闪烁着病态的光芒。`
						);
						break;
					case "cumslut":
						r.push(
							Spoken(slave, `I mean,"`),
							`${he} 无意识地舔了舔 ${his} 的嘴唇，`
						);
						if (slave.attrXX > slave.attrXY) {
							r.push(Spoken(slave, `"我听说那里有几位不错的女士在午餐时间接受阴蒂按摩。"`));
						} else {
							r.push(Spoken(slave, `"口交。就只是，口交。仅此而已。"`));
						}
						break;
					case "humiliation":
						r.push(Spoken(slave, `那里有一扇朝向走廊的窗户，对吧？ ${(V.MadamID !== 0) ? `Do you think ${S.Madam.slaveName} would let me` : `Could I`}在那里被操？在所有人都能看到我为了钱被操的地方？"`));
						break;
					case "buttslut":
						r.push(
							Spoken(slave, `I mean,"`),
							`而${he}挪动着${his}的重心，${his}的心思显然放在${his}后门上，`
						);
						if (slave.attrXX > slave.attrXY) {
							r.push(Spoken(slave, `"肯定有女士想要肛交一个妓女吧？至少，我真的希望有。"`));
						} else {
							r.push(Spoken(slave, `"其他奴隶告诉我，那里的妓女整天整夜都被fuck入肛门。听起来挺好玩的。"`));
						}
						break;
					case "boobs":
						r.push(
							Spoken(slave, `I mean,"`),
							`而${he}让${his}的胸部微微挺出，`
						);
						if (slave.attrXX > slave.attrXY) {
							r.push(
								Spoken(slave, `"我听说其他奴隶说，那里有一位好心的女士每天早上都会去，花钱让一名妓女吸她的乳头，大约一小时。我，"`),
								`${he} 舔了舔 ${his} 的嘴唇，`,
								Spoken(slave, `"could do that."`)
							);
						} else {
							r.push(Spoken(slave, `"其他奴隶告诉我，那里的妓女经常被 tittyfucked。听起来对我来说很有趣。"`));
						}
						break;
					case "pregnancy":
						r.push(
							Spoken(slave, `I mean,"`),
							`${he} says meditatively,`
						);
						if (slave.attrXX > slave.attrXY) {
							r.push(Spoken(slave, `“我听其他奴隶说，有个怀孕的女士每晚都去那里，花钱让一个妓女抱着她。只是抱着，一整晚。那听起来有点难，只是抱着，但我觉得我可以做到。”`));
						} else if (slave.vagina === -1) {
							r.push(Spoken(slave, `"既然都是无保护措施的性行为，我体内肯定会有大量的精液。我好奇需要多少精液才能让肛门怀孕？不管怎样，我都会尝试的。"`));
						} else if (isFertile(slave, true)) {
							r.push(Spoken(slave, `"因为是无套性行为，我体内会有大量的精液。我想知道需要多少精液才能让我这个可怜的子宫怀孕？"`));
						} else if (slave.pregKnown === 1) {
							r.push(Spoken(slave, `"我要成为一个怀孕的妓女。这真的很他妈性感。"`));
						} else if (slave.preg > 0) {
							r.push(Spoken(slave, `"因为是无套性行为，我体内会有大量的精液。我想知道需要多少精液才能让我这个可怜的子宫怀孕？"`));
						} else if (slave.ovaries === 1 && slave.pubertyXX === 0) {
							r.push(Spoken(slave, `"我迫不及待想怀孕。那会非常他妈性感。"`));
						} else {
							r.push(Spoken(slave, `“我听其他奴隶说，有个怀孕的女士每晚都去那里，花钱让一个妓女抱着她。只是抱着，一整晚。那听起来有点难，只是抱着，但我觉得我可以做到。”`));
						}
						break;
					case "dom":
						r.push(Spoken(slave, `我从其他奴隶那里听说，有些市民会带他们的女孩去那里。只是为了让他们从妓女那里接受性交。"`));
						break;
					case "sadist":
						r.push(Spoken(slave, `我从其他奴隶那里听说，有些市民会带他们的女孩去那里。因为没有人比妓女更懂得如何伤害一个婊子。" ${He} 发抖。`));
				}
			} else {
				switch (slave.fetish) {
					case "submissive":
						r.push(`${He}比划着表示${he}将任由${his}的顾客摆布。${His}的眼神有些失焦，因为${he}显然开始幻想了。`);
						break;
					case "masochist":
						r.push(`${He}比划着表示${he}大概会被${his}的一些顾客粗暴对待，而且${his}酸痛的孔洞将得不到休息。${His}的眼中闪着不健康的光芒，因为${he}显然开始幻想了。`);
						break;
					case "cumslut":
						r.push(`${He} 无意识地舔了舔${his}嘴唇，并示意`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`tonguing a clit.`);
						} else {
							r.push(`sucking cock.`);
						}
						break;
					case "humiliation":
						r.push(`${He} 比划着，问 ${he} 是否可以在那里当众被fuck。`);
						break;
					case "buttslut":
						r.push(`${He}挪动${his}身体的重心，${his}的心思明显在${his}的后门上，然后做了个手势`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`是否有任何女孩愿意操 ${him} 的屁股。`);
						} else {
							r.push(`知道妓女在那里接受肛交，而${he}迫不及待想要加入她们`);
						}
						break;
					case "boobs":
						r.push(`${He} 微微挺起 ${his} 胸膛并做手势`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`那 ${he} 听说每天都有个女人来，只是为了让人吸她的乳头。${He} 舔着 ${his} 的嘴唇，显然在享受这个想法。`);
						} else {
							r.push(`${he} 知道乳交在那里很受欢迎，迫不及待地想把 ${his} 那一对拿去出售。`);
						}
						break;
					case "pregnancy":
						r.push(`${He} gestures`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`听说 ${he} 听说有个怀孕的妇女每晚都来，花钱让妓女陪她睡觉。${He} 问 ${he} 是否就是那个 ${girl}。`);
						} else if (slave.vagina === -1) {
							r.push(`有多少 ${he} 希望 ${he} 能从所有这些精液中怀孕，毕竟 ${he} 的屁股很快就要被打得遍体鳞伤了 ${his}。`);
						} else if (isFertile(slave, true)) {
							r.push(`知道${he}清楚所有性行为都是不戴套的。从${his}的眼神中，你能看出${he}正在琢磨，某个男人的种子要多久才能在${him}体内生根。`);
						} else if (slave.pregKnown === 1) {
							r.push(`评价${he}认为怀孕妓女有多性感。`);
						} else if (slave.preg > 0) {
							r.push(`知道${he}清楚所有性行为都是不戴套的。从${his}的眼神中，你能看出${he}正在琢磨，某个男人的种子要多久才能在${him}体内生根。`);
						} else if (slave.ovaries === 1 && slave.pubertyXX === 0) {
							r.push(`${he}对${he}开始${his}月经周期的那一天有多兴奋。${he}甚至能看到${his}的第一次月经吗，还是${he}产生的每一颗卵子都会被受精？`);
						} else {
							r.push(`那 ${he} 听说有个怀孕的妇人每晚都来，花钱让妓女陪她睡觉。${He} 希望有一天 ${he} 会被选中。`);
						}
						break;
					case "dom":
						r.push(`${He} 比划着表示，${he} 知道市民有时会把他们的玩具带到那里，就为了让那些玩具被妓女推来搡去。${He} 希望那是真的。非常希望。`);
						break;
					case "sadist":
						r.push(`${He} 比划着，表示 ${he} 知道有时候市民会把他们的玩具带到这里来受罚。${He} 兴奋得发抖。`);
				}
			}
		} else {
			r.push(`${He} looks`);
			if (canTalk(slave)) {
				r.push(
					`determined.`,
					Spoken(slave, `"${Master}，我会尽我所能做一个好妓女，让很多市民为我的身体支付大笔的钱。"`)
				);
			} else {
				r.push(`态度坚决，并示意${he}会尽${his}最大努力让大量市民付费使用${him}。`);
			}
		}
	} else if (slave.devotion > 20 || (slave.devotion >= -20 && slave.trust < -20 && slave.trust >= -50)) {
		if (canTalk(slave)) {
			if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish !== Fetish.NONE) {
				r.push(`${He} 看起来既谨慎又兴奋。`);
				switch (slave.fetish) {
					case "submissive":
						r.push(
							Spoken(slave, `“${Master}，顾客付了钱让我做什么，我就得做什么，对吧？”`),
							`${His} 双眼有些失焦。`,
							Spoken(slave, `“而且，他们会把我按住……”`),
							`${He} trails off.`
						);
						break;
					case "masochist":
						r.push(
							Spoken(slave, `"${Master}，当一名妓女很难吧？当我累了或疼痛时，我仍然会被卖掉。即使我再也不想做爱了。"`),
							`${His} 双眼闪烁着病态的光芒。`
						);
						break;
					case "cumslut":
						if (slave.attrXX > slave.attrXY) {
							r.push(Spoken(slave, `"${Master}，我听说那里有些不错的女士会在午餐时间提供口交。"`));
						} else {
							r.push(Spoken(slave, `“${Master}，口交的事。只是口交而已。就这些。”`));
						}
						break;
					case "humiliation":
						r.push(Spoken(slave, `"${Master}，那里有一扇朝向走廊的窗户，对吧？${(V.MadamID !== 0) ? `Do you think ${S.Madam.slaveName} would let me` : `Could I`}在那里被操？在所有人都能看到我为了钱被操的地方？"`));
						break;
					case "buttslut":
						r.push(
							Spoken(slave, `"${Master}, uh,"`),
							`而${he}挪动着${his}的重心，${his}的心思显然放在${his}后门上，`
						);
						if (slave.attrXX > slave.attrXY) {
							r.push(Spoken(slave, `"肯定有女士想要肛交一个妓女吧？至少，我真的希望有。"`));
						} else {
							r.push(Spoken(slave, `"其他奴隶告诉我，那里的妓女整天整夜都被fuck入肛门。听起来挺好玩的。"`));
						}
						break;
					case "boobs":
						r.push(
							Spoken(slave, `"${Master},"`),
							`${He} 微微挺起 ${his} 胸膛并做手势`
						);
						if (slave.attrXX > slave.attrXY) {
							r.push(`那 ${he} 听说每天都有个女人来，只是为了让人吸她的乳头。${He} 舔着 ${his} 的嘴唇，显然在享受这个想法。`);
						} else {
							r.push(`${he} 知道乳交在那里很受欢迎，迫不及待地想把 ${his} 那一对拿去出售。`);
						}
						break;
					case "pregnancy":
						if (slave.attrXX > slave.attrXY) {
							r.push(Spoken(slave, `“${Master}，我从那里的其他奴隶那里听说，有个怀孕的女士每晚都去那里，花钱让一个妓女抱着她。只是抱着，一整晚。那会有点难，只是抱着，但我觉得我可以做到。”`));
						} else if (slave.vagina === -1) {
							r.push(Spoken(slave, `"${Master}，因为是无套性行为，我体内将会充满大量的精液。我想知道需要多少精液才能让肛门怀孕？不管怎样，我打算试试。"`));
						} else if (isFertile(slave, true)) {
							r.push(Spoken(slave, `"${Master}，因为是无套性交，我体内会积攒大量的精液。我想知道需要多少精液才能让我这个可怜的子宫怀孕？"`));
						} else if (slave.pregKnown === 1) {
							r.push(Spoken(slave, `"${Master}，我打算当个怀孕的妓女。这真的很他妈性感。"`));
						} else if (slave.preg > 0) {
							r.push(Spoken(slave, `"${Master}，因为是无套性交，我体内会积攒大量的精液。我想知道需要多少精液才能让我这个可怜的子宫怀孕？"`));
						} else if (slave.ovaries === 1 && slave.pubertyXX === 0) {
							r.push(Spoken(slave, `"${Master}，我迫不及待地想怀孕。那会非常性感。"`));
						} else {
							r.push(Spoken(slave, `“${Master}，我从那里的其他奴隶那里听说，有个怀孕的女士每晚都去那里，花钱让一个妓女抱着她。只是抱着，一整晚。那会有点难，只是抱着，但我觉得我可以做到。”`));
						}
						break;
					case "dom":
						r.push(Spoken(slave, `"${Master}，我从其他奴隶那里听说有些市民会带他们的女孩去那里。只是为了让他们从妓女那里接受插入。"`));
						break;
					case "sadist":
						r.push(Spoken(slave, `“${Master}，我从其他奴隶那里听说有些市民会带他们的女孩去那里。因为没有人比妓女更懂得如何伤害一个婊子。” ${He}发抖。`));
				}
			} else if (slave.sexualFlaw !== "none") {
				r.push(
					Spoken(slave, `"Yes, ${Master},"`),
					`${he}顺从地说。${He}犹豫着，神色担忧。`
				);
				switch (slave.sexualFlaw) { // FIXME: needs text for paraphilias, or they need a different branch; probably the same thing is needed in other branches too
					case "hates oral":
						r.push(
							Spoken(slave, `"我——我会得——得在那里吸好多鸡巴，是吧。"`),
							`${He}紧张地咽了口唾沫。${His}的下唇颤抖着，${he}竭尽${his}所能，不让自己在你面前哭出来。`
						);
						break;
					case "hates anal":
						r.push(
							Spoken(slave, `“客、客户真的会把我屁眼操翻，对吧。”`),
							`${He}`
						);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs`);
							} else {
								r.push(`hands`);
							}
						} else {
							r.push(`无意识地伸手绕到${himself}身后，没能完全用${his} ${hands}遮住${his}的肛门。${His}的下唇颤抖着，${he}尽${his}最大努力不在你面前哭出来。`);
						}
						break;
					case "hates penetration":
						r.push(
							Spoken(slave, `"顾客真的会把我弄得很疼，对吧。"`),
							`${He}`
						);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else if (slave.vagina > 0) {
							r.push(`无意识地让${his} ${hands}垂落到${his}的胯部，却又接住${himself}，没能完全遮住${his}的阴部。`);
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(`${His}的下唇颤抖着，${he}尽了${his}最大的努力，不在你面前哭出来。`);
						break;
					case "repressed":
						r.push(
							Spoken(slave, `"当妓女是一种罪孽，"`),
							`${he} 小声地 ${say}s，一半是对 ${himself} 说的。`,
							Spoken(slave, `“我、我会变得很、很脏。我要下、下地狱了。”`),
							`${He}开始低声哭泣。`,
							Spoken(slave, `"对、对不起，${Master}。我会尽力的。"`)
						);
						break;
					case "idealistic":
						r.push(
							Spoken(slave, `"我要被卖去卖身了，"`),
							`${he} 小声地 ${say}s，一半是对 ${himself} 说的。`,
							Spoken(slave, `"男人们会付钱，然后他们就要、就要把鸡巴插进我身体里，然后他们就会离开。"`),
							`${He}开始低声哭泣。`,
							Spoken(slave, `"对、对不起，${Master}。我会尽力的。"`)
						);
						break;
					case "shamefast":
						r.push(
							Spoken(slave, `"我要去妓院当肉了，"`),
							`${he} 小声地 ${say}s，一半是对 ${himself} 说的。`,
							Spoken(slave, `"我要站在那里，和其他奴隶一样赤身裸体，男人会挑选我，然后使用我的身体。一遍又一遍。"`),
							`${He}开始低声哭泣。`,
							Spoken(slave, `"对、对不起，${Master}。我会尽力的。"`)
						);
						break;
					case "apathetic":
						r.push(
							Spoken(slave, `“那我猜我就躺那儿吧，”`),
							`${he}轻声叹息，一半是说给${himself}听的。`,
							Spoken(slave, `"一个男人会付钱，然后他会进入我的房间，我躺在床上，他会把他的阴茎插进我体内，射精后离开。然后下一个男人会进来。"`),
							Spoken(slave, `${He}开始低声哭泣。`),
							Spoken(slave, `"对、对不起，${Master}。我会尽力的。"`)
						);
						break;
					case "crude":
						r.push(
							Spoken(slave, `"Okay,"`),
							`${he} ${say}s，思索着。`,
							Spoken(slave, `“我可怜的后穴要变成一条精液下水道了。”`),
							`${He} looks doubtful.`,
							Spoken(slave, `“我是不是不该那么说，${Master}？”`)
						);
						break;
					case "judgemental":
						r.push(
							Spoken(slave, `"Gross,"`),
							`${he}简短地${say}。`,
							Spoken(slave, `"好吧，我再也见不到帅气的男孩了。只能和那些肥硕、可怜的、光顾妓女的家伙们在一起了。真他妈的。"`),
						);
						break;
				}
			} else {
				r.push(
					`${He} 努力鼓起勇气。`,
					Spoken(slave, `"${Master}, 我会尽我所能做一个好妓女。"`),
					`然后，${he}半对着${himself}，小声补充道，`,
					Spoken(slave, `"I can do this."`)
				);
			}
		} else {
			if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish !== Fetish.NONE) {
				r.push(`${He} 看起来既谨慎又兴奋。`);
				switch (slave.fetish) {
					case "submissive":
						r.push(`${His}的眼神有些失焦，随后${he}猛地回过神来，示意${he}将不得不做他们想做的任何事。${His}的注意力再次动摇。`);
						break;
					case "masochist":
						r.push(`${He} 比划着问，妓院里的妓女酸痛时能不能休息。你还没来得及告诉${him}不行，${his}的眼睛就泛起病态的光，${he}表示，如果会疼，${he}会更喜欢。`);
						break;
					case "cumslut":
						if (slave.attrXX > slave.attrXY) {
							r.push(`${He} 打手势表示 ${he} 听说有传言说，一些女士会在午餐时间顺路过来快速口交。`);
						} else {
							r.push(`当口水开始从${his}嘴里流出时，很明显${he}已经迫不及待想开始吮吸了。`);
						}
						break;
					case "humiliation":
						r.push(`${He}问是否有扇窗户可以让${he}待在那里供所有人观看。`);
						break;
					case "buttslut":
						r.push(`${He}挪动${his}身体的重心，${his}的心思明显在${his}的后门上，然后做了个手势`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`是否有任何女孩愿意操 ${him} 的屁股。`);
						} else {
							r.push(`知道妓女在那里接受肛交，而${he}迫不及待想要加入她们`);
						}
						break;
					case "boobs":
						r.push(`${He} 微微挺起 ${his} 胸膛并做手势`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`那 ${he} 听说每天都有个女人来，只是为了让人吸她的乳头。${He} 舔着 ${his} 的嘴唇，显然在享受这个想法。`);
						} else {
							r.push(`${he} 知道乳交在那里很受欢迎，迫不及待地想把 ${his} 那一对拿去出售。`);
						}
						break;
					case "pregnancy":
						r.push(`${He} gestures`);
						if (slave.attrXX > slave.attrXY) {
							r.push(`听说 ${he} 听说有个怀孕的妇女每晚都来，花钱让妓女陪她睡觉。${He} 问 ${he} 是否就是那个 ${girl}。`);
						} else if (slave.vagina === -1) {
							r.push(`有多少 ${he} 希望 ${he} 能从所有这些精液中怀孕，毕竟 ${he} 的屁股很快就要被打得遍体鳞伤了 ${his}。`);
						} else if (isFertile(slave, true)) {
							r.push(`知道${he}清楚所有性行为都是不戴套的。从${his}的眼神中，你能看出${he}正在琢磨，某个男人的种子要多久才能在${him}体内生根。`);
						} else if (slave.pregKnown === 1) {
							r.push(`评价${he}认为怀孕妓女有多性感。`);
						} else if (slave.preg > 0) {
							r.push(`知道${he}清楚所有性行为都是不戴套的。从${his}的眼神中，你能看出${he}正在琢磨，某个男人的种子要多久才能在${him}体内生根。`);
						} else if (slave.ovaries === 1 && slave.pubertyXX === 0) {
							r.push(`${he}对${he}开始${his}月经周期的那一天有多兴奋。${he}甚至能看到${his}的第一次月经吗，还是${he}产生的每一颗卵子都会被受精？`);
						} else {
							r.push(`那 ${he} 听说有个怀孕的妇人每晚都来，花钱让妓女陪她睡觉。${He} 希望有一天 ${he} 会被选中。`);
						}
						break;
					case "dom":
						r.push(`${He} 比划着表示，${he} 知道市民有时会把他们的玩具带到那里，就为了让那些玩具被妓女推来搡去。${He} 希望那是真的。非常希望。`);
						break;
					case "sadist":
						r.push(`${He} 比划着，表示 ${he} 知道有时候市民会把他们的玩具带到这里来受罚。${He} 兴奋得发抖。`);
				}
			} else if (slave.sexualFlaw !== "none") {
				r.push(`${He}顺从地点点头，随后犹豫起来，${his}脸上露出担忧的神色。`);
				switch (slave.sexualFlaw) {
					case "hates oral":
						r.push(`${He}一边紧张地吞咽，一边缓缓比划着询问那里是否流行口交。${His}的下唇开始颤抖，${he}尽${his}所能，不在你面前哭出来。`);
						break;
					case "hates anal":
						r.push(`${He}缓慢地做出手势，询问那里是否流行肛交，并且`);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(`${His}的下唇颤抖着，${he}尽了${his}最大的努力，不在你面前哭出来。`);
						break;
					case "hates penetration":
						r.push(`${He} 慢慢地做手势表示 ${he} 明白顾客会期待与 ${him} 发生关系和`);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else if (slave.vagina > 0) {
							r.push(`无意识地让${his} ${hands}垂落到${his}的胯部，却又接住${himself}，没能完全遮住${his}的阴部。`);
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(`${His}的下唇颤抖着，${he}尽了${his}最大的努力，不在你面前哭出来。`);
						break;
					case "repressed":
						r.push(`${He}颤抖着比划说${he}会成为罪人，但如果这是你想要的，${he}会照做。${He}开始低声哭泣。`);
						break;
					case "idealistic":
						r.push(`${He} 颤抖地示意，${he} 会尽 ${his} 所能去取悦任何使用 ${him} 的男人。${He} 开始轻声哭泣。`);
						break;
					case "shamefast":
						r.push(`${He}颤抖着比划着，表示${he}会尽${his}最大的努力，用${his}赤裸的身体吸引男人、招揽路人。${He}开始默默哭泣。`);
						break;
					case "apathetic":
						r.push(`${He} 摇摇晃晃地比划着，表示 ${he} 就是 ${his} 最好的选择。${He} 开始悄悄地哭泣。`);
						break;
					case "crude":
						r.push(`${He}比划着说，${his}的身体在一整天的操弄之后会变得多么污秽。${He}停顿了一会儿，拿不准${he}是不是不该那么说。`);
						break;
					case "judgemental":
						r.push(`${He} 向 ${his} 示意，只有最可悲的失败者现在才会去操 ${him}。${He} 停顿了片刻，不确定 ${he} 是否不该说那话。`);
				}
			} else {
				r.push(`${He}装出一副勇敢的样子，比划着表示${he}会尽${his}所能。当你送${him}离开时，你瞥见${him}正试图安抚${himself}。`);
			}
		}
	} else if (slave.trust < -20) {
		if (canTalk(slave)) {
			if (slave.sexualFlaw !== "none") {
				r.push(
					Spoken(slave, `"Yes, ${Master},"`),
					`${he}机械地说道。${He}被吓得不轻，小声说道，一半是对${himself}说的，`
				);
				switch (slave.sexualFlaw) {
					case "hates oral":
						r.push(
							Spoken(slave, `"我——我得吸好多鸡巴，对吧。"`),
							`${He} 咽了口唾沫，因恐惧试图控制 ${himself}，但最终还是喘着气说，`,
							Spoken(slave, `"天啊，我好害怕，"然后放声大哭。`)
						);
						break;
					case "hates anal":
						r.push(
							Spoken(slave, `“客、客户真的会把我屁眼操翻，对吧。”`),
							`${He}`
						);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(
							`${His}的下唇颤抖，${he}出于恐惧试图控制${himself}，但最终还是喘息着说出：`,
							Spoken(slave, `"Oh God, I'm scared,"`),
							`并突然哭了起来。`
						);
						break;
					case "hates penetration":
						r.push(
							Spoken(slave, `"顾客真的会把我弄得很疼，对吧。"`),
							`${He}`
						);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else if (slave.vagina > 0) {
							r.push(`无意识地让${his} ${hands}垂落到${his}的胯部，却又接住${himself}，没能完全遮住${his}的阴部。`);
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(
							`${His}的下唇颤抖着，${he}出于恐惧试图控制${himself}，但最终还是喘息着说出：`,
							Spoken(slave, `"Oh God, I'm scared,"`),
							`并突然哭了起来。`
						);
						break;
					case "repressed":
						r.push(
							Spoken(slave, `"当妓女是一种罪孽，"`),
							`${he} 小声地 ${say}s，一半是对 ${himself} 说的。`,
							Spoken(slave, `“我、我会变得很、很脏。我要下、下地狱了。”`),
							`${He}开始低声哭泣。${He}出于恐惧试图让${himself}重新镇定下来，但最后还是嚎啕大哭，`,
							Spoken(slave, `"噢，上帝，对不起，请、请原谅我，上帝，"`),
							`并抽泣起来。`
						);
						break;
					case "idealistic":
						r.push(
							Spoken(slave, `"我要被卖去卖身了，"`),
							`${he} 小声地 ${say}s，一半是对 ${himself} 说的。`,
							Spoken(slave, `"男人们会付钱，然后他们就要、就要把鸡巴插进我身体里，然后他们就会离开。"`),
							`${He}开始放声大哭。`,
							Spoken(slave, `"对、对不起，${Master}。请、请不要打我。我会做的。"`)
						);
						break;
					case "shamefast":
						r.push(
							Spoken(slave, `"我要去妓院当肉了，"`),
							`${he} 小声地 ${say}s，一半是对 ${himself} 说的。`,
							Spoken(slave, `"我要站在那里，和其他奴隶一样赤身裸体，男人会挑选我，然后使用我的身体。一遍又一遍。"`),
							`${He}开始放声大哭。`,
							Spoken(slave, `"对、对不起，${Master}。请、请不要打我。我会做的。"`)
						);
						break;
					case "apathetic":
						r.push(
							Spoken(slave, `“那我猜我就躺那儿吧，”`),
							`${he}轻声叹息，一半是说给${himself}听的。`,
							Spoken(slave, `"一个男人会付钱，然后他会进入我的房间，我躺在床上，他会把他的阴茎插进我体内，射精后离开。然后下一个男人会进来。"`),
							`${He}开始轻声哭泣。“对、对不起，${Master}。请、请不要打我。我会乖乖接受的。”`
						);
						break;
					case "crude":
						r.push(
							Spoken(slave, `"Okay,"`),
							`${he} ${say}s，思索着。`,
							Spoken(slave, `“我可怜的后穴要变成一条精液下水道了。”`),
							`${He} looks doubtful.`,
							Spoken(slave, `“我是不是不该那么说，${Master}？”`)
						);
						break;
					case "judgemental":
						r.push(
							Spoken(slave, `"Gross,"`),
							`${he}简短地${say}。`,
							Spoken(slave, `"好吧，我再也见不到帅气的男孩了。只能和那些肥硕、可怜的、光顾妓女的家伙们在一起了。真他妈的。"`)
						);
				}
			} else {
				r.push(
					`${He} 尽 ${his} 最大努力控制 ${himself} 以避免惩罚。`,
					Spoken(slave, `"${Master}, I will."`),
					`${He} holds ${himself} together until you dismiss ${him}; as ${he} 转身离开时，眼泪迅速涌出，并且 ${he} 差点撞上门框，在 ${his} way out${(canSee(slave)) ? ", blind with weeping" : ""}.`
				);
			}
		} else {
			if (slave.sexualFlaw !== "none") {
				r.push(`${He}自动做出同意的示意。${He}吓得不轻，小心翼翼地继续`);
				switch (slave.sexualFlaw) {
					case "hates oral":
						r.push(`问${he}是不是得吸很多鸡巴。${He}咽了口唾沫，出于恐惧努力控制着${himself}，但最终还是失控，放声大哭起来。`);
						break;
					case "hates anal":
						r.push(`通过问${he}是否会被经常操屁股。${He}`);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(`${His}的下唇颤抖，${he}因恐惧而试图控制${himself}，但最终还是失去镇定，放声大哭。`);
						break;
					case "hates penetration":
						r.push(`通过询问 ${he} 是否会一直被 fuck。 ${He}`);
						if (!hasAnyArms(slave)) {
							r.push(`不自在地挪了挪，下意识地尽量护住${his}的臀部，${he}也只能尽量做到不`);
							if (isAmputee(slave)) {
								r.push(`limbs.`);
							} else {
								r.push(`hands.`);
							}
						} else if (slave.vagina > 0) {
							r.push(`无意识地让${his} ${hands}垂落到${his}的胯部，却又接住${himself}，没能完全遮住${his}的阴部。`);
						} else {
							r.push(`不自觉地绕到${himself}身后，用${his} ${hands}并未完全遮住${his}的肛门。`);
						}
						r.push(`${His}的下唇颤抖，${he}因恐惧而试图控制${himself}，但最终还是失去镇定，放声大哭。`);
						break;
					case "repressed":
						r.push(`认为当妓女是一种罪。${He}开始悄悄地哭泣。${He}试图让${himself}重新冷静下来，出于恐惧，但最终尖叫并融化在祈祷和哭泣中。`);
						break;
					case "idealistic":
						r.push(`说性爱应该与所爱之人发生，而不是随便哪个男人。${He}开始放声大哭，恳求你不要打${him}。`);
						break;
					case "shamefast":
						r.push(`那 ${he} 不想在男人挑选时被脱光衣服。${He} 开始公开哭泣，恳求你不要打 ${him}。`);
						break;
					case "apathetic":
						r.push(`${he}只需躺在那里承受一切。${He}开始低声哭泣。`);
						break;
					case "crude":
						r.push(`通过询问男人是否喜欢与一个被彻底种满精液的洞交配。${He} 暂停了一下，怀疑是否 ${he} 应该说那句话。`);
						break;
					case "judgemental":
						r.push(`通过表达${his}对常光顾妓院的男人的失望。`);
				}
			} else {
				r.push(
					`${He} does ${his} best to control ${himself} and avoid punishment, nodding ${his} 头部。 ${He} holds ${himself} together until you dismiss ${him}; as ${he} 转身离开时，眼泪迅速涌出，并且 ${he} 差点撞上门框，在 ${his} way out${(canSee(slave)) ? ", blind with weeping" : ""}.`);
			}
		}
	} else {
		r.push(`${He} manages to`);
		if (canTalk(slave)) {
			r.push(
				`get`,
				Spoken(slave, `"Oh fuck n-"`),
				`out`
			);
		} else if (hasAnyArms(slave)) {
			r.push(`朝你比了个极其无礼的手势`);
		} else {
			r.push(`做出一个极其无礼的手势`);
		}
		r.push(`在合规系统启动、${he}被击倒在地之前。预料到这一点，你已经`);
		if (V.MadamID !== 0) {
			r.push(S.Madam.slaveName);
		} else {
			r.push(`另一个更顺从的奴隶`);
		}
		r.push(`准备将${him}带走。需要几百个顾客，但被卖到妓院遭受强奸应该能打消${him}的抵抗。`);
	}
	App.Events.addParagraph(node, r);
	return node;
};
