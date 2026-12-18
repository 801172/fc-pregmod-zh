/**
 * Verifies player datatype integrity before rendering cheat flavor text.
 *
 * @returns {DocumentFragment}
 */
App.UI.Cheat.PCCheatMenuCheatDatatypeCleanup = function() {
	App.Verify.playerState(V.PC);

	return App.Events.makeNode([`你施行黑暗仪式，向黑暗诸神祈祷，并出卖灵魂，以换取随意重塑身体和生活的力量。真是个作弊者！`]);
};
