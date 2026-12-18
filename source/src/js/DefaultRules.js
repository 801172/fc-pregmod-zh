/**
 * @typedef {object} DefaultRulesOptions
 * @property {boolean} [aiPromptsOnly=false]
 */

/**
 * this code applies RA rules onto slaves
 * @param {FC.SlaveState} slave
 * @param {DefaultRulesOptions} [options]
 * @returns {string}
 */
globalThis.DefaultRules = function(slave, options) {
	options = sanitizeOptions(options, {
		aiPromptsOnly: false
	});

	if (slave.useRulesAssistant === 0) {
		return ""; // exempted
	}

	let r = "";
	const slaveReadOnly = createReadonlyProxy(slave);
	const {rule, ruleIds, sourceRecord} = runWithReadonlyProxy(() => ProcessSlaveRules(slaveReadOnly));
	slave.currentRules = ruleIds;

	const pronouns = getPronouns(slave);
	const {he, him, his} = pronouns;

	if (ruleIds.length !== 0 && !options?.aiPromptsOnly) {
		AssignJobToSlave(slave, rule);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);
		if (slave.fuckdoll === 0) {
			ProcessCustomOutfits(slave, rule)
			ProcessClothing(slave, rule, facilityControlledAspects);
			ProcessCollar(slave, rule, facilityControlledAspects);
			ProcessMask(slave, rule, facilityControlledAspects);
			ProcessGag(slave, rule, facilityControlledAspects);
			ProcessEyewear(slave, rule);
			ProcessEarwear(slave, rule);
			ProcessDildos(slave, rule, facilityControlledAspects);
			ProcessDickAccessories(slave, rule, facilityControlledAspects);
			ProcessAnalAccessories(slave, rule, facilityControlledAspects);
			ProcessChastity(slave, rule, facilityControlledAspects);
			ProcessShoes(slave, rule);
			ProcessBellyAccessories(slave, rule);
			ProcessArmAccessory(slave, rule);
			ProcessLegAccessory(slave, rule);
		}
		ProcessPit(slave, rule);
		ProcessBellyImplant(slave, rule);
		if (isFertile(slave, true) || slave.pregWeek < 0) {
			ProcessContraceptives(slave, rule, facilityControlledAspects);
		}
		if (slave.preg > 0 && slave.pregKnown === 1 && slave.broodmother === 0) {
			ProcessAbortions(slave, rule);
		}
		ProcessDrugs(slave, rule, facilityControlledAspects);
		ProcessEnema(slave, rule);
		ProcessDiet(slave, rule, facilityControlledAspects);
		ProcessCuratives(slave, rule, facilityControlledAspects);
		ProcessAphrodisiacs(slave, rule, facilityControlledAspects);
		ProcessPenisHormones(slave, rule, facilityControlledAspects);
		ProcessFemaleHormones(slave, rule, facilityControlledAspects);
		ProcessSexlessHormones(slave, rule, facilityControlledAspects);
		ProcessPregnancyDrugs(slave, rule);
		if (slave.fuckdoll === 0) {
			ProcessLivingStandard(slave, rule, facilityControlledAspects);
			ProcessRest(slave, rule, facilityControlledAspects);
			ProcessSpeech(slave, rule);
			ProcessRelationship(slave, rule);
			ProcessRelease(slave, rule);
			ProcessLactation(slave, rule, facilityControlledAspects);
			if (!canWalk(slave) && canMove(slave)) {
				ProcessMobility(slave, rule);
			}
			ProcessPunishment(slave, rule);
			ProcessReward(slave, rule);
		}
		ProcessToyHole(slave, rule);
		ProcessDietCum(slave, rule);
		ProcessDietMilk(slave, rule);
		if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
			ProcessSolidFood(slave, rule);
		}
		ProcessTeeth(slave, rule);
		ProcessStyle(slave, rule);
		ProcessPiercings(slave, rule);
		ProcessSmartPiercings(slave, rule);
		ProcessTattoos(slave, rule);
		ProcessBrands(slave, rule);
		ProcessPornFeedEnabled(slave, rule);
		ProcessPorn(slave, rule);
		ProcessLabel(slave, rule);
		ProcessReminder(slave, rule);
		ProcessOther(slave, rule);
	}

	// AI prompts might still have to be removed if no rules apply
	if (V.imageChoice === 6) {
		ProcessPrompts(slave, rule);
	}

	return r;


	/**
	 * @param {FC.SlaveState} slave
	 * @returns {{ruleIds: string[], rule: FC.RA.RuleSetters, sourceRecord: object}}
	 */
	function ProcessSlaveRules(slave) {
		// merge all rules applying on a slave into one big rule
		/** @type {FC.RA.Rule[]} */
		const rules = V.defaultRules.filter((rule) => ruleAppliesP(rule, slave));
		const ruleIds = [];
		/**
		 * @type {Array<[FC.RA.RuleSetters, string]>}
		 */
		const assignments = [];
		for (const rule of rules) {
			ruleIds.push(rule.ID);
			assignments.push([ProcessAssignments(slave, Object.assign({}, rule.set)), rule.name]);
		}
		const [combinedRule, sourceRecord] = mergeRules(assignments);
		return {ruleIds, rule: combinedRule, sourceRecord};
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @returns {FC.RA.RuleSetters}
	 */
	function ProcessAssignments(slave, rule) {
		// Before merging rules, we process assignments for each rule separately, so we can remove slaves from
		// facilities when they no longer qualify, even if the final "winning" rule assigns them elsewhere.
		// We also ignore inapplicable assignments for the current slave, so we only merge assignments that are valid.
		if (rule.setAssignment === null) {
			delete rule.setAssignment;
			return rule;
		}

		// RA uses "@prevAssignment" to indicate that the player wants the slave to return to their previous Assignment
		// @ts-ignore - this comparison is intentional
		if (rule.setAssignment === "@prevAssignment"){
			// In these cases we can'不会自动重新分配奴隶，要么是因为我们't know which arcology the slave came from(AGENT jobs)
			// or because the slave doesn't have a job to return to.
			// We set the slaves assignment to REST since that is probably closer to what the player wanted
			// rather than leaving the slave in their current assignment
			if ([Job.AGENT, Job.AGENTPARTNER].includes(V.assignmentRecords[slave.ID]) || V.assignmentRecords[slave.ID] === undefined){
				rule.setAssignment = Job.REST;
			} else {
				rule.setAssignment = V.assignmentRecords[slave.ID];
			}
		}


		const job = App.Utils.jobForAssignment(rule.setAssignment);
		if (job === undefined) {
			r += `<span class="red">No job for assignment '${rule.setAssignment}'.</span>`;
			return rule;
		}
		const removeAssignment = () => {
			if (job.facility !== App.Entity.facilities.penthouse) {
				RAFacilityRemove(slave, rule); // before deleting rule.setAssignment
			}
			delete rule.setAssignment;
		};
		switch (rule.setAssignment) {
			case Job.REST:
			case Job.FUCKTOY:
				// slaves always qualify for this assignment
				break;
			default:
				if (job.checkRequirements(slave).length !== 0) {
					// no message to prevent spam
					removeAssignment();
				} else if (job instanceof App.Entity.Facilities.ManagingJob && job.facility.manager.employeesIDs().size !== 0 && slave.assignment !== rule.setAssignment) {
					r += "<br>" + getAssignmentDescription({
						rule, slave, assignmentResult: "unable", append: " because the position was already occupied"
					});
					removeAssignment();
				} else if (!(job instanceof App.Entity.Facilities.ManagingJob) && !job.facility.hasFreeSpace && slave.assignment !== rule.setAssignment) {
					r += "<br>" + getAssignmentDescription({
						rule, slave, assignmentResult: "unable", append: " because it was full"
					});
					removeAssignment();
				}
				break;
		}
		return rule;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function AssignJobToSlave(slave, rule) {
		// place slave on assignment defined by the rule
		if (rule.setAssignment !== undefined && rule.setAssignment !== null) {
			if (((rule.setAssignment === Job.CHOICE && !slave.choosesOwnAssignment) || rule.setAssignment !== slave.assignment)) {
				message(getAssignmentDescription(
					{rule, slave, assignmentResult: "success"}), sourceRecord.setAssignment);
				assignJob(slave, rule.setAssignment);
			}
		}
	}

	/**
	 * @param {object} params
	 * @param {FC.RA.RuleSetters} params.rule
	 * @param {FC.SlaveState} params.slave
	 * @param {"success"|"unable"} params.assignmentResult
	 * @param {string} [params.append]
	 * @returns {string}
	 */
	function getAssignmentDescription({rule, slave, assignmentResult, append = null}) {
		const assignment = rule.setAssignment === Job.CHOICE ? {
			work: `select ${pronouns.his} own assignments`,
			success: "is allowed",
			unable: "could not be allowed"
		} : {
			work: App.Utils.jobForAssignment(rule.setAssignment).assignment,
			success: "has been automatically assigned",
			unable: "could not be assigned"
		};

		const hasBeenAssigned = assignment[assignmentResult];
		return `${slave.slaveName} ${hasBeenAssigned} to ${assignment.work}${append || ''}.`;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessCustomOutfits(slave, rule) {
		// apply custom outfit to slave
		if ((rule.customOutfit !== undefined) && (rule.customOutfit !== null)) {
			if (slave.customOutfit !== rule.customOutfit) {
				slave.customOutfit = rule.customOutfit;
				message(`${slave.slaveName} is now wearing [${slave.customOutfit}].`, sourceRecord.customOutfit);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessClothing(slave, rule, facilityControlledAspects) {
		// apply clothes to slave
		if ((rule.clothes !== undefined) && (rule.clothes !== null) && (!rule.choosesOwnClothes)) {
			if (slave.clothes !== rule.clothes && !facilityControlledAspects.has(FacilityControlledAspect.CLOTHES)) {
				slave.clothes = rule.clothes;
				slave.choosesOwnClothes = 0;
				message(`${slave.slaveName} is now wearing ${slave.clothes}.`, sourceRecord.clothes);
			}
		}
		if ((rule.choosesOwnClothes !== undefined) && (rule.choosesOwnClothes !== null)) {
			if (slave.choosesOwnClothes !== rule.choosesOwnClothes && !facilityControlledAspects.has(FacilityControlledAspect.CLOTHES)) {
				slave.choosesOwnClothes = rule.choosesOwnClothes;
				if (slave.choosesOwnClothes) {
					message(`${slave.slaveName} is now allowed to choose ${his} own clothes.`, sourceRecord.choosesOwnClothes);
				} else {
					message(`${slave.slaveName} is now forbidden from choosing ${his} own clothes.`, sourceRecord.choosesOwnClothes);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessCollar(slave, rule, facilityControlledAspects) {
		// apply collar to slave
		if ((rule.collar !== undefined) && (rule.collar !== null)) {
			if (slave.collar !== rule.collar && !facilityControlledAspects.has(FacilityControlledAspect.COLLAR)) {
				let m = "";
				if (rule.collar === "preg biometrics" && slave.preg <= -1 && slave.ovaries === 0 && slave.mpreg === 0) {
					slave.collar = "none";
					m = `${slave.slaveName} cannot utilize preg biometrics. `;
				} else {
					slave.collar = rule.collar;
				}
				if (slave.collar === "none") {
					message(`${m}${slave.slaveName} has been given no collar.`, sourceRecord.collar);
				} else if (slave.collar === "pretty jewelry") {
					message(`${m}${slave.slaveName} has been given ${slave.collar}.`, sourceRecord.collar);
				} else if ((["bell collar", "bowtie", "neck corset", "neck tie"].includes(slave.collar))) {
					message(`${m}${slave.slaveName} has been given a ${slave.collar}.`, sourceRecord.collar);
				} else {
					message(`${m}${slave.slaveName} has been given a ${slave.collar} collar.`, sourceRecord.collar);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessMask(slave, rule, facilityControlledAspects) {
		// apply faceAccessory to slave
		if ((rule.faceAccessory !== undefined) && (rule.faceAccessory !== null)) {
			if (slave.faceAccessory !== rule.faceAccessory && !facilityControlledAspects.has(FacilityControlledAspect.FACE_ACCESSORY)) {
				slave.faceAccessory = rule.faceAccessory;
				if (slave.faceAccessory === "none") {
					message(`${slave.slaveName} has had their mask removed.`, sourceRecord.faceAccessory);
				} else {
					message(`${slave.slaveName} has been given a ${slave.faceAccessory}.`, sourceRecord.faceAccessory);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessGag(slave, rule, facilityControlledAspects) {
		// apply mouthAccessory to slave
		if ((rule.mouthAccessory !== undefined) && (rule.mouthAccessory !== null)) {
			if (slave.mouthAccessory !== rule.mouthAccessory && !facilityControlledAspects.has(FacilityControlledAspect.MOUTH_ACCESSORY)) {
				let m = "";
				if (rule.mouthAccessory === "massive dildo gag" && slave.skill.oral <= 50) {
					slave.mouthAccessory = "dildo gag";
					m = `${slave.slaveName} lacks the oral skill to successfully keep the massive dildo gag in ${his} throat and instead `;
				} else {
					slave.mouthAccessory = rule.mouthAccessory;
				}
				if (slave.mouthAccessory === "none") {
					message(`${m}${slave.slaveName} has been given no gag.`, sourceRecord.mouthAccessory);
				} else {
					message(`${m}${slave.slaveName} has been given a ${slave.mouthAccessory}.`, sourceRecord.mouthAccessory);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessEyewear(slave, rule) {
		// apply glasses, contacts to slave
		if ((rule.eyewear !== undefined) && (rule.eyewear !== null)) {
			switch (rule.eyewear) {
				case "correct with glasses":
					if (anyVisionEquals(slave, 1)) {
						if (slave.eyewear !== "corrective glasses") {
							slave.eyewear = "corrective glasses";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 已获配矫正眼镜。`, sourceRecord.eyewear);
						}
					} else {
						if (slave.eyewear !== "none") {
							slave.eyewear = "none";
							message(`${slave.slaveName}'s eyewear has been removed.`, sourceRecord.eyewear);
						}
					}
					break;

				case "correct with contacts":
					if (anyVisionEquals(slave, 1)) {
						if (slave.eyewear !== "corrective contacts") {
							slave.eyewear = "corrective contacts";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 被配发了矫正隐形眼镜。`, sourceRecord.eyewear);
						}
					} else {
						if (slave.eyewear !== "none") {
							slave.eyewear = "none";
							message(`${slave.slaveName}'s eyewear has been removed.`, sourceRecord.eyewear);
						}
					}
					break;

				case "blur with glasses":
					if (anyVisionEquals(slave, 2)) {
						if (slave.eyewear !== "blurring glasses") {
							slave.eyewear = "blurring glasses";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 被配发了模糊眼镜。`, sourceRecord.eyewear);
						}
					} else {
						if (slave.eyewear !== "none") {
							slave.eyewear = "none";
							message(`${slave.slaveName}'s eyewear has been removed.`, sourceRecord.eyewear);
						}
					}
					break;

				case "blur with contacts":
					if (anyVisionEquals(slave, 2)) {
						if (slave.eyewear !== "blurring contacts") {
							slave.eyewear = "blurring contacts";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 被配发了模糊隐形眼镜。`, sourceRecord.eyewear);
						}
					} else {
						if (slave.eyewear !== "none") {
							slave.eyewear = "none";
							message(`${slave.slaveName}'s eyewear has been removed.`, sourceRecord.eyewear);
						}
					}
					break;

				case "universal glasses":
					if (anyVisionEquals(slave, 1)) {
						if (slave.eyewear !== "corrective glasses") {
							slave.eyewear = "corrective glasses";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 已获配矫正眼镜。`, sourceRecord.eyewear);
						}
					} else {
						if (slave.eyewear !== "glasses") {
							slave.eyewear = "glasses";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 被配发了装饰眼镜。`, sourceRecord.eyewear);
						}
					}
					break;

				default:
					if (slave.eyewear !== "none") {
						slave.eyewear = "none";
						message(`${slave.slaveName}'s eyewear has been removed.`, sourceRecord.eyewear);
					}
					break;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessEarwear(slave, rule) {
		// apply earplugs to slave
		if ((rule.earwear !== undefined) && (rule.earwear !== null)) {
			switch (rule.earwear) {
				case "correct with hearing aids":
					if (slave.hears === -1 && slave.earShape !== "none") {
						if (slave.earwear !== "hearing aids") {
							slave.earwear = "hearing aids";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 被配发了助听器。`, sourceRecord.earwear);
						}
					} else if (slave.earShape === "none") {
						if (slave.earwear === "hearing aids") {
							slave.earwear = "none";
						}
						// TODO:@franklygeorge handing of slave.earT as a valid hearing aid target here and in all other places that handle hearing aids
						message(`${slave.slaveName} cannot use hearing aids, as they have no ears.`, sourceRecord.earwear);
					} else {
						if (slave.earwear !== "none") {
							slave.earwear = "none";
							message(`${slave.slaveName}'s earwear has been removed.`, sourceRecord.earwear);
						}
					}
					break;

				case "muffle with ear plugs":
					if (slave.hears > -1) {
						if (slave.earwear !== "muffling ear plugs") {
							slave.earwear = "muffling ear plugs";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 已被给予隔音耳塞。`, sourceRecord.earwear);
						}
					} else {
						if (slave.earwear !== "none") {
							slave.earwear = "none";
							message(`${slave.slaveName}'s earwear has been removed.`, sourceRecord.earwear);
						}
					}
					break;

				case "deafen with ear plugs":
					if (slave.hears > -2) {
						if (slave.earwear !== "deafening ear plugs") {
							slave.earwear = "deafening ear plugs";
							cashX(forceNeg(V.modCost), "slaveMod", slave);
							message(`${slave.slaveName} 已被戴上震耳欲聋的耳塞。`, sourceRecord.earwear);
						}
					} else {
						if (slave.earwear !== "none") {
							slave.earwear = "none";
							message(`${slave.slaveName}'s earwear has been removed.`, sourceRecord.earwear);
						}
					}
					break;

				default:
					if (slave.earwear !== "none") {
						slave.earwear = "none";
						message(`${slave.slaveName}'s earwear has been removed.`, sourceRecord.earwear);
					}
					break;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessDildos(slave, rule, facilityControlledAspects) {
		// apply vaginal dildos to slave
		if (slave.vagina === 0) {
			ProcessVVirginDildos(slave, rule, facilityControlledAspects);
		} else if ((slave.vagina > 0) && (slave.anus === 0)) {
			ProcessAVirginDildos(slave, rule, facilityControlledAspects);
		} else if (slave.vagina > 0) {
			ProcessNonVirginDildos(slave, rule, facilityControlledAspects);
			ProcessVaginalAttachments(slave, rule, facilityControlledAspects);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessVVirginDildos(slave, rule, facilityControlledAspects) {
		// apply vaginal dildos to vaginal virgins
		if ((rule.virginAccessory !== undefined) && (rule.virginAccessory !== null)) {
			if (slave.vaginalAccessory !== rule.virginAccessory && !facilityControlledAspects.has(FacilityControlledAspect.VAGINAL_ACCESSORY)) {
				slave.vaginalAccessory = rule.virginAccessory;
				const m = `${slave.slaveName} 是处女，并被赐予了一个`;
				switch (slave.vaginalAccessory) {
					case "huge dildo":
						if (slave.vagina >= 2) {
							message(`${m} massive dildo to permanently gape ${his} cunt.`, sourceRecord.virginAccessory);
						} else {
							message(`${m} large dildo for ${his} 小穴，因为必须先把它撑开，才能容纳得下那么巨大的东西。`, sourceRecord.virginAccessory);
							slave.vaginalAccessory = "large dildo";
						}
						break;

					case "long dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对已标记的奴隶使用穿透子宫颈的假阳具，因此这名处女 ${slave.slaveName} 被给予了一根标准长度的假阳具，用于 ${his} 小穴。`, sourceRecord.virginAccessory);
							slave.vaginalAccessory = "dildo";
						}
						break;

					case "long, large dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对已标记的奴隶使用穿透子宫颈的假阳具，因此这名处女 ${slave.slaveName} 被给予了一根标准长度的大型假阳具，用于 ${his} 小穴。`, sourceRecord.virginAccessory);
							slave.vaginalAccessory = "large dildo";
						}
						break;

					case "long, huge dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对已标记的奴隶使用穿透子宫颈的假阳具，因此这名处女 ${slave.slaveName} 被给予了一根标准长度的巨型假阳具，用于 ${his} 小穴。`, sourceRecord.virginAccessory);
							slave.vaginalAccessory = "huge dildo";
						} else {
							const m = `${slave.slaveName} 是处女，并被赐予了一个`;
							if (slave.vagina >= 2) {
								message(`${m} 被给予了一根巨大且超尺寸的假阳具，以永久扩张 ${his} cunt.`, sourceRecord.virginAccessory);
							} else {
								message(`${m} long, large dildo for ${his} 小穴，因为必须先把它撑开，才能容纳得下那么巨大的东西。`, sourceRecord.virginAccessory);
								slave.vaginalAccessory = "long, large dildo";
							}
						}
						break;

					case "none":
						message(`${slave.slaveName} 是处女，并已被要求不要使用阴道配件。`, sourceRecord.virginAccessory);
						break;

					default:
						message(`${slave.slaveName} 是处女，并被赐予了一个 ${slave.vaginalAccessory} for ${his} 小穴。`, sourceRecord.virginAccessory);
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessAVirginDildos(slave, rule, facilityControlledAspects) {
		// apply vaginal dildos to anal virgins
		if ((rule.aVirginAccessory !== undefined) && (rule.aVirginAccessory !== null)) {
			if (slave.vaginalAccessory !== rule.aVirginAccessory && !facilityControlledAspects.has(FacilityControlledAspect.VAGINAL_ACCESSORY)) {
				slave.vaginalAccessory = rule.aVirginAccessory;
				const m = `${slave.slaveName} 是处女，并被赐予了一个`;
				switch (slave.vaginalAccessory) {
					case "huge dildo":
						if (slave.vagina >= 2) {
							message(`${m} massive dildo to permanently gape ${his} cunt.`, sourceRecord.aVirginAccessory);
						} else {
							message(`${m} large dildo for ${his} 小穴，因为必须先把它撑开，才能容纳得下那么巨大的东西。`, sourceRecord.aVirginAccessory);
							slave.vaginalAccessory = "large dildo";
						}
						break;

					case "long dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对已标记的奴隶使用穿透子宫颈的假阳具，因此这名处女 ${slave.slaveName} 被给予了一根标准长度的假阳具，用于 ${his} 小穴。`, sourceRecord.aVirginAccessory);
							slave.vaginalAccessory = "dildo";
						}
						break;

					case "long, large dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对已标记的奴隶使用穿透子宫颈的假阳具，因此这名处女 ${slave.slaveName} 被给予了一根标准长度的大型假阳具，用于 ${his} 小穴。`, sourceRecord.aVirginAccessory);
							slave.vaginalAccessory = "large dildo";
						}
						break;

					case "long, huge dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对已标记的奴隶使用穿透子宫颈的假阳具，因此这名处女 ${slave.slaveName} 被给予了一根标准长度的巨型假阳具，用于 ${his} 小穴。`, sourceRecord.aVirginAccessory);
							slave.vaginalAccessory = "huge dildo";
						} else {
							if (slave.vagina >= 2) {
								message(`${m} 被给予了一根巨大且超尺寸的假阳具，以永久扩张 ${his} cunt.`, sourceRecord.aVirginAccessory);
							} else {
								message(`${m} long, large dildo for ${his} 小穴，因为必须先把它撑开，才能容纳得下那么巨大的东西。`, sourceRecord.aVirginAccessory);
								slave.vaginalAccessory = "long, large dildo";
							}
						}
						break;

					case "none":
						message(`${slave.slaveName} 是处女，并已被要求不要使用阴道配件。`, sourceRecord.aVirginAccessory);
						break;

					default:
						message(`${slave.slaveName} 是处女，并被赐予了一个 ${slave.vaginalAccessory} for ${his} 小穴。`, sourceRecord.aVirginAccessory);
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessNonVirginDildos(slave, rule, facilityControlledAspects) {
		// apply vaginal dildos to non-virgins
		if ((rule.vaginalAccessory !== undefined) && (rule.vaginalAccessory !== null)) {
			if (slave.vaginalAccessory !== rule.vaginalAccessory && !facilityControlledAspects.has(FacilityControlledAspect.VAGINAL_ACCESSORY)) {
				slave.vaginalAccessory = rule.vaginalAccessory;
				switch (slave.vaginalAccessory) {
					case "huge dildo": {
						const m = `${slave.slaveName} has been given a`;
						if (slave.vagina >= 2) {
							message(`${m} massive dildo to permanently gape ${his} cunt.`, sourceRecord.vaginalAccessory);
						} else {
							message(`${m} large dildo for ${his} 小穴，因为必须先把它撑开，才能容纳得下那么巨大的东西。`, sourceRecord.vaginalAccessory);
							slave.vaginalAccessory = "large dildo";
						}
						break;
					}

					case "long dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁育规定禁止对带有标记的奴隶使用穿透宫颈的假阳具，因此 ${slave.slaveName} 被给予了一根标准长度的假阳具，用于 ${his} 小穴。`, sourceRecord.vaginalAccessory);
							slave.vaginalAccessory = "dildo";
						}
						break;

					case "long, large dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁育规定禁止对带有标记的奴隶使用穿透宫颈的假阳具，因此 ${slave.slaveName} 被给予了一根标准长度的大型假阳具，用于 ${his} 小穴。`, sourceRecord.vaginalAccessory);
							slave.vaginalAccessory = "large dildo";
						}
						break;

					case "long, huge dildo":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁育规定禁止对带有标记的奴隶使用穿透宫颈的假阳具，因此 ${slave.slaveName} 被给予了一根标准长度的巨型假阳具，用于 ${his} 小穴。`, sourceRecord.vaginalAccessory);
							slave.vaginalAccessory = "huge dildo";
						} else {
							const m = `${slave.slaveName} has been given a`;
							if (slave.vagina >= 2) {
								message(`${m} 被给予了一根巨大且超尺寸的假阳具，以永久扩张 ${his} cunt.`, sourceRecord.vaginalAccessory);
							} else {
								message(`${m} long, large dildo for ${his} 小穴，因为必须先把它撑开，才能容纳得下那么巨大的东西。`, sourceRecord.vaginalAccessory);
								slave.vaginalAccessory = "long, large dildo";
							}
						}
						break;
					case "none":
						message(`${slave.slaveName} 已被要求不要使用阴道配件。`, sourceRecord.vaginalAccessory);
						break;

					default:
						message(`${slave.slaveName} has been given a ${slave.vaginalAccessory} for ${his} 小穴。`, sourceRecord.vaginalAccessory);
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessVaginalAttachments(slave, rule, facilityControlledAspects) {
		// apply vaginal accessories to slaves
		if (slave.vaginalAccessory === "none" && slave.vaginalAttachment !== "none") {
			slave.vaginalAttachment = "none"; // clears dildo attachment when dildos are removed above
		} else if ((rule.vaginalAttachment !== undefined) && (rule.vaginalAttachment !== null)) {
			if (slave.vaginalAttachment !== rule.vaginalAttachment && !facilityControlledAspects.has(FacilityControlledAspect.VAGINAL_ATTACHMENT)) {
				slave.vaginalAttachment = rule.vaginalAttachment;
				if (slave.vaginalAccessory !== "none") {
					switch (slave.vaginalAttachment) {
						case "none":
							message(`${slave.slaveName} 已被要求不要使用用于……的配件 ${his} dildo.`, sourceRecord.vaginalAttachment);
							break;

						case "vibrator":
							message(`${slave.slaveName}'的假阳具已被替换为振动款。`, sourceRecord.vaginalAttachment);
							break;

						case "smart vibrator":
							message(`${slave.slaveName}'的假阳具已被替换为智能振动款。`, sourceRecord.vaginalAttachment);
							break;

						default:
							message(`${slave.slaveName} has been given a ${slave.vaginalAttachment}.`, sourceRecord.vaginalAttachment);
							break;
					}
				} else {
					switch (slave.vaginalAttachment) {
						case "none":
							message(`${slave.slaveName} 已被指示不得使用任何阴道配件。`, sourceRecord.vaginalAttachment);
							break;

						default:
							message(`${slave.slaveName} has been given a ${slave.vaginalAttachment}.`, sourceRecord.vaginalAttachment);
							break;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessDickAccessories(slave, rule, facilityControlledAspects) {
		// apply dick accessories to slave
		if (slave.dick > 0) {
			if (slave.anus === 0) {
				if ((rule.aVirginDickAccessory !== undefined) && (rule.aVirginDickAccessory !== null)) {
					if (slave.dickAccessory !== rule.aVirginDickAccessory && !facilityControlledAspects.has(FacilityControlledAspect.DICK_ACCESSORY)) {
						slave.dickAccessory = rule.aVirginDickAccessory;
						if (slave.dickAccessory === "none") {
							message(`${slave.slaveName} 是处女，且已被指示不得佩戴阴茎配件。`, sourceRecord.aVirginDickAccessory);
						} else {
							message(`${slave.slaveName} 是处女，并被赐予了一个 ${slave.dickAccessory} accessory for ${his} 肉棒。`, sourceRecord.aVirginDickAccessory);
						}
					}
				}
			} else {
				if ((rule.dickAccessory !== undefined) && (rule.dickAccessory !== null)) {
					if (slave.dickAccessory !== rule.dickAccessory && !facilityControlledAspects.has(FacilityControlledAspect.DICK_ACCESSORY)) {
						slave.dickAccessory = rule.dickAccessory;
						if (slave.dickAccessory === "none") {
							message(`${slave.slaveName} 已被指示不得佩戴阴茎配件。`, sourceRecord.aVirginDickAccessory);
						} else {
							message(`${slave.slaveName} has been given a ${slave.dickAccessory} accessory for ${his} 肉棒。`, sourceRecord.aVirginDickAccessory);
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessChastity(slave, rule, facilityControlledAspects) {
		// apply chastity to slave
		if (rule.chastityVagina !== undefined && rule.chastityVagina !== null) {
			if (slave.vagina > -1) {
				if (!facilityControlledAspects.has(FacilityControlledAspect.CHASTITY)) {
					const shouldHaveChastity = rule.chastityVagina === 1 || (rule.chastityVagina === 2 && slave.vagina === 0);
					if (slave.chastityVagina === 0) {
						if (shouldHaveChastity) {
							slave.chastityVagina = 1;
							message(`${slave.slaveName} 被给予了一条贞操带佩戴。`, sourceRecord.chastityVagina);
						}
					} else {
						if (!shouldHaveChastity) {
							slave.chastityVagina = 0;
							message(`${slave.slaveName}'s的阴道贞操已被移除。`, sourceRecord.chastityVagina);
						}
					}
				}
			}
		}
		if (rule.chastityPenis !== undefined && rule.chastityPenis !== null) {
			if (slave.dick > 0) {
				if (slave.chastityPenis !== rule.chastityPenis && !facilityControlledAspects.has(FacilityControlledAspect.CHASTITY_PENIS)) {
					slave.chastityPenis = rule.chastityPenis;
					if (rule.chastityPenis === 1) {
						message(`${slave.slaveName} 被给予了一个贞操笼佩戴。`, sourceRecord.chastityPenis);
					} else {
						message(`${slave.slaveName}'s的贞操笼已被移除。`, sourceRecord.chastityPenis);
					}
				}
			}
		}
		if (rule.chastityAnus !== undefined && rule.chastityAnus !== null) {
			if (!facilityControlledAspects.has(FacilityControlledAspect.CHASTITY)) {
				const shouldHaveChastity = rule.chastityAnus === 1 || (rule.chastityAnus === 2 && slave.anus === 0);
				if (slave.chastityAnus === 0) {
					if (shouldHaveChastity) {
						slave.chastityAnus = 1;
						message(`${slave.slaveName} 被给予了肛门贞操装置佩戴。`, sourceRecord.chastityAnus);
					}
				} else {
					if (!shouldHaveChastity) {
						slave.chastityAnus = 0;
						message(`${slave.slaveName}'s 的肛门贞操已被解除。`, sourceRecord.chastityAnus);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessShoes(slave, rule) {
		// apply shoes to slave
		if ((rule.shoes !== undefined) && (rule.shoes !== null) && (!rule.choosesOwnClothes)) {
			if (slave.shoes !== rule.shoes) {
				if (hasAnyLegs(slave)) {
					slave.shoes = rule.shoes;
					message(`${slave.slaveName}'s shoes have been set to ${slave.shoes}.`, sourceRecord.shoes);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessBellyAccessories(slave, rule) {
		// apply belly accessories to slave
		if ((rule.bellyAccessory !== undefined) && (rule.bellyAccessory !== null)) {
			if (slave.bellyAccessory !== rule.bellyAccessory) {
				if ((slave.belly >= 1500 || slave.weight >= 130) && App.Data.misc.fakeBellies.includes(rule.bellyAccessory)) {
					message(`${slave.slaveName}'s natural belly is too big to properly wear an empathy belly.`, sourceRecord.bellyAccessory);
					slave.bellyAccessory = "none";
				} else {
					slave.bellyAccessory = rule.bellyAccessory;
					if (slave.bellyAccessory === "none") {
						message(`${slave.slaveName} 已被要求不要佩戴躯干配饰。`, sourceRecord.bellyAccessory);
					} else {
						message(`${slave.slaveName} has been given ${slave.bellyAccessory} to wear.`, sourceRecord.bellyAccessory);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessArmAccessory(slave, rule) {
		if (rule.armAccessory !== undefined && rule.armAccessory !== null && hasAnyArms(slave) && slave.armAccessory !== rule.armAccessory) {
			slave.armAccessory = rule.armAccessory;
			message(`${slave.slaveName}'s arm accessory was set to ${rule.armAccessory}.`, sourceRecord.armAccessory);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessLegAccessory(slave, rule) {
		if (rule.legAccessory !== undefined && rule.legAccessory !== null && hasAnyLegs(slave) && slave.legAccessory !== rule.legAccessory) {
			slave.legAccessory = rule.legAccessory;
			message(`${slave.slaveName}'s leg accessory was set to ${rule.legAccessory}.`, sourceRecord.legAccessory);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessAnalAccessories(slave, rule, facilityControlledAspects) {
		// apply buttplugs and buttplug accessories to slave
		if (slave.chastityAnus !== 1) {
			if (slave.anus === 0) {
				ProcessAnalVirginButtplugs(slave, rule, facilityControlledAspects);
			} else {
				ProcessNonVirginButtplugs(slave, rule, facilityControlledAspects);
			}
		}
		ProcessButtplugAttachments(slave, rule);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessAnalVirginButtplugs(slave, rule, facilityControlledAspects) {
		// apply buttplugs to virgins
		if ((rule.aVirginButtplug !== undefined) && (rule.aVirginButtplug !== null)) {
			if (slave.buttplug !== rule.aVirginButtplug && !facilityControlledAspects.has(FacilityControlledAspect.BUTTPLUG)) {
				slave.buttplug = rule.aVirginButtplug;
				const m = `${slave.slaveName} 是肛门处女，并被给予了一个`;
				switch (slave.buttplug) {
					case "huge plug":
						if (slave.anus >= 2) {
							message(`${m} massive plug to permanently gape ${his} 混蛋。`, sourceRecord.aVirginButtplug);
						} else {
							slave.buttplug = "large plug";
							message(`${m} large buttplug for ${his} 肛门，因为必须先将其扩张才能容纳巨大的东西。`, sourceRecord.aVirginButtplug);
						}
						break;

					case "long plug":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖条例禁止对标记奴隶使用可能伤害发育中胎儿的肛塞，所以这个肛门处女 ${slave.slaveName} 已获配一根标准长度的肛塞，用于 ${his} 肛门。`, sourceRecord.aVirginButtplug);
							slave.buttplug = "plug";
						}
						break;

					case "long, large plug":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖条例禁止对标记奴隶使用可能伤害发育中胎儿的肛塞，所以这个肛门处女 ${slave.slaveName} 已获配一根标准长度的大号肛塞，用于 ${his} 肛门。`, sourceRecord.aVirginButtplug);
							slave.buttplug = "large plug";
						}
						break;

					case "long, huge plug":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖条例禁止对标记奴隶使用可能伤害发育中胎儿的肛塞，所以这个肛门处女 ${slave.slaveName} 已获配一根标准长度的特大号肛塞，用于 ${his} 肛门。`, sourceRecord.aVirginButtplug);
							slave.buttplug = "huge plug";
						} else {
							const m = `${slave.slaveName} 是肛门处女，并被给予了一个`;
							if (slave.anus >= 2) {
								message(`${m} 巨大过大的肛塞，造成永久性扩张 ${his} 混蛋。`, sourceRecord.aVirginButtplug);
							} else {
								message(`${m} long, large buttplug for ${his} 肛门，因为必须先将其扩张才能容纳巨大的东西。`, sourceRecord.aVirginButtplug);
								slave.buttplug = "long, large plug";
							}
						}
						break;

					case "none":
						message(`${slave.slaveName} 是肛门处女，并被指示不要使用肛门配件。`, sourceRecord.aVirginButtplug);
						break;

					default:
						message(`${slave.slaveName} 是肛门处女，并被给予了一个 ${slave.buttplug} for ${his} 混蛋。`, sourceRecord.aVirginButtplug);
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessNonVirginButtplugs(slave, rule, facilityControlledAspects) {
		// apply buttplugs to non-virgins
		if ((rule.buttplug !== undefined) && (rule.buttplug !== null)) {
			if (slave.buttplug !== rule.buttplug && !facilityControlledAspects.has(FacilityControlledAspect.BUTTPLUG)) {
				slave.buttplug = rule.buttplug;
				const m = `${slave.slaveName} has been given a`;
				switch (slave.buttplug) {
					case "huge plug":
						if (slave.anus >= 2) {
							message(`${m} massive plug to permanently gape ${his} 混蛋。`, sourceRecord.buttplug);
						} else {
							slave.buttplug = "large plug";
							message(`${m} large buttplug for ${his} 肛门，因为必须先将其扩张才能容纳巨大的东西。`, sourceRecord.buttplug);
						}
						break;

					case "long plug":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对标记奴隶使用可能损害发育中胎儿的肛塞，因此 ${slave.slaveName} 已获配一根标准长度的肛塞，用于 ${his} 肛门。`, sourceRecord.buttplug);
							slave.buttplug = "plug";
						}
						break;

					case "long, large plug":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对标记奴隶使用可能损害发育中胎儿的肛塞，因此 ${slave.slaveName} 已获配一根标准长度的大号肛塞，用于 ${his} 肛门。`, sourceRecord.buttplug);
							slave.buttplug = "large plug";
						}
						break;

					case "long, huge plug":
						if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
							message(`繁殖法规禁止对标记奴隶使用可能损害发育中胎儿的肛塞，因此 ${slave.slaveName} 已获配一根标准长度的特大号肛塞，用于 ${his} 肛门。`, sourceRecord.buttplug);
							slave.buttplug = "huge plug";
						} else {
							const m = `${slave.slaveName} has been given a`;
							if (slave.anus >= 2) {
								message(`${m} 巨大过大的肛塞，造成永久性扩张 ${his} 混蛋。`, sourceRecord.buttplug);
							} else {
								message(`${m} long, large buttplug for ${his} 肛门，因为必须先将其扩张才能容纳巨大的东西。`, sourceRecord.buttplug);
								slave.buttplug = "long, large plug";
							}
						}
						break;

					case "none":
						message(`${slave.slaveName} 已被指示不要使用肛门配件。`, sourceRecord.buttplug);
						break;

					default:
						message(`${slave.slaveName} has been given a ${slave.buttplug} for ${his} 混蛋。`, sourceRecord.buttplug);
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessButtplugAttachments(slave, rule) {
		// apply buttplug accessories to slaves
		if (slave.buttplug === "none") {
			if (slave.buttplugAttachment !== "none") {
				slave.buttplugAttachment = "none"; // clears buttplug attachments when buttplugs are removed above
			} // otherwise ignores the rule since the slave is not wearing a buttplug
		} else if ((rule.buttplugAttachment !== undefined) && (rule.buttplugAttachment !== null)) {
			if (slave.buttplugAttachment !== rule.buttplugAttachment) {
				slave.buttplugAttachment = rule.buttplugAttachment;
				switch (slave.buttplugAttachment) {
					case "none":
						message(`${slave.slaveName} 已被要求不要使用用于……的配件 ${his} anal accessory.`, sourceRecord.buttplugAttachment);
						break;

					default:
						message(`${slave.slaveName} has been given a ${slave.buttplugAttachment} to attach to ${his} buttplug.`, sourceRecord.buttplugAttachment);
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessBellyImplant(slave, rule) {
		// Here is belly implant size control, it's used in Surgery Degradation passage to set up devotion and trust changes.
		// silent calls to surgery degradation have been replaced with a js function, which is less hacky
		if ((rule.bellyImplantVol !== undefined) && slave.bellyImplant >= 0 && rule.bellyImplantVol >= 0) {
			if (slave.health.condition > -10) {
				let diff = rule.bellyImplantVol - slave.bellyImplant;
				if (diff >= 5000 && slave.bellyPain === 0 && slave.health.condition > 50) {
					message(`${slave.slaveName}的肚子实在太小了，所以${he}被安排在本周内接受密集的腹部植入物填充程序。`, sourceRecord.bellyImplantVol);
					slave.bellyImplant += 1000;
					slave.bellyPain += 2;
					BellySurgery(slave, diff);
				} else if (diff >= 500 && slave.bellyPain < 2) {
					message(`${slave.slaveName}的肚子尚未达到理想大小，因此${he}被指示本周全程接受腹部植入物填充程序。`, sourceRecord.bellyImplantVol);
					slave.bellyImplant += 500;
					slave.bellyPain += 1;
					BellySurgery(slave, diff);
				} else if (diff <= -5000) {
					message(`${slave.slaveName}的肚子实在太大了，所以${he}被安排在本周内接受密集的腹部植入物抽取程序。`, sourceRecord.bellyImplantVol);
					slave.bellyImplant -= 1000;
					BellySurgery(slave, diff);
				} else if (diff <= -500) {
					message(`${slave.slaveName}的肚子太大了，因此${he}被要求整个本周都接受腹部植入物引流手术。`, sourceRecord.bellyImplantVol);
					slave.bellyImplant -= 500;
					BellySurgery(slave, diff);
				}
			} else {
				message(`${slave.slaveName} 身体状况不佳，无法安全调整 ${his} 的腹部植入物。`, sourceRecord.bellyImplantVol);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} volume
	 */
	function BellySurgery(slave, volume) {
		// this is a port of the belly implant portion of surgeryDegradation.tw
		// that way, we don't have to use ugly hacks
		// the original still exists, and may be worth replacing
		if (volume > 0) { // bellyUp
			SetBellySize(slave);
			if (slave.bellyPain === 1) {
				if (slave.devotion > 50) {
					slave.devotion += 4;
				} else if (slave.devotion >= -20) {
					slave.trust -= 5;
				} else {
					slave.trust -= 10;
					slave.devotion -= 5;
				}
			} else if (slave.bellyPain === 2) {
				if (slave.devotion > 50) {
					slave.devotion += 2;
				} else if (slave.devotion >= -20) {
					slave.trust -= 7;
				} else {
					slave.trust -= 12;
					slave.devotion -= 7;
				}
			}
		} else { // bellyDown
			if (slave.bellyImplant < 0) {
				slave.bellyImplant = 0;
			}
			SetBellySize(slave);
			if (slave.devotion > 50) {
				slave.devotion += 3;
				slave.trust += 3;
			} else if (slave.devotion >= -20) {
				slave.trust += 2;
			} else {
				slave.devotion += 1;
				slave.trust -= 10;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessContraceptives(slave, rule, facilityControlledAspects) {
		if ((rule.preg !== undefined) && (rule.preg !== null)) {
			if (facilityControlledAspects.has(FacilityControlledAspect.CONTRACEPTIVES)) {
				return;
			}
			if (rule.preg && slave.pregKnown === 0 && slave.contraceptives === 0) {
				message(`${slave.slaveName} is being given contraceptives.`, sourceRecord.preg);
				slave.contraceptives = 1;
			} else if (slave.contraceptives === 1 && rule.preg === false) {
				message(`${slave.slaveName} 已不再使用避孕药。`, sourceRecord.preg);
				slave.contraceptives = 0;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessAbortions(slave, rule) {
		function conditionalTermination(slave, predicate) {
			let res = false;
			if (slave.preg < 4) {
				let WL = slave.womb.length;
				for (let index = 0; index < WL; index++) {
					if (predicate(slave.womb[index])) {
						WombRemoveFetus(slave, index);
						index--;
						WL--;
						res = true;
					}
				}
				if (WL === 0) {
					TerminatePregnancy(slave);
					actX(slave, "abortions");
				}
			}
			return res;
		}

		if ((rule.abortion !== undefined) && (rule.abortion !== null)) {
			for (const ar of rule.abortion) {
				if (ar === "all") {
					if (slave.preg < 4 || (slave.fetish === Fetish.MINDBROKEN || slave.fuckdoll !== 0)) {
						message(`${slave.slaveName}'的妊娠已终止。`, sourceRecord.abortion);
					} else {
						const m = `${slave.slaveName}'s pregnancy has been terminated;`;
						if (slave.sexualFlaw === "breeder") {
							message(`${m} it broke ${his} 心思。`, sourceRecord.abortion);
							applyMindbroken(slave);
						} else if (slave.devotion < -50) {
							message(`${m} ${he} did not handle it well.`, sourceRecord.abortion);
							slave.trust -= 10;
							slave.devotion -= 25;
						} else if (slave.devotion < -20) {
							message(`${m} ${he} did not handle it well.`, sourceRecord.abortion);
							slave.trust -= 10;
							slave.devotion -= 10;
						} else if (slave.fetish === "pregnancy") {
							message(`${m} ${he} did not handle it well.`, sourceRecord.abortion);
							let fetishModifier = slave.fetishStrength / 2;
							slave.devotion -= fetishModifier;
							slave.trust -= fetishModifier;
						} else if (slave.devotion <= 20) {
							message(`${m} ${he} did not handle it well.`, sourceRecord.abortion);
							slave.trust -= 10;
							slave.devotion -= 5;
						} else if (slave.devotion <= 50) {
							message(`${m} ${he} did not handle it well.`, sourceRecord.abortion);
							slave.trust -= 10;
						} else {
							message(`${m} 这对心理几乎没有影响。`, sourceRecord.abortion);
						}
					}

					slave.preg = 0;
					if (rulesDemandContraceptives(slave, V.defaultRules)) {
						slave.contraceptives = 1;
					}
					if (slave.abortionTat > -1) {
						slave.abortionTat++;
						cashX(forceNeg(V.modCost), "slaveMod", slave);
					}
					TerminatePregnancy(slave);
					actX(slave, "abortions");
				} else if (ar === "male") {
					if (conditionalTermination(slave, fetus => fetus.genetics.gender === "XY")) {
						message(`${slave.slaveName}'的男胎已被终止。`, sourceRecord.abortion);
					}
				} else if (ar === "female") {
					if (conditionalTermination(slave, fetus => fetus.genetics.gender === "XX")) {
						message(`${slave.slaveName}'的女胎已被终止。`, sourceRecord.abortion);
					}
				} else if (ar.startsWith("race:")) { // ar is the race name in the notation "race:<lowercase_race_name>"
					const race = ar.substr("race:".length);
					if (conditionalTermination(slave, fetus => fetus.genetics.race === race)) {
						message(`${slave.slaveName}'s ${race} fetuses have been terminated.`, sourceRecord.abortion);
					}
				}
				SetBellySize(slave);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessDrugs(slave, rule, facilityControlledAspects) {
		// First we check AssetGrowthDrugs, then if 1. no growth targets or 2. targets have been hit, we check other drugs.
		if (slave.indentureRestrictions === 2) {
			return;
		}
		if (facilityControlledAspects.has(FacilityControlledAspect.DRUGS)) {
			return;
		}
		if ((slave.drugs === "super fertility drugs" || slave.drugs === "fertility drugs") && isFertile(slave)) {
			message(`${slave.slaveName} is on ${slave.drugs} 在该疗程完成之前，不会考虑进行药物强化。`);
			ProcessOtherDrugs(slave, rule);
			return;
		} else if (
			([
				rule.growth.boobs,
				rule.growth.butt,
				rule.growth.lips,
				rule.growth.dick,
				rule.growth.clit,
				rule.growth.balls
			].every(r => r === null) && !rule.growth.nipples.length) // Check if all objects in list equal null
		) {
			ProcessOtherDrugs(slave, rule);
			return;
		}

		// Asset growth/shrink
		/** @type {Set<FC.Drug>} */
		const sizingDrugs = new Set([Drug.GROWBREAST, Drug.REDISTBREAST, Drug.HYPERBREAST, Drug.GROWBUTT, Drug.REDISTBUTT, Drug.HYPERBUTT, Drug.HYPERPENIS, Drug.HYPERTESTICLE, Drug.INTENSIVEBREAST, Drug.INTENSIVEBUTT, Drug.INTENSIVEPENIS, Drug.INTENSIVETESTICLE, Drug.ATROPHYLIP, Drug.GROWLIP, Drug.ATROPHYPENIS, Drug.GROWPENIS, Drug.ATROPHYTESTICLE, Drug.GROWTESTICLE, Drug.GROWCLIT, Drug.INTENSIVECLIT, Drug.GROWNIPPLE, Drug.ATROPHYNIPPLE]);

		// NOTE: property names in growDrugs, and shrinkDrugs must be identical and this fact is used by the drugs() below
		/** @type {Record<FC.SizableBodyPart, FC.Drug>} */
		const growDrugs = {
			lips: Drug.GROWLIP,
			boobs: Drug.GROWBREAST,
			butt: Drug.GROWBUTT,
			clit: null,
			dick: null,
			balls: null
		};

		if (slave.dick > 0) {
			growDrugs.dick = Drug.GROWPENIS;
		} else if (slave.vagina >= 0) {
			growDrugs.clit = Drug.GROWCLIT;
		}
		if (slave.balls > 0) {
			growDrugs.balls = Drug.GROWTESTICLE;
		}

		if (V.arcologies[0].FSAssetExpansionistResearch === 1 && rule.hyper_drugs) {
			growDrugs.boobs = Drug.HYPERBREAST;
			growDrugs.butt = Drug.HYPERBUTT;
			if (slave.dick > 0) {
				growDrugs.dick = Drug.HYPERPENIS;
			}
			if (slave.balls > 0) {
				growDrugs.balls = Drug.HYPERTESTICLE;
			}
		} else if (rule.growth.intensity && slave.indentureRestrictions < 2 && slave.health.condition > 0) {
			growDrugs.boobs = Drug.INTENSIVEBREAST;
			growDrugs.butt = Drug.INTENSIVEBUTT;
			if (slave.dick > 0) {
				growDrugs.dick = Drug.INTENSIVEPENIS;
			} else if (slave.vagina >= 0) {
				growDrugs.clit = Drug.INTENSIVECLIT;
			}
			if (slave.balls > 0) {
				growDrugs.balls = Drug.INTENSIVETESTICLE;
			}
		}

		/** @type {Record<FC.SizableBodyPart, FC.Drug>} */
		const shrinkDrugs = {
			lips: null,
			boobs: null,
			butt: null,
			clit: null,
			dick: null,
			balls: null
		};

		if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
			shrinkDrugs.lips = Drug.ATROPHYLIP;
			if (slave.dick > 0) {
				shrinkDrugs.dick = Drug.ATROPHYPENIS;
			} else if (slave.vagina >= 0) {
				shrinkDrugs.clit = Drug.ATROPHYCLIT;
			}
			if (slave.balls > 0) {
				shrinkDrugs.balls = Drug.ATROPHYTESTICLE;
			}
			if (slave.weight < 100) {
				shrinkDrugs.boobs = Drug.REDISTBREAST;
				shrinkDrugs.butt = Drug.REDISTBUTT;
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {FC.SizableBodyPart} asset
		 * @param {FC.RA.ExpressiveNumericTarget} target
		 * @param {{drug: FC.Drug, weight: number, source:string}[]} priorities
		 * @param {number} step
		 * @param {object} source
		 */
		function drugs(slave, asset, target, priorities, step, source) {
			if (target === null || (growDrugs[asset] === null && shrinkDrugs[asset] === null)) {
				return;
			}

			if (typeof target.val === 'string') {
				const interpreter = new Function("slave", "return (" + target.val + ");");
				const newVal = runWithReadonlyProxy(() => interpreter(createReadonlyProxy(slave)));
				if (V.debugMode) {
					console.log(asset + " expression for '" + slave.slaveName + "' resolves to " + newVal.toString());
				}
				drugsImpl(slave, asset, {cond: target.cond, val: newVal}, priorities, step, source.cond);
			} else {
				drugsImpl(slave, asset, {cond: target.cond, val: target.val}, priorities, step, source.cond);
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {FC.SizableBodyPart} asset
		 * @param {FC.RA.NumericTarget} target
		 * @param {{drug: FC.Drug, weight: number, source:string}[]} priorities
		 * @param {number} step
		 * @param {string} source
		 */
		function drugsImpl(slave, asset, target, priorities, step, source) {
			const flesh = App.Medicine.fleshSize(slave, asset);
			if (growDrugs[asset] !== null && App.RA.shallGrow(flesh, target, step) && App.Medicine.maxAssetSize(asset) > slave[asset]) {
				priorities.push({
					drug: growDrugs[asset], weight: 1.0 - (flesh / target.val), source
				});
			} else if (shrinkDrugs[asset] !== null && App.RA.shallShrink(flesh, target, step)) {
				priorities.push({
					drug: shrinkDrugs[asset], weight: flesh / target.val - 1.0, source
				});
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {FC.NippleShape[]} target
		 * @param {{drug: FC.Drug, weight: number, source:string}[]} priorities
		 * @param {object} source
		 */
		function nippleDrugs(slave, target, priorities, source) {
			if (!target.length || target.includes(slave.nipples)) { return; }

			/** Assign sizes artificially
			 *  @type {Record<FC.NippleShape, number>} */
			const sizes = {
				flat: 0,
				tiny: 1,
				cute: 2,
				puffy: 3,
				huge: 4,
				// the next ones are not directly reachable by drugs
				"partially inverted": NaN,
				inverted: NaN,
				fuckable: NaN,
			};

			if (Number.isNaN(sizes[slave.nipples])) { return; }
			// target is sorted according to the sizes above, and target does not include slave.nipples

			const curSize = sizes[slave.nipples];
			for (const tgt of target) {
				const tgtSize = sizes[tgt];
				if (curSize < tgtSize) {
					priorities.push({drug: Drug.GROWNIPPLE, weight: 1.0 - (curSize / tgtSize), source});
					return;
				}
				if (sizes[slave.nipples] > sizes[tgt]) {
					priorities.push({drug: Drug.ATROPHYNIPPLE, weight: curSize / tgtSize - 1.0, source});
					return;
				}
			}
		}

		/** @type {{drug: FC.Drug, weight: number, source:string}[]} */
		let priorities = [];
		drugs(slave, "boobs", rule.growth.boobs, priorities, 200, sourceRecord.growth.boobs);
		drugs(slave, "butt", rule.growth.butt, priorities, 1, sourceRecord.growth.butt);
		drugs(slave, "lips", rule.growth.lips, priorities, 1, sourceRecord.growth.lips);
		drugs(slave, "dick", rule.growth.dick, priorities, 1, sourceRecord.growth.dick);
		drugs(slave, "clit", rule.growth.clit, priorities, 1, sourceRecord.growth.clit);
		drugs(slave, "balls", rule.growth.balls, priorities, 1, sourceRecord.growth.balls);
		nippleDrugs(slave, rule.growth.nipples, priorities, sourceRecord.growth.nipples);

		if (priorities.length > 0) {
			const action = priorities.reduce((acc, cur) => (acc.weight > cur.weight) ? acc : cur);
			if (slave.drugs !== action.drug) {
				slave.drugs = action.drug;
				actionsObjectForSlave(slave, true).sizingDrug = action.drug;
				let m = `${slave.slaveName} has been put on ${slave.drugs}, since `;
				if (action.drug.startsWith("intensive")) {
					m += `${he}'s的健康状况足以承受它们，而且 `;
				}
				if (priorities.length > 1) {
					m += `that part of ${his} body is `;
					if (!isNaN(action.weight)) {
						m += `${Math.trunc(action.weight * 100)}% `;
					}
					m += action.weight < 1 ? "below " : "above ";
					m += "the targeted size.";
				} else {
					m += `that is the only part of ${his} 不符合目标尺寸的身体。`;
				}
				message(m, action.source);
			}
		} else {
			const actionsObj = actionsObjectForSlave(slave, false);
			if (slave.drugs !== rule.drug && actionsObj?.sizingDrug === slave.drugs) {
				if (sizingDrugs.has(slave.drugs)) {
					message(`${slave.slaveName}'s的身体已达到所有相关生长目标，因此 ${his} 药物方案已终止。`, sourceRecord.drug);
					if (rule.drug === null) {
						slave.drugs = Drug.NONE;
						message(`${slave.slaveName} has been defaulted to ${slave.drugs}`, sourceRecord.drug);
					}
				}
				if (actionsObj) {
					delete actionsObj.sizingDrug;
					removeActionsObjectIfEmpty(slave);
				}
			}
			ProcessOtherDrugs(slave, rule);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessOtherDrugs(slave, rule) {
		// Other Drugs
		if (rule.drug !== undefined && rule.drug !== null && slave.drugs !== rule.drug) {
			let flag = true;
			switch (rule.drug) {
				case Drug.ANTIAGE:
					if (V.arcologies[0].FSYouthPreferentialistResearch !== 1 || slave.visualAge < 18) {
						flag = false;
					}
					break;

				case Drug.GROWTHSTIM:
					if (V.growthStim !== 1 || !canImproveHeight(slave)) {
						flag = false;
					}
					break;

				case Drug.SAGBGONE:
					if (V.purchasedSagBGone !== 1 || (!(slave.boobs > 250 && slave.boobShape !== "saggy"))) {
						flag = false;
					}
					break;

				case "female hormone injections":
					if (!((slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart')) && (slave.ovaries === 1 || slave.mpreg === 1) && slave.pubertyXX === 0)) {
						flag = false;
					}
					break;

				case "male hormone injections":
					if (!((slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart')) && slave.balls > 0 && slave.pubertyXY === 0)) {
						flag = false;
					}
					break;

				case Drug.PSYCHOSUPP:
					if (!(slave.intelligence > -100 && slave.indentureRestrictions < 1)) {
						flag = false;
					}
					break;

				case Drug.PSYCHOSTIM:
					if (V.arcologies[0].FSSlaveProfessionalismResearch !== 1 || !canImproveIntelligence(slave)) {
						flag = false;
					}
					break;

				case Drug.GROWBREAST:
					if (slave.boobs >= 50000) {
						flag = false;
					}
					break;

				case Drug.HYPERBREAST:
					if (V.arcologies[0].FSAssetExpansionistResearch !== 1 || slave.boobs >= 50000) {
						flag = false;
					}
					break;

				case Drug.GROWNIPPLE:
					if (!(["inverted", "partially inverted", "cute", "tiny", "puffy", "flat"].includes(slave.nipples))) {
						flag = false;
					}
					break;
				case Drug.REDISTBREAST:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || (slave.boobs - slave.boobsImplant <= 100)) {
						flag = false;
					}
					break;

				case Drug.GROWBUTT:
					if (slave.butt >= 9) {
						flag = false;
					}
					break;

				case Drug.HYPERBUTT:
					if (V.arcologies[0].FSAssetExpansionistResearch !== 1 || slave.butt >= 20) {
						flag = false;
					}
					break;

				case Drug.ATROPHYNIPPLE:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || !(["cute", "huge", "puffy"].includes(slave.nipples))) {
						flag = false;
					}
					break;

				case Drug.REDISTBUTT:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.butt - slave.buttImplant <= 0) {
						flag = false;
					}
					break;

				case Drug.GROWLIP:
					if (!(slave.lips <= 95 || (slave.lips <= 85 && V.seeExtreme !== 1))) {
						flag = false;
					}
					break;

				case Drug.ATROPHYLIP:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.lips - slave.lipsImplant <= 0) {
						flag = false;
					}
					break;

				case Drug.SUPERFERTILITY:
					if ((V.seeHyperPreg !== 1 || V.superFertilityDrugs !== 1) || !(slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart')))) {
						flag = false;
					}
					break;

				case Drug.GROWPENIS:
					if (!slave.dick.isBetween(0, 10)) {
						flag = false;
					}
					break;

				case Drug.GROWCLIT:
					if (slave.clit >= 5) {
						flag = false;
					}
					break;

				case Drug.HYPERPENIS:
					if (V.arcologies[0].FSAssetExpansionistResearch !== 1 || !((slave.dick.isBetween(0, 31)) || slave.clit < 5)) {
						flag = false;
					}
					break;

				case Drug.INTENSIVECLIT:
					if (slave.clit >= 5) {
						flag = false;
					}
					break;

				case Drug.ATROPHYPENIS:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.dick <= 1) {
						flag = false;
					}
					break;

				case Drug.GROWTESTICLE:
					if (slave.balls <= 0) {
						flag = false;
					}
					break;

				case Drug.HYPERTESTICLE:
					if (V.arcologies[0].FSAssetExpansionistResearch !== 1 || slave.balls <= 0) {
						flag = false;
					}
					break;

				case Drug.ATROPHYTESTICLE:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.balls <= 1) {
						flag = false;
					}
					break;

				case Drug.ATROPHYCLIT:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.clit <= 0) {
						flag = false;
					}
					break;

				case Drug.ATROPHYLABIA:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.labia <= 0) {
						flag = false;
					}
					break;

				case Drug.APPETITESUPP:
					if (V.arcologies[0].FSSlimnessEnthusiastResearch !== 1 || slave.weight <= -95) {
						flag = false;
					}
					break;

				case Drug.PRIAPISM:
					if (slave.dick === 0 || slave.dick > 10 || slave.chastityPenis === 1 || (canAchieveErection(slave))) {
						flag = false;
					}
					break;
			}
			if (flag) {
				slave.drugs = rule.drug;
				message(`${slave.slaveName} has been put on ${slave.drugs}.`, sourceRecord.drug);
			} else if (slave.drugs !== "no drugs") {
				slave.drugs = "no drugs";
				message(`${slave.slaveName} cannot benefit from ${his} 已分配药物，并已默认设置为 ${slave.drugs}`, sourceRecord.drug);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessEnema(slave, rule) {
		if ((rule.inflationType !== undefined) && (rule.inflationType !== null)) {
			if (slave.inflationType !== rule.inflationType) {
				if ((slave.inflationType === "curative" && slave.health.condition > 90) || (slave.inflationType === "tightener" && slave.anus <= 1 && slave.vagina <= 1)) {
					message(`${slave.slaveName} cannot benefit from ${his} 已分配灌肠，并已默认设置为无。`, sourceRecord.inflationType);
					deflate(slave);
				} else if ((rule.inflationType === "curative" && slave.health.condition > 90) || (rule.inflationType === "tightener" && slave.anus <= 1 && slave.vagina <= 1)) {
					// empty block
				} else {
					message(`${slave.slaveName}'的当前灌肠方案已设置为 ${rule.inflationType}.`, sourceRecord.inflationType);
					slave.inflation = 1;
					slave.inflationType = rule.inflationType;
					slave.inflationMethod = 2;
					slave.milkSource = 0;
					slave.cumSource = 0;
					SetBellySize(slave);
				}
			}
			if (slave.inflationType !== "none" && slave.inflation > 1 && slave.health.condition < -50) {
				message(`${slave.slaveName}'的当前灌肠方案有死亡风险，因此已降低到风险较低的级别。`, sourceRecord.inflationType);
				slave.inflation = 1;
				SetBellySize(slave);
			} else if (slave.inflation > 1 && (slave.bellyPreg >= 1500 || slave.bellyImplant >= 1500)) {
				message(`${slave.slaveName}'的当前灌肠对其来说过于强烈 ${his} 身体，因此已被缩减。`, sourceRecord.inflationType);
				slave.inflation = 1;
				SetBellySize(slave);
			} else if (slave.inflationType === "none") {
				deflate(slave);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPit(slave, rule) {
		if (V.pit) {
			if (rule.arenaRules !== undefined && rule.arenaRules !== null) {
				if (rule.arenaRules === 0) {
					if (App.Entity.facilities.pit.job("trainee").isEmployed(slave)) {
						removeJob(slave, Job.ARENA, true);
						message(`${slave.slaveName} 已被移出竞技场。`, sourceRecord.arenaRules);
					}
				} else {
					if (App.Entity.facilities.pit.job("trainee").checkRequirements(slave).length !== 0) {
						removeJob(slave, Job.ARENA, true);
						message(`${slave.slaveName} is not eligible to train.`, sourceRecord.arenaRules);
					} else if (!App.Entity.facilities.pit.job("trainee").isEmployed(slave)) {
						assignJob(slave, Job.ARENA);
						message(`${slave.slaveName} 已被自动分配至竞技场训练。`, sourceRecord.arenaRules);
					}
				}
			}
			if (rule.pitRules !== undefined && rule.pitRules !== null) {
				if (rule.pitRules === 0) {
					if (App.Entity.facilities.pit.job("fighter").isEmployed(slave)) {
						removeJob(slave, Job.PIT, true);
						message(`${slave.slaveName} 已被移出角斗坑。`, sourceRecord.pitRules);
					}
				} else {
					if (App.Entity.facilities.pit.job("fighter").checkRequirements(slave).length !== 0) {
						removeJob(slave, Job.PIT, true);
						message(`${slave.slaveName} is not eligible to fight.`, sourceRecord.pitRules);
					} else if (!App.Entity.facilities.pit.job("fighter").isEmployed(slave)) {
						assignJob(slave, Job.PIT);
						message(`${slave.slaveName} 已被自动分配至角斗坑战斗。`, sourceRecord.pitRules);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessDiet(slave, rule, facilityControlledAspects) {
		/* Here the slave's diets are processed, with the following priorities:
		1. Attractive Weight
		2. Weight Based Rule
		3. Muscle Rule
		4. Specific Diet Rule
		?. TODO: appetite suppressors
		*/

		function weightRule(slave, rule) {
			if (rule.diet === "attractive") {
				if (((slave.weight > 95) || ((slave.weight > 30) && (slave.hips < 2)))) {
					if (slave.diet !== "restricted") {
						slave.diet = "restricted";
						message(`${slave.slaveName} 胖得不合理，因此 ${his} 的饮食已被设为限制。`, sourceRecord.diet);
					}
					dietPills(slave);
				} else if (((slave.weight < -95) || ((slave.weight < -30) && (slave.hips > -2)))) {
					if (slave.diet !== "fattening") {
						slave.diet = "fattening";
						message(`${slave.slaveName} 瘦得不合理，因此 ${his} 的饮食已被设为增肥。`, sourceRecord.diet);
						dietPills(slave);
					}
				} else if (["restricted", "fattening"].includes(slave.diet)) {
					message(`${slave.slaveName} 的体重处于可接受范围，因此 ${his} 的饮食已恢复正常。`, sourceRecord.diet);
					slave.diet = "healthy";
					dietPills(slave);
					muscleRule(slave, rule);
				} else {
					muscleRule(slave, rule);
				}
			} else if (rule.diet === "corrective") {
				if (slave.weight < -10 || slave.weight > 10) {
					if (slave.diet !== "corrective") {
						slave.diet = "corrective";
						message(`${slave.slaveName}已被安排节食，在不被察觉的情况下温和地使其体重恢复正常。`, sourceRecord.diet);
						dietPills(slave);
					}
				} else {
					if (slave.diet !== "healthy") {
						slave.diet = "healthy";
						message(`${slave.slaveName}已被安排标准饮食，因为${he}已经达到平均体重。`, sourceRecord.diet);
						dietPills(slave);
						muscleRule(slave, rule);
					}
				}
			} else {
				if (slave.weight > rule.weight.max) {
					if (slave.diet !== "restricted") {
						slave.diet = "restricted";
						message(`${slave.slaveName} 太胖了，因此 ${his} 的饮食已被设为限制。`, sourceRecord.weight.max);
					}
					dietPills(slave);
				} else if (slave.weight < rule.weight.min) {
					if (slave.diet !== "fattening") {
						slave.diet = "fattening";
						message(`${slave.slaveName} 太瘦了，因此 ${his} 的饮食已被设为增肥。`, sourceRecord.weight.min);
						dietPills(slave);
					}
				} else if (["restricted", "fattening"].includes(slave.diet)) {
					message(`${slave.slaveName} 的体重已达到目标，因此 ${his} 的饮食已恢复正常。`, [sourceRecord.weight.max, sourceRecord.weight.min]);
					slave.diet = "healthy";
					dietPills(slave);
					muscleRule(slave, rule);
				} else {
					muscleRule(slave, rule);
				}
			}
		}

		function muscleRule(slave, rule) {
			if (!isAmputee(slave) && App.RA.shallShrink(slave.muscles, rule.muscles, 8)) {
				if (slave.diet !== "slimming") {
					slave.diet = "slimming";
					message(`${slave.slaveName}被安排进行减肥锻炼计划。`, sourceRecord.muscles.val);
				}
			} else if (!isAmputee(slave) && App.RA.shallGrow(slave.muscles, rule.muscles, 2)) {
				if (slave.diet !== "muscle building") {
					slave.diet = "muscle building";
					message(`${slave.slaveName}已被安排进行增肌锻炼计划。`, sourceRecord.muscles.val);
				}
			} else if (!isAmputee(slave) && ["slimming", "muscle building"].includes(slave.diet)) {
				message(`${slave.slaveName} 的肌肉量已达到目标，因此 ${his} 的饮食已恢复正常。`, sourceRecord.diet);
				dietRule(slave, rule);
			} else {
				dietRule(slave, rule);
			}
		}

		function dietRule(slave, rule) {
			if (rule.diet === "healthy" && slave.diet !== "healthy") {
				slave.diet = "healthy";
				message(`${slave.slaveName} 已被安排健康饮食。`, sourceRecord.diet);
			} else if ((slave.boobs >= 1600) && (slave.muscles > 5) && (slave.diet === "muscle building") && ((rule.muscles === null) || (rule.muscles.val < 5))) {
				slave.diet = "healthy";
				message(`${slave.slaveName}有巨大的胸部，但${he}已经拥有足够的背部肌肉来支撑它们，因此${he}被指派停止这么努力地锻炼。`, sourceRecord.diet);
			} else if ((rule.dietGrowthSupport === 1) && ((slave.drugs === "breast injections") || (slave.drugs === "butt injections")) && (slave.weight <= 95)) {
				if (slave.diet !== "fattening") {
					slave.diet = "fattening";
					message(`${slave.slaveName}正在服用旨在扩张主要身体部位的药物，因此${he}被安排吃增肥饮食，尽可能为${his}的身体提供生长燃料。`, sourceRecord.diet);
				}
			} else if (rule.diet === "XX") {
				if (slave.diet !== "XX") {
					slave.diet = "XX";
					message(`${slave.slaveName} 被安排以促进女性化发育为主的饮食。`, sourceRecord.diet);
				}
			} else if (rule.diet === "XY") {
				if (slave.diet !== "XY") {
					slave.diet = "XY";
					message(`${slave.slaveName} 被安排以促进男性化发育为主的饮食。`, sourceRecord.diet);
				}
			} else if (rule.diet === "XXY") {
				if (slave.balls > 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
					if (slave.diet !== "XXY") {
						slave.diet = "XXY";
						message(`${slave.slaveName}已被安排采用能增强雌雄同体者独特性的饮食。`, sourceRecord.diet);
					}
				} else {
					if (slave.diet !== "healthy") {
						slave.diet = "healthy";
						message(`${slave.slaveName}已被安排标准饮食，因为${he}不是雌雄同体者。`, sourceRecord.diet);
					}
				}
			} else if (V.dietCleanse === 1 && (rule.diet === "cleansing")) {
				if (slave.health.condition < 90 || slave.chem >= 10) {
					if (slave.diet !== "cleansing") {
						slave.diet = "cleansing";
						message(`${slave.slaveName}被安排了清洁剂饮食。`, sourceRecord.diet);
					}
				} else {
					if (slave.diet !== "healthy") {
						slave.diet = "healthy";
						message(`${slave.slaveName}已采用标准饮食，因为${he}身体已经健康。`, sourceRecord.diet);
					}
				}
			} else if (rule.diet === "fertility") {
				if ((isFertile(slave) && slave.preg === 0) || (slave.geneticQuirks.superfetation === 2 && canGetPregnant(slave, true) && V.geneticMappingUpgrade !== 0)) {
					if (slave.diet !== "fertility") {
						slave.diet = "fertility";
						message(`${slave.slaveName}已被安排节食以增强生育能力。`, sourceRecord.diet);
					}
				} else {
					if (slave.diet !== "healthy") {
						slave.diet = "healthy";
						if (slave.pregKnown === 0 && slave.preg > 0) {
							message(`${slave.slaveName}已采用标准饮食，因为检查显示${he}已经怀孕。`, sourceRecord.diet);
							discoverPregnancy(slave, true);
						} else {
							message(`${slave.slaveName}已被安排标准饮食，因为${he}目前无法怀孕。`, sourceRecord.diet);
						}
					}
				}
			} else if (rule.diet === "cum production") {
				if (slave.balls > 0) {
					if (slave.diet !== "cum production") {
						slave.diet = "cum production";
						message(`${slave.slaveName} 被安排节食以促进精液产量。`, sourceRecord.diet);
					}
				} else {
					if (slave.diet !== "healthy") {
						slave.diet = "healthy";
						message(`自从${he}不再能产生精液以来，${slave.slaveName}就被安排了标准饮食。`, sourceRecord.diet);
					}
				}
			} else {
				if (slave.diet !== "healthy") {
					slave.diet = "healthy";
					message(`${slave.slaveName} 已被安排标准饮食。`, sourceRecord.diet);
				}
			}
		}

		if (!facilityControlledAspects.has(FacilityControlledAspect.DIET)) {
			if (rule.weight !== null || (rule.diet === "attractive")) {
				weightRule(slave, rule);
			}
			if (rule.weight === null && rule.diet !== "attractive" && rule.muscles !== null) {
				muscleRule(slave, rule);
			}
			if (rule.weight === null && rule.muscles === null && (rule.diet !== undefined && rule.diet !== null && rule.diet !== "attractive")) {
				dietRule(slave, rule);
			}
		}

		function dietPills(slave) {
			if (slave.drugs === "appetite suppressors" && slave.diet !== "restricted") {
				slave.drugs = "no drugs";
				message(`${slave.slaveName}不再需要减重，因此不再给${he}服用食欲抑制剂。`, [sourceRecord.diet, sourceRecord.weight?.max, sourceRecord.weight?.min]);
			} else if (slave.diet === "restricted" && V.arcologies[0].FSSlimnessEnthusiastResearch === 1 && slave.drugs === "no drugs" && slave.indentureRestrictions < 2) {
				slave.drugs = "appetite suppressors";
				message(`${slave.slaveName}需要减重，所以${he}将被给予减肥药。`, [sourceRecord.diet, sourceRecord.weight?.max, sourceRecord.weight?.min]);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessCuratives(slave, rule, facilityControlledAspects) {
		if ((rule.curatives !== undefined) && (rule.curatives !== null)) {
			if (slave.curatives !== rule.curatives && !facilityControlledAspects.has(FacilityControlledAspect.CURATIVES)) {
				if (rule.curatives === 2) {
					if (slave.health.condition > 100 && slave.health.illness < 1) {
						if (slave.curatives !== 1) {
							message(`${slave.slaveName}已被安排服用预防性药物，因为治疗药物无法进一步改善${his}的健康。`, sourceRecord.curatives);
							slave.curatives = 1;
						}
					} else {
						message(`${slave.slaveName}已被施用治疗药物。`, sourceRecord.curatives);
						slave.curatives = rule.curatives;
					}
				} else {
					message(`${slave.slaveName} 已被 ${rule.curatives > 0 ? "put on preventatives" : "taken off health drugs"}`, sourceRecord.curatives);
					slave.curatives = rule.curatives;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessAphrodisiacs(slave, rule, facilityControlledAspects) {
		if ((rule.aphrodisiacs !== undefined) && (rule.aphrodisiacs !== null)) {
			if (!facilityControlledAspects.has(FacilityControlledAspect.APHRODISIACS) && slave.aphrodisiacs !== rule.aphrodisiacs) {
				message(`${slave.slaveName} 已被 ${rule.aphrodisiacs > 0 ? "put on the proper" : "taken off"} 春药。`, sourceRecord.aphrodisiacs);
				slave.aphrodisiacs = rule.aphrodisiacs;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 * @param {number} hormones
	 * @param {string} slaveClass
	 * @param {string} source
	 */
	function applyHormones(slave, facilityControlledAspects, hormones, slaveClass, source) {
		if (!_.isNil(hormones) && !facilityControlledAspects.has(FacilityControlledAspect.HORMONES)) {
			const newHormones = slave.indentureRestrictions >= 2 ? Math.clamp(hormones, -1, 1) : hormones;
			if (slave.hormones !== newHormones) {
				slave.hormones = newHormones;
				message(`${slave.slaveName}是${slaveClass}，所以${he}已被安排接受相应的激素疗程。`, source);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessPenisHormones(slave, rule, facilityControlledAspects) {
		if (slave.dick > 0) {
			if (slave.balls === 0) {
				applyHormones(slave, facilityControlledAspects, rule.gelding, "a gelding", sourceRecord.gelding);
			} else if (slave.balls > 0) {
				applyHormones(slave, facilityControlledAspects, rule.XY, "a shemale", sourceRecord.XY);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessFemaleHormones(slave, rule, facilityControlledAspects) {
		if ((slave.vagina > -1) && (slave.dick === 0)) {
			applyHormones(slave, facilityControlledAspects, rule.XX, "a female", sourceRecord.XX);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessSexlessHormones(slave, rule, facilityControlledAspects) {
		if ((slave.vagina === -1) && (slave.dick === 0)) {
			if (slave.balls === 0) {
				applyHormones(slave, facilityControlledAspects, rule.null, "a null", sourceRecord.null);
			} else if (slave.balls > 0) {
				applyHormones(slave, facilityControlledAspects, rule.ballslave, "a ballslave", sourceRecord.ballslave);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPregnancyDrugs(slave, rule) {
		if (slave.pregKnown === 1 && rule.pregSpeed !== null && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart')) && slave.indentureRestrictions < 1 && slave.broodmother === 0) {
			if (rule.pregSpeed === "slow" && slave.preg < slave.pregData.normalBirth && slave.pregControl !== "slow gestation") {
				slave.pregControl = "slow gestation";
				message(`${slave.slaveName}怀孕了，所以${he}已被安排服用延缓妊娠的药物。`, sourceRecord.pregSpeed);
			} else if (rule.pregSpeed === "fast" && slave.preg < slave.pregData.normalBirth && slave.health.condition > -50 && slave.pregControl !== "speed up") {
				slave.pregControl = "speed up";
				message(`${slave.slaveName} 怀孕了，所以 ${he} 已被使用快速妊娠剂。注意！可能有危险。建议在诊所监护下进行。`, sourceRecord.pregSpeed);
			} else if (rule.pregSpeed === "suppress" && slave.preg >= slave.pregData.minLiveBirth && slave.health.condition > -50 && slave.pregControl !== "labor suppressors") {
				slave.pregControl = "labor suppressors";
				message(`${slave.slaveName}已准备好分娩，因此${he}已被施用抑制分娩的药物。`, sourceRecord.pregSpeed);
			} else if (rule.pregSpeed === "stimulate" && slave.preg > slave.pregData.normalBirth - 2 && slave.preg > slave.pregData.minLiveBirth && slave.health.condition > -50) {
				induce(slave);
				message(`${slave.slaveName} 已准备好分娩，因此已催发 ${his} 的分娩。`, sourceRecord.pregSpeed);
			} else if (rule.pregSpeed === "fast" && slave.pregControl === "speed up" && slave.health.condition <= -50) {
				slave.pregControl = "none";
				message(`${slave.slaveName}正在使用快速妊娠药剂，健康状况已危险地不佳，因此已停止${his}的药剂方案。`, sourceRecord.pregSpeed);
			} else if (rule.pregSpeed === "suppress" && slave.pregControl === "labor suppressors" && slave.health.condition <= -50) {
				slave.pregControl = "none";
				message(`${slave.slaveName}正在使用分娩抑制药物且健康状况不佳，因此${his}的药物方案已被停止。`, sourceRecord.pregSpeed);
			} else if (rule.pregSpeed === "none" && slave.pregControl !== "none") {
				slave.pregControl = "none";
				message(`${slave.slaveName}的怀孕控制方案已经停止。`, sourceRecord.pregSpeed);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessLivingStandard(slave, rule, facilityControlledAspects) {
		if (rule.livingRules !== undefined && rule.livingRules !== null && slave.rules.living !== rule.livingRules) {
			if (facilityControlledAspects.has(FacilityControlledAspect.LIVING_RULES)) {
				// message(`${slave.slaveName}的生活水准由${his}的分配决定。`);
			} else if (((slave.assignment === Job.HEADGIRL) && (V.HGSuite === 1)) || ((slave.assignment === Job.BODYGUARD) && (V.dojo > 1))) {
				// message(`${slave.slaveName}有一间私人房间。`);
			} else if (slave.fetish === Fetish.MINDBROKEN) {
				if (slave.rules.living !== "spare") {
					slave.rules.living = "spare";
					message(`由于${slave.slaveName}心智崩坏，${his}的生活标准已被设为简朴。`, sourceRecord.livingRules);
				}
			} else {
				if (rule.livingRules === "luxurious") {
					if (canMoveToRoom(slave)) {
						slave.rules.living = rule.livingRules;
						message(`${slave.slaveName}的生活标准已设置为${rule.livingRules}。`, sourceRecord.livingRules);
					} else {
						slave.rules.living = "normal";
						message(`${slave.slaveName}的生活水准已设为普通，因为没有可供${him}占用的空间。`, sourceRecord.livingRules);
					}
				} else {
					slave.rules.living = rule.livingRules;
					message(`${slave.slaveName}的生活标准已设置为${rule.livingRules}。`, sourceRecord.livingRules);
				}
			}
			penthouseCensus();
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessRest(slave, rule, facilityControlledAspects) {
		if ((rule.restRules !== undefined) && (rule.restRules !== null)) {
			if (slave.rules.rest !== rule.restRules) {
				if (!facilityControlledAspects.has(FacilityControlledAspect.REST)) {
					slave.rules.rest = rule.restRules;
					message(`${slave.slaveName}的休息时间已设为${rule.restRules}。`, sourceRecord.restRules);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessSpeech(slave, rule) {
		if ((rule.speechRules !== undefined) && (rule.speechRules !== null) && (slave.rules.speech !== rule.speechRules)) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				if (slave.rules.speech !== "restrictive") {
					slave.rules.speech = "restrictive";
					message(`由于${slave.slaveName}心智崩坏，${his}的言语规则已被设为严格限制。`, sourceRecord.speechRules);
				}
			} else if (slave.accent === 4) {
				if ((rule.speechRules === "accent elimination" || rule.speechRules === "permissive") && slave.rules.speech !== "language lessons") {
					slave.rules.speech = "language lessons";
					message(`由于 ${slave.slaveName} 不会说话，${his} 的言语规则已设为语言学习。`, sourceRecord.speechRules);
				} else if (slave.rules.speech !== "language lessons" && slave.rules.speech !== "restrictive") {
					slave.rules.speech = "restrictive";
					message(`由于 ${slave.slaveName} 不会说话，${his} 的言语规则已设为严格限制。`, sourceRecord.speechRules);
				}
			} else if (rule.speechRules === "accent elimination") {
				if (slave.accent > 0) {
					slave.rules.speech = "accent elimination";
					message(`${slave.slaveName}的言语规则已设置为${rule.speechRules}。`, sourceRecord.speechRules);
				} else {
					slave.rules.speech = "restrictive";
					message(`由于 ${slave.slaveName} 没有口音，${his} 的言语规则已被设为限制性。`, sourceRecord.speechRules);
				}
			} else if (slave.rules.speech !== rule.speechRules) {
				slave.rules.speech = rule.speechRules;
				message(`${slave.slaveName}的言语规则已设置为${rule.speechRules}。`, sourceRecord.speechRules);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessRelationship(slave, rule) {
		if (slave.fetish !== Fetish.MINDBROKEN) {
			if ((rule.relationshipRules !== undefined) && (rule.relationshipRules !== null)) {
				if (slave.rules.relationship !== rule.relationshipRules) {
					slave.rules.relationship = rule.relationshipRules;
					message(`${slave.slaveName}的关系规则已设为${rule.relationshipRules}。`, sourceRecord.relationshipRules);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessRelease(slave, rule) {
		const releaseProperties = [
			'masturbation',
			'partner',
			'facilityLeader',
			'family',
			'slaves',
			'master',
		];
		if ((rule.releaseRules !== undefined) && (rule.releaseRules !== null)) {
			const source = processReleaseProp(releaseProperties);
			if (source !== "") {
				message(`${slave.slaveName}的释放规则已设为：${App.Utils.releaseSummaryLong(slave)}。`, source);
			}
		}

		function processReleaseProp(releaseProperties) {
			let source = "";
			for (const property of releaseProperties) {
				if (rule.releaseRules[property] !== undefined && rule.releaseRules[property] !== null) {
					if (slave.rules.release[property] !== rule.releaseRules[property]) {
						slave.rules.release[property] = rule.releaseRules[property];
						source = sourceRecord.releaseRules[property];
					}
				}
			}
			return source;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 * @param {Set<FC.Facilities.FacilityControlledAspect>} facilityControlledAspects
	 */
	function ProcessLactation(slave, rule, facilityControlledAspects) {
		if ((rule.lactationRules !== undefined) && (rule.lactationRules !== null)) {
			if (slave.rules.lactation !== rule.lactationRules && !facilityControlledAspects.has(FacilityControlledAspect.LACTATION)) {
				if ((rule.lactationRules === "induce" && slave.lactation === 0) || (rule.lactationRules === "maintain" && slave.lactation === 1) || (rule.lactationRules === "none")) {
					slave.rules.lactation = rule.lactationRules;
					message(`${slave.slaveName}的泌乳规则已被设置为${rule.lactationRules}。`, sourceRecord.lactationRules);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessMobility(slave, rule) {
		if ((rule.mobilityRules !== undefined) && (rule.mobilityRules !== null)) {
			if (slave.rules.mobility !== rule.mobilityRules) {
				slave.rules.mobility = rule.mobilityRules;
				message(`${slave.slaveName}对行动辅助器具的使用已设置为${rule.mobilityRules}。`, sourceRecord.mobilityRules);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPunishment(slave, rule) {
		if ((rule.standardPunishment !== undefined) && (rule.standardPunishment !== null)) {
			if (slave.rules.punishment !== rule.standardPunishment) {
				slave.rules.punishment = rule.standardPunishment;
				message(`${slave.slaveName}的典型惩罚已被更新为${rule.standardPunishment}。`, sourceRecord.standardPunishment);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessReward(slave, rule) {
		if ((rule.standardReward !== undefined) && (rule.standardReward !== null)) {
			if (slave.rules.reward !== rule.standardReward) {
				slave.rules.reward = rule.standardReward;
				message(`${slave.slaveName}的常规奖励已更新为${rule.standardReward}。`, sourceRecord.standardReward);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessToyHole(slave, rule) {
		if ((rule.toyHole !== undefined) && (rule.toyHole !== null) && slave.toyHole !== rule.toyHole) {
			if (rule.toyHole === "pussy") {
				if (slave.vagina > 0 && canDoVaginal(slave)) {
					slave.toyHole = rule.toyHole;
					message(`${slave.slaveName} 已被指示使用 ${his} ${rule.toyHole} 来取悦你。`, sourceRecord.toyHole);
				} else if (slave.toyHole !== "all her holes") {
					slave.toyHole = "all her holes";
					message(`${slave.slaveName}的洞偏好已默认设置为所有${his}洞。`, sourceRecord.toyHole);
				}
			} else if (rule.toyHole === "ass") {
				if (slave.anus > 0 && canDoAnal(slave)) {
					slave.toyHole = rule.toyHole;
					message(`${slave.slaveName} 已被指示使用 ${his} ${rule.toyHole} 来取悦你。`, sourceRecord.toyHole);
				} else if (slave.toyHole !== "all her holes") {
					slave.toyHole = "all her holes";
					message(`${slave.slaveName}的洞偏好已默认设置为所有${his}洞。`, sourceRecord.toyHole);
				}
			} else if (rule.toyHole === "dick") {
				if (slave.dick > 0 && canPenetrate(slave)) {
					slave.toyHole = rule.toyHole;
					message(`${slave.slaveName} 已被指示使用 ${his} ${rule.toyHole} 来取悦你。`, sourceRecord.toyHole);
				} else if (slave.toyHole !== "all her holes") {
					slave.toyHole = "all her holes";
					message(`${slave.slaveName}的洞偏好已默认设置为所有${his}洞。`, sourceRecord.toyHole);
				}
			} else {
				slave.toyHole = rule.toyHole;
				message(`${slave.slaveName} 已被指示使用 ${his} ${rule.toyHole} 来取悦你。`, sourceRecord.toyHole);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessDietCum(slave, rule) {
		if ((rule.dietCum !== undefined) && (rule.dietCum !== null)) {
			if (slave.dietCum !== rule.dietCum) {
				slave.dietCum = rule.dietCum;
				if (slave.dietCum === 2) {
					message(`${slave.slaveName} 被安排了一种以精液为基础的饮食。`, sourceRecord.dietCum);
					slave.dietMilk = 0;
				} else if (slave.dietCum === 1) {
					message(`${slave.slaveName}都曾将精液添加到${his}的饮食中。`, sourceRecord.dietCum);
				} else {
					message(`${slave.slaveName} 已从 ${his} 的饮食中移除 cum。`, sourceRecord.dietCum);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessDietMilk(slave, rule) {
		if ((rule.dietMilk !== undefined) && (rule.dietMilk !== null)) {
			if (slave.dietMilk !== rule.dietMilk) {
				slave.dietMilk = rule.dietMilk;
				if (slave.dietMilk === 2) {
					message(`${slave.slaveName} 被安排以人乳为主的饮食。`, sourceRecord.dietMilk);
					slave.dietCum = 0;
				} else if (slave.dietMilk === 1) {
					message(`${slave.slaveName}已让人把母乳加入${his}的饮食中。`, sourceRecord.dietMilk);
				} else {
					message(`${slave.slaveName}已让人把母乳从${his}的饮食中去除。`, sourceRecord.dietMilk);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessSolidFood(slave, rule) {
		if ((rule.onDiet !== undefined) && (rule.onDiet !== null)) {
			if (slave.onDiet !== rule.onDiet) {
				slave.onDiet = rule.onDiet;
				if (slave.onDiet === 1) {
					message(`${slave.slaveName} 不被允许吃固体奴隶食物。`, sourceRecord.onDiet);
				} else {
					message(`${slave.slaveName} 被允许进食固体奴隶食物。`, sourceRecord.onDiet);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessTeeth(slave, rule) {
		if ((rule.teeth !== undefined) && (rule.teeth !== null)) {
			if (rule.teeth === "universal") {
				if (slave.teeth === "crooked") {
					slave.teeth = "straightening braces";
					cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
					message(`${slave.slaveName}为${his}不齐的牙齿装上了牙套。`, sourceRecord.teeth);
				} else if (slave.teeth === "gapped") {
					slave.teeth = "straightening braces";
					cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
					message(`${slave.slaveName} 被配了牙套，以闭合 ${his} 牙齿间的缝隙。`, sourceRecord.teeth);
				} else if (slave.teeth === "normal") {
					slave.teeth = "cosmetic braces";
					cashX(forceNeg(V.modCost), "slaveSurgery", slave);
					message(`${slave.slaveName}已佩戴美容牙套。`, sourceRecord.teeth);
				}
			} else if (rule.teeth === "straighten") {
				if (slave.teeth === "crooked") {
					slave.teeth = "straightening braces";
					cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
					message(`${slave.slaveName}为${his}不齐的牙齿装上了牙套。`, sourceRecord.teeth);
				} else if (slave.teeth === "gapped") {
					slave.teeth = "straightening braces";
					cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
					message(`${slave.slaveName} 被配了牙套，以闭合 ${his} 牙齿间的缝隙。`, sourceRecord.teeth);
				} else if (slave.teeth === "cosmetic braces") {
					slave.teeth = "normal";
					message(`${slave.slaveName} 的 ${his} 牙套已拆除，因为 ${his} 牙齿已经整齐。`, sourceRecord.teeth);
				}
			} else if (rule.teeth === "none") {
				if (slave.teeth === "straightening braces") {
					slave.teeth = "crooked";
					message(`${slave.slaveName}的${his}牙套已被移除。`, sourceRecord.teeth);
				} else if (slave.teeth === "cosmetic braces") {
					slave.teeth = "normal";
					message(`${slave.slaveName}的${his}牙套已被移除。`, sourceRecord.teeth);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function processEyeColor(slave, rule) {
		if (!hasAnyEyes(slave)) {
			return;
		}
		// calculate our goals
		// iris
		let leftIris = getLeftEyeColor(slave);
		let rightIris = getRightEyeColor(slave);
		if (rule.iris === "natural") {
			leftIris = getGeneticEyeColor(slave, "left", "iris");
			rightIris = getGeneticEyeColor(slave, "right", "iris");
		} else if (rule.iris) {
			leftIris = rule.iris;
			rightIris = rule.iris;
		}

		// pupil
		let leftPupil = getLeftEyePupil(slave);
		let rightPupil = getRightEyePupil(slave);
		if (rule.pupil === "natural") {
			leftPupil = getGeneticEyeColor(slave, "left", "pupil");
			rightPupil = getGeneticEyeColor(slave, "right", "pupil");
		} else if (rule.pupil) {
			leftPupil = rule.pupil;
			rightPupil = rule.pupil;
		}

		// sclera
		let leftSclera = getLeftEyeSclera(slave);
		let rightSclera = getRightEyeSclera(slave);
		if (rule.sclera === "natural") {
			leftSclera = getGeneticEyeColor(slave, "left", "sclera");
			rightSclera = getGeneticEyeColor(slave, "right", "sclera");
		} else if (rule.sclera) {
			leftSclera = rule.sclera;
			rightSclera = rule.sclera;
		}

		const leftNeedsChange = hasLeftEye(slave) &&
			(getLeftEyeColor(slave) !== leftIris || getLeftEyePupil(slave) !== leftPupil ||
				getLeftEyeSclera(slave) !== leftSclera);
		const rightNeedsChange = hasRightEye(slave) &&
			(getRightEyeColor(slave) !== rightIris || getRightEyePupil(slave) !== rightPupil ||
				getRightEyeSclera(slave) !== rightSclera);

		if (leftNeedsChange || rightNeedsChange) {
			if (leftNeedsChange) {
				setEyeColorFull(slave, leftIris, leftPupil, leftSclera, "left");
			}
			if (rightNeedsChange) {
				setEyeColorFull(slave, rightIris, rightPupil, rightSclera, "right");
			}

			cashX(forceNeg(V.modCost), "slaveMod", slave);
			const lensDesc = [];
			if (rule.iris) {
				if (hasBothEyes(slave)) {
					lensDesc.push(`${leftIris === rightIris ? leftIris : (rightIris + " " + leftIris)} 虹膜`);
				} else {
					lensDesc.push(`一副${hasLeftEye(slave) ? leftIris : rightIris}的虹膜`);
				}
			}
			if (rule.pupil) {
				if (hasBothEyes(slave)) {
					lensDesc.push(`${leftPupil === rightPupil ? leftPupil : (rightPupil + " " + leftPupil)} 瞳孔`);
				} else {
					lensDesc.push(`一个${hasLeftEye(slave) ? leftPupil : rightPupil}的瞳孔`);
				}
			}
			if (rule.sclera) {
				if (hasBothEyes(slave)) {
					lensDesc.push(`${leftSclera === rightSclera ? leftSclera : (rightSclera + " " + leftSclera)} 巩膜`);
				} else {
					lensDesc.push(`一层${hasLeftEye(slave) ? leftSclera : rightSclera}的巩膜`);
				}
			}
			const lens = toSentence(lensDesc);
			message(`${slave.slaveName}已被给予${hasBothEyes(slave) ? `contact lenses` : `a contact lens`} with ${lens}.`, [sourceRecord.iris, sourceRecord.pupil, sourceRecord.sclera]);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessStyle(slave, rule) {
		processEyeColor(slave, rule);

		if (rule.makeup !== undefined && (rule.makeup !== null)) {
			if (slave.makeup !== rule.makeup) {
				slave.makeup = rule.makeup;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName} 已被分配标准妆容。`, sourceRecord.makeup);
			}
		}

		if (hasAnyArms(slave)) {
			if (rule.nails !== undefined && (rule.nails !== null)) {
				if (slave.nails !== rule.nails) {
					slave.nails = rule.nails;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName} 已被分配标准指甲。`, sourceRecord.nails);
				}
			}
		}

		if (rule.hColor !== undefined && (rule.hColor !== null)) {
			if (slave.bald !== 1) {
				if (slave.hColor !== rule.hColor) {
					slave.hColor = rule.hColor;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的头发被染成了${rule.hColor}。`, sourceRecord.hColor);
				}
			}
		}

		if (rule.hornColor !== undefined && (rule.hornColor !== null)) {
			if (slave.horn !== "none") {
				if (slave.hornColor !== rule.hornColor) {
					slave.hornColor = rule.hornColor;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的角被染成了${rule.hornColor}。`, sourceRecord.hornColor);
				}
			}
		}

		if (rule.hStyle !== undefined && (rule.hStyle !== null)) {
			if (slave.bald !== 1) {
				if (slave.hStyle !== rule.hStyle) {
					slave.hStyle = rule.hStyle;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					if (rule.hStyle === "shaved") {
						slave.hLength = 0;
						message(`${slave.slaveName}的头发被剃光了。`, sourceRecord.hStyle);
					} else {
						let m = `${slave.slaveName}的发型被重新打理了`;
						// Cut hair if needed
						for (const style of App.Medicine.Modification.hairStyles.Cut) {
							if (style.value === rule.hStyle) {
								if (slave.hLength > style.hLength) {
									slave.hLength = style.hLength;
									m += ` and shortened`;
								}
								break;
							}
						}
						message(`${m}.`, sourceRecord.hStyle);
					}
				}
			}
		}

		if (rule.hLength !== undefined && (rule.hLength !== null)) {
			if (slave.bald !== 1) {
				if (slave.hLength !== rule.hLength) {
					if (slave.hLength > rule.hLength) {
						cashX(forceNeg(V.modCost), "slaveMod", slave);
						message(`${slave.slaveName}的头发已被剪；它 `, sourceRecord.hLength);
					} else {
						cashX(forceNeg(V.modCost * Math.trunc((rule.hLength - slave.hLength) / 10)), "slaveMod", slave);
						message(`${slave.slaveName} 已接了发；${his} 头发 `, sourceRecord.hLength);
					}
					r += `现在有${lengthToEitherUnit(rule.hLength)}那么长。`;
					slave.hLength = rule.hLength;
				}
			}
		}

		if (rule.haircuts !== undefined && (rule.haircuts !== null)) {
			if (slave.bald !== 1) {
				if (rule.haircuts === 1 && slave.haircuts !== 1) {
					message(`${slave.slaveName}的头发此后将保持在${lengthToEitherUnit(slave.hLength)}长。`, sourceRecord.haircuts);
					slave.haircuts = 1;
				} else if (rule.haircuts === 0 && slave.haircuts !== 0) {
					message(`${slave.slaveName}的头发将不再保持这个长度。`, sourceRecord.haircuts);
					slave.haircuts = 0;
				}
			}
		}

		if (rule.eyebrowHColor !== undefined && (rule.eyebrowHColor !== null)) {
			if (slave.eyebrowHStyle !== "bald" && slave.eyebrowHStyle !== "hairless") {
				if (slave.eyebrowHColor !== rule.eyebrowHColor) {
					slave.eyebrowHColor = rule.eyebrowHColor;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛（如果有的话）已经染成了${rule.eyebrowHColor}。`, sourceRecord.eyebrowHColor);
				}
			}
		}

		if (rule.eyebrowHStyle !== undefined && (rule.eyebrowHStyle !== null)) {
			if (slave.eyebrowHStyle !== "bald" && slave.eyebrowHStyle !== "hairless") {
				if (slave.eyebrowHStyle !== rule.eyebrowHStyle) {
					slave.eyebrowHStyle = rule.eyebrowHStyle;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛已重新造型；现在是${rule.eyebrowHStyle}。`, sourceRecord.eyebrowHStyle);
				}
			}
		}

		if (rule.eyebrowFullness !== undefined && (rule.eyebrowFullness !== null)) {
			if (slave.eyebrowHStyle !== "bald" && slave.eyebrowHStyle !== "hairless") {
				if (slave.eyebrowFullness !== rule.eyebrowFullness) {
					slave.eyebrowFullness = rule.eyebrowFullness;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛粗细已经调整；现在眉毛是${rule.eyebrowFullness}。`, sourceRecord.eyebrowFullness);
				}
			}
		}

		if (rule.pubicHColor !== undefined && (rule.pubicHColor !== null)) {
			if (slave.pubicHStyle !== "bald" && slave.pubicHStyle !== "hairless") {
				if (slave.pubicHColor !== rule.pubicHColor) {
					slave.pubicHColor = rule.pubicHColor;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的阴毛（如有）已被染成${rule.pubicHColor}。`, sourceRecord.pubicHColor);
				}
			}
		}

		if (rule.pubicHStyle !== undefined && (rule.pubicHStyle !== null)) {
			if (slave.pubicHStyle !== "bald" && slave.pubicHStyle !== "hairless") {
				if (slave.pubicHStyle !== rule.pubicHStyle) {
					slave.pubicHStyle = rule.pubicHStyle;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的阴毛已经重新修整过，现在是${rule.pubicHStyle}。`, sourceRecord.pubicHStyle);
				}
			}
		}

		if (rule.underArmHColor !== undefined && (rule.underArmHColor !== null)) {
			if (slave.underArmHStyle !== "bald" && slave.underArmHStyle !== "hairless") {
				if (slave.underArmHColor !== rule.underArmHColor) {
					slave.underArmHColor = rule.underArmHColor;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的腋毛，如果有的话，已被染成${rule.underArmHColor}。`, sourceRecord.underArmHColor);
				}
			}
		}

		if (rule.underArmHStyle !== undefined && (rule.underArmHStyle !== null)) {
			if (slave.underArmHStyle !== "bald" && slave.underArmHStyle !== "hairless") {
				if (slave.underArmHStyle !== rule.underArmHStyle) {
					slave.underArmHStyle = rule.underArmHStyle;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的腋毛已被重新造型；现在是${rule.underArmHStyle}。`, sourceRecord.underArmHStyle);
				}
			}
		}

		if (rule.eyebrowHColor !== undefined && (rule.eyebrowHColor !== null)) {
			if (slave.eyebrowHStyle !== "bald") {
				if (slave.eyebrowHColor !== rule.eyebrowHColor) {
					slave.eyebrowHColor = rule.eyebrowHColor;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛（如果有的话）已经染成了${rule.eyebrowHColor}。`, sourceRecord.eyebrowHColor);
				}
			}
		}

		if (rule.eyebrowHStyle !== undefined && (rule.eyebrowHStyle !== null)) {
			if (slave.eyebrowHStyle !== "bald") {
				if (slave.eyebrowHStyle !== rule.eyebrowHStyle) {
					slave.eyebrowHStyle = rule.eyebrowHStyle;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛已重新造型；现在是${rule.eyebrowHStyle}。`, sourceRecord.eyebrowHStyle);
				}
			}
		}

		if (rule.eyebrowFullness !== undefined && (rule.eyebrowFullness !== null)) {
			if (slave.eyebrowHStyle !== "bald") {
				if (slave.eyebrowFullness !== rule.eyebrowFullness) {
					slave.eyebrowFullness = rule.eyebrowFullness;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛已重新修形；现在是${rule.eyebrowFullness}。`, sourceRecord.eyebrowFullness);
				}
			}
		}

		if (rule.markings !== undefined && (rule.markings !== null)) {
			if (slave.markings === "beauty mark" && (rule.markings === "remove beauty marks" || rule.markings === "remove both")) {
				message(`${slave.slaveName}的美人痣已被去除。`, sourceRecord.markings);
				slave.markings = "none";
				cashX(forceNeg(V.modCost), "slaveMod", slave);
			}
			if (slave.markings === "birthmark" && (rule.markings === "remove birthmarks" || rule.markings === "remove both")) {
				message(`${slave.slaveName}的胎记已被漂白去除。`, sourceRecord.markings);
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				slave.markings = "none";
			}
		}

		if (rule.skinColor !== undefined && rule.skinColor !== null && rule.skinColor !== slave.skin) {
			if (rule.skinColor === "natural") {
				if (slave.skin !== slave.origSkin) {
					slave.skin = slave.origSkin;
					message(`${slave.slaveName}的肤色已恢复为${slave.origSkin}。`, sourceRecord.skinColor);
				}
			} else {
				slave.skin = rule.skinColor;
				message(`${slave.slaveName}的肤色已设为${rule.skinColor}。`, sourceRecord.skinColor);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPiercings(slave, rule) {
		if (rule.piercing.nipple.weight !== undefined && (rule.piercing.nipple.weight !== null)) {
			if (slave.piercing.nipple.weight !== rule.piercing.nipple.weight) {
				if (rule.piercing.nipple.weight === 0) {
					slave.piercing.nipple.weight = 0;
					message(`${slave.slaveName}的乳头穿刺已被移除。`, sourceRecord.piercing.nipple.weight);
				} else if (slave.nipples !== "fuckable") {
					slave.piercing.nipple.weight = rule.piercing.nipple.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName} 的乳头已被穿刺。`, sourceRecord.piercing.nipple.weight);
				} else {
					message(`${slave.slaveName}的乳头是内陷的，无法被穿刺。`, sourceRecord.piercing.nipple.weight);
				}
			}
		}

		if (rule.piercing.areola.weight !== undefined && (rule.piercing.areola.weight !== null)) {
			if (slave.piercing.areola.weight !== rule.piercing.areola.weight) {
				if (rule.piercing.areola.weight === 0) {
					slave.piercing.areola.weight = 0;
					message(`${slave.slaveName}的乳晕穿孔已被移除。`, sourceRecord.piercing.areola.weight);
				} else {
					slave.piercing.areola.weight = rule.piercing.areola.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName} 的乳晕已打上钉式穿孔。`, sourceRecord.piercing.areola.weight);
				}
			}
		}

		if (rule.piercing.genitals.weight !== undefined && (rule.piercing.genitals.weight !== null)) {
			if (slave.piercing.genitals.weight !== rule.piercing.genitals.weight) {
				if (rule.piercing.genitals.weight === 0) {
					slave.piercing.genitals.weight = 0;
					slave.piercing.genitals.smart = false;
					if (slave.dick > 0) {
						message(`${slave.slaveName}的系带穿孔已被移除。`, sourceRecord.piercing.genitals.weight);
					} else {
						message(`${slave.slaveName}的阴蒂穿刺已被移除。`, sourceRecord.piercing.genitals.weight);
					}
				} else if ((slave.vagina !== -1) || (slave.dick !== 0)) {
					slave.piercing.genitals.weight = rule.piercing.genitals.weight;
					cashX(forceNeg(V.SPcost), "slaveMod", slave);
					if (slave.dick > 0) {
						message(`${slave.slaveName}的阴茎系带穿了孔。`, sourceRecord.piercing.genitals.weight);
					} else {
						message(`${slave.slaveName} 的阴蒂已被穿刺。`, sourceRecord.piercing.genitals.weight);
					}
				}
			}
		}

		if (slave.vagina !== -1) {
			if (rule.piercing.vagina.weight !== undefined && (rule.piercing.vagina.weight !== null)) {
				if (slave.piercing.vagina.weight !== rule.piercing.vagina.weight) {
					if (rule.piercing.vagina.weight === 0) {
						slave.piercing.vagina.weight = 0;
						message(`${slave.slaveName}的阴唇穿孔已被移除。`, sourceRecord.piercing.vagina.weight);
					} else {
						slave.piercing.vagina.weight = rule.piercing.vagina.weight;
						cashX(forceNeg(V.modCost), "slaveMod", slave);
						message(`${slave.slaveName}的阴唇穿了孔。`, sourceRecord.piercing.vagina.weight);
					}
				}
			}
		}

		if (slave.dick > 0) {
			if (rule.piercing.dick.weight !== undefined && (rule.piercing.dick.weight !== null)) {
				if (slave.piercing.dick.weight !== rule.piercing.dick.weight) {
					if (rule.piercing.dick.weight === 0) {
						slave.piercing.dick.weight = 0;
						message(`${slave.slaveName}的阴茎穿刺已经移除。`, sourceRecord.piercing.dick.weight);
					} else {
						slave.piercing.dick.weight = rule.piercing.dick.weight;
						cashX(forceNeg(V.modCost), "slaveMod", slave);
						message(`${slave.slaveName}的阴茎体穿了孔。`, sourceRecord.piercing.dick.weight);
					}
				}
			}
		}

		if (rule.piercing.genitals.smart !== undefined && rule.piercing.genitals.smart !== null) {
			if (slave.piercing.genitals.smart !== rule.piercing.genitals.smart) {
				if (rule.piercing.genitals.smart === false) {
					slave.piercing.genitals.smart = false;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的${slave.dick > 0 ? "frenulum" : "clit"}穿刺的智能振动功能已被移除。`, sourceRecord.piercing.genitals.smart);
				} else if (slave.piercing.genitals.weight) {
					slave.piercing.genitals.smart = true;
					cashX(forceNeg(V.SPcost), "slaveMod", slave);
					slave.clitSetting = "all";
					message(`${slave.slaveName}的${slave.dick > 0 ? "frenulum" : "clit"}穿刺已升级为智能震动功能。`, sourceRecord.piercing.genitals.smart);
				}
			}
		}

		if (rule.piercing.anus.weight !== undefined && (rule.piercing.anus.weight !== null)) {
			if (slave.piercing.anus.weight !== rule.piercing.anus.weight) {
				if (rule.piercing.anus.weight === 0) {
					slave.piercing.anus.weight = 0;
					message(`${slave.slaveName}的肛门穿孔已被移除。`, sourceRecord.piercing.anus.weight);
				} else {
					slave.piercing.anus.weight = rule.piercing.anus.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的肛门已被穿孔。`, sourceRecord.piercing.anus.weight);
				}
			}
		}

		if (rule.piercing.lips.weight !== undefined && (rule.piercing.lips.weight !== null)) {
			if (slave.piercing.lips.weight !== rule.piercing.lips.weight) {
				if (rule.piercing.lips.weight === 0) {
					slave.piercing.lips.weight = 0;
					message(`${slave.slaveName}的唇部穿孔已被移除。`, sourceRecord.piercing.lips.weight);
				} else {
					slave.piercing.lips.weight = rule.piercing.lips.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的嘴唇穿了孔。`, sourceRecord.piercing.lips.weight);
				}
			}
		}

		if (rule.piercing.tongue.weight !== undefined && (rule.piercing.tongue.weight !== null)) {
			if (slave.piercing.tongue.weight !== rule.piercing.tongue.weight) {
				if (rule.piercing.tongue.weight === 0) {
					slave.piercing.tongue.weight = 0;
					message(`${slave.slaveName}的舌部穿刺已经移除。`, sourceRecord.piercing.tongue.weight);
				} else {
					slave.piercing.tongue.weight = rule.piercing.tongue.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的舌头穿了孔。`, sourceRecord.piercing.tongue.weight);
				}
			}
		}

		if (rule.piercing.ear.weight !== undefined && (rule.piercing.ear.weight !== null)) {
			if (slave.piercing.ear.weight !== rule.piercing.ear.weight) {
				if (rule.piercing.ear.weight === 0) {
					slave.piercing.ear.weight = 0;
					message(`${slave.slaveName}的耳部穿孔已被移除。`, sourceRecord.piercing.ear.weight);
				} else {
					slave.piercing.ear.weight = rule.piercing.ear.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的耳朵穿了孔。`, sourceRecord.piercing.ear.weight);
				}
			}
		}

		if (rule.piercing.nose.weight !== undefined && (rule.piercing.nose.weight !== null)) {
			if (slave.piercing.nose.weight !== rule.piercing.nose.weight) {
				if (rule.piercing.nose.weight === 0) {
					slave.piercing.nose.weight = 0;
					message(`${slave.slaveName}的鼻部穿孔已被移除。`, sourceRecord.piercing.nose.weight);
				} else {
					slave.piercing.nose.weight = rule.piercing.nose.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的鼻子穿了孔。`, sourceRecord.piercing.nose.weight);
				}
			}
		}

		if (rule.piercing.eyebrow.weight !== undefined && (rule.piercing.eyebrow.weight !== null)) {
			if (slave.piercing.eyebrow.weight !== rule.piercing.eyebrow.weight) {
				if (rule.piercing.eyebrow.weight === 0) {
					slave.piercing.eyebrow.weight = 0;
					message(`${slave.slaveName}的眉部穿孔已被移除。`, sourceRecord.piercing.eyebrow.weight);
				} else {
					slave.piercing.eyebrow.weight = rule.piercing.eyebrow.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的眉毛穿了孔。`, sourceRecord.piercing.eyebrow.weight);
				}
			}
		}

		if (rule.piercing.navel.weight !== undefined && (rule.piercing.navel.weight !== null)) {
			if (slave.piercing.navel.weight !== rule.piercing.navel.weight) {
				if (rule.piercing.navel.weight === 0) {
					slave.piercing.navel.weight = 0;
					message(`${slave.slaveName}的肚脐穿孔已被移除。`, sourceRecord.piercing.navel.weight);
				} else {
					slave.piercing.navel.weight = rule.piercing.navel.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的肚脐穿了孔。`, sourceRecord.piercing.navel.weight);
				}
			}
		}

		if (rule.piercing.corset.weight !== undefined && (rule.piercing.corset.weight !== null)) {
			if (slave.piercing.corset.weight !== rule.piercing.corset.weight) {
				if (rule.piercing.corset.weight === 0) {
					slave.piercing.corset.weight = 0;
					message(`${slave.slaveName}的束腰穿孔已被移除。`, sourceRecord.piercing.corset.weight);
				} else {
					slave.piercing.corset.weight = rule.piercing.corset.weight;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}被施以一套束身衣式穿刺。`, sourceRecord.piercing.corset.weight);
				}
			}
		}

		for (const p in slave.piercing) {
			if (slave.piercing[p].weight) {
				if (rule.piercing[p].desc !== undefined && (rule.piercing[p].desc !== null)) {
					if (slave.piercing[p].desc !== rule.piercing[p].desc) {
						if (rule.piercing[p].desc === "") {
							message(`${slave.slaveName} 的${p}穿孔将使用默认设计。`, sourceRecord.piercing[p].desc);
						} else {
							message(`${slave.slaveName}的${p}穿环已换成不同的款式。`, sourceRecord.piercing[p].desc);
						}
						slave.piercing[p].desc = rule.piercing[p].desc;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessSmartPiercings(slave, rule) {
		const hasSmartVibe = dildoVibeLevel(slave) > 1 || slave.dickAccessory === "smart bullet vibrator";
		const smartThing = (slave.piercing.genitals.smart) ? "smart piercing" : "smart vibrator";
		if (slave.piercing.genitals.smart || hasSmartVibe) {
			if (rule.clitSetting !== undefined && rule.clitSetting !== null) {
				let fetish = rule.clitSetting;
				if (fetish === "random") {
					/** @type {FC.SmartPiercingSetting[]} */
					let choices = ["vanilla", "oral", "anal", "boobs", "submissive", "dom", "humiliation", "masochist", "sadist"];
					if (V.seePreg) { choices.push("pregnancy"); }
					if (V.seeBestiality) { choices.push("bestiality"); }
					fetish = either(...choices);
				}
				// check if already full fetish
				// FIXME - this is wrong for some cases; see smartPiercingReinforcesFetish
				if (slave.fetish !== fetish || slave.fetishStrength < 100) {
					// Set the smart thingy to the correct fetish
					if (slave.clitSetting !== fetish) {
						slave.clitSetting = fetish;
						message(`${slave.slaveName}的${smartThing}已设置为${slave.clitSetting}。`, sourceRecord.clitSetting);
					}
					// We haven'尚未达到完全恋物，不要't allow changing to something else
					return;
				}
			}
			if (rule.clitSettingXY !== undefined && (rule.clitSettingXY !== null)) {
				if (slave.attrXY < rule.clitSettingXY) {
					if (slave.clitSetting !== "men") {
						message(`${slave.slaveName}的${smartThing}已被设定为增强对男性的吸引力。`, sourceRecord.clitSettingXY);
					}
					slave.clitSetting = "men";
					return;
				} else if (slave.attrXY >= rule.clitSettingXY + 10 && rule.clitSettingXY <= 90) {
					if (slave.clitSetting !== "anti-men") {
						message(`${slave.slaveName}的${smartThing}已被设定为抑制对男性的吸引力。`, sourceRecord.clitSettingXY);
					}
					slave.clitSetting = "anti-men";
					return;
				}
			}
			if (rule.clitSettingXX !== undefined && (rule.clitSettingXX !== null)) {
				if (slave.attrXX < rule.clitSettingXX) {
					if (slave.clitSetting !== "women") {
						message(`${slave.slaveName}的${smartThing}已被设定为增强对女性的吸引力。`, sourceRecord.clitSettingXX);
					}
					slave.clitSetting = "women";
					return;
				} else if (slave.attrXX >= rule.clitSettingXX + 10 && rule.clitSettingXX <= 90) {
					if (slave.clitSetting !== "anti-women") {
						message(`${slave.slaveName}的${smartThing}已被设定为抑制对女性的吸引力。`, sourceRecord.clitSettingXX);
					}
					slave.clitSetting = "anti-women";
					return;
				}
			}
			if (rule.clitSettingEnergy !== undefined && (rule.clitSettingEnergy !== null)) {
				if (slave.energy < rule.clitSettingEnergy) {
					if (slave.clitSetting !== "all") {
						message(`${slave.slaveName} 的${smartThing}已设定为增强性欲。`, sourceRecord.clitSettingEnergy);
					}
					slave.clitSetting = "all";
					return;
				} else if (slave.energy >= rule.clitSettingEnergy + 10 && rule.clitSettingEnergy <= 90) {
					if (slave.clitSetting !== "none") {
						message(`${slave.slaveName} 的${smartThing}已设定为抑制性欲。`, sourceRecord.clitSettingEnergy);
					}
					slave.clitSetting = "none";
					return;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessTattoos(slave, rule) {
		if (rule.boobsTat !== undefined && (rule.boobsTat !== null)) {
			if (slave.boobsTat !== rule.boobsTat) {
				slave.boobsTat = rule.boobsTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的胸部已被纹身。`, sourceRecord.boobsTat);
			}
		}

		if (rule.buttTat !== undefined && (rule.buttTat !== null)) {
			if (slave.buttTat !== rule.buttTat) {
				slave.buttTat = rule.buttTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的臀部已被纹身。`, sourceRecord.buttTat);
			}
		}

		if (rule.vaginaTat !== undefined && (rule.vaginaTat !== null)) {
			if (slave.vaginaTat !== rule.vaginaTat) {
				slave.vaginaTat = rule.vaginaTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的腹部已被纹身。`, sourceRecord.vaginaTat);
			}
		}

		if (slave.dick > 0) {
			if (rule.dickTat !== undefined && (rule.dickTat !== null)) {
				if (slave.dickTat !== rule.dickTat) {
					slave.dickTat = rule.dickTat;
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的阴茎上纹了身。`, sourceRecord.dickTat);
				}
			}
		}

		if (rule.lipsTat !== undefined && (rule.lipsTat !== null)) {
			if (slave.lipsTat !== rule.lipsTat) {
				slave.lipsTat = rule.lipsTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的脸上纹了身。`, sourceRecord.lipsTat);
			}
		}

		if (rule.anusTat !== undefined && (rule.anusTat !== null)) {
			if (slave.anusTat !== rule.anusTat) {
				slave.anusTat = rule.anusTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的肛门已被改造。`, sourceRecord.anusTat);
			}
		}

		if (rule.backTat !== undefined && (rule.backTat !== null)) {
			if (slave.backTat !== rule.backTat) {
				slave.backTat = rule.backTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的背部已被纹身。`, sourceRecord.backTat);
			}
		}

		if (rule.shouldersTat !== undefined && (rule.shouldersTat !== null)) {
			if (slave.shouldersTat !== rule.shouldersTat) {
				slave.shouldersTat = rule.shouldersTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的肩膀上纹了身。`, sourceRecord.shouldersTat);
			}
		}

		if (rule.armsTat !== undefined && (rule.armsTat !== null)) {
			if (hasAnyArms(slave) && slave.armsTat !== rule.armsTat) {
				slave.armsTat = rule.armsTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				let m = `${slave.slaveName}'s `;
				if (hasBothArms(slave)) {
					m += `arms have`;
				} else {
					m += `arm has`;
				}
				message(`${m} been tattooed.`, sourceRecord.armsTat);
			}
		}

		if (rule.legsTat !== undefined && (rule.legsTat !== null)) {
			if (slave.legsTat !== rule.legsTat) {
				slave.legsTat = rule.legsTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的腿上纹了身。`, sourceRecord.legsTat);
			}
		}

		if (rule.stampTat !== undefined && (rule.stampTat !== null)) {
			if (slave.stampTat !== rule.stampTat) {
				slave.stampTat = rule.stampTat;
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				message(`${slave.slaveName}的下背部已纹身。`, sourceRecord.stampTat);
			}
		}
		if (rule.birthsTat !== undefined && (rule.birthsTat !== null)) {
			if (rule.birthsTat === "remove") {
				if (slave.birthsTat > 0) {
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的生育计数标记已被移除。`, sourceRecord.birthsTat);
				} else if (slave.birthsTat > -1) {
					message(`${slave.slaveName} 每次分娩将不再被纹身。`, sourceRecord.birthsTat);
				}
				slave.birthsTat = -1;
			} else if (rule.birthsTat === "tally") {
				if (slave.birthsTat < 0) {
					message(`${slave.slaveName} 每次分娩都会被纹身。`, sourceRecord.birthsTat);
					slave.birthsTat = 0;
				}
			} else if (rule.birthsTat === "total tally") {
				if (slave.birthsTat < 0 && (slave.counter.births > 0)) {
					message(`${slave.slaveName} 身上纹有总生育数 ${his}（${slave.counter.births}）。`, sourceRecord.birthsTat);
					slave.birthsTat = slave.counter.births;
				} else if (slave.birthsTat >= 0 && (slave.birthsTat !== slave.counter.births)) {
					message(`${slave.slaveName}被纹上了额外的计数标记，以与${his}的总生育数（${slave.counter.births}）相符。`, sourceRecord.birthsTat);
					slave.birthsTat = slave.counter.births;
				}
			}
		}
		if (rule.abortionTat !== undefined && (rule.abortionTat !== null)) {
			if (rule.abortionTat === "remove") {
				if (slave.abortionTat > 0) {
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					message(`${slave.slaveName}的堕胎计数标记已被移除。`, sourceRecord.abortionTat);
				} else if (slave.abortionTat > -1) {
					message(`${slave.slaveName}不会再因每次堕胎和流产而被纹身。`, sourceRecord.abortionTat);
				}
				slave.abortionTat = -1;
			} else if (rule.abortionTat === "tally") {
				if (slave.abortionTat < 0) {
					message(`${slave.slaveName} 每次堕胎和流产都会被纹身。`, sourceRecord.abortionTat);
					slave.abortionTat = 0;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessBrands(slave, rule) {
		if (rule.autoBrand !== 1 || slave.health.condition <= -20) {
			return;
		}

		if (rule.brandTarget == null) {
			message(`${slave.slaveName}已被安排接受烙印，但尚未指定位置。`, sourceRecord.autoBrand);
			return;
		}
		if (rule.brandDesign == null) {
			message(`${slave.slaveName}已被安排接受烙印，但尚未指定图案。`, sourceRecord.autoBrand);
			return;
		}

		const brands = App.Medicine.Modification.brandRecord(slave);
		let brandPlace = "";
		let left;
		let right;

		// Brand location needs to be split into a left and right
		if (["ankles", "calves", "feet", "hands", "lower arms", "shoulders", "upper arms", "wrists", "cheeks", "ears", "buttocks", "breasts"].includes(rule.brandTarget)) {
			if (rule.brandTarget === "ankles") {
				left = "left ankle";
				right = "right ankle";
			} else if (rule.brandTarget === "calves") {
				left = "left calf";
				right = "right calf";
			} else if (rule.brandTarget === "feet") {
				left = "left foot";
				right = "right foot";
			} else if (rule.brandTarget === "hands") {
				left = "left hand";
				right = "right hand";
			} else if (rule.brandTarget === "lower arms") {
				left = "left lower arm";
				right = "right lower arm";
			} else if (rule.brandTarget === "shoulders") {
				left = "left shoulder";
				right = "right shoulder";
			} else if (rule.brandTarget === "upper arms") {
				left = "left upper arm";
				right = "right upper arm";
			} else if (rule.brandTarget === "wrists") {
				left = "left wrist";
				right = "right wrist";
			} else if (rule.brandTarget === "cheeks") {
				left = "left cheek";
				right = "right cheek";
			} else if (rule.brandTarget === "ears") {
				left = "left ear";
				right = "right ear";
			} else if (rule.brandTarget === "buttocks") {
				left = "left buttock";
				right = "right buttock";
			} else if (rule.brandTarget === "breasts") {
				left = "left breast";
				right = "right breast";
			}
			if (rule.brandDesign !== brands[left] && rule.brandDesign !== brands[right]) {
				brandPlace = "both";
			} else if (rule.brandDesign !== brands[left]) {
				brandPlace = "left";
			} else if (rule.brandDesign !== brands[right]) {
				brandPlace = "right";
			}

			// Check for amputations:
			if (["upper arms", "lower arms", "wrists", "hands"].includes(rule.brandTarget)) {
				// Arms
				if (!hasAnyArms(slave)) {
					brandPlace = "";
				} else if (!hasLeftArm(slave)) {
					if (brandPlace === "both") {
						brandPlace = "right";
					}
					if (brandPlace === "left") {
						brandPlace = "";
					}
				} else if (!hasRightArm(slave)) {
					if (brandPlace === "both") {
						brandPlace = "left";
					}
					if (brandPlace === "right") {
						brandPlace = "";
					}
				}
			} else if (["thighs", "calves", "ankles", "feet"].includes(rule.brandTarget)) {
				// Legs
				if (!hasAnyLegs(slave)) {
					brandPlace = "";
				} else if (!hasLeftLeg(slave)) {
					if (brandPlace === "both") {
						brandPlace = "right";
					}
					if (brandPlace === "left") {
						brandPlace = "";
					}
				} else if (!hasRightLeg(slave)) {
					if (brandPlace === "both") {
						brandPlace = "left";
					}
					if (brandPlace === "right") {
						brandPlace = "";
					}
				}
			} else if (["ears"].includes(rule.brandTarget)) {
				// Ears
				if (slave.earShape === "none") {
					brandPlace = "";
				}
			}

			// Brand location does NOT need to be split into a left and right, (and may or may not contain left OR right already.)
		} else if (brands[rule.brandTarget] !== rule.brandDesign) {
			if (
				(!hasLeftArm(slave) && ["left upper arm", "left lower arm", "left wrist", "left hand"].includes(rule.brandTarget)) ||
				(!hasRightArm(slave) && ["right upper arm", "right lower arm", "right wrist", "right hand"].includes(rule.brandTarget)) ||
				(!hasLeftLeg(slave) && ["left thigh", "left calf", "left ankle", "left foot"].includes(rule.brandTarget)) ||
				(!hasRightLeg(slave) && ["right thigh", "right calf", "right ankle", "right foot"].includes(rule.brandTarget)) ||
				(slave.earShape === "none" && ["left ear"].includes(rule.brandTarget)) ||
				(slave.earShape === "none" && ["right ear"].includes(rule.brandTarget))
			) {
				brandPlace = "";
			} else {
				brandPlace = "anywhere";
			}
		}

		// Apply brands:
		if (["left", "right", "anywhere"].includes(brandPlace)) {
			healthDamage(slave, 10);
			let m = `${slave.slaveName} 被烙印在 `;
			if (brandPlace === "left") {
				App.Medicine.Modification.addBrand(slave, left, rule.brandDesign);
				m += `${left}`;
			} else if (brandPlace === "right") {
				App.Medicine.Modification.addBrand(slave, right, rule.brandDesign);
				m += `${right}`;
			} else if (brandPlace === "anywhere") {
				App.Medicine.Modification.addBrand(slave, rule.brandTarget, rule.brandDesign);
				m += `${rule.brandTarget}`;
			}
			message(`${m}，带着<span class="trust dec">恐惧</span>${slave.devotion < 18 ? `, <span class="devotion dec">regard,</span>` : ``} and <span class="health dec">health</span> consequences.`, sourceRecord.brandDesign);
			if (slave.devotion < 18) {
				slave.devotion -= 5;
			}
			slave.trust -= 5;
		} else if (brandPlace === "both") {
			App.Medicine.Modification.addBrand(slave, left, rule.brandDesign);
			App.Medicine.Modification.addBrand(slave, right, rule.brandDesign);
			healthDamage(slave, 20);
			message(`${slave.slaveName}的${rule.brandTarget}都被烙上了印记，<span class="trust dec">恐惧</span>${slave.devotion < 18 ? `, <span class="devotion dec">regard,</span>` : ``} and <span class="health dec">health</span> consequences.`, sourceRecord.brandDesign);
			if (slave.devotion < 18) {
				slave.devotion -= 10;
			}
			slave.trust -= 10;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPornFeedEnabled(slave, rule) {
		if (rule.pornFeed === undefined || rule.pornFeed == null) {
			return;
		}
		if (rule.pornFeed === slave.porn.feed) {
			return;
		}
		slave.porn.feed = rule.pornFeed;
		let yesNo = slave.porn.feed ? "are now" : "are no longer";
		if (slave.porn.feed === 0) {
			slave.porn.spending = 0;
		}
		message(`${slave.slaveName}性生活精彩集锦${yesNo}即将发布。`, sourceRecord.pornFeed);
	}

	/** @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPorn(slave, rule) {
		if ((rule.pornFameSpending !== undefined) && (rule.pornFameSpending !== null)) {
			if (slave.porn.prestige < 3) {
				if (slave.porn.spending !== rule.pornFameSpending) {
					slave.porn.spending = rule.pornFameSpending;
					message(`${slave.slaveName}的色情宣传已被更正。`, sourceRecord.pornFameSpending);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessLabel(slave, rule) {
		// mass removal of old tags, variant from '*' mask.
		if (rule.removeLabel !== null && rule.removeLabel === '*') {
			slave.custom.label = slave.custom.label.replace(/(?:\[.+\])+/, "");
			message(`所有${slave.slaveName}的标签都已移除。`, sourceRecord.removeLabel);
		}

		// mass removal of old tags, variant from GUI switch.
		if (rule.labelTagsClear === true) {
			slave.custom.label = slave.custom.label.replace(/(?:\[.+\])+/, "");
			message(`所有${slave.slaveName}的标签都已移除。`, sourceRecord.removeLabel);
		}

		// removing tags selected for removal.
		let removeTags = [];
		let i;
		if (rule.removeLabel != null && rule.removeLabel !== '') {
			removeTags = rule.removeLabel.split("|");
		}

		// finally adding new tags.
		let addTags = [];
		if (rule.label != null && rule.label !== '') {
			addTags = rule.label.split("|");
		}

		// Don't remove tags we re-add again anyway.
		removeTags = removeTags.filter(tag => !addTags.includes(tag));

		for (i in removeTags) {
			if (removeTags[i] !== null && removeTags[i] !== '' && slave.custom.label.includes(`[${removeTags[i]}]`)) {
				slave.custom.label = slave.custom.label.replace(`[${removeTags[i]}]`, "");
				message(`${slave.slaveName}'s tag [${removeTags[i]}] is removed.`, sourceRecord.removeLabel);
			}
		}

		for (i in addTags) {
			if (addTags[i] != null && addTags[i] !== '' && !slave.custom.label.includes(`[${addTags[i]}]`)) {
				slave.custom.label = `${slave.custom.label}[${addTags[i]}]`;
				message(`${slave.slaveName} has been tagged as ${addTags[i]}`, sourceRecord.label);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessReminder(slave, rule) {
		// make sure there is a reminder
		if (rule.createReminder != null && rule.createReminder !== '') {
			App.Reminders.add(rule.createReminder, V.week + 1, "Rules Assistant", slave.ID); // for now reminders are always for the week the RA triggers, i.e. next week
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessOther(slave, rule) {
		if (typeof (rule.pronoun) === "number" && isFinite(rule.pronoun) && slave.pronoun !== rule.pronoun) {
			slave.pronoun = rule.pronoun;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSetters} rule
	 */
	function ProcessPrompts(slave, rule) {
		/**
		 * @param {string[]} newPrompts
		 * @param {string[]} oldPrompts
		 */
		function promptsEqual(newPrompts, oldPrompts) {
			if (!rule.overridePrompts) { // if using append + no new prompts
				return oldPrompts.length === newPrompts.length && oldPrompts.every((value, idx) => value === newPrompts[idx]);
			}
			return newPrompts.slice(0).sort().toString() === oldPrompts.slice(0).sort().toString();
		}

		/**
		 * @param {"positive"|"negative"} promptField
		 */
		function assignPrompts(promptField) {
			let newPrompts;
			let oldPrompts;
			let override;

			if (rule.overridePrompts) {
				override = 'overwritten';
			} else {
				override = 'updated';
			}

			if (promptField === "positive") {
				newPrompts = rule.positivePrompt.split(/ *, */g);
				oldPrompts = slave.custom.aiPrompts?.positiveRA.split(/ *, */g) ?? [];
			} else {
				newPrompts = rule.negativePrompt.split(/ *, */g);
				oldPrompts = slave.custom.aiPrompts?.negativeRA.split(/ *, */g) ?? [];
			}
			if (promptsEqual(newPrompts, oldPrompts)) {
				return;
			}
			if (promptField === "positive" && rule.positivePrompt) {
				if (!slave.custom.aiPrompts) {
					slave.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts();
				}
				slave.custom.aiPrompts.positiveRA = newPrompts.toString();
				// toString is used partially as a lazy solution and as a way to differentiate prompts added by rules assistant
				message(`${slave.slaveName} has had positive prompts ${override}`, sourceRecord.positivePrompt);
			} else if (promptField === "negative" && rule.negativePrompt) {
				if (!slave.custom.aiPrompts) {
					slave.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts();
				}
				slave.custom.aiPrompts.negativeRA = newPrompts.toString();
				// toString is used partially as a lazy solution and as a way to differentiate prompts added by rules assistant
				message(`${slave.slaveName} has had negative prompts ${override}`, sourceRecord.negativePrompt);
			}
		}

		// custom prompts setup
		const hasPrompt = !!(rule.posePrompt || rule.expressionNegativePrompt || rule.expressionPositivePrompt || rule.positivePrompt || rule.negativePrompt || rule.facePrompt);
		if (hasPrompt && slave.custom.aiPrompts == null) {
			slave.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts();
		}

		// custom pose prompt
		if (rule.posePrompt != null && rule.posePrompt !== '') {
			if (slave.custom.aiPrompts.pose !== rule.posePrompt) {
				slave.custom.aiPrompts.pose = rule.posePrompt;
				message(`${slave.slaveName} has had ${his} posture set.`, sourceRecord.posePrompt);
			}
		}

		// custom expression positive prompt
		if (rule.expressionPositivePrompt != null && rule.expressionPositivePrompt !== '') {
			if (slave.custom.aiPrompts.expressionPositive !== rule.expressionPositivePrompt) {
				slave.custom.aiPrompts.expressionPositive = rule.expressionPositivePrompt;
				message(`${slave.slaveName} has had ${his} positive expression prompt set.`, sourceRecord.expressionPositivePromptPrompt);
			}
		}

		// custom expression negative prompt
		if (rule.expressionNegativePrompt != null && rule.expressionNegativePrompt !== '') {
			if (slave.custom.aiPrompts.expressionNegative !== rule.expressionNegativePrompt) {
				slave.custom.aiPrompts.expressionNegative = rule.expressionNegativePrompt;
				message(`${slave.slaveName} has had ${his} negative expression prompt set.`, sourceRecord.expressionNegativePromptPrompt);
			}
		}

		// custom positive prompts
		if (rule.positivePrompt == null) { rule.positivePrompt = ''; }
		assignPrompts("positive");

		// custom negative prompts
		if (rule.negativePrompt == null) { rule.negativePrompt = ''; }
		assignPrompts("negative");

		// custom face prompts
		if (rule.facePrompt == null) { rule.facePrompt = ''; }
		if (rule.facePrompt) {
			let override;
			if (rule.overridePrompts) {
				override = 'overwritten';
			} else {
				override = 'updated';
			}

			const newPrompts = rule.facePrompt.split(/ *, */g);
			const oldPrompts = slave.custom.aiPrompts?.facePromptRA.split(/ *, */g) ?? [];

			if (!promptsEqual(newPrompts, oldPrompts)) {
				if (!slave.custom.aiPrompts) {
					slave.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts();
				}
				slave.custom.aiPrompts.facePromptRA = newPrompts.toString();
				message(`${slave.slaveName} has had face prompts ${override}`, sourceRecord.facePrompt);
			}
		}

		// OpenPose set
		if (rule.openPoseType != null) {
			const c = slave.custom;

			if (rule.openPoseName == null) {
				if (c.aiPose) {
					message(`${slave.slaveName} 不再使用 OpenPose 进行姿势设定。`, sourceRecord.openPoseType);
				}
				c.aiPose = null;
				return;
			}

			if (!c.aiPose) {
				c.aiPose = new App.Entity.SlaveCustomAIPose();
				c.aiPose.type = rule.openPoseType;
			} else {
				c.aiPose.type = rule.openPoseType;
			}

			if (rule.openPoseType === 'Library') {
				if (c.aiPose.name === rule.openPoseName) { return; }
				message(`${slave.slaveName} 已使用 OpenPose Library 完成姿势设定。`, sourceRecord.openPoseName);
				c.aiPose.name = rule.openPoseName;
			} else {
				if (rule.openPoseName === '') {
					message(`${slave.slaveName} has NOT been posed with OpenPose ("Resource is missing").`, sourceRecord.openPoseName);
					c.aiPose = null;
				} else {
					let success;
					if (c.aiPose.filename === rule.openPoseName) { return; }
					// TODO: fetch cannot be used from a local file system to find files
					fetch(`resources/poses/${rule.openPoseName}.${c.aiPose.type.toLowerCase()}`)
						.then(r => {
							success = true;
							c.aiPose.filename = rule.openPoseName;
						}).catch(r => {
							success = false;
							c.aiPose = null;
						});
					if (!success) {
						message(`${slave.slaveName} has NOT been posed with OpenPose ("无法获取所请求的资源").`);
					} else {
						message(`${slave.slaveName} 已使用自定义 OpenPose 图像摆好姿势。`, sourceRecord.openPoseName);
					}
				}
			}
		}

		// auto generation exclusion set
		if (rule.aiAutoRegenExclude != null && slave.custom.aiAutoRegenExclude !== rule.aiAutoRegenExclude) {
			if (rule.aiAutoRegenExclude) {
				slave.custom.aiAutoRegenExclude = 1;
				message(`${slave.slaveName} 不会自动生成新图像`, sourceRecord.aiAutoRegenExclude);
			} else {
				slave.custom.aiAutoRegenExclude = 0;
				message(`${slave.slaveName} will have new images auto generated`, sourceRecord.aiAutoRegenExclude);
			}
		}
	}

	/**
	 * @param {string} text
	 * @param {string|string[]} [origin]
	 */
	function message(text, origin = null) {
		r += "<br>";
		if (origin) {
			if (_.isArray(origin)) {
				origin = removeDuplicates(origin.filter(v => !!v));
			}
			r += `[${origin}] `;
		} else {
			r += "[默认值] ";
		}
		r += text;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {boolean} create
	 * @returns {FC.RA.SlaveActions}
	 */
	function actionsObjectForSlave(slave, create) {
		const res = V.RAActions.slaves[slave.ID];
		if (res || !create) {
			return res;
		}
		V.RAActions.slaves[slave.ID] = {};
		return V.RAActions.slaves[slave.ID];
	}

	function removeActionsObjectIfEmpty(slave) {
		const obj = V.RAActions.slaves[slave.ID];
		if (!obj) {return;}
		if (Object.keys(obj).length === 0) {
			delete V.RAActions.slaves[slave.ID];
		}
	}
};


/**
 * @param {FC.SlaveState} slave
 */
globalThis.removeFromRulesToApplyOnce = function(slave) {
	for (const rule of Object.keys(V.rulesToApplyOnce)) {
		if (V.rulesToApplyOnce[rule].includes(slave.ID)) {
			V.rulesToApplyOnce[rule].deleteAll(slave.ID);
		}
	}
};
