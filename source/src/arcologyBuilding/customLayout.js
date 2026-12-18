/**
 * A simple zone configuration for a custom-built arcology. Every zone is a number of full-width floors;
 * the penthouse is always a single cell on top and is not configurable.
 *
 * @typedef {object} arcologyZoneConfig
 * @property {number} width cells per floor
 * @property {number} apartmentType apartment cell type: 1 luxury, 2 normal, 3 dense
 * @property {number} shops shop floors
 * @property {number} apartments apartment floors
 * @property {number} markets market floors (the ground level)
 * @property {number} manufacturing service floors (basement)
 */

/**
 * Builds an arcology from a zone configuration. The vertical order matches the presets: penthouse, shops,
 * then apartments and markets. Markets are always the ground level. In a ravine the markets sit directly
 * under the shops, pushing the apartments and manufacturing underground; everywhere else the apartments
 * stay above the ground-level markets and only manufacturing is in the basement.
 *
 * @param {string} terrain
 * @param {arcologyZoneConfig} config
 * @returns {App.Arcology.Building}
 */
App.Arcology.buildingFromZones = function(terrain, config) {
	/**
	 * @param {string} id
	 * @param {number} floors
	 * @param {function():App.Arcology.Cell.BaseCell} cellFactory
	 * @param {boolean} [ground]
	 * @returns {App.Arcology.Section}
	 */
	function makeSection(id, floors, cellFactory, ground = false) {
		const rows = [];
		for (let floor = 0; floor < floors; floor++) {
			const row = [];
			for (let col = 0; col < config.width; col++) {
				row.push(cellFactory());
			}
			rows.push(row);
		}
		return new App.Arcology.Section(id, rows, ground);
	}

	const penthouse = new App.Arcology.Section("penthouse", [[new App.Arcology.Cell.Penthouse()]]);
	const shops = makeSection("shops", config.shops, () => new App.Arcology.Cell.Shop(1));
	const apartments = makeSection("apartments", config.apartments, () => new App.Arcology.Cell.Apartment(1, config.apartmentType));
	const markets = makeSection("markets", config.markets, () => new App.Arcology.Cell.Market(1), true);
	const manufacturing = makeSection("manufacturing", config.manufacturing, () => new App.Arcology.Cell.Manufacturing(1));

	const sections = terrain === "ravine"
		? [penthouse, shops, markets, apartments, manufacturing]
		: [penthouse, shops, apartments, markets, manufacturing];

	return new App.Arcology.Building(terrain, sections);
};

/**
 * Reads a terrain's default zone configuration from its preset building, so the editor starts from the
 * arcology the player would otherwise have been given.
 *
 * @param {string} terrain
 * @returns {arcologyZoneConfig}
 */
App.Arcology.defaultZoneConfig = function(terrain) {
	const building = App.Arcology.defaultBuilding(terrain);
	const floors = {
		shops: 0, apartments: 0, markets: 0, manufacturing: 0
	};
	for (const section of building.sections) {
		if (section.id in floors) {
			floors[section.id] += section.rows.length;
		}
	}
	return {
		width: App.Arcology.measureFootprint(building).width,
		apartmentType: 2,
		shops: floors.shops || 1,
		apartments: floors.apartments || 1,
		markets: floors.markets || 1,
		manufacturing: floors.manufacturing || 1,
	};
};

/**
 * Rough New Game+ construction cost of a zone configuration. The point is to make a larger arcology
 * compete with importing slaves for the player's limited starting funds, so costs are small (New Game+
 * cash is only a few thousand up to a million). The penthouse is free. These per-cell values are a
 * first pass and are meant to be tuned.
 *
 * @param {arcologyZoneConfig} config
 * @returns {number}
 */
App.Arcology.zoneBuildCost = function(config) {
	const perCell = {
		shops: 8000, apartments: 5000, markets: 4000, manufacturing: 3000
	};
	const densityMultiplier = {1: 2, 2: 1, 3: 0.5};
	const apartmentMultiplier = densityMultiplier[config.apartmentType] || 1;
	return Math.trunc(config.width * (
		config.shops * perCell.shops +
		config.apartments * perCell.apartments * apartmentMultiplier +
		config.markets * perCell.markets +
		config.manufacturing * perCell.manufacturing
	));
};

/**
 * The custom arcology layout editor. Lets a New Game+ player size each zone of their starting arcology
 * within the terrain's envelope, then stores the result in V.customBuilding. Every change is clamped so
 * the building always stays valid, which keeps the Build action safe.
 *
 * @param {string} terrain
 * @param {function():void} [onBuild] called after the building is stored, e.g. to close the dialog
 * @returns {HTMLElement}
 */
App.Arcology.customLayoutEditor = function(terrain, onBuild) {
	const env = App.Arcology.terrainEnvelope(terrain);
	const config = App.Arcology.defaultZoneConfig(terrain);
	// cost is charged only for building larger than the terrain's standard arcology
	const baselineCost = App.Arcology.zoneBuildCost(App.Arcology.defaultZoneConfig(terrain));

	// zones whose floors are underground for this terrain, used only for the on-screen hints
	const underground = terrain === "ravine" ? ["apartments", "manufacturing"] : ["manufacturing"];

	/** @type {Array<{key: string, label: string, effect: string}>} */
	const zones = [
		{key: "shops", label: "Shops", effect: "商业街：缴纳租金的商铺，可以改造成妓院、俱乐部或未来社会设施"},
		{key: "apartments", label: "Apartments", effect: "住房——市民人口的主要驱动力"},
		{key: "markets", label: "Markets", effect: "大厅：奴隶市场和批量交易"},
		{key: "manufacturing", label: "Manufacturing", effect: "服务水平：可容纳杂役奴隶；可变为乳品场或营房"},
	];

	// apartment swatch colors mirror css/arcologyBuilding/arcologyBuilding.css
	const apartmentLegend = {
		1: {label: "Luxury Apartments", color: "palegreen"},
		2: {label: "Apartments", color: "limegreen"},
		3: {label: "Dense Apartments", color: "seagreen"},
	};

	const container = document.createElement("div");
	render();
	return container;

	/**
	 * @param {Partial<arcologyZoneConfig>} changes
	 * @returns {boolean} whether the config with the given changes applied is a legal arcology
	 */
	function fitsWith(changes) {
		const trial = Object.assign({}, config, changes);
		if (trial.width < 2) {
			return false;
		}
		for (const zone of zones) {
			if (trial[zone.key] < 1) {
				return false;
			}
		}
		return App.Arcology.buildingFitsEnvelope(App.Arcology.buildingFromZones(terrain, trial), terrain).length === 0;
	}

	function render() {
		$(container).empty();
		const candidate = App.Arcology.buildingFromZones(terrain, config);
		const footprint = App.Arcology.measureFootprint(candidate);
		const cost = Math.max(0, App.Arcology.zoneBuildCost(config) - baselineCost);
		const budget = Math.max(0, V.cash - 5000);

		App.UI.DOM.appendNewElement("div", container,
			`设计你新${terrain}生态建筑的布局。你的顶层公寓始终位于最上方，尺寸限制取决于你选择的位置。`,
			["note"]);

		container.append(
			stepper("Floor width", "width", `${footprint.width} 的 ${env.maxWidth} 很宽`, "每层楼都是这个宽度"),
		);

		for (const zone of zones) {
			let hint = zone.effect;
			if (zone.key === "markets") {
				hint += " (ground level)";
			} else if (underground.includes(zone.key)) {
				hint += " (underground)";
			}
			container.append(stepper(zone.label, zone.key, null, hint));
		}

		container.append(makeDensitySelector());

		App.UI.DOM.appendNewElement("div", container,
			`地上：${footprint.floorsAbove}/${env.maxFloorsAbove} 层。地下：${footprint.floorsBelow}/${env.maxFloorsBelow} 层。`,
			["note"]);

		const costDiv = App.UI.DOM.appendNewElement("div", container,
			`建造成本：比标准${terrain}生态建筑多${cashFormat(cost)}。启动资金：${cashFormat(V.cash)}。`,
			["note"]);
		if (cost > budget) {
			App.UI.DOM.appendNewElement("span", costDiv, `超出预算${cashFormat(cost - budget)}——减少布局。`, ["warning"]);
		} else if (cost > 0) {
			App.UI.DOM.appendNewElement("span", costDiv, ` ${cashFormat(V.cash - cost)}会保留下来。`);
		}

		// preview (the .intro wrapper makes the cell links inert)
		container.append(App.UI.DOM.makeElement("div", candidate.render(), ["intro"]));

		container.append(makeLegend());

		const buttons = document.createElement("div");
		if (cost > budget) {
			const disabled = App.UI.DOM.makeElement("span", "Build my arcology");
			disabled.style.opacity = "0.35";
			buttons.append(disabled);
		} else {
			buttons.append(App.UI.DOM.link("Build my arcology", () => {
				V.customBuilding = App.Arcology.buildingFromZones(terrain, config);
				V.customBuildingCost = cost;
				if (onBuild) {
					onBuild();
				}
			}));
		}
		buttons.append(" | ");
		buttons.append(App.UI.DOM.link("Reset to default", () => {
			Object.assign(config, App.Arcology.defaultZoneConfig(terrain));
			render();
		}));
		container.append(buttons);
	}

	/**
	 * @param {string} label
	 * @param {string} key config key the +/- buttons act on
	 * @param {string|null} readout extra text after the value, or null to omit
	 * @param {string} hint secondary description shown after the controls
	 * @returns {HTMLDivElement}
	 */
	function stepper(label, key, readout, hint) {
		const row = document.createElement("div");
		App.UI.DOM.appendNewElement("span", row, `${label}: `, ["bold"]);
		row.append(button("-", key, -1), " ");
		App.UI.DOM.appendNewElement("span", row, String(config[key]), ["bold"]);
		row.append(" ", button("+", key, 1));
		if (readout) {
			App.UI.DOM.appendNewElement("span", row, ` (${readout})`, ["note"]);
		}
		App.UI.DOM.appendNewElement("div", row, hint, ["note", "indent"]);
		return row;
	}

	/**
	 * @param {string} text
	 * @param {string} key
	 * @param {number} delta
	 * @returns {Node}
	 */
	function button(text, key, delta) {
		if (!fitsWith({[key]: config[key] + delta})) {
			const disabled = App.UI.DOM.makeElement("span", text);
			disabled.style.opacity = "0.35";
			return disabled;
		}
		return App.UI.DOM.link(text, () => {
			config[key] += delta;
			render();
		});
	}

	/**
	 * @returns {HTMLElement}
	 */
	function makeDensitySelector() {
		const div = document.createElement("div");
		App.UI.DOM.appendNewElement("span", div, "Apartment style: ", ["bold"]);
		const styles = [{type: 2, label: "Normal"}, {type: 1, label: "Luxury"}, {type: 3, label: "Dense"}];
		styles.forEach((style, index) => {
			if (index > 0) {
				div.append(" | ");
			}
			if (config.apartmentType === style.type) {
				App.UI.DOM.appendNewElement("span", div, style.label, ["bold", "noteworthy"]);
			} else {
				div.append(App.UI.DOM.link(style.label, () => {
					config.apartmentType = style.type;
					render();
				}));
			}
		});
		App.UI.DOM.appendNewElement("div", div, "奢华吸引富裕市民；密集居住容纳最多人口。", ["note", "indent"]);
		return div;
	}

	/**
	 * @returns {HTMLElement}
	 */
	function makeLegend() {
		const entries = [
			{label: "Penthouse", color: "teal"},
			{label: "Shops", color: "thistle"},
			apartmentLegend[config.apartmentType],
			{label: "Markets", color: "mediumorchid"},
			{label: "Manufacturing", color: "slategray"},
		];
		const div = App.UI.DOM.makeElement("div", null, ["note"]);
		div.append("Legend: ");
		for (const entry of entries) {
			const swatch = document.createElement("span");
			swatch.style.cssText = `display:inline-block; width:0.8em; height:0.8em; margin:0 0.2em 0 0.6em; border:3px solid ${entry.color}; vertical-align:middle;`;
			div.append(swatch, entry.label);
		}
		return div;
	}
};
