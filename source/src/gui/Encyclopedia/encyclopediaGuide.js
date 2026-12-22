App.Encyclopedia.addArticle("游玩自由城市", function() {
	const f = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", f, `欢迎来到自由之城，${PlayerName()}！`);
	App.UI.DOM.appendNewElement("p", f, "预留给背景文本的后续空间", ["note"]);
	App.UI.DOM.appendNewElement("p", f, "在下方选择更具体的条目：");
	return f;
}, "guide");

App.Encyclopedia.addArticle("首次游戏指南", function() {
	const f = new DocumentFragment();
	let r;

	App.UI.DOM.appendNewElement("p", f, "不幸的是，Twine 目前还没有一个可靠的提示框系统。因此，出现一定程度的困惑是意料之中的。对此很抱歉。请翻阅百科全书，或者至少看看这个玩法部分。它回答了许多常见问题，如果你读了它，就能省去在 /d/ 或博客上提出你的常见问题、然后被告知去读百科全书的麻烦。如果你仍有疑问，开始一局游戏并阅读其中的说明。游戏在告诉你你的奴隶发生了什么以及原因方面做得还算不错。值得重复的是，几乎所有属性效果都会用彩色文字标出。如果你不知道从哪里开始，试试这个开局策略。它并不是最优构筑，但运行可靠，并能让你了解基本玩法。");

	App.UI.DOM.appendNewElement("h3", f, "初始选项");
	r = [];
	r.push("开始游戏并选择任意世界选项；选择普通难度，因为它相当宽容，而这个开局会很不错");
	r.push(App.Encyclopedia.link("money.", "Money", "cash"));
	r.push("为你的第一次游戏创建一个完全男性的PC；这会让");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("维护起来容易得多。选择财富，无论对你的事业还是传闻中获取生态建筑的方式都有利；其他选项也很有趣，但全财富构建能让你快速起步。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("p", f, "现在，自定义你的初始奴隶。");
	r = [];
	r.push("对于您的第一个，要尽量让她<span class='intelligent'>聪明、有教养、</span>且年龄尽可能大。让她");
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devoted", "从叛逆到忠诚"), "."), ["devotion", "accept"]));
	r.push("但保存");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push(`通过赋予她缺陷、一种未知的癖好，以及 <span class='trust dec'>making her afraid of you.</span> (These are easy to fix.) 你可以按自己的喜好定制她的其余部分，但尽量让她保持在 <span class='cash'>${cashFormat(5000)}.</span> Don't worry about skills, since with two of them you'll be able to rotate Head Girl duty so the other can learn skills. Commit her, base another slave off her, and commit that one too. Those are your`);
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("女学生领袖", "女领班"), "."));
	App.Events.addParagraph(f, r);

	r = [];
	r.push("度过你剩下的");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("关于前景：那些是");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push("现在，但可以很快改善。只要你让 <span class='devotion accept'>虔诚度</span> 保持相当高，低");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任公司"));
	r.push("可以可靠地修复。未知的癖好、瘦弱或肥胖、缺陷、低沉的声音以及糟糕的技能都是压低价格的好方法，而且都能很快修复。处女身份是个坏主意，因为它会推高成本，而且很容易被破掉。<span class='intelligent'>教育</span>可能需要一段时间，并且会让奴隶离开其他工作，所以目前让她们都接受教育，并让她们的<span class='intelligent'>智力</span>保持得相当高。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "第一回合");
	r = [];
	r.push("指定你的一位头女孩成为<strong>的</strong>头女孩，让另一位成为妓女。让其他所有人也成为妓女。这");
	r.push(App.Encyclopedia.link("规则助手", "Rules Assistant"));
	r.push("在你掌握了基础之后，它会大大加快进度，但现在先把它关掉；现在先把它关掉；很容易会错过很多东西，如果你在没有一点经验的情况下设置它。一个一个地浏览你的女孩，尝试她们的选项，但任何没有一点经验的人都会错过很多东西。一个一个地浏览你的女孩，尝试她们的选项，但任何没有一点经验的人都会错过很多东西。lass='devotion accept'>Accepting</span> 或更好的，应该给她们配上漂亮的衣服、配饰和");
	r.push(App.Encyclopedia.link("生活条件", "生活条件"));
	r.push("任何尚未达到的人都不该如此。当奴隶跨入<span class='devotion accept'>顺从</span>阶段时，再把他们从铺盖和难受的束缚带中换出来；在那之前，好日子只是浪费");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("而且会宠坏她们。给 <span class='health dec'>不健康</span> 奴隶用治疗药，给每个人用激素，因为她们是");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push("并且有良好的前端收益。让所有人锻炼或节食，以达到基本的健康水平和有吸引力的（不是<span class='warning'>红</span>）");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("weight"), "."));
	r.push("把你前任留下的女孩卖掉换取种子");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("并选择最有利可图的选项；有办法将其最大化，但以后再操心吧。查看生态建筑管理菜单。你应该有");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("升级安保系统、建造");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("女学生领袖套房"), ","));
	r.push(`and to buy the kitchen upgrade; this will make dieting work faster. Check out the slave market, and buy a single bargain slave: <span class="cash">${cashFormat(2000)}</span> is good. Put her in the suite: if she won't go, abuse her until she will. Open the personal attention menu, and fix your Head Girl's flaws; 软化很强大，但耗时更长，而我们现在专注于基础。 <strong>Save the game</strong> and end the turn.`);
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "回合结束报告");
	r = [];
	r.push("Read this, and note all the colored text. Pay particular attention to <span class='warning'>red,</span> <span class='trust dec'>gold,</span> or <span class='devotion dec'>orchid</span> text; these are generally bad. Being a slave whore is a hard life, and some trouble is inevitable. But take particular note of things like slaves losing");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("health"), ","));
	r.push("becoming");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("fearful", "Trust"), ","));
	r.push("or");
	r.push(App.Encyclopedia.link("hating", "从叛逆到忠诚"));
	r.push("你由于他们的");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("rules", "Rules Assistant"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("conditions", "生活条件"), ","));
	r.push("或其他奴隶——这些是你可以控制的。重新加载你的存档，并调整选项来处理这些方面。（首席女奴的专属女奴可能会日子不好过；你无法影响这一点。）由于你的首席女奴有自己的奴隶帮她打理家务，她将与你的两名奴隶一起工作。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "经济与事件");
	r = [];
	r.push("经济报告提供了一些趣味，但在你手头宽裕之前，最好还是别动那些选项。之后会陆续出现一两个事件，你可以随意刷新页面（大多数浏览器按 F5 键）来看看不同选项会带来什么后果。一般来说，尽量选择那些能给你带来更多好处的选项。");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("并改进");
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "从叛逆到忠诚"), "."), ["devotion", "inc"]));
	r.push(App.Encyclopedia.link("Trust", "Trust", "信任公司"));
	r.push("and");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("可以等待。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "继续推进");
	r = [];
	r.push("希望你的许多奴隶在这一周里学到了技能");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("whoring"), "."));
	r.push("技能等级分为三个级别（例如 <span class='cyan'> 老练妓女 </span> 或 <span class='cyan'> W+++ </span>），这是最高级别，但没有阴道的奴隶只能获得两个完整的性技能等级。当你度过最初的十周左右时，许多奴隶的卖淫和性技能将达到最大值。当他们达到最大值时，将他们转为");
	r.push(App.Encyclopedia.link("公共服务", "公共服务"));
	r.push("直到它们达到最大值");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("娱乐技能", "娱乐技能"), ","));
	r.push("然后再让她们回去卖淫，因为交叉训练会提高她们的卖淫表现。当你的女主管替补技能满级后，让她成为女主管，并训练她所取代的那位熟女。轮换你的个人关注；目前，先修正");
	r.push(App.Encyclopedia.link("quirks"));
	r.push("最");
	r.push(App.Encyclopedia.link("devoted", "从叛逆到忠诚", "虔诚 接受"));
	r.push("拥有任何东西的奴隶，因为这是每回合最大化成功机会的最佳方式。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(`注意你的现金流。如果现金流为正，并且你已经攒下了大约 <span class='cash'>${cashFormat(10000)}</span> 的充足缓冲资金，那就等奴隶市场的价格自然回落，等你的初始姑娘们训练得差不多之后，再买一两个姑娘来调教；不过，如果新买的姑娘……你可能得先把她们关起来或让她们休息一阵。`);
	r.push(App.Encyclopedia.link("rebellious", "从叛逆到忠诚", "虔诚 抗性"));
	r.push("或生病。如果你得到一个处女，考虑施加贞操装置以保值待售。当价格高时，考虑卖掉任何没有缺陷且已发现性癖好的人，因为这会最大化价值加成。在十个回合内，你应该能获得不错的每周利润，当价格有利于出售时，转售奴隶会充实你的银行。一旦你对卖淫机制有信心，考虑建造一个");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("brothel"), "."));
	r.push("你的候补女仆长会是个很好的");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("madam"), "."));
	App.Events.addParagraph(f, r);

	return f;
}, "guide");

App.Encyclopedia.addArticle("如何游玩", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("这并不是一个玩家角色奴隶主是某种神奇性爱之神、仅凭存在就能让女性变成顺从者的游戏。这意味着神志正常的奴隶往往会失去服从，并且");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任公司"));
	r.push("如果你不采取任何措施维持他们的精神状态，它们会随时间变化。精神属性有最大值和最小值。这些值有些“粘滞”，所以处于最低值的奴隶");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
	r.push("例如可能需要额外的一击才能摆脱这种状态。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("Maximized");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
	r.push("and");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("并非无用；如果这些属性中的一个达到最大而另一个没有，多出的");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
	r.push("or");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("会提升另一个。如果两者都达到最大化，玩家将获得");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("相反。然而，如果两者都很低，相关的奴隶容易精神崩溃，并且通常毫无用处。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("奴隶的健康极其重要。健康通常会提升美貌和工作表现。大多数改造药物和手术会损害健康，而治疗药物和休息则能恢复健康。极度不健康的奴隶可能会死亡，而极度健康的奴隶在许多任务中会获得可观的加成。健康损害通常与奴隶当前的健康状况成比例，因此如果奴隶已经不健康，受伤会对她造成更严重的伤害。将健康指标显示为红色的奴隶调离工作、休息一周通常是明智之举。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("左侧界面栏的第一个按钮始终会不执行任何操作直接继续游戏。如果你想快速推进游戏，请反复点击该按钮。当你面对一个菜单且不想选择任何选项时，该按钮也可作为“以上皆非”的选项。<strong>空格键也可以推进游戏。</strong>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("作者玩过几款其他方面不错的 H-Game，其中很难准确理解风味描述在数值上究竟意味着什么。因此，本游戏通常会用彩色文字在描述中标出数值影响。例如：");
	const ul = document.createElement("ul");
	App.Events.addNode(ul, ["<span class='green'>绿色文字</span>表示好的事情，例如<span class='health inc'>健康</span>的奴隶。"], "li");
	App.Events.addNode(ul, ["<span class='red'>红色文字</span>表示不好的事情，比如奴隶生病或受伤。 "], "li");
	App.Events.addNode(ul, ["<span class='yellow'>黄色文本</span>表示中立但值得注意的内容。 "], "li");
	App.Events.addNode(ul, ["<span class='hotpink'>粉色文字</span>表示奴隶对你的好感上升。"], "li");
	App.Events.addNode(ul, ["<span class='mediumorchid'>兰花紫色文字</span>表示奴隶对你的好感下降。"], "li");
	App.Events.addNode(ul, ["<span class='trust inc'>海蓝宝石色文字</span>表示奴隶的……增加",
		App.Encyclopedia.link("trust", "Trust", "信任公司"), "对你的……，以及她对你的恐惧减少。"], "li");
	App.Events.addNode(ul, ["<span class='trust dec'>金色文字</span>表示奴隶的……下降",
		App.Encyclopedia.link("trust", "Trust", "信任度"), " 对你的……以及她对你的恐惧增加。"], "li");
	App.Events.addNode(ul, ["<span class='orangered'>橙红色文字</span>表示一名憎恨您的奴隶对您的恐惧有所下降。 "], "li");
	App.Events.addNode(ul, ["<span class='lime'>青柠色文本</span>表示某项内容已经增长或改善，这通常——但并非总是——是好事。"], "li");
	App.Events.addNode(ul, ["<span class='orange'>橙色文本</span>表示某物缩小或退化了，这通常（但并非总是）是坏事。"], "li");
	App.Events.addNode(ul, ["<span class='cash'>黄绿色文字</span>用于",
		App.UI.DOM.combineNodes(App.Encyclopedia.link("money", "Money", "cash"), "-related"), "event. "], "li");
	App.Events.addNode(ul, ["<span class='coral'>珊瑚色文本</span>用于简单标识符，可一眼查看奴隶的大致类型，同时削弱恋物癖。 "], "li");
	App.Events.addNode(ul, ["<span class='lightcoral'>浅珊瑚色文字</span>用于奴隶的性癖增强或形成时。"], "li");
	App.Events.addNode(ul, ["<span class='lightgreen'>浅绿色文字</span>用于表示积极关系。"], "li");
	App.Events.addNode(ul, ["<span class='lightsalmon'>浅鲑鱼色文字</span>用于表示竞争关系出现或加剧。 "], "li");
	App.Events.addNode(ul, ["<span class='libido inc'>的紫文本</span>意味着性欲的增加。 "], "li");
	App.Events.addNode(ul, ["<span class='libido dec'>卡其色文字</span>表示性欲下降。"], "li");
	r.push(ul);
	App.Events.addParagraph(f, r);

	r = [];
	r.push("<strong>值得注意的是</strong>，如果某个场景没有彩色文本，它就不会影响奴隶的属性。例如，主屏幕上可用的简短性爱场景大多没有次数限制，也不会对游戏进程产生任何实质影响：它们只是为了增添娱乐性和感官刺激而存在。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("这款游戏产生的可见文本比许多文字类H游戏要少；这是因为大多数文本都有大量变体，会根据奴隶的身体、精神状态等发生变化。作者故意让一些变体只有在极端属性下才会出现，这样即使你玩了一段时间，仍然会有新内容可探索。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("增加来自以下方面的收入");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("prostitution", "Whoring"), ","));
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("获得");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("slutting", "公共服务"), ","));
	r.push("而大多数工作中的表现都会计入所有外貌属性（没错，每一项；不过有些或多或少更重要），");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("性技能", "Skills"), ","));
	r.push("a slave's");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("health"), ","));
	r.push("以及奴隶的孔洞状态。从新手到老练的妓女，收入会受到非线性的影响，因为新手会得到很好的");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("因其清新娇小");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("因她的技能，而老手会得到相反的。那");
	r.push(App.Encyclopedia.link("fetishes"));
	r.push("并且在主菜单上显示为粉色文字的物理状态（巨乳、双性恋等）会提供加成。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("本游戏并非刻意设计得极其困难，但它的平衡性设定为：为了达成某些最佳事件结果，并最终为了生存，玩家必须建立一个能赚取可观利润的商业帝国。利润是必要的，因为玩家会希望在游戏后期进行一些重大支出。低买高卖，并始终努力改善你的奴隶。即使是像花几周时间亲自关注来修复，也必须确保每一个细节都达到极致——汗水、泪水、甚至鲜血，都要被榨取到最后一滴。");
	r.push(App.Encyclopedia.link("心理缺陷", "Flaws"));
	r.push("并增强");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
	r.push("奴隶转售时能带来可观的利润。");
	App.Events.addParagraph(f, r);

	return f;
}, "guide");

App.Encyclopedia.addArticle("键盘快捷键", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(`The uppermost button (在事件和报告中，它用于继续游戏；在菜单中，它则起到返回按钮的作用) 在左侧界面栏中可通过根据情境变化的快捷键激活; <strong>${App.UI.Hotkeys.hotkeys("endWeek")}</strong> 用于从主菜单结束本周，以及 <strong>${App.UI.Hotkeys.hotkeys("nextLink")}</strong> 用于在其他所有情况下继续。`);
	App.Events.addParagraph(f, r);

	r = [];
	r.push(`在奴隶的个人菜单中，<strong>${App.UI.Hotkeys.hotkeys("prev-slave")}</strong> 将移动到最后一个奴隶，<strong>${App.UI.Hotkeys.hotkeys("next-slave")}</strong> 将移动到下一个。`);
	r.push(`通过 <strong>${App.UI.Hotkeys.hotkeys("Manage Personal Affairs")}</strong> 查看您的个人事务，并通过 <strong>${App.UI.Hotkeys.hotkeys("Personal Attention Select")}</strong> 查看每周行动。`);
	const ul = document.createElement("ul");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Rules Assistant")}</strong>将打开RA规则。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Manage Arcology")}</strong> 将解锁生态建筑管理。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Options")}</strong>将打开选项菜单。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Buy Slaves")}</strong> 将开启奴隶市场。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("BG Select")}</strong> 将解锁保镖管理。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Future Society")}</strong> 将解锁未来社会。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Manage Penthouse")}</strong>将打开管理顶层公寓。`], "li");
	App.Events.addNode(ul, [`<strong>${App.UI.Hotkeys.hotkeys("Manage Penthouse")}</strong> will <strong>only open</strong> 主页上的女班长管理。`], "li");
	r.push(ul);
	App.Events.addParagraph(f, r);

	r = [];
	r.push("几乎所有按键都可以在快捷键设置中重新绑定，游戏中可通过 侧边栏 -> 选项 -> 快捷键设置 进入。");
	App.Events.addParagraph(f, r);

	return f;
}, "guide");

App.Encyclopedia.addArticle("穹顶建筑界面", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("生态城界面是主菜单顶部的大型表格显示区。它被设计成生态城的抽象表现。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("它被划分成不同的层级和区域。层级是水平排列的行。这是一座巨大的建筑，每一层级都包含无数层楼。区域则是这些层级的切片。例如，某个层级若分为四个区域，那么每个区域都占据该层级下每一层楼的四分之一。每个区域在界面上都有一个独立的格子，每个区域都由设施、租户或两者的组合所占据。不同类型的区域使用者会用不同的颜色边框来区分。只需点击区域内的文字，便可查看并更改该区域的内容。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("最上层是顶层公寓。玩家角色及其直接监管的奴隶居住于此，并且可以用多种设施进行升级；这些设施安装后，会在界面中的顶层公寓添加对应的快捷入口。部分设施可容纳玩家角色的一些性奴，这些性奴被锁链束缚，被迫在设施内进行各种肮脏的性行为，甚至被迫吞咽彼此的体液。与其他所有扇区不同，顶层公寓始终归玩家所有，不能出售。其他每个扇区都可以由私人拥有，从而削弱玩家对这座生态建筑的控制。私人拥有的扇区可以购买，或通过使用");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("如果玩家角色的");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("极高。无论其中的内容是什么，私有区域的边界都以红色标出。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("再往下一层，有三个区，是漫步区，这是一个主要的社交区域，容纳了大多数为生态建筑城居民服务的商业场所。漫步区默认由商店占据，如果玩家角色拥有该区，它们将自动被商业租户入驻，并向玩家角色支付租金。漫步区可以升级为");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("brothels", "Brothel"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("clubs", "Club"), ","));
	r.push("或是商店的升级版，能吸引有助于推进特定");
	r.push(App.Encyclopedia.link("未来社会", "Future Societies"));
	r.push("模特，并且仍然提供租金。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("接下来的三个层级拥有四个区域，默认为居住区并由公寓占据。这些公寓居住着弧形生态城市的居民，他们需要支付租金，而他们的存在间接地极为重要，因为他们决定了本地对性服务的需求水平，这些性服务由妓女、公务员以及其他被迫从事性工作的奴隶提供。公寓可以升级，选择增加密度或是提升奢华程度。密集型公寓会增加居民人口，因此如果玩家依赖出售或赠送性服务，这种公寓有助于维持需求的高涨。奢华公寓则会显著提升弧形生态城市的繁荣度，因此当性服务需求不是优先事项时，这种公寓是更优的选择。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("拥有五个扇区的第一层是中央大厅。与漫步道一样，这里也设有商铺，但更侧重于大宗贸易，较少关注市民的奢侈品需求，并且包括生态建筑群的奴隶市场。它的扇区默认由市场占据，市场会支付租金。中央大厅的扇区可以升级为");
	r.push(App.Encyclopedia.link("pit"));
	r.push("用于战斗奴隶，一个");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("arcade"), ","));
	r.push("或进入玩家角色的旗舰店");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("corporation", "公司"), "."));
	App.Events.addParagraph(f, r);

	r = [];
	r.push("最低的层级，同样拥有五个区域，是服务层级。其区域默认由制造业占据，当然会支付租金。如果玩家专注于低级奴隶，其区域可以升级为围栏，以增加总数");
	r.push(App.Encyclopedia.link("卑微奴隶", "杂役奴隶"));
	r.push("可以留在生态建筑中，或投入血汗工厂，以利用生态建筑中杂役奴隶的劳动力。或者，这些区域可以升级为一个");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("dairy"), ","));
	r.push("或进入兵营，这会降低玩家角色所雇佣佣兵的每周维护费用。");
	App.Events.addParagraph(f, r);

	return f;
}, "guide");

App.Encyclopedia.addArticle("技巧与提示", function() {
	const f = new DocumentFragment();
	let r;

	App.UI.DOM.appendNewElement("p", f, "低买高卖。");

	r = [];
	r.push("奴隶在完成其他任务后，有时会自动进入休息状态。但如果游戏判定她不该休息，她的安排就会在主菜单上被标记为 <span class='freeAssignment'>青柠色、加粗并带有下划线 </span>，以此警告玩家。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("如果新奴隶不怕你，就让她怕你。只有到那时，才能开始调教她");
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "从叛逆到忠诚"), "."), ["devotion", "accept"]));
	App.Events.addParagraph(f, r);

	r = [];
	r.push("个人关注任务应当有策略地使用。它是提升奴隶最有效的单一方式，因为很可靠。奉献和");
	r.push(App.Encyclopedia.link("trust", "Trust"));
	r.push("一周内的增长通常有上限。然而，亲自关注会取消这些上限。对于已经被充分驯服、过着相当奢华生活的奴隶，这一效果最为强大。由于有这么多因素推高奉献度，并且");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("trust", "Trust"), ","));
	r.push("使用个人关注来移除上限可以快速最大化两项属性。转而专注于业务（通过不选择奴隶进行个人关注）也很强大。这样做会产生");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("与……的量成正比");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("手头有<strong>和</strong>会提高繁荣增长，从而增加未来的租金收入。");
	App.Events.addParagraph(f, r);

	return f;
}, "guide");

App.Encyclopedia.addArticle("设计你的主人", function() {
	const outer = document.createElement("p");
	const showSecExp = V.secExpEnabled > 0;

	outer.append(content(showSecExp));

	return outer;

	/**
	 * @param {boolean} showSecExp
	 * @returns {DocumentFragment}
	 */
	function content(showSecExp) {
		const f = new DocumentFragment();
		let r;

		r = [];
		r.push("这发生在FC游戏开始时：在主游戏过程中无法更改PC的历史。玩家必须选择职业背景、传闻中获取生态建筑的方法以及年龄组；然后从一些大致的身体和性别选项中进行选择。");
		App.Events.addParagraph(f, r);

		r = [];
		r.push(`<strong>财富</strong> 是 <strong>职业背景</strong> 和 <strong>传闻中获得摩天大楼的方式</strong> 选项中的一个选择。两者都会为你提供 <span class="cash">${cashFormat(10000)}</span>，如果两者都选择，总共会提供 <span class="cash">${cashFormat(30000)}</span>。作为 <strong>背景选项</strong>，这意味着你起始的奴隶将拥有两个免费的性技能等级`);
		if (showSecExp) {
			r.push("和维护");
			r.push(App.Encyclopedia.link("authority", "安全扩展", "darkviolet"));
			r.push("会更加困难，但宣传中心的升级将会");
			r.push(App.Encyclopedia.link("cheaper.", "Money", "cash"));
		} else {
			r.push(r.pop() + ".");
		}
		App.Events.addParagraph(f, r);

		App.UI.DOM.appendNewElement("h3", f, "职业背景选项");
		const p = document.createElement("p");
		p.append("曾是");
		let ul = document.createElement("ul");

		r = [];
		r.push("<strong>企业主</strong> <span class='note'>（也称资本家）</span>会增强以商业为重点的个人关注，提高");
		r.push(App.Encyclopedia.link("money", "Money", "cash"));
		r.push("当选择以商业为重点的个人关注时，它会产出并提升生态建筑的繁荣度。此外，");
		if (showSecExp) {
			r.push("宣传中心中的升级将会");
			r.push(App.Encyclopedia.link("cheaper", "Money", "cash"));
			r.push("and");
		}
		r.push("你的初始奴隶将免费获得一级卖淫技能。开局时已掌握");
		r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Trading", "电脑技能"), "."));
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>私人安保承包商</strong> <span class='note'>（也称为雇佣兵背景）</span>大幅降低了你雇佣雇佣兵的成本。");
		if (showSecExp) {
			r.push("安保总部的升级将是");
			r.push(App.Encyclopedia.link("cheaper.", "Money", "cash"));
		}
		r.push("你的初始奴隶将可以自由");
		r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
		r.push("可用。力量要求会赋予更高的初始肌肉量。开局时已掌握");
		r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Warfare", "电脑技能"), "."));
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>奴隶监工</strong>增强以奴隶为重点的个人关注，增加加成");
		r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
		r.push("or");
		r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
		r.push("用于许多训练用途，或防止其丢失。");
		if (showSecExp) {
			r.push(App.Encyclopedia.link("Authority", "安全扩展", "darkviolet"));
			r.push("将更易于维护。此外，安保总部的升级将");
			r.push(App.Encyclopedia.link("cheaper.", "Money", "cash"));
		}
		r.push("因应付不听话的奴隶而体格健壮。");
		r.push("初始奴隶会更便宜，而且已经掌握了");
		r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Slaving", "电脑技能"), "."));
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>建筑工程师</strong>为许多<span class='cash'>建筑升级和扩建</span>提供显著折扣。此外，建筑一开始就已经安装了<span class='positive'>基础经济升级</span>。开始时已经掌握");
		r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Engineering", "电脑技能"), "."));
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>医生</strong>允许玩家角色亲自进行手术，提供<span class='cash'>手术费用折扣</span>和<span class='positive'>减少由此产生的健康损伤</span>。此外，如果玩家角色进行手术，奴隶可能会对此有不同的反应，初始奴隶将有免费植入物可用。开始时已经掌握");
		r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Medicine", "电脑技能"), "."));
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>随从</strong>在获得新奴隶时，会一次性提升该奴隶的娱乐、卖淫和两项性技能。此外，社会不会轻易接受由前妓女领导，你将受到严厉的");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		if (showSecExp) {
			r.push("and");
			r.push(App.Encyclopedia.link("authority", "安全扩展", "darkviolet"));
		}
		r.push("每周的亏损。你可以把空闲时间用来出卖身体换取");
		r.push(App.Encyclopedia.link("money,", "Money", "cash"));
		r.push("以大量……为代价");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>名人</strong>提供额外");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		r.push("游戏开始时");
		if (showSecExp) {
			r.push("以及宣传中心的升级将会");
			r.push(App.Encyclopedia.link("cheaper.", "Money", "cash"));
		} else {
			r.push(r.pop() + ".");
		}
		r.push("初始奴隶将免费获得一级娱乐技能。");
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>仆人</strong>会为一名奴隶的");
		r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
		r.push("and");
		r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "从叛逆到忠诚"), "."), ["devotion", "accept"]));
		r.push("此外，社会不会认可由一名前仆从来统治，你将会面临");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		if (showSecExp) {
			r.push("and");
			r.push(App.Encyclopedia.link("authority", "安全扩展", "darkviolet"));
		}
		r.push("每周亏损。你可以利用空闲时间，发挥以往经验，大幅降低顶层公寓的开销。即使不专注于这样做时，你也会被动地降低开销。");
		r.push("你过去的生活让你依赖奴隶食物，而这与你提高的生育能力毫无关系。");
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>帮派头目</strong>提供一次性的奴隶健康加成和一级免费战斗技能。此外，社会不会认可一个帮派混混来掌管，而你将面临");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		r.push("每周损失。新奴隶很可能已听说过你之前的事迹而惧怕你。");
		r.push("你的经历让你变得强壮而凶猛。");
		if (showSecExp) {
			r.push("你懂得如何讨价还价奴隶并彰显你的");
			r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("authority", "安全扩展"), "."), "darkviolet"));
			r.push("此外，安保总部的升级将会是");
			r.push(App.Encyclopedia.link("cheaper.", "Money", "cash"));
		}
		r.push("你知道如何讨价还价买卖奴隶。你可以利用空闲时间运用以往的经验，开辟另一种收入来源，不过这并无保证。");
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>入侵专家</strong>为初始奴隶提供一级免费的<span class='intelligent'>智力。</span>此外，某些升级可能");
		r.push(App.Encyclopedia.link("cheaper", "Money", "cash"));
		r.push("你或许能找到替代方法来");
		if (showSecExp) {
			r.push("问题，但你会发现");
			r.push(App.Encyclopedia.link("authority", "安全扩展", "darkviolet"));
			r.push("很难维持。");
		} else {
			r.push("problems.");
		}
		r.push("然而，把所有时间都花在你的岗位上，导致你的肌肉低于平均水平。");
		r.push("开始便已掌握");
		r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Hacking", "电脑技能"), "."));
		App.Events.addNode(ul, r, "li");

		p.append(ul);
		f.append(p);

		r = [];
		let text;
		if (showSecExp) {
			text = "隐藏 安全体验 详情";
		} else {
			r.push("使用该游戏的玩家");
			r.push(App.Encyclopedia.link("安全扩展", "安全扩展"));
			r.push("mod可能希望用……查看此页面");
			text = "附加详情";
		}
		r.push(App.UI.DOM.combineNodes(App.UI.DOM.link(text, () => {
			$(outer).empty().append(content(!showSecExp));
		}), "."));
		App.Events.addParagraph(f, r);

		App.UI.DOM.appendNewElement("h3", f, "传闻中的收购选项");
		ul = document.createElement("ul");
		r = [];
		r.push("<strong>努力工作</strong>为双方提供一次性加成");
		r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
		r.push("and");
		r.push(App.Encyclopedia.link("trust", "Trust", "信任接受"));
		r.push("当获得新奴隶时。");
		r.push("如果你的职业选择不提供力量加成，则提供力量加成。");
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>强制</strong>意味着如果一名奴隶没有足够的");
		r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
		r.push("获取时服从，这个选项会让她恐惧并降低她的");
		r.push(App.Encyclopedia.link("trust", "Trust", "信任接受"));
		r.push("到了她应该服从的地步。");
		r.push("提供力量加成。");
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>社会工程</strong>意味着你将一开始就解锁第一个社会选项，因为你操纵了生态建筑城的居民。");
		App.Events.addNode(ul, r, "li");

		r = [];
		r.push("<strong>幸运</strong>提供额外");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		r.push("在游戏开始时提供，但主游戏开始后便不再有持续优势。");
		App.Events.addNode(ul, r, "li");

		App.UI.DOM.appendNewElement("p", f, ul);

		App.UI.DOM.appendNewElement("h3", f, "年龄组");
		r = [];
		r.push("年长的个人助理更容易享受");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		r.push("维护，但拥有较低的");
		r.push(App.Encyclopedia.link("性能量", "性能量"));
		r.push("而更年轻的 PC 则相反。");
		App.Events.addParagraph(f, r);

		App.UI.DOM.appendNewElement("h3", f, "身体与性别选项");
		r = [];
		r.push("所有主角身体变化都会改变场景，但它们的主要机制效果体现在");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		r.push("维护。女性化选项会更难维护");
		r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
		r.push("不提供任何玩法优势，使扮演女性化主角成为一种增加难度的形式。还有其他一些次要的玩法差异，包括奴隶根据吸引力对主角产生不同反应，但这些都相当微小。");
		App.Events.addParagraph(f, r);

		return f;
	}
}, "guide");

App.Encyclopedia.addArticle("优生学指南", function() {
	const outer = document.createElement("div");
	const r = new SpacedTextAccumulator(outer);

	r.push("与大多数其他未来社会不同，优生学极大地改变了游戏的基调和机制。在尝试优生学之前，建议先熟悉《Free Cities》以及未来社会的整体玩法。本指南将帮助你了解启用优生学时涉及的一些机制差异。");
	r.toParagraph();

	r.push("社会精英");
	r.toNode("h3");

	r.push("优生未来协会的宗旨是，社会精英是一个更优越的人类阶层。虽然“优生”这一名称暗示着遗传上的优越性，但该运动真正的核心其实是维持权力的层级结构，而不是遗传学本身，就像现实世界中大多数优生运动所关注的那样。");
	r.toParagraph();

	r.push("通过将影响力授予社会精英，你可以加入他们，但代价是失去对你的弧学的控制。与其他未来社会不同，当你接受优生学时，你将把对自身弧学的绝对控制权让渡给社会精英。作为交换，他们通过自己的人脉为你提供显著的增益，包括弧学升级和医疗程序的折扣、债务保护，以及提前接触先进技术如克隆和器官植入。");
	r.toParagraph();

	r.push("在", App.Encyclopedia.link("新帝国主义摩天大楼", "Neo-Imperialism"), "社会精英也充当你的 <strong>Barons</strong>; 从机制角度来看，它们的作用方式大致相同。");
	r.toParagraph();

	r.push("第一阶段：建立优生社会");
	r.toNode("h3");

	r.push("当你首次采用优生学时，你应该尽一切可能鼓励快速采用FS并满足社会精英。这一阶段与其他未来社会的采用阶段类似，但失败的惩罚要严重得多：你将失去大量声望，许多富裕市民将离开你的摩天大楼，你的繁荣度将下降，FS将被设置一个倒计时，在此期间无法再次采用。社会精英对你的具体期望可在", App.Encyclopedia.link("Eugenics", "优生学重点"), "百科全书的这一部分。让你的奴隶佩戴贞操带，或者彻底地将他们绝育——尤其是男奴，这是最关键的步骤。在这一阶段，你绝不能允许任何被你控制的奴隶怀孕；如果已有奴隶怀孕，必须在实施优生计划之前，将胎儿彻底清除。");
	r.toParagraph();

	r.push("第二阶段：满足社会精英");
	r.toNode("h3");

	r.push("Once Eugenics is fully adopted, you'll probably want to keep the Societal Elite happy for a little while. Adopting the Eugenics Slave Market Regulations will help with this. At this point, you can also begin breeding slaves if you have enough reputation. Enact the \"Elite Breeder Eligibility\" policy and play through the mini-event. After that, the requirements for getting slaves approved as a breeder are found in Personal Affairs in the \"Elite Breeder Qualifications\" section; this will be customized for your arcology based on your other Future Societies. Select a slave you think will pass, and choose \"Breeder Eligibility Exam\" in their Physical Regimen. If they pass, they'll get a breeding mark and the Elite will be happy instead of angry when you get them pregnant. Do not let the public get your breeding slaves pregnant; only you and the Societal Elite should father their babies. Also note that marked breeding slaves have additional restrictions placed on them (某些类型的伤害性手术、激素治疗、参与战斗以及大型性玩具等均被禁止).");
	r.toParagraph();

	r.push("如果你扮演的角色拥有女性生殖器官，社会精英会强迫你为他们怀上一个孩子。如果他们在其他方面对你还算满意，你可以拒绝，但仍有机会让其他奴隶被批准作为繁育者。同意为社会精英怀孩子，是让他们对你保持满意并继续掌控你身体的好办法。");
	r.toParagraph();

	r.push("第三阶段：接管尝试");
	r.toNode("h3");

	r.push("你可以随心所欲地继续与社会精英合作，但某个时候你可能会想重新完全控制你的城邦。幸运的是，一旦优生学在你的城邦中完全扎根，你的社会精英就无法离开……他们只能试图反叛。如果你充分激怒社会精英，他们会试图以暴力推翻你。确保你有一名忠诚且能干的", App.Encyclopedia.link("bodyguard", "Bodyguard"), "在激怒他们之前。让雇佣兵驻扎在你的生态建筑中");
	if (V.SF.Toggle) {
		r.push("或特种部队已激活");
	}
	r.push("在关键时刻也将让你获得更多的积极结果。在你消灭了麻烦的精英之后，你将再次完全掌控你的摩天大楼，并解除各种奴隶限制。");
	r.toParagraph();

	return outer;
}, "guide");

App.Encyclopedia.addCategory("guide", function() {
	const r = [];
	r.push(App.Encyclopedia.link("首次游戏指南"));
	r.push(App.Encyclopedia.link("如何游玩"));
	r.push(App.Encyclopedia.link("键盘快捷键"));
	r.push(App.Encyclopedia.link("穹顶建筑界面"));
	r.push(App.Encyclopedia.link("技巧与提示"));
	r.push(App.Encyclopedia.link("设计你的主人"));
	r.push(App.Encyclopedia.link("优生学指南"));
	return App.UI.DOM.generateLinksStrip(r);
});
