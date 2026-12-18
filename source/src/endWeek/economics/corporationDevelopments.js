App.EndWeek.corporationDevelopments = function() {
	const el = document.createElement("p");
	let r;
	/* Main Corporation Pass*/

	if (App.Corporate.getStored("Cash") < 0) {
		App.Corporate.setStored("Cash", Math.trunc(Math.trunc(App.Corporate.getStored("Cash") * 1.02))); /* 2% weekly interest rate on negative cash*/
	}
	App.UI.DOM.appendNewElement("h1", el, "Corporation Management");
	App.UI.DOM.appendNewElement("h2", el, "Operational Results");
	/* Divisions doing their thing*/
	const weekLedger = App.Corporate.endWeek();
	for (const i in weekLedger.divisionLedgers) {
		const d = weekLedger.divisionLedgers[i];
		const division = d.division;
		let r;
		/* Reporting on number of slaves being processed or completed processing */
		App.UI.DOM.appendNewElement("h3", el, division.name);
		App.Events.addNode(el, [`部门 ${division.message_endWeek_Slaves(d)}`], "div");

		r = [];
		if (d.market.originalBuy != null) {
			if (d.market.buy === 0) {
				r.push(`它无法从市场购买${numberWithPlural(d.market.originalBuy, "slave")}来补充库存，因为付不起购买价格。`);
			} else {
				r.push(`它需要补充其 ${numberWithPlural(d.market.originalBuy, "slave")} 的奴隶库存，但买不起全部。它花了 ${cashFormatColor(d.market.finalPurchase, true)} 买了 ${numberWithPlural(d.market.buy, division.nounSlaveFromMarket)}。`);
			}
		} else if (d.market.buy > 0) {
			r.push(`它补充了奴隶库存，并以${cashFormatColor(d.market.finalPurchase, true)}从市场上购买了${numberWithPlural(d.market.buy, division.nounSlaveFromMarket)}。`);
		}
		App.Events.addNode(el, r, "div");

		if (d.transfer.total > 0) {
			for (const i in d.transfer.divisions) {
				const nextDivLedger = d.transfer.divisions[i];
				const nextDiv = nextDivLedger.division;
				const slavesToNext = nextDivLedger.fill;
				App.Events.addNode(el, [`它把${numberWithPlural(slavesToNext, "slave")}调到了${nextDiv.name}部门。`], "div");
			}
		}
		if (division.toMarket) {
			r = [];
			if (division.heldSlaves === 0) {
				if (d.market.sell > 0) {
					r.push(`它立即将 ${numberWithPlural(d.market.sell, division.nounFinishedSlave)} 卖到市场，并赚取了 ${cashFormatColor(d.market.finalSale)}。`);
				}
			} else {
				r.push(`它在……结束时关押着<span class="positive">${numberWithPlural(division.heldSlaves, division.nounFinishedSlave)}</span>`);
				if (d.market.sell > 0) {
					r.push(`一周，但它耗尽了存储空间，只好卖掉 <span class="red">${numberWithPlural(d.market.sell, "slave")}</span> 并制作了 ${cashFormatColor(d.market.finalSale)}。`);
				} else {
					r.push(`week.`);
				}
			}
			App.Events.addNode(el, r, "div");
		}
		if (d.revenue.value > 0) {
			App.Events.addNode(el, [`它带来了 ${cashFormatColor(d.revenue.value)} 的收入。`], "div");
		}
	}

	/* Aggregate Corporation Results*/
	el.append(App.Corporate.writeLedger(App.Corporate.ledger.current, V.week));

	/* Division Expansion Tokens*/
	if (weekLedger.canExpandNow) {
		App.UI.DOM.appendNewElement("div", el, "你的公司已准备好开设一个新的部门！", "majorText");
	}

	/* Specializations tokens*/
	if (weekLedger.canSpecializeNow) {
		App.UI.DOM.appendNewElement("div", el, "您的公司已准备好对其奴隶进行进一步专业化分工！", "majorText");
	}

	/* Calculating cash set aside for dividend*/
	App.UI.DOM.appendNewElement("h2", el, "Dividend");
	r = [];
	if (V.dividendRatio > 0) {
		r.push(`公司目前预留${Math.floor(V.dividendRatio * 100)}%的利润用于支付股息。`);
	} else {
		r.push(`公司目前并未预留一部分利润用于派发股息。`);
	}
	if (App.Corporate.getStored("CashDividend") === 1) {
		r.push(`它正在留出未动用的现金储备，用于支付股息。`);
	}
	App.Events.addNode(el, r, "div");

	if (App.Corporate.getStored("Dividend") > 0) {
		r = [];
		if (weekLedger.hasDividend) {
			r.push(`它本周预留了${cashFormatColor(weekLedger.dividend)}。`);
		}
		r.push(`已为其股东预留了总计${cashFormatColor(App.Corporate.getStored("Dividend"))}。`);
		App.Events.addNode(el, r, "div");
	}

	if (weekLedger.hasPayout) {
		App.Events.addNode(el, [`本周分红已发放，你收到了 ${cashFormatColor(weekLedger.payout)}。`], "div");
	}

	/* Bankrupted the Corporation*/
	if (App.Corporate.calculateValue() < 0) {
		App.Corporate.dissolve();
		App.UI.DOM.appendNewElement("div", el, "你的公司破产了。", "red");
	}
	/* This needs to be at the very end of the financials*/
	App.Corporate.ledger.swap();
	return el;
};
