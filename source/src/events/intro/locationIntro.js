App.Intro.locationIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`随着旧国家的崩溃与科技的停滞，贫富差距正以令人窒息的速度扩大。为了保住自己的财富，不让那些饥肠辘辘、眼红嫉妒的暴民夺走自己的财产，许多富人与权贵们开始秘密结盟，共同打造“自由城市”。这些城市建在尚未开发的荒地、人迹罕至的偏远角落，甚至漂浮在海洋之上，彻底摆脱了任何法律和忠诚的束缚。它们代表着一种全新的秩序，城市中的建筑大多采用未来主义风格，自给自足的“生态建筑”成为主流。每一座生态建筑及其内部的一切，几乎都由一个人独占掌控。而你，已经下定决心，很快就会成为这些独占者之一，拥有属于自己的世界。`,
		App.UI.DOM.makeElement("span", `你的新生态建筑将建在世界的哪个地区？`, ["intro", "question"])
	]);

	if (V.saveImported === 1) {
		const customize = document.createElement("div");
		customize.append(`作为一名经验丰富的生态建筑所有者，你可以亲自设计新生态建筑的布局。`);
		customize.append(App.UI.DOM.link("自定义你的生态建筑的布局", () => {
			Dialog.create("自定义你的摩天大楼");
			$(Dialog.body()).empty().append(App.Arcology.customLayoutEditor(V.terrain, () => Dialog.close()));
			Dialog.open();
		}));
		if (V.customBuilding) {
			App.UI.DOM.appendNewElement("span", customize, " 自定义布局已保存。", ["noteworthy"]);
		}
		node.append(customize);
	}

	const continents = new Map([
		["North America", "English"],
		["South America", "Spanish"],
		["Brazil", "Portuguese"],
		["Central Europe", "German"],
		["Western Europe", "English"],
		["Eastern Europe", "Russian"],
		["Southern Europe", "Italian"],
		["Scandinavia", "Norwegian"],
		["the Middle East", "Arabic"],
		["Africa", "Arabic"],
		["Asia", "Chinese"],
		["Japan", "Japanese"],
		["Australia", "English"],
	]);

	const linkArray = [];
	for (const [name, language] of continents) {
		linkArray.push(App.UI.DOM.passageLink(
			name,
			"Intro Summary",
			() => {
				V.continent = name;
				V.language = language;
			}
		));
	}
	node.append(App.UI.DOM.generateLinksStrip(linkArray));

	return node;
};
