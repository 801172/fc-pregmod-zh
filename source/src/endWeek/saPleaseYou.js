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
		r.push(`serves you this week.`);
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
		r.push(`Since you've decided not to fuck ${him}, ${he} has to`);

		if (slave.devotion > 20) {
			r.push(`满足于仅仅陪伴你${slave.assignment === Job.MASTERSUITE ? ` 并为你暖床` : ``} for now.`);
		} else if (slave.devotion > -50) {
			r.push(`keep you company${slave.assignment === Job.MASTERSUITE ? `，并在夜里温暖你的床` : ``}, a job ${he} doesn't mind too much.`);
		} else {
			r.push(`keep you company${slave.assignment === Job.MASTERSUITE ? ` and warm your bed at night` : ``}, a job ${he} loathes. Still, it could be worse – 你可以决定自己想要操 ${him} after all.`);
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
			r.push(`${He} spends the week`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`unaware of your intent to use ${his} 小穴。`);
				qualitySex = 1;
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his} 小穴。`);
				qualitySex--;
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`挑衅地试图让你使用 ${his} pussy unpleasant.`);
				qualitySex -= 10;
			} else if (slave.devotion < -20) {
				r.push(`在你使用她时，时而挣扎，时而像尸体般躺着 ${his} 小穴。`);
				qualitySex -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`reluctantly accepting your use of ${his} 小穴。`);
				qualitySex--;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`作为崇拜你的顺从者，用 ⟦0⟧ 满足你的快感 ${his} womanhood.`);
				qualitySex += 3;
			} else if (slave.devotion <= 50) {
				r.push(`顺从地以传统方式服侍你，将你带入 ${his} womanhood.`);
				qualitySex++;
			} else {
				r.push(`以传统方式服侍你，温暖你的床榻，深情地将你带入 ${his} womanhood.`);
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
					r.push(`You choose to fuck ${him}`);
					excessSex = 0;
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
				vaginalUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`You choose to fuck ${him}`);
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
					r.push(`about once an hour.`);
				} else if (vaginalUse >= 50) {
					r.push(`throughout the day.`);
				} else if (vaginalUse >= 14) {
					r.push(`several times a day.`);
				} else if (vaginalUse >= 7) {
					r.push(`at least once a day.`);
				} else {
					r.push(`on occasion.`);
				}
				r.push(`${He} doesn't react, even if ${his} 身体如此，所以性爱并不十分令人满足。`);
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
				r.push(`rape fills ${him} with <span class="devotion dec">revulsion</span> and <span class="trust dec">fear.</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him}, and once ${he} fell behind, you were stuck unsatisfyingly fucking ${his} inert body.`);
					} else {
						r.push(`The sex was terrible, so you ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
					}
				}
			} else if (slave.devotion <= 20) {
				if (vaginalUse >= 200) {
					r.push(`constantly; submitting to always having you inside ${him}`);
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
				r.push(`<span class="devotion inc">habituates ${him}</span> to being your sex slave.`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him}, and once ${he} fell behind, you were stuck unsatisfyingly fucking ${his} inert body.`);
					} else {
						r.push(`The sex was terrible, so you ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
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
					r.push(`enjoyable sex with you draws ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
					if (excessSex > 0) { // qualitySex should always be at least 1 here
						r.push(`${He} was unable to keep up with your libido, so to prevent it from turning into an unpleasant series of rapes, you played up the intimacy of the acts to keep ${his} faith unblemished.`);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape
					r.push(`sex with you draws ${him} <span class="devotion inc">closer to you,</span> but there is no way for ${him} to keep up with your libido. You continue taking pleasure from ${him} without regard, and since ${his} life holds no value to ${him}, ${he} <span class="trust inc">也不希望是别的样子。</span>`);
					slave.trust += 2;
				} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
					r.push(`enjoyable sex with you draws ${him} <span class="devotion inc">closer to you.</span> 大多数奴隶都跟不上你的性欲，但既然你的需求至高无上, ${he} is happy to be <span class="trust inc">relied upon</span> 只要你需要，就一直服侍你。`);
					slave.trust += 1;
				} else {
					r.push(`sex with you draws ${him} <span class="devotion inc">closer to you,</span> but there is no way for ${him} to keep up with your libido. You continue taking pleasure from ${him} without regard, even after ${he} has given you everything ${he} can manage, utterly <span class="trust dec">shattering the illusion</span> that ${he} 不过是你消遣的玩物罢了。`);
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
						r.push(`${He}'⟦0⟧的技巧足以成为一场令人享受的性爱，但还不足以称得上出类拔萃。`);
					} else {
						r.push(`${He}'对如何正确使用一窍不通 ${his} 为了取悦阴茎而扮演女人，与之发生性关系 ${him} awkward and lacking.`);
					}
				}
				if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
					r.push(`Your penis can'并不能完全塞进${girl}，所以你'只能被迫凑合着用它整根的长度抵着摩擦 ${his} crotch.`);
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
					r.push(`Your smart strap-on dynamically adjusts itself to maximize your fun. It syncs with your movements, sending tingling pleasure across your clit and vulva with each thrust, and steadily builds intensity as it detects the signs of ${his} impending climax.`);
					if (V.PC.belly >= 15000) {
						r.push(`You need ${his} 需要他人帮忙才能戴上，因为肚子挡住了,`);
						if (slave.fetish === "pregnancy") {
							r.push(`which ${he} is thrilled to do.`);
						} else if (slave.devotion < -20) {
							r.push(`which ${he} hates having to do.`);
						} else {
							r.push(`but ${he} 不介意帮你做这件事。`);
						}
					}
				}
				if (slave.sexualFlaw === SexualFlaw.HATESPEN) {
					r.push(`${He} 讨厌被插入，而想到这件事所引发的恐慌会损害你的快感。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只是躺在那里承受，即使 ${he} enjoys it.`);
				}
				if (vaginalQuality < 1) {
					r.push(`Simply put, ${he} is <span class="noteworthy">a bad lay.</span>`);
				}
				if (PlayerAggroSperm) {
					r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
					if (V.PC.dick === 0) {
						tryKnockMeUp(V.PC, (.1 * vaginalUse) - 50, 2, V.PC);
					}
				}
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.sexualFlaw === SexualFlaw.HATESPEN && slave.devotion > 50 && excessSex < excessSexLimit) {
						r.push(`The emotional closeness <span class="flaw break">resolves ${his} hatred of penetration.</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.STRUGGLE && excessSex >= excessSexLimit && excessSex >= random(-100, 100)) {
						r.push(`${His} sore, abused vagina leaves ${him} <span class="flaw gain">dreading further penetration.</span>`);
						slave.sexualFlaw = SexualFlaw.HATESPEN;
					}
					if (slave.skill.vaginal < 100) {
						r.push(`在花了大量时间进行平淡的性爱之后, ${his} <span class="skill inc">vaginal skill improves.</span>`);
						r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
					}
				}
			}
			if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${He} frequently climaxes with your`);
						if (perceivedGender(V.PC) < -1) {
							r.push(`strong`);
						} else {
							r.push(`soft`);
						}
						r.push(`${pcHands} holding ${him} and your cock spreading heat through ${his} core,`);
						if (slave.fetishKnown === 1) {
							r.push(`<span class="devotion inc">fulfilling ${his} life's role completely.</span>`);
						} else {
							r.push(`${he} <span class="devotion inc">seems to enjoy</span> being your fucktoy.`);
						}
						slave.devotion += 2;
					} else if (fetishChange > random(0, 100)) {
						slave.fetish = Fetish.SUBMISSIVE;
						slave.fetishKnown = 1;
						slave.fetishStrength = 10;
						r.push(`${He} frequently climaxes with your`);
						if (perceivedGender(V.PC) < -1) {
							r.push(`strong`);
						} else {
							r.push(`soft`);
						}
						r.push(`${pcHands} holding ${him} and your cock spreading heat through ${his} core, teaching ${him} that <span class="fetish gain">a ${girl}'s role is to please a ${playerPronouns.woman}.</span>`);
					}
				}
			}
		} else {
			r.push(`你持续 ${him} with you all week, using ${him} as your personal sex toy`);
			if (vaginalUse >= 200) {
				r.push(`constantly.`);
			} else if (vaginalUse >= 100) {
				r.push(`about once an hour.`);
			} else if (vaginalUse >= 50) {
				r.push(`throughout the day.`);
			} else if (vaginalUse >= 14) {
				r.push(`several times a day.`);
			} else if (vaginalUse >= 7) {
				r.push(`at least once a day.`);
			} else {
				r.push(`on occasion.`);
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
			r.push(`${He} spends the week`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`unaware of your intent to use ${his} 肛门。`);
				qualitySex = 1;
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his} 肛门。`);
				qualitySex--;
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`挑衅地试图让你使用 ${his} anus unpleasant.`);
				qualitySex -= 10;
			} else if (slave.devotion < -20) {
				r.push(`struggling and screaming as you sodomize ${him}.`);
				qualitySex -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`writhing in pain as you sodomize ${him}.`);
				qualitySex--;
			} else if (slave.devotion <= 50) {
				r.push(`obediently submitting to your use of ${his} 屁眼。`);
				qualitySex++;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.BUTTSLUT) {
				r.push(`作为你崇拜的肛门奴隶，因……的感觉而高潮`);
				if (V.PC.dick !== 0 && canPenetrate(V.PC)) {
					r.push(`you shooting your seed up`);
				} else if (V.PC.dick !== 0) {
					r.push(`your turgid erection rubbing against`);
				} else if (V.PC.clit >= 3) {
					r.push(`your clit up`);
				} else {
					r.push(`your favorite strap-on up`);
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
					r.push(`You choose to fuck ${his} butt`);
					excessSex = 0;
				} else {
					r.push(`你有足够的性精力去肏 ${his} butt`);
				}
				analUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`You choose to fuck ${his} butt`);
					analUse = qualitySex + excessSexLimit -1;
				} else {
					r.push(`你有足够的性精力去肏 ${his} butt`);
				}
			} else {
				r.push(`你有足够的性精力去肏 ${his} butt`);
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
					r.push(`about once an hour.`);
				} else if (analUse >= 50) {
					r.push(`throughout the day.`);
				} else if (analUse >= 14) {
					r.push(`several times a day.`);
				} else if (analUse >= 7) {
					r.push(`at least once a day.`);
				} else {
					r.push(`on occasion.`);
				}
				r.push(`${He} doesn't react, even if ${his} 身体如此，所以性爱并不十分令人满足。`);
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
				r.push(`anal rape fills ${him} with <span class="devotion dec">revulsion</span> and <span class="trust dec">fear.</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him}, and once ${he} fell behind, you were stuck unsatisfyingly fucking ${his} inert body.`);
					} else {
						r.push(`The sex was terrible, so you ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
					}
				}
			} else if (slave.devotion <= 20) {
				if (analUse >= 200) {
					r.push(`constantly; having you always inside ${his} rear`);
					slave.devotion += 6;
				} else if (analUse >= 100) {
					r.push(`about once an hour; having ${his} rear endlessly penetrated by you`);
					slave.devotion += 5;
				} else if (analUse >= 50) {
					r.push(`throughout the day; constantly allowing you to penetrate ${his} rear`);
					slave.devotion += 4;
				} else if (analUse >= 14) {
					r.push(`several times a day; frequently allowing you to penetrate ${his} rear`);
					slave.devotion += 3;
				} else if (analUse >= 7) {
					r.push(`at least once a day; regularly allowing you to penetrate ${his} rear`);
					slave.devotion += 2;
				} else {
					r.push(`on occasion; allowing you to penetrate ${his} rear`);
					slave.devotion += 1;
				}
				r.push(`<span class="devotion inc">habituates ${him}</span> to being your sex slave.`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him}, and once ${he} fell behind, you were stuck unsatisfyingly fucking ${his} inert body.`);
					} else {
						r.push(`The sex was terrible, so you ${V.PC.balls > 0 ? `mostly just ended up using ${him} as a cum dump` : `榨取了你所能从中得到的任何快感 ${him} and moved on to better things`}.`);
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
					r.push(`climaxing to your penetration of ${his} rear <span class="devotion inc">binds ${him} 对你。</span>`);
					if (excessSex >= excessSexLimit) {
						r.push(`大多数奴隶都跟不上你的性欲，但既然没有东西塞在……里的每一刻都 ${his} ass is a moment wasted, ${he} is thrilled that ${he} can <span class="trust inc"> rely on you</span> to keep ${him} filled.`);
					} else {
						r.push(`By feeding ${his} 对肛交上瘾，你养成了一种 <span class="trust inc">trust in you</span> to keep the void in ${his} rear filled.`);
					}
					slave.trust += 3;
				} else if (excessSex < excessSexLimit) {
					r.push(`climaxing to your penetration of ${his} rear brings ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
					if (excessSex > 0) { // qualitySex should always be at least 1 here
						r.push(`${He} was unable to keep up with your libido, so to prevent it from turning into an unpleasant series of anal rapes, you played up the intimacy of the acts to keep ${his} faith unblemished.`);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape
					r.push(`climaxing to your penetration of ${his} rear brings ${him} <span class="devotion inc">closer to you,</span> but there is no way for ${him} to keep up with your libido. You continue taking pleasure from ${him} without regard, and since ${his} life holds no value to ${him}, ${he} <span class="trust inc">也不希望是别的样子。</span>`);
					slave.trust += 2;
				} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
					r.push(`climaxing to your penetration of ${his} rear draws ${him} <span class="devotion inc">closer to you.</span> 大多数奴隶都跟不上你的性欲，但既然你的需求至高无上, ${he} is happy to be <span class="trust inc">relied upon</span> 只要你需要，就一直服侍你。`);
					slave.trust += 1;
				} else {
					r.push(`climaxing to your penetration of ${his} rear draws ${him} <span class="devotion inc">closer to you,</span> but there is no way for ${him} to keep up with your libido. You continue taking pleasure from ${him} without regard, even after ${he} has given you everything ${he} can manage, utterly <span class="trust dec">shattering the illusion</span> that ${he} 不过是你消遣的玩物罢了。`);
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
						r.push(`${He}'⟦0⟧的技巧足以成为一场令人享受的性爱，但还不足以称得上出类拔萃。`);
					} else {
						r.push(`${He}'对如何正确使用一窍不通 ${his} 用肛门取悦阴茎，与之发生性关系 ${him} awkward and lacking.`);
					}
				}
				if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
					r.push(`Your penis can't exactly fit into ${his} 肛门，所以你只能退而求其次，在臀缝间磨蹭 ${his} buns.`);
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
					r.push(`Your smart strap-on dynamically adjusts itself to maximize your fun. It syncs with your movements, sending tingling pleasure across your clit and vulva with each thrust, and steadily builds intensity as it detects the signs of ${his} impending climax.`);
					if (V.PC.belly >= 15000) {
						r.push(`You need ${his} 需要他人帮忙才能戴上，因为肚子挡住了,`);
						if (slave.fetish === "pregnancy") {
							r.push(`which ${he} is thrilled to do.`);
						} else if (slave.devotion < -20) {
							r.push(`which ${he} hates having to do.`);
						} else {
							r.push(`but ${he} 不介意帮你做这件事。`);
						}
					}
				}
				if (slave.sexualFlaw === SexualFlaw.HATESANAL) {
					r.push(`${He} 讨厌被肛交插入，由此产生的恐慌念头会损害你的享受。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只是躺在那里承受，即使 ${he} enjoys it.`);
				}
				if (analQuality < 1) {
					r.push(`Simply put, ${he} is <span class="noteworthy">a bad lay.</span>`);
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
					r.push(`${He}'s 足够忠诚，能从肛交中获得情感上的亲密感，这 <span class="flaw break">resolves ${his} hatred of the act.</span>`);
					slave.sexualFlaw = SexualFlaw.NONE;
				} else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.PAINAL && excessSex >= excessSexLimit && excessSex >= random(-100, 100)) {
					r.push(`${His} torn up and abused anus leaves ${him} <span class="flaw gain">dreading further anal penetration.</span>`);
					slave.sexualFlaw = SexualFlaw.HATESANAL;
				}
				if (slave.skill.anal < 100) {
					r.push(`在长时间被操屁股之后, ${his} <span class="skill inc">anal skill improves.</span>`);
					r.push(slaveSkillIncrease('anal', slave, trainingEfficiency));
				}
			}
			if (slave.fetish === Fetish.BUTTSLUT) {
				if (slave.fetishKnown === 1) {
					r.push(`${He} <span class="devotion inc">takes great pleasure</span> in ${his} rear being used as your personal`);
					if (V.PC.dick !== 0) {
						if (canPenetrate(V.PC)) {
							r.push(`cock holster.`);
						} else {
							r.push(`cocksleeve.`);
						}
					} else if (V.PC.clit >= 3) {
						r.push(`clit holster.`);
					} else {
						r.push(`plaything.`);
					}
				} else {
					r.push(`${He} <span class="devotion inc">seems to enjoy</span> 肛交比寻常奴隶更多。`);
				}
				slave.devotion += 2;
			} else if (fetishChange > random(0, 100)) {
				slave.fetishKnown = 1;
				slave.fetishStrength = 10;
				slave.fetish = Fetish.BUTTSLUT;
				r.push(`After repeated anal orgasms, <span class="fetish gain">${he} begins to crave ${his} next buttfuck.</span>`);
			}
		} else {
			r.push(`你持续 ${him} with you all week, using ${him} as your personal sex toy`);
			if (analUse >= 200) {
				r.push(`constantly.`);
			} else if (analUse >= 100) {
				r.push(`about once an hour.`);
			} else if (analUse >= 50) {
				r.push(`throughout the day.`);
			} else if (analUse >= 14) {
				r.push(`several times a day.`);
			} else if (analUse >= 7) {
				r.push(`at least once a day.`);
			} else {
				r.push(`on occasion.`);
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
			r.push(`${He} spends the week`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`unaware of your intent to use ${his} 嘴。`);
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
					r.push(`throatfucking ${him}`);
				} else if (nullPC) {
					r.push(`making out with ${him}`);
				} else {
					r.push(`your use of ${his} mouth`);
				}
				r.push(`unpleasant.`);
				qualitySex -= 10;
			} else if (slave.devotion < -20) {
				r.push(`struggling and gagging as you`);
				if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) {
					r.push(`throatfuck ${him}.`);
				} else if (V.PC.dick !== 0) {
					r.push(`stuff ${his} 脸上。`);
				} else if (nullPC) {
					r.push(`make out with ${him}.`);
				} else {
					r.push(`${isMovable(V.PC) ? "ride" : "grind"} ${his} 脸上。`);
				}
				qualitySex -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`reluctantly`);
				if (V.PC.dick !== 0) {
					r.push(`servicing your cock with ${his} 嘴。`);
				} else if (nullPC) {
					r.push(`making out with you.`);
				} else {
					r.push(`licking your pussy.`);
				}
				qualitySex--;
			} else if (slave.devotion <= 50) {
				r.push(`obediently`);
				if (V.PC.dick !== 0) {
					r.push(`sucking your cock.`);
				} else if (nullPC) {
					r.push(`making out with you.`);
				} else {
					r.push(`eating you out.`);
				}
				qualitySex++;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT) {
				r.push(`作为你崇拜的口交奴隶，当你高潮时`);
				if (nullPC && V.PC.balls === 0) {
					r.push(`start to lose composure to ${his} 舌头揭开你光滑胯下的秘密。`);
				} else {
					r.push(`leave ${him} with a`);
					if (V.PC.balls !== 0) {
						r.push(`mouth full of`);
						if (V.PC.vagina !== -1) {
							r.push(`cum or a`);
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
						r.push(`你的睾丸产出如此多的精液，供 ${him} that ${he} has replaced half ${his} 以你的精液为食，而你常常让 ${him} 头晕目眩，脸和胸口沾满你黏稠的珠白精液。`);
					} else if (cumPerSlave > 7) {
						r.push(`Your balls produce enough cum that ${he} 通常在吞下一口精液后被颜射，而且 ${he} loves you for it.`);
					} else {
						r.push(`${He} usually has to fight for ${his} 分得一份精液，确保从你的`);
						if (fuckSlavesCount > 1) {
							r.push(`尿道，或者从屄里吸出来。`);
						} else {
							r.push(`urethra.`);
						}
					}
				}
				qualitySex += 10;
			} else {
				r.push(`warming your bed and`);
				if (nullPC) {
					r.push(`全身心地投入到你们充满爱意的热吻中。`);
				} else {
					r.push(`lavishing devoted attention on your`);
					if (V.PC.dick !== 0) {
						r.push(`cock`);
						if (V.PC.vagina !== -1) {
							r.push(`and`);
						}
					}
					if (V.PC.vagina !== -1) {
						r.push(`pussy`);
					}
					r.push(`with ${his} loving mouth.`);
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
					r.push(`You choose to`);
					excessSex = 0;
				} else {
					r.push(`你有充沛的性欲去`);
				}
				oralUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`You choose to`);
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
					r.push(`use ${his} mouth`);
				} else {
					r.push(`make ${him} eat you out`);
				}
				if (oralUse >= 200) {
					r.push(`constantly.`);
				} else if (oralUse >= 100) {
					r.push(`about once an hour.`);
				} else if (oralUse >= 50) {
					r.push(`throughout the day.`);
				} else if (oralUse >= 14) {
					r.push(`several times a day.`);
				} else if (oralUse >= 7) {
					r.push(`at least once a day.`);
				} else {
					r.push(`on occasion.`);
				}
				r.push(`${He} absentmindedly follows your lead.`);
				slave.need = 0;
				// maybe inflate her with cum?
			} else if (slave.trust >= -20 && slave.devotion <= 20) {
				if (V.PC.dick !== 0) {
					r.push(`rape ${his} face`);
				} else if (nullPC) {
					r.push(`invade ${his} mouth`);
				} else {
					r.push(`force ${him} to eat you out`);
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
				r.push(`sexual abuse fills ${him} with <span class="devotion dec">revulsion</span> and <span class="trust dec">fear.</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him} and once ${he} tired out, ${his} 松弛的嘴唇和无力的舌头几乎没给你带来什么快感。`);
					} else {
						r.push(`You found little joy between ${his} slack lips and limp tongue.`);
					}
				}
			} else if (slave.devotion <= 20) {
				if (V.PC.dick !== 0) {
					r.push(`use ${his} mouth`);
				} else if (nullPC) {
					r.push(`go tongue to tongue with ${him}`);
				} else {
					r.push(`make ${him} eat you out`);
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
				r.push(`performing oral on you <span class="devotion inc">habituates ${him}</span> to being your sex slave.`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him} and once ${he} tired out, ${his} 松弛的嘴唇和无力的舌头几乎没给你带来什么快感。`);
					} else {
						r.push(`You find little joy between ${his} slack lips and limp tongue.`);
					}
				}
			} else {
				if (V.PC.dick !== 0) {
					r.push(`get a blowjob`);
					if (V.PC.vagina !== -1) {
						r.push(`and some pussy licking`);
					}
					r.push(`from ${him}`);
				} else if (nullPC) {
					if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT && V.PC.balls !== 0) {
						r.push(`have your urethral hole licked`);
					} else {
						r.push(`go tongue to tongue with ${him}`);
					}
				} else {
					r.push(`get eaten out by ${him}`);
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
						r.push(`只给你快感却毫无回报，会让 ${him} <span class="devotion dec">spiteful;</span> <span class="trust inc">how can ${he} trust you</span> if you won't even give ${him} 作为回报，溅上一股精液 ${his} service to you?`);
						slave.devotion -= 5;
						slave.trust -= 2;
					} else {
						r.push(`giving you pleasure brings ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you</span> each time you reward ${him} 带着一抹美味的精液。`);
						if (excessSex > 0) {
							r.push(`It doesn't matter how tired ${his} mouth becomes; ${he}'只要你继续付钱，我就会继续干下去。`);
						}
						slave.devotion += 1;
						slave.trust += 3;
					}
				} else if (excessSex < excessSexLimit) {
					r.push(`giving you pleasure brings ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
					if (excessSex > 0) { // qualitySex should always be at least 1 here
						r.push(`${He} was unable to keep up with your libido, so to prevent it from turning into a series of facerapes, you played up the intimacy of the acts to keep ${his} faith unblemished.`);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) { // it becomes rape
					r.push(`giving you pleasure brings ${him} <span class="devotion inc">closer to you,</span> but there is no way for ${him} to realistically keep up with your libido. That doesn't stop ${him} from doing everything in ${his} power to force ${his} 从言语到行动，而且尽管它'痛苦难忍，${he} <span class="trust inc">不会't have it any other way.</span>`);
					slave.trust += 2;
				} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
					r.push(`giving you pleasure brings ${him} <span class="devotion inc">closer to you.</span> 大多数奴隶都跟不上你的性欲，但既然你的需求至高无上, ${he} is more than <span class="trust inc">willing</span> 愿意为你做任何事，哪怕身体承受剧痛。`);
					slave.trust += 1;
				} else {
					r.push(`giving you pleasure brings ${him} <span class="devotion inc">closer to you,</span> but there is no way for ${him} to keep up with your libido. You need more from ${him}, even after ${he} has given you ${his} 全部，迫使你从 ${him} and utterly <span class="trust dec">shattering the illusion</span> that ${he} 不过是你消遣的玩物罢了。`);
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
					r.push(`通常你会因为缺少设备而难以达到高潮，但这个 ${girl} is something else.`);
				} else {
					r.push(`Locking lips won't get you off, so your efforts were more for show than relief.`);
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
						r.push(`${He}'对如何正确使用一窍不通 ${his} 用嘴和舌头取悦你，与之口交 ${him} awkward and lacking.`);
					}
				}
				if (V.PC.dick > 0 && !canPenetrate(V.PC)) {
					r.push(`Your penis can't exactly fit into ${his} mouth without popping ${his} 下颌外伸，但吸吮前端的做法同样奏效。`);
				}
				if (V.PC.dick !== 0 || nullPC) {
					if (slave.lips >= 100) {
						r.push(`${His} facepussy forms an inescapable seal around your dick as ${he} sucks you off.`);
					} else if (slave.lips >= 80) {
						r.push(`${His} 巨大的双唇无论包裹住什么，都会留下一个美妙的印记。`);
					} else if (slave.lips >= 60) {
						r.push(`${His} 丰满的嘴唇兼具柔软缓冲感与吸吮感，形成美妙的平衡，为 ${his} blowjobs.`);
					} else if (slave.lips >= 40) {
						r.push(`${His} 丰满的嘴唇包裹着你的阴茎，感觉美妙极了。`);
					} else if (slave.lips >= 20) {
						r.push(`${His} 饱满的双唇包裹着你的阴茎，感觉真舒服。`);
					} else if (slave.lips > 0) {
						r.push(`${His} thin lips offer you little cushion for your blowjob.`);
					} else {
						r.push(`${He} has so little lip, you're not convinced they exist at all. Needless to say, they offer no cushion whatsoever.`);
					}
				}
				if (slave.teeth === "pointy") {
					r.push(`你必须非常小心，避免摩擦到 ${his} sharp teeth or accidentally get bitten, keeping you from fully immersing yourself in the act.`);
				} else if ((slave.teeth === "fangs" || slave.teeth === "fang") && V.PC.dick !== 0) {
					r.push(`你必须密切注意不要 ${V.PC.foreskin > 0 ? "把你的包皮挂到" : "scrape yourself against"} ${slave.teeth === "fangs" ? `${his}的一颗锋利獠牙` : `${his} pointy fang`}.`);
				} else if ((slave.teeth === "straightening braces" || slave.teeth === "cosmetic braces") && V.PC.dick !== 0) {
					r.push(`你必须稍微留意不要 ${V.PC.foreskin > 0 ? "把你的包皮挂到" : "scrape yourself against"} ${his} braces.`);
				} else if (slave.teeth === "removable" && V.PC.dick !== 0) {
					r.push(`You can facefuck ${him} without a care since ${he} has no teeth to ${slave.devotion >= -20 ? "bite you with" : "get in the way"}.`);
				}
				if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
					r.push(`${He} hates having ${his} 嘴巴靠近生殖器，更不用说贴在上面了，而由此产生的崩溃会损害你的享受。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只付出最低限度的努力，即使 ${he} enjoys it.`);
				}
				if (oralQuality < 1) {
					r.push(`Simply put, ${he} <span class="noteworthy">sucks at ${V.PC.dick !== 0 ? "giving head" : "munching carpet"}.</span>`);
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
					r.push(`The sexual action gets ${him} hot and bothered, so ${he} takes advantage of ${his} 在为你服务时自慰以发泄的许可。`);
					slaveNeed -= oralUse;
				}
				if (slave.sexualFlaw === SexualFlaw.HATESORAL && slave.devotion > 50 && excessSex < excessSexLimit && !nullPC) {
					r.push(`${He}'s忠诚得足以从为你口交中获得情感上的亲密，这 <span class="flaw break">resolves ${his} hatred of the act.</span>`);
					slave.sexualFlaw = SexualFlaw.NONE;
				}
				if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN && V.PC.dick !== 0 && perceivedGender(V.PC) < -1 && slave.devotion > 20) { // 5.0.0?
					r.push(`花了这么多时间近距离接触你的阴茎 <span class="flaw break">reconciles ${him} to serving cocks.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && V.PC.vagina !== -1 && perceivedGender(V.PC) >= 0 && slave.devotion > 20) {
					r.push(`花了这么多时间近距离接触你的女性部位 <span class="flaw break">reconciles ${him} to serving a pussy.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (!nullPC || slave.sexualFlaw === SexualFlaw.CUMADDICT) {
					if (slave.skill.oral < 100) {
						r.push(`After a lot of time spent`);
						if (V.PC.dick !== 0) {
							r.push(`sucking you`);
							if (V.PC.vagina !== -1) {
								r.push(`off and eating you out,`);
							} else {
								r.push(`off,`);
							}
						} else if (nullPC) {
							r.push(`sounding your urethra,`);
						} else {
							r.push(`eating you out,`);
						}
						r.push(`${his} <span class="skill inc">oral skill improves.</span>`);
						r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
					}
				}
				if (V.PC.balls > 0 || V.PC.vagina >= 0) {
					if (slave.fetish === Fetish.CUMSLUT) {
						if (slave.fetishKnown === 1) {
							r.push(`${He} <span class="devotion inc">quivers with ecstasy</span> just from the`);
							if (canTaste(slave)) {
								r.push(`taste`);
							} else {
								r.push(`feeling`);
							}
							r.push(`of your`);
							if (V.PC.dick === 0) {
								r.push(`girl`);
							}
							r.push(`cum on ${his} tongue.`);
						} else {
							r.push(`${He} <span class="devotion inc">seems to enjoy</span> ${his} 作为精液容器的角色比你预想的要多。`);
						}
						slave.devotion += 2;
					} else if (fetishChange > random(0, 100)) {
						slave.fetish = Fetish.CUMSLUT;
						slave.fetishKnown = 1;
						slave.fetishStrength = 10;
						r.push(`${He} frequently climaxes with`);
						if (V.PC.dick !== 0) {
							r.push(`your dick in ${his} mouth,`);
						} else if (nullPC) {
							r.push(`${his} mouth over your urethra,`);
						} else {
							r.push(`${his} mouth on your cunt,`);
						}
						r.push(`learning that giving <span class="fetish gain">blowjobs is a lot of fun.</span>`);
					}
				}
			}
		} else {
			r.push(`你持续 ${him} with you all week, using ${him} as your personal sex toy`);
			if (oralUse >= 200) {
				r.push(`constantly.`);
			} else if (oralUse >= 100) {
				r.push(`about once an hour.`);
			} else if (oralUse >= 50) {
				r.push(`throughout the day.`);
			} else if (oralUse >= 14) {
				r.push(`several times a day.`);
			} else if (oralUse >= 7) {
				r.push(`at least once a day.`);
			} else {
				r.push(`on occasion.`);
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
			r.push(`${He} spends the week`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`unaware of your intent to use ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "breasts"}.`);
			} else if (slave.trust < -20) {
				r.push(`在惊恐中顺从你使用 ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "breasts"}.`);
				qualitySex = Math.round(qualitySex * 0.75);
			} else if (slave.trust > 20 && slave.devotion <= 20) {
				r.push(`defiantly making the use of ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} difficult.`);
				qualitySex = Math.round(qualitySex * 0.5);
			} else if (slave.devotion < -20) {
				r.push(`trying to keep ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} away from your grasping ${pcHands}.`);
				qualitySex = Math.round(qualitySex * 0.6);
			} else if (slave.devotion <= 20) {
				r.push(`reluctantly presenting ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} for your use.`);
				qualitySex = Math.round(qualitySex * 0.8);
			} else if (slave.devotion <= 50) {
				r.push(`obediently offering ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} for your use.`);
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.BOOBS) {
				r.push(`一边呻吟着、颤抖着，一边承受你的给予 ${him} where ${he} likes it best: ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"}.`);
			} else {
				r.push(`keeping ${his} ${slave.boobs < 300 && perceivedGender(slave) < -1 ? "chest" : "tits"} in constant contact with you,`);
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					if (slave.boobs >= 300) {
						r.push(`giving you titjobs,`);
					} else if (slave.boobs < 300 && perceivedGender(slave) >= -1) {
						r.push(`giving you naizuri,`);
					}
				} else {
					r.push(`presenting ${his} ${slave.nipples} nipples for your amusement,`);
				}
				if (slave.nipples === NippleShape.FUCKABLE) {
					r.push(`savoring your enjoyment of ${his} nipplecunts,`);
				}
				r.push(`resting ${slave.boobs >= 300 ? "them" : "it"} 针对你工作时的举动，并充当一个`);
				if (slave.boobs >= 300) {
					r.push(`comfortable`);
				} else if (slave.boobs < 300 && perceivedGender(slave) < -1) {
					r.push(`rugged`);
				}
				r.push(`pillow at bedtime.`);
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
					r.push(`You choose to`);
					excessSex = 0;
				} else {
					r.push(`你有充沛的性欲去`);
				}
				mammaryUse = qualitySex;
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (excessSex >= excessSexLimit) {
					r.push(`You choose to`);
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
						r.push(`fuck ${his} ${boobTerm}`);
					} else {
						r.push(`cum on ${his} ${boobTerm}`);
					}
				} else if (V.PC.clit >= 3) {
					r.push(`rub your clit against ${his} ${boobTerm}`);
				} else {
					r.push(`thoroughly grope ${his} ${boobTerm}`);
				}
				if (mammaryUse >= 200) {
					r.push(`constantly.`);
				} else if (mammaryUse >= 100) {
					r.push(`about once an hour.`);
				} else if (mammaryUse >= 50) {
					r.push(`throughout the day.`);
				} else if (mammaryUse >= 14) {
					r.push(`several times a day.`);
				} else if (mammaryUse >= 7) {
					r.push(`at least once a day.`);
				} else {
					r.push(`on occasion.`);
				}
				r.push(`${He} absentmindedly follows your lead.`);
			} else if (slave.trust >= -20 && slave.devotion <= 20) {
				if (V.PC.dick !== 0) {
					if (slave.nipples === NippleShape.FUCKABLE && canPenetrate(V.PC)) {
						r.push(`fuck ${his} ${boobTerm}`);
					} else {
						r.push(`cum on ${his} ${boobTerm}`);
					}
				} else if (V.PC.clit >= 3) {
					r.push(`rub your clit against ${his} ${boobTerm}`);
				} else {
					r.push(`thoroughly grope ${his} ${boobTerm}`);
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
				r.push(`sexual abuse fills ${him} with <span class="devotion dec">revulsion</span> and <span class="trust dec">fear.</span>`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him} and, once tired out, ${he} couldn't continue putting forth effort to bolster your pleasure.`);
					} else {
						r.push(`你被迫承担了所有工作，但这倒不像 ${his} 缺乏努力会阻碍你使用 ${him}`);
					}
				}
			} else if (slave.devotion <= 20) {
				r.push(`play with ${his} ${boobTerm}`);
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
				r.push(`submitting to your games <span class="devotion inc">habituates ${him}</span> to being your sex slave.`);
				if (excessSex > 0) {
					if (qualitySex > 0) {
						r.push(`You were sexually too much for ${him} and, once tired out, ${he} couldn't continue putting forth effort to bolster your pleasure.`);
					} else {
						r.push(`你被迫承担了所有工作，但这倒不像 ${his} 缺乏努力会阻碍你使用 ${him}`);
					}
				}
			} else {
				if (V.PC.dick !== 0 || V.PC.clit >= 3) {
					r.push(`have mammary intercourse with ${him}`);
				} else if (V.PC.boobs >= 300) {
					pcBoobsException = true; // because of course there is an exception
					r.push(`进行互相的乳房性交，直到你们两人都因乳头刺激而高潮`);
				} else if (!nullPC && hasAnyArms(slave)) {
					r.push(`play with ${his} ${boobTerm} while ${he} gets you off`);
				} else {
					r.push(`play with ${his} ${boobTerm}`);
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
				r.push(`giving you pleasure brings ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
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
					r.push(`Your huge nipples${V.PC.nipples === NippleShape.FUCKABLE ? "，即使它们朝向错误的方向，" : ""} 布满了敏感的神经，每一次触碰都让你脊背发颤。`);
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
					r.push(`${His} cleavage welcomes your ${V.PC.dick !== 0 ? "dick" : "clit"} into its depths.`);
				} else if (slave.boobs < 300) {
					r.push(`${He} 没什么乳沟可言，只能揉搓你的 ${V.PC.dick !== 0 ? "dick" : "clit"} against ${his} sternum.`);
				} else {
					r.push(`${He} 没多少乳沟可用，但你也只能凑合着来。`);
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`${He} 只付出最低限度的努力，即便 ${he} enjoys it.`);
				}
				if (mammaryQuality < 1) {
					r.push(`Simply put, ${he} <span class="noteworthy">sucks at boobjobs.</span>`);
				}
				if (PlayerAggroSperm && V.PC.dick !== 0) {
					r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if ((slave.devotion >= -20 || slave.trust > 20) && hasBothArms(slave) && ((slave.need - slaveNeed) > slave.energy / 4) && slave.rules.release.masturbation === 1) { // aroused slave will masturbate if allowed
					r.push(`The sexual action gets ${him} hot and bothered, so ${he} takes advantage of ${his} 在为你服务时自慰以发泄的许可。`);
					slaveNeed -= oralUse;
				}
				if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN && slave.devotion > 20 && perceivedGender(V.PC) < -1) {
					r.push(`花这么多时间近距离接触你的阳刚之气 <span class="flaw break">reconciles ${him} to serving the male gender.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && slave.devotion > 20 && pcBoobsException) {
					r.push(`花这么多时间近距离接触你的阴柔之气 <span class="flaw break">reconciles ${him} 去侍奉女性。</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (slave.fetish === Fetish.BOOBS) {
					if (slave.fetishKnown === 1) {
						r.push(`${He} <span class="devotion inc">quivers with ecstasy</span> just from the touch of your`);
						if (perceivedGender(V.PC) < -1) {
							r.push(`strong`);
						} else {
							r.push(`soft`);
						}
						r.push(`${pcHands} against ${his}`);
						if (slave.boobs >= 300) {
							r.push(`乳房。`);
						} else if (perceivedGender(slave) >= -1) {
							r.push(`flat chest.`);
						} else {
							r.push(`chest`);
						}
					} else {
						r.push(`${He} <span class="devotion inc">seems to enjoy</span> having ${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts`);
						} else {
							r.push(`chest`);
						}
						r.push(`fondled more than the average ${girl}.`);
					}
					slave.devotion += 2;
				} else if (fetishChange > random(0, 100)) {
					slave.fetish = Fetish.BOOBS;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
					r.push(`${He} 仅靠乳头刺激就能达到高潮，并开始表现得仿佛`);
					if (slave.clit > 0 && slave.nipples !== NippleShape.FUCKABLE) {
						r.push(`${he} has <span class="fetish gain">three pleasure buttons</span> rather than just one.`);
					} else if (slave.vagina > -1 && slave.nipples === NippleShape.FUCKABLE) {
						r.push(`${he} has <span class="fetish gain">a trio of pussies</span> rather than just one.`);
					} else {
						r.push(`${his} tits are ${his} <span class="fetish gain">primary erogenous zone.</span>`);
					}
				}
			}
		} else {
			r.push(`你持续 ${him} with you all week, using ${him} as your personal sex toy`);
			if (mammaryUse >= 200) {
				r.push(`constantly.`);
			} else if (mammaryUse >= 100) {
				r.push(`about once an hour.`);
			} else if (mammaryUse >= 50) {
				r.push(`throughout the day.`);
			} else if (mammaryUse >= 14) {
				r.push(`several times a day.`);
			} else if (mammaryUse >= 7) {
				r.push(`at least once a day.`);
			} else {
				r.push(`on occasion.`);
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
						r.push(`${He} spends the week eagerly trying to breed you. You have the sexual energy to take ${him}`);
					} else {
						r.push(`你花了一整周时间被 ${him} after you've managed to encourage ${him} to mount you. You have the sexual energy to use ${his} dick`);
					}
					if (penetrativeUse >= 200) {
						r.push(`constantly.`);
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour.`);
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day.`);
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day.`);
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day.`);
					} else {
						r.push(`on occasion.`);
					}
					if (V.PC.pregKnown === 1) {
						r.push(`${His} conditioning tells ${him} to impregnate others, and since ${he} 认为你已经怀孕了，只是射进你体内 ${his} own pleasure.`);
					} else {
						r.push(`${He} 高兴地骑上你并卖力地抽送，但 ${he} 完全不知道怎样才能让你愉悦，只是兴奋地抽插直到 ${he} cums inside you.`);
					}
				} else {
					r.push(`You spend the week using ${his} dick after you've stimulated ${him} enough to get ${him} hard. You have the sexual energy to ${isMovable(V.PC) ? "ride" : "leg lock"} ${him}`);
					if (penetrativeUse >= 200) {
						r.push(`constantly.`);
					} else if (penetrativeUse >= 100) {
						r.push(`about once an hour.`);
					} else if (penetrativeUse >= 50) {
						r.push(`throughout the day.`);
					} else if (penetrativeUse >= 14) {
						r.push(`several times a day.`);
					} else if (penetrativeUse >= 7) {
						r.push(`at least once a day.`);
					} else {
						r.push(`on occasion.`);
					}
					r.push(`${He} 有时会出于本能地挺动，但这项尝试的大部分工作都落到了你身上。`);
					qualitySex = Math.min(Math.max(qualitySex, 7), penetrativeUse);
					excessSex = penetrativeUse - qualitySex;
					if (excessSex > 0) {
						r.push(`Unfortunately, you wanted more from ${him} than ${his} body could give, rendering ${excessSex > 20 ? " a lot" : "some"} of your attempts to entice ${him} ineffective.`);
					}
				}
			} else if (V.PC.preg > V.PC.pregData.normalBirth * .66 && V.PC.pregMood === 1) {
				r.push(`${He} spends the week`);
				if (slave.trust < -20) {
					r.push(`cautiously fucking you in the missionary position. It takes a gentle touch to let ${him} 知道可以安全地硬起来，但之后 ${he} knows what to do.`);
					qualitySex -= 10;
				} else if (slave.devotion < -20) {
					r.push(`aggressively fucking your ${getPCPreferredHole() === 'vagina' ? "pussy" : "asshole"} 几乎不顾及你或你的孩子${V.PC.pregType > 1 ? 'ren' : ''}.`);
					qualitySex += 10;
				} else if (slave.devotion <= 20) {
					r.push(`顺从地以传教士体位操你，同时忍受你尝试哺乳的行为 ${him}.`);
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.DOM) {
					r.push(`作为你崇拜的支配者，给予你所需的一切，把你当作女人对待。`);
					qualitySex += 10;
				} else if (slave.career === "a breeding bull" || (slave.fetishKnown === 1 && slave.fetish === Fetish.PREGNANCY)) {
					r.push(`eagerly driving ${his} cock into your ${getPCPreferredHole() === 'vagina' ? "pussy" : "asshole"}, and shooting cum as deep as ${he} 能。`);
					qualitySex += 5;
				} else if (slave.devotion <= 50) {
					r.push(`obediently driving ${his} shaft into your ${getPCPreferredHole() === 'vagina' ? "womanhood" : "backdoor"} 当你揉捏着胀痛的乳房。`);
				} else {
					r.push(`eagerly driving ${his} shaft into your ${getPCPreferredHole() === 'vagina' ? "womanhood" : "backdoor"} 当你揉捏着胀痛的乳房。`);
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
				r.push(`你有足够的性欲去渴望 ${his} dick in you`);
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
					r.push(`getting to dominantly fuck ${his} '${getWrittenTitle(slave)}' <span class="devotion dec">builds ${his} self-confidence</span> and <span class="trust inc">lessens ${his} fear</span> 对你。`);
					if (excessSex > 0) {
						r.push(`不幸的是，你想从 ${him} than ${his} body could give; ${excessSex > 20 ? "远比你希望的多" : "every so often"} 你的求欢只换来一个耸肩，以及一个指向 ${his} very satisfied cock.`);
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
					r.push(`getting to dominantly fuck ${his} '${getWrittenTitle(slave)}' <span class="devotion dec">builds ${his} self-confidence,</span> yet <span class="trust inc">makes ${him} more trusting</span> 对你。`);
					if (excessSex > 0) {
						r.push(`不幸的是，你想从 ${him} than ${his} body could give; ${excessSex > 20 ? "远比你希望的多" : "every so often"} 你的性请求换来一句道歉，以及下次会更好的承诺。`);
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
					r.push(`enjoyable sex with you draws ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
					if (excessSex > 0) {
						r.push(`不幸的是，你想从 ${him} than ${his} body could give; ${excessSex > 20 ? "远比你希望的多，" : "every so often"} you discover that ${he} can'不会为你勃起。你向 ${him} 保证 ${he}'没惹上麻烦，而且你可以等到下次，只要 ${he} 和你依偎了一会儿。`);
					}
				}
			} else if (V.PC.preg > V.PC.pregData.normalBirth * .66 && V.PC.pregMood === 2) {
				r.push(`${He} spends the week`);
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
					r.push(`doing ${his} 最好当个称职的腹部支撑，因为 ${he} 顺从地给你想要的东西。`);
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
					r.push(`violent rape fills ${him} with <span class="devotion dec">revulsion</span> and <span class="trust dec">fear.</span>`);
					if (excessSex > 0) {
						r.push(`Unfortunately for ${him}, you wanted more than ${his} body could give you; ${excessSex > 20 ? "远比你希望的多，" : "every so often"} you'会发现 ${he} 只是无法't get it up for you. The resulting <span class="devotion dec">emasculation</span> and <span class="trust dec">torment</span> you levy on ${him} 或许能让你感觉好受些，但会在……身上留下持久的印象 ${him}.`);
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
					r.push(`forceful use <span class="devotion inc">habituates ${him}</span> to being a sex slave, though ${he} learns to <span class="trust dec">fear</span> your bottomless lust.`);
					if (excessSex > 0) {
						r.push(`Unfortunately for ${him}, you wanted more than ${his} body could give you; ${excessSex > 20 ? "远比你希望的多，" : "every so often"} you'会发现 ${he} 只是无法't get it up for you. To avoid further emasculation, ${he} 乞求怜悯，却发现那里 <span class="trust dec">isn't any to be had.</span>`);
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
					r.push(`rough sex with you teaches ${him} that <span class="devotion inc">${his} 位置在你的胃下方。</span>`);
					if (excessSex > 0) {
						r.push(`Unfortunately for ${him}, you wanted more than ${his} body could give you; ${excessSex > 20 ? "far more than you'd like," : "every so often"} you'd find that ${he} 就是没法为你硬起来。 ${He} 知道这多半是你的荷尔蒙在作祟，但它仍然 <span class="devotion dec">stings.</span>`);
						slave.devotion -= 5;
					}
				}
			} else {
				r.push(`${He} spends the week`);
				if (slave.trust < -20) {
					r.push(`在惊恐中顺从你使用 ${his} 鸡巴。`);
					qualitySex -= 5;
				} else if (slave.devotion < -20) {
					r.push(`时而挣扎，时而又像尸体般躺着，当你 ${isMovable(V.PC) ? `ride ${his} dick` : `force ${him} to penetrate you.`}.`);
					qualitySex -= 10;
				} else if (slave.trust > 20 && slave.devotion <= 20) {
					r.push(`eagerly fucking your ${getPCPreferredHole() === 'vagina' ? "pussy" : "asshole"} 几乎不顾你的快感。`);
					qualitySex += 10;
				} else if (slave.devotion <= 20) {
					r.push(`reluctantly accepting your use of ${his} 鸡巴。`);
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`作为崇拜你的顺从者，用 ⟦0⟧ 满足你的快感 ${his} 茎身的抚弄。`);
					qualitySex += 5;
				} else if (slave.devotion <= 50 && getPCPreferredHole() === 'vagina') {
					r.push(`顺从地以传统方式侍奉你，深深地挺入你的女阴。`);
				} else if (slave.devotion <= 50) {
					r.push(`顺从地侍奉你，深深地挺入你的后庭。`);
				} else if (getPCPreferredHole() === 'vagina' && (slave.career === "a breeding bull" || (slave.fetishKnown === 1) && (slave.fetish === Fetish.PREGNANCY))) {
					r.push(`eagerly driving ${his} 鸡巴插入你的小穴，尽情享受无套操穴，并深深地射在里面。`);
					qualitySex += 30;
				} else if (getPCPreferredHole() === 'vagina') {
					r.push(`以传统方式侍奉你，温暖你的床榻，深情地挺动 ${his} shaft into your womanhood.`);
					qualitySex += 10;
				} else {
					r.push(`以传统方式侍奉你，温暖你的床榻，深情地挺动 ${his} shaft into your backdoor.`);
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
					r.push(`getting to stick ${his} 鸡巴插进你体内，同时掌控节奏 <span class="devotion dec">培养${his}自信心</span>，并且 <span class="trust inc">lessens ${his} overall fear</span> 对你。`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far too many times" : "Every so often"} you find ${him} 试图声称……来推脱伺候你 ${he}'s 'had enough', so you remind ${him} of ${his} place by grabbing ${his} ${slave.scrotum > 0 ? "balls" : "dick"} and forcing ${him} to prostrate ${himself} before you. Only once the <span class="trust dec">恐惧开始滋生</span>，因为${his} <span class="devotion inc">tarnished pride</span> do you allow ${him} to right ${himself}.`);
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
					r.push(`rape fills ${him} with <span class="devotion dec">厌恶</span> 以及 <span class="trust dec">fear.</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "每隔一段时间"} 你会发现${he}能't get it up anymore. In those cases, you toss a strap-on at ${him} so ${he} can get back to servicing you, <span class="devotion inc">undermining any pride</span> ${he} may be harboring.`);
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
					r.push(`<span class="devotion inc">habituates ${him}</span> to being your sex slave.`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "远比你希望的要多" : "Every so often"} you find that ${he} can't get it up anymore. In those cases, you toss a strap-on at ${him} so ${he} can get back to pleasing you, <span class="devotion inc">codifying</span> ${his} place as a sexual servant.`);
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
					r.push(`enjoyable sex with you draws ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "More often than you'd like," : "Every so often"} you find that ${he} can't get it up anymore. In those cases, you toss a strap-on to ${him} so ${he} can continue satisfying you. ${He} carries out ${his} role with gusto, even if ${his} body refuses.`);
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
					r.push(`${He}'完全不知道怎么正确地操弄 ${playerPronouns.girl}, making sex with ${him} awkward and unpleasant.`);
				}
				if (dickSize > 0) {
					r.push(`${His} dick absolutely stuffs your`);
				} else if (dickSize < 0) {
					r.push(`${His} dick is too small for your`);
				} else {
					r.push(`${His} dick fits nicely in your`);
				}
				if (canDoVaginal(V.PC) && getPCPreferredHole() === "vagina") {
					r.push(`小穴。`);
				} else {
					r.push(`肛门。`);
				}
				if (V.PC.prostate > 0) {
					r.push(`The feeling of ${him} 刺激你的前列腺简直妙不可言。`);
					if (PlayerAggroSperm) {
						r.push(`但随着你改造过的精子缓缓蠕动着穿过尿道，快感只会越来越强烈，期待不断累积，直到快感的堤坝轰然溃决，你几乎因这感觉而昏厥过去。`);
					}
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`Even when ${he}'s into it, you can feel ${he}'更愿意让你来做所有的活儿。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && V.PC.vagina !== -1 && V.PC.dick === 0 && slave.devotion > 20) {
					r.push(`与一位迷人的女性共度如此亲密的时光 <span class="flaw break">reconciles ${him} to serving the fairer sex.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (slave.skill.penetrative < 100 && (slave.devotion >= -20 || slave.trust > 20)) {
					r.push(`You find ${his} 操你的能力不尽人意，于是你努力去 <span class="skill inc">improve ${his} penetrative skills.</span>`);
					r.push(slaveSkillIncrease("penetrative", slave, trainingEfficiency));
				}
			}
		} else {
			r.push(`只需一个简单的命令就能迫使 ${his} dick to attention. You have the sexual energy to ${isMovable(V.PC) ? "ride" : "be penetrated by"} ${him}`);
			if (penetrativeUse >= 200) {
				r.push(`constantly.`);
			} else if (penetrativeUse >= 100) {
				r.push(`about once an hour.`);
			} else if (penetrativeUse >= 50) {
				r.push(`throughout the day.`);
			} else if (penetrativeUse >= 14) {
				r.push(`several times a day.`);
			} else if (penetrativeUse >= 7) {
				r.push(`at least once a day.`);
			} else {
				r.push(`on occasion.`);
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
				r.push(`You spend the week sucking ${his} dick after you've stimulated ${him} enough to get ${him} hard. You have the sexual energy to`);
				if (V.PC.belly >= 15000 && !nullPC) {
					r.push(`use an egg vibrator on yourself`);
				} else {
					r.push(`touch yourself`);
				}
				r.push(`while blowing ${him}`);
				if (penetrativeUse >= 200) {
					r.push(`constantly.`);
				} else if (penetrativeUse >= 100) {
					r.push(`about once an hour.`);
				} else if (penetrativeUse >= 50) {
					r.push(`throughout the day.`);
				} else if (penetrativeUse >= 14) {
					r.push(`several times a day.`);
				} else if (penetrativeUse >= 7) {
					r.push(`at least once a day.`);
				} else {
					r.push(`on occasion.`);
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
					r.push(`${excessSex > 20 ? "Quite frequently" : "Sometimes"} you find yourself playing with ${his} limp dick after sexually exhausting ${him}, 但看看你到底能榨出多少精液，依然很有趣 ${him}.`);
				}
				if (!nullPC) {
					playerNeed -= ((qualitySex * 0.7) + (excessSex * 0.4));
				} else {
					playerNeed += ((qualitySex * 0.1) + (excessSex * 0.1));
				}
				slaveNeed -= ((qualitySex * penetrativePleasure) + (excessSex * penetrativePleasure * 0.5));
			} else {
				r.push(`${He} spends the week`);
				if (slave.trust < -20) {
					r.push(`在惊恐中顺从你使用 ${his} dick as a masturbation aid.`);
					qualitySex -= 5;
				} else if (slave.devotion < -20) {
					r.push(`在你吮吸时，时而挣扎，时而像尸体般躺着 ${his} dick and`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`使用跳蛋自慰。`);
					} else {
						r.push(`touch yourself.`);
					}
					qualitySex -= 10;
				} else if (slave.trust > 20 && slave.devotion <= 20) {
					r.push(`happily facefucking you while you`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`使用跳蛋自慰。`);
					} else {
						r.push(`touch yourself.`);
					}
					qualitySex += 10;
				} else if (slave.devotion <= 20) {
					r.push(`reluctantly accepting your use of ${his} dick as a masturbation aid.`);
				} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.CUMSLUT) {
					r.push(`happy to know that <span class="devotion inc">${his} ${getWrittenTitle(slave)} has the same tastes as ${him}.</span>`);
					slave.devotion += 2;
					qualitySex += 30;
				} else if (slave.devotion <= 50) {
					r.push(`obediently letting you suck ${him} dry while you`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`使用跳蛋自慰。`);
					} else {
						r.push(`touch yourself.`);
					}
				} else {
					r.push(`以传统方式服侍您，留在您身边，深情地任由您索取`);
					if (isPCCareerInCategory("escort")) {
						if (canPenetrate(slave)) {
							r.push(`the entirety`);
						} else {
							r.push(`the head`);
						}
					} else {
						if (slave.dick < 4) {
							r.push(`all`);
						} else {
							r.push(`the head`);
						}
					}
					r.push(`of ${his} shaft into your mouth while you`);
					if (V.PC.belly >= 15000 && !nullPC) {
						r.push(`toy with an egg vibrator.`);
					} else {
						r.push(`fondle yourself.`);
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
					r.push(`${He}'s not about to turn down a free blowjob, and you have the desire to suck ${him} off`);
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
							r.push(`看着你的肚子不断膨胀，直到被填满到极限并倒流，迫使 ${him} 把剩下的全洒在你身上 ${his} load`);
						} else if (loadSize >= 5000 && V.PC.weight <= 130) {
							r.push(`看着你大口吞咽时肚子鼓胀起来 ${his} cum`);
						} else if (loadSize >= 1000 && V.PC.bellySag > Math.trunc(loadSize / 100) && V.PC.weight <= 95) {
							r.push(`看着你肚子里装满后踉跄后退 ${his} cum`);
						} else if (loadSize >= 250 && V.PC.bellySag > Math.trunc(loadSize / 100) && V.PC.weight <= 95) {
							r.push(`看到你吞咽后显摆的小肚子 ${his} load`);
						} else if (canPenetrateThroat(slave)) {
							r.push(`getting to blow ${his} load down your throat`);
						} else {
							r.push(`getting to fill your mouth with ${his} load`);
						}
					} else if (canPenetrateThroat(slave)) {
						r.push(`getting to blow ${his} load down your throat`);
					} else {
						r.push(`getting to fill your mouth with ${his} load`);
					}
					r.push(`<span class="devotion dec">建立 ${his} 自信</span> 并 <span class="trust inc">alleviates some of the threat</span> you hold over ${him} as ${his} owner.`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far too many times" : "Every so often"} you find ${him} 试图以……为借口逃避被口交 ${he}'s 'had enough', so you remind ${him} of ${his} place by grabbing ${his} hips and ${canPenetrateThroat(slave) ? `deepthroating ${him}` : `sucking ${him} off`}; 你打算榨干最后一滴 ${him}, whether ${he} likes it or not. You leave ${him} <span class="trust inc">心满意足，</span>只是略感疲惫，去 <span class="devotion inc">rethink how good ${he} actually has it.</span>`);
						slave.devotion += 2;
						slave.trust += 1;
					}
				} else if (slave.trust >= -20 && slave.devotion <= 20) {
					r.push(`尽管他对你深感厌恶，但他并没有反抗你`);
					if (penetrativeUse >= 200) {
						r.push(`constantly sucking ${his} cock`);
						slave.devotion -= 5;
						slave.trust += 15;
					} else if (penetrativeUse >= 100) {
						r.push(`when you give ${him} {his} hourly blowjob`);
						slave.devotion -= 4;
						slave.trust += 14;
					} else if (penetrativeUse >= 50) {
						r.push(`giving ${him} frequent blowjobs`);
						slave.devotion -= 3;
						slave.trust += 12;
					} else if (penetrativeUse >= 14) {
						r.push(`giving ${him} blowjobs several times a day`);
						slave.devotion -= 2;
						slave.trust += 10;
					} else if (penetrativeUse >= 7) {
						r.push(`giving ${him} at least one blowjob a day`);
						slave.devotion -= 1;
						slave.trust += 6;
					} else {
						r.push(`giving ${him} a sporadic blowjob`);
						slave.devotion -= 1;
						slave.trust += 3;
					}
					r.push(`with the promise that ${he}'ll be allowed to <span class="trust inc">unload ${his} semen ${canPenetrateThroat(slave) ? `down the throat of who` : `into the ${playerPronouns.woman}`} ${he} hates most.</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "每隔一段时间"} 你会发现${he}能'再也硬不起来了，但这并不妨碍你吸出最后一滴 ${him}. ${He} ends ${his} days <span class="trust inc">more satisfied</span> than ${he} knew ${he} could be.`);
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
					r.push(`${him} believe that <span class="trust inc">${he} is valuable</span> 对你。`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "Far more than you'd like" : "Every so often"} you find that ${he} 再也硬不起来了，但这并不妨碍你吸干最后一滴 ${him}. ${He} ends ${his} days <span class="trust inc">more satisfied</span> than ${he} knew ${he} could be.`);
						slave.trust += 2;
					}
				} else {
					r.push(`你有性精力去吮吸 ${him} off`);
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
					r.push(`enjoyable blowjobs with you brings ${him} <span class="devotion inc">与你更亲近</span>并鼓励${him}去 <span class="trust inc">trust you.</span>`);
					if (excessSex > 0) {
						r.push(`${excessSex > 20 ? "More often than you'd like," : "每隔一段时间"} 你会发现${he}能'再也硬不起来了，所以你放慢节奏，只是抚弄着 ${his} dick instead of trying to drain ${him} dry. The intimacy serves to <span class="devotion inc">strengthen ${his} bond</span> with you.`);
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
				r.push(`Sucking cock with no means to truly get yourself off leaves you hot and bothered.`);
				if (initialNeed < playerNeed) {
					r.push(`事实上，这一番折腾反倒让你比开始时更加心绪紧绷; 也许失去你的肛门处女之身并不是那么糟糕？`);
				}
			} else if (qualitySex > 0) {
				if (slave.skill.penetrative >= 100) {
					r.push(`${His} masterful skill lets ${him} 延长口交的时间，让你有更多时间享受，同时提升 ${his} enjoyment to new heights.`);
				} else if (slave.skill.penetrative > 60) {
					r.push(`${His} expert skill gives ${him} some control over when ${he} 高潮，限制了你遇到的意外次数。`);
				} else if (slave.skill.penetrative > 30) {
					r.push(`${His} skill helps you bring ${him} 带来更强烈的高潮。`);
				} else if (slave.skill.penetrative > 10) {
					r.push(`${He}'s skilled enough to make sucking ${him} off enjoyable.`);
				} else {
					r.push(`${He}'对如何正确使用一窍不通 ${his} dick and somehow makes giving ${him} head awkward.`);
				}
				if (V.PC.belly >= 15000 && !nullPC) {
					r.push(`你宁愿不必拥有 ${him} attach the vibrator to your`);
					if (V.PC.dick !== 0) {
						r.push(`dick`);
					}
					if (V.PC.vagina >= 0) {
						r.push(`clit`);
					}
					r.push(`so you can masturbate.`);
				}
				if (PlayerAggroSperm) {
					r.push(`你的基因治疗让射精所需的时间几乎是过去的两倍，但当你终于释放出积压已久的精液时，回报完全值得。`);
					if (V.PC.dick === 0) {
						tryKnockMeUp(V.PC, (.1 * penetrativeUse) - 50, 2, V.PC);
					}
				}
				if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					r.push(`Even when ${he}'沉浸其中，你能感觉到${he}'d prefer to ${canStand(slave) ? "stand" : "sit"} 在那里让你承担所有工作。`);
				}
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN && perceivedGender(V.PC) >= 0 && V.PC.dick === 0 && slave.devotion > 20) {
					r.push(`与一位迷人的女性共度如此亲密的时光 <span class="flaw break">reconciles ${him} to serving the fairer sex.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
				if (slave.skill.penetrative < 100 && (slave.devotion >= -20 || slave.trust > 20)) {
					r.push(`You find ${his} 技巧缺乏精炼，所以你努力 <span class="flaw break">improve ${his} penetrative skills.</span>`);
					r.push(slaveSkillIncrease("penetrative", slave, trainingEfficiency));
				}
			}
		} else {
			r.push(`只需一个简单的命令就能迫使 ${his} dick to attention. You have the sexual energy to suck ${him}`);
			if (penetrativeUse >= 200) {
				r.push(`constantly.`);
			} else if (penetrativeUse >= 100) {
				r.push(`about once an hour.`);
			} else if (penetrativeUse >= 50) {
				r.push(`throughout the day.`);
			} else if (penetrativeUse >= 14) {
				r.push(`several times a day.`);
			} else if (penetrativeUse >= 7) {
				r.push(`at least once a day.`);
			} else {
				r.push(`on occasion.`);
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
			r.push(`You choose to fuck ${him}`);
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
			r.push(`你持续 ${him} with you all week, using ${him} as your personal sex toy. When you're not using ${him}, ${he}`);
			if (!canStand(slave)) {
				r.push(`rests`);
			} else {
				r.push(`stands`);
			}
			r.push(`nearby, waiting silently.`);
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`你持续 ${him} around you all week, using ${him} as your personal sex toy and bedwarmer. You have the energy to fuck ${him}`);
			if (acts >= 200) {
				r.push(`constantly,`);
			} else if (acts >= 100) {
				r.push(`about once an hour,`);
			} else if (acts >= 50) {
				r.push(`throughout the day,`);
			} else if (acts >= 14) {
				r.push(`several times a day,`);
			} else if (acts >= 7) {
				r.push(`at least once a day,`);
			} else {
				r.push(`on occasion,`);
			}
			r.push(`though ${he} 对此没什么太大反应，扫了你的兴致。`);
		} else if (slave.anus === 0 && slave.vagina === 0) {
			r.push(`既然你还没决定是卖掉还是留下 ${his} virginity or ${his} tight little anus, you let ${him} please you with ${his}`);
			if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`mouth and tits.`);
			} else {
				r.push(`嘴。`);
			}
			r.push(`${He} is <span class="trust inc">duly grateful</span> you let ${him} keep ${his} innocence for another `);
			if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
				r.push(`week, though ${his}`);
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
				r.push(`to show you ${his} appreciation.`);
			}
			slave.trust += 1;
			if (excessSex > 0) {
				showExcessReport = true;
			} else {
				showExcessReport = false;
			}
		} else if (slave.vagina === 0) {
			r.push(`既然你还没决定是卖掉还是留下 ${his} virginity, you let ${him} confine ${his} efforts to ${his}`);
			if (canDoAnal(slave) && slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`anus, nipples and mouth. ${He} is <span class="trust inc">duly grateful</span> you let ${him} keep ${his} innocence for another`);
				if (showExcessReport) {
					r.push(`week, though ${his} butt, boobs and ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (canDoAnal(slave)) {
				r.push(`anus and mouth. ${He} is <span class="trust inc">duly grateful</span> you let ${him} keep ${his} innocence for another`);
				if (showExcessReport) {
					r.push(`week, though ${his} butt and ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`nipples and mouth. ${He} is <span class="trust inc">duly grateful</span> you let ${him} keep ${his} innocence for another`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`week, though ${his} boobs and ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else {
				r.push(`嘴。 ${He} is <span class="trust inc">duly grateful</span> you let ${him} keep ${his} innocence for another`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`week, though ${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} gets a little sore.`);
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
			r.push(`既然你还没决定是卖掉还是留下 ${his} tight little anus, you let ${him} confine ${his} efforts to ${his}`);
			if (canDoVaginal(slave) && slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`pussy, nipples and mouth. ${He} is <span class="trust inc">duly grateful</span> you let ${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`week, though ${his} boobs and ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (canDoVaginal(slave)) {
				r.push(`pussy and mouth. ${He} is <span class="trust inc">duly grateful</span> you let ${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`week, though ${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} gets a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else if (slave.nipples === NippleShape.FUCKABLE && (canPenetrate(V.PC) || V.PC.clit >= 3)) {
				r.push(`nipples and mouth. ${He} is <span class="trust inc">duly grateful</span> you let ${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`week, though ${his} boobs and ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} get a little sore.`);
				} else {
					r.push(`week.`);
				}
			} else {
				r.push(`嘴。 ${He} is <span class="trust inc">duly grateful</span> you let ${him} 再推迟一次被插屁股`);
				if (showExcessReport && slave.sexualQuirk !== SexualQuirk.GAGFUCK) {
					r.push(`week, though ${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`} gets a little sore.`);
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
			r.push(`你持续 ${him} around you all week, using ${him} 作为你的私人性玩具和暖床工具。`);
			if (isAmputee(slave)) {
				r.push(`Without arms and legs,`);
			} else if (!hasAnyLegs(slave)) {
				r.push(`Without legs,`);
			} else if (!hasBothLegs(slave)) {
				r.push(`With just one leg,`);
			} else if (!isQuadrupedal(slave) && hasAnyQuadrupedLegs(slave)) {
				r.push(`随着 ${his} mismatched limbs,`);
			} else if (tooFatSlave(slave)) {
				r.push(`Immobilized by ${his} own weight,`);
			} else if (!canMove(slave)) {
				r.push(`Immobilized by ${his} own swollen body,`);
			} else if (tooBigBreasts(slave)) {
				r.push(`Restricted by ${his} own tits,`);
			} else if (tooBigBelly(slave)) {
				r.push(`Restricted by ${his} own swollen orb of a midsection,`);
			} else if (tooBigBalls(slave)) {
				r.push(`Restricted by ${his} own oversized testicles,`);
			} else if (tooBigDick(slave)) {
				r.push(`Restricted by ${his} own oversized cock,`);
			} else if (tooBigButt(slave)) {
				r.push(`Restricted by ${his} own massive ass,`);
			} else {
				r.push(`随着 ${his} clipped heels,`);
			}
			r.push(`${he} is your <span class="devotion inc">helpless sexual appliance</span> and is <span class="trust inc">forced to trust you.</span>`);
			slave.trust += 4;
			slave.devotion += 4;
			if (excessSex > 0) {
				showExcessReport = true;
			}
		} else if (slave.devotion > 50) {
			r.push(`${He} devotedly accompanies you all week, keeping ${his}`);
			if (canDoAnal(slave) && canDoVaginal(slave)) {
				r.push(`mouth,`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`vagina, nipples`);
				} else {
					r.push(`vagina`);
				}
				r.push(`and asshole`);
			} else if (!canDoVaginal(slave) && canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`mouth, nipples`);
				} else {
					r.push(`mouth`);
				}
				r.push(`and`);
				if (slave.chastityVagina > 0) {
					r.push(r.pop() + ",");
					r.push(`since ${his} pussy is covered by ${his} chastity belt,`);
				}
				r.push(`asshole`);
			} else if (canDoVaginal(slave) && !canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`mouth, nipples`);
				} else {
					r.push(`mouth`);
				}
				r.push(`and vagina`);
			} else {
				r.push(`mouth`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`and nipples`);
				}
			}
			r.push(`随时可供你使用。`);
			if (canAchieveErection(slave) && !slave.chastityPenis) {
				r.push(`Every time ${his} beloved ${getWrittenTitle(slave)} fucks ${him}, ${he} gets a hard-on.`);
			} else if (slave.dick !== 0 && slave.prostate > 0 && canDoVaginal(slave)) {
				r.push(`${He} 被你使用时不硬起来 ${him}, but ${he} comes from the prostate stimulation when ${his} beloved ${getWrittenTitle(slave)} uses ${his} 小穴。`);
			} else if (slave.dick !== 0 && slave.prostate > 0 && canDoAnal(slave)) {
				r.push(`${He} 被你使用时不硬起来 ${him}, but ${he} comes from the prostate stimulation when ${his} beloved ${getWrittenTitle(slave)} uses ${his} 臀部。`);
			} else {
				r.push(`${He} comes indecently hard whenever ${his} beloved ${getWrittenTitle(slave)} uses ${his} 身体。`);
			}
			playerFuckAmountDescription(slave);
			r.push(`loving sex with you draws ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
			if (excessSex > 0) {
				showExcessReport = true;
			}
		} else if (slave.devotion > 20) {
			r.push(`每当你感到需要时，你就使用 ${his} 此刻看起来最诱人的可用孔洞，因为 ${he}'s up for anything.`);
			if (slave.dick !== 0 && canAchieveErection(slave) && !slave.chastityPenis) {
				r.push(`到本周末 ${he} gets a hard-on when you use ${him}.`);
			}
			playerFuckAmountDescription(slave);
			r.push(`enjoyable sex with you draws ${him} <span class="devotion inc">closer to you</span> and encourages ${him} to <span class="trust inc">trust you.</span>`);
			if (excessSex > 0) {
				showExcessReport = true;
			}
		} else if (slave.trust < -20) {
			r.push(`${He} is afraid of you and does ${his} best to offer you ${his}`);
			if (canDoAnal(slave) && canDoVaginal(slave)) {
				r.push(`mouth,`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`vagina, nipples`);
				} else {
					r.push(`vagina`);
				}
				r.push(`and asshole`);
			} else if (slave.vagina === -1 && canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`mouth, nipples`);
				} else {
					r.push(`mouth`);
				}
				r.push(`and asshole`);
			} else if (slave.vagina > -1 && !canDoVaginal(slave) && canDoAnal(slave)) {
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`mouth, nipples`);
				} else {
					r.push(`mouth`);
				}
				r.push(`and, since ${his} pussy is covered by ${his} chastity belt, asshole`);
			} else {
				r.push(`mouth`);
				if ((canPenetrate(V.PC) || V.PC.clit >= 3) && slave.nipples === NippleShape.FUCKABLE) {
					r.push(`and nipples`);
				}
			}
			r.push(`to save ${himself} 免于比单纯强奸更糟糕的对待。`);
			if (slave.dick !== 0 && canAchieveErection(slave) && !slave.chastityPenis) {
				r.push(`到本周末 ${he} gets a hard-on when you use ${him}.`);
			}
			if (slave.assignment === Job.CONCUBINE || slave.assignment === Job.HEADGIRL) {
				if (showExcessReport) {
					r.push(`You choose to fuck ${him}`);
				} else {
					r.push(`你有足够的性精力去肏 ${him}`);
				}
			} else if (slave.assignment === Job.MASTERSUITE) {
				if (showExcessReport) {
					r.push(`You choose to fuck ${him}`);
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
			r.push(`use <span class="devotion inc">habituates ${him}</span> to being your sex slave.`);
			if (excessSex > 0) {
				showExcessReport = true;
			} else {
				showExcessReport = false;
			}
		} else {
			r.push(`每当你感到需要时，你会抓住 ${him} and use whichever of ${his} 此刻看起来最诱人的可用孔洞。`);
			if (slave.dick !== 0 && canAchieveErection(slave)) {
				r.push(`${His} dick stays limp as you rape ${him}.`);
			}
			if (slave.assignment === Job.MASTERSUITE) {
				if (showExcessReport) {
					r.push(`You choose to fuck ${him}`);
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
			r.push(`rape fills ${him} with <span class="devotion dec">revulsion</span> and <span class="trust dec">fear.</span>`);
			showExcessReport = false;
		}

		if (showExcessReport && excessSex >= excessSexLimit) {
			if (slave.sexualFlaw !== SexualFlaw.SELFHATING && slave.sexualFlaw !== SexualFlaw.NEGLECT) {
				if (slave.devotion > 50) {
					r.push(`然而，你在性方面对……来说太过分了 ${him}, and once ${he} 被抛在脑后，激情的伪装很快 <span class="trust dec">shattered</span> by the reminder that ${his} 存在的全部意义就是满足你的肉欲 <span class="devotion dec">regardless of ${his} enjoyment.</span>`);
					slave.devotion -= 3;
					slave.trust -= 5;
				} else if (slave.devotion > 20) {
					r.push(`然而，你在性方面对 ${him}, and once ${he} falls behind, ${he} is quickly reminded that ${he} is <span class="trust dec">不过是个玩物。</span>`);
					slave.trust -= 3;
				} else if (slave.trust < -20) {
					r.push(`然而，你在性方面对 ${him}, and once ${he} falls behind, ${he} is quickly reminded that you will <span class="devotion dec">rape ${him} for your amusement</span> <span class="trust dec">无论情感后果如何。</span>`);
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
						r.push(`your dick in ${his} mouth,`);
					} else {
						r.push(`${his} mouth on your cunt,`);
					}
					r.push(`${his} <span class="skill inc">oral skill improves.</span>`);
					r.push(slaveSkillIncrease('oral', slave, trainingEfficiency));
				} else if (slave.skill.vaginal < 100 && slave.vagina > 0 && canDoVaginal(slave)) {
					r.push(`花了很多时间被操, ${his} <span class="skill inc">vaginal skill improves.</span>`);
					r.push(slaveSkillIncrease('vaginal', slave, trainingEfficiency));
				} else if (slave.skill.anal < 100 && slave.anus !== 0 && canDoAnal(slave)) {
					r.push(`花了很多时间被操屁眼, ${his} <span class="skill inc">anal skill improves.</span>`);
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
			r.push(`Expected .need delta: ${-energyPerSlave}. Actual .need delta: ${-(initialNeed - V.PC.deferredNeed - playerNeed)}.`);
			r.push(`Slave .need reduction: ${slaveNeed * globalNeedMult}.`);
			r.push(`Total acts: ${acts}. Quality Acts: ${qualitySex}. Excess acts: ${excessSex}.`);
			r.push(`Vaginal: U—${vaginalUse} UQ—${vaginalUseQuality} UE—${vaginalUseExcess} Q—${vaginalQuality} P—${vaginalPleasure}.`);
			r.push(`Anal: U—${analUse} UQ—${analUseQuality} UE—${analUseExcess} Q—${analQuality} P—${analPleasure}.`);
			r.push(`Oral: U—${oralUse} UQ—${oralUseQuality} UE—${oralUseExcess} Q—${oralQuality} P—${oralPleasure}.`);
			r.push(`Boob: U—${mammaryUse} UQ—${mammaryUseQuality} UE—${mammaryUseExcess} Q—${mammaryQuality} P—${mammaryPleasure}.`);
			r.push(`Total .need: ${V.PC.need}. Current total .need to be removed: ${-V.PC.deferredNeed + playerNeed}.`);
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
			r.push(`${He} is<span class="health dec">`);
			if (slave.health.tired > 60) {
				if (slave.health.illness === 1) {
					r.push(`feeling under the weather and`);
				} else if (slave.health.illness === 2) {
					r.push(`somewhat ill and`);
				} else if (slave.health.illness === 3) {
					r.push(`sick and`);
				} else if (slave.health.illness === 4) {
					r.push(`very sick and`);
				} else if (slave.health.illness === 5) {
					r.push(`terribly ill and`);
				}
			} else {
				if (slave.health.illness === 1) {
					r.push(`feeling under the weather,`);
				} else if (slave.health.illness === 2) {
					r.push(`somewhat ill,`);
				} else if (slave.health.illness === 3) {
					r.push(`sick,`);
				} else if (slave.health.illness === 4) {
					r.push(`very sick,`);
				} else if (slave.health.illness === 5) {
					r.push(`terribly ill,`);
				}
			}
			if (slave.health.tired > 90) {
				r.push(`exhausted,`);
			} else if (slave.health.tired > 60) {
				r.push(`fatigued,`);
			}
			if (!canFuck) {
				r.push(`</span> though the fact that ${his} 工作不太费力也有帮助。`);
			} else {
				if (slave.health.illness !== 0) {
					r.push(`</span> making ${him} rather unappealing to use.`);
				} else {
					r.push(`</span> making ${him} less enjoyable to fuck.`);
				}
			}
		}
		if (slave.health.condition < 0 && random(1, 100) > 50) {
			r.push(`Under your personal supervision, <span class="health inc">${his} health improves.</span>`);
			improveCondition(slave, 10);
		}
		if (slave.assignment === Job.MASTERSUITE) {
			if (!canFuck) {
				r.push(`You don't ask a lot of ${him} 除了好看和晚上陪你上床之外，所以 ${he} is always well rested.`);
			} else {
				r.push(`${He} 白天有充足的时间休息，从你那些耗费体力的探访中恢复过来，尽管 ${he} 有时不得不工作到深夜。`);
			}
			tired(slave);
		} else if (slave.assignment === Job.FUCKTOY) {
			if (slaveResting(slave)) {
				r.push(`${He} 缩短了为你服务的时间，以便 <span class="health inc">offset ${his} lack of rest.</span>`);
			} else if (slave.health.tired + 11 >= 90 && !willWorkToDeath(slave)) {
				r.push(`${He} attempts to`);
				if (!canFuck) {
					r.push(`refuse your requests due to ${his} exhaustion, and is <span class="trust dec">rightfully punished</span> for ${his} disobedience. When you do get ${him} 服从时，那种娱乐，如果还能称之为娱乐的话, <span class="devotion dec">lacks any effort at all,</span> making it`);
				} else {
					r.push(`rebuke your advances due to ${his} 精疲力竭，却几乎无力避免这些或由此产生的 <span class="trust dec">severe punishment.</span> It still feels like <span class="devotion dec">fucking a dead fish,</span> since it's`);
				}
				r.push(`obvious that ${he} has chosen ${his} 整体幸福安康，而非惹怒你。`);
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r.push(`${He} spends a considerable portion of ${his} shift`);
				if (!canFuck) {
					if (slave.devotion > 20) {
						r.push(`在你身边，所以即使在你的要求最为苛刻之后, ${he}'s ready for more.`);
					} else {
						r.push(`uncomfortably by your side. You don'对${him}要求不多，所以它's rather annoying that ${he} <span class="health dec">wears ${himself} out</span> over nothing.`);
					}
				} else {
					if (hasAnyLegs(slave)) {
						r.push(`off ${his} feet,`);
					} else {
						r.push(`lying down,`);
					}
					if (slave.devotion > 20) {
						r.push(`so despite ending ${his} 几天都气喘吁吁、浑身是汗, ${he} doesn't find ${himself} that tired in the morning.`);
					} else {
						r.push(`but just doesn't understand that <span class="health dec">${he}'d be less tired</span> if ${he} 只是给了你想要的东西。`);
					}
				}
			}
			tired(slave);
		}
		if (excessSex > 0) {
			if (excessSex >= excessSexLimit && slave.toyHole !== ToyHole.DICK) {
				r.push(`Oversexing ${him} <span class="health dec">leaves a lasting fatigue on ${his} body;</span>`);
				slave.health.tired += excessSex;
				r.push(`it <span class="health dec">isn't great for ${his} health,</span> either.`);
				healthDamage(slave, 1 + excessSex - excessSexLimit);
				if (slave.energy > 0) {
					r.push(`Such excessive stimulation causes <span class="libido dec">lasting damage to ${his} libido.</span>`);
					slave.energy = Math.clamp(slave.energy - (1 + excessSex - excessSexLimit), 0, 100);
				}
			} else {
				if (slave.energy <= 95) {
					r.push(`The excess sexual stimulation helps <span class="libido inc">train ${his} libido</span> to better handle you.`);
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
							r.push(`you'll miss ${his} tightness hugging your dick.`);
						}
					}
				}
				if (slave.anus < 3 && relativeDickSize(slave, V.PC, "anus") > 0) {
					if (random(1, 100) > ((110 - analUse) + (slave.anus * 10) + (slave.skill.anal / 3))) {
						r.push(`Having ${his} 括约肌被你的阴茎撑得那么开 <span class="change negative">leaves ${his} anus gaping;</span>`);
						slave.anus += 1;
						if (relativeDickSize(slave, V.PC, "anus") > 0) {
							r.push(`you're so huge that ${his} 环口仍然紧紧箍着你的阴茎。`);
						} else {
							r.push(`you'll miss how tight ${he} was.`);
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
					r.push(`${He} is completely oblivious to ${his}`);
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
					r.push(`${He} notices ${his}`);
					if (slave.cervixImplantTarget === "all") {
						r.push(`<span class="change positive">body has swollen</span>`);
					} else if (slave.cervixImplantTarget === "TnA") {
						r.push(`<span class="change positive">tits and ass have expanded</span>`);
					} else if (slave.cervixImplantTarget === "mombod") {
						r.push(`<span class="change positive">belly and breasts have swollen</span>`);
					} else if (slave.cervixImplantTarget === "bottomHeavy") {
						r.push(`<span class="change positive">butt and belly have grown</span>`);
					} else if (slave.cervixImplantTarget === "boobsImplant") {
						r.push(`<span class="change positive">boobs have grown</span>`);
					} else if (slave.cervixImplantTarget === "buttImplant") {
						r.push(`<span class="change positive">butt has grown</span>`);
					} else {
						r.push(`<span class="change positive">belly has swollen</span>`);
					}
					r.push(`after`);
				}
				r.push(`all the`);
				if (slave.cervixImplant === 1) {
					r.push(`vaginal`);
				} else if (slave.cervixImplant === 2) {
					r.push(`anal`);
				}
				r.push(`sex ${he}'s had with you.`);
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
				r.push(`${He}'是个慕男狂，极难被满足，但性爱坑允许 ${him} all the sex even ${he} could ever want.`);
				slave.need = 0;
			} else if (slave.fetishKnown) {
				switch (slave.fetish) {
					case Fetish.MASOCHIST:
						if (dickSize > 0) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(analUse + vaginalUse)} times you stuffed ${him} to ${his} limit this week.`);
							slave.need = 0;
						}
						break;
					case Fetish.SUBMISSIVE:
						if (analUse + vaginalUse > 0) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(analUse + vaginalUse)} times you really fucked ${him} this week.`);
							slave.need = 0;
						}
						break;
					case Fetish.DOM:
						if (penetrativeUse > 0) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(penetrativeUse)} times ${he} got to fuck you this week.`);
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
							r.push(`${He} got tremendous sexual satisfaction from the ${num(oralUse)} times you fucked ${his} face this week.`);
							slave.need = 0;
						}
						break;
					case Fetish.BUTTSLUT:
						if (analUse > 0) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(analUse)} times you fucked ${his} ass this week.`);
							slave.need = 0;
						}
						break;
					case Fetish.PREGNANCY:
						if (vaginalUse > 0 && slave.mpreg === 0 && canPenetrate(V.PC) && isVirile(V.PC)) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(vaginalUse)} times you creampied ${his} pussy this week.`);
							slave.need = 0;
						} else if (analUse > 0 && slave.mpreg === 1 && canPenetrate(V.PC) && isVirile(V.PC)) {
							r.push(`${He} got tremendous sexual satisfaction from the ${num(analUse)} times you creampied ${his} butt this week.`);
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
				r.push(`${He}'对你如此忠诚，任何与你的亲密接触都能带来 ${him} some sexual satisfaction.`);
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
			r.push(`Keeping your own ${relativeTerm(V.PC, slave)} as a personal ${canFuck ? `fucktoy` : `bedwarmer`} 留下相当公开的印象。`);
			multiplier += 0.01; // 1% base
			if (FutureSocieties.isActive('FSEgyptianRevivalist') || V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1) {
				multiplier += 0.04; // 5% if such behavior aligns with your societal goals
			}
		}

		if (slave.father > 0 && slave.mother !== slave.father) {
			const dad = getSlave(slave.father);
			if (dad && isFucktoy(dad)) {
				r.push(`Since you are also keeping ${his} 把父亲当作性奴，你经常把他们一起使用，这在公众中留下了相当深的印象。`);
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

		r.push(`Keeping ${him} as nothing but your personal`);
		if (!canFuck) {
			r.push(`bedwarmer and arm candy`);
		} else if (slave.toyHole === ToyHole.PUSSY) {
			r.push(`pussy toy`);
		} else if (slave.toyHole === ToyHole.ASS) {
			r.push(`anal toy`);
		} else if (slave.toyHole === ToyHole.MOUTH) {
			r.push(`oral toy`);
		} else if (slave.toyHole === ToyHole.BOOBS) {
			r.push(`pair of boobs`);
		} else if (slave.devotion <= 20) {
			r.push(`rapebait`);
		} else {
			r.push(`fucktoy`);
		}
		if (slave.prestige > 0 && slave.fuckdoll === 0) {
			r.push(`<span class="reputation inc">adds considerably to your reputation,</span> since ${he}'s prestigious.`);
		} else {
			r.push(`<span class="reputation inc">adds slightly to your reputation</span> as a prosperous citizen.`);
		}

		if (slave.fuckdoll === 0) {
			if (slave.porn.prestige > 2) {
				r.push(`让一位著名色情明星满足你的每一个欲望 <span class="reputation inc">市民们并非没有注意到这一点。</span>`);
			} else if (slave.porn.prestige > 1) {
				r.push(`拥有一名冉冉升起的色情明星来满足你的欲望 <span class="reputation inc">彰显了你的富足。</span>`);
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.relationship === -2) {
					r.push(`${His} satisfaction with ${his} place near you is obvious, <span class="reputation inc">bringing attention</span> to how completely you've broken ${him}.`);
				} else if (slave.relationship === -3 && slave.devotion > 50) {
					r.push(`${His} satisfaction with ${his} ${wife}ly duties is obvious, <span class="reputation inc">bringing attention</span> 对于你正在打造的奴隶制未来。`);
				}
			}
			if (V.arcologies[0].FSSlaveProfessionalism > 50 && slave.intelligence + slave.intelligenceImplant >= 100 && slave.skill.entertainment >= 100 && slave.skill.whoring >= 100 && slave.skill.anal >= 100 && slave.skill.oral >= 100) {
				r.push(`豢养一位理想的名妓来满足你的需求 <span class="reputation inc">就是高贵身份的典范。</span>`);
			}
			if (V.arcologies[0].FSRestart > 50 && slave.breedingMark === 1 && V.propOutcome === 1) {
				r.push(`${His} breeding mark and ${his} 作为你身边的配种玩物，其地位显而易见, <span class="reputation inc">bringing attention</span> 足见你们是多么般配的一对。`);
			}
			if (V.arcologies[0].FSRepopulationFocus > 50 && slave.bellyPreg >= 5000) {
				r.push(`${His} 身怀六甲以及作为你孕中配种者的身份显而易见, <span class="reputation inc">bringing attention</span> to a woman's ideal role in ${arcology.name}.`);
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
				r.push(`${slave.slaveName} is <span class="trust dec">absolutely disgusted at ${himself}</span> 因与儿童发生性关系并 ${he} knows ${he} has <span class="devotion dec">这只能怪你自己。</span>`);
				slave.devotion -= 5;
				slave.trust -= 5;
			} else {
				r.push(`${slave.slaveName} is <span class="trust dec">visibly uncomfortable</span> 因给儿童充当花瓶伴侣并 <span class="devotion dec">hates ${himself}</span> 因利用了这一情况。`);
				slave.devotion -= 3;
				slave.trust -= 2;
			}
		} else {
			if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
				r.push(`${slave.slaveName} <span class="trust inc">confidently enjoys</span> 作为你的⟦0⟧而在奴隶等级制度中获得的声望 ${canFuck ? `fucktoy` : `arm candy`}.`);
				slave.trust += 1;
			} else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				r.push(`${slave.slaveName} <span class="trust inc">constantly reassures ${himself}</span> that ${he} must be pretty, since you keep ${him} as ${canFuck ? `a fucktoy` : `arm candy`}.`);
				slave.trust += 1;
			}
			if (slave.behavioralQuirk === BehavioralQuirk.ADORESMEN) {
				if (V.PC.dick !== 0 && perceivedGender(V.PC) < -1) {
					r.push(`${slave.slaveName} <span class="devotion inc">adores your company,</span> 并且乐意与你共度时光，甚至 ${canFuck ? `when` : `if`} you don't have your cock in ${him}.`);
					slave.devotion += 1;
				}
			} else if (slave.behavioralQuirk === BehavioralQuirk.ADORESWOMEN) {
				if (V.PC.dick === 0 && perceivedGender(V.PC) >= 0) {
					r.push(`${slave.slaveName} <span class="devotion inc">adores your company,</span> 并且乐意与你共度时光，甚至 ${canFuck ? `when` : `if`} you aren't fucking.`);
					slave.devotion += 1;
				}
			} else if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
				r.push(`${slave.slaveName} knows being ${slave.ID === V.ConcubineID ? `at the top` : `part`} 你的后宫中是最好的爱情 ${he} can realistically expect, and does ${his} best to <span class="trust inc">be content</span> with it.`);
				slave.trust += 1;
			}
		}
		if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk !== SexualQuirk.CARING && excessSex >= excessSexLimit && random(1, 100) < excessSex - 15) {
			r.push(`Taking you into ${his} 不堪重负、毫无生气的身体开始转化为 ${slave.slaveName}'s normal sexual activities; <span class="flaw gain">${he} 对性变得冷漠。</span>`);
			slave.sexualFlaw = SexualFlaw.APATHETIC;
		}
		if (V.PC.visualAge >= 16 && canPenetrate(V.PC) && V.PC.dick > 0 && excessSex < excessSexLimit && tinyDick && canFuck) {
			if (slave.devotion.isBetween(50, 95)) {
				r.push(`${slave.slaveName} 对你竟然这么小有点失望, <span class="devotion dec">weakening ${his} regard for you.</span>`);
				slave.devotion -= 3;
			} else if (slave.devotion <= 20 && slave.trust >= -20) {
				r.push(`${slave.slaveName} 觉得你的阴茎尺寸可笑至极，那种 ${he} uses to <span class="trust inc">soften the impact</span> of you raping ${him}.`);
				slave.trust += 5;
			}
		}
		if (V.PC.visualAge > 12 || V.PC.visualAge >= V.minimumSlaveAge || acceptsUnderage(slave)) {
			if (slave.fetish === Fetish.PREGNANCY && V.PC.bellyPreg >= 1500) { // .belly
				r.push(`${slave.slaveName} <span class="devotion inc">enjoys being so close to ${his} gravid ${getWrittenTitle(slave)}.</span>`);
				slave.devotion += 1;
				if (slave.fetishKnown === 0) {
					r.push(`${He} 喜欢被指派去服侍怀孕的 ${playerPronouns.woman} 远超一个普通奴隶会做的程度; <span class="fetish gain">${he}'有恋孕癖！</span>`);
					slave.fetishKnown = 1;
				} else if (slave.fetishStrength < 95) {
					r.push(`被指派去服侍一位性欲旺盛的孕妇 ${playerPronouns.woman} <span class="fetish inc">strengthens ${his} pregnancy fetish.</span>`);
					slave.fetishStrength += 4;
				}
			} else if (fetishChange > random(0, 100) && V.PC.bellyPreg >= 1500) {
				r.push(`At first ${he} 觉得被……使用的前景 ${his} increasingly pregnant ${getWrittenTitle(slave)} 令人倒胃口，但如此靠近你怀孕的身形，反而比……更加情色 ${he} anticipated. Soon ${he} finds ${himself} 性奋与其说是因为性爱的前景，不如说更多是因为 <span class="fetish gain">有机会靠近你怀着孩子的腹部。</span>`);
				slave.fetish = Fetish.PREGNANCY;
				slave.fetishKnown = 1;
				slave.fetishStrength = 10;
			}
		} // underage fetish here
	}

	function showDebugDetails() {
		r.push(`Expected .need delta: ${-energyPerSlave}. Actual .need delta: ${-(initialNeed - V.PC.deferredNeed - playerNeed)}.`);
		r.push(`Slave .need reduction: ${slaveNeed * globalNeedMult}.`);
		r.push(`Total acts: ${acts}. Quality Acts: ${qualitySex}. Excess acts: ${excessSex}.`);
		r.push(`Vaginal: U—${vaginalUse} Q—${vaginalQuality} P—${vaginalPleasure}.`);
		r.push(`Anal: U—${analUse} Q—${analQuality} P—${analPleasure}.`);
		r.push(`Oral: U—${oralUse} Q—${oralQuality} P—${oralPleasure}.`);
		r.push(`Boob: U—${mammaryUse} Q—${mammaryQuality} P—${mammaryPleasure}.`);
		r.push(`Penetrative: U—${penetrativeUse} Q—${penetrativeQuality} P—${penetrativePleasure}.`);
		r.push(`Total .need: ${V.PC.need}. Current total .need to be removed: ${-(V.PC.deferredNeed + playerNeed)}.`);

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
