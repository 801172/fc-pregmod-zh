App.Intro.locationIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`随着旧国家崩溃、技术停滞，贫富差距不断扩大。为了继续过上好日子而不让财产被暴民夺走，许多富人和权贵联合起来建立‘自由城市’。这些是建在未开发土地、偏远地区甚至漂浮于海上的新城市，完全不受任何效忠关系或法律约束。这些新城市建立在全新理念之上，大多数建筑都被设计成未来主义的、自给自足的‘生态建筑’。一座生态建筑及其内部的一切通常归一个人所有。而你决心很快成为那些单人所有者中的一员。`,
		App.UI.DOM.makeElement("span", `你的新生态建筑将建在世界的哪个地区？`, ["intro", "question"])
	]);

	if (V.saveImported === 1) {
		const customize = document.createElement("div");
		customize.append(`作为一名经验丰富的生态建筑所有者，你可以亲自设计新生态建筑的布局。`);
		customize.append(App.UI.DOM.link("自定义你的生态建筑的布局", () => {
			Dialog.create("Customize your arcology");
			$(Dialog.body()).empty().append(App.Arcology.customLayoutEditor(V.terrain, () => Dialog.close()));
			Dialog.open();
		}));
		if (V.customBuilding) {
			App.UI.DOM.appendNewElement("span", customize, " Custom layout saved.", ["noteworthy"]);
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
