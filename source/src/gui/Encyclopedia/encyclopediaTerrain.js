App.Encyclopedia.addArticle("地形类型", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "预留给背景文本的后续空间", ["note"])], "div");
	App.Events.addNode(f, ["在下方选择更具体的条目："], "div");
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("城市地形", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "城市", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "低", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "熊市", ["yellow"]), "适用于奴隶。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["green"]), "与旧世界通商的便利。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["green"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "低", ["red"]), "文化独立性。"], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("农村地形", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "乡村", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "牛市", ["yellow"]), "适用于奴隶。"], "div", ["indent"]);
	App.Events.addNode(f, ["与旧世界贸易的中等便利程度。"], "div", ["indent"]);
	App.Events.addNode(f, ["对难民和其他绝望人群的中等接触机会。"], "div", ["indent"]);
	App.Events.addNode(f, ["中等文化独立性。"], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("峡谷地形", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "沟壑", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "牛市", ["yellow"]), "适用于奴隶。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "低", ["red"]), "与旧世界通商的便利。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "极低", ["red"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["green"]), "文化独立性。"], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("海洋地形", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "海洋", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "适中的奴隶最低价值，以及初期平衡的奴隶市场。")], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "与旧世界贸易的中等便利程度。")], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "低", ["red"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["green"]), "文化独立性。"], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addArticle("海洋地形", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "远洋", ["bold"]), "地形是弧光城市所在自由城的可能设定之一。它提供："], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "高亢", ["yellow"]), "最低奴隶价值和初始值", App.UI.DOM.makeElement("span", "牛市", ["yellow"]), "适用于奴隶。"], "div", ["indent"]);
	App.Events.addNode(f, ["与旧世界贸易的中等便利程度。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "极低", ["red"]), "接触难民和其他绝望之人。"], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "极高", ["green"]), "文化独立性。"], "div", ["indent"]);
	App.Events.addNode(f, ["确保可以从世界各地获取奴隶，并且不会使弧光城与任何特定大陆产生关联。"], "div", ["indent"]);
	return f;
}, "Terrain");

App.Encyclopedia.addCategory("Terrain", function() {
	const f = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.link("Types", "地形类型"));
	r.push(App.Encyclopedia.link("Urban", "城市地形"));
	r.push(App.Encyclopedia.link("Rural", "农村地形"));
	r.push(App.Encyclopedia.link("Ravine", "峡谷地形"));
	r.push(App.Encyclopedia.link("Marine", "海洋地形"));
	r.push(App.Encyclopedia.link("Oceanic", "海洋地形"));
	App.Events.addNode(f, ["Terrain:", App.UI.DOM.generateLinksStrip(r)], "div");
	return f;
});
