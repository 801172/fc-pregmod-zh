App.Intro.tradeIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`大多数自由城市都奉行极端自由意志主义甚至无政府资本主义原则。最初的自由城市尝试过契约奴役，这迅速演变成了广泛的奴隶制。如今，自由城市整体上本质上是一个蓄奴社会，并维持着繁荣的奴隶贸易，靠旧世界部分地区的恶劣条件牟利。`,
		App.UI.DOM.makeElement("span", `旧世界国家总体上对这种交易持什么态度？`, ["intro", "question"])
	]);

	App.Events.addResponses(node, [
		new App.Events.Result(`他们视而不见，甚至串通一气。`, complicit, `来自世界各地的奴隶将会出现。`),
		new App.Events.Result(`他们已经尽力而为，试图阻止这件事。`, little, `几乎所有奴隶都来自生态建筑所在的大陆。`),
		new App.Events.Result(`反应褒贬不一。`, mixed, `这将绕过生态建筑的位置限制，让你在购买不可自定义的奴隶时调整遇到的国籍。`),
	]);

	return node;

	function complicit() {
		V.internationalTrade = 1;
		V.customVariety = 0;
		Engine.play("Extreme Intro");
		return ``;
	}

	function little() {
		V.internationalTrade = 0;
		V.customVariety = 0;
		Engine.play("Extreme Intro");
		return ``;
	}

	function mixed() {
		V.internationalTrade = 0;
		V.customVariety = 1;
		V.customWA = 1;
		Engine.play("Customize Slave Trade");
		return ``;
	}
};
