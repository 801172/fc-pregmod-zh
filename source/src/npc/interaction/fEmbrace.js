/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fEmbrace = function(slave) {
	const frag = new DocumentFragment();

	const {
		He, His,
		he, his, him, himself, wife, hers, woman, girl
	} = getPronouns(slave);

	const {title: Master, say} = getEnunciation(slave);

	const {woman: womanP} = getPronouns(V.PC);
	const bosom = V.PC.boobs >= 300 ? "bosom" : "chest";

	const text = new SpacedTextAccumulator(frag);

	text.push(
		intro(),
		setup(),
		consummation(),
		aftermath(),
	);

	text.toParagraph();

	return frag;

	function intro() {
		const text = [];

		text.push(`你让${slave.slaveName}去`);

		if (hasAnyLegs(slave)) {
			text.push(`站在你面前。`);
		} else {
			text.push(`让另一名奴隶把${him}放到你的桌上。`);
		}

		if (slave.fetish === Fetish.MINDBROKEN && slave.relationship !== -3) {
			text.push(`${He} 自动服从。${He} 记得当 ${getWrittenTitle(slave)} 的命令没有被遵守时，会有惩罚。`);
		} else if (slave.relationship === -2) {
			text.push(`${He}兴奋地顺从了，很高兴能靠近${his}渴望的对象。一旦${he}靠近，你双手捧起${his}完全放松的头，深深地凝视`);

			if (canSee(slave)) {
				text.push(`into ${his} ${App.Desc.eyesColor(slave)}. ${He} finds the intense look from the ${womanP} ${he} loves overwhelming, and ${his} 片刻之后，目光向下瞟去。`);
			} else {
				text.push(`落在${his}的脸上。${He}感觉到来自${he}所爱的${womanP}的强烈注视，觉得难以承受，过了一会儿便移开了目光。`);
			}

			text.push(`${He} blushes furiously.`);
		} else if (slave.relationship === -3) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				text.push(`${He}机械地服从了。${He}记得当${getWrittenTitle(slave)}的命令没有被遵守时，就会有惩罚。当${he}靠近时，你用手掌托住${his}的脸，凝视着${his}空洞的${App.Desc.eyesColor(slave)}。${He}没有任何反应。`);
			} else if (slave.devotion+slave.trust >= 175) {
				text.push(`${He}温柔地服从了，赶紧靠近与${him}结婚的${womanP}。当${he}靠近时，你用手捧住愿意的${wife}的头，深情地凝视着${his}的${App.Desc.eyesColor(slave)}。${He}觉得来自与${womanP}结婚的${he}那充满肯定的凝视令人感动，便低头看着`);

				if (canSee(slave)) {
					text.push(`微笑着，${his}的目光在你的${bosom}上扫过。`);
				} else {
					text.push(`smile.`);
				}
			} else if (slave.devotion < -20 && slave.trust > 20) {
				text.push(`${He}服从了。一旦${he}靠近，你拿起你那不情愿的${wife}的头，深情地注视着${his}的${App.Desc.eyesColor(slave)}。${He}发现来自${womanP}的${he}被迫结婚后那强烈的目光令人不安，且`);

				if (canSee(slave)) {
					text.push(`breaks eye contact.`);
				} else {
					text.push(`将${his}的脸转开。`);
				}
			} else if (slave.devotion < -20) {
				text.push(`${He}因恐惧而服从。一旦${he}靠近，你拿起你那不愿意的${wife}的头，深情地注视着${his}泪眼朦胧的${App.Desc.eyesColor(slave)}。${He}发现来自${womanP}的${he}被迫结婚后那强烈的目光令人恐怖，且`);

				if (canSee(slave)) {
					text.push(`breaks eye contact.`);
				} else {
					text.push(`将${his}的脸转开。`);
				}
			} else {
				text.push(`${He}顺从地服从了。一旦${he}靠近，你拿起你那愿意的${wife}的头，深情地注视着${his}的${App.Desc.eyesColor(slave)}。${He}发现来自${womanP}的${he}结婚后那强烈的目光令人安心，然后低头略显`);

				if (canSee(slave)) {
					text.push(`微笑着，${his}的目光在你的${bosom}上扫过。`);
				} else {
					text.push(`smile.`);
				}
			}
		} else if (slave.devotion > 75) {
			text.push(`${He}欣喜地顺从，因为靠近你而感到非常开心。当${he}靠近时，你将${his}完全放松的头捧在手中，深情地凝视着${his}的${App.Desc.eyesColor(slave)}。${He}发现来自${his}的挚爱${getWrittenTitle(slave)}那专注的目光令人不安，${his}在片刻之后目光向下移开。${He}羞愧地满脸通红。`);
		} else if (slave.devotion > 50) {
			text.push(`${He}慈爱地顺从，靠近你让${him}感到无比喜悦。当${he}靠近时，你将${his}完全放松的头捧在手中，深情地凝视着${his}的${App.Desc.eyesColor(slave)}。${He}发现来自${his}的${getWrittenTitle(slave)}那专注的注视令人不安，${he}在片刻之后低头看去，满脸通红。`);
		} else if (slave.devotion > 20) {
			text.push(`${He}快乐地顺从，因为能靠近你而感到非常高兴。当${he}靠近时，你将${his}愿意的头捧在手中，深情地凝视着${his}的${App.Desc.eyesColor(slave)}。${He}发现来自${his}的${getWrittenTitle(slave)}那专注的注视令人担忧，${he}在片刻之后低头看去，羞涩地满脸通红。`);
		} else if (slave.devotion >= -20 && slave.trust >= -20) {
			text.push(`${He} 明显考虑过违抗命令，但决定暂时遵从这个看似无害的指令是安全的。一旦 ${he} 靠近，你抓住 ${his} 的头，凝视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 发现来自 ${his} 的 ${getWrittenTitle(slave)} 的强烈关注令人不安，${he} 过了一会儿低头，${his} 的下唇因紧张而颤抖。`);
		} else if (slave.trust < -20) {
			text.push(`这个命令让 ${him} 恐惧，但 ${he} 对违抗命令的后果更加害怕，于是 ${he} 遵从了命令。当 ${he} 靠近时，你拿起 ${his} 颤抖的头，深深地凝视着 ${his} 的 ${App.Desc.eyesColor(slave)} 一会儿。${He} 恐惧地低下头，开始因恐惧而发抖，泪水顺着 ${his} 的脸颊流下。`);
		} else {
			text.push(`${He} 暂停了一下，显然在考虑是否要抵抗，但最终决定节省 ${his} 的体力，以应对更艰难的命令，于是屈服了。当 ${he} 靠近时，你花了一瞬间时间，深深地凝视着 ${his} 的 ${App.Desc.eyesColor(slave)}。${He} 回望着你，但几秒钟后，${he} 在意志的较量中败下阵来，低下了头。`);
		}

		return text.join(' ');
	}

	function setup() {
		const text = [];

		text.push(`你绕到${him}身边，双手环住${his}的腹部，`);

		if (hasAnyLegs(slave)) {
			text.push(`轻轻将${him}拉近你身边`);
		} else {
			text.push(`向你桌上的 ${him} 靠近`);
		}

		text.push(`然后用双臂环住${his}的肩膀。`);

		if (hasAnyLegs(slave)) {
			text.push(`你把臀部压向${hers}，`);
		} else {
			text.push(`你用双臂把${him}扶着靠在你身上，`);
		}

		if (slave.trust > 20) {
			text.push(`让${him}倚靠着，同时承受${him}压在你身上的重量。`);
		} else {
			text.push(`但${he}试图躲开你，推着你的手臂。`);
		}

		text.push(`你在长久而温柔的怀抱中深情地紧抱${him}。`);

		return text.join(' ');
	}

	function consummation() {
		const text = [];

		if (slave.boobs < 2600) {
			if (slave.nipples === "huge") {
				text.push(`你感觉到 ${his} 大而坚硬的乳头抵着你的`);
			} else if (slave.nipples === "puffy") {
				text.push(`你感觉到 ${his} 坚硬、鼓胀的乳头抵着你的`);
			} else if (slave.nipples === "flat") {
				text.push(`你能感受到${his}平坦乳头的凸起触碰你的`);
			} else if (slave.nipples === "partially inverted") {
				text.push(`你感觉到 ${his} 部分倒置的乳头抵着你的`);
			} else if (slave.nipples === "inverted") {
				text.push(`你感觉到${his}倒置的乳头贴着你的`);
			} else if (slave.nipples === "fuckable") {
				text.push(`你感受到${his}乳头的缝隙抵在你的`);
			} else {
				text.push(`你感觉到${his}坚挺的乳头贴着你的`);
			}

			text.push(`用手臂当你将手臂向下环绕着${his}的乳房时。`);

			if (slave.devotion > 20) {
				text.push(`你从容地保持这个姿势，感受${his}的心跳贴着你。${He}的呼吸开始加快，随后你一只手臂仍环着${him}，移动到${his}面前。`);
			} else {
				text.push(`当你向${his}的前方移动时，一只手仍然环抱着${him}，${he}再次试图挣脱，但你紧紧地握住了${him}，并向${him}低声说出其他选择，提醒着${him}。`);
			}
			text.push(`你环抱着 ${his} 的背部，将 ${his} 的胸部紧贴在你的 ${bosom} 上。`);
		} else {
			text.push(`${His}巨大的胸部太大了，你无法将双臂完全环绕住，于是开始将双臂绕上${his}的腰。你感受到${his}的心跳在你的胸口跳动，${he}开始因你将${his}抵在你的${bosom}上而呼吸加快。`);
		}

		return text.join(' ');
	}

	function aftermath() {
		const text = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			text.push(`${His}的姿势没有改变。${He}最初只是对你身体的触碰有轻微的反应，但最终在你温暖的怀抱中${he}放松下来，靠在${him}身上。你知道这可能只是生理上的反应，没有更多。在短暂的一刻，你似乎在${his}呆滞的眼中察觉到了一丝生命的火花，但很快，它又消失了。当你停下时，${his} ${App.Desc.eyesColor(slave)}短暂地追踪着你手部的移动，然后${he}呆滞地盯着${him}前方，不明白正在发生什么。`);
		} else if (slave.relationship === -2) {
			text.push(`In the warmth of your embrace, ${he} turns towards you, ${his} passionate ${App.Desc.eyesColor(slave)} 专注地凝视着你的脸。 ${He} 凑近你，在你抱着时吻了你 ${him}. ${His} 心跳加快，随后渐渐放缓，随着 ${he} grows accustomed to your body against ${hers}. Eventually, ${he} relaxes totally and ${his} eyes gradually close, melting in your arms. When you finally stop and relax your embrace, ${his} eyes remain closed and ${his} 嘴唇还保持着一瞬狂喜的形状，随后才 ${he} slowly opens ${his} 眼里和笑容中都带着幸福的神情看着你 ${his} 脸上。`);

			if (hasAnyArms(slave)) {
				text.push(`${His} 的手伸向你的手臂，${he} 渴望地抚摸着它们。`);
			}

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He} 慢慢睁开它们，并尽${his}所能用${his} ${App.Desc.eyesColor(slave)}表达爱意。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}爱你。`);
			} else {
				text.push(`${Spoken(slave, `"我爱你，${Master}，"`)} ${he} ${say}s dreamily.`);
			}

			text.push(`${He} 看着你，用 ${his} 的眼神几乎是在恳求你，${he} 想要的远不止一个拥抱。`);
		} else if (slave.devotion > 50 && slave.fetish === "dom" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			text.push(`在你柔软温暖的怀抱中，${he}努力阻止${himself}在你怀里失去${himself}。`);

			if (hasAnyArms(slave)) {
				text.push(`${He}开始拥抱你`);

				if (hasBothArms(slave)) {
					text.push(`in ${his} arms`);
				} else {
					text.push(`with ${his} arm`);
				}

				text.push(`也是如此。当你温柔地把${him}搂在怀里时，${he}的呼吸变得愈发粗重，也开始深情地回抱你，${his}对性支配的倾向促使${him}在拥抱中与你相互较劲。`);
			} else {
				text.push(`当你轻轻将 ${him} 搂在怀里时，${he} 呼吸变得更加粗重，随后放松地靠在你身上。`);
			}

			text.push(`当你终于停下并放松拥抱时，${his}闭上了眼睛，${he}正幸福地微笑着。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He} 慢慢睁开它们，并尽${his}所能用${his} ${App.Desc.eyesColor(slave)}表达兴奋。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}喜欢那样。`);
			} else {
				text.push(`${Spoken(slave, `"我爱你，${Master}，"`)} ${he} ${say}s cheerfully.`);
			}

			text.push(`${He}急切地望着你，${his}的眼睛几乎在说${he}希望你给${his}的${Master}一个比仅仅拥抱更多的东西。`);
		} else if (slave.devotion > 50) {
			text.push(`${He}在你的臂弯中虔诚地叹息，然后慢慢放松下来。${He}转向你，${his}充满爱意的${App.Desc.eyesColor(slave)}专注地凝视着你的脸。你感觉到${his}的心脏在你的胸口加速跳动，于是你轻轻收紧了双臂。`);

			if (hasAnyArms(slave)) {
				text.push(`${His} ${hasBothArms(slave) ? `hands` : `hand`} 伸手搂向你的手臂，${he} 在你紧抱时渴望地抚摸着。`);
			}

			const firm = V.PC.boobsImplant/V.PC.boobs >= .60 ? "firm" : "soft";
			text.push(`${He} 逐渐闭上 ${his} 的眼睛，当 ${he} 把 ${his} 的身体靠在你身上，融化在你温暖的怀抱中，你感受到来自 ${his} 身体的强烈热量接触到你的身体`);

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

			text.push(`当你终于停下来时，`);

			if (hasAnyArms(slave)) {
				text.push(`${he} 用${his}的手伸向你的脸，轻轻抚摸你的脸颊，`);
			} else {
				text.push(`${he} turns to you,`);
			}

			text.push(`${his} ${slave.skin}脸上欣喜若狂的神情。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${He}尽${his}所能，以${his} ${App.Desc.eyesColor(slave)}表达虔诚。`);
			} else if (!canTalk(slave)) {
				text.push(`${He}比划着表示${he}爱你。`);
			} else if (slave.accent >= 3) {
				text.push(`${He} does ${his} best to communicate devotion with ${his} ${App.Desc.eyesColor(slave)}, since ${he}'s not confident in ${his} ability to express it in ${V.language}.`);
			} else {
				text.push(`${Spoken(slave, `"我爱你，${Master}，" ${he} `)} ${say}s elatedly.`);
			}

			text.push(`${He} 渴望地看着你，几乎像是 ${he} 迫不及待地想说，${he} 想要的不只是一个拥抱。`);
		} else if (slave.devotion > 20) {
			text.push(`${He}心甘情愿地把${himself}交到你怀抱中。你离${him}如此之近，能感觉到其中相当的不安`);

			if (slave.physicalAge > 30) {
				text.push(`${woman};`);
			} else {
				text.push(`${girl};`);
			}

			text.push(`${he}正在顺从你的意愿，履行${his}作为奴隶的职责，并且可能正纠结于抵抗、顺从，甚至或许是依恋的复杂情绪——你轻柔的拥抱贴着${his}的身体，将这些情绪强行推到了${his}思绪的前沿。在感受你温柔双臂的环抱时，${He}缓缓闭上了${his}眼睛。当你终于停下并放松拥抱时，${his}${App.Desc.eyesColor(slave)}睁开，困惑地凝视着你。尽管${he}已经接受了作为性奴隶的生活，${he}看起来却像是${he}不知道该如何看待这种非性的身体接触。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His}眼神恳求一个答案：就这样吗？`);
			} else if (!canTalk(slave)) {
				text.push(`${He} 迟疑地打着手势，问是不是就这样。`);
			} else {
				text.push(`${He} asks hesitantly, ${Spoken(slave, `"就、就这样吗，${Master}？"`)}`);
			}
		} else if (slave.devotion >= -20 && slave.trust < -20) {
			text.push(`${He} 在你的触碰下害怕地颤抖。当你轻轻将 ${his} 颤抖的身体压在你身上时，${his} 对惩罚的恐惧促使 ${him} 在你的臂弯中僵硬起来。虽然 ${he} 继续颤抖，你仍然继续拥抱 ${him}，享受 ${his} 的恐惧，而逐渐加深的身体亲密感开始发挥作用。${He} 开始放松，${his} 的抵抗减弱，${his} 的眼睛开始闭上。当你短暂地放松双臂时，${he} 打开 ${his} 的眼睛，长时间地注视着你，${his} 的目光向上扫向你的脸庞，然后明显地意识到 ${himself}，并提醒自己 ${he} 是奴隶，而你是 ${his} 的主人。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His}眼神恳求一个答案：就这样吗？`);
			} else if (!canTalk(slave)) {
				text.push(`${He} 迟疑地打着手势，问是不是就这样。`);
			} else {
				text.push(`${He} asks hesitantly, ${Spoken(slave, `"就、就这样吗，${Master}？"`)}`);
			}
		} else if (slave.trust < -50) {
			text.push(`${He} 吓得几乎僵住，你开始用双臂搂紧时也没有反抗 ${him}. In fact, ${he} barely reacts at all. ${He} 盯着你继续收紧的双臂，但就像触碰到一尊雕像。 ${He} is so filled with terror that ${he} 即便情况已变得清楚，它依然僵硬 ${him} you're not going to hurt ${him}. 当你厌倦了拥抱静止`);

			if (slave.physicalAge > 30) {
				text.push(`${woman}`);
			} else {
				text.push(`${girl}`);
			}

			text.push(`并松开${him}，${he}完全不解地盯着你。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His}眼神恳求一个答案：就这样吗？`);
			} else if (!canTalk(slave)) {
				text.push(`${He}痉挛地打着手势，恐惧地乞求确认是否就到此为止。`);
			} else {
				text.push(`${He} asks nervously, ${Spoken(slave, `"就、就这样吗，${Master}？"`)}`);
			}

			text.push(`随后${he}畏缩了一下，不确定你接下来要做什么。`);
		} else {
			text.push(`${He} 反射性地试图从你的双臂中挣脱，但你继续将 ${him} 环在臂中。颤抖着，${he} 狂热地试图远离你，但你与 ${him} 一同向前倾身，将 ${him} 按在你的书桌前，继续紧握着 ${him}。${He} 狂热地试图从你的掌控中挣脱，但 ${his} 的挣扎逐渐平息，当 ${he} 意识到你不会继续深入时。当你厌倦了这件事并释放 ${him} 时，${he} 用完全的困惑盯着你看。`);

			if (!hasAnyArms(slave) && !canTalk(slave)) {
				text.push(`${His} 的眼神要求一个回答：就这样？`);
			} else if (!canTalk(slave)) {
				text.push(`${He} 烦躁地打着手势，问是不是就这样。`);
			} else {
				text.push(`${He} splutters, ${Spoken(slave, `"就这样吗，${Master}！？"`)}`);
			}

			text.push(`${He}无法控制地颤抖着，对你接下来要做什么感到忧惧。`);
		}

		return text.join(' ');
	}
};
