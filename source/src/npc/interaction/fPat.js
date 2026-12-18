/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fPat = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, woman, girl, wife
	} = getPronouns(slave);

	const {title: Master, say: say} = getEnunciation(slave);

	const {
		hisP, womanP,
	} = getPronouns(V.PC).appendSuffix("P");

	slave.partners.add(SID.PC);
	const isBald = slave.hStyle.includes("bald") || slave.bald === 1;

	r.push(`你让${slave.slaveName}去`);
	if (!hasAnyLegs(slave)) {
		r.push(`让另一名奴隶把${him}扶到你的桌上。`);
	} else if (tooBigBreasts(slave)) {
		r.push(`让另一个奴隶帮助${him}抬起${his}的乳房，这样${he}就能靠近你。`);
	} else if (tooBigBelly(slave)) {
		r.push(`让另一名奴隶帮忙为 ${him} 托起 ${his} 的肚子，好让 ${he} 能靠近你。`);
	} else if (tooBigButt(slave)) {
		r.push(`让另一名奴隶帮${him}托起${his}的臀部，好让${he}能靠近你。`);
	} else if (tooBigDick(slave)) {
		r.push(`让另一个奴隶帮助${him}抬起${his}的阴茎，这样${he}就能靠近你。`);
	} else if (tooBigBalls(slave)) {
		r.push(`让另一名奴隶帮忙为 ${him} 托起 ${his} 的睾丸，好让 ${he} 能靠近你。`);
	} else if (tooFatSlave(slave)) {
		r.push(`让另一个奴隶帮${him}起来，这样${he}就能靠近你。`);
	} else {
		r.push(`向你的方向靠近。`);
	}

	/* approach*/

	if (slave.fetish === Fetish.MINDBROKEN && slave.relationship !== -3) {
		r.push(`${He} 机器人般地服从。${He} 记得当 ${getWrittenTitle(slave)} 的命令没有被遵守时，会有惩罚。`);
	} else if (slave.relationship === -2) {
		r.push(`${He}急切地照做，很高兴能靠近${his}渴望的对象。等${he}靠近后，你用手掌捧住${his}的脸，深情地凝视`);
		if (canSee(slave)) {
			r.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense look from the ${womanP} ${he} loves overwhelming, and ${his} 片刻之后，目光向下瞟去。`);
		} else {
			r.push(`落在${his}脸上。${He}觉得来自${womanP} ${he}所爱之人的炽热目光令人难以承受，片刻后便移开了视线。`);
		}
		r.push(`${He} blushes furiously.`);
	} else if (slave.relationship === -3) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} 机械地服从了。${He} 记得当 ${getWrittenTitle(slave)} 的命令没有被遵守时，就会有惩罚。当 ${he} 靠近时，你用手掌托住 ${his} 的脸，凝视着 ${his} 空洞的 ${App.Desc.eyesColor(slave)}。${He} 没有任何反应`);
		} else if (slave.devotion+slave.trust >= 175) {
			r.push(`${He} 以一种 ${wife} 的方式顺从，移动 ${his} 的身体，当 ${he} 靠近时，以激发你最强烈的欲望，渴望接近那位与 ${him} 结婚的 ${womanP}。一旦 ${he} 靠近，你用手掌捧住 ${his} 的脸，凝视`);
			if (canSee(slave)) {
				r.push(`深深注视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自与 ${womanP} 结婚的 ${he} 的凝视令人鼓舞，于是低头微笑，用 ${his} 的目光扫过你的`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom.`);
				} else {
					r.push(`胸口。`);
				}
			} else {
				r.push(`落在${his}脸上。${He}觉得来自${womanP} ${he}配偶的专注目光是一种肯定，便微笑着低下头。`);
			}
		} else if (slave.devotion < -20 && slave.trust > 20) {
			r.push(`${He} 照做了。待 ${he} 靠近，你用双手捧住 ${his} 的脸庞，静下心来深深凝视`);
			if (canSee(slave)) {
				r.push(`进入 ${his} 悲伤的 ${App.Desc.eyesColor(slave)}。${He} 发现来自与 ${womanP} 强制结婚的 ${he} 的凝视过于令人不安，于是移开了视线。`);
			} else {
				r.push(`落在${his}脸上。${He}能感受到${womanP} ${he}的强制婚姻对象投来的强烈目光，感到十分困扰。${He}迅速转过${his}的脸。`);
			}
		} else if (slave.devotion < -20) {
			r.push(`${He}因恐惧而顺从。一旦${he}靠近，你便用双手捧住${his}颤抖的脸，花片刻深深凝视`);
			if (canSee(slave)) {
				r.push(`落在${his}泪流满面的${App.Desc.eyesColor(slave)}上。${He}发现${womanP} ${he}的强制婚姻对象投来的目光令人恐惧，迅速移开了视线。`);
			} else {
				r.push(`落在${his}泪痕斑斑的脸上。${He}能感受到${womanP} ${he}的强制婚姻对象投来的强烈目光，令人毛骨悚然，导致${him}只看了一眼后就迅速转过了${his}的脸。`);
			}
		} else {
			r.push(`${He}顺从地照做了。等${he}靠近后，你用手掌捧住${his}的脸，花了一点时间深情地凝视`);
			if (canSee(slave)) {
				r.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense look from the ${womanP} ${he}'s 嫁给了一个令人安心的人，带着淡淡的微笑低下头，跑着 ${his} eyes over your`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom.`);
				} else {
					r.push(`胸口。`);
				}
			} else {
				r.push(`在${his}脸上。来自${womanP} ${he}的配偶那专注的眼神让${him}感到安心，而${he}则低头带着一丝微笑。`);
			}
		}
	} else if (slave.devotion > 75) {
		r.push(`${He}急忙照做，很高兴能靠近你。等${he}靠近后，你用手掌捧住${his}的脸，花了一点时间深情地凝视`);
		if (canSee(slave)) {
			r.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense look from ${his} beloved ${getWrittenTitle(slave)} disconcerting, and ${his} 片刻之后，目光向下瞟去。`);
		} else {
			r.push(`在${his}脸上。${He}能感受到来自${his}心爱的${Master}那专注的眼神，这让人感到不安，让${him}在片刻之后移开目光，${his}的脸泛起了红晕。`);
		}
		r.push(`${He} blushes furiously.`);
	} else if (slave.devotion > 50) {
		r.push(`${He}急忙照做，很高兴能靠近你。等${he}靠近后，你用手掌捧住${his}的脸，花了一点时间深情地凝视`);
		if (canSee(slave)) {
			r.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense attention from ${his} ${getWrittenTitle(slave)} disconcerting, and ${he} 片刻之后低下头，脸红了。`);
		} else {
			r.push(`在${his}脸上。${He}发现来自${his} ${getWrittenTitle(slave)}的专注目光令人不安，这让${him}在片刻之后移开目光，脸上泛起了红晕。`);
		}
	} else if (slave.devotion > 20) {
		r.push(`${He}急忙照做，很高兴能靠近你。等${he}靠近后，你用手掌捧住${his}的脸，花了一点时间深情地凝视`);
		if (canSee(slave)) {
			r.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense attention from ${his} ${getWrittenTitle(slave)} worrying, and ${he} 片刻之后低下头，紧张地红了脸。`);
		} else {
			r.push(`upon ${his} 脸上。 ${He} finds the intense attention from ${his} ${getWrittenTitle(slave)} worrying, and ${he} 片刻之后低下头，紧张地红了脸。`);
		}
	} else if (slave.devotion < -20 && slave.trust >= 20) {
		r.push(`${He}明显在考虑违抗，但显然认为你的命令无害。${He}照${he}被告知的做了，`);
		if (canSee(slave)) {
			r.push(`在${he}这么做时挑衅地瞪着你。`);
		} else {
			r.push(`挑衅地朝你的方向瞪视。`);
		}
	} else if (slave.devotion >= -20 && slave.trust >= -20) {
		r.push(`${He}明显在考虑违抗，但决定服从这样一个看似无害的命令是安全的，至少目前如此。一旦${he}靠近，你双手捧住${his}的脸，花一点时间深深凝视`);
		if (canSee(slave)) {
			r.push(`进入${his} ${App.Desc.eyesColor(slave)}。${He}觉得来自${his}的强烈关注`);
			getWrittenTitle(slave);
			r.push(`令人不安，${he}片刻后低下头，${his}下唇因紧张而颤抖。`);
		} else {
			r.push(`upon ${his} 脸上。 ${He} finds the intense attention from ${his} ${getWrittenTitle(slave)} 满脸担忧，片刻之后转过身去, ${his} 下唇因紧张而颤抖。`);
		}
	} else if (slave.trust < -20) {
		r.push(`命令让${him}感到恐惧，但${he}更害怕不服从的后果，于是${he}顺从了。当${he}靠近时，你用手掌托住${his}的脸，花了一小会儿时间深情凝视`);
		if (canSee(slave)) {
			r.push(`进入${his} ${App.Desc.eyesColor(slave)}。仅仅僵持对视一瞬后，${he}便恐惧地低下头，开始吓得发抖，泪水无声地从${his}脸颊滑落。`);
		} else {
			r.push(`落在 ${his} 的脸上。两人的脸仅仅相对了一瞬，${he} 便恐惧地低下头，开始吓得发抖，泪水无声地顺着 ${his} 脸颊滑落。`);
		}
	} else {
		r.push(`${He}停顿了一下，显然在考虑是否要反抗，但最终决定节省${his}的体力去应对更艰难的命令，于是屈服了。当${he}靠近时，你用手掌托住${his}的脸，花了一小会儿时间深情凝视`);
		if (canSee(slave)) {
			r.push(`进入${his}的${App.Desc.eyesColor(slave)}。${He}回瞪着，但过了片刻，${he}在意志较量中落败，垂下了目光。`);
		} else {
			r.push(`在 ${his} 脸上。${He} 挑衅地看着你，但过了一会儿，${he} 输掉了意志的较量，低下了头。`);
		}
	}

	/* action */

	r.push(`你绕着${him}走动，逐渐靠近，并缓慢地将手放在${his}的头上。你让手在那里停留几秒钟，让${him}适应你的触碰。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`你温柔而深情地用手指抚过${his}的头，享受着这个精神崩溃的可怜奴隶无法反抗你的感觉。${He}起初对你的触碰略有反应，但很快就不再有任何反应。尽管如此，你仍继续小心翼翼地抚摸${his}`);
		if (isBald) {
			r.push(`shaven scalp,`);
		} else {
			r.push(`hair,`);
		}
		r.push(`当你轻轻将${his}的身体按向你的胸口${!hasAnyLegs(slave) ? ` and onto your lap` : ``}。你奴隶身体的温暖、抚摸${his}头部的动作，再加上${his}的呼吸声，让你感到越来越放松。`);
	} else if ((slave.relationship === -3) && slave.devotion+slave.trust >= 175) {
		r.push(`你温柔而爱怜地用手指抚过${his}的头，享受着你的奴隶完全心甘情愿臣服的感觉。${He}慢慢将${his}的身体越来越近地靠向你${!hasAnyLegs(slave) ? ` and finally onto your lap` : ``}，当${he}感受到你的爱抚时，你放松下来。当${he}把${his}的重量移到你胸口时，${he}感到一天中的种种压力都消散了，一声深沉而愉悦的叹息从${his}唇间逸出。你深情地微笑着，让身为生态建筑所有者的一切烦恼都消散，就像你的奴隶那样。此刻，仅仅此刻，你只是一个${womanP}且${hisP}、忠诚而满足的${wife}。`);
	} else if (slave.relationship === -2) {
		r.push(`你温柔地用手指轻抚着${his}的头，片刻间，欣赏着你的奴隶多么轻易地顺从你抚摸${his}头的欲望。${He}慢慢地将${his}的身体靠近你${!hasAnyLegs(slave) ? ` allowing you to move ${him} onto your lap` : ``}，当${he}感受到你的爱抚时，不禁放松下来。随着${his}的重量落到你身上，${his}身体里的所有压力都烟消云散，一声恭敬的轻叹从${his}抿起的双唇间逸出。你深情地微笑着，让身为生态建筑所有者的种种烦恼一并飘散，就像你的奴隶一样。此刻，仅仅此刻，你只是一个${womanP}、${hisP}虔诚而满足的仆人。`);
	} else if (slave.devotion > 50 && slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength > 60 && hasAnyArms(slave)) {
		r.push(`当你开始触碰${him}时，${he}对你微笑并握住你的手，跟随它的动作。你温柔地亲吻它，然后让它停在${his}头的一侧，继续你的抚慰。与那些更为顺从的奴隶不同，${slave.slaveName}在你的抚摸中主动参与，轻轻地引导你的手在${his}头上移动。你享受着${his}的手与你的手相触的感觉，以及${his}`);
		if (isBald) {
			r.push(`smooth scalp.`);
		} else {
			r.push(`hair.`);
		}
	} else if (slave.devotion > 50 && slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`${He}在你的触碰下僵硬了一下，但随着你的手在${his}头上带来的感觉，慢慢地放松下来。你温柔地用手指轻抚着${his}的头皮，享受着奴隶顺从的感觉。${He}温柔地、顺从地将${his}的头压向你的手，像一条狗。当你继续`);
		if (isBald) {
			r.push(`揉搓${his}剃光的光头，`);
		} else {
			r.push(`stroking ${his} hair,`);
		}
		r.push(`${he} 开始紧紧抓住 ${his} 的大腿，如果你仔细听，可以听到压抑的呜咽声。${He} 抬起头看着你，眼中满是爱慕，享受着作为 ${his} 主人宠物的 ${his} 心爱的 ${getWrittenTitle(slave)} 的纯粹行为。`);
	} else if (slave.devotion > 50) {
		r.push(`${He} 带着虔诚接受，向后靠在你的温柔抚摸中。你温柔而充满爱意地用手指轻抚 ${his} 的头部，享受着奴隶愿意放下 ${his} 的尊严接受抚摸的感觉。${He} 将 ${his} 的身体向后倾，把 ${himself} 抵在你身上。你可以感受到 ${his} 的身体传来的强烈热度`);
		if (V.PC.boobs >= 300) {
			r.push(`soft breasts.`);
		} else {
			r.push(`manly chest.`);
		}
		r.push(`你慢慢享受着……的感觉`);
		if (isBald) {
			r.push(`抚摸着奴隶光滑的头皮，`);
		} else {
			r.push(`手指轻柔地穿过你奴隶的头发，`);
		}
		r.push(`而你的奴隶在你这样做时开心地微笑。随着你继续抚慰，你能看到奴隶肩上的所有压力消散，你也感到自己的许多紧张开始融化。`);
	} else if (slave.devotion > 20) {
		r.push(`${He} 心甘情愿地接受了它。当你温柔而爱怜地用手指抚过 ${his} 的头，享受着你的奴隶翻涌的情绪，以及最终臣服的感觉时。你仍能感觉到相当大的动荡在`);
		if (slave.physicalAge > 30) {
			r.push(`${woman};`);
		} else {
			r.push(`${girl};`);
		}
		r.push(`${he}'s doing ${his} 作为奴隶的职责，顺从你的意愿，并且可能正挣扎于抵抗、服从，甚至也许是献身之情交织在一起，被迫涌上 ${his} mind by your touch. As you continue your ministrations, your slave slowly, and with more then a bit of uncertainty, finally starts to relax. ${He} looks at you with confusion and trepidation. Your eyes betray nothing however — you simply smile and press ${his} head into your`);
		if (V.PC.boobs >= 300) {
			r.push(`soft breasts,`);
		} else {
			r.push(`masculine chest,`);
		}
		r.push(`同时全程享受着你的那种感觉`);
		if (isBald) {
			r.push(`双手滑过${his}光滑的头。`);
		} else {
			r.push(`手指滑过${his}的头发。`);
		}
	} else if (slave.devotion < -20 && slave.trust >= 20) {
		r.push(`${He}对你的触碰没有反应，像雕像一样一动不动，${his}脸上仍是同样挑衅的表情。${He}仍然没有反应，即使你用指头拂过${his}头的一侧，或者当你`);
		if (isBald) {
			r.push(`抚摸${his}光滑的头。`);
		} else {
			r.push(`用手指穿过${his}的头发。`);
		}
		r.push(`${He}在你轻轻将拇指放在${his}嘴唇上时确实有所反应，但却是突然狠狠咬了你一口。你咒骂着收回手，检查了一下——${he}并没有咬得足够深以至于出血，但那片区域现在变得红肿起来。你愤怒地甩了${him}一记耳光，`);
		if (random(1, 100) > 80) {
			slave.minorInjury = either("black eye", "bruise", "split lip");
			r.push(`脸，给 ${him} 一个 <span class="health dec">${slave.minorInjury}。</span>`);
		} else {
			r.push(`脸上。`);
		}
	} else if (slave.devotion >= -20 && slave.trust < -20) {
		r.push(`${He}在你的触碰下恐惧地颤抖。当你温柔地用手指沿着${his}顺从的头抚摸下来时，你欣赏到这个奴隶顺从的表现，${his}渴望避免惩罚的心情让${him}变得僵硬，${his}的紧张情绪显而易见。你继续抚摸着${him}，享受着${his}的恐惧，而身体的亲密感也逐渐发挥作用。${He}开始放松，${his}的抵抗逐渐减弱，${his}的眼睛也开始闭上。你的手继续温柔地抓挠着${his}的头皮，你同样享受着这种感觉，以及对这个无助奴隶的掌控感。轻柔而缓慢，以免吓到${him}，你将你财产的头轻轻地重新靠回你的`);
		if (V.PC.boobs >= 300) {
			r.push(`乳房。`);
		} else {
			r.push(`胸口。`);
		}
		r.push(`尽管如此，你的奴隶起初对这番动作有些惊惶，但在你的坚持下最终还是顺从了律动，并最终放松地靠在你身上。`);
	} else if (slave.trust < -50) {
		r.push(`${He} 几乎吓得僵住了，当你温柔而深情地用手指轻轻拂过 ${his} 的头时，${his} 没有反抗，你享受着奴隶对你彻底而完全的臣服。事实上，${he} 几乎毫无反应。但身为一个生态建筑的所有者，你学到了许多东西，尤其是耐心。随着时间与温柔的抚触，你奴隶的肩膀开始缓缓放松，慢得如果你不留意根本不会察觉。带着满足感，你继续着你的动作，享受着你的`);
		if (isBald) {
			r.push(`手滑过${his}光滑的头。`);
		} else {
			r.push(`手指穿过 ${his} 的头发，轻轻挠着 ${his} 的头皮。`);
		}
		r.push(`你暂时就此作罢，知道任何进一步亲密的尝试都可能把你的奴隶吓跑，但你仍然很享受。`);
	} else {
		r.push(`${He} 反射性地转过身去，但你温柔地托住 ${his} 的下巴，用一只手将 ${him} 摆到合适的位置，然后慢慢地用另一只手移到 ${his} 头顶。${he} 咳嗽着，向后倾去，但你抓住 ${him} 的肩膀，将 ${him} 按在你身上，你感受到来自 ${his} 身体的强烈热量`);
		if (V.PC.boobs >= 300) {
			r.push(`soft breasts,`);
		} else {
			r.push(`manly chest,`);
		}
		r.push(`然后继续轻柔地抚摸。${He}拼命想从你手中扭脱，但随着${he}意识到你并不会更进一步，${his}的挣扎慢慢平息。你温柔而爱怜地用手指抚过${his}的头，品味着奴隶的反抗带来的感觉。`);
	}

	r.push(`你轻柔地抚摸着${him}，手掌沿着${his}的头部缓缓滑下，温柔地抚摸着${him}。你轻轻地开始将手滑向${his}的头部后方，轻柔地抚摸和爱抚着${him}。你小心翼翼地抬起${his}的头部，用指尖轻触${his}的下巴，温柔地沿着${his}的嘴唇轮廓轻抚着`);
	if (V.PC.title === 1) {
		r.push(`manly`);
	} else {
		r.push(`feminine`);
	}
	r.push(`thumb.`);

	if (isBald) {
		r.push(`然后，你轻轻触碰${his}`);
	} else {
		r.push(`你捏着一缕${his}的头发，轻轻把它别到${his}的耳后，趁机温柔地抚摸${his}`);
	}
	if (slave.face > 95) {
		r.push(`overwhelmingly stunning`);
	} else if (slave.face > 10) {
		r.push(`alluring`);
	} else if (slave.face >= -10) {
		r.push(`appealing`);
	} else if (slave.face >= -40) {
		r.push(`plain`);
	} else {
		r.push(`rough`);
	}
	r.push(`脸，并轻轻触碰${his}`);
	if (slave.lips > 95) {
		r.push(`facepussy`);
	} else {
		if (slave.lips > 70) {
			r.push(`pillowlike`);
		} else if (slave.lips > 40) {
			r.push(`generous`);
		} else if (slave.lips > 20) {
			r.push(`plush`);
		}
		r.push(`lips`);
	}
	r.push(`用指尖。你把手移到奴隶头侧，轻轻抚摸着${his}的太阳穴。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`这会让一阵无意识的战栗沿着 ${his} 的脊柱蔓延而下。`);
	} else if (slave.devotion > 50) {
		r.push(`这让${him}愉悦地颤抖起来，并将${his}手移到你的髋部，轻轻捏了捏。`);
	} else if (slave.devotion > 20) {
		r.push(`这让${him}愉悦地颤抖。`);
	} else if (slave.devotion >= -20) {
		r.push(`这让${him}不自觉地颤抖。`);
	} else if (slave.trust <= -50) {
		r.push(`这迫使 ${his} 僵硬地向后仰，努力不动`);
		if (V.showInches === 2) {
			r.push(`an inch,`);
		} else {
			r.push(`a centimeter,`);
		}
		r.push(`out of fear.`);
	} else if (slave.trust < -20) {
		r.push(`这会让${him}因愉悦而颤抖，但${his}对这种情形的厌恶使这不可能发生。`);
	}

	r.push(`你将手移到${his}的额头，轻柔地抚摸着，然后沿着${his}的脸颊滑动。最后你轻轻拿起${his}的头部，围绕着它轻柔地按摩。最后你轻拍了${him}几次，然后让${him}抬起头。`);

	/* outro + reaction */

	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`When you stop,`);
		if (canSee(slave)) {
			r.push(`${his} ${App.Desc.eyesColor(slave)} 短暂地追随你双手的动作，然后恢复往常的凝视，`);
		} else {
			r.push(`${he}在你面前立正站好，`);
		}
		r.push(`等待进一步使用${his}的身体。`);
	} else if (slave.relationship === -2) {
		r.push(`当你终于停止抚摸${him}时，`);
		if (canSee(slave)) {
			r.push(`${his}的眼睛只闭上了一秒`);
		}
		r.push(`而${his}的嘴因呆滞的欢愉而张着，随后${he}慢慢`);
		if (canSee(slave)) {
			r.push(`opens ${his} eyes`);
		} else {
			r.push(`将${his}的目光转向你`);
		}
		r.push(`并温暖地朝你微笑。喜悦照亮了${his}的脸`);
		if (hasAnyArms(slave)) {
			r.push(`同时${his}的手沿着你先前一路上行的轨迹摸到${his}头部，模仿你最后的动作。`);
		} else {
			r.push(`当${his}的目光因回忆而飘向右边，${his}左右歪着头，带着同情地回忆你的手放在${his}头上的感觉。`);
		}
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达爱意`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`facial expressions,`);
			}
			r.push(`因为${he}的${V.language}说得不够好，无法表达${himself}。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达爱意`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`facial expressions.`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}爱你。`);
		} else {
			r.push(
				Spoken(slave, `"我爱你，${Master}，"`),
				`${he} ${say}s，梦幻般地。`
			);
		}
		r.push(`${He}看起来${he}想要的远不止你单纯的抚摸。`);
	} else if (slave.devotion > 50 && slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength > 60 && hasAnyArms(slave)) {
		r.push(`${He}努力地想要阻止自己在你极其熟练的手中失去${himself}。${He}将${his}对性支配的倾向带到了几乎不听话的边缘，当${he}开始反过来轻抚你的脸时。当你终于停下时，${his}的眼睛已经闭上，${he}正微笑着。当你终于抚摸完你的奴隶时，他们将手从你的手中移开。然后你调皮地轻弹了他们的鼻子，你眼中调皮的光芒只有一半是玩笑，提醒着${him}他们在这些墙壁中的${his}位置。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达享受`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`facial expressions,`);
			}
			r.push(`因为${he}的${V.language}说得不够好，无法表达${himself}。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达享受`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`facial expressions.`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着说${he}喜欢那样，下次很想抚摸你。`);
		} else {
			r.push(
				Spoken(slave, `"那真不错，${Master}，"`),
				`${he}愉快地${say}。`,
				Spoken(slave, `“也许下次我可以抚摸你……”`)
			);
		}
		r.push(`${He} 看着你，${his}`);
		if (canSee(slave)) {
			r.push(`可爱的 ${App.Desc.eyesColor(slave)}`);
		} else {
			r.push(`face`);
		}
		r.push(`实际上在恳求你让${him}更进一步。`);
	} else if (slave.devotion > 50 && slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`当你抚摸${his}的头时，${he}的反应几乎就像你在抚摸${his}的下体，并开始呻吟，淫荡地把${himself}贴向你的`);
		if (V.PC.boobs >= 1400) {
			r.push(`giant tits.`);
		} else if (V.PC.boobs >= 1200) {
			r.push(`huge breasts.`);
		} else if (V.PC.boobs >= 1000) {
			r.push(`big breasts.`);
		} else if (V.PC.boobs >= 800) {
			r.push(`prominent breasts.`);
		} else if (V.PC.boobs >= 650) {
			r.push(`unremarkable breasts.`);
		} else if (V.PC.boobs >= 500) {
			r.push(`乳房。`);
		} else if (V.PC.boobs >= 300) {
			r.push(`tiny breasts.`);
		} else if (V.PC.title > 0) {
			r.push(`manly chest.`);
		} else {
			r.push(`non-existent breasts.`);
		}
		r.push(`${He} 在你终于停止抚摸 ${his} 的 head 之前达到一个微弱的高潮；毕竟 ${he} 是你的宠物。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 所能，向 ${his} 传达未减的欲望`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`facial expressions,`);
			}
			r.push(`因为${he}的${V.language}说得不够好，无法表达${himself}。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 所能，向 ${his} 传达未减的欲望`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`facial expressions.`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}喜欢那样。`);
		} else {
			r.push(
				Spoken(slave, `"真有趣，${Master}，"`),
				`${he} ${say}s 充满欲望地。`,
				Spoken(slave, `"但为什么要止步于此？"`)
			);
		}
		r.push(`${He}看着你，仿佛${he}想要的不仅仅是你的手触碰${his}的头。`);
	} else if (slave.devotion > 50) {
		r.push(`${He} 缓缓闭上${his}双眼，当你终于停下时，`);
		if (hasAnyArms(slave)) {
			r.push(`${he} 欣喜地将 ${his} 的手抚过 ${his} 的脸，并`);
		}
		r.push(`欣喜若狂的神情迅速点亮了${his}的五官。`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达忠诚`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`facial expressions,`);
			}
			r.push(`因为${he}不相信${his}能用${V.language}表达出来。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达忠诚`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`facial expressions.`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}爱你。`);
		} else {
			r.push(
				Spoken(slave, `"我爱你，${Master}，"`),
				`${he} ${say}s 欢欣地。`
			);
		}
		r.push(`${He}`);
		if (canSee(slave)) {
			r.push(`looks`);
		} else {
			r.push(`gazes`);
		}
		r.push(`渴望地看着你，几乎像是 ${he} 迫不及待地想说 ${he} 想要的不仅仅是你的抚摸。`);
	} else if (slave.devotion > 20) {
		r.push(`当你终于把手移开时，`);
		if (canSee(slave)) {
			r.push(`${his} ${App.Desc.eyesColor(slave)} 探寻地凝视着你的眼睛，`);
		} else {
			r.push(`${he} gazes at you,`);
		}
		r.push(`寻找着并不存在的答案。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes beg`);
			} else {
				r.push(`expression begs`);
			}
			r.push(`以求回答：就这些吗？`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 迟疑地打着手势，问是不是就这些。`);
		} else {
			r.push(
				`${He} asks hesitantly,`,
				Spoken(slave, `"就、就这些吗，${Master}？"`)
			);
		}
	} else if (slave.devotion < -20 && slave.trust >= 20) {
		r.push(`当你抽身离开时，${He} 只是又投来一道挑衅的目光。`);
		/* TODO: write this */
	} else if (slave.devotion >= -20 && slave.trust < -20) {
		r.push(`当你终于把手移开时，${he}`);
		if (canSee(slave)) {
			r.push(`looks`);
		} else {
			r.push(`gazes`);
		}
		r.push(`久久地盯着你，仿佛在寻找答案，然后明显让${himself}回过神来，提醒${he}是奴隶，而你是${his}主人。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes hesitantly question`);
			} else {
				r.push(`expression hesitantly questions`);
			}
			r.push(`以求回答：就这些吗？`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 迟疑地打着手势，问是不是就这些。`);
		} else {
			r.push(
				`${He} asks hesitantly,`,
				Spoken(slave, `"就、就这些吗，${Master}？"`)
			);
		}
	} else if (slave.trust < -50) {
		r.push(`${He} stares`);
		if (canSee(slave)) {
			r.push(`at you`);
		} else {
			r.push(`blankly`);
		}
		r.push(`当你用手指抚摸${his}僵硬的头部，但感觉就像在触摸一尊雕像。${He}被恐惧填满，以至于${he}即使意识到${him}你不会伤害${him}，仍然保持僵硬。当你厌倦了触摸`);
		if (slave.physicalAge > 30) {
			r.push(`${woman}`);
		} else {
			r.push(`${girl}`);
		}
		r.push(`当你把手移开时，${he}满脸不解地转向你。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes beg`);
			} else {
				r.push(`expression begs`);
			}
			r.push(`恳求一个答案：就这样吗？`);
		} else if (!canTalk(slave)) {
			r.push(`${He}痉挛地打着手势，恐惧地询问这是否就是全部。`);
		} else {
			r.push(
				`${He}害怕地结结巴巴，不过比这次调教之前稍微轻一些，`,
				Spoken(slave, `"就、就这些吗，${Master}？"`)
			);
		}
		r.push(`${He} then cringes.`);
	} else {
		r.push(`当你厌倦了并把手拿开时，${he}一脸完全不解地看着你。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes demand`);
			} else {
				r.push(`expression demands`);
			}
			r.push(`一个回答：就这样？`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 烦躁地打着手势，问是不是就这些。`);
		} else {
			r.push(
				`${He} scowls, muttering,`,
				Spoken(slave, `“就这些吗，${Master}？”`)
			);
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
