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
	r.push("数字货币在过去二十年里取得了长足发展。从管理不善、意识形态过度、运营无能的实验——其失败曾引发多年公众质疑——中，它们已成熟为可靠的交换手段。除经济学学生外，技术细节对其他人并不重要，因为广泛的多样化和巧妙的设计已使它们成为可靠且稳定的交换手段。随着旧世界如此多的货币崩溃，它们终于开始主导世界商业。");
	r.toNode("div", ["note"]);

	r.push(`构成自由城市得以运转的交换单位的多样化资产组合，通常被称为“信用点”，印刷时以 ¤ 符号表示。对于一种基本货币单位而言，它的价值异常高，但大多数自由城市中极端的财富集中使这成为特点而非缺陷。估算其价值极其困难，因为商品和服务的价值在各自由城市之间差异巨大，而在任何特定自由城市与周边旧世界之间差异甚至更大。`);
	r.toNode("p", ["note"]);

	r.push("跨越漫长时间跨度的购买力直接比较往往是不科学的。此类比较通常依赖于将货币与某种商品或一篮子商品挂钩，忽略了历史上商品和服务价值的持续变动。对于¤的历史价值，一位负责任的经济学家最多只能给出一个范围。取决于作为索引的商品，2037年的¤可以被论证为价值在三十到数百美元之间。");
	r.toNode("p", ["note"]);

	r.push(`— St. Croix, Marianne，《数字货币：综述》，`, App.UI.DOM.makeElement("span", "Journal of Economics, March 2037", ["note"]));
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

App.Encyclopedia.addArticle("Disease in the Free Cities", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("鉴于最近一些危言耸听的言论，医学界是时候澄清有关疾病的说法了。");
	r.toNode("div", ["note"]);

	r.push("在21世纪期间，疾病与疾病治疗手段并驾齐驱地变得越来越强大。新的疾病媒介、抗生素耐药性，甚至恶意工程学共同作用，使传染性病原体更加顽固。然而医学也取得了进步，分布式制造技术和基因测序让定制药物广泛普及，只要有钱就能获得。");
	r.toNode("p", ["note"]);

	r.push("这听起来像是平衡。然而在旧世界，病菌似乎正在占上风。预期寿命正逐渐回落到抗生素出现前的水平。与此同时，在自由城市，医学正", App.Encyclopedia.link("nymphomania:", "Nymphomania"), "更好的医疗保健和现代医学的普及几乎已经消除了疾病作为日常困扰的问题。");
	r.toNode("p", ["note"]);

	r.push("如果你想得到简单的建议，那就是：在自由城市中，裸背fuck你的奴隶，但如果你去旧世界，记得戴套。");
	r.toNode("p", ["note"]);

	r.push("— Dodgson, Jane Elizabeth,", App.UI.DOM.makeElement("span", "FC Med Today, March 25, 2032", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Free Cities Justice", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("自由城邦并非无法无天。");
	r.toNode("div", ["note"]);

	r.push("所有城市共同遵守的唯一法律是合同的执行。有些城市对其他领域有有限的监管，但总的来说，唯一可获得的正义只在合同被违反时才会出现。");
	r.toNode("p", ["note"]);

	r.push("不同的城市对处理犯罪行为这一显而易见的问题采取了不同方法，而在旧世界，犯罪行为并不违反任何传统契约。最常见的做法是要求每个人与住所和工作场所的所有者签订合同，承诺在那里不犯罪。这样一来，在旧世界本属谋杀的行为，就成了违反与房东所签合同的违约行为——合同规定不得在他的地产上杀人。");
	r.toNode("p", ["note"]);

	r.push("对此类行为的惩罚通常由财产所有者自行想象。由于法官、陪审团和狱卒的传统角色都集中在一个人手中，城市里的富有权贵对其租户拥有的个人权力比七个世纪前的大封建领主以来的任何人都大。");
	r.toNode("p", ["note"]);

	r.push("— Torstein, Jens Learned,", App.UI.DOM.makeElement("span", "现代自由主义天堂，2032年3月25日", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Modern Anal", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("随着奴隶制的回归，现代对异性肛交的接受程度和发生频率只增不减。");
	r.toNode("div", ["note"]);

	r.push("造成这种情况的原因有很多。首先且最明显的是，现在许多男性拥有女性，因此可以支配性关系，这使得一种一直吸引许多男性的性行为变得流行起来。其次，自由城市极其放纵的文化使奴隶主之间在性方面的堕落程度上展开了持续的竞争；自愿//不//以所有可能的方式使用奴隶被视为不寻常，甚至有些保守。第三，将一些天生没有阴道的人指定为女性性奴隶，使得所有奴隶，无论其生理特征如何，都普遍使用共同的器官成为标准。");
	r.toNode("p", ["note"]);

	r.push("最后，如今常见的奴隶饮食的发展也起到了作用。这种标准的奴隶营养液除了为奴隶提供平淡无味、略带催情效果的营养外，还是一种精心设计的流质饮食，几乎能完全阻止可能干扰此类性行为的正常消化过程。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Slave Couture", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("我叫丹妮·迪门，今天来这里谈谈你奴隶们的衣服。");
	r.toNode("div", ["note"]);

	r.push("我们来把它细分成类别，好吗？");
	r.toNode("p", ["note"]);

	r.push(App.UI.DOM.makeElement("span", "首先，给你的不听话的母狗准备衣服。", ["bold"]), "我们必须让他们不舒服，对吧？老办法是奴隶服装，有时也被称为束带。这些服装能给她那种性奴的诱惑，同时让她感到非常不舒服。你也可以选择全覆式的乳胶服装。一套这样的服装会让她完全依赖你的一点点任性。插头是结实的皮革制品，内侧有针对所有孔洞的假阴茎——我指的是所有孔洞。它们非常适合用来驯服一个婊子，她甚至可能学会更好地接受阴茎！忠告：如果你想要这些孔洞紧致，那就不是一个好主意。最后是束腰。这些会让她生活变得艰难，但对一个", App.Encyclopedia.link("rebellious", "From Rebellious to Devoted", "orangered"), "小婊子，对吧？束腰也许能让那腰围变窄。不过算了，还是说说我最喜欢的部分吧。");
	r.toNode("p", ["note"]);

	r.push(App.UI.DOM.makeElement("span", "其次，为你的优质库存配上漂亮的服装。", ["bold"]), "These clothes will keep your good slaves happy. You know, women out in the old world still wear attractive lingerie UNDER clothing? Absurd. It's lovely on its own. If you're looking to be a bit more fun and a bit less classy, go for string lingerie instead. You could even let her choose her own slutty outfits; watching livestock dress itself is always good fun. When you can afford proper slutty jewelry, who needs clothes? I suggest accenting heavy piercings with this. For your hookah fanatics and decadent harem masters, there's sheer gauze. Makes even a clumsy girl look like she's dancing to a zither.");
	r.toNode("p", ["note"]);

	r.push("最后，贞操带。很难归类。不同的女人对前门被锁的反应各不相同。这取决于后门有多少往来，我发现。");
	r.toNode("p", ["note"]);

	r.push("——范迪门，D. C. G.，", App.UI.DOM.makeElement("span", "自由城市时尚（FCF），2032年3月", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Slave Marriage", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("奴隶之间的婚姻是奴隶文化中在历史上各个奴隶社会之间差异最大的方面之一。许多社会完全禁止它，认为它是煽动叛乱的根源。另一些社会允许它，但几乎不赋予其法律效力。还有少数社会甚至违背奴隶主的意愿，给予它一些有限的保护。");
	r.toNode("div", ["note"]);

	r.push("大多数自由城市属于中间情况。许多奴隶主觉得允许奴隶建立甚至正式确定长期关系很有趣。奴隶妻子通常被允许一起生活和工作，合住一个小房间，并享有一定程度的性专属性。当然，奴隶妻子一起在妓院中被推销也同样常见。");
	r.toNode("p", ["note"]);

	r.push("迄今为止，自由城市中没有任何一座为奴隶婚姻提供过真正的法律保护。奴隶主可以随意通过买卖拆散奴隶妻子，没有任何限制。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The Ejaculate Market", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("Fun has a price.");
	r.toNode("div", ["note"]);

	r.push("理解这一点，是理解自由城市中某些新兴市场的唯一途径。这句格言常受到不明就里者的批评，但它无非是说，享乐是一种可以像其他任何东西一样买卖的商品（或服务）。异域风情的娱乐市场从未像现在这样开放。");
	r.toNode("p", ["note"]);

	r.push("在这一背景下，才能理解精液市场的形成。在旧世界，精液用于人工授精的市场已经存在了很长时间。然而，在自由之城，精液现在以数量和价格的形式出现，显然被用于其他用途。精液在营养上并不占优势；它有一些美容应用，但和所有其他天然美容产品一样，早已被人工手段所取代。唯一可能的解释是，许多自由之城的市民发现，将奴隶与大量精液进行各种组合，是一种令人觉得有趣的现象。");
	r.toNode("p", ["note"]);

	r.push("轶事比比皆是。一些奴隶主声称，在奴隶知情的情况下将其作为膳食添加剂使用，会额外增加一层堕落和性奴役，同时让这些不幸者习惯于口交。");
	r.toNode("p", ["note"]);

	r.push("— Editorial,", App.UI.DOM.makeElement("span", "FC Daily Economic Report, October 13, 2031", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Gingering", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与许多传统畜牧术语一样，“gingering”一词在自由城市中的含义正慢慢偏离其在旧世界的原始定义。在畜牧业中，尤其是马匹养殖中，gingering 是一种几近绝迹的做法：将一种刺激性化合物（传统上为姜，因此得名）置入动物身体的某个孔洞内，通常是肛门，目的是让动物因不适而高抬脚步、精神抖擞，总体上表现得精力充沛。尽管有时会在展示和比赛中使用，但通常的用途是让动物在出售时显得更有价值。");
	r.toNode("div", ["note"]);

	r.push("在自由之城，‘姜化’逐渐指代对奴隶进行任何下药或其他暂时性处理，好让她显得更有价值。对于驯服得不好的奴隶，兴奋剂和抑制剂都很常见。这些药物可用来让抗拒的奴隶显得没那么", App.Encyclopedia.link("rebellious,", "From Rebellious to Devoted", "hotpink"), "或者一个更惊恐的奴隶", App.Encyclopedia.link("trusting,", "Trust", "mediumaquamarine"), "当然，这并不可靠。");
	r.toNode("p", ["note"]);

	r.push("有时也会采用更传统的 gingering 方法。许多新奴隶在给予肛门刺激物以缓解不适区域时，自然会露出臀部。奴隶市场的新手可能会误以为这是性放纵，但很少有经验丰富的经纪人会被误导，这也是为什么很少有经验丰富的经纪人真正反对 gingering。");
	r.toNode("p", ["note"]);

	r.push("有些市场试图根除这种做法，但大多数市场并不会。人们普遍认为这是奴隶贩子可以容许的小伎俩，是买卖双方之间天然的较量。在某些地区，卖家如果不给自己的“人货”做点手脚，甚至会被视为懒惰，甚至冒犯：这等于剥夺了买家凭自身精明去发现被动了什么手脚的机会，甚至还可能表明卖家在更重要的方面也没有用心。最后，自由城里的许多人也许会问，哪个像样的奴隶贩子会心甘情愿地放弃这样一幅有趣的景象：有人刚把涂了姜油的指头粗暴地塞进女孩的直肠，她就因不适而蹦跳不停。");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Dyes", function() {
	const approvedDyes = ["blazing red", "neon green", "neon blue", "neon pink", "platinum blonde", "dark brown", "brown", "auburn", "black", "blonde", "blue", "burgundy", "chestnut", "chocolate", "copper", "ginger", "golden", "green", "grey", "hazel", "pink", "red", "blue-violet", "purple", "dark orchid", "sea green", "green-yellow", "dark blue", "jet black", "silver"];
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push(`对每位注重时尚的公民和奴隶主来说都是好消息：你的奴隶的发色不再必须从当局批准的单调颜色中挑选：${toSentence(approvedDyes)}。`);
	r.toNode("div", ["note"]);

	r.push(`今天，我们自豪地宣布，我们的，自由城市染料部研发团队，发现了140种全新且令人兴奋的方式，为您的奴隶的首都头发上色。<a class="link-external" target="_blank" href="https://www.w3schools.com/colors/colors_names.asp">详尽的列表</a>中包含所有可用颜色的名称，即将向公众发布。`);
	r.toNode("p", ["note"]);

	r.push(`请留意，当你订购定制染发剂时，你的描述应尽量精确。准备、混合和运输过程是全自动的。你可以在颜色名称中加入空格，例如，"dark violet"将被处理为"darkviolet"。请确保在描述的开头注明你想要的颜色。"Dark violet with silver highlights"是一个不错的描述。避免使用过于奇特或复杂的描述。像"weird-ass color with a reddish tint"这样的描述，你可能会得到红色头发。我们的猜测能力是有限的。`);
	r.toNode("p", ["note"]);

	r.push("我们也希望在不久的将来把适用范围扩展到体毛甚至皮肤。");
	r.toNode("p", ["note"]);

	r.push(`- Free Cities Dyes Department R&amp;D, "Announcing exciting Dyes of the Future,"`, App.UI.DOM.makeElement("span", "Press Conference, January 7th 2037", ["note"]));
	r.toNode("p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The New Rome", function() {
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

	r.push("这套新兴且不断演变的性价值观体系并未让公民摆脱所有期待。恰恰相反，许多人发现它和旧世界的价值观一样具有约束力，只是方式不同。例如，一位天生异性恋的女性城邦主若与阳刚的奴隶享受普通性爱，通常会发现自己力量和才智受到质疑，原因仅仅是她允许奴隶插入自己。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The Return of Feudalism", function() {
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

	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "div", ["note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Naked, Barefoot, and Pregnant", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("...无助、文盲、依赖他人...");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["——匿名奴隶主，谈理想女人"], "div", ["indent", "note"]);

	r.push("必须承认，21世纪初一些社会正义倡导者最大胆的言论，如今在自由城市中正得到某种印证。到访某些更臭名昭著的生态建筑群的游客，会当众、亲身领教某些男人究竟愿意对自己拥有的女人做些什么。每一种厌女信条，都有自由城市的奴隶主将其付诸实践。");
	r.toNode("p", ["note"]);

	r.push("然而，20世纪社会运动催生的近期反动思潮，与传统主义相比简直相形见绌。21世纪初的反动派或许曾迫不及待地采取过一些极端立场，但若要回归传统价值观，真正的传统主义者已证明自己是无可争议的大师。确实存在不允许任何自由女性进入的生态建筑。作者建议，任何倾向于将此类生态建筑奉为评判其他一切之极端标准的人，都应先参观一下那少数几个不允许任何自由女性进入的生态建筑，", App.UI.DOM.makeElement("span", "and", ["note"]), "也不允许使用任何种类的避孕措施。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The Sons of Sekhmet", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("以沙姆之爱，你的名字即你的心，萨克麦特之子，你们的血。（以太阳之名，我攫取你的心；塞赫麦特之子掌握着你的血。）");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Mantra, unknown author"], "div", ["indent", "note"]);

	r.push(`被一位著名生态建筑所有者描述为“新世界中恐怖主义的逻辑延续”的塞赫麦特之子，是一个全球恐怖组织，以残暴和全球打击能力臭名昭著。该组织由埃及一个相对小众的猫崇拜教派领袖夸蒂·伊本·马利克于2018年成立，因夺取撒哈拉沙漠中最早的生态建筑群之一并抵御旧世界维和部队多次入侵而臭名昭著。伊本·马利克于2024年被埃及政府成功暗杀，但塞赫麦特之子顽强地未被逐出沙漠据点，并利用生态建筑群的资源将其势力和教义扩展到全球舞台。`);
	r.toNode("p", ["note"]);

	r.push(`他们采用小组战术，并频繁对生态建筑所有者采取叛乱行动，这导致人们将其与自由之女相提并论，但这种比较是错误的。自由之女是一个受意识形态驱动的反奴隶制组织，而之子早在很久以前就抛弃了意识形态根源，转而采取残暴而务实的恐怖主义手段，除了扩张自身权力外几乎无所顾忌；塞赫麦特小组经常将奴隶用作步兵和自杀式炸弹袭击者，但他们招募人员的主要对象是生态建筑和旧世界国家中贫穷受压迫的人。之子的基本教义认为，旧世界是被富有、享乐主义的财阀毁灭的；这些财阀逃离失败的国家，躲进生态建筑，在他们所摧毁的世界崩塌之际继续过着颓废生活，任由“普通民众”在他们身后挨饿。这一简单的信条吸引了世界各地心怀不满的人，而之子保持着极其活跃的线上存在，其地下小组几乎活跃于每个旧世界国家。`);
	r.toNode("p", ["note"]);

	r.push("塞赫麦特之子能够提供制式武器和训练，并且愿意向任何愿意将生命奉献给橙色太阳的人提供这些，这使他们极其危险。之子们抓住一切可能的机会扩张财富和权力，经常对知名公众人物发动暗杀、破坏关键设施，并试图在脆弱地区煽动混乱与动荡，其目的往往是等该地区充分失稳后介入并为自己夺取权力。与许多规模较小的恐怖组织不同，之子们培养出了新世界中最训练有素的一些杀手和打手，而且他们身处灼热的沙漠巨构建筑中，几乎完全处于旧世界国家和巨构建筑所有者的触及范围之外。任何负责任的巨构建筑所有者都应认得塞赫麦特之子用作标志的橙色太阳，并小心不要暴露自身的任何弱点。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The Top", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("大师从不会像女班长那样狠狠地揍我，她还会更狠地……");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Anonymous slave"], "div", ["indent", "note"]);

	r.push("最安全的奴隶社会是分层的奴隶社会。富有创新精神的自由城市奴隶主正在仔细区分他们的奴仆，确保受宠的奴隶被安置在他们与大批较低等奴隶之间。这是最古老的领导原则之一，确保日常指挥和纠正的苦差事来自下级领导者，而奖励和规划则来自顶层。把性纳入这一模式，说白了，只是意味着许多自由城市的奴隶可以说两头都能得到。");
	r.toNode("p", ["note"]);

	r.push("对于有才华且勤奋的奴隶来说，可能会有巨大的优势。在旧世界，犯罪、战争、自然灾害和简单的匮乏往往毫无区别地打击着", App.UI.DOM.makeElement("span", "intelligence", ["cyan"]), "技能或力量。在一个规划周密的生态建筑中服役的真正优秀个体，能够晋升到相当可观的地位", App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"), "并凭借自身优点获得权力。然而，把奴隶制的现实过度浪漫化是愚蠢的，因为所有晋升都完全取决于主人的一时兴起。对于不幸被反复无常的主人拥有的女孩来说，才华可能微不足道。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("The Bottom", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("今天是公务员，明天是妓女，下个月就是 glory hole 贱人。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Anonymous slave"], "div", ["indent", "note"]);

	r.push("处于自由城等级体系顶端的奴隶，其生活水平远高于旧世界的普通自由公民。然而，底层的奴隶则不然。随着自由城重新定义何以为人，它们对那些被排除在新标准之外的人可能极其冷酷。");
	r.toNode("p", ["note"]);

	r.push("自由城市的“荣耀洞”也许是现代奴隶制黑暗面的终极体现。在旧世界，荣耀洞大多是一种性幻想，即便现实中确实存在，也仅限于某些性亚文化。自由城市的荣耀洞则不同：它们不仅存在，而且确实非常普遍；并且其中的“住户”几乎从不是自愿待在那里的。");
	r.toNode("p", ["note"]);

	r.push(" Glory holes（ glory hole）和奴隶妓院之间存在着共生关系，任何拥有满是娇惯妓女的妓院却声称不拥有游戏厅就拥有道德优势的自由城市奴隶主，都在忽视现实。事实上，所有的奴隶妓院都得益于游戏厅的存在。毕竟，每个自由城市中的奴隶妓女都清楚，如果她没有达到主人的标准，游戏厅就成为了一种从她身体中榨取价值的方式。由于奴隶们知道总有更差的替代选择——即使不是现在的主人，也可能是其他主人——每个奴隶妓院的奴隶都会更加努力地工作。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("人体之纯洁", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("二十世纪的优生学家并没有错，他们只是没有正确的工具。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Anonymous"], "div", ["indent", "note"]);

	r.push("高品质的自由城奴隶极其健康。这并不令人意外：一群因美貌而被挑选、饮食完美、被要求锻炼、获得现代医疗，并且被禁止沉溺于任何非性方面的过度行为的人，在这方面变得相当出众。其文化层面的影响则不那么容易预测。");
	r.toNode("p", ["note"]);

	r.push("在21世纪早期，各种运动层出不穷，为自由城市的身体纯净意识形态提供了思想来源。左翼反文化健康运动在一个允许其追随者完全掌控某些成员身体摄入物的社会中找到了广阔空间。在光谱的另一端，一些长期存在的反动团体借机试验其某些非种族性的纯净理论。最后，许多信奉某种纯净准则的宗教或纯粹道德原教旨主义者，如今有了一批受其摆布的 captive 人群。");
	r.toNode("p", ["note"]);

	r.push("自由城市中现在正进行着成千上万项无意间的实验，探究究竟是什么造就了理想人类；无论人类整体对其道德作何感受，都很难否认我们作为一个整体将从这些实验中受益。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("A World Built on Implants", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("奴隶越早开始使用高级生长激素，越好。毕竟，好看的植入物是一个比例问题。女孩的天然乳房越大，她能植入的尺寸也越大，而不会显得滑稽。");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["——自由城邦的标准外科建议"], "div", ["indent", "note"]);

	r.push("在自由城市中，最激烈的意识形态分歧之一是关于植入物的。大多数自由城市的弧形城市中都展示着一些带有乳房和其他植入物的奴隶，但有些则遵循主人的口味，强烈偏好天然的奴隶，而有些则对扩张主义达到近乎普遍植入的痴迷程度。在某些地方，这种争议可能非常激烈，如果自由城市文化继续发展，将来某一天在自由城市中，因植入物问题而发生的极端主义者的身体暴力是完全可能的。");
	r.toNode("p", ["note"]);

	r.push("无论如何，植入物医疗技术自21世纪初以来并未取得巨大进展。绝大多数植入物仍然是水袋式或硅胶式，其中硅胶因其更佳、更逼真的手感而普遍更受青睐。在更为极端的尺寸上，人们会使用各种基于液体的设计，聚丙烯线植入物重出江湖，而更新型、可填充的自适应植入物也变得越来越常见。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Slaves as Stock", function() {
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
	App.Events.addNode(t, ["— Free Cities auctioneer"], "div", ["indent", "note"]);

	r.push("在奴隶制历史的不同时期，奴隶曾几乎等同于、甚至在某些情况下高于最低等的自由公民，也曾几乎低至、甚至低于最有价值类别的动物牲畜。哪一种会成为自由城市的常态尚待观察；有些生态建筑体现了其中一种做法。少数生态建筑同时采用两种标准以及介于两者之间的标准。");
	r.toNode("p", ["note"]);

	r.push("然而，当下正是奴隶市场供应极为充足的时期。旧世界许多社会的社会崩溃以及许多地区的持续冲突，正产生大量可供出售的俘虏，使价格保持在历史低位。许多奴隶主对其动产相对善待，但这是出于经济需要之外的动机。由于没有法律要求这样做，也没有经济理由将奴隶与牲畜区别对待，自由城市的许多公民看不出有什么理由要作出区分。诸如将妇女束缚起来用作产奶装置，或使用危险剂量的生长激素之类对这种冷酷无情的惊人表现，当人们意识到自由城市正在提炼一个曾经稳固的观念——何以为人——时，也就变得更容易理解了。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("奴隶制与身体理想", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("Quoth BRODIN:");
	r.toNode("div", ["note"]);
	r.push("All must lift.");
	r.toNode("div", ["note"]);
	App.Events.addNode(t, ["— Anonymous"], "div", ["indent", "note"]);

	r.push("奴隶制大规模重新引入所带来的医疗影响，与二十年前人们可能预测的完全不同。在对自由城市文化趋势的这项审视中，医学并非我们的主要关注点，但简要看看那些引人注目的医疗结果，对于理解其中一些社会潮流至关重要。到二十世纪下半叶，人类大多数已经达到如此富足的状态，以至于过度带来的健康危险大于匮乏带来的健康危险。");
	r.toNode("p", ["note"]);

	r.push("在现代记忆中，这是第一次，人们——奴隶——在自由城市中，以大量人数正在做医生建议他们做的事。管理得当的奴隶饮食合理、定期锻炼，并且不吸烟、不饮酒、不做娱乐性药物。这些简单但革命性的变化意味着，价值更高的奴隶阶级平均而言比人类历史上任何群体都更健康。");
	r.toNode("p", ["note"]);

	r.push("自然地，恋物癖、竞争心和闲暇相互交织，在自由城市中造就了奴隶训练方面不断升级的身体攀比。拥有健美肌肉的个体已变得非常常见，运动能力的壮举与性方面的成就被并列提及，毫无区别。生态建筑所有者最", App.Encyclopedia.link("devoted", "From Rebellious to Devoted", "hotpink"), "人类形体方面正在创造人类历史上前所未有的、体态完美一致的社会。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Faith in the Free Cities", function() {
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
	App.Events.addNode(t, ["— Anonymous slave, 2030"], "div", ["indent", "note"]);

	r.push("自由城市中的信仰方式几乎和生态建筑一样多。每有一个愤世嫉俗地利用宗教的生态建筑所有者，就有另一个真心相信自己受上帝命定、成为同类之主的人。尽管如此，仍能辨认出一些共同元素。最臭名昭著的那些，源于对涉及奴隶制的经文段落的字面解读。");
	r.toNode("p", ["note"]);

	r.push("三大一神教中的每一个都兴起于奴隶制普遍存在的时代和地区。因此，奴隶制度出现在三大一神教的圣书中。在其中任何一本里，找到甚至最不开明的生态建筑所有者所能渴望的、支持重新引入奴隶制的全部经文依据，都简单得近乎幼稚。这大概不是20世纪末和21世纪初的宗教保守派在倡导圣经字面主义时所本意要达到的结果。");
	r.toNode("p", ["note"]);
	App.Events.addNode(t, ["—劳伦斯，J. K.，与博林布鲁克，D. S.，", App.UI.DOM.makeElement("span", "Trends in Free Cities Culture, 2031", ["underline"]), App.UI.DOM.makeElement("span", "《现代社会科学杂志》，国际版，2032年2月", ["note"])], "p", ["indent", "note"]);

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Slave Whore, Arcology K-2", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与奴隶妓女的访谈");
	r.toNode("div");
	r.push(`"The Rose Petal," Arcology K-2, April 21, 2036`);
	r.toNode("div");

	r.push("下午好。你叫什么名字？");
	r.toNode("p", ["note"]);
	r.push("呃，什么？你是……要和我发生关系吗？我是说，无论你想做什么都可以。");
	r.toNode("div");

	r.push("我想多了解你一些。");
	r.toNode("p", ["note"]);
	r.push("嗯，好的。我的名字是Candace Ass，我20岁，我是Petal这里的一名奴隶妓女。嗯，还有什么？");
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
	r.push("如果你在我说话的时候和我发生关系，可以吗？我，呃，现在真的无法思考。我想我也可以吸——但那样我就不能说话了？这里，请，求你，插入——哦，好。好！呃。是的。[咯咯笑]感觉好些了。谢谢！");
	r.toNode("div");

	r.push("为什么你不能在不被 fuck 的情况下说话?");
	r.toNode("p", ["note"]);
	r.push("嗯，我们真的都欲火焚身。我也真的欲火焚身。什么都能让我起反应。荷尔蒙、那些训练、药物，而且这也有点像习惯了，你懂吗？都快一个小时了！如果你像那样慢慢来，我会没事的。[咯咯笑] 嗯。谢谢你！");
	r.toNode("div");

	r.push("如果这能帮你理清思路，你可以摸摸自己。");
	r.toNode("p", ["note"]);
	r.push("哦，谢谢，不过，嗯，不要。没关系。其实它非常敏感。比如，嗯，没有人可以碰它？而且我们无论如何都不被允许单独做这件事。所以，嗯，这对我是好事。我已经习惯了，我经常这样就能达到高潮。如果你再用力一点，我会射精，但如果你只是这样，我会慢慢接近高潮。嗯，所以我们可以谈谈？这就是你想要的吗？");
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

	r.push("A test of what?");
	r.toNode("p", ["note"]);
	r.push("嗯，如果一个新来的女孩被下药了，你知道的，被fuck的时候会变硬并射精，那她会得到特殊对待。有个女孩是和我一起被抓的，我想她第一天就来了，现在她成了一个妾室？但如果一个女孩即使在他们给她用的所有药物下仍然反抗，他们就会把她送到游戏厅。大多数女孩像我一样只是躺在那里，这意味着她们需要更强的荷尔蒙。所以然后他们就会对你进行处理。");
	r.toNode("div");

	r.push("你是说做睾丸切除术？");
	r.toNode("p", ["note"]);
	r.push("是的，把你的睾丸切掉。[咯咯笑] 我不记得了。我只是有一天注意到自己变得非常柔软，睾丸也不见了。然后我开始变得非常柔软，乳房也变得更好看，那些来使用我的奴隶看起来也更可爱了。我问其中一个想要口交，然后他们把我带出去训练了一点。");
	r.toNode("div");

	r.push("Sexual training?");
	r.toNode("p", ["note"]);
	r.push("不，不，只是服从之类的事情。我是说，他们通过让我吸吮阴茎、弯下腰、从后面接受插入来训练我，但不是像性教育课程那样。不过大部分时间还是在睡觉。就像，我会醒来时被性交，当那个人完成并往我体内注射了什么东西，让我执行几个命令后，我会去洗澡，然后又回到床上睡觉。就这样持续了几周，之后又做了一些手术。");
	r.toNode("div");

	r.push("你做过哪些手术？");
	r.toNode("p", ["note"]);
	r.push("很多！[咯咯笑] 嗯，嘴唇植入物。[亲吻声] 显然。还有一些小脸部的东西，比如，我的下巴和颧骨上的骨头东西。他们对我喉咙做了些事情，之后一周不让我说话，我的声音变得像现在这样高。肩膀和臀部，更多的骨头东西。那些很疼，每次做完我都会睡大约一周，然后他们就让我一个人待着。臀部植入物。还有胸部，显然。三次，每次都更大。如果你一开始就做大的那种，你会有妊娠纹，而且很难看。他们说他们还会再做一次，所以它们会比我的头还大。[咯咯笑]");
	r.toNode("div");

	r.push("你是什么时候搬到妓院的？");
	r.toNode("p", ["note"]);
	r.push("好吧，主人买了我！我想他们决定在我开始要求性的时候把我卖掉。他们定期和你发生关系，就像有固定的时间表一样？为了让你养成习惯，也为了让你的肛门习惯被当作性器官使用。而我开始比时间表更渴望它，几乎每次都会射精。所以他们把我卖了。主人留了我一周，然后把我送到妓院。");
	r.toNode("div");

	r.push("那一周过得怎么样？");
	r.toNode("p", ["note"]);
	r.push("呃，我不能谈论这个？但，呃，她当然和我发生了关系。这不是什么大秘密。大多数服用了药物并接受过训练的性奴隶都需要性，很多。所以如果我们只服务一个人，我们就得乞求。在这里工作很舒服，我不需要经常乞求。哦！而且这也是 Mistress 选中我的名字和风格的时候。因为我的皮肤非常白皙，我的肛门被漂白成粉色，我就是粉色！粉色的头发，粉色的嘴唇，粉色的指甲，粉色的项圈，粉色的高跟鞋，粉色的肛门。糖果臀！");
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

	r.push("Be quiet, slave.");
	r.toNode("p", ["note"]);

	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("p");
	r.push("Appendix A, Interviews");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Slave Acolyte, Arcology V-7", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("与一位动产宗教侍僧的访谈");
	r.toNode("div");
	r.push("Main plaza, Arcology V-7, April 28, 2036");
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
	r.push("哦，谢谢您，先生！先知说，最好的奴隶既美丽又开朗，但如果一个奴隶不能两者兼得，那么她开朗要好得多。[笑] 所以我会尽力保持开朗。请问是什么风把您吹到他的生态建筑的，先生？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "可以。我在各个生态建筑之间旅行。你可以说我是个游客。而我写下自己的见闻。", ["note"]));
	r.toNode("div");
	r.push("那太好了！我很乐意与你分享任何东西，任何东西都行。先知说一切奴隶制都是神圣的，但是先生，我想他的生态建筑群一定比大多数都更神圣。先知还说侍从必须永远诚实，因为神圣者没有什么可隐藏的。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "I see that.", ["note"]));
	r.toNode("div");
	r.push("[笑] 您是说我的修女服吗？您一定是在开玩笑，先生！它遮住了我大部分身体。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Tell me about it.", ["note"]));
	r.toNode("div");
	r.push("非常乐意为您效劳，先生。它是白色的，因为所有性奴隶都是纯洁的。它覆盖了我的头部和肩膀，但留出我的脸部以供所有人看到我的微笑。我的乳房是裸露的，因为先知说，它们是特别神圣的事物，美丽而性感，且具有滋养作用。它们也必须裸露，以便所有人都能看到它们的纯洁，未被虚假植入物所玷污。我的腹部是裸露的，以展示我有幸为先知孕育新奴隶的崇高荣誉。我有一条金色的腰带，前后各有一条布条，因为先知说，有时，奴隶的洞穴的想象景象与真实景象一样美丽。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你一定怀的是双胞胎。", ["note"]));
	r.toNode("div");
	r.push("是的，先生，双胞胎。我非常希望下次能有幸怀上三胞胎。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "它们是先知的吗？", ["note"]));
	r.toNode("div");
	r.push("[笑声] 哦，不，先生！我只是个不配的年老追随者，不是先知的妻子之一。我有幸得到了一位先知的繁殖女奴的种子，这颗种子远比我应得的要好得多。她年轻且非常美丽，比我还美丽得多，许多追随者都接受她的种子，以便制造出美丽的新人奴。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "在你怀孕和乳房之间，站在广场上这么久不会让你感到累吗？", ["note"]));
	r.toNode("div");
	r.push("不，先生。请看这里，先生；[侧过身]一名优秀的侍祭有着强健的双腿，我每天锻炼两次。我们必须强壮，才能孕育新的奴隶、辛勤劳作，并不知疲倦地给予欢愉。先生，我甚至可以像这样站着服侍您。可以让我展示给您看吗？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "也许以后吧。你似乎对自己的身体很自豪。", ["note"]));
	r.toNode("div");
	r.push("我是！先知说，神圣的奴隶当然可以为她服侍的方式感到自豪。我不美丽，也不年轻，但我健康强壮，并为此自豪。我有幸身处一座能让我为这些事感到自豪的生态建筑。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "当你不被配种或在公共场合服务时，你会做什么？", ["note"]));
	r.toNode("div");
	r.push("嗯，先生，那些是我作为先知众多奴隶侍从之一的职责。您是指日常生活吗，先生？嗯，就像我说的，我大量锻炼。为了维持身体，我必须吃很多，所以我得努力工作，否则就会发胖。除此之外，先生，我住在我们上方，先知顶层公寓的较低一层，和妻子住在一个房间里。生活很简单。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Your wife?", ["note"]));
	r.toNode("div");
	r.push("是的，先生，我的妻子Perseverance。她在那儿，先生，在广场的另一边。就是那个穿着和我一样的人。她的乳房更大，但目前并没有怀孕。[指向]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "她长得很像你。", ["note"]));
	r.toNode("div");
	r.push("嗯，她应该会的，先生，我们是姐妹。先知说，只要姐妹之间不传递种子，奴隶之间的婚姻是非常神圣的，当然我们之间不可能传递种子，因为我们都有阴道。我非常爱她。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Did you always?", ["note"]));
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
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("div");
	r.push("Appendix A, Interviews");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Public Slave, Arcology A-3", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("采访一名受贬抑主义支配的公共奴隶");
	r.toNode("div");
	r.push("Main plaza, Arcology A-3, April 16, 2036");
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
	r.push(App.UI.DOM.makeElement("span", "What was that?", ["note"]));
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
	r.push("哦，很多事，先生。犹豫。掉东西。用牙齿触碰阴茎或阴蒂。让精液溢出。任何人都可以把奴隶关进笼子中；它们是公共的，先生，任何人都可以在笼子里使用奴隶。你看到它们的形状设计成让奴隶的位置使得她的洞口都朝外，先生？");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Follow me.", ["note"]));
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
	r.push(App.UI.DOM.makeElement("span", "What did you do?", ["note"]));
	r.toNode("div");
	r.push("呃，没什么，先生？这不是惩罚，所有奴隶的肌腱都被剪掉了。高跟鞋是一种奖励。如果我们表现不好，就得爬着走，先生。");
	r.toNode("div");

	r.push("[Walking.]");
	r.toNode("p");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "刚才那是恐惧吗？", ["note"]));
	r.toNode("div");
	r.push("Yes, Sir.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Why?", ["note"]));
	r.toNode("div");
	r.push("前面就是主要奶牛场了，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "是否对公众开放？", ["note"]));
	r.toNode("div");
	r.push("要、要、要看，是的，先生。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Follow me.", ["note"]));
	r.toNode("div");
	r.push("Y-yes, Sir. [sniff]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那景象相当壮观。", ["note"]));
	r.toNode("div");
	r.push("Yes, Sir.");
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
	r.push(App.UI.DOM.makeElement("span", "Why?", ["note"]));
	r.toNode("div");
	r.push("所有奴隶在松开的时候都会被带到这里，先生。所有那些，那个，那个", App.UI.DOM.makeElement("span", "sex,", ["note"]), "只是为了让我们放松，这、这样那些", App.UI.DOM.makeElement("span", "things,", ["note"]), "will fit inside...");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("div");
	r.push("Appendix A, Interviews");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Mercenary, Arcology B-2", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("采访一名自由城市雇佣兵");
	r.toNode("div");
	r.push("野鹅，生态建筑 B-2，2036年3月11日");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Good evening.", ["note"]));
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
	r.push("我曾是个士兵，薪水烂得要命，所以我没有续签，而是去当了雇佣兵。无聊，但相信我，这很常见。旧世界一半的军队现在都只是雇佣兵训练营。你入伍，然后一旦积累了足够的经验、有雇佣兵团愿意接收你，就立刻离开。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你有战斗经验吗？", ["note"]));
	r.toNode("div");
	r.push("[笑声] 你知道你的事。不，我没有。我甚至不是步兵。你可能已经知道的肮脏小秘密：如果你是女孩，大多数雇佣兵团体根本不在乎你实际上有多少经验，因为无论如何，他们都会赢。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "我想我明白了，但请给我详细说明一下。", ["note"]));
	r.toNode("div");
	r.push("如果你是好兵，那就是好兵，他们稳赚不赔。步枪不在乎拿着它的雇佣兵装备如何。如果你不是好兵，他们就把你捆起来塞进集装箱，玩弄你直到厌倦，然后把你卖掉。他们还是稳赚不赔。双赢。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你显然在那件事中占了上风，但在此之前你遭受过任何虐待吗？", ["note"]));
	r.toNode("div");
	r.push("不。对新手做任何事情后却不将他们奴役是愚蠢的。什么，你打算强奸某人，然后给他们两百四十发子弹、四枚手雷和一个背包炸药？去他的。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这就是你随身携带的东西？", ["note"]));
	r.toNode("div");
	r.push("去他妈的那门科目。而且，当抓俘虏不在议程上时，我是个成年人，我能管理好双层胸甲背心里的八发子弹。如果我们需要抓俘虏，那就把一半的破片弹换成催泪弹，一半的子弹换成下挂式S.G.，装填豆袋弹和电击弹。不过你永远不想使用这些，即使是非致命武器也一样。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "因为你可能会弄坏商品？", ["note"]));
	r.toNode("div");
	r.push("因为你可能会损坏货物。你知道豆袋弹有可能打爆植入物吗？嗯，豆袋弹确实有可能打爆植入物。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你知道我现在必须问这件事。", ["note"]));
	r.toNode("div");
	r.push("如果我不想讲这个故事，我肯定不会说。不过，也不是一个很长的故事。一个老世界的黑帮头目，游艇上满是妓女，浑身都是纹身和假乳房之类的玩意儿。我们人手不够，冲进去的时候，守卫抵抗了。完美的行动应该是，你冲进去时势不可挡，没人敢抵抗，但这次行动太仓促了，我们不得不把他们制服。所以这些女人到处乱跑，尖叫着，我们接到警察要来的消息。我们不想和警察正面冲突，毕竟最初的线报是警察提供的。所以我们只有几分钟的时间，赶紧拿走能拿的东西，然后逃跑。于是，我们带着豆袋、束带、尸体袋，迅速撤离，每人带走一个妓女。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "That sounds risky.", ["note"]));
	r.toNode("div");
	r.push("是的，确实是那样。我不是那种为了刺激而做这种事的冲动家伙。如果你每周都执行一次这样的任务，一年内你就会内心崩溃。在那之后不久，我就找到了新的雇主。有趣的故事，但那天晚上如果我没有在防弹衣上装陶瓷侧板，我可能就完蛋了。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这是套更低调的服装？", ["note"]));
	r.toNode("div");
	r.push("很多。作家，我现在感到无聊了。既然我喝醉了，而且很兴奋，而且是个不可救药的女同性恋，我打算去找一个有雀斑的可爱奴隶，让她一直吃我的阴道直到我昏过去。你想要另一端吗？");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("div");
	r.push("Appendix A, Interviews");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Slave Trainer, Arcology D-10", function() {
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
	r.push(App.UI.DOM.makeElement("span", "至少在她那里的最后一年，我是她的首席女孩。在那之前，我是她那位首席女孩手下的女孩。那位首席女孩也是一名修女。如果你愿意，我可以介绍你认识；她也是这里的训练师。我们有时会一起工作。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Was that a blush?", ["bold"]));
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
	r.push(App.UI.DOM.makeElement("span", "谢谢。那么，她就在里面。房间隔音，她听不见我们。我希望这样进行：你只要待在灯光外，想观察多久都行。她处在聚光灯下，其他地方一片漆黑。她甚至可能根本不知道你在那儿。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那会非常合适，谢谢。", ["bold"]));
	r.toNode("div");
	r.push(App.UI.DOM.makeElement("span", "不客气。你先请。", ["note"]));
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Hello, Suzanne.", ["note"]));
	r.toNode("div");
	r.push("H-hi, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Stand up.", ["note"]));
	r.toNode("div");
	r.push("好的，女士。呃，女士，我可不可以请我的裤子回来？他们在市场上把我的裤子拿走了，我以为既然您把我的毛衣还给我了，您会——");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Be quiet.", ["note"]));
	r.toNode("div");
	r.push("Yes, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "把手放在身体两侧，就像我告诉你的那样，停止把毛衣往下拉盖住你的阴部。", ["note"]));
	r.toNode("div");
	r.push("Y-yes, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "Turn around.", ["note"]));
	r.toNode("div");
	r.push("Yes, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你喜欢让自己的大屁股裸露在外，贱人？", ["note"]));
	r.toNode("div");
	r.push("Yes, Ma — aaAAH! Oh, ow, oh my God, ow -");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "安静点。那是个 2。你的项圈调到 10。", ["note"]));
	r.toNode("div");
	r.push("[抽泣] 是的，夫人。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你刚刚对我说了谎。我将再次问你：你喜欢让你的大胖裸露的屁股露出来吗？", ["note"]));
	r.toNode("div");
	r.push("N-no, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "把你的毛衣脱下来。好女孩。对，为了我脸红。现在，把它撕成两半。", ["note"]));
	r.toNode("div");
	r.push("什么！？哦求你了，不要，求你不要，我会做的！求你别再电我了，夫人！[疯狂撕扯]");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "你不需要衣服，贱人。现在不需要了。转身，弯下腰。", ["note"]));
	r.toNode("div");
	r.push("Yes, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "掰开你肥大的臀瓣。", ["note"]));
	r.toNode("div");
	r.push("Yes, Ma'am.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "苏齐，你曾经把阴茎插进过肛门吗？", ["note"]));
	r.toNode("div");
	r.push("[sobbing]");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("div");
	r.push("Appendix A, Interviews");
	r.toNode("div");

	return t;
}, "Lore");

App.Encyclopedia.addArticle("Monarch, Arcology F-8", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push(`对自由之城“无政府君主”的采访`);
	r.toNode("div");
	r.push("Arcological Penthouse, Arcology F-8, June 23, 2036");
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
	r.push("[笑] 不是君主，是无政府君主。我的头衔不是靠欺凌或武力得来的，当然也不是像旧世界那样从某个老朽昏聩的蠢货那里继承来的。我是这座生态建筑合法的多数股权持有者，也是其董事会名正言顺的负责人。我的统治稳固是因为我强大。倘若我变弱，我的位置就会被推翻，人民会直接取代我。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "这就是“无政府”的意思吗？", ["note"]));
	r.toNode("div");
	r.push("嗯。我不只是统治人民。我就是人民。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "但你向他们下达法律——这不是自相矛盾吗？", ["note"]));
	r.toNode("div");
	r.push("不。农民不懂得如何自我治理。看看我们城墙外那些‘纯粹’的无政府状态，书记员，你就会看到人们为了骨头上的残渣或与一个瘦骨嶙峋的妓女发生关系而互相撕咬。没有强大的力量将社会固定在一起，社会就会彻底崩溃。如果我的人民不喜欢支付我的租金或服从我的骑士，他们可以自由离开，并在旧世界的废墟中冒险。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "所以您对这座弧形建筑的多数所有权和管理权，使您有权控制居住在其中的民众，他们必须遵守您制定的法律，如果他们不同意您的，啊，象征性整体，他们唯一的选择就是离开？", ["note"]));
	r.toNode("div");
	r.push("Now you understand.");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "好吧。那么，那些下级贵族呢？这座巨型建筑里的伯爵、男爵和骑士们？", ["note"]));
	r.toNode("div");
	r.push("What about them?");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "为什么他们在你的自由社会中拥有掌权的权利？", ["note"]));
	r.toNode("div");
	r.push("他们是我的代表。成为骑士意味着获得我的个人信任，在我无法亲临之处以我的名义行事。我是所有权威的源泉。只要我的水流纯净，源泉的每一级台阶都保持清澈。");
	r.toNode("div");

	r.toNode("p");
	r.push(App.UI.DOM.makeElement("span", "那腐败问题呢？把如此多的权力交给根深蒂固的贵族，难道不会更有可能导致——", ["note"]));
	r.toNode("div");
	r.push("（来自守卫）好了，你说得够多了。国王有更重要的事要做，不可能整天解释他的政策。我们走吧。");
	r.toNode("div");

	r.toNode("p");
	r.push("— Lawrence, W. G.,", App.UI.DOM.makeElement("span", "Guide to Modern Slavery, 2037 Edition", ["note"]));
	r.toNode("div");
	r.push("Appendix A, Interviews");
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
	r.push(App.Encyclopedia.link("Disease in the Free Cities"));
	r.push(App.Encyclopedia.link("Free Cities Justice"));
	r.push(App.Encyclopedia.link("Modern Anal"));
	r.push(App.Encyclopedia.link("Slave Couture"));
	r.push(App.Encyclopedia.link("Slave Marriage"));
	r.push(App.Encyclopedia.link("The Ejaculate Market"));
	r.push(App.Encyclopedia.link("Gingering"));
	r.push(App.Encyclopedia.link("Dyes"));
	App.Events.addNode(f, ["The Free Cities today:", App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("The New Rome"));
	r.push(App.Encyclopedia.link("The Return of Feudalism"));
	r.push(App.Encyclopedia.link("Naked, Barefoot, and Pregnant"));
	r.push(App.Encyclopedia.link("The Sons of Sekhmet"));
	r.push(App.Encyclopedia.link("The Top"));
	r.push(App.Encyclopedia.link("The Bottom"));
	r.push(App.Encyclopedia.link("人体之纯洁"));
	r.push(App.Encyclopedia.link("A World Built on Implants"));
	r.push(App.Encyclopedia.link("Slaves as Stock"));
	r.push(App.Encyclopedia.link("奴隶制与身体理想"));
	r.push(App.Encyclopedia.link("Faith in the Free Cities"));
	App.Events.addNode(f, ["明日自由之城文化：", App.UI.DOM.generateLinksStrip(r)], "div");

	r = [];
	r.push(App.Encyclopedia.link("Slave Whore, Arcology K-2"));
	r.push(App.Encyclopedia.link("Slave Acolyte, Arcology V-7"));
	if (V.seeExtreme !== 0) {
		r.push(App.Encyclopedia.link("Public Slave, Arcology A-3"));
	}
	r.push(App.Encyclopedia.link("Mercenary, Arcology B-2"));
	r.push(App.Encyclopedia.link("Slave Trainer, Arcology D-10"));
	r.push(App.Encyclopedia.link("Monarch, Arcology F-8"));
	App.Events.addNode(f, ["Interviews:", App.UI.DOM.generateLinksStrip(r)], "div");

	return f;
});
