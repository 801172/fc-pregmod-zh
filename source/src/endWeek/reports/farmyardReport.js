/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.farmyardReport = function farmyardReport() {
	const beforeFrag = new DocumentFragment();
	const text = new SpacedTextAccumulator(beforeFrag);

	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.farmyard);
	const devBonus = (V.farmyardDecoration !== "standard") ? 1 : 0;
	const Farmer = S.Farmer ? App.SlaveAssignment.reportSlave(S.Farmer) : undefined;
	const profits = getProfits();
	const food = App.Facilities.Farmyard.foodProduction();

	// Statistics gathering
	V.facility = V.facility || {};
	V.facility.farmyard = initFacilityStatistics(V.facility.farmyard);

	const statsSpan = document.createElement("span");
	beforeFrag.append(statsSpan);

	text.push(
		farmyardMultipliers(),
		farmyardProfit(),
	);

	text.toParagraph();

	if (slaves) {
		const intro = App.UI.DOM.appendNewElement("p", beforeFrag, null, ["indent"]);

		$(intro).append(farmhandCount(slaves.length));
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (Farmer) {
		if ((V.favSeparateReport === 1 && V.favorites.includes(Farmer.ID)) || V.showEWD) {
			const farmerEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const artSpan = App.UI.DOM.appendNewElement("span", farmerEntry);
			App.Events.addNode(farmerEntry, [App.SlaveAssignment.saSlaveIntro(Farmer, `担任农夫。`), farmerText()]);
			farmerEntry.append(App.SlaveAssignment.standardSlaveReport(Farmer));
			App.SlaveAssignment.appendSlaveArt(artSpan, Farmer);
			slaveReports.push({
				id: Farmer.ID,
				report: farmerEntry,
			});
		} else {
			App.SlaveAssignment.standardSlaveReport(Farmer, true);
		}

		getSlaveStatisticData(S.Farmer, V.facility.farmyard);

		farmerChanges();
	}

	if (slaves) {
		for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
			slave.devotion += devBonus;

			if (V.showEWD || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
				const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
				const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
				slaveEntry.append(App.SlaveAssignment.saSlaveIntro(slave, `在${V.farmyardName}工作。`));

				farmhandLivingRules(slave);
				farmhandHealth(slave);
				farmhandDevotion(slave);
				farmhandTrust(slave);
				farmhandEnergy(slave);
				farmhandFood(slave);

				App.Events.addNode(slaveEntry, [
					App.SlaveAssignment.workTheFarm(slave),
					App.SlaveAssignment.standardSlaveReport(slave, false)
				], "div", ["indent"]);
				App.SlaveAssignment.appendSlaveArt(artSpan, slave);
				slaveReports.push({
					id: slave.ID,
					report: slaveEntry,
				});
			} else {	// silently discard return values
				App.SlaveAssignment.workTheFarm(slave);
				App.SlaveAssignment.standardSlaveReport(slave, true);
			}
		}

		farmyardStatsRecords();
	}

	const afterFrag = new DocumentFragment();

	if (V.farmyardDecoration !== "standard") {
		const r = [];
		r.push(`${capFirstChar(V.farmyardName)}的顾客享受了 `);

		if (V.farmyardShows > 0) {
			if (
				V.seeBestiality &&
				V.policies.bestialityOpenness &&
				(V.animals.canine.length || V.animals.hooved.length || V.animals.feline.length)
			) {
				r.push(`<span class="reputation inc">看着农场工人在${V.farmyardDecoration}周围的环境中与动物发生关系。</span>`);
			} else {
				r.push(`<span class="reputation inc">观看农场工人在${V.farmyardDecoration}环境中表演。</span>`);
			}
		} else {
			r.push(`<span class="reputation inc">在 ${V.farmyardDecoration} 的装潢中享用 ${capFirstChar(V.farmyardName)} 的优质产品。</span>`);
		}

		App.Events.addNode(afterFrag, r, "p", ["indent"]);
	}

	afterFrag.append(App.Facilities.Farmyard.Stats(false));
	statsSpan.append(App.Facilities.Farmyard.Stats(true));

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};

	// Farmer

	function farmerChanges() {
		if (Farmer) {
			farmerHealth(Farmer);
			farmerDevotion(Farmer);
			farmerTrust(Farmer);
			farmerLivingRules(Farmer);
			farmerRestRules(Farmer);
			farmerCashBonus(Farmer);
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmerHealth(slave) {
		if (slave.health.condition < -80) {
			improveCondition(Farmer, 20);
		} else if (slave.health.condition < -40) {
			improveCondition(Farmer, 15);
		} else if (slave.health.condition < 0) {
			improveCondition(Farmer, 10);
		} else if (slave.health.condition < 90) {
			improveCondition(Farmer, 7);
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmerDevotion(slave) {
		slave.devotion += devBonus;

		if (slave.devotion < 45) {
			slave.devotion += 5;
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmerTrust(slave) {
		if (slave.trust < 45) {
			slave.trust += 5;
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmerLivingRules(slave) {
		slave.rules.living = 'luxurious';
	}

	/** @param {FC.ReportSlave} slave */
	function farmerRestRules(slave) {
		slave.rules.rest = 'restrictive';
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {number}
	 */
	function farmerCashBonus(slave) {
		let FarmerCashBonus = Math.min(0.2, slave.skill.farmer * 0.002);

		FarmerCashBonus += slave.intelligence + slave.intelligenceImplant > 15 ? 0.05 : 0;
		FarmerCashBonus += (slave.dick > 2 || slave.clit > 3) && canPenetrateAny(slave) ? 0.05 : 0;
		FarmerCashBonus += !canSmell(slave) ? 0.05 : 0;

		if (slave.actualAge > 35) {
			FarmerCashBonus += 0.05;
		} else if (!V.AgePenalty) {
			FarmerCashBonus += 0.05;
		}

		if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
			FarmerCashBonus += 0.05;
			if (slave.skill.farmer >= Constant.MASTERED_XP) {
				FarmerCashBonus += 0.05;
			}
		} else if (slave.skill.farmer >= Constant.MASTERED_XP) {
			FarmerCashBonus += 0.05;
		}

		// TODO: keep this?
		if (Farmer.relationshipTarget === slave.ID) {
			FarmerCashBonus -= 0.05;
		} else if (areRelated(Farmer, slave)) {
			FarmerCashBonus += 0.05;
		}

		FarmerCashBonus *= restEffects(Farmer);

		return FarmerCashBonus;
	}

	/** @returns {string} */
	function farmerText() {
		const r = [];

		r.push(
			farmerRelationshipPC(Farmer),
			farmerFetishEffects(Farmer, farmerFetish(Farmer)),
			farmerSkill(Farmer),
			farmerExperience(Farmer),
			farmerTiredness(Farmer),
			farmerIntelligence(Farmer),
			farmerSmell(Farmer),
			farmerRelationshipSlaves(Farmer),
			farmerContracts(Farmer)
		);

		return r.join(' ');
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {1 | 2}
	 */
	function farmerFetish(slave) {
		if (slave.fetish !== 'dom') {
			if (fetishChangeChance(slave) > random(0, 100)) {
				slave.fetishKnown = 1;
				slave.fetish = 'dom';
				slave.fetishStrength = 10;
				return 1;
			}
		} else if (!slave.fetishKnown) {
			slave.fetishKnown = 1;
			return 1;
		}
		slave.fetishStrength += 4;
		return 2;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @param {0 | 1 | 2} [fetish=0]
	 * @returns {string|undefined}
	 */
	function farmerFetishEffects(slave, fetish = 0) {
		const {he, his, himself, He} = getPronouns(slave);

		if (fetish === 2) {
			return `${He} isn't above sampling the merchandise ${himself}; before long it's obvious to ${his} workers that ${he} <span class="fetish gain">really likes fucking them.</span> `;
		} else if (fetish === 1) {
			return `${He}很注意确保所有在${his}监督下的农场工人每天早上都准备好干活，而${he} <span class="fetish inc">变得更加强势。</span> `;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string}
	 */
	function farmerSkill(slave) {
		const {he, his, His} = getPronouns(slave);

		const r = [];

		if (slave.skill.farmer <= 10) {
			r.push(`尽管${slave.slaveName}尽了${his}最大努力管理农场，但由于${his}缺乏技能，${he}能做的很少。`);
		} else if (slave.skill.farmer <= 30) {
			r.push(`${slave.slaveName}的基础技能略微<span class="cash">改善</span>了${V.farmyardName}的生意。`);
		} else if (slave.skill.farmer <= 60) {
			r.push(`${slave.slaveName}的技能<span class="cash">改善</span>在${V.farmyardName}的生意。`);
		} else if (slave.skill.farmer < 100) {
			r.push(`${slave.slaveName}的技能<span class="cash">大大提升</span>${V.farmyardName}的生意。`);
		} else {
			r.push(`${slave.slaveName}的精通极大地<span class="cash">提升</span>${V.farmyardName}的生意。`);
		}

		if (slave.actualAge > 35) {
			r.push(`${His}的年龄和经验也有影响。`);
		}

		return r.join(' ');
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string}
	 */
	function farmerExperience(slave) {
		const {he, his, him, He} = getPronouns(slave);

		if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
			return `${He} 拥有来自 ${his} 在 ${he} 成为奴隶之前的生活经验，这有助于 ${him} 应对管理动物和财产的艰难生活。`;
		} else if (slave.skill.farmer >= Constant.MASTERED_XP) {
			return `${He} 为你工作获得的经验有助于 ${him} 应对管理牲畜和财产的艰辛生活。`;
		} else {
			const skillIncrease = random(1, 3 + Math.floor(S.Farmer.devotion / 15) +
				Math.floor((slave.intelligence + slave.intelligenceImplant) / 15));
			return slaveSkillIncrease('farmer', slave, skillIncrease);
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string|undefined}
	 */
	function farmerTiredness(slave) {
		const {he, his} = getPronouns(slave);

		if (slaveResting(slave)) {
			return `为了避免过度疲劳，${he}必须休息以保持${his}体力，这限制了${he}的工作量。`;
		}
	}

	/**
	 * @param {FC.ReportSlave} Farmer
	 * @returns {string[]}
	 */
	function farmerRelationshipSlaves(Farmer) {
		const {he, his, He} = getPronouns(Farmer);

		const r = [];

		for (const slave of slaves) {
			if (Farmer.rivalryTarget === slave.ID) {
				r.push(`${He}利用${he}是${slave.slaveName}的上级这一点，让${his}${rivalryTerm(Farmer)}的生活变成人间地狱。`);
				slave.devotion -= 2; slave.trust -= 2;

				if (canDoVaginal(slave)) {
					seX(slave, 'vaginal', 'public', 'penetrative', 10);
				}

				if (canDoAnal(slave)) {
					seX(slave, 'anal', 'public', 'penetrative', 10);
				}

				seX(slave, 'oral', 'public', 'penetrative', 10);
				if (random(1, 100) > 65) {
					Farmer.rivalry++; slave.rivalry++;
				}
			} else if (Farmer.relationshipTarget === slave.ID) {
				r.push(`${He}溺爱着${his}${relationshipTerm(Farmer)}，${slave.slaveName}，确保${he}不会过度劳累，但遗憾的是总会妨碍${his}的工作。`);
				slave.devotion++;
			} else if (areRelated(Farmer, slave)) {
				r.push(`${He}特别关照${his}${relativeTerm(Farmer, slave)}，${slave.slaveName}，确保${he}受到良好对待，并炫耀${his}的技能。`);
				slave.trust++;
			}
		}

		return r;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string[]}
	 */
	function farmerContracts(slave) {
		const {he, his, himself} = getPronouns(slave);

		const r = [];
		const seed = Math.trunc(App.Facilities.Farmyard.farmShowsIncome(slave));

		if (!App.Entity.facilities.farmyard.employeesIDs()) {
			if (V.farmyardShows > 0) {
				r.push(`<p class="indent">由于${he}没有足够的歌舞女郎来娱乐你生态建筑中的市民，${he}靠${his}自己用你的动物进行表演，赚取<span class="cash">${cashFormat(seed)}。</span></p>`);
			} else {
				r.push(`<p class="indent">由于${V.farmyardName}没有人照看庄稼，${he}照看它们${himself}，赚取<span class="cash">${cashFormat(seed)}。</span></p>`);
			}
		}
		return r;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string|undefined}
	 */
	function farmerRelationshipPC(slave) {
		const {he, his, wife} = getPronouns(slave);

		if (slave.relationship === -3 && slave.devotion > 50) {
			return `作为你亲爱的${wife}，${he}尽${his}最大努力确保${V.farmyardName}顺利运转。`;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string|undefined}
	 */
	function farmerIntelligence(slave) {
		const {He} = getPronouns(slave);

		if (slave.intelligence + slave.intelligenceImplant > 15) {
			return `${He} 是个精明的管理者。`;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {string|undefined}
	 */
	function farmerSmell(slave) {
		const {him, His} = getPronouns(slave);

		if (!canSmell(slave)) {
			return `${His} 没有嗅觉，这让 ${him} 免受那无处不在的农家粪臭。`;
		}
	}

	// Farmhands

	/** @param {number} count */
	function farmhandCount(count) {
		return `<strong>There ${count > 1 ? `are ${count} farmhands` : `is one farmhand`} working out of ${V.farmyardName}.</strong>`;
	}

	/** @param {FC.ReportSlave} slave */
	function farmhandLivingRules(slave) {
		switch (V.farmyardDecoration) {
			case 'Degradationist':
			case 'standard':
				slave.rules.living = 'spare';
				break;
			case 'Roman Revivalist':
				slave.rules.living = 'luxurious';
				break;
			default:
				slave.rules.living = 'normal';
				break;
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmhandHealth(slave) {
		if (slave.health.condition < -80) {
			improveCondition(slave, 20);
		} else if (slave.health.condition < -40) {
			improveCondition(slave, 15);
		} else if (slave.health.condition < 0) {
			improveCondition(slave, 10);
		} else if (slave.health.condition < 90) {
			improveCondition(slave, 7);
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmhandDevotion(slave) {
		if (slave.devotion <= 20 && slave.trust >= -20) {
			slave.devotion -= 5; slave.trust -= 5;
		} else if (slave.devotion < 45) {
			slave.devotion += 4;
		} else if (slave.devotion > 50) {
			slave.devotion -= 4;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {number|null}
	 */
	function farmhandProfit(slave) {
		const incomeStats = getSlaveStatisticData(slave, slave.assignment === Job.FARMYARD ? V.facility.farmyard : undefined);
		return incomeStats.income || null;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @returns {number}
	 */
	function farmhandFood(slave) {
		const incomeStats = getSlaveStatisticData(slave, slave.assignment === Job.FARMYARD ? V.facility.farmyard : undefined);
		let foodWeek = incomeStats.food || 0;

		if (V.farmMenials > 0) {
			foodWeek += (V.farmMenials * 350);
		}

		return foodWeek;
	}

	/** @param {FC.ReportSlave} slave */
	function farmhandTrust(slave) {
		if (slave.trust < 30) {
			slave.trust += 5;
		}
	}

	/** @param {FC.ReportSlave} slave */
	function farmhandEnergy(slave) {
		if (slave.energy.isBetween(40, 95)) {
			slave.energy++;
		}
	}

	// Farmyard

	function farmyardStatsRecords() {
		const f = V.facility.farmyard;

		if (!f) {
			return;
		}

		f.whoreIncome = 0;
		f.customers = 0;
		f.whoreCosts = 0;
		f.rep = 0;
		f.slaveFoodCounts = 0;
		f.menialFoodCounts = App.Facilities.Farmyard.foodProduction("menials");
		for (const si of f.income.values()) {
			f.whoreIncome += si.income + si.adsIncome;
			f.customers += si.customers;
			f.whoreCosts += si.cost;
			f.rep += si.rep;
			f.slaveFoodCounts += si.food;
		}
		f.maintenance = V.farmyard * V.facilityCost;
		f.totalIncome = f.whoreIncome + f.adsIncome;
		f.totalExpenses = f.whoreCosts + f.maintenance;
		f.profit = f.totalIncome - f.totalExpenses;
	}

	/** @returns {string} */
	function farmyardMultipliers() {
		const animals = [...V.animals.canine, ...V.animals.feline, ...V.animals.hooved].map(animal => getAnimal(animal));
		const total = animals.length;
		const exotic = animals.filter(animal => animal.rarity === "exotic");
		const text = [];
		const animalText = [];

		if (total > 1) {
			text.push(`Having a ${total > 6 ? `wide` : ``} variety of`);
			if (V.animals.canine.length > 0) {
				if (V.animals.canine.every(c => getAnimal(c).species === "dog")) {
					animalText.push(`dogs`);
				} else {
					animalText.push(`canines`);
				}
			}
			if (V.animals.hooved.length > 0) {
				animalText.push(`hooved animals`);
			}
			if (V.animals.feline.length > 0) {
				if (V.animals.feline.every(f => getAnimal(f).species === "cat")) {
					animalText.push(`cats`);
				} else {
					animalText.push(`felines`);
				}
			}
			text.push(`${toSentence(animalText)}让${V.farmyardName}的客人比原本更尽兴，<span class="cash inc">为你赚得更多。</span>`);
		}

		if (exotic.length > 0) {
			text.push(`有些动物通常只能在动物园里见到，这一点<span class="reputation inc">你的市民也并非没有察觉，</span>而且<span class="cash inc">许多人愿意支付更多</span>来观看有它们的表演。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	function farmyardProfit() {
		const text = [];

		if (profits || food) {
			text.push(capFirstChar(V.farmyardName));

			if (profits) {
				text.push(`让你<span class="cash">${cashFormat(Math.trunc(profits))}</span>`);
			}
			if (profits && food) {
				text.push(`and`);
			}
			text.push(`本周生产了 <span class="chocolate"> ${massFormat(food)}</span> 的食物。`);
			if (food) {
				if (V.mods.food.overstocked > 0) {
					text.push(text.pop().replace(".", ","));
					text.push(`其中<span class="chocolate">${massFormat(V.mods.food.overstocked)}</span>因缺乏存储空间而被售出。`);
				}
			}
		}

		return text.join(' ');
	}

	/** @returns {number} */
	function getProfits() {
		let total = 0;

		for (const slave of slaves) {
			total += farmhandProfit(slave); // TODO: these values do not match the values from App.Facilities.Farmyard.Stats()
		}

		if (V.mods.food.overstocked > 0) {
			total += App.Facilities.Farmyard.foodSellValue(V.mods.food.overstocked);
		}

		return total;
	}
};
