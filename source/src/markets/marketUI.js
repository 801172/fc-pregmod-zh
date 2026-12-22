/**
 *
 * @param {FC.SlaveMarketName} slaveMarket
 * @param {object} [param1]
 * @param {string} [param1.sTitleSingular]
 * @param {string} [param1.sTitlePlural]
 * @param {Array<{factor: number, reason:string}>} [param1.modifiers]
 */
App.Markets.purchaseFramework = function(slaveMarket, {sTitleSingular = "slave", sTitlePlural = "slaves", modifiers = []} = {}) {
	const el = new DocumentFragment();
	const {slave, text} = generateMarketSlave(slaveMarket, (V.market.numArcology || 1));
	/* 神殿奴隶来源（宗教 mod）：按概率把这只市场奴隶标成天使/恶魔；普通奴隶不受影响 */
	if (typeof App.Religion !== "undefined" && typeof App.Religion.marketCelestialize === "function") {
		App.Religion.marketCelestialize(slave);
	}
	const {He, him, his} = getPronouns(slave);
	let prisonCrime = "";
	if (slaveMarket === V.prisonCircuit[V.prisonCircuitIndex]) {
		prisonCrime = `${He} ${pronounsForSlaveProp(slave, text)}`;
	} else {
		$(el).append(` ${text}`);
	}

	const applyLaw = applyLawCheck(slaveMarket);
	const complianceResult = applyLaw ? App.Desc.lawCompliance(slave, slaveMarket) : ``;
	const limitReached = V.slavesSeen > V.slaveMarketLimit;
	if (limitReached) {
		modifiers.push({factor: (V.slavesSeen - V.slaveMarketLimit) * 0.1, reason: "市场覆盖范围已超出"});
	}
	const {cost, report} = slaveCost(slave, false, applyLaw, false, true, modifiers);

	App.Events.addParagraph(el, [
		`报价为`, App.UI.DOM.combineNodes(report, "."),
		limitReached ? `你本周撒下的奴隶搜寻网太广，以至于要找到更多待售奴隶变得越来越贵。你的声望有助于决定你在奴隶市场中的触及范围。` : ``
	]);

	const celestialNote = (typeof App.Religion !== "undefined" && typeof App.Religion.celestialLine === "function")
		? App.Religion.celestialLine(slave) : "";
	if (celestialNote) { App.Events.addParagraph(el, [celestialNote]); }

	el.append(choices());
	return el;

	function interruptImageGeneration() {
		if (V.seeImages === 1 && !V.seeCustomImagesOnly && V.imageChoice === 6) {
			App.Art.GenAI.sdQueue.interrupt();
		}
	}

	function choices() {
		const el = document.createElement("p");
		let title = {};
		V.slavesSeen++;
		if (sTitleSingular === "prisoner") {
			title = {
				decline: `查看另一名囚犯`,
				buyAndKeepShopping: `购买 ${him} 并查看其他可用的 ${sTitlePlural}`,
				buyJustHer: `Enslave ${him}`,
				buyHerAndFinish: `奴役 ${him} 并完成检查`,
				finish: `完成对战俘的奴役`
			};
		} else {
			title = {
				decline: `拒绝购买 ${him}，并查看另一个 ${sTitleSingular}`,
				buyAndKeepShopping: `购买 ${him} 并查看其他 ${sTitlePlural} 进行订购`,
				buyJustHer: `购买 ${his} 奴隶契约`,
				buyHerAndFinish: `购买${him}并完成你的奴隶订单`,
				finish: `完成你的奴隶订单`
			};
		}

		App.UI.DOM.appendNewElement(
			"div",
			el,
			App.UI.DOM.link(
				title.decline,
				() => {
					interruptImageGeneration();
					jQuery("#slave-markets").empty().append(App.Markets[slaveMarket]);
				},
			)
		);
		if (V.cash >= cost) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					title.buyAndKeepShopping,
					() => {
						interruptImageGeneration();
						cashX(forceNeg(cost), "slaveTransfer", slave);
						V.market.totalCost += cost;
						V.market.newSlaves.push(slave);
						V.market.introType = "multi";
						student();
						jQuery("#slave-markets").empty().append(App.Markets[slaveMarket]);
						V.nextLink = "Bulk Slave Intro";
						V.nextButton = "Continue";
						V.returnTo = "Main";
						App.Utils.updateUserButton();
					},
				)
			);
			if (V.market.newSlaves.length === 0) {
				App.UI.DOM.appendNewElement(
					"div",
					el,
					App.UI.DOM.link(
						title.buyJustHer,
						() => {
							interruptImageGeneration();
							cashX(forceNeg(cost), "slaveTransfer", slave);
							V.market.totalCost += cost;
							V.market.newSlaves.push(slave);
							V.nextButton = "Continue";
							V.returnTo = "Main";
							student();
							jQuery("#slave-markets").empty().append(
								App.Desc.longSlave(slave, {market: slaveMarket}),
								App.UI.newSlaveIntro(slave)
							);
						},
					)
				);
			} else {
				App.UI.DOM.appendNewElement(
					"div",
					el,
					App.UI.DOM.link(
						title.buyHerAndFinish,
						() => {
							student();
							cashX(forceNeg(cost), "slaveTransfer", slave);
							V.market.totalCost += cost;
							V.market.newSlaves.push(slave);
							V.returnTo = "Main";
						},
						[],
						"Bulk Slave Intro"
					)
				);
			}
		} else {
			App.UI.DOM.appendNewElement("span", el, `你缺乏购买这个奴隶所需的资金。`, "note");
		}
		if (V.market.newSlaves.length > 0) {
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.passageLink(
					title.finish,
					"Bulk Slave Intro",
				)
			);
		}

		el.append(App.Desc.longSlave(slave, {market: slaveMarket, marketText: prisonCrime || complianceResult}));
		return el;

		function student() {
			if (App.Data.misc.schools.has(slaveMarket)) {
				V[slaveMarket].schoolSale = 0;
				V[slaveMarket].studentsBought++;
			}
		}
	}
};

/** Construct the market global
 * @param {FC.SlaveMarketName | FC.SpecialMarketName} market
 */
App.Markets.Global = function(market) {
	/** @type {FC.SlaveMarketName | FC.SpecialMarketName} */
	this.slaveMarket = market;
	this.introType = "";
	/** @type {Array<FC.GingeredSlave>} */
	this.newSlaves = [];
	this.newSlaveIndex = 0;
	this.newSlavesDone = 0;
	this.numSlaves = 0;
	this.numArcology = 0;
	this.totalCost = 0;
	return this;
};

/**
 * User facing names for the markets
 * @param {FC.SlaveMarketName} market
 * @param {number} arcIndex
 */
App.Markets.marketName = function(market, arcIndex = 1) {
	if (App.Data.misc.schools.has(market)) {
		return App.Data.misc.schools.get(market).title;
	} else {
		switch (market) {
			case "corporate":
				return `你的公司`;
			case "neighbor":
				return `${V.arcologies[arcIndex].name}`;
			case "kidnappers":
				return `绑架者市场`;
			case "indentures":
				return `契约市场`;
			case "hunters":
				return `逃亡者猎人市场`;
			case "raiders":
				return `掠夺者市场`;
			case "underage raiders":
				return `掠夺者黑市`;
			case "heap":
				return `那肉堆仍像你买下它们时那样鲜活。`;
			case "wetware":
				return `湿件CPU市场`;
			case "trainers":
				return `训练师市场`;
			case "low tier criminals":
			case "gangs and smugglers":
			case "white collar":
			case "military prison":
			case "juvenile detention":
				return `奴隶交易`;
			default:
				return `有人搞砸了。${market}未知。`;
		}
	}
};
