App.Underperformers = {};

/** Select only slaves which are not reasonably expected to produce any income (brand new slaves, servants, fucktoys, etc)
 * @param {FC.SlaveState} slave
 * @returns {boolean}
 */
App.Underperformers.expectIncome = function(slave) {
	const productionJobs = [Job.ARCADE, Job.MILKED, Job.WHORE, Job.GLORYHOLE, Job.BROTHEL, Job.DAIRY, Job.CHOICE];
	return productionJobs.includes(slave.assignment) && ((slave.weekAcquired + 1) < V.week) && _.isFinite(slave.lastWeeksCashIncome);
};

App.Underperformers.highSale = function() {
	const description = App.UI.DOM.makeElement("div", "取一个奴隶的大致价值，除以该奴隶上周总共赚了多少钱。这会告诉你，该奴隶可能需要多少周才能赚到你现在卖掉该奴隶能得到的同样金额。", "note");

	const frag = App.UI.SlaveList.render(
		getBestSlavesIDs(
			{
				part: (slave) => {
					const ratio = slaveCost(slave) / (slave.lastWeeksCashIncome - getSlaveCost(slave));
					return ratio > 0 ? ratio : 100000000 + ratio;
				},
				count: V.underperformersCount,
				filter: App.Underperformers.expectIncome
			}
		),
		[],
		App.UI.SlaveList.SlaveInteract.stdInteract,
		(slave) => $(document.createDocumentFragment()).append(
			`价值${cashFormatColor(slaveCost(slave))} / 每周净赚${cashFormatColor(slave.lastWeeksCashIncome - getSlaveCost(slave))} = ${(Math.trunc(slaveCost(slave) / (slave.lastWeeksCashIncome - getSlaveCost(slave)))) > 0 ? (Math.trunc(slaveCost(slave) / (slave.lastWeeksCashIncome - getSlaveCost(slave)))) : "infinite"}周`
		).get(0)
	);

	frag.prepend(description);
	return frag;
};

App.Underperformers.expensive = function() {
	const description = App.UI.DOM.makeElement("div", "该列表通过比较他们每周的收入与供养他们所需的每周成本，来找出白吃白喝的人。", "note");

	const frag = App.UI.SlaveList.render(
		getBestSlavesIDs(
			{
				part: (slave) => (slave.lastWeeksCashIncome - getSlaveCost(slave)),
				largest: false,
				count: V.underperformersCount,
				filter: App.Underperformers.expectIncome
			}
		),
		[],
		App.UI.SlaveList.SlaveInteract.stdInteract,
		(slave) => $(document.createDocumentFragment()).append(
			`${cashFormatColor(Math.trunc(slave.lastWeeksCashIncome - getSlaveCost(slave)))} 上周净收入`
		).get(0)
	);

	frag.prepend(description);
	return frag;
};

App.Underperformers.passage = function() {
	const node = new DocumentFragment();
	// App.UI.DOM.appendNewElement("h1", node, `Underperforming Slaves`);
	const r = [];
	r.push(App.UI.DOM.makeElement("div", `${properMaster()}，虽然你的许多奴隶每周都努力工作赚取¤，但有些人赚得比其他人多。作为一名奴隶商人，你可能会珍惜当一个特别有价值的奴隶上周没赚到多少钱时出现的机会。又或者你只是想有机会调整这些有问题的奴隶并训练他们变得更好？选择权在你。`));
	if (V.slaveCostFactor > 1.1) {
		r.push(`由于奴隶市场行情看涨，<span class="green">现在是出售的大好时机。</span>`);
	} else if (V.slaveCostFactor > 1) {
		r.push(`由于奴隶市场行情看涨；<span class="green">现在是出售的好时机。</span>`);
	} else if (V.slaveCostFactor < 0.9) {
		r.push(`由于奴隶市场行情低迷，<span class="red">现在不是出售的好时机。</span>`);
	} else if (V.slaveCostFactor < 1) {
		r.push(`由于奴隶市场行情低迷；<span class="red">现在出售非常糟糕。</span>`);
	} else {
		r.push(`由于奴隶市场稳定；<span class="yellow">价格处于平均水平。</span>`);
	}
	App.Events.addParagraph(node, r);

	const tabBar = new App.UI.Tabs.TabBar("underperformingSlaves");
	tabBar.addTab("价值很高但收入很少", "little", App.Underperformers.highSale());
	tabBar.addTab("Costing vs earning", "earning", App.Underperformers.expensive());
	node.append(tabBar.render());

	const g = new App.UI.OptionsGroup();
	g.addOption("奴隶数量上限", "underperformersCount")
		.addValue("默认值", 7).showTextBox();
	node.append(g.render());

	return node;
};
