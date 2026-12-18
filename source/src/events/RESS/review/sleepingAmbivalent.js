App.Events.RESSSleepingAmbivalent = class RESSSleepingAmbivalent extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.devotion <= 20,
				s => s.devotion > -10,
				s => s.assignment !== Job.QUARTER,
				s => s.rules.living === "spare",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, girl
		} = getPronouns(eventSlave);
		const {womanP} = getPronouns(V.PC).appendSuffix("P");
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		App.Events.addParagraph(node, [
			`夜里穿过奴隶宿舍时，你的目光扫过一排排熟睡的奴仆。这里光线昏暗，但并非一片漆黑。奴隶们需要能找到厕所，值晚班的奴隶需要能找到自己的床铺，而那些获准的人则需要能挑选奴隶来发泄性欲。`,
			contextualIntro(V.PC, eventSlave, true, false, true),
			`吸引了你的目光。宿舍保持着宜人的温度，因此当然裸睡的奴隶们躺在只盖着一条床单或什么都不盖的铺盖上也很舒服。${He}大概是在睡觉时把${his}床单拉到${his}下巴处，对于尚未接受自己被迫充当性对象这一身份的奴隶来说这是正常行为，但${he}把床单耸落了下去。${his}半边躯干裸露着。`
		]);
		let r = [];
		r.push(`昏暗的蓝光在${his} ${eventSlave.skin}肌肤上游走。`);
		if (eventSlave.boobs > 2000) {
			r.push(`${His} 那一侧巨大的胸部随着每一次呼吸略微移动。`);
		} else if (eventSlave.boobs > 800) {
			r.push(`${His} 那一侧的乳房随着每一次呼吸上下起伏。`);
		} else {
			r.push(`${his}胸部的那个部位随着每次呼吸起伏。`);
		}
		if (eventSlave.belly >= 5000) {
			r.push(`${His} ${belly}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`肚子只被床单部分盖住，大部分仍露在外面。`);
		}
		r.push(`${He}睡得很沉，${his}的呼吸深沉而缓慢。多数心智处于${he}这种状态的奴隶都会受噩梦困扰，但可怜的${girl}显然累得顾不上做噩梦了。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Grope ${his} boob`, grope),
			(eventSlave.belly >= 5000 || eventSlave.weight > 30)
				? new App.Events.Result(`Rub ${his} belly`, rub)
				: new App.Events.Result(),
			(V.PC.dick !== 0)
				? new App.Events.Result(`Cum on ${his} face`, cum)
				: new App.Events.Result(`喷在 ${his} 脸上`, squirt),
			new App.Events.Result(`只需观察${him}一会儿`, watch),
		]);

		function grope() {
			r = [];
			r.push(`当 ${he} 感到有人在摸 ${him} 时，${His} 的眼睛猛地睁开了。`);
			if ((eventSlave.boobsImplant/eventSlave.boobs) >= .60) {
				r.push(`你正在撕扯${his}的假乳房，挤压它，让${his}乳房的皮肤进一步拉伸，而那皮肤早已因植入物而被拉得相当紧绷。`);
			} else if (eventSlave.boobs > 3000) {
				r.push(`你正在托起并按摩${his}的乳房组织，玩弄着${his}`);
				if ((eventSlave.boobsImplant/eventSlave.boobs) < .60) {
					r.push(`mostly`);
				}
				r.push(`自然的乳房，使${his}巨大的柔软乳房摆动和颤动。`);
			} else if (eventSlave.lactation > 0) {
				r.push(`你揉捏并按摩着${his}的乳房，乳汁开始`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`bead at`);
				} else {
					r.push(`leak from`);
				}
				r.push(`the cow's nipple.`);
			} else if (eventSlave.boobs > 300) {
				r.push(`你手里握着 ${his} 整个乳房，摇晃并挤压着它。`);
			} else {
				r.push(`你正在按摩并揉捏 ${his} 平坦的胸部。`);
			}
			r.push(`${His} 脸上先因惊讶而扭曲，继而变为愤怒，但随后 ${he}`);
			if (!canSee(eventSlave)) {
				r.push(`recognizes your familiar`);
				if (canSmell(eventSlave)) {
					r.push(`smell`);
				} else {
					r.push(`touch`);
				}
				r.push(`and`);
			}
			r.push(`意识到那只在 ${him} 身上放肆的手属于谁。`);
			if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
				r.push(`尽管 ${he} 很聪明，`);
			} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
				r.push(`虽然${he}并不笨，`);
			} else {
				r.push(`${He} 是个白痴，而且`);
			}
			r.push(`在${his}昏昏欲睡的状态下，${he}不知道该怎么办。${He}索性选择<span class="devotion inc">顺从地僵住不动</span>，任由你为所欲为。你通过以下方式测试${his}的顺从：`);
			switch (eventSlave.nipples) {
				case "inverted":
					r.push(`痛苦地突出的 ${his} 完全倒置的乳头。尽管 ${He} 能忍受这一点，但 ${he} 在它弹出时会小声哭泣。`);
					break;
				case "partially inverted":
					r.push(`痛苦地突出的 ${his} 部分倒置的乳头。 ${He} 也忍受了这一点，尽管 ${he} 在它弹出时皱眉。`);
					break;
				case "huge":
					r.push(`用拇指和食指捏着${his}巨大的乳头，力度足以造成疼痛。${He}接受了这种乳房虐待。`);
					break;
				case "fuckable":
					r.push(`把你的整只拳头塞进${his}的乳头。${He}尽可能地承受着这种刺激。`);
					break;
				default:
					r.push(`玩弄${his}的乳头，捏得足够疼。${He}接受了这种乳房虐待。`);
			}
			r.push(`满意之后，你留下${him}，让${he}尽量重新入睡。`);
			eventSlave.devotion += 4;
			if (eventSlave.lactation > 0) {
				eventSlave.lactationDuration = 2;
				eventSlave.boobs -= eventSlave.boobsMilk;
				eventSlave.boobsMilk = 0;
			}
			return r;
		}

		function rub() {
			r = [];
			if (eventSlave.bellyPreg >= 5000) {
				r.push(`${he}一感觉到有人触碰${his} ${belly}那被生活养得圆润的肚子，${His}的眼睛就猛地睁开了。`);
				if (eventSlave.weight > 10) {
					r.push(`你正在按摩并挑逗${his}巨大柔软的肚子。`);
				} else if (eventSlave.muscles > 5) {
					r.push(`你正在按摩并挑逗${his}紧绷的腹部和残破的腹肌。`);
				} else {
					r.push(`你正在按摩并挑逗 ${his} 紧绷的腹部。`);
				}
				r.push(`${His} 脸上先因惊讶而扭曲，继而变为愤怒，但随后 ${he}`);
				if (!canSee(eventSlave)) {
					r.push(`recognizes your familiar`);
					if (canSmell(eventSlave)) {
						r.push(`smell`);
					} else {
						r.push(`touch`);
					}
					r.push(`and`);
				}
				r.push(`意识到那只在 ${him} 身上放肆的手属于谁。`);
				if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
					r.push(`尽管 ${he} 很聪明，`);
				} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
					r.push(`虽然${he}并不笨，`);
				} else {
					r.push(`${He} 是个白痴，而且`);
				}
				r.push(`在${his}昏昏欲睡的状态下，${he}不知道该怎么办。${He}索性选择<span class="devotion inc">顺从地僵住不动</span>，任由你为所欲为。你通过以下方式测试${his}的顺从：`);
				if (eventSlave.weight > 10) {
					r.push(`将双手埋进${his}的脂肪中，充分感受其中孕育的生命。`);
				} else {
					r.push(`感受着${him}体内孕育的生命。`);
				}
				if (eventSlave.weight > 30) {
					r.push(`不过你得先摸索一阵，才会被${his}未出生的孩子踢到。`);
				} else if (eventSlave.pregType < 3) {
					r.push(`没过多久，你就被${his}未出生的孩子踢了一脚。`);
				} else {
					r.push(`${He}肚子里怀满了孩子，你的抚弄引来一阵密集的胎动。`);
				}
				if (eventSlave.pregSource === SID.PC) {
					r.push(`看着你的孩子们如此活泼，微笑着说，`);
				} else {
					r.push(`Satisfied,`);
				}
			} else if (eventSlave.bellyImplant >= 5000) {
				r.push(`${he}一感觉到有人触碰${his}${belly}的腹部，${His}的眼睛便猛地睁开。`);
				if (eventSlave.weight > 10) {
					r.push(`你正在按摩并挑逗${his}巨大柔软的肚子。`);
				} else if (eventSlave.muscles > 5) {
					r.push(`你正在按摩并挑逗${his}紧绷的腹部和残破的腹肌。`);
				} else {
					r.push(`你正在按摩并挑逗 ${his} 紧绷的腹部。`);
				}
				r.push(`${His} 脸上先因惊讶而扭曲，继而变为愤怒，但随后 ${he}`);
				if (!canSee(eventSlave)) {
					r.push(`recognizes your familiar`);
					if (canSmell(eventSlave)) {
						r.push(`smell`);
					} else {
						r.push(`touch`);
					}
					r.push(`and`);
				}
				r.push(`意识到那只在 ${him} 身上放肆的手属于谁。`);
				if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
					r.push(`尽管 ${he} 很聪明，`);
				} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
					r.push(`虽然${he}并不笨，`);
				} else {
					r.push(`${He} 是个白痴，而且`);
				}
				r.push(`在${his}昏昏欲睡的状态下，${he}不知道该怎么办。${He}索性选择<span class="devotion inc">顺从地僵住不动</span>，任由你为所欲为。你通过以下方式测试${his}的顺从：`);
				if (eventSlave.weight > 10) {
					r.push(`将双手陷入${his}的脂肪中，好好感受隐藏在其中的植入物。`);
				} else {
					r.push(`抚摸${him}体内的植入物。`);
				}
				if (eventSlave.weight > 30) {
					r.push(`不过你摸索了一阵才找到那个坚实的球体。`);
				} else if (eventSlave.belly < 10000) {
					r.push(`你很快就牢牢握住了那个坚实的球体。`);
				} else {
					r.push(`它太大了，想不注意都难，不过这也给了你更多戳戳弄弄的空间。`);
				}
				r.push(`Satisfied,`);
			} else if (eventSlave.bellyFluid >= 5000) {
				r.push(`${he}一感觉到有人触碰${his} ${belly}，即被${eventSlave.inflationType}填满的肚子，${His}的眼睛就立刻睁开了。`);
				if (eventSlave.weight > 10) {
					r.push(`你正在揉捏和晃动 ${his} 巨大而柔软的肚子，享受着移动它时发出的声音。`);
				} else if (eventSlave.muscles > 5) {
					r.push(`你正在按摩并晃动着${his}紧实的肚子和被拉伸的腹肌，享受着移动它时发出的声音。`);
				} else {
					r.push(`你揉捏着${his}紧绷的肚子并晃动它，享受它发出的声响。`);
				}
				r.push(`${His} 脸上先因惊讶而扭曲，继而变为愤怒，但随后 ${he}`);
				if (!canSee(eventSlave)) {
					r.push(`recognizes your familiar`);
					if (canSmell(eventSlave)) {
						r.push(`smell`);
					} else {
						r.push(`touch`);
					}
					r.push(`and`);
				}
				r.push(`意识到那只在 ${him} 身上放肆的手属于谁。`);
				if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
					r.push(`尽管 ${he} 很聪明，`);
				} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
					r.push(`虽然${he}并不笨，`);
				} else {
					r.push(`${He} 是个白痴，而且`);
				}
				r.push(`在${his}昏昏欲睡的状态下，${he}不知道该怎么办。${He}索性选择<span class="devotion inc">顺从地僵住不动</span>，任由你为所欲为。你通过以下方式测试${his}的顺从：`);
				if (eventSlave.weight > 10) {
					r.push(`将双手埋进${his}的肥肉中以便抓牢`);
				} else {
					r.push(`双手环住那晃动的圆球`);
				}
				r.push(`并剧烈地晃动。随着 ${his} 的肠道因内容物的突然移位而发出的咕噜声逐渐平息，你轻轻按压这个胀大的器官，小心只让 ${his} 感到不适，而不把 ${his} 的内容物弄出来。满意地，`);
			} else {
				r.push(`${he}一感觉到有人在触碰${his}，${His}的眼睛就猛地睁开了`);
				if (eventSlave.weight > 190) {
					r.push(`膨胀的腹部。你揉捏并晃动着${his}那淫靡的肚腩，挑逗着${his}层层褶皱，还艰难地寻找着${his}肚脐。`);
				} else if (eventSlave.weight > 160) {
					r.push(`巨大而柔软的肚子。你一边按摩并晃动着 ${his} 那淫秽的大肚子，一边逗弄 ${his} 的许多褶皱和藏起来的肚脐。`);
				} else if (eventSlave.weight > 130) {
					r.push(`巨大柔软的肚子。你按摩并晃动着${his}厚实的肚腩，同时挑逗${his}的褶皱和隐藏的肚脐。`);
				} else if (eventSlave.weight > 95) {
					r.push(`又大又软的肚子。你一边按摩并晃动着${his}的肚腩，一边挑逗${his}的褶皱和隐藏的肚脐。`);
				} else {
					r.push(`圆胖的腰腹。你揉捏并晃动着${his}的小肚子。`);
				}
				r.push(`${His} 脸上先因惊讶而扭曲，继而变为愤怒，但随后 ${he}`);
				if (!canSee(eventSlave)) {
					r.push(`recognizes your familiar`);
					if (canSmell(eventSlave)) {
						r.push(`smell`);
					} else {
						r.push(`touch`);
					}
					r.push(`and`);
				}
				r.push(`意识到那只在 ${him} 身上放肆的手属于谁。`);
				if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
					r.push(`尽管 ${he} 很聪明，`);
				} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
					r.push(`虽然${he}并不笨，`);
				} else {
					r.push(`${He} 是个白痴，而且`);
				}
				r.push(`在${his}昏昏欲睡的状态下，${he}弄不清该做什么。${He}索性选择<span class="devotion inc">顺从地僵住不动</span>，任由你为所欲为。你粗鲁地揉捏${his}柔软的身体，以此试探${his}的顺从程度，试探这具身体能被塑造成多么令人愉悦的沟壑与幽谷。满意之后，`);
			}
			r.push(`你留下${him}，让${he}尽力继续睡。`);
			eventSlave.devotion += 4;
			return r;
		}

		function cum() {
			r = [];
			r.push(`你站在${him}身旁，一边静静自慰，一边看着${him}睡觉。你这样做时，${his}的几名同奴来来去去，但即便她们对眼前景象感到惊讶，也都识趣地没有表现出来。你自认有几分${womanP}射手的本事，觉得不必为了命中目标而${him}大费周章。你的精液主要分三股喷出：第一股落在${him}的乳头上，第二股沿着${his}的胸骨和喉咙向上延伸，第三股整个泼在${his}脸上，${his}双眼猛地睁开`);
			if (V.PC.vagina !== -1) {
				r.push(r.pop() + `，每一股都伴随些许方向不太精准的淫水`);
			}
			r.push(r.pop() + `. ${He} 先是惊讶得语无伦次，随后怒不可遏，但`);
			if (!canSee(eventSlave)) {
				r.push(`一旦 ${he} 认出你的`);
				if (canTaste(eventSlave)) {
					r.push(`taste`);
				} else {
					r.push(`presence`);
				}
				r.push(`and`);
			} else {
				r.push(`then ${he}`);
			}
			r.push(`意识到站在${him}上方的是谁`);
			if (canSee(eventSlave)) {
				r.push(`and`);
			} else {
				r.push(`does ${he}`);
			}
			r.push(`<span class="trust dec">吓得僵住了。</span>`);
			if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
				r.push(`${He}反应很快，${he}立刻意识到`);
			} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
				r.push(`${He} 不笨，${he} 很快就意识到`);
			} else {
				r.push(`${He} 逐渐设法计算出`);
			}
			r.push(`除了感谢你之外做任何事都极其愚蠢。"谢谢你，${Master}，"${he}`);
			if (SlaveStatsChecker.checkForLisp(eventSlave)) {
				r.push(`lisps`);
			} else {
				r.push(`mumbles`);
			}
			r.push(`迷迷糊糊地。你离开 ${him}，让 <span class="devotion inc"> 去琢磨 ${his} 自己的顺从，</span> 身上满是你射出的精液。`);
			eventSlave.devotion += 4;
			eventSlave.trust -= 2;
			return r;
		}

		function squirt() {
			r = [];
			r.push(`你站在${him}身旁，一边静静自慰，一边看着${him}睡觉。你这样做时，${his}的几名同奴来来去去，但即便她们对眼前景象感到惊讶，也都识趣地没有表现出来。你对自己的屄了如指掌，也知道怎样才能让自己喷出来。当你感到热度积蓄得恰到好处时，便迅速跨坐到${his}脸上，却不碰${him}，小心调整角度，同时加快手指摩擦的速度。转眼间，一股淫水喷到${his}脸上，又顺着${his}胸口流下。${He}先是惊讶地呛咳，继而愤怒起来，但随后${he}`);
			if (canSee(eventSlave)) {
				r.push(`意识到是谁的阴户 ${he} 正直勾勾地盯着`);
			} else {
				r.push(`recognizes your`);
				if (canTaste(eventSlave)) {
					r.push(`flavor`);
				} else {
					r.push(`presence`);
				}
			}
			r.push(`而<span class="trust dec">惊恐地僵住了。</span>`);
			if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
				r.push(`${He}反应很快，${he}立刻意识到`);
			} else if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
				r.push(`${He} 不笨，${he} 很快就意识到`);
			} else {
				r.push(`${He} 逐渐设法计算出`);
			}
			r.push(`除了感谢你之外做任何事都极其愚蠢。"谢谢你，${Master}，"${he}`);
			if (SlaveStatsChecker.checkForLisp(eventSlave)) {
				r.push(`lisps`);
			} else {
				r.push(`mumbles`);
			}
			r.push(`睡眼惺忪地。你留下 ${him} 去 <span class="devotion inc">思索 ${his} 自己的顺从，</span> 身上沾满你的阴部汁液。`);
			eventSlave.devotion += 4;
			eventSlave.trust -= 2;
			return r;
		}

		function watch() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你在那里站了一会儿，看着筋疲力尽的奴隶睡觉。这景象有种奇特的安宁感，而${his}睡梦中细微动作的美感吸引了你的注意一阵子。`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth/2) {
				r.push(`你也注视着${his}子宫内细微的动静。`);
			}
			r.push(`过了一会儿，你走向自己的床。你观看${him}时，${his}的几名同伴奴隶来来去去，但即便他们对这一幕感到惊讶，也有定力不露声色。`);
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`不过，第二天她们中有一个人悄悄把这件事告诉了 ${him}，而这对 ${his} 心理状态的整体影响出人意料地积极。在更正常的人类环境中，得知有人在昨夜未经 ${his} 同意、甚至 ${his} 当时毫不知情的情况下观看了 ${him} 睡觉，会让 ${him} 极为不安。然而，宿舍里的奴隶们一觉醒来听到邻铺的人被操的声音，而且同样未经任何同意，这并不罕见。也许你是个怪人，${he} 显然正在这么想，但 <span class="mediumaquamarine">也许你不会在 ${he} 睡觉时强奸 ${him}。</span>`]);
			eventSlave.trust += 4;
			return frag;
		}
	}
};
