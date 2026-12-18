App.Intro.extremeIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`早期的自由城市是法律鞭长莫及的蛮荒之地。在一些最堕落的地方，奴隶的身体、心智乃至生命都是权贵富豪的玩物。尽管现代自由城市千差万别，但大多数新社区都曾就极端做法究竟是无序社会的弊病还是其好处之一做出选择。`,
		App.UI.DOM.makeElement("span", `大多数自由城市对早期的过激行为作何反应？`, ["intro", "question"])
	]);

	App.Events.addResponses(node, [
		new App.Events.Result(`它们从他身旁退开了。`, drewBack, `截肢和阉割等极端内容不会出现。`),
		new App.Events.Result(`他们沉醉其中。`, reveled, `将出现极端内容。`),
		new App.Events.Result(`他们从中退却，但仍富有创造力。`, creative, `极端内容不会出现，但超妊娠相关内容可能会出现。`),
		new App.Events.Result(`他们沉溺其中，而且格外富有创意。`, inventive, `将出现极端内容，包括超常怀孕相关内容`),
	]);

	return node;

	function drewBack() {
		V.seeExtreme = 0;
		Engine.play("Gender Intro");
		return ``;
	}

	function reveled() {
		V.seeExtreme = 1;
		Engine.play("Gender Intro");
		return ``;
	}

	function creative() {
		V.seeExtreme = 0;
		V.seeHyperPreg = 1;
		Engine.play("Gender Intro");
		return ``;
	}

	function inventive() {
		V.seeExtreme = 1;
		V.seeHyperPreg = 1;
		Engine.play("Gender Intro");
		return ``;
	}
};
