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
		App.UI.StoryCaption.encyclopedia = "奴役他人";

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
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		const {himU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

		r.push(`你的工作因${V.assistant.name}带来的顶层公寓入口警报而中断。`);
		if (V.assistant) {
			r.push(`"${properTitle()}，" ${heA} 说，"你会想看看这个的。"`);
		} else {
			r.push(`${HeA}已将此事标记为不符合任何常规骚乱类别，并请求你的关注。`);
		}
		r.push(`${HeA}调出相关画面。一个赤裸的身体无助地蜷缩在入口处的一面墙下，通讯面板下方。那是你两周前卖给${SlaveFullName(slave)}的奴隶${weeks}。${He}正哀求地望着摄像头。`);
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
			r.push(`由于下面的代码中没有育母案例，无需通过新系统设置每一种受孕情况。备用机制会处理正常的怀孕。`);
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
			case "D hucow":
			case "factory farm":
			case "free range":
			case "pastoralist arcology":
			case "milk aficionado":
				switch (buyer) {
					case "free range":
						r.push(Spoken(slave, `"你卖给我的那个不错的自由放养乳制品企业倒闭了，一个可怕的工厂农场买下了所有人。这太糟糕了。"`));
						r.push(`这`);
						break;
					case "pastoralist arcology":
						r.push(Spoken(slave, `"他们把我炫耀完后，就把我接上挤奶机，然后把我忘在了一边。"`));
						r.push(`你将${him}作为奖品母牛送到了一座田园主义生态建筑；令人难以置信的是，${he}竟然设法回到了这里。${He}一定毫不犹豫地卖掉了并交易了${himself}。The`);
						break;
					case "D hucow":
						r.push(Spoken(slave, `"我的新主人对我这个人类奶牛感到厌倦了，而且他欠了债，所以他把我重新卖给了一个乳制品企业。一个可怕的乳制品企业。"`));
						r.push(`这`);
						break;
					case "cow trainer":
						r.push(Spoken(slave, `"一旦训练师对我的胸部满意了，他就把我重新卖给了一个乳制品企业。一个可怕的乳制品企业。"`));
						r.push(`这`);
						break;
					case "D hucow":
						r.push(Spoken(slave, `"我被重新卖给了一个乳制品企业。一个可怕的乳制品企业。他们说我很值钱，因为我能产出两种乳制品。"`));
						r.push(`这`);
						break;
					case "milk aficionado":
						r.push(Spoken(slave, `"我的新主人对我的风味奶腻了，就把我丢在挤奶机上，把我忘了。"`));
						r.push(`这`);
						break;
					default:
						r.push(`你把 ${him} 卖给了工厂化农场，而`);
				}
				r.push(`居住在那里所产生的影响极大地改变了${his}的身体。令人惊讶的是，${he}竟然还能爬到这里来。`);
				r.push(Spoken(slave, `"请,"`));
				r.push(`${he}恳求。`);
				r.push(Spoken(slave, `"我……我不想像余生那样被一台机器强奸。"`));
				if (hasAnyNaturalLegs(slave)) {
					r.push(`${He} 在 ${his} 上不自在地挪动`);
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
			case "D hucow":
				switch (buyer) {
					case "preg fetishist":
						r.push(Spoken(slave, `"我的好主人欠了债。他不得不把我卖给一个繁殖商。我到那里的时候已经怀孕了，但他们开始把我关起来进行繁殖。"`));
						r.push(`${He} 吞咽了一下。`);
						break;
					default:
						r.push(`${He} 含泪讲述在类似你卖掉的那种批量繁殖场里的生活 ${him} to.`);
				}

				r.push(Spoken(slave, `"他们给我打了一针，然后把我关在一个笼子里，和一个男奴隶关在一起，他整整折磨了我一周。之后他们把我换到一个更小的笼子里，就把我忘了。我能感觉到我的肚子在变大。这太可怕了。"`));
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
				r.push(Spoken(slave, `"他们疯了。一开始都差不多，只是制造更多色情内容，获取关注，但很快他们就开始让我做越来越极端的事情。"`));
				r.push(`${He} 对此感到作呕。`);
				r.push(Spoken(slave, `"他们轮流上我的时候，我`));
				if (canHear(slave)) {
					r.push(Spoken(slave, `听到他们在谈论`));
				} else if (canSee(slave)) {
					r.push(Spoken(slave, `瞥见了一些老板之间的备忘录`));
				} else {
					r.push(Spoken(slave, `摸到了他们其中一人在我皮肤上写的字`));
				}
				r.push(Spoken(slave, `... 他们说想用一种“难忘的体验”终结我的职业生涯，考虑到他们一直逼我做的事，我跑了。"`));
				r.push(`你怀疑你卖掉的那家色情工作室${him}会试图用内容来提升${his}的吸引力，从而获得更多的浏览量，但你从未费心去想他们会做到什么地步。`);
				slave.anus = 4;
				if (slave.vagina > -1 && slave.vagina < 4) {
					slave.vagina = 4;
				}
				actX(slave, "publicUse", 500);
				break;
			case "obsessed fan":
				r.push(Spoken(slave, `"一开始真的很不错，"`));
				r.push(`${he} 咳嗽了一声，`);
				r.push(Spoken(slave, `"而且对于事情以这——这样的方式结束，我有点难过。"`));
				r.push(`你将${him}卖给了一个铁杆粉丝，他出价非常高，想要买下${him}。`);
				r.push(Spoken(slave, `"他借了太多钱，当他们来收债时，他把我放了，让我逃走，逃得远远的。我不知道还能去哪儿。"`));
				r.push(`${He} 哭泣不止。`);
				if (V.seePreg !== 0 && canGetPregnant(slave, true, true)) {
					r.push(Spoken(slave, `"在我们相处的短短时间里，他留给了我一件礼物。.."`));
					r.push(`${He}用手抚摸过${his} 胃里。`);
					r.push(Spoken(slave, `"虽然我不能说我爱过他，但我觉得因为他所做的一切，我必须保护他们安全。我……我甚至不敢想，要是他们把我带走，我会落到什么下场。"`));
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
				r.push(Spoken(slave, `"他们鞭打我。其、其实，"`));
				r.push(`${he} sniffles,`);
				r.push(Spoken(slave, `"我很高兴他们鞭打我，因、因为其他一切他们做的是更糟的事。我唯一能休息的时候就是我受伤严重，他们不得不修理我的时候。"`));
				r.push(`毕竟，你确实卖了 ${him} 沦为一辈子受痛苦奴役的奴隶。`);
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				setHealth(slave, jsRandom(-50, -30), slave.health.shortDamage + normalRandInt(20, 4), slave.health.longDamage + normalRandInt(15, 3), undefined, 100);
				break;
			case "sadism fetishist":
				r.push(Spoken(slave, `"我、我受不了了。"`));
				r.push(`${He} 发抖。你卖了 ${him} 给一个打算使用的施虐狂 ${him} 以虐待其他奴隶。`);
				r.push(Spoken(slave, `"我、我不能再继续了。我以前幻想过做可怕的事，但、但是那些尖叫。"`));
				r.push(`${He} 挤紧了 ${his} 的眼睛。`);
				r.push(Spoken(slave, `"如果我不做，我、我就会被人、被人那样对待。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				slave.fetish = "none";
				slave.fetishStrength = 0;
				break;
			case "dom fetishist":
				r.push(Spoken(slave, `"我,"`));
				r.push(`${he} 喃喃自语，然后失去了 ${his} 方式。`);
				r.push(Spoken(slave, `"I lost,"`));
				r.push(`${he} 一段时间后会失效。`);
				r.push(Spoken(slave, `"我本应该在你卖掉我之后成为头女孩。但一个新女孩来了，而、而现在她成了头女孩。"`));
				r.push(`${He}低头看着地面。"应该是我。"`);
				slave.behavioralFlaw = "hates women";
				break;
			case "sub fetishist":
				r.push(Spoken(slave, `"我以为我会乐意永远做个顺从者。"`));
				r.push(`你出售了 ${him} 对于一位意志坚定的支配者而言，即便以自由之城的标准来看也属极端。`);
				r.push(Spoken(slave, `"但是，但是，我离开之后一直都没，嗯，休息过。我从不说话。我从不，嗯，我什么也不做。我只是服从。"`));
				r.push(`${He}低头看着地面。`);
				r.push(Spoken(slave, `"我快要疯了。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				slave.fetish = "none";
				slave.fetishStrength = 0;
				break;
			case "supremacist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`你卖了 ${him} to a Supremacist arcology; it's nothing short of incredible that ${he} 设法回到了这里。 ${He} 必须已经卖掉了并交易了 ${himself}毫不犹豫地。`);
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
					r.push(Spoken(slave, `割掉我的蛋蛋，然后`));
				}
				r.push(Spoken(slave, `只、只是把我丢在走廊里任我乱走,"`));
				r.push(`${he} 咽咽呜咽。你将 ${him} 前往性别激进主义者的生态建筑群。`);
				r.push(Spoken(slave, `"赤裸裸的，这样每个人都能使用我的屁股。请，我不想成为完整生态建筑的贱婢。"`));
				slave.balls = 0;
				if (slave.dick) {
					slave.dick = Math.clamp(slave.dick - random(1, 2), 0, 30);
				}
				break;
			case "gender fundamentalist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to a Gender Fundamentalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"我不是，我不是傻瓜。至少，不是仅仅因为我是个女孩。"`));
				slave.behavioralFlaw = "hates men";
				break;
			case "paternalist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`你把 ${him} 卖给了家长主义生态建筑，但 ${he} 解释了这一表面上的矛盾。`);
				r.push(Spoken(slave, `"这座生态建筑有了新主人。"`));
				r.push(`${He}颤抖着。`);
				r.push(Spoken(slave, `"我想那个友善的已经变弱了，而新的那个正在改变一切。那里有笼子，有尖刺，有鞭子，还有强奸。"`));
				r.push(`${he} 竟然能回到这里，简直不可思议。${He} 一定毫不犹豫地把 ${himself} 卖掉、转手了。`);
				slave.behavioralFlaw = "hates men";
				break;
			case "degradationist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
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
					r.push(Spoken(slave, `"他们鞭打我，`));
				}
				r.push(Spoken(slave, `然后让我去满足劳工仆役。每小时十次。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "hates penetration";
				break;
			case "slimness enthusiast arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} 去一座宜人的纤细崇拜者弧光城，但不知怎么 ${he}已经安装了畸形的植入物。`);
				r.push(Spoken(slave, `"这座生态建筑有了新主人。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"我想那个漂亮的（人）是软弱的，而新的那个正在改变一切。她、她喜欢毁掉那些瘦小的。"`));
				r.push(`${he} 竟然能回到这里，简直不可思议。${He} 一定毫不犹豫地把 ${himself} 卖掉、转手了。`);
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
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to an Asset Expansionist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				if (slave.hips > 0) {
					slave.butt = Math.clamp(slave.butt + random(2, 4), 0, 20);
					r.push(Spoken(slave, `"They said, since I'我臀部宽大，我'd be a 'buttslave'."`));
					r.push(`The meaning is obvious; ${his}臀部已经变得难以置信地大。`);
				} else {
					slave.boobs = Math.clamp(slave.boobs + 50 * random(20, 40), 0, 50000);
					r.push(Spoken(slave, `"他们说会从我的胸部开始。"`));
					r.push(`It's true; they've grown unbelievably.`);
				}
				r.push(`${He}发抖着。`);
				r.push(Spoken(slave, `"副作用很可怕。我睡不着。我几乎吃不了东西。他们不得不通过管子给我喂食。"`));
				slave.behavioralFlaw = "anorexic";
				break;
			case "transformation fetishist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to a Transformation Fetishist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"他们每两周就给我装新的胸部植入物。我在再装一次之前逃跑了。我、我再也受不了手术了。"`));
				slave.boobsImplant = 200 * random(9, 12);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				}
				break;
			case "physical idealist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to a Physical Idealist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"它本该被称为类固醇爱好者的生态建筑。"`));
				r.push(`${He} shivers.`);
				r.push(Spoken(slave, `"副作用太可怕了。我睡不着。几乎吃不下东西。他们只好用管子给我喂食。"`));
				slave.muscles = 100;
				slave.weight = random(-85, -75);
				slave.behavioralFlaw = "anorexic";
				break;
			case "chattel religionist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to a Chattel Religionist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"那里还有，呃，一些邪教，还有信仰。他们打算把我献给一个叫『渴求者』的东西。之后再也没有人听说过那些女孩了。"`));
				slave.behavioralFlaw = "devout";
				slave.sexualFlaw = "crude";
				break;
			case "roman revivalist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to a Roman Revivalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"我不得不杀了一个女孩，"`));
				r.push(`${he}用微弱的声音说道。`);
				r.push(Spoken(slave, `"在竞技场里。"`));
				r.push(`然后，更加轻声地说：`);
				r.push(Spoken(slave, `"我不得不杀掉，呃，姑娘们。我、我做不到。以前做不到。不能再这样了。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "crude";
				slave.skill.combat = Math.max(slave.skill.combat, 50);
				break;
			case "neoimperialist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to a Neo-Imperialist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"我的新主人死了，他的邪恶儿子继承了我们。他是我见过最残酷的主人，他为了好玩就鞭打他的后宫。"`));
				r.push(`${He} 转过身来给你看……上大片大片的伤疤和未愈合的伤口 ${his}背部和臀部。`);
				App.Medicine.Modification.addScar(slave, "back", "whip", 2);
				App.Medicine.Modification.addScar(slave, "butt", "whip", 2);
				healthDamage(slave, 20);
				break;
			case "aztec revivalist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to an Aztec Revivalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"他们告诉我，要用鲜血喂养太阳。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"我，他们，呃，对数百个女孩做了那种事。我不得不帮忙。"`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "apathetic";
				break;
			case "egyptian revivalist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`You sold ${him} to an Egyptian Revivalist arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
				r.push(Spoken(slave, `"我的新主人年纪很大，他特别迷恋一些墓葬相关的东西。如果他死了，我也会和他一起被埋葬。"`));
				break;
			case "body purist arcology":
				r.push(Spoken(slave, `"那太可怕了。"`));
				r.push(`你用 ${him} 来到一个宜人的身体纯净派生态建筑，但不知怎的 ${he} 的身上却装上了可怕的植入物。`);
				r.push(Spoken(slave, `"这座生态建筑有了新主人。"`));
				r.push(`${He} shudders.`);
				r.push(Spoken(slave, `"我想那个友善的已经变弱了，而新的那个正在改变一切。她、她喜欢毁掉那些纯粹的东西。"`));
				r.push(`${he} 竟然能回到这里，简直不可思议。${He} 一定毫不犹豫地把 ${himself} 卖掉、转手了。`);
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
				r.push(Spoken(slave, `"我是个好奴隶训练师，就像你卖我时说的那样。太好了。"`));
				r.push(`${His} 的眼睛看起来空洞无神。`);
				r.push(Spoken(slave, `"我搞不定我对这些家伙做的事 ${girlU}我脑海里全是你。每一个年轻的 ${girlU}我遇到的，我都会认识 ${himU} 和理解 ${himU}。然后我打破 ${himU} 并将其转化为 ${himU} 变成一个没脑子的小性爱玩偶。"`));
				r.push(`${He} swallows.`);
				r.push(Spoken(slave, `"我不能。不再能了。"`));
				slave.fetish = "dom";
				slave.fetishStrength = 100;
				slave.behavioralFlaw = "arrogant";
				slave.sexualFlaw = "crude";
				break;
			case "teaching trainer":
				r.push(Spoken(slave, `"我只是一个模特了，"`));
				r.push(`${he} 空洞地${say}。${His} 买家打算把 ${him} 用作教学工具。`);
				r.push(Spoken(slave, `"什么都没有。没有快乐，没有乐趣。只有重复的事情，一遍又一遍。在我内心。"`));
				slave.fetish = "submissive";
				slave.fetishStrength = 100;
				slave.behavioralFlaw = "bitchy";
				slave.sexualFlaw = "apathetic";
				break;
			case "implanting trainer":
				r.push(Spoken(slave, `"我、我不想再被切、切了,"`));
				r.push(`${he} ${say}空洞地。 ${His} 买家计划使用 ${him} 作为外科教学工具。`);
				r.push(Spoken(slave, `"每、每次我被治愈，他们又会给我植入更大的东西。"`));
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
				r.push(Spoken(slave, `"副作用很可怕。我睡不着。我几乎吃不了东西。他们不得不通过管子给我喂食。"`));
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
			case "D milf staffing":
				r.push(`You sold ${him} 给一个对 ${him} 因为 ${his} 尖牙，以及其他一些东西。`);
				r.push(Spoken(slave, `"It was horrible,"`));
				r.push(`${he}的耳语。然后 ${he} 塞口物，干呕，并轻微呕吐。 ${He} 清除 ${his} 用后部撞击 ${his}手，空洞地向上凝视。`);
				r.push(Spoken(slave, `"Horrible."`));
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = "crude";
				break;
			case "vampire clan":
				r.push(`你把 ${him} 卖给了一位对 ${him} 感兴趣的买家，原因之一是 ${his} 的尖牙。`);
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
						r.push(`你确实卖掉了${him}，卖给了一位广传是食人族的公民。${He}低语道，`);
						r.push(Spoken(slave, `"我即将死去。"`));
						break;
					case "hedonistic decadence arcology":
						r.push(`You sold ${him} to a Hedonistic arcology; it's nothing short of incredible that ${he} managed to get back here. ${He} must have sold and traded ${himself} without hesitation.`);
						r.push(Spoken(slave, `"太可怕了。"`));
						r.push(`你把${him}卖到了一座热衷于把奴隶养肥的生态建筑，而且他们似乎走得太远、太快了。${He}的肚子膨胀了，${his}的胃也鼓了起来。`);
						r.push(Spoken(slave, `"T-they beat me if I ever stopped eating, and they fed my butt too. I'我既恶心又丑陋。即使他们骑在我身上，他们也'还会把食物硬塞进我的喉咙里。"`));
						break;
					default:
						r.push(Spoken(slave, `"太可怕了。"`));
						r.push(`你把 ${him} 卖给了一个专门把奴隶养肥的训练师，而且他们似乎做得太过火了。${He} 肚子鼓胀，${his} 的胃也膨胀了。`);
						r.push(Spoken(slave, `"他——他们只要我一停下吃东西就打我，还往我的屁股里灌东西。我又恶心又丑。"`));
				}
				slave.boobs = Math.clamp(slave.boobs + 50 * random(5, 10), 0, 50000);
				slave.butt = Math.clamp(slave.butt + random(1, 2), 0, 20);
				slave.waist = Math.clamp(slave.waist - random(20, 50), -100, 100);
				slave.weight = Math.clamp(slave.weight + random(50, 100), -100, 200);
				break;
			case "clipping trainer":
				r.push(Spoken(slave, `"我所做的就是舔舐阴茎并被人从后面插入。"`));
				r.push(`你把 ${him} 卖给了一个专门修剪并改良过于男性化奴隶的训练师，而且 ${he} 确实更有女人味了，尽管痛苦不堪。`);
				r.push(Spoken(slave, `"他们很快就要把我卖给妓院了，我知道的。请，没人……甚至没对我说过除了‘好几周都没再说‘吸我的鸡巴’或‘弯下腰，婊子’了。"`));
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
				r.push(Spoken(slave, `"我…我好想我的阴茎。"`));
				r.push(`你把 ${him} 交给了一个专攻性别重置的训练师，而且 ${he} 确实更有女人味了，尽管痛苦不堪。`);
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
				r.push(`${he} ${say}s. 你把 ${him} 卖给了一个游乐场，真没想到 ${he} 竟然还能爬上这里来。`);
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
				r.push(Spoken(slave, `"我只是被关在围栏里，除非他们're d-doing surgery on me."`));
				r.push(`It's not surprising; you did sell ${him}前往器官农场。令人意外的是，${he}'s still alive. They must be removing the less essential parts gradually.`);
				r.push(Spoken(slave, `"我即将死去，"`));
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
						removeLimbs(slave, "右臂");
					}
				}
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "crude";
				break;
			case "D butt bury":
				r.push(Spoken(slave, `"我那善良又喜欢屁股的主人不得不把我卖了，买下我的妓院用我的屁股来做广告。"`));
				r.push(`${He} 不自在地挪动了一下。"我几乎感觉不到我的肛门。"`);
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
				r.push(`${His} 的出现令人惊讶；你把 ${him} 卖给了一个打算把 ${him} 塞进性爱玩偶套装，从而将 ${him} 变成一个活体性玩具的人。显然他们决定先从 ${him} 身上提取一点乐趣。`);
				r.push(Spoken(slave, `"自从你把我卖掉后，我就一-直被锁在他们的浴-浴室里，" ${he} ${say}s hollowly.`));
				r.push(Spoken(slave, `"他-他们开-开始对我感到厌倦了。"`));
				slave.behavioralFlaw = "hates men";
				slave.sexualFlaw = "hates penetration";
				break;
			case "stuffer chef":
				r.push(Spoken(slave, `"他们完成了。"`));
				r.push(`${His} 的出现并不令人意外；你把 ${him} 卖给了一个厨师，那个厨师喜欢往 ${his} 脸里塞东西，直到 ${he} 胀得像个气球。显然，他后来把 ${him} 卖掉了，因为 ${he} 胖得连他的填充物都看不见了。`);
				r.push(Spoken(slave, `"他把我的肚子撑得太大了，等我胖到连他的盛宴也看不出差别时，他就把我甩了。" ${He}`));
				if (hasAnyArms(slave)) {
					r.push(`降低 ${his} ${hasBothArms(slave) ? "arms" : "arm"},`);
				} else {
					r.push(`扶正 ${his} 的背部，`);
				}
				r.push(`允许 ${his} 怪异地耷拉着的肚子自由垂着。`);
				r.push(Spoken(slave, `“我真恶心。我又胖又松弛，还特别恶心。”`));
				slave.boobs = Math.clamp(slave.boobs + 50 * random(5, 10), 0, 50000);
				slave.butt = Math.clamp(slave.butt + random(1, 2), 0, 20);
				slave.waist = Math.clamp(slave.waist - random(20, 50), -100, 100);
				slave.weight = Math.clamp(slave.weight + random(50, 100), -100, 200);
				slave.bellySag = 80;
				slave.behavioralFlaw = "anorexic";
				break;
			case "concert hall":
				r.push(`你把 ${him} 卖到了当地的一个音乐会场地，帮忙缓解舞台工作人员的压力。`);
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
				r.push(`你看起来 ${him} over; ${he}身上布满无数鞭痕${his} 身体，而且看起来像是被饿过。`);
				slave.weight = random(-80, -70);
				setHealth(slave, jsRandom(-60, -40), slave.health.shortDamage + normalRandInt(10, 3), slave.health.longDamage + normalRandInt(10, 3), undefined, 100);
				slave.behavioralFlaw = "odd";
				slave.sexualFlaw = either("idealistic", "repressed", "自我憎恨", "shamefast");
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
				r.push(`你把${him}卖给了一个电影制片厂，给一位著名女演员当替身，在那里${he}被用于一场情色戏。`);
				r.push(Spoken(slave, `"They didn't stop after the shoot. They just kept fucking me and fucking me until they just tossed me aside, since that bitch`));
				if (slave.pregKnown === 1) {
					r.push(`'不是像你这样臃肿的妓女'。就像我怀孕这件事，我甚至没有选择的余地。"`);
				} else {
					r.push(`'is'成为像你这样被吹爆的妓女'。'`);
				}

				break;
			case "monster movie":
				r.push(`你把${him}卖给了一个电影制片厂，给一位著名女演员当替身，在那里${he}为结局装上了巨大的假孕肚。`);
				r.push(Spoken(slave, `"太大了……喘不过气来……本来是要被卖掉的……因为我是个可以丢弃的道具……我宁愿做你的道具。"`));
				r.push(`${He}又喘着粗气贴回从那鼓胀而出的坚实肉块上${his} 中间。`);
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
				r.push(`你将 ${him} 卖给了一个雇佣兵狙击手当观察员。`);
				r.push(Spoken(slave, `"任务完成后，他把我丢在战争区的中间就离开了。他说雇佣一个新的奴隶侦察员比把我们两个都安全地带走更便宜。"`));
				r.push(`${He} looks emaciated; it's nothing short of a miracle ${he}成功找到了 ${his} 返回你的摩天大楼。`);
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
						r.push(Spoken(slave, `"我的新主人喜欢我的屁股，因为我的前面还是处女。但是……但是我……它被意外弄坏了，我发誓，然后他就把我卖了。"`));
						break;
					default:
						r.push(Spoken(slave, `"请……我已经被人转卖过很多次了。"`));
				}
				r.push(`卖到了下层一家破—破烂的妓院。那里可—可怕了。我住在一个很小的房间里，我唯一能见到的人`);
				if (canSee(slave)) {
					r.push(`see`);
				} else {
					r.push(`meet`);
				}
				r.push(`"求你了，直接和我发生关系然后离开吧。没人……没人跟我说话，他们还打我。"`);
				if (hasAnyNaturalLegs(slave)) {
					r.push(`${He} 在 ${his} 上不自在地挪动`);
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
				slave.sexualFlaw = either("厌恶肛交", "厌恶口交", "厌恶插入");
		}

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`目前尚不清楚 ${he} 是如何设法逃脱的，不过你无疑可以查看穹顶都市的监控日志来查明真相。但眼下的问题是，该如何处置 ${him}。`);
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
			r.push(Spoken(slave, `"我知道我会被抓到，"`));
			r.push(`${he} 抽泣着，终于崩溃了。`);
			r.push(Spoken(slave, `"我知道你会找到我。所以我来了这里。求你了。"`));
			r.push(`${He} 在这一点上说得没错。这确实是 ${he} 摆脱 ${his} 现任主人的唯一机会。`);
		}

		const contractCost = 5000;
		const cost = slaveCost(slave) - contractCost;

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];
		choices.push(new App.Events.Result(`归还${him}`, returnSlave));
		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`掩盖${his}的外貌并重新奴役${him}`, reSlave, `这将花费 ${cashFormat(contractCost)}。`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来 ${cashFormat(cost)}。`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}.`));
		}

		App.Events.addResponses(node, choices);

		function returnSlave() {
			const frag = new DocumentFragment();
			let r = [];
			repX(Math.trunc(cost / 2), "event", slave);
			r.push(`${slave.slaveName} 一直在等待，但顶层公寓的门却从未打开。当 ${his} 几分钟后，所有者赶来收取 ${him}, ${he} 哭得更厉害了，但没有反抗。 ${His} 被制服时，那哭声带着一种彻底绝望的奇特意味 ${him} 和拖动 ${him} off. A few minutes after that, you receive a businesslike note <span class="green">expressing gratitude</span> 感谢你对此事的协助。`);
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
			r.push(`顶层公寓的门打开了，${slave.slaveName} stumbles inside, sobbing ${his} 谢谢。 ${He}'s立即被送去自动手术室做一些快速的美容手术，与此同时，你和${V.assistant.name}则完成必要的工作，伪造弧光城记录并掩盖${his}的出身。即便如此，在一段时间内让${him}避开公开任务大概仍是明智之举。转眼之间，${he}'s站在你的桌前，就像其他任何新奴隶一样。 ${He} waits obediently, knowing that it's in ${his} 最好还是不要提及任何异常之事。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`顶层公寓的门打开了，${slave.slaveName}跌跌撞撞地走了进去，哭着说着${his}的感谢。${He}立即被送往自动手术室进行一些快速的整容手术，而你与${V.assistant.name}则做必要的工作，伪造穹顶城市的记录并掩盖${his}的起源。在${he}甚至还没从麻醉中醒来之前，${he}就被打包送入了每天在摩天大楼之间穿梭的数百个奴隶运输船之一。这一次，${he}会被卖到足够远的地方，无论${he}多么擅长逃跑，你都不会再见到${him}了。${He}可以去别处抱怨了。`);
			boomerang.stats = {};
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
