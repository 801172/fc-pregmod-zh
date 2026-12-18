App.UI.sellSlaves = function() {
	const el = new DocumentFragment();

	App.UI.DOM.appendNewElement("h2", el, "Selling slaves");

	const div = document.createElement("div");
	div.append(`当你在市场时，你可能想 `);
	div.append(
		App.UI.DOM.passageLink(
			`看看你自己那些表现不佳的奴隶`,
			`Underperforming Slaves`
		)
	);
	el.append(div);

	return el;
};
