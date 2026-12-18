App.UI.organFarm = function() {
	const node = new DocumentFragment();
	const PCSkillCheck = Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier);

	App.UI.DOM.appendNewElement("h1", node, "The Organ Farm");

	const status = {
		1: "器官农场运转顺利。它可以培育定制器官，供植入奴隶体内。如果你获得制造它们所需的数据，它就能轻松生产出改造变体。",
		2: "器官农场运转顺利。它可以快速培育定制器官以植入奴隶体内，不过会有副作用。如果你获得制造改良变体所需的数据，它也能轻易生产这些变体。",
		3: "器官农场运转顺利。它可以快速培育定制器官，用于植入奴隶体内。如果你获得必要的数据，它也能轻松生产改造变体。"
	};

	App.UI.DOM.appendNewElement('div', node, App.Ratings.numeric(status, V.organFarmUpgrade), ['scene-intro']);

	/**
	 * @param {string} note
	 * @param {ParentNode} parentNode
	 */
	const appendNote = (note, parentNode) => {
		App.UI.DOM.appendNewElement("div", parentNode, note, "note");
	};

	/**
	 * @param {string} message
	 * @param {ParentNode} [parentNode]
	 */
	const upgradeImpossible = (message, parentNode) => {
		appendNote(message, parentNode ?? node);
	};

	/**
	 * @param {ParentNode} node
	 * @param {number} reputationReqBase
	 * @param {string} label
	 * @param {string[]} notes
	 * @param {number} costsBase
	 * @param {function(): void} handler
	 * @param {string} lackRepSubject
	 */
	const upgradeOption = (node, reputationReqBase, label, notes, costsBase, handler, lackRepSubject = '') => {
		if (V.rep < reputationReqBase * PCSkillCheck) {
			upgradeImpossible(`你的声望不足以${lackRepSubject}。`, node);
		} else {
			node.appendChild(makePurchase(label, costsBase * PCSkillCheck, "capEx", {
				notes,
				handler,
			}));
		}
	};

	if (V.organFarmUpgrade < 3 && V.rep <= 10000 * PCSkillCheck) {
		upgradeImpossible("你的声望不足以获取实验性器官农场的零件。");
	} else if (V.dispensary === 0 && V.organFarmUpgrade === 2) {
		upgradeImpossible("完善的器官农场需要一台升级版药物制造机。");
	} else if (V.dispensary === 0 && V.organFarmUpgrade === 1) {
		upgradeImpossible("需要一台药物合成器来为加速器官农场生产化学物质。");
	} else if (V.dispensaryUpgrade === 0 && V.organFarmUpgrade === 2) {
		upgradeImpossible("药物制造机必须升级，才能生产完善后的器官农场所需的药物。");
	} else if (V.organs.length > 0) {
		upgradeImpossible("器官农场在使用中时无法升级。");
	} else if (V.rep > 10000 * PCSkillCheck) {
		if (V.organFarmUpgrade === 2) {
			upgradeOption(node, 10_000, "将器官农场升级为尖端型号",
				["将使器官农场能够快速培育器官，而不会危及植入者的健康。"],
				150_000, () => { V.organFarmUpgrade = 3; },
				""
			);
		} else if (V.organFarmUpgrade === 1) {
			upgradeOption(node, 10_000, "用实验性生长加速器升级器官农场",
				["将允许器官农场快速培育器官。植入的器官可能引发健康问题。"],
				75_000, () => { V.organFarmUpgrade = 2; },
				""
			);
		}
	}

	if (V.youngerOvaries > 0) {
		App.UI.DOM.appendNewElement("div", node, "器官农场能够为绝经后的奴隶培育有生育能力的卵巢。");
	} else {
		upgradeOption(node, 10_000, "购买为绝经奴隶克隆可生育卵巢的设计",
			["可使绝经奴隶长出更年轻、有生育能力的卵巢。恢复的生育能力最多只能维持几年。"],
			30_000, () => { V.youngerOvaries = 1; },
			"获取为绝经期奴隶克隆可生育卵巢的设计方案"
		);
	}

	if (V.immortalOvaries > 0) {
		App.UI.DOM.appendNewElement("div", node, "器官农场能够培育永远不会经历更年期的转基因卵巢。");
	} else if (V.immortalityFormula > 0 && V.youngerOvaries > 0) {
		upgradeOption(node, 10_000, "资助将永生配方应用于卵巢的研究",
			["将允许转基因卵巢生长，这些卵巢不断再生卵泡，因此永远不会经历绝经。只要身体保持年轻，它就会保持生育能力。"],
			1_000_000, () => { V.immortalOvaries = 1; },
			"资助不朽项目中更多聚焦生育的研究"
		);
	} else if (V.immortalityFormula > 0) {
		appendNote("你必须先获得克隆更年轻卵巢的设计图，才能研究卵巢永生。", node);
	} // invisible without immortality formula

	if (V.asexualReproduction === 1) {
		App.UI.DOM.appendNewElement("div", node, "器官农场能够培育经过改造、可自我受精的成对卵巢。");
	}

	if (V.seePreg !== 0 && V.seeBestiality === 1 && V.experimental.animalOvaries === 1) {
		if (V.animalOvaries < 1) {
			appendNote("你缺少为奴隶克隆动物卵巢所需的设计图。", node);
		} else {
			App.UI.DOM.appendNewElement('div', node, "器官农场能够为奴隶培育动物卵巢。");
		}

		if (V.animalTesticles < 1) {
			appendNote("你缺少为奴隶克隆动物睾丸所需的设计图。", node);
		} else {
			App.UI.DOM.appendNewElement("div", node, "器官农场能够为奴隶培育动物睾丸。");
		}

		if (V.arcologies[0].FSGenderRadicalistResearch === 1) {
			if (V.animalMpreg < 1) {
				appendNote("你缺少用于克隆动物肛门子宫和卵巢以供奴隶使用的必要设计。", node);
			} else {
				App.UI.DOM.appendNewElement("div", node, "这个器官农场能够为奴隶培育动物的肛门子宫和卵巢。");
			}
		}
	}

	App.UI.DOM.appendNewElement("h2", node, "Organ Production");
	App.UI.DOM.appendNewElement("p", node, App.Medicine.OrganFarm.currentlyGrowing());

	App.UI.DOM.appendNewElement("h2", node, "Future Societies Research");

	if (V.seePreg !== 0) {
		if (V.arcologies[0].FSGenderRadicalistDecoration === 100) {
			if (V.arcologies[0].FSGenderRadicalistResearch === 0) {
				upgradeOption(node, 10_000, "资助研发男性怀孕方法的研究",
					["将允许克隆和生产肛门子宫和卵巢。"],
					50_000, () => { V.arcologies[0].FSGenderRadicalistResearch = 1; },
					"获取开发肛门子宫和卵巢所需的研究"
				);
			} else {
				App.UI.DOM.appendNewElement("div", node, "器官农场已升级，获得了改造子宫和卵巢的图纸。");
			}
		} else {
			appendNote("性别激进主义专项研究不可用。", node);
		}
	}
	return node;
};
