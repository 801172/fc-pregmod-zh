// cSpell:ignore devs, FCHW

App.Encyclopedia.addArticle("Facilities Overview", function() {
	const basic = [App.Encyclopedia.link("Arcade"), App.Encyclopedia.link("Brothel"), App.Encyclopedia.link("Club"), App.Encyclopedia.link("Dairy"), App.Encyclopedia.link("Servants' Quarters")];
	const unique = [App.Encyclopedia.link("Head Girl Suite"), App.Encyclopedia.link("Master Suite"), App.Encyclopedia.link("Farmyard"), App.Encyclopedia.link("Incubation Facility", "The Incubation Facility"), App.Encyclopedia.link("Pit")];
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这座生态建筑可以用各种设施进行升级，供奴隶们居住和工作。每种设施都对应着一项工作安排。把奴隶送入设施后，她会从主菜单中消失，从周终报告中移除，其大部分管理工作也将自动化。她的衣物、药物、规矩以及其他管理工具都由设施自动执行。不过，她对你事务所产生的影响，与她在设施外被安排到相应工作时基本相同。这意味着诸如", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "效果、未来社会发展与品牌塑造均仍然有效。");
	r.toParagraph();

	r.push("在你熟悉各项指派的作用之前，请谨慎使用设施，以免错过重要信息。当你足够放心可以长时间忽略某个奴隶时，把她送到设施里就成了一个不错的选择。把奴隶送到设施会大幅减少玩家与她的互动，让主菜单和周末报告更易于管理，并避免大多数事件以她为主角；当她训练有素到事件对她已不那么有益时，这会很有用。此外，许多设施都有领导职位，可以为奴隶的表现施加强大的倍率加成。");
	r.toParagraph();

	r.push("这", App.UI.DOM.toSentence(basic), "全都对应基础生产性任务。");
	r.push("这", App.UI.DOM.toSentence([App.Encyclopedia.link("Spa"), App.Encyclopedia.link("Cellblock"), App.Encyclopedia.link("Schoolroom")]), "则略有不同，因为它们侧重于改善居住者，而不是生产有用的东西，因为它们对应于休息、禁闭和阶级分配。");
	r.push("因此，只有能够从这些设施的服务中获益的奴隶才能被送去。当这些设施里的奴隶已从该设施获得全部益处后，她们会被自动移出，安排休息，并返回主菜单。");
	r.push("这", App.UI.DOM.toSentence(unique), "都完全不同。");
	r.toParagraph();
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Arcade", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("每个奴隶的最终职责是走进拱廊，与整个生态建筑融为一体。");
	r.toNode("div", ["note"]);
	App.Events.addNode(f, ["— Anonymous slaveowner", "note"], "div", ["indent"]);

	r.push(`性爱拱廊（有时被俗称为‘墙臀’）是一个绝佳例子，说明许多想法在现代奴隶制开始成形之前一直局限于情色幻想的领域。它已迅速从一种想象中的恋物构造变成更‘工业化’的蓄奴巨构城市中的常见景象。大多数性爱拱廊只为一个目的而建：从低价值奴隶的孔洞中牟利。`);
	r.toNode("p", ["note"]);

	r.push("进入游戏厅时，人们通常会看到一面干净、实用的墙壁，就像一个维护良好的公共厕所。有些地方有隔间，但很多地方没有。无论如何，在这面墙上，每隔一段距离就会有奴隶的裸露臀部从墙内探出。他们被完全束缚在墙内，可供使用。通常，墙的另一面可以接触到奴隶的喉咙。奴隶的孔洞会通过一些机制进行清洁，这些机制会将它们拉入墙内，或者在使用之间伸出防护板，偶尔也会由工作人员进行清洁。");
	r.toNode("p", ["note"]);

	r.push("街机厅已经如此普遍，以至于大多数街机厅的经营者都试图通过一些特别的元素来让自己脱颖而出。一些街机厅只设有一堵低矮的墙，以便使用奴隶的两端的人之间可以进行交谈，商业会议也被宣传为一种可能。许多街机厅专门针对特定的生殖器排列；其他则遮盖了阴部区域，以完全隐藏它，使奴隶的身份仅限于肛门和喉咙。一些街机厅试图通过使用仍保留一定能力的奴隶来提升顾客的体验，这些奴隶不仅能接受插入，还能做更多事情；而另一些则通过应用肌肉电刺激来实现紧缩效果，以达到同样的目标。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	r.push("这", App.UI.DOM.makeElement("span", "Arcade", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Glory hole"), " facility."));
	r.push("Extracts", App.Encyclopedia.link("money", "Money", "yellowgreen"), "来自奴隶；对身心有极其有害的影响。");
	r.push("拱廊可按以下风格布置", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会为每位来访的顾客增加一点点未来社会进步。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Brothel", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Brothel", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Whoring"), "facility."));
	r.push("Slaves will make", App.Encyclopedia.link("money", "Money", "yellowgreen"), "基于美貌与技能。");
	r.push("妓院可以成为一项", App.Encyclopedia.link("ad campaign.", "Advertising"));
	r.push("妓院可以根据", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会为每位来访的顾客增加一点点未来社会进步。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Cellblock", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Cellblock", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Confinement"), "facility."));
	r.push("会击垮奴隶，并在其服从后将其送回主菜单。");
	r.push("牢房区可按以下风格布置", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对关押在那里的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Clinic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Clinic", ["bold"]), "is one of two", noteFacilityName(App.Encyclopedia.link("休息"), "facilities,"), "它侧重于奴隶的健康。");
	r.push("诊所会治疗奴隶，直到他们", App.Encyclopedia.link("Healthy", "Health"), ",", "并且能同时治愈外伤和疾病。");
	r.push("诊所可按以下风格布置", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里接受治疗的奴隶有增益。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Club", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Club", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Public Service"), "facility."));
	r.push("Slaves will generate", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "基于美貌与技能。");
	r.push("俱乐部可以成为一项……的对象", App.Encyclopedia.link("ad campaign.", "Advertising"));
	r.push("俱乐部可根据以下内容布置", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会为每位来访的公民增加一点点未来社会进步。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Dairy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这是最开始的第一次", App.UI.DOM.makeElement("span", "Free Cities Husbandry Weekly", ["note"]), "ever.");
	r.push("我是 Val Banaszewski，我是 FCHW 的乳制品及乳制品相关主题的工作人员。那么，我为什么这么做，你又为什么应该关注呢？人类的母乳永远不可能像", App.Encyclopedia.link("cheap", "Money", "yellowgreen"), "而且和普通牛奶一样常见。何必费这个劲？");
	r.toNode("div", ["note"]);

	r.push("首先，它真的很好喝！要是你从来没尝过，现在就放下FCHW 1号，去试试吧。哪怕只好买瓶装的，也尽量让你的第一口直接对着乳头喝。人生中第一次吮吸母乳的机会只有一次，它理应特别一些。每个人的描述都略有不同，但我会说，这是一种温热、浓郁又令人安心的奶，带着香草和坚果的风味。");
	r.toNode("p", ["note"]);

	r.push("第二，这很性感！各位，颓废正流行。许多人搬到自由城市是为了逃离旧世界，但有些人来这里是为了体验真正的自由。在你使用一个女人之前、之中和之后喝她的乳汁，这种体验你可不该错过。今天就试试吧。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "Free Cities Husbandry Weekly, 2032 年 2 月 2 日", "Banaszewski, Valerie P.");

	r.push("这", App.UI.DOM.makeElement("span", "Dairy", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Milking"), "facility."));
	r.push(`仅哺乳期 ${V.seeDicks > 0 ? '' : 'or semen producing'} 奴隶可被分配；将使用药物来增加自然乳房大小${V.seeDicks > 0 ? ' and ball size, if present' : ''}。`);
	r.push("所有乳业升级安装后都有三种设置：停用、启用和工业化。停用和启用顾名思义。工业化设置要求已安装并最大化约束升级，且启用极端内容。它们会大幅提高产量，但会造成严重的精神和身体伤害。更年轻的奴隶能承受更高强度的工业化产出，但药物副作用最终会迫使越来越大比例的药物投入用于治疗奴隶的疾病，从而降低产量。乳业设施可按以下风格布置：", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做每产生一单位液体都会增加少量未来社会进度。");
	r.toParagraph();
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Head Girl Suite", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Head Girl Suite"), "is a", App.UI.DOM.makeElement("span", "unique facility.", ["note"]));
	r.push("只能指派一名奴隶，且该奴隶将受到", App.Encyclopedia.link("Head Girl"), "的决定，而非玩家的决定。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Master Suite", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Master Suite", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Fucktoy"), "facility."));
	r.push("Slaves will generate", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "但效率低于在俱乐部时。套房可以按照", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里服侍的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Pit", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Pit", ["bold"]), "is a", App.UI.DOM.makeElement("span", "unique facility.", ["note"]));
	r.push("其独特之处在于，奴隶除了被安排在该设施内进行战斗外，还可以执行常规职责。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Schoolroom", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Schoolroom", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Learning", "Attending Classes"), "facility."));
	r.push("将教育奴隶，并在教育完成后将其送回顶层公寓。教室可根据……布置", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里学习的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Servants' Quarters", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Servants' Quarters", ["bold"]), "is the", noteFacilityName(App.Encyclopedia.link("Servitude"), "facility."));
	r.push("根据仆人的服从度降低每周维护费用。接受大多数奴隶，且对美貌和技能不敏感。住所可根据", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里服侍的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Spa", function() {
	const spaConditions = [App.Encyclopedia.link("Healthy", "Health"), "happy", App.Encyclopedia.link("free of flaws.", "Flaws")];
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Spa", ["bold"]), "is one of two", noteFacilityName(App.Encyclopedia.link("休息"), "facilities;"), "它注重奴隶的心理健康。");
	r.push("水疗中心会治疗、让奴隶休息并安抚她们，直到她们至少达到相当合理的", App.UI.DOM.toSentence(spaConditions), "水疗中心可按以下风格布置", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里休息的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Nursery", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Nursery", ["bold"]), "用于自然地从出生起养育孩子。一旦为孩子预留了位置，他们出生后就会被安置在育儿室，长大后则会被移出。育儿室可依照", App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做可以增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里工作的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Farmyard", function() {
	// TODO: this will need more information
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "Farmyard", ["bold"]), "是大部分……所在之处", App.Encyclopedia.link("food"), `一旦建成，你的生态建筑中便可种植。它还允许你容纳动物${V.seeBestiality === 1 ? ', 你可以让它与你的奴隶互动' : ''}。农场可以根据`, App.Encyclopedia.link("future society", "Future Societies"), "风格，这样做可以增加一点", App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "hotpink"), "对在那里工作的奴隶的加成。"); // TODO: this may need to be changed
	r.toNode("div");

	r.push("本条目仍需完善，随着内容逐渐成熟，将会补充更多信息。如果这条消息仍在此处，请提醒某位开发者将其移除。");
	r.toNode("div", ["note"]);
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Advertising", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Ad campaigns", ["bold"]), "可以同时为两者运行", App.Encyclopedia.link("Brothel"), "and the", App.Encyclopedia.link("Club.", "Club"));
	r.push("自然地，这些广告将展示许多裸体女孩，为这两个设施提供机会，以提供特定类型的女孩而获得声誉。");
	r.push("在默认的非特定设置下，设施中的所有奴隶都会获得小幅度的表现加成。");
	r.push("如果宣传了特定的体型，符合宣传的奴隶将获得额外加成，而不符合的则会受到小幅惩罚。");
	r.push("不过，实施特定的广告宣传活动将阻止该设施中的奴隶获得", App.Encyclopedia.link("Variety"), "bonuses.");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Variety", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "Variety", ["bold"]), "处于……中的奴隶可获得加成", App.Encyclopedia.link("Brothel"), "and the", App.Encyclopedia.link("Club.", "Club"));
	r.push("提供多种多样的奴隶会为设施中的每个人带来小幅表现加成，无论他们拥有何种品质：");
	r.toNode("div");

	App.Events.addNode(f, ["Slim vs. Stacked"], "div", ["indent"]);
	App.Events.addNode(f, ["已改造（大量穿孔和纹身）对比未改造"], "div", ["indent"]);
	App.Events.addNode(f, ["天然资产 vs. 植入物"], "div", ["indent"]);
	App.Events.addNode(f, [`年轻 vs. 年长${V.seeDicks !== 0 ? '- Pussies and Dicks' : ''}`], "div", ["indent"]);

	r.push("多样性加成（若有）会在周末的设施报告中注明。", App.Encyclopedia.link("Advertising"), "该设施专精于这些领域中的任何一项，都将取代相关特质的多样性加成。为设施配备人员以迎合所有口味，可能比建立一个同质化的奴隶库并为其做广告更具挑战性，但它既强大又免费。");
	r.toParagraph();
	return f;
}, "facilities");

App.Encyclopedia.addCategory("facilities", function() {
	const f = new DocumentFragment();
	let r = [];
	r.push(App.Encyclopedia.link("Overview", "Facilities Overview"));
	r.push(App.Encyclopedia.link("Arcade"));
	r.push(App.Encyclopedia.link("Brothel"));
	r.push(App.Encyclopedia.link("Cellblock"));
	r.push(App.Encyclopedia.link("Clinic"));
	r.push(App.Encyclopedia.link("Club"));
	r.push(App.Encyclopedia.link("Dairy"));
	r.push(App.Encyclopedia.link("Head Girl Suite"));
	r.push(App.Encyclopedia.link("Master Suite"));
	r.push(App.Encyclopedia.link("Pit"));
	r.push(App.Encyclopedia.link("Schoolroom"));
	r.push(App.Encyclopedia.link("Servants' Quarters"));
	r.push(App.Encyclopedia.link("Spa"));
	r.push(App.Encyclopedia.link("Nursery"));
	r.push(App.Encyclopedia.link("Farmyard"));
	r.push(App.Encyclopedia.link("The Incubation Facility"));
	App.Events.addNode(f, ["Arcology Facilities:", App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("Advertising"));
	r.push(App.Encyclopedia.link("Variety"));
	App.Events.addNode(f, ["Facility Bonuses:", App.UI.DOM.generateLinksStrip(r)], "div", ["note"]);
	return f;
});

function noteFacilityName(...text) {
	const f = new DocumentFragment();
	App.Events.addNode(f, text, "span", ["note"]);
	return f;
}
