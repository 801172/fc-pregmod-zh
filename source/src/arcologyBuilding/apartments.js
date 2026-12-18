App.Arcology.Cell.Apartment = class extends App.Arcology.Cell.BaseCell {
	/**
	 * @param {number} owner
	 * @param {number} type
	 */
	constructor(owner, type = 2) {
		super(owner);
		this.type = type;
	}


	static get cellName() {
		return "Apartments";
	}

	/**
	 * @returns {string}
	 */
	get colorClass() {
		switch (this.type) {
			case 1:
				return "luxuryApartments";
			case 2:
				return "apartments";
			case 3:
				return "denseApartments";
			default:
				return super.colorClass;
		}
	}

	/**
	 * @override
	 * @returns {string}
	 */
	get name() {
		switch (this.type) {
			case 1:
				return "Luxury Apartments";
			case 2:
				return "Apartments";
			case 3:
				return "Dense Apartments";
			default:
				return super.name;
		}
	}

	/**
	 * @param {Array<number>} path
	 * @returns {Node}
	 */
	cellContent(path) {
		return App.Arcology.getCellLinkFromPath(path, this.name);
	}

	/**
	 * @returns {string|Node}
	 * @override @protected
	 */
	_setting() {
		let r = "";

		switch (this.type) {
			case 1:
				r = "经改良以供自由城邦最富有的公民居住";
				break;
			case 2:
				r = "居住着财富与社会地位各异的市民";
				break;
			case 3:
				r = "经过改造，可供尽可能多的市民密集居住";
				break;
		}

		if (this.owner === 1) {
			r = `这是生态建筑居住区的一个区域，${r}。你控制着生态建筑的这一部分，所有这些租户都向你支付租金。`;
		} else {
			r = `这是生态建筑居住区中的一个私有区域，${r}。`;
		}

		return r;
	}

	/**
	 * @returns {Node}
	 * @override @protected
	 */
	_body(containingBuilding) {
		const fragment = document.createDocumentFragment();

		const cost = 10000 * V.upgradeMultiplierArcology;

		if (this.type !== 3) {
			fragment.append(this._makeInternalUpgrade(
				`升级这片公寓区，以尽可能密集地容纳更多市民`,
				() => { this.type = 3; }, cost, containingBuilding));
		}

		if (this.type !== 1) {
			fragment.append(this._makeInternalUpgrade(
				`改善该区域的公寓，供自由城最富有的市民入住`,
				() => { this.type = 1; }, cost, containingBuilding));
		}

		if (this.type !== 2) {
			fragment.append(this._makeInternalUpgrade(
				`将该区域恢复为标准混合住宅`,
				() => { this.type = 2; }, cost, containingBuilding));
		}

		return fragment;
	}

	/**
	 * @returns {boolean}
	 */
	canBeSold() {
		return true;
	}

	static _cleanupConfigScheme(config) {
		super._cleanupConfigScheme(config);
		// BC code
	}

	/** @returns {App.Arcology.Cell.Apartment} */
	clone() {
		return (new App.Arcology.Cell.Apartment(this.owner))._init(this);
	}

	get className() { return "公寓"; }
};
