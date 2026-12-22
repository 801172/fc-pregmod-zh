/**
 * @returns {[text: DocumentFragment, upkeep: number, profit: number]}
 */
App.Mods.SF.AAR = function() {
	const endWeekCall = App.Utils.isEndWeek() ? 1 : 0;
	const S = V.SF.Squad;
	const size = App.Mods.SF.upgrades.total();

	let profit = 0;
	let upkeep = 0;
	let income = 0;
	let incomeAdd = 0;
	const node = new DocumentFragment();
	let Multiplier = {
		action: 1,
		troop: 1,
		unit: 1,
		depravity: 1
	};
	let FNG = 10 + (V.SF.ArmySize / 10);
	let unitCap = 2500;
	let Trade = 0.025;
	let cost = {a: 10, b: 10};
	let N0 = 1 + (0.01 * (size / 6));
	let N1 = 1 + (0.01 * (size / 3));

	let SFD = V.SF.Depravity;
	V.SF.ArmySize = Math.clamp(V.SF.ArmySize, 0, unitCap);
	if (endWeekCall > 0) {
		if (V.SF.ArmySize < 100) {
			V.SF.ArmySize += Math.ceil(jsRandom(2, 5));
		} else {
			if (V.SF.Target === "recruit") {
				V.SF.ArmySize -= Math.ceil(jsRandom(1 * V.SF.ArmySize / 1000, 0));
			} else if (V.SF.Target === "raiding") {
				V.SF.ArmySize -= Math.ceil(jsRandom(1.15 * V.SF.ArmySize / 1000, -1.20 * V.SF.ArmySize / 1000));
			} else {
				V.SF.ArmySize -= Math.ceil(jsRandom(1.10 * V.SF.ArmySize / 1000, -1.15 * V.SF.ArmySize / 1000));
			}
		}
	}

	if (V.SF.ArmySize > 200) {
		Trade += 0.05 * (V.SF.ArmySize / 200);
		Multiplier.troop += V.SF.ArmySize / 200;
		upkeep += V.SF.ArmySize * 33 * 1/N0;
		if (V.secExpEnabled > 0 && endWeekCall > 0) {
			App.Mods.SecExp.authorityX((25 * (Math.ceil(V.SF.ArmySize / 200))) + size * 10);
		}
	}

	if (S.Firebase > 0) {
		FNG += S.Firebase;
		Trade += 0.5 * S.Firebase;
		Multiplier.unit += 7.5 * S.Firebase + 2 * Math.pow(S.Firebase, 2) * cost.a;
		incomeAdd += (5000 * S.Firebase)/ Math.max(S.Firebase - 1, 1);
		upkeep += (95 * 10 + S.Firebase) * cost.b;
	}
	if (S.Armoury > 0) {
		FNG += 2 * S.Armoury;
		Trade += 0.25 * S.Armoury;
		Multiplier.unit += 7.5 * S.Armoury + 2 * Math.pow(S.Armoury, 2) * cost.a;
		incomeAdd += (3000 * S.Armoury)/Math.max(S.Armoury - 1, 1);
		upkeep += (55 * S.Armoury) * cost.b;
	}
	if (S.Drugs > 0) {
		FNG += S.Drugs;
		Trade += 0.25 * S.Drugs;
		Multiplier.unit += 7.5 * S.Drugs + 2 * Math.pow(S.Drugs, 2) * cost.a;
		incomeAdd += (3000 * S.Drugs)/Math.max(S.Drugs - 1, 1);
		upkeep += (35 * S.Drugs) * cost.b;
	}
	if (S.Firebase >= 1) {
		if (S.AV > 0) {
			FNG += S.AV;
			Trade += 0.25 * S.AV;
			Multiplier.unit += 7.5 * S.AV + 2 * Math.pow(S.AV, 2) * cost.a;
			upkeep += (89 * S.AV) * cost.b;
		}
		if (S.TV > 0) {
			FNG += S.TV;
			Trade += 0.25 * S.TV;
			Multiplier.unit += 7.5 * S.TV + 2 * Math.pow(S.TV, 2) * cost.a;
			upkeep += (89 * S.TV) * cost.b;
		}
		if (S.PGT > 0) {
			FNG += S.PGT;
			Trade += 0.25 * S.PGT;
			Multiplier.unit += 15 * S.PGT + 3 * Math.pow(S.PGT, 2) * cost.a;
			upkeep += (100 * S.PGT) * cost.b;
		}
	}

	if (S.Firebase >= 2 && S.Drones > 0) {
		FNG += S.Drones;
		Trade += 0.5 * S.Drones;
		Multiplier.unit += 7.5 * S.Drones + 2 * Math.pow(S.Drones, 2) * cost.a;
		upkeep += (50 * S.Drones) * cost.b;
	}

	if (S.Firebase >= 4) {
		if (S.AA > 0) {
			FNG += S.AA;
			Trade += 0.25 * S.AA;
			Multiplier.unit += 7.5 * S.AA + 2 * Math.pow(S.AA, 2) * cost.a;
			upkeep += (100 * S.AA) * cost.b;
		}
		if (S.TA > 0) {
			FNG += S.TA;
			Trade += 0.25 * S.TA;
			Multiplier.unit += 7.5 * S.TA + 2 * Math.pow(S.TA, 2) * cost.a;
			upkeep += (100 * S.TA) * cost.b;
		}
		if (S.SpacePlane > 0) {
			FNG += S.SpacePlane;
			Trade += 0.25 * S.SpacePlane;
			Multiplier.unit += 7.5 * S.SpacePlane + 2 * Math.pow(S.SpacePlane, 2) * cost.a;
			upkeep += (100 * S.SpacePlane) * cost.b;
		}
		if (S.GunS > 0) {
			FNG += S.GunS;
			Trade += 0.25 * S.GunS;
			Multiplier.unit += 12 * S.GunS + 3 * Math.pow(S.GunS, 2) * cost.a;
			upkeep += (70 * S.GunS) * cost.b;
		}
		if (S.Satellite > 0 && S.SatLaunched > 0) {
			FNG += S.Satellite;
			Trade += 0.25 * S.Satellite;
			Multiplier.unit += 15 * S.Satellite + 5 * Math.pow(S.Satellite, 2) * cost.a;
			upkeep += (85 * S.Satellite) * cost.b;
		}
		if (S.GiantRobot > 0) {
			FNG += S.GiantRobot;
			Trade += 0.25 * S.GiantRobot;
			Multiplier.unit += 15 * S.GiantRobot + 5 * Math.pow(S.GiantRobot, 2) * cost.a;
			upkeep += (95 * S.GiantRobot) * cost.b;
		}
		if (S.MissileSilo > 0) {
			FNG += S.MissileSilo;
			Trade += 0.25 * S.MissileSilo;
			Multiplier.unit += 15 * S.MissileSilo + 5 * Math.pow(S.MissileSilo, 2) * cost.a;
			upkeep += (100 * S.MissileSilo) * cost.b;
		}
	}

	if (S.AircraftCarrier > 0) {
		FNG += S.AircraftCarrier;
		Trade += 0.25 * S.AircraftCarrier;
		Multiplier.unit += 9 * S.AircraftCarrier + 3 * Math.pow(S.AircraftCarrier, 2) * cost.a;
		upkeep += (80 * S.AircraftCarrier) * cost.b;
	}
	if (S.Sub > 0) {
		FNG += S.Sub;
		Trade += 0.25 * S.Sub;
		Multiplier.unit += 7.5 * S.Sub + 2 * Math.pow(S.Sub, 2) * cost.a;
		upkeep += (90 * S.Sub) * cost.b;
	}
	if (S.HAT > 0) {
		FNG += S.HAT;
		Trade += 0.25 * S.HAT;
		Multiplier.unit += 7.5 * S.HAT + 2 * Math.pow(S.HAT, 2) * cost.a;
		upkeep += (70 * S.HAT) * cost.b;
	}

	switch (V.SF.Colonel.Core) {
		case "kind":
			FNG += 10;
			Trade += 0.15;
			SFD -= 0.15;
			break;
		case "cruel":
			Trade -= 0.15;
			SFD += 0.15;
			break;
		case "brazen":
			FNG += 15;
			Multiplier.unit += 0.5;
			break;
		case "jaded":
			Trade -= 0.05;
			SFD += 0.05;
			break;
		case "shell shocked":
			Trade += 0.05;
			SFD -= 0.05;
			Multiplier.unit -= 0.5;
			break;
	}

	if (V.SF.Target === "raiding") {
		SFD += 0.05;
		Multiplier.action += 0.5;
	} else if (V.SF.Target === "secure") {
		SFD -= 0.05;
		Multiplier.action += 0.2;
	} else {
		SFD -= 0.1;
		Multiplier.action -= 0.5;
	}
	if (V.SF.ROE === "free") {
		Multiplier.action *= 0.8;
		SFD += 0.05;
		Trade += Trade * 0.95;
	} else if (V.SF.ROE === "hold") {
		Multiplier.action *= 1.1;
		SFD -= 0.05;
		Trade += Trade * 1.05;
	}
	if (V.SF.Regs === "none") {
		Multiplier.action *= 0.8;
		SFD += 0.05;
		Trade += Trade * 0.95;
	} else if (V.SF.Regs === "strict") {
		Multiplier.action *= 1.1;
		SFD -= 0.05;
		Trade += Trade * 1.05;
		Multiplier.depravity = 1 + SFD;
	}
	if (SFD > -2) {
		Trade *= 1 + SFD / 2;
	}

	if (V.SF.Target === "recruit") {
		FNG += FNG * 0.95;
	} else {
		FNG += FNG * 0.25;
	}
	FNG = Math.ceil(FNG / 2);

	if (endWeekCall > 0) {
		if (V.SF.Target === "secure") {
			repX((Math.ceil(V.rep * ((Trade / 100) * 0.95))), "specialForces");
			V.arcologies[0].prosperity = Math.ceil((V.arcologies[0].prosperity + (Trade / 10) * 0.95));
		} else {
			repX((Math.ceil(V.rep * (Trade / 100) * 0.25)), "specialForces");
			V.arcologies[0].prosperity = Math.ceil(V.arcologies[0].prosperity + (Trade / 10) * 0.25);
		}
	}

	income += (1 + Multiplier.troop / N0) * (1 + Multiplier.unit / N0) * (1 + Multiplier.action / N0) * (1 + Multiplier.depravity / N0);
	upkeep += 30000 + (25000 * 1 / N1);
	if (V.SF.Target === "raiding") {
		income *= 1.25;
	} else if (V.SF.Target === "secure") {
		income *= 1.05;
	} else { // When recruiting, upkeep is lowered, effect dependent on amount of soldiers. At max capacity, multiplier back to 1.
		upkeep *= 0.75 + (V.SF.ArmySize/10000);
	}

	if (V.economy.isBetween(33, 100)) {
		let multiplier = (1.75 * Math.sqrt(Math.trunc(100000/V.economy-1000)/10)) + (0.2 * (Math.trunc(100000/V.economy-1000)/10));
		income *= (1 + multiplier/100);
	} else if (V.economy <= 33) { // There comes a point where a worse global economy no longer benefits your Special Forces.
		let multiplier = (1.75 * Math.sqrt(Math.trunc(100000/33-1000)/10)) + (0.2 * (Math.trunc(100000/33-1000)/10));
		income *= (1 + multiplier/100);
	}
	income = Math.ceil(income + incomeAdd);
	upkeep = Math.ceil(upkeep);
	profit = income - upkeep;

	if (endWeekCall > 0) {
		V.SF.ArmySize += FNG;
		if (V.debugMode > 0) {
			App.UI.DOM.appendNewElement("div", node, `income:${cashFormat(income)}, upkeep:${cashFormat(upkeep)}, profit:${cashFormat(profit)}, troop:${(0.09+Multiplier.troop/N0).toFixed(2)}, unit:${(0.09+Multiplier.unit/N0).toFixed(2)}, action:${(0.09+Multiplier.action/N0).toFixed(2)}, depravity:${(0.09+Multiplier.depravity/N0).toFixed(2)}, N0: ${N0} N1: ${N1}`);
		}

		cashX(income, "specialForces");
		// We run this in economyJS.js now.
		// cashX(forceNeg(upkeep), "specialForces");
		V.SF.ArmySize = Math.clamp(V.SF.ArmySize, 0, unitCap);
		V.arcologies[0].prosperity = Math.clamp(V.arcologies[0].prosperity, 0, V.AProsperityCap);

		if (V.SF.UC.Assign === 1 && V.SF.UC.Lock < 1) {
			V.SF.UC.Assign = 0;
		}
		V.SF.Upgrade = 0;

		const capSF = capFirstChar(V.SF.Lower || "the Special Force");
		App.UI.DOM.appendNewElement("h3", node, `${capSF}（AO：${V.terrain}）运营报告：`);
		App.UI.DOM.appendNewElement("span", node, ` ${capSF}将${num(V.SF.ArmySize)}部队集中于`);

		if (V.SF.Target === "recruit") {
			App.UI.DOM.appendNewElement("span", node, ` 招募和训练更多人员。较小的队伍冒险外出，保护生态建筑的贸易路线并打击机会目标。`);
		} else if (V.SF.Target === "secure") {
			App.UI.DOM.appendNewElement("span", node, ` 确保生态建筑与周边地区之间的贸易路线安全。较小的队伍冒险出击，袭击机会目标并处理新招募的人员。`);
		} else {
			App.UI.DOM.appendNewElement("span", node, `定位并打击机会目标，缴获物资战利品和新奴隶。较小的队伍控制了生态建筑最重要的贸易路线，并处理了新招募的人员。`);
		}

		if (V.SF.UC.Assign > 0) {
			App.UI.DOM.appendNewElement("div", node, `部队中有 ${V.SF.UC.Assign < 2 ? 'small':'large'} 比例被指派为 ${V.SF.UC.Assign < 2 ? 'part':'full'} 时间的卧底警员。`);
		}

		App.UI.DOM.appendNewElement("span", node, " 这些活动总体上");
		App.UI.DOM.appendNewElement("span", node, " 改善了你方舟城市的繁荣度。", ["green"]);
		App.UI.DOM.appendNewElement("span", node, ` 在扣除个别士兵私自留下的战利品后，${V.SF.Lower} 所获得的货物为`);

		if (profit > 0) {
			App.UI.DOM.appendNewElement("span", node, " 足以支付开支，绰绰有余。", ["green"]);
			App.UI.DOM.appendNewElement("span", node, " 过剩物资与人力资产总计");
			App.UI.DOM.appendNewElement("span", node, ` ${cashFormat(profit)}`, ["yellowgreen"]);
			App.UI.DOM.appendNewElement("span", node, " （清算后）扣除费用后的款项已转入你的账户。");
			if (V.economy < 100) {
				App.UI.DOM.appendNewElement("span", node, "快速恶化的全球经济有一个好处，");
				App.UI.DOM.appendNewElement("span", node, ` 得以采用更具‘说服力’的手段，从而增加了利润。`, ["green"]);
			}
		} else {
			App.UI.DOM.appendNewElement("span", node, " 勉强够支付开销。", ["red"]);
			App.UI.DOM.appendNewElement("span", node, " 需要更多增长以确保盈利能力；");
			App.UI.DOM.appendNewElement("span", node, " 购买更多升级可能会有所帮助。", ["yellow"]);
			App.UI.DOM.appendNewElement("span", node, " 根据提供的估计，额外");
			App.UI.DOM.appendNewElement("span", node, ` ${cashFormat(Math.abs(profit))}`, ["yellowgreen"]);
			App.UI.DOM.appendNewElement("span", node, " 是足够掩护所必需的。");
		}
		const profitRatio = 100 * (profit - V.SF.lastWeeksProfit) / V.SF.lastWeeksProfit;
		App.UI.DOM.appendNewElement("span", node, ` This represents`);
		if (profit === V.SF.lastWeeksProfit) {
			App.UI.DOM.appendNewElement("span", node, ` no change`);
		} else if (Math.abs(profitRatio) < 0.01) {
			App.UI.DOM.appendNewElement("span", node, ` 统计学上不显著的变化`);
		} else if (profitRatio < 0) {
			App.UI.DOM.appendNewElement("span", node, ` 减少 ${profitRatio.toFixed(2)}%`, ["red"]);
		} else {
			App.UI.DOM.appendNewElement("span", node, ` 增加 +${profitRatio.toFixed(2)}%`, ["green"]);
		}
		App.UI.DOM.appendNewElement("span", node, ` 自上周${cashFormat(V.SF.lastWeeksProfit)}的利润以来。`);
		V.SF.lastWeeksProfit = profit;

		App.UI.DOM.appendNewElement("span", node, ` 本周招募了${FNG}名新兵，而你的声望已经`);
		App.UI.DOM.appendNewElement("span", node, " 因贸易安全的改善而增加。", ["green"]);

		App.Events.addParagraph(node, ["作为一支军事力量的领导者，上校在一周中的闲暇时间非常有限，只能下达命令或提供基本报告。"]);
		App.UI.DOM.appendNewElement("p", node, weeklyActions());
		App.UI.DOM.appendNewElement("div", node, weeklyOptions());

		if (V.SF.MercCon.CanAttend === 1) {
			V.SF.MercCon.Income = 0;
			V.SF.MercCon.Menials = 0;
			const tradeShowAttendees = 200;
			const menialGiftsPerAttendee = 5;
			const menialGifts = Math.ceil(jsRandom(1, ((tradeShowAttendees * menialGiftsPerAttendee) / 10)));
			const TSProfit = Math.ceil(500000 * (1 + (size / 1000)) * (1 + (V.arcologies[0].prosperity / 1000)) * App.Mods.SF.env());
			const NewMercs = jsRandom(1, (tradeShowAttendees / 10));

			V.SF.MercCon.Menials += menialGifts;
			V.SF.MercCon.TotalMenials += menialGifts;
			V.menials += menialGifts;
			V.SF.MercCon.History++;
			V.SF.MercCon.Income += TSProfit;
			V.SF.MercCon.Revenue += TSProfit;
			cashX(TSProfit, "specialForces");

			if (V.secExpEnabled > 0 && V.mercenaries > 0) {
				V.SF.MercCon.Mercs = 0;
				V.SecExp.units.mercs.free += NewMercs;
				V.SF.MercCon.TotalMercs += NewMercs;
				V.SF.MercCon.Mercs += NewMercs;
			}
			App.UI.DOM.appendNewElement("span", node, "TradeShow: ", ["bold"]);
			App.UI.DOM.appendNewElement("span", node, `在中场休息期间，上校设法向${tradeShowAttendees}参会者卖出了些通用图纸，其中一些人还决定额外送上几名干杂役的奴隶。`);
		}

		V.SF.MercCon.CanAttend = -1;
	}
	return [node, upkeep, profit];

	function weeklyOptions() {
		const choices = document.createElement("span");
		App.UI.DOM.appendNewElement("div", choices, `上校低头看着平板电脑上的清单。“我们有些事可以做来帮你，老板。`);
		App.UI.DOM.appendNewElement("div", choices, App.UI.DOM.link("Request cash",
			() => {
				weeklyGift(1);
				App.UI.DOM.replace(choices, "");
			}, [], "",
			"我们得到了一些不错的战利品，这让我们多赚了些可以上交的钱。"
		));

		if (V.rep < 20000) {
			App.UI.DOM.appendNewElement("div", choices, App.UI.DOM.link("military parade",
				() => {
					weeklyGift(2);
					App.UI.DOM.replace(choices, "");
				}, [], "",
				"如果你愿意，我们可以快速举行一场阅兵，让民众更加爱国。"
			));
		}

		if (V.arcologies[0].prosperity < V.AProsperityCap) {
			App.UI.DOM.appendNewElement("div", choices, App.UI.DOM.link("Request sabotage",
				() => {
					weeklyGift(3);
					App.UI.DOM.replace(choices, "");
				}, [], "",
				`或者我们可以对一些与${V.arcologies[0].name}中的企业相竞争的企业实施破坏。`
			));
		}

		return choices;

		/**
			* @param {number} input
			*/
		function weeklyGift(input) {
			let value;
			let EnvProsperity;
			const env = App.Mods.SF.env();
			const size = App.Mods.SF.upgrades.total();

			switch (input) {
				case 1: // Request cash
					cashX(Math.max(Math.ceil(25000 * (size/10) * env), 5000), "specialForcesCap");
					break;
				case 2: // Request military parade
					value = 50 * (Math.ceil(size * 0.03 * env));
					repX((Number(value) ? value : 500), "specialForces");
					break;
				case 3: // Request sabotage
					switch (env) {
						case 4: EnvProsperity = 3; break;
						case 3: EnvProsperity = 5; break;
						case 2: EnvProsperity = 7; break;
					}
					value = EnvProsperity + (Math.ceil(size/100 * env));
					if (V.arcologies[0].prosperity + value * 0.8 > V.AProsperityCap) {
						V.arcologies[0].prosperity = V.AProsperityCap;
					} else {
						V.arcologies[0].prosperity += Math.ceil(value * 0.8);
					}
			}
		}
	}

	function weeklyActions() {
		const colonelTalkTensionRuction = V.SF.FS.Tension !== -1 ? 5 : 0;
		const choices = document.createElement("span");

		if (V.SF.Colonel.Status >= 25) {
			App.UI.DOM.appendNewElement("div", choices, App.UI.DOM.link("与上校在地表散步",
				() => {
					V.SF.Colonel.Status += 2;
					V.SF.FS.Tension -= colonelTalkTensionRuction;
					const Env = {};
					const text = document.createElement("span");
					switch (App.Mods.SF.env()) {
						case 4:
							Env.cash2 = 450;
							Env.cash3 = 200;
							Env.cash4 = 100;
							break;
						case 3:
							Env.cash2 = 500;
							Env.cash3 = 250;
							Env.cash4 = 150;
							break;
						case 2:
							Env.cash2 = 550;
							Env.cash3 = 300;
							Env.cash4 = 200;
					}
					let r = [];
					r.push("你问上校是否愿意到地表活动活动腿脚。没费多少口舌，她就同意了。");
					if (V.PC.skill.warfare >= 100 && V.PC.career === "mercenary") {
						r.push(`你对暗杀行动的精通以及在PMC的过往经验让上校确信，你们${S.Bodyguard ?`, ${S.Bodyguard.slaveName},` : ``} 和她一起，绕着弧形建筑走一圈应该不会有太大的威胁。`);
						r.push(`能够直接见到生态城所有者并与之互动，既维持了“你与他们并无不同”的错误认知，也让他们更有机会试图博取你的青睐。`);
						repX(10, "specialForces");
						cashX(Env.cash2, "specialForces");
					} else if (V.PC.skill.warfare >= 100) {
						r.push(`你对暗杀行动的精通令上校确信，你只需要两名士兵 ${S.Bodyguard ?`plus ${S.Bodyguard.slaveName}` : ``} 以便在生态建筑周围安全行走。`);
						r.push(`能够直接见到生态城所有者并与之互动，既维持了“你与他们并无不同”的错误认知，也让他们更有机会试图博取你的青睐。`);
						repX(5, "specialForces");
						cashX(Env.cash3, "specialForces");
					} else if (V.PC.skill.warfare >= 60) {
						r.push(`凭借一些战争专长，上校认为 ${S.Bodyguard ? `with ${S.Bodyguard.slaveName}` : ``} 你只需要一队武装士兵，就可以在弧形建筑里散步。`);
					} else if (V.PC.skill.warfare >= 30) {
						r.push(`由于你在战事方面有些技能，上校相信${S.Bodyguard ?`in addition to ${S.Bodyguard.slaveName}` : ``} 你只需要两队完整的武装士兵，就可以绕着弧形建筑走一圈。`);
					} else if (V.PC.skill.warfare >= 10) {
						r.push(`你在战争方面微不足道的技能让上校相信 ${S.Bodyguard ?`in addition to ${S.Bodyguard.slaveName},` : ``} 你只需要两个满编武装士兵小队和一辆装甲车护送，就能在摩天大楼中简单地散步。`);
					} else {
						r.push(`你完全缺乏战斗技巧，这让上校确信${S.Bodyguard ? `in addition to ${S.Bodyguard.slaveName},` : ``} 你只需要两个满编武装士兵小队、一辆装甲车护送和一名狙击手监视，就能在摩天大楼中简单地散步。`);
					}
					App.UI.DOM.appendNewElement("div", text, r.join(" "));

					r = [];
					r.push("当你在生态建筑中穿行时，你在一处停下");
					if (FutureSocieties.isActive('FSPaternalist')) {
						r.push(`家长主义商店，${V.SF.Colonel.Core === "cruel" ? "earning a sneer from The Colonel" : "帮助上校挑选一些奢华且放松的奴隶待遇"}。`);
					} else if (FutureSocieties.isActive('FSPastoralist')) {
						r.push(`牧民商店，帮助上校挑选一个更舒适的吸乳器。`);
					} else {
						r.push(`引起了上校注意的商店。`);
					}
					if (V.PC.skill.slaving >= 100 && V.PC.career === "slaver") {
						r.push(`你在奴隶贸易方面的精通与丰富经历使你能极大地帮助上校。店主对你的奴隶制度理解之深印象深刻，便向你请教了一些建议。离开前，你成功传授了几条诀窍，帮助这家店应对未来的顾客。`);
						if (V.arcologies[0].prosperity < V.AProsperityCap) {
							V.arcologies[0].prosperity += 2;
						}
					} else if (V.PC.skill.slaving >= 100) {
						r.push(`你对奴隶经营的精通让你能极大地帮助上校。店主对你的奴隶制理解印象深刻，以至于向你请教了一些建议。离开前，你设法传授了几条诀窍，帮助这家店应对未来的顾客。`);
						if (V.arcologies[0].prosperity < V.AProsperityCap) {
							V.arcologies[0].prosperity++;
						}
					} else if (V.PC.skill.slaving >= 60) {
						r.push(`你在奴隶制方面的专业知识让你能够帮助上校决定为她的主要奴隶购买什么。`);
					} else if (V.PC.skill.slaving >= 30) {
						r.push(`你在奴隶管理方面尚算中等的技艺，让你在帮上校决定为其主奴购买什么时能派上些用场。`);
					} else if (V.PC.skill.slaving >= 10) {
						r.push(`你的奴隶制基础技能水平根本无法让你帮上上校任何忙。`);
					} else if (V.PC.skill.slaving < 10) {
						r.push(`你对奴隶经营完全一窍不通（这对拱顶城所有者来说非常不寻常，也非常令人担忧），这意味着你几乎帮不上忙，甚至还会碍事。店主注意到了你的彻底无能，而你刚一离开，流言蜚语就开始传播，甚至有人开始议论你是否根本就不是个合格的主人，甚至有人怀疑你是否根本就不是个真正的男人。`);
						repX(-20, "PCactions");
					}
					App.UI.DOM.appendNewElement("div", text, r.join(" "));

					r = [];
					r.push(`很快，随行人员返回了${V.SF.Lower}的总部。`);
					if (random(1, 100) > 50) {
						r.push(`沿途你看到一个受重伤的无家可归市民在乞求帮助。`);
						if (V.PC.skill.medicine >= 100 && V.PC.career === "medicine") {
							r.push(`你的外科手术专长确保这位市民得到一生中最好的照料。他们感激不已，非常乐意设法补偿你的时间。关于这位友善且受过医学训练的生态建筑主人抽时间治愈一名市民的消息迅速传开，也让其他市民更有信心。`);
							repX(10, "specialForces");
							cashX(Env.cash4, "specialForces");
						} else if (V.PC.skill.medicine >= 100) {
							r.push(`你的外科专长确保这位公民得到了其一生中最好的治疗。很快，关于这位好心的生态建筑所有者抽时间治愈一名公民的消息就传开了。`);
							repX(5, "specialForces");
						} else if (V.PC.skill.medicine >= 60) {
							r.push(`你的外科手术熟练度让你能妥善缝合他们的伤口，将对患者的创伤降到最低。`);
						} else if (V.PC.skill.medicine >= 30) {
							r.push(`你中等的医术足以缝合这名市民的伤口，但多半会留下疤痕。`);
						} else if (V.PC.skill.medicine >= 10) {
							r.push(`你的基础外科医术只足以在医疗援助到来前稳定该公民的伤势。`);
						} else {
							r.push(`你完全缺乏外科手术技能，反复的医疗失误导致这名公民死亡。`);
							V.arcologies[0].prosperity -= 0.25;
						}
					}
					App.UI.DOM.appendNewElement("div", text, r.join(" "));

					App.UI.DOM.replace(choices, text);
				}
			));
		}

		App.UI.DOM.appendNewElement("div", choices, App.UI.DOM.link(`在${V.SF.Lower}的总部交谈`,
			() => {
				const option = document.createElement("span");
				App.UI.DOM.appendNewElement("div", option, "你想在总部怎么处理上校？");

				App.UI.DOM.appendNewElement("div", option, App.UI.DOM.link("Talk",
					() => {
						V.SF.Colonel.Status += 3;
						V.SF.FS.Tension -= colonelTalkTensionRuction;
						switch (random(1, 6)) {
							case 1:
								IncreasePCSkills(['medicine', 'trading', 'slaving'], 1);
								break;
							case 2:
								IncreasePCSkills(['trading', 'slaving', 'engineering'], 1);
								break;
							case 3:
								IncreasePCSkills(['slaving', 'engineering', 'hacking'], 1);
								break;
							case 4:
								IncreasePCSkills(['engineering', 'hacking', 'warfare'], 1);
								break;
							case 5:
								IncreasePCSkills(['hacking', 'warfare', 'medicine'], 1);
								break;
							case 6:
								IncreasePCSkills(['warfare', 'medicine', 'trading'], 1);
						}
						App.UI.DOM.replace(option, `你和上校一边享用一些${V.PC.refreshment}，一边交谈，她最后谈起了自己的过去。你对她的了解又多了一点。`);
					}
				));

				App.UI.DOM.appendNewElement("div", option, App.UI.DOM.link("Learn",
					() => {
						V.SF.Colonel.Status++;
						V.SF.FS.Tension -= colonelTalkTensionRuction;
						let r = [`“当然，老板，我可以从这一切里歇一会儿，”她笑着说。上校讲起了一个故事，关于有一次她`];
						switch (random(1, 6)) {
							case 1:
								r.push(`用战地医术救了另一名雇佣兵的命，并在此过程中教你一些医疗操作。`);
								IncreasePCSkills('medicine', 5);
								break;
							case 2:
								r.push(`和一位吝啬的军需官讨价还价购置必要装备，教你如何从商人那里得到你想要的东西。`);
								IncreasePCSkills('trading', 5);
								break;
							case 3:
								r.push(`在一次突袭中发现了一大批人类奴口，并不得不在之后脱手前先管理他们，这教会了你如何更好地照料自己的奴隶。`);
								IncreasePCSkills('slaving', 5);
								break;
							case 4:
								r.push(`她曾负责重建一座她夺取的堡垒，并教你如何更好地管理弧顶都市中的建设。`);
								IncreasePCSkills('engineering', 5);
								break;
							case 5:
								r.push(`被迫黑出一条路摆脱陷阱，教会了你如何更好地突破数字安全。`);
								IncreasePCSkills('hacking', 5);
								break;
							case 6:
								r.push(`只凭一支小队击退了一整个营，教会你如何在战斗中战术思考。`);
								IncreasePCSkills('warfare', 5);
						}
						App.UI.DOM.replace(option, r.join(" "));
					}
				));

				if (V.SF.Colonel.Status >= 45) {
					App.UI.DOM.appendNewElement("div", option, App.UI.DOM.link("Have some fun",
						() => {
							V.SF.Colonel.Status += 3;
							V.SF.FS.Tension -= colonelTalkTensionRuction;

							const choice = document.createElement("span");
							App.UI.DOM.appendNewElement("div", choice, "这个乐子应该在哪里进行？");

							App.UI.DOM.appendNewElement("div", choice, App.UI.DOM.link("In private",
								() => {
									App.UI.DOM.replace(choice, sexOptions());
								}
							));

							App.UI.DOM.appendNewElement("div", choice, App.UI.DOM.link("On The Colonel's throne",
								() => {
									App.UI.DOM.replace(choice, sexOptions());
								}
							));

							App.UI.DOM.replace(option, choice);
						}
					));
				}

				function sexOptions() {
					const options = document.createElement("span");
					App.UI.DOM.appendNewElement("div", options, "你想针对哪个孔洞？");
					App.UI.DOM.appendNewElement("div", options, App.UI.DOM.link("Pussy",
						() => {
							App.UI.DOM.replace(options, ColonelSexDec());
						}
					));

					App.UI.DOM.appendNewElement("div", options, App.UI.DOM.link("Ass",
						() => {
							App.UI.DOM.replace(options, ColonelSexDec());
						}
					));

					App.UI.DOM.appendNewElement("div", options, App.UI.DOM.link("Both pussy and ass",
						() => {
							App.UI.DOM.replace(options, ColonelSexDec());
						}
					));

					App.UI.DOM.appendNewElement("div", options, App.UI.DOM.link("Mouth",
						() => {
							App.UI.DOM.replace(options, ColonelSexDec());
						}
					));

					App.UI.DOM.appendNewElement("div", options, App.UI.DOM.link("All three holes",
						() => {
							App.UI.DOM.replace(options, ColonelSexDec());
						}
					));
					return options;
				}

				App.UI.DOM.replace(choices, option);
			}
		));

		return choices;
	}

	function ColonelSexDec() {
		const description = document.createElement("span");
		switch (V.SF.Colonel.Core) {
			case "shell shocked":
				App.UI.DOM.appendNewElement("div", description, "整个过程中，很明显上校正在重温一场可怕的事件。");
				App.UI.DOM.appendNewElement("div", description, App.UI.DOM.link("试着把她带回来",
					() => {
						App.UI.DOM.replace(description, "你尝试让她回到当下。");
					}
				));
				App.UI.DOM.appendNewElement("div", description, App.UI.DOM.link("Leave her be",
					() => {
						App.UI.DOM.replace(description, "也许她独自面对自己的心魔会更好。");
					}
				));
				break;
			default:
				App.UI.DOM.appendNewElement("div", description, "此处插入性爱音效。");
		}
		return description;
	}
};
