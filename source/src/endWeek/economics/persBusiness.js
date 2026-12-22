/**
 * @returns {HTMLElement}
 */
App.EndWeek.personalBusiness = function() {
	const el = document.createElement("p");
	let r = [];
	let he;
	let him;
	let income;
	let cal;
	let X;
	let windfall;
	let upgradeCount;
	let dataGain;
	let hindranceMod = isHinderedDegree(V.PC);
	const nymphoMod = isPlayerLusting() ? .75 : 1;
	const {girlP} = getPronouns(V.PC).appendSuffix("P");
	if (V.useTabs === 0) {
		App.UI.DOM.appendNewElement("h2", el, `个人事务`);
	}

	if (V.cash < 0) {
		const interest = 1 + Math.trunc(Math.abs(V.cash) / 100);
		cashX(forceNeg(interest), "personalBusiness");
		r.push(`<span class="red">你负债了。</span> 本周利息达到 ${cashFormat(interest)}。`);
		if (FutureSocieties.isActive('FSRomanRevivalist')) {
			r.push(`社会<span class="red">非常强烈地不赞成</span>你负债；这损害了你以罗马领袖应有的样子为榜样的形象。`);
			FutureSocieties.Change("罗马复兴主义者", -10);
		}
		if (V.cash < 0 && V.cash > -25000 && V.arcologies[0].FSRestartDecoration === 100) {
			if (V.eugenicsFullControl !== 1) {
				r.push(`资金很快被调拨来使你摆脱债务，不过<span class="red">社会精英仍怀疑</span>你的价值。`);
				V.cash = 0;
				V.failedElite += 100;
			} else {
				r.push(`资金被迅速调拨来让你摆脱债务，尽管社会精英们一直在抱怨。`);
				V.cash = 0;
			}
		} else if (V.cash < -9000) {
			r.push(`<span class="red">警告：你已负债达到危险程度。</span>`);
			if (V.debtWarned > 0) {
				V.temp.gameover = "debt";
				V.nextLink = "Gameover";
				r.push(`本周另一个奴隶主买下了你的债务，看起来你没法安全脱身了。`);
			} else {
				V.debtWarned++;
				r.push(`立即获取更多流动资产，否则你自己将面临被奴役的危险。`);
			}
		}
	}
	if (V.mods.food.enabled && V.mods.food.market) {
		if (App.Facilities.Farmyard.foodAvailable() < App.Facilities.Farmyard.foodConsumption() && V.cash < App.Facilities.Farmyard.foodBuyCost(App.Facilities.Farmyard.foodConsumption())) {
			r.push(`<span class="red">警告：除非采取行动，否则你的生态建筑将在下周陷入饥荒。</span>`);
			if (V.mods.food.warned === true) {
				V.temp.gameover = "饥饿的公民";
				V.nextLink = "Gameover";
			} else {
				V.mods.food.warned = true;
				r.push(
					`立即购买更多食物，或筹集足够资金以购买所需数量。`,
					`你也可以违背为食品提供市场的约定，但你的公民可能会因此憎恨你。`,
				);
			}
		}
	}
	if (onBedRest(V.PC, true)) {
		if (V.PC.majorInjury > 0) {
			r.push(`你被困在床上`);
			if (V.PC.majorInjury === 1) {
				r.push(`正在从伤势中恢复，但你开始觉得自己又像从前一样了。到本周末你应该会 <span class="green">完全康复</span>。`);
			} else {
				r.push(`把你的伤势换成另一次`);
				if (V.PC.majorInjury === 2) {
					r.push(`week,`);
				} else {
					r.push(`${V.PC.majorInjury - 1}周，`);
				}
				r.push(`根据`);
				if (V.doctor.state > 0) {
					r.push(`你的医生说。`);
				} else {
					r.push(`治疗你的医生。`);
				}
			}
		} else if (V.PC.health.condition < -90) {
			r.push(`你的身体状况极差，随时有生命危险。`);
			if (V.personalAttention.task === PersonalAttention.RELAX) {
				r.push(`你浑身酸痛，难以真正放松，但额外的休息会对你有好处。`);
				improveCondition(V.PC, 5);
			} else {
				r.push(`在你康复之前，你不会专注于任何其他事情。`);
			}
		} else if (V.PC.preg > V.PC.pregData.normalBirth / 1.05 && V.PC.pregControl !== GestationDrug.LABOR) { // consider if the player should be able to ignore contractions
			r.push(`你这周专注于为分娩做准备；当那一刻到来时，你希望自己已准备就绪。`);
		} else if (isInduced(V.PC)) {
			r.push(`本周，你专注于自己的劳作，以及你的${V.PC.pregType > 1 ? "children" : "child"}即将分娩一事。`);
		} else if (V.PC.geneMods.rapidCellGrowth !== 1 && V.PC.bellyPreg >= 100000 && V.PC.belly > (V.PC.pregAdaptation * 3200) && (V.PC.bellyPreg >= 500000 || V.PC.wombImplant !== "restraint")) {
			r.push(`你困在床上等待临盆。希望这意味着分娩，而不是别的什么。`);
		}
	} else if (V.personalAttention.task === PersonalAttention.WHORING) {
		whoring();
	} else if (V.personalAttention.task === PersonalAttention.MAID) {
		maid();
	} else if (V.personalAttention.task === PersonalAttention.RELAX) {
		relax();
	} else if (V.personalAttention.task === PersonalAttention.SEX) {
		// TODO: Add small comment about keeping libido in check. Make sure to tie this into that function. Add .energy increase where need is handled.
	} else if (V.personalAttention.task === PersonalAttention.SURVEY) {
		if (!onBedRest(V.PC)) {
			r.push(`本周你专注于亲自视察防御设施，<span class="green">让自己在${V.arcologies[0].name}更加为人所知。</span>`);
			repX(50 * hindranceMod * V.PC.skill.warfare, "personalBusiness");
			if (V.PC.skill.warfare < 100) {
				r.push(`${IncreasePCSkills('warfare', 0.5)}`);
			}
		} else {
			r.push(`本周你利用无人机巡视了${V.arcologies[0].name}的防御。<span class="green">你为确保领地安全所做的努力并非无人注意，</span>但你无法亲自前往，这让它难以产生持久影响。`);
			repX(10 * V.PC.skill.warfare, "personalBusiness");
			if (V.PC.skill.warfare < 100) {
				r.push(`${IncreasePCSkills('warfare', 0.1)}`);
			}
		}
	} else if (V.personalAttention.task === PersonalAttention.DEVELOPMENT) {
		if ((V.arcologies[0].prosperity + 1 * (1 + Math.ceil(V.PC.skill.engineering / 100))) < V.AProsperityCap) {
			r.push(`本周你专注于为当地发展项目做贡献，<span class="green">促进了繁荣。</span>`);
			V.arcologies[0].prosperity += 1 * (1 + Math.ceil(V.PC.skill.engineering / 100));
			if (V.PC.skill.engineering < 100) {
				r.push(`${IncreasePCSkills('engineering', 0.5)}`);
			}
		} else {
			r.push(`本周为当地发展项目做贡献<span class="yellow">将是徒劳的。</span>`);
			App.PersonalAttention.reset();
		}
	} else if (V.personalAttention.task === PersonalAttention.PROCLAMATION) {
		/* handled after this if chain */
	} else if (V.personalAttention.task === PersonalAttention.SMUGGLING) {
		smuggling();
	} else if (V.personalAttention.task === PersonalAttention.TECH) {
		windfall = Math.trunc((150 * V.PC.skill.hacking) + random(100, 2500));
		X = 0;
		let catchTChance = Math.max(5, Math.floor((((V.PC.skill.hacking + 100) / 200) ** 0.9) * 100));
		r.push(`本周，你向最高出价者提供服务，赚得了<span class="yellowgreen">${cashFormat(windfall)}。</span>`);
		if (random(0, 100) >= catchTChance) {
			r.push(`不过，由于袭击的源头被追查到了你的生态建筑，你的`);
			if (V.secExpEnabled > 0) {
				X = 1;
				r.push(`<span class="red">权威,</span>`);
				App.Mods.SecExp.authorityX(random(-100, -500));
				r.push(`<span class="red">犯罪率</span>`);
				V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow + random(10, 25), 0, 100);
				r.push(`and`);
			}
			r.push(`<span class="red">声望</span>`);
			repX(forceNeg(random(50, 500)), "event");
			if (X !== 1) {
				r.push(`has`);
			} else {
				r.push(`都`);
			}
			r.push(`受到了负面影响。`);
		}
		if (V.PC.skill.hacking < 100) {
			r.push(`${IncreasePCSkills('hacking', 0.5)}`);
		}
		cashX(windfall, "personalBusiness");
	} else if ((V.cash > 1000) && (V.personalAttention.task === PersonalAttention.BUSINESS)) {
		business();
	} else if (V.cash > 1000) {
		income = Math.trunc(Math.min(3000 * Math.log(V.cash), V.cash * 0.07));
		r.push(`本周，你的商业努力让你<span class="yellowgreen">${cashFormat(income)}。</span>`);
		cashX(income, "personalBusiness");
	} else {
		r.push(`你有足够的现金打理事务，但不足以做太多生意。`);
	}

	if (V.personalAttention.task === PersonalAttention.PROCLAMATION) {
		if ((V.SecExp.proclamation.currency === "authority" && V.SecExp.core.authority >= 2000) || (V.SecExp.proclamation.currency === "reputation" && V.rep >= 4000) || (V.SecExp.proclamation.currency === "cash" && V.cash >= 8000)) {
			r.push(`经过数日的准备，你准备好发布公告了。你向穹顶都市宣布了你的计划，并很快动用`);
			if (V.SecExp.proclamation.currency === "authority") {
				r.push(`对生态建筑的控制`);
			} else if (V.SecExp.proclamation.currency === "reputation") {
				r.push(`巨大影响`);
			} else if (V.SecExp.proclamation.currency === "cash") {
				r.push(`雄厚的财力`);
			}
			r.push(`to`);
			if (V.SecExp.proclamation.type === "security") {
				r.push(`为你的安保部门收集关键情报。短短几小时内，许多漏洞被堵上，大部分内鬼被清除。<span class="green">你的安保水平大幅提升。</span>`);
				V.SecExp.core.security = Math.clamp(V.SecExp.core.security + 25, 0, 100);
			} else if (V.SecExp.proclamation.type === "crime") {
				r.push(`强制逮捕了许多涉嫌犯罪的公民。他们的个人权势让他们长期逍遥法外，但今天就是他们的末日。<span class="green">你的犯罪大幅减少。</span>`);
				V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow - 25, 0, 100);
			}
			if (V.SecExp.proclamation.currency === "authority") {
				App.Mods.SecExp.authorityX(-2000);
			} else if (V.SecExp.proclamation.currency === "reputation") {
				repX(Math.clamp(V.rep - 2000, 0, 20000), "personalBusiness");
			} else {
				cashX(-8000, "personalBusiness");
			}
			V.SecExp.proclamation.cooldown = 4;
			App.PersonalAttention.reset();
		} else {
			r.push(`由于你目前缺少所选公告货币${V.SecExp.proclamation.currency}的最低数量，本周尝试执行你的${V.SecExp.proclamation.type}是不明智的。`);
		}
	}

	training();

	if (V.policies.cashForRep === 1) {
		if (V.cash > 1000) {
			r.push(`本周你放弃了价值${cashFormat(policies.cost())}的商机，去帮助值得帮助的公民，<span class="green">提升了自己的声望。</span>`);
			repX(1000, "personalBusiness");
			cashX(forceNeg(policies.cost()), "policies");
			if (getRumors() > 1) {
				r.push(`这也有助于<span class="green">抵消任何关于你私人行为的谣言</span>。`);
				softenRumors.all();
			}
		} else {
			r.push(`这周手头太紧，不能冒险放弃任何生意机会。`);
		}
	}
	if (V.policies.goodImageCampaign === 1) {
		if (V.cash > 5000) {
			r.push(`本周你支付了${cashFormat(policies.cost())}来传播关于你的正面传闻，<span class="green">让你看起来`);
			if (getRumors() > 1) {
				r.push(`有益于削弱现有的不良传闻。</span>`);
				softenRumors.all(2);
			} else {
				r.push(`good.</span>`);
			}
			repX(500, "personalBusiness");
			cashX(forceNeg(policies.cost()), "policies");
		} else {
			r.push(`本周你缺少足够的额外¤来雇人散布关于你的正面传闻。`);
		}
	}
	if (V.rep > 20) {
		if (V.policies.cashForRep === -1) {
			r.push(`本周你利用职位以牺牲公民利益为代价获得了价值${cashFormat(policies.cost())}的商业机会，<span class="red">损害了你的声誉。</span>`);
			repX(-20, "personalBusiness");
			cashX(policies.cost(), "personalBusiness");
		}
	}
	if (V.rep <= 18000) {
		if (V.policies.regularParties === 0) {
			if (V.rep > 3000) {
				r.push(`你的<span class="red">声誉</span>因你的不作为而受损`);
				r.push(App.UI.DOM.spanWithTooltip("定期举办社交活动", "定期社交活动是一项每周花费 ¤5000 的国内政策，你可以采纳。"));
				r.push(`用于你的主要市民。`);
				repX(-50, "personalBusiness");
			} else {
				r.push(`虽然你不是`);
				r.push(App.UI.DOM.spanWithTooltip("定期举办社交活动", "定期社交活动是一项每周花费 ¤5000 的国内政策，你可以采纳。"));
				r.push(`对于你的主要公民来说，你缺乏名望反而使这件事不会损害你的声誉；他们并不指望一个相对默默无闻的人会举办派对。`);
			}
		}
	}
	if (V.mods.food.enabled && V.mods.food.market) {
		if (V.mods.food.deficit > 0) {
			const foodCost = App.Facilities.Farmyard.foodBuyCost(V.mods.food.deficit);
			r.push(`本周你还花费了<span class="red">${cashFormat(Math.trunc(foodCost))}</span>购买足够的食物，如你承诺的那样让公民吃饱。`);
		}
		// actual food purchasing and consumption happens in endWeek().food()
	}
	if (V.mods.food.overstocked > 0) {
		const foodvalue = App.Facilities.Farmyard.foodSellValue(V.mods.food.overstocked);
		r.push(`你本周生产的食物太多，储存空间不足，所以${massFormat(V.mods.food.overstocked)}被以<span class="yellowgreen">${cashFormat(Math.trunc(foodvalue))}</span>的价格出售了`);
		// The actual selling happens in endWeek().food()
	}
	App.Events.addParagraph(el, r);
	r = [];

	if (V.secExpEnabled > 0) {
		if (V.SecExp.smilingMan.progress === 10 && random(1, 100) >= 85) {
			r.push(`本周，微笑男人的一次越界冒险赚取了大量金钱，其中<span class="yellowgreen">你收到了属于你的那份。</span>`);
			cashX(random(10, 20) * 1000, "personalBusiness");
		}

		if (V.SecExp.buildings.secHub && V.SecExp.edicts.sellData === 1) {
			upgradeCount = 0;
			upgradeCount += Object.values(V.SecExp.buildings.secHub.upgrades.security).reduce((a, b) => a + b);
			upgradeCount += Object.values(V.SecExp.buildings.secHub.upgrades.crime).reduce((a, b) => a + b);
			upgradeCount += Object.values(V.SecExp.buildings.secHub.upgrades.intel).reduce((a, b) => a + b);

			dataGain = upgradeCount * 200;
			if (!Number.isInteger(dataGain)) {
				r.push(App.UI.DOM.makeElement("div", `错误，dataGain 为 NaN`, "red"));
			} else {
				r.push(`你正在出售安全部门收集的数据，这能悄悄带来一笔<span class="yellowgreen">${cashFormat(dataGain)}.</span>的收入。`);
				cashX(dataGain, "personalBusiness");
				r.push(`不过你的许多市民对此并不热衷，<span class="red">损害了你的权威。</span>`);
				App.Mods.SecExp.authorityX(-50);
			}
		}

		if (V.SecExp.buildings.propHub && V.SecExp.buildings.propHub.upgrades.marketInfiltration > 0) {
			const blackMarket = random(7000, 8000);
			r.push(`你的特勤部门利用黑市和非法货物流通牟利，使你<span class="yellowgreen">${cashFormat(blackMarket)}。</span>然而，这却让<span class="red">犯罪</span>在生态建筑的阴暗底层滋生蔓延。`);
			V.SecExp.core.crimeLow = Math.clamp(V.SecExp.core.crimeLow + random(1, 3), 0, 100);
			cashX(blackMarket, "personalBusiness");
		}

		const arcDamaged = App.Mods.SecExp.updateFacilityDamage("arc");
		r.push(arcDamaged.text);

		App.Events.addParagraph(el, r);

		if (V.SecExp.buildings.weapManu) {
			r = [];
			r.push(`武器制造综合体生产军备`);
			if (V.SecExp.buildings.weapManu.productivity <= 2) {
				r.push(`以稳定的速度。`);
			} else {
				r.push(`以高效率。`);
			}
			income = 0;
			const price = Math.trunc(Math.clamp(random(1, 2) + (V.arcologies[0].prosperity / 15) - (V.week / 30), 2, 8));
			const factoryMod = Math.round(1 + (V.SecExp.buildings.weapManu.productivity + V.SecExp.buildings.weapManu.lab) / 2 + (V.SecExp.buildings.weapManu.menials / 100));
			if (V.SecExp.buildings.weapManu.sellTo.citizen === 1) {
				if (V.SecExp.edicts.weaponsLaw === 3) {
					r.push(`你对武器宽松的管制让市民能够购买许多你能够生产的东西。`);
					income += Math.round((V.ACitizens * 0.1) * price * factoryMod);
				} else if (V.SecExp.edicts.weaponsLaw >= 1) {
					r.push(`你的政策允许公民购买你的武器，而他们买走了你所能生产的大部分产品。`);
					income += Math.round(((V.ACitizens * 0.1) * price * factoryMod) / (3 - V.SecExp.edicts.weaponsLaw));
				} else {
					r.push(`你的政策不允许市民购买武器，因此你的全部收入都将来自出口。`);
				}
			}
			if (V.SecExp.buildings.weapManu.sellTo.raiders === 1) {
				r.push(`一些武器被卖给盘踞在废土上的各个掠夺者帮派。`);
				income += Math.round(V.week / 3 * (price / 2) * 10 * factoryMod);
			}
			if (V.SecExp.buildings.weapManu.sellTo.oldWorld === 1) {
				r.push(`我们的一部分产品销往一些旧世界国家。`);
				income += Math.round(V.week / 3 * price * 10 * factoryMod);
			}
			if (V.SecExp.buildings.weapManu.sellTo.FC === 1) {
				r.push(`我们的一部分武器产量会出售给其他自由城市。`);
				income += Math.round(V.week / 3 * price * 10 * factoryMod);
			}
			if (V.peacekeepers.state === 3 && V.peacekeepers.strength >= 50) {
				r.push(`维和部队总是需要新的武器装备，也很乐意由盟友供给。`);
				income += Math.round(V.peacekeepers.strength * price * 10 * factoryMod);
			}
			income = Math.trunc(income * 0.5);
			r.push(`本周我们赚取了<span class="yellowgreen">${cashFormat(income)}。</span>`);
			if (!Number.isInteger(income)) {
				r.push(App.UI.DOM.makeElement("div", `错误：无法计算收入`, "red"));
			} else {
				cashX(income, "personalBusiness");
			}
			App.Events.addParagraph(el, r);
		}

		if (V.SecExp.edicts.taxTrade === 1) {
			const tradeTax = Math.ceil(V.SecExp.core.trade * random(80, 120));
			App.Events.addNode(
				el,
				[
					`本周对过渡商品的收费使`,
					App.UI.DOM.makeElement("span", `${cashFormat(tradeTax)}.`, "yellowgreen")
				],
				"div"
			);
			cashX(Math.ceil(tradeTax), "personalBusiness");
		}
	}
	r = [];
	r.push(`你的领地的日常维护花费<span class="yellow">${cashFormat(V.costs)}。</span>`);
	if (V.loans.length) {
		const loan = (/** @type {'bank'|'shark'} */ name) => V.loans.find(loan => loan.name === name);

		if (V.loans.some(loan => loan.name === 'bank')) {
			const bank = loan('bank');
			const full = bank.full;
			const installment = full / bank.installments;
			const sellable = V.building.findCells(cell => cell.canBeSold());

			if (V.cash > installment) {
				r.push(`你本周向信用合作社支付了<span class="yellow">${cashFormat(Math.trunc(installment))}</span>的每周还款。`);
			} else {
				if (sellable) {
					r.push(`你本周无力向信用合作社支付${cashFormat(Math.trunc(installment))}的每周还款。结果，根据你签署的合同，你的生态建筑的一个区域已被收回并出售。`);

					sellable.pluck().owner = 0;
				} else {
					// not technically possible, but just in case
					// Probably needs to be written better. Draw attention to the fact that the player is a minority shareholder in the arcology and thus should not be in control anyway.
					r.push(`你本周无力支付 ${cashFormat(Math.trunc(installment))} 的每周还款，而由于你不知怎么并未因为没有可供信用合作社收回的产业而被赶下台，你的债务反而被拿去拍卖，并立即被另一名奴隶主买下。`);

					V.temp.gameover = "debt";
					V.nextLink = "Gameover";
				}
			}

			cashX(forceNeg(installment), "loan");
			loan('bank').full -= installment;
			loan('bank').installments--;

			if (loan('bank').full > 0) {
				r.push(`你现在有${years(loan('bank').installments)}可用于偿还剩余的${cashFormat(Math.trunc(loan('bank').full))}余额。`);
			} else {
				r.push(`恭喜！你已还清全部余额。`);
			}

			if (loan('bank').full <= 0) {
				V.loans.deleteAll(loan('bank'));
			}
		}
		if (V.loans.some(loan => loan.name === 'shark')) {
			const bank = V.loans.some(loan => loan.name === 'bank');
			const term = loan('shark').deadline - V.week;
			const full = loan('shark').full;

			r.push(`你 ${bank ? `also ` : ``}仍欠当地高利贷者<span class="yellow">${cashFormat(Math.trunc(full))}。</span> 你有${years(term)}来付清全部金额。`);

			if (term === 1) {
				r.push(`如果你这周不付款，那个放贷鲨鱼下周就会派人来收债。<span class="red">确保你把他的钱准备好。</span>`);
			} else if (term === 0) {
				r.push(`鲨鱼本周会派手下人来收钱。<span class="red">确保你已经准备好。</span>`);
			}
		}
	}
	if (V.plot === 1) {
		if (V.week > 10) {
			if (V.weatherToday.severity - V.weatherCladding > 2) {
				V.weatherAwareness = 1;
				let weatherRepairCost;
				if (V.weatherCladding === 1) {
					weatherRepairCost = Math.trunc(((V.weatherToday.severity - 3) * (V.arcologies[0].prosperity * random(50, 100))) + random(1, 100));
					IncreasePCSkills('engineering', 0.1);
					r.push(`${V.arcologies[0].name}坚固的外壳本周仅部分抵御了极端天气，需要耗费<span class="yellow">${cashFormat(weatherRepairCost)}进行维修。</span>你的公民<span class="green">感激</span>你升级了${V.arcologies[0].name}，为他们提供躲避恶劣气候的安全庇护所。`);
					repX(500, "architecture");
				} else if (V.weatherCladding === 2) {
					weatherRepairCost = Math.trunc(((V.weatherToday.severity - 4) * (V.arcologies[0].prosperity * random(50, 100))) + random(1, 100));
					IncreasePCSkills('engineering', 0.1);
					r.push(`${V.arcologies[0].name}坚固的外壳本周仅部分抵御了极端天气，需要耗费<span class="yellow">${cashFormat(weatherRepairCost)}进行维修。</span>你的公民<span class="green">感激</span>你升级了${V.arcologies[0].name}，为他们提供躲避恶劣气候的安全庇护所。`);
					repX(500, "architecture");
				} else {
					weatherRepairCost = Math.trunc(((V.weatherToday.severity - 2) * (V.arcologies[0].prosperity * random(50, 100))) + random(1, 100));
					IncreasePCSkills('engineering', 0.1);
					r.push(`本周恶劣天气损坏了生态建筑，需要花费 <span class="yellow">${cashFormat(weatherRepairCost)} 进行修复。</span> 你的市民<span class="red">很不满</span>，因为生态建筑竟被证明如此容易受到恶劣气候的影响。`);
					repX(-50, "architecture");
				}
				if (V.cash > 0) {
					cashX(forceNeg(Math.trunc(weatherRepairCost)), "weather");
				} else if (V.arcologies[0].FSRestartDecoration === 100) {
					r.push(`由于你缺乏资源自行迅速修复，社会精英会替你遮掩。巨构城市的繁荣<span class="red">受到了损害，</span>但你的公众声誉保持完好。`);
					if (V.eugenicsFullControl !== 1) {
						r.push(`社会精英<span class="red">对你的失败感到困扰。</span>`);
						V.failedElite += 100;
					}
					if (V.arcologies[0].prosperity > 50) {
						V.arcologies[0].prosperity -= random(5, 10);
						IncreasePCSkills('engineering', 0.1);
					}
					cashX(forceNeg(Math.trunc(weatherRepairCost / 4)), "weather");
				} else {
					r.push(`由于你缺乏资源自行及时修复，显要市民们便介入修复生态建筑中属于他们的部分。<span class="red">这对你的声誉极为不利，</span> 而且这还会<span class="red">严重降低生态建筑的繁荣度。</span>`);
					if (V.arcologies[0].prosperity > 50) {
						V.arcologies[0].prosperity -= random(5, 10);
						IncreasePCSkills('engineering', 0.1);
					}
					repX((Math.trunc(V.rep * 0.9)) - V.rep, "weather");
					r.push(`${IncreasePCSkills('engineering', 0.1)}`);
					cashX(forceNeg(Math.trunc(weatherRepairCost / 4)), "weather");
				}
			} else if (V.weatherToday.severity - V.weatherCladding <= 2) {
				if (V.weatherToday.severity > 2) {
					V.weatherAwareness = 1;
					r.push(`本周，弧城的坚固外壳抵御了恶劣天气。你的市民因你让弧城成为躲避恶劣气候的避风港而<span class="green">感激</span>你。`);
					repX(500, "architecture");
				}
			}
		}
	}
	V.costs = Math.trunc(Math.abs(calculateCosts.bill()) * 100) / 100;
	/* overwrite the prediction and actually pay the bill. GetCost should return a negative. Round to two decimal places.*/
	if (isNaN(V.costs)) {
		r.push(App.UI.DOM.makeElement("div", `错误，成本为 NaN`, "red"));
	}
	App.Events.addParagraph(el, r);

	/* Adding random changes to slave demand and supply*/
	endWeekSlaveMarket();
	r = [];
	if (V.menialDemandFactor <= -35000) {
		r.push(`预测显示，对奴隶的需求正接近<span class="red bold">历史新低，</span>`);
		if (V.deltaDemand > 0) {
			r.push(`市场很快就会转向，<span class="green bold">需求将会上升。</span>`);
		} else if (V.deltaDemand < 0) {
			r.push(`<span class="red bold">需求将持续走弱，</span>但警告称谷底已近在眼前。`);
		} else {
			r.push(`当前需求将<span class="yellow bold">稳定。</span>`);
		}
	} else if (V.menialDemandFactor <= -20000) {
		r.push(`预测显示，对奴隶的需求<span class="red bold">非常低，</span>`);
		if (V.deltaDemand > 0) {
			r.push(`市场很快就会转向，<span class="green bold">需求将会上升。</span>`);
		} else if (V.deltaDemand < 0) {
			r.push(`<span class="red bold">需求将继续减弱。</span>`);
		} else {
			r.push(`当前需求将<span class="yellow bold">稳定。</span>`);
		}
	} else if (V.menialDemandFactor >= 35000) {
		r.push(`预测显示，对奴隶的需求正接近<span class="green bold">历史新高，</span>`);
		if (V.deltaDemand > 0) {
			r.push(`<span class="green bold">需求将继续上升，</span>但警告称顶峰已近在眼前。`);
		} else if (V.deltaDemand < 0) {
			r.push(`市场很快就会转向，<span class="red bold">需求将会减弱。</span>`);
		} else {
			r.push(`当前需求将<span class="yellow bold">稳定。</span>`);
		}
	} else if (V.menialDemandFactor >= 20000) {
		r.push(`预测显示，对奴隶的需求<span class="green bold">非常高，</span>`);
		if (V.deltaDemand > 0) {
			r.push(`<span class="green bold">需求将继续上升。</span>`);
		} else if (V.deltaDemand < 0) {
			r.push(`市场很快就会转向，<span class="red bold">需求将会减弱。</span>`);
		} else {
			r.push(`当前需求将<span class="yellow bold">稳定。</span>`);
		}
	} else {
		r.push(`奴隶需求为 <span class="yellow bold">平均水平，</span> 预测显示`);
		if (V.deltaDemand > 0) {
			r.push(`市场将出现<span class="green bold">需求上升。</span>`);
		} else if (V.deltaDemand < 0) {
			r.push(`市场将出现<span class="red bold">需求减弱。</span>`);
		} else {
			r.push(`在接下来的几个月里，它将<span class="yellow bold">保持稳定</span>。`);
		}
	}
	App.Events.addParagraph(el, r);
	r = [];
	if (V.menialSupplyFactor <= -35000) {
		r.push(`预测显示，奴隶供应正接近 <span class="green bold">历史低位，</span>`);
		if (V.deltaSupply > 0) {
			r.push(`市场很快就会转向，<span class="red bold">供应将会上升。</span>`);
		} else if (V.deltaSupply < 0) {
			r.push(`<span class="green bold">供应将继续走弱，</span>但警告称底部已近在眼前。`);
		} else {
			r.push(`当前供应将<span class="yellow bold">稳定。</span>`);
		}
	} else if (V.menialSupplyFactor <= -20000) {
		r.push(`奴隶供应<span class="green bold">非常低，</span>预测如此。`);
		if (V.deltaSupply > 0) {
			r.push(`市场很快就会转向，<span class="red bold">供应将会上升。</span>`);
		} else if (V.deltaSupply < 0) {
			r.push(`<span class="green bold">供应将继续减弱。</span>`);
		} else {
			r.push(`当前供应将<span class="yellow bold">稳定。</span>`);
		}
	} else if (V.menialSupplyFactor >= 35000) {
		r.push(`预测显示，奴隶供应正接近 <span class="red bold">历史高位，</span>`);
		if (V.deltaSupply > 0) {
			r.push(`<span class="red bold">供给将持续上升，</span>但警告称顶峰已近在眼前。`);
		} else if (V.deltaSupply < 0) {
			r.push(`市场很快就会转向，<span class="green bold">供应将会减弱。</span>`);
		} else {
			r.push(`当前供应将<span class="yellow bold">稳定。</span>`);
		}
	} else if (V.menialSupplyFactor >= 20000) {
		r.push(`奴隶供应<span class="red bold">非常高，</span>预测如此。`);
		if (V.deltaSupply > 0) {
			r.push(`<span class="red bold">供给将继续上升。</span>`);
		} else if (V.deltaSupply < 0) {
			r.push(`市场很快就会转向，<span class="green bold">供应将会减弱。</span>`);
		} else {
			r.push(`当前供应将<span class="yellow bold">稳定。</span>`);
		}
	} else {
		r.push(`奴隶供应为<span class="yellow bold">平均水平，</span>预测`);
		if (V.deltaSupply > 0) {
			r.push(`市场将出现<span class="red bold">供应上升。</span>`);
		} else if (V.deltaSupply < 0) {
			r.push(`市场将出现<span class="green bold">供应减弱。</span>`);
		} else {
			r.push(`在接下来的几个月里，它将<span class="yellow bold">保持稳定</span>。`);
		}
	}
	App.Events.addParagraph(el, r);
	r = [];

	/* Menial and regular slave markets are part of the same market, e.a. if (menial)slave supply goes up, all slave prices fall.
	The RomanFS may need further tweaking (it probably got weaker). Could increase the slave supply cap if this FS is chosen to fix. */

	V.slaveCostFactor = menialSlaveCost() / 1000;
	if (V.arcologies[0].FSRomanRevivalist > random(1, 150)) {
		if (V.slaveCostFactor > 0.8) {
			r.push(`<span class="yellow">你的罗马复兴主义正在对奴隶市场产生影响，并通过让奴隶贩子相信这里是坚定支持奴隶制的地区，压低了当地价格</span>。`);
			V.menialSupplyFactor += 2000;
		} else {
			r.push(`<span class="yellow">你的罗马复兴主义正在对奴隶市场产生影响，并通过让奴隶贩子相信这里是坚定支持奴隶制的地区，使当地价格保持低位</span>。`);
		}
		App.Events.addParagraph(el, r);
		r = [];
	}

	if (V.difficultySwitch === 1) {
		if (V.econWeatherDamage > 0) {
			const repairSeed = random(1, 3);
			if (V.disasterResponse === 0) {
				if (repairSeed === 3) {
					V.econWeatherDamage -= 1;
					V.localEcon += 1;
				}
			} else if (V.disasterResponse === 1) {
				if (repairSeed > 1) {
					V.econWeatherDamage -= 1;
					V.localEcon += 1;
				}
			} else {
				if (repairSeed === 3) {
					if (V.econWeatherDamage > 1) {
						V.econWeatherDamage -= 2;
						V.localEcon += 2;
					} else {
						V.econWeatherDamage -= 1;
						V.localEcon += 1;
					}
				} else {
					V.econWeatherDamage -= 1;
					V.localEcon += 1;
				}
			}
		}
		if (V.terrain !== "oceanic") {
			if (V.weatherToday.severity === 3) {
				V.localEcon -= 1;
				V.econWeatherDamage += 1;
				r.push(`本周的恶劣天气对该地区造成了不小的影响，<span class="red">损害了当地经济。</span>`);
				if (V.disasterResponse === 0) {
					r.push(App.UI.DOM.makeElement("span", `投资灾害响应部队将加快恢复速度`, "note"));
				}
			} else if (V.weatherToday.severity > 3) {
				V.localEcon -= 3;
				V.econWeatherDamage += 3;
				r.push(`本周的极端天气重创了该地区，<span class="red">当地经济受到严重扰乱。</span>`);
				if (V.disasterResponse === 0) {
					r.push(App.UI.DOM.makeElement("span", `投资灾害响应部队将加快恢复速度`, "note"));
				}
			}
		}
	}
	App.Events.addParagraph(el, r);

	if (V.SF.Toggle) {
		if (V.SF.Active >= 1) {
			el.append(App.Mods.SF.AAR()[0]);
		} else if (V.SF.FS.Tension > 100) {
			el.append(App.Mods.SF.fsIntegration.crisis()[0]);
		}
	}
	return el;

	// Unwieldy personal attention stuff
	// If it is long enough to be a nuisance to scroll through, put it down here.
	function whoring() {
		const arcology = V.arcologies[0];
		const arcologyInfo = new App.Utils.Arcology(arcology);

		hindranceMod = isHinderedDegree(V.PC, true);
		let sceneContinues = true;
		let desperation = false;
		let soldVirginity = false;
		let clients = random(2, 4);
		if (isPlayerFrigid()) {
			clients = 1;
		} else if (isPlayerLusting()) {
			clients *= 3;
		} else {
			clients += (Math.round(V.PC.energy / 20) - 1);
		}
		clients = Math.ceil(clients * hindranceMod);
		// Individual act income modifiers.
		let faceMod = .75;
		let vagMod = 1;
		let assMod = .9;
		let boobMod = .6;
		let dickMod = 1;
		// Final values per act
		let faceValue;
		let vagValue;
		let assValue;
		let boobValue;
		let dickValue;
		let handValue;
		// Half of these are for debugging
		let oralUse = 0;
		let vaginalUse = 0;
		let analUse = 0;
		let boobUse = 0;
		let dickUse = 0;
		let handUse = 0;

		let totalIncome = 0;
		let cervixPump = 0;

		if (!isPCCareerInCategory("escort")) {
			desperation = true;
		}

		income = 780 + ((V.PC.face + 10) * 2);
		if (V.PC.health.health < 0) {
			income -= V.PC.health.health * 3;
		}
		income -= V.PC.health.illness * 150;

		// An attractive player can charge more, while an unattractive one will have to offer less.
		if ((arcology.FSTransformationFetishist > 20 && !arcologyInfo.fsActive('FSSlimnessEnthusiast')) || arcology.FSAssetExpansionist > 20) {
			if (V.PC.boobs > 500) {
				income += V.PC.boobs / 10;
			} else if (V.PC.title === 0) {  // These all need to be appearance checks in 5.0.0.
				income -= V.PC.boobs;
			}
		} else if (arcology.FSSlimnessEnthusiast > 20) {
			if (V.PC.boobs > 500) {
				income += 500 - (V.PC.boobs / 10);
			} else if (V.PC.title === 0) { // 5.0.0
				income += V.PC.boobs;
			}
		} else {
			if (V.PC.boobs > 50000) {
				income += 2500;
			} else if (V.PC.boobs > 25000) {
				income += 1500;
			} else if (V.PC.boobs > 10000) {
				income += 1000;
			} else if (V.PC.boobs > 650) {
				income += V.PC.boobs / 10;
			}
		}
		if (arcology.FSTransformationFetishist > 20) {
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				if (V.PC.boobsImplant / V.PC.boobs >= 0.25) {
					if (V.PC.boobs > 500) {
						income += 25;
					} else {
						income += V.PC.boobsImplant;
					}
				}
			} else {
				if (V.PC.boobs >= 10000) {
					if (V.PC.boobsImplant / V.PC.boobs >= 0.75) {
						income += V.PC.boobsImplant / 10;
					}
				} else if (V.PC.boobs >= 1000) {
					if (V.PC.boobsImplant / V.PC.boobs >= 0.5) {
						income += V.PC.boobsImplant / 10;
					}
				} else if (V.PC.boobs >= 500) {
					if (V.PC.boobsImplant / V.PC.boobs >= 0.25) {
						income += V.PC.boobsImplant / 10;
					}
				} else if (V.PC.boobs >= 300) {
					if (V.PC.boobsImplant / V.PC.boobs >= 0.1) {
						income += V.PC.boobsImplant / 10;
					}
				}
			}
		}
		if ((V.PC.boobs >= 300 && V.PC.title === 0) || V.PC.boobs >= 550) { // 5.0.0
			if (V.PC.boobShape === BreastShape.DOWNWARD || V.PC.boobShape === BreastShape.SAGGY) {
				income -= 25;
			} else if (V.PC.boobShape === BreastShape.SPHERICAL) {
				if (arcologyInfo.fsActive('FSTransformationFetishist')) {
					income += arcology.FSTransformationFetishist * 5;
				} else if (arcologyInfo.fsActive('FSBodyPurist')) {
					income -= arcology.FSBodyPurist * 5;
				} else {
					income -= 100;
				}
			}
		}
		if ((arcology.FSTransformationFetishist > 20 && !arcologyInfo.fsActive('FSSlimnessEnthusiast')) || arcology.FSAssetExpansionist > 20) {
			if (V.PC.butt <= 2) {
				income -= 100;
			} else {
				income += V.PC.butt * 50;
			}
		} else if (arcology.FSSlimnessEnthusiast > 20) {
			if (V.PC.butt <= 3) {
				income += 10 * V.PC.butt;
			} else {
				income -= 10 * V.PC.butt;
			}
		} else {
			if (V.PC.butt <= 2) {
				income -= 25;
			} else if (V.PC.butt <= 8) {
				income += 5 * V.PC.butt;
			} else {
				income += 100;
			}
		}
		if (arcology.FSTransformationFetishist > 20) {
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				if (V.PC.buttImplant / V.PC.butt >= 0.25) {
					if (V.PC.butt >= 3) {
						income += 10;
					} else {
						income += V.PC.buttImplant * 20;
					}
				}
			} else {
				if (V.PC.buttImplant / V.PC.butt >= 0.5) {
					income += V.PC.buttImplant * 20;
				}
			}
		}
		if (arcology.FSAssetExpansionist > 20) {
			if (V.PC.dick > 6) {
				if ((arcologyInfo.fsActive('FSGenderFundamentalist') && V.PC.title === 1) || !arcologyInfo.fsActive('FSGenderFundamentalist')) { // 5.0.0
					income += 20 * V.PC.dick;
				}
			}
		} else if (arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (V.PC.title === 0 || V.PC.boobs >= 300 || V.PC.vagina >= 0) {
				income += 50 * V.PC.dick;
			}
		}
		if (arcology.FSAssetExpansionist > 20 && !arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (V.PC.balls > 10) {
				if ((arcologyInfo.fsActive('FSGenderFundamentalist') && V.PC.title === 1) || !arcologyInfo.fsActive('FSGenderFundamentalist')) { // 5.0.0
					income += 10 * V.PC.balls;
				}
			}
		} else if (arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (V.PC.balls > 2) {
				if (V.PC.title === 0 || V.PC.boobs >= 300 || V.PC.vagina >= 0) {
					income += 10 * V.PC.balls;
				}
			}
		}
		if (arcologyInfo.fsActive('FSPetiteAdmiration') || arcologyInfo.fsActive('FSStatuesqueGlorification')) {
			if (heightPass(V.PC)) {
				income += 200;
			} else if (arcologyInfo.fsActive('FSStatuesqueGlorification')) {
				income -= 200;
			}
		}
		if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
			if (arcology.FSPhysicalIdealistLaw === 1 && Math.abs(V.PC.weight) <= 30 && V.PC.health.condition >= 20 && V.PC.muscles >= 20 && V.PC.muscles <= 50) {
				income += 100;
			} else if (V.PC.muscles > 30) {
				income += V.PC.muscles;
			} else if (V.PC.muscles <= -5) {
				income += V.PC.muscles * 5;
			}
			if (arcology.FSPhysicalIdealistStrongFat === 1) {
				if (V.PC.weight > 10 && V.PC.weight <= 130) {
					income += 50;
				}
			}
		} else if (arcologyInfo.fsActive('FSHedonisticDecadence')) {
			if (arcology.FSHedonisticDecadenceStrongFat === 1) {
				income += (V.PC.muscles * (arcology.FSHedonisticDecadence / 200));
			}
		} else if (V.PC.muscles > 70) {
			income += 10;
		}
		if (arcology.FSHedonisticDecadence > 20) {
			if (V.PC.weight < -10) {
				income -= V.PC.weight * 3;
			} else if (V.PC.weight > 10) {
				income += V.PC.weight;
			}
		} else {
			if (V.PC.weight > 130) {
				income -= V.PC.weight;
			} else if (V.PC.weight > 30) {
				income -= V.PC.weight / 2;
			} else if (V.PC.weight < -95) {
				income += V.PC.weight;
			}
		}
		if (arcology.FSRepopulationFocus > 40) {
			if (V.PC.bellyPreg >= 100) {
				income += V.PC.bellyPreg / 10;
			} else {
				income -= 200;
			}
		} else if (arcology.FSRepopulationFocusPregPolicy === 1) {
			if (V.PC.preg > V.PC.pregData.normalBirth / 1.33) {
				/* limited huge boost for full term */
				income += 100;
			} else if (V.PC.bellyPreg >= 1500) {
				income += 20;
			}
		} else if (arcology.FSRestart > 40) { // Even if you don'不会因为怀孕而得到坏结果，他们仍然不't want to fuck a preggo.
			if (V.PC.bellyPreg >= 1500) {
				income -= 800;
			}
		}
		if (arcology.FSRepopulationFocusMilfPolicy === 1 || arcology.FSRepopulationFocus > 40) {
			if (V.PC.counter.birthsTotal >= 1000) {
				income += 30000;
			} else if (V.PC.counter.birthsTotal >= 100) {
				income += 5000;
			} else if (V.PC.counter.birthsTotal >= 10) {
				income += 1000;
			} else {
				income += V.PC.counter.birthsTotal * 10;
			}
		}
		if (arcology.FSGenderRadicalistLawFuta !== 0) {
			switch (arcology.FSGenderRadicalistLawFuta) {
				case 1:
					if (V.PC.dick > 0 && V.PC.vagina > -1) {
						income += 100;
					}
					break;
				case 2:
					if (canAchieveErection(V.PC) && V.PC.balls > 0 && V.PC.scrotum > 0) {
						income += (V.PC.dick * 10) - 10;
						income += (V.PC.balls * 10) - 10;
					}
					break;
				case 3:
					if (V.PC.hips >= 1) {
						income += V.PC.hips * 50;
					}
					if (V.PC.butt >= 5) {
						income += V.PC.butt * 10;
					}
					break;
				case 4:
					// lot of stuff here for 5.0.0
					if (V.PC.dick === 1) {
						income += 100;
					} else if (V.PC.dick === 2) {
						income += 50;
					}
					if (V.PC.balls <= 2) {
						income += 25;
					}
					break;
			}
		}
		if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
			if (genderLawPass(V.PC) === 1 && V.PC.title === 0) { // 5.0.0
				income += 50;
			}
		} else if (arcology.FSSlimnessEnthusiastLaw === 1) {
			if (slimLawPass(V.PC) === 1 && V.PC.title === 0) { // 5.0.0
				income += 100;
			}
		} else if (arcology.FSHedonisticDecadenceLaw2 === 1) {
			if (V.PC.boobs >= 2000 && V.PC.butt >= 5 && V.PC.weight > 95 && V.PC.title === 0) { // 5.0.0
				income += 50;
			}
		}
		if (arcology.FSIntellectualDependencyLawBeauty === 1) {
			if (bimboScore(V.PC) >= 6) {
				income += 200;
			}
		}
		if (V.PC.lactation > 0 && arcologyInfo.fsActive('FSPastoralist')) {
			income += Math.max(V.PC.lactationAdaptation * V.PC.lactation, 10);
			V.PC.lactationDuration = 2;
			V.PC.boobs -= V.PC.boobsMilk;
			V.PC.boobsMilk = 0;
		}
		if (V.PC.bellySag > 0) {
			if (V.PC.belly < 100) {
				income -= 25;
			}
		}

		if (V.PC.geneticQuirks.albinism === 2) {
			income *= 2;
		}
		if (V.PC.bellyPreg >= 500) {
			if (arcologyInfo.fsActive('FSRestart')) {
				income *= .5;
			} else if (arcologyInfo.fsActive('FSRepopulationFocus')) {
				income *= 1.1;
			} else if (arcology.FSRepopulationFocusPregPolicy === 1) {
				income *= .9;
			} else if (arcologyInfo.fsActive('FSGenderRadicalist') && V.PC.mpreg === 1) {
				income *= .9;
			} else if (!arcologyInfo.fsActive('FSGenderFundamentalist') && V.PC.title === 0) {  // 5.0.0
				income *= .8;
			} else {
				income *= .7;
			}
		}
		if (V.PC.bellyImplant >= 1500) {
			if (arcology.FSTransformationFetishist > 20) {
				income += 50;
			} else if (arcology.FSRepopulationFocus > 60) {
				income += 25;
			} else {
				if (V.PC.bellyImplant >= 750000) {
					income *= .2;
				} else if (V.PC.bellyImplant >= 450000) {
					income *= .5;
				} else if (V.PC.bellyImplant >= 300000) {
					income *= .7;
				} else if (V.PC.bellyImplant >= 100000) {
					income *= .8;
				} else if (V.PC.bellyImplant >= 50000) {
					income *= .85;
				} else {
					income *= .9;
				}
			}
		}
		if (desperation === true) {
			income *= .25;
		} else {
			income *= (V.rep / 2250);
		}
		income = Math.max(income, 25);

		// bonus to specific acts
		if (V.PC.lips > 95) {
			faceMod += .2;
		} else if (V.PC.lips > 70) {
			faceMod += .1;
		} else if (V.PC.lips > 40) {
			faceMod += .05;
		} else if (V.PC.lips <= 10) {
			faceMod -= .05;
		}
		if (V.PC.face >= -10) {
			switch (V.PC.faceShape) {
				case FaceShape.EXOTIC:
				case FaceShape.SENSUAL:
				case FaceShape.CUTE:
					faceMod += .05;
					break;
			}
		}
		faceValue = Math.trunc(income * faceMod);
		if (V.PC.boobs > 10000) {
			boobMod += .2;
		}
		if (V.PC.nipples === NippleShape.FUCKABLE) {
			boobMod += .2;
		}
		boobValue = Math.trunc(income * boobMod);
		if (V.PC.vagina > 3 && arcology.FSRepopulationFocus < 80) {
			vagMod -= V.PC.vagina * .05;
		}
		if (V.PC.vaginaLube === 0) {
			vagMod -= .1;
		}
		vagValue = Math.trunc(income * vagMod);
		if (V.PC.anus > 3) {
			if (arcology.FSGenderRadicalistLawFuta === 3) {
				assMod += .1;
			} else {
				assMod -= V.PC.anus * .05;
			}
		}
		if (arcology.FSSlimnessEnthusiastLaw !== 1) {
			if (V.PC.butt > 1) {
				assMod += V.PC.butt * 0.02;
			} else if (V.PC.butt < 1) {
				assMod -= .1;
			}
		} else if (V.PC.butt === 0) {
			assMod += .1;
		}
		assValue = Math.trunc(income * assMod);
		if (canPenetrate(V.PC)) {
			if (V.PC.dick > 3) {
				dickMod += V.PC.dick * .02;
			} else if (arcologyInfo.fsActive('FSGenderRadicalist') && (V.PC.title === 0 || V.PC.boobs >= 300 || V.PC.vagina >= 0)) { // 5.0.0
				dickMod += .1;
			} else if (V.PC.dick === 2) {
				dickMod -= .2;
			} else if (V.PC.dick === 1) {
				dickMod -= .5;
			}
		}
		dickValue = Math.trunc(income * dickMod);
		// consider specialty prosthetics here?
		handValue = Math.trunc(income * .5);

		// convert to usage weights
		faceMod = Math.floor(V.oralUseWeight * faceMod);
		if (V.PC.vagina >= 0) {
			vagMod = Math.floor((V.vaginalUseWeight * vagMod));
		} else {
			vagMod = 0;
		}
		assMod = Math.floor((V.analUseWeight * assMod));
		boobMod = Math.ceil((V.mammaryUseWeight * boobMod));
		if (V.PC.boobs > 10000) {
			boobMod += 3;
		} else if (V.PC.boobs <= 500) {
			boobMod -= 1;
		}
		if (V.PC.nipples === NippleShape.FUCKABLE) {
			boobMod *= 2;
		}
		if (canPenetrate(V.PC)) {
			dickMod = Math.floor(((V.penetrativeUseWeight + 3) * dickMod));
		} else {
			dickMod = 0;
		}

		let intro;
		if (desperation === false) {
			if (onBedRest(V.PC)) {
				intro = `本周邀请市民到顶层公寓讨论“生意”`;
			} else {
				intro = `本周专注于在 ${V.arcologies[0].name} 周围寻找“约会对象”`;
			}
		} else {
			intro = `花一周时间出卖身体，试图避免被奴役`;
		}
		if (V.PC.visualAge < V.minimumSlaveAge) {
			if (onBedRest(V.PC)) {
				r.push(`你 ${intro}，发现如果没人知道，他们会更愿意考虑未成年妓女。`);
			} else {
				if (!isPCCareerInCategory("escort")) {
					r.push(`你${intro}，但发现没有人愿意冒着名誉受损的风险去接一个未成年妓女。`);
					if (V.debtWarned > 0) {
						r.push(`你拼命保住自由的尝试失败了。你必须另寻出路，你一定得找到！`);
					}
				} else {
					r.push(`你前往自由城郊外一家阴暗的妓院卖身赚钱。那里的条件糟糕，报酬微薄，你还遭受了与身份不符的屈辱，所幸这些屈辱不会传出那栋楼。`);
					if (clients < 10) {
						clients *= 2;
						r.push(`你不像其他孩子那样高产，但这不过是<span class="cyan">一剂强效催情药</span>就能解决的问题。`);
						if (random(1, 100) < 60) {
							V.PC.addict = 4;
						}
					}
					totalIncome = clients * 400;
					let fuckCount;
					let fuckTarget;
					for (let pBi = 0; pBi < clients; pBi++) {
						fuckCount = random(1, 3);
						while (fuckCount > 0) {
							fuckTarget = random(1, 100);
							if ((V.PC.nipples === NippleShape.FUCKABLE || V.PC.boobs > 500) && fuckTarget > 90) {
								actX(V.PC, "mammary");
								boobUse++;
							} else if (V.PC.vagina >= 0 && fuckTarget > 40) {
								actX(V.PC, "vaginal");
								vaginalUse++;
							} else if (fuckTarget > 30) {
								actX(V.PC, "anal");
								analUse++;
							} else {
								actX(V.PC, "oral");
								oralUse++;
							}
							fuckCount--;
						}
					}
					let virginityTaken = false;
					if (V.PC.vagina === 0 || V.PC.anus === 0) {
						r.push(`<span class="virginity loss">你失去得比自尊更快的东西，就只有你的童贞了，</span>不过你对此早有预料。`);
						if (V.PC.vagina === 0) {
							V.PC.vagina++;
							actX(V.PC, "vaginal");
							vaginalUse++;
						}
						if (V.PC.anus === 0) {
							V.PC.anus++;
							actX(V.PC, "anal");
							analUse++;
						}
						virginityTaken = true;
					}
					if (canGetPregnant(V.PC)) {
						if (random(1, 100) > 95) {
							r.push(`一位主顾认定，像你这样漂亮的小${girlP}值得把这份美貌传给他们的女儿。在被强行过量使用生育药物并经历一连串内射之后，你的身体也许会同意。`);
							V.PC.forcedFertDrugs += 4;
							r.push(knockMeUp(V.PC, 70, 2, -5));
							if (V.PC.mpreg === 1) {
								actX(V.PC, "anal", 5);
								analUse += 5;
							} else {
								actX(V.PC, "vaginal", 5);
								vaginalUse += 5;
							}
						} else if (vaginalUse > 0 || (analUse > 0 && V.PC.mpreg === 1)) {
							r.push(knockMeUp(V.PC, 5, 2, -5));
						}
					}
					if (random(1, 100) > 75) {
						r.push(`一名顾客在性爱中<span class="health dec">对你有点粗暴</span>。你会恢复的，但这仍是一段不愉快的经历。`);
						healthDamage(V.PC, 10);
					}
					if (V.PC.cervixImplant === 1 || V.PC.cervixImplant === 3) {
						cervixPump += 20 * vaginalUse;
					}
					if (V.PC.cervixImplant === 2 || V.PC.cervixImplant === 3) {
						cervixPump += 20 * analUse;
					}
					if (cervixPump > 0) {
						r.push(`你结束这一周时拥有`);
						if (V.PC.cervixImplantTarget === "all") {
							r.push(`<span class="change positive">全身明显浮肿</span>`);
						} else if (V.PC.cervixImplantTarget === "TnA") {
							r.push(`<span class="change positive">更加突出的乳房和臀部</span>`);
						} else if (V.PC.cervixImplantTarget === "mombod") {
							r.push(`<span class="change positive">更具母性的体态</span>`);
						} else if (V.PC.cervixImplantTarget === "bottomHeavy") {
							r.push(`<span class="change positive">你的臀部和腹部有明显肿胀</span>`);
						} else if (V.PC.cervixImplantTarget === "boobsImplant") {
							r.push(`<span class="change positive">你的胸部有明显增重</span>`);
						} else if (V.PC.cervixImplantTarget === "buttImplant") {
							r.push(`<span class="change positive">你的臀部有明显扩张</span>`);
						} else {
							r.push(`<span class="change positive">你的腹部有明显膨胀</span>`);
						}
						r.push(`从所有灌入的精液中`);
						if (V.PC.cervixImplant === 1) {
							r.push(`你的阴户。`);
						} else if (V.PC.cervixImplant === 2) {
							r.push(`你的肛门。`);
						} else {
							r.push(`you.`);
						}
						cervixPumpFillsImplant(V.PC, cervixPump);
					}
					// To allow hole stretching, but not right after virginity was taken. I may have trapped myself with the 'or' condition on it.
					if (!virginityTaken && V.seeStretching === 1 && V.PC.newVag === 0) {
						if (V.PC.vagina < 3 && random(1, 100) > 109 + V.PC.vagina - vaginalUse) {
							r.push(`在经历了所有那些粗大的插入后，你那紧致的阴道已经开始 <span class="change negative">保留那些拉伸过它的阴茎的形状。</span>`);
							V.PC.vagina++;
						}
						if (V.PC.anus < 3 && random(1, 100) > 109 + V.PC.anus - analUse) {
							r.push(`你的肛门这周被狠狠操弄过，<span class="change negative">已经不再像以前那么紧了。</span>`);
							V.PC.anus++;
						}
					}
					if (random(1, 100) > 95 && canCatchIllness(V.PC)) {
						getIll(V.PC);
						r.push(`你所进行性交的不卫生的床比你想象的还要脏；<span class="health dec">你因接触它而生病了</span>。`);
					}
					r.push(`你的分成只有可怜的<span class="yellowgreen">${cashFormat(totalIncome)}。</span>`);
					cashX(totalIncome, "personalBusiness");
				}
				sceneContinues = false;
			}
		} else {
			if (onBedRest(V.PC)) {
				r.push(`你 ${intro}.`);
			} else {
				if (V.PC.bellyPreg >= 1500 && FutureSocieties.isActive('FSRestart') && V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE) {
					r.push(`你${intro}，赚到了 <span class="yellowgreen">${cashFormat(25)}，</span>勉强够支付那个让你怀上的嫖客要你去做的堕胎。炫耀你怀孕的身体<span class="red">激怒了你的市民，并严重损害了你的名声。</span>`);
					cashX(25, "personalBusiness");
					repX((V.rep * .5) - V.rep, "personalBusiness");
					if (V.eugenicsFullControl !== 1) {
						V.failedElite += 25;
					}
					V.enduringRep *= .5;
					sceneContinues = false;
				} else {
					r.push(`你 ${intro}.`);
				}
			}
		}
		if (sceneContinues) {
			let possibleActs = [];
			let selectedActs = [];
			let clientTotal = clients;
			// Add the guaranteed virgins
			if (V.PC.vagina === 0) {
				selectedActs.push({name: "vaginal"});
				clientTotal--;
			}
			if (V.PC.anus === 0) {
				selectedActs.push({name: "anal"});
				clientTotal--;
			}
			// Add other acts by weight
			possibleActs.push({name: "oral", weight: faceMod});
			possibleActs.push({name: "vaginal", weight: vagMod});
			possibleActs.push({name: "anal", weight: assMod});
			possibleActs.push({name: "mammary", weight: boobMod});
			possibleActs.push({name: "penetrative", weight: dickMod});
			possibleActs.push({name: "other", weight: 1});
			for (let i = 0; i < clientTotal; i++) {
				selectedActs.push(weightedRandom(possibleActs));
			}
			for (let j = 0; j < selectedActs.length; j++) {
				switch (selectedActs[j].name) {
					case "oral":
						seX(V.PC, "oral", "public", "penetrative");
						oralUse++;
						totalIncome += faceValue;
						break;
					case "vaginal":
						seX(V.PC, "vaginal", "public", "penetrative");
						if (V.PC.vagina === 0) {
							soldVirginity = true;
							V.PC.vagina++;
							totalIncome += vagValue * 2;
						}
						if (V.PC.cervixImplant === 1 || V.PC.cervixImplant === 3) {
							cervixPump += 20;
						}
						vaginalUse++;
						totalIncome += vagValue;
						break;
					case "anal":
						seX(V.PC, "anal", "public", "penetrative");
						if (V.PC.anus === 0) {
							soldVirginity = true;
							V.PC.anus++;
							totalIncome += assValue * 2;
						}
						if (V.PC.cervixImplant === 2 || V.PC.cervixImplant === 3) {
							cervixPump += 20;
						}
						analUse++;
						totalIncome += assValue;
						break;
					case "mammary":
						seX(V.PC, "mammary", "public", "penetrative");
						boobUse++;
						totalIncome += boobValue;
						break;
					case "penetrative":
						seX(V.PC, "penetrative", "public", "penetrative");
						dickUse++;
						totalIncome += dickValue;
						break;
					case "other":
						handUse++;
						totalIncome += handValue;
						break;
				}
			}
			if (desperation === false) {
				if (V.rep <= 2250) {
					r.push(`你几乎不为人知，这使你直接与其它自由妓女和廉价奴隶洞穴竞争。`);
				}
				if (V.PC.bellyPreg >= 500) {
					if (arcologyInfo.fsActive('FSRestart')) {
						r.push(`你的怀孕让大多数潜在客户望而却步，而那些愿意与怀孕的妓女发生关系的人也不愿为此支付太多。`);
					} else if (arcologyInfo.fsActive('FSRepopulationFocus')) {
						r.push(`尽管怀着身孕，你还是能向客户收取比预期更高的费用；你猜你那群迷恋怀孕的民众比以往更想要你因孕肚而圆润的身体。`);
					} else if (arcology.FSRepopulationFocusPregPolicy === 1) {
						r.push(`你能因${girlP}怀有身孕而向客户收取比预期略高的费用；但这并不太令人意外，毕竟怀孕现在正流行。`);
					} else if (arcologyInfo.fsActive('FSGenderRadicalist') && V.PC.mpreg === 1) {
						r.push(`你能就一个怀孕的${girlP}向客户收取比预期稍高的费用；你猜自己那些激进的生殖改造如今很能引起社会的兴趣。`);
					} else if (!arcologyInfo.fsActive('FSGenderFundamentalist') && V.PC.title === 0) {  // 5.0.0
						r.push(`客户愿意比平常多付一点钱来帮助供养一名孕妇，但你仍然不得不降价才能有人光顾。`);
					} else {
						r.push(`你的怀孕让潜在客户望而却步，所以你被迫降价以鼓励购买。`);
					}
				} else if (V.PC.bellyImplant >= 1500 && arcology.FSTransformationFetishist <= 20 && arcology.FSRepopulationFocus <= 60) {
					r.push(`你的假怀孕让潜在客户望而却步，因此你被迫降价以鼓励购买。`);
				} else if (canGetPregnant(V.PC) && (vaginalUse > 0 || (analUse > 0 && V.PC.mpreg === 1))) {
					if (FutureSocieties.isActive('FSRepopulationFocus') && random(1, 100) > 80) {
						r.push(`一位好色的客户提出，只要你吞下促孕药，就额外给你<span class="yellowgreen">${cashFormat(1000)}</span>。你本来就已经不采取避孕措施了，多怀一个孩子又能有什么坏处？`);
						cashX(1000, "personalBusiness");
						V.PC.forcedFertDrugs += 2;
					} else if (random(1, 100) > 90) {
						if (V.PC.skill.medicine >= 25) {
							r.push(`一名客户试图骗你服下伪装成派对药物的生育补充剂。你当然还是吃了，但确保他为这种殊荣<span class="yellowgreen">额外付了钱</span>。`);
							cashX(1000, "personalBusiness");
						} else {
							r.push(`一位客户给了你一些免费药丸，让性爱更有趣。他说得没错；它让无套性爱感觉棒极了。`);
						}
						V.PC.forcedFertDrugs += 2;
					}
					r.push(knockMeUp(V.PC, 20, 2, -5));
				}
				if (V.PC.geneticQuirks.albinism === 2) {
					r.push(`人们愿意为和像你这样的白化病患者发生关系支付更多，所以你顺从他们，把他们的账户里的额外 ¤ 都掏空。`);
				}
				if (soldVirginity) {
					r.push(`你知道自己会因此失去童贞，所以确保对任何想夺走它的人收取三倍价格。<span class="virginity loss">而他们确实夺走了。</span>`);
				}
				if (isPlayerFrigid()) {
					r.push(`你的表现有很大问题，只能接待一个客人就不得不退出。`);
				}
			}
			r.push(`你通过卖身总共赚了<span class="yellowgreen">${cashFormat(totalIncome)}</span>；`);
			if (desperation === true) {
				r.push(`你有一种挥之不去的感觉：社会想看着你沦为奴隶，这就是为什么你的努力只得到这么点回报。`);
				if (soldVirginity) {
					r.push(`你甚至<span class="virginity loss">把童贞给了一个不知感恩的客户</span>，却没有得到任何额外回报。`);
				}
				r.push(`因走投无路而被迫卖淫会<span class="red">彻底摧毁你的声誉。</span>即使你成功了，也得从头再来才能洗刷这份耻辱。`);
				repX((V.rep * .1) - V.rep, "personalBusiness");
				V.enduringRep = 0;
			} else if (V.rep <= 2250) {
				r.push(`这个总数会随着你成名而提高，但眼下你可以尽情玩乐而不必承担太多后果。`);
			} else {
				if (totalIncome <= 500 * clients * (V.rep / 2250)) {
					r.push(`以你的身份来说，这笔钱相当微薄，隐隐让人觉得你也许并不像自己想的那么有吸引力。`);
				} else if (totalIncome >= 1000 * clients * (V.rep / 2250)) {
					r.push(`社会一定觉得你很有吸引力，因为这番努力收获颇丰。`);
				} else {
					r.push(`这笔辛苦费还算不错。`);
				}
				// TODO: Add sexual openness policy stuff here
				r.push(`为了钱做这种淫秽之事<span class="red">会玷污你的名声。</span>`);
				repX((V.rep * .6) - V.rep, "personalBusiness");
				V.enduringRep *= .6;
			}
			cashX(totalIncome, "personalBusiness");
			if (cervixPump > 0) {
				if (V.PC.cervixImplantTarget === "all") {
					r.push(`经过这一切性事之后，你感觉稍微沉重了些，这是你<span class="change positive">身体膨胀</span>的副产品`);
				} else if (V.PC.cervixImplantTarget === "TnA") {
					r.push(`经过这么多性爱后，你开始发现穿衣变得困难，这是<span class="change positive">沙漏身材扩张</span>的副作用`);
				} else if (V.PC.cervixImplantTarget === "mombod") {
					r.push(`经历了这么多性行为后，你感觉前面略微变重了，这是你<span class="change positive">腹部和乳房膨胀的副产品。</span>`);
				} else if (V.PC.cervixImplantTarget === "bottomHeavy") {
					r.push(`经过这一番性事，你的下半身感觉更沉了一些，这是你的 <span class="change positive">屁股和肚子膨胀</span> 的副产品。`);
				} else if (V.PC.cervixImplantTarget === "boobsImplant") {
					r.push(`你的胸罩在经历了这么多性行为后感觉更紧了，这是你<span class="change positive">乳房膨胀的副产品</span>`);
				} else if (V.PC.cervixImplantTarget === "buttImplant") {
					r.push(`经过这么多性爱后，你开始发现穿衣变得困难，这是你的<span class="change positive">臀部扩张</span>的副作用`);
				} else {
					r.push(`在如此多的性爱之后，你感觉腰腹部位重了一点，这是<span class="change positive">腹部膨胀</span>的副产品。`);
				}
				r.push(`来自灌入体内的大量精液`);
				if (V.PC.cervixImplant === 1) {
					r.push(`你的阴户。`);
				} else if (V.PC.cervixImplant === 2) {
					r.push(`你的肛门。`);
				} else {
					r.push(`you.`);
				}
				cervixPumpFillsImplant(V.PC, cervixPump);
			}
			if (V.debugMode) {
				r.push(`口交：${oralUse} 次，${faceValue}。`);
				r.push(`阴道：${vaginalUse}次在${vagValue}处。`);
				r.push(`肛交：${analUse} 次在 ${assValue}。`);
				r.push(`乳交：${boobUse} 次，在 ${boobValue}。`);
				r.push(`插入：${dickUse} 次，${dickValue}。`);
				r.push(`其他：${handUse} 次，${handValue}。`);
				r.push(`总计：${clients} 名客户，为 ${totalIncome}。`);
			}
		}
	}

	function maid() {
		if (!isMovable(V.PC)) {
			r.push(`你竭尽全力更好地指挥奴隶们打扫顶层公寓，但因为你动弹不得，所以也起不了多大作用。`);
		} else if (isTrapped(V.PC)) {
			r.push(`你利用空闲时间确保${V.masterSuite === 0 ? "你的住处是" : `${App.Entity.facilities.masterSuite.nameCaps} is`} 一尘不染，因为你无法从里面够到足够远的地方去清理别墅里的其他东西。你设法将你的维护费用减少了大约 2%，这仍然算是一件好事。`);
		} else if (V.PC.energy > 95 || isHindered(V.PC)) {
			r.push(`你把空闲时间都花在顶层公寓里忙前忙后，打扫卫生，确保一切井然有序。`);
			if (V.PC.energy > 95 && isHindered(V.PC)) {
				r.push(`在你的身体障碍和失控的性欲之间，你居然还能完成这么多事，真是令人惊叹。你`);
			} else if (V.PC.energy > 95) {
				r.push(`你本可以完成更多事情，但你不断因性爱幽会而添乱。你`);
			} else if (onBedRest(V.PC)) {
				r.push(`你这么活跃对你不好，但你`);
			} else if (!canWalk(V.PC)) {
				r.push(`通行有时会很困难，到达某些地方也是如此，但你`);
			} else if (V.PC.physicalImpairment !== 0 || V.PC.muscles < -30) {
				r.push(`你很快就累了，不得不停下。你只`);
			} else if (V.PC.belly >= 60000 || V.PC.belly >= 60000 / (1 + Math.pow(Math.E, -0.4 * (V.PC.physicalAge - 14))) || V.PC.belly >= Math.max(10000, ((12500 / 19) * V.PC.height) - (1172500 / 19))) {
				r.push(`你的`);
				if (V.PC.preg > 0) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`总是挡在路上，所以你只能`);
			} else if (V.PC.boobs > 5000) {
				r.push(`你的胸部总是碍事，所以你只能`);
			} else if (V.PC.muscles > 95 && V.PC.height <= (Height.mean(V.PC) + 10)) {
				r.push(`你的精细运动技能不足，因此你必须放慢速度，以免不小心弄坏任何东西。你仍然`);
			} else if (V.PC.weight >= 130 || (V.PC.weight >= 95 + ((V.PC.physicalAge - 9) * 5)) || V.PC.balls >= 14 || V.PC.hips > 2 || V.PC.butt > 6) {
				r.push(`以你的体格活动有时会很不方便，而你只能`);
			} else {
				r.push(`四足动物的肢体并不是为这种事而生的，所以你只能`);
			}
			r.push(`成功将你的维护费用降低15%。`);
		} else {
			r.push(`你利用空闲时间在顶层公寓里忙活，打扫并确保一切井然有序。你成功将维护费用降低了25%。`);
			if (V.PC.belly >= 5000) {
				r.push(`你的`);
				if (V.PC.preg > 0) {
					r.push(`pregnancy`);
				} else {
					r.push(`大肚子`);
				}
				r.push(`会让大多数${girlP}慢下来，`);
				if (V.PC.counter.birthMaster > 0) {
					r.push(`但你已经习惯了和它一起工作。`);
				} else {
					r.push(`但你的主人确保你知道如何绕过它。`);
				}
			} else if (V.PC.counter.birthMaster > 0) {
				r.push(`没有大孕肚挡着，做这件事要容易得多。`);
			}
		}
	}

	function relax() {
		const MSL = App.Entity.facilities.masterSuite.employeesIDs().size;
		const fuckSlavesCount = haremLength();
		const fucktoy = fuckSlavesCount > 1 ? "one of your fucktoys" : "你的玩物";
		r.push(`你这一周没有任何计划、任何义务，也无忧无虑。`);
		if (S.Concubine) {
			const {his, him} = getPronouns(S.Concubine);
			r.push(`你刚刚`);
			if (S.Concubine.belly >= 1500) {
				r.push(`把头靠在 ${S.Concubine.slaveName} 圆润的腹部上`);
			} else if (S.Concubine.boobs > 2000) {
				if (V.PC.height <= S.Concubine.height * .66) {
					r.push(`坐到${S.Concubine.slaveName}的腿上，依偎在${his}的乳沟间，`);
				} else {
					r.push(`躺下，依偎在${S.Concubine.slaveName}的乳沟里，`);
				}
			} else if (S.Concubine.weight > 95) {
				r.push(`向后躺下，把头靠在${S.Concubine.slaveName}柔软的肚子上，`);
			} else if (hasAnyLegs(S.Concubine)) {
				r.push(`向后躺下，把头靠在${S.Concubine.slaveName}的${S.Concubine.weight > 95 ? "soft thighs" : "lap"}上，`);
			} else {
				r.push(`躺下，一只手臂搂着${S.Concubine.slaveName}`);
			}
			r.push(`并享受`);
			if (S.Concubine.fetish !== Fetish.MINDBROKEN && hasAnyArms(S.Concubine)) {
				if (V.PC.refreshmentType === 0) {
					r.push(`让${him}为你点燃${V.PC.refreshment}`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`让${him}用${V.PC.refreshment}为你续杯`);
				} else if (V.PC.refreshmentType === 2) {
					if (canEatFood(V.PC)) {
						r.push(`让${him}喂你${V.PC.refreshment}`);
					} else {
						r.push(`一起分享一杯${V.PC.refreshment}口味的奴隶食物`);
					}
				} else if (V.PC.refreshmentType === 3) {
					r.push(`让${him}为你把${V.PC.refreshment}排成几条线`);
				} else if (V.PC.refreshmentType === 4) {
					if (App.Data.Careers.Leader.nurse.includes(S.Concubine.career) || S.Concubine.skill.nurse >= Constant.MASTERED_XP) {
						r.push(`让 ${him} 给你注射 ${V.PC.refreshment}`);
					} else {
						r.push(`让${him}准备好血管以便注射${V.PC.refreshment}`);
					}
				} else if (V.PC.refreshmentType === 5) {
					r.push(`让${him}喂你${V.PC.refreshment}`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`把${him}片${V.PC.refreshment}叶子放在你舌头上`);
				}
			} else {
				if (V.PC.refreshmentType === 0) {
					r.push(`你最喜欢的${V.PC.refreshment}品牌`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`一瓶上好的${V.PC.refreshment}`);
				} else if (V.PC.refreshmentType === 2) {
					if (canEatFood(V.PC)) {
						r.push(`一盘刚做好的${V.PC.refreshment}`);
					} else {
						r.push(`一杯${V.PC.refreshment}口味的奴隶食物`);
					}
				} else if (V.PC.refreshmentType === 3) {
					r.push(`一盘摆放整齐的${V.PC.refreshment}`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`一剂${V.PC.refreshment}的注射`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`一把${V.PC.refreshment}`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`一片${V.PC.refreshment}`);
				}
			}
			if (V.PC.energy > 20 && (MSL > 0 || fuckSlavesCount > 0)) {
				r.push(`而 ${MSL > 0 ? "你的后宫" : `${fucktoy}`} 有助于缓解你下体中积聚的紧张感。`);
			} else {
				r.push(r.pop() + `.`);
			}
		} else if (MSL > 0) {
			r.push(`只是一把舒适的椅子，一个`);
			if (V.PC.refreshmentType === 0) {
				r.push(`多种 ${V.PC.refreshment} 品牌可选，`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`一瓶${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 2) {
				if (canEatFood(V.PC)) {
					r.push(`一盘新鲜的${V.PC.refreshment}，`);
				} else {
					r.push(`一杯${V.PC.refreshment}味的奴隶食物，`);
				}
			} else if (V.PC.refreshmentType === 3) {
				r.push(`${V.PC.refreshment}砖，`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`装有${V.PC.refreshment}的注射器，`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`一碗${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`一张${V.PC.refreshment}，`);
			}
			r.push(`以及你的后宫来满足你的每一个需求。`);
		} else {
			r.push(`只是一个舒适的椅子${(V.PC.energy > 20 && fuckSlavesCount > 0) ? ", a slave between your legs," : ""} 和一个`);
			if (V.PC.refreshmentType === 0) {
				r.push(`多种 ${V.PC.refreshment} 品牌可选`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`一瓶${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 2) {
				if (canEatFood(V.PC)) {
					r.push(`一盘新鲜的${V.PC.refreshment}`);
				} else {
					r.push(`一杯${V.PC.refreshment}味的奴隶食物`);
				}
			} else if (V.PC.refreshmentType === 3) {
				r.push(`${V.PC.refreshment}砖`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`装有${V.PC.refreshment}的注射器`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`一碗${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`一张${V.PC.refreshment}`);
			}
			r.push(`以帮助你放松。`);
		}
		improveCondition(V.PC, 10);
	}

	function smuggling() {
		const qualifiedFS = [];
		if (V.arcologies[0].FSDegradationistDecoration >= 80) {
			qualifiedFS.push("degradationist");
		}
		if (V.arcologies[0].FSPaternalistDecoration >= 80) {
			qualifiedFS.push("paternalist");
		}
		if (V.arcologies[0].FSHedonisticDecadenceDecoration >= 80) {
			qualifiedFS.push("hedonistic");
		}
		if (V.arcologies[0].FSSlaveProfessionalismLaw === 1) {
			qualifiedFS.push("professionalism");
		}
		if (V.arcologies[0].FSIntellectualDependencyLaw === 1) {
			qualifiedFS.push("dependency");
		}
		if (V.arcologies[0].FSPetiteAdmiration >= 80) {
			qualifiedFS.push("petite");
		}
		if (V.arcologies[0].FSStatuesqueGlorification >= 80) {
			qualifiedFS.push("statuesque");
		}
		if (V.arcologies[0].FSPastoralistDecoration >= 80 && V.arcologies[0].FSPastoralistLaw === 1) {
			qualifiedFS.push("pastoralist");
		}
		if (V.arcologies[0].FSSupremacistDecoration >= 80) {
			qualifiedFS.push("supremacist");
		}
		if (V.arcologies[0].FSBodyPuristDecoration >= 80) {
			qualifiedFS.push("身体纯粹主义者");
		}
		if (V.arcologies[0].FSRestartDecoration >= 80) {
			qualifiedFS.push("eugenics");
		}
		if (V.arcologies[0].FSRepopulationFocusDecoration >= 80) {
			qualifiedFS.push("repopulation");
		}
		if (V.arcologies[0].FSGenderFundamentalistDecoration >= 80) {
			qualifiedFS.push("fundamentalist");
		}
		if (V.arcologies[0].FSSubjugationistDecoration >= 80) {
			qualifiedFS.push("subjugationist");
		}
		if (V.arcologies[0].FSGenderRadicalistResearch === 1) {
			qualifiedFS.push("radicalist");
		}
		if (V.arcologies[0].FSTransformationFetishistResearch === 1) {
			qualifiedFS.push("transformation");
		}
		if (V.arcologies[0].FSYouthPreferentialistDecoration >= 80) {
			qualifiedFS.push("youth");
		}
		if (V.arcologies[0].FSMaturityPreferentialistDecoration >= 80) {
			qualifiedFS.push("maturity");
		}
		if (V.arcologies[0].FSSlimnessEnthusiastDecoration >= 80) {
			qualifiedFS.push("slimness");
		}
		if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
			qualifiedFS.push("expansionist");
		}
		if (V.arcologies[0].FSPhysicalIdealistDecoration >= 80) {
			qualifiedFS.push("idealist");
		}
		if (V.arcologies[0].FSChattelReligionistLaw === 1) {
			qualifiedFS.push("religion");
		}
		if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			qualifiedFS.push("罗马法");
		} else if (V.arcologies[0].FSRomanRevivalistDecoration >= 80) {
			qualifiedFS.push("roman");
		} else if (V.arcologies[0].FSEgyptianRevivalistDecoration >= 80) {
			qualifiedFS.push("egyptian");
		} else if (V.arcologies[0].FSAztecRevivalistLaw === 1) {
			qualifiedFS.push("阿兹特克法");
		} else if (V.arcologies[0].FSAztecRevivalistDecoration >= 80) {
			qualifiedFS.push("aztec");
		} else if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			qualifiedFS.push("帝国法");
		} else if (V.arcologies[0].FSNeoImperialistDecoration >= 80) {
			qualifiedFS.push("imperial");
		} else if (V.arcologies[0].FSArabianRevivalistLaw === 1) {
			qualifiedFS.push("阿拉伯法律");
		} else if (V.arcologies[0].FSArabianRevivalistDecoration >= 80) {
			qualifiedFS.push("arabian");
		} else if (V.arcologies[0].FSEdoRevivalistLaw === 1) {
			qualifiedFS.push("江户法律");
		} else if (V.arcologies[0].FSEdoRevivalistDecoration >= 80) {
			qualifiedFS.push("edo");
		} else if (V.arcologies[0].FSChineseRevivalistLaw === 1) {
			qualifiedFS.push("中国法律");
		} else if (V.arcologies[0].FSChineseRevivalistDecoration >= 80) {
			qualifiedFS.push("chinese");
		} else if (V.arcologies[0].FSAntebellumRevivalistLaw1 === 1) {
			qualifiedFS.push("南方法律");
		} else if (V.arcologies[0].FSAntebellumRevivalistDecoration >= 80) {
			qualifiedFS.push("southron");
		}
		let caught = 0;
		if (V.rep >= 18000) { /* prestigious */
			income = random(8500, 9000);
		} else if (V.rep >= 9000) { /* well known */
			income = random(4500, 5000);
		} else {
			income = random(1500, 2000);
		}
		income *= hindranceMod;
		income *= nymphoMod;
		switch (qualifiedFS.random()) {
			case "eugenics":
				income += random(2500, 4000);
				if (V.eugenicsFullControl !== 1) {
					r.push(`你正在走私`);
					if (V.PC.dick !== 0) {
						r.push(`your`);
					} else {
						r.push(`社会精英的之一`);
					}
					r.push(`精液让一些绝望的女孩得以怀孕。匿名真的很难做到，而且很容易查出你在做什么。即使你确实设法赚到了 <span class="yellowgreen">${cashFormat(income)}，</span> 社会精英也<span class="red">相当不满</span>你的行为。`);
					V.failedElite += 50;
					caught = 1;
				} else {
					r.push(`你正在走私`);
					if (V.PC.dick !== 0) {
						r.push(`your`);
					} else {
						r.push(`社会精英的之一`);
					}
					r.push(`精液让一些绝望的女孩得以怀孕。匿名真的很难做到，而且很容易查出你在做什么。即使你确实设法赚到了 <span class="yellowgreen">${cashFormat(income)}，</span> 社会精英也<span class="red">相当不满</span>你的行为，尽管他们知道现在对此几乎无能为力。`);
					caught = 1;
				}
				break;
			case "paternalist":
				income += random(1000, 1500);
				r.push(`你毫不费力地找到了几个低标准的奴隶贩子，但当你真正尝试做生意时，很快就被人认了出来。你只设法赚到了 <span class="yellowgreen">${cashFormat(income)}</span>，随后就被 ${onBedRest(V.PC) ? "disconnected" : "sent away"}。你生态建筑中的居民<span class="red">对你缺乏对奴隶权利的尊重</span>感到愤怒。`);
				caught = 1;
				break;
			case "supremacist":
				income += random(2000, 3000);
				r.push(`说到在你的生态建筑里走私，没有比 ${V.arcologies[0].FSSupremacistRace} 奴隶更好的目标了，而且对他们需求很高，这让你成为一个不错的 <span class="yellowgreen">${cashFormat(income)}。</span> 参与这种奴隶贸易意味着你可以控制谁被送走。不过你的人民并不这么看，<span class="red">你的声誉会受到重大打击。</span>`);
				caught = 1;
				break;
			case "degradationist":
				income += random(2000, 3000);
				r.push(`在空闲时间，你与几个低三下四的奴隶贩子勾结，设法买下偷来的奴隶，并将他们卖到各地以谋取暴利。即使有人认出了你，这种虐待奴隶的手段在这些人眼中也显得再正常不过，只有极少数人会对此发出微弱的抱怨。你的勾当让你 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "repopulation":
				income += random(1500, 2500);
				r.push(`你设法悄悄将远程手术室出租用于堕胎。如果堕胎请求不是为自己提出，你就会让他们蒙着眼睛或被药物弄晕过去，确保他们无法辨认出你的顶层公寓。你利用这种手段，赚取了 <span class="yellowgreen">${cashFormat(income)}.</span>。`);
				break;
			case "fundamentalist":
				income += random(1500, 2500);
				r.push(`你设法在自己的远程手术室里为一些有权势的人安排了几例变性手术和阉割手术，以迎合你生态建筑中的权力观念，同时也为那些想把别人变成女性、从而剥夺其全部权力的人提供服务。这让你<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "hedonistic":
				income += random(1500, 2500);
				r.push(`由于旧世界视为非法的大多数事情在你的生态建筑里都合法，“走私”相当常见，你很容易找到那些愿意出钱请你帮忙收拾竞争对手的家伙。他们往往饥渴难耐，渴望看到对方被剥得赤条条，被丢进污水池里泡得发胀，再被鱼群啃食殆尽。借此，你成功赚到了<span class="yellowgreen">${cashFormat(income)}.</span>`);
				break;
			case "pastoralist":
				income += random(1500, 2500);
				r.push(`你利用自己制定的法律，确保动物制品仍能进入你的生态建筑。但你也确保让它们尽可能令人作呕，好让人们宁愿转而选择奴隶生产的产品。这让你能赚取<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "Body Purist":
				income += random(1500, 2500);
				r.push(`在你的生态建筑里，人们被期望保持完全自然，但这并不意味着外面也适用同样的规则。通过购买奴隶、给他们植入植入物，并在任何人注意到之前迅速将他们卖掉，你成功获得了<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "subjugationist":
				income += random(1500, 2500);
				r.push(`你设法与一些专门贩卖 ${V.arcologies[0].FSSubjugationistRace} 奴隶的奴隶贩子合作，并付出一定代价将他们从生态建筑出口，带来了 <span class="yellowgreen">${cashFormat(income)}。</span> 考虑到大多数人并不关心奴隶的命运，他们只是对出口导致的短期价格上涨感到轻微恼火。`);
				break;
			case "radicalist":
				income += random(2500, 4000);
				r.push(`在你的摩天大楼中，肛门怀孕或许是被容忍的，但正因其违背自然法则，反而成为肮脏生意的温床；富裕的奴隶主和臭名昭著的奴隶贩子纷纷带着他们最柔弱、最顺从的男奴前来找你，恳求你将人工子宫植入他们那紧闭的肛门深处。这个迅速膨胀的黑市产业，让你 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "transformation":
				income += random(2500, 4000);
				r.push(`你的生态建筑以植入体闻名，通常光是预约诊所的植入手术名额就得花一大笔钱。你利用这一趋势，把你的远程手术和巨型植入体知识出租给奴隶贩子，从中抽取利润分成。这为你带来了 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "youth":
				income += random(1500, 2500);
				r.push(`在你的生态建筑里，青春比任何东西都重要，然而一些并不真正处于盛年的人既富有又有权势，足以让你把远程手术租给他们做年龄提升和全身改造变得相当值得，对他们和你都是如此。你从这些服务中获得<span class="yellowgreen">${cashFormat(income)}</span>的报酬。`);
				break;
			case "maturity":
				income += random(1500, 2500);
				r.push(`在你的生态建筑里，奴隶越老越好。这也意味着你的生态建筑大量经营治疗药和预防药，以及一些据称能延长寿命的违法药物。你设法运进了一些这类药物并以高价售出，使你<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "slimness":
				income += random(1500, 2500);
				r.push(`你的生态建筑对胖人相当不友好，因此他们愿意花大钱做手术和尝试所谓的“奇迹”疗法。当他们负担不起合法而有效的方法时，就只能转向其他药物。这些销售为你带来了<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "expansionist":
				income += random(2500, 4000);
				r.push(`你的生态建筑偏爱那些丰满挺拔、被药物控制得服服帖帖的奴隶，而你正好掌握着能让他们完美顺从的药剂。但你从不会贪多——只多出那么一点点，刚好不会引起任何可能在暗中监视你的人的注意，却又足够卖给那些住在你生态建筑之外的其他显赫奴隶主，他们为此付给你 <span class="yellowgreen">${cashFormat(income)}</span>。`);
				break;
			case "idealist":
				income += random(1500, 2500);
				r.push(`你们社会对健美肌肉奴隶的痴迷，催生了对类固醇和各种塑身药物的特殊兴趣。作为穹顶都市主人，你总能获得最强效的药物，但下层公民却并非如此；他们中有些人就是不愿花大价钱买这些药，于是便从黑市购买实验性药物。参与这些活动使你 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "professionalism":
				income += random(2500, 5500);
				r.push(`你的生态建筑对谁可以留在围墙之内有着极其严苛的法律，那些不符合规定的人往往陷入绝望，迫切地寻找漏洞；而你却能轻而易举地提供这样的机会。让<span class="yellowgreen">${cashFormat(income)}</span>落入你的口袋，再增添一名纳税的公民。这是一场双赢的交易，你不仅获得了利益，还让那可怜的灵魂在你的掌控之下颤抖。`);
				break;
			case "dependency":
				income += random(5500, 15000);
				r.push(`你的生态建筑对谁可以被申报为受抚养人并因此免征税有着极其严苛的法律规定。当然，总有人为了自己的私利，不惜铤而走险，甚至愿意塞给你一大笔信用点，只为了让你帮他们搞定这件事。虽然从长远来看，这或许会让你付出惨痛的代价，但眼下，你通过伪造文件，轻松赚到了<span class="yellowgreen">${cashFormat(income)}</span>。`);
				break;
			case "statuesque":
				income += random(1500, 3500);
				r.push(`你的穹顶建筑偏好高大的奴隶，但即便如此，偶尔也会出现一些不符合标准的例外。这类例外通常愿意出一笔丰厚的金额，只为悄悄地将一个矮小得令人羞耻的奴隶收入囊中。旁人只看到两只行李箱在两人之间交换，而你却带着<span class="yellowgreen">${cashFormat(income)}.</span>悄然离去，嘴角还带着一丝讥讽的笑意。`);
				break;
			case "petite":
				income += random(1500, 3000);
				r.push(`你的生态建筑更偏爱那些身高差异明显的伴侣。当他们无法如愿达成这个目标时，便会不择手段地去实现。几场秘密的整形手术和生长抑制剂的兜售，让你本周净赚<span class="yellowgreen">${cashFormat(income)}</span>。`);
				break;
			case "religion":
				income += random(2000, 3000);
				r.push(`最好的走私者知道如何利用法律来榨取利益，而你不仅是个非常优秀的走私者，你本身就是法律的化身。你放出消息，说某家公司做了极其亵渎的事，必须跪下祈祷、流干眼泪，用体液和金币来求得宽恕。公司的高层在听到他们那位虚伪的先知传来的消息后，惊恐万分，颤抖着跪倒在地，口中不断念诵着忏悔的词句，最终将 <span class="yellowgreen">${cashFormat(income)}</span> 毫无保留地交到你手中，连指甲缝里都沾满了悔恨的泪水。`);
				break;
			case "roman law":
				income += random(2000, 3000);
				r.push(`你的生态城中的每位公民都接受战争技艺训练，并理应在需要时保卫生态城。当然，这也意味着人们理应能够自卫。通过安排周围最优秀的战士，你设法让一些公民遭受了极其惨重的损失；事实上，惨重到他们被迫支付<span class="yellowgreen">${cashFormat(income)}</span>，好让你忘记他们给生态城带来的耻辱。那些被选中的倒霉蛋被拖到训练场，他们的身体被撕裂，鲜血浸透了地面，肌肉在残酷的殴打下撕裂，骨头在重击下断裂，他们被鞭打、被强奸、被折磨到奄奄一息，只为了让你记住他们曾经的失败与屈辱。`);
				break;
			case "roman":
				income += random(1500, 2500);
				r.push(`来自你生态建筑各地的奴隶主正涌向斗坑，急着展示他们最新的训练成果。其中一些人狡诈有余而经验不足，准备不惜一切代价让战斗朝有利于自己的方向发展。你确保抓住这种人，并且只有他们付钱给你，你才同意让他们耍花招。等到贿赂和投注结束时，你已经赚到了 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "egyptian":
				income += random(1500, 2500);
				r.push(`一个沉迷于乱伦的社会往往意味着人们不惜一切代价想要得到与自己奴隶有血缘关系的人。在走私行业里，这意味着被绑架的亲属屡见不鲜，而作为能够掌握绝大多数奴隶资料的生态穹顶所有者，你能够稍加操控这项交易，以换取<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "aztec law":
				income += random(2000, 3000);
				r.push(`继承家业的人有时懒得去学院上课，但同时又害怕违抗你会有什么后果。为解决这两个问题，你安排了一场假文凭交易，确保上面总有一个可辨认的小细节，以便他们到时被揭穿。你用沾满黏液的指尖在每张文凭上刻下独特的印记，让那些人不仅会被揭穿，还会在众人面前被羞辱。这使你成为了<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "aztec":
				income += random(1500, 2500);
				r.push(`你的生态建筑里有许多奴隶主，他们往往会对自己原打算牺牲掉、以满足其他重要市民嗜血欲望的奴隶迅速产生感情，这样的主人经常来找你，求你交换两个奴隶的外貌。你答应了，但不是免费的。手术之后，这让你<span class="yellowgreen">${cashFormat(income)}.</span>`);
				break;
			case "imperial law":
				income += random(2000, 3000);
				r.push(`帝国骑士们昼夜不停地在街道上巡视，而从你的男爵直接向上延伸至你本人的森严贵族等级制度，使你在法律条文和建筑规章上拥有极大的操控空间——当然，这些条文和规章也在不断被修改，永远地偏向你。那些维持你生态建筑的男爵和骑士们对此视而不见，甚至心甘情愿地让你将贸易收入直接塞进自己的口袋——毕竟，他们也会从你的成功中获得好处。通过巧妙地操纵贸易法规，你为自己赚得了 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "imperial":
				income += random(1500, 2500);
				r.push(`你的新帝国文化因其对高科技和旧世界文化的迷恋，促进了大量贸易。新时尚、新材料和新技术的不断涌入，为像你这样超级富有的富豪提供了最难得的机会之一：赚一笔干净钱的机会。通过在熙熙攘攘的市场中穿梭，亲手抚摸那些昂贵的布料、嗅着皮革的气味、感受金属的冰冷，你一边用身体吸引那些渴望财富的商人，一边在交易中剥削他们的欲望，你赚到了<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "arabian law":
				income += random(2000, 3000);
				r.push(`你有很多人害怕不融入你的社会会带来的后果；即使他们缴纳吉兹亚税，其他公民也不必接纳他们。因此，如果他们在某条暗巷遭到抢劫，人们不会愤怒，大概也不会有任何调查。在买通所有人的沉默之后，你口袋里仍剩下 <span class="yellowgreen">${cashFormat(income)}</span> 可以揣着。`);
				break;
			case "arabian":
				income += random(1500, 2500);
				r.push(`在你的生态建筑里，人们理应拥有大量奴隶作为私人后宫，做不到这一点会被视为极其不光彩。这为走私打开了机会，因为人们愿意不惜一切代价在与竞争对手的较量中占据优势。参与这门生意让你 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "edo law":
				income += random(2000, 3000);
				r.push(`你的生态建筑里禁止外来文化。你的市民不需要你内部供给之外的任何东西。但这并不能抑制他们的好奇心——他们总想探究外面的世界是什么样子。于是你允许一些异域新闻和几本书溜进来，不过在此之前你已确保它们会让你的市民反感，并加深他们对江户文化的热爱。这些销售为你带来了 <span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "edo":
				income += random(1500, 2500);
				r.push(`在与上流社会的重要会面中，准备大量奴隶供他人随意支配和虐待是明智之举。但有些奴隶主对自己的奴隶产生了深深的依恋，甚至沉迷于他们的呻吟与顺从，因此他们更愿意从匿名主人的库存中租用陌生奴隶，而不是使用自己的奴隶。这不仅能让他们的私密欲望得到满足，还能避免与自己心爱的奴隶产生情感纠葛。这是一个赚钱的好机会，正如你设法赚到的 <span class="yellowgreen">${cashFormat(income)}</span> 所示。`);
				break;
			case "chinese law":
				income += random(2000, 3000);
				({he, him} = getPronouns(S.HeadGirl));
				r.push(`这一次，你想到了一个好主意，还能顺便利用你的首席女孩。你当场编了个像样的理由，哄骗 ${him} 让 ${he} 认为暂时应该收受贿赂，最终 ${he} 从人们为了让 ${him} 睁一只眼闭一只眼而送来的贿赂中带回了 <span class="yellowgreen">${cashFormat(income)}</span>。`);
				break;
			case "chinese":
				income += random(1500, 2500);
				r.push(`身负人们所称的“天命”意味着你在社会中具有至关重要的意义，一些绝望的人愿意仅仅为了你朝他们的方向说句话或做个小手势而付钱，比如只是用目光扫过一个孩子或一个奴隶，甚至只是轻轻碰触他们的身体，认为这样就能确保上天对他们微笑。对于这些服务，你获得<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			case "southron law":
				income += random(2000, 3000);
				r.push(`自从在你的生态建筑社会中确立了奴隶主的地位以来，生态建筑中最显赫的奴隶主已成长为掌握可观财富和少许权势的重要人物。出于敬意，他们向你献上贡品：<span class="yellowgreen">${cashFormat(income)}</span>`);
				break;
			case "southron":
				income += random(1500, 2500);
				r.push(`自从步入战前时代以来，市民举办的舞会和庆典等正式活动的人气急剧上升。这些活动被用作提升社会地位的机会，通过炫耀奢靡无度的财富，展示那些被训练得服服帖帖、衣着华丽、皮肤被鞭打得泛红发亮的奴隶，以及邀请那些身份显赫、衣着奢华的宾客出席，来彰显自己的地位。作为生态建筑的所有者，您是最尊贵的宾客，经常收到鼓励您出席的“礼物”——那些礼物通常是被剥光衣服、四肢被铁链锁住、身体被涂抹得黏糊糊的奴隶，或是被塞满各种体液、鲜血、粪便的奢华礼盒。本周您收到了<span class="yellowgreen">${cashFormat(income)}。</span>`);
				break;
			default:
				income += random(500, 2000);
				r.push(`你利用旧日人脉在自己的拱顶城市里弄到一些机会并加以处理。你没赚到什么钱，只有<span class="yellowgreen">${cashFormat(income)}。</span>`);
		}
		/* reputation effects */
		if (V.rep >= 18000) { /* prestigious */
			r.push(`你的强大名声让你很容易找到赚不少钱的机会，但同时也让你难以匿名行事。`);
			if (caught || random(1, 100) >= 25) {
				r.push(`即使你试图保持谨慎，人们不知怎么还是能认出你，而<span class="red">关于你重操帮派旧业的谣言</span>正像野火一样在你的生态建筑中蔓延。`);
				repX((V.rep * .8) - V.rep, "personalBusiness");
				V.enduringRep *= .5;
			} else if (random(1, 100) >= 50) {
				r.push(`你尽可能低调，但仍有些人似乎对你的身份心存疑虑，而且在相当长一段时间里，你能听到有人低声议论<span class="red">说你可能在帮助拱顶城里那些见不得光的生意。</span>`);
				repX((V.rep * .9) - V.rep, "personalBusiness");
				V.enduringRep *= .75;
			} else {
				r.push(`你几乎骗过了所有人，凭借你的`);
				if (V.PC.actualAge >= 30) {
					r.push(`经验和`);
				}
				r.push(`狡猾，但仅仅走私者存在于你的生态建筑中这一事实，<span class="red">就会损害你的声誉。</span>`);
				repX((V.rep * .95) - V.rep, "personalBusiness");
				V.enduringRep *= .9;
			}
		} else if (V.rep >= 9000) { // well known
			r.push(`你的名声有助于你找到那些需要已证明谨慎之人的机会。但即便采取了预防措施，也无法保证你能保持匿名。`);
			if (caught || random(1, 100) >= 40) {
				r.push(`无论你如何努力，人们还是会注意到你的身份，而第二天，<span class="red">关于你生意往来的谣言</span>就已经在你的生态建筑里四处传播了。`);
				repX((V.rep * .9) - V.rep, "personalBusiness");
				V.enduringRep *= .65;
			} else if (random(1, 100) >= 50) {
				r.push(`你成功骗过了一些人，但并非所有人，很快人们就在<span class="red">讨论你是否在走私。</span>`);
				repX((V.rep * .95) - V.rep, "personalBusiness");
				V.enduringRep *= .9;
			} else {
				r.push(`你设法向除最狡猾的人之外的所有人隐藏了身份，所以真正 <span class="red">损害你声誉</span> 的唯一事情，就是人们总是把你和帮派联系在一起。`);
				repX((V.rep * .98) - V.rep, "personalBusiness");
			}
		} else { /* low reputation */
			if (!caught && random(1, 100) >= 90) {
				r.push(`你工作效率极高，从不浪费任何与人交谈的多余时间。你的高效甚至为你赢得了<span class="green">不少赞誉和暗地里的夸奖</span>，来自那些和你一样过着双重生活的人，他们在生意往来中暗中替你说话，确保你的好名声在暗处传得更远。`);
				repX((V.rep * 1.05) - V.rep, "personalBusiness");
			} else if (!caught && random(1, 100) >= 50) {
				if (onBedRest(V.PC)) {
					r.push(`你偶尔会从一些人那里听到几句担忧的评论，但大多数人并不关心你是谁，或者也许他们不知道，这样反而更好。不过你反常的习惯`);
				} else {
					r.push(`你在这里那里偶尔会招来一些好奇的目光，但大多数人并不关心你是谁，或者也许他们不知道，这样反而更好。不过你经常缺席`);
				}
				r.push(`已经<span class="red">引起注意</span>，并且一些毫无根据的谣言正在传播。`);
				repX((V.rep * .95) - V.rep, "personalBusiness");
				V.enduringRep *= .95;
			} else {
				if (onBedRest(V.PC)) {
					r.push(`你觉得有些人可能认出了你的举止习惯。`);
				} else {
					r.push(`你经过时，有些人会窃窃私语。`);
				}
				r.push(`他们似乎知道你是谁，而你也知道 <span class="red">几杯酒下肚后，他们就会口无遮拦，</span> 你却不能就这么当场让他们闭嘴。`);
				repX((V.rep * .9) - V.rep, "personalBusiness");
				V.enduringRep *= .8;
			}
		}
		if (nymphoMod < 1) {
			r.push(`你的性欲让你从工作中分心，削减了你的潜在利润；当新鲜色情内容触手可及时，很难集中注意力。`);
		}
		if (onBedRest(V.PC)) {
			r.push(`无法亲自行动限制了你可获得的机会数量，同时也增加了潜在问题从你眼皮底下溜过的可能性。`);
		} else if (hindranceMod <= .3) {
			r.push(`由于你行动如此困难，你最终只接下了平时会考虑的工作中的一小部分。这还没算上像你这样体格的人在公众中多么容易被认出来。`);
		} else if (hindranceMod <= .5) {
			r.push(`由于身体拖慢了你太多，你最终只接下了平时会考虑的工作中的一小部分。更糟的是，你的这些障碍正成为一种越来越独特的特征，可以被用来对付你。`);
		} else if (hindranceMod <= .7) {
			r.push(`由于行动不便，你很难到达各处，再加上身体障碍使你更容易被人认出，你不断错失机会。`);
		} else if (hindranceMod < 1) {
			r.push(`由于身体拖慢了你，你错过了几笔利润丰厚的交易。`);
		}
		income += Math.trunc(Math.min(3000 * Math.log(V.cash + 1), V.cash * 0.07));
		r.push(`本周，你的非法与合法生意往来合计为你赚取了<span class="yellowgreen">${cashFormat(income)}.</span>。`);
		cashX(income, "personalBusiness");
	}

	function business() {
		if (V.PC.belly >= 1500) { // Gender check in 5.0.0
			income = random(500, 1000);
		} else if (V.PC.visualAge <= 13) {
			income = random(500, 1250);
		} else {
			income = random(1000, 1500);
		}
		if (V.PC.skill.trading >= 100) {
			r.push(`你专注于生意，并利用你的 <span class="skill player">风险投资经验</span> 赚了不少钱：`);
			income += random(5000, 10000) + Math.trunc(Math.min(4000 * Math.log(V.cash), V.cash * 0.07));
		} else if (V.PC.career === "arcology owner") {
			r.push(`你专注于生意，并利用你的 <span class="skill player">自由城市经验</span> 赚了不少钱：`);
			income += random(5000, 10000) + Math.trunc(Math.min(4000 * Math.log(V.cash), V.cash * 0.07));
		} else {
			r.push(`这周你专注于生意并赚了一些钱：`);
			income += Math.trunc(Math.min(3500 * Math.log(V.cash), V.cash * 0.07));
		}
		income = Math.trunc(income * hindranceMod * nymphoMod);
		r.push(`<span class="yellowgreen">${cashFormat(income)}.</span>`);
		cashX(income, "personalBusiness");
		if (nymphoMod < 1) {
			r.push(`你的性欲让你工作分心，削减了你的利润；下流的念头和迷人的秘书对你毫无好处。`);
		}
		if (onBedRest(V.PC)) {
			r.push(`你被限制只能进行线上交易和视频通话，这限制了你本可追求的利润丰厚协议的数量。`);
		} else if (hindranceMod <= .3) {
			if (V.PC.skill.trading >= 100 || V.PC.career === "arcology owner") {
				r.push(`这真是丢人。你知道，要不是被自己的身体拖累，你本可以成功得多。`);
			} else {
				r.push(`由于你行动如此困难，你最终错过了所有你看中的赚钱机会。`);
			}
		} else if (hindranceMod <= .5) {
			r.push(`尽管你进行了一些利润丰厚的投资，但你的身体严重拖慢了你。你本应能做到更多。`);
		} else if (hindranceMod <= .7) {
			r.push(`由于行动不便难以到达各处，加上竞争对手抢先一步，你不断错失机会。`);
		} else if (hindranceMod < 1) {
			r.push(`由于身体拖慢了你，你错过了几笔利润丰厚的交易。`);
		}
		if (FutureSocieties.isActive('FSRomanRevivalist')) {
			r.push(`社会<span class="green">赞同</span>你对自身事务的密切关注；这提升了你作为一位`);
			if (V.PC.title === 1) {
				r.push(`体态圆润的罗马男人。`);
			} else {
				r.push(`负责的罗马女士。`);
			}
			FutureSocieties.Change("罗马复兴主义者", 2);
		}
	}

	function training() {
		if (V.PC.actualAge >= V.IsInPrimePC && V.PC.actualAge < V.IsPastPrimePC) {
			cal = Math.ceil(random(V.AgeTrainingLowerBoundPC, V.AgeTrainingUpperBoundPC) * V.AgeEffectOnTrainerEffectivenessPC);
			X = 1;
		}
		/*
		if V.PC.actualAge >= V.IsPastPrimePC {
			cal = Math.ceil(random(V.AgeTrainingLowerBoundPC,V.AgeTrainingUpperBoundPC)*V.AgeEffectOnTrainerEffectivenessPC);
			X = 0;
		}
		*/
		if (!onBedRest(V.PC, true)) {
			let oldSkill;
			switch (V.personalAttention.task) {
				case PersonalAttention.TRADE:
					oldSkill = V.PC.skill.trading;
					if (X === 1) {
						V.PC.skill.trading += cal;
					} else {
						V.PC.skill.trading -= cal;
					}
					if (oldSkill <= 10) {
						if (V.PC.skill.trading > 10) {
							r.push(`你现在拥有关于如何成为风险投资家的<span class="green">基础知识</span>。`);
						} else {
							r.push(`你已在风险投资的基础知识上取得进展。`);
						}
					} else if (oldSkill <= 30) {
						if (V.PC.skill.trading > 30) {
							r.push(`你现在作为风险投资家拥有了<span class="green">一些技能</span>。`);
						} else {
							r.push(`你在熟练掌握风险投资方面取得了进展。`);
						}
					} else if (oldSkill <= 60) {
						if (V.PC.skill.trading > 60) {
							r.push(`你现在是<span class="green">风险投资专家。</span>`);
						} else {
							r.push(`你在成为风险投资专家的道路上取得了进展。`);
						}
					} else {
						if (V.PC.skill.trading >= 100) {
							App.PersonalAttention.reset();
							V.PC.skill.trading = 100;
							r.push(`你现在是<span class="green">风险投资大师。</span>`);
						} else {
							r.push(`你在掌握风险投资方面取得了进展。`);
						}
					}

					break;
				case PersonalAttention.WAR:
					oldSkill = V.PC.skill.warfare;
					if (X === 1) {
						V.PC.skill.warfare += cal;
					} else {
						V.PC.skill.warfare -= cal;
					}
					if (oldSkill <= 10) {
						if (V.PC.skill.warfare > 10) {
							r.push(`你现在拥有关于如何成为雇佣兵的<span class="green">基础知识</span>。`);
						} else {
							r.push(`你已在雇佣兵工作的基础知识上取得进展。`);
						}
					} else if (oldSkill <= 30) {
						if (V.PC.skill.warfare > 30) {
							r.push(`你现在作为雇佣兵拥有<span class="green">一些技能</span>。`);
						} else {
							r.push(`你在熟练掌握佣兵工作方面取得了进展。`);
						}
					} else if (oldSkill <= 60) {
						if (V.PC.skill.warfare > 60) {
							r.push(`你现在是一名<span class="green">雇佣兵专家。</span>`);
						} else {
							r.push(`你在成为雇佣兵工作专家的道路上取得了进展。`);
						}
					} else {
						if (V.PC.skill.warfare >= 100) {
							App.PersonalAttention.reset();
							V.PC.skill.warfare = 100;
							r.push(`你现在是一名<span class="green">雇佣兵大师。</span>`);
						} else {
							r.push(`你在掌握雇佣兵工作方面取得了进展。`);
						}
					}

					break;
				case PersonalAttention.SLAVING:
					oldSkill = V.PC.skill.slaving;
					if (X === 1) {
						V.PC.skill.slaving += cal;
					} else {
						V.PC.skill.slaving -= cal;
					}
					if (oldSkill <= 10) {
						if (V.PC.skill.slaving > 10) {
							r.push(`你现在拥有关于如何成为奴隶贩子的<span class="green">基础知识</span>。`);
						} else {
							r.push(`你在掌握奴隶业基础知识方面取得了进展。`);
						}
					} else if (oldSkill <= 30) {
						if (V.PC.skill.slaving > 30) {
							r.push(`你现在作为奴隶贩子拥有<span class="green">一些技能</span>。`);
						} else {
							r.push(`你在成为熟练奴隶主方面取得了进展。`);
						}
					} else if (oldSkill <= 60) {
						if (V.PC.skill.slaving > 60) {
							r.push(`你现在是一名<span class="green">奴隶贩子专家。</span>`);
						} else {
							r.push(`你在成为奴隶业专家方面取得了进展。`);
						}
					} else {
						if (V.PC.skill.slaving >= 100) {
							App.PersonalAttention.reset();
							V.PC.skill.slaving = 100;
							r.push(`你现在是一名<span class="green">奴隶贩子大师。</span>`);
						} else {
							r.push(`你在掌握奴役技术方面取得了进展。`);
						}
					}

					break;
				case PersonalAttention.ENGINEERING:
					oldSkill = V.PC.skill.engineering;
					if (X === 1) {
						V.PC.skill.engineering += cal;
					} else {
						V.PC.skill.engineering -= cal;
					}
					if (oldSkill <= 10) {
						if (V.PC.skill.engineering > 10) {
							r.push(`你现在拥有关于如何成为生态建筑工程师的<span class="green">基础知识</span>。`);
						} else {
							r.push(`你已在生态建筑工程的基础知识上取得进展。`);
						}
					} else if (oldSkill <= 30) {
						if (V.PC.skill.engineering > 30) {
							r.push(`你现在作为生态建筑工程师拥有了<span class="green">一些技能</span>。`);
						} else {
							r.push(`你在熟练掌握生态建筑工程方面取得了进展。`);
						}
					} else if (oldSkill <= 60) {
						if (V.PC.skill.engineering > 60) {
							r.push(`你现在是<span class="green">生态城工程专家。</span>`);
						} else {
							r.push(`你在成为生态建筑工程专家的道路上取得了进展。`);
						}
					} else {
						if (V.PC.skill.engineering >= 100) {
							App.PersonalAttention.reset();
							V.PC.skill.engineering = 100;
							r.push(`你现在是<span class="green">生态城工程大师。</span>`);
						} else {
							r.push(`你在掌握生态建筑工程方面取得了进展。`);
						}
					}

					break;
				case PersonalAttention.MEDICINE:
					oldSkill = V.PC.skill.medicine;
					if (X === 1) {
						V.PC.skill.medicine += cal;
					} else {
						V.PC.skill.medicine -= cal;
					}
					if (oldSkill <= 10) {
						if (V.PC.skill.medicine > 10) {
							r.push(`你现在拥有关于如何成为奴隶外科医生的<span class="green">基础知识</span>。`);
						} else {
							r.push(`你已在奴隶手术的基础知识上取得进展。`);
						}
					} else if (oldSkill <= 30) {
						if (V.PC.skill.medicine > 30) {
							r.push(`你现在作为奴隶外科医生拥有了<span class="green">一些技能</span>。`);
						} else {
							r.push(`你在熟练掌握奴隶手术方面取得了进展。`);
						}
					} else if (oldSkill <= 60) {
						if (V.PC.skill.medicine > 60) {
							r.push(`你现在是<span class="green">奴隶外科专家。</span>`);
						} else {
							r.push(`你在成为奴隶手术专家的道路上取得了进展。`);
						}
					} else {
						if (V.PC.skill.medicine >= 100) {
							App.PersonalAttention.reset();
							V.PC.skill.medicine = 100;
							r.push(`你现在是<span class="green">奴隶外科大师。</span>`);
						} else {
							r.push(`你在掌握奴隶手术方面取得了进展。`);
						}
					}

					break;
				case PersonalAttention.HACKING:
					oldSkill = V.PC.skill.hacking;
					if (X === 1) {
						V.PC.skill.hacking += cal;
					} else {
						V.PC.skill.hacking -= cal;
					}
					if (oldSkill <= 10) {
						if (V.PC.skill.hacking > 10) {
							r.push(`你现在对如何入侵和操纵数据有了<span class="green">基础知识</span>。`);
						} else {
							r.push(`你在黑客技术和数据操纵的基础知识方面取得了进展。`);
						}
					} else if (oldSkill <= 30) {
						if (V.PC.skill.hacking > 30) {
							r.push(`你现在作为黑客拥有<span class="green">一些技能</span>。`);
						} else {
							r.push(`你已在黑客与数据操纵技能上取得进展。`);
						}
					} else if (oldSkill <= 60) {
						if (V.PC.skill.hacking > 60) {
							r.push(`你现在是一名<span class="green">黑客专家。</span>`);
						} else {
							r.push(`你在成为黑客技术和数据操纵专家方面取得了进展。`);
						}
					} else {
						if (V.PC.skill.hacking >= 100) {
							App.PersonalAttention.reset();
							V.PC.skill.hacking = 100;
							r.push(`你现在是一名<span class="green">黑客大师。</span>`);
						} else {
							r.push(`你在精通黑客技术与数据操控方面取得了进展。`);
						}
					}

					break;
			}
		}
	}
};
