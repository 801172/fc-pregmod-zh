App.Markets["Prestigious Slave"] = function() {
	let slave;
	let seed;
	const el = document.createElement("span");
	const options = [
		"porn star",
		"trophy wife",
		"sports star",
		"young model",
		"albino",
		"old-timer",
		"b-list actress",
		"politician",
		"princess",
		"arcology",
		"streamer",
	];
	const dickOptions = [
		"d herm",
		"d young herm",
		"d pornstar",
		"d trophy husband",
		"d sports star",
		"d young model",
		"d albino",
		"d old-timer",
		"d b-list actress",
		"d politician",
		"d princess",
		"d arcology",
		"d streamer",
	];
	App.UI.DOM.appendNewElement("p", el, `你查看是否有特别有声望的奴隶正在拍卖。`);
	const content = App.UI.DOM.appendNewElement("span", el);
	if (V.prestigeAuctioned === 1) {
		App.UI.DOM.appendNewElement("span", el, ` 目前没有可用的，但下周可能会有。`);
	} else {
		V.prestigeAuctioned = 1;
		seed = jsEither(Math.random() * 100 < V.seeDicks ? dickOptions : options);
		content.append(passage());
	}
	return el;

	function passage() {
		const frag = new DocumentFragment();
		if (V.cheatMode || V.debugMode) {
			const reload = () => {
				$(content).empty();
				content.append(passage());
			};
			const cheatOptions = (V.seeDicks > 0) ? options.concat(...dickOptions) : Array.from(options);
			frag.append(App.UI.DOM.makeSelect(cheatOptions.map(v => {
				return {key: v, name: capFirstChar(v)};
			}), seed, v => {
				seed = v;
				reload();
			}));
			App.UI.DOM.appendNewElement("span", frag, App.UI.DOM.link(" Refresh slave", reload));
		}
		slave = makeSlave(seed);
		const cost = slaveCost(slave);
		App.UI.DOM.appendNewElement("p", frag, `赢得拍卖需要${cashFormat(cost)}。`);

		if (V.cash >= cost) {
			App.UI.DOM.appendNewElement(
				"p",
				frag,
				App.UI.DOM.link(
					`Place that bid`,
					() => {
						cashX(forceNeg(cost), "slaveTransfer", slave);
						jQuery("#slave-markets").empty().append(App.UI.newSlaveIntro(slave));
					}
				)
			);
		} else {
			App.UI.DOM.appendNewElement("p", frag, `你缺乏足够的资金来出价并赢得竞标。`, "note");
		}

		frag.append(App.Desc.longSlave(slave, {market: "generic"}));
		return frag;
	}


	function makeSlave(choice) {
		let slave;
		switch (choice) {
			case "porn star":
				slave = GenerateNewSlave("XX", {minAge: Math.min(24, V.minimumSlaveAge + 6), maxAge: 40, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He 曾是一名知名成人电影明星，后被 $his 的无良经理人卖为奴隶。";
				slave.career = "a porn star";
				slave.boobsImplant += random(4, 6) * 200;
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "string";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				} else {
					slave.nipples = either("cute", "huge", "puffy");
				}
				slave.areolae = 1;
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.lips += 10;
				slave.lipsImplant += 10;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.faceShape = "sensual";
				slave.teeth = "normal";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				slave.anus = 2;
				slave.vagina = 2;
				slave.weight = 0;
				slave.piercing.genitals.weight = 1;
				slave.piercing.tongue.weight = 1;
				slave.piercing.nipple.weight = 1;
				slave.piercing.nose.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.skill.vaginal = 100;
				slave.skill.penetrative = 65;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 100;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy");
				slave.fetish = "none";
				slave.fetishKnown = 1;
				slave.custom.desc = "$He 几乎见识并做过镜头前所有可能的性行为。";
				break;
			case "trophy wife":
				slave = GenerateNewSlave("XX", {minAge: Math.min(19, Math.max(V.fertilityAge, V.minimumSlaveAge) + 1), maxAge: 22, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是旧世界中一位有权势男人的年轻花瓶$wife，但他为了报复$his的不忠，把$him卖为奴隶。";
				slave.career = "a trophy wife";
				slave.boobsImplant += random(1, 3) * 200;
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.lips += 10;
				slave.lipsImplant += 10;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.faceShape = "sensual";
				slave.teeth = "normal";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(60, 80), 0, 0, 0);
				slave.anus = 1;
				slave.vagina = 1;
				slave.weight = 0;
				slave.piercing.genitals.weight = 1;
				slave.piercing.nipple.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.skill.vaginal = 35;
				slave.skill.penetrative = 0;
				slave.skill.oral = 35;
				slave.skill.anal = 15;
				slave.skill.whoring = 35;
				slave.skill.entertainment = 15;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy");
				slave.fetish = "none";
				slave.fetishKnown = 1;
				slave.custom.tattoo = "$His前夫的名字被漂亮地纹在$his左臂上，但后来上面又纹了一道黑线将其划掉。";
				break;
			case "sports star":
				slave = GenerateNewSlave("XX", {minAge: 21, maxAge: 25, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾有望成为体育巨星，但因伤一蹶不振，最近又因债务沦为奴隶。";
				slave.career = "an athlete";
				slave.intelligence = random(-90, -20);
				slave.intelligenceImplant = 0;
				slave.muscles = 50;
				slave.heels = 1;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(80, 90), 0, jsRandom(5, 10), 0, jsRandom(10, 30));
				slave.anus = 1;
				slave.vagina = 1;
				slave.weight = 0;
				slave.piercing.ear.weight = 1;
				slave.piercing.eyebrow.weight = random(0, 1);
				slave.piercing.nose.weight = random(0, 1);
				slave.piercing.navel.weight = random(0, 1);
				slave.skill.vaginal = 15;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.skill.combat = 40;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = either("hates anal", "hates oral", "hates penetration");
				slave.behavioralFlaw = "arrogant";
				slave.custom.desc = "$He不太聪明，喜欢用武力解决问题。";
				break;
			case "young model":
				slave = GenerateNewSlave("XX", {maxAge: 21, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是一名崭露头角的年轻模特，但显然有人决定走捷径，利用$his出众的美貌牟利。";
				slave.career = "a model";
				slave.boobs = random(2, 4) * 100;
				slave.butt = random(1, 3);
				slave.lips = random(15, 25);
				slave.face = 55;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-20, 20), 0, 0, 0, jsRandom(10, 30));
				slave.anus = 1;
				slave.vagina = 1;
				slave.weight = 0;
				slave.piercing.ear.weight = 1;
				slave.skill.vaginal = 15;
				slave.skill.oral = 15;
				slave.skill.penetrative = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 35;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("anorexic", "arrogant");
				slave.custom.desc = "$He 举手投足带着熟练的优雅，仿佛潜意识里仍把 $himself 想象在 T 台上。";
				break;
			case "albino":
				slave = GenerateNewSlave("XX", {maxAge: 18, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He 是天生的白化病患者，由于对身体异常标本的需求巨大，很快就被奴役了。";
				slave.geneticQuirks.albinism = 2;
				// slave.albinismOverride = {skin: "pure white", eyeColor: "pale grey", hColor: "white"};
				slave.albinismOverride = makeAlbinismOverride(slave.race); // use standard override instead of custom; preserved original method for recordkeeping
				applyGeneticColor(slave);
				slave.career = "a slave";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				eyeSurgery(slave, "both", "blur");
				setHealth(slave, jsRandom(40, 60), 0, 0, 0, jsRandom(10, 30));
				slave.custom.desc = "$His的眼睛令人不安；尽管$his的虹膜是淡灰色，但在某些光线下，整只眼睛会泛出红色。";
				break;
			case "old-timer":
				slave = GenerateNewSlave("XX", {
					minAge: (V.minimumSlaveAge + 15), maxAge: 35, disableDisability: 1, ageOverridesPedoMode: 1
				});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 2;
				slave.prestigeDesc = "$He是世界上合法奴役时间最长的人之一，已经当了15年奴隶。$He几乎把所有时间都花在做奴隶妓女上，并经过了大量改造以保持$him的高产状态。";
				slave.career = "a slave";
				slave.boobsImplant += random(10, 15) * 200;
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "fillable";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				} else {
					slave.nipples = either("cute", "huge", "puffy");
				}
				slave.areolae = 2;
				slave.butt += 4;
				slave.buttImplant += 4;
				slave.buttImplantType = "fillable";
				slave.lips = random(75, 85);
				slave.lipsImplant = 50;
				slave.face = 55;
				slave.faceImplant = 40;
				slave.faceShape = "exotic";
				slave.devotion = random(25, 45);
				slave.trust = random(0, 15);
				setHealth(slave, jsRandom(20, 40), 0, jsRandom(0, 5), 0, jsRandom(10, 30));
				slave.anus = 3;
				slave.vagina = 3;
				slave.weight = 0;
				slave.piercing.genitals.weight = 2;
				slave.piercing.tongue.weight = 2;
				slave.piercing.nipple.weight = 2;
				slave.piercing.nose.weight = 2;
				slave.piercing.lips.weight = 2;
				slave.piercing.vagina.weight = 2;
				slave.piercing.anus.weight = 2;
				slave.piercing.navel.weight = 2;
				slave.piercing.eyebrow.weight = 2;
				slave.piercing.ear.weight = 2;
				slave.skill.vaginal = 100;
				slave.skill.penetrative = 100;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 100;
				slave.skill.entertainment = 0;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = "none";
				slave.behavioralFlaw = "none";
				slave.energy = 100;
				slave.fetish = "none";
				slave.fetishKnown = 1;
				slave.custom.desc = "$He几乎已经毫无顾忌了。";
				slave.custom.tattoo = "'服务五万人！' 纹满了 $his 的后背。";
				slave.counter.publicUse += 1000;
				break;
			case "b-list actress":
				slave = GenerateNewSlave("XX", {minAge: 24, maxAge: 28, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 2;
				slave.prestigeDesc = "$He曾是一名二线女演员，但后来陷入困境并染上毒瘾，最近因债务而被奴役。";
				slave.career = "an actress";
				slave.boobs += 200;
				slave.boobsImplant += 200;
				slave.boobsImplantType = "normal";
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.lips += 10;
				slave.lipsImplant += 10;
				slave.face = 55;
				slave.faceImplant += 20;
				slave.faceShape = "cute";
				if (slave.teeth !== "gapped") {
					slave.teeth = "normal";
				}
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-70, -40), undefined, undefined, 0, jsRandom(30, 80));
				slave.anus = 1;
				slave.vagina = 1;
				slave.weight = 0;
				slave.piercing.ear.weight = 1;
				slave.skill.vaginal = 15;
				slave.skill.penetrative = 0;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 100;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.addict = 20;
				slave.sexualFlaw = either("hates anal", "hates oral", "hates penetration");
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy", "odd");
				slave.custom.desc = "$He有时会忘记$himself，举止仿佛$he仍是即将成名的明星。";
				break;
			case "politician":
				slave = GenerateNewSlave("XX", {minAge: 38, maxAge: 42, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 2;
				slave.prestigeDesc = "$He曾是旧世界一位崭露头角的政治家，但被迫逃离这个压力重重的世界中日益危险的政局，随后被奴役。";
				slave.career = "a politician";
				slave.boobs += 100;
				slave.butt += 1;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.faceShape = "normal";
				slave.teeth = "normal";
				slave.height += 10;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-45, -25), 0, 0, 0, jsRandom(30, 70));
				slave.anus = 0;
				slave.vagina = 1;
				slave.weight = 0;
				slave.skill.vaginal = 15;
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 35;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("arrogant", "bitchy");
				slave.custom.tattoo = "在$his的左肩胛骨上可以看到一个旧世界姐妹会徽章的小纹身。";
				slave.custom.desc = "$His的面容仍能辨认出，正是曾出现在百万张竞选海报上的那张脸。";
				break;
			case "princess":
				slave = GenerateNewSlave("XX", {maxAge: 18, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 3;
				slave.prestigeDesc = "$He 出生时是 $daughter 的皇室成员，但 $his 的家族在 $he 年幼时就被推翻了。$He 是世界最著名奴隶学校毕业的优等生。";
				slave.career = "a slave";
				slave.boobs += 100;
				slave.butt += 1;
				slave.lips += 10;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.height += 10;
				slave.devotion = random(75, 90);
				slave.trust = random(-45, -25);
				setHealth(slave, 100, 0, 0, 0, jsRandom(0, 20));
				slave.anus = 0;
				slave.vagina = 0;
				slave.weight = 0;
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 100;
				slave.skill.anal = 0;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 35;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = "none";
				slave.behavioralFlaw = "none";
				slave.custom.tattoo = "$His的家族纹章纹在$his的脸颊上。";
				slave.custom.desc = "$His那易于辨认的面部印记表明$him是被推翻的王室后裔。";
				break;
			case "arcology":
				slave = GenerateNewSlave("XX", {minAge: 28, maxAge: 42, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 3;
				slave.prestigeDesc = "$He曾像你一样是一座弧光城的所有者，但在自由城市的一场权力斗争中落败并被奴役。这是必须保持警惕的活生生教训。";
				slave.career = "an arcology owner";
				slave.boobsImplant += random(20, 40) * 200;
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "advanced fillable";
				slave.boobs += 1000;
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				} else {
					slave.nipples = either("cute", "huge", "puffy");
				}
				slave.areolae = 2;
				slave.buttImplant += random(6, 8);
				slave.butt += slave.buttImplant;
				slave.buttImplantType = "advanced fillable";
				slave.heels = 1;
				slave.voice = 0;
				slave.lips = random(75, 85);
				slave.lipsImplant = 50;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-70, -60), undefined, undefined, undefined, jsRandom(40, 90));
				slave.anus = 3;
				slave.vagina = 3;
				slave.weight = -20;
				slave.piercing.nipple.weight = 2;
				slave.piercing.genitals.weight = 2;
				slave.piercing.vagina.weight = 2;
				slave.piercing.anus.weight = 2;
				slave.piercing.lips.weight = 2;
				slave.piercing.tongue.weight = 2;
				slave.piercing.ear.weight = 2;
				slave.piercing.nose.weight = 2;
				slave.piercing.eyebrow.weight = 2;
				slave.piercing.navel.weight = 2;
				slave.boobsTat = "rude words";
				slave.buttTat = "rude words";
				slave.vaginaTat = "rude words";
				slave.dickTat = "rude words";
				slave.lipsTat = "rude words";
				slave.anusTat = "rude words";
				slave.shouldersTat = "rude words";
				slave.armsTat = "rude words";
				slave.legsTat = "rude words";
				slave.stampTat = "rude words";
				slave.skill.vaginal = 15;
				slave.skill.penetrative = 100;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.hStyle = "shaved";
				slave.hLength = 0;
				slave.behavioralFlaw = either("odd");
				slave.custom.desc = "$His的背上布满了细密的线状疤痕，仿佛$he曾被反复鞭打得血肉模糊，用治疗剂治好后又再次遭到鞭打。";
				slave.custom.tattoo = "‘生态建筑所有者’被纹在 $his 的额头上。";
				break;
			case "streamer":
				slave = GenerateNewSlave("XX", {maxAge: 28, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是直播平台上的人气创作者，但在卷入一些争议后，打赏大幅减少。";
				slave.career = "a camgirl";
				slave.boobs = random(1, 4) * 100;
				slave.natural.boobs = slave.boobs; // Oddly low here. Hard to not be intentional.
				slave.butt = random(1, 3);
				slave.lips = random(15, 25);
				slave.face = 55;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-45, -25), 0, 0, 0, jsRandom(30, 70));
				slave.anus = 1;
				slave.vagina = 1;
				slave.weight = 20;
				slave.piercing.ear.weight = 1;
				slave.skill.vaginal = 15;
				slave.skill.penetrative = 0;
				slave.skill.oral = 15;
				slave.skill.anal = 1;
				slave.skill.whoring = 5;
				slave.skill.entertainment = 70;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("arrogant", "bitchy", "odd");
				slave.custom.desc = "$He在镜头前和公开表演中十分自如，因为长期取悦$his的观众。";
				break;
			case "d herm":
				slave = GenerateNewSlave("XY", {
					minAge: 24, maxAge: 40, disableDisability: 1, ageOverridesPedoMode: 1
				});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He是天生的雌雄同体。$He成年后被奴役，并接受了治疗，把$his的两部分都提升到完整功能。";
				slave.devotion = random(-45, -25);
				slave.trust = random(-90, -75);
				setHealth(slave, jsRandom(-40, -30), undefined, undefined, 0, jsRandom(30, 70));
				slave.chem = 100;
				slave.anus = random(1, 2);
				slave.dick = random(1, 2);
				if (slave.dick > 0) {
					slave.foreskin = slave.dick;
				}
				slave.prostate = 1;
				slave.vagina = 1;
				slave.ovaries = 1;
				slave.preg = 0;
				slave.balls = random(1, 2);
				if (slave.balls > 0) {
					slave.scrotum = slave.balls;
				}
				slave.weight = random(-80, -20);
				slave.attrXX = random(30, 50);
				slave.attrXY = random(30, 50);
				slave.energy = random(5, 20);
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.custom.desc = "$He 一直很难适应 $his 不同寻常的生理构造。";
				break;
			case "d young herm":
				slave = GenerateNewSlave("XX", {maxAge: 19, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He是天生的雌雄同体。$He从小就接受治疗，以确保$his的两半都能完全正常运作。";
				slave.career = "a slave";
				slave.devotion = random(25, 45);
				slave.trust = random(25, 45);
				setHealth(slave, jsRandom(0, 20), 0, 0, 0, jsRandom(20, 60));
				slave.chem = 200;
				slave.boobs += 100 * random(2, 4);
				slave.butt += random(1, 2);
				slave.anus = 1;
				slave.dick = random(4, 6);
				slave.prostate = 1;
				if (slave.dick > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = random(4, 6);
				if (slave.balls > 0) {
					slave.scrotum = slave.balls;
				}
				slave.weight = random(20, 80);
				slave.attrXX = random(80, 100);
				slave.attrXY = random(80, 100);
				slave.energy = random(60, 90);
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 15;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = "none";
				slave.behavioralFlaw = "none";
				slave.sexualQuirk = either("caring", "perverted", "romantic", "tease");
				slave.behavioralQuirk = either("adores men", "adores women", "advocate", "confident", "cutting", "funny");
				slave.custom.desc = "$He对$his异于常人的生理构造非常坦然。";
				break;
			case "d pornstar":
				slave = GenerateNewSlave("XY", {minAge: 24, maxAge: 40, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He 曾是一名知名成人电影明星，后被 $his 的无良经理人卖为奴隶。";
				slave.career = "a porn star";
				slave.boobsImplant += random(4, 6) * 200;
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "fillable";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				} else {
					slave.nipples = either("cute", "huge", "puffy");
				}
				slave.areolae = 1;
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.lips += 10;
				slave.lipsImplant += 10;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.faceShape = "androgynous";
				slave.teeth = "normal";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, undefined, undefined, undefined, undefined, jsRandom(30, 70));
				slave.anus = 3;
				slave.dick = 5;
				if (slave.foreskin > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = 5;
				if (slave.balls > 0) {
					slave.scrotum = slave.balls;
				}
				slave.weight = 0;
				slave.piercing.genitals.weight = 1;
				slave.piercing.tongue.weight = 1;
				slave.piercing.nipple.weight = 1;
				slave.piercing.nose.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.skill.penetrative = 100;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 100;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy");
				slave.fetish = "none";
				slave.fetishKnown = 1;
				slave.custom.desc = "$He 几乎见识并做过镜头前所有可能的性行为。";
				break;
			case "d trophy husband":
				slave = GenerateNewSlave("XY", {minAge: 19, maxAge: 22, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是旧世界中一位有权势女人的年轻花瓶丈夫，但她为了报复$his的不忠，把$him卖为奴隶。";
				slave.career = "a trophy spouse";
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.faceShape = "cute";
				slave.muscles = random(20, 100);
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(60, 80), 0, 0, 0, jsRandom(10, 30));
				slave.weight = 0;
				slave.piercing.genitals.weight = 1;
				slave.skill.penetrative = 65;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 15;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("arrogant", "bitchy");
				slave.fetish = "none";
				slave.fetishKnown = 1;
				slave.custom.tattoo = "$His前妻的名字被漂亮地纹在$his左臂上，但后来上面又纹了一道黑线将其划掉。";
				break;
			case "d sports star":
				slave = GenerateNewSlave("XY", {minAge: 21, maxAge: 25, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾有望成为体育巨星，但因伤一蹶不振，最近又因债务沦为奴隶。";
				slave.career = "an athlete";
				slave.intelligence = random(-90, -20);
				slave.intelligenceImplant = 0;
				slave.muscles = 50;
				slave.heels = 1;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(80, 90), 0, jsRandom(5, 10), 0, jsRandom(20, 50));
				slave.anus = 1;
				slave.dick = random(3, 5);
				if (slave.dick > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = random(3, 5);
				if (slave.balls > 0) {
					slave.scrotum = slave.balls;
				}
				slave.weight = 0;
				slave.skill.penetrative = 35;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.skill.combat = 40;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = either("hates anal", "hates oral", "hates penetration");
				slave.behavioralFlaw = "arrogant";
				slave.custom.desc = "$He不太聪明，喜欢用武力解决问题。";
				break;
			case "d young model":
				slave = GenerateNewSlave("XY", {maxAge: 21, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是一名崭露头角的年轻模特，但显然有人决定走捷径，利用$his出众的美貌牟利。";
				slave.career = "a model";
				slave.boobs = random(1, 3) * 100;
				slave.butt = random(1, 2);
				slave.muscles = 20;
				slave.lips = random(15, 25);
				slave.face = 55;
				slave.faceImplant = 20 * random(1, 2);
				slave.faceShape = "androgynous";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-20, 20), 0, 0, 0, jsRandom(10, 30));
				slave.anus = 2;
				slave.weight = 0;
				slave.piercing.ear.weight = 1;
				slave.skill.penetrative = 35;
				slave.skill.oral = 100;
				slave.skill.anal = 0;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 35;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = either("judgemental");
				slave.behavioralFlaw = either("anorexic", "arrogant", "hates women");
				slave.custom.desc = "$He 举手投足带着熟练的优雅，仿佛潜意识里仍把 $himself 想象在 T 台上。";
				break;
			case "d albino":
				slave = GenerateNewSlave("XY", {maxAge: 18, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He 是天生的白化病患者，由于对身体异常标本的需求巨大，很快就被奴役了。";
				slave.geneticQuirks.albinism = 2;
				// slave.albinismOverride = {skin: "pure white", eyeColor: "pale grey", hColor: "white"};
				slave.albinismOverride = makeAlbinismOverride(slave.race); // use standard override instead of custom; preserved original method for recordkeeping
				applyGeneticColor(slave);
				slave.career = "a slave";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				eyeSurgery(slave, "both", "blur");
				setHealth(slave, jsRandom(40, 60), 0, 0, 0, jsRandom(10, 30));
				slave.custom.desc = "$His的眼睛令人不安；尽管$his的虹膜是淡灰色，但在某些光线下，整只眼睛会泛出红色。";
				break;
			case "d old-timer":
				slave = GenerateNewSlave("XY", {
					minAge: (V.minimumSlaveAge + 15), maxAge: 35, disableDisability: 1, ageOverridesPedoMode: 1
				});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 2;
				slave.prestigeDesc = "$He是世界上合法奴役时间最长的人之一，已经当了15年奴隶。$He几乎把所有时间都花在做奴隶妓女上，并经过了大量改造以保持$him的高产状态。";
				slave.career = "a prostitute";
				slave.boobsImplant += random(10, 15) * 200;
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "advanced fillable";
				if (slave.boobsImplant / slave.boobs >= 0.90) {
					slave.boobShape = "spherical";
					slave.nipples = "flat";
				} else {
					slave.nipples = either("cute", "huge", "puffy");
				}
				slave.areolae = 2;
				slave.butt += 4;
				slave.buttImplant += 4;
				slave.buttImplantType = "fillable";
				slave.lips = random(25, 55);
				slave.lipsImplant = 25;
				slave.face = 55;
				slave.faceImplant = 40;
				slave.faceShape = "exotic";
				slave.devotion = random(25, 45);
				slave.trust = random(0, 15);
				setHealth(slave, jsRandom(20, 40), undefined, jsRandom(5, 10), undefined, jsRandom(30, 70));
				slave.anus = 3;
				slave.dick = 1;
				if (slave.foreskin > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = 0;
				if (slave.balls > 0) {
					slave.scrotum = slave.balls;
				}
				slave.weight = 0;
				slave.piercing.genitals.weight = 2;
				slave.piercing.tongue.weight = 2;
				slave.piercing.nipple.weight = 2;
				slave.piercing.nose.weight = 2;
				slave.piercing.lips.weight = 2;
				slave.piercing.vagina.weight = 2;
				slave.piercing.anus.weight = 2;
				slave.piercing.navel.weight = 2;
				slave.piercing.eyebrow.weight = 2;
				slave.piercing.ear.weight = 2;
				slave.skill.penetrative = 100;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 100;
				slave.skill.entertainment = 0;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = "none";
				slave.behavioralFlaw = "none";
				slave.energy = 100;
				slave.fetish = "none";
				slave.fetishKnown = 1;
				slave.custom.desc = "$He几乎已经毫无顾忌了。";
				slave.custom.tattoo = "'服务五万人！' 纹满了 $his 的后背。";
				slave.counter.publicUse += 1000;
				break;
			case "d b-list actress":
				slave = GenerateNewSlave("XY", {minAge: 24, maxAge: 28, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 2;
				slave.prestigeDesc = "$He曾是一名二线女演员，但后来陷入困境并染上毒瘾，最近因债务而被奴役。";
				slave.career = "an actress";
				slave.boobs += 200;
				slave.boobsImplant += 200;
				slave.boobsImplantType = "normal";
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.lips += 10;
				slave.lipsImplant += 10;
				slave.face = 55;
				slave.faceImplant += 20;
				slave.faceShape = "cute";
				if (slave.teeth !== "gapped") {
					slave.teeth = "normal";
				}
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-80, -40), 0, 0, 0, jsRandom(30, 70));
				slave.anus = 1;
				slave.weight = 0;
				slave.piercing.ear.weight = 1;
				slave.skill.penetrative = 15;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 100;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.addict = 20;
				slave.sexualFlaw = either("hates anal", "hates oral", "hates penetration");
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy", "odd");
				slave.custom.desc = "$He有时会忘记$himself，举止仿佛$he仍是即将成名的明星。";
				break;
			case "d politician":
				slave = GenerateNewSlave("XY", {minAge: 38, maxAge: 42, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 2;
				slave.prestigeDesc = "$He曾是旧世界一位崭露头角的政治家，但被迫逃离这个压力重重的世界中日益危险的政局，随后被奴役。";
				slave.career = "a politician";
				slave.muscles = random(10, 50);
				slave.natural.height = random(160, 200);
				slave.height = slave.natural.height;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.faceShape = "masculine";
				slave.teeth = "normal";
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(60, 80), 0, 0, 0, jsRandom(30, 70));
				slave.anus = 0;
				slave.weight = 0;
				slave.skill.penetrative = 35;
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 35;
				slave.behavioralFlaw = either("arrogant", "bitchy");
				slave.custom.tattoo = "在$his的左肩胛骨上可以看到一个旧世界兄弟会徽章的小纹身。";
				slave.custom.desc = "$His的面容仍能辨认出，正是曾出现在百万张竞选海报上的那张脸。";
				break;
			case "d princess":
				slave = GenerateNewSlave("XY", {maxAge: 18, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 3;
				slave.prestigeDesc = "$He 出生在王室家族，但 $his 的家族在 $he 年幼时便遭到了推翻。$He 是世界最著名奴隶学校毕业的优等生。";
				slave.career = "a slave";
				slave.boobs += 100;
				slave.butt += 1;
				slave.lips += 10;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.height += 10;
				slave.devotion = random(75, 85);
				slave.trust = random(-45, -25);
				setHealth(slave, 100, 0, 0, 0, jsRandom(0, 20));
				slave.anus = 0;
				slave.dick = 2;
				if (slave.foreskin > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = 1;
				if (slave.balls > 0) {
					slave.scrotum = slave.balls;
				}
				slave.weight = 0;
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 100;
				slave.skill.anal = 0;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 35;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.sexualFlaw = "none";
				slave.behavioralFlaw = "none";
				slave.custom.tattoo = "$His的家族纹章纹在$his的脸颊上。";
				slave.custom.desc = "$His那易于辨认的面部印记表明$him是被推翻的王室后裔。";
				break;
			case "d arcology":
				slave = GenerateNewSlave("XY", {minAge: 28, maxAge: 42, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 3;
				slave.prestigeDesc = "$He曾像你一样是一座弧光城的所有者，但在自由城市的一场权力斗争中落败并被奴役。这是必须保持警惕的活生生教训。";
				slave.career = "an arcology owner";
				slave.muscles = random(10, 50);
				slave.heels = 1;
				slave.voice = 0;
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-80, -60), undefined, undefined, undefined, jsRandom(40, 90));
				slave.anus = 3;
				slave.weight = -20;
				slave.piercing.nipple.weight = 2;
				slave.piercing.genitals.weight = 2;
				slave.piercing.dick.weight = 2;
				slave.piercing.anus.weight = 2;
				slave.piercing.lips.weight = 2;
				slave.piercing.tongue.weight = 2;
				slave.piercing.ear.weight = 2;
				slave.piercing.nose.weight = 2;
				slave.piercing.eyebrow.weight = 2;
				slave.piercing.navel.weight = 2;
				slave.boobsTat = "rude words";
				slave.buttTat = "rude words";
				slave.vaginaTat = "rude words";
				slave.dickTat = "rude words";
				slave.lipsTat = "rude words";
				slave.anusTat = "rude words";
				slave.shouldersTat = "rude words";
				slave.armsTat = "rude words";
				slave.legsTat = "rude words";
				slave.stampTat = "rude words";
				slave.skill.penetrative = 100;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.hStyle = "shaved";
				slave.hLength = 0;
				slave.behavioralFlaw = either("odd");
				slave.custom.desc = "$His的背上布满了细密的线状疤痕，仿佛$he曾被反复鞭打得血肉模糊，用治疗剂治好后又再次遭到鞭打。";
				slave.custom.tattoo = "‘生态建筑所有者’被纹在 $his 的额头上。";
				break;
			case "d streamer":
				slave = GenerateNewSlave("XY", {maxAge: 28, disableDisability: 1});
				slave.origin = "你在拍卖会上买下了 $him。";
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是直播平台上的人气创作者，但在卷入一些争议后，打赏大幅减少。";
				slave.career = "a camgirl";
				slave.boobs = random(1, 3) * 100;
				slave.butt = random(1, 2);
				slave.muscles = random(0, 20);
				slave.lips = random(15, 25);
				slave.face = random(20, 55);
				slave.faceShape = either("androgynous", "masculine");
				slave.devotion = random(-90, -80);
				slave.trust = random(-45, -25);
				setHealth(slave, jsRandom(-45, -25), 0, 0, 0, jsRandom(20, 60));
				slave.anus = 2;
				slave.weight = 20;
				slave.piercing.ear.weight = 1;
				slave.skill.penetrative = 10;
				slave.skill.oral = 30;
				slave.skill.anal = 1;
				slave.skill.whoring = 5;
				slave.skill.entertainment = 70;
				slave.pubicHStyle = "waxed";
				slave.underArmHStyle = "waxed";
				slave.behavioralFlaw = either("arrogant", "bitchy", "odd");
				slave.custom.desc = "$He在镜头前和公开表演中十分自如，因为长期取悦$his的观众。";
		}
		return slave;
	}
};
