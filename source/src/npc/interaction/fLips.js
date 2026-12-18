/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fLips = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	seX(slave, "oral", V.PC, "penetrative");

	r.push(`你让${slave.slaveName}去`);
	if (V.PC.dick !== 0) {
		r.push(`用${his}给你口交`);
	} else {
		r.push(`请用 ${his} 滋养你的阴道`);
	}
	if (slave.lips > 95) {
		r.push(`facepussy.`);
	} else if (slave.lips > 70) {
		r.push(`cartoonish lips.`);
	} else if (slave.lips > 20) {
		r.push(`dick-sucking lips.`);
	} else if (slave.lips > 10) {
		r.push(`pretty mouth.`);
	} else {
		r.push(`whore mouth.`);
	}

	if (slave.fetish === "cumslut" && slave.devotion >= -20) {
		r.push(`${He} 一想到 ${his} 最喜欢的活动就欣喜不已。`);
	}

	switch (slave.mouthAccessory) {
		case "dildo gag":
			if (hasAnyArms(slave)) {
				r.push(`${He}从${his}喉咙中取出假阴茎，留下环状咬舌器留在原处。`);
			} else {
				r.push(`作为截肢者，${he}需要你的帮助才能把 dildo 从 ${his} 的喉咙里拿出来。`);
			}
			r.push(`${he}一段时间以来第一次能通过${his}嘴呼吸，感激地喘着气，知道这喘息会很短暂。`);
			break;
		case "massive dildo gag":
			if (hasAnyArms(slave)) {
				r.push(`${He}努力从${his}喉咙中取出假阴茎，留下${his}的嘴巴张开。`);
			} else {
				r.push(`作为截肢者，${he}需要你的帮助才能把 dildo 从 ${his} 的喉咙里拿出来。`);
			}
			r.push(`${he}一段时间以来第一次能通过${his}嘴呼吸，感激地喘着气，知道这喘息会很短暂。`);
			break;
		case "ball gag":
		case "bit gag":
			if (hasAnyArms(slave)) {
				r.push(`${He} 解开 ${his} 的口塞，把它从 ${his} 嘴里拉出来。`);
			} else {
				r.push(`作为一名截肢者，${he}需要你的帮助才能解开塞口物。`);
			}
			r.push(`${he}一段时间以来第一次能通过${his}嘴呼吸，感激地喘着气，知道这喘息会很短暂。`);
			break;
		case "ring gag":
			if (hasAnyArms(slave)) {
				r.push(`${He} 解开 ${his} 的口塞。`);
			} else {
				r.push(`作为一名截肢者，${he}需要你的帮助才能解开塞口物。`);
			}
			r.push(`在时隔许久终于能活动${his}下颚后，${he}感激地吞咽着，知道这喘息不会太久。`);
	}

	if (slave.lipsTat === "tribal patterns") {
		r.push(`${his}脸上的部落纹样增添了${his}的美感。`);
	} else if (slave.lipsTat === "permanent makeup") {
		r.push(`${His}纹上去的妆容助长了这一点。`);
	} else if (slave.lipsTat === "degradation") {
		r.push(`毕竟，${his} 脸上的纹身就是在央求这个。`);
	}

	if (slave.piercing.lips.weight + slave.piercing.tongue.weight > 2) {
		r.push(`${his}众多口腔穿孔带来的刺激应该很棒。`);
	} else if (slave.piercing.lips.weight + slave.piercing.tongue.weight > 0) {
		r.push(`${his}口腔穿孔带来的感觉应该相当不错。`);
	}

	if (slave.teeth === "removable") {
		if (slave.devotion <= 20) {
			r.push(`你把${his}的假牙从${his}的嘴里取出，这样你就能享受格外柔软的 ${canPenetrateThroat(V.PC) ? `throatfuck` : `facefuck`}.`);
		} else {
			r.push(`${He}把${his}的假牙从${his}嘴里滑出来，这样${he}就能给你一次格外轻柔的吮吸。`);
		}
	}

	if (isAmputee(slave)) {
		r.push(`你把 ${his} 没有四肢的躯干放在`);
		if (V.PC.dick !== 0) {
			r.push(`桌沿，让 ${him} 躺在 ${his} 背上。${His} 的头悬在桌沿外，露出 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`嘴巴正好处于完美的角度，可以使用。作为一个截肢者，${he} 对口腔性行为的深度和速度完全没有控制力，因此你小心地避免伤害到 ${him}。尽管如此，你还是将 ${him} 逼到了几乎要呛到的边缘，享受着 ${his} ${slave.skin} ${canPenetrateThroat(V.PC) ?  的景象`throat bulging. Eventually you shoot your load directly down ${his} gullet.` : `脸颊鼓起，你的阴茎探向……的角落 ${his} mouth. Eventually you fill ${his} face with your load and tilt ${him} upright to ${he} may swallow without issue.`}`);
			if (V.PC.vagina !== -1) {
				r.push(`如果${he}以为这就结束了，${he}很快就会纠正这个想法：你得自己爬得更高，然后把你的 pussy 摩擦在 ${his} 的脸上。`);
			}
		} else {
			r.push(`在书桌旁的地板上，跪在${him}上，双腿分列${him}两侧，让阴唇紧紧抵住${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`嘴。${He}拼命地舔弄你，试图尽快让你高潮，好让${he}能多喘口气，但你毫不留情地往下压磨，享受着自己的快感。`);
		}
	} else if (tooBigBelly(slave)) {
		r.push(`你让${him}坐在桌子边缘，趴在${his}的背上。这把${him}压得牢牢的，${his}巨大的腹部重量让${him}完全无法动弹。${His}的头垂在桌子边缘，留下${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`嘴巴的角度正好适合使用。`);
		if (V.PC.dick !== 0) {
			if (slave.bellyImplant >= 1500) {
				r.push(`${He}对口交的深度和速度完全没有控制力，因此你小心谨慎，以免伤害到${him}。尽管如此，你还是把${him}逼到了几乎要呛咳的地步，享受着${his}的肚子因${he}挣扎呼吸而抽搐的景象。最终，你直接将精液射入${his}的喉咙中。`);
			} else {
				r.push(`${He}对口交的深度和快速完全没有控制力，因此你小心谨慎，以免伤害到${him}。尽管如此，你还是把${him}逼到了几乎要呛咳的地步，享受着${his} ${slave.skin} ${canPenetrateThroat(V.PC) ? `throat bulging` : `脸颊鼓胀着贴在阴茎顶端`} 以及${his}被塞得满满的子宫内的每一次动作，${he}则艰难地呼吸。最终你把精液直接射进${his}的咽喉。`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`如果${he}以为这就结束了，${he}很快就会纠正这个想法：你得自己爬得更高，然后把你的 pussy 摩擦在 ${his} 的脸上。`);
			}
		} else {
			if (slave.bellyImplant >= 1500) {
				r.push(`${He} 完全无法控制你将屁股多用力地磨蹭在 ${his} 的脸上，因此你小心不要让 ${him} 窒息。即便如此，你还是将 ${him} 逼到边缘，享受看着 ${his} 肚子因 ${he} 呼吸困难而抽搐的景象。最终你高潮了，给 ${him} 一个很好的`);
				if (canTaste(slave)) {
					r.push(`taste`);
				} else {
					r.push(`dose`);
				}
				r.push(`of your femcum.`);
			} else {
				r.push(`${He} 完全无法控制你将屁股多用力地磨蹭在 ${his} 的脸上，因此你小心不要让 ${him} 窒息。即便如此，你还是将 ${him} 逼到边缘，享受看着 ${his} 膨胀的子宫内发生移动的景象，而 ${he} 正在努力呼吸。最终你高潮了，给 ${him} 一个很好的`);
				if (canTaste(slave)) {
					r.push(`taste`);
				} else {
					r.push(`dose`);
				}
				r.push(`of your femcum.`);
			}
		}
	} else if (tooBigBreasts(slave)) {
		r.push(`你让 ${him} 躺在桌子边缘，以 ${his} 的背部着地。这压住了 ${him}，${his} 巨大的胸部重量让 ${him} 完全无法动弹。${His} 的头垂挂在桌子边缘，让 ${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`嘴巴的角度正好适合使用。`);
		r.push(`${He} 完全无法控制`);
		if (V.PC.dick !== 0) {
			r.push(`口交的深度或速度，所以你小心不要伤害${him}。即使如此，你还是让${him}接近窒息的边缘，享受看着${his} ${slave.skin} ${canPenetrateThroat(V.PC) ? 的景象`throat bulging` : `脸颊鼓胀着贴在阴茎顶端`} 以及${his}夸张的巨乳晃动着，${he}则艰难地呼吸。最终你把精液直接射进${his}的咽喉。`);
			if (V.PC.vagina !== -1) {
				r.push(`如果${he}以为这就结束了，${he}很快就会纠正这个想法：你得自己爬得更高，然后把你的 pussy 摩擦在 ${his} 的脸上。`);
			}
		} else {
			r.push(`你摩擦${his}脸的力度，所以你小心不要让${him}窒息。即使如此，你还是让${him}接近极限，享受看着${his}那荒谬的胸部随着${he}挣扎呼吸而晃动的景象。最终你达到高潮，给${him}一个很好的`);
			if (canTaste(slave)) {
				r.push(`taste`);
			} else {
				r.push(`dose`);
			}
			r.push(`of your femcum.`);
		}
	} else if (tooBigButt(slave)) {
		r.push(`你让${him}坐在你桌子的边缘，背对着${his}。这固定住了${him}，${his}巨大的臀部重量让${him}根本无法移动。${His}的头垂在桌子边缘，让${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`嘴巴的角度正好适合使用。`);
		if (V.PC.dick !== 0) {
			r.push(`${He}对口交的深度和快速完全没有控制力，因此你小心谨慎，以免伤害到${him}。尽管如此，你还是把${him}逼到了几乎要呛咳的地步，享受着${his} ${slave.skin} ${canPenetrateThroat(V.PC) ? `throat bulging` : `脸颊鼓胀着贴在阴茎顶端`}，${his} 的后部荒谬地晃动着，${he} 努力呼吸。最终你直接将精液射入 ${his} 的咽喉。`);
			if (V.PC.vagina !== -1) {
				r.push(`如果${he}以为这就结束了，${he}很快就会纠正这个想法：你得自己爬得更高，然后把你的 pussy 摩擦在 ${his} 的脸上。`);
			}
		} else {
			r.push(`${He} 对你如何用力将屁股磨蹭在 ${his} 的脸上完全没有控制力，因此你小心不要让 ${him} 窒息。即使如此，你还是将 ${him} 逼到边缘，享受看着 ${his} 的屁股疯狂晃动，而 ${he} 好像快要喘不过气来。最终你高潮了，给 ${him} 一个很好的`);
			if (canTaste(slave)) {
				r.push(`taste`);
			} else {
				r.push(`dose`);
			}
			r.push(`of your femcum.`);
		}
	} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.dick !== 0 && V.PC.dick !== 0) {
		r.push(`${He} 急切地走过来，带着饥渴`);
		if (canSee(slave)) {
			r.push(`in ${his} 目光。`);
		} else {
			r.push(`on ${his} 脸上。`);
		}
		r.push(`${He} gets to`);
		if (hasBothLegs(slave)) {
			r.push(`${his} knees,`);
		} else {
			r.push(`the floor,`);
		}
		r.push(`急忙把你带进${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`嘴，并给了你一个口交 ${his}。作为一个爱精的 slut ${he}，几乎迫不及待地想把你的精液送进 ${his} 的嘴里和`);
		if (slave.chastityPenis === 1) {
			r.push(`(由于${his}的阴茎是禁止的)疯狂地摩擦${his}的乳头和肛门`);
		} else if (canAchieveErection(slave)) {
			r.push(`jacks ${himself} off`);
		} else {
			r.push(`揉弄着${his}可悲地软垂的阴茎`);
		}
		r.push(`in anticipation.`);
		if (V.PC.vagina !== -1) {
			r.push(`你对 ${him} 有不止一种美味，而 ${he} 则小心地不忽视你湿润的阴道。`);
		}
		r.push(`当你完成后，${he}得意洋洋地坐在${his}脸上，让你的精液留在${his}口中，${he}在${his}${slave.skin}手中高潮。${He}从${his}手中倒出${his}自己的精液到${his}口中，让它与你的混合在一起。`);
	} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && V.PC.dick !== 0) {
		r.push(`${He} 急切地走过来，带着饥渴`);
		if (canSee(slave)) {
			r.push(`in ${his} 目光。`);
		} else {
			r.push(`on ${his} 脸上。`);
		}
		r.push(`${He} gets to`);
		if (hasAnyLegs(slave)) {
			r.push(`${his} ${hasBothLegs(slave) ? `knees` : `knee`},`);
		} else {
			r.push(`the ground,`);
		}
		r.push(`急忙把你带进${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`嘴，并给了你一个口交 ${his}。作为一个爱精的 slut ${he}，几乎迫不及待地想把你的精液放进 ${his} 的嘴里，并摩擦 ${himself} 以示期待。`);
		if (V.PC.vagina !== -1) {
			r.push(`你对 ${him} 有不止一种美味，而 ${he} 则小心地不忽视你湿润的阴道。`);
		}
		r.push(`当你完成后，${he}带着狂喜的表情靠回 ${his} 的脸上，并让你的精液停留在 ${his} 的口中，当 ${he} 高潮时。`);
	} else if (slave.devotion < -20) {
		r.push(`${He}试图后退，于是你`);
		if (V.PC.dick !== 0) {
			if (slave.mouthAccessory === "dildo gag") {
				r.push(`grab ${him}; ${his}`);
				if (V.seeRace === 1) {
					r.push(slave.race);
				}
				r.push(`嘴已经被 ${his} 的口塞撑开，像是在邀请，而且 ${he} 无法咬合。你把 ${him} 向下按到`);
				if (hasAnyLegs(slave)) {
					r.push(`${his} ${hasBothLegs(slave) ? `knees` : `knee`}`);
				} else {
					r.push(`the ground`);
				}
				r.push(`让 ${his} 的头靠在书桌旁的沙发上，这样你就能给 ${him} 一次狠狠的 ${canPenetrateThroat(V.PC) ? `throatfuck` : `facefuck`}. When you cum ${canPenetrateThroat(V.PC) ? `down ${his} ${slave.skin} throat` : `in ${his} mouth`} ${he} retches through ${his} tears.`);
				if (V.PC.vagina !== -1) {
					r.push(`${He} 只有片刻时间能重新 ${his} 呼吸，就在你将 ${his} 不情愿的嘴巴压在自己 pussy 下之前。`);
				}
			} else if (slave.mouthAccessory === "massive dildo gag") {
				r.push(`grab ${him}; ${his}`);
				if (V.seeRace === 1) {
					r.push(slave.race);
				}
				r.push(`嘴巴大张着，被强行撑开这么久后无法合上，所以${he}不太可能咬人。你把${him}按下去到`);
				if (hasAnyLegs(slave)) {
					r.push(`${his} ${hasBothLegs(slave) ? `knees` : `knee`}`);
				} else {
					r.push(`the ground`);
				}
				r.push(`让 ${his} 的头靠在书桌旁的沙发上，这样你就能给 ${him} 一次狠狠的 ${canPenetrateThroat(V.PC) ? `throatfuck` : `facefuck`}. When you cum ${canPenetrateThroat(V.PC) ? `down ${his} ${slave.skin} throat` : `in ${his} mouth`} ${he} retches through ${his} tears.`);
				if (V.PC.vagina !== -1) {
					r.push(`${He} 只有片刻时间能重新 ${his} 呼吸，就在你将 ${his} 不情愿的嘴巴压在自己 pussy 下之前。`);
				}
			} else {
				r.push(`抓住${him}，强行将环形口塞塞入${his}`);
				if (V.seeRace === 1) {
					r.push(slave.race);
				}
				r.push(`嘴。一旦你把带子固定在 ${his} 脑后，${he} 就无法咬合了。你把 ${him} 向下按到`);
				if (hasAnyLegs(slave)) {
					r.push(`${his} ${hasBothLegs(slave) ? `knees` : `knee`}`);
				} else {
					r.push(`the ground`);
				}
				r.push(`让 ${his} 的头靠在书桌旁的沙发上，这样你就能给 ${him} 一次狠狠的 ${canPenetrateThroat(V.PC) ? `throatfuck` : `facefuck`}. When you cum ${canPenetrateThroat(V.PC) ? `down ${his} ${slave.skin} throat` : `in ${his} mouth`} ${he} retches through ${his} tears.`);
				if (V.PC.vagina !== -1) {
					r.push(`${He} 只有片刻时间能重新 ${his} 呼吸，就在你将 ${his} 不情愿的嘴巴压在自己 pussy 下之前。`);
				}
			}
		} else {
			r.push(`抓住 ${him} 并将 ${him} 抛到沙发上，脸朝上，然后跪在 ${him} 上，双腿分别放在 ${his} 哭泣的身体两侧，这样你的阴唇就紧紧贴着 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`嘴。${He}拼命地舔弄你，试图尽快让你高潮，好让${he}能多喘口气，但你毫不留情地往下压磨，享受着自己的快感。`);
		}
	} else if (slave.devotion <= 20) {
		r.push(`${He} 不情愿地走过来，开始`);
		if (V.PC.dick !== 0) {
			r.push(`给你一个口交。决定${he}没有表现出足够的热情，你抓住${his}的头并 fucking ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`用脸代替${(V.PC.vagina !== -1) ? `, 偶尔把你的阴茎抽出来，将你的阴道顶向 ${his} face instead` : ``}. ${He} 尽${his}最大努力跟随你的动作，但仍呛咳作呕。`);
			if (random(100) > 50) {
				r.push(`你挣脱出来，在${his} ${slave.skin}的脸和头发上射精。`);
			} else {
				r.push(`当你感觉高潮即将来临，你把${his}的头压下，以便在${canPenetrateThroat(V.PC) ? `far down ${his} throat` : `deep in ${his} mouth`} as you can.`);
			}
		} else {
			r.push(`舔你。决定 ${he} 没有表现出足够的热情，你抓住 ${his} 的头，将你的阴道磨蹭在 ${his} 上`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`脸。${He} 尽 ${his} 最大努力跟随你的动作，但仍不断呛咳和喘气。你很快达到高潮并拽着 ${him}`);
			if (hasBothLegs(slave)) {
				r.push(`to ${his} feet,`);
			} else {
				r.push(`upright,`);
			}
			r.push(`吻住不知所措的${girl}的嘴。你能在${his}的唇上尝到自己的味道。`);
		}
	} else {
		r.push(`${He} 舔了舔 ${his} 的嘴唇`);
		if (canSee(slave)) {
			r.push(`并直视你的眼睛`);
		}
		r.push(`as ${he} gets to`);
		if (hasBothLegs(slave)) {
			r.push(`${his} knees.`);
		} else {
			r.push(`the floor.`);
		}
		r.push(He);
		if (V.PC.dick !== 0) {
			r.push(`给你一个漫长而深入的口交。${He}按摩你的阴囊`);
			if (V.PC.vagina !== -1) {
				r.push(`and pussy`);
			}
			r.push(`用一只手捧着${his}的乳房，另一只手则展示给你看。${He}吸吮你的头，直到你高潮，让你的阴茎从${his}的口中弹出，喷出珍珠般的精液，洒满${his} ${slave.skin}的脸。`);
		} else {
			r.push(`像${he}饿极了一样地舔舐你，呻吟着进入你的阴道，以展示${his}的兴奋并增加你的愉悦。${He}用一只手按摩你的会阴，另一只手则抚摸${his}的乳房，给你一场表演。${He}慢慢地将越来越多的注意力集中在你的阴蒂上，直到你痉挛着高潮。你拉住${him}`);
			if (hasBothLegs(slave)) {
				r.push(`to ${his} feet,`);
			} else {
				r.push(`upright,`);
			}
			r.push(`吻住顺从的${girl}的嘴。你能在${his}的唇上尝到自己的味道。`);
		}
	}

	if (["cosmetic braces", "fang", "fangs", "pointy", "straightening braces"].includes(slave.teeth)) {
		if (slave.skill.oral >= 100) {
			r.push(`${He}口技如此娴熟，${he}都有信心用`);
			if (slave.teeth === "pointy") {
				r.push(`${his} sharp teeth`);
			} else if (slave.teeth === "fangs") {
				r.push(`a fang`);
			} else if (slave.teeth === "fang") {
				r.push(`${his} fang`);
			} else {
				r.push(`${his} braces`);
			}
			r.push(`偶尔会有一种令人愉悦的恐惧感。`);
		} else if (slave.skill.oral > 30) {
			r.push(`${He}的口技足够娴熟，${he}设法在${he}没被……的情况下完成了这一切`);
			if (slave.teeth === "pointy") {
				r.push(`${his} sharp teeth`);
			} else if (slave.teeth === "fangs") {
				r.push(`any fangs`);
			} else if (slave.teeth === "fang") {
				r.push(`${his} fang`);
			} else {
				r.push(`${his} braces`);
			}
			r.push(`contacting your`);
			if (V.PC.dick !== 0) {
				r.push(`dick`);
			} else {
				r.push(`pussy`);
			}
			r.push(`once.`);
		} else if (slave.skill.oral > 10) {
			r.push(`凭借${his}的基础口交技巧，${he}不小心用${his}蹭到了你`);
			if (slave.teeth === "pointy") {
				r.push(`sharp teeth`);
			} else if (slave.teeth === "fangs") {
				r.push(`fangs`);
			} else if (slave.teeth === "fang") {
				r.push(`fang`);
			} else {
				r.push(`braces`);
			}
			r.push(`几次，留下你的`);
			if (V.PC.dick !== 0) {
				r.push(`dick`);
			} else {
				r.push(`pussy`);
			}
			r.push(`略微有些磨损。`);
		} else {
			r.push(`由于${he}口技不熟练，你是在拿你的`);
			if (V.PC.dick !== 0) {
				r.push(`dick`);
			} else {
				r.push(`pussy`);
			}
			r.push(`通过使用${his}的嘴。${He}尽了${his}最大努力让${his}保持`);
			if (slave.teeth === "pointy") {
				r.push(`sharp teeth off`);
			} else if (slave.teeth === "fangs") {
				r.push(`fangs out of`);
			} else if (slave.teeth === "fang") {
				r.push(`fang out of`);
			} else {
				r.push(`braces off`);
			}
			r.push(`你，但你下面有点出血。`);
		}
	}

	if (random(1, 100) > (100 + slave.devotion)) {
		if (slave.fetish !== "cumslut" && slave.energy <= 95 && slave.sexualFlaw !== "hates oral") {
			r.push(`被强行按头口交让${him}对口交产生了<span class="flaw gain">的厌恶。</span>`);
			slave.sexualFlaw = "hates oral";
		}
	} else if (random(1, 100) > (110 - slave.devotion)) {
		if (V.PC.dick !== 0 && slave.fetish === Fetish.NONE && slave.sexualFlaw !== "hates oral") {
			r.push(`通过饮用你的精液来完成一次愉快的性经历已经 <span class="fetish gain">鼓励 ${him} 更加专注于口交。</span>`);
			slave.fetish = "cumslut";
			slave.fetishKnown = 1;
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
