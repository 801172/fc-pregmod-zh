// cSpell:ignore Relocking

App.Events.SEBirth = class SEBirth extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	/** Custom casting: all slaves in labor are cast automatically. If no slaves are cast, casting fails and the event does not run. */
	castActors() {
		this.actors = getSlaves().filter(s => isInLabor(s)).map(s => s.ID);
		return this.actors.length > 0;
	}

	execute(node) {
		const artRenderer = V.seeImages && V.seeReportImages ? new App.Art.SlaveArtBatch(this.actors, 2, 0) : null;
		if (artRenderer) {
			node.append(artRenderer.writePreamble());
		}

		for (const slave of this.actors.map(id => getSlave(id))) {
			node.append(birth(slave, {artRenderer}));
			node.append(App.UI.sectionBreak());
		}

		return node;
	}
};

/**
 * Describes birth for a single slave, and can present options for the player to send the babies to a particular place
 * @param {FC.SlaveState} slave
 * @param {object} [obj]
 * @param {boolean} [obj.birthStorm]
 * @param {boolean} [obj.cSection]
 * @param {App.Art.SlaveArtBatch} [obj.artRenderer]
 */
globalThis.birth = function(slave, {birthStorm = false, cSection = false, artRenderer = null} = {}) {
	let fcs = App.Entity.facilities;
	const el = document.createElement("p");
	el.style.overflow = "hidden"; // Keep image from floating into the next slave.
	let p;
	let humiliation = 0;
	let suddenBirth = 1;
	let slaveDead = 0;
	let birthDamage = 0;
	const newMother = (slave.counter.laborCount === 0 && slave.counter.birthsTotal === 0);
	const beforeSize = WombGetVolume(slave);
	let diffSize;
	let numStillborn = 0;
	let babiesBeingBorn;
	let numBeingBorn;
	let compoundCondition;
	const oldDevotion = slave.devotion;
	const babies = (slave.pregType > 1) ? `babies` : `baby`;
	const children = (slave.pregType > 1) ? `children` : `child`;
	const childrenAre = (slave.pregType > 1) ? `children are` : `child is`;
	const childrenWere = (slave.pregType > 1) ? `children were` : `child was`;
	const societalElite = V.arcologies[0].FSNeoImperialistLaw2 === 1 ? "Barons" : "Societal Elite";
	const dispositionId = _.uniqueId('babyDisposition-');
	const {
		He, His,
		he, his, him, himself, wife, girl
	} = getPronouns(slave);
	const hands = (hasBothArms(slave)) ? "hands" : "hand";
	if (artRenderer) {
		App.UI.DOM.drawOneSlaveRight(el, slave, artRenderer);
	}
	el.append(titleText());
	suddenBirthCheck();
	el.append(preBirthScene());
	el.append(calcBirthDamage());
	if (!slaveDead) {
		birthCalc();
		el.append(postBirthScene());
		el.append(birthMainScene());
		if (!slaveDead) {
			el.append(postBirthReaction());
		}
		if (!(slave.assignment === Job.DAIRY && V.dairyPregSetting > 0)) { // Contract pregnancies have already been spoken for.
			el.append(destinationForBabies());
		}
		if (numStillborn) {
			el.append(deadBabiesResponse(numStillborn));
		}
		if (!slaveDead) {
			el.append(birthPostpartum());
			slave.counter.laborCount++;
		}
		el.append(birthCritical());
		if (!slaveDead && cSection && slave.broodmother === 0 && V.bellyImplants === 1) {
			el.append(implantImplant());
		}
	}

	if (slaveDead) {
		removeSlave(slave, {dead: true});
		if (V.nextLink === "Slave Interact") {
			V.nextButton = "Back to Main";
			V.nextLink = "Main";
			App.Utils.updateUserButton();
		}
	} else {
		if (cSection) {
			App.Medicine.Modification.addScar(slave, "belly", "c-section");
		}
		if (cSection || slave.scar.hasOwnProperty("belly") && slave.scar.belly["c-section"] > 0) {
			App.Events.addResponses(el, [
				new App.Events.Result("去除剖腹产疤痕。", scarring)
			]);
		}
		slave.labor = 0;
	}

	return el;

	function titleText() {
		const title = document.createElement("div");
		if (burstCheck(slave)) {
			App.UI.DOM.appendNewElement("span", title, `Alert! `, ["red", "bold"]);
			title.append(`Burst report: `);
		} else {
			title.append(`Birth report: `);
		}

		App.UI.DOM.appendNewElement("span", title, SlaveFullName(slave), "coral");
		return title;
	}

	/**
	 * early birth calcs
	 */
	function suddenBirthCheck() {
		if (isInduced(slave)) {
			suddenBirth += 20;
		}
		if (!canMove(slave)) {
			suddenBirth += 10;
		} else if (!canWalk(slave)) {
			if (slave.rules.mobility === "permissive") {
				suddenBirth += 3;
			} else {
				suddenBirth += 5;
			}
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			suddenBirth += 18;
		}
		if (slave.fetish === "humiliation") {
			suddenBirth += 1 + slave.fetishStrength / 25;
		}
		if (slave.weight > 190) {
			suddenBirth += 10;
		} else if (slave.weight > 160) {
			suddenBirth += 4;
		} else if (slave.weight > 130) {
			suddenBirth += 2;
		} else if (slave.weight > 95) {
			suddenBirth += 1;
		}
		if (slave.muscles < -95) {
			suddenBirth += 20;
		} else if (slave.muscles < -30) {
			suddenBirth += 4;
		} else if (slave.muscles < -5) {
			suddenBirth += 1;
		}
		if (slave.pregAdaptation >= 1000) {
			suddenBirth += 20; // baby's ready, giving birth right now
		} else if (slave.pregAdaptation >= 500) {
			suddenBirth += 3;
		} else if (slave.pregAdaptation >= 100) {
			suddenBirth += 1;
		}
		if (slave.geneMods.progenitor === 1) {
			suddenBirth += 20; // optimized, baby birthing machine
		}
		if (slave.health.condition < 0) {
			suddenBirth += 2;
		}
		if (slave.heels === 1) {
			suddenBirth += 3;
		}
		if (slave.boobs > 40000) {
			suddenBirth += 3;
		} else if (slave.boobs > 20000) {
			suddenBirth += 1;
		}
		if (slave.butt > 6) {
			suddenBirth += 1;
		}
		if (slave.dick >= 6) {
			suddenBirth += 1;
		}
		if (slave.balls >= 6) {
			suddenBirth += 1;
		}
		if (shoeHeelCategory(slave) > 2) {
			suddenBirth += 2;
		}
		if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			suddenBirth += slave.counter.birthsTotal;
		}
		if (slave.mpreg !== 1) {
			if (slave.vagina > 2) {
				suddenBirth += 2;
			}
			if (slave.vaginalAccessory !== "none" || slave.chastityVagina === 1) {
				suddenBirth -= 20;
			}
		}
		suddenBirth -= Math.trunc((slave.intelligence + slave.intelligenceImplant) / 10);
	}

	function preBirthScene() {
		const el = new DocumentFragment();
		const r = [];
		if (birthStorm) {
			r.push(`远程手术允许通过常规手段移除妊娠发生器，注射催产并由此分娩出子宫内的内容物。`);
		} else if (cSection) {
			r.push(`${slave.slaveName} is sedated so ${his} ${children} can be extracted.`);
		} else if (burstCheck(slave)) {
			r.push(`${slave.slaveName}'s紧绷的子宫支撑不住而破裂，带走了 ${his} life.`);
		} else if (slave.fuckdoll === 0) {
			if (slave.broodmother === 0 || slave.broodmotherCountDown === 1) {
				if (slave.assignment !== Job.DAIRY) {
					if (V.universalRulesCSec !== 1 && (slave.mpreg !== 0 || slave.vagina >= 0)) {
						if (hasAnyLegs(slave)) { // legless slaves are always carried in time
							if ((random(1, 20) > suddenBirth) || (V.universalRulesBirthing === 1)) {
								// did she make it to her birthing area?
								r.push(`Feeling childbirth approaching,`);
								if (!canWalk(slave)) {
									r.push(`${slave.slaveName} is helped`);
								} else {
									r.push(`${slave.slaveName} makes ${his} way`);
								}
								r.push(`to ${his} prepared birthing area.`);
							}
						} else { // made it to birthing area
							r.push(`With childbirth approaching, ${slave.slaveName} is carried to ${his} prepared birthing area.`);
						}
					}
				} else {
					if (V.dairyRestraintsSetting > 1 && slave.career === "a bioreactor") {
						r.push(`随着 ${slave.slaveName}'s羊水破了，一个机械篮被伸到下方 ${his} laboring`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`cunt.`);
						}
					} else if (V.dairyRestraintsSetting > 1) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`随着 ${slave.slaveName}'s羊水破了，一个机械篮被伸到下方 ${his} laboring`);
							if (slave.mpreg === 1) {
								r.push(`臀部。`);
							} else {
								r.push(`cunt.`);
							}
						} else {
							r.push(`随着 ${slave.slaveName}'s羊水破了，一个机械篮被伸到下方 ${his} laboring`);
							if (slave.mpreg === 1) {
								r.push(`臀部。`);
							} else {
								r.push(`cunt.`);
							}
							r.push(`${He} struggles in ${his} 束缚中，试图挣脱以便分娩 ${his} coming child, but ${his} efforts are pointless.`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`Soon ${he} 在被束缚的状态下分娩到等待的容纳器中，同时因强烈的性高潮而抽搐。`);
							} else {
								r.push(`${He} 被迫在束缚下分娩到等待的容纳器中。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While getting milked, ${slave.slaveName}'羊水破了。`);
						} else if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`While getting milked, ${slave.slaveName}'的羊水破了，这是她焦急等待的时刻${(slave.counter.birthsTotal > 0) ? `, 不管之前发生过多少次` : ``}.`);
						} else {
							r.push(`While getting milked, ${slave.slaveName}'s water breaks,`);
							if (V.dairyPregSetting > 0) {
								r.push(`this is a regular occurrence to ${him} now so`);
							} else {
								r.push(`but`);
							}
							r.push(`${he} continues enjoying ${his} milking.`);
						}
					}
				}
			} else {
				if (!hasAnyLegs(slave)) {
					r.push(`With childbirth approaching, ${slave.slaveName} is carried to ${his} prepared birthing area.`);
				}
			}
		} else if (slave.fuckdoll !== 0) {
			if (V.universalRulesCSec === 1 || (slave.mpreg === 0 && slave.vagina < 0)) {
				cSection = true;
				r.push(`${slave.slaveName}'的服装系统提示已准备好分娩; 它被带到远程手术室，进行 ${children} 取出并进行清理。`);
			} else if (V.universalRulesBirthing === 1) {
				r.push(`${slave.slaveName}'s suit's systems alert that it is ready to give birth. It is taken to the remote surgery to have its ${children} 取出并进行清理。`);
			} else if (birthDamage > 10) {
				cSection = true;
				r.push(`${slave.slaveName}'s suit's systems alert that it is ready to give birth. Since it fails to qualify as a birthing model, it is quickly taken to the remote surgery to have its ${children} 取出并进行清理。`);
			} else {
				r.push(`${slave.slaveName}'s suit's systems alert you that it is ready to give birth. You carefully pose it as it labors on bringing its ${children} 带到世上，然后你靠坐着享受，因为它的`);
				if (slave.pregType > 1) {
					r.push(`first`);
				}
				r.push(`baby starts to crown. Once both it and yourself are finished, you send its offspring off and it to the autosurgery for cleaning.`);
			}
			r.push(`它几乎不明白发生了什么，将来它体内再怀上一个孩子时，它也不会察觉。`);
		}

		App.Events.addNode(el, r);
		return el;
	}

	function birthCalc() {
		slave.pregControl = "none";

		if (slave.broodmother > 0) {
			babiesBeingBorn = WombBirth(slave, 37); // broodmothers - give birth for all 37+ week fetuses.
		} else if (slave.prematureBirth === 1) {
			babiesBeingBorn = WombBirth(slave, slave.pregData.minLiveBirth / 1.5); // around 22 weeks for human
		} else {
			babiesBeingBorn = WombBirth(slave, slave.pregData.minLiveBirth); // Normal human pregnancy - 32 week is minimal gestation time for live birth.
		}
		numBeingBorn = babiesBeingBorn.length; // just to improve speed and usability here.
		slave.counter.births += numBeingBorn;
		slave.counter.birthsTotal += numBeingBorn;
		V.birthsTotal += numBeingBorn;
		for (const baby of babiesBeingBorn) {
			if (baby.fatherID === SID.PC) {
				V.PC.counter.slavesFathered++;
				slave.counter.PCChildrenBeared++;
			} else if (baby.fatherID > 0) {
				const babyDaddy = findFather(baby.fatherID);
				if (babyDaddy) {
					babyDaddy.counter.slavesFathered++;
				}
			}
		}
		// Here support for partial birth cases but if slaves still NOT have broodmother implant. Right now remaining babies will be lost, need to add research option for selective births. It should control labor and stop it after ready to birth babies out. Should be Repopulation FS research before broodmothers (their implant obviously have it as a part of functional). */
		if (slave.broodmother === 0 && slave.prematureBirth === 1 && V.surgeryUpgrade !== 1) {
			numStillborn = slave.womb.length;
			WombFlush(slave);
		}
		diffSize = beforeSize / (1 + WombGetVolume(slave)); // 1 used to avoid divide by zero error.
	}

	function birthMainScene() {
		const el = new DocumentFragment();
		let r = [];
		/* -------- cow birth variant ---------------------------------------------------------------------*/
		/*
		diffSize used for check result of partial birth size changes - if it = 2 then womb lost half of it's original size after partial birth, if it = 1 - no size lost. (We get this value as result of dividing of original womb size by after birth size)
		This descriptions can be expanded with more outcomes later. But it's not practical to check values above 5-10 - it become too affected by actual value of womb size.
		*/
		if (slave.assignment === Job.DAIRY && V.dairyPregSetting > 0) {
			r.push(`As a human cow, ${he}`);

			if (burstCheck(slave)) {
				r.push(App.UI.DOM.makeElement("span", `gave birth`, "orange"));
				r.push(App.UI.DOM.makeElement("span", `in the worst possible way`, ["health", "dec"]));
				slaveDead = 1;
			} else {
				r.push(App.UI.DOM.makeElement("span", `gave birth`, "orange"));
				if (slave.prematureBirth === 1) {
					r.push(App.UI.DOM.makeElement("span", `prematurely`, ["health", "dec"]));
				}
				if (diffSize < 1.15) {
					r.push(`but ${his} 过度充盈的子宫几乎不会损失任何大小。 ${His} body gave life`);
				} else if (diffSize < 1.3) {
					r.push(`but ${his} 腹部几乎没有缩小。 ${His} body gave life`);
				}
			}

			if (numBeingBorn < 1) {
				r.push(`化为乌有，因为那是死胎。`); // TODO: syntax wise this has problems. Will likely need to be reworked.
			} else if (numBeingBorn === 1) {
				r.push(`to a single calf.`);
			} else if (numBeingBorn >= 40) {
				r.push(`to a massive brood of ${numBeingBorn} calves.`);
			} else if (numBeingBorn >= 20) {
				r.push(`to a brood of ${numBeingBorn} calves.`);
			} else if (numBeingBorn >= 10) {
				r.push(`to a squirming pile of ${numBeingBorn} calves.`);
			} else {
				r.push(`to calf ${pregNumberName(numBeingBorn, 2)}.`);
			}
			if (numStillborn > 0 && numBeingBorn > 0) {
				r.push(`An additional ${numStillborn}`);
				if (numStillborn === 1) {
					r.push(`was`);
				} else {
					r.push(`were`);
				}
				r.push(`unfortunately stillborn.`);
			}
		} else {
			/* ---------- normal birth variant. -------------------------------------------------------------*/
			const fathers = [];
			for (const baby of babiesBeingBorn) {
				if (baby.fatherID === SID.GENERIC) {
					fathers.push("an unknown father");
				} else if (baby.fatherID === SID.PC) {
					if (V.PC.dick !== 0) {
						fathers.push("your magnificent dick");
					} else {
						fathers.push("your powerful sperm");
					}
				} else if (baby.fatherID === SID.CITIZEN) {
					fathers.push("your arcology's eager citizens");
				} else if (baby.fatherID === SID.FORMERMASTER) {
					fathers.push("your former Master's potent seed");
				} else if (baby.fatherID === SID.ARCOWNER) {
					fathers.push("another arcology owner");
				} else if (baby.fatherID === SID.CLIENT) {
					fathers.push("one of your clientele");
				} else if (baby.fatherID === SID.ELITE) {
					fathers.push(`the ${societalElite}`);
				} else if (baby.fatherID === SID.LAB) {
					fathers.push("your own design");
				} else if (baby.fatherID === SID.ANIMAL) {
					fathers.push("one of your animals");
				} else if (baby.fatherID === SID.FUTA) {
					fathers.push("a Futanari Sister");
				} else if (baby.fatherID === SID.RAPIST) {
					fathers.push("a rapist");
				} else {
					const babyDaddy = findFather(baby.fatherID);
					if (babyDaddy) {
						if (babyDaddy.ID === slave.ID) {
							fathers.push(`${his} own sperm`);
						} else if (babyDaddy.dick === 0) {
							fathers.push(`${babyDaddy.slaveName}'s potent seed`);
						} else {
							fathers.push(`${babyDaddy.slaveName}'s virile cock and balls`);
						}
					} else {
						fathers.push("an unknown father");
					}
				}
			}
			const fathersReduced = removeDuplicates(fathers);

			if (burstCheck(slave)) {
				r.push(`${He}`);
				r.push(App.UI.DOM.makeElement("span", `gave birth`, "orange"));
				r.push(App.UI.DOM.makeElement("span", `in the worst possible way`, ["health", "dec"]));
				r.push(`to`);
				slaveDead = 1;
			} else if (cSection) {
				r.push(`${He} was given`);
				if (birthDamage > 5) {
					r.push(App.UI.DOM.makeElement("span", `a cesarean section`, "orange"));
					r.push(`due to health concerns.`);
				} else {
					r.push(App.UI.DOM.makeElement("span", `a cesarean section.`, "orange"));
				}
				App.Events.addNode(el, r, "p"); // New paragraph
				r = [];
				r.push(`From ${his} womb,`);
			} else {
				r.push(`${He}`);
				r.push(App.UI.DOM.makeElement("span", `gave birth`, "orange"));
				if (slave.prematureBirth === 1) {
					r.push(App.UI.DOM.makeElement("span", `prematurely`, ["health", "dec"]));
				}

				if (diffSize < 1.15) {
					r.push(`but ${his} 腹部几乎没有缩小。 ${His} body gave life to`);
				} else if (diffSize < 1.3) {
					r.push(`but ${his} 过度充盈的子宫几乎不会损失任何大小。 ${His} body gave life to`);
				} else {
					r.push(`to`);
				}
			}
			if (numBeingBorn < 1) {
				r.push(`没有变化，因为那是死胎。`);
			} else if (numBeingBorn === 1) {
				r.push(`a single baby,`);
			} else if (numBeingBorn >= 40) {
				r.push(`a massive brood of ${numBeingBorn} babies,`);
			} else if (numBeingBorn >= 20) {
				r.push(`a brood of ${numBeingBorn} babies,`);
			} else if (numBeingBorn >= 10) {
				r.push(`a squirming pile of ${numBeingBorn} babies,`);
			} else {
				r.push(`${pregNumberName(numBeingBorn, 2)},`);
			}
			if (numBeingBorn > 0) {
				r.push(`created by ${toSentence(fathersReduced)}${(cSection) ? ', entered the world' : ''}.`);
			}
			if (numStillborn > 0 && numBeingBorn > 0) {
				r.push(`An additional ${numStillborn}`);
				if (numStillborn === 1) {
					r.push(`was`);
				} else {
					r.push(`were`);
				}
				r.push(`unfortunately stillborn.`);
			}
			if (cSection && slave.wombImplant === "restraint") {
				r.push(`The uterine support mesh built into ${his} womb was irreversibly damaged and had to be carefully extracted. Such an invasive surgery carried`);
				r.push(App.UI.DOM.makeElement("span", `major health complications.`, ["health", "dec"]));
				slave.wombImplant = "none";
				healthDamage(slave, 30);
			}
		}
		App.Events.addNode(el, r, "p");

		/* 宗教 mod：三族的分娩叙述不同（数值完全不动） */
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.birthLine === "function") {
			const religionBirth = App.Religion.birthLine(slave, cSection);
			if (religionBirth) {
				App.Events.addNode(el, [religionBirth], "p");
			}
		}
		return el;
	}

	function calcBirthDamage() {
		/* I think all this reactions should be showed only if no c'section used too. Setting it up for just in case: */
		p = document.createElement("p");
		if (!cSection && slave.assignment !== Job.DAIRY) { // if not desired, this check can be easily removed or deactivated with condition set to true.
			let hasDamage;
			let r = [];
			if (newMother) {
				r.push([
					`${His} inexperience`,
					App.UI.DOM.makeElement("span", `复杂的 ${his} 初次分娩。`, ["health", "dec"])
				]);
				compoundCondition = 1;
				birthDamage += 2;
			}
			if (slave.mpreg === 1) {
				if (slave.anus < 2) {
					r.push([
						`${His} tight ass`,
						App.UI.DOM.makeElement("span", `hindered ${his} ${(numBeingBorn > 1) ? `babies` : `baby's`} birth.`, ["health", "dec"])
					]);
					birthDamage += 3;
				}
			} else {
				if (slave.vagina < 2) {
					r.push([
						`${His} tight vagina`,
						App.UI.DOM.makeElement("span", `hindered ${his} ${(numBeingBorn > 1) ? `babies` : `baby's`} birth.`, ["health", "dec"])
					]);
					birthDamage += 3;
				}
				if (slave.vaginaLube === 0) {
					r.push([
						`${His} 干燥的阴道让推出 ${his} ${children} 变得困难。`,
						App.UI.DOM.makeElement("span", `painful.`, ["health", "dec"])
					]);
					birthDamage += 1;
				}
			}
			if (slave.hips < 0 && slave.geneMods.progenitor !== 1) {
				r.push([
					`${His}狭窄的骨盆使分娩`,
					App.UI.DOM.makeElement("span", `troublesome.`, ["health", "dec"])
				]);
				birthDamage += (2 - slave.hips);
			}
			if (slave.weight < -95) {
				r.push([
					`${His} 非常瘦削的身体`,
					App.UI.DOM.makeElement("span", `几乎无法生下 ${his} ${children}。`, ["health", "dec"])
				]);
				birthDamage += 7;
				compoundCondition = 1;
			} else if (slave.weight <= -30) {
				r.push([
					`${His} 瘦削的身体曾`,
					App.UI.DOM.makeElement("span", `不适合${his}分娩。`, ["health", "dec"])
				]);
				birthDamage += 5;
			}
			if (slave.health.condition < -20) {
				r.push([
					`${His}的健康状况不佳，使劳作`,
					App.UI.DOM.makeElement("span", `exhausting.`, ["health", "dec"])
				]);
				compoundCondition = 1;
				birthDamage += (4 - (slave.health.condition / 10));
			}
			if (slave.health.illness >= 3) {
				r.push([
					`${His} ongoing illness`,
					App.UI.DOM.makeElement("span", `已经消耗了${his}的大部分体力。`, ["health", "dec"])
				]);
				birthDamage += slave.health.illness;
				compoundCondition = 1;
			}
			if (slave.physicalAge < 6) {
				r.push([
					`${His} 非常年轻的身体曾是`,
					App.UI.DOM.makeElement("span", `并非为能够分娩婴儿而设计。`, ["health", "dec"])
				]);
				birthDamage += 5;
				compoundCondition = 1;
			} else if (slave.physicalAge < 9) {
				r.push([
					`${His} 年轻的身体曾`,
					App.UI.DOM.makeElement("span", `a lot of trouble`, ["health", "dec"]),
					`birthing ${his} ${babies}.`
				]);
				birthDamage += 3;
				compoundCondition = 1;
			} else if (slave.physicalAge < 13) {
				r.push([
					`${His} 年轻的身体曾`,
					App.UI.DOM.makeElement("span", `trouble birthing`, ["health", "dec"]),
					`${his} ${babies}.`
				]);
				birthDamage += 1;
				compoundCondition = 1;
			} else if (slave.physicalAge >= 100) {
				r.push([
					`${His} 非常年老的身体曾是`,
					App.UI.DOM.makeElement("span", `再也无法分娩婴儿了。`, ["health", "dec"])
				]);
				birthDamage += 5;
				compoundCondition = 1;
			} else if (slave.physicalAge >= 85) {
				r.push([
					`${His} old body had`,
					App.UI.DOM.makeElement("span", `a lot of trouble`, ["health", "dec"]),
					`birthing ${his} ${babies}.`
				]);
				birthDamage += 3;
				compoundCondition = 1;
			} else if (slave.physicalAge >= 70) {
				r.push([
					`${His} old body had`,
					App.UI.DOM.makeElement("span", `trouble birthing`, ["health", "dec"]),
					`${his} ${babies}.`
				]);
				birthDamage += 1;
				compoundCondition = 1;
			}
			if (slave.health.tired > 80) {
				r.push([
					`${He} 一开始就筋疲力尽；${he}`,
					App.UI.DOM.makeElement("span", `完全没有力气推。`, ["health", "dec"])
				]);
				birthDamage += 20;
				compoundCondition = 1;
			} else if (slave.health.tired > 50) {
				r.push([
					`${He} 太累了，${he}`,
					App.UI.DOM.makeElement("span", `缺乏力气来有效地推挤。`, ["health", "dec"])
				]);
				birthDamage += 2;
				compoundCondition = 1;
			}
			if (slave.muscles < -95) {
				r.push([
					`${He} 试了又试，但 ${his} 虚弱的身体`,
					App.UI.DOM.makeElement("span", `无法将 ${his} ${children} 推出来。`, ["health", "dec"])
				]);
				birthDamage += 30;
				compoundCondition = 1;
			} else if (slave.muscles < -30) {
				r.push([
					`${His} 非常虚弱的身体`,
					App.UI.DOM.makeElement("span", `勉强推开`, ["health", "dec"]),
					`out ${his} ${children}.`
				]);
				birthDamage += 4;
				compoundCondition = 1;
			} else if (slave.muscles < -5) {
				r.push([
					`${His} weak body`,
					App.UI.DOM.makeElement("span", `struggled to push`, ["health", "dec"]),
					`out ${his} ${children}.`
				]);
				birthDamage += 2;
			}

			if (slave.preg > slave.pregData.normalBirth * 1.25) { // better get her a c-sec
				r.push([
					`${His} ${children}有额外的时间生长`,
					App.UI.DOM.makeElement("span", `greatly complicating childbirth.`, ["health", "dec"])
				]);
				if (slave.preg >= slave.pregData.normalBirth * 1.5) {
					if (slave.physicalAge < 6) {
						birthDamage += 50;
					} else if (slave.physicalAge < 9) {
						birthDamage += 30;
					} else if (slave.physicalAge < 13) {
						birthDamage += 20;
					}
					if (slave.hips < 0) {
						birthDamage += (20 - slave.hips);
					}
				} else if (slave.preg > slave.pregData.normalBirth * 1.25) {
					if (slave.physicalAge < 6) {
						birthDamage += 10;
					} else if (slave.physicalAge < 9) {
						birthDamage += 6;
					} else {
						birthDamage += 2;
					}
					if (slave.hips < 0) {
						birthDamage += (2 - slave.hips);
					}
				}
				compoundCondition = 1;
			}
			if (slave.wombImplant === "restraint") {
				r.push([
					`${His} support implant`,
					App.UI.DOM.makeElement("span", `weakens ${his} contractions`, ["health", "dec"]),
					`并抑制了${his}子宫的生育能力。`
				]);
				birthDamage += 2;
			}
			if (r.length > 0) {
				hasDamage = true;
			}

			for (const malus of r) {
				App.Events.addNode(p, malus, "div");
			}

			// Bonuses
			r = [];
			if (slave.mpreg === 1) {
				if (slave.anus >= 2) {
					r.push([
						`${His}`,
						App.UI.DOM.makeElement("span", `loose ass`, ["health", "inc"]),
						`让 ${his} 分娩 ${children} 更容易。`
					]);
				}
				birthDamage -= slave.anus;
			} else {
				if (slave.vagina >= 2) {
					r.push([
						`${His}`,
						App.UI.DOM.makeElement("span", `loose vagina`, ["health", "inc"]),
						`让 ${his} 分娩 ${children} 更容易。`
					]);
					birthDamage -= slave.vagina;
				}
				if (slave.vaginaLube > 0) {
					r.push([
						`${His}`,
						App.UI.DOM.makeElement("span", `moist vagina`, ["health", "inc"]),
						`加速了${his} ${children}的出生。`
					]);
					birthDamage -= slave.vaginaLube;
				}
			}

			if (!newMother) {
				r.push([
					`${He} has`,
					App.UI.DOM.makeElement("span", `given birth before,`, ["health", "inc"]),
					`好让${he}确切知道该怎么做。`
				]);
				birthDamage -= 3;
			}

			if (slave.hips > 0) {
				r.push([
					`${His} `,
					App.UI.DOM.makeElement("span", `wide hips`, ["health", "inc"]),
					`greatly aided childbirth.`
				]);
				birthDamage -= slave.hips;
			}

			if (slave.pregAdaptation >= 1000) {
				r.push([
					`${His} body has`,
					App.UI.DOM.makeElement("span", `完全适应了怀孕；`, ["health", "inc"]),
					`到了分娩的时候，那个孩子会很快生出来。`
				]);
				birthDamage -= 10;
			} else if (slave.pregAdaptation >= 500) {
				r.push([
					`${His} body is`,
					App.UI.DOM.makeElement("span", `高度适应了生育生活`, ["health", "inc"]),
					`而分娩在其中占了不小的部分。`
				]);
				birthDamage -= 3;
			} else if (slave.pregAdaptation >= 100) {
				r.push([
					`${His} body has`,
					App.UI.DOM.makeElement("span", `变得相当擅长生育孩子，`, ["health", "inc"]),
					`birth included.`
				]);
				birthDamage -= 1;
			}

			if (slave.geneMods.progenitor === 1) {
				r.push([
					`${He} was`,
					App.UI.DOM.makeElement("span", `经过基因改造，生育能力更优越；`, ["health", "inc"]),
					`${his}的身体把${his} ${children}轻易地顶了出来，仿佛不费吹灰之力。`
				]);
				birthDamage -= 200;
			}

			if (slave.curatives > 0) {
				r.push([
					`${His} `,
					App.UI.DOM.makeElement("span", `curatives`, ["health", "inc"]),
					`helped protect ${him}.`
				]);
				birthDamage -= 3;
			}

			if (App.Data.Careers.Leader.nurse.includes(slave.career) && slave.fetish !== Fetish.MINDBROKEN && slave.muscles >= -95) {
				r.push([
					`Thanks to ${his}`,
					App.UI.DOM.makeElement("span", `previous career,`, ["health", "inc"]),
					`childbirth went smoothly.`
				]);
				birthDamage = 0;
			} else if (slave.intelligenceImplant >= 15) {
				r.push([
					`${He} was`,
					App.UI.DOM.makeElement("span", `被教导如何处理分娩`, ["health", "inc"]),
					`in class.`
				]);
				birthDamage -= 2;
			}

			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				if (V.geneticMappingUpgrade > 0) {
					r.push([
						`${His} 极度敏感的子宫使分娩`,
						App.UI.DOM.makeElement("span", `一次非常愉快的经历，`, ["health", "inc"]),
						`分散对疼痛的注意。`
					]);
				} else {
					r.push([
						`${He} 在分娩过程中奇怪地多次达到高潮，`,
						App.UI.DOM.makeElement("span", `让${his}分散对疼痛的注意力。`, ["health", "inc"])
					]);
				}
				birthDamage -= 5;
			}

			if (hasDamage && r.length > 0) {
				App.UI.DOM.appendNewElement("div", p, `然而:`);
			}

			for (const boost of r) {
				App.Events.addNode(p, boost, "div");
			}
		}
		return p;
	}

	function postBirthScene() {
		const el = new DocumentFragment();
		const r = [];
		if (birthStorm) {
			if (slave.broodmother === 2) {
				r.push(`${slave.slaveName}那异常肿胀的腹部在注射药物后片刻便开始颤抖蠕动，${his}的羊水尽数破裂。${He}张开${his}`);
				if (hasBothLegs(slave)) {
					r.push(`双腿分在${his}抽搐的庞大身躯两侧`);
				} else if (!hasAnyLegs(slave)) {
					r.push(`stumps`);
				} else {
					r.push(`腿和${his}的残肢`);
				}
				r.push(`张开得和 ${he} 能张开的一样大，发出一声响亮的呻吟。${His} 的阴道唇张开，随着 ${his} 的族群中第一个婴儿的出生，接着是另一个，再一个。数小时的持续`);
			} else if (slave.broodmother === 1) {
				r.push(`${slave.slaveName}巨大的肚子颤抖着缩小，${his}的羊水同时全部破裂。${He}张开${his}。`);
				if (hasBothLegs(slave)) {
					r.push(`legs`);
				} else if (!hasAnyLegs(slave)) {
					r.push(`stumps`);
				} else {
					r.push(`leg and stump`);
				}
				r.push(`宽广的身躯发出一声响亮的呻吟。${His}的阴道唇张开，第一个${his}族群的幼崽诞生了，不久之后又诞生了另一个。一个小时的持续`);
			} else {
				r.push(`${slave.slaveName}巨大的肚子颤抖着缩小，${his}的羊水同时全部破裂。${He}张开${his}。`);
				if (hasBothLegs(slave)) {
					r.push(`legs`);
				} else if (!hasAnyLegs(slave)) {
					r.push(`stumps`);
				} else {
					r.push(`leg and stump`);
				}
				r.push(`张开得很宽，伴随着一声响亮的呻吟。 ${His} 的阴道唇分开， ${his} 的分娩开始。经过一小时的激烈`);
			}

			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`分娩时，${he} 对 ${his} 身体的变化不怎么感兴趣。`);
			} else if (slave.sexualFlaw === "breeder") {
				r.push(`分娩，以及意识到你正在夺走${his}理想的身体、${his}完美的存在、${his}心智`);
				r.push(
					App.UI.DOM.makeElement("span", `fundamentally breaks.`)
				);
				applyMindbroken(slave);
			} else if (slave.fetish === "pregnancy" && S.Nurse) {
				r.push(`不断怀孕和达到高潮，${slave.slaveName}的理智早就崩溃了。然而，${S.Nurse.slaveName}有先见之明，在目睹${his}持续不断的高潮后，及时给${him}注射了镇静剂。${He}醒来时，发现${his}的肚子已经瘪了，不再塞满了生命。${He}是`);
				r.push(
					App.UI.DOM.makeElement("span", `disappointed`, "mediumorchid")
				);
				r.push(`你会禁止${him}享受这种乐趣，但`);
				r.push(
					App.UI.DOM.makeElement("span", `understands`, "mediumaquamarine")
				);
				r.push(`why it was done.`);
				slave.trust += 5;
				slave.devotion -= 5;
			} else if (slave.fetish === "pregnancy") {
				if (slave.broodmother === 2) {
					r.push(`每次分娩和达到高潮时，${slave.slaveName}的脑海里`);
					r.push(App.UI.DOM.makeElement("span", `fundamentally broken.`, "red"));
					r.push(`长时间的持续愉悦已经摧毁了 ${him} 身上除了感受愉悦的部分以外的所有东西。最后一次推动后，繁殖装置从 ${his} 的子宫中被推出，而 ${his} 的意识最后一点火花也被熄灭了。`);
					applyMindbroken(slave);
				} else if (slave.broodmother === 1) {
					r.push(`每次生育和达到高潮，${slave.slaveName}就变得颤抖、过度刺激。当${he}恢复到${his}的意识时，`);
					r.push(App.UI.DOM.makeElement("span", `${he}只能表达${he}有多想再来一次。`, "hotpink"));
					slave.devotion += 4;
				} else {
					r.push(`不断生育和达到高潮，${slave.slaveName}已经变成了一堆颤抖、过度刺激的堆。当${he}恢复到${his}的意识时，`);
					r.push(App.UI.DOM.makeElement("span", `${he}只能表达${he}有多想再来一次。`, "hotpink"));
					slave.devotion += 3;
				}
			} else if (slave.devotion <= 20) {
				r.push(`birthing,`);
				r.push(App.UI.DOM.makeElement("span", `${he} 恨你如此毁掉了 ${his} 的身体。`, "mediumorchid"));
				r.push(`${He} is`);
				r.push(App.UI.DOM.makeElement("span", `畏惧你的力量`, "gold"));
				r.push(`over ${his} 身体。`);
				slave.trust -= 40;
				slave.devotion -= 50;
			} else if (slave.devotion <= 50) {
				r.push(`分娩时，${he} 麻木地顺从。${He} 已被奴隶生活彻底磨服，以至于连这也既不令人意外，也不令人动容。${He} 是`);
				r.push(App.UI.DOM.makeElement("span", `畏惧你的力量`, "gold"));
				r.push(`over ${his} 身体。`);
				slave.trust -= 40;
			} else {
				r.push(`birthing, ${he} is`);
				r.push(App.UI.DOM.makeElement("span", `对这一突兀的转变感到满意`, "hotpink"));
				r.push(`因为${he}如此关注你的意愿。${He}也期待着${he}现在能更好地被强奸，因为巨大的肚子不再妨碍。`);
				slave.devotion += 4;
			}

			if (slave.birthsTat > -1) {
				slave.birthsTat++;
				r.push(`孩子的临时纹身已被${his} ${ordinalSuffix(slave.birthsTat)}永久婴儿纹身取代。`);
				cashX(forceNeg(V.modCost), "slaveMod", slave);
			}

			if (slave.broodmother === 2) {
				slave.preg = -3;
				if (slave.vagina < 6) {
					slave.vagina = 10;
				}
				healthDamage(slave, 80);
			} else {
				slave.preg = 0;
				if (rulesDemandContraceptives(slave, V.defaultRules)) {
					slave.contraceptives = 1;
				}
				// I think, it'如果她只是1型母体，让她的生殖系统损坏到无法修复是不合逻辑的。在这种情况下，她只能生出大约5-10个完全发育的婴儿，其他的会逐渐变小。它's should be even smaller stress to body then for "normal" hyperpregnant with 15-20+ children - they have to birth them all at full size.
				if (V.seeStretching === 1 && slave.vagina < 6) {
					slave.vagina = 6;
				}
				healthDamage(slave, 30);
			}
		} else if (cSection) {
			if (slave.pregSource === SID.PC) {
				if (slave.devotion <= 20 && slave.weekAcquired > 0) {
					r.push(`${He}`);
					r.push(App.UI.DOM.makeElement("span", `despises`, "mediumorchid"));
					r.push(`你利用${his}的身体为你生儿育女。`);
					slave.devotion -= 10;
				} else if (slave.devotion > 50) {
					r.push(`${He}'s`);
					r.push(App.UI.DOM.makeElement("span", `so proud`, "hotpink"));
					r.push(`成功为你怀过孩子。`);
					slave.devotion += 3;
				}
			}
			if (slave.fetish === "pregnancy") {
				r.push(`${He}有点失望${he}没能分娩，但迫不及待想再次怀孕。`);
			} else if (slave.devotion > 50) {
				r.push(`${He} is`);
				r.push(App.UI.DOM.makeElement("span", `对这一突兀的转变感到满意，`, "hotpink"));
				r.push(`自从 ${he} 如此关注你的意愿。${He} 也期待 ${he} 现在能更好地进行性行为。`);
				slave.devotion += 4;
			} else if (slave.devotion > 20) {
				r.push(`${He} 已被摧垮到足以接受你对${his}怀孕的掌控。`);
			} else if (slave.devotion >= -20) {
				r.push(`${He} 本希望在${he}准备好时分娩，而现在`);
				r.push(App.UI.DOM.makeElement("span", `sensibly fearful`, "gold"));
				r.push(`你对${his}身体的全部支配权。`);
				slave.trust -= 5;
			} else {
				r.push(`${He} 在核心层面上并不理解 ${his} 作为奴隶的生活现实，所以 ${he} 的`);
				r.push(App.UI.DOM.makeElement("span", `terrified and angry`, "mediumorchid"));
				r.push(`你决定提前结束${his}的怀孕。${He}是`);
				r.push(App.UI.DOM.makeElement("span", `sensibly fearful`, "gold"));
				r.push(`你对${his}身体的全部支配权。`);
				slave.trust -= 5;
				slave.devotion -= 5;
			}
		} else if (slave.fuckdoll === 0) {
			if (slave.broodmother === 0 || slave.broodmotherCountDown === 1) {
				if (slave.assignment !== Job.DAIRY) {
					if (V.universalRulesCSec === 1 || (slave.mpreg === 0 && slave.vagina < 0)) {
						r.push(birthDescription());
					} else {
						if (hasAnyLegs(slave)) { // legless slaves are always carried in time
							if ((random(1, 20) > suddenBirth) || (V.universalRulesBirthing === 1)) {
								// did she make it to her birthing area?
								r.push(birthDescription());
							} else { // did not make it to birthing area
								if (((birthDamage > 15 && random(1, 100) > 50) || (birthDamage > 20)) && (slave.assignment !== Job.NURSE && slave.assignment !== Job.CLINIC && (!getPersonalAttention(slave.ID, "torture") || onBedRest(V.PC, true)))) {
									r.push(deadlyBirthScene());
								} else {
									r.push(suddenBirthScene());
								}
							}
						} else { // made it to birthing area
							r.push(ampBirth());
						}
					}
				} else {
					if (V.dairyRestraintsSetting > 1 && slave.career === "a bioreactor") {
						r.push(`${childrenAre}固定好后，篮子收回，可以接触到${his}`);
						if (slave.mpreg === 1) {
							r.push(`后面。`);
						} else {
							r.push(`vagina.`);
						}
						if (V.dairyPregSetting > 0) {
							r.push(`输精管立即被重新插入，将 ${his}空荡荡的子宫充满新鲜的精液，直到 ${he}再次怀孕为止。`);
						}
						r.push(`所有这些事件对${him}都毫无意义，因为${his}的意识早已熄灭。`);
					} else if (V.dairyRestraintsSetting > 1) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${childrenAre}固定好后，篮子收回，可以接触到${his}`);
							if (slave.mpreg === 1) {
								r.push(`后面。`);
							} else {
								r.push(`vagina.`);
							}
							if (V.dairyPregSetting > 0) {
								r.push(`输精管立即被重新插入，将 ${his}空荡荡的子宫充满新鲜的精液，直到 ${he}再次怀孕为止。`);
							}
							r.push(`${He} 对这些都不在意，因为 ${his} 空荡荡的脑海中只剩下关于 ${his} 阴部和乳房的感官感受。`);
						} else {
							r.push(`一旦 ${childrenAre} 固定好，篮子会收回，从而可以接触到 ${his} 的阴道。`);
							if (V.dairyPregSetting > 0) {
								r.push(`受孕管立即被重新插入，将新鲜的精液注入${his}空荡荡的子宫，直到${he}再次怀孕才会取出。${slave.slaveName}在${his}身体内逐渐增加的压力下发出呜咽，一部分是出于愉悦，一部分则是出于失败的痛苦。泪水顺着${his}的脸颊流下，`);
								if (slave.counter.births > 0) {
									r.push(`${he}再次被强行受孕。`);
								} else {
									r.push(`${he}试图在${his}的束缚中扭动身体，想从${his}肿胀的乳房旁窥视，但${he}被绑得太紧。当${He}的肚子变得足够大，碰到${his}的乳房时，${his}才会意识到发生了什么${(slave.dick > 0) ? ` or ${his} dick begins rubbing its underside` : ``}.`);
								}
							}
							r.push(`${His}的神智又稍微沉沦了一些，因为${he}把${his}的命运视为不过是一头注定要被挤奶和生育、直到${his}身体垮掉的动物。`);
							slave.trust -= 10;
							slave.devotion -= 10;
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 显示出很少的兴趣，继续揉捏 ${his} 的乳房。本能地，${he} 开始将 ${his} ${babies} 推出。${He} 对 ${his} ${children} 被移出挤奶栏毫不在意，而是完全专注于吸干 ${his} 的乳房。`);
						} else if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`${He}开始将${his} ${babies}推出去，在整个过程中不断达到高潮。等到${he}恢复${his}的知觉时，${his} ${children}已经被从挤奶台移走了。`);
						} else {
							r.push(`${He} 开始挤出 ${his} ${babies}。${He} 接住`);
							if (canSee(slave)) {
								r.push(`a glimpse`);
							} else if (canHear(slave)) {
								r.push(`the sound`);
							} else {
								r.push(`the feeling`);
							}
							r.push(`of ${his} ${children} 被从挤奶台移走之前，将 ${his} 的注意力重新集中在挤 ${his} 的乳房上。`);
						}
					}
				}
			} else {
				if (!hasAnyLegs(slave)) {
					r.push(ampBirth());
				} else if (slave.broodmother === 1) {
					r.push(broodmotherBirth());
				} else {
					r.push(hyperBroodmotherBirth());
				}
			}
		}
		App.Events.addNode(el, r);
		return el;
	}

	function postBirthReaction() {
		const el = new DocumentFragment();
		/** @type {Array<string|HTMLElement>} */
		let r;
		/* ---- Postbirth reactions, body -------------------------------------------------------------------------------------------*/
		if (!cSection) { // all this block only if no c'section used.
			r = [];
			if (slave.broodmother > 0 || slave.womb.length > 0) { /* Now this block shown only for broodmothers or partial birth. They birth only ready children, so numBeingBorn is effective to see how many birthed this time.*/
				if (diffSize > 1.5 && numBeingBorn >= 80) { // only show if belly lost at least 1/4 of original size.
					r.push(`经过一整天的分娩与生产, ${his} belly sags heavily.`);
				} else if (diffSize > 1.5 && numBeingBorn >= 40) {
					r.push(`经过半天的分娩与生产, ${his} belly sags softly.`);
				} else if (diffSize > 1.5 && numBeingBorn >= 20) {
					r.push(`经过数小时的分娩后, ${his} belly sags softly.`);
				} else if (diffSize > 1.5 && numBeingBorn >= 10) {
					r.push(`经过几小时的分娩后, ${his} belly sags softly.`);
				} else if (diffSize > 1.5) {
					r.push(`After labor and birth, ${his} belly sags softly.`);
				}
			} else { // this was intended for normal birth to draw attention to how long it takes to pass that many children as well as how deflated she'll be after the fact.
				if (slave.pregType >= 80) {
					r.push(`经过一整天的分娩，${his}的腹部沉重地下垂。`);
				} else if (slave.pregType >= 40) {
					r.push(`经过半天的分娩，${his}的腹部空瘪地下垂。`);
				} else if (slave.pregType >= 20) {
					r.push(`经过数小时的分娩后，${his}的腹部柔软地下垂。`);
				}
			}
			App.Events.addNode(el, r, "div");
			if (
				(slave.mpreg === 0 && slave.vagina === 0) ||
				(slave.mpreg === 1 && slave.anus === 0)
			) {
				r = [];
				r.push(`由于${he}曾是处女，分娩是一件`);
				r.push(App.UI.DOM.makeElement("span", `terribly painful`, ["health", "dec"]));
				r.push(`experience.`);
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.fetish === "masochist") {
						if (slave.fetishKnown === 0) {
							r.push(`${He}似乎在体验过程中已经多次达到高潮，看起来`);
							r.push(App.UI.DOM.makeElement("span", `really like pain.`, "lightcoral"));
							slave.fetishKnown = 1;
						} else {
							r.push(`然而，由于 ${his} 的受虐倾向，${he}`);
							r.push(App.UI.DOM.makeElement("span", `greatly enjoyed`, "hotpink"));
							r.push(`said experience.`);
						}
						slave.devotion += 2;
					} else if (slave.devotion > 70) {
						r.push(`在这种状态下被允许生育`);
						r.push(App.UI.DOM.makeElement("span", `tests ${his} devotion`, "mediumorchid"));
						r.push(`and`);
						r.push(App.UI.DOM.makeElement("span", `devastates ${his} trust`, "gold"));
						r.push(`in you.`);
						slave.devotion -= 10;
						slave.trust -= 25;
					} else {
						r.push(`${He}`);
						r.push(App.UI.DOM.makeElement("span", `despises`, "mediumorchid"));
						r.push(`你竟以如此……夺走${his}的童贞`);
						r.push(App.UI.DOM.makeElement("span", `horrifying`, "gold"));
						r.push(`方式。`);
						slave.devotion -= 25;
						slave.trust -= 25;
					}
				}
				healthDamage(slave, 10);
				App.Events.addNode(el, r, "div");
			}
			if (slave.hips < -1 && slave.geneMods.progenitor !== 1) {
				r = [];
				r.push(`${He} 的髋部极其狭窄，完全不适合分娩。当 ${he} 在 ${his} 上挣扎时`);
				if (numBeingBorn > 1) {
					r.push(`first`);
				}
				r.push(`孩子，${his} 的骨盆在压力下绷紧，直到无法再合在一起，并且`);
				r.push(App.UI.DOM.makeElement("span", `agonizingly snapped.`, ["health", "dec"]));
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.fetish === "masochist") {
						if (slave.fetishKnown === 0) {
							r.push(`本会让大多数女孩因疼痛昏厥的事情，却让 ${him} 达到你今天见过最淫荡的高潮。 ${He}`);
							r.push(App.UI.DOM.makeElement("span", `必须去承受痛苦。`, "lightcoral"));
							slave.fetishKnown = 1;
						} else {
							r.push(`${He}声称自己从未如此强烈地达到高潮并且`);
							r.push(App.UI.DOM.makeElement("span", `希望${his}的臀部下次还能保持那么窄。`, "hotpink"));
						}
						slave.devotion += 5;
					} else if (slave.devotion > 70) {
						r.push(`当${he}昏迷后终于醒来时，${his}的骨盆已经被修补好了。${He}只是庆幸${he}尽管受了阻碍，还是顺利完成了分娩。`);
					} else {
						r.push(`当${he}终于从昏迷中醒来时，${his}的骨盆已经被修补好了。${He}`);
						r.push(App.UI.DOM.makeElement("span", `loathes you`, "mediumorchid"));
						r.push(`迫使${his}的身体经历如此痛苦的体验，并`);
						r.push(App.UI.DOM.makeElement("span", `fears`, "gold"));
						r.push(`你接下来计划了什么恐怖的事。`);
						slave.devotion -= 25;
						slave.trust -= 25;
					}
				} else {
					r.push(`只疼了一瞬间，一秒钟后就被彻底忘掉了。对${him}来说，${his}的屁股一直都是这么宽。`);
				}
				r.push(`${His}的骨盆被迫变成`);
				r.push(App.UI.DOM.makeElement("span", `more feminine`, "lime"));
				r.push(`shape.`);
				if (slave.hipsImplant > 0) {
					r.push(`这也抵消了 ${he} 所接受过的任何手术缩窄效果。`);
				}
				healthDamage(slave, 20);
				slave.hips = 0;
				slave.hipsImplant = 0;
				App.Events.addNode(el, r, "div");
			}
			r = [];
			if (birthStorm) {
				r.push(
					App.UI.DOM.makeElement("span", `持续生育的折磨对${his}的健康造成了巨大的影响，同时也彻底摧毁了${his}的阴道。`, ["health", "dec"])
				);
			} else if (slave.mpreg === 1) {
				if (slave.anus < 0) { // you somehow got a pregnant slave with no vagina catch
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `撕裂了${him}的肛门，使其张开大口。`, "lime"));
				} else if (slave.anus === 0) { // please stop selling me pregnant virgins, neighbor gender fundamentalist arcology
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `毁了${his}的处女屁股。`, "lime"));
				} else if (slave.anus === 1) {
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `${his}的屁股被大幅撑开。`, "lime"));
				} else if (slave.anus === 2) {
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `拉伸${his}的臀部。`, "lime"));
				} else if (slave.anus === 3) {
					r.push(`${His} 的屁股足够松弛，没有被分娩撑开。`);
				} else if (slave.anus < 6) {
					r.push(`分娩根本不可能撑开 ${his} 张开的屁股。`);
				} else {
					r.push(`${His} ${children} 勉强才能撑开 ${his} 那深不见底的屁股。`);
				}
			} else {
				if (slave.vagina < 0) { // you somehow got a pregnant slave with no vagina catch
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `撕裂了${him}的阴道，使其张开大口。`, "lime"));
				} else if (slave.vagina === 0) { // please stop selling me pregnant virgins, neighbor gender fundamentalist arcology (or maybe it's just surgery?)
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `ruined ${his} virgin vagina.`, "lime"));
				} else if (slave.vagina === 1) {
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `greatly stretched out ${his} vagina.`, "lime"));
				} else if (slave.vagina === 2) {
					r.push(`Childbirth has`);
					r.push(App.UI.DOM.makeElement("span", `stretched out ${his} vagina.`, "lime"));
				} else if (slave.vagina === 3) {
					r.push(`${His} 阴道足够松弛，分娩时不会被撑开。`);
				} else if (slave.vagina < 6) {
					r.push(`Childbirth stood no chance of stretching ${his} gaping vagina.`);
				} else {
					r.push(`${His} ${children} could barely stretch ${his} cavernous vagina.`);
				}
			}
			App.Events.addNode(el, r, "div");
			if (slave.mpreg === 1) {
				/*
				r.push(`Childbirth has`)
				r.push(App.UI.DOM.makeElement("span", `stretched out ${his} anus.`, "lime"));
				//no need for description now
				*/
				if (V.seeStretching === 1 && (slave.anus < 3 || (V.dairyPregSetting > 1 && slave.anus < 4))) {
					slave.anus += 1;
				}
			} else {
				/*
				r.push(`Childbirth has`)
				r.push(App.UI.DOM.makeElement("span", `stretched out ${his} vagina.`, "lime"));
				//no need for description now
				*/
				if (V.seeStretching === 1 && (slave.vagina < 3 || (V.dairyPregSetting > 1 && slave.vagina < 4))) {
					slave.vagina += 1;
				}
			}
		} else {
			r = [];
			r.push(`自从 ${his}`);
			if (slave.mpreg === 1) {
				r.push(`ass`);
			} else {
				r.push(`vagina`);
			}
			r.push(`was spared from childbirth,`);
			r.push(App.UI.DOM.makeElement("span", `it retained its tightness.`, "lime"));
			if (V.PC.skill.medicine >= 100) {
				r.push(`Since you`);
				r.push(App.UI.DOM.makeElement("span", `performed the surgery yourself,`, ["skill", "player"]));
				r.push(`and you do an artist's work, ${his} health is`);
				r.push(App.UI.DOM.makeElement("span", `less affected`, ["health", "inc"]));
				r.push(`比起你花钱请个庸医远程操作，这次手术的效果要好得多。`);
				if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
					r.push(`${He} 你非常清楚自己是在亲手进行这台手术。`);
					if (slave.devotion < oldDevotion) {
						if (slave.devotion > 50) {
							r.push(`不过 ${he} is unhappy with the results, ${he} consoles ${himself} 并且知道你是出于足够的关心才亲自操刀。`);
						} else if (slave.devotion >= -20) {
							r.push(`${He} is`);
							r.push(App.UI.DOM.makeElement("span", `even more afraid`, "gold"));
							r.push(`of you afterward than ${he} would otherwise be. You must seem a cruel and near-omnipotent power to ${him}.`);
							slave.trust -= 5;
						} else {
							r.push(`${He} is`);
							r.push(App.UI.DOM.makeElement("span", `even more hateful`, "mediumorchid"));
							r.push(`of you afterward than ${he} would otherwise be. It must seem to ${him} that ${he}'对你来说不过是个试验品罢了。`);
							slave.devotion -= 5;
						}
					} else {
						if (slave.devotion > 50) {
							r.push(`自从 ${he}'对结果很满意，${he}'s almost beside ${himself} with`);
							r.push(App.UI.DOM.makeElement("span", `gratitude,`, "hotpink"));
							r.push(`and filled with`);
							r.push(App.UI.DOM.makeElement("span", `admiration`, "mediumaquamarine"));
							r.push(`of your skill.`);
							slave.devotion += 4;
							slave.trust += 4;
						} else if (slave.devotion >= -20) {
							r.push(`${He} 对您亲自操刀手术的表现印象颇深。 ${He} admires your refusal to be one of the idle rich, and`);
							r.push(App.UI.DOM.makeElement("span", `likes you more.`, "hotpink"));
							slave.devotion += 5;
						} else {
							r.push(`${He} knows that ${he} 本应感激你亲自施行手术，但这一场合的情绪波动对 ${him}, 而这种认知并未留下什么持久的影响。`);
						}
					}
				}
			} else {
				r.push(`与所有手术一样`);
				r.push(App.UI.DOM.makeElement("span", `${his} 健康受到了轻微影响。`, ["health", "dec"]));
				surgeryDamage(slave, 5);
			}
			App.Events.addNode(el, r, "div");
		}

		p = document.createElement("p");
		if (slave.assignment !== Job.DAIRY && !cSection) {
			/* && ${slave.broodmother} === 0 // removed - broodmother have sensations too */
			r = [];
			r.push(`All in all,`);
			if (birthDamage > 15) {
				r.push(`childbirth was`);
				r.push(App.UI.DOM.makeElement("span", `horrifically difficult for ${him} and nearly claimed ${his} life.`, ["health", "dec"]));
			} else if (birthDamage > 10) {
				r.push(`childbirth was extremely difficult for ${him} and`);
				r.push(App.UI.DOM.makeElement("span", `greatly damaged ${his} health.`, ["health", "dec"]));
			} else if (birthDamage > 5) {
				r.push(`childbirth was difficult for ${him} and`);
				r.push(App.UI.DOM.makeElement("span", `damaged ${his} health.`, ["health", "dec"]));
			} else if (birthDamage > 0) {
				r.push(`childbirth was painful for ${him}, though not abnormally so, and`);
				r.push(App.UI.DOM.makeElement("span", `damaged ${his} health.`, ["health", "dec"]));
			} else {
				r.push(`childbirth was`);
				r.push(App.UI.DOM.makeElement("span", `no problem`, ["health", "inc"]));
				r.push(`for ${him}.`);
			}
			if (birthDamage > 0) {
				healthDamage(slave, Math.round(birthDamage / 2) * 10);
				slave.health.tired += Math.round((birthDamage / 2) * 10);
				if (birthDamage > 5 && compoundCondition === 1 && numBeingBorn > 1) {
					r.push(`Or it would have been, were ${he} only having one. With each additional child that needed to be birthed,`);
					r.push(App.UI.DOM.makeElement("span", `the damage to ${his} health was compounded.`, ["health", "dec"]));
					healthDamage(slave, numBeingBorn);
					slave.health.tired += numBeingBorn * 5;
				}
				slave.health.tired = Math.clamp(slave.health.tired, 0, 100);
			} else {
				slave.health.tired = Math.clamp(slave.health.tired + 10, 0, 100);
			}
			if (slave.geneticQuirks.uterineHypersensitivity === 2 && slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
				r.push(`Not only that, but`);
				r.push(App.UI.DOM.makeElement("span", `整个过程对来说都极其愉悦 ${him}${(numBeingBorn > 1) ? ',' : '.'}`, ["health", "inc"]));
				if (numBeingBorn > 1) {
					r.push(`每次分娩时的高潮都愈发强烈 ${he} brought to the world.`);
				}
				r.push(`${He} 迫不及待想再次受孕并分娩,`);
				if (birthDamage > 10) {
					r.push(`despite the complications,`);
				}
				slave.energy += numBeingBorn;
				slave.need -= numBeingBorn;
				if (slave.sexualFlaw === "breeder") {
					r.push(`since for ${him} it is the pinnacle of ${his} existence.`);
				} else {
					if (slave.fetish === "pregnancy") {
						r.push(`having had ${his}`);
						if (slave.fetishStrength <= 60) {
							r.push(App.UI.DOM.makeElement("span", `怀孕癖好因这段经历而加深。`, "lightcoral"));
							slave.fetishStrength += numBeingBorn;
						} else {
							r.push(App.UI.DOM.makeElement("span", `怀孕癖好加深为痴迷。`, "lightcoral"));
							slave.sexualFlaw = "breeder";
							slave.fetishStrength = 100;
						}
					} else if (slave.fetish === Fetish.NONE || slave.fetishStrength <= 60) {
						r.push(App.UI.DOM.makeElement("span", `在生育中找到了真正的快感。`, "lightcoral"));
						slave.fetish = "pregnancy";
					}
				}
			}
			App.Events.addNode(p, r, "div");
		}
		/* this needs a tally of how many babies were lost due to underdevelopment instead of relying off a check */
		if (V.surgeryUpgrade !== 1 && numStillborn > 0) {
			App.UI.DOM.appendNewElement("div", p, `It's possible that`);
			r.push(App.UI.DOM.makeElement("span", `having advanced equipment`, "red"));
			r.push(`在偏远地区的手术本可以避免失去 ${his} ${numStillborn} unborn ${(numStillborn > 1) ? `children` : `child`}.`);
		}
		el.append(p);
		/* ----- Postbirth reactions, mind ------------------------------- */
		if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
			r = [];
			if (numStillborn > 0) { // TODO: Here should be descriptions of reactions from losing some of babies, need tweak, only draft for now
				if (slave.sexualFlaw === "breeder") {
					r.push(`${He} is`);
					r.push(App.UI.DOM.makeElement("span", `filled with violent, all-consuming hatred`, "mediumorchid"));
					r.push(`at ${himself} for failing ${his} 未出生的胎儿和你，因为你们允许了这种事发生。`);
					if (numStillborn > 4) {
						r.push(`一次性失去如此多的孩子`);
						r.push(App.UI.DOM.makeElement("span", `彻底击垮了这位悲痛欲绝的配种者的心智。`, "red"));
						applyMindbroken(slave);
					} else {
						r.push(`${He} cares little for what punishment awaits ${his} actions.`);
						slave.devotion -= 25 * numStillborn;
					}
				} else if (slave.devotion > 80) {
					r.push(`${He}`);
					r.push(App.UI.DOM.makeElement("span", `accepts with grief`, "mediumorchid"));
					r.push(`your right to use ${his} 按你认为合适的方式对待身体，即使这会让 ${his} 未出生的胎儿在这个过程中死去。`);
					slave.devotion -= 10;
				} else if (slave.devotion > 20) {
					r.push(`${He}`);
					r.push(App.UI.DOM.makeElement("span", `hates`, "mediumorchid"));
					r.push(`you for using ${his} 让身体生育孩子，以至于有些人为此付出生命。`);
					slave.devotion -= 20;
				} else {
					r.push(`${He}`);
					r.push(App.UI.DOM.makeElement("span", `curses`, "mediumorchid"));
					r.push(`you for using ${him} as a breeder toy and forcing ${him} 经历这样一次注定失败的妊娠。`);
					slave.devotion -= 30;
				}
			} else {
				if ((slave.devotion < 20) && (V.week - slave.weekAcquired - slave.pregWeek > 0)) {
					App.Events.addParagraph(el, r);
					r = [];
					r.push(`${He}`);
					r.push(App.UI.DOM.makeElement("span", `despises`, "mediumorchid"));
					r.push(`you for using ${him} as a breeder.`);
					slave.devotion -= 10;
				}
				if (slave.pregSource === SID.PC) {
					if (slave.devotion <= 20 && slave.weekAcquired > 0) {
						r.push(`${He}`);
						r.push(App.UI.DOM.makeElement("span", `hates`, "mediumorchid"));
						r.push(`you for using ${his} body to bear your children.`);
						slave.devotion -= 10;
					} else if (slave.devotion > 50) {
						r.push(`${He}'s`);
						r.push(App.UI.DOM.makeElement("span", `so proud`, "hotpink"));
						r.push(`to have successfully carried children for you.`);
						slave.devotion += 3;
					}
				}
				if (humiliation === 1) {
					App.Events.addParagraph(el, r);
					r = [];
					r.push(`以这种方式分娩实在令人羞耻至极,`);
					if (slave.fetish === "humiliation") {
						r.push(`and a complete turn on to ${him}. ${His} humiliation fetish`);
						r.push(App.UI.DOM.makeElement("span", `strengthens`, "lightcoral"));
						r.push(`as ${he} 热切地幻想再次当众分娩。`);
						slave.fetishStrength += 4;
					} else if (slave.fetish === Fetish.NONE || slave.fetishStrength <= 60) {
						r.push(`and a curious experience to ${him}.`);
						if (random(1, 5) === 1) {
							r.push(App.UI.DOM.makeElement("span", `${He} 养成了羞辱癖。`, "lightcoral"));
							slave.fetish = "humiliation";
						} else {
							r.push(`${He} hopes to never repeat it.`);
						}
					} else if (slave.devotion <= 20) {
						r.push(`and completely devastating to ${his} image of ${himself}. The experience`);
						r.push(App.UI.DOM.makeElement("span", `habituates ${him}`, "hotpink"));
						r.push(`to cruelties of slavery.`);
						slave.devotion += 5;
					} else {
						r.push(`and ${he} 希望再也不要经历这种事。`);
					}
				}
			}
			App.Events.addParagraph(el, r);
			/* ------ Social reactions--------------- */
			if (FutureSocieties.isActive('FSRestart')) {
				r = [];
				if (slave.breedingMark === 1 && V.propOutcome === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)) {
					r.push(`这 ${societalElite}`);
					r.push(App.UI.DOM.makeElement("span", `are pleased`, "green"));
					r.push(`对新加入班级的成员。`);
					V.failedElite -= (2 * numBeingBorn);
				} else if (V.eugenicsFullControl !== 1) {
					r.push(`这 ${societalElite}`);
					r.push(App.UI.DOM.makeElement("span", `are disappointed`, "red"));
					r.push(`that you would allow subhuman filth to dirty the arcology under your watch. Society`);
					r.push(App.UI.DOM.makeElement("span", `frowns`, "red"));
					r.push(`对更多次等人加入这个世界表示不满。`);
					V.failedElite += (5 * numBeingBorn);
					repX(forceNeg(10 * numBeingBorn), "birth", slave);
				}
				App.Events.addParagraph(el, r);
			}
		}
		return el;
	}

	function destinationForBabies() {
		const el = document.createElement("p");
		let r;
		let cToIncubator = 0;
		let cToNursery = 0;
		let babyCost;
		let choices;
		let choice;
		let sendAll = false;
		for (const baby of babiesBeingBorn) {
			if (baby.reserve === "incubator" || V.DefaultBirthDestination === "the incubator") {
				cToIncubator++;
			} else if (baby.reserve === "nursery" || V.DefaultBirthDestination === "the nursery") {
				cToNursery++;
			}
		}
		if (["the incubator", "the nursery"].includes(V.DefaultBirthDestination)) {
			sendAll = true;
		}
		/* ----------------------- incubator/nursery adding subsection. There is support for broodmothers too. */
		if ((cToIncubator + cToNursery > 0) && numBeingBorn > 0) {
			// TODO: Do we need keep child checks?
			r = [];
			if (numBeingBorn > 1) {
				r.push(`Of ${his} ${numBeingBorn} ${children},`);
			} else {
				r.push(`${His} child`);
			}

			if (cToIncubator > 0) {
				if (numBeingBorn > 1) {
					if (numBeingBorn !== cToIncubator) {
						r.push(`${cToIncubator}`);
					} else {
						r.push(`all`);
					}
				}
				if (cToIncubator === 1) {
					r.push(`was`);
				} else {
					r.push(`were`);
				}
				r.push(`taken to ${V.incubator.name}`);
				if (cToNursery > 0) {
					r.push(`and`);
				}
			}
			if (cToNursery > 0) {
				if (numBeingBorn > 1) {
					if (numBeingBorn !== cToNursery) {
						r.push(`${cToNursery}`);
					} else {
						r.push(`all`);
					}
				}
				if (cToNursery === 1) {
					r.push(`was`);
				} else {
					r.push(`were`);
				}
				r.push(`taken to ${V.nurseryName}`);
			}
			r.push(r.pop() + `.`);
			if (cToIncubator + cToNursery > 0) {
				babiesBeingBorn = sendNewbornsToFacility(slave, babiesBeingBorn, sendAll);
			}
			numBeingBorn = babiesBeingBorn.length;

			if (numBeingBorn > 0 && !sendAll) {
				r.push(`After sending ${his} reserved ${children} to`);
				if (cToIncubator > 0 && cToNursery > 0) {
					r.push(`${V.incubator.name} and ${V.nurseryName},`);
				} else if (cToIncubator > 0) {
					r.push(`${V.incubator.name},`);
				} else {
					r.push(`${V.nurseryName},`);
				}
				r.push(`是时候决定……的命运了 ${(numBeingBorn > 0) ? `others` : `other`}.`);
			}

			App.Events.addParagraph(el, r);
		}
		/* ------------------------ Fate of other babies ---------------------------------------*/
		if (numBeingBorn > 0) {
			r = [];
			choices = document.createElement("p");
			choices.id = dispositionId;
			if (FutureSocieties.isActive('FSRestart') && slave.breedingMark === 1 && V.propOutcome === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)) {
				r.push(`${His} ${childrenAre} collected by the ${societalElite} 被培养成新社会的正直成员。`);
			} else if (slave.breedingMark === 1 && V.propOutcome === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE) && V.DefaultBirthDestination === "the market") {
				babyCost = random(2000, 4500);
				r.push(`${His} ${(numBeingBorn > 1) ? `babies were` : `baby was`} purchased by the ${societalElite} for`);
				r.push(
					App.UI.DOM.makeElement("span", `${cashFormat(numBeingBorn * (babyCost))}.`, "yellowgreen")
				);
				cashX(numBeingBorn * (babyCost), "babyTransfer");
			} else if (slave.pregSource === SID.FUTA && V.DefaultBirthDestination === "the market") {
				babyCost = random(1000, 2500);
				r.push(`${His} ${(numBeingBorn > 1) ? `babies were` : `baby was`} purchased by the Futanari Sisters for`);
				r.push(
					App.UI.DOM.makeElement("span", `${cashFormat(numBeingBorn * (babyCost))}.`, "yellowgreen")
				);
				cashX(numBeingBorn * (babyCost), "babyTransfer");
			} else if (V.DefaultBirthDestination === "individually decided fates") {
				r.push(`Unless you provide otherwise, the ${children} will be remanded to one of ${V.arcologies[0].name}'s slave orphanages.`);
				V.slaveOrphanageTotal += numBeingBorn; // Player may choose nothing. Assume that now, and reverse it later if needed.
				if (!slaveDead) {
					if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
						r.push(`${slave.slaveName} 对此事没有表现出任何意见。`);
					} else if (slave.devotion > 95) {
						r.push(`${slave.slaveName} worships you so completely that ${he} will not resent this.`);
					} else if (slave.devotion > 50) {
						r.push(`${slave.slaveName} is devoted to you, but ${he} will`);
						r.push(App.UI.DOM.makeElement("span", `struggle to accept this.`, "mediumorchid"));
						slave.devotion -= 2;
					} else if (slave.devotion > 20) {
						r.push(`${slave.slaveName} 已经接受了成为性奴隶，但是 ${he} will`);
						r.push(App.UI.DOM.makeElement("span", `resent this intensely.`, "mediumorchid"));
						slave.devotion -= 3;
					} else {
						r.push(`${slave.slaveName} will of course`);
						r.push(App.UI.DOM.makeElement("span", `hate you for this.`, "mediumorchid"));
						slave.devotion -= 4;
					}
				}
				App.Events.addParagraph(choices, r);
				if (V.arcologies[0].FSRepopulationFocus > 40) {
					choice = document.createElement("div");
					choice.append(
						App.UI.DOM.link(
							"Send them to a breeder school",
							() => {
								V.slaveOrphanageTotal -= numBeingBorn;
								jQuery(`#${dispositionId}`).empty().append(breederResponse());
							}
						)
					);
					App.UI.DOM.appendNewElement("span", choice, ` Will cost a one-time ${cashFormat(50)}`, "note");
					choices.append(choice);
				}
				choice = document.createElement("div");
				choice.append(
					App.UI.DOM.link(
						"Send them to a citizen school",
						() => {
							V.slaveOrphanageTotal -= numBeingBorn;
							jQuery(`#${dispositionId}`).empty().append(citizenSchoolResponse());
						}
					)
				);
				App.UI.DOM.appendNewElement("span", choice, ` Will cost ${cashFormat(100)} weekly`, "note");
				choices.append(choice);
				if (slave.breedingMark === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE) && V.propOutcome === 1) {
					choice = document.createElement("div");
					choice.append(
						App.UI.DOM.link(
							`Give them to the ${societalElite}`,
							() => {
								V.slaveOrphanageTotal -= numBeingBorn;
								jQuery(`#${dispositionId}`).empty().append(eliteResponse());
							}
						)
					);
					choices.append(choice);
				}
				if (slave.pregSource === SID.FUTA) {
					choice = document.createElement("div");
					choice.append(
						App.UI.DOM.link(
							"Give them to the Futanari Sisters",
							() => {
								V.slaveOrphanageTotal -= numBeingBorn;
								jQuery(`#${dispositionId}`).empty().append(futaResponse());
							}
						)
					);
					choices.append(choice);
				}
				choice = document.createElement("div");
				choice.append(
					App.UI.DOM.link(
						"Have them raised privately",
						() => {
							V.slaveOrphanageTotal -= numBeingBorn;
							jQuery(`#${dispositionId}`).empty().append(privatelyResponse());
						}
					)
				);
				App.UI.DOM.appendNewElement("span", choice, ` Will cost ${cashFormat(500)} weekly`, "note");
				choices.append(choice);
				if (V.policies.cash4Babies === 1) {
					if (slave.prestige > 1 || slave.porn.prestige > 2) {
						choice = document.createElement("div");
						choice.append(
							App.UI.DOM.link(
								"Send them to auction",
								() => {
									V.slaveOrphanageTotal -= numBeingBorn;
									jQuery(`#${dispositionId}`).empty().append(auctionResponse());
								}
							)
						);
						choices.append(choice);
					} else {
						choice = document.createElement("div");
						choice.append(
							App.UI.DOM.link(
								"Sell them anyway",
								() => {
									V.slaveOrphanageTotal -= numBeingBorn;
									jQuery(`#${dispositionId}`).empty().append(auctionResponse());
								}
							)
						);
						choices.append(choice);
					}
				}
			} else {
				/* 宗教 mod：三族的去处由她自己的虔诚与信任决定 */
				let religionDest = V.DefaultBirthDestination;
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.childRouteFor === "function") {
					religionDest = App.Religion.childRouteFor(slave, V.DefaultBirthDestination) || V.DefaultBirthDestination;
				}
				switch (religionDest) {
					case "an orphanage":
						r.push(`${slave.slaveName}'s ${childrenWere} 被送往 ${V.arcologies[0].name} 中的一处's slave orphanages.`);
						r.push(`${slave.slaveName}`);
						if (!slaveDead) {
							if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
								r.push(`对此事没有表现出任何意见。`);
							} else if (slave.devotion > 95) {
								r.push(`worships you so completely that ${he} will not resent this.`);
							} else if (slave.devotion > 50) {
								r.push(`is devoted to you, but ${he} will`);
								r.push(App.UI.DOM.makeElement("span", `struggle to accept this.`, "mediumorchid"));
								slave.devotion -= 2;
							} else if (slave.devotion > 20) {
								r.push(`已经接受了成为性奴隶，但是 ${he} will`);
								r.push(App.UI.DOM.makeElement("span", `resent this intensely.`, "mediumorchid"));
								slave.devotion -= 3;
							} else {
								r.push(`will of course`);
								r.push(App.UI.DOM.makeElement("span", `hate you for this.`, "mediumorchid"));
								slave.devotion -= 4;
							}
						}
						V.slaveOrphanageTotal += numBeingBorn;
						break;
					case "a citizen school":
						r.push(`${slave.slaveName}'s ${childrenWere} sent to a citizen school.`);
						r.push(`${slave.slaveName}`);
						if (!slaveDead) {
							if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
								r.push(`fails to acknowledge this.`);
							} else if (slave.devotion > 95) {
								r.push(`loves you already, but ${he}'ll`);
								r.push(App.UI.DOM.makeElement("span", `love you even more`, "hotpink"));
								r.push(`for this.`);
								slave.devotion += 4;
							} else if (slave.devotion > 50) {
								r.push(`knows about these and will be`);
								r.push(App.UI.DOM.makeElement("span", `overjoyed.`, "hotpink"));
								r.push(`${He} will miss ${his} ${children}, but ${he} expected that.`);
								slave.devotion += 4;
							} else if (slave.devotion > 20) {
								r.push(`will naturally miss ${his} ${children}, but will`);
								r.push(App.UI.DOM.makeElement("span", `take comfort`, "hotpink"));
								r.push(`in the hope that ${his} 后代将拥有更好的生活。`);
								slave.devotion += 4;
							} else {
								r.push(`会自然地对与……分离心存一些怨恨 ${his} ${children}, 但这应被这样的希望所平衡： ${his} 后代将拥有更好的生活。`);
								slave.devotion += 4;
							}
						}
						V.citizenOrphanageTotal += numBeingBorn;
						break;
					case "a private school":
						r.push(privatelyResponse());
						break;
					case "breeder schools":
						r.push(breederResponse());
						break;
					case "the market":
						r.push(auctionResponse());
						break;
					default:
						r.push(`${His} ${(numBeingBorn > 1) ? `babies were` : `baby was`} sent to ${V.DefaultBirthDestination}.`);
				}

				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.angelChildParagraph === "function") {
					const religionAngel = App.Religion.angelChildParagraph(slave);
					if (religionAngel) {
						for (const ln of religionAngel) { r.push(ln); }
					}
				}

				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.childRouteParagraph === "function") {
					const religionChild = App.Religion.childRouteParagraph(slave);
					if (religionChild) {
						for (const ln of religionChild) { r.push(ln); }
					}
				}

				App.Events.addNode(choices, r);
			}
			el.append(choices);
		}

		function breederResponse() {
			const el = new DocumentFragment();
			const r = [];
			r.push(`这 ${childrenAre} sent to one of ${V.arcologies[0].name}'s 前瞻性学校，将接受生育力和性能力治疗，并在成长中被培养为以繁衍为荣。`);
			if (burstCheck(slave)) {
				r.push(`希望他们在那里接受训练，以免遭受同样的命运。`);
			} else if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
				r.push(`${slave.slaveName} 对此事没有什么想法。`);
			} else if (slave.sexualFlaw === "breeder") {
				r.push(slave.slaveName);
				r.push(App.UI.DOM.makeElement("span", ` almost orgasms`, "hotpink"));
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`again`);
				}
				r.push(`when ${he} imagines ${his} ${children} being raised into`);
				if (numBeingBorn === 1) {
					r.push(`a breeding-obsessed baby-factory,`);
				} else {
					r.push(`breeding-obsessed baby-factories,`);
				}
				r.push(`just like ${himself}.`);
				slave.devotion += 5;
			} else if (slave.devotion > 95) {
				r.push(`${slave.slaveName} loves you already, but ${he}'ll`);
				r.push(App.UI.DOM.makeElement("span", `love you even more`, "hotpink"));
				r.push(`for this. ${He} can't wait to see ${his} ${children} proudly furthering your cause.`);
				slave.devotion += 4;
			} else if (slave.devotion > 50) {
				r.push(`${slave.slaveName} heard about these and will be`);
				r.push(App.UI.DOM.makeElement("span", `happy that ${his} ${children} 在你的社会中除了被奴役之外还会有其他用途。`, "hotpink"));
				r.push(`${He} will miss ${his} ${children}, but ${he} expected that.`);
				slave.devotion += 4;
			} else if (slave.devotion > 20) {
				r.push(`${slave.slaveName} will naturally miss ${his} ${children}, but ${his} 意志已经被摧毁到足以期盼 ${his} 后代将过上更好的生活，或者至少是愉快的生活。`);
			} else {
				r.push(`${slave.slaveName} will of course`);
				r.push(App.UI.DOM.makeElement("span", `hate you for this.`, "mediumorchid"));
				r.push(`The mere thought of ${his}`);
				if (V.minimumSlaveAge > V.fertilityAge) {
					r.push(`${V.minimumSlaveAge}`);
				} else {
					r.push(`${V.fertilityAge}`);
				}
				r.push(`year old ${(numBeingBorn > 1) ? `daughters` : `daughter`} 充满生命力，并为此感到自豪，充盈着 ${him} with`);
				r.push(App.UI.DOM.makeElement("span", `disdain.`, "gold"));
				slave.devotion -= 4;
				slave.trust -= 4;
			}
			V.breederOrphanageTotal += numBeingBorn;
			App.Events.addNode(el, r);
			return el;
		}

		function citizenSchoolResponse() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`这 ${childrenAre} sent to one of ${V.arcologies[0].name}'s 公民学校，与生态建筑的其他年轻人平等地抚养长大。`);
			if (!slaveDead) {
				if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
					r.push(`${slave.slaveName} fails to acknowledge this.`);
				} else if (slave.devotion > 95) {
					r.push(`${slave.slaveName} loves you already, but ${he}'ll`);
					r.push(App.UI.DOM.makeElement("span", `love you even more`, "hotpink"));
					r.push(`for this.`);
					slave.devotion += 4;
				} else if (slave.devotion > 50) {
					r.push(`${slave.slaveName} knows about these and will be`);
					r.push(App.UI.DOM.makeElement("span", `overjoyed.`, "hotpink"));
					r.push(`${He} will miss ${his} ${children}, but ${he} expected that.`);
					slave.devotion += 4;
				} else if (slave.devotion > 20) {
					r.push(`${slave.slaveName} will naturally miss ${his} ${children}, but will`);
					r.push(App.UI.DOM.makeElement("span", `take comfort`, "hotpink"));
					r.push(`in the hope that ${his} 后代将拥有更好的生活。`);
					slave.devotion += 4;
				} else {
					r.push(`${slave.slaveName} 会自然地对与……分离心存一些怨恨 ${his} ${children}, 但这应被这样的希望所平衡： ${his} 后代将拥有更好的生活。`);
					slave.devotion += 4;
				}
			}
			V.citizenOrphanageTotal += numBeingBorn;
			App.Events.addNode(el, r);

			return el;
		}

		function eliteResponse() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`这 ${childrenAre} sent to be raised by the ${societalElite}, to be brought up as`);
			if (numBeingBorn > 1) {
				r.push(`future members`);
			} else {
				r.push(`a future member`);
			}
			r.push(`他们对世界的愿景。`);
			if (!slaveDead) {
				if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
					r.push(`${slave.slaveName} 没有透露任何回应的迹象。`);
				} else if (slave.devotion > 95) {
					r.push(`${slave.slaveName} will`);
					r.push(App.UI.DOM.makeElement("span", `worship you utterly`, "hotpink"));
					r.push(`for this.`);
					slave.devotion += 6;
				} else if (slave.devotion > 50) {
					r.push(`${slave.slaveName} 明白这对于奴隶的后代来说是最好的结局，并且将会`);
					r.push(App.UI.DOM.makeElement("span", `overjoyed.`, "hotpink"));
					slave.devotion += 6;
				} else if (slave.devotion > 20) {
					r.push(`${slave.slaveName} will miss ${his} ${children}, but will be`);
					r.push(App.UI.DOM.makeElement("span", `very grateful,`, "hotpink"));
					r.push(`since ${he}'ll 明白这对于奴隶母亲来说是最好的结局。`);
					slave.devotion += 6;
				} else {
					r.push(`${slave.slaveName} will resent being separated from ${his} ${children}, but`);
					r.push(App.UI.DOM.makeElement("span", `should understand and be grateful`, "hotpink"));
					r.push(`这是这里可能出现的最好结果。`);
					slave.devotion += 6;
				}
			}
			V.nextButton = "Back";
			App.Utils.updateUserButton();
			App.Events.addNode(el, r);
			return el;
		}

		function futaResponse() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`这 ${childrenAre} 交给她们的父亲——扶她姐妹们抚养。`);
			if (burstCheck(slave)) {
				r.push(`你建议她们先放松一段时间，别急着再生孩子。`);
			} else if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
				r.push(`${slave.slaveName} 对此事没有什么想法。`);
			} else {
				r.push(`${slave.slaveName} is overjoyed that ${his} ${children} will follow in`);
				if (numBeingBorn > 1) {
					r.push(`their`);
				} else {
					r.push(`its`);
				}
				r.push(`parent's footsteps.`);
				slave.devotion += 4;
			}

			App.Events.addNode(el, r);
			return el;
		}

		function privatelyResponse() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`这 ${childrenAre} 被送去私下抚养，培养成`);
			if (numBeingBorn > 1) {
				r.push(`future high class citizens.`);
			} else {
				r.push(`一名未来的上流社会公民。`);
			}
			if (!slaveDead) {
				if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
					r.push(`${slave.slaveName} 没有透露任何回应的迹象。`);
				} else if (slave.devotion > 95) {
					r.push(`${slave.slaveName} will`);
					r.push(App.UI.DOM.makeElement("span", `worship you utterly`, "hotpink"));
					r.push(`for this.`);
					slave.devotion += 6;
				} else if (slave.devotion > 50) {
					r.push(`${slave.slaveName} 明白这对奴隶的后代来说是最好的可能结果，并且会`);
					r.push(App.UI.DOM.makeElement("span", `overjoyed.`, "hotpink"));
					slave.devotion += 6;
				} else if (slave.devotion > 20) {
					r.push(`${slave.slaveName} will miss ${his} ${children}, but will be`);
					r.push(App.UI.DOM.makeElement("span", `very grateful,`, "hotpink"));
					r.push(`since ${he}'ll 明白这对于奴隶母亲来说是最好的结局。`);
					slave.devotion += 6;
				} else {
					r.push(`${slave.slaveName} will resent being separated from ${his} ${children}, but`);
					r.push(App.UI.DOM.makeElement("span", `should understand and be grateful`, "hotpink"));
					r.push(`这是这里可能出现的最好结果。`);
					slave.devotion += 6;
				}
			}
			r.push(`这 ${children} 将由私人抚养，接受专家照护与辅导，这是一笔昂贵的开销。`);
			V.privateOrphanageTotal += numBeingBorn;
			App.Events.addNode(el, r);
			return el;
		}

		function auctionResponse() {
			const r = [];
			const el = new DocumentFragment();
			babyCost = random(-12, 100);
			if (slave.prematureBirth === 1) {
				babyCost = random(-32, 40);
			}
			r.push(`${His} ${(numBeingBorn > 1) ? `babies were` : `baby was`} sold for`);
			if (numBeingBorn > 1) {
				r.push(`a total of`);
			}
			if (slave.prematureBirth === 1) {
				r.push(App.UI.DOM.makeElement("span", `${cashFormat(numBeingBorn * (50 + babyCost))},`, "yellowgreen"));
				r.push(`价格低廉，因为照顾它们会增加额外成本。`);
			} else {
				r.push(App.UI.DOM.makeElement("span", `${cashFormat(numBeingBorn * (50 + babyCost))}.`, "yellowgreen"));
			}
			if (!slaveDead) {
				if (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll > 0) {
					r.push(`${slave.slaveName} 没有能力理解你所做的事。`);
				} else if (slave.devotion > 95) {
					r.push(`${slave.slaveName} 如此强烈地依恋着你的思绪，以至于即使你已经退出了对……的关心 ${his} ${children}, ${he} still truly believes you are doing ${him} an honor.`);
				} else if (slave.devotion > 50) {
					r.push(`${slave.slaveName} is`);
					r.push(App.UI.DOM.makeElement("span", `deeply hurt`, "mediumorchid"));
					r.push(`by your sudden decision to sell ${his} ${children} instead of having`);
					if (numBeingBorn > 1) {
						r.push(`them`);
					} else {
						r.push(`it`);
					}
					r.push(`cared for. ${His} trust in your words`);
					r.push(App.UI.DOM.makeElement("span", `wavers`, "gold"));
					r.push(`as ${he} thinks of ${his} ${children}'s future.`);
					slave.trust -= 5;
					slave.devotion -= 5;
				} else if (slave.devotion > 20) {
					r.push(`${slave.slaveName} is`);
					r.push(App.UI.DOM.makeElement("span", `devastated`, "mediumorchid"));
					r.push(`by your sudden decision to sell ${his} ${children} instead of having`);
					if (numBeingBorn > 1) {
						r.push(`them`);
					} else {
						r.push(`it`);
					}
					r.push(`cared for. ${His} mind struggles to comprehend`);
					r.push(App.UI.DOM.makeElement("span", `such betrayal.`, "gold"));
					slave.trust -= 10;
					slave.devotion -= 10;
				} else {
					r.push(`For a moment, ${slave.slaveName} thought ${he} 在你身上看到了一丝善意;`);
					r.push(App.UI.DOM.makeElement("span", `${he} was clearly wrong.`, "mediumorchid"));
					r.push(`${His} mind struggles to comprehend`);
					r.push(App.UI.DOM.makeElement("span", `why ${he} 竟然会想到去信任这样的人。`, "gold"));
					slave.trust -= 30;
					slave.devotion -= 30;
				}
			}
			cashX(numBeingBorn * (50 + babyCost), "babyTransfer");
			App.Events.addNode(el, r);
			return el;
		}

		return el;
	}

	function birthPostpartum() {
		const el = document.createElement("p");
		numBeingBorn = babiesBeingBorn.length;
		if (birthStorm) {
			WombFlush(slave);
			slave.broodmother = 0;
		} else if (slave.broodmother > 0) {
			slave.preg = WombMaxPreg(slave);
			if (slave.broodmotherCountDown > 0 && slave.womb.length > 0) { // TODO: do we really finished?
				slave.broodmotherCountDown = 38 - WombMinPreg(slave); // age of most new (small) fetus used to correct guessing of remained time.
				slave.preg = 0.1;
				slave.pregType = 0;
			}
		} else if (slave.womb.length > 0) { // Not broodmother, but still has babies, partial birth case.
			slave.preg = WombMaxPreg(slave); // now we use most advanced remained fetus as base.
			slave.pregSource = slave.womb[0].fatherID; // in such case it's good chance that there is different father also.
		} else {
			slave.preg = 0;
			if (!assignmentVisible(slave) && rulesDemandContraceptives(slave, V.defaultRules)) {
				slave.contraceptives = 1;
			}
			slave.pregType = 0;
			slave.pregSource = 0;
			slave.pregKnown = 0;
			if (slave.geneticQuirks.fertility + slave.geneticQuirks.hyperFertility >= 4) {
				slave.pregWeek = -2;
			} else if (slave.geneticQuirks.hyperFertility > 1) {
				slave.pregWeek = -3;
			} else {
				slave.pregWeek = -4;
			}
		}
		SetBellySize(slave);
		if (slave.birthsTat > -1) {
			slave.birthsTat++;
			el.append(`孩子的临时纹身已被${his} ${ordinalSuffix(slave.birthsTat)}永久婴儿纹身取代。`);
			cashX(forceNeg(V.modCost), "slaveMod", slave);
		}
		return el;
	}

	function birthCritical() {
		const el = document.createElement("p");
		const r = [];
		const wl = slave.womb.length;
		numBeingBorn = babiesBeingBorn.length;
		if (slave.health.health <= -100 || slaveDead) {
			if (!slaveDead) {
				r.push(`在试图恢复期间，${slave.slaveName}`);
				r.push(App.UI.DOM.makeElement("span", `passes away`, "red"));
				r.push(`from complications.`);
			}

			r.push(`${His} 的身体在分娩时受到了致命损伤。`);

			const fathers = [];
			for (const baby of slave.womb) {
				if (baby.fatherID === SID.GENERIC) {
					fathers.push("an unknown father");
				} else if (baby.fatherID === SID.PC) {
					if (V.PC.dick !== 0) {
						fathers.push("your magnificent dick");
					} else {
						fathers.push("your powerful sperm");
					}
				} else if (baby.fatherID === SID.CITIZEN) {
					fathers.push("你的生态建筑中热切的市民");
				} else if (baby.fatherID === SID.FORMERMASTER) {
					fathers.push("你前任主人的强效种子");
				} else if (baby.fatherID === SID.ARCOWNER) {
					fathers.push("another arcology owner");
				} else if (baby.fatherID === SID.CLIENT) {
					fathers.push("你的一位客户");
				} else if (baby.fatherID === SID.ELITE) {
					fathers.push(`the ${societalElite}`);
				} else if (baby.fatherID === SID.LAB) {
					fathers.push("your own design");
				} else if (baby.fatherID === SID.ANIMAL) {
					fathers.push("one of your animals");
				} else if (baby.fatherID === SID.FUTA) {
					fathers.push("a Futanari Sister");
				} else if (baby.fatherID === SID.RAPIST) {
					fathers.push("a rapist");
				} else {
					const babyDaddy = findFather(baby.fatherID);
					if (babyDaddy) {
						if (babyDaddy.ID === slave.ID) {
							fathers.push(`${his} own sperm`);
						} else if (babyDaddy.dick === 0) {
							fathers.push(`${babyDaddy.slaveName} 的强效种子`);
						} else {
							fathers.push(`${babyDaddy.slaveName}的阳刚阴茎和睾丸`);
						}
					} else {
						fathers.push("an unknown father");
					}
				}
			}
			const fathersReduced = removeDuplicates(fathers);
			if (wl > 0) {
				if (wl === 1) {
					r.push(`One baby`);
				} else {
					r.push(`${wl} babies`);
				}
				r.push(`${toSentence(fathersReduced)}创造的生命随${him}一同死去，太过年幼无法存活。`);
				r.push(deadBabiesResponse(wl));
			}

			if (numBeingBorn > 0) { // this needs to include ALL children born from this batch, incubated ones included.
				r.push(`但是 ${his}`);
				if (wl > 0) {
					r.push(`other`);
				}
				r.push(`offspring`);
				if (numBeingBorn > 1) {
					r.push(`are`);
				} else {
					r.push(`is`);
				}
				r.push(`很健康，所以${his}的传承将延续下去。`);
			}

			App.Events.addNode(el, r);
			el.append(horrifiedSlaves(slave));
			slaveDead = 1;
		} else {
			slave.induce = 0;
		}
		return el;
	}

	function implantImplant() {
		const el = document.createElement("div");
		el.id = "bir";
		App.UI.DOM.appendNewElement("div", el, `由于${he}已经接受了手术且${his}身体已经拉伸，可以通过可填充植入物保留${his}怀孕的外观。`, "note");

		el.append(
			App.UI.DOM.link(
				"Do it.",
				() => {
					const result = document.createElement("div");
					const r = [];
					surgeryDamage(slave, 10);
					result.append(`安装腹部植入物相对简单。利用${his}的身体和内脏已经适应怀孕这一事实，可以大幅增大植入物的初始尺寸。手术和恢复后，${He}看起来仍会像怀孕一样。`);
					if (slave.devotion > 50) {
						r.push(`${He}离开手术室时，${his}的肚子仍然非常隆起，因此知道你将某物放入${his}的子宫，替换了${his}先前的自然怀孕。${He}是`);
						r.push(App.UI.DOM.makeElement("span", `curious`, "hotpink"));
						r.push(`关于植入体的细节，并急切地等待看到最终结果。`);
						slave.devotion += 4;
					} else if (slave.devotion >= -20) {
						r.push(`${He}离开手术室时，${his}的肚子仍然非常隆起，因此知道你将某物放入${his}的子宫，替换了${his}先前的自然怀孕。${He}理解${his}作为奴隶生活的现实，但${he}对现在存在于${his}子宫中的东西仍感到惊讶。${He}是`);
						r.push(App.UI.DOM.makeElement("span", `sensibly fearful`, "gold"));
						r.push(`你对${his}身体的全部支配权。`);
						slave.trust -= 5;
					} else {
						r.push(`${He}离开手术室时，${his}的肚子仍然非常隆起，因此知道你将某物放入${his}的子宫，替换了${his}先前的自然怀孕。${He}并不真正理解${his}作为奴隶生活的现实，因此${he}的`);
						r.push(App.UI.DOM.makeElement("span", `terrified and angry`, "mediumorchid"));
						r.push(`at the potential that ${he}'s been turned in some sort of freak. Even after what has been implanted into ${his} womb is explained to ${him}, ${he} is no less defiant; though ${he} 欣慰的是该手术是可逆的，并没有真正造成永久性损伤。 ${He} is`);
						r.push(App.UI.DOM.makeElement("span", `sensibly fearful`, "gold"));
						r.push(`你对${his}身体的全部支配权。`);
						slave.trust -= 5;
						slave.devotion -= 5;
					}
					slave.bellyImplant = Math.floor(beforeSize);
					if (slave.bellyImplant > 800000 && V.arcologies[0].FSTransformationFetishistResearch > 0) {
						slave.bellyImplant = 800000;
					} else if (slave.bellyImplant > 130000 && V.arcologies[0].FSTransformationFetishistResearch < 1) {
						slave.bellyImplant = 130000;
					}
					slave.preg = -2;
					SetBellySize(slave);
					App.Events.addNode(result, r);
					jQuery(`#${dispositionId}`).empty().append(result);
				}
			)
		);

		return el;
	}

	function scarring() {
		cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
		surgeryDamage(slave, 10);
		App.Medicine.Modification.removeScar(slave, "belly", "c-section");
		return ``;
	}

	function broodmotherBirth() {
		const el = document.createElement("p");
		const birthScene = random(1, 100);
		let r = [];
		const tempSub = getSlave(slave.subTarget);
		const HGL = App.Entity.facilities.headGirlSuite.employeesIDs().size;
		let his2;
		let He2;
		let he2;
		let him2;
		const {HeU, hisU, heU, himU, himselfU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
		const children = slave.pregType > 1 ? `children` : `child`;
		const childrenAre = slave.pregType > 1 ? `children are` : `child is`;
		const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 在过程中因高潮而抽搐` : ``;
		const firstText = (slave.counter.birthsTotal === 0) ? `${his} first` : `this week's`;

		if (random(1, 2) === 1) {
			// at assignment else in halls/etc

			switch (slave.assignment) {
				case Job.REST:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 被扶回 ${his} 的床并被脱光衣服，然后躺了进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 被鼓励继续休息。`);
								if (hasAnyArms(slave)) {
									r.push(`${He} 让 ${his} ${hands} 横贯 ${his} 中部依旧巨大的穹顶；至`);
								} else {
									r.push(`为了`);
								}
								r.push(`对 ${him} 而言，怀孕与分娩是再平常不过的事。`);
							} else {
								r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
								r.push(clothingBirth());
								r.push(`${He} 在 ${his} 仍然巨大的腹部下方摸索着寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就将 ${firstText} 的婴儿拉到 ${his} 的乳房上，并继续休息。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床并被脱光衣服，然后躺了进去。${He}让${himself}感到舒适，并开始帮助${firstText}分娩${UH}宝宝。${His}的孩子被立刻带走，${he}被鼓励继续休息。${He}翻了个身${(hasAnyArms(slave)) ? `, cradling ${his} heavily rounded middle,` : ``} and dozes off.`);
							} else {
								r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
								r.push(clothingBirth());
								r.push(`${He}努力捡起${firstText}的孩子，将他们放在为${him}准备的摇篮里。${He}被扶去洗澡，而你的仆人们则清理现场并带走${his}的孩子。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 被鼓励继续休息。`);
								if (hasAnyArms(slave)) {
									r.push(`${He} 让 ${his} ${hands} 横贯 ${his} 中部依旧巨大的穹顶；至`);
								} else {
									r.push(`为了`);
								}
								r.push(`对 ${him} 而言，怀孕与分娩是再平常不过的事。`);
							} else {
								r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
								r.push(clothingBirth());
								r.push(`${He} 在 ${his} 仍然巨大的腹部下方摸索着寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就将 ${firstText} 的婴儿拉到 ${his} 的乳房上，并继续休息。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${firstText} baby${UH}. ${His} child is promptly taken and ${he} 被鼓励继续休息。 ${He} rolls over${(hasAnyArms(slave)) ? `, cradling ${his} heavily rounded middle,` : ``} and dozes off.`);
							} else {
								r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
								r.push(clothingBirth());
								r.push(`${He} 努力将 ${firstText} 的孩子抱起，放在为 ${him} 准备的摇篮里。${He} 把 ${his} 身体仍然非常怀孕的身躯从床上抬起来，去洗澡，而你的仆人则清理房间并带走 ${his} 的孩子。`);
							}
						}
					}
					break;
				case Job.SUBORDINATE:
					if (tempSub) {
						({his2, he2} = getPronouns(tempSub).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (slave.subTarget === 0) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床铺，脱下衣服后钻进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 休息了一会儿后，又回到你等待的奴隶身边。`);
							} else {
								r.push(`在为你的其他奴隶服务时，${slave.slaveName}的羊水破了，但这并未阻止${him}继续${his}的任务。`);
								r.push(clothingBirth());
								r.push(`刚出生 ${firstText} 婴儿，就有一个鸡巴被塞进 ${his} 张开的、仍然非常怀孕的`);
								if (slave.mpreg === 1) {
									r.push(`asshole`);
								} else {
									r.push(`pussy`);
								}
								r.push(`当${he}将${his}的孩子带到${his}的乳房上时`);
							}
						} else if (slave.subTarget === -1) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床铺，脱下衣服后钻进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 休息了一会儿后，又回到你等待的奴隶身边。`);
							} else if (slave.career === "a breeding bull") {
								r.push(`在让另一个奴隶怀孕时，${slave.slaveName} 的羊水破了，但这并没有阻止 ${him} 继续 ${his} 的任务。即使奴隶努力从 ${his} 劳动的身体下逃开，${firstText} 的婴儿痛苦地被拉伸得 ${him} 非常宽，${he} 仍然继续着性交。${He} 在 ${his} 孩子出生时将 ${his} 的种子种下。`);
							} else {
								r.push(`在让一位准妈妈怀孕时，${slave.slaveName} 的羊水破了，但这并没有阻止奴隶接受 ${his} 的种子。只有在 ${he} 精液射出后，${he} 才被允许将 ${firstText} 的孩子带到 ${his} 的乳房边。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被${tempSub.slaveName}领到一间私密房间，以便${he2}可以`);
								if (canSee(tempSub)) {
									r.push(`watch.`);
								} else {
									r.push(`be present.`);
								}
								r.push(`本能地，${he}开始将${firstText}婴儿推出去，对${his}观看的观众漠不关心。${His}孩子被立刻带走，而${tempSub.slaveName}则急切地扑向${his}那无助且仍然怀孕的身体。`);
							} else {
								r.push(`在为${tempSub.slaveName}服务时，${slave.slaveName}的羊水破了，但这丝毫没有阻止${him}继续${his}的任务。`);
								r.push(clothingBirth());
								r.push(`${firstText}的孩子刚一出生，${he}就回去伺候${his}的主人了。`);
							}
						}
					} else {
						if (slave.subTarget === 0) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}回到${his}的床边，脱下衣服后钻进床里。${He}让${himself}感到舒适，并开始为${firstText}分娩${UH}婴儿。${His}孩子被立刻带走，${he}休息了一会儿后，又回到了等待着你的奴隶们身边。`);
							} else {
								r.push(`在服侍您的其他奴隶时，${slave.slaveName}的羊水破了，导致${him}立刻想要中断。然而，一只手迅速勾住${his}沉重的孕腹，${he}被拉回另一名奴隶的胯间。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`${He}获准花一点时间准备把${firstText}的孩子送走，然后再回去取悦你的其他奴隶。`);
							}
						} else if (slave.subTarget === -1) {
							if (slave.career === "a breeding bull") {
								r.push(`在让另一个奴隶怀孕的同时，${slave.slaveName}的羊水破了，但这并没有阻止${him}继续${his}的任务。在分娩的痛苦中进行性交有些困难，但${he}出色地完成了${his}的工作，在${his}孩子出生的同时，也种下了${firstText}的种子。`);
							} else {
								r.push(`在让一位准妈妈受孕时，${slave.slaveName}的羊水破了，迫使${him}与那名奴隶分开。`);
								if (canAchieveErection(slave)) {
									r.push(`他们看到 ${his}坚硬的阴茎反复射精，因为推动出 ${his}婴儿的刺激而看得津津有味。`);
								} else {
									r.push(`他们看着 ${him} 在推出 ${his} 个婴儿的同时喷射精液，场面相当精彩。`);
								}
								humiliation = 1;
								r.push(`${He} 获准花一点时间安顿 ${firstText} 的孩子送去别处，然后再回来给等候的奴隶正式授精。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被${tempSub.slaveName}带到一间私密房间，以便${he2}可以`);
								if (canSee(tempSub)) {
									r.push(`watch.`);
								} else {
									r.push(`be present.`);
								}
								r.push(`不情愿地，${he}开始推出${firstText}的婴儿，完全清楚${tempSub.slaveName}的 ${(tempSub.fetish === "pregnancy") ? `hungry gaze` : `amused gaze`}${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 但很快就沉溺于来自 ${his} orgasmic birth` : ``}。${His} 孩子立刻被抱走，${tempSub.slaveName} 急切地扑向 ${his} 疲惫且仍然大腹便便的身体。`);
								humiliation = 1;
							} else {
								r.push(`在为${tempSub.slaveName}服务时，${slave.slaveName}的水破了，导致${him}立即试图挣脱。${His} dom急切地观看${his2}怀孕的sub所经历的痛苦。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`${tempSub.slaveName}接走要送走的新生儿，随后回来，抚摸着${his}仍然巨大的肚子隆起，并把${his2}胯部直接压到${his2}精疲力竭的顺从者脸上。`);
							}
						}
					}

					break;
				case Job.WHORE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床并被脱光衣服后滑入床中。本能地，${he}开始将${firstText}的婴儿推出去。${His}的孩子被立刻带走，${he}休息了一会儿后返回${his}的工作，继续作为怀孕的妓女。`);
							} else {
								r.push(`在试图用${his}怀孕的身体吸引顾客时，${slave.slaveName}的羊水破了。`);
								r.push(clothingBirth());
								r.push(`${He}努力将${firstText}的孩子带到${his}的乳房，而${he}继续从事卖淫活动，对${he}刚刚为${his}的顾客提供的免费表演毫无察觉。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床并被脱光衣服，然后躺了进去。${He}让${himself}感到舒适，并开始接生${firstText}的宝宝${UH}。${His}的孩子立刻被带走，${he}休息了一会后，又回到${his}的工作中，继续作为怀孕的妓女工作。`);
							} else {
								r.push(`当${his}挺着孕肚试图招揽顾客时，${slave.slaveName}的羊水破了，浸湿了${him}。${He}试图找个安全的地方分娩，却发现根本不可能。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`${He}躺在地上，精疲力尽，身上满是看${him}的那群男人射出的精液，直到${he}恢复得足够好，将${his}仍然怀孕的身体扶起来，并带走${firstText}的孩子送去别处。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}回到${his}的床边，脱光衣服后躺了进去。本能地，${he}开始将${firstText}的婴儿推出去。${His}的孩子立刻被带走，${he}休息了一会后，又回到${his}的工作中，继续作为怀孕的妓女工作。`);
							} else {
								r.push(`在试图用${his}怀孕的身体吸引顾客时，${slave.slaveName}的羊水破了。`);
								r.push(clothingBirth());
								r.push(`${He}努力将${firstText}的孩子带到${his}的乳房，而${he}继续从事卖淫活动，对${he}刚刚为${his}的顾客提供的免费表演毫无察觉。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。${He} 让 ${himself} 舒服地躺下，并开始帮助 ${firstText} 生下 ${UH} 宝宝。${His} 的孩子被立刻带走，${he} 休息了一会后，又回到 ${his} 的工作，继续当一名怀孕的妓女。`);
							} else {
								r.push(`在试图用 ${his} 怀孕的身躯吸引顾客时，${slave.slaveName} 的羊水破了，弄湿了 ${him}。${He} 尝试找一个安全的地方生产，却发现 ${his} 的道路被一群醉醺醺的男子挡住了。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`${He} 躺在地上，精疲力尽，身上满是围观 ${him} 的一群男人射出的精液，直到 ${he} 恢复到足以将 ${his} 仍然怀孕的身体扶起，并带走 ${firstText} 的孩子送去别处。`);
							}
						}
					}
					break;

				case Job.PUBLIC:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 被扶回 ${his} 的床并被脱光衣服后躺了进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 休息了一会后，又回到与公众共享 ${his} 怀孕身体的状态。`);
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着一位市民的阴茎时，${slave.slaveName} 的羊水在上面破了。他没有停下，而是将 ${his} 的身体从自己身上推开。本能地，${he} 开始将 ${firstText} 的婴儿推出去，对谁可能在看着 ${his} 光着的屁股毫不在意。${He} 将 ${his} 的孩子带到 ${his} 的乳房上，然后去寻找下一个市民的阴茎。`);
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在${his}的屁股里接受市民的阴茎时，${slave.slaveName}的羊水破了。${He}似乎没有减慢的迹象，所以他允许${him}重新调整位置并继续。本能地，${he}开始将${firstText}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。他因为${him}而强烈地射精，并在${he}努力绕到${his}孩子身边时，给了${him}一记屁股拍，此时${his}的肚子仍然非常隆起。一旦${he}将${his}的孩子带到${his}的乳房处，${he}便去寻找下一个市民的阴茎。`);
								} else if (birthScene > 40) {
									r.push(`在舔舐市民的阴道时，${slave.slaveName}的羊水破了。 ${He}没有放慢速度的迹象，因此她允许${him}重新调整位置并继续。`);
									r.push(clothingBirth());
									r.push(`市民泼水到${his}脸上，${he}努力伸手去够${firstText}宝宝，此时${his}的肚子仍然非常隆起。一旦${he}将${his}孩子带到${his}的乳房，${he}便去寻找下一个市民的阴道。`);
								} else {
									r.push(`${slave.slaveName}给一名市民口交时，${slave.slaveName}的羊水破了。${He}没有放慢的迹象，于是他让${him}调整姿势继续。`);
									r.push(clothingBirth());
									r.push(`他射精到${his}喉咙里，${he}努力伸手去够${firstText}宝宝，此时${his}的肚子仍然非常隆起。一旦${he}将${his}孩子带到${his}的乳房，${he}便去寻找下一个市民的阴茎。`);
								}
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床，脱光衣服后躺了进去。${He}让${himself}感到舒适，并开始帮助${firstText}分娩${UH}宝宝。${His}的孩子立刻被带走，${he}休息片刻后，又回到与公众共享${his}怀孕身体中。`);
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着一位市民的 dick 时，${slave.slaveName} 的羊水破了。${He} 焦急地试图挣脱，但他抓住了 ${his} 的臀部，将 ${him} 撞回下去。他非常享受 ${his} 收缩的 cunt，然后将 ${him} 推开，站在 ${him} 上面，开始手淫。很快，${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的 baby${UH}。${He} 无法隐藏发生在 ${his} 腿之间的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他射在${his}起伏不定、仍然大腹便便的身体上，然后继续前行，留下${him}恢复并接走${his}孩子送走。`);
									humiliation = 1;
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在将 dick 插入一位市民的 ${his} 的 ass 时，${slave.slaveName} 的羊水破了。${He} 焦急地试图挣脱，但他抓住了 ${his} 的臀部，狠狠地撞向 ${him}。很快，${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的 baby${UH}。${He} 无法隐藏发生在 ${his} 腿之间的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他因为 ${him} 而强烈射精，并给了 ${him} 一个打屁股的耳光，当 ${he} 倒在 ${his} 仍然怀孕的肚子上并滑到 ${his} 的一侧时。${He} 快速地将 ${his} 的孩子聚集起来，准备送走。`);
									humiliation = 1;
								} else if (birthScene > 40) {
									r.push(`在舔一个市民的阴道时，${slave.slaveName}的羊水破了。${He}拼命想挣脱，但她抓住了${his}的头，将${him}的头又撞回她的胯部。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`她偶然发现了${his}的脸，然后帮助${his}仍然怀孕的身体倒在地上后离开了。当${he}恢复过来时，${he}迅速将${firstText}的孩子带走并送走。`);
								} else {
									r.push(`在吮吸一名公民的阴茎时，${slave.slaveName}的羊水破了。${He}拼命想抽身，但他抓住${his}的头，把${him}猛地按回自己的胯间。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`他把${his}按倒在地上，然后让${him}倒在地上后离开了。当${he}恢复过来并扶起${his}仍然怀孕的身体时，${he}迅速将${firstText}的孩子带走并送走。`);
								}
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}回到${his}的床上，脱掉衣服后钻了进去。本能地，${he}开始推出${firstText}的婴儿。${His}的孩子被立刻带走，${he}休息了一会儿后返回，与公众一起分享${his}怀孕的身体。`);
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着一位市民的阴茎时，${slave.slaveName} 的羊水在上面破了。他没有停下，而是将 ${his} 的身体从自己身上推开。本能地，${he} 开始将 ${firstText} 的婴儿推出去，对谁可能在看着 ${his} 光着的屁股毫不在意。${He} 将 ${his} 的孩子带到 ${his} 的乳房上，然后去寻找下一个市民的阴茎。`);
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在${his}的屁股里接受市民的阴茎时，${slave.slaveName}的羊水破了。${He}似乎没有减慢的迹象，所以他允许${him}重新调整位置并继续。本能地，${he}开始将${firstText}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。他因为${him}而强烈地射精，并在${he}努力绕到${his}孩子身边时，给了${him}一记屁股拍，此时${his}的肚子仍然非常隆起。一旦${he}将${his}的孩子带到${his}的乳房处，${he}便去寻找下一个市民的阴茎。`);
								} else if (birthScene > 40) {
									r.push(`在舔舐市民的阴道时，${slave.slaveName}的羊水破了。 ${He}没有放慢速度的迹象，因此她允许${him}重新调整位置并继续。`);
									r.push(clothingBirth());
									r.push(`市民泼水到${his}脸上，${he}努力伸手去够${firstText}宝宝，此时${his}的肚子仍然非常隆起。一旦${he}将${his}孩子带到${his}的乳房，${he}便去寻找下一个市民的阴道。`);
								} else {
									r.push(`${slave.slaveName}给一名市民口交时，${slave.slaveName}的羊水破了。${He}没有放慢的迹象，于是他让${him}调整姿势继续。`);
									r.push(clothingBirth());
									r.push(`他射精到${his}喉咙里，${he}努力伸手去够${firstText}宝宝，此时${his}的肚子仍然非常隆起。一旦${he}将${his}孩子带到${his}的乳房，${he}便去寻找下一个市民的阴茎。`);
								}
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。${He} 让 ${himself} 舒服地躺下，开始帮助 ${firstText} 生下 ${UH} 婴儿。${His} 孩子立刻被带走，${he} 休息了一会后，又回到公众面前，与 ${his} 怀孕的身体共享。`);
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着一位市民的 dick 时，${slave.slaveName} 的羊水破了。${He} 焦急地试图挣脱，但他抓住了 ${his} 的臀部，将 ${him} 撞回下去。他非常享受 ${his} 收缩的 cunt，然后将 ${him} 推开，站在 ${him} 上面，开始手淫。很快，${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的 baby${UH}。${He} 无法隐藏发生在 ${his} 腿之间的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他射在${his}起伏不定、仍然大腹便便的身体上，然后继续前行，留下${him}恢复并接走${his}孩子送走。`);
									humiliation = 1;
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在将 dick 插入一位市民的 ${his} 的 ass 时，${slave.slaveName} 的羊水破了。${He} 焦急地试图挣脱，但他抓住了 ${his} 的臀部，狠狠地撞向 ${him}。很快，${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的 baby${UH}。${He} 无法隐藏发生在 ${his} 腿之间的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他因为 ${him} 而强烈射精，并给了 ${him} 一个打屁股的耳光，当 ${he} 倒在 ${his} 仍然怀孕的肚子上并滑到 ${his} 的一侧时。${He} 快速地将 ${his} 的孩子聚集起来，准备送走。`);
									humiliation = 1;
								} else if (birthScene > 40) {
									r.push(`在舔舐一位市民的阴蒂时，${slave.slaveName} 的羊水破了。${He} 慌乱地试图挣脱，但 ${he} 抓住 ${his} 的头，将 ${him} 撞回她的阴部。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`她偶然发现了${his}的脸，然后帮助${his}仍然怀孕的身体倒在地上后离开了。当${he}恢复过来时，${he}迅速将${firstText}的孩子带走并送走。`);
								} else {
									r.push(`在吮吸一名公民的阴茎时，${slave.slaveName}的羊水破了。${He}拼命想抽身，但他抓住${his}的头，把${him}猛地按回自己的胯间。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`他射进${his}的喉咙，然后让${him}瘫倒在地并离开。当${he}恢复过来，撑起${his}仍然十分沉重的孕身`);
									if (hasBothLegs(slave)) {
										r.push(`to its feet,`);
									} else {
										r.push(`成站立姿势，`);
									}
									r.push(`${he} 迅速收拾好 ${firstText} 孩子准备送走。`);
								}
							}
						}
					}
					break;

				case Job.GLORYHOLE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							r.push(`由于 ${he} 无法离开 ${his} 的箱子，${he} 也不需要走太远。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 孩子很快被从箱子里取出。${He} 从未注意到，她完全专注于从荣耀孔中伸出来的那根新鲜的阴茎，以及 ${his} 仍然怀孕的腹部摩擦着墙壁的感觉。`);
						} else {
							r.push(`在透过${his}的拘束箱孔洞吮吸阴茎时，${slave.slaveName}的羊水破了。${He}丝毫没有停下吮吸送到${him}面前的阴茎的意思。`);
							r.push(clothingBirth());
							if (slave.counter.birthsTotal === 0) {
								r.push(`${His} first`);
							} else {
								r.push(`This week's`);
							}
							r.push(`孩子被迅速从盒子里取出。${He}从未注意到，完全专注于从荣耀孔中探出的新鲜阴茎，以及${his}仍然非常怀孕的腹部摩擦墙壁的感觉。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`由于 ${he} 无法离开 ${his} 的箱子，${he} 不需要走太远。${He} 迅速结束了等待，然后将 ${himself} 转移到一个稍微、但并不太多，更舒适的位置。${He} 开始对 ${firstText} 孩子${UH} 进行劳动。当 ${he} 完成后，箱子被打开，${his} 孩子被收集并带走，随后 ${he} 被命令回到吸吮的位置。`);
						} else {
							r.push(`当${slave.slaveName}透过${his}拘束箱的孔洞吮吸阴茎时，${slave.slaveName}的羊水破了。${He}迅速把阴茎吸完，然后把${himself}安置到箱子后部。`);
							r.push(clothingBirth());
							r.push(`当 ${he} 完成时，${he}`);
							if (canSee(slave)) {
								r.push(`可以发誓${he}看到了一只眼睛`);
							} else {
								r.push(`发誓${he}能感觉到有人`);
							}
							r.push(`从荣耀孔偷看，观看表演。盒子被打开，${firstText}个孩子被聚集并带走，而${he}挣扎着去够从洞里探出来的新鲜阴茎。`);
						}
					}
					break;

				case Job.MILKED:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (V.dairyPregSetting > 0) {
							r.push(`由于奶牛场是为怀孕的奶牛设计的，${he} 仍然连接在挤奶器上。${He} 对 ${his} 即将出生的婴儿表现出很少的兴趣，而是专注于 ${his} 的乳汁乳房。本能地，${he} 开始将 ${firstText} 婴儿推出去。${He} 对 ${his} 孩子被从挤奶栏中移走没有兴趣，甚至在 ${his} 仍然怀孕的身体被冲洗时也没有兴趣。`);
						} else {
							if (random(1, 20) > suddenBirth) {
								if (!canWalk(slave)) {
									r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
								} else {
									r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
								}
								r.push(`本能地，${he} 开始将 ${firstText} 婴儿推出去。${His} 孩子被立即带走，${he} 休息了一会儿后，又回到挤奶器旁以减轻 ${his} 膨胀的乳房。`);
							} else {
								r.push(`在挤奶过程中，${slave.slaveName}的羊水破了。${He}表现出很少的兴趣，继续揉捏${his}的乳房。`);
								r.push(clothingBirth());
								r.push(`${He} 对 ${firstText} 的孩子被从挤奶台移走毫无兴趣，也不关心 ${his} 仍然非常怀孕的腹部，而是完全专注于吸干 ${his} 的乳房。`);
							}
						}
					} else {
						if (V.dairyPregSetting > 0) {
							r.push(`由于奶牛场是为怀孕的奶牛设计的，${he}一直连接在挤奶器上。${He}温顺地抗议着${his}的情况，但最终还是接受了。${He}开始为${his}${firstText}生下${UH}宝宝做准备，并看到${his}的孩子被从挤奶台移走，但当${he}被冲水清洁时，很快就忘记了这件事。`);
							humiliation = 1;
						} else {
							if (random(1, 20) > suddenBirth) {
								if (!canWalk(slave)) {
									r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
								} else {
									r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
								}
								r.push(`${He} 让 ${himself} 舒服下来，并开始为 ${firstText} 生育 ${UH} 婴儿。${His} 孩子被立刻带走，${he} 休息一会儿后返回挤奶器，以减轻 ${his} 膨胀的乳房。`);
							} else {
								r.push(`在被挤奶时，${slave.slaveName}的羊水破了。${He}变换到一个舒适的姿势来生产，而挤奶者继续挤${his}的乳房。`);
								r.push(clothingBirth());
								r.push(`${He} 暂时停止挤奶，去收集 ${firstText} 名儿童以便移除，并趁机喘口气 ${his} ，然后再重新安装挤奶器，引导 ${his} 的牛奶重新开始流动。`);
							}
						}
					}
					break;

				case Job.FARMYARD:	// TODO: this needs a rewrite
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (V.farmyardPregSetting > 0) {
							r.push(`由于农场是为怀孕的奶牛设计的，${he}一直连接在挤奶器上。${He}对${his}即将到来的分娩表现出很少的兴趣，而是专注于${his}的乳房。本能地，${he}开始推出${firstText}的宝宝。${He}对${his}的孩子被从挤奶栏中带走毫无兴趣，也对${his}仍然怀孕的身体被冲水毫无兴趣。`);
						} else {
							if (random(1, 20) > suddenBirth) {
								if (!canWalk(slave)) {
									r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
								} else {
									r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
								}
								r.push(`本能地，${he} 开始将 ${firstText} 婴儿推出去。${His} 孩子被立即带走，${he} 休息了一会儿后，又回到挤奶器旁以减轻 ${his} 膨胀的乳房。`);
							} else {
								r.push(`在挤奶过程中，${slave.slaveName}的羊水破了。${He}表现出很少的兴趣，继续揉捏${his}的乳房。`);
								r.push(clothingBirth());
								r.push(`${He} 对 ${firstText} 的孩子被从挤奶台移走毫无兴趣，也不关心 ${his} 仍然非常怀孕的腹部，而是完全专注于吸干 ${his} 的乳房。`);
							}
						}
					} else {
						if (V.farmyardPregSetting > 0) {
							r.push(`由于农场是为怀孕的奶牛设计的，${he}一直连接着挤奶器。${He}温顺地抗议着${his}的情况，但最终还是接受了。${He}开始为${his}${firstText}生下${UH}宝宝做准备，并看到${his}的孩子被从挤奶台移走，但当${he}被冲水清洁时，很快就忘记了这件事。`);
							humiliation = 1;
						} else {
							if (random(1, 20) > suddenBirth) {
								if (!canWalk(slave)) {
									r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
								} else {
									r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
								}
								r.push(`${He} 让 ${himself} 舒服下来，并开始为 ${firstText} 生育 ${UH} 婴儿。${His} 孩子被立刻带走，${he} 休息一会儿后返回挤奶器，以减轻 ${his} 膨胀的乳房。`);
							} else {
								r.push(`在被挤奶时，${slave.slaveName}的羊水破了。${He}变换到一个舒适的姿势来生产，而挤奶者继续挤${his}的乳房。`);
								r.push(clothingBirth());
								r.push(`${He} 暂时停止挤奶，去收集 ${firstText} 名儿童以便移除，并趁机喘口气 ${his} ，然后再重新安装挤奶器，引导 ${his} 的牛奶重新开始流动。`);
							}
						}
					}
					break;

				case Job.FUCKTOY:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`你脱下${him}，并帮助${him}躺在你的沙发上。本能地，${he}开始将${firstText}宝宝推出体外。${His}孩子被立刻带走，${he}则安心地睡着了。你抚摸着${his}仍然怀孕的身体，直到一个仆人来帮助清理${him}。`);
							} else {
								r.push(`${slave.slaveName}心不在焉地坐在附近时，羊水破了，浸湿了${him}脚下的地板。${He}对此毫不在意，继续等着你使用${him}。`);
								r.push(clothingBirth());
								r.push(`你叫来仆人带走${firstText}的孩子并清理洒出来的东西，显然很享受眼前这一幕。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								if (slave.devotion > 20) {
									r.push(`${He} 威胁性地对你发出低语，并扭动着 ${his} 的臀部。当 ${he} 调戏时，${he} 开始将 ${firstText} 的婴儿推出 ${UH}。当 ${he} 的头部露出时，你将 ${him} 抱入怀中，紧紧地抱着 ${him}。你以温暖的怀抱抱着 ${him}，直到 ${he} 结束。`);
								} else if (slave.devotion >= -20) {
									r.push(`${He} 发出一声淫荡的呻吟，开始试图脱去${his}的衣物。你走近${him}，清了清${his}`);
									if (slave.mpreg === 1) {
										r.push(`asshole`);
									} else {
										r.push(`vagina`);
									}
									r.push(`并帮助${him}躺到沙发上，你坐在${him}旁边，抚摸${his}脆弱的身体。${He}开始将${firstText}宝宝${UH}推出去。一旦${he}完成，你给${him}一些时间来恢复${his}的呼吸。`);
								} else {
									r.push(`${He} 开始拼命乞求被带回 ${his} bed; instead you pull ${him} 朝沙发走去，然后坐下， ${him} in your lap, back against your front. Blushing thoroughly, ${he} 怯生生地抗议了一声，随后便把注意力集中在即将到来的分娩上，而不是你游移的双手。 ${He} begins to push out ${firstText} baby${UH}.`);
									humiliation = 1;
								}
								r.push(`${His} 的孩子立刻被带走，经过淋浴并换上一身干净衣服后，${he} 被搀扶着回到你的办公室${(slave.device < -20) ? ` where you are waiting to enjoy ${his} still very gravid body` : ``}.`);
							} else {
								r.push(`坐在附近时，${slave.slaveName} 破水了，吓了 ${him} 一跳。${He} 望向你寻求指示，你摇了摇头表示“不行”。未获准离开 ${he}`);
								if (slave.devotion > 50) {
									r.push(`决定给你表演一番。`);
								} else if (slave.devotion > 20) {
									r.push(`不情愿地认定在你面前分娩也没那么糟。`);
								} else {
									r.push(`${his}的宫缩越来越频繁，${his}开始恐慌起来。`);
									humiliation = 1;
								}
								r.push(clothingBirth());
								r.push(`作为表演的答谢，你扶着 ${his} 仍然十分沉重的孕体到沙发边，好让 ${he} 在回去履行 ${his} 职责前恢复一下。你叫来一名仆人带走 ${firstText} 孩子，并清理地板和你的玩具。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}回到${his}的床上，脱掉衣服后钻进床里。本能地，${he}开始将${firstText}宝宝推出去。${His}的孩子被立刻带走，${he}很快进入了满足的睡眠。直到你拖着${his}仍然怀孕的屁股从床上拉出来，询问${he}未经允许跑到哪里去了。`);
							} else {
								r.push(`${slave.slaveName}心不在焉地站在附近时，羊水破了，浸湿了${him}脚下的地板。${He}对此毫不在意，继续等着你使用${him}。`);
								r.push(clothingBirth());
								r.push(`你叫来仆人带走${firstText}的孩子并清理洒出来的东西，显然很享受眼前这一幕。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								if (slave.devotion > 20) {
									r.push(`${He}来找你，并开始慢慢地脱衣服。当${he}调情时，${he}开始将${firstText}宝宝${UH}推出去。当${he}开始分娩时，${he}将${himself}扔进你等待的臂弯中，并紧紧地抱住${himself}。你用温暖的拥抱抱着${him}，直到${he}完成。`);
								} else if (slave.devotion >= -20) {
									r.push(`${He} 走近你，开始一段很没把握的脱衣舞。当 ${he} 把 ${himself} 放到地板上开始用力时，你压过 ${him}，抚摸 ${his} 脆弱的身体。${He} 开始把 ${firstText} 婴儿${UH} 推出来。等 ${he} 结束后，你扶 ${him} 到沙发上让 ${his} 喘口气。`);
								} else {
									r.push(`${He} 试图离开你的办公室，回到${his}的床边，但${he}还没来得及溜走，你就抓住了${his}的手臂。你命令${him}脱光衣服给你表演。${he}满脸通红，怯生生地表演了一番，随后瘫倒在地板上。${He}开始把${firstText}的宝宝${UH}挤出来。`);
									humiliation = 1;
								}
								r.push(`${His}的孩子被立即带走，在淋浴并换上一身干净衣服后，${he}摇摇摆摆地走回你的办公室${(slave.devotion < -20) ? ` where you are waiting to enjoy ${his} still very gravid body` : ``}.`);
							} else {
								r.push(`站在附近时，${slave.slaveName} 破水了，吓了 ${him} 一跳。${He} 望向你寻求指示，你摇了摇头表示“不行”。未获准离开 ${he}`);
								if (slave.devotion > 50) {
									r.push(`决定给你表演一番。`);
								} else if (slave.devotion > 20) {
									r.push(`不情愿地认定在你面前分娩也没那么糟。`);
								} else {
									r.push(`${his}的宫缩越来越频繁，${his}开始恐慌起来。`);
									humiliation = 1;
								}
								r.push(clothingBirth());
								r.push(`作为表演的答谢，你扶着 ${his} 仍然十分沉重的孕体坐到沙发上，好让 ${he} 在回去履行 ${his} 职责前恢复一下。你叫来一名仆人带走 ${firstText} 孩子，并清理地板和你的玩具。`);
							}
						}
					}
					break;

				case Job.CONFINEMENT:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							r.push(`由于${he}被关在牢房里，${he}不需要走太远。本能地，${he}开始将${firstText}婴儿推出去。${His}孩子被立刻带走，随后在${his}仍然怀孕的躯体和牢房被冲洗之后，${he}被送回隔离室。`);
						} else {
							r.push(`在禁闭中等待时，${slave.slaveName}的羊水破了。${He}摆出分娩姿势。`);
							r.push(clothingBirth());
							r.push(`${He} 努力去够 ${firstText} 的孩子，孩子还紧紧贴在 ${his} 肥硕的腹部上，然后重新依偎在 ${his} 的乳房上等待。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`由于${he}被关在牢房里，${he}不需要走太远。不情愿地，${he}开始将${firstText}的婴儿${UH}推出去。${His}的孩子立刻被带走，随后在${his}仍然怀孕的身躯和牢房被冲洗之后，${he}被送回隔离室。`);
							humiliation = 1;
						} else {
							r.push(`${slave.slaveName} 被潮湿的感觉唤醒，随后是紧缩感，从 ${his} 的昏沉中苏醒。${He} 滚到一边，紧紧抓住 ${his} 怀孕的腹部，因为另一次紧缩感席卷了 ${his} 的身体。`);
							r.push(clothingBirth());
							r.push(`${He} 抱起 ${firstText} 的孩子，紧紧搂在怀里，知道很快会有人来把孩子从 ${him} 身边带走。`);
						}
					}
					break;

				case Job.QUARTER:
				case Job.HOUSE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进床里。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 休息了一会儿后，又回到了 ${his} 的角色，即你永远怀孕的女仆。`);
						} else {
							if (birthScene > 50) {
								r.push(`在给奴隶口交服务时，${slave.slaveName}的羊水破了。${He}无视这一情况，继续工作。`);
								r.push(clothingBirth());
								r.push(`奴隶对这场表演反应非常强烈，把 ${him} 推开，让 ${him} 去清理 ${his} 的混乱。相反，${he} 把 ${firstText} 的孩子拉到 ${his} 的乳房上直到`);
								if (S.Stewardess) {
									r.push(S.Stewardess.slaveName);
								} else if (V.HeadGirlID !== 0) {
									r.push(S.HeadGirl.slaveName);
								} else {
									r.push(V.assistant.name);
								}
								r.push(`朝${him}大喊，让${his}挪开那没用的孕屁股。`);
							} else {
								r.push(`在擦洗顶层公寓地板时，${slave.slaveName} 的羊水破了。${He} 转身清理这摊新的液体，全然不顾这意味着什么。`);
								r.push(clothingBirth());
								r.push(`与其清理${he}制造的新混乱，${he}将${firstText}孩子拉到${his}的乳房直到`);
								if (S.Stewardess) {
									r.push(S.Stewardess.slaveName);
								} else if (V.HeadGirlID !== 0) {
									r.push(S.HeadGirl.slaveName);
								} else {
									r.push(V.assistant.name);
								}
								r.push(`朝${him}大喊，让${his}挪开那没用的孕屁股。`);
							}
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He} 返回 ${his} 的床铺，脱下衣服后钻进床里。${He} 让 ${himself} 舒服地躺下，并开始帮助 ${firstText} 诞下 ${UH} 婴儿。${His} 孩子立刻被带走，${he} 休息片刻后，又回到了 ${his} 的角色，即你永远怀孕的女仆。`);
						} else {
							if (birthScene > 50) {
								r.push(`在为一名奴隶口交时，${slave.slaveName}的羊水破了。${He}拼命想抽身，但他们抓住${his}的头，迫使${him}回到胯间。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`奴隶对这场表演反应非常强烈，将 ${him} 一把推开，让 ${him} 去清理 ${his} 弄出的混乱。${He} 急忙试图清理混乱，并在之前收集 ${firstText} 孩子`);
								if (S.Stewardess) {
									r.push(S.Stewardess.slaveName);
								} else if (V.HeadGirlID !== 0) {
									r.push(S.HeadGirl.slaveName);
								} else {
									r.push(`anyone`);
								}
								r.push(`冲${him}大喊，怪${him}拖着${his}怀孕的屁股磨蹭。`);
							} else {
								r.push(`在擦拭豪宅地板时，${slave.slaveName} 的羊水破了。${He} 对于无法清理 ${his} 溢出的液体感到惊慌，但 ${his} 加重的宫缩迫使 ${him} 找到一个隐蔽的地方分娩。`);
								r.push(clothingBirth());
								r.push(`在进入……的视线之前，${he}接上${firstText}的孩子，小心地离开${his}的藏身处`);
								if (S.Stewardess) {
									r.push(`那个怒目而视的${S.Stewardess.slaveName}。${His}的孩子立刻被带走`);
								} else if (V.HeadGirlID !== 0) {
									r.push(`那个怒目而视的${S.HeadGirl.slaveName}。${His}的孩子立刻被带走`);
								} else {
									r.push(`一名怒目而视的奴隶。${His}的孩子立刻被其他仆人带走了`);
								}
								r.push(`在关于优先事项和时间管理的讲座之后，鉴于${his}持续怀孕和可预测的分娩周期。`);
							}
						}
					}
					break;

				case Job.MASTERSUITE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								if (V.masterSuiteUpgradePregnancy === 1) {
									r.push(`${He} 正在协助进入分娩室，脱去衣物，并被扶到专用椅子上。本能地，${he} 开始将 ${firstText} 婴儿推出去。${His} 孩子被立即带走，洗完澡并换上干净衣服后，${he} 被送回`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`主卧套房的主房间。`);
									}
								} else {
									r.push(`在努力脱下衣服并跌坐在房间各处的椅子之一后，${he}准备生产。本能地，${he}开始将${firstText}婴儿推出去，对可能在${him}观看的人毫不在意。${His}孩子被立刻带走，经过洗澡和换上干净的衣服后，${he}被帮助回到`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`${his} usual spot.`);
									}
								}
							} else {
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`在主卧的大床上等待你回来时，${slave.slaveName}的羊水破了，把床单彻底浸湿。${he}没有理会这片狼藉，换了个更舒服的姿势。`);
									r.push(clothingBirth());
									r.push(`${He}努力接近${firstText}名约${his}岁仍怀有身孕的女性，在将孩子带到${his}的乳房并重新开始${his}的等待之前。`);
									if (S.Concubine) {
										r.push(`${S.Concubine.slaveName}大发雷霆，命令把${his}的孩子弄走，并把${his}仍然大着肚子的屁股强行赶下床，好在你回来之前把床清理干净。`);
									}
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`在主套房的fuckpit最底层，${slave.slaveName}的羊水破了。虽然${he}没有停止性交，但使用${him}的fucktoys停止了，并将${him}从坑里拖出来生产。本能地，${he}开始将${firstText}婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。对${his}的孩子没有丝毫犹豫，${he}又滑回了fuckpit。`);
								} else {
									r.push(`在主卧等待你回来时，${slave.slaveName}的羊水破了。${He}毫不在意，继续茫然地等待着。`);
									r.push(clothingBirth());
									r.push(`${He}努力去够${firstText}孩子，孩子在${his}仍然怀孕的身躯周围，然后将孩子带到${his}的乳房上，并继续${his}的等待。`);
									if (S.Concubine) {
										r.push(`${S.Concubine.slaveName}愤怒地下令把${his}的孩子带走，并把${his}仍大着肚子的屁股彻底清洗干净，然后才等你回来。`);
									}
								}
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								if (V.masterSuiteUpgradePregnancy === 1) {
									r.push(`${He}被帮助进入分娩室，被脱光衣服，并被协助到专用椅子上。发现它非常舒适，${he}开始将${firstText}婴儿${UH}推出去。${His}孩子被立即带走，洗完澡并换上新衣服后，${he}又被送回来`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`主卧套房的主房间。`);
									}
								} else {
									r.push(`在努力脱下衣服并跌坐在房间各处的椅子之一后，${he}准备生产。${He}感到舒适并开始将${firstText}婴儿${UH}推出。${His}孩子被立即带走，洗完澡并换上干净的衣服后，${he}被送回`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`${his} preferred spot.`);
									}
								}
							} else {
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`在主卧的大床上等您回来时，${slave.slaveName}的羊水破了，把床单彻底浸湿。${He}迅速把${himself}从床上移开，叫来一名仆役，然后倒在地上。`);
									r.push(clothingBirth());
									r.push(`等${firstText}的孩子被移走、${his}仍十分庞大的身体被清理干净、床单换过之后，${he}被扶回床上休养，等候您回来。`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`在参与fuckpit狂欢时，${slave.slaveName}的羊水破了。${He}恳求被放出坑外，但其他的fucktoys将${him}拉回坑内，并摆好姿势让${him}在生产的同时取悦他们。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`一旦这些性玩具对仍然非常怀孕的新母亲施虐结束，他们就把${firstText}的孩子交给助手，并将${him}拉入怀抱，让${him}恢复${his}的力量。`);
								} else {
									r.push(`在主卧里等您回来时，${slave.slaveName}的羊水破了。${He}试图前往备好的区域，却没能把${himself}从${he}正在玩的玩具中拉出来。${he}开始临盆时，${He}叫仆役赶快过来。`);
									r.push(clothingBirth());
									r.push(`仆人接过${firstText}的孩子，搀扶着${his}依旧十分沉重的身体坐到垫子上，休养着等候你回来。`);
									if (canDoAnal(slave) && slave.anus > 0) {
										r.push(`经过一番努力，${he}将震动的 dildo 从${his}的肛门中推出`);
									} else {
										r.push(`随着局势逐渐平息，${he}终于设法关闭了黏在${his}大腿根部的子弹震动器`);
									}
									r.push(`在安顿下来小睡之前。`);
								}
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								if (V.masterSuiteUpgradePregnancy === 1) {
									r.push(`${He}进入分娩室，脱下衣服，并让${himself}坐在专用椅子上。本能地，${he}开始推出${firstText}婴儿。${His}孩子被立即带走，洗完澡并换上干净的衣服后，${he}返回`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`主卧套房的主房间。`);
									}
								} else {
									r.push(`${He}脱去衣物，在房间里众多座位上随便挑了一处坐下。本能地，${he}开始把${firstText}的孩子往外推，不在意有谁正看着${him}。${His}的孩子很快被抱走，淋浴并换上干净衣服后，${he}回到`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`${his} usual spot.`);
									}
								}
							} else {
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`在主卧的大床上等待你回来时，${slave.slaveName}的羊水破了，把床单彻底浸湿。${he}没有理会这片狼藉，换了个更舒服的姿势。`);
									r.push(clothingBirth());
									r.push(`${He}努力接近${firstText}名约${his}岁仍怀有身孕的女性，在将孩子带到${his}的乳房并重新开始${his}的等待之前。`);
									if (S.Concubine) {
										r.push(`${S.Concubine.slaveName}大发雷霆，命令把${his}的孩子弄走，并把${his}仍然大着肚子的屁股强行赶下床，好在你回来之前把床清理干净。`);
									}
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`在主套房的fuckpit最底层，${slave.slaveName}的羊水破了。虽然${he}没有停止性交，但使用${him}的fucktoys停止了，并将${him}从坑里拖出来生产。本能地，${he}开始将${firstText}婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。对${his}的孩子没有丝毫犹豫，${he}又滑回了fuckpit。`);
								} else {
									r.push(`在主卧等待你回来时，${slave.slaveName}的羊水破了。${He}毫不在意，继续茫然地等待着。`);
									r.push(clothingBirth());
									r.push(`${He}努力去够${firstText}孩子，孩子在${his}仍然怀孕的身躯周围，然后将孩子带到${his}的乳房上，并继续${his}的等待。`);
									if (S.Concubine) {
										r.push(`${S.Concubine.slaveName}愤怒地下令把${his}的孩子带走，并把${his}仍大着肚子的屁股彻底清洗干净，然后才等你回来。`);
									}
								}
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								if (V.masterSuiteUpgradePregnancy === 1) {
									r.push(`${He} 进入分娩室，脱掉衣服，并将 ${himself} 安置在专用椅子上。发现椅子非常舒适，${he} 开始推出 ${firstText} 的婴儿${UH}。${His} 的孩子立刻被带走，洗完澡并换上干净的衣服后，${he} 返回到`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`主卧套房的主房间。`);
									}
								} else {
									r.push(`${He} 脱掉衣服，坐在房间里的一个座位上。${He} 舒服地坐下，开始推出 ${firstText} 的婴儿${UH}。${His} 的孩子立刻被带走，洗完澡并换上干净的衣服后，${he} 返回到`);
									if (V.masterSuiteUpgradeLuxury === 1) {
										r.push(`your big bed.`);
									} else if (V.masterSuiteUpgradeLuxury === 2) {
										r.push(`the fuckpit.`);
									} else {
										r.push(`${his} preferred spot.`);
									}
								}
							} else {
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`在主卧的大床上等候你回来时，${slave.slaveName}的羊水破了，把床单彻底浸湿。${He}迅速把${himself}移下床，唤来仆人，随后自己跪倒在地。`);
									r.push(clothingBirth());
									r.push(`等${firstText}的孩子被抱走、${his}依旧十分沉重的身体被清理干净、床单也换过之后，${he}爬回床上，休养着等候你回来。`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`在参与fuckpit狂欢时，${slave.slaveName}的羊水破了。${He}试图爬出坑，但其他的fucktoys将${him}拉回坑中，并摆好姿势让${him}在分娩的同时为她们提供快感。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`一旦这些性玩具对疲惫的人完成折磨`);
									if (slave.counter.birthsTotal === 0) {
										r.push(`new`);
									} else {
										r.push(`brood`);
									}
									r.push(`母亲，他们把${his}的孩子交给帮手，把${him}拉进怀里拥抱，好让${him}恢复${his}力气。`);
								} else {
									r.push(`在主卧里等您回来时，${slave.slaveName}的羊水破了。${He}试图前往备好的区域，却没能把${himself}从${he}正在玩的玩具中拉出来。${he}开始临盆时，${He}叫仆役赶快过来。`);
									r.push(clothingBirth());
									r.push(`仆人接过${firstText}的孩子，搀扶着${his}依旧十分沉重的身体坐到垫子上，休养着等候你回来。`);
									if (canDoAnal(slave) && slave.anus > 0) {
										r.push(`经过一番努力，${he}将震动的 dildo 从${his}的肛门中推出`);
									} else {
										r.push(`随着局势逐渐平息，${he}终于设法关闭了黏在${his}大腿根部的子弹震动器`);
									}
									r.push(`在安顿下来小睡之前。`);
								}
							}
						}
					}
					break;

				case Job.CLUB:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 被一群热情的顾客搀扶到俱乐部后方的私人房间。本能地，${he} 开始将 ${firstText} 的婴儿推出去，对 ${his} 的观众毫不在意。${His} 的孩子被立刻带走，经过清洁和换上新衣服后，观众被允许尽情地对待 ${his} 仍然怀孕的身体。`);
							} else {
								r.push(`${slave.slaveName} 正在炫耀 ${his} 怀孕的身体，并尽 ${he} 所能吸引市民。在 ${his} 的一次调情中，${his} 的羊水破了，浸湿了地板。尽管 ${He} 的状况，${his} 仍然继续调情，直到 ${his} 的宫缩将 ${him} 拖倒在地上。`);
								r.push(clothingBirth());
								r.push(`多名公民把 ${his} 仍然大腹便便的身体拉进一个小隔间，以便挑逗 ${his} 疲惫的身体，同时擦干地板并抱走 ${firstText} 孩子。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 被几个忍不住想碰 ${him} 的顾客搀扶到俱乐部后方的私人房间。${He} 将 ${himself} 放在一位顾客的腿上，开始帮助 ${firstText} 生下婴儿，享受着 ${his} 观众${UH} 的关注。${His} 的孩子被立刻带走，${he} 邀请观众尽情享受 ${his} 仍然怀孕的身体。`);
							} else {
								if (slave.fetish === "humiliation") {
									r.push(`${slave.slaveName} 正在炫耀 ${his} 怀孕的身躯，并试图通过 "跳舞" 来吸引市民，尽 ${he} 所能，同时还故意撩人。在 ${his} 一次 "舞蹈" 中，${his} 的羊水破了，弄湿了地板。${He} 向人群喊叫，为 ${his} 即将开始的新表演加油助威。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`当 ${firstText} 孩子被带走时，${he} 在几位被 ${his} 激动的旁观者帮助下被带入了后方的房间。`);
								} else {
									r.push(`${slave.slaveName} 正在炫耀 ${his} 怀孕的身躯，并试图通过 "跳舞" 来吸引市民，尽 ${his} 身为 ${him} 的能力所能做到的。在 ${his} 一次舞蹈中，${his} 的羊水破了，弄湿了地板。${He} 急忙试图寻找帮助离开，但只找到一双双抚摸 ${his} 身体的手。${He} 被一群期待表演的男子迅速拉进了一间侧房，为他们即将观看的 ${he} 表演做准备。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`只有当 ${his} 最后一位顾客在 ${his} 仍然怀孕的身躯上射精后，${he} 才被允许去接 ${firstText} 的孩子并坐下。${He} 与 ${his} 的新生儿共度了一小会儿，直到仆人来将它带走。`);
								}
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}走向俱乐部后方的一个私人房间，那里挤满了热情的顾客。本能地，${he}开始将${firstText}的婴儿推出去，对${his}的观众毫不在意。${His}的孩子被立刻带走，经过清洁和换上新衣服后，观众被允许尽情地对待${his}仍然怀孕的身体。`);
							} else {
								r.push(`${slave.slaveName}正在炫耀${his}怀孕的身体，并试图通过跳舞以及${he}所能做到的一切来吸引市民。在${his}的一次舞蹈中，${his}的羊水破了，浸湿了舞池。尽管${He}的状况，${his}仍然继续跳舞，直到${his}的宫缩将${him}拖到地板上。`);
								r.push(clothingBirth());
								r.push(`几名市民把 ${his} 仍怀着身孕的身体拉进隔间，好趁着舞池被擦干、${firstText} 孩子被带走的空当，戏弄 ${his} 疲惫不堪的身体。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}走向俱乐部后方的一个私人房间，身边跟着几位刚刚忍不住想碰${him}的顾客。${He}将${himself}安置在一位顾客的腿上，开始生下${firstText}的婴儿，沉浸在${his}观众${UH}的关注中。${His}的孩子被立刻带走，${he}邀请观众尽情享受${his}仍然怀孕的身体。`);
							} else {
								if (slave.fetish === "humiliation") {
									r.push(`${slave.slaveName} 正在炫耀 ${his} 怀孕的身躯，并尽 ${he} 所能跳舞以吸引市民，同时时不时露出 ${his} 的大腿和乳头。在 ${his} 的一次舞蹈中，${his} 的羊水破了，浸湿了舞池。${He} 向人群喊叫，为 ${his} 即将开始的新表演助兴。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`当${firstText}的孩子被从舞池中带走时，${his}仍然怀孕的身形在几位${his}激动的旁观者的帮助下被带入了后方的房间。`);
								} else {
									r.push(`${slave.slaveName} 正在炫耀 ${his} 怀孕的身躯，并尽 ${he} 所能跳舞以吸引市民。在 ${his} 的一次舞蹈中，${his} 的羊水破了，浸湿了舞池。${He} 急忙试图避开公众的视线，却发现有人正抚摸 ${his} 的身体。${He} 被一群男人迅速拉进侧室，他们迫不及待地想观看 ${he} 即将为他们表演的节目。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`只有当 ${his} 的最后一位顾客在 ${his} 仍非常怀孕的身躯上射精后，${he} 才被允许去接 ${firstText} 的孩子并坐下。${He} 与 ${his} 的新生儿共度片刻，随后仆人前来将孩子带走。`);
								}
							}
						}
					}

					break;
				case Job.CHOICE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床上，脱光衣服后躺了进去。本能地，${he}开始将${firstText}的婴儿推出去。${His}的孩子被立刻带走，短暂休息后，${he}等待有人帮助${his}仍然怀孕的身体去完成${his}下一项工作，已经忘记了${he}是选择它的。`);
							} else {
								r.push(`${slave.slaveName}被一阵强烈的宫缩从${his}恍惚中惊醒。${He}一只手抚过${his}腹部，此时又一阵宫缩席卷而过。`);
								r.push(clothingBirth());
								r.push(`${He}在${his}仍然巨大的腹部下摸索着寻找${firstText}的新生儿。一旦${he}找到它，${he}就把它拉到${his}的乳房上，继续等待有人告诉${him}接下来该做什么。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床上，脱光衣服后躺了进去。${He}让${himself}感到舒适，并开始帮助${firstText}分娩${UH}的婴儿。${His}的孩子被立刻带走，短暂休息后，${he}回到思考对于一个仍然怀孕的女孩来说，哪项任务最合适。`);
							} else {
								r.push(`在决定${his}的岗位时，${slave.slaveName}破水了。由于来不及赶到准备好的产房，${he}把${himself}拉进一个僻静的角落分娩。`);
								r.push(clothingBirth());
								r.push(`${He}聚集${firstText}孩子并恢复${his}体力，这时一名仆人找到了${him}并收集了${his}婴儿。${He}决定在这一天剩下的时间里休息，然后再回去思考对一个仍然怀孕的女孩来说，什么任务最合适。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}回到${his}的床边，脱掉衣服后钻进被窝。本能地，${he}开始将${firstText}婴儿推出去。${His}孩子被立刻带走，短暂休息后，${he}又开始在公寓里蹒跚行走。`);
							} else {
								r.push(`${slave.slaveName}被一阵强烈的宫缩从${his}恍惚中惊醒。${He}一只手抚过${his}腹部，此时又一阵宫缩席卷而过。`);
								r.push(clothingBirth());
								r.push(`${He}在${his}仍然巨大的腹部下翻找着，寻找${his}新生儿。一旦${he}找到它，${he}就把它带到${his}的乳房上，然后继续等待有人告诉${him}接下来该做什么。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床，脱下衣服后钻进去。${He} 让 ${himself} 舒服地躺下，并开始帮助 ${firstText} 生下 ${UH} 婴儿。${His} 孩子立刻被带走，短暂休息后，${he} 返回并思考着一个仍然怀孕的女孩最适合接受什么任务。`);
							} else {
								if (slave.fetish === "humiliation") {
									r.push(`在 penthouse 漫步决定 ${his} 的位置时，${slave.slaveName} 的羊水破了。察觉到机会，${he} 摇摇晃晃地走向最近的阳台，俯瞰城市。${He} 喊叫起来，确保所有人的目光都集中在 ${him} 上，看接下来会发生什么。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`${He}抱起${firstText}孩子，恢复${his}体力，然后找个仆人把孩子交出去。${He}决定当天余下时间都休息，之后再回去琢磨什么任务对一个仍大着肚子的女孩来说最丢人。`);
								} else {
									r.push(`在顶层公寓里徘徊，决定${his}的岗位时，${slave.slaveName}的羊水破了。由于无法及时赶到准备好的产房，${he}找了个僻静的角落分娩。`);
									r.push(clothingBirth());
									r.push(`${He} 抱起 ${firstText} 的孩子，恢复 ${his} 力气，然后找到一个仆人把孩子交给对方。${He} 决定当天余下的时间都休息，之后再回来决定对那个仍怀着沉重身孕的女孩来说什么任务最合适。`);
								}
							}
						}
					}

					break;
				case Job.SPA:
					if (S.Attendant) {
						({he2, him2} = getPronouns(S.Attendant).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName}带领${him}到一个专为分娩设计的特殊水池。一旦${he}安全地与${him2}一起在水中，`);
							} else {
								r.push(`${He} 被带到专为分娩设计的特殊水池。等 ${he} 安全入水，与 ${his} 助手在一起后，`);
							}
							r.push(`${he} 开始将 ${firstText} 婴儿推出体外，对在一旁观看的照护者 ${his} 毫无反应。${His} 的孩子立刻被带走，随后在清洁 ${his} 仍然怀孕的身体后，${he} 被带回水疗中心。`);
						} else {
							r.push(`在水疗池中浸泡时，${slave.slaveName}的羊水破了。当${he}开始为${himself}接生做准备时，`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName}把${him}从水池里拉出来，怒视着${him}。`);
							} else {
								r.push(`其他沐浴者好奇地观看着。`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${firstText}的孩子很快被擦干，${he}开始给婴儿哺乳。一名仆人很快过来把${his}的孩子带走。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName}护送${him}到一个专为分娩设计的特殊水池。一旦${he}安全地与${him2}一起在水中，`);
							} else {
								r.push(`${He} 被护送到一个专为分娩设计的特殊水池。等 ${he} 安全入水，与 ${his} 助手在一起后，`);
							}
							r.push(`${he} 开始娩出 ${firstText} 婴儿，`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`在过程中因高潮而抽搐并被`);
							}
							r.push(`在${his}看护人的协助下。${His}孩子被迅速带走，而在清洗了${his}依旧十分圆鼓的孕身之后，${he}被送回水疗室。`);
						} else {
							if (!canWalk(slave)) {
								r.push(`在好好泡澡前于更衣室换衣服时，${slave.slaveName}的羊水破了。${He}急忙去找人帮${him}，但只找到好奇的围观者。`);
							} else {
								r.push(`在去更衣室准备好好泡个澡时，${slave.slaveName} 破水了。${He} 匆忙赶进更衣室，却发现里面异常拥挤。`);
							}
							r.push(`别无选择之下，${he}摆出了分娩姿势。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`其他在场的几名奴隶帮助 ${him} 照料 ${firstText} 的孩子，而其余的人则一边看这场表演一边自慰取乐。`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName} 被骚动吸引过来，把其他奴隶赶出去，并扶新妈妈去一间私人休息室放松。`);
							} else {
								r.push(`很快一名仆人到来，把${his}的孩子带走，${he}被引入浴室清洗并放松。`);
							}
						}
					}
					break;

				case Job.NURSERY:		// TODO: this needs a rewrite
					if (V.MatronID !== 0) {
						({he2, him2} = getPronouns(S.Matron).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							if (V.MatronID !== 0) {
								r.push(`${S.Matron.slaveName}带领${him}到一个专为分娩设计的特殊水池。一旦${he}安全地与${him2}一起在水中，`);
							} else {
								r.push(`${He} 被带到专为分娩设计的特殊水池。等 ${he} 安全入水，与 ${his} 助手在一起后，`);
							}
							r.push(`${he}开始将${firstText}婴儿推出去，对在一旁观看的照看者${his}毫不在意。${His}孩子被立刻带走，随后在清理了${his}仍然怀孕的身体后，${he}又被送回育婴室。`);
						} else {
							r.push(`在育儿室的池中浸泡时，${slave.slaveName}的羊水破了。当${he}开始为${himself}接生做准备时，`);
							if (V.MatronID !== 0) {
								r.push(`${S.Matron.slaveName}把${him}从泳池里拉出来，并瞪着${him}。`);
							} else {
								r.push(`其他沐浴者好奇地观看着。`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${firstText}的孩子很快被擦干，${he}开始给婴儿哺乳。一名仆人很快过来把${his}的孩子带走。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							if (V.MatronID !== 0) {
								r.push(`${S.Matron.slaveName}护送${him}到一个专为分娩设计的特殊水池。一旦${he}安全地与${him2}一起在水中，`);
							} else {
								r.push(`${He} 被护送到一个专为分娩设计的特殊水池。等 ${he} 安全入水，与 ${his} 助手在一起后，`);
							}
							r.push(`${he} 开始娩出 ${firstText} 婴儿，`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`在过程中因高潮而抽搐并被`);
							}
							r.push(`在${his}看护人的协助下。${His}孩子被迅速带走，而在清洗了${his}依旧十分圆鼓的孕身之后，${he}被送回育儿室。`);
						} else {
							if (!canWalk(slave)) {
								r.push(`在好好泡澡前于更衣室换衣服时，${slave.slaveName}的羊水破了。${He}急忙去找人帮${him}，但只找到好奇的围观者。`);
							} else {
								r.push(`在去更衣室准备好好泡个澡时，${slave.slaveName} 破水了。${He} 匆忙赶进更衣室，却发现里面异常拥挤。`);
							}
							r.push(`别无选择之下，${he}摆出了分娩姿势。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`其他在场的几名奴隶帮助 ${him} 照料 ${firstText} 的孩子，而其余的人则一边看这场表演一边自慰取乐。`);
							if (V.MatronID !== 0) {
								r.push(`${S.Matron.slaveName} 被骚动吸引过来，把其他奴隶赶出去，并扶新妈妈去一间私人休息室放松。`);
							} else {
								r.push(`很快一名仆人到来，把${his}的孩子带走，${he}被引入浴室清洗并放松。`);
							}
						}
					}
					break;

				case Job.SCHOOL:
					if (S.Schoolteacher) {
						({he2, his2} = getPronouns(S.Schoolteacher).appendSuffix("2"));
					}
					if (!canWalk(slave)) {
						if (random(1, 20) > suddenBirth) {
							r.push(`在${his}之前的几周内已收到通知`);
							if (slave.counter.birthsTotal === 0) {
								r.push(`first`);
							} else {
								r.push(`regular`);
							}
							r.push(`分娩时，${he}被扶到教室前面并脱光衣服；${he}在这堂课中被用作教学辅助。${he}脸涨得通红，开始努力生下${firstText}的婴儿，完全清楚其他学生正全神贯注地盯着。`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`然而，${he}很快便忘记了观众，因为接连不断的高潮击中了${him}。`);
							}
							r.push(`${His}的孩子很快被带走，经过清洗并换上干净衣服后，${he}被扶回${his}的座位。${He}忍不住`);
							if (canSee(slave)) {
								r.push(`注意到班级在${his}的生殖器上做的一些详细笔记。`);
							} else {
								r.push(`无意中听到一些关于 ${his} 仍十分明显的孕态身材的下流评论。`);
							}
							humiliation = 1;
						} else {
							r.push(`在${V.schoolroomName}的一堂课上，${slave.slaveName}的羊水破了。由于${he}不能离开课堂，${he}努力尝试${his}来抑制${firstText}宝宝即将到来的出生。${He}没能控制住，一阵特别强烈的宫缩引发了一声足以引起所有学生注意的呻吟。`);
							humiliation = 1;
							r.push(clothingBirth());
							if (S.Schoolteacher) {
								r.push(`${S.Schoolteacher.slaveName}因${his2}的课程被打断而暴怒，把${his}仍然大着肚子的屁股从课堂上拖走，连同${his}刚出生的孩子。`);
							} else {
								r.push(`${He}抱起${his}的新生儿，很快在别人搀扶下离开了教室。`);
							}
							r.push(`${He} 能感觉到所有目光都在看着 ${him} 离开。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`在${his}之前的几周内已收到通知`);
							if (slave.counter.birthsTotal === 0) {
								r.push(`first`);
							} else {
								r.push(`regular`);
							}
							r.push(`分娩课上，${he} 走到教室前方并脱去衣服；${he} 被用作这节课的教学辅助。${he} 满脸通红，开始努力分娩 ${firstText} 的婴儿，完全清楚其他学生正全神贯注地盯着。`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`然而，${he}很快便忘记了观众，因为接连不断的高潮击中了${him}。`);
							}
							r.push(`${His} 的孩子立刻被带走，经过清洗并换上一身干净衣服后，${he} 回到 ${his} 的座位。${He} 忍不住`);
							if (canSee(slave)) {
								r.push(`注意到班级在${his}的生殖器上做的一些详细笔记。`);
							} else {
								r.push(`无意中听到一些关于 ${his} 仍十分明显的孕态身材的下流评论。`);
							}
							humiliation = 1;
						} else {
							r.push(`在${V.schoolroomName}的一堂课上，${slave.slaveName}的羊水破了。由于${he}不能离开课堂，${he}努力尝试${his}来抑制${firstText}宝宝即将到来的出生。${He}没能控制住，一阵特别强烈的宫缩引发了一声足以引起所有学生注意的呻吟。`);
							humiliation = 1;
							r.push(clothingBirth());
							if (S.Schoolteacher) {
								r.push(`${S.Schoolteacher.slaveName}因${his2}的课程被打断而大为恼火，将${him}连同${his}刚出生的孩子一起赶出了课堂。`);
							} else {
								r.push(`${He}抱起${his}的新生儿，很快为${himself}告假离开了教室。`);
							}
							r.push(`${He}能感觉到所有目光都盯着${his}仍然十分隆起的腹部。`);
						}
					}
					break;

				case Job.CLASSES:
					if (random(1, 20) > suddenBirth) {
						r.push(`或者${he}本来会这么做，如果${V.assistant.name}允许的话。由于${he}不能离开课堂，${he}试图用${his}最大的努力来阻止即将到来的诞生，但助理还是注意到了。由于计划不周，尤其是这将会成为${his}生活中每周都会发生的事情，${his}的诞生将被转为直播。${he}满脸通红，开始着手生产${firstText}婴儿，努力用${his}最大的努力来隐藏${his}的羞耻。`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`然而，${he}很快便忘记了观众，因为接连不断的高潮击中了${him}。`);
						}
						r.push(`分娩让${he}精疲力尽，${his}孩子被带走给${himself}清理时，${he}获准短暂休息，随后课程继续。`);
						humiliation = 1;
					} else {
						r.push(`在${V.assistant.name}的一堂课上，${slave.slaveName}的羊水破了。由于${he}不能离开课堂，${he}努力尝试${his}阻止即将到来的分娩，但你的助手注意到了这一切。由于计划不周，尤其是这在${his}的生活中每周都会发生一次，${he}被禁止离开。此外，${his}的分娩将被转为直播。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`分娩后筋疲力尽的${he}获准短暂休息，${firstText}的孩子则被抱去`);
						if (!canWalk(slave)) {
							r.push(`be cleaned`);
						} else {
							r.push(`clean ${himself}`);
						}
						r.push(`在课程继续之前站起身。`);
					}
					break;

				case Job.BROTHEL:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被一群热心的顾客搀扶到妓院后方的私人房间。本能地，${he}开始将${firstText}的婴儿推出去，对${his}的观众毫不在意。${His}的孩子被立刻带走，经过清洁和换上新衣服后，观众被允许随意对待${his}仍然怀孕的身体。`);
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着顾客的阴茎时，${slave.slaveName}的羊水破了在他身上。他没有停下，反而将${his}的身躯从自己身上推开。本能地，${he}开始将${firstText}的婴儿推出去，对谁可能在观看${his}裸露的下体毫不在意。${He}将${his}的孩子带到${his}的乳房前，然后寻找下一个顾客的阴茎。`);
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在${his}的屁股里接受顾客的阴茎时，${slave.slaveName}的羊水破了。${He}似乎没有放慢速度的迹象，所以他允许${him}重新调整位置并继续。本能地，${he}开始将${firstText}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。他因为${him}而强烈地射精，并在${he}努力够到${his}围绕着${his}仍然非常怀孕的腹部的婴儿时，给了${him}一记屁股拍。一旦${he}将${his}的婴儿带到${his}的乳房上，${he}就去寻找下一个顾客的阴茎。`);
								} else if (birthScene > 40) {
									r.push(`在舔舐顾客的阴道时，${slave.slaveName}的羊水破了。 ${He}没有放慢速度的迹象，因此她允许${him}重新调整位置并继续。`);
									r.push(clothingBirth());
									r.push(`顾客泼了${his}一脸水，${he}努力够到${firstText}围绕着${his}仍然非常怀孕的腹部的婴儿。一旦${he}将${his}的婴儿带到${his}的乳房上，${he}就去寻找下一个顾客的阴道。`);
								} else {
									r.push(`${slave.slaveName}给一名顾客口交时，${slave.slaveName}的羊水破了。${He}没有放慢的迹象，于是他让${him}调整姿势继续。`);
									r.push(clothingBirth());
									r.push(`他射精到${his}的喉咙里，${he}努力够到${firstText}围绕着${his}仍然非常怀孕的腹部的婴儿。一旦${he}将${his}的婴儿带到${his}的乳房上，${he}就去寻找下一个顾客的阴茎。`);
								}
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`几名花了相当可观价钱来享受这一刻的客人，把 ${He} 扶到了妓院后面的一个包间。`);
								if (slave.devotion > 20) {
									r.push(`${He} 将 ${himself} 放在顾客的腿上，并开始为 ${firstText} 生育婴儿，享受着 ${his} 观众${UH} 的关注。${His} ${childrenAre} 被迅速带走，${he} 招呼观众欣赏 ${his} 仍然怀孕的身体。`);
								} else if (slave.devotion >= -20) {
									r.push(`${He} 犹豫不决地开始摆出姿势，但其中一位顾客抓住了 ${him} by the swollen waist and pulls ${him} onto his lap. ${He} winces as his dick slips over ${his} 露出的胯部，却无力阻止 ${firstText} baby from being born. ${He} hates that the first thing ${his} 孩子会碰到的是勃起的阴茎; a bitter reminder${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, which even ${his} powerful orgasm can't erase,` : ``} 对其未来可能遭遇的境况。 ${His} 完全出生的孩子立即被带走并 ${his} clients descend upon ${his} 脆弱、仍怀着沉重身孕的身体。`);
								} else {
									r.push(`${He} stands shaking, ${his} waters flowing down ${his}`);
									if (hasAnyLegs(slave)) {
										r.push(`${hasBothLegs(slave) ? `legs` : `leg`},`);
									} else {
										r.push(`body,`);
									}
									r.push(`until one of the patrons grabs ${him} by the swollen waist and pulls ${him} onto his lap. ${He} 当他的阴茎滑过时，她叫出声来 ${his} 露出的胯部，却无力阻止 ${firstText} baby from being born. ${He} hates that the first thing ${his} 孩子会碰到的是勃起的阴茎; a bitter reminder${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, which even powerful orgasm can't erase,` : ``} 关于它未来可能面临的一切。${His}完全娩出的孩子立刻被带走，${his}客户随即蜂拥扑向${his}脆弱且仍然十分大腹便便的身体。`);
								}
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着顾客的阴茎时，${slave.slaveName} 的羊水破了。${He} 狂热地试图挣脱，但他抓住了 ${his} 的臀部，将 ${him} 撞回下去。他尽情享受着 ${his} 收缩的阴道，然后将 ${him} 推开，站在 ${him} 上面手淫。很快 ${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的婴儿${UH}。${He} 无法隐藏 ${his} 腿间正在发生的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他射在${his}起伏不定、仍然大腹便便的身体上，然后继续前行，留下${him}恢复并接走${his}孩子送走。`);
									humiliation = 1;
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在将顾客的阴茎插入 ${his} 的肛门时，${slave.slaveName} 的羊水破了。${He} 狂热地试图挣脱，但他抓住了 ${his} 的臀部，狠狠地撞入 ${him}。很快 ${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的婴儿${UH}。${He} 无法隐藏 ${his} 腿间正在发生的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他因为 ${him} 而强烈射精，并给了 ${him} 一个打屁股的耳光，当 ${he} 倒在 ${his} 仍然怀孕的肚子上并滑到 ${his} 的一侧时。${He} 快速地将 ${his} 的孩子聚集起来，准备送走。`);
									humiliation = 1;
								} else if (birthScene > 40) {
									r.push(`在舔舐顾客的阴道时，${slave.slaveName}的羊水破了。${He}拼命想要挣脱，但她抓住了${his}的头，将${him}的背狠狠撞向${his}的阴部。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`她偶然发现了${his}的脸，然后帮助${his}仍然怀孕的身体倒在地上后离开了。当${he}恢复过来时，${he}迅速将${firstText}的孩子带走并送走。`);
								} else {
									r.push(`在吮吸一名顾客的阴茎时，${slave.slaveName}的羊水破了。${He}拼命想抽身，但他抓住${his}的头，把${him}猛地按回自己的胯间。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`他把${his}按倒在地上，然后让${him}倒在地上后离开了。当${he}恢复过来并扶起${his}仍然怀孕的身体时，${he}迅速将${firstText}的孩子带走并送走。`);
								}
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}走向妓院后方的一个私人房间，里面挤满了渴望的顾客。本能地，${he}开始将${firstText}的婴儿推出去，对周围的${his}观众毫不在意。${His}的孩子立刻被带走，经过清洗并换上干净的衣服后，观众们被允许尽情地对待${his}仍然怀孕的身体。`);
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着顾客的阴茎时，${slave.slaveName}的羊水破了在他身上。他没有停下，反而将${his}的身躯从自己身上推开。本能地，${he}开始将${firstText}的婴儿推出去，对谁可能在观看${his}裸露的下体毫不在意。${He}将${his}的孩子带到${his}的乳房前，然后寻找下一个顾客的阴茎。`);
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在${his}的屁股里接受顾客的阴茎时，${slave.slaveName}的羊水破了。${He}似乎没有放慢速度的迹象，所以他允许${him}重新调整位置并继续。本能地，${he}开始将${firstText}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。他因为${him}而强烈地射精，并在${he}努力够到${his}围绕着${his}仍然非常怀孕的腹部的婴儿时，给了${him}一记屁股拍。一旦${he}将${his}的婴儿带到${his}的乳房上，${he}就去寻找下一个顾客的阴茎。`);
								} else if (birthScene > 40) {
									r.push(`在舔舐顾客的阴道时，${slave.slaveName}的羊水破了。 ${He}没有放慢速度的迹象，因此她允许${him}重新调整位置并继续。`);
									r.push(clothingBirth());
									r.push(`顾客泼出的水溅到了${his}的脸上，${he}努力在${his}仍然怀孕的腹部周围寻找${his}的孩子。一旦${he}将${his}的孩子带到${his}的乳房上，${he}就会去寻找下一个顾客的阴道。`);
								} else {
									r.push(`${slave.slaveName}给一名顾客口交时，${slave.slaveName}的羊水破了。${He}没有放慢的迹象，于是他让${him}调整姿势继续。`);
									r.push(clothingBirth());
									r.push(`他顺着${his}的喉咙滑下去，而${he}努力地想要够到${his}孩子，孩子正围绕着${his}仍然非常怀孕的腹部。一旦${he}把${his}孩子带到${his}的乳房上，${he}就会去寻找下一个顾客的阴茎。`);
								}
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}在几名花了大价钱的顾客陪同下，前往妓院后方的一间私人房间，享受这一刻。`);
								if (slave.devotion > 20) {
									r.push(`${He} 将 ${himself} 放在顾客的腿上，并开始为 ${firstText} 生育婴儿，享受着 ${his} 观众${UH} 的关注。${His} ${childrenAre} 被迅速带走，${he} 招呼观众欣赏 ${his} 仍然怀孕的身体。`);
								} else if (slave.devotion >= -20) {
									r.push(`${He} 犹豫不决地开始摆出姿势，但其中一位顾客抓住了 ${him} by the swollen waist and pulls ${him} onto his lap. ${He} winces as his dick slips over ${his} 露出的胯部，却无力阻止 ${firstText} baby from being born. ${He} hates that the first thing ${his} 孩子会碰到的是勃起的阴茎; a bitter reminder${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, which even ${his} powerful orgasm can't erase,` : ``} 对其未来可能遭遇的境况。 ${His} 完全出生的孩子立即被带走并 ${his} clients descend upon ${his} 脆弱、仍怀着沉重身孕的身体。`);
								} else {
									r.push(`${He} stands shaking, ${his} waters flowing down ${his}`);
									if (hasAnyLegs(slave)) {
										r.push(hasBothLegs(slave) ? `legs` : `leg`);
									} else {
										r.push(`body,`);
									}
									r.push(`until one of the patrons grabs ${him} by the swollen waist and pulls ${him} onto his lap. ${He} 当他的阴茎滑过时，她叫出声来 ${his} 露出的胯部，却无力阻止 ${firstText} baby from being born. ${He} hates that the first thing ${his} 孩子会碰到的是勃起的阴茎; a bitter reminder${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, which even ${his} powerful orgasm can't erase,` : ``} 关于它未来可能面临的一切。${His}完全娩出的孩子立刻被带走，${his}客户随即蜂拥扑向${his}脆弱且仍然十分大腹便便的身体。`);
								}
							} else {
								if (birthScene > 80 && canDoVaginal(slave)) {
									r.push(`在骑着顾客的阴茎时，${slave.slaveName} 的羊水破了。${He} 狂热地试图挣脱，但他抓住了 ${his} 的臀部，将 ${him} 撞回下去。他尽情享受着 ${his} 收缩的阴道，然后将 ${him} 推开，站在 ${him} 上面手淫。很快 ${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的婴儿${UH}。${He} 无法隐藏 ${his} 腿间正在发生的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他射在${his}起伏不定、仍然大腹便便的身体上，然后继续前行，留下${him}恢复并接走${his}孩子送走。`);
									humiliation = 1;
								} else if (birthScene > 60 && canDoAnal(slave)) {
									r.push(`在将顾客的阴茎插入 ${his} 的肛门时，${slave.slaveName} 的羊水破了。${He} 狂热地试图挣脱，但他抓住了 ${his} 的臀部，狠狠地撞入 ${him}。很快 ${he} 将 ${his} 的腿分开，开始推出 ${firstText} 的婴儿${UH}。${He} 无法隐藏 ${his} 腿间正在发生的事情，`);
									if (slave.fetish === "humiliation") {
										r.push(`但这只会让它更令人兴奋。`);
									} else {
										r.push(`于是 ${he} 忍受着它。`);
									}
									r.push(`他因为 ${him} 而强烈射精，并给了 ${him} 一个打屁股的耳光，当 ${he} 倒在 ${his} 仍然怀孕的肚子上并滑到 ${his} 的一侧时。${He} 快速地将 ${his} 的孩子聚集起来，准备送走。`);
									humiliation = 1;
								} else if (birthScene > 40) {
									r.push(`在舔一个顾客的阴道时，${slave.slaveName}的羊水破了。${He}拼命想挣脱，但她抓住了${his}的头，将${him}的头又撞回她的胯部。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`她偶然发现了${his}的脸，然后帮助${his}仍然怀孕的身体倒在地上后离开了。当${he}恢复过来时，${he}迅速将${firstText}的孩子带走并送走。`);
								} else {
									r.push(`在吮吸一名顾客的阴茎时，${slave.slaveName}的羊水破了。${He}拼命想抽身，但他抓住${his}的头，把${him}猛地按回自己的胯间。`);
									humiliation = 1;
									r.push(clothingBirth());
									r.push(`他射进${his}的喉咙，然后让${him}瘫倒在地并离开。当${he}恢复过来，撑起${his}仍然十分沉重的孕身`);
									if (hasBothLegs(slave)) {
										r.push(`to its feet,`);
									} else {
										r.push(`成站立姿势，`);
									}
									r.push(`${he} 迅速收拾好 ${firstText} 孩子准备送走。`);
								}
							}
						}
					}

					break;
				case Job.TEACHER:
					if (!canWalk(slave)) {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He}叫来${his}教学辅助人员帮忙调整${him}的位置，以便班级可以接受关于分娩的课程。${He}开始为${firstText}的婴儿接生，完全意识到${his}在观察的学生。${He}演示了正确的分娩方式以及如何接生婴儿${(slave.geneticQuirks.uterineHypersensitivity === 2) ? ` 即使你的身体被连绵不断的高潮折磨` : ``}. ${He}在${his}孩子被带走时解释了${numBeingBorn > 1 ? "infants'" : "infant's"}的未来，并让全班短暂休息以便整理一下。他们回来后，${he}开始讲授如何做一名育母，因为总有一张好奇的脸紧盯着${his}仍然十分大腹便便的腹部。`);
							humiliation = 1;
						} else {
							r.push(`在上课时，${slave.slaveName}的羊水破了。${he}察觉到${he}无法赶到分娩区，于是选择抓住这个机会。今天的课程将是分娩。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`一旦 ${he} recovers enough, ${he} gathers ${firstText} 新生婴儿，并指示全班记下这堂课的笔记 ${he} just demonstrated before being escorted out of the classroom. All eyes are locked onto ${his} still very gravid middle; 显然，这节课需要讲讲 broodmother 及其每周的日常安排了。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`在脱衣时，${he} 迈着 ${his} 步子走到教室前方，并以 ${his} 全班都能看到的方式安顿好 ${himself}。分娩`);
							if (slave.counter.birthsTotal === 0) {
								r.push(`will be`);
							} else {
								r.push(`is`);
							}
							r.push(`在${his}的生活中这是很常见的事情，不把它融入到${his}的课程计划中是一种浪费。${He}扭动着${himself}，找到一个舒适的位置，开始为${firstText}的婴儿接生，完全意识到${his}在观察的学生。${He}演示了正确的分娩方式以及如何接生婴儿${(slave.geneticQuirks.uterineHypersensitivity === 2) ? ` 即使你的身体被连绵不断的高潮折磨` : ``}. ${He}在${his}孩子被带走时解释了${numBeingBorn > 1 ? "infants'" : "infant's"}的未来，并让全班短暂休息以便整理一下。他们回来后，${he}开始讲授如何做一名育母，因为总有一张好奇的脸紧盯着${his}仍然十分大腹便便的腹部。`);
							humiliation = 1;
						} else {
							r.push(`在上课时，${slave.slaveName}的羊水破了。${he}察觉到${he}无法赶到分娩区，于是选择抓住这个机会。今天的课程将是分娩。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`一旦${he}恢复足够，${he}便召集${firstText}刚出生的婴儿，并指示班级在离开前记录刚刚演示的课程${he}，然后将${his}的婴儿送去移除。${He}感到所有人的目光仍停留在${his}那尚未分娩的身体上，${he}蹒跚着走过。很明显，当${he}返回时，班级将需要复习有关母兽的内容。`);
						}
					}
					break;

				case Job.CONCUBINE:
					if (slave.pregSource === SID.PC && slave.relationship === -3) {
						if (random(1, 20) > suddenBirth) {
							r.push(`你确保在百忙之中抽出时间，在宠妃${wife}身边陪着${he}为你生下孩子，哪怕这`);
							if (slave.counter.birthsTotal === 0) {
								r.push(`to be`);
							}
							r.push(`每周都会发生一次。你温柔地抚摸${slave.slaveName}的身体，${he}开始将${firstText}的婴儿${UH}推出。你帮助${him}站起来，并将你的孩子抱到${his}的乳房上。你们两人依偎在一起，看着新生儿从母亲那里吸吮。由于${he}对你来说非常特别，你允许${him}在${his}的孩子被带走之前有时间挑选名字。当取回新生儿的时候，奴隶仆人惊讶地发现毯子上贴着一张名字卡。`);
							if (slave.fetish !== Fetish.MINDBROKEN) {
								r.push(`${He}不禁对${his}的主人更加忠诚，因为看到了如此感人的举动。在你离开之前，${slave.slaveName}表达了${he}觉得你的孩子非常可爱，并且${he}迫不及待地想看到下一个孩子。`);
							}
						} else {
							r.push(`你被一阵湿润的感觉和身旁一声响亮的呻吟吵醒。当你扶起你的侍妾${wife}时，${he}再也忍不住即将到来的分娩。`);
							r.push(clothingBirth());
							r.push(`当你裹住${firstText}的婴儿时，你依偎在仍然非常怀孕的${girl}身边。你将孩子带到${his}的乳房前，享受彼此的安慰，直到一名仆人来清理。由于${he}对你来说非常特别，你允许${him}有时间挑选名字，直到${his}的孩子必须被带走。奴隶仆人对你的行为感到有些惊讶，但明白你身边最亲近的人所享有的奢侈远超${hisU}的同辈。`);
						}
					} else if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被协助来到你身边。你叫${him}过来，并剥去${him}的衣服，${he}本能地开始推出${firstText}的婴儿，对你的手在四处游走毫不在意。${His}的孩子被立刻带走，经过清洁、换上新衣服，并与你共度了一段私人时光后，${he}被协助送回你的主套房。`);
							} else {
								r.push(`${slave.slaveName}捧着${his}大腹便便的肚子，等着你回来，这时${his}羊水破了。这打破了${his}的日常规律，促使${him}来找你，${he}开始艰难地寻找你。你在走廊里找到了${him}，在去你办公室的半路上，${him}正勉强忍着不让${firstText}孩子出来。你帮${him}走完剩下的路，刚好赶在太晚之前。`);
								r.push(clothingBirth());
								r.push(`抱着你的孩子，你们俩休息了一会儿，然后送走孩子，再一起度过一些更亲密的时光。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被协助来到你身边。你召唤${him}过来，并剥去${him}的衣服，${he}尽职地开始推出${firstText}的婴儿，享受你的手在四处游走和你的关注${UH}。${His}的孩子被立刻带走，经过清洁、换上新衣服，并与你共度了一段私人时光后，${he}被协助送回你的主套房。当${he}离开你的办公室时，${he}向你眨了眨眼，希望很快能再次见到你。`);
							} else {
								r.push(`${slave.slaveName} 捧着 ${his} 隆起的孕肚，等你回来，这时 ${his} 的羊水破了。见你不在场观看分娩，${he} 很失落，开始艰难地朝你爬来。等 ${he} 爬到你的办公室时，${he} 已经快要憋不住 ${his} 的孩子了。你起身迎向 ${him}，扶 ${him} 坐到沙发上，总算还来得及。`);
								r.push(clothingBirth());
								r.push(`抱着你的孩子，你们俩休息了一会儿，然后送走孩子，再一起度过一些更亲密的时光。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 在豪宅中徘徊，直到 ${he} 找到你。你叫来 ${him}，剥去 ${him} 的衣服，而 ${he} 本能地开始推出 ${firstText} 的婴儿，对你的手在四处游走毫不在意。${His} 的孩子被立刻带走，经过清洁、换上新衣服，并与你共度了一段私人时光后，${he} 返回你的主卧套房。`);
							} else {
								r.push(`${slave.slaveName} 捧着 ${his} 隆起的孕肚，等你回来，这时 ${his} 的羊水破了。这一打乱 ${his} 日常惯例的变故促使 ${him} 去找你，${he} 便开始摇摇摆摆地动身寻你。当 ${he} 慢慢挪进你的办公室时，已经很明显，${firstText} 的孩子刚刚开始露头。你扶 ${him} 坐到沙发上，分娩正好开始。`);
								r.push(clothingBirth());
								r.push(`抱着你的孩子，你们俩休息了一会儿，然后送走孩子，再一起度过一些更亲密的时光。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} wanders the penthouse until ${he} finds you. You beckon ${him} over and strip ${him} as ${he} dutifully begins to push out ${firstText} 宝贝，享受着你游走的手和关注${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 同时在此过程中因高潮而抽搐` : ``}. ${His} 的孩子很快被抱走，经过清洗、换上一身干净衣服，并与你独处了一段时间后，${he} 回到了你的主套房。当 ${he} 摇摇摆摆地离开你的办公室时，${he} 朝你抛了个媚眼，希望很快能再见到你。`);
							} else {
								r.push(`${slave.slaveName} 捧着 ${his} 隆起的孕肚，等你回来，这时 ${his} 的羊水破了。见你不在场观看分娩，${he} 很失落，开始摇摇摆摆地动身找你。等 ${he} 来到你的办公室时，${he} 已经快要憋不住 ${his} 的 ${children} 了。你起身迎向 ${him}，扶 ${him} 坐到沙发上，总算还来得及。`);
								r.push(clothingBirth());
								r.push(`抱着你的孩子，你们俩休息了一会儿，然后送孩子离开，再一起度过一些更亲密的时光。`);
							}
						}
					}
					break;

				case Job.HEADGIRLSUITE:
					({He2, he2, his2} = getPronouns(S.HeadGirl).appendSuffix("2"));
					if (slave.pregSource === V.HeadGirlID) {
						if (random(1, 20) > suddenBirth) {
							r.push(`${S.HeadGirl.slaveName} 确保 ${his2} 孩子的母亲在即将到来的分娩前感到快乐和舒适，即使他们不会与自己的孩子共处太久。${He2} 小心地为 ${slave.slaveName} 脱下衣服，同时在 ${his} 耳边低语甜言蜜语。${He} 开始推出 ${firstText} 的婴儿${UH}，而 ${his} 的孩子被他们的父亲小心地收集起来。一旦他们离开，${S.HeadGirl.slaveName} 就进来抚摸 ${slave.slaveName} 疲惫但仍然怀孕的身体。`);
						}
					} else {
						if (!canWalk(slave)) {
							if (slave.fetish === Fetish.MINDBROKEN) {
								if (random(1, 20) > suddenBirth) {
									r.push(`${He} 在寻找 ${S.HeadGirl.slaveName} 时得到帮助，${S.HeadGirl.slaveName} 脱下 ${him} 的衣服，而 ${he} 本能地开始推出 ${firstText} 的婴儿，对 ${his2} 漫无目的的手毫不在意。${His} 的孩子被立刻带走，经过清洁、换上新衣服，并与你的女学生领袖共度了一段私人时光后，${he} 被送回 ${S.HeadGirl.slaveName} 的房间。`);
								} else {
									r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
									r.push(clothingBirth());
									r.push(`${He} 在 ${his} 仍然巨大的腹部下摸索，寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就把它拉到 ${his} 的乳房上，然后继续休息，直到 ${S.HeadGirl.slaveName} 从 ${his2} 的职责中返回。`);
								}
							} else {
								if (random(1, 20) > suddenBirth) {
									r.push(`${He} 在寻找 ${S.HeadGirl.slaveName} 时得到帮助，${S.HeadGirl.slaveName} 脱下 ${him} 的衣服，而 ${he} 勤勉地开始推出，享受 ${his2} 漫无目的的手和关注${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 同时在此过程中因高潮而抽搐` : ``}. ${His} 孩子立即被带走，经过清洗、换上一身干净衣服，并与你的首席女孩共度一段私人时间后，${he} 被搀扶回 ${S.HeadGirl.slaveName} 的房间。`);
								} else {
									r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
									r.push(clothingBirth());
									r.push(`${He} 收集 ${firstText} 的孩子并将其放入为 ${him} 准备的摇篮中。${He} 在仆人的帮助下前往浴室，仆人们清理并移除了 ${his} 的新生儿。洗漱完毕后，${he} 返回休息，清楚地知道 ${S.HeadGirl.slaveName} 会在 ${his} 仍然怀孕的身体上玩耍，当 ${he2} 完成 ${his2} 的轮次时。`);
								}
							}
						} else {
							if (slave.fetish === Fetish.MINDBROKEN) {
								if (random(1, 20) > suddenBirth) {
									r.push(`${He} 漫无目的地游荡，直到 ${he} 找到 ${S.HeadGirl.slaveName}，${S.HeadGirl.slaveName} 脱下 ${him} 的衣服，而 ${he} 本能地开始将 ${firstText} 的婴儿推出去，对 ${his2} 漫无目的的手毫不在意。${His} 的孩子被立即带走，经过清洁、更换衣服，并与你的女首领共度了一段私人时光后，${he} 被带回到 ${S.HeadGirl.slaveName} 的房间。`);
								} else {
									r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
									r.push(clothingBirth());
									r.push(`${He} 在 ${his} 仍然巨大的腹部下摸索，寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就把它拉到 ${his} 的乳房上，然后继续休息，直到 ${S.HeadGirl.slaveName} 从 ${his2} 的职责中返回。`);
								}
							} else {
								if (random(1, 20) > suddenBirth) {
									r.push(`${He} 寻找 ${S.HeadGirl.slaveName}，${S.HeadGirl.slaveName} 脱下 ${him} 的衣服，而 ${he} 勤勉地开始将 ${firstText} 的婴儿推出去，享受着 ${his2} 漫无目的的手和关注${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 同时在此过程中因高潮而抽搐` : ``}. ${His} 孩子立即被带走，经过清洗、换上一身干净衣服，并与你的首席女孩共度一段私人时间后，${he} 返回 ${S.HeadGirl.slaveName} 的房间。`);
								} else {
									r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
									r.push(clothingBirth());
									r.push(`${He} 收集 ${firstText} 的孩子并将其放入为 ${him} 准备的摇篮中。${He} 摇摇晃晃地离开去洗澡，而你的仆人们则清理现场并移走 ${his} 的新生儿。洗漱完毕后，${he} 返回休息，心中清楚地知道 ${S.HeadGirl.slaveName} 会在 ${his} 仍然怀孕的身体上迫不及待地玩耍，当 ${he2} 完成 ${his2} 的轮次后。`);
								}
							}
						}
					}
					break;

				case Job.ARCADE:
					r.push(`或者 ${he} 本来会这样，如果 ${he} 没有被锁在游戏机柜里的话。一股液体从 ${slave.slaveName} 的阴道涌出，接着负责游戏机柜的工作人员在 ${his} 暴露的后部挂上了“暂停服务”的牌子。当 ${his} 的嘴中塞满了顾客的阴茎时，${his}`);
					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						r.push(`orgasming`);
					}
					r.push(`身体本能地将${firstText}婴儿产入等候的篮子里。当婴儿被带走时，${his}的后部被清理干净，标牌也被取下。`);
					break;

				case Job.CLINIC:
					if (S.Nurse) {
						({he2, his2} = getPronouns(S.Nurse).appendSuffix("2"));
					} else {
						({he2, his2} = getNonlocalPronouns(V.seeDicks).appendSuffix('2'));
					}
					if (!canWalk(slave)) {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He}被协助送往诊所的产科病房。`);
							if (S.Nurse) {
								r.push(S.Nurse.slaveName);
							} else {
								r.push(`A freelance nurse`);
							}
							r.push(`接生${firstText}的孩子后将其带走。不久，${he}被送回${his}的恢复室休息。`);
						} else {
							r.push(`${slave.slaveName}正处于分娩的理想位置，这时${his}的羊水破了。`);
							if (S.Nurse) {
								r.push(S.Nurse.slaveName);
							} else {
								r.push(`A freelance nurse`);
							}
							r.push(`接生 ${firstText} 的孩子，然后把它带走。不久之后 ${he2} 回来照料 ${his2} 病人的产后健康。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He}被引导至诊所的产科病房。`);
							if (S.Nurse) {
								r.push(S.Nurse.slaveName);
							} else {
								r.push(`A freelance nurse`);
							}
							r.push(`接生${firstText}的孩子后将其带走。不久，${he}被送回${his}的恢复室休息。`);
						} else {
							r.push(`${slave.slaveName}正处于分娩的理想位置，这时${his}的羊水破了。`);
							if (S.Nurse) {
								r.push(S.Nurse.slaveName);
							} else {
								r.push(`A freelance nurse`);
							}
							r.push(`接生 ${firstText} 的孩子，然后把它带走。不久之后 ${he2} 回来照料 ${his2} 病人的产后健康。`);
						}
					}
					break;

				case Job.CELLBLOCK:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He} 被迫进入一个特制的牢房以进行分娩。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子随即被带走，随后在 ${his} 仍然怀孕的身体和牢房被冲洗干净后，${he} 被移回标准牢房。`);
						} else {
							r.push(`在${fcs.cellblock.name}的一间牢房里等待时，${slave.slaveName}的羊水破了。${He}摆出分娩姿势，`);
							r.push(clothingBirth());
							r.push(`${He} 努力去够 ${firstText} 的孩子，孩子还紧紧贴在 ${his} 肥硕的腹部上，然后重新依偎在 ${his} 的乳房上等待。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He} 被迫进入一个特制的牢房以生产。${he} 不情愿地开始将 ${firstText} 的婴儿${UH} 推出来。${His} 的孩子立刻被带走，随后在 ${his} 仍然怀孕的躯体和牢房被冲洗后，${he} 被移回普通牢房。`);
						} else {
							r.push(`${slave.slaveName} 被潮湿的感觉唤醒，随后是紧缩感，从 ${his} 的昏沉中苏醒。${He} 滚到一边，紧紧抓住 ${his} 怀孕的腹部，因为另一次紧缩感席卷了 ${his} 的身体。`);
							r.push(clothingBirth());
							r.push(`${He} 收留了 ${his} ${firstText} 的孩子，紧紧抱在怀里，知道很快就会有人来把孩子从 ${him} 身边带走。`);
						}
					}
					break;

				case Job.DJ:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} 在一位有影响力赞助人的陪同下，前往俱乐部后方的私人房间。${He} 将 ${himself} 放在自己腿上，开始照顾 ${firstText} 的婴儿，享受着他的关注${UH}。将 ${his} 的孩子放在房间外后，${he} 返回去取乐并 ${his} 调戏。`);
					} else {
						r.push(`While DJing ${V.clubName}, ${slave.slaveName}'羊水破了。 ${He} can't stop ${his} setlist without drawing attention, so ${he} tries ${his} best to ride out the contractions. As soon as the opportunity arises, ${he} attempts to sneak off stage. However, a number of fans block ${his} progress keeping ${him} on stage. Before long the contractions are too much to bear and ${he} drops to the ground.`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`筋疲力尽的 ${he} 坐起身，向人群微笑。${His} 的演出无疑为 ${his} 的俱乐部吸引了关注。${he} 猛地提起劲，把 ${his} 仍然十分沉重的孕身撑起站立，向人群鞠躬，抱起 ${firstText} 的孩子，然后 ${his} 离开舞台。当 ${he} 离开公众视线时，${he} 眨眨眼喊道：“下周同一时间见！”`);
					}
					break;

				case Job.ATTENDANT:
					if (random(1, 20) > suddenBirth) {
						r.push(`${S.Attendant.slaveName}摇摇摆摆地走向一个专为分娩设计的池子。一旦${he}安全入水，${he}便开始把${firstText}的婴儿推出来，`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在过程中因高潮而抽搐，这`);
						}
						r.push(`某件 ${he} 受训要做的事。${His} 孩子立即被带走，清洗之后，${he} 回到主池。`);
					} else {
						r.push(`在水疗馆招待客人时，${slave.slaveName}的羊水破了。随着宫缩越来越密集，奴隶们迅速上前帮助${his}。他们的手在${his}临产的身体上到处摸索，不知道该做什么。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He}感谢${his}的收费，尽管他们的帮助并不怎么有用，并取回${firstText}的孩子准备带走。返回后，${he}脱掉衣服，进入泳池，渴望休息，迫不及待地想让${his}仍然非常怀孕的身体卸下负担。`);
					}
					break;

				case Job.MADAM:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He}由一位有权势的赞助人陪同，前往妓院后面的包间。${He}让${himself}坐到他的腿上，开始努力分娩${firstText}的婴儿，`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在过程中因高潮而抽搐着，`);
						}
						r.push(`在他剥去 ${him} 衣物时沉醉于他的关注中。把 ${his} 孩子放到房间外后，${he} 回来与 ${his} 的猎物更加亲密。`);
					} else {
						r.push(`在照顾${V.brothelName}时，${slave.slaveName}的羊水破了。知道${he}没有时间离开，${he}竖起一块牌子，上面写着"分娩秀：${cashFormat(100)}位观众"，然后坐了下来。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`完成 ${his} 的演出后，${he} 躺下，抱着 ${firstText} 的孩子，开始清点刚刚 ${he} 购入的信用点。总共 ${he} 赚了 ${cashFormat(100 * birthScene)}，并觉得生意会随着顾客排队期待下一场演出而更加兴隆。`);
						cashX((100 * birthScene), "birth", slave);
					}
					break;

				case Job.STEWARD:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} 脱下衣服，将 ${himself} 安置在 ${his} 最喜欢的椅子上，同时叫来几名仆人协助 ${his}。${He} 开始将 ${firstText} 的婴儿抱到 ${his} 等待的仆人 ${UH} 手中。${His} 的孩子立刻被带走，而 ${he} 躺下，同时 ${his} 仆人开始清理并为 ${his} 身体仍然非常怀孕的躯体穿衣。一旦 ${he} 觉得够了，${he} 就命令他们帮助 ${him} 起身，回到顶层公寓继续工作。`);
					} else {
						r.push(`在监督家仆时，${slave.slaveName}的羊水破了。${He}没有时间脱衣服，于是${he}坐下来为${himself}做准备。命令式地，${he}弹了弹${his}的手指，命令${his}去清理地板、协助${him}穿上${his}的衣服，并准备好带${firstText}的孩子离开。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`一旦${he}喘过${his}气来，${he}便艰难地`);
						if (hasBothLegs(slave)) {
							r.push(`${his} feet`);
						} else {
							r.push(`get upright`);
						}
						r.push(`并从${his}的仆人那里接过干净的换洗衣物，随后命令他们回去干活。`);
					}
					break;

				case Job.MILKMAID:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} 返回 ${his} 的床铺，脱下衣服后钻进去。${He} 让 ${himself} 舒服地躺下，并开始接生 ${firstText} 的宝宝${UH}。${He} 在接生 ${his} 牛的幼崽方面非常有经验，但 ${he} 发现很难将 ${his} 的知识应用到 ${himself} 上。${His} 的孩子被立刻带走，短暂休息后，${he} 返回继续照顾你的牛，一如既往地怀孕着。`);
					} else {
						r.push(`在照顾 ${his} 的牲畜时，${slave.slaveName} 的羊水破了。${He} 迅速将 ${himself} 拉进一个空闲的畜栏，并让 ${himself} 坐在角落里。`);
						r.push(clothingBirth());
						r.push(`很快，${he}接走${firstText}的孩子去处理，然后回到${V.dairyName}身边。${his}的摊位周围的奶牛全都露出一副心知肚明的神情`);
						if (V.dairyPregSetting > 0) {
							r.push(`脸，但她们自己肿胀的肚子沉甸甸地垂着，她们知道很快也会追随 ${his} 的脚步。`);
						} else {
							r.push(`faces.`);
						}
					}
					break;

				case Job.FARMER:	// TODO: this needs a rewrite
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} 返回 ${his} 的床铺，脱下衣服后钻进去。${He} 让 ${himself} 舒服地躺下，并开始接生 ${firstText} 的宝宝${UH}。${He} 在接生 ${his} 牛的幼崽方面非常有经验，但 ${he} 发现很难将 ${his} 的知识应用到 ${himself} 上。${His} 的孩子被立刻带走，短暂休息后，${he} 返回继续照顾你的牛，一如既往地怀孕着。`);
					} else {
						r.push(`在照顾 ${his} 的牲畜时，${slave.slaveName} 的羊水破了。${He} 迅速将 ${himself} 拉进一个空闲的畜栏，并让 ${himself} 坐在角落里。`);
						r.push(clothingBirth());
						r.push(`很快，${he}接走${firstText}的孩子去处理，然后回到${V.farmyardName}身边。${his}的摊位周围的奶牛全都露出一副心知肚明的神情`);
						if (V.farmyardPregSetting > 0) {
							r.push(`脸，但她们自己肿胀的肚子沉甸甸地垂着，她们知道很快也会追随 ${his} 的脚步。`);
						} else {
							r.push(`faces.`);
						}
					}
					break;

				case Job.WARDEN:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He} 进入一个空的牢房，脱下衣服后坐在 ${himself} 的行军床上。${He} 下意识地开始接生 ${firstText} 的婴儿。${His} 的孩子被立刻带走，${he} 返回继续无意识地虐待这些被囚禁的奴隶。`);
						} else {
							r.push(`在惩罚奴隶时，${slave.slaveName}的羊水破了，浸湿了${himU}。无动于衷，${he}继续殴打${himU}，直到宫缩痛得难以忍受。${he}慢慢跪倒在地，开始分娩。`);
							r.push(clothingBirth());
							r.push(`一旦 ${he} 恢复 ${his} 的力气，${he} 便继续殴打那名迷茫的奴隶。`);
							if (slave.counter.birthsTotal === 0) {
								r.push(`${His} first`);
							} else {
								r.push(`This week's`);
							}
							r.push(`由一名仆人梳理好，仆人小心地暗示${slave.slaveName}在回到${his}的任务前应该休息一下。`);
						}
					} else {
						if (random(1, 20) > suddenBirth) {
							r.push(`${He}回到${his}的床边，脱掉衣服后钻进床里。${He}让${himself}舒服些，开始接生${firstText}的宝宝${UH}。${His}的孩子立刻被带走，${he}休息了一会后返回牢房区。`);
						} else {
							r.push(`在惩罚一个叛逆的奴隶时，${slave.slaveName}的羊水破了，浸湿了${himU}。注意到奴隶的冷笑，${he}继续殴打${himU}，直到宫缩痛得难以忍受。重新锁上牢房后，${he}蹒跚着走进最近的空牢房，将${his}的重量丢到床上。`);
							r.push(clothingBirth());
							r.push(`迅速地，${he}收集${firstText}名儿童准备移除，然后返回${fcs.cellblock.name}。在经过牢房的${his}途中，${he}留意任何奴隶低声议论或做出手势提及所发生的事情，以备将来惩罚。`);
						}
					}
					break;

				case Job.NURSE:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He}蹒跚地走向${his}的产科病房，脱下衣物后躺进一张空床。${He}让${himself}感到舒适，并开始接生${firstText}的婴儿${UH}，而${his}名助手在一旁观看。${His}名婴儿被立即带走，${he}被协助前往恢复病房，直到${he}恢复足够体力再次接管${V.clinicName}。`);
					} else {
						r.push(`在照顾生病的奴隶时，${slave.slaveName}的羊水破了。通过计算宫缩之间的间隔时间，${he}知道${he}没有时间前往${his}的准备产房。${He}蹒跚地走进最近的空房间，将${his}怀孕的身体抬上检查椅，并将${his}的脚放入支腿架中。`);
						r.push(clothingBirth());
						r.push(`迅速地，${he}收集${firstText}名儿童准备移除，然后退回到恢复病房休息。休息一小时后，${he}便重新站起${his}，开始照顾${his}名被监护人。`);
					}
					break;

				case Job.HEADGIRL:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} returns to`);
						if (V.HGSuite === 1) {
							r.push(`${his} room's bed`);
						} else {
							r.push(`${his} bed`);
						}
						r.push(`并脱掉衣服后钻进去。${He}让${himself}感到舒适${(HGL !== 0) ? `, as ${his} slave rushes to ${his} side,` : ``}并开始努力分娩${firstText}个婴儿${UH}。${His}孩子随即被带走`);
						if (HGL !== 0) {
							r.push(`by ${his} roommate`);
						}
						r.push(`随后 ${he} 休息片刻，然后回去管理你的奴隶。`);
					} else {
						r.push(`在监督你的其他奴隶时，${slave.slaveName}破水了。${He}试图憋住即将到来的分娩，直到${he}能在${his}的职责中抽出空来，但最终还是失败了。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`完事后，${he}迅速抱起${firstText}孩子，并下令立刻清理污秽，同时不破坏${his}强势的外表。`);
					}
					break;

				case Job.BODYGUARD:
					if (random(1, 20) > suddenBirth) {
						r.push(`或者，${he}本来会这么做，如果${he}能停止拒绝离开你身边的话。你带${him}去一个私密的地方，帮助${him}脱衣服。${He}让${himself}感到舒适，并开始协助${firstText}分娩${UH}婴儿。你叫来一名仆人，迅速收集${his}名儿童，同时帮助${him}进入淋浴，确保在忠诚的守护者完成之前在外面等候。`);
					} else {
						r.push(`即使临产也拒绝离开你身边，${slave.slaveName}尽管${his}状况仍继续担任你的保镖。你身后传来水花声和一声响亮的呻吟；你的保镖已经临产。你迅速扶${him}到地上，准备迎接即将到来的分娩。`);
						r.push(clothingBirth());
						r.push(`你坐在忠诚的守卫身旁，抱着${firstText}的孩子，直到一名仆人过来把孩子带走。等${he}彻底休息好后，你扶${him}起来，带${him}回顶层公寓淋浴更衣。`);
					}
					break;

				case Job.RECRUITER:
					if (random(1, 20) > suddenBirth) {
						r.push(`${He}回到${his}的床边，脱掉衣服后钻进床里。${He}让${himself}感到舒适，并开始协助${firstText}分娩${UH}婴儿。${His}名儿童被立即带走，${he}休息片刻后，又回去为你寻找新的奴隶。`);
					} else {
						r.push(`在与一名潜在招募对象进行视频通话时，${slave.slaveName}的羊水破了。${He}试图保持镇定，装作什么都没发生，但越来越剧烈的宫缩最终还是让${him}撑不住了。`);
						humiliation = 1;
						r.push(clothingBirth());
						if (birthScene > 50) {
							r.push(`因分娩而筋疲力尽，抱着${firstText}的婴儿，${he}返回后发现${he}从未挂断电话。潜在的奴隶满脸通红，似乎已经开始触碰${himselfU}以展示。道歉并打断了谈话，尽管满脸羞愧，${slave.slaveName}继续与略显顺从的${girlU}聊天。`);
						} else {
							r.push(`因分娩而筋疲力尽，抱着${firstText}的婴儿，${he}返回后发现${he}从未挂断电话。潜在的奴隶咧嘴大笑，并表示${heU}一直在录制这一幕。${HeU}道别，但在离开前说道${heU}会在互联网上看到更多${slave.slaveName}的内容。`);
							if (slave.fetish === "humiliation") {
								r.push(`你的招募者对这个前景忍不住感到兴奋。`);
							} else {
								r.push(`你的招募者非常害怕${his}的分娩视频已经流传出去供所有人观看，部分是因为${his}自身的羞耻，也因为它可能对${his}的名誉造成损害。`);
							}
						}
					}
					break;

				case Job.DAIRY:
					if (V.dairyRestraintsSetting > 1 && slave.career === "a bioreactor") {
						if (random(1, 20) > suddenBirth) {
							r.push(`当${slave.slaveName}破水时，一个机械篮被伸到${his}正在分娩的`);
							if (slave.mpreg === 1) {
								r.push(`臀部。`);
							} else {
								r.push(`cunt.`);
							}
							r.push(`${firstText}的婴儿安置好后，篮子收回，以便${his}`);
							if (slave.mpreg === 1) {
								r.push(`rear`);
							} else {
								r.push(`vagina`);
							}
							r.push(`to be cleaned.`);
						} else {
							r.push(`毫无预警，${slave.slaveName}的羊水破了，${his}的身体开始迅速推出${firstText}的婴儿。${He}设法在篮子伸出之前将扭动的婴儿挤出，同时标记${his}单元需要维护。`);
						}
						r.push(`所有这些事件对${him}都毫无意义，因为${his}的意识早已熄灭。`);
					} else if (V.dairyRestraintsSetting > 1) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`当${slave.slaveName}破水时，一个机械篮被伸到${his}正在分娩的`);
								if (slave.mpreg === 1) {
									r.push(`臀部。`);
								} else {
									r.push(`cunt.`);
								}
								r.push(`${firstText}的婴儿安置好后，篮子收回，以便${his}`);
								if (slave.mpreg === 1) {
									r.push(`rear`);
								} else {
									r.push(`vagina`);
								}
								r.push(`to be cleaned.`);
							} else {
								r.push(`毫无预警，${slave.slaveName}的羊水破了，${his}的身体开始迅速推出${firstText}的婴儿。${He}设法在篮子伸出之前将扭动的婴儿挤出，同时标记${his}单元需要维护。`);
							}
							r.push(`${He} 对这些都不在意，因为 ${his} 空荡荡的脑海中只剩下关于 ${his} 阴部和乳房的感官感受。`);
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`当${slave.slaveName}破水时，一个机械篮被伸到${his}正在分娩的`);
								if (slave.mpreg === 1) {
									r.push(`臀部。`);
								} else {
									r.push(`cunt.`);
								}
								r.push(`${He}在${his}的束缚中挣扎，试图挣脱以便生下${firstText}的婴儿，但${his}的努力毫无意义。`);
								if (slave.geneticQuirks.uterineHypersensitivity === 2) {
									r.push(`很快 ${he} 在分娩时会因强烈的高潮而抽搐`);
								} else {
									r.push(`${He} 被迫分娩，`);
								}
								r.push(`${childrenAre}被束住，送入等候的固定座中。一旦${childrenAre}固定好，篮子便回收，使${his}可以接触到`);
								if (slave.mpreg === 1) {
									r.push(`混蛋。`);
								} else {
									r.push(`vagina.`);
								}
							} else {
								r.push(`毫无预警，${slave.slaveName}的羊水破了，${he}不由自主地生出了${firstText}个婴儿${UH}。${He}及时将尖叫的孩子从篮子中推出，避免了篮子完全展开，导致${his}单位需要维修，引起了不少骚动。${He}很清楚，${he}没有任何办法可以掩盖${his}的羞耻。`);
							}
							r.push(`${His}的神智又稍微沉沦了一些，因为${he}把${his}的命运视为不过是一头注定要被挤奶和生育、直到${his}身体垮掉的动物。`);
							humiliation = 1;
							slave.trust -= 10;
							slave.devotion -= 10;
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`在挤奶过程中，${slave.slaveName}的羊水破了。${He}表现出很少的兴趣，继续揉捏${his}的乳房。本能地，${he}开始将${firstText}推出去，${He}对${his}被从挤奶架中移走的孩子毫不在意，而是完全专注于排空${his}的乳房，并适应${his}仍然非常怀孕的腹部。`);
							} else {
								r.push(`在挤奶过程中，${slave.slaveName}的羊水破了。${He}表现出很少的兴趣，继续揉捏${his}的乳房。`);
								r.push(clothingBirth());
								r.push(`${He} 对 ${firstText} 的孩子被从挤奶台移走毫无兴趣，也不关心 ${his} 仍然非常怀孕的腹部，而是完全专注于吸干 ${his} 的乳房。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`在挤奶时，${slave.slaveName} 的羊水破了，`);
								if (V.dairyPregSetting > 0) {
									r.push(`这对${him}来说现在是家常便饭，所以`);
								} else {
									r.push(`but`);
								}
								r.push(`${he}继续享受${his}的挤奶，而${he}努力将${firstText}婴儿${UH}推出去。${He}抓住了`);
								if (canSee(slave)) {
									r.push(`a glimpse`);
								} else if (canHear(slave)) {
									r.push(`the sound`);
								} else {
									r.push(`the feeling`);
								}
								r.push(`关于${his}的孩子被从挤奶槽中带走，然后${his}重新专注于榨取${his}的乳房。`);
							} else {
								r.push(`在挤奶时，${slave.slaveName}的羊水破了。知道${he}还不能离开，${he}换了个更舒服的姿势迎接即将到来的分娩。`);
								r.push(clothingBirth());
								r.push(`${He} 暂时停止挤奶，去收集 ${firstText} 名儿童以便移除，并趁机喘口气 ${his} ，然后再重新安装挤奶器，引导 ${his} 的牛奶重新开始流动。`);
							}
						}
					}
					break;

				default:
					App.Events.addParagraph(el, r);
					App.UI.DOM.appendNewElement("div", el, `分配的任务是“${slave.assignment}”，那我们为什么会默认？请报告此问题！`, "note");
					r = [];
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 被扶回 ${his} 的床并被脱光衣服，然后躺了进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 被鼓励继续休息。`);
								if (hasAnyArms(slave)) {
									r.push(`${He} 让 ${his} ${hands} 横贯 ${his} 中部依旧巨大的穹顶；至`);
								} else {
									r.push(`为了`);
								}
								r.push(`对 ${him} 而言，怀孕与分娩是再平常不过的事。`);
							} else {
								r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
								r.push(clothingBirth());
								r.push(`${He} 在 ${his} 巨大的胃部穹顶下四处寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就会把它带到 ${his} 的乳房上，然后继续休息。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He}被扶回${his}的床并被脱光衣服，然后躺了进去。${He}让${himself}感到舒适，并开始帮助${firstText}分娩${UH}宝宝。${His}的孩子被立刻带走，${he}被鼓励继续休息。${He}翻了个身${(hasAnyArms(slave)) ? `, cradling ${his} heavily rounded middle,` : ``} and dozes off.`);
							} else {
								r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
								r.push(clothingBirth());
								r.push(`${He} 努力将 ${his} 的孩子抱起，并将其放入为 ${him} 准备的摇篮中。${He} 被仆人们扶到淋浴间，仆人们正在清理并带走 ${his} 的孩子。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 被鼓励继续休息。`);
								if (hasAnyArms(slave)) {
									r.push(`${He} 让 ${his} ${hands} 横贯 ${his} 中部依旧巨大的穹顶；至`);
								} else {
									r.push(`为了`);
								}
								r.push(`对 ${him} 而言，怀孕与分娩是再平常不过的事。`);
							} else {
								r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
								r.push(clothingBirth());
								r.push(`${He} 在 ${his} 巨大的胃部穹顶下四处寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就会把它带到 ${his} 的乳房上，然后继续休息。`);
							}
						} else {
							if (random(1, 20) > suddenBirth) {
								r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${firstText} baby${UH}. ${His} ${childrenAre} promptly taken and ${he} 被鼓励继续休息。 ${He} rolls over${(hasAnyArms(slave)) ? `, cradling ${his} heavily rounded middle,` : ``} and dozes off.`);
							} else {
								r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
								r.push(clothingBirth());
								r.push(`${He}努力收集${his}的孩子并将他们放入为${him}准备的摇篮中。${He}抬起${his}仍然怀孕的身体从床上起来去洗澡，而你的仆人们正在清理并带走${his}的孩子。`);
							}
						}
					}
			}
		} else {
			// add extra events here (moving between jobs | after work)
			if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
				r.push(`${He}'在你的折磨过程中已经分娩过足够多次，以至于你开始拿它当游戏; 也许你想看看自己能打多用力 ${him} before you cause ${his} water to break, or maybe you try to break it yourself. The best part is, no matter how many come out of ${him}, ${he} 那诱人的孕肚从不消退。`);
			} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
				if (random(1, 20) > suddenBirth) {
					r.push(`你暂时停止与${him}发生关系，让${him}有时间生下${his}的${firstText}宝宝。一旦孩子被送出，你结束休息，继续与${his}发生关系。`);
					if (canDoVaginal(slave)) {
						if (slave.mpreg === 0) {
							r.push(`sore, gaping`);
						}
						r.push(`pussy`);
					} else {
						if (slave.mpreg === 1) {
							r.push(`sore, gaping buttpussy`);
						} else {
							r.push(`anus`);
						}
					}
					r.push(`一边抚摸着${his}依然满是胎儿、鼓胀的腹部。`);
				} else {
					if (canDoVaginal(slave) && slave.mpreg === 0) {
						r.push(`你因不满而呻吟，感觉到${firstText}婴儿的头部开始逐渐将你从${his}的阴道中推出。你叹了口气，只能转而自慰，直到这个孩子完全出生并被送走，这样你才能重新回到与${his}勃起的身体上进行性行为，直到你不可避免地让${him}再次怀孕，这一切又重复开始。`);
					} else if (canDoVaginal(slave)) {
						if (canPenetrate(V.PC) || V.PC.clit >= 3) {
							r.push(`随着阵阵压力，你愉悦地呻吟着 ${firstText} baby moving through ${his} rectum pushes down against your ${V.PC.clit >= 3 ? "clit" : "dick"} making everything feel so wonderfully tight. In fact, maybe too tight; you struggle to extract yourself from the clenching orifice before you find your tool painfully crushed. With a stimulating pop, you pull out just as ${his} baby slips from ${his} rectum, climaxing in the`);
							if (isVirile(V.PC)) {
								r.push(`进行处理并用一阵精液洗礼它。`);
							} else {
								r.push(`process.`);
							}
							r.push(`一旦${he}清理干净，宝宝也被照顾好后，你将${him}弯下腰，抚摸着${his}仍然充满婴儿的腹部，然后继续与${him}进行性行为。`);
						} else {
							r.push(`当${firstText}的婴儿穿过${his}的直肠时产生的压力向下压在你的穿戴式假阳具上，把它卡在原地，你不悦地咕哝了一声。你试图扭动它使其松脱，但它就是纹丝不动。你叹了口气，接住从${his}屁眼里弹出的${his}的婴儿，然后把它递走，并评估你最喜欢的玩具被压得有多惨。`);
						}
					} else if (canDoAnal(slave) && slave.mpreg === 1) {
						r.push(`你因不满而呻吟，感觉到${firstText}婴儿的头部开始逐渐阻塞你的插入，堵住${his}的肛门。你叹了口气，只能转而自慰，直到这个孩子完全出生并被送走，这样你才能重新回到与${his}勃起的身体上进行性行为，直到你不可避免地让${him}再次怀孕，这一切又重复开始。`);
					} else {
						if (canPenetrate(V.PC) || V.PC.clit >= 3) {
							r.push(`随着阵阵压力，你愉悦地呻吟着 ${firstText} baby being born forces ${his} rectum to tighten around your ${V.PC.clit >= 3 ? "clit" : "dick"}. It quickly becomes way too tight; you struggle to dislodge yourself from the clenching orifice before you get completely crushed. With a stimulating pop, you pull out just as ${his} baby slips from ${his} pussy, climaxing in the`);
							if (isVirile(V.PC)) {
								r.push(`进行处理并用一阵精液洗礼它。`);
							} else {
								r.push(`process.`);
							}
							r.push(`一旦${he}清理干净，宝宝也被照顾好后，你将${him}弯下腰，抚摸着${his}仍然充满婴儿的腹部，然后继续与${him}进行性行为。`);
						} else {
							r.push(`你不满地咕哝，因为 ${firstText} 的婴儿通过 ${his} 的产道移动时施加的压力压在你的 strapon 上并将其固定住。你试图扭动它以松开，但它就是不动。你叹了口气，接住 ${his} 的婴儿，当它从 ${his} 的阴道中出来时，把它递出去，然后评估一下你最喜欢的玩具被压碎了多严重。`);
						}
					}
				}
			} else if (!canWalk(slave)) {
				if (slave.fetish === Fetish.MINDBROKEN) {
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} 被扶回 ${his} 的床并被脱光衣服，然后躺了进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 被鼓励继续休息。`);
						if (hasAnyArms(slave)) {
							r.push(`${He} 让 ${his} ${hands} 横贯 ${his} 中部依旧巨大的穹顶；至`);
						} else {
							r.push(`为了`);
						}
						r.push(`对 ${him} 而言，怀孕与分娩是再平常不过的事。`);
					} else {
						if (birthScene >= 50) {
							r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
							r.push(clothingBirth());
							r.push(`${He} 在 ${his} 巨大的胃部穹顶下四处寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就会把它带到 ${his} 的乳房上，然后继续休息。`);
						} else {
							r.push(`在不经意间抚摸${his}的怀孕时，${slave.slaveName}的身体开始分娩出${firstText}的宝宝。${He}继续直到宫缩将${him}拖向`);
							if (hasBothLegs(slave)) {
								r.push(`${his} knees.`);
							} else {
								r.push(`the floor.`);
							}
							r.push(clothingBirth());
							r.push(`${He} 滚到 ${his} 一侧，与 ${his} 的孩子一起靠在 ${his} 的乳房上休息，直到一名仆人带走 ${his} 的孩子并帮助 ${him} 去 ${his} 的床。`);
						}
					}
				} else {
					if (random(1, 20) > suddenBirth) {
						r.push(`${He}被扶回${his}的床并被脱光衣服，然后躺了进去。${He}让${himself}感到舒适，并开始帮助${firstText}分娩${UH}宝宝。${His}的孩子被立刻带走，${he}被鼓励继续休息。${He}翻了个身${(hasAnyArms(slave)) ? `, cradling ${his} heavily rounded middle,` : ``} and dozes off.`);
					} else {
						if (birthScene >= 70) {
							r.push(`在等待被帮助前往 ${his} 的下一个任务时，${slave.slaveName} 的身体开始分娩 ${firstText} 的婴儿。无能为力的 ${he} 被迫在 ${he} 的地方分娩。`);
							r.push(clothingBirth());
							r.push(`${He} 收集 ${his} 孩子并恢复 ${his} 体力，同时继续 ${his} 等待一名仆人来帮助 ${him} 去 ${his} 任务。`);
						} else if (birthScene >= 30) {
							r.push(`在食堂用餐时，${slave.slaveName}的身体开始分娩${firstText}的孩子。${he}没有搀扶便无法行走，${himself}发现自己被困在所有正在用餐的奴隶中间。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He}把${his}的孩子拢到身边，等着有人把自己从恶毒的嘲弄中救出来，心里清楚那些讥笑和哄笑。`);
						} else {
							r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
							r.push(clothingBirth());
							r.push(`${He} 努力将 ${his} 的孩子抱起，并将其放入为 ${him} 准备的摇篮中。${He} 被仆人们扶到淋浴间，仆人们正在清理并带走 ${his} 的孩子。`);
						}
					}
				}
			} else {
				if (slave.fetish === Fetish.MINDBROKEN) {
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。本能地，${he} 开始将 ${firstText} 的婴儿推出去。${His} 的孩子被立刻带走，${he} 被鼓励继续休息。`);
						if (hasAnyArms(slave)) {
							r.push(`${He} 让 ${his} ${hands} 横贯 ${his} 中部依旧巨大的穹顶；至`);
						} else {
							r.push(`为了`);
						}
						r.push(`对 ${him} 而言，怀孕与分娩是再平常不过的事。`);
					} else {
						if (birthScene >= 50) {
							r.push(`在顶层公寓里心不在焉地漫步时，${slave.slaveName}的身体开始分娩${firstText}婴儿。${He}继续着，直到宫缩把${him}拖到`);
							if (hasBothLegs(slave)) {
								r.push(`${his} knees.`);
							} else {
								r.push(`the floor.`);
							}
							r.push(clothingBirth());
							r.push(`${He} 滚到 ${his} 一侧，与 ${his} 的孩子一起靠在 ${his} 的乳房上休息，直到一名仆人带走 ${his} 的孩子并帮助 ${him} 去 ${his} 的床。`);
						} else {
							r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
							r.push(clothingBirth());
							r.push(`${He} 在 ${his} 巨大的胃部穹顶下四处寻找 ${his} 的新生儿。一旦 ${he} 找到它，${he} 就会把它带到 ${his} 的乳房上，然后继续休息。`);
						}
					}
				} else if (slave.fetish === "humiliation" && birthScene >= 50) {
					r.push(`在任务之间蹒跚穿过顶层公寓时，${slave.slaveName}的身体开始孕育出${firstText}个婴儿。察觉到机会，${he}蹒跚着走向最近的阳台，俯瞰着城市。${He}喊出声来，确保所有人的目光都集中在${him}身上，看接下来会发生什么。`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`${He}聚集起${his}个孩子，恢复${his}的力量，然后找到一名仆人，将${his}个孩子交给对方。${He}重新开始${his}之前的任务，迫不及待地等待下一个孩子进入位置。`);
				} else {
					if (random(1, 20) > suddenBirth) {
						r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${firstText} baby${UH}. ${His} child is promptly taken and ${he} 被鼓励继续休息。 ${He} rolls over${(hasAnyArms(slave)) ? `, cradling ${his} heavily rounded middle,` : ``} and dozes off.`);
					} else {
						if (birthScene >= 70) {
							r.push(`在摇摇晃晃穿过顶层公寓前往 ${his} 的下一个任务时，${slave.slaveName} 的身体开始分娩 ${firstText} 婴儿。由于来不及赶到准备好的产房，${he} 找了一个僻静的房间生产。`);
							r.push(clothingBirth());
							r.push(`${He}聚集起${his}个孩子，恢复${his}的力量，然后找到一名仆人，将${his}个孩子交给对方，接着蹒跚着走向${his}的任务，一只手放在${his}仍然非常怀孕的腹部上。`);
						} else if (birthScene >= 30) {
							r.push(`在前往食堂的${his}路上，${slave.slaveName}在豪宅中蹒跚前行时，${firstText}的身体开始分娩出一个婴儿。由于无法及时赶到准备好的产房，${he}发现${himself}被困在一群用餐奴隶的中间。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} gathers ${his} child and recovers ${his} strength before trying to escape out of sight of the jeering crowd. Finding a servant to give ${his} child to, ${he} hastily heads back to ${his} bed to hide ${himself} from the mockery. ${He} runs a hand across ${his} still very gravid middle; ${he}'以后得更加小心，因为肚子里还孕育着更多的孩子 ${him}.`);
						} else {
							r.push(`${slave.slaveName}在${his}的休息中被一种潮湿的感觉唤醒，接着是一阵宫缩。${He}翻了个身，抓住${his}怀孕的肚子，另一阵宫缩袭击了${his}的身体。`);
							r.push(clothingBirth());
							r.push(`${He}努力收集${his}的孩子并将他们放入为${him}准备的摇篮中。${He}抬起${his}仍然怀孕的身体从床上起来去洗澡，而你的仆人们正在清理并带走${his}的孩子。`);
						}
					}
				}
			}
		}
		App.Events.addParagraph(el, r);
		return el;
	}

	function hyperBroodmotherBirth() {
		const el = document.createElement("p");
		let he2;
		let his2;
		const r = [];
		const tempSub = getSlave(slave.subTarget);
		const pbw = random(1, 100);
		const babies = slave.pregType > 1 ? `babies` : `baby`;
		const children = slave.pregType > 1 ? `children` : `child`;
		const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 在过程中因高潮而抽搐` : ``;

		if (random(1, 2) === 1) {
			// at assignment else in halls/etc

			switch (slave.assignment) {
				case Job.REST:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName}被一次强烈的宫缩从${his}的休息中惊醒。${He}试图翻身，失败后，随着又一次宫缩折磨${his}的身体，开始重新入睡。`);
							r.push(clothingBirth());
							r.push(`${He}努力将${his}的孩子拉到${his}的乳房上，然后继续休息。`);
						} else {
							r.push(`${slave.slaveName}在${his}的休息中被一阵宫缩惊醒。${He}努力翻身，但失败后，紧紧抓住了${his}那怀孕的腹部，另一阵宫缩袭击了${his}的身体。由于这周已经发生过好几次，${he}知道接下来会发生什么。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子被接走，${his}的身体被清洗干净，之后才允许${he}继续${his}的休息。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} 被一阵强烈的宫缩从 ${his} 的休息中惊醒。${He} 翻过身，开始重新入睡，这时又一阵宫缩折磨着 ${his} 的身体。`);
							r.push(clothingBirth());
							r.push(`${He}努力将${his}的孩子拉到${his}的乳房上，然后继续休息。`);
						} else {
							r.push(`${slave.slaveName}在${his}的休息中被一阵宫缩惊醒。${He}翻身并紧紧抓住了${his}那怀孕的腹部，另一阵宫缩袭击了${his}的身体。由于这周已经发生过好几次，${he}知道接下来会发生什么。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子被接走，${his}的身体被清洗干净，之后才允许${he}继续${his}的休息。`);
						}
					}
					break;

				case Job.SUBORDINATE:
					if (tempSub) {
						({he2, his2} = getPronouns(tempSub).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (slave.subTarget === 0) {
							r.push(`在服侍你的其他奴隶时，${slave.slaveName}的身体开始分娩${his}的另一窝后代，尽管这丝毫没有妨碍${him}继续${his}的任务。`);
							r.push(clothingBirth());
							r.push(`刚出生的${his}婴儿还未来得及哭出声，${his}张开的阴道里就被塞进了一根鸡巴，而${he}则将${his}孩子拉向${his}的乳房。`);
						} else if (slave.subTarget === -1) {
							if (slave.career === "a breeding bull") {
								r.push(`在让另一个奴隶怀孕的同时，${slave.slaveName}的身体开始分娩出${his}家族的另一个后代，但这并没有阻止${him}继续${his}的任务。奴隶在${his}沉重身躯下挣扎着想要逃脱，而${his}孩子的头则痛苦地将${him}撑得非常宽，${he}忍不住在准妈妈的深处射出了一股强劲的精液。`);
							} else {
								r.push(`在让一位准妈妈怀孕的同时，${slave.slaveName}的身体开始分娩出${his}家族的另一个后代，但这并没有阻止奴隶接受${his}的种子。与如此怀孕的${girl}交配已经非常困难，更何况${he}还正在经历分娩的痛苦，因此这个好色的繁殖者不得不让${him}先休息片刻，然后再重新安排位置。`);
							}
						} else {
							r.push(`在为${tempSub.slaveName}服务时，${slave.slaveName}的身体开始孕育${his}族群的另一个后代，但这并未阻止${him}继续执行${his}的任务。`);
							r.push(clothingBirth());
							r.push(`${his}的孩子刚一出生，${he}就回去伺候${his}的主人了。`);
						}
					} else {
						if (slave.subTarget === 0) {
							r.push(`在为其他奴隶服务时，${slave.slaveName}的身体开始孕育${his}族群的另一个后代，导致${him}立即试图挣脱。然而，几只手迅速勾住了${his}庞大的身躯，${he}被拉回另一个奴隶的胯下。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`由于${he}怀孕过度无法收集${his}的孩子，只好由${him}来完成。${His}疲惫的身躯瘫倒在${his}巨大的腹部上，而另一个奴隶则趁机对${his}脆弱的身体动手。`);
						} else if (slave.subTarget === -1) {
							if (slave.career === "a breeding bull") {
								r.push(`在让另一个奴隶怀孕时，${slave.slaveName}的身体开始生出${his}族群的另一个后代，但这并没有阻止${him}继续${his}的任务。在奴隶挣扎着试图从${his}压倒性的身躯下逃脱的刺激，以及${his}孩子的头痛苦地扩张${him}的场景之间，${he}向准妈妈的深处释放出一股强大的射精。精疲力尽并卡在${his}膨胀的一侧，被受精的奴隶被迫伸出援手，将新生的婴儿收集起来送去处理。`);
							} else {
								r.push(`在让一位准妈妈受孕时，${slave.slaveName}的身体开始诞下${his}的又一个后代，迫使${him}与那名奴隶分开并滚到${his}的背上。`);
								if (canAchieveErection(slave)) {
									r.push(`他们看着${his}坚硬的阴茎反复喷射精液到${his}仍然非常怀孕的腹部下方，而这种刺激来自于推动出${his}宝宝，他们看得津津有味。`);
								} else {
									r.push(`他们看着 ${him} 在推出 ${his} 个婴儿的同时喷射精液，场面相当精彩。`);
								}
								humiliation = 1;
								r.push(`筋疲力尽且无法从${his}自己的庞大身躯下脱身，咯咯笑着的奴隶被迫搭把手，把新生儿接住并送去，然后再回来好好受孕。`);
							}
						} else {
							r.push(`在为${tempSub.slaveName}服务时，${slave.slaveName}的身体开始生出${his}族群的另一个后代，导致${him}立即试图中断。${His}的主人热切地观看${his2}怀孕的奴隶所经历的痛苦。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${tempSub.slaveName}抱起新生儿送去安置，随后回来，将${his2}的胯部直接压在${his2}疲惫不堪的顺从者脸上。`);
						}
					}
					break;

				case Job.WHORE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`当你试图吸引顾客来强奸 ${his} 那个 grotesquely 膨胀的身体时， ${slave.slaveName} 的身体开始生出 ${his} 的另一个后代。`);
							r.push(clothingBirth());
							r.push(`${He}努力将${his}的孩子带到${his}的乳房上，而${he}则继续卖淫，对${he}刚刚给${his}的顾客提供的免费表演毫无察觉。`);
						} else {
							r.push(`在试图用${his}那 grotesquely distended 的身体吸引顾客时，${slave.slaveName}的身体开始生出${his}族群的另一个成员。无法移动且迅速分娩的${he}设法让几个男人帮忙帮${him}出来。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} 躺在地面上，精疲力尽，身上沾满了围观 ${him} 的一群男人的精液，直到 ${he} 被扶到坐姿，并被递上 ${his} 个孩子。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在试图用${his}畸形膨胀的身体吸引顾客时，${slave.slaveName}的身体开始产下${his}的另一只幼崽。`);
							r.push(clothingBirth());
							r.push(`${He}将${his}的孩子带到${his}的乳房上，${he}继续卖淫，对${he}刚刚给${his}的顾客提供的免费表演毫无察觉。`);
						} else {
							r.push(`在试图用${his}那 grotesquely distended 的身体吸引顾客时，${slave.slaveName}的身体开始生出${his}族群的另一个成员。${He}知道试图蹒跚着逃跑是徒劳的，因为${he}体型如此庞大，于是${he}说服几个男人帮忙帮${him}出来。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} 躺在地上，精疲力尽，被一群男人看着 ${him} 的时候射出的精液覆盖，直到 ${he} 帮助`);
							if (hasBothLegs(slave)) {
								r.push(`to ${his} feet`);
							} else {
								r.push(`upright`);
							}
							r.push(`并把孩子交给 ${his}。`);
						}
					}
					break;

				case Job.PUBLIC:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (pbw > 80) {
								r.push(`在吸吮一位市民的阴茎时，${slave.slaveName}的身体开始在他身上生出${his}族群的另一个后代。他没有任何停止的迹象，努力将${his}庞大的身躯推开。本能地，${he}开始推出${his}的婴儿，对谁可能在观看${his}裸露的屁股毫不在意。${He}被递上${his}的孩子，${he}紧紧抱住${his}的乳房，然后示意下一位市民的阴茎。`);
							} else if (pbw > 60) {
								r.push(`在吸吮一名市民的阴茎时，${slave.slaveName}的身体开始分娩${his}的又一个孩子。${He}没有放慢的迹象，于是他允许${him}继续。`);
								r.push(clothingBirth());
								r.push(`他顺着${his}的喉咙滑下来，然后将${his}的孩子放在${his}的乳房上，此时${he}开始召唤下一位市民的阴茎。`);
							} else if (pbw > 40) {
								r.push(`在舔舐一位市民的阴道时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}没有任何放慢的迹象，因此${he}允许${him}继续。`);
								r.push(clothingBirth());
								r.push(`市民泼水到 ${his}脸上，然后将 ${his}的孩子放在 ${his}的乳房上，此时 ${he}开始召唤下一位市民的阴道。`);
							} else {
								r.push(`在${his}的肛门中接受一位市民的阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}没有任何放慢的迹象，因此他允许${him}继续。本能地，${he}开始推出${his}的婴儿，对谁可能在观看${his}裸露的屁股毫不在意。他因${him}而强烈射精，并给了${him}一个耳光，然后将${him}的${his}孩子递给他。${He}将其带到${his}的乳房前，然后示意下一位市民的阴茎。`);
							}
						} else {
							if (pbw > 80) {
								r.push(`在骑着一位市民的阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}拼命挣扎着想要脱离，鼓励他把${him}塞进${his}膨胀的子宫里，并骑上${him}。他非常享受${his}子宫收缩的感觉，然后拔出来站在${him}上方，开始手淫。很快，${he}张开${his}的双腿，开始将${his}婴儿${UH}推出去。${He}无法隐藏发生在${his}双腿之间的事情。`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他来到${his}疲惫的身体旁，随后继续前行，留下${him}恢复并等待${his}孩子被送走。`);
								humiliation = 1;
							} else if (pbw > 60) {
								r.push(`在吸吮一位市民的阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。由于${he}无法移动${himself}，${he}继续吸吮。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`他把精液射进${his}的喉咙，然后让${him}倒在${his}膨胀的身体上。当${he}恢复过来时，${he}将${his}的孩子聚集起来，准备送出。`);
							} else if (pbw > 40) {
								r.push(`在舔舐市民的阴部时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。由于${he}无法移动${himself}，${he}继续舔舐。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`她射在 ${his} 脸上，然后帮 ${him} 转到 ${his} 身后，并把新生儿交给 ${him}。`);
							} else {
								r.push(`当一名市民的肉棒插在${his}后穴中时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命挣扎着想脱身，但他把${him}按到${his}肿胀的孕腹上，并压上${him}。${he}迅速分开${his}双腿，开始推出${his}个婴儿${UH}。${He}无法掩盖${his}双腿之间正在发生的事，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他因为${him}而强烈射精，并在${him}的屁股上拍了一巴掌，而${he}则倒在${his}膨胀的子宫上。一旦${he}恢复到足以收集${his}的孩子，${he}就会等待它被送出。`);
								humiliation = 1;
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (pbw > 80) {
								r.push(`在吸吮一位市民的阴茎时，${slave.slaveName}的身体开始在他身上生出${his}族群的另一个后代。他没有任何停止的迹象，努力将${his}庞大的身躯推开。本能地，${he}开始将${his}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。${He}被递上${his}的孩子，${he}紧紧抱住${his}的乳房，然后去寻找下一个市民的阴茎。`);
							} else if (pbw > 60) {
								r.push(`在吸吮一名市民的阴茎时，${slave.slaveName}的身体开始产下${his}的另一名后代。${He}没有丝毫放慢的迹象，于是他允许${him}调整姿势继续。`);
								r.push(clothingBirth());
								r.push(`他顺着${his}的喉咙滑下去，然后将${his}的孩子放在${his}的乳房上，此时${he}开始寻找下一个市民的阴茎。`);
							} else if (pbw > 40) {
								r.push(`在舔舐一位市民的阴道时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}没有任何放慢的迹象，因此${he}允许${him}重新定位并继续。`);
								r.push(clothingBirth());
								r.push(`市民泼水到 ${his}脸上，然后将 ${his}的孩子放在 ${his}的乳房上，此时 ${he}开始寻找下一位市民的阴道。`);
							} else {
								r.push(`在${his}的肛门里吸吮一位市民的阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}没有任何放慢的迹象，因此他允许${him}重新定位并继续。本能地，${he}开始将${his}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。他因${him}而强烈射精，并给了${him}一个耳光，然后将${him}的${his}孩子递给他。${He}将其带到${his}的乳房前，然后去寻找下一个市民的阴茎。`);
							}
						} else {
							if (pbw > 80) {
								r.push(`当骑着市民的肉棒时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命想脱身，但他把${him}按到${his}肿胀的孕腹上，并压上${him}。他尽情享受着${his}收缩的阴道，随后抽出身，站在${him}上方自慰。${he}迅速分开${his}双腿，开始推出${his}个婴儿${UH}。${He}无法掩盖${his}双腿之间正在发生的事，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他来到${his}疲惫的身体旁，随后继续前行，留下${him}休养并接走${his}那个即将被送走的孩子。`);
								humiliation = 1;
							} else if (pbw > 60) {
								r.push(`在吸吮一位市民的阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}拼命想要挣脱，但他抓住${his}的头部，将${him}的背部猛撞到自己的阴部。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`他把精液射进${his}的喉咙，然后让${him}倒在${his}膨胀的身体上。当${he}恢复过来时，${he}将${his}的孩子聚集起来，准备送出。`);
							} else if (pbw > 40) {
								r.push(`在舔舐一位市民的阴道时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}拼命想要挣脱，但她抓住${his}的头部，将${him}的背部猛撞到自己的阴部。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`她在帮助 ${him} 之前射在了 ${his} 脸上`);
								if (hasBothLegs(slave)) {
									r.push(`to ${his} feet`);
								} else {
									r.push(`upright`);
								}
								r.push(`并把新生儿交给${him}。`);
							} else {
								r.push(`当一名市民的肉棒插在${his}后穴中时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命想脱身，但他把${him}按到${his}肿胀的孕腹上，并压上${him}。${he}迅速分开${his}双腿，开始推出${his} ${babies}${UH}。${He}无法掩盖${his}双腿之间正在发生的事，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他因为${him}而强烈射精，并在${he}倒在${his}膨胀的子宫上时，给了${him}一记耳光。一旦${he}恢复得足以行动`);
								if (hasBothLegs(slave)) {
									r.push(`to ${his} feet,`);
								} else {
									r.push(`upright,`);
								}
								r.push(`${he} 把${his}的孩子召集起来，准备送走。`);
								humiliation = 1;
							}
						}
					}
					break;

				case Job.GLORYHOLE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在通过${his}限制性箱子的洞口吸吮阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}没有试图阻止${him}被呈上的阴茎继续吸吮。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子在出生后从${his}的屁股中被取出，挂在盒子里。${He}从未注意到，完全专注于从荣耀孔中探出的新阴茎。`);
						} else {
							r.push(`在通过${his}的拘禁箱的洞口吸吮阴茎时，${slave.slaveName}的身体开始诞下${his}族群的另一个后代。${He}迅速结束了那根阴茎，并叹了口气，深知即使${he}没有被拘禁，${he}也无法移动。又一根阴茎被塞进${his}被束缚的脸中，${he}被迫继续吸吮。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子从${his}挂在箱外的后部出生时就被取走。${He}连稍微转身都做不到，因此从没能看它一眼。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在通过${his}限制性箱子的洞口吸吮阴茎时，${slave.slaveName}的身体开始生出${his}族群的另一个后代。${He}没有试图阻止${him}被呈上的阴茎继续吸吮。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子在出生后从${his}的屁股中被取出，挂在盒子里。${He}从未注意到，完全专注于从荣耀孔中探出的新阴茎。`);
						} else {
							r.push(`在通过${his}的拘禁箱的洞口吸吮阴茎时，${slave.slaveName}的身体开始诞下${his}族群的另一个后代。${He}迅速结束了那根阴茎，随后意识到${he}根本无法移动${his}在箱中膨胀的身体。又一根阴茎被塞进${his}被束缚的脸中，${he}被迫继续吸吮。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子从${his}挂在箱外的后部出生时就被取走。${He}连稍微转身都做不到，因此从没能看它一眼。`);
						}
					}
					break;

				case Job.MILKED:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在被挤奶时，${slave.slaveName}的身体开始生出另一个${his}的后代。${He}表现出很少的兴趣，继续揉捏${his}的乳房。`);
							r.push(clothingBirth());
							r.push(`${He}对${his} ${children}毫无兴趣`);
							r.push(`被从挤奶栏中移除，转而完全专注于排空乳房。`);
						} else {
							r.push(`在被挤奶时，${slave.slaveName}的身体开始诞下${his}族群的另一个后代。在挤奶器和${his}的固定腹部之间，${he}最终被困在${his}巨大的怀孕身体上。`);
							r.push(clothingBirth());
							r.push(`${His}的孩子被带走了，${he}努力从${himself}身上下来。${He}呻吟着，${he}意识到牛奶罐子几乎满了，因为${his}的身体正在为${his}的族群生产大量的牛奶。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在被挤奶时，${slave.slaveName}的身体开始生出另一个${his}的后代。${He}表现出很少的兴趣，继续揉捏${his}的乳房。`);
							r.push(clothingBirth());
							r.push(`${He}对${his} ${children}毫无兴趣`);
							r.push(`被从挤奶栏中移除，转而完全专注于排空乳房。`);
						} else {
							r.push(`在被挤奶时，${slave.slaveName}的身体开始生出另一个${his}的后代。${He}变换到一个舒适的姿势来生产，同时挤奶器继续工作着${his}的乳房。`);
							r.push(clothingBirth());
							r.push(`${His} 的孩子被带走了，${he} 背着 ${his} 靠着墙休息。${He} 咽了口气，${he} 意识到牛奶罐几乎满了，因为 ${his} 的身体正在为 ${his} 的族群生产大量牛奶。`);
						}
					}
					break;

				case Job.FUCKTOY:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`当${slave.slaveName}心不在焉地坐在附近时，${slave.slaveName}的身体开始诞下${his}的又一个后代。${He}对此毫不在意，继续等着你使用${him}。`);
							r.push(clothingBirth());
							r.push(`你当然很享受这场表演，同时叫来一名仆从带走${his}的孩子，并清理仍然浑然不觉的育母。`);
						} else {
							r.push(`当${his}的肚子附近休息时，${slave.slaveName}的身体开始生出${his}的另一个后代，吓到了${him}。${He}向你寻求指导，你摇了摇头说"不"。没有允许移动${he}`);
							if (slave.devotion > 50) {
								r.push(`决定给你表演一番。`);
							} else if (slave.devotion > 20) {
								r.push(`不情愿地认定在你面前分娩也没那么糟。`);
							} else {
								r.push(`${his}的宫缩越来越频繁，${his}开始恐慌起来。`);
								humiliation = 1;
							}
							r.push(clothingBirth());
							r.push(`作为对这场表演的感谢，你帮忙把${his}疲惫的身体扶到沙发上，让${he}能恢复一下再回去履行${his}的职责。你叫来一名仆人带走${his}的孩子，并清理你的玩物。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`当${slave.slaveName}心不在焉地坐在附近时，${slave.slaveName}的身体开始诞下${his}的又一个后代。${He}对此毫不在意，继续等着你使用${him}。`);
							r.push(clothingBirth());
							r.push(`你当然很享受这场表演，同时叫来一名仆从带走${his}的孩子，并清理仍然浑然不觉的育母。`);
						} else {
							r.push(`当靠近时，${slave.slaveName}的身体开始诞生另一个${his}的族群，吓到了${him}。${He}向你寻求指导，你摇了摇头说"不"。没有离开${he}的许可，`);
							if (slave.devotion > 50) {
								r.push(`决定给你表演一番。`);
							} else if (slave.devotion > 20) {
								r.push(`不情愿地认定在你面前分娩也没那么糟。`);
							} else {
								r.push(`${his}的宫缩越来越频繁，${his}开始恐慌起来。`);
								humiliation = 1;
							}
							r.push(clothingBirth());
							r.push(`作为对这场表演的感谢，你帮忙把${his}疲惫的身体扶到沙发上，让${he}能恢复一下再回去履行${his}的职责。你叫来一名仆人带走${his}的孩子，并清理你的玩物。`);
						}
					}
					break;

				case Job.CONFINEMENT:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在禁闭中等待时，${slave.slaveName}的身体开始生下${his}的另一窝后代。由于${he}无法动弹，${he}只能任其发生。`);
							r.push(clothingBirth());
							r.push(`${He}挣扎了一分钟，才意识到${he}无法够到${his}的孩子。必须爬到${his}臃肿身体下方去取${his}孩子的仆人显然不太高兴，尤其是这周已经是第三次${he}不得不这么做。`);
						} else {
							r.push(`${slave.slaveName}被${his}的昏沉状态唤醒，因为${his}的身体开始诞生另一个${his}的族群。${He}努力摆好位置，却最终卡在了${his}巨大的肚子上。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} 溅出牢笼，当仆人再次来收取 ${his} 的孩子时。${He} 急忙试图将 ${his} 的庞大身躯重新塞回 ${his} 的牢笼，以免 ${he} 受到责备。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在禁闭中等待时，${slave.slaveName}的身体开始分娩${his}的另一窝后代。${He}摆出分娩姿势。`);
							r.push(clothingBirth());
							r.push(`${He}挣扎了一分钟，才意识到${his}的怀孕几乎占据了整个牢房，而${he}无法够到${his}的孩子。必须爬到${his}膨胀的身体下方去取${his}孩子的仆人显然不太高兴，尤其是因为这周已经是第三次了，${he}不得不这么做。`);
						} else {
							r.push(`${slave.slaveName} 被 ${his} 的昏沉状态惊醒，因为 ${his} 的身体开始分娩另一个 ${his} 的后代。${He} 努力摆出合适的位置，却因为 ${his} 肥大的肚子而卡在原地。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} 溅出牢笼，当仆人再次来收取 ${his} 的孩子时。${He} 急忙试图将 ${his} 的庞大身躯重新塞回 ${his} 的牢笼，以免 ${he} 受到责备。`);
						}
					}
					break;

				case Job.QUARTER:
				case Job.HOUSE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (random(0, 1) === 1) {
							r.push(`在给一名奴隶口交时，${slave.slaveName}的身体开始分娩${his}的又一窝后代。${He}无视这一情况，继续工作。`);
							r.push(clothingBirth());
							r.push(`奴隶对表演非常兴奋，把${him}推开，让${him}去收拾${his}的烂摊子。但${he}却努力将${his}的孩子带到${his}的乳房边，直到`);
							if (S.Stewardess) {
								r.push(`${S.Stewardess.slaveName} 冲 ${him} 大喊，让 ${his} 挪动那没用的屁股。`);
							} else if (V.HeadGirlID !== 0) {
								r.push(`${S.HeadGirl.slaveName} 冲 ${him} 大喊，让 ${his} 挪动那没用的屁股。`);
							} else {
								r.push(`冲${him}大喊，让${him}挪动${his}没用的屁股。`);
							}
						} else {
							r.push(`在努力擦拭顶层公寓的地板时，${slave.slaveName}的身体开始生下${his}的另一个孩子。${He}继续努力打扫，而${he}则拖着${his}的肚子在地板上滑行。`);
							r.push(clothingBirth());
							r.push(`而不是继续进行${his}的任务，${he}把${his}的孩子带到${his}的乳房直到`);
							if (S.Stewardess) {
								r.push(`${S.Stewardess.slaveName} 冲 ${him} 大喊，让 ${his} 挪动那没用的屁股。`);
							} else if (V.HeadGirlID !== 0) {
								r.push(`${S.HeadGirl.slaveName} 冲 ${him} 大喊，让 ${his} 挪动那没用的屁股。`);
							} else {
								r.push(`冲${him}大喊，让${him}挪动${his}没用的屁股。`);
							}
						}
					} else {
						if (random(0, 1) === 1) {
							r.push(`在给奴隶提供口部服务时，${slave.slaveName}的身体开始生下${his}的另一个孩子。${He}拼命想要挣脱，但他们抓住了${his}的头，强迫${him}回到他们的胯下。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`那奴隶被这场表演激得兴奋不已，把${him}推倒在地，${him}挣扎着想爬起来，还没来得及`);
							if (S.Stewardess) {
								r.push(`${S.Stewardess.slaveName}对${him}大喊。`);
							} else if (V.HeadGirlID !== 0) {
								r.push(`${S.HeadGirl.slaveName}对${him}大喊。`);
							} else {
								r.push(`shouts at ${him}.`);
							}
						} else {
							r.push(`在使用${his}臃肿的肚子擦拭顶层公寓地板时，${slave.slaveName}的身体开始孕育${his}家族的另一个成员。由于这并不是本周第一次发生这种情况，${he}为即将到来的分娩做好了${himself}的准备。`);
							r.push(clothingBirth());
							r.push(`${He}在房间里绕了一圈，然后抱起${his}的孩子，努力地${his}站起来。${He}缓慢地蹒跚着，把${his}的孩子放下。`);
						}
					}
					break;

				case Job.MASTERSUITE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧的大床上等待你归来时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}挣扎着想换个更舒服的姿势，最后还是放弃了。`);
								r.push(clothingBirth());
								r.push(`躺在你的床上，${he} 把 ${his} 的孩子拉到 ${his} 的乳房上，继续等待你。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName}愤怒地下令将${his} ${children}移走，并把${him}强行赶下床，以便在你回来前把床清理干净。`);
								}
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`当${slave.slaveName}作为主套房的fuckpit的底部时，${slave.slaveName}的身体开始孕育${his}族群的另一个后代。虽然${he}没有停止性交，但使用${him}的fucktoys停止了性交，并试图将${him}从坑里拖出来分娩。本能地，${he}开始将${his}婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。fucktoys放弃了将${his}臃肿的身体从坑里拉出来的努力，允许${him}在坑底安顿下来。对于${his}的孩子，${he}没有多想，试图将其他奴隶重新拉回 orgy 中。`);
							} else {
								r.push(`在主卧等待你归来时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}对此毫不在意，继续茫然地等待着。`);
								r.push(clothingBirth());
								r.push(`躺在 ${his} 的肚子上，${he} 把 ${his} 的孩子拉到 ${his} 的乳房上，继续等待你。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName}愤怒地下令将${his} ${children}移走，并在你回来前将${him}彻底清理干净。`);
								}
							}
						} else {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧的大床上等待你归来时，${slave.slaveName}的身体开始分娩${his}的另一名后代。${he}知道${he}无能为力，只能接受${he}将在你的床上分娩。`);
								r.push(clothingBirth());
								r.push(`${his}的孩子被抱走后，${he}被清理干净，床单也换好了，${he}挣扎着回到床上，恢复身体等待你归来。`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`在参与fuckpit狂欢时，${slave.slaveName}的身体开始诞下${his}族群的另一个后代。${He}知道${he}根本没有机会逃离fuckpit，因此${he}将${himself}留给其他fucktoys处置。他们高兴地摆出姿势，让${him}在他们分娩时取悦他们。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`一旦这些玩物对精疲力尽的母族长折磨完毕，他们就把 ${his} 孩子交给帮手，然后依偎在 ${his} 庞大的怀孕身躯上，而 ${he} 则在恢复 ${his} 力量。`);
							} else {
								r.push(`在主卧等待你归来时，${slave.slaveName}的身体开始分娩${his}的另一名后代。${He}知道${he}无法够到${his}的性玩具，所以${he}尽${his}所能把它们藏起来。${he}开始临产时，${He}急忙叫来一名仆人。`);
								r.push(clothingBirth());
								r.push(`仆人接走${his}的孩子，并扶${him}到房间里最大的垫子上，好让${him}恢复身体等待你归来。${he}稍一用力，把振动假阳具从${his}的屁股里推了出来，随后便躺下小睡。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧的大床上等待你归来时，${slave.slaveName}的身体开始分娩${his}的另一窝后代。${He}换了个更舒服的姿势。`);
								r.push(clothingBirth());
								r.push(`躺在你的床上，${he} 把 ${his} 的孩子拉到 ${his} 的乳房上，继续等待你。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName}愤怒地下令将${his} ${children}移走，并把${him}强行赶下床，以便在你回来前把床清理干净。`);
								}
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`当${slave.slaveName}作为主套房fuckpit的下位者时，${slave.slaveName}的身体开始诞下${his}族群的另一个后代。虽然${he}没有停止性交，但使用${him}的fucktoys却停止了，并试图将${him}从坑中拖出来分娩。本能地，${he}开始将${his}的婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。fucktoys放弃了将${his}臃肿的身体从坑中拉出来的努力，允许${him}在坑底安顿下来。对${his}的孩子毫无犹豫，${he}试图将其他奴隶重新拉回狂欢中。`);
							} else {
								r.push(`在主卧等待你归来时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}对此毫不在意，继续茫然地等待着。`);
								r.push(clothingBirth());
								r.push(`躺在 ${his} 的肚子上，${he} 把 ${his} 的孩子拉到 ${his} 的乳房上，继续等待你。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName}愤怒地下令将${his} ${children}移走，并在你回来前将${him}彻底清理干净。`);
								}
							}
						} else {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧的大床上等待你归来时，${slave.slaveName}的身体开始分娩${his}的另一窝后代。${He}迅速把${himself}移下床，叫来一名仆人，然后伏到${his}胀大的肚子上。`);
								r.push(clothingBirth());
								r.push(`${his}的孩子被抱走后，${he}被清理干净，床单也换好了，${he}挣扎着回到床上，恢复身体等待你归来。`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`在参与fuckpit狂欢时，${slave.slaveName}的身体开始诞下${his}族群的另一个后代。${He}试图爬出坑外，但其他fucktoys轻易地将${him}拉回坑中，并摆出姿势让${him}在他们分娩时取悦他们。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`一旦这些玩物对精疲力尽的母族长折磨完毕，他们就把 ${his} 孩子交给帮手，然后依偎在 ${his} 庞大的怀孕身躯上，而 ${he} 则在恢复 ${his} 力量。`);
							} else {
								r.push(`在主卧等待你归来时，${slave.slaveName}的身体开始分娩${his}的另一窝后代。${He}试图前往准备好的区域，却无法将${himself}从${he}正在玩的玩具中脱开。${He}叫仆人赶快过来，因为${he}已经开始分娩。`);
								r.push(clothingBirth());
								r.push(`仆人接走${his}的孩子，并扶${him}到房间里最大的垫子上，好让${him}恢复身体等待你归来。${he}稍一用力，把振动假阳具从${his}的屁股里推了出来，随后便躺下小睡。`);
							}
						}
					}
					break;

				case Job.CLUB:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} 正在炫耀 ${his} 怪诞的身躯，并试图通过跳舞以及 ${he} 能做到的一切来吸引市民。在 ${his} 的一次舞蹈中，${his} 的身体开始孕育出 ${his} 家族的另一个成员。${He} 继续跳舞，尽管 ${his} 的身体状况，直到 ${his} 的阵痛将 ${him} 拖到 ${his} 膨胀的腹部。`);
							r.push(clothingBirth());
							r.push(`多名市民把${him}拖进隔间，好趁舞池被弄干、${his}的孩子被带走时，戏弄${his}那疲惫不堪的巨大身体。`);
						} else if (slave.fetish === "humiliation") {
							r.push(`${slave.slaveName} 正在炫耀 ${his} 怪诞的身躯，并尽 ${he} 所能通过跳舞来吸引市民，同时时不时露出 ${his} 的私处和乳头。在 ${his} 的一次舞蹈中，${his} 的身体开始孕育出 ${his} 家族的另一个成员。${He} 向人群呼喊，为 ${his} 即将上演的新节目助兴。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`当${his}的孩子被带离舞池时，${he}在几位${his}兴奋的旁观者的帮助下，被带入了后方的房间之一。`);
						} else {
							r.push(`${slave.slaveName} 正在炫耀 ${his} 怪诞的身躯，并尽 ${he} 所能通过跳舞来吸引市民。在 ${his} 的一次舞蹈中，${slave.slaveName} 的身体开始孕育出 ${his} 家族的另一个成员。${He} 疯狂地挣扎着，反而更加引起了人们对 ${his} 无助状态的关注。${He} 被一群男人粗暴地拉进了一间侧房，他们期待着 ${he} 即将为他们表演的节目。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`只有当${his}的最后一个客户在${his}臃肿的躯体上射精后，${he}才会被交给${his}的孩子，并被允许休息。${He}在仆人来带走他们之前，享受了一刻与${his}新生儿在一起的时光。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} 正在炫耀 ${his} 怪诞的身躯，并试图通过跳舞以及 ${he} 能做到的一切来吸引市民。在 ${his} 的一次舞蹈中，${his} 的身体开始孕育出 ${his} 家族的另一个成员。${He} 继续跳舞，尽管 ${his} 的身体状况，直到 ${his} 的阵痛将 ${him} 拖到 ${his} 膨胀的腹部。`);
							r.push(clothingBirth());
							r.push(`多名市民把${him}拖进隔间，好趁舞池被弄干、${his}的孩子被带走时，戏弄${his}那疲惫不堪的巨大身体。`);
						} else if (slave.fetish === "humiliation") {
							r.push(`${slave.slaveName} 正在炫耀 ${his} 怪诞的身躯，并尽 ${he} 所能通过跳舞来吸引市民，同时时不时露出 ${his} 的私处和乳头。在 ${his} 的一次舞蹈中，${his} 的身体开始孕育出 ${his} 家族的另一个成员。${He} 向人群呼喊，为 ${his} 即将上演的新节目助兴。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`当${his}的孩子被带离舞池时，${he}在几位${his}兴奋的旁观者的帮助下，被带入了后方的房间之一。`);
						} else {
							r.push(`${slave.slaveName}正在炫耀${his}畸形的身体，并尽${he}所能跳舞以吸引市民。在${his}的一次舞蹈中，${slave.slaveName}的身体开始生出${his}族群的另一个成员。${He}笨拙地试图离开舞池，却发现有人正抚摸${his}巨大的腹部。${He}被一群男人粗暴地拉进侧房，他们期待着${he}即将为他们表演的演出。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`只有当${his}的最后一个客户在${his}臃肿的躯体上射精后，${he}才会被交给${his}的孩子，并被允许休息。${He}在仆人来带走他们之前，享受了一刻与${his}新生儿在一起的时光。`);
						}
					}
					break;

				case Job.CHOICE:
					if (!canWalk(slave)) {
						r.push(`正当${slave.slaveName}思考作为不能动弹的子宫该接什么活计时，${slave.slaveName}的身体开始分娩${his}的又一个后代。除了生产什么也做不了，${he}只好顺从即将到来的一切。`);
						r.push(clothingBirth());
						r.push(`${He}聚集起${his}的孩子并恢复${his}的力量，然后寻找仆人将${his}的孩子交给他们。${He}决定在这一天剩下的时间里休息，然后再去选择${his}的下一个任务。`);
					} else {
						if (slave.fetish === "humiliation") {
							r.push(`在 penthouse 慢慢徘徊，决定 ${his} 的帖子时，${slave.slaveName} 的身体开始诞生 ${his} 的另一个后代。察觉到机会，${he} 摇摇晃晃地走向最近的阳台，俯瞰着城市。${He} 喊道，确保所有人的目光都集中在 ${him} 上，看接下来会发生什么。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He}聚集起${his}的孩子并恢复${his}的力量，然后寻找仆人将${his}的孩子交给他们。${He}决定在这一天剩下的时间里休息，然后再去选择${his}的下一个任务。`);
						} else {
							r.push(`在顶层公寓里慢慢徘徊、决定${his}的岗位时，${slave.slaveName}的身体开始分娩${his}的又一个孩子。由于无法及时赶到准备好的产房，${he}找了一个僻静的房间分娩。`);
							r.push(clothingBirth());
							r.push(`${He}聚集起${his}的孩子并恢复${his}的力量，然后寻找仆人将${his}的孩子交给他们。${He}决定在这一天剩下的时间里休息，然后再去选择${his}的下一个任务。`);
						}
					}
					break;

				case Job.SPA:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`当${slave.slaveName}泡在水疗池中时，${slave.slaveName}的身体开始分娩${his}的又一只子嗣。随着${he}开始为${himself}的出生做准备，`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName} 费力地把${him}从池子里拉出来，并瞪了${him}一眼。`);
							} else {
								r.push(`其他沐浴者好奇地观看着。`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${his}的孩子们很快被擦干，${he}开始给他们哺乳。一名仆人很快过来把${his}的孩子们带走。`);
						} else {
							r.push(`${slave.slaveName}泡在水疗池中时，身体开始分娩${his}的又一个孩子。当${he}开始为${himself}准备水中分娩时，`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName}调整位置以协助${him}。`);
							} else {
								r.push(`其他沐浴者好奇地观看着。`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${his}的孩子们很快被擦干，${he}开始给他们哺乳。一名仆人很快过来把${his}的孩子们带走。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`当${slave.slaveName}泡在水疗池中时，${slave.slaveName}的身体开始分娩${his}的又一只子嗣。随着${he}开始为${himself}的出生做准备，`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName} 费力地把${him}从池子里拉出来，并瞪了${him}一眼。`);
							} else {
								r.push(`其他沐浴者好奇地观看着。`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${his}的孩子们很快被擦干，${he}开始给他们哺乳。一名仆人很快过来把${his}的孩子们带走。`);
						} else {
							r.push(`在去更衣室准备好好泡个澡时，${slave.slaveName}的身体开始分娩${his}的又一个孩子。${He}匆匆赶进更衣室，却发现里面异常拥挤。别无选择之下，${he}摆出了分娩姿势。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`在场的其他几名奴隶没有被${his}的突然闯入制住，她们帮${him}照看${his}的孩子，其余人则在一旁看戏。`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName} 被骚动吸引过来，把其他奴隶赶出去，并扶新妈妈去一间私人休息室放松。`);
							} else {
								r.push(`很快一名仆人到来，把${his}的孩子带走，而${he}则被领进浴室清洗并放松。`);
							}
						}
					}
					break;

				case Job.SCHOOL:
					if (!canWalk(slave)) {
						r.push(`在 ${V.schoolroomName} 的一堂课上，${slave.slaveName} 的身体开始诞生 ${his} 的另一个后代。由于这并不是 ${he} 本周第一次打断课程，而且 ${he} 太重无法移动，${he} 被允许就在 ${he} 所在的位置进行分娩。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He}在课程慢慢恢复时挣扎着抱起${his}的新生儿。环顾四周，${he}忍不住注意到其他所有学生都在咯咯笑着，朝${him}指指点点。`);
					} else {
						r.push(`在 ${V.schoolroomName} 的一堂课上，${slave.slaveName} 的身体开始诞生 ${his} 的另一个后代。由于这并不是 ${he} 本周第一次打断课程，${he} 被扶进了相邻的储藏室。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He}努力聚集${his}名新生儿童，并慢慢地让${himself}离开课堂。${He}不禁注意到其他学生都在窃笑并指指点点，看着${he}蹒跚地走出去。`);
					}
					break;

				case Job.CLASSES:
					if (!canWalk(slave)) {
						r.push(`在${V.assistant.name}授课期间，${slave.slaveName}的身体开始诞下${his}的另一窝后代。你的助手停了下来，等着${him}生完——之前好几次之后她就已经放弃了。`);
						r.push(clothingBirth());
						r.push(`分娩让${he}精疲力尽，${his}孩子被带走清理时，${he}获准短暂休息，随后课程继续。`);
					} else {
						r.push(`在${V.assistant.name}授课期间，${slave.slaveName}的身体开始诞下${his}的另一窝后代。你的助手停了下来，等着${him}生完——之前好几次之后她就已经放弃了。`);
						r.push(clothingBirth());
						r.push(`分娩让${he}精疲力尽，${his}孩子被带走给${himself}清理时，${he}获准短暂休息，随后课程继续。`);
					}
					break;

				case Job.BROTHEL:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (pbw > 80) {
								r.push(`在含着顾客的阴茎时，${slave.slaveName}的身体开始把${his}的又一个孩子生到他身上。丝毫没有停下的迹象，他挣扎着想将${his}的庞大身躯推开。本能地，${he}开始将${his}的婴儿推出，毫不在意谁可能正盯着${his}裸露的胯部。${He}被递来${his}的孩子，${he}将其紧抱到${his}胸前，然后招手示意下一位顾客的阴茎。`);
							} else if (pbw > 60) {
								r.push(`在吸吮一名顾客的阴茎时，${slave.slaveName}的身体开始分娩${his}的又一个孩子。${He}没有放慢的迹象，于是他允许${him}继续。`);
								r.push(clothingBirth());
								r.push(`他把${his}的喉咙弄出精液，然后把${his}的孩子放在${his}的乳房上，同时${he}召唤下一位顾客的阴茎。`);
							} else if (pbw > 40) {
								r.push(`在舔舐顾客的阴道时，${slave.slaveName}的身体开始生出另一个属于${his}的后代。${He}没有显示出任何减缓的迹象，因此她允许${him}继续。`);
								r.push(clothingBirth());
								r.push(`顾客泼水到 ${his}脸上，然后将 ${his}的孩子放在 ${his}的乳房上，此时 ${he}开始召唤下一位顾客的阴道。`);
							} else {
								r.push(`在${his}的屁股里接受顾客的阴茎时，${slave.slaveName}的身体开始生出另一个${his}的后代。${He}没有放慢速度的迹象，所以他允许${him}继续。本能地，${he}开始将${his}婴儿推出去，对谁可能在看${his}裸露的屁股毫不在意。他因为${him}而强烈地勃起，并在将${him}打了一记屁股后，把${him}和${his}的孩子交给了他。${He}将孩子带到${his}的乳房前，然后示意下一个顾客的阴茎过来。`);
							}
						} else {
							if (pbw > 80) {
								r.push(`在骑着顾客的阴茎时，${slave.slaveName}的身体开始生出另一个${his}的后代。${He}拼命挣扎着让他把${him}推到${his}膨胀的子宫里，并骑上${him}。他彻底享受着${his}收缩的阴道，然后拔出阴茎站在${him}上方，开始手淫。很快，${he}张开${his}的双腿，开始推出${his}婴儿${UH}。${He}无法隐藏发生在${his}双腿之间的事情，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他来到${his}疲惫的身体旁，随后继续前行，留下${him}恢复并等待${his}孩子被送走。`);
								humiliation = 1;
							} else if (pbw > 60) {
								r.push(`在吸吮顾客的阴茎时，${slave.slaveName}的身体开始诞生${his}族群的另一个成员。由于${he}无法移动${himself}，${he}继续吸吮。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`他把精液射进${his}的喉咙，然后让${him}倒在${his}膨胀的身体上。当${he}恢复过来时，${he}将${his}的孩子聚集起来，准备送出。`);
							} else if (pbw > 40) {
								r.push(`在舔舐顾客的阴道时，${slave.slaveName}的身体开始诞生${his}族群的另一个成员。由于${he}无法移动${himself}，${he}继续舔舐。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`她射在 ${his} 脸上，然后帮 ${him} 转到 ${his} 身后，并把新生儿交给 ${him}。`);
							} else {
								r.push(`当${his}的屁股里正含着一名客人的阴茎时，${slave.slaveName}的身体开始分娩${his}的另一窝后代。${He}拼命挣扎着想脱身，但他把${him}按到${his}胀大的子宫上，并骑上${him}。${he}迅速分开${his}的双腿，开始推出${his} ${babies}${UH}。${He}无法掩饰${his}双腿之间正在发生的事，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他因为${him}而强烈射精，并在${him}的屁股上拍了一巴掌，而${he}则倒在${his}膨胀的子宫上。一旦${he}恢复到足以收集${his}的孩子，${he}就会等待它被送出。`);
								humiliation = 1;
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (pbw > 80) {
								r.push(`在为顾客口交时，${slave.slaveName}的身体开始在他身上生出${his}族群的另一个孩子。他没有任何停止的迹象，努力将${his}庞大的身躯推开。本能地，${he}开始将${his}婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。${He}被递上${his}孩子，${he}紧紧抱住${his}的乳房，然后寻找下一个市民的阴茎。`);
							} else if (pbw > 60) {
								r.push(`在吸吮一名顾客的阴茎时，${slave.slaveName}的身体开始产下${his}的另一名后代。${He}没有丝毫放慢的迹象，于是他允许${him}调整姿势继续。`);
								r.push(clothingBirth());
								r.push(`他顺着${his}的喉咙滑下去，然后将${his}的孩子放在${his}的乳房上，此时${he}开始寻找下一个市民的阴茎。`);
							} else if (pbw > 40) {
								r.push(`当她在舔顾客的阴道时，${slave.slaveName}的身体开始生出另一个${his}的后代。${He}没有显示出任何放慢的迹象，因此她允许${him}重新定位并继续。`);
								r.push(clothingBirth());
								r.push(`顾客泼水到 ${his}脸上，然后将 ${his}的孩子放在 ${his}的乳房上，此时 ${he}开始寻找下一位顾客的阴道。`);
							} else {
								r.push(`在用${his}的屁股为顾客口交时，${slave.slaveName}的身体开始生出${his}族群的另一个孩子。${He}没有任何放慢的迹象，所以他允许${him}重新定位并继续。本能地，${he}开始将${his}婴儿推出去，对谁可能在观看${his}裸露的屁股毫不在意。他因为${him}而强烈地射精，并给了${him}一个耳光，然后将${him}递上${his}孩子。${He}将其带到${his}的乳房前，然后寻找下一个顾客的阴茎。`);
							}
						} else {
							if (pbw > 80) {
								r.push(`在骑乘顾客的肉棒时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命想要脱身，但他把${him}猛地按到${his}胀大的子宫上，并骑上${him}。他尽情享受着${his}收缩的屄，随后抽身而出，站在${him}上方手淫。${he}迅速分开${his}的双腿，开始把${his} ${babies}${UH}挤出来。${He}无法掩饰${his}双腿之间正在发生的事，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他来到${his}疲惫的身体旁，随后继续前行，留下${him}休养并接走${his}那个即将被送走的孩子。`);
								humiliation = 1;
							} else if (pbw > 60) {
								r.push(`在吸吮顾客的肉棒时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命想要脱身，但他抓住${his}的头，把${him}猛地按回他的胯间。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`他把精液射进${his}的喉咙，然后让${him}倒在${his}膨胀的身体上。当${he}恢复过来时，${he}将${his}的孩子聚集起来，准备送出。`);
							} else if (pbw > 40) {
								r.push(`在舔舐顾客的屄时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命想要脱身，但她抓住${his}的头，把${him}猛地按回${his}的胯间。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`她在帮助 ${him} 之前射在了 ${his} 脸上`);
								if (hasBothLegs(slave)) {
									r.push(`to ${his} feet`);
								} else {
									r.push(`upright`);
								}
								r.push(`并把新生儿交给${him}。`);
							} else {
								r.push(`在用${his}的屁股接纳顾客的肉棒时，${slave.slaveName}的身体开始分娩${his}的又一个后代。${He}拼命想要脱身，但他把${him}猛地按到${his}胀大的子宫上，并骑上${him}。${he}迅速分开${his}的双腿，开始把${his} ${babies}${UH}挤出来。${He}无法掩饰${his}双腿之间正在发生的事，`);
								if (slave.fetish === "humiliation") {
									r.push(`但这只会让它更令人兴奋。`);
								} else {
									r.push(`于是 ${he} 忍受着它。`);
								}
								r.push(`他因为${him}而强烈射精，并在${he}倒在${his}膨胀的子宫上时，给了${him}一记耳光。一旦${he}恢复得足以行动`);
								if (hasBothLegs(slave)) {
									r.push(`to ${his} feet,`);
								} else {
									r.push(`upright,`);
								}
								r.push(`${he} 把${his}的孩子召集起来，准备送走。`);
								humiliation = 1;
							}
						}
					}
					break;

				case Job.CONCUBINE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						// TODO: fill out
					} else {
						r.push(`${slave.slaveName} 捧着 ${his} 隆起的肚子，等待你归来，这时 ${his} 的身体开始分娩 ${his} 的又一个孩子。因为未能让你看到这一幕而难过，${he} 开始摇摇摆摆地去找你。等 ${he} 到达你的办公室时，${he} 几乎快要憋不住 ${his} 的孩子了。你起身迎接 ${him}，并费力地扶 ${him} 坐到沙发上，险些来不及。`);
						r.push(clothingBirth());
						r.push(`你抱着孩子，你们两人休息片刻，然后把孩子送走，再一起度过更亲密的时光。在帮 ${him} 回到你的套房之前，你特别关照了 ${his} 过度受刺激的肚子。`);
					}
					break;

				case Job.HEADGIRLSUITE:
					({he2, his2} = getPronouns(S.HeadGirl).appendSuffix("2"));
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} 被一阵强烈的收缩从 ${his} 的休息中惊醒。${He} 尝试翻身，但失败后，又开始因另一阵收缩而重新入睡，${his} 的身体被剧烈地摇晃着。${His} 的身体开始产出 ${his} 家族的另一个成员。`);
							r.push(clothingBirth());
							r.push(`${He} 抱起 ${his} 的孩子，将其放在 ${his} 的乳房上，然后在 ${S.HeadGirl.slaveName} 从 ${his2} 的职责中返回之前继续休息。`);
						} else {
							r.push(`${slave.slaveName}的身体开始孕育${his}的另一个后代。${He}试图翻滚，失败后便用爪子抓挠${his}巨大的腹部，另一次收缩席卷了${his}的身体。`);
							r.push(clothingBirth());
							r.push(`${He} 费力地抱起 ${his} 的孩子，把他们送到 ${his} 的胸前。${He} 等待 ${S.HeadGirl.slaveName} 回来，希望 ${he2} 能在又一个孩子从 ${him} 体内出来之前赶到。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} 被一阵强烈的收缩从 ${his} 的休息中唤醒。${He} 滚向一边，开始重新入睡，而另一阵收缩又席卷了 ${his} 的身体。${His} 的身体开始诞下 ${his} 的族群中的另一个成员。`);
							r.push(clothingBirth());
							r.push(`${He} 抱起 ${his} 的孩子，将其放在 ${his} 的乳房上，然后在 ${S.HeadGirl.slaveName} 从 ${his2} 的职责中返回之前继续休息。`);
						} else {
							r.push(`${slave.slaveName}的身体开始诞下${his}的另一个后代。${He}翻了个身，用爪子抓挠${his}巨大的腹部，另一阵收缩席卷了${his}的身体。`);
							r.push(clothingBirth());
							r.push(`${He}努力收集${his}的孩子，将他们放在为${him}准备的摇篮中。${He}蹒跚着离开去洗澡，而你的仆人们则清理现场并移走${his}的孩子。清理完毕后，${he}回到休息处，清楚地知道${S.HeadGirl.slaveName}在回来后会迫不及待地想和${his}的身体玩耍。`);
						}
					}
					break;

				case Job.ARCADE:
					r.push(`一股液体从${slave.slaveName}的阴道涌出，接着负责游戏厅的 attendant 在${his}暴露的臀部挂上了“暂停营业”的牌子。当${his}的嘴中塞满了顾客的阴茎时，${his}的身体本能地将${his}的孩子生入了等待的篮子中。当他们被带走后，${his}的臀部被清理干净，牌子也被取下。`);
					break;

				case Job.CLINIC:
					if (S.Nurse) {
						({he2, his2} = getPronouns(S.Nurse).appendSuffix("2"));
					}
					r.push(`${slave.slaveName} 正处于分娩的最佳位置，这时 ${his} 的身体开始推出 ${his} 的又一个孩子。`);
					if (S.Nurse) {
						r.push(S.Nurse.slaveName);
					} else {
						r.push(`A freelance nurse`);
					}
					r.push(`接生${his}的孩子，随后把孩子带走。不久后${he2}回来照看${his2}病人永无止境的妊娠。`);
					break;

				case Job.CELLBLOCK:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`在禁闭中等待时，${slave.slaveName}的身体开始分娩${his}的另一窝后代。${He}摆出分娩姿势。`);
						r.push(clothingBirth());
						r.push(`${He}挣扎了一分钟，才意识到${his}的怀孕几乎占据了整个牢房，而${he}无法够到${his}的孩子。必须爬到${his}膨胀的身体下方去取${his}孩子的仆人显然不太高兴，尤其是因为这周已经是第三次了，${he}不得不这么做。`);
					} else {
						r.push(`${slave.slaveName} 被 ${his} 的昏睡状态所唤醒，因为 ${his} 的身体开始孕育 ${his} 的族群中的另一个成员。${He} 努力想要摆出合适的位置，但最终因为 ${his} 肥大的腹部和无法正常移动 ${himself} 而卡住了。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He} 溅出牢笼，当仆人再次来收取 ${his} 的孩子时。${He} 急忙试图将 ${his} 的庞大身躯重新塞回 ${his} 的牢笼，以免 ${he} 受到责备。`);
					}
					break;

				default:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在不经意间抚摸着 ${his} 的怀孕状态时，${slave.slaveName} 的身体开始孕育 ${his} 族群中的另一个成员。${He} 继续着，直到宫缩将 ${him} 拖到了 ${his} 肿胀的腹部上。`);
							r.push(clothingBirth());
							r.push(`${He} 将 ${his} 的孩子带到 ${his} 的乳房上，并在 ${his} 的庞大身躯上休息，直到一名仆人取走了 ${his} 的孩子，并帮助 ${him} 返回到 ${his} 的床上。`);
						} else {
							if (random(0, 1) === 1) {
								r.push(`在等待被帮助前往${his}下一项任务时，${slave.slaveName}的身体开始孕育${his}族群的另一个成员。无能为力的${he}被迫在${he}所在的地方分娩。`);
								r.push(clothingBirth());
								r.push(`${He}抱起${his}的孩子，恢复${his}的力量，同时继续${his}等待仆人帮助${him}前往${his}任务。`);
							} else {
								r.push(`在食堂用餐时，${slave.slaveName}的身体开始分娩${his}的又一个孩子。${he}动弹不得，${himself}发现自己被困在所有正在用餐的奴隶中间。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`${He}把${his}的孩子拢到身边，等着有人把自己从恶毒的嘲弄中救出来，心里清楚那些讥笑和哄笑。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`在不经意间抚摸着 ${his} 的怀孕状态时，${slave.slaveName} 的身体开始孕育 ${his} 族群中的另一个成员。${He} 继续着，直到宫缩将 ${him} 拖到了 ${his} 肿胀的腹部上。`);
							r.push(clothingBirth());
							r.push(`${He} 将 ${his} 的孩子带到 ${his} 的乳房上，并在 ${his} 的庞大身躯上休息，直到一名仆人取走了 ${his} 的孩子，并帮助 ${him} 返回到 ${his} 的床上。`);
						} else if (slave.fetish === "humiliation") {
							r.push(`在任务之间蹒跚穿过豪宅时，${slave.slaveName}的身体开始孕育${his}族群的另一个成员。察觉到机会，${he}蹒跚着走向最近的阳台，俯瞰城市。${He}大声呼喊，确保所有人的目光都集中在${him}身上，看接下来会发生什么。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He}聚集起${his}个孩子，恢复${his}的力量，然后找到一名仆人，将${his}个孩子交给对方。${He}重新开始${his}之前的任务，迫不及待地等待下一个孩子进入位置。`);
						} else {
							if (random(0, 1) === 1) {
								r.push(`在前往${his}下一项任务的途中，${his}蹒跚地穿过豪宅，${slave.slaveName}的身体开始孕育${his}族群的另一个成员。由于无法及时赶到准备好的产房，${he}只好找了一个隐秘的房间生产。`);
								r.push(clothingBirth());
								r.push(`${He}抱起${his}的孩子，恢复${his}的力量，然后找一名仆人将${his}的孩子交给对方，接着蹒跚地前往${his}的任务。`);
							} else {
								r.push(`在前往食堂的${his}路上，${slave.slaveName}在豪宅中蹒跚而行时，${his}的族群又诞生了一个新成员。由于无法及时赶到准备好的产房，${he}发现${himself}被困在一群用餐奴隶的中间。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`${He} 抱起 ${his} 的孩子，恢复 ${his} 的体力，然后试图逃到嘲弄人群看不到的地方。${he} 找到一个仆人，把 ${his} 的孩子交给对方后，匆忙赶回 ${his} 的床边，想躲开嘲笑、把 ${himself} 藏起来，尽管 ${his} 巨大的肚子让 ${his} 的毯子无法盖住 ${him}。`);
							}
						}
					}
			}
		} else {
			// add extra events here (moving between jobs | after work)
			if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
				r.push(`${He}'在你的折磨过程中已经分娩过足够多次，以至于你开始拿它当游戏; 也许你想看看自己能打多用力 ${him} before you cause ${his} water to break, or maybe you try to break it yourself. If you time it right, it's even possible to force ${him} 一次生出两个婴儿！ 最棒的是，不管从里面出来多少个 ${him}, ${he} 从不会错过那个巨大的目标，也就是 ${his} gravid middle.`);
			} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
				if (random(1, 20) > suddenBirth) {
					r.push(`持续的性交习惯性地让 ${him} 进入分娩，迫使你停下来，让 ${him} 有片刻时间生出孩子。一旦孩子被送出，你结束休息，继续与 ${his} 交配。`);
					if (canDoVaginal(slave)) {
						if (slave.mpreg === 0) {
							r.push(`sore, gaping`);
						}
						r.push(`pussy`);
					} else {
						if (slave.mpreg === 1) {
							r.push(`sore, gaping buttpussy`);
						} else {
							r.push(`anus`);
						}
					}
					r.push(`一边享受着被你压在身下的${his}腹中胎儿传来的躁动。`);
				} else {
					if (canDoVaginal(slave) && slave.mpreg === 0) {
						r.push(`你不满地呻吟，感觉到自己开始被另一个 ${his} 家族的后代从 ${his} 阴道中挤出。你叹了口气，只能转而自慰，直到那个婴儿完全出生并被带走，你才能重新开始与 ${his} 装满婴儿的躯体进行性交，直到你不可避免地再次让 ${him} 进入分娩，然后这一切又重复一遍。`);
					} else if (canDoVaginal(slave)) {
						if (canPenetrate(V.PC) || V.PC.clit >= 3) {
							r.push(`你因又一根……的压力而愉悦地呻吟 ${his} brood beginning to move through ${his} rectum. The feeling of it pushing down against your ${V.PC.clit >= 3 ? "clit" : "dick"} makes everything feel so wonderfully tight. In fact, maybe too tight; you struggle to extract yourself from the clenching orifice before you find your tool painfully crushed. With a stimulating pop, you pull out just as ${his} baby slips from ${his} rectum, climaxing in the`);
							if (isVirile(V.PC)) {
								r.push(`进行处理并用一阵精液洗礼它。`);
							} else {
								r.push(`process.`);
							}
							r.push(`一旦宝宝被照顾好，你将${him}弯下腰，放在${his}巨大的腹部上，继续与${him}发生关系，希望能再次触发另一个宝宝的出生。`);
						} else {
							r.push(`又一只${his}的后代滑入${his}的直肠，那股压力把你的穿戴式假阳具卡在了原地，你不悦地咕哝了一声。你试着扭动把它弄松，但它纹丝不动。你叹了口气，在婴儿从${his}的屁眼弹出时接住它，然后把它交出去，并评估自己最喜欢的玩具被压得有多扁。`);
						}
					} else if (canDoAnal(slave) && slave.mpreg === 1) {
						r.push(`你因不满而呻吟，感到自己被 ${his} 的肛门堵在外面，另一个 ${his} 家族的头颅正顶着你。你叹了口气，只好转而自慰，直到那个小家伙完全出生并被送走，这样你才能重新开始与 ${his} 装有婴儿填充物的身体交配，直到你不可避免地让 ${him} 再次怀孕，然后这一切又会重复一遍。`);
					} else {
						if (canPenetrate(V.PC) || V.PC.clit >= 3) {
							r.push(`当又一根……的压力传来时，你愉悦地呻吟 ${his} brood slipping into ${his} birth canal forces ${his} rectum to tighten around your ${V.PC.clit >= 3 ? "clit" : "dick"}. It quickly becomes way too tight; you struggle to dislodge yourself from the clenching orifice before you get completely crushed. With a stimulating pop, you pull out just as ${his} baby slips from ${his} pussy, climaxing in the`);
							if (isVirile(V.PC)) {
								r.push(`进行处理并用一阵精液洗礼它。`);
							} else {
								r.push(`process.`);
							}
							r.push(`一旦宝宝被照顾好，你将${him}弯下腰，放在${his}巨大的腹部上，继续与${him}发生关系，希望能再次触发另一个宝宝的出生。`);
						} else {
							r.push(`你不满地咕哝着，另一只${his}的族群滑入${his}的产道，压迫着你的 strapon 并将其固定住。你试图扭动它，但它就是无法移动。你叹了口气，接住${his}的婴儿，它从${his}的阴道中出来后，你把它交给别人，然后评估一下你最喜欢的玩具被压碎的程度。`);
						}
					}
				}
			} else if (!canWalk(slave)) {
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`在不经意间抚摸着 ${his} 的怀孕状态时，${slave.slaveName} 的身体开始孕育 ${his} 族群中的另一个成员。${He} 继续着，直到宫缩将 ${him} 拖到了 ${his} 肿胀的腹部上。`);
					r.push(clothingBirth());
					r.push(`${He} 将 ${his} 的孩子带到 ${his} 的乳房上，并在 ${his} 的庞大身躯上休息，直到一名仆人取走了 ${his} 的孩子，并帮助 ${him} 返回到 ${his} 的床上。`);
				} else {
					if (random(0, 1) === 1) {
						r.push(`在等待被帮助前往${his}下一项任务时，${slave.slaveName}的身体开始孕育${his}族群的另一个成员。无能为力的${he}被迫在${he}所在的地方分娩。`);
						r.push(clothingBirth());
						r.push(`${He}抱起${his}的孩子，恢复${his}的力量，同时继续${his}等待仆人帮助${him}前往${his}任务。`);
					} else {
						r.push(`在食堂用餐时，${slave.slaveName}的身体开始分娩${his}的又一个孩子。${he}动弹不得，${himself}发现自己被困在所有正在用餐的奴隶中间。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He}把${his}的孩子拢到身边，等着有人把自己从恶毒的嘲弄中救出来，心里清楚那些讥笑和哄笑。`);
					}
				}
			} else {
				if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`在漫无目的地游荡于顶层公寓时，${slave.slaveName}的身体开始孕育${his}的另一个孩子。${He}继续前行，直到阵痛将${him}拉向${his}隆起的腹部。`);
					r.push(clothingBirth());
					r.push(`${He}将${his}孩子带到${his}的乳房旁，倚靠在${his}的肿块上休息，直到一名仆人带走${his}的孩子并帮助${him}返回`);
					if (hasBothLegs(slave)) {
						r.push(`to ${his} 脚。`);
					} else {
						r.push(`upright.`);
					}
				} else if (slave.fetish === "humiliation") {
					r.push(`在任务之间蹒跚穿过豪宅时，${slave.slaveName}的身体开始孕育${his}族群的另一个成员。察觉到机会，${he}蹒跚着走向最近的阳台，俯瞰城市。${He}大声呼喊，确保所有人的目光都集中在${him}身上，看接下来会发生什么。`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`${He}聚集起${his}个孩子，恢复${his}的力量，然后找到一名仆人，将${his}个孩子交给对方。${He}重新开始${his}之前的任务，迫不及待地等待下一个孩子进入位置。`);
				} else {
					if (random(0, 1) === 1) {
						r.push(`在摇摇摆摆穿过顶层公寓前往${his}下一个任务的途中，${slave.slaveName}的身体开始分娩${his}的又一个孩子。由于来不及赶到准备好的产房，${he}找了一个僻静的房间分娩。`);
						r.push(clothingBirth());
						r.push(`${He}抱起${his}的孩子，恢复${his}的力量，然后找一名仆人将${his}的孩子交给对方，接着蹒跚地前往${his}的任务。`);
					} else {
						r.push(`在前往食堂的${his}路上，${slave.slaveName}在豪宅中蹒跚而行时，${his}的族群又诞生了一个新成员。由于无法及时赶到准备好的产房，${he}发现${himself}被困在一群用餐奴隶的中间。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He} 抱起 ${his} 的孩子，恢复 ${his} 的体力，然后试图逃到嘲弄人群看不到的地方。${he} 找到一个仆人，把 ${his} 的孩子交给对方后，匆忙赶回 ${his} 的床边，想躲开嘲笑、把 ${himself} 藏起来，尽管 ${his} 巨大的肚子让 ${his} 的毯子无法盖住 ${him}。`);
					}
				}
			}
		}
		App.Events.addParagraph(el, r);
		return el;
	}

	function birthDescription() {
		const el = document.createElement("p");
		let He2;
		let he2;
		let his2;
		const r = [];
		const HGL = App.Entity.facilities.headGirlSuite.hostedSlaves();
		const babies = slave.pregType > 1 ? `babies` : `baby`;
		const children = slave.pregType > 1 ? `children` : `child`;
		const childrenAre = slave.pregType > 1 ? `children are` : `child is`;
		const newborns = slave.pregType > 1 ? `newborns` : `newborn`;
		const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 在过程中因高潮而抽搐` : ``;

		if (birthDamage > 5 || V.universalRulesCSec === 1) {
			if (V.universalRulesCSec === 1 || (slave.mpreg === 0 && slave.vagina < 0)) {
				cSection = true;
				if (V.clinic !== 0) {
					r.push(`${slave.slaveName} 自${he}起被带去${V.clinicName}`);
					if (slave.mpreg === 0 && slave.vagina < 0) {
						r.push(`分娩时需要剖腹产。`);
					} else {
						r.push(`已安排接受剖腹产手术。`);
					}
					r.push(`${He} 是从 ${his} 的衣服中被帮助到舒适的医院床上休息，直到手术室准备就绪。几分钟后，${he} 被转移到手术区。在完成 ${his} 的剖腹产手术后，${he} 被送回恢复区休息。${His} ${childrenAre} 被立即带走，${he} 被留下观察，以确保 ${he} 能够康复。`);
				} else {
					r.push(`${slave.slaveName} 自${he}起被带去接受自动手术`);
					if (slave.mpreg === 0 && slave.vagina < 0) {
						r.push(`将需要剖腹产才能分娩。${He}被从${his}的衣服中剥出来，安置在手术台上。${He}很快被麻醉，并接受了剖腹产，因为${he}没有可供分娩的孔洞。`);
					} else {
						r.push(`被安排进行剖宫产手术。${He} 被脱去 ${his} 的衣服，安置在手术台上。${He} 被迅速麻醉，并接受剖宫产手术，以避免潜在问题并保住 ${his}`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`vagina.`);
						}
					}
					r.push(`手术很快，${he}被移到床上恢复。当${he}醒来时，${his} ${children}`);
					if (slave.pregType > 1) {
						r.push(`have`);
					} else {
						r.push(`has`);
					}
					r.push(`已经被带走了。`);
				}
			} else {
				if (V.clinic !== 0) {
					if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`你知道${he}在分娩时会很痛苦，所以你暂时没有理由中断你的折磨。你享受看着${his}徒劳地试图成为母亲，直到积聚的血液提醒你，让${him}这么快就死去会缩短你的乐趣。你让${him}去${V.clinicName}，在那里${he}得到了帮助`);
					} else {
						r.push(`${He} 被送往 ${V.clinicName}，因为 ${he} 可能面临分娩并发症。${He} 从 ${his} 的衣物中得到帮助和`);
					}
					r.push(`进入舒适的医院病床放松，直到${he}准备好。${He}让${himself}感到舒适，并开始接生${his} ${babies}，完全意识到${his}在看着助手们。`);
					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						r.push(`${His}的身体如此敏感，以至于即使难产对${him}来说也是一种极为愉悦的体验。`);
					}
					if (birthDamage > 10) {
						cSection = true;
						r.push(`经过数小时的剧烈分娩，${he}被转移到手术区。紧急剖腹产之后，${he}被送回恢复区休息。`);
					} else {
						r.push(`After several hours,`);
						if (slave.geneticQuirks.uterineHypersensitivity !== 1) {
							r.push(`以及一点点吗啡，`);
						}
						r.push(`${he}成功分娩了。`);
					}
					r.push(`${His} ${childrenAre} 被迅速带走，${he} 则留在观察之下，以确保 ${he} 恢复。`);
				} else {
					cSection = true;
					if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
						r.push(`你知道${he}在分娩时会很困难，所以你看到没有理由中断你的折磨会话。你享受看着${his}徒劳地试图成为母亲，直到积聚的血液提醒你，让${him}这么快死去会缩短你的乐趣。你将${him}送往自动手术室，进行`);
					} else {
						r.push(`${He} 被带到自动手术台，因为 ${he} 分娩时很可能出现并发症。${He} 被从 ${his} 的衣服里剥光，并`);
					}
					r.push(`被安置在手术台上。${He}被迅速麻醉并接受剖腹产手术，以避免潜在的问题。手术很快完成，${he}被转移到床上恢复。当${he}醒来时，${his} ${children}`);
					if (slave.pregType > 1) {
						r.push(`have`);
					} else {
						r.push(`has`);
					}
					r.push(`已经被带走了。`);
				}
			}
		} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true) && random(1, 100) > 50) {
			r.push(`像分娩这样小的事情不会阻止你击败${him}，因此你专注于在${his}的宫缩之间把握时机出击，从不真正给${his}的身体休息的机会。你持续攻击，直到${his}的肚子完全瘪下去，${his} ${newborns}被收集起来。一旦完成，试着找出需要多大的一击才能将胎盘剥离出来。`);
		} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true) && random(1, 100) > 50) {
			r.push(`随着收缩开始，你暂时停止了与${him}的交配，以便${him}有时间让${he}生出${his} ${children}。一旦它们被送出并清理了${he}，你立刻又回到了与${his}的交配中。`);
			if (canDoVaginal(slave)) {
				if (slave.mpreg === 0) {
					r.push(`sore`);
				}
				r.push(`pussy`);
			} else {
				if (slave.mpreg === 1) {
					r.push(`sore`);
				} else {
					r.push(`anus`);
				}
			}
			r.push(`尽管${his}需要休息。`);
		} else {
			const animals = [];

			if (V.animals.canine.length > 0) {
				animals.push(V.animals.canine.random());
			}
			if (V.animals.hooved.length > 0) {
				animals.push(V.animals.hooved.random());
			}
			if (V.animals.feline.length > 0) {
				animals.push(V.animals.feline.random());
			}

			const animal = getAnimal(animals.random());

			switch (slave.assignment) {
				case Job.REST:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He}被扶回${his}的床，脱掉衣服后躺了进去。本能地，${he}开始将${his} ${babies}推出去。${His} ${childrenAre}被立即带走，${he}被鼓励继续休息。`);
						} else {
							r.push(`${He}被扶回${his}的床，脱掉衣服后躺了进去。${He}让${himself}感到舒适，并开始生产${his} ${(slave.pregType > 1) ? `babies` : `baby`} ${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, convulsing with orgasms in the process` : ``}. ${His} ${(slave.pregType > 1) ? `children are` : `child is`} 随即被接走，${he} 也被劝继续休息。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} returns to ${his} bed and strips before slipping into it. Instinctively, ${he} begins to push out ${his} ${(slave.pregType > 1) ? `babies` : `baby`}。已及时采取 ${His} ${children}，并鼓励 ${he} 继续休息。`);
						} else {
							r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。${He} 让 ${himself} 舒服一些，并开始帮助 ${his} 生下 ${babies}${UH}。${His} ${childrenAre} 立即被带走，${he} 被鼓励继续休息。`);
						}
					}
					break;

				case Job.SUBORDINATE: {
					const domSlave = getSlave(slave.subTarget);
					if (domSlave) {
						({he2} = getPronouns(domSlave).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (slave.subTarget <= 0) {
							r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。本能地，${he} 开始推出 ${his} 的 ${babies}。${His} ${childrenAre} 立即被带走，${he} 休息片刻后返回你等待的奴隶身边。`);
						} else {
							r.push(`${He}被${domSlave.slaveName}领到一间私密房间，以便${he2}可以`);
							if (canSee(domSlave)) {
								r.push(`watch.`);
							} else {
								r.push(`be present.`);
							}
							r.push(`本能地，${he}开始推出${his} ${babies}，对${his}观看的观众毫不在意。${His} ${childrenAre}立刻被带走，${domSlave.slaveName}急切地扑向${his}毫无防备的身体。`);
						}
					} else {
						if (slave.subTarget <= 0) {
							r.push(`${He}回到${his}的床边，脱下衣服后钻进被窝。${He}让${himself}感到舒适，并开始生产${his} ${babies}${UH}。${His} ${childrenAre}立刻被带走，${he}休息了一会儿后，回到你等待的奴隶身边。`);
						} else {
							r.push(`${He}被${domSlave.slaveName}带到一间私密房间，以便${he2}可以`);
							if (canSee(domSlave)) {
								r.push(`watch.`);
							} else {
								r.push(`be present.`);
							}
							r.push(`不情愿地，${he}开始推出${his} ${babies}${UH}，完全意识到${domSlave.slaveName}的`);
							if (domSlave.fetish === "pregnancy") {
								r.push(`hungry gaze.`);
							} else {
								r.push(`amused gaze.`);
							}
							r.push(`${His} ${childrenAre}被迅速带走，${domSlave.slaveName}急切地扑向${his}疲惫的身体。`);
							humiliation = 1;
						}
					}
					break;
				}

				case Job.WHORE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He}被扶回${his}的床，脱光衣服后躺了进去。本能地，${he}开始推出${his}的${babies}。${His}的${childrenAre}立刻被带走，${he}休息了一会儿后又回到妓院。`);
						} else {
							r.push(`${He}被扶回${his}的床，脱光衣服后躺了进去。${He}让${himself}舒服地躺下，并开始帮助${his}分娩${babies}${UH}。${His}的${childrenAre}立刻被带走，${he}休息了一会儿后又回到妓院。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He}回到${his}的床，脱光衣服后躺了进去。本能地，${he}开始推出${his}的${babies}。${His}的${childrenAre}立刻被带走，${he}休息了一会儿后又回到妓院。`);
						} else {
							r.push(`${He} 返回 ${his} 的床并脱下衣服，然后钻进床里。${He} 让 ${himself} 舒服些，并开始帮助 ${his} 诞下 ${babies}${UH}。${His} ${childrenAre} 立即被带走，${he} 休息一会儿后又回到妓院。`);
						}
					}
					break;

				case Job.PUBLIC:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 被扶回 ${his} 的床，脱下衣服后钻进床里。本能地，${he} 开始推出 ${his} 的 ${babies}。${His} ${childrenAre} 立即被带走，${he} 休息一会儿后又回到妓院。`);
						} else {
							r.push(`${He} 被扶回 ${his} 的床，脱下衣服后钻进床里。${He} 让 ${himself} 舒服些，并开始帮助 ${his} 诞下 ${babies}${UH}。${His} ${childrenAre} 立即被带走，${he} 休息一会儿后又回到妓院。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。本能地，${he} 开始推出 ${his} 的 ${babies}。${His} ${childrenAre} 立即被取走，${he} 休息一会儿后又回到妓女的生活中。`);
						} else {
							r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻进去。${He} 让 ${himself} 舒服些，并开始生产 ${his} ${babies}${UH}。${His} ${childrenAre} 立即被取走，${he} 休息一会儿后又回到妓女的生活中。`);
						}
					}
					break;

				case Job.GLORYHOLE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`由于 ${he} 无法离开 ${his} 的盒子，${he} 也不需要走太远。本能地，${he} 开始推出 ${his} 的 ${babies}。${His} ${childrenAre} 快速从盒子里被取出。${He} 从未注意到，完全专注于从荣耀孔中穿出来的新鲜阴茎。`);
					} else {
						r.push(`由于${he}无法离开${his}的箱子，${he}不需要走太远。${He}迅速结束了等待，然后将${himself}稍微，虽然只是稍微，调整到一个更舒服的位置。${He}开始对${his}的${children}${UH}进行劳动。当${he}完成时，箱子被打开，${his}的${childrenAre}被收集并带走，然后${he}被命令回到吸吮的位置。`);
					}
					break;

				case Job.MILKED:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (V.dairyPregSetting > 0) {
							r.push(`由于奶牛场是为怀孕的奶牛设计的，${he}继续连接在挤奶器上。${He}对${his}的出生表现出很少的兴趣，而是专注于${his}的乳头。本能地，${he}开始推出${his}的${babies}。${He}对${his}的${children}被从挤奶栏中移除毫不在意，也不在意${he}被冲洗干净的时候。`);
						} else {
							if (!canWalk(slave)) {
								r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
							} else {
								r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
							}
							r.push(`本能地，${he}开始推出${his}的${babies}。${His}的${childrenAre}被迅速带走，${he}休息了一会儿，然后返回挤奶器以减轻${his}肿胀的乳房。`);
						}
					} else {
						if (V.dairyPregSetting > 0) {
							r.push(`由于奶牛场是为怀孕的奶牛设计的，${he}一直连接在挤奶器上。${He}温顺地抗议着${his}的情况，但最终还是接受了。${He}开始为${his}${babies}${UH}接生，并瞥见了${his}${children}被从挤奶栏中移走，但很快就在${he}被冲水时忘记了这一切。`);
							humiliation = 1;
						} else {
							if (!canWalk(slave)) {
								r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
							} else {
								r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
							}
							r.push(`${He}让${himself}感到舒适，并开始为${his}${babies}${UH}接生。${His}${childrenAre}被立即带走，${he}休息了一会后返回挤奶器，以减轻${his}肿胀的乳房。`);
						}
					}
					break;

				case Job.FARMYARD:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (V.farmyardShows && V.seeBestiality && animals.length > 0) {
							r.push(`${He}对${his}即将分娩毫无兴趣，因为${he}仍在被${`${animal.articleAn} ${animal.name}` || `an animal`}, so`);
							if (S.Farmer) {
								r.push(S.Farmer.slaveName);
							} else {
								r.push(`another slave`);
							}
							r.push(`必须把动物从${him}身上拉开，并把${him}拖到最近的产房里。${He}在${his}${children}时几乎没有任何反应`);
							if (slave.pregType <= 1) {
								r.push(`begins`);
							} else {
								r.push(`begin`);
							}
							r.push(`出来，或者当 ${he} 随后被冲干净后再被领回 ${V.farmyardName} 那里时。`);
						} else {
							r.push(`${He} 对 ${his} 即将出生的婴儿毫无兴趣，${he} 继续 ${either("loading hay bales", "milking a cow", "pulling weeds")}，直到 ${his} 的宫缩变得如此强烈，以至于 ${he} 倒塌在 ${his} 的膝盖上。`);
							if (S.Farmer) {
								r.push(S.Farmer.slaveName);
							} else {
								r.push(`Another slave`);
							}
							r.push(`瞬间出现在${his}身边，将${him}拉到${his}脚边，并拖进产房。${He}在${his}${children}${(slave.pregType <= 1) ? 时也几乎没有任何反应`begin` : `begins`} 出来，或在 ${he} 随后被冲洗干净、再被带回 ${V.farmyardName} 之前。`);
						}
					} else {
						if (V.farmyardShows && V.seeBestiality && animals.length > 0) {
							if (S.Farmer) {
								r.push(S.Farmer.slaveName);
							} else {
								r.push(`Another slave`);
							}
							r.push(`拉着 ${animal.species || `animal`} 当 ${he} 开始感到阵痛袭来时，从 ${him} 上离开。${He} 就在 ${he} 所在之处开始分娩${(V.farmyardRestraints) ? `, still in ${his} restraints,` : ``}，并给 ${his} 观众带来了一场与他们预期不同的表演。观众很欣赏，在 ${he} 结束后，一名奴隶从 ${him} 手中接过 ${his} ${children}，把 ${him} 带回 ${his} 的房间淋浴休息，然后再等 ${he} 按预期回到 ${his} 的表演中。`);
							humiliation = 1;
						} else {
							if (!canWalk(slave)) {
								r.push(`${He} 被扶回${his}的床，脱掉衣服后钻了进去。`);
							} else {
								r.push(`${He} 回到${his}的床，脱光衣服后钻了进去。`);
							}
							r.push(`${He} 让 ${himself} 舒服下来，并开始为生育 ${his} ${babies} 做准备。${His} ${childrenAre} 被立即带走，${he} 休息一会儿后返回 ${V.farmyardName} 继续 ${either(["loading hay bales", "milking cows", "pulling weeds"])}。`);
						}
					}
					break;

				case Job.FUCKTOY:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`你剥去${him}的衣服，并帮助${him}躺到沙发上。本能地，${he}开始将${his}的${babies}推出去。${His}的${childrenAre}立刻被取走，${he}陷入满足的睡眠。你享受着${his}疲惫的身体，直到一名仆人来帮忙清理${him}。`);
						} else {
							if (slave.devotion > 20) {
								r.push(`${He}对你发出淫荡的呻吟，并扭动${his}的臀部。当${he}调情时，${he}开始将${his}的${babies}推出去。当${he}达到高潮时，你将${him}拉入怀中，紧紧地抱着${him}。你一直用温暖的拥抱抱着${him}，直到${he}结束。`);
							} else if (slave.devotion >= -20) {
								r.push(`${He} 发出一声淫荡的呻吟，开始试图脱去${his}的衣物。你走近${him}，清了清${his}`);
								if (slave.mpreg === 1) {
									r.push(`asshole`);
								} else {
									r.push(`vagina`);
								}
								r.push(`并帮助${him}躺到沙发上，你坐在${him}旁边，抚摸${his}脆弱的身体。一旦${he}完成，你给${him}一些时间来恢复${his}的呼吸。`);
							} else {
								r.push(`${He} 开始拼命乞求被带回 ${his} bed; instead you pull ${him} 朝沙发走去，然后坐下， ${him} in your lap, back against your front. Blushing thoroughly, ${he} 怯生生地抗议了一声，随后便把注意力集中在即将到来的分娩上，而不是你游移的双手。`);
								humiliation = 1;
							}
							r.push(`${He}开始将${his} ${babies}${UH}推出去。${His} ${childrenAre}立即被带走，洗完澡换上干净衣服后，${he}被扶回你的办公室${(slave.devotion < -20) ? ` where you are waiting to enjoy ${his} exhausted body` : ``}.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 返回 ${his} 的床，脱掉衣服后钻了进去。本能地，${he} 开始将 ${his} 的 ${babies} 推出去。${His} 的 ${childrenAre} 被迅速带走，${he} 高兴地睡着了。直到你叫醒 ${him}，询问 ${he} 没有经过你的允许就去哪儿了。`);
						} else {
							if (slave.devotion > 20) {
								r.push(`${He}主动接近你，并开始慢慢地脱下衣服。${he}一边调戏，${he}一边开始将${his} ${babies}推出去。当${he}达到高潮时，${he}将${himself}抛入你张开的怀抱中，并将${himself}紧紧地抱在你身上。你用温暖的怀抱紧紧地拥抱着${him}，直到${he}结束。`);
							} else if (slave.devotion >= -20) {
								r.push(`${He} approaches you and begins a very uncertain striptease. As ${he} lowers ${himself} 到地板上开始用力，你接替 ${him} and fondle ${his} vulnerable body. Once ${he} finishes, you help ${him} to the couch to catch ${his} 呼吸。`);
							} else {
								r.push(`${He}试图离开你的办公室回到${his}床上，但你在${he}溜走之前抓住了${his}的手臂。你命令${him}脱光衣服给你表演。${he}满脸通红，怯生生地表演了一番，随后倒在地上。`);
								humiliation = 1;
							}
							r.push(`${He}开始将${his} ${babies}${UH}推出去。${His} ${childrenAre}立即被带走，洗完澡换上干净衣服后，${he}返回你的办公室${(slave.devotion < -20) ? ` where you are waiting to enjoy ${his} exhausted body` : ``}.`);
						}
					}
					break;

				case Job.CONFINEMENT:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`由于${he}被关在牢房里，${he}不需要走太远。本能地，${he}开始将${his} ${babies}推出去。${His} ${childrenAre}立即被带走，经过${he}和牢房被冲洗后，${he}被送回隔离室。`);
					} else {
						r.push(`由于${he}被关在牢房里，${he}不需要走太远。不情愿地，${he}开始将${his} ${babies}${UH}推出去。${His} ${childrenAre}立刻被带走，随后${he}和牢房被冲洗干净，${he}被送回隔离室。`);
						humiliation = 1;
					}
					break;

				case Job.QUARTER:
				case Job.HOUSE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He}回到${his}的床边，脱下衣服后钻进床里。本能地，${he}开始将${his} ${babies}推出去。${His} ${childrenAre}立刻被带走，${he}休息一会儿后返回为您服务您的顶层公寓。`);
					} else {
						r.push(`${He}回到${his}的床边，脱下衣服后钻进床里。${He}让${himself}感到舒适，并开始着手生产${his} ${babies}${UH}。${His} ${childrenAre}立刻被带走，${he}休息一会儿后返回为您服务您的顶层公寓。`);
					}
					break;

				case Job.MASTERSUITE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (V.masterSuiteUpgradePregnancy === 1) {
								r.push(`${He} 正在协助进入分娩室，脱去衣物，并被引导至专用椅子上。本能地，${he} 开始推出 ${his} ${babies}。${His} ${childrenAre} 立即被带走，洗完澡并换上新衣服后，${he} 被送回`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`主卧套房的主房间。`);
								}
							} else {
								r.push(`在努力脱去衣物并跌入房间内各种座椅之一后，${he} 准备分娩。本能地，${he} 开始推出 ${his} ${babies}，对在场的任何人毫不在意 ${him}。${His} ${childrenAre} 立即被带走，洗完澡并换上新衣服后，${he} 被协助送回`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`${his} usual spot.`);
								}
							}
						} else {
							if (V.masterSuiteUpgradePregnancy === 1) {
								r.push(`${He} 正在协助进入分娩室，脱去衣物，并被引导至专用椅子上。发现它非常舒适，${he} 开始推出 ${his} ${babies}${UH}。${His} ${childrenAre} 立即被带走，洗完澡并换上新衣服后，${he} 被送回`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`主卧套房的主房间。`);
								}
							} else {
								r.push(`在努力脱下衣物并坐在房间里的各种座位之一后，${he}准备生产。${He}感到舒适并开始推出${his} ${babies}${UH}。${His} ${childrenAre}被立即带走，洗完澡并换上新衣服后，${he}被送回`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`${his} preferred spot.`);
								}
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (V.masterSuiteUpgradePregnancy === 1) {
								r.push(`${He}进入分娩室，脱下衣物，并让${himself}坐在专用椅子上。本能地，${he}开始推出${his} ${babies}。${His} ${childrenAre}被立即带走，洗完澡并换上新衣服后，${he}返回`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`主卧套房的主房间。`);
								}
							} else {
								r.push(`${He}脱下衣物并坐在房间里的各种座位之一。本能地，${he}开始推出${his} ${babies}，对可能在观看${him}的人毫不在意。${His} ${childrenAre}被立即带走，洗完澡并换上新衣服后，${he}返回`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`${his} usual spot.`);
								}
							}
						} else {
							if (V.masterSuiteUpgradePregnancy === 1) {
								r.push(`${He} 进入分娩室，脱掉衣服，让 ${himself} 坐上专用椅子。觉得非常舒服，${he} 开始推出 ${his} ${babies}${UH}。${His} ${childrenAre} 立即被带走，洗完澡换上新衣服后，${he} 返回到`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`主卧套房的主房间。`);
								}
							} else {
								r.push(`${He} 脱掉衣服，坐在房间里的一个座位上。${He} 舒服地坐下，开始推出 ${his} ${babies}${UH}。${His} ${childrenAre} 立即被带走，洗完澡换上新衣服后，${he} 返回到`);
								if (V.masterSuiteUpgradeLuxury === 1) {
									r.push(`your big bed.`);
								} else if (V.masterSuiteUpgradeLuxury === 2) {
									r.push(`the fuckpit.`);
								} else {
									r.push(`${his} preferred spot.`);
								}
							}
						}
					}
					break;

				case Job.CLUB:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 在一群热心顾客的帮助下，被带进俱乐部后方的私人房间。本能地，${he} 开始推出 ${his} ${babies}，对 ${his} 的观众毫不在意。${His} ${childrenAre} 立即被带走，清洁并换上新衣服后，观众们对 ${him} 为所欲为。`);
						} else {
							r.push(`${He} 被几位无法克制对 ${him} 情感的顾客带到俱乐部后方的私人房间。${He} 将 ${himself} 放在一位顾客的腿上，并开始为 ${his} ${babies} 产下子嗣，`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`在过程中因高潮而抽搐着，`);
							}
							r.push(`沉浸在 ${his} 观众的注意中。${His} ${childrenAre} 立即被带走，${he} 邀请观众享受 ${him}。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 前往俱乐部后方充满热情顾客的私人房间。本能地，${he} 开始推出 ${his} ${babies}，对 ${his} 观众漠不关心。${His} ${childrenAre} 立即被带走，经过清洁和更换衣服后，观众被允许随意对待 ${him}。`);
						} else {
							r.push(`${He}在几名忍不住对${him}动手动脚的顾客陪同下，前往俱乐部后面的一个包间。${He}把${himself}安置到一名顾客的腿上，开始努力分娩出${his} ${babies}，`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`在过程中因高潮而抽搐着，`);
							}
							r.push(`沉浸在 ${his} 观众的注意中。${His} ${childrenAre} 立即被带走，${he} 邀请观众享受 ${him}。`);
						}
					}
					break;

				case Job.CHOICE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} 被扶回 ${his} 的床上，并被脱光衣服后躺了进去。本能地，${he} 开始将 ${his} ${babies} 推出来。${His} ${childrenAre} 立即被带走，短暂休息后，${he} 等待有人帮助 ${him} 前往 ${his} 下一份工作，因为 ${he} 已经忘记了自己是选择它的。`);
						} else {
							r.push(`${He} 被扶回 ${his} 的床上，并被脱光衣服后躺了进去。${He} 让 ${himself} 舒服地躺下，并开始生产 ${his} ${babies}${UH}。${His} ${childrenAre} 立即被带走，短暂休息后，${he} 返回思考 ${his} 偏好的任务。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He}被带回到${his}的床边，脱掉衣服后钻进床里。本能地，${he}开始将${his}的${babies}推出去。${His}的${childrenAre}立刻被带走，短暂休息后，${he}返回到在顶层公寓的游荡中。`);
						} else {
							r.push(`${He}回到${his}的床边，脱掉衣服后钻进床里。${He}让${himself}感到舒适，并开始协助${his}生育${babies}${UH}。${His}的${childrenAre}立刻被带走，短暂休息后，${he}返回到思考${his}偏好的任务。`);
						}
					}
					break;

				case Job.SPA:
					if (S.Attendant) {
						r.push(S.Attendant.slaveName);
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`leads`);
						} else {
							r.push(`escorts`);
						}
						r.push(`${him} 到一个专为分娩设计的特殊水池。一旦 ${he} 安全地与 ${S.Attendant.slaveName} 一起进入水中，`);
					} else {
						r.push(`${He} 被护送到一个专为分娩设计的特殊水池。等 ${he} 安全入水，与 ${his} 助手在一起后，`);
					}
					r.push(`${he} 开始娩出 ${his} ${babies}，`);
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`indifferent to`);
					} else {
						r.push(`aided by`);
					}
					r.push(`${his}助手。${His} ${childrenAre}被迅速带走，清洁后，${he}被带回水疗中心。`);
					break;

				case Job.NURSERY:
					r.push(`${He} finishes`);
					if (V.nurseryChildren) {
						r.push(`给孩子换尿布`);
					} else {
						r.push(`清理${he}一直在处理的那片${V.nurseryName}区域`);
					}
					r.push(`并回到${his}的小房间，脱掉衣服后钻进床里。${He}开始经历分娩的痛苦，当${he}完成后，休息片刻，同时${his}的${childrenAre}被收集起来。洗完短暂的澡后，${he}返回到${his}在${V.nurseryName}的职责中。`);
					break;

				case Job.SCHOOL:
					r.push(`在${his}出生前的几周内接到通知后，${he}`);
					if (canWalk(slave)) {
						r.push(`heads`);
					} else {
						r.push(`is helped`);
					}
					r.push(`走到教室前面并脱下衣服。${He}在这节课上被用作教学辅助工具。${he}满脸通红，开始努力生产${his} ${babies}，完全意识到其他学生投来的专注目光。${His} ${childrenAre}被立即带走，经过清洁和更换衣服后，${he}回到${his}的座位上。${He}忍不住`);
					if (canSee(slave)) {
						r.push(`注意到班级在${his}的生殖器上做的一些详细笔记。`);
					} else {
						r.push(`无意中听到对${his}的描述`);
						if (slave.mpreg === 1) {
							r.push(`asshole`);
						} else {
							r.push(`vagina`);
						}
						r.push(`在${his}个同龄人之间被传来传去。`);
					}
					humiliation = 1;
					break;

				case Job.CLASSES:
					r.push(`或者${he}本来会这么做，如果${V.assistant.name}允许的话。由于${he}不能离开课堂，${he}努力${his}最好地抑制即将到来的分娩，但你的助手显然注意到了。作为计划不周的惩罚，${his}的分娩将被转为直播。${he}满脸通红，开始努力生产${his} ${babies}，努力${his}最好地隐藏${his}的羞耻${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `, 而……这一事实更是雪上加霜 ${he} 在此过程中因高潮而抽搐` : ``}. Exhausted from the birth, ${he} is permitted a short break as ${his} ${childrenAre} collected to clean ${himself} up before the lesson is continued.`);
					humiliation = 1;
					break;

				case Job.BROTHEL:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} is helped to a private room in the back of the brothel by a group of eager patrons. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} audience. ${His} ${childrenAre} 很快被带走，经过清洗并换上干净衣服后，观众被允许随意处置 ${him}.`);
						} else {
							r.push(`${He} 被几位花了大价钱的顾客扶到妓院后面的私人房间，他们为享受这一刻付出了相当可观的代价。 ${He} settles ${himself} 坐到一位顾客的腿上，开始努力分娩 ${his} ${babies}, ${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `在过程中因高潮而抽搐着，` : ``} basking in the attention of ${his} audience. ${His} ${childrenAre} promptly taken and ${he} beckons the audience to enjoy ${him}.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} heads to a private room in the back of the brothel filled with eager patrons. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} audience. ${His} ${childrenAre} 很快被带走，经过清洗并换上干净衣服后，观众被允许随意处置 ${him}.`);
						} else {
							r.push(`${He} 在几名支付了相当可观价钱以享受这一刻的顾客陪同下，前往妓院后方的一间包间。 ${He} settles ${himself} 坐到一位顾客的腿上，开始努力分娩 ${his} ${babies}, ${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `convulsing with orgasms in the process and` : ``} basking in the attention of ${his} audience. ${His} ${childrenAre} promptly taken and ${he} beckons the audience to enjoy ${him}.`);
						}
					}
					break;

				case Job.TEACHER:
					if (!canWalk(slave)) {
						r.push(`The class has been wondering why ${he} 过去几周一直古怪地赤身裸体坐在教室前面，今天他们终于明白了原因。 ${He} 已经为这节课筹划了好几个月。 ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies}, ${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `过程中因高潮而抽搐，同时被` : ``} fully aware of ${his} watching students. ${He} 示范正确的分娩方式以及如何接生。 ${He} explains the ${numBeingBorn > 1 ? "infants'" : "infant's"} future as ${his} ${childrenAre} 带走了全班，并让大家短暂休息以便稍作整理。`);
						humiliation = 1;
					} else {
						r.push(`While stripping, ${he} makes ${his} 走向教室前方并坐下 ${himself} in a way ${his} entire class can see. ${He} 已经为这节课筹划了好几个月。 ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies}, ${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `过程中因高潮而抽搐，同时被` : ``} fully aware of ${his} watching students. ${He} 示范正确的分娩方式以及如何接生。 ${He} explains the ${numBeingBorn > 1 ? "infants'" : "infant's"} future as ${his} ${childrenAre} 带走了全班，并让大家短暂休息以便稍作整理。`);
						humiliation = 1;
					}
					break;

				case Job.CONCUBINE:
					if (slave.pregSource === SID.PC && slave.relationship === -3) {
						r.push(`你确保在繁忙的日程中抽出时间去你的妾室 ${wife}'s side as ${he} gives birth to your ${children}. You gently caress ${slave.slaveName}'s body as ${he} begins to push out ${his} ${babies}${UH}. 你帮助 ${him} upright and hold your ${children} to ${his} breasts. The two of you cuddle as you watch your ${newborns} suckle from their mother. Since ${he} 对你来说相当特别，你允许 ${him} 之前有时间挑选名字 ${his} ${children} must be taken away. When the time comes to pick up the ${newborns}, 奴隶仆人惊讶地发现 ${(slave.pregType === 1) ? `a name-card` : `name-cards`} affixed to their ${(slave.pregType > 1) ? `blankets` : `blanket`}.`);
						if (slave.fetish !== Fetish.MINDBROKEN) {
							r.push(`${He} 不禁感到对 ${his} master after seeing such a touching act. Before you leave, ${slave.slaveName} expresses how cute ${he} found your ${children} and that ${he}'很愿意为你多生几个。`);
						}
					} else if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} is assisted in reaching your side. You call ${him} over and strip ${him} as ${he} instinctively begins to push out ${his} ${babies}, 对你不安分的手无动于衷。 ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} 被搀扶回你的主卧套房。`);
						} else {
							r.push(`${He} is assisted in reaching your side. You beckon ${him} over and strip ${him} as ${he} dutifully begins to push out ${his} ${babies}, enjoying your wandering hands and attention${UH}. ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} is helped back to your master suite. As ${he} leaves your office, ${he} 向你眨了眨眼，希望很快能再见到你。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} wanders the penthouse until ${he} finds you. You call ${him} over and strip ${him} as ${he} instinctively begins to push out ${his} ${babies}, 对你不安分的手无动于衷。 ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} 返回你的主套房。`);
						} else {
							r.push(`${He} wanders the penthouse until ${he} finds you. You beckon ${him} over and strip ${him} as ${he} dutifully begins to push out ${his} ${babies}, enjoying your wandering hands and attention${UH}. ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} returns to your master suite. As ${he} leaves your office, ${he} 向你眨了眨眼，希望很快能再见到你。`);
						}
					}
					break;

				case Job.HEADGIRLSUITE:
					({He2, he2, his2} = getPronouns(S.HeadGirl).appendSuffix("2"));
					if (slave.pregSource === V.HeadGirlID) {
						r.push(`${S.HeadGirl.slaveName} makes sure that the mother of ${his2} ${children} 对即将到来的分娩感到开心和安心，即使他们不会花太多时间陪伴自己的后代。 ${He2} carefully undresses ${slave.slaveName}, 同时一直对着低声说着甜言蜜语 ${his} ear. ${He} begins to push out ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在此过程中因高潮而抽搐，`);
						}
						r.push(`而${his} ${childrenAre}被她们的父亲小心收集起来。等她们让开后，${S.HeadGirl.slaveName}凑上前抚摸${slave.slaveName}疲惫的身体。`);
					} else if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} is aided in finding ${S.HeadGirl.slaveName}, who undresses ${him} as ${he} instinctively begins to push out ${his} ${babies}, indifferent to ${his2} wandering hands. ${His} ${childrenAre} 迅速被带走，经过清洁、换上干净衣服，并与你的女班长共度了一段私人时光, ${he} is taken back to ${S.HeadGirl.slaveName}'s room.`);
						} else {
							r.push(`${He} is aided in seeking out ${S.HeadGirl.slaveName}, who undresses ${him} as ${he} dutifully begins to push out ${his} ${babies}, enjoying ${his2} wandering hands and attention${UH}. ${His} ${childrenAre} 迅速被带走，经过清洁、换上干净衣服，并与你的女班长共度了一段私人时光, ${he} is helped back to ${S.HeadGirl.slaveName}'s room.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} wanders until ${he} finds ${S.HeadGirl.slaveName}, who undresses ${him} as ${he} instinctively begins to push out ${his} ${babies}, indifferent to ${his2} wandering hands. ${His} ${childrenAre} 迅速被带走，经过清洁、换上干净衣服，并与你的女班长共度了一段私人时光, ${he} is lead back to ${S.HeadGirl.slaveName}'s room.`);
						} else {
							r.push(`${He} seeks out ${S.HeadGirl.slaveName}, who undresses ${him} as ${he} dutifully begins to push out ${his} ${babies}, enjoying ${his2} wandering hands and attention${UH}. ${His} ${childrenAre} 迅速被带走，经过清洁、换上干净衣服，并与你的女班长共度了一段私人时光, ${he} returns to ${S.HeadGirl.slaveName}'s room.`);
						}
					}
					break;

				case Job.ARCADE:
					r.push(`或者 ${he} would have been, if ${he} weren't locked in an arcade cabinet. A gush of liquid pours from the ${slave.slaveName}'s 肛门，接着由负责游戏厅的工作人员在 ${his} 暴露的臀部上挂上"故障中"的牌子。而 ${his} 嘴里则塞着一位顾客's dick, ${his} body instinctively births ${his} ${children} into the waiting basket${UH}. 随着它们被运走, ${his} 后部被清理干净，标志也被移除。`);
					break;

				case Job.CLINIC:
					if (!canWalk(slave)) {
						r.push(`${He} 被协助送往诊所的产科病房。`);
						if (S.Nurse) {
							r.push(S.Nurse.slaveName);
						} else {
							r.push(`A freelance nurse`);
						}
						r.push(`delivers ${his} ${children} before taking`);
						if (slave.pregType > 1) {
							r.push(`them`);
						} else {
							r.push(`it`);
						}
						r.push(`移开。不久之后，${he}被送回${his}的恢复室休息。`);
					} else {
						r.push(`${He} 被引导至诊所的产科病房。`);
						if (S.Nurse) {
							r.push(S.Nurse.slaveName);
						} else {
							r.push(`A freelance nurse`);
						}
						r.push(`delivers ${his} ${children} before taking`);
						if (slave.pregType > 1) {
							r.push(`them`);
						} else {
							r.push(`it`);
						}
						r.push(`移开。不久之后，${he}被送回${his}的恢复室休息。`);
					}
					break;

				case Job.CELLBLOCK:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is forced into a specially designed cell to give birth in. Instinctively, ${he} begins to push out ${his} ${babies}. ${His} ${childrenAre} promptly taken and, after ${he} and the cell are hosed down, ${he} 被移回标准牢房。`);
					} else {
						r.push(`${He} is forced into a specially designed cell to give birth in. Reluctantly, ${he} begins to push out ${his} ${babies}${UH}. ${His} ${childrenAre} promptly taken and, after ${he} and the cell are hosed down, ${he} 被移回标准牢房。`);
					}
					break;

				case Job.DJ:
					r.push(`${He} 在一名有权势的赞助人陪同下，前往俱乐部后部的一间私人房间。 ${He} settles ${himself} 坐上他的大腿，开始用力分娩 ${his} ${babies}, basking in his attention${UH}. Placing ${his} ${children} outside the room, ${he} returns to pleasure ${his} tease.`);
					break;

				case Job.ATTENDANT:
					r.push(`${S.Attendant.slaveName} waddles to a special pool designed to give birth in. Once ${he} is safely in the water, ${he} begins to push out ${his} ${babies}, something ${he} has been trained for${(slave.geneticQuirks.uterineHypersensitivity === 2) ? `,即使${he}在这个过程中因高潮而抽搐` : ``}. ${His} ${childrenAre} promptly taken and, following a cleaning, ${he} 返回主水池。`);
					break;

				case Job.MATRON:
					r.push(`${He} quickly waddles back to ${his} 在脱衣并叫来几名奴隶协助之前，先去私人房间 ${him} in childbirth. ${He} 在照顾孩子方面颇有经验，但在分娩孩子方面经验没那么多，而在接生方面就更少 ${his} own. ${He} 不过很快就弄明白了，而在经历了一番精疲力竭的分娩折磨之后, ${his} ${childrenAre} taken from ${him}, and ${he} 获准在返回工作前洗个澡并休息一下。`);
					break;

				case Job.MADAM:
					r.push(`${He} 在一名有权势的恩客陪同下，前往妓院后部的一间私人房间。 ${He} settles ${himself} 坐上他的大腿，开始用力分娩 ${his} ${babies},`);
					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						r.push(`convulsing with orgasms in the process and`);
					}
					r.push(`在他脱衣时沉醉于他的关注 ${him}. Placing ${his} ${children} outside the room, ${he} returns to get more intimate with ${his} catch.`);
					break;

				case Job.STEWARD:
					r.push(`${He} strips and settles ${himself} into ${his} 最喜欢的椅子上，同时叫来几名仆人去 ${his} aid. ${He} begins to push out ${his} ${babies} into the arms of ${his} waiting charges${UH}. ${His} ${childrenAre} promptly taken and ${he} reclines while ${his} servants clean and dress ${him}. 一旦 ${he} has had enough, ${he} 命令他们回去继续建造顶层公寓。`);
					break;

				case Job.MILKMAID:
					r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH}. ${He} is quite experienced in delivering ${his} cows' children, but ${he} 发现要施加起来困难得多 ${his} knowledge to ${himself}. ${His} ${childrenAre} 很快被带走，稍作休息后, ${he} 回到照料你的奶牛的工作中。`);
					break;

				case Job.FARMER:
					r.push(`${He} heads to ${his} 私人房间，然后脱光衣服并叫来几个附近的奴隶帮忙 ${him}. 不过 ${he} 已经接生过不止几个 ${his} livestocks' offspring, delivering ${his} 亲自来做证明是稍微更艰难的一次考验。 ${He} manages, though, and after ${his} ${childrenAre} taken from ${him} and ${he}'洗了个澡并短暂休息了一下, ${he} returns to looking after ${V.farmyardName}.`);
					break;

				case Job.WARDEN:
					if (slave.fetish === Fetish.MINDBROKEN) {	// FIXME: can Wardens be mindbroken?
						r.push(`${He} 走进一间空牢房，脱光衣服，然后坐下 ${himself} on the cot. ${He} instinctively begins birthing ${his} ${babies}. ${His} ${childrenAre} promptly taken and ${he} 又回去机械地摧垮那些被关押的奴隶。`);
					} else {
						r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH}. ${His} ${childrenAre} promptly taken and ${he} 休息了一会儿，然后回到牢房区。`);
					}
					break;

				case Job.NURSE:
					r.push(`${He} waddles to ${his} 产科病房，并在躺上一张敞开的病床前脱去衣物。 ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH} as ${his} assistants watch. ${His} ${childrenAre} promptly taken and ${he} 被搀扶到康复病房，直到 ${he} recovers enough to take over ${V.clinicName} again.`);
					break;

				case Job.HEADGIRL:
					r.push(`${He} returns to`);
					if (V.HGSuite === 1) {
						r.push(`${his} room's bed`);
					} else {
						r.push(`${his} bed`);
					}
					r.push(`然后脱掉衣服，钻了进去。 ${He} makes ${himself} comfortable`);
					if (HGL !== 0) {
						r.push(`as ${his} slave rushes to ${his} side,`);
					}
					r.push(`并开始着手分娩${his} ${babies}${UH}。${His} ${childrenAre}立即被带走`);
					if (HGL !== 0) {
						r.push(`by ${his} roommate`);
					}
					r.push(`and ${he} 休息片刻后，便回来继续管理你的奴隶。`);
					break;

				case Job.BODYGUARD:
					r.push(`或者 ${he} would have, if ${he}'d stop refusing to leave your side. You lead ${him} someplace private and help ${him} undress. ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH}. 你唤来一名仆人，让他赶紧去集合 ${his} ${children} as you help ${him} 进入淋浴间，并确保在外面等候，直到你忠诚的守护者完事。`);
					break;

				case Job.RECRUITER:
					r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH}. ${His} ${childrenAre} promptly taken and ${he} 休息片刻，然后回去为你寻找新的奴隶。`);
					break;

				default:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} is helped back to ${his} bed and stripped before slipping into it. Instinctively, ${he} begins to push out ${his} ${babies}. ${His} ${childrenAre} promptly taken and ${he} rests awhile before returning to ${his} 任务。`);
						} else {
							r.push(`${He} is helped back to ${his} 床并脱光衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH}. ${His} ${childrenAre} promptly taken and ${he} rests awhile before returning to ${his} 任务。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${He} returns to ${his} bed and strips before slipping into it. Instinctively, ${he} begins to push out ${his} ${babies}. ${His} ${childrenAre} promptly taken and ${he} rests awhile before returning to ${his} 任务。`);
						} else {
							r.push(`${He} returns to ${his} 床脱掉衣服，然后钻进被窝。 ${He} makes ${himself} comfortable and begins working on birthing ${his} ${babies}${UH}. ${His} ${childrenAre} promptly taken and ${he} rests awhile before returning to ${his} 任务。`);
						}
					}
			}
		}
		App.Events.addParagraph(el, r);
		return el;
	}

	function ampBirth() {
		const el = document.createElement("p");
		let He2;
		let he2;
		let his2;
		const r = [];
		const babies = slave.pregType > 1 ? `babies` : `baby`;
		const children = slave.pregType > 1 ? `children` : `child`;
		const childrenAre = slave.pregType > 1 ? `children are` : `child is`;
		const breasts = slave.pregType > 1 ? `breasts` : `breast`;
		const newborns = slave.pregType > 1 ? `newborns` : `newborn`;
		const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? `, convulsing with orgasms in the process` : ``;

		if (birthDamage > 5) {
			cSection = true;
			if (V.clinic !== 0) {
				if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
					r.push(`You know ${he} is going to struggle with childbirth, so you see no reason to interrupt your torture session just yet. You enjoy the sight of ${his} 徒劳地尝试成为母亲，直到汇聚的鲜血提醒你，让 ${him} die so soon would cut short your fun. You send ${him} off to ${V.clinicName}, where ${he} is`);
				} else {
					r.push(`${He} is carried to ${V.clinicName}, since ${he} 很可能会在分娩时遇到并发症。 ${He} is stripped from ${his} clothes and`);
				}
				r.push(`被安置在舒适的医院病床上放松，直到 ${he} is ready. ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies}, fully aware of ${his} watching helpers.`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${His} 的身体如此敏感，以至于连难产都是极其愉悦的体验，对 ${him}.`);
				}
				if (birthDamage > 10) {
					cSection = true;
					r.push(`After several hours of intense labor, ${he} is transferred to the surgery wing. Following an emergency c-section, ${he} 被送回恢复区休息。`);
				} else {
					r.push(`After several hours,`);
					if (slave.geneticQuirks.uterineHypersensitivity !== 1) {
						r.push(`and a touch of morphine,`);
					}
					r.push(`${he} has successfully given birth.`);
				}
				r.push(`${His} ${childrenAre} promptly taken and ${he} 被留在观察室，以确保 ${he} recovers.`);
			} else {
				cSection = true;
				if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
					r.push(`You know ${he} is going to struggle with childbirth, so you see no reason to interrupt your torture session just yet. You enjoy the sight of ${his} 徒劳地尝试成为母亲，直到汇聚的鲜血提醒你，让 ${him} die so soon would cut short your fun. You send ${him} off to the autosurgery, to be`);
				} else {
					r.push(`${He} is carried to the autosurgery, since ${he} 很可能会在分娩时遇到并发症。 ${He} is stripped from ${his} clothes and`);
				}
				r.push(`在手术台上安置好。 ${He} is quickly sedated and subjected to a c-section in order to avoid potential problems. The surgery is quick and ${he} is moved to a bed to recover. When ${he} awakes, ${his} ${slave.pregType > 1 ? `children have` : `child has`} already been taking away.`);
			}
		} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true) && random(1, 100) > 50) {
			r.push(`随着宫缩开始，你暂时停下与 ${him} to help ${him} 摆成更适合分娩的姿势 ${his} ${children}. Once they are sent off and ${he} is cleaned up, you flip ${him} back over and resume fucking ${his}`);
			if (canDoVaginal(slave)) {
				if (slave.mpreg === 0) {
					r.push(`sore`);
				}
				r.push(`pussy`);
			} else {
				if (slave.mpreg === 1) {
					r.push(`sore`);
				} else {
					r.push(`anus`);
				}
			}
			r.push(`尽管${his}需要一些休息。`);
		} else {
			switch (slave.assignment) {
				case Job.REST:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed on ${his} bed and stripped. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} promptly taken and ${he} 被鼓励继续休息。`);
					} else {
						r.push(`${He} is placed on ${his} bed and stripped. ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`convulsing with orgasms in the process and`);
						}
						r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} promptly taken and ${he} 被鼓励继续休息。`);
						humiliation = 1;
					}
					break;

				case Job.SUBORDINATE: {
					const domSlave = getSlave(slave.subTarget);
					if (domSlave) {
						({he2} = getPronouns(domSlave).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (slave.subTarget <= 0) {
							r.push(`${He} is placed on ${his} bed and stripped. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} promptly taken and ${he} 被送回你等待中的奴隶身边。`);
						} else {
							r.push(`${He} is placed with ${domSlave.slaveName} so that ${he2} may`);
							if (canSee(domSlave)) {
								r.push(`enjoy the show.`);
							} else {
								r.push(`be present.`);
							}
							r.push(`本能地, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching audience. ${His} ${childrenAre} promptly taken and ${he} is tipped into ${domSlave.slaveName}'s eager lap.`);
						}
					} else {
						if (slave.subTarget <= 0) {
							r.push(`${He} is placed on ${his} bed and stripped. ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`convulsing with orgasms in the process and`);
							}
							r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} promptly taken and ${he} 被送回你等待中的奴隶身边。`);
							humiliation = 1;
						} else {
							r.push(`${He} is placed with ${domSlave.slaveName} so that ${he2} may`);
							if (canSee(domSlave)) {
								r.push(`watch.`);
							} else {
								r.push(`be present.`);
							}
							r.push(`${he}满脸通红，开始将${his} ${babies}推出，`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`convulsing with orgasms in the process and`);
							}
							r.push(`fully aware of ${domSlave.slaveName}'s`);
							if (domSlave.fetish === "pregnancy") {
								r.push(`hungry gaze.`);
							} else {
								r.push(`amused gaze.`);
							}
							r.push(`${His} ${childrenAre}被迅速接住，${he}被放进${domSlave.slaveName}热切的怀中。`);
							humiliation = 1;
						}
					}
					break;
				}
				/*
				case Job.WHORE:
				case Job.PUBLIC:
				case Job.CHOICE:
				*/

				case Job.GLORYHOLE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is locked, nude, in a glory hole box and ordered to suck. Instinctively, ${he} begins to push out ${his} ${babies}. ${His} ${childrenAre} 迅速从箱子里被取出。 ${He} 完全没有注意到，全神贯注于从 glory hole 伸进来的新鲜阴茎。`);
					} else {
						r.push(`${He} 被锁在裸体 glory hole 箱子里，并被命令口交。 ${He} 迅速把阴茎吸到高潮，然后扭动着 ${himself} 调整到一个稍微舒适一点、但也好不了多少的姿势。 ${He} begins laboring on ${his} ${children}${UH}. 随着 ${he} finishes, the box is opened and ${his} ${childrenAre} gathered and taken away before ${he} is forcefully repositioned with ${his} mouth over the glory hole.`);
					}
					break;

				case Job.MILKED:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (V.dairyPregSetting > 0) {
							r.push(`${He} 被接上挤奶机并得以继续 ${his} assignment. ${He} shows little interest in ${his} coming birth, instead focusing on ${his} milky breasts. Instinctively, ${he} begins to push out ${his} ${babies}. ${He} shows no interest in ${his} ${children} 被带离挤奶栏时，也不会 ${he} is hosed off.`);
						} else {
							r.push(`${He} is placed on ${his} bed and stripped. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} promptly taken and, following a cleaning, ${he} 被抱回挤奶工那里。`);
						}
					} else {
						if (V.dairyPregSetting > 0) {
							r.push(`${He} 被接上挤奶机并得以继续 ${his} assignment. ${He} meekly protests ${his} 这种处境，但最终还是接受了它。 ${He} begins working on birthing ${his} ${babies},`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`在此过程中因高潮而抽搐，`);
							}
							r.push(`and catches a glimpse of ${his} ${children} 被从挤奶栏中带出来，但很快就忘记了，当 ${he} is hosed off.`);
							humiliation = 1;
						} else {
							r.push(`${He} is placed on ${his} bed and stripped. ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`convulsing with orgasms in the process and`);
							}
							r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} promptly taken and, following a cleaning, ${he} 被抱回挤奶工那里。`);
							humiliation = 1;
						}
					}
					break;

				case Job.FUCKTOY:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is stripped and placed into your waiting arms upon your couch. Instinctively, ${he} begins to push out ${his} ${babies} as you tease ${his} 乳房和腹部，对你漠不关心，并且 ${his} watching helper. ${His} ${childrenAre} 立刻被带走，并在清洗、换上一身干净衣服之后, ${he} is returned to your office.`);
					} else {
						r.push(`${He} 被脱去衣物，放到沙发上你敞开等待的臂弯里。`);
						if (slave.devotion > 50) {
							r.push(`Feeling safe and secure, ${he}`);
						} else if (slave.devotion > 20) {
							r.push(`${He} squirms uncomfortably as ${he}`);
						} else {
							r.push(`${He} starts to panic as ${he}`);
							humiliation = 1;
						}
						r.push(`begins to push out ${his} ${babies}`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在此过程中因高潮而抽搐，`);
						}
						r.push(`as you tease ${his} breasts and belly. ${His} ${childrenAre} 立刻被带走，并在清洗、换上一身干净衣服之后, ${he} is returned to your office.`);
					}
					break;

				case Job.CONFINEMENT:
				case Job.CELLBLOCK:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed in a specially designed cell to give birth in. Instinctively, ${he} begins to push out ${his} ${babies}. ${His} ${childrenAre} promptly taken and, after ${he} and the cell are hosed down, ${he} 被移回标准牢房。`);
					} else {
						r.push(`${He} is placed in a specially designed cell to give birth in. Reluctantly, ${he} begins to push out ${his} ${babies}${UH}. ${His} ${childrenAre} promptly taken and, after ${he} and the cell are hosed down, ${he} 被移回标准牢房。`);
					}
					break;

				case Job.QUARTER:
				case Job.HOUSE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed on ${his} cot and stripped. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to ${his} station.`);
					} else {
						r.push(`${He} is placed on ${his} cot and stripped. ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`convulsing with orgasms in the process and`);
						}
						r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to ${his} station.`);
						humiliation = 1;
					}
					break;

				case Job.MASTERSUITE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (V.masterSuiteUpgradePregnancy === 1) {
							r.push(`${He} is carried to the birthing chamber and comfortably positioned. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to`);
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`your big bed.`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`the fuckpit.`);
							} else {
								r.push(`the main room of the master suite.`);
							}
						} else {
							r.push(`${He} is placed on a soft cushion and stripped. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to`);
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`your big bed.`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`the fuckpit.`);
							} else {
								r.push(`the main room of the master suite.`);
							}
						}
					} else {
						if (V.masterSuiteUpgradePregnancy === 1) {
							r.push(`${He}被送到产房并舒适地安置好。${he}沉浸在奢华之中，开始努力分娩${his} ${babies}，`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`convulsing with orgasms in the process and`);
							}
							r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to`);
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`your big bed.`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`the fuckpit.`);
							} else {
								r.push(`the main room of the master suite.`);
							}
							humiliation = 1;
						} else {
							r.push(`${He} 被放在柔软的垫子上，剥去衣物。 ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
							if (slave.geneticQuirks.uterineHypersensitivity === 2) {
								r.push(`convulsing with orgasms in the process and`);
							}
							r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to`);
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`your big bed.`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`the fuckpit.`);
							} else {
								r.push(`the main room of the master suite.`);
							}
							humiliation = 1;
						}
					}
					break;

				case Job.CLUB:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed in a private room in the back of the club before an audience of eager patrons. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} audience. ${His} ${childrenAre} 很快被带走，经过清洗并换上干净衣服后，观众被允许随意处置 ${him}.`);
					} else {
						r.push(`${He} 被带到俱乐部后方的私人房间，在一群热切顾客的注视下。 ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在此过程中因高潮而痉挛，同时`);
						}
						r.push(`fully aware of ${his} 听众都是被囚禁者，她满脸通红。 ${His} ${childrenAre} 很快被带走，经过清洗并换上干净衣服后，观众被允许随意处置 ${him}.`);
						humiliation = 1;
					}
					break;

				case Job.SPA:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He}被放入一个特殊的漂浮装置中，然后被放进分娩池。${he}本能地开始将${his} ${babies}推出，对${his}旁观的助手毫不在意。${His} ${childrenAre}被迅速接住，经过清洁后，${he}被带回水疗中心。`);
					} else {
						r.push(`${He}被放入一个特殊的漂浮装置中，并安置在分娩池里。正在分娩${his} ${babies}`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`过程当中因高潮而痉挛不止，尽管`);
						} else {
							r.push(`is easy under`);
						}
						r.push(`在如此放松的环境中。${His} ${childrenAre}被迅速带走，经过清洗后，${he}被送回水疗区。`);
					}
					break;

				case Job.SCHOOL:
					r.push(`${He} 被安排坐在教室前端的特殊座位上，并被脱光衣服。 ${He} is being used as a learning aid in this lesson. Blushing strongly, ${he} begins working on birthing ${his} ${babies},`);
					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						r.push(`convulsing with orgasms in the process and`);
					}
					r.push(`完全察觉到其他学生全神贯注的注意力。 ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to ${his} seat. ${He} can't help but`);
					if (canSee(slave)) {
						r.push(`注意到班上就以下内容所做的详细笔记 ${his} genitals.`);
					} else {
						r.push(`overhear the descriptions of ${his}`);
						if (slave.mpreg === 1) {
							r.push(`asshole`);
						} else {
							r.push(`vagina`);
						}
						r.push(`being passed between ${his} peers.`);
					}
					humiliation = 1;
					break;

				case Job.CLASSES:
					r.push(`或者 ${he} would have been, had ${V.assistant.name} allowed it. Since ${he} can't leave the lesson, ${he} tries ${his} best to hold back the upcoming birth, not without your assistant noticing. As punishment for poor planning, ${he} is forbidden from leaving. Additionally, ${his} 分娩将被变成现场直播。`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`Exhausted from the birth, ${he} is permitted a short break as ${his} ${childrenAre} 被带走清理干净，然后才继续上课。`);
					break;

				case Job.BROTHEL:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed in a private room in the back of the brothel before an audience of eager patrons. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} audience. ${His} ${childrenAre} 很快被带走，经过清洗并换上干净衣服后，观众被允许随意处置 ${him}.`);
					} else {
						r.push(`${He} 被安置在妓院后方的私密房间里，面前是一群热切的顾客。 ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在此过程中因高潮而痉挛，同时`);
						}
						r.push(`fully aware of ${his} 听众都是被囚禁者，她满脸通红。 ${His} ${childrenAre} 很快被带走，经过清洗并换上干净衣服后，观众被允许随意处置 ${him}.`);
						humiliation = 1;
					}
					break;

				case Job.TEACHER:
					r.push(`${He} 被剥去衣物，放在一张特制的座椅上，面前是 ${his} class. ${He} 已经为这节课筹划了好几个月。 ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
					if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						r.push(`convulsing with orgasms in the process and`);
					}
					r.push(`fully aware of ${his} watching students. ${He} 演示正确的分娩方式，并在助手的协助下演示如何接生。 ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} resumes ${his} previous lesson.`);
					humiliation = 1;
					break;

				case Job.CONCUBINE:
					if (slave.pregSource === SID.PC && slave.relationship === -3) {
						r.push(`你确保在繁忙的日程中抽出时间去你的妾室 ${wife}'身旁，${he}生下了你的${children}。你轻轻抚摸${slave.slaveName}'s body as ${he} begins to push out your ${babies}${UH}. 你帮助 ${him} upright and hold your ${children} to ${his} ${breasts}. 你们依偎在一起，看着你的 ${newborns} suckle from their mother. Since ${he} 对你来说相当特别，你允许 ${him} 之前有时间挑选名字 ${his} ${children} must be taken away. When the time comes to pick up the ${newborns}, 奴隶仆人惊讶地发现`);
						if (slave.pregType === 1) {
							r.push(`a`);
						}
						r.push(`${(slave.pregType > 1) ? `name-cards` : `name-card`} affixed to their ${(slave.pregType > 1) ? `blankets` : `blanket`}.`);
						if (slave.fetish !== Fetish.MINDBROKEN) {
							r.push(`${He} 不禁感到对 ${his} master after seeing such a touching act. Before you leave, ${slave.slaveName} expresses how cute ${he} found your ${children} and that ${he}'很愿意为你多生几个。`);
						}
					} else if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed by your side. You strip ${him} as ${he} instinctively begins to push out ${his} ${babies}, 对你不安分的手无动于衷。 ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} 被抬回你的主人套房。`);
					} else {
						r.push(`${He}被安置在你身旁。你脱去${him}的衣物，${he}尽职地开始用力推出${his} ${babies}，`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在此过程中因高潮而痉挛，同时`);
						}
						r.push(`享受着你游移的双手和关注。 ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} is carried back to your master suite. As ${he} leaves your office, ${he} 向你眨了眨眼，希望很快能再见到你。`);
					}
					break;

				case Job.HEADGIRLSUITE:
					({he2, his2, He2} = getPronouns(S.HeadGirl).appendSuffix("2"));
					if (slave.pregSource === V.HeadGirlID) {
						r.push(`${S.HeadGirl.slaveName} makes sure that the mother of ${his2} ${children} 对即将到来的分娩感到开心和安心，即使他们不会花太多时间陪伴自己的后代。 ${He2} carefully undresses ${slave.slaveName}, 同时一直对着低声说着甜言蜜语 ${his} ear. ${He} begins to push out ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`在此过程中因高潮而抽搐，`);
						}
						r.push(`而${his} ${childrenAre}被她们的父亲小心收集起来。等她们让开后，${S.HeadGirl.slaveName}凑上前抚摸${slave.slaveName}疲惫的身体。`);
					} else if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed with ${S.HeadGirl.slaveName}. ${He2} unwraps ${him} as ${he} instinctively begins to push out ${his} ${babies}, indifferent to ${his2} wandering hands. ${His} ${childrenAre} 迅速被带走，经过清洁、换上干净衣服，并与你的女班长共度了一段私人时光, ${he} is carried back to ${S.HeadGirl.slaveName}'s room.`);
					} else {
						r.push(`${He}被安置在${S.HeadGirl.slaveName}身边。${He2}解开${him}的包裹，${he}尽职地开始用力推出${his} ${babies}，`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`convulsing with orgasms in the process and`);
						}
						r.push(`enjoying ${his2} wandering hands and attention. ${His} ${childrenAre} 迅速被带走，经过清洁、换上干净衣服，并与你的女班长共度了一段私人时光, ${he} is carried back to ${S.HeadGirl.slaveName}'s room.`);
					}
					break;

				case Job.ARCADE:
					r.push(`或者 ${he} would have been, if ${he} weren'锁在街机柜里。一股液体从${slave.slaveName}喷涌而出'的阴部，随后负责拱廊的侍从挂上一 "out of order" sign on ${his} exposed rear. While ${his} 嘴里塞满了一位顾客的阴茎, ${his} body instinctively births ${his} ${children} into the waiting basket. As they are carried away, ${his} 后部被清理干净，标志也被移除。`);
					break;

				case Job.CLINIC:
					r.push(`${He} 被送往诊所的产房。`);
					if (S.Nurse) {
						r.push(S.Nurse.slaveName);
					} else {
						r.push(`A freelance nurse`);
					}
					r.push(`接生出${his} ${children}后便将他们带走。不久后，${he}被送回${his}的恢复室休息。`);
					break;

				default:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed on ${his} bed and stripped. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to ${his} station.`);
					} else {
						r.push(`${He} is placed on ${his} bed and stripped. ${He} wiggles ${himself} 挪到一处舒适的地方，开始接生 ${his} ${babies},`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`convulsing with orgasms in the process and`);
						}
						r.push(`fully aware of ${his} watching helper. ${His} ${childrenAre} 被迅速带走，在清洁并换上干净衣服之后, ${he} is carried back to ${his} station.`);
						humiliation = 1;
					}
			}
		}
		App.Events.addParagraph(el, r);
		return el;
	}

	function suddenBirthScene() {
		const el = document.createElement("p");
		let He2;
		let he2;
		let his2;
		let him2;
		const {
			HeU,
			heU, himU, himselfU, girlU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
		let r = [];
		const birthScene = random(1, 100);
		const babies = slave.pregType > 1 ? `babies` : `baby`;
		const children = slave.pregType > 1 ? `children` : `child`;
		const childrenAre = slave.pregType > 1 ? `children are` : `child is`;
		const breasts = slave.pregType > 1 ? `breasts` : `breast`;
		const newborns = slave.pregType > 1 ? `newborns` : `newborn`;
		const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? `, convulsing with orgasms in the process` : ``;

		if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true) && random(1, 2) === 2) {
			r.push(`${slave.slaveName} 粗鲁地打断了你的拷问，释放出 ${his} water all over your office floor. A little thing like childbirth isn't going to stop you from beating ${him}, 不过，所以你把精力集中在把握打击的时机上，在 ${his} contractions, never truly giving ${his} body a chance to rest. You keep at it until ${his} belly is fully deflated and ${his} ${newborns} 收集起来，然后一旦收集完毕，试着找出究竟需要多大的腹部重击才能让胎盘脱落。`);
		} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true) && random(1, 2) === 2) {
			if (canDoVaginal(slave) && slave.mpreg === 0) {
				r.push(`你不悦地呻吟着，因为你感觉到一个头开始稳稳地将你挤出 ${his} pussy. You sigh and resort to masturbating over ${his} laboring body until ${he} is emptied of ${children} 然后你就可以回去继续操那个仍然张开的洞了。`);
			} else if (canDoVaginal(slave)) {
				if (canPenetrate(V.PC) || V.PC.clit >= 3) {
					r.push(`当婴儿通过时的压力让你愉悦地呻吟起来 ${his} rectum pushes down against your ${V.PC.clit >= 3 ? "clit" : "dick"} making everything feel so wonderfully tight. In fact, maybe too tight; you struggle to extract yourself from the clenching orifice before you find your tool painfully crushed. With a stimulating pop, you pull out just as the baby begins to crown from ${his} butthole, climaxing in the`);
					if (isVirile(V.PC)) {
						r.push(`process and christening it in a shower of cum.`);
					} else {
						r.push(`process.`);
					}
					r.push(`一旦 ${he}'s cleaned up and ${his} ${childrenAre} 处理完毕后，你立刻又回去继续操干 ${him}.`);
				} else {
					r.push(`婴儿移动的压力穿过 ${his} rectum pushes down on your strap-on and traps it in place. You try to wiggle it loose, but it just won't budge. You sigh and let ${him} finish giving birth from ${his} butthole before handing the ${children} off and evaluating just how badly ${he} managed to crush your toy.`);
				}
			} else if (canDoAnal(slave) && slave.mpreg === 1) {
				r.push(`你不满地呻吟着，感觉到一个头开始稳稳地堵住进入 ${his} anus. You sigh and resort to masturbating over ${his} laboring body until ${he} is emptied of ${children} 然后你就可以回去继续操那个仍然张开的洞了。`);
			} else {
				if (canPenetrate(V.PC) || V.PC.clit >= 3) {
					r.push(`你愉悦地呻吟起来，婴儿降生时的压力迫使 ${his} rectum to tighten around your ${V.PC.clit >= 3 ? "clit" : "dick"}. It quickly becomes way too tight; you struggle to dislodge yourself from the clenching orifice before you get completely crushed. With a stimulating pop, you pull out just as the baby crowns from ${his} pussy, climaxing in the`);
					if (isVirile(V.PC)) {
						r.push(`process and christening it in a shower of cum.`);
					} else {
						r.push(`process.`);
					}
					r.push(`一旦 ${he}'s cleaned up and ${his} ${childrenAre} 处理完毕后，你立刻又回去继续操干 ${him}.`);
				} else {
					r.push(`婴儿移动的压力穿过 ${his} birth canal pushes down on your strap-on and traps it in place. You try to wiggle it loose, but it just won't budge. You sigh and let ${him} finish giving birth before handing the ${children} off and evaluating just how badly ${he} managed to crush your toy.`);
				}
			}
		} else if (random(1, 2) === 1 && canWalk(slave)) {
			// at assignment else in halls/etc, only if able to move

			const rival = slave.rivalry > 0 ? getSlave(slave.rivalryTarget) : null;

			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`While wandering the penthouse absentmindedly, ${slave.slaveName}'羊水破了。 ${He} carries on until the contractions drag ${him} to the floor.`);
				r.push(clothingBirth());
				r.push(`${He} draws ${his} ${children} to ${his} ${breasts} 随后继续漫无目的地游荡，直到一名仆从前来收留 ${his} ${children} and sends ${him} someplace useful.`);
			} else if (slave.fetish === "humiliation") {
				r.push(`在任务间隙摇摇摆摆地穿过顶层公寓时, ${slave.slaveName}'s water breaks. Sensing an opportunity, ${he} 摇摇摆摆地走向最近的俯瞰城市的阳台。 ${He} 大声呼喊，确保所有目光都集中在 ${him} for what happens next.`);
				humiliation = 1;
				r.push(clothingBirth());
				r.push(`${He} gathers ${his} ${newborns} and recovers ${his} 在找到一名仆人来给之前积蓄力气 ${his} ${children} to. ${He} resumes ${his} 完成之前的任务后，感觉轻松了许多。`);
			} else {
				if (birthScene < 40) {
					r.push(`而`);
					if (canWalk(slave)) {
						r.push(`walking`);
					} else {
						r.push(`traveling`);
					}
					r.push(`穿过顶层公寓，前往 ${his} next assignment, ${slave.slaveName}'s water breaks. Unable to reach the prepared birthing room in time, ${he} 找到一个僻静的角落分娩。`);
					r.push(clothingBirth());
					r.push(`${He} gathers ${his} ${newborns} and recovers ${his} 在找到一名仆人来给之前积蓄力气 ${his} ${children} to before hurrying to ${his} assignment.`);
				} else if (birthScene > 66 && slave.rivalry === 3 && isSlaveAvailable(rival) && canWalk(rival)) {
					({he2, his2, him2, He2} = getPronouns(rival).appendSuffix("2"));

					if (slave.pregSource === rival.ID) {
						r.push(`While hustling through the penthouse on ${his} way to give birth, ${slave.slaveName} finds ${his} path blocked by ${rival.slaveName} — 竟然还有一辆医院担架车。 ${He2} appears genuinely concerned for the (soon-to-be) mother of ${his2} ${children}, and helps ${him} 到床上，然后推了那个惊讶的 ${girl} onwards. ${slave.slaveName}, focusing on ${his} labor, begins to rethink the animosity ${he} feels for ${him2} — until ${he} realizes ${rival.slaveName} has brought them to the cafeteria. With a smug pride in ${his2} potency, ${he2} introduces the shocked pregnant ${girl} to ${his} new audience. ${His} contractions becoming too frequent to move, ${he} begins giving birth in front of ${his} audience.`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${rival.slaveName} gathers ${his2} ${babies} from ${his2} exhausted rival, roughly pushes ${him} off the gurney, then hands the ${children} 交给一个被骚动叫来的仆人。 ${slave.slaveName}, humiliated by the spectacle and ${his} own naïveté, 挤过嘲笑的人群，匆忙赶回 ${his} bed to hide ${himself} from the mockery.`);
					} else {
						r.push(`While hustling through the penthouse on ${his} way to give birth, ${slave.slaveName} finds ${his} path blocked by ${rival.slaveName}. Seeing ${his} distress brings a grin to ${his2} 脸上。 ${He2} quickly rushes the laboring ${slave.slaveName}, circling around behind ${him} and hooking ${him} under the arms. ${He2} forces the poor ${girl} into the cafeteria and holds ${him} in place, leaving ${him} 别无选择，只能在……面前开始分娩 ${his} audience.`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${rival.slaveName} 放开 ${him}，${he} 则动身去聚拢 ${his} ${newborns}。${he} 被 ${his} 的对手推了一把，匆匆冲出嘲笑人群的视线。${he} 找到一名仆人，把 ${his} ${children} 交给对方，随后急忙回到 ${his} 的床上，把 ${himself} 藏起来以避开嘲笑。`);
					}
				} else {
					r.push(`While waddling through the penthouse on ${his} way to the cafeteria, ${slave.slaveName}'s water breaks. Unable to reach the prepared birthing room in time, ${he} finds ${himself} 困在所有用餐奴隶的中间。`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`${He} 聚拢 ${his} ${newborns}，恢复 ${his} 的体力，随后匆匆冲出嘲笑人群的视线。找到一名仆人，把 ${his} ${children} 交给对方后，${he} 急忙回到 ${his} 的床上，把 ${himself} 藏起来以避开嘲笑。`);
				}
			}
		} else {
			switch (slave.assignment) {
				case Job.REST:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is awoken from ${his} 因一阵强烈的收缩而停下来休息。 ${He} 翻过身，在又一次痉挛袭来时开始重新入睡 ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes resting.`);
						} else {
							r.push(`${slave.slaveName} is awoken from ${his} 休息被一种湿润的感觉打断，随后是一阵宫缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} collects ${his} ${newborns} 并将他们放入为此准备好的摇篮中 ${him}. ${He} 被搀扶去淋浴，同时你的仆人们清理并移走 ${his} ${children}.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is awoken from ${his} 因一阵强烈的收缩而停下来休息。 ${He} 翻过身，在又一次痉挛袭来时开始重新入睡 ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes resting.`);
						} else {
							r.push(`${slave.slaveName} is awoken from ${his} 休息被一种湿润的感觉打断，随后是一阵宫缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} collects ${his} ${newborns} 并将他们放入为此准备好的摇篮中 ${him}. ${He} 离开去淋浴，同时你的仆人们清理并移走 ${his} ${children}.`);
						}
					}
					break;

				case Job.SUBORDINATE: {
					const domSlave = getSlave(slave.subTarget);
					if (domSlave) {
						({he2, his2} = getPronouns(domSlave).appendSuffix("2"));
					}
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (slave.subTarget === 0) {
							r.push(`While servicing your other slaves, ${slave.slaveName}'的羊水破了，但这丝毫没有阻止 ${him} from ${his} 任务。`);
							r.push(clothingBirth());
							r.push(`No sooner than ${his} ${babies}`);
							if (slave.pregType > 1) {
								r.push(`are`);
							} else {
								r.push(`is`);
							}
							r.push(`一出生，一根阴茎就被塞进 ${his} 张开的穴口。`);
							if (slave.mpreg === 1) {
								r.push(`asshole`);
							} else {
								r.push(`pussy`);
							}
							r.push(`as ${he} draws ${his} ${children} to ${his} ${breasts}.`);
						} else if (slave.subTarget === -1) {
							if (slave.career === "a breeding bull") {
								r.push(`While fucking another slave pregnant, ${slave.slaveName}'的羊水破了，但这丝毫没有阻止 ${him} from ${his} task. Even as the slave struggles to escape from beneath ${his} laboring body and a baby stretches ${his} nether lips painfully wide, ${he} keeps on fucking. ${He} plants ${his} seed with the birth of ${his}`);
								if (slave.pregType > 1) {
									r.push(`last`);
								}
								r.push(`child.`);
							} else {
								r.push(`While impregnating a mother-to-be, ${slave.slaveName}'的羊水破了，但这丝毫没有阻止奴隶继续 ${his} seed. Only after ${he} cums is ${he} allowed to draw ${his} ${children} to ${his} ${breasts}.`);
							}
						} else {
							r.push(`While servicing ${domSlave.slaveName}, ${slave.slaveName}'的羊水破了，但这丝毫没有阻止 ${him} from ${his} 任务。`);
							r.push(clothingBirth());
							r.push(`No sooner than ${his} ${babies}`);
							if (slave.pregType > 1) {
								r.push(`are`);
							} else {
								r.push(`is`);
							}
							r.push(`一出生，${he} 会回去取悦 ${his} 的支配者吗？`);
						}
					} else {
						if (slave.subTarget === 0) {
							r.push(`While servicing your other slaves, ${slave.slaveName}'破水，导致${him}立刻试图中断。然而，一只手迅速钩住${his}沉重的孕腹，${he}被拉回另一个奴隶's crotch.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} is allowed a moment to prepare ${his} ${children}`);
							r.push(`在被送走之前，先回去取悦你的其他奴隶。`);
						} else if (slave.subTarget === -1) {
							if (slave.career === "a breeding bull") {
								r.push(`While fucking another slave pregnant, ${slave.slaveName}'s 羊水破了，却没有妨碍 ${him} 完成 ${his} 任务。它's在分娩的阵痛中做爱有点困难，但 ${he} carries out ${his} job admirably, planting ${his} seed with the birth of ${his}`);
								if (slave.pregType > 1) {
									r.push(`last`);
								}
								r.push(`child.`);
							} else {
								r.push(`While impregnating a mother-to-be, ${slave.slaveName}'s water breaks, forcing ${him} to decouple with the slave.`);
								if (canAchieveErection(slave)) {
									r.push(`他们在一旁看着，可算是大饱眼福 ${his} 坚硬如石的阴茎因推出的刺激而反复喷射精液 ${his} ${babies}.`);
								} else {
									r.push(`他们在一旁看着，可算是大饱眼福 ${him} spurt cum while pushing out ${his} ${babies}.`);
								}
								humiliation = 1;
								r.push(`${He} is allowed a moment to prepare ${his} ${children}`);
								r.push(`在回去好好给等待的奴隶受精之前被送走。`);
							}
						} else {
							r.push(`While servicing ${domSlave.slaveName}, ${slave.slaveName}'s water breaks, causing ${him} 立刻试图中断。 ${His} dom eagerly watches ${his2} pregnant sub's ordeal.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${domSlave.slaveName} collects the newborn ${childrenAre} 在回去播种之前被送走 ${his2} crotch directly onto ${his2} exhausted sub's face.`);
						}
					}
					break;
				}

				case Job.WHORE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While attempting to attract customers with ${his} gravid body, ${slave.slaveName}'羊水破了。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} as ${he} 重新开始卖淫，对这场免费表演浑然不觉 ${he} just gave ${his} customers.`);
						} else {
							r.push(`While attempting to attract customers with ${his} gravid body, ${slave.slaveName}'s water breaks, soaking ${him}. ${He} 试图找个安全的地方分娩，却发现根本不可能。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} 躺在地上，筋疲力尽，身上沾满围观那一圈男人射出的精液 ${him}, until ${he} recovers enough to collect ${his} ${children} to be sent off.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While attempting to attract customers with ${his} gravid body, ${slave.slaveName}'羊水破了。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} as ${he} 重新开始卖淫，对这场免费表演浑然不觉 ${he} just gave ${his} customers.`);
						} else {
							r.push(`While attempting to attract customers with ${his} gravid body, ${slave.slaveName}'s water breaks, soaking ${him}. ${He} 试图找个安全的地方分娩，却发现 ${his} 去路被吵闹的嫖客堵住。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`${He} 躺在地上，筋疲力尽，身上沾满围观那一圈男人射出的精液 ${him}, until ${he} recovers enough to collect ${his} ${children} to be sent off.`);
						}
					}
					break;

				case Job.PUBLIC:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (birthScene > 80 && canDoVaginal(slave)) {
							r.push(`While riding a citizen'的阴茎，${slave.slaveName}'s water breaks on him. Showing no signs of stopping, he shoves ${his} bulk off of him. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to who may be watching ${his} 裸露的胯部。 ${He} draws ${his} ${children} to ${his} ${breasts} 然后才去寻找下一个市民的阴茎。`);
						} else if (birthScene > 60 && canDoAnal(slave)) {
							r.push(`While taking a citizen's dick in ${his} ass, ${slave.slaveName}'羊水破了。 ${He} 没有放缓的迹象，于是他允许 ${him} to reposition and continue. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to who may be watching ${his} naked crotch. He came strongly thanks to ${him} and gives ${him} a slap on the ass as ${he} begins drawing ${his} ${children} to ${his} ${breasts} 并寻找下一个市民的鸡巴。`);
						} else if (birthScene > 40) {
							r.push(`While sucking a citizen'的阴茎，${slave.slaveName}'羊水破了。 ${He} 没有放缓的迹象，于是他允许 ${him} 重新调整位置并继续。`);
							r.push(clothingBirth());
							r.push(`He cums down ${his} throat before ${he} begins drawing ${his} ${children} to ${his} ${breasts} 并寻找下一个市民的鸡巴。`);
						} else {
							r.push(`While licking a citizen's cunt, ${slave.slaveName}'羊水破了。 ${He} 丝毫没有放缓的迹象，于是她允许 ${him} 重新调整位置并继续。`);
							r.push(clothingBirth());
							r.push(`The citizen splashes across ${his} face before ${he} begins drawing ${his} ${children} to ${his} ${breasts} 并寻找下一个市民的骚屄。`);
						}
					} else {
						if (birthScene > 80 && canDoVaginal(slave)) {
							r.push(`While riding a citizen'的阴茎，${slave.slaveName}'羊水破在他身上。 ${He} 拼命想要挣脱，但他抓住 ${his} hips and slams ${him} back down. He thoroughly enjoys ${his} contracting cunt before pushing ${him} off and standing over ${him}, jacking off. Quickly ${he} spreads ${his} legs apart and begins pushing out ${his} ${babies}${UH}. ${He} can't hide what's happening between ${his} legs,`);
							if (slave.fetish === "humiliation") {
								r.push(`but that only makes it more exciting.`);
							} else {
								r.push(`so ${he} bears with it.`);
							}
							r.push(`他在 ${his} 疲惫的身体上射精，然后继续前行，留下 ${him} 恢复体力并收拾 ${his} ${children} 以便送走。`);
							humiliation = 1;
						} else if (birthScene > 60 && canDoAnal(slave)) {
							r.push(`While taking a citizen'把鸡巴插进${his}的屁股里，${slave.slaveName}'羊水破了。 ${He} 拼命想要挣脱，但他抓住 ${his} hips and slams into ${him} hard. Quickly ${he} spreads ${his} legs apart and begins pushing out ${his} ${babies}${UH}. ${He} can't hide what's happening between ${his} legs,`);
							if (slave.fetish === "humiliation") {
								r.push(`but that only makes it more exciting.`);
							} else {
								r.push(`so ${he} bears with it.`);
							}
							r.push(`他射得很猛，多亏了 ${him} and gives ${him} a slap on the ass as ${he} collapses to the ground. ${He} quickly gathers ${his} ${children} to be sent off.`);
							humiliation = 1;
						} else if (birthScene > 40) {
							r.push(`While sucking a citizen'的阴茎，${slave.slaveName}'羊水破了。 ${He} 拼命想要挣脱，但他抓住 ${his} head and slams ${him} back into his crotch.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`他射进${his}的喉咙，随后任由${him}瘫倒在地并离开。等${he}缓过神来，${he}迅速收拾好${his} ${children}送去。`);
						} else {
							r.push(`While licking a citizen's 的 cunt，${slave.slaveName}'羊水破了。 ${He} 拼命想要脱身，但她抓住了 ${his} head and slams ${him} back into her crotch.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`她射在${his}脸上，随后扶${him}到地上并离开。等${he}缓过神来，${he}迅速收拾好${his} ${children}送去。`);
						}
					}
					break;

				case Job.GLORYHOLE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`一边透过……的洞口吸吮阴茎 ${his} confining box, ${slave.slaveName}'羊水破了。 ${He} 毫不费力地继续吸吮递到面前的阴茎 ${him}.`);
						r.push(clothingBirth());
						r.push(`${His} ${childrenAre} 迅速从箱子里被取出。 ${He} 完全没有注意到，注意力全集中在从寻欢洞中探出的新肉棒上。`);
					} else {
						r.push(`一边透过……的洞口吸吮阴茎 ${his} confining box, ${slave.slaveName}'羊水破了。 ${He} 在坐下前迅速把肉棒吸射。 ${himself} in the back of the box.`);
						r.push(clothingBirth());
						r.push(`随着 ${he} finishes, ${he}`);
						if (canSee(slave)) {
							r.push(`could have sworn ${he} saw an eye`);
						} else {
							r.push(`swears ${he} can feel somebody`);
						}
						r.push(`peeping through the glory hole, watching the show. The box is opened and ${his} ${childrenAre} gathered and taken away as ${he} 转身吮吸从洞中探出的新肉棒。`);
					}
					break;

				case Job.MILKED:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`While getting milked, ${slave.slaveName}'羊水破了。 ${He} show little regard and continues kneading ${his} 乳房。`);
						r.push(clothingBirth());
						r.push(`${He} shows no interest in ${his} ${children} 正从榨精台被移开，却把全部注意力集中在榨干上 ${his} 乳房。`);
					} else {
						r.push(`While getting milked, ${slave.slaveName}'羊水破了。 ${He} 在挤奶器工作时换成了舒适的姿势分娩 ${his} 乳房。`);
						r.push(clothingBirth());
						r.push(`${He} 暂停挤奶去收集 ${his} ${children} for removal and to catch ${his} 喘口气，然后重新接上挤奶器并哄着 ${his} milk to begin flowing anew.`);
					}
					break;

				case Job.FUCKTOY:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While sitting absentmindedly nearby, ${slave.slaveName}'的羊水破了，浸湿了地板 ${him}. ${He} 毫不在意，继续等你使用 ${him}.`);
							r.push(clothingBirth());
							r.push(`你显然很享受这场表演，随后唤来一名仆人将其带走 ${his} ${children} and to clean up the spill.`);
						} else {
							r.push(`While sitting nearby, ${slave.slaveName}'s water breaks, startling ${him}. ${He} 看向你寻求指引，你摇了摇头 "no". Without permission to leave ${he}`);
							if (slave.devotion > 50) {
								r.push(`decides to give you a show`);
							} else if (slave.devotion > 20) {
								r.push(`reluctantly decides giving birth in front of you isn't so bad.`);
							} else {
								r.push(`begins to panic as ${his} 宫缩来得越来越早。`);
								humiliation = 1;
							}
							r.push(clothingBirth());
							r.push(`作为对这场表演的答谢，你帮助 ${his} exhausted body onto the couch so ${he} can recover before returning to ${his} duties. You call for a servant to take away ${his} ${children} 并且清理你的地板和你的玩具。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While standing absentmindedly nearby, ${slave.slaveName}'的羊水破了，浸湿了地板 ${him}. ${He} 毫不在意，继续等你使用 ${him}.`);
							r.push(clothingBirth());
							r.push(`你显然很享受这场表演，随后唤来一名仆人将其带走 ${his} ${children} and to clean up the spill.`);
						} else {
							r.push(`While standing nearby, ${slave.slaveName}'s water breaks, startling ${him}. ${He} 看向你寻求指引，你摇了摇头 "no". Without permission to leave ${he}`);
							if (slave.devotion > 50) {
								r.push(`decides to give you a show.`);
							} else if (slave.devotion > 20) {
								r.push(`reluctantly decides giving birth in front of you isn't so bad.`);
							} else {
								r.push(`begins to panic as ${his} 宫缩来得越来越早。`);
								humiliation = 1;
							}
							r.push(clothingBirth());
							r.push(`作为对这场表演的答谢，你帮助 ${his} exhausted body onto the couch so ${he} can recover before returning to ${his} duties. You call for a servant to take away ${his} ${children} 并且清理你的地板和你的玩具。`);
						}
					}
					break;

				case Job.BODYGUARD:
					r.push(`即使临产也不愿离开你身边, ${slave.slaveName} 尽管……仍继续担任你的保镖 ${his} condition. A splashing sound and a loud groan emit from behind you. Your bodyguard has gone into labor. You quickly help ${him} 倒在地上，为即将到来的分娩做准备。`);
					r.push(clothingBirth());
					r.push(`你坐在你忠诚的守卫身旁，握着 ${his} ${children} until a servant comes by to take them away. Once ${he} is thoroughly rested, you help ${him} up and lead ${him} 回到顶层公寓淋浴更衣。`);
					break;

				case Job.CONFINEMENT:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`While waiting in confinement, ${slave.slaveName}'羊水破了。 ${He} assumes a birthing position.`);
						r.push(clothingBirth());
						r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes waiting.`);
					} else {
						r.push(`${slave.slaveName} is awoken from ${his} 恍惚中被湿润的触感打断，随后是一阵收缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
						r.push(clothingBirth());
						r.push(`${He} collects ${his} ${children} 并紧紧抱住他们，心知很快就会有人来把他们从 ${him}.`);
					}
					break;

				case Job.RECRUITER:
					r.push(`在与一名潜在招募对象视频通话时, ${slave.slaveName}'羊水破了。 ${He} 试图故作镇定，装作什么都没发生，但越来越剧烈的宫缩最终还是让 ${him}.`);
					humiliation = 1;
					r.push(clothingBirth());
					if (birthScene > 50) {
						r.push(`Exhausted from the birth and clutching ${his} newborn ${children}, ${he} returns to find that ${he} never ended the call. The prospective slave is blushing furiously and seems to have begun touching ${himselfU} to the show. Apologizing for the interruption, while red with embarrassment, ${slave.slaveName} 继续与那位稍微更顺从的 ${girlU}.`);
					} else {
						r.push(`Exhausted from the birth and clutching ${his} newborn ${children}, ${he} returns to find that ${he} never ended the call. The prospective slave is grinning widely and states ${heU} 一直在录制这个节目。 ${HeU} signs off, but not before saying ${heU}'ll be seeing more of ${slave.slaveName} around the internet.`);
						if (slave.fetish === "humiliation") {
							r.push(`Your recruiter can't help but become aroused at the prospect.`);
						} else {
							r.push(`Your recruiter is terrified that ${his} 分娩视频已经公之于众，部分原因是 ${his} 自己的羞耻感，以及它可能对造成的潜在损害 ${his} reputation.`);
						}
					}
					break;

				case Job.HEADGIRL:
					r.push(`While overseeing your other slaves, ${slave.slaveName}'羊水破了。 ${He} 试图忍住即将到来的分娩，直到 ${he} can catch a break in ${his} duties but ultimately fails.`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`Upon finishing, ${he} quickly collects ${his} ${children} 并命令立即清理狼藉，不得中断 ${his} dominant appearance.`);
					break;

				case Job.QUARTER:
				case Job.HOUSE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (birthScene > 50) {
							r.push(`While giving a slave oral service, ${slave.slaveName}'羊水破了。 ${He} 对这一情况毫不在意，继续工作。`);
							r.push(clothingBirth());
							r.push(`奴隶被这场表演撩拨得十分兴奋，推搡着 ${him} out of the way, leaving ${him} to clean up ${his} mess. Instead, ${he} draws ${his} ${children} to ${his} ${breasts} until`);
							if (S.Stewardess) {
								r.push(S.Stewardess.slaveName);
							} else if (S.HeadGirl) {
								r.push(S.HeadGirl.slaveName);
							} else {
								r.push(`${V.assistant.name}`);
							}
							r.push(`shouts at ${him} to move ${his} useless ass.`);
						} else {
							r.push(`While scrubbing the penthouse floor, ${slave.slaveName}'羊水破了。 ${He} 转身去清理这新洒出的东西，不理会这意味着什么。`);
							r.push(clothingBirth());
							r.push(`${he}没有清理${he}刚弄出的污物，而是把${his} ${children}引向${his} ${breasts}，直到`);
							if (S.Stewardess) {
								r.push(S.Stewardess.slaveName);
							} else if (S.HeadGirl) {
								r.push(S.HeadGirl.slaveName);
							} else {
								r.push(`${V.assistant.name}`);
							}
							r.push(`shouts at ${him} to move ${his} useless ass.`);
						}
					} else {
						if (birthScene > 50) {
							r.push(`While giving a slave oral service, ${slave.slaveName}'羊水破了。 ${He} 拼命想挣脱，却被他们抓住 ${his} head and force ${him} back to their crotch.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`奴隶被这场表演撩拨得十分兴奋，推搡着 ${him} out of the way, leaving ${him} to clean up ${his} mess. ${He} 匆忙试图收拾残局并收集 ${his} ${children} before`);
							if (S.Stewardess) {
								r.push(S.Stewardess.slaveName);
							} else if (S.HeadGirl) {
								r.push(S.HeadGirl.slaveName);
							} else {
								r.push(`${V.assistant.name}`);
							}
							r.push(`shouts at ${him}.`);
						} else {
							r.push(`While scrubbing the penthouse floor, ${slave.slaveName}'羊水破了。 ${He} 一想到不清理就惊慌失措 ${his} spill but ${his} worsening contractions force ${him} 去找一个僻静的地方分娩。`);
							r.push(clothingBirth());
							r.push(`Collecting ${his} ${children}, ${he} exits ${his} 在引起注意之前的藏身之处`);
							if (S.Stewardess) {
								r.push(`the glaring ${S.Stewardess.slaveName}.`);
							} else if (V.HeadGirlID !== 0) {
								r.push(`the glaring ${S.HeadGirl.slaveName}.`);
							} else {
								r.push(`${V.assistant.name}.`);
							}
							r.push(`${His} ${children} 在关于优先事项和时间管理的训话之后，随即被其他仆人取走。`);
						}
					}
					break;

				case Job.MASTERSUITE:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧套房的大床上等待您归来时, ${slave.slaveName}'s water breaks, thoroughly soaking the sheets. Ignoring the mess, ${he} 换了个更舒服的姿势。`);
								r.push(clothingBirth());
								r.push(`Resting in your bed, ${he} draws ${his} ${children} to ${his} ${breasts} 然后继续等您回来。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName} furiously orders ${his} ${children} removed, and ${him} 被人从床上强行挪开，好赶在您回来前把床清理干净。`);
								}
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`当在主人套房的底部 的 fuckpit，${slave.slaveName}'s water breaks. While ${he} 没有停止性交，性玩具们使用着 ${him} do and drag ${him} from the pit to give birth. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to who may be watching ${his} naked crotch. Without a second thought about ${his} ${children}, ${he} 滑回性爱坑中。`);
							} else {
								r.push(`在主卧套房等候你归来时, ${slave.slaveName}'羊水破了。 ${He} 毫不在意，继续茫然地等待着。`);
								r.push(clothingBirth());
								r.push(`Resting on the floor, ${he} draws ${his} ${children} to ${his} ${breasts} 然后继续等您回来。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName} furiously orders ${his} ${children} removed and ${him} 在你回来之前被彻底清理干净。`);
								}
							}
						} else {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧套房的大床上等待您归来时, ${slave.slaveName}'s的羊水破了，把床单彻底浸湿。 ${He} quickly shifts ${himself} 从床上下来，唤来一名仆从，随后瘫倒在地。`);
								r.push(clothingBirth());
								r.push(`一旦 ${his} ${childrenAre} removed, ${his} body cleaned, and the sheets changed, ${he} 被扶回床上休养，等你回来。`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`While participating in the fuckpit orgy, ${slave.slaveName}'羊水破了。 ${He} 恳求把她从坑里放出来，但其他性奴玩具拉着 ${him} in and position themselves for ${him} 在分娩时取悦他们。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`性奴玩具们折磨完筋疲力竭的新妈妈后，把 ${his} ${children} off to a servant and pull ${him} into an embrace to allow ${him} to regain ${his} strength.`);
							} else {
								r.push(`在主卧套房等候你归来时, ${slave.slaveName}'羊水破了。 ${He} 试图前往准备好的区域，却没能解开 ${himself} from the toys ${he} was playing with. ${He} 呼唤仆从赶紧过来，当 ${he} begins laboring.`);
								r.push(clothingBirth());
								r.push(`The servant collects ${his} ${children} and helps ${him} 到垫子上恢复，等着你回来。`);
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`With a little effort, ${he} pushes the vibrating dildo out of ${his} ass`);
								} else {
									r.push(`With things settling down, ${he} 终于设法关掉了粘在 ${his} crotch`);
								}
								r.push(`before settling down for a nap.`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧套房的大床上等待您归来时, ${slave.slaveName}'s water breaks, thoroughly soaking the sheets. Ignoring the mess, ${he} 换了个更舒服的姿势。`);
								r.push(clothingBirth());
								r.push(`Resting in your bed, ${he} draws ${his} ${children} to ${his} ${breasts} 然后继续等您回来。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName} furiously orders ${his} ${children} removed, and ${him} 被人从床上强行挪开，好赶在您回来前把床清理干净。`);
								}
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`虽然处于主卧套房的最底层 的 fuckpit，${slave.slaveName}'s water breaks. While ${he} 没有停止性交，性玩具们使用着 ${him} do and drag ${him} from the pit to give birth. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to who may be watching ${his} naked crotch. Without a second thought about ${his} ${children}, ${he} 滑回性爱坑中。`);
							} else {
								r.push(`在主卧套房等候你归来时, ${slave.slaveName}'羊水破了。 ${He} 毫不在意，继续茫然地等待着。`);
								r.push(clothingBirth());
								r.push(`Resting on the floor, ${he} draws ${his} ${children} to ${his} ${breasts} 然后继续等您回来。`);
								if (S.Concubine) {
									r.push(`${S.Concubine.slaveName} furiously orders ${his} ${children} removed, and ${him} 在你回来之前被彻底清理干净。`);
								}
							}
						} else {
							if (V.masterSuiteUpgradeLuxury === 1) {
								r.push(`在主卧套房的大床上等待您归来时, ${slave.slaveName}'s的羊水破了，把床单彻底浸湿。 ${He} quickly moves ${himself} 从床上下来，唤来一名仆从，随后瘫倒在地。`);
								r.push(clothingBirth());
								r.push(`一旦 ${his} ${childrenAre} removed, ${his} 身体被清理干净，床单也换了, ${he} 爬回床上休养，等待你回来。`);
							} else if (V.masterSuiteUpgradeLuxury === 2) {
								r.push(`While participating in the fuckpit orgy, ${slave.slaveName}'羊水破了。 ${He} 试图爬出坑洞，但其他性奴玩物把她拉了回来 ${him} back in and position themselves for ${him} 在分娩时取悦他们。`);
								humiliation = 1;
								r.push(clothingBirth());
								r.push(`性奴玩具们折磨完筋疲力竭的新妈妈后，把 ${his} ${children} off to a servant and pull ${him} into an embrace to allow ${him} to regain ${his} strength.`);
							} else {
								r.push(`在主卧套房等候你归来时, ${slave.slaveName}'羊水破了。 ${He} 试图前往准备好的区域，却没能解开 ${himself} from the toys ${he} was playing with. ${He} 呼唤仆从赶紧过来，当 ${he} begins laboring.`);
								r.push(clothingBirth());
								r.push(`The servant collects ${his} ${children} and helps ${him} 到垫子上恢复，等着你回来。`);
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`With a little effort, ${he} pushes the vibrating dildo out of ${his} ass`);
								} else {
									r.push(`With things settling down, ${he} 终于设法关掉了粘在 ${his} crotch`);
								}
								r.push(`before settling down for a nap.`);
							}
						}
					}
					break;

				case Job.CLUB:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is showing off ${his} 怀孕的身体，并试图吸引市民以及 ${he} can. During one of ${his} teases, ${his} 羊水破了，浸湿了地板。 ${He} keeps on teasing, despite ${his} condition, until ${his} contractions drag ${him} to the floor.`);
							r.push(clothingBirth());
							r.push(`Multiple citizens drag ${him} 进一个隔间，以便他们可以挑逗 ${his} 疲惫的身体，同时地板已被擦干，并且 ${his} ${childrenAre} carried off.`);
						} else if (slave.fetish === "humiliation") {
							r.push(`${slave.slaveName} is showing off ${his} 怀孕的身体，并试图通过 "dancing" as well as ${he} can, all the while being a huge tease. During one of ${his} "dances", ${his} 羊水破了，浸湿了地板。 ${He} 向人群大声呼喊，为他们鼓劲 ${his} new show.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`随着 ${his} ${children}`);
							r.push(`are removed, ${he} 被几个人搀扶着进入其中一间后室 ${his} aroused onlookers.`);
						} else {
							r.push(`${slave.slaveName} is showing off ${his} 怀孕的身体，并试图通过 "dancing" as well as ${his} body will let ${him}. 在其中一个 ${his} dances, ${his} 羊水破了，浸湿了地板。 ${He} 匆忙地试图找人帮忙离开，却只碰到摸索的手 ${his} 身体。 ${He} 被一群期待看表演的男人迅速拉进其中一间侧室 ${he}'即将为他们表演。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`Only once the last of ${his} clients cums over ${his} body is ${he} allowed to gather ${his} ${children} and take a seat. ${He} enjoys a moment with ${his} ${newborns} 在一名仆人来接他们之前。`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is showing off ${his} 挺着孕肚，并试图通过跳舞来吸引市民，以及 ${he} can. During one of ${his} dances, ${his} 羊水破了，浸湿了舞池。 ${He} keeps on dancing, despite ${his} condition, until ${his} contractions drag ${him} to the floor.`);
							r.push(clothingBirth());
							r.push(`Multiple citizens drag ${him} 进一个隔间，以便他们可以挑逗 ${his} 精疲力竭的身体，同时舞池正被擦干，而 ${his} ${childrenAre} carried off.`);
						} else if (slave.fetish === "humiliation") {
							r.push(`${slave.slaveName} is showing off ${his} 挺着孕肚，并试图通过跳舞来吸引市民，以及 ${he} 能够，同时还时不时露出 ${his} crotch and nipples. During one of ${his} dances, ${his} 羊水破了，浸湿了舞池。 ${He} 向人群大声呼喊，为他们鼓劲 ${his} new show.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`随着 ${his} ${childrenAre} are removed from the dance floor, ${he} 被几个人搀扶着进入其中一间后室 ${his} aroused onlookers.`);
						} else {
							r.push(`${slave.slaveName} is showing off ${his} 挺着孕肚，并试图通过跳舞来吸引市民，以及 ${he} can. During one of ${his} dances, ${his} 羊水破了，浸湿了舞池。 ${He} 匆忙地想离开舞池，却发现有手在乱摸 ${his} 身体。 ${He} 被一群期待看表演的男人迅速拉进其中一间侧室 ${he}'即将为他们表演。`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`Only once the last of ${his} clients cums over ${his} body is ${he} allowed to gather ${his} ${children} and take a seat. ${He} enjoys a moment with ${his} ${newborns} 在一名仆人来接他们之前。`);
						}
					}
					break;

				case Job.CHOICE:
					if (!canWalk(slave)) {
						r.push(`While deciding on ${his} post, ${slave.slaveName}'s water breaks. Unable to reach the prepared birthing room in time, ${he} pulls ${himself} 走进一个僻静的角落分娩。`);
						r.push(clothingBirth());
						r.push(`${He} gathers ${his} ${children} and recovers ${his} strength before a servant finds ${him} and collects ${his} ${children}. ${He} 决定当天余下的时间休息，然后再回去挑选 ${his} next task.`);
					} else if (slave.fetish === "humiliation") {
						r.push(`While wandering the penthouse deciding on ${his} post, ${slave.slaveName}'s water breaks. Sensing an opportunity, ${he} 摇摇摆摆地走向最近的俯瞰城市的阳台。 ${He} 大声呼喊，确保所有目光都集中在 ${him} for what happens next.`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${He} gathers ${his} ${newborns} and recovers ${his} 在找到一名仆人来给之前积蓄力气 ${his} ${children} to. ${He} 决定当天余下的时间休息，然后再回去挑选 ${his} next task.`);
					} else {
						r.push(`While wandering the penthouse deciding on ${his} post, ${slave.slaveName}'s water breaks. Unable to reach the prepared birthing room in time, ${he} 找到一个僻静的角落分娩。`);
						r.push(clothingBirth());
						r.push(`${He} gathers ${his} ${newborns} and recovers ${his} 在找到一名仆人来给之前积蓄力气 ${his} ${children} to. ${He} 决定当天余下的时间休息，然后再回去挑选 ${his} next task.`);
					}
					break;

				case Job.SPA:
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While soaking in the spa'的池子，${slave.slaveName}'s water breaks. As ${he} begins to ready ${himself} for birth,`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName} pulls ${him} 从泳池里出来，瞪着 ${him}.`);
							} else {
								r.push(`the other bathers watch curiously.`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${his} ${children}被迅速擦干，${he}开始给他们喂奶。一名仆人很快赶来，把${his} ${children}带走。`);
						} else {
							r.push(`在更衣室换衣服，准备好好泡个澡时,${slave.slaveName}'羊水破了。 ${He} hurries to find someone to help ${him} but only finds curious onlookers. Without any choice left, ${he} assumes a birthing position.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`在场的其他几名奴隶也上前帮忙 ${him} with ${his} ${newborns} 而其余的人则从这场表演中满足了自己。`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName}, 被骚动吸引而来，把其他奴隶赶了出去，并扶着这位新妈妈到一间私密的休闲室放松一下。`);
							} else {
								r.push(`Soon a servant arrives to take ${his} ${children} away, and ${he} 被人扶进浴池，清洗身体并放松心情。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`While soaking in the spa's pool, ${slave.slaveName}'s water breaks. As ${he} begins to ready ${himself} for birth,`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName} pulls ${him} 从泳池里出来，瞪着 ${him}.`);
							} else {
								r.push(`the other bathers watch curiously.`);
							}
							r.push(clothingBirth());
							r.push(`${He}和${his} ${children}被迅速擦干，${he}开始给他们喂奶。一名仆人很快赶来，把${his} ${children}带走。`);
						} else {
							r.push(`在去更衣室准备好好泡个澡时,${slave.slaveName}'羊水破了。 ${He} hurries into the changing room only to find it unusually crowded. Without any choice left, ${he} assumes a birthing position.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`在场的其他几名奴隶也上前帮忙 ${him} with ${his} ${newborns} 而其余的人则从这场表演中满足了自己。`);
							if (S.Attendant) {
								r.push(`${S.Attendant.slaveName}, 被骚动吸引而来，把其他奴隶赶了出去，并扶着这位新妈妈到一间私密的休闲室放松一下。`);
							} else {
								r.push(`Soon a servant arrives to take ${his} ${children} away, and ${he} 被引入浴池中清洗放松。`);
							}
						}
					}
					break;

				case Job.NURSERY:
					r.push(`In the middle of`);
					if (V.nurseryChildren) {
						r.push(`changing a baby's diaper,`);
					} else {
						r.push(`cleaning ${V.nurseryName},`);
					}
					r.push(`${slave.slaveName}'羊水破了。 ${He} 匆匆走进更衣室，摆出了分娩姿势。`);
					r.push(clothingBirth());
					r.push(`在场的其他几名奴隶也上前帮忙 ${him} with ${his} ${newborns}.`);
					if (S.Matron) {
						r.push(`${S.Matron.slaveName}, 被骚动吸引过来，把其他奴隶赶了出去，并扶着新妈妈到一间私密的房间里休息。`);
					} else {
						r.push(`Soon a servant arrives to take ${his} ${children} away, and ${he} 被领进淋浴间清洗身体并放松。`);
					}
					break;

				case Job.SCHOOL:
					if (S.Schoolteacher) {
						({he2, his2} = getPronouns(S.Schoolteacher).appendSuffix("2"));
					}
					if (!canWalk(slave)) {
						r.push(`During a lesson in ${V.schoolroomName}, ${slave.slaveName}'的羊水破了。既然 ${he} 能't leave the lesson, ${he} tries ${his} 最好暂缓即将到来的分娩。 ${He} 没能忍住，一次特别强烈的宫缩让她发出一声呻吟，响亮得足以吸引所有学生的注意。`);
						humiliation = 1;
						r.push(clothingBirth());
						if (S.Schoolteacher) {
							r.push(`${S.Schoolteacher.slaveName}因${his2}的课被打断而勃然大怒，把${him}连同${his}刚出生的${children}一起拖出了教室。`);
						} else {
							r.push(`${He} gathers ${his} newborn ${children} 站起身来，很快被搀扶着离开了教室。`);
						}
						r.push(`${He}能感觉到所有目光都在注视着${him}离开。`);
					} else {
						r.push(`During a lesson in ${V.schoolroomName}, ${slave.slaveName}'s water breaks. Since ${he} can'不离开课堂，${he}尽${his}最大努力忍住即将到来的分娩。${He}没能忍住，一次特别强烈的宫缩引发了一声足以吸引所有学生的呻吟' attention.`);
						humiliation = 1;
						r.push(clothingBirth());
						if (S.Schoolteacher) {
							r.push(`${S.Schoolteacher.slaveName}因${his2}的课程被打断而暴怒，将${him}连同${his}的新生${children}一起逐出课堂。`);
						} else {
							r.push(`${He}抱起${his}的新生${children}，迅速让${himself}离开课堂。`);
						}
						r.push(`${He}能感觉到所有目光都在注视着${him}离开。`);
					}
					break;

				case Job.CLASSES:
					if (!canWalk(slave)) {
						r.push(`During a lesson under ${V.assistant.name}, ${slave.slaveName}'的羊水破了。既然 ${he} 能't leave the lesson, ${he} tries ${his} best to hold back the upcoming birth, not without your assistant noticing. As punishment for poor planning, ${he} is forbidden from leaving. Additionally, ${his} 分娩将被变成现场直播。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`Exhausted from the birth, ${he} is permitted a short break as ${his} ${childrenAre} 被集合起来，在课程继续之前进行清理。`);
					} else {
						r.push(`During a lesson under ${V.assistant.name}, ${slave.slaveName}'的羊水破了。既然 ${he} 能't leave the lesson, ${he} tries ${his} best to hold back the upcoming birth, not without your assistant noticing. As punishment for poor planning, ${he} is forbidden from leaving. Additionally, ${his} 分娩将被变成现场直播。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`${he}因分娩而精疲力竭，获准稍作休息，${his} ${childrenAre}则聚在一起为${himself}清理，然后课程继续。`);
					}
					break;

				case Job.BROTHEL:
					if (slave.fetish === Fetish.MINDBROKEN) {
						if (birthScene > 80 && canDoVaginal(slave)) {
							r.push(`While riding a customer'的阴茎，${slave.slaveName}'s water breaks on him. Showing no signs of stopping, he shoves ${his} gravid bulk off of him. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to who may be watching ${his} 裸露的胯部。 ${He} draws ${his} ${children} to ${his} ${breasts} 随后寻找下一个客人的鸡巴。`);
						} else if (birthScene > 60 && canDoAnal(slave)) {
							r.push(`While taking a customer's dick in ${his} ass, ${slave.slaveName}'羊水破了。 ${He} 没有放缓的迹象，于是他允许 ${him} to reposition and continue. Instinctively, ${he} begins to push out ${his} ${babies}, indifferent to who may be watching ${his} naked crotch. He came strongly thanks to ${him} and gives ${him} a slap on the ass as ${he} begins drawing ${his} ${children} to ${his} ${breasts} 并寻找下一个客人的鸡巴。`);
						} else if (birthScene > 40) {
							r.push(`While sucking a customer'的阴茎，${slave.slaveName}'羊水破了。 ${He} 没有放缓的迹象，于是他允许 ${him} 重新调整位置并继续。`);
							r.push(clothingBirth());
							r.push(`He cums down ${his} throat before ${he} begins drawing ${his} ${children} to ${his} ${breasts} 并寻找下一个客人的鸡巴。`);
						} else {
							r.push(`While licking a customer's cunt, ${slave.slaveName}'羊水破了。 ${He} 丝毫没有放缓的迹象，于是她允许 ${him} 重新调整位置并继续。`);
							r.push(clothingBirth());
							r.push(`The customer splashes across ${his} face before ${he} begins drawing ${his} ${children} to ${his} ${breasts} 并寻找下一个客人的屄。`);
						}
					} else {
						if (birthScene > 80 && canDoVaginal(slave)) {
							r.push(`While riding a customer'的阴茎，${slave.slaveName}'羊水破在他身上。 ${He} 拼命想要挣脱，但他抓住 ${his} hips and slams ${him} back down. He thoroughly enjoys ${his} contracting cunt before pushing ${him} off and standing over ${him}, jacking off. Quickly ${he} spreads ${his} legs apart and begins pushing out ${his} ${babies}${UH}. ${He} can't hide what's happening between ${his} legs,`);
							if (slave.fetish === "humiliation") {
								r.push(`but that only makes it more exciting.`);
							} else {
								r.push(`so ${he} bears with it.`);
							}
							r.push(`他在 ${his} 疲惫的身体上射精，然后继续前行，留下 ${him} 恢复体力并收拾 ${his} ${children} 以便送走。`);
							humiliation = 1;
						} else if (birthScene > 60 && canDoAnal(slave)) {
							r.push(`While taking a customer'把鸡巴插进${his}的屁股里，${slave.slaveName}'羊水破了。 ${He} 拼命想要挣脱，但他抓住 ${his} hips and slams into ${him} hard. Quickly, ${he} spreads ${his} legs apart and begins pushing out ${his} ${babies}${UH}. ${He} can't hide what's happening between ${his} legs,`);
							if (slave.fetish === "humiliation") {
								r.push(`but that only makes it more exciting.`);
							} else {
								r.push(`so ${he} bears with it.`);
							}
							r.push(`他射得很猛，多亏了 ${him} and gives ${him} a slap on the ass as ${he} collapses to the ground. ${He} quickly gathers ${his} ${children} to be sent off.`);
							humiliation = 1;
						} else if (birthScene > 40) {
							r.push(`While sucking a customer'的阴茎，${slave.slaveName}'羊水破了。 ${He} 拼命想要挣脱，但他抓住 ${his} head and slams ${him} back into his crotch.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`他射进${his}的喉咙，随后任由${him}瘫倒在地并离开。等${he}缓过神来，${he}迅速收拾好${his} ${children}送去。`);
						} else {
							r.push(`While licking a customer's 的 cunt，${slave.slaveName}'羊水破了。 ${He} 拼命想要脱身，但她抓住了 ${his} head and slams ${him} back into her crotch.`);
							humiliation = 1;
							r.push(clothingBirth());
							r.push(`她射在${his}脸上，随后扶${him}到地上并离开。等${he}缓过神来，${he}迅速收拾好${his} ${children}送去。`);
						}
					}
					break;

				case Job.DJ:
					r.push(`While DJing ${V.clubName}, ${slave.slaveName}'羊水破了。${He}能't stop ${his} setlist without drawing attention so ${he} tries ${his} best to ride out the contractions. As soon as the opportunity arises, ${he} attempts to sneak off stage. However, a number of fans block ${his} progress keeping ${him} on stage. Before long the contractions are too much to bear and ${he} drops to the ground.`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`Exhausted, ${he} 坐起身，朝人群微笑。 ${His} show definitely drew attention to ${his} club. With a burst of energy ${he} leaps to ${his} 双脚，向人群鞠躬，然后收拢 ${his} ${children}, before making ${his} way off stage. As ${he} leaves the public's gaze, ${he} shouts out with a wink "下一次演出大约要在九个月后".`);
					break;

				case Job.ATTENDANT:
					r.push(`在照料水疗馆的客人时, ${slave.slaveName}'s water breaks. The slaves quickly come to ${his} aid as the contractions get closer and closer together. Their hands are all over ${his} 分娩中的身体上，不知道该做什么。`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`${He} thanks ${his} 为他们不太有帮助的付出收费，并收取 ${his} ${children} for removal. Upon returning, ${he} 脱掉衣服进入水池，迫切想要休息一下。`);
					break;

				case Job.MATRON:
					r.push(`在${V.nurseryName}照看婴儿时，${slave.slaveName}的羊水破了。随着宫缩越来越密集，保姆们迅速赶来帮助${his}。她们围拢过来观看，好奇心占了上风。`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`${He} thanks ${his} 助手们，感谢他们那不太有用的努力，并收集 ${his} ${children} for removal.`);
					break;

				case Job.MADAM:
					r.push(`While managing ${V.brothelName}, ${slave.slaveName}'s water breaks. Knowing ${he} lacks the time to leave, ${he} sets up a sign reading "生育秀：${cashFormat(100)} 位观众" and takes a seat.`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`Upon completing ${his} show, ${he} reclines with ${his} ${slave.pregType} ${children} and begins counting the credits ${he} bought in. In total ${he} made ${cashFormat(100 * birthScene)} 并觉得妓院的生意会红火起来，因为顾客们正排着队，盼着能再看一场表演。`);
					cashX((100 * birthScene), "birth", slave);
					break;

				case Job.TEACHER:
					if (!canWalk(slave)) {
						r.push(`While teaching a lesson, ${slave.slaveName}'的羊水破了。察觉到 ${he} 不会't be able to make it to the birthing area, ${he} instead chooses to act on the opportunity. Today's lesson will be on childbirth.`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`一旦 ${he} recovers enough, ${he} gathers ${his} newborn ${children} 并指示全班对这节课做笔记 ${he} 刚刚做了示范，随后被带出了教室。`);
					} else {
						r.push(`While teaching a lesson, ${slave.slaveName}'s water breaks. Sensing ${he} wouldn'无法赶到分娩区，${he}反而选择抓住这个机会。今天'的这节课将讲分娩。`);
						humiliation = 1;
						r.push(clothingBirth());
						r.push(`一旦 ${he} recovers enough, ${he} gathers ${his} ${newborns} 并指示全班对这节课做笔记 ${he} 刚刚做了示范，随后离开去送 ${his} ${children} for removal.`);
					}
					break;

				case Job.STEWARD:
					r.push(`While overseeing the house servants, ${slave.slaveName}'羊水破了。 ${He} 没时间脱掉衣服，所以 ${he} takes a seat and readies ${himself}. Commandingly, ${he} snaps ${his} fingers and orders ${his} 命令手下清理地板，协助 ${him} with ${his} clothes, and be ready to take ${his} ${children} away.`);
					humiliation = 1;
					r.push(clothingBirth());
					r.push(`一旦 ${he} catches ${his} breath, ${he} 起身，接过由 ${his} 仆人递上的干净换洗衣物，随后命令他们回去干活。`);
					break;

				case Job.MILKMAID:
					r.push(`While tending to ${his} stock, ${slave.slaveName}'羊水破了。 ${He} hastily pulls ${himself} into a vacant stall and seats ${himself} in its corner.`);
					r.push(clothingBirth());
					r.push(`Quickly, ${he} collects ${his} ${children} for removal before returning to ${V.dairyName}. The cows around ${his} 货摊上的所有人脸上都带着心照不宣的神色，他们 ${(V.dairyPregSetting > 0) ? `脸，但她们自己肿胀的肚子沉甸甸地垂着，她们知道很快也会追随 ${his} 的脚步` : `faces`}.`);
					break;

				case Job.FARMER:
					r.push(`While tending to some of ${his} livestock, ${slave.slaveName}'羊水破了。 ${He} 急忙找了个僻静的角落，坐到了 (luckily fresh) hay.`);
					r.push(clothingBirth());
					r.push(`一旦 ${he}'s finished, ${he} hands off ${his} ${children} 交给附近的奴隶暂时照看，然后回到 ${he} was previously doing.`);
					break;

				case Job.WARDEN:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`在惩罚一名奴隶时，${slave.slaveName}的羊水破了，浸湿了${himU}。${he}无动于衷，继续殴打${himU}，直到宫缩剧烈得难以承受。${he}跌坐在地上，开始分娩。`);
						r.push(clothingBirth());
						r.push(`As soon as ${he} regains ${his} strength, ${he} 继续殴打那个困惑的奴隶。 ${His} ${childrenAre} 被一名仆人领走，仆人小心地暗示 ${slave.slaveName} 应该休息一下再回到 ${his} 任务。`);
					} else {
						r.push(`While punishing a rebellious slave, ${slave.slaveName}'s water breaks, soaking ${himU}. Noticing the slave's smirk, ${he} resumes beating ${himU} until the contractions are too much to bear. Relocking the cell, ${he} 摇摇摆摆地走进最近的空牢房，然后瘫倒 ${his} weight onto the cot.`);
						r.push(clothingBirth());
						r.push(`Quickly, ${he} collects ${his} ${children} for removal before returning to ${fcs.cellblock.name}. On ${his} way past the cells, ${he} 记下任何对发生之事窃窃私语或打手势的奴隶，以便日后惩罚。`);
					}
					break;

				case Job.NURSE:
					r.push(`While tending to your unwell slaves, ${slave.slaveName}'s water breaks. Counting the time between contractions, ${he} knows ${he} has no time to get to ${his} prepared birthing chamber. ${He} 摇摇摆摆地走进最近的空房间，然后费力地抬起 ${his} 沉重的身体挪到检查椅上，把 ${his} feet in the stirrups.`);
					r.push(clothingBirth());
					r.push(`很快，${he}收集好${his} ${children}以便移走，随后回到康复病房。休息不到一小时，${he}就重新用${his}的双脚站立起来，照料${his}的受监护者。`);
					break;

				case Job.CONCUBINE:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${He} is placed by your side. You strip ${him} as ${he} instinctively begins to push out ${his} ${babies}, 对你不安分的手无动于衷。 ${His} ${childrenAre} 被迅速带走，经过清洗、换上干净的衣服，并与你独处了一段时间后, ${he} 被抬回你的主人套房。`);
					} else {
						r.push(`${slave.slaveName} cradles ${his} 肿胀的腹部，等着你回来，这时 ${his} water breaks. Saddened that you aren't there for the show, ${he} begins waddling off to find you. By the time ${he} reaches your office, ${he} is barely holding back ${his} ${children}. You rise to meet ${him} and help ${him} 躺到沙发上，趁还来得及。`);
						r.push(clothingBirth());
						r.push(`Cradling your ${newborns}, 你们俩歇了一会儿，然后送他们离开，又一起度过了些更亲密的时光。`);
					}
					break;

				case Job.HEADGIRLSUITE:
					({he2, his2} = getPronouns(S.HeadGirl).appendSuffix("2"));
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is awoken from ${his} 因一阵强烈的收缩而停下来休息。 ${He} 翻过身，在又一次痉挛袭来时开始重新入睡 ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes resting before ${S.HeadGirl.slaveName} returns from ${his2} 职责。`);
						} else {
							r.push(`${slave.slaveName} is awoken from ${his} 休息被一种湿润的感觉打断，随后是一阵宫缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} collects ${his} ${newborns} 并将他们放入为此准备好的摇篮中 ${him}. ${He} 被搀扶去淋浴，同时你的仆人们清理并移走 ${his} ${children}. Freshened up, ${he} 回去继续休息，心里很清楚 ${S.HeadGirl.slaveName} will be eager to play with ${his} body upon returning.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is awoken from ${his} 因一阵强烈的收缩而停下来休息。 ${He} 翻过身，在又一次痉挛袭来时开始重新入睡 ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes resting before ${S.HeadGirl.slaveName} returns from ${his2} 职责。`);
						} else {
							r.push(`${slave.slaveName} is awoken from ${his} 休息被一种湿润的感觉打断，随后是一阵宫缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} collects ${his} ${newborns} 并将他们放入为此准备好的摇篮中 ${him}. ${He} 离开去淋浴，同时你的仆人们清理并移走 ${his} ${children}. Freshened up, ${he} 回去继续休息，心里很清楚 ${S.HeadGirl.slaveName} will be eager to play with ${his} body upon returning.`);
						}
					}
					break;

				case Job.ARCADE:
					r.push(`一股液体从 ${slave.slaveName}'s 肛门，接着由负责游戏厅的工作人员在 ${his} 暴露的臀部上挂上"故障中"的牌子。而 ${his} 嘴里则塞着一位顾客's dick, ${his} body instinctively births ${his} ${children} into the waiting basket. As they are carried away, ${his} 后部被清理干净，标志也被移除。`);
					break;

				case Job.CLINIC:
					if (S.Nurse) {
						({he2, his2} = getPronouns(S.Nurse).appendSuffix("2"));
					}
					r.push(`${slave.slaveName} 正处于分娩的最佳位置，当 ${his} 羊水破了。`);
					if (S.Nurse) {
						r.push(S.Nurse.slaveName);
					} else {
						r.push(`A freelance nurse`);
					}
					r.push(`delivers ${his} ${children} 在把它们带走之前。`);
					if (S.Nurse) {
						r.push(`不久之后 ${he2} returns to attend to ${his2} patient's post-birth health.`);
					} else {
						r.push(`另一位护士接手照料 ${his} post-birth health.`);
					}
					break;

				case Job.CELLBLOCK:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`While waiting in a cell in ${fcs.cellblock.name}, ${slave.slaveName}'羊水破了。 ${He} assumes a birthing position,`);
						r.push(clothingBirth());
						r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes waiting.`);
					} else {
						r.push(`${slave.slaveName} is awoken from ${his} 恍惚中被湿润的触感打断，随后是一阵收缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
						r.push(clothingBirth());
						r.push(`${He} collects ${his} ${children} 并紧紧抱住他们，心知很快就会有人来把他们从 ${him}.`);
					}
					break;

				default:
					App.Events.addParagraph(el, r);
					App.UI.DOM.appendNewElement("div", el, `Assignment was "${slave.assignment}" and defaulted. Report this!`, "note");
					r = [];
					if (!canWalk(slave)) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is awoken from ${his} 因一阵强烈的收缩而停下来休息。 ${He} 翻过身，在又一次痉挛袭来时开始重新入睡 ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes resting.`);
						} else {
							r.push(`${slave.slaveName} is awoken from ${his} 休息被一种湿润的感觉打断，随后是一阵宫缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} collects ${his} ${newborns} 并将他们放入为此准备好的摇篮中 ${him}. ${He} 被搀扶去淋浴，同时你的仆人们清理并移走 ${his} ${children}.`);
						}
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r.push(`${slave.slaveName} is awoken from ${his} 因一阵强烈的收缩而停下来休息。 ${He} 翻过身，在又一次痉挛袭来时开始重新入睡 ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} draws ${his} ${children} to ${his} ${breasts} and resumes resting.`);
						} else {
							r.push(`${slave.slaveName} is awoken from ${his} 休息被一种湿润的感觉打断，随后是一阵宫缩。 ${He} rolls over and clutches ${his} gravid belly as another wracks ${his} 身体。`);
							r.push(clothingBirth());
							r.push(`${He} collects ${his} ${newborns} 并将他们放入为此准备好的摇篮中 ${him}. ${He} 前往淋浴间，与此同时你的仆人清理并搬走 ${his} ${children}.`);
						}
					}
			}
		}
		App.Events.addParagraph(el, r);
		return el;
	}

	function deadlyBirthScene() {
		const el = document.createElement("p");
		const {HeU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
		let r = [];
		slaveDead = 1;
		const babies = slave.pregType > 1 ? `babies` : `baby`;
		const children = slave.pregType > 1 ? `children` : `child`;

		r.push(`感觉分娩临近，${slave.slaveName}被搀扶到${his}准备好的分娩区。`);

		switch (slave.assignment) {
			case Job.GLORYHOLE:
				r.push(`自从 ${he} is unable to leave ${his} box, ${he} 已经没有多远的路要走了。 ${He} 在换姿势前迅速解决掉那根等候的阴茎 ${himself} 调整到一个稍微舒适一点、但也好不了多少的姿势。 ${He} begins laboring on ${his} ${babies}. 然而, ${he} soon finds that ${he} is incapable of actually giving birth to ${his} ${children}. As blood begins to seep from ${his} nethers, ${he} 拼命想引起任何人的注意。`);
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`直到收到数次关于寻欢洞无法使用的投诉后，${he}才被检查。${His}怀孕的尸体，`);
				if (slave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`vagina`);
				}
				r.push(`唯有大张着的嘴，是不幸者仅剩的一切 ${slave.slaveName}.`);
				break;

			case Job.CONFINEMENT:
			case Job.CELLBLOCK:
				r.push(`自从 ${he} is locked in a cell, ${he} doesn't have far to go. Reluctantly, ${he} begins laboring on ${his} ${babies}. 然而, ${he} soon finds that ${he} is incapable of actually giving birth to ${his} ${children}. As blood begins to seep from ${his} nethers, ${he} 拼命想引起任何人的注意。`);
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`只有当饭点到来，食物被塞进 ${his} cell does anyone think something is amiss. When the food isn't desperately snatched away, ${his} cell is opened and ${he} checked up on. ${His} 怀孕的尸体，斜靠在角落里,`);
				if (slave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`vagina`);
				}
				r.push(`唯有大张着的嘴，是不幸者仅剩的一切 ${slave.slaveName}.`);
				break;

			case Job.ARCADE:
				r.push(`或者 ${he} would have been, if ${he} weren't locked in an arcade cabinet. A gush of liquid pours from the ${slave.slaveName}'s 肛门，接着由负责游戏厅的工作人员在 ${his} 暴露的臀部上挂上"故障中"的牌子。而 ${his} 嘴里则塞着一位顾客's dick, ${his} body instinctively attempts laboring on ${his} ${babies}. 然而, ${he} soon finds that ${he} is incapable of actually giving birth to ${his} ${children}. As blood begins to seep from ${his} nethers, ${he} desperately tries to get anyone's attention. The attendant rushes to ${his} 援助，但没能及时打开柜子救下 ${slave.slaveName}. ${He} and ${his} ${children} were an unfortunate loss.`);
				break;

			default:
				r.push(`随着 ${he} is helped back to ${his} bed and to give birth, ${his} water breaks and ${he} slumps to the ground. As ${his} helper rushes off to find aid, ${he} begins laboring on ${his} ${babies}. 然而, ${he} soon finds that ${he} is incapable of actually giving birth to ${his} ${children}. As blood begins to seep from ${his} nethers, ${he} 拼命想引起任何人的注意。`);
				App.Events.addParagraph(el, r);
				r = [];
				r.push(`${His} 帮手带着援助赶到时已经太晚了。 ${HeU} screams when ${heU} sees ${slave.slaveName}'s gravid corpse,`);
				if (slave.mpreg === 1) {
					r.push(`asshole`);
				} else {
					r.push(`vagina`);
				}
				r.push(`agape. An unfortunate loss.`);
		}
		App.Events.addParagraph(el, r);

		r.push(deadBabiesResponse(slave.pregType));
		return el;
	}

	/**
	 *
	 * @param {number} babies the number of babies that just died.
	 */
	function deadBabiesResponse(babies) {
		const el = new DocumentFragment();
		if (
			babies &&
			FutureSocieties.isActive('FSRestart') &&
			slave.breedingMark === 1 &&
			V.propOutcome === 1 &&
			V.eugenicsFullControl !== 1 &&
			(slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)
		) {
			const div = document.createElement("div");
			div.append(`这 ${V.arcologies[0].FSNeoImperialistLaw2 === 1 ? "Barons" : "Societal Elite"} `);
			App.UI.DOM.appendNewElement("span", div, `are furious `, "red");
			div.append(`你竟会让一名精英子嗣在你的看护下夭折`);
			if (babies > 1) {
				div.append(`, let alone multiple`);
			}
			div.append(`.`);
			el.append(div);
			V.failedElite += 100;
		}
		return el;
	}

	function clothingBirth() {
		const el = document.createElement("p");
		const r = [];
		let clothesSeed = random(1, 100);
		let undressed = 0;
		const babies = slave.pregType > 1 ? `babies` : `baby`;
		const children = slave.pregType > 1 ? `children` : `child`;
		const newborns = slave.pregType > 1 ? `newborns` : `newborn`;
		const UH = (slave.geneticQuirks.uterineHypersensitivity === 2) ? `, convulsing with orgasms in the process` : ``;
		let babyIntro;

		if (slave.fetish === Fetish.MINDBROKEN) {
			clothesSeed += 20;
		}
		if (isInduced(slave)) {
			clothesSeed += 90;
		}

		switch (slave.bellyAccessory) {
			case "a corset":
				clothesSeed += 15;
				break;
			case "an extreme corset":
				clothesSeed += 30;
				break;
			case "a support band":
				clothesSeed += 5;
				break;
		}

		switch (slave.clothes) {
			case "a sports bra":
			case "striped panties":
			case "a scalemail bikini":
			case "a string bikini":
			case "a nipple bikini":
			case "a tube top and thong":
			case "a bra":
			case "a button-up shirt":
			case "a sweater":
			case "a tank-top":
			case "a thong":
			case "a tube top":
			case "a one-piece swimsuit":
			case "a striped bra":
			case "a skimpy loincloth":
			case "a t-shirt":
			case "a tank-top and panties":
			case "a t-shirt and thong":
			case "an oversized t-shirt and boyshorts":
			case "an oversized t-shirt":
			case "boyshorts":
			case "panties":
			case "sport shorts and a t-shirt":
			case "a t-shirt and panties":
			case "panties and pasties":
			case "pasties":
			case "striped underwear":
			case "sport shorts and a sports bra":
			case "sport shorts":
			case "a slutty outfit":
			case "a bimbo outfit":
			case "a courtesan dress":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a coat and corset":
			case "a babydoll":
			case "a frilly bikini":
			case "a samba outfit":
			case "slave rags":
			case "a slutty magical girl costume":
				// easy or pointless to remove
				if (clothesSeed < 90) {
					undressed = 1;
				}
				break;

			case "attractive lingerie":
			case "attractive lingerie for a pregnant woman":
			case "kitty lingerie":
			case "spats and a tank top":
			case "stretch pants and a crop-top":
			case "a button-up shirt and panties":
			case "a slutty klan robe":
			case "a sweater and panties":
			case "a t-shirt and jeans":
			case "cutoffs":
			case "leather pants and pasties":
			case "leather pants":
			case "jeans":
			case "a sweater and cutoffs":
			case "leather pants and a tube top":
			case "a chattel habit":
			case "a fallen nuns habit":
			case "a huipil":
			case "a mini dress":
			case "a toga":
			case "an apron":
			case "clubslut netting":
			case "a leotard":
			case "a monokini":
			case "cutoffs and a t-shirt":
				// easy to remove
				if (clothesSeed < 80) {
					undressed = 1;
				}
				break;

			case "a ball gown":
			case "a burqa":
			case "a halter top dress":
			case "a hijab and abaya":
			case "a maternity dress":
			case "a niqab and abaya":
			case "a slave gown":
			case "a klan robe":
			case "a gothic lolita dress":
			case "a hanbok":
			case "a kimono":
			case "a biyelgee costume":
			case "a cheerleader outfit":
			case "a dirndl":
			case "a long qipao":
			case "a schoolgirl outfit":
			case "a slutty maid outfit":
			case "a slutty nurse outfit":
			case "a slutty qipao":
			case "a succubus outfit":
			case "harem gauze":
			case "lederhosen":
			case "a hijab and blouse":
			case "an evening dress":
			case "a streetwear outfit":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a cardigan":
			case "a turtleneck and miniskirt":
			case "a valkyrie outfit":
				// dresses and etc
				if (clothesSeed < 60) {
					undressed = 1;
				}
				break;

			case "a bunny outfit":
			case "a burkini":
			case "a comfortable bodysuit":
			case "a cybersuit":
			case "a tight Imperial bodysuit":
			case "a latex catsuit":
			case "a nice maid outfit":
			case "a nice nurse outfit":
			case "battlearmor":
			case "Imperial Plate":
			case "battledress":
			case "conservative clothing":
			case "nice business attire":
			case "a nice pony outfit":
			case "a slutty pony outfit":
			case "a police uniform":
			case "a military uniform":
			case "a mounty outfit":
			case "a red army uniform":
			case "a schutzstaffel uniform":
			case "a slutty schutzstaffel uniform":
			case "a confederate army uniform":
			case "overalls":
			case "overalls and flannel":
			case "slutty business attire":
			case "slutty jewelry":
			case "Western clothing":
			case "a superhero outfit":
				// getting hard to get out of quickly
				if (clothesSeed < 40) {
					undressed = 1;
				}
				break;
			case "chains":
			case "restrictive latex":
			case "shibari ropes":
			case "uncomfortable straps":
			case "a leather outfit":
			case "a baroque dress":
				// very hard to get out of quickly
				if (clothesSeed < 20) {
					undressed = 1;
				}
				break;
		}

		if (slave.broodmother > 0) {
			if (slave.counter.birthsTotal === 0) {
				babyIntro = `${his} first baby${UH}`;
			} else {
				babyIntro = `this week's baby${UH}`;
			}
		} else {
			babyIntro = `${his} ${babies}${UH}`;
		}

		if (undressed === 0 && App.Data.clothes.get(slave.clothes).exposure <= 3) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`本能地, ${he} begins to push out`);
				if (slave.broodmother > 0) {
					if (slave.counter.birthsTotal === 0) {
						r.push(`${his} first`);
					} else {
						r.push(`this week's`);
					}
				} else {
					r.push(his);
				}
			}
			switch (slave.clothes) {
				case "attractive lingerie":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} g-string stretches as ${his} 新生儿头顶探入，最终啪地一声断裂，为分娩清出通道。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and shifts ${his} 将丁字裤拨到一边，然后开始用力分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "a succubus outfit":
				case "slutty jewelry":
				case "a fallen nuns habit":
				case "harem gauze":
				case "slutty business attire":
				case "a slutty maid outfit":
				case "a slutty nurse outfit":
				case "a schoolgirl outfit":
				case "restrictive latex":
				case "a cheerleader outfit":
				case "clubslut netting":
				case "Western clothing":
				case "a slutty qipao":
				case "a chattel habit":
				case "a bra":
				case "a button-up shirt":
				case "a sweater":
				case "a tank-top":
				case "a tube top":
				case "a striped bra":
				case "a skimpy loincloth":
				case "a sports bra":
				case "a t-shirt":
				case "an oversized t-shirt":
				case "pasties":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对可能正在观看${his}赤身裸体的人毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`crotch.`);
						}
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and begins pushing out ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "attractive lingerie for a pregnant woman":
				case "kitty lingerie":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} panties stretch as ${his} 婴儿的头先露出来，顶在它们上面，最后终于崩断，为分娩让出道路。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and shifts ${his} 将内裤拨到一边，然后开始用力分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "a maternity dress":
				case "a slave gown":
				case "a halter top dress":
				case "an ice queen outfit":
				case "an armored dress":
				case "a magical girl costume":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} dress hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a string bikini":
				case "a nipple bikini":
				case "a scalemail bikini":
				case "a samba outfit":
				case "a frilly bikini":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} bikini bottom stretches as ${his} 婴儿的头先露出来，顶在它上面，最后终于崩断，为分娩让出道路。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and shifts ${his} 将比基尼泳裤拨到一边，然后开始用力分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "striped panties":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} panties stretch as ${his} 婴儿的头先露出来，顶在它上面，最后终于崩断，为分娩让出道路。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and shifts ${his} 将内裤拨到一边，然后开始用力分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "cutoffs and a t-shirt":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。`);
						if (slave.mpreg === 1) {
							r.push(`The seat of ${his}`);
						} else {
							r.push(his);
						}
						r.push(`jean cutoffs bulge as ${his} baby crowns into them as ${he} continues ${his} tasks, oblivious to the wetness and ${his} child's dilemma. Seeing ${him} 在这种状态下，有人设法移除 ${his} pants to allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 牛仔短裤，但还没来得及这样做就不得不推出来 ${babyIntro}. 随着 ${he} crowns into ${his} jeans, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "a slutty outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} pasties come off as ${his} 婴儿的头顶露入其中，为分娩清开道路。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and pulls ${his} 在开始向外用力前取下乳贴 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "uncomfortable straps":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} straps are pushed taut as ${his} 婴儿的头顶从钢环罩盖中露出 ${his}`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`vagina.`);
						}
						r.push(`${He} continues ${his} tasks, oblivious to ${his} 孩子陷入困境，直到有人设法剪开 ${his} straps and allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to undo ${his} 绑带，但没能在不得不向外用力前成功解开 ${babyIntro}. 随着 ${he} crowns into the steel ring covering ${his}`);
						if (slave.mpreg === 1) {
							r.push(`asshole,`);
						} else {
							r.push(`vagina,`);
						}
						r.push(`${he} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 绑带，完成分娩。`);
					}
					break;

				case "a penitent nuns habit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies} into ${his} 习惯使然，对他们的不适漠不关心。`);
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} habit hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
						r.push(`${He}试图让${his}的${newborns}不被${his}的习惯磨伤。`);
					}
					break;

				case "nice business attire":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} business suit hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "stretch pants and a crop-top":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
						if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`孩子一个接一个地出生在${his}的弹力裤里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`肚子越撑越大。无处可去的${his}新生儿开始顺着${his}的裤腿滑下来，但这仍不足以缓解紧绷的布料。随着一声响亮的撕裂声，不堪重负的衣物裂开，将${his}的孩子们释放到了世上。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`孩子一个接一个地出生在${his}的弹力裤里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. With nowhere left to go, ${his} newborns begin to slip down ${his} pantlegs. ${He} struggles to carry on with ${his} 任务，直到有人帮他们从布料牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`of ${his} 拉扯弹力裤，直到有人帮助他们从布制牢笼中解脱。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to pull down ${his} 拉扯弹力裤，但在不得不推出之前未能成功 ${babyIntro}. ${He} can't hide what's happening between ${his} legs as the`);
						if (slave.mpreg === 1) {
							r.push(`seat`);
						} else {
							r.push(`front`);
						}
						r.push(`of ${his} pants bulges as ${his} child crowns,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子出生在其中，稍加帮助就能将其取出，以便 ${he} may finish giving birth.`);
					}
					break;

				case "spats and a tank top":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
						r.push(`The material of ${his} spats is too tight to allow ${his} 孩子完全出生，却将其困在 ${his} straining`);
						if (slave.mpreg === 1) {
							r.push(`肛门。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`无视疼痛，${he}重新开始履行指派给${his}的任务，${his}`);
						if (slave.mpreg === 1) {
							r.push(`pants`);
						} else {
							r.push(`crotch`);
						}
						r.push(`淫荡地鼓胀着，直到有人终于把裤子扒了下来 ${him}. With the way clear, ${his} ${children}`);
						if (slave.pregType > 1) {
							r.push(`promptly slip from ${his} stretched`);
						} else {
							r.push(`quickly slips out of ${his} loosened`);
						}
						if (slave.mpreg === 1) {
							r.push(`ass`);
						} else {
							r.push(`cunt`);
						}
						r.push(`and into the world.`);
					} else {
						r.push(`Quickly ${he} attempts to pull down ${his} 争辩着，但还没能做到就不得不使劲分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs as the bulge in the`);
						if (slave.mpreg === 1) {
							r.push(`seat`);
						} else {
							r.push(`front`);
						}
						r.push(`随着${his}的孩子露头，${his}的短裤不断被撑大，`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The material is too tight to allow ${his} 孩子完全出生，却将其困在 ${his} straining`);
						if (slave.mpreg === 1) {
							r.push(`肛门。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`这种感觉太过强烈，${him}根本无法褪下${his}的护腿，反而迫使${him}倒在地上，${he}就那样撅着屁股停在那里，`);
						if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`moaning`);
						} else {
							r.push(`sobbing`);
						}
						r.push(`into the floor.`);
						if (slave.pregType > 1 && slave.broodmother !== 1) {
							r.push(`${His} other ${children}`);
							if (slave.pregType > 2) {
								r.push(`refuse`);
							} else {
								r.push(`refuses`);
							}
							r.push(`等待并迅速与她们的姐妹一同降生。 ${He} 因体内不断加剧的压力而痛苦哀嚎 ${his}`);
							if (slave.mpreg === 1) {
								r.push(`rear,`);
							} else {
								r.push(`birth canal,`);
							}
							r.push(`直到一声撕裂声让${him}恢复${his}的神智。那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`${his}的裤子已经开始裂开！${He}还没来得及让${his}的膝盖着地，${his}急切的孩子们合力将${his}的两侧都撑爆了`);
							if (slave.mpreg === 1) {
								r.push(`anus`);
							} else {
								r.push(`vagina`);
							}
							r.push(`并在来到世间的途中挣扎着。`);
						} else {
							r.push(`${He} 努力想把它推出来，开始失去希望，直到一声撕裂的响声带来 ${him} back to ${his} senses. The`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} pants has begun splitting! ${He} gets to ${his} knees and pushes with all ${his} might, ${his} child moving little by little as the tear grows larger and larger. Finally ${his} 孩子从那处破口钻了出来，磨难就此结束${(slave.broodmother > 0) ? `, for now at least` : ``}.`);
						}
					}
					break;

				case "a comfortable bodysuit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`crotch.`);
						}
						if (slave.pregType > 20 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的紧身衣里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`里愈发膨大。最终，那团蠕动的东西把${him}拽倒在地，${he}就躺在那儿，仍在分娩之中。当新生儿的负担达到紧身衣的极限时，一声响亮的撕裂声响起，不堪重负的衣服裂开，将${his}的孩子们放归这个世界。`);
						} else if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的紧身衣里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的紧身衣里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 紧身衣，直到有人帮他们从尼龙牢笼中解脱出来。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 紧身衣，但没来得及脱下就不得不分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${his} child`);
						if (slave.pregType > 1) {
							r.push(`从紧绷的尼龙中解脱出来，以便 ${he} may continue giving birth.`);
						} else {
							r.push(`从紧绷的尼龙中解脱出来。`);
						}
					}
					break;

				case "overalls":
				case "overalls and flannel":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`crotch.`);
						}
						if (slave.pregType > 30 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的背带裤里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`膨胀得越来越厉害。最终，粗肩带断裂开来，那团蠕动的团块把 ${him} 拽到地板上，${he} 躺在那里，仍处在分娩之中。当新生儿的负荷达到衣物的极限时，响起一声响亮的撕裂声，过度拉伸的布料裂开，将 ${his} 的子嗣释放到世间。`);
						} else if (slave.pregType > 15 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的背带裤里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the thick shoulder straps tear apart, and the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从牛仔布的牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的背带裤里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从牛仔布的牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 背带裤，直到有人帮他们从牛仔布的牢笼中解脱出来。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 背带裤，但还没来得及做到就必须挤出 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${his} child`);
						if (slave.pregType > 1) {
							r.push(`从紧身牛仔布中解脱出来，好让 ${he} may continue giving birth.`);
						} else {
							r.push(`从紧身牛仔布中解脱出来。`);
						}
					}
					break;

				case "a kimono":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} kimono hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a burqa":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} burqa hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a hijab and abaya":
				case "a niqab and abaya":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} abaya hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a klan robe":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} robe hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a military uniform":
				case "a red army uniform":
				case "a confederate army uniform":
				case "a hijab and blouse":
				case "a slutty schutzstaffel uniform":
				case "a dirndl":
				case "a biyelgee costume":
				case "a country outfit":
				case "a red priestess outfit":
				case "an eastern european outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} skirt hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "battledress":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。`);
						if (slave.mpreg === 1) {
							r.push(`The seat of ${his} fatigues`);
						} else {
							r.push(`${His} fatigues`);
						}
						r.push(`bulge as ${his} baby crowns into them as ${he} continues ${his} tasks oblivious to the wetness and ${his} child's dilemma. Seeing ${him} 在这种状态下，有人设法移除 ${his} pants to allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 试图脱下工装裤，但还没来得及就不得不挤出 ${babyIntro}. 随着 ${he} crowns into ${his} pants, ${he} can't hide the wetness and bulge`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} rear,`);
						} else {
							r.push(`between ${his} legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "a nice maid outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} maid outfit hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "conservative clothing":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。`);
						if (slave.mpreg === 1) {
							r.push(`The seat of ${his} pants`);
						} else {
							r.push(`${His} pants`);
						}
						r.push(`bulge as ${his} baby crowns into them as ${he} continues ${his} tasks oblivious to the wetness and ${his} child's dilemma. Seeing ${him} 在这种状态下，有人设法移除 ${his} pants to allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 试图脱下裤子，但还没来得及就不得不挤出 ${babyIntro}. 随着 ${he} crowns into ${his} pants, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "chains":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} chains stretch as ${his} 婴儿的头顶顶进其中，最后终于滑向一侧，为……让开道路 ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and shifts ${his} 把锁链拨到一旁，然后开始用力推挤 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "shibari ropes":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} ropes are pulled taut as ${his} baby crowns into the rope covering ${his}`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`vagina.`);
						}
						r.push(`${He} continues ${his} tasks, oblivious to ${his} 孩子陷入困境，直到有人设法剪开 ${his} ropes and allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to undo ${his} 想解开绳子，却还没来得及就得开始用力推挤 ${babyIntro}. 随着 ${he} crowns into the rope covering ${his}`);
						if (slave.mpreg === 1) {
							r.push(`asshole,`);
						} else {
							r.push(`vagina,`);
						}
						r.push(`${he} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 绑带，完成分娩。`);
					}
					break;

				case "a toga":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} toga hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a huipil":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and begins pushing out ${babyIntro}. ${He} 这件维皮尔衫太单薄，藏不住正在发生的事`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "a bunny outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。 ${His} teddy bulges as ${his} baby crowns into it as ${he} continues ${his} tasks, oblivious to the wetness and ${his} child's dilemma. Seeing ${him} 在这种状态下，有人设法扯开 ${his} outfit open to allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 连体内衣，却还没来得及就得开始用力推挤 ${babyIntro}. 随着 ${he} crowns into ${his} outfit, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 兔女郎装，并完成分娩。`);
					}
					break;

				case "a leotard":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`crotch.`);
						} else {
							r.push(`臀部。`);
						}
						if (slave.pregType > 30 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的紧身衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`它膨胀得越来越厉害。最终，那团蠕动的团块把 ${him} 拽到地板上，${he} 躺在那里，仍处在分娩之中。当新生儿的负荷达到紧身衣的极限时，响起一声响亮的撕裂声，不堪重负的衣物裂开，将 ${his} 的子嗣释放到世间。`);
						} else if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的紧身衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的紧身衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 紧身衣，直到有人帮他们摆脱尼龙牢笼。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 紧身衣，但未能在不得不推出之前做到 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${he}'s 得以解脱，完成分娩。`);
					}
					break;

				case "a superhero outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`crotch.`);
						} else {
							r.push(`臀部。`);
						}
						if (slave.pregType > 30 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的紧身衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`它膨胀得越来越厉害。最终，那团蠕动的团块把 ${him} 拽到地板上，${he} 躺在那里，仍处在分娩之中。当新生儿的负荷达到紧身衣的极限时，响起一声响亮的撕裂声，不堪重负的衣物裂开，将 ${his} 的子嗣释放到世间。`);
						} else if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的紧身衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的紧身衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 紧身衣，直到有人帮他们摆脱尼龙牢笼。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 紧身衣，但未能在不得不推出之前做到 ${babyIntro}.`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} could use ${his} cape to hide ${his} shame, but ${he} 觉得表演一番要刺激得多。`);
						} else {
							r.push(`${He} makes use of ${his} cape to hide what's happening between ${his} 双腿。`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${he}'s 得以解脱，完成分娩。`);
					}
					break;

				case "a burkini":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`crotch.`);
						} else {
							r.push(`臀部。`);
						}
						if (slave.pregType > 30 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的布基尼里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`它膨胀得越来越厉害。最终，那团蠕动的团块把 ${him} 拽到地板上，${he} 躺在那里，仍处在分娩之中。当新生儿的负荷达到泳衣的极限时，响起一声响亮的撕裂声，不堪重负的衣物裂开，将 ${his} 的子嗣释放到世间。`);
						} else if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的布基尼里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从涤纶牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子降生在 ${his} 的布基尼里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从涤纶牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 泳衣，直到有人帮他们从涤纶牢笼中解脱出来。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 布基尼，但未能在不得不挤出之前做到这一点 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${he}'s 得以解脱，完成分娩。`);
					}
					break;

				case "a monokini":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`crotch.`);
						} else {
							r.push(`臀部。`);
						}
						if (slave.pregType > 30 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子出生在${his}的连体泳衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`它膨胀得越来越厉害。最终，那团蠕动的团块把 ${him} 拽到地板上，${he} 躺在那里，仍处在分娩之中。当新生儿的负荷达到泳衣的极限时，响起一声响亮的撕裂声，不堪重负的衣物裂开，将 ${his} 的子嗣释放到世间。`);
						} else if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子出生在${his}的连体泳衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子出生在${his}的连体泳衣里，随着`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从尼龙牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 泳衣，直到有人帮他们从尼龙牢笼中解脱出来。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 莫诺基尼，但未能在不得不挤出之前做到这一点 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${he}'s 得以解脱，完成分娩。`);
					}
					break;

				case "a cybersuit":
				case "a tight Imperial bodysuit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching ${his}`);
						if (slave.mpreg === 1) {
							r.push(`crotch.`);
						} else {
							r.push(`臀部。`);
						}
						if (slave.pregType > 30 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的紧身衣里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`里愈发膨大。最终，那团蠕动的东西把${him}拽倒在地，${he}就躺在那儿，仍在分娩之中。当新生儿的负担达到紧身衣的极限时，一声响亮的撕裂声响起，不堪重负的衣服裂开，将${his}的孩子们放归这个世界。`);
						} else if (slave.pregType > 10 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的紧身衣里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`distends more and more. Eventually the squirming mass pulls ${him} to the floor, where ${he} lays until ${he} finishes giving birth. ${He} struggles to get to ${his} feet and carry on with ${his} 任务，直到有人帮他们从橡胶牢笼中解脱出来。`);
						} else if (slave.pregType > 4 && slave.broodmother === 0) {
							r.push(`一个接一个的孩子在${his}的紧身衣里出生，随着那`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`front`);
							}
							r.push(`越来越撑大。 ${He} struggles to carry on with ${his} task with the squirming mass between ${his} 双腿，直到有人帮他们从橡胶牢笼中解脱出来。`);
						} else {
							r.push(`${He} 完成分娩，并重新开始于 ${his} assigned task, ignoring the squirming ${babies} distending the`);
							if (slave.mpreg === 1) {
								r.push(`seat`);
							} else {
								r.push(`crotch`);
							}
							r.push(`of ${his} 紧身衣，直到有人帮助他们从橡胶囚笼中解脱出来。`);
						}
					} else {
						r.push(`Quickly ${he} attempts to remove ${his} 紧身衣，但没来得及脱下就不得不分娩 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The tight material stretches as ${his} 孩子在里面出生，稍加帮助 ${he}'s 得以解脱，完成分娩。`);
					}
					break;

				case "an evening dress":
				case "a ball gown":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} gown hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a latex catsuit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}对遮住${his}的拉上的拉链无动于衷`);
						if (slave.mpreg === 1) {
							r.push(`混蛋。`);
						} else {
							r.push(`vagina.`);
						}
						r.push(`随着 ${his} child bulges the latex around ${his}`);
						if (slave.mpreg === 1) {
							r.push(`ass,`);
						} else {
							r.push(`pussy,`);
						}
						r.push(`有人冲上前试图拉开拉链。他们成功清出了${his}`);
						if (slave.mpreg === 1) {
							r.push(`anus,`);
						} else {
							r.push(`birth canal,`);
						}
						r.push(`allowing ${him} 以继续分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to undo ${his} 拉链，但在不得不娩出之前未能成功 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`The latex covering ${his}`);
						if (slave.mpreg === 1) {
							r.push(`ass`);
						} else {
							r.push(`crotch`);
						}
						r.push(`随着${his}的孩子出生在其中而鼓起，使拉开拉链变得更加困难。当${he}在卡在${his}里的新生儿之间挣扎时`);
						if (slave.mpreg === 1) {
							r.push(`asshole`);
						} else {
							r.push(`vagina`);
						}
						r.push(`以及同样卡住的拉链，有人过来 ${his} aid allowing ${him} to finish giving birth.`);
					}
					break;

				case "a schutzstaffel uniform":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 裤子，但还没来得及就被迫挤出 ${babyIntro}. 随着 ${he} crowns into ${his} pants, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "a long qipao":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} dress hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "battlearmor":
				case "Imperial Plate":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 盔甲，但还没来得及就被迫挤出 ${babyIntro}. 随着 ${he} crowns into ${his} armor, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 盔甲，并完成了分娩。`);
					}
					break;

				case "a mounty outfit":
				case "a police uniform":
				case "leather pants and pasties":
				case "leather pants":
				case "jeans":
				case "leather pants and a tube top":
				case "a cardigan":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 便裤，但还没来得及就被迫挤出 ${babyIntro}. 随着 ${he} crowns into ${his} pants, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "lederhosen":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 短裤，但未能如愿，只好将其挤出 ${babyIntro}. 随着 ${he} crowns into ${his} shorts, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "a nice nurse outfit":
				case "a t-shirt and jeans":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。`);
						if (slave.mpreg === 1) {
							r.push(`The seat of ${his} trousers`);
						} else {
							r.push(`${His} trousers`);
						}
						r.push(`bulge as ${his} baby crowns into them as ${he} continues ${his} tasks oblivious to the wetness and ${his} child's dilemma. Seeing ${him} 在这种状态下，有人设法移除 ${his} pants to allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 裤子，但还没来得及就被迫挤出 ${babyIntro}. 随着 ${he} crowns into ${his} pants, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "a nice pony outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对可能正在旁观的人毫不在意。`);
						if (slave.mpreg === 1) {
							r.push(`The seat of ${his} trousers`);
						} else {
							r.push(`${His} trousers`);
						}
						r.push(`bulge as ${his} baby crowns into them as ${he} continues ${his} tasks oblivious to the wetness and ${his} child's dilemma. Seeing ${him} 在这种状态下，有人设法移除 ${his} pants to allow ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly ${he} attempts to unfasten ${his} 皮质连体衣，但未能如愿，只好将其挤出 ${babyIntro}. 随着 ${he} crowns into ${his} pants, ${he} can't hide the wetness and bulge between ${his}`);
						if (slave.mpreg === 1) {
							r.push(`buttocks,`);
						} else {
							r.push(`legs,`);
						}
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 衣服并完成分娩。`);
					}
					break;

				case "a mini dress":
				case "a Santa dress":
				case "a cocktail dress":
				case "a sundress":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} short dress reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a gothic lolita dress":
				case "a hanbok":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} dress reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "an apron":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} frilly apron reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a button-up shirt and panties":
				case "a slutty klan robe":
				case "a slutty pony outfit":
				case "a sweater and panties":
				case "a t-shirt and panties":
				case "a tank-top and panties":
				case "an oversized t-shirt and boyshorts":
				case "boyshorts":
				case "panties":
				case "panties and pasties":
				case "striped underwear":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} underwear reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a t-shirt and thong":
				case "a thong":
				case "a tube top and thong":
				case "a bimbo outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to the thong covering ${his}`);
						if (slave.mpreg === 1) {
							r.push(`肛门。`);
						} else {
							r.push(`vagina.`);
						}
						r.push(`${He} 顶入紧绷的内衣，直到带子崩断、彻底显露 ${his}`);
						if (slave.mpreg === 1) {
							r.push(`anus,`);
						} else {
							r.push(`birth canal,`);
						}
						r.push(`allowing ${him} 以继续分娩。`);
					} else {
						r.push(`${he}迅速分开${his}的双腿，将${his}的丁字裤拨到一边，并开始把${babyIntro}推出来。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that what's happening between ${his} 双腿暴露在众人眼前。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "cutoffs":
				case "sport shorts and a t-shirt":
				case "sport shorts and a sports bra":
				case "a sweater and cutoffs":
				case "sport shorts":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} shorts reveal what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a one-piece swimsuit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} swimsuit fully reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a courtesan dress":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, 对底下可能正在观看这场表演的人毫不在意 ${his} parted dress.`);
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart, parting ${his} skirt, and begins pushing out ${babyIntro}. ${He} can't hide what's happening between ${his} legs since ${his} 裙子清楚地表明下面正在发生什么,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				case "a streetwear outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，毫不在意谁可能正在看着${his}暴露`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} skirt reveals what's happening between ${his} 双腿。`);
						} else if (slave.devotion > 95) {
							r.push(`${He} does ${his} 最好保持叛逆的姿势直到分娩完成。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a leather outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，毫不在意有谁在看。那`);
						if (slave.mpreg === 1) {
							r.push(`seat`);
						} else {
							r.push(`crotch`);
						}
						r.push(`of ${his} leather pants strains as ${he} 胎头抵着它，但最终胜出并保持 ${his} child in place. ${He} struggles to continue ${his} tasks, oblivious to ${his} 分娩停滞，直到有人设法拉下紧身衣物并让 ${his} 身体完成分娩。`);
					} else {
						r.push(`Quickly, ${he} attempts to struggle out of ${his} 皮裤，但还没来得及脱下就不得不开始用力分娩 ${babyIntro}. ${He} crowns against the}`);
						if (slave.mpreg === 1) {
							r.push(`seat`);
						} else {
							r.push(`crotch`);
						}
						r.push(`of ${his} 裤子，由于材质紧绷，分娩毫无进展。 ${His} 任何看到的人都能明显看出她的挣扎 ${him},`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
						r.push(`With a little help, ${he} manages to escape ${his} 皮革牢笼，并完成分娩。`);
					}
					break;

				case "a tribal outfit":
				case "a turtleneck and miniskirt":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，毫不在意谁可能正在看着${his}暴露`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} miniskirt reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a tropical outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，毫不在意谁可能正在看着${his}暴露`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} grass skirt reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a valkyrie outfit":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} miniskirt reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} makes use of ${his} coat to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a coat and corset":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who ${he} may be flashing ${his}`);
						if (slave.mpreg === 1) {
							r.push(`ass at.`);
						} else {
							r.push(`pussy at.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} 很兴奋，因为 ${he} 可以向路人展示 ${his} 两腿之间的景象。`);
						} else {
							r.push(`${He} makes use of ${his} coat to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a babydoll":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，毫不在意谁可能正在看着${his}暴露`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is thrilled that ${his} babydoll reveals what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a baroque dress":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${He} is disappointed that ${his} petticoat hides what's happening between ${his} 双腿。`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿。`);
						}
					}
					break;

				case "a wedding dress":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对明显沁起的湿意毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`under ${his} 后面。`);
						} else {
							r.push(`over ${his} crotch.`);
						}
					} else {
						r.push(`很快，${he} 分开${his}的双腿，开始用力推出${babyIntro}。`);
						if (slave.fetish === "humiliation") {
							r.push(`${His} gown might hide what's happening between ${his} 双腿，但被人看到穿着婚纱、大腹便便且正处于分娩阵痛中，这令……兴奋 ${him}.`);
						} else {
							r.push(`${He} does ${his} best to hide what's happening between ${his} 双腿，但身怀六甲、正处在分娩的阵痛中，还穿着婚纱，自然会引来一群人围观。`);
						}
					}
					break;

				case "a slutty magical girl costume":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}, indifferent to who may be watching. The crotch of ${his} 裆部淫荡地鼓起，随后滑向一侧 ${his} 胎儿头部露出，为分娩让开道路。`);
					} else {
						r.push(`Quickly ${he} spreads ${his} 分开双腿，将……的裆部拨向一侧 ${his} 在开始推挤之前把紧身衣拨到一旁 ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} 忍受着这一切，感谢上苍 ${he} 并不是要生出一大堆触手。`);
						}
					}
					break;

				case "slave rags":
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，毫不在意谁可能正在看着${his}暴露`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
					} else {
						r.push(`${he} 迅速分开 ${his} 的双腿，开始将 ${babyIntro} 挤出。${His} 的破布遮不住 ${his} 两腿之间的情形，`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
					break;

				default:
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`${babies}，对可能正在观看${his}赤身裸体的人毫不在意`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
					} else {
						r.push(`Quickly ${he} spreads ${his} legs apart and begins pushing out ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
						if (slave.fetish === "humiliation") {
							r.push(`but that only makes it more exciting.`);
						} else {
							r.push(`so ${he} bears with it.`);
						}
					}
			}
		} else if (App.Data.clothes.get(slave.clothes).exposure > 3) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`本能地, ${he} begins to push out`);
				if (slave.broodmother > 0) {
					if (slave.counter.birthsTotal === 0) {
						r.push(`${his} first`);
					} else {
						r.push(`this week's`);
					}
				} else {
					r.push(his);
				}
				r.push(`${babies}，对可能正在观看${his}赤身裸体的人毫不在意`);
				if (slave.mpreg === 1) {
					r.push(`臀部。`);
				} else {
					r.push(`小穴。`);
				}
			} else {
				r.push(`Quickly ${he} spreads ${his} legs apart and begins pushing out ${babyIntro}. ${He} can't hide what's happening between ${his} legs,`);
				if (slave.fetish === "humiliation") {
					r.push(`but that only makes it more exciting.`);
				} else {
					r.push(`so ${he} bears with it.`);
				}
			}
		} else {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${He} removes ${his}`);
				switch (slave.clothes) {
					case "a slutty pony outfit":
						r.push(`slutty pony outfit`);
						break;
					case "a slutty klan robe":
						r.push(`slutty klan robe`);
						break;
					case "a police uniform":
						r.push(`police uniform`);
						break;
					case "a nice pony outfit":
						r.push(`nice pony outfit`);
						break;
					case "a hanbok":
						r.push(`hanbok`);
						break;
					case "a gothic lolita dress":
						r.push(`gothic lolita dress`);
						break;
					case "a slutty maid outfit":
						r.push(`slutty maid outfit`);
						break;
					case "a slutty nurse outfit":
						r.push(`slutty nurse outfit`);
						break;
					case "a schoolgirl outfit":
						r.push(`schoolgirl outfit`);
						break;
					case "a cheerleader outfit":
						r.push(`cheerleader outfit`);
						break;
					case "a slutty qipao":
						r.push(`slutty qipao`);
						break;
					case "a chattel habit":
						r.push(`chattel habit`);
						break;
					case "a toga":
						r.push(`toga`);
						break;
					case "a huipil":
						r.push(`huipil`);
						break;
					case "a fallen nuns habit":
						r.push(`fallen nun's habit`);
						break;
					case "a succubus outfit":
						r.push(`succubus outfit`);
						break;
					case "a klan robe":
						r.push(`klan robe`);
						break;
					case "cutoffs and a t-shirt":
						r.push(`cutoffs and t-shirt`);
						break;
					case "a mini dress":
						r.push(`mini dress`);
						break;
					case "a military uniform":
						r.push(`military uniform`);
						break;
					case "a schutzstaffel uniform":
						r.push(`schutzstaffel uniform`);
						break;
					case "a slutty schutzstaffel uniform":
						r.push(`slutty schutzstaffel uniform`);
						break;
					case "a red army uniform":
						r.push(`red army uniform`);
						break;
					case "a confederate army uniform":
						r.push(`confederate army uniform`);
						break;
					case "a long qipao":
						r.push(`long qipao`);
						break;
					case "battlearmor":
						r.push(`battlearmor`);
						break;
					case "Imperial Plate":
						r.push(`imperial armor`);
						break;
					case "a mounty outfit":
						r.push(`mounty uniform`);
						break;
					case "a dirndl":
						r.push(`dirndl`);
						break;
					case "lederhosen":
						r.push(`lederhosen`);
						break;
					case "a biyelgee costume":
						r.push(`biyelgee costume`);
						break;
					case "an apron":
						r.push(`apron`);
						break;
					case "a string bikini":
						r.push(`string bikini`);
						break;
					case "a nipple bikini":
						r.push(`bikini`);
						break;
					case "a frilly bikini":
						r.push(`frilly bikini`);
						break;
					case "a scalemail bikini":
						r.push(`scalemail bikini`);
						break;
					case "a kimono":
						r.push(`kimono`);
						break;
					case "a slave gown":
						r.push(`slave gown`);
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						r.push(`abaya`);
						break;
					case "a halter top dress":
						r.push(`halter top dress`);
						break;
					case "a ball gown":
						r.push(`ball gown`);
						break;
					case "an evening dress":
						r.push(`evening dress`);
						break;
					case "a maternity dress":
						r.push(`maternity dress`);
						break;
					case "a slutty outfit":
						r.push(`slutty outfit`);
						break;
					case "a nice maid outfit":
						r.push(`nice maid outfit`);
						break;
					case "a leotard":
						r.push(`leotard`);
						break;
					case "a hijab and blouse":
						r.push(`skirt`);
						break;
					case "a burqa":
						r.push(`burqa`);
						break;
					case "a burkini":
						r.push(`burkini`);
						break;
					case "a monokini":
						r.push(`monokini`);
						break;
					case "a cybersuit":
						r.push(`cybersuit`);
						break;
					case "a tight Imperial bodysuit":
						r.push(`bodysuit`);
						break;
					case "a comfortable bodysuit":
						r.push(`comfortable bodysuit`);
						break;
					case "a bunny outfit":
						r.push(`bunny outfit`);
						break;
					case "a nice nurse outfit":
						r.push(`nice nurse outfit`);
						break;
					case "a latex catsuit":
						r.push(`latex catsuit`);
						break;
					case "stretch pants and a crop-top":
						r.push(`stretch pants`);
						break;
					case "spats and a tank top":
						r.push(`spats`);
						break;
					case "a tube top and thong":
					case "a thong":
					case "a t-shirt and thong":
					case "a bimbo outfit":
						r.push(`thong`);
						break;
					case "a button-up shirt and panties":
						r.push(`panties`);
						break;
					case "a bra":
						r.push(`bra`);
						break;
					case "a button-up shirt":
						r.push(`button-up shirt`);
						break;
					case "a sweater":
						r.push(`sweater`);
						break;
					case "a tank-top":
						r.push(`tank-top`);
						break;
					case "a tube top":
						r.push(`tube top`);
						break;
					case "a one-piece swimsuit":
						r.push(`swimsuit`);
						break;
					case "a striped bra":
						r.push(`bra`);
						break;
					case "a skimpy loincloth":
						r.push(`loincloth`);
						break;
					case "a sports bra":
						r.push(`sports bra`);
						break;
					case "a t-shirt":
						r.push(`t-shirt`);
						break;
					case "an oversized t-shirt and boyshorts":
						r.push(`boy shorts`);
						break;
					case "an oversized t-shirt":
						r.push(`t-shirt`);
						break;
					case "a t-shirt and jeans":
						r.push(`blue jeans`);
						break;
					case "boyshorts":
						r.push(`boy shorts`);
						break;
					case "cutoffs":
						r.push(`jean shorts`);
						break;
					case "leather pants and pasties":
					case "leather pants":
					case "leather pants and a tube top":
					case "a leather outfit":
					case "a cardigan":
						r.push(`leather pants`);
						break;
					case "panties":
					case "a t-shirt and panties":
					case "panties and pasties":
					case "striped underwear":
					case "a tank-top and panties":
					case "a sweater and panties":
						r.push(`panties`);
						break;
					case "sport shorts and a t-shirt":
					case "sport shorts and a sports bra":
					case "sport shorts":
						r.push(`shorts`);
						break;
					case "jeans":
						r.push(`blue jeans`);
						break;
					case "a sweater and cutoffs":
						r.push(`jean shorts`);
						break;
					case "a Santa dress":
						r.push(`Santa dress`);
						break;
					case "a courtesan dress":
						r.push(`courtesan dress`);
						break;
					case "a superhero outfit":
						r.push(`superhero suit`);
						break;
					case "a streetwear outfit":
						r.push(`rebellious outfit`);
						break;
					case "a country outfit":
						r.push(`short skirt`);
						break;
					case "a turtleneck and miniskirt":
						r.push(`miniskirt`);
						break;
					case "a red priestess outfit":
						r.push(`priestess outfit`);
						break;
					case "an eastern european outfit":
						r.push(`eastern european outfit`);
						break;
					case "a samba outfit":
						r.push(`samba outfit`);
						break;
					case "a tribal outfit":
						r.push(`tribal outfit`);
						break;
					case "a tropical outfit":
						r.push(`tropical outfit`);
						break;
					case "a valkyrie outfit":
						r.push(`valkyrie outfit`);
						break;
					case "a baroque dress":
						r.push(`baroque dress`);
						break;
					case "a cocktail dress":
						r.push(`cocktail dress`);
						break;
					case "an ice queen outfit":
						r.push(`ice queen outfit`);
						break;
					case "a magical girl costume":
						r.push(`magical girl costume`);
						break;
					case "a slutty magical girl costume":
						r.push(`slutty magical girl costume`);
						break;
					case "a sundress":
						r.push(`sundress`);
						break;
					case "a wedding dress":
						r.push(`wedding dress`);
						break;
					case "an armored dress":
						r.push(`armored dress`);
						break;
					case "a coat and corset":
						r.push(`coat and corset`);
						break;
					case "a babydoll":
						r.push(`babydoll lingerie`);
						break;
					case "slave rags":
						r.push(`rags`);
						break;
					default:
						r.push(slave.clothes);
				}
				r.push(`as instinct takes hold compelling ${him} to begin pushing. ${He} 不在意有谁在看 ${his} naked`);
				if (slave.mpreg === 1) {
					r.push(`rear`);
				} else {
					r.push(`crotch`);
				}
				r.push(`as`);
				if (slave.broodmother > 0) {
					if (slave.counter.birthsTotal === 0) {
						r.push(`${his} first`);
					} else {
						r.push(`this week's`);
					}
					r.push(`baby`);
				} else {
					r.push(his);
					if (slave.pregType > 1) {
						r.push(`first`);
					}
					r.push(`baby`);
				}
				r.push(`begins to crown.`);
			} else {
				r.push(`${He} hastily removes ${his}`);
				switch (slave.clothes) {
					case "a slutty pony outfit":
						r.push(`slutty pony outfit`);
						break;
					case "a slutty klan robe":
						r.push(`slutty klan robe`);
						break;
					case "a police uniform":
						r.push(`police uniform`);
						break;
					case "a nice pony outfit":
						r.push(`nice pony outfit`);
						break;
					case "a hanbok":
						r.push(`hanbok`);
						break;
					case "a gothic lolita dress":
						r.push(`gothic lolita dress`);
						break;
					case "a slutty maid outfit":
						r.push(`slutty maid outfit`);
						break;
					case "a slutty nurse outfit":
						r.push(`slutty nurse outfit`);
						break;
					case "a schoolgirl outfit":
						r.push(`schoolgirl outfit`);
						break;
					case "a cheerleader outfit":
						r.push(`cheerleader outfit`);
						break;
					case "a slutty qipao":
						r.push(`slutty qipao`);
						break;
					case "a chattel habit":
						r.push(`chattel habit`);
						break;
					case "a toga":
						r.push(`toga`);
						break;
					case "a huipil":
						r.push(`huipil`);
						break;
					case "a fallen nuns habit":
						r.push(`fallen nun's habit`);
						break;
					case "a succubus outfit":
						r.push(`succubus outfit`);
						break;
					case "a klan robe":
						r.push(`klan robe`);
						break;
					case "cutoffs and a t-shirt":
						r.push(`cutoffs and t-shirt`);
						break;
					case "a mini dress":
						r.push(`mini dress`);
						break;
					case "a military uniform":
						r.push(`military uniform`);
						break;
					case "a schutzstaffel uniform":
						r.push(`schutzstaffel uniform`);
						break;
					case "a slutty schutzstaffel uniform":
						r.push(`slutty schutzstaffel uniform`);
						break;
					case "a red army uniform":
						r.push(`red army uniform`);
						break;
					case "a confederate army uniform":
						r.push(`confederate army uniform`);
						break;
					case "a long qipao":
						r.push(`long qipao`);
						break;
					case "battlearmor":
						r.push(`battlearmor`);
						break;
					case "Imperial Plate":
						r.push(`imperial armor	`);
						break;
					case "a mounty outfit":
						r.push(`mounty uniform`);
						break;
					case "a dirndl":
						r.push(`dirndl`);
						break;
					case "lederhosen":
						r.push(`lederhosen`);
						break;
					case "a biyelgee costume":
						r.push(`biyelgee costume`);
						break;
					case "an apron":
						r.push(`apron`);
						break;
					case "a string bikini":
						r.push(`string bikini`);
						break;
					case "a nipple bikini":
						r.push(`bikini`);
						break;
					case "a frilly bikini":
						r.push(`frilly bikini`);
						break;
					case "a scalemail bikini":
						r.push(`scalemail bikini`);
						break;
					case "a kimono":
						r.push(`kimono`);
						break;
					case "a slave gown":
						r.push(`slave gown`);
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						r.push(`abaya`);
						break;
					case "a halter top dress":
						r.push(`halter top dress`);
						break;
					case "a ball gown":
						r.push(`ball gown`);
						break;
					case "an evening dress":
						r.push(`evening dress`);
						break;
					case "a maternity dress":
						r.push(`maternity dress`);
						break;
					case "a slutty outfit":
						r.push(`slutty outfit`);
						break;
					case "a nice maid outfit":
						r.push(`nice maid outfit`);
						break;
					case "a leotard":
						r.push(`leotard`);
						break;
					case "a hijab and blouse":
						r.push(`skirt`);
						break;
					case "a burqa":
						r.push(`burqa`);
						break;
					case "a burkini":
						r.push(`burkini`);
						break;
					case "a monokini":
						r.push(`monokini`);
						break;
					case "a cybersuit":
						r.push(`cybersuit`);
						break;
					case "a tight Imperial bodysuit":
						r.push(`bodysuit`);
						break;
					case "a comfortable bodysuit":
						r.push(`comfortable bodysuit`);
						break;
					case "a bunny outfit":
						r.push(`bunny outfit`);
						break;
					case "a nice nurse outfit":
						r.push(`nice nurse outfit`);
						break;
					case "a latex catsuit":
						r.push(`latex catsuit`);
						break;
					case "stretch pants and a crop-top":
						r.push(`stretch pants`);
						break;
					case "spats and a tank top":
						r.push(`spats`);
						break;
					case "a tube top and thong":
						r.push(`thong`);
						break;
					case "a button-up shirt and panties":
						r.push(`panties`);
						break;
					case "a bra":
						r.push(`bra`);
						break;
					case "a button-up shirt":
						r.push(`button-up shirt`);
						break;
					case "a sweater":
						r.push(`sweater`);
						break;
					case "a tank-top":
						r.push(`tank-top`);
						break;
					case "a thong":
						r.push(`thong`);
						break;
					case "a tube top":
						r.push(`tube top`);
						break;
					case "a one-piece swimsuit":
						r.push(`swimsuit`);
						break;
					case "a striped bra":
						r.push(`bra`);
						break;
					case "a skimpy loincloth":
						r.push(`loincloth`);
						break;
					case "a sports bra":
						r.push(`sports bra`);
						break;
					case "a sweater and panties":
						r.push(`panties`);
						break;
					case "a t-shirt":
						r.push(`t-shirt`);
						break;
					case "a tank-top and panties":
						r.push(`panties`);
						break;
					case "a t-shirt and thong":
						r.push(`thong`);
						break;
					case "an oversized t-shirt and boyshorts":
						r.push(`boy shorts`);
						break;
					case "an oversized t-shirt":
						r.push(`t-shirt`);
						break;
					case "a t-shirt and jeans":
						r.push(`blue jeans`);
						break;
					case "boyshorts":
						r.push(`boy shorts`);
						break;
					case "cutoffs":
						r.push(`jean shorts`);
						break;
					case "leather pants and pasties":
					case "leather pants":
					case "leather pants and a tube top":
					case "a leather outfit":
					case "a cardigan":
						r.push(`leather pants`);
						break;
					case "panties":
						r.push(`panties`);
						break;
					case "sport shorts and a t-shirt":
						r.push(`shorts`);
						break;
					case "a t-shirt and panties":
						r.push(`panties`);
						break;
					case "panties and pasties":
						r.push(`panties`);
						break;
					case "striped underwear":
						r.push(`panties`);
						break;
					case "sport shorts and a sports bra":
						r.push(`shorts`);
						break;
					case "jeans":
						r.push(`blue jeans`);
						break;
					case "a sweater and cutoffs":
						r.push(`jean shorts`);
						break;
					case "sport shorts":
						r.push(`shorts`);
						break;
					case "a Santa dress":
						r.push(`Santa dress`);
						break;
					case "a courtesan dress":
						r.push(`courtesan dress`);
						break;
					case "a bimbo outfit":
						r.push(`thong`);
						break;
					case "a superhero outfit":
						r.push(`superhero suit`);
						break;
					case "a streetwear outfit":
						r.push(`rebellious outfit`);
						break;
					case "a country outfit":
						r.push(`short skirt`);
						break;
					case "a turtleneck and miniskirt":
						r.push(`miniskirt`);
						break;
					case "a red priestess outfit":
						r.push(`priestess outfit`);
						break;
					case "an eastern european outfit":
						r.push(`eastern european outfit`);
						break;
					case "a samba outfit":
						r.push(`samba outfit`);
						break;
					case "a tribal outfit":
						r.push(`tribal outfit`);
						break;
					case "a tropical outfit":
						r.push(`tropical outfit`);
						break;
					case "a valkyrie outfit":
						r.push(`valkyrie outfit`);
						break;
					case "a baroque dress":
						r.push(`baroque dress`);
						break;
					case "a cocktail dress":
						r.push(`cocktail dress`);
						break;
					case "an ice queen outfit":
						r.push(`ice queen outfit`);
						break;
					case "a magical girl costume":
						r.push(`magical girl costume`);
						break;
					case "a slutty magical girl costume":
						r.push(`slutty magical girl costume`);
						break;
					case "a sundress":
						r.push(`sundress`);
						break;
					case "a wedding dress":
						r.push(`wedding dress`);
						break;
					case "an armored dress":
						r.push(`armored dress`);
						break;
					case "a coat and corset":
						r.push(`coat and corset`);
						break;
					case "a babydoll":
						r.push(`babydoll lingerie`);
						break;
					case "slave rags":
						r.push(`rags`);
						break;
					default:
						r.push(slave.clothes);
				}
				r.push(`然后迅速把它扔到一旁。 ${he} spreads ${his} legs and begins pushing out`);
				if (slave.broodmother > 0) {
					if (slave.counter.birthsTotal === 0) {
						r.push(`${his} first`);
					} else {
						r.push(`this week's`);
					}
					r.push(`baby${UH}.`);
				} else {
					r.push(`${his} ${babies}${UH}.`);
				}
				r.push(`${He} can't hide what's happening between ${his} legs,`);
				if (slave.fetish === "humiliation") {
					r.push(`but that only makes it more exciting.`);
				} else {
					r.push(`so ${he} bears with it.`);
				}
			}
		}
		App.Events.addParagraph(el, r);
		return el;
	}
};

/**
 * Sends newborns to incubator or nursery
 * @param {FC.SlaveState} mom
 * @param {App.Entity.Fetus[]} babiesBeingBorn ovum objects
 * @param {boolean} sendAll
 * @returns {App.Entity.Fetus[]} remaining ova
 */
globalThis.sendNewbornsToFacility = function(mom, babiesBeingBorn, sendAll) {
	const remainingBabies = [];
	for (const ovum of babiesBeingBorn) {
		if ((ovum.reserve === "incubator" || sendAll) && tankSlaveCount() < V.incubator.capacity) {
			if (ovum.noticeData.child !== undefined) {
				// tank settings are supposed to be applied at birth, but ovum.noticeData.child is created at conception
				// the code block below re-applies it at birth
				/** @type {object} */
				const incubatorSetting = ("tankSetting" in ovum) ? ovum.tankSetting : (ovum.noticeData.child.genes === "XX" ? V.incubator.femaleSetting : V.incubator.maleSetting);
				if (incubatorSetting.imprint === "terror") {
					ovum.noticeData.child.origin = "$He在一个老旧的培育槽中从出生起就被调教成盲目的恐惧状态。";
					ovum.noticeData.child.tankBaby = 2;
				} else if (incubatorSetting.imprint === "trust") {
					ovum.noticeData.child.origin = "$He在一个老旧的培育槽中从出生起就被训练得盲目信任、顺从。";
					ovum.noticeData.child.tankBaby = 1;
				} else {
					ovum.noticeData.child.origin = "$His的大脑除了最基本的功能外一片空白。";
					applyMindbroken(ovum.noticeData.child, ovum.noticeData.child.intelligence);
					ovum.noticeData.child.tankBaby = 3;
				}

				App.Facilities.Incubator.newChild(ovum.noticeData.child, incubatorSetting);
			} else {
				App.Facilities.Incubator.newChild(generateChild(mom, ovum, true), "tankSetting" in ovum ? ovum.tankSetting : null);
			}
		} else if ((ovum.reserve === "nursery" || sendAll) && infantCount() < V.nurseryCribs) {
			App.Facilities.Nursery.newChild(generateChild(mom, ovum));
		} else {
			remainingBabies.push(ovum);
		}
	}
	return remainingBabies;
};
