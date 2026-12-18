/**
 * Renders flavor text after verifying neighboring arcology datatype cleanup.
 *
 * @returns {DocumentFragment}
 */
App.UI.Cheat.neighborArcologyCheatDatatypeCleanup = function() {
	const node = new DocumentFragment();

	App.Verify.I.arcologies();

	App.UI.DOM.appendNewElement("p", node, "你通过作弊手段影响了邻近的蜂巢都市。它们已被肆无忌惮地按照你的作弊意志所操纵。");

	App.UI.DOM.appendNewElement("p", node, "邪异恐怖以你作弊的灵魂为食，并期待未来与你进行更多交易。其影响可能十分深远，后果也十分严重。");

	return node;
};
