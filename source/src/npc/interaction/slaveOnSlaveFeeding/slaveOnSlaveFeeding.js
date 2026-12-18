/**
 * Choose which slave will feed the selected slave
 * @param {FC.SlaveState} slave
 */
App.UI.SlaveInteract.slaveOnSlaveFeedingSelection = function(slave) {
	const el = document.createElement("span");
	el.id = "scene";

	el.append(intro());

	tabs();

	return el;

	function intro() {
		const el = new DocumentFragment();
		const {his} = getPronouns(slave);

		App.UI.DOM.appendNewElement("div", el, `${slave.slaveName}已准备好饮用${his}的填充物；现在你必须选择一名能够产出所需量乳汁或精液的奴隶。`);
		App.UI.DOM.appendNewElement("h2", el, "选择一名符合条件的奴隶担任酒保");
		return el;
	}

	/**
	 * @param {FC.InflationLiquid} inflationType
	 * @returns {DocumentFragment}
	 */
	function slaveChoice(inflationType) {
		const el = new DocumentFragment();
		const twoLiterSlaves = [];
		const fourLiterSlaves = [];
		const eightLiterSlaves = [];
		const {he, his} = getPronouns(slave);

		const table = document.createElement("table");
		table.classList.add("奴隶之间的哺乳");

		const header = table.createTHead();
		table.append(header);
		el.append(table);

		const columnNames = ["2 Liter", "4 Liter", "8 Liter"];
		for (const name of columnNames) {
			header.append(App.UI.DOM.makeElement("th", name));
		}

		for (const tapSlave of getSlaves().values()) {
			let output;
			if (inflationType === "milk") {
				output = (tapSlave.lactation > 0) ? milkLoad(tapSlave) : 0;
			} else if (inflationType === "cum") {
				output = (tapSlave.balls > 0 && tapSlave.dick > 0 && tapSlave.chastityPenis !== 1) ? cumLoad(tapSlave) : 0;
			} else {
				throw Error(`未找到 inflationType "${inflationType}"`);
			}
			if (tapSlave.ID !== slave.ID && (inflationType !== "milk" || tapSlave.nipples !== "fuckable")) {
				if (output >= 2) {
					twoLiterSlaves.push(createTapLink(tapSlave, 1, inflationType));
					if (output >= 4 && slave.pregKnown === 0) {
						fourLiterSlaves.push(createTapLink(tapSlave, 2, inflationType));
						if (output >= 8) {
							eightLiterSlaves.push(createTapLink(tapSlave, 3, inflationType));
						}
					}
				}
			}
		}

		if (twoLiterSlaves.length === 0) {
			twoLiterSlaves.push(App.UI.DOM.makeElement("td", `你没有能够生产两升 ${inflationType} 的奴隶。`));
		} else {
			if (slave.pregKnown !== 0) {
				fourLiterSlaves.push(App.UI.DOM.makeElement("td", `由于${his}怀孕，${he}无法下咽超过两升的${inflationType}。`));
			} else {
				if (fourLiterSlaves.length === 0) {
					fourLiterSlaves.push(App.UI.DOM.makeElement("td", `你没有能够产出四升${inflationType}的奴隶。`));
				}
				if (eightLiterSlaves.length === 0) {
					eightLiterSlaves.push(App.UI.DOM.makeElement("td", `你没有能够产出八升${inflationType}的奴隶。`));
				}
			}
		}

		const dataRow = document.createElement("tr");
		dataRow.append(makeColumn(twoLiterSlaves));
		dataRow.append(makeColumn(fourLiterSlaves));
		dataRow.append(makeColumn(eightLiterSlaves));
		table.append(dataRow);

		return el;
	}

	/**
	 * @param {FC.SlaveState} tapSlave
	 * @param {number} inflation
	 * @param {FC.InflationLiquid} inflationType
	 */
	function createTapLink(tapSlave, inflation, inflationType) {
		const el = document.createElement("div");
		el.append(
			App.UI.DOM.link(
				tapSlave.slaveName,
				() => {
					slave.inflation = inflation;
					slave.inflationType = inflationType;
					slave.inflationMethod = 3;
					jQuery("#scene").empty().append(FSlaveFeed(slave, tapSlave));
				},
			)
		);
		const relTerm = relativeTerm(slave, tapSlave);
		if (relTerm) {
			el.append(` ${relTerm}`);
		}
		if (tapSlave.relationshipTarget === slave.ID) {
			const {wife} = getPronouns(tapSlave);
			switch (tapSlave.relationship) {
				case 1:
					el.append(` friends`);
					break;
				case 2:
					el.append(` best friends`);
					break;
				case 3:
					el.append(` friends with benefits`);
					break;
				case 4:
					el.append(` lover`);
					break;
				case 5:
					el.append(` slave${wife}`);
					break;
			}
		}
		if (tapSlave.rivalryTarget === slave.ID) {
			switch (tapSlave.relationship) {
				case 1:
					el.append(`dislikes`);
					break;
				case 2:
					el.append(`rival`);
					break;
				case 3:
					el.append(`bitterly hates`);
					break;
			}
		}
		return el;
	}

	function makeColumn(array) {
		const td = document.createElement("td");
		for (const cell of array) {
			td.append(cell);
		}
		return td;
	}

	function tabs() {
		const tabBar = new App.UI.Tabs.TabBar("SlaveOnSlaveFeeding");
		tabBar.addTab("Milk Slaves", "milk", slaveChoice("milk"));
		tabBar.addTab("Cum Slaves", "cum", slaveChoice("cum"));
		el.append(tabBar.render());
	}
};
