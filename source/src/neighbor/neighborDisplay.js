App.Neighbor = App.Neighbor || {};

/* 外交页中文名映射（FS / 方位 / 政体） */
App.Neighbor.FS_CN = {
	FSSupremacist: "种族至上主义", FSSubjugationist: "种族奴役主义",
	FSGenderRadicalist: "性别激进主义", FSGenderFundamentalist: "性别原教旨主义",
	FSDegradationist: "降级主义", FSPaternalist: "父权主义", FSBodyPurist: "身体纯净主义",
	FSTransformationFetishist: "改造癖", FSYouthPreferentialist: "幼龄偏好主义",
	FSMaturityPreferentialist: "成熟偏好主义", FSSlimnessEnthusiast: "苗条狂热",
	FSAssetExpansionist: "资产扩张主义", FSPastoralist: "畜牧主义",
	FSCummunism: "精液公社主义", FSPhysicalIdealist: "体魄理想主义",
	FSHedonisticDecadence: "享乐主义", FSChattelReligionist: "奴隶宗教主义",
	FSNull: "多元文化主义", FSIncestFetishist: "乱伦癖",
	FSRomanRevivalist: "罗马复兴主义", FSNeoImperialist: "新帝国主义",
	FSEgyptianRevivalist: "埃及复兴主义", FSEdoRevivalist: "江户复兴主义",
	FSArabianRevivalist: "阿拉伯复兴主义", FSChineseRevivalist: "中华复兴主义",
	FSAztecRevivalist: "阿兹特克复兴主义", FSAntebellumRevivalist: "战前复兴主义",
	FSRepopulationFocus: "人口增长主义", FSRestart: "优生主义",
	FSIntellectualDependency: "智力依赖主义", FSSlaveProfessionalism: "奴隶职业化主义",
	FSPetiteAdmiration: "娇小崇拜", FSStatuesqueGlorification: "高大崇拜",
	FSInfernal: "地狱主义", FSAscension: "飞升主义"
};
App.Neighbor.arcName = function (name) {
	if (typeof name === "string") {
		const m = /^Arcology X-(\d+)$/.exec(name);
		if (m) { return "生态穹顶 X-" + m[1]; }
	}
	return name;
};
App.Neighbor.fsName = function (fs) {
	return (App.Neighbor.FS_CN && App.Neighbor.FS_CN[fs]) || FutureSocieties.displayName(fs);
};
App.Neighbor.DIR_CN = {
	northwest: "西北", north: "北", northeast: "东北", west: "西",
	east: "东", southwest: "西南", south: "南", southeast: "东南", 0: "中心"
};
App.Neighbor.directionCN = function (dir) {
	if (dir === 0) { return "中心"; }
	return App.Neighbor.DIR_CN[dir] || String(dir);
};
App.Neighbor.GOV_CN = {
	"elected officials": "民选官员", "a committee": "一个委员会", "an oligarchy": "一小群显要",
	"your trustees": "你的受托人", "an individual": "一个个体", "your agent": "你的代理人",
	"a corporation": "一家公司"
};
App.Neighbor.govCN = function (gov) {
	return App.Neighbor.GOV_CN[gov] || "直接民主";
};

App.Neighbor.Display = class {
	/** Create a neighbor display controller
	 * @param {function(number):void} onSelection function to be called when selection changes
	 */
	constructor(onSelection) {
		this.containerID = "neighbor-display";
		this._onSelection = onSelection;
	}

	/** Render the neighbor display to DOM
	 * @returns {Element}
	 */
	render() {
		const container = App.UI.DOM.makeElement("div", null, ["margin-top"]);
		container.id = this.containerID;

		function makeSortLink(/** @type {string} */ title, /** @type {string} */ mode) {
			if (V.neighborDisplay === mode) {
				return document.createTextNode(title);
			} else {
				return App.UI.DOM.link(title, () => { V.neighborDisplay = mode; this.rerender(); } );
			}
		}

		container.append("邻居显示方式：");
		container.appendChild(App.UI.DOM.generateLinksStrip([
			makeSortLink.call(this, "按编号列出", "list"),
			makeSortLink.call(this, "按名称列出", "list-name"),
			makeSortLink.call(this, "城市网格", "grid")
		]));

		// pick a mode
		if (V.neighborDisplay === "grid") {
			container.appendChild(this._renderGrid());
		} else if (V.neighborDisplay === "list-name") {
			container.appendChild(this._renderListName());
		} else { // default if V.neighborDisplay is unset for some reason; canonically "list"
			container.appendChild(this._renderListID());
		}
		return container;
	}

	/** Refresh an existing neighbor display list */
	rerender() {
		$(`#${this.containerID}`).replaceWith(this.render());
		this.select(V.temp.activeArcologyIdx);
	}

	/** Render the display as a list, sorted by ID
	 * @returns {Element}
	 */
	_renderListID() {
		const container = App.UI.DOM.makeElement("div", null, ["neighbor-container", "neighbor-container-list"]);

		for (let i = 0; i < V.arcologies.length; ++i) {
			this._renderCell(container, i);
		}

		return container;
	}

	/** Render the display as a list, sorted by name
	 * @returns {Element}
	 */
	_renderListName() {
		const container = App.UI.DOM.makeElement("div", null, ["neighbor-container", "neighbor-container-list"]);

		const arcologyNames = V.arcologies.map((a) => a.name).sort((a, b) => a.localeCompare(b));
		for (const name of arcologyNames) {
			this._renderCell(container, V.arcologies.findIndex((a) => a.name === name));
		}

		return container;
	}

	/** Render the display as a grid
	 * @returns {Element}
	 */
	_renderGrid() {
		const container = App.UI.DOM.makeElement("div", null, ["neighbor-container", "neighbor-container-grid"]);

		const directionToIndex = (dir) => V.arcologies.findIndex((a) => a.direction === dir);
		for (const dir of [ "northwest", "north", "northeast", "west", 0, "east", "southwest", "south", "southeast" ]) {
			this._renderCell(container, directionToIndex(dir));
		}

		return container;
	}

	/** Render a single cell to the display
	 * @param {Element} container
	 * @param {number} arcID
	 */
	_renderCell(container, arcID) {
		const arcology = V.arcologies[arcID];

		/** render styled text with a tooltip
		 * @param {string} text
		 * @param {string} tooltipText
		 * @param {string} className
		 * @returns {HTMLSpanElement}
		 */
		function withTooltip(text, tooltipText, className) {
			let res = App.UI.DOM.makeElement("span", text, ["has-tooltip", className]);
			tippy(res, {content: tooltipText});
			return res;
		}

		/** @param {function(): void} selectLambda */
		function nameFrag(selectLambda) {
			return App.UI.DOM.makeElement("div", App.UI.DOM.link(App.Neighbor.arcName(arcology.name), selectLambda), "name");
		}

		function govGSPFrag() {
			let frag = document.createDocumentFragment();
			let gov;
			if (arcID === 0) {
				gov = App.UI.DOM.appendNewElement("div", frag, "你的生态建筑； ");
			} else {
				gov = App.UI.DOM.appendNewElement("div", frag, App.Neighbor.govCN(arcology.government) + '；');
			}
			const estimatedGSP = Math.trunc(0.1 * arcology.prosperity * App.Utils.economicUncertainty(arcID));
			App.UI.DOM.appendNewElement("span", gov, cashFormat(estimatedGSP) + " 百万GSP", "cash");
			return frag;
		}

		function fsFrag() {
			let frag = document.createDocumentFragment();
			frag.appendChild(document.createTextNode("思潮："));
			const FSes = FutureSocieties.activeFSes(arcology);
			if (arcID === 0) {
				for (const fs of FSes) {
					frag.appendChild(withTooltip("⯁", App.Neighbor.fsName(fs), "steelblue"));
				}
			} else {
				const diplomatic = FutureSocieties.diplomaticFSes(arcology, V.arcologies[0]);
				for (const fs of FSes) {
					let style = "white";
					if (diplomatic.shared.includes(fs)) {
						style = "steelblue";
					} else {
						const conflict = diplomatic.conflicting.find((f) => f[0] === fs);
						if (conflict) {
							style = "red";
						}
					}
					frag.appendChild(withTooltip("⯁", App.Neighbor.fsName(fs), style));
				}
			}
			return App.UI.DOM.makeElement("div", frag);
		}

		function ownershipFrag() {
			let frag = document.createDocumentFragment();
			const owned = arcID === 0 || arcology.government === "your trustees" || arcology.government === "your agent";
			const yourPercent = arcID === 0 ? `${arcology.ownership}%` : `${arcology.PCminority}%`;
			const hostilePercent = owned ? `${arcology.minority}%` : `${arcology.ownership}%`;
			const challengerPercent = owned ? null : `${arcology.minority}%`;
			const publicPercent = `${100 - (arcology.ownership + arcology.minority + arcology.PCminority)}%`;
			App.UI.DOM.appendNewElement("li", frag, withTooltip(yourPercent, "你的持股", "steelblue"));
			if (arcID !== 0) {
				App.UI.DOM.appendNewElement("li", frag, withTooltip(publicPercent, "公共持股", "yellow"));
			}
			if (challengerPercent) {
				App.UI.DOM.appendNewElement("li", frag, withTooltip(challengerPercent, "少数挑战者持股", "orange"));
			}
			App.UI.DOM.appendNewElement("li", frag, withTooltip(hostilePercent, "敌对持股", "red"));
			return App.UI.DOM.makeElement("ul", frag, "choices-strip");
		}

		let frag = document.createDocumentFragment();
		let classNames = ["neighbor-item"];
		if (!arcology) {
			// empty block
			classNames.push("neighbor-item-empty");
		} else {
			frag.appendChild(nameFrag(() => this.select(arcID)));
			frag.appendChild(govGSPFrag());
			frag.appendChild(fsFrag());
			frag.appendChild(ownershipFrag());
			if (arcID === 0) {
				classNames.push("neighbor-item-self");
			} else if (arcology.government === "your trustees" || arcology.government === "your agent") {
				classNames.push("neighbor-item-owned");
			} else if (arcology.rival) {
				classNames.push("neighbor-item-rival");
			} else {
				classNames.push("neighbor-item-unowned");
			}
		}

		const element = App.UI.DOM.appendNewElement("div", container, frag, classNames);
		element.id = `neighbor-cell-${arcID}`;
	}

	/** Set the selection to a particular arcology
	 * @param {number} arcID
	 */
	select(arcID) {
		const elementID = `#neighbor-cell-${arcID}`;

		$("div[id^='neighbor-cell']").each((i, e) => { $(e).removeClass("neighbor-item-selected"); });
		$(elementID).addClass("neighbor-item-selected");

		this._onSelection(arcID);
	}
};
