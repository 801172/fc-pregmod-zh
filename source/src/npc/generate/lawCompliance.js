// cSpell:ignore unsalvageable

/**
 * @param {FC.SlaveState} slave
 * @param {FC.Zeroable<FC.SlaveMarketName | FC.SpecialMarketName>} [market=0]
 * @returns {string}
 */
App.Desc.lawCompliance = function(slave, market = 0) {
	let r = [];
	const fearList = [];
	const {
		he, him, his, himself, He, His, girl
	} = getPronouns(slave);

	if (V.arcologies[0].FSSlimnessEnthusiastSMR === 1) {
		r.push(FSSlimnessEnthusiastSMR());
	}
	if (V.arcologies[0].FSRepopulationFocusSMR === 1) {
		r.push(FSRepopulationFocusSMR());
	}
	if (V.arcologies[0].FSAssetExpansionistSMR === 1) {
		r.push(FSAssetExpansionistSMR());
	}
	if (V.arcologies[0].FSPhysicalIdealistSMR === 1) {
		r.push(FSPhysicalIdealistSMR());
	} else if (V.arcologies[0].FSHedonisticDecadenceSMR === 1) {
		r.push(FSHedonisticDecadenceSMR());
	}
	if (V.arcologies[0].FSGenderFundamentalistSMR === 1) {
		r.push(FSGenderFundamentalistSMR());
	} else if (V.arcologies[0].FSSupremacistSMR === 1) {
		r.push(FSSupremacistSMR());
	} else if (V.arcologies[0].FSSubjugationistSMR === 1) {
		r.push(FSSubjugationistSMR());
	}
	if (V.arcologies[0].FSRestartSMR === 1) {
		r.push(FSRestartSMR());
	}
	if (V.arcologies[0].FSPaternalistSMR === 1) {
		r.push(FSPaternalistSMR());
	}
	if (V.arcologies[0].FSDegradationistSMR === 1) {
		r.push(FSDegradationistSMR());
	}
	if (V.policies.gumjobFetishismSMR === 1) {
		r.push(gumjobFetishismSMR());
	}
	if (V.arcologies[0].FSPetiteAdmirationSMR === 1) {
		r.push(FSPetiteAdmirationSMR());
	} else if (V.arcologies[0].FSStatuesqueGlorificationSMR === 1) {
		r.push(FSStatuesqueGlorificationSMR());
	}
	if (V.arcologies[0].FSIntellectualDependencySMR === 1) {
		r.push(FSIntellectualDependencySMR());
	} else if (V.arcologies[0].FSSlaveProfessionalismSMR === 1) {
		r.push(FSSlaveProfessionalismSMR());
	}
	if (V.arcologies[0].FSBodyPuristSMR === 1) {
		r.push(FSBodyPuristSMR());
	}
	if (V.arcologies[0].FSTransformationFetishistSMR === 1) {
		r.push(FSTransformationFetishistSMR());
	}
	if (V.arcologies[0].FSYouthPreferentialistSMR === 1) {
		r.push(FSYouthPreferentialistSMR());
	}
	if (V.arcologies[0].FSMaturityPreferentialistSMR === 1) {
		r.push(FSMaturityPreferentialistSMR());
	}
	if (V.arcologies[0].FSPastoralistSMR === 1) {
		r.push(FSPastoralistSMR());
	}
	if (V.arcologies[0].FSChattelReligionistSMR === 1) {
		r.push(FSChattelReligionistSMR());
	}
	if (V.arcologies[0].FSRomanRevivalistSMR === 1) {
		r.push(FSRomanRevivalistSMR());
	}
	if (V.arcologies[0].FSNeoImperialistSMR === 1) {
		r.push(FSNeoImperialistSMR());
	}
	if (V.arcologies[0].FSAztecRevivalistSMR === 1) {
		r.push(FSAztecRevivalistSMR());
	}
	if (V.arcologies[0].FSEgyptianRevivalistSMR === 1) {
		r.push(FSEgyptianRevivalistSMR());
	}
	if (V.arcologies[0].FSEdoRevivalistSMR === 1) {
		r.push(FSEdoRevivalistSMR());
	}
	if (V.arcologies[0].FSArabianRevivalistSMR === 1) {
		r.push(FSArabianRevivalistSMR());
	}
	if (V.arcologies[0].FSChineseRevivalistSMR === 1) {
		r.push(FSChineseRevivalistSMR());
	}
	if (V.arcologies[0].FSAntebellumRevivalistSMR === 1) {
		r.push(FSAntebellumRevivalistSMR());
	}

	if (V.policies.SMR.basicSMR === 0) {
		r.push(basicSMR());
	}

	if (V.policies.SMR.healthInspectionSMR === 1) {
		r.push(healthInspectionSMR());
	}

	if (V.policies.SMR.educationSMR === 1) {
		r.push(educationSMR());
	}

	if (V.policies.SMR.frigiditySMR === 1) {
		r.push(frigiditySMR());
	}

	if (V.policies.SMR.beauty.basicSMR === 1) {
		fearList.push(beautyBasicSMR());
	}

	if (V.policies.SMR.beauty.qualitySMR === 1) {
		fearList.push(beautyQualitySMR());
	}

	if (V.policies.SMR.weightSMR === 1) {
		fearList.push(weightSMR());
	}

	if (V.policies.SMR.height.basicSMR === 1) {
		r.push(heightBasicSMRup());
	} else if (V.policies.SMR.height.basicSMR === -1) {
		r.push(heightBasicSMRdown());
	}

	if (V.policies.SMR.height.advancedSMR === 1) {
		r.push(heightAdvancedSMRup());
	} else if (V.policies.SMR.height.advancedSMR === -1) {
		r.push(heightAdvancedSMRdown());
	}

	if (V.policies.SMR.intelligence.basicSMR === 1) {
		fearList.push(intelligenceBasicSMR());
	}

	if (V.policies.SMR.intelligence.qualitySMR === 1) {
		fearList.push(intelligenceQualitySMR());
	}

	r.push(slaveFears(fearList));

	if (market !== "Elite Slave" && policies.countEugenicsSMRs() > 0) {
		r.push(eugenicsSMRsCount());
	}

	SlaveStatClamp(slave);

	return r.join(" ");

	function FSSlimnessEnthusiastSMR() {
		slave.weight = jsRandom(-80, 0);
		setHealth(slave, jsRandom(50, 90), 0, undefined, 0, 5);
		return `${He} 为了出售而被严格控制饮食，被要求定期锻炼，并且 ${his} 的健康得到了极好的照料。`;
	}

	function FSRepopulationFocusSMR() {
		if (slave.physicalAge < V.fertilityAge) {
			if (V.precociousPuberty === 0) {
				slave.physicalAge = V.fertilityAge;
				slave.visualAge = V.fertilityAge;
				slave.actualAge = V.fertilityAge;
				slave.ovaryAge = V.fertilityAge;
			}
		}
		slave.pubertyXX = 1;
		if (slave.ovaryAge >= 42) {
			// corrects menopausal mothers
			slave.ovaryAge = 40;
		}
		if (slave.preg < 1) {
			// "if" needed here to avoid conflicts with already pregnant slaves from repopulation FS arcologies markets
			slave.ovaries = 1;
			slave.vagina = either(0, 0, 1, 1, 1, 1, 1, 2, 2, 3);
			slave.pregType = either(1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 5);
			slave.preg = jsRandom(5, 38);
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			discoverPregnancy(slave);
		}
		return `如果${he}之前无法怀孕，现在${he}已经被改造得能够怀孕了。${He}通过手术受精，以确保健康怀孕。`;
	}

	function FSAssetExpansionistSMR() {
		slave.clit = either(0, 0, 0, 1, 1, 2);
		slave.labia = either(0, 1, 2, 3);
		slave.boobs += jsRandom(2, 5) * 100;
		slave.butt += jsRandom(1, 2);
		slave.lips = jsRandom(15, 55);
		if (slave.dick > 0) {
			slave.dick = jsRandom(4, 7);
			if (slave.foreskin > 0) {
				slave.foreskin = (slave.dick + either(-1, 0, 0));
			}
		}
		if (slave.balls > 0) {
			slave.balls = jsRandom(4, 7);
			if (slave.scrotum > 0) {
				slave.scrotum = (slave.balls + either(-1, 0, 0));
			}
		}
		return `${He}长期使用强效生长激素，结果在好几个部位都出现了增长。`;
	}

	function FSPhysicalIdealistSMR() {
		const r = [];
		r.push(`在出售之前，${his}的大部分时间都用于`);
		if (V.arcologies[0].FSPhysicalIdealistLaw === 1) {
			slave.muscles = jsRandom(20, 50);
			r.push(`doing cardio,`);
		} else {
			slave.muscles = jsRandom(50, 100);
			r.push(`lifting weights,`);
		}
		r.push(`而${his}的健康已被提升到近乎不自然的水平。`);
		setHealth(slave, jsRandom(50, 90), 0, undefined, 0, 5);
		slave.weight = jsRandom(-20, 0);
		return r.join(" ");
	}

	function FSHedonisticDecadenceSMR() {
		const r = [];
		slave.weight = jsRandom(50, 200);
		if (V.arcologies[0].FSHedonisticDecadenceStrongFat === 1) {
			slave.muscles = jsRandom(10, 60);
			setHealth(slave, jsRandom(10, 40), 0, undefined, 0);
		} else {
			setHealth(slave, jsRandom(-30, 10), undefined, undefined, 0);
			slave.muscles = jsRandom(-80, 0);
		}
		r.push(`${his} 出售前的大部分时间都花在催肥和`);
		if (V.arcologies[0].FSHedonisticDecadenceStrongFat === 1) {
			r.push(`pumping iron.`);
		} else {
			r.push(`lying around.`);
		}
		if (slave.devotion <= 20) {
			r.push(`${He} 不得不在被束缚时被强行喂食大量奴隶食物以满足要求，填满 ${him} with <span class="gold">恐惧</span> and <span class="mediumorchid">厌恶.</span>`);
			slave.trust -= 5;
			slave.devotion -= 5;
		}
		return r.join(" ");
	}

	function FSGenderFundamentalistSMR() {
		if (slave.dick > 0) {
			slave.balls = 0;
			slave.scrotum = 0;
			slave.boobs += jsRandom(0, 2) * 100;
			slave.butt += jsRandom(0, 1);
			if (slave.face < 95) {
				slave.face = Math.clamp(slave.face + jsRandom(0, 20), -100, 100);
			}
			return `${His}的睾丸在${he}被奴役后就被摘除了，而${he}已被持续施加强效雌性激素足够久，产生了整体女性化的效果。`;
		}
	}

	function FSSupremacistSMR() {
		if (slave.dick > 0) {
			if (slave.race !== V.arcologies[0].FSSupremacistRace) {
				slave.balls = 0;
				slave.scrotum = 0;
				return `${His} 的睾丸在 ${he} 被奴役时就被移除了，以防止 ${him} 用 ${his} 劣质的精液污染肥沃的奴隶。`;
			}
		}
	}

	function FSSubjugationistSMR() {
		if (slave.dick > 0) {
			if (slave.race === V.arcologies[0].FSSubjugationistRace) {
				slave.balls = 0;
				slave.scrotum = 0;
				return `${His} 个球体在 ${he} 被奴役后立即被移除，以防止 ${him} 用 ${his} 的次人类精液污染肥沃的奴隶。`;
			}
		}
	}

	function FSRestartSMR() {
		const r = [];
		if (slave.balls > 0 || slave.ovaries > 0) {
			TerminatePregnancy(slave);
			actX(slave, "abortions");
			slave.balls = 0;
			slave.ovaries = 0;
			r.push(`作为最低阶层的成员，`);
			if (slave.preg > 0) {
				r.push(`${his} 的妊娠立即终止，并且`);
			}
			r.push(`${he} 被立即绝育，以防${him}传递${his}无用的基因。`);
		}
		return r.join(" ");
	}

	function FSPaternalistSMR() {
		slave.trust += 10;
		if (slave.devotion <= 20) {
			return `当${he}经过奴隶市场时，${he}受到了体面的对待。${He}开始怀疑${he}是否能<span class="mediumaquamarine">逃脱</span>被不听话的惩罚。`;
		} else {
			return `当${he}经过奴隶市场时，${he}受到了体面的对待。${He}开始希望${he}即使作为性奴隶，也能期望获得<span class="mediumaquamarine">基本的尊重</span>。`;
		}
	}

	function FSDegradationistSMR() {
		slave.trust -= 10;
		slave.health.tired = Math.clamp(slave.health.tired + 30, 0, 100);
		return `${His} 当前所有者 <span class="gold"> 残酷对待 ${him}</span>，在将其 ${him} 上架出售前，使用巧妙的方法制造痛苦而不严重损害 ${his} 的健康。`;
	}

	function gumjobFetishismSMR() {
		slave.teeth = "removable";
		if (slave.devotion <= 50) {
			slave.trust -= 10;
		}
		healthDamage(slave, 10);
		return `为了符合出售条件，${he}的牙齿已被拔除，并换上了高质量的可摘式假牙。`;
	}

	function FSPetiteAdmirationSMR() {
		if (!heightPass(slave)) {
			slave.natural.height = Height.randomAdult(slave, {skew: -1, limitMult: [-5, -2]});
			slave.height = Height.forAge(slave.natural.height, slave);
		}
		return `${His} 的身高在获准进入市场前被仔细测量过。`;
	}

	function FSStatuesqueGlorificationSMR() {
		if (!heightPass(slave)) {
			slave.natural.height = Height.randomAdult(slave, {skew: 1, limitMult: [2, 5]});
			slave.height = Height.forAge(slave.natural.height, slave);
		}
		return `${His} 的身高以及 ${his} 的生长潜力，在获准进入市场前都经过了仔细测量。`;
	}

	function FSIntellectualDependencySMR() {
		slave.intelligence = Intelligence.random({limitIntelligence: [-100, -50]});
		slave.devotion += 5;
		return `${He} 通过了成为 ${him} 出售资格所需的智力考试。这是 <span class="hotpink"> 令人欣喜的成就 </span>，对于 ${him} 来说。`;
	}

	function FSSlaveProfessionalismSMR() {
		if (slave.vagina >= 0) {
			slave.skill.vaginal = Math.clamp(slave.skill.vaginal + 50, 50, 100);
		}
		if ((canAchieveErection(slave) || slave.clit >= 3) && penetrativeSocialUse(slave) >= 40) {
			slave.skill.penetrative = Math.clamp(slave.skill.penetrative + 50, 50, 100);
		}
		slave.skill.anal = Math.clamp(slave.skill.anal + 50, 50, 100);
		slave.skill.oral = Math.clamp(slave.skill.oral + 50, 50, 100);
		slave.skill.entertainment = Math.clamp(slave.skill.entertainment + 50, 50, 100);
		slave.skill.whoring = Math.clamp(slave.skill.whoring + 50, 50, 100);
		if (slave.accent > 1) {
			slave.accent = 1;
		}
		return `${He} 接受了高强度的课程计划，将 ${his} 技能磨练到适合出售的水平。`;
	}

	function FSBodyPuristSMR() {
		slave.piercing.nipple.weight = 0;
		slave.piercing.areola.weight = 0;
		slave.piercing.lips.weight = 0;
		slave.piercing.vagina.weight = 0;
		slave.piercing.dick.weight = 0;
		slave.piercing.genitals.weight = 0;
		slave.piercing.genitals.smart = false;
		slave.piercing.anus.weight = 0;
		slave.piercing.corset.weight = 0;
		slave.piercing.ear.weight = 0;
		slave.piercing.eyebrow.weight = 0;
		slave.piercing.nose.weight = 0;
		slave.piercing.navel.weight = 0;
		slave.lipsTat = 0;
		slave.buttTat = 0;
		slave.anusTat = 0;
		slave.vaginaTat = 0;
		slave.dickTat = 0;
		slave.boobsTat = 0;
		slave.armsTat = 0;
		slave.legsTat = 0;
		slave.shouldersTat = 0;
		slave.backTat = 0;
		slave.stampTat = 0;
		if (slave.boobsImplant > 0) {
			slave.boobs -= slave.boobsImplant;
			slave.boobsImplant = 0;
			slave.boobsImplantType = "none";
			if (slave.boobShape === "spherical") {
				slave.boobShape = "normal";
			}
			if (slave.nipples === "flat") {
				slave.nipples = "cute";
			}
		}
		if (slave.buttImplant > 0) {
			slave.butt -= slave.buttImplant;
			slave.buttImplant = 0;
			slave.buttImplantType = "none";
		}
		if (slave.lipsImplant > 0) {
			slave.lips -= slave.lipsImplant;
			slave.lipsImplant = 0;
		}
		return `为了符合出售资格，${he} 已被仔细检查是否有植入物、纹身和穿刺，如有发现均已移除。`;
	}

	function FSTransformationFetishistSMR() {
		const r = [];
		r.push(`为了符合销售资格，${he}已经配备了一套基本的胸部、臀部和嘴唇植入物。`);
		if (slave.devotion <= 20) {
			r.push(`被改造成流水线上的玩偶让${him}充满了<span class="gold">恐惧</span>和<span class="mediumorchid">厌恶</span>。`);
			slave.trust -= 5;
			slave.devotion -= 5;
		}
		if (slave.boobsImplant === 0) {
			slave.boobsImplant = 400;
			slave.boobs += slave.boobsImplant;
			slave.boobsImplantType = "normal";
		}
		if (slave.buttImplant === 0) {
			slave.buttImplant = 1;
			slave.butt += slave.buttImplant;
			slave.buttImplantType = "normal";
		}
		if (slave.lipsImplant === 0) {
			slave.lipsImplant = 10;
			slave.lips += slave.lipsImplant;
		}
		return r.join(" ");
	}

	function FSYouthPreferentialistSMR() {
		if (slave.physicalAge > 35) {
			slave.trust -= 5;
			return `${He} 曾在奴隶围栏中被当作一个可丢弃的老妓女对待，这让 <span class="gold"> 担心 ${him}。</span>`;
		} else if (slave.physicalAge <= 25) {
			slave.trust += 5;
			return `${He}由于${his}年轻，<span class="mediumaquamarine">令人安心的${him}，所以在奴隶营中受到了相对较好的对待。</span>`;
		}
	}

	function FSMaturityPreferentialistSMR() {
		if (slave.physicalAge > 35) {
			slave.trust += 5;
			return `${He}由于${his}成熟，<span class="mediumaquamarine">令人安心的${him}，所以在奴隶营中受到了相对较好的对待。</span>`;
		} else if (slave.physicalAge <= 25) {
			slave.trust -= 5;
			return `${He} 曾在奴隶围栏中被当作一个可丢弃的小妓女对待，这让 <span class="gold"> 担心 ${him}。</span>`;
		}
	}

	function FSPastoralistSMR() {
		if (slave.lactation === 0) {
			slave.lactation = 2;
			slave.lactationDuration = 2;
			return `${He}为了符合销售资格而被植入了永久的泌乳药物，并一直被关在奴隶围栏中，直到${he}可以被挂牌出售，乳头滴着奶水。`;
		}
	}

	function FSChattelReligionistSMR() {
		const r = [];
		r.push(`${He}已被献给公众一整夜，从日落到日出，以此作为出售前的祝圣。`);
		if (slave.devotion <= 20) {
			r.push(`由于${he}不愿接受这种治疗，${his}的祝圣仪式变成了长达十二小时的强奸，<span class="gold">令人恐惧的${him}</span>，并<span class="mediumorchid">让${him}充满仇恨。</span>`);
			slave.trust -= 15;
			slave.devotion -= 15;
		} else {
			r.push(`${He}接受了这种待遇，<span class="hotpink">把${him}</span>驯服为性奴。`);
			slave.devotion += 5;
		}

		seX(slave, "oral", "public", "penetrative", 10);
		if (slave.vagina > 0) {
			seX(slave, "vaginal", "public", "penetrative", 10);
			if (slave.vagina < 3) {
				slave.vagina += 1;
			}
		} else {
			seX(slave, "oral", "public", "penetrative", 10);
		}
		if (slave.anus > 0) {
			seX(slave, "anal", "public", "penetrative", 10);
			if (slave.anus < 3) {
				slave.anus += 1;
			}
		} else {
			seX(slave, "oral", "public", "penetrative", 10);
		}
		return r.join(" ");
	}

	function FSRomanRevivalistSMR() {
		slave.trust -= 10;
		return `当${he}经过奴隶市场时，${he}看到许多价值较低的奴隶被选中去参加角斗士战斗。${He}松了一口气，庆幸${he}不是其中之一，但<span class="gold">感到害怕</span>，如果${he}犯了错误，${his}的结局将会如此。`;
	}

	function FSNeoImperialistSMR() {
		slave.trust -= 5;
		return `当${he}经过奴隶市场时，${he}看到无数技术进步的奇迹，以及严明纪律下奴隶对贵族主人的绝对服从。其他奴隶几乎完全顺从的状况，让${him}感到<span class="gold">非常担忧</span>。`;
	}

	function FSAntebellumRevivalistSMR() {
		slave.trust -= 5;
		return `当${he}经过奴隶市场时，${he}看到了 Chattel 奴隶制对人性的摧残。奴隶主缺乏同情心的行为<span class="gold">scares</span> ${him}。`;
	}

	function FSAztecRevivalistSMR() {
		const r = [];
		r.push(`当${he}穿过黄金之城时，${he}看到了一件不太值钱的`);
		if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`奴隶的童贞被献祭`);
		} else {
			r.push(`slave get sacrificed`);
		}
		r.push(`在遍布全城的众多祭坛之一上。${He} 当时是`);
		if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`<span class="gold">受惊</span>`);
		} else {
			r.push(`<span class="gold">羞愧难当</span>`);
		}
		r.push(`了解这里低等奴隶会遭遇什么。`);
		if (FutureSocieties.isActive('FSPaternalist')) {
			slave.trust -= 5;
		} else {
			slave.trust -= 20;
		}
		return r.join(" ");
	}

	function FSEgyptianRevivalistSMR() {
		const r = [];
		r.push(`当${he}在奴隶围栏中时，${he}受到了埃及文化灌输。`);
		if (slave.skill.entertainment > 10) {
			r.push(`${He}现在<span class="mediumaquamarine">有信心</span>，${his}的娱乐技能在这里会受到重视。`);
			slave.trust += 10;
		} else if (slave.intelligenceImplant >= 15) {
			r.push(`${He}现在<span class="mediumaquamarine">希望</span>${his}所受的教育能在这里得到重视。`);
			slave.trust += 5;
		} else {
			r.push(`${He}<span class="gold">担心</span>的是，${he}不具备融入所需的素质。`);
			slave.trust -= 5;
		}
		return r.join(" ");
	}

	function FSEdoRevivalistSMR() {
		const r = [];
		r.push(`当 ${he} 在奴隶栏中时，${he} 遭受了江户复兴派的文化灌输。`);
		if (slave.nationality === "Japanese") {
			r.push(`${He}现在<span class="mediumaquamarine">confident</span>地认为，作为一个正统的日本${girl}，${he}将会受到优待。`);
			slave.trust += 10;
		} else if (slave.skill.entertainment > 30) {
			r.push(`${He}现在<span class="mediumaquamarine">hopes</span>，${his}精炼的娱乐技巧会使${him}在文化和性方面都变得有价值。`);
			slave.trust += 5;
		} else {
			r.push(`${He}<span class="gold">担心</span>的是，${he}不具备融入所需的素质。`);
			slave.trust -= 5;
		}
		return r.join(" ");
	}

	function FSArabianRevivalistSMR() {
		const r = [];
		r.push(`当${he}被关在奴隶栏里时，${he}接受了古典阿拉伯文化灌输。`);
		if (slave.face > 40) {
			r.push(`${He}现在<span class="mediumaquamarine">有信心</span>，${his}的出众美貌在这里会受到重视。`);
			slave.trust += 10;
		} else if (slave.accent <= 1) {
			r.push(`${He}现在<span class="mediumaquamarine">希望</span>${his}的语言技能会在这里受到重视。`);
			slave.trust += 5;
		} else {
			r.push(`${He}<span class="gold">担心</span>的是，${he}不具备融入所需的素质。`);
			slave.trust -= 5;
		}
		return r.join(" ");
	}

	function FSChineseRevivalistSMR() {
		const r = [];
		r.push(`当 ${he} 在奴隶栏中时，${he} 遭受了中华帝国的文化灌输。`);
		if (slave.intelligence > 50) {
			r.push(`${He}现在<span class="mediumaquamarine">确信</span>${his}的才华会在这里受到重视。`);
			slave.trust += 10;
		} else if (slave.intelligenceImplant >= 15) {
			r.push(`${He}现在<span class="mediumaquamarine">希望</span>${his}所受的教育能在这里得到重视。`);
			slave.trust += 5;
		} else {
			r.push(`${He}<span class="gold">担心</span>的是，${he}不具备融入所需的素质。`);
			slave.trust -= 5;
		}
		return r.join(" ");
	}

	function basicSMR() {
		slave.trust -= 5;
		return `当${he}经过奴隶市场时，${he}受到了非人道的冷酷对待。这非常明显，而且对${him}来说，<span class="gold">非常可怕</span>，因为${he}现在被视为一块肉。`;
	}

	function healthInspectionSMR() {
		if (slave.health.condition < -10) {
			improveCondition(slave, 10);
			slave.health.tired = Math.clamp(slave.health.tired - 30, 0, 100);
			return `${His}的现任主人先让${him}接受基础医疗护理，然后才把${him}挂牌出售，解决了${his}的一些健康问题。`;
		}
	}

	function educationSMR() {
		if (slave.intelligenceImplant === 0) {
			slave.intelligenceImplant = 15;
			return `${He} 来到 ${V.arcologies[0].name} 时受教育程度低得可怜，一直被留级，直到 ${he} 完成基础奴隶教育课程。`;
		}
	}

	function frigiditySMR() {
		if (slave.energy > 20) {
			slave.energy = 20;
			return `在进入市场之前，${he}被训练得无视性事，直到${he}对性完全失去兴趣。`;
		}
	}

	function beautyBasicSMR() {
		if (slave.face < 0) {
			slave.face = jsRandom(0, 60);
		}
		slave.trust -= 5;
		return `beauty`;
	}

	function beautyQualitySMR() {
		if (slave.face < 20) {
			slave.face = jsRandom(20, 100);
		}
		slave.trust -= 5;
		return `beauty`;
	}

	function weightSMR() {
		if (slave.weight > 95) {
			slave.weight = jsRandom(-50, 50);
		}
		slave.trust -= 5;
		return `weight`;
	}

	function heightBasicSMRup() {
		if (slave.height < 170) {
			if (slave.height >= 160) {
				slave.trust -= 10;
				slave.height += 10;
				slave.heightImplant = 1;
				healthDamage(slave, 40);
				return `在${he}被挂牌出售之前，${he}接受了增高手术，以满足你生态摩天大楼的高度标准。${He}被<span class="gold">吓坏了</span>，因为仅仅为了有出售的机会，${his}的身体就被如此剧烈地改变了。`;
			} else {
				slave.devotion += 10;
				slave.trust -= 10;
				return `当${he}在奴隶围栏中时，${he}被当作一块毫无价值的肉块来对待，只适合做最卑微的工作。${He}的<span class="hotpink">绝望</span>到足以在<span class="gold">恐惧</span>中听从任何命令，因为如果${he}失败，${he}就会像许多其他矮个子一样被丢弃。`;
			}
		} else {
			slave.devotion -= 10;
			return `当${he}还在奴隶围栏里时，${he}看到身材矮小或平均身高的人通常被指定为杂役和 Fuckdolls。${His}的高大身材相比${his}较矮的同龄人，给${him}带来了光明的未来，这让${him}<span class="mediumOrchid">不恰当的骄傲</span>于${his}的身高。`;
		}
	}

	function heightBasicSMRdown() {
		if (slave.height >= 160) {
			if (slave.height <= 169) {
				slave.trust -= 10;
				slave.height -= 10;
				slave.heightImplant = -1;
				healthDamage(slave, 40);
				return `在${he}被挂牌出售之前，${he}接受了身高缩减手术以满足你所居住的摩天大楼的身高SMR。${He}被<span class="gold">horrified</span>如何剧烈地改变了${his}的身体，仅仅是为了获得出售的机会。`;
			} else {
				slave.devotion += 10;
				slave.trust -= 10;
				return `当${he}还在奴隶围栏里时，${he}被当作一块毫无价值的肉块，只适合做最卑微的工作。${He}的<span class="hotpink">绝望</span>到在<span class="gold">恐惧</span>中执行任何命令，因为如果${he}失败，${he}将像所有其他高大的${girl}s一样被丢弃。`;
			}
		} else {
			slave.devotion -= 10;
			return `当${he}在奴隶围栏中时，${he}看到高大甚至中等体型的奴隶通常被指定为杂役和性玩偶。${His}的矮小身材使${him}相比${his}高大的同龄人拥有光明的前途，这让${him} <span class="mediumOrchid">不恰当地为${his}身高感到自豪</span>。`;
		}
	}

	function heightAdvancedSMRup() {
		slave.natural.height = Height.randomAdult(slave, {
			skew: V.policies.SMR.height.advancedSMR,
			limitMult: [0, 5 * V.policies.SMR.height.advancedSMR]
		});
		slave.height = Height.forAge(slave.natural.height, slave);
		let t = [`当${he}在奴隶围栏中时，${he}看到身高曲线较矮的奴隶立即被指定为杂役和Fuckdolls。`];
		if (slave.physicalAge < 16) {
			t.push(`${He}非常<span class="gold">害怕</span>，如果${he}不继续生长，${he}会立刻被重新分配，而不会多想一下。`);
			slave.trust -= 5;
		} else {
			t.push(`${His}高于平均的身材使${him}相比${his}较矮的同龄人拥有光明的前途，这让${him} <span class="mediumOrchid">不恰当地为${his}身高感到自豪</span>。`);
			slave.devotion -= 10;
		}
		return t.join(" ");
	}

	function heightAdvancedSMRdown() {
		slave.natural.height = Height.randomAdult(slave, {
			skew: V.policies.SMR.height.advancedSMR,
			limitMult: [0, 5 * V.policies.SMR.height.advancedSMR]
		});
		slave.height = Height.forAge(slave.natural.height, slave);
		let t = [`当${he}在奴隶围栏中时，${he}看到身高曲线较高的奴隶立即被指定为杂役和Fuckdolls。`];
		if (slave.physicalAge < 16) {
			t.push(`${He}是<span class="gold">terrified</span>，生怕${he}一旦经历一次猛长，${he}就会立刻被重新分配，丝毫不加考虑。`);
			slave.trust -= 5;
		} else {
			t.push(`${His}低于平均水平的身材，使${him}相比${his}那些更高大的同龄人，拥有一个令人期待的未来，这让${him}<span class="mediumOrchid">inappropriately proud</span>于${his}的身高。`);
			slave.devotion -= 10;
		}
		return t.join(" ");
	}

	function intelligenceBasicSMR() {
		if (slave.intelligence <= -15) {
			slave.intelligence = Intelligence.random({limitIntelligence: [0, 40]});
		}
		slave.trust -= 5;
		return `intelligence`;
	}

	function intelligenceQualitySMR() {
		if (slave.intelligence <= 15) {
			slave.intelligence = Intelligence.random({limitIntelligence: [16, 100]});
		}
		slave.trust -= 5;
		return `intelligence`;
	}

	function slaveFears(fearList) {
		const r = [];
		let objectFeared = "";
		let destination = "";
		let destinationList = {menials: 1, Fuckdolls: 0, cows: 0}; // Always menials as a fear
		let lossFeared = "";
		if (fearList.length === 0) {
			return;
		}
		for (let fear = 0; fear < fearList.length; fear++) {
			if (fearList[fear] === "intelligence") {
				objectFeared += "less intelligent";
				destinationList.Fuckdolls = 1;
				lossFeared += `如果${he}犯了错，`;
			} else if (fearList[fear] === "beauty") {
				objectFeared += "less attractive";
				destinationList.Fuckdolls = 1;
				lossFeared += `如果${he}失去了${his}的美貌，`;
			} else if (fearList[fear] === "weight") {
				objectFeared += "obese";
				destinationList.cows = 1;
				lossFeared += `如果${he}变胖了，`;
			} else {
				console.log(`错误：未找到${fearList[fear]}。`);
			}
			if (fearList.length - fear > 2) {
				objectFeared += ", ";
			} else if (fearList.length - fear > 1) {
				objectFeared += " and ";
				lossFeared += "or ";
			}
		}

		if (destinationList.Fuckdolls === 1 && destinationList.cows === 1) {
			destination = `仆人、妓女和奶牛`;
		} else if (destinationList.Fuckdolls === 1) {
			destination = `menials and Fuckdolls`;
		} else if (destinationList.cows === 1) {
			destination = `menials and cows`;
		}

		r.push(`当${he}还在奴隶营的时候，${he}看到${objectFeared}那些奴隶立刻被指定为${destination}和${he}，这让<span class="gold">感到</span>terrified${lossFeared}，生怕${he}会被认为毫无价值，立刻被重新分配。`);

		return r.join(" ");
	}

	function eugenicsSMRsCount() {
		const r = [];
		const sterilizationReasons = [];
		r.push(`${he} 一到达奴隶市场，${he} 就接受了一系列测试：`);
		if (V.policies.SMR.eugenics.intelligenceSMR === 1) {
			r.push(`an intelligence test,`);
			if (slave.intelligence + slave.intelligenceImplant <= 50) {
				sterilizationReasons.push(`too stupid`);
			}
		}
		if (V.policies.SMR.eugenics.heightSMR === 1) {
			r.push(`严格的身高和骨骼测量，`);
			if (slave.height < (Height.mean(slave) + 15)) {
				sterilizationReasons.push(`too short`);
			}
		}
		if (V.policies.SMR.eugenics.faceSMR === 1) {
			r.push(`对${his}面部吸引力的严格评判，`);
			if (slave.face < 40) {
				sterilizationReasons.push(`too ugly`);
			}
		}
		r.push(`一次体检，等等。`);
		if (sterilizationReasons.length > 0) {
			r.push(`${He}失败了，被发现<span class="red">${toSentence(sterilizationReasons)}，</span>，直到那时才明白，通过失败${he}，${himself}被置于优生理论的残酷统治之下。`);
			if (slave.balls > 0 && (isFertile(slave, true) || slave.preg > 0)) {
				r.push(`${His} 的睾丸随即被`);
				if (V.seeExtreme === 1) {
					r.push(`removed`);
					slave.balls = 0;
					slave.scrotum = 0;
				} else {
					r.push(`flooded with chemicals`);
					slave.ballType = "sterile";
				}
				r.push(`为了防止${him}传递${his}劣等基因，<span class="mediumorchid">令人愤怒</span>，<span class="gold">令人恐惧</span> ${him}。`);
				r.push(`Furthermore, ${his}`);
				if (slave.preg > 0) {
					r.push(`妊娠被终止，之后${his}`);
					TerminatePregnancy(slave);
					actX(slave, "abortions");
				}
				r.push(`管子被立即绑上，以防止${him}传递${his}劣等基因，<span class="mediumorchid">令人悲伤</span>，<span class="gold">令人害怕</span> ${him}。`);
				slave.preg = -3;
				slave.devotion -= 30;
				slave.trust -= 30;
			} else if (slave.balls > 0) {
				r.push(`${His} 的睾丸随即被`);
				if (V.seeExtreme === 1) {
					r.push(`removed`);
					slave.balls = 0;
					slave.scrotum = 0;
				} else {
					r.push(`flooded with chemicals`);
					slave.ballType = "sterile";
				}
				r.push(`为了防止${him}传递${his}劣等基因，<span class="mediumorchid">令人愤怒</span>，<span class="gold">令人恐惧</span> ${him}。`);
				slave.devotion -= 20;
				slave.trust -= 20;
			} else if (isFertile(slave, true) || slave.preg > 0) {
				r.push(`${His}`);
				if (slave.preg > 0) {
					r.push(`妊娠被终止，之后${his}`);
					TerminatePregnancy(slave);
					actX(slave, "abortions");
				}
				r.push(`管子被立即绑上，以防止${him}传递${his}劣等基因，<span class="mediumorchid">令人悲伤</span>，<span class="gold">令人害怕</span> ${him}。`);
				slave.preg = -3;
				slave.devotion -= 10;
				slave.trust -= 10;
			} else {
				r.push(`对${him}而言幸运的是，${he}早已无法传递${his}的低劣基因。`);
			}
		} else {
			r.push(`${He}已通过，但直到那时才得知通过意味着${him}被标记为适合传递${his}基因，如果${his}的主人决定繁殖${him}。`);
			if (slave.balls > 0 && (isFertile(slave, true) || slave.preg > 0)) {
				r.push(`${His}因${he}不会摘除${his}睾丸并结扎${his}输卵管而感到的宽慰，与以这种方式被引入你们社会的恐惧交织在一起。`);
			} else if ((isFertile(slave, true) || slave.preg > 0)) {
				r.push(`${His}对于${he}不会做${his}输卵管结扎的宽慰，夹杂着以这种方式被引入你的社会的恐惧。`);
			} else {
				r.push(`这对${him}来说只是令人困惑，因为${he}按现状无法生育。当然，${he}并不知道你完全有能力改变这一点。`);
			}
		}
		return r.join(" ");
	}
};
