App.Events.RESSBackStretch = class RESSBackStretch extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 20,
				s => s.boobs > 2000,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`你穿过奴隶们的生活区，其中一些人正开始新的一天。`,
			contextualIntro(PC, eventSlave, true, false, true),
			`是其中之一，而${he}只是`,
		);
		if (eventSlave.rules.living === "spare") {
			r.push(`从 ${his} 简朴的睡袋里爬了出来。`);
		} else if (eventSlave.rules.living === "normal") {
			r.push(`从 ${his} 整洁的小床里出来。`);
		} else if (eventSlave.relationship >= 4) {
			const relation = getSlave(eventSlave.relationshipTarget);
			const {his2, girl2, wife2} = getPronouns(relation).appendSuffix("2");
			r.push(`爬下床。（${eventSlave.slaveName}的`);
			if (eventSlave.relationship === 5) {
				r.push(wife2);
			} else {
				r.push(`${girl2}friend`);
			}
			r.push(`${relation.slaveName} 仍在里面熟睡，而 ${his2} 的轮廓`);
			if (relation.belly >= 120000) {
				r.push(`${belly} belly is`);
			} else if (relation.boobs > 25000) {
				r.push(`immense`);
				if (relation.boobsImplant/relation.boobs >= .60) {
					r.push(`fake`);
				}
				r.push(`breasts are`);
			} else if (relation.dick > 10) {
				r.push(`monster dick is`);
			} else if (relation.balls > 50) {
				r.push(`immense testicles are`);
			} else if (relation.weight > 130) {
				r.push(`gigantic body is`);
			} else if (relation.butt > 12) {
				r.push(`inhuman ass is`);
			} else if (relation.weight > 96) {
				r.push(`fat form is`);
			} else if (relation.hips > 2) {
				r.push(`inhuman hips are`);
			} else if (relation.dick > 6) {
				r.push(`huge soft cock is`);
			} else if (canAchieveErection(relation)) {
				r.push(`half-erect dick is`);
			} else if (relation.belly >= 5000) {
				r.push(`big`);
				if (relation.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly is`);
			} else if (relation.nipples === "huge") {
				r.push(`huge nipples are`);
			} else if (relation.boobs > 5000) {
				r.push(`monstrous`);
				if (relation.boobsImplant/relation.boobs >= .60) {
					r.push(`fake`);
				}
				r.push(`breasts are`);
			} else if (relation.boobs > 2000) {
				r.push(`huge`);
				if (relation.boobsImplant/relation.boobs >= .60) {
					r.push(`fake`);
				}
				r.push(`tits are`);
			} else if (relation.butt > 5) {
				r.push(`monstrous ass is`);
			} else if (relation.balls > 8) {
				r.push(`giant balls are`);
			} else if (relation.weight > 95) {
				r.push(`chubby body is`);
			} else if (relation.muscles > 30) {
				r.push(`muscular body is`);
			} else if (relation.weight > 10) {
				r.push(`chubby belly is`);
			} else if (relation.weight >= -10) {
				r.push(`feminine form is`);
			} else {
				r.push(`thin body is`);
			}
			r.push(`显然在床单下可见。他们当然光着身子睡觉。)`);
		} else {
			r.push(`从${his}舒适的床上爬了起来。`);
		}
		r.push(`是时候让${him}开始又一个背负${his}重量的辛苦日子了`);
		if (eventSlave.boobs > 45000) {
			r.push(`arm-filling`);
		} else if (eventSlave.boobs > 25000) {
			r.push(`back-breaking`);
		} else if (eventSlave.boobs > 10000) {
			r.push(`disproportionate`);
		} else if (eventSlave.boobs > 5000) {
			r.push(`massive`);
		} else {
			r.push(`heavy`);
		}
		if (eventSlave.boobsImplant/eventSlave.boobs >= .60) {
			r.push(`植入物。`);
		} else if (eventSlave.lactation) {
			r.push(`milk-bearing udders.`);
		} else if (eventSlave.boobsImplant > 0) {
			r.push(`乳房。`);
		} else {
			r.push(`natural breasts.`);
		}
		r.push(`${He} can manage it`);
		if (eventSlave.muscles <= 10) {
			r.push(`只是很吃力，因为${he}的状态不太好。`);
		} else if (eventSlave.physicalAge >= 18 && eventSlave.boobs <= 30000+(eventSlave.muscles*100)) {
			r.push(`轻松自如，因为${he}身体状况很好。`);
		} else if (eventSlave.physicalAge >= 13 && eventSlave.boobs <= 20000+(eventSlave.muscles*50)) {
			r.push(`轻松自如，因为${he}身体状况很好。`);
		} else if (eventSlave.physicalAge >= 4 && eventSlave.boobs <= 10000+(eventSlave.muscles*20)) {
			r.push(`轻松自如，因为${he}身体状况很好。`);
		} else if (eventSlave.physicalAge === 3 && eventSlave.boobs <= 5000+(eventSlave.muscles*10)) {
			r.push(`轻松自如，因为${he}身体状况很好。`);
		} else {
			r.push(`有些吃力，因为它们太大了。`);
		}
		r.push(`拥有${hers}这般天赋的奴隶都受过扩张训练，而且既然${he}是个乖巧的${SlaveTitle(eventSlave)}，${he}在${he}起身后立刻就照做了。${He}现在正在做。`);
		r.toParagraph();
		r.push(`${He} 跪着，${his} 双腿并拢，然后向后坐下，${his}`);
		if (eventSlave.buttImplant/eventSlave.butt >= .5) {
			r.push(`假臀压在${his}的脚后跟上时形状丝毫不变。`);
		} else if (eventSlave.butt > 12) {
			r.push(`无尽的臀肉完全吞没了${his}的双腿。`);
		} else if (eventSlave.butt > 6) {
			r.push(`成团的臀肉完全吞没了 ${his} 英尺。`);
		} else if (eventSlave.butt > 2) {
			r.push(`大屁股沉沉地压在${his}的脚跟上。`);
		} else {
			r.push(`可爱的臀部轻轻搁在${his}脚跟上。`);
		}
		r.push(`然后，${he} 伸手够向 ${his} ${arms} 后背，并尽量向后仰，直到 ${he} 能达到的极限。${He} 弓起 ${his} 脊柱，陶醉地闭上 ${his} 双眼，同时 ${he} 享受着 ${his} 下背部的伸展。这个姿势使 ${his} 胸部向上挺出，`);
		if (eventSlave.boobShape === "spherical") {
			r.push(`但 ${his} 的植入物把 ${his} 的皮肤撑得太紧，以至于它们牢牢贴附在 ${his} 的胸口上，纹丝不动。${He} 看起来就像个典型的硅胶女王，弓着 ${his} 的背，把 ${his} 的假奶子挺了出来。`);
		} else if ((eventSlave.boobsImplant/eventSlave.boobs) >= .50) {
			r.push(`使${his}植入填充物的胸部更加突出。${He}看起来像一个典型的硅胶女王，弓起${his}的背部，将${his}的假乳房伸出来。`);
		} else if (eventSlave.boobShape === "perky") {
			r.push(`让${his}夸张地挺起胸部，使${eventSlave.nipples}的乳头直直地指向天花板。令人难以置信的是，尽管承受着巨大的重量，它们依然保持着青春的形状。`);
		} else if (eventSlave.boobShape === "downward-facing") {
			r.push(`展示着${his}${eventSlave.nipples}乳头上方那片巨大的裸露皮肤。由于这些乳头稍微向下，${his}乳头上方的胸部隆起是一对不间断的${eventSlave.skin}乳房隆起。`);
		} else if (eventSlave.boobShape === "torpedo-shaped") {
			r.push(`让${his}荒谬的鱼雷形乳房更加突出。${His} ${eventSlave.nipples}乳头伸展得如此之远，让人难以想象如此柔软的肌肤如何支撑起这种形状。`);
		} else if (eventSlave.boobShape === "wide-set") {
			r.push(`使${his}宽大的胸部更加分散，几乎垂到${his}的腋下两侧。这并不传统地吸引人，但${he}的胸部确实非常丰腴。`);
		} else if (eventSlave.boobShape === "saggy") {
			r.push(`强调着${his}乳房下垂的程度。它们`);
			if (eventSlave.belly >= 10000) {
				r.push(`紧绷地重重压在${his}上`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`distended`);
				}
				if (eventSlave.belly >= 1500) {
					r.push(belly);
				}
				r.push(`腹部。`);
			} else {
				r.push(`下垂得足以遮住${his} ${belly}肚子的顶部。`);
			}
			r.push(`虽然不符合传统审美，但${he}确实很有本钱。`);
		} else {
			r.push(`制作 ${his} 美丽的胸部突出得恰到好处。它们出人意料地保持了完美的形状，即使如此巨大，而且 ${his} ${eventSlave.nipples} 乳头`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`显眼地向你突出。`);
			} else {
				r.push(`简直是在乞求被插入。`);
			}
		}
		r.push(`${He} 重新坐起，向下搓着 ${his} 的手`);
		if (eventSlave.belly >= 300000) {
			r.push(`${his} 后侧肿胀的两边，`);
		} else {
			r.push(`${his} 下背部两侧，`);
		}
		r.push(`因这种感觉而满足地叹息。`);
		if (canSee(eventSlave)) {
			r.push(`${He}睁开${his}的眼睛，看到你正看着${him}。`);
		} else {
			r.push(`${he}注意到你的存在时，${His}的耳朵竖了起来。`);
		}
		if (eventSlave.energy > 80) {
			if (canTalk(eventSlave)) {
				r.push(Spoken(eventSlave, `"Hi ${Master},"`), `${he} ${say}s 挑逗地，`);
			} else {
				r.push(`${He} 挑逗地朝你挥手`);
			}
			r.push(`并拥抱 ${himself} 在 ${his} 的乳房下，使它们更加明显地呈现出来。${His} 强烈的性欲也苏醒了。${He}`);
			if (canSee(eventSlave)) {
				r.push(`带着审视地看着你，`);
			} else if (canHear(eventSlave)) {
				r.push(`listens closely,`);
			} else {
				r.push(`waits patiently,`);
			}
			r.push(`显然希望被fuck。`);
		} else if (eventSlave.trust > 20) {
			if (canTalk(eventSlave)) {
				r.push(Spoken(eventSlave, `"Hi ${Master},"`), `${he}可爱地${say}，`);
			} else {
				r.push(`${He} 可爱地朝你挥手`);
			}
			r.push(`并让${his}的躯干俏皮地左右摇晃，使${his}的胸部动起来很有趣。${He}`);
			if (canSee(eventSlave)) {
				r.push(`watches you trustingly,`);
			} else {
				r.push(`calmly faces you,`);
			}
			r.push(`显然在想你是否愿意享受 ${his} 的身体。`);
		} else {
			if (canTalk(eventSlave)) {
				r.push(Spoken(eventSlave, `"Good morning, ${Master},"`), `${he} ${say}s 得体地，`);
			} else {
				r.push(`${He} 无声地向你低下${his}头，承认你的存在，并且`);
			}
			r.push(`正在尽${his}最大努力表现良好。${He}`);
			if (canSee(eventSlave)) {
				r.push(`watches you closely,`);
			} else if (canHear(eventSlave)) {
				r.push(`listens closely,`);
			} else {
				r.push(`waits patiently,`);
			}
			r.push(`准备好服从你给${him}的任何命令。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Fuck ${his} boobs`, boobs),
			new App.Events.Result(`Hurt ${him}`, hurt),
			(eventSlave.lactation > 0)
				? new App.Events.Result(`Drink from ${him}`, drink)
				: new App.Events.Result()
		]);

		function boobs() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`当 ${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees you`);
				if (V.PC.dick !== 0) {
					r.push(`get your dick out,`);
				} else {
					r.push(`眼中带着女同的欲望靠近${him}，`);
				}
			} else if (canHear(eventSlave)) {
				r.push(`hears you`);
				if (V.PC.dick !== 0) {
					r.push(`get your dick out,`);
				} else {
					r.push(`hungrily approach,`);
				}
			} else {
				r.push(`感受到指尖轻触${his}乳头，`);
			}
			r.push(`${he}`);
			if (eventSlave.energy > 80) {
				r.push(`grins with anticipation,`);
			} else if (eventSlave.trust > 20) {
				r.push(`smiles appealingly,`);
			} else {
				r.push(`${his}尽力装出顺从的样子，`);
			}
			r.push(`并向你献上 ${his} 的胸部。`);
			if (V.PC.dick !== 0) {
				if (eventSlave.belly >= 300000) {
					r.push(`你必须跨坐在${his}${belly}的腹部上才能靠近，但${his}诱人的乳房值得你承受这种辛苦。`);
				}
				r.push(`你把阴茎插进${his}的嘴里，为它收集一些润滑液。`);
				if (eventSlave.skill.oral >= 100) {
					r.push(`${He}将你整根吞至根部，${he}的口活如此娴熟，能随心所欲地分泌唾液，尽${his}最大努力让你高潮`);
				} else {
					r.push(`${He} 尽 ${his} 的努力尽可能深地吞下你，以 ${he} 能做到的方式，让你的阴茎`);
				}
				r.push(`又滑又顺。你啵的一声从${his}卖力吮吸的嘴里抽出肉棒，滑入${his}温暖的乳肉之间。${He}立刻捧住双乳往中间挤压，为你形成一条舒适的抽插通道。你开始猛力抽送时，${he}尽${his}所能把${his}头低下来，每当你的龟头出现在${his}双乳之间，就凑上去吮吸，并用${his}淫湿的嘴带来更多润滑。${He}知道你快要高潮，丝毫没有躲闪，张开${his}嘴承接你的精液。${He}接住了大部分，但你丰沛的射精仍将${his}的脸溅满珠白色的装饰。`);
			} else {
				r.push(`决定做点比用穿戴式假阳具操 ${his} 的乳沟更亲密的事，你走上前，将 ${his} 的脸贴在身前，把 ${him} 不容抗拒地往后推，${he} 一边蹭着你的阴部，直到 ${he} 被迫倒在地上。然后你稍稍往后挪，直到你`);
				if (eventSlave.belly >= 10000) {
					r.push(`被塞在${his} ${belly}的腹部和乳房之间。`);
				} else {
					r.push(`跨坐在${his}的胸骨上，就在${his}的乳房下方。`);
				}
				r.push(`${His} 巨大的乳房位于你的大腿内侧上方，`);
				if (eventSlave.boobsImplant/eventSlave.boobs >= .60) {
					r.push(`${his}因植入物而紧绷的皮肤贴着你的。`);
				} else {
					r.push(`沉重、柔软而女性化。`);
				}
				r.push(`You ride ${him} 就这样轻柔地持续一小会儿，享受着那女性身体的重量 ${him} 以及这种亲密对 ${his} face. Once you're ready for some more stimulation, you pull one of ${his} hands down between ${his} breasts; ${he} gets ${his} thumb down into ${his} cleavage, all the way down until it can stimulate your button and bring you to a soft orgasm. Pleased, you slide down until you're face to face with ${him}, and give ${him} a kiss.`);
			}
			r.push(He);
			if (eventSlave.energy > 80) {
				r.push(`一直用手照看着${himself}，而${he}<span class="trust inc">感激地对你微笑</span>，心满意足。`);
			} else if (eventSlave.trust > 20) {
				r.push(`轻声笑了笑，<span class="trust inc"> 对 ${himself} 很满意。</span>`);
			} else {
				r.push(`犹豫地微笑，显然认为<span class="trust inc">${he}做得很好。</span>`);
			}
			eventSlave.trust += 5;
			r.toParagraph();
			frag.append(App.Events.eventFetish(eventSlave, "boobs"));
			return r.container();
		}

		function hurt() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`你决定使点坏。你向前迈出一步，露出一种`);
			if (eventSlave.energy > 80) {
				r.push(`lustful anticipation,`);
			} else if (eventSlave.trust > 20) {
				r.push(`expectation,`);
			} else {
				r.push(`trepidation,`);
			}
			r.push(`but then you stop,`);
			if (canSee(eventSlave)) {
				r.push(`无言地指向${him}`);
			} else if (canHear(eventSlave)) {
				r.push(`telling ${him}`);
			} else {
				r.push(`轻推并朝${him}比画着`);
			}
			r.push(`继续。${He}照做了，把${him}向前向后弯来弯去，凹下又凸起，在${his}的胯上稍稍滚动${himself}，还让${his}`);
			if (eventSlave.belly >= 5000) {
				r.push(`${belly} belly and`);
			}
			r.push(`乳房迷人地摆动着。最终，${he} 深深地伸展到`);
			if (eventSlave.trust <= 50) {
				r.push(`${he}让${his}放下戒备，然后`);
			}
			r.push(`${his} 双眼再次闭上。`);
			switch (eventSlave.nipples) {
				case "tiny":
					r.push(`${His} 小小的乳头太小了，无法有效抓住并拉扯，所以你只是轻弹它们，用双手将高速飞出的指甲精准地瞄准每一个乳头。`);
					break;
				case "puffy":
					r.push(`${His} 肿胀的乳头提供了令人羞耻的容易攻击的目标。你用无情紧握的手抓住它们，用力拉扯，拽着 ${his} 的整个身体向前，直到 ${he} 几乎要摔倒。`);
					break;
				case "partially inverted":
					r.push(`你抓住${his}乳头边缘的${his}乳晕，用如此大的力量挤压它们，以至于它们部分内陷，立刻突出出来。`);
					break;
				case "inverted":
					r.push(`你抓住 ${his} 那些倒置的乳头，用拇指朝上，用残酷的力量挤压 ${his} 那些敏感的、隐藏在肉质牢笼中的乳头。`);
					break;
				case "huge":
					r.push(`${His}巨大的乳头为你提供了极好的抓握点，当你抓住它们并拉扯时，拽着${his}整个身体向前，直到${he}几乎要摔倒。`);
					break;
				case "fuckable":
					r.push(`你将拳头塞进 ${his} 的乳头中，张开手指，确保在你向前拉扯 ${his} 的身体时不会松脱。`);
					break;
				default:
					r.push(`你无情地抓住${his}的乳头，肆无忌惮地捏着它们，一旦捏得足够紧，就立刻加上残酷的扭转。`);
			}
			r.push(`${His} ${App.Desc.eyesColor(eventSlave)}的裤门敞开，${he}`);
			if (canTalk(eventSlave, false)) {
				if (eventSlave.voice === 1) {
					r.push(`因疼痛而吼叫，${his}低沉的嗓音非常响亮。`);
				} else if (eventSlave.voice === 2) {
					r.push(`用${his}最大的嗓门尖叫着。`);
				} else if (eventSlave.voice === 3) {
					r.push(`尖叫起来，${his}高亢的女声异常刺耳。`);
				}
			} else {
				r.push(`因疼痛而僵住。如果${he}能喊出声，你知道${he}一定会喊的。`);
			}
			r.push(`突如其来的剧痛让${him}彻底乱了方寸，有那么一会儿，${he}完全不知道发生了什么，${his}的双手本能地向前伸去。${He}在最后一刻及时停住了${himself}，意识到试图把${his}的手从可怜的乳头上拍开实在是个非常糟糕的主意。${He}抬头看着你，眼中带着`);
			if (canSee(eventSlave)) {
				r.push(`huge eyes,`);
			} else {
				r.push(`恐惧漫上${his}的脸，`);
			}
			if (canTalk(eventSlave, false)) {
				r.push(`mewling helplessly,`);
			}
			r.push(`<span class="trust dec">${his}的眼角开始泛起泪水。</span>你满意地转身离开。`);
			eventSlave.trust -= 5;
			r.toParagraph();
			frag.append(App.Events.eventFetish(eventSlave, "masochist"));
			return r.container();
		}

		function drink() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`${His}`);
			if (canSee(eventSlave)) {
				r.push(`eyes widen`);
			} else {
				r.push(`face light up`);
			}
			r.push(`当你……时露出惊讶`);
			if (eventSlave.belly >= 300000) {
				r.push(`靠在${his}${belly}的肚子上。`);
			} else {
				r.push(`跪在${him}面前。`);
			}
			r.push(`${He}开始直起身来面对你，但你将一只`);
			if (V.PC.title === 1) {
				r.push(`strong`);
			} else {
				r.push(`feminine`);
			}
			r.push(`把手放在${his}的胸前，正好在${his}双乳之间，让${him}继续向后仰着。然后，没有任何铺垫，你用双手捧住${his}的右乳，俯下身，把${his}的乳头含进嘴里。${He}倒吸一口气`);
			if (canTalk(eventSlave)) {
				r.addToLast(`, ${say}s "Oh, ${Master}"`);
			}
			r.push(`安静地，随后当你开始用力吮吸时开始呻吟，`);
			switch (eventSlave.nipples) {
				case "tiny":
					r.push(`将${his}的小乳头完全含入你的口中。`);
					break;
				case "puffy":
					r.push(`将${his}柔软、蓬松的乳头膨胀到填满你的嘴。`);
					break;
				case "partially inverted":
					r.push(`将${his}略微内陷的乳头拉出口中。`);
					break;
				case "inverted":
					r.push(`逐渐拉扯 ${his}倒置的乳头，直到它最终被迫弹出并进入你的嘴里。`);
					break;
				case "huge":
					r.push(`${his} 巨大的乳头舒适地填满你的嘴巴。`);
					break;
				case "fuckable":
					r.push(`吸进大量乳房以保持密封，这似乎超出了合理的限度。`);
					break;
				case "flat":
					r.push(`将${his}的乳头和周围的乳晕吸入口中。`);
					break;
				default:
					r.push(`拉出${his}柔软的乳头以及围绕它的乳晕，放进你的嘴里。`);
			}
			r.push(`${His}浓郁的${milkFlavor(eventSlave)}乳汁开始流过你的舌头。${He}的呼吸越来越急促，因为${he}被挑起了情欲，但随后刺激达到了顶峰。你继续从${him}身上吮吸，丝毫没有停下哺乳转而操${him}的意思。${He}突然满足地叹了口气，意识到你打算把${he}的每一滴都喝干，而${his}骤然放松，又让一小股${milkFlavor(eventSlave)}乳汁涌进了你的嘴里。${He}<span class="hotpink">确实很享受这种体验，</span>顺从地向后靠着，任你吸干那一侧乳房，接着又吸${his}另一侧。`);
			if (eventSlave.boobs > 25000 || (eventSlave.boobs > 10000 && eventSlave.lactation > 1)) {
				r.push(`接下来一整天，你的衣服都感觉腰部发紧；你可能有点放纵过头了。`);
			}
			eventSlave.devotion += 5;
			eventSlave.lactationDuration = 2;
			eventSlave.boobs -= eventSlave.boobsMilk;
			eventSlave.boobsMilk = 0;
			r.toParagraph();
			frag.append(App.Events.eventFetish(eventSlave, "boobs"));
			return r.container();
		}
	}
};
