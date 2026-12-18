App.Intro.assignOnlyMatchingKeys = function(target, source, whitelist) {
	for (const settingName in whitelist) {
		if (settingName in source && settingName in target) {
			if (whitelist[settingName] instanceof Object) {
				App.Intro.assignOnlyMatchingKeys(target[settingName], source[settingName], whitelist[settingName]);
			} else {
				target[settingName] = source[settingName];
			}
		}
	}
};

App.Intro.getNondefaultOptionsAsObject = function(exportFrom = V, defaults = App.Data.defaultGameOptions) {
	const settingsToExport = {};
	for (const settingName in defaults) {
		if (defaults[settingName] instanceof Object && exportFrom[settingName] instanceof Object) {
			const nondefaultSub = App.Intro.getNondefaultOptionsAsObject(exportFrom[settingName], defaults[settingName]);
			if (Object.keys(nondefaultSub).length > 0) {
				settingsToExport[settingName] = nondefaultSub;
			}
		} else if (settingName in exportFrom && exportFrom[settingName] != defaults[settingName]) {
			settingsToExport[settingName] = exportFrom[settingName];
		}
	}
	return settingsToExport;
};

App.Intro.getNondefaultOptionsAsJSON = function() {
	return Serial.stringify(App.Intro.getNondefaultOptionsAsObject(), null, 2);
};

/** @returns {DocumentFragment} */
App.Intro.summary = function() {
	const el = new DocumentFragment();

	V.neighboringArcologies = variableAsNumber(V.neighboringArcologies, 0, 8, 3);
	V.FSCreditCount = variableAsNumber(V.FSCreditCount, 4, 7, 5);
	V.PC.actualAge = variableAsNumber(V.PC.actualAge, 10, 80, 35);
	V.PC.height = variableAsNumber(V.PC.height, 85, 305, 185);
	V.PC.natural.height = variableAsNumber(V.PC.natural.height, 85, 305, 185);
	V.PC.boobs = variableAsNumber(V.PC.boobs, 100, 50000, 200);
	V.PC.natural.boobs = variableAsNumber(V.PC.natural.boobs, 100, 10000, 200);
	V.PC.pubertyAgeXX = variableAsNumber(V.PC.pubertyAgeXX, 8, 13, 13);
	V.PC.pubertyAgeXY = variableAsNumber(V.PC.pubertyAgeXY, 8, 13, 13);
	V.PC.birthWeek = variableAsNumber(V.PC.birthWeek, 0, 51, 0);

	el.append(introContent());

	V.minimumSlaveAge = variableAsNumber(V.minimumSlaveAge, 3, 18, 18);
	V.retirementAge = variableAsNumber(V.retirementAge, 25, 120, 45);
	let minAge = V.minimumSlaveAge;
	let maxAge = V.retirementAge - 1 > 60 ? 60 : V.retirementAge - 1;
	let defaultAge = 18;
	if (V.targetArcology.fs === "FSMaturityPreferentialist") {
		minAge = 30;
		defaultAge = 30;
	} else if (V.targetArcology.fs === "FSYouthPreferentialist") {
		maxAge = 29;
	}
	V.idealAge = variableAsNumber(V.idealAge, minAge, maxAge, defaultAge);
	V.targetIdealAge = V.idealAge;

	V.fertilityAge = variableAsNumber(V.fertilityAge, 3, 18, 13);
	V.potencyAge = variableAsNumber(V.potencyAge, 3, 18, 13);
	V.PC.mother = Number(V.PC.mother);
	V.PC.father = Number(V.PC.father);
	if (V.freshPC === 1 || V.saveImported === 0) {
		V.PC.origRace = V.PC.race;
		V.PC.origSkin = V.PC.skin;
		V.PC.origHColor = V.PC.hColor;
		V.PC.eyebrowHColor = V.PC.hColor;
		V.PC.underArmHColor = V.PC.hColor;
	}
	// Ensure SecExp variables are in sync. Important to do here so NGP is handled as well.
	if ((V.secExpEnabled && Object.values(V.SecExp).length <= 1) || (!V.secExpEnabled && Object.values(V.SecExp).length > 1)) {
		App.Mods.SecExp.Obj.Init();
	}

	const tabBar = new App.UI.Tabs.TabBar("IntroSummary");
	tabBar.addTab("World", "world", worldContent());
	tabBar.addTab("Display", "display", App.Intro.display(true));
	tabBar.addTab("Content & Flavor", "content-and-flavor", App.Intro.contentAndFlavor(true));
	tabBar.addTab("Slaves", "slaves", slavesContent());
	tabBar.addTab("Player Character", "player", App.UI.Player.design());
	tabBar.addTab("Mods", "mods", modContent());
	tabBar.addTab("Import / Export", "import-export", importExportContent());
	el.append(tabBar.render());

	return el;

	/** @returns {DocumentFragment} */
	function introContent() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", el, `你可以在点击“继续”开始之前查看设置。`);

		const linkArray = [];
		linkArray.push(
			App.UI.DOM.link(
				"继续",
				() => {
					continueNormal();
				},
				[],
				"Starting Girls"
			)
		);

		linkArray.push(
			App.UI.DOM.link(
				"返回生态建筑选择",
				() => {},
				[],
				"Takeover Target"
			)
		);

		// App.Data.defaultGameOptions.PC and App.Data.defaultGameOptions.SF will *not* be identical to V.PC and V.SF,
		// so we cannot simply use _.isEqual.
		if (App.Intro.getNondefaultOptionsAsJSON() !== "{}") {
			linkArray.push(
				App.UI.DOM.link(
					"Restore defaults",
					() => {
						App.Intro.arcDefault();
						App.UI.reload();
					}
				)
			);
		}
		const cheatStart = () => {
			cashX(1000000, "cheating");
			V.PC.rules.living = "luxurious";
			repX(20000, "cheating");
			V.dojo += 1;
			V.cheatMode = 1;
			V.seeDesk = 0;
			V.seeFCNN = 0;
			V.sortSlavesBy = "devotion";
			V.sortSlavesOrder = "descending";
			V.sortSlavesMain = 0;
			V.rulesAssistantMain = 1;
			Object.assign(
				V.UI.slaveSummary.abbreviation,
				{
					devotion: 1,
					beauty: 1,
					rules: 1,
					clothes: 2,
					health: 1,
					diet: 1,
					drugs: 1,
					race: 1,
					nationality: 1,
					genitalia: 1,
					physicals: 1,
					skills: 1,
					mental: 2
				}
			);
			V.PC.skill.trading = 100;
			V.PC.skill.warfare = 100;
			V.PC.skill.slaving = 100;
			V.PC.skill.engineering = 100;
			V.PC.skill.medicine = 100;
			V.PC.skill.hacking = 100;
			V.PC.geneticQuirks.wellHung = 2;
			if (V.PC.title === 0) {
				V.PC.hLength = 15;
				V.PC.waist = -20;
				V.PC.voice = 2;
			}
			if (V.PC.eye.right.vision === 1 || V.PC.eye.left.vision === 1) {
				V.PC.eyewear = "corrective glasses";
			}
			if (V.PC.physicalAge >= 14) {
				if (V.PC.balls > 0) {
					V.PC.pubertyXY = 1;
				}
				if (V.PC.ovaries > 0) {
					V.PC.pubertyXX = 1;
				}
			}
			if (V.PC.pubertyXX === 0 && V.PC.pubertyXY === 0) {
				if (V.PC.physicalAge < 11) {
					V.PC.energy = 20;
				} else if (V.PC.physicalAge < 12) {
					V.PC.energy = 30;
				} else if (V.PC.physicalAge < 13) {
					V.PC.energy = 40;
				}
			}
			if (V.PC.genes === "XX") {
				if (V.PC.ovaries === 1 && V.PC.pubertyXX > 0) {
					if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
						V.PC.hormoneBalance = 10;
					} else {
						V.PC.hormoneBalance = 50;
					}
				} else if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
					V.PC.hormoneBalance = -30;
				} else {
					V.PC.hormoneBalance = 10;
				}
			} else if (V.PC.genes === "XY") {
				if (V.PC.ovaries === 1 && V.PC.pubertyXX > 0) {
					if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
						V.PC.hormoneBalance = -10;
					} else {
						V.PC.hormoneBalance = 30;
					}
				} else {
					if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
						V.PC.hormoneBalance = -50;
					} else {
						V.PC.hormoneBalance = -10;
					}
				}
			}
			if (V.PC.preg > 0 && V.PC.preg > V.PC.pregData.normalBirth / 2) {
				V.PC.lactation = 1;
			}
			if (V.PC.pubertyXX === 1 && V.PC.physicalAge < V.PC.pubertyAgeXX) {
				V.PC.pubertyAgeXX = 8;
			}
			if (V.PC.pubertyXY === 1 && V.PC.physicalAge < V.PC.pubertyAgeXY) {
				V.PC.pubertyAgeXY = 8;
			}
			V.PC.birthName = V.PC.slaveName;
			V.PC.birthSurname = V.PC.slaveSurname;
			if (V.freshPC === 1 || V.saveImported === 0) {
				if (isInGenePool(SID.PC)) {
					deleteGenePoolRecord(V.PC, true);
				}
				addToGenePool(V.PC);
			}
			App.Intro.initNationalities();
		};
		linkArray.push(
			App.UI.DOM.link(
				"Cheat Start",
				() => {
					cheatStart();
				},
				[],
				"Starting Girls",
				"用于调试；可能产生意外效果"
			)
		);
		linkArray.push(
			App.UI.DOM.link(
				"Limited Cheat Start",
				() => {
					continueNormal();
					V.temp.limitedCheatStart = true;
				},
				[],
				"Starting Girls",
				"允许你设置初始现金数量"
			)
		);
		linkArray.push(
			App.UI.DOM.link(
				"作弊：开局附带几名随机生态建筑奴隶",
				() => {
					V.temp.newCheatGirls = true;
					cheatStart();
				},
				[],
				"Starting Girls",
				"用于调试；包括英雄奴隶系统的调试；可能产生意外效果"
			)
		);
		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray));

		return el;
	}

	/** @returns {DocumentFragment} */
	function worldContent() {
		const el = new DocumentFragment();
		el.append(App.Intro.economy(true));

		App.UI.DOM.appendNewElement("h2", el, "The Free City");
		let options = new App.UI.OptionsGroup();

		options.addOption(`除了你自己的生态建筑外，自由城还有<strong>${V.neighboringArcologies}</strong>座生态建筑。`, "neighboringArcologies")
			.showTextBox().addComment("将此设置为 0 将禁用大多数涉及自由城其余部分的内容。");

		if (V.targetArcology.fs === "New") {
			options.addOption(`自由城位于<strong>${V.terrain}</strong>地形上。`, "terrain")
				.addValueList([
					["Urban", "urban"],
					["Rural", "rural"],
					["Ravine", "ravine"],
					["Marine", "marine"],
					["Oceanic", "oceanic"]
				]);

			if (V.terrain !== "oceanic") {
				options.addOption(`自由城位于 <strong>${V.continent}</strong>。`, "continent")
					.addValue("North America").addCallback(() => V.language = "English")
					.addValue("South America").addCallback(() => V.language = "Spanish")
					.addValue("Brazil").addCallback(() => V.language = "Portuguese")
					.addValue("Western Europe").addCallback(() => V.language = "English")
					.addValue("Central Europe").addCallback(() => V.language = "German")
					.addValue("Eastern Europe").addCallback(() => V.language = "Russian")
					.addValue("Southern Europe").addCallback(() => V.language = "Italian")
					.addValue("Scandinavia").addCallback(() => V.language = "Norwegian")
					.addValue("the Middle East").addCallback(() => V.language = "Arabic")
					.addValue("Africa").addCallback(() => V.language = "Arabic")
					.addValue("Asia").addCallback(() => V.language = "Chinese")
					.addValue("Australia").addCallback(() => V.language = "English")
					.addValue("Japan").addCallback(() => V.language = "Japanese")
					.pulldown();
			}
		} else {
			el.append(App.Intro.descriptionDivForArcology(V.targetArcology));
		}

		const fsRecord = App.Data.FutureSociety.records[V.targetArcology.fs];
		if (fsRecord && fsRecord.language) {
			options.addCustom(App.UI.DOM.combineNodes(`你的巨构城市的通用语是 `, App.UI.DOM.makeElement("strong", fsRecord.language), ` 由于其先进的${fsRecord.adj}社会。`));
		} else {
			options.addOption("你的巨构城市的通用语是", "language")
				.addValueList(["English", "Spanish", "Arabic"]).showTextBox();
		}

		options.addOption(`自由城最多可发展出<strong>${V.FSCreditCount}</strong>个未来社会。`, "FSCreditCount")
			.showTextBox().addComment("5 为默认值，4 的行为与 0.9.9.0 补丁前相同，最大值为 7。此选项无法在游戏过程中更改。");

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function modContent() {
		const el = new DocumentFragment();
		let options = new App.UI.OptionsGroup();

		options.addOption("The Special Force Mod is", "Toggle", V.SF)
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();
		options.addComment(`此模组最初由 anon1888 制作，后由 SFanon 扩展，提供一个后期特殊（最初是安保，但改为特殊以减少与 CrimeAnon 的独立安保扩展（SecExp）模组的混淆）部队，该部队在第 72 周后触发。\n\t\t在与基础游戏的官方更新发生冲突时，此模组内容为非官方内容。`);

		options.addOption("The Security Expansion Mod is", "secExpEnabled")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off()
			.addGlobalCallback(() => { App.Mods.SecExp.Obj.Init(); });
		options.addComment(`该模组为摩天大楼引入了安全和犯罪机制，以及攻击和战斗。\n\t\t该模组可以在任何时候激活，但如果在游戏后期才激活，可能会导致游戏平衡性出现问题。`);

		options.addOption("Catmod is", "seeCats")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();
		options.addComment(`这个模组让你可以开启自己的后期生物工程项目，重点是制造具有实用功能的猫娘以供娱乐消遣。这是任何沉迷动漫的亿万富翁的终极梦想。启用后，必须通过基因实验室中昂贵的升级手动激活生物工程，才能看到该模组的任何内容。`);

		// Food system is experimental again
		// options.addOption("The food mod is", "enabled", V.mods.food)
		// 	.addValue("Enabled", true).on().addValue("Disabled", false).off();
		// options.addComment("此模组将启用食物供应与需求。此模组可随时激活/停用。");

		// TODO: Move me to scenarios/scenario starts in the future. Right now I just have no place better to be. - Pregmodder
		if (V.menstruation === 1) {
			options.addOption("Contraceptives are", "contraceptivesBan", V.scenarios)
				.addValue("Banned", 1).on().addValue("Not Banned", 0).off();
			options.addComment(`一种避孕药完全无法获得的情景。留意月经周期，否则就要面对处理小意外的后果；堕胎和守贞都会让你付出代价。在完全隐藏周期提示的情况下游玩，证明你是经期侦探大师！`);
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function slavesContent() {
		const el = new DocumentFragment();
		let options = new App.UI.OptionsGroup();

		options.addOption("被奴役的皇室王朝", "realRoyalties")
			.addValueList([
				["Historical", 1],
				["Random", 0]
			]);

		options.addOption("用于排列奴隶姓名的方案是", "surnameOrder")
			.addValueList([
				["Country of origin", 0],
				["Name Surname", 1],
				["Surname Name", 2]
			]);

		options.addOption("连续繁殖导致奴隶素质低于平均水平", "inbreeding")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		el.append(options.render());

		App.UI.DOM.appendNewElement("h2", el, "Age");
		options = new App.UI.OptionsGroup();

		options.addOption("Slave aging", "seeAge")
			.addValue("Enabled", 1).on().addValue("庆祝生日，但不增长年龄。", 2).addValue("Disabled", 0).off();

		options.addOption("Slave age distribution", "pedoMode").addComment("在萝莉模式下，大多数新奴隶年龄未满18岁。可能不适用于自定义奴隶和特定事件中的奴隶。")
			.addValue("Loli mode", 1, () => V.minimumSlaveAge = 5).addValue("Normal mode", 0);

		options.addOption("Hero slave lolifier", "lolifier").addComment("献给那些对 lolimode 版本不满意的人。")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		V.minimumSlaveAge = Math.clamp(V.minimumSlaveAge, 3, 18);
		options.addOption("游戏中出现的奴隶年龄不会低于", "minimumSlaveAge").showTextBox();

		options.addOption(`对年龄小于${V.minimumSlaveAge}的奴隶的猥亵是`, "extremeUnderage")
			.addValue("Permitted", 1).on().addValue("Forbidden", 0).off();

		V.retirementAge = Math.clamp(V.retirementAge, V.minimumSlaveAge + 1, 120);
		options.addOption("初始退休年龄将为", "retirementAge")
			.addComment("如果设置低于45，可能会导致新游戏和初始奴隶出现问题。").showTextBox();

		V.idealAge = Math.clamp(V.idealAge, minAge, maxAge);
		options.addOption("性吸引力的巅峰年龄", "idealAge")
			.addComment("感知到的美貌会随着外貌偏离理想状态（更年轻或更年长）的程度而下降。").showTextBox();

		V.fertilityAge = Math.clamp(V.fertilityAge, 3, 18);
		options.addOption("如果奴隶年龄低于此值，将无法怀孕", "fertilityAge").showTextBox();

		V.potencyAge = Math.clamp(V.potencyAge, 3, 18);
		options.addOption("如果奴隶年龄低于此值，将无法使他人怀孕", "potencyAge").showTextBox();

		options.addOption("Age penalties are", "AgePenalty").addComment("因年龄导致的工作和职业惩罚。")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		options.addOption("子女随年龄成长设置为", "loliGrow")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		el.append(options.render());

		return el;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function importExportContent() {
		const el = new DocumentFragment();

		App.UI.DOM.appendNewElement("div", el, "此功能目前处于实验阶段。", ["warning"]);

		const textareaElement = App.UI.DOM.makeElement("textarea", App.Intro.getNondefaultOptionsAsJSON());

		App.UI.DOM.appendNewElement("div", el,
			App.UI.DOM.link("Export game options", () => {
				textareaElement.value = App.Intro.getNondefaultOptionsAsJSON();
			})
		);
		App.UI.DOM.appendNewElement("div", el,
			App.UI.DOM.link(
				"Import game options",
				() => {
					const optionsFromJSON = Serial.parse(textareaElement.value);
					const tooltipsEnabled = V.tooltipsEnabled;
					App.Intro.assignOnlyMatchingKeys(V, optionsFromJSON, App.Data.defaultGameOptions);
					if (tooltipsEnabled !== V.tooltipsEnabled) {
						App.UI.GlobalTooltips.update();
					}
					if (V.secExpEnabled) {
						// App.Mods.SecExp.Obj.Init() is safe to call multiple times; it runs each time backward-compatibility is run.
						// This creates the options structure for the Security Expansion.
						App.Mods.SecExp.Obj.Init();
						App.Intro.assignOnlyMatchingKeys(V, optionsFromJSON, App.Data.defaultGameOptions);
					}
					if (V.targetArcology.fs !== "New") {
						// This is basically a general sanity-check-and-repair for established arcologies;
						// should we just always run this independent of import?
						if (!V.targetArcology.name) {
							V.targetArcology.name = App.Intro.getNameForArcology(V.targetArcology);
						}
						if (V.targetArcology.prosperity) {
							V.targetArcology.prosperity = Math.clamp(V.targetArcology.prosperity, 40, 60);
						} else {
							V.targetArcology.prosperity = either(40, 50, 60);
						}
						if (V.targetArcology.citizens) {
							V.targetArcology.citizens = Math.clamp(V.targetArcology.citizens, -1, 1);
						} else {
							V.targetArcology.citizens = random(-1, 1);
						}
						if (V.targetArcology.FSProgress) {
							V.targetArcology.FSProgress = Math.clamp(V.targetArcology.FSProgress, 10, 50);
						} else {
							V.targetArcology.FSProgress = either(10, 30, 50);
						}
						if (!App.Data.Arcology.Terrain.includes(V.targetArcology.terrain)) {
							V.targetArcology.terrain = App.Data.Arcology.Terrain.random();
						}
						V.terrain = V.targetArcology.terrain;
						if (!App.Data.Arcology.Continents.includes(V.targetArcology.continent)) {
							V.targetArcology.continent = App.Data.Arcology.Continents.random();
						}
						V.continent = V.targetArcology.continent;
						if (!V.targetArcology.language) {
							V.targetArcology.language = App.Intro.getLanguageForArcology(V.targetArcology);
						}
						V.language = V.targetArcology.language;
						const env = {terrain: V.targetArcology.terrain, established: true, fs: V.targetArcology.fs};
						const preset = App.Arcology.randomPreset(env).construct(env);
						V.targetArcology.building = preset.building;
						V.targetArcology.apply = preset.apply;
						V.targetArcology.apply(); // pretty sure this does nothing
					}
					App.UI.reload();
				}
			)
		);

		el.append(textareaElement);

		return el;
	}

	function continueNormal() {
		if (V.freshPC === 1 || V.saveImported === 0) {
			switch (V.PC.career) {
				case "arcology owner":
					V.PC.skill.trading = 100;
					V.PC.skill.warfare = 100;
					V.PC.skill.hacking = 100;
					V.PC.skill.slaving = 100;
					V.PC.skill.engineering = 100;
					V.PC.skill.medicine = 100;
					V.PC.skill.combat = 100;
					break;
				case "wealth":
					if (V.PC.vagina === 1) {
						V.PC.vagina = 2;
					}
					V.PC.muscles = 0;
					break;
				case "trust fund":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.warfare = -50;
					V.PC.skill.slaving = -50;
					V.PC.skill.engineering = -50;
					V.PC.skill.medicine = -50;
					V.PC.muscles = 0;
					break;
				case "rich kid":
					V.PC.intelligenceImplant = 5;
					V.PC.skill.trading = -25;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -25;
					V.PC.muscles = 0;
					break;
				case "capitalist":
					V.PC.skill.trading = 100;
					V.PC.muscles = 0;
					break;
				case "entrepreneur":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = 50;
					V.PC.skill.warfare = -25;
					V.PC.skill.slaving = -25;
					V.PC.skill.engineering = -25;
					V.PC.skill.medicine = -25;
					V.PC.muscles = 0;
					break;
				case "business kid":
					V.PC.intelligenceImplant = 5;
					V.PC.skill.warfare = -80;
					V.PC.skill.slaving = -80;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -20;
					V.PC.muscles = 0;
					break;
				case "mercenary":
					V.PC.skill.warfare = 100;
					V.PC.skill.combat = 70;
					V.PC.muscles = 50;
					break;
				case "recruit":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = -25;
					V.PC.skill.warfare = 50;
					V.PC.skill.slaving = -25;
					V.PC.skill.engineering = -25;
					V.PC.skill.medicine = -25;
					V.PC.skill.combat = 50;
					V.PC.muscles = 40;
					break;
				case "child soldier":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -100;
					V.PC.skill.slaving = -80;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -80;
					V.PC.skill.combat = 30;
					break;
				case "slaver":
					V.PC.skill.slaving = 100;
					V.PC.skill.combat = 50;
					V.PC.muscles = 50;
					break;
				case "slave overseer":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = -20;
					V.PC.skill.warfare = -20;
					V.PC.skill.slaving = 50;
					V.PC.skill.engineering = -25;
					V.PC.skill.medicine = -20;
					V.PC.skill.combat = 30;
					V.PC.muscles = 50;
					break;
				case "slave tender":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -60;
					V.PC.skill.hacking = -100;
					V.PC.muscles = 10;
					break;
				case "engineer":
					V.PC.skill.engineering = 100;
					break;
				case "construction":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = -25;
					V.PC.skill.warfare = -50;
					V.PC.skill.slaving = -25;
					V.PC.skill.engineering = 50;
					V.PC.skill.medicine = -25;
					V.PC.skill.hacking = -20;
					V.PC.muscles = 50;
					break;
				case "worksite helper":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -80;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = 0;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -100;
					break;
				case "medicine":
					V.PC.skill.medicine = 100;
					V.PC.muscles = 0;
					V.consumerDrugs = 1;
					break;
				case "medical assistant":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = -25;
					V.PC.skill.warfare = -50;
					V.PC.skill.slaving = -25;
					V.PC.skill.engineering = -25;
					V.PC.skill.medicine = 50;
					V.PC.skill.hacking = -20;
					V.PC.muscles = 0;
					break;
				case "nurse":
					V.PC.intelligenceImplant = 5;
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.hacking = -20;
					V.PC.muscles = 0;
					break;
				case "celebrity":
					if (V.PC.vagina === 1) {
						V.PC.vagina = 2;
					}
					V.PC.muscles = 0;
					break;
				case "rising star":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = -50;
					V.PC.skill.warfare = -50;
					V.PC.skill.slaving = -50;
					V.PC.skill.engineering = -50;
					V.PC.skill.medicine = -50;
					V.PC.muscles = 0;
					break;
				case "child star":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -20;
					V.PC.muscles = 0;
					break;
				case "BlackHat":
					V.PC.skill.hacking = 100;
					V.PC.muscles = -20;
					break;
				case "hacker":
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = -50;
					V.PC.skill.warfare = -50;
					V.PC.skill.slaving = -50;
					V.PC.skill.engineering = -50;
					V.PC.skill.medicine = -50;
					V.PC.skill.hacking = 50;
					V.PC.muscles = -20;
					break;
				case "script kiddy":
					V.PC.intelligenceImplant = 5;
					V.PC.skill.trading = -80;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -80;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = 20;
					V.PC.muscles = -20;
					break;
				case "escort":
					if (V.PC.vagina >= 0) {
						V.PC.vagina = 4;
					}
					V.PC.anus = 1;
					V.PC.clothes = "a slutty outfit";
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = 50;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = 10;
					V.PC.skill.hacking = 10;
					V.PC.muscles = 0;
					break;
				case "prostitute":
					if (V.PC.vagina >= 0) {
						V.PC.vagina = 3;
					}
					V.PC.anus = 1;
					V.PC.clothes = "a slutty outfit";
					V.PC.intelligenceImplant = 0;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -50;
					V.PC.skill.hacking = -20;
					V.PC.muscles = 0;
					break;
				case "child prostitute":
					if (V.PC.vagina >= 0) {
						V.PC.vagina = 2;
					}
					V.PC.anus = 1;
					V.PC.clothes = "a slutty outfit";
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -50;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -80;
					V.PC.muscles = -20;
					break;
				case "servant":
					V.PC.clothes = "a nice maid outfit";
					V.PC.intelligenceImplant = 0;
					if (V.PC.vagina >= 1) {
						V.PC.vagina = 3;
					}
					if (V.PC.vagina >= 0) {
						V.PC.geneticQuirks.fertility = 2;
					} else {
						V.PC.geneticQuirks.fertility = 1;
					}
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -100;
					V.PC.muscles = 0;
					V.PC.digestiveSystem = "atrophied";
					break;
				case "handmaiden":
					V.PC.clothes = "a nice maid outfit";
					V.PC.intelligenceImplant = 0;
					if (V.PC.vagina >= 1) {
						V.PC.vagina = 3;
					}
					if (V.PC.vagina >= 0) {
						V.PC.geneticQuirks.fertility = 2;
					} else {
						V.PC.geneticQuirks.fertility = 1;
					}
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -100;
					V.PC.muscles = 0;
					V.PC.geneticQuirks.fertility = 1;
					V.PC.digestiveSystem = "atrophied";
					break;
				case "child servant":
					V.PC.clothes = "a nice maid outfit";
					V.PC.intelligenceImplant = 0;
					if (V.PC.vagina >= 1) {
						V.PC.vagina = 2;
					}
					if (V.PC.vagina >= 0) {
						V.PC.geneticQuirks.fertility = 2;
					} else {
						V.PC.geneticQuirks.fertility = 1;
					}
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -100;
					V.PC.muscles = 0;
					V.PC.geneticQuirks.fertility = 1;
					V.PC.digestiveSystem = "atrophied";
					break;
				case "gang":
					if (V.PC.vagina === 1) {
						V.PC.vagina = 2;
					}
					V.PC.intelligenceImplant = 15;
					V.PC.skill.trading = 50;
					V.PC.skill.warfare = 50;
					V.PC.skill.slaving = 50;
					V.PC.skill.engineering = -100;
					V.PC.skill.hacking = 50;
					V.PC.skill.combat = 50;
					V.PC.muscles = 60;
					break;
				case "hoodlum":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.warfare = -20;
					V.PC.skill.slaving = -20;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -50;
					V.PC.skill.hacking = 0;
					V.PC.skill.combat = 30;
					break;
				case "street urchin":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -20;
					V.PC.skill.warfare = -40;
					V.PC.skill.slaving = -80;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -100;
					V.PC.skill.combat = 10;
					break;
				case "test subject":
					V.PC.intelligenceImplant = 0;
					V.PC.skill.trading = -100;
					V.PC.skill.warfare = -100;
					V.PC.skill.slaving = -100;
					V.PC.skill.engineering = -100;
					V.PC.skill.medicine = -100;
					V.PC.skill.hacking = -100;
					V.PC.muscles = -100;
					V.PC.boobs = 50000;
					V.PC.lactation = 1;
					V.PC.lactationAdaptation = 100;
					if (V.PC.pubertyXX === 1) {
						V.PC.pregType = 100;
						V.PC.preg = 27;
					} else {
						V.PC.bellyImplant = 800000;
					}
					V.PC.pregAdaptation = 200;
					V.PC.hips = 3;
					V.PC.butt = 20;
					V.PC.dick = 50;
					V.PC.balls = 100;
					V.PC.weight = 200;
					V.PC.digestiveSystem = "atrophied";
					break;
			}
			if (V.PC.rumor === "diligence") {
				if (V.PC.muscles < 30) {
					V.PC.muscles += 20;
				}
			} else if (V.PC.rumor === "force") {
				V.PC.muscles += 20;
			}
			// I hope this works
			App.Verify.playerState(V.PC);

			if (V.PC.dick >= 3) {
				V.PC.geneticQuirks.wellHung = 2;
			}
			if (V.PC.title === 0) {
				V.PC.hLength = 15;
				V.PC.waist = -20;
				V.PC.voice = 2;
			}
			if (V.PC.eye.right.vision === 1 || V.PC.eye.left.vision === 1) {
				V.PC.eyewear = "corrective glasses";
			}
			if (V.PC.physicalAge >= 14) {
				if (V.PC.balls > 0) {
					V.PC.pubertyXY = 1;
				}
				if (V.PC.ovaries > 0) {
					V.PC.pubertyXX = 1;
				}
			}
			if (V.PC.pubertyXX === 0 && V.PC.pubertyXY === 0) {
				if (V.PC.physicalAge < 11) {
					V.PC.energy = 20;
				} else if (V.PC.physicalAge < 12) {
					V.PC.energy = 30;
				} else if (V.PC.physicalAge < 13) {
					V.PC.energy = 40;
				}
			}
			if (V.PC.genes === "XX") {
				if (V.PC.ovaries === 1 && V.PC.pubertyXX > 0) {
					if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
						V.PC.hormoneBalance = 10;
					} else {
						V.PC.hormoneBalance = 50;
					}
				} else if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
					V.PC.hormoneBalance = -30;
				} else {
					V.PC.hormoneBalance = 10;
				}
			} else if (V.PC.genes === "XY") {
				if (V.PC.ovaries === 1 && V.PC.pubertyXX > 0) {
					if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
						V.PC.hormoneBalance = -10;
					} else {
						V.PC.hormoneBalance = 30;
					}
				} else {
					if (V.PC.balls > 0 && V.PC.pubertyXY > 0) {
						V.PC.hormoneBalance = -50;
					} else {
						V.PC.hormoneBalance = -10;
					}
				}
			}
			if (V.PC.preg > 0 && V.PC.preg > V.PC.pregData.normalBirth / 2) {
				V.PC.lactation = 1;
			}
			if (V.PC.pubertyXX === 1 && V.PC.physicalAge < V.PC.pubertyAgeXX) {
				V.PC.pubertyAgeXX = 8;
			}
			if (V.PC.pubertyXY === 1 && V.PC.physicalAge < V.PC.pubertyAgeXY) {
				V.PC.pubertyAgeXY = 8;
			}
			if (isInGenePool(V.PC)) {
				deleteGenePoolRecord(V.PC, true);
			}
			addToGenePool(V.PC);
		}

		V.PC.birthName = V.PC.slaveName;
		V.PC.birthSurname = V.PC.slaveSurname;

		if (V.saveImported === 1 && V.freshPC === 0 && V.PC.rules.living !== "luxurious") {
			if (V.PC.rules.living === "spare") {
				V.PC.rules.living = "normal";
			} else {
				V.PC.rules.living = "luxurious";
			}
		} else if (["celebrity", "child star", "rich kid", "rising star", "trust fund", "wealth"].includes(V.PC.career)) {
			V.PC.rules.living = "normal";
		} else {
			V.PC.rules.living = "spare";
		}
		App.Intro.initNationalities();
		SectorCounts(); // Update AProsperityCap
	}
};
/**
 * @param {boolean} isIntro
 * @returns {DocumentFragment}
 */
App.Intro.economy = function(isIntro) {
	const el = new DocumentFragment();
	App.UI.DOM.appendNewElement("h2", el, "Economy");

	let options = new App.UI.OptionsGroup();

	options.addOption("难度设置当前为", "baseDifficulty")
		.addValue("Very Easy", 1, () => V.economy = 200)
		.addValue("Easy", 2, () => V.economy = 125)
		.addValue("Default Difficulty", 3, () => V.economy = 100)
		.addValue("Hard", 4, () => V.economy = 80)
		.addValue("Very Hard", 5, () => V.economy = 67);

	V.localEcon = V.economy;
	options.addOption("Economic climate: ", "economy")
		.addValue("Very Easy", 200).customDescription("还不算真正糟糕。暂时不。")
		.addValue("Easy", 125).customDescription("情况变得有些严峻。")
		.addValue("Default Difficulty", 100).customDescription("Very serious.")
		.addValue("Hard", 80).customDescription("It won't be pretty.")
		.addValue("Very Hard", 67).customDescription("这是最后一舞。");

	if (V.difficultySwitch === 1) {
		V.econAdvantage = -2;
	}
	if (V.difficultySwitch === 0) {
		V.econRate = 0;
	}
	options.addOption("Economic forecast", "econRate").addComment("部分经济内容要求将此设置得比原版更难")
		.addValue("Vanilla", 0, () => V.difficultySwitch = 0)
		.addValue("Easy", 1, () => V.difficultySwitch = 1)
		.addValue("默认值", 2, () => V.difficultySwitch = 1)
		.addValue("Hard", 4, () => V.difficultySwitch = 1);

	/* Not functional yet
	All the things you need to run your arcology are getting more expensive
	if (V.incomeMod === 0) {
		while all forms of income <strong>remain static</strong>.
			[[Easier|Intro Summary][V.incomeMod = 1]]
	} else if (V.incomeMod === 1) {
		while all forms of income <strong>rise but cannot keep pace</strong>.
		[[Harder|Intro Summary][V.incomeMod = 0]] | [[Easier|Intro Summary][V.incomeMod = 2]]
	} else {
		but luckily all forms of income <strong>rise in lockstep</strong>.
		[[Harder|Intro Summary][V.incomeMod = 1]]
	}
	*/

	if (isIntro) {
		setup();
	}

	// changing between standard and custom variety, or between standard variety settings, would require rerunning initNationalities(), and that resets LOTS of shit that shouldn't be done during a game.
	// TODO: consider splitting up initNationalities so you can cheat variety settings correctly
	if (isIntro) {
		if (!V.customVariety) {
			options.addCustomOption("你正在使用标准化的奴隶贸易渠道。")
				.addButton("自定义奴隶贸易", () => { V.customVariety = 1; V.customWA = 0; }, "Customize Slave Trade");

			options.addOption("", "internationalTrade")
				.addValue("Allow intercontinental trade", 1).on().customDescription("奴隶贸易是 <strong>国际性的，</strong> 因此可获得的奴隶种类更为丰富。")
				.addValue("将贸易限制为大陆范围", 0).off().customDescription("奴隶贸易是 <strong>洲内的，</strong> 因此可获得的奴隶种类较为有限。");

			if (V.internationalTrade === 1) {
				options.addOption("国际奴隶种类为", "internationalVariety")
					.addValue("Normalized national variety", 1).customDescription("<strong>已归一化，</strong>因此小国出现的频率几乎会和大国一样多。")
					.addValue("半写实的国家多样性", 0).customDescription("<strong>半写实，</strong>因此人口更多的国家会更常见。");
			}
		} else {
			options.addCustomOption("国籍分布已自定义。")
				.addButton("调整奴隶贸易", () => { V.customWA = 0; V.customVariety = 1; }, "Customize Slave Trade")
				.addButton("Stop customizing", () => { delete V.customVariety; });
		}
	}

	if (V.customVariety) {
		options.addCustom(App.UI.nationalitiesDisplay());
	}

	options.addOption("", "plot")
		.addValue("启用非色情事件", 1).on().customDescription("游戏模式：<strong>双手</strong>。包含与变化中的世界有关的非色情事件。")
		.addValue("禁用非色情事件", 0).off().customDescription("游戏模式：<strong>单手</strong>。不包含与变化中的世界有关的非色情事件。");

	el.append(options.render());
	return el;

	function setup() {
		V.mods.food.cost = Math.trunc(2500 / V.economy);
		V.drugsCost = Math.trunc(10000 / V.economy);
		V.rulesCost = Math.trunc(10000 / V.economy);
		V.modCost = Math.trunc(5000 / V.economy);
		V.surgeryCost = Math.trunc(30000 / V.economy);
	}
};

App.Intro.arcDefault = function() {
	App.Intro.assignOnlyMatchingKeys(V, App.Data.defaultGameOptions, App.Data.defaultGameOptions);
	// Q: lol, what?
	// A: No, there really is a reason for this. If we just Object.assign(V, App.Data.defaultGameOptions),
	// then V.PC will be overwritten with App.Data.defaultGameOptions.PC.
	// But V.PC is a complex object with many not-necessarily-editable properties (must like V itself),
	// whereas App.Data.defaultGameOptions.PC is a simple object with only properties that should be editable.
	// Similarly for V.SF.
	App.UI.GlobalTooltips.update();
};
