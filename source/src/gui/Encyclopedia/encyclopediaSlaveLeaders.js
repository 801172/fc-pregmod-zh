App.Encyclopedia.addArticle("领导职位", function() {
	const r = new DocumentFragment();
	App.Events.addParagraph(r, ["奴隶的工作分配分为普通", App.Encyclopedia.link("assignments", "奴隶分配"), "以及领导职位。"]);
	App.Events.addParagraph(r, ["在下方选择更具体的条目："]);

	return r;
}, "slaveLeaders");

App.Encyclopedia.addArticle("职业经验", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion") => link(text, "从叛逆到忠诚", "hotpink");
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	/** @type {[string, HTMLElement, string, string?][]} */
	const careerData = [
		["Grateful", trust(), "grateful"],
		["Menial", devotion(), "menial"],
		["Servant", link("保持你的庄园", "Servitude"), "servant"],
		["Entertainment", link("公共服务", "公共服务"), "entertainment", "如果奴隶拥有丰富的娱乐经验，即使没有职业经验也能获得此加成。"],
		["性工作", link("whoring"), "entertainment", "如果奴隶的性经验非常丰富，她无需职业经验也能获得此加成。"],
		["Leadership", link("女领班"), "HG"],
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

	App.Events.addParagraph(t, ["设施负责人和工作的奴隶可以通过积累工作经验，获得与拥有相关职业相同的益处。智力是决定这一过程所需时间的关键因素，聪明的奴隶理想情况下大约在十四周内便能达成目标，而那些智力接近迟钝的奴隶则可能需要长达两百周的时间（假设奴隶的智力始终不变，且掷骰结果保持一致）。"]);

	return t;

	/**
	 * @param {string} career
	 * @param {HTMLElement} bonus
	 * @param {string} list
	 * @param {string} [note]
	 */
	function CareerBonus(career, bonus, list, note) {
		const r = new SpacedTextAccumulator();
		const notLeader = ["Grateful", "Menial", "Servant", "Entertainment", "性工作"].includes(career);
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
	const goodAttendant = [App.UI.DOM.makeElement("span", "聪明", ["cyan"]), "自然为女性", "看起来比35岁更大", "性情平和，带有母性气质。"];

	r.push("An", App.UI.DOM.makeElement("span", "侍从", ["bold"]), "一旦……便可选择", link("Spa"), "设施已建成。");
	r.push("侍从为水疗区的奴隶提供情感帮助，还能弱化缺陷，甚至修复精神崩溃的奴隶。");
	r.push("优秀的侍从是", link("submissive", "Submissives"), "或没有", App.UI.DOM.combineNodes(link("fetishes"), ","), App.UI.DOM.toSentence(goodAttendant));
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Matron", function() { // TODO: will still need more updating
	const t = new DocumentFragment();
	const r = [];
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const goodMatron = [link("caring"), link("funny"), link("intelligent", "Intelligence"), "之前已经生产过。"];

	r.push("一个", App.UI.DOM.makeElement("span", "女管事", ["bold"]), "一旦……便可选择", link("Nursery"), "设施已建成。");
	r.push("女舍监负责监督育婴院的日常活动，并能缓和其手下保姆的缺陷。一位好的女舍监是：", App.UI.DOM.toSentence(goodMatron));
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Bodyguard", function() {
	const t = new DocumentFragment();
	let r = [];
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const reduceDeadliness = [link("大胸部", "Breasts"), link("butts"), link("健康状况差", "Health"), link("体重超标", "Weight"), link("pregnancy")];
	const bodyguardTrainees = ["她的情人或妻子（如果有的话）", link("头女孩", "女领班"), link("狱长", "Wardeness"), link("你的妾室。", "Concubine")];

	App.UI.DOM.appendNewElement("div", t, "奴隶保镖最好被理解为不是对奴隶主本人的保护，而是其驯奴技艺的展示。", ["note"]);

	r.push("通过赋予奴隶能够轻易杀死主人的手段与位置，主人实际上是在展示对她的绝对信任——甚至到了让她随时可以取自己性命的地步。而一名武装奴隶时时刻刻都贴身守护在奴隶主身边的事实，也恰恰证明了这位奴隶主至少成功地驯养出了一名在忠诚与服从上从未动摇、永远唯命是从的奴隶。");
	r.push(link("devotion.", "从叛逆到忠诚", "hotpink"));
	r.push("毕竟，如果她稍有动摇，奴隶主很可能就死定了。");
	App.Events.addNode(t, r, "p", "note");

	App.UI.DOM.appendNewElement("p", t, "对任何真正的安全专业人士来说，看到奴隶保镖的那一刻，就能立刻察觉他们不过是用来装饰的摆设。毕竟，他们身上根本没有现代传感器、精良盔甲或真正的武器；如果真给他们配备了这些装备，那厚重的装甲和庞大的体积甚至会让人难以分辨他们是男是女——现代战斗装备的重量和外形会彻底模糊他们的性别特征。然而，现实却恰恰相反，他们通常只穿着稀薄的衣物，甚至完全赤裸着身子，身上挂着那些只为了视觉效果而设计的武器，仿佛在嘲弄真正的战斗力。", ["note"]);

	App.Encyclopedia.addArticleSource(t, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "保镖", ["bold"]));
	r.push("购买军械库升级后可选择。职责包括在暴力事件中保护玩家角色；优秀的保镖会产生一些");
	r.push(link("reputation", "生态穹顶与声望", "green"));
	r.push("也同样，取决于它们的致命程度。", "紧致但不过度", link("muscles", "Musculature"));
	r.push(link("战斗技巧", "战斗技巧"), "and", link("height"));
	r.push("有助于致命性。");
	r.push(App.UI.DOM.toSentence(reduceDeadliness), "都会削弱杀伤力。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("Skilled", App.UI.DOM.makeElement("span", "聪明", ["cyan"]), "and", link("devoted", "从叛逆到忠诚", "hotpink"));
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

	r.push("一个", App.UI.DOM.makeElement("span", "侍妾", ["bold"]));
	r.push("一旦……便可选择", link("Master Suite"), "设施已建成。");
	r.push("妾室与公职人员一样，能从高美貌和性技巧中受益；");
	r.push("它们也应该极其", link("devoted.", "从叛逆到忠诚", "hotpink"));
	r.push("妾室不会对...中的其他奴隶施加任何加成", link("主套房"), "rather,");
	r.push("他们是游戏中最有效率的产出", link("reputation", "生态穹顶与声望", "green"), "themselves.");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("DJ", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	let r = [];

	r.push(`我的名字是丹妮·迪姆，今天我来谈谈自由城市中最漂亮的女孩。没错，DJ们！当一个奴隶婊子说，“亲爱的，我不是那种女孩”，她在撒谎。她是个奴隶，她就是那种女孩！所以，随你的便吧。`);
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
	r.push("一旦……便可选择", link("Club"), "设施已建成。");
	r.push("DJ 会施加倍率至", link("reputation", "生态穹顶与声望", "green"), "在俱乐部服务所得的收益。");
	r.push("娱乐技能，紧实但不夸张", link("muscles", "Musculature"), App.UI.DOM.makeElement("span", "智力", ["cyan"]), "再加上一张漂亮脸蛋，就能成为优秀的DJ。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("如果一位DJ没有足够的妓女来填满她全部的时间，她会花时间自己与市民发生关系。这与", link("公共服务"), "离开俱乐部：她会受益于任何", link("Advertising"), "or", link("Variety"), "有加成可用，甚至还能受益于她自己的领导技能。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Farmer", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	let r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "农夫", ["bold"]), "一旦……便可选择", link("Farmyard"), "设施已建成。");
	r.push("拥有适用的", link("职业经验", "职业经验"), "和强大的", link("muscles", "Musculature"), "让农夫能够照料不同的作物和牲畜。");
	App.Events.addNode(t, r, "div");

	App.Events.addNode(t, ["这个描述需要扩充。"], "div", "note");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("女领班", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "从叛逆到忠诚", colour);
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

	App.Encyclopedia.addArticleSource(t, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "女领班", ["bold"]));
	r.push("可从你的……中选择", devotion("devoted"), "奴隶立即可用。");
	r.push("职责繁多，但主要涉及训练奴隶。");
	r.push("他们通常训练自己认为合适的女孩，但可以在用于选择女孩的同一菜单中给予一些指示。");
	r.push("给予你的", link("女主人一套", "Head Girl Suite"), "而一名私人奴隶能让她每周额外训练一名奴隶，这是极其强大的能力。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push(devotion(), App.UI.DOM.makeElement("span", "智力", ["cyan"]), "以及超过 30 岁的年龄，都有助于女主管们表现出色。");
	r.push("如果首席女孩们对生态建筑的……感到舒适，她们会表现得更好", link("通用语言"), ".");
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
	r.push("在自由城市中，性交易是增长最快、最血腥的市场之一。自第一个自由城市建立以来，经济学家们便自信地预测，这些新政治实体的近乎无政府状态，不仅加速了始于二十世纪末的财富集中，也让剥削与暴力达到了前所未有的高度。因此，城市中大多数自由公民虽然表面上享有自由，实际上却毫无奴隶，而大多数奴隶则被极少数极其富有的人所掌控，这些人的财富足以买下整个城市。对于从事该行业的人来说，拥有大量奴隶妓女的大型马厩已成常态，这些妓女被锁链束缚、被鞭子抽打、被各种方式羞辱和虐待，只为满足富人们的欲望。她们的血、汗、泪水和体液，成为这个市场中最珍贵的商品之一。");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("管理这么多妓女是一门科学，也是一门艺术。自然，不难找到那些在性交易中经验丰富、身体被反复摧残、灵魂早已麻木的奴隶。让奴隶去管理其他奴隶，这在人类有记载的奴隶制历史中一直存在；曾经适用于田间或采石场中监工的所有手段——鞭打、羞辱、折磨、恐吓——如今都适用于妓院里的奴隶老鸨。她们在这一行的经验越丰富，越能熟练地操控、羞辱、虐待、支配那些被剥削的肉体，让她们在肮脏的床榻上呻吟、流血、高潮、崩溃。");
	App.Events.addNode(t, r, "p", "note");

	App.Encyclopedia.addArticleSource(t, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "老鸨", ["bold"]), "一旦……便可选择", link("Brothel"), "设施已建成。");
	r.push("夫人们对……施加倍率", link("income", "Money", "yellowgreen"), "从妓院。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("卖淫技能，年龄超过35岁", App.UI.DOM.makeElement("span", "智力", ["cyan"]), "作为你的妻子和一个功能正常的阴茎来帮助一位夫人。");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("如果一位Madam管理的妓女数量不足以填满她的时间，她会尽可能多地出售自己。");
	r.push("这与……完全相同", link("whoring"), "离开妓院：她会受益于任何", link("Advertising"), "or", link("Variety"), "有加成可用，甚至还能受益于她自己的管理技能。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Milkmaid", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "从叛逆到忠诚", colour);
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	let r = [];

	r.push("大多数奴隶主都是出于爱好才进入乳制品行业的。为什么不呢？这很有趣、美味，而且性感。但迟早，几乎所有从几个低产量挤奶奴隶开始的人，都会听到大规模生产的召唤。毕竟，如果让一个奴隶被当作挤奶机使用时被按在地上，那种被压在身下、四肢被锁链束缚、乳房被夹具紧紧固定、乳头被不断刺激的快感是热的；那么让一整排呻吟的挤奶奴隶跪在你面前，被你随意鞭打、辱骂、虐待，乳汁在你脚下流淌、呻吟声此起彼伏、乳头被你撕扯、乳房被你揉捏、身体被你踩踏，那种任你摆布的快感就更热了。");
	App.Events.addNode(t, r, "div");

	r = [];
	r.push("不幸的是，随着牛群的增长，日常的饲养工作从一种乐趣变成了苦差事。帮助一个疲惫的、乳房巨大的奴隶奶牛从长时间的挤奶中站起来，一天一次是有趣的，但到第十次时，这变得令人烦恼和筋疲力尽。该怎么办呢？");
	App.Events.addParagraph(t, r);

	r = [];
	r.push("训练一个挤奶女工！任何听话的奴隶都可以，但越强壮越好。正如你可能已经知道的，尽管奴隶饲养涉及人类，但这并不意味着它不辛苦，就像传统的牲畜饲养一样！传统上挤奶女工的形象可能显得可爱和天真，但我们想要的是一个健康结实的母牛，能够从早到晚地搬运、打扫和擦洗。如果你想节省开支，甚至可以使用那些因年龄或外貌太差而无法胜任其他更具性吸引力工作的奴隶。毕竟，当到了一天第三次挤奶时，奶牛并不在意抚摸它们乳房的手是否漂亮，甚至在那些粗糙、布满老茧和血痕的手掌下，它们的奶水反而更加丰盈。");
	App.Events.addParagraph(t, r);

	App.Encyclopedia.addArticleSource(t, "自由城市畜牧周报，2032年2月16日", "Banaszewski, Valerie P.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "挤奶女工", ["bold"]), "一旦……便可选择", link("Dairy"), "设施已建成。");
	r.push("拥有适用的", link("职业经验", "职业经验"), "和强大的", link("muscles", "Musculature"), "允许挤奶女仆帮助奶牛保持健康。");
	r.push("如果挤奶女工幽默或体贴，她可以改善牛的", trust("trusting"), "休息点；如果她有口交技巧，她可以提升他们的", devotion(), "休息点。");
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

	r.push("一个", App.UI.DOM.makeElement("span", "护士", ["bold"]), "一旦……便可选择", link("Clinic"), "设施已建成。");
	r.push("护士增加", link("health"), "在诊所中获得，并在预防和治疗……方面发挥重要作用", "奴隶中的疾病。");
	r.push("优秀的护士是", link("nymphomaniacs", "Nymphomania"), ", highly", App.UI.DOM.makeElement("span", "聪明，", ["cyan"]), "体格健美，而且非常美丽。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Recruiter", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "从叛逆到忠诚", colour);
	const rep = (text = "reputation") => link(text, "生态穹顶与声望", "green");
	const t = new DocumentFragment();
	let r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "招募员", ["bold"]), "可从你的……中选择", devotion("devoted"), "奴隶立即可用。");
	r.push(App.UI.DOM.makeElement("span", "智力", ["cyan"]), "娱乐技能和奢华的生活标准有助于招募者说服易受影响的人自愿接受奴役。");
	r.push("每个可招募的目标群体也对合适的招募者更有好感。");
	App.Events.addNode(t, r, "div");
	App.Events.addNode(t, ["绝望的妓女：性方面的老兵。"], "div", ["indent"]);
	App.Events.addNode(t, ["准妈妈：明显怀孕。"], "div", ["indent"]);
	App.Events.addNode(t, ["年轻移民：", link("healthy"), "并且漂亮。"], "div", ["indent"]);
	App.Events.addNode(t, ["放荡的伪娘：阳具尚可用的。"], "div", ["indent"]);
	App.Events.addNode(t, ["改派候选人：容貌姣好但无功能性女性生殖器官。"], "div", ["indent"]);
	App.Events.addNode(t, [], "p");

	r = [];
	r.push("一旦你的家庭奴隶数量达到相当规模，你可以指示招聘者去做宣传而不是收购，从而提升");
	r.push(rep());
	r.push("并且可能晋升");
	r.push(link("未来社会", "Future Societies"));
	r.push(". 激活此能力不会影响任何其他获取新奴隶的方式。（请注意，“设施与领导层”包括招募者本人以及一个女头目栏位，这两个职位都不需要设施。）");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Schoolteacher", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const t = new DocumentFragment();
	const r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "学校教师", ["bold"]), "一旦……便可选择", link("Schoolroom"), "设施已建成。");
	r.push("教师会提高教室里学生的学习速度。");
	r.push("优秀的学校教师看起来超过35岁，美丽，", App.UI.DOM.makeElement("span", "聪明", ["cyan"]), "并且受过教育。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Stewardess", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "从叛逆到忠诚", colour);
	const trust = (text = "trust") => link(text, "Trust", "mediumaquamarine");
	const t = new DocumentFragment();
	let r = [];

	r.push("在有记载的历史中，凡是有成熟奴隶社会的地方，就有主人安排在同伴之上的奴隶监工。自然，这些人同时也一直是最");
	r.push(trust("trusted"));
	r.push("他们对主人唯命是从，在奴隶同胞中也是最令人憎恶的存在。他们或许最热衷于维持奴隶制度，因为废除奴隶制时，主人只需担心财产损失；而那些残酷的奴隶监工，恐怕会遭遇更悲惨的命运。");
	App.Events.addNode(t, r, "p", "note");

	r = [];
	r.push("女管家是旧式监工在现代家庭中的体现。许多富有的奴隶主会在自己的庄园周围养着一大群价值较低的奴隶，用作劳动力、奴隶训练的原材料以及消遣虐待的目标。成功监管这群往往固执如骡的奴隶需要高度的");
	r.push(devotion());
	r.push("当然，还要服从主人的意志。能承受必要长时间工作的健康体魄也有帮助。一些奴隶主还发现，功能正常的阴茎能让女管家在她的服侍中加入有用的性虐待元素。");
	App.Events.addNode(t, r, "p", "note");

	App.Encyclopedia.addArticleSource(t, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	r = [];
	r.push("一个", App.UI.DOM.makeElement("span", "女管家", ["bold"]), "一旦……便可选择", link("Servants' Quarters"), "设施已建成。");
	r.push("女管家会提高在仆人宿舍工作的仆人的维护费减免效果。年龄超过35岁、拥有良好");
	r.push(link("health"), ",");
	r.push(App.UI.DOM.makeElement("span", "智力", ["cyan"]), "and");
	r.push(link("nymphomania"), "or");
	r.push(link("dominance", "Doms"));
	r.push("能成为一位优秀的管家。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addArticle("Wardeness", function() {
	const link = (text, article, className) => App.Encyclopedia.link(text, article, className);
	const devotion = (text = "devotion", colour = "hotpink") => link(text, "从叛逆到忠诚", colour);
	const t = new DocumentFragment();
	const r = [];

	r.push("一个", App.UI.DOM.makeElement("span", "女看守", ["bold"]), "一旦……便可选择");
	r.push(link("Cellblock"));
	r.push("设施已建成。女看守能提高牢房区中奴隶被驯服的速度。非常高");
	r.push(devotion(), ",", link("nymphomania"), "or");
	r.push(link("sadism", "Sadists"), ", strong");
	r.push(link("muscles", "Musculature"), ", applicable");
	r.push(link("职业经验"), "，以及坚实的阴茎，造就了一位强大的狱长。");
	App.Events.addNode(t, r, "div");

	return t;
}, "slaveLeaders");

App.Encyclopedia.addCategory("slaveLeaders", function() {
	const r = [];
	r.push(App.Encyclopedia.link("领导职位"));
	r.push(App.Encyclopedia.link("职业经验"));
	r.push(App.Encyclopedia.link("Attendant"));
	r.push(App.Encyclopedia.link("Matron"));
	r.push(App.Encyclopedia.link("Bodyguard"));
	r.push(App.Encyclopedia.link("Concubine"));
	r.push(App.Encyclopedia.link("DJ"));
	r.push(App.Encyclopedia.link("Farmer"));
	r.push(App.Encyclopedia.link("女领班"));
	r.push(App.Encyclopedia.link("Madam"));
	r.push(App.Encyclopedia.link("Milkmaid"));
	r.push(App.Encyclopedia.link("Nurse"));
	r.push(App.Encyclopedia.link("Recruiter"));
	r.push(App.Encyclopedia.link("Schoolteacher"));
	r.push(App.Encyclopedia.link("Stewardess"));
	r.push(App.Encyclopedia.link("Wardeness"));
	return App.UI.DOM.generateLinksStrip(r);
});
