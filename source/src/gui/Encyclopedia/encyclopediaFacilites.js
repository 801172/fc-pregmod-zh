// cSpell:ignore devs, FCHW

App.Encyclopedia.addArticle("设施概览", function() {
	const basic = [App.Encyclopedia.link("Arcade"), App.Encyclopedia.link("Brothel"), App.Encyclopedia.link("Club"), App.Encyclopedia.link("Dairy"), App.Encyclopedia.link("Servants' Quarters")];
	const unique = [App.Encyclopedia.link("Head Girl Suite"), App.Encyclopedia.link("Master Suite"), App.Encyclopedia.link("Farmyard"), App.Encyclopedia.link("孵化设施", "孵化设施"), App.Encyclopedia.link("Pit")];
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这座生态建筑可以升级为各种设施，供奴隶居住和劳作。每个设施都对应一项特定的工作任务。一旦将奴隶送入设施，她就会从主菜单中消失，不再出现在周终报告中，而且她的大部分管理工作都将被自动化处理。她的衣着、药物、规矩以及其他管理手段都会由设施自动执行。然而，她对你的事务所产生的影响，与她在设施外被安排执行相同任务时几乎完全一致。这意味着诸如", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"), "效果、未来社会发展与品牌塑造均仍然有效。");
	r.toParagraph();

	r.push("在你完全了解各项指派的功能之前，千万别随便使用设施，否则你可能会错过一些关键的信息。当你已经足够自信，能够长时间忽视某个奴隶的存在时，把她送去设施就是一个明智的决定。把她送进设施后，你与她的互动将大大减少，主菜单和周末报告也会变得更加简洁可控，而且大部分事件都不会再涉及她，这在她已经训练得如此完美，以至于事件对她的帮助微乎其微的时候，尤其有用。此外，许多设施内部都设有领导职位，这些职位可以为奴隶的表现带来极为显著的加成，让她们的效率和产出达到惊人的高度。");
	r.toParagraph();

	r.push("这", App.UI.DOM.toSentence(basic), "全都对应基础生产性任务。");
	r.push("这", App.UI.DOM.toSentence([App.Encyclopedia.link("Spa"), App.Encyclopedia.link("Cellblock"), App.Encyclopedia.link("Schoolroom")]), "则略有不同，因为它们侧重于改善居住者，而不是生产有用的东西，因为它们对应于休息、禁闭和阶级分配。");
	r.push("因此，只有那些能从这些设施服务中获取好处的奴隶才被送去那里。当这些设施中的奴隶已经从设施中榨取了所有可能的好处后，她们会被自动踢出，安排去休息，然后被送回主菜单。");
	r.push("这", App.UI.DOM.toSentence(unique), "都完全不同。");
	r.toParagraph();
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Arcade", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("每个奴隶的最终职责是走进拱廊，与整个生态建筑融为一体。");
	r.toNode("div", ["note"]);
	App.Events.addNode(f, ["— 匿名奴隶主", "note"], "div", ["indent"]);

	r.push(`性爱拱廊（有时被俗称为‘墙臀’）是一个绝佳例子，说明许多想法在现代奴隶制开始成形之前一直局限于情色幻想的领域。它已迅速从一种想象中的恋物构造变成更‘工业化’的蓄奴巨构城市中的常见景象。大多数性爱拱廊只为一个目的而建：从低价值奴隶的孔洞中牟利。`);
	r.toNode("p", ["note"]);

	r.push("进入游戏厅时，人们通常会看到一面干净、实用的墙壁，就像一个维护良好的公共厕所。有些地方设有隔间，但大多数地方没有。无论如何，沿着这面墙，每隔一段距离，奴隶们赤裸的臀部就会从墙内裸露出来，紧贴着冰冷的墙板。他们被牢牢地锁链束缚在墙内，无法动弹，随时等待被使用。通常，墙的另一侧设有专门的通道，可以触及他们喉咙的位置，甚至能看见那张被勒得发红、微微张开的嘴。奴隶们的私处被彻底清理，有时是通过隐藏在墙内的机械装置，将它们吸入墙中进行清洗；有时则是用特制的金属板在使用前后将其遮挡、擦拭；偶尔，还有专门的工作人员用沾满消毒液的布条，粗暴地将那些污秽擦净，甚至用手指探入其中，检查是否彻底干净。");
	r.toNode("p", ["note"]);

	r.push("街机厅已经如此普遍，以至于大多数经营者都试图通过一些特别的手段来吸引顾客。一些街机厅只设有一堵低矮的墙，让使用奴隶两端的人可以面对面交谈，甚至进行商业会议，这也是他们的宣传卖点。许多街机厅专门针对特定的生殖器排列，而另一些则彻底遮盖住阴部，使奴隶的特征只剩下那张紧闭的肛门和那张被束缚的喉咙。一些经营者为了让顾客的体验更刺激，雇佣了一些仍然保留一定能力的奴隶，这些奴隶不仅能被动地接受插入，还能主动配合，甚至做出一些令人兴奋的反应；而另一些则使用肌肉电刺激，让奴隶的肌肉紧绷，产生更强烈的快感，从而达到同样的效果。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	r.push("这", App.UI.DOM.makeElement("span", "街机厅", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Glory hole"), " facility."));
	r.push("Extracts", App.Encyclopedia.link("money", "Money", "yellowgreen"), "来自奴隶；对身心有极其有害的影响。");
	r.push("拱廊可按以下风格布置", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会为每位来访的顾客增加一点点未来社会进步。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Brothel", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "妓院", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Whoring"), "facility."));
	r.push("奴隶将制造", App.Encyclopedia.link("money", "Money", "yellowgreen"), "基于美貌与技能。");
	r.push("妓院可以成为一项", App.Encyclopedia.link("广告活动。", "Advertising"));
	r.push("妓院可以根据", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会为每位来访的顾客增加一点点未来社会进步。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Cellblock", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "牢房区", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Confinement"), "facility."));
	r.push("会击垮奴隶，并在其服从后将其送回主菜单。");
	r.push("牢房区可按以下风格布置", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对关押在那里的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Clinic", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "诊所", ["bold"]), "是两个之一", noteFacilityName(App.Encyclopedia.link("休息"), "facilities,"), "它侧重于奴隶的健康。");
	r.push("诊所会治疗奴隶，直到他们", App.Encyclopedia.link("Healthy", "Health"), ",", "并且能同时治愈外伤和疾病。");
	r.push("诊所可按以下风格布置", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里接受治疗的奴隶有增益。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Club", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "俱乐部", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("公共服务"), "facility."));
	r.push("奴隶将生成", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"), "基于美貌与技能。");
	r.push("俱乐部可以成为一项……的对象", App.Encyclopedia.link("广告活动。", "Advertising"));
	r.push("俱乐部可根据以下内容布置", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会为每位来访的公民增加一点点未来社会进步。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Dairy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这是最开始的第一次", App.UI.DOM.makeElement("span", "《自由城市畜牧周刊》", ["note"]), "ever.");
	r.push("我是 Val Banaszewski，我是 FCHW 的乳制品及乳制品相关主题的撰稿人。那么，我为什么这么做，你又为什么应该关注呢？人类的母乳永远不可能像", App.Encyclopedia.link("cheap", "Money", "yellowgreen"), "而且和普通牛奶一样常见。何必费这个劲？");
	r.toNode("div", ["note"]);

	r.push("首先，它真的好到让人疯狂！如果你还没尝过，现在立刻放下FCHW 1号，立刻去尝试！就算你只能买瓶装的，也一定要想办法让自己的第一口直接从乳头上吮吸出来。你这辈子只有一次真正品尝母乳的机会，那必须是极其疯狂、极其肮脏、极其令人迷醉的体验。每个人描述的感受都略有不同，但我觉得，那是一种滚烫、浓稠、带着强烈肉腥味的液体，滑过你的喉咙，像熔化的香草和烤焦的坚果混合着血腥味，直冲你大脑，让你浑身颤抖、膝盖发软、忍不住跪伏在地，疯狂地吮吸着那滚烫的、黏稠的、充满生命气息的液体。");
	r.toNode("p", ["note"]);

	r.push("第二，这很性感！各位，颓废正流行。许多人搬到自由城市是为了逃离旧世界，但有些人来这里是为了体验真正的自由。在你使用一个女人之前、之中和之后喝她的乳汁，这种体验你可不该错过。今天就试试吧。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "自由城市夫役周报，2032 年 2 月 2 日", "Banaszewski, Valerie P.");

	r.push("这", App.UI.DOM.makeElement("span", "挤奶间", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Milking"), "facility."));
	r.push(`仅哺乳期 ${V.seeDicks > 0 ? '' : 'or semen producing'} 奴隶可被分配；将使用药物来增加自然乳房大小${V.seeDicks > 0 ? ' and ball size, if present' : ''}。`);
	r.push("所有乳业升级安装后都有三种设置：停用、启用和工业化。停用和启用顾名思义。工业化设置要求已安装并最大化约束升级，且启用极端内容。它们会大幅提高产量，但会造成严重的精神和身体伤害，包括持续的抽搐、痉挛、内脏撕裂、皮下组织溃烂和无法抑制的尖叫。更年轻的奴隶能承受更高强度的工业化产出，但药物副作用最终会迫使越来越大比例的药物投入用于治疗奴隶的疾病，从而降低产量。乳业设施可按以下风格布置：", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做每产生一单位液体都会增加少量未来社会进度。");
	r.toParagraph();
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Head Girl Suite", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "女仆长套房"), "is a", App.UI.DOM.makeElement("span", "独特设施。", ["note"]));
	r.push("只能指派一名奴隶，且该奴隶将受到", App.Encyclopedia.link("女领班"), "的决定，而非玩家的决定。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Master Suite", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "主卧套房", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Fucktoy"), "facility."));
	r.push("奴隶将生成", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"), "但效率低于在俱乐部时。套房可以按照", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里服侍的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Pit", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "角斗场", ["bold"]), "is a", App.UI.DOM.makeElement("span", "独特设施。", ["note"]));
	r.push("其独特之处在于，奴隶除了被安排在该设施内进行战斗外，还可以执行常规职责。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Schoolroom", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "教室", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Learning", "上课"), "facility."));
	r.push("将教育奴隶，并在教育完成后将其送回顶层公寓。教室可根据……布置", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里学习的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Servants' Quarters", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "仆役宿舍", ["bold"]), "是", noteFacilityName(App.Encyclopedia.link("Servitude"), "facility."));
	r.push("根据仆人的服从度降低每周维护费用。接受大多数奴隶，且对美貌和技能不敏感。住所可根据", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里服侍的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Spa", function() {
	const spaConditions = [App.Encyclopedia.link("Healthy", "Health"), "happy", App.Encyclopedia.link("无瑕疵。", "Flaws")];
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "水疗中心", ["bold"]), "是两个之一", noteFacilityName(App.Encyclopedia.link("休息"), "facilities;"), "它注重奴隶的心理健康。");
	r.push("水疗中心会治疗、让奴隶休息并安抚她们，直到她们至少达到相当合理的", App.UI.DOM.toSentence(spaConditions), "水疗中心可按以下风格布置", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做会增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里休息的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Nursery", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "育婴室", ["bold"]), "用于自然地从出生起养育孩子。一旦为孩子预留了位置，他们出生后就会被安置在育儿室，长大后则会被移出。育儿室可依照", App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做可以增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里工作的奴隶的加成。");
	r.toNode("div");
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Farmyard", function() {
	// TODO: this will need more information
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.UI.DOM.makeElement("span", "农场", ["bold"]), "是大部分……所在之处", App.Encyclopedia.link("food"), `一旦建成，你的生态建筑中便可种植。它还允许你容纳动物${V.seeBestiality === 1 ? ', 你可以让它与你的奴隶互动' : ''}。农场可以根据`, App.Encyclopedia.link("未来社会", "Future Societies"), "风格，这样做可以增加一点", App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"), "对在那里工作的奴隶的加成。"); // TODO: this may need to be changed
	r.toNode("div");

	r.push("本条目仍需完善，随着内容逐渐成熟，将会补充更多信息。如果这条消息仍在此处，请提醒某位开发者将其移除。");
	r.toNode("div", ["note"]);
	return f;
}, "facilities");

App.Encyclopedia.addArticle("Advertising", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.UI.DOM.makeElement("span", "广告宣传活动", ["bold"]), "可以同时为两者运行", App.Encyclopedia.link("Brothel"), "和", App.Encyclopedia.link("Club.", "Club"));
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
	r.push(App.UI.DOM.makeElement("span", "多样性", ["bold"]), "处于……中的奴隶可获得加成", App.Encyclopedia.link("Brothel"), "和", App.Encyclopedia.link("Club.", "Club"));
	r.push("提供多种多样的奴隶会为设施中的每个人带来小幅表现加成，无论他们拥有何种品质：");
	r.toNode("div");

	App.Events.addNode(f, ["瘦 vs. 健美"], "div", ["indent"]);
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
	r.push(App.Encyclopedia.link("Overview", "设施概览"));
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
	r.push(App.Encyclopedia.link("孵化设施"));
	App.Events.addNode(f, ["摩天大楼设施：", App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("Advertising"));
	r.push(App.Encyclopedia.link("Variety"));
	App.Events.addNode(f, ["设施加成：", App.UI.DOM.generateLinksStrip(r)], "div", ["note"]);
	return f;
});

function noteFacilityName(...text) {
	const f = new DocumentFragment();
	App.Events.addNode(f, text, "span", ["note"]);
	return f;
}
