App.Intro.slaveAgeIntro = function() {
	const node = new DocumentFragment();

	App.UI.DOM.appendNewElement("p", node, `你想在这款游戏中看到涉及18岁以下女孩的内容吗？`, ["intro", "question"]);

	makeOption([
		App.UI.DOM.passageLink("不行。", "PC Body Intro", () => {
			V.minimumSlaveAge = 18;
			V.pedoMode = 0;
		}),
		App.UI.DOM.makeElement("span", `所有奴隶都将至少年满18岁，在自由城中奴役儿童将是违法的。`, "note")
	]);

	makeOption([
		`是的，我想看到年幼至`,
		App.UI.DOM.makeTextBox(V.minimumSlaveAge, (v) => V.minimumSlaveAge = v, true),
		App.UI.DOM.passageLink("继续", "PC Body Intro", () => {
			V.pedoMode = 0;
		}),
	]);

	makeOption([
		`Yes, and`,
		App.UI.DOM.passageLink("我只想要很多萝莉。", "PC Body Intro", () => {
			V.minimumSlaveAge = 3;
			V.pedoMode = 1;
		}),
		App.UI.DOM.makeElement("span", `几乎所有随机生成的奴隶都会未满18岁，不过自定义奴隶和与特定事件相关的奴隶可能年龄更大。`, "note")
	]);

	makeOption([
		`Yes,`,
		App.UI.DOM.passageLink("我希望看着他们长大并具备生育能力。", "PC Body Intro", () => {
			V.minimumSlaveAge = 3;
			V.pedoMode = 0;
			V.precociousPuberty = 1;
			V.loliGrow = 1;
			V.fertilityAge = 10;
			V.potencyAge = 12;
			V.seeAge = 1;
		}),
		App.UI.DOM.makeElement("span", `预设。奴隶的年龄将从最小可能年龄开始随机。在某些情况下，她们可以在比正常青春期年龄（10岁）更小的时候被设为可生育，并自然成长。`, "note")
	]);

	return node;

	function makeOption(array) {
		App.UI.DOM.appendNewElement("div", node, App.Events.makeNode(array));
	}
};
