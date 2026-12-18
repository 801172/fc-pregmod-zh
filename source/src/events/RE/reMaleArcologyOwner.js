App.Events.REMaleArcologyOwner = class REMaleArcologyOwner extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.policies.regularParties === 1,
			() => V.PC.vagina > 0,
			() => V.PC.dick === 0,
			() => V.PC.title === 0,
			() => (V.rep-10000 > random(1, 10000) && random(0, 99) < V.seeDicks) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];

		r.push(`你的名声越响，你的娱乐活动就变得越发高端。有名人、旧世界国家领导人和自由城市生态建筑所有者出席的派对，几乎成了你每夜的常态，也是你作为自由城市主要公民之一理所当然的日常。你可以随心所欲，选择整晚参与，或只在开始时短暂露面。重要的是他们人在这里，以亲身到场向你致敬。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`今晚有几位出席者身份显赫，你必须逐一与他们寒暄。最后一位是另一位生态建筑城的业主，地位当然不及你，但绝对值得交好。和往常一样，是个男人。他站得比你略高一些，穿着一套你见过剪裁最精良的西装之一。裤子剪裁完美，将你的视线引向他的裆部；而且从你能看到的部分来说，他身材相当结实；上衣很有阳刚之气，凸显出他俊美的胸膛。他显然已步入中年，但丝毫没有掩饰这一点，任由花白的头发自豪地彰显着他的阅历。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`他在与你交谈时拿捏得恰到好处，坚定得足以不压制你，却既不咄咄逼人，也不纠缠不休。他没有占用你太多时间，但当你转向下一位显要宾客后，你收到了他发来的一条简短私信。“你肯定已经很久没遇到能让你觉得自己是个女人的人了，”信中写道。“我相信你的奴隶们足够有趣，但让他们中的某一个或某个公民做你的男人，那会是致命的愚蠢。不过，我觉得没人会因为你和我勾搭而看低你。没有附加条件。”你瞥了一眼他站的位置${(V.PC.belly >= 5000) ? ` a little surprised; 男人通常不会对像你这样孕肚明显的女人如此直白` : ``}. 他正礼貌地听着一个商业提案，头微微转向你，紧抿的嘴角微微上扬。`);
		App.Events.addParagraph(node, r);

		const responses = [];
		responses.push(new App.Events.Result("Head over and assert yourself", assert));
		responses.push(new App.Events.Result("从他身边走过，来到一间空着的阳台", past));

		if ((V.PC.preg >= 28 && V.PC.pregMood === 2) || V.PC.boobs >= 1000 || V.PC.butt >= 4) {
			responses.push(new App.Events.Result("说服他先迈出第一步", convince));
		}

		if (V.mercenaries > 0 && V.PC.belly < 5000 && V.PC.boobs < 1200 && V.PC.butt < 4) {
			responses.push(new App.Events.Result("迅速为他安排一次匿名的夜晚外出", nightOut));
		}

		App.Events.addResponses(node, responses);

		function assert() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`You head over and insert yourself into the conversation between him and the woman trying to convince him to invest in her solar power concern. Your presence and power are such that she gives way rapidly, and you ostentatiously yet nonverbally assert your right to first claim to his company and conversation. After a few minutes of this public display, however, it becomes apparent that this is not what he was looking for. He is likely concerned that you are far too assertive for him to safely manage. He excuses himself and withdraws. You return to your ${generalRefreshment()} 安慰自己说，你其实并不缺少陪伴。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function past() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`You walk past him and out onto a balcony. He politely disengages himself and follows, meeting your gaze with a twinkle in his eye. You start talking of nothing of real consequence, but you find that you do have a fair amount to discuss and joke about, since there are oddities to your life that only another slaveowning arcology owner can really understand. You discover that he is very willing to share ${V.PC.refreshment}, and you break out some of your best. The party takes notice of your tête-à-tête, but his judgment was obviously correct. Rather than looking down on you, the other prominent guests seem respectfully envious of his access to you. This is still the case even when he starts to get flirty, leaning into you, brushing against you, and more. ${capFirstChar(V.assistant.name)} cleared your suite long ago, so when he finally nudges his hip against yours and does not take it away, you take him by the hand and lead him there. He stops you with a hand at the door to the suite and unbuttons his shirt, revealing a triathlete'的黝黑而线条分明的身体。当你开始脱衣时，他拥抱你，低声说：“你不知道这有多好。”它's clear it'自从你之后已经很久了've let someone else take the lead, and he sometimes has to snap wrestle you for dominance. He leaves a few hours later with a satisfied expression, giving you a deep kiss on his way out in full public view. <span class="reputation inc">你的名声大幅提升。</span>`);
			if (canGetPregnant(V.PC)) {
				r.push(knockMeUp(V.PC, 60, 0, -4));
			}
			repX(5000, "event");
			addTrinket("一封带着古龙水香气的感谢信，来自你熟识的一位男性生态建筑所有者");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function convince() {
			const frag = new DocumentFragment();
			let r = [];
			const randomForeignFS = random(1, 100);
			if (V.PC.preg >= 28 && V.PC.pregMood === 2) {
				r.push(`You move to waddle past him and purposefully stumble, prompting him to catch you. Feigning fatigue, you politely ask if he'会帮你的。你并不'他送你回房间时一点也不含蓄，暗示你的孕期有多么艰难，以及和一个男人在一起感觉有多好。 ${capFirstChar(V.assistant.name)} 早已清空了你的套房，所以当你走进去、脱去衣物、在床上摊开身体时，房间里只有你和他。`);
				if (randomForeignFS > 90) {
					r.push(`It's immediately clear by the look on his face that you made a mistake. The man clearly comes from a society that dislikes pregnant women leading, and your attempt to manipulate him into being your lover has pushed him past his level of tolerance. He storms out in anger and, upon returning to the party, makes your underhanded efforts known. <span class="reputation dec">你的声望受到了重大打击。</span>`);
					repX(-1000, "event");
				} else if (randomForeignFS > 70) { // repop
					r.push(`它'从他脸上的表情立刻就能看出你犯了个错误。他毫不迟疑地跳上床，匆忙之中勉强脱掉衣服。你还没来得及试图掌控局面，他's hilted in your needy vagina and giving you the fucking your body has been craving. He leaves a few hours later with a satisfied expression and returns to the party, where he puts in a good word for just how good you were. <span class="reputation inc">Your reputation has slightly improved,</span> 不过远没有他的那么多。`);
					repX(100, "event");
					addTrinket("一封来自你认识的男性生态建筑主人的感谢信，散发着浓烈的淫欲气息");
				} else {
					r.push(`他脱下衣服，露出一副铁人三项运动员般的身材'他那晒成古铜色、线条分明的身体，随后也上床来到你身边。你让他仰面躺下，将他整根坐入自己体内。正当你品味被填满的感觉时，你注意到他并不't quite know how to properly please a woman of your fecundity, something easily corrected. You're certain he has learned several new positions by the end of your several-hour-long session and after you both stumble back to the party, he gives you a deep kiss in full public view. <span class="reputation inc">你的名声大幅提升。</span>`);
					repX(500, "event");
					addTrinket("一封来自男性生态建筑主人的调情感谢信，你把他调教得迷上了与孕妇的欢爱");
				}
			} else if (V.PC.boobs >= 1000) {
				r.push(`你调整了一下连衣裙，更好地凸显出你巨大的`);
				if (V.PC.boobsImplant > 0) {
					r.push(`fake tits`);
				} else {
					r.push(`soft breasts`);
				}
				r.push(`并走过去加入`);
				if (randomForeignFS > 80) { // slimness
					r.push(`conversation between him and the woman trying to convince him to invest in her solar power concern. After a few minutes of you jiggling your cleavage around, however, it becomes apparent that this is not turning him on at all. He excuses himself and withdraws. You return to your ${generalRefreshment()} 安慰自己说，你其实并不缺少陪伴。`);
				} else if (randomForeignFS > 60) { // transformation
					r.push(`他正与那位试图说服他投资她的太阳能企业的女士交谈。`);
					if (V.PC.boobsImplant === 0) {
						r.push(`After a few minutes of you jiggling your cleavage around, however, it becomes apparent that, while he does frequently eye it, it just isn't to his tastes. He excuses himself and withdraws. You return to your ${generalRefreshment()} 安慰自己说，你其实并不缺少陪伴。`);
					} else {
						r.push(`After a few minutes, it becomes clear that something else is on his mind than renewable energy and he politely excuses himself, though not before dropping something into your cleavage. The women watches dejectedly as you fish out his business card. Taking the hint, you scan the room and find him slowly leaving once he makes eye contact; a clear invitation to follow him. As you wander down the hall, you feel a hand cup one of your firm globes and pull you into an embrace. While he seems content to just grope you, you had other plans and begin undoing his belt. You gasp a little as his member pops out into your hands, eager for some attention of its own. He wastes no time in pulling your ample bust downwards and slipping his eager cock between your breasts. You grab his hips for support as he vigorously pistons into your chest, struggling to retake control of the situation before he renders you unable to return to the party. With a joyous groan, he blows his load deep into your bosom and down your dress. As he helps you to your feet, and the stain under your rack grows larger, you give him a kiss on the cheek and head off to change. He returns to the party, and from what your serving slaves tell you later, seems to have boasted about how well you do business. <span class="reputation inc">Your reputation has slightly improved,</span> 不过远没有他的那么多。`);
						repX(100, "event");
						addTrinket("一封来自你认识的男性生态建筑主人的感谢信，信中不那么含蓄地建议你换一对更大的植入物");
					}
				} else if (randomForeignFS > 40 && V.PC.boobsImplant === 0) { // purist + expansion
					r.push(`conversation between him and the woman trying to convince him to invest in her solar power concern. After a few minutes of you jiggling your cleavage around, it becomes clear that his attention span for renewable energy is nowhere near what it is for big breasts just begging to pop out of their top. He excuses himself from the conversion, though not without intentionally bumping into your rack and slipping into the hall. The woman glares daggers at you and returns to her drink, leaving you to follow suit and slip out of the party. As you wander down the hall, you feel a hand struggle to cup one of your jiggly globes and pull you into an embrace. While he seems content to just grope you, you had other plans and begin undoing his belt. You gasp a little as his member pops out into your hands, eager for some attention of its own. He wastes no time in pulling your ample bust downwards and slipping his eager cock between your breasts. You grab his hips for support as he vigorously pistons into your chest in an attempt to keep your balance under their motion and to make an attempt to retake control of the situation before he renders you unable to return to the party. With a joyous groan, he blows his load deep into your bosom and down your dress. As he helps you to your feet, and the stain under your rack grows larger, you give him a kiss on the cheek and head off to change. He returns to the party, and from what your serving slaves tell you later, seems to have boasted about how well you do business. <span class="reputation inc">Your reputation has slightly improved,</span> 不过远没有他的那么多。`);
					repX(100, "event");
					addTrinket("一封来自你认识的男性生态建筑主人的感谢信，附有一份能让你的乳房变得更大的天然补充剂清单");
				} else {
					r.push(`conversation between him and the woman trying to convince him to invest in her solar power concern. Your attempts, at first, appear to be working as he begins to stutter and lose focus on the topic at hand, but he soon apologizes, wraps an arm around your shoulders, pulls you close and starts groping your enormous funbags. He returns to discussing business while using you like a stress ball and manages to seal a rather lucrative business deal. He gives you an appreciative squeeze and heads on his way, leaving you dumbfounded at what just happened. His reputation has improved significantly, while your status <span class="reputation dec">as nothing more than stress relief</span> is made clear.`);
					repX(-500, "event");
				}
			} else { // big butt
				if (randomForeignFS > 80) { // slimness
					r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous`);
					if (V.PC.buttImplant !== 0) {
						r.push(`fake`);
					}
					r.push(`rear up against his crotch. As you wiggle against him, it becomes apparent that any hint of an erection he may have had is quickly fading. He apologizes for the inconvenience and heads on his way. You stop around the corner, out of sight, and console yourself that you are not exactly starved for company.`);
				} else if (randomForeignFS > 60) { // transformation
					if (V.PC.buttImplant === 0) {
						r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous`);
						if (V.PC.buttImplant !== 0) {
							r.push(`fake`);
						}
						r.push(`rear up against his crotch. As you wiggle against him, it becomes apparent that he is a man that enjoys a nice big ass wrapped around his cock. You tense up as you feel his hands sink into your soft cheeks, only to find that he is slipping out from behind you. He apologizes for leading you on and heads back to the party. You'被留在那里站着，琢磨为什么它没有'没能成功，结果才意识到他一发现你的臀部是真的，就失去了兴趣。`);
					} else {
						r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous`);
						if (V.PC.buttImplant !== 0) {
							r.push(`fake`);
						}
						r.push(`rear up against his crotch. As you wiggle against him, it becomes apparent that something hard is slowly snaking its way between your firm cheeks. Your suspicions are confirmed when you feel his hands grab your hips as he begins to dry hump you. Before he can ruin the moment, and his pants, you quickly guide him into one of the many stairwells hidden throughout the penthouse. By the time you've grabbed hold of the rail, he's undone his pants, managed to pull your dress up over your immense bottom, and lined himself up with your moist slit. You push back against him, biting your lip as the length of his member slides into you, letting him know that you are ready as your shelf of an ass blocks any view of your crotch from above. He takes you hard against the railing, enjoying the sensation of your implants slamming against him. With a joyous groan, he pulls out and blows his load in your crack and up your back. As he helps you upright, you lean back give him a kiss on the cheek before heading off to change. He returns to the party, and from what your serving slaves tell you later, seems to have boasted about how well you do business. <span class="reputation inc">Your reputation has slightly improved,</span> 不过远没有他的那么多。`);
						repX(100, "event");
						addTrinket("一位你认识的男性生态建筑业主寄来的感谢便条，其中毫不含蓄地暗示你该换一对更大的臀部植入体");
					}
				} else if (randomForeignFS > 40 && V.PC.buttImplant === 0) { // purist + expansion
					r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous rear up against his crotch. As you wiggle against him, it becomes apparent that something hard is slowly snaking its way between your expansive cheeks. Your suspicions are confirmed when you feel his hands grab your hips as he begins to dry hump you. Before he can ruin the moment, and his pants, you quickly guide him into one of the many stairwells hidden throughout the penthouse. By the time you'抓住了栏杆，他's undone his pants, managed to pull your dress up over your immense bottom, and lined himself up with your moist slit. You push back against him, biting your lip as the length of his member slides into you, letting him know that you are ready as your shelf of an ass blocks any view of your crotch from above. He takes you hard against the railing, enjoying the motion of your butt slamming against him. With a joyous groan, he pulls out and blows his load in your crack and up your back. As he helps you upright, you lean back give him a kiss on the cheek before heading off to change. He returns to the party, and from what your serving slaves tell you later, seems to have boasted about how well you do business. <span class="reputation inc">Your reputation has slightly improved,</span> 不过远没有他的那么多。`);
					repX(100, "event");
					addTrinket("一位你认识的男性生态建筑业主寄来的感谢便条，附有一份天然补充剂和饮食清单，旨在让你的臀部再增加些重量");
				} else {
					r.push(`你整理了一下连衣裙，让它更好地贴合你硕大的`);
					if (V.PC.buttImplant !== 0) {
						r.push(`fake ass`);
					} else {
						r.push(`soft butt`);
					}
					r.push(`and head over to join to the conversation between him and the woman trying to convince him to invest in her solar power concern. Your attempts, at first, appear to be working as he begins to stutter and lose focus on the topic at hand, but he soon apologizes, wraps an arm around your waist, pulls you close and starts groping your enormous rear. He returns to discussing business while using you like a stress ball and manages to seal a rather lucrative business deal. He gives you an appreciative slap on the fanny and heads on his way, leaving you dumbfounded at what just happened. His reputation has improved significantly, while your status <span class="reputation dec">as nothing more than stress relief</span> is made clear.`);
					repX(-500, "event");
				}
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function nightOut() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`You immediately enlist ${V.assistant.name} 来帮你匆忙做些准备，然后给他发消息问他是否'他想和你以一对不起眼的普通公民的身份外出共度一夜。他带着好奇的表情瞥了你一眼，你把他引到一间侧室。他在那里找到正在换上你的一名雇佣兵的厚重匿名盔甲的你；你也为他准备了一套男性盔甲。一旦你'都穿好装备后，你上前示范如何启动遮脸头盔，却发现他'已经把它戴上并启动了。"这，"他说，"要么是我听过的最棒的约会点子，要么是最蠢的。让's fucking do this."你出去前往俱乐部时路过一名雇佣兵，他忍不住朝你竖起大拇指，幸好你的同僚——另一位生态城城主——没有注意到。你巡逻了一阵，通过内部通讯打趣作为生态城城主的生活，他显然很少有机会这样做。你也不介意有这样的机会。你的雇佣兵经常在休假时聚在一起，所以没人觉得一个身穿雇佣兵装甲的男性和女性在乳品店里共用一杯奶昔有什么不寻常，即使他们开始越来越粗鲁地公开调情，还穿着装甲也一样。后来，你的奴隶不得不捡起并整理一路丢弃的装甲部件，从入口到你的顶层公寓，一直延伸到你的套房，而那里现在正传出激烈性爱的模糊声响。几个小时后，你们一起淋浴，好让他返回自己的领地，他看着你，认真地说："That was pretty fun. If things ever go to shit, I wouldn't mind wearing that armor for real." 你的雇佣兵难得一次管不住嘴，穹顶城市的所有者穿着借来的盔甲去匿名约会的几乎令人难以置信的劲爆故事像野火一样传开了。<span class="reputation inc">你的名声大幅提升。</span>`);
			addTrinket("一封来自你所认识的男性生态建筑业主的调情式感谢信");
			if (canGetPregnant(V.PC)) {
				r.push(knockMeUp(V.PC, 60, 0, -4));
			}
			repX(5000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
