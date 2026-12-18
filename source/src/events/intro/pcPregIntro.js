App.Intro.PCPregIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`你拥有功能正常的女性生殖系统，因此也有月经周期。女性作为奴隶主和生态建筑所有者已经面临诸多艰难，而怀孕，再加上社会对支配方被插入的强烈反感，使大多数怀孕的所有者陷入困境。作为额外的预防措施，由于没有什么能阻止所有者与其他所有者发生关系，避孕药在自由女性中很常见。`,
		App.UI.DOM.makeElement("span", `你对服用避孕药持什么态度？`, ["intro", "question"])
	]);

	// <p>
	let r = [];
	let linkArray = [];
	r.push(`你是`);
	if (V.PC.contraceptives === 1) {
		r.push(`对当母亲不感兴趣。`);
		linkArray.push(App.UI.DOM.passageLink(
			"Risky",
			"PC Preg Intro",
			() => {
				V.PC.contraceptives = 0;
				V.PC.preg = 0;
			}
		));
	} else if (V.PC.preg === 0) {
		r.push(`有生育能力，而且你知道风险。`);
		linkArray.push(App.UI.DOM.passageLink(
			"Safe",
			"PC Preg Intro",
			() => {
				V.PC.contraceptives = 1;
				V.PC.preg = 0;
			}
		));
		linkArray.push(App.UI.DOM.passageLink(
			"About that...",
			"PC Preg Intro",
			() => {
				V.PC.preg = 10;
				V.PC.contraceptives = 0;
			}
		));
	} else if (V.PC.preg > 42) {
		r.push(`正骄傲地怀着八胞胎，他们现在就要出生了。`);
		linkArray.push(App.UI.DOM.passageLink(
			"Not pregnant",
			"PC Preg Intro",
			() => {
				V.PC.preg = 0;
				V.PC.pregType = 0;
				V.PC.labor = 0;
				V.PC.contraceptives = 0;
			}
		));
	} else if (V.PC.preg > 37) {
		r.push(`${V.PC.preg} 周孕期，马上就要临盆了。`);
		linkArray.push(App.UI.DOM.passageLink(
			"Not pregnant",
			"PC Preg Intro",
			() => {
				V.PC.preg = 0;
				V.PC.pregType = 0;
				V.PC.contraceptives = 0;
			}
		));
		linkArray.push(App.UI.DOM.passageLink(
			"生育药剂用过量了",
			"PC Preg Intro",
			() => {
				V.PC.preg = 43;
				V.PC.pregType = 8;
				V.PC.labor = 1;
				V.PC.contraceptives = 0;
			}
		));
	} else {
		r.push(`already pregnant.`);
		linkArray.push(App.UI.DOM.passageLink(
			"Fertile",
			"PC Preg Intro",
			() => {
				V.PC.preg = 0;
				V.PC.contraceptives = 0;
			}
		));
		linkArray.push(App.UI.DOM.passageLink(
			"使其极度怀孕",
			"PC Preg Intro",
			() => {
				V.PC.preg = 40;
				V.PC.contraceptives = 0;
			}
		));
	}
	App.Events.addParagraph(node, [
		r.join(" "),
		App.UI.DOM.generateLinksStrip(linkArray),
		App.UI.DOM.makeElement("span", `怀孕或使人怀孕会提高难度。`, "note")
	]);

	App.UI.DOM.appendNewElement("p", node, `激素可能是个有趣的东西，但它们对你有何影响？`, ["intro", "question"]);

	r = [];
	r.push(`你是`);
	if (V.PC.pregMood === 1) {
		r.push(`当你荷尔蒙旺盛时温柔而慈母般。`);
	} else if (V.PC.pregMood === 0) {
		r.push(`完全掌控着自己。`);
	} else {
		r.push(`当你荷尔蒙旺盛时，咄咄逼人且盛气凌人。`);
	}
	const options = new App.UI.OptionsGroup();
	options.addOption(r.join(" "), "pregMood", V.PC)
		.addValueMap(new Map([
			["Normal", 0],
			["Motherly", 1],
			["Aggressive", 2]
		]))
		.addComment(`荷尔蒙引发的情绪可能会改变某些性爱场景，也会改变奴隶对你的反应。`);
	node.append(options.render());

	App.UI.DOM.appendNewElement("p", node, App.UI.DOM.passageLink(
		"确认玩家角色自定义",
		"PC Experience Intro"
	));
	return node;
};

