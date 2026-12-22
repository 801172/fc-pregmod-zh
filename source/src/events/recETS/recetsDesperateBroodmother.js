App.Events.recetsDesperateBroodmother = class recetsDesperateBroodmother extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => V.seeHyperPreg === 1,
			() => !FutureSocieties.isActive('FSRestart'),
			() => V.rep / 400 > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	get eventName() {
		return `绝望的母性`;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "奴役他人";
		const contractCost = 1000;
		const pram = {
			minAge: V.fertilityAge + 4, maxAge: (V.pedoMode === 1 ? 18 : 24), disableDisability: 1, ageOverridesPedoMode: 1
		};
		const mother = GenerateNewSlave("XX", pram);
		mother.origin = "$He 乞求被奴役，绝望地试图供养 $his 个孩子。";
		mother.career = "homeless";
		setHealth(mother, jsRandom(-45, -30), -1, -1, -1, 80);
		mother.devotion = random(35, 45);
		mother.trust = random(15, 25);
		mother.oldDevotion = mother.devotion;
		/* Being pregnant with 25-29 children requires either hyper fertility drugs (1/3 odds) or a genetic quirk (2/3 odds) */
		mother.geneticQuirks.hyperFertility = either(mother.geneticQuirks.hyperFertility, 2, 2);
		mother.face = 15;
		mother.vagina = 4;
		mother.skill.vaginal = 45;
		mother.skill.whoring = 20;
		mother.skill.anal = 10;
		mother.anus = 1;
		mother.weight = random(-80, -50);
		mother.muscles = 0;
		mother.underArmHStyle = "bushy";
		mother.pubicHStyle = "bushy";
		mother.boobs = 1600;
		mother.boobShape = "saggy";
		mother.nipples = "huge";
		mother.lactation = 1;
		mother.lactationDuration = 2;
		mother.lactationAdaptation = 30;
		mother.hips = 2;
		mother.vaginaLube = 1;
		mother.butt += 3;
		mother.sexualQuirk = "caring";
		mother.pubertyXX = 1;
		mother.canRecruit = 0;
		mother.preg = 41;
		mother.pregType = random(25, 29);
		mother.pregWeek = mother.preg;
		SetBellySize(mother);
		discoverPregnancy(mother, true);
		mother.pregAdaptation = 600;
		mother.ovaries = 1;
		mother.counter.birthsTotal = 5;
		mother.bellySag = 20;
		mother.bellySagPreg = 20;

		const {
			He, His,
			he, his, him, woman, loli, girl
		} = getPronouns(mother);

		/* We don't 生成一个真正的孩子，除非最低奴隶年龄为3岁或更小，否则 "generateRelatedSlave" 会抛出错误。然而，我们必须在这里创建一个带有代词的虚拟孩子，以便 IDE 和编译器't choke on the references later in the event.
		*/
		let child = baseSlave();
		if (V.minimumSlaveAge <= 3) {
			if (random(1, 100) < V.seeDicks) { /* boy*/
				child = generateRelatedSlave(mother, "son");
				child.origin = "$His 的母亲把 $him 献给你，作为收留他们的激励。";
				child.career = "homeless";
				child.slaveName = child.birthName;
				setHealth(child, jsRandom(10, 20));
				child.devotion -= 5;
				child.trust -= 5;
				child.oldDevotion = child.devotion;
				child.oldTrust = child.trust;
				child.pregAdaptation = 10;
				child.anus = 0;
				child.skill.vaginal = 0;
				child.skill.penetrative = 0;
				child.skill.whoring = 0;
				child.skill.anal = 0;
				child.weight = random(-80, -50);
				child.muscles = 0;
				child.underArmHStyle = "bushy";
				child.pubicHStyle = "bushy";
				child.boobs = 100;
				child.boobShape = "perky";
				child.nipples = "tiny";
				child.lactation = 0;
				child.lactationDuration = 0;
				child.lactationAdaptation = 0;
				child.hips = -2;
				child.shoulders = -2;
				child.waist = 0;
				child.vaginaLube = 0;
				child.butt = 0;
				child.fetish = "none";
				child.fetishStrength = 0;
				child.sexualFlaw = "none";
				child.sexualQuirk = "none";
				child.bellySag = 0;
				child.bellySagPreg = 0;
				child.pubertyXX = 0;
				child.dick = 1;
				child.foreskin = 1;
				child.balls = 2;
				child.scrotum = 3;
				child.prostate = 1;
				child.actualAge = 3;
				child.visualAge = child.actualAge;
				child.physicalAge = child.actualAge;
				child.ovaryAge = child.actualAge;
				child.teeth = "baby";
			} else { /* girl*/
				child = generateRelatedSlave(mother, "daughter");
				child.origin = "$His 的母亲把 $him 献给你，作为收留他们的激励。";
				child.career = "homeless";
				child.slaveName = child.birthName;
				setHealth(child, jsRandom(10, 20));
				child.devotion -= 5;
				child.trust -= 5;
				child.oldDevotion = child.devotion;
				child.oldTrust = child.trust;
				child.anus = 0;
				child.skill.vaginal = 0;
				child.skill.penetrative = 0;
				child.skill.whoring = 0;
				child.skill.anal = 0;
				child.weight = random(-80, -50);
				child.muscles = 0;
				child.underArmHStyle = "bushy";
				child.pubicHStyle = "bushy";
				child.boobs = 100;
				child.boobShape = "perky";
				child.nipples = "tiny";
				child.hips = -2;
				child.shoulders = -2;
				child.waist = 0;
				child.butt = 0;
				child.fetish = "none";
				child.fetishStrength = 0;
				child.sexualFlaw = "none";
				child.sexualQuirk = "none";
				child.bellySag = 0;
				child.bellySagPreg = 0;
				child.pubertyXX = 0;
				child.vagina = 0;
				child.pregKnown = 0;
				child.pregAdaptation = 10;
				WombFlush(child);
				if (V.fertilityAge <= 3) {
					child.pubertyXX = 1;
					child.preg = 6;
					child.pregType = 1;
					child.vagina = 1;
				}
				child.pregWeek = child.preg;
				SetBellySize(child);
				if (child.preg > 0) {
					discoverPregnancy(child);
				}
				child.actualAge = 3;
				child.visualAge = child.actualAge;
				child.physicalAge = child.actualAge;
				child.ovaryAge = child.actualAge;
				child.teeth = "baby";
			}
		}

		const {
			He2,
			him2, his2, girl2
		} = getPronouns(child).appendSuffix("2");
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		let r = [];

		App.Events.addParagraph(node, [`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`]);

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这通电话来自一个公共电话亭，这通常意味着另一头的人是个无家可归的流浪者，决定选择奴役而非无家可归的生活。你猜得八九不离十；来电者是一个`);
		if (mother.actualAge >= 18) {
			r.push(`young ${woman}`);
		} else if (mother.actualAge >= 13) {
			r.push(`teen`);
		} else {
			r.push(`${loli}`);
		}
		r.push(
			`急需工作，${his}肩上扛着一个年幼的孩子，${his}背上背着四胞胎，${his}腰腹前顶着一个大袋子，看上去疲惫不堪。`,
			Spoken(mother, `“求求你，你这里会不会有什么活儿给一个走投无路的母亲做？我得吃饭，我的孩子们也开始饿肚子了……我试过去卖身，可我又怀孕了……”`),
			`${He}挣扎着向后靠，让你能看到${his}的全身。你原以为是${his}物品的东西，实际上是${his}极度胀大的肚子。`,
			Spoken(mother, `“我生太多了，我已经不知道该怎么办了……我照顾不了这么多……你能为我做点什么吗啊啊啊啊！”`),
			`${He} 呻吟着，一阵剧烈的收缩击中了 ${him}。`,
			Spoken(mother, `“哦天哪！不是现在！别这样！我还没准备好……求你了，我现在要生了……别管工作了，只要你能帮我，我就做你的奴隶……”`),
			`${He}哀求着，泪水顺着${his}的脸流下，而${he}拼命忍住那个眼看就要滑入${his}产道的孩子。`);
		if (V.minimumSlaveAge <= 3) {
			r.push(Spoken(mother, `“求你了……我的大孩子在这里已经成年了……帮帮我，他们也会归你！你会帮妈妈的，对吧，宝贝？”那个幼儿向${him}点点头，很可能并不完全明白发生了什么。`));
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`奴役 ${him} 将花费 ${cashFormat(contractCost)}。`);
		if (V.minimumSlaveAge <= 3) {
			r.push(`另外，花${cashFormat(contractCost * 2)}，你可以把母亲和${his}的长子都收为奴隶，其余的孩子则送往奴隶孤儿院。`);
		}
		App.Events.addParagraph(node, r);

		const newSlaves = [mother]; /* rushed videocall, no dossier */

		node.append(App.UI.MultipleInspect(newSlaves, true, "generic"));
		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役母亲`, enslave, `这将花费${cashFormat(contractCost)}`));
			if (V.minimumSlaveAge <= 3 && V.cash >= (contractCost * 2)) {
				choices.push(new App.Events.Result(`接受${his}的提议`, both, `这将花费${cashFormat(2 * contractCost)}`));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {string} */
		function enslave() {
			newSlave(mother);
			cashX(forceNeg(contractCost), "slaveTransfer", mother);
			startLabor(mother);
			return `You have the needy ${girl} 立即被带到你的顶层公寓，在那里你帮忙 ${his} 被带到一张空床上接受检查的临产身体。 ${He} asks where ${his} children were taken, to which you reply somewhere they can be raised properly. They'll be taken care of and won't have to grow up on the streets, plus they were sucking the life out of ${him}. ${He}'s a little depressed at the news, but understands your reasons. You take the opportunity to give ${him} a good look over; ${he} is really dilated! 除此之外，在所有这些分娩和鸡巴之间, ${his} vagina is rather worn out, though ${he} 似乎知道该怎么用它。 ${His} 肛门也被使用过，但远没有那么多。`;
		}

		/** @returns {DocumentFragment} */
		function both() {
			const frag = new DocumentFragment();
			newSlave(mother);
			cashX(forceNeg(contractCost), "slaveTransfer", mother);
			newSlave(child);
			cashX(forceNeg(contractCost), "slaveTransfer", child);
			App.Events.addParagraph(frag, [`You have the needy ${girl} 立即被带到你的顶层公寓，在那里你帮忙 ${his} 被带到一张空床上接受检查的临产身体。 ${He} asks where ${his} other babies were taken, to which you reply somewhere they can be raised properly. They'll be taken care of and won't have to grow up on the streets, plus they were sucking the life out of ${him}. ${He}'s a little depressed at the news, but understands your reasons. You take the opportunity to give ${him} a good look over; ${he} is really dilated! 除此之外，在所有这些分娩和鸡巴之间, ${his} vagina is rather worn out, though ${he} 似乎知道该怎么用它。 ${His} 肛门也被使用过，但远没有那么多。`]);

			let r = [];
			r.push(`你转向紧紧抓着${his2}母亲那畸形肚子的孩子。${He2}的状况比${his2}母亲好些，当你看向${him2}时，${his}试图躲到自己的肚子后面。${He2}很快就会被调教成你的乖小${girl2}。`);
			if (child.preg > 0) {
				r.push(`你注意到${his2}的肚子微微隆起。可能是饿了，但仔细检查后，你发现${his2}的处女膜已经破裂。${He2}很可能一直在和${his2}的母亲一起服侍男人，而且肚子里也有喜了。`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
