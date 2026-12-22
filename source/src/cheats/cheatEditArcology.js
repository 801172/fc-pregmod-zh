/**
 * @param {number} num
 * @returns {DocumentFragment}
 */
App.UI.Cheat.arcology = function(num) {
	V.cheater = 1;
	const el = new DocumentFragment();
	const arc = V.arcologies[num];
	if (arc.rival) {
		el.append(`你目前无法作弊编辑对手的生态建筑。`);
	} else {
		const tabBar = new App.UI.Tabs.TabBar("CheatArcology");
		tabBar.addTab("作弊", "cheat", cheat());
		tabBar.addTab("未来社会", "fs", fs());
		el.append(tabBar.render());
	}

	if (num === 0) {
		if (FutureSocieties.isActive('FSMaturityPreferentialist', arc)) {
			if (V.idealAge < 30) {
				V.idealAge = 30;
			}
			if (V.targetIdealAge < 30) {
				V.targetIdealAge = 30;
			}
			V.policies.idealAge = 1;
		} else if (FutureSocieties.isActive('FSYouthPreferentialist', arc)) {
			if (V.idealAge >= 30) {
				V.idealAge = 29;
			}
			if (V.targetIdealAge >= 30) {
				V.targetIdealAge = 29;
			}
			if (V.targetIdealAge !== 18) {
				V.policies.idealAge = 1;
			}
		}
	}

	return el;

	/**
	 * Builds the arcology general cheat options tab.
	 *
	 * @returns {DocumentFragment}
	 */
	function cheat() {
		const el = new DocumentFragment();
		let option;
		const options = new App.UI.OptionsGroup();
		options.addOption("名称", "name", arc).showTextBox();
		option = options.addOption("方向", "direction", arc);
		const compass = ["east", "north", "northeast", "northwest", "south", "southeast", "southwest", "west"];
		if (num > 0) {
			option.addValueList(compass).pulldown();
		}
		options.addOption("政府", "government", arc);
		if (num > 0) {
			option.addValueList([["委员会", "a committee"], ["一家公司", "a corporation"], ["个人", "an individual"], ["寡头政治", "an oligarchy"], ["直接民主", "direct democracy"], ["民选官员", "elected officials"]]);
		}
		options.addOption("领袖 ID", "leaderID", arc);
		if (num > 0) {
			option.showTextBox();
		}
		options.addOption("蜜月期", "honeymoon", arc).showTextBox();
		options.addOption("繁荣度", "prosperity", arc).showTextBox();
		options.addOption("所有权", "ownership", arc).showTextBox();
		options.addOption("少数派", "minority", arc).showTextBox();
		options.addOption("玩家少数派", "PCminority", arc).showTextBox();
		options.addOption("需求系数", "demandFactor", arc).showTextBox();
		options.addOption("禁运", "embargo", arc).showTextBox();
		option = options.addOption("禁运目标", "embargoTarget", arc)
			.addValue("无", -1).off()
			.addValueList(compass).pulldown();
		if (num !== 0) {
			option.addValue("玩家", 0);
		}
		option = options.addOption("影响力目标", "influenceTarget", arc)
			.addValue("无", -1).off()
			.addValueList(compass).pulldown();
		if (num !== 0) {
			option.addValue("玩家", 0);
		}
		options.addOption("影响力加成", "influenceBonus", arc).showTextBox();
		options.addOption("网络经济", "CyberEconomic", arc).showTextBox();
		option = options.addOption("网络经济目标", "CyberEconomicTarget", arc)
			.addValue("无", -1).off()
			.addValueList(compass).pulldown();
		if (num !== 0) {
			option.addValue("玩家", 0);
		}
		options.addOption("网络声望", "CyberReputation", arc).showTextBox();
		option = options.addOption("网络声望目标", "CyberReputationTarget", arc)
			.addValue("无", -1).off()
			.addValueList(compass).pulldown();
		if (num !== 0) {
			option.addValue("玩家", 0);
		}

		const rivalArc = V.arcologies.find((a) => a.rival === 1);
		if (arc.rival === 0 && rivalArc) {
			options.addCustom(`抱歉，你在${rivalArc.name}已经有了一个竞争对手。`);
		} else {
			options.addOption("对手", "rival", arc)
				.addValue("是", 1).on()
				.addValue("不", 0).off();
		}
		if (arc.hasOwnProperty("childhoodFertilityInducedNCSResearch")) {
			options.addOption("童年生育诱导NCS研究", "childhoodFertilityInducedNCSResearch", arc).showTextBox();
		}
		el.append(options.render());
		return el;
	}

	/**
	 * Builds the future societies cheat options tab.
	 *
	 * @returns {DocumentFragment}
	 */
	function fs() {
		const el = new DocumentFragment();
		let option;
		const options = new App.UI.OptionsGroup();
		for (const FS of Object.keys(App.Data.FutureSociety.records)) {
			if (arc.hasOwnProperty(FS)) {
				option = options.addOption(App.Data.FutureSociety.records[FS].noun, FS, arc)
					.addValue("未设置", null);
				if (typeof arc[FS] === "number") {
					option.showTextBox();
				} else {
					option.addValue("设置", 0);
				}

				if (arc.hasOwnProperty(`${FS}Research`)) {
					options.addOption(`${App.Data.FutureSociety.records[FS].noun} 研究`, `${FS}Research`, arc)
						.addValue("是", 1).on()
						.addValue("不", 0).off();
				}
				if (num === 0) {
					if (arc.hasOwnProperty(`${FS}Decoration`)) {
						options.addOption(`${App.Data.FutureSociety.records[FS].noun} 装饰`, `${FS}Decoration`, arc).showTextBox();
					}
				}
				if (FS === "FSSupremacist") {
					option = options.addOption(`至上主义种族`, `FSSupremacistRace`, arc);
					for (const [race, capRace] of App.Data.misc.filterRaces) {
						option.addValue(capRace, race);
					}
				} else if (FS === "FSSubjugationist") {
					option = options.addOption(`奴役主义种族`, `FSSubjugationistRace`, arc);
					for (const [race, capRace] of App.Data.misc.filterRaces) {
						option.addValue(capRace, race);
					}
				}
			}
		}
		el.append(options.render());
		return el;
	}
};

/**
 * Renders the cheat edit arcology passage content.
 *
 * @returns {DocumentFragment}
 */
App.UI.Cheat.arcologyPassage = function() {
	const node = new DocumentFragment();
	App.UI.DOM.appendNewElement("h2", node, "作弊编辑生态建筑");

	if (
		(V.economy !== 100) ||
		(V.seeDicks !== 25) ||
		(V.continent !== "North America") ||
		(V.internationalTrade !== 1) ||
		(V.internationalVariety !== 1) ||
		(V.seeRace !== 1) ||
		(V.seeNationality !== 1) ||
		(V.seeExtreme !== 0) ||
		(V.plot !== 1)
	) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"恢复默认设置",
			App.Intro.arcDefault
		));
	}
	node.append(App.UI.Cheat.arcology(0));

	return node;
};
