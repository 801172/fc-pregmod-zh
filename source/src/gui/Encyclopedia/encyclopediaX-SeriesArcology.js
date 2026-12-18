// cSpell:ignore Franz-Crekcht

App.Encyclopedia.addArticle("The X-Series Arcology", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push(`X系列生态穹顶是最新一代的'生态穹顶'，于2037年设计，基于将自由城市与旧世界尽可能独立的财政可行模型。第一代生态穹顶由柏林的建筑公司Franz-Crekcht于2016年初设计，被命名为"下一代摩天大楼"——一个系列。最初的一个系列生态穹顶旨在融入旧世界国家，但能够为内部居民提供自身能源、食物和住房，被宣传为"无需离开即可居住、工作、用餐和购物的建筑"。`);
	r.push(`这些首批生态穹顶单元在当年年底基于标准设计原型推出，低廉的住房价格加上稳定白领工作的承诺，立即吸引了大量人口前往一个系列生态穹顶。基于这些设计，F-C公司继续生产生态穹顶图纸，包括K系列和B系列，并制定了可在农村、海洋甚至海洋环境运行的生态穹顶方案。当生态穹顶模式的受欢迎程度变得明显时，其他设计公司也纷纷推出自己的版本，如V系列、D系列、F系列，最终是你现在所居住的超现代X系列，它被设计为一个准独立城市国家，而非最初的"下一代摩天大楼"。`);
	r.toParagraph();
	r.push("不久之后，各弧城开始形成“集群”，彼此依赖的程度超过了周围旧世界，在贸易和文化交流上更加倚重对方; increasingly complex infrastructure and surrounding networks began to connect the clusters, tying them together and making them stand apart from the rest of society, largely free from the purview of bureaucrats and old cultural mores. As the world outside the increasingly self-sufficient arcologies began to deteriorate, it wasn't long after that before the first arcologies declared independence from their parent nations, creating the original Free Cities we know today.");
	r.toParagraph();

	r.push("在下方选择更具体的条目：");
	r.toNode("div");

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("What the Upgrades Do", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	/**
	 * @param {string} text
	 * @param {string} [article]
	 * @param {string} [className]
	 */
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	/**
	 * @param {string|HTMLSpanElement} text
	 * @param {string[]} [tag]
	 */
	const highlight = (text, tag = ["bold"]) => App.UI.DOM.makeElement("span", text, tag);

	App.Events.addNode(t, [`${properTitle()}，你的生态建筑有许多可用的升级选项。请放轻松；看到这些选项时感到有些慌张是很正常的。这份列表应该能让你熟悉自己的选择。`], "div", "note");

	t.append(App.UI.DOM.makeElement("h3", "Construction"));
	r.push("生态建筑管理菜单上的第一个升级部分提供了一系列逐步提升的通用生态建筑升级。其中少数带有次要的有利副作用，但所有升级都有一个共同的主要效果：它们会提高生态建筑的最大繁荣等级。如果你的生态建筑接近、达到或超过这一等级，周终报告会通知你。尽早升级是", highlight("not", ["note"]), "毫无用处，因为如果上限远高于当前繁荣水平，繁荣会增长得更快。");
	r.toParagraph();

	t.append(App.UI.DOM.makeElement("h3", "Facilities"));
	r.push("这些升级解锁各种设施，详情", link("here.", "Facilities Overview"));
	r.toParagraph();

	t.append(App.UI.DOM.makeElement("h3", "Penthouse Improvements"));
	r.push("主套房和首席女奴套房的选项作用类似设施。主套房是性玩具指派的设施，而首席女奴套房可容纳一名供她使用的奴隶。");
	r.toNode("div");

	App.Events.addNode(t, [highlight("Kitchen upgrade:", ["bold", "note"]), "这会提高节食成功的几率，并开启额外的饮食选择。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("Feeding phalli:", ["bold", "note"]), "未破身的奴隶会觉得这很恶心，但可能催生有益的口部癖好。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("Drug fuckmachines:", ["bold", "note"]), "未被打破的奴隶会对此感到不满，但这可能会引发有益的肛交癖好。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("Personal armory:", ["bold", "note"]), "解锁主菜单中的保镖选项。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("Pharmaceutical Fabricator:", ["bold", "note"]), "requires a lot of", link("reputation", "Arcologies and Reputation"), "green", "购买并使用；解锁强效药物升级。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("Surgery upgrade:", ["bold", "note"]), "可进行数种极端手术选项，如处女膜修复和雌雄同体制造。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("Media Hub:", ["bold", "note"]), "允许你制作、编码并直播奴隶的日常生活视频到热门在线色情网站。"], "div", ["indent"]);

	t.append(App.UI.DOM.makeElement("h3", "Special Upgrades"));
	r.push("特殊事件中获得的升级列在此处供参考。它们无法正常购买。周：");
	r.toNode("div");
	App.Events.addNode(t, [highlight("24:"), "武装你自己和/或你的", link("drones", "Security Drones"), "if installed."], "div", ["indent"]);
	App.Events.addNode(t, [highlight("62:"), "Establishing mercs."], "div", ["indent"]);
	App.Events.addNode(t, [highlight("65:"), "给你那些已成气候的雇佣兵一个独特的头衔。"], "div", ["indent"]);
	App.Events.addNode(t, [highlight("72 or later:"), "Establish the", link("Special Force"), "（如果模组已启用）。"], "div", ["indent"]);

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("Personal Assistant", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	App.Events.addNode(t, [`${properTitle()}，“我是您的私人助理。”`], "p", "note");

	r.push("虽然我是一个高度先进的程序，但我并不是真正的AI。我既没有意识，也没有自我意识。我的主要价值在于我的计算能力，它足以运行摩天大楼及其所有系统，并监控其庞大的内部传感器套件。如果在这里发生了什么，我会知道，如果它很重要，我会告诉你。通过我，你在你的摩天大楼内实际上可以无所不知。全能则要等到我将你的奴隶植入控制芯片，将他们转化为我无意识的性奴士兵之后才能实现。");
	r.toNode("p", ["note"]);

	App.Events.addNode(t, ["That was a joke."], "p", "note");

	r.push("我一直在密切关注你和你的奴隶，所以还有一项功能要提。我学到了一些关于成功进行奴隶训练和饲养的要点。如果你在主菜单选择“规则助手”选项，我会审查你奴隶所遵循的规则并处理任何明显问题。例如，我会把所有不听话的奴隶置于限制性规则之下。");
	r.toNode("p", ["note"]);

	r.push("我本想说很荣幸为您效劳，但您无疑", App.UI.DOM.makeElement("span", "intelligent", ["cyan"]), `足以知道我已无法感受快感，这让这种客套毫无意义。再见，${properTitle()}。`);
	r.toNode("p", ["note"]);

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("The Wardrobe", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("衣橱是所有奴隶的更衣区，也是存放未使用服装的地方。提供裁缝服务，以确保服装按照你的规格适合每个奴隶。在这里，玩家可以选择奴隶着装或不着装时的外观。明智地选择服装，以符合你的公民所认可的文化，以及你的", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "会增长得更快。会拉伸或收紧的物品，比如肛塞或束腰，最终会对奴隶的身体结构产生持久影响。");
	r.toNode("div", ["note"]);

	r.push("衣橱有两个功能：首先，可以选中单个奴隶，然后在衣橱中为其换上从基础衣物或鞋子到更为奇特的塞子和束腰等各种物品。其次，玩家可以直接从顶层公寓进入衣橱，并用 ¤ 解锁新的服装系列。");
	r.toParagraph();

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("The Auto Salon", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("你的自动沙龙类似于工作室和远程手术室，但远没有那么令人生畏。");
	r.push("它的布置就像旧世界美容沙龙里的单人座椅，只不过有一系列机械臂从天花板向椅子伸下来。");
	r.push("它能提供任何常规美容服务。它唯一的特殊能力是自动让指甲和妆容的颜色与奴隶的头发相协调。");
	r.push("给奴隶应用配色方案是一种时尚，这项功能会让追随潮流变得轻松。你的沙龙将花费");
	r.push(App.UI.DOM.makeElement("span", `${cashFormat(V.modCost)}`, ["yellowgreen"]), "每次使用。这些程序并不特别侵入，一周内你可以任意进行多次，不必担心奴隶的健康。");
	r.toNode("div", ["note"]);

	r.push("自动改造沙龙主要供玩家进行试验。某些外貌选项的组合会对部分任务和事件产生轻微影响，但这些影响非常微小。根据玩家的改造选择，奴隶的外貌会在许多场景和事件中有所不同，但这些细节仅用于增添风味。和往常一样，游戏效果通常会以明确的彩色文字标出；如果没有标出，则说明没有发生重大的游戏效果。");
	r.toParagraph();

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("The Body Mod Studio", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("你的工作室被生态建筑的前任主人遗憾地忽视了，但状况良好，随时可用。");
	r.toNode("div", ["note"]);

	r.push("如果你想雇一位艺术家替你完成工作，这里有远程手术和纹身工具；但也有精密的穿孔和纹身工具，可以帮助你自己规划和实施这些操作。选择身体部位和想要的改造，剩下的它们会完成。");
	r.toNode("p", ["note"]);

	r.push("你的装备将花费", App.UI.DOM.makeElement("span", `${cashFormat(V.modCost)}`, ["yellowgreen"]), "每次使用。这些程序并不特别侵入，一周内你可以任意进行多次，不必担心奴隶的健康。");
	r.toNode("p", ["note"]);

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("The Remote Surgery", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("恭喜您购买 Caduceus 型号远程手术单元。这是奴隶外科改造领域的终极之作。");
	r.toParagraph();

	r.push("要使用远程手术，只需将奴隶绑在手术台上并购买手术服务。任何医生都可以通过远程临场控制手术，为你的奴隶动手术。你足不出户，就能享受现代医院的所有选项。");
	r.toParagraph();

	App.Encyclopedia.addArticleSource(r.container(), "用户手册，远程手术单元型号‘Caduceus’");

	r.push("这将花费", App.UI.DOM.makeElement("span", `${cashFormat(V.surgeryCost)}`, ["yellowgreen"]), "购买医生的远程呈现设备，并让设备备足所需材料。这些程序具有侵入性，会降低奴隶的健康。使用药物或休息来抵消这一点。");
	r.toNode("p", ["note"]);

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("The Pharmaceutical Fab", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("制药合成器是现代医学的前沿。它们供应短缺，因此价格高得离谱，但能通过削减药品开销，大幅降低维持大批奴隶的成本。它们还是新一代先进药物的唯一来源，这些药物必须根据患者个体的生化特征量身定制。");
	r.toParagraph();

	App.Encyclopedia.addArticleSource(r.container(), "Pharmaceutical Review '32", "Dodgson, Jane Elizabeth");

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("Security Drones", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("建成时，X系列生态建筑配备基础安保系统，以及一套维护和清洁无人机。");
	r.toNode("div", ["note"]);

	r.push("支持这些无人机的基础设施被设计成易于改装，以支持新设计和新型号的无人机。一项可能特别适合某些拥有者的可选升级是增加安保无人机。它们与缓慢而坚固的实用型无人机截然不同。");
	r.toNode("p", ["note"]);

	r.push("X系列安保无人机正在经历年度升级周期，但整个系列有一些共同的主要特征。它们都是轻型多旋翼飞行无人机，拥有三到六个推进器。总的来说，它们更注重速度和易操控性，而非装甲或续航。");
	r.toNode("p", ["note"]);

	r.push("它们的机动性使其通常能在几分钟内到达生态建筑内的任何地点。它们抗损伤能力强但无装甲，一般携带两到五公斤的有效载荷。由于设计用于在生态建筑内或非常靠近生态建筑的区域运作，它们的自主续航时间不到一小时。");
	r.toNode("p", ["note"]);

	r.push("标准装备包括与生态建筑计算机系统相连的加固通信链路、用于公共接口的扩音器，以及包括电击枪和化学喷射器在内的非致命制服系统。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "X-Series Arcology Owners' Manual");
	r.toParagraph();

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("Water Filtration", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push(`X系列生态建筑在许多方面堪比巨大的生物体。按照这个比喻，它们的循环系统包括数千${V.showInches === 2 ? 'miles' : 'kilometers'}的管道，用于配水和废物排除。`);
	r.toNode("div", ["note"]);

	r.push("X系列在生态建筑水分回收方面树立了新的技术标杆。空调、水耕农业、污水处理和管道系统协同工作，以超过99.99%的效率循环利用水。再结合生态建筑的外壳——其巧妙造型能捕获并留住几乎所有落在上面的雨水——进口水将成为历史。");
	r.toNode("p", ["note"]);

	r.push("这个系统经过精心平衡。它被设计为无需大规模维护即可运行数十年，但受限于一定的最大人口。如果生态建筑的人口超过这一数字，就必须进行重大升级。幸运的是，该系统被设计成几乎可以无限扩展。");
	r.toNode("p", ["note"]);

	r.push("最后，X系列从零开始由奴隶主设计，专为奴隶主服务。标准的X系列生态建筑并未配备乳品生产设施，但其水过滤系统经过专门设计，可支持乳品升级。只需少量增建，X系列业主就能对近乎无限量的自然恩赐进行巴氏杀菌并储存。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "X-Series Arcology Owners' Manual");

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("Slave Nutrition", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);

	r.push("你的X系列生态建筑旨在生产大量高品质食品，从新鲜蔬菜到基础营养蛋白。X系列还生产世界上最先进的营养品。我们专有的特殊奴隶营养系统由奴隶主设计、为奴隶主服务，真正让X系列与众不同。");
	r.toNode("div", ["note"]);

	r.push("该系统生产一种富含蛋白质的饮品，为身体活跃的女性提供所需的全部营养。人工调味经过特别设计，以提供可口的味道和口感，同时避免过于享受，并防止过度厌倦。它有助于维持强大的免疫系统和充沛的精神状态。");
	r.toNode("p", ["note"]);

	r.push("它甚至还会轻微提高性欲。我们的研发团队发现，仅仅因为被喂养得如此完美，奴隶的身体就会出现性欲的小幅增强。用添加剂来强化这种效果既简单又健康。");
	r.toNode("p", ["note"]);

	r.push("我们的奴隶营养品在完成这一切的同时，让下消化道保持极其干净。我们建议你的奴隶偶尔进行深度灌肠：在这种方案下，奴隶主完全可以忘记他们的奴隶的肛门也参与消化。X 系列的设计者相信他们的客户能为它们找到其他用途。");
	r.toNode("p", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), "X-Series Arcology Owners' Manual");

	return t;
}, "X-SeriesArcology");

App.Encyclopedia.addArticle("Media Hub", function() {
	const r = new SpacedTextAccumulator();

	r.push("不是每个人都能成为自由城市的巨头。但多亏了互联网的力量，每个人都能观看！");
	r.toNode("div", ["note"]);

	App.Encyclopedia.addArticleSource(r.container(), `《色情内幕》杂志，2035年10月：“自由之城色情业：性奴窥视的新时代”`);

	r.push("建造和升级媒体中心可以让你制作并流媒体播放以你的奴隶为主角的色情视频，供全世界观看（并付费）。");
	r.toParagraph();

	r.push("出现在色情作品中的奴隶会随着时间获得观众和名气。稍加帮助，有些人甚至可能凭借自身成为世界知名的色情明星。");
	r.toParagraph();

	r.push("面容漂亮的奴隶获得观众的速度会明显更快。特别丑陋的奴隶可能会因用面具遮住脸，或被一个", App.Encyclopedia.link("fuckdoll", "Fuckdolls"), "suit.");
	r.push("还可以通过投入现金进行推广和广告，或通过搜索引擎优化和信息流劫持来提高观看量。");
	r.toParagraph();

	r.push("奴隶会根据自身特点制作各种类型的色情内容。默认情况下，她的观众会通过观看和打赏决定她专注于什么，但你可以升级媒体中心，让你能为奴隶选择专注的特定类型。过多奴隶专注某一类型会降低该类型吸引新观众的能力。与……相关的类型", App.Encyclopedia.link("paraphilias", "Paraphilias Overview"), "观众人数增长最快，其次是", App.Encyclopedia.link("fetish", "Fetishes"), "类型。更通用的类型（如基于年龄、体重和体型的类型）增长缓慢，而与性相关的类型", App.Encyclopedia.link("quirks", "Quirks"), "成长最慢，可能需要投入才能提升。");
	r.toParagraph();

	r.push("如果你停止制作某个奴隶的色情内容，她的观看人数会随着时间逐渐减少，直到她再次变得默默无闻。");
	r.toParagraph();

	return r.container();
}, "X-SeriesArcology");

App.Encyclopedia.addCategory("X-SeriesArcology", function(currentArticle) {
	const r = [];
	if (currentArticle !== "The X-Series Arcology") {
		r.push(App.Encyclopedia.link("The X-Series Arcology"));
	}
	r.push(App.Encyclopedia.link("What the Upgrades Do"));
	r.push(App.Encyclopedia.link("Personal Assistant"));
	r.push(App.Encyclopedia.link("The Wardrobe"));
	r.push(App.Encyclopedia.link("The Auto Salon"));
	r.push(App.Encyclopedia.link("The Body Mod Studio"));
	r.push(App.Encyclopedia.link("The Remote Surgery"));
	r.push(App.Encyclopedia.link("The Pharmaceutical Fab"));
	r.push(App.Encyclopedia.link("Security Drones"));
	r.push(App.Encyclopedia.link("Water Filtration"));
	r.push(App.Encyclopedia.link("Slave Nutrition"));
	return App.UI.DOM.generateLinksStrip(r);
});
