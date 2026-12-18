/**
 * Displays the Market, where you can select individual slave markets to shop at.
 * @returns {Node}
 */
App.UI.buySlaves = function() {
	const el = new DocumentFragment();
	const minCost = minimumSlaveCost();
	let linkArray;

	App.UI.DOM.appendNewElement("h1", el, "The Market");
	App.UI.DOM.appendNewElement("p", el, `有许多不同的组织可以购买奴隶，但其中许多对客户很挑剔，只有你声誉良好时才会卖给你。`, ["note"]);

	if (V.slaveCostFactor > 1.1) {
		App.UI.DOM.appendNewElement("div", el, `奴隶市场处于牛市；奴隶价格非常高。 `, ["yellow"]);
	} else if (V.slaveCostFactor > 1) {
		App.UI.DOM.appendNewElement("div", el, `奴隶市场行情走高；奴隶价格高昂。 `, ["yellow"]);
	} else if (V.slaveCostFactor < 0.9) {
		App.UI.DOM.appendNewElement("div", el, `奴隶市场行情低迷；奴隶价格非常低。 `, ["yellow"]);
	} else if (V.slaveCostFactor < 1) {
		App.UI.DOM.appendNewElement("div", el, `奴隶市场行情走低；奴隶价格低廉。 `, ["yellow"]);
	} else {
		App.UI.DOM.appendNewElement("div", el, `奴隶市场行情稳定；奴隶价格中等。`);
	}

	App.UI.DOM.appendNewElement("h2", el, "Sex Slave Purchase Options");

	// Cheap
	el.append(storeBlock(App.Data.Markets.low));

	// Neighbors
	App.UI.DOM.appendNewElement("h3", el, "Neighboring Arcologies");
	App.UI.DOM.appendNewElement("div", el, "生态建筑的繁荣与文化会影响曾在那里生活过的奴隶。", ["note"]);
	App.UI.DOM.appendNewElement("div", el, neighborsBlock());

	// Schools
	if (V.rep > 6000) {
		App.UI.DOM.appendNewElement("h3", el, "Slave Schools");
		App.UI.DOM.appendNewElement("div", el, "价格高昂；会年轻且健康。", ["note"]);
		el.append(storeBlock(App.Data.Markets.schools));
	} else {
		App.UI.DOM.appendNewElement("div", el, "你的声望不足以获取新一批学校奴隶。");
	}

	// High end
	App.UI.DOM.appendNewElement("h3", el, "Special");
	el.append(storeBlock(App.Data.Markets.high));
	return el;

	/** Display all the markets in a category
	 * @param {marketCategory} storeCategory
	 */
	function storeBlock(storeCategory) {
		const el = new DocumentFragment();

		for (const store of storeCategory) {
			el.append(storeFront(store));
		}

		return el;
	}

	/** Display the neighbor markets for all neighbor arcologies */
	function neighborsBlock() {
		const el = new DocumentFragment();
		for (let i = 0; i < V.arcologies.length; i++) {
			if (V.arcologies[i].direction !== 0) {
				linkArray = [];
				const linkUnit = document.createElement("span");
				linkUnit.append(
					App.UI.DOM.link(
						"Slaves from",
						() => {
							V.market = new App.Markets.Global("neighbor");
							V.market.numArcology = i;
							updateNav();
						},
						[],
						"Market"
					)
				);
				App.UI.DOM.appendNewElement("span", linkUnit, ` ${V.arcologies[i].name}`, ["bold"]);
				linkArray.push(linkUnit);
				if (V.cash > (minCost * 5)) {
					linkArray.push(
						App.UI.DOM.link(
							"x5",
							() => {
								V.market = new App.Markets.Global("neighbor");
								V.market.introType = "bulk";
								V.market.numSlaves = 5;
								V.market.numArcology = i;
								V.returnTo = "Buy Slaves";
							},
							[],
							"Bulk Slave Intro"
						)
					);
				}
				if (V.cash > (minCost * 10)) {
					linkArray.push(
						App.UI.DOM.link(
							"x10",
							() => {
								V.market = new App.Markets.Global("neighbor");
								V.market.introType = "bulk";
								V.market.numSlaves = 10;
								V.market.numArcology = i;
								V.returnTo = "Buy Slaves";
							},
							[],
							"Bulk Slave Intro"
						)
					);
				}
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray));
			}
		}
		return el;
	}

	/** *
	 * @param {market} store
	 * @returns {Node}
	 */
	function storeFront(store) {
		const el = document.createElement("div");

		// Check requirements
		const requirements = store.requirements;
		if (requirements === false) {
			return el;
		} else if (typeof requirements === "string") {
			el.append(requirements);
			return el;
		}
		if (!App.Markets[store.marketType] && V.debugMode) {
			App.UI.DOM.appendNewElement("span", el, "marketType 未设置", ["red"]);
		}

		const linkArray = [];
		linkArray.push(
			App.UI.DOM.link(
				store.title,
				() => {
					V.market = new App.Markets.Global(store.marketType);
					updateNav(store);
				},
				[],
				"Market"
			)
		);
		if (store.bulkAvailable !== false) {
			if (V.cash > (minCost * 5)) {
				linkArray.push(
					App.UI.DOM.link(
						`x5`,
						() => {
							V.market = new App.Markets.Global(store.marketType);
							V.market.introType = "bulk";
							V.market.numSlaves = 5;
							V.returnTo = "Buy Slaves";
						},
						[],
						`Bulk Slave Intro`
					)
				);
			}
			if (V.cash > (minCost * 10)) {
				linkArray.push(
					App.UI.DOM.link(
						`x10`,
						() => {
							V.market = new App.Markets.Global(store.marketType);
							V.market.introType = "bulk";
							V.market.numSlaves = 10;
							V.returnTo = "Buy Slaves";
						},
						[],
						`Bulk Slave Intro`
					)
				);
			}
		}

		el.append(App.UI.DOM.generateLinksStrip(linkArray));

		if (store.sale) {
			el.append(` ${store.sale}`);
		}

		if (store.note) {
			App.UI.DOM.appendNewElement("span", el, ` ${store.note}`, ["note"]);
		}
		if (App.Data.misc.schools.has(store.marketType)) {
			if (V[store.marketType].schoolSale === 1) {
				App.UI.DOM.appendNewElement("span", el, `本周首次购买可享半价优惠。`, ["yellow"]);
			}
		}
		return el;
	}

	/** @param {market} [store] */
	function updateNav(store) {
		// Sidebar
		V.nextButton = "Back";
		V.nextLink = "Buy Slaves";
		V.returnTo = "Buy Slaves";
		App.UI.StoryCaption.encyclopedia = store && store.encyclopedia ? store.encyclopedia : "Obtaining Slaves";
		// Multi-Purchase Support
		if (V.market.newSlaves.length > 0) {
			V.nextButton = "Continue";
			V.nextLink = "Bulk Slave Intro";
			V.returnTo = "Main";
		}
	}
};
