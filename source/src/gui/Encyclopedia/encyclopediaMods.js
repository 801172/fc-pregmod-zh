// cSpell:ignore uncurated

App.Encyclopedia.addArticle("Mods/Pregmod", function() {
	return App.UI.DOM.makeElement("div", "本版本游戏包含若干可选模组和 Pregmod 专属功能。欲了解更多信息，请选择下方具体条目：");
}, "Mods");

App.Encyclopedia.addArticle("Loli Mode", function() {
	return App.UI.DOM.makeElement("div", "这个模组随时间推移已被并入基础游戏并扩展为一个模式，为游戏添加了各种未成年内容。这些内容完全是可选的。如需了解某些特性的更多信息，请选择一个更具体的条目：");
}, "Mods");

App.Encyclopedia.addArticle("Special Force", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("注意：特别部队是一个可选模组，因此只有在游戏开始时或选项菜单中启用后，才会在游戏中初始化。"));
	r.toNode("p");

	App.UI.DOM.appendNewElement("div", f, "自时间伊始，人就在杀人，而每一处新边疆都带来了新的死亡方式和新的死亡之地。未来又凭什么不同？朋友，别搞错了，自由城市就是未来，我们要么在其中像国王一样生活，要么死在它们的阴影下。我更喜欢前者。你也应该如此。", ["note", "blockquote"]);
	App.UI.DOM.appendNewElement("div", f, "- 上校，发给潜在新兵的标准消息", ["indent", "blockquote"]);

	r.push("一旦你的生态建筑受到外部攻击的严峻考验，从而证明无政府资本主义的反军国主义原则可能不足以保障公民的人身安全，你就会收到一个事件，让你有机会建立一支特别部队（名称可自定义），由上校担任你的下属指挥官。这支部队名义之外实质上是一支私人军队（除非你想要这个名号）。激活后，你可以在每周结束界面管理其部署。你将能就这支部队的任务和行为下达命令，而这会影响它的发展。根据其发展和命令，可以触发许多事件。");
	r.toNode("p");
	r.push("Initially the force will not be very profitable, but once it expands, it can become so. The speed at which this happens, and the degree of profitability, depends both on your orders to the force and the upgrades you purchase in the Barracks. If you had mercenaries, they will still be active for the purposes of events, corporation assistance (if present), 以及维护费用方面发挥作用，被抽象为特遣部队之外的不同特工。");
	r.toNode("p");

	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Orders to The Colonel:", ["underline"]), "一旦部队开始运作，你就能向 上校 下达命令。这些命令会影响它的收入和表现。命令如下："], "p");
	App.Events.addNode(f, [App.Encyclopedia.topic("Deployment Focus:"), "这将决定部队本周的主要任务。"], "div");
	App.Events.addNode(f, [App.Encyclopedia.topic("Recruit and Train"), "将专注于增加人力并补充随时间产生的损失。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("Secure Trade Routes"), "will increase", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "以及繁荣度，其数值随部队的发展而按比例增长。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("Slaving and Raiding"), "将直接带来现金和（偶尔）奴隶，数量和品质会随着部队的发展而提高。三者都会每周发生，但重点将决定主要结果。"], "div", ["indent"]);

	r.toNode("p");
	r.push(App.Encyclopedia.topic("Rules of Engagement:"), "这将决定部队使用武器时有多谨慎，并影响其在以下方面的变化", App.Encyclopedia.link("reputation,", "Arcologies and Reputation", "green"), "以及所见事件。除非遭到射击，否则他们会保持不开火吗？还是会对一支朝他们放冷枪的难民车队呼叫炮火打击？");
	r.toNode("div");
	App.Events.addNode(f, [App.Encyclopedia.topic("Hold Fire"), "将限制部队仅在遭到射击时才还击。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("Limited Fire"), "将允许部队主动开火（以消灭已知威胁）。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("Free Fire"), "将允许部队随时、以任何理由向任何事物或任何人开火。"], "div", ["indent"]);

	r.toNode("p");
	r.push(App.Encyclopedia.topic("Accountability:"), "这将决定部队在生态建筑外的行动需承担多大责任，并影响其在……方面的变化", App.Encyclopedia.link("reputation,", "Arcologies and Reputation", "green"), "以及所见的事件。如果他们为了一个选择的奴隶女孩而屠杀商队，你会惩罚他们吗？还是为了他们的财物而随机射杀平民？");
	r.toNode("div");
	App.Events.addNode(f, [App.Encyclopedia.topic("Strict Accountability"), "将确保部队避免犯下暴行（如果启用自由开火，则除了巨大的附带损害之外）。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("Some Accountability"), "会阻止最恶劣的行为，但会忽略较轻的行为。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("No Accountability"), "会让这支部队彻底失控。"], "div", ["indent"]);

	r.push("任由他们胡作非为，随着时间推移会改变他们的品性，使他们意识到自己可以对非公民为所欲为，从而变得越来越堕落。给他们制定规则或许能纠正这一点，但一旦学会了这种行为，要扭转它确实需要很长时间。");
	r.toNode("p");

	r.push(App.UI.DOM.appendNewElement("div", f, "Barracks:", ["underline"]));
	r.toNode("div");
	r.push("兵营是特种部队的升级与风味界面。它被视为特殊设施，奴隶不能被分配到这里。在这里你可以观察部队的滑稽行为和放松活动，这些同样会根据你的命令及其", App.Encyclopedia.link("reputation.", "Arcologies and Reputation", "green"), "你每周可以拜访一次，从上校那里领取一些额外贡品，这些是从其每周获得的战利品中特意为上校的赞助人保留的，而这份“礼物”会随着部队的发展而提高品质。");
	r.toNode("div");

	r.toNode("p");
	App.UI.DOM.appendNewElement("div", f, "Upgrades:", ["underline"]);
	r.push("可在兵营中购买升级。可购买的升级既能提高部队的效能（即多少");
	r.push(App.Encyclopedia.link("money", "Money", "yellowgreen"), "or", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"));
	r.push("它带来的）。升级侧重于改善部队的步兵装备、载具、飞机、无人机和兴奋剂。部分升级更有利于完成不同任务（载具/飞机用于奴役/突袭，", App.Encyclopedia.link("Drones", "Security Drones"), "用于保障贸易）。生态建筑升级使其他升级得以购买。兴奋剂会在考虑升级后，提高部队被指派执行突袭时的整体效能，也会影响风味文本。");
	r.toNode("div");

	r.push("探索各种选项，享受拥有一支完整私人军队的好处！");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Security Expansion", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("注意：安全扩展模组是一个可选模组。可以在游戏选项菜单中或游戏开始时自由开启和关闭。"));
	r.toNode("div");

	r.push("自由城市的世界并不宽容，不寻求支配它的人，终将不可避免地被他人支配。");
	r.push("优秀的统治者若想拥有长久而繁荣的统治，就必须掌控自己的领地。");
	r.push("你将不得不管理你的", App.UI.DOM.appendNewElement("div", f, "authority", ["darkviolet"]), "在你生态建筑的围墙之内，你将不得不保持它", App.UI.DOM.appendNewElement("div", f, "secure", ["deepskyblue"]), "and keep in check", App.UI.DOM.appendNewElement("div", f, "crime", ["orangered"]), "以及对手，你将不得不拿起武器，指挥你的部队对抗那些违抗你统治的人。");
	r.toNode("p");

	r.push("Statistics:");
	r.toNode("p");
	App.Events.addNode(f, [App.UI.DOM.appendNewElement("div", f, "Authority", ["darkviolet", "strong"]), "代表着玩家对生态建筑所拥有的权力。如果", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), "是主角被熟知的程度，", App.UI.DOM.appendNewElement("div", f, "authority", ["darkviolet"]), "是被畏惧或受尊敬的程度。", "权威会影响许多事情，但主要用途是颁布法令，法令与政策类似，可以塑造您弧形建筑的社会政治特征。比如", App.Encyclopedia.link("reputation", "Arcologies and Reputation", "green"), ",", App.UI.DOM.appendNewElement("div", f, "authority", ["darkviolet"]), `最大值为${num(20000)}。`], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.appendNewElement("div", f, "Security", ["deepskyblue", "strong"]), "表示弧ology的安全程度，市民在街头被刺杀、杀害或被抢劫的可能性，以及更广泛的问题，如危险的政治组织、恐怖组织等。它会影响许多方面，但其主要任务是应对", App.UI.DOM.appendNewElement("div", f, "crime", ["orangered"])], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.appendNewElement("div", f, "Crime", ["orangered", "strong"]), "代表着犯罪集团在生态建筑中积累的势力。它并不代表低层次的犯罪活动，后者更适合由", App.UI.DOM.appendNewElement("div", f, "security", ["deepskyblue"]), "（或者更确切地说，缺乏这方面的影响），而是犯罪组织的影响力、组织性和触角，无论是传统的黑手党家族还是高科技黑客团体。不要任其势力横行，否则你的国库会越来越空。两者", App.UI.DOM.appendNewElement("div", f, "security", ["deepskyblue"]), "and", App.UI.DOM.appendNewElement("div", f, "crime", ["orangered"]), "以 0-100% 的刻度显示。"], "div", ["indent"]);

	r.push("The battles:");
	r.toNode("p");
	App.Events.addNode(f, ["生态建筑是坚固的结构，若无充分准备或压倒性兵力，很难攻下。", App.Encyclopedia.link("Security drones"), "能轻松应对小规模入侵，而几支部署得当的雇佣兵小队可以处理其余部分。", "然而，为了让自由之城存续下去，他们需要许多东西，其中不少都价格不菲。如果你想让你的生态建筑在时代的浪潮中屹立不倒，你最好武装好你的士兵，并守卫好那些连接你的生态建筑与外部世界的重要生命线。", "有关战斗机制的详细说明，请参阅相关页面。"], "div", ["indent"]);

	r.push("Buildings:");
	r.toNode("p");
	App.Events.addNode(f, [App.Encyclopedia.topic("The Barracks"), "是整备和组织部队、以应对逼近巨型城市领土的威胁的地方。", "如果旧世界的将军是一个附庸国，可以派遣人类单位来进一步改善关系。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("The Security HQ"), "是你的安保部门管理……的地方", App.UI.DOM.appendNewElement("div", f, "security", ["deepskyblue"]), "of the arcology."], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("The Propaganda Hub"), "这里将是你的宣传部门扩展并深化你的", App.UI.DOM.appendNewElement("div", f, "authority", ["darkviolet"]), "over the arcology."], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("The Transport Hub"), "是进行贸易的地方。主要用于抵消繁荣度损失事件。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("The Riot Control Center"), "不言自明，能帮助你管理反抗。"], "div", ["indent"]);

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Battles", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("启用安全扩展模组后，每周都有小概率会有攻击部队逼近生态建筑。他们的动机可能各不相同，但意图很明确：直击您的痛处。");
	r.push("你的生态建筑只有在……时才会开始成为入侵的目标", App.Encyclopedia.link("security drones", "Security Drones"), "升级已安装。");
	r.toNode("div");

	r.push("Unit types:");
	r.toNode("div", ["strong"]);

	r.push(App.Encyclopedia.topic("Slave units"), "可从你的杂役奴隶储备中招募。他们廉价、易于补充，足以守住阵线。");
	r.push("在三者之中，它们的基础属性最低，但它们的优势在于从一开始就可用，维护费用最低，而且只要有足够的现金，随时都可以补充。");
	r.toNode("p");

	r.push(App.Encyclopedia.topic("Militia units"), "只有在通过特别法令后才能招募。一旦宣布组建民兵，招募法令就会开放，新兵会自行前往兵营，等待被分配到部队。");
	r.push("民兵单位比奴隶单位稍强，但其人力受已颁布的法律和公民人口限制。");
	r.toNode("p");

	r.push(App.Encyclopedia.topic("Mercenary Units"));
	r.addToLast(":");
	r.push("在生态建筑中常驻一个排是极好的防御手段，但如果你需要在自己的领地之外动用武力，就得雇佣更多人。");
	r.push("雇佣兵单位拥有最高的基础属性（几乎在所有类别中），但只有在生态城由雇佣兵排驻守时才可用，补充速度相当慢，而且维护费用最高。");
	r.push("一旦由雇佣兵排驻守，更多雇佣兵会慢慢来到生态建筑。除了提高生态建筑的繁荣度或你的声望，你几乎无法控制他们的人数。");
	r.toNode("p");

	r.push(App.Encyclopedia.topic("The Security Drones"), "是一支特殊单位。你可以部署多支此类单位，它们的属性（除了非常高的士气之外）相当低，但补充成本低廉，维护费用也低。它们不积累经验，也不受士气修正影响（无论好坏）。");
	r.toNode("p");

	r.toNode("hr");
	r.push("Units statistics:");
	r.toNode("div", ["strong"]);

	r.push(App.Encyclopedia.topic("Troops"));
	r.addToLast(":");
	r.push("该单位可投入的现役战斗人员数量。若降至零，该单位将不再被视为现役。它可以整编为一个新单位而不丢失已获得的升级，但经验会丧失。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Maximum Troops"));
	r.addToLast(":");
	r.push("该单位可派出的战斗人员上限。你可以通过升级提高这个数字。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Equipment"));
	r.addToLast(":");
	r.push("配发给该部队的装备质量。每提升一级装备，该部队的攻击和防御值提高15%。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Experience"));
	r.addToLast(":");
	r.push("该单位在战斗中获得/提供的训练质量。经验为0-100的刻度，对单位的攻击、防御和士气提供越来越高的加成，经验达到100时最高为50%。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Medical support"));
	r.addToLast(":");
	r.push("为人类单位配备医疗支援将减少该单位在战斗中的伤亡人数。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Special Force support"));
	r.addToLast(":");
	r.push("if the", App.Encyclopedia.link("Special Force"), "启用 mod 后，可以为一队士兵分配人类单位，这会提高他们的基础属性。");
	r.toNode("div");

	r.toNode("hr");
	r.push("Battles:");
	r.toNode("div", ["strong"]);
	r.push("战斗会自动进行，但你可以控制各种基本参数，以下是最重要的统计数据：");
	r.toNode("div");
	r.push(App.Encyclopedia.topic("Readiness"));
	r.addToLast(":");
	r.push("准备度代表生态建筑面对攻击时的准备程度。每一点准备度可以让你部署两个单位。你可以在安保总部找到它的升级项。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Tactics"));
	r.addToLast(":");
	r.push("战术是选定的行动方案。你应根据地形、敌人类型和领袖选择仔细挑选一种，因为若运用成功，它们能让战斗朝有利于你的方向发展，也可能葬送你的部队。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Terrain"));
	r.addToLast(":");
	r.push("地形对一切都有很大影响，但主要还是影响所选战术的有效性。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("Leader"));
	r.addToLast(":");
	r.push("领袖将指挥战场上的联合部队。每种类型的领袖都有其增益与减益。");
	r.toNode("div");

	r.push(terrainAndTactics());
	r.toNode("p");

	r.toNode("hr");
	r.push("Leaders:");
	r.toNode("div", ["strong"]);
	r.push(App.Encyclopedia.topic("The Assistant"));
	r.addToLast(":");
	r.push("战斗表现取决于可用的计算能力。");
	r.push("不过，人类士兵不会乐意被计算机领导，战斗热情也会降低，除非你自己的声望或权威足够高。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("The Arcology Owner"));
	r.addToLast(":");
	r.push("你也可以亲自加入战斗。你的表现将在很大程度上取决于你的战技和你的过去。部队对你出现的反应也会取决于你的社会地位和你的过去。");
	r.toNode("div");
	App.UI.DOM.appendNewElement("div", f, "但请注意，你有可能受伤，这会让你在几周内无法专注于任何任务。", ["indent"]);

	r.push("你的", App.Encyclopedia.topic("Bodyguard"), "or", App.Encyclopedia.topic("你的女班长"), "可以引导部队。");
	r.push("他们的表现将在很大程度上取决于他们的智力和过去。");
	r.push("请注意，两名奴隶都有受伤的风险，甚至可能遭受失明或截肢等重伤。");
	r.push("奴隶会乐意由他们中的一员来带领，但民兵和雇佣兵不会，除非你自己的权威足够高，能弥补他们正被一名奴隶带领这一事实。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("An outstanding citizen"), "可以担任领头角色。他们的表现平平；不过民兵会很高兴由他们中的一员来带领。");
	r.toNode("div");
	r.push("要允许奴隶率领军队，必须颁布一项特定法令。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("A mercenary officer"), "能够担当领头。他们的表现将高于平均水平，而雇佣兵部队知道是由经验丰富的人带领，也会更有信心。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("The Colonel"));
	r.addToLast(":");
	r.push("特种部队的上校可以担任领头人。她的表现将高于平均水平，而雇佣兵单位（当然还包括她自己的部队）也会更有信心，因为他们知道自己由一位经验丰富的人带领。她的战术成功率更高，进攻和防御也更好。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("FCTV", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("Free Cities TV, or", App.Encyclopedia.topic("FCTV"), "更常见的叫法是，它是一项非常流行的流媒体视频服务。这项创业项目始于首批自由城市建立后不久，利用新出现的监管缺失，创作并托管旧世界长期禁止的内容。在 8HGG Inc. 的指导下，FCTV 已发展成一项受欢迎的混合模式服务，提供各种直播频道，以及大量现成的流媒体内容，从极端色情到当代广播剧集节目应有尽有。");
	r.toNode("div");
	r.push("这项成功服务主要依靠订阅和广告收入，以及较小程度上的点播内容付费来支撑。尽管仍面向自由公民——或就面向奴隶的内容而言，面向他们的奴隶——FCTV在旧世界已经非常流行。该服务的色情性、极端内容和高制作水准相结合，使其获得了非凡的人气。8HGG Inc.的精明高管和生态建筑所有者都意识到让旧世界民众接触FCTV内容的好处，得益于支持移民和自愿为奴的广告收入，一批精心策划的内容得以持续提供给旧世界人。这些内容对奴隶制持美化且往往浪漫化的视角，通常展现普通公民和奴隶都过着大多数旧世界人不可能企及的奢华生活。");
	r.toNode("p");
	r.push("FCTV一直与自由城市密切合作，建立了庞大的赞助商与合作网络以保护内容。这扩大了FCTV的内容广度和受欢迎程度，同时让统治阶层能够鼓励支持他们未来愿景的内容。虽然你几乎可以从任何地方访问非公民FCTV内容，但一座生态建筑需要自己的", App.Encyclopedia.link("receiver", "FCTV Receiver"), "才能访问仅限公民的内容。这种内容保护措施确实增加了额外开支，但大多数生态建筑所有者都认为，几乎消除旧世界居民看到未经筛选内容的风险值得这笔开销。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("萝莉与自由城市", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("大体上，外部世界谴责那些将未成年女孩用作性奴隶的人，但一些自由城市并不这么认为。在这些地方，未成年女孩可以像其他奴隶一样被购买，不过根据生态建筑的不同，她们可能更有价值。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Fertility Age", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("普通女孩会在10至14岁之间经历青春期并具备生育能力，不过通过激素治疗很容易让她更早具备生育能力。鉴于奴隶食物中含有被动摄入的雌性激素，一个生态建筑群几乎可以控制女孩具备生育能力的确切年龄。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Male Fertility", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("正常男孩会在12至16岁之间经历青春期并具备生育能力，不过通过激素治疗可以很容易地更早具备。由于奴隶食物中含有被动摄入的雌性激素，男孩通常会比普通萝莉更晚具备生育能力，不过通过谨慎使用激素，具备生育能力的年龄实际上可以控制。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Precocious Puberty", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("虽然大多数女孩会在 $fertilityAge 左右具备生育能力，大多数男孩会在 $potencyAge 左右变得性成熟，但自由城市中男性和女性激素的大量流行会对发育中的奴隶青春期产生极端影响。激素注射和基于激素的药物可能导致青春期提前，甚至无限期推迟，一些训练师利用这一点让自己男奴保持柔软和女性化。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Cradle Robbers", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一个专门从事奴隶贸易的团体，完全专注于抓捕尚未初潮的女孩。他们在许多生态建筑中都不受欢迎，只会出现在那些他们认为自己能够", App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "视为同情他们的观点。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("The Incubation Facility", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种用于让儿童快速老化的设施，儿童被保存在其老化槽中，利用生长激素、加速剂、干细胞和其他化学物质的组合；从里面出来的奴隶很少健康。孵化器需要大量电力才能运行，但一旦通电，就配有至少能维持一天的备用电池。它可以升级以对抗因身体以远超自然速度生长而导致的营养不良和消瘦。还可以添加激素来促进青春期，甚至性器官发育。生长控制系统包括节省成本的覆盖选项，但启用它们可能导致奴隶臃肿、性狂乱，几乎无法移动。");
	r.toNode("div");

	App.Events.addNode(f, ["Please click", App.Encyclopedia.link("here", "Facilities Overview"), "用于概览其他设施。"], "p");
	return f;
}, "Mods");

App.Encyclopedia.addArticle("FCTV Receiver", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("虽然与标准卫星天线几乎无法区分，但用于接收FCTV-Citizen内容的卫星天线因独特的FCTV接收器而与众不同。");
	r.push("采用最新的配对量子加密技术，它是唯一能够解密和加密你专属生态建筑FCTV内容通信的设备。");
	r.push("对生态建筑现有光纤的简单增补可延伸", App.Encyclopedia.link("FCTV"), "通往你公民的网络。");
	r.push("作为承担加密网络成本的交换，生态建筑所有者对可用内容获得一定程度的控制权，以用于文化目的，同时还能享受本地广告的折扣费率。");
	r.toNode("div");
	r.push("一些所有者选择让公民补贴安装费用：让他们支付通往住所的光纤费用，甚至可能收取部分接收器费用。FCTV 服务专家警告说，强迫公民承担过多费用通常会导致公民愤怒，并有许多公民拒绝付费使用该服务。他们建议，提高服务覆盖率符合 FCTV 和生态建筑所有者的共同最大利益，因为覆盖率低会导致 8HGG Inc. 收入减少，也会让所有者获得的广告和文化收益减少。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Catmod", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("Catmod是一个可选的模组，专注于（令人惊讶的是）向游戏中添加猫女。然而，正如你可能已经注意到的，Free Cities基于我们自己的宇宙，不幸的是，猫女实际上并不存在。那么在一个不幸缺乏猫的世界上，如何获得可以交配的猫呢？当然是价值数百万美元的基因工程计划！在对你的基因实验室进行大量投资并雇佣最好的旧世界工程师之后，你也可以创造出自己可爱的、耳朵会抽动、鼻子像按钮一样的非人科学怪物。猫女包含许多机械改动和独特特性，其中许多你需要通过你在科学不当实践世界中的精彩旅程亲自发现。不过，从机械角度来看值得注意的是，该", App.UI.DOM.makeElement("span", "Feline", ["note"]), "脸型仅见于猫娘，效果与异域面孔类似；较丑的猫科面孔明显更差，而美丽的猫科面孔从美貌角度看则明显更好。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Catgirls", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("Part of humanity's dream for thousands of years. As far back as the Ancient Egyptians, humans have looked at the sleek and smug nature of cats, and imagined them as tall, busty catgirls with which they could fornicate. Yet all those men and women of the past lacked the capability to make their dreams come true; you, on the other hand, do not. While the process to splice human and cat DNA, whether you take from common housecats or the more dangerous coding of lion or panther genetics, will undoubtedly be arduous and expensive, the end result of a sleek, dexterous, inhumanly flexible creature that can wrap its tail around your throat as you fuck it is perhaps enough of a prize to make the difficulties worth it. To get started on engineering catgirls, you'll need to contact a team of genetic engineers from a fully upgraded genelab, and give them enough time and money to achieve results within your lab.");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Bioengineering", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("随着2037年的技术进步，社会正站在真正超人类主义生物工程的门槛上。那些拥有意志和资源去得到自己想要之物的人——也就是你——如今拥有独特的能力，能够取用DNA的基本编码，将其作为构建模块，随心所欲地创造和重塑生物。但这并不意味着基因工程的过程会轻松简单；至少，你需要一座完全升级的基因实验室，以及一支世界级的专业科学家团队，并拥有一个小国般的资源供其调配，才能得到你想要的东西。不过，一旦所有环节就位，你的工程试管中可能诞生的可能性几乎无穷无尽。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Inflation", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("预留给背景文本的后续空间");
	r.toNode("div", ["note"]);

	r.push("在下方选择更具体的条目：");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Hyper-Pregnancy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("Hyper Pregnancy"), "指一名奴隶在一次怀孕中怀有十个或更多孩子。这对奴隶来说很不健康，可能导致无法行动甚至死亡，所以一定要让你那些被过度填满的奴隶保持快乐和健康。由于怀孕的规模，奴隶的腹部会被极大地撑大，导致怀孕结束后下垂。手术、时间或重新填满奴隶的肚子可以消除下垂，哪怕只是暂时的。只有通过药房研究出的强效生育药剂才能实现。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Super Fertility Drugs", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("Super Fertility Drugs"), "几乎可以保证奴隶会生育多个孩子，当与女性荷尔蒙结合时，通常会导致过度怀孕。它们还有诱导泌乳、增加性欲和增加对男性的吸引力的副作用。通过药房研究得出。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Pregnancy Generator", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.Encyclopedia.topic("Pregnancy Generator"), "这是一种小型植入物，会被插入奴隶的子宫并固定在那里，然后开始向奴隶体内大量注入药物和激素，目的是欺骗奴隶的身体，让它相信自己既怀孕又未怀孕。奴隶的身体会开始不断释放卵子；卵子一旦受精，就会植入子宫内膜并开始发育。只要植入物还在，这一过程就会持续下去，无论奴隶怀上多少孩子、肚子变得多大。第一胎婴儿出生后，被植入的奴隶每周会分娩近十二次，因为她的身体会不断产生新的后代。这很可能导致奴隶早亡，因为她的身体会被消耗殆尽，用来供养无穷无尽的后代。通过植入物工厂研究解锁。");
	r.toNode("div");

	r.push("必须启用极端内容。");
	r.toNode("div", ["yellow"]);

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Childbirth and C-Secs", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("最终，一名怀孕的奴隶将需要生产。如果奴隶的健康状况不允许自然分娩，或者奴隶主希望防止她因新生儿而被拉伸，可以选择剖腹产。健康、休息良好的奴隶，如果髋部宽大且有一定知识，通常会发现分娩很容易。然而，健康状况差、疲劳、髋部狭窄、厌食症、阴道紧缩、过度年轻的母亲身份以及缺乏经验可能会使事情变得复杂，可能导致孩子和母亲的双重损失。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Surrogacy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("Surrogacy"), "是一种安排，即一名女性同意或被迫怀孕、怀胎至足月并生下一个或多个孩子，而这一切都是为了另一个人或一些人，后者现在或最终将成为新生儿或新生儿的父母。代孕有两种类型：传统代孕和妊娠代孕（完全代孕）。传统代孕多用于同性伴侣，或在生育治疗过于昂贵时使用。除了拥抱人口复兴主义或性别原教旨主义的社会外，完全代孕在想要孩子但不想让怀孕影响事业或身体条件的自由女性中很受欢迎。它创造了一个活体孵化器市场——这些奴隶十分健康、处于适合怀孕的安全年龄，而她们通常几乎不具备大多数其他奴隶所需的技能。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Ova Transplantation", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("Ova transplantation"), "是一种将已受精卵子从同一物种的一个子宫移植到另一个子宫的手术。它需要远程手术来实施，并需要先进的妊娠监测系统来定位卵子、确认受精，并确定受精发生在四周以内，以免卵子过于附着于子宫内膜。理想情况下，新宿主必须健康，不能已经怀有大量胎儿或已绝经，但年龄要足够大以成功孕育孩子。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Enemas and Force-Feeding", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("在将适当的物资整理到你的衣橱后，你可以通过灌肠使奴隶的腹部膨胀，使其明显隆起。腹部膨胀的奴隶可能会感到不适，如果灌得过多，还可能面临健康问题。标准的灌肠量约为2升，但喜欢冒险的人可能会尝试1加仑（约4升）或甚至2加仑（约8升），这可能会让他们差点爆开。");
	r.toNode("div");

	r.push("拥有一个运作良好的奶牛场后，可以安装管道，将新鲜的牛奶和精液直接泵送到你的顶层公寓，用于充气奴隶。奶牛场必须达到一定的产量阈值，才能将这些产品泵送到顶层公寓。被牛奶和精液充满的奴隶可能会面临额外的影响，包括", App.Encyclopedia.link("weight gain", "Weight"), ", 对食物的排斥与痴迷。");
	r.toNode("p");

	r.push("一种最终的理论方法涉及使用另一个奴隶作为体液的来源，尽管她必须能够产生大量乳液或精液。");
	r.toNode("p");

	r.push("在获得基础灌肠用品后，可以购买三联装医用灌肠。");
	r.toNode("p");

	r.push("用于促进奴隶健康的治疗药物。");
	r.toNode("div", ["indent"]);
	r.push("催情药让他们发狂。");
	r.toNode("div", ["indent"]);
	r.push("紧致用品，让她们的孔洞恢复如新。");
	r.toNode("div", ["indent"]);

	r.push("强制喂食要简单得多；你只需强迫奴隶进食或饮水，直到你满意为止。所需要的只是足够的食物和一个在此期间用来储存的容器。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Belly Implants", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种可填充植入物，在输卵管结扎以防排卵后植入奴隶的子宫。每周可安全注入200cc以模拟妊娠增长。然而，若长期保持足月大小（或更大），奴隶的身体可能会适应植入物，导致取出时出现问题。另需注意，即使奴隶没有可用于容纳植入物的子宫，仍可进行植入；将通过侵入性手术制造一个囊袋，以安全容纳植入物而不损伤奴隶的内脏。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Player Pregnancy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("以受孕的阴道结束的性交行为有怀孕的可能。由于弧形城市的所有者被期望是男性化的，怀孕会破坏这一形象。展示怀孕的女性弧形城市所有者应预料到会面临公众的强烈反对。幸运的是，怀孕很容易通过避孕措施来预防，也很容易通过堕胎来处理；怀孕的弧形城市所有者在问题变得严重之前有多种方法来维持自己的形象。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Cervix Micropump Filter", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种植入奴隶子宫颈并连接可填充腹部植入物的植入物。将精液的一部分转化为可用填充物，并将其泵入连接的植入物中，从而缓慢而稳定地增加尺寸。一旦植入物内的压力达到预设阈值，泵会将填充物排出，以保持植入物的尺寸。目前正在进行研究，以确定是否可以有效地延长管道，将填充物泵入可填充的臀部和胸部植入物中。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Eugenics Breeding Proposal", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("优生学反对与下层阶级繁殖，但那些基因优良却意外落入下层阶级的人呢？用他们作为繁殖者不是更合理吗？通过优生繁殖提案*，可以提议使用优良血统的奴隶作为社会精英孩子的生育者。*成功不能保证，某些条款和条件可能适用，请向你当地的精英咨询更多信息。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("妊娠药物和分娩抑制剂", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("并非所有药物都直接作用于你的奴隶女孩。在这种情况下，促孕剂和缓孕剂会经由母亲传递给未出生的孩子，以控制胎儿的生长速度。虽然对母亲略有不利，但缓孕药物相对无害，不过一个不情愿的母亲在意识到自己的孕期将变得更长时，可能会更加心烦意乱。由于孕期延长，母亲的身体可能会习惯于如此圆润的体态，导致分娩后腹部下垂。另一方面，促孕药物对母亲极其危险。强烈建议让她处于经验丰富的医生或护士的观察与照料之下。否则，她的身体将难以跟上孩子的生长速度，损害她的身心健康，并可能在孕期后期导致子宫破裂。缩宫剂顾名思义，就是阻止母亲进入分娩，从而让胎儿比正常孕期生长得更久。过度使用可能导致健康并发症，尤其是在分娩时；而更进一步的使用，可能会使奴隶的身体突然进入分娩状态并迅速产下孩子，通常不给奴隶准备甚至脱衣的时间。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Organic Mesh Breast Implant", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种专门从药店生产的有机植入物，设计用于植入奴隶的天然乳腺组织中，以保持奴隶的乳房形状，无论她的乳房增长到多大。这是一种昂贵且风险较高的手术，其风险程度与植入的乳腺大小成正比。如果健康出现问题，接受手术的奴隶可能需要紧急乳房切除手术。此外，一旦植入，这种网状物无法从乳房中安全移除。然而，完全切除乳房将使奴隶摆脱植入物；因此在决定是否植入网状物之前，必须慎重考虑。一旦与乳腺组织结合，这些植入物几乎难以被识别，再加上它们的自然形状，常常被忽视。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Repopulationist Breeding School", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("在平均每个复兴人口主义者社会中，儿童数量庞大，社会不得不想出一种方法来抚养他们。育种学校是公立机构，专门负责将儿童培养成未来的繁殖者。他们的荷尔蒙水平被仔细管理，以鼓励早熟并最大化生育能力。一旦一个班级变得性活跃，男孩和女孩被鼓励配对并探索彼此的身体。处女膜很快就会失去，而且大多数情况下，女孩发现自己怀孕了，通常还是多胎。配对，或者在女性多于男性的情况下形成小组，被鼓励在一起并形成类似家庭的照顾单位。此外，女孩被教导要享受并崇拜母性，而男孩则被教导他们有责任去骑乘并强奸任何非怀孕的奴隶女孩，直到确保怀孕。自由女性被鼓励避免这些学校，以免被好色的青少年钉住并集体强奸。虽然管理方尊重强奸癖好者及其想要拥有强奸婴儿的欲望，但这样做会给容易受影响的青少年树立一个糟糕的榜样，并可能导致她们以后在人生中被强奸和怀孕。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Slave Fertility", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(`谈到繁殖你的奴隶时，一个人必须问自己："我想要一个孩子，还是想要让她怀孕到几乎无法再骑在我身上？"`);
	r.toNode("div");
	r.push("在正常情况下，奴隶很可能从一次怀孕中生下一个孩子，但通过一些促进生育的方法，这个数量很容易被提高。虽然每种生育促进剂只会增加一个额外卵子的机会，但结合使用这些治疗方法会产生累积效果，大大增加多胎的可能性。然而，必须谨慎，因为奴隶的身体只能在一定范围内承受多个孩子，否则可能会出现并发症。过度使用生育促进剂可能导致流产、胚胎被丢弃，甚至奴隶死亡。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Fertility Mix", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种简单的饮食配方，旨在促进排卵。有生育能力的奴隶会不自觉地渴望大量的精液注入她们的阴道，一旦她们屈服于诱惑，很可能会发现自己肚子中怀有双胞胎甚至三胞胎。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Breeders Dietary Blend", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("说到奴隶繁殖，自然受孕的概率对于你的利润来说实在太低了。《育种者饮食配方》是提升奴隶生育能力*和性能力的最终成果。精子将存活更久、游动更积极，受精后卵子将更容易着床，怀孕也会更加健康和强壮。这种饮食调整能确保你的奴隶们会成为一群高生育率的个体，否则", App.Encyclopedia.link("money", "Money", "yellowgreen"), "back!**");
	r.toNode("p");

	r.push("*双胞胎在测试配对中变得普遍。这是非预期行为，但资助者并不排斥。");
	r.toNode("div");
	r.push("**我们的保证不包括那些低估自己奴隶的生育能力并最终怀孕的奴隶主。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Artificial Insemination", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种简单的外科手术，涉及将提取的精子注入肥沃的子宫。可用于确保理想伴侣的孩子受孕，实现无性交受孕，规避交配时的生理和心理障碍，或只是为节日找到完美的圣母玛利亚。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Cloning", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(`一种需要基因实验室的外科手术，将某个个体的 DNA 注入一个可存活的卵细胞，然后将其植入可生育的子宫中孕育至足月。它会创造出一个具有其克隆来源者基本身体特征的孩子。虽然克隆体彼此很可能完全相同，但它们与其 DNA 来源者不太可能除了表面相似之外还有更多相似之处；若要出现那种情况，它们需要以几乎相同的方式被抚养。不过，它们会在基因上与其“父母”匹配。`);
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Inbreeding", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("乱伦与怀孕的交汇处便是近亲繁殖。正如历史上各王室所见，高程度的近亲繁殖会导致严重问题，通常表现为面部畸形或智力低下。");
	r.toNode("div");

	r.push("量化近亲繁殖的一个指标是近交系数（CoI），即一个人的两个基因拷贝来自同一共同祖先的概率。");
	r.push("例如，在没有任何先前近亲繁殖的情况下，自体受精所生的孩子的近交系数（CoI）为 0.5，两个亲兄弟姐妹所生的孩子 CoI 为 0.25，两个堂/表兄弟姐妹所生的孩子 CoI 为 0.0625。");
	r.toNode("p");

	r.push("试图培育特定特征的有进取心的繁育者应注意其种群的近交系数：系数越高，孩子迟钝或畸形的几率就越大。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addCategory("Mods", function(currentArticle) {
	const f = new DocumentFragment();
	const r = [];
	if (currentArticle !== "Mods/Pregmod") {
		App.Events.addNode(f, [App.Encyclopedia.link("Overview of Mods/Pregmod", "Mods/Pregmod")], "div");
	}
	App.Events.addNode(f, ["Catmod:", App.UI.DOM.generateLinksStrip([App.Encyclopedia.link("详情", "Catmod"), App.Encyclopedia.link("Lore", "Catgirls")])], "div");
	App.Events.addNode(f, ["Special Force Mod:", App.UI.DOM.generateLinksStrip([App.Encyclopedia.link("详情", "Special Force")])], "div");
	App.Events.addNode(f, ["Security Expansion Mod:", App.UI.DOM.generateLinksStrip([App.Encyclopedia.link("详情", "Security Expansion"), App.Encyclopedia.link("Battles")])], "div");

	if ((V.pedoMode === 0 && V.ui === "start") || V.pedoMode) {
		r.push(App.Encyclopedia.link("Loli Mode"));
		r.push(App.Encyclopedia.link("萝莉与自由城市"));
	}
	r.push(App.Encyclopedia.link("Childhood Fertility Induced NCS"));
	r.push(App.Encyclopedia.link("FCTV"));
	r.push(App.Encyclopedia.link("FCTV Receiver"));
	r.push(App.Encyclopedia.link("Breeders Dietary Blend"));
	r.push(App.Encyclopedia.link("Fertility Mix"));
	r.push(App.Encyclopedia.link("Fertility Age"));
	r.push(App.Encyclopedia.link("Slave Fertility"));
	r.push(App.Encyclopedia.link("Male Fertility"));
	r.push(App.Encyclopedia.link("Super Fertility Drugs"));
	r.push(App.Encyclopedia.link("Precocious Puberty"));
	r.push(App.Encyclopedia.link("Hyper-Pregnancy"));
	r.push(App.Encyclopedia.link("Player Pregnancy"));
	r.push(App.Encyclopedia.link("Pregnancy Generator"));
	r.push(App.Encyclopedia.link("Childbirth and C-Secs"));
	r.push(App.Encyclopedia.link("Artificial Insemination"));
	r.push(App.Encyclopedia.link("妊娠药物和分娩抑制剂"));
	r.push(App.Encyclopedia.link("Bioengineering"));
	r.push(App.Encyclopedia.link("Cloning"));
	r.push(App.Encyclopedia.link("Surrogacy"));
	r.push(App.Encyclopedia.link("Ova Transplantation"));
	r.push(App.Encyclopedia.link("Cradle Robbers"));
	r.push(App.Encyclopedia.link("The Incubation Facility"));
	r.push(App.Encyclopedia.link("Repopulationist Breeding School"));
	r.push(App.Encyclopedia.link("Eugenics Breeding Proposal"));
	r.push(App.Encyclopedia.link("Inflation"));
	r.push(App.Encyclopedia.link("Enemas and Force-Feeding"));
	r.push(App.Encyclopedia.link("Belly Implants"));
	r.push(App.Encyclopedia.link("Cervix Micropump Filter"));
	r.push(App.Encyclopedia.link("Organic Mesh Breast Implant"));
	r.push(App.Encyclopedia.link("Inbreeding"));
	App.Events.addNode(f, ["Pregmod:", App.UI.DOM.generateLinksStrip(r)], "p");

	return f;
});
