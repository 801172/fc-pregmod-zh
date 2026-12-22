App.Encyclopedia.addArticle("The Black Market", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("你或许是拱顶都市的统治者，但你并非生活在真空中。你能够做各种普通公民无法企及的事，也能得到他们连想都不敢想的东西。因此，黑市为那些不那么显眼的市民提供了一个机会，让他们得以体验一些只有像你这样的拱顶都市领袖才能拥有的东西。但对你这样的人来说，黑市则是一个躲避平日里所承受的严苛审视的绝佳机会，同时也是获取最尖端、最危险的非法研究和禁忌科技的渠道。黑市本身从未在一个地方停留太久，四处游走，难以捉摸。但只要你足够有分量，声望足够高，一旦需要，它便会出现在你面前，如同一只等待猎物的毒蛇，随时准备为你提供它所掌握的一切。");
	r.toNode("div");

	r.push("你将能够找到各种未来社会的技术，它们虽不算完全违法，但想要通过正常途径得到却极为困难。每周，那些经销商都会带来几件商品供你挑选，但若你想购买那些真正非法或极度不道德的物品，你唯一的选择就只能是去黑市。");
	r.toNode("p");

	r.push("特色商品：", App.Encyclopedia.link("童年生育诱导NCS"));
	r.toNode("p");

	return t;
}, "BlackMarket");

App.Encyclopedia.addArticle("违禁品和非法商品", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("虽然拥有几乎任何东西都几乎不成问题，但真正想要到手却未必总是那么容易。无论是地方政策的限制，还是那些过于狂妄的商业交易，某些商品在自由城中根本买不到。当然，这并不能阻止一些心怀不轨的商人冒险兜售这些玩意儿；走私者就是这样应运而生的。违禁品和非法货物永远有市场，而渴望购买它们的人也从不短缺。不是所有走私者都能成功，那些失败的家伙很快就会发现自己被绑在奴隶市场的木桩上，身体被粗麻绳紧紧勒住，四肢张开，等待着下一个买家的挑选。");
	r.toNode("div");

	return t;
}, "BlackMarket");

App.Encyclopedia.addArticle("童年生育诱导NCS", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("这项技术使用一种设计型逆转录病毒来设定幼态持续综合征的遗传标记，这种综合征最初被称为X综合征，于2000年代初被发现。");
	r.push("通俗地说，它", App.UI.DOM.makeElement("span", "抑制奴隶的生长和第二性征", ["gold"]), "男性和女性都有。");
	r.push("最初的情况通常是致命或危险的。");
	r.push("这种基因缺陷的修改版本无害（相对而言），并且除了生长阻滞外，它还允许奴隶继续", App.UI.DOM.makeElement("span", "性腺发育", ["lime"]), "以比平常稍快的节奏。");
	r.push("第二性征也会被彻底逆转，但令人意外的是，怀孕依然有可能发生。被注射这种基因工程混合剂的奴隶将被永久性地改造，除非接受极端强烈的化学刺激，否则他们的身高和身体曲线将完全停止增长，而即便接受这种化学干预，其增长速度也远远不如那些未受NCS影响的奴隶。一旦这些持续的生长治疗被终止，他们的身体将缓慢地退化，重新变得如同孩童般瘦小、稚嫩，皮肤松弛、肌肉萎缩，甚至可能重新出现幼年时期的性征特征，如阴毛稀疏、乳房缩小、阴茎退化等，完全失去成年后的身体形态。");
	r.toNode("div");

	r.push(App.UI.DOM.makeElement("span", "基因篡改被视为非法，", ["red"]), "但也有一个", App.UI.DOM.makeElement("span", "道德问题，因为这剥夺了奴隶长大的权利。", ["yellow"]));
	r.toNode("p");

	r.push("仅可在以下地点购买", App.Encyclopedia.link("The Black Market"));
	r.addToLast(".");
	r.toNode("p");

	return t;
}, "BlackMarket");

App.Encyclopedia.addCategory("BlackMarket", function() {
	const r = [];
	r.push(App.Encyclopedia.link("The Black Market"));
	r.push(App.Encyclopedia.link("违禁品和非法商品"));
	r.push(App.Encyclopedia.link("性别激进主义研究"));
	r.push(App.Encyclopedia.link("奴隶专业主义研究"));
	r.push(App.Encyclopedia.link("变形癖研究"));
	r.push(App.Encyclopedia.link("资产扩张主义研究"));
	r.push(App.Encyclopedia.link("苗条爱好者研究"));
	r.push(App.Encyclopedia.link("青年优待主义研究"));
	r.push(App.Encyclopedia.link("享乐主义颓废研究"));
	r.push(App.Encyclopedia.link("童年生育诱导NCS"));
	return App.UI.DOM.generateLinksStrip(r);
});
