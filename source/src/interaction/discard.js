/** @param {FC.SlaveState} slave */
App.Interact.discard = function(slave) {
	const frag = document.createDocumentFragment();

	const {him} = getPronouns(slave);

	let cost = 0;
	try {
		cost = 50 * Math.trunc(slaveCost(slave) / 100); // slightly less than you'd get from Sell Slave
	} catch {
		// just use the minimum price
	}
	cost = Math.max(cost, minimumSlaveCost(false));

	const result = document.createElement("span");

	App.UI.DOM.appendNewElement("p", frag, `这将永久从游戏中移除${SlaveFullName(slave)}，你将获得${cashFormat(cost)}作为${him}的最低补偿。这主要是为了让你摆脱出现bug的奴隶。你确定吗？`);

	App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(`Discard ${him}`, () => {
		$(result).empty();
		try {
			result.append(App.Interact.Sale.separationReactions(slave));
		} catch {
			// oh well
		}

		App.UI.DOM.appendNewElement("div", result, `${slave.slaveName} 已从游戏中移除。`);

		cashX(cost, "slaveTransfer");
		removeSlave(slave);
		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.Utils.scheduleSidebarRefresh();
	}));

	App.UI.DOM.appendNewElement("div", result, App.UI.DOM.passageLink(`改为把${him}挂牌出售`, "Sell Slave"));
	App.UI.DOM.appendNewElement("div", result, App.UI.DOM.passageLink("取消", V.nextLink));

	frag.append(result);

	return frag;
};
