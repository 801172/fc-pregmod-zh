App.Encyclopedia.addArticle("Leadership Positions", function() {
	const r = new DocumentFragment();
	App.Events.addParagraph(r, ["奴隶的工作分配分为普通", App.Encyclopedia.link("assignments", "Slave Assignments"), "and leadership positions."]);
	App.Events.addParagraph(r, ["在下方选择更具体的条目："]);

	return r;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Career Experience", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion") => link(text, "From Rebellious to Devoted", "hotpink");
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	/** @type {[string, HTMLElement, string, string?][]} */
	const careerData = [
		["Grateful", trust(), "grateful"],
		["Menial", devotion(), "menial"],
		["Servant", link("keeping your estate", "Servitude"), "servant"],
		["Entertainment", link("public service", "Public Service"), "entertainment", "如果奴隶拥有丰富的娱乐经验，即使没有职业经验也能获得此加成。"],
		["Sex work", link("whoring"), "entertainment", "如果奴隶的性经验非常丰富，她无需职业经验也能获得此加成。"],
		["Leadership", link("Head Girl"), "HG"],
		["Procuring", link("Madam"), "madam"],
		["Musical", link("DJ"), "DJ"],
		["Defensive", link("Bodyguard"), "bodyguard"],
		["Convincing", link("Recruiter"), "recruiter"],
		["Security", link("Wardeness"), "wardeness"],
		["Medical", link("Nurse"), "nurse"],
		["Counseling", link("Attendant"), "attendant"],
		["Nannying", link("Matron"), "matron"],
		["Accounting", link("Stewardess"), "stewardess"],
		["Husbandry", link("Milkmaid"), "milkmaid"],
		["Farming", link("Farmer"), "farmer"],
		["Teaching", link("Schoolteacher"), "schoolteacher"],
	];
	const t = new DocumentFragment();
	const r = [];

	t.append("奴隶可能保留被奴役前生活中的有用经验。自由与奴役差别太大，因此奴隶获得的加成很微小。职业分为不同类别，每类都有自己的加成；它们是：");
	for (const [boldItem, bonus, career, note] of careerData) {
		App.Events.addParagraph(t, [CareerBonus(boldItem, bonus, career, note)]);
	}
	r.push("为奴时间足够长、实际上已将其视为职业的奴隶会获得加成：", devotion("devotion."));
	r.push("奴隶可能会忘记自己在工业化乳品厂的工作经验，但如果他们这样做且保持理智，他们会在两者上都获得特殊加成", devotion(), "and", trust("trust."));
	App.Events.addParagraph(t, r);

	App.Events.addParagraph(t, ["设施负责人和工作的奴隶可以获得工作经验，从而提供与拥有相关职业相同的益处。智力是决定这需要多长时间的因素，聪明的奴隶理想情况下大约十四周就能达成，而智力接近迟钝的奴隶可能需要两百周（假设奴隶的智力完全不变且掷骰结果保持一致）。"]);

	return t;

	/**
	 * @param {string} career
	 * @param {HTMLElement} bonus
	 * @param {string} list
	 * @param {string} [note]
	 */
	function CareerBonus(career, bonus, list, note) {
		const r = new SpacedTextAccumulator();
		const notLeader = ["Grateful", "Menial", "Servant", "Entertainment", "Sex work"].includes(career);
		const applicable = notLeader ? App.Data.Careers.General[list] : App.Data.Careers.Leader[list];

		r.push(App.UI.DOM.makeElement("span", career, ["underline"]), `为……提供${career === "Grateful" || career === "Menial" ? 'potential' : ''}加成`, bonus, `包括曾是以下身份的奴隶：${toSentence(applicable)}。`);
		r.toNode("div");
		if (note) {
			r.push(note);
			r.toNode("div");
		}
		return r.container();
	}
}, "slaveLeaders");

App.Encyclopedia.addArticle("Attendant", function() {
	const t = new DocumentFragment();
	const r = [];
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const goodAttendant = [App.UI.DOM.makeElement("span", "intelligent", ["cyan"]), "naturally female", "appear older than 35", "性情平和，带有母性气质。"];

	r.push("An", App.UI.DOM.makeElement("span", "Attendant", ["bold"]), "一旦……便可选择", link("Spa"), "设施已建成。");
	r.push("侍从为水疗区的奴隶提供情感帮助，还能弱化缺陷，甚至修复精神崩溃的奴隶。");
	r.push("Good Attendants are", link("submissive", "Submissives"), "or free of", App.UI.DOM.combineNodes(link("fetishes"), ","), App.UI.DOM.toSentence(goodAttendant));
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Matron", function() { // TODO: will still need more updating
	const t = new DocumentFragment();
	const r = [];
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const goodMatron = [link("caring"), link("funny"), link("intelligent", "Intelligence"), "之前已经生产过。"];

	r.push("一个", App.UI.DOM.makeElement("span", "Matron", ["bold"]), "一旦……便可选择", link("Nursery"), "设施已建成。");
	r.push("女舍监负责监督育婴院的日常活动，并能缓和其手下保姆的缺陷。一位好的女舍监是：", App.UI.DOM.toSentence(goodMatron));
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Bodyguard", function() {
	const t = new DocumentFragment();
	let r = [];
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const reduceDeadliness = [link("Big breasts", "Breasts"), link("butts"), link("poor health", "Health"), link("excess weight", "Weight"), link("pregnancy")];
	const bodyguardTrainees = ["她的情人或妻子（如果有的话）", link("the Head Girl", "Head Girl"), link("the Wardeness", "Wardeness"), link("your Concubine.", "Concubine")];

	App.UI.DOM.appendNewElement("div", t, "奴隶保镖最好被理解为不是对奴隶主本人的保护，而是其驯奴技艺的展示。", ["note"]);

	r.push("通过赋予奴隶轻易杀死主人的手段和位置，主人展示了对她的完全信任。一名武装奴隶始终待在奴隶主身边这一简单事实，就证明这位奴隶主至少培养出了一名在忠诚上永不动摇的奴隶。");
	r.push(link("devotion.", "From Rebellious to Devoted", "hotpink"));
	r.push("毕竟，如果她稍有动摇，奴隶主很可能就死定了。");
	App.Events.addNode(t, r, "p", "note");

	App.UI.DOM.appendNewElement("p", t, "对任何真正的安全专业人士来说，看到奴隶保镖的那一刻，就能明显看出他们大多是摆设。毕竟，他们没有配备现代传感器、盔甲和武器；如果他们真的配备了这些装备，那会让人很难判断他们是否是女性：现代战斗装备的巨大重量和体积会给人一种中性化的外观。相反，他们通常穿着稀少或甚至赤裸，手持视觉上令人印象深刻的武器。", ["note"]);

	App.Encyclopedia.addArticleSource(t, "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "Bodyguard", ["bold"]));
	r.push("购买军械库升级后可选择。职责包括在暴力事件中保护玩家角色；优秀的保镖会产生一些");
	r.push(link("reputation", "Arcologies and Reputation", "green"));
	r.push("也同样，取决于它们的致命程度。", "紧致但不过度", link("muscles", "Musculature"));
	r.push(link("combat skill", "Combat Skill"), "and", link("height"));
	r.push("contribute to deadliness.");
	r.push(App.UI.DOM.toSentence(reduceDeadliness), "都会削弱杀伤力。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("Skilled", App.UI.DOM.makeElement("span", "intelligent", ["cyan"]), "and", link("devoted", "From Rebellious to Devoted", "hotpink"));
	r.push("如果你不在顶层公寓里保留几名其他具备战斗能力的奴隶，保镖可能会担心自己没有潜在的继任者。");
	r.push("这样的保镖会尽其所能，在力所能及时寻找有责任心且身体强壮的奴隶来教授自卫术。");
	r.push("可能接受此训练的对象包括：", App.UI.DOM.toSentence(bodyguardTrainees));
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Concubine", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	const r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "Concubine", ["bold"]));
	r.push("一旦……便可选择", link("Master Suite"), "facility is built.");
	r.push("妾室与公职人员一样，能从高美貌和性技巧中受益；");
	r.push("它们也应该极其", link("devoted.", "From Rebellious to Devoted", "hotpink"));
	r.push("妾室不会对...中的其他奴隶施加任何加成", link("Master suite"), "rather,");
	r.push("他们是游戏中最有效率的产出", link("reputation", "Arcologies and Reputation", "green"), "themselves.");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("DJ", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	let r = [];

	r.push(`我的名字是Danni Diemen，今天我来谈谈自由城市中最漂亮的女孩。没错，DJ们！当一个奴隶婊子说，"亲爱的，我不是那种女孩"，她在撒谎。她是个奴隶，她就是那种女孩！所以，随你的便吧。`);
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("除非她是个DJ。那她可能根本就不是那种女孩！我知道这很罕见。这正是让她们如此性感的原因！一些自由城市中最著名的奴隶主已经将放荡带到了一个新的层次。他们正在建造以持续的节奏和持续的性行为为中心的俱乐部，因此，拥有一个性感女孩来维持派对是很有必要的，无论她是在舞台上、DJ台还是在舞池里！");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("至于什么造就一名好 DJ，美貌显而易见。但我也听说最流行的人选要稍微年长一些。说实话，上流女性拥有某种上流女孩所没有的东西。");
	App.Events.addNode(t, r, "p", "note");

	App.Encyclopedia.addArticleSource(t, "自由城市时尚（FCF），2032年1月", "范迪门，D. C. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "DJ", ["bold"]));
	r.push("一旦……便可选择", link("Club"), "facility is built.");
	r.push("DJ 会施加倍率至", link("reputation", "Arcologies and Reputation", "green"), "在俱乐部服务所得的收益。");
	r.push("娱乐技能，紧实但不夸张", link("muscles", "Musculature"), App.UI.DOM.makeElement("span", "intelligence", ["cyan"]), "再加上一张漂亮脸蛋，就能成为优秀的DJ。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("如果一位DJ没有足够的妓女来填满她全部的时间，她会花时间自己与市民发生关系。这与", link("Public Service"), "离开俱乐部：她会受益于任何", link("Advertising"), "or", link("Variety"), "有加成可用，甚至还能受益于她自己的领导技能。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Farmer", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	let r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "Farmer", ["bold"]), "一旦……便可选择", link("Farmyard"), "facility is built.");
	r.push("Having applicable", link("career experience", "Career Experience"), "and strong", link("muscles", "Musculature"), "让农夫能够照料不同的作物和牲畜。");
	App.Events.addNode(t, r, "div");

	App.Events.addNode(t, ["这个描述需要扩充。"], "div", "note");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Head Girl", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "From Rebellious to Devoted", colour);
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	let r = [];

	r.push("大多数自由城市的奴隶主最终会发现，提拔一名……很方便", trust("trusting"), "沦为高人一等地位的奴隶。");
	r.push("为维持体面公众形象所需的奴隶队伍已变得如此庞大，因此协助管理和监督奴隶相当有用。");
	r.push("此外，这样的奴隶可以成为低等牲畜的榜样。");
	App.Events.addNode(t, r, "div", "note");

	r = [];
	r.push("一个好的女班长会", devotion("devoted"), "对她的主人忠诚，且精于性事。");
	r.push("经验丰富的奴隶主还发现，年长的奴隶女孩往往比年轻的更有效率。");
	r.push("由于奴隶制尚属新生事物，年长的女奴在成年后曾有一部分时间作为自由女性生活，因此拥有更丰富的人生阅历可供依靠。");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("自然，一些奴隶主会与他们的首席女奴建立起深厚的情感纽带。");
	r.push(trust("Trusting"), "而依赖一位亲密伴侣，可能会开始像旧世界的关系。");
	r.push("现代自由城生活的一个悖论是，这种亲密关系会受到强烈反对。");
	r.push("关于某位显要人物与其首席女仆有情感纠葛的谣言，其社会杀伤力堪比一百年前的不忠传闻。");
	App.Events.addNode(t, r, "p", "note");

	App.Encyclopedia.addArticleSource(t, "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "Head Girl", ["bold"]));
	r.push("可从你的……中选择", devotion("devoted"), "slaves immediately.");
	r.push("职责繁多，但主要涉及训练奴隶。");
	r.push("他们通常训练自己认为合适的女孩，但可以在用于选择女孩的同一菜单中给予一些指示。");
	r.push("Giving your", link("Head Girl a suite", "Head Girl Suite"), "而一名私人奴隶能让她每周额外训练一名奴隶，这是极其强大的能力。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push(devotion(), App.UI.DOM.makeElement("span", "intelligence", ["cyan"]), "以及超过 30 岁的年龄，都有助于女主管们表现出色。");
	r.push("如果首席女孩们对生态建筑的……感到舒适，她们会表现得更好", link("lingua franca"), ".");
	r.push("教授这种技能需要技能，这意味着没有阴道的奴隶无法教授阴道相关的技能。");
	r.push("相反，阴茎功能正常的奴隶更擅长教授其他性技巧。");
	r.push("此外，拥有满级性技能、以支配为恋物，以及成为你的妻子，都会提供更多加成。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Madam", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	let r = [];

	r.push("卖淫确实是最古老的职业。因此，老鸨大概是最古老的管理职位。");
	App.Events.addNode(t, r, "div", "note");

	r = [];
	r.push("自由妓院老板娘在自由城市中非常常见。随着自由妓女被奴隶挤出这一行，许多最富有的人购买奴隶并自立为老板娘。然而，奴隶老板娘也正变得常见。");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("在自由城市中，性交易是增长最快的市场之一。自第一个自由城市建立以来，经济学家们一直自信地预测，这些新政治实体的近乎无政府状态加速了始于二十世纪末的财富集中。因此，城市中大多数自由公民没有奴隶，而大多数奴隶则由极少数极其富有的人拥有。对于从事该行业的人来说，拥有大量奴隶妓女的大型马厩变得越来越普遍。");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("管理这么多妓女是一门科学，也是一门艺术。自然，不难找到在性交易中经验丰富的奴隶。让奴隶管理其他奴隶，在有记载的人类奴隶制历史中一直存在；曾经适用于田间或采石场奴隶监工的所有套路，如今都适用于妓院里的奴隶老鸨。她们在这一行经验越丰富，干得就越好。");
	App.Events.addNode(t, r, "p", "note");

	App.Encyclopedia.addArticleSource(t, "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "Madam", ["bold"]), "一旦……便可选择", link("Brothel"), "facility is built.");
	r.push("夫人们对……施加倍率", link("income", "Money", "yellowgreen"), "from the brothel.");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("卖淫技能，年龄超过35岁", App.UI.DOM.makeElement("span", "intelligence", ["cyan"]), "作为你的妻子和一个功能正常的阴茎来帮助一位夫人。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("如果一位Madam管理的妓女数量不足以填满她的时间，她会尽可能多地出售自己。");
	r.push("这与……完全相同", link("whoring"), "离开妓院：她会受益于任何", link("Advertising"), "or", link("Variety"), "有加成可用，甚至还能受益于她自己的管理技能。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Milkmaid", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "From Rebellious to Devoted", colour);
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	let r = [];

	r.push("大多数奴隶主都是出于爱好才进入乳制品行业的。为什么不呢？这很有趣、美味，而且性感。但迟早，几乎所有从几个低产量挤奶奴隶开始的人，都会听到大规模生产的召唤。毕竟，如果让一个奴隶作为挤奶机使用时被按在地上是热的，那么让一整排呻吟的挤奶奴隶任你摆布就更热了。");
	App.Events.addNode(t, r, "div");

	r = [];
	r.push("不幸的是，随着牛群的增长，日常的饲养工作从一种乐趣变成了苦差事。帮助一个疲惫的、乳房巨大的奴隶奶牛从长时间的挤奶中站起来，一天一次是有趣的，但到第十次时，这变得令人烦恼和筋疲力尽。该怎么办呢？");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("训练一个挤奶女工！任何听话的奴隶都可以，但越强壮越好。正如你可能已经知道的，尽管奴隶饲养涉及人类，但这并不意味着它不辛苦，就像传统的牲畜饲养一样！传统上挤奶女工的形象可能显得可爱和天真，但我们想要的是一个健康结实的母牛，能够从早到晚地搬运、打扫和擦洗。如果你想节省开支，甚至可以使用那些因年龄或外貌太差而无法胜任其他更具性吸引力工作的奴隶。毕竟，当到了一天第三次挤奶时，奶牛并不在意抚摸它们乳房的手是否漂亮。");
	App.Events.addParagraph(t, r);

	App.Encyclopedia.addArticleSource(t, "自由城市畜牧周报，2032年2月16日", "Banaszewski, Valerie P.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "Milkmaid", ["bold"]), "一旦……便可选择", link("Dairy"), "facility is built.");
	r.push("Having applicable", link("career experience", "Career Experience"), "and strong", link("muscles", "Musculature"), "允许挤奶女仆帮助奶牛保持健康。");
	r.push("如果挤奶女工幽默或体贴，她可以改善牛的", trust("trusting"), "休息点；如果她有口交技巧，她可以提升他们的", devotion(), "resting point.");
	if (V.seeDicks !== 0) {
		r.push("如果她有一个非常大的阴茎能够勃起，一名挤奶工可以在乳制品厂没有刺激前列腺的情况下协助奶牛射精。");
	}
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Nurse", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	const r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "Nurse", ["bold"]), "一旦……便可选择", link("Clinic"), "facility is built.");
	r.push("Nurses increase", link("health"), "在诊所中获得，并在预防和治疗……方面发挥重要作用", "illness among slaves.");
	r.push("Good Nurses are", link("nymphomaniacs", "Nymphomania"), ", highly", App.UI.DOM.makeElement("span", "intelligent,", ["cyan"]), "体格健美，而且非常美丽。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Recruiter", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "From Rebellious to Devoted", colour);
	const rep = (text = "reputation") => link(text, "Arcologies and Reputation", "green");
	const t = new DocumentFragment();
	let r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "Recruiter", ["bold"]), "可从你的……中选择", devotion("devoted"), "slaves immediately.");
	r.push(App.UI.DOM.makeElement("span", "Intelligence", ["cyan"]), "娱乐技能和奢华的生活标准有助于招募者说服易受影响的人自愿接受奴役。");
	r.push("每个可招募的目标群体也对合适的招募者更有好感。");
	App.Events.addNode(t, r, "div");
	App.Events.addNode(t, ["绝望的妓女：性方面的老兵。"], "div", ["indent"]);
	App.Events.addNode(t, ["准妈妈：明显怀孕。"], "div", ["indent"]);
	App.Events.addNode(t, ["Young migrants:", link("healthy"), "and pretty."], "div", ["indent"]);
	App.Events.addNode(t, ["放荡的伪娘：阳具尚可用的。"], "div", ["indent"]);
	App.Events.addNode(t, ["改派候选人：容貌姣好但无功能性女性生殖器官。"], "div", ["indent"]);
	App.Events.addNode(t, [], "p");

	r = [];
	r.push("一旦你的家庭奴隶数量达到相当规模，你可以指示招聘者去做宣传而不是收购，从而提升");
	r.push(rep());
	r.push("and possibly advancing");
	r.push(link("future societies", "Future Societies"));
	r.push(". 激活此能力不会影响任何其他获取新奴隶的方式。（请注意，“设施与领导层”包括招募者本人以及一个女头目栏位，这两个职位都不需要设施。）");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Schoolteacher", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	const r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "schoolteacher", ["bold"]), "一旦……便可选择", link("Schoolroom"), "facility is built.");
	r.push("教师会提高教室里学生的学习速度。");
	r.push("优秀的学校教师看起来超过35岁，美丽，", App.UI.DOM.makeElement("span", "intelligent", ["cyan"]), "and educated.");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Stewardess", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "From Rebellious to Devoted", colour);
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	let r = [];

	r.push("在有记载的历史中，凡是有成熟奴隶社会的地方，就有主人安排在同伴之上的奴隶监工。自然，这些人同时也一直是最");
	r.push(trust("trusted"));
	r.push("对主人忠心耿耿，在奴隶同胞中也是最受憎恨的一类。他们或许最有意愿维持奴隶社会，因为废除奴隶制时，主人只需担心财产损失；而奴隶监工恐怕就没那么幸运了。");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("女管家是旧式监工在现代家庭中的体现。许多富有的奴隶主会在自己的庄园周围养着一大群价值较低的奴隶，用作劳动力、奴隶训练的原材料以及消遣虐待的目标。成功监管这群往往固执如骡的奴隶需要高度的");
	r.push(devotion());
	r.push("当然，还要服从主人的意志。能承受必要长时间工作的健康体魄也有帮助。一些奴隶主还发现，功能正常的阴茎能让女管家在她的服侍中加入有用的性虐待元素。");
	App.Events.addNode(t, r, "p", "note");

	App.Encyclopedia.addArticleSource(t, "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "Stewardess", ["bold"]), "一旦……便可选择", link("Servants' Quarters"), "facility is built.");
	r.push("女管家会提高在仆人宿舍工作的仆人的维护费减免效果。年龄超过35岁、拥有良好");
	r.push(link("health"), ",");
	r.push(App.UI.DOM.makeElement("span", "intelligence", ["cyan"]), "and");
	r.push(link("nymphomania"), "or");
	r.push(link("dominance", "Doms"));
	r.push("能成为一位优秀的管家。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Wardeness", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "From Rebellious to Devoted", colour);
	const t = new DocumentFragment();
	const r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "Wardeness", ["bold"]), "一旦……便可选择");
	r.push(link("Cellblock"));
	r.push("设施已建成。女看守能提高牢房区中奴隶被驯服的速度。非常高");
	r.push(devotion(), ",", link("nymphomania"), "or");
	r.push(link("sadism", "Sadists"), ", strong");
	r.push(link("muscles", "Musculature"), ", applicable");
	r.push(link("career experience"), "，以及坚实的阴茎，造就了一位强大的狱长。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addCategory("slaveLeaders", function() {
	const r = [];
	r.push(App.Encyclopedia.link("Leadership Positions"));
	r.push(App.Encyclopedia.link("Career Experience"));
	r.push(App.Encyclopedia.link("Attendant"));
	r.push(App.Encyclopedia.link("Matron"));
	r.push(App.Encyclopedia.link("Bodyguard"));
	r.push(App.Encyclopedia.link("Concubine"));
	r.push(App.Encyclopedia.link("DJ"));
	r.push(App.Encyclopedia.link("Farmer"));
	r.push(App.Encyclopedia.link("Head Girl"));
	r.push(App.Encyclopedia.link("Madam"));
	r.push(App.Encyclopedia.link("Milkmaid"));
	r.push(App.Encyclopedia.link("Nurse"));
	r.push(App.Encyclopedia.link("Recruiter"));
	r.push(App.Encyclopedia.link("Schoolteacher"));
	r.push(App.Encyclopedia.link("Stewardess"));
	r.push(App.Encyclopedia.link("Wardeness"));
	return App.UI.DOM.generateLinksStrip(r);
});
