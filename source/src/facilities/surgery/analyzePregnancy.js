/**
 * @param {FC.HumanState} mother
 * @param {boolean} cheat
 * @returns {DocumentFragment}
 */
globalThis.analyzePregnancies = function(mother, cheat) {
	const el = new DocumentFragment();
	for (let i = 0; i < mother.womb.length; i++) {
		el.append(scanFetus(i));
		App.UI.DOM.appendNewElement("hr", el);
	}
	return el;

	function scanFetus(i) {
		const el = new DocumentFragment();
		const fetus = mother.womb[i];
		const genes = fetus.genetics;

		const canTerminate = canTerminateFetus(mother, fetus);
		const canTransplant = canTransplantFetus(mother, fetus);

		let option;
		const options = new App.UI.OptionsGroup();
		if (fetus.age >= 2 || cheat) {
			option = options.addOption(`Ova: ${genes.name}`, "name", genes);
			if (cheat) {
				option.showTextBox();
			}
			option = options.addOption(`年龄：${num(Math.trunc(fetus.age * 1000) / 1000)} 周`, "age", fetus);
			if (cheat) {
				option.showTextBox();
			}
			if (V.geneticMappingUpgrade >= 1 || cheat) {
				option = options.addOption(`Gender: ${geneToGender(genes.gender, {keepKaryotype: true, lowercase: false})}`, "gender", genes);
				if (cheat) {
					option.addValue("Female", "XX");
					option.addValue("Male", "XY");
				}
				option = options.addOption(`父亲姓名：${(genes.fatherName) ? genes.fatherName : `name not registered`}; ID: ${genes.father}`, "father", genes);
				if (cheat) {
					option.showTextBox();
				}
				option = options.addOption(`母亲名字：${(genes.motherName) ? genes.motherName : `name not registered`}; ID: ${genes.mother}`, "mother", genes);
				if (cheat) {
					option.showTextBox();
				}
				option = options.addOption(`Nationality: ${genes.nationality}`, "nationality", genes);
				if (cheat) {
					option.showTextBox();
				}
				if (V.seeRace === 1) {
					option = options.addOption(`种族：${capFirstChar(genes.race)}`, "race", genes);
					if (cheat) {
						option.showTextBox().pulldown().addValueList(Array.from(App.Data.misc.filterRaces, (k => [k[1], k[0]])));
					}
				}
				option = options.addOption(`肤色：${capFirstChar(genes.skin)}`, "skin", genes);
				if (cheat) {
					option.showTextBox().pulldown().addValueList(genes.race === "catgirl" ? App.Medicine.Modification.catgirlNaturalSkins : App.Medicine.Modification.naturalSkins);
				}
				option = options.addOption(`智力指数：${genes.intelligence} / 100`, "intelligence", genes);
				if (cheat) {
					option.showTextBox();
				}
				option = options.addOption(`面容指数：${genes.face}（满分 100）`, "face", genes);
				if (cheat) {
					option.showTextBox();
				}
				option = options.addOption(`预期成年身高：${heightToEitherUnit(genes.adultHeight)}`, "adultHeight", genes);
				if (cheat) {
					option.showTextBox();
				}
				option = options.addOption(`预估胸部容量：${genes.boobPotential}cc`, "boobPotential", genes);
				if (cheat) {
					option.showTextBox();
				}
				option = options.addOption(`眼睛颜色：${capFirstChar(genes.eyeColor)}`, "eyeColor", genes);
				if (cheat) {
					option.showTextBox().pulldown();
					for (const color of App.Medicine.Modification.eyeColor.map(color => color.value)) {
						option.addValue(capFirstChar(color), color);
					}
				}
				option = options.addOption(`发色：${capFirstChar(genes.hColor)}`, "hColor", genes);
				if (cheat) {
					option.showTextBox().pulldown();
					for (const color of App.Medicine.Modification.Color.Primary.map(color => color.value)) {
						option.addValue(capFirstChar(color), color);
					}
				}
				option = options.addOption(`阴毛：${capFirstChar(genes.pubicHStyle)}`, "pubicHStyle", genes);
				if (cheat) {
					option.showTextBox().pulldown()
						.addValue("hairless")
						.addValue("bushy");
				}
				option = options.addOption(`腋毛：${capFirstChar(genes.underArmHStyle)}`, "underArmHStyle", genes);
				if (cheat) {
					option.showTextBox().pulldown()
						.addValue("hairless")
						.addValue("bushy");
				}
				if (genes.markings === "freckles" || genes.markings === "heavily freckled") {
					option = options.addOption(`标记：${capFirstChar(genes.markings)}`, "markings", genes);
					if (cheat) {
						option.addValueList([
							["None", "none"],
							["Freckles", "freckles"],
							["Heavily freckled", "heavily freckled"],
							["Beauty mark", "beauty mark"],
							["Birthmark", "birthmark"],
						]);
					}
				}
				if (cheat) {
					const geneQuirks = App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
						"Show Genetic Quirks",
						() => jQuery(geneQuirks).empty().append(App.UI.SlaveInteract.geneticQuirks(genes, true, null, true))
					));
				} else {
					el.append(fetusAbnormalities());
				}
				if (V.inbreeding && genes.inbreedingCoeff !== undefined) {
					option = options.addOption(`近亲繁殖系数：${genes.inbreedingCoeff}`, "inbreedingCoeff", genes);
					if (cheat) {
						option.showTextBox();
					}
				}
			} else {
				if (fetus.age > 13) {
					App.UI.DOM.appendNewElement("div", el, `Gender: ${genes.gender}`);
				}
				if (fetus.age > 5) {
					App.UI.DOM.appendNewElement("div", el, `父亲 ID：${genes.father}`);
					App.UI.DOM.appendNewElement("div", el, `父亲姓名：${genes.fatherName}`);
					App.UI.DOM.appendNewElement("div", el, `母亲ID：${genes.mother}`);
					App.UI.DOM.appendNewElement("div", el, `母亲姓名：${genes.motherName}`);
				}
			}
			if (V.incubator.capacity > 0 || V.nurseryCribs > 0) {
				App.UI.DOM.appendNewElement("div", el, `Reserved: ${fetus.reserve}`);
			}

			ovumSurgery();

			if (V.incubator.capacity > 0) {
				if (fetus.reserve === "incubator") {
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
						`不要把这个孩子留在 ${V.incubator.name}`,
						() => {
							fetus.reserve = "";
							delete fetus.tankSetting;
						},
						[],
						passage()
					));
					let linkArray = [];
					if ("tankSetting" in fetus) {
						linkArray.push(App.UI.DOM.link(
							`Inspect incubator settings`,
							() => {
								V.temp.AS = mother.ID;			// Undefined if mother is PC, but harmlessly so
								V.temp.activeFetus = i;
							},
							[],
							(mother === V.PC ? `Inspect PC Fetus Tank Settings` : `Inspect Fetus Tank Settings`)
						));
						linkArray.push(App.UI.DOM.link(
							`清除自定义孵化器设置`,
							() => {
								delete fetus.tankSetting;
							},
							[],
							passage()
						));
					} else {
						linkArray.push(App.UI.DOM.link(
							`设置自定义孵化器设置`,
							() => {
								V.temp.AS = mother.ID;
								V.temp.activeFetus = i;
							},
							[],
							(mother === V.PC ? `Inspect PC Fetus Tank Settings` : `Inspect Fetus Tank Settings`)
						));
					}
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray));
				} else if ((V.incubator.capacity - tankSlaveCount()) - FetusGlobalReserveCount("incubator") > 0) {
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
						`把这个孩子留在${V.incubator.name}里`,
						() => {
							fetus.reserve = "incubator";
						},
						[],
						passage()
					));
				} else {
					App.UI.DOM.appendNewElement("div", el, `${V.incubator.name}没有足够的空余空间来收容这个孩子。`);
				}
			}
			if (V.nursery > 0) {
				if (fetus.reserve === "nursery") {
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
						`不要把这个孩子留在 ${V.nurseryName}`,
						() => {
							fetus.reserve = "";
						},
						[],
						passage()
					));
				} else if ((V.nurseryCribs - infantCount()) - FetusGlobalReserveCount("nursery") > 0) {
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
						`把这个孩子留在 ${V.nurseryName}`,
						() => {
							fetus.reserve = "nursery";
							delete fetus.tankSetting;
						},
						[],
						passage()
					));
				} else {
					App.UI.DOM.appendNewElement("div", el, `没有足够的空余空间将这名孩子留在${V.nurseryName}里。`);
				}
			}
		} else {
			App.UI.DOM.appendNewElement("div", el, `发现未识别的卵子，无详细数据可用。`);
			App.UI.DOM.appendNewElement("div", el, `年龄：扫描过早。`);

			ovumSurgery();
		}
		el.append(options.render());

		return el;

		function fetusAbnormalities() {
			const div = App.UI.DOM.makeElement("div", null);

			const abnormalitySpans = [];
			for (const gene in genes.geneticQuirks) {
				const geneObj = App.Data.geneticQuirks.get(gene);
				const quirkName = (geneObj && geneObj.abbreviation) ? geneObj.abbreviation : gene;
				const quirkColor = (geneObj && geneObj.goodTrait) ? "green" : "red";
				if (genes.geneticQuirks[gene] >= 2 || typeof genes.geneticQuirks[gene] === "string") { // String check is for heterochromia
					abnormalitySpans.push(App.UI.DOM.makeElement("span", quirkName, quirkColor));
				} else if (genes.geneticQuirks[gene] === 1 && V.geneticMappingUpgrade >= 3) {
					abnormalitySpans.push(App.UI.DOM.makeElement("span", quirkName, "yellow"));
				}
			}
			if (abnormalitySpans.length > 0) {
				div.append("Detected abnormalities: ");
				App.Events.addNode(div, abnormalitySpans);
			}
			return div;
		}

		/**
		 * Adds buttons for transplanting and/or termination if they are allowable
		 */
		function ovumSurgery() {
			if (canTerminate || canTransplant === 1) {
				el.append(App.UI.DOM.makeElement("h2", "Surgical Options"));
				transplantAndTerminateButtons(mother, el, {
					terminateText: "Terminate fetus",
					transplantText: "Transplant fetus",
					fetus: fetus,
				});
			}
		}
	}
};

App.UI.analyzePregnancy = function() {
	const node = new DocumentFragment();
	if (lastPassage() === "Incubator") {
		V.storedLink = "Incubator";
	} else if (lastPassage() === "Slave Interact") {
		V.storedLink = "Slave Interact";
	} else {
		V.storedLink = "Main";
	}
	V.nextLink = V.storedLink;
	const slave = getSlave(V.temp.AS);

	const WL = slave.womb.length;
	const incubatorReservations = WombReserveCount(slave, "incubator");
	const nurseryReservations = WombReserveCount(slave, "nursery");
	const freeTanks = V.incubator.capacity - tankSlaveCount();
	const freeCribs = V.nurseryCribs - infantCount();
	const reservedChildren = FetusGlobalReserveCount("incubator");
	let linkArray = [];

	const {
		His, He,
		his
	} = getPronouns(slave);

	App.UI.DOM.appendNewElement("p", node, `${slave.slaveName} 是 ${(slave.devotion < 20) ? `restrained` : `comfortably reclined`} ${his} 的胃部已为检查做好准备。${He} 因传感器冰冷地触及 ${his} 的皮肤而微微颤抖。`, "scene-intro");

	if (pregnancyScanned(slave) && slave.pregKnown === 0) {
		discoverPregnancy(slave, true);
		App.Events.addParagraph(node, [`你的扫描仪检测到${slave.slaveName}已怀孕<span class="pregnant">${num(slave.pregWeek)}周。</span>`]);
	}

	App.Events.addParagraph(node, [App.Desc.pregnancy(slave)]);

	App.UI.DOM.appendNewElement("h2", node, "Overall statistics");
	let p = App.UI.DOM.appendNewElement("p", node);
	const cc = slave.pregKnown === 1 ? Math.round(slave.bellyPreg) : 0;
	const safeCC = Math.round(slave.pregAdaptation * 2000);
	if (V.geneticMappingUpgrade > 0) {
		App.UI.DOM.appendNewElement("div", p, `预估身体对怀孕的适应程度：${num(Math.round(slave.pregAdaptation))}`);
		App.UI.DOM.appendNewElement("div", p, `预计安全 ${(slave.ovaries === 1 || slave.mpreg === 1) ? `womb` : `abdominal`} volume: ${num(safeCC)}cc`);
	}
	App.UI.DOM.appendNewElement("div", p, `当前胎儿数量：${slave.pregKnown === 0 ? 0 : slave.womb.length}`);
	App.Events.addNode(p, [
		`估计 ${(slave.ovaries === 1 || slave.mpreg === 1) ? `womb` : `abdominal`} volume: ${(safeCC < cc && V.geneticMappingUpgrade > 0) ? `<span class="red">${num(cc)}</span>` : num(cc)}cc`
	], "div");


	if (slave.womb.length > 0 && slave.pregKnown === 1) {
		App.UI.DOM.appendNewElement("h2", node, "Furthest developed pregnancy");
		App.UI.DOM.appendNewElement("p", node, `胎儿发育周数：${Math.trunc(slave.preg * 1000) / 1000}`);

		p = App.UI.DOM.appendNewElement("p", node);
		if (V.incubator.capacity > 0 || V.nurseryCribs > 0) {
			let div = App.UI.DOM.appendNewElement("div", p);
			if (V.incubator.capacity > 0) {
				if (incubatorReservations > 0) {
					linkArray.push(App.UI.DOM.link(
						`将${his}的所有孩子从${V.incubator.name}移除`,
						() => WombChangeReserveType(slave, "incubator", ""),
						[],
						"Analyze Pregnancy"
					));
				}
				if (incubatorReservations < WL && (reservedChildren + WL - incubatorReservations <= freeTanks)) {
					linkArray.push(App.UI.DOM.link(
						`把 ${his} 的所有孩子都留在 ${V.incubator.name}`,
						() => {
							WombChangeReserveType(slave, "nursery", "incubator");
							WombChangeReserveType(slave, "", "incubator");
						},
						[],
						"Analyze Pregnancy"
					));
				} else if (incubatorReservations < WL) {
					App.UI.DOM.appendNewElement("span", div, `${V.incubator.name}里没有足够的空余空间容纳${his}其余的孩子。`);
				}
				div.append(App.UI.DOM.generateLinksStrip(linkArray));
			}

			linkArray = [];
			div = App.UI.DOM.appendNewElement("div", p);
			if (V.nursery > 0) {
				if (nurseryReservations > 0) {
					linkArray.push(App.UI.DOM.link(
						`将所有${his}的孩子从${V.nurseryName}移除`,
						() => WombChangeReserveType(slave, "nursery", ""),
						[],
						"Analyze Pregnancy"
					));
				}
				if (nurseryReservations < WL && (FetusGlobalReserveCount("nursery") + WL - nurseryReservations <= freeCribs)) {
					linkArray.push(App.UI.DOM.link(
						`把所有${his}的孩子都留在${V.nurseryName}`,
						() => {
							WombChangeReserveType(slave, "incubator", "nursery");
							WombChangeReserveType(slave, "", "nursery");
						},
						[],
						"Analyze Pregnancy"
					));
				} else if (nurseryReservations < WL) {
					App.UI.DOM.appendNewElement("span", div, `${V.nurseryName}里没有足够的空间容纳${his}其余的孩子们。`);
				}
				div.append(App.UI.DOM.generateLinksStrip(linkArray));
			}
		}
		App.UI.DOM.appendNewElement("h2", node, "Deep scan");
		App.UI.DOM.appendNewElement("p", node, analyzePregnancies(slave, false));
		transplantAndTerminateButtons(slave, node, {
			terminateAllText: "Terminate all fetuses",
			terminateText: "终止 #terminatable 个可终止的 #fetuses",
			transplantAllText: "Transplant all fetuses",
			transplantText: "移植 #transplantable 个可移植 #fetuses",
		});
	} else if (slave.preg === -3) { // special states
		App.UI.DOM.appendNewElement("div", node, `未找到任何卵子。对象不育。`);
	} else if (slave.ovaryAge >= 47) {
		App.UI.DOM.appendNewElement("div", node, `${His} 的不孕是由于卵巢已绝经。`);
	} else if (slave.ovaries === 0 && slave.mpreg === 0 && slave.vagina > -1) {
		App.UI.DOM.appendNewElement("div", node, `${His} 的不孕是由于卵巢缺失。`);
	} else if (slave.preg === -2) { // special states
		App.UI.DOM.appendNewElement("div", node, `${His} 的不孕是由于绝育造成的；${his} 的卵巢仍可能正常工作。`);
	} else if (slave.pregWeek < 0) { // special states
		App.UI.DOM.appendNewElement("div", node, `对象正处于产后期，将在 ${num(slave.pregWeek * -1)} ${slave.pregWeek === -1 ? 恢复生育能力`week` : `weeks`}.`);
	} else if (slave.contraceptives === 1) { // special states
		App.UI.DOM.appendNewElement("div", node, `在对象体内检测到避孕药物。`);
	} else if (V.menstruation === 1 && slave.fertPeak > 0 && slave.preg === 0) {
		App.UI.DOM.appendNewElement("div", node, `${He}目前正在${his}安全周内，没有排卵。${His}下一次危险的虚弱期将在${num(slave.fertPeak)}周${slave.fertPeak > 1 ? 's' : ''}`);
	}

	return node;
};
