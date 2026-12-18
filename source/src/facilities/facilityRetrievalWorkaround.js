/**
 * Currently setup for the Incubator and Nursery
 * @param {"Incubator"|"Nursery"} facility
 * @returns {DocumentFragment}
 */
App.UI.facilityRetrievalWorkaround = function(facility) {
	const isIncubator = facility === "Incubator";
	const facilityName = isIncubator ? V.incubator.name : V.nurseryName;
	const retrieveReadyTanks = !Number.isInteger(V.temp.AS);

	const node = new DocumentFragment();
	if (!retrieveReadyTanks) {
		let readySlave;
		if (isIncubator) {
			readySlave = getTankSlave(V.temp.AS);
			getTankSlaves().delete(readySlave.ID);
		} else {
			readySlave = getInfant(V.temp.AS);
			getInfants().delete(readySlave.ID);
		}
		const {he, his, him} = getPronouns(readySlave);
		animalBabyWarning(readySlave);
		App.UI.DOM.appendNewElement("p", node, `${readySlave.slaveName}已从${facilityName}出院，并准备好接受${his}的首次检查。`);
		if (isIncubator) {
			App.UI.DOM.appendNewElement("div", node, App.Desc.longSlave(readySlave));
			if (readySlave.tankBaby !== 3) {
				checkOrgans(readySlave);
				App.UI.DOM.appendNewElement("div", node, App.UI.newChildIntro(readySlave));
			} else {
				const price = Math.trunc(slaveCost(readySlave)/3);
				V.temp.husk = readySlave;
				node.append(`一具躯壳已准备好被使用。`);
				App.UI.DOM.appendNewElement("div", node, `正如预料的那样，${he}完全成了植物人，但这毕竟正是你想要的。你缺乏在这种状态下照料${him}的设施，所以应该尽快执行你的计划。或者，你可以把${him}卖给血肉堆。`, "note");
				if (V.cash >= V.surgeryCost) {
					App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink("联系换体外科医生。", "Husk Slave Swap Workaround", null, "将显著增加所选奴隶的维护费用。"));
					App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink("把空壳卖给血肉堆。", "Main", () => { cashX(price, "slaveTransfer"); }, `这具身体可以被Flesh Heap以${cashFormat(price)}的价格买下。`));
				} else {
					cashX(price, "slaveTransfer");
					App.UI.DOM.appendNewElement("span", node, `你无法继续供养${him}，因此必须把${him}以${cashFormat(price)}卖掉。`, "note");
				}
			}
			readySlave = App.Entity.TankSlaveState.fromTank(/** @type {FC.TankSlaveState} */ (readySlave));
		} else {
			App.UI.DOM.appendNewElement("div", node, App.Desc.longSlave(readySlave));
			App.UI.DOM.appendNewElement("div", node, App.UI.newChildIntro(readySlave));
		}
	} else if (retrieveReadyTanks) {
		// incubator only right now?
		let newSlavePool = [];
		for (const [step, tank] of getTankSlaves()) {
			if (tank.incubatorSettings.growTime <= 0) {
				newSlavePool.push(tank);
				getTankSlaves().delete(tank.ID);
			}
		}
		App.UI.DOM.appendNewElement("p", node, `以下奴隶已从 ${facilityName} 中遣散：`);
		for (const tankSlave of newSlavePool) {
			const slave = isIncubator ? App.Entity.TankSlaveState.fromTank(/** @type {FC.TankSlaveState} */ (tankSlave)) : tankSlave;
			App.UI.DOM.appendNewElement("div", node, `Name: ${SlaveFullName(slave)}`);
			App.UI.DOM.appendNewElement("div", node, parent(slave, "mother"));
			App.UI.DOM.appendNewElement("div", node, parent(slave, "father"));
			if (slave.father === SID.ANIMAL) {
				// no popups, just kill them all
				App.UI.DOM.appendNewElement("div", node, `目前不支持动物父亲的孩子，因为农场仍在开发中；孩子已被杀死。`, ["error"]);
			} else {
				newSlave(slave);
				checkOrgans(slave);
			}
		}
	}

	return node;

	/**
	 * @param {FC.SlaveState} slave
	 */
	function animalBabyWarning(slave) {
		if (slave.father === SID.ANIMAL) {
			Dialog.create("Attention");
			const frag = new DocumentFragment();
			frag.append(`由于农场目前仍在开发中，由动物所生的孩子不应出现在这里！受影响的奴隶：${slave.slaveName}。`);
			App.UI.DOM.appendNewElement("div", frag, "请关闭此对话框、加载之前的存档并终止妊娠，或者出售/丢弃这名奴隶。");
			App.UI.DOM.appendNewElement("div", frag,
				App.UI.DOM.link("或者，放弃这名奴隶并返回。", () => {
					if (Dialog.isOpen()) {
						Dialog.close();
					}
				}, [], (retrieveReadyTanks ? `${facility} Retrieval Workaround` : facility))
			);
			$(Dialog.body()).empty().append(frag);
			Dialog.open();
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {"father"|"mother"} type
	 */
	function parent(slave, type) {
		const r = new DocumentFragment();
		const missingTableEntry = V.missingTable[slave[type]];
		const missingSlave = missingTableEntry ? capFirstChar(missingSlaveAddress(missingTableEntry)) : `Unknown.`;
		r.append(`${capFirstChar(type)}: `);
		if (slave[type] > 0) {
			const tempParent = getSlave(slave[type]);
			if (!tempParent) {
				r.append(`Unknown.`);
			} else {
				r.append(SlaveFullName(tempParent));
			}
		} else if (slave[type] === SID.PC) {
			r.append(PlayerName());
		} else if (type === "father") {
			if (slave.father === SID.CITIZEN) {
				r.append(`Unknown citizen.`);
			} else if (slave.father === SID.FORMERMASTER) {
				r.append(`Your former Master.`);
			} else if (slave.father === SID.ARCOWNER) {
				r.append(`另一座生态建筑的主人。`);
			} else if (slave.father === SID.CLIENT) {
				r.append(`你的一位客户。`);
			} else if (slave.father === SID.ELITE) {
				r.append(`Societal Elite.`);
			} else if (slave.father === SID.LAB) {
				r.append(`Lab crafted.`);
			} else if (slave.father === SID.ANIMAL) {
				r.append(`Your animals.`);
			} else if (slave.father === SID.FUTA) {
				r.append(`Futanari Sister.`);
			} else if (slave.father === SID.RAPIST) {
				r.append(`Your rapist.`);
			} else {
				r.append(missingSlave);
			}
		} else {
			r.append(missingSlave);
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function checkOrgans(slave) {
		const movedOrgans = V.incubator.organs.deleteWith(o => o.ID === slave.ID);
		for (const organ of movedOrgans) {
			if (organ.weeksToCompletion <= 0) {
				V.completedOrgans.push(organ);
			} else {
				V.organs.push(organ);
			}
		}
	}
};
