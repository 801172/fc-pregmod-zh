
/**
 * UI for performing surgery. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {()=>void} refresh
 * @param {boolean} [cheat=false]
 * @returns {HTMLElement}
 */
App.UI.surgeryPassageExotic = function(slave, refresh, cheat = false) {
	const container = document.createElement("span");
	container.append(content());
	return container;

	/** @returns {DocumentFragment} */
	function content() {
		const frag = new DocumentFragment();
		const {
			His, He,
			his, him
		} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

		if (V.geneticMappingUpgrade > 0) {
			App.UI.DOM.appendNewElement("h3", frag, "Genetic Testing:");
			frag.append(geneTesting());
		}

		frag.append(race());
		if (V.geneticMappingUpgrade > 1) {
			App.UI.DOM.appendNewElement("h3", frag, `Retro-virus treatments:`);
			frag.append(geneTherapy());
			if (slave.milkFlavor !== "none") {
				frag.append(milkFlavoring());
			}
		}
		frag.append(bodySwap());

		return frag;
		/** @returns {DocumentFragment} */
		function geneTesting() {
			const geneRecord = getGenePoolRecord(slave);
			const el = new DocumentFragment();
			const slaveGeneTest = App.UI.DOM.appendNewElement("ul", el);

			App.UI.DOM.appendNewElement("li", slaveGeneTest, `Sex: ${slave.genes}`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `年龄：${slave.actualAge}岁`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `父亲：${slave.father ? getParent(slave.father) : `father unknown`}; ID: ${slave.father}`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `母亲：${slave.mother ? getParent(slave.mother) : `mother unknown`}; ID: ${slave.mother}`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `Nationality: ${slave.nationality}`);
			// App.UI.DOM.appendNewElement("li", slaveGeneTest, `种族：${capFirstChar(slave.origRace)}`); this is already present lower down in race()
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `肤色：${capFirstChar(slave.origSkin)}`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `基因智力指数：${geneRecord.intelligence} / 100`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `遗传面容指数：${geneRecord.face}，满分100`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `预期身高：${heightToEitherUnit(slave.natural.height)}`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `预期胸部大小：${slave.natural.boobs}cc`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `眼睛颜色：${capFirstChar(slave.eye.origColor)}`);
			App.UI.DOM.appendNewElement("li", slaveGeneTest, `发色：${capFirstChar(slave.origHColor)}`);

			return el;
		}

		/** @returns {DocumentFragment} */
		function race() {
			const el = new DocumentFragment();
			const linkArray = [];
			App.UI.DOM.appendNewElement("div", el, `${He}是${slave.race}${(slave.race !== slave.origRace) ? `, but was originally ${slave.origRace}` : ``}. Surgically alter ${him} to look more:`);
			if (slave.indentureRestrictions > 1) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else {
				for (const race of App.Data.misc.filterRacesBase.keys()) {
					if (slave.race === race) {
						continue;
					}
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Race(slave, race),
						refresh, cheat, facilityControlledAspects
					));
				}
			}

			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), ["choices"]);
			return el;
		}

		/** @returns {DocumentFragment} */
		function geneTherapy() {
			const el = new DocumentFragment();
			if (slave.indentureRestrictions >= 1) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else if (slave.health.health < 0) {
				App.UI.DOM.appendNewElement("div", el, `${He} 身体太差，无法接受基因治疗`, ["choices", "note"]);
			} else {
				const linkArray = [];
				if (V.arcologies[0].childhoodFertilityInducedNCSResearch === 1) {
					if (slave.geneMods.NCS === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RetrogradeVirusInjectionNCS(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${He} already has Induced NCS`, ["choices", "note"]);
					}
				}

				if (V.RapidCellGrowthFormula === 1) {
					if (slave.geneMods.rapidCellGrowth === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ElasticityTreatment(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${He}已经接受了提升可塑性与弹性的治疗`, ["choices", "note"]);
					}
				}

				if (V.bioEngineeredFlavoringResearch === 1){
					if (slave.geneMods.flavoring === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.milkFlavoring(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${His} 乳汁已经可以调味`, ["choices", "note"]);
					}
				}

				if (V.optimizedSpermFormula === 1) {
					if (slave.geneMods.aggressiveSperm === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.OptimizedSpermTreatment(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${His} 的身体已经被改造，以产生更具攻击性的精子。`, ["choices", "note"]);
					}
				}

				if (V.enhancedProductionFormula === 1) {
					if (slave.geneMods.livestock === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EnhancedProductionTreatment(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${His} 的身体已经被改造，以生产更多可用的产品。`, ["choices", "note"]);
					}
				}

				if (V.optimizedBreedingFormula === 1) {
					if (slave.geneMods.progenitor === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.OptimizedBreedingTreatment(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${His} 的身体已经被改造，以便更好地孕育孩子。`, ["choices", "note"]);
					}
				}

				if (V.immortalityFormula === 1) {
					if (slave.geneMods.immortality === 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ImmortalityTreatment(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						App.UI.DOM.appendNewElement("div", el, `${He} 已经是不朽之身`, ["choices", "note"]);
					}
				}

				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), ["choices"]);
			}
			el.append(retroVirus());
			return el;

			/** @returns {DocumentFragment} */
			function retroVirus() {
				const el = new DocumentFragment();
				const slaveGeneList = App.UI.DOM.appendNewElement("ul", el);
				const canEditGenes = slave.indentureRestrictions === 0 && slave.health.health >= 0;
				const description = App.UI.DOM.appendNewElement("div", el, null);

				const options = /** @type {selectOption[]} */ [];
				/** @type {keyof FC.GeneticQuirks} */
				let gene;
				for (gene in slave.geneticQuirks) {
					const geneData = App.Data.geneticQuirks.get(gene);

					// Continue if player settings do not allow them to even see it described
					if (geneData.hasOwnProperty("requirements") && !geneData.requirements) {
						continue;
					}

					if (slave.geneticQuirks[gene] === 2 || (slave.geneticQuirks[gene] === 1 && V.geneticMappingUpgrade > 2)) {
						const strength = (slave.geneticQuirks[gene] === 1) ? "Carrier for " : "Activated ";
						App.UI.DOM.appendNewElement("li", slaveGeneList, strength)
							.append(App.UI.DOM.makeElement("span", geneData.title, ["orange"]));
					}

					// Some of these can be described, but not tweaked in certain ways and circumstances
					if (canEditGenes && !geneData.restricted) {
						options.push({key: gene, name: capFirstChar(geneData.title)});
					}
				}
				if (canEditGenes) {
					el.append(App.UI.DOM.makeSelect(options, null, gene => {
						jQuery(description).empty().append(describeGene(/** @type {keyof FC.GeneticQuirks} */ (gene)));
					}));
				}

				return el;

				/**
				 * @param {keyof FC.GeneticQuirks} selectedGene
				 * @returns {DocumentFragment}
				 */
				function describeGene(selectedGene) {
					const el = new DocumentFragment();
					const linkArray = [];
					const geneData = App.Data.geneticQuirks.get(selectedGene);
					App.Events.addNode(el, [
						`Selected gene is`,
						App.UI.DOM.makeElement("span", `${geneData.title}:`, ["orange"]),
						`${geneData.description}.`
					], "div");
					if (["pFace", "uFace"].includes(selectedGene)) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveGene(slave, selectedGene, `防止${geneData.title}传播`),
							refresh, cheat, facilityControlledAspects
						));
					} else if (slave.geneticQuirks[selectedGene] === 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveGene(slave, selectedGene, `Correct ${geneData.title}`),
							refresh, cheat, facilityControlledAspects
						));
					} else if (slave.geneticQuirks[selectedGene] === 1 && V.geneticMappingUpgrade > 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.AddGene(slave, selectedGene, true),
							refresh, cheat, facilityControlledAspects
						));
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveGene(slave, selectedGene, `${geneData.title}携带者矫正治疗`),
							refresh, cheat, facilityControlledAspects
						));
					} else if (V.geneticFlawLibrary === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.AddGene(slave, selectedGene),
							refresh, cheat, facilityControlledAspects
						));
					}
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), ["choices"]);
					return el;
				}
			}
		}

		/** @returns {DocumentFragment} */
		function milkFlavoring() {
			const el = new DocumentFragment();
			App.UI.DOM.appendNewElement("h2", el, "Milk Flavor");
			const options = new App.UI.OptionsGroup();
			let option;
			let title;
			let showChoices = true;

			if (slave.milkFlavor === "natural") {
				title = `${His} 的乳汁是天然的。`;
			} else {
				title = `${His} 乳汁是 ${slave.milkFlavor} 味的。`;
			}
			App.UI.DOM.appendNewElement("div", el, title);

			if (showChoices) {
				if (slave.milkFlavor !== "natural") {
					options.addCustomOption("")
						.addButton("Remove flavoring", () => {
							slave.milkFlavor = "natural";
							App.UI.reload();
						});
				}

				option = options.addOption("Flavors", "milkFlavor", slave);
				for (const flavor of App.Data.milk.Flavors) {
					option.addValue(capFirstChar(flavor.value), flavor.value, billMod);
				}
				option.pulldown();
			}
			el.append(options.render());

			return el;

			function billMod() {
				if (!cheat) {
					cashX(forceNeg(V.modCost), "slaveMod", slave);
				}
			}
		}

		/** @returns {DocumentFragment} */
		function bodySwap() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (V.bodyswapAnnounced === 1 && slave.indenture < 0) {
				if (slave.bodySwap === 0) {
					r.push(`${He} 身处 ${his} 原本的身体中。`);
				} else if (slave.origBodyOwner !== "") {
					r.push(`${He} 目前占据着 ${slave.origBodyOwner} 的身体。`);
				} else {
					r.push(`${He}不再身处${his}原本的身体中。`);
				}
				if (slave.indenture === -1) {
					linkArray.push(App.UI.DOM.passageLink(
						`将${his}的身体与你库存中的另一个交换`,
						"Slave Slave Swap Workaround",
					));
				} else {
					App.UI.DOM.appendNewElement("div", el, `契约仆役必须留在自己的身体里。`, ["choices", "note"]);
				}
			} else if (V.cheatMode === 1) {
				linkArray.push(App.UI.DOM.link(
					`Force enable bodyswapping`,
					() => {
						V.bodyswapAnnounced = 1;
					},
					[],
					"Remote Surgery",
				));
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), ["choices"]);
			return el;
		}
	}
};
