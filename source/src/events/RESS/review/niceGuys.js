App.Events.RESSNiceGuys = class RESSNiceGuys extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.assignment === Job.PUBLIC,
				s => s.devotion >= -20,
				s => canDoAnal(s) || canDoVaginal(s),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, girl
		} = getPronouns(eventSlave);
		const {HisA, HeA, heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		const r = new SpacedTextAccumulator(node);
		r.push(`一天下午，${V.assistant.name}告知你${he}，${he}有一件非紧急事务，你可能会有兴趣亲自监督。`);
		if (V.assistant.personality > 0) {
			r.push(
				`${HisA} ${V.assistant.appearance}的头像显得异常好奇。"${properTitle()}，" ${heA}说，"一群游客刚刚进入了生态建筑。他们似乎莫名地被`,
				contextualIntro(V.PC, eventSlave, true),
			);
			r.addToLast(`." 你还没来得及问${heA}为什么认为这消息重要到值得引起你的注意，${heA}就继续说道，"他们没用${him}或别的什么。你自己看。" ${HeA}`);
		} else {
			r.push(
				`它宣布有一群游客刚刚进入生态建筑，而且似乎异常着迷于`,
				contextualIntro(V.PC, eventSlave, true),
			);
			r.addToLast(`。你还没来得及问 ${heA} 为什么拿这件事烦你，${heA} 便继续说道：“可能存在一个商机，”并且`);
		}
		r.push(`调出了一段视频画面。`);
		r.toParagraph();
		r.push(`${eventSlave.slaveName}正在干${his}的活，站在生态建筑中这个深夜时段依然繁忙的区域，`);
		if (eventSlave.energy > 95) {
			r.push(`eagerly`);
		} else if (eventSlave.devotion > 95) {
			r.push(`diligently`);
		} else if (eventSlave.devotion > 20) {
			r.push(`obediently`);
		} else {
			r.push(`reluctantly`);
		}
		r.push(`showing off ${his}`);
		if (eventSlave.bellyPreg >= 1500) {
			r.push(`pregnant`);
		} else if (eventSlave.bellyImplant >= 1500) {
			r.push(`gravid`);
		} else if (eventSlave.bellyFluid >= 1500) {
			r.push(`bloated`);
		}
		if (App.Data.clothes.get(eventSlave.clothes).exposure >= 4) {
			r.push(`nude body`);
		} else {
			r.push(`身体处于 ${his} ${App.Data.clothes.get(eventSlave.clothes).name.toLowerCase()}`);
		}
		r.push(`还和路人调情。或者说，${he}本来会这样，要不是${he}正被一群满脸羞惭的大学男生围着的话。他们显然非常有钱、天真，而且在性和自由城市方面都毫无经验，他们在接近${eventSlave.slaveName}时那种完全没有自信的样子把这一点表露无遗。`);
		r.toParagraph();
		r.push(`"我们能直接走到${him}面前约${him}出去吗？"一个人说。`);
		r.toParagraph();
		r.push(`“别<b>犯傻，</b>”另一个人说，“你看${him}，${he}怎么会碰我们中的任何一个？”`);
		if (V.pedoMode === 0) {
			if (eventSlave.visualAge < 12) {
				r.push(`${He} 还只是个小小的 ${girl}——这甚至合法吗？`);
			} else if (eventSlave.visualAge < 16) {
				r.push(`${He}看起来有点年轻……这是圈套还是什么？`);
			}
		}
		r.addToLast(`"`);
		r.toParagraph();
		if (eventSlave.bellyPreg >= 750000) {
			r.push(`“${He}，${he}看起来快要胀破了，你看不见它们正顶着${him}吗？我敢打赌${he}会很喜欢有人轻轻揉揉肚子，”`);
		} else if (eventSlave.belly >= 750000) {
			r.push(`"${He}，看来 ${he} 可能怀上了我们中某个人的孩子，"`);
		} else if (eventSlave.boobs > 25000) {
			r.push(`"那些乳房几乎和我一样大，"`);
		} else if (eventSlave.bellyPreg >= 450000) {
			r.push(`"我的天，${his}的肚子<i>真大！</i>我几乎能看到里面了，"`);
		} else if (eventSlave.belly >= 450000) {
			r.push(`"天啊，${his}的肚子<i>大得吓人！</i>${him}里面到底装了什么？"`);
		} else if (eventSlave.weight > 190) {
			r.push(`"我从没见过像 <i> 那样 </i> 胖的人。我想知道，和像 ${him} 这样的 ${girl} 交媾是什么感觉？"`);
		} else if (eventSlave.butt > 10) {
			r.push(`"看看那屁股；我敢打赌你都能坐上去，"`);
		} else if (eventSlave.bellyFluid >= 5000) {
			r.push(`"瞧${his}肚子晃来晃去的样子，还挺性感的，"`);
		} else if (eventSlave.clit >= 3) {
			r.push(`"我有点不好意思... ${His} 的阴蒂比我的 dick 还大，"`);
		} else if (eventSlave.boobs > 5000) {
			r.push(`"那些乳房比我的头还大，"`);
		} else if (eventSlave.belly >= 150000) {
			r.push(`“天哪，我不知道原来${girl}能让<i>那样</i>怀孕，”`);
		} else if (eventSlave.dick > 6) {
			r.push(`"我都不知道${girl}们的那玩意儿能那么大，"`);
		} else if (eventSlave.weight > 130) {
			r.push(`"${He}看起来又软又像枕头，"`);
		} else if (eventSlave.belly >= 1500) {
			r.push(`"看看那个肚子，我敢打赌${he}怀孕了，"`);
		} else if (eventSlave.dick > 3) {
			r.push(`"我想知道${he}能不能用那根 dick 去fuck某人，"`);
		} else if (eventSlave.anus > 2) {
			r.push(`"我靠，我从这儿都能看到${his}的屁眼，"`);
		} else if (eventSlave.dick > 0) {
			r.push(`"看，${he}有个可爱的小鸡巴，"`);
		} else if (eventSlave.visualAge > 35) {
			r.push(`"${He} 看起来像我妈妈，但很性感，"`);
		} else if (eventSlave.lips > 40) {
			r.push(`"我不知道${girl}们能有那样的嘴唇，"`);
		} else if (eventSlave.face > 60) {
			r.push(`"${He}真是太漂亮了，"`);
		} else if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
			r.push(`"${He} 看起来 ${he} 真的很聪明，"`);
		} else {
			r.push(`"${He}看起来像是${he}下来 fucks，"`);
		}
		r.push(`第三个人说道，显然已被迷住。"我愿意付出一切，只为与 ${him} 共度一夜。"`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Let the boys be`, leave),
			new App.Events.Result(`教育他们担任公职人员的角色`, educate),
			(canDoVaginal(eventSlave) && eventSlave.vagina !== 0) || (canDoAnal(eventSlave) && eventSlave.anus !== 0)
				? new App.Events.Result(`指示奴隶向出价最高者提供性服务`, instruct)
				: new App.Events.Result()
		]);

		function leave() {
			eventSlave.trust += 5;
			return `情况有些新奇，但终究不值得你花费时间和精力。不过，你还是指示${V.assistant.name}向该地区增派更多公务员，以转移游客对${eventSlave.slaveName}的注意力。过了一段时间，那些男孩失去兴趣，溜达着去色眯眯地打量突然出现在该地区的其他奴隶。${eventSlave.slaveName} <span class="trust inc">更加信任</span>你，因为你将${him}从可能尴尬的处境中解脱出来。`;
		}

		function educate() {
			const r = new SpacedTextAccumulator();
			r.push(`你指示${V.assistant.name}让${eventSlave.slaveName}给游客们一个真正的自由之城式欢迎，以配得上你公仆之一的身份。`);
			r.toParagraph();
			r.push(`过了一段时间，你回到视频画面，看到${eventSlave.slaveName}正与每个男孩拥抱道别。男孩们热情地回应${his}的亲近，尽管他们试图无视${his} ${eventSlave.skin}的脸和胸口上溅满了他们的精液这一事实。${eventSlave.slaveName}无疑给这些游客上了一堂自由之城文化的速成课，并且<span class="reputation inc">提升了你的声望</span>，与此同时。`);
			seX(eventSlave, "oral", V.PC, "penetrative", 6);
			repX(1250, "event", eventSlave);
			r.toParagraph();
			return r.container();
		}

		function instruct() {
			const r = new SpacedTextAccumulator();
			r.push(`你指示${V.assistant.name}让${eventSlave.slaveName}把${his}身体献给热切游客中<span class="cash inc">出价最高者</span>。尽管那些男孩起初被${his}的大胆弄得一愣，但一场迅速而面红耳赤的竞价战随即展开。中标价一确定，${eventSlave.slaveName}便在赢家面前跪下，${his}双膝落地，解开他的裤子，很快将他逐渐硬起的阳具深深含入${his}口中。`);
			r.toParagraph();
			r.push(`过了一段时间，你回到视频画面，看到`);
			if (eventSlave.bellyPreg >= 750000) {
				r.push(`幸运的赢家小心地从后面占有${eventSlave.slaveName}，同时轻抚${his}紧绷扭动的孕肚。`);
			} else if (eventSlave.belly >= 750000) {
				r.push(`幸运的赢家从后面占有${eventSlave.slaveName}，双臂尽可能远地环住${his} ${belly}的腰。`);
			} else if (eventSlave.boobs > 25000) {
				r.push(`幸运的赢家的头从一对巨大的乳房下探出，而 ${eventSlave.slaveName} 骑在他身上。`);
			} else if (eventSlave.bellyPreg >= 450000) {
				r.push(`幸运的赢家几乎温柔地以传教士体位进入 ${eventSlave.slaveName}，双臂环抱着 ${his} ${belly} 怀孕的肚子。`);
			} else if (eventSlave.belly >= 450000) {
				r.push(`幸运的赢家以传教士体位粗暴地占有${eventSlave.slaveName}，双臂环抱着${his}极度膨胀的腹部。`);
			} else if (eventSlave.weight > 190) {
				r.push(`幸运赢家的头从${eventSlave.slaveName}巨大的肚子下方探出来，而${he}正骑着他。`);
			} else if (eventSlave.butt > 10) {
				r.push(`幸运的赢家双臂环抱着${eventSlave.slaveName}巨大的屁股，努力深入其中以插入${him}。`);
			} else if (eventSlave.bellyFluid >= 5000) {
				r.push(`幸运赢家俏皮地晃动着${eventSlave.slaveName}装满${eventSlave.inflationType}的肚子，而${he}正猛烈地骑着他，好让${his}的肚子为他多弹跳几下。`);
			} else if (eventSlave.clit >= 3) {
				r.push(`幸运的赢家低头看着阴茎摩擦着他的腹部，${eventSlave.slaveName}骑在他身上`);
			} else if (eventSlave.boobs > 5000) {
				r.push(`幸运的赢家的头被一对巨大的乳房包围，正如 ${eventSlave.slaveName} 骑在他身上。`);
			} else if (eventSlave.belly >= 150000) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`幸运的赢家几乎温柔地以传教士体位进入 ${eventSlave.slaveName}，双手轻轻托着 ${his} ${belly} 怀孕的肚子。`);
				} else {
					r.push(`幸运的赢家几乎温柔地以传教士体位占有${eventSlave.slaveName}，他的双手按摩着${his} ${belly}肿胀的腹部。`);
				}
			} else if (eventSlave.dick > 6) {
				r.push(`幸运的赢家低头看着长长的阴茎拍打在自己的肚子上，而 ${eventSlave.slaveName} 骑在他身上。`);
			} else if (eventSlave.weight > 130) {
				r.push(`幸运的赢家一边抚摸着${eventSlave.slaveName}颤抖的身体，一边享受着${he}轻柔地骑乘。`);
			} else if (eventSlave.belly >= 1500) {
				if (eventSlave.bellyPreg > 0) {
					r.push(`幸运的赢家几乎温柔地以传教士体位占有${eventSlave.slaveName}，双手捧着${his}怀孕的腹部。`);
				} else {
					r.push(`幸运的赢家几乎温柔地以传教士体位占有${eventSlave.slaveName}，双手揉抚着${his}肿胀的腹部。`);
				}
			} else if (eventSlave.dick > 3) {
				r.push(`幸运的赢家低头看着一只公鸡拍打着他的肚子，而${eventSlave.slaveName}骑在他身上。`);
			} else if (eventSlave.anus > 2) {
				r.push(`幸运的赢家像在自由之城的最后一天那样猛干屁股。`);
			} else if (eventSlave.dick > 0) {
				r.push(`幸运的赢家小心翼翼地戳着那根小鸡巴，它正拍打在他的肚子上，而${eventSlave.slaveName}骑在他身上。`);
			} else if (eventSlave.visualAge > 35) {
				r.push(`幸运的赢家正在和${eventSlave.slaveName}再次确认，确认${he}不是他的母亲，而与此同时，${he}正骑在他身上，并指导他如何改进自己的技巧.`);
			} else if (eventSlave.lips > 40) {
				r.push(`幸运的赢家拥有柔软的嘴唇包裹着他的阴茎，他的双手紧紧抓住${eventSlave.hColor}毛发浓密的头颅，而${eventSlave.slaveName}则将他吸得干干净净。`);
			} else if (eventSlave.face > 60) {
				r.push(`幸运的赢家敬畏地盯着 ${eventSlave.slaveName} 美丽的脸，而 ${he} 温柔地骑着他。`);
			} else if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
				r.push(`幸运的赢家一边从后面占有${him}，一边与${eventSlave.slaveName}热烈辩论。`);
			} else {
				r.push(`幸运的赢家以他能想到的每一种姿势干${eventSlave.slaveName}，有趣的是其实根本没几种。`);
			}
			r.toParagraph();
			r.push(`最终，那个男孩在${eventSlave.slaveName}身上发泄完欲望，直到再也继续不了。他的同伴们看够了春色，拖着这位过度刺激的朋友离开，四处游荡着去找住处。`);
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (canDoAnal(eventSlave)) {
					seX(eventSlave, "anal", "public", "penetrative", 2);
					if (eventSlave.anus === 0) {
						eventSlave.anus++;
					}
				}
				if (eventSlave.vagina === 0) {
					eventSlave.vagina++;
				}
			} else {
				seX(eventSlave, "anal", "public", "penetrative", 5);
				if (eventSlave.anus === 0) {
					eventSlave.anus++;
				}
			}
			if (eventSlave.eggType === "human" && canGetPregnant(eventSlave)) {
				knockMe(eventSlave, 15, 2, SID.CITIZEN);
			}
			seX(eventSlave, "oral", "public", "penetrative", 2);
			cashX(2000, "event", eventSlave);
			r.toParagraph();
			return r.container();
		}
	}
};
