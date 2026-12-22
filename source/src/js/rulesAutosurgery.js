globalThis.rulesAutosurgery = (function() {
	"使用严格模式";

	return rulesAutoSurgery;

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSurgerySettings} [overrideRules]
	 * @returns {string}
	 */
	function rulesAutoSurgery(slave, overrideRules) {
		let r = "";
		const surgeries = [];
		const thisSurgery = overrideRules || surgeryFromRules(slave);
		if (slave.health.health >= -20) {
			CommitSurgery(slave, thisSurgery, surgeries);
		}
		if (surgeries.length > 0) {
			r += `${capFirstChar(V.assistant.name)}，被命令实施手术，给${slave.slaveName} ${surgeries.length > 1 ? `${surgeries.length} surgeries` : '一次手术'}: <span class="lime">${capFirstChar(toSentence(surgeries))}。</span>`;
		}
		return r;
	}

	/**
	 * @param {FC.RA.RuleSetters[]} ruleset
	 * @returns {FC.RA.RuleSurgerySettings}
	 */
	function autoSurgerySelector(ruleset) {
		const surgery = App.RA.newRule.surgery();
		ruleset.forEach(rule => {
			return App.RA.ruleDeepAssign(surgery, rule.surgery, {}, "");
		});
		return surgery;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {FC.RA.RuleSurgerySettings}
	 */
	function surgeryFromRules(slave) {
		let thisSurgery = autoSurgerySelector(
			V.defaultRules
				.filter(x => ruleApplied(slave, x))
				.map(x => x.set));
		if ((thisSurgery.hips !== null) && (thisSurgery.butt !== null)) {
			if (slave.hips < -1) {
				if (App.Utils.distanceToRange(2, thisSurgery.butt) > 0) {
					thisSurgery.butt = App.Utils.makeRange(2, 2);
				}
			} else if (slave.hips < 0) {
				if (App.Utils.distanceToRange(4, thisSurgery.butt) > 0) {
					thisSurgery.butt = App.Utils.makeRange(4, 4);
				}
			} else if (slave.hips > 0) {
				if (App.Utils.distanceToRange(8, thisSurgery.butt) > 0) {
					thisSurgery.butt = App.Utils.makeRange(8, 8);
				}
			} else if (slave.hips > 1) {
				// true
			} else {
				if (App.Utils.distanceToRange(6, thisSurgery.butt) > 0) {
					thisSurgery.butt = App.Utils.makeRange(8, 6);
				}
			}
		}
		return thisSurgery;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.RA.RuleSurgerySettings} thisSurgery
	 * @param {string[]} surgeries
	 */
	function CommitSurgery(slave, thisSurgery, surgeries) {
		const {his, him} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

		/**
		 * @param {App.Medicine.Surgery.Procedure} proc
		 * @returns {Array<string>}
		 */
		function getDisabledReasons(proc) {
			return proc.disabledReasons(facilityControlledAspects);
		}

		/**
		 * Performs an individual surgery procedure
		 * @param {string} desc
		 * @param {slaveOperation | App.Medicine.Surgery.Procedure} proc
		 * @param {number} [healthCost=10] normal health cost,
		 */
		function commitProcedure(desc, proc, healthCost = 10) {
			if (slave.health.health >= -20) {
				let procedureApplied = true;
				if ((typeof proc) !== "function") {
					// @ts-ignore
					procedureApplied = getDisabledReasons(proc).length === 0;
				}
				if (procedureApplied) {
					surgeries.push(desc);
					if ((typeof proc) === "function") {
						// @ts-ignore
						proc(slave);
					} else {
						// @ts-ignore
						const result = App.Medicine.Surgery.apply(proc, V.cheatMode);
						const [diff,] = result;
						App.Utils.Diff.applyDiff(slave, diff);
					}

					cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
					surgeryDamage(slave, healthCost);
				}
			}
		}

		/**
		 * Performs an individual genenetic modification
		 * @param {string} desc
		 * @param {App.Medicine.Surgery.Procedure} procedure
		 */
		function geneModProcedure(desc, procedure) {
			if (slave.health.health >= 0) {
				surgeries.push(desc);
				const [diff, ] = App.Medicine.Surgery.apply(procedure, V.cheatMode === 1);
				App.Utils.Diff.applyDiff(slave, diff);
			}
		}

		/**
		 * Computes procedure efficiency for selecting the best one
		 * @param {App.Medicine.Surgery.Procedure} proc
		 */
		function procedureEfficiency(proc) {
			const value = typeof proc.changeValue === "number" ? Math.abs(proc.changeValue) : 1.;
			return (value / proc.cost + value / proc.healthCost);
		}

		/**
		 * @param {FC.SizingImplantTarget} bodyPart
		 * @param {!FC.NumericRange} range
		 * @param {FC.SizingImplantType[] | null} implantTypes
		 * @param {boolean} replaceImplants
		 */
		function bodyPartSizing(bodyPart, range, implantTypes, replaceImplants) {
			const current = App.Medicine.implantInfo(slave, bodyPart);
			const distance = App.Utils.distanceToRange(current.volume, range);
			const shallShrink = distance < 0;
			const shallGrow = distance > 0;
			const shallReplaceImplantType = replaceImplants && (current.volume > 0) &&
				(implantTypes !== null && !implantTypes.some(v => v === current.type));

			if (!shallShrink && !shallGrow && !shallReplaceImplantType) {
				return;
			}

			let surgeryOptions = App.Medicine.Surgery.sizingProcedures.bodyPart(bodyPart, slave, {
				allowedTypes: implantTypes ? new Set(implantTypes) : null,
				replace: shallReplaceImplantType,
				targetSize: range,
				facilityControlledAspects: facilityControlledAspects,
			});

			surgeryOptions = surgeryOptions
				.filter(surgery => getDisabledReasons(surgery).length === 0);
			if (!surgeryOptions.length) {
				return;
			}

			surgeryOptions.sort((a, b) => procedureEfficiency(b) - procedureEfficiency(a));

			const so = surgeryOptions[0];
			const surgeryResult = App.Medicine.Surgery.apply(so, false);
			if (!surgeryResult) {
				return;
			}

			const [diff, reaction] = surgeryResult;
			const result1 = reaction.reaction(slave, diff);
			const result2 = reaction.outro(slave, diff, result1);

			App.Utils.Diff.applyDiff(slave, diff);

			slave.devotion += result1.devotion + result2.devotion;
			slave.trust += result1.trust + result2.trust;

			// TODO: shortReaction and devotion/trust changes

			surgeries.push(`${so.description}`);
		}

		/**
		 *
		 * @param {string} label
		 * @param {"hips"|"shoulders"} target
		 */
		function pelvisShouldersImplants(label, target){
			const currentSize = slave[target];
			const currentImplantSize = slave[`${target}Implant`];
			const requestedSize = thisSurgery[target] ?? currentSize;
			if (currentSize === requestedSize) { return; } // nothing to do
			const change = (currentSize < requestedSize) ? 1 : -1; // 1 = broadening, -1 = narrowing
			/* OLD
			if (Math.abs(request) > 0) {
				if (Math.abs(request) < 2 || V.surgeryUpgrade) {
					commitProcedure(`对${request > 0 ? "broaden" : "narrow"} ${his} ${label}进行手术`,
						s => { s[target] += change; s[`${target}Implant`] += change; },
						40);
				}
			}
			*/
			if (currentImplantSize === 0 || V.surgeryUpgrade) { // Basic surgery can only apply the first level of hip implants
				commitProcedure(`对${change > 0 ? "broaden" : "narrow"} ${his} ${label}进行手术`,
					slave => {
						slave[target] += change;
						slave[`${target}Implant`] += change;
					},
					40);
			}
		}

		/**
		 * Corrects out of bounds hips and shoulder sizes
		 * @param {"hips"|"shoulders"} target
		 */
		function pelvisShouldersImplantsCleanup(target) {
			const sizeLimit = 2;
			const hipsBonus = 1;
			const startingPartSize = slave[target];

			// @ts-ignore
			slave[target] = Math.clamp(slave[target], -sizeLimit, target === 'shoulders' ? sizeLimit : sizeLimit + hipsBonus);
			if (slave[target] === startingPartSize) { return; }
			let implantOffset = slave[`${target}Implant`] - startingPartSize;
			slave[`${target}Implant`] = slave[target] + implantOffset;
		}


		if (slave.health.health < -20 && surgeries.length >= 3) {
			return `<span class='red'>要么这个奴隶病得很重，要么他们被安排接受两次以上的手术。</span>`;
		}

		// start with most damaging procedures

		if (V.geneticMappingUpgrade >= 2 && slave.indentureRestrictions === 0) {
			// No idea where NCS is right now but i don't think its far enough along right now to implement it
			/* if (thisSurgery.genes.NCS === 1 && slave.geneMods.NCS !== 1) {
				/*const ImmortalityTreatment = new App.Medicine.Surgery.Procedures.ncs(slave)
				surgeries.push(`通过手术改变${his}的遗传密码，以促使${his}的身体伸展`);
				App.Medicine.Surgery.apply(ImmortalityTreatment, V.cheatMode === 1);
			}*/
			if (thisSurgery.genes.aggressiveSperm === 1 && slave.geneMods.aggressiveSperm !== 1 && V.optimizedSpermFormula === 1) {
				geneModProcedure(`surgery to alter ${his} genetic code to encourage ${his} 使身体产生更具攻击性的精子细胞`,
					new App.Medicine.Surgery.Procedures.OptimizedSpermTreatment(slave));
			} else if (thisSurgery.genes.flavoring === 1 && slave.geneMods.flavoring !== 1 && V.bioEngineeredFlavoringResearch === 1) {
				geneModProcedure(`通过手术改变${his}的基因，使其能产出调味乳汁`,
					new App.Medicine.Surgery.Procedures.milkFlavoring(slave));
			} else if (thisSurgery.genes.immortality === 1 && slave.geneMods.immortality !== 1 && V.immortalityFormula === 1) {
				geneModProcedure(`surgery to alter ${his} 逆转并预防衰老的遗传密码，有效抵御年老带来的损耗`,
					new App.Medicine.Surgery.Procedures.ImmortalityTreatment(slave));
			} else if (thisSurgery.genes.livestock === 1 && slave.geneMods.livestock !== 1 && V.enhancedProductionFormula === 1) {
				geneModProcedure(`surgery to alter ${his} genetic code to encourage ${his} 使身体产生更多可出售的资源`,
					new App.Medicine.Surgery.Procedures.EnhancedProductionTreatment(slave));
			} else if (thisSurgery.genes.progenitor === 1 && slave.geneMods.progenitor !== 1 && V.optimizedBreedingFormula === 1) {
				geneModProcedure(`surgery to alter ${his} 使生育孩子的效率大幅提高的遗传密码`,
					new App.Medicine.Surgery.Procedures.OptimizedBreedingTreatment(slave));
			} else if (thisSurgery.genes.rapidCellGrowth === 1 && slave.geneMods.rapidCellGrowth !== 1 && V.RapidCellGrowthFormula === 1) {
				geneModProcedure(`通过手术改变${his}的遗传密码，以促使${his}的身体伸展`,
					new App.Medicine.Surgery.Procedures.ElasticityTreatment(slave));
			}

			for (const [key, obj] of App.Data.geneticQuirks) {
				if (obj.hasOwnProperty("requirements") && !obj.requirements || obj.restricted) {
					continue;
				}
				if (slave.health.health >= 0) {
					if (thisSurgery.genes[key] >= 2 && typeof slave.geneticQuirks[key] !== "string" && slave.geneticQuirks[key] < 2) {
						const add = new App.Medicine.Surgery.Procedures.AddGene(slave, key);
						geneModProcedure(`手术将 ${key} 添加到 ${his} 基因代码中`, add);
					} else if (thisSurgery.genes[key] === 0 && slave.geneticQuirks[key] !== 0 && V.geneticFlawLibrary === 1) {
						const remove = new App.Medicine.Surgery.Procedures.RemoveGene(slave, key, "");
						geneModProcedure(`通过手术从${his}的遗传密码中移除${key}`, remove);
					}
				}
			}
		}

		pelvisShouldersImplantsCleanup("hips");
		pelvisShouldersImplants("pelvis", "hips");

		pelvisShouldersImplantsCleanup("shoulders");
		pelvisShouldersImplants("shoulders", "shoulders");

		if (thisSurgery.eyes === 1 && anyVisionEquals(slave, 1)) {
			if (hasAnyNaturalEyes(slave)) {
				// possibly two surgeries at once, in turn health cost is halved
				if (getLeftEyeVision(slave) === 1) {
					commitProcedure(`手术矫正 ${his} 左眼视力`, s => {
						eyeSurgery(s, "left", "fix");
					}, 5);
				}
				if (getRightEyeVision(slave) === 1) {
					commitProcedure(`手术矫正 ${his} 右眼视力`, s => {
						eyeSurgery(s, "right", "fix");
					}, 5);
				}
			}
		} else if (thisSurgery.eyes === -1 && anyVisionEquals(slave, 2)) {
			if (hasAnyNaturalEyes(slave)) {
				// possibly two surgeries at once, in turn health cost is halved
				if (getLeftEyeVision(slave) === 2) {
					commitProcedure(`手术模糊 ${his} 左眼视力`, s => {
						eyeSurgery(s, "left", "blur");
					}, 5);
				}
				if (getRightEyeVision(slave) === 2) {
					commitProcedure(`手术模糊 ${his} 右眼视力`, s => {
						eyeSurgery(s, "right", "blur");
					}, 5);
				}
			}
		} else if (slave.heels === 1 && thisSurgery.heels === 1) {
			commitProcedure(`手术修复 ${his} 肌腱`, new App.Medicine.Surgery.Procedures.ReplaceTendons(slave));
		} else if (slave.heels === 0 && thisSurgery.heels === -1) {
			commitProcedure(`缩短${his}肌腱的手术`, new App.Medicine.Surgery.Procedures.ShortenTendons(slave));
		} else if (slave.hears === -1 && thisSurgery.hears === 0) {
			commitProcedure(`矫正${his}听力的手术`, new App.Medicine.Surgery.Procedures.EarFix(slave));
		} else if (slave.hears === 0 && thisSurgery.hears === -1) {
			commitProcedure(`减弱${his}听力的手术`, new App.Medicine.Surgery.Procedures.EarMuffle(slave));
		} else if (slave.smells === -1 && thisSurgery.smells === 0) {
			commitProcedure(`矫正${his}嗅觉的手术`, new App.Medicine.Surgery.Procedures.Resmell(slave));
		} else if (slave.smells === 0 && thisSurgery.smells === -1) {
			commitProcedure(`减弱${his}嗅觉的手术`, new App.Medicine.Surgery.Procedures.Desmell(slave));
		} else if (slave.tastes === -1 && thisSurgery.tastes === 0) {
			commitProcedure(`矫正${his}味觉的手术`, new App.Medicine.Surgery.Procedures.Retaste(slave));
		} else if (slave.tastes === 0 && thisSurgery.tastes === -1) {
			commitProcedure(`减弱${his}味觉的手术`, new App.Medicine.Surgery.Procedures.Detaste(slave));
		} else if (_.isNumber(thisSurgery.voice) && slave.voice !== thisSurgery.voice) {
			if (slave.electrolarynx !== 1 && thisSurgery.voice) {
				const voiceDifference = thisSurgery.voice - slave.voice;
				commitProcedure(`改变${(voiceDifference < 0) ? "lower" : "raise"}${his}声音的手术`, s => {
					s.voice += voiceDifference;
					s.voiceImplant += voiceDifference;
				});
			}
		}

		if (slave.lactation === 2 && thisSurgery.lactation === 0) {
			commitProcedure(`移除 ${his} 催乳植入物的手术`, new App.Medicine.Surgery.Procedures.EndLactation(slave));
		} else if (slave.lactation !== 2 && (thisSurgery.lactation === 1)) {
			commitProcedure("植入催乳药物", s => {
				s.lactation = 2;
				s.lactationDuration = 2;
				s.induceLactation = 0;
				s.boobs -= s.boobsMilk;
				s.boobsMilk = 0;
				s.rules.lactation = "none";
			});
		} else if (["saggy", "downward-facing"].includes(slave.boobShape) && (thisSurgery.cosmetic || thisSurgery.boobLift) && slave.breastMesh !== 1) {
			commitProcedure("乳房提升手术", s => { s.boobShape = "normal"; });
		} else if (["normal", "wide-set"].includes(slave.boobShape) && thisSurgery.cosmetic && slave.breastMesh !== 1 && thisSurgery.boobShape === null) {
			commitProcedure("更有趣形状的乳房", () => {
				if (slave.boobs > 800) {
					slave.boobShape = "torpedo-shaped";
				} else {
					slave.boobShape = "perky";
				}
			});
		} else if (thisSurgery.boobShape !== null && slave.boobShape !== thisSurgery.boobShape && !["saggy", "downward-facing"].includes(slave.boobShape) && slave.boobsImplant === 0 && slave.boobs > 250 && slave.indentureRestrictions < 2 && slave.breastMesh === 0) {
			commitProcedure(`${thisSurgery.boobShape} breasts`, new App.Medicine.Surgery.Procedures.BreastReconstruction(slave, thisSurgery.boobShape));
		} else if (thisSurgery.boobMesh) {
			commitProcedure("乳房网状物", new App.Medicine.Surgery.Procedures.BreastShapePreservation(slave));
		} else if (thisSurgery.boobs) {
			bodyPartSizing("boobs", thisSurgery.boobs, thisSurgery.boobsImplantTypes, thisSurgery.boobsImplantAllowReplacing);
		}

		if (thisSurgery.butt !== null) {
			bodyPartSizing("butt", thisSurgery.butt, thisSurgery.buttImplantTypes, thisSurgery.buttImplantAllowReplacing);
		}

		if (thisSurgery.lips != null) {
			bodyPartSizing("lips", thisSurgery.lips, null, true);
		}

		if (slave.anus > 3 && !!thisSurgery.holes) {
			commitProcedure("修复过的肛门", new App.Medicine.Surgery.Procedures.RepairAnus(slave));
		} else if (slave.anus > 0 && V.surgeryUpgrade === 1 && thisSurgery.holes === 2) {
			commitProcedure("处女肛门", new App.Medicine.Surgery.Procedures.RestoreAnalVirginity(slave));
		} else if (slave.anus > 1 && thisSurgery.holes === 1) {
			commitProcedure("更紧致的肛门", () => {
				slave.anus = 1;
				if (slave.skill.anal > 10) {
					slave.skill.anal -= 10;
				}
			});
		}

		if (slave.vagina > 3 && !!thisSurgery.holes) {
			commitProcedure("修复过的阴道", new App.Medicine.Surgery.Procedures.RepairVagina(slave));
		} else if (slave.vagina > 0 && V.surgeryUpgrade === 1 && thisSurgery.holes === 2) {
			commitProcedure("处女的阴道", new App.Medicine.Surgery.Procedures.RestoreVirginity(slave));
		} else if (slave.vagina > 1 && thisSurgery.holes === 1) {
			commitProcedure("更紧的阴道", () => {
				slave.vagina = 1;
				if (slave.skill.vaginal > 10) {
					slave.skill.vaginal -= 10;
				}
			});
		}

		if (slave.prostate === 2 && thisSurgery.prostate === 1) {
			commitProcedure(`移除${his}的前列腺植入物的手术`, new App.Medicine.Surgery.Procedures.EndPrecum(slave));
		} else if (slave.prostate === 1 && thisSurgery.prostate === 2) {
			commitProcedure("一种增强前液分泌的药物植入物", new App.Medicine.Surgery.Procedures.Precum(slave));
		} else if (slave.balls) {
			if (slave.vasectomy === 0 && !slave.indentureRestrictions && thisSurgery.vasectomy === true) {
				commitProcedure("vasectomy", new App.Medicine.Surgery.Procedures.Vasectomy(slave));
			} else if (slave.vasectomy === 1 && thisSurgery.vasectomy === false) {
				commitProcedure("撤销输精管结扎", new App.Medicine.Surgery.Procedures.VasectomyUndo(slave));
			} else if (thisSurgery.geld) {
				commitProcedure(`移除${his}的睾丸`, new App.Medicine.Surgery.Procedures.Geld(slave));
			} else if (slave.scrotum && !slave.indentureRestrictions && thisSurgery.internalBalls) {
				commitProcedure(`将${his}的睾丸移入腹腔并移除${his}的阴囊`, new App.Medicine.Surgery.Procedures.RelocateBalls(slave));
			} else if (slave.ballType !== "sterile" && thisSurgery.chemicallyCastrate) {
				commitProcedure(`化学阉割${him}`, new App.Medicine.Surgery.Procedures.ChemCastrate(slave));
			}
		}

		if (slave.dick) {
			if (thisSurgery.removeDick) {
				commitProcedure(`移除${his}的阴茎`, new App.Medicine.Surgery.Procedures.ChopPenis(slave));
			} else if (slave.foreskin && slave.indentureRestrictions < 2 && thisSurgery.circumcision) {
				commitProcedure("circumcision", new App.Medicine.Surgery.Procedures.RemoveForeskin(slave));
			}
		}

		const restricted = slave.indentureRestrictions || (slave.breedingMark && V.propOutcome && !V.eugenicsFullControl && FutureSocieties.isActive('FSRestart'));
		if (slave.vagina >= 0 && !restricted && thisSurgery.removePussy) {
			commitProcedure(`移除${his}的阴道`, new App.Medicine.Surgery.Procedures.VaginaRemoval(slave));
		} else if (slave.ovaries && (slave.preg <= 0 || !slave.pregKnown) && !restricted && thisSurgery.oophorectomy) {
			commitProcedure("oophorectomy", new App.Medicine.Surgery.Procedures.Oophorectomy(slave));
		} else if ((slave.ovaries || slave.mpreg) && thisSurgery.sterilize !== null) {
			if (slave.preg && !slave.pregKnown && !restricted && thisSurgery.sterilize) {
				commitProcedure(`绑住${his}管道`, new App.Medicine.Surgery.Procedures.Sterilize(slave));
			} else if (slave.preg === -2 && !thisSurgery.sterilize) {
				commitProcedure(`解开${his}管道`, new App.Medicine.Surgery.Procedures.RestoreFertility(slave));
			}
		} else if (slave.vagina >= 0 && slave.labia && slave.indentureRestrictions < 2 && thisSurgery.labiaplasty) {
			commitProcedure("labiaplasty", new App.Medicine.Surgery.Procedures.Labiaplasty(slave));
		}

		if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.ovaImplant !== OvaryImplantType.ASEXUAL) {
			if (thisSurgery.ovaImplant === OvaryImplantType.SYMPATHY && V.sympatheticOvaries) {
				if (slave.ovaImplant === 0) {
					commitProcedure(`通过植入物连接${his}卵巢`, new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.SYMPATHY));
				} else if (slave.ovaImplant === "fertility" && thisSurgery.ovaImplantAllowReplacing) {
					commitProcedure(`移除${his}的生育植入物，并通过植入物连接${his}的卵巢`, new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.SYMPATHY));
				}
			} else if (thisSurgery.ovaImplant === OvaryImplantType.FERTILITY && V.fertilityImplant) {
				if (slave.ovaImplant === 0) {
					commitProcedure(`将生育植入物连接到${his}卵巢`, new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.FERTILITY));
				} else if (slave.ovaImplant === "sympathy" && thisSurgery.ovaImplantAllowReplacing) {
					commitProcedure(`断开${his}卵巢的连接并安装生育植入物`, new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.FERTILITY));
				}
			} else if (thisSurgery.ovaImplant === OvaryImplantType.NONE && slave.ovaImplant !== OvaryImplantType.NONE) {
				if (slave.ovaImplant === "sympathy") {
					commitProcedure(`断开${his}卵巢连接`, new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.NONE));
				} else if (slave.ovaImplant === "fertility") {
					commitProcedure(`从${his}的卵巢中移除生育植入物`, new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.NONE));
				}
			}
		}

		if (slave.faceImplant <= 15 && slave.face <= 95 && thisSurgery.cosmetic) {
			commitProcedure("更漂亮的脸", () => {
				if (slave.faceShape === "masculine") { slave.faceShape = "androgynous"; }
				slave.faceImplant += 25 - 5 * Math.trunc(V.PC.skill.medicine / 50) - 5 * V.surgeryUpgrade;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
			});
		} else if (slave.faceImplant <= 15 && slave.ageImplant !== 1 && slave.visualAge >= 25 && thisSurgery.cosmetic) {
			commitProcedure("提升年龄", () => {
				slave.faceImplant += 25 - 5 * Math.trunc(V.PC.skill.medicine / 50) - 5 * V.surgeryUpgrade;
				applyAgeImplant(slave);
			});
		} else if (thisSurgery.bodyhair === 2 && (
			(slave.underArmHStyle !== "bald" && slave.underArmHStyle !== "hairless") ||
			(slave.pubicHStyle !== "bald" && slave.pubicHStyle !== "hairless")
		)) {
			commitProcedure("去除体毛", () => {
				if (slave.underArmHStyle !== "hairless") { slave.underArmHStyle = "bald"; }
				if (slave.pubicHStyle !== "hairless") { slave.pubicHStyle = "bald"; }
			}, 0);
		} else if ((slave.bald === 0 || slave.hStyle !== "bald" || slave.eyebrowHStyle !== "bald") && thisSurgery.hair === 2) {
			commitProcedure("脱毛", () => {
				slave.eyebrowHStyle = "bald";
				slave.hStyle = "bald";
				slave.bald = 1;
			}, 0);
		} else if (slave.weight >= 60 && thisSurgery.cosmetic) {
			commitProcedure("liposuction", new App.Medicine.Surgery.Procedures.Liposuction(slave));
		} else if ((slave.bellySagPreg > 0 || slave.bellySag > 0) && (thisSurgery.cosmetic || thisSurgery.tummy)) {
			commitProcedure("腹部整形手术", new App.Medicine.Surgery.Procedures.TummyTuck(slave), 20);
		} else if (slave.voice === 1 && slave.voiceImplant === 0 && thisSurgery.cosmetic) {
			commitProcedure("女性化的声音", new App.Medicine.Surgery.Procedures.VoiceRaise(slave));
		} else if (slave.scar.hasOwnProperty("belly") && slave.scar.belly["c-section"] > 0 && thisSurgery.cosmetic) {
			commitProcedure("去除剖腹产疤痕的手术", s => { App.Medicine.Modification.removeScar(s, "belly", "c-section"); });
		} else if (slave.faceImplant <= 45 && slave.face <= 95 && thisSurgery.cosmetic === 2) {
			commitProcedure("更漂亮的脸", () => {
				if (slave.faceShape === "masculine") { slave.faceShape = "androgynous"; }
				slave.faceImplant += 25 - 5 * Math.trunc(V.PC.skill.medicine / 50) - 5 * V.surgeryUpgrade;
				slave.face = Math.clamp(slave.face + 20, -100, 100);
			});
		} else if (slave.faceImplant <= 45 && slave.ageImplant !== 1 && slave.visualAge >= 25 && thisSurgery.cosmetic === 2) {
			commitProcedure("提升年龄", () => {
				applyAgeImplant(slave);
				slave.faceImplant += 25 - 5 * Math.trunc(V.PC.skill.medicine / 50) - 5 * V.surgeryUpgrade;
			});
		} else if (slave.voice < 3 && slave.voiceImplant === 0 && thisSurgery.cosmetic === 2) {
			commitProcedure("傻瓜般的声音", new App.Medicine.Surgery.Procedures.VoiceRaise(slave));
		}

		if (slave.waist >= -10 && thisSurgery.cosmetic) {
			commitProcedure("更细的腰身", new App.Medicine.Surgery.Procedures.WaistReduction(slave));
		} else if (slave.waist >= -95 && V.seeExtreme === 1 && thisSurgery.cosmetic === 2) {
			commitProcedure("更细的腰身", s => { s.waist = Math.clamp(s.waist - 20, -100, 100); });
		} else if (thisSurgery.hips !== null && slave.hips < 3 && V.surgeryUpgrade === 1 && (slave.hips < thisSurgery.hips)) {
			commitProcedure("更宽的臀部", new App.Medicine.Surgery.Procedures.BroadenPelvis(slave));
		}

		if (slave.bellyImplant < 0 && V.bellyImplants > 0 && thisSurgery.bellyImplant === "install" && slave.womb?.length === 0 && slave.broodmother === 0) {
			const proc = () => {
				slave.bellyImplant = 100;
				slave.preg = -2;
			};
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				commitProcedure("腹部植入物", proc, 10);
			} else {
				commitProcedure("男性腹部植入物", proc, 50);
			}
			bellyIn(slave);
		} else if (slave.bellyImplant >= 0 && thisSurgery.bellyImplant === "remove") {
			commitProcedure("腹部植入物移除", () => {
				slave.bellyImplant = -1;
				slave.cervixImplant = 0;
				SetBellySize(slave);
			});
		}


		if (thisSurgery.horn) {
			/** @type {FC.HornType[]} */
			const hornTypes = [ "none", "弯曲的恶魔角", "向后弯曲的角", "牛角", "一个长长的鬼面角", "两只长长的鬼怪角", "小角" ];
			const hornType = hornTypes[thisSurgery.horn - 1];
			if (slave.horn !== hornType) {
				if (hornType === "none") {
					commitProcedure(`移除${his}植入的角的手术`, new App.Medicine.Surgery.Procedures.HornGone(slave));
				} else {
					commitProcedure(`将${him}植入${hornType}的手术`, new App.Medicine.Surgery.Procedures.Horn(slave, hornType, hornType, "white"));
				}
			}
		}

		if (slave.earShape !== "normal" && thisSurgery.earShape === 1) {
			commitProcedure(`修复${his}改造耳朵的手术`, new App.Medicine.Surgery.Procedures.EarRestore(slave));
		} else if (slave.earShape !== "pointy" && thisSurgery.earShape === 2) {
			commitProcedure(`surgery to modify ${his} 把耳朵变成一对小而尖的耳朵`, new App.Medicine.Surgery.Procedures.EarMinorReshape(slave, "pointy", "pointy"));
		} else if (slave.earShape !== "elven" && thisSurgery.earShape === 3) {
			commitProcedure(`surgery to modify ${his} 把耳朵变成一对精灵耳`, new App.Medicine.Surgery.Procedures.EarMajorReshape(slave, "elven", "elven"));
		} else if (slave.earShape !== "cow" && thisSurgery.earShape === 4) {
			commitProcedure(`surgery to modify ${his} 把耳朵变成一对牛耳般的耳朵`, new App.Medicine.Surgery.Procedures.EarMajorReshape(slave, "cow", "cow"));
		}

		if (thisSurgery.areolae !== undefined && thisSurgery.areolae !== null) {
			if (slave.areolae > thisSurgery.areolae) {
				commitProcedure(`缩小${his}乳晕的手术`, new App.Medicine.Surgery.Procedures.ResizeAreolae(slave, -1));
			} else if (slave.areolae < thisSurgery.areolae) {
				commitProcedure(`扩大${his}乳晕的手术`, new App.Medicine.Surgery.Procedures.ResizeAreolae(slave, 1));
			}
		}
		if (thisSurgery.areolaeShape) {
			if (thisSurgery.areolaeShape !== slave.areolaeShape && slave.areolae > 0) {
				commitProcedure(`通过手术把${his}的乳晕做成${thisSurgery.areolaeShape}形状`, new App.Medicine.Surgery.Procedures.ReshapeAreolae(slave, thisSurgery.areolaeShape));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function bellyIn(slave) {
		// less hacky version of calling surgery degradation silently
		if (slave.devotion > 50) {
			slave.devotion += 4;
		} else if (slave.devotion >= -20) {
			slave.trust -= 5;
		} else {
			slave.trust -= 5;
			slave.devotion -= 5;
		}
	}
})();
