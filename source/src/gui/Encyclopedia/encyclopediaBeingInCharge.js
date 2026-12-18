App.Encyclopedia.addArticle("Being in Charge", function() {
	const f = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", f, "预留给背景文本的后续空间", ["scene-intro"]);
	App.UI.DOM.appendNewElement("p", f, "在下方选择更具体的条目：");
	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("Arcologies and Reputation", function() {
	const f = new DocumentFragment();
	let r;

	const intro = App.UI.DOM.appendNewElement("div", f, "", ["scene-intro"]);
	App.UI.DOM.appendNewElement("p", intro, "生态建筑是未来的城市建筑：几乎完全独立封闭，几乎完全自给自足。在自由城市这个无政府自由主义的‘天堂’里，作为自己生态建筑的所有者，你就像现代版的封建宗主，是领主和主人。");

	App.UI.DOM.appendNewElement("p", intro, "你的生态建筑呈上窄下宽的喇叭状，顶部细如针尖，你住在顶层的顶层公寓，底部则很宽阔。地下基座包含仓储和机械设施。地上最低的几层是商业区；再往上是住宅区。整座建筑外层包裹着茂密的花园和太阳能阵列，结构巧妙，营造出自然采光的走廊和美丽的公园式阳台。");

	App.Encyclopedia.addArticleSource(intro, "Owner's Report");

	App.UI.DOM.appendNewElement("p", f, "你可能希望改善你的生态建筑，但如果愿意，也可以忽略它的发展。");

	r = [];
	r.push("你的<span class='reputation inc'>声望</span>当然已经相当可观了。侧边栏中记录的<span class='reputation inc'>声望</span>特指你作为奴隶主的<span class='reputation inc'>声望</span>。可以通过一些奢侈的行为来提升它，以展示你的慷慨和奢华。一些随机事件可以增加它，但提升你<span class='reputation inc'>声望</span>最可靠的方式是派遣有性技能的奴隶到 arcology 中提供免费的性服务。这项任务与卖淫类似，但产生的是<span class='reputation inc'>声望</span>而不是");
	r.push(App.Encyclopedia.link("money.", "Money", "cash"));
	r.push(`你的`, App.Encyclopedia.link("Concubine"), `而在较小程度上，被分配为你个人性服务的其他奴隶，也直接影响你的<span class='reputation inc'>声誉。</span>维持一个由美丽而有才华的女孩组成的专属后宫，不仅是生态建筑主人最大的福利之一，也是向世界宣告你个人地位与权力的宏大声明。`);
	App.Events.addParagraph(f, r);

	r = [];
	r.push("随着你的<span class='reputation inc'>声望</span>的发展，你可能会有机会引导你 arcology 社会的未来。成功做到这一点将反过来增加你的<span class='reputation inc'>声望</span>，这将使你能够进一步塑造社会。妥善管理社会的发展将对你的<span class='reputation inc'>声望</span>产生递归效应，并可以将其推向极高的高度。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("由于社会发展与声望相辅相成，天生在声望上处于劣势的生态建筑所有者（例如年轻女性）可能会发现，最好发展一种未来社会模式，使她们能在生态建筑发展的早期轻松获得广泛支持。选择在事业起步时专注于尤其具有挑战性道路的生态建筑所有者，例如");
	r.push(App.Encyclopedia.link("Repopulation", "Repopulationism"), "or", App.Encyclopedia.link("Eugenics,", "Eugenics Focus"));
	r.push("可能会发现难以积累并维持足够的<span class='reputation inc'>声望</span>来推动更多的社会发展。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("高 <span class='reputation inc'>声誉</span> 的好处数不胜数。一旦你有了声望，许多商业和奴役机会都会向你敞开。一些最先进的技术只提供给作为奴隶主拥有无可挑剔 <span class='reputation inc'>声誉</span> 的人，许多更高级的奴隶市场也只考虑有声望的买家。你最终可能会声名显赫到仅仅给奴隶烙上你的标记，就能提高她在公开市场上的价值。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("然而，你的 <span class='reputation inc'>声誉</span> 并不会自己维持下去。到了某个阶段，你将变得如此声名显赫，以至于必须持续努力才能维持声望，而且需要完成更伟大的事迹才能进一步提升它。在自由之城，老世界的问题 <span class='clear-formatting'>\\\"你最近为我做了什么？\\\"</span> 被问得更加有力！你很快就会发现，这种 <span class='reputation inc'>声誉</span> 的自然衰减可能在一周结束时压倒你提升它的努力。要克服这一点，必须采取协调一致的策略。");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("Random Events", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("每回合结束时，可能会发生随机事件。几乎所有随机事件都与必要的先决条件挂钩。例如，涉及");
	r.push(App.Encyclopedia.link("rebellious", "From Rebellious to Devoted", "devotion resistant"));
	r.push("如果玩家的所有奴隶都变得顺从，奴隶事件将不再发生。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("通常会出现一种情况，玩家可以从两到三种解决方案中选择一种。请注意，玩家也可以使用侧边栏中的<span class='encyclopedia interaction'>继续</span>按钮选择不采用其中任何一种；实际上，这通常意味着玩家角色只是拒绝卷入其中。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("几乎所有选择都会产生微小影响。最常见的是奴隶对玩家角色的态度变化，但还有其他影响。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("最后，还有一些事件会让玩家有机会获得新奴隶，其中一些可能是独特或有价值的。通常，这些事件会以极低折扣价提供这类牲畜。玩家的……越高，这些事件出现得越频繁");
	r.push(App.Encyclopedia.link("reputation", "Arcologies and Reputation", "reputation inc"));
	r.push("becomes.");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("Costs Summary", function() {
	const f = new DocumentFragment();
	let r;

	const basicDrugCost = V.drugsCost ? V.drugsCost : 100;
	const basicRulesCost = V.rulesCost ? V.rulesCost : 100;

	r = [];
	r.push("Aphrodisiacs are");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push(`and cost <span class='cash'>${cashFormat(basicDrugCost)}</span> weekly; curatives are expensive and cost <span class='cash'>${cashFormat(basicDrugCost * 3)}</span> weekly; while all other drug regimes cost <span class='cash'>${cashFormat(basicDrugCost * 2)}.</span> Standard hormone regimens cost <span class='cash'>${Math.trunc(basicDrugCost * 0.5)}</span> while intensive hormone treatment costs <span class='cash'>${Math.trunc(basicDrugCost * 2 * 0.5)}.</span> Contraceptives cost <span class='cash'>${Math.trunc(basicDrugCost * 0.5)}.</span>`);
	App.Events.addParagraph(f, r);

	r = [];
	r.push(`生活水准为简朴的奴隶吃着寡淡的饮食，并且只能睡在铺盖上。让一名奴隶处于限制性规则下每周花费<span class='cash'>${cashFormat(getLivingExpenses(LivingRule.SPARE, basicRulesCost))}</span>。`);
	App.Events.addParagraph(f, r);

	r = [];
	r.push(`另一方面，享受奢华生活的奴隶会被喂食美味的食物，允许在单独的房间里睡在舒适的床上，并且通常会受到宠爱。这种宽松规则带来的额外奢华，每周需要花费 <span class='cash'>${cashFormat(getLivingExpenses(LivingRule.LUXURIOUS, basicRulesCost))}</span> 用于一个奴隶单独居住一个房间，或者每周花费 <span class='cash'>${cashFormat(2*getLivingExpenses(LivingRule.LUXURIOUS, basicRulesCost, 4))}</span> 用于两个奴隶共用一个房间。`);
	// room-sharing logic in occupiesRoom() in src/js/utilsSlaves.js#L224
	App.Events.addParagraph(f, r);

	if (V.difficultySwitch) {
		App.UI.DOM.appendNewElement("p", f, "随着外部经济持续崩坏，这些成本很可能会随时间上升。如果外部经济复苏，这些成本也可能有所下降。");
	}

	App.UI.DOM.appendNewElement("p", f, "现场的药物制造机可以将你的药物开支减少四分之一甚至一半，但无法完全让你免于在公开市场上购买原料。");

	App.UI.DOM.appendNewElement("p", f, "所列成本仅为基本成本，它们会受到多种修正因素影响，例如经济设置、玩家背景和生态建筑升级。某些升级还可能伴有维护成本。");
	// Does player background actually affect these costs at all? I don't think that's true.
	// Some upgrades may have associated upkeep costs, but the pharmaceutical fabricator doesn't, so why are we bringing that up?

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("Rules Assistant", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("The Rules Assistant"));
	r.push("is a system to apply multiple rule sets to multiple slaves at once. You can apply rules to slaves based on slave");
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "From Rebellious to Devoted"), ","), ["devotion", "accept"]));
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("trust", "Trust"), ","), ["trust", "careful"]));
	r.push("sex drive, health,");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("weight", "Weight"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("muscles", "Musculature"), ","));
	r.push("泌乳、怀孕、胎儿数量、腹部植入物和年龄。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Rule settings"));
	r.push("Rules can be used to control certain aspects of slaves everyday lives, for example to automatically give slaves a certain clothing option, collar, footwear or allow slaves to choose their own outfit. They can be used to give unhealthy slaves curatives to improve their health or to put slaves on a diet so that their");
	r.push(App.Encyclopedia.link("weight"));
	r.push("can be closer to the ideal weight. Rules set to <span class='encyclopedia interaction'>No default setting</span> will not apply that particular condition to slaves. Rules can also be renamed to be more indicative of their intended purpose.");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Rule activation"));
	r.push("In order to apply a rule to slaves, the activation will need to be set. Choose an activation type");
	r.push(App.UI.DOM.combineNodes("(",
		App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "From Rebellious to Devoted"), ","), ["devotion", "accept"])));
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("trust", "Trust"), ","), ["trust", "careful"]));
	r.push("sex drive,");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("health", "Health"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("weight", "Weight"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("muscles", "Musculature"), ","));
	r.push("哺乳、怀孕、胎儿、植入物大小或年龄) and then choose the level at which to apply. For example to apply a rule to obedient slaves, choose");
	r.push(App.Encyclopedia.link("devotion", "From Rebellious to Devoted", "devotion accept"));
	r.push("for the activation and 4 或更高作为下限，通过选择 <span class='encyclopedia interaction'>&gt;=.</span>");
	r.push(`你也可以使用奴隶的任意属性创建自定义条件，这些属性可以在文档中找到说明 <a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/raw/pregmod-master/devNotes/legacy files/slave%20variables%20documentation.md'>here.</a>`);
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("从规则中选择或排除奴隶"));
	r.push("Slaves can be selected for a rule by selecting slaves from the list so that a rule can apply only to them. Slaves can similarly be excluded from a rule.");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Applying a rule to specific assignments"));
	r.push("你只能在下方选择处于单独分配的奴隶来应用规则 <span class='encyclopedia interaction'>应用于指派任务。</span> 例如，规则可以在奴隶执行卖淫任务时给予催情药。<span class='note'>这与自动为奴隶分配任务互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Automatically giving an assignment"));
	r.push("A rule can be set to automatically set a slave to an assignment when activated. For example a");
	r.push(App.Encyclopedia.link("devoted", "From Rebellious to Devoted", "devotion accept"));
	r.push("奴隶可以被设置为自动进入卖淫分配。 <span class='note'>这与将规则应用于分配互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Applying a rule to facilities"));
	r.push("You can apply a rule to slaves in any or all facilities as long as that facility has been constructed. The rule will only apply to slaves within the selected facilities. <span class='note'>这与自动将奴隶送入设施互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Automatically assigning slaves to a facility"));
	r.push("A rule can be set to automatically put a slave into a facility when activated. For example disobedient slaves can be set to automatically be confined in the arcade if it has been constructed. <span class='note'>这与将规则应用于设施互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Saving a rule"));
	r.push("如果你已完成规则设置 <em>make sure to save it</em> by clicking <span class='encyclopedia interaction'>Save rule</span> 在点击其他链接之前，请先滚动到底部，否则你的设置将会丢失。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Applying a rule"));
	r.push("Clicking on <span class='encyclopedia interaction'>Apply rules</span> 将自动保存当前规则，并一次性将全部规则应用到所有奴隶身上。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Adding or removing a rule"));
	r.push("The game starts with 3 基础默认规则设置，但可以根据需要添加更多规则，/or removed as needed. To add a new rule, click <span class='encyclopedia interaction'>在底部添加一条新规则</span>，移除规则也一样，只需点击 <span class='encyclopedia interaction'>Remove rule.</span>");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("The Corporation", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("Once you are fairly reputable and have a large sum of cash in the bank, you will receive a brief end of turn event that unlocks the ability to found a corporation dedicated to slaving. Once this happens, you can incorporate from the <span class='encyclopedia interaction'>侧边栏上的管理公司</span>链接，一旦你'做完这些后，你就可以每周在同一处管理你的公司了。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "Shares");
	r = [];
	r.push("Buying shares from the corporation or issuing new shares will create new shares in the corporation. If you buy them yourself, cash will be transferred from you to the corporation in return for the shares; 如果你指示公司发行新的公开股份,");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("will come into the corporation from the market. If you direct the corporation to buy back shares from the public, cash will be transferred from the corporation to reduce the number of public shares, which will increase your ownership percentage. You are not permitted to give up majority ownership of the corporation. Selling your shares or buying publicly held shares are both transactions between you and your shares and shareholders and their shares. All transactions impact the stock price.");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "Divisions");
	App.UI.DOM.appendNewElement("p", f, "The corporation consists of divisions. Starting up your corporation requires you to choose a single division as starting point and you will be able to expand into linked divisions once you have grown sufficiently in size. There are 3 general categories of divisions; acquisition, modification and exploitation. The first consists of legal and extralegal enslavement and they feed fresh slaves into either your corporation or the market at large. Investing in one of these is a good starting point when slave prices are high. Do note that each slave acquired and sold reduces the demand for slaves on the market. This means little at first, but when large enough will impact the market significantly.");
	App.UI.DOM.appendNewElement("p", f, "The second category consists of slave breaking, physical slave modifications and slave training. These divisions either take improvable slaves from your acquisition divisions or the slave market and improve them. Slaves can go from breaking to physical modifications to training and become highly valuable slaves by the end of it. If the slave market is balanced or you are looking for a safe initial investment these divisions are a good choice. Their market impact is neutral, buying slaves reduces supply but selling them back onto the market reduces demand by the same amount.");
	App.UI.DOM.appendNewElement("p", f, "The final category consists of an arcade, menial services, dairy and escort division. These divisions require a particular quality of slave and then put them to work in their respective fields. As these divisions operate they will have to write off some of their slaves and replace them with fresh ones, you can provide these slaves through your acquisition or modification divisions or the market. Whenever prices are low these divisions operate at a higher margin, making them a great first division when slave prices are low. Do note that each slave bought from the market reduces the supply of slaves. As these divisions grow and write off more and more slaves each week, replenishing them from the market will begin to impact the market significantly.");

	App.UI.DOM.appendNewElement("h3", f, "Management");
	App.UI.DOM.appendNewElement("p", f, "你的第一个部门将自动买入并/or sell slaves in order to do business and make money. It is up to you to decide when to expand the division's capacity, but investing aggressively early will pay off in the long run. Once your corporation has gotten a little time to grow its value (奴隶价值、分部价值、手头现金和预留分红的总和) the end of week report will prompt you that a new division can be added. This requires a significant cash investment so you may have to save up a little. Adding divisions comes with efficiency benefits, but also adds overhead costs. Adding a second division will hardly slow you down, but as you grow these costs grow ever larger; 取决于分部的数量，也取决于它们的规模。");
	App.UI.DOM.appendNewElement("p", f, "Any new division will have at least one direct link to your current divisions, meaning it can either use slaves from a division or provide them to another division. New divisions are not automatically set to buy and/or sell slaves from the market. It is expected you either manually move slaves between divisions or sets up automatic links between them using several rules.");
	App.UI.DOM.appendNewElement("p", f, "You have the ability to reduce the size of your divisions or dissolve them entirely. While this only recoups 80% of the investment it may sometimes be prudent to do so, i.e. in case market conditions have become unfavorable for the division and/or overhead costs are becoming oppressively high. Also note that divisions become less efficient the larger they get (even without considering overhead), eventually growing it further will hurt your profit, not improve it. You will want to cut your losses early or otherwise suffer the consequences.");
	App.UI.DOM.appendNewElement("p", f, "In order to personally benefit monetarily from your corporation you will have to decide how much of its profit will be set aside to be paid out as dividends. Setting low or no dividends allows for rapid development, while siphoning a lot of profits away from the corporation will slow it down significantly. Please note that the corporation does not pay out every week but only every quarter (13 weeks).");

	App.UI.DOM.appendNewElement("h3", f, "Slave Sales");
	App.UI.DOM.appendNewElement("p", f, "Once a corporation is created, it will get its own establishment in the slave market. As the corporation's value increase, it can be given direction about what kind of slaves it should train and how it should train them, which will affect the slaves seen in the corporate catalog. As with divisions; the higher your corporation'的价值越高，允许你选择的专精就越多。你的公司's divisions determine which specialization options are available. Each division has a unique specialization associated with it while many others are slightly more general and linked to either acquisition or modification. All kinds of restrictions may apply depending on Future Society choices and the size of your divisions. Several specializations can be enhanced beyond the first choice, but again you may need to satisfy certain conditions first.");
	r = [];
	r.push("If the corporation'的奴隶具有使其对生态建筑特别有吸引力的特质's 市民，公司将获得更高的利润，并且");
	r.push(App.Encyclopedia.link("future society", "Future Societies"));
	r.push("creating the demand will progress more rapidly due to the supply of appealing slaves. All arcologies present in the Free City will interact with the corporation this way, making shares in a corporation which supplies girls that appeal to the whole city extremely lucrative.");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("Sexual Energy", function() {
	const f = new DocumentFragment();
	let r;

	App.UI.DOM.appendNewElement("p", f, `Though you're (naturally) a virile, oversexed oligarch, even your reserves of sexual energy are not infinite. They're impressive, but not infinite. Since one turn represents one week, the game does not allow you direct control over every sexual interaction between you character and your slaves. Put another way, the game assumes there's an impressive amount of off-screen sex going on between the you and your chattel.`);

	r = [];
	r.push(`Your sexual energy can have gameplay effects. Though of course all slaves are at the owner's sexual beck and call, some assignments and training methods involve close sexual attention by yourself. If a large number of slaves are subject to this, your attention will be somewhat diluted, and the effects on each slave will be reduced. Slaves assigned to be <em>fucktoys</em> and serve in the <em>master suite</em> count towards a hidden estimation of your sexual foci. With two or fewer such slaves, the your sexual attention on these slaves will be intense and have intense effects. With five or more, the you may have some difficulty in using every slave every day, diluting the mental effects of being one's personal sex toy.`);
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("p", f, `It is possible to raise these limits by focusing on sexual decadence for the week. By paying less attention to business and not using sexual training on specific slaves, you will have more energy to spare and can offer intense sexual attention to three slaves or give sexual attention to up to seven slaves without dilution.`);

	App.UI.DOM.appendNewElement("p", f, `还有其他几种提升你性精力的方法。`);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("PC Skills", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("Trading"));
	r.push("signifies how efficient you are at making exchanges. Provides more passive income the higher it is. Can be increased through acquiring slaves.");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Warfare"));
	r.push("is an indication your combat prowess. Cuts cost of housing mercs in half. Can be increased through use in relevant situations.");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Hacking"));
	r.push("is an indication of your effectiveness at manipulating computer systems. Higher levels make technological upgrades");
	r.push(App.Encyclopedia.link("cheaper", "Money", "cash"));
	r.push("or free, provides a boost situations where fame is measured digitally. Can be increased through choosing to <span class='encyclopedia interaction'>将你的入侵服务卖给出价最高者</span> 一旦在具备以下条件后该选项可用 <em>some</em> 技能并购买技术升级。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Slaving"));
	r.push("improves your effectiveness as a slave driver. At max level it allows you to more easily spot");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("gingering", "Gingering"), "."));
	r.push("可以通过履行奴隶监工的职责来提升。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Engineering"));
	r.push("is a sign of how effective you are building and maintenance. Mastering the skill reduces the cost of <span class='cash'>arcology upgrades and expansions.</span> Can be increased through purchasing arcology upgrades or expanding facility capacity. If the");
	r.push(App.Encyclopedia.link("Security Expansion"));
	r.push("模组已启用，修复你的生态建筑也会提升该技能。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Medicine"));
	r.push("shows how effective you are treating wounds. Max level reduces a slave's health and");
	r.push(App.Encyclopedia.link("trust", "Trust", "trust careful"));
	r.push("loss during surgery.");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("除了上述提升技能的方法之外 (if any), 它们都可以通过留用一名训练师来学习");
	if (V.SF.Toggle && V.SF.Active >= 1) {
		r.push("or by talking to/learning from The Colonel");
	}
	r.push(r.pop() + ".");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("Drug grades and you", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, ["为公民生产的消费级药物与专供奴隶使用的奴隶级药物之间存在三项重要区别:"], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Health:", ["strong"]), `Consumer drugs generally lack the side-effects associated with long term slave-grade drug use. It is also far more difficult to accidentally ruin your body with their use.`], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Strength:", ["strong"]), `Overall, consumer drugs are weaker by comparison as a trade off for the improved health benefits. This does not mean they are necessarily worse, however; 它们见效更慢，但更稳定，并且能在奴隶级注射剂已不再合理的时候继续发挥其益处。`], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "Price:", ["strong"]), `由于大部分生产集中在廉价的奴隶级药物上，消费级药物价格高昂，通常需要医生开具处方。`], "div");
	return f;
}, "beingInCharge");

App.Encyclopedia.addCategory("beingInCharge", function() {
	const links = [];
	links.push(App.Encyclopedia.link("Arcologies and Reputation"));
	links.push(App.Encyclopedia.link("Random Events"));
	links.push(App.Encyclopedia.link("Costs Summary"));
	links.push(App.Encyclopedia.link("Rules Assistant"));
	links.push(App.Encyclopedia.link("RA Condition Editor"));
	links.push(App.Encyclopedia.link("The Corporation"));
	links.push(App.Encyclopedia.link("Sexual Energy"));
	links.push(App.Encyclopedia.link("PC Skills"));
	links.push(App.Encyclopedia.link("Drug grades and you"));
	return App.UI.DOM.generateLinksStrip(links);
});
