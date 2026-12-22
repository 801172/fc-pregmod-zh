App.Encyclopedia.addArticle("Quirks", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "癖好", ["bold"]));
	r.push("是正面的奴隶特质。它们会提高奴隶的价值和性任务中的表现，而且每种特质还有其他不同的效果。每种特质都与一个相应的");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "，而且每个奴隶可以拥有两种怪癖（一种性怪癖和一种行为怪癖），就像缺陷一样。怪癖可能会随机出现，但最可靠的方法是通过消除缺陷来给奴隶赋予怪癖。"));
	r.toParagraph();

	r.push("这", App.Encyclopedia.link("女领班"), "可以被命令弱化缺陷，那");
	r.push(App.Encyclopedia.link("Attendant"), "能淡化在其中休息的奴隶的缺陷。", App.UI.DOM.combineNodes(App.Encyclopedia.link("Spa"), ","));
	r.push("并且玩家角色可以通过亲自关注来缓和缺陷。某些缺陷也可以通过恋物癖、高性欲或其他因素自然地软化成怪癖。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("喜爱男性", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "喜爱男性", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("憎恨女人"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.Encyclopedia.link("怀孕癖者", "怀孕癖好者"), "如果能够怀孕，或者", App.Encyclopedia.link("cumsluts"), "otherwise.");
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "若玩家角色为男性化，则承担职责，并提高获得额外XY吸引力的几率。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("喜爱女性", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "喜爱女性", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("憎恨男人"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.Encyclopedia.link("怀孕癖者", "怀孕癖好者"), "如果能够让其他人受孕，或者", App.Encyclopedia.link("乳房癖者", "胸部癖好者"), "otherwise.");
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "若玩家角色为女性化，则承担职责，并提高获得额外XX吸引力的几率。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Advocate", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "拥护者", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("liberated"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("submissive", "Submissives"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "在执行时");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("公共服务", "公共服务"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Confident", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "自信的", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("arrogant"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("doms"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "duty.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Cutting", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "尖刻的", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("bitchy"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("sadists"), ", 并且这种特性也可以强化现有的"), App.UI.DOM.combineNodes(App.Encyclopedia.link("支配癖", "Doms"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "在执行时", App.UI.DOM.combineNodes(App.Encyclopedia.link("whoring"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Fitness", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "健身", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("gluttonous"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("除了标准价值和性分配优势外，她们每周还会获得额外的性欲，并且更擅长锻炼。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Funny", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "风趣的", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("odd"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("masochists"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "在执行时", App.UI.DOM.combineNodes(App.Encyclopedia.link("公共服务", "公共服务"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Insecure", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "缺乏安全感", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("anorexic"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("submissive", "Submissives"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成", App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "duty.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Sinful", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "罪孽深重", ["bold"]), "是一种行为", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("devout"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("羞辱癖者", "羞辱癖"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "当处于乱伦关系中以及在进行表演时", App.UI.DOM.combineNodes(App.Encyclopedia.link("whoring"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Caring", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "体贴", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("apathetic"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("submissive", "Submissives"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "在执行时");
	r.push(App.Encyclopedia.link("whoring"), "以及保姆行为。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("塞口性交女王", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "塞口性交女王", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("厌恶口交"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("cumsluts"), "."));
	r.push("除了常规的价值和性分配方面的优势外，他们还喜欢住在配有阳具形状食物分配器的升级版顶层公寓里。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("疼痛肛交女王", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "疼痛肛交女王", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("厌恶肛交"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("buttsluts"), "."));
	r.push("除了标准的价值和性任务优势外，他们还享受住在配有性玩具毒品分配器的豪华公寓里。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Perverted", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "变态", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("repressed"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.UI.DOM.combineNodes(App.Encyclopedia.link("羞辱癖者", "羞辱癖"), ".")));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "处于乱伦关系时，并且每周获得额外的性欲。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Romantic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "浪漫", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("idealistic"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("怀孕癖者", "怀孕癖好者"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "duty.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("尺寸女王", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "尺寸女王", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("judgemental"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("buttsluts"), "."));
	r.push("除了标准价值和性取向分配方面的优势外，它们会如此享受与天赋异禀、精力充沛的奴隶的关系，以至于它们的伴侣会得到");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "好处也存在。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("抗拒强暴女王", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "抗拒强暴女王", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("厌恶插入"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("masochists"), "."));
	r.push("除了标准价值和性角色分配优势外，这个怪癖还能避免");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "如果奴隶被分配为");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("性奴仆", "性奴役"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Tease", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "挑逗", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("shamefast"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("羞辱癖者", "羞辱癖"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "在执行时");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("公共服务", "公共服务"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Unflinching", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "毫不退缩", ["bold"]), "是一名性工作者", App.Encyclopedia.link("quirk", "Quirks"), "源自");
	r.push(App.Encyclopedia.link("crude"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("masochists"), "."));
	r.push("除了标准的价值和性别分配优势外，在流失的几周里她们还会经历部分回升");
	r.push(App.Encyclopedia.link("devotion.", "从叛逆到忠诚", "hotpink"));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addCategory("slaveQuirks", function() {
	const f = new DocumentFragment();
	let r = [];
	r.push(App.Encyclopedia.link("喜爱男性"));
	r.push(App.Encyclopedia.link("喜爱女性"));
	r.push(App.Encyclopedia.link("Advocate"));
	r.push(App.Encyclopedia.link("Confident"));
	r.push(App.Encyclopedia.link("Cutting"));
	r.push(App.Encyclopedia.link("Fitness"));
	r.push(App.Encyclopedia.link("Funny"));
	r.push(App.Encyclopedia.link("Insecure"));
	r.push(App.Encyclopedia.link("Sinful"));
	App.Events.addNode(f, ["Behavioral ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Quirks"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("Caring"));
	r.push(App.Encyclopedia.link("塞口性交女王"));
	r.push(App.Encyclopedia.link("疼痛肛交女王"));
	r.push(App.Encyclopedia.link("Perverted"));
	r.push(App.Encyclopedia.link("Romantic"));
	r.push(App.Encyclopedia.link("尺寸女王"));
	r.push(App.Encyclopedia.link("抗拒强暴女王"));
	r.push(App.Encyclopedia.link("Tease"));
	r.push(App.Encyclopedia.link("Unflinching"));
	App.Events.addNode(f, ["Sexual ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Quirks"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	return f;
});
