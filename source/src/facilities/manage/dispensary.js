App.UI.dispensary = function() {
	const pcSkillCheck = Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier);

	/**
	 * @type {Array<string|HTMLElement|DocumentFragment>}
	 */
	let r;

	const refreshDiv = document.createElement("div");
	refreshDiv.append(content());
	return refreshDiv;

	function refresh() {
		App.UI.DOM.replace(refreshDiv, content());
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function content() {
		const f = new DocumentFragment();
		f.append(
			intro(),
			hormones(),
			diet(),
			pharma()
		);
		if (V.seePreg !== 0) {
			f.append(fertility());
		}
		f.append(futureSociety());
		return f;
	}

	/**
	 * @param {string} name
	 * @param {string[]} notes
	 * @param {function(): void} callback
	 * @param {number} cost
	 * @param {string} [existingDesc=""]
	 * @returns {DocumentFragment}
	 */
	function upgrade(name, notes, callback, cost, existingDesc = "") {
		const f = new DocumentFragment();
		r = [];
		if (existingDesc !== "") {
			r.push(existingDesc);
		}
		r.push(makePurchase(name, cost, "capEx", {
			handler: callback,
			notes,
			refresh,
		}));

		App.Events.addNode(f, r, "div");

		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function intro() {
		const f = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", f, "The Dispensary");

		let p = document.createElement("p");
		r = [];
		r.push("制药制造机运行顺畅。");
		if (V.dispensaryUpgrade === 0) {
			r.push("它可以廉价复制复杂药物，并且已经将你奴隶的药物成本降低了四分之一。");
		} else {
			r.push("它能廉价而快速地复制复杂的药物，而且已经把你奴隶的药品成本降低了一半。");
		}
		r.push("只要你能获得必要的数据，它便能轻易制造出高级药物。");
		App.Events.addNode(p, r, "div", "scene-intro");

		if (V.dispensaryUpgrade === 0) {
			if (V.rep > 5000) {
				p.append(upgrade("升级药物制造机", ["将提高生产效率，进一步降低成本。"], () => {
					V.dispensaryUpgrade = 1;
					V.drugsCost = (V.drugsCost * 2) / 3;
				}, 30000 * V.upgradeMultiplierArcology));
			} else {
				App.UI.DOM.appendNewElement("div", p, "你的声望不足以获得尖端的药物制造机升级。", ["note"]);
			}
		}
		f.append(p);
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function hormones() {
		const f = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "Hormones Upgrades");

		let p = document.createElement("p");

		let text = "制造机正在生产";
		if (V.injectionUpgrade === 0) {
			text += " standard growth hormones.";
			if (V.rep > 6000) {
				p.append(upgrade("购买原型生长激素测试的数据",
					["应该能提高各类生长注射的可靠性。"],
					() => { V.injectionUpgrade = 1; }, 25000 * pcSkillCheck, text));
			} else {
				r = [text];
				r.push(`<span class="note">你的声望不足，无法获得原型药物。</span>`);
				App.Events.addNode(p, r, "div", ["note"]);
			}
		} else if (V.injectionUpgrade === 1) {
			text += " prototype growth hormones.";
			if (V.rep > 10000) {
				p.append(upgrade("升级制造机以定制每名奴隶的生长激素",
					["应该能提高各类生长注射的可靠性。"],
					() => { V.injectionUpgrade = 2; }, 50000 * pcSkillCheck, text));
			} else {
				r = [text];
				r.push(`<span class="note">你的声望不足以获得原型制造机升级。</span>`);
				App.Events.addNode(p, r, "div", ["note"]);
			}
		} else if (V.injectionUpgrade === 2) {
			text += " customized growth hormones.";
			if (V.rep > 14000) {
				p.append(upgrade("为制造机升级原型生物机械微型工厂",
					["应该能提高各类生长注射的可靠性。"],
					() => { V.injectionUpgrade = 3; }, 100000 * pcSkillCheck, text));
			} else {
				r = [text];
				r.push(`<span class="note">你的声望不足以获得原型生物机械微型工厂。</span>`);
				App.Events.addNode(p, r, "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, [text, "世界上最有效的生长激素。"], "div");
		}


		text = "制造机正在生产";
		if (V.hormoneUpgradeMood === 0) {
			text += " 标准化激素替代疗法。";
			if (V.rep > 2000) {
				p.append(upgrade("升级个体化治疗", ["应能消除泛化治疗偶尔引起的情绪低落和性冷淡。"], () => { V.hormoneUpgradeMood = 1; }, 10000 * pcSkillCheck, text));
			} else {
				r = [text];
				r.push(`<span class="note">你的声望不足以获得高级药物制造组件。</span>`);
				App.Events.addNode(p, r, "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, [text, "个体化激素替代疗法。"], "div");
		}

		text = "激素替代疗法";
		if (V.hormoneUpgradePower === 0) {
			text += "是传统的：它们被配制得模拟天然激素。";
			if (V.rep > 4000) {
				p.append(upgrade("购买高级激素替代疗法数据", ["应能增强激素疗法的效力。"], () => { V.hormoneUpgradePower = 1; }, 25000 * pcSkillCheck, text));
			} else {
				r = [text];
				r.push(`<span class="note">你的声望不足，无法获得原型药物。</span>`);
				App.Events.addNode(p, r, "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, [text, "是先进的：它们的配方旨在改善天然激素。"], "div");
		}

		text = "激素替代疗法";
		if (V.hormoneUpgradeShrinkage === 0) {
			text += " are broad-spectrum.";
			if (V.rep > 4000) {
				p.append(upgrade("购买靶向激素替代疗法数据", ["应减轻与原性别相对应的器官萎缩。"], () => { V.hormoneUpgradeShrinkage = 1; }, 25000 * pcSkillCheck, text));
			} else {
				r = [text];
				r.push(`<span class="note">你的声望不足，无法获得原型药物。</span>`);
				App.Events.addNode(p, r, "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, [text, "是有针对性的，可减少与原性别对应器官的萎缩。"], "div");
		}

		if (V.precociousPuberty === 1) {
			if (V.pubertyHormones === 0) {
				if (V.rep > 4500 * pcSkillCheck) {
					p.append(upgrade("资助强效激素注射以启动青春期发育的研究", ["将允许生产强效激素药物，旨在迫使奴隶经历青春期而不顾副作用。"], () => { V.pubertyHormones = 1; }, 30000 * pcSkillCheck));
				} else {
					App.Events.addNode(p, ["你缺乏资助强制青春期药物所需的声望"], "div", ["note"]);
				}
			} else {
				App.Events.addNode(p, ["制造机正在生产超强效激素药物，旨在强制奴隶经历青春期。"], "div");
			}
		}

		f.append(p);
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function diet() {
		const f = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "Dietary Upgrades");

		let p = document.createElement("p");

		if (V.feeder === 1) {
			if (V.dietXXY === 0) {
				if (V.rep > 3500 * pcSkillCheck) {
					p.append(upgrade("资助研发雌雄同体激素疗法的研究", ["将允许食堂供应特别调配的餐食，旨在促进雌雄同体者两性性征的发育。"], () => { V.dietXXY = 1; }, 10000 * pcSkillCheck));
				} else {
					App.Events.addNode(p, ["你的声望不足以资助雌雄同体激素的研究。"], "div", ["note"]);
				}
			} else {
				App.Events.addNode(p, ["食物合成机正在生产将在食堂供应的餐食，该食堂旨在促进扶她性欲的两个方面。"], "div");
			}
		} else {
			App.Events.addNode(p, ["喂食器无法充分调整奴隶的饮食，以调节激素来制作雌雄同体餐食。"], "div");
		}

		if (V.seePreg === 1) {
			if (V.feeder === 1) {
				if (V.reproductionFormula === 0) {
					if (V.rep > 10000 * pcSkillCheck) {
						p.append(upgrade("购买知名繁育者的饮食配方", ["将允许特别精炼的餐点在设计用来促进精力充沛的精子和健康怀孕的自助餐厅中供应。副作用可能包括双胞胎数量增加。"], () => { V.reproductionFormula = 1; }, 25000 * pcSkillCheck));
					} else {
						App.Events.addNode(p, ["你缺乏声望，无法获取繁育者的饮食调配方案。"], "div", ["note"]);
					}
				} else {
					App.Events.addNode(p, ["制造者正在生产促进精力充沛的精子和健康怀孕的餐点，供食堂供应。"], "div");
				}
			} else {
				App.Events.addNode(p, ["喂食器无法充分调整奴隶的饮食，以增强生殖能力。"], "div");
			}
		}

		if (V.cumProDiet === 0) {
			p.append(upgrade("购买食谱以鼓励精液生产", ["将允许在自助餐厅提供特别设计的餐食以促进cum的产生。"], () => { V.cumProDiet = 1; }, 5000 * pcSkillCheck));
		} else {
			App.Events.addNode(p, ["制造者正在生产用于在食堂中提供的餐点，旨在促进精液的分泌。"], "div");
		}

		if (V.seePreg === 1) {
			if (V.dietFertility === 0) {
				p.append(upgrade("购买促进排卵的配方", ["将允许在食堂供应特别设计的餐食，以促进奴隶的生育能力。"], () => { V.dietFertility = 1; }, 5000 * pcSkillCheck));
			} else if (V.dietFertility === 1) {
				App.Events.addNode(p, ["制造机正在生产将在食堂供应的餐食，这些餐食旨在促进奴隶的生育能力。"], "div");
			}
		}

		if (V.dietCleanse === 0) {
			p.append(upgrade("购买净化配方以减少致癌物积累", ["将允许在食堂供应特别设计的餐食，以抵消过度用药的影响。"], () => { V.dietCleanse = 1; }, 10000 * pcSkillCheck));
		} else if (V.dietCleanse === 1) {
			App.Events.addNode(p, ["制造机正在生产供餐厅供应的餐食，这些餐食旨在抵消过度用药并有益健康。它们闻起来很糟，尝起来比看起来更糟，但很健康。"], "div");
		}
		f.append(p);
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function pharma() {
		const f = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "Pharmacological Upgrades");

		let p = document.createElement("p");

		if (V.curativeUpgrade === 0 && V.rep > 6000 * pcSkillCheck) {
			p.append(upgrade("购买高级治疗药物数据", ["应能提高治疗的效果。"], () => { V.curativeUpgrade = 1; }, 25000 * pcSkillCheck));
		} else if (V.curativeUpgrade === 1) {
			App.Events.addNode(p, ["制造机正在生产高效治疗药剂。"], "div");
		}


		if (V.growthStim === 0 && V.rep > 6000 * pcSkillCheck) {
			p.append(upgrade("购买生长刺激剂数据", ["将允许制造药物，以促进奴隶身高的增长。"], () => { V.growthStim = 1; }, 20000 * pcSkillCheck));
		} else if (V.growthStim === 1) {
			App.Events.addNode(p, ["制造机能够生产生长刺激剂。"], "div");
		}

		if (V.aphrodisiacUpgradeRefine === 0 && V.rep > 6000 * pcSkillCheck) {
			p.append(upgrade("购买精制催情剂数据", ["将防止春药的大部分身体副作用。配方一旦更改便无法改回。"], () => { V.aphrodisiacUpgradeRefine = 1; }, 20000 * pcSkillCheck));
		} else if (V.aphrodisiacUpgradeRefine === 1) {
			App.Events.addNode(p, ["制造机正在生产激素效应有限的精制春药。"], "div");
		}

		if (V.aphrodisiacUpgrade === 0 && V.rep > 6000 * pcSkillCheck) {
			p.append(upgrade("购买春药戒断治疗数据", ["应能防止戒断的大部分负面影响。"], () => { V.aphrodisiacUpgrade = 1; }, 10000 * pcSkillCheck));
		} else if (V.aphrodisiacUpgrade === 1) {
			App.Events.addNode(p, ["制造机正在生产一种替代品，可保护奴隶免受催情剂戒断之苦。"], "div");
		}

		if (V.healthyDrugsUpgrade === 0) {
			if (V.injectionUpgrade !== 0 && V.curativeUpgrade === 1 && V.aphrodisiacUpgrade === 1) {
				if (V.rep >= 15000 * pcSkillCheck) {
					p.append(upgrade("资助研究无负面身体副作用的药物配方", ["将防止过量用药对你的奴隶造成负面影响。"], () => { V.healthyDrugsUpgrade = 1; }, 500000 * pcSkillCheck));
				} else {
					App.Events.addNode(p, ["你缺乏足够的声望来获取开发高级药物配方所需的技术。"], "div", ["note"]);
				}
			} else {
				App.Events.addNode(p, ["你必须先购买所有其他主要升级，才能研发高级药物配方。"], "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, ["制造机已升级，可优化你其他药物的结构，消除其不良副作用。"], "div");
		}

		if (V.arcologies[0].FSBodyPuristLaw === 1) {
			App.Events.addNode(p, ["制药制造机正与你身体纯净主义的巨构建筑合作，以减少药物的长期副作用。"], "div", ["note"]);
		}

		f.append(p);
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function fertility() {
		const f = new DocumentFragment();

		App.UI.DOM.appendNewElement("h2", f, "Fertility Focused Pharmacology");

		let p = document.createElement("p");

		if (V.seeHyperPreg === 1) {
			if (V.pregSpeedControl === 1) {
				App.Events.addNode(p, ["制造机正在生产极其复杂的妊娠控制剂。它们可用于控制妊娠速度，甚至暂时抑制分娩。"], "div");
			} else if (V.superFertilityDrugs === 1 && V.rep > 10000 * pcSkillCheck) {
				p.append(upgrade("资助怀孕速度控制方法的研究", ["资助地下研究实验室，开发控制怀孕进程的方法。"], () => {
					V.pregSpeedControl = 1;
					V.clinicSpeedGestation = 0;
				}, 200000 * pcSkillCheck));
			} else if (V.rep <= 10000 * pcSkillCheck) {
				App.Events.addNode(p, ["你缺乏所需的声望，无法联系地下研究实验室来开发控制怀孕进程的方法。"], "div", ["note"]);
			}
		} else if (V.birthsTotal > 10) {
			if (V.pregSpeedControl === 1) {
				App.Events.addNode(p, ["制造机正在生产极其复杂的妊娠控制剂。它们可用于控制妊娠速度，甚至暂时抑制分娩。"], "div");
			} else if (V.rep > 10000 * pcSkillCheck) {
				p.append(upgrade("资助怀孕速度控制方法的研究", ["资助地下研究实验室，开发控制怀孕进程的方法。"], () => {
					V.pregSpeedControl = 1;
					V.clinicSpeedGestation = 0;
				}, 200000 * pcSkillCheck));
			} else if (V.rep <= 10000 * pcSkillCheck) {
				App.Events.addNode(p, ["你缺乏所需的声望，无法联系地下研究实验室来开发控制怀孕进程的方法。"], "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, ["你缺乏处理怀孕奴隶的经验，而这正是说服地下研究实验室与你合作开发受控胎儿发育所必需的。"], "div", ["note"]);
		}

		if (V.superFertilityDrugs === 0 && V.rep > 2500 * pcSkillCheck && V.seeHyperPreg === 1) {
			p.append(upgrade("购买强效生育药物数据", ["应能提高受孕和多胎的几率。"], () => { V.superFertilityDrugs = 1; }, 20000 * pcSkillCheck));
		} else if (V.superFertilityDrugs === 1) {
			App.Events.addNode(p, ["制造机正在生产高效生育药剂。存在警告，涉及过量使用以及生育十个或更多孩子的情况。"], "div");
		}

		f.append(p);
		return f;
	}

	function futureSociety() {
		const f = new DocumentFragment();

		App.UI.DOM.appendNewElement("h2", f, "Future Societies Research");
		let p = document.createElement("p");

		if (V.ImplantProductionUpgrade === 1 && V.arcologies[0].FSTransformationFetishistDecoration >= 100) {
			if (V.arcologies[0].FSTransformationFetishistResearch === 0 && V.rep <= 5000 * pcSkillCheck) {
				App.Events.addNode(p, ["你的声望不足以获取实验性巨型植入物和弹性填充剂。"], "div", ["note"]);
			} else if (V.arcologies[0].FSTransformationFetishistResearch === 0) {
				p.append(upgrade("购买关于巨型植入物和弹性填充物的数据", ["将允许使用自动手术和填充剂制造巨型植入物，这些填充剂能够过度填充现有的可填充植入物。"], () => { V.arcologies[0].FSTransformationFetishistResearch = 1; }, 20000 * pcSkillCheck));
			} else if (V.arcologies[0].FSTransformationFetishistResearch > 0) {
				App.Events.addNode(p, ["制造机能够制作巨大的植入物，以及用于将现有植入物撑得过满的弹性填充剂。"], "div");
			}
		} else if (V.arcologies[0].FSTransformationFetishistResearch === 1) {
			App.Events.addNode(p, ["制造机能够制作巨大的植入物，以及用于将现有植入物撑得过满的弹性填充剂。"], "div");
		} else {
			App.Events.addNode(p, ["变形恋物癖专项研究不可用。"], "div", ["note"]);
		}

		if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
			App.Events.addNode(p, ["制造机已升级，可生产效力极强的生长药物。"], "div");
		} else if (V.arcologies[0].FSAssetExpansionistDecoration === 100) {
			if (V.rep >= 5000 * pcSkillCheck) {
				p.append(upgrade("资助无限生长药物配方的研究", ["将允许制造药物，把身材推向难以想象的尺寸。"], () => { V.arcologies[0].FSAssetExpansionistResearch = 1; }, 30000 * pcSkillCheck));
			} else {
				App.Events.addNode(p, ["你的声望不足以获取开发高级生长药物配方所需的研究。"], "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, ["资产扩张主义者的定向研究不可用。"], "div", ["note"]);
		}

		if (V.arcologies[0].FSSlaveProfessionalismResearch === 1) {
			App.Events.addNode(p, ["制造机已升级，可生产能稳步提高智力的化合物。"], "div");
		} else if (V.arcologies[0].FSSlaveProfessionalismDecoration === 100) {
			if (V.rep >= 5000 * pcSkillCheck) {
				p.append(upgrade("资助研发一种提升智力的化合物", ["将允许制造一种改善心智能力的药物。"], () => { V.arcologies[0].FSSlaveProfessionalismResearch = 1; }, 60000 * pcSkillCheck));
			} else {
				App.Events.addNode(p, ["你的声望不足以获取生产智力增强化合物所需的研究。"], "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, ["以奴隶专业性为重点的研究不可用。"], "div", ["note"]);
		}

		if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
			App.Events.addNode(p, ["制造机已升级，可生产缩小奴隶资产的药物。"], "div");
		} else if (V.arcologies[0].FSSlimnessEnthusiastDecoration === 100) {
			if (V.rep >= 5000 * pcSkillCheck) {
				p.append(upgrade("资助瘦身奴隶药物配方研究", ["将允许制造缩小资产的药物。"], () => { V.arcologies[0].FSSlimnessEnthusiastResearch = 1; }, 30000 * pcSkillCheck));
			} else {
				App.Events.addNode(p, ["你的声望不足以获取开发资产缩减药物配方所需的研究。"], "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, ["纤细爱好者专项研究不可用。"], "div", ["note"]);
		}

		if (V.arcologies[0].FSYouthPreferentialistResearch === 1) {
			App.Events.addNode(p, ["制造机已升级，可生产旨在抗衰老的极有效美容霜。"], "div");
		} else if (V.arcologies[0].FSYouthPreferentialistDecoration === 100) {
			if (V.rep >= 5000 * pcSkillCheck) {
				p.append(upgrade("资助旨在逆转衰老效果的护肤研究", ["将允许制作旨在让奴隶重焕青春的美容霜。"], () => { V.arcologies[0].FSYouthPreferentialistResearch = 1; }, 30000 * pcSkillCheck));
			} else {
				App.Events.addNode(p, ["你缺乏足够的声望，无法接触开发能让奴隶看起来重返青春的美容霜所需的研究。"], "div", ["note"]);
			}
		} else {
			App.Events.addNode(p, ["青年优先主义者重点研究不可用。"], "div", ["note"]);
		}

		if (V.arcologies[0].FSHedonisticDecadenceDecoration === 100) {
			if (V.arcologies[0].FSHedonisticDecadenceResearch === 0) {
				if (V.rep >= 5000 * pcSkillCheck) {
					p.append(upgrade("购买浓缩成型奴隶食品的配方", [`将允许生产各种熟悉形状和口味的固体奴隶食品。令人上瘾且有点肥腻。${(!FutureSocieties.isActive('FSDegradationist') ? "" : " 由于你的奴隶不配享用奢侈品，将会开发出一种改良配方，服用后几分钟内就会引发严重的胃痉挛。")}`], () => { V.arcologies[0].FSHedonisticDecadenceResearch = 1; }, 50000 * pcSkillCheck));
				} else {
					App.Events.addNode(p, ["你的声望不足以获取购买浓缩定型奴隶食物配方所需的研究。"], "div", ["note"]);
				}
			} else {
				let text = `制造者已升级为生产各种熟悉形状和口味的美味、极度上瘾的固体奴隶食物。虽然它们看起来和尝起来像真正的食物，但它们的质地完全不对。大量食用这些食物的奴隶很可能会持续增重。${(!FutureSocieties.isActive('FSDegradationist') ? "" : " Since your slaves don't deserve luxuries, all food crafted will cause severe stomach cramps minutes after ingestion. Coupled with their addictive nature, it ought to be quite torturous.")}`;
				if (V.arcologies[0].FSSlimnessEnthusiast > 50 && V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
					p.append(upgrade("Purchase diet recipes", ["将防止体重失控增长毁掉你苗条的奴隶。"], () => { V.arcologies[0].FSHedonisticDecadenceDietResearch = 1; }, 10000 * pcSkillCheck, text));
				} else if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 1) {
					App.Events.addNode(p, [text, "正在采用一种饮食配方来防止不必要的体重增加。"], "div");
				}
			}
		} else if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
			let text = `制造者已升级为生产各种熟悉形状和口味的美味、极度上瘾的固体奴隶食物。虽然它们看起来和尝起来像真正的食物，但它们的质地完全不对。大量食用这些食物的奴隶很可能会持续增重。${!FutureSocieties.isActive('FSDegradationist') ? "" : "Since your slaves don't deserve luxuries, all food crafted will cause severe stomach cramps minutes after ingestion. Coupled with their addictive nature, it ought to be quite torturous."}`;
			if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
				p.append(upgrade("Purchase diet recipes", [`会防止失控的意外体重增加毁掉你的${V.arcologies[0].FSSlimnessEnthusiast > 20 ? "slim " : ""}奴隶。`], () => { V.arcologies[0].FSHedonisticDecadenceDietResearch = 1; }, 10000 * pcSkillCheck));
			} else if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 1) {
				App.Events.addNode(p, [text, "正在采用一种饮食配方来防止不必要的体重增加。"], "div");
			}

			App.UI.DOM.appendNewElement("div", p, App.UI.DOM.link("取消奴隶固体食物生产", () => {
				V.arcologies[0].FSHedonisticDecadenceResearch = 0;
				V.merchantFSWares.push("HedonisticDecadenceResearch");
				refresh();
			}), "indent");
			App.Events.addNode(p, ["将<span class=\"noteworthy\">完全</span>移除这项研究。"]);
		} else {
			App.Events.addNode(p, ["享乐主义堕落方向的研究不可用。"], "div", ["note"]);
		}
		f.append(p);
		return f;
	}
};
