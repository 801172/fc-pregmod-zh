/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fKiss = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, wife, woman, girl
	} = getPronouns(slave);

	const {title: Master, say: say} = getEnunciation(slave);

	const {womanP} = getPronouns(V.PC).appendSuffix("P");
	/** @type {FC.MouthAccessory|""} */
	let assignedGag = "";
	r.push(`你让${slave.slaveName}去`);
	switch (slave.mouthAccessory) {
		case "none":
			if (canMove(slave)) {
				r.push(`approach you.`);
			} else {
				r.push(`让另一名奴隶帮忙把 ${him} 带到你的桌前。`);
			}
			break;
		case "dildo gag":
			if (hasAnyArms(slave) && canMove(slave)) {
				r.push(`移除${his}的阴茎振动器堵嘴装置并走向你。`);
			} else {
				r.push(`让另一个奴隶取下 ${his} 的丁丁堵嘴器，并将 ${him} 放在你的桌子上。`);
			}
			assignedGag = slave.mouthAccessory;
			slave.mouthAccessory = "none";
			break;
		case "massive dildo gag":
			if (hasAnyArms(slave) && canMove(slave)) {
				r.push(`从${his}喉咙深处拉出${his}巨大的dildo gag，然后向你走来。`);
			} else {
				r.push(`让另一个奴隶从 ${his} 的喉咙深处取出巨大的阴茎塞，并将 ${him} 放在你的桌子上。`);
			}
			assignedGag = slave.mouthAccessory;
			slave.mouthAccessory = "none";
			break;
		default:
			if (hasAnyArms(slave) && canMove(slave)) {
				r.push(`解开 ${his} 的塞口物，朝你靠近。`);
			} else {
				r.push(`让另一名奴隶解开 ${his} 的口塞，并把 ${him} 放到你的桌上。`);
			}
			assignedGag = slave.mouthAccessory;
			slave.mouthAccessory = "none";
	}

	if (slave.fetish === Fetish.MINDBROKEN && slave.relationship !== -3) {
		r.push(`${He} 机械地服从。${He} 记得当 ${getWrittenTitle(slave)} 的命令没有被遵守时，会有惩罚。`);
	} else if (slave.relationship === -2) {
		r.push(`${He} 急忙服从，乐于靠近 ${his} 渴望的对象。等 ${he} 靠近后，你花了一点时间深情凝视`);
		if (canSee(slave)) {
			r.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense look from the ${womanP} ${he} loves overwhelming, and ${his} 片刻之后，目光向下瞟去。`);
		} else {
			r.push(`落在${his}的脸上。${He}感觉到来自${he}所爱的${womanP}的强烈注视，觉得难以承受，过了一会儿便移开了目光。`);
		}
		r.push(`${He} blushes furiously.`);
	} else if (slave.relationship === -3) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} complies mechanically. ${He} remembers that when ${getWrittenTitle(slave)}'s commands are not obeyed, there is punishment. You kiss ${him} deeply and intensely; ${he} doesn't understand why.`);
		} else if (slave.devotion + slave.trust >= 175) {
			r.push(`${He} 以一种 ${wife} 的方式顺从，移动 ${his} 的身体，当 ${he} 靠近时，以最佳方式迎合你的欲望。一旦 ${he} 靠近，你花一点时间深情凝视`);
			if (canSee(slave)) {
				r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现 ${womanP} ${he} 的已婚者投来肯定的目光，低头微笑着，用 ${his} 的目光扫过你`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom.`);
				} else {
					r.push(`胸口。`);
				}
			} else {
				r.push(`落在${his}的脸上。${He}感受到来自${he}所嫁的${womanP}的炽热目光，觉得备受肯定，于是低头微笑。`);
			}
		} else if (slave.devotion < -20 && slave.trust > 20) {
			r.push(`${He}照做了。等${he}靠近后，你花了一点时间深深地凝视`);
			if (canSee(slave)) {
				r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${womanP} ${he} 的目光充满强迫性婚姻带来的困扰，迅速移开视线。`);
			} else {
				r.push(`在 ${his} 的脸上。${He} 感受到来自 ${womanP} ${he} 的目光充满强迫性婚姻带来的困扰，迅速转过 ${his} 的脸。`);
			}
		} else if (slave.devotion < -20) {
			r.push(`${He} 畏惧地服从了。等 ${he} 靠近后，你花了一点时间深深地凝视`);
			if (canSee(slave)) {
				r.push(`进入 ${his} 撕裂 ${App.Desc.eyesColor(slave)}。${He} 发现 ${womanP} ${he} 被强迫嫁给可怕的人，立刻移开了视线。`);
			} else {
				r.push(`面对 ${his} 泪痕斑斑的脸。${He} 感受到 ${womanP} ${he} 被强迫嫁给人的强烈目光，觉得可怕，迅速转过 ${his} 的脸。`);
			}
		} else {
			r.push(`${He} 顺从地服从了。等 ${he} 靠近后，你花了一点时间深深地凝视`);
			if (canSee(slave)) {
				r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现 ${womanP} ${he} 被迫嫁给人的凝视令人安心，低头轻笑，用 ${his} 的眼睛扫过你`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom.`);
				} else {
					r.push(`胸口。`);
				}
			} else {
				r.push(`落在 ${his} 的脸上。${He} 感受到 ${womanP} 的配偶 ${he} 那强烈的注视，觉得安心，便带着一丝微笑低下头。`);
			}
		}
	} else if (slave.devotion > 75) {
		r.push(`${He} 急忙照做，很高兴能靠近你。等 ${he} 靠近后，你花了一点时间深深凝视`);
		if (canSee(slave)) {
			r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} 心爱的 ${getWrittenTitle(slave)} 的凝视令人不安，${his} 过了一会儿目光向下移开。`);
		} else {
			r.push(`落在${his}的脸上。${He}感觉到来自${his}心爱的${getWrittenTitle(slave)}的强烈注视，感到不安，过了一会儿便移开了目光。`);
		}
		r.push(`${He} blushes furiously.`);
	} else if (slave.devotion > 50) {
		r.push(`${He} 急忙照做，很高兴能靠近你。等 ${he} 靠近后，你花了一点时间深深凝视`);
		if (canSee(slave)) {
			r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} ${getWrittenTitle(slave)} 的专注令人不安，${he} 过了一会儿低头，脸上泛起红晕。`);
		} else {
			r.push(`在 ${his} 的脸上。${He} 发现来自 ${his} ${getWrittenTitle(slave)} 的专注令人不安，${he} 过了一会儿低头，脸上泛起红晕。`);
		}
	} else if (slave.devotion > 20) {
		r.push(`${He} 急忙照做，很高兴能靠近你。等 ${he} 靠近后，你花了一点时间深深凝视`);
		if (canSee(slave)) {
			r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} ${getWrittenTitle(slave)} 的密切关注令人不安，${he} 过了一会儿低头，紧张地脸红了。`);
		} else {
			r.push(`在 ${his} 的脸上。${He} 发现来自 ${his} ${getWrittenTitle(slave)} 的密切关注令人不安，${he} 过了一会儿低头，紧张地脸红了。`);
		}
	} else if (slave.devotion >= -20 && slave.trust >= -20) {
		r.push(`${He}明显在考虑违抗，但判断出服从这样显然无害的命令暂时是安全的。等${he}靠近后，你花了一点时间深深凝视`);
		if (canSee(slave)) {
			r.push(`进入 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} ${getWrittenTitle(slave)} 的密切关注令人不安，${he} 过了一会儿低头，${his} 下唇因紧张而颤抖。`);
		} else {
			r.push(`在${his}的脸上。${He}发现${his}的${getWrittenTitle(slave)}给予的强烈关注令人不安，过了一会儿，${He}转过身去，${his}的下唇因紧张而颤抖。`);
		}
	} else if (slave.trust < -20) {
		r.push(`这个命令吓坏了${him}，但${he}更害怕违抗命令的后果，于是${he}照做了。当${he}靠近后，你花了一点时间深深地凝视`);
		if (canSee(slave)) {
			r.push(`进入${his} ${App.Desc.eyesColor(slave)}。仅仅对视一瞬后，${he}便恐惧地低下头，开始吓得发抖，泪水无声地从${his}脸颊滑落。`);
		} else {
			r.push(`落在 ${his} 的脸上。两人的脸仅仅相对了一瞬，${he} 便恐惧地低下头，开始吓得发抖，泪水无声地顺着 ${his} 脸颊滑落。`);
		}
	} else {
		r.push(`${He}停顿了一下，显然在考虑是否要反抗，但最终决定节省力气去应对更艰难的命令，于是顺从了。当${he}靠近时，你花了一瞬间时间深深地注视着${his}`);
		if (canSee(slave)) {
			r.push(`进入${his}的${App.Desc.eyesColor(slave)}。${He}回瞪着，但过了片刻，${he}在意志较量中落败，垂下了目光。`);
		} else {
			r.push(`在 ${his} 脸上。${He} 挑衅地看着你，但过了一会儿，${he} 输掉了意志的较量，低下了头。`);
		}
	}

	r.push(`You extend a`);
	if (V.PC.title === 1) {
		r.push(`manly`);
	} else {
		r.push(`feminine`);
	}
	r.push(`用手，让指尖沿着 ${his} 颧骨的线条轻轻划过。`);
	if (slave.lipsTat !== 0) {
		r.push(`你的手指描摹着 ${his} 面部纹身，在 ${his} ${slave.skin} 皮肤上慢慢辨认出图案。`);
	}
	if (slave.piercing.lips.weight + slave.piercing.tongue.weight > 2) {
		r.push(`你逐一触碰 ${his} 脸上的每个穿孔饰品，感受坚硬金属与 ${his} 柔软肌肤的对比。`);
	}
	r.push(`然后，你轻轻抬起${his}`);
	if (slave.face > 95) {
		r.push(`heartrendingly beautiful`);
	} else if (slave.face > 10) {
		r.push(`lovely`);
	} else if (slave.face >= -10) {
		r.push(`pretty`);
	} else if (slave.face >= -40) {
		r.push(`homely`);
	} else {
		r.push(`ugly`);
	}
	r.push(`下巴，然后直接亲吻${him}的${his}`);
	if (slave.lips > 95) {
		r.push(`facepussy.`);
	} else {
		if (slave.lips > 70) {
			r.push(`pillowlike`);
		} else if (slave.lips > 40) {
			r.push(`generous`);
		} else if (slave.lips > 20) {
			r.push(`plush`);
		}
		r.push(`嘴唇上。`);
	}

	if (slave.relationship === -3) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${His}张开嘴接受你的吻，并顺从你探索的舌头。你深深地吻了你破碎的${wife}。${His}的姿态完全没有改变。被亲吻对${him}来说，和被穿透、被击打、被爱，或是被你的${wife}一样：毫无影响。当你抽离时，`);
			if (canSee(slave)) {
				r.push(`${his} ${App.Desc.eyesColor(slave)} 小心地跟踪你，等待进一步利用 ${his} 的身体。`);
			} else {
				r.push(`${he} 把${himself}暴露给你，等待你进一步使用${his}的身体。`);
			}
		} else if (slave.devotion + slave.trust >= 175) {
			r.push(`${His} 的嘴满怀爱意地接纳你的嘴，完美地贴合你执着的双唇和舌头。`);
			if (App.Medicine.Modification.teeth.get(slave.teeth).sharp) {
				r.push(`（不过你在${his}锋利的牙齿周围相当小心。）`);
			}
			r.push(`${He}融化在你怀里，轻轻地叹息。当你终于结束这个吻时，${his}的嘴保持着双唇最后相触时的形状，${his}的脸上掠过一丝短暂的渴望。`);
			if (hasAnyArms(slave)) {
				r.push(`一只手茫然地抬到${his}的嘴边，抚摸着${his}的嘴唇，那里还留着你最后的触碰。`);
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
				r.push(Spoken(slave, `“我爱你，${Master}，”${he} 梦呓般地说。`));
			}
		} else if (slave.devotion < -20 && slave.trust > 20) {
			r.push(`${He}下意识地把${his}的头转开，但你抓住你的${wife}的${his}下颌，更用力地吻${him}。你双臂环住${him}，让${he}无法逃脱。${He}拼命扭动，但随着${he}意识到你并不打算更进一步，${his}的挣扎慢慢平息下来。当你厌倦了并抽身离开时，${he}瞪着你。`);
			if (!hasAnyArms(slave) && !canTalk(slave)) {
				r.push(`${His}`);
				if (canSee(slave)) {
					r.push(`eyes demand`);
				} else {
					r.push(`expression demands`);
				}
				r.push(`一个回答：你完事了吗？`);
			} else if (!canTalk(slave)) {
				r.push(`${He} 烦躁地打着手势，问你完事了没有。`);
			} else {
				r.push(`${He}气喘吁吁地说："你完事了吗，${Master}？"`);
			}
		} else if (slave.devotion < -20) {
			r.push(`${He} 几乎被恐惧冻住，没有抵抗你对 ${him} 深深的吻。事实上，${he} 几乎没有任何反应。${He} 机械地张开 ${his} 的嘴回应你坚持的舌头，但感觉就像在亲吻一个布娃娃。${He} 充满了如此多的恐惧，以至于 ${he} 即使很明显你不会伤害 ${him}，${him} 仍然僵硬不动。当你厌倦了和你的 ${wife} 吻戏并抽身离开时，${he} 用完全的困惑盯着你看。`);
			if (!hasAnyArms(slave) && !canTalk(slave)) {
				r.push(`${His}`);
				if (canSee(slave)) {
					r.push(`eyes beg`);
				} else {
					r.push(`expression begs`);
				}
				r.push(`以求回答：就这些吗？`);
			} else if (!canTalk(slave)) {
				r.push(`${He}痉挛地打着手势，恐惧地乞求确认是否就到此为止。`);
			} else {
				r.push(`${He} 紧张地问道，随后畏缩着说：“就、就这些吗，${Master}？”`);
			}
		} else {
			r.push(`${He}心甘情愿地接受了亲吻。由于你离${him}如此之近，你感觉到相当大的骚动在`);
			if (slave.physicalAge > 30) {
				r.push(`${woman};`);
			} else {
				r.push(`${girl};`);
			}
			r.push(`${he}通过顺从你的意愿履行着${his}作为${wife}的职责，或许正挣扎于抗拒、服从，甚至可能是忠诚交织的情绪中——你的双唇与舌头将这些情绪强行推到了${his}的脑海前沿。当你终于结束这个吻时，`);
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
				r.push(`${He} 迟疑地打着手势，问是不是就这样。`);
			} else {
				r.push(`${He} 犹豫地问："就、就这样吗，${Master}？"`);
			}
		}
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${His}张开嘴接受亲吻，顺从地回应你探询的舌头。${His}的姿态完全不变。被亲吻对${him}的影响，和被插入、被击打或被爱一样微乎其微：完全没有影响。当你抽身离开时，`);
		if (canSee(slave)) {
			r.push(`${his} ${App.Desc.eyesColor(slave)} 小心地跟踪你，等待进一步利用 ${his} 的身体。`);
		} else {
			r.push(`${he} 把${himself}暴露给你，等待你进一步使用${his}的身体。`);
		}
	} else if (slave.relationship === -2) {
		r.push(`${His} 的嘴满怀爱意地接纳你的嘴，完美地贴合你执着的双唇和舌头。`);
		if (App.Medicine.Modification.teeth.get(slave.teeth).sharp) {
			r.push(`（不过你在${his}锋利的牙齿周围相当小心。）`);
		}
		r.push(`${He}融化在你怀里，轻轻地叹息。当你终于结束这个吻时，${his}的嘴保持着双唇最后相触时的形状，${his}的脸上掠过一丝短暂的渴望。`);
		if (hasAnyArms(slave)) {
			r.push(`一只手茫然地抬到${his}的嘴边，抚摸着${his}的嘴唇，那里还留着你最后的触碰。`);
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
			r.push(Spoken(slave, `"我爱你，${Master}，"`));
			r.push(`${he} ${say}s 梦幻般地。`);
		}
	} else if (slave.devotion > 50 && slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`${He}贴着你咯咯笑，热情地回吻你，${his}的头执拗地向前顶。你们俩相当热烈地亲热`);
		if (slave.teeth === "pointy") {
			r.push(`激烈地，${his}锋利的牙齿从你的嘴唇和舌头上带出一点血。`);
		} else if (slave.teeth === "fangs") {
			r.push(`凶狠地，${his}的獠牙从你的嘴唇和舌头上带出一点血。`);
		} else if (slave.teeth === "fang") {
			r.push(`咄咄逼人地，${his}的尖牙从你的嘴唇和舌头上带出一点血。`);
		} else {
			r.push(`aggressively.`);
		}
		r.push(`${He} takes ${his} 倾向于性支配，几乎到了不服从的边缘, ${his} active tongue only retreating when yours presses against it. When you finally shove ${him} away, ${he}'s breathing hard through ${his} grin.`);
		if (slave.accent >= 3) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达兴奋`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)},`);
			} else {
				r.push(`facial expressions,`);
			}
			r.push(`因为${he}的${V.language}说得不够好，无法表达${himself}。`);
		} else if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${He} 尽 ${his} 最大努力用 ${his} 表达兴奋`);
			if (canSee(slave)) {
				r.push(`${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`facial expressions.`);
			}
		} else if (!canTalk(slave)) {
			r.push(`${He}比划着表示${he}喜欢那样。`);
		} else {
			r.push(Spoken(slave, `"真有趣，${Master}，"`));
			r.push(`${he}愉快地${say}。`);
		}
	} else if (slave.devotion > 50 && slave.fetish === "cumslut" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`${He}因情欲而绷紧身体。${His}的性欲很复杂，聚焦于精液，但带有强烈的口部固着。当你的舌头掠夺${his}的嘴时，${he}的反应几乎就像${he}正在被口交，对着你呜咽呻吟，并淫荡地把${himself}贴在你的`);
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
		if (App.Medicine.Modification.teeth.get(slave.teeth).sharp) {
			if (slave.teeth === "pointy") {
				r.push(`${He}非常小心，避免被${his}的尖牙刺到你的舌头。`);
			} else if (slave.teeth === "fangs") {
				r.push(`${He}非常小心，避免${his}的獠牙刺穿你的舌头。`);
			} else if (slave.teeth === "fang") {
				r.push(`${He} 非常小心，以免用 ${his} 的尖牙戳到你。`);
			}
		}
		r.push(`${He} 在厌倦与 ${him} 亲吻之前达到一次微弱的高潮。`);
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
			r.push(Spoken(slave, `"真有趣，${Master}，"`));
			r.push(`${he} ${say}s 充满欲望地。`);
		}
	} else if (slave.devotion > 50) {
		r.push(`${His} 的嘴虔诚地迎上你的嘴，小心地贴合你执着的双唇和舌头。`);
		if (App.Medicine.Modification.teeth.get(slave.teeth).sharp) {
			if (slave.teeth === "pointy") {
				r.push(`${He} 极其小心地让 ${his} 的利齿避开你。`);
			} else if (slave.teeth === "fangs") {
				r.push(`${He} 极为小心地避免${his}的尖牙刺到你。`);
			} else if (slave.teeth === "fang") {
				r.push(`${He} 极其小心地避免 ${his} 的尖牙惹出麻烦。`);
			}
		}
		r.push(`${He}将${himself}贴向你，${his}的温暖贴着你的`);
		if (V.PC.boobs >= 1400) {
			r.push(`expansive`);
			if (V.PC.boobsImplant / V.PC.boobs >= .60) {
				r.push(`firm`);
			} else {
				r.push(`soft`);
			}
			r.push(`胸口。`);
		} else if (V.PC.boobs >= 1200) {
			r.push(`huge`);
			if (V.PC.boobsImplant / V.PC.boobs >= .60) {
				r.push(`firm`);
			} else {
				r.push(`soft`);
			}
			r.push(`乳房。`);
		} else if (V.PC.boobs >= 1000) {
			r.push(`big`);
			if (V.PC.boobsImplant / V.PC.boobs >= .60) {
				r.push(`firm`);
			} else {
				r.push(`soft`);
			}
			r.push(`乳房。`);
		} else if (V.PC.boobs >= 800) {
			r.push(`soft breasts.`);
		} else if (V.PC.boobs >= 500) {
			r.push(`乳房。`);
		} else if (V.PC.boobs >= 300) {
			r.push(`small chest.`);
		} else if (V.PC.title > 0) {
			r.push(`manly chest.`);
		} else {
			r.push(`flat chest.`);
		}
		r.push(`当你终于结束这个吻时，${he} 欣喜若狂地用 ${his} 舌头舔过 ${his} 湿润的嘴唇${hasAnyArms(slave) ? ` 然后用一根手指也划过它们` : ``}, an openly sexual look on ${his} ${slave.skin} 脸上。`);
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
			r.push(Spoken(slave, `"我爱你，${Master}，"`));
			r.push(`${he} ${say}s 直率地。`);
		}
	} else if (slave.devotion > 20) {
		r.push(`${He}心甘情愿地接受了亲吻。由于你离${him}如此之近，你感觉到相当大的骚动在`);
		if (slave.physicalAge > 30) {
			r.push(`${woman};`);
		} else {
			r.push(`${girl};`);
		}
		r.push(`${he}正通过顺从你的意愿来履行${his}作为奴隶的职责，此刻大概正挣扎于抗拒、服从，甚至可能还有奉献之情交织在一起——你的嘴唇和舌头将这些情绪强行推到了${his}的脑海前沿。当你终于结束这个吻时，`);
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
			r.push(`${He} 迟疑地打着手势，问是不是就这样。`);
		} else {
			r.push(`${He} asks hesitantly,`);
			r.push(Spoken(slave, `"就、就这样吗，${Master}？"`));
		}
	} else if (slave.devotion >= -20 && slave.trust < -20) {
		r.push(`${He}恐惧地接受了吻。当你吻上${his}毫无抵抗的嘴唇时，${his}为了避免惩罚的急切促使${him}回吻你，尽管紧张让${him}的动作显得机械。你更加用力地吻着${him}，享受着${his}的恐惧，而这种身体上的亲密逐渐发挥作用。${He}变得柔软而自然，${his}的抵抗逐渐减弱。当你暂时从${him}身上移开时，${he}`);
		if (canSee(slave)) {
			r.push(`looks`);
		} else {
			r.push(`gazes`);
		}
		r.push(`久久地盯着你，${his}的嘴仍然张着，然后明显让${himself}回过神来，提醒${he}是奴隶，而你是${his}主人。`);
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
			r.push(
				`${He} asks hesitantly,`,
				Spoken(slave, `"就、就这样吗，${Master}？"`)
			);
		}
	} else if (slave.trust < -50) {
		r.push(`${He}几乎因恐惧而僵住，在你亲吻${him}时没有反抗。事实上，${he}几乎毫无反应。${He}机械地张开${his}的嘴来回应你执拗的舌头，但那就像在亲吻一个玩偶。${He}充满恐惧，以至于即使${him}已经明白你不会伤害${him}，${he}仍然僵硬。当你厌倦了与这个可怜的`);
		if (slave.physicalAge > 30) {
			r.push(`${woman}`);
		} else {
			r.push(`${girl}`);
		}
		r.push(`并抽身退开，${he}满脸不解地盯着你。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes beg`);
			} else {
				r.push(`expression begs`);
			}
			r.push(`以求回答：就这些吗？`);
		} else if (!canTalk(slave)) {
			r.push(`${He}痉挛地打着手势，恐惧地乞求确认是否就到此为止。`);
		} else {
			r.push(
				`${He} 紧张地问道，随后畏缩起来，`,
				Spoken(slave, `"就、就这样吗，${Master}？"`)
			);
		}
	} else {
		r.push(`${He} 反射性地将 ${his} 的头转向你，但你抓住 ${his} 的下巴，更加用力地吻 ${him}。${he} 咳嗽着向后逃跑，但你随着 ${him} 倒下，将 ${him} 按在你的桌子上，毫不留情地掠夺 ${his} 的嘴巴。${He} 疯狂地扭动，但 ${his} 的挣扎逐渐平息，因为 ${he} 意识到你不会将这件事继续下去。当你厌倦了这件事并拉开时，${he} 用完全的困惑盯着你。`);
		if (!hasAnyArms(slave) && !canTalk(slave)) {
			r.push(`${His}`);
			if (canSee(slave)) {
				r.push(`eyes demand`);
			} else {
				r.push(`expression demands`);
			}
			r.push(`一个回答：就这样？`);
		} else if (!canTalk(slave)) {
			r.push(`${He} 烦躁地打着手势，问是不是就这样。`);
		} else {
			r.push(
				`${He} splutters,`,
				Spoken(slave, `“就这样吗，${Master}！？”`)
			);
		}
	}

	if (assignedGag) {
		slave.mouthAccessory = assignedGag;
	}
	App.Events.addParagraph(node, r);
	return node;
};
