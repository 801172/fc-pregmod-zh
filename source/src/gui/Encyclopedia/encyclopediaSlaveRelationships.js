App.Encyclopedia.addArticle("Relationships", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		"奴隶可以发展出许多不同的", App.UI.DOM.makeElement("span", "关系", ["bold"]), "随着她们习惯了自己的生活，其中既有诸多好处，也有一些弊端。",
		"玩家有可能将奴隶推向某一种关系，但奴隶的情感不像其身体那样容易被完全控制。",
		"《Free Cities》中的所有关系都是一对一的，这是 Twine 的限制。"
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addArticle("Rivalries", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "敌对关系", ["bold"]), "在同一任务中的奴隶之间往往会自然产生。",
		"奴隶可能会幸灾乐祸于对手的不幸，但如果对手被分配到同一任务上，对手之间的争吵会妨碍工作效率。",
		"竞争对手之间也会不喜欢彼此合作。",
		"敌对关系可能会因分开一段时间而自然化解，也可以通过规则压制。",
		"敌对关系会妨碍其建立", App.Encyclopedia.link("romances"), ", 但恋爱关系可以化解竞争关系。"
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addArticle("Romances", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "恋情", ["bold"]), "往往会在执行同一任务的奴隶之间，以及在彼此频繁发生性关系的奴隶之间自然产生。",
		"奴隶会因恋人的不幸而悲伤，但如果被安排与恋人从事同一工作，她们在公开性任务中的表现会更好。",
		"奴隶们也会从亲密关系中获得各种心理效果：他们可以相互依靠，在彼此陪伴中得到慰藉，甚至从对方身上学会性癖。",
		"恋情可能会被规则压制，也可能自然破裂。",
		"另一方面，友谊可以发展成普通友谊，到最好的朋友，到有额外好处的友谊，再到充满爱的恋爱关系。",
		"恋爱关系会妨碍其建立", App.Encyclopedia.link("rivalries"), "并且能够化解它们。",
		"一旦恋情发展到奴隶们成为恋人的阶段，其成员就有资格参与若干事件，在这些事件中这对情侣可以", App.Encyclopedia.link("married.", "奴隶婚姻")
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addArticle("情感羁绊", function() {
	const devotion = (text) => App.Encyclopedia.link(text, "从叛逆到忠诚", "hotpink");
	const trust = (text) => App.Encyclopedia.link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "情感羁绊", ["bold"]), "奴隶们已经变得如此", devotion("devoted"), "向玩家角色表明，他们主要根据取悦 PC 来定义自己的幸福。",
		"如果奴隶变得完全，可能会产生情感纽带", devotion("devoted"), "and", trust("trusting"), "而不属于一个", App.Encyclopedia.link("romance.", "Romances"),
		"他们获得强大的精神益处——事实上，除了持续故意的虐待之外，他们很可能接受任何事情而不会产生持久的不快——并且在……方面表现更好",
		App.Encyclopedia.link("servitude"), "and", App.Encyclopedia.link("fucktoy"), "assignments.",
		"确保奴隶形成情感纽带最可靠的方法是让她被分配为性玩具或被分配到",
		App.Encyclopedia.link("主套房"), "当她变得完全", devotion("devoted"), "and", trust("trusting.")
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addArticle("情感荡妇", function() {
	const devotion = (text) => App.Encyclopedia.link(text, "从叛逆到忠诚", "hotpink");
	const trust = (text) => App.Encyclopedia.link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "情感荡妇", ["bold"]), "是那些已经失去正常人类情感依恋的奴隶，把性视为唯一真正的亲密。",
		"如果奴隶完全变得", devotion("devoted"), "and", trust("trusting"), "而不属于一个", App.Encyclopedia.link("romance.", "Romances"),
		"他们能获得强大的精神益处，但如果没有被安排到能让他们极度滥交的任务中，他们会感到失望，并且在……方面表现更好", App.Encyclopedia.link("whoring"), "and", App.Encyclopedia.link("公共服务", "公共服务"), "assignments.",
		"确保奴隶发展成情感荡妇最可靠的方式是让她被分配为公共服务人员或到", App.Encyclopedia.link("Club"), "当她变得完全", devotion("devoted"), "and", trust("trusting"), "."
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addArticle("奴隶婚姻", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "奴隶婚姻", ["bold"]), "发生在两个奴隶之间。",
		"几个随机事件提供了与奴隶情人结婚的机会。奴隶婚姻作为一种终局状态，适用于奴隶",
		App.Encyclopedia.link("romances"), ";", "奴隶妻子获得最好的关系加成，而且通常可以指望她们以各种方式帮助彼此成为好奴隶。奴隶情感依恋的其他最终状态是",
		App.Encyclopedia.link("情感荡妇", "情感荡妇"), "and", App.Encyclopedia.link("情感上绑定", "情感羁绊"), "状态，两者都仅适用于单个奴隶。"
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addArticle("奴隶主婚姻", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "奴隶主婚姻", ["bold"]), ", 与一个", App.Encyclopedia.link("devoted", "从叛逆到忠诚", "hotpink"), "奴隶与玩家角色，需要通过一项由高级解锁的奴隶主婚姻政策", App.Encyclopedia.link("paternalism"), ". 一旦这项政策落实，",
		App.Encyclopedia.link("情感上绑定", "情感羁绊"), "奴隶可以结婚。",
		"家长主义玩家角色可以娶的奴隶数量没有上限。",
		"与玩家角色结婚相当于情感纽带状态的直接升级。"
	], "div");
	return t;
}, "SlaveRelationships");

App.Encyclopedia.addCategory("SlaveRelationships", function() {
	const r = [];
	r.push(App.Encyclopedia.link("Relationships"));
	r.push(App.Encyclopedia.link("Rivalries"));
	r.push(App.Encyclopedia.link("Romances"));
	r.push(App.Encyclopedia.link("情感羁绊"));
	r.push(App.Encyclopedia.link("情感荡妇"));
	r.push(App.Encyclopedia.link("奴隶婚姻"));
	r.push(App.Encyclopedia.link("奴隶主婚姻"));
	return App.UI.DOM.generateLinksStrip(r);
});
