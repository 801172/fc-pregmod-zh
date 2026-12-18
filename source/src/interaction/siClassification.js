/**
 *  Quick Labeling
 *
 * Allows for quick labeling of a slave using predefined labels, which are RA compatible.
 *
 * Specification:
 * - A new slave interaction tab
 * - player defined label groups
 * - groups are named, labels can be added or removed
 * - groups can be mutually exclusive (removing other labels when adding), or additive to allow for multiple entries
 * - a statistics screen tells the palyer how many slaves have which label
 */


/**
 * slave interaction for quick labeling
 * @param {FC.SlaveState} slave the slave to apply labeling for
 * @param {function():void} refresh a refresh function for changes made
 * @returns {HTMLDivElement} the component
 */
App.UI.SlaveInteract.slaveLabels = function(slave, refresh) {
	refresh = refresh ?? App.UI.reload;
	const {
		his,
	} = getPronouns(slave);
	let el = document.createElement('div');

	const groups = fetchLabelGroupState();

	el.append(
		intro(),
		customLabel(),
		labelGroupsList(groups),
	);

	return el;



	/**
	 * Fetches the groups from save state
	 * @returns {FC.SlaveLabelGroup[]} The Label Groups of the save state
	 */
	function fetchLabelGroupState() {
		if (!V.slaveLabelGroups) {
			V.slaveLabelGroups = [];
		}

		return V.slaveLabelGroups;
	}

	/**
	 * Intro header for the slave labeling
	 * @returns {HTMLParagraphElement} the intro component
	 */
	function intro() {
		let el = document.createElement('div');

		App.UI.DOM.appendNewElement("h3", el, `Slave Labels`);
		App.UI.DOM.appendNewElement("p", el, `为这名奴隶分配常用标签，以便快速整理庞大的奴隶群体。`);

		return el;
	}

	/**
	 * Custom label to display for manual review & changes
	 * TODO: COPY-PASTE!
	 * @returns {HTMLParagraphElement} the custom label component
	 */
	function customLabel() {
		let el = document.createElement('p');
		el.append(`更改 ${his} 自定义标签：`);
		el.appendChild(App.UI.DOM.makeTextBox(
			slave.custom.label,
			v => {
				slave.custom.label = v;
				refresh();
			}));

		let choices = document.createElement('div');
		choices.className = "choices";
		choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，请使用简短短语；例如：'繁殖者。'`, 'note'));
		el.appendChild(choices);

		return el;
	}


	/**
	 * Main Component, lists all groups
	 * @param {FC.SlaveLabelGroup[]} groups the groups to resolve
	 * @returns {HTMLDivElement} the label groups components
	 */
	function labelGroupsList(groups) {
		let el = document.createElement('div');

		App.UI.DOM.appendNewElement("h3", el, `Groups:`);

		const createGroup = App.UI.DOM.makeElement("button", "Create Group");
		createGroup.onclick = () => {
			editGroupDialog(groups, null);
		};
		el.appendChild(createGroup);

		groups.forEach((group) => {
			el.appendChild(labelGroupRow(group));
		});

		el.appendChild(RAUsedLabelGroup(groups));

		return el;
	}

	/**
	 * A display component for one group
	 * @param {FC.SlaveLabelGroup} group the group to resolve
	 * @param {boolean} editable whether to show controls for editing the group (should be false for system groups)
	 * @returns {HTMLParagraphElement} the group component
	 */
	function labelGroupRow(group, editable = true) {
		const groupDiv = document.createElement('p');

		// Header
		const groupHeader = document.createElement('div');
		App.UI.DOM.appendNewElement("b", groupHeader, `${group.name} (${group.mode}) `);
		const groupActionLinkArray = [];
		if (editable) {
			// Down and up are swapped, because we ascend the list
			groupActionLinkArray.push(App.UI.DOM.link("Up", () => {
				changeGroupIndex(groups, group, groups.indexOf(group) - 1);
				refresh();
			}));
			groupActionLinkArray.push(App.UI.DOM.link("Down", () => {
				changeGroupIndex(groups, group, groups.indexOf(group) + 1);
				refresh();
			}));
			groupActionLinkArray.push(App.UI.DOM.link("编辑", () => {
				editGroupDialog(groups, group);
			}));
		}
		groupActionLinkArray.push(App.UI.DOM.link("Label Distribution", () => {
			StatisticsDialog(group);
		}));
		const groupActionLinks = document.createElement('span');
		groupActionLinks.append(App.UI.DOM.generateLinksStrip(groupActionLinkArray));
		groupHeader.append(groupActionLinks);
		groupDiv.append(groupHeader);


		// Labels
		const removeLinkArray = [];
		const addLinkArray = [];
		for (const label of group.labels) {
			const normalLabel = `${label}`;

			if (slave.custom.label.includes(normalLabel)) {
				// remove
				removeLinkArray.push(App.UI.DOM.link(
					`${label}`,
					() => {
						removeLabels(slave, label);
						refresh();
					}
				));
			} else {
				// assign
				addLinkArray.push(App.UI.DOM.link(
					`${label}`,
					() => {
						// exclusive replaces
						if (group.mode === "exclusive") {
							toggleLabelGroup(slave, label, group.labels);
						} else {
							// additive adds
							addLabels(slave, label);
						}

						refresh();
					}
				));
			}
		}

		if (removeLinkArray.length === 0) {
			const emptyMessage = document.createElement('span');
			emptyMessage.append("None");
			removeLinkArray.push(emptyMessage);
		}

		// Unassign
		const removeLinks = document.createElement('div');
		removeLinks.append(App.UI.DOM.generateLinksStrip(removeLinkArray));
		groupDiv.append(removeLinks);

		// Assign
		const assignLinks = document.createElement('div');
		assignLinks.append("Assign: ");
		assignLinks.append(App.UI.DOM.generateLinksStrip(addLinkArray));
		groupDiv.append(assignLinks);

		return groupDiv;
	}

	/**
	 * Opens a dialog to edit/create a group
	 * @param {FC.SlaveLabelGroup[]} groups all groups, to discern mode of operation (edit/create)
	 * @param {FC.SlaveLabelGroup} group the group to edit/create
	 */
	function editGroupDialog(groups, group) {
		if (Dialog.isOpen()) {
			Dialog.close();
		}
		const creates = groups.indexOf(group) === -1;

		/**
		 * @type {FC.SlaveLabelGroup}
		 */
		let groupObj = group;
		if (group === null) {
			groupObj = {
				name: "New Group",
				mode: "multi",
				labels: []
			};
		}

		Dialog.create(creates ? `Create Label Group` : `编辑标签组：${groupObj.name}`, "reminders");
		const displayDiv = document.createElement("div");

		let nameEl = document.createElement('p');
		nameEl.append("Group Name: ");
		nameEl.appendChild(App.UI.DOM.makeTextBox(
			groupObj.name,
			v => {
				groupObj.name = v;
				refresh();
			}));
		displayDiv.appendChild(nameEl);

		let modeEl = document.createElement('p');
		modeEl.append(`Mode: ${groupObj.mode}. `);

		if (groupObj.mode === "exclusive") {
			modeEl.appendChild(App.UI.DOM.link(
				`Allow Multiple Labels`,
				() => {
					groupObj.mode = "multi";
					editGroupDialog(groups, groupObj);
					refresh();
				}
			));
		} else {
			modeEl.appendChild(App.UI.DOM.link(
				`仅允许一个标签`,
				() => {
					groupObj.mode = "exclusive";
					editGroupDialog(groups, groupObj);
					refresh();
				}
			));
		}
		displayDiv.appendChild(modeEl);

		const diaRefresh = () => {
			editGroupDialog(groups, groupObj);
			refresh();
		};

		for (let i = 0; i < groupObj.labels.length; i++) {
			displayDiv.appendChild(labelEditRow(groupObj.labels, i, diaRefresh));
		}
		displayDiv.appendChild(labelAddRow(groupObj.labels, diaRefresh));



		if (creates) {
			let addEl = document.createElement('p');
			const addGroupBtn = App.UI.DOM.makeElement("button", "Add Group");
			addGroupBtn.onclick = () => {
				groups.push(groupObj);
				Dialog.close();
				refresh();
			};
			addEl.appendChild(addGroupBtn);
			displayDiv.appendChild(addEl);
		} else {
			let deleteEl = document.createElement('p');
			const deleteGroupBtn = App.UI.DOM.makeElement("button", "Delete Group");
			deleteGroupBtn.onclick = () => {
				const index = groups.indexOf(groupObj);
				if (index === -1) { return; }
				groups.splice(index, 1);
				Dialog.close();
				refresh();
			};
			deleteEl.appendChild(deleteGroupBtn);
			displayDiv.appendChild(deleteEl);
		}

		// $(Dialog.body()).empty().append(slaveID ? slaveDisplay(slaveID, undefined, selectedText) : fullDisplay(showLinks, undefined, selectedText));
		$(Dialog.body()).empty().append(displayDiv);
		Dialog.open();
	}


	/**
	 * Edit field for a single label of a label group
	 * @param {string[]} labels the label to edit
	 * @param {number} i the index to operate on
	 * @param {() => void} refresh a refresh function
	 * @returns {HTMLParagraphElement} a row element to display and edit a label
	 */
	function labelEditRow(labels, i, refresh) {
		const el = document.createElement('p');

		el.appendChild(App.UI.DOM.makeTextBox(
			labels[i],
			v => {
				labels[i] = v;
				refresh();
			}));

		const deleteItemBtn = App.UI.DOM.makeElement("button", "删除");
		deleteItemBtn.onclick = () => {
			labels.splice(i, 1);
			refresh();
		};
		el.appendChild(deleteItemBtn);

		return el;
	}

	/**
	 * Edit field to create a new label
	 * @param {string[]} labels the label group to add another label to
	 * @param {() => void} refresh a refresh function
	 * @returns {HTMLParagraphElement} a row element to add a new label to the group
	 */
	function labelAddRow(labels, refresh) {
		const el = document.createElement('p');

		el.appendChild(App.UI.DOM.makeTextBox(
			"",
			v => {
				labels.push(v);
				refresh();
			}));

		return el;
	}


	/**
	 * Generates a label group with all (unused) RA labels
	 * @param {FC.SlaveLabelGroup[]} groups A label group with all unused labels found in RA
	 */
	function RAUsedLabelGroup(groups) {
		const raLabels = GetRALabels();
		const allLabels = new Set([
			...raLabels.activationRulesLabels,
			...raLabels.applyRuleLabels,
			...raLabels.removeRuleLabels
		]);

		const groupLabels = groups.flatMap(g => g.labels);
		console.log(groupLabels, allLabels);
		for (let label of groupLabels) {
			allLabels.delete(label);
		}

		/**
		 * @type {FC.SlaveLabelGroup}
		 */
		const raGroup = {
			name: "Ungrouped RA Label (System)",
			mode: "multi",
			labels: [...allLabels]
		};

		return labelGroupRow(raGroup, false);
	}

	/**
	 * Displays how many slaves have labels of this group
	 * @param {FC.SlaveLabelGroup} group the group to compute statistics for
	 */
	function StatisticsDialog(group) {
		if (Dialog.isOpen()) {
			Dialog.close();
		}

		Dialog.create(`群组${group.name}的使用统计`, "reminders");
		const displayDiv = document.createElement("div");

		/**
		 * @type {Map<string, number>}
		 */
		const labelDistribution = new Map();
		const noGroupLabel = new Set(V.slaves.keys());

		// Processing
		for (let label of group.labels) {
			let number = 0;
			let normalizedLabel = `[${label}]`;
			for (let [id, slave] of V.slaves) {
				if (slave.custom.label.includes(normalizedLabel)) {
					number++;
					noGroupLabel.delete(id);
				}
			}
			labelDistribution.set(label, number);
		}

		// Displaying
		for (let [label, number] of labelDistribution) {
			const el = document.createElement('p');

			const percentage = number / V.slaves.size * 100;

			el.append(`${label}: `);
			el.append(` ${number}奴隶 | ${percentage.toFixed(2)}%`);
			displayDiv.appendChild(el);
		}

		// unlabeled
		const nopEl = document.createElement('p');
		const nopPercentage = noGroupLabel.size / V.slaves.size * 100;
		nopEl.append(`None: `);
		nopEl.append(` ${noGroupLabel.size}奴隶 | ${nopPercentage.toFixed(2)}%`);
		displayDiv.appendChild(nopEl);

		$(Dialog.body()).empty().append(displayDiv);
		Dialog.open();
	}

	// //////////////////////////////////////////////////////////////////
	// UTILITY FUNCTIONS
	// //////////////////////////////////////////////////////////////////

	/**
	 * Changes the index of a group within an array of groups to the desired index (inline)
	 * @param {FC.SlaveLabelGroup[]} groups the array of groups to mutate
	 * @param {FC.SlaveLabelGroup} group the group to change index for
	 * @param {number} targetIndex the new desired index
	 */
	function changeGroupIndex(groups, group, targetIndex) {
		const from = groups.indexOf(group);
		if (from === -1) {
			return;
		}
		if (targetIndex < 0 || targetIndex >= groups.length) {
			return;
		}

		groups.splice(from, 1);
		groups.splice(targetIndex, 0, group);
	}

	/**
	 * Adds the supplied labels
	 * @param {FC.SlaveState} slave the slave to add the labels to
	 * @param  {...string} labels The labels to add
	 */
	function addLabels(slave, ...labels) {
		for (let l of labels) {
			let normalLabel = `[${l}]`;
			if (!slave.custom.label.includes(normalLabel)) {
				slave.custom.label += normalLabel;
			}
		}
	}

	/**
	 * Removes the supplied labels
	 * @param {FC.SlaveState} slave the slave to remove all labels from
	 * @param  {...string} labels the labels to remove
	 */
	function removeLabels(slave, ...labels) {
		for (let l of labels) {
			let normalLabel = `[${l}]`;
			if (slave.custom.label.includes(normalLabel)) {
				slave.custom.label = slave.custom.label.replace(normalLabel, "");
			}
		}
	}

	/**
	 * Changes the label of a label group and removing other exclusive labels
	 * @param {FC.SlaveState} slave the slave to change the label of the group for
	 * @param {string} label the label to add - all others in the supplied group will be removed
	 * @param {string[]} group the group of labels to toggle, should contain label, too
	 */
	function toggleLabelGroup(slave, label, group) {
		removeLabels(slave, ...group);
		addLabels(slave, label);
	}

	/**
	 * Returns all labels used in RA, grouped by uusage
	 * Denormalizes []-brackets used
	 * @returns {{activationRulesLabels: Set<string>, applyRuleLabels: Set<string>, removeRuleLabels: Set<string>}} Returns all labels used in RA, grouped by uusage
	 */
	function GetRALabels() {
		const activationRulesLabels = new Set();
		const applyRuleLabels = new Set();
		const removeRuleLabels = new Set();

		for (let rule of V.defaultRules) {
			// condition labels
			rule.condition.activation
				.filter(r => typeof r === "string" && r.startsWith("![") && r.endsWith("]"))
				.map(r => typeof r === "string" ? r.replace("![", "").replace("]", "") : null)
				.forEach(r => activationRulesLabels.add(r));

			// set labels
			if (rule.set.label) {
				rule.set.label.split("|").forEach(r => applyRuleLabels.add(r));
			}

			if (rule.set.removeLabel) {
				rule.set.removeLabel.split("|").forEach(r => removeRuleLabels.add(r));
			}
		}

		return {
			activationRulesLabels,
			applyRuleLabels,
			removeRuleLabels,
		};
	}
};
