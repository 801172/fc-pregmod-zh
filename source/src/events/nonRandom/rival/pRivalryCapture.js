/** @param {"victory"|"mercs"} condition */
globalThis.pRivalryCapture = function(condition) {
	const el = new DocumentFragment();
	let rivalType;
	const slave = createRival();
	const {his, he, him, He} = getPronouns(slave);
	let r = [];
	V.rival.state = 3; // trigger P Rival Initiation
	V.rival.prosperity = 0;
	V.rival.power = 0;
	delete V.rival.gender;

	App.Events.drawEventArt(el, slave);

	r.push(`你的`);
	if (condition === "mercs") {
		r.push(`目标很快就被送达。你礼貌地打发走${V.mercenariesTitle}的首领，细细品味`);
	} else {
		r.push(`赏金很快被领取，你得以享受到`);
	}
	r.push(`发现你的对手在……的美妙时刻`);
	if (hasBothLegs(slave)) {
		r.push(`${his} knees`);
	} else {
		r.push(`the ground`);
	}
	r.push(`在你面前，${his}头上套着黑色袋子，${his}双手被铐在${him}身后。${He}现在已是你的奴隶之一，与其他奴隶本质上并无不同。打量${him}一番，${his}垮台的原因是`);
	switch (rivalType) {
		case "expansionist shemale":
			r.push(`显而易见：${he}显然过度沉迷于自我改造。`);
			break;
		case "cum addict":
			r.push(`显而易见：有灌精膨胀和睾丸膨胀的癖好并无不妥，但把它们用在自己身上可能会上瘾。`);
			break;
		case "hung shota":
			r.push(`并不明显：${he}年轻、身材好，而且下面一点也不缺。`);
			break;
		case "masculine":
			r.push(`并不一眼可见：${he}身材很好，虽然相当男性化。`);
			break;
		case "micropenis":
			r.push(`显而易见：${he} 有一个奴隶女孩的阴茎和睾丸，而不是一个 arcology 拥有者的。`);
			break;
		case "bull dyke":
			r.push(`这一点并不一眼就能看出：尽管是女性，${he} 显然对扮演主导的性角色并不陌生，说得委婉些。`);
			break;
		case "breeder":
			r.push(`显而易见：有怀孕癖好并无不妥，但把它用在自己身上，对一座生态建筑的所有者来说并不合适。`);
			break;
		case "oppai loli":
			r.push(`显而易见：${he}年轻、缺乏经验，而且上身极其丰满。`);
			break;
		case "cow":
			r.push(`显而易见：拥有乳汁分泌和乳房膨胀的癖好本身并没有错，但将它们应用于自己时可能会变得上瘾。`);
			break;
		case "bimbo":
			r.push(`显而易见：有荡妇癖好没什么问题，但将其施加于自己身上可能会上瘾。`);
			break;
		default:
			r.push(`显而易见：${he}似乎最近染上了严重的催情药瘾。`);
	}
	el.append(r.join(" "));

	V.rival.ID = slave.ID;
	el.append(App.UI.newSlaveIntro(slave));

	return el;

	/**
	 * @returns {FC.SlaveState}
	 */
	function createRival() {
		let slave;
		const rivalTypeArray = [];
		/** @type {FC.Race} */
		let race;
		let minAge;
		let maxAge;
		let pedo;
		if (V.rival.gender === 2) {
			rivalTypeArray.push("expansionist shemale");
			rivalTypeArray.push("masculine");
			rivalTypeArray.push("micropenis");
			rivalTypeArray.push("cum addict");
			if (V.pedoMode === 1) {
				rivalTypeArray.push("hung shota");
			}
		} else {
			rivalTypeArray.push("bull dyke");
			rivalTypeArray.push("cow");
			rivalTypeArray.push("bimbo");
			rivalTypeArray.push("addict");
			if (V.seePreg === 1) {
				rivalTypeArray.push("breeder");
			}
			if (V.pedoMode === 1) {
				rivalTypeArray.push("oppai loli");
			}
		}
		rivalType = rivalTypeArray.random();

		if (V.rival.race && App.Data.misc.filterRacesPublic.has(V.rival.race)) {
			race = V.rival.race;
		}
		switch (rivalType) {
			case "expansionist shemale":
				slave = GenerateNewSlave("XY", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 100;
				slave.faceImplant = 15;
				slave.faceShape = "androgynous";
				slave.muscles = 20;
				slave.height = random(185, 215);
				slave.lips = 35;
				slave.butt = either(4, 5, 6);
				slave.boobs = either(800, 1000, 1200);
				slave.dick = 6;
				if (slave.foreskin > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = 10;
				slave.anus = 3;
				slave.vagina = -1;
				slave.weight = 20;
				slave.skill.penetrative = 100;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 100;
				slave.skill.combat = 0;
				slave.piercing.genitals.weight = 2;
				slave.piercing.nipple.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.piercing.tongue.weight = 1;
				slave.piercing.eyebrow.weight = 1;
				slave.behavioralFlaw = "odd";
				slave.behavioralQuirk = "confident";
				slave.sexualFlaw = "judgemental";
				slave.sexualQuirk = "romantic";
				slave.hStyle = "luxurious";
				slave.hLength = 80;
				break;
			case "cum addict":
				slave = GenerateNewSlave("XY", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.chem = 3000;
				slave.face = 100;
				slave.faceShape = "masculine";
				slave.muscles = 100;
				slave.height = random(185, 215);
				slave.lips = 10;
				slave.butt = 10;
				slave.boobs = either(100, 200);
				slave.dick = 6;
				slave.foreskin = 0;
				slave.balls = 300;
				slave.scrotum = 280;
				slave.anus = 3;
				slave.vagina = -1;
				slave.weight = -35;
				slave.skill.oral = 0;
				slave.skill.penetrative = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 15;
				slave.skill.entertainment = 100;
				slave.skill.combat = 0;
				slave.piercing.dick.weight = 2;
				slave.fetish = "pregnancy";
				slave.fetishStrength = 100;
				slave.behavioralFlaw = "odd";
				slave.behavioralQuirk = "confident";
				slave.sexualFlaw = "cum addict";
				slave.sexualQuirk = "size queen";
				slave.hStyle = "neat";
				slave.hLength = 20;
				break;
			case "hung shota":
				slave = GenerateNewSlave("XY", {
					minAge: V.minimumSlaveAge, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 100;
				slave.faceShape = "androgynous";
				slave.muscles = 0;
				slave.lips = 10;
				slave.butt = 0;
				slave.boobs = either(100, 200);
				slave.dick = 6;
				slave.foreskin = slave.dick;
				slave.balls = 6;
				slave.scrotum = 6;
				slave.anus = 0;
				slave.vagina = -1;
				slave.weight = -35;
				slave.skill.oral = 0;
				slave.skill.penetrative = 100;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 100;
				slave.skill.combat = 0;
				slave.piercing.dick.weight = 2;
				slave.pubertyXY = 1;
				slave.fetish = "pregnancy";
				slave.fetishStrength = 100;
				slave.behavioralFlaw = "hates men";
				slave.behavioralQuirk = "adores women";
				slave.sexualFlaw = "shamefast";
				slave.sexualQuirk = "perverted";
				slave.hLength = 20;
				break;
			case "masculine":
				slave = GenerateNewSlave("XY", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 55;
				slave.faceImplant = 0;
				slave.faceShape = "masculine";
				slave.muscles = either(20, 50, 100);
				slave.height = random(185, 195);
				slave.butt = either(2, 3);
				slave.boobs = either(100, 200);
				slave.dick = 5;
				if (slave.foreskin > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = 5;
				slave.anus = 0;
				slave.vagina = -1;
				slave.weight = 0;
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 100;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 15;
				slave.skill.combat = 40;
				slave.behavioralFlaw = "hates men";
				slave.behavioralQuirk = "fitness";
				slave.sexualFlaw = "hates anal";
				slave.sexualQuirk = "perverted";
				slave.hStyle = "neat";
				slave.hLength = 5;
				break;
			case "micropenis":
				slave = GenerateNewSlave("XY", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 55;
				slave.faceImplant = 0;
				slave.faceShape = "masculine";
				slave.muscles = 0;
				slave.height = random(145, 160);
				slave.butt = either(2, 4);
				slave.boobs = either(100, 400);
				slave.dick = 1;
				if (slave.foreskin > 0) {
					slave.foreskin = slave.dick;
				}
				slave.balls = 2;
				slave.anus = 1;
				slave.vagina = -1;
				slave.weight = 100;
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 10;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 15;
				slave.skill.combat = 0;
				slave.behavioralFlaw = "hates men";
				slave.behavioralQuirk = "insecure";
				slave.sexualFlaw = "shamefast";
				slave.sexualQuirk = "perverted";
				slave.hStyle = "neat";
				slave.hLength = 5;
				break;
			case "bull dyke":
				slave = GenerateNewSlave("XX", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 55;
				slave.faceImplant = 0;
				slave.faceShape = "androgynous";
				slave.muscles = 100;
				slave.height = random(185, 195);
				slave.lipsImplant = 10;
				slave.lips = 35;
				slave.buttImplant = 1;
				slave.butt += slave.buttImplant;
				slave.buttImplantType = "normal";
				slave.boobs -= 100;
				slave.boobsImplant = either(400, 600, 800);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				slave.clit = 2;
				slave.anus = 1;
				slave.vagina = 1;
				slave.preg = 0;
				slave.contraceptives = 1;
				slave.skill.vaginal = 15;
				slave.skill.penetrative = 65;
				slave.skill.oral = 0;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.skill.combat = 40;
				slave.piercing.genitals.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.behavioralFlaw = "hates men";
				slave.behavioralQuirk = "fitness";
				slave.sexualFlaw = "hates penetration";
				slave.sexualQuirk = "unflinching";
				slave.hStyle = "neat";
				slave.hLength = 5;
				break;
			case "breeder":
				if (V.pedoMode === 1) {
					minAge = (V.fertilityAge + 6);
					pedo = 1;
					/* Old enough to have been pregnant many times. */
				} else {
					minAge = 18;
					maxAge = 42;
				}
				slave = GenerateNewSlave("XX", {
					minAge: minAge, maxAge: maxAge, ageOverridesPedoMode: pedo, race: race, disableDisability: 1
				});
				slave.pubertyXX = 1;
				slave.face = 100;
				slave.faceImplant = 0;
				slave.faceShape = "sensual";
				slave.muscles = 50;
				slave.lips = 35;
				slave.butt = either(6, 7, 8);
				slave.boobs = 5000;
				slave.nipples = "huge";
				slave.lactation = 1;
				slave.lactationDuration = 2;
				slave.anus = 1;
				slave.preg = 25;
				if (V.seeHyperPreg === 1) {
					slave.geneticQuirks.uterineHypersensitivity = 2;
					slave.vagina = 10;
					slave.pregType = random(20, 35);
					slave.counter.birthsTotal = random(120, 180);
					slave.bellySag = 30;
					slave.bellySagPreg = 30;
					slave.pregAdaptation = slave.counter.birthsTotal * 2;
				} else {
					const UHSchance = Math.random();
					if (UHSchance > 0.9) {
						slave.geneticQuirks.uterineHypersensitivity = 2;
					} else if (UHSchance > 0.6 && slave.geneticQuirks.uterineHypersensitivity !== 2) {
						slave.geneticQuirks.uterineHypersensitivity = 1;
					}
					slave.vagina = 5;
					slave.pregType = either(3, 3, 4, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 8);
					slave.counter.birthsTotal = random(18, 27);
					slave.bellySag = 2;
					slave.bellySagPreg = 2;
					slave.pregAdaptation = (random(60, 100) + (slave.counter.birthsTotal * slave.geneticQuirks.uterineHypersensitivity));
				}
				slave.pregWeek = slave.preg;
				SetBellySize(slave);
				discoverPregnancy(slave, true);
				slave.skill.vaginal = 100;
				slave.skill.penetrative = 0;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 35;
				slave.skill.entertainment = 15;
				slave.skill.combat = 0;
				slave.fetish = "pregnancy";
				slave.fetishStrength = 1000;
				slave.behavioralFlaw = "odd";
				slave.behavioralQuirk = "adores men";
				slave.sexualFlaw = "breeder";
				slave.sexualQuirk = "caring";
				slave.hStyle = "luxurious";
				slave.hLength = 80;
				break;
			case "oppai loli":
				slave = GenerateNewSlave("XX", {
					minAge: V.minimumSlaveAge, maxAge: 12, race: race, disableDisability: 1
				});
				slave.face = 100;
				slave.faceImplant = 0;
				slave.faceShape = "cute";
				slave.muscles = 20;
				slave.weight = 60;
				slave.lips = 10;
				slave.butt = 1;
				slave.hips = -1;
				slave.shoulders = -2;
				slave.boobs = 7000;
				slave.natural.boobs = 10000;
				slave.nipples = "huge";
				slave.anus = 0;
				slave.vagina = 0;
				slave.preg = 0;
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 15;
				slave.skill.combat = 0;
				slave.behavioralFlaw = "odd";
				slave.behavioralQuirk = "insecure";
				slave.sexualFlaw = "shamefast";
				slave.sexualQuirk = "tease";
				slave.hStyle = "tails";
				slave.hLength = 40;
				break;
			case "cow":
				slave = GenerateNewSlave("XX", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 55;
				slave.faceImplant = 0;
				slave.faceShape = "cute";
				slave.muscles = 50;
				slave.height = random(185, 195);
				slave.lips = 35;
				slave.butt = either(6, 7, 8);
				slave.boobs = 30000;
				slave.weight = random(100, 160);
				slave.nipples = "huge";
				slave.lactation = 2;
				slave.lactationDuration = 2;
				slave.anus = 1;
				slave.vagina = 2;
				slave.preg = 0;
				slave.skill.vaginal = 15;
				slave.skill.penetrative = 0;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 15;
				slave.skill.combat = 0;
				slave.behavioralFlaw = "odd";
				slave.behavioralQuirk = "insecure";
				slave.sexualFlaw = "breast growth";
				slave.sexualQuirk = "perverted";
				slave.hStyle = "neat";
				slave.hLength = 5;
				break;
			case "bimbo":
				slave = GenerateNewSlave("XX", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 100;
				slave.faceImplant = 65;
				slave.faceShape = "sensual";
				slave.muscles = 0;
				slave.height = random(180, 190);
				slave.lipsImplant = 2;
				slave.lips = random(25, 55);
				slave.buttImplant = 2;
				slave.butt += slave.buttImplant;
				slave.buttImplantType = "normal";
				slave.boobsImplant = either(600, 800, 1000);
				slave.boobs += slave.boobsImplant;
				slave.boobsImplantType = "normal";
				slave.anus = 2;
				slave.vagina = 1;
				slave.preg = 0;
				slave.contraceptives = 1;
				slave.skill.vaginal = 100;
				slave.skill.penetrative = 35;
				slave.skill.oral = 100;
				slave.skill.anal = 35;
				slave.skill.whoring = 35;
				slave.skill.entertainment = 35;
				slave.skill.combat = 0;
				slave.piercing.genitals.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.behavioralFlaw = "arrogant";
				slave.behavioralQuirk = "insecure";
				slave.sexualFlaw = "crude";
				slave.sexualQuirk = "caring";
				slave.hStyle = "tails";
				slave.hLength = 80;
				break;
			default:
				slave = GenerateNewSlave("XX", {
					minAge: 18, maxAge: 42, race: race, disableDisability: 1
				});
				slave.face = 100;
				slave.faceImplant = 15;
				slave.muscles = 0;
				slave.lips = 35;
				slave.butt += random(1, 3);
				slave.boobs += 200 * random(1, 3);
				slave.natural.boobs = slave.boobs;
				slave.anus = 4;
				slave.vagina = 4;
				if (V.seePreg === 1) {
					slave.preg = 2;
					slave.pregWeek = slave.preg;
					slave.pregType = setPregType(slave);
					SetBellySize(slave);
					discoverPregnancy(slave);
				}
				slave.skill.vaginal = 100;
				slave.skill.penetrative = 100;
				slave.skill.oral = 100;
				slave.skill.anal = 100;
				slave.skill.whoring = 100;
				slave.skill.entertainment = 0;
				slave.skill.combat = 0;
				slave.piercing.genitals.weight = 1;
				slave.piercing.ear.weight = 1;
				slave.behavioralFlaw = "bitchy";
				slave.behavioralQuirk = "funny";
				slave.sexualFlaw = "crude";
				slave.sexualQuirk = "size queen";
				slave.hStyle = "neat";
				slave.hLength = 80;
				slave.addict = 10;
		}
		slave.intelligence = 100;
		slave.intelligenceImplant = 30;
		slave.devotion = -20;
		slave.trust = -10;
		slave.origin = "$He曾经和你一样，也是一位生态建筑所有者。";
		slave.career = "an arcology owner";
		slave.prestige = 3;
		slave.prestigeDesc = "你使 $him 破产并沦为奴隶，以报复 $his 参与自由之女对你生态建筑群的袭击。";
		setHealth(slave, 100, 0, 0, 0, jsRandom(10, 30));
		if (slave.physicalAge > 35) {
			applyAgeImplant(slave);
		}
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		if (V.menstruation === 1 && isFertile(slave, true)) {
			slave.fertPeak = jsEither([0, 0, 0, 1, 2, 3]); // gives a higher chance for them to be on a risky week
		}
		return slave;
	}
};
