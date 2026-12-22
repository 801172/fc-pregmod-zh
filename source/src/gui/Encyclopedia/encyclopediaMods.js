// cSpell:ignore uncurated

App.Encyclopedia.addArticle("Mods/Pregmod", function() {
	return App.UI.DOM.makeElement("div", "本版本游戏包含若干可选模组和 Pregmod 专属功能。欲了解更多信息，请选择下方具体条目：");
}, "Mods");

App.Encyclopedia.addArticle("萝莉模式", function() {
	return App.UI.DOM.makeElement("div", "这个模组随时间推移已被并入基础游戏并扩展为一个模式，为游戏添加了各种未成年内容。这些内容完全是可选的。如需了解某些特性的更多信息，请选择一个更具体的条目：");
}, "Mods");

App.Encyclopedia.addArticle("特别部队", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("注意：特别部队是一个可选模组，因此只有在游戏开始时或选项菜单中启用后，才会在游戏中初始化。"));
	r.toNode("p");

	App.UI.DOM.appendNewElement("div", f, "自时间伊始，人就互相残杀，而每一处新边疆都带来了更加残忍的死亡方式和更加血腥的死亡之地。未来凭什么要有所不同？朋友，别搞错了，自由城市就是未来的象征，我们不是在其中像国王般享尽荣华富贵，就是在它们的阴影下被撕裂、被践踏、被折磨至死。我更倾向于前者，你也应该如此。", ["note", "blockquote"]);
	App.UI.DOM.appendNewElement("div", f, "- 上校，发给潜在新兵的标准消息", ["indent", "blockquote"]);

	r.push("一旦你的生态建筑遭受外部攻击的严酷考验，从而暴露出无政府资本主义所宣扬的反军国主义原则，根本无法真正保障市民们脆弱的身躯与性命，你将会收到一个事件，这将是你建立一支特别部队（名称可自行定义）的机会，而这支部队的指挥官将由一名上校担任，他将作为你的下属听命于你。这支部队虽在名义上仍可称为私人军队，但实际上已具备一支正规武装部队的所有特征（除非你刻意想要保留那个名字）。一旦激活，你便可在每周结束的界面上管理这支部队的部署与调动。你将能够亲自下达命令，安排部队的任务与行动方式，而这些命令将直接决定这支部队的演变与成长。根据其发展进程与所下达的指令，将触发一系列事件，这些事件可能带来无数不同的后果。");
	r.toNode("p");
	r.push("最初这股力量并不会非常有利可图，但一旦扩张，就可能变得如此。这一过程的速度以及盈利程度，取决于你对这股力量的命令和他在兵营中购买的升级。如果你有雇佣兵，他们仍会为了事件和公司协助的目的而保持活跃。(if present), 以及维护费用方面发挥作用，被抽象为特遣部队之外的不同特工。");
	r.toNode("p");

	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "给上校的命令：", ["underline"]), "一旦部队开始运作，你就能向 上校 下达命令。这些命令会影响它的收入和表现。命令如下："], "p");
	App.Events.addNode(f, [App.Encyclopedia.topic("部署重点："), "这将决定部队本周的主要任务。"], "div");
	App.Events.addNode(f, [App.Encyclopedia.topic("招募和训练"), "将专注于增加人力并补充随时间产生的损失。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("保障贸易路线"), "将增加", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"), "以及繁荣度，其数值随部队的发展而按比例增长。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("奴隶买卖和劫掠"), "将直接带来现金和（偶尔）奴隶，数量和品质会随着部队的发展而提高。三者都会每周发生，但重点将决定主要结果。"], "div", ["indent"]);

	r.toNode("p");
	r.push(App.Encyclopedia.topic("交战规则："), "这将决定部队使用武器时有多谨慎，并影响其在以下方面的变化", App.Encyclopedia.link("reputation,", "生态穹顶与声望", "green"), "以及所见事件。除非遭到射击，否则他们会保持不开火吗？还是会对一支朝他们放冷枪的难民车队呼叫炮火打击？");
	r.toNode("div");
	App.Events.addNode(f, [App.Encyclopedia.topic("暂缓开火"), "将限制部队仅在遭到射击时才还击。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("有限火力"), "将允许部队主动开火（以消灭已知威胁）。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("自由开火"), "将允许部队随时、以任何理由向任何事物或任何人开火。"], "div", ["indent"]);

	r.toNode("p");
	r.push(App.Encyclopedia.topic("Accountability:"), "这将决定部队在生态建筑外的行动需承担多大责任，并影响其在……方面的变化", App.Encyclopedia.link("reputation,", "生态穹顶与声望", "green"), "以及所见的事件。如果他们为了一个选择的奴隶女孩而屠杀商队，你会惩罚他们吗？还是为了他们的财物而随机射杀平民？");
	r.toNode("div");
	App.Events.addNode(f, [App.Encyclopedia.topic("严格问责"), "将确保部队避免犯下暴行（如果启用自由开火，则除了巨大的附带损害之外）。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("某种问责"), "会阻止最恶劣的行为，但会忽略较轻的行为。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("无问责"), "会让这支部队彻底失控。"], "div", ["indent"]);

	r.push("任由他们肆意妄为，时间一长便会扭曲他们的本性，让他们逐渐意识到自己可以对非公民做出任何禽兽不如的事，从而变得愈发堕落和残暴。给他们设定规则或许能稍稍遏制这种倾向，但一旦他们尝到了随意践踏他人、肆意凌辱的快感，想要彻底扭转这种恶习，恐怕需要耗费漫长而痛苦的时光。");
	r.toNode("p");

	r.push(App.UI.DOM.appendNewElement("div", f, "兵营：", ["underline"]));
	r.toNode("div");
	r.push("兵营是特种部队的升级与风味界面。它被视为特殊设施，奴隶不能被分配到这里。在这里你可以观察部队的滑稽行为和放松活动，这些同样会根据你的命令及其", App.Encyclopedia.link("reputation.", "生态穹顶与声望", "green"), "你每周可以拜访一次，从上校那里领取一些额外贡品，这些是从其每周获得的战利品中特意为上校的赞助人保留的，而这份“礼物”会随着部队的发展而提高品质。");
	r.toNode("div");

	r.toNode("p");
	App.UI.DOM.appendNewElement("div", f, "升级：", ["underline"]);
	r.push("可在兵营中购买升级。可购买的升级既能提高部队的效能（即多少");
	r.push(App.Encyclopedia.link("money", "Money", "yellowgreen"), "or", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"));
	r.push("它带来的）。升级侧重于改善部队的步兵装备、载具、飞机、无人机和兴奋剂。部分升级更有利于完成不同任务（载具/飞机用于奴役/突袭，", App.Encyclopedia.link("Drones", "安保无人机"), "用于保障贸易）。生态建筑升级使其他升级得以购买。兴奋剂会在考虑升级后，提高部队被指派执行突袭时的整体效能，也会影响风味文本。");
	r.toNode("div");

	r.push("探索各种选项，享受拥有一支完整私人军队的好处！");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("安全扩展", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("注意：安全扩展模组是一个可选模组。可以在游戏选项菜单中或游戏开始时自由开启和关闭。"));
	r.toNode("div");

	r.push("自由城市的世界并不宽容，不寻求支配它的人，终将不可避免地被他人支配。");
	r.push("优秀的统治者若想拥有长久而繁荣的统治，就必须掌控自己的领地。");
	r.push("你将不得不管理你的", App.UI.DOM.appendNewElement("div", f, "权威", ["darkviolet"]), "在你生态建筑的围墙之内，你将不得不保持它", App.UI.DOM.appendNewElement("div", f, "安全", ["deepskyblue"]), "并加以控制", App.UI.DOM.appendNewElement("div", f, "犯罪", ["orangered"]), "以及对手，你将不得不拿起武器，指挥你的部队对抗那些违抗你统治的人。");
	r.toNode("p");

	r.push("Statistics:");
	r.toNode("p");
	App.Events.addNode(f, [App.UI.DOM.appendNewElement("div", f, "Authority", ["darkviolet", "strong"]), "代表着玩家对生态建筑所拥有的权力。如果", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"), "是主角被熟知的程度，", App.UI.DOM.appendNewElement("div", f, "权威", ["darkviolet"]), "是被畏惧或受尊敬的程度。", "权威会影响许多事情，但主要用途是颁布法令，法令与政策类似，可以塑造您弧形建筑的社会政治特征。比如", App.Encyclopedia.link("reputation", "生态穹顶与声望", "green"), ",", App.UI.DOM.appendNewElement("div", f, "权威", ["darkviolet"]), `最大值为${num(20000)}。`], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.appendNewElement("div", f, "安保", ["deepskyblue", "strong"]), "表示弧学的安全程度，市民在街头被刺杀、杀害或被抢劫的可能性，以及更广泛的问题，如危险的政治组织、恐怖组织等。它会影响许多方面，但其主要任务是应对", App.UI.DOM.appendNewElement("div", f, "犯罪", ["orangered"])], "div", ["indent"]);
	App.Events.addNode(f, [App.UI.DOM.appendNewElement("div", f, "犯罪", ["orangered", "strong"]), "代表着犯罪集团在生态建筑中积累的势力。它并不代表低层次的犯罪活动，后者更适合由", App.UI.DOM.appendNewElement("div", f, "安全", ["deepskyblue"]), "（或者更确切地说，缺乏这方面的影响），而是犯罪组织的影响力、组织性和触角，无论是传统的黑手党家族还是高科技黑客团体。不要任其势力横行，否则你的国库会越来越空。两者", App.UI.DOM.appendNewElement("div", f, "安全", ["deepskyblue"]), "and", App.UI.DOM.appendNewElement("div", f, "犯罪", ["orangered"]), "以 0-100% 的刻度显示。"], "div", ["indent"]);

	r.push("战斗如下：");
	r.toNode("p");
	App.Events.addNode(f, ["生态建筑是坚固的结构，若无充分准备或压倒性兵力，很难攻下。", App.Encyclopedia.link("安保无人机"), "能轻松应对小规模入侵，而几支部署得当的雇佣兵小队可以处理其余部分。", "然而，为了让自由之城存续下去，他们需要许多东西，其中不少都价格不菲。如果你想让你的生态建筑在时代的浪潮中屹立不倒，你最好武装好你的士兵，并守卫好那些连接你的生态建筑与外部世界的重要生命线。", "有关战斗机制的详细说明，请参阅相关页面。"], "div", ["indent"]);

	r.push("Buildings:");
	r.toNode("p");
	App.Events.addNode(f, [App.Encyclopedia.topic("兵营"), "是整备和组织部队、以应对逼近巨型城市领土的威胁的地方。", "如果旧世界的将军是一个附庸国，可以派遣人类单位来进一步改善关系。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("安保总部"), "是你的安保部门管理……的地方", App.UI.DOM.appendNewElement("div", f, "安全", ["deepskyblue"]), "在摩天大楼中。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("宣传中心"), "这里将是你的宣传部门扩展并深化你的", App.UI.DOM.appendNewElement("div", f, "权威", ["darkviolet"]), "在摩天巨塔之上。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("交通中心"), "是进行贸易的地方。主要用于抵消繁荣度损失事件。"], "div", ["indent"]);
	App.Events.addNode(f, [App.Encyclopedia.topic("暴动控制中心"), "不言自明，能帮助你管理反抗。"], "div", ["indent"]);

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Battles", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("启用安全扩展模组后，每周都有小概率会有攻击部队逼近生态建筑。他们的动机可能各不相同，但意图很明确：直击您的痛处。");
	r.push("你的生态建筑只有在……时才会开始成为入侵的目标", App.Encyclopedia.link("安保无人机", "安保无人机"), "升级已安装。");
	r.toNode("div");

	r.push("单位类型：");
	r.toNode("div", ["strong"]);

	r.push(App.Encyclopedia.topic("奴隶单位"), "可从你的杂役奴隶储备中招募。他们廉价、易于补充，足以守住阵线。");
	r.push("在三者之中，它们的基础属性最低，但它们的优势在于从一开始就可用，维护费用最低，而且只要有足够的现金，随时都可以补充。");
	r.toNode("p");

	r.push(App.Encyclopedia.topic("民兵单位"), "只有在通过特别法令后才能招募。一旦宣布组建民兵，招募法令就会开放，新兵会自行前往兵营，等待被分配到部队。");
	r.push("民兵单位比奴隶单位稍强，但其人力受已颁布的法律和公民人口限制。");
	r.toNode("p");

	r.push(App.Encyclopedia.topic("雇佣兵单位"));
	r.addToLast(":");
	r.push("在生态建筑中常驻一个排是极好的防御手段，但如果你需要在自己的领地之外动用武力，就得雇佣更多人。");
	r.push("雇佣兵单位拥有最高的基础属性（几乎在所有类别中），但只有在生态城由雇佣兵排驻守时才可用，补充速度相当慢，而且维护费用最高。");
	r.push("一旦由雇佣兵排驻守，更多雇佣兵会慢慢来到生态建筑。除了提高生态建筑的繁荣度或你的声望，你几乎无法控制他们的人数。");
	r.toNode("p");

	r.push(App.Encyclopedia.topic("安保无人机"), "是一支特殊单位。你可以部署多支此类单位，它们的属性（除了非常高的士气之外）相当低，但补充成本低廉，维护费用也低。它们不积累经验，也不受士气修正影响（无论好坏）。");
	r.toNode("p");

	r.toNode("hr");
	r.push("单位统计：");
	r.toNode("div", ["strong"]);

	r.push(App.Encyclopedia.topic("Troops"));
	r.addToLast(":");
	r.push("该单位可投入的现役战斗人员数量。若降至零，该单位将不再被视为现役。它可以整编为一个新单位而不丢失已获得的升级，但经验会丧失。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("最大兵力"));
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

	r.push(App.Encyclopedia.topic("医疗支援"));
	r.addToLast(":");
	r.push("为人类单位配备医疗支援将减少该单位在战斗中的伤亡人数。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("特种部队支援"));
	r.addToLast(":");
	r.push("如果", App.Encyclopedia.link("特别部队"), "启用 mod 后，可以为一队士兵分配人类单位，这会提高他们的基础属性。");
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
	r.push(App.Encyclopedia.topic("助手"));
	r.addToLast(":");
	r.push("战斗表现取决于可用的计算能力。");
	r.push("不过，人类士兵不会乐意被计算机领导，战斗热情也会降低，除非你自己的声望或权威足够高。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("弧学所有者"));
	r.addToLast(":");
	r.push("你也可以亲自加入战斗。你的表现将在很大程度上取决于你的战技和你的过去。部队对你出现的反应也会取决于你的社会地位和你的过去。");
	r.toNode("div");
	App.UI.DOM.appendNewElement("div", f, "但请注意，你有可能受伤，这会让你在几周内无法专注于任何任务。", ["indent"]);

	r.push("你的", App.Encyclopedia.topic("Bodyguard"), "or", App.Encyclopedia.topic("你的女班长"), "可以引导部队。");
	r.push("他们的表现将在很大程度上取决于他们的智力和过去。");
	r.push("请注意，两名奴隶都有受伤的风险，甚至可能遭受失明或截肢等重伤。");
	r.push("奴隶会乐意由他们中的一员来带领，但民兵和雇佣兵不会，除非你自己的权威足够高，能弥补他们正被一名奴隶带领这一事实。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("杰出的市民"), "可以担任领头角色。他们的表现平平；不过民兵会很高兴由他们中的一员来带领。");
	r.toNode("div");
	r.push("要允许奴隶率领军队，必须颁布一项特定法令。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("一名雇佣兵军官"), "能够担当领头。他们的表现将高于平均水平，而雇佣兵部队知道是由经验丰富的人带领，也会更有信心。");
	r.toNode("div");

	r.push(App.Encyclopedia.topic("上校"));
	r.addToLast(":");
	r.push("特种部队的上校可以担任领头人。她的表现将高于平均水平，而雇佣兵单位（当然还包括她自己的部队）也会更有信心，因为他们知道自己由一位经验丰富的人带领。她的战术成功率更高，进攻时更狠辣，防御时更严密，仿佛每一寸肌肤都紧绷着，准备迎接敌人的攻击。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("FCTV", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("自由城市电视，或", App.Encyclopedia.topic("FCTV"), "更常见的叫法是，它是一项极其火爆的流媒体视频服务。这项创业项目诞生于首批自由城市建立后不久，凭借监管真空的有利条件，开始肆无忌惮地制作和上传旧世界早已被禁的内容。在 8HGG Inc. 的操控下，FCTV 已经演变成一个臭名昭著的混杂平台，提供琳琅满目的直播频道，以及海量现成的流媒体内容，从极端露骨的性爱影像到当代广播剧集节目，无所不包。");
	r.toNode("div");
	r.push("这项成功服务主要依靠订阅和广告收入，以及较小程度上的点播内容付费来支撑。尽管仍面向自由公民——或就面向奴隶的内容而言，面向他们的奴隶——FCTV在旧世界已经非常流行。该服务的极端色情、极端内容和高制作水准相结合，使其获得了非凡的人气。8HGG Inc.的精明高管和生态建筑所有者都意识到让旧世界民众接触FCTV内容的好处，得益于支持移民和自愿为奴的广告收入，一批精心策划的内容得以持续提供给旧世界人。这些内容对奴隶制持美化且往往浪漫化的视角，通常展现普通公民和奴隶都过着大多数旧世界人不可能企及的奢华生活，包括奴隶被鞭打至皮开肉绽后仍被迫跪着服侍主人，或是被锁链束缚在华丽的房间内，口中含着金属项圈，身体被涂抹着润滑剂，任由主人随意玩弄。");
	r.toNode("p");
	r.push("FCTV一直与自由城市密切合作，建立了庞大的赞助商与合作网络以保护内容。这扩大了FCTV的内容广度和受欢迎程度，同时让统治阶层能够鼓励支持他们未来愿景的内容。虽然你几乎可以从任何地方访问非公民FCTV内容，但一座生态建筑需要自己的", App.Encyclopedia.link("receiver", "FCTV接收器"), "才能访问仅限公民的内容。这种内容保护措施确实增加了额外开支，但大多数生态建筑所有者都认为，几乎消除旧世界居民看到未经筛选内容的风险值得这笔开销。");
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

App.Encyclopedia.addArticle("生育年龄", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("普通女孩会在10至14岁之间经历青春期并具备生育能力，不过通过激素治疗很容易让她更早具备生育能力。鉴于奴隶食物中含有被动摄入的雌性激素，一个生态建筑群几乎可以控制女孩具备生育能力的确切年龄。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("男性生育能力", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("正常男孩会在12至16岁之间经历青春期并具备生育能力，不过通过激素治疗可以很容易地更早具备。由于奴隶食物中含有被动摄入的雌性激素，男孩通常会比普通萝莉更晚具备生育能力，不过通过谨慎使用激素，具备生育能力的年龄实际上可以控制。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("早熟性成熟", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("虽然大多数女孩会在 $fertilityAge 左右具备生育能力，大多数男孩会在 $potencyAge 左右变得性成熟，但自由城市中男性和女性激素的大量流行会对发育中的奴隶青春期产生极端影响。激素注射和基于激素的药物可能导致青春期提前，甚至无限期推迟，一些训练师利用这一点，让他们的男奴们保持柔软、女性化的身体，甚至通过频繁的荷尔蒙灌注，使他们阴茎萎缩、乳房隆起，彻底丧失男性特征，成为可供支配的、充满体液的性奴。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("摇篮劫匪", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一个专门从事奴隶贸易的团体，完全专注于抓捕尚未初潮的女孩。他们在许多生态建筑中都不受欢迎，只会出现在那些他们认为自己能够", App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "视为同情他们的观点。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("孵化设施", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种用于让儿童快速老化的设施，儿童被锁在老化槽中，通过生长激素、加速剂、干细胞以及其他化学物质的混合使用，强行催促他们迅速成长；从里面出来的奴隶几乎毫无健康可言，身体畸形，满是溃烂与腐烂的伤口。孵化器需要大量的电力才能运作，但一旦通电，内部就配备有备用电池，至少能维持一天的运作时间。它可以升级，以对抗因身体以远超自然速度生长而导致的严重营养不良与极度消瘦，甚至可以添加特殊的激素，以加速青春期的发育，甚至直接刺激性器官的生成与成熟。生长控制系统中包含有节省成本的强制选项，一旦启用，奴隶的身体将会变得极度臃肿，皮下脂肪堆积，内脏膨胀，全身布满因激素冲击而产生的溃烂与血肉模糊的伤口，同时性欲被彻底激发，变得性饥渴、性狂乱，甚至会在极度痛苦与扭曲中不断发出野兽般的嚎叫，几乎无法移动，只能被拖拽或勉强爬行。");
	r.toNode("div");

	App.Events.addNode(f, ["请点击", App.Encyclopedia.link("here", "设施概览"), "用于概览其他设施。"], "p");
	return f;
}, "Mods");

App.Encyclopedia.addArticle("FCTV接收器", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("虽然与标准卫星天线几乎无法区分，但用于接收FCTV-Citizen内容的卫星天线因独特的FCTV接收器而与众不同。");
	r.push("采用最新的配对量子加密技术，它是唯一能够解密和加密你专属生态建筑FCTV内容通信的设备。");
	r.push("对生态建筑现有光纤的简单增补可延伸", App.Encyclopedia.link("FCTV"), "通往你公民的网络。");
	r.push("作为承担加密网络成本的交换，生态建筑所有者对可用内容获得一定程度的控制权，以用于文化目的，同时还能享受本地广告的折扣费率。");
	r.toNode("div");
	r.push("一些所有者选择让公民承担安装费用：让他们支付通往住所的光纤费用，甚至可能收取部分接收器的费用。FCTV 服务专家警告说，强迫公民承担过多费用通常会导致公民愤怒，甚至有不少人会因无法承受而拒绝支付使用服务的费用。他们建议，提高服务的覆盖率对 FCTV 和生态建筑的所有者来说都是最有利的，因为覆盖率低会导致 8HGG Inc. 的收入减少，同时也会让所有者获得的广告和文化收益大打折扣。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Catmod", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("Catmod是一个可选的模组，专注于（令人惊讶的是）向游戏中添加猫女。然而，正如你可能已经注意到的，Free Cities基于我们自己的宇宙，不幸的是，猫女实际上并不存在。那么在一个不幸缺乏猫的世界上，如何获得可以交配的猫呢？当然是价值数百万美元的基因工程计划！在对你的基因实验室进行大量投资并雇佣最好的旧世界工程师之后，你也可以创造出自己可爱的、耳朵会抽动、鼻子像按钮一样的非人科学怪物。猫女包含许多机械改动和独特特性，其中许多你需要通过你在科学不当实践世界中的精彩旅程亲自发现。不过，从机械角度来看值得注意的是，该", App.UI.DOM.makeElement("span", "猫科", ["note"]), "脸型仅见于猫娘，效果与异域面孔类似；较丑的猫科面孔明显更差，而美丽的猫科面孔从美貌角度看则明显更好。");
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
	r.push("随着2037年的技术进步，社会正站在真正超人类主义生物工程的边缘。那些拥有意志与资源，能够得到自己想要之物的人——也就是你——如今具备了独特的能力，能够取用DNA最基本、最原始的编码，将其当作一块块构建的基石，肆意地重塑、改造、甚至彻底毁灭生物体。但这并不意味着基因工程的过程会轻松或简单；至少，你需要一座完全升级、设备齐全的基因实验室，以及一支世界级的专业科学家团队，他们必须拥有相当于一个小国的资源与力量，才能满足你那扭曲、贪婪的欲望。然而，一旦你将所有必要的零件与条件都安排妥当，那些从你的工程试管中诞生出的生物体——无论是扭曲的、残缺的、还是彻底异化的——其可能性几乎可以无限延伸，仿佛你正站在造物主的位置，亲手操控着生命的本质与极限。");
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
	r.push(App.Encyclopedia.topic("超妊娠"), "指一名奴隶在一次怀孕中怀有十个或更多孩子。这对奴隶来说极其不健康，可能导致瘫痪甚至死亡，所以务必让你那些被塞得满满当当的奴隶始终处于愉悦与健康的状态。由于怀孕的规模庞大，奴隶的腹部被极度拉伸，怀孕结束后便会垂坠松弛，如同破旧的布袋般下垂。唯有通过手术、漫长的时光，或再次强行灌注药剂填满奴隶的子宫，才能暂时消除这种松弛——但那不过是短暂的幻象。只有借助药房研发出的强效生育药剂，才能让奴隶的子宫再度膨胀至极限，孕育出那令人震惊的十数个胎儿。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("超级生育药物", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("超级生育药物"), "几乎可以保证奴隶会生育多个孩子，当与女性荷尔蒙结合时，通常会导致过度怀孕。它们还有诱导泌乳、增加性欲和增加对男性的吸引力的副作用。通过药房研究得出。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("妊娠生成器", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("这", App.Encyclopedia.topic("妊娠生成器"), "这是一种小型植入物，会被强行插入奴隶的子宫深处，牢牢嵌入并开始向奴隶体内疯狂泵入药物和激素，企图让奴隶的身体陷入一种矛盾的幻觉——既觉得自己怀孕了，又觉得自己完全没有怀孕。奴隶的子宫开始疯狂地分泌卵子，每一个卵子一旦被受精，就会立刻钻入子宫内膜，迅速着床并疯狂生长。只要这个植入物还留在体内，这个过程就不会停止，无论奴隶的肚子膨胀到何种地步，无论她体内孕育了多少个孩子。当第一批婴儿出生后，植入物的奴隶将陷入一种永无止境的生育地狱——她每周都会经历近十二次分娩，每一次都伴随着撕裂般的剧痛，每一次都伴随着血肉模糊的子宫被掏空。她的身体会不断产下新的胚胎，而这些胚胎在不断生长的过程中，会疯狂地吞噬她的血肉、骨骼、内脏，直到她只剩下一副干瘪的空壳，被自己的孩子彻底吞噬。这种植入物的制造与研究，完全来自于那些专门生产植入物的工厂，它们以奴隶的痛苦与死亡为代价，不断试验、改进这项恐怖的科技。");
	r.toNode("div");

	r.push("必须启用极端内容。");
	r.toNode("div", ["yellow"]);

	return f;
}, "Mods");

App.Encyclopedia.addArticle("分娩与剖腹产", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("最终，一名怀孕的奴隶将需要生产。如果奴隶的健康状况不允许自然分娩，或者奴隶主希望防止她因新生儿而被拉伸，可以选择剖腹产。健康、休息良好的奴隶，如果髋部宽大且有一定知识，通常会发现分娩很容易。然而，健康状况差、疲劳、髋部狭窄、厌食症、阴道紧缩、过度年轻的母亲身份以及缺乏经验可能会使事情变得复杂，可能导致孩子和母亲的双重损失。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("Surrogacy", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("Surrogacy"), "是一种安排，即一名女性自愿或被迫接受受孕、承受整个孕期直至分娩，生下一名或多名孩子，而这一切皆是为了另一个人或几个人，他们如今或最终将成为这个新生儿或新生儿们的父母。代孕分为两种类型：传统代孕与妊娠代孕（全代孕）。传统代孕多用于同性伴侣，或在生育治疗费用高昂、难以负担的情况下使用。除了那些奉行人口复兴主义或性别原教旨主义的社会之外，全代孕在那些渴望拥有孩子，却不想让怀孕影响自身事业或外貌的自由女性中十分流行。这种制度催生了一个活体孵化器市场——这些奴隶身体健康，处于适合受孕的安全年龄段，通常几乎不具备其他奴隶所需的任何技能，她们的唯一价值就在于她们的子宫与身体，用来承载另一个人的胚胎，经历痛苦的分娩，最终将孩子交出，彻底沦为他人的工具，甚至在生产后被彻底抛弃或继续受制于他人的支配。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("卵子移植", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(App.Encyclopedia.topic("卵子移植"), "是一种将已受精的卵子从一个子宫移植到另一个子宫的手术，通常发生在同一物种之间。手术必须通过远程操作进行，而为了确保成功率，必须借助先进的妊娠监测系统来精准地定位卵子、确认其受精状态，并确认受精时间不超过四周，以防止卵子与子宫内膜过早形成牢固的附着。理想的新宿主必须身体健康，不能已怀有大量胎儿或已进入绝经期，但年龄必须足够大，以便能够顺利地承受并孕育孩子。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("灌肠和强迫喂食", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("在将适当的物资整理到你的衣橱后，你可以通过灌肠使奴隶的腹部膨胀，使其明显隆起。腹部膨胀的奴隶可能会感到不适，如果灌得过多，还可能面临健康问题。标准的灌肠量约为2升，但喜欢冒险的人可能会尝试1加仑（约4升）或甚至2加仑（约8升），这可能会让他们差点爆开。");
	r.toNode("div");

	r.push("拥有一个运作良好的奶牛场后，可以安装管道，将新鲜的牛奶和精液直接泵送到你的顶层公寓，用于充气奴隶。奶牛场必须达到一定的产量阈值，才能将这些产品泵送到顶层公寓。被牛奶和精液充满的奴隶可能会面临额外的影响，包括", App.Encyclopedia.link("体重增加", "Weight"), ", 对食物的排斥与痴迷。");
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

App.Encyclopedia.addArticle("腹部植入物", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种可填充的植入物，被强行插入奴隶的子宫内，以在输卵管结扎、防止排卵后继续控制其身体。每周可向其中注入200cc的液体，以制造出怀孕逐渐增长的假象。然而，如果长期维持足月大小（或更大），奴隶的身体可能会逐渐适应植入物，导致在取出时产生严重问题，甚至可能引发内部器官的撕裂或腐烂。此外，即使奴隶原本没有子宫，也可以强行植入该装置——通过极其残忍的侵入性手术，在其体内制造一个专门的囊袋，以确保植入物能被安全地容纳，而不会对奴隶的内脏造成永久性损伤。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("玩家怀孕", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("以精液注入肥沃阴道结束的性交行为极有可能导致怀孕。由于弧形城市的所有者被期待拥有坚挺的男性气质，一旦怀孕，这种形象便会被彻底摧毁。任何敢于在公众场合展示自己怀孕状态的女性弧形城市所有者，都将面临来自社会的强烈谴责与羞辱。所幸，怀孕可通过避孕措施轻易避免，也可通过堕胎迅速处理；任何怀孕的弧形城市所有者都拥有足够的手段在问题变得难以挽回之前，维持他们那完美的男性形象。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("宫颈微泵过滤器", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种植入奴隶子宫颈并连接可填充腹部植入物的装置。它将奴隶射出的精液强行抽取，将其转化为可填充的黏稠物质，再通过管道注入连接的腹部植入物中，使腹部缓缓膨胀，持续增大。随着填充物不断注入，植入物内部压力逐渐上升，一旦达到预设的极限值，泵便会将多余填充物强行排出，以维持植入物的尺寸，使其始终保持在某个令人羞辱的饱满状态。目前研究正进行中，试图将管道延长，以便将这种精液转化后的黏液进一步注入到可填充的臀部与胸部植入物中，以实现全身的膨胀与控制。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("优生繁殖提案", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("优生学反对与下层阶级交配繁殖，但那些拥有优良基因却不幸落入下层阶级的人呢？难道不更应该将他们当作繁殖工具，为社会培育出最完美的后代吗？通过《优生繁殖提案》*，你可以提议将那些血统纯正的奴隶，强制用于孕育社会精英的下一代。*成功无法保证，部分条款与限制条件可能适用，详情请咨询你所在地的精英阶层。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("妊娠药物和分娩抑制剂", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("并非所有药物都直接作用于你的奴隶女孩。在这种情况下，促孕剂和缓孕剂会通过母亲的血液传递给未出生的孩子，以控制胎儿的生长速度。虽然对母亲来说略有不适，但缓孕药物相对无害，不过一个不情愿的母亲在意识到自己的孕期将变得更长时，可能会陷入深深的绝望与焦虑。由于孕期被延长，她的身体可能逐渐习惯这种臃肿的状态，使得分娩后腹部松弛下垂，如同被撕裂的肉体般令人作呕。而另一方面，促孕药物对母亲来说则极其危险，甚至可能危及生命。强烈建议她在整个过程之中始终处于经验丰富的医生或护士的严密监控与照料之下，否则她的身体将无法承受胎儿急速生长带来的压力，不仅会造成剧烈的生理痛苦，还会导致严重的心理创伤，甚至可能在后期妊娠时引发子宫破裂，让她的内脏和胎儿一同流泻而出，血肉模糊地散落一地。缩宫剂的作用显而易见，它们会阻止母亲进入分娩状态，从而让胎儿在母体内继续发育更长时间。然而，若过度使用这类药物，将可能导致严重的健康并发症，尤其是在分娩时，她的身体可能会突然进入剧烈的宫缩状态，迫使她仓促地将孩子生出，而她甚至连时间去脱下衣服或准备接受这种羞辱性的过程。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("有机网状乳房植入物", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种专门从药店生产的有机植入物，设计用于植入奴隶的天然乳腺组织中，以维持奴隶的乳房形态，无论她的乳房膨胀到何种程度。这是一种极其昂贵且风险极高的手术，其危险程度与植入的乳腺体积成正比。若健康状况出现恶化，接受手术的奴隶可能需要紧急进行乳房切除手术。此外，一旦植入，这种网状物便无法从乳房中安全取出。然而，彻底切除乳房则可以彻底移除植入物；因此在决定是否植入该网状物之前，必须极为慎重。一旦与乳腺组织紧密结合，这些植入物几乎无法被察觉，再加上其与自然乳房形态融为一体，常常被彻底忽视。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("人口复兴繁殖学校", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("在平均每个复兴人口主义者社会中，儿童数量庞大得令人咋舌，社会不得不想出一种极端残酷的方式去抚养他们。育种学校是政府全额资助的公立机构，专门负责将儿童残忍地培养成未来的繁殖工具。这些孩子体内的荷尔蒙水平被严苛地操控，既为了强迫他们早早进入青春期，也为了最大限度地榨取他们的生育能力。一旦某届学生达到性活跃的阶段，男孩和女孩便被强行配对，进行彻彻底底的身体探索与侵犯。处女膜在毫无反抗的情况下被撕裂，女孩们几乎毫无例外地迅速怀孕，通常还是双胞胎甚至更多。这些配对，或在女性数量超过男性时形成小组，被强迫维持在一起，组成类似家庭的照顾单位，以确保她们能持续生育。女孩们被不断灌输对母性的狂热崇拜，甚至被教导要主动迎合和享受被强奸的快感；而男孩们则被洗脑，认为他们有神圣的职责去骑上任何非怀孕的奴隶女孩，疯狂地强奸她们，直到她们的子宫被彻底填满。自由女性被一再告诫要远离这些学校，以免被成群的青少年像猎物一样围捕、剥光、强奸，甚至集体轮奸。尽管学校的管理层对那些热衷于强奸的癖好者表示某种程度的默许，甚至鼓励他们制造“强奸婴儿”，但这种行为却给那些天真懵懂的学生树立了极其恶劣的榜样，可能导致她们在将来的生活中被任意强奸、任意怀孕，成为生育机器的一部分。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("奴隶生育", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push(`谈到繁殖你的奴隶时，一个人必须问自己："我想要一个孩子，还是想要让她怀孕到几乎无法再骑在我身上？"`);
	r.toNode("div");
	r.push("在正常情况下，奴隶很可能从一次怀孕中生下一个孩子，但通过一些促进生育的方法，这个数量很容易被提高。虽然每种生育促进剂只会增加一个额外卵子的机会，但结合使用这些治疗方法会产生累积效果，大大增加多胎的可能性。然而，必须谨慎，因为奴隶的身体只能在一定范围内承受多个孩子，否则可能会出现并发症。过度使用生育促进剂可能导致流产、胚胎被丢弃，甚至奴隶死亡。");
	r.toNode("p");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("生育混合剂", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("一种简单的饮食配方，旨在促进排卵。有生育能力的奴隶会不自觉地渴望大量的精液注入她们的阴道，一旦她们屈服于诱惑，很可能会发现自己肚子中怀有双胞胎甚至三胞胎。");
	r.toNode("div");

	return f;
}, "Mods");

App.Encyclopedia.addArticle("繁殖者饮食配方", function() {
	const f = new DocumentFragment();
	const r = new SpacedTextAccumulator(f);
	r.push("说到奴隶繁殖，自然受孕的概率对于你的利润来说实在太低了。《育种者饮食配方》是提升奴隶生育能力*和性能力的最终成果。精子将存活更久、游动更狂暴，仿佛在体内冲破一道道阻碍，直奔卵子而去；受精后卵子将毫不犹豫地嵌入子宫壁，如同被强迫般迅速着床，而怀孕的每一个阶段都充满力量与血腥的挣扎，母体的子宫如同一个充满饥饿与渴望的牢笼，紧紧包裹着不断膨胀的胎儿。这种饮食调整能确保你的奴隶们会成为一群高生育率的个体，否则", App.Encyclopedia.link("money", "Money", "yellowgreen"), "back!**");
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
		App.Events.addNode(f, [App.Encyclopedia.link("模组概述/妊娠模组", "Mods/Pregmod")], "div");
	}
	App.Events.addNode(f, ["Catmod:", App.UI.DOM.generateLinksStrip([App.Encyclopedia.link("详情", "Catmod"), App.Encyclopedia.link("Lore", "Catgirls")])], "div");
	App.Events.addNode(f, ["特种部队模组：", App.UI.DOM.generateLinksStrip([App.Encyclopedia.link("详情", "特别部队")])], "div");
	App.Events.addNode(f, ["安全扩展模组：", App.UI.DOM.generateLinksStrip([App.Encyclopedia.link("详情", "安全扩展"), App.Encyclopedia.link("Battles")])], "div");

	if ((V.pedoMode === 0 && V.ui === "start") || V.pedoMode) {
		r.push(App.Encyclopedia.link("萝莉模式"));
		r.push(App.Encyclopedia.link("萝莉与自由城市"));
	}
	r.push(App.Encyclopedia.link("童年生育诱导NCS"));
	r.push(App.Encyclopedia.link("FCTV"));
	r.push(App.Encyclopedia.link("FCTV接收器"));
	r.push(App.Encyclopedia.link("繁殖者饮食配方"));
	r.push(App.Encyclopedia.link("生育混合剂"));
	r.push(App.Encyclopedia.link("生育年龄"));
	r.push(App.Encyclopedia.link("奴隶生育"));
	r.push(App.Encyclopedia.link("男性生育能力"));
	r.push(App.Encyclopedia.link("超级生育药物"));
	r.push(App.Encyclopedia.link("早熟性成熟"));
	r.push(App.Encyclopedia.link("Hyper-Pregnancy"));
	r.push(App.Encyclopedia.link("玩家怀孕"));
	r.push(App.Encyclopedia.link("妊娠生成器"));
	r.push(App.Encyclopedia.link("分娩与剖腹产"));
	r.push(App.Encyclopedia.link("人工授精"));
	r.push(App.Encyclopedia.link("妊娠药物和分娩抑制剂"));
	r.push(App.Encyclopedia.link("Bioengineering"));
	r.push(App.Encyclopedia.link("Cloning"));
	r.push(App.Encyclopedia.link("Surrogacy"));
	r.push(App.Encyclopedia.link("卵子移植"));
	r.push(App.Encyclopedia.link("摇篮劫匪"));
	r.push(App.Encyclopedia.link("孵化设施"));
	r.push(App.Encyclopedia.link("人口复兴繁殖学校"));
	r.push(App.Encyclopedia.link("优生繁殖提案"));
	r.push(App.Encyclopedia.link("Inflation"));
	r.push(App.Encyclopedia.link("灌肠和强迫喂食"));
	r.push(App.Encyclopedia.link("腹部植入物"));
	r.push(App.Encyclopedia.link("宫颈微泵过滤器"));
	r.push(App.Encyclopedia.link("有机网状乳房植入物"));
	r.push(App.Encyclopedia.link("Inbreeding"));
	App.Events.addNode(f, ["Pregmod:", App.UI.DOM.generateLinksStrip(r)], "p");

	return f;
});
