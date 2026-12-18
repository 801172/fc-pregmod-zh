// cSpell:ignore janky

App.Events.pRaped = class pRaped extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() === 12,
			() => V.raped === -1,
			() => V.arcologyUpgrade.drones !== 1,
			() => V.BodyguardID === 0,
			() => V.PC.career !== "arcology owner",
			() => V.PC.visualAge >= 14
		];
	}

	execute(node) {
		V.nextButton = " "; // disable Continue
		let r = [];
		const {
			hisP, womanP, girlP
		} = getPronouns(V.PC).appendSuffix("P");
		V.raped = 1;
		V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;

		/** @type {Partial<InstanceType<typeof GenerateNewSlavePram>>} */
		const genParam = {minAge: 16, race: "nonslave", disableDisability: 1};
		let rapist;
		const contractCost = 1000;
		if (V.PC.vagina >= 0) {
			rapist = GenerateNewSlave("XY", genParam);
			rapist.dick = 6;
			rapist.balls = 5;
			rapist.boobs = 100;
			rapist.waist = 50;
			rapist.skill.oral = 0;
			rapist.skill.anal = 0;
			rapist.pronoun = 1; // janky workaround - reset later by repeating generatePronouns - reexamine in any diversePronouns rework
		} else {
			rapist = GenerateNewSlave("XX", genParam);
			rapist.vagina = 1;
			rapist.preg = 0;
			rapist.weight = random(-20, 30);
			rapist.waist = -20;
			rapist.fertPeak = 0;
		}
		rapist.muscles = Math.max(rapist.muscles, 10);
		rapist.origin = `你判处$him奴役，因为其试图强奸一个自由的${womanP}——你本人，确切地说。`;
		rapist.devotion = -100;
		rapist.trust = -100;
		setHealth(rapist, jsRandom(-40, -20), normalRandInt(15, 3), undefined, 1, jsRandom(30, 80));
		rapist.anus = 0;
		rapist.behavioralFlaw = "arrogant";
		rapist.sexualFlaw = "judgemental";
		const {
			He,
			his, he, him, himself, woman
		} = getPronouns(rapist);
		const {say} = getEnunciation(rapist);
		const hindranceMod = isHinderedDegree(V.PC);

		r.push(`与一位潜在投资者会面后返回途中，一个不幸的错误转弯把你带到了生态建筑中相当破败的区域。不知为何，你感到明显的不适。`);

		if (!canWalk(V.PC)) {
			r.push(`You stifle a`);
			if (isPCCareerInCategory("mercenary") || isPCCareerInCategory("slaver") || V.PC.title === 1 || V.PC.skill.combat >= 45) {
				r.push(`swear`);
			} else {
				r.push(`scream`);
			}
			r.push(`当你感到椅子猛地一晃，有什么东西卡住了轮子，一个${woman}手持刀子绕过来进入视野。你无路可逃，完全任${his}摆布。`);
			if (isPCCareerInCategory("gang") && hindranceMod > .5) {
				r.push(`但以你的背景，可不会坐以待毙，所以${he}一进入伸手可及的范围，你就迅速抽出自己的自制匕首，把它刺进${his}的胸口。当${he}踉跄后退时，${his}脸上那难以置信的表情简直无价。`);
			}
		} else if (isPCCareerInCategory("mercenary") || V.PC.skill.warfare >= 85) {
			r.push(`听到刀出鞘的声音的那一刻，你的本能反应`);
			if (hindranceMod > .5) {
				r.push(`结束了。一击之下，跟踪你的${woman}倒在地上成一堆。`);
				V.raped = 0;
				V.rapedThisWeek--;
			} else {
				r.push(`过来，但你的身体最近变得有些过于笨重，所以你很快就被制服，被刀架在喉咙上。`);
			}
		} else if (isPCCareerInCategory("slaver") || V.PC.skill.warfare >= 45) {
			r.push(`当你注意到一条手臂从身后伸过来时，你的训练本能立刻被激发。`);
			if (hindranceMod > .5) {
				r.push(`你迅速缴下袭击者的武器，将其打倒在地，然后锁喉制住。等对方被制服后，你退后一步，决定接下来怎么办。`);
				V.raped = 0;
				V.rapedThisWeek--;
			} else {
				r.push(`你迅速试图解除袭击者的武装，却发现自己最近身体有些过于笨重。短暂挣扎后，最终被按住、刀抵喉咙的人是你。`);
			}
		} else if (isPCCareerInCategory("gang")) {
			r.push(`听到刀出鞘的声音的瞬间，你的本能反应就接管了一切。`);
			if (hindranceMod > .3) {
				r.push(`只一刺，你自己的自制刀具就埋入了${his}的胸膛，使${him}失去行动能力。`);
				V.raped = 0;
				V.rapedThisWeek--;
			} else {
				r.push(`你试图抽出自制匕首刺向 ${him}，但你的身体最近变得有些笨重，结果你很快就被制住，刀架在了你的喉咙上。`);
			}
		} else if (V.PC.height + V.PC.weight >= 320) {
			r.push(`你`);
			if (V.PC.title === 1 || V.PC.skill.combat >= 45) {
				r.push(`swear`);
			} else {
				r.push(`scream`);
			}
			r.push(`有人从背后扑到你身上，让你失去平衡，迫使你向后倒下，正好压在他们身上。当你终于设法重新站起来时，发现你的庞大身躯已经把袭击者压得完全动弹不得。`);
			V.raped = 0;
			V.rapedThisWeek--;
		} else if (V.PC.skill.combat >= 45 || V.PC.muscles >= 50) {
			r.push(`当你感觉到有一只手拂过你的手臂时，你`);
			if (hindranceMod <= .7) {
				r.push(`你试图转身面对袭击者，却发现自己太重太慢，跟不上他们。事情很快以一把刀抵住你的喉咙告终。`);
			} else if (overpowerCheck(rapist, V.PC) >= 30) {
				r.push(`猛地转身面对袭击者。${He} 可能拿着刀，但你不会不战而倒下。当你抓住 ${him} 的手腕，在 ${he} 来得及准备好 ${his} 武器之前，将 ${him} 狠狠撞在墙上，使 ${him} 失去行动能力时，这几乎感觉是一边倒的。`);
				V.raped = 0;
				V.rapedThisWeek--;
			} else {
				r.push(`转身面对袭击者。${He} 可能持有刀，但你绝不会不战而屈。尽管你奋力抵抗，${he} 还是压制住了你，把刀架在了你暴露的喉咙上。`);
			}
		} else {
			r.push(`You stifle a`);
			if (V.PC.title === 1 || V.PC.skill.combat >= 45) {
				r.push(`swear`);
			} else {
				r.push(`scream`);
			}
			r.push(`当你感到手臂被抓住、刀抵在喉咙上时，你知道在这个地方这只会以对你不利的方式收场。`);
		}
		App.Events.addParagraph(node, r);
		if (V.raped === 1) {
			V.nextButton = "Continue";
			r = [];
			V.fcnn.push("……计划加强安保措施，但拒绝回答有关……的问题……");
			if (V.PC.vagina >= 0) {
				r.push(Spoken(rapist, `"哟，哟，哟，看看这`));
				if (!canWalk(V.PC)) {
					r.push(`rolled`);
				} else if (V.PC.belly >= 5000 || V.PC.preg >= 20 || V.PC.weight >= 130) {
					r.push(`waddled`);
				} else {
					r.push(`walked`);
				}
				r.push(Spoken(rapist, `进入我的领地。如果不是 ${V.PC.slaveName}，就请前来，以 ${hisP} 的尊驾让我蓬荜生辉。"`));
			} else {
				r.push(Spoken(rapist, `“自从你搬进来，${V.PC.slaveName}，我就一直在看着你，等着完美的时机把你变成我的。你和我，我们要好好玩玩。”`));
			}
			r.push(`${woman} 将你的双手绑在身后，同时一直把刀抵在你的喉咙上。`);
			r.push(Spoken(rapist, `"Smart keeping your mouth shut; maybe I won't have to hurt you. Heh, I know what you're thinking, that you'll find out who I am and punish me. Don't worry, I made sure to not to leave you any trails to follow${V.PC.visualAge < V.minimumSlaveAge ? ", 尤其你还如此诱人，简直是一种罪过" : ""}. 现在让我们看看这里有什么。"`));

			if (V.PC.vagina >= 0) {
				if (V.PC.butt > 4) {
					r.push(Spoken(rapist, `“天哪，你那肥屁股把我的鸡巴夹得这么紧，你天生就是该被按着弯下腰的，对吧？”`));
					r.push(`${he} 平静地说道，同时${he}把你拉得更近。`);
				}
				r.push(`${he}用${his}空着的手，开始探索你毫无防备的身体。`);
				if (V.PC.weight > 130) {
					r.push(Spoken(rapist, `"通常我不喜欢胖妞，但为了你，我想我可以破例一次，"`));
					r.push(`${he} 嗔怪道，${he} 则贴着你的柔软身体磨蹭。`);
				} else if (V.PC.weight > 95) {
					r.push(Spoken(rapist, `"这么早就开始放任自己了，不是吗？"`));
					r.push(`${he} 嗔怪道，${he} 则贴着你的柔软身体磨蹭。`);
				} else if (V.PC.weight > 30) {
					r.push(Spoken(rapist, `"多带点肉也没什么不好，"`));
					r.push(`${he} 一边挑逗，${he} 一边在你柔软的身躯上磨蹭。`);
				}
				if (isPCCareerInCategory("wealth")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"又漂亮又柔软。你为这对宝贝花了多少钱？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"你接管之后连堕胎都负担不起了？真可悲，"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"选的全套套餐，对吧？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("capitalist")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `“又好看又柔软。我敢说，这对东西帮你跟男人们谈成了不少好交易，对吧？”`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"和男人睡觉来达成交易？真是个妓女，"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"猜猜你以多种方式伤害别人，对吧？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("mercenary")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"那么，你到底真的上过战场吗，还是整天都待在兵营里伺候那些真正的士兵？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"好吧，现在我知道你为什么还没在服务了，"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"在任务间隙做了点小手术，是吧？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("engineer")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"又柔软又舒服。其他工程师是关心你的设计，还是只关心你的胸部？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"我明白为什么你的设计如此受欢迎，你靠操弄自己进入了聚光灯下！"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `“嗯，你确实知道怎么搭建东西，对吧？”`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("medicine")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"真不错，很柔软。是你自己植入的吗？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						if (V.PC.dick > 0) {
							r.push(Spoken(rapist, `"看看那个肚子！我敢打赌你是用自己的种子给自己受精的，"`));
							r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
						} else {
							r.push(Spoken(rapist, `"我明白你是怎么操作的。搞砸一个手术，然后给那个人一个同情的性交。惊讶你没能把他们的后代从你肚子里弄出来。猜你不是那么好的外科医生，"`));
							r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
						}
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `“我很佩服。你装女人的样子挺像的。手术是你自己做的吗？”`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
						r.push(Spoken(rapist, `"尽管如此，我还是要和你做爱。"`));
					}
				} else if (isPCCareerInCategory("slaver")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"有这么大的胸部，我打赌你就是用来引诱他们的人，"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"是有奴隶抢在我前面找上你了吗？"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"你肯定用这个强奸过很多女孩吧？想想即将到来的报应吧，"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("celebrity")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"又漂亮又柔软。我想知道有多少男人对着你的照片打飞机？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"我明白你为什么这么受欢迎了！"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"用了多少胶带才把这家伙按住？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("escort")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `“又软又好。这对宝贝夹过多少根鸡巴了？”`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"什么样的妓女不知道保护自己？"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"那么，你当妓女的时候有机会用过这个吗？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("gang")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `“我敢打赌，我不是第一个对你做这种事的人，对吧？”`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `“啊，现在我明白了。你在帮派里的角色就是整天躺着挨操，对吧？”`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"操或被操的世界；今天，轮到你了，"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("servant")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"又漂亮又柔软。我敢打赌你的主人花了一大笔钱才把这些弄得这么好，"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `你还留着主人的最后一份礼物，是吗？`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"当你的主人第一次脱光你的衣服时，他觉得他的‘女孩’怎么样？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				} else if (isPCCareerInCategory("BlackHat")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"又嫩又有弹性。我在网上找到这对宝贝的几率有多大？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
						r.push(Spoken(rapist, `"你本以为一个如此擅长破解安全系统的人会懂得保护自己。或者你用你的阴道换来了信息？"`));
						r.push(`${he} 轻笑着，${he} 抚摸着你的孕肚。`);
					}
					if (V.PC.dick > 0) {
						r.push(Spoken(rapist, `"想用那个接收信号？"`));
						r.push(`${he} 嘲笑 ${he} 摆动你逐渐变硬的阴茎的尖端。`);
					}
				}
				r.push(`终于，${he}到达了你湿润的阴道。`);
				r.push(Spoken(rapist, `“已经湿了吗？很高兴你清楚自己的本分，”`));
				r.push(`${he}说道，同时${he}扒掉你的衣服并让你弯下腰。`);
				if (V.PC.vagina === 0) {
					r.push(Spoken(rapist, `"而你还保有纯真，真让人欣喜！"`));
				}
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`你能感受到${his}的阴茎头在挑逗你的`);
				if (V.PC.vagina === 0) {
					r.push(`virgin pussy; you grit your teeth knowing what will come next. Without mercy, ${he} <span class="red">tears through your hymen</span> and forces ${himself} as deep as your tight pussy lets him. You choke back a sob as ${he} struggles to hilt ${himself} in you. ${He} must have undergone surgery or something because there is no way your body can handle such a monster. You're in agony already - you can't fathom what will happen when ${he} loses ${his} patience.`);
				} else {
					r.push(`pussy lips; you hope it feels bigger than it really is. As ${he} 它挣扎着强行进入你体内，你后悔动了这个念头。 ${He} 一定是做过手术之类的，因为 ${he} fills you completely. You feel weak just from ${him} sticking it in, you can't fathom what will happen once ${he} 开始抽插。`);
				}
				r.push(`你很快就明白了，${he}毫不浪费时间，一上来就慢慢开始。${He}猛烈地将${his}硕大的鸡巴深深撞进你体内，每一次抽插都仿佛要顶穿你的子宫颈。${He}加快了${his}节奏，像野兽一样操着你。`);
				if (V.PC.preg < 1) {
					if (random(1, 100) > 60) {
						r.push(`他的手抬到你的唇边，强行把什么东西塞进你嘴里。`);
						r.push(Spoken(rapist, `"Swallow it."`));
						r.push(`你服从了，只希望尽快结束这一切。`);
						V.PC.forcedFertDrugs += 3;
					}
					r.push(`随着最后一次挺进，${he}强行穿过你饱受蹂躏的宫颈，在你的深处释放。`);
					if (canGetPregnant(V.PC)) {
						r.push(`fertile`);
					}
					r.push(`womb.`);
				} else {
					r.push(`${he}最后一次挺入，把它尽可能深地捅进你体内，将${his}的精液灌进你隐隐作痛的阴道深处。`);
				}
				if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
					r.push(Spoken(rapist, `"现在你的 ${(V.PC.pregType > 1) ? `children` : `child`} 就会知道真正男人的精子是什么样了！”`));
				}
				r.push(`${He}把你扑倒在地，你的 pussy 因为 ${his} 的巨大 shaft 而张开，漏出 ${his} 巨大的 load 淋满你自己。等你解开束缚时，${he} 已经不见了。`);
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`加强生态建筑的安保是明智之举。或者在你离开顶层公寓时带上一名守卫。这种事竟然发生在你身上。你不能允许这种侮辱再次发生，`);
				if (V.PC.vagina === 0) {
					r.push(`倒不是说你能找回第一次，`);
				} else {
					r.push(`你暗自心想，`);
				}
				r.push(`当你试图从你被虐待的阴道中引出 ${his} 的精子时。`);
				if (canGetPregnant(V.PC)) {
					r.push(`不知为何，你的身体感到非常满足，尽管`);
					if (V.PC.vagina === 0) {
						r.push(`what transpired...`);
					} else {
						r.push(`not climaxing...`);
					}
					r.push(`被如此强势的人配种就是这种感觉吗？你应该立刻做一次妊娠测试，确保${he}没有让你怀孕。`);
					knockMeUp(V.PC, 100, 0, -10);
				}
				if (V.PC.vagina === 0) {
					V.PC.vagina++;
				}
				App.Events.addParagraph(node, r);
			} else {
				if (V.PC.weight > 95) {
					r.push(Spoken(rapist, `“我不介意多一点体重，只要不妨碍行动。就算妨碍了，也阻止不了我。”`));
					r.push(`${he} 轻笑着，${he} 拥抱了你柔软的身体。`);
				}
				r.push(`${he}用${his}空着的手，开始探索你被束缚的身体。`);
				if (V.PC.preg >= 20 || V.PC.belly >= 5000) {
					r.push(Spoken(rapist, `"我可从没跟怀孕的 ${womanP} 做过爱……我会想办法的，你别担心！"`));
					r.push(`${he} 调侃道，${he} 正抚摸着你的孕肚。`);
					r.push(Spoken(rapist, `“我不会落后你太久的……”`));
					r.push(`${he} 自言自语地说出声来，让你十分懊恼。`);
				}
				if (isPCCareerInCategory("wealth")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"你为了这些小宝贝可没少花钱，是吧？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `"这下摇钱树来了！"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `"而且显然银行也是！"`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"而且在雄性能力方面也很强！"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("capitalist")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"你有没有想过，他们是在听你说话，还是只是盯着那个有乳房的男人？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `"这就解释了你为什么这么成功！"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `"而且你真是富得流油！"`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"而且你还有一笔不错的投资要给我呢！"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("mercenary")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `穿在你的护甲里一定挺紧的吧，嗯？`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `“看来他们确实让你留着你的步枪！”`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `“要是带着这些东西上战场，我本来会担心的，但真高兴你毫发无伤地挺过来了！”`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"很高兴看到这些完好无损地挺过来了！"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("engineer")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"这些垂在你的设计图上，你怎么还能干活？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `"我明白你喜欢什么样的工具了。又大又壮！"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `“天哪！我一定是被紧紧塞进你的工作服里了！希望我能应付这么大规模的建设工作！”`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"啊！看来你已经为我准备好了一支不错的施工队！"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("medicine")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `“我敢肯定，有了一对这东西之后，你肯定有不少客人，”`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `“嗯，我在想那是不是真的……”`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `“在碰实验药物了，是吧？让我来帮你做研究吧！”`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"嘿，能弄到这么可爱的壮阳助兴品，对你和我都大有好处。"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("slaver")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `“一对可爱又随时能派上用场的迷惑物，”`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `“你给他起过绰号吗？比如‘惩罚者’之类的？”`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `“把我灌满吧，就像你调教过的那些新抓来的俘虏一样！”`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"不知道你得把这些大家伙里的东西排进多少奴隶体内。"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("celebrity")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"柔软而有弹性。就像我预料的那样，一个拥有乳房的男性。"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里；`);
					r.push(Spoken(rapist, `"哦，现在那些小报说得通了。"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `"不管你穿什么，你确实抢尽了风头！"`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `“嘿，我一直很喜欢看它们配着你的华服的样子。”`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("escort")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"带着这对晃来晃去的东西，有多少男人想搭讪你？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `"这下摇钱树来了！"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `"我打赌这些一定让你在那些想要怀孕的小妓女中很受欢迎！真期待能加入她们！"`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"还有他两个不错的朋友也一样！"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("gang")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"戴上这些之后，你可没那么有威胁性了，"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `"我敢打赌他经历过不少阵仗，对吧？"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `“要是随身带着这样的宝贝，我会担心的。很高兴它们很健康，而且很快会非常幸福！”`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `“你的钱袋看起来有点沉。不如我帮你把它清空？”`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("servant")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"你的主人把这些弄到你身上之前，到底问过你吗？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					if (V.PC.dick >= 3) {
						r.push(Spoken(rapist, `"真令人惊讶。我原以为会更小一些。"`));
					} else {
						r.push(Spoken(rapist, `"我不觉得意外。毕竟谁也不想鸡舍里再多一只公鸡。"`));
					}
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `“没想到它们会这么……有深度。是在补偿你多年来不被允许使用它们的日子吗？”`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `“还有这些！多可爱的造人工具啊！”`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				} else if (isPCCareerInCategory("BlackHat")) {
					if (V.PC.boobs >= 300) {
						r.push(Spoken(rapist, `"又嫩又有弹性。我在网上找到这对宝贝的几率有多大？"`));
						r.push(`${he}微笑着看着${he}抚摸你的乳房。`);
					}
					r.push(`${He}把${his}的手伸进你的裤子里。`);
					r.push(Spoken(rapist, `"你不会介意我现在下载几个文件吧？嗯，反正也无所谓。"`));
					if (V.PC.balls >= 9) {
						r.push(`你根本无法掩饰阴茎下那两个坚实的球体，所以当${he}再往下探一点时，你只能倒吸一口凉气。`);
						r.push(Spoken(rapist, `"你真该好好研究一下你在网上找到的那些药物，不过我可不是在抱怨！"`));
						r.push(`${He}兴奋地${say}，揉搓着你硕大的睾丸，同时舔着${his}的嘴唇。`);
					} else if (V.PC.balls >= 5) {
						r.push(`${He}无疑注意到了你的隆起，因为${he}往下探了一点。`);
						r.push(Spoken(rapist, `"我敢打赌，你见过那么多，一定对这对很得意吧。"`));
						r.push(`${He} ${say}s，一边淫荡地舔着${his}的嘴唇，一边托着你的睾丸。`);
					}
				}
				r.push(`满意后，${he}将你的阴茎从越来越狭窄的束缚中拉出。`);
				r.push(Spoken(rapist, `"看看他长大吧，他知道接下来会发生什么……"`));
				r.push(`${He} 挑逗着，而 ${he} 把你推倒在地并爬到你身上。`);
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`${He}把${himself}对准你的龟头，然后将整根吞入${himself}。${He}发出充满情欲的呻吟，${he}开始在你那背叛你的肉棒上起伏套弄。你无法阻止${him}骑着你直到高潮，只能欣赏${his}的乳房随着${his}的节奏晃动的景象。当你感到高潮临近时，你试图把握时机，想在你射出来之前从${him}中抽身，但你没有这样的运气。`);
				r.push(Spoken(rapist, `“你真以为我会让你破坏我的计划？”`));
				r.push(`${he}问道，同时${he}在你身上磨蹭，确保你深深射进${his}的阴道。${He}向后靠，按摩着${his}`);
				if (V.PC.balls >= 20) {
					r.push(`taut`);
				}
				r.push(`胃里，品味着你的种子渗入${him}的感觉。`);
				r.push(Spoken(rapist, `"就是这样，让我当妈妈吧。"`));
				r.push(`${He}凑近过来，你从${his}的抓握中挣脱出来。`);
				r.push(Spoken(rapist, `“做个听话的${girlP}，把这座生态建筑群变成你那个孽种的好住处。我想在奢华安逸中退休。”`));
				r.push(`${He}向你飞吻，同时${he}把塞子塞进${his}的阴道，重新穿好衣服，然后朝${his}的路走去。等你解开束缚时，${he}早已不见了。`);
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`加强你的生态建筑的安保是明智之举，或者在你离开顶层公寓时带上一名守卫。你不能允许这样的羞辱再次发生，也不需要承受某个混蛋在你想要退休时试图夺取你的财产的压力，但如果有机会，你不介意对${him}为所欲为。`);
				App.Events.addParagraph(node, r);
			}
		} else {
			App.UI.DOM.appendNewElement("div", node, `现在唯一的问题是如何处置这个未遂强奸犯。你可以把他们扔出生态建筑，但反过来对付${him}可能更有趣。`);
			App.UI.DOM.appendNewElement("div", node, `将奴役作为惩罚施加给${cashFormat(contractCost)}将花费${cashFormat(contractCost)}。这样做后立即出售${him}，大约可以带来${cashFormat(slaveCost(rapist) - contractCost)}的收益。`, ["note"]);

			node.append(App.Desc.longSlave(rapist, {market: "generic"}));
			const choices = [];
			if (V.cash >= contractCost) {
				choices.push(new App.Events.Result(`Enslave ${him}`, enslave));
				choices.push(new App.Events.Result(`判处${him}在枷锁中示众一天，然后奴役${him}`, stocks));
				if (V.arcade > 0) {
					choices.push(new App.Events.Result(`将 ${him} 奴役，并判处 ${him} 在街机厅待一个月`, arcade));
				}
				if (V.dairy > 0 && V.dairyRestraintsSetting > 1) {
					choices.push(new App.Events.Result(`奴役 ${him}，并将 ${him} 直接送往工业乳场`, dairy));
				}
				if (V.farmyard > 0) {
					choices.push(new App.Events.Result(`将${him}奴役，并把${him}直接送到农场`, farmyard));
				}
				if (V.seeExtreme > 0) {
					choices.push(new App.Events.Result(`惩罚性地截去${his}的肢体，然后奴役${him}`, amputate));
				}
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
			}
			choices.push(new App.Events.Result(`公开鞭笞罪犯`, flog));
			App.Events.addResponses(node, choices);
		}

		function enslave() {
			V.nextButton = "Continue";
			const el = new DocumentFragment();
			cashX(forceNeg(contractCost), "slaveTransfer", rapist);
			generatePronouns(rapist);
			el.append(`你迅速而利落地办完法律手续和生物识别扫描。当 ${he} 在顶层公寓醒来接受基础奴隶培训时，这个白痴就会后悔得罪了你。`);
			el.append(App.UI.newSlaveIntro(rapist));
			return el;
		}

		function stocks() {
			V.nextButton = "Continue";
			const el = new DocumentFragment();
			const r = [];
			generatePronouns(rapist);
			healthDamage(rapist, 10);
			rapist.behavioralFlaw = "odd";
			rapist.sexualFlaw = "hates penetration";
			rapist.anus = 2;
			seX(rapist, "oral", "public", "penetrative", 23);
			seX(rapist, "anal", "public", "penetrative", 12);
			if (rapist.vagina > -1) {
				rapist.vagina = 2;
				seX(rapist, "vaginal", "public", "penetrative", 12);
				if (random(1, 100) > 60 && isFertile(rapist)) {
					knockMeUp(rapist, 100, 0, -2);
				}
			} else {
				seX(rapist, "anal", "public", "penetrative", 12);/* even more anal */
			}
			cashX(forceNeg(contractCost), "slaveTransfer", rapist);

			r.push(`你宣布${his}的洞对整个生态建筑都是可随意享用的。${He}在枷锁中度过了痛苦的一天，随后被拖去奴役，有些<span class="health dec">狼狈</span>，并且<span class="red">举止怪异</span>，这是由于${his}的折磨，${his}全身布满瘀伤，精液从${his} <span class="lime">松弛的</span>肛门${(rapist.vagina > -1) ? 中流出` and <span class="lime">fucked-out</span> pussy` : ``}. The public <span class="green">enjoys the fun.</span>`);
			repX(500, "event");
			V.arcologies[0].prosperity += 2;
			r.push(App.UI.newSlaveIntro(rapist));
			App.Events.addParagraph(el, r);
			return el;
		}

		function arcade() {
			V.nextButton = "Continue";
			generatePronouns(rapist);
			assignJob(rapist, "被关在拱廊里");
			rapist.sentence = 4;
			cashX(forceNeg(contractCost), "slaveTransfer", rapist);
			newSlave(rapist);/* skip New Slave Intro */
			return `你迅速而谨慎地完成了法律手续和生物识别扫描。当${he}醒来，发现${he}动弹不得，而且一根阴茎插在${his}的屁股里时，那个白痴会大吃一惊。`;
		}

		function dairy() {
			V.nextButton = "Continue";
			const el = new DocumentFragment();
			const r = [];
			generatePronouns(rapist);
			assignJob(rapist, "work in the dairy");
			cashX(forceNeg(contractCost), "slaveTransfer", rapist);
			r.push(`你迅速而谨慎地完成了法律手续和生物特征扫描。那个白痴会醒过来`);
			if (V.dairyStimulatorsSetting > 1) {
				r.push(`痛苦不堪，因为 ${his} 的肛门接受了直肠水疗娃娃。`);
			} else {
				r.push(`发现${his}的胸部开始胀奶。`);
			}
			rapist.boobs += 300;
			newSlave(rapist); /* skip New Slave Intro */
			App.Events.addNode(el, r);
			return el;
		}

		function farmyard() {
			V.nextButton = "继续";
			const el = new DocumentFragment();
			const actions = [`${V.seeBestiality ? 'getting fucked by' : 'putting on shows with'}种动物`];
			if (V.farmyardShows < 2) {
				actions.push(`working the fields`);
			}
			const r = [];
			generatePronouns(rapist);
			assignJob(rapist, "work as a farmhand");
			cashX(forceNeg(contractCost), "slaveTransfer", rapist);
			r.push(`你迅速而谨慎地完成了法律手续和生物识别扫描。那个白痴会在${V.farmyardName}醒来，在那里${he}将在余下的${his}天里${toSentence(actions)}。`);
			newSlave(rapist);/* skip New Slave Intro */
			App.Events.addNode(el, r);
			return el;
		}

		function amputate() {
			V.nextButton = "继续";
			const el = new DocumentFragment();
			const r = [];
			generatePronouns(rapist);
			healthDamage(rapist, 20);
			removeLimbs(rapist, "all");
			rapist.behavioralFlaw = "odd";
			cashX(forceNeg(contractCost), "slaveTransfer", rapist);
			r.push(`你想让${him}为${he}试图对你耍的花招而受苦。你确保${he}完全清醒，同时${he}被绑上自动手术台。你非常享受看着${him}挣扎，${his}的四肢被一条条取下。当然，<span class="health dec">${his}健康受到了影响</span>，而可怕的经历让${him} <span class="red">举止怪异。</span>在${he}稳定下来后，就被送往顶层公寓接受基础奴隶驯化。你倒想看看${him}没有胳膊和腿之后还怎么再碰你。`);
			if (rapist.balls > 0) {
				const geld = function() {
					const el = new DocumentFragment();
					const r = [];
					healthDamage(rapist, 20);
					rapist.balls = 0;
					rapist.devotion -= 25;
					rapist.trust -= 25;
					cashX(forceNeg(contractCost), "slaveTransfer", rapist);
					r.push(`You want ${him} to suffer for what ${he} tried to pull on you. You make sure ${he} is fully awake as ${he} 被绑在自动手术台上，趁着这段时间粗暴地抚摸 ${his} balls. You take great pleasure in watching ${him} struggle as ${his} testicles are removed. Once ${he} 能再次站起来后，就被送到顶层公寓接受基础奴隶训导。`);
					r.push(App.UI.newSlaveIntro(rapist));
					App.Events.addNode(el, r);
					return el;
				};
				App.Events.addResponses(el, [new App.Events.Result(`奴役罪犯并阉割 ${him}`, geld)]);
			}
			App.Events.addNode(el, r);
			return el;
		}

		function flog() {
			V.nextButton = "继续";
			const el = new DocumentFragment();
			const r = [];
			r.push(`自然地，这个可怜虫会被扔出摩天大楼，但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉惩罚。抗议的罪犯被剥光衣服，在摩天大楼的长廊上被鞭打，然后满身流血地被护送出去。公众<span class="green">赞成这种严厉的惩罚。</span>`);
			repX(500, "event");
			App.Events.addNode(el, r);
			return el;
		}
	}
};
