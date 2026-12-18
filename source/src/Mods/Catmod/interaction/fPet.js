/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fPet = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	const {title: Master} = getEnunciation(slave);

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

	r.push(`一旦 ${he} 到了可以接受抚摸的距离，你就把这只长得过大的猫拥入怀中，轻轻地把手从 ${his} 头顶沿着 ${his} 脊背往下抚，穿过柔软的毛发，做出按摩般的抚摸动作。`);

	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He}机械地接受抚摸，几乎不明白你在做什么。你的手指在${his}背上轻抓发出的舒适声响，引来某种喉音般的呼噜声，但这已经体现了这只被弄坏心智的猫的全部反应。`);
	} else if (slave.devotion > 75) {
		r.push(`这只猫${girl}大声地呼噜着，急切地蹭着你，弓起${his}背让你能尽情抚摸那丝滑的毛发。你抚摸${him}时，${His}的尾巴开心地来回甩动，当你抚摸这只呼噜噜的小猫时，尾巴还翘起来挑逗地蹭你的下巴。当你终于收回手时，${slave.slaveName}对你眨了眨${his}睫毛，仍然小声地呼噜着。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes glimmer`);
			} else {
				r.push(`expression stares`);
			}
			r.push(`at you contentedly.`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 为这些抚摸做了个小小的感谢手势。`);
		} else {
			r.push(`${He} mrowls,`);
			r.push(Spoken(slave, `"您为什么停了，${Master}？我能给您口交好让您继续吗？"`));
		}
	} else if (slave.devotion > 50) {
		r.push(`这只猫${girl}急切地把${his}背凑向你求抚摸，当你用手上下抚摸${his}柔软的毛发时，轻声呼噜着。你的手很容易就几乎陷进那丝滑的触感里，尤其是这只急切的猫竭尽${he}所能，让你的手在${his}脊背上温柔地上下抚摸。当你终于收回手时，${slave.slaveName}对你眨了眨${his}睫毛，仍然小声地呼噜着。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes glimmer`);
			} else {
				r.push(`expression stares`);
			}
			r.push(`at you contentedly.`);
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}爱你。`);
		} else {
			r.push(`${He} mrowls,`);

			r.push(Spoken(slave, `"感觉太棒了，${Master}。你能多摸摸我吗？"`));
		}
	} else if (slave.devotion > 20) {
		r.push(`这只猫${girl}摆出一点抗拒的姿态，但几乎立刻就融化在你手中，让你能自由地抚摸和揉搓${his}丝滑的毛发。${He}让你沿着${his}整个脊背抚摸，揉${his}下巴，并探索${his}屁股和胸部的曲线——这一次完全不带任何色情意味。大约一分钟后，${he}开始因你的抚摸而呼噜起来，在你胸口震动，当你终于把手拿开时，${he}惆怅地眨了眨${his}睫毛。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes glint`);
			} else {
				r.push(`expression stares`);
			}
			r.push(`带着得意洋洋的气场看着你。`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 为这些抚摸做了个小小的感谢手势。`);
		} else {
			r.push(`${He} mrowls,`);
			r.push(Spoken(slave, `"谢谢，${Master}。那感觉很好。"`));
		}
	} else if (slave.devotion < -20 && slave.trust >= 20) {
		r.push(`${He}在你开始抚摸${him}时怒视着你，显然在尽${his}最大努力表达对你的非语言不满。尽管如此，当你小心翼翼地抚摸这只毛茸茸的猫时，${he}还是忍不住有些颤抖，发出低沉的呼噜声，却暴露出${his}对你的厌恶。${He}全程都抬头瞪着你，即使${he}在呼噜，${his}的尾巴在你用力抚摸这毛茸茸的家伙时在空中甩来甩去。当你终于收回手时，${he}装作${he}一点也不享受的样子。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes glower`);
			} else {
				r.push(`expression glowers`);
			}
			r.push(`at you.`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 粗鲁地比了个手势。`);
		} else {
			r.push(`${He} mrowls,`);
			r.push(Spoken(slave, `我是人，不是什么愚蠢的动物。`));
		}
	} else if (slave.devotion >= -20 && slave.trust >= -20) {
		r.push(`当你向${him}抬起手时，${He}畏缩着向后退，以为要挨打。随后的温柔抚摸显然让${him}大吃一惊，最初一分钟里，${he}似乎随时都以为你会改变主意，照样打${him}。当你没有动手时，这只受惊的猫${girl}才终于让${himself}好好抚摸，微微弓起${his}的背，让你能顺着丝滑的皮毛抚摸逗弄你的生物工程猫${girl}。当你终于收回手时，${he}困惑地朝你眨着${his}睫毛。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He}只是盯着你，眨了几下眼睛。`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 困惑地比了个手势。`);
		} else {
			r.push(`${He} mrowls,`);
			r.push(Spoken(slave, `"就、就这样吗，${Master}..？"`));
		}
	} else if (slave.trust < -20) {
		r.push(`当你向${him}抬起手时，${He}畏缩着向后退，以为要挨打。随后的温柔抚摸显然让${him}大吃一惊，最初一分钟里，${he}似乎随时都以为你会改变主意，照样打${him}。当你没有动手时，这只受惊的猫${girl}才终于让${himself}好好抚摸，微微弓起${his}的背，让你能顺着丝滑的皮毛抚摸逗弄你的生物工程猫${girl}。当你终于收回手时，${he}困惑地朝你眨着${his}睫毛。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He}只是盯着你，眨了几下眼睛。`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 困惑地比了个手势。`);
		} else {
			r.push(`${He} mrowls,`);
			r.push(Spoken(slave, `"就、就这样吗，${Master}..？"`));
		}
	} else {
		r.push(`猫${girl}摆出一点抗拒的姿态，但并没有真正反抗你的抚摸，让你能自如地抚摸揉搓${his}丝滑的皮毛。${He}任由你沿着${his}的整个脊背抚摸，揉弄${his}的下巴，并探索${his}臀部与胸部的曲线——这一次完全不带情色意味。尽管${himself}，当你终于收回${his}的双手时，${he}还是忍不住轻轻发出了呼噜声。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes glint`);
			} else {
				r.push(`expression stares`);
			}
			r.push(`at you uncertainly.`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 气呼呼地发出低吼声。`);
		} else {
			r.push(`${He} mrowls,`);
			r.push(Spoken(slave, `"Thanks, I guess..."`));
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
