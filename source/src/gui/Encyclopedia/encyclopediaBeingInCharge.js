App.Encyclopedia.addArticle("负责", function() {
	const f = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", f, "预留给背景文本的后续空间", ["scene-intro"]);
	App.UI.DOM.appendNewElement("p", f, "在下方选择更具体的条目：");
	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("生态穹顶与声望", function() {
	const f = new DocumentFragment();
	let r;

	const intro = App.UI.DOM.appendNewElement("div", f, "", ["scene-intro"]);
	App.UI.DOM.appendNewElement("p", intro, "生态建筑是未来的城市建筑：几乎完全独立封闭，几乎完全自给自足。在自由城市这个无政府自由主义的‘天堂’里，作为自己生态建筑的所有者，你就像现代版的封建宗主，是领主和主人。");

	App.UI.DOM.appendNewElement("p", intro, "你的生态建筑呈上窄下宽的喇叭状，顶部细如针尖，你住在顶层的顶层公寓，底部则很宽阔。地下基座包含仓储和机械设施。地上最低的几层是商业区；再往上是住宅区。整座建筑外层包裹着茂密的花园和太阳能阵列，结构巧妙，营造出自然采光的走廊和美丽的公园式阳台。");

	App.Encyclopedia.addArticleSource(intro, "业主报告");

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
	r.push(App.Encyclopedia.link("Repopulation", "Repopulationism"), "or", App.Encyclopedia.link("Eugenics,", "优生学重点"));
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

App.Encyclopedia.addArticle("随机事件", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("每回合结束时，可能会发生随机事件。几乎所有随机事件都与必要的先决条件挂钩。例如，涉及");
	r.push(App.Encyclopedia.link("rebellious", "从叛逆到忠诚", "虔诚 抗性"));
	r.push("如果玩家的所有奴隶都变得顺从，奴隶事件将不再发生。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("通常会出现某种情境，玩家可以从两到三种解决方式中做出选择。请注意，玩家也可以通过侧边栏中的<span class='encyclopedia interaction'>继续</span>按钮，选择不采用任何一种方案；实际上，这通常意味着玩家角色只是冷眼旁观，拒绝插手其中。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("几乎所有选择都会产生微小影响。最常见的是奴隶对玩家角色的态度变化，但还有其他影响。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("最后，还有一些事件会让玩家有机会获得新奴隶，其中一些可能是独特或有价值的。通常，这些事件会以极低折扣价提供这类牲畜。玩家的……越高，这些事件出现得越频繁");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("becomes.");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("费用摘要", function() {
	const f = new DocumentFragment();
	let r;

	const basicDrugCost = V.drugsCost ? V.drugsCost : 100;
	const basicRulesCost = V.rulesCost ? V.rulesCost : 100;

	r = [];
	r.push("媚药是");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push(`并花费 <span class='cash'>${cashFormat(basicDrugCost)}</span> weekly; curatives are expensive and cost <span class='cash'>${cashFormat(basicDrugCost * 3)}</span> weekly; while all other drug regimes cost <span class='cash'>${cashFormat(basicDrugCost * 2)}.</span> 标准激素方案花费 <span class='cash'>${Math.trunc(basicDrugCost * 0.5)}</span> 而强化激素治疗花费 <span class='cash'>${Math.trunc(basicDrugCost * 2 * 0.5)}.</span> 避孕药花费 <span class='cash'>${Math.trunc(basicDrugCost * 0.5)}.</span>`);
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
	r.push(App.Encyclopedia.topic("规则助手"));
	r.push("是一种同时将多套规则应用于多名奴隶的系统。你可以根据奴隶来向奴隶应用规则");
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "从叛逆到忠诚"), ","), ["devotion", "accept"]));
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("trust", "Trust"), ","), ["trust", "careful"]));
	r.push("性欲、健康,");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("weight", "Weight"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("muscles", "Musculature"), ","));
	r.push("泌乳、怀孕、胎儿数量、腹部植入物和年龄。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("规则设置"));
	r.push("规则可用于控制奴隶日常生活的某些方面，例如自动为奴隶指定某种衣着选项、项圈、鞋履，或允许奴隶自行选择服装。它们可用于给不健康的奴隶使用治疗药物以改善其健康，或让奴隶节食，以便其");
	r.push(App.Encyclopedia.link("weight"));
	r.push("体重更接近理想值。设置为<span class='encyclopedia interaction'>无默认设置</span>的规则不会将该项条件应用于奴隶。规则也可以重命名，以更直观地表明其预期用途。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("规则激活"));
	r.push("要将规则应用于奴隶，需要设置激活方式。请选择一种激活类型");
	r.push(App.UI.DOM.combineNodes("(",
		App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("devotion", "从叛逆到忠诚"), ","), ["devotion", "accept"])));
	r.push(App.UI.DOM.makeElement("span", App.UI.DOM.combineNodes(App.Encyclopedia.link("trust", "Trust"), ","), ["trust", "careful"]));
	r.push("性欲，");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("health", "Health"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("weight", "Weight"), ","));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("muscles", "Musculature"), ","));
	r.push("哺乳、怀孕、胎儿、植入物大小或年龄) 并然后选择要应用的层级。例如要对顺从的奴隶应用一条规则，选择");
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "虔诚 接受"));
	r.push("for the activation and 4 或更高作为下限，通过选择 <span class='encyclopedia interaction'>&gt;=.</span>");
	r.push(`你也可以使用奴隶的任意属性创建自定义条件，这些属性可以在文档中找到说明 <a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/raw/pregmod-master/devNotes/legacy files/slave%20variables%20documentation.md'>here.</a>`);
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("从规则中选择或排除奴隶"));
	r.push("可以从列表中选择奴隶来为某条规则指定奴隶，使该规则仅适用于他们。同样也可以将奴隶从某条规则中排除。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("将规则应用于特定任务"));
	r.push("你只能在下方选择处于单独分配的奴隶来应用规则 <span class='encyclopedia interaction'>应用于指派任务。</span> 例如，规则可以在奴隶执行卖淫任务时给予催情药。<span class='note'>这与自动为奴隶分配任务互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("自动分配任务"));
	r.push("规则可以设置为在激活时自动将奴隶分配到某个岗位。例如，");
	r.push(App.Encyclopedia.link("devoted", "从叛逆到忠诚", "虔诚 接受"));
	r.push("奴隶可以被设置为自动进入卖淫分配。 <span class='note'>这与将规则应用于分配互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("将规则应用于设施"));
	r.push("你可以将规则应用于任何或所有已建造的设施中的奴隶，规则仅适用于所选设施内的奴隶。 <span class='note'>这与自动将奴隶送入设施互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("自动将奴隶分配到设施"));
	r.push("A rule can be set to automatically put a slave into a facility when activated. For example disobedient slaves can be set to automatically be confined in the arcade if it has been constructed. <span class='note'>这与将规则应用于设施互斥。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("保存规则"));
	r.push("如果你已完成规则设置 <em>make sure to save it</em> by clicking <span class='encyclopedia interaction'>Save rule</span> 在点击其他链接之前，请先滚动到底部，否则你的设置将会丢失。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("应用规则"));
	r.push("Clicking on <span class='encyclopedia interaction'>Apply rules</span> 将自动保存当前规则，并一次性将全部规则应用到所有奴隶身上。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("添加或删除规则"));
	r.push("The game starts with 3 基础默认规则设置，但可以根据需要添加更多规则，/or removed as needed. To add a new rule, click <span class='encyclopedia interaction'>在底部添加一条新规则</span>，移除规则也一样，只需点击 <span class='encyclopedia interaction'>Remove rule.</span>");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("公司", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("一旦你变得相当有声誉并且银行里有大量现金，你将收到一个简短的回合结束事件，解锁成立一家专门从事奴隶贸易的公司的能力。一旦这发生ns, you can incorporate from the <span class='encyclopedia interaction'>侧边栏上的管理公司</span>链接，一旦你'做完这些后，你就可以每周在同一处管理你的公司了。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "股份");
	r = [];
	r.push("Buying shares from the corporation or issuing new shares will create new shares in the corporation. If you buy them yourself, cash will be transferred from you to the corporation in return for the shares; 如果你指示公司发行新的公开股份,");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("将从市场进入公司。如果你指示公司从公众手中回购股份，资金将从公司转出以减少公众股份数量，这会提高你的持股比例。不允许你放弃对公司的多数所有权。出售你的股份或购买公众持有的股份，都是你与你的股份、股东及其股份之间的交易。所有交易都会影响股价。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "部门");
	App.UI.DOM.appendNewElement("p", f, "公司由多个部门组成。创办公司时，你需要选择一个部门作为起点；当规模足够大后，你就能扩展到有链接的部门。部门共有三大类：获取、改造和利用。第一类包括合法与非法的奴役，它们会将新奴隶输入你的公司或整个市场。当奴隶价格高时，投资这类部门是不错的起点。请注意，每获取并售出一名奴隶，都会减少市场上对奴隶的需求。起初影响不大，但当规模足够大时，就会对市场产生显著影响。");
	App.UI.DOM.appendNewElement("p", f, "第二类包括奴隶驯服、奴隶身体改造和奴隶训练。这些部门会从你的获取部门或奴隶市场接收可提升的奴隶并加以改善。奴隶可以经历驯服、身体改造再到训练，最终成为极具价值的奴隶。如果奴隶市场供需平衡，或者你在寻找安全的初始投资，这些部门是不错的选择。它们对市场的影响是中性的：购买奴隶会减少供给，但将其卖回市场会等量减少需求。");
	App.UI.DOM.appendNewElement("p", f, "最后一类包括娱乐厅、杂役服务、泌乳和陪侍部门。这些部门需要特定素质的奴隶，然后让她们在各自领域工作。这些部门运营时会淘汰一些奴隶，并用新奴隶替换；你可以通过获取或改造部门，或从市场提供这些奴隶。每当奴隶价格较低时，这些部门的利润率更高，因此当奴隶价格低时，它们是很好的首个部门。请注意，每从市场购买一名奴隶，都会减少奴隶供给。随着这些部门成长，每周淘汰的奴隶越来越多，从市场补充奴隶将开始对市场产生显著影响。");

	App.UI.DOM.appendNewElement("h3", f, "管理");
	App.UI.DOM.appendNewElement("p", f, "你的第一个部门将自动买入并/or sell slaves in order to do business and make money. It is up to you to decide when to expand the division's capacity, but investing aggressively early will pay off in the long run. Once your corporation has gotten a little time to grow its value (奴隶价值、分部价值、手头现金和预留分红的总和) the end of week report will prompt you that a new division can be added. This requires a significant cash investment so you may have to save up a little. Adding divisions comes with efficiency benefits, but also adds overhead costs. Adding a second division will hardly slow you down, but as you grow these costs grow ever larger; 取决于分部的数量，也取决于它们的规模。");
	App.UI.DOM.appendNewElement("p", f, "任何新部门都会与现有部门至少有一条直接链接，这意味着它可以使用某个部门的奴隶，或向另一个部门提供奴隶。新部门不会自动设置为从市场购买和/或出售奴隶。你需要手动在部门之间转移奴隶，或使用若干规则在部门间建立自动链接。");
	App.UI.DOM.appendNewElement("p", f, "你可以缩小部门规模或将其完全解散。虽然这只能收回80%的投资，但有时这样做是明智的，例如当市场状况对该部门不利，和/或管理费用变得过高时。还要注意，部门越大效率越低（即使不考虑管理费用），最终继续扩大规模会损害利润，而不是提高利润。你最好及早止损，否则将承受后果。");
	App.UI.DOM.appendNewElement("p", f, "为了从公司中个人获得金钱利益，你必须决定将多少利润留作股息发放。设置低股息或不设股息可以快速发展，而抽走大量利润会显著拖慢公司发展。请注意，公司不是每周发放股息，而是每季度（13周）发放一次。");

	App.UI.DOM.appendNewElement("h3", f, "奴隶销售");
	App.UI.DOM.appendNewElement("p", f, "Once a corporation is created, it will get its own establishment in the slave market. As the corporation's value increase, it can be given direction about what kind of slaves it should train and how it should train them, which will affect the slaves seen in the corporate catalog. As with divisions; the higher your corporation'的价值越高，允许你选择的专精就越多。你的公司's divisions determine which specialization options are available. Each division has a unique specialization associated with it while many others are slightly more general and linked to either acquisition or modification. All kinds of restrictions may apply depending on Future Society choices and the size of your divisions. Several specializations can be enhanced beyond the first choice, but again you may need to satisfy certain conditions first.");
	r = [];
	r.push("If the corporation'的奴隶具有使其对生态建筑特别有吸引力的特质's 市民，公司将获得更高的利润，并且");
	r.push(App.Encyclopedia.link("未来社会", "未来社会"));
	r.push("创造需求的进程会因有吸引力的奴隶供应而更加迅速。自由城中的所有生态建筑都会以这种方式与公司互动，这使得为全城提供受青睐女孩的公司股份极其有利可图。");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("性能量", function() {
	const f = new DocumentFragment();
	let r;

	App.UI.DOM.appendNewElement("p", f, `尽管你（自然地）是一位精力旺盛、性欲过剩的寡头，但你的性能力储备也不是无限的。它们很可观，但并非无限。由于一回合代表一周，游戏不允许你直接控制你角色与奴隶之间的每一次性互动。换句话说，游戏假定你与你的奴隶之间发生了大量画面外的性行为。`);

	r = [];
	r.push(`你的性精力会产生游戏效果。当然，所有奴隶都随时听候主人的性要求，但某些岗位和训练方法需要你本人的密切性关注。如果有大量奴隶受此影响，你的注意力会被一定程度地分散，对每名奴隶的效果都会减弱。被分配为<em>性玩具</em>并在<em>主卧套房</em>中服务的奴隶，会计入对你性关注焦点的隐藏估算。此类奴隶为两名或更少时，你对这些奴隶的性关注会非常强烈，效果也很强烈。达到五名或更多时，你可能难以每天都使用每一名奴隶，从而削弱了作为某人专属性玩具的心理效果。`);
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("p", f, `你可以通过本周专注于性享乐来提高这些限制。减少对生意的关注，并且不对特定奴隶进行性训练，你就能腾出更多精力，可以向三名奴隶提供强烈的性关注，或向最多七名奴隶提供性关注而不被稀释。`);

	App.UI.DOM.appendNewElement("p", f, `还有其他几种提升你性精力的方法。`);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("电脑技能", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("Trading"));
	r.push("表示你进行交换的效率。数值越高，提供的被动收入越多。可通过获取奴隶来提升。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Warfare"));
	r.push("表示你的战斗能力。使雇佣兵的安置成本减半。可在相关情境中使用来提升。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Hacking"));
	r.push("表示你操控计算机系统的效率。等级越高，使技术升级");
	r.push(App.Encyclopedia.link("cheaper", "Money", "cash"));
	r.push("or free, provides a boost situations where fame is measured digitally. Can be increased through choosing to <span class='encyclopedia interaction'>将你的入侵服务卖给出价最高者</span> 一旦在具备以下条件后该选项可用 <em>some</em> 技能并购买技术升级。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Slaving"));
	r.push("提升你作为奴隶监工的能力。满级时，它能让你更容易发现");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("gingering", "Gingering"), "."));
	r.push("可以通过履行奴隶监工的职责来提升。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Engineering"));
	r.push("体现你在建造与维护方面的效率。掌握该技能可降低<span class='cash'>生态建筑升级与扩建的成本。</span> 可通过购买生态建筑升级或扩大设施容量来提升。如果");
	r.push(App.Encyclopedia.link("安全扩展"));
	r.push("模组已启用，修复你的生态建筑也会提升该技能。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Medicine"));
	r.push("体现你处理伤口的效率。满级会降低奴隶的健康和");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("手术中的损失。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("除了上述提升技能的方法之外 (if any), 它们都可以通过留用一名训练师来学习");
	if (V.SF.Toggle && V.SF.Active >= 1) {
		r.push("或通过与上校交谈/向其学习");
	}
	r.push(r.pop() + ".");
	App.Events.addParagraph(f, r);

	return f;
}, "beingInCharge");

App.Encyclopedia.addArticle("毒品等级与你", function() {
	const f = new DocumentFragment();
	App.Events.addNode(f, ["为公民生产的消费级药物与专供奴隶使用的奴隶级药物之间存在三项重要区别:"], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "健康：", ["strong"]), `消费级药物通常没有长期使用奴隶级药物所带来的副作用。使用它们也更难意外毁掉你的身体。`], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "力量：", ["strong"]), `总体而言，消费类药物在与改善健康益处的权衡下显得较弱。这并不意味着它们必然更差；它们见效更慢，但更稳定，并且能在奴隶级注射剂已不再合理的时候继续发挥其益处。`], "div");
	App.Events.addNode(f, [App.UI.DOM.makeElement("span", "价格：", ["strong"]), `由于大部分生产集中在廉价的奴隶级药物上，消费级药物价格高昂，通常需要医生开具处方。`], "div");
	return f;
}, "beingInCharge");

App.Encyclopedia.addCategory("beingInCharge", function() {
	const links = [];
	links.push(App.Encyclopedia.link("生态穹顶与声望"));
	links.push(App.Encyclopedia.link("随机事件"));
	links.push(App.Encyclopedia.link("费用摘要"));
	links.push(App.Encyclopedia.link("规则助手"));
	links.push(App.Encyclopedia.link("RA状况编辑器"));
	links.push(App.Encyclopedia.link("公司"));
	links.push(App.Encyclopedia.link("性能量"));
	links.push(App.Encyclopedia.link("电脑技能"));
	links.push(App.Encyclopedia.link("毒品等级与你"));
	return App.UI.DOM.generateLinksStrip(links);
});
