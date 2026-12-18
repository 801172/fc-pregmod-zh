App.Markets["Slave Shelter"] = function() {
	const el = new DocumentFragment();
	let r = [];

	const shelterSlave = getShelterSlave();

	if (shelterSlave.bought === 1) {
		App.UI.DOM.appendNewElement("span", el, ` 你本周已经购买过一个收容所奴隶了。`);
	} else {
		r.push(`你联系奴隶收容所，查看收容所正提供给一位好……的奴隶档案。`);
		if (V.PC.title === 1) {
			r.push(`Master`);
		} else {
			r.push(`Mistress`);
		}
		r.push(`愿意支付庇护所的名义安置费。接听你电话的是一位神情严厉、面容疲惫的女人，她匆匆念完免责声明：“所有庇护所奴隶均按现状提供……庇护所每周提供一名奴隶用于安置……合同禁止转售庇护所奴隶……我们保留未经通知检查已安置奴隶的权利……庇护所会追查有关虐待或转售其奴隶的报告……”`);

		App.UI.DOM.appendNewElement("span", el, r.join(" "));

		if (shelterSlave.actor === 0) {
			const possibleOrigins = [];
			possibleOrigins.push("broken");
			if (V.seeExtreme === 1) {
				possibleOrigins.push("amputee", "blind", "deaf");
				if (jsRandom(1, 100) <= V.seeDicks) {
					possibleOrigins.push("cannibal victim male");
				} else {
					possibleOrigins.push("cannibal victim female");
				}
			}
			if (jsRandom(1, 100) <= V.seeDicks) {
				possibleOrigins.push("dickpain", "gelding");
			}
			if (jsRandom(0, 99) >= V.seeDicks) {
				possibleOrigins.push("plugs", "reaction", "used whore");
				if (V.seePreg !== 0) {
					possibleOrigins.push("breeder", "broken womb");
				}
			}
			if (V.week > 80) {
				possibleOrigins.push("degraded DoL");
			}

			const origin = possibleOrigins.random();
			let pedo;
			let minAge;
			let maxAge;
			switch (origin) {
				case "broken":
					shelterSlave.actor = GenerateNewSlave(null, {disableDisability: 1});
					shelterSlave.actor.origin = "自从$he带着破碎的心智来到收容所以来，$He从未透露过任何关于$his背景的事情。";
					shelterSlave.actor.career = "a slave";
					setHealth(shelterSlave.actor, jsRandom(-30, -10));
					shelterSlave.actor.anus = 3;
					applyMindbroken(shelterSlave.actor, shelterSlave.actor.intelligence);
					break;
				case "amputee":
					shelterSlave.actor = GenerateNewSlave(null, {disableDisability: 1});
					shelterSlave.actor.origin = "不清楚为什么$his的前任主人砍掉了$his的四肢。";
					shelterSlave.actor.career = "a slave";
					removeLimbs(shelterSlave.actor, "all");
					shelterSlave.actor.devotion = jsRandom(-100, -90);
					shelterSlave.actor.trust = jsRandom(-100, -90);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.behavioralFlaw = either("hates men", "hates women", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "hates anal", "hates oral", "hates penetration");
					break;
				case "blind":
					shelterSlave.actor = GenerateNewSlave(null, {minAge: V.minimumSlaveAge, maxAge: 22, disableDisability: 1});
					shelterSlave.actor.origin = "$His的主人故意把沸水倒进$his的眼睛，使$him失明。";
					shelterSlave.actor.career = "a slave";
					eyeSurgery(shelterSlave.actor, "both", "blind");
					setEyeColor(shelterSlave.actor, "milky white");
					App.Medicine.Modification.addScar(shelterSlave.actor, "face", "burn", 2);
					shelterSlave.actor.devotion = jsRandom(-100, -90);
					shelterSlave.actor.trust = jsRandom(-100, -90);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.behavioralFlaw = "hates men";
					shelterSlave.actor.sexualFlaw = "hates oral";
					shelterSlave.actor.canRecruit = 0;
					shelterSlave.actor.overrideEyeColor = 1;
					break;
				case "deaf":
					shelterSlave.actor = GenerateNewSlave(null, {minAge: V.minimumSlaveAge, maxAge: 22, disableDisability: 1});
					shelterSlave.actor.origin = "$His的主人故意用织针刺穿$his的耳膜，使$him失聪。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.hears = -2;
					shelterSlave.actor.devotion = jsRandom(-100, -90);
					shelterSlave.actor.trust = jsRandom(-100, -90);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.behavioralFlaw = "hates men";
					shelterSlave.actor.sexualFlaw = "hates oral";
					shelterSlave.actor.canRecruit = 0;
					break;
				case "broken womb":
					shelterSlave.actor = GenerateNewSlave("XX", {minAge: 6, maxAge: 22, disableDisability: 1});
					shelterSlave.actor.origin = "$He 被发现在下层穹顶建筑中失去意识，阴道张开，腹部塌陷。不清楚 $him. 发生了什么。";
					shelterSlave.actor.career = "homeless";
					setHealth(shelterSlave.actor, jsRandom(-50, -30), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.weight = -50;
					shelterSlave.actor.vagina = 9;
					shelterSlave.actor.bellySag = 20;
					applyMindbroken(shelterSlave.actor, shelterSlave.actor.intelligence);
					break;
				case "cannibal victim male":
					if (V.pedoMode === 1) {
						pedo = 1;
					} else {
						maxAge = 42;
					}
					shelterSlave.actor = GenerateNewSlave("XY", {
						minAge: 16, maxAge: maxAge, disableDisability: 1, ageOverridesPedoMode: pedo
					});
					shelterSlave.actor.origin = "$His的前主人强迫$him割下$his的阴茎和睾丸并烹煮它们。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-100, -80);
					shelterSlave.actor.trust = jsRandom(-100, -90);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.dick = 0;
					shelterSlave.actor.foreskin = 0;
					shelterSlave.actor.balls = 0;
					shelterSlave.actor.scrotum = 0;
					shelterSlave.actor.skill.penetrative = 0;
					shelterSlave.actor.behavioralFlaw = either("anorexic", "anorexic", "anorexic", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "neglectful", "self hating");
					shelterSlave.actor.fetish = either("masochist", "none", "none");
					App.Medicine.Modification.addScar(shelterSlave.actor, "pubic mound", "$his粗暴自宫留下的疤痕");
					break;
				case "cannibal victim female":
					if (V.pedoMode === 1) {
						pedo = 1;
					} else {
						maxAge = 42;
					}
					shelterSlave.actor = GenerateNewSlave("XX", {
						minAge: 16, maxAge: maxAge, disableDisability: 1, ageOverridesPedoMode: pedo
					});
					shelterSlave.actor.origin = "$His 的前主人强迫 $him 割下 $his 的乳房并煮了它们。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-100, -80);
					shelterSlave.actor.trust = jsRandom(-100, -90);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.boobs = 10;
					shelterSlave.actor.boobsImplant = 0;
					shelterSlave.actor.boobsImplantType = "none";
					shelterSlave.actor.nipples = "tiny";
					shelterSlave.actor.behavioralFlaw = either("anorexic", "anorexic", "anorexic", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "neglectful", "self hating");
					shelterSlave.actor.fetish = either("masochist", "none", "none");
					App.Medicine.Modification.addScar(shelterSlave.actor, "left breast", "一团难看的疤痕组织");
					App.Medicine.Modification.addScar(shelterSlave.actor, "right breast", "一团难看的疤痕组织");
					break;
				case "degraded DoL":
					shelterSlave.actor = GenerateNewSlave(null, {minAge: 14, disableDisability: 1, ageOverridesPedoMode: 1});
					shelterSlave.actor.origin = "$He是一名被奴役的自由之女，在政变失败数周后被捕。$His前任主人把$him当作出气筒和飞镖靶，后来厌倦了$him，就在$his全身刺上下流字句，然后把$him扔掉了。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-100, -90);
					shelterSlave.actor.trust = jsRandom(-100, -90);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.slaveName = either("Cumbitch", "Cumbucket", "Cumdoll", "Cumgulper", "Fuckhole", "Fuckmeat", "Fuckpuppet", "Fuckslut", "Fucktoy", "Rapemeat", "Sluttypig", "Spunkbucket", "Spunkswallow", "Whorelips");
					shelterSlave.actor.slaveSurname = 0;
					shelterSlave.actor.minorInjury = either("black eye", "bruise", "split lip", 0);
					shelterSlave.actor.weight = jsRandom(-90, -30);
					shelterSlave.actor.muscles = jsRandom(-75, 0);
					shelterSlave.actor.energy = jsRandom(0, 30);
					shelterSlave.actor.fetish = either("humiliation", "humiliation", "masochist", "none", "none", "submissive");
					shelterSlave.actor.boobsTat = either("degradation", "rude words", "none");
					shelterSlave.actor.buttTat = either("degradation", "rude words", 0);
					shelterSlave.actor.lipsTat = either("degradation", "rude words", 0);
					shelterSlave.actor.anusTat = either("degradation", "rude words", 0);
					shelterSlave.actor.shouldersTat = either("degradation", "rude words", 0);
					shelterSlave.actor.armsTat = either("degradation", "rude words", 0);
					shelterSlave.actor.legsTat = either("degradation", "rude words", 0);
					shelterSlave.actor.backTat = either("degradation", "rude words", 0);
					shelterSlave.actor.stampTat = either("degradation", "rude words", 0);
					shelterSlave.actor.skill.anal = jsRandom(10, 25);
					shelterSlave.actor.anus = jsRandom(1, 4);
					if (isFertile(shelterSlave.actor) && V.seePreg !== 0) {
						shelterSlave.actor.preg = either(-3, -2, -2, -2, 0, 0, 2, 3, 4, 5);
						if (shelterSlave.actor.preg > 0) {
							shelterSlave.actor.pregSource = SID.CITIZEN;
							shelterSlave.actor.pregType = setPregType(shelterSlave.actor);
							WombImpregnate(shelterSlave.actor, shelterSlave.actor.pregType, shelterSlave.actor.pregSource, shelterSlave.actor.preg);
							discoverPregnancy(shelterSlave.actor);
						}
					}
					if (shelterSlave.actor.vagina > -1) {
						shelterSlave.actor.vagina = jsRandom(1, 4);
						shelterSlave.actor.skill.vaginal = jsRandom(10, 25);
						shelterSlave.actor.vaginaTat = either("degradation", "rude words", 0);
					}
					if (shelterSlave.actor.dick > 1) {
						shelterSlave.actor.dickTat = either("degradation", "rude words", 0);
					}
					break;
				case "gelding":
					shelterSlave.actor = GenerateNewSlave("XY", {minAge: 20, maxAge: 42, disableDisability: 1});
					shelterSlave.actor.origin = "$His 的前主人阉了 $him，并用 $him 进行肛交虐待。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-75, -60);
					shelterSlave.actor.trust = jsRandom(-100, -75);
					setHealth(shelterSlave.actor, jsRandom(-50, -30));
					shelterSlave.actor.face = jsRandom(-60, -20);
					shelterSlave.actor.dick = jsRandom(1, 2);
					shelterSlave.actor.balls = 0;
					shelterSlave.actor.anus = 4;
					shelterSlave.actor.skill.oral = 0;
					shelterSlave.actor.skill.penetrative = 0;
					shelterSlave.actor.skill.anal = 15;
					shelterSlave.actor.skill.whoring = 0;
					shelterSlave.actor.skill.entertainment = 0;
					shelterSlave.actor.skill.combat = 0;
					shelterSlave.actor.attrXY = jsRandom(40, 60);
					shelterSlave.actor.behavioralFlaw = either("anorexic", "gluttonous", "hates men", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "hates anal");
					break;
				case "dickpain":
					shelterSlave.actor = GenerateNewSlave("XY", {minAge: 20, maxAge: 42, disableDisability: 1});
					shelterSlave.actor.origin = "$His 的背景模糊不清，但似乎涉及对 $his 巨大的阴茎和睾丸的可怕虐待。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-75, -60);
					shelterSlave.actor.trust = jsRandom(-100, -75);
					setHealth(shelterSlave.actor, jsRandom(-50, -30));
					shelterSlave.actor.face = jsRandom(-60, -20);
					shelterSlave.actor.dick = jsRandom(4, 5);
					shelterSlave.actor.balls = jsRandom(4, 5);
					shelterSlave.actor.anus = 0;
					shelterSlave.actor.skill.oral = 0;
					shelterSlave.actor.skill.penetrative = 0;
					shelterSlave.actor.skill.anal = 0;
					shelterSlave.actor.skill.whoring = 0;
					shelterSlave.actor.skill.entertainment = 0;
					shelterSlave.actor.skill.combat = 0;
					shelterSlave.actor.energy = jsRandom(5, 10);
					shelterSlave.actor.attrXX = 0;
					shelterSlave.actor.behavioralFlaw = either("hates women", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic");
					break;
				case "plugs":
					shelterSlave.actor = GenerateNewSlave("XX", {minAge: 20, maxAge: 42, disableDisability: 1});
					shelterSlave.actor.origin = "$His的孔洞因长期使用塞子而被残忍地撑大。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-75, -60);
					shelterSlave.actor.trust = jsRandom(-100, -75);
					setHealth(shelterSlave.actor, jsRandom(-50, -30));
					shelterSlave.actor.vagina = 4;
					shelterSlave.actor.anus = 4;
					shelterSlave.actor.skill.oral = 15;
					shelterSlave.actor.skill.anal = 15;
					shelterSlave.actor.skill.vaginal = 15;
					shelterSlave.actor.skill.whoring = 0;
					shelterSlave.actor.skill.entertainment = 0;
					shelterSlave.actor.skill.combat = 0;
					shelterSlave.actor.behavioralFlaw = either("anorexic", "gluttonous", "odd");
					shelterSlave.actor.sexualFlaw = either("hates anal", "hates oral", "hates penetration");
					break;
				case "breeder":
					if (V.pedoMode === 1) {
						minAge = (V.fertilityAge + 6);
						pedo = 1; // Old enough to have been pregnant many times.
					} else {
						minAge = 30;
						maxAge = 42;
					}
					shelterSlave.actor = GenerateNewSlave("XX", {
						minAge: minAge, maxAge: maxAge, disableDisability: 1, ageOverridesPedoMode: pedo
					});
					shelterSlave.actor.origin = "$His的前任主人在$him多次怀孕后将其抛弃了。";
					shelterSlave.actor.career = "a breeder";
					shelterSlave.actor.devotion = jsRandom(-75, -60);
					shelterSlave.actor.trust = jsRandom(-100, -75);
					setHealth(shelterSlave.actor, jsRandom(-50, -30));
					shelterSlave.actor.preg = -2;
					shelterSlave.actor.counter.birthsTotal = 13;
					shelterSlave.actor.pregAdaptation = 60;
					shelterSlave.actor.bellySag = 10;
					shelterSlave.actor.bellySagPreg = 10;
					shelterSlave.actor.vagina = 3;
					shelterSlave.actor.skill.oral = 0;
					shelterSlave.actor.skill.anal = 0;
					shelterSlave.actor.skill.vaginal = 0;
					shelterSlave.actor.skill.whoring = 0;
					shelterSlave.actor.skill.entertainment = 0;
					shelterSlave.actor.skill.combat = 0;
					shelterSlave.actor.behavioralFlaw = either("gluttonous", "hates men", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "hates penetration", "repressed");
					break;
				case "used whore":
					shelterSlave.actor = GenerateNewSlave("XX", {
						minAge: 32, maxAge: 42, disableDisability: 1, ageOverridesPedoMode: 1
					});// 20 years of brothel service.
					shelterSlave.actor.origin = "$He在妓院服务了二十年，身体已被拖垮。";
					shelterSlave.actor.career = "a prostitute";
					shelterSlave.actor.devotion = jsRandom(-75, -60);
					shelterSlave.actor.trust = jsRandom(-100, -75);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3));
					shelterSlave.actor.face = jsRandom(-60, -20);
					shelterSlave.actor.preg = -2;
					shelterSlave.actor.vagina = 4;
					shelterSlave.actor.anus = 4;
					shelterSlave.actor.skill.oral = 35;
					shelterSlave.actor.skill.anal = 35;
					shelterSlave.actor.skill.vaginal = 35;
					shelterSlave.actor.skill.penetrative = 15;
					shelterSlave.actor.skill.whoring = 35;
					shelterSlave.actor.skill.entertainment = 15;
					shelterSlave.actor.skill.combat = 0;
					shelterSlave.actor.behavioralFlaw = either("anorexic", "gluttonous", "hates men", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "hates anal", "hates oral", "hates penetration");
					break;
				case "reaction":
					shelterSlave.actor = GenerateNewSlave(null, {disableDisability: 1});
					shelterSlave.actor.origin = "$He在因生长激素治疗出现严重不良反应后被抛弃。";
					shelterSlave.actor.career = "a slave";
					shelterSlave.actor.devotion = jsRandom(-75, -60);
					shelterSlave.actor.trust = jsRandom(-100, -75);
					setHealth(shelterSlave.actor, jsRandom(-60, -40), normalRandInt(10, 3), normalRandInt(20, 3));
					shelterSlave.actor.chem = 1000;
					if ((shelterSlave.actor.dick > 0) && (jsRandom(1, 2) === 1)) {
						shelterSlave.actor.dick = jsRandom(5, 6);
					}
					if ((shelterSlave.actor.balls > 0) && (jsRandom(1, 2) === 1)) {
						shelterSlave.actor.balls = jsRandom(5, 10);
					}
					if (jsRandom(1, 3) === 1) {
						shelterSlave.actor.boobs += 100 * jsRandom(10, 30);
					}
					if (jsRandom(1, 3) === 1) {
						shelterSlave.actor.butt += jsRandom(3, 5);
					}
					shelterSlave.actor.behavioralFlaw = either("anorexic", "gluttonous", "odd");
					shelterSlave.actor.sexualFlaw = either("apathetic", "hates anal", "hates oral", "hates penetration");
					break;
				default:
					shelterSlave.actor = GenerateNewSlave(null, {disableDisability: 1});
					throw Error(`"${origin}" not found`);
			}
		}
		const cost = sexSlaveContractCost();
		const {his} = getPronouns(shelterSlave.actor);

		App.UI.DOM.appendNewElement("p", el, `安置费为${cashFormat(cost)}。`);

		if (V.cash >= cost) {
			App.UI.DOM.appendNewElement(
				"p",
				el,
				App.UI.DOM.link(
					`购买 ${his} 奴隶契约`,
					() => {
						cashX(forceNeg(cost), "slaveTransfer", asSlave(shelterSlave.actor));
						shelterSlave.bought = 1;
						asSlave(shelterSlave.actor).origin = "你在奴隶收容所获得了 $him。" + asSlave(shelterSlave.actor).origin;
						jQuery("#slave-markets").empty().append(App.UI.newSlaveIntro(asSlave(shelterSlave.actor)));
					}
				)
			);
		} else {
			App.UI.DOM.appendNewElement("p", el, `你缺乏购买这个奴隶所需的资金。`, "note");
		}

		el.append(App.Desc.longSlave(shelterSlave.actor, {market: "generic"}));
		App.UI.DOM.appendNewElement("p", el, pronounsForSlaveProp(shelterSlave.actor, shelterSlave.actor.origin));
	}
	return el;
};
