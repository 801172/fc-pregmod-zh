App.Encyclopedia.addArticle("The Black Market", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("你或许是拱顶都市的统治者，但你并非生活在真空之中。你能做各种普通公民做不到的事，也能得到许多他们得不到的东西。因此，黑市给了不那么显眼的公民一个机会，去做或获得如同拱顶都市领袖才能体验的事。但对你这样的统治者而言，这是一个避开日常所受严格审视的机会，也是获取尖端或非法研究与技术的机会。市场本身总在四处流动，但如果你声望足够，需要时就能找到它。");
	r.toNode("div");

	r.push("你将能找到各种未来社会技术，它们并非完全非法，但很难通过常规渠道获得。每周，经销商会提供几样供你购买，但对于真正非法或不道德的商品，你唯一的选择就是去黑市。");
	r.toNode("p");

	r.push("Specialty goods:", App.Encyclopedia.link("Childhood Fertility Induced NCS"));
	r.toNode("p");

	return t;
}, "BlackMarket");

App.Encyclopedia.addArticle("Contraband and Illegal Goods", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("虽然拥有几乎任何东西都几乎不成问题，但要真正弄到手却未必总是可行。无论是地方政策还是越界的商业交易，某些商品在自由城中可能根本买不到。当然，这并不能阻止一些不太光彩的商人冒险出售它们；走私者便应运而生。违禁品和非法货物永远有市场，想买的人也从不匮乏。并非所有走私者都能成功，那些失败的很快就发现自己被摆上奴隶市场出售了。");
	r.toNode("div");

	return t;
}, "BlackMarket");

App.Encyclopedia.addArticle("Childhood Fertility Induced NCS", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("这项技术使用一种设计型逆转录病毒来设定幼态持续综合征的遗传标记，这种综合征最初被称为X综合征，于2000年代初被发现。");
	r.push("通俗地说，它", App.UI.DOM.makeElement("span", "抑制奴隶的生长和第二性征", ["gold"]), "男性和女性都有。");
	r.push("最初的情况通常是致命或危险的。");
	r.push("这种基因缺陷的修改版本无害（相对而言），并且除了生长阻滞外，它还允许奴隶继续", App.UI.DOM.makeElement("span", "development of gonads", ["lime"]), "以比平常稍快的节奏。");
	r.push("第二性征也会逆转，不过有趣的是，怀孕仍然可能。使用这种基因工程混合剂的奴隶将被永久改变，若没有强烈的化学辅助，将不再增长身高或身材，而且即便有辅助，与未受NCS诱导的奴隶相比，增长速度也会降低；一旦持续的生长治疗停止，他们会慢慢退回到孩童般的体格。");
	r.toNode("div");

	r.push(App.UI.DOM.makeElement("span", "基因篡改被视为非法，", ["red"]), "but there is also a", App.UI.DOM.makeElement("span", "道德问题，因为这剥夺了奴隶长大的权利。", ["yellow"]));
	r.toNode("p");

	r.push("仅可在以下地点购买", App.Encyclopedia.link("The Black Market"));
	r.addToLast(".");
	r.toNode("p");

	return t;
}, "BlackMarket");

App.Encyclopedia.addCategory("BlackMarket", function() {
	const r = [];
	r.push(App.Encyclopedia.link("The Black Market"));
	r.push(App.Encyclopedia.link("Contraband and Illegal Goods"));
	r.push(App.Encyclopedia.link("Gender Radicalism Research"));
	r.push(App.Encyclopedia.link("Slave Professionalism Research"));
	r.push(App.Encyclopedia.link("Transformation Fetishism Research"));
	r.push(App.Encyclopedia.link("Asset Expansionist Research"));
	r.push(App.Encyclopedia.link("Slimness Enthusiast Research"));
	r.push(App.Encyclopedia.link("Youth Preferentialism Research"));
	r.push(App.Encyclopedia.link("Hedonistic Decadence Research"));
	r.push(App.Encyclopedia.link("Childhood Fertility Induced NCS"));
	return App.UI.DOM.generateLinksStrip(r);
});
