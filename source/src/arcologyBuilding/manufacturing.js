App.Arcology.Cell.Manufacturing = class extends App.Arcology.Cell.BaseCell {
	/**
	 * @param {number} owner
	 * @param {string} type
	 */
	constructor(owner, type = "Manufacturing") {
		super(owner);
		this.type = type;
	}

	static get cellName() {
		return "Manufacturing";
	}

	/**
	 * @returns {string}
	 */
	get colorClass() {
		switch (this.type) {
			case "Manufacturing":
				return "manufacturing";
			case "Dairy":
				return "dairy";
			case "Farmyard":
				return "farmyard";
			case "Barracks":
				return "barracks";
			case "Weapon Manufacturing":
				return "weaponsManufacturing";
			case "Pens":
				return "pens";
			case "Sweatshops":
				return "sweatshops";
			default:
				return super.colorClass;
		}
	}

	/**
	 * @override
	 * @returns {string}
	 */
	get name() {
		return this.type;
	}

	/**
	 * @returns {boolean}
	 */
	isBaseType() {
		return this.type === "Manufacturing";
	}

	/**
	 * @param {Array<number>} path
	 * @returns {Node}
	 */
	cellContent(path) {
		switch (this.type) {
			case "Dairy":
				return App.Arcology.facilityCellContent(App.Entity.facilities.dairy);
			case "Farmyard":
				return App.Arcology.facilityCellContent(App.Entity.facilities.farmyard);
			case "Manufacturing":
			case "Pens":
			case "Sweatshops":
				return App.Arcology.getCellLinkFromPath(path, this.type);
			case "Barracks":
				return App.UI.DOM.passageLink("Barracks", "Barracks");
			case "Weapon Manufacturing":
				return App.UI.DOM.passageLink("Weapons Manufacturing", "Weapons Manufacturing");
			default:
				return App.UI.DOM.makeElement("span", `错误：无效类型：${this.type}`, ["error"]);
		}
	}

	/**
	 * @returns {string|Node}
	 * @protected @override
	 */
	_setting() {
		let r = "";

		switch (this.type) {
			case "Manufacturing":
				r = "出租给各类租户用于制造业用途";
				if (this.owner === 1) {
					r += ". 你控制着生态建筑群的这一部分，所有这些租户都向你付租金";
				}
				break;
			case "Sweatshops":
				if (this.owner === 1) {
					r = "专为低贱奴隶从事的劳动密集型制造而设计";
				} else {
					r = "出租给各类租户用于制造业用途";
				}
				break;
			case "Pens":
				r = "专为付费主人容纳数百名奴隶而设计";
				if (this.owner === 1) {
					r += ". 你控制这部分生态建筑群。如果你拥有杂役奴隶，他们会被安置在这里；否则，未使用的空间将出租给其他奴隶经纪人";
				}
				break;
		}

		if (this.owner === 1) {
			return `这是生态建筑服务区中的一个空间，${r}。`;
		}
		return `这是生态建筑服务区中的一个私有空间，${r}。`;
	}

	/**
	 * @param {*} containingBuilding
	 * @returns {Node}
	 * @protected @override
	 */
	_body(containingBuilding) {
		const fragment = document.createDocumentFragment();

		const pensDOM = pens(this);
		if (pensDOM !== null) {
			fragment.append(pensDOM);

			const p = document.createElement("p");
			p.append(upgrades(this));
			fragment.append(p);
		} else {
			fragment.append(upgrades(this));
		}

		return fragment;

		/**
		 * @param {App.Arcology.Cell.Manufacturing} thisCell this is apparently undefined inside???
		 * @returns {null|HTMLParagraphElement}
		 */
		function pens(thisCell) {
			if (thisCell.type !== "Pens") {
				return null;
			}

			const paragraph = document.createElement("p");

			const popCap = menialPopCap();
			paragraph.append(App.UI.DOM.makeElement("div", popCap.text),
				App.UI.DOM.makeElement("div", `你总共能够亲自安置${num(popCap.value)}名低等奴隶。`));

			if (V.menials + V.menialBioreactors + V.fuckdolls > 0) {
				let r = "You own ";
				let list = [];
				if (V.menials > 0) {
					list.push(numberWithPluralOne(V.menials, "menial slave"));
				}
				if (V.menialBioreactors > 0) {
					list.push(numberWithPluralOne(V.menialBioreactors, "standard bioreactor"));
				}
				if (V.fuckdolls > 0) {
					list.push(numberWithPluralOne(V.fuckdolls, "standard Fuckdoll"));
				}

				r += `${toSentence(list)}, `;

				if (V.menials + V.menialBioreactors + V.fuckdolls > 500) {
					r += "partially ";
				}

				r += "安置在这个区域。";

				if (V.menials > 0 && sweatshopCount() > 0) {
					r += ` 简单的劳工奴隶在 ${V.arcologies[0].name} 的血汗工厂里劳作，只在这里睡觉。`;
				}
				if (V.fuckdolls > 0 && V.arcade > 0) {
					r += `卑微的 Fuckdolls 被无休止地循环使用 ${V.arcadeName}。他们被束缚在那里，被公众使用，直到他们的孔不再有吸引力，然后被送回这里休息，直到它们再次紧致。`;
				}
				if (V.menialBioreactors && V.dairyUpgradeMenials) {
					r += ` 每当${V.dairyName}里有空位时，低等的生物反应器就会从这里被取出并拘束在那里，由${V.dairyName}强大的接口装置榨取它们有用的体液，并大量供给它们，以便它们生产更多。`;
				}

				paragraph.append(r);
			}

			return paragraph;
		}

		/**
		 * @param {App.Arcology.Cell.Manufacturing} thisCell
		 * @returns {DocumentFragment}
		 */
		function upgrades(thisCell) {
			const fragment = document.createDocumentFragment();
			const cost = Math.trunc(10000 * V.upgradeMultiplierArcology);

			if (V.dairy === 0) {
				fragment.append(thisCell._makeExternalUpgrade(
					`建造乳品厂，以工业化规模挤取奴隶的奶`,
					() => {
						V.dairy = 5;
						thisCell.type = "Dairy";
					}, cost, "Dairy", [`将产生维护费用`]
				));
			}

			if (V.farmyard === 0 && V.experimental.farmyard) {
				fragment.append(thisCell._makeExternalUpgrade(
					`建造一座农业设施，为你的生态建筑种植食物并饲养动物`,
					() => {
						V.farmyard = 5;
						thisCell.type = "Farmyard";
					}, cost, "Farmyard", [`将产生维护费用`]
				));
			}

			if (V.mercenaries) {
				if (V.barracks !== 1) {
					fragment.append(thisCell._makeExternalUpgrade(
						`建造一座兵营来妥善安置你的雇佣兵`,
						() => {
							V.barracks = 1;
							thisCell.type = "Barracks";
						}, cost, "Barracks", [`将降低雇佣兵维护费用`]
					));
				}
			}

			if (V.secExpEnabled > 0 && !V.SecExp.buildings.weapManu) {
				fragment.append(thisCell._makeExternalUpgrade(
					`将该区域转为武器制造`,
					() => {
						App.Mods.SecExp.weapManu.Init();
						thisCell.type = "Weapon Manufacturing";
					}, cost, "Weapons Manufacturing", [`每周将提供收入`]
				));
			}

			if (thisCell.type !== "Pens") {
				fragment.append(thisCell._makeInternalUpgrade(
					`改建为圈栏，以增加可容纳的苦役奴隶数量`,
					() => {
						thisCell.type = "Pens";
					}, cost, containingBuilding
				));
			}

			if (thisCell.type !== "Sweatshops") {
				fragment.append(thisCell._makeInternalUpgrade(
					`将这些设施改为使用低贱奴隶的劳动力`,
					() => {
						thisCell.type = "Sweatshops";
					}, cost, containingBuilding
				));
			}

			if (thisCell.type !== "Manufacturing") {
				fragment.append(thisCell._makeInternalUpgrade(
					`将此扇区恢复为标准制造业`,
					() => {
						thisCell.type = "Manufacturing";
					}, cost, containingBuilding
				));
			}

			return fragment;
		}
	}

	/**
	 * @returns {boolean}
	 */
	canBeSold() {
		return ["Manufacturing", "Sweatshops", "Pens"].includes(this.type);
	}

	static _cleanupConfigScheme(config) {
		super._cleanupConfigScheme(config);
		// BC code
	}

	/** @returns {App.Arcology.Cell.Manufacturing} */
	clone() {
		return (new App.Arcology.Cell.Manufacturing(this.owner))._init(this);
	}

	get className() {
		return "App.Arcology.Cell.制造业";
	}
};
