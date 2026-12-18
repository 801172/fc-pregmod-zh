App.Intro.genderIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`自由城市在性方面是放荡不羁的地方，性奴役无处不在。一些早期自由城市维护甚至强化传统性别角色，期望男人像男人、女人像女人。另一些则认同对这些性别角色的一种有趣改良，认为任何性奴都是女性，无论其生理性别如何。少数城市甚至极力推崇对天生为男性的奴隶进行社会性女性化；在这些地方，生理女性奴隶十分罕见。`,
		App.UI.DOM.makeElement("span", `哪种自由城市最终占据了主导地位？`, ["intro", "question"])
	]);

	App.Events.addResponses(node, [
		new App.Events.Result(`那些对谁可以成为女奴持开放态度的自由城市。`, open, `默认设置。大多数奴隶的生理性别将为女性，且所有内容都将可用。`),
		new App.Events.Result(`理解女孩就是女孩的自由城市。`, girlIsGirl, `几乎所有奴隶都会是生理女性，这会限制部分内容。`),
		new App.Events.Result(`自由城邦明白，女孩就是女孩，只是有一些例外。`, exceptions, `此选项会令几乎所有生成的奴隶为女性，但允许通过手术安装某个器官。`),
		new App.Events.Result(`面向偏爱带把女孩的《Free Cities》。`, slaveIsBoy, `几乎所有奴隶都会是生理男性，这会限制部分内容。`),
	]);

	return node;

	function open() {
		V.seeDicks = 25;
		Engine.play("Slave Age Intro");
		return ``;
	}

	function girlIsGirl() {
		V.seeDicks = 0;
		Engine.play("Slave Age Intro");
		return ``;
	}

	function exceptions() {
		V.seeDicks = 0;
		V.makeDicks = 1;
		Engine.play("Slave Age Intro");
		return ``;
	}

	function slaveIsBoy() {
		V.seeDicks = 100;
		Engine.play("Slave Age Intro");
		return ``;
	}
};
