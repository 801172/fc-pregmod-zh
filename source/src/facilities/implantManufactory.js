App.UI.implantManufactory = function() {
	const node = new DocumentFragment();

	const PCSkillCheck = Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier);

	/**
	 * @param {ParentNode} node
	 * @param {number} reputationReqBase
	 * @param {string} label
	 * @param {string[]} notes
	 * @param {number} costsBase
	 * @param {function(): void} handler
	 * @param {string} [lackRepSubject]
	 */
	const upgradeOption = (node, reputationReqBase, label, notes, costsBase, handler, lackRepSubject = '') => {
		const lackRepText = () => lackRepSubject ? lackRepSubject : `access ${label}`;

		if (V.rep < reputationReqBase * PCSkillCheck) {
			App.UI.DOM.appendNewElement('div', node, `你的声望不足以${lackRepText()}。`, ['note']);
		} else {
			node.appendChild(makePurchase(`Purchase ${label}`, costsBase * PCSkillCheck, "capEx", {
				notes,
				handler,
			}));
		}
	};

	App.UI.DOM.appendNewElement("h1", node, "The Implant Manufactory");

	App.UI.DOM.appendNewElement("p", node, `植入体工厂运转顺畅。它能廉价生产高级植入体，使你不再依赖外部来源获取特种植入体。如果你获得建造更复杂植入体所需的图纸，它也能轻松生产这些植入体。`, ["scene-intro"]);

	App.UI.DOM.appendNewElement("h2", node, "Implant Production");

	App.UI.DOM.appendNewElement("div", node, "该工厂能够生产定制的可填充植入物。");

	if (V.meshImplants > 0) {
		App.UI.DOM.appendNewElement("div", node, "该工厂能够生产支撑性网状乳房植入物");
	} else {
		upgradeOption(node, 10_000, "支持性网状乳房植入物的计划", ["将允许构建有机且支撑性的乳房植入物网格。"],
			40_000, () => { V.meshImplants = 1; });
	}

	if (V.UterineRestraintMesh === 1) {
		App.UI.DOM.appendNewElement("div", node, "制造厂能够生产支撑性网状子宫植入物。");
	}

	if (V.bellyImplants === 0) {
		upgradeOption(node, 2000, "可填充腹部植入物的示意图", ["将允许为自动手术建造可填充的腹部植入物。"],
			30_000, () => { V.bellyImplants = 1; },
			"获取可填充腹部植入物的实验性设计图");
	} else if (V.bellyImplants > 0) {
		App.UI.DOM.appendNewElement("div", node, "该工厂能够制作可填充的腹部植入物。");
		if (V.bellyImplants === 1 && V.cervixImplants === 0) { /* show only after belly implants already researched */
			/* nanotech like technology much more impressive and costly than simple implant */
			upgradeOption(node, 6000, "宫颈过滤微型泵的示意图", ["将允许使用自动手术为可填充的腹部植入物建造宫颈过滤微泵。"],
				70_000, () => { V.cervixImplants = 1; },
				"获取用于腹部植入物的实验性宫颈过滤微型泵原理图");
		} else if (V.cervixImplants === 1) {
			App.UI.DOM.appendNewElement("div", node, "制造厂能够为可填充的腹部植入物制造宫颈过滤微型泵。");
			upgradeOption(node, 8_000, "直肠过滤微型泵的转换套件", ["将允许使用自动手术构建类似子宫颈的肛门微型泵。"],
				60_000, () => { V.cervixImplants = 2; },
				"获取直肠过滤微泵的改装套件"
			);
		} else if (V.cervixImplants > 1) {
			App.UI.DOM.appendNewElement("div", node, "制造厂能够制作用于可填充腹部植入物的宫颈和直肠过滤微型泵。");
		}
		if (V.cervixImplantUpgrade !== 1 && V.cervixImplants > 0) {
			upgradeOption(node, 6000, "micropump system extension", ["将允许升级微型泵，以便将填充物转移到其他可填充植入物中"],
				120000, () => { V.cervixImplantUpgrade = 1; },
				"获取填充物循环系统的设计图"
			);
		} else if (V.cervixImplantUpgrade) {
			App.UI.DOM.appendNewElement("div", node, "制造厂能够制作一套由管道和泵组成的网络，可将惰性填充物输送到可填充植入物中。");
		}
	}

	if (V.seePreg !== 0) {
		App.UI.DOM.appendNewElement("h2", node, "Fertility Implants");

		if (V.fertilityImplant === 1) {
			App.UI.DOM.appendNewElement("div", node, "制造厂能够制作增强卵巢生育能力的植入物。");
		} else {
			upgradeOption(node, 3_000, "增强生育力的卵巢植入物", ["将允许建造促使排卵时释放多枚卵子的植入物。"],
				10_000, () => { V.fertilityImplant = 1; },
				"获取促进生育的卵巢植入物"
			);
		}

		if (V.sympatheticOvaries === 1) {
			App.UI.DOM.appendNewElement("div", node, "制造厂能够制作同步卵子释放的植入物。");
		}

		if (V.seeHyperPreg === 1 && V.seeExtreme === 1) {
			if (V.permaPregImplant === 0) {
				upgradeOption(node, 4_000, "实验性可植入怀孕发生器的设计图", ["将允许建造强制永久怀孕的植入物。"],
					40_000, () => { V.permaPregImplant = 1; },
					"获取实验性怀孕生成器的图纸");
			} else if (V.permaPregImplant > 0) {
				App.UI.DOM.appendNewElement("div", node, "制造厂能够制造妊娠发生器。");
			}
			if (V.PGHack === 1) {
				App.UI.DOM.appendNewElement("div", node, "制造厂已生产出破解基础妊娠发生器植入物固件所需的工具，供远程手术使用。");
			}
		}
	}

	App.UI.DOM.appendNewElement("h2", node, "Fluid Production Implants");

	if (V.prostateImplants !== 1) {
		upgradeOption(node, 3_000, "增强射精的前列腺植入物方案",
			["将允许建造一种前列腺植入物，旨在刺激体液分泌以实现大量射精。当心渗漏和脱水。"],
			30_000, () => { V.prostateImplants = 1; },
			"获取前列腺植入物的设计图"
		);
	} else if (V.prostateImplants > 0) {
		App.UI.DOM.appendNewElement("div", node, "工厂能够生产增强射精的前列腺植入物。");
	}
	return node;
};
