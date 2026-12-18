App.UI.walkPastAll = function() {
	const node = new DocumentFragment();

	App.UI.DOM.appendNewElement("p", node, `仅供测试使用，此页面列出或可以生成所有“走过”场景。“Vagina”如果没有阴道，将使用肛门。`, "scene-intro");

	const tabMap = new Map([
		["Lips", "fLips"],
		["Boobs", "fBoobs"],
		["Butt", "fButt"],
		["Anus", "fAnus"],
		["Vagina", "fVagina"],
		["Dick", "fDick"],
		["Suck Dick", "fSuckDick"],
		["Rival", "fRival"],
		["Relation", "fRelation"],
	]);

	App.UI.DOM.appendNewElement("h2", node, `Choose target`);

	const tabBar = new App.UI.Tabs.TabBar("Walkpastlist");
	for (const [title, category] of tabMap) {
		tabBar.addTab(title, title.toLowerCase(), walkPastCategory(category));
	}
	node.append(tabBar.render());

	return node;

	/** generate the specified walkPast vignette for all slaves (for debugging purposes)
	 * @param {string} fixedTarget
	 * @returns {DocumentFragment}
	 */
	function walkPastCategory(fixedTarget) {
		return App.UI.DOM.combineNodes(...getSlaves().map(
			(s) => App.UI.DOM.makeElement("p", walkPast(s, fixedTarget))
		));
	}
};
