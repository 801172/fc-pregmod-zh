App.Events.REBoomerang = class REBoomerang extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!getBoomerang().actor,
			() => getBoomerang().weeks > 5
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return Math.trunc(getBoomerang().weeks / 5);
	}

	execute(node) {
		const boomerang = getBoomerang();
		App.UI.StoryCaption.encyclopedia = "Enslaving People";

		if (boomerang.actor === 0 || boomerang.buyer === 0) { // purely for typing
			return node;
		}
		const slave = boomerang.actor;
		const weeks = boomerang.weeks - 1;
		const pregWeeks = boomerang.weeks - 1;
		boomerang.weeks = 0;
		const buyer = boomerang.buyer;
		boomerang.buyer = 0;

		SetBellySize(slave);
		let r = [];
		const {
			He, His,
			he, his, him, himself, girl
		} = getPronouns(slave);
		const {say} = getEnunciation(slave);

		const {
			HeA,
			heA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		const {himU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

		r.push(`你的工作因${V.assistant.name}带来的顶层公寓入口警报而中断。`);
		if (V.assistant) {
			r.push(`"${properTitle()}，" ${heA} 说，"你会想看看这个的。"`);
		} else {
			r.push(`${HeA}已将此事标记为不符合任何常规骚乱类别，并请求你的关注。`);
		}
		r.push(`${HeA}调出相关画面。一个赤裸的身体无助地蜷缩在入口处的一面墙下，通讯面板下方。那是你两周前卖给${SlaveFullName(slave)}的奴隶${weeks}。${He}正 plaintively 地看着摄像头。`);
		r.push(Spoken(slave, `“请带我回去吧，`));
		r.push(`${he}低声说道，不想引起路人的注意，也知道${his}微弱的话语会被捕捉并放大给你听。`);

		slave.collar = "none";
		slave.faceAccessory = "none";
		slave.mouthAccessory = "none";
		slave.choosesOwnClothes = 0;
		slave.clothes = "no clothing";
		slave.buttplug = "none";
		slave.vaginalAccessory = "none";
		slave.dickAccessory = "none";
		slave.chastityAnus = 0;
		slave.chastityPenis = 0;
		slave.chastityVagina = 0;
		setHealth(slave, jsRandom(-40, -25), slave.health.shortDamage + jsRandom(0, 10), slave.health.longDamage + jsRandom(0, 10), undefined, 100);

		/* ------------------ pregnancy setup start here----------------- */

		WombProgress(slave, pregWeeks, pregWeeks);/* In all cases should be done */
		WombUpdatePregVars(slave);
		if (slave.broodmother > 0) { /* Broodmother implant is assumed as removed.*/
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.counter.birthsTotal += WombBirthReady(slave, 37);
			slave.broodmother = 0;
			slave.broodmotherFetuses = 0;
			WombFlush(slave);
		} else if (WombBirthReady(slave, slave.pregData.normalBirth) > 0) { /* normal birth case, partial birthers not supported*/
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.counter.birthsTotal += WombBirthReady(slave, slave.pregData.normalBirth);
			WombFlush(slave);
		} else { /* still pregnant slave */
			slave.preg = WombMaxPreg(slave);/* most ready fetus is a base*/
			slave.pregWeek = WombMaxPreg(slave);/* most ready fetus is a base*/
		}
		SetBellySize(slave);/* In any case it's useful to do.*/

		/* ------------------ pregnancy setup end here-----------------
			r.push(`As no broodmother cases in code below, it's no need to setup every case of impregnation through new system. Backup mechanic will do it for normal pregnancies.`);
		*/

		if (slave.hStyle !== "shaved" && slave.bald !== 1) {
			if (slave.hLength < 150) {
				slave.hLength += weeks;
			}
		}
		ageSlaveWeeks(slave, weeks);

		switch (buyer) {
			case "buttbreaker":
				r.push(Spoken(slave, `"我主人唯一关心的是把我肛门强奸到我尖叫。我无法习惯。我已经变得松弛和毁坏，但他只是使用一个足够大以至于会伤害我的 dildo。"`));
				r.push(`${He}'s 侧坐在一边臀部上，不安地挪了挪身子。`);
				slave.anus = 4;
				slave.sexualFlaw = "hates anal";
				break;
			case "cow trainer":
			case "D hucow":
			case "D milky herm":
			case "factory farm":
			case "free range":
			case "pastoralist arcology":
			case "milk aficionado":
				switch (buyer) {
					case "free range":
						r.push(Spoken(slave, `"The nice free range dairy you sold me to failed, and a horrible factory farm bought everyone. It's horrible."`));
						r.push(`这`);
						break;
					case "pastoralist arcology":
						r.push(Spoken(slave, `"他们把我炫耀完后，就把我接上挤奶机，然后把我忘在了一边。"`));
						r.push(`You sold ${him} 作为奖品母牛送到一座田园主义生态建筑; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation. The`);
						break;
					case "D hucow":
						r.push(Spoken(slave, `"My new owner got bored of me as a human cow, and he was in debt, so he resold me to a dairy. A horrible dairy."`));
						r.push(`这`);
						break;
					case "cow trainer":
						r.push(Spoken(slave, `"Once the trainer was satisfied with my tits, he resold me to a dairy. A horrible dairy."`));
						r.push(`这`);
						break;
					case "D milky herm":
						r.push(Spoken(slave, `"I got resold to a dairy. A horrible dairy. They said I'm valuable because I give two kinds of milk."`));
						r.push(`这`);
						break;
					case "milk aficionado":
						r.push(Spoken(slave, `"我的新主人对我的风味奶腻了，就把我丢在挤奶机上，把我忘了。"`));
						r.push(`这`);
						break;
					default:
						r.push(`You sold ${him} to a factory farm, and the`);
				}
				r.push(`effects of living there have changed ${his} body greatly. It's surprising ${he} 竟然还能爬上这里来。`);
				r.push(Spoken(slave, `"请,"`));
				r.push(`${he} begs.`);
				r.push(Spoken(slave, `"我……我不想像余生那样被一台机器强奸。"`));
				if (hasAnyNaturalLegs(slave)) {
					r.push(`${He} shifts uncomfortably on ${his}`);
					if (!hasBothLegs(slave)) {
						r.push(`foot.`);
					} else {
						r.push(`脚。`);
					}
					r.push(`脚底是抽打母牛的好地方，因为它'痛苦难忍，不'不容易留下严重淤伤，也不会妨碍一个整天 ${his} 跪着或躺着的奴隶。`);
				}
				slave.anus = 4;
				slave.lactation = 2;
				slave.lactationDuration = 2;
				slave.lactationAdaptation = 100;
				slave.boobs = Math.clamp(slave.boobs + 2000 + 50 * random(-20, 20), 0, 50000);
				slave.boobShape = "saggy";
				if (V.seePreg !== 0) {
					if (slave.ovaries) {
						slave.preg = random(5, pregWeeks - 1);
						slave.pregType = random(2, 4);
						slave.vagina = 4;
						slave.pregWeek = slave.preg;
						SetBellySize(slave);
						discoverPregnancy(slave);
					}
				}
				if (slave.balls) {
					slave.balls = Math.clamp(slave.balls + random(1, 2), 0, 125);
					if (slave.dick) {
						slave.dick = Math.clamp(slave.dick + random(1, 2), 0, 30);
					}
				}
				slave.intelligence = Math.clamp(slave.intelligence - 50, -100, 100);
				break;
			case "preg fetishist":
			case "volume breeder":
				switch (buyer) {
					case "preg fetishist":
						r.push(Spoken(slave, `"My nice Master had a d-debt. And he had to sell me t-to a volume breeder. I was pregnant when I got there b-but they s-started o-over."`));
						r.push(`${He} swallows.`);
						break;
					default:
						r.push(`${He} 含泪讲述在类似你卖掉的那种批量繁殖场里的生活 ${him} to.`);
				}

				r.push(Spoken(slave, `"They ran an IV line into me and then put me in a cage with a male slave who raped me for a week. Then they switched me into a smaller cage and forgot about me. I can feel my belly swelling. It's horrible."`));
				slave.preg = pregWeeks - 1;
				slave.vagina = 4;
				slave.pregWeek = slave.preg;
				if (V.seeHyperPreg === 1) {
					slave.pregType = random(10, 40);
				} else {
					slave.pregType = 5;
				}
				SetBellySize(slave);
				discoverPregnancy(slave);
				break;
			case "porn studio":
				r.push(Spoken(slave, `"They're crazy. At first it was all the same, just make more smut and reap the attention, but soon they started wanting me to do more and more extreme shit."`));
				r.push(`${He} gags at the thought.`);
				r.push(Spoken(slave, `"他们轮流上我的时候，我`));
				if (canHear(slave)) {
					r.push(Spoken(slave, `overheard them talking`));
				} else if (canSee(slave)) {
					r.push(Spoken(slave, `瞥见了一些老板之间的备忘录`));
				} else {
					r.push(Spoken(slave, `摸到了他们其中一人在我皮肤上写的字`));
				}
				r.push(Spoken(slave, `... 他们说想用一种“难忘的体验”终结我的职业生涯，考虑到他们一直逼我做的事，我跑了。"`));
				r.push(`你怀疑你卖掉的那家色情工作室 ${him} to would try to spice up ${his} 用内容来吸引更多浏览量，但你从没费心去想他们会做到什么地步。`);
				slave.anus = 4;
				if (slave.vagina > -1 && slave.vagina < 4) {
					slave.vagina = 4;
				}
				actX(slave, "publicUse", 500);
				break;
			case "obsessed fan":
				r.push(Spoken(slave, `"It was really nice, at first,"`));
				r.push(`${he} sniffles,`);
				r.push(Spoken(slave, `"而且对于事情以这——这样的方式结束，我有点难过。"`));
				r.push(`You sold ${him} 给了一位铁杆粉丝，他出价相当大一笔钱，想买下 ${him}.`);
				r.push(Spoken(slave, `"He took out too big of a loan and when they came to collect, he let me loose and told me to run, run far away. I d-didn't know where else to g-go."`));
				r.push(`${He} breaks down in tears.`);
				if (V.seePreg !== 0 && canGetPregnant(slave, true, true)) {
					r.push(Spoken(slave, `"在我们相处的短短时间里，他留给了我一件礼物。.."`));
					r.push(`${He} runs a hand across ${his} 胃里。`);
					r.push(Spoken(slave, `"While I wouldn'不能说我爱过他，但我觉得因为他所做的一切，我必须保护他们安全。我能'……我甚至不敢想，要是他们把我带走，我会落到什么下场。"`));
					if (slave.mpreg === 1 && slave.anus === 0) {
						slave.anus = 1;
					} else if (slave.ovaries === 1 && slave.vagina === 0) {
						slave.vagina = 1;
					}
					slave.preg = random(5, pregWeeks - 1);
					slave.pregType = random(2, 4);
					slave.pregWeek = slave.preg;
					slave.pregSource = SID.CITIZEN;
					if (V.menstruation === 1) {
						setCycleForPregnancy(slave);
					}
					SetBellySize(slave);
					discoverPregnancy(slave, true);
				}
				break;
			case "pain fetishist":
				r.push(Spoken(slave, `"They whip me. A-actually,"`));
				r.push(`${he} sniffles,`);
				r.push(Spoken(slave, `"I'm glad when they whip me b-because e-everything else they d-do is w-worse. The only break I get i-is when I'm hurt bad and th-they have to f-fix me."`));
				r.push(`After all, you did sell ${him} 沦为一辈子受痛苦奴役的奴隶。`);
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				setHealth(slave, jsRandom(-50, -30), slave.health.shortDamage + normalRandInt(20, 4), slave.health.longDamage + normalRandInt(15, 3), undefined, 100);
				break;
			case "sadism fetishist":
				r.push(Spoken(slave, `"I-it's t-too much."`));
				r.push(`${He} shudders. You sold ${him} 给一个打算使用的施虐狂 ${him} to abuse other slaves.`);
				r.push(Spoken(slave, `"I c-can't d-do it anymore. I used to fantasize about d-doing h-horrible things, but, but, the screaming."`));
				r.push(`${He} squeezes ${his} eyes shut.`);
				r.push(Spoken(slave, `"如果我不做，我、我就会被人、被人那样对待。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				slave.fetish = "none";
				slave.fetishStrength = 0;
				break;
			case "dom fetishist":
				r.push(Spoken(slave, `"我,"`));
				r.push(`${he} mutters, and then loses ${his} 方式。`);
				r.push(Spoken(slave, `"I lost,"`));
				r.push(`${he} grates out after a while.`);
				r.push(Spoken(slave, `"I was supposed to be the Head Girl after you sold me. But a new girl came, and, and she's the Head Girl now."`));
				r.push(`${He} looks down. "It should have been me."`);
				slave.behavioralFlaw = "hates women";
				break;
			case "sub fetishist":
				r.push(Spoken(slave, `"我以为我会乐意永远做个顺从者。"`));
				r.push(`You sold ${him} 对于一位意志坚定的支配者而言，即便以自由之城的标准来看也属极端。`);
				r.push(Spoken(slave, `"But, but, I haven't, um, had a break since I left. I never talk. I never, well, I never do anything. I just obey."`));
				r.push(`${He} looks down.`);
				r.push(Spoken(slave, `"I'm going insane."`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				slave.fetish = "none";
				slave.fetishStrength = 0;
				break;
			case "supremacist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Supremacist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"他们仅仅因为其他女孩的身份，就逼我对她们做出那些事。"`));
				r.push(`${He} swallows.`);
				r.push(Spoken(slave, `"我试图不去做。然后他们惩罚了我。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "repressed";
				break;
			case "subjugationist arcology":
				r.push(Spoken(slave, `"他们用傻瓜和我进行繁殖。"`));
				r.push(`You sold ${him} to a Subjugationist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"我、我不想怀这个孩子。"`));
				slave.preg = pregWeeks - 1;
				slave.pregType = random(2, 4);
				slave.pregWeek = slave.preg;

				SetBellySize(slave);
				discoverPregnancy(slave, true);
				WombFatherRace(slave, slave.race);
				break;
			case "gender radicalist arcology":
				r.push(Spoken(slave, `"他们`));
				if (slave.balls) {
					r.push(Spoken(slave, `cut my balls off and then`));
				}
				r.push(Spoken(slave, `只、只是把我丢在走廊里任我乱走,"`));
				r.push(`${he} moans. You sold ${him} 前往性别激进主义者的生态建筑群。`);
				r.push(Spoken(slave, `"Naked, so everyone could use my ass. Please, I don'不想成为一个完整的生态建筑's bitch."`));
				slave.balls = 0;
				if (slave.dick) {
					slave.dick = Math.clamp(slave.dick - random(1, 2), 0, 30);
				}
				break;
			case "gender fundamentalist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Gender Fundamentalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"I'm, I'm, not an idiot. At least, not just because I'm a girl."`));
				slave.behavioralFlaw = "hates men";
				break;
			case "paternalist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Paternalist arcology, but ${he} explains the apparent contradiction.`);
				r.push(Spoken(slave, `"这座生态建筑有了新主人。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"I guess the nice one was weak, and, and the new one is changing things. There's cages, and spikes, and whips, and rape."`));
				r.push(`It's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				slave.behavioralFlaw = "hates men";
				break;
			case "degradationist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Degradationist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				if (slave.ovaries) {
					slave.ovaries = 0;
					WombFlush(slave);
					slave.vagina = 4;
					SetBellySize(slave);
					r.push(Spoken(slave, `"They f-fixed me, t-to '节省我阴户的维护费用，'`));
				} else if (slave.balls) {
					slave.balls = 0;
					slave.anus = 4;
					r.push(Spoken(slave, `"他们切，切掉了我的蛋，蛋蛋，为了‘让我温顺,'`));
				} else {
					slave.anus = 4;
					r.push(Spoken(slave, `"They whipped me,`));
				}
				r.push(Spoken(slave, `and then used me to satisfy labor menials. Ten an hour."`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "hates penetration";
				break;
			case "slimness enthusiast arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} 去一座宜人的纤细崇拜者弧光城，但不知怎么 ${he}'s acquired grotesque implants.`);
				r.push(Spoken(slave, `"这座生态建筑有了新主人。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"I guess the nice one was weak, and, and the new one is changing things. Sh-she l-likes t-to ruin the slim ones."`));
				r.push(`It's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				slave.boobsImplant = 200 * random(2, 4);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				}
				slave.buttImplant = random(2, 4);
				slave.butt = Math.clamp(slave.butt + slave.buttImplant, 0, 20);
				slave.buttImplantType = "normal";
				slave.lipsImplant = 10 * random(1, 3);
				slave.lips = Math.clamp(slave.lips + slave.lipsImplant, 0, 100);
				break;
			case "asset expansionist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to an Asset Expansionist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				if (slave.hips > 0) {
					slave.butt = Math.clamp(slave.butt + random(2, 4), 0, 20);
					r.push(Spoken(slave, `"They said, since I'我臀部宽大，我'd be a 'buttslave'."`));
					r.push(`The meaning is obvious; ${his} ass has grown unbelievably.`);
				} else {
					slave.boobs = Math.clamp(slave.boobs + 50 * random(20, 40), 0, 50000);
					r.push(Spoken(slave, `"他们说会从我的胸部开始。"`));
					r.push(`It's true; they've grown unbelievably.`);
				}
				r.push(`${He} shivers.`);
				r.push(Spoken(slave, `"The side effects are terrible. I can't sleep. I can barely eat. They had to feed me with a tube."`));
				slave.behavioralFlaw = "anorexic";
				break;
			case "transformation fetishist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Transformation Fetishist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"They were giving me new boob implants every two weeks. I ran away before another set. I c-couldn't take any more s-surgery."`));
				slave.boobsImplant = 200 * random(9, 12);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				}
				break;
			case "physical idealist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Physical Idealist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"它本该被称为类固醇爱好者的生态建筑。"`));
				r.push(`${He} shivers.`);
				r.push(Spoken(slave, `"副作用太可怕了。我睡不着。几乎吃不下东西。他们只好用管子给我喂食。"`));
				slave.muscles = 100;
				slave.weight = random(-85, -75);
				slave.behavioralFlaw = "anorexic";
				break;
			case "chattel religionist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Chattel Religionist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"There were, um, cults there, along with the Faith. They were going to devote me to something called She Who Thirsts. Nobody ever hears of girls after that."`));
				slave.behavioralFlaw = "devout";
				slave.sexualFlaw = "crude";
				break;
			case "roman revivalist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Roman Revivalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"我不得不杀了一个女孩，"`));
				r.push(`${he} adds in a small voice.`);
				r.push(Spoken(slave, `"In the arena."`));
				r.push(`Then, even more quietly:`);
				r.push(Spoken(slave, `"我不得不杀掉，呃，姑娘们。我、我做不到。以前做不到。不能再这样了。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "crude";
				slave.skill.combat = Math.max(slave.skill.combat, 50);
				break;
			case "neoimperialist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to a Neo-Imperialist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"My new owner died, and his wicked son inherited us. He's the cruelest master I've ever seen, and he scourges his harem for fun."`));
				r.push(`${He} 转过身来给你看……上大片大片的伤疤和未愈合的伤口 ${his} back and buttocks.`);
				App.Medicine.Modification.addScar(slave, "back", "whip", 2);
				App.Medicine.Modification.addScar(slave, "butt", "whip", 2);
				healthDamage(slave, 20);
				break;
			case "aztec revivalist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to an Aztec Revivalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"他们告诉我，要用鲜血喂养太阳。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"我，他们，呃，对数百个女孩做了那种事。我不得不帮忙。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				break;
			case "egyptian revivalist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} to an Egyptian Revivalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"My new owner was old, and he was really into some of the tomb stuff. If he died, I'd have been buried with him."`));
				break;
			case "body purist arcology":
				r.push(Spoken(slave, `"It was horrible."`));
				r.push(`You sold ${him} 来到一个宜人的身体纯净派生态建筑，但不知怎的 ${he}'s acquired grotesque implants.`);
				r.push(Spoken(slave, `"这座生态建筑有了新主人。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"I guess the nice one was weak, and, and the new one is changing things. Sh-she l-likes t-to ruin the pure ones."`));
				r.push(`It's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				slave.boobsImplant = 200 * random(2, 4);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				}
				slave.buttImplant = random(2, 4);
				slave.butt = Math.clamp(slave.butt + slave.buttImplant, 0, 20);
				slave.buttImplantType = "normal";
				slave.lipsImplant = 10 * random(1, 3);
				slave.lips = Math.clamp(slave.lips + slave.lipsImplant, 0, 100);
				break;
			case "D milf staffing":
			case "trainer staffing":
				r.push(Spoken(slave, `"I'm a good slave trainer, just like you sold me to be. Too good."`));
				r.push(`${His} eyes look hollow.`);
				r.push(Spoken(slave, `"我搞不定我对这些家伙做的事 ${girlU}s out of my head. Every young ${girlU} I meet, I get to know ${himU} and understand ${himU}. And then I break ${himU} down and turn ${himU} 变成一个没脑子的小性爱玩偶。"`));
				r.push(`${He} swallows.`);
				r.push(Spoken(slave, `"I can't. Not anymore."`));
				slave.fetish = "dom";
				slave.fetishStrength = 100;
				slave.behavioralFlaw = "arrogant";
				slave.sexualFlaw = "crude";
				break;
			case "teaching trainer":
				r.push(Spoken(slave, `"I'm just a mannequin now,"`));
				r.push(`${he} ${say}s hollowly. ${His} buyer planned to use ${him} as a teaching tool.`);
				r.push(Spoken(slave, `"There's nothing. No joy, no fun. Just the same thing, over, and over. Inside me."`));
				slave.fetish = "submissive";
				slave.fetishStrength = 100;
				slave.behavioralFlaw = "bitchy";
				slave.sexualFlaw = "apathetic";
				break;
			case "implanting trainer":
				r.push(Spoken(slave, `"我、我不想再被切、切了,"`));
				r.push(`${he} ${say}s hollowly. ${His} buyer planned to use ${him} 作为外科教学工具。`);
				r.push(Spoken(slave, `"E-every time I'm healed, they implant me again. B-bigger."`));
				slave.boobsImplant = 200 * random(8, 12);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "advanced fillable";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				}
				slave.buttImplant = random(2, 4);
				slave.butt = Math.clamp(slave.butt + slave.buttImplant, 0, 20);
				slave.buttImplantType = "normal";
				slave.lipsImplant = 10 * random(1, 3);
				slave.lips = Math.clamp(slave.lips + slave.lipsImplant, 0, 100);
				break;
			case "purifying trainer":
				r.push(Spoken(slave, `"这跟我想的、我想的不一样,"`));
				r.push(`${he} ${say}s.`);
				r.push(Spoken(slave, `"The trainer you sold me to took out my implants. B-but then they said my boobs had to be rebuilt, only with drugs this time."`));
				r.push(`${He} shivers.`);
				r.push(Spoken(slave, `"The side effects are terrible. I can't sleep. I can barely eat. They had to feed me with a tube."`));
				if (slave.boobShape === "spherical") {
					slave.boobShape = "saggy";
				}
				if (slave.nipples === "flat") {
					slave.nipples = "cute";
				}
				slave.boobs -= slave.boobsImplant;
				slave.boobsImplant = 0;
				slave.boobsImplantType = "none";
				slave.butt -= slave.buttImplant;
				slave.buttImplant = 0;
				slave.buttImplantType = "none";
				slave.lips -= slave.lipsImplant;
				slave.lipsImplant = 0;
				slave.boobs = Math.clamp(slave.boobs + 50 * random(20, 40), 0, 50000);
				break;
			case "D startled the witch":
				r.push(`You sold ${him} to a buyer interested in ${him} because of ${his} 尖牙，以及其他一些东西。`);
				r.push(Spoken(slave, `"It was horrible,"`));
				r.push(`${he} whispers. Then ${he} 塞口物，干呕，并轻微呕吐。 ${He} wipes ${his} mouth with the back of ${his} hand, staring upward vacantly.`);
				r.push(Spoken(slave, `"Horrible."`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "crude";
				break;
			case "vampire clan":
				r.push(`You sold ${him} to a buyer interested in ${him} because of ${his} fangs, among other things.`);
				r.push(Spoken(slave, `"It was horrible,"`));
				r.push(`${he} whispers. Then ${he} 塞口物，干呕，并轻微呕吐。 ${He} wipes ${his} mouth with the back of ${his} hand, staring upward vacantly.`);
				r.push(Spoken(slave, `"Horrible."`));
				slave.behavioralFlaw = "odd";
				slave.weight = Math.clamp(slave.weight - 75, -100, 200);
				break;
			case "slimming trainer":
				r.push(Spoken(slave, `"太可怕了。"`));
				r.push(`You sold ${him} 卖给了专精于让奴隶瘦身的训练师，而且看起来他们似乎做得太过头了。 ${He}'s emaciated.`);
				r.push(Spoken(slave, `"我总、总是很饿，而当我表、表现不完美时，就完、完全吃不上东西。"`));
				slave.boobs = Math.clamp(slave.boobs - 50 * random(5, 10), 0, 50000);
				slave.butt = Math.clamp(slave.butt - random(1, 2), 0, 20);
				slave.waist = Math.clamp(slave.waist - random(20, 50), -100, 100);
				slave.weight = -100;
				break;
			case "broadening trainer":
			case "D cannibal":
			case "hedonistic decadence arcology":
				switch (buyer) {
					case "D cannibal":
						r.push(Spoken(slave, `"我——我的新主人要——要对我做很可怕的事。他——他把我关在一个小笼子里，喂——喂我吃东西，我必须一动不动地吃，否则肉就会坏掉。"`));
						r.push(`You did sell ${him} 卖给了一位广传是食人族的公民。 ${He} whispers,`);
						r.push(Spoken(slave, `"I'm going to die."`));
						break;
					case "hedonistic decadence arcology":
						r.push(`You sold ${him} to a Hedonistic arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
						r.push(Spoken(slave, `"太可怕了。"`));
						r.push(`You sold ${him} 到一座热衷于把奴隶养肥的生态建筑，而且他们似乎走得太远、太快了。 ${He}'s bloated, and ${his} stomach is distended.`);
						r.push(Spoken(slave, `"T-they beat me if I ever stopped eating, and they fed my butt too. I'我既恶心又丑陋。即使他们骑在我身上，他们也'还会把食物硬塞进我的喉咙里。"`));
						break;
					default:
						r.push(Spoken(slave, `"太可怕了。"`));
						r.push(`You sold ${him} 到一位专门把奴隶养肥的训练师那里，而且他们似乎做得太过火了。 ${He}'s bloated, and ${his} stomach is distended.`);
						r.push(Spoken(slave, `"他——他们只要我一停下吃东西就打我，还往我的屁股里灌东西。我又恶心又丑。"`));
				}
				slave.boobs = Math.clamp(slave.boobs + 50 * random(5, 10), 0, 50000);
				slave.butt = Math.clamp(slave.butt + random(1, 2), 0, 20);
				slave.waist = Math.clamp(slave.waist - random(20, 50), -100, 100);
				slave.weight = Math.clamp(slave.weight + random(50, 100), -100, 200);
				break;
			case "clipping trainer":
				r.push(Spoken(slave, `"我所做的就是舔舐阴茎并被人从后面插入。"`));
				r.push(`You sold ${him} 到一位专门修剪并改良过于男性化奴隶的训练师那里，而且 ${he}'确实更有女人味了，尽管痛苦不堪。`);
				r.push(Spoken(slave, `"They're going to sell me to a bitch brothel soon, I know it. Please, nobody'甚至没对我说过除了 '好几周都没再说“吸我的鸡巴”或“弯下腰，婊子”了。"`));
				slave.boobsImplant = 200 * random(2, 4);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
				}
				slave.buttImplant = random(1, 2);
				slave.butt = Math.clamp(slave.butt + slave.buttImplant, 0, 20);
				slave.buttImplantType = "normal";
				slave.lipsImplant = 10 * random(1, 2);
				slave.lips = Math.clamp(slave.lips + slave.lipsImplant, 0, 100);
				slave.waist = Math.clamp(slave.waist + random(20, 50), -100, 100);
				slave.balls = 0;
				slave.scrotum = 0;
				slave.dick = Math.clamp(slave.dick - random(1, 2), 0, 30);
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "hates anal";
				if (slave.faceShape === "masculine") {
					slave.faceShape = "androgynous";
				}
				break;
			case "reassignment trainer":
				r.push(Spoken(slave, `"I m-miss my dick."`));
				r.push(`You sold ${him} 交给一位专攻性别重置的训练师，而且 ${he}'确实更有女人味了，尽管痛苦不堪。`);
				r.push(Spoken(slave, `"求、求你了，就算你不肯修、修好我，也请把我带回去吧。我、我可以当性奴，我只是不想当女人。"`));
				slave.boobsImplant = 200 * random(2, 4);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				slave.buttImplant = random(1, 2);
				slave.butt = Math.clamp(slave.butt + slave.buttImplant, 0, 20);
				slave.buttImplantType = "normal";
				slave.lipsImplant = 10 * random(1, 2);
				slave.lips = Math.clamp(slave.lips + slave.lipsImplant, 0, 100);
				slave.waist = Math.clamp(slave.waist + random(20, 50), -100, 100);
				slave.balls = 0;
				slave.scrotum = 0;
				slave.dick = 0;
				slave.vagina = 3;
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "hates penetration";
				if (slave.faceShape === "masculine") {
					slave.faceShape = "androgynous";
				}
				break;
			case "arcade":
				r.push(Spoken(slave, `"要么带我回去，要么杀了我，"`));
				r.push(`${he} ${say}s. You sold ${him} to an arcade, and it's surprising ${he} 竟然还能爬上这里来。`);
				r.push(Spoken(slave, `"请,"`));
				r.push(`${he} begs.`);
				r.push(Spoken(slave, `"I will do literally anything. I c-can feel myself going c-crazy. I'd rather die."`));
				slave.anus = 4;
				if (slave.vagina !== -1) {
					slave.vagina = 4;
				}
				slave.intelligence = Math.clamp(slave.intelligence - 50, -100, 100);
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				break;
			case "harvester":
				r.push(Spoken(slave, `"我'我只是被关在围栏里，除非他们're d-doing surgery on me."`));
				r.push(`It's not surprising; you did sell ${him} to an organ farm. What's unexpected is that ${he}'s still alive. They must be removing the less essential parts gradually.`);
				r.push(Spoken(slave, `"I'm going to die,"`));
				r.push(`${he} ${say}s hollowly.`);
				r.push(Spoken(slave, `"下次手术，我就醒不过来了。"`));
				slave.balls = 0;
				slave.prostate = 0;
				slave.ovaries = 0;
				slave.preg = -2;
				WombFlush(slave);
				SetBellySize(slave);
				if (V.seeExtreme === 1) {
					if (hasBothNaturalEyes(slave)) {
						eyeSurgery(slave, "left", "remove");
					}
					if (hasBothNaturalArms(slave)) {
						removeLimbs(slave, "right arm");
					}
				}
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "crude";
				break;
			case "D butt bury":
				r.push(Spoken(slave, `"我那善良又喜欢屁股的主人不得不把我卖了，买下我的妓院用我的屁股来做广告。"`));
				r.push(`${He} shifts uncomfortably. "I can barely feel my anus."`);
				slave.anus = 4;
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "hates anal";
				break;
			case "D shorty breeder":
				r.push(Spoken(slave, `"我那善良的主人不得不把我卖了，买下我的妓院弄掉了他的，呃，他们弄掉了我怀的孩子，现在我只是个矮小的婊子。"`));
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "crude";
				break;
			case "fuckdoll":
				r.push(`${His} appearance is surprising; you sold ${him} 卖给了一个打算把 ${him} 塞进性爱玩偶套装，从而将 ${him} into a living sex toy. Apparently they decided to extract a bit of fun out of ${him} 首先。`);
				r.push(Spoken(slave, `"自从你把我卖掉后，我就一-一直被锁在他们的浴-浴室里," ${he} ${say}s hollowly.`));
				r.push(Spoken(slave, `"他-他们开-开始对我感到厌倦了。"`));
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "hates penetration";
				break;
			case "stuffer chef":
				r.push(Spoken(slave, `"They finished."`));
				r.push(`${His} appearance is not that surprising; you sold ${him} to a chef who enjoyed stuffing ${his} face till ${he} was bloated. Apparently he sold ${him} off after ${he} 胖得连他的填充物都显不出来了。`);
				r.push(Spoken(slave, `"他把我的肚子撑得太大了，等我胖到连他的盛宴也看不出差别时，他就把我甩了。" ${He}`));
				if (hasAnyArms(slave)) {
					r.push(`lowers ${his} ${hasBothArms(slave) ? "arms" : "arm"},`);
				} else {
					r.push(`straightens ${his} back,`);
				}
				r.push(`allowing ${his} 怪异地耷拉着的肚子自由垂着。`);
				r.push(Spoken(slave, `"I'm gross. I'm fat, saggy, and gross."`));
				slave.boobs = Math.clamp(slave.boobs + 50 * random(5, 10), 0, 50000);
				slave.butt = Math.clamp(slave.butt + random(1, 2), 0, 20);
				slave.waist = Math.clamp(slave.waist - random(20, 50), -100, 100);
				slave.weight = Math.clamp(slave.weight + random(50, 100), -100, 200);
				slave.bellySag = 80;
				slave.behavioralFlaw = "anorexic";
				break;
			case "concert hall":
				r.push(`You sold ${him} 去当地的一个音乐会场地，帮忙缓解舞台工作人员的压力。`);
				r.push(Spoken(slave, `"All of the roadies, from out of town, from other arcologies, treat like some sort of punching bag, or, or like a side of meat. I just can't go b-back there, anymore."`));
				if (slave.vagina > -1) {
					slave.vagina = 3;
				}
				slave.anus = 3;
				if (V.seePreg !== 0) {
					if (slave.ovaries) {
						slave.preg = random(5, pregWeeks - 1);
						slave.pregType = random(1, 2);
						slave.pregSource = either(SID.CITIZEN, SID.GENERIC);
						slave.pregWeek = slave.preg;
						SetBellySize(slave);
						discoverPregnancy(slave);
					}
				}
				break;
			case "etiquette coach":
				r.push(Spoken(slave, `"我被卖去的那位礼仪培-培训师确实是个很出色的老师,"`));
				r.push(`${he} ${say}s with a grimace,`);
				r.push(Spoken(slave, `"不-不过，坦率地说，我发现他在教育方法上有些相当老-老派的观点。"`));
				r.push(`You look ${him} over; ${he} has numerous caning marks all over ${his} 身体，而且看起来像是被饿过。`);
				slave.weight = random(-80, -70);
				setHealth(slave, jsRandom(-60, -40), slave.health.shortDamage + normalRandInt(10, 3), slave.health.longDamage + normalRandInt(10, 3), undefined, 100);
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = either("idealistic", "repressed", "self hating", "shamefast");
				break;
			case "sex double":
				slave.vagina = 3;
				slave.anus = 3;
				if (V.seePreg !== 0 && isFertile(slave, true)) {
					slave.preg = random(5, pregWeeks - 1);
					slave.pregType = 1;
					slave.pregSource = SID.GENERIC;
					slave.pregWeek = slave.preg;
					SetBellySize(slave);
					discoverPregnancy(slave);
				}
				r.push(`You sold ${him} 到一家电影制片厂给一位著名女演员当替身，在那里 ${he} was used for a sex scene.`);
				r.push(Spoken(slave, `"They didn't stop after the shoot. They just kept fucking me and fucking me until they just tossed me aside, since that bitch`));
				if (slave.pregKnown === 1) {
					r.push(`'isn't a bloated whore like you'. Like I even had a choice in getting pregnant."`);
				} else {
					r.push(`'isn'成为像你这样被吹爆的妓女'."`);
				}

				break;
			case "monster movie":
				r.push(`You sold ${him} 到一家电影制片厂给一位著名女演员当替身，在那里 ${he} 为结局装上了巨大的假孕肚。`);
				r.push(Spoken(slave, `"It's too big... Can't breathe right... Was going to be sold... Since I was a disposable prop... I'd rather be your prop."`));
				r.push(`${He} 又喘着粗气贴回从那鼓胀而出的坚实肉块上 ${his} middle.`);
				healthDamage(slave, random(60, 70));
				if (V.seeHyperPreg !== 1) {
					slave.bellyImplant = 120000;
					slave.belly = 120000;
				} else {
					slave.bellyImplant = 300000;
					slave.belly = 300000;
				}
				break;
			case "sniper spotter":
				r.push(`You sold ${him} 给一名雇佣兵狙击手当观察员。`);
				r.push(Spoken(slave, `"When the job was done, he just left me behind, in the middle of a war zone. He said it was cheaper to hire a new slave spotter than to get both of us to safety."`));
				r.push(`${He} looks emaciated; it's nothing short of a miracle ${he} was able to find ${his} way back to your arcology.`);
				slave.weight = random(-85, -80);
				setHealth(slave, jsRandom(-50, -45), slave.health.shortDamage + normalRandInt(10, 3), slave.health.longDamage + normalRandInt(10, 3), undefined, 100);
				break;
			default:
				switch (buyer) {
					case "housekeeper":
						r.push(Spoken(slave, `"我善良的主人去世了，他的继承人把我卖了`));
						break;
					case "nice brothel":
						r.push(Spoken(slave, `"你把我卖去的那家不错的妓院倒闭了，他们的 ${girl}s went`));
						break;
					case "virgin trader":
						r.push(Spoken(slave, `"我再也装不成处女之后，他们就把我卖了`));
						break;
					case "D virgin asspussy":
						r.push(Spoken(slave, `"My new owner loved my asspussy because my front hole was virgin. B-but i-it got b-broken by accid-dent, I swear, and then he sold me`));
						break;
					default:
						r.push(Spoken(slave, `"Please. I've been resold`));
				}
				r.push(`to a sh-shitty brothel on the lower levels. It's h-horrible there. I live in a tiny little room, and the only people I ever`);
				if (canSee(slave)) {
					r.push(`see`);
				} else {
					r.push(`meet`);
				}
				r.push(`just fuck me and leave. N-nobody ever t-talks to me. And they beat me."`);
				if (hasAnyNaturalLegs(slave)) {
					r.push(`${He} shifts uncomfortably on ${his}`);
					if (!hasBothLegs(slave)) {
						r.push(`foot.`);
					} else {
						r.push(`脚。`);
					}
					r.push(`脚底是打妓女很方便的地方，因为那'痛苦难忍，不'不容易留下严重淤伤，也不会妨碍一个整天 ${his} 跪着或躺着的奴隶。`);
				}
				slave.anus = 3;
				if (slave.vagina > -1) {
					slave.vagina = 3;
				}
				slave.sexualFlaw = either("hates anal", "hates oral", "hates penetration");
		}

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`It isn't obvious how ${he} managed to escape, though no doubt you could review the arcology surveillance logs and find out. For right now, though, the question is what to do with ${him}.`);
		if (slave.trust > 95) {
			r.push(Spoken(slave, `"请,"`));
			r.push(`${he} 抽泣着，终于崩溃了。`);
			r.push(Spoken(slave, `"我、我以为我、我是个好${girl}。带、带我回去，我就假、假装从没离开过。你让我做什么都行。我会崇拜你走过的每一寸地面。求你了。"`));
			slave.devotion = 100;
		} else if (slave.intelligence + slave.intelligenceImplant < -15) {
			r.push(Spoken(slave, `"请,"`));
			r.push(`${he} 抽泣着，终于崩溃了。`);
			r.push(Spoken(slave, `"我、我不知道还能去哪儿。"`));
			r.push(`That much you believe; ${he}'s an idiot.`);
		} else {
			r.push(Spoken(slave, `"I know I'll be caught,"`));
			r.push(`${he} 抽泣着，终于崩溃了。`);
			r.push(Spoken(slave, `"I know you'd f-find me. So I came here. Please."`));
			r.push(`${He}'s right about that much. This is literally the only chance ${he} has of getting away from ${his} current owners.`);
		}

		const contractCost = 5000;
		const cost = slaveCost(slave) - contractCost;

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];
		choices.push(new App.Events.Result(`Return ${him}`, returnSlave));
		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Obfuscate ${his} appearance and re-enslave ${him}`, reSlave, `This will cost ${cashFormat(contractCost)}.`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `This will bring in ${cashFormat(cost)}.`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}.`));
		}

		App.Events.addResponses(node, choices);

		function returnSlave() {
			const frag = new DocumentFragment();
			let r = [];
			repX(Math.trunc(cost / 2), "event", slave);
			r.push(`${slave.slaveName} keeps waiting, but the doors to the penthouse never open. When ${his} 几分钟后，所有者赶来收取 ${him}, ${he} 哭得更厉害了，但没有反抗。 ${His} 被制服时，那哭声带着一种彻底绝望的奇特意味 ${him} and drag ${him} off. A few minutes after that, you receive a businesslike note <span class="green">expressing gratitude</span> 感谢你对此事的协助。`);
			boomerang.stats = {};
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function reSlave() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			if (boomerang.stats.PCpregSource > 0 && V.PC.preg > 0 && V.PC.pregSource === SID.GENERIC) {
				V.PC.pregSource = slave.ID;
			}
			if (boomerang.stats.PCmother > 0) {
				V.PC.mother = slave.ID;
			}
			if (boomerang.stats.PCfather > 0) {
				V.PC.father = slave.ID;
			}
			for (const s of getSlaves().values()) {
				if (boomerang.stats.boomerangMother.includes(s.ID)) {
					s.mother = slave.ID;
				}
				if (boomerang.stats.boomerangFather.includes(s.ID)) {
					s.father = slave.ID;
				}
				if (boomerang.stats.boomerangPregSources.includes(s.ID) && s.preg > 0 && s.pregSource === SID.GENERIC) {
					s.pregSource = slave.ID;
				}
				WombChangeID(s, boomerang.stats.missingParentTag, slave.ID);
			}
			if (V.incubator.capacity > 0) {
				for (let tank of getTankSlaves().values()) {
					if (boomerang.stats.boomerangMotherTank.includes(tank.ID)) {
						tank.mother = slave.ID;
					}
					if (boomerang.stats.boomerangFatherTank.includes(tank.ID)) {
						tank.father = slave.ID;
					}
				}
			}
			if (V.nursery > 0) {
				for (let crib of getInfants().values()) {
					if (boomerang.stats.boomerangMotherTank.includes(crib.ID)) {
						crib.mother = slave.ID;
					}
					if (boomerang.stats.boomerangFatherTank.includes(crib.ID)) {
						crib.father = slave.ID;
					}
				}
			}
			if (boomerang.stats.boomerangRelationship > 0) {
				const boomerangRelationship = getSlave(boomerang.stats.boomerangRelationship);
				if (boomerangRelationship) {
					boomerangRelationship.relationship = slave.relationship;
					boomerangRelationship.relationshipTarget = slave.ID;
				} else {
					slave.relationship = 0;
					slave.relationshipTarget = 0;
				}
			}
			if (boomerang.stats.boomerangRivalry > 0) {
				const boomerangRivalry = getSlave(boomerang.stats.boomerangRivalry);
				if (boomerangRivalry) {
					boomerangRivalry.rivalry = slave.rivalry;
					boomerangRivalry.rivalryTarget = slave.ID;
				} else {
					slave.rivalry = 0;
					slave.rivalryTarget = 0;
				}
			}
			if (boomerang.stats.boomerangBody > 0) {
				const boomerangBody = getSlave(boomerang.stats.boomerangBody);
				if (boomerangBody) {
					boomerangBody.origBodyOwnerID = slave.ID;
				}
			}
			boomerang.stats = {};
			r.push(`The penthouse opens, and ${slave.slaveName} stumbles inside, sobbing ${his} thanks. ${He}'s立即被送去自动手术室做一些快速的美容手术，与此同时，你和${V.assistant.name}则完成必要的工作，伪造弧光城记录并掩盖${his}的出身。即便如此，在一段时间内让${him}避开公开任务大概仍是明智之举。转眼之间，${he}'s站在你的桌前，就像其他任何新奴隶一样。 ${He} waits obediently, knowing that it's in ${his} 最好还是不要提及任何异常之事。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`The penthouse opens, and ${slave.slaveName} stumbles inside, sobbing ${his} thanks. ${He}'s 立即被送往自动手术室做些快速整容手术，而你与 ${V.assistant.name} 做必要的工作伪造穹顶城市的记录并掩盖 ${his} origins. Before ${he}'甚至还没从麻醉中醒来，${he}'s bundled off into one of the hundreds of slave shipments that move between arcologies every day. This time ${he}'会被卖到足够远的地方，无论${he}多么擅长逃跑，你都不会't be seeing any more of ${him}. ${He} can whine elsewhere.`);
			boomerang.stats = {};
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
