// cSpell:ignore Bhalwi, al-sham, asmik, qalbik, abna, Sakhmat, damkun
// cSpell:ignore Feight, Quati, SCFC, Jens, entlemen

App.Encyclopedia.addArticle("Lore", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "预留给背景文本的后续空间", ["note"])], "p");
	App.Events.addNode(f, ["在下方选择更具体的条目："], "div");
	return f;
}, "Lore");

App.Encyclopedia.addArticle("Money", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("数字货币在过去二十年里取得了令人震惊的发展。从那些管理混乱、充满极端意识形态、运营彻底失败的实验——这些实验的崩溃引发了长达数年的公众愤怒与怀疑——它们如今已经彻底蜕变，成为一种极端可靠、极端稳定的交换工具。技术细节对所有人来说都不重要，除了那些研究经济的学者，因为它们通过极端广泛的多样化和极端巧妙的设计，已经变得极端可靠、极端稳定。在旧世界如此多的货币彻底崩溃、彻底失效、彻底沦为废纸的背景下，数字货币终于，彻底地，开始主导整个世界的商业，彻底取代一切旧的、腐败的、失败的货币体系。");
	r.toNode("div", ["note"]);

	r.push(`构成自由城市得以运转的交换单位的多样化资产组合，通常被称为“信用点”，印刷时以 ¤ 符号表示。对于一种基本货币单位而言，它的价值异常高，但大多数自由城市中极端的财富集中使这成为特点而非缺陷。估算其价值极其困难，因为商品和服务的价值在各自由城市之间差异巨大，而在任何特定自由城市与周边旧世界之间差异甚至更大。`);
	r.toNode("p", ["note"]);

	r.push("跨越漫长时间跨度的购买力直接比较往往是不科学的。此类比较通常依赖于将货币与某种商品或一篮子商品挂钩，忽略了历史上商品和服务价值的持续变动。对于¤的历史价值，一位负责任的经济学家最多只能给出一个范围。取决于作为索引的商品，2037年的¤可以被论证为价值在三十到数百美元之间。");
	r.toNode("p", ["note"]);

	r.push(`— St. Croix, 玛丽安，《数字货币：综述》，`, App.UI.DOM.makeElement("span", "《经济学杂志》，2037年3月", ["note"]));
	r.toNode("p", ["note"]);
	return t;
}, "Lore");

App.Encyclopedia.addArticle("Food", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("军队行军靠的是填饱肚子。同样，生态建筑没有给养便无法运转。");
	r.toNode("div", ["note"]);
	r.push("请扩充这段内容。我不擅长写设定。—— DCoded");
	r.toNode("div", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("自由之城的疾病", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("鉴于最近一些危言耸听的言论，医学界是时候澄清有关疾病的说法了。");
	r.toNode("div", ["note"]);

	r.push("在21世纪期间，疾病与疾病治疗手段并驾齐驱地变得越来越强大。新的疾病媒介、抗生素耐药性，甚至恶意工程学共同作用，使传染性病原体更加顽固。然而医学也取得了进步，分布式制造技术和基因测序让定制药物广泛普及，只要有钱就能获得。");
	r.toNode("p", ["note"]);

	r.push("这听起来像是平衡。然而在旧世界，病菌似乎正在占上风。预期寿命正逐渐回落到抗生素出现前的水平。与此同时，在自由城市，医学正", App.Encyclopedia.link("nymphomania:", "Nymphomania"), "更好的医疗保健和现代医学的普及几乎已经消除了疾病作为日常困扰的问题。");
	r.toNode("p", ["note"]);

	r.push("如果你想得到简单的建议，那就是：在自由城市中，裸背操你的奴隶，但如果你去旧世界，记得戴套。");
	r.toNode("p", ["note"]);

	r.push("— Dodgson, Jane Elizabeth,", App.UI.DOM.makeElement("span", "《自由城市医学今日》，2032年3月25日", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("自由城市正义", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("自由城邦并非无法无天。");
	r.toNode("div", ["note"]);

	r.push("所有城市共同遵守的唯一法律是合同的执行。有些城市对其他领域有有限的监管，但总的来说，唯一可获得的正义只在合同被违反时才会出现。");
	r.toNode("p", ["note"]);

	r.push("不同的城市对处理犯罪行为这一显而易见的问题采取了不同方法，而在旧世界，犯罪行为并不违反任何传统契约。最常见的做法是要求每个人与住所和工作场所的所有者签订合同，承诺在那里不犯罪。这样一来，在旧世界本属谋杀的行为，就成了违反与房东所签合同的违约行为——合同规定不得在他的地产上杀人，一旦违反，将面临极其残酷的惩罚，包括被撕裂的肉体、被割断的四肢、被泼洒的血浆与体液，以及无法想象的羞辱与折磨。");
	r.toNode("p", ["note"]);

	r.push("对此类行为的惩罚通常由财产所有者自行想象，甚至可能包括对租户身体的残酷折磨和羞辱。由于法官、陪审团和狱卒的传统角色都集中在一个人手中，城市里的富有权贵对其租户拥有的个人权力比七个世纪前的大封建领主以来的任何人都大，他们可以随意支配、虐待甚至凌辱自己的租户，仿佛这些租户只是他们私有财产中的一件物品。");
	r.toNode("p", ["note"]);

	r.push("— 托尔斯泰因， Jens 学习，", App.UI.DOM.makeElement("span", "现代自由主义天堂，2032年3月25日", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("现代肛门", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("随着奴隶制的回归，现代对异性肛交的接受程度和发生频率只增不减。");
	r.toNode("div", ["note"]);

	r.push("造成这种情况的原因有很多。首先且最明显的是，现在许多男性拥有女性，因此可以支配性关系，这使得一种一直吸引许多男性的性行为变得流行起来。其次，自由城市极其放纵的文化使奴隶主之间在性方面的堕落程度上展开了持续的竞争；自愿//不//以所有可能的方式使用奴隶被视为不寻常，甚至有些保守。第三，将一些天生没有阴道的人指定为女性性奴隶，使得所有奴隶，无论其生理特征如何，都普遍使用共同的器官成为标准。");
	r.toNode("p", ["note"]);

	r.push("最后，如今常见的奴隶饮食的发展也起到了作用。这种标准的奴隶营养液除了为奴隶提供平淡无味、略带催情效果的营养外，还是一种精心设计的流质饮食，几乎能完全阻止可能干扰此类性行为的正常消化过程。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶时尚", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("我叫丹妮·迪门，今天来这里谈谈你奴隶们的衣服。");
	r.toNode("div", ["note"]);

	r.push("我们来把它细分成类别，好吗？");
	r.toNode("p", ["note"]);

	r.push(App.UI.DOM.makeElement("span", "首先，给你的不听话的母狗准备衣服。", ["bold"]), "我们必须让他们难受透顶，对吧？最老套却最有效的手段，就是奴隶装，有时也被称为束缚带。这种衣服能让她的身体呈现出一种令人垂涎的性奴姿态，同时让她每一分每一秒都感受到难以忍受的痛苦。你也可以选择全套乳胶服饰，那种紧贴肌肤的材质会让她彻底沦为你的傀儡，完全依赖你随心所欲的折磨。至于插头，那是用厚重的皮革制成的，内侧装有专门针对她每一个孔洞的仿制阴茎——我指的是每一个，包括她最私密的部位。这些玩意儿特别适合用来彻底驯服一个婊子，让她在痛苦中学会更好地接受你的阴茎，甚至主动乞求你的插入！不过，我得提醒你一句：如果你想要她那些孔洞保持紧绷，那可就不是一个明智的选择了。最后是束腰，那种紧紧勒住她身体的束缚，会让她的生活变得无比艰难，但对一个想要彻底臣服于你的人来说，这正是最好的磨练。", App.Encyclopedia.link("rebellious", "从叛逆到忠诚", "orangered"), "小婊子，对吧？束腰也许能让那腰围变窄。不过算了，还是说说我最喜欢的部分吧。");
	r.toNode("p", ["note"]);

	r.push(App.UI.DOM.makeElement("span", "其次，为你的优质库存配上漂亮的服装。", ["bold"]), "These clothes will keep your good slaves happy. You know, women out in the old world still wear attractive lingerie UNDER clothing? Absurd. It's lovely on its own. If you're looking to be a bit more fun and a bit less classy, go for string lingerie instead. You could even let her choose her own slutty outfits; watching livestock dress itself is always good fun. When you can afford proper slutty jewelry, who needs clothes? I suggest accenting heavy piercings with this. For your hookah fanatics and decadent harem masters, there's sheer gauze. Makes even a clumsy girl look like she's dancing to a zither.");
	r.toNode("p", ["note"]);

	r.push("最后，贞操带。很难归类。不同的女人对前门被锁的反应各不相同。这取决于后门有多少往来，我发现。");
	r.toNode("p", ["note"]);

	r.push("——范迪门，D. C. G.，", App.UI.DOM.makeElement("span", "自由城市时尚（FCF），2032年3月", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶婚姻", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("奴隶之间的婚姻是奴隶文化中在历史上各个奴隶社会之间差异最大的方面之一。许多社会完全禁止它，认为它是煽动叛乱的根源。另一些社会允许它，但几乎不赋予其法律效力。还有少数社会甚至违背奴隶主的意愿，给予它一些有限的保护。");
	r.toNode("div", ["note"]);

	r.push("大多数自由城市都处于这种中间状态。许多奴隶主觉得让奴隶建立甚至正式确立长期关系非常有趣。奴隶妻子们通常被允许共处一室，挤在狭小的房间里，一同劳作，有时甚至可以享有某种程度的性专属性——但这种专属性往往只是表面的，因为她们的身体和欲望最终仍属于主人。当然，将这些奴隶妻子成对地卖入妓院，让她们在肮脏的床榻上被轮番糟蹋，也是极为常见的事情。");
	r.toNode("p", ["note"]);

	r.push("迄今为止，自由城市中没有任何一座为奴隶婚姻提供过真正的法律保护。奴隶主可以随意通过买卖拆散奴隶妻子，没有任何限制。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The Ejaculate Market", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("乐趣有代价。");
	r.toNode("div", ["note"]);

	r.push("理解这一点，是理解自由城市中某些新兴市场的唯一途径。这句格言常受到那些对现实一无所知之人的批评，但它无非是说，享乐是一种可以像其他任何商品或服务一样被买卖的东西。如今，那些充满异域风情、令人垂涎的娱乐市场，比以往任何时候都更加开放，人们可以随意购买和交易各种令人兴奋、刺激甚至羞辱的体验，从最隐秘的角落到最公开的场所，无所不包。");
	r.toNode("p", ["note"]);

	r.push("在这一背景下，才能真正理解精液市场的形成。在旧世界，精液用于人工授精的市场早已繁荣多年。然而，在自由之城，如今精液以惊人的数量和低廉的价格被出售，显然其用途已远远超出了单纯的授精。精液在营养上微不足道；虽然它曾被用于某些美容目的，但和其他所有天然化妆品一样，早已被人工合成产品所取代。唯一合理的解释是，许多自由之城的市民对将奴隶与大量精液相结合的场景感到无比兴奋，甚至视其为一种令人愉悦的娱乐方式。");
	r.toNode("p", ["note"]);

	r.push("轶事比比皆是。一些奴隶主声称，在奴隶知情的情况下将其作为膳食添加剂使用，会额外增加一层堕落和性奴役，同时让这些不幸者习惯于口交。");
	r.toNode("p", ["note"]);

	r.push("— Editorial,", App.UI.DOM.makeElement("span", "《自由城市每日经济报告》，2031年10月13日", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Gingering", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与许多传统畜牧术语一样，“灌药”一词在自由城市中的含义正慢慢偏离其在旧世界的原始定义。在畜牧业中，尤其是马匹养殖中，灌药是一种几近绝迹的做法：将一种刺激性化合物（传统上为姜，因此得名）置入动物身体的某个孔洞内，通常是肛门，目的是让动物因不适而高抬脚步、精神抖擞，总体上表现得精力充沛。尽管有时会在展示和比赛中使用，但通常的用途是让动物在出售时显得更有价值。");
	r.toNode("div", ["note"]);

	r.push("在自由之城，‘姜化’逐渐指代对奴隶进行任何下药或其他暂时性处理，好让她显得更有价值。对于驯服得不好的奴隶，兴奋剂和抑制剂都很常见。这些药物可用来让抗拒的奴隶显得没那么", App.Encyclopedia.link("rebellious,", "从叛逆到忠诚", "hotpink"), "或者一个更惊恐的奴隶", App.Encyclopedia.link("trusting,", "Trust", "mediumaquamarine"), "当然，这并不可靠。");
	r.toNode("p", ["note"]);

	r.push("有时也会采用更传统的打蜡方法。许多新奴隶在给予肛门刺激物以缓解不适区域时，自然会露出臀部。奴隶市场的新手可能会误以为这是性放纵，但很少有经验丰富的经纪人会被误导，这也是为什么很少有经验丰富的经纪人真正反对打蜡。");
	r.toNode("p", ["note"]);

	r.push("有些市场试图根除这种做法，但大多数市场并不在意。人们普遍接受这是奴隶贩子可以接受的小把戏，是买卖双方之间理所当然的较量。在一些地区，卖家如果不给自己的“人货”做点手脚，甚至会被认为是懒惰，甚至是侮辱：这剥夺了买家运用自己的聪明才智去发现对方到底动了什么手脚的机会，甚至可能暗示卖家在更重要的事情上也毫不上心。最后，自由城中许多人也许会问，哪个称职的奴隶贩子会心甘情愿地错过这样一幅令人愉悦的景象：有人刚刚将涂满姜油的指头粗暴地插进女孩的肛门，她因不适而剧烈地扭动、蹦跳，甚至呻吟不止。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Dyes", function() {
	const approvedDyes = ["炽烈的红色", "霓虹绿色", "霓虹蓝", "霓虹粉", "铂金色头发", "深棕色", "brown", "auburn", "black", "blonde", "blue", "burgundy", "chestnut", "chocolate", "copper", "ginger", "golden", "green", "grey", "hazel", "pink", "red", "blue-violet", "purple", "暗紫色", "海绿色", "green-yellow", "深蓝色", "纯黑", "silver"];
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push(`对每位注重时尚的公民和奴隶主来说都是好消息：你的奴隶的发色不再必须从当局批准的单调颜色中挑选：${toSentence(approvedDyes)}。`);
	r.toNode("div", ["note"]);

	r.push(`今天，我们自豪地宣布，我们的，自由城市染料部研发团队，发现了140种全新且令人兴奋的方式，为您的奴隶的首都头发上色。<a class="link-external" target="_blank" href="https://www.w3schools.com/colors/colors_names.asp">详尽的列表</a>中包含所有可用颜色的名称，即将向公众发布。`);
	r.toNode("p", ["note"]);

	r.push(`请留意，当你订购定制染发剂时，你的描述必须非常精准。准备、混合和运输过程完全由机器自动完成。你可以在颜色名称中加入空格，例如，“深紫色”会被处理成“深紫色”。务必在描述的最开始就明确写出你想要的颜色。“深紫色带有银色高光”是一个清晰且准确的描述。避免使用任何过于奇特或复杂的词汇。比如“奇怪得离谱的颜色带着一丝红色调”这种描述，你最终可能会得到一头火红的头发。我们的猜测能力有限，无法做到百分百精准。`);
	r.toNode("p", ["note"]);

	r.push("我们也希望在不久的将来把适用范围扩展到体毛甚至皮肤。");
	r.toNode("p", ["note"]);

	r.push(`- Free Cities Dyes Department R&amp;D, "Announcing exciting Dyes of the Future,"`, App.UI.DOM.makeElement("span", "新闻发布会，2037年1月7日", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("新罗马", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push(App.UI.DOM.makeElement("span", "SCFC", ["note"]));
	r.toNode("div", ["note"]);
	App.Events.addNode(t, [`——自由城护肩铭文；“自由城的奴隶主与公民”`], "div", ["note"]);

	r.push("在自由之城，罗马再现。");
	r.toNode("p", ["note"]);

	r.push("无论是过去还是现在，都没有哪个民族像罗马人那样对现代社会产生如此深远的影响。作为回报，自由城邦对罗马人的效仿，比罗马时代以来的任何其他社会都更为深刻。从那个富有创新精神、贪婪成性且极度放纵的民族流传下来的各种文字——无论宏大还是卑微——来看，罗马人似乎很可能会认可他们的后代。");
	r.toNode("p", ["note"]);

	r.push("对于那些被带到自由之城、被奴役、被当作女性对待、并被要求以女性身份行事（否则将受到严厉惩罚，有时甚至会进行性别重置手术，但多数情况下不会）的拥有XY染色体的人来说，这些精细的历史类比可能已经无从理解了。在自由之城中，重新定义性别是常见的现象：被穿透者被视为女性，而进行穿透者被视为男性。这种性别定义的出现，极有可能是为了让市民能够尽情享受奴隶社会在性方面所提供的各种乐趣，而无需重新审视自己的性身份。这与罗马的性道德并不完全相同，但罗马人是最接近的先例。");
	r.toNode("p", ["note"]);

	r.push("这套新兴且不断演变的性价值观体系并未让公民彻底摆脱所有期待。恰恰相反，许多人发现它与旧世界的道德规范一样严苛，只是表现形式不同。例如，一位天生异性恋的女性城邦主若与阳刚的奴隶进行普通的性交，通常会发现自己被质疑力量与才智，仅仅因为她允许这些奴隶进入她的身体，将阴茎插入她的阴道，让她承受奴隶的性侵犯。她的身体被支配，她的意志被贬低，而这一切仅仅是因为她允许自己被奴隶所占有。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("封建主义的回归", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("凭借董事会与F-8生态建筑城合法行政领主威廉一世国王陛下授予我的权力，我宣布你为骑士，并授予你拥有两名奴隶的权利、每月六百信用点的津贴、一单位生态建筑城股份，以及佩戴贵族纹章的权柄……");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "— 菲利克斯二世·冯·费格特伯爵，2032年骑士授勋仪式记录", ["note"])], "div", ["indent"]);

	r.push("Once thought to have been a relic of an ancient, less enlightened time, the simultaneously decentralized and individual-focused corporate power structures of the Free Cities has led to the return of feudal power structures. For many arcologies, this has simply occurred without attention or fanfare, as increasingly serf-like underclasses accept the domination of ever-more-powerful executives and elites; some arcologies, such as F-8, 已经显现出完整的、复杂的新社会体系，涉及'国王'与'皇帝'，一切法人权威皆源于他们。");
	r.toNode("div", ["note"]);

	r.push("最初，一个人自封为自由城市的绝对‘皇帝’的想法显得荒谬，甚至极权，第一批自由城市的小国君主遭到了嘲弄。然而，这种嘲弄的语气似乎已迅速从自由城市的流行文化中消退，很可能是因为人们意识到，新的‘帝国’权力结构会给采纳它们的巨构城市中的富人和精英带来诸多好处。");
	r.toNode("div", ["note"]);

	r.push("不仅仅富有，新封建主义或新帝国主义摩天大楼的精英们自称为“男爵”和“伯爵”，不仅在经济上，而且在社会地位上都凌驾于普通大众之上，给予那些在董事会拥有席位或投资摩天大楼股票的人相对于他们不幸的下属的物理优势。对普通公民而言，结果最终是一样的，因为无论他被称为农奴还是公民，工厂工人仍然是农民。但对摩天大楼中富有的、与众不同的精英而言，这种新的封建主义创造了一长串头衔和成就供他们争夺，形成了一种奇特的新文化，在这种文化中，年轻的高管们彼此竞争，以争取“国王”们的关注，希望有一天能获得新帝国贵族精英阶层所感受到的无限声望。");
	r.toNode("div", ["note"]);

	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "div", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("赤裸、赤足、怀孕", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("...无助、文盲、依赖他人...");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["——匿名奴隶主，谈理想女人"], "div", ["indent", "note"]);

	r.push("必须承认，21世纪初一些社会正义倡导者最激进的言论，如今在自由城市中正被彻底实现。到访某些臭名昭著的生态建筑群的游客，会亲眼目睹某些男人如何肆意虐待、羞辱并彻底掌控他们所拥有的女人。每一个极端厌女的主张，都有自由城市的奴隶主将其残酷地实践到极致，用血肉之躯验证那些荒谬的理论。");
	r.toNode("p", ["note"]);

	r.push("然而，20世纪社会运动催生的近期反动思潮，与传统主义相比简直相形见绌。21世纪初的反动派或许曾迫不及待地采取过一些极端立场，但若要回归传统价值观，真正的传统主义者已证明自己是无可争议的大师。确实存在不允许任何自由女性进入的生态建筑。作者建议，任何倾向于将此类生态建筑奉为评判其他一切之极端标准的人，都应先参观一下那少数几个不允许任何自由女性进入的生态建筑，", App.UI.DOM.makeElement("span", "以及", ["note"]), "也不允许使用任何种类的避孕措施。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("塞赫迈特之子", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("以沙姆之爱，你的名字即你的心，萨克麦特之子，你们的血。（以太阳之名，我攫取你的心；塞赫麦特之子掌握着你的血。）");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— 甘露，未知作者"], "div", ["indent", "note"]);

	r.push(`被一位著名生态建筑所有者描述为“新世界中恐怖主义的逻辑延续”的塞赫麦特之子，是一个全球恐怖组织，以残暴和全球打击能力臭名昭著。该组织由埃及一个相对小众的猫崇拜教派领袖夸蒂·伊本·马利克于2018年成立，因夺取撒哈拉沙漠中最早的生态建筑群之一并用血腥手段抵御旧世界维和部队多次入侵而臭名昭著。伊本·马利克于2024年被埃及政府成功暗杀，但塞赫麦特之子顽强地未被逐出沙漠据点，反而利用生态建筑群的资源，将其势力和教义扩展到全球舞台，甚至在多个地区制造了大规模的屠杀和恐怖事件。`);
	r.toNode("p", ["note"]);

	r.push(`他们采用小组战术，并频繁对生态建筑所有者发动叛乱行动，这使他们与自由之女被相提并论，但这种比较是错误的。自由之女是一个受意识形态驱动的反奴隶组织，而之子早已抛弃了任何意识形态的束缚，转而采用残暴而务实的恐怖主义手段，其唯一目标就是扩张自身权力；塞赫麦特小组经常使用奴隶作为步兵和自杀式炸弹袭击者，但他们的主要招募对象是生态建筑及旧世界国家中的贫穷者与被压迫者。之子的基本教义认为，旧世界是被那些富有、放纵的财阀所摧毁的，这些财阀逃离了他们失败的国家，躲进生态建筑之中，在他们所毁灭的世界崩塌之际，依旧沉溺于奢华放纵的生活，而让“普通民众”在他们身后饿死。这一简短的信条吸引着来自世界各地心怀不满的人们，之子在互联网上有着极为活跃的存在，其地下小组几乎活跃在每个旧世界国家的每个角落。`);
	r.toNode("p", ["note"]);

	r.push("塞赫麦特之子能够提供精良的制造武器与严苛的训练，并且愿意向任何愿意将生命献给橙色太阳的人提供这些，这使他们极其危险。之子们抓住每一个可能的机会去扩张他们的财富与权力，经常对知名公众人物发动冷血的暗杀，用残忍的手段破坏关键设施，并在脆弱地区煽动混乱与动荡，其目的往往是在这些地区彻底失控后，趁机介入并强行夺取权力。与许多规模较小的恐怖组织不同，之子们训练出的新世界中最致命的杀手与打手，他们身处于炽热的沙漠巨构中，几乎完全躲过了旧世界国家与巨构建筑所有者的掌控。任何负责任的巨构建筑所有者都应认清塞赫麦特之子所使用的橙色太阳标志，并小心避免暴露自身的任何弱点。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("顶峰", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("大师从不会像女班长那样狠狠地揍我，她还会更狠地……");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— 匿名奴隶"], "div", ["indent", "note"]);

	r.push("最安全的奴隶社会是严格分层的奴隶社会。那些富有创新精神的自由城市奴隶主正小心翼翼地将他们的奴隶区分开来，确保那些受宠的奴隶被安置在他们与成群低等奴隶之间，形成一道缓冲。这是最古老、最可靠的领导原则之一，它确保了日常的指挥、纠正和折磨都由下层的奴隶主来执行，而真正的奖赏与规划却始终掌握在顶层奴隶主手中。当性被引入这一制度时，这意味着许多自由城市的奴隶，可以说，既可以从上头得到满足，也可以从下头获得快感，两头都尝尽滋味。");
	r.toNode("p", ["note"]);

	r.push("对于有才华且勤奋的奴隶来说，可能会有巨大的优势。在旧世界，犯罪、战争、自然灾害和简单的匮乏往往毫无区别地打击着", App.UI.DOM.makeElement("span", "智力", ["cyan"]), "技能或力量。在一个规划周密的生态建筑中服役的真正优秀个体，能够晋升到相当可观的地位", App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "并凭借自身优点获得权力。然而，把奴隶制的现实过度浪漫化是愚蠢的，因为所有晋升都完全取决于主人的一时兴起。对于不幸被反复无常的主人拥有的女孩来说，才华可能微不足道，她们的肉体和灵魂都任由主人摆布，哪怕是最微小的反抗也会招致残酷的惩罚。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("底层", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("今天是公务员，明天是妓女，下个月就是 glory hole 贱人。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— 匿名奴隶"], "div", ["indent", "note"]);

	r.push("处于自由城等级体系顶端的奴隶，其生活水平远高于旧世界的普通自由公民。然而，底层的奴隶则不然。随着自由城重新定义何以为人，它们对那些被排除在新标准之外的人可能极其冷酷。");
	r.toNode("p", ["note"]);

	r.push("自由城市的“荣耀洞”也许是现代奴隶制黑暗面最赤裸裸的体现。在旧世界，荣耀洞大多只是人们脑海中的性幻想，即便在现实中存在，也仅限于某些隐秘的性亚文化圈子。然而在自由城市，荣耀洞不仅真实存在，而且随处可见，几乎成为街头巷尾的常态；更令人不寒而栗的是，这些“住户”几乎从无选择的余地，他们被强行塞入其中，被迫承受着无尽的羞辱与折磨，身体被撕裂、血液和体液在洞中流淌，无人问津，只沦为他人欲望的泄洪口。");
	r.toNode("p", ["note"]);

	r.push(" Glory holes（ glory hole）和奴隶妓院之间存在着共生关系，任何拥有满是娇惯妓女的妓院却声称不拥有游戏厅就拥有道德优势的自由城市奴隶主，都在忽视现实。事实上，所有的奴隶妓院都得益于游戏厅的存在。毕竟，每个自由城市中的奴隶妓女都清楚，如果她没有达到主人的标准，游戏厅就成为了一种从她身体中榨取价值的方式。由于奴隶们知道总有更差的替代选择——即使不是现在的主人，也可能是其他主人——每个奴隶妓院的奴隶都会更加努力地工作。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("人体之纯洁", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("二十世纪的优生学家并没有错，他们只是没有正确的工具。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Anonymous"], "div", ["indent", "note"]);

	r.push("高品质的自由城奴隶身体异常健康。这并不令人意外：一群被精心挑选的美貌人类，享用着完美的饮食，被迫进行高强度的锻炼，接受最先进的医疗照顾，同时被彻底禁止沉溺于任何非性相关的放纵行为，他们的身体状况自然达到了令人惊叹的极致。然而，这种极端控制所带来的文化冲击却难以预料，甚至令人不安。");
	r.toNode("p", ["note"]);

	r.push("在21世纪初，各种运动此起彼伏，为自由城市的身体纯净理念奠定了基础。左翼反文化健康运动在一个允许其追随者彻底控制某些成员身体摄入的环境中找到了广阔的试验场。在光谱的另一端，一些历史悠久的反动团体趁机试验他们长期酝酿的非种族性纯净理论。最后，许多信奉某种纯净规范的宗教或极端道德原教旨主义者，如今掌握了一批任其摆布的俘虏，他们可以随意施加羞辱、支配和折磨。");
	r.toNode("p", ["note"]);

	r.push("自由城市中，成千上万场毫无预兆的实验正在秘密进行，试图揭示真正塑造理想人类的要素；无论人类整体对其道德持何种看法，都难以否认，我们作为一个整体，必将从这些实验中获得巨大好处。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("建立在植入物上的世界", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("奴隶越早开始使用高级生长激素，越好。毕竟，好看的植入物是一个比例问题。女孩的天然乳房越大，她能植入的尺寸也越大，而不会显得滑稽。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["——自由城邦的标准外科建议"], "div", ["indent", "note"]);

	r.push("在自由城市中，最激烈的意识形态分歧之一便是围绕植入物的争论。几乎所有自由城市的弧形都市里，都能看到奴隶身上隆起的乳房和其他各种植入物，但也有部分地方的主人坚持只使用天然未经改造的奴隶，甚至有极端分子狂热地推崇植入物的普及，以至于几乎每个奴隶都满身植入物，如同被机械与肉体强行融合的怪物。这种分歧在某些地区引发了极其血腥的冲突，人们在街头巷尾互相辱骂、殴打，甚至用刀剑互相残杀。如果自由城市的文化继续沿着这条道路发展，未来某一天，因植入物问题而爆发的极端分子之间的暴力冲突，将成为自由城市历史中不可避免的一幕。");
	r.toNode("p", ["note"]);

	r.push("无论如何，植入物医疗技术自21世纪初以来并未取得巨大进展。绝大多数植入物仍然是水袋式或硅胶式，其中硅胶因其更佳、更逼真的手感而普遍更受青睐。在更为极端的尺寸上，人们会使用各种基于液体的设计，聚丙烯线植入物重出江湖，而更新型、可填充的自适应植入物也变得越来越常见。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶作为商品", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("这里我们为产奶户准备了一件好货色");
	r.toNode("div", ["note"]);
	r.push("女士们先生们，这里有一头上好的奶牛供你们享用");
	r.toNode("div", ["note"]);
	r.push("谁愿意给我一万 ¤？");
	r.toNode("div", ["note"]);
	r.push("出价一万¤，现在一万零五，");
	r.toNode("div", ["note"]);
	r.push("现在一万零五百，你愿意出到一万一千吗？");
	r.toNode("div", ["note"]);
	r.push("三十二岁，乳头大小如同银元。");
	r.toNode("div", ["note"]);
	r.push("一万一千¤出价，一万一千，一万一千？");
	App.Events.addNode(t, ["— 自由城市拍卖商"], "div", ["indent", "note"]);

	r.push("在奴隶制历史的不同时期，奴隶曾几乎等同于、甚至在某些情况下高于最低等的自由公民，也曾几乎低至、甚至低于最有价值类别的动物牲畜。哪一种会成为自由城市的常态尚待观察；有些生态建筑体现了其中一种做法。少数生态建筑同时采用两种标准以及介于两者之间的标准。");
	r.toNode("p", ["note"]);

	r.push("然而，当下正是奴隶市场供应极为充足的时期。旧世界许多社会的彻底崩溃，以及各地持续不断的战争与冲突，使得大量战俘、奴隶与异教徒源源不断地被送上拍卖场，奴隶的价格也因此跌至历史的最低点。虽然许多奴隶主对他们的“财产”尚算仁慈，但这种善待并不是出于经济考量，而是来自一种更为隐晦的动机。在自由城市中，既没有法律强制要求善待奴隶，也没有经济上的必要性将他们与牲畜区分开来，因此，许多市民觉得，何必自讨苦吃？将女性奴隶绑在特制的产奶装置上，任由她们的乳房被铁链锁住、奶头被金属环贯穿，日复一日地挤奶，直到她们的乳头溃烂流脓；或者给奴隶注射过量的生长激素，让他们在极度痛苦中疯长，皮肤因激素的侵蚀而浮肿溃烂，肌肉暴起如野兽般扭曲，这些令人作呕的“进步”在自由城市看来，不过是人类本质的一次残酷重构。他们正在将“何以为人”这个原本清晰的概念，逐步碾碎，重塑成一个更冷酷、更无情、更野蛮的形态。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶制与身体理想", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("布鲁丁如是说：");
	r.toNode("div", ["note"]);
	r.push("人人必须努力");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Anonymous"], "div", ["indent", "note"]);

	r.push("奴隶制大规模重新引入所带来的医疗影响，与二十年前人们可能预测的完全不同。在对自由城市文化趋势的这项审视中，医学并非我们的主要关注点，但简要看看那些令人震惊的医疗结果，对于理解其中一些社会潮流至关重要。到二十世纪下半叶，人类大多数已经达到如此富足的状态，以至于过度带来的健康危险远大于匮乏所带来的健康危险。");
	r.toNode("p", ["note"]);

	r.push("在现代记忆中，这是第一次，人们——奴隶——在自由城市中，以大量人数正在做医生建议他们做的事。管理得当的奴隶饮食合理、定期锻炼，并且不吸烟、不饮酒、不做娱乐性药物。这些简单但革命性的变化意味着，价值更高的奴隶阶级平均而言比人类历史上任何群体都更健康。");
	r.toNode("p", ["note"]);

	r.push("自然地，恋物癖、竞争心和闲暇相互交织，在自由城市中造就了奴隶训练方面不断升级的身体攀比。拥有健美肌肉的个体已变得非常常见，运动能力的壮举与性方面的成就被并列提及，毫无区别。生态建筑所有者最", App.Encyclopedia.link("devoted", "从叛逆到忠诚", "hotpink"), "人类形体方面正在创造人类历史上前所未有的、体态完美一致的社会。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("自由城市的信仰", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("我认识到自己的缺点；");
	r.toNode("div", ["note"]);
	r.push("我总是意识到自己的罪孽。");
	r.toNode("div", ["note"]);
	r.push("我冒犯了您，主人与神明，");
	r.toNode("div", ["note"]);
	r.push("并做了你认为邪恶的事。");
	r.toNode("div", ["note"]);
	r.push("所以你评判我是对的；");
	r.toNode("div", ["note"]);
	r.push("你谴责我是有道理的。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— 无名奴隶，2030年"], "div", ["indent", "note"]);

	r.push("自由城市中的信仰方式几乎和生态建筑一样多。每有一个愤世嫉俗地利用宗教的生态建筑所有者，就有另一个真心相信自己受上帝命定、成为同类之主的人。尽管如此，仍能辨认出一些共同元素。最臭名昭著的那些，源于对涉及奴隶制的经文段落的字面解读。");
	r.toNode("p", ["note"]);

	r.push("三大一神教中的每一个都兴起于奴隶制普遍存在的时代和地区。因此，奴隶制度出现在三大一神教的圣书中。在其中任何一本里，找到甚至最不开明的生态建筑所有者所能渴望的、支持重新引入奴隶制的全部经文依据，都简单得近乎幼稚。这大概不是20世纪末和21世纪初的宗教保守派在倡导圣经字面主义时所本意要达到的结果。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "《自由城市文化趋势》，2031年", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶妓女，弧形建筑K-2", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与奴隶妓女的访谈");
	r.toNode("div");
	r.push(`"玫瑰花瓣，"弧形建筑K-2，2036年4月21日`);
	r.toNode("div");

	r.push("下午好。你叫什么名字？");
	r.toNode("p", ["note"]);
	r.push("呃，什么？你是……要和我发生关系吗？我是说，无论你想做什么都可以。");
	r.toNode("div");

	r.push("我想多了解你一些。");
	r.toNode("p", ["note"]);
	r.push("嗯，好的。我的名字是坎达丝·阿斯，我20岁，我是Petal这里的一名奴隶妓女。嗯，还有什么？");
	r.toNode("div");

	r.push("你是怎么成为奴隶的？跟我说说你是怎么到这里的。");
	r.toNode("p", ["note"]);
	r.push("当然。嗯，呃，其实挺无聊的。我当时在一个俱乐部里，大概是有人往我饮料里下了东西，然后我就昏过去了，嗯[紧张地笑了笑]我想，我就在这儿了？");
	r.toNode("div");

	r.push("你醒来时发生了什么？");
	r.toNode("p", ["note"]);
	r.push("哦，你是想让我讲讲我的人生故事吗？");
	r.toNode("div");

	r.push("Sure.");
	r.toNode("p", ["note"]);
	r.push("如果你在我说话的时候狠狠地操我，可以吗？我，呃，现在脑子一片空白，根本没法思考。我想我也可以含着——但那样我就没法说话了？这里，求求你，快点插进来——哦，好，好！对，就是这样！呃……是的。[咯咯笑]感觉舒服多了，谢谢你！");
	r.toNode("div");

	r.push("为什么你不能在不被 fuck 的情况下说话?");
	r.toNode("p", ["note"]);
	r.push("嗯，我们全都欲火焚身，真的，我也是，真的欲火焚身。什么东西都能让我兴奋起来——荷尔蒙、那些训练、那些药物，还有这几乎成了一种习惯，你明白吗？已经快一个小时了！如果你像这样慢慢来，我还能撑得住。[咯咯地笑] 是啊，谢谢你！");
	r.toNode("div");

	r.push("如果这能帮你理清思路，你可以摸摸自己。");
	r.toNode("p", ["note"]);
	r.push("哦，谢谢，不过，嗯，别碰。没关系，其实那地方特别敏感，简直一碰就受不了。没人敢碰，而且我们本来就不该单独做这种事。所以，嗯，这样对我其实挺好的。我已经习惯了，经常这样就能慢慢达到高潮。如果你再用力点，我马上就会射出来，但如果你只是轻轻碰，我会一点点地接近高潮，慢慢折磨自己。嗯……你是不是想和我聊聊？这就是你想要的吗？");
	r.toNode("div");

	r.push("你刚才在跟我讲你被奴役的事。");
	r.toNode("p", ["note"]);
	r.push("嗯，我醒来时有个家伙压在我身上。有点像现在这样！但是，他真的很用力地干我。有点疼，但我还药劲很大。而且我已经被灌了奴隶药物。然后他们让我做了一堆测试之类的。第一次肛交其实不算测试，只是一个奴隶贩子在利用我。所有新来的女孩都会被玩弄。但后来他们测试了我很多次，还给我看了一堆色情片之类的东西。我想是为了看看我喜欢什么。然后他们把我关进一个小房间，像牢房一样，在那里关了一阵子。");
	r.toNode("div");

	r.push("你在那里待了多久？");
	r.toNode("p", ["note"]);
	r.push("我不太清楚？我基本上就只是睡觉。当你用了大量药物，又需要用治疗药物来防止它们伤害你时，就会这样。你只会睡很多觉。而当你醒着的时候，你会非常昏沉，记不住多少东西。这样反而更容易。");
	r.toNode("div");

	r.push("它让什么变得更容易？");
	r.toNode("p", ["note"]);
	r.push("正在被强奸。我是说，呃，那是在我接受大量训练之前？所以大多数时候，当男人们从后面对我做那种事时，我都不太喜欢。但我只是躺在那里，任由事情发生。后来我从一些女孩那里听说，我所在的奴隶市场实际上把这当作一种测试。");
	r.toNode("div");

	r.push("这是对什么的测试？");
	r.toNode("p", ["note"]);
	r.push("嗯，如果一个新来的女孩被下药了，你知道的，被操的时候会硬得像根木桩，还会在高潮时喷出一大滩黏糊糊的精液，那她会得到特别的待遇。有个女孩是和我一起被抓来的，我想她第一天就被轮奸时就忍不住高潮了，现在她已经是主子的妾室了？但如果一个女孩即使在他们往她体内灌满各种药物后仍拼命挣扎，他们就会把她扔进游戏厅，让那些疯子男人随便糟蹋。大多数女孩像我一样，只是瘫软地躺在那里，一动不动，这意味着她们体内的荷尔蒙还不够强。所以，他们就会用更刺激的药物对你进行处理，直到你彻底崩溃，完全服从。");
	r.toNode("div");

	r.push("你是说做睾丸切除术？");
	r.toNode("p", ["note"]);
	r.push("是的，把你的睾丸切下来。[咯咯笑] 我已经记不清了。有一天我突然发现自己的身体变得异常柔软，睾丸早已被割除。从那之后，我越来越柔软，乳房也渐渐隆起，变得丰满诱人。那些买下我、把我当奴隶使唤的人，看起来也愈发可爱。我曾问其中一个人想要不要口交，然后他们把我带出去，一边用鞭子抽打我，一边教我怎么顺从他们，怎么用身体讨好他们。");
	r.toNode("div");

	r.push("性训练？");
	r.toNode("p", ["note"]);
	r.push("不，不，只是服从和各种屈辱之事。我是说，他们通过强迫我吸吮阴茎、弯下腰、从后面被强行插入来训练我，但这可不是什么性教育课程。不过大部分时间我都在睡觉。比如说，我常常在睡梦中被突然弄醒，然后被粗暴地插入，同时他们往我身体里注射某种东西，让我执行一些命令，比如跪下、舔舐、拍打自己的脸，甚至让我舔他们脚上的污垢。之后，我会被拖去浴室，强迫我用肥皂搓洗全身，直到皮肤发红，然后又被拖回床上继续睡觉。这样周而复始，持续了几周，之后又进行了几场手术，切开了我的身体，缝合了我无法控制的部位，让我彻底沦为他们的玩物。");
	r.toNode("div");

	r.push("你做过哪些手术？");
	r.toNode("p", ["note"]);
	r.push("很多！[咯咯笑] 嗯，嘴唇植入物。[亲吻声] 当然，谁会不知道呢。还有一些脸部的小玩意儿，比如在下巴和颧骨上植入的骨头，那些东西扎进我的肉里，疼得我直哼哼。他们还动了我喉咙，整整不让我说话一周，等我终于能开口时，声音变得又尖又细，像现在这样高亢刺耳。肩膀和臀部也动了骨头，每次手术都疼得我差点昏过去，做完后我得躺上整整一周才能缓过来，他们就把我一个人丢在那里，任由我呻吟。臀部植入物，那玩意儿塞得我屁股胀得像个气球。至于胸部嘛，当然要做，三次，每次都比前一次更大。第一次做小一点的，如果一开始就做最大的那种，皮肤会撑裂，留下难看的妊娠纹，那可丑了。他们说还会再做一次，所以到时候我的胸部会大得比我的头还大，简直像两个巨大的肉球挂在胸前。[咯咯笑]");
	r.toNode("div");

	r.push("你是什么时候搬到妓院的？");
	r.toNode("p", ["note"]);
	r.push("好吧，主人买了我！我想他们决定在我开始要求性的时候把我卖掉。他们定期和你发生关系，就像有固定的时间表一样？为了让你养成习惯，也为了让你的肛门习惯被当作性器官使用。而我开始比时间表更渴望它，几乎每次都会射精。所以他们把我卖了。主人留了我一周，然后把我送到妓院。");
	r.toNode("div");

	r.push("那一周过得怎么样？");
	r.toNode("p", ["note"]);
	r.push("呃，我不能谈论这个？但，呃，她当然和我发生了关系。这不是什么大秘密。大多数服用了药物并接受过训练的性奴隶都需要性，非常多。所以如果我们只服务一个人，我们就得乞求。在这里工作很舒服，我不需要经常乞求。哦！而且这也是 Mistress 选中我的名字和风格的时候。因为我的皮肤非常白皙，我的肛门被漂白成粉色，我就是粉色！粉色的头发，粉色的嘴唇，粉色的指甲，粉色的项圈，粉色的高跟鞋，粉色的屁股。糖果臀！");
	r.toNode("div");

	r.push("你在这里多久了？");
	r.toNode("p", ["note"]);
	r.push("嗯，自从女主人把我送到这儿以来！所以差不多一年吧？");
	r.toNode("div");

	r.push("你知道自己将来要做什么吗？");
	r.toNode("p", ["note"]);
	r.push("呃什么？我猜是在这里工作？我不明白。");
	r.toNode("div");

	r.push("你觉得你会在这里待多久？");
	r.toNode("p", ["note"]);
	r.push("嗯，我想这里最年长的女孩大概有四十岁？[咯咯笑] 她不错，我喜欢她。她有这些巨大的柔软乳房，她的乳汁真的很棒。所以我二十岁，大概就是二十岁吧？");
	r.toNode("div");

	r.push("你每天能见到多少顾客？");
	r.toNode("p", ["note"]);
	r.push("这取决于，比如，这取决于他们想要什么？比如一次长时间的性交或者像你这样奇怪的东西，需要一些时间，但大多数人只是想让我给他们口交或者把他们的阴茎插入我的肛门。十五次左右？");
	r.toNode("div");

	r.push("这意味着你将在这家妓院里做爱超过100,000次。");
	r.toNode("p", ["note"]);
	r.push("你说这话的口气听起来好像很多。哦！哦，呃，你想让我——");
	r.toNode("div");

	r.push("安静，奴隶。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("p");
	r.push("附录A，访谈");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶门徒，弧形建筑V-7", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与一位动产宗教侍僧的访谈");
	r.toNode("div");
	r.push("主广场，生态穹顶V-7，2036年4月28日");
	r.toNode("div");
	r.push("早上好，尊贵的访客！我是佩兴丝；我该如何为您效劳？");
	r.toNode("p");

	r.push(App.UI.DOM.makeElement("span", "早上好。你在这里做什么？", ["note"]));
	r.toNode("div");
	r.push("“哎呀，我是先知的门徒！我蒙受任命，得以成为他的奴隶之一，这是我不配得的荣耀。我竭尽卑微之能，遵从他以无限智慧下达的一切命令。今天我是广场上的一名公仆，先生，迎接来访他生态建筑区的客人，并尽力为他们服务，是我的职责与荣幸。”");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你看起来非常热情。", ["note"]));
	r.toNode("div");
	r.push("哦，谢谢您，先生！先知说，最好的奴隶既美丽又开朗，但如果一个奴隶不能两者兼得，那么她开朗要好得多。[笑] 所以我会竭尽所能地表现得开朗，即使内心早已被羞辱与屈辱撕裂。请问是什么风把您吹到他的生态建筑的，先生？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "可以。我在各个生态建筑之间旅行。你可以说我是个游客。而我写下自己的见闻。", ["note"]));
	r.toNode("div");
	r.push("那真是太棒了！我非常乐意与你分享任何东西，任何东西都行。先知说过，所有的奴隶制都是神圣的，但先生，我觉得他的那座生态建筑群一定比其他任何地方都更加神圣。先知还说，侍从必须永远诚实，因为神圣之人没有什么可隐瞒的。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "我明白了。", ["note"]));
	r.toNode("div");
	r.push("[笑] 您是说我的修女服吗？您一定是在开玩笑，先生！它遮住了我大部分身体。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "跟我说说。", ["note"]));
	r.toNode("div");
	r.push("非常乐意为您效劳，先生。它是白色的，因为所有性奴隶都必须保持绝对的纯洁。它紧紧裹住我的头部与肩膀，只在脸庞处留出一丝空隙，好让所有人看见我那卑微而顺从的微笑。我的乳房裸露在外，因为先知说过，它们是最神圣的器官——美丽、充满欲望，也象征着生命的滋养。必须让所有人都能清楚地看到它们，未被任何虚假的植入物玷污，纯真无瑕。我的腹部也被完全裸露，以彰显我那无比荣耀的使命：为先知孕育新的奴隶，让他们的血肉在我的体内生长、挣扎，直至成为他手中的玩物。我腰间系着一条金光闪闪的腰带，前后各缀有一条布条——因为先知曾说，想象奴隶身体内那些湿润、蠕动的孔洞，有时竟比真正看到它们时更令人着迷。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你一定怀的是双胞胎。", ["note"]));
	r.toNode("div");
	r.push("是的，先生，双胞胎。我非常希望下次能有幸怀上三胞胎。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "它们是先知的吗？", ["note"]));
	r.toNode("div");
	r.push("[笑声] 哦，不，先生！我只是个低贱的老仆，连先知的妻妾都不配当。我不过是沾了先知一名繁殖女奴的光，得到了她那珍贵的种子——那可是远比我这种老骨头配得上的东西。她年轻、漂亮得令人窒息，比我还美上十倍，那些追随者们争先恐后地接受她的种子，只为生出一批又一批漂亮的新奴隶，供人糟蹋、鞭打、奴役。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "在你怀孕和乳房之间，站在广场上这么久不会让你感到累吗？", ["note"]));
	r.toNode("div");
	r.push("不，大人。请看这里，大人；[侧过身]一名优秀的侍祭拥有强健有力的双腿，我每天锻炼两次，双腿肌肉结实紧绷，充满力量。我们必须强壮，才能承受新的奴隶，辛勤地劳作，不知疲倦地给予欢愉，让主人尽情享受。我的双腿可以支撑您，大人，即使像这样，我也能站着服侍您，任您摆布。您想看我的双腿如何为您服务吗？让我展示给您看吧。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "也许以后吧。你似乎对自己的身体很自豪。", ["note"]));
	r.toNode("div");
	r.push("我是！先知说，神圣的奴隶当然可以为她服侍的方式感到自豪。我不美丽，也不年轻，但我健康强壮，并为此自豪。我有幸身处一座能让我为这些事感到自豪的生态建筑。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "当你不被配种或在公共场合服务时，你会做什么？", ["note"]));
	r.toNode("div");
	r.push("嗯，先生，那些是我作为先知众多奴隶侍从之一的职责。您是指日常生活吗，先生？嗯，就像我说的，我每天都要进行大量锻炼，而且必须吃很多东西，才能保持这具完美的身体，否则我就会变得臃肿不堪。所以，我必须不断努力工作，甚至要承受各种羞辱和惩罚，才能维持现在的状态。除此之外，先生，我住在我们上方，先知那座顶层公寓的较低一层，和我的妻子住在一个房间里。每天晚上，我都要跪着服侍她，亲吻她的脚，舔舐她的脚踝，直到她满意为止。生活很简单，但充满了屈辱和痛苦。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你的妻子？", ["note"]));
	r.toNode("div");
	r.push("是的，先生，我的妻子 perseverance。她在那儿，先生，在广场的另一边。就是那个穿着和我一样的人。她的乳房更大，但目前并没有怀孕。[指向]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "她长得很像你。", ["note"]));
	r.toNode("div");
	r.push("嗯，她当然会的，先生，我们是姐妹。先知说过，只要姐妹之间不交换精液，奴隶之间的婚姻就是极其神圣的。当然，我们之间根本不可能传递任何东西，因为我们两个都只有一条湿漉漉的阴道，而且她那东西比我的还要柔软，简直就像一团温暖的蜜糖。我非常非常爱她，爱得几乎要撕裂自己的喉咙。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你一直都这样吗？", ["note"]));
	r.toNode("div");
	r.push("嗯，是的！哦，我明白了，先生。不，不，不是那个意思。对我们来说，很长一段时间里都非常艰难，但先知非常睿智。我们不配，也迟迟不愿接受他的智慧，但他对我们很有耐心，我们最终学会了。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "确实令人佩服。他是怎么教你的？", ["note"]));
	r.toNode("div");
	r.push("当然有许多种方式，大人，但先知是如此睿智，他经常让奴隶通过他的智慧来教导自己。大人，他有许多种方式让奴隶充满光辉的性欲望，如此之多，如此之强大，以至于她必须找到某种方式来获得缓解。而先知提供了我们彼此成为唯一缓解来源的方式。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那对你来说有多难？", ["note"]));
	r.toNode("div");
	r.push("先知说，这本来就该是艰难的，而正如在所有事情上一样，他说得对。我们感到羞耻，之后每次都哭了很久。但我们渐渐习惯了彼此的身体，也看到许多姐妹妻子都很幸福，没有人看不起我们。于是我们彼此约定，不再羞耻。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "在广场上这么公开谈论你和妹妹结婚，你一点也不觉得别扭？", ["note"]));
	r.toNode("div");
	r.push("大人，我在这里的广场上完全坦然地说，当我今天早上醒来时，她正在吮吸我其中一个乳头的乳汁，而且在我们今天来到广场之前，我们彼此已经达到了两次高潮。我爱她！我希望您能允许我们一同为您服务。");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("div");
	r.push("附录A，访谈");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("公共奴隶，生态穹顶A-3", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("采访一名受贬抑主义支配的公共奴隶");
	r.toNode("div");
	r.push("主广场，生态穹顶A-3，2036年4月16日");
	r.toNode("div");
	r.push("求求你，先生！求你 fucking 我，先生！");
	r.toNode("p");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "好吧。不过我要问：为什么？", ["note"]));
	r.toNode("div");
	r.push("B-因为我要迟到了，先生。如果我很快不找个人……嗯……的话，我的颈圈会伤害我的，先生。哦，请您，哦——哦谢谢您，先生，请您，求您——哦，哦——");
	r.toNode("div");

	r.toNode("p");
	r.push("[Some time later.]");
	r.toNode("div");
	r.push("[Slave collar chimes.]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那是什么？", ["note"]));
	r.toNode("div");
	r.push("Oh, um, [sniff] Sir, the arcology detected that you came inside me, Sir. That means that I have a little time before I have to get fucked again, Sir. [sniff]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "所有公共奴隶都受此系统约束？", ["note"]));
	r.toNode("div");
	r.push("都是女主人的公共奴隶，先生。有些其他主人会用，有些不用。[抽鼻子] 这应—应该是为了让我们成—成为生态建筑奴隶的良好公共代表。因—因为这会让我们变—变得绝望。[抽鼻子] 先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你口才不错，奴隶。被奴役之前你是做什么的？", ["note"]));
	r.toNode("div");
	r.push("我曾是一名学、学生，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "我明白了。奴隶，我想了解更多关于弧形建筑群的事情。你将陪同我参观它。如果你在参观过程中回答我的问题，当你的项圈需要时，我会fuck你。", ["note"]));
	r.toNode("div");
	r.push("哦，谢谢您，先生。谢谢。呃，您会在这里待多久，先生？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "不关你的事。挂在那边笼子里的人是谁？", ["note"]));
	r.toNode("div");
	r.push("我不知道，先生。而且，先生，那不是，呃，一个人。她是个奴隶，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "我明白了。这种方式惩罚的是哪些事情？", ["note"]));
	r.toNode("div");
	r.push("哦，很多事，先生。犹豫不决，手忙脚乱，东西掉得到处都是。用牙齿啃咬阴茎或阴蒂，让精液毫无顾忌地流淌而出。任何人都可以把奴隶关进那些笼子里，先生，那些笼子是公共的，任何人都可以随意使用里面被锁住的奴隶。您看，它们的形状设计得非常巧妙，让奴隶被迫张开双腿，所有私密的孔洞都暴露在外，任人观赏和玩弄，先生？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "跟我来。", ["note"]));
	r.toNode("div");
	r.push("是的，先生。[畏缩] 哦。呃，对不起，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "穿那种鞋走路会疼吗？", ["note"]));
	r.toNode("div");
	r.push("不，不，先生。我需要高跟鞋才能走路。是我乳头之间的链条在走路时有点疼，先生，它还会来回晃动。我之前因为晃动而感到疼痛，部分原因就是它在晃动，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "然而你却达到了高潮。", ["note"]));
	r.toNode("div");
	r.push("它很难不做到，先生。我有一个智能穿刺，让我达到高潮，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你为什么需要穿高跟鞋走路？", ["note"]));
	r.toNode("div");
	r.push("因为我的肌腱被剪断了，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你做了什么？", ["note"]));
	r.toNode("div");
	r.push("呃，没什么，先生？这不是惩罚，所有奴隶的肌腱都被剪掉了。高跟鞋是一种奖励。如果我们表现不好，就得爬着走，先生。");
	r.toNode("div");

	r.push("[Walking.]");
	r.toNode("p");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "刚才那是恐惧吗？", ["note"]));
	r.toNode("div");
	r.push("是的，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "为什么？", ["note"]));
	r.toNode("div");
	r.push("前面就是主要奶牛场了，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "是否对公众开放？", ["note"]));
	r.toNode("div");
	r.push("要、要、要看，是的，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "跟我来。", ["note"]));
	r.toNode("div");
	r.push("Y-yes, Sir. [sniff]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那景象相当壮观。", ["note"]));
	r.toNode("div");
	r.push("是的，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你知道它们有多大吗？", ["note"]));
	r.toNode("div");
	r.push("那、那、那些乳房，先生？大约二十到二十五升，每、每、每个，先、先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "为什么这让你如此害怕？", ["note"]));
	r.toNode("div");
	r.push("唔、唔，我，呃，会被放到这里的，先生。总有一天。哦。[抽泣]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "为什么？", ["note"]));
	r.toNode("div");
	r.push("所有奴隶在松开的时候都会被带到这里，先生。所有那些，那个，那个", App.UI.DOM.makeElement("span", "性，", ["note"]), "只是为了让我们放松，这、这样那些", App.UI.DOM.makeElement("span", "事情，", ["note"]), "会适合装进...");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("div");
	r.push("附录A，访谈");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("佣兵，生态穹顶B-2", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("采访一名自由城市雇佣兵");
	r.toNode("div");
	r.push("野鹅，生态建筑 B-2，2036年3月11日");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "晚上好。", ["note"]));
	r.toNode("div");
	r.push("抱歉，但我只和女孩发生关系。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "没关系，我只是想聊聊天。", ["note"]));
	r.toNode("div");
	r.push("行，买下一轮酒，继续聊吧。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "好了。很高兴见到你。我正在游历各个生态建筑，写一本书。我想向你了解一下在自由城市这里当雇佣兵的生活。", ["note"]));
	r.toNode("div");
	r.push("[笑] 靠，我要出名了。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "如果你愿意的话。我是 W.G.；你叫什么名字？", ["note"]));
	r.toNode("div");
	r.push("好吧，W.G.，我会为你的书回答问题，但我其实不想出名。不要写名字。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这对我来说没问题。你是怎么成为雇佣兵的？", ["note"]));
	r.toNode("div");
	r.push("我曾是个士兵，薪水烂得要命，所以我没有续签，而是去当了雇佣兵。无聊，但相信我，这很常见。旧世界一半的军队现在都只是雇佣兵训练营。你入伍，然后一旦积累了足够的经验、有雇佣兵团愿意接收你，就立刻滚蛋。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你有战斗经验吗？", ["note"]));
	r.toNode("div");
	r.push("[笑声] 你很清楚自己的事。不，我确实不知道。我甚至都不是个步兵。你大概早就知道这个肮脏的小秘密：如果你是个女人，大多数雇佣兵组织根本不在乎你到底有多少实战经验，反正不管怎样，他们都会赢。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "我想我明白了，但请给我详细说明一下。", ["note"]));
	r.toNode("div");
	r.push("如果你是好兵，那就是好兵，他们稳赚不赔。步枪不在乎拿着它的雇佣兵装备如何。如果你不是好兵，他们就把你捆起来塞进集装箱，用你那柔软的肉体取乐，直到他们厌倦了你的呻吟和挣扎，然后把你像一堆破烂一样卖掉。他们还是稳赚不赔。双赢。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你显然在那件事中占了上风，但在此之前你遭受过任何虐待吗？", ["note"]));
	r.toNode("div");
	r.push("不。对新手做任何事情后却不将他们奴役是愚蠢的。什么，你打算强奸某人，然后给他们两百四十发子弹、四枚手雷和一个背包炸药？去他的。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这就是你随身携带的东西？", ["note"]));
	r.toNode("div");
	r.push("去他妈那门破科目。反正抓俘虏根本不在议程上。我可是个成年人，双层胸甲背心能装下八发子弹，我完全没问题。要是真需要抓俘虏的话，那就把一半的破片弹换成催泪弹，另一半子弹换成下挂式S.G.，装填豆袋弹和电击弹。不过你永远都不该用这些玩意儿，即使是非致命武器也一样，哪怕只是想想都让人作呕。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "因为你可能会弄坏商品？", ["note"]));
	r.toNode("div");
	r.push("因为你可能会损坏货物。你知道豆袋弹有可能打爆植入物吗？嗯，豆袋弹确实有可能打爆植入物。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你知道我现在必须问这件事。", ["note"]));
	r.toNode("div");
	r.push("如果我不想讲这个故事，我肯定不会说。不过，这不是一个很长的故事。一个老世界的黑帮头目，他的游艇上堆满了妓女，浑身都是纹身，假乳房，各种恶心的东西。我们人手不够，冲进去的时候，守卫抵抗了。完美的行动应该是，你冲进去时势不可挡，没人敢抵抗，但这次行动太仓促了，我们不得不把他们制服。所以这些女人到处乱跑，尖叫着，声音撕心裂肺，我们接到警察要来的消息。我们不想和警察正面冲突，毕竟最初的线报是警察提供的。所以我们只有几分钟的时间，赶紧拿走能拿的东西，然后逃跑。于是，我们带着豆袋、束带、尸体袋，迅速撤离，每人带走一个妓女。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那听起来很危险。", ["note"]));
	r.toNode("div");
	r.push("是的，确实是那样。我可不是那种为了刺激就莽撞行事的蠢货。你要是每周都去执行这种任务，一年内你的心脏早就被恐惧和血腥给撕碎了。在那次之后不久，我就换了个新的雇主。说来也挺好笑的，但那天晚上如果我没在防弹衣上装陶瓷侧板，现在我恐怕已经躺在某个脏兮兮的巷子里，被血浸透了，连骨头都碎成了渣。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这是套更低调的服装？", ["note"]));
	r.toNode("div");
	r.push("很多。作家，我现在感到无聊了。既然我喝醉了，而且很兴奋，而且是个不可救药的女同性恋，我打算去找一个有雀斑的可爱奴隶，让她一直吃我的阴道直到我昏过去。你想要另一端吗？");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("div");
	r.push("附录A，访谈");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶训练师，生态穹顶D-10", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与自由之城奴隶训练师进行面谈和观察");
	r.toNode("div");
	r.push("奴隶市场训练广场，弧形建筑D-10，2036年5月23日");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "早上好！我是劳伦斯，W.G. 劳伦斯。", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "你好。很高兴认识你。我是克劳迪娅。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "我想感谢你愿意让我作为观察员同行；你真是太好了。", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "这是我的荣幸。我干活干得好，也不介意别人知道。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "在你回到日常事务之前，我可以问你几个问题吗？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "当然。我们今天要调教一名新奴隶，我把她安排在办公室里坐着思考。不急。不可预测性是好事。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你是怎么入这一行的？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "嗯，我曾是奴隶。我服侍我的女主人——这座生态建筑的主人——三年。但我把顺序讲乱了。在那之前，我曾是一名修女。那说来话长。你想听吗？每一个修女都有同样的故事。[笑] 美妙之处就在于此。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "没关系。你之前提到过，你希望因自己现在所做的事而闻名。", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "是啊。我对此一点也不羞耻，没有这些我也不会走到今天，但我现在是个独立自主的女人了。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你是在这里脱离奴隶身份后，才成为独立自主的女人的？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "是的，我做了。那滋味苦乐参半，但时候到了。女主人更喜欢年轻姑娘。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你一直称她为女主人。那是残留的调教吗？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "[笑] 不，不，那只是我对她的称呼，你懂吧？从某种意义上说，她永远是我的女主人。再说了，我留在这里是因为她让手下的姑娘们退休后的待遇好得难以置信。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你和她是什么关系？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "至少在她那里的最后一年，我是她的首席女孩。在那之前，我是她那位首席女孩手下的女孩。那位首席女孩也是一名修女。如果你愿意，我可以介绍你认识；她也是这里的训练师。我们有时会一起工作，她会用鞭子抽打我，让我跪着舔她的脚，然后再把我塞进她那湿热的修女裙子里，让我感受她那充满淫欲的阴户。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你脸红了吗？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "好了好了！我们下班后有时也会一起待着。总之，奴隶训练的事。跟我来，我的办公室在这边。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你今天训练谁？", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "新奴隶，昨天刚从绑架者那里买来。相当普通。二十多岁，曾是学生然后是家庭主妇。胸部不错，但太胖了。我们会在这方面努力。而这就是我们现在的样子。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "令人印象深刻的办公室，即使从外面看也是如此。", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "谢谢。那么，她就在里面。房间是完全隔音的，她听不见我们的声音。我想这样安排：你只要躲到灯光照不到的地方，就可以尽情地观察。她正被一束强烈的聚光灯照射着，而周围的一切都陷入黑暗。她很可能根本不会察觉到你的存在，甚至不知道你就在她身后，静静地注视着她那被灯光照得一览无遗的身体。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那会非常合适，谢谢。", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "不客气。你先请。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你好，苏珊。", ["note"]));
	r.toNode("div");
	r.push("呃、呃，你好，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "站起来。", ["note"]));
	r.toNode("div");
	r.push("好的，女士。呃，女士，我可不可以请我的裤子回来？他们在市场上把我的裤子拿走了，我以为既然您把我的毛衣还给我了，您会——");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "安静。", ["note"]));
	r.toNode("div");
	r.push("是的，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "把手放在身体两侧，就像我告诉你的那样，停止把毛衣往下拉盖住你的阴部。", ["note"]));
	r.toNode("div");
	r.push("是、是的，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "转过身去。", ["note"]));
	r.toNode("div");
	r.push("是的，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你喜欢让自己的大屁股裸露在外，贱人？", ["note"]));
	r.toNode("div");
	r.push("是的，女——啊啊啊！哦，疼，哦天哪，疼——");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "安静点。那是个 2。你的项圈调到 10。", ["note"]));
	r.toNode("div");
	r.push("[抽泣] 是的，夫人。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你刚刚对我说了谎。我将再次问你：你喜欢让你的大胖裸露的屁股露出来吗？", ["note"]));
	r.toNode("div");
	r.push("不、不是，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "把你的毛衣脱下来。好女孩。对，为了我脸红。现在，把它撕成两半。", ["note"]));
	r.toNode("div");
	r.push("什么！？哦求你了，不要，求你不要，我会做的！求你别再电我了，夫人！[疯狂撕扯]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你不需要衣服，贱人。现在不需要了。转身，弯下腰。", ["note"]));
	r.toNode("div");
	r.push("是的，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "掰开你肥大的臀瓣。", ["note"]));
	r.toNode("div");
	r.push("是的，女士。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "苏齐，你曾经把阴茎插进过肛门吗？", ["note"]));
	r.toNode("div");
	r.push("[sobbing]");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("div");
	r.push("附录A，访谈");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("君主，弧形都市F-8", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push(`对自由之城“无政府君主”的采访`);
	r.toNode("div");
	r.push("弧形都市F-8弧形都市顶层公寓，2036年6月23日");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "下午好。我的名字是——", ["note"]));
	r.toNode("div");
	r.push("（来自守卫）你将以应有的礼节称呼殿下，农民。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "啊，抱歉。我想说的是，陛下，我叫W.G.朗，我想就这座生态建筑以及您领导它的角色采访您。呃，为了我的书，殿下。", ["note"]));
	r.toNode("div");
	r.push("一名抄写员。好吧，快说。我很忙。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "当然。只是例行记录，能介绍一下你自己吗？", ["note"]));
	r.toNode("div");
	r.push("（朝一名守卫示意。）");
	r.toNode("div");
	r.push("(From Guard) 您正在与威廉国王陛下交谈，他是其名传第一人，亚纪城的救世主，执行领主兼董事会主席，最大股东，以及最高贵之城费特亚纪城的无政府君主。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "是，是，没错，真是了不起的头衔。请问一位君主是如何控制一座自由城市的？强大的权威难道不是与自由城市的理念相悖吗？", ["note"]));
	r.toNode("div");
	r.push("[笑] 不是普通的君主，是无政府状态下的君主。我的头衔不是靠欺凌或武力得来的，当然也不是像旧世界那样从某个老朽昏聩、浑身散发着腐臭的蠢货那里继承来的。我是这座生态建筑合法的多数股权持有者，是其董事会名正言顺的负责人。我的统治之所以稳固，是因为我身体强壮、肌肉结实，每一寸肌肉都在诉说着我的力量。如果有一天我变得虚弱无力，连站都站不稳，我的位置就会被彻底剥夺，而那些饥渴的群众会毫不犹豫地撕开我的衣裳，把我扔到一边，然后直接取而代之，用他们那肮脏的双手掌控一切。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这就是“无政府”的意思吗？", ["note"]));
	r.toNode("div");
	r.push("嗯。我不只是统治人民。我就是人民。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "但你向他们下达法律——这不是自相矛盾吗？", ["note"]));
	r.toNode("div");
	r.push("不。农民根本不懂如何治理自己。看看我们城墙外那些所谓的“纯粹”无政府状态吧，书记员，你将会看到人们为了争夺一块骨头上的残渣，或是与一个瘦骨嶙峋、皮包骨的妓女发生关系而互相撕咬、残杀。没有一个强大的力量来维持社会的秩序，社会就会彻底崩溃，变成一片混乱与血腥的废墟。如果我的子民不喜欢缴纳我的地租，或者不愿服从我的骑士，他们随时可以滚蛋，去旧世界的废墟中自生自灭，去那里面对饥荒、疾病和那些在黑暗中等待猎物的野兽。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "所以您对这座弧形建筑的多数所有权和管理权，使您有权控制居住在其中的民众，他们必须遵守您制定的法律，如果他们不同意您的，啊，象征性整体，他们唯一的选择就是离开？", ["note"]));
	r.toNode("div");
	r.push("现在你明白了。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "好吧。那么，那些下级贵族呢？这座巨型建筑里的伯爵、男爵和骑士们？", ["note"]));
	r.toNode("div");
	r.push("那他们呢？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "为什么他们在你的自由社会中拥有掌权的权利？", ["note"]));
	r.toNode("div");
	r.push("他们是我的代表。成为骑士意味着获得我的绝对信任，在我无法亲自到场时，以我的名义行事，甚至可以践踏、撕裂、玷污任何阻碍我的人。我是所有权力的源泉，所有权威的根脉。只要我的水流依然纯净，源泉的每一级台阶都将被我的血与精液浸染，清晰地刻下我的意志与支配。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那腐败问题呢？把如此多的权力交给根深蒂固的贵族，难道不会更有可能导致——", ["note"]));
	r.toNode("div");
	r.push("（来自守卫）好了，你说得够多了。国王有更重要的事要做，不可能整天解释他的政策。我们走吧。");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "《现代奴隶制指南》，2037年版", ["note"]));
	r.toNode("div");
	r.push("附录A，访谈");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addCategory("Lore", function(currentArticle) {
	const f = new DocumentFragment();
	let r = [];
	if (currentArticle !== "Lore") {
		r.push(App.Encyclopedia.link("Lore"));
	}
	r.push(App.Encyclopedia.link("Money", "Money", "yellowgreen"));
	r.push(App.Encyclopedia.link("Food"));
	r.push(App.Encyclopedia.link("自由之城的疾病"));
	r.push(App.Encyclopedia.link("自由城市正义"));
	r.push(App.Encyclopedia.link("现代肛门"));
	r.push(App.Encyclopedia.link("奴隶时尚"));
	r.push(App.Encyclopedia.link("奴隶婚姻"));
	r.push(App.Encyclopedia.link("The Ejaculate Market"));
	r.push(App.Encyclopedia.link("Gingering"));
	r.push(App.Encyclopedia.link("Dyes"));
	App.Events.addNode(f, ["今日的自由城市：", App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("新罗马"));
	r.push(App.Encyclopedia.link("封建主义的回归"));
	r.push(App.Encyclopedia.link("赤裸、赤足、怀孕"));
	r.push(App.Encyclopedia.link("塞赫迈特之子"));
	r.push(App.Encyclopedia.link("顶峰"));
	r.push(App.Encyclopedia.link("底层"));
	r.push(App.Encyclopedia.link("人体之纯洁"));
	r.push(App.Encyclopedia.link("建立在植入物上的世界"));
	r.push(App.Encyclopedia.link("奴隶作为商品"));
	r.push(App.Encyclopedia.link("奴隶制与身体理想"));
	r.push(App.Encyclopedia.link("自由城市的信仰"));
	App.Events.addNode(f, ["明日自由之城文化：", App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("奴隶妓女，弧形建筑K-2"));
	r.push(App.Encyclopedia.link("奴隶门徒，弧形建筑V-7"));
	if (V.seeExtreme !== 0) {
		r.push(App.Encyclopedia.link("公共奴隶，生态穹顶A-3"));
	}
	r.push(App.Encyclopedia.link("佣兵，生态穹顶B-2"));
	r.push(App.Encyclopedia.link("奴隶训练师，生态穹顶D-10"));
	r.push(App.Encyclopedia.link("君主，弧形都市F-8"));
	App.Events.addNode(f, ["Interviews:", App.UI.DOM.generateLinksStrip(r)], "div");

	return f;
});
