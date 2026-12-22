App.Encyclopedia.addArticle("获得奴隶", function() {
	const f = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", f, "预留给背景文本的后续空间", ["note"]);
	App.UI.DOM.appendNewElement("p", f, "在下方选择更具体的条目：");
	return f;
}, "obtainingSlaves");

App.Encyclopedia.addArticle("被绑架的奴隶", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["从声名狼藉到出身高贵的奴隶贩子成群结队地造访自由城市。他们的货物通常按现状出售，且不问来路。这通常意味着他们手上的奴隶是被强行绑架来的——被铁链锁住四肢，撕裂皮肉，用鞭子抽打至皮开肉绽，直到他们无力反抗。这些奴隶通常叛逆，往往浑身布满淤青、溃烂的伤口和肮脏的体液，而且总是很便宜。"]);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	return f;
}, "obtainingSlaves");

App.Encyclopedia.addArticle("奴隶学校", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	if (V.minimumSlaveAge) {
		r.push(`在自由城市，拥有未满${V.minimumSlaveAge}岁的人是违法的。`);
		r.push(`不过，持有对某个孩子未来所有权的权益是合法的，只要他们达到${V.minimumSlaveAge}岁生日。`);
	}
	r.push("自由城设有所谓的“孤儿院”，但实际上它们是奴隶学校。");
	if (V.minimumSlaveAge) {
		r.push("当然，指导不能包含性训练，因此转而侧重于服从和体能。");
	}
	App.Events.addParagraph(f, r);

	r = [];
	r.push("标准奴隶学校按照严格模板生产商品。他们的货品保证是");
	r.push(App.Encyclopedia.link("健康状况良好，", "Health", "健康公司"));
	r.push("体型匀称");
	r.push(App.Encyclopedia.link("weight,", "Weight"));
	r.push(App.Encyclopedia.link("身体改造", "奴隶修改"));
	r.push("free,");
	if (!V.minimumSlaveAge || V.minimumSlaveAge < 19) {
		r.push(`${V.minimumSlaveAge ? V.minimumSlaveAge : "up"} 至 19 岁，`);
	}
	r.push("非常顺从，而且是 100% 处女。");
	r.push("少数学校专门经营拥有非标准器官的奴隶或改造过的奴隶，但大多数为了维护品牌形象，只限于天然女性。");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["最近，人们开始普遍在出售这些学徒之前，就用药物对其进行治疗，这已经持续了好几年。并非所有孤儿院都参与这种有争议的做法，通常被合理化为\"关注孤儿的医疗福利\"，但你偶尔会看到一些新鲜的奴隶被出售，他们的乳房和臀部发育得异常好，与他们的年龄不符。这些情况非常罕见，因为奴隶制度的新鲜程度意味着很少有奴隶从小就是奴隶。显然，随着自由城市的发展成熟，以这种方式对待的奴隶将会变得越来越普遍。"]);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	return f;
}, "obtainingSlaves");

App.Encyclopedia.addArticle("Stables", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["在任何时候，自由城市中都有数百名新奴隶被挂牌出售。由于这些奴隶都经过训练所的培训，因此他们通常比较听话，身体状况良好，并具备基本的性技能，但绝不会是处女。"]);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	return f;
}, "obtainingSlaves");

App.Encyclopedia.addArticle("家庭资产清算", function() {
	const f = new DocumentFragment();


	App.Events.addParagraph(f, ["凡是对彼此有亲缘关系的奴隶有需求的地方，供给自然就会出现。"]);

	App.Events.addParagraph(f, ["来自外部世界的奴隶供应商深知，成对的奴隶——无论是母女还是姐妹——能卖出更高的价格。这种特殊的商品，最好去那些专门经营这类生意的经销商那里寻找。毕竟需求如此旺盛，只有经验老到的经销商才具备足够的技术与设备，能够识破那些供应商为了将奴隶伪装成亲属而使用的各种狡诈手段。"]);

	App.Events.addParagraph(f, ["大自然似乎刻意让双胞胎奴隶的需求远远超过供给。由于奴隶制是新近出现的，目前被奴役的人大多数生来自由，所以奴隶训练师很难解决这个问题。不过，随着繁育者改进生育治疗，未来几十年双胞胎奴隶的数量应该会大幅增加。"]);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	return f;
}, "obtainingSlaves");

App.Encyclopedia.addArticle("直销", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["有时，一位老牌奴隶主会出于经济需要、因为对她厌倦，或因为把训练独特奴隶当作爱好，而卖掉一名受过训练并经过改造的奴隶。"]);

	App.Events.addParagraph(f, ["自由城邦中一些最有权势的人也会设法让敌人被迫卖掉自己最宠爱的奴隶，以此在不流一滴血的情况下彰显自己的支配地位。真正有权势的人偶尔会觉得有必要展示：无论奴隶的主人多么不愿意，他们都能在任何时间、任何地点，将任何一名奴隶据为己有。"]);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	return f;
}, "obtainingSlaves");

App.Encyclopedia.addArticle("二手奴隶", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["你的生态建筑前主人留下的奴隶，来自一份也可通过二手奴隶商人查看的奴隶目录。"]);

	// TODO: update link
	App.Events.addParagraph(f, ["这些奴隶中的大多数是由 /d/ 上的匿名网友提交到游戏中的。如果你想提交奴隶以加入游戏，可以在 GitGud 开发站点进行。"]);

	return f;
}, "obtainingSlaves");


App.Encyclopedia.addArticle("被遗弃的奴隶", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["奴隶在自由之城不会永远撑下去。许多人甚至撑不到退休，就已精神崩溃、身体遭受虐待或过度使用。"]);

	r = [];
	r.push("这些失去价值的奴隶往往只是被从主人的群中剔除，但也可能通过");
	r.push(App.Encyclopedia.link("肉堆"));
	r.push("作为折扣商品出售给新主人或资金紧张的奴隶主，他们可以从中榨取最后的利用价值。他们的新主人可能会将它们用作折扣妓女，");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("活体性玩具", "Fuckdolls"), ","));
	r.push("或用于医学检测。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("一些被遗弃的奴隶也");
	r.push(App.Encyclopedia.topic("rescued"));
	r.push("由所谓的奴隶收容所所实施。这些慈善机构将被遗弃的奴隶安置给那些富裕且愿意花费时间和精力照料他们的奴隶主，无论是为了将他们恢复成能干活的奴隶，还是仅仅出于人道主义的考虑。被安置的收容所奴隶通常被禁止遭受虐待和转卖，大多数收容所会通过定期检查来确保这些条款得到执行。");
	App.Events.addParagraph(f, r);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	return f;
}, "obtainingSlaves");


App.Encyclopedia.addArticle("肉堆", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("这里与其说是奴隶市场，不如说是个垃圾堆，");
	r.push(App.Encyclopedia.topic("肉堆"));
	r.push("是彻底废掉的奴隶的倾倒场。相对健康的身体通常会被挑走用于医学测试或其他用途；有些用途可不想浪费一名有价值的奴隶。任何还有点生气的东西都会被出售，价格通常极低，但一分钱一分货；大多数奴隶不过是植物人，连最基本的反应都没有，只能像烂掉的肉一样躺在地上，任人摆布。若有人想要一个没有意识、健康的奴隶来达成任何目的，就必须设定保留价，否则那些残破的、半死不活的奴隶就会被随意丢弃，任由蛆虫啃食。");
	App.Events.addParagraph(f, r);

	return f;
}, "obtainingSlaves");


App.Encyclopedia.addArticle("工作满足中心", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("如果你正在寻找能胜任特定角色的奴隶，不必再找别处，看看组成职业满足中心的商人联盟吧。留下职位描述和期望特质清单，不久就会有一名合适的奴隶送到你家门口，随时准备为你服务。由于这项业务的性质，这些奴隶并不");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push("而且通常并不完美，但它们总是称职又顺从地完成工作。");
	App.Events.addParagraph(f, r);

	return f;
}, "obtainingSlaves");


App.Encyclopedia.addArticle("湿件CPU", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["奴隶被剥去所有不需要的部位，接入虚拟现实世界，并被磨炼至近乎完美。他们的心智无与伦比，但身体已经残破；如果有人能克服这样的障碍，一名贵重的奴隶就在等待。"]);

	return f;
}, "obtainingSlaves");

App.Encyclopedia.addCategory("obtainingSlaves", function() {
	const r = [];
	r.push(App.Encyclopedia.link("被绑架的奴隶"));
	r.push(App.Encyclopedia.link("奴隶学校"));
	r.push(App.Encyclopedia.link("Stables"));
	r.push(App.Encyclopedia.link("家庭资产清算"));
	r.push(App.Encyclopedia.link("直销"));
	r.push(App.Encyclopedia.link("二手奴隶"));
	r.push(App.Encyclopedia.link("随机事件"));
	r.push(App.Encyclopedia.link("被遗弃的奴隶"));
	r.push(App.Encyclopedia.link("肉堆"));
	r.push(App.Encyclopedia.link("工作满足中心"));
	r.push(App.Encyclopedia.link("湿件CPU"));
	r.push(App.Encyclopedia.link("公司"));
	return App.UI.DOM.generateLinksStrip(r);
});
