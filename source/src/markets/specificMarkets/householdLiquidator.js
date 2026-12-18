App.Markets["Household Liquidator"] = function() {
	V.market.introType = "liquidator";
	V.market.newSlavesDone = 0;

	const el = new DocumentFragment();
	/** @type {ReturnType<typeof prepSlaveSale>} */
	let newSlaves = null;
	if (jsRandom(1, 100) > 50) {
		// Old enough to have a younger sibling who can be a slave.
		const slave = GenerateNewSlave(null, {
			minAge: (V.minimumSlaveAge + 2), disableDisability: 1
		});
		finishSlave(slave);
		setMissingParents(slave);

		// Create opposite sex chance of relative
		const oppositeSex = (slave.genes !== GenerateChromosome());
		App.UI.DOM.appendNewElement("p", el, `家庭清算人正在出售一对兄弟姐妹。你被允许查验这两名奴隶。`);

		const relativeSlave = generateRelatedSlave(slave, "younger sibling", oppositeSex);

		newSlaves = prepSlaveSale(3.0, slave, relativeSlave);
	} else if (jsRandom(1, 100) > 20) {
		// Old enough to have a child who can be a slave.
		const genes = GenerateChromosome();
		const minAge = (genes === "XX" ? V.fertilityAge : V.potencyAge) + V.minimumSlaveAge + 1;
		const slave = GenerateNewSlave(genes, {
			minAge: minAge, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.butt += 1;
		if (slave.vagina > -1) {
			slave.boobs += 100;
			slave.vagina += 1;
			slave.counter.birthsTotal = 1;
		}
		finishSlave(slave);

		// Create opposite sex chance of relative
		const oppositeSex = (slave.genes !== GenerateChromosome());
		const {his, mother} = getPronouns(slave);

		const relativeSlave = generateRelatedSlave(slave, "child", oppositeSex);
		const {daughter} = getPronouns(relativeSlave);

		App.UI.DOM.appendNewElement("p", el, `家庭清算人正在出售一名${mother}和一名${his}${daughter}。你可以检查这两名奴隶。`);

		newSlaves = prepSlaveSale(3.0, slave, relativeSlave);
	} else {
		const slave = GenerateNewSlave(null, {disableDisability: 1});
		finishSlave(slave);
		setMissingParents(slave);
		App.UI.DOM.appendNewElement("p", el, `家庭清盘人正在提供一些特别的东西：同卵双胞胎。加价很高，但这批货可不是天天能见到的。`);

		const relativeSlave = generateRelatedSlave(slave, "twin");

		newSlaves = prepSlaveSale(4.0, slave, relativeSlave);
	}

	el.append(`The price is `);
	el.append(App.UI.DOM.cashFormat(newSlaves.cost));
	el.append(`.`);
	if (V.slavesSeen > V.slaveMarketLimit) {
		el.append(` 你本周为奴隶撒下了如此广的网，以至于再找到更多可出售的奴隶变得越来越昂贵。你的声誉有助于决定你在奴隶市场中的触达范围。`);
	}

	if (V.cash >= newSlaves.cost) {
		App.UI.DOM.appendNewElement(
			"div",
			el,
			App.UI.DOM.link(
				`购买他们的奴隶契约`,
				() => {
					V.market.newSlaves = newSlaves.slaves;
					V.market.newSlaves.forEach((s) => cashX(forceNeg(newSlaves.cost / V.market.newSlaves.length), "slaveTransfer", s));
					V.returnTo = "Buy Slaves";
				},
				[],
				"Bulk Slave Intro"
			)
		);
	} else {
		el.append(`你缺乏购买这些奴隶所需的资金。`);
	}
	App.UI.DOM.appendNewElement(
		"div",
		el,
		App.UI.DOM.link(
			`拒绝购买她们，去看看另一批奴隶`,
			() => {
				V.slavesSeen += 2;
			},
			[],
			"Market"
		)
	);
	App.UI.DOM.appendNewElement("p", el, App.UI.MultipleInspect(newSlaves.slaves, true, "Household Liquidator", newSlaves.text));

	return el;

	/**
	 * @param {number} costFactor
	 * @param {Array<FC.GingeredSlave>} slaves
	 */
	function prepSlaveSale(costFactor, ...slaves) {
		const bundle = {
			/** @type {Array<FC.GingeredSlave>} */
			slaves: [],
			/** @type {Map<FC.HumanID, string>} */
			text: new Map(),
			cost: 0
		};
		for (const slave of slaves) {
			const complianceText = App.Desc.lawCompliance(slave, "Household Liquidator");
			bundle.slaves.push(slave);
			bundle.text.set(slave.ID, complianceText);
		}
		let cost = slaveCost(slaves[0], false, true);
		if (V.slavesSeen > V.slaveMarketLimit) {
			cost += Math.trunc(cost * ((V.slavesSeen - V.slaveMarketLimit) * 0.1));
		}
		bundle.cost = cost * costFactor;
		return bundle;
	}

	/** @param {FC.GingeredSlave} slave */
	function finishSlave(slave) {
		Object.assign(slave, {
			origin: "你从家庭清盘人那里买下了$him。",
			devotion: jsRandom(-75, -25),
			trust: jsRandom(-45, -25),
			oldDevotion: slave.devotion,
			oldTrust: slave.trust,
			canRecruit: 0
		});
		setHealth(slave, jsRandom(-50, 20));
	}
};
