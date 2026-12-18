// cSpell:ignore SSAA, Oobabooga

/** @returns {DocumentFragment} */
App.UI.optionsPassage = function() {
	const el = new DocumentFragment();
	App.UI.DOM.appendNewElement("h1", el, `游戏选项`);
	App.Utils.PassageSwitchHandler.set(App.EventHandlers.optionsChanged);
	el.append(intro());

	try {
		const tabBar = new App.UI.Tabs.TabBar("选项");
		tabBar.addTab("Display", "display", App.Intro.display(false));
		tabBar.addTab("内容与风味", "content-flavor", App.Intro.contentAndFlavor(false));
		tabBar.addTab("Mods", "mods", mods());
		tabBar.addTab("调试与作弊", "debug-cheating", debugCheating());
		if (V.cheatMode) {
			tabBar.addTab("Cheats", "cheat", cheat());
			tabBar.addTab("作弊编辑学校", "cheat-school", cheatSchools());
		}
		tabBar.addTab("新游戏加成", "new-game-plus", newGamePlus());
		tabBar.addTab("实验性", "experimental", experimental());
		el.append(tabBar.render());
	} catch (e) {
		App.UI.DOM.appendNewElement("p", el,
			"无法显示选项。请尝试运行向后兼容，看看问题是否仍然存在。",
			["bold", "error"]);
		el.append(App.UI.DOM.formatException(e));
	}
	return el;

	/**
	 * @returns {DocumentFragment} the header for the `游戏选项` menu
	 */
	function intro() {
		const el = new DocumentFragment();

		const options = new App.UI.OptionsGroup();
		options.addOption("周末自动保存当前为", "autosave")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
		el.append(options.render());

		const table = App.UI.DOM.appendNewElement("table", el);
		fillRow([
			`你当前正在游玩：`,
			`FC 版本：${App.Version.base}，`,
			`模组版本：${App.Version.pmod}，`,
			`构建：${App.Version.release}${App.Version.commitHash ? `, commit: ${App.Version.commitHash}` : ``}.`
		]);
		fillRow([
			`此存档创建于：`,
			App.UI.DOM.makeElement("span", `FC 版本：${V.ver}，`, (V.ver !== App.Version.base) ? ["yellow"] : null),
			App.UI.DOM.makeElement("span", `模组版本：${V.pmodVer}，`, (V.pmodVer !== App.Version.pmod) ? ["yellow"] : null),
			App.UI.DOM.makeElement("span", `版本：${V.releaseID}${V.commitHash ? `, commit: ${V.commitHash}.` : `.`}`, (V.releaseID !== App.Version.release) ? ["red"] : null)
		]);

		/**
		 * Creates a html table row and fills it with contents
		 * @param {any[]} contents
		 */
		function fillRow(contents) {
			const row = App.UI.DOM.appendNewElement("tr", table);
			for (const content of contents) {
				App.UI.DOM.appendNewElement("td", row, content);
			}
		}

		const links = [];
		links.push(App.UI.DOM.passageLink("应用向后兼容性更新", "向后兼容性"));

		links.push(
			App.UI.DOM.link(
				`重置大家庭模式控制器`,
				() => {
					resetFamilyCounters();
					const span = document.createElement("span");
					span.classList.add("note");
					App.UI.DOM.appendNewElement("span", span, "Done: ", ["lightgreen"]);
					span.append("所有家庭关系已被冲刷重置。");
					jQuery(results).empty().append(span);
				},
				[],
				"",
				"清除并重建 .sister 和 .daughter 追踪。"
			)
		);

		if (isNaN(V.rep)) {
			links.push(
				App.UI.DOM.link(
					`重置声望（${V.rep}）`,
					() => {
						V.rep = 0;
						jQuery(results).empty().append(`声望重置为 ${V.rep}`);
					},
					[],
					"选项"
				)
			);
		}

		if (isNaN(V.rep)) {
			links.push(
				App.UI.DOM.link(
					`重置金钱（${V.cash}）`,
					() => {
						V.cash = 500;
						jQuery(results).empty().append(`现金已重置为 ${V.cash}`);
					},
					[],
					"选项"
				)
			);
		}

		const div = App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links), ["margin-bottom"]);
		// Results
		const results = App.UI.DOM.appendNewElement("div", div);

		return el;
	}

	/**
	 * @returns {DocumentFragment} the contents of the `Mods` tab for the `游戏选项` menu
	 */
	function mods() {
		const el = new DocumentFragment();
		let options;
		let option;

		options = new App.UI.OptionsGroup();

		options.addOption("特殊部队模组目前", "Toggle", V.SF)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("<div>此模组在第72周后触发。它与基础游戏正典更新冲突之处为非正典内容。</div>");

		options.addOption("安全扩展模组是", "secExpEnabled")
			.addValue("Enabled", 1).on()
			.addValue("已禁用", 0).off()
			.addGlobalCallback(() => { App.Mods.SecExp.Obj.Init(); })
			.addComment("<div>该模组可在任何时刻启用，但如果在游戏后期才启用，可能会导致游戏失衡。");

		option = options.addOption("Catmod 目前是", "seeCats")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
		if (V.seeCats) {
			option.addComment(`禁用猫娘模组不会杀死现有的猫娘，那得你自己动手。<span style="font-style:normal">😿</span>`);
		}

		// food system is experimental again
		// options.addOption("食物模组是", "enabled", V.mods.food)
		// 	.addValue("Enabled", true).on().addValue("已禁用", false).off();
		// options.addComment("此模组将启用食物供应与需求。此模组可随时激活/停用。");

		el.append(options.render());

		if (V.secExpEnabled > 0) {
			App.UI.DOM.appendNewElement("h2", el, `安保扩展模组选项`);
			options = new App.UI.OptionsGroup();

			if (V.SecExp.settings.battle.enabled > 0 || V.SecExp.settings.rebellion.enabled > 0) {
				options.addOption("详细的战斗统计是", "showStats", V.SecExp.settings)
					.addValue("Shown", 1).on().addValue("Hidden", 0).off()
					.addComment("详细统计数据和战斗回合的可见性。");

				options.addOption("难度是", "difficulty", V.SecExp.settings)
					.addValueList([["极其困难", 2], ["非常困难", 1.5], ["Hard", 1.25], ["Normal", 1], ["Easy", 0.75], ["非常容易", 0.5]]);

				options.addOption("单位描述是", "unitDescriptions", V.SecExp.settings)
					.addValue("缩写", 1).addValue("总结", 0);
			}

			options.addOption("战斗是", "enabled", V.SecExp.settings.battle)
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

			options.addOption("叛乱是", "enabled", V.SecExp.settings.rebellion)
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

			if (V.SecExp.settings.battle.enabled > 0) {
				options.addOption("战斗频率", "frequency", V.SecExp.settings.battle)
					.addValueList([["极高", 2], ["很高", 1.5], ["High", 1.25], ["Normal", 1], ["Low", 0.75], ["Very low", 0.5]]);
			}

			if (V.SecExp.settings.rebellion.enabled > 0) {
				options.addOption("叛乱积累", "speed", V.SecExp.settings.rebellion)
					.addValueList([["极快", 2], ["很快", 1.5], ["Fast", 1.25], ["Normal", 1], ["Slow", 0.75], ["非常缓慢", 0.5]]);
			}

			if (V.SecExp.settings.battle.enabled > 0) {
				options.addOption("指挥官每赢得 10 场胜利便获得一级威望等级", "allowSlavePrestige", V.SecExp.settings.battle)
					.addValue("Yes", 1).on().addValue("不", 0).off();
			}

			if (V.SecExp.settings.battle.enabled > 0) {
				options.addOption("强制战斗", "force", V.SecExp.settings.battle)
					.addValue("Yes", 1).on().addValue("不", 0).off();
			}
			if (V.SecExp.settings.rebellion.enabled > 0) {
				options.addOption("强制叛乱", "force", V.SecExp.settings.rebellion)
					.addValue("Yes", 1).on().addValue("不", 0).off()
					.addComment("叛乱优先于战斗。");
			}

			if (V.SecExp.settings.battle.enabled > 0) {
				options.addOption("游戏后期的大规模战斗是", "enabled", V.SecExp.settings.battle.major)
					.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
					.addComment("第120周后更可能出现");
			}

			if (V.SecExp.settings.battle.enabled > 0 && V.SecExp.settings.battle.major.enabled > 0) {
				options.addOption("倍率是", "mult", V.SecExp.settings.battle.major)
					.addValueList([["极高", 2], ["很高", 1.5], ["High", 1.25], ["Normal", 1], ["Low", 0.75], ["Very low", 0.5]]);

				options.addOption("本周有一场重大战役正在", "force", V.SecExp.settings.battle.major)
					.addValue("保证", 1).on().addValue("不保证", 0).off();
			}

			if (V.SecExp.settings.battle.enabled > 0 && V.SecExp.settings.battle.major.enabled > 0) {
				options.addOption("战斗失败则游戏结束", "gameOver", V.SecExp.settings.battle.major)
					.addValue("Yes", 1).on().addValue("不", 0).off();
			}

			if (V.SecExp.settings.rebellion.enabled > 0) {
				options.addOption("叛乱失败则游戏结束", "gameOver", V.SecExp.settings.rebellion)
					.addValue("Yes", 1).on().addValue("不", 0).off();
			}

			el.append(options.render());

			const subHeading = document.createElement("div");
			subHeading.classList.add("subHeading");

			if (V.debugMode || V.cheatMode || V.cheatModeM) {
				App.UI.DOM.appendNewElement("div", subHeading, "调试/作弊", ["bold"]);
				let td;
				let links;
				const table = document.createElement("table");
				table.classList.add("invisible");
				el.append(table);

				let tr = document.createElement("tr");
				tr.style.textAlign = "center";

				td = createTd();
				links = [];
				links.push(
					App.UI.DOM.link(
						"设置忠诚度为高",
						() => {
							changeLoyalty("high");
						},
						[],
						"Options"
					)
				);
				links.push(
					App.UI.DOM.link(
						"设置忠诚度为中等",
						() => {
							changeLoyalty("average");
						},
						[],
						"Options"
					)
				);
				links.push(
					App.UI.DOM.link(
						"设置忠诚度为低",
						() => {
							changeLoyalty("low");
						},
						[],
						"Options"
					)
				);
				links.push(
					App.UI.DOM.link(
						"随机化忠诚度",
						() => {
							changeLoyalty("random");
						},
						[],
						"Options"
					)
				);

				td.append(App.UI.DOM.generateLinksStrip(links));
				tr.append(td);
				table.append(tr);

				tr = document.createElement("tr");
				tr.style.textAlign = "center";
				td = createTd();
				links = [];
				links.push(App.UI.DOM.link(
					"给予权威",
					() => {
						App.Mods.SecExp.authorityX(1000);
					},
					[],
					"Options"
				));
				links.push(App.UI.DOM.link(
					"移除权威",
					() => {
						App.Mods.SecExp.authorityX(-1000);
					},
					[],
					"Options"
				));
				td.append(App.UI.DOM.generateLinksStrip(links));
				tr.append(td);
				table.append(tr);

				tr = document.createElement("tr");
				td = document.createElement("td");
				td.style.textAlign = "right";
				links = [];
				links.push(App.UI.DOM.link(
					"提高安全",
					() => {
						V.SecExp.core.security = Math.clamp(V.SecExp.core.security + 5, 0, 100);
					},
					[],
					"Options"
				));
				links.push(App.UI.DOM.link(
					"降低安全",
					() => {
						V.SecExp.core.security = Math.clamp(V.SecExp.core.security - 5, 0, 100);
					},
					[],
					"Options"
				));
				tr.append(App.UI.DOM.generateLinksStrip(links));
				tr.append(td);

				td = document.createElement("td");
				td.style.textAlign = "left";
				links = [];
				links.push(App.UI.DOM.link(
					"提高犯罪",
					() => {
						V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow + 5, 0, 100);
					},
					[],
					"Options"
				));
				links.push(App.UI.DOM.link(
					"降低犯罪",
					() => {
						V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow - 5, 0, 100);
					},
					[],
					"Options"
				));
				tr.append(App.UI.DOM.generateLinksStrip(links));
				tr.append(td);
				table.append(tr);

				tr = document.createElement("tr");
				td = document.createElement("td");
				td.style.textAlign = "right";
				links = [];
				links.push(App.UI.DOM.link(
					"提供民兵人力",
					() => {
						V.SecExp.units.militia.free += 30;
					},
					[],
					"Options"
				));
				links.push(App.UI.DOM.link(
					"移除民兵人力",
					() => {
						V.SecExp.units.militia.free = Math.max(V.SecExp.units.militia.free - 30, 0);
					},
					[],
					"Options"
				));
				tr.append(App.UI.DOM.generateLinksStrip(links));
				tr.append(td);

				td = document.createElement("td");
				td.style.textAlign = "left";
				links = [];
				links.push(App.UI.DOM.link(
					"给予雇佣兵人力",
					() => {
						V.SecExp.units.mercs.free += 30;
					},
					[],
					"Options"
				));
				links.push(App.UI.DOM.link(
					"移除雇佣兵人力",
					() => {
						V.SecExp.units.mercs.free = Math.max(V.SecExp.units.mercs.free - 30, 0);
					},
					[],
					"Options"
				));
				tr.append(App.UI.DOM.generateLinksStrip(links));
				tr.append(td);
				table.append(tr);
				subHeading.append(table);
				el.append(subHeading);
			}	/* closes cheatmode check */
		} /* closes SecExp check*/
		return el;

		/**
		 * creates a html table cell and returns it
		 * @returns {HTMLTableCellElement}
		 */
		function createTd() {
			const td = document.createElement("td");
			td.style.columnSpan = "2";
			return td;
		}

		/**
		 *
		 * @param {"high"|"average"|"low"|"random"} level
		 */
		function changeLoyalty(level) {
			const numberMap = new Map([
				["high", [80, 100]],
				["average", [40, 60]],
				["low", [20]],
				["random", [100]],
			]);

			App.Mods.SecExp.unit.squads("human").forEach(u => u.loyalty = numberGenerator());
			/**
			 * returns a randomized value based off level and numberMap
			 * @returns {number}
			 */
			function numberGenerator() {
				const range = numberMap.get(level);
				if (range[1]) {
					return random(range[0], range[1]);
				} else {
					return random(range[0]);
				}
			}
		}
	}

	/**
	 * @returns {DocumentFragment} the contents of the `Cheats` tab for the `游戏选项` menu
	 */
	function cheat() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		options.addOption("公司：各部门会产生管理费用", "disableOverhead", V.corp)
			.addValue("Yes", 0).on()
			.addValue("不", 1).off();
		options.addOption("生态穹顶性奴隶", "NPC奴隶").showTextBox();
		options.addOption("生态穹顶繁荣上限", "繁荣上限").showTextBox();
		options.addOption("庇护所虐待计数器", "shelterAbuse").showTextBox();
		el.append(options.render());

		el.append(App.Intro.economy(false));
		return el;
	}

	/**
	 * @returns {DocumentFragment} the contents of the `作弊编辑学校` tab for the `游戏选项` menu
	 */
	function cheatSchools() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		options.addCustom(App.UI.DOM.makeElement("h2", "Schools"));
		for (const [key, obj] of App.Data.misc.schools) {
			if (typeof obj.requirements === "function" && !obj.requirements()) {
				continue;
			}
			options.addCustom(App.UI.DOM.makeElement("h3", obj.title));
			options.addOption("购买的学生", "studentsBought", V[key]).showTextBox();
			options.addOption("升级", "schoolUpgrade", V[key])
				.addValueList([
					["None", 0],
					["Partial", 1],
					["Full", 2],
				]);
			options.addOption("迁移到摩天大楼", "schoolPresent", V[key])
				.addValue("不", 0).off()
				.addValue("Yes", 1).on();
			options.addOption("繁荣", "schoolProsperity", V[key]).showTextBox();
			options.addOption("Failed", "schoolAnnexed", V[key])
				.addValue("不", 0).off()
				.addValue("Yes", 1).on();
		}
		el.append(options.render());
		return el;
	}

	/**
	 * @returns {DocumentFragment} the contents of the `调试与作弊` tab for the `游戏选项` menu
	 */
	function debugCheating() {
		const el = new DocumentFragment();
		let options;
		let option;
		let links;
		let r;
		const popCap = menialPopCap();

		App.UI.DOM.appendNewElement("h2", el, `Debug`);

		options = new App.UI.OptionsGroup();

		options.addOption("调试模式是", "debugMode")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这会将段落添加到显示变量，并在侧边栏创建错误报告。");

		if (V.debugMode > 0) {
			options.addOption("<span class='choices'>调试模式的自定义功能部分是</span>", "debugModeCustomFunction")
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
			options.addOption("<span class='choices'>事件选择为</span>", "debugModeEventSelection")
				.addValue("Manual", 1).on().addValue("自动", 0).off();
		}

		options.addOption("报告由验证引起的变化为", "reportVerificationChanges")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将报告验证系统造成的大部分更改。虽然有用，但确实会让验证（以及由此延伸的修补）变慢");

		option = options.addCustomOption("遗传数组");
		if (V.cheatMode === 1) {
			option.addButton("编辑基因", () => { }, "编辑基因");
		} else {
			option.addComment("启用作弊模式以编辑基因。");
		}

		options.addCustomOption("规则助手").addButton("重置规则", () => { initRules(); }, "规则助手");

		options.addOption("通道分析仪是", "profiler")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("在每个段落底部输出性能数据。");

		el.append(options.render());

		App.UI.DOM.appendNewElement("h2", el, `作弊`);

		options = new App.UI.OptionsGroup();

		options.addOption("作弊模式是", "cheatMode")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将解锁一些通常受进度限制的选项。");

		if (V.cheatMode === 0) {
			el.append(options.render());
		} else {
			options.addOption("侧边栏作弊当前处于", "cheatModeM")
				.addValue("Shown", 1).on().addValue("Hidden", 0).off();

			options.addOption("奴隶衰老", "seeAge")
				.addValue("Enabled", 1).on().addValue("庆祝生日，但不增长年龄。", 2).addValue("已禁用", 0).off();

			options.addOption("你拥有所有的衣服", "cheatClothes")
				.addValue("Yes", 1).on().addValue("不", 0).off();

			el.append(options.render());

			links = [];

			links.push(
				App.UI.DOM.link(
					`增加 ${commaNum(100000)} 钱`,
					() => {
						V.cheater = 1;
						cashX(100000, "cheating");
					},
					[],
					"Options"
				)
			);

			links.push(
				App.UI.DOM.link(
					`Add ${commaNum(10000)} rep`,
					() => {
						V.cheater = 1;
						repX(10000, "cheating");
					},
					[],
					"Options"
				)
			);

			r = [];
			r.push(App.UI.DOM.generateLinksStrip(links));
			r.push(App.UI.DOM.makeElement("span", "作弊行为会在你的存档中被标记", "note"));
			App.Events.addNode(el, r, "div", "scLink2");

			SectorCounts();

			links = [];
			links.push(
				App.UI.DOM.link(
					"提高繁荣上限",
					() => {
						V.AProsperityCapModified += 10;
					},
					[],
					"Options"
				)
			);

			links.push(
				App.UI.DOM.link(
					"降低繁荣上限",
					() => {
						V.AProsperityCapModified -= 10;
					},
					[],
					"Options"
				)
			);
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links), "scLink2");

			links = [];
			links.push(
				App.UI.DOM.link(
					"提高繁荣",
					() => {
						V.arcologies[0].prosperity = Math.clamp(V.arcologies[0].prosperity + 10, 0, V.AProsperityCap);
					},
					[],
					"Options"
				)
			);

			links.push(
				App.UI.DOM.link(
					"降低繁荣",
					() => {
						V.arcologies[0].prosperity = Math.clamp(V.arcologies[0].prosperity - 10, 0, V.AProsperityCap);
					},
					[],
					"Options"
				)
			);
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links), "scLink2");

			links = [];
			links.push(
				App.UI.DOM.link(
					"给予杂役奴隶",
					() => {
						V.menials = Math.clamp(V.menials + 30, 0, popCap.value);
					},
					[],
					"Options"
				)
			);

			links.push(
				App.UI.DOM.link(
					"移除杂役奴隶",
					() => {
						V.menials = Math.clamp(V.menials - 30, 0, popCap.value);
					},
					[],
					"Options"
				)
			);
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links), "scLink2");

			links = [];

			// Will no longer work as intended due to population changes
			links.push(
				App.UI.DOM.link(
					"增加市民",
					() => {
						V.lowerClass = Math.max(V.lowerClass + 200, 0);
					},
					[],
					"Options"
				)
			);

			// also no longer properly functional
			links.push(
				App.UI.DOM.link(
					"移除市民",
					() => {
						V.lowerClass = Math.max(V.lowerClass - 200, 0);
					},
					[],
					"Options"
				)
			);
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links), "scLink2");

			links = [];
			// Will work to a limited degree, minimums and maximums for slaves are set through population
			links.push(
				App.UI.DOM.link(
					"增加奴隶",
					() => {
						V.NPCSlaves = Math.max(V.NPCSlaves + 200, 0);
					},
					[],
					"Options"
				)
			);

			// Will work to a limited degree
			links.push(
				App.UI.DOM.link(
					"移除奴隶",
					() => {
						V.NPCSlaves = Math.max(V.NPCSlaves - 200, 0);
					},
					[],
					"Options"
				)
			);
			if (V.corp.Announced !== 1) {
				links = [];
				links.push(
					App.UI.DOM.link(
						"启用公司",
						() => {
							V.corp.Announced = 1;
						},
						[],
						"选项"
					)
				);
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links), "scLink2");
		}
		return el;
	}

	/**
	 * @returns {DocumentFragment} the contents of the `实验性` tab for the `游戏选项` menu
	 */
	function experimental() {
		const el = new DocumentFragment();
		let options;
		let r;

		r = [];
		r.push(`实验性就是这个意思：实验性的。以下选项可能处于一个`);
		r.push(App.UI.DOM.makeElement("span", `比平常更加不完整或破损的状态。`, "yellow"));
		r.push(App.UI.DOM.makeElement("span", `它们可能完全不起作用。`, "red"));
		r.push(`在启用其中任何一项之前，请务必备份存档；如果你确实感兴趣，可以考虑帮助改进它们。`);
		App.Events.addNode(el, r, "div", ["bold"]);

		options = new App.UI.OptionsGroup();

		V.experimental.farmyard = V.experimental.farmyard ?? false; // this is cheating. the proper way to handle this would be a patch, but I am being lazy and this should be okay
		options.addOption("农场", "farmyard", V.experimental)
			.addValue("Enabled", true).on().addValue("已禁用", false).off()
			.addComment("启用此项后可以建造农家院落。");

		if (V.experimental.farmyard) {
			options.addOption("食物模组是", "enabled", V.mods.food)
				.addValue("Enabled", true).on().addValue("已禁用", false).off()
				.addComment("此模组将启用食物供应与需求。此模组可随时激活/停用。");
		}

		if (V.seePreg !== 0) {
			options.addOption("育婴室是", "nursery", V.experimental)
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
				.addComment("这将启用实验性育儿室，允许玩家与成长中的奴隶儿童互动。是培育舱的替代方案。");
		}

		options.addOption("奴隶机器人（角色卡）生成是", "slaveBotGeneration")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将启用一个选项，可将奴隶导出为奴隶机器人（PNG角色卡），兼容 SillyTavern，用于由LLM支持的角色扮演。可在“记录”标签页中使用。角色卡可以重新导入 Free Cities 游戏。");

		options.addOption("奴隶互动中的实验性AI聊天标签页为 ", "aiChat")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将在奴隶互动中启用聊天标签页。它使用你选择的 LLM OpenAPI 端点。（不要使用 OPENAI，使用 Oobabooga、KoboldCPP 等）");

		if (V.aiChat === 1){
			options.addOption("API URL", "aiChatUrl").showTextBox().addComment("兼容 OpenAI 的自托管端点 URL。");
			options.addOption("AI聊天温度", "aiChatTemp").showTextBox().addComment("AI聊天的温度（创造力）。数值越低越可预测（从0.5开始，逐步调高）。");
			options.addOption("AI聊天最小_p", "aiChatMinP").showTextBox().addComment("最小概率。防止极不可能出现的词语冒出来。从0.05开始，往下调可更具创造性，调到极端可消除乱码。");
		}
		options.addOption("允许一个足够大的阴蒂来评估true in canPenetrate()", "clitoralPenetration", V.experimental)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("canPenetrate() 最初是按拥有阴茎来构建的，所以没有阴茎时并非所有场景都说得通。还可能导致尴尬的怀孕。");

		if (V.seeExtreme === 1 && V.seeBestiality === 1) {
			options.addOption("动物卵巢是", "animalOvaries", V.experimental)
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
				.addComment("这将允许奴隶被动物受孕。目前尚未实装。");
		}

		if (V.seeExtreme === 1) {
			options.addOption("晚宴聚会", "dinnerParty", V.experimental)
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
				.addComment("这将启用一个颇具争议但严重故障的事件。警告：虐杀、同类相食。");
		}

		if (V.debugMode && V.imageChoice === 1) {
			options.addOption("如果 Deepmurk 服装的美术尚未被报告，请在控制台记录", "reportMissingClothing", V.experimental)
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
		}

		options.addOption("规则助手目标增长表达式", "raGrowthExpr", V.experimental)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将允许在规则助手的成长目标设置器中使用 JavaScript 表达式。");

		options.addOption("新玩家生日事件", "tempEventToggle")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

		options.addOption("新互动", "interactions", V.experimental)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将启用开发中的奴隶互动功能。目前功能完整，但还有些粗糙。");

		options.addOption("性爱重做", "sexOverhaul", V.experimental)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这将启用一种与奴隶互动的新方式。目前可用，但缺少风味文本。");

		options.addOption("奴隶状态历史", "slaveHistory", V.experimental)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("奴隶表现附加追踪");

		options.addOption("RA排序输出", "raSortOutput", V.experimental)
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment("这会整理规则助手的输出。如果你有很多规则，但只想关注其中特定的一部分，这可能会对你有帮助。");

		options.addOption("生育周期", "menstruation")
			.addValue("Enabled", 1).on()
			.addValue("已禁用", 0, () => { V.menstruationKnown = 0; V.policies.contraceptivesBan = 0; V.pregnancyKnown = 0; }).off()
			.addComment("添加生育周期和月经。怀孕只能发生在受孕周。");

		if (V.menstruation) {
			options.addOption("生育周期意识", "menstruationKnown")
				.addValue("Always", 0).on().addValue("可发现的", 1).on().addValue("Never", 2).off()
				.addComment("生育周期是否已知？可发现会让生育周期在奴隶经期后变为已知。");
			options.addOption("怀孕意识", "pregnancyKnown")
				.addValue("Always", 0).on().addValue("可发现的", 1).off()
				.addComment("怀孕会立即被发现吗？");
		}

		options.addOption("随机奴隶事件重复控制", "level", V.eventControl)
			.addValue("无控制", 0, () => V.eventControl.RIEPerWeek = Math.min(V.eventControl.RIEPerWeek, 3))
			.addValue("Soft", 2, () => V.eventControl.RIEPerWeek = Math.min(V.eventControl.RIEPerWeek, 3))
			.addValue("Medium", 4, () => V.eventControl.RIEPerWeek = Math.min(V.eventControl.RIEPerWeek, 3))
			.addValue("High", 8)
			.addComment("这将控制随机奴隶事件及其参与者的重复，以增加变化。控制程度越高，它就会尝试在更多周内防止同一事件再次发生。");

		if (V.eventControl.level > 0) {
			options.addOption("其他随机事件重复控制", "otherTrack", V.eventControl)
				.addValue("Enabled", true).on().addValue("已禁用", false).off();

			options.addOption("每周随机奴隶事件的最大数量", "每周RIE", V.eventControl)
				.addValueList(V.eventControl.level > 4 ? [1, 2, 3, 4] : [1, 2, 3]);
		}

		el.append(options.render());

		App.UI.DOM.appendNewElement("div", el, "将选项导入正在进行的游戏有损坏游戏的风险，但你可以从本游戏导出选项，再导入到新游戏中。", ["warning"]);
		const textareaElement = App.UI.DOM.makeElement("textarea", App.Intro.getNondefaultOptionsAsJSON());
		el.append(textareaElement);

		el.append(App.UI.playerMods());
		return el;
	}

	/**
	 * @returns {DocumentFragment} the contents of the `新游戏加成` tab for the `游戏选项` menu
	 */
	function newGamePlus() {
		const f = new DocumentFragment();
		if ((V.releaseID >= 1000) || V.ver.startsWith("0.9") || V.ver.startsWith("0.8") || V.ver.startsWith("0.7") || V.ver.startsWith("0.6")) {
			App.UI.DOM.appendNewElement("div", f, `你可以带着现有奴隶中的至多五名（或更多）开始新游戏，不过除这些奴隶外的初始资源会减少。`);
			App.UI.DOM.appendNewElement("div", f, App.UI.DOM.link(
				"激活新游戏加",
				() => {
					V.ui = "start";
				},
				[],
				"新游戏加成"
			), ["indent"]);
			if (V.debugMode) {
				App.UI.DOM.appendNewElement("div", f, App.Arcology.purchase());
			}
		} else {
			App.UI.DOM.appendNewElement("div", f, `新游戏+不可用，因为本游戏不是以兼容版本开始的。`, ["note"]);
		}
		return f;
	}
};
/**
 *
 * @param {boolean} isIntro
 * @returns {DocumentFragment}
 */
App.Intro.display = function(isIntro) {
	const el = new DocumentFragment();
	let options;
	let r;

	App.UI.DOM.appendNewElement("h2", el, "Reports");

	options = new App.UI.OptionsGroup();

	options.addOption("周末报告的描述性细节为", "showEWD")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("周末报告的表现细节为", "showEWM")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("主套房报告中关于奴隶变动等详细信息是", "verboseDescriptions")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("周末奴隶产生的社会影响为", "compressSocialEffects", V.UI)
		.addValue("扩展", 0).on().addValue("压缩", 1).off();

	options.addOption("周末手风琴默认设置为", "useAccordion")
		.addValue("Open", 0).on().addValue("折叠", 1).off();

	options.addOption("收藏报告", "favSeparateReport")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("这将把你最喜爱的奴隶的报告移至单独的部分。");

	options.addOption("周报上的经济标签页是", "useTabs")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("设施的经济明细表为", "showEconomicDetails")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("经济报告中诸如贸易对文化的影响等邻近细节是", "showNeighborDetails")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("数字格式当前为", "formatNumbers")
		.addValue("本地化", 2).on().addValue("强制使用美国地区设置", 1).on().addValue("已禁用", 0).off()
		.addComment("这会让某些区域的数字按区域设置格式化，或强制使用美国区域设置（小数点为点号，逗号为千位分隔符）。");

	el.append(options.render());

	App.UI.DOM.appendNewElement("h2", el, "将军");

	options = new App.UI.OptionsGroup();

	options.addOption("主菜单显示的领导控制项", "positionMainLinks")
		.addValueList([["Above", 1], ["上下结构", 0], ["Below", -1]]);

	options.addOption("新模型用户界面", "newModelUI")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("顶层设施展示", "verticalizeArcologyLinks")
		.addValueList([["三列布局", 3], ["双栏", 2], ["单栏", 1], ["折叠", 0], ["Hidden", -1]]);

	options.addOption("主菜单生态建筑描述", "seeArcology")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("主菜单桌子描述", "seeDesk")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("主菜单新闻流", "seeFCNN")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("百科全书提供的提示为", "showTipsFromEncy")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("帮助提示工具是", "tooltipsEnabled")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment(`这主要面向新玩家。<span class='exampleTooltip noteworthy'>彩色文本</span>可以带有工具提示。`)
		.addGlobalCallback(App.UI.GlobalTooltips.update);

	options.addOption("通过选择文本创建提醒的功能", "remindersFromTextSelection")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("主菜单的奴隶标签页为", "useSlaveSummaryTabs")
		.addValue("Enabled", 1).on().addValue("卡片样式", 2).on().addValue("已禁用", 0).off();

	options.addOption("页面内奴隶列表滚动至", "useSlaveListInPageJSNavigation")
		.addValue("Always", 2).on().addValue("可折叠", 1).on().addValue("已禁用", 0).off();

	options.addOption("将特殊奴隶归入独立标签页", "useSlaveSummaryOverviewTab")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("包含所有奴隶的主菜单类别", "useSlaveArcologyTab")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("与你的玩物互动是", "fucktoyInteractionsPosition")
		.addValueList([["在它们旁边", 1], ["在页面底部", 0]]);

	options.addOption("在奴隶互动中隐藏标签", "slaveInteractLongForm")
		.addValue("Enabled", true).on().addValue("已禁用", false).off();

	options.addOption("在奴隶互动中隐藏自定义标签", "slaveInteractHideLabels")
		.addValue("Enabled", true).on().addValue("已禁用", false).off();

	options.addOption("周结束时保存警告", "endweekSaveWarning")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("购买选项是", "purchaseStyle")
		.addValue("Links", 'link').addValue("Buttons", 'button');

	options.addOption("默认规则助手模式是", "raDefaultMode")
		.addValue("Simple", 0).addValue("高级", 1);

	options.addOption("删除规则前的确认设置为", "raConfirmDelete")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("启用此项会打开一个对话框，以确认你确实要删除一条规则。");

	options.addOption(
		"某些奴隶描述链接前面的收藏和提醒按钮是",
		"addButtonsToSlaveLinks"
	)
		.addValue("Enabled", true).on().addValue("已禁用", false).off();

	options.addOption("妊娠报告是", "enabled", V.pregnancyNotice)
		.addValue("Enabled", true).on().addValue("已禁用", false).off()
		.addComment("你必须购买“妊娠监测系统升级”才能获得这些报告。");

	if (V.pregnancyNotice.enabled === true) {
		options.addOption("子级手风琴默认设为", "accordionCollapsed", V.pregnancyNotice)
			.addValue("Open", 0).on().addValue("与周末报告相同", -1).addValue("折叠", 1).off();
		options.addOption("怀孕报告中孩子的图像渲染是", "renderFetus", V.pregnancyNotice)
			.addValue("Enabled", true).on().addValue("已禁用", false).off()
			.addComment("需要“基础基因测序仪”才能渲染");
		options.addOption("当存在未处理的儿童时，继续按钮是", "nextLockout", V.pregnancyNotice)
			.addValue("Hidden", true).addValue("Shown", false);
	}

	el.append(options.render());

	r = [];
	r.push(`UI 主题选择器。可选择要加载的单个 CSS 文件。`);
	r.push(App.UI.DOM.makeElement("span", `该文件必须与 HTML 文件位于同一目录中，否则根本无法加载。`, "red"));
	r.push(App.UI.Theme.selector());
	App.Events.addParagraph(el, r);

	App.UI.DOM.appendNewElement("h2", el, "Sidebar");

	options = new App.UI.OptionsGroup();

	options.addOption("Style is", "Style", V.sideBarOptions)
		.addValue("Compact", 'compact').addValue("扩展", 'expanded');

	options.addOption("Cash is", "Cash", V.sideBarOptions)
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("维持费用是", "Upkeep", V.sideBarOptions)
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("性奴数量是", "性奴数量", V.sideBarOptions)
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("房间人口是", "roomPop", V.sideBarOptions)
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("GSP is", "GSP", V.sideBarOptions)
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("Rep is", "Rep", V.sideBarOptions)
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("结束一周前的确认设置为", "confirmWeekEnd", V.sideBarOptions)
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("启用此项会打开一个对话框，以确认你确实要结束一周。");

	if (V.secExpEnabled > 0) {
		options.addOption("权威是", "权威", V.sideBarOptions)
			.addValue("Shown", 1).on().addValue("Hidden", 0).off();

		options.addOption("安全是", "Security", V.sideBarOptions)
			.addValue("Shown", 1).on().addValue("Hidden", 0).off();

		options.addOption("Crime is", "Crime", V.sideBarOptions)
			.addValue("Shown", 1).on().addValue("Hidden", 0).off();
	}

	el.append(options.render());

	App.UI.DOM.appendNewElement("h3", el, "通知");

	options = new App.UI.OptionsGroup();

	options.addOption("可用的未来社会发展", "notifyFS", V.sideBarOptions)
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("准备好的孵化器坦克", "notifyIncubator", V.sideBarOptions)
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("可用的公司专业领域", "notifyCorp", V.sideBarOptions)
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	el.append(options.render());

	App.UI.DOM.appendNewElement("h2", el, "Images");
	el.append(App.UI.artOptions());

	return el;
};

/**
 *
 * @param {boolean} isIntro
 * @returns {DocumentFragment}
 */
App.Intro.contentAndFlavor = function(isIntro) {
	const el = new DocumentFragment();
	let r;
	let options;
	let option;

	App.UI.DOM.appendNewElement("h2", el, "Content");

	const descOptions = App.UI.DOM.makeElement("div");
	r = [];
	r.push("更细粒度地控制显示内容的选项位于");
	r.push(App.UI.DOM.link("Description Options", () => {
		jQuery(descOptions).empty().append(App.UI.descriptionOptions());
	}));

	App.Events.addNode(descOptions, r, "div");
	el.append(descOptions);

	options = new App.UI.OptionsGroup();

	if (!isIntro) {
		options.addOption("难度设置当前为", "baseDifficulty")
			.addValueList([["非常容易", 1], ["Easy", 2], ["默认值", 3], ["Hard", 4], ["非常困难", 5]]);
	}

	if (!isIntro) {
		options.addOption("每周随机奴隶事件的最大数量", "每周RIE", V.eventControl)
			.addValueList(V.eventControl.level > 4 ? [1, 2, 3, 4] : [1, 2, 3]);
	}

	options.addOption("奴隶生病目前", "seeIllness")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("不会影响游戏中已存在的患病奴隶。");

	options.addOption("诸如截肢之类的极端内容目前", "seeExtreme")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("不会影响游戏中已实施的极端手术。");

	options.addOption("目前永久性扩张孔洞", "seeStretching")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("不会影响已经扩张的孔洞。");

	options.addOption("兽交相关内容目前", "seeBestiality")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("与排尿相关的内容当前", "seePee")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("乱伦内容目前", "seeIncest")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();

	options.addOption("有阴茎的奴隶女孩比例", "seeDicks")
		.addValueList([
			["None (0%)", 0],
			["几乎无（1%）", 1],
			["A few (10%)", 10],
			["Some (25%)", 25],
			["Half (50%)", 50],
			["Lots (75%)", 75],
			["Most (90%)", 90],
			["几乎所有（99%）", 99],
			["所有 (100%)", 100]
		]);

	if (V.seeDicks === 0) {
		options.addOption("手术接上阴茎是", "makeDicks")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
	}

	if (V.seeDicks !== 0 || V.makeDicks !== 0) {
		options.addOption("割礼是", "seeCircumcision")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
	}

	const existingPregnancies = isIntro ? `` : ` 不会影响游戏中已经存在的怀孕。`;
	options.addOption("怀孕相关内容目前", "seePreg")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment(existingPregnancies);

	if (V.seePreg) {
		options.addOption("子女性别的生成依据是", "seeDicksAffectsPregnancy")
			.addValue(`拥有阴茎的奴隶比例（${V.seeDicks}%为男性）`, 1).on().addValue("遗传学", 0).off()
			.addComment(existingPregnancies);

		if (V.seeDicksAffectsPregnancy === 0) {
			options.addOption("XX 奴隶只生育女儿", "adamPrinciple")
				.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
				.addComment(existingPregnancies);
		}

		options.addOption("诸如育母之类的极端怀孕内容目前", "seeHyperPreg")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
			.addComment(isIntro ? `` : "不会影响游戏中已有的超孕状态。");

		options.addOption("多胎及体型引起的妊娠并发症目前", "dangerousPregnancy")
			.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
	}

	option = options.addOption(`性早熟（怀孕年龄小于 ${V.fertilityAge}）`, "precociousPuberty")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off();
	if (isIntro) {
		option.addComment(`在某些条件下，奴隶可能在低于正常年龄时怀孕或使他人受孕（${V.fertilityAge}）；他们也可能出现青春期延迟。`);
	} else {
		option.addComment("不会影响游戏中已有的性早熟案例。");
	}

	// TODO: move me exclusively here once cleared from experimental
	if (isIntro) {
		options.addOption("月经周期目前", "menstruation")
			.addValue("Enabled", 1).on()
			.addValue("已禁用", 0, () => { V.menstruationKnown = 0; V.pregnancyKnown = 0 }).off()
			.addComment("怀孕只能发生在受孕周。实验性内容！");

		if (V.menstruation) {
			options.addOption("奴隶的月经周期为", "menstruationKnown")
				.addValue("始终已知", 0).on().addValue("发现后可追踪", 1).on().addValue("一个谜", 2).off()
				.addComment("你始终清楚自己的生理周期。实验性内容！");

			options.addOption("怀孕意识", "pregnancyKnown")
				.addValue("Always", 0).on().addValue("可发现的", 1).off()
				.addComment("怀孕是否立即知晓？实验性功能！");
		}
	}

	options.addOption("拥有异域发色的女奴比例", "seeRandomHair")
		.addValueList([
			["None (0%)", 0],
			["几乎无（1%）", 1],
			["A few (10%)", 10],
			["A couple (20%)", 20],
			["Some (25%)", 25],
			["Half (50%)", 50],
			["Lots (75%)", 75],
			["所有 (100%)", 100]
		]);

	options.addOption("嘴唇肥厚或口腔穿孔较多的奴隶可能会口齿不清", "disableLisping")
		.addValue("Yes", 0).on().addValue("不", 1).off();

	options.addOption("<span class='note'>（临时选项）</span> 长期损伤机制目前", "disableLongDamage")
		.addValue("Enabled", 0).on().addValue("已禁用", 1).off();

	options.addOption("实验性男性代词当前为", "diversePronouns")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("在更改以更新奴隶的代词后，应用向后兼容性。并非所有场景都支持男性代词，而这尚未纳入背景设定或游戏机制。");

	options.addOption("当前男奴名字为", "allowMaleSlaveNames")
		.addValue("Enabled", true).on().addValue("已禁用", false).off()
		.addComment("这只会影响奴隶的生成，不会影响你为奴隶命名的能力。");

	options.addOption("当前缺失的奴隶名字", "showMissingSlaves")
		.addValue("Enabled", true).on().addValue("已禁用", false).off();

	options.addOption("目前种族对吸引力评分的加成为", "racialAttractivenessBonus")
		.addValueList([
			["基于区域的", 2],
			["原始", 1],
			["已禁用", 0]
		])
		.addComment("吸引力评分的少量种族加成取决于生态城的位置，可选择原始（始终为白人）或禁用。");

	el.append(options.render());

	App.UI.DOM.appendNewElement("h2", el, `相互作用的机制`);

	options = new App.UI.OptionsGroup();

	options.addOption("受体重影响的资产为", "weightAffectsAssets")
		.addValue("Enabled", 1).on().addValue("已禁用", 0).off()
		.addComment("饮食仍会影响资产尺寸。");

	options.addOption("如果基础尺寸大于，乳房会缩小", "oversizedBoobShrinkage")
		.addValueList([
			["基因决定的胸部大小", 0],
			["一个任意值", 1],
			["游戏能处理的范围", 2]
		])
		.addComment("在基因决定的乳房大小之前，使用了任意值（30kcc）");

	options.addOption("毒品的化学伤害为", "curativeSideEffects") // Yes, this variable controls all chem damage. The vestigial "curatives" name isn't worth changing.
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off()
		.addComment("如果启用，许多药物会随时间推移造成有害但可治愈的致癌物蓄积和基因组损伤。");

	options.addOption("奴隶最大可能勃起尺寸受以下因素影响", "maxErectionSizeOption")
		.addValueList([
			["nothing", 0],
			["slave's height", 1],
			["slave's height and health", 2]
		])
		.addComment("Changes if a slaves height (and health) 影响他们维持勃起的能力，或者它是否为静态。");

	el.append(options.render());

	App.UI.DOM.appendNewElement("h2", el, `Flavour`);

	options = new App.UI.OptionsGroup();

	options.addOption("Slave reactions to facility assignments are", "showAssignToScenes")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("Post sex clean up", "postSexCleanUp")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("Appraisal miniscenes on slave sale are", "showAppraisal")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("每周结束报告中的任务表现小片段为", "showVignettes")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("Slaves can have alternate titles", "newDescriptions")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("Family titles for relatives", "allowFamilyTitles")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("Limit family growth", "limitFamilies")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off()
		.addComment("限制有家庭的奴隶通过生育以外的方式获得额外亲属。");

	options.addOption("姑姨、侄女和外甥女、堂表亲等远亲是", "showDistantRelatives")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	options.addOption("Family tree graph style", "familyTreeStyle")
		.addValueList([
			["Force simulation", 0],
			["Dot digraph", 1],
		])
		.addComment("如果家谱变得过于庞大，你可以使用类似传统家谱的简单点线图。");

	el.append(options.render());
	return el;
};

globalThis.aiImageTempSettings = {
	previewCollapsed: false,
};

/** @returns {DocumentFragment} */
App.UI.artOptions = function() {
	const el = new DocumentFragment();
	let options = new App.UI.OptionsGroup();

	if (V.seeImages && !V.seeCustomImagesOnly) {
		let artContainer = document.createElement("div");
		artContainer.style.textAlign = "center";

		let artAccordion = App.UI.DOM.accordion(
			"Preview Image",
			artContainer,
			globalThis.aiImageTempSettings.previewCollapsed,
			{
				closeButtonText: "",
				callback: (expanded) => {
					globalThis.aiImageTempSettings.previewCollapsed = expanded;
				}
			}
		);

		let wrapperDiv = document.createElement("div");
		wrapperDiv.style.position = "fixed";
		wrapperDiv.style.right = "0px";
		wrapperDiv.style.bottom = "0px";
		wrapperDiv.style.backgroundColor = "black";

		wrapperDiv.append(artAccordion);
		el.append(wrapperDiv);

		let templateSlave = baseSlave();

		if (V.aiAgeFilter === true) {
			templateSlave.boobs = 400; // ensure breast size is at least 400 as many checkpoints generate loli when breast size is small/none
			templateSlave.natural.boobs = 400;
			while (templateSlave.visualAge < 18) {
				ageSlave(templateSlave, true);
			}
		}

		if (V.imageChoice === 6 && V.aiSamplingSteps !== V.aiSamplingStepsEvent) {
			const artEvent = App.UI.DOM.appendNewElement("div", artContainer, App.Art.SlaveArtElement(templateSlave, 2, 0, true), ["imageRef", "medImg"]);
			artEvent.style.float = "none";
			artEvent.style.display = "inline-block";
			artEvent.style.marginLeft = "auto";
			artEvent.style.marginRight = "auto";
			App.UI.DOM.appendNewElement("div", artEvent, `${V.aiSamplingStepsEvent} steps`);
		}
		const art = App.UI.DOM.appendNewElement("div", artContainer, App.Art.SlaveArtElement(templateSlave, 2, 0, false), ["imageRef", "medImg"]);
		art.style.float = "none";
		art.style.display = "inline-block";
		art.style.marginLeft = "auto";
		art.style.marginRight = "auto";
		if (V.imageChoice === 6 && V.aiSamplingSteps !== V.aiSamplingStepsEvent) {
			App.UI.DOM.appendNewElement("div", art, `${V.aiSamplingSteps} steps`);
		}
	}

	options.addOption("Images are", "seeImages")
		.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

	if (V.seeImages > 0) {
		options.addOption("Show custom images only", "seeCustomImagesOnly")
			.addValue("Enabled", 1).addValue("Disabled", 0);

		if (!V.seeCustomImagesOnly) {
			/* REMOVE THIS WARNING ONCE ART DEVELOPMENT RESUMES */
			options.addComment('<span class="warning">All image packs are currently incomplete; 部分服装将不会显示。</span>');
			const option = options.addOption("Image style is", "imageChoice")
				.addValueList([ // Keeping the most up-to-date options as the first in line
					["Elohiem's interactive WebGL", 4],
					["NoX/Deepmurk's vector art", 1],
					["Revamped embedded vector art", 3],
					["Non-embedded vector art", 2],
					["Shokushu's rendered image pack", 5],
					["Anon's AI image generation", 6],
				]);
			// Visible readout so it is obvious which pack is actually drawing the slaves
			{
				const drawing = App.Art.effectiveImageChoice();
				const drawingName = drawing === 3
					? "revamped embedded vector art"
					: (drawing === 4 ? "Elohiem's WebGL" : `imageChoice ${drawing}`);
				options.addComment(`Currently drawing slaves with: <b>${drawingName}</b> (imageChoice ${V.imageChoice}, art cache ${App.Data.Art.VectorRevamp ? App.Data.Art.VectorRevamp.size : 0} layers, build release ${App.Version.release}).`);
			}
			if (V.imageChoice === 1) {
				options.addComment("The only 2D art in somewhat recent development. Contains many outfits.");
				options.addOption("Face artwork is", "seeFaces")
					.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

				options.addOption("Highlights on shiny clothing are", "seeVectorArtHighlights")
					.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

				options.addOption("Height scaling", "seeHeight")
					.addValue("All images", 2).on().addValue("Small images", 1).addValue("Disabled", 0).off();

				options.addOption("Clothing erection bulges are", "showClothingErection")
					.addValue("Enabled", true).on().addValue("Disabled", false).off();
			} else if (V.imageChoice === 5) {
				options.addComment("Dead since long before the end of vanilla. You need to" +
					" <a class='link-external' href='https://mega.nz/#!upoAlBaZ!EbZ5wCixxZxBhMN_ireJTXt0SIPOywO2JW9XzTIPhe0' target='_blank'>download the image" +
					" pack</a> 并将“renders”文件夹放入资源/ 此 html 文件所在的文件夹中。");

				options.addOption("Slave summary fetish images are", "seeMainFetishes")
					.addValue("Enabled", 1).on().addValue("Disabled", 0).off();
			} else if (V.imageChoice === 3) {
				options.addComment("这一美术开发已废弃。");
				options.addOption("Clothing erection bulges are", "showClothingErection")
					.addValue("Enabled", true).on().addValue("Disabled", false).off();
			} else if (V.imageChoice === 4) {
				// Use ISO date format as it is the only format where everyone agrees what it means
				options.addComment(`Real time 3D models. <span class="warning">(Android/MacOS not supported)</span>`);
				if (App.Art.webglErrorMessage.includes("Version mismatch") || App.Art.webglErrorMessage.includes("Could not find art assets")) {
					// options.addComment(`<a class="link-external" href='https://mega.nz/folder/CgRiQaxS#Cjok57jXZwQt-jP7zkRh2Q' target='_blank'> Old WebGL art assets</a>.`);
					options.addComment(`<a class="link-external" href='https://www.mediafire.com/file/4iatx4phccqzuw5/webgl2.1.1.zip/file' target='_blank'> Download the WebGL art assets</a>.`);
					if (App.Art.webglErrorMessage.includes("Could not find art assets")) {
						options.addComment(`将 'webgl' 文件夹放入/ 此 HTML 文件所在的 resources 文件夹中。
						然后 <b>refresh</b> 页面中移除。
						如果 resources 文件夹不存在，请创建它。`);
					}
				}

				let option = options.addOption("Supersampling (SSAA)", "setSuperSampling");
				for (const value of [0.25, 0.5, 1, 2, 4]) {
					option.addValue(`${value}`, value);
				}
				option.addComment("Multiplies the resolution of the render. Use a smaller factor for low-end GPUs.");

				option = options.addOption("Texture resolution", "setTextureResolution");
				for (const value of [512, 1024, 2048, 4096]) {
					option.addValue(`${value}`, value);
				}
				option.addComment("刷新页面以使其生效。");

				options.addOption("Face culling", "setFaceCulling")
					.addValue("Enabled", true).off().addValue("Disabled", false).on()
					.addComment("Whether to draw the backside of the model, affects transparent surfaces such as hair. Enabling is recommended for low-end GPUs.");
				options.addOption("Pan speed", "setPanSpeed")
					.addValue("0.25", 0.25).off().addValue("0.5", 0.5).off().addValue("1", 1).on().addValue("2", 2).off().addValue("4", 4).off();
				options.addOption("Rotation speed", "setRotationSpeed")
					.addValue("0.25", 0.25).off().addValue("0.5", 0.5).off().addValue("1", 1).on().addValue("2", 2).off().addValue("4", 4).off();
				options.addOption("Zoom speed", "setZoomSpeed")
					.addValue("0.25", 0.25).off().addValue("0.5", 0.5).off().addValue("1", 1).on().addValue("2", 2).off().addValue("4", 4).off();

				options.addOption("Auto-frame", "setAutoFrame")
					.addValue("Enabled", 1).on().addValue("Disabled", 0).off();
				if (V.setAutoFrame === 1) {
					options.addOption("Default view", "setDefaultView").showTextBox()
						.addComment("Choose a value between 0 and 1.");
				}
				options.addOption("Large Image size", "setImageSize").showTextBox()
					.addComment("Recommended to be between 0.5 and 1.5.");
				options.addOption("Three-Quarter View", "set3QView")
					.addValue("Enabled", true).off().addValue("Disabled", false).on()
					.addComment("重置时在前视图和四分之三视图之间切换");
				options.addOption("Ambient Occlusion", "setSSAO")
					.addValue("Enabled", true).on().addValue("Disabled", false).off();
				options.addOption("SubSurface Scattering", "setSSS")
					.addValue("Enabled", true).on().addValue("Disabled", false).off();
				options.addOption("Shadowmapping", "setShadowMapping")
					.addValue("Enabled", true).on().addValue("Disabled", false).off();
				options.addOption("Idle Animations", "seeAnimation")
					.addValue("Enabled", true).on().addValue("Disabled", false).off()
					.addComment("Experimental idle animations, only visible in slave inspect screen. Will cause slowdown on some systems.");
				options.addOption("Animation FPS", "animFPS")
					.addValue("6", 6).off().addValue("12", 12).on().addValue("24", 24).off().addValue("32", 32).off();
				options.addOption("Face Blending", "setFaceBlending")
					.addValue("Enabled", true).on().addValue("Disabled", false).off()
					.addComment("实验性功能，混合面部变形以生成更独特的面孔。");
				if (V.setFaceBlending) {
					option = options.addOption("Face Blend Count", "faceBlendCount");
					for (const value of [3, 4, 5, 6, 7]) {
						option.addValue(`${value}`, value);
					}
				}
				options.addOption("Beauty Modifier", "setBeautyModifer")
					.addValue("Enabled", true).on().addValue("Disabled", false).off()
					.addComment("实验性功能，为低美貌值角色夸张化面部变形，使其更丑陋。");
				if (V.setBeautyModifer) {
					option = options.addOption("Beauty Impact", "beautyModifierImpact");
					for (const value of [2, 3, 4, 5]) {
						option.addValue(`${value}`, value);
					}
				}
				options.addOption("Minor Facial Morphs", "setMinorFacial")
					.addValue("Enabled", true).on().addValue("Disabled", false).off()
					.addComment("实验性功能，应用细微的形态变化以创造更独特的面孔。");
				if (V.setMinorFacial) {
					option = options.addOption("Max strength", "minorFacialMaxStrength");
					for (const value of [0.25, 0.5, 0.75, 1.0]) {
						option.addValue(`${value}`, value);
					}
				}
			} else if (V.imageChoice === 2) {
				option.addComment("This art development is dead since vanilla. Since it is not embedded, requires a separate art pack to be downloaded.");
			} else if (V.imageChoice === 6) {
				App.Art.GenAI.UI.Options.artOptions(options);
			}
		} else { // custom images only
			options.addOption("Show suggested AI prompts in Customize tab", "aiCustomImagePrompts")
				.addValue("Enabled", 1).on().addValue("Disabled", 0).off();
			if (V.aiCustomImagePrompts) {
				options.addCustom(App.Art.GenAI.UI.Options.aiArtSettings(true));
			}
		}

		options.addOption("PA avatar art is", "seeAvatar")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		options.addOption("Slave images in lists are", "seeSummaryImages")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		options.addOption("周报中的奴隶图像为", "seeReportImages")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();

		options.addOption("周报中的主角图像为", "seeReportPCImage")
			.addValue("Enabled", 1).on().addValue("Disabled", 0).off();
	}

	el.append(options.render());
	return el;
};
