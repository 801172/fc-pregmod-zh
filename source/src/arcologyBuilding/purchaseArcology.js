/**
 * Builds the purchase-arcology UI panel
 * @returns {HTMLDivElement}
 */
App.Arcology.purchase = function() {
	const div = document.createElement("div");
	const linkDiv = document.createElement("div");

	div.append(linkDiv);
	linkDiv.append(
		`你还可以购买一座新的生态建筑，搬到新地点。你将再次成为一个没有任何名声的无名人物。`,
		App.UI.DOM.makeElement("div", App.UI.DOM.link(`See arcologies`, () => {
			App.UI.DOM.replace(linkDiv, purchase());
		}), ['indent']),
	);

	/**
	 * Builds the expanded list of purchasable arcologies
	 * @returns {DocumentFragment}
	 */
	function purchase() {
		const frag = new DocumentFragment();

		const h3 = App.UI.DOM.makeElement("h3", `Purchase an arcology`);

		frag.append(h3, App.Intro.generateEstablishedArcologies());

		return frag;
	}

	return div;
};
