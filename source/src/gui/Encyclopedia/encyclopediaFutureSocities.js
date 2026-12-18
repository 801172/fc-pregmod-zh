App.Encyclopedia.addArticle("Future Societies", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["社会的演进从来都不是线性的。",
		"动荡与剧变的时代会产生迅速变化，随后在缺乏进一步变化所需要素的情况下进入长期停滞。",
		"世界无疑正处于大变革的时代：社会确实在演变。但会演变成什么？"], "div", ["note"]);

	App.Events.addNode(t, ["自古以来，从未有个人像如今自由城邦的生态建筑所有者那样，对社会发展方向拥有如此大的实际权力。",
		"自然，不同的自由城市显贵们正以各自的方式运用他们巨大的权力。",
		"许多人正在建立新的社会，彼此之间的差异不亚于它们与旧世界的差异。"], "div", ["note"]);

	App.Events.addNode(t, ["一座生态建筑中可能容纳着一个正走向对古老蓄奴宗教传统进行原教旨主义解释的社会。",
		"另一些人可能会向历史上种族隔离的社会致敬。",
		"三分之一的人可能会认为这是对自文字记载历史以来一直沿用的性别角色的蓄意操纵。",
		"而且这三座生态建筑很可能互为邻居。"], "div", ["note"]);

	App.Encyclopedia.addArticleSource(t, "《现代奴隶制指南》网络版。访问于2032年4月2日", "Lawrence, W. G.");

	App.Events.addNode(t, [
		App.UI.DOM.makeElement("span", "Future Society Models", ["bold"]), `是玩家可以为生态建筑选择并追求的社会目标。",\n\t\t"可以同时维持四个未来社会目标。",\n\t\t"第一个目标在第5周后解锁，面向高于 rumored/${num(3000)} 的玩家`,
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"或在游戏开始时通过“社会工程”角色选项获得；其余内容会随着玩家达到更高",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "levels."], "p");

	App.Events.addNode(t, ["所有社会都认可某些特定事物，通常是具有特定特征的奴隶；有些社会也有厌恶的事物。",
		"所有社会都会因其所认可的事物而进步，因其所不认可的事物而停滞，而且所有社会都有予有取",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "在表示赞许与不赞许时。",
		"所有社会都会解锁独特事件、生态建筑升级和奴隶行为；有些甚至解锁特殊服装。"], "p");

	App.Events.addNode(t, [App.Encyclopedia.link("Money", "Money", "yellowgreen"),
		"可用于直接推进未来社会；支出水平可在生态建筑管理菜单的未来社会子菜单中设置。",
		"这些资金每周自动支出。",
		"一旦某种未来社会被完全采纳（如未来社会子菜单中所示），此项支出便不会进一步推进该社会。",
		"不过，如果玩家做了社会强烈反对的事情，它可以保证进度不会丢失。",
		"此外，支出会均等地作用于所有活跃的未来社会模型，这意味着如果玩家有两个已最大化模型和一个仍在开发中的模型，支出效率不会损失。"], "p");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Ethnic Supremacy", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Ethnic Supremacy", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"非选定种族的奴隶，且不认可选定种族的奴隶。"], "div");
	App.Events.addNode(t, ["提升种族优越奴隶的感知美感。"], "div", ["indent"]);
	App.Events.addNode(t, ["大幅降低种族优越的奴隶的欲望。"], "div", ["indent"]);
	App.Events.addNode(t, ["可进行研发，以影响奴隶市场中的种族构成和经济状况。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自……的劣等种族奴隶提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Ethnic Subjugationism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Ethnic Subjugationism", ["bold"]),
		"是一种未来社会模式，认可选定种族的奴隶。"], "div");
	App.Events.addNode(t, ["降低种族劣等奴隶的观感美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["大幅增加使用种族劣等奴隶的欲望。"], "div", ["indent"]);
	App.Events.addNode(t, ["为不受青睐种族的奴隶提供需求，来自",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Gender Radicalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Gender Radicalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"激素与手术女性化，以及带鸡巴的奴隶。"], "div");
	App.Events.addNode(t, ["提高有阴茎和有睾丸的奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以开发以影响奴隶市场中见到的生理特征，并微妙地影响穹顶都市社会。"], "div", ["indent"]);
	App.Events.addNode(t, [`提供需求；带阴茎的奴隶、荷尔蒙治疗的奴隶和人妖${V.seeDicks !== 0 ? ' and ballsless bitches' : ''}来自`,
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Gender Fundamentalism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Gender Fundamentalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Gender Fundamentalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"怀孕和生育，并且不赞成保留睾丸的奴隶。"], "div");
	App.Events.addNode(t, ["减少因怀孕造成的奴隶价值惩罚，并降低带屌奴隶的美貌，不过阉割可以改善这一点。"], "div", ["indent"]);
	App.Events.addNode(t, ["与性别激进主义类似，可以发展它以影响奴隶市场中出现的生物学特征，并微妙地影响生态建筑社会。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自……的天然女性奴隶提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Gender Radicalism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Paternalism", function() {
	const t = new DocumentFragment();
	const devotion = (text = "devotion", colour = "hotpink") => App.Encyclopedia.link(text, "From Rebellious to Devoted", colour);
	const PaternalismApproval = [devotion(), "奴隶自行选择任务", "good education",
		"mental health treatment", App.Encyclopedia.link("high health", "Health")];

	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Paternalism", ["bold"]),
		"是一种认可以下行为的未来社会模式", App.UI.DOM.toSentence(PaternalismApproval),
		"而愚蠢和受教育不足是不被接受的。"], "div");
	App.Events.addNode(t, ["Applies a small", devotion(),
		"所有奴隶获得加成，并且增加对伤害妓女和公务员的市民的罚款。"], "div", ["indent"]);
	App.Events.addNode(t, ["Increases the", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"经营街机厅的处罚。"], "div", ["indent"]);
	App.Events.addNode(t, ["减缓奴隶与公民比例的增长。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发用于建造",
		App.Encyclopedia.link("trusting", "Trust", "mediumaquamarine"),
		"欢迎新奴隶的社会。"], "div", ["indent"]);
	App.Events.addNode(t, ["为细致的奴隶驯服和温和的美容手术提供需求，来自",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Degradationism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Degradationism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Degradationism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"受惊或精神崩溃的奴隶、 glory holes、街机厅，以及大量纹身和穿孔；",
		"it disapproves of", App.Encyclopedia.link("trusting", "Trust", "mediumaquamarine"),
		"（头牌女孩和招募者除外）以及奴隶自行选择任务。"], "div");
	App.Events.addNode(t, ["使聪明的奴隶魅力下降，愚蠢的奴隶魅力上升。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以给奴隶起独特的名字。"], "div", ["indent"]);
	App.Events.addNode(t, ["促使奴隶与公民的比例上升。"], "div", ["indent"]);
	App.Events.addNode(t, ["Eliminates the", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"经营游戏厅的处罚，以及对伤害妓女和公务员的市民处以罚款。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以增加对 glory holes 和 arcades 的需求。"], "div", ["indent"]);
	App.Events.addNode(t, ["为以下对象提供需求：残酷的奴隶驯服、愚蠢的奴隶以及来自",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Paternalism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Body Purism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Body Purism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"未植入的奴隶，且没有大面积纹身或穿孔；不赞成植入物。"], "div");
	App.Events.addNode(t, ["提高没有植入物的奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以发展以影响在奴隶市场上看到的商品，并致力于解决药物使用的长期影响。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自……的无植入体奴隶提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Transformation Fetishism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Transformation Fetishism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Transformation Fetishism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"植入体和极端手术；对没有植入体的奴隶不以为然。"], "div");
	App.Events.addNode(t, ["降低没有植入物的奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以从根本上影响奴隶市场中出现的货物。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自……的带植入体奴隶提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Body Purism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Maturity Preferentialism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Maturity Preferentialism", ["bold"]),
		"是一种认可年长奴隶的未来社会模式。"], "div");
	App.Events.addNode(t, ["提高年长奴隶的价值，但降低年轻奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["不会完全消除通常对年轻奴隶的偏好。"], "div", ["indent"]);
	App.Events.addNode(t, ["可加以发展，使年长的玩家角色更容易维持",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"并促进这座生态建筑的繁荣。"], "div", ["indent"]);
	App.Events.addNode(t, ["为年长奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Youth Preferentialism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Youth Preferentialism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Youth Preferentialism", ["bold"]),
		"是一种认可年轻奴隶的未来社会模式。"], "div");
	App.Events.addNode(t, ["提高年轻奴隶的价值，但降低年长奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["可加以发展，使年轻的玩家角色更容易维持",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"并促进这座生态建筑的繁荣。"], "div", ["indent"]);
	App.Events.addNode(t, ["为年轻奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Maturity Preferentialism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Slimness Enthusiasm", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Slimness Enthusiasm", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"少女般身材的奴隶；不喜欢身材丰满的奴隶。"], "div");
	App.Events.addNode(t, ["提高苗条奴隶的价值，但降低丰满奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["可进行研发，以影响奴隶市场中出现的商品并改善奴隶健康。"], "div", ["indent"]);
	App.Events.addNode(t, ["为体重健康的未改造奴隶提供需求，来自",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Asset Expansionism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Asset Expansionism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Asset Expansionism", ["bold"]),
		"是一种未来社会模式，认可拥有非常巨大身体部位的奴隶。"], "div");
	App.Events.addNode(t, ["提高堆叠奴隶的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以从根本上影响奴隶市场中出现的货物。"], "div", ["indent"]);
	App.Events.addNode(t, ["为资产扩张提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Slimness Enthusiasm"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Pastoralism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Pastoralism", ["bold"]),
		"是一种未来社会模型，它支持泌乳、阴茎挤奶和乳制品产业。"], "div");
	App.Events.addNode(t, ["提高乳汁和精液的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["促使奴隶与公民的比例上升。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以开发以大幅提升牛奶和精液的价值。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自……的以生产为核心的资产扩张提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Physical Idealism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Physical Idealism", ["bold"]),
		"是一个认可肌肉、身高和健康的后未来社会模式。"], "div");
	App.Events.addNode(t, ["提高具备以下特征奴隶的价值",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("muscles", "Musculature"), ".")]);
	App.Events.addNode(t, ["可开发以影响奴隶市场中出现的商品。"], "div", ["indent"]);
	App.Events.addNode(t, ["为肌肉奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Hedonistic Decadence"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Chattel Religionism", function() {
	const t = new DocumentFragment();
	const devotion = (text = "devotion") => App.Encyclopedia.link(text, "From Rebellious to Devoted", "hotpink");
	const chattelReligionism = ["appropriate clothing", devotion("high devotion"),
		App.Encyclopedia.link("slave marriages", "Slave marriages")];

	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Chattel Religionism", ["bold"]),
		"是一种认可以下行为的未来社会模式", App.UI.DOM.toSentence(chattelReligionism),
		"在不赞同你穿着性感的衣服时。"], "div");
	App.Events.addNode(t, ["Applies a small", devotion(), "对所有奴隶的增益，并能免除每周的", devotion(),
		"gain cap."], "div", ["indent"]);
	App.Events.addNode(t, ["促使奴隶与公民的比例上升。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以永久提升",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"并加快奴隶的心理调教。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以发展为更喜欢裸露而非保守着装。"]);
	App.Events.addNode(t, ["为性训练提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Multiculturalism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Multiculturalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Multiculturalism", ["bold"]),
		"是一种未来社会模型，其发展方式与其他模型不同：可通过投入更多未来社会模型槽位来改进，而这些槽位如有需要可单独撤回。",
		"不会发生其他进阶，每一级的所有益处都会立即生效。"], "div");
	App.Events.addNode(t, ["每周提供免费",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"并提高生态建筑群的繁荣度。"], "div", ["indent"]);
	App.Events.addNode(t, ["有助于防止公民沦为奴隶，减缓人口向奴隶的流动。"], "div", ["indent"]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Chattel Religionism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Roman Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Roman Revivalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"良好的领导品质，如财富和强大的防御；不赞成负债。"], "div");
	App.Events.addNode(t, ["提高繁荣度增长速度，并在高水平时压低所有奴隶价格。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以给奴隶起独特的名字。"], "div", ["indent"]);
	App.Events.addNode(t, ["减缓奴隶与公民比例的增长。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以大幅提高生态建筑抵御叛乱的能力。"], "div", ["indent"]);
	App.Events.addNode(t, ["为基础教育提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Egyptian Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Egyptian Revivalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"维持庞大的后宫、奴隶乱伦，并拥有种族多样的公共奴隶。"], "div");
	App.Events.addNode(t, ["提高在乱伦关系中奴隶的价值，以及提高性玩具在改善方面的效率",
		App.Encyclopedia.link("reputation.", "Arcologies and Reputation", "green")]);
	App.Events.addNode(t, ["可以给奴隶起独特的名字。"], "div", ["indent"]);
	App.Events.addNode(t, ["减缓奴隶与公民比例的增长。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以开发以提升首席女奴职位，若首席女奴与妾室结婚则有额外加成，若首席女奴还与妾室有亲属关系则有巨大加成。"], "div", ["indent"]);
	App.Events.addNode(t, ["为异国口音提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Edo Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Edo Revivalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"为拱顶城市的文化发展提供大量公务员或俱乐部女孩，这一供给会随着",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"并且不赞成未能做到这一点。"], "div");
	App.Events.addNode(t, ["提高公务员和俱乐部女孩的工作效率。"], "div", ["indent"]);
	App.Events.addNode(t, ["大幅提升日本奴隶的美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可以发展以大幅提高对未来社会直接支出的效率。"], "div", ["indent"]);
	App.Events.addNode(t, ["为无口音奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Arabian Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Arabian Revivalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"在主套房里保留大量性玩具和奴隶，这会随着数量增加",
		App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"),
		"并且不赞成未能做到这一点。"], "div");
	App.Events.addNode(t, ["出售奴隶时获得的价格有加成。"], "div", ["indent"]);
	App.Events.addNode(t, ["可加以开发，以提高对未来社会的直接支出效率，并适度提高租金。"], "div", ["indent"]);
	App.Events.addNode(t, ["提供更多需求",
		App.Encyclopedia.link("devoted", "From Rebellious to Devoted", "hotpink"), "slaves from",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Chinese Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Chinese Revivalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"通过设立首席女奴、招募官和保镖来维持稳固的帝国行政；不认可未能做到这一点。"], "div");
	App.Events.addNode(t, ["当这三个岗位都配备人员时，提高繁荣度增长速度。"], "div", ["indent"]);
	App.Events.addNode(t, ["大幅提升中国奴隶的美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可培养成允许首席女奴每周多照看一名奴隶。"], "div", ["indent"]);
	App.Events.addNode(t, ["Provides demand for", App.UI.DOM.makeElement("span", "intelligence", ["cyan"]), "from",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Repopulationism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Repopulation Focus", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, ["认可怀孕的奴隶和已经生育过的奴隶。"], "div", ["indent"]);
	App.Events.addNode(t, ["提升怀孕奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以从根本上影响奴隶市场中出现的货物。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自的哺乳奴隶提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["为来自公司的年轻奴隶提供需求。"], "div", ["indent"]);
	App.Events.addNode(t, ["与……互斥",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Eugenics", "Eugenics Focus"), ".")]);
	App.Events.addNode(t, ["人口复兴主义是一个困难的未来社会，不建议初学者选择。",
		"尽量让尽可能多的奴隶显怀；如果她们已经怀孕但还不显怀，怀孕生物识别项圈可以帮上忙。"], "p", ["note",
		"yellow"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Eugenics Focus", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Eugenics", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, ["不赞成奴隶生育。"], "div", ["indent"]);
	App.Events.addNode(t, ["大幅降低怀孕奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["开启专属权益，这些权益只属于被生态建筑吸引的权势人物所建立的人脉。"], "div", ["indent"]);
	App.Events.addNode(t, ["为被阉割、熟练且聪明的奴隶提供需求；来自",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与……互斥",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Repopulation Focus", "Repopulationism"), ".")]);
	App.Events.addNode(t, ["它由四到五个社会阶层组成: 奴隶、低等公民、精选奴隶、精英公民，以及社会精英: a group of individuals with vast connections and wealth attracted by the promises of a society built around them. Low class citizens are encouraged to face testing and join the ranks of the elite, though the cost of failing the test is sterilization; 这一细节直到测试完成后才会揭晓。"], "div", ["indent"]);
	App.Events.addNode(t, ["优生学是一个较难的未来社会项目，不建议初学者选择。",
		"关于优生学弧城玩法的更完整指南，请参阅",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Guide to Eugenics"), ".")], "p", ["note", "yellow"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Slave Professionalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Slave Professionalism", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, ["认可聪明、训练有素的奴隶。"], "div", ["indent"]);
	App.Events.addNode(t, ["提升聪明奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["厌恶被性欲支配的奴隶。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以从根本上影响奴隶市场中出现的货物"], "div", ["indent"]);
	App.Events.addNode(t, ["提供对聪明、受过教育和训练有素的奴隶的需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与……互斥",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Intellectual Dependency"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Intellectual Dependency", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Intellectual Dependency", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, ["赞同好色、空洞的奴隶。"], "div", ["indent"]);
	App.Events.addNode(t, ["提升愚钝奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可培养成迷恋无脑美女身材，或极大影响奴隶市场上出现的货品。"], "div", ["indent"]);
	App.Events.addNode(t, ["Allows for", App.Encyclopedia.link("the Schoolroom", "Schoolroom"),
		"进行彻底改造。"], "div", ["indent"]);
	App.Events.addNode(t, ["为愚蠢、年轻且未受教育的奴隶提供需求；来自",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与……互斥",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Slave Professionalism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Petite Admiration", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Petite Admiration", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, [`认可身高低于 ${lengthToEitherUnit(160)} 的奴隶。`]);
	App.Events.addNode(t, ["提升足够矮小的奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可培养成接受相对矮小的身材，或极大影响奴隶市场上出现的货品。"], "div", ["indent"]);
	App.Events.addNode(t, ["为矮个奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与……互斥",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Statuesque Glorification"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Statuesque Glorification", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Statuesque Glorification", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, [`认可身高高于 ${lengthToEitherUnit(170)} 的奴隶。`]);
	App.Events.addNode(t, ["提升足够高大的奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可培养成接受相对高大的身材，或极大影响奴隶市场上出现的货品。"], "div", ["indent"]);
	App.Events.addNode(t, ["为高个奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与……互斥",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Petite Admiration"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Hedonistic Decadence", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Hedonistic Decadence", ["bold"]),
		"是未来社会模式。它："], "div");
	App.Events.addNode(t, ["赞同纵情享乐与奢华。"], "div", ["indent"]);
	App.Events.addNode(t, ["提升魁梧奴隶的价值与美貌。"], "div", ["indent"]);
	App.Events.addNode(t, ["可开发以从根本上影响奴隶市场中出现的货物。"], "div", ["indent"]);
	App.Events.addNode(t, ["为来自……的娇养且技艺娴熟的奴隶提供需求",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["Mutually exclusive with",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("Physical Idealism"), ".")]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Aztec Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Aztec Revivalism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"诸如良好的军事教育和年长领导者之类的品质。"], "div");
	App.Events.addNode(t, ["提高所有奴隶的军事征召，并允许牺牲奴隶以用于",
		App.Encyclopedia.link("reputation.", "Arcologies and Reputation", "green")]);
	App.Events.addNode(t, ["可以给奴隶起独特的名字。"], "div", ["indent"]);
	App.Events.addNode(t, ["减缓奴隶与公民比例的增长。"], "div", ["indent"]);
	App.Events.addNode(t, ["可培养成极大依赖首席女奴作为顾问和助手。"], "div", ["indent"]);
	App.Events.addNode(t, ["为杂役奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Neo-Imperialism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Neo-Imperialism", ["bold"]),
		"是一种认可以下行为的未来社会模式",
		"看重财富、繁荣和个人战斗技能，鄙夷领导者的软弱与贫穷。"], "div");
	App.Events.addNode(t, ["提高繁荣度增长速度，并可通过帝国男爵进行开发以增加租金。"], "div", ["indent"]);
	App.Events.addNode(t, ["减缓奴隶与公民比例的增长。"], "div", ["indent"]);
	App.Events.addNode(t, ["可通过帝国骑士进行开发，以提升生态建筑的战斗力与抵御叛乱的能力。"], "div", ["indent"]);
	App.Events.addNode(t, ["为健康奴隶提供需求来源",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与所有复兴派模型互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Antebellum Revivalism", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Antebellum Revivalism", ["bold"]),
		"是一个未来社会模型，怀念内战前的美国南方，一个建立在动产奴隶制上的准封建社会。",
		"现代爱好者从大多数生态建筑的经济模式中看到了与战前时代的相似之处，并认为当时的土地贵族阶层天然适合现代社会。",
		"战前复兴主义赞同维护个人荣誉与正直，维持一大批奴隶和仆人，以及具备驯服奴隶的技能。"], "div", ["indent"]);
	App.Events.addNode(t, ["为社会上层增加繁荣度和吸引力，对中产阶级也有一定提升。"], "div", ["indent"]);
	App.Events.addNode(t, ["降低下层阶级的繁荣度和吸引力。"], "div", ["indent"]);
	App.Events.addNode(t, ["大幅增加上层和顶层阶级对奴隶的需求。"], "div", ["indent"]);
	App.Events.addNode(t, ["加快奴隶与公民比例的增长。"], "div", ["indent"]);
	App.Events.addNode(t, ["可加以开发，以提升生态建筑的防御能力。"], "div", ["indent"]);
	App.Events.addNode(t, ["为娱乐奴隶提供需求来源", App.UI.DOM.combineNodes(App.Encyclopedia.link("The Corporation"), ".")]);
	App.Events.addNode(t, ["与其他复兴派型号互斥。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Gender Radicalism Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["先进的性别激进主义社会可以资助研究，制造经过改造的子宫和卵巢，设计用于植入男性奴隶体内，使他们能够怀孕，从而不再留下任何性别特异特征。"], "div");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Slave Professionalism Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["先进的奴隶职业化社会可以资助合成一种能够改善心智能力的化合物。"], "div");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Transformation Fetishism Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["先进的变形恋物社会可以资助研究，制造能达到前所未有尺寸的植入物。"], "div");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Asset Expansionist Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["先进的资产扩张主义社会可以资助研究，以生产极其强效的生长药物，能够将身体部位增大到此前未有记录的程度。",
		"奴隶的饮食中也标准化地添加了药物，以防止资产规模缩水。",
		"由于上述部位的快速增大以及混合药物的强度，奴隶更有可能出现药物过量使用的副作用。"], "div");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Slimness Enthusiast Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["先进的苗条爱好者社会可以资助研究几种旨在让奴隶变瘦的药物。"], "div");
	App.Events.addNode(t, ["They include:"], "div");
	App.Events.addNode(t, ["抑制食欲的药物，让节食更容易。"], "div", ["indent"]);
	App.Events.addNode(t, ["脂肪再分配器：从过于庞大的部位抽取脂肪，并让其积聚在奴隶的核心部位，以便轻松移除。"], "div", ["indent"]);
	App.Events.addNode(t, ["萎缩剂，用于缩小非脂肪类部位。"], "div", ["indent"]);
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Youth Preferentialism Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["以干细胞和数种已知能减轻岁月侵蚀的成分制成的专用乳霜。",
		"持续使用会让奴隶看起来更年轻，不过这种效果确实只停留在皮肤表层；已有好几篇八卦报道讲述名人为了寻欢而召年轻奴隶，结果却意外把自己的髋骨弄折了。"], "div");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addArticle("Hedonistic Decadence Research", function() {
	const t = new DocumentFragment();
	App.Events.addNode(t, ["先进的享乐主义颓废社会可以购买专用奴隶食物的方案。",
		"这种食物被做成类似真正食物的形状并配有相应风味，但其口感只能形容为黏糊糊或软胶状。",
		"如果食物本就该是这样，那倒是加分项；但如果不是，那就太令人震惊了，毕竟在这么久只吃液体奴隶食物之后，那块牛排看起来实在太诱人。",
		"由于这种食物本质上是压缩的液态奴隶食品，而且通常春药含量很低，因此极易上瘾，并很容易导致过度",
		App.Encyclopedia.link("weight gain", "Weight"), "因为奴隶们被迫狼吞虎咽地吃它。",
		"至少她们会很高兴，因为她们正逐渐长得穿不下衣服。",
		"对配方的改动是为了防止", App.Encyclopedia.link("weight gain", "Weight"),
		"用于苗条爱好者社会，并在堕落主义者社会中引起胃部不适。"], "div");
	return t;
}, "FutureSocieties");

App.Encyclopedia.addCategory("FutureSocieties", function(currentArticle) {
	const t = new DocumentFragment();
	const vanilla = [];
	const modded = [];
	const research = [];

	vanilla.push(App.Encyclopedia.link("Ethnic Supremacy"));
	vanilla.push(App.Encyclopedia.link("Ethnic Subjugationism"));
	vanilla.push(App.Encyclopedia.link("Gender Radicalism"));
	vanilla.push(App.Encyclopedia.link("Gender Fundamentalism"));
	vanilla.push(App.Encyclopedia.link("Paternalism"));
	vanilla.push(App.Encyclopedia.link("Degradationism"));
	vanilla.push(App.Encyclopedia.link("Body Purism"));
	vanilla.push(App.Encyclopedia.link("Transformation Fetishism"));
	vanilla.push(App.Encyclopedia.link("Maturity Preferentialism"));
	vanilla.push(App.Encyclopedia.link("Youth Preferentialism"));
	vanilla.push(App.Encyclopedia.link("Slimness Enthusiasm"));
	vanilla.push(App.Encyclopedia.link("Asset Expansionism"));
	vanilla.push(App.Encyclopedia.link("Pastoralism"));
	vanilla.push(App.Encyclopedia.link("Physical Idealism"));
	vanilla.push(App.Encyclopedia.link("Chattel Religionism"));
	vanilla.push(App.Encyclopedia.link("Multiculturalism"));
	vanilla.push(App.Encyclopedia.link("Roman Revivalism"));
	vanilla.push(App.Encyclopedia.link("Egyptian Revivalism"));
	vanilla.push(App.Encyclopedia.link("Edo Revivalism"));
	vanilla.push(App.Encyclopedia.link("Arabian Revivalism"));
	vanilla.push(App.Encyclopedia.link("Chinese Revivalism"));

	modded.push(App.Encyclopedia.link("Repopulationism"));
	modded.push(App.Encyclopedia.link("Eugenics Focus"));
	modded.push(App.Encyclopedia.link("Slave Professionalism"));
	modded.push(App.Encyclopedia.link("Intellectual Dependency"));
	modded.push(App.Encyclopedia.link("Petite Admiration"));
	modded.push(App.Encyclopedia.link("Statuesque Glorification"));
	modded.push(App.Encyclopedia.link("Hedonistic Decadence"));
	modded.push(App.Encyclopedia.link("Aztec Revivalism"));
	modded.push(App.Encyclopedia.link("Neo-Imperialism"));
	modded.push(App.Encyclopedia.link("Antebellum Revivalism"));

	research.push(App.Encyclopedia.link("Gender Radicalism Research"));
	research.push(App.Encyclopedia.link("Slave Professionalism Research"));
	research.push(App.Encyclopedia.link("Transformation Fetishism Research"));
	research.push(App.Encyclopedia.link("Asset Expansionist Research"));
	research.push(App.Encyclopedia.link("Slimness Enthusiast Research"));
	research.push(App.Encyclopedia.link("Youth Preferentialism Research"));
	research.push(App.Encyclopedia.link("Hedonistic Decadence Research"));

	if (currentArticle !== "Future Societies") {
		App.Events.addNode(t, ["Future Societies"], "div");
	}
	App.Events.addNode(t, ["Vanilla Future Societies:", App.UI.DOM.generateLinksStrip(vanilla)], "div");
	App.Events.addNode(t, ["Modded Future Societies:", App.UI.DOM.generateLinksStrip(modded)], "div");
	App.Events.addNode(t, ["Research:", App.UI.DOM.generateLinksStrip(research)], "div");
	return t;
});
