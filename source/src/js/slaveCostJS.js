// cSpell:ignore herms

/** Calculate the minimum slave cost for a given market
 * @param {boolean} [includeLaws=false]
 * @returns {number}
 */
globalThis.minimumSlaveCost = function(includeLaws = false) {
	let value = 3000;

	if (V.terrain === "urban") {
		value = 2000;
	} else if (V.terrain === "marine") {
		value = 2500;
	}
	if (V.PC.career === "gang") {
		value -= 1000;
	} else if (V.PC.career === "hoodlum") {
		value -= 750;
	} else if (V.PC.career === "street urchin") {
		value -= 500;
	}

	if (includeLaws) {
		if (V.policies.SMR.basicSMR === 1) {
			value += 500;
		}
		if (V.policies.SMR.healthInspectionSMR === 1) {
			value += 500;
		}
		if (V.policies.SMR.educationSMR === 1) {
			value += 500;
		}
		if (V.policies.SMR.frigiditySMR === 1) {
			value += 500;
		}
		if (V.policies.SMR.honestySMR === 1) {
			value += 500;
		}
		value += policies.countEugenicsSMRs() * 500;

		if (V.policies.SMR.weightSMR === 1) {
			value += 3000;
		}
		if (V.policies.SMR.beauty.basicSMR === 1) {
			value += 3000;
		}
		if (V.policies.SMR.beauty.qualitySMR === 1) {
			value += 10000;
		}
		if (V.policies.SMR.height.basicSMR !== 0) {
			value += 5000;
		}
		if (V.policies.SMR.height.advancedSMR !== 0) {
			value += 10000;
		}
		if (V.policies.SMR.intelligence.basicSMR === 1) {
			value += 2000;
		}
		if (V.policies.SMR.intelligence.qualitySMR === 1) {
			value += 10000;
		}

		const FS = [
			'FSPaternalistSMR', 'FSBodyPuristSMR', 'FSTransformationFetishistSMR',
			'FSYouthPreferentialistSMR', 'FSMaturityPreferentialistSMR', 'FSSlimnessEnthusiastSMR',
			'FSAssetExpansionistSMR', 'FSPastoralistSMR', 'FSPhysicalIdealistSMR',
			'FSHedonisticDecadenceSMR', 'FSEgyptianRevivalistSMR', 'FSEdoRevivalistSMR',
			'FSArabianRevivalistSMR', 'FSChineseRevivalistSMR', 'FSNeoImperialistSMR', `FSAntebellumRevivalistSMR`
		];
		for (const key of FS) {
			if (V.arcologies[0][key]) {
				value += 500;
			}
		}
	}

	return value;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {Array<{text:string, value: number}>}
 */
globalThis.BeautyArray = function(slave) {
	const arcology = V.arcologies[0];
	const arcologyInfo = new App.Utils.Arcology(arcology);
	let beauty = 0;
	let retval = [];

	const FSValues = clampFSValues();

	calcInitBeauty(slave);
	if (slave.fuckdoll === 0) {
		adjustBeauty("不是玩偶", (30));
		calcIntelligenceBeauty(slave);
		calcFaceBeauty(slave);
		calcTeethBeauty(slave);
		calcModBeauty(slave);
		calcCosmeticsBeauty(slave);
		calcFSNotFuckdollBeauty(slave);
		calcMiscNotFuckdollBeauty(slave);
	}
	calcHeightBeauty(slave);
	if (slave.dick > 0) {
		calcDickBeauty(slave);
	}
	if (slave.balls > 0) {
		calcBallsBeauty(slave);
	}
	calcButtBeauty(slave);
	calcHipsBeauty(slave);
	calcBoobsBeauty(slave);
	calcWeightBeauty(slave);
	calcMusclesBeauty(slave);
	calcBodyHairBeauty(slave);
	calcImplantBeauty(slave);
	if (arcology.FSRepopulationFocus > 40) {
		calcRepopulationPregBeauty(slave);
		if (V.menstruation === 1) {
			calcPregCycleBeauty(slave);
		}
	} else if (arcology.FSRepopulationFocusPregPolicy === 1) {
		calcTrendyPregBeauty(slave);
	} else if (arcology.FSRestart > 40) {
		calcRestartPregBeauty(slave);
	}
	if (arcology.FSRepopulationFocusMilfPolicy === 1) {
		calcTrendyMilfBeauty(slave);
	}
	if (arcology.FSGenderRadicalistLawFuta !== 0) {
		calcFutaLawBeauty(slave);
	}
	calcBodyProportionBeauty(slave);
	calcVoiceBeauty(slave);
	calcLimbsBeauty(slave);
	calcPubertyBeauty(slave);
	calcFSMiscBeauty(slave);

	calcPurityBeauty(slave);
	calcPhysiqueBeauty(slave);
	if (arcology.FSSlimnessEnthusiastLaw === 1) {
		calcSlimBeauty(slave);
	}
	if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
		calcGenderLawBeauty(slave);
	}

	calcMultipliersBeauty(slave);

	return retval;

	/** FS values are deliberately unclamped during endweek because we need to accumulate before clamping,
	 *  but we can't let out-of-bounds FS values affect beauty, so we clamp them all locally
	 * @returns {Record<FC.FutureSociety, number>}
	 */
	function clampFSValues() {
		let values = {};
		for (const fs of App.Data.FutureSociety.fsNames) {
			values[fs] = Math.clamp(arcology[fs] || 0, 0, 100);
		}
		return /** @type {Record<FC.FutureSociety, number>} */(values);
	}

	function adjustBeauty(text, beautyChange) {
		if (beautyChange) {
			retval.push({text: text, value: beautyChange});
			beauty += beautyChange;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcInitBeauty(slave) {
		adjustBeauty("所有奴隶的基础价值", 120);
		adjustBeauty("Waist", -(slave.waist / 20));
		adjustBeauty("Lips", (slave.lips / 10));
		adjustBeauty("Clit", (slave.clit));
		if (slave.anus > 3) {
			adjustBeauty("Anus", -(10 + (slave.anus * 2))); /* -20 */
		}
		if (slave.vagina > 3) {
			adjustBeauty("Vagina", -(10 + (slave.vagina * 2))); /* -20 */
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcIntelligenceBeauty(slave) {
		if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			adjustBeauty("智力：奴隶专业度", ((FSValues.FSSlaveProfessionalism / 10) * (slave.intelligence / 10))); /* 100 */
		} else if (arcologyInfo.fsActive('FSIntellectualDependency')) {
			adjustBeauty("智力：智力依赖", -((FSValues.FSIntellectualDependency / 10) * ((slave.intelligence + slave.intelligenceImplant) / 20))); /* 65 */
		} else if (arcologyInfo.fsActive('FSDegradationist')) {
			adjustBeauty("智力：退化主义", -((FSValues.FSDegradationist / 10) * ((slave.intelligence + slave.intelligenceImplant) / 50))); /* 20 */
		} else {
			adjustBeauty("Intelligence: 将军", ((slave.intelligence + slave.intelligenceImplant) / 10)); /* -10 to 13 */
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcHeightBeauty(slave) {
		if (arcologyInfo.fsActive('FSPetiteAdmiration')) {
			if (arcology.FSPetiteAdmirationLaw2 === 1) {
				if (heightPass(slave)) {
					adjustBeauty("身高：娇小赞美：相对身高", ((Height.mean(slave) - slave.height) * (FSValues.FSPetiteAdmiration / 50)));
				} else {
					adjustBeauty("身高：娇小赞美：相对身高", -((slave.height - Height.mean(slave)) * (FSValues.FSPetiteAdmiration / 50)));
				}
			} else {
				if (heightPass(slave)) {
					const ageDiv = (slave.physicalAge >= 16) ? 1 : (16 - slave.physicalAge); // this could probably be better, but bad at math. Intent is for younger, and thus naturally shorter than the threshold, slaves receive a weaker bonus.
					adjustBeauty("身高：娇小赞美", ((161 - slave.height) * ((FSValues.FSPetiteAdmiration / 50) + 0.5) / ageDiv));
				} else if (slave.height >= 170) {
					adjustBeauty("身高：娇小赞美", -((slave.height - 169) * (FSValues.FSPetiteAdmiration / 50)));
				}
			}
		} else if (arcologyInfo.fsActive('FSStatuesqueGlorification')) {
			if (arcology.FSStatuesqueGlorificationLaw2 === 1) {
				if (heightPass(slave)) {
					adjustBeauty("身高：高大颂扬：相对身高", ((slave.height - Height.mean(slave)) * (FSValues.FSStatuesqueGlorification / 50)));
				} else {
					adjustBeauty("身高：高大颂扬：相对身高", -((Height.mean(slave) - slave.height) * (FSValues.FSStatuesqueGlorification / 50)));
				}
			} else {
				const effectiveHeight = slave.height + shoeHeight(slave);
				if (heightPass(slave)) {
					adjustBeauty("身高：高大颂扬", ((effectiveHeight - 169) * ((FSValues.FSStatuesqueGlorification / 50) + 0.5)));
				} else {
					adjustBeauty("身高：高大颂扬", -(((FSValues.FSStatuesqueGlorification / 10) + (170 - effectiveHeight)) * 2));
				}
			}
		} else {
			adjustBeauty("Height: 将军", ((slave.height - 160) / 10));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFaceBeauty(slave) {
		adjustBeauty("Face", (slave.face / 5));
		switch (slave.faceShape) {
			case "masculine":
				if (arcologyInfo.fsActive('FSGenderRadicalist')) {
					adjustBeauty("男性面容：性别激进主义", -((2 - (FSValues.FSGenderRadicalist / 25)) * (slave.face / 30)));
				} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
					adjustBeauty("男性面容：性别原教旨主义", -((2 + (FSValues.FSGenderFundamentalist / 25)) * (slave.face / 30)));
				} else {
					adjustBeauty("Masculine Face: 将军", -(2 * (slave.face / 30)));
				}
				break;
			case "androgynous":
				if (arcologyInfo.fsActive('FSGenderRadicalist')) {
					adjustBeauty("中性面容：性别激进分子", (2 - ((1 - (FSValues.FSGenderRadicalist / 25)) * (slave.face / 30))));
				} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
					adjustBeauty("中性面容：性别原教旨主义者", (2 - ((1 + (FSValues.FSGenderFundamentalist / 25)) * (slave.face / 30))));
				} else {
					adjustBeauty("Androgynous Face: 将军", (2 - (slave.face / 30)));
				}
				break;
			case "exotic":
				adjustBeauty("Exotic Face: 将军", (2 * (slave.face / 30)));
				break;
			case "feline":
				adjustBeauty("Feline Face: 将军", (2 * (slave.face / 30)));
				break;
			case "sensual":
				adjustBeauty("Sensual Face: 将军", (2 + (slave.face / 30)));
				break;
			case "cute":
				adjustBeauty("Cute Face: 将军", (8 / 3));
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcTeethBeauty(slave) {
		switch (slave.teeth) {
			case "crooked":
				adjustBeauty("Teeth", -(3));
				break;
			case "gapped":
			case "fang":
				if (slave.faceShape === "cute") {
					adjustBeauty("Teeth", (1));
				} else {
					adjustBeauty("Teeth", -(1));
				}
				break;
			case "straightening braces":
			case "cosmetic braces":
				if (slave.visualAge.isBetween(14, 18) && !FutureSocieties.isActive('FSMaturityPreferentialist', arcology)) {
					adjustBeauty("Teeth", (1));
				}
				break;
			case "removable":
				if (V.policies.gumjobFetishism === 1) {
					adjustBeauty("牙齿：牙龈工作癖", (15));
				} else {
					adjustBeauty("Teeth", -(1));
				}
				break;
			case "pointy":
			case "fangs":
			case "baby":
			case "mixed":
				adjustBeauty("Teeth", -(1));
				break;
		}
		if (V.policies.gumjobFetishism === 1) {
			if (slave.teeth !== "removable") {
				adjustBeauty("牙齿：牙龈工作癖", -(5));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcModBeauty(slave) {
		const modScore = SlaveStatsChecker.modScore(slave);
		if (arcology.FSTransformationFetishist > 20 || arcology.FSDegradationist > 20) {
			if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
				adjustBeauty("改装：大量", (8 + (modScore.total * 0.25)));
			} else if (modScore.total > 7) {
				adjustBeauty("改装：一些", (modScore.total - 7));
			}
		} else if (arcology.FSBodyPurist > 20 || arcology.FSPaternalist > 20) {
			if (modScore.total <= 7) {
				adjustBeauty("改装：少量：身体纯粹主义 / 父权主义", (10));
			} else {
				adjustBeauty("改装：身体纯粹主义", (15 - modScore.total));
			}
		} else {
			if (modScore.total <= 7) {
				adjustBeauty("改装：少量", (modScore.total));
			} else if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
				adjustBeauty("改装：大量", (11));
			} else {
				adjustBeauty("Modded", (7 + (0.5 * (modScore.total - 7))));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcCosmeticsBeauty(slave) {
		if (V.rep > 10000 || V.rep < 5000) {
			const brands = App.Medicine.Modification.brandRecord(slave);
			if (Object.values(brands).includes(V.brandDesign.official)) {
				if (V.rep > 10000) {
					adjustBeauty("品牌：著名", (1));
				} else if (V.rep < 5000) {
					adjustBeauty("品牌：非著名者", -(1));
				}
			}
		}
		if (slave.minorInjury !== 0) {
			adjustBeauty("轻伤", -(2));
		}
		const scars = App.Medicine.Modification.scarRecord(slave);
		for (const bodypart of Object.keys(scars)) {
			if (scars[bodypart].surgical > 0) {
				adjustBeauty("Scar", -(scars[bodypart].surgical));
			}
		}
		if (slave.nails > 0) {
			adjustBeauty("Nails", (1));
		}
		if (slave.makeup === 0) {
			if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
				if (slave.face > 10) {
					adjustBeauty("身体纯粹主义者：无妆容的美", 2);
				} else {
					adjustBeauty("身体纯粹主义者：无妆容的诚实", 1);
				}
			}
		} else {
			if (FutureSocieties.isActive('FSDegradationist', arcology) && slave.makeup > 1) {
				adjustBeauty("堕落主义者：浓妆", 2);
			} else if (FutureSocieties.isActive('FSBodyPurist', arcology)) {
				if (slave.makeup > 1) {
					adjustBeauty("身体纯粹主义者：丑陋的妆容", -1);
				} else {
					// no bonus or penalty for light makeup in Body Purist arcologies
				}
			} else {
				adjustBeauty("Makeup", 1);
			}
		}
		switch (slave.markings) {
			case "birthmark":
				if (slave.face > 40) {
					adjustBeauty("美人痣：美丽的脸", 6);
				} else if (slave.face < -10) {
					adjustBeauty("美痣：丑陋面容", -6);
				}
				break;
			case "birthmark":
				if (slave.prestige > 0 || slave.porn.prestige > 1) {
					adjustBeauty("胎记：显赫", 4);
				} else {
					adjustBeauty("胎记：不显赫", -4);
				}
				break;
			case "freckles":
			case "freckles":
				if (App.Medicine.Modification.naturalSkins.includes(slave.skin) && skinToneLevel(slave.skin).isBetween(5, 10)) {
					adjustBeauty("Freckles", 2);
					if (App.Data.misc.redheadColors.includes(slave.hColor)) {
						adjustBeauty("雀斑：红发", 2);
					}
				}
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFSNotFuckdollBeauty(slave) {
		if (arcologyInfo.fsActive('FSSupremacist')) {
			if (slave.race === arcology.FSSupremacistRace) {
				adjustBeauty("至上主义种族", ((FSValues.FSSupremacist / 3) + (arcology.FSSupremacistLawME * 10)));
			}
		}
		if (arcologyInfo.fsActive('FSSubjugationist')) {
			if (slave.race === arcology.FSSubjugationistRace) {
				adjustBeauty("劣等种族", -((FSValues.FSSubjugationist / 2) - (arcology.FSSubjugationistLawME * 10)));
			}
		}
		if (arcology.FSGenderFundamentalistLawBimbo === 1) { // TODO: Needs review in light of miseducation
			if (slave.intelligenceImplant === 0) {
				adjustBeauty("未受教育：傻瓜法：性别原教旨主义", (30));
			} else if (slave.intelligenceImplant > 15) {
				adjustBeauty("受过教育：傻瓜法：性别原教旨主义", -(slave.intelligenceImplant * 3));
			} else {
				adjustBeauty("低教育/受错误教育：傻瓜法律：性别原教旨主义", -(Math.abs(slave.intelligenceImplant * 1.5)));
			}
		} else if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			if (slave.intelligenceImplant >= 30) {
				adjustBeauty("高教育：专业主义", (5 + (FSValues.FSSlaveProfessionalism / 10))); /* 15 */
			} else if (slave.intelligenceImplant >= 15) {
				adjustBeauty("受教育：专业主义", (FSValues.FSSlaveProfessionalism / 20)); /* 5 */
			} else {
				adjustBeauty("低教育/受错误教育：专业主义", -(((FSValues.FSSlaveProfessionalism / 10) * 3) - slave.intelligenceImplant)); /* -30 */
			}
		} else if (arcologyInfo.fsActive('FSIntellectualDependency')) {
			if (slave.intelligenceImplant > 15) {
				adjustBeauty("受教育：智力依赖", -((FSValues.FSIntellectualDependency / 10) * (slave.intelligenceImplant / 10))); /* -30 */
			}
		}
		if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			adjustBeauty("有技能：奴隶专业主义", ((FSValues.FSSlaveProfessionalism / 50) * ((slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.anal + slave.skill.vaginal + adjustedPenSkill(slave)) / 100))); /* 10 */
		}
		if (arcologyInfo.fsActive('FSYouthPreferentialist')) {
			if (slave.visualAge < 30) {
				adjustBeauty("年龄：青年优先主义", Math.clamp(((FSValues.FSYouthPreferentialist / 2) + (arcology.FSYouthPreferentialistLaw * 10)) - Math.round(Math.abs(slave.visualAge - V.idealAge) * 2.222), 0, 60)); /* max 60 */
			}
		} else if (arcologyInfo.fsActive('FSMaturityPreferentialist')) {
			if (slave.visualAge >= 30 && slave.visualAge < 60) {
				adjustBeauty("年龄：成熟优先主义", Math.clamp(((FSValues.FSMaturityPreferentialist / 2) + (arcology.FSMaturityPreferentialistLaw * 10)) - Math.round(Math.abs(slave.visualAge - V.idealAge) * 2.222), 0, 60)); /* max 60 */
			}
		}
		if (arcology.FSBodyPurist > 20) {
			/* bonus for virgin slaves */
			if (slave.vagina === 0 && slave.counter.reHymen === 0) {
				adjustBeauty("处女：身体纯粹主义者", (30 * (FSValues.FSBodyPurist / 100)));
			} else if (slave.vagina === 0) {
				adjustBeauty("处女：身体纯粹主义者", (5 * (FSValues.FSBodyPurist / 100)));
			}

			if (slave.anus === 0 && slave.counter.anal === 0) {
				adjustBeauty("纯洁的肛门处女：身体纯粹主义者", (30 * (FSValues.FSBodyPurist / 100)));
			} else if (slave.anus === 0) {
				adjustBeauty("肛门处女：身体纯粹主义者", (5 * (FSValues.FSBodyPurist / 100)));
			}
		}
		if (arcologyInfo.fsActive('FSEdoRevivalist')) {
			if (slave.nationality === "Japanese" || slave.nationality === "Edo Revivalist") {
				adjustBeauty("国籍：日本：江户复兴主义者", (FSValues.FSEdoRevivalist / 2));
			} else if (slave.race === "asian") {
				adjustBeauty("人种：亚洲：江户复兴主义者", (FSValues.FSEdoRevivalist / 5));
			} else {
				adjustBeauty("非亚洲人也非日本人：江户复兴主义者", -(FSValues.FSEdoRevivalist / 4));
			}
			if (V.language === "Japanese" && canTalk(slave)) {
				if (slave.accent > 1) {
					adjustBeauty("重口音：江户复兴者", -(FSValues.FSEdoRevivalist / 2));
				} else if (slave.accent > 0) {
					adjustBeauty("口音：江户复兴者", -(FSValues.FSEdoRevivalist / 5));
				} else {
					adjustBeauty("无口音：江户复兴者", (FSValues.FSEdoRevivalist / 10));
				}
			}
		} else if (arcologyInfo.fsActive('FSChineseRevivalist')) {
			if (slave.nationality === "Chinese" || slave.nationality === "Ancient Chinese Revivalist") {
				adjustBeauty("国籍：中国：中国复兴者", (FSValues.FSChineseRevivalist / 2));
			} else if (slave.race === "asian") {
				adjustBeauty("人种：亚洲：中国复兴者", (FSValues.FSChineseRevivalist / 5));
			} else {
				adjustBeauty("非亚洲非中国：中国复兴者", -(FSValues.FSChineseRevivalist / 4));
			}
			if (V.language === "Chinese" && canTalk(slave)) {
				if (slave.accent > 1) {
					adjustBeauty("重口音：中国复兴者", -(FSValues.FSChineseRevivalist / 2));
				} else if (slave.accent > 0) {
					adjustBeauty("外语口音：中国复兴派", -(FSValues.FSChineseRevivalist / 5));
				} else {
					adjustBeauty("无口音：中国复兴派", (FSValues.FSChineseRevivalist / 10));
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcMiscNotFuckdollBeauty(slave) {
		adjustBeauty(`健康：健康 (${slave.health.health})`, (Math.min(slave.health.health, 100) / 5));
		adjustBeauty(`健康：疲倦 (${slave.health.health})`, -(Math.trunc(slave.health.tired / 20)));
		if (slave.health.tired > 80) {
			adjustBeauty("健康：极度疲倦", -2);
		} else if (slave.health.tired > 50) {
			adjustBeauty("健康：非常疲倦", -1);
		}
		adjustBeauty(`健康：生病 (${slave.health.illness})`, -(Math.pow(slave.health.illness, 2)));
		adjustBeauty(`声音音高`, (slave.voice));
		adjustBeauty(`技能：娱乐（${slave.skill.entertainment}）`, (slave.skill.entertainment / 10));
		adjustBeauty(`技能：卖淫（${slave.skill.whoring}）`, (slave.skill.whoring / 10));
		const ageBeautyPenaltyOffset = slave.visualAge - V.idealAge === 0 ? 0 : 9;
		adjustBeauty(`年龄：视觉年龄（${slave.visualAge}）`, -((3 * Math.abs(slave.visualAge - V.idealAge)) + ageBeautyPenaltyOffset));
		if (App.Data.Careers.General.entertainment.includes(slave.career)) {
			adjustBeauty("职业：娱乐", (20));
		} else if (V.week - slave.weekAcquired >= 20 && slave.skill.entertainment >= 100) {
			adjustBeauty("经验：娱乐", (10));
		}
		if (V.racialAttractivenessBonus === 2 && !FutureSocieties.isActive("FSSupremacist") && slave.race === arcology.FSSupremacistRace) {
			const preferredRace = App.Data.misc.filterRaces.get(arcology.FSSupremacistRace);
			if (slave.origRace === arcology.FSSupremacistRace) {
				adjustBeauty(`地区偏好：${preferredRace}`, 4);
			} else {
				adjustBeauty(`地区偏好：假 ${preferredRace}`, 2);
			}
		} else if (V.racialAttractivenessBonus === 1) {
			if (slave.race === "white") {
				if (slave.origRace === "white") {
					adjustBeauty("白人女孩就是这样", 4);
				} else {
					adjustBeauty("假白人女孩会说", 2);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcDickBeauty(slave) {
		if (arcology.FSAssetExpansionist > 20 && !arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.dick >= 20) {
				adjustBeauty("巨大阴茎：资产扩张主义者", (17 + (slave.dick * (FSValues.FSAssetExpansionist / 500)))); /* 23 */
			} else if (slave.dick >= 10) {
				adjustBeauty("巨大阴茎：资产扩张主义者", (10 + (slave.dick * (FSValues.FSAssetExpansionist / 300)))); /* 16.3 */
			} else if (slave.dick > 6) {
				adjustBeauty("大阴茎：资产扩张主义者", (slave.dick * (1 + (FSValues.FSAssetExpansionist / 100)))); /* 10 */
			}
		} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.dick > 0) {
				if (slave.genes === "XY") {
					adjustBeauty("阴茎：性别原教旨主义者", Math.min(5, (-1 + slave.dick)));
				} else {
					adjustBeauty("阴茎：性别原教旨主义者", -(3 * slave.dick));
				}
			}
		} else if (arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (slave.dick > 20) {
				adjustBeauty("巨大阴茎：性别激进主义者", (20 + (slave.dick * (FSValues.FSGenderRadicalist / 400)))); /* 27.5 */
			} else if (slave.dick >= 10) {
				adjustBeauty("巨大阴茎：性别激进主义者", (10 + (slave.dick * (FSValues.FSGenderRadicalist / 200)))); /* 20 */
			} else if (slave.dick > 0) {
				adjustBeauty("阴茎：性别激进主义者", (slave.dick * (1 + (FSValues.FSGenderRadicalist / 100)))); /* 10 */
			}
		} else {
			// this will need to be split into male/female in the future
			adjustBeauty("Dick: 将军", -(2 * slave.dick));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcBallsBeauty(slave) {
		if (arcology.FSAssetExpansionist > 20 && !arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.balls > 100) {
				adjustBeauty("非人之球：资产扩张主义者", (41 + (slave.balls * (FSValues.FSAssetExpansionist / 500)))); /* 66 */
			} else if (slave.balls > 80) {
				adjustBeauty("巨大之球：资产扩张主义者", (16 + (slave.balls * (FSValues.FSAssetExpansionist / 400)))); /* 41 */
			} else if (slave.balls > 60) {
				adjustBeauty("硕大之球：资产扩张主义者", (6 + (slave.balls * (FSValues.FSAssetExpansionist / 800)))); /* 16 */
			} else if (slave.balls > 10) {
				adjustBeauty("大球：资产扩张主义者", (slave.balls * (FSValues.FSAssetExpansionist / 1000))); /* 6 */
			}
		} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.scrotum > 0) {
				adjustBeauty("睾丸：性别原教旨主义者", -(slave.balls * (1 + (FSValues.FSGenderFundamentalist / 200))));
			}
		} else if (arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (slave.scrotum > 0) {
				if (slave.balls > 100) {
					adjustBeauty("非人睾丸：性别激进主义者", (40 + (slave.balls * (FSValues.FSGenderRadicalist / 2000)))); /* 46.25 */
				} else if (slave.balls > 60) {
					adjustBeauty("巨大睾丸：性别激进主义者", (30 + (slave.balls * (FSValues.FSGenderRadicalist / 1000)))); /* 40 */
				} else if (slave.balls > 10) {
					adjustBeauty("硕大睾丸：性别激进主义者", (15 + (slave.balls * (FSValues.FSGenderRadicalist / 400)))); /* 30 */
				} else {
					adjustBeauty("阴囊：性别激进分子", (slave.balls * (1 + (FSValues.FSGenderRadicalist / 200)))); /* 15 */
				}
			}
		} else {
			if (slave.scrotum > 0) {
				adjustBeauty("Scrotum: 将军", -(slave.balls));
			}
		}
		if (arcologyInfo.fsActive('FSRestart')) {
			/* Eugenics does not like slaves having working balls */
			if (slave.ballType === "human") {
				adjustBeauty("睾丸：优生学", -(slave.balls * (1 + (FSValues.FSRestart / 100))));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcButtBeauty(slave) {
		if (slave.butt <= 10) {
			adjustBeauty("Butt", (1.5 * slave.butt)); /* max 15 */
		} else {
			adjustBeauty("非人臀部", (10 + (slave.butt / 2))); /* range (15, 20] */
		}
		if ((arcology.FSTransformationFetishist > 20 && !arcologyInfo.fsActive('FSSlimnessEnthusiast')) || arcology.FSAssetExpansionist > 20) {
			if (slave.butt <= 2) {
				adjustBeauty("小臀部：变形癖好者 / 资产扩张主义者", (2 * (slave.butt - 1))); /* 2 */
			} else if (slave.butt <= 4) {
				adjustBeauty("大泡泡臀部：变形癖好者 / 资产扩张主义者", (2 + 1.5 * (slave.butt - 2))); /* 5 */
			} else if (slave.butt <= 10) {
				adjustBeauty("荒谬臀部：变形癖好者 / 资产扩张主义者", (5 + (slave.butt - 4))); /* 11 */
			} else {
				adjustBeauty("非人臀部：变形癖好者 / 资产扩张主义者", (7 + 0.5 * (slave.butt - 5))); /* 14.5 */
			} /* maybe buff butts? */
		} else if (arcology.FSSlimnessEnthusiast > 20) {
			if (slave.butt <= 3) {
				adjustBeauty("小臀部：瘦削爱好者", (12 + 3 * (slave.butt - 1))); /* 18 buff if asses get buffed */
			} else if (slave.butt <= 5) {
				adjustBeauty("大屁股：瘦身爱好者", 9);
			} else {
				adjustBeauty("荒谬屁股：瘦身爱好者", -(10 + 3 * slave.butt)); /* -70 */
			}
		} else {
			if (slave.butt <= 2) {
				adjustBeauty("Small Butt: 将军", (2 * (slave.butt - 1))); /* 2 */
			} else if (slave.butt <= 4) {
				adjustBeauty("Big Bubble Butt: 将军", (2 + (1.5 * (slave.butt - 2)))); /* 5 */
			} else if (slave.butt <= 8) {
				adjustBeauty("Ridiculous Butt: 将军", (2 + (1.5 * (slave.butt - 2)))); /* 11 */
			} else {
				adjustBeauty("Inhuman Butt: 将军", 9);
			}
		}
		if (arcology.FSTransformationFetishist > 20) {
			/* the cost of using AE's values */
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				if (slave.butt >= 3) {
					if (slave.buttImplant / slave.butt < 0.25) {
						adjustBeauty("屁股植入物：瘦身爱好者", -(2 * (slave.butt - 1) + 10));
					}
				}
			} else {
				if (slave.butt >= 6) {
					if (slave.buttImplant / slave.butt < 0.5) {
						adjustBeauty("臀部植入：将军", -((1.5 * slave.butt) + 6)); /* will get nasty at huge sizes */
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcHipsBeauty(slave) {
		adjustBeauty("Hips", (2 * slave.hips));
		/* butts in general may need buffs */
		switch (slave.hips) {
			case -2:
				if (slave.butt > 2) {
					if (!arcologyInfo.fsActive('FSTransformationFetishist') && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
						adjustBeauty("Hips: 将军", (2 - slave.butt));
					} else {
						adjustBeauty("臀部：变形癖好或享乐主义奢靡", 1);
					}
				} else {
					adjustBeauty("臀部/臀围比例", 1);
				}
				break;
			case -1:
				if (slave.butt > 4) {
					if (!arcologyInfo.fsActive('FSTransformationFetishist') && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
						adjustBeauty("Hips: 将军", (4 - slave.butt));
					} else {
						adjustBeauty("臀部：变形癖好或享乐主义奢靡", 1);
					}
				} else {
					adjustBeauty("臀部/臀围比例", 1);
				}
				break;
			case 0:
				if (slave.butt > 6) {
					if (!arcologyInfo.fsActive('FSTransformationFetishist') && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
						adjustBeauty("Hips: 将军", (6 - slave.butt));
					} else {
						adjustBeauty("臀部：变形癖好或享乐主义奢靡", 1);
					}
				} else if (slave.butt <= 1) {
					adjustBeauty("臀部/臀围比例", (slave.butt - 2));
				} else {
					adjustBeauty("臀部/臀围比例", 1);
				}
				break;
			case 1:
				if (slave.butt > 8) {
					if (!arcologyInfo.fsActive('FSTransformationFetishist') && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
						adjustBeauty("Hips: 将军", (8 - slave.butt));
					} else {
						adjustBeauty("臀部：变形癖好或享乐主义奢靡", 1);
					}
				} else if (slave.butt <= 2) {
					adjustBeauty("臀部/臀围比例", (slave.butt - 3));
				} else {
					adjustBeauty("臀部/臀围比例", 1);
				}
				break;
			case 2:
				if (slave.butt <= 3) {
					adjustBeauty("臀部/臀围比例", (slave.butt - 4));
				} else {
					adjustBeauty("臀部/臀围比例", 1);
				}
				break;
			case 3:
				if (slave.butt <= 8) {
					adjustBeauty("臀部/臀围比例", (slave.butt - 8));
				} else {
					adjustBeauty("臀部/臀围比例", 1);
				}
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcBoobsBeauty(slave) {
		if ((arcology.FSTransformationFetishist > 20 && !arcologyInfo.fsActive('FSSlimnessEnthusiast')) || arcology.FSAssetExpansionist > 20) {
			if (slave.boobs <= 750) {
				adjustBeauty("胸部大小：小于DD：变形癖好 / 资产扩张主义", (-4 + 0.01 * (slave.boobs))); /* 3.5 */
			} else if (slave.boobs <= 2050) {
				adjustBeauty("胸部大小：小于J：变形癖好 / 资产扩张主义", (3.5 + 0.0175 * (slave.boobs - 750))); /* 26.25 */
			} else if (slave.boobs <= 3000) {
				adjustBeauty("胸部大小：小于N：变形癖/资产扩张狂", (26.25 + 0.025 * (slave.boobs - 2050))); /* 50 */
			} else if (slave.boobs <= 25000) {
				adjustBeauty("胸部大小：打破比例：变形癖/资产扩张狂", (50 + 0.005 * (slave.boobs - 3000))); /* 160 - this might need to be lowered. Maybe drop the 50? Otherwise break it down more. */
			} else {
				adjustBeauty("胸部大小：难以想象：变形癖/资产扩张狂", (160 + 0.001 * (slave.boobs - 25000))); /* 185 */
			}
		} else if (arcology.FSSlimnessEnthusiast > 20) {
			if (slave.boobs <= 500) {
				adjustBeauty("胸部尺寸：小于C：瘦身材癖好者", (0.08 * (slave.boobs))); /* 40 - buff me to be in line with higher end asset exp */
			} else if (slave.boobs <= 1000) {
				adjustBeauty("胸部尺寸：小于F：瘦身材癖好者", (10));
			} else if (slave.boobs <= 3000) {
				adjustBeauty("胸部尺寸：小于N：瘦身材癖好者", 5);
			} else {
				adjustBeauty("胸部大小：大于N：瘦弱癖爱好者", -(5 + 0.005 * (slave.boobs - 3000))); /* -110 */
			}
		} else {
			if (slave.boobs <= 1200) {
				adjustBeauty("Boob Size: Less than G: 将军", (0.02 * (slave.boobs - 200))); /* 20 */
			} else if (slave.boobs <= 2400) {
				adjustBeauty("Boob Size: Less than L: 将军", (20 + (0.01 * (slave.boobs - 1200)))); /* 32 */
			} else if (slave.boobs <= 3600) {
				adjustBeauty("Boob Size: Less than P: 将军", (32 + (0.005 * (slave.boobs - 2400)))); /* 38 */
			} else if (slave.boobs <= 10000) {
				adjustBeauty("胸部大小：小于破尺度：普通", 38);
			} else if (slave.boobs <= 25000) {
				adjustBeauty("胸部大小：小于难以想象：普通", (30));
			} else {
				adjustBeauty("胸部尺寸：难以想象：将军", (20));
			}
		}
		if (arcology.FSTransformationFetishist > 20) {
			/* the cost of using AE's values */
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				if (slave.boobs >= 400) {
					if (slave.boobs >= 10000) {
						if (slave.boobsImplant / slave.boobs < 0.75) {
							adjustBeauty("胸部植入物：瘦身爱好者", -((0.05 * slave.boobs) + 10));
						}
					} else if (slave.boobs >= 2000) {
						if (slave.boobsImplant / slave.boobs < 0.5) {
							adjustBeauty("胸部植入物：瘦身爱好者", -((0.05 * slave.boobs) + 10));
						}
					} else if (slave.boobs >= 1000) {
						if (slave.boobsImplant / slave.boobs < 0.25) {
							adjustBeauty("胸部植入物：瘦身爱好者", -((0.05 * slave.boobs) + 10));
						}
					} else {
						if (slave.boobsImplant / slave.boobs < 0.1) {
							adjustBeauty("胸部植入物：瘦身爱好者", -((0.05 * slave.boobs) + 10));
						}
					}
				}
			} else {
				if (slave.boobs >= 600) {
					if (slave.boobs >= 10000) {
						if (slave.boobsImplant / slave.boobs < 0.75) {
							adjustBeauty("Boob Implant: 将军", -(30 + (0.005 * slave.boobs))); /* will get nasty at huge sizes */
						}
					} else if (slave.boobs >= 2000) {
						if (slave.boobsImplant / slave.boobs < 0.5) {
							adjustBeauty("Boob Implant: 将军", -(30 + (0.005 * slave.boobs))); /* will get nasty at huge sizes */
						}
					} else if (slave.boobs >= 1000) {
						if (slave.boobsImplant / slave.boobs < 0.25) {
							adjustBeauty("Boob Implant: 将军", -(30 + (0.005 * slave.boobs))); /* will get nasty at huge sizes */
						}
					} else {
						if (slave.boobsImplant / slave.boobs < 0.1) {
							adjustBeauty("Boob Implant: 将军", -(30 + (0.005 * slave.boobs))); /* will get nasty at huge sizes */
						}
					}
				}
			}
		}
		if (slave.boobs > 250) {
			if (slave.boobShape === "perky") {
				adjustBeauty("胸部形状", 6);
			} else if (slave.boobShape === "torpedo-shaped") {
				adjustBeauty("胸部形状", 6);
			} else if (slave.boobShape === "downward-facing") {
				adjustBeauty("胸部形状", -4);
			} else if (slave.boobShape === "saggy") {
				adjustBeauty("胸部形状", -4);
			} else if (slave.boobShape === "spherical") {
				if (arcologyInfo.fsActive('FSTransformationFetishist')) {
					adjustBeauty("胸部形状：变形癖", (FSValues.FSTransformationFetishist / 10));
				} else if (arcologyInfo.fsActive('FSBodyPurist')) {
					adjustBeauty("胸部形状：身体纯粹主义者", -(FSValues.FSBodyPurist / 2));
				} else {
					adjustBeauty("胸部形状", -1);
				}
			}
		}
		if (slave.nipples === "huge") {
			adjustBeauty("Nipples", 4);
		} else if (slave.nipples === "inverted") {
			adjustBeauty("Nipples", 2);
		} else if (slave.nipples === "puffy") {
			adjustBeauty("Nipples", 2);
		} else if (slave.nipples === "tiny") {
			adjustBeauty("Nipples", -2);
		} else if (slave.nipples === "fuckable") {
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				adjustBeauty("乳头：转变癖", (FSValues.FSTransformationFetishist / 10));
			}
		} else if (slave.nipples === "flat") {
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				adjustBeauty("乳头：转变癖", (FSValues.FSTransformationFetishist / 20));
			} else {
				adjustBeauty("Nipples", -2);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcWeightBeauty(slave) {
		if (arcology.FSHedonisticDecadence > 20) {
			if (slave.weight < -95) {
				adjustBeauty("体型：享乐主义奢靡", (-70 + (slave.weight / 10))); /* -80 */
			} else if (slave.weight < -30) {
				adjustBeauty("体型：享乐主义奢靡", (-30 + (slave.weight / 3))); /* -61 */
			} else if (slave.weight < -10) {
				adjustBeauty("体型：享乐主义奢靡", (slave.weight)); /* -30 */
			} else if (slave.weight <= 10) {
				/* no effect */
			} else if (slave.weight <= 30) {
				adjustBeauty("体型：享乐主义奢靡", (slave.weight / 2)); /* 15 */
			} else if (slave.weight <= 95) {
				adjustBeauty("体型：享乐主义奢靡", (15 + (slave.weight / 7))); /* 28.5 */
			} else if (slave.weight <= 130) {
				adjustBeauty("体型：享乐主义奢靡", (28 + (slave.weight / 10))); /* 41 */
			} else if (slave.weight <= 160) {
				adjustBeauty("体型：享乐主义奢靡", (42 + (slave.weight / 20))); /* 50 */
			} else if (slave.weight <= 190) {
				adjustBeauty("体型：享乐主义奢靡", (50 - (slave.weight / 25))); /* 42.5 */
			} else {
				adjustBeauty("体型：享乐主义奢靡", (40 - (slave.weight / 20))); /* 30 */
			}
		} else {
			if (slave.weight > 130) {
				adjustBeauty("Weight", -(Math.abs(slave.weight) / 5));
			} else if (slave.hips === 3) {
				if (slave.weight < -10) {
					adjustBeauty("Weight", -(Math.abs(slave.weight) / 10));
				}
			} else if (slave.hips === 2) {
				if (slave.weight > 95) {
					adjustBeauty("Weight", -(Math.abs(slave.weight) / 15));
				} else if (slave.weight < -30) {
					adjustBeauty("Weight", -(Math.abs(slave.weight) / 10));
				}
			} else if (slave.hips === -2) {
				if (slave.weight < -95 || slave.weight > 30) {
					adjustBeauty("Weight", -(Math.abs(slave.weight) / 10));
				}
			} else {
				if (Math.abs(slave.weight) > 30) {
					adjustBeauty("Weight", -(Math.abs(slave.weight) / 10));
				}
			}
		}
		if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
			if (arcology.FSPhysicalIdealistStrongFat === 1) {
				if (slave.weight > 10 && slave.weight <= 130) {
					adjustBeauty("体型：身体理想主义者：强壮肥胖", (slave.weight * (FSValues.FSPhysicalIdealist / 200))); /* 65 */
				} else {
					adjustBeauty("体型：身体理想主义者：强壮肥胖", -(Math.abs(slave.weight) / 2));
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcMusclesBeauty(slave) {
		if (slave.muscles > 30 || (slave.muscles <= -5 && canMove(slave))) {
			adjustBeauty("Muscles", -(slave.muscles / 30));
		} else if (slave.muscles < -30) {
			adjustBeauty("Muscles", (slave.muscles / 30));
		}
		if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
			if (arcology.FSPhysicalIdealistLaw === 1) {
				if (Math.abs(slave.weight) <= 30 && slave.health.condition >= 20 && slave.muscles >= 20 && slave.muscles <= 50) {
					adjustBeauty("肌肉：身体理想主义者：健美女性理想", ((slave.muscles + (Math.min(slave.health.condition, 300) / 5)) * (FSValues.FSPhysicalIdealist / 100)));
				} else {
					adjustBeauty("肌肉：身体理想主义者：健美女性理想", -(30));
				}
			} else {
				if (slave.muscles > 30 || slave.muscles <= -5) {
					adjustBeauty("肌肉：身体理想主义者", (slave.muscles * (FSValues.FSPhysicalIdealist / 120))); /* +-83 */
				}
			}
		} else if (arcologyInfo.fsActive('FSHedonisticDecadence')) {
			if (slave.muscles < -10) {
				adjustBeauty("肌肉：享乐主义奢靡", (Math.abs(slave.muscles) * (FSValues.FSHedonisticDecadence / 160))); /* 62.5 */
			} else if (slave.muscles > 5) {
				if (arcology.FSHedonisticDecadenceStrongFat === 1) {
					adjustBeauty("肌肉：享乐主义奢靡：强壮肥胖", (slave.muscles * (FSValues.FSHedonisticDecadence / 200))); /* 50 */
				} else {
					adjustBeauty("肌肉：享乐主义奢靡", -(slave.muscles * (FSValues.FSHedonisticDecadence / 200))); /* -50 */
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcBodyHairBeauty(slave) {
		if (slave.physicalAge < 11) {
			adjustBeauty("头发：年轻", 4);
		} else if (slave.physicalAge >= 13) {
			const underArmHStyleCapitalized = App.Utils.capitalizeAll(slave.underArmHStyle);
			switch (slave.underArmHStyle) {
				case "hairless":
				case "bald":
				case "waxed":
				case "shaved":
					adjustBeauty(`腋毛：${underArmHStyleCapitalized}`, 2);
					break;
				case "bushy":
					if (arcology.FSBodyPurist > 0) {
						adjustBeauty(`腋毛：${underArmHStyleCapitalized}：身体纯粹主义者`, 4);
					} else {
						adjustBeauty(`腋毛：${underArmHStyleCapitalized}`, -2);
					}
					break;
			}
			const pubicHStyleCapitalized = App.Utils.capitalizeAll(slave.pubicHStyle);
			switch (slave.pubicHStyle) {
				case "hairless":
				case "bald":
				case "waxed":
					adjustBeauty(`阴毛：${pubicHStyleCapitalized}`, 2);
					break;
				case "bushy":
					if (arcology.FSBodyPurist > 0) {
						adjustBeauty(`阴毛：${pubicHStyleCapitalized}：身体纯粹主义者`, 2);
					} else {
						adjustBeauty(`阴毛：${pubicHStyleCapitalized}`, -4);
					}
					break;
				case "neat":
					if (arcology.FSBodyPurist > 0) {
						adjustBeauty(`阴毛：${pubicHStyleCapitalized}：身体纯粹主义者`, 4);
					} else {
						adjustBeauty(`阴毛：${pubicHStyleCapitalized}`, -2);
					}
					break;
				case "very bushy":
					if (arcology.FSBodyPurist > 0) {
						adjustBeauty(`阴毛：${pubicHStyleCapitalized}：身体纯粹主义者`, 2);
					} else {
						adjustBeauty(`阴毛：${pubicHStyleCapitalized}`, -6);
					}
					break;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcImplantBeauty(slave) {
		if (arcologyInfo.fsActive('FSTransformationFetishist')) {
			if (Math.abs(slave.shouldersImplant) > 1) {
				adjustBeauty("肩膀植入物：变形癖", ((FSValues.FSTransformationFetishist / 20) + Math.abs(slave.shouldersImplant)));
			}
			if (Math.abs(slave.hipsImplant) > 1) {
				adjustBeauty("臀部植入物：变形癖", ((FSValues.FSTransformationFetishist / 20) + Math.abs(slave.hipsImplant)));
			}
			if (slave.race !== slave.origRace) {
				adjustBeauty("种族植入物：变形癖", (FSValues.FSTransformationFetishist / 20));
			}
			if (slave.faceImplant > 95 && slave.face > 40) {
				adjustBeauty("面部植入物：变形癖", (FSValues.FSTransformationFetishist / 4));
			}
		} else if (arcologyInfo.fsActive('FSBodyPurist')) {
			if (slave.faceImplant > 5) {
				adjustBeauty("面部植入物：身体纯粹主义", -((FSValues.FSBodyPurist / 100) * (slave.faceImplant / 10)));
			}
			if (slave.race !== slave.origRace) {
				adjustBeauty("种族植入物：身体纯粹主义", -(FSValues.FSBodyPurist / 5));
			}
		} else {
			if (slave.faceImplant > 30) {
				adjustBeauty("面部植入物", -((slave.faceImplant - 30) / 10));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcRepopulationPregBeauty(slave) {
		if (slave.pregKnown === 1 && slave.preg > slave.pregData.normalBirth / 1.33) {
			/* limited huge boost for full term */
			if (slave.broodmother > 0) {
				adjustBeauty("妊娠美容：母性", (0.4 * (slave.broodmother * FSValues.FSRepopulationFocus))); /* 40-80 limited due to constant presence. Also good breeders, but subpar mothers */
			} else if (slave.bellyPreg >= 600000) {
				adjustBeauty("妊娠美容", (1.5 * FSValues.FSRepopulationFocus)); /* 150 */
			} else if (slave.bellyPreg >= 300000) {
				adjustBeauty("妊娠美容", (FSValues.FSRepopulationFocus)); /* 100 */
			} else if (slave.bellyPreg >= 120000) {
				adjustBeauty("妊娠美容", (0.9 * FSValues.FSRepopulationFocus)); /* 90 */
			} else {
				adjustBeauty("妊娠美容", (0.8 * FSValues.FSRepopulationFocus)); /* 80 */
			}
		} else if (slave.pregKnown === 1 && slave.preg > slave.pregData.normalBirth / 2) {
			if (slave.pregType >= 20) {
				adjustBeauty("妊娠美容", (10 * (FSValues.FSRepopulationFocus / 40))); /* 25 */
			} else if (slave.pregType >= 10) {
				adjustBeauty("妊娠美容", (9 * (FSValues.FSRepopulationFocus / 40))); /* 22.5 */
			} else {
				adjustBeauty("妊娠美容", (8 * (FSValues.FSRepopulationFocus / 40))); /* 20 */
			}
		} else if (slave.pregKnown === 1 && slave.preg > slave.pregData.normalBirth / 4) {
			if (slave.pregType >= 20) {
				adjustBeauty("妊娠美容", (FSValues.FSRepopulationFocus / 5)); /* 20 */
			} else if (slave.pregType >= 10) {
				adjustBeauty("妊娠美容", (FSValues.FSRepopulationFocus / 6.25)); /* 16 */
			} else {
				adjustBeauty("妊娠美容", (FSValues.FSRepopulationFocus / 10)); /* 10 */
			}
		} else if (slave.pregWeek < 0) {
			adjustBeauty("妊娠美容", (FSValues.FSRepopulationFocus / 10)); /* 10 */
		} else if (slave.preg > 0 && slave.collar === "preg biometrics" && slave.pregKnown === 1) {
			adjustBeauty("妊娠美容", (FSValues.FSRepopulationFocus / 12)); /* 8.33 */
		} else {
			adjustBeauty("妊娠美容", -(FSValues.FSRepopulationFocus / 2.5)); /* -40 */
		}
		if (slave.counter.births > 50) {
			adjustBeauty("妊娠美容：分娩", (FSValues.FSRepopulationFocus / 1.5)); /* 66.6 */
		} else {
			adjustBeauty("妊娠美容：分娩", (slave.counter.births * (FSValues.FSRepopulationFocus / 75)));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcTrendyPregBeauty(slave) {
		if (slave.pregKnown === 1) {
			if (slave.preg > slave.pregData.normalBirth / 1.33) {
			/* limited huge boost for full term */
				adjustBeauty("妊娠美容：时尚：足月", (20));
			} else if (slave.bellyPreg >= 1500) {
				adjustBeauty("妊娠美容：时尚", (10));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcRestartPregBeauty(slave) {
		if (slave.breedingMark === 1 && V.propOutcome === 1) {
			if (slave.pregKnown === 1 && (slave.preg > slave.pregData.normalBirth / 8) && ((slave.pregSource === SID.PC) || (slave.pregSource === SID.ELITE))) {
				adjustBeauty("Preg Beauty: 优生学", (FSValues.FSRestart)); /* 100 */
			}
		} else {
			if (slave.pregKnown === 1 && slave.preg > slave.pregData.normalBirth / 1.33) {
				if (slave.bellyPreg >= 600000) {
					adjustBeauty("Preg Beauty: 优生学", -(2.5 * FSValues.FSRestart)); /* -250 */
				} else if (slave.bellyPreg >= 300000) {
					adjustBeauty("Preg Beauty: 优生学", -(1.25 * FSValues.FSRestart)); /* -125 */
				} else if (slave.bellyPreg >= 120000) {
					adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart)); /* -100 */
				} else {
					adjustBeauty("Preg Beauty: 优生学", -(0.75 * FSValues.FSRestart)); /* -75 */
				}
			} else if (slave.pregKnown === 1 && slave.preg > slave.pregData.normalBirth / 2) {
				if (slave.pregType >= 20) {
					adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart / 1.5)); /* -66.6 */
				} else if (slave.pregType >= 10) {
					adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart / 2)); /* -50 */
				} else {
					adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart / 3)); /* -33.3 */
				}
			} else if (slave.pregKnown === 1 && slave.preg > slave.pregData.normalBirth / 4) {
				if (slave.pregType >= 20) {
					adjustBeauty("Preg Beauty: 优生学", -(3 * (FSValues.FSRestart / 8))); /* -37.5 */
				} else if (slave.pregType >= 10) {
					adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart / 4)); /* -25 */
				} else {
					adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart / 8)); /* -12.5 */
				}
			} else if (slave.preg === -2) {
				adjustBeauty("Preg Beauty: 优生学", (FSValues.FSRestart / 7)); /* 14.2 */
			} else if (slave.preg === -3) { /* Sterilization bonus. */
				adjustBeauty("Preg Beauty: 优生学", (FSValues.FSRestart / 5)); /* 20 */
			}
			if (slave.counter.births > 50) {
				adjustBeauty("Preg Beauty: 优生学", -(FSValues.FSRestart)); /* -100 */
			} else {
				adjustBeauty("Preg Beauty: 优生学", -(slave.counter.births * (FSValues.FSRestart / 50)));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcTrendyMilfBeauty(slave) {
		if (slave.counter.births > 50) {
			adjustBeauty("Preg Beauty: MILF", 6);
		} else {
			adjustBeauty("Preg Beauty: MILF", (Math.ceil(slave.counter.births / 10)));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFutaLawBeauty(slave) {
		switch (arcology.FSGenderRadicalistLawFuta) {
			case 1:
				if (slave.dick > 0 && slave.vagina > -1) {
					/* herms */
					calcFutaLawTrueFutaBeauty(slave);
				}
				break;
			case 2:
				if (canAchieveErection(slave) && slave.balls > 0 && slave.scrotum > 0) {
					/* erection! */
					calcFutaLawBigDickBeauty(slave);
				}
				break;
			case 3:
				calcFutaLawBigBootyBeauty(slave);
				break;
			case 4:
				if (slave.dick > 0 && slave.vagina === -1 && slave.faceShape !== "masculine") {
					if (slave.boobs < 500 && slave.dick < 4 && slave.balls < 4) {
						calcFutaLawFemboyBeauty(slave);
					}
				}
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFutaLawTrueFutaBeauty(slave) {
		if (slave.dick <= 10) {
			adjustBeauty("Dick: Futa Law: 真实", (slave.dick));
		} else if (slave.dick > 20) {
			adjustBeauty("Dick: Futa Law: 真实", 2);
		} else {
			adjustBeauty("Dick: Futa Law: 真实", 4);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFutaLawBigDickBeauty(slave) {
		adjustBeauty("Dick: Futa Law: 大", (slave.dick));
		if (slave.balls > 120) {
			adjustBeauty("Dick: Futa Law: 大", 14);
		} else if (slave.balls > 100) {
			adjustBeauty("Dick: Futa Law: 大", 12);
		} else if (slave.balls > 80) {
			adjustBeauty("Dick: Futa Law: 大", (10));
		} else if (slave.balls > 60) {
			adjustBeauty("Dick: Futa Law: 大", 8);
		} else if (slave.balls > 40) {
			adjustBeauty("Dick: Futa Law: 大", 6);
		} else if (slave.balls > 20) {
			adjustBeauty("Dick: Futa Law: 大", 4);
		} else if (slave.balls > 10) {
			adjustBeauty("Dick: Futa Law: 大", 2);
		} else {
			adjustBeauty("Dick: Futa Law: 大", (slave.balls));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFutaLawBigBootyBeauty(slave) {
		if (slave.hips >= 1) {
			adjustBeauty("Futa Law: 底部沉重: 臀部", (4 * (slave.hips - 1))); /* 8 */
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				adjustBeauty("Futa Law: Bottom Heavy: Hips (Slimness Enthusiast)", (4 * (slave.hips - 1))); /* 8 */ /* offsets the malus for big butts */
			}
		}
		if (slave.skill.anal > 60 && slave.anus >= 2) {
			adjustBeauty("Futa Law: 底部沉重: 肛门", (2 * (slave.anus - 2))); /* 6 */
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				adjustBeauty("Futa Law: Bottom Heavy: Anus (Slimness Enthusiast)", (2 * (slave.anus - 2))); /* 6 */ /* offsets the malus for big butts */
			}
		}
		if (slave.butt >= 5) {
			adjustBeauty("Futa Law: 底部沉重: 臀部", (slave.butt - 5)); /* 15 */
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFutaLawFemboyBeauty(slave) {
		if (!arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
			/* balance with slimness */
			adjustBeauty("身体比例: 女男: Futa Law", (20));
			if (slave.boobs < 300) {
				adjustBeauty("胸部大小: 小于A: 女男: Futa Law", 12);
			} else if (slave.boobs < 400) {
				adjustBeauty("胸部大小: 小于B: 女男: Futa Law", 6);
			}
		}
		if (slave.dick === 1) {
			adjustBeauty("小阴茎: 女男: Futa Law", 12);
		} else if (slave.dick === 2) {
			adjustBeauty("中等阴茎: 女男: Futa Law", 6);
		}
		if (slave.balls <= 2) {
			adjustBeauty("小睾丸: 女男: Futa Law", 8);
		}
		if (slave.faceShape === "cute" && slave.face > 0) {
			/* ugly slaves need not apply, maybe a small boost for other faceShapes */
			adjustBeauty("可爱脸庞: 女男: Futa Law", (((FSValues.FSGenderRadicalist / 25) * (slave.face / 30)) - 2)); /* gives a slightly better boost than androgynous does with gender radical boost, 15.3 */
		}
		if (slave.nipples === "tiny") {
			adjustBeauty("小乳头：女男同体：双性人法律", 5);
		} else if (slave.nipples === "cute") {
			adjustBeauty("可爱乳头：女男同体：双性人法律", 2);
		} else {
			adjustBeauty("大乳头：女男同体：双性人法律", -5);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPregCycleBeauty(slave) {
		if (fertKnown(slave) && isFertile(slave)) {
			adjustBeauty("人口复兴：生育能力", FSValues.FSRepopulationFocus / 2.5); // 40 - this counters the malice for non-pregnant slaves u get from the FS
		} else if (isMenstruating(slave)) {
			adjustBeauty("人口复兴：月经", -FSValues.FSRepopulationFocus / 10); // -10
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcBodyProportionBeauty(slave) {
		if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.shoulders > slave.hips) {
				if (slave.boobs <= 2000 * (slave.shoulders - slave.hips)) {
					adjustBeauty("身体比例：性别原教旨主义", -((slave.shoulders - slave.hips) * (1 + (FSValues.FSGenderFundamentalist / 200))));
				}
			}
		} else if (!arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (slave.shoulders > slave.hips) {
				if (slave.boobs <= 2000 * (slave.shoulders - slave.hips)) {
					adjustBeauty("身体比例", -(slave.shoulders - slave.hips));
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcVoiceBeauty(slave) {
		if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			if (canTalk(slave)) {
				if (slave.accent > 1) {
					adjustBeauty("语音口音：奴隶专业性", -(20));
				} else if (slave.accent === 0) {
					adjustBeauty("语音无口音：奴隶专业性", 4);
				}
			}
		} else {
			if (canTalk(slave)) {
				if (slave.accent >= 3) {
					adjustBeauty("语音口音：糟糕", -1);
				} else if (slave.accent === 1) {
					adjustBeauty("语音口音：性感", 1);
				}
			} else {
				adjustBeauty("语音口音：无法说话", -2);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcLimbsBeauty(slave) {
		if (!arcologyInfo.fsActive('FSDegradationist')) {
			// missing limbs
			adjustBeauty("肢体：缺失", -(getLimbCount(slave, 0) * 2.5));
			// non-beauty prosthetics
			adjustBeauty("肢体：非美容假肢", -((getLimbCount(slave, 102) - getLimbCount(slave, 104)) * 0.5));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPubertyBeauty(slave) {
		if (slave.pubertyXX === 1) {
			adjustBeauty("青春期美容", 5);
		}
		if (slave.pubertyXY === 0 && slave.physicalAge > V.potencyAge && slave.balls > 0) {
			adjustBeauty("青春期美容", (10));
			if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
				adjustBeauty("青春期美容：性别原教旨主义", 5);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFSMiscBeauty(slave) {
		if (arcology.FSTransformationFetishist > 20) {
			if (slave.lips > 70) {
				if (slave.lipsImplant / slave.lips < 0.5) {
					adjustBeauty("嘴唇：变形癖", -((slave.lips / 10) + (FSValues.FSTransformationFetishist / 20)));
				}
			}
			if (slave.hips === 3) {
				adjustBeauty("臀部：变形癖", (10));
			}
			if (hasAnyProstheticLimbs(slave)) {
				adjustBeauty("人工肢体：变形癖", (FSValues.FSTransformationFetishist / 5));
			}
			if (slave.horn !== "none" || slave.tail !== "none" || (slave.earShape !== "normal" && slave.earShape !== "damaged") || slave.earT !== "none") {
				adjustBeauty("角/尾巴/异耳：变形癖", (10));
			}
		}
		if ((arcology.FSGenderRadicalist > 20 && arcology.FSGenderRadicalistLawFuta !== 3) || arcology.FSSlimnessEnthusiast > 20) {
			if (slave.hips < 0) {
				adjustBeauty("臀部：性别激进主义者双性人法律 / 瘦身狂热者", (Math.abs(slave.hips)));
			}
		}
		if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
			if (slave.height > Height.mean(slave)) {
				adjustBeauty("身高：身体理想主义者", (10));
			}
		}
		if (arcology.FSHedonisticDecadenceLaw2 === 1) {
			if (slave.boobs >= 2000 && slave.butt >= 5 && slave.weight > 95) {
				adjustBeauty("胸部/臀部/体重：享乐主义奢靡：丰腴女性理想", (5 + (FSValues.FSHedonisticDecadence / 20))); /* 10 */
			} else {
				adjustBeauty("胸部/臀部/体重：享乐主义奢靡：丰腴女性理想", -(15 + (FSValues.FSHedonisticDecadence / 20))); /* -20 */
			}
		}
		if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			if (slave.energy > 80) {
				adjustBeauty("高性欲：奴隶专业主义", (FSValues.FSSlaveProfessionalism / 100) * -(slave.energy)); /* -80 to -100 */
			} else if (slave.energy <= 40 && slave.devotion > 50) {
				adjustBeauty("低性欲：奴隶专业主义", (FSValues.FSSlaveProfessionalism / 100) * (10 - (slave.energy / 4))); /* +10 to 0 */
			}
		} else if (arcologyInfo.fsActive('FSIntellectualDependency')) {
			if (arcology.FSIntellectualDependencyLawBeauty === 1) {
				let bimboDegree = Math.clamp(bimboScore(slave), 0, 6);
				if (bimboDegree > 0) {
					adjustBeauty("傻白甜学位：智力依赖法，美貌", (Math.pow(2, bimboDegree))); /* 64 */
				} else {
					adjustBeauty("傻白甜学位：智力依赖法，美貌", -(FSValues.FSIntellectualDependency)); /* -100 */
				}
			}
			if (slave.energy > 80) {
				adjustBeauty("高性欲：智力依赖", ((FSValues.FSIntellectualDependency / 50) * (8 + (slave.energy / 10)))); /* 16 to 36 */
			} else if (slave.energy <= 60) {
				adjustBeauty("低性欲：智力依赖", -((FSValues.FSIntellectualDependency / 50) * (60 - slave.energy))); /* -120 to 0 */
			}
		}
		if (arcology.FSChattelReligionistCreed === 1) {
			if (V.nicaea.assignment === slave.assignment) {
				adjustBeauty("尼西亚任务：财产宗教信徒信条", (2 * V.nicaea.power));
			}
		}
		if (arcology.FSChattelReligionist > 40 && !arcologyInfo.fsActive('FSBodyPurist')) {
			const tats = ["anusTat", "armsTat", "backTat", "boobsTat", "buttTat", "dickTat", "legsTat", "lipsTat", "shouldersTat", "stampTat", "vaginaTat"];
			let sacrilegeCount = 0;
			for (const index in tats) {
				if (slave[index] === "sacrilege") {
					sacrilegeCount++;
				}
			}
			if (sacrilegeCount > 0) {
				adjustBeauty("渎神纹身：财产宗教信徒", (1.5 * sacrilegeCount));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPurityBeauty(slave) {
		if (isPure(slave)) {
			if (arcologyInfo.fsActive('FSBodyPurist')) {
				adjustBeauty("纯洁：身体纯粹主义者", (FSValues.FSBodyPurist / 5));
			}
			if (!arcologyInfo.fsActive('FSTransformationFetishist')) {
				adjustBeauty("Purity", 2);
			}
		} else if (arcologyInfo.fsActive('FSTransformationFetishist')) {
			adjustBeauty("纯洁：变形癖好者", (FSValues.FSTransformationFetishist / 40));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPhysiqueBeauty(slave) {
		let physiquePass = 0;

		if (slave.boobs < 500 && slave.butt < 3) {
			if (slave.muscles <= 30 && !arcologyInfo.fsActive('FSPhysicalIdealist') && slave.weight <= 10 && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
				physiquePass = 1;
			} else if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
				/* no muscle malus for muscle loving societies */
				if (arcology.FSPhysicalIdealistStrongFat === 1 && slave.weight <= 30) {
					/* reduced weight malus for fat loving societies */
					physiquePass = 1;
				} else if (slave.weight <= 10) {
					physiquePass = 1;
				}
			} else if (arcologyInfo.fsActive('FSHedonisticDecadence') && slave.weight <= 30) {
				/* reduced weight malus for fat loving societies */
				if (arcology.FSHedonisticDecadenceStrongFat === 1) {
					/* no muscle malus for muscle loving societies */
					physiquePass = 1;
				} else if (slave.muscles <= 30) {
					physiquePass = 1;
				}
			}
		}
		if (physiquePass === 1) {
			adjustBeauty("体态之美", (40));
			if (arcology.FSSlimnessEnthusiast > 20) {
				adjustBeauty("体态之美：瘦身爱好者", (FSValues.FSSlimnessEnthusiast / 20));
				if (canTalk(slave) && slave.voice === 3) {
					adjustBeauty("体态之美：瘦身爱好者：高音", (FSValues.FSSlimnessEnthusiast / 40));
				}
			}
		} else if (isStacked(slave)) {
			if (!arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				adjustBeauty("体态之美", 1);
			}
			if (arcology.FSAssetExpansionist > 20) {
				adjustBeauty("体态之美：资产扩张者", (FSValues.FSAssetExpansionist / 20));
				if (canTalk(slave) && slave.voice === 3) {
					adjustBeauty("体态之美：资产扩张者：高音", (FSValues.FSAssetExpansionist / 40));
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcSlimBeauty(slave) {
		if (slimLawPass(slave) === 1) {
			adjustBeauty("瘦身之美：瘦身爱好者：瘦身法", (40 + (FSValues.FSSlimnessEnthusiast / 20))); /* 45 */
		} else {
			adjustBeauty("瘦身之美：瘦身爱好者", -(FSValues.FSSlimnessEnthusiast / 20));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcGenderLawBeauty(slave) {
		if (genderLawPass(slave) === 1) {
			adjustBeauty("性别法", (60));
		} else {
			adjustBeauty("性别法", -(10));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcMultipliersBeauty(slave) {
		calcBellyBeauty(slave);
		if (slave.geneticQuirks.albinism === 2) {
			adjustBeauty("Albino", (0.1 * beauty));
		}
		if (slave.geneticQuirks.progeria === 2 && slave.physicalAge >= 45) {
			adjustBeauty("高级普罗杰里亚", -(0.1 * slave.physicalAge * beauty));
		} else if (slave.geneticQuirks.progeria !== 2 && slave.geneticQuirks.neoteny === 2 && slave.actualAge > slave.visualAge + 5) {
			adjustBeauty("Neoteny", (0.1 * beauty));
		}
		if (slave.breedingMark === 1) {
			if (V.propOutcome === 1 && FutureSocieties.isActive('FSRestart')) {
				adjustBeauty("繁殖印记：精英（修改所有美观）", beauty);
			} else {
				adjustBeauty("繁殖印记：精英", 2);
			}
		}
		if (slave.fuckdoll === 0 && V.seeAge === 1) {
			calcAgeBeauty(slave);
		}
		if (slave.prestige + slave.porn.prestige > 0) {
			calcPrestigeBeauty(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcBellyBeauty(slave) {
		if (slave.bellySag > 0) {
			if (slave.belly < 100) {
				if (!arcologyInfo.fsActive('FSRepopulationFocus')) {
					adjustBeauty("腹部下垂", -(20));
				}
			}
		}
		if (slave.pregKnown === 1 && slave.bellyPreg >= 500 && !arcologyInfo.fsActiveSome('FSRepopulationFocus', 'FSRestart')) {
			if (arcology.FSRepopulationFocusPregPolicy === 1) {
				adjustBeauty("怀孕：人口增长（修改所有美观）", (-0.1 * beauty));
			} else if (arcologyInfo.fsActive('FSGenderRadicalist') && slave.mpreg === 1) {
				adjustBeauty("肛门怀孕：性别变异（修改所有美观）", (-0.1 * beauty));
			} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
				adjustBeauty("怀孕：性别基础（修改所有美观）", (-0.2 * beauty));
			} else {
				adjustBeauty("怀孕（修改所有美观）", (-0.3 * beauty));
			}
		}
		if (slave.bellyImplant >= 1500) {
			if (arcology.FSTransformationFetishist > 20) {
				adjustBeauty("腹部植入物：转变癖好", (Math.min(Math.trunc(slave.bellyImplant / 1000), 50))); /* 50 */
			} else if (arcology.FSRepopulationFocus > 60) {
				if ((slave.ovaries === 0 && slave.mpreg === 0) || slave.preg < -1) {
					adjustBeauty("腹部植入物：人口再生产主义重点", (20));
				}
			} else {
				if (slave.bellyImplant >= 750000) {
					/* multipliers */
					adjustBeauty("腹部植入物（改变所有美貌）", (-0.8 * beauty));
				} else if (slave.bellyImplant >= 450000) {
					adjustBeauty("腹部植入物（改变所有美貌）", (-0.5 * beauty));
				} else if (slave.bellyImplant >= 300000) {
					adjustBeauty("腹部植入物（改变所有美貌）", (-0.3 * beauty));
				} else if (slave.bellyImplant >= 100000) {
					adjustBeauty("腹部植入物（改变所有美貌）", (-0.2 * beauty));
				} else if (slave.bellyImplant >= 50000) {
					adjustBeauty("腹部植入物（改变所有美貌）", (-0.15 * beauty));
				} else {
					adjustBeauty("腹部植入物：（修改所有美丽）", (-0.1 * beauty));
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcAgeBeauty(slave) {
		if (slave.physicalAge === V.minimumSlaveAge) {
			adjustBeauty("年龄：第一年合法", 1);
			if (slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist')) && !arcologyInfo.fsActive('FSRestart')) {
				if (slave.birthWeek === 0) {
					adjustBeauty("年龄：第一周合法：新生儿：可育+FS", (1.6 * beauty));
				} else if (slave.birthWeek < 4) {
					adjustBeauty("年龄：第一周合法：昨日诞生：可育+FS", (0.2 * beauty));
				}
			} else {
				if (slave.birthWeek === 0) {
					adjustBeauty("年龄：第一周合法：新生儿", (0.8 * beauty));
				} else if (slave.birthWeek < 4) {
					adjustBeauty("年龄：第一周合法：昨日诞生", (0.1 * beauty));
				}
			}
		} else if (slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist')) && !arcologyInfo.fsActive('FSRestart')) {
			adjustBeauty("年龄：新生儿：生育+FS", 1);
			if (slave.birthWeek === 0) {
				adjustBeauty("年龄：新生儿", (0.8 * beauty));
			} else if (slave.birthWeek < 4) {
				adjustBeauty("年龄：初生", (0.1 * beauty));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPrestigeBeauty(slave) {
		/* multipliers */
		if (slave.prestige >= 3) {
			adjustBeauty("Prestige", (2 * beauty));
		} else if (slave.prestige === 2) {
			adjustBeauty("Prestige", (0.5 * beauty));
		} else if (slave.prestige === 1) {
			adjustBeauty("Prestige", (0.25 * beauty));
		}
		if (slave.porn.prestige === 3) {
			adjustBeauty("色情声望", (beauty));
		} else if (slave.porn.prestige === 2) {
			adjustBeauty("色情声望", (0.5 * beauty));
		} else if (slave.porn.prestige === 1) {
			adjustBeauty("色情声望", (0.1 * beauty));
		}
	}
};

globalThis.Beauty = function(s) {
	let beauty = BeautyArray(s).reduce((result, {value}) => result + value, 0);
	beauty = Math.max(1, Math.trunc(0.5 * beauty));
	return beauty;
};

/**
 * Show an itemized breakdown of the beauty value (Beauty) of the slave.
 * @param {FC.SlaveState} slave
 * @returns {HTMLSpanElement}
 */
globalThis.BeautyTooltip = function(slave) {
	const beauty = Beauty(slave);
	const span = App.UI.DOM.makeElement("span", beauty.toString(), ["pink", "bold"]);
	span.tabIndex = 0;
	span.classList.add("has-tooltip");
	tippy(span, {
		content: BeautyDisplay(),
		interactive: true,
		placement: "right",
	});
	return span;

	function BeautyDisplay() {
		const el = document.createElement("div");
		el.classList.add("tip-details");
		el.append(RelativeDataTable(BeautyArray(slave), "text", "value", [10, 100]));

		App.UI.DOM.appendNewElement("div", el, `${beauty * 2}/2 为 ${beauty}，总分 ${getPronouns(slave).his}`);
		return el;
	}
};

/**
 * Generate a table displaying text-value (string-number) pairs.
 * Table can be sorted by text and value
 * The numbers will be hidden if not in cheat/debug mode and it will show +/- instead
 *
 * TODO: move to proper file & namespace
 *
 * @param {Array<object>} data Every object must have textKey and valueKey properties
 * @param {string} textKey
 * @param {string} valueKey
 * @param {number[]} signSteps Must be positive and ascending. For every step where the absolute value is larger, add a +/-.
 * @returns {HTMLDivElement}
 */
globalThis.RelativeDataTable = function(data, textKey, valueKey, signSteps) {
	/** @type {"text"|"value"} */
	let orderCriteria = "value";
	/** @type {"ascending"|"descending"} */
	let orderDirection = "descending";

	const dataFrame = document.createElement("div");
	dataFrame.append(buttons(), frame());
	return dataFrame;

	function buttons() {
		const frag = new DocumentFragment();
		frag.append(document.createTextNode(`排序依据：`));
		const links = [];
		if (orderCriteria === "text") {
			links.push("Text");
		} else {
			links.push(App.UI.DOM.link("文本", () => {
				orderCriteria = "text";
				jQuery(dataFrame).empty().append(buttons(), frame());
			}, []));
		}
		if (orderCriteria === "value") {
			links.push("Value");
		} else {
			links.push(App.UI.DOM.link("数值", () => {
				orderCriteria = "value";
				jQuery(dataFrame).empty().append(buttons(), frame());
			}, []));
		}
		if (orderDirection === "ascending") {
			links.push("Ascending");
		} else {
			links.push(App.UI.DOM.link("升序", () => {
				orderDirection = "ascending";
				jQuery(dataFrame).empty().append(buttons(), frame());
			}, []));
		}
		if (orderDirection === "descending") {
			links.push("Descending");
		} else {
			links.push(App.UI.DOM.link("降序", () => {
				orderDirection = "descending";
				jQuery(dataFrame).empty().append(buttons(), frame());
			}, []));
		}
		frag.append(App.UI.DOM.generateLinksStrip(links));
		return frag;
	}

	/**
	 * @returns {HTMLDivElement}
	 */
	function frame() {
		const gridDiv = document.createElement("div");
		gridDiv.classList.add("grid-2columns-auto");

		const key = orderCriteria === "text" ? textKey : valueKey;

		if ((orderCriteria === "text" && orderDirection === "descending") ||
			(orderCriteria === "value" && orderDirection === "ascending")) {
			data.sort((a, b) => (a[key] > b[key]) ? 1 : -1);
		} else {
			data.sort((a, b) => (a[key] < b[key]) ? 1 : -1);
		}

		for (const line of data) {
			const value = (Math.floor(line[valueKey] * 10) / 10);

			let classNames = [];
			if (value > 0) {
				classNames.push("green");
			} else if (value < 0) {
				classNames.push("red");
			}

			if (V.cheatMode || V.debugMode) {
				App.UI.DOM.appendNewElement("div", gridDiv, value.toString(), classNames);
			} else {
				if (value > 0) {
					let signs = '+';
					for (const signStep of signSteps) {
						if (value > signStep) {
							signs += "+";
						} else {
							break;
						}
					}

					App.UI.DOM.appendNewElement("div", gridDiv, signs, classNames);
				} else {
					let signs = '-';
					for (const signStep of signSteps) {
						if (value < -signStep) {
							signs += "-";
						} else {
							break;
						}
					}

					App.UI.DOM.appendNewElement("div", gridDiv, signs, classNames);
				}
			}

			App.UI.DOM.appendNewElement("div", gridDiv, line[textKey]);
		}
		return gridDiv;
	}
};

// this is a port of the FResult widget
// it has been broken up into several functions, because it grew too long
// it has been wrapped in a closure so as not to pollute the global namespace
// and so that nested functions are only evaluated once

globalThis.FResultArray = (function() {
	"使用严格模式";
	// we can't 初始化我们的全局变量在加载时，因为 SugarCube.State isn't initialized
	// instead, declare them and initialize on run time

	let result;
	let retval;
	let incestBonus;

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} [forSale=0] set to 1 if the value should not consider co-assignment and other temporary factors
	 * @returns {{text:string, value:number}[]}
	 */
	function FResult(slave, forSale = 0) {
		incestBonus = V.arcologies[0].FSEgyptianRevivalist > 20 || V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1;
		result = 0;
		retval = [];

		calcUseWeights(slave, forSale);
		if (!slave.fuckdoll) {
			calcNotFuckdoll(slave, forSale);
		} else {
			adjustFResult(`Fuckdoll`, slave.fuckdoll / 10);
		}

		if (!forSale) {
			adjustFResult(`Aphrodisiacs`, Math.max(0, slave.aphrodisiacs) * 2);

			if (slave.inflationType === "aphrodisiac") {
				adjustFResult(`春药：通货膨胀`, slave.inflation * 4);
			}
		}

		if (slave.lactation > 0) {
			adjustFResult(`Lactation`, 1);
		}

		if (slave.nipples === "fuckable") {
			calcFuckableTits(slave);
		}

		if (V.seeAge === 1) {
			calcAge(slave);
		}

		if (slave.pregWeek < 0) {
			adjustFResult(`Postpartum`, Math.trunc(result * slave.pregWeek / 10));
		} // reduced the most just after birth

		if (V.menstruation === 1 && isMenstruating(slave)) {
			adjustFResult(`Menstruation`, -2);
		}

		calcAmputation(slave);

		if (V.arcologies[0].FSHedonisticDecadence > 20) {
			calcHedonismWeight(slave);
		}

		if (slave.fetish === Fetish.MINDBROKEN) {
			adjustFResult(`Mindbroken: total score reduced by 60% instead of 30%`, -Math.trunc(result * 0.6));
		} else {
			adjustFResult(`All score totals are cut by 30%`, -Math.trunc(result * 0.3));
		}

		if (result < 2) {
			if (supremeRaceP(slave) && V.arcologies[0].FSSupremacist > 20) {
				adjustFResult(`种族是至高种族`, -result);
			} else {
				adjustFResult(`四舍五入：奴隶价值不能低于2`, 2 - result);
			}
		}

		return retval;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} [forSale=0]
	 */
	function calcUseWeights(slave, forSale = 0) {
		adjustFResult(`Muscles`, slave.muscles / 30);
		if (slave.muscles < -95) {
			adjustFResult(`肌肉：极其虚弱`, -5);
		} else if (slave.muscles < -30) {
			adjustFResult(`肌肉：虚弱`, -2);
		}

		const uses = V.oralUseWeight + V.vaginalUseWeight + V.analUseWeight + V.penetrativeUseWeight;
		if (uses <= 0) {
			return;
		}

		adjustFResult(`Oral potential: 舌穿刺、技能和生态建筑口腔权重`, (6 + slave.piercing.tongue.weight) * (V.oralUseWeight / uses) * (slave.skill.oral / 30));
		if (slave.sexualFlaw === "cum addict") {
			adjustFResult(`Oral potential: 精液成瘾、技能和生态建筑口腔权重`, (V.oralUseWeight / uses) * (slave.skill.oral / 30));
		}
		if (canDoVaginal(slave) || (slave.vagina > -1 && forSale)) {
			adjustFResult(`阴道潜力：技能，以及弧形学阴道重量`, (6 + slave.piercing.vagina.weight) * (V.vaginalUseWeight / uses) * (slave.skill.vaginal / 30));
			adjustFResult(`阴道潜力：阴道拉伸等级`, (3 - slave.vagina));
			adjustFResult(`阴道：润滑剂`, slave.vaginaLube);
		}
		if (canDoAnal(slave) || forSale) {
			adjustFResult(`肛门潜力：技能，以及弧形学肛门重量`, (6 + slave.piercing.anus.weight) * (V.analUseWeight / uses) * (slave.skill.anal / 30));
			adjustFResult(`肛门潜力：肛门拉伸等级`, (3 - slave.anus));
			if (slave.sexualFlaw === "anal addict") {
				adjustFResult(`Anal potential: 肛交成瘾、技能与生态建筑肛门权重`, (V.analUseWeight / uses) * (slave.skill.anal / 30));
			}
			if (slave.inflationType === "aphrodisiac" && !forSale) {
				adjustFResult(`肛门潜力：媚药膨胀`, (V.analUseWeight / uses) * (slave.inflation * 3));
			}
		}
		if (canPenetrate(slave)) {
			adjustFResult(`迪克使用潜力：技能，以及弧形学说穿透重量`, (6 + slave.piercing.dick.weight) * (V.penetrativeUseWeight / uses) * (slave.skill.penetrative / 30));
			adjustFResult(`迪克使用潜力：迪克尺寸`, (slave.dick < 7 ? Math.floor(slave.dick / 2) : Math.round((slave.dick - 8) / 2)));
		} else if (penetrativeSocialUse() >= 20) {
			adjustFResult(`穿透潜力：技能，以及弧形学说穿透重量`, (6 + slave.piercing.dick.weight) * (V.penetrativeUseWeight / uses) * (slave.skill.penetrative / 30));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFuckableTits(slave) {
		adjustFResult(`胸部：所有奴隶的基础加成`, 2);
		if (slave.fetish === "boobs") {
			adjustFResult(`Tits`, Math.trunc(slave.fetishStrength / 20));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcWorksWithRelatives(slave) {
		for (const potentialRel of getSlaves().values()) {
			if (sameAssignmentP(slave, potentialRel)) {
				if (isParentP(slave, potentialRel)) {
					adjustFResult(`与他们的父母一起工作`, 1);
					if (incestBonus) {
						adjustFResult(`与他们的父母一起工作：乱伦加成`, 1);
					}
				}
				if (isParentP(potentialRel, slave)) {
					adjustFResult(`与他们的孩子一起工作`, 1);
					if (incestBonus) {
						adjustFResult(`与他们的孩子一起工作：乱伦加成`, 1);
					}
				}
				if (areSisters(slave, potentialRel) > 0) {
					adjustFResult(`与他们的兄弟姐妹合作`, 1);
					if (incestBonus) {
						adjustFResult(`与他们的兄弟姐妹合作：乱伦加成`, 1);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcWorksWithRelationship(slave) {
		const fre = getSlaves().find(s => haveRelationshipP(slave, s) && sameAssignmentP(slave, s));
		if (fre) {
			adjustFResult(`与恋人合作`, 1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcWorksWithRival(slave) {
		const en = getSlave(slave.rivalryTarget);
		if (en !== undefined && sameAssignmentP(slave, en)) {
			adjustFResult(`与对手合作`, -1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcHInjectionsDiet(slave) {
		if (slave.drugs === "male hormone injections" || slave.drugs === "female hormone injections") {
			adjustFResult(`激素注射`, -10);
		}
		if (slave.diet === "XXY") {
			adjustFResult(`饮食：XXY`, 2);
		} else if (slave.diet === "XY" || slave.diet === "XX") {
			adjustFResult(`饮食：XY/XX`, 1);
		} else if (slave.diet === "cum production") {
			adjustFResult(`饮食：精液产量`, 1);
		} else if (slave.diet === "fertility") {
			adjustFResult(`饮食：生育`, 1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPreg(slave) {
		if (V.arcologies[0].FSRepopulationFocus > 20) {
			if (slave.belly >= 1500) {
				adjustFResult(`腹部：再生产主义`, 2);
			} else {
				adjustFResult(`腹部：再生产主义`, -2);
			}
		} else if (V.arcologies[0].FSRepopulationFocusPregPolicy === 1) {
			if (slave.pregKnown === 1 && slave.bellyPreg >= 1500) {
				adjustFResult(`腹部：再生产主义：怀孕政策`, 1);
			}
		} else if (V.arcologies[0].FSRestart > 20) {
			if (slave.pregKnown === 1 && slave.bellyPreg >= 500 && slave.breedingMark === 1 && V.propOutcome === 1) {
				adjustFResult(`腹部：精英主义，有标记`, 1);
			} else if (slave.pregKnown === 1 && slave.bellyPreg >= 1500) {
				adjustFResult(`腹部：精英主义，无标记`, -10);
			} else {
				adjustFResult(`腹部：精英主义，无标记`, 0);
			}
		}
		if ((V.arcologies[0].FSRepopulationFocusMilfPolicy === 1 || V.arcologies[0].FSRepopulationFocus > 20) && slave.counter.birthsTotal > 0) {
			adjustFResult(`腹部：再生产主义，MILF政策`, 1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcRace(slave) {
		if (FutureSocieties.isActive('FSSupremacist') && supremeRaceP(slave)) {
			adjustFResult(`种族是至高种族`, -(V.arcologies[0].FSSupremacist / 5) + (V.arcologies[0].FSSupremacistLawME * 10));
		}
		if (FutureSocieties.isActive('FSSubjugationist') && inferiorRaceP(slave)) {
			adjustFResult(`种族是劣等种族`, (V.arcologies[0].FSSubjugationist / 10) + (V.arcologies[0].FSSubjugationistLawME));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcSexAttributes(slave) {
		if (slave.piercing.genitals.smart) {
			adjustFResult(`穿刺：阴蒂`, 1);
		}
		if (slave.tail === "sex") {
			adjustFResult(`尾巴：性`, 1);
		}
		if (slave.fetishKnown === 1 && slave.fetishStrength > 60 && slave.fetish !== Fetish.NONE) {
			adjustFResult(`癖好：已知`, slave.fetishStrength / 5);
		}

		if (slave.attrKnown === 1) {
			adjustFResult(`吸引力已知：XX`, Math.trunc(slave.attrXX / 20));
			adjustFResult(`吸引力已知：XY`, Math.trunc(slave.attrXY / 20));
			if (slave.energy > 95) {
				adjustFResult(`Energy`, 3);
			} else if (slave.energy > 80) {
				adjustFResult(`Energy`, 2);
			} else if (slave.energy > 60) {
				adjustFResult(`Energy`, 1);
			} else if (slave.energy <= 20) {
				adjustFResult(`Energy`, -2);
			} else if (slave.energy <= 40) {
				adjustFResult(`Energy`, -1);
			}
		}
		if (slave.sexualFlaw !== "none") {
			adjustFResult(`性方面的缺陷`, -2);
		}
		if (slave.sexualQuirk !== "none") {
			adjustFResult(`性怪癖`, 2);
		}
		if (slave.behavioralFlaw !== "none") {
			adjustFResult(`行为缺陷`, -2);
		}
		if (slave.behavioralQuirk !== "none") {
			adjustFResult(`行为怪癖`, 2);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcCareer(slave) {
		if (App.Data.Careers.General.whore.includes(slave.career)) {
			adjustFResult(`妓女知识：职业`, 1);
		} else if (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.mammary + slave.counter.penetrative > 1000) {
			adjustFResult(`妓女知识：经验`, 1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcSight(slave) {
		if (!canSee(slave)) {
			adjustFResult(`眼睛：失明`, -3);
		} else if (!canSeePerfectly(slave)) {
			adjustFResult(`眼睛：视力受损`, -1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcHearing(slave) {
		if (!canHear(slave)) {
			adjustFResult(`耳朵：失聪`, -2);
		} else if (slave.hears <= -1) {
			if (slave.earwear !== "hearing aids") {
				adjustFResult(`耳朵：听力差`, -1);
			}
		} else if (slave.earwear === "muffling ear plugs") {
			adjustFResult(`耳朵：隔音耳塞`, -1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcYouthBonus(slave) {
		if (slave.visualAge < 30) {
			if (slave.actualAge > 30) {
				adjustFResult(`年龄：实际年龄`, 5);
			} // experienced for her apparent age
			if (slave.physicalAge > 30) {
				adjustFResult(`年龄：生理年龄`, -slave.physicalAge / 2);
			} // too old :(
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcMatureBonus(slave) {
		if (slave.visualAge >= 30 && slave.actualAge >= 30 && slave.physicalAge > slave.visualAge) {
			adjustFResult(`年龄：成熟`, Math.min((slave.physicalAge - slave.visualAge) * 2, 20));
		} // looks and acts mature, but has a body that just won't quit
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcSlaveProfessionalismBonus(slave) {
		if (slave.devotion > 50) {
			if (slave.energy <= 40) {
				adjustFResult(`奉献/能量：奴隶专业性`, 4);
			} else {
				adjustFResult(`奉献/能量：奴隶专业性`, 2);
			}
		} // Professional slaves try harder
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} [forSale=0]
	 */
	function calcNotFuckdoll(slave, forSale = 0) {
		if (!forSale) {
			if (totalRelatives(slave) > 0) {
				calcWorksWithRelatives(slave);
			}
			if (slave.relationship > 0) {
				calcWorksWithRelationship(slave);
			}
			if (slave.rivalry !== 0) {
				calcWorksWithRival(slave);
			}
			calcHInjectionsDiet(slave);
		}
		calcPreg(slave);
		calcRace(slave);
		calcSexAttributes(slave);
		calcCareer(slave);
		if (!forSale) {
			calcSight(slave);
			calcHearing(slave);
		} else {
			adjustFResult(`耳朵：听觉`, slave.hears);
			// see: 0
			// impaired: -1
			// blind: -3
			adjustFResult(`眼睛：视觉`, Math.clamp(getBestVision(slave) * 2 - 3, -3, 0));
		}
		if (FutureSocieties.isActive('FSYouthPreferentialist')) {
			calcYouthBonus(slave);
		} else if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
			calcMatureBonus(slave);
		}
		if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
			calcSlaveProfessionalismBonus(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcAge(slave) {
		if ((FutureSocieties.isActive('FSRepopulationFocus') || FutureSocieties.isActive('FSGenderFundamentalist')) && slave.physicalAge === V.minimumSlaveAge && slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave))) {
			adjustFResult(`年轻且有生育能力：人口复兴主义者/性别原教旨主义者`, 1);
			if (slave.birthWeek === 0) {
				adjustFResult(`新生儿且有生育能力：人口复兴主义者/性别原教旨主义者`, result);
			} else if (slave.birthWeek < 4) {
				adjustFResult(`非常年轻且有生育能力：人口复兴主义者/性别原教旨主义者`, 0.2 * result);
			}
		} else if (slave.physicalAge === V.minimumSlaveAge) {
			adjustFResult(`Young`, 1);
			if (slave.birthWeek === 0) {
				adjustFResult(`Newborn`, 0.5 * result);
			} else if (slave.birthWeek < 4) {
				adjustFResult(`非常年轻`, 0.1 * result);
			}
		} else if ((FutureSocieties.isActive('FSRepopulationFocus') || FutureSocieties.isActive('FSGenderFundamentalist')) && slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave))) {
			adjustFResult(`年轻且有生育能力：人口复兴主义者/性别原教旨主义者`, 1);
			if (slave.birthWeek === 0) {
				adjustFResult(`新生儿且有生育能力：人口复兴主义者/性别原教旨主义者`, 0.5 * result);
			} else if (slave.birthWeek < 4) {
				adjustFResult(`非常年轻且有生育能力：人口复兴主义者/性别原教旨主义者`, 0.1 * result);
			}
		}
		if (slave.geneticQuirks.progeria === 2 && slave.physicalAge >= 45) {
			adjustFResult("高级普罗杰里亚", -(0.1 * slave.physicalAge * result));
		} else if (slave.geneticQuirks.neoteny === 2 && slave.visualAge < V.minimumSlaveAge) {
			adjustFResult("看起来未成年", -(0.5 * result));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcAmputation(slave) {
		// missing limbs
		adjustFResult(`肢体：缺失`, -getLimbCount(slave, 0) * 0.5);
		// non-sex prosthetics
		adjustFResult(`假肢：非性器官`, -(getLimbCount(slave, 102) - getLimbCount(slave, 103)) * 0.25);
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcHedonismWeight(slave) {
		if (slave.weight < 10) {
			adjustFResult(`重量：享乐主义`, -2);
		} else if (slave.weight > 190) {
			adjustFResult(`重量：享乐主义`, -5);
		} // too fat
	}

	/**
	 * @param {string} text blurb
	 * @param {number} FResultChange
	 */
	function adjustFResult(text, FResultChange) {
		if (FResultChange) {
			retval.push({text: text, value: FResultChange});
			result += FResultChange;
		}
	}

	return FResult;
})();

/** Calculate the sexual value (FResult) of the slave
 * @param {FC.SlaveState} s
 * @param {number} [forSale=0] set to 1 to ignore co-assignment and other temporary factors
 * @returns {number}
 */
globalThis.FResult = function(s, forSale = 0) {
	let FResult = FResultArray(s, forSale).reduce((result, {value}) => result + value, 0);
	FResult = Math.trunc(FResult);
	/* 宗教 mod：敬虔/种族/契约影响估值（无模块或非宗教奴隶时乘数为 1） */
	if (s && typeof App !== "undefined" && App.Religion && typeof App.Religion.valueMult === "function") {
		FResult = Math.trunc(FResult * App.Religion.valueMult(s));
	}
	return FResult;
};

/** Show an itemized breakdown of the sexual value (FResult) of the slave.
 * @param {FC.SlaveState} slave
 * @param {number} [forSale=0] set to 1 to ignore co-assignment and other temporary factors
 * @returns {HTMLSpanElement}
 */
globalThis.FResultTooltip = function(slave, forSale = 0) {
	// Make a link. Text should be slave's FResult. Clicking the link will display detailed info about that FResult over the top of the page (tooltip-style)
	const span = App.UI.DOM.makeElement("span", FResult(slave, forSale).toString(), ["lightcoral", "bold"]);
	span.tabIndex = 0;
	span.classList.add("has-tooltip");
	tippy(span, {
		content: FResultDisplay(),
		interactive: true,
		placement: "right",
	});
	return span;

	/** Upon the link being clicked, set up some links to sort the info and a span to show it in
	 * @returns {HTMLElement}
	 */
	function FResultDisplay() {
		const el = document.createElement("div");
		el.classList.add("tip-details");
		el.append(RelativeDataTable(FResultArray(slave, forSale), "text", "value", [1, 10]));
		return el;
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} [isStartingSlave] is the slave a "初始奴隶"
 * @param {boolean} [followLaws] Apply cost variations from enacted Slave Market Regulations
 * @param {boolean} [isSpecial] is this slave a special/hero slave
 * @param {boolean} [returnDOM]
 * @param {Array<{factor: number, reason: string}>} [modifiers]
 * @returns {number | object}
 */
globalThis.slaveCost = function(slave, isStartingSlave = false, followLaws = false, isSpecial = false, returnDOM = false, modifiers = []) {
	const milked = App.SlaveAssignment.getMilked(slave, 1.0, true);
	const beautyObj = slaveCostBeauty(slave, isStartingSlave, followLaws, isSpecial, modifiers);
	const cost = beautyObj.cost;
	/** Arbitrarily, let's say their milk worth is what they would make in a year. Blocking starting slave for now because milk makes so much money, the estimation makes game start impossible. */
	const milkYear = milked.cash * 52;
	if ((milkYear) > cost && !isStartingSlave) {
		const milkSpan = App.UI.DOM.makeElement("span", cashFormat(milkYear));
		if (V.cheatMode || V.debugMode) {
			milkSpan.tabIndex = 0;
			milkSpan.classList.add("has-tooltip");
			tippy(milkSpan, {
				content: `作为奶牛的价值高于其作为性对象的价值。价值基于当前身体一年产生的液体量。`,
				placement: "right", interactive: true, trigger: "click"
			});
		}
		return returnDOM ? {cost: milkYear, report: milkSpan} : milkYear;
	} else {
		return returnDOM ? {cost: cost, report: costTooltip()} : cost;
	}

	function costTooltip() {
		// Make a link. Clicking the link will display detailed info about that over the top of the page (tooltip-style)
		const span = App.UI.DOM.makeElement("span", cashFormat(cost));
		if (V.cheatMode || V.debugMode) {
			span.tabIndex = 0;
			span.classList.add("has-tooltip");
			tippy(span, {
				content: costDisplay(),
				placement: "right", interactive: true, trigger: "click"
			});
		}
		return span;

		/** Upon the link being clicked, set up some links to sort the info and a span to show it in
		 * @returns {HTMLElement}
		 */
		function costDisplay() {
			let criteria = "value";
			let direction = "descending";

			// Heading line that handles sorting
			const el = document.createElement('div');
			el.classList.add("tip-details");

			el.appendChild(document.createTextNode(`排序依据：`));
			el.appendChild(App.UI.DOM.generateLinksStrip([
				App.UI.DOM.link("文本", () => {
					criteria = "text";
					jQuery(cheatContents).empty().append(costFrame);
				}, []),
				App.UI.DOM.link("数值", () => {
					criteria = "value";
					jQuery(cheatContents).empty().append(costFrame);
				}, []),
				App.UI.DOM.link("升序", () => {
					direction = "ascending";
					jQuery(cheatContents).empty().append(costFrame);
				}, []),
				App.UI.DOM.link("降序", () => {
					direction = "descending";
					jQuery(cheatContents).empty().append(costFrame);
				}, [])
			]));

			let cheatContents = App.UI.DOM.appendNewElement("div", el, costFrame());

			App.UI.DOM.appendNewElement("div", el, "奴隶的基础价值会通过一个加法乘数进行修正。", "note");

			return el;

			/** Set up the frame that contains the info
			 * @returns {HTMLDivElement}
			 */
			function costFrame() {
				let el = document.createElement("div");
				el.classList.add("grid-2columns-auto");

				let sortedBeautyMapKeys;
				if (criteria === "text") {
					if (direction === "descending") {
						sortedBeautyMapKeys = Array.from(beautyObj.map.keys()).sort((a, b) => (a > b) ? 1 : -1);
					} else {
						sortedBeautyMapKeys = Array.from(beautyObj.map.keys()).sort((a, b) => (a < b) ? 1 : -1);
					}
				} else if (criteria === "value") {
					if (direction === "descending") {
						sortedBeautyMapKeys = Array.from(beautyObj.map.keys()).sort((a, b) => (beautyObj.map.get(a) < beautyObj.map.get(b)) ? 1 : -1);
					} else {
						sortedBeautyMapKeys = Array.from(beautyObj.map.keys()).sort((a, b) => (beautyObj.map.get(a) > beautyObj.map.get(b)) ? 1 : -1);
					}
				}

				for (const key of sortedBeautyMapKeys) {
					let value = beautyObj.map.get(key);
					value = (Math.floor(value * 10) / 10);

					let className;
					if (value > 0) {
						className = "green";
					} else if (value < 0) {
						className = "red";
					}
					App.UI.DOM.appendNewElement("div", el, value.toString(), className);

					App.UI.DOM.appendNewElement("div", el, capFirstChar(key));
				}

				return el;
			}
		}
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} isStartingSlave is the slave a "初始奴隶"
 * @param {boolean} followLaws Apply cost variations from enacted Slave Market Regulations
 * @param {boolean} isSpecial is this slave a special/hero slave
 * @param {Array<{factor: number, reason: string}>} modifiers market discounts, etc
 * @returns {{cost: number, map: Map<string, number>}}
 */
globalThis.slaveCostBeauty = function(slave, isStartingSlave, followLaws, isSpecial, modifiers) {
	const arcology = V.arcologies[0];
	const arcologyInfo = new App.Utils.Arcology(arcology);
	let multiplier = V.slaveCostFactor;
	let cost = Beauty(slave) * FResult(slave, 1);
	/** @type {Map<string, number>} */
	const map = new Map([]);

	calcGenitalsCost(slave);
	calcDevotionTrustCost(slave, isSpecial);
	calcPreferencesCost(slave);
	calcPregCost(slave);
	if (slave.prestige + slave.porn.prestige > 0) {
		calcPrestigeCost(slave);
	}
	calcFSCost(slave);
	if (V.seeAge === 1) {
		calcAgeCost(slave);
	}
	calcCareersCost(slave);
	calcMiscCost(slave);
	calcTimeRemainingCost(slave); /* multipliers */

	calcCost(followLaws);
	if (isStartingSlave) {
		calcStartingSlaveCost(slave);
	}

	// handle incoming modifiers (such as market discounts)
	for (const mod of modifiers) {
		cost *= (1 + mod.factor);
		map.set("(%) " + mod.reason, mod.factor * 100);
	}

	// round to nearest 500 credits
	cost = 500 * Math.trunc(cost / 500);

	return {cost: cost, map: map};

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcGenitalsCost(slave) {
		if (slave.vagina === 0 && slave.counter.reHymen === 0) {
			updateMultiplier(`virgin`, 0.2);
		}
		if (slave.anus === 0 && slave.counter.anal === 0) {
			updateMultiplier(`处女（肛交）`, 0.2);
		}
		// Boosted these to 20% to account for the fact that it limits the skill that can be attained
		if (slave.vagina > -1 && arcology.FSRestartSMR === 1) {
			if (slave.dick > 0) {
				if (slave.ovaries === 0 && slave.balls === 0) {
					updateMultiplier(`castrated`, 0.8);
				}
			}
		} else if (slave.vagina > -1) {
			if (slave.dick > 0) {
				if (V.ui !== "start" || V.PC.dick === 0 || V.PC.vagina === -1) {
					updateMultiplier(`dick`, 0.2);
					if (slave.ovaries > 0) {
						if (slave.balls > 0) {
							updateMultiplier(`futa`, 0.8);
						}
					}
				} else {
					updateMultiplier(`dick`, 0.1);
					if (slave.ovaries > 0) {
						if (slave.balls > 0) {
							updateMultiplier(`futa`, 0.2);
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {boolean} isSpecial
	 */
	function calcDevotionTrustCost(slave, isSpecial) {
		if (isSpecial === true) {
			if (slave.devotion > 50) {
				updateMultiplier(`特殊虔诚`, slave.devotion / 200);
			}
			if (slave.trust > 50) {
				updateMultiplier(`特殊信任`, slave.trust / 200);
			}
		} else {
			updateMultiplier(`devotion`, slave.devotion / 200);
			if (slave.devotion < -20) {
				if (slave.trust > 0) {
					updateMultiplier(`低虔诚下的信任`, -slave.trust / 200);
				}
			} else {
				if (slave.trust > 0) {
					updateMultiplier(`有虔诚的信任`, slave.trust / 200);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPreferencesCost(slave) {
		if (slave.behavioralFlaw !== "none") {
			updateMultiplier(`行为缺陷`, -0.1);
		}
		if (slave.behavioralQuirk !== "none") {
			updateMultiplier(`行为怪癖`, 0.1);
		}
		if (slave.sexualFlaw === "breeder" && arcologyInfo.fsActive('FSRepopulationFocus')) {
			updateMultiplier(`性缺陷，但可生育`, 0.3);
		} else if (slave.sexualFlaw !== "none") {
			updateMultiplier(`性缺陷`, -0.1);
		}
		if (slave.sexualQuirk !== "none") {
			updateMultiplier(`性怪癖`, 0.1);
		}
		if (slave.fetishKnown === 1) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				updateMultiplier(`mindbroken`, -0.3);
			} else if (slave.fetish !== Fetish.NONE) {
				updateMultiplier(`fetish`, slave.fetishStrength / 1000);
			}
		} else {
			updateMultiplier(`未知的癖好`, -0.1);
		}
		if (slave.attrKnown === 1) {
			if (slave.energy > 95) {
				updateMultiplier(`高度吸引力`, 0.2);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPregCost(slave) {
		if (slave.mpreg === 1) {
			updateMultiplier(`mpreg`, 0.2);
		}
		if (arcology.FSRepopulationFocusSMR === 1) {
			if (slave.preg < -1) {
				updateMultiplier(`人口复兴主义者不孕`, -0.5);
			} else if (slave.pregKnown === 1) {
				if (slave.bellyPreg >= 300000) {
					updateMultiplier(`人口复兴主义者超怀`, 1);
				} else if (slave.bellyPreg >= 120000) {
					updateMultiplier(`人口复兴主义者非常怀孕`, 0.5);
				} else if (slave.preg > slave.pregData.normalBirth / 4) {
					updateMultiplier(`人口复兴主义者展示`, 0.1);
				}
			}
		} else if (arcology.FSRestartSMR === 1) {
			if (slave.preg < -1) {
				updateMultiplier(`重启无生育能力`, 0.5);
			} else if (slave.pregKnown === 1) {
				if (slave.bellyPreg >= 300000) {
					updateMultiplier(`重启超级怀孕`, -2.5);
				} else if (slave.bellyPreg >= 30000) {
					updateMultiplier(`重启非常怀孕`, -1.5);
				} else if (slave.preg > slave.pregData.normalBirth / 4) {
					updateMultiplier(`重启展示`, -1.0);
				}
			}
		} else {
			if (slave.preg < -1) {
				updateMultiplier(`sterile`, -0.1);
			} else if (slave.pregKnown === 1) {
				if (slave.bellyPreg >= 300000) {
					updateMultiplier(`超级怀孕`, -1.5);
				} else if (slave.bellyPreg >= 120000) {
					updateMultiplier(`非常怀孕`, -0.5);
				} else {
					updateMultiplier(`孕肚`, -0.1);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcPrestigeCost(slave) {
		if (slave.prestige > 0) {
			updateMultiplier(`prestige`, 0.7 * slave.prestige);
		}
		if (slave.porn.prestige === 3) {
			updateMultiplier(`色情声望`, 1.5);
		} else if (slave.porn.prestige === 2) {
			updateMultiplier(`色情声望`, 0.7);
		} else if (slave.porn.prestige === 1) {
			updateMultiplier(`色情声望`, 0.2);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcFSCost(slave) {
		if (arcology.FSSupremacistLawME !== 0) {
			if (slave.race !== arcology.FSSupremacistRace) {
				updateMultiplier(`至上主义种族`, -0.1);
			}
		}
		if (arcology.FSSubjugationistLawME !== 0) {
			if (slave.race === arcology.FSSubjugationistRace) {
				updateMultiplier(`征服主义种族`, -0.2);
			}
		}
		if (V.seeCats === 1 && slave.race === "catgirl") {
			if (!arcologyInfo.fsActive('FSBodyPurist') && V.projectN.techReleased === 1) {
				updateMultiplier(`catgirl`, 0.5);
			} else if (!arcologyInfo.fsActive('FSBodyPurist') && V.projectN.techReleased === 0) {
				updateMultiplier(`catgirl`, 0.9);
			} else if (arcologyInfo.fsActive('FSBodyPurist') && arcology.FSBodyPuristCatLaw === 0) {
				updateMultiplier(`catgirl`, -0.5);
			} else if (arcologyInfo.fsActive('FSBodyPurist') && arcology.FSBodyPuristCatLaw === 1 && V.projectN.techReleased === 1) {
				updateMultiplier(`catgirl`, 0.5);
			} else if (arcologyInfo.fsActive('FSBodyPurist') && arcology.FSBodyPuristCatLaw === 1 && V.projectN.techReleased === 0) {
				updateMultiplier(`catgirl`, 0.9);
			}
			if (arcologyInfo.fsActive('FSEgyptianRevivalist')) {
				updateMultiplier(`埃及猫娘`, 0.2);
			}
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				updateMultiplier(`变身猫娘`, 0.2);
			}
		}
		if (arcology.FSRepopulationFocusSMR !== 0) {
			if (slave.pregKnown === 1 && slave.preg > 0) {
				updateMultiplier(`人口复兴怀孕`, 0.1);
			}
		} else if (arcology.FSRestartSMR !== 0) {
			if (slave.dick > 0) {
				updateMultiplier(`重启SMR阴茎`, -0.1);
			}
			if (slave.balls > 0) {
				updateMultiplier(`重启 smr 球体`, -0.2);
			}
			if (slave.vagina > 0) {
				updateMultiplier(`重启 smr 阴道`, -0.1);
			}
			if (slave.ovaries > 0) {
				updateMultiplier(`重启 smr 卵巢`, -0.5);
			}
		}
		if (arcology.FSGenderFundamentalistSMR !== 0) {
			if (slave.dick > 0) {
				updateMultiplier(`性别原教旨主义 smr 阴茎`, -0.1);
			}
			if (slave.balls > 0) {
				updateMultiplier(`性别原教旨主义 smr 球体`, -0.1);
			}
		} else if (arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (slave.dick > 0) {
				updateMultiplier(`性别激进主义 阴茎`, 0.1);
			}
			if (slave.balls > 0 && arcology.FSGenderRadicalistLawFuta !== 2 && arcology.FSGenderRadicalistLawFuta !== 4) {
				updateMultiplier(`性别激进主义 球体`, -0.1);
			}
		}
		if (arcology.FSPetiteAdmirationSMR !== 0 || arcology.FSStatuesqueGlorificationSMR !== 0) {
			if (heightPass(slave)) {
				updateMultiplier(`娇小崇拜 smr`, 0.1);
			} else {
				updateMultiplier(`娇小崇拜 smr`, -0.1);
			}
		}
		if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			updateMultiplier(`奴隶专业性`, 0.1 * (slave.intelligence / 20));
		}
		if (arcology.FSHedonisticDecadenceSMR !== 0) {
			if (slave.weight > 60 && slave.muscles < 5) {
				updateMultiplier(`享乐主义奢靡 smr`, 0.1);
			}
		}
		if (arcology.FSArabianRevivalist > 50) {
			updateMultiplier(`阿拉伯复兴者`, 0.1);
		}
		if (arcology.FSNeoImperialist > 40) {
			updateMultiplier(`新帝国主义者`, 0.1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcAgeCost(slave) {
		if (slave.physicalAge === V.minimumSlaveAge && slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist'))) {
			if (slave.birthWeek === 0) {
				updateMultiplier(`birthWeek`, 0.4);
			} else if (slave.birthWeek < 4) {
				updateMultiplier(`birthWeek`, 0.1);
			}
		} else if (
			slave.physicalAge === V.minimumSlaveAge ||
			(slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist')))
		) {
			if (slave.birthWeek === 0) {
				updateMultiplier(`birthWeek`, 0.2);
			} else if (slave.birthWeek < 4) {
				updateMultiplier(`birthWeek`, 0.05);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcCareersCost(slave) {
		if (slave.career === "a slave") {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.bodyguard.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.wardeness.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.attendant.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.nurse.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.matron.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.schoolteacher.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.stewardess.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.milkmaid.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.madam.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.DJ.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.HG.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.Leader.recruiter.includes(slave.career)) {
			updateMultiplier(`career`, 0.1);
		} else if (App.Data.Careers.General.entertainment.includes(slave.career)) {
			updateMultiplier(`career`, 0.05);
		} else if (App.Data.Careers.General.whore.includes(slave.career)) {
			updateMultiplier(`career`, 0.05);
		} else if (App.Data.Careers.General.grateful.includes(slave.career)) {
			updateMultiplier(`career`, 0.05);
		} else if (App.Data.Careers.General.menial.includes(slave.career)) {
			updateMultiplier(`career`, 0.05);
		} else if (App.Data.Careers.General.servant.includes(slave.career)) {
			updateMultiplier(`career`, 0.05);
		}
		if (V.week - slave.weekAcquired >= 20 && slave.skill.entertainment >= 100) {
			if (!App.Data.Careers.General.entertainment.includes(slave.career)) {
				updateMultiplier(`娱乐事业`, 0.05);
			}
		}
		if (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.mammary + slave.counter.penetrative > 1000) {
			if (!App.Data.Careers.General.whore.includes(slave.career)) {
				updateMultiplier(`妓女事业`, 0.05);
			}
		}
		if (!App.Data.Careers.Leader.bodyguard.includes(slave.career) && slave.skill.bodyguard >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀保镖`, 0.1);
		}
		if (!App.Data.Careers.Leader.wardeness.includes(slave.career) && slave.skill.wardeness >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀看守`, 0.1);
		}
		if (!App.Data.Careers.Leader.attendant.includes(slave.career) && slave.skill.attendant >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀服务员`, 0.1);
		}
		if (!App.Data.Careers.Leader.nurse.includes(slave.career) && slave.skill.nurse >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀护士`, 0.1);
		}
		if (!App.Data.Careers.Leader.matron.includes(slave.career) && slave.skill.matron >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀女主人`, 0.1);
		}
		if (!App.Data.Careers.Leader.schoolteacher.includes(slave.career) && slave.skill.teacher >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀教师`, 0.1);
		}
		if (!App.Data.Careers.Leader.stewardess.includes(slave.career) && slave.skill.stewardess >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀空姐`, 0.1);
		}
		if (!App.Data.Careers.Leader.milkmaid.includes(slave.career) && slave.skill.milkmaid >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀挤奶女工`, 0.1);
		}
		if (!App.Data.Careers.Leader.farmer.includes(slave.career) && slave.skill.farmer >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀农民`, 0.1);
		}
		if (!App.Data.Careers.Leader.madam.includes(slave.career) && slave.skill.madam >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀夫人`, 0.1);
		}
		if (!App.Data.Careers.Leader.DJ.includes(slave.career) && slave.skill.DJ >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀DJ`, 0.1);
		}
		if (!App.Data.Careers.Leader.HG.includes(slave.career) && slave.skill.headGirl >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀头女孩`, 0.1);
		}
		if (!App.Data.Careers.Leader.recruiter.includes(slave.career) && slave.skill.recruiter >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀招募者`, 0.1);
		}
		if (!App.Data.Careers.General.servant.includes(slave.career) && slave.skill.servant >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀仆人`, 0.05);
		}
		if (!App.Data.Careers.General.entertainment.includes(slave.career) && slave.skill.entertainer >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀表演者`, 0.05);
		}
		if (!App.Data.Careers.General.whore.includes(slave.career) && slave.skill.whore >= Constant.MASTERED_XP) {
			updateMultiplier(`优秀妓女`, 0.05);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcMiscCost(slave) {
		const totalInt = Math.clamp(slave.intelligence + slave.intelligenceImplant, -130, 130);
		/* make absolutely certain we do not use +-131 in the next line
		 */
		updateMultiplier(`intelligence`, Math.floor((Math.asin(totalInt / 131)) * 50) / 50);
		if (slave.pubertyXY === 0 && slave.physicalAge >= V.potencyAge && slave.genes === "XY" && !arcologyInfo.fsActive('FSGenderRadicalist')) {
			updateMultiplier(`child`, 0.5);
		}
		if (slave.geneticQuirks.albinism === 2) {
			updateMultiplier(`albinism`, 0.2);
		}
		const brands = App.Medicine.Modification.brandRecord(slave);
		if (V.rep > 10000) {
			updateMultiplier(`高声望品牌`, 0.1 * (Object.getOwnPropertyNames(brands).length));
		} else if (V.rep < 5000) {
			updateMultiplier(`低声望品牌`, -0.1 * (Object.getOwnPropertyNames(brands).length));
		}
		updateMultiplier(`limbs`, -getLimbCount(slave, 0) * 0.05);
		if (!canSee(slave)) {
			updateMultiplier(`vision`, -0.2);
		}
		if (slave.hears === -2) {
			updateMultiplier(`hearing`, -0.1);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcTimeRemainingCost(slave) {
		let weeksRemaining = 1000;
		let weeksRemainingReason = `有限服务`;
		if (slave.indenture > -1) {
			updateMultiplier(`契约等级`, -0.1 * slave.indentureRestrictions);
			weeksRemainingReason = `契约时间`;
			weeksRemaining = slave.indenture;
		} else if (V.seeAge === 1) {
			weeksRemaining = 52 - slave.birthWeek; // weeks to next birthday
			if (V.policies.retirement.physicalAgePolicy === 0) {
				weeksRemaining += (V.retirementAge - (slave.actualAge + 1)) * 52;
				weeksRemainingReason = `临近退休（年龄）`;
			} else {
				weeksRemaining += (V.retirementAge - (slave.physicalAge + 1)) * 52;
				weeksRemainingReason = `临近退休（生理年龄）`;
			}
		}
		if (weeksRemaining < 260) { // scale value linearly with less than five years remaining service
			updateMultiplier(weeksRemainingReason, (multiplier * weeksRemaining / 260) - multiplier);
		}
	}

	/**
	 * @param {boolean} followLaws
	 */
	function calcCost(followLaws) {
		cost *= multiplier * 50;
		cost = Number(cost) || 0;
		const minimumCost = minimumSlaveCost(followLaws);
		if (cost < minimumCost) {
			cost = minimumCost;
		} else if (cost <= 100000) {
			/* do nothing */
		} else if (cost <= 200000) {
			cost -= (cost - 100000) * 0.1;
		} else if (cost <= 300000) {
			cost -= 10000 + ((cost - 200000) * 0.2);
		} else if (cost <= 400000) {
			cost -= 30000 + ((cost - 300000) * 0.3);
		} else if (cost <= 500000) {
			cost -= 60000 + ((cost - 400000) * 0.4);
		} else {
			cost -= 100000 + ((cost - 500000) * 0.5);
		}
		if (cost < 1000) {
			cost = 1000;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcStartingSlaveCost(slave) {
		let startingSlaveMultiplier = 0;

		if (slave.devotion > 20) {
			startingSlaveMultiplier += (0.000117 * (slave.devotion - 20) * (slave.devotion - 20)) + (0.003167 * (slave.devotion - 20));
		}
		if (slave.skill.whoring) {
			startingSlaveMultiplier += 0.00001 * slave.skill.whoring * slave.skill.whoring;
		}
		if (slave.skill.entertainment) {
			startingSlaveMultiplier += 0.00001 * slave.skill.entertainment * slave.skill.entertainment;
		}
		if (slave.skill.vaginal) {
			startingSlaveMultiplier += 0.00001 * slave.skill.vaginal * slave.skill.vaginal;
		}
		if (slave.skill.penetrative > 10) {
			startingSlaveMultiplier += 0.00001 * slave.skill.penetrative * slave.skill.penetrative;
		}
		if (slave.skill.anal) {
			startingSlaveMultiplier += 0.00001 * slave.skill.anal * slave.skill.anal;
		}
		if (slave.skill.oral) {
			startingSlaveMultiplier += 0.00001 * slave.skill.oral * slave.skill.oral;
		}
		startingSlaveMultiplier += 0.001 * slave.skill.combat;
		if (slave.prestige) {
			startingSlaveMultiplier += slave.prestige;
		}
		if (startingSlaveMultiplier) {
			if (slave.actualAge > 25) {
				startingSlaveMultiplier -= startingSlaveMultiplier * (slave.actualAge - 25) * 0.05;
			}
		}
		startingSlaveMultiplier = Math.clamp(startingSlaveMultiplier, 0, 10);
		cost += cost * startingSlaveMultiplier;
		if (isPCCareerInCategory("slaver")) {
			cost *= 0.5;
		}
	}

	/**
	 * @param {string} reason
	 * @param {number} value
	 */
	function updateMultiplier(reason, value) {
		if (value) {
			map.set(reason, value);
			multiplier += value;
		}
	}
};

/**
 * @param {FC.SlaveState} slave
 * @returns {number}
 */
globalThis.startingSlaveCost = function(slave) {
	return slaveCost(slave, true);
};

/**
 * Calculates the expected cost for a hero slave.
 * @param {FC.SlaveState} slave
 * @param {number} costFloor - if a slave is worth less than this amount, add between 1/2 and 3/2 this much to it
 * @returns {number}
 */
globalThis.heroSlaveCost = function(slave, costFloor) {
	let cost = (10 * Math.trunc((slaveCost(slave, false, false, true) / 10) * 2));
	if (cost < costFloor) {
		cost += jsRandom(Math.trunc(costFloor / 2000), Math.trunc((costFloor * 3) / 2000)) * 1000;
	}
	return cost;
};
