// cSpell:ignore dont-be-dumb

/**
 * @param {FC.HumanState} slave
 * @param {boolean} [cheat]
 * @returns {DocumentFragment}
 */
App.Intro.editFamily = function(slave, cheat) {
	const el = new DocumentFragment();
	const allowPCFamily = (V.freshPC === 1 || V.saveImported === 0 || cheat);
	const {His, his} = getPronouns(slave);

	const editFamily = makeElWithID("edit-family");
	editFamily.append(makeFamilyTable());
	const familyTree = App.UI.DOM.makeElement("div", App.StartingGirls.uncommittedFamilyTree(slave));
	editFamily.append(familyTree);
	el.append(editFamily);

	return el;

	/** Can 'mother' be the mother of 'daughter'?
	 * @param {FC.HumanState} daughter
	 * @param {FC.HumanState} mother
	 */
	function canBecomeMotherOf(daughter, mother) {
		return (mother.vagina > 0 || mother.mpreg === 1) && // could give birth
			(daughter.mother !== mother.ID) && // not already mother
			(mother.actualAge - daughter.actualAge >= mother.pubertyAgeXX); // old enough
	}

	/** Can 'father' be the father of 'daughter'?
	 * @param {FC.HumanState} daughter
	 * @param {FC.HumanState} father
	 */
	function canBecomeFatherOf(daughter, father) {
		return (father.dick > 0) && // could knock someone up
			(daughter.father !== father.ID) && // not already father
			(father.actualAge - daughter.actualAge >= father.pubertyAgeXY); // old enough
	}

	function makeFamilyTable() {
		const familyTable = makeElWithID("family-table");
		const notPlayer = asSlave(slave);
		if (cheat && notPlayer) {
			familyTable.append(relationshipTarget(notPlayer));
			familyTable.append(relationshipType(notPlayer));
			familyTable.append(rivalTarget(notPlayer));
			familyTable.append(rivalryType(notPlayer));
			App.UI.DOM.appendNewElement("h2", familyTable, "Family");
		}
		familyTable.append(summary());
		familyTable.append(makeElWithID("dont-be-dumb"));
		familyTable.append(mother());
		familyTable.append(sameMotherAs());
		familyTable.append(father());
		familyTable.append(sameFatherAs());
		familyTable.append(motherOfTheChildren());
		familyTable.append(fatherOfTheChildren());
		if (allowPCFamily) {
			familyTable.append(resetAllRelativesOfPC());
		}
		return familyTable;
	}

	function summary() {
		const familySummary = App.UI.DOM.makeElement("p");
		$(familySummary).append(App.Desc.family(slave));
		return familySummary;
	}

	/** Set relationship - Slaves only
	 * @param {FC.SlaveState} slave
	 */
	function relationshipType(slave) {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		const option = options.addOption("Relationship", "relationship", slave)
			.addValueList([
				["Married to you", -3],
				["在情感上与你紧密相连", -2],
				["Emotional slut", -1],
				["None", 0],
			]);
		const relation = getSlave(slave.relationshipTarget);
		if (relation) {
			option.addValueList([
				[`与 ${relation.slaveName} 成为朋友`, 1],
				[`与${relation.slaveName}是挚友`, 2],
				[`与 ${relation.slaveName} 保持炮友关系`, 3],
				[`与${relation.slaveName}是恋人`, 4],
				[`${relation.slaveName}的奴隶妻子`, 5]
			]);
		}
		el.append(options.render());
		return el;
	}

	/** Set relationship - Slaves only
	 * @param {FC.SlaveState} slave
	 */
	function relationshipTarget(slave) {
		const div = document.createElement("div");
		const relation = getSlave(slave.relationshipTarget);
		if (slave.relationshipTarget < 0) {
			div.append(`${slave.slaveName} 与你存在关系。 `);
		} else if (slave.relationshipTarget === 0) {
			div.append(`${slave.slaveName}没有恋爱关系。 `);
		} else if (relation) {
			div.append(`${slave.slaveName} 与 ${relation.slaveName} 有某种关系 `);
		} else {
			div.append(`未找到${slave.slaveName}的关系目标“${slave.relationshipTarget}” `);
		}
		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						slave.relationshipTarget = 0;
						refresh();
					}
				)
			);

			for (const potentialRel of getSlaves().values()) {
				const relTerm = relativeTerm(slave, potentialRel);
				const link = document.createElement("span");
				link.append(App.UI.DOM.link(
					potentialRel.slaveName,
					() => {
						slave.relationshipTarget = potentialRel.ID;
						refresh();
					}
				));
				if (relTerm) {
					App.UI.DOM.appendNewElement("span", link, ` (${relTerm})`);
				}
				linkArray.push(link);
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;
	}

	/** Show the rival status - Slaves only
	 * @param {FC.SlaveState} slave
	 */
	function rivalryType(slave) {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		if (slave.rivalry) {
			options.addOption("Rivalry level", "rivalry", slave)
				.addValueList([
					[`Dislikes`, 1],
					[`Rival of`, 2],
					["Bitterly hates", 3],
				]);
		}
		el.append(options.render());
		return el;
	}

	/** Show the rival status and a link to change it - Slaves only
	 * @param {FC.SlaveState} slave
	 */
	function rivalTarget(slave) {
		const div = document.createElement("div");
		const rival = getSlave(slave.rivalryTarget);
		if (slave.rivalryTarget < 0) {
			div.append(`${slave.slaveName}与你存在竞争关系。 `);
		} else if (slave.rivalryTarget === 0) {
			div.append(`${slave.slaveName} 无可匹敌。 `);
		} else if (rival) {
			div.append(`${slave.slaveName} 与 ${rival.slaveName} 存在竞争关系 `);
		} else {
			div.append(`${slave.slaveName}的棱角分明的腹肌不适地摩擦着${slave.rivalryTarget}修女服。`);
		}

		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						slave.rivalryTarget = 0;
						slave.rivalry = 0;
						refresh();
					}
				)
			);

			for (const potentialRival of getSlaves().values()) {
				linkArray.push(App.UI.DOM.link(
					potentialRival.slaveName,
					() => {
						slave.rivalryTarget = potentialRival.ID;
						slave.rivalry = slave.rivalry || 1;
						refresh();
					}
				));
			}
			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;
	}

	function mother() {
		const div = document.createElement("div");
		if (slave.ID === SID.PC) {
			div.append(`你的 `);
		} else {
			div.append(`${slave.slaveName}'s `);
		}
		div.append(`mother is `, parentName("mother"), `. `);
		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						slave.mother = SID.GENERIC;
						refresh();
					}
				)
			);

			if (canBecomeMotherOf(slave, V.PC) && allowPCFamily) {
				linkArray.push(
					App.UI.DOM.link(
						"你",
						() => {
							slave.mother = SID.PC;
							refresh();
						}
					)
				);
			}

			for (const potentialRel of getSlaves().values()) {
				if (canBecomeMotherOf(slave, potentialRel) && potentialRel.newGamePlus === 0) {
					linkArray.push(
						App.UI.DOM.link(
							potentialRel.slaveName,
							() => {
								slave.mother = potentialRel.ID;
								refresh();
							}
						)
					);
				}
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;
	}

	function father() {
		const div = document.createElement("div");
		if (slave.ID === SID.PC) {
			div.append(`你的 `);
		} else {
			div.append(`${slave.slaveName}'s `);
		}
		div.append(`father is `, parentName("father"), `. `);
		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						slave.father = SID.GENERIC;
						refresh();
					}
				)
			);

			if (canBecomeFatherOf(slave, V.PC) && allowPCFamily) {
				linkArray.push(
					App.UI.DOM.link(
						"你",
						() => {
							slave.father = SID.PC;
							refresh();
						}
					)
				);
			}

			for (const potentialRel of getSlaves().values()) {
				if (canBecomeFatherOf(slave, potentialRel) && potentialRel.newGamePlus === 0) {
					linkArray.push(
						App.UI.DOM.link(
							potentialRel.slaveName,
							() => {
								slave.father = potentialRel.ID;
								refresh();
							}
						)
					);
				}
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;
	}

	function sameMotherAs() {
		const div = document.createElement("div");
		if (slave.mother === SID.PC) {
			div.append(`你是${his}的母亲，也是以下孩子的母亲：`);
		} else {
			div.append(`${slave.ID === SID.PC ? "你的" : His} 妈妈，`, parentName("mother"), `, is also the mother of: `);
		}

		div.append(App.StartingGirls.listOfSlavesWithParent('mother', slave.mother), " ");
		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						slave.mother = SID.GENERIC;
						refresh();
					}
				)
			);

			const mother = slave.mother === SID.PC ? V.PC : getSlave(slave.mother);
			if ((!mother || canBecomeMotherOf(V.PC, mother)) && allowPCFamily) {
				linkArray.push(
					App.UI.DOM.link(
						"你",
						() => {
							setRel(V.PC);
							refresh();
						}
					)
				);
			}

			for (const potentialRel of getSlaves().values()) {
				if ((!mother || canBecomeMotherOf(potentialRel, mother)) && potentialRel.newGamePlus === 0) {
					linkArray.push(
						App.UI.DOM.link(
							potentialRel.slaveName,
							() => {
								setRel(potentialRel);
								refresh();
							}
						)
					);
				}
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;

		function setRel(potentialRel) {
			if (potentialRel.mother !== SID.GENERIC) {
				slave.mother = potentialRel.mother;
			} else if (slave.mother !== SID.GENERIC) {
				potentialRel.mother = slave.mother;
			} else {
				slave.mother = -20 - 2 * slave.ID;
				potentialRel.mother = slave.mother;
			}
		}
	}

	function sameFatherAs() {
		const div = document.createElement("div");

		if (slave.father === SID.PC) {
			div.append(`你是${his}的父亲，同时也是以下之人的父亲： `);
		} else {
			div.append(`${slave.ID === SID.PC ? "你的" : His} 爸爸，`, parentName("father"), `, is also the father of: `);
		}

		div.append(App.StartingGirls.listOfSlavesWithParent('father', slave.father), " ");

		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];

			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						slave.father = SID.GENERIC;
						refresh();
					}
				)
			);

			const father = slave.father === SID.PC ? V.PC : getSlave(slave.father);
			if ((!father || canBecomeFatherOf(V.PC, father)) && allowPCFamily) {
				linkArray.push(
					App.UI.DOM.link(
						"你",
						() => {
							setRel(V.PC);
							refresh();
						}
					)
				);
			}

			for (const potentialRel of getSlaves().values()) {
				if ((!father || canBecomeFatherOf(potentialRel, father)) && potentialRel.newGamePlus === 0) {
					linkArray.push(
						App.UI.DOM.link(
							potentialRel.slaveName,
							() => {
								setRel(potentialRel);
								refresh();
							}
						)
					);
				}
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;

		function setRel(potentialRel) {
			if (potentialRel.father !== SID.GENERIC) {
				slave.father = potentialRel.father;
			} else if (slave.father !== SID.GENERIC) {
				potentialRel.father = slave.father;
			} else {
				slave.father = -20 - 2 * slave.ID - 1;
				potentialRel.father = slave.father;
			}
		}
	}

	function motherOfTheChildren() {
		const div = document.createElement("div");

		div.append(motheredNames());

		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						for (const s of getSlaves().values()) {
							if (s.mother === slave.ID && s.newGamePlus === 0) {
								s.mother = SID.GENERIC;
							}
						}
						if (V.PC.mother === slave.ID && allowPCFamily) {
							V.PC.mother = SID.GENERIC;
						}
						refresh();
					}
				)
			);

			if (canBecomeMotherOf(V.PC, slave) && allowPCFamily) {
				linkArray.push(
					App.UI.DOM.link(
						"你",
						() => {
							setRel(V.PC);
							refresh();
						}
					)
				);
			}

			for (const potentialRel of getSlaves().values()) {
				if (canBecomeMotherOf(potentialRel, slave) && potentialRel.newGamePlus === 0) {
					linkArray.push(
						App.UI.DOM.link(
							potentialRel.slaveName,
							() => {
								setRel(potentialRel);
								refresh();
							}
						)
					);
				}
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;

		function setRel(potentialRel) {
			potentialRel.mother = slave.ID;
			if (slave.vagina === 0) {
				slave.vagina = 1;
			}
		}
	}

	function motheredNames() {
		const children = App.StartingGirls.listOfSlavesWithParent("mother", slave.ID);
		let r = slave.ID === SID.PC ? "You are " : `${slave.slaveName} is `;
		if (children) {
			r += `这些孩子的母亲：${children}。添加：`;
		} else {
			r += `尚未成为任何孩子的母亲。添加：`;
		}
		return r;
	}

	function fatherOfTheChildren() {
		const div = document.createElement("div");

		div.append(fatheredNames());

		const change = App.UI.DOM.makeElement("span", App.UI.DOM.link("Change", () => {
			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"重置",
					() => {
						for (const s of getSlaves().values()) {
							if (s.father === slave.ID && s.newGamePlus === 0) {
								s.father = SID.GENERIC;
							}
						}
						if (V.PC.father === slave.ID && allowPCFamily) {
							V.PC.father = SID.GENERIC;
						}
						refresh();
					}
				)
			);

			if (canBecomeFatherOf(V.PC, slave) && allowPCFamily) {
				linkArray.push(
					App.UI.DOM.link(
						"你",
						() => {
							V.PC.father = slave.ID;
							refresh();
						}
					)
				);
			}

			for (const potentialRel of getSlaves().values()) {
				if (canBecomeFatherOf(potentialRel, slave) && potentialRel.newGamePlus === 0) {
					linkArray.push(
						App.UI.DOM.link(
							potentialRel.slaveName,
							() => {
								potentialRel.father = slave.ID;
								refresh();
							}
						)
					);
				}
			}

			jQuery(change).empty().append(App.UI.DOM.makeElement("div", App.UI.DOM.generateLinksStrip(linkArray)));
		}));
		div.append(change);

		return div;
	}

	function fatheredNames() {
		const children = App.StartingGirls.listOfSlavesWithParent("father", slave.ID);
		let r = slave.ID === SID.PC ? "You are " : `${slave.slaveName} is `;
		if (children) {
			r += `这些孩子的父亲：${children}。添加：`;
		} else {
			r += `尚未成为任何孩子的父亲。添加：`;
		}
		return r;
	}

	function resetAllRelativesOfPC() {
		return App.UI.DOM.makeElement(
			"div",
			App.UI.DOM.link(
				"Reset ALL PC Relatives",
				() => {
					for (const s of getSlaves().values()) {
						if (s.newGamePlus === 0) {
							if (s.mother === SID.PC || s.mother === V.PC.mother) {
								s.mother = SID.GENERIC;
							}
							if (s.father === SID.PC || s.father === V.PC.father) {
								s.father = SID.GENERIC;
							}
						}
					}
					if (slave.mother === SID.PC || slave.mother === V.PC.mother) {
						slave.mother = SID.GENERIC;
					}
					if (slave.father === SID.PC || slave.father === V.PC.father) {
						slave.father = SID.GENERIC;
					}
					V.PC.father = SID.GENERIC;
					V.PC.mother = SID.GENERIC;
					refresh();
				}
			)
		);
	}

	function makeElWithID(id, elType = "div") {
		const el = document.createElement(elType);
		el.id = id;
		return el;
	}

	/**
	 * @param {string} rel "mother", etc. Property of slave object.
	 * @returns {string|HTMLElement}
	 */
	function parentName(rel) {
		if (slave[rel] === SID.PC) {
			return `你`;
		} else {
			const relObj = getSlave(slave[rel]);
			return relObj ? App.UI.DOM.slaveDescriptionDialog(relObj) : "unknown to you";
		}
	}

	function refresh() {
		jQuery('#family-table').replaceWith(makeFamilyTable);
		jQuery('#dont-be-dumb').empty().append(App.UI.DOM.makeElement("div", "如果你建立诸如成为自己父亲这类不可能的关系，会把系统弄坏。若你这样做，清除所有PC关系就能修复。大概吧。", "note"));
		jQuery(familyTree).empty().append(App.StartingGirls.uncommittedFamilyTree(slave));
	}
};
