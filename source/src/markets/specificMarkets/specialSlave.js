/**
 * Displays the UI for special/hero slave market, slaves that are from the Hero Slaves database.
 * @returns {Node}
 */
App.Markets["Special Slave"] = function() {
	const el = document.createElement("p");
	let p;
	let heroSlaves = App.Utils.buildHeroArray();
	let slave;
	let selectedID;

	// Element to show the entire catalog when selected, or a blurb for a random slave
	p = document.createElement("p");
	p.id = "complete-catalog";
	p.append(getRandomSlave());
	p.append(
		App.UI.DOM.link(
			`付费访问完整的奴隶目录`,
			() => {
				cashX(-1000, "personalBusiness");
				jQuery("#complete-catalog").empty().append(catalog());
			}
		)
	);
	App.UI.DOM.appendNewElement("span", p, ` Costs ${cashFormat(1000)}`, "note");
	el.append(p);

	// The slave chosen, randomly or otherwise
	p = document.createElement("p");
	p.id = "show-slave";
	if (heroSlaves.length !== 0) {
		p.append(showSlave());
	}
	el.append(p);

	// Credits at the end
	App.UI.DOM.appendNewElement("span", el, `向/d/致以最美好的问候，其优秀居民想出了“曾经拥有”数据库中的大多数奴隶。`, "note");
	return el;

	function getRandomSlave() {
		const el = new DocumentFragment();
		if (heroSlaves.length === 0) {
			App.UI.DOM.appendNewElement("p", el, `很遗憾，目录是空的。`);
		} else {
			slave = heroSlaves.random();
			selectedID = slave.ID;
			slave = App.Utils.getHeroSlave(slave);
			const {his} = getPronouns(slave);
			App.UI.DOM.appendNewElement("p", el, `你通过视频通话检视一件商品，提出几个下流要求以试探${his}的顺从程度。视频背景奢华柔软；镜头外的某处有人正陶醉地呻吟。`, `scene-intro`);
		}
		return el;
	}

	function catalog() {
		const el = new DocumentFragment();
		const linkArray = [];
		App.UI.DOM.appendNewElement("p", el, `这是你可以从其他奴隶主那里获得的奴隶的完整目录。这些奴隶大多不出售，因此说服他们的主人放手将极其昂贵。`, "scene-intro");

		for (const hero of heroSlaves) {
			if (hero.ID === selectedID) {
				linkArray.push(
					App.UI.DOM.disabledLink(hero.slaveName, ["你正在检查这个奴隶"])
				);
			} else {
				linkArray.push(
					App.UI.DOM.link(
						hero.slaveName,
						() => {
							slave = App.Utils.getHeroSlave(hero);
							selectedID = hero.ID;
							refresh();
						})
				);
			}
		}
		App.UI.DOM.appendNewElement("p", el, App.UI.DOM.generateLinksStrip(linkArray));

		if (V.cheatMode) {
			let oneSlaveCost = (s) => { let cost = slaveCost(s); return cost + (10 * Math.trunc((cost / 10) * 2)); };
			let allHeroSlaves = App.Utils.buildHeroArray().map(
				(hs) => {
					const slave = App.Utils.getHeroSlave(hs);
					return {slave: slave, cost: oneSlaveCost(slave), ID: hs.ID};
				}
			);
			let totalCost = allHeroSlaves.reduce((acc, s) => acc += s.cost, 0);

			if (V.cash > totalCost) {
				App.UI.DOM.appendNewElement(
					"div",
					el,
					App.UI.DOM.link(
						`以 ${cashFormat(totalCost)} 全部买下`,
						() => {
							for (const hero of allHeroSlaves) {
								cashX(forceNeg(hero.cost), "slaveTransfer", hero.slave);
								newSlave(hero.slave);
								V.heroSlavesPurchased.push(hero.ID);
							}
							refresh();
						}
					)
				);
			} else {
				App.UI.DOM.appendNewElement(
					"div",
					el,
					App.UI.DOM.disabledLink(
						`以 ${cashFormat(totalCost)} 全部买下`,
						[`Cannot afford`]
					)
				);
			}
		}

		return el;

		function refresh() {
			heroSlaves = App.Utils.buildHeroArray();
			if (heroSlaves.length === 0) {
				jQuery("#complete-catalog").empty().append(`不再有任何特殊奴隶可用。`);
				jQuery("#show-slave").empty();
			} else {
				jQuery("#complete-catalog").empty().append(catalog());
				jQuery("#show-slave").empty().append(showSlave());
			}
		}
	}

	function showSlave() {
		const el = new DocumentFragment();
		const {his} = getPronouns(slave);
		const slaveCost = heroSlaveCost(slave, 20000);
		App.UI.DOM.appendNewElement("p", el, App.Desc.longSlave(slave, {market: "special"}));
		App.UI.DOM.appendNewElement("p", el, `报价为${cashFormat(slaveCost)}。`);
		App.UI.DOM.appendNewElement("p", el,
			App.UI.DOM.link(
				`购买 ${his} 奴隶契约`,
				() => {
					slave.weekAcquired = V.week;
					V.nextButton = "Continue";
					V.nextLink = "Main";
					V.heroSlavesPurchased.push(selectedID);
					cashX(forceNeg(slaveCost), "slaveTransfer", slave);
					jQuery("#show-slave").empty().append(App.UI.newSlaveIntro(slave));
				},
			)
		);
		return el;
	}
};
