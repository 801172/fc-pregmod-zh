// cSpell:ignore CHEATY

/**
 * Renders flavor text after forcing arcology datatype cleanup verification.
 *
 * @returns {DocumentFragment}
 */
App.UI.Cheat.arcologyCheatDatatypeCleanup = function() {
	const node = new DocumentFragment();

	App.Verify.playerState(V.PC);
	App.Verify.I.arcology();

	App.UI.DOM.appendNewElement("p", node, "吟唱声越来越响，作弊！作弊！作弊！");
	App.UI.DOM.appendNewElement("p", node, "生态建筑变形并改变形状，作弊！作弊！作弊！");
	App.UI.DOM.appendNewElement("p", node, "生态建筑已被永远改变，你失去了你那作弊又骗人的灵魂！");

	return node;
};
