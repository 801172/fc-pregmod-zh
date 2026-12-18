App.Encyclopedia.addArticle("Skills", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "预留给背景文本的后续空间", ["note"])], "div");
	App.Events.addNode(t, ["在下方选择更具体的条目："], "div");
	return t;
}, "SlaveSkills");

App.Encyclopedia.addArticle("Anal Skill", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "Anal skill", ["bold"]), "提高性任务中的表现，共有三个等级可用。",
		"训练方式包括学校教育（最高一级）、插件（最高一级）、亲自关注（不限）、头牌女孩关注（最高可达头牌女孩的技能等级），以及工作经验（不限）。",
		App.Encyclopedia.link("Anus", "Anuses"), "手术可以降低这项技能。"
	], "div");
	return t;
}, "SlaveSkills");

App.Encyclopedia.addArticle("Combat Skill", function() {
	const r = new SpacedTextAccumulator();
	r.push(App.UI.DOM.makeElement("span", "Combat skill", ["bold"]), "是奴隶的战斗经验与受教育程度。",
		"大致可分为三个阶段。",
		"第一阶段是徒手格斗的基本技能，以及常用近战和远程武器的使用。", // 0-30
		"第二阶段是熟练掌握常规武器及其维护，并具备异种武器的基础技能。还包括保护任务的基础技能和团队作战能力。", // 31-60
		"最后阶段让奴隶精通所有武器的使用，并提升其战术能力。", // 61-100
	);
	r.toParagraph();
	r.push("它提高在致命和非致命角斗中的表现，以及作为保镖的表现。",
		"训练方法仅限于在职经验（包括斗坑战斗）、继任者训练和事件。",
		"只有你那经过持续训练的保镖才能达到最后阶段。");
	r.toParagraph();
	return r.container();
}, "SlaveSkills");

App.Encyclopedia.addArticle("Entertainment Skill", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "Entertainment skill", ["bold"]), "有三个等级可选。",
		"它能提高所有性任务的执行表现，不过对公共服务或在俱乐部工作的影响最大。",
		"训练方法包括教育（最高一级）、亲自关注（最高一级）、女总管关注（最高至女总管的技能等级），以及工作经验（无上限）。"
	], "div");
	return t;
}, "SlaveSkills");

App.Encyclopedia.addArticle("Oral Skill", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "Oral skill", ["bold"]), "提高性任务中的表现，共有三个等级可用。",
		"训练方式包括教育（最高一级）、口塞（最高一级）、亲自关注（无限制）、女班长关注（上限取决于女班长的技能），以及实践工作经验（无限制）。",
		App.Encyclopedia.link("Lip", "Lips"), "手术可以降低这项技能。"
	], "div");
	return t;
}, "SlaveSkills");

App.Encyclopedia.addArticle("Vaginal Skill", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "Vaginal skill", ["bold"]), "提高性任务中的表现，共有三个等级可用。",
		"训练方式包括学校教育（最高一级）、插件（最高一级）、亲自关注（不限）、头牌女孩关注（最高可达头牌女孩的技能等级），以及工作经验（不限）。",
		"没有阴道的奴隶无法学习或教授这项技能，限制了他们最终的技能上限。",
		App.Encyclopedia.link("Vagina", "Vaginas"), "手术可以降低这项技能。"
	], "div");
	return t;
}, "SlaveSkills");

App.Encyclopedia.addArticle("Whoring Skill", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "Whoring skill", ["bold"]), "有三个等级可选。",
		"它能提高所有性任务的执行效果，不过对卖淫或在妓院工作影响最大。",
		"训练方法包括教育（最高一级）、亲自关注（最高一级）、女总管关注（最高至女总管的技能等级），以及工作经验（无上限）。"
	], "div");
	return t;
}, "SlaveSkills");

App.Encyclopedia.addCategory("SlaveSkills", function() {
	const r = [];
	r.push(App.Encyclopedia.link("Skills"));
	r.push(App.Encyclopedia.link("Anal Skill"));
	r.push(App.Encyclopedia.link("Combat Skill"));
	r.push(App.Encyclopedia.link("Entertainment Skill"));
	r.push(App.Encyclopedia.link("Oral Skill"));
	r.push(App.Encyclopedia.link("Vaginal Skill"));
	r.push(App.Encyclopedia.link("Whoring Skill"));
	r.push(App.Encyclopedia.link("Career Experience"));
	return App.UI.DOM.generateLinksStrip(r);
});
