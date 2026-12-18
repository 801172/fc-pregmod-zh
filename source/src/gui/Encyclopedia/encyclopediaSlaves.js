// cSpell:ignore Kombinezon-B, unvoidable

App.Encyclopedia.addArticle("Slaves", function() {
	const f = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", f, "预留给背景文本的后续空间", ["note"]);
	App.UI.DOM.appendNewElement("p", f, "在下方选择更具体的条目：");
	return f;
}, "slaves");


App.Encyclopedia.addArticle("Demand for Sex", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["自由城市天然促成健康的性产业，提供利润丰厚的商机。但你并非唯一能提供性服务的人，你可能会发现自己要争夺城邦内庞大但终究有限的性需求。巧妙的操纵可以同时影响需求和供给，提升你城邦的吸引力并充实你的金库。"]);

	App.Events.addParagraph(f, ["这一需求直接来自弧城的居民以及来访的游客和商人。扩大你的弧城是增加性需求最直接的方式。底层阶级很容易吸引大量人群，但他们的个人消费能力有限，优秀的妓女浪费在他们身上很可惜。另一方面，最富有的市民消费能力更强，但也需要符合他们标准的妓女。你可能需要根据你的政策、未来社会和租金选择来做出相应的选择。"]);

	App.Events.addParagraph(f, ["从供应方来说，你必须应对试图吞并性市场大块份额的竞争对手。你可以选择与他们大致公平地竞争，让自由市场自行解决，但你也可以尝试引导其他供应商为你服务。你可以通过补贴性服务，使外部供应商更愿意在你的弧形城市内提供服务，或者利用你的影响力和地位，通过制定繁琐的规则和规定来压制他们，从而劝阻他们。"]);

	App.Events.addParagraph(f, ["被分配为妓女的奴隶可以满足任何不同阶层的市民，只要她们足够有吸引力和技能。被分配为服务公众的奴隶适合满足你市民阶层的下层和游乐场，通常只服务于你摩天大楼的最底层。"]);


	return f;
}, "slaves");


App.Encyclopedia.addArticle("Living Conditions", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["奴隶可以被分配不同的生活条件，这会影响他们的精神状态和幸福感。某些设施可能会覆盖手动设置的生活条件。"]);

	const dl = document.createElement("dl");
	App.Events.addNode(dl, ["<dt>备用</dt><dd>最便宜且是默认选项，但可能引发一些问题。</dd>"], );
	App.Events.addNode(dl, ["<dt>正常</dt><dd>更昂贵，但不提供任何效果。</dd>"], );
	App.Events.addNode(dl, ["<dt>奢华</dt><dd>顾名思义，它是最昂贵的，但可能提供奉献与信任加成。招募者会从中受益。</dd>"], );
	f.append(dl);

	return f;
}, "slaves");


App.Encyclopedia.addArticle("Enslaving People", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["随着你的经济实力和社会影响力增长，奴役他人的机会可能会出现。当这些机会出现时，我当然会尽力让它们引起你的注意。"]);

	let r = [];
	r.push("尽管奉行极端的无政府自由意志主义，自由城市在蓄奴方面仍遵循一些有限的法律规定。");
	if (V.minimumSlaveAge) {
		r.push(`最明显的一点是，在任何情况下，未满${V.minimumSlaveAge}岁的人都不能成为性奴隶。`);
	}
	r.push("最普遍接受的奴役他人的方式，是让他们陷入欠你一大笔的处境");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("他们付不起。然后你可以要求付款，并在他们无法支付时强迫他们卖身给你。");
	if (V.minimumSlaveAge) {
		r.push("(This is also how");
		r.push(App.Encyclopedia.link("slave schools", "Slave Schools", ""));
		r.push("绕过对未成年性奴隶的禁令；未成年人可以就食物和住所等“必需品”签订不可撤销的合同，从而背上债务。等他们成年后，这些债务就可以用来奴役他们。）");
	}
	r.push("当然，这意味着如果有人欠了别人钱，你可以从债权人手中买下这笔债务，然后奴役债务人。");
	r.push("即使你处于有权奴役某人的情形，成为性奴隶所需的手续和生物特征扫描也并非");
	r.push(App.Encyclopedia.link("cheap.", "Money", "cash"));
	r.push("你必须支付");
	r.push(App.UI.DOM.cashFormat(sexSlaveContractCost()));
	r.push("将某人奴役为性奴隶。");
	r.push("法律对……的限制较为宽松");
	r.push(App.Encyclopedia.link("menial slaves;", "Menial Slaves", ""));
	r.push("indeed, in many");
	r.push(App.Encyclopedia.link("自由城邦诞生于旧世界城市的崩溃之中，", "Urban Terrain", ""));
	r.push("even the most");
	r.push(App.Encyclopedia.link("disreputable", "Arcologies and Reputation", ""));
	r.push("买家可以下单订购一名身体健康、无重大行为问题的苦力奴隶，并在一周内收到货，全部只需");
	r.push(App.UI.DOM.cashFormat(menialSlaveCostInTheory(-30000, 30000)));
	r.push("。生态建筑的所有者常常在任意一周内奴役几个人充当杂役奴隶，纯粹因为总有人付不起账单。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("From Rebellious to Devoted", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("几乎所有事情都会影响奴隶服从的意愿。服从度的增加<span class='devotion inc'>以亮粉色显示，</span>而减少<span class='devotion dec'>以兰花色显示。</span>与此同时，增加");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("（且恐惧减少）<span class='trust inc'>呈海蓝宝石色，</span>而减少于");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("（并愈发恐惧）<span class='trust dec'>呈金色。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("High");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("会自然退化；至少需要一些外部推动才能维持奴性");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("在头脑清醒的情况下。奴隶的");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("升高，这种自然衰减率就会越高。一般来说，这不必担心。只要你能对待你的");
	r.push(App.Encyclopedia.link("devoted", "Devotion", "devotion accept"));
	r.push("奴隶过得体面，他们就会留下");
	r.push(App.Encyclopedia.link("devoted", "Devotion", "devotion accept"));
	r.push("对你。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("Slaves with");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("and");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("彼此不一致的（例如，一个既害怕主人又爱主人的奴隶）会看到两种特征都向中间移动。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("终于,");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("and");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("两者都有最小值和最大值。然而，提高奴隶的");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("or");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("超过最大值并非毫无意义。如果任一");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("or");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "devotion accept"));
	r.push("超过上限，而另一项属性仍低于上限时，超出的部分将溢出到那项属性，并以降低的效率提升它。如果两项属性都已达到完美，玩家反而会获得少量");
	r.push(App.Encyclopedia.link("reputation", "Arcologies and Reputation", "reputation inc"));
	r.push("来自奴隶完美精神调教的加成。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Health", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["Slaves' <span class='encyclopedia topic'>health</span> is extremely important for the performance of your slaves and there are many ins and outs interacting with a slave's health. While slaves have an overarching health value it is good to be aware of the individual components; <span class='encyclopedia topic'>condition, short term damage</span> and <span class='encyclopedia topic'>long term damage.</span> A slave's <span class='encyclopedia topic'>tiredness</span> and <span class='encyclopedia topic'>illness</span> are also related and interact with <span class='encyclopedia topic'>health.</span>"]);

	App.UI.DOM.appendNewElement("h3", f, "Condition");
	r = [];
	r.push("这是健康与福祉的总体指标；表明奴隶身体感觉如何。状况差通常会降低奴隶的工作效率，而状况极佳的奴隶会表现得更好。这");
	r.push(App.Encyclopedia.link("休息", "休息"));
	r.push("or");
	r.push(App.Encyclopedia.link("Spa", "Spa"));
	r.push("工作安排会提升状况；治疗药物会提升状况，而预防药物可以阻止与工作安排相关的健康损失。治疗药物与休息同时进行时会产生协同作用，并额外提升状况。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "Short Term Damage");
	App.Events.addParagraph(f, ["每当奴隶受到伤害，无论是其工作任务、某个事件还是手术，都会造成短期损伤。短期损伤往往在一周内累积，并在周末减少。这一过程也会降低奴隶的身体状况，但使用治疗药物或预防药物可以减轻对状况的影响。少量短期损伤对奴隶的整体健康相对无害，会很快痊愈，但大量损伤则很危险。"]);

	App.UI.DOM.appendNewElement("h3", f, "Long Term Damage");
	App.Events.addParagraph(f, ["长期损伤会留在奴隶身上，因此是需要留意并尽量避免的事情。虽然随着奴隶开始衰老，一些长期损伤会被动累积，但最可能的长期损伤来源，是奴隶遭受大量虐待却没有足够时间恢复，或经历过侵入性特别强的手术。治疗药物和预防药物有助于避免长期损伤，但短期损伤过多最终会溢出并变成长期损伤。所以即使奴隶完全健康，你也可能想错开手术强化项目，并留出恢复时间。"]);

	App.UI.DOM.appendNewElement("h3", f, "Tiredness");
	r = [];
	r.push("拼命干活最终会让你的奴隶感到疲惫，这是再自然不过的事。一旦疲惫，她们就无法再发挥出最佳水平，因此这或许是应当避免的；不过，疲惫的奴隶更易驯服，也更无力反抗主人。奴隶的状态可以是安然无恙、疲惫、疲倦或筋疲力尽。过度疲惫会对奴隶的健康状况产生负面影响。要让她们避免筋疲力尽，可以将其从繁重的工作安排中撤下，设定更宽松的休息规矩，让她们休假，最好是在");
	r.push(App.Encyclopedia.link("Spa", "Spa"));
	r.push("并为他们提供舒适的生活条件。水疗中心特别有用，因为作为一项任务，它不仅能非常有效地减轻疲劳，还可以作为放松奖励，或在较低程度上作为情境奖励。确保你的水疗中心有足够空间容纳值得此类奖励的奴隶。一个好的服务员也会有所帮助。值得记住的是，并非所有任务都令人疲劳，也并非所有奴隶都善于管理时间。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "Illness");
	r = [];
	r.push("不管我们喜不喜欢，奴隶有时会生病。大多数时候，疾病不过是些小麻烦，到周末就会痊愈，但偶尔奴隶可能会染上某种最好借助……的帮助来处理的东西。");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Clinic"), "."));
	r.push("让奴隶保持良好状态对防止出现太多问题大有帮助，但要注意的一件事是，化学致癌物积累尤其危险，可能使疾病变得相当严重。小病可能无害，但一旦奴隶病重，他们的状况会迅速恶化。");
	App.Events.addParagraph(f, r);
	r = [];
	r.push("患有严重疾病的奴隶若留在正常工作场所，也会把疾病传染给接触到的其他奴隶；将他们隔离在诊所可以防止这种情况。");
	r.push(App.Encyclopedia.link("Preventatives", "Drugs and Their Effects"));
	r.push("是限制疾病传入和传播到你的生态建筑中的另一种有效方式；因为其中的奴隶");
	r.push(App.Encyclopedia.link("assignments", "Slave Assignments"));
	r.push("与外界接触（如妓女和公开的妓女）的奴隶更容易感染新疾病，为这些奴隶提供预防性药物可以提高你的长期利润。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Devotion", function() {
	// TODO: link to from other parts of the encyclopedia
	const f = new DocumentFragment();

	let r = [];
	r.push("<span class='encyclopedia topic'>忠诚度</span>是衡量奴隶对玩家角色喜爱程度的指标，其次也衡量她对自己生活处境的接受程度。（低忠诚度也被称为憎恨。）与");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("它是衡量奴隶精神状态的主要指标。一个高度<span class='devotion accept'>忠诚</span>的奴隶将始终服从，并在任务中尽最大努力。当忠诚度较低时，服从则取决于信任：如果信任度高，奴隶通常会抵抗并表现不佳；但如果信任度足够低，奴隶则会出于恐惧而服从。游戏中的几乎所有东西都可能以某种方式影响忠诚度：<span class='devotion dec'>兰花色文本</span>表示忠诚度的下降，而<span class='devotion inc'>热粉色</span>文本表示忠诚度的提升。忠诚度达到最大或最小值时，其状态会相对稳定：轻微虐待一个完全<span class='devotion accept'>忠诚</span>的奴隶不会损害忠诚度，而对一个憎恨的奴隶施以微小的善意也不会影响忠诚度。如果一个奴隶非常");
	r.push(App.Encyclopedia.link("trusting", "Trust", "trust careful"));
	r.push("极高的奉献度会每周提升信任（极低的奉献度则相反），而任何使奉献度超过其最大值的增长都会溢出到信任。然而，如果奴隶非常害怕，高奉献度不会影响信任。如果信任和奉献度都达到最大值，奴隶的性欲会增强。如果她已经是女色情狂，");
	r.push(App.Encyclopedia.link("reputation", "Arcologies and Reputation", "reputation inc"));
	r.push("is increased instead.");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Trust", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("<span class='encyclopedia topic'>信任</span>是衡量奴隶对玩家角色期望的指标，其次也衡量她对自己能否表现良好的信心。（低信任也被称为恐惧。）连同");
	r.push(App.Encyclopedia.link("devotion,", "From Rebellious to Devoted", "devotion accept"));
	r.push("这是衡量奴隶精神状态的主要指标。高度信任的奴隶通常维持成本更高，但在领导岗位上表现更好，也更有价值。不打算用于特殊任务或转售的奴隶通常可以保持恐惧状态。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("如果奴隶未得到充分，这可能会变成负面。");
	r.push(App.Encyclopedia.link("devoted:", "From Rebellious to Devoted", "devotion accept"));
	r.push("在这种情况下，她不会服从，因为她既不喜欢也不害怕玩家角色。许多游戏机制能以某种方式影响信任：<span class='trust inc'>水蓝色文本</span>文本表示信任增加，而<span class='trust dec'>金色</span>表示信任减少。最大化或最小化的信任有一定粘性：轻度虐待完全信任的奴隶不会损害信任，而轻微的信心提升不会影响极度恐惧的奴隶。极高的信任每周会提升奉献，任何使其超过最大值的信任增益都会溢出到奉献。如果两者都最大化，奴隶的性欲会增加。如果她已经是花痴，则改为提升声望。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Drugs and Their Effects", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["多种新药正在自由城市这片监管荒漠中出现。许多未经测试，大多数药效极强，而且没有一种经过长期测试。长期使用这些药物的任何组合，都可能造成某些轻微但仍令人担忧的累积健康影响。停止使用可能只能部分逆转这些影响。"]);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>治疗剂，</span>由强效药物调配而成，能促进愈合、延缓自然基因衰退、改善新陈代谢，并提供许多其他临床益处。它们能可靠且安全地改善健康。唯一阻碍它们在所有情况下推广的，是其极高的成本和未知的长期影响。"]);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>预防剂，</span>一种类似治疗剂的药物混合物，会在体内积累，只在身体受到应激时才会激活。它们通常可以预防疾病或损伤。它们不像完整的治疗疗程那么昂贵，但只能帮助防止健康损失，而不能促进健康增加。需要注意的是，它们无法影响侵入性手术等重大创伤。"]);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>增强注射，</span>是对20世纪遗留类固醇的改良。这类注射通常包含一种类似抽脂的环节，即将患者自身组织的浆液混入注射液中，以促进注射部位的组织生长。除整形手术外，这些药物增大身体美容部位尺寸的速度快于任何其他选择，但可能产生负面健康后果。"]);

	r = [];
	r.push("<span class='encyclopedia topic'>精神抑制剂，</span>由传统精神健康疗法组成的鸡尾酒式药剂，以极高剂量施用，旨在降低患者独立思考的能力。最常见的效应包括服从性增强、降低");
	r.push(App.Encyclopedia.link("rebelliousness,", "From Rebellious to Devoted", "defiant bold"));
	r.push("以及不可逆的心智损伤。");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>催情剂，</span>强效、易成瘾的性增强剂，会造成与传统性欲亢进相似的身心状态。这些药物基于女性激素，可能产生类似女性激素替代治疗的长期影响。它们在生理和心理上都有强烈成瘾性，通常建议奴隶主要么只让奴隶短期使用催情剂，要么永久使用。催情剂成瘾通常只能通过支持奴隶度过戒断期来克服，戒断期长度与其用药时间相当。"]);
	r = [];
	r.push("春药也可以以极端剂量施用。这在医学上是危险的，但有时会被无良的奴隶主采用。被这样下药的奴隶无论情绪如何，都会感到极度的性需求；例如，");
	r.push(App.Encyclopedia.link("rebellious,", "From Rebellious to Devoted", "defiant bold"));
	r.push("服用极端剂量催情药的处女奴隶通常会享受出售初夜的过程。");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>抑欲剂</span>在很多方面与催情剂相反，因为它们会限制奴隶的性欲。不过，它们的作用方式通常更缓慢、更温和，对身体的化学平衡损害也更小。它们仍然允许健康的食欲。"]);

	App.Encyclopedia.addArticleSource(f, "Pharmaceutical Review '32", "Dodgson, Jane Elizabeth");

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Gender", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["自由之城中的奴隶制已经开始影响人们对性别的看法，这对历史系学生来说本不应感到意外。"]);

	App.Events.addParagraph(f, ["最后一个像自由城市这样奴隶制盛行且普遍的伟大西方文明是罗马。罗马关于性礼仪和性取向的风俗不可避免地会在自由城市中自然重现，尽管会带有一些现代变体。"]);

	r = [];
	r.push("自由城的创立者绝大多数是男性；少数非男性者中，许多人发现仿效男性的态度和品味很方便。");
	r.push("女性气质开始与性奴隶联系在一起。");
	if (V.seeDicks) {
		r.push(`将所有奴隶${V.seeDicks < 100 ? ", regardless of their biological situation," : ""}都当作女性对待很快变得普遍；在自由城邦的一些地方，这甚至成了法律。`);
		r.push("粗略地说，奴隶被强奸，因此是女性。");
		if (V.seeDicks === 100) {
			r.push("占据主导地位的自由之城强烈推崇对天生男性的奴隶进行社会性女性化；如今，生理女性奴隶已十分罕见。");
		}
	}
	App.Events.addParagraph(f, r);

	r = [];
	r.push("这在实践中的演绎方式几乎和奴隶主的数量一样千差万别。");
	r.push(`不过总的来说，自由城市中的趋势强烈倾向于将所有奴隶女性化${(V.seeDicks && V.seeDicks < 100) ? " regardless of sex" : ""}。`);
	r.push("Persons in");
	r.push(App.Encyclopedia.link("slave orphanages", "Slave Schools", ""));
	r.push("（他们成年后将被奴役，以清偿在此成长所欠下的债务）通常靠沉重的");
	r.push(App.Encyclopedia.link("hormonal", "Hormones (XX)"));
	r.push("剂量。如果这不再可能，");
	r.push(App.Encyclopedia.link("drugs", "Drugs and Their Effects"));
	r.push("而往往代之以手术。");

	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["自由城市常见的无知游客常常纳闷，为什么在自由城市的生态建筑里处理公共事务的人绝大多数都是女性。"]);
	// Notes for potentially revisiting the above sentence:
	// An established arcology with an unusually *low* ratio of citizens to sex slaves has about 24% slaves.
	// An established arcology with an unusually *high* ratio of citizens to sex slaves has about 19% slaves.
	// A newly constructed arcology has about 21% slaves.
	// And presumably most of those are menial slaves, not sex slaves.
	// Even if every last slave looked female, if the citizens are half-and-half, the slaves can only swing it to 60% women.
	// New York City is about 52% women. Washington, D.C., is about 53% women. So is Florence, Italy. Budapest and Warsaw are each 54% women.
	// 60% is more than 54%. On the other hand, how many tourists even notice the skewed gender ratios above?
	// On the *other* other hand, maybe the citizens aren't half-and-half. Urban areas tend to have more women, and arcologies are hyper-urban.

	App.Encyclopedia.addArticleSource(f, "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	App.Events.addParagraph(f, ["Slaves can have vaginas, dicks, or both. Slaves can work well with any of these. However, there are a few major effects. Naturally, slaves not born with a vagina cannot become pregnant. Slaves without a pussy cannot learn related sexual skills, and cannot teach them. However, slaves with dicks are better at training other slaves in many sexual skills. Finally, slaves without vaginas will often find public sexual slavery, whether for profit or not, more physically taxing."]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Nymphomania", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("The term");
	r.push(App.Encyclopedia.topic("nymphomania"));
	r.push("在《自由城市》的奴隶社会中，该词所指的现象与它传统上表示的、可临床诊断的性欲亢进症截然不同。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("The long-standing use of");
	r.push(App.Encyclopedia.topic("nympho"));
	r.push("to refer to a sexually eager female as a desirable thing has led it to be used in the Free Cities to describe the most desirable mental state for a sex slave to possess. Though what Free Cities slaveowners mean when they refer to a slave as a nymphomaniac certainly includes a strong sex drive, it also means that the slave in question defines her sexuality in terms of the wishes of others. In effect it refers to a kind of submissive 'all of the above' sexuality: 自由城的慕男狂奴隶可以前一瞬还像羞辱恋物癖者那样兴奋地享受公开性交，下一瞬又像精液恋物癖者那样急切地吞食精液。");
	App.Events.addParagraph(f, r);

	App.Encyclopedia.addArticleSource(f, "Guide to Modern Slavery, 2037 Edition", "Lawrence, W. G.");

	App.Events.addParagraph(f, ["游戏中所称的慕男狂，从游戏机制来说指的是奴隶可能拥有的最佳精神状态。"]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Indentured Servants", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("Indentured Servants"));
	r.push("are slaves who are held by temporary contract. When the time on their contract expires, they are freed. For obvious reasons, Indentured Servants' value is heavily affected by how much time remains until they are to be freed. When their emancipation arrives, Indentured Servants can react in varying ways, depending on their feelings about the player character.");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["To prevent the obvious exploitative use of Indentured Servants, using them without mercy since they are of no long term value anyway, most indentures contain limitation clauses that restrict the indenture owner from various harsh actions. The most restrictive indentures prevent almost all drugs and surgery, and many of the least pleasant jobs. On the other hand, stupidity, ignorance, or duress can lead some Indentured Servants to sign contracts with barely any protections at all."]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Menial Slaves", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("Menial slaves"));
	r.push("in general are the numerous slaves in the arcology that are not considered sex slaves, due to advanced age, unattractiveness, or other unsuitability. Their duties in the arcology vary widely from slave to slave and from arcology to arcology. Automation has done away with many traditional jobs in strictly economic terms, but some slaveowning societies prefer to have unskilled tasks done by slaves anyway for reasons of appeal or prestige. Also, the advancement of automation has been beaten back in some areas due to the obviously low practical labor costs in Free Cities with");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push("奴隶。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("Menials remain almost entirely off-screen. The game will track the arcology's population of menial slaves, and many of your decisions can affect the menial population. You can also buy, keep, and sell menial slaves yourself, from the slave markets menu. They will produce a small profit each week through their (unspecified) labors. Alternatively, a tidy profit can be made from playing the slave market for menials. There are also two subtypes of menial slave, both of which become inaccessible if");
	r.push(App.Encyclopedia.link("Paternalism"));
	r.push("被选为社会目标。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Fuckdolls"));
	r.push("are slaves immured in permanent latex suits with holes over their orifices, turning them into living sex toys. They are more valuable than menial slaves proper, mostly due to the cost of the various compliance and drug components of the suits, which make them quite expensive. The weekly profit from owning Fuckdolls can be improved though a policy unlocked by");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Degradationism"), "."));
	r.push("若有一项已升级的");
	r.push(App.Encyclopedia.link("Arcade"));
	r.push("is available.");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Standard Bioreactors"));
	r.push("are slaves who are permanently attached to the arcology for industrial use, which can vary from milking to drug testing to organ farming. They are slightly less valuable than menial slaves proper. The weekly profit from owning Bioreactors can be improved though a policy unlocked by");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Pastoralism"), "."));
	r.push("若有一项工业化的");
	r.push(App.Encyclopedia.link("Dairy"));
	r.push("is available.");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Fuckdolls", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["Basis of the Kombinezon-B bodysuit is a durable advanced material. Bodysuit protects, temperature-regulates, cleans, and restrains inhabitant. Material is of such strength that inhabitant is well protected, and of such thickness that inhabitant cannot feel any touch."]);

	App.Events.addParagraph(f, ["Bodysuit is plumbed for nutrition, drug application, and waste removal. Inhabitant's digestive tract should be reoriented to cannulae of complex ?-2 for nutrition intake at left rib cage and waste removal at front abdomen. Drug application is by direct bloodstream. Bodysuit includes monitoring systems to maintain vital signs of inhabitant."]);

	App.Events.addParagraph(f, ["For use, bodysuit possesses apertures at anus, mouth, and where appropriate, vagina. No provision for silencing is made, so surgical muting is recommended before application of bodysuit. Closure of jaws remains somewhat possible, so surgical dentition reduction is recommended before application of bodysuit. No other apertures are discernible to inhabitant. Inhabitant's only source of stimulation is penetration."]);

	App.Events.addParagraph(f, ["Revision ?-7 of bodysuit for inhabitant without limbs exists. Nutritional requirements are reduced. Drugs required for vital sign maintenance are increased."]);

	App.Encyclopedia.addArticleSource(f, "Product Manual: Kombinezon-B Fuckdoll bodysuit manual");

	App.Events.addParagraph(f, ["购买街机厅的操偶娃娃升级后，任何超出街机厅容量的心智崩溃奴隶将被转化为操偶娃娃并出售。"]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Lingua Franca", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["At the beginning of the game, the lingua franca of the arcology will be determined, either by customization or by default to the most common language of the selected continent. When slaves are generated during the game, they will be assigned a familiarity with the lingua franca based on their nationality, <span class='intelligent'>智力、</span>教育程度，以及在某些情况下的族裔。这种口音的程度可以从完全不存在（对于来自该语言起源国的奴隶来说很典型）到严重到妨碍交流，使奴隶或多或少无法说话，只能理解基本命令。后者会降低奴隶的's attractiveness. Slaves will learn the lingua franca naturally, a process that is faster for intelligent slaves. It can be sped up by allowing slaves to speak and providing basic slave education. Light accents are considered attractive, but can be eliminated using speech rules that encourage unaccented speech. A thick accent will impede a Head Girl."]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Slave Score (Attractiveness)", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("A slave's");
	r.push(App.Encyclopedia.topic("Attractiveness Score"));
	r.push("is a derived stat used to determine a slave's performance at many assignments. It also plays a major role in her price if bought or sold. It'是个粗略的衡量标准，但它's intended to serve as a rough count of how many of your arcology's citizens would be interested in paying to fuck her over the course of a week. The amount they would be willing to pay is determined by her");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Sexual Score", "Slave Score (Sexual)"), "."));
	r.push("吸引力评分几乎受奴隶的每一项身体特征、某些技能以及社会品味的影响。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Slave Score (Sexual)", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("A slave's");
	r.push(App.Encyclopedia.topic("Sexual Score"));
	r.push("是一项衍生属性，用于决定奴隶'在诸多任务中的表现。这在她被买入或卖出时的价格中也起着重要作用。它's a rough measure, but it's intended to serve as an estimate of the average price she would command as a street whore over the course of a week. The number of your arcology citizens who might be willing to pay that price is determined by her");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Attractiveness Score", "Slave Score (Attractiveness)"), "."));
	r.push("性评分受性技能和部分身体特征影响,");
	r.push(App.Encyclopedia.link("Health"));
	r.push("and");
	r.push(App.Encyclopedia.link("devotion,", "From Rebellious to Devoted", "devotion accept"));
	r.push("and societal tastes.");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addCategory("slaves", function() {
	const r = [];
	r.push(App.Encyclopedia.link("Enslaving People"));
	r.push(App.Encyclopedia.link("Living Conditions"));
	r.push(App.Encyclopedia.link("Health"));
	r.push(App.Encyclopedia.link("Devotion", "Devotion", "devotion accept"));
	r.push(App.Encyclopedia.link("Trust", "Trust", "trust careful"));
	r.push(App.Encyclopedia.link("From Rebellious to Devoted"));
	r.push(App.Encyclopedia.link("Drugs and Their Effects"));
	r.push(App.Encyclopedia.link("Gender"));
	r.push(App.Encyclopedia.link("Nymphomania"));
	r.push(App.Encyclopedia.link("Indentured Servants"));
	r.push(App.Encyclopedia.link("Menial Slaves"));
	r.push(App.Encyclopedia.link("Fuckdolls"));
	r.push(App.Encyclopedia.link("Lingua Franca"));
	r.push(App.Encyclopedia.link("Slave Score (Attractiveness)", "Slave Score (Attractiveness)"));
	r.push(App.Encyclopedia.link("Slave Score (Sexual)", "Slave Score (Sexual)"));
	r.push(App.Encyclopedia.link("Demand for Sex"));
	return App.UI.DOM.generateLinksStrip(r);
});
