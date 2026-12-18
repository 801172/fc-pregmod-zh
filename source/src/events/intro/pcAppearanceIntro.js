App.Intro.PCAppearanceIntro = function() {
	const node = new DocumentFragment();

	node.append(
		`在自由城中，种族和外貌基本无关紧要；这里只有自由人和被奴役者。`,
		App.UI.DOM.makeElement("div", `仅影响外观，大多只会产生表面效果（除非你对此大做文章）。`, ["indent", "note"])
	);

	const options = new App.UI.OptionsGroup();
	App.UI.Player.appearance(options);
	node.append(options.render());

	if (isFertile(V.PC, true)) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink(
			"继续玩家角色自定义",
			"PC Preg Intro",
			() => resetEyeColor(V.PC)
		));
	} else {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink(
			"完成玩家角色自定义",
			"PC Experience Intro",
			() => resetEyeColor(V.PC)
		));
	}

	return node;
};
