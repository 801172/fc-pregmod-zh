App.Encyclopedia.addArticle("Terrain Types", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "预留给背景文本的后续空间", ["note"])], "div");
	App.Events.addNode(f, ["在下方选择更具体的条目："], "div");
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("Urban Terrain", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Urban", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Low", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "bear market", ["yellow"]), "for slaves."], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["green"]), "与旧世界通商的便利。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["green"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Low", ["red"]), "cultural independence."], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("Rural Terrain", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Rural", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "bull market", ["yellow"]), "for slaves."], "div", ["indent"]);
	App.Events.addNode(f, ["与旧世界贸易的中等便利程度。"], "div", ["indent"]);
	App.Events.addNode(f, ["对难民和其他绝望人群的中等接触机会。"], "div", ["indent"]);
	App.Events.addNode(f, ["Moderate cultural independence."], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("Ravine Terrain", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Ravine", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "bull market", ["yellow"]), "for slaves."], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Low", ["red"]), "与旧世界通商的便利。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Very low", ["red"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["green"]), "cultural independence."], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("Marine Terrain", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Marine", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "适中的奴隶最低价值，以及初期平衡的奴隶市场。")], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "与旧世界贸易的中等便利程度。")], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Low", ["red"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["green"]), "cultural independence."], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("Oceanic Terrain", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Oceanic", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "High", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "bull market", ["yellow"]), "for slaves."], "div", ["indent"]);
	App.Events.addNode(f, ["与旧世界贸易的中等便利程度。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Very low", ["red"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Very high", ["green"]), "cultural independence."], "div", ["indent"]);
	App.Events.addNode(f, ["确保可以从世界各地获取奴隶，并且不会使弧光城与任何特定大陆产生关联。"], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addCategory("Terrain", function() {
	const f = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.link("Types", "Terrain Types"));
	r.push(App.Encyclopedia.link("Urban", "Urban Terrain"));
	r.push(App.Encyclopedia.link("Rural", "Rural Terrain"));
	r.push(App.Encyclopedia.link("Ravine", "Ravine Terrain"));
	r.push(App.Encyclopedia.link("Marine", "Marine Terrain"));
	r.push(App.Encyclopedia.link("Oceanic", "Oceanic Terrain"));
	App.Events.addNode(f, ["Terrain:", App.UI.DOM.generateLinksStrip(r)], "div");
	return f;
});
