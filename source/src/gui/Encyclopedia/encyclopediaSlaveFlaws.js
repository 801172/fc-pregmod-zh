App.Encyclopedia.addArticle("Flaws", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Flaws", ["bold"]), "是负面的奴隶特质。");
	r.push("它们会降低奴隶的价值和在性任务中的表现，而每种缺陷还有其他不同的效果。每种缺陷都与一个相应的");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), ","), "并且每个奴隶可以有两个缺陷（一个性缺陷和一个行为缺陷），就像癖好一样。新奴隶通常会有缺陷，艰难的经历也可能导致缺陷出现。");
	r.toParagraph();

	r.push("Flaws can softened or removed either by orders given to the", App.Encyclopedia.link("Head Girl"), "或通过玩家角色亲自给予的关注。");
	r.push("缺陷也可以通过性癖自然地被软化或消除，如果奴隶感到幸福，缺陷也能自行消除。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Anorexic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Anorexic", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("insecure"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("除了对性任务中的价值和表现的标准惩罚外，厌食症还可能导致意外的体重下降。厌食者会享受节食但讨厌增重，并可能抵制使他们变胖的尝试。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Arrogant", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Arrogant", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("confident"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("这", App.Encyclopedia.link("submissive", "Submissives"), "恋物癖可以自然地做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "gains are limited.");
	r.toNode("div");

	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Bitchy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Bitchy", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("cutting"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("这", App.Encyclopedia.link("humiliation", "Humiliation Fetishists"), "恋物癖可以自然地做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "gains are limited.");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Devout", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Devout", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("sinful"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("极强的性欲可以自然做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "gains are limited.");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Gluttonous", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Gluttonous", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("fitness"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("除了性任务中对价值和表现的常规惩罚外，贪吃者会喜欢增重却讨厌节食，并且可能会破坏让他们减肥的尝试。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Hates men", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Hates men", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("adores women"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("boob fetish.", "Boob Fetishists"));
	r.push("对男性或那", App.Encyclopedia.link("pregnancy fetish", "Pregnancy Fetishists"), "会把它软化，好让她", App.Encyclopedia.link("adores men"), "instead.");
	r.push("这个缺陷也可以通过服侍玩家角色或另一名有阴茎的奴隶来消除。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Hates women", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Hates women", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("adores men"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("cumslut", "Cumsluts"), "fetish.");
	r.push("对女性或那", App.Encyclopedia.link("pregnancy fetish", "Pregnancy Fetishists"), "会把它软化，好让她", App.Encyclopedia.link("adores women"), "instead.");
	r.push("通过为玩家角色或其他有阴道的奴隶服务，也可以消除这个缺陷。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Liberated", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Liberated", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("advocate"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("这", App.Encyclopedia.link("masochism", "Masochists"), "恋物癖可以自然地做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "gains are limited.");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Odd", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Odd", ["bold"]), "is a behavioral", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("funny"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "gains are limited.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Apathetic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Apathetic", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("caring"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("submissive", "Submissives"), "fetish.");
	r.push("它也可以通过以下方式去除：", App.Encyclopedia.link("dom", "Doms"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Crude", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Crude", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("unflinching"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Hates anal", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Hates anal", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("painal queen", "Painal Queen"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强大的性欲、肛门穿刺，或", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetish.");
	r.push("这个缺陷也可以通过侍奉玩家角色来消除。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Hates oral", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Hates oral", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("gagfuck queen", "Gagfuck Queen"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲、舌穿孔，或者是那", App.Encyclopedia.link("cumslut", "Cumsluts"), "fetish.");
	r.push("这个缺陷也可以通过侍奉玩家角色来消除。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Hates penetration", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Hates penetration", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("strugglefuck queen", "Strugglefuck Queen"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲、阴唇穿孔，或者是那", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetish.");
	r.push("此缺陷也可以通过以下方式移除：", App.Encyclopedia.link("pregnancy fetish", "Pregnancy Fetishists"), "或通过为玩家角色服务。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Idealistic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Idealistic", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("romantic"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("submissive", "Submissives"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Judgemental", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Judgemental", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("size queen", "Size Queen"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("submissive", "Submissives"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Repressed", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Repressed", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("perverted"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("cumslut", "Cumsluts"), "or", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetishes.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Shamefast", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Shamefast", ["bold"]), "is a sexual", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("tease"), App.Encyclopedia.link("quirk", "Quirks"), "by training,");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("humiliation", "Humiliation Fetishists"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addCategory("slaveFlaws", function() {
	const f = new DocumentFragment();
	let r = [];
	r.push(App.Encyclopedia.link("Anorexic"));
	r.push(App.Encyclopedia.link("Arrogant"));
	r.push(App.Encyclopedia.link("Bitchy"));
	r.push(App.Encyclopedia.link("Devout"));
	r.push(App.Encyclopedia.link("Gluttonous"));
	r.push(App.Encyclopedia.link("Hates men"));
	r.push(App.Encyclopedia.link("Hates women"));
	r.push(App.Encyclopedia.link("Liberated"));
	r.push(App.Encyclopedia.link("Odd"));
	App.Events.addNode(f, ["Behavioral ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Flaws"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("Apathetic"));
	r.push(App.Encyclopedia.link("Crude"));
	r.push(App.Encyclopedia.link("Hates anal"));
	r.push(App.Encyclopedia.link("Hates oral"));
	r.push(App.Encyclopedia.link("Hates penetration"));
	r.push(App.Encyclopedia.link("Idealistic"));
	r.push(App.Encyclopedia.link("Judgemental"));
	r.push(App.Encyclopedia.link("Repressed"));
	r.push(App.Encyclopedia.link("Shamefast"));
	App.Events.addNode(f, ["Sexual ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Flaws"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	return f;
});
