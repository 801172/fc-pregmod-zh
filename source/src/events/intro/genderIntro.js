App.Intro.genderIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`自由城市在性方面极为放纵，性奴役随处可见，几乎成为社会常态。一些早期的自由城市不仅保留了传统的性别角色，甚至进一步强化了这种观念，要求男性必须阳刚、女性必须柔弱。然而，另一些城市则对这种性别角色进行了别出心裁的扭曲，认为所有性奴都必须是女性，无论她们的生理构造如何。极少数城市甚至极端地推行对天生为男性的奴隶进行彻底的社会性女性化改造，迫使他们穿上女性服饰，接受女性角色的训练，使他们彻底失去男性特征；在这些城市中，真正的生理女性奴隶反而成了极为罕见的存在，几乎绝迹。`,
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
