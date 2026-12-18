// cSpell:ignore Pectomania

App.Encyclopedia.addArticle("Paraphilias Overview", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Paraphilias", ["bold"]), "是强烈的性行为形式", App.Encyclopedia.link("flaws", "Flaws"), "无法被软化的。");
	r.push("有特殊性癖的奴隶在某些工作上表现出色，但在其他工作上可能会受到惩罚。");
	r.toParagraph();

	App.Events.addNode(f, ["在下方选择更具体的条目："], "div");
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Abusiveness", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Abusiveness", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaw", "Flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Doms"), "serving as", App.Encyclopedia.link("Head Girls"));
	r.push("可能会变得专横霸道，如果允许他们通过骚扰奴隶来实施惩罚。他们可以通过担任班长或", App.Encyclopedia.link("Wardeness"), ". 暴虐的头女孩在被允许或鼓励严厉惩罚奴隶时效果更佳。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Anal Addicts", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Anal addiction", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaw", "Flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Buttsluts"), "那些唯一可用于接受性交的孔是肛门的人可能会成为肛交成瘾者。他们可以通过巨大的肛塞、肛交药物应用器厨房升级，或涉及频繁肛交的工作来满足。肛交成瘾者在涉及肛交的任务中表现良好。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Attention Whores", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Attention Whores", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaw", "Flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Humiliation Fetishists"), "在公共性任务中可能会成为注意力妓女。他们可以通过完全裸露或涉及频繁公共性行为的工作来满足。注意力妓女在");
	r.push(App.Encyclopedia.link("public service", "Public Service"));
	r.addToLast(".");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Breast Obsession", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Pectomania,", ["bold"]), "也被称为乳房增长痴迷，是一种恋物癖，一种强烈的性形式", App.Encyclopedia.link("flaw", "Flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Boob fetishists", "Boob Fetishists"), "可能会对乳房扩张产生痴迷，当她们的乳房变大时。她们可以通过乳房注射或作为奶牛工作来满足，如果健康状况低，她们会暂时接受两者都没有的情况。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Breeding Obsession", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Breeding obsession", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Pregnancy Fetishists"), "她们被反复配种，或在工业化的");
	r.push(App.Encyclopedia.link("Dairy"), "可能会产生繁殖痴迷。可以通过怀孕，或与主人持续进行阴道性行为来满足这种痴迷。有繁殖痴迷的奴隶在受雇于一家工业化乳制品企业并保持怀孕状态时，不会受到负面的精神影响。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Cum Addicts", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Cum addiction", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Cumsluts"), "那些从阴茎喂食器进食或被射精喂养的人可能会成为射精成瘾者。他们可以通过射精饮食、阴茎喂食器厨房升级，或涉及频繁口交的性工作来满足。射精成瘾者在涉及口交的任务中表现良好。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Maliciousness", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("Sexual", App.UI.DOM.makeElement("span", "maliciousness", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Sadists"), "serving as", App.Encyclopedia.link("Wardeness"), "可能变得性恶意。");
	r.push("他们可以通过作为该角色工作得到满足", App.Encyclopedia.link("Head Girl"), "or", App.Encyclopedia.link("Wardeness.", "Wardeness"));
	r.push("性方面恶毒的女看守能非常快地击垮奴隶，但会因此损害他们的性欲。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Self Hatred", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "self hatred", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaws"), "无法被软化的。");
	r.toParagraph();

	r.push("自我厌恶的奴隶可以在工业化奶场、街机厅或寻欢洞里工作而得到满足，且不会因此遭受负面心理影响。");
	r.push(App.Encyclopedia.link("Masochists"), "在这些地方服役有可能会变得自我憎恨，甚至极度低落");
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "可能引发该性癖。");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addArticle("Self Neglect", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("Sexual", App.UI.DOM.makeElement("span", "self neglect", ["bold"]), "是一种性癖好，一种强烈的性", App.Encyclopedia.link("flaws"), "无法被软化的。");
	r.toParagraph();

	r.push(App.Encyclopedia.link("Submissives"), "执行公共性任务时可能会在性方面忽视自己。");
	r.push("这类奴隶可以通过大多数类型的性工作得到满足。");
	r.push("愿意置自身快感于不顾的奴隶很擅长", App.Encyclopedia.link("whoring", "Whoring"));
	r.addToLast(".");
	r.toParagraph();
	return f;
}, "Paraphilias");

App.Encyclopedia.addCategory("Paraphilias", function() {
	const r = [];
	r.push(App.Encyclopedia.link("Paraphilias Overview"));
	r.push(App.Encyclopedia.link("Abusiveness"));
	r.push(App.Encyclopedia.link("Anal Addicts"));
	r.push(App.Encyclopedia.link("Attention Whores"));
	r.push(App.Encyclopedia.link("Breast Obsession"));
	r.push(App.Encyclopedia.link("Breeding Obsession"));
	r.push(App.Encyclopedia.link("Cum Addicts"));
	r.push(App.Encyclopedia.link("Maliciousness"));
	r.push(App.Encyclopedia.link("Self Hatred"));
	r.push(App.Encyclopedia.link("Self Neglect"));
	r.push(App.Encyclopedia.link("Fetishes"));
	return App.UI.DOM.generateLinksStrip(r);
});
