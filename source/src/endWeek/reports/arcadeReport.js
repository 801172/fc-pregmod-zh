/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.arcadeReport = function() {
	const beforeFrag = new DocumentFragment();
	let r;

	const arcadeStats = document.createElement("span");
	beforeFrag.append(arcadeStats);

	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.arcade);
	const slavesLength = slaves.length;

	const cockMilkedSlaves = [];
	const milkedSlaves = [];
	const boobsImplantedSlaves = [];
	const prostatesImplantedSlaves = [];
	const girlCumSlaves = [];
	let vasectomiesUndone = 0;
	let milkProfits = 0;
	let milkExpenses = 0;
	let profits = 0;
	let milk = 0;
	let cum = 0;
	let girlCum = 0;

	// Statistics gathering
	V.facility = V.facility || {};
	V.facility.arcade = initFacilityStatistics(V.facility.arcade);
	const arcadeNameCaps = capFirstChar(V.arcadeName);

	if (slavesLength > 1) {
		App.UI.DOM.appendNewElement("p", beforeFrag, `${V.arcadeName}中关押着${slavesLength}名囚犯。`, ["bold", "indent"]);
	} else {
		App.UI.DOM.appendNewElement("p", beforeFrag, `${V.arcadeName}中关押着一名囚犯。`, ["bold", "indent"]);
	}
	r = [];
	if (V.arcologies[0].FSDegradationist > 20) {
		if (V.arcologies[0].FSDegradationistLaw === 1) {
			r.push(`住在拱廊附近的租户把该设施视为周围环境的正常一部分，包括全天24小时溢出到走廊里、排队等候轮到的低等奴隶人群。`);
		} else {
			r.push(`住在街机厅附近的租户认为该设施是他们周围环境的正常组成部分。`);
		}
	} else if (V.arcologies[0].FSPaternalist > 20) {
		r.push(`住在街机厅附近的租户认为它是<span class="red">不可容忍的</span>场所。`);
	}
	App.Events.addNode(beforeFrag, r, "div", "indent");

	/**
	 * @type {Array<FC.EndWeek.SlaveReport>}
	 */
	const slaveReports = [];

	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		r = [];
		/* for the included passages */

		/* Perform facility based rule changes */
		if (slave.clothes !== "a Fuckdoll suit") {
			slave.clothes = "no clothing";
		}
		/* Health */
		if (V.arcadeUpgradeHealth === 2 && slave.health.condition < 40) {
			improveCondition(slave, 2);
		} else if (slave.health.condition > 20) {
			healthDamage(slave, 5);
		} else if (V.arcadeUpgradeHealth === 1 && slave.health.condition < -30) {
			improveCondition(slave, 2);
		} else if (slave.health.condition > -50) {
			healthDamage(slave, 3);
		} else if (slave.health.condition > -90) {
			healthDamage(slave, 1);
		}
		/* Curatives */
		if (V.arcadeUpgradeHealth === 2) {
			slave.curatives = 2;
		} else if (V.arcadeUpgradeHealth === 1) {
			slave.curatives = 1;
		}
		/* Stimulation or lack thereof trust/devotion effect */
		if (V.arcadeUpgradeInjectors > 0) {
			if (V.arcadeUpgradeInjectors === 2) {
				slave.aphrodisiacs = 2;
			}
			slave.devotion -= 5;
			slave.trust -= 10;
		} else {
			slave.trust -= 5;
		}
		/* Muscles */
		if (slave.muscles > -100) {
			slave.muscles--;
		}
		const oldCash = V.cash;
		if ((V.favSeparateReport === 1 && V.favorites.includes(slave.ID)) || V.showEWD !== 0) {
			const {He} = getPronouns(slave);
			const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
			slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `被关在 ${V.arcadeName}。`));

			App.Events.addNode(
				slaveEntry,
				[
					He,
					App.SlaveAssignment.workAGloryHole(slave),
				],
				"div",
				"indent"
			);
			App.SlaveAssignment.appendSlaveArt(artSpan, slave);

			profits += V.cash - oldCash;

			if (V.arcadeUpgradeCollectors > 0) {
				applyCollectors(slave);
			}
			if (slave.inflation > 0) {
				deflate(slave);
			}

			slaveEntry.append(App.SlaveAssignment.standardSlaveReport(slave, false));

			slaveReports.push({
				id: slave.ID,
				report: slaveEntry
			});
		} else {
			// discard return values silently
			App.SlaveAssignment.workAGloryHole(slave);

			profits += V.cash - oldCash;

			if (V.arcadeUpgradeCollectors > 0) {
				applyCollectors(slave);
			}
			if (slave.inflation > 0) {
				deflate(slave);
			}

			App.SlaveAssignment.standardSlaveReport(slave, true);
		}
	}

	const afterFrag = new DocumentFragment();

	if (slavesLength + V.fuckdolls > 0) {
		r = [];

		if (vasectomiesUndone > 0) {
			if (vasectomiesUndone === 1) {
				r.push(`One`);
			} else {
				r.push(capFirstChar(num(vasectomiesUndone)));
			}
			r.push(`其中 ${cashFormat(V.surgeryCost * vasectomiesUndone)} 人曾切断输精管，因此需要重新连接以使精子通过，花费 <span class="red">${cashFormat(V.surgeryCost * vasectomiesUndone)}.</span>`);
		}

		if (boobsImplantedSlaves.length > 0) {
			if (boobsImplantedSlaves.length === 1) {
				const {he} = getPronouns(boobsImplantedSlaves[0]);
				r.push(`${boobsImplantedSlaves[0].slaveName} 没有泌乳，所以 ${he} 是`);
			} else {
				r.push(`${capFirstChar(num(boobsImplantedSlaves.length))} 个中没有在哺乳，所以它们`);
			}
			r.push(`植入长效催乳药物，花费 <span class="red">${cashFormat(V.surgeryCost * boobsImplantedSlaves.length)}.</span>`);
		}

		if (prostatesImplantedSlaves.length > 0) {
			if (prostatesImplantedSlaves.length === 1) {
				const {he} = getPronouns(prostatesImplantedSlaves[0]);
				r.push(`${prostatesImplantedSlaves[0].slaveName}没有分泌出最大量的前列腺液，所以${he}被`);
			} else {
				r.push(`他们中有${capFirstChar(num(prostatesImplantedSlaves.length))}人没有产生最大量的前液，所以他们`);
			}
			r.push(`被植入长效前列腺刺激药物，费用为 <span class="red">${cashFormat(V.surgeryCost * prostatesImplantedSlaves.length)}.</span>`);
		}

		if (milkedSlaves.length > 0) {
			if (milkedSlaves.length === 1) {
				const {his} = getPronouns(milkedSlaves[0]);
				r.push(`${milkedSlaves[0].slaveName} 正在哺乳，花 ${his} 的时间在 ${V.arcadeName} 身上同时被挤奶和性交，`);
			} else {
				r.push(`${capFirstChar(num(milkedSlaves.length))}中的她们都在泌乳，并在 ${V.arcadeName}中同时被挤奶和被 fuck，`);
			}
			r.push(`extracting ${numberWithPlural(milk, 'liter', 'liters')} of milk.`);
		}

		if (cockMilkedSlaves.length > 0) {
			if (cockMilkedSlaves.length === 1) {
				const {he} = getPronouns(cockMilkedSlaves[0]);
				r.push(`${cockMilkedSlaves[0].slaveName}保留着睾丸，并在${he}被使用时被粗暴地榨取精液，`);
			} else {
				r.push(`其中${capFirstChar(num(cockMilkedSlaves.length))}保留着睾丸，并在被使用时被残忍地榨取精液，`);
			}
			r.push(`generating ${numberWithPlural(cum, 'deciliter', 'deciliters')} of cum.`);
		}

		if (girlCumSlaves.length > 0) {
			if (girlCumSlaves.length === 1) {
				const {his} = getPronouns(girlCumSlaves[0]);
				r.push(`${girlCumSlaves[0].slaveName}从${his}的阴道分泌出大量液体，`);
			} else {
				r.push(`${capFirstChar(num(girlCumSlaves.length))}中的每一个人都从她们的pussy中分泌出大量液体，`);
			}
			r.push(`正在收集 ${numberWithPlural(girlCum, 'deciliter', 'deciliters')} 可出售的女性精液。`);
		}

		r.push(`街机厅让你`);
		if (V.policies.publicFuckdolls === 0) {
			r.push(`<span class="yellowgreen">${cashFormat(profits)}</span>来自出售囚犯的洞`);
		} else {
			r.push(`<span class="green">因自由提供囚犯的洞而更有声望</span>`);
		}
		if (V.arcadeUpgradeCollectors > 0 && V.policies.publicFuckdolls === 0) {
			r.push(`and`);
		}
		if (V.arcadeUpgradeCollectors > 0) {
			r.push(`<span class="yellowgreen">${cashFormat(milkProfits)}</span> 因出售其所产液体`);
		}
		r.push(`this week.`);
		if (V.arcologies[0].FSPaternalist > 20) {
			repX(forceNeg(Math.trunc(profits / 20)), "arcade");
		}
		App.Events.addNode(afterFrag, r, "div", "indent");
	}

	if (V.arcadeUpgradeFuckdolls > 1) {
		const fuckdolls = slaves.filter(s => fuckdollQualifier(s));
		if (fuckdolls.length > 0) {
			// ascending sort by sexAmount...least popular slaves are converted first
			fuckdolls.sort((a, b) => b.sexAmount - a.sexAmount);
			for (const fuckdoll of fuckdolls) {
				const {he} = getPronouns(fuckdoll);
				App.UI.DOM.appendNewElement("div", afterFrag, `${fuckdoll.slaveName}是劣质商品，所以${he}已被转化为一个Fuckdoll。`, "indent");
				removeSlave(fuckdoll);
				V.fuckdolls++;
				V.fuckdollsSold++;
				if (V.arcadeUpgradeFuckdolls === 2) {
					break; // convert at most one per week on this setting
				}
			}
		} else {
			App.UI.DOM.appendNewElement("div", afterFrag, `没有奴隶在 Fuckdoll 转换过程中通过质量检查。 ${arcadeNameCaps} 这周将会人满为患。`, "indent");
		}
	}

	if (V.arcadeDecoration !== "standard") {
		App.Events.addNode(afterFrag, [`${arcadeNameCaps} 的顾客喜欢 <span class="green">在 ${V.arcadeDecoration} 的环境中达到高潮。</span>`], "p", "indent");
	}

	if (slavesLength > 0) {
		// Record statistics gathering
		let b = V.facility.arcade;
		b.whoreIncome = 0;
		b.customers = 0;
		b.whoreCosts = 0;
		b.rep = 0;
		for (let si of b.income.values()) {
			b.whoreIncome += si.income;
			b.customers += si.customers;
			b.whoreCosts += si.cost;
			b.rep += si.rep;
		}
		b.maintenance = V.arcade * V.facilityCost * (0.05 + 0.02 * V.arcadeUpgradeInjectors + 0.05 * V.arcadeUpgradeCollectors);
		b.milkProfits = milkProfits;
		b.milkExpenses = milkExpenses;
		b.totalIncome = b.whoreIncome + b.milkProfits;
		b.totalExpenses = b.whoreCosts + b.maintenance + b.milkExpenses;
		b.profit = b.totalIncome - b.totalExpenses;

		// Arcade stats
		afterFrag.append(App.Facilities.Arcade.Stats(false));
		arcadeStats.append(App.Facilities.Arcade.Stats(true));
	}

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};

	/**
	 *
	 * @param {FC.SlaveState} slave
	 */
	function fuckdollQualifier(slave) {
		if (slave.sentence === 0 && slave.fuckdoll === 0 && slave.fetish === Fetish.MINDBROKEN) {
			if (slave.physicalAge > 35) {
				return true;
			} else if (slave.vagina >= 4 || slave.anus >= 4) {
				return true;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {DocumentFragment}
	 */
	function applyCollectors(slave) {
		const f = new DocumentFragment();
		if (slave.lactation > 0 || slave.balls > 0) {
			const {He} = getPronouns(slave);
			const milkResults = App.SlaveAssignment.getMilked(slave, 1.0);
			App.Events.addNode(f, [He, milkResults.text], "div", "indent");
			milkProfits += milkResults.cash;
			milk += milkResults.milk;
			cum += milkResults.cum;
			girlCum += milkResults.fluid;
			if (milkResults.fluid > 0) {
				girlCumSlaves.push(slave);
			}
			slave.boobs += boobGrowth(slave);
			if (
				slave.balls.isBetween(0, 10) &&
				(random(1, 100) > (40 + (10 * (slave.balls + (2 * slave.geneMods.NCS)))))
			) {
				slave.balls++;
			}
			if (
				(slave.dick > 0) &&
				(slave.dick < 10) &&
				(random(1, 100) > (40 + (10 * slave.dick + (2 * slave.geneMods.NCS))))
			) {
				slave.dick++;
			}
			if (slave.lactation > 0) {
				milkedSlaves.push(slave);
			}
			if (slave.balls > 0) {
				cockMilkedSlaves.push(slave);
			}
		}
		if (slave.vasectomy === 1) {
			slave.vasectomy = 0;
			vasectomiesUndone++;
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
			surgeryDamage(slave, 10);
			milkExpenses += V.surgeryCost;
		} else if (slave.lactation < 2) {
			slave.lactation = 2;
			boobsImplantedSlaves.push(slave);
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
			surgeryDamage(slave, 10);
			milkExpenses += V.surgeryCost;
		} else if (slave.prostate === 1) {
			slave.prostate = 2;
			prostatesImplantedSlaves.push(slave);
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
			surgeryDamage(slave, 10);
			milkExpenses += V.surgeryCost;
		}
		return f;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {number}
	 */
	function boobGrowth(slave) {
		let growth = 0;
		const gigantomastiaMod = getMastiaMod(slave);
		if (slave.boobs < 2000) {
			growth = 100;
		} else if (slave.boobs < 5000 * gigantomastiaMod) {
			growth = 50;
		} else if (slave.boobs < 10000 * gigantomastiaMod) {
			growth = 25;
		}
		if (slave.geneMods.NCS === 1) {
			/*
			** NCS will allow some growth for Arcade milking, but not as much as the Dairy.
			*/
			growth = Math.trunc(growth / 3.5);
		}
		return growth;
	}
};
