
/** @returns {DocumentFragment} */
App.Facilities.AgentSelect = function() {
	const f = document.createDocumentFragment();

	App.UI.DOM.appendNewElement("h2", f, "从你忠诚的奴隶中任命一名代理人");
	f.append(App.UI.SlaveList.slaveSelectionList(
		s => App.Entity.facilities.arcologyAgent.manager.checkRequirements(s),
		(slave) => App.UI.DOM.passageLink(SlaveFullName(slave), "Agent Assignment Scene",
			() => V.temp.AS = slave.ID),
		s => App.Entity.facilities.arcologyAgent.manager.slaveHasExperience(s)
	));
	return f;
};
