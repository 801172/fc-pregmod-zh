/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fCaress = function(slave) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, his, him, himself, hers, woman, girl
	} = getPronouns(slave);

	const {title: Master, say} = getEnunciation(slave);

	const {woman: womanP} = getPronouns(V.PC);

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		setup(),
		consummation(),
	);

	text.toParagraph();

	return frag;

	function intro() {
		const text = [];

		text.push(`你让${slave.slaveName}去`);

		if (!hasAnyLegs(slave)) {
			text.push(`让另一名奴隶把${him}放到你的桌上。`);
		} else if (tooBigBreasts(slave)) {
			text.push(`让另一个奴隶帮助${him}抬起${his}的乳房，这样${he}就能靠近你。`);
		} else if (tooBigBelly(slave)) {
			text.push(`让另一名奴隶帮忙为 ${him} 托起 ${his} 的肚子，好让 ${he} 能靠近你。`);
		} else if (tooBigButt(slave)) {
			text.push(`让另一名奴隶帮${him}托起${his}的臀部，好让${he}能靠近你。`);
		} else if (tooBigDick(slave)) {
			text.push(`让另一个奴隶帮助${him}抬起${his}的阴茎，这样${he}就能靠近你。`);
		} else if (tooBigBalls(slave)) {
			text.push(`让另一名奴隶帮忙为 ${him} 托起 ${his} 的睾丸，好让 ${he} 能靠近你。`);
		} else if (tooFatSlave(slave)) {
			text.push(`让另一个奴隶帮${him}起来，这样${he}就能靠近你。`);
		} else {
			text.push(`向你的方向靠近。`);
		}

		return text.join(' ');
	}

	function setup() {
		const text = [];

		if (slave.fetish === Fetish.MINDBROKEN && slave.relationship !== -3) {
			text.push(`${He} 机械地服从。${He} 记得当 getWrittenTitle(slave) 的命令没有被遵守时，会有惩罚。`);
		} else if (slave.relationship === -2) {
			text.push(`${He}急切地照做，很高兴能靠近${his}渴望的对象。等${he}靠近后，你用手掌捧住${his}的脸，深情地凝视`);

			if (canSee(slave)) {
				text.push(`进入${his} ${App.Desc.eyesColor(slave)}。${He}发现来自${womanP} ${he}所爱之人的强烈目光令人难以承受，片刻之后${his}的目光向下移开了。`);
			} else {
				text.push(`落在${his}的脸上。${He}感觉到来自${he}所爱的${womanP}的强烈注视，觉得难以承受，过了一会儿便移开了目光。`);
			}

			text.push(`${He} blushes furiously.`);
		} else if (slave.relationship === -3) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				text.push(`${He} 机械地服从。${He} 记得当 ${getWrittenTitle(slave)} 的命令没有被遵守时，会有惩罚。一旦 ${he} 靠近，你用双手捧住 ${his} 的脸，凝视 ${his} 空洞的 ${App.Desc.eyesColor(slave)}。${He} 没有反应。`);
			} else if (slave.devotion+slave.trust >= 175) {
				text.push(`${He} 高兴地服从，渴望接近嫁给 ${womanP} 的 ${him}。一旦 ${he} 靠近，你用双手捧住 ${his} 的脸，凝视 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自嫁给 ${womanP} 的 ${he} 的强烈目光是令人肯定的，于是低头，带着`);

				if (canSee(slave)) {
					text.push(`微笑着，用${his}的目光扫过你的`);
					if (V.PC.boobs >= 300) {
						text.push(`bosom.`);
					} else {
						text.push(`胸口。`);
					}
				} else {
					text.push(`smile.`);
				}
			} else if (slave.devotion < -20 && slave.trust > 20) {
				text.push(`${He} 服从。一旦 ${he} 靠近，你用双手捧住 ${his} 的脸，凝视 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自被强行嫁给 ${womanP} 的 ${he} 的强烈目光是令人不安的，于是`);

				if (canSee(slave)) {
					text.push(`breaks eye contact.`);
				} else {
					text.push(`将${his}的脸转开。`);
				}
			} else if (slave.devotion < -20) {
				text.push(`${He} 出于恐惧顺从。一旦 ${he} 靠近，你用双手捧住 ${his} 颤抖的脸，凝视着 ${his} 泪水盈盈的 ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${womanP} ${he} 的凝视因被强迫结婚而变得可怕，且`);

				if (canSee(slave)) {
					text.push(`breaks eye contact.`);
				} else {
					text.push(`将${his}的脸转开。`);
				}
			} else {
				text.push(`${He} 顺从地服从。一旦 ${he} 靠近，你用双手捧住 ${his} 的脸，凝视着 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${womanP} ${he} 的凝视因结婚而变得令人安心，并低头略显`);

				if (canSee(slave)) {
					text.push(`微笑着，用${his}的目光扫过你的`);
					if (V.PC.boobs >= 300) {
						text.push(`bosom.`);
					} else {
						text.push(`胸口。`);
					}
				} else {
					text.push(`smile.`);
				}
			}
		} else if (slave.devotion > 75) {
			text.push(`${He} 急忙顺从，高兴地靠近你。一旦 ${he} 靠近，你用双手捧住 ${his} 的脸，凝视着 ${his} ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} 心爱的 ${getWrittenTitle(slave)} 的凝视令人不安，${his} 眼睛在片刻后向下移开。${He} 愤怒地满脸通红。`);
		} else if (slave.devotion > 50) {
			text.push(`${He} 急忙顺从，很高兴能靠近你。当 ${he} 靠近时，你用手掌捧住 ${his} 的脸，凝视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} 的 ${getWrittenTitle(slave)} 强烈关注令人不安，${he} 过了一会儿低下了头，脸颊泛红。`);
		} else if (slave.devotion > 20) {
			text.push(`${He} 急忙顺从，很高兴能靠近你。当 ${he} 靠近时，你用手掌捧住 ${his} 的脸，凝视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} 的 ${getWrittenTitle(slave)} 强烈关注令人担忧，${he} 过了一会儿低下了头，紧张地脸颊泛红。`);
		} else if (slave.devotion >= -20 && slave.trust >= -20) {
			text.push(`${He} 明显考虑过不顺从，但决定现在顺从这样一个看似无害的命令是安全的。当 ${he} 靠近时，你用手掌捧住 ${his} 的脸，凝视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} 的 ${getWrittenTitle(slave)} 强烈关注令人担忧，${he} 过了一会儿低下了头，${his} 下唇因紧张而颤抖。`);
		} else if (slave.trust < -20) {
			text.push(`这个命令让${him}感到恐惧，但${he}更害怕不服从的后果，于是${he}顺从了。当${he}靠近时，你用手掌托住${his}的脸，凝视着${his}的${App.Desc.eyesColor(slave)}。${He}恐惧地低头，开始因恐惧而颤抖，泪水无声地顺着${his}的脸颊滑落。`);
		} else {
			text.push(`${He} 暂停了一下，显然在考虑是否要反抗，但最终决定保存 ${his} 的力量，去应对更艰难的命令，于是屈服了。当 ${he} 靠近时，你用手掌托住 ${his} 的脸，凝视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 回望着你，但过了片刻，${he} 在意志的较量中败下阵来，低下了头。`);
		}

		return text.join(' ');
	}

	function consummation() {
		const text = [];


		text.push(`你轻轻抬起${his}的头，用指尖触碰${his}的下巴，温柔地沿着${his}的嘴唇线条拂过，你的`);

		if (V.PC.title === 1) {
			text.push(`manly`);
		} else {
			text.push(`feminine`);
		}

		text.push(`thumb.`);

		if (slave.lipsTat !== 0) {
			text.push(`你的手指描摹着 ${his} 面部纹身，在 ${his} ${slave.skin} 皮肤上慢慢辨认出图案。`);
		}

		if (slave.piercing.lips.weight + slave.piercing.tongue.weight > 2) {
			text.push(`你逐一触碰 ${his} 脸上的每个穿孔饰品，感受坚硬金属与 ${his} 柔软肌肤的对比。`);
		}

		text.push(`然后，你轻轻倾斜${his}`);

		if (slave.face > 95) {
			text.push(`overwhelmingly stunning`);
		} else if (slave.face > 10) {
			text.push(`alluring`);
		} else if (slave.face >= -10) {
			text.push(`appealing`);
		} else if (slave.face >= -40) {
			text.push(`plain`);
		} else {
			text.push(`rough`);
		}

		text.push(`向后仰头，轻轻触碰${his}`);

		if (slave.lips > 95) {
			text.push(`facepussy`);
		} else {
			if (slave.lips > 70) {
				text.push(`pillowlike`);
			} else if (slave.lips > 40) {
				text.push(`generous`);
			} else if (slave.lips > 20) {
				text.push(`plush`);
			}
			text.push(`lips`);
		}

		text.push(`用你的指尖。你用手指和拇指缓慢地沿着${his}的嘴唇、${his}的下巴、${his}的脸颊，然后环绕着${his}的脸滑动。你用灵巧的手法彻底探索${his}的轮廓。`);

		if (slave.face > 95) {
			text.push(`gorgeous`);
		} else if (slave.face > 10) {
			text.push(`nice`);
		} else if (slave.face >= -10) {
			text.push(`cute`);
		} else if (slave.face >= -40) {
			text.push(`fair`);
		} else {
			text.push(`prominent`);
		}

		text.push(`颧骨。轻擦过${his}的太阳穴，同时轻抚${his}的额头，你沿着${his}的眼睑和鼻子流畅地移动，双手温柔地抚摸${his}的脸，轻轻托起${his}的头，围绕着它轻柔地按摩。你一路向下，缓慢而渐进，一只手沿着${his}的脖子，然后是另一只手，稍作停顿后继续向下，来到${his}的肩膀和`);

		if (slave.fetish !== Fetish.MINDBROKEN) {
			text.push(`${he} 开始急促地喘息，`);
		} else {
			text.push(`开始颤抖，同时`);
		}

		text.push(`你的手滑下${his}的侧面，穿过${his}的背部，沿着${his}的腹部，每一刻都细细品味${his}身体的轮廓，然后再回到${his}的脸上。`);

		if (slave.fetish === Fetish.MINDBROKEN) {
			text.push(`${His}的姿势没有变化。${He}最初只是轻微地对你的触碰做出反应，但随后完全停止了反应。当你停下时，${his} ${App.Desc.eyesColor(slave)}短暂地注视着你的手的移动，然后呆呆地望着${him}前方，等待着对${his}身体的进一步使用。`);
		} else if (slave.relationship === -2) {
			text.push(`${His} 的眼睛逐渐闭上，${he} 缓慢地将 ${his} 的头向后仰，随着 ${he} 感受到你的抚摸而放松下来。${He} 轻轻地喘息着，${he} 感受到你的温暖`);

			if (V.PC.title === 1) {
				text.push(`manly`);
			} else {
				text.push(`feminine`);
			}

			text.push(`手。当你终于停止轻抚 ${him} 时，${his} 的眼睛仍然闭着，${his} 的嘴还保持着片刻狂喜的形状，随后 ${he} 才慢慢睁开 ${his} 的眼睛并朝你微笑，${he} 的 ${his} 脸上露出热切的神情。`);

			if (hasAnyArms(slave)) {
				text.push(`一只手笨拙地伸向${his}的脸，模仿你最后的动作。`);
			}

			if (slave.accent >= 3) {
				text.push(`${He} 尽 ${his} 所能用 ${his} ${App.Desc.eyesColor(slave)} 来表达爱意，因为 ${he} 并不擅长用 ${V.language} 来充分表达 ${himself}。`);
			} else if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He}尽${his}所能向${his} ${App.Desc.eyesColor(slave)}表达爱意。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}爱你。`);
			} else {
				text.push(`${Spoken(slave, `"我爱你，${Master}，"`)} ${he} ${say}s dreamily.`);
			}

			text.push(`${He}看起来${he}想要的远不止你单纯的抚摸。`);
		} else if (slave.devotion > 50 && slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			text.push(`当你开始触碰 ${his} 时`);

			if (slave.face > 95) {
				text.push(`gorgeous`);
			} else if (slave.face > 10) {
				text.push(`lovely`);
			} else if (slave.face >= -10) {
				text.push(`pretty`);
			} else if (slave.face >= -40) {
				text.push(`homely`);
			} else {
				text.push(`ugly`);
			}

			text.push(`face, ${he} 微笑着看着你，并将你的手握在 ${hers} 的手中，跟随它的动作。${He} 努力阻止 ${himself} 在你高超的手中失去 ${himself}。${He} 将 ${his} 对性支配的倾向带到了几乎不服从的边缘，当 ${he} 开始反过来抚摸你的脸时。当你终于停下时，${his} 的眼睛闭上了，${he} 正在微笑。`);

			if (slave.accent >= 3) {
				text.push(`${He} 尽 ${his} 所能通过 ${his} ${App.Desc.eyesColor(slave)} 来传达兴奋，因为 ${he} 不够精通 ${V.language} 语言，无法表达 ${himself}。`);
			} else if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He}尽${his}所能，用${his} ${App.Desc.eyesColor(slave)}来表达兴奋之情。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}喜欢那样。`);
			} else {
				text.push(`${Spoken(slave, `"真有趣，${Master}，"`)} ${he} ${say}s cheerfully.`);
			}

			text.push(`${He}看着你，${his}的眼睛几乎在乞求你给${him}的不只是抚摸。`);
		} else if (slave.devotion > 50 && slave.fetish === "cumslut" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			text.push(`当你的手触碰到 ${He} 时，${He} 身体僵硬，但随着你的手指在 ${his} 的脸上慢慢移动，${He} 逐渐放松。当你将手指沿着 ${his} 的嘴唇移动时，${he} 的反应几乎就像 ${he} 正在接受口交一样。${He} 开始轻轻地吮吸你的手指，在你的手中发出呜咽声，并将 ${himself} 肮脏地压在你的`);

			if (V.PC.boobs >= 1400) {
				text.push(`giant tits.`);
			} else if (V.PC.boobs >= 1200) {
				text.push(`huge breasts.`);
			} else if (V.PC.boobs >= 1000) {
				text.push(`big breasts.`);
			} else if (V.PC.boobs >= 800) {
				text.push(`prominent breasts.`);
			} else if (V.PC.boobs >= 650) {
				text.push(`unremarkable breasts.`);
			} else if (V.PC.boobs >= 500) {
				text.push(`乳房。`);
			} else if (V.PC.boobs >= 300) {
				text.push(`tiny breasts.`);
			} else if (V.PC.title > 0) {
				text.push(`manly chest.`);
			} else {
				text.push(`non-existent breasts.`);
			}

			if (slave.teeth === "pointy") {
				text.push(`${He}非常小心，避免被${his}的尖牙刺到你的手指。`);
			} else if (slave.teeth === "fangs") {
				text.push(`${He} 一动不动，好让你能沿着${his}的獠牙摸过去而不被扎到。`);
			} else if (slave.teeth === "fang") {
				text.push(`你工作时对${his}的独牙多花了点心思。`);
			}

			text.push(`${He} 在你停止抚摸 ${him} 之前达到一次微弱的高潮。`);

			if (slave.accent >= 3) {
				text.push(`${He} 尽 ${his} 最大努力向 ${his} ${App.Desc.eyesColor(slave)} 传达丝毫不减的欲望，因为 ${he} 不太会说 ${V.language}，无法表达 ${himself}。`);
			} else if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He} 尽 ${his} 最大努力，以 ${his} ${App.Desc.eyesColor(slave)} 传达毫不减退的欲望。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}喜欢那样。`);
			} else {
				text.push(`${Spoken(slave, `"真有趣，${Master}，"`)} ${he} ${say}s lustfully.`);
			}

			text.push(`${He}看着你，仿佛${he}想要的不仅仅是你的手触碰${him}。`);
		} else if (slave.devotion > 50) {
			text.push(`${He} 以虔诚的态度接受你的触碰，在你温柔抚摸 ${his} 的脸庞时，${his} 的头向后仰去。${He} 将 ${his} 的身体前倾，${himself} 靠近你，你感受到 ${his} 身体传来的灼热`);

			const firm = V.PC.boobsImplant / V.PC.boobs >= .60 ? "firm" : "soft";
			if (V.PC.boobs >= 1400) {
				text.push(`expansive ${firm} 胸口。`);
			} else if (V.PC.boobs >= 1200) {
				text.push(`huge ${firm} 乳房。`);
			} else if (V.PC.boobs >= 1000) {
				text.push(`big ${firm} 乳房。`);
			} else if (V.PC.boobs >= 800) {
				text.push(`soft breasts.`);
			} else if (V.PC.boobs >= 500) {
				text.push(`乳房。`);
			} else if (V.PC.boobs >= 300) {
				text.push(`small chest.`);
			} else if (V.PC.title > 0) {
				text.push(`manly chest.`);
			} else {
				text.push(`flat chest.`);
			}

			text.push(`${He} 缓缓闭上${his}双眼，当你终于停下时，`);

			if (hasAnyArms(slave)) {
				text.push(`${he}愉悦地让${his}的手滑过${his}的脸庞，正是你上次触碰${him}的位置，`);
			} else {
				text.push(`there is`);
			}

			text.push(`${his} ${slave.skin}脸上欣喜若狂的神情。`);

			if (slave.accent >= 3) {
				text.push(`${He}尽${his}最大努力，用${his} ${App.Desc.eyesColor(slave)}来表达忠诚，因为${he}对${his}用${V.language}表达这种情感的能力没有信心。`);
			} else if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He}尽${his}所能，以${his} ${App.Desc.eyesColor(slave)}表达虔诚。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}爱你。`);
			} else {
				text.push(`${Spoken(slave, `"我爱你，${Master}，"`)} ${he} ${say}s jubilantly.`);
			}

			text.push(`${He} 渴望地看着你，几乎像是 ${he} 迫不及待地想说，${he} 想要的不只是你的轻抚。`);
		} else if (slave.devotion > 20) {
			text.push(`${He}心甘情愿地接受你的触碰。由于你离${him}如此之近，你感觉到相当大的骚动在`);

			if (slave.physicalAge > 30) {
				text.push(`${woman};`);
			} else {
				text.push(`${girl};`);
			}

			text.push(`${he}正在作为奴隶履行${his}的职责，顺从你的意愿，而${his}的内心可能正挣扎于抗拒、服从，甚至可能是被你触碰${his}的脸时被迫浮现的某种奉献之情。当你终于移开手时，${his}用${App.Desc.eyesColor(slave)}充满探寻的目光注视着你，寻找着那些并不存在的答案。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His}眼神恳求一个答案：就这样吗？`);
			} else if (!canTalk(slave)) {
				text.push(`${He} 迟疑地打着手势，问是不是就这样。`);
			} else {
				text.push(`${He} asks hesitantly, ${Spoken(slave, `"就、就这样吗，${Master}？"`)}`);
			}
		} else if (slave.devotion >= -20 && slave.trust < -20) {
			text.push(`${He}因你的触碰而恐惧地颤抖。当你沿着${his}毫无抵抗的脸移动着手，${his}对惩罚的渴望使${him}僵硬起来，${his}的紧张情绪也显露出来。你继续抚摸着${his}的脸颊，享受着${his}的恐惧，而这种逐渐加深的亲密感开始发挥作用。${He}开始放松，${his}的抵抗逐渐减弱，${his}的眼睛也开始闭上。当你最终移开手时，${he}久久地注视着你，${his}的眼睛向上瞥着你，然后明显地意识到${himself}，并提醒自己${he}是奴隶，而你是${his}的主人。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His}眼神恳求一个答案：就这样吗？`);
			} else if (!canTalk(slave)) {
				text.push(`${He} 迟疑地打着手势，问是不是就这样。`);
			} else {
				text.push(`${He} asks hesitantly, ${Spoken(slave, `"就、就这样吗，${Master}？"`)}`);
			}
		} else if (slave.trust < -50) {
			text.push(`${He} 几乎被恐惧冻住，你开始抚摸 ${his} 的脸时，${he} 完全没有抵抗。事实上，${He} 几乎没有任何反应。${his} 盯着你看，当你将手指滑过 ${He} 刚硬的脸庞时，感觉就像在触摸一尊雕像。${he} 充满了恐惧，以至于当 ${him} 明白你不会伤害 ${him} 时，${he} 仍然僵硬不动。当你厌倦了触摸`);

			if (slave.physicalAge > 30) {
				text.push(`${woman}`);
			} else {
				text.push(`${girl}`);
			}

			text.push(`当你把手移开时，${he}满脸不解地盯着你。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His}眼神恳求一个答案：就这样吗？`);
			} else if (!canTalk(slave)) {
				text.push(`${He}痉挛地打着手势，恐惧地乞求确认是否就到此为止。`);
			} else {
				text.push(`${He} asks nervously, ${Spoken(slave, `"就、就这样吗，${Master}？"`)}`);
			}

			text.push(`然后 ${he} cringes.`);
		} else {
			text.push(`${He} 反射性地转过身去，但你用一只手抓住了 ${his} 的头，另一只手则缓慢而温柔地沿着 ${his} 的脸移动。${he} 咳嗽着向后倾斜，但你用 ${him} 将身体前倾，将 ${him} 按在你的桌子上，没有停止对 ${his} 头部的温柔触碰。${He} 狂乱地试图挣脱你的掌控，但 ${his} 的挣扎逐渐平息，因为 ${he} 意识到你不会再继续下去了。当你厌倦了这一切，将手移开时，${he} 用完全困惑的眼神盯着你。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His} 的眼神要求一个回答：就这样？`);
			} else if (!canTalk(slave)) {
				text.push(`${He} 烦躁地打着手势，问是不是就这样。`);
			} else {
				text.push(`${He} splutters, ${Spoken(slave, `"就这样吗，${Master}！？"`)}`);
			}
		}

		return text.join(' ');
	}
};
