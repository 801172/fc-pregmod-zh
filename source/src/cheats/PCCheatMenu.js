/**
 * Renders the cheat menu for editing the player character.
 *
 * @returns {DocumentFragment}
 */
App.UI.Cheat.PCCheatMenu = function() {
	const node = new DocumentFragment();

	App.UI.DOM.appendNewElement("h2", node, "Cheat Editing Player Character");

	App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink(
		"取消",
		"Manage Personal Affairs",
	));

	const tabBar = new App.UI.Tabs.TabBar("PCCheatMenu");
	tabBar.addTab("Player", "player", App.UI.Player.design());
	tabBar.addTab("Family", "family", App.Intro.editFamily(V.PC, true));
	node.append(tabBar.render());

	return node;
};
