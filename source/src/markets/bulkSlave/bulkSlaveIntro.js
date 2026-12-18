App.Markets.bulkSlaveIntro = function() {
	const el = new DocumentFragment();
	const r = [];
	const discount = getDiscount();
	let seed;
	let p;

	if (V.market.newSlaves.length === 0) {
		bulkSlaveGenerate();
	}

	if (!V.market.introType || V.market.newSlaves.length === 0) {
		V.market.introType = "";
	}
	if (isNaN(V.market.newSlaveIndex)) {
		V.market.newSlaveIndex = 0;
	}

	switch (V.market.introType) {
		case "":
			/* No message to give */
			break;
		case "multi":
			if (V.market.newSlaves.length > 1) {
				r.push(`你挑选的${V.market.newSlaves.length}名奴隶从${App.Markets.marketName(V.market.slaveMarket, V.market.numArcology)}送达。`);
			} else {
				r.push(`你来自${App.Markets.marketName(V.market.slaveMarket, V.market.numArcology)}的新奴隶已经到了。`);
			}
			break;
		case "bulk":
			r.push(`你订购的${V.market.newSlaves.length}名奴隶从${App.Markets.marketName(V.market.slaveMarket, V.market.numArcology)}送达。`);
			if (V.market.newSlaves.length !== V.market.numSlaves) {
				r.push(`你本来打算下令${V.market.numSlaves}，但${V.assistant.name}出于经济原因降低了要求。`);
			}
			seed = Math.ceil(V.slavesSeen - V.slaveMarketLimit);
			if (seed > V.market.newSlaves.length) {
				r.push(`你这周搜罗奴隶的范围太广，导致所有奴隶都比平时更贵。`);
			} else if (seed > 0) {
				r.push(`你本周网罗奴隶的范围太广，以至于有些（${seed}）比平时更贵。`);
			}
			if (V.market.slaveMarket === "TFS") {
				/* Put line about The Futanari Sisters discount & pricing */
			} else if (discount === 475) {
				r.push(`你的批量交付附带了<span class="yellowgreen">5%</span>的折扣。`);
			} else {
				r.push(`计入所有折扣后，你获得了<span class="yellowgreen">${(500 - discount) / 5}%</span>的折扣；`);
			}
			r.push(`You spent`, App.UI.DOM.cashFormat(V.market.totalCost), `on your new slaves.`);
			break;
		case "inStock":
			r.push(`你清空了${App.Markets.marketName(V.market.slaveMarket, V.market.numArcology)}的${V.market.newSlaves.length}奴隶库存。`);
			if (V.market.slaveMarket === "TFS") {
				/* Put line about The Futanari Sisters discount & pricing */
			} else if (discount === 475) {
				r.push(`你的批量交付附带了<span class="yellowgreen">5%</span>的折扣。`);
			} else {
				r.push(`计入所有折扣后，你获得了<span class="yellowgreen">${(500 - discount) / 5}%</span>的折扣`);
			}
			r.push(`You spent`, App.UI.DOM.cashFormat(V.market.totalCost), `on your new slaves.`);
			break;
		case "liquidator":
			r.push(`你的新一对奴隶看起来既害怕又不安，但似乎因彼此的存在而受到鼓舞。`);
			break;
		case "egyptian":
			r.push(`他们手牵手到来，直到奴役过程结束都不松开彼此的手，即使他们按照你的指示脱掉衣服后，目光也从未离开对方太远。仔细观察他们，他们的血缘关系和对彼此的迷恋一样显而易见。难怪他们无法保守这个秘密。`);
			break;
		case "event":
			r.push(`这是占位事件信息。`);
			break;
	}
	App.Events.addParagraph(el, r);
	/* remove the below line to make the intro blurb show up for every slave, not just the first */
	V.market.introType = "";

	if ((V.market.newSlaveIndex >= V.market.newSlaves.length) || (V.market.newSlavesDone === 1)) {
		/* Variable Clean-up */
		V.market.newSlaves = [];
		V.market.newSlavesDone = 0;
		V.market.introType = "";
	} else {
		if (V.market.newSlaves.length > 1) {
			App.UI.DOM.appendNewElement("div", el, `展示${V.market.newSlaves.length}的新奴隶${V.market.newSlaveIndex + 1}：`);
		}

		/* Set slave to the desired newSlave so that existing code can be used */
		const slave = V.market.newSlaves[V.market.newSlaveIndex];

		el.append(App.Desc.longSlave(slave, {market: V.market.slaveMarket}));

		/* Use existing New Slave Intro */
		el.append(App.UI.newSlaveIntro(slave));

		/* Override nextButton setting from New Slave Intro */
		V.nextButton = "Continue";
		V.nextLink = "Bulk Slave Intro";
		App.Utils.updateUserButton();

		/* Add an option = goto the next slave below the New Slave Intro section */

		p = document.createElement("p");
		if (V.market.newSlaveIndex < (V.market.newSlaves.length - 1)) {
			p.append(
				App.UI.DOM.passageLink(
					`Next Slave`,
					`Bulk Slave Intro`
				)
			);
		} else {
			p.append(
				App.UI.DOM.passageLink(
					`Finish introducing slaves`,
					V.returnTo
				)
			);
			V.nextButton = "Back";
			V.nextLink = V.returnTo;
			App.Utils.updateUserButton();
			V.market.newSlavesDone = 1;
		}
		el.append(p);
	} /* Closes no new Slaves check */

	V.market.newSlaveIndex++;
	return el;

	function bulkSlaveGenerate() {
		V.market.newSlaves = [];
		V.market.newSlavesDone = 0;
		V.market.newSlaveIndex = 0;
		V.market.introType = "bulk";
		let cost;
		if (!V.market.numSlaves) {
			V.market.numSlaves = 5;
		}

		for (let i = 0; i < V.market.numSlaves; i++) {
			let slave = (generateMarketSlave(V.market.slaveMarket, V.market.numArcology)).slave;
			V.slavesSeen++;
			if (!App.Data.misc.lawlessMarkets.includes(V.market.slaveMarket)) {
				App.Desc.lawCompliance(slave, V.market.slaveMarket); /* slave stats may change, affecting price */
			}
			cost = slaveCost(slave);

			/* Adjust cost according to V.slavesSeen */
			if (V.slavesSeen > V.slaveMarketLimit) {
				cost += cost * ((V.slavesSeen - V.slaveMarketLimit) * 0.1);
				if (V.market.introType === "inStock") {
					break;
				}
			}

			/* Apply discount modifier */
			cost = discount * Math.trunc(cost / 500);

			/* Charge the Player for the slave, or break out if cannot afford */
			if (V.cash < cost) {
				i = V.market.numSlaves;
				break;
			} else {
				cashX(forceNeg(cost), "slaveTransfer", slave);
				V.market.newSlaves.push(slave);
				V.market.totalCost += cost;
			}
		}

		/* Max Buy clean-up */
		if (V.market.numSlaves === 9999) {
			V.market.numSlaves = V.market.newSlaves.length;
		}

		/* increment Slave school purchase counts if needed */
		if (App.Data.misc.schools.has(V.market.slaveMarket)) {
			V[V.market.slaveMarket].studentsBought += V.market.newSlaves.length;
		}
	}

	function getDiscount() {
		/* Discount calculation. Gives 5% on top of slave school discount */
		let discount = 475;
		let opinion;

		if (V.market.slaveMarket === "TFS") {
			if (V.TFS.schoolUpgrade !== 0) {
				discount = 300;
			} else {
				discount = 380;
			}
		} else if (V.market.slaveMarket === "corporate") {
			if (V.corp.Market === 1) {
				discount = 350;
			}
		} else if (V.market.slaveMarket === "neighbor") {
			if (V.market.numArcology >= V.arcologies.length) {
				V.market.numArcology = 1;
			}
			opinion = App.Neighbor.opinion(V.arcologies[0], V.arcologies[V.market.numArcology]);
			opinion = Math.clamp(Math.trunc(opinion / 20), -10, 10);
			discount -= (opinion * 25);
		} else if (App.Data.misc.schools.has(V.market.slaveMarket)) {
			if (V[V.market.slaveMarket].schoolUpgrade !== 0) {
				discount = 375;
			}
		}
		return discount;
	}
};
