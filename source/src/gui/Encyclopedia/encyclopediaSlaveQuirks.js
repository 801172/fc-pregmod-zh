App.Encyclopedia.addArticle("Quirks", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Quirks", ["bold"]));
	r.push("是正面的奴隶特质。它们会提高奴隶的价值和性任务中的表现，而且每种特质还有其他不同的效果。每种特质都与一个相应的");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), ", 而且每个奴隶可以拥有两种怪癖 (一种性怪癖和一种行为怪癖), just like flaws. Quirks may appear randomly, but the most reliable way to give slaves quirks is to soften flaws."));
	r.toParagraph();

	r.push("这", App.Encyclopedia.link("Head Girl"), "可以被命令弱化缺陷，那");
	r.push(App.Encyclopedia.link("Attendant"), "能淡化在其中休息的奴隶的缺陷。", App.UI.DOM.combineNodes(App.Encyclopedia.link("Spa"), ","));
	r.push("并且玩家角色可以通过亲自关注来缓和缺陷。某些缺陷也可以通过恋物癖、高性欲或其他因素自然地软化成怪癖。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Adores men", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Adores men", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("hates women"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.Encyclopedia.link("pregnancy fetishists", "Pregnancy Fetishists"), "如果能够怀孕，或者", App.Encyclopedia.link("cumsluts"), "otherwise.");
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "若玩家角色为男性化，则承担职责，并提高获得额外XY吸引力的几率。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Adores women", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Adores women", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("hates men"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.Encyclopedia.link("pregnancy fetishists", "Pregnancy Fetishists"), "如果能够让其他人受孕，或者", App.Encyclopedia.link("breast fetishists", "Boob Fetishists"), "otherwise.");
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "若玩家角色为女性化，则承担职责，并提高获得额外XX吸引力的几率。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Advocate", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Advocate", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("liberated"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("submissive", "Submissives"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "while performing");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("public service", "Public Service"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Confident", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Confident", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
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
	r.push(App.UI.DOM.makeElement("span", "Cutting", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("bitchy"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("sadists"), ", 并且这种特性也可以强化现有的"), App.UI.DOM.combineNodes(App.Encyclopedia.link("dominance fetish", "Doms"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "while performing", App.UI.DOM.combineNodes(App.Encyclopedia.link("whoring"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Fitness", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Fitness", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("gluttonous"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("除了标准价值和性分配优势外，她们每周还会获得额外的性欲，并且更擅长锻炼。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Funny", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Funny", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("odd"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("masochists"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "while performing", App.UI.DOM.combineNodes(App.Encyclopedia.link("public service", "Public Service"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Insecure", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Insecure", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("anorexic"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("submissive", "Submissives"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成", App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "duty.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Sinful", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Sinful", ["bold"]), "is a behavioral", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("devout"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("humiliation fetishists", "Humiliation Fetishists"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "当处于乱伦关系中以及在进行表演时", App.UI.DOM.combineNodes(App.Encyclopedia.link("whoring"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Caring", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Caring", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("apathetic"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("submissive", "Submissives"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "while performing");
	r.push(App.Encyclopedia.link("whoring"), "and nannying.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Gagfuck Queen", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Gagfuck Queen", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("hates oral"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("cumsluts"), "."));
	r.push("除了常规的价值和性分配方面的优势外，他们还喜欢住在配有阳具形状食物分配器的升级版顶层公寓里。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Painal Queen", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Painal Queen", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("hates anal"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("buttsluts"), "."));
	r.push("除了标准的价值和性任务优势外，他们还享受住在配有性玩具毒品分配器的豪华公寓里。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Perverted", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Perverted", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("repressed"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.UI.DOM.combineNodes(App.Encyclopedia.link("humiliation fetishists", "Humiliation Fetishists"), ".")));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "处于乱伦关系时，并且每周获得额外的性欲。");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Romantic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Romantic", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("idealistic"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("pregnancy fetishists", "Pregnancy Fetishists"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "on", App.Encyclopedia.link("fucktoy"), "duty.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Size Queen", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Size Queen", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("judgemental"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("buttsluts"), "."));
	r.push("除了标准价值和性取向分配方面的优势外，它们会如此享受与天赋异禀、精力充沛的奴隶的关系，以至于它们的伴侣会得到");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "benefits, too.");
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Strugglefuck Queen", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Strugglefuck Queen", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("hates penetration"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("masochists"), "."));
	r.push("除了标准价值和性角色分配优势外，这个怪癖还能避免");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "如果奴隶被分配为");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("sexual servant", "Sexual Servitude"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Tease", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Tease", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("shamefast"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("humiliation fetishists", "Humiliation Fetishists"), "."));
	r.push("除了标准价值和性角色分配优势外，他们还能获得额外加成");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "while performing");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("public service", "Public Service"), "."));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addArticle("Unflinching", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Unflinching", ["bold"]), "is a sexual", App.Encyclopedia.link("quirk", "Quirks"), "developed from the");
	r.push(App.Encyclopedia.link("crude"), App.UI.DOM.combineNodes(App.Encyclopedia.link("flaw", "Flaws"), "."));
	r.push("奴隶可能会自然成为", App.UI.DOM.combineNodes(App.Encyclopedia.link("masochists"), "."));
	r.push("除了标准的价值和性别分配优势外，在流失的几周里她们还会经历部分回升");
	r.push(App.Encyclopedia.link("devotion.", "From Rebellious to Devoted", "hotpink"));
	r.toNode("div");

	return f;
}, "slaveQuirks");

App.Encyclopedia.addCategory("slaveQuirks", function() {
	const f = new DocumentFragment();
	let r = [];
	r.push(App.Encyclopedia.link("Adores men"));
	r.push(App.Encyclopedia.link("Adores women"));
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
	r.push(App.Encyclopedia.link("Gagfuck Queen"));
	r.push(App.Encyclopedia.link("Painal Queen"));
	r.push(App.Encyclopedia.link("Perverted"));
	r.push(App.Encyclopedia.link("Romantic"));
	r.push(App.Encyclopedia.link("Size Queen"));
	r.push(App.Encyclopedia.link("Strugglefuck Queen"));
	r.push(App.Encyclopedia.link("Tease"));
	r.push(App.Encyclopedia.link("Unflinching"));
	App.Events.addNode(f, ["Sexual ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Quirks"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	return f;
});
