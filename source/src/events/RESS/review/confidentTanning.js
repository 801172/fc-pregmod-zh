App.Events.RESSConfidentTanning = class RESSConfidentTanning extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.weatherToday.severity <= 1,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.trust > 50,
				s => s.devotion > 20,
				s => s.anus !== 0,
				canDoAnal,
				s => s.vagina !== 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl, woman
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const arms = hasBothArms(eventSlave) ? `arms` : `arm`;
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`这是异常美好的一天，阳光温和，微风轻拂，空气中没有任何令人不适或危险的东西。下午过半，你从性与生意的繁忙日程中抽身，漫步走到顶层公寓的某个阳台上。似乎`,
			contextualIntro(PC, eventSlave, true),
			`也被类似的冲动击中。`,
		);
		if (eventSlave.assignment === Job.REST) {
			r.push(`${He} 被安排除了休息几乎什么都不做，`);
		} else {
			r.push(`这是${his}的休息时段之一，`);
		}
		r.push(`所以 ${he}'s 来到这里，躺在毛巾上赤裸着享受阳光。`);
		if (skinToneLevel(eventSlave.skin) > 20) {
			r.push(`${His}的${eventSlave.skin}皮肤不太会晒黑，所以${he}只是出来沐浴阳光的温暖。${His}的身体因放在${him}旁边的瓶子里的乳液而泛着光泽，但那只是普通的通用乳液。`);
		} else if (eventSlave.skin === "sun tanned") {
			r.push(`${His}晒黑的皮肤泛着乳液的光泽，乳液瓶就放在${him}旁边。`);
		} else if (eventSlave.skin === "spray tanned") {
			r.push(`由于${his}的假晒黑否则会被太阳（颇讽刺地）毁掉，${his}的皮肤因涂了防晒乳而发亮，那瓶防晒乳就放在${him}旁边。`);
		} else {
			r.push(`${His}的皮肤因${him}旁边瓶子里的防晒乳而泛着光泽。${him}若让太阳毁掉${his}的${eventSlave.skin}皮肤，那就太愚蠢了。`);
		}
		r.toParagraph();
		r.push(`${He}'s lying on ${his} back with ${his} ${arms} outstretched, ${his}`);
		if (eventSlave.boobs > 5000) {
			r.push(`巨大的乳房在两侧安放着。它们如此庞大，以至于在 ${him} 两侧触碰到地面。`);
		} else if (eventSlave.boobs > 800 && eventSlave.boobsImplant === 0) {
			r.push(`丰满的胸部自然地垂落于两侧。`);
		} else if (eventSlave.boobsImplant / eventSlave.boobs >= 0.50) {
			r.push(`假乳房保持其骄傲的形状，无论怎样。`);
		} else {
			r.push(`丰满的胸部略微向两侧倾斜，随着${his}的呼吸，${his}的胸部一起起伏。`);
		}
		r.push(`${He}放松且缓慢呼吸，不清楚${he}是否已经入睡。${He}没有被激起欲望，而${his}`);
		switch (eventSlave.nipples) {
			case "tiny":
				r.push(`小小的乳头柔软地贴着${his}的乳房。`);
				break;
			case "flat":
				r.push(`乳头与 ${his}被阳光照射的乳晕无缝融合。`);
				break;
			case "puffy":
				r.push(`丰满的乳头在阳光下柔软。`);
				break;
			case "partially inverted":
				r.push(`部分内陷的乳头被拉回 ${his} 柔软的乳房组织中。`);
				break;
			case "inverted":
				r.push(`完全倒置的乳头完全被阳光的光线隐藏起来。`);
				break;
			case "huge":
				r.push(`巨大的乳头柔软得你从未见过。`);
				break;
			case "fuckable":
				r.push(`可交配的乳头在阳光下看起来温暖而诱人。`);
				break;
			default:
				r.push(`乳头在阳光下看起来柔软而温暖。`);
		}
		r.push(`当你打量${his}光彩照人的身体时，${he}感觉到了你的存在，要么透过${his}闭着的眼睛意识到你在那里，要么因你的靠近而从浅睡中醒来。${He}把${his} ${App.Desc.eyesColor(eventSlave)}睁开一条缝，惬意地舒展身体，慵懒地拱起${his}背，低声说道：“嗨，${Master}。”`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`问问 ${him}，${he} 是否需要帮忙处理 ${his} 的晒黑。`, ask),
			new App.Events.Result(`只管和 ${him} 一起享受阳光`, enjoy),
			new App.Events.Result(`带你优秀的奴隶去海滩度过一天`, bring)
		]);

		function ask() {
			let didVaginal = false;
			let didAnal = false;
			const r = new SpacedTextAccumulator();
			r.push(`你问 ${him} 是否需要帮助 ${he} 涂 ${his} 的 tan。${He} 瞬间看起来有些困惑，但随后 ${he} 捉住了`);
			if (canSee(eventSlave)) {
				r.push(`你眼中的光芒`);
				if (V.PC.dick !== 0) {
					r.push(`并注意到你逐渐硬挺的阳具。`);
				} else {
					r.push(`还有你脸颊上的红晕。`);
				}
			} else {
				r.push(`进入状态。`);
			}
			r.push(`"哦，"${he}${say}调皮地，`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60) {
				r.push(
					Spoken(eventSlave, `"我的背晒伤了！求你了，${Master}，帮帮我！"`),
					`${He}翻过身静静躺着，顺从地放松下来叹了口气，当你`
				);
				if (eventSlave.belly >= 5000) {
					r.push(`climb atop`);
				} else {
					r.push(`settle against`);
				}
				r.push(`${his} 温暖的后背并接受 ${him}。`);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "cumslut" && eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60) {
				r.push(
					Spoken(eventSlave, `“我的背快晒伤了！求你了，${Master}，帮帮我！我需要找个地方把它藏起来！”`),
					`${He} 饥渴地扑向你的胯下，蹭着你，舔着你，并且`);
				if (V.PC.dick !== 0) {
					r.push(`sucking your dick`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eating you out`);
				}
				r.addToLast(`.`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60) {
				r.push(
					Spoken(eventSlave, `"我被晒伤了！我最好进去。但是 ${Master} 里面的人会看到我 naked！"`),
					`${He}以假扮的恐怖表情看着你，并在你将${his}被太阳晒暖的身体拉进穹顶建筑并带入一个开放空间进行彻底的公开性行为时，逐渐充满欲望地咯咯笑。`
				);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60) {
				r.push(
					Spoken(eventSlave, `"我的屁股晒伤了！求你了，${Master}，帮帮我！"`),
					`${He}转过身，把${his}臀部朝向太阳，撅起来将${his}屁眼暴露在阳光下，然后开始淫荡地一张一合，求你帮${his}肛门免于晒伤。${He}开心地咯咯笑着，${he}感到`
				);
				if (V.PC.dick !== 0) {
					r.push(`your cockhead`);
				} else {
					r.push(`a strap-on`);
				}
				r.push(`刺入 ${his} 的屁眼，并开始把 ${himself} 向后顶向你，力度就像你把它顶进 ${him} 一样猛。`);
				didAnal = true;
			} else if (eventSlave.fetish === "boobs" && eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60) {
				r.push(
					Spoken(eventSlave, `"我的乳房被晒伤了！请帮帮我，${Master}！"`),
					`${He}扭动着${his}的躯干，让${himself}诱人地晃动，然后开心地咯咯笑着，而你`
				);
				if (V.PC.dick !== 0) {
					r.push(`爬到${him}身上，将自己滑入`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`在${his}润滑的乳头之间`);
						if (V.PC.vagina !== -1) {
							r.addToLast(`, 偶尔骑上来把${his}硬挺的乳头滑进你的阴唇之间`);
						}
					} else {
						r.addToLast(`一路进入一个可fuck的乳房，并用手指照顾另一个。`);
					}
					r.addToLast(`.`);
				} else {
					r.push(`begin to`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`play with`);
					} else {
						r.push(`finger`);
					}
					r.push(`${his} nipples.`);
				}
				seX(eventSlave, "mammary", V.PC, "penetrative");
			} else if (eventSlave.trust >= 80 && (eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
				r.push(
					Spoken(eventSlave, `"我的阴茎被晒伤了！求你了，${Master}，帮我找个地方藏起来！"`),
					`${He}扭动${his}骨盆，让${himself}诱人地晃动，然后在你骑上${him}、把${his}被太阳晒暖的鸡巴深深滑进你的时开心地咯咯笑着`
				);
				if (V.PC.vagina !== -1) {
					if (V.PC.vagina === 0) {
						r.push(`处女阴户。你试图保持镇定并享受这种感觉，第一次感受到它被阴茎拉伸时的 <span class="virginity loss">感觉。</span>`);
						V.PC.vagina = 1;
					} else {
						r.push(`小穴。`);
					}
					seX(eventSlave, "penetrative", V.PC, "vaginal");
				} else {
					if (V.PC.anus === 0) {
						r.push(`紧致，<span class="virginity loss">曾经是处女</span>的肛门`);
						V.PC.anus = 1;
					} else {
						r.push(`asshole`);
					}
					seX(eventSlave, "penetrative", V.PC, "anal");
					if (V.PC.prostate > 0) {
						r.addToLast(`，因温暖撩拨前列腺的愉悦而颤抖。`);
					} else {
						r.addToLast(`.`);
					}
				}
				tryKnockMeUp(V.PC, 20, 0, eventSlave);
			} else if (eventSlave.vagina <= 0) {
				r.push(
					Spoken(eventSlave, `"我的屁股晒伤了！求你了，${Master}，帮帮我！"`),
					`${He}翻身张开${his}臀瓣，恳求你用${him}盖住。${He}呻吟着，${he}感到`
				);
				if (V.PC.dick !== 0) {
					r.push(`your cockhead`);
				} else {
					r.push(`a strap-on`);
				}
				r.push(`插入 ${his} 的屁眼，${his} 被阳光晒暖的臀部美妙地夹紧你的裆部。`);
				didAnal = true;
			} else {
				r.push(
					Spoken(eventSlave, `"我的阴毛正在被晒伤！请，${Master}，帮帮我！"`),
					`${He}诱人地张开${his}双腿，一只手滑过${his}阴蒂，再往下拨开${his}阴唇迎向阳光。${He}呻吟着，${he}感到`
				);
				if (V.PC.dick !== 0) {
					r.push(`your cockhead`);
				} else {
					r.push(`a strap-on`);
				}
				r.push(`插入 ${him}，${his} 被阳光晒暖的胸膛贴着你的。`);
				didVaginal = true;
			}
			r.push(`${He}<span class="trust inc">更加信任你</span>，因为你对${him}风趣幽默，因为让${him}享受了晒晒太阳这点简单的乐趣——当然，还因为与${him}分享了欢愉的性爱。`);
			eventSlave.trust += 4;
			if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			r.toParagraph();
			return r.container();
		}

		function enjoy() {
			const r = new SpacedTextAccumulator();
			r.push(`你一言不发地拿了自己的毛巾。${He}微微抬起${his}的头，想看看是否需要${he}，但就在${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`realizes`);
			}
			r.push(`看着你在做什么，${he} 露出单纯的满足微笑，又闭上了 ${his} 眼睛。你脱掉衣服，躺在 ${him} 身旁。${He} 做了一个好决定`);
			if (eventSlave.assignment === Job.REST) {
				r.push(`关于如何度过${his}的休息时间。`);
			} else {
				r.push(`关于如何处理 ${his} 的休息时段。`);
			}
			r.push(`The sun is warm and gentle, and the interminable demands of leadership and your harem suddenly seem very far away. You drop off for a short while, only waking when your apologetic personal assistant breaks in with notice of an upcoming meeting. As you get your senses back, you notice that ${eventSlave.slaveName}'的手就紧挨着你的手，平贴在甲板上。 ${His} eyes remain closed, and ${his} breath is steady; ${he}'s fast asleep. It seems ${he} 不想吵醒你，但 <span class="hotpink">非常想离你更近一些。</span> 你考虑取消会议，叫醒被阳光晒得暖洋洋的`);
			if (eventSlave.physicalAge > 30) {
				r.push(`${woman},`);
			} else if (eventSlave.physicalAge > 17) {
				r.push(`${girl},`);
			} else if (eventSlave.physicalAge > 12) {
				r.push(`teen,`);
			} else {
				r.push(`kid,`);
			}
			r.push(`但你记得你并不是特别缺乏与${him}发生性关系的机会。谁知道太阳还会这么好几次呢？`);
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}

		function bring() {
			const r = new SpacedTextAccumulator();
			r.push(`你吩咐${V.assistant.name}把那些值得奖励的奴隶带出去，在海滩玩一天。阳台上可能没什么沙子，但阳光充足。而且如今海滩被高估了，海洋也变得如此难以预测。${capFirstChar(V.assistant.name)}建议她们脱光衣服，并带上适合各自肤质的毛巾和防晒霜，让她们知道自己要晒晒太阳，但她们走到外面时却很惊讶。她们显然期待某种狂欢，但看到的只有你和${eventSlave.slaveName}在露台上惬意享受。她们到来后，领会了暗示，一个接一个地在你身边排好队。经过漫长的日光浴后，你派其中几个进屋拿来冷饮、沙滩球和其他必需品。那些更情欲旺盛的奴隶一度心存疑虑，但最终她们都放松下来，并从阳光下短暂时光所带来的简单、非性爱的愉悦中<span class="trust inc">获得信心</span>。`);
			if (eventSlave.ID !== V.HeadGirlID && V.HeadGirlID !== 0) {
				const {him2} = getPronouns(S.HeadGirl).appendSuffix('2');
				r.push(`你的女奴长${S.HeadGirl.slaveName}低声称赞了这个主意，并问你是怎么想到的。你告诉${him2}这是${eventSlave.slaveName}的主意，`);
			} else {
				r.push(`另一名奴隶再三感谢你，并礼貌地问你是什么让你有了这么妙的主意。你告诉对方这是${eventSlave.slaveName}的主意，`);
			}
			r.push(`which ${eventSlave.slaveName}`);
			if (canHear(eventSlave)) {
				r.push(`overhears.`);
			} else if (canSee(eventSlave)) {
				r.push(`witnesses.`);
			} else {
				r.push(`soon discovers.`);
			}
			r.push(`${He}娇羞地红了脸，<span class="trust inc">很高兴</span>能`);
			if (canHear(eventSlave)) {
				r.push(`hear`);
			} else {
				r.push(`learn`);
			}
			r.push(`奴隶找到好东西也能获得奖励。`);
			eventSlave.trust++;
			getSlaves().forEach((s) => {
				if (s.devotion > 20) { s.trust++; }
			});
			r.toParagraph();
			return r.container();
		}
	}
};
