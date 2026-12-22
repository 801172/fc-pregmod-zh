/**
 * @param {FC.ReportSlave} slave
 * @returns {DocumentFragment|string}
 */
App.SlaveAssignment.pleaseYou = function saPleaseYou(slave) {
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	const r = [];

	const {
		he, him, his, himself, girl, He, His, wife
	} = getPronouns(slave);
	const playerPronouns = getPronouns(V.PC);
	const pcHands = hasBothArms(V.PC) ? "hands" : "hand";

	const fetishChange = fetishChangeChance(slave);
	const arcology = V.arcologies[0];
	const fuckSlavesCount = fuckSlavesLength() || 1; // don't divide by zero
	const energyPerSlave = Math.max(Math.ceil((V.PC.need - (V.PCSlutContacts === 2 ? 50 : 0) + (V.personalAttention.task === PersonalAttention.SEX ? 20 : 0)) / fuckSlavesCount), 0); // lets say about 2~3 need per act?
	const cumPerSlave = cumAmount(V.PC) / fuckSlavesCount; // deciliters per week
	let trainingEfficiency = 3 + Math.floor(slave.devotion / 30) + ((slave.intelligence + slave.intelligenceImplant) / 32) + Math.floor((V.PC.intelligence + V.PC.intelligenceImplant) / 64);
	const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
	trainingEfficiency *= pMod;
	const canFuck = slave.rules.release.master !== 0 && !isPlayerFrigid() && energyPerSlave > 0;
	const nullPC = V.PC.dick === 0 && V.PC.vagina === -1;
	const PCNoTool = V.PC.dick === 0 && V.PC.vagina === 0 && V.PC.clit < 3;
	const hasAnyFluids = V.PC.balls > 0 || V.PC.prostate > 0 || (V.PC.vagina >= 0 && V.PC.dick === 0);
	const PlayerAggroSperm = V.PC.geneMods.aggressiveSperm === 1 && isVirile(V.PC);
	const initialNeed = V.PC.deferredNeed;

	let oralUse = 0;
	let oralQuality = 0;
	let oralPleasure = 0;
	let analUse = 0;
	let analQuality = 0;
	let analPleasure = 0;
	let vaginalUse = 0;
	let vaginalQuality = 0;
	let vaginalPleasure = 0;
	let mammaryUse = 0;
	let mammaryQuality = 0;
	let mammaryPleasure = 0;
	let penetrativeUse = 0;
	let penetrativeQuality = 0;
	let penetrativePleasure = 0;
	let cervixPump = 0;
	let acts = 0; // this might be able to become a const and set here. Depends on useAllHoles.
	let qualitySex = 0; // you want this to be equal or higher than your sex count, otherwise it will be unsatisfying
	let excessSex = 0; // unsatisfying sex from overfucking a slave. Too much of this causes damage to your girls' health and libido.
	let slaveNeed = 0;
	let playerNeed = 0;
	let dickSize = 0;
	let tinyDick = false;

	// controller variables used for fine tuning and other tweaks
	const libidoToActs = energyPerSlave / 2; // Amount of sex you want from the fucktoy this week.
	const baseQualitySexActs = slave.need / 5; // Base amount of sex the fucktoy wants (does not apply to oral and mammary, which divide by 2 and 1 respectively.
	const excessSexLimit = 15; // At what point a slave gets bitchy about being raped.
	const globalNeedMult = 1 + ((3 - V.baseDifficulty) / 10); // Controls how difficulty affects satisfaction

	// TODO: review saRules to make sure MS slaves are getting off enough. They should be availing themselves to the amenities available in your absence if permitted. They already will use the fuckpit, so consider use of the toys and other present slaves.
	// Footnote: somehow devising a system to allow them to join in on sexual acts to threesomes/etc to piggyback on other slaves' usage would work well. Tough due to the individual nature of the slave report though.

	jobPreface(slave);
	checkHoleAvailability(slave);
	if (!canFuck) {
		return useNone();
	}

	switch (slave.toyHole) {
		case ToyHole.PUSSY:
			// good for each
			useVagina(slave);
			break;
		case ToyHole.ASS:
			// good for each
			// more effective on slaves with prostates.
			useAnus(slave);
			break;
		case ToyHole.MOUTH:
			// highly favors player
			// cumsluts get off from it
			// cumsluts can get nulls off
			// good for virgin PCs
			useMouth(slave);
			break;
		case ToyHole.BOOBS:
			// low intensity
			// favors dick/clit PC
			// mediocre for femPC
			// boob fetishists get off from it
			// effective on slaves with huge nips or lactation
			// ineffective on oversized implants or small nips
			useBoobs(slave);
			break;
		case ToyHole.DICK:
			// reverse of pussy/ass
			if (V.PC.vagina < 1 && V.PC.anus === 0) {
				useDickVirgin(slave);
			} else {
				useDick(slave);
			}
			break;
		default:
			useAllHoles(slave);
	}
	cleanupSlaveNeed(slave);
	physicalEffects(slave);
	const familyMult = familyBonus(slave);
	addRep(slave, familyMult);
	if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
		mentalEffects(slave);
	}
	cleanupPlayerNeed();
	if (V.debugMode && slave.toyHole !== ToyHole.ALL) { // Due to scoping.
		showDebugDetails();
	}

	return App.Events.makeNode(r);

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobPreface(slave) {
		r.push(`本周为您服务。`);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function checkHoleAvailability(slave) {
		if (slave.toyHole === ToyHole.PUSSY) {
			if (!canDoVaginal(slave)) {
				slave.toyHole = ToyHole.ALL;
			} else if (V.PC.dick > 0 && !canAchieveErection(V.PC)) {
				slave.toyHole = ToyHole.ALL;
			}
		} else if (slave.toyHole === ToyHole.ASS) {
			if (!canDoAnal(slave)) {
				slave.toyHole = ToyHole.ALL;
			} else if (V.PC.dick > 0 && !canAchieveErection(V.PC)) {
				slave.toyHole = ToyHole.ALL;
			}
		} else if (slave.toyHole === ToyHole.DICK) {
			if (!canPenetrate(slave)) {
				slave.toyHole = ToyHole.ALL;
			}
		}
	}

	function useNone() {
		r.push(`既然你决定不操 ${him}，${he} 就得`);

		if (slave.devotion > 20) {
			r.push(`满足于仅仅陪伴你${slave.assignment === Job.MASTERSUITE ? ` 并为你暖床` : ``} for now.`);
		} else if (slave.devotion > -50) {
			r.push(`陪你${slave.assignment === Job.MASTERSUITE ? `，并在夜里温暖你的床` : ``}, 一份工作 ${he}并不太在意。`);
		} else {
			r.push(`陪你${slave.assignment === Job.MASTERSUITE ? ` and warm your bed at night` : ``}, 一份工作 ${he}憎恶。不过，情况可能更糟 – 你可以决定自己想要操 ${him}毕竟如此。`);
		}

		physicalEffects(slave);
		const familyMult = familyBonus(slave);
		addRep(slave, familyMult);
		if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
			mentalEffects(slave);
		}

		return r.join(' ');
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveActs|"penetrativeTease"} target
	 */
	function evaluateSexQuality(slave, target) {
		let quality = 1;
		if (target === "mammary") {
			if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				if (isHorny(slave)) {
					quality = 1.5;
				} else {
					quality = 1.2;
				}
			/*
			} else if (slave.nipples === NippleShape.DICKNIPS && V.PC.vagina > 0 && isPlayerReceptive()) {
				quality = 1.2;
			*/
			} else {
				if (slave.boobs >= 500) {
					quality = 1.0;
				} else if (slave.boobs < 300) {
					quality = 0.6;
				} else {
					quality = 0.8;
				}
			}
		} else if (target === "penetrativeTease") {
			if (slave.skill.penetrative >= 100) {
				quality = 1.5;
			} else if (slave.skill.penetrative > 60) {
				quality = 1;
			} else if (slave.skill.penetrative > 30) {
				quality = 0.7;
			} else if (slave.skill.penetrative > 10) {
				quality = 0.4;
			} else {
				quality = 0.2;
			}
		} else {
			if (slave.skill[target] >= 100) {
				quality = 2;
			} else if (slave.skill[target] > 60) {
				quality = 1.5;
			} else if (slave.skill[target] > 30) {
				quality = 1.2;
			} else if (slave.skill[target] > 10) {
				quality = 1;
			} else {
				quality = 0.8;
			}
		}
		if (target === "vaginal") {
			if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
				quality -= 0.5;
			} else {
				quality += Math.max(.3 - (slave.vagina / 10), -0.3);
			}
			if (V.PC.vagina >= 0 && V.PC.clit < 3 && V.boughtItem.toys.smartStrapon === 1) {
				quality *= 1.2;
			}
			if (slave.sexualFlaw === SexualFlaw.HATESPEN) {
				quality -= 0.1;
			}
			if (nullPC || PCNoTool) {
				quality -= 1.2;
			}
		} else if (target === "anal") {
			if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
				quality -= 0.5;
			} else {
				quality += Math.max(.2 - (slave.anus / 10), -0.3);
			}
			if (V.PC.vagina >= 0 && V.PC.clit < 3 && V.boughtItem.toys.smartStrapon === 1) {
				quality *= 1.2;
			}
			if (slave.sexualFlaw === SexualFlaw.HATESANAL) {
				quality -= 0.1;
			}
		} else if (target === "oral") {
			if (V.PC.dick !== 0 || nullPC) {
				quality += -0.1 + slave.lips / 200;
			}
			if (slave.teeth === "pointy") {
				quality -= 0.3;
			} else if ((slave.teeth === "fangs" || slave.teeth === "fang") && V.PC.dick !== 0) {
				quality -= 0.3;
			} else if ((slave.teeth === "straightening braces" || slave.teeth === "cosmetic braces") && V.PC.dick !== 0) {
				quality -= 0.1;
			} else if ((slave.teeth === "removable") && V.PC.dick !== 0) {
				quality += 0.1;
			}
			if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
				quality -= 0.1;
			}
		} else if (target === "penetrative") {
			if (canDoVaginal(V.PC) && getPCPreferredHole() === "vagina") {
				dickSize = relativeDickSize(V.PC, slave, "vagina");
			} else {
				dickSize = relativeDickSize(V.PC, slave, "anus");
			}
			if (V.PC.prostate > 0) {
				quality += 0.5;
				if (PlayerAggroSperm) {
					quality += 1.5;
				}
			}
			if (dickSize > 0) {
				quality += 0.2;
			} else if (dickSize < 0) {
				quality -= 0.5;
			}
		}
		if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
			quality -= 0.1;
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			quality -= 0.3;
		}
		return Math.max(quality, 0.2);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveActs|"penetrativeTease"} target
	 */
	function evaluateSlavePleasure(slave, target) {
		let pleasure = 1;
		if (target === "mammary") {
			// slaves do not gain equivalent release to a dicked PC, so have their own calcs.
			pleasure = Math.max((slave.fetish === Fetish.BOOBS ? slave.fetishStrength / 50 : 0.3), 0.3);
			if (slave.lactation > 0) { // convenient to do here so we can get an accurate breast size for the implant check
				if (slave.toyHole !== ToyHole.ALL) { // but it is handled differently in this case, as mammaryUse is not a guarantee
					slave.lactationDuration = 2;
					if (slave.boobsMilk > 0) {
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}
				}
				pleasure += 1;
			}
			if (slave.boobsImplant / slave.boobs >= 0.90) {
				pleasure -= 0.3;
			} else if (slave.boobsImplant / slave.boobs >= 0.75) {
				pleasure -= 0.2;
			}
			if (slave.nipples === NippleShape.HUGE || slave.nipples === NippleShape.FUCKABLE) { // || slave.nipples === NippleShape.DICKNIPS
				pleasure += 0.7;
			} else if (slave.nipples === NippleShape.PUFFY || slave.nipples === NippleShape.INVERTED || slave.nipples === NippleShape.PARTIAL) {
				pleasure += 0.4;
			} else if (slave.nipples === NippleShape.CUTE) {
				pleasure += 0.2;
			} else if (slave.nipples === NippleShape.TINY) {
				pleasure += 0.1;
			}
			// everything else lacks enough sensitivity to give a bonus
		} else if (target === "penetrativeTease") {
			pleasure = 1.2 + (isPCCareerInCategory("escort") ? 0.5 : 0);
			pleasure += -0.1 + V.PC.lips / 200;
			if (slave.geneMods.aggressiveSperm === 1 && slave.balls > 0 && slave.vasectomy !== 1 && isVirile(slave)) { // does not affect sex counts here. PC takes it until slave orgasms?
				pleasure *= 1.2;
			}
		} else if (target === "vaginal") {
			pleasure = 1.2; // base player skill
			if (V.PC.dick > 0) {
				if (canPenetrate(V.PC)) {
					dickSize = relativeDickSize(slave, V.PC, "vagina");
					if (dickSize > 0) {
						pleasure += 0.2;
					} else if (dickSize < 0) {
						pleasure -= 0.5;
						tinyDick = true;
					}
				} else {
					pleasure -= 0.7;
				}
			} else if (V.PC.clit >= 3) {
				pleasure += (-0.4 + (V.PC.clit / 10));
			} else if (V.boughtItem.toys.smartStrapon === 1) {
				pleasure += 0.5;
			}
			if (slave.prostate > 0) {
				pleasure += 0.5;
			}
			if (slave.skill[target] >= 100) {
				pleasure += 0.6;
			} else if (slave.skill[target] > 60) {
				pleasure += 0.3;
			} else if (slave.skill[target] > 30) {
				pleasure += 0.1;
			}
		} else if (target === "anal") {
			pleasure = 1.2; // base player skill
			if (V.PC.dick > 0) {
				if (canPenetrate(V.PC)) {
					dickSize = relativeDickSize(slave, V.PC, "anus");
					if (dickSize > 0) {
						pleasure += 0.2;
					} else if (dickSize < 0) {
						pleasure -= 0.5;
						tinyDick = true;
					}
				} else {
					pleasure -= 0.7;
				}
			} else if (V.PC.clit >= 3) {
				pleasure += (-0.4 + (V.PC.clit / 10));
			} else if (V.boughtItem.toys.smartStrapon === 1) {
				pleasure += 0.5;
			}
			if (slave.prostate > 0) {
				pleasure += 0.5;
			}
			if (slave.skill[target] >= 100) {
				pleasure += 0.6;
			} else if (slave.skill[target] > 60) {
				pleasure += 0.3;
			} else if (slave.skill[target] > 30) {
				pleasure += 0.1;
			}
		} else if (target === "oral") {
			// slave does not gain release from sucking/eating you off. They only do if it is their fetish.
			pleasure = (slave.fetish === Fetish.CUMSLUT ? slave.fetishStrength / 50 : -0.4);
			// and if they are a cum addict, you had better have fluids for them
			if (slave.sexualFlaw === SexualFlaw.CUMADDICT) {
				if (hasAnyFluids) {
					pleasure += 1;
				} else {
					pleasure -= 2.5;
				}
			} else {
				if (slave.skill[target] >= 100) {
					pleasure += 0.5;
				} else if (slave.skill[target] > 60) {
					pleasure += 0.2;
				}
			}
		} else if (target === "penetrative") {
			// this might need to be adjusted based off pregmood, so placing it here for now
			pleasure = 1.5 + (isPCCareerInCategory("escort") ? 0.7 : 0);
			if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") {
				pleasure += Math.max(.3 - (V.PC.vagina / 10), -0.3);
			} else {
				pleasure += Math.max(.3 - (V.PC.anus / 10), -0.3);
			}
		}
		return Math.max(pleasure, 0.1);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function useVagina(slave) {
		vaginalQuality = evaluateSexQuality(slave, "vaginal");
		vaginalPleasure = evaluateSlavePleasure(slave, "vaginal");
		acts = libidoToActs;
		if (acts > 200) {
			vaginalUse = random(acts, acts + 35);
		} else if (acts > 100) {
			vaginalUse = random(acts, acts + 30);
		} else if (acts > 50) {
			vaginalUse = random(acts, acts + 15);
		} else if (acts > 25) { // at around this point, the slave is not going to be keeping up
			vaginalUse = random(acts, acts + 8);
		} else if (acts > 10) {
			vaginalUse = random(acts, acts + 5);
		} else if (acts > 5) {
			vaginalUse = random(acts, acts + 3);
		} else {
			vaginalUse = random(acts, acts + 2);
		}
		if (PlayerAggroSperm) {
			vaginalUse = Math.round(vaginalUse / 2);
		} else {
			vaginalUse = Math.round(vaginalUse);
		}
		if (isHorny(slave)) { // unless she is also a sex maniac
			qualitySex = vaginalUse;
		} else {
			qualitySex = baseQualitySexActs;
			qualitySex *= (100 + slave.muscles) / 100;
			if (slave.assignment === Job.FUCKTOY) {
				qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
			} else {
				qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
			}
		}
		if (slave.fuckdoll === 0) {
			r.push(`${He}度过这一周`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`未察觉你使用 ${his} 小穴。`);
				qualitySex = 1;
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his} 小穴。`);
				qualitySex--;
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`挑衅地试图让你使用 ${his}令人不快。`);
				qualitySex -= 10;
			} else if (slave.devotion < -20) {
				r.push(`在你使用她时，时而挣扎，时而像尸体般躺着 ${his} 小穴。`);
				qualitySex -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`不情愿地接受你使用 ${his} 小穴。`);
				qualitySex--;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`作为崇拜你的顺从者，用  满足你的快感 ${his}女性气质。`);
				qualitySex += 3;
			} else if (slave.devotion <= 50) {
				r.push(`顺从地以传统方式服侍你，将你带入 ${his}女性气质。`);
				qualitySex++;
			} else {
				r.push(`以传统方式服侍你，温暖你的床榻，深情地将你带入 ${his}女性气质。`);
				qualitySex += 3;
			}
			if (slave.assignment === Job.CONCUBINE) {
				qualitySex += 6;
			} else if (slave.assignment === Job.MASTERSUITE) {
				qualitySex += 3;
			}
			if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.vaginal > 60) {
				qualitySex += 20;
			}
			qualitySex = Math.max(qualitySex, 0);
			excessSex = vaginalUse - qualitySex;
			if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
				if (excessSex > 0) {
					r.push(`你选择与${him}发生关系`);
					excessSex = 0;
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
				vaginalUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`你选择与${him}发生关系`);
					vaginalUse = qualitySex + excessSexLimit -1;
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
			} else {
				r.push(`你有足够的性精力去肏 ${him}`);
			}
			// cull excess if satisfied
			if (excessSex > 0) {
				if (qualitySex * vaginalQuality >= energyPerSlave) {
					vaginalUse = vaginalUse - excessSex;
					excessSex = 0;
				}
			}
			if (slave.fetish === Fetish.MINDBROKEN) {
				if (vaginalUse >= 200) {
					r.push(`constantly.`);
				} else if (vaginalUse >= 100) {
					r.push(`大约每小时一次。`);
				} else if (vaginalUse >= 50) {
					r.push(`整天都会发生。`);
				} else if (vaginalUse >= 14) {
					r.push(`一天几次。`);
				} else if (vaginalUse >= 7) {
					r.push(`至少一天一次。`);
				} else {
					r.push(`偶尔发生。`);
				}
				r.push(`${He}没有反应，即使${his} 身体如此，所以性爱并不十分令人满足。`);
				excessSex = 0;
			} else if (slave.trust >= -20 && slave.devotion <= 20) {
				if (vaginalUse >= 200) {
					r.push(`constantly; the eternal`);
					slave.devotion -= 15;
					slave.trust -= 30;
				} else if (vaginalUse >= 100) {
					r.push(`about once an hour; the unending`);
					slave.devotion -= 10;
					slave.trust -= 20;
				} else if (vaginalUse >= 50) {
					r.push(`throughout the day; the constant`);
					slave.devotion -= 7;
					slave.trust -= 15;
				} else if (vaginalUse >= 14) {
					r.push(`several times a day; the frequent`);
					slave.devotion -= 5;
					slave.trust -= 15;
				} else if (vaginalUse >= 7) {
					r.push(`at least once a day; the regular`);
					slave.devotion -= 3;
					slave.trust -= 9;
				} else {
					r.push(`on occasion; the threat of`);
					slave.devotion -= 3;
					slave.trust -= 3;
				}
				r.push(`强奸让 ${him}充满 <span class="devotion dec">厌恶</span> 和 <span class="trust dec">恐惧。</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你在性方面对 ${him} 来说太过头了，一旦 ${he} 跟不上，你就只能乏味地操着 ${his} 毫无反应的身体。`);
					} else {
						r.push(`性爱很糟糕，所以你 ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
					}
				}
			} else if (slave.devotion <= 20) {
				if (vaginalUse >= 200) {
					r.push(`持续不断地；总是让你待在${him}`);
					slave.devotion += 6;
				} else if (vaginalUse >= 100) {
					r.push(`about once an hour; submitting to your seemingly endless use`);
					slave.devotion += 5;
				} else if (vaginalUse >= 50) {
					r.push(`throughout the day; submitting to your constant use`);
					slave.devotion += 4;
				} else if (vaginalUse >= 14) {
					r.push(`several times a day; submitting to your frequent use`);
					slave.devotion += 3;
				} else if (vaginalUse >= 7) {
					r.push(`at least once a day; submitting to your regular use`);
					slave.devotion += 2;
				} else {
					r.push(`on occasion; submitting to your use`);
					slave.devotion += 1;
				}
				r.push(`<span class="devotion inc">让 ${him}</span>习惯于做你的性奴。`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你在性方面对 ${him} 来说太过头了，一旦 ${he} 跟不上，你就只能乏味地操着 ${his} 毫无反应的身体。`);
					} else {
						r.push(`性爱很糟糕，所以你 ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
					}
				}
			} else {
				if (vaginalUse >= 200) {
					r.push(`constantly; non-stop`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (vaginalUse >= 100) {
					r.push(`about once an hour; the seemingly endless`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (vaginalUse >= 50) {
					r.push(`throughout the day; constant,`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (vaginalUse >= 14) {
					r.push(`several times a day; frequent,`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (vaginalUse >= 7) {
					r.push(`several times a day; regular,`);
					slave.devotion += 2;
					slave.trust += 1;
				} else {
					r.push(`on occasion;`);
					slave.devotion += 1;
					slave.trust += 1;
				}
				if (excessSex < excessSexLimit) {
					r.push(`与你愉快的性爱让 ${him} <span class="devotion inc">更亲近你</span>，并促使 ${him} <span class="trust inc">信任你。</span>`);
					if (excessSex > 0) { // qualitySex should always be at least 1 here
						r.push(`${He} 无法跟上你的性欲，所以为了防止事情变成一连串令人不快的强奸，你刻意强调这些行为的亲密感，以保持 ${his} 的信念不受玷污。`);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape
					r.push(`与你发生性关系会令${him} <span class="devotion inc">更加接近你,</span> 但${him}无法跟上你的性欲。你继续从${him}中获得快感，毫不在意，因为${his}的生命对你来说毫无价值，${him}, ${he} <span class="trust inc">也不希望是别的样子。</span>`);
					slave.trust += 2;
				} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
					r.push(`令人愉快的性关系会令${him} <span class="devotion inc">更加接近你。</span> 大多数奴隶都跟不上你的性欲，但既然你的需求至高无上, ${he} is happy to be <span class="trust inc">relied upon</span> 只要你需要，就一直服侍你。`);
					slave.trust += 1;
				} else {
					r.push(`与你发生性关系会令${him} <span class="devotion inc">更加接近你,</span> 但${him}无法跟上你的性欲。你继续从${him} 不顾一切，甚至在 ${he} has given you everything ${he} 可以管理，彻底 <span class="trust dec">打破幻觉</span> 那 ${he} 不过是你消遣的玩物罢了。`);
					slave.trust -= Math.min(Math.trunc(excessSex / 3), 20);
				}
			}
			if (qualitySex >= vaginalUse || slave.fetish === Fetish.MINDBROKEN) {
				slaveNeed -= (vaginalUse * (5 * vaginalPleasure));
				playerNeed -= (vaginalUse * vaginalQuality);
			} else {
				slaveNeed -= (qualitySex * (5 * vaginalPleasure));
				playerNeed -= (qualitySex * vaginalQuality);
				if ((slave.sexualFlaw === SexualFlaw.SELFHATING || slave.sexualFlaw === SexualFlaw.NEGLECT) && excessSex >= excessSexLimit) {
					if (nullPC || PCNoTool) {
						playerNeed -= (excessSex * .1);
					} else {
						playerNeed -= excessSex;
					}
					slave.need = 0;
				} else {
					slaveNeed -= (excessSex * .5);
					if (nullPC || PCNoTool) {
						playerNeed -= (excessSex * .1);
					} else {
						playerNeed -= (excessSex * .5);
					}
				}
			}
			if (nullPC || PCNoTool) {
				r.push(`你 <span class="warning">并不具备从插入中获取性高潮的合适条件,</span> 所以你的努力更多是做做样子，而非为了纾解。`);
				if (initialNeed < playerNeed) {
					r.push(`事实上，这一番动作让你比开始时更加燥热难耐。`);
				}
			} else if (qualitySex > 0) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.skill.vaginal >= 100) {
						r.push(`${His} 精湛的技巧让每一次抽送都物有所值。`);
					} else if (slave.skill.vaginal > 60) {
						r.push(`${His} 娴熟的技巧让你在性爱后美妙地感到精疲力尽。`);
					} else if (slave.skill.vaginal > 30) {
						r.push(`${His} 技巧帮助你达到那些格外强烈的高潮。`);
					} else if (slave.skill.vaginal > 10) {
						r.push(`${He}'的技巧足以成为一场令人享受的性爱，但还不足以称得上出类拔萃。`);
					} else {
						r.push(`${He}'对如何正确使用一窍不通 ${his} 为了取悦阴茎而扮演女人，与之发生性关系 ${him}笨拙且不足。`);
					}
				}
				if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
					r.push(`Your penis can'并不能完全塞进${girl}，所以你'只能被迫凑合着用它整根的长度抵着摩擦 ${his} 阴部。`);
				} else {
					if (slave.vagina > 4) {
						r.push(`${He}'非常松弛，使快感大大降低。`);
					} else if (slave.vagina > 3) {
						r.push(`${He}'s 松得令人不适，使快感减弱。`);
					} else if (slave.vagina > 2) {
						r.push(`${He}'有点松，但不算太松。`);
					} else if (slave.vagina > 1) {
						r.push(`${He}'相当紧致，放大了你的快感。`);
					} else {
						r.push(`${He}'又紧又舒服，放大了你的快感。`);
					}
				}
				if (V.PC.vagina >= 0 && V.PC.clit < 3 && V.PC.dick === 0) {
					r.push(`你的智能绑带假阳具会动态调整自身以最大化你的快感。它与你的动作同步，每次抽送都会让你的阴蒂和外阴泛起酥麻的快感，并在检测到 ${his} 即将高潮的迹象时稳步增强强度。`);
					if (V.PC.belly >= 15000) {
						r.push(`你需要 ${his} 需要他人帮忙才能戴上，因为肚子挡住了,`);
						if (slave.fetish === "pregnancy") {
							r.push(`这是${he}非常乐意做的事。`);
						} else if (slave.devotion < -20) {
							r.push(`这是${he}讨厌必须做的事。`);
						} else {
							r.push(`但 ${he} 不介意帮你做这件事。`);
						}
					}
				}
				if (slave.sexualFlaw === SexualFlaw.HATESPEN) {
					r.push(`${He} 讨厌被插入，而想到这件事所引发的恐慌会损害你的快感。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只是躺在那里承受，即使 ${he}享受它。`);
				}
				if (vaginalQuality < 1) {
					r.push(`简而言之， ${he}是<span class="noteworthy">一个糟糕的性伴侣。</span>`);
				}
				if (PlayerAggroSperm) {
					r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
					if (V.PC.dick === 0) {
						tryKnockMeUp(V.PC, (.1 * vaginalUse) - 50, 2, V.PC);
					}
				}
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.sexualFlaw === SexualFlaw.HATESPEN && slave.devotion > 50 && excessSex < excessSexLimit) {
						r.push(`情感上的亲近 <span class="flaw break">消解了 ${his}对插入的憎恨。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.STRUGGLE && excessSex >= excessSexLimit && excessSex >= random(-100, 100)) {
						r.push(`${His} 酸痛、饱受蹂躏的阴道让 ${him} <span class="flaw gain">畏惧进一步的插入。</span>`);
						slave.sexualFlaw = SexualFlaw.HATESPEN;
					}
					if (slave.skill.vaginal < 100) {
						r.push(`在花了大量时间进行平淡的性爱之后, ${his} <span class="skill inc">阴道技巧提高了。</span>`);
						r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
					}
				}
			}
			if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${He}经常以你的`);
						if (perceivedGender(V.PC) < -1) {
							r.push(`strong`);
						} else {
							r.push(`soft`);
						}
						r.push(`${pcHands} 抱着 ${him}，你的阴茎将热意传遍 ${his} 核心，`);
						if (slave.fetishKnown === 1) {
							r.push(`<span class="devotion inc">令人满足的 ${his} 生命的角色完全.</span>`);
						} else {
							r.push(`${he} <span class="devotion inc">似乎很享受</span>做你的性玩具。`);
						}
						slave.devotion += 2;
					} else if (fetishChange > random(0, 100)) {
						slave.fetish = Fetish.SUBMISSIVE;
						slave.fetishKnown = 1;
						slave.fetishStrength = 10;
						r.push(`${He}经常以你的`);
						if (perceivedGender(V.PC) < -1) {
							r.push(`strong`);
						} else {
							r.push(`soft`);
						}
						r.push(`${pcHands} 抱着 ${him}，你的阴茎将热意传遍 ${his} 核心，教导 ${him} <span class="fetish gain">一个 ${girl} 的职责就是取悦一个 ${playerPronouns.woman}。</span>`);
					}
				}
			}
		} else {
			r.push(`你持续 ${him} 整个星期和你在一起，使用 ${him} 作为你的个人性玩具`);
			if (vaginalUse >= 200) {
				r.push(`constantly.`);
			} else if (vaginalUse >= 100) {
				r.push(`大约每小时一次。`);
			} else if (vaginalUse >= 50) {
				r.push(`整天都会发生。`);
			} else if (vaginalUse >= 14) {
				r.push(`一天几次。`);
			} else if (vaginalUse >= 7) {
				r.push(`至少一天一次。`);
			} else {
				r.push(`偶尔发生。`);
			}
			r.push(`当你不在使用 ${him}, ${he}`);
			if (!canStand(slave)) {
				r.push(`rests`);
			} else {
				r.push(`stands`);
			}
			r.push(`就在近旁，默默等待你下令呈献 ${his} 小穴。`);
			if (nullPC || PCNoTool) {
				playerNeed -= (vaginalUse * .2);
			} else {
				playerNeed -= vaginalUse;
			}
			slaveNeed -= (vaginalUse * vaginalPleasure);
			excessSex = 0;
		}
		if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
			tryKnockMeUp(slave, vaginalUse, 0, V.PC);
		}
		seX(slave, "vaginal", V.PC, "penetrative", vaginalUse);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function useAnus(slave) {
		analQuality = evaluateSexQuality(slave, "anal");
		analPleasure = evaluateSlavePleasure(slave, "anal");
		acts = libidoToActs;
		if (acts > 200) {
			analUse = random(acts, acts + 35);
		} else if (acts > 100) {
			analUse = random(acts, acts + 30);
		} else if (acts > 50) {
			analUse = random(acts, acts + 15);
		} else if (acts > 25) { // at around this point, the slave is not going to be keeping up
			analUse = random(acts, acts + 8);
		} else if (acts > 10) {
			analUse = random(acts, acts + 5);
		} else if (acts > 5) {
			analUse = random(acts, acts + 3);
		} else {
			analUse = random(acts, acts + 2);
		}
		if (PlayerAggroSperm) {
			analUse = Math.round(analUse / 2);
		} else {
			analUse = Math.round(analUse);
		}
		if (isHorny(slave)) { // unless she is also a sex maniac
			qualitySex = analUse;
		} else {
			qualitySex = baseQualitySexActs;
			qualitySex *= (100 + slave.muscles) / 100;
			if (slave.assignment === Job.FUCKTOY) {
				qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
			} else {
				qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
			}
		}
		if (slave.fuckdoll === 0) {
			r.push(`${He}度过这一周`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`未察觉你使用 ${his} 肛门。`);
				qualitySex = 1;
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his} 肛门。`);
				qualitySex--;
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`挑衅地试图让你使用 ${his} 肛门不舒服。`);
				qualitySex -= 10;
			} else if (slave.devotion < -20) {
				r.push(`在你鸡奸 ${him} 时挣扎尖叫。`);
				qualitySex -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`在你 sodomize ${him} 时痛苦地扭动着。`);
				qualitySex--;
			} else if (slave.devotion <= 50) {
				r.push(`服从地接受你对 ${his} 屁眼。`);
				qualitySex++;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.BUTTSLUT) {
				r.push(`作为你崇拜的肛门奴隶，因……的感觉而高潮`);
				if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
					r.push(`你射精到`);
				} else if (V.PC.dick !== 0) {
					r.push(`你胀硬的勃起摩擦着`);
				} else if (V.PC.clit >= 3) {
					r.push(`你的阴蒂上`);
				} else {
					r.push(`你最喜欢的 strapon 上`);
				}
				r.push(`${his} 臀部。`);
				qualitySex += 3;
			} else {
				r.push(`为你暖床，并忠心地用……满足你的性需求 ${his} 肛门。`);
				qualitySex += 2;
			}
			if (slave.assignment === Job.CONCUBINE) {
				qualitySex += 6;
			} else if (slave.assignment === Job.MASTERSUITE) {
				qualitySex += 3;
			}
			if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.anal > 60) {
				qualitySex += 20;
			}
			qualitySex = Math.max(qualitySex, 0);
			excessSex = analUse - qualitySex;
			if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
				if (excessSex > 0) {
					r.push(`你选择去 fuck ${his} 的屁股`);
					excessSex = 0;
				} else {
					r.push(`你有足够的性精力去肏 ${his}屁股`);
				}
				analUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`你选择去 fuck ${his} 的屁股`);
					analUse = qualitySex + excessSexLimit -1;
				} else {
					r.push(`你有足够的性精力去肏 ${his}屁股`);
				}
			} else {
				r.push(`你有足够的性精力去肏 ${his}屁股`);
			}
			// cull excess if satisfied
			if (excessSex > 0) {
				if (qualitySex * analQuality >= energyPerSlave) {
					analUse = analUse - excessSex;
					excessSex = 0;
				}
			}
			if (slave.fetish === Fetish.MINDBROKEN) {
				if (analUse >= 200) {
					r.push(`constantly.`);
				} else if (analUse >= 100) {
					r.push(`大约每小时一次。`);
				} else if (analUse >= 50) {
					r.push(`整天都会发生。`);
				} else if (analUse >= 14) {
					r.push(`一天几次。`);
				} else if (analUse >= 7) {
					r.push(`至少一天一次。`);
				} else {
					r.push(`偶尔发生。`);
				}
				r.push(`${He}没有反应，即使${his} 身体如此，所以性爱并不十分令人满足。`);
				excessSex = 0;
			} else if (slave.trust >= -20 && slave.devotion <= 20) {
				if (analUse >= 200) {
					r.push(`constantly; the eternal`);
					slave.devotion -= 15;
					slave.trust -= 30;
				} else if (analUse >= 100) {
					r.push(`about once an hour; the unending`);
					slave.devotion -= 10;
					slave.trust -= 20;
				} else if (analUse >= 50) {
					r.push(`throughout the day; the constant`);
					slave.devotion -= 7;
					slave.trust -= 15;
				} else if (analUse >= 14) {
					r.push(`several times a day; the frequent`);
					slave.devotion -= 5;
					slave.trust -= 15;
				} else if (analUse >= 7) {
					r.push(`at least once a day; the regular`);
					slave.devotion -= 3;
					slave.trust -= 9;
				} else {
					r.push(`on occasion; the threat of`);
					slave.devotion -= 3;
					slave.trust -= 3;
				}
				r.push(`肛奸让 ${him}充满 <span class="devotion dec">厌恶</span> 和 <span class="trust dec">恐惧。</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你在性方面对 ${him} 来说太过头了，一旦 ${he} 跟不上，你就只能乏味地操着 ${his} 毫无反应的身体。`);
					} else {
						r.push(`性爱很糟糕，所以你 ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
					}
				}
			} else if (slave.devotion <= 20) {
				if (analUse >= 200) {
					r.push(`的持续使用；让你一直待在 ${his}肛门`);
					slave.devotion += 6;
				} else if (analUse >= 100) {
					r.push(`处，大约每小时一次；让你持续地 ${his}肛门被你无尽地贯穿`);
					slave.devotion += 5;
				} else if (analUse >= 50) {
					r.push(`全天候；持续地允许你贯穿 ${his}肛门`);
					slave.devotion += 4;
				} else if (analUse >= 14) {
					r.push(`每天数次；频繁地允许你穿透 ${his}肛门`);
					slave.devotion += 3;
				} else if (analUse >= 7) {
					r.push(`每天至少一次；定期地允许你穿透 ${his}肛门`);
					slave.devotion += 2;
				} else {
					r.push(`偶尔；允许你穿透 ${his}肛门`);
					slave.devotion += 1;
				}
				r.push(`<span class="devotion inc">让 ${him}</span>习惯于做你的性奴。`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你在性方面对 ${him} 来说太过头了，一旦 ${he} 跟不上，你就只能乏味地操着 ${his} 毫无反应的身体。`);
					} else {
						r.push(`性爱很糟糕，所以你 ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
					}
				}
			} else {
				if (analUse >= 200) {
					r.push(`constantly; chain`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (analUse >= 100) {
					r.push(`about once an hour; endlessly`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (analUse >= 50) {
					r.push(`throughout the day; constantly`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (analUse >= 14) {
					r.push(`several times a day; frequently`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (analUse >= 7) {
					r.push(`at least once a day; regularly`);
					slave.devotion += 2;
					slave.trust += 1;
				} else {
					r.push(`on occasion;`);
					slave.devotion += 1;
					slave.trust += 1;
				}
				if (slave.sexualFlaw === SexualFlaw.ANALADDICT) {
					r.push(`高潮于你对 ${his} 后面<span class="devotion inc">束缚 ${him} 对你。</span>`);
					if (excessSex >= excessSexLimit) {
						r.push(`大多数奴隶都跟不上你的性欲，但既然没有东西塞在……里的每一刻都 ${his} 肛门是一个浪费的时刻， ${he} 对${he}可以依靠你<span class="trust inc">来保持</span>${him}填满。`);
					} else {
						r.push(`通过喂养${his}你对肛交上瘾，你养成了一种<span class="trust inc">信任你</span>来保持<span class="trust inc">的</span>${his}肛门填满。`);
					}
					slave.trust += 3;
				} else if (excessSex < excessSexLimit) {
					r.push(`因你插入${his}后庭而达到高潮，使${him}<span class="devotion inc">更加亲近你</span>，并促使${him}去<span class="trust inc">信任你。</span>`);
					if (excessSex > 0) { // qualitySex should always be at least 1 here
						r.push(`${He}无法跟上你的性欲，为避免演变成一连串的肛交强奸，你渲染了这些行为的亲密感，以保持${his}的信念不受玷污。`);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape
					r.push(`高潮于你对 ${his}肛门带来${him} <span class="devotion inc">更加接近你,</span> 但${him}无法跟上你的性欲。你继续从${him}中获得快感，毫不在意，因为${his}的生命对你来说毫无价值，${him}, ${he} <span class="trust inc">也不希望是别的样子。</span>`);
					slave.trust += 2;
				} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
					r.push(`高潮于你对 ${his} 后面的抽屉 ${him} <span class="devotion inc">更加接近你。</span> 大多数奴隶都跟不上你的性欲，但既然你的需求至高无上, ${he} is happy to be <span class="trust inc">relied upon</span> 只要你需要，就一直服侍你。`);
					slave.trust += 1;
				} else {
					r.push(`高潮于你对 ${his} 后面的抽屉 ${him} <span class="devotion inc">更加接近你,</span> 但${him}无法跟上你的性欲。你继续从${him} 不顾一切，甚至在 ${he} has given you everything ${he} 可以管理，彻底 <span class="trust dec">打破幻觉</span> 那 ${he} 不过是你消遣的玩物罢了。`);
					slave.trust -= Math.min(Math.trunc(excessSex / 3), 20);
				}
			}
			if (qualitySex >= analUse || slave.sexualFlaw === SexualFlaw.ANALADDICT || slave.fetish === Fetish.MINDBROKEN) {
				slaveNeed -= (analUse * (5 * analPleasure));
				playerNeed -= (analUse * analQuality);
			} else {
				slaveNeed -= (qualitySex * (5 * analPleasure));
				playerNeed -= (qualitySex * analQuality);
				if ((slave.sexualFlaw === SexualFlaw.SELFHATING || slave.sexualFlaw === SexualFlaw.NEGLECT) && excessSex >= excessSexLimit) {
					if (nullPC || PCNoTool) {
						playerNeed -= (excessSex * .1);
					} else {
						playerNeed -= excessSex;
					}
					slave.need = 0;
				} else {
					slaveNeed -= (excessSex * .5);
					if (nullPC || PCNoTool) {
						playerNeed -= (excessSex * .1);
					} else {
						playerNeed -= (excessSex * .5);
					}
				}
			}
			if (nullPC || PCNoTool) {
				r.push(`你 <span class="warning">并不具备从插入中获取性高潮的合适条件,</span> 所以你的努力更多是做做样子，而非为了纾解。`);
				if (initialNeed < playerNeed) {
					r.push(`事实上，这一番动作让你比开始时更加燥热难耐。`);
				}
			} else if (qualitySex > 0) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.skill.anal >= 100) {
						r.push(`${His} 精湛的技巧让每一次抽送都物有所值。`);
					} else if (slave.skill.anal > 60) {
						r.push(`${His} 娴熟的技巧让你在性爱后美妙地感到精疲力尽。`);
					} else if (slave.skill.anal > 30) {
						r.push(`${His} 技巧帮助你达到那些格外强烈的高潮。`);
					} else if (slave.skill.anal > 10) {
						r.push(`${He}'的技巧足以成为一场令人享受的性爱，但还不足以称得上出类拔萃。`);
					} else {
						r.push(`${He}'对如何正确使用一窍不通 ${his} 用肛门取悦阴茎，与之发生性关系 ${him}笨拙且不足。`);
					}
				}
				if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
					r.push(`你的阴茎显然无法完全插入 ${his} 肛门，所以你只能退而求其次，在臀缝间磨蹭 ${his} 臀部。`);
				} else {
					if (slave.anus > 4) {
						r.push(`${He}'非常松弛，使快感大大降低。`);
					} else if (slave.anus > 3) {
						r.push(`${He}'s 松得令人不适，使快感减弱。`);
					} else if (slave.anus > 2) {
						r.push(`${He}'有点松，但不算太松。`);
					} else if (slave.anus > 1) {
						r.push(`${He}'相当紧致，放大了你的快感。`);
					} else {
						r.push(`${He}'又紧又舒服，放大了你的快感。`);
					}
				}
				if (V.PC.vagina >= 0 && V.PC.clit < 3 && V.PC.dick === 0) {
					r.push(`你的智能绑带假阳具会动态调整自身以最大化你的快感。它与你的动作同步，每次抽送都会让你的阴蒂和外阴泛起酥麻的快感，并在检测到 ${his} 即将高潮的迹象时稳步增强强度。`);
					if (V.PC.belly >= 15000) {
						r.push(`你需要 ${his} 需要他人帮忙才能戴上，因为肚子挡住了,`);
						if (slave.fetish === "pregnancy") {
							r.push(`这是${he}非常乐意做的事。`);
						} else if (slave.devotion < -20) {
							r.push(`这是${he}讨厌必须做的事。`);
						} else {
							r.push(`但 ${he} 不介意帮你做这件事。`);
						}
					}
				}
				if (slave.sexualFlaw === SexualFlaw.HATESANAL) {
					r.push(`${He} 讨厌被肛交插入，由此产生的恐慌念头会损害你的享受。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只是躺在那里承受，即使 ${he}享受它。`);
				}
				if (analQuality < 1) {
					r.push(`简而言之， ${he}是<span class="noteworthy">一个糟糕的性伴侣。</span>`);
				}
			}
			if (PlayerAggroSperm) {
				r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
				if (V.PC.dick === 0) {
					tryKnockMeUp(V.PC, (.1 * analUse) - 50, 2, V.PC);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.sexualFlaw === SexualFlaw.HATESANAL && slave.devotion > 50 && excessSex < excessSexLimit) {
					r.push(`${He}'s 足够忠诚，能从肛交中获得情感上的亲密感，这 <span class="flaw break">resolves ${his} 对该行为的憎恨。</span>`);
					slave.sexualFlaw = SexualFlaw.NONE;
				} else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.PAINAL && excessSex >= excessSexLimit && excessSex >= random(-100, 100)) {
					r.push(`${His}被撕裂蹂躏的肛门让${him}<span class="flaw gain">畏惧进一步的肛交插入。</span>`);
					slave.sexualFlaw = SexualFlaw.HATESANAL;
				}
				if (slave.skill.anal < 100) {
					r.push(`在长时间被操屁股之后, ${his} <span class="skill inc">肛交技巧提高。</span>`);
					r.push(slaveSkillIncrease('anal', slave, trainingEfficiency));
				}
			}
			if (slave.fetish === Fetish.BUTTSLUT) {
				if (slave.fetishKnown === 1) {
					r.push(`${He}<span class="devotion inc">极为享受</span>${his}的后庭被当作你的私人`);
					if (V.PC.dick !== 0) {
						if (canPenetrate(V.PC)) {
							r.push(`阴茎枪套。`);
						} else {
							r.push(`cocksleeve.`);
						}
					} else if (V.PC.clit >= 3) {
						r.push(`阴蒂枪套。`);
					} else {
						r.push(`plaything.`);
					}
				} else {
					r.push(`${He}<span class="devotion inc">似乎比寻常奴隶更享受</span> 肛交。`);
				}
				slave.devotion += 2;
			} else if (fetishChange > random(0, 100)) {
				slave.fetishKnown = 1;
				slave.fetishStrength = 10;
				slave.fetish = Fetish.BUTTSLUT;
				r.push(`在反复的肛门高潮之后，<span class="fetish gain">${he}开始渴望${his}下一次肛交。</span>`);
			}
		} else {
			r.push(`你持续 ${him} 整个星期和你在一起，使用 ${him} 作为你的个人性玩具`);
			if (analUse >= 200) {
				r.push(`constantly.`);
			} else if (analUse >= 100) {
				r.push(`大约每小时一次。`);
			} else if (analUse >= 50) {
				r.push(`整天都会发生。`);
			} else if (analUse >= 14) {
				r.push(`一天几次。`);
			} else if (analUse >= 7) {
				r.push(`至少一天一次。`);
			} else {
				r.push(`偶尔发生。`);
			}
			r.push(`当你不在使用 ${him}, ${he}`);
			if (!canStand(slave)) {
				r.push(`rests`);
			} else {
				r.push(`stands`);
			}
			r.push(`就在近旁，默默等待你下令呈献 ${his} 混蛋。`);
			if (nullPC || PCNoTool) {
				playerNeed -= (analUse * .2);
			} else {
				playerNeed -= analUse;
			}
			slaveNeed -= (analUse * analPleasure);
			excessSex = 0;
		}
		if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
			tryKnockMeUp(slave, analUse, 1, V.PC);
		}
		seX(slave, "anal", V.PC, "penetrative", analUse);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function useMouth(slave) {
		oralQuality = evaluateSexQuality(slave, "oral");
		oralPleasure = evaluateSlavePleasure(slave, "oral");
		acts = libidoToActs;
		if (acts > 200) {
			oralUse = random(acts, acts + 35);
		} else if (acts > 100) {
			oralUse = random(acts, acts + 30);
		} else if (acts > 50) {
			oralUse = random(acts, acts + 15);
		} else if (acts > 25) { // at around this point, the slave is not going to be keeping up
			oralUse = random(acts, acts + 8);
		} else if (acts > 10) {
			oralUse = random(acts, acts + 5);
		} else if (acts > 5) {
			oralUse = random(acts, acts + 3);
		} else {
			oralUse = random(acts, acts + 2);
		}
		if (PlayerAggroSperm) {
			oralUse = Math.round(oralUse / 2);
		} else {
			oralUse = Math.round(oralUse);
		}
		if (isHorny(slave) || nullPC) { // unless she is also a sex maniac
			qualitySex = oralUse;
		} else {
			qualitySex = slave.need / 2;
			if (slave.sexualQuirk === SexualQuirk.GAGFUCK) {
				qualitySex *= 2;
			} else {
				qualitySex += Math.trunc(slave.skill.oral / 10);
			}
			if (slave.assignment === Job.FUCKTOY) {
				qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
			} else {
				qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
			}
		}
		if (slave.fuckdoll === 0) {
			r.push(`${He}度过这一周`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`未察觉你使用 ${his} 嘴。`);
				qualitySex = 1;
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his}`);
				if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) {
					r.push(`喉咙。`);
				} else {
					r.push(`嘴。`);
				}
				qualitySex -= 2;
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`defiantly attempting to make`);
				if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) {
					r.push(`口交${him}`);
				} else if (nullPC) {
					r.push(`和 ${him} 亲热`);
				} else {
					r.push(`你使用 ${his} 的嘴`);
				}
				r.push(`unpleasant.`);
				qualitySex -= 10;
			} else if (slave.devotion < -20) {
				r.push(`挣扎着并吞咽着，当你`);
				if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) {
					r.push(`口fuck${him}.`);
				} else if (V.PC.dick !== 0) {
					r.push(`塞入${his} 脸上。`);
				} else if (nullPC) {
					r.push(`和 ${him} 亲热。`);
				} else {
					r.push(`${isMovable(V.PC) ? "ride" : "grind"} ${his} 脸上。`);
				}
				qualitySex -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`reluctantly`);
				if (V.PC.dick !== 0) {
					r.push(`用...为你服务${his} 嘴。`);
				} else if (nullPC) {
					r.push(`和你亲热。`);
				} else {
					r.push(`舔你的阴蒂。`);
				}
				qualitySex--;
			} else if (slave.devotion <= 50) {
				r.push(`obediently`);
				if (V.PC.dick !== 0) {
					r.push(`吸你的阴茎。`);
				} else if (nullPC) {
					r.push(`和你亲热。`);
				} else {
					r.push(`吃你。`);
				}
				qualitySex++;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT) {
				r.push(`作为你崇拜的口交奴隶，当你高潮时`);
				if (nullPC && V.PC.balls === 0) {
					r.push(`开始失去镇定${his} 舌头揭开你光滑胯下的秘密。`);
				} else {
					r.push(`离开 ${him} 时带着一个`);
					if (V.PC.balls !== 0) {
						r.push(`满嘴的`);
						if (V.PC.vagina !== -1) {
							r.push(`精液或是一个`);
						} else {
							r.push(`cum.`);
						}
					}
					if (V.PC.vagina !== -1) {
						r.push(`脸上沾满你的爱液。`);
					}
				}
				if (V.PC.balls !== 0) {
					if (cumPerSlave > 14) {
						r.push(`你的睾丸产出如此多的精液，供 ${him}来说， ${he} 已经取代了一半 ${his} 以你的精液为食，而你常常让 ${him} 头晕目眩，脸和胸口沾满你黏稠的珠白精液。`);
					} else if (cumPerSlave > 7) {
						r.push(`你的睾丸产生的精液足够 ${he} 通常在吞下一口精液后被颜射，而且 ${he} 因此而爱你。`);
					} else {
						r.push(`${He} 通常必须为 ${his} 分得一份精液，确保从你的`);
						if (fuckSlavesCount > 1) {
							r.push(`尿道，或者从屄里吸出来。`);
						} else {
							r.push(`urethra.`);
						}
					}
				}
				qualitySex += 10;
			} else {
				r.push(`温暖你的床并`);
				if (nullPC) {
					r.push(`全身心地投入到你们充满爱意的热吻中。`);
				} else {
					r.push(`全心全意地关注你的`);
					if (V.PC.dick !== 0) {
						r.push(`cock`);
						if (V.PC.vagina !== -1) {
							r.push(`and`);
						}
					}
					if (V.PC.vagina !== -1) {
						r.push(`pussy`);
					}
					r.push(`用 ${his} 热情的嘴。`);
				}
				qualitySex += 5;
			}
			if (slave.assignment === Job.CONCUBINE) {
				qualitySex += 10;
			} else if (slave.assignment === Job.MASTERSUITE) {
				qualitySex += 5;
			}
			if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.oral > 60) {
				qualitySex += 30;
			}
			qualitySex = Math.max(qualitySex, 0);
			excessSex = oralUse - qualitySex;
			if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
				if (excessSex > 0) {
					r.push(`你选择`);
					excessSex = 0;
				} else {
					r.push(`你有充沛的性欲去`);
				}
				oralUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`你选择`);
					oralUse = qualitySex + excessSexLimit -1;
				} else {
					r.push(`你有充沛的性欲去`);
				}
			} else {
				r.push(`你有充沛的性欲去`);
			}
			// cull excess if satisfied
			if (excessSex > 0) {
				if (qualitySex * oralQuality >= energyPerSlave) {
					oralUse = oralUse - excessSex;
					excessSex = 0;
				}
			}
			if (slave.fetish === Fetish.MINDBROKEN) {
				if (V.PC.dick !== 0 || nullPC) {
					r.push(`使用 ${his} 的嘴`);
				} else {
					r.push(`让${him}舔你`);
				}
				if (oralUse >= 200) {
					r.push(`constantly.`);
				} else if (oralUse >= 100) {
					r.push(`大约每小时一次。`);
				} else if (oralUse >= 50) {
					r.push(`整天都会发生。`);
				} else if (oralUse >= 14) {
					r.push(`一天几次。`);
				} else if (oralUse >= 7) {
					r.push(`至少一天一次。`);
				} else {
					r.push(`偶尔发生。`);
				}
				r.push(`${He}心不在焉地跟随你的引导。`);
				slave.need = 0;
				// maybe inflate her with cum?
			} else if (slave.trust >= -20 && slave.devotion <= 20) {
				if (V.PC.dick !== 0) {
					r.push(`强奸${his}的脸`);
				} else if (nullPC) {
					r.push(`侵犯${his}的嘴`);
				} else {
					r.push(`强迫${him}舔你`);
				}
				if (oralUse >= 200) {
					r.push(`constantly; the eternal`);
					slave.devotion -= 15;
					slave.trust -= 30;
				} else if (oralUse >= 100) {
					r.push(`about once an hour; the unending`);
					slave.devotion -= 10;
					slave.trust -= 20;
				} else if (oralUse >= 50) {
					r.push(`throughout the day; the constant`);
					slave.devotion -= 7;
					slave.trust -= 15;
				} else if (oralUse >= 14) {
					r.push(`several times a day; the frequent`);
					slave.devotion -= 5;
					slave.trust -= 15;
				} else if (oralUse >= 7) {
					r.push(`at least once a day; the regular`);
					slave.devotion -= 3;
					slave.trust -= 9;
				} else {
					r.push(`on occasion; the threat of`);
					slave.devotion -= 3;
					slave.trust -= 3;
				}
				r.push(`性虐待让${him}满怀<span class="devotion dec">厌恶</span>与<span class="trust dec">恐惧。</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你性欲太强，以至于 ${him} 并且一旦 ${he} 精疲力尽，${his} 松弛的嘴唇和无力的舌头几乎没给你带来什么快感。`);
					} else {
						r.push(`在${his}松弛的嘴唇和无力的舌头之间，你几乎找不到乐趣。`);
					}
				}
			} else if (slave.devotion <= 20) {
				if (V.PC.dick !== 0) {
					r.push(`使用 ${his} 的嘴`);
				} else if (nullPC) {
					r.push(`与${him}舌吻`);
				} else {
					r.push(`让${him}舔你`);
				}
				if (oralUse >= 200) {
					r.push(`constantly; always`);
					slave.devotion += 6;
				} else if (oralUse >= 100) {
					r.push(`about once an hour; endlessly`);
					slave.devotion += 5;
				} else if (oralUse >= 50) {
					r.push(`throughout the day; constantly`);
					slave.devotion += 4;
				} else if (oralUse >= 14) {
					r.push(`several times a day; frequently`);
					slave.devotion += 3;
				} else if (oralUse >= 7) {
					r.push(`at least once a day; regularly`);
					slave.devotion += 2;
				} else {
					r.push(`on occasion;`);
					slave.devotion += 1;
				}
				r.push(`为你口交<span class="devotion inc">使${him}</span>习惯于成为你的性奴隶。`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你性欲太强，以至于 ${him} 并且一旦 ${he} 精疲力尽，${his} 松弛的嘴唇和无力的舌头几乎没给你带来什么快感。`);
					} else {
						r.push(`你在${his}松弛的嘴唇和无力的舌头之间体会不到多少乐趣。`);
					}
				}
			} else {
				if (V.PC.dick !== 0) {
					r.push(`得到一个口交`);
					if (V.PC.vagina !== -1) {
						r.push(`以及一些舔阴`);
					}
					r.push(`从 ${him}`);
				} else if (nullPC) {
					if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT && V.PC.balls !== 0) {
						r.push(`被舔尿道口`);
					} else {
						r.push(`与${him}舌吻`);
					}
				} else {
					r.push(`被${him}吃掉`);
				}
				if (oralUse >= 200) {
					r.push(`constantly; always`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (oralUse >= 100) {
					r.push(`about once an hour; endlessly`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (oralUse >= 50) {
					r.push(`throughout the day; constantly`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (oralUse >= 14) {
					r.push(`several times a day; frequently`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (oralUse >= 7) {
					r.push(`several times a day; regularly`);
					slave.devotion += 2;
					slave.trust += 1;
				} else {
					r.push(`on occasion;`);
					slave.devotion += 1;
					slave.trust += 1;
				}
				if (slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					if (!hasAnyFluids) {
						r.push(`只给你快感却毫无回报，会让 ${him} <span class="devotion dec">刻薄的；</span> <span class="trust inc">怎么${he} 信任你</span> 如果你甚至不愿意给予 ${him} 作为回报，溅上一股精液 ${his} 为您服务？`);
						slave.devotion -= 5;
						slave.trust -= 2;
					} else {
						r.push(`给予你愉悦带来 ${him} <span class="devotion inc">更接近你</span>并鼓励${him}每次你给予奖励时，都<span class="trust inc">信任你</span>${him} 带着一抹美味的精液。`);
						if (excessSex > 0) {
							r.push(`无论多么疲惫 ${his} 嘴唇变为； ${he}'只要你继续付钱，我就会继续干下去。`);
						}
						slave.devotion += 1;
						slave.trust += 3;
					}
				} else if (excessSex < excessSexLimit) {
					r.push(`取悦你使${him}<span class="devotion inc">更加亲近你</span>，并促使${him}去<span class="trust inc">信任你。</span>`);
					if (excessSex > 0) { // qualitySex should always be at least 1 here
						r.push(`${He}无法跟上你的性欲，为避免演变成一连串的颜面强奸，你渲染了这些行为的亲密感，以保持${his}的信念不受玷污。`);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape
					r.push(`给予你愉悦带来 ${him} <span class="devotion inc">更加接近你,</span> 但${him} 以现实的方式满足你的性欲。但这并不妨碍 ${him} 无法在 ${his} 力量迫使 ${his} 从言语到行动，而且尽管它'痛苦难忍，${he} <span class="trust inc">不会't have it any other way.</span>`);
					slave.trust += 2;
				} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
					r.push(`给予你愉悦带来 ${him} <span class="devotion inc">更加接近你。</span> 大多数奴隶都跟不上你的性欲，但既然你的需求至高无上, ${he} is more than <span class="trust inc">willing</span> 愿意为你做任何事，哪怕身体承受剧痛。`);
					slave.trust += 1;
				} else {
					r.push(`给予你愉悦带来 ${him} <span class="devotion inc">更加接近你,</span> 但${him} 以满足你的性欲。你需要从 ${him} 获得更多，即使在 ${he} 给了你 ${his} 全部，迫使你从 ${him} 并彻底 <span class="trust dec">打破幻觉</span>，认为 ${he} 不过是你消遣的玩物罢了。`);
					slave.trust -= Math.min(Math.trunc(excessSex / 3), 20);
				}
			}
			if (qualitySex >= oralUse || slave.fetish === Fetish.MINDBROKEN || slave.sexualFlaw === SexualFlaw.CUMADDICT) {
				if (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					playerNeed -= (oralUse * oralQuality);
				} else { // No release due to null, so builds arousal.
					playerNeed += (oralUse * oralQuality * 0.05);
				}
				slaveNeed -= (oralUse * oralPleasure);
			} else {
				if (!nullPC) {
					playerNeed -= (qualitySex * oralQuality);
				} else { // No release due to null, so builds arousal.
					playerNeed += (qualitySex * oralQuality * 0.05);
				}
				slaveNeed -= (qualitySex * oralPleasure);
				if ((slave.sexualFlaw === SexualFlaw.SELFHATING || slave.sexualFlaw === SexualFlaw.NEGLECT) && excessSex >= excessSexLimit) {
					if (nullPC) {
						playerNeed -= (excessSex * .05);
					} else {
						playerNeed -= excessSex;
					}
					slaveNeed -= excessSex;
				} else {
					if (nullPC) {
						playerNeed -= (excessSex * .05);
					} else {
						playerNeed -= (excessSex * .1);
					}
					// no slave need change
				}
			}
			if (nullPC) {
				if (slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					r.push(`通常你会因为缺少设备而难以达到高潮，但这个 ${girl} 是其他东西之后。`);
				} else {
					r.push(`双唇相锁无法让你高潮，所以你的努力更多是做样子，而非为了舒解。`);
					if (initialNeed < playerNeed) {
						r.push(`事实上，这一番折腾反而让你比开始时更加焦躁难耐。`);
					}
				}
			}
			if (qualitySex > 0 && (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT)) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.skill.oral >= 100) {
						r.push(`${His} 高超的技巧能激发出强烈到令你头晕目眩的高潮。`);
					} else if (slave.skill.oral > 60) {
						r.push(`${His} 娴熟的技巧让你在性爱后美妙地感到精疲力尽。`);
					} else if (slave.skill.oral > 30) {
						r.push(`${His} 技巧帮助你达到那些格外强烈的高潮。`);
					} else if (slave.skill.oral > 10) {
						r.push(`${He}'……的技巧足以带来一次愉快的口交，但还不足以算得上出类拔萃。`);
					} else {
						r.push(`${He}'对如何正确使用一窍不通 ${his} 用嘴和舌头取悦你，与之口交 ${him}笨拙且不足。`);
					}
				}
				if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
					r.push(`你的阴茎显然无法完全插入 ${his} 的嘴里而不让 ${his} 下颌外伸，但吸吮前端的做法同样奏效。`);
				}
				if (V.PC.dick !== 0 || nullPC) {
					if (slave.lips >= 100) {
						r.push(`当${he}吸吮你时，${His}的脸穴在你的阴茎周围形成了无法挣脱的密封。`);
					} else if (slave.lips >= 80) {
						r.push(`${His} 巨大的双唇无论包裹住什么，都会留下一个美妙的印记。`);
					} else if (slave.lips >= 60) {
						r.push(`${His} 丰满的嘴唇兼具柔软缓冲感与吸吮感，形成美妙的平衡，为 ${his} 吸吮阴茎。`);
					} else if (slave.lips >= 40) {
						r.push(`${His} 丰满的嘴唇包裹着你的阴茎，感觉美妙极了。`);
					} else if (slave.lips >= 20) {
						r.push(`${His} 饱满的双唇包裹着你的阴茎，感觉真舒服。`);
					} else if (slave.lips > 0) {
						r.push(`${His}薄薄的嘴唇让你的口交几乎没有缓冲。`);
					} else {
						r.push(`${He}的嘴唇如此之薄，你甚至怀疑它们根本不存在。不用说，它们毫无缓冲作用。`);
					}
				}
				if (slave.teeth === "pointy") {
					r.push(`你必须非常小心，避免摩擦到 ${his} 锋利的牙齿或意外被咬，使你无法完全沉浸在行为中。`);
				} else if ((slave.teeth === "fangs" || slave.teeth === "fang") && V.PC.dick !== 0) {
					r.push(`你必须密切注意不要 ${V.PC.foreskin > 0 ? "snag your foreskin on" : "scrape yourself against"} ${slave.teeth === "fangs" ? `${his}的一颗锋利獠牙` : `${his} pointy fang`}.`);
				} else if ((slave.teeth === "straightening braces" || slave.teeth === "cosmetic braces") && V.PC.dick !== 0) {
					r.push(`你必须稍微留意不要 ${V.PC.foreskin > 0 ? "snag your foreskin on" : "scrape yourself against"} ${his} 括号。`);
				} else if (slave.teeth === "removable" && V.PC.dick !== 0) {
					r.push(`你可以毫无顾忌地对 ${him} 进行面部口交，因为 ${he} 没有牙齿能 ${slave.devotion >= -20 ? "bite you with" : "get in the way"}。`);
				}
				if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
					r.push(`${He} 讨厌被 ${his} 嘴巴靠近生殖器，更不用说贴在上面了，而由此产生的崩溃会损害你的享受。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只付出最低限度的努力，即使 ${he}享受它。`);
				}
				if (oralQuality < 1) {
					r.push(`简而言之， ${he} <span class="noteworthy"> 擅长 ${V.PC.dick !== 0 ? "giving head" : "munching carpet"}.</span>`);
				}
			}
			if (PlayerAggroSperm) {
				r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
				if (V.PC.dick === 0) {
					tryKnockMeUp(V.PC, (.1 * oralUse) - 50, 2, V.PC);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if ((slave.devotion >= -20 || slave.trust > 20) && slave.sexualFlaw !== SexualFlaw.HATESORAL && ((slave.need - slaveNeed) > slave.energy / 4) && slave.rules.release.masturbation === 1) { // aroused slave will masturbate if allowed
					r.push(` 性行为变得 ${him} 热情高涨，所以 ${he} 利用了 ${his} 在为你服务时自慰以发泄的许可。`);
					slaveNeed -= oralUse;
				}
				if (slave.sexualFlaw === SexualFlaw.HATESORAL && slave.devotion > 50 && excessSex < excessSexLimit && !nullPC) {
					r.push(`${He} 的忠诚足以从为你口交中获得情感上的亲密，这 <span class="flaw break"> 解决了 ${his} 对该行为的憎恨。</span>`);
					slave.sexualFlaw = SexualFlaw.NONE;
				}
				if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN && V.PC.dick !== 0 && perceivedGender(V.PC) < -1 && slave.devotion > 20) { // 5.0.0?
					r.push(`花了这么多时间近距离接触你的阴茎 <span class="flaw break">reconciles ${him}到为公鸡服务.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && V.PC.vagina !== -1 && perceivedGender(V.PC) >= 0 && slave.devotion > 20) {
					r.push(`花了这么多时间近距离接触你的女性部位 <span class="flaw break">reconciles ${him}转而侍奉一个婊子.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					if (slave.skill.oral < 100) {
						r.push(`花费了很多时间`);
						if (V.PC.dick !== 0) {
							r.push(`吸吮你`);
							if (V.PC.vagina !== -1) {
								r.push(`然后为你舔弄，`);
							} else {
								r.push(`off,`);
							}
						} else if (nullPC) {
							r.push(`舔舐你的尿道,`);
						} else {
							r.push(`吃你阴茎,`);
						}
						r.push(`${his}<span class="skill inc">口才技能提升。</span>`);
						r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
					}
				}
				if (V.PC.balls > 0 || V.PC.vagina >= 0) {
					if (slave.fetish === Fetish.CUMSLUT) {
						if (slave.fetishKnown === 1) {
							r.push(`${He} <span class="devotion inc">仅因这……就狂喜地颤抖</span>`);
							if (canTaste(slave)) {
								r.push(`taste`);
							} else {
								r.push(`feeling`);
							}
							r.push(`你的`);
							if (V.PC.dick === 0) {
								r.push(`girl`);
							}
							r.push(`在${his}的舌头上射精。`);
						} else {
							r.push(`${He} <span class="devotion inc">似乎享受</span> ${his} 作为精液容器的角色比你预想的要多。`);
						}
						slave.devotion += 2;
					} else if (fetishChange > random(0, 100)) {
						slave.fetish = Fetish.CUMSLUT;
						slave.fetishKnown = 1;
						slave.fetishStrength = 10;
						r.push(`${He}经常在`);
						if (V.PC.dick !== 0) {
							r.push(`你的阴茎在${his}的嘴里，`);
						} else if (nullPC) {
							r.push(`${his}的嘴在你的尿道上，`);
						} else {
							r.push(`${his}的嘴在你的阴道上，`);
						}
						r.push(`发觉给 <span class="fetish gain">口交是件很有趣的事。</span>`);
					}
				}
			}
		} else {
			r.push(`你持续 ${him} 整个星期和你在一起，使用 ${him} 作为你的个人性玩具`);
			if (oralUse >= 200) {
				r.push(`constantly.`);
			} else if (oralUse >= 100) {
				r.push(`大约每小时一次。`);
			} else if (oralUse >= 50) {
				r.push(`整天都会发生。`);
			} else if (oralUse >= 14) {
				r.push(`一天几次。`);
			} else if (oralUse >= 7) {
				r.push(`至少一天一次。`);
			} else {
				r.push(`偶尔发生。`);
			}
			r.push(`当你不在使用 ${him}, ${he}`);
			if (!canStand(slave)) {
				r.push(`rests`);
			} else {
				r.push(`stands`);
			}
			r.push(`就在附近，静静地等着你下令打开 ${his} 嘴。`);
			if (!nullPC) {
				playerNeed -= (oralUse * oralQuality);
			} else { // No release due to null, so builds arousal.
				playerNeed += (oralUse * oralQuality * 0.05);
			}
			slaveNeed -= oralUse;
			excessSex = 0;
		}
		if (V.PC.dick > 0) {
			seX(slave, "oral", V.PC, "penetrative", oralUse);
		} else if (V.PC.vagina >= 0) {
			seX(slave, "oral", V.PC, "vaginal", oralUse);
		} else if (hasAnyFluids && slave.sexualFlaw === SexualFlaw.CUMADDICT) {
			seX(slave, "oral", V.PC, "penetrative", oralUse); // should be something else other than penetrative
		} else if (slave.fetish === Fetish.CUMSLUT) {
			seX(slave, "oral", V.PC, "oral", oralUse);
		} // kissing not counted as a sex act UNLESS she is way too into it.
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function useBoobs(slave) {
		let pcBoobsException = false;
		let playerMammaryPleasure = 1;
		mammaryQuality = evaluateSexQuality(slave, "mammary");
		mammaryPleasure = evaluateSlavePleasure(slave, "mammary");
		acts = libidoToActs;
		if (acts > 200) {
			mammaryUse = random(acts, acts + 35);
		} else if (acts > 100) {
			mammaryUse = random(acts, acts + 30);
		} else if (acts > 50) {
			mammaryUse = random(acts, acts + 15);
		} else if (acts > 25) {
			mammaryUse = random(acts, acts + 8);
		} else if (acts > 10) {
			mammaryUse = random(acts, acts + 5);
		} else if (acts > 5) {
			mammaryUse = random(acts, acts + 3);
		} else {
			mammaryUse = random(acts, acts + 2);
		}
		if (PlayerAggroSperm && V.PC.dick !== 0) {
			mammaryUse = Math.round(mammaryUse / 2);
		} else {
			mammaryUse = Math.round(mammaryUse);
		}
		// a very low intensity act, for the most part
		if (isHorny(slave) || (V.PC.dick === 0 && V.PC.clit < 3) || slave.fetish === Fetish.MINDBROKEN || slave.fetish === Fetish.BOOBS || slave.devotion > 20) {
			qualitySex = mammaryUse;
		} else {
			// even considering fuckable nipples, she would have two to split the load between.
			qualitySex = slave.need;
			if (slave.assignment === Job.FUCKTOY) {
				qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
			} else {
				qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
			}
		}
		const boobTerm = slave.boobs >= 300 ? "boobs" : slave.boobs < 300 && perceivedGender(slave) >= -1 ? "flat chest" : "chest";
		if (slave.fuckdoll === 0) {
			r.push(`${He}度过这一周`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`不知道你打算使用${his}的${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "breasts"}。`);
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "breasts"}.`);
				qualitySex = Math.round(qualitySex * 0.75);
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`挑衅地让使用 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} 变得困难。`);
				qualitySex = Math.round(qualitySex * 0.5);
			} else if (slave.devotion < -20) {
				r.push(`试图让 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} 远离你抓握的 ${pcHands}。`);
				qualitySex = Math.round(qualitySex * 0.6);
			} else if (slave.devotion <= 20) {
				r.push(`不情愿地献上 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} 供你使用。`);
				qualitySex = Math.round(qualitySex * 0.8);
			} else if (slave.devotion <= 50) {
				r.push(`顺从地献上 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} 供你使用。`);
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.BOOBS) {
				r.push(`一边呻吟着、颤抖着，一边承受你的给予 ${him} where ${he}最喜欢的是：${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"}.`);
			} else {
				r.push(`让 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} 与你保持持续接触，`);
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					if (slave.boobs >= 300) {
						r.push(`给你喂奶头，`);
					} else if (slave.boobs < 300 && perceivedGender(slave) >= -1) {
						r.push(`给你做阴蒂按摩，`);
					}
				} else {
					r.push(`献上 ${his} ${slave.nipples} 的乳头供你取乐，`);
				}
				if (slave.nipples === NippleShape.FUCKABLE) {
					r.push(`享受你对${his}的乳头阴道的愉悦，`);
				}
				r.push(`休息${slave.boobs >= 300 ? "them" : "it"} 针对你工作时的举动，并充当一个`);
				if (slave.boobs >= 300) {
					r.push(`comfortable`);
				} else if (slave.boobs < 300 && perceivedGender(slave) < -1) {
					r.push(`rugged`);
				}
				r.push(`睡觉时的枕头。`);
			}
			if (slave.assignment === Job.CONCUBINE) {
				qualitySex += 20;
			} else if (slave.assignment === Job.MASTERSUITE) {
				qualitySex += 10;
			}
			if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40) {
				qualitySex += 200;
			}
			qualitySex = Math.max(qualitySex, 0);
			excessSex = mammaryUse - qualitySex;
			if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
				if (excessSex > 0) {
					r.push(`你选择`);
					excessSex = 0;
				} else {
					r.push(`你有充沛的性欲去`);
				}
				mammaryUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`你选择`);
					mammaryUse = qualitySex + excessSexLimit -1;
				} else {
					r.push(`你有充沛的性欲去`);
				}
			} else {
				r.push(`你有充沛的性欲去`);
			}
			// cull excess if satisfied
			if (excessSex > 0) {
				if (qualitySex * mammaryQuality >= energyPerSlave) {
					mammaryUse = mammaryUse - excessSex;
					excessSex = 0;
				}
			}
			if (slave.fetish === Fetish.MINDBROKEN) {
				if (V.PC.dick !== 0) {
					if (slave.nipples === NippleShape.FUCKABLE && canPenetrate(V.PC)) {
						r.push(`去他妈的${his} ${boobTerm}`);
					} else {
						r.push(`来吧 ${his} ${boobTerm}`);
					}
				} else if (V.PC.clit >= 3) {
					r.push(`用你的阴蒂摩擦 ${his} ${boobTerm}`);
				} else {
					r.push(`彻底摸弄 ${his} ${boobTerm}`);
				}
				if (mammaryUse >= 200) {
					r.push(`constantly.`);
				} else if (mammaryUse >= 100) {
					r.push(`大约每小时一次。`);
				} else if (mammaryUse >= 50) {
					r.push(`整天都会发生。`);
				} else if (mammaryUse >= 14) {
					r.push(`一天几次。`);
				} else if (mammaryUse >= 7) {
					r.push(`至少一天一次。`);
				} else {
					r.push(`偶尔发生。`);
				}
				r.push(`${He}心不在焉地跟随你的引导。`);
			} else if (slave.trust >= -20 && slave.devotion <= 20) {
				if (V.PC.dick !== 0) {
					if (slave.nipples === NippleShape.FUCKABLE && canPenetrate(V.PC)) {
						r.push(`去他妈的${his} ${boobTerm}`);
					} else {
						r.push(`来吧 ${his} ${boobTerm}`);
					}
				} else if (V.PC.clit >= 3) {
					r.push(`用你的阴蒂摩擦 ${his} ${boobTerm}`);
				} else {
					r.push(`彻底摸弄 ${his} ${boobTerm}`);
				}
				if (mammaryUse >= 200) {
					r.push(`constantly; the eternal`);
					slave.devotion -= 15;
					slave.trust -= 30;
				} else if (mammaryUse >= 100) {
					r.push(`about once an hour; the unending`);
					slave.devotion -= 10;
					slave.trust -= 20;
				} else if (mammaryUse >= 50) {
					r.push(`throughout the day; the constant`);
					slave.devotion -= 7;
					slave.trust -= 15;
				} else if (mammaryUse >= 14) {
					r.push(`several times a day; the frequent`);
					slave.devotion -= 5;
					slave.trust -= 15;
				} else if (mammaryUse >= 7) {
					r.push(`at least once a day; the regular`);
					slave.devotion -= 3;
					slave.trust -= 9;
				} else {
					r.push(`on occasion; the threat of`);
					slave.devotion -= 3;
					slave.trust -= 3;
				}
				r.push(`性虐待让${him}满怀<span class="devotion dec">厌恶</span>与<span class="trust dec">恐惧。</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你在性方面对 ${him} 来说太过强烈，一旦筋疲力尽，${he} 便无法继续努力增进你的快感。`);
					} else {
						r.push(`你被迫承担了所有工作，但这倒不像 ${his} 缺乏努力会阻碍你使用 ${him}`);
					}
				}
			} else if (slave.devotion <= 20) {
				r.push(`玩弄 ${his} ${boobTerm}`);
				if (mammaryUse >= 200) {
					r.push(`constantly; always`);
					slave.devotion += 6;
				} else if (mammaryUse >= 100) {
					r.push(`about once an hour; endlessly`);
					slave.devotion += 5;
				} else if (mammaryUse >= 50) {
					r.push(`throughout the day; constantly`);
					slave.devotion += 4;
				} else if (mammaryUse >= 14) {
					r.push(`several times a day; frequently`);
					slave.devotion += 3;
				} else if (mammaryUse >= 7) {
					r.push(`at least once a day; regularly`);
					slave.devotion += 2;
				} else {
					r.push(`on occasion;`);
					slave.devotion += 1;
				}
				r.push(`屈服于你的游戏，<span class="devotion inc">使${him}</span> 习惯于成为你的性奴。`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`你在性方面对 ${him} 来说太过强烈，一旦筋疲力尽，${he} 便无法继续努力增进你的快感。`);
					} else {
						r.push(`你被迫承担了所有工作，但这倒不像 ${his} 缺乏努力会阻碍你使用 ${him}`);
					}
				}
			} else {
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					r.push(`与 ${him} 进行乳房性交`);
				} else if (V.PC.boobs >= 300) {
					pcBoobsException = true; // because of course there is an exception
					r.push(`进行互相的乳房性交，直到你们两人都因乳头刺激而高潮`);
				} else if (!nullPC && hasAnyArms(slave)) {
					r.push(`玩弄 ${his} ${boobTerm}，同时 ${he} 让你达到高潮`);
				} else {
					r.push(`玩弄 ${his} ${boobTerm}`);
				}
				if (mammaryUse >= 200) {
					r.push(`constantly; always`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (mammaryUse >= 100) {
					r.push(`about once an hour; endlessly`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (mammaryUse >= 50) {
					r.push(`throughout the day; constantly`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (mammaryUse >= 14) {
					r.push(`several times a day; frequently`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if (mammaryUse >= 7) {
					r.push(`several times a day; regularly`);
					slave.devotion += 2;
					slave.trust += 1;
				} else {
					r.push(`on occasion;`);
					slave.devotion += 1;
					slave.trust += 1;
				}
				r.push(`取悦你使${him}<span class="devotion inc">更加亲近你</span>，并促使${him}去<span class="trust inc">信任你。</span>`);
			}
			if (pcBoobsException) {
				playerMammaryPleasure = 0.3;
				if (V.PC.lactation > 0) {
					V.PC.lactationDuration = 2;
					if (V.PC.boobsMilk > 0) {
						V.PC.boobs -= V.PC.boobsMilk;
						V.PC.boobsMilk = 0;
					}
					playerMammaryPleasure += 1;
				}
				if (V.PC.boobsImplant / V.PC.boobs >= 0.90) {
					playerMammaryPleasure -= 0.3;
				} else if (V.PC.boobsImplant / V.PC.boobs >= 0.75) {
					playerMammaryPleasure -= 0.2;
				}
				if (V.PC.nipples === NippleShape.HUGE || V.PC.nipples === NippleShape.FUCKABLE) { // || V.PC.nipples === NippleShape.DICKNIPS
					playerMammaryPleasure += 0.7;
				} else if (V.PC.nipples === NippleShape.PUFFY || V.PC.nipples === NippleShape.INVERTED || V.PC.nipples === NippleShape.PARTIAL) {
					playerMammaryPleasure += 0.4;
				} else if (V.PC.nipples === NippleShape.CUTE) {
					playerMammaryPleasure += 0.2;
				} else if (V.PC.nipples === NippleShape.TINY) {
					playerMammaryPleasure += 0.1;
				}
			}
			if (qualitySex >= mammaryUse || slave.fetish === Fetish.MINDBROKEN) {
				if (pcBoobsException) {
					playerNeed -= playerMammaryPleasure * mammaryUse;
				} else if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					playerNeed -= mammaryUse * (mammaryQuality + 0.2);
				} else if (slave.devotion > 20 && !nullPC && hasAnyArms(slave)) {
					playerNeed -= mammaryUse;
				} else {
					playerNeed += (mammaryUse * 0.05);
				}
				slaveNeed -= (mammaryUse * mammaryPleasure);
			} else {
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					playerNeed -= qualitySex * (mammaryQuality + 0.2);
				} else {
					playerNeed += (qualitySex * 0.05);
				}
				slaveNeed -= (qualitySex * mammaryPleasure);
				if (slave.sexualFlaw === SexualFlaw.SELFHATING || slave.sexualFlaw === SexualFlaw.NEGLECT) {
					if (V.PC.dick !== 0 || V.PC.clit >= 3) {
						playerNeed -= excessSex * (mammaryQuality + 0.2);
					} else {
						playerNeed += (excessSex * 0.05);
					}
				} else {
					if (V.PC.dick !== 0 || V.PC.clit >= 3) {
						playerNeed -= excessSex * mammaryQuality;
					} else {
						playerNeed += (excessSex * 0.05);
					}
				}
			}
			if (initialNeed < playerNeed) {
				r.push(`而 ${he} 玩弄起来很有趣，但没有性释放会让你比开始时更加兴奋。`);
			}
			if (pcBoobsException) {
				if (V.PC.lactation > 0) {
					r.push(`高潮的快感与挤奶的释放交织在一起，让你感到满足的虚脱—in both boobs and body.`);
				}
				if (V.PC.boobsImplant / V.PC.boobs >= 0.90) {
					r.push(`过大的植入物把你的乳房撑得太薄，你已经失去了大部分感觉。`);
				} else if (V.PC.boobsImplant / V.PC.boobs >= 0.75) {
					r.push(`过大的植入物撑开了你的乳房，拉伸了皮肤，使乳房触觉变得迟钝。`);
				}
				if (V.PC.nipples === NippleShape.HUGE || V.PC.nipples === NippleShape.FUCKABLE) { // || V.PC.nipples === NippleShape.DICKNIPS
					r.push(`你巨大的乳头${V.PC.nipples === NippleShape.FUCKABLE ? ", even if they are facing the wrong way," : ""} 布满了敏感的神经，每一次触碰都让你脊背发颤。`);
					mammaryPleasure += 0.7;
				} else if (V.PC.nipples === NippleShape.PUFFY || V.PC.nipples === NippleShape.INVERTED || V.PC.nipples === NippleShape.PARTIAL) {
					r.push(`你硕大的乳头非常敏感，把玩它们会让你脊背发颤。`);
				} else if (V.PC.nipples === NippleShape.CUTE) {
					r.push(`乳头被拨弄的感觉很舒服。`);
				} else if (V.PC.nipples === NippleShape.TINY) {
					r.push(`Your tiny nipples aren'不太敏感，但当他们时你仍能感受到某种愉悦're worked over.`);
				} else {
					r.push(`你乳头上的神经已受损严重，触碰它们和触碰乳房其他部位没什么两样。`);
				}
				if (V.PC.lactation === 0) {
					r.push(induceLactation(V.PC, Math.max(Math.ceil(mammaryUse / 50), 2)));
				}
			} else if (V.PC.dick !== 0 || V.PC.clit >= 3) {
				if (slave.boobs >= 500) {
					r.push(`${His} 的乳沟将你的 ${V.PC.dick !== 0 ? "dick" : "clit"} 迎入深处。`);
				} else if (slave.boobs < 300) {
					r.push(`${He} 没什么乳沟可言，只能揉搓你的 ${V.PC.dick !== 0 ? "dick" : "clit"}抵着${his}胸骨。`);
				} else {
					r.push(`${He} 没多少乳沟可用，但你也只能凑合着来。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只付出最低限度的努力，即便 ${he}享受它。`);
				}
				if (mammaryQuality < 1) {
					r.push(`简而言之， ${he}<span class="noteworthy">在做胸部按摩时表现得很笨拙.</span>`);
				}
				if (PlayerAggroSperm && V.PC.dick !== 0) {
					r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if ((slave.devotion >= -20 || slave.trust > 20) && hasBothArms(slave) && ((slave.need - slaveNeed) > slave.energy / 4) && slave.rules.release.masturbation === 1) { // aroused slave will masturbate if allowed
					r.push(` 性行为变得 ${him} 热情高涨，所以 ${he} 利用了 ${his} 在为你服务时自慰以发泄的许可。`);
					slaveNeed -= oralUse;
				}
				if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN && slave.devotion > 20 && perceivedGender(V.PC) < -1) {
					r.push(`花这么多时间近距离接触你的阳刚之气 <span class="flaw break">和解${him} 以服务男性性别.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && slave.devotion > 20 && pcBoobsException) {
					r.push(`花这么多时间近距离接触你的阴柔之气 <span class="flaw break">和解${him} 以服务女性。</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (slave.fetish === Fetish.BOOBS) {
					if (slave.fetishKnown === 1) {
						r.push(`${He}<span class="devotion inc">仅因你的触碰就狂喜地颤抖</span>`);
						if (perceivedGender(V.PC) < -1) {
							r.push(`strong`);
						} else {
							r.push(`soft`);
						}
						r.push(`${pcHands}抵着${his}`);
						if (slave.boobs >= 300) {
							r.push(`乳房。`);
						} else if (perceivedGender(slave) >= -1) {
							r.push(`平坦的胸部。`);
						} else {
							r.push(`chest`);
						}
					} else {
						r.push(`${He}<span class="devotion inc">似乎享受</span> 被${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts`);
						} else {
							r.push(`chest`);
						}
						r.push(`比普通的 ${girl} 被爱抚得更多。`);
					}
					slave.devotion += 2;
				} else if (fetishChange > random(0, 100)) {
					slave.fetish = Fetish.BOOBS;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
					r.push(`${He} 仅靠乳头刺激就能达到高潮，并开始表现得仿佛`);
					if (slave.clit > 0 && slave.nipples !== NippleShape.FUCKABLE) {
						r.push(`${he}拥有<span class="fetish gain">三个快感按钮</span>，而不仅仅是一个。`);
					} else if (slave.vagina > -1 && slave.nipples === NippleShape.FUCKABLE) {
						r.push(`${he}拥有<span class="fetish gain">三个阴户</span>，而不仅仅是一个。`);
					} else {
						r.push(`${his}的乳房是${his} <span class="fetish gain">主要性敏感区。</span>`);
					}
				}
			}
		} else {
			r.push(`你持续 ${him} 整个星期和你在一起，使用 ${him} 作为你的个人性玩具`);
			if (mammaryUse >= 200) {
				r.push(`constantly.`);
			} else if (mammaryUse >= 100) {
				r.push(`大约每小时一次。`);
			} else if (mammaryUse >= 50) {
				r.push(`整天都会发生。`);
			} else if (mammaryUse >= 14) {
				r.push(`一天几次。`);
			} else if (mammaryUse >= 7) {
				r.push(`至少一天一次。`);
			} else {
				r.push(`偶尔发生。`);
			}
			r.push(`当你不在使用 ${him}, ${he}`);
			if (!canStand(slave)) {
				r.push(`rests`);
			} else {
				r.push(`stands`);
			}
			r.push(`就在近旁，默默等待你下令呈献 ${his} 胸口。`);
			if (V.PC.dick !== 0 || V.PC.clit >= 3) {
				playerNeed -= mammaryUse * (mammaryQuality + 0.2);
			} else {
				playerNeed += (mammaryUse * 0.05);
			}
			slaveNeed -= (mammaryUse * mammaryPleasure);
		}
		if (slave.lactation === 0) {
			r.push(induceLactation(slave, 2));
		}
		if (pcBoobsException) {
			seX(slave, "mammary", V.PC, "mammary", mammaryUse);
		} else if (V.PC.dick !== 0 || V.PC.clit >= 3) {
			seX(slave, "mammary", V.PC, "penetrative", mammaryUse);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function useDick(slave) {
		let straponUse = 0; // for normal cases where a slave cannot continue but the player demands more.
		penetrativeQuality = evaluateSexQuality(slave, "penetrative");
		penetrativePleasure = evaluateSlavePleasure(slave, "penetrative");
		if (slave.geneMods.aggressiveSperm === 1 && slave.balls > 0 && slave.vasectomy !== 1 && isVirile(slave)) { // does not affect sex counts here. PC takes it until slave orgasms?
			penetrativeQuality *= 1.2;
			penetrativePleasure *= 1.2;
		}
		acts = libidoToActs;
		if (acts > 200) {
			penetrativeUse = random(acts, acts + 35);
		} else if (acts > 100) {
			penetrativeUse = random(acts, acts + 30);
		} else if (acts > 50) {
			penetrativeUse = random(acts, acts + 15);
		} else if (acts > 25) {
			penetrativeUse = random(acts, acts + 8);
		} else if (acts > 10) {
			penetrativeUse = random(acts, acts + 5);
		} else if (acts > 5) {
			penetrativeUse = random(acts, acts + 3);
		} else {
			penetrativeUse = random(acts, acts + 2);
		}
		penetrativeUse = Math.round(penetrativeUse);
		// qualitySex behaves differently here; it governs how many times she can go before she can no longer get it up for you.
		if (isHorny(slave) || slave.career === "a breeding bull") {
			qualitySex = penetrativeUse;
		} else {
			qualitySex = baseQualitySexActs;
			qualitySex *= (100 + slave.muscles) / 100;
			if (slave.assignment === Job.FUCKTOY) {
				qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
			} else {
				qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
			}
		}
		if (slave.fuckdoll === 0) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				if (slave.career === "a breeding bull") {
					if (canGetPregnant(V.PC)) {
						r.push(`${He}整周都急切地试图让你受孕。你有足够的性精力来承受${him}`);
					} else {
						r.push(`你花了一整周时间被 ${him} 在你成功鼓励${him} 骑在你身上之后。你拥有足够的性能量来使用${his} 阴茎`);
					}
					if (penetrativeUse >= 200) {
						r.push(`constantly.`);
					} else if (penetrativeUse >= 100) {
						r.push(`大约每小时一次。`);
					} else if (penetrativeUse >= 50) {
						r.push(`整天都会发生。`);
					} else if (penetrativeUse >= 14) {
						r.push(`一天几次。`);
					} else if (penetrativeUse >= 7) {
						r.push(`至少一天一次。`);
					} else {
						r.push(`偶尔发生。`);
					}
					if (V.PC.pregKnown === 1) {
						r.push(`${His} 条件反射告诉${him} 去让别人怀孕，而由于${he} 认为你已经怀孕了，只是射进你体内 ${his} 自己的愉悦。`);
					} else {
						r.push(`${He} 高兴地骑上你并卖力地抽送，但 ${he} 完全不知道怎样才能让你愉悦，只是兴奋地抽插直到 ${he} 在你体内射精。`);
					}
				} else {
					r.push(`你整周都在使用${his}的阴茎，在把${him}刺激到足以让${him}硬起来之后。你有足够的性精力来${isMovable(V.PC) ? "ride" : "leg lock"} ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`constantly.`);
					} else if (penetrativeUse >= 100) {
						r.push(`大约每小时一次。`);
					} else if (penetrativeUse >= 50) {
						r.push(`整天都会发生。`);
					} else if (penetrativeUse >= 14) {
						r.push(`一天几次。`);
					} else if (penetrativeUse >= 7) {
						r.push(`至少一天一次。`);
					} else {
						r.push(`偶尔发生。`);
					}
					r.push(`${He} 有时会出于本能地挺动，但这项尝试的大部分工作都落到了你身上。`);
					qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
					excessSex = penetrativeUse - qualitySex;
					if (excessSex > 0) {
						r.push(`不幸的是，你想从${him}那里得到比${his}身体所能给予的更多，导致你引诱${him}的${excessSex > 20 ? " a lot" : "some"}尝试都无效。`);
					}
				}
			} else if (V.PC.preg > V.PC.pregData.normalBirth * .66 && V.PC.pregMood === 1) {
				r.push(`${He}度过这一周`);
				if (slave.trust < -20) {
					r.push(`小心翼翼地以传教士姿势与你发生关系。它需要温柔的触碰来让 ${him} 知道可以安全地硬起来，但之后 ${he} 知道该怎么做。`);
					qualitySex -= 10;
				} else if (slave.devotion < -20) {
					r.push(`粗暴地与你的 ${getPCPreferredHole() === 'vagina' ? "pussy" : "asshole"} 几乎不顾及你或你的孩子${V.PC.pregType > 1 ? 'ren' : ''}.`);
					qualitySex += 10;
				} else if (slave.devotion <= 20) {
					r.push(`顺从地以传教士体位操你，同时忍受你尝试哺乳的行为 ${him}.`);
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.DOM) {
					r.push(`作为你崇拜的支配者，给予你所需的一切，把你当作女人对待。`);
					qualitySex += 10;
				} else if (slave.career === "a breeding bull" || (slave.fetishKnown === 1 && slave.fetish === Fetish.PREGNANCY)) {
					r.push(`急切地将 ${his} 阴茎插入你的 ${getPCPreferredHole() === 'vagina' ? "pussy" : "asshole"}, 并尽可能深地射精。${he} 能。`);
					qualitySex += 5;
				} else if (slave.devotion <= 50) {
					r.push(`顺从地驾驶 ${his} shaft into your ${getPCPreferredHole() === 'vagina' ? "womanhood" : "backdoor"} 当你揉捏着胀痛的乳房。`);
				} else {
					r.push(`急切地将 ${his} shaft into your ${getPCPreferredHole() === 'vagina' ? "womanhood" : "backdoor"} 当你揉捏着胀痛的乳房。`);
					qualitySex += 10;
				}
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 10;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 5;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.penetrative > 60) {
					qualitySex += 20;
				}
				qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
				excessSex = penetrativeUse - qualitySex;
				// cull excess if satisfied
				if (excessSex > 0) {
					if (qualitySex * penetrativeQuality >= energyPerSlave) {
						penetrativeUse = penetrativeUse - excessSex;
						excessSex = 0;
					}
				}
				r.push(`你有足够的性欲去渴望 ${his} 有东西插进你体内了`);
				if (slave.trust >= -20 && slave.devotion <= 20) {
					if (penetrativeUse >= 200) {
						r.push(`non-stop;`);
						slave.devotion -= 25;
						slave.trust += 15;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour;`);
						slave.devotion -= 20;
						slave.trust += 10;
					} else if (penetrativeUse >= 50) {
						r.push(`all throughout the day;`);
						slave.devotion -= 15;
						slave.trust += 10;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day;`);
						slave.devotion -= 15;
						slave.trust += 9;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day;`);
						slave.devotion -= 10;
						slave.trust += 8;
					} else {
						r.push(`on occasion;`);
						slave.devotion -= 5;
						slave.trust += 7;
					}
					r.push(`正在主导地进行${his} '${getWrittenTitle(slave)}' <span class="devotion dec">建造 ${his} 自信心</span> 和 <span class="trust inc">减少 ${his} fear</span> 对你。`);
					if (excessSex > 0) {
						r.push(`不幸的是，你想从 ${him} 于 ${his}身体能给予的；${excessSex > 20 ? "far more than you'd like" : "every so often"} 你的求欢只换来一个耸肩，以及一个指向 ${his}非常满意的鸡鸡。`);
					}
				} else if (slave.devotion <= 20) {
					if (penetrativeUse >= 200) {
						r.push(`non-stop;`);
						slave.devotion -= 10;
						slave.trust += 10;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour;`);
						slave.devotion -= 8;
						slave.trust += 8;
					} else if (penetrativeUse >= 50) {
						r.push(`all throughout the day;`);
						slave.devotion -= 6;
						slave.trust += 6;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day;`);
						slave.devotion -= 5;
						slave.trust += 5;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day;`);
						slave.devotion -= 4;
						slave.trust += 4;
					} else {
						r.push(`on occasion;`);
						slave.devotion -= 3;
						slave.trust += 3;
					}
					r.push(`正在主导地进行${his} '${getWrittenTitle(slave)}' <span class="devotion dec">建造 ${his}自信，</span>却<span class="trust inc">使得${him}更加信任</span>你。`);
					if (excessSex > 0) {
						r.push(`不幸的是，你想从 ${him} 于 ${his}身体能给予的；${excessSex > 20 ? "far more than you'd like" : "every so often"} 你的性请求换来一句道歉，以及下次会更好的承诺。`);
					}
				} else {
					if (penetrativeUse >= 200) {
						r.push(`constantly; non-stop`);
						slave.devotion += 3;
						slave.trust += 1;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; the seemingly endless`);
						slave.devotion += 3;
						slave.trust += 1;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; constant,`);
						slave.devotion += 3;
						slave.trust += 1;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; frequent,`);
						slave.devotion += 3;
						slave.trust += 1;
					} else if (penetrativeUse >= 7) {
						r.push(`several times a day; regular,`);
						slave.devotion += 2;
						slave.trust += 1;
					} else {
						r.push(`on occasion;`);
						slave.devotion += 1;
						slave.trust += 1;
					}
					r.push(`与你愉快的性爱让 ${him} <span class="devotion inc">更亲近你</span>，并促使 ${him} <span class="trust inc">信任你。</span>`);
					if (excessSex > 0) {
						r.push(`不幸的是，你想从 ${him} 于 ${his}身体能给予的；${excessSex > 20 ? "far more than you'd like," : "every so often"}你发现${he}不会为你勃起。你向${him} 保证 ${he}'没惹上麻烦，而且你可以等到下次，只要 ${he} 和你依偎了一会儿。`);
					}
				}
			} else if (V.PC.preg > V.PC.pregData.normalBirth * .66 && V.PC.pregMood === 2) {
				r.push(`${He}度过这一周`);
				if (slave.trust < -20) {
					r.push(`在你沉重的孕腹下恐惧地，被你强行骑乘 ${his} 鸡巴，徒劳地试图平息你躁动的荷尔蒙。`);
					qualitySex -= 15;
				} else if (slave.devotion < -20) {
					r.push(`在你强行骑乘时，时而挣扎，时而像尸体般躺卧在你沉重的孕腹下 ${his} 鸡巴，徒劳地试图平息你躁动的荷尔蒙。`);
					qualitySex -= 10;
				} else if (slave.devotion <= 20) {
					r.push(`不情愿地试图避免承受你孕期的全部体重，同时尽量不惹你生气，每当你骑乘时 ${his} 鸡巴，徒劳地试图平息你躁动的荷尔蒙。`);
					qualitySex -= 5;
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`做${his} 最好当个称职的腹部支撑，因为 ${he} 顺从地给你想要的东西。`);
				} else if (slave.devotion <= 50) {
					r.push(`在你猛烈骑乘时顺从地承受你的体重 ${his} 鸡巴，徒劳地试图平息你躁动的荷尔蒙。`);
					qualitySex += 5;
				} else {
					r.push(`在你骑乘时，愉快地宠爱和托扶着你因怀孕而隆起的身体 ${his} 鸡巴，徒劳地试图平息你躁动的荷尔蒙。`);
					qualitySex += 10;
				}
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 10;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 5;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.penetrative > 60) {
					qualitySex += 20;
				}
				qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
				excessSex = penetrativeUse - qualitySex;
				// cull excess if satisfied
				if (excessSex > 0) {
					if (qualitySex * penetrativeQuality >= energyPerSlave) {
						penetrativeUse = penetrativeUse - excessSex;
						excessSex = 0;
					}
				}
				r.push(`你有足够的性致来粗暴地骑上 ${him}`);
				if (slave.trust >= -20 && slave.devotion <= 20) {
					if (penetrativeUse >= 200) {
						r.push(`constantly; the eternal,`);
						slave.devotion -= 15;
						slave.trust -= 20;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; the unending,`);
						slave.devotion -= 12;
						slave.trust -= 20;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; the constant,`);
						slave.devotion -= 10;
						slave.trust -= 20;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; the frequent,`);
						slave.devotion -= 8;
						slave.trust -= 20;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; the regular,`);
						slave.devotion -= 5;
						slave.trust -= 15;
					} else {
						r.push(`on occasion; the threat of`);
						slave.devotion -= 3;
						slave.trust -= 5;
					}
					r.push(`暴力强奸让${him}充满<span class="devotion dec">厌恶</span>和<span class="trust dec">恐惧。</span>`);
					if (excessSex > 0) {
						r.push(`不幸的是 ${him}, 你想要的远不止 ${his} 身体能给你的； ${excessSex > 20 ? "far more than you'd like," : "every so often"} 你会发现 ${he} 只是无法't get it up for you. The resulting <span class="devotion dec">emasculation</span> and <span class="trust dec">torment</span> you levy on ${him} 或许能让你感觉好受些，但会在……身上留下持久的印象 ${him}.`);
						slave.devotion -= 10;
						slave.trust -= 5;
					}
				} else if (slave.devotion <= 20) {
					if (penetrativeUse >= 200) {
						r.push(`non-stop; submitting to your eternal,`);
						slave.devotion += 6;
						slave.trust -= 8;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; submitting to the unending,`);
						slave.devotion += 5;
						slave.trust -= 7;
					} else if (penetrativeUse >= 50) {
						r.push(`all throughout the day; submitting to your constant,`);
						slave.devotion += 4;
						slave.trust -= 6;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; submitting to your frequent,`);
						slave.devotion += 3;
						slave.trust -= 5;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; submitting to your regular,`);
						slave.devotion += 2;
						slave.trust -= 4;
					} else {
						r.push(`on occasion; submitting to your rather`);
						slave.devotion++;
						slave.trust -= 3;
					}
					r.push(`强行使用<span class="devotion inc">使${him}</span>习惯了作为性奴的生活，不过${he}学会了<span class="trust dec">恐惧</span>你无尽的欲望。`);
					if (excessSex > 0) {
						r.push(`不幸的是 ${him}, 你想要的远不止 ${his} 身体能给你的； ${excessSex > 20 ? "far more than you'd like," : "every so often"} 你会发现 ${he} 只是无法't get it up for you. To avoid further emasculation, ${he} 乞求怜悯，却发现那里 <span class="trust dec">isn't any to be had.</span>`);
						slave.trust -= 5;
					}
				} else {
					if (penetrativeUse >= 200) {
						r.push(`constantly; non-stop`);
						slave.devotion += 3;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; the seemingly endless`);
						slave.devotion += 3;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; constant,`);
						slave.devotion += 3;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; frequent,`);
						slave.devotion += 3;
					} else if (penetrativeUse >= 7) {
						r.push(`several times a day; regular,`);
						slave.devotion += 2;
					} else {
						r.push(`on occasion;`);
						slave.devotion += 1;
					}
					r.push(`与你进行粗暴的性爱教会了 ${him}你<span class="devotion inc">${his} 位置在你的胃下方。</span>`);
					if (excessSex > 0) {
						r.push(`不幸的是 ${him}, 你想要的远不止 ${his} 身体能给你的； ${excessSex > 20 ? "far more than you'd like," : "every so often"}你会发现 ${he} 就是没法为你硬起来。 ${He}知道这多半是你的荷尔蒙在作祟，但它仍然 <span class="devotion dec">stings.</span>`);
						slave.devotion -= 5;
					}
				}
			} else {
				r.push(`${He}度过这一周`);
				if (slave.trust < -20) {
					r.push(`在惊恐中顺从你使用 ${his} 鸡巴。`);
					qualitySex -= 5;
				} else if (slave.devotion < -20) {
					r.push(`时而挣扎，时而又像尸体般躺着，当你 ${isMovable(V.PC) ? `ride ${his} dick` : `force ${him} to penetrate you.`}.`);
					qualitySex -= 10;
				} else if (slave.trust > 20 && slave.devotion <= 20) {
					r.push(`急不可待地 fucking 你的 ${getPCPreferredHole() === 'vagina' ? "pussy" : "asshole"} 几乎不顾你的快感。`);
					qualitySex += 10;
				} else if (slave.devotion <= 20) {
					r.push(`不情愿地接受你使用 ${his} 鸡巴。`);
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`作为崇拜你的顺从者，用  满足你的快感 ${his} 茎身的抚弄。`);
					qualitySex += 5;
				} else if (slave.devotion <= 50 && getPCPreferredHole() === 'vagina') {
					r.push(`顺从地以传统方式侍奉你，深深地挺入你的女阴。`);
				} else if (slave.devotion <= 50) {
					r.push(`顺从地侍奉你，深深地挺入你的后庭。`);
				} else if (getPCPreferredHole() === 'vagina' && (slave.career === "a breeding bull" || (slave.fetishKnown === 1) && (slave.fetish === Fetish.PREGNANCY))) {
					r.push(`急切地将 ${his} 鸡巴插入你的小穴，尽情享受无套操穴，并深深地射在里面。`);
					qualitySex += 30;
				} else if (getPCPreferredHole() === 'vagina') {
					r.push(`以传统方式侍奉你，温暖你的床榻，深情地挺动 ${his} 将其插入你的女性部位。`);
					qualitySex += 10;
				} else {
					r.push(`以传统方式侍奉你，温暖你的床榻，深情地挺动 ${his} 将其插入你的肛门。`);
					qualitySex += 10;
				}
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 10;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 5;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.penetrative > 60) {
					qualitySex += 20;
				}
				qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
				excessSex = penetrativeUse - qualitySex;
				// cull excess if satisfied
				if (excessSex > 0) {
					if (qualitySex * penetrativeQuality >= energyPerSlave) {
						penetrativeUse = penetrativeUse - excessSex;
						excessSex = 0;
					}
				}
				if (slave.trust > 20 && slave.devotion <= 20) {
					r.push(`你有足够的性致被 ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`non-stop;`);
						slave.devotion -= 5;
						slave.trust += 10;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour;`);
						slave.devotion -= 5;
						slave.trust += 10;
					} else if (penetrativeUse >= 50) {
						r.push(`all throughout the day;`);
						slave.devotion -= 5;
						slave.trust += 9;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day;`);
						slave.devotion -= 5;
						slave.trust += 8;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day;`);
						slave.devotion -= 4;
						slave.trust += 8;
					} else {
						r.push(`on occasion;`);
						slave.devotion -= 3;
						slave.trust += 7;
					}
					r.push(`开始插入 ${his} 鸡巴插进你体内，同时掌控节奏 <span class="devotion dec">培养${his}自信心</span>，并且 <span class="trust inc">减轻 ${his} 整体恐惧</span> 对你。`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far too many times" : "Every so often"} 你发现 ${him} 试图声称……来推脱伺候你 ${he}'的 '已经受够了，所以你提醒 ${him} of ${his}通过抓住${his} ${slave.scrotum > 0 ? "balls" : "dick"}并强迫${him}俯首${himself}在你面前。只有当<span class="trust dec">恐惧开始滋生</span>，因为${his} <span class="devotion inc">蒙羞的骄傲</span>，你才允许${him}重新站立${himself}.`);
						slave.devotion += 5;
						slave.trust -= 10;
					}
				} else if (slave.trust >= -20 && slave.devotion <= 20) {
					r.push(`你有充沛的性欲去 ${isMovable(V.PC) ? "ride" : "leg lock"} ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`constantly; the eternal`);
						slave.devotion -= 8;
						slave.trust -= 8;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; the unending`);
						slave.devotion -= 7;
						slave.trust -= 7;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; the constant`);
						slave.devotion -= 6;
						slave.trust -= 6;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; the frequent`);
						slave.devotion -= 5;
						slave.trust -= 5;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; the regular`);
						slave.devotion -= 4;
						slave.trust -= 4;
					} else {
						r.push(`on occasion; the threat of`);
						slave.devotion -= 3;
						slave.trust -= 3;
					}
					r.push(`强奸充满${him} <span class="devotion dec">厌恶</span> 以及 <span class="trust dec">恐惧.</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "每隔一段时间"} 你会发现${he}不能硬起来了。在那种情况下，你把一个 strapon 扔给 ${him} so ${he}可以重新开始为你服务，<span class="devotion inc">削弱任何骄傲</span> ${he}可能正在暗中进行。`);
						slave.devotion += 5;
						straponUse = excessSex;
					}
				} else if (slave.devotion <= 20) {
					r.push(`你有充沛的性欲去 ${isMovable(V.PC) ? "ride" : "leg lock"} ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`constantly; submitting to always being inside you`);
						slave.devotion += 6;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; submitting to your seemingly endless use`);
						slave.devotion += 5;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; submitting to your constant use`);
						slave.devotion += 4;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; submitting to your frequent use`);
						slave.devotion += 3;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; submitting to your regular use`);
						slave.devotion += 2;
					} else {
						r.push(`on occasion; submitting to your use`);
						slave.devotion += 1;
					}
					r.push(`<span class="devotion inc">让 ${him}</span>习惯于做你的性奴。`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "Every so often"}你会发现 ${he}不能硬起来了。在那种情况下，你把一个 strapon 扔给 ${him} so ${he}可以重新开始取悦你，<span class="devotion inc">制度化</span> ${his}作为性奴的位置。`);
						slave.devotion += 2;
						straponUse = excessSex;
					}
				} else {
					r.push(`你有足够的性致被 ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`constantly; non-stop`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; the seemingly endless`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; constant,`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; frequent,`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; regular,`);
						slave.devotion += 2;
						slave.trust += 2;
					} else {
						r.push(`on occasion;`);
						slave.devotion += 1;
						slave.trust += 1;
					}
					r.push(`与你愉快的性爱让 ${him} <span class="devotion inc">更亲近你</span>，并促使 ${him} <span class="trust inc">信任你。</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "More often than you'd like," : "Every so often"}你发现${he}再也硬不起来了。在这种情况下，你把穿戴式假阳具扔给${him}，让${he}能继续满足你。${He}兴致勃勃地履行${his}的职责，即使${his}的身体不肯配合。`);
						straponUse = excessSex;
					}
				}
			}
			playerNeed -= ((qualitySex + straponUse) * penetrativeQuality);
			slaveNeed -= (qualitySex * penetrativePleasure);
			if (qualitySex > 0) {
				if (slave.skill.penetrative >= 100) {
					r.push(`${His} 精湛的技巧能让你一次又一次地高潮。`);
				} else if (slave.skill.penetrative > 60) {
					r.push(`${His} 娴熟的技巧让你在性爱后美妙地感到精疲力尽。`);
				} else if (slave.skill.penetrative > 30) {
					r.push(`${His} 技巧帮助你达到那些格外强烈的高潮。`);
				} else if (slave.skill.penetrative > 10) {
					r.push(`${He}'技术足够让你高潮，但不足以让你觉得难忘。`);
				} else {
					r.push(`${He}'完全不知道怎么正确地操弄 ${playerPronouns.girl}, 与 ${him}笨拙且令人不愉快。`);
				}
				if (dickSize > 0) {
					r.push(`${His} 的阴茎完全塞入你的`);
				} else if (dickSize < 0) {
					r.push(`${His}的阴茎对你的来说太小`);
				} else {
					r.push(`${His} 的阴茎很好地插入你的`);
				}
				if (canDoVaginal(V.PC) && getPCPreferredHole() === "vagina") {
					r.push(`小穴。`);
				} else {
					r.push(`肛门。`);
				}
				if (V.PC.prostate > 0) {
					r.push(`的感觉${him} 刺激你的前列腺简直妙不可言。`);
					if (PlayerAggroSperm) {
						r.push(`但随着你改造过的精子缓缓蠕动着穿过尿道，快感只会越来越强烈，期待不断累积，直到快感的堤坝轰然溃决，你几乎因这感觉而昏厥过去。`);
					}
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`即使${he}投入其中，你也能感受到${he}'更愿意让你来做所有的活儿。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && V.PC.vagina !== -1 && V.PC.dick === 0 && slave.devotion > 20) {
					r.push(`与一位迷人的女性共度如此亲密的时光 <span class="flaw break">reconciles ${him}去服侍更美好的性别。</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (slave.skill.penetrative < 100 && (slave.devotion >= -20 || slave.trust > 20)) {
					r.push(`你发现${his}你的能力不尽人意，于是你努力去 <span class="skill inc">improve ${his}穿透技能.</span>`);
					r.push(slaveSkillIncrease("penetrative", slave, trainingEfficiency));
				}
			}
		} else {
			r.push(`只需一个简单的命令就能迫使 ${his}阴茎吸引注意力。你拥有性能量@${isMovable(V.PC) ? "ride" : "be penetrated by"} ${him}`);
			if (penetrativeUse >= 200) {
				r.push(`constantly.`);
			} else if (penetrativeUse >= 100) {
				r.push(`大约每小时一次。`);
			} else if (penetrativeUse >= 50) {
				r.push(`整天都会发生。`);
			} else if (penetrativeUse >= 14) {
				r.push(`一天几次。`);
			} else if (penetrativeUse >= 7) {
				r.push(`至少一天一次。`);
			} else {
				r.push(`偶尔发生。`);
			}
			r.push(`不幸的是，所有活儿都得你来干。`);
			qualitySex = penetrativeUse;
			playerNeed -= qualitySex * penetrativeQuality;
			slaveNeed -= (penetrativeUse * 10);
		}
		if (canDoVaginal(V.PC) && getPCPreferredHole() === "vagina") {
			seX(slave, "penetrative", V.PC, "vaginal", qualitySex + straponUse);
			tryKnockMeUp(V.PC, qualitySex, 0, slave);
		} else {
			seX(slave, "penetrative", V.PC, "anal", qualitySex + straponUse);
			tryKnockMeUp(V.PC, qualitySex, 1, slave);
		}
		r.push(newRumor.penetrative(slave, 2));
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function useDickVirgin(slave) {
		const loadSize = cumLoad(slave);
		penetrativeQuality = evaluateSexQuality(slave, "penetrativeTease");
		penetrativePleasure = evaluateSlavePleasure(slave, "penetrativeTease");
		acts = libidoToActs;
		if (acts > 200) {
			penetrativeUse = random(acts, acts + 35);
		} else if (acts > 100) {
			penetrativeUse = random(acts, acts + 30);
		} else if (acts > 50) {
			penetrativeUse = random(acts, acts + 15);
		} else if (acts > 25) {
			penetrativeUse = random(acts, acts + 8);
		} else if (acts > 10) {
			penetrativeUse = random(acts, acts + 5);
		} else if (acts > 5) {
			penetrativeUse = random(acts, acts + 3);
		} else {
			penetrativeUse = random(acts, acts + 2);
		}
		if (PlayerAggroSperm && V.PC.dick !== 0) {
			penetrativeUse = Math.round(penetrativeUse / 2);
		} else {
			penetrativeUse = Math.round(penetrativeUse);
		}
		// qualitySex behaves differently here; it governs how many times she can go before she can no longer get it up for you.
		if (isHorny(slave) || slave.career === "a breeding bull") {
			qualitySex = penetrativeUse;
		} else {
			qualitySex = baseQualitySexActs;
			qualitySex *= (100 + slave.muscles) / 100;
			if (slave.assignment === Job.FUCKTOY) {
				qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
			} else {
				qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
			}
		}
		// work some cumflation into this but only AFTER you are certain that prInflation can handle it.
		if (slave.fuckdoll === 0) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`你整周都在吮吸${his}的阴茎，在把${him}刺激到足以让${him}硬起来之后。你有足够的性精力来`);
				if (V.PC.belly >= 15000 && !nullPC) {
					r.push(`在自己身上使用震动蛋`);
				} else {
					r.push(`触摸自己`);
				}
				r.push(`同时吹${him}`);
				if (penetrativeUse >= 200) {
					r.push(`constantly.`);
				} else if (penetrativeUse >= 100) {
					r.push(`大约每小时一次。`);
				} else if (penetrativeUse >= 50) {
					r.push(`整天都会发生。`);
				} else if (penetrativeUse >= 14) {
					r.push(`一天几次。`);
				} else if (penetrativeUse >= 7) {
					r.push(`至少一天一次。`);
				} else {
					r.push(`偶尔发生。`);
				}
				r.push(`${He} 有时会出于本能地挺动，但通常你得全程自己出力，直到 ${he} unloads in ${canPenetrateThroat(slave) ? "your throat" : "your mouth"}${loadSize >= 250 ? " and fills your stomach" : ""}.`);
				qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
				excessSex = penetrativeUse - qualitySex;
				// cull excess if satisfied
				if (excessSex > 0) {
					if (qualitySex * penetrativeQuality >= energyPerSlave) {
						penetrativeUse = penetrativeUse - excessSex;
						excessSex = 0;
					}
				}
				if (excessSex > 0) {
					r.push(`${excessSex > 20 ? "Quite frequently" : "Sometimes"}你发现自己在玩弄@${his}性耗尽后阴茎变软${him}, 但看看你到底能榨出多少精液，依然很有趣 ${him}.`);
				}
				if (!nullPC) {
					playerNeed -= ((qualitySex * 0.7) + (excessSex * 0.4));
				} else {
					playerNeed += ((qualitySex * 0.1) + (excessSex * 0.1));
				}
				slaveNeed -= ((qualitySex * penetrativePleasure) + (excessSex * penetrativePleasure * 0.5));
			} else {
				r.push(`${He}度过这一周`);
				if (slave.trust < -20) {
					r.push(`在惊恐中顺从你使用 ${his}用阴茎作为自慰工具。`);
					qualitySex -= 5;
				} else if (slave.devotion < -20) {
					r.push(`在你吮吸时，时而挣扎，时而像尸体般躺着 ${his}阴茎和`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`使用跳蛋自慰。`);
					} else {
						r.push(`触摸自己。`);
					}
					qualitySex -= 10;
				} else if (slave.trust > 20 && slave.devotion <= 20) {
					r.push(`愉快地操你的脸，而你`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`使用跳蛋自慰。`);
					} else {
						r.push(`触摸自己。`);
					}
					qualitySex += 10;
				} else if (slave.devotion <= 20) {
					r.push(`不情愿地接受你把${his}的阴茎当作自慰工具使用。`);
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT) {
					r.push(`很高兴得知<span class="devotion inc">${his} ${getWrittenTitle(slave)}和${him}有着相同的喜好。</span>`);
					slave.devotion += 2;
					qualitySex += 30;
				} else if (slave.devotion <= 50) {
					r.push(`顺从地让你把${him}吸干，而你`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`使用跳蛋自慰。`);
					} else {
						r.push(`触摸自己。`);
					}
				} else {
					r.push(`以传统方式服侍您，留在您身边，深情地任由您索取`);
					if (isPCCareerInCategory("escort")) {
						if (canPenetrate(slave)) {
							r.push(`全部`);
						} else {
							r.push(`头部`);
						}
					} else {
						if (slave.dick < 4) {
							r.push(`all`);
						} else {
							r.push(`头部`);
						}
					}
					r.push(`将${his}的茎身送入你口中，而你`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`玩弄一个鸡蛋震动器。`);
					} else {
						r.push(`抚摸自己。`);
					}
					qualitySex += 10;
				}
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 15;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 7;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.penetrative > 60) {
					qualitySex += 30;
				}
				qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
				excessSex = penetrativeUse - qualitySex;
				// cull excess if satisfied
				if (excessSex > 0) {
					if (qualitySex * penetrativeQuality >= energyPerSlave) {
						penetrativeUse = penetrativeUse - excessSex;
						excessSex = 0;
					}
				}
				if (slave.trust > 20 && slave.devotion <= 20) {
					r.push(`${He}不会拒绝免费送上门的口交，而你也很想吸${him}的肉棒`);
					if (penetrativeUse >= 200) {
						r.push(`all the time;`);
						slave.devotion -= 5;
						slave.trust += 10;
					} else if (penetrativeUse >= 100) {
						r.push(`almost every hour;`);
						slave.devotion -= 5;
						slave.trust += 10;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day;`);
						slave.devotion -= 5;
						slave.trust += 9;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day;`);
						slave.devotion -= 5;
						slave.trust += 8;
					} else if (penetrativeUse >= 7) {
						r.push(`daily;`);
						slave.devotion -= 4;
						slave.trust += 8;
					} else {
						r.push(`on occasion;`);
						slave.devotion -= 3;
						slave.trust += 7;
					}
					if (V.PC.inflationMethod !== 1 && canSee(slave)) {
						if (loadSize >= 10000 && V.PC.weight <= 160) {
							r.push(`看着你的肚子不断膨胀，直到被填满到极限并倒流，迫使 ${him} 把剩下的全洒在你身上 ${his} 加载`);
						} else if (loadSize >= 5000 && V.PC.weight <= 130) {
							r.push(`看着你大口吞咽时肚子鼓胀起来 ${his} 精液`);
						} else if (loadSize >= 1000 && V.PC.bellySag > Math.trunc(loadSize / 100) && V.PC.weight <= 95) {
							r.push(`看着你肚子里装满后踉跄后退 ${his} 精液`);
						} else if (loadSize >= 250 && V.PC.bellySag > Math.trunc(loadSize / 100) && V.PC.weight <= 95) {
							r.push(`看到你吞咽后显摆的小肚子 ${his} 加载`);
						} else if (canPenetrateThroat(slave)) {
							r.push(`能把${his}的精液吞进喉咙`);
						} else {
							r.push(`能让你嘴里灌满${his}的精液`);
						}
					} else if (canPenetrateThroat(slave)) {
						r.push(`能把${his}的精液吞进喉咙`);
					} else {
						r.push(`能让你嘴里灌满${his}的精液`);
					}
					r.push(`<span class="devotion dec">建立 ${his} 增强</span> 并 <span class="trust inc">减轻一些你对</span>的威胁${him} as ${his} 所有者。`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far too many times" : "Every so often"} 你发现 ${him} 试图以……为借口逃避被口交 ${he}'的 '已经受够了，所以你提醒 ${him} of ${his}通过抓住${his} 臀部和 ${canPenetrateThroat(slave) ? `deepthroating ${him}` : `sucking ${him} off`}; 你打算榨干最后一滴 ${him}，无论 ${he} 无论喜欢与否，你都得离开 ${him} <span class="trust inc">心满意足，</span>只是略感疲惫，去 <span class="devotion inc">重新思考<span class="trust inc">到底有多好 ${he} 实际上确实不错。</span>`);
						slave.devotion += 2;
						slave.trust += 1;
					}
				} else if (slave.trust >= -20 && slave.devotion <= 20) {
					r.push(`尽管他对你深感厌恶，但他并没有反抗你`);
					if (penetrativeUse >= 200) {
						r.push(`不断吸${his}的阴茎`);
						slave.devotion -= 5;
						slave.trust += 15;
					} else if (penetrativeUse >= 100) {
						r.push(` 当你给予 ${him} {他的}每小时口交 `);
						slave.devotion -= 4;
						slave.trust += 14;
					} else if (penetrativeUse >= 50) {
						r.push(`给 ${him} 经常口交`);
						slave.devotion -= 3;
						slave.trust += 12;
					} else if (penetrativeUse >= 14) {
						r.push(`一天给${him}口交好几次`);
						slave.devotion -= 2;
						slave.trust += 10;
					} else if (penetrativeUse >= 7) {
						r.push(`每天至少给${him}口交一次`);
						slave.devotion -= 1;
						slave.trust += 6;
					} else {
						r.push(`给 ${him} 偶尔口交`);
						slave.devotion -= 1;
						slave.trust += 3;
					}
					r.push(`并承诺${he} 可以<span class="trust inc">射出 ${his}精液${canPenetrateThroat(slave) ? `down the throat of who` : `into the ${playerPronouns.woman}`} ${he} 恨之入骨。</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "每隔一段时间"} 你会发现${he}能'再也硬不起来了，但这并不妨碍你吸出最后一滴 ${him}. ${He} 结束 ${his} days <span class="trust inc">更满意</span> than ${he} 知道 ${he} 可能是。`);
						slave.trust += 2;
					}
				} else if (slave.devotion <= 20) {
					r.push(`你有性精力去吮吸 ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`off constantly; the non-stop blowjob makes`);
						slave.trust += 10;
					} else if (penetrativeUse >= 100) {
						r.push(`off about once an hour; the chain blowjobs make`);
						slave.trust += 10;
					} else if (penetrativeUse >= 50) {
						r.push(`off throughout the day; your constant blowjobs make`);
						slave.trust += 10;
					} else if (penetrativeUse >= 14) {
						r.push(`off several times a day; your frequent blowjobs make`);
						slave.trust += 10;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; your regular blowjobs make`);
						slave.trust += 6;
					} else {
						r.push(`on occasion; your blowjobs make`);
						slave.trust += 3;
					}
					r.push(`${him}相信<span class="trust inc">${he} is valuable</span> 对你。`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "Every so often"}你会发现 ${he} 再也硬不起来了，但这并不妨碍你吸干最后一滴 ${him}. ${He} 结束 ${his} days <span class="trust inc">更满意</span> than ${he} 知道 ${he} 可能是。`);
						slave.trust += 2;
					}
				} else {
					r.push(`你有性精力去吮吸 ${him} 关闭`);
					if (penetrativeUse >= 200) {
						r.push(`constantly; non-stop`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour; the seemingly endless`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day; constant,`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day; frequent,`);
						slave.devotion += 3;
						slave.trust += 3;
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day; regular,`);
						slave.devotion += 2;
						slave.trust += 2;
					} else {
						r.push(`on occasion;`);
						slave.devotion += 1;
						slave.trust += 1;
					}
					r.push(`与你愉快的口交带来 ${him} <span class="devotion inc">与你更亲近</span>并鼓励${him}去 <span class="trust inc">信任你.</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "More often than you'd like," : "每隔一段时间"} 你会发现${he}能'再也硬不起来了，所以你放慢节奏，只是抚弄着 ${his} 用阴茎而不是试图抽干 ${him} 干涸。这种亲密关系有助于 <span class="devotion inc">加强 ${his} 与你的联系</span>。`);
						slave.devotion += 1;
					}
				}
			}
			if (!nullPC) {
				playerNeed -= ((qualitySex * penetrativeQuality) + (excessSex * 0.4));
			} else {
				playerNeed += ((qualitySex * 0.1) + (excessSex * 0.1));
			}
			slaveNeed -= ((qualitySex * penetrativePleasure) + (excessSex * penetrativePleasure * 0.5));
			if (nullPC) {
				r.push(`只能吸肉棒却无法真正让自己高潮，让你欲火难耐。`);
				if (initialNeed < playerNeed) {
					r.push(`事实上，这一番折腾反倒让你比开始时更加心绪紧绷; 也许失去你的肛门处女之身并不是那么糟糕？`);
				}
			} else if (qualitySex > 0) {
				if (slave.skill.penetrative >= 100) {
					r.push(`${His} 精湛的技巧让 ${him} 延长口交的时间，让你有更多时间享受，同时提升 ${his} 享受达到新的高度。`);
				} else if (slave.skill.penetrative > 60) {
					r.push(`${His} 专家级的技巧给予 ${him} 一些对时机的控制 ${he} 高潮，限制了你遇到的意外次数。`);
				} else if (slave.skill.penetrative > 30) {
					r.push(`${His} 技能帮助你带来 ${him} 带来更强烈的高潮。`);
				} else if (slave.skill.penetrative > 10) {
					r.push(`${He}技巧足够娴熟，让吸${him}的肉棒也变得享受。`);
				} else {
					r.push(`${He}'对如何正确使用一窍不通 ${his} dick and somehow makes giving ${him} 头部尴尬。`);
				}
				if (V.PC.belly >= 15000 && !nullPC) {
					r.push(`你宁愿不必拥有 ${him} attach the vibrator to your`);
					if (V.PC.dick !== 0) {
						r.push(`dick`);
					}
					if (V.PC.vagina >= 0) {
						r.push(`clit`);
					}
					r.push(`这样你就可以自慰了。`);
				}
				if (PlayerAggroSperm) {
					r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
					if (V.PC.dick === 0) {
						tryKnockMeUp(V.PC, (.1 * penetrativeUse) - 50, 2, V.PC);
					}
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`即使${he}'沉浸其中，你能感觉到${he}'d prefer to ${canStand(slave) ? "stand" : "sit"} 在那里让你承担所有工作。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && V.PC.dick === 0 && slave.devotion > 20) {
					r.push(`与一位迷人的女性共度如此亲密的时光 <span class="flaw break">reconciles ${him}去服侍更美好的性别。</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (slave.skill.penetrative < 100 && (slave.devotion >= -20 || slave.trust > 20)) {
					r.push(`你发现${his} 技巧缺乏精炼，所以你努力 <span class="flaw break">improve ${his}穿透技能.</span>`);
					r.push(slaveSkillIncrease("penetrative", slave, trainingEfficiency));
				}
			}
		} else {
			r.push(`只需一个简单的命令就能迫使 ${his} dick to attention. You have the sexual energy to suck ${him}`);
			if (penetrativeUse >= 200) {
				r.push(`constantly.`);
			} else if (penetrativeUse >= 100) {
				r.push(`大约每小时一次。`);
			} else if (penetrativeUse >= 50) {
				r.push(`整天都会发生。`);
			} else if (penetrativeUse >= 14) {
				r.push(`一天几次。`);
			} else if (penetrativeUse >= 7) {
				r.push(`至少一天一次。`);
			} else {
				r.push(`偶尔发生。`);
			}
			r.push(`不幸的是，所有活儿都得你来干。`);
			if (!nullPC) {
				playerNeed -= ((qualitySex * 1) + (excessSex * 0.4));
			} else {
				playerNeed += ((qualitySex * 0.1) + (excessSex * 0.1));
			}
			slaveNeed -= ((qualitySex * penetrativePleasure) + (excessSex * penetrativePleasure * 0.5));
		}
		seX(slave, "penetrative", V.PC, "oral", penetrativeUse);
		r.push(newRumor.penetrative(slave, 2));
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function playerFuckAmountDescription(slave) {
		if (excessSex > 0) {
			r.push(`你选择与${him}发生关系`);
		} else {
			r.push(`你有足够的性精力去肏 ${him}`);
		}
		if (acts >= 200) {
			r.push(`constantly; non-stop`);
			slave.devotion += 3;
			slave.trust += 1;
		} else if (acts >= 100) {
			r.push(`about once an hour; the seemingly endless`);
			slave.devotion += 3;
			slave.trust += 1;
		} else if (acts >= 50) {
			r.push(`throughout the day; constant,`);
			slave.devotion += 3;
			slave.trust += 1;
		} else if (acts >= 14) {
			r.push(`several times a day; frequent,`);
			slave.devotion += 3;
			slave.trust += 1;
		} else if (acts >= 7) {
			r.push(`several times a day; regular,`);
			slave.devotion += 2;
			slave.trust += 1;
		} else {
			r.push(`on occasion;`);
			slave.devotion += 1;
			slave.trust += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function useAllHoles(slave) {
		let showExcessReport = false;
		let oralUseQuality = 1;
		let analUseQuality = 1;
		let vaginalUseQuality = 1;
		let mammaryUseQuality = 1;
		let sumQuality = 0;
		let oralUseExcess = 0;
		let analUseExcess = 0;
		let vaginalUseExcess = 0;
		let mammaryUseExcess = 0;

		const totalActs = libidoToActs;
		if (totalActs > 200) {
			acts = random(totalActs, totalActs + 35);
		} else if (totalActs > 100) {
			acts = random(totalActs, totalActs + 30);
		} else if (totalActs > 50) {
			acts = random(totalActs, totalActs + 15);
		} else if (totalActs > 25) {
			acts = random(totalActs, totalActs + 8);
		} else if (totalActs > 10) {
			acts = random(totalActs, totalActs + 5);
		} else if (totalActs > 5) {
			acts = random(totalActs, totalActs + 3);
		} else {
			acts = random(totalActs, totalActs + 2);
		}
		if (PlayerAggroSperm && V.PC.dick !== 0) {
			acts = Math.round(acts / 2);
		} else {
			acts = Math.round(acts);
		}

		determineSexActQualities(slave);
		determineTotalSexActCounts(slave);

		/**
		 * @param {FC.SlaveState} slave
		 */
		function determineSexActQualities(slave) {
			if (canDoVaginal(slave) && slave.vagina > 0) {
				vaginalQuality = evaluateSexQuality(slave, "vaginal");
				vaginalPleasure = evaluateSlavePleasure(slave, "vaginal");
			}
			if (canDoAnal(slave) && slave.anus > 0) {
				analQuality = evaluateSexQuality(slave, "anal");
				analPleasure = evaluateSlavePleasure(slave, "anal");
			}
			oralQuality = evaluateSexQuality(slave, "oral");
			oralPleasure = evaluateSlavePleasure(slave, "oral");
			mammaryQuality = evaluateSexQuality(slave, "mammary");
			mammaryPleasure = evaluateSlavePleasure(slave, "mammary");
			if (slave.lactation > 0) {
				mammaryPleasure += 1;
			}
			if (slave.boobsImplant / (slave.boobs - slave.boobsMilk) >= 0.90) {
				mammaryPleasure -= 0.3;
			} else if (slave.boobsImplant / (slave.boobs - slave.boobsMilk) >= 0.75) {
				mammaryPleasure -= 0.2;
			}
			if (slave.nipples === NippleShape.HUGE || slave.nipples === NippleShape.FUCKABLE) { // || slave.nipples === NippleShape.DICKNIPS
				mammaryPleasure += 0.7;
			} else if (slave.nipples === NippleShape.PUFFY || slave.nipples === NippleShape.INVERTED || slave.nipples === NippleShape.PARTIAL) {
				mammaryPleasure += 0.4;
			} else if (slave.nipples === NippleShape.CUTE) {
				mammaryPleasure += 0.2;
			} else if (slave.nipples === NippleShape.TINY) {
				mammaryPleasure += 0.1;
			}
		}

		/** This function MUST come after all sex act counts are finalized!
		 * @param {FC.SlaveState} slave
		 */
		function determineIndividualSexActCounts(slave) {
			const oralWeight = 1 + Math.max(V.oralUseWeight - 5, 0) + Math.trunc(oralQuality);
			let analWeight = 0;
			if (canDoAnal(slave) && slave.anus > 0) {
				analWeight = 1 + Math.max(V.analUseWeight - 5, 0) + Math.trunc(analQuality);
			}
			let vaginalWeight = 0;
			if (canDoVaginal(slave) && slave.vagina > 0) {
				vaginalWeight = 1 + Math.max(V.vaginalUseWeight - 5, 0) + Math.trunc(vaginalQuality);
			}
			const mammaryWeight = random(0, V.mammaryUseWeight) + Math.trunc(mammaryQuality);

			const demand = oralWeight + analWeight + vaginalWeight + mammaryWeight;
			oralUse = Math.trunc((oralWeight / demand) * acts);
			analUse = Math.trunc((analWeight / demand) * acts);
			vaginalUse = Math.trunc((vaginalWeight / demand) * acts);
			mammaryUse = Math.trunc((mammaryWeight / demand) * acts);
			// make certain that there are no rounding issues
			if (oralUse + analUse + vaginalUse + mammaryUse < acts) {
				oralUse += acts - (oralUse + analUse + vaginalUse + mammaryUse);
			}

			oralUseQuality = Math.trunc((oralWeight / demand) * qualitySex);
			analUseQuality = Math.trunc((analWeight / demand) * qualitySex);
			vaginalUseQuality = Math.trunc((vaginalWeight / demand) * qualitySex);
			mammaryUseQuality = Math.trunc((mammaryWeight / demand) * qualitySex);
			oralUseExcess = Math.trunc((oralWeight / demand) * excessSex);
			analUseExcess = Math.trunc((analWeight / demand) * excessSex);
			vaginalUseExcess = Math.trunc((vaginalWeight / demand) * excessSex);
			mammaryUseExcess = Math.trunc((mammaryWeight / demand) * excessSex);
			// make certain that there are no rounding issues
			if (oralUse !== oralUseQuality + oralUseExcess) {
				oralUseQuality += oralUse - (oralUseQuality + oralUseExcess);
			}
			if (analUse !== analUseQuality + analUseExcess) {
				analUseQuality += analUse - (analUseQuality + analUseExcess);
			}
			if (vaginalUse !== vaginalUseQuality + vaginalUseExcess) {
				vaginalUseQuality += vaginalUse - (vaginalUseQuality + vaginalUseExcess);
			}
			if (mammaryUse !== mammaryUseQuality + mammaryUseExcess) {
				mammaryUseQuality += mammaryUse - (mammaryUseQuality + mammaryUseExcess);
			}
			sumQuality = (oralUseQuality * oralQuality) + (analUseQuality * analQuality) + (vaginalUseQuality * vaginalQuality) + (mammaryUseQuality * mammaryQuality);
		}

		function cullExcessSexWhenSatisfied() {
			if (excessSex > 0) {
				if (qualitySex * sumQuality >= energyPerSlave) {
					acts = acts - excessSex;
					oralUse = oralUse - oralUseExcess;
					analUse = analUse - analUseExcess;
					vaginalUse = vaginalUse - vaginalUseExcess;
					mammaryUse = mammaryUse - mammaryUseExcess;
					excessSex = 0;
					oralUseExcess = 0;
					analUseExcess = 0;
					vaginalUseExcess = 0;
					mammaryUseExcess = 0;
				}
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function determineTotalSexActCounts(slave) {
			if (isHorny(slave)) { // unless she is also a sex maniac
				qualitySex = acts;
			} else {
				qualitySex = baseQualitySexActs;
				qualitySex *= (100 + slave.muscles) / 100;
				if (slave.assignment === Job.FUCKTOY) {
					qualitySex = Math.ceil(qualitySex * restEffects(slave, 11));
				} else {
					qualitySex = Math.ceil(qualitySex * healthPenalty(slave));
				}
			}
			if (slave.fuckdoll > 0) {
				qualitySex = acts;
				determineIndividualSexActCounts(slave);
			} else if (slave.fetish === Fetish.MINDBROKEN) {
				qualitySex = 1;
				determineIndividualSexActCounts(slave);
			} else if (slave.anus === 0 && slave.vagina === 0) {
				if (slave.assignment !== Job.CONCUBINE && slave.assignment !== Job.HEADGIRL) {
					excessSex = acts - qualitySex;
				}
				if (excessSex > 0) { // observe this!
					showExcessReport = true;
				}
				qualitySex += 15;
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.penetrative > 60) {
					qualitySex += 20;
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
					if (excessSex > 0) {
						excessSex = 0;
					}
					acts = qualitySex;
				} else if (slave.assignment === Job.MASTERSUITE) {
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else if (slave.vagina === 0) {
				if (slave.assignment !== Job.CONCUBINE && slave.assignment !== Job.HEADGIRL) {
					excessSex = acts - qualitySex;
				}
				if (excessSex > 0) { // observe this!
					showExcessReport = true;
				}
				qualitySex += 10;
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40 && slave.skill.penetrative > 60) {
					qualitySex += 20;
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
					if (excessSex > 0) {
						excessSex = 0;
					}
					acts = qualitySex;
				} else if (slave.assignment === Job.MASTERSUITE) {
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else if (slave.anus === 0) {
				if (slave.assignment !== Job.CONCUBINE && slave.assignment !== Job.HEADGIRL) {
					excessSex = acts - qualitySex;
				}
				if (excessSex > 0) { // observe this!
					showExcessReport = true;
				}
				qualitySex += 10;
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40) {
					if (slave.skill.vaginal + slave.skill.anal + slave.skill.oral > 60) {
						qualitySex += 20;
					}
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
					if (excessSex > 0) {
						excessSex = 0;
					}
					acts = qualitySex;
				} else if (slave.assignment === Job.MASTERSUITE) {
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else if (!canWalk(slave)) {
				qualitySex += 5;
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40) {
					if (slave.skill.vaginal + slave.skill.anal + slave.skill.oral > 60) {
						qualitySex += 20;
					}
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
					if (excessSex > 0) {
						excessSex = 0;
					}
					acts = qualitySex;
				} else if (slave.assignment === Job.MASTERSUITE) {
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else if (slave.devotion > 50) {
				qualitySex += 10;
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40) {
					if (slave.skill.vaginal + slave.skill.anal + slave.skill.oral > 60) {
						qualitySex += 20;
					}
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
					if (excessSex > 0) {
						excessSex = 0;
					}
					acts = qualitySex;
				} else if (slave.assignment === Job.MASTERSUITE) {
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else if (slave.devotion > 20) {
				qualitySex += 5;
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40) {
					if (slave.skill.vaginal + slave.skill.anal + slave.skill.oral > 60) {
						qualitySex += 20;
					}
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
					if (excessSex > 0) {
						excessSex = 0;
					}
					acts = qualitySex;
				} else if (slave.assignment === Job.MASTERSUITE) {
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else if (slave.trust < -20) {
				if (slave.assignment === Job.CONCUBINE) {
					qualitySex += 6;
				} else if (slave.assignment === Job.MASTERSUITE) {
					qualitySex += 3;
				}
				if (FutureSocieties.isActive('FSSlaveProfessionalism') && slave.devotion > 20 && slave.energy < 40) {
					if (slave.skill.vaginal + slave.skill.anal + slave.skill.oral > 60) {
						qualitySex += 20;
					}
				}
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL || slave.assignment === Job.MASTERSUITE) {
					determineIndividualSexActCounts(slave);
					cullExcessSexWhenSatisfied();
					if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
						if (excessSex > 0) {
							excessSex = 0;
							showExcessReport = true;
						}
						acts = qualitySex;
					} else {
						if (excessSex >= excessSexLimit) {
							acts = qualitySex + excessSexLimit -1;
							showExcessReport = true;
						}
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			} else {
				qualitySex -= 5;
				excessSex = acts - qualitySex;
				if (slave.assignment === Job.MASTERSUITE) {
					determineIndividualSexActCounts(slave);
					cullExcessSexWhenSatisfied();
					if (excessSex >= excessSexLimit) {
						acts = qualitySex + excessSexLimit -1;
						showExcessReport = true;
					}
				}
				determineIndividualSexActCounts(slave);
				cullExcessSexWhenSatisfied();
			}
		}

		if (slave.fuckdoll > 0) {
			r.push(`你持续 ${him} 整个星期和你在一起，使用 ${him} as your personal sex toy. When you're not using ${him}, ${he}`);
			if (!canStand(slave)) {
				r.push(`rests`);
			} else {
				r.push(`stands`);
			}
			r.push(`在附近，沉默地等待着。`);
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`你持续 ${him} 这一周都围绕着你，使用 ${him} 作为你的个人性玩具和床 warmer。你有精力去 fuck ${him}`);
			if (acts >= 200) {
				r.push(`constantly,`);
			} else if (acts >= 100) {
				r.push(`大约每小时一次，`);
			} else if (acts >= 50) {
				r.push(`一整天里，`);
			} else if (acts >= 14) {
				r.push(`一天几次，`);
			} else if (acts >= 7) {
				r.push(`至少一天一次，`);
			} else {
				r.push(`偶尔，`);
			}
			r.push(`虽然 ${he} 对此没什么太大反应，扫了你的兴致。`);
		} else if (slave.anus === 0 && slave.vagina === 0) {
			r.push(`既然你还没决定是卖掉还是留下 ${his} 处女膜或 ${his} 紧紧的小肛门，你让 ${him} 用 ${his}`);
			if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`嘴巴和胸部。`);
			} else {
				r.push(`嘴。`);
			}
			r.push(`${He} <span class="trust inc">十分感激</span>你让${him}又保持了${his}的童贞`);
			if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
				r.push(`一周，尽管${his}`);
				if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
					r.push(`${canPenetrateThroat(V.PC) ? `throat` : `mouth`} 而乳房因为要弥补空缺，也有些酸痛。`);
				} else {
					r.push(`${canPenetrateThroat(V.PC) ? `throat` : `mouth`} 同时应付三个洞，有点酸痛。`);
				}
			} else {
				r.push(`周，还像冠军一样承受着，使用 ${his}`);
				if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
					r.push(`${canPenetrateThroat(V.PC) ? `throat` : `mouth`} and breasts`);
				} else {
					r.push(`${canPenetrateThroat(V.PC) ? `throat` : `mouth`}`);
				}
				r.push(`以表达对${his}的感激。`);
			}
			slave.trust += 1;
			if (excessSex > 0) {
				showExcessReport = true;
			} else {
				showExcessReport = false;
			}
		} else if (slave.vagina === 0) {
			r.push(`既然你还没决定是卖掉还是留下 ${his} 处女膜，你让 ${him}限制${his}努力于${his}`);
			if (canDoAnal(slave) && slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`肛门、乳头和嘴。${He} <span class="trust inc">十分感激</span>你让${him}又保持了${his}的童贞`);
				if (showExcessReport) {
					r.push(`周，尽管${his}的屁股、乳房和${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (canDoAnal(slave)) {
				r.push(`肛门和嘴。${He} <span class="trust inc">十分感激</span>你让${him}又保持了${his}的童贞`);
				if (showExcessReport) {
					r.push(`周，尽管${his}臀部和${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`乳头和嘴。${He} <span class="trust inc">十分感激</span>你让${him}又保持了${his}的童贞`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`周，尽管${his}胸部和${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else {
				r.push(`嘴。 ${He}对<span class="trust inc">诚挚感激</span>你让${him}保留${his}纯洁再延续`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`周，尽管${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} gets a little sore.`);
				} else {
					r.push(`week.`);
				}
			}
			slave.trust += 1;
			if (excessSex > 0) {
				showExcessReport = true;
			} else {
				showExcessReport = false;
			}
		} else if (slave.anus === 0) {
			r.push(`既然你还没决定是卖掉还是留下 ${his} 紧紧的小肛门，你让 ${him}限制${his}努力于${his}`);
			if (canDoVaginal(slave) && slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`阴蒂、乳头和嘴巴。 ${He}对<span class="trust inc">诚挚感激</span>你让${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`周，尽管${his}胸部和${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (canDoVaginal(slave)) {
				r.push(`阴蒂和嘴巴。 ${He}对<span class="trust inc">诚挚感激</span>你让${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`周，尽管${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} gets a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`乳头和嘴巴。 ${He}对<span class="trust inc">诚挚感激</span>你让${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`周，尽管${his}胸部和${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else {
				r.push(`嘴。 ${He}对<span class="trust inc">诚挚感激</span>你让${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`周，尽管${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} gets a little sore.`);
				} else {
					r.push(`week.`);
				}
			}
			slave.trust += 1;
			if (excessSex > 0) {
				showExcessReport = true;
			} else {
				showExcessReport = false;
			}
		} else if (!canWalk(slave)) {
			r.push(`你持续 ${him} 这一周都围绕着你，使用 ${him} 作为你的私人性玩具和暖床工具。`);
			if (isAmputee(slave)) {
				r.push(`没有手臂和腿，`);
			} else if (!hasAnyLegs(slave)) {
				r.push(`没有腿，`);
			} else if (!hasBothLegs(slave)) {
				r.push(`只有一条腿，`);
			} else if (!isQuadrupedal(slave) && hasAnyQuadrupedLegs(slave)) {
				r.push(`随着 ${his} 不对称的四肢，`);
			} else if (tooFatSlave(slave)) {
				r.push(`被${his}自身的重量所限制，`);
			} else if (!canMove(slave)) {
				r.push(`被${his}自己肿胀的身体所束缚，`);
			} else if (tooBigBreasts(slave)) {
				r.push(`被${his}自己的胸部所束缚，`);
			} else if (tooBigBelly(slave)) {
				r.push(`受${his}自己那圆鼓鼓的大肚子所限，`);
			} else if (tooBigBalls(slave)) {
				r.push(`被${his}自己硕大的睾丸所束缚，`);
			} else if (tooBigDick(slave)) {
				r.push(`被${his}自己硕大的阴茎所束缚，`);
			} else if (tooBigButt(slave)) {
				r.push(`被${his}自己巨大的臀部所束缚，`);
			} else {
				r.push(`随着 ${his} 截短的高跟鞋，`);
			}
			r.push(`${he}你是<span class="devotion inc">无助的性爱工具</span>，并<span class="trust inc">被迫信任你。</span>`);
			slave.trust += 4;
			slave.devotion += 4;
			if (excessSex > 0) {
				showExcessReport = true;
			}
		} else if (slave.devotion > 50) {
			r.push(`${He}整周都忠心地陪伴着你，保持着${his}`);
			if (canDoAnal(slave) && canDoVaginal(slave)) {
				r.push(`mouth,`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`阴道、乳头`);
				} else {
					r.push(`vagina`);
				}
				r.push(`和肛门`);
			} else if (!canDoVaginal(slave) && canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`嘴巴、乳头`);
				} else {
					r.push(`mouth`);
				}
				r.push(`and`);
				if (slave.chastityVagina > 0) {
					r.push(r.pop() + ",");
					r.push(`由于${his}的阴部被${his}贞操带遮住，`);
				}
				r.push(`asshole`);
			} else if (canDoVaginal(slave) && !canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`嘴巴、乳头`);
				} else {
					r.push(`mouth`);
				}
				r.push(`和阴道`);
			} else {
				r.push(`mouth`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`和乳头`);
				}
			}
			r.push(`随时可供你使用。`);
			if (canAchieveErection(slave) && !slave.chastityPenis) {
				r.push(`每次${his}心爱的${getWrittenTitle(slave)}操${him}时，${he}都会硬起来。`);
			} else if (slave.dick !== 0 && slave.prostate > 0 && canDoVaginal(slave)) {
				r.push(`${He} 被你使用时不硬起来 ${him}, 但 ${he} 来自前列腺刺激当 ${his} 心爱的 ${getWrittenTitle(slave)} 使用 ${his} 小穴。`);
			} else if (slave.dick !== 0 && slave.prostate > 0 && canDoAnal(slave)) {
				r.push(`${He} 被你使用时不硬起来 ${him}, 但 ${he} 来自前列腺刺激当 ${his} 心爱的 ${getWrittenTitle(slave)} 使用 ${his} 臀部。`);
			} else {
				r.push(`${He} 在...时异常强烈 ${his} 心爱的 ${getWrittenTitle(slave)} 使用 ${his} 身体。`);
			}
			playerFuckAmountDescription(slave);
			r.push(`与你的恩爱性爱让${him}<span class="devotion inc">更亲近你</span>，并促使${him}<span class="trust inc">信任你。</span>`);
			if (excessSex > 0) {
				showExcessReport = true;
			}
		} else if (slave.devotion > 20) {
			r.push(`每当你感到需要时，你就使用 ${his} 此刻看起来最诱人的可用孔洞，因为 ${he}'s up for anything.`);
			if (slave.dick !== 0 && canAchieveErection(slave) && !slave.chastityPenis) {
				r.push(`到本周末 ${he} gets a hard-on when you use ${him}.`);
			}
			playerFuckAmountDescription(slave);
			r.push(`与你愉快的性爱让 ${him} <span class="devotion inc">更亲近你</span>，并促使 ${him} <span class="trust inc">信任你。</span>`);
			if (excessSex > 0) {
				showExcessReport = true;
			}
		} else if (slave.trust < -20) {
			r.push(`${He} 害怕你，正尽 ${his} 最大努力为你献上 ${his}`);
			if (canDoAnal(slave) && canDoVaginal(slave)) {
				r.push(`mouth,`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`阴道、乳头`);
				} else {
					r.push(`vagina`);
				}
				r.push(`和肛门`);
			} else if (slave.vagina === -1 && canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`嘴巴、乳头`);
				} else {
					r.push(`mouth`);
				}
				r.push(`和肛门`);
			} else if (slave.vagina > -1 && !canDoVaginal(slave) && canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`嘴巴、乳头`);
				} else {
					r.push(`mouth`);
				}
				r.push(`而且，由于${his}的阴部被${his}贞操带遮住，屁眼`);
			} else {
				r.push(`mouth`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`和乳头`);
				}
			}
			r.push(`以保存 ${himself} 免于比单纯强奸更糟糕的对待。`);
			if (slave.dick !== 0 && canAchieveErection(slave) && !slave.chastityPenis) {
				r.push(`到本周末 ${he} gets a hard-on when you use ${him}.`);
			}
			if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
				if (showExcessReport) {
					r.push(`你选择与${him}发生关系`);
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (showExcessReport) {
					r.push(`你选择与${him}发生关系`);
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
			} else {
				r.push(`你有足够的性精力去肏 ${him}`);
			}
			if (acts >= 200) {
				r.push(`constantly; submitting to your endless`);
				slave.devotion += 6;
			} else if (acts >= 100) {
				r.push(`about once an hour; submitting to your seemingly endless`);
				slave.devotion += 5;
			} else if (acts >= 50) {
				r.push(`throughout the day; submitting to your constant`);
				slave.devotion += 4;
			} else if (acts >= 14) {
				r.push(`several times a day; submitting to your frequent`);
				slave.devotion += 3;
			} else if (acts >= 7) {
				r.push(`at least once a day; submitting to your regular`);
				slave.devotion += 2;
			} else {
				r.push(`on occasion; submitting to your`);
				slave.devotion += 1;
			}
			r.push(`使用<span class="devotion inc">使${him}</span>习惯于做你的性奴。`);
			if (excessSex > 0) {
				showExcessReport = true;
			} else {
				showExcessReport = false;
			}
		} else {
			r.push(`每当你感到需要时，你会抓住 ${him}并使用以下任意一种 ${his} 此刻看起来最诱人的可用孔洞。`);
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				r.push(`你强奸${him}时，${His}的阴茎始终软着。`);
			}
			if (slave.assignment === Job.MASTERSUITE) {
				if (showExcessReport) {
					r.push(`你选择与${him}发生关系`);
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
			} else {
				r.push(`你有足够的性精力去肏 ${him}`);
			}
			if (acts >= 200) {
				r.push(`constantly; the eternal`);
				slave.devotion -= 15;
				slave.trust -= 30;
			} else if (acts >= 100) {
				r.push(`about once an hour; the unending`);
				slave.devotion -= 10;
				slave.trust -= 20;
			} else if (acts >= 50) {
				r.push(`throughout the day; the constant`);
				slave.devotion -= 7;
				slave.trust -= 15;
			} else if (acts >= 14) {
				r.push(`several times a day; the frequent`);
				slave.devotion -= 5;
				slave.trust -= 15;
			} else if (acts >= 7) {
				r.push(`at least once a day; the regular`);
				slave.devotion -= 3;
				slave.trust -= 9;
			} else {
				r.push(`on occasion; the threat of`);
				slave.devotion -= 3;
				slave.trust -= 3;
			}
			r.push(`强奸让 ${him}充满 <span class="devotion dec">厌恶</span> 和 <span class="trust dec">恐惧。</span>`);
			showExcessReport = false;
		}

		if (showExcessReport && excessSex >= excessSexLimit) {
			if (slave.sexualFlaw !== SexualFlaw.SELFHATING && slave.sexualFlaw !== SexualFlaw.NEGLECT) {
				if (slave.devotion > 50) {
					r.push(`然而，你在性方面对……来说太过分了 ${him}, 一旦 ${he}被抛在脑后，激情的伪装很快 <span class="trust dec">shattered</span> by the reminder that ${his}存在的全部意义就是满足你的肉欲 <span class="devotion dec">regardless of ${his} 乐趣。</span>`);
					slave.devotion -= 3;
					slave.trust -= 5;
				} else if (slave.devotion > 20) {
					r.push(`然而，你在性方面对 ${him}, and once ${he}落在后面, ${he} 迅速被提醒 ${he} is <span class="trust dec">不过是个玩物。</span>`);
					slave.trust -= 3;
				} else if (slave.trust < -20) {
					r.push(`然而，你在性方面对 ${him}, and once ${he} falls behind, ${he} is quickly reminded that you will <span class="devotion dec">强奸 ${him} for your amusement</span> <span class="trust dec">无论情感后果如何。</span>`);
					slave.devotion -= 5;
					slave.trust -= 5;
				}
			}
		}

		if (slave.fuckdoll === 0) {
			if (qualitySex >= acts || slave.fetish === Fetish.MINDBROKEN) {
				if (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					playerNeed -= (oralUse * oralQuality);
				} else { // No release due to null, so builds arousal.
					playerNeed += (oralUse * oralQuality * 0.05);
				}
				playerNeed -= (vaginalUse * vaginalQuality);
				playerNeed -= (analUse * analQuality);
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					playerNeed -= mammaryUse * (mammaryQuality + 0.2);
				} else if (!nullPC) {
					playerNeed -= mammaryUse * 0.5;
				} else {
					playerNeed += (mammaryUse * 0.05);
				}
				slaveNeed -= (oralUse * oralPleasure);
				slaveNeed -= (vaginalUse * (5 * vaginalPleasure));
				slaveNeed -= (analUse * (5 * analPleasure));
				slaveNeed -= (mammaryUse * mammaryPleasure);
			} else {
				slaveNeed -= (oralUseQuality * oralPleasure);
				slaveNeed -= (vaginalUseQuality * (5 * vaginalPleasure));
				slaveNeed -= (analUseQuality * (5 * analPleasure));
				slaveNeed -= (mammaryUseQuality * mammaryPleasure);
				if (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					playerNeed -= (oralUseQuality * oralQuality);
				} else { // No release due to null, so builds arousal.
					playerNeed += (oralUseQuality * oralQuality * 0.05);
				}
				playerNeed -= (vaginalUseQuality * vaginalQuality);
				playerNeed -= (analUseQuality * analQuality);
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					playerNeed -= mammaryUseQuality * (mammaryQuality + 0.2);
				} else if (!nullPC) {
					playerNeed -= mammaryUseQuality * 0.5;
				} else {
					playerNeed += mammaryUseQuality * 0.05;
				}
				if (slave.sexualFlaw === SexualFlaw.SELFHATING || slave.sexualFlaw === SexualFlaw.NEGLECT) {
					if (nullPC) {
						playerNeed -= (oralUseExcess * .05);
					} else {
						playerNeed -= oralUseExcess;
					}
					if (nullPC || PCNoTool) {
						playerNeed -= (vaginalUseExcess * .1);
						playerNeed -= (analUseExcess * .1);
					} else {
						playerNeed -= vaginalUseExcess;
						playerNeed -= analUseExcess;
					}
					if (V.PC.dick !== 0 || V.PC.clit >= 3) {
						playerNeed -= mammaryUseExcess * (mammaryQuality + 0.2);
					} else {
						playerNeed += (mammaryUseExcess * 0.05);
					}
					slave.need = 0;
				} else {
					slaveNeed -= (vaginalUseExcess * .5);
					slaveNeed -= (analUseExcess * .5);
					if (nullPC) {
						playerNeed -= (oralUseExcess * .05);
					} else {
						playerNeed -= (oralUseExcess * .1);
					}
					if (nullPC || PCNoTool) {
						playerNeed -= (vaginalUseExcess * .1);
						playerNeed -= (analUseExcess * .1);
					} else {
						playerNeed -= (vaginalUseExcess * .5);
						playerNeed -= (analUseExcess * .5);
					}
					if (V.PC.dick !== 0 || V.PC.clit >= 3) {
						playerNeed -= mammaryUseExcess * mammaryQuality;
					} else {
						playerNeed += (mammaryUseExcess * 0.05);
					}
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN && qualitySex > 0) {
				if (slave.skill.oral < 100 && !nullPC) {
					r.push(`花了很多时间与`);
					if (V.PC.dick !== 0) {
						r.push(`你的阴茎在${his}的嘴里，`);
					} else {
						r.push(`${his}的嘴在你的阴道上，`);
					}
					r.push(`${his}<span class="skill inc">口才技能提升。</span>`);
					r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
				} else if (slave.skill.vaginal < 100 && slave.vagina > 0 && canDoVaginal(slave)) {
					r.push(`花了很多时间被操, ${his} <span class="skill inc">阴道技巧提高了。</span>`);
					r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
				} else if (slave.skill.anal < 100 && slave.anus !== 0 && canDoAnal(slave)) {
					r.push(`花了很多时间被操屁眼, ${his} <span class="skill inc">肛交技巧提高。</span>`);
					r.push(slaveSkillIncrease('anal', slave, trainingEfficiency));
				}
			}
		} else {
			if (!nullPC) {
				playerNeed -= (oralUse * oralQuality);
			} else { // No release due to null, so builds arousal.
				playerNeed += (oralUse * oralQuality * 0.05);
			}
			slaveNeed -= oralUse;
			if (vaginalUse > 0) {
				if (nullPC || PCNoTool) {
					playerNeed -= (vaginalUse * .2);
				} else {
					playerNeed -= vaginalUse;
				}
				slaveNeed -= (vaginalUse * vaginalPleasure);
			}
			if (analUse > 0) {
				if (nullPC || PCNoTool) {
					playerNeed -= (analUse * .2);
				} else {
					playerNeed -= analUse;
				}
				slaveNeed -= (analUse * analPleasure);
			}
			if (mammaryUse > 0) {
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					playerNeed -= mammaryUse * (mammaryQuality + 0.2);
				} else {
					playerNeed += (mammaryUse * 0.05);
				}
				slaveNeed -= (mammaryUse * mammaryPleasure);
			}
		}

		if (PlayerAggroSperm) {
			if (V.PC.dick === 0) {
				tryKnockMeUp(V.PC, (.1 * acts) - 50, 2, V.PC);
			}
		}
		if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
			if (vaginalUse > 0) {
				tryKnockMeUp(slave, vaginalUse, 0, V.PC);
			}
			if (analUse > 0) {
				tryKnockMeUp(slave, analUse, 1, V.PC);
			}
		}

		if (slave.lactation > 0 && mammaryUse > 0) {
			slave.lactationDuration = 2;
			if (slave.boobsMilk > 0) {
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
		}

		seX(slave, "vaginal", V.PC, "penetrative", vaginalUse);
		seX(slave, "anal", V.PC, "penetrative", analUse);
		if (V.PC.dick > 0) {
			seX(slave, "oral", V.PC, "penetrative", oralUse);
		} else if (V.PC.vagina >= 0) {
			seX(slave, "oral", V.PC, "vaginal", oralUse);
		} else if (hasAnyFluids && slave.sexualFlaw === SexualFlaw.CUMADDICT) {
			seX(slave, "oral", V.PC, "penetrative", oralUse); // should be something else other than penetrative
		} else if (slave.fetish === Fetish.CUMSLUT) {
			seX(slave, "oral", V.PC, "oral", oralUse);
		}
		seX(slave, "mammary", V.PC, "penetrative", mammaryUse);

		if (V.debugMode) {
			r.push(`预期 .need 变化：${-energyPerSlave}。实际 .need 变化：${-(initialNeed - V.PC.deferredNeed - playerNeed)}。`);
			r.push(`奴隶 .need 减少：${slaveNeed * globalNeedMult}。`);
			r.push(`总行为数：${acts}。高质量行为：${qualitySex}。多余行为：${excessSex}。`);
			r.push(`阴道：U—${vaginalUse} UQ—${vaginalUseQuality} UE—${vaginalUseExcess} Q—${vaginalQuality} P—${vaginalPleasure}。`);
			r.push(`肛交：U—${analUse} UQ—${analUseQuality} UE—${analUseExcess} Q—${analQuality} P—${analPleasure}。`);
			r.push(`口交：U—${oralUse} UQ—${oralUseQuality} UE—${oralUseExcess} Q—${oralQuality} P—${oralPleasure}。`);
			r.push(`Boob: U—${mammaryUse} UQ—${mammaryUseQuality} UE—${mammaryUseExcess} Q—${mammaryQuality} P—${mammaryPleasure}.`);
			r.push(`总需求：${V.PC.need}。当前需移除的总需求：${-V.PC.deferredNeed + playerNeed}。`);
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function cleanupSlaveNeed(slave) {
		if (slave.geneMods.aggressiveSperm === 1 && slave.balls > 0 && slave.vasectomy !== 1 && isVirile(slave)) {
			slaveNeed *= 2.1;
		}
		slave.need += slaveNeed * globalNeedMult;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function physicalEffects(slave) {
		if (slave.health.illness > 0 || slave.health.tired > 60) {
			r.push(`${He}是<span class="health dec">`);
			if (slave.health.tired > 60) {
				if (slave.health.illness === 1) {
					r.push(`身体不适，而且`);
				} else if (slave.health.illness === 2) {
					r.push(`略微生病且`);
				} else if (slave.health.illness === 3) {
					r.push(`生病且`);
				} else if (slave.health.illness === 4) {
					r.push(`非常生病且`);
				} else if (slave.health.illness === 5) {
					r.push(`病重且`);
				}
			} else {
				if (slave.health.illness === 1) {
					r.push(`感觉身体不适，`);
				} else if (slave.health.illness === 2) {
					r.push(`略微生病，`);
				} else if (slave.health.illness === 3) {
					r.push(`sick,`);
				} else if (slave.health.illness === 4) {
					r.push(`非常病重，`);
				} else if (slave.health.illness === 5) {
					r.push(`病得厉害，`);
				}
			}
			if (slave.health.tired > 90) {
				r.push(`exhausted,`);
			} else if (slave.health.tired > 60) {
				r.push(`fatigued,`);
			}
			if (!canFuck) {
				r.push(`</span> 虽然事实是 ${his} 工作不太费力也有帮助。`);
			} else {
				if (slave.health.illness !== 0) {
					r.push(`</span> 使用 ${him} 会让人不太想用。`);
				} else {
					r.push(`</span> making ${him} 会让人不太想做爱。`);
				}
			}
		}
		if (slave.health.condition < 0 && random(1, 100) > 50) {
			r.push(`在你的亲自监督下，<span class="health inc">${his}的健康状况有所改善。</span>`);
			improveCondition(slave, 10);
		}
		if (slave.assignment === Job.MASTERSUITE) {
			if (!canFuck) {
				r.push(`你不会对 ${him} 除了好看和晚上陪你上床之外，所以 ${he}总是精力充沛。`);
			} else {
				r.push(`${He} 白天有充足的时间休息，从你那些耗费体力的探访中恢复过来，尽管 ${he} 有时不得不工作到深夜。`);
			}
			tired(slave);
		} else if (slave.assignment === Job.FUCKTOY) {
			if (slaveResting(slave)) {
				r.push(`${He} 缩短了为你服务的时间，以便 <span class="health inc">offset ${his}缺乏休息。</span>`);
			} else if (slave.health.tired + 11 >= 90 && !willWorkToDeath(slave)) {
				r.push(`${He}试图`);
				if (!canFuck) {
					r.push(`refuse your requests due to ${his} 精疲力竭，并因<span class="trust dec">正当惩罚</span> ${his}不服从。当你确实得到 ${him} 服从时，那种娱乐，如果还能称之为娱乐的话, <span class="devotion dec">完全没有任何努力,</span> 使它`);
				} else {
					r.push(`rebuke your advances due to ${his} 精疲力竭，却几乎无力避免这些或由此产生的 <span class="trust dec">严厉惩罚.</span> 它仍然感觉像 <span class="devotion dec">和一条死鱼发生关系,</span> 因为它`);
				}
				r.push(`显而易见， ${he}已经选择了 ${his} 整体幸福安康，而非惹怒你。`);
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r.push(`${He}花费大量时间在${his}的轮班中`);
				if (!canFuck) {
					if (slave.devotion > 20) {
						r.push(`在你身边，所以即使在你的要求最为苛刻之后, ${he}已经准备好迎接更多挑战。`);
					} else {
						r.push(`不舒服地站在你身边。你并不${him}要求不多，所以它让人心烦的是 ${he} <span class="health dec">穿着 ${himself} 从</span>上下来，没有任何东西。`);
					}
				} else {
					if (hasAnyLegs(slave)) {
						r.push(`离开${his}的双脚，`);
					} else {
						r.push(`躺着，`);
					}
					if (slave.devotion > 20) {
						r.push(`尽管最终${his} 几天都气喘吁吁、浑身是汗, ${he}找不到${himself}早上那么累。`);
					} else {
						r.push(`但就是不明白<span class="health dec">${he}'d be less tired</span> if ${he} 只是给了你想要的东西。`);
					}
				}
			}
			tired(slave);
		}
		if (excessSex > 0) {
			if (excessSex >= excessSexLimit && slave.toyHole !== ToyHole.DICK) {
				r.push(`过度性行为${him}<span class="health dec">会给${his} body;</span>`);
				slave.health.tired += excessSex;
				r.push(`<span class="health dec">这对${his}的健康</span>也没什么好处。`);
				healthDamage(slave, 1 + excessSex - excessSexLimit);
				if (slave.energy > 0) {
					r.push(`这种过度刺激会<span class="libido dec">对${his}的性欲造成持久损伤。</span>`);
					slave.energy = Math.clamp(slave.energy - (1 + excessSex - excessSexLimit), 0, 100);
				}
			} else {
				if (slave.energy <= 95) {
					r.push(`过度的性刺激有助于<span class="libido inc">训练${his}的性欲</span>以更好地承受你。`);
					slave.energy += 2;
					if (slave.energy > 95) {
						slave.energy = 100;
					}
				}
			}
		}
		if (V.seeStretching === 1) {
			if (V.PC.dick > 0 && canPenetrate(V.PC)) {
				// maybe raise chance?
				if (slave.vagina < 3 && relativeDickSize(slave, V.PC, "vagina") > 0) {
					if (random(1, 100) > ((110 - vaginalUse) + (slave.vagina * 10) + (slave.skill.vaginal / 3))) {
						r.push(`经常被你粗大的阴茎塞满 <span class="change negative">stretches out ${his} pussy;</span>`);
						slave.vagina += 1;
						if (relativeDickSize(slave, V.PC, "vaginal") > 0) {
							r.push(`you'是如此巨大，以至于 ${he}'s 仍然紧裹着你的阴茎。`);
						} else {
							r.push(`你会怀念${his}包裹你阴茎时的紧致。`);
						}
					}
				}
				if (slave.anus < 3 && relativeDickSize(slave, V.PC, "anus") > 0) {
					if (random(1, 100) > ((110 - analUse) + (slave.anus * 10) + (slave.skill.anal / 3))) {
						r.push(`拥有 ${his} 括约肌被你的阴茎撑得那么开 <span class="change negative">leaves ${his} anus gaping;</span>`);
						slave.anus += 1;
						if (relativeDickSize(slave, V.PC, "anus") > 0) {
							r.push(`你太大了，${his} 环口仍然紧紧箍着你的阴茎。`);
						} else {
							r.push(`你会怀念${he}有多紧。`);
						}
					}
				}
			}
		}
		if (V.PC.dick !== 0) {
			if (slave.cervixImplant === 1 || slave.cervixImplant === 3) {
				cervixPump += (cumPerSlave / acts) * vaginalUse;
			}
			if (slave.cervixImplant === 2 || slave.cervixImplant === 3) {
				cervixPump += (cumPerSlave / acts) * analUse;
			}
		}
		if (cervixPump > 0) {
			if (slave.fuckdoll === 0) {
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He}完全没注意到${his}`);
					if (slave.cervixImplantTarget === "all") {
						r.push(`<span class="change positive">increasingly bulbous body</span>`);
					} else if (slave.cervixImplantTarget === "TnA") {
						r.push(`<span class="change positive">more shapely assets</span>`);
					} else if (slave.cervixImplantTarget === "mombod") {
						r.push(`<span class="change positive">rapidly progressing faux pregnancy</span>`);
					} else if (slave.cervixImplantTarget === "bottomHeavy") {
						r.push(`<span class="change positive">increasingly bloated lower body</span>`);
					} else if (slave.cervixImplantTarget === "boobsImplant") {
						r.push(`<span class="change positive">expanding breasts</span>`);
					} else if (slave.cervixImplantTarget === "buttImplant") {
						r.push(`<span class="change positive">increasingly expansive rear</span>`);
					} else {
						r.push(`<span class="change positive">increasingly swollen belly</span>`);
					}
					r.push(`并且绝无可能将其与`);
				} else {
					r.push(`${He} 通知 ${his}`);
					if (slave.cervixImplantTarget === "all") {
						r.push(`<span class="change positive">body has swollen</span>`);
					} else if (slave.cervixImplantTarget === "TnA") {
						r.push(`<span class="change positive">的胸和屁股变大了</span>`);
					} else if (slave.cervixImplantTarget === "mombod") {
						r.push(`<span class="change positive">的肚子和乳房肿胀了</span>`);
					} else if (slave.cervixImplantTarget === "bottomHeavy") {
						r.push(`<span class="change positive">臀部与腹部变大了</span>`);
					} else if (slave.cervixImplantTarget === "boobsImplant") {
						r.push(`<span class="change positive">boobs have grown</span>`);
					} else if (slave.cervixImplantTarget === "buttImplant") {
						r.push(`<span class="change positive">butt has grown</span>`);
					} else {
						r.push(`<span class="change positive">belly has swollen</span>`);
					}
					r.push(`after`);
				}
				r.push(`所有`);
				if (slave.cervixImplant === 1) {
					r.push(`vaginal`);
				} else if (slave.cervixImplant === 2) {
					r.push(`anal`);
				}
				r.push(`与${he}的性经历。`);
			} else {
				r.push(`随着你每一次将精液注入 ${him}, ${his}`);
				if (slave.cervixImplantTarget === "all") {
					r.push(`<span class="change positive">身体变得愈发臃肿。</span>`);
				} else if (slave.cervixImplantTarget === "TnA") {
					r.push(`<span class="change positive">资产略有增长。</span>`);
				} else if (slave.cervixImplantTarget === "mombod") {
					r.push(`<span class="change positive">假孕又进展了一些。</span>`);
				} else if (slave.cervixImplantTarget === "bottomHeavy") {
					r.push(`<span class="change positive">腹部和臀部稍微变大了一些。</span>`);
				} else if (slave.cervixImplantTarget === "boobsImplant") {
					r.push(`<span class="change positive">胸部又胀大了一点。</span>`);
				} else if (slave.cervixImplantTarget === "buttImplant") {
					r.push(`<span class="change positive">臀部变得更加丰满了一些。</span>`);
				} else {
					r.push(`<span class="change positive">腹部又胀大了一点。</span>`);
				}
			}
			cervixPumpFillsImplant(slave, cervixPump);
		} // do cumflation here if you blow enough loads up her ass so frequently that she can't drain

		if (slave.need > 0) {
			if (slave.energy > 95 && V.masterSuiteUpgradeLuxury === 2 && fuckSlavesCount > 1) {
				r.push(`${He}'是个慕男狂，极难被满足，但性爱坑允许 ${him}所有的情色内容甚至${he} could ever want.`);
				slave.need = 0;
			} else if (slave.fetishKnown) {
				switch (slave.fetish) {
					case Fetish.MASOCHIST:
						if (dickSize > 0) {
							r.push(`${He}本周从你${num(analUse + vaginalUse)}次将${him}塞到${his}极限中获得了极大的性满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.SUBMISSIVE:
						if (analUse + vaginalUse > 0) {
							r.push(`${He}从本周你${num(analUse + vaginalUse)}次真正操了${him}中获得了极大的性满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.DOM:
						if (penetrativeUse > 0) {
							r.push(`${He}从本周${he}得以操你${num(penetrativeUse)}次中获得了极大的性满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.BOOBS:
						if (mammaryUse > 0) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(mammaryUse)} times you groped ${his} 乳房本周达到高潮。`);
							slave.need = 0;
						}
						break;
					case Fetish.CUMSLUT:
						if (oralUse > 0) {
							r.push(`${He}从本周你${num(oralUse)}次操了${his}的脸中获得了极大的性满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.BUTTSLUT:
						if (analUse > 0) {
							r.push(`${He}从本周你${num(analUse)}次操了${his}的屁股中获得了极大的性满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.PREGNANCY:
						if (vaginalUse > 0 && slave.mpreg === 0 && canPenetrate(V.PC) && isVirile(V.PC)) {
							r.push(`${He}从本周你${num(vaginalUse)}次内射${his}的小穴中获得了极大的性满足。`);
							slave.need = 0;
						} else if (analUse > 0 && slave.mpreg === 1 && canPenetrate(V.PC) && isVirile(V.PC)) {
							r.push(`${He}从本周你${num(analUse)}次内射${his}的屁股中获得了极大的性满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.SADIST:
					case Fetish.HUMILIATION:
						// nothing here
						break;
				}
			}
			if (slave.devotion > 95 && slave.need > 0) {
				r.push(`${He}'对你如此忠诚，任何与你的亲密接触都能带来 ${him} 一些性满足。`);
				slave.need -= 20;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {number} rep multiplier
	 */
	function familyBonus(slave) {
		let multiplier = 0;
		const isFucktoy = (s) => [Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(s.assignment);
		const fucktoys = getSlaves().filter(s => isFucktoy(s));

		if (areRelated(V.PC, slave)) {
			r.push(`保持自己的 ${relativeTerm(V.PC, slave)} 作为个人 ${canFuck ? `fucktoy` : `bedwarmer`} 留下相当公开的印象。`);
			multiplier += 0.01; // 1% base
			if (FutureSocieties.isActive('FSEgyptianRevivalist') || V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1) {
				multiplier += 0.04; // 5% if such behavior aligns with your societal goals
			}
		}

		if (slave.father > 0 && slave.mother !== slave.father) {
			const dad = getSlave(slave.father);
			if (dad && isFucktoy(dad)) {
				r.push(`由于你也在保留 ${his} 把父亲当作性奴，你经常把他们一起使用，这在公众中留下了相当深的印象。`);
			}
		}

		if (slave.mother > 0) {
			const mom = getSlave(slave.mother);
			if (mom && isFucktoy(mom)) {
				r.push(`Since you are also keeping ${his} 把母亲当作性奴，你经常把他们一起使用，这在公众中留下了相当深的印象。`);
			}
		}

		const children = fucktoys.filter(s => s.father === slave.ID || s.mother === slave.ID);
		if (children.size > 1) {
			const childPronouns = getPronouns(children.atIndex(0).value);
			const groupNoun = children.every(s => getPronouns(s).daughter === childPronouns.daughter) ? asPlural(childPronouns.daughter) : "children"; // daughters, sons, or children, as appropriate
			r.push(`Since you are also keeping ${his} ${groupNoun}, ${toSentence(children.map(s => s.slaveName))}, 作为性奴，你经常一次性享用他们全部，这在公众中留下了相当深的印象。`);
		} else if (children.size > 0) {
			const childPronouns = getPronouns(children.atIndex(0).value);
			r.push(`Since you are also keeping ${his} ${childPronouns.daughter}, ${children.atIndex(0).value.slaveName}, 作为性奴，你经常把他们一起使用，这在公众中留下了相当深的印象。`);
		}

		const siblings = fucktoys.filter(s => areSisters(slave, s) > 0);
		if (siblings.size > 1) {
			const sibPronouns = getPronouns(siblings.atIndex(0).value);
			const groupNoun = siblings.every(s => getPronouns(s).sister === sibPronouns.sister) ? asPlural(sibPronouns.sister) : "siblings"; // sisters, brothers, or siblings, as appropriate
			r.push(`Since you are also keeping ${his} ${groupNoun}, ${toSentence(siblings.map(s => s.slaveName))}, 作为性奴，你经常一次性享用他们全部，这在公众中留下了相当深的印象。`);
		} else if (siblings.size > 0) {
			const sibPronouns = getPronouns(siblings.atIndex(0).value);
			r.push(`Since you are also keeping ${his} ${sibPronouns.sister}, ${siblings.atIndex(0).value.slaveName}, 作为性奴，你经常把他们一起使用，这在公众中留下了相当深的印象。`);
		}

		return multiplier;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} familyMult
	 */
	function addRep(slave, familyMult) {
		let multiplier = 0.1 + familyMult;
		if (slave.fuckdoll === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.relationship === -2) {
					multiplier += 0.04;
				} else if (slave.relationship === -3 && slave.devotion > 50) {
					multiplier += 0.06;
				}
			}
			if (V.arcologies[0].FSSlaveProfessionalism > 50 && slave.intelligence + slave.intelligenceImplant >= 100 && slave.skill.entertainment >= 100 && slave.skill.whoring >= 100 && slave.skill.anal >= 100 && slave.skill.oral >= 100) {
				multiplier += 0.04;
				if (slave.vagina >= 0 && slave.skill.vaginal >= 100) {
					multiplier += 0.01;
				}
			}
			if (V.arcologies[0].FSRestart > 50 && slave.breedingMark === 1 && V.propOutcome === 1) {
				multiplier += 0.04;
			}
			if (V.arcologies[0].FSRepopulationFocus > 50 && slave.bellyPreg >= 5000) {
				multiplier += 0.02;
			}
			if (slave.prestige > 0) {
				multiplier += 0.03 * slave.prestige;
			}
			if (slave.porn.prestige > 2) {
				multiplier += 0.1;
			} else if (slave.porn.prestige > 1) {
				multiplier += 0.03;
			}
		} else {
			if (slave.porn.fameType === "fuckdoll") {
				multiplier += 0.1 * slave.porn.prestige;
			} else {
				multiplier += 0.04;
			}
		}
		if (slave.ID === V.ConcubineID) {
			multiplier += 0.05;
		} else if ((slave.ID === V.HeadGirlID) && (V.arcologies[0].FSEgyptianRevivalistLaw === 1)) {
			multiplier += 0.05;
		}

		repX(Math.trunc((Beauty(slave) * FResult(slave)) * multiplier / 4), "fucktoy", slave);

		r.push(`把${him}只当作你的私人`);
		if (!canFuck) {
			r.push(`暖床和甜心`);
		} else if (slave.toyHole === ToyHole.PUSSY) {
			r.push(`玩偶`);
		} else if (slave.toyHole === ToyHole.ASS) {
			r.push(`肛门玩具`);
		} else if (slave.toyHole === ToyHole.MOUTH) {
			r.push(`口交玩具`);
		} else if (slave.toyHole === ToyHole.BOOBS) {
			r.push(`一对乳房`);
		} else if (slave.devotion <= 20) {
			r.push(`rapebait`);
		} else {
			r.push(`fucktoy`);
		}
		if (slave.prestige > 0 && slave.fuckdoll === 0) {
			r.push(`<span class="reputation inc">大大提高了你的声望，</span>因为${he}颇有声望。`);
		} else {
			r.push(`<span class="reputation inc">略微提升了你的声望</span>，作为一名富裕公民。`);
		}

		if (slave.fuckdoll === 0) {
			if (slave.porn.prestige > 2) {
				r.push(`让一位著名色情明星满足你的每一个欲望 <span class="reputation inc">市民们并非没有注意到这一点。</span>`);
			} else if (slave.porn.prestige > 1) {
				r.push(`拥有一名冉冉升起的色情明星来满足你的欲望 <span class="reputation inc">彰显了你的富足。</span>`);
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.relationship === -2) {
					r.push(`${His}对${his}在你附近感到满意显而易见，<span class="reputation inc">引起了人们对${him}被彻底击垮程度的关注</span>。`);
				} else if (slave.relationship === -3 && slave.devotion > 50) {
					r.push(`${His}对${his} ${wife}履行职责的满意程度显而易见，<span class="reputation inc">引起了人们对</span>你正在打造的奴隶制未来。`);
				}
			}
			if (V.arcologies[0].FSSlaveProfessionalism > 50 && slave.intelligence + slave.intelligenceImplant >= 100 && slave.skill.entertainment >= 100 && slave.skill.whoring >= 100 && slave.skill.anal >= 100 && slave.skill.oral >= 100) {
				r.push(`豢养一位理想的名妓来满足你的需求 <span class="reputation inc">就是高贵身份的典范。</span>`);
			}
			if (V.arcologies[0].FSRestart > 50 && slave.breedingMark === 1 && V.propOutcome === 1) {
				r.push(`${His}配种印记和${his}作为你身边的配种玩物，其地位显而易见，<span class="reputation inc">引起了人们对</span>你们是多么般配的一对。`);
			}
			if (V.arcologies[0].FSRepopulationFocus > 50 && slave.bellyPreg >= 5000) {
				r.push(`${His}身怀六甲以及作为你孕中配种者的身份显而易见，<span class="reputation inc">引起了人们对</span>女性在${arcology.name}.`);
			}
		} else {
			if (slave.porn.fameType === "fuckdoll") {
				if (slave.porn.prestige > 2) {
					r.push(`将传奇级的泄欲玩偶留在身边作为你的私人玩物 <span class="reputation inc">市民们并非没有注意到这一点。</span>`);
				} else if (slave.porn.prestige > 1) {
					r.push(`圈养一名知名的肉便器来满足你的欲望 <span class="reputation inc">彰显了你的富足。</span>`);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mentalEffects(slave) {
		if (V.PC.visualAge <= 12 && V.PC.visualAge < V.minimumSlaveAge && !acceptsUnderage(slave)) {
			if (canFuck) {
				r.push(`${slave.slaveName}引起理想角色的注意，<span class="trust dec">绝对厌恶${himself}</span> 因与儿童发生性关系并 ${he} knows ${he} has <span class="devotion dec">这只能怪你自己。</span>`);
				slave.devotion -= 5;
				slave.trust -= 5;
			} else {
				r.push(`${slave.slaveName} is <span class="trust dec">明显不舒服</span> 因给儿童充当花瓶伴侣并 <span class="devotion dec">讨厌 ${himself}</span> 因利用了这一情况。`);
				slave.devotion -= 3;
				slave.trust -= 2;
			}
		} else {
			if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
				r.push(`${slave.slaveName} <span class="trust inc">自信地享受</span> 作为你的<span class="trust inc">而在奴隶等级制度中获得的声望 ${canFuck ? `fucktoy` : `arm candy`}.`);
				slave.trust += 1;
			} else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				r.push(`${slave.slaveName} <span class="trust inc">不断向${himself}</span>保证，${he}一定很漂亮，因为你一直把${him}当作${canFuck ? `a fucktoy` : `arm candy`}.`);
				slave.trust += 1;
			}
			if (slave.behavioralQuirk === BehavioralQuirk.ADORESMEN) {
				if (V.PC.dick !== 0 && perceivedGender(V.PC) < -1) {
					r.push(`${slave.slaveName} <span class="devotion inc">喜爱与你在一起,</span> 并且乐意与你共度时光，甚至 ${canFuck ? `when` : `if`} you don't have your cock in ${him}.`);
					slave.devotion += 1;
				}
			} else if (slave.behavioralQuirk === BehavioralQuirk.ADORESWOMEN) {
				if (V.PC.dick === 0 && perceivedGender(V.PC) >= 0) {
					r.push(`${slave.slaveName} <span class="devotion inc">adores your company,</span> 并且乐意与你共度时光，甚至 ${canFuck ? `when` : `if`} you aren't fucking.`);
					slave.devotion += 1;
				}
			} else if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
				r.push(`${slave.slaveName}知道成为${slave.ID === V.ConcubineID ? `at the top` : `part`} 你的后宫中是最好的爱情 ${he}可以现实地期望，并且会${his} 最好<span class="trust inc">知足</span>。`);
				slave.trust += 1;
			}
		}
		if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.CARING && excessSex >= excessSexLimit && random(1, 100) < excessSex - 15) {
			r.push(`正在带您进入 ${his} 不堪重负、毫无生气的身体开始转化为 ${slave.slaveName}'s normal sexual activities; <span class="flaw gain">${he} 对性变得冷漠。</span>`);
			slave.sexualFlaw = SexualFlaw.APATHETIC;
		}
		if (V.PC.visualAge >= 16 && canPenetrate(V.PC) && V.PC.dick > 0 && excessSex < excessSexLimit && tinyDick && canFuck) {
			if (slave.devotion.isBetween(50, 95)) {
				r.push(`${slave.slaveName} 对你竟然这么小有点失望, <span class="devotion dec">weakening ${his} 对你的关心.</span>`);
				slave.devotion -= 3;
			} else if (slave.devotion <= 20 && slave.trust >= -20) {
				r.push(`${slave.slaveName} 觉得你的阴茎尺寸可笑至极，那种 ${he} 用来<span class="trust inc">减轻</span>你强暴的冲击 ${him}.`);
				slave.trust += 5;
			}
		}
		if (V.PC.visualAge > 12 || V.PC.visualAge >= V.minimumSlaveAge || acceptsUnderage(slave)) {
			if (slave.fetish === Fetish.PREGNANCY && V.PC.bellyPreg >= 1500) { // .belly
				r.push(`${slave.slaveName} <span class="devotion inc">喜欢离得这么近 ${his} 怀孕的 ${getWrittenTitle(slave)}.</span>`);
				slave.devotion += 1;
				if (slave.fetishKnown === 0) {
					r.push(`${He} 喜欢被指派去服侍怀孕的 ${playerPronouns.woman} 远超一个普通奴隶会做的程度; <span class="fetish gain">${he}'有恋孕癖！</span>`);
					slave.fetishKnown = 1;
				} else if (slave.fetishStrength < 95) {
					r.push(`被指派去服侍一位性欲旺盛的孕妇 ${playerPronouns.woman} <span class="fetish inc">增强 ${his} 怀孕癖.</span>`);
					slave.fetishStrength += 4;
				}
			} else if (fetishChange > random(0, 100) && V.PC.bellyPreg >= 1500) {
				r.push(` 最初 ${he} 觉得被……使用的前景 ${his}越来越怀孕${getWrittenTitle(slave)} 令人倒胃口，但如此靠近你怀孕的身形，反而比……更加情色 ${he}期待。很快${he} finds ${himself}性奋与其说是因为性爱的前景，不如说更多是因为 <span class="fetish gain">有机会靠近你怀着孩子的腹部。</span>`);
				slave.fetish = Fetish.PREGNANCY;
				slave.fetishKnown = 1;
				slave.fetishStrength = 10;
			}
		} // underage fetish here
	}

	function showDebugDetails() {
		r.push(`预期 .need 变化：${-energyPerSlave}。实际 .need 变化：${-(initialNeed - V.PC.deferredNeed - playerNeed)}。`);
		r.push(`奴隶 .need 减少：${slaveNeed * globalNeedMult}。`);
		r.push(`总行为数：${acts}。高质量行为：${qualitySex}。多余行为：${excessSex}。`);
		r.push(`阴道：U—${vaginalUse} Q—${vaginalQuality} P—${vaginalPleasure}.`);
		r.push(`肛交：U—${analUse} Q—${analQuality} P—${analPleasure}.`);
		r.push(`口交：U—${oralUse} Q—${oralQuality} P—${oralPleasure}.`);
		r.push(`Boob: U—${mammaryUse} Q—${mammaryQuality} P—${mammaryPleasure}.`);
		r.push(`插入式：U—${penetrativeUse} Q—${penetrativeQuality} P—${penetrativePleasure}.`);
		r.push(`总需求：${V.PC.need}。当前需移除的总需求：${-(V.PC.deferredNeed + playerNeed)}。`);

		if (vaginalUse + analUse + oralUse + mammaryUse + penetrativeUse < acts) {
			r.push(`<span class="red">行为计数计算有误！</span>`);
		}
		if (vaginalUse + analUse + oralUse + mammaryUse + penetrativeUse !== qualitySex + excessSex) {
			if (slave.assignment === Job.FUCKTOY) { // Concubine and MS slaves have sex count modifiers, so they can easily flag this.
				r.push(`<span class="red">Sex count mismatch!</span>`);
			}
		}
	}

	function cleanupPlayerNeed() {
		if (PlayerAggroSperm) {
			playerNeed *= 2.1;
		}
		playerNeed *= globalNeedMult;
		V.PC.deferredNeed += playerNeed;
	}
};
