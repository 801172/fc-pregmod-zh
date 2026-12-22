/**
 * @param {FC.SlaveState} slave
 * @param {function():void} refresh
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.physicalRegimen = function(slave, refresh) {
	const {
		he,
		him,
		his,
		himself,
		He,
		His
	} = getPronouns(slave);
	const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

	const el = new DocumentFragment();

	el.append(
		drugs(),
		curatives(),
		aphrodisiacs(),
		fertility(),
		incubator(),
		nursery(),
		breederEligibility(),
		bloating(),
		hormones(),
		diet(),
		dietBase(),
		snacks()
	);

	return el;

	function drugs() {
		let el = document.createElement('div');

		let title = document.createElement('div');
		title.textContent = `药物：`;
		if (facilityControlledAspects.has(FacilityControlledAspect.DRUGS)) {
			App.UI.DOM.appendNewElement("div", title, ` ${His}的药物疗程由${his}分配管理。`, ["note", "indent"]);
			el.append(title);
			return el;
		}

		const drugLevelOptions = [];
		const lips = [];
		const breasts = [];
		const nipples = [];
		const butt = [];
		const clit = [];
		const dick = [];
		const balls = [];
		const fertility = [];
		const hormones = [];
		const psych = [];
		const misc = [];

		if (slave.drugs !== "no drugs") {
			drugLevelOptions.push({text: `无`, updateSlave: {drugs: `无药物`}});
		}
		if (slave.indentureRestrictions < 2) {
			// Psych
			if (slave.intelligence > -100 && slave.indentureRestrictions < 1) {
				psych.push({text: `心理抑制剂`, updateSlave: {drugs: `psychosuppressants`}});
			} else if (slave.intelligence > -100) {
				psych.push({text: `心理抑制剂`, disabled: `无法压制契约奴隶`});
			} else if (slave.indentureRestrictions < 1) {
				psych.push({text: `心理抑制剂`, disabled: `太愚蠢而无法压抑`});
			} else {
				psych.push({text: `心理抑制剂`, disabled: `太愚蠢且受契约约束，无法压抑`});
			}
			if (V.arcologies[0].FSSlaveProfessionalismResearch === 1) {
				if (canImproveIntelligence(slave)) {
					psych.push({text: `心理兴奋剂`, updateSlave: {drugs: `psychostimulants`}});
				} else {
					psych.push({text: `心理兴奋剂`, disabled: `无法提升智力`});
				}
			}

			// Breasts
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (App.Medicine.fleshSize(slave, 'boobs') > 100) {
					breasts.push({text: `减震器`, updateSlave: {drugs: `胸部再分配器`}});
				} else {
					breasts.push({text: `减震器`, disabled: `胸部太小了`});
				}
			}
			if (slave.boobs < 50000) {
				breasts.push({text: `增强`, updateSlave: {drugs: `胸部注射`}});
				breasts.push({text: `强化增强`, updateSlave: {drugs: `强化胸部注射`}});
			} else {
				breasts.push({text: `增强`, disabled: `胸部太大了`});
			}
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				if (slave.boobs < 50000) {
					breasts.push({text: `超级强化`, updateSlave: {drugs: `超级隆胸注射`}});
				} else {
					breasts.push({text: `超级强化`, disabled: `胸部太大了`});
				}
			}

			// Nipples
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.nipples === "huge" || slave.nipples === "puffy" || slave.nipples === "cute") {
					nipples.push({text: `减震器`, updateSlave: {drugs: `乳头萎缩剂`}});
				} else {
					nipples.push({text: `减震器`, disabled: `乳头是 ${slave.nipples}`});
				}
			}
			if (V.dispensary) {
				if (["inverted", "部分内陷", "cute", "tiny", "puffy", "flat"].includes(slave.nipples)) {
					nipples.push({text: `增强`, updateSlave: {drugs: `乳头增强器`}});
				} else if (slave.nipples === "huge") {
					nipples.push({text: `增强`, disabled: `乳头已经很大`});
				} else {
					nipples.push({text: `增强`, disabled: `对${slave.nipples}的乳头没有效果`});
				}
			}

			// Butt
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.butt - slave.buttImplant > 0) {
					butt.push({text: `减震器`, updateSlave: {drugs: `臀部重塑器`}});
				} else {
					butt.push({text: `减震器`, disabled: `臀部太小`});
				}
			}
			if (slave.butt < 9) {
				butt.push({text: `增强`, updateSlave: {drugs: `臀部注射`}});
				butt.push({text: `强化增强`, updateSlave: {drugs: `密集臀部注射`}});
			} else {
				butt.push({text: `增强`, disabled: `臀部太大`});
			}
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				if (slave.butt < 20) {
					butt.push({text: `超级强化`, updateSlave: {drugs: `过度臀部注射`}});
				} else {
					butt.push({text: `超级强化`, disabled: `臀部太大`});
				}
			}

			// Lips
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.lips - slave.lipsImplant > 0) {
					lips.push({text: `减震器`, updateSlave: {drugs: `唇部萎缩`}});
				} else {
					lips.push({text: `减震器`, disabled: `嘴唇太小`});
				}
			}
			if (slave.lips <= 95 || (slave.lips <= 85 && V.seeExtreme !== 1)) {
				lips.push({text: `增强`, updateSlave: {drugs: `唇部注射`}});
			} else {
				lips.push({text: `增强`, disabled: `嘴唇太大`});
			}

			// Fertility
			fertility.push({text: `生育力`, updateSlave: {drugs: `生育药物`}});
			if (V.seeHyperPreg === 1 && slave.indentureRestrictions < 1 && V.superFertilityDrugs === 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
				fertility.push({text: `生育能力+`, updateSlave: {drugs: `超级生育药物`}});
			}
			// Dick/clit
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.dick > 1) {
					dick.push({text: `减震器`, updateSlave: {drugs: `阴茎萎缩剂`}});
				} else if (slave.dick === 1) {
					dick.push({text: `减震器`, disabled: `阴茎已经缩到最小尺寸`});
				}
				if (slave.clit > 0) {
					clit.push({text: `减震器`, updateSlave: {drugs: `阴蒂萎缩剂`}});
				}
			}
			if (slave.dick > 0) {
				if (slave.dick < 10) {
					dick.push({text: `增强`, updateSlave: {drugs: `阴茎增大`}});
					dick.push({text: `强化增强`, updateSlave: {drugs: `强力阴茎增大`}});
				} else {
					dick.push({text: `增强`, disabled: `阴茎太大了`});
				}
			} else {
				if (slave.clit < 5) {
					clit.push({text: `增强`, updateSlave: {drugs: `阴蒂增大`}});
					clit.push({text: `强化增强`, updateSlave: {drugs: `强化阴蒂`}});
				} else {
					clit.push({text: `增强`, disabled: `阴蒂过大`});
				}
			}
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				if (slave.dick > 0) {
					if (slave.dick < 31) {
						dick.push({text: `超级强化`, updateSlave: {drugs: `强化阴茎`}});
					} else {
						dick.push({text: `超级强化`, disabled: `阴茎太大了`});
					}
				}
			}
			if (slave.dick.isBetween(0, 11) && !canAchieveErection(slave) && slave.chastityPenis !== 1) {
				dick.push({text: `勃起功能障碍的规避`, updateSlave: {drugs: `阴茎异常勃起药物`}});
			}

			// Balls
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.balls > 1) {
					balls.push({text: `减震器`, updateSlave: {drugs: `睾丸萎缩药物`}});
				} else if (slave.balls === 1) {
					balls.push({text: `减震器`, disabled: `睾丸已处于最小尺寸`});
				}
			}
			if (slave.balls > 0) {
				balls.push({text: `增强`, updateSlave: {drugs: `睾丸强化`}});
				balls.push({text: `强化增强`, updateSlave: {drugs: `强化睾丸`}});
				if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
					balls.push({text: `超级强化`, updateSlave: {drugs: `超睾丸增强`}});
				}
			}

			// Hormones
			if (V.precociousPuberty === 1 && V.pubertyHormones === 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
				if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.pubertyXX === 0) {
					hormones.push({text: `女性注射`, updateSlave: {drugs: `女性激素注射`}});
				}
				if (slave.balls > 0 && slave.pubertyXY === 0) {
					hormones.push({text: `男性注射`, updateSlave: {drugs: `男性激素注射`}});
				}
			}
			hormones.push({text: `阻断剂`, updateSlave: {drugs: `激素阻断剂`}});
			hormones.push({text: `增强`, updateSlave: {drugs: `激素增强剂`}});

			// Misc
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.labia > 0) {
					misc.push({text: `阴唇缩小剂`, updateSlave: {drugs: `阴唇萎缩剂`}});
				}
			}
			if (V.growthStim === 1) {
				if (canImproveHeight(slave)) {
					misc.push({text: `生长刺激剂`, updateSlave: {drugs: `生长刺激剂`}});
				} else {
					misc.push({text: `生长刺激剂`, disabled: `无法继续增加身高`});
				}
			}
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				if (slave.weight > -95) {
					misc.push({text: `减肥药`, updateSlave: {drugs: `食欲抑制剂`}});
				} else {
					misc.push({text: `减肥药`, disabled: `该奴隶已经处于低体重状态`});
				}
			}
			misc.push({text: `类固醇`, updateSlave: {drugs: `steroids`}});
			if (slave.boobs > 250 && slave.boobShape !== "saggy" && V.purchasedSagBGone === 1) {
				misc.push({text: `Sag-B-Gone乳房提升霜`, updateSlave: {drugs: `sag-B-gone`}});
			}
			if (V.arcologies[0].FSYouthPreferentialistResearch === 1) {
				if (slave.visualAge > 18) {
					misc.push({text: `抗衰老乳霜`, updateSlave: {drugs: `抗衰老面霜`}});
				} else {
					misc.push({text: `抗衰老乳霜`, disabled: `奴隶看起来已经够年轻了`});
				}
			}
		}

		let chosenDrug = document.createElement('span');
		chosenDrug.textContent = `${capFirstChar(slave.drugs)}. `;
		chosenDrug.style.fontWeight = "bold";
		title.append(chosenDrug);
		title.appendChild(App.UI.SlaveInteract.generateRows(drugLevelOptions, slave, "", false, refresh));
		el.append(title);

		// Put mod added drugs into categories:
		const modDrugs = new Map();
		App.Mods.Drugs.list.filter(drug => !drug.isPCDrug && drug.available(slave)).forEach(drug => {
			let typeArray;
			// Allow drugs to be added to vanilla categories
			switch (drug.type) {
				case "Lips": typeArray = lips; break;
				case "Breasts": typeArray = breasts; break;
				case "Nipples": typeArray = nipples; break;
				case "Butt": typeArray = butt; break;
				case "Dick": typeArray = dick; break;
				case "Clit": typeArray = clit; break;
				case "Fertility": typeArray = fertility; break;
				case "Hormones": typeArray = hormones; break;
				case "Psych": typeArray = psych; break;
				case "Misc": typeArray = misc; break;
				default:
					if (!modDrugs.has(drug.type)) {
						modDrugs.set(drug.type, []);
					}
					typeArray = modDrugs.get(drug.type);
			}
			// Test if drug should be enabled and push to array
			if (drug.enable(slave) === true) {
				typeArray.push({text: drug.text, updateSlave: {drugs: drug.name}});
			} else {
				typeArray.push({text: drug.text, disabled: drug.enable(slave)});
			}
		});

		appendLabeledChoiceRow("Lips", lips, el);
		appendLabeledChoiceRow("Breasts", breasts, el);
		appendLabeledChoiceRow("Nipples", nipples, el);
		appendLabeledChoiceRow("Butt", butt, el);
		if (slave.dick > 0) {
			appendLabeledChoiceRow("Dick", dick, el);
		} else if (slave.vagina >= 0) {
			appendLabeledChoiceRow("Clit", clit, el);
		}
		appendLabeledChoiceRow("Balls", balls, el);
		appendLabeledChoiceRow("Fertility", fertility, el);
		appendLabeledChoiceRow("Hormones", hormones, el);
		appendLabeledChoiceRow("Psych", psych, el);
		appendLabeledChoiceRow("Misc", misc, el);

		// Add modded rows
		modDrugs.forEach((drugArray, drugType) => appendLabeledChoiceRow(drugType, drugArray, el));

		return el;
	}

	function curatives() {
		let el = document.createElement('div');
		let title = document.createElement('div');
		title.append(`健康：`);
		let chosenOption = document.createElement('span');
		chosenOption.style.fontWeight = "bold";
		if (slave.curatives > 1) {
			chosenOption.textContent = `curatives`;
		} else if (slave.curatives > 0) {
			chosenOption.textContent = `预防性药物`;
		} else {
			chosenOption.textContent = `none`;
		}
		title.appendChild(chosenOption);
		title.append(`.`);
		el.append(title);

		if (facilityControlledAspects.has(FacilityControlledAspect.CURATIVES)) {
			App.UI.DOM.appendNewElement("div", el, ` ${His}的治疗药物疗程由${his}分配管理。`, ["note", "indent"]);
			return el;
		}

		const curativeOptions = [];

		curativeOptions.push({text: `无`, updateSlave: {curatives: 0}});
		curativeOptions.push({text: `预防性药物`, updateSlave: {curatives: 1}});
		curativeOptions.push({text: `治疗性药物`, updateSlave: {curatives: 2}});

		let link = document.createElement('div');
		link.className = "choices";
		link.appendChild(App.UI.SlaveInteract.generateRows(curativeOptions, slave, "", false, refresh));

		el.append(link);
		return el;
	}

	function aphrodisiacs() {
		let el = document.createElement('div');
		let title = document.createElement('div');
		title.append(`催情药：`);
		let chosenOption = document.createElement('span');
		chosenOption.style.fontWeight = "bold";
		if (slave.aphrodisiacs > 1) {
			chosenOption.textContent = `extreme`;
		} else if (slave.aphrodisiacs > 0) {
			chosenOption.textContent = `applied`;
		} else if (slave.aphrodisiacs === -1) {
			chosenOption.textContent = `anaphrodisiacs`;
		} else {
			chosenOption.textContent = `none`;
		}
		title.appendChild(chosenOption);
		title.append(`.`);
		el.append(title);

		if (facilityControlledAspects.has(FacilityControlledAspect.APHRODISIACS)) {
			App.UI.DOM.appendNewElement("div", el, ` ${His}的催情剂疗程由${his}分配管理。`, ["note", "indent"]);
			return el;
		}

		const aphrodisiacOptions = [];

		aphrodisiacOptions.push({text: `无`, updateSlave: {aphrodisiacs: 0}});
		aphrodisiacOptions.push({text: `催情药`, updateSlave: {aphrodisiacs: 1}});
		aphrodisiacOptions.push({text: `极端催情剂`, updateSlave: {aphrodisiacs: 2}});
		aphrodisiacOptions.push({text: `抑欲剂`, updateSlave: {aphrodisiacs: -1}, note: `抑制性欲`});

		let link = document.createElement('div');
		link.className = "choices";
		link.appendChild(App.UI.SlaveInteract.generateRows(aphrodisiacOptions, slave, "", false, refresh));
		el.append(link);
		return el;
	}

	function fertility() {
		let fertilityBlock = document.createElement('span');
		let linkArray = [];
		if (slave.ovaries === 1 || slave.mpreg === 1 || slave.preg > 0) {
			// Sanity check
			if (slave.preg === -1) {
				slave.preg = 0;
				slave.contraceptives = 1;
			}

			let note = "";
			if (slave.preg < -2) {
				note += `${He} 已被绝育`;
			} else if (slave.preg < -1) {
				note += `${He} 是不育的`;
			} else if (V.menstruation && !fertKnown(slave) && slave.pubertyXX === 1 && slave.physicalAge <= V.fertilityAge) {
				// First ovulation
				note += `${He} 尚未具备生育能力`;
			} else if (slave.pubertyXX === 0 && slave.preg < 1) {
				note += `${He} 尚未具备生育能力`;
			} else if (slave.ovaryAge >= 47 && slave.preg < 1) {
				note += `${He} 年纪太大，无法怀孕`;
				if (slave.contraceptives === 1) {
					slave.contraceptives = 0;
					SetBellySize(slave);
				}
			} else if (slave.broodmotherOnHold === 1) {
				note += `${His}妊娠植入体已关闭`;
				if (slave.broodmotherCountDown > 0) {
					note += `; ${he} 预计将被完全清空 ${his}剩余的虫群在 ${slave.broodmotherCountDown}周`;
					if (slave.broodmotherCountDown > 1) {
						note += `s`;
					}
					note += `.`;
					linkArray.push(App.UI.DOM.link(
						`开启植入物`,
						() => {
							slave.broodmotherOnHold = 0;
							slave.broodmotherCountDown = 0;
							refresh();
						},
					));
				}
			} else if (slave.preg >= -1) {
				fertilityBlock.append("避孕与生育： ");
				/** @type {string} */
				let fertility;
				// fertility.id = "fertility";
				if (slave.contraceptives === 1) {
					fertility = "使用避孕措施";
				} else if (slave.pregWeek < 0) {
					fertility = "postpartum";
				} else if (V.menstruation === 1 && fertKnown(slave) && slave.fertLate < 0 && !slave.pregKnown) {
					if (visiblyPregnant(slave)) {
						fertility = "可能怀孕";
					} else {
						fertility = "晚期";
					}
				} else if (V.menstruation === 1 && fertKnown(slave) && slave.fertPeak > 0 && slave.pregKnown === 0) {
					fertility = "safe";
				} else if ((V.menstruation === 0 || fertKnown(slave)) && slave.pregKnown === 0) {
					fertility = "fertile";
				} else if (slave.pregKnown === 1 && slave.preg === 1 && (slave.broodmother === 0 || slave.broodmotherOnHold === 1)) {
					fertility = "可能怀孕";
				} else if (slave.pregKnown === 1 && slave.preg === 1) {
					fertility = "怀孕1周";
				} else if (slave.pregKnown === 1) {
					fertility = `怀孕${Math.trunc(slave.preg * 1000) / 1000}周`; // * and / needed to avoid seeing something like 20.1000000008 in some cases.
					if (slave.broodmother > 0) {
						fertility += " broodmother";
					}
				} else { // Covers cases where we don't know fertility/pregnancy status
					fertility = `fertile`;
				}
				if (V.debugMode === 1 && slave.preg > 0 && slave.pregKnown === 0) {
					fertility += `（隐藏 ${Math.trunc(slave.preg)} 周怀孕）`;
				}
				fertility += ". ";
				App.UI.DOM.appendNewElement("span", fertilityBlock, fertility, "bold");

				if (slave.preg === 0 || (slave.preg > 0 && slave.pregKnown === 0)) {
					if (facilityControlledAspects.has(FacilityControlledAspect.CONTRACEPTIVES)) {
						note += `${His} 的避孕措施由 ${his} 的任务管理`;
					} else if (slave.contraceptives === 0 && V.policies.contraceptivesBan === 0) {
						linkArray.push(App.UI.DOM.link(
							`使用避孕药具`,
							() => {
								slave.contraceptives = 1;
								refresh();
							},
						));
					} else if (slave.contraceptives === 1) {
						linkArray.push(App.UI.DOM.link(
							fertKnown(slave) ? `让 ${him} 怀孕` : `停止使用避孕措施`,
							() => {
								slave.contraceptives = 0;
								refresh();
							},
						));
					}
				} else if (isInduced(slave)) {
					note += `激素正被悄悄放入 ${his} food; ${he} 本周会突然且迅速地分娩`;
				} else if (
					slave.pregKnown === 1 &&
					slave.preg > slave.pregData.normalBirth - 2 &&
					slave.preg > slave.pregData.minLiveBirth &&
					slave.broodmother === 0 &&
					!isInLabor(slave)
				) {
					linkArray.push(App.UI.DOM.link(
						`催产`,
						() => {
							induce(slave);
							refresh();
						},
					));
					linkArray.push(App.UI.DOM.passageLink(`为${him}进行剖腹产`, "csec"));
				} else if (slave.broodmother > 0) {
					if (slave.broodmotherOnHold !== 1) {
						linkArray.push(App.UI.DOM.link(
							`关闭植入物`,
							() => {
								slave.broodmotherOnHold = 1;
								slave.broodmotherCountDown = 38 - WombMinPreg(slave);
								refresh();
							},
						));
					}
					if (slave.preg >= 36) {
						linkArray.push(App.UI.DOM.passageLink(`诱导大规模分娩`, "BirthStorm"));
					}
				} else if (slave.preg > slave.pregData.minLiveBirth && slave.pregKnown === 1) {
					linkArray.push(App.UI.DOM.link(
						`为${him}进行剖腹产`,
						() => {
							slave.broodmotherOnHold = 0;
							slave.broodmotherCountDown = 0;
						},
						[],
						"csec"
					));
				} else if (slave.pregKnown === 1 && slave.preg > 0 && slave.breedingMark === 1 && V.propOutcome === 1 && FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)) {
					note += "你被禁止堕胎一名精英子嗣";
				} else if (slave.pregKnown === 1 && slave.preg > 0) {
					linkArray.push(App.UI.DOM.link(
						`中止${his}的妊娠`,
						() => {
							slave.broodmotherOnHold = 0;
							slave.broodmotherCountDown = 0;
						},
						[],
						"Abort"
					));
					if (V.scenarios.contraceptivesBan) {
						note += `将花费 ${(cashFormat(50000))}`;
					}
				}
			}
			if (note !== "") {
				App.UI.DOM.appendNewElement("div", fertilityBlock, note, ["note", "indent"]);
			}
			App.UI.DOM.appendNewElement("div", fertilityBlock, App.UI.DOM.generateLinksStrip(linkArray), "choices");
		}
		if (
			slave.pregKnown === 1 &&
			V.pregSpeedControl === 1 &&
			(
				slave.breedingMark !== 1 ||
				V.propOutcome === 0 ||
				V.eugenicsFullControl === 1 ||
				!FutureSocieties.isActive('FSRestart')
			) &&
			slave.indentureRestrictions < 1 &&
			slave.broodmother === 0 &&
			V.seePreg !== 0
		) {
			let title = document.createElement('div');
			let underline = document.createElement('span');
			underline.style.textDecoration = "underline";
			underline.textContent = "怀孕控制";
			title.appendChild(underline);
			title.append(": ");

			if (slave.pregControl === "labor suppressors") {
				title.append("劳动力被压制。 ");
			} else if (slave.pregControl === "slow gestation") {
				title.append("妊娠速度减慢。 ");
			} else if (slave.pregControl === "speed up") {
				title.append("妊娠速度更快，建议配备有人员的诊所。 ");
			} else {
				title.append("正常的妊娠和分娩。 ");
			}
			fertilityBlock.appendChild(title);

			linkArray = [];
			if (slave.pregControl !== "none") {
				linkArray.push(App.UI.DOM.link(
					`正常${slave.preg < slave.pregData.normalBirth ? "Gestation" : "Birth"}`,
					() => {
						slave.pregControl = "none";
						refresh();
					},
				));
			}
			if (slave.preg < slave.pregData.normalBirth) {
				if (slave.pregControl !== "slow gestation") {
					linkArray.push(App.UI.DOM.link(
						`减缓妊娠`,
						() => {
							slave.pregControl = "slow gestation";
							refresh();
						},
					));
				}
				if (slave.pregControl !== "speed up") {
					linkArray.push(App.UI.DOM.link(
						`加速妊娠`,
						() => {
							slave.pregControl = "speed up";
							refresh();
						},
					));
				}
			}
			if (slave.preg >= slave.pregData.minLiveBirth) {
				if (slave.pregControl !== "labor suppressors") {
					linkArray.push(App.UI.DOM.link(
						`抑制分娩`,
						() => {
							slave.pregControl = "labor suppressors";
							refresh();
						},
					));
				}
			}
			App.UI.DOM.appendNewElement("div", fertilityBlock, App.UI.DOM.generateLinksStrip(linkArray), "choices");
		}
		if (slave.cervixImplant > 0 && slave.cervixImplantTubing > 0) {
			const hasFillableBellyImplant = slave.bellyImplant >= 0;
			const hasFillableBoobsImplant = slave.boobsImplant > 0 && ["fillable", "高级可填充", "超可填充"].includes(slave.boobsImplantType);
			const hasFillableButtImplant = slave.buttImplant > 0 && ["fillable", "高级可填充", "超可填充"].includes(slave.buttImplantType) && slave.cervixImplant === 0; // Forced impossible due to butt implants not being compatible.

			let titleCervix = document.createElement('div');
			titleCervix.append("宫颈微泵控制： ");

			if (slave.cervixImplantTarget === "all") {
				titleCervix.append("泵入所有可填充植入物。 ");
			} else if (slave.cervixImplantTarget === "TnA") {
				titleCervix.append("泵入乳房和臀部植入物。 ");
			} else if (slave.cervixImplantTarget === "mombod") {
				titleCervix.append("泵入腹部和乳房植入物，模拟怀孕。 ");
			} else if (slave.cervixImplantTarget === "bottomHeavy") {
				titleCervix.append("大部分泵入臀部植入物，少部分泵入腹部植入物。 ");
			} else if (slave.cervixImplantTarget === "boobsImplant") {
				titleCervix.append("用泵向乳房植入物输送。 ");
			} else if (slave.cervixImplantTarget === "buttImplant") {
				titleCervix.append("用泵向臀部植入物输送。 ");
			} else if (slave.cervixImplantTarget === "bellyImplant") {
				titleCervix.append("用泵向腹部植入物输送。 ");
			} else if (slave.cervixImplantTarget === "none") {
				titleCervix.append("泵已禁用。 ");
			}
			fertilityBlock.appendChild(titleCervix);

			linkArray = [];
			if (slave.cervixImplantTarget !== "none") {
				linkArray.push(App.UI.DOM.link(
					`禁用泵`,
					() => {
						slave.cervixImplantTarget = "none";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "bellyImplant" && hasFillableBellyImplant) {
				linkArray.push(App.UI.DOM.link(
					`腹部`,
					() => {
						slave.cervixImplantTarget = "bellyImplant";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "boobsImplant" && hasFillableBoobsImplant) {
				linkArray.push(App.UI.DOM.link(
					`乳房`,
					() => {
						slave.cervixImplantTarget = "boobsImplant";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "buttImplant" && hasFillableButtImplant) {
				linkArray.push(App.UI.DOM.link(
					`臀部`,
					() => {
						slave.cervixImplantTarget = "buttImplant";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "TnA" && hasFillableBoobsImplant && hasFillableButtImplant) {
				linkArray.push(App.UI.DOM.link(
					`胸臀`,
					() => {
						slave.cervixImplantTarget = "TnA";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "mombod" && hasFillableBellyImplant && hasFillableBoobsImplant) {
				linkArray.push(App.UI.DOM.link(
					`假孕`,
					() => {
						slave.cervixImplantTarget = "mombod";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "bottomHeavy" && hasFillableButtImplant && hasFillableBellyImplant) {
				linkArray.push(App.UI.DOM.link(
					`梨形`,
					() => {
						slave.cervixImplantTarget = "bottomHeavy";
						refresh();
					},
				));
			}
			if (slave.cervixImplantTarget !== "all" && hasFillableButtImplant && hasFillableBellyImplant && hasFillableBoobsImplant) {
				linkArray.push(App.UI.DOM.link(
					`所有`,
					() => {
						slave.cervixImplantTarget = "all";
						refresh();
					},
				));
			}
			App.UI.DOM.appendNewElement("div", fertilityBlock, App.UI.DOM.generateLinksStrip(linkArray), "choices");
		}
		return fertilityBlock;
	}

	function incubator() {
		const reservedChildren = FetusGlobalReserveCount("incubator");
		let reservedIncubator = WombReserveCount(slave, "incubator");
		let reservedNursery = WombReserveCount(slave, "nursery");
		let WL = slave.womb.length;
		let el = document.createElement('div');
		const linkArray = [];

		if (V.incubator.capacity > 0) {
			if (slave.preg > 0 && slave.broodmother === 0 && slave.pregKnown === 1 && slave.eggType === "human") {
				if ((slave.assignment !== Job.DAIRY || V.dairyPregSetting === 0) && (slave.assignment !== Job.FARMYARD || V.farmyardBreeding === 0)) {
					let title = document.createElement('div');
					if (WL - reservedNursery === 0) {
						title.textContent = `${His} 名儿童已被预留给 ${V.nurseryName}`;
						title.style.fontStyle = "italic";
					} else {
						const freeTanks = (V.incubator.capacity - tankSlaveCount());
						if (reservedIncubator > 0) {
							if (WL === 1) {
								title.textContent = `${His} child `;
							} else if (reservedIncubator < WL) {
								title.textContent = `${reservedIncubator} 的 ${his} 个孩子 `;
							} else if (WL === 2) {
								title.textContent = `${his} 的两个孩子 `;
							} else {
								title.textContent = `所有 ${reservedIncubator} of ${his} children `;
							}
							title.textContent += `将被安置在 ${V.incubator.name}。 `;
							if ((reservedIncubator + reservedNursery < WL) && (reservedChildren < freeTanks)) {
								linkArray.push(
									App.UI.DOM.link(`再留一个孩子`, () => wombUpdateIncubator(1, true))
								);
								if (reservedIncubator > 0) {
									linkArray.push(
										App.UI.DOM.link(`少留一个孩子`, () => wombUpdateIncubator(1, false))
									);
								}
								if (reservedIncubator > 1) {
									linkArray.push(
										App.UI.DOM.link(`不保留${his}的任何孩子`, () => wombUpdateIncubator(9999, false))
									);
								}
								if ((reservedChildren + WL - reservedIncubator) <= freeTanks) {
									linkArray.push(
										App.UI.DOM.link(`保留${his}其余的孩子`, () => wombUpdateIncubator(9999, true))
									);
								}
							} else if ((reservedIncubator === WL) || (reservedChildren === freeTanks) || (reservedIncubator - reservedNursery >= 0)) {
								linkArray.push(
									App.UI.DOM.link(`少留一个孩子`, () => wombUpdateIncubator(1, false))
								);
								if (reservedIncubator > 1) {
									linkArray.push(
										App.UI.DOM.link(`不保留${his}的任何孩子`, () => wombUpdateIncubator(9999, false))
									);
								}
							}
						} else if (reservedChildren < freeTanks) {
							title.textContent = `${He} 怀孕了，你有 `;
							if (freeTanks === 1) {
								title.textContent += `an `;
							}
							let tank = document.createElement('span');
							tank.className = "lime";
							tank.textContent = `可用的育幼室`;
							if (freeTanks > 1) {
								tank.textContent += `s`;
							}
							tank.textContent += `.`;
							let cCount = (WL > 1 ? "a" : "the");
							linkArray.push(
								App.UI.DOM.link(`请将 ${cCount} child`, () => wombUpdateIncubator(1, true))
							);
							title.appendChild(tank);
							if ((WL > 1) && (reservedChildren + WL) <= freeTanks) {
								linkArray.push(
									App.UI.DOM.link(`保留${his}所有的孩子`, () => wombUpdateIncubator(9999, true))
								);
							}
						} else if (reservedChildren === freeTanks) {
							title.textContent = `你没有可用于 ${his} 名儿童的培养槽。 `;
						}
					}
					el.append(title);
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}
			}
		}

		function wombUpdateIncubator(count, addToWomb) {
			if (addToWomb) {
				WombAddToGenericReserve(slave, "incubator", count);
			} else {
				WombCleanGenericReserve(slave, "incubator", count);
			}
			refresh();
		}

		return el;
	}

	function nursery() {
		let el = document.createElement('div');
		if (V.nursery > 0) {
			const reservedChildrenNursery = FetusGlobalReserveCount("nursery");
			let reservedIncubator = WombReserveCount(slave, "incubator");
			let reservedNursery = WombReserveCount(slave, "nursery");
			let WL = slave.womb.length;
			if (slave.preg > 0 && slave.broodmother === 0 && slave.pregKnown === 1 && slave.eggType === "human") {
				if ((slave.assignment !== Job.DAIRY || V.dairyPregSetting === 0) && (slave.assignment !== Job.FARMYARD || V.farmyardBreeding === 0)) {
					let title = document.createElement('div');
					const linkArray = [];
					if (WL - reservedIncubator === 0) {
						title.textContent = `${His} 名儿童已被预留给 ${V.incubator.name}`;
						title.style.fontStyle = "italic";
					} else {
						const freeCribs = (V.nurseryCribs - infantCount());
						if (reservedNursery > 0) {
							if (WL === 1) {
								title.textContent = `${His} 的孩子将被安置在 ${V.nurseryName}。`;
							} else if (reservedNursery < WL) {
								title.textContent = `${his} 的 ${reservedNursery} 个孩子将被安置在 ${V.nurseryName}。`;
							} else if (WL === 2) {
								title.textContent = `${his} 的两个孩子将被安置在 ${V.nurseryName}。`;
							} else {
								title.textContent = `所有 ${reservedNursery} of ${his}儿童将被安置在 ${V.nurseryName}. `;
							}
							if ((reservedIncubator + reservedNursery < WL) && (reservedChildrenNursery < freeCribs)) {
								linkArray.push(
									App.UI.DOM.link(`再留一个孩子`, () => wombUpdateNursery(1, true))
								);

								if (reservedNursery > 0) {
									linkArray.push(
										App.UI.DOM.link(`少留一个孩子`, () => wombUpdateNursery(1, false))
									);
								}
								if (reservedNursery > 1) {
									linkArray.push(
										App.UI.DOM.link(`不保留${his}的任何孩子`, () => wombUpdateNursery(9999, false))
									);
								}
								if ((reservedChildrenNursery + WL - reservedNursery) <= freeCribs) {
									linkArray.push(
										App.UI.DOM.link(`保留${his}其余的孩子`, () => wombUpdateNursery(9999, true))
									);
								}
							} else if ((reservedNursery === WL) || (reservedChildrenNursery === freeCribs) || (reservedNursery - reservedIncubator >= 0)) {
								linkArray.push(
									App.UI.DOM.link(`少留一个孩子`, () => wombUpdateNursery(1, false))
								);

								if (reservedNursery > 1) {
									linkArray.push(
										App.UI.DOM.link(`不保留${his}的任何孩子`, () => wombUpdateNursery(9999, false))
									);
								}
							}
						} else if (reservedChildrenNursery < freeCribs) {
							title.textContent = `${He} 怀孕了，你有 `;
							if (freeCribs === 1) {
								title.textContent += `an `;
							}
							let crib = document.createElement('span');
							crib.className = "lime";
							crib.textContent = `可用的房间`;
							if (freeCribs > 1) {
								crib.textContent += `s`;
							}
							crib.textContent += `.`;
							let cCount = (WL > 1 ? "a" : "the");
							linkArray.push(
								App.UI.DOM.link(`请将 ${cCount} child`, () => wombUpdateNursery(1, true))
							);
							title.appendChild(crib);
							if ((WL > 1) && (reservedChildrenNursery + WL) <= freeCribs) {
								linkArray.push(
									App.UI.DOM.link(`保留${his}所有的孩子`, () => wombUpdateNursery(9999, true))
								);
							}
						} else if (reservedChildrenNursery === freeCribs) {
							title.textContent = `你没有可用于 ${his} 名儿童的房间。 `;
						}
					}
					el.append(title);
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}
			}
		}

		function wombUpdateNursery(count, addToWomb) {
			if (addToWomb) {
				WombAddToGenericReserve(slave, "nursery", count);
			} else {
				WombCleanGenericReserve(slave, "nursery", count);
			}
			refresh();
		}

		return el;
	}

	function breederEligibility() {
		const el = document.createElement("div");
		if (V.propOutcome === 1 && FutureSocieties.isActive('FSRestart')) {
			if (slave.breedingMark === 0 && slave.fuckdoll === 0 && slave.eggType === "human" && isFertile(slave, true) && (slave.preg <= 0 || slave.pregKnown === 0)) {
				el.classList.add("choices");
				el.append(
					App.UI.DOM.passageLink(
						`生育资格测试`,
						`BreedingTest`
					)
				);
			}
		}
		return el;
	}

	function bloating() {
		let bloating = document.createElement('div');
		if (slave.inflation > 0) {
			let intro = document.createElement('span');
			intro.textContent = "所需膨胀";
			intro.style.textDecoration = "underline";
			bloating.append(intro);

			bloating.append(": ");

			let requirement = document.createElement('span');
			requirement.style.fontWeight = "bold";
			requirement.id = "inflate";
			if (slave.inflation === 3) {
				requirement.textContent = `${He} 必须在 ${him} 中始终保留 2 加仑 ${slave.inflationType}`;
			} else if (slave.inflation === 2) {
				requirement.textContent = `${He} 必须在 ${him} 中始终保留 4 升 ${slave.inflationType}`;
			} else if (slave.inflation === 1) {
				requirement.textContent = `${He} 必须在 ${him} 中始终保留 2 升 ${slave.inflationType}`;
			}
			bloating.append(requirement);
			bloating.append(". ");

			let link = App.UI.DOM.link(
				`让${him}瘪下去`,
				() => {
					deflate(slave);
					refresh();
				},
			);
			bloating.append(link);
		}
		// make sure it updates itself after run
		return bloating;
	}

	function hormones() {
		let el = document.createElement('div');
		let title = document.createElement('div');
		title.textContent = `激素：`;

		let choice = document.createElement('span');
		choice.style.fontWeight = "bold";
		switch (slave.hormones) {
			case 2: {
				choice.textContent = `重症女性。`;
				break;
			}
			case 1: {
				choice.textContent = `女性。 `;
				break;
			}
			case 0: {
				choice.textContent = `none. `;
				break;
			}
			case -1: {
				choice.textContent = `male. `;
				break;
			}
			case -2: {
				choice.textContent = `重症男性。`;
				break;
			}
			default: {
				choice.textContent = `未设置。 `;
			}
		}

		title.append(choice);

		if (facilityControlledAspects.has(FacilityControlledAspect.HORMONES)) {
			el.append(title);
			App.UI.DOM.appendNewElement("div", el, ` ${His}的激素方案由${his}的分配管理。`, ["note", "indent"]);
			return el;
		}

		const options = [];
		const level = [];

		if (slave.hormones !== 0) {
			level.push({text: `无`, updateSlave: {hormones: 0}});
		}

		if (slave.indentureRestrictions < 2) {
			options.push({text: `强化女性`, updateSlave: {hormones: 2}});
		} else {
			options.push({text: `强化女性`, disabled: `不能对契约奴隶使用强化激素`});
		}
		options.push({text: `女性`, updateSlave: {hormones: 1}});
		options.push({text: `男性`, updateSlave: {hormones: -1}});
		if (slave.indentureRestrictions < 2) {
			options.push({text: `强化男性`, updateSlave: {hormones: -2}});
		} else {
			options.push({text: `强化男性`, disabled: `不能对契约奴隶使用强化激素`});
		}

		title.appendChild(App.UI.SlaveInteract.generateRows(level, slave, "", false, refresh));
		el.append(title);

		let links = document.createElement('div');
		links.appendChild(App.UI.SlaveInteract.generateRows(options, slave, "", false, refresh));
		links.className = "choices";
		el.append(links);

		return el;
	}

	function diet() {
		let el = document.createElement('div');

		let title = document.createElement('div');
		title.textContent = `饮食：`;

		let choice = document.createElement('span');
		choice.style.fontWeight = "bold";
		choice.textContent = `${capFirstChar(slave.diet)}. `;

		title.append(choice);
		el.append(title);

		if (facilityControlledAspects.has(FacilityControlledAspect.DIET)) {
			App.UI.DOM.appendNewElement("div", el, ` ${His}的饮食由${his}的分配管理。`, ["note", "indent"]);
			return el;
		}

		const health = [];
		health.push({text: `健康`, updateSlave: {diet: "healthy"}});
		if (V.dietCleanse === 1) {
			if (slave.health.condition < 90 || slave.chem >= 10) {
				health.push({text: `净化`, updateSlave: {diet: "cleansing"}});
			} else {
				health.push({text: `净化`, disabled: `${He} 已经健康了`});
			}
		}

		const weight = [];
		if (slave.weight >= -95) {
			weight.push({text: `减肥`, updateSlave: {diet: "restricted"}});
		} else {
			weight.push({text: `减肥`, disabled: `${He} 已经偏瘦了`});
		}
		if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && V.feeder === 1) {
			if (slave.weight > 10 || slave.weight < -10) {
				weight.push({text: `调整体重`, updateSlave: {diet: "corrective"}});
			} else {
				weight.push({text: `调整体重`, disabled: `${He} 已经是健康的体重了`});
			}
		}
		if (slave.weight <= 200) {
			weight.push({text: `增肥`, updateSlave: {diet: "fattening"}});
		} else {
			weight.push({text: `增肥`, disabled: `${He} 已经超重了`});
		}

		const muscle = [];
		if (slave.muscles < 100 && !isAmputee(slave)) {
			muscle.push({text: `增肌`, updateSlave: {diet: "增肌"}});
		} else if (!isAmputee(slave)) {
			muscle.push({text: `增肌`, disabled: `${He}正在维持${his}庞大的肌肉`});
		} else {
			muscle.push({text: `增肌`, disabled: `${He} 没有四肢，因此无法有效锻炼肌肉`});
		}

		if ((slave.muscles > 0 || slave.fuckdoll === 0) && canWalk(slave)) {
			muscle.push({text: `瘦身`, updateSlave: {diet: "slimming"}});
		} else if (!canWalk(slave)) {
			muscle.push({text: `瘦身`, disabled: `${He} 无法行走，因此无法瘦身`});
		} else if (slave.fuckdoll > 0) {
			muscle.push({text: `瘦身`, disabled: `${He}已经没有剩余的肌肉可以减了`});
		}

		const production = [];
		if (slave.balls > 0 && V.cumProDiet === 1) {
			production.push({text: `精液产量`, updateSlave: {diet: "精液产量"}});
		}
		if (((isFertile(slave, true) && (slave.preg === 0 || (slave.preg > 0 && slave.pregKnown === 0))) || (slave.geneticQuirks.superfetation === 2 && canGetPregnant(slave, true) && V.geneticMappingUpgrade !== 0)) && V.dietFertility === 1) {
			production.push({text: `生育力`, updateSlave: {diet: "fertility"}});
		}

		const hormone = [];
		if (V.feeder === 1) {
			hormone.push({text: `富雌激素`, updateSlave: {diet: "XX"}});
			hormone.push({text: `富睾酮`, updateSlave: {diet: "XY"}});
			if (V.dietXXY === 1 && slave.balls > 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
				hormone.push({text: `雌雄同体激素混合剂`, updateSlave: {diet: "XXY"}});
			}
		}

		appendLabeledChoiceRow("Health", health, el);
		appendLabeledChoiceRow("Weight", weight, el);
		appendLabeledChoiceRow("Muscle", muscle, el);
		appendLabeledChoiceRow("Production", production, el);
		appendLabeledChoiceRow("Hormone", hormone, el);

		return el;
	}

	function dietBase() {
		let el = document.createElement('div');
		const milk = [];
		const cum = [];

		// Milk
		if (slave.dietCum < 2) {
			milk.push({text: `添加了牛奶`, updateSlave: {dietMilk: 1}});
			if (slave.dietCum < 2) {
				milk.push({text: `基于牛奶`, updateSlave: {dietMilk: 2, dietCum: 0}});
			}
			if (slave.dietMilk) {
				milk.push({text: `移除牛奶`, updateSlave: {dietMilk: 0}});
			}
		} else {
			milk.push({text: `牛奶`, disabled: `饮食完全基于精液`});
		}

		// Cum
		if (slave.dietMilk < 2) {
			cum.push({text: `已添加精液`, updateSlave: {dietCum: 1}});
			cum.push({text: `基于精液`, updateSlave: {dietCum: 2, dietMilk: 0}});
			if (slave.dietCum) {
				cum.push({text: `移除精液`, updateSlave: {dietCum: 0}});
			}
		} else {
			cum.push({text: `精液`, disabled: `饮食完全基于牛奶`});
		}

		let title = document.createElement('div');
		title.textContent = `饮食基础： `;
		let choice = document.createElement('span');
		choice.style.fontWeight = "bold";
		if (slave.dietCum === 2) {
			choice.textContent = `基于精液。 `;
		} else if (slave.dietCum === 1 && slave.dietMilk === 0) {
			choice.textContent = `已添加精液。 `;
		} else if (slave.dietCum === 1 && slave.dietMilk === 1) {
			choice.textContent = `已添加精液和牛奶。 `;
		} else if (slave.dietMilk === 1 && slave.dietCum === 0) {
			choice.textContent = `牛奶已添加。 `;
		} else if (slave.dietMilk === 2) {
			choice.textContent = `以牛奶为基础。 `;
		} else if (slave.dietCum === 0 && slave.dietMilk === 0) {
			choice.textContent = `normal. `;
		} else {
			choice.textContent = `发生了错误。`;
		}

		title.append(choice);
		el.append(title);

		appendLabeledChoiceRow("Milk", milk, el);
		appendLabeledChoiceRow("Cum", cum, el);

		return el;
	}

	function snacks() {
		let el = document.createElement('div');
		let options = [];

		if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
			let title = document.createElement('div');
			title.textContent = `固体奴隶食物获取： `;
			let choice = document.createElement('span');
			choice.style.fontWeight = "bold";
			if (slave.onDiet === 0) {
				choice.textContent = `免费塞满 ${himself}。`;
			} else {
				choice.textContent = `严格节食中。`;
			}
			title.append(choice);
			el.append(title);

			options.push({text: `无访问权限`, updateSlave: {onDiet: 1}});
			options.push({text: `完全访问权限`, updateSlave: {onDiet: 0}});

			let links = document.createElement('div');
			links.appendChild(App.UI.SlaveInteract.generateRows(options, slave, "", false, refresh));
			links.className = "choices";
			el.append(links);
		}

		return el;
	}

	/** Append a simple row of choices with a label to a container, if there are choices to be made.
	 * @param {string} label
	 * @param {RowItem[]} array
	 * @param {HTMLElement} el
	 */
	function appendLabeledChoiceRow(label, array, el) {
		if (array.length > 0) {
			const links = document.createElement('div');
			links.append(`${label}: `);
			links.appendChild(App.UI.SlaveInteract.generateRows(array, slave, "", false, refresh));
			links.className = "choices";
			return el.appendChild(links);
		}
	}
};
