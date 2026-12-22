App.Encyclopedia.addArticle("Flaws", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "缺陷", ["bold"]), "是负面的奴隶特质。");
	r.push("它们会降低奴隶的价值和在性任务中的表现，而每种缺陷还有其他不同的效果。每种缺陷都与一个相应的");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), ","), "并且每个奴隶可以有两个缺陷（一个性缺陷和一个行为缺陷），就像癖好一样。新奴隶通常会有缺陷，艰难的经历也可能导致缺陷出现。");
	r.toParagraph();

	r.push("缺陷可以被缓和或消除，方式是通过向", App.Encyclopedia.link("女领班"), "或通过玩家角色亲自给予的关注。");
	r.push("缺陷也可以通过性癖自然地被软化或消除，如果奴隶感到幸福，缺陷也能自行消除。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Anorexic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "厌食的", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("insecure"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("除了对性任务中的价值和表现的标准惩罚外，厌食症还可能导致意外的体重下降。厌食者会享受节食但讨厌增重，并可能抵制使他们变胖的尝试。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Arrogant", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "傲慢", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("confident"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("这", App.Encyclopedia.link("submissive", "Submissives"), "恋物癖可以自然地做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "收益是有限的。");
	r.toNode("div");

	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Bitchy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "刻薄", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("cutting"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("这", App.Encyclopedia.link("humiliation", "羞辱癖"), "恋物癖可以自然地做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "收益是有限的。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Devout", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "虔诚的", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("sinful"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("极强的性欲可以自然做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "收益是有限的。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Gluttonous", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "暴食的", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("fitness"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("除了性任务中对价值和表现的常规惩罚外，贪吃者会喜欢增重却讨厌节食，并且可能会破坏让他们减肥的尝试。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("厌恶男性", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "厌恶男性", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("爱慕女性"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("胸部癖好。", "胸部癖好者"));
	r.push("对男性或那", App.Encyclopedia.link("怀孕癖", "怀孕癖好者"), "会把它软化，好让她", App.Encyclopedia.link("爱慕男性"), "instead.");
	r.push("这个缺陷也可以通过服侍玩家角色或另一名有阴茎的奴隶来消除。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("厌恶女性", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "厌恶女性", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("爱慕男性"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("cumslut", "Cumsluts"), "fetish.");
	r.push("对女性或那", App.Encyclopedia.link("怀孕癖", "怀孕癖好者"), "会把它软化，好让她", App.Encyclopedia.link("爱慕女性"), "instead.");
	r.push("通过为玩家角色或其他有阴道的奴隶服务，也可以消除这个缺陷。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Liberated", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "解放的", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("advocate"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("这", App.Encyclopedia.link("masochism", "Masochists"), "恋物癖可以自然地做到这一点。");
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "收益是有限的。");
	r.toNode("div");

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Odd", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "古怪", ["bold"]), "是一种行为", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("funny"), App.UI.DOM.combineNodes(App.Encyclopedia.link("quirk", "Quirks"), "."));
	r.push("除了对价值和性任务表现的常规惩罚外，每周", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "收益是有限的。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Apathetic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "冷漠的", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("caring"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("submissive", "Submissives"), "fetish.");
	r.push("它也可以通过以下方式去除：", App.Encyclopedia.link("dom", "Doms"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Crude", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "粗俗的", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("unflinching"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("厌恶肛交", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "厌恶肛交", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("疼痛 皇后", "疼痛肛交女王"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强大的性欲、肛门穿刺，或", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetish.");
	r.push("这个缺陷也可以通过侍奉玩家角色来消除。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("讨厌口交", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "讨厌口交", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link(" gagfuck 皇后", "塞口性交女王"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲、舌穿孔，或者是那", App.Encyclopedia.link("cumslut", "Cumsluts"), "fetish.");
	r.push("这个缺陷也可以通过侍奉玩家角色来消除。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("讨厌插入", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "讨厌插入", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("挣扎 皇后", "抗拒强暴女王"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲、阴唇穿孔，或者是那", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetish.");
	r.push("此缺陷也可以通过以下方式移除：", App.Encyclopedia.link("怀孕癖", "怀孕癖好者"), "或通过为玩家角色服务。");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Idealistic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "理想主义", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("romantic"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("submissive", "Submissives"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Judgemental", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "爱评判的", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("尺寸 皇后", "尺寸女王"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("submissive", "Submissives"), "fetish.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Repressed", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "压抑的", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("perverted"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("cumslut", "Cumsluts"), "or", App.Encyclopedia.link("buttslut", "Buttsluts"), "fetishes.");
	r.toParagraph();

	return f;
}, "slaveFlaws");

App.Encyclopedia.addArticle("Shamefast", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "羞怯的", ["bold"]), "是一名性工作者", App.Encyclopedia.link("flaw", "Flaws"), "可以被柔化成");
	r.push(App.Encyclopedia.link("tease"), App.Encyclopedia.link("quirk", "Quirks"), "通过训练，");
	r.push("a good", App.UI.DOM.combineNodes(App.Encyclopedia.link("Attendant"), ","), "强烈的性欲，或", App.Encyclopedia.link("humiliation", "羞辱癖"), "fetish.");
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
	r.push(App.Encyclopedia.link("厌恶男性"));
	r.push(App.Encyclopedia.link("厌恶女性"));
	r.push(App.Encyclopedia.link("Liberated"));
	r.push(App.Encyclopedia.link("Odd"));
	App.Events.addNode(f, ["Behavioral ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Flaws"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("Apathetic"));
	r.push(App.Encyclopedia.link("Crude"));
	r.push(App.Encyclopedia.link("厌恶肛交"));
	r.push(App.Encyclopedia.link("讨厌口交"));
	r.push(App.Encyclopedia.link("讨厌插入"));
	r.push(App.Encyclopedia.link("Idealistic"));
	r.push(App.Encyclopedia.link("Judgemental"));
	r.push(App.Encyclopedia.link("Repressed"));
	r.push(App.Encyclopedia.link("Shamefast"));
	App.Events.addNode(f, ["Sexual ", App.UI.DOM.combineNodes(App.Encyclopedia.link("Flaws"), ":"), App.UI.DOM.generateLinksStrip(r)], "div");

	return f;
});
