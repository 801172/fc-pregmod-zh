/**
 * Costs Budget Passage
 * @returns {DocumentFragment}
 */
App.Budget.costs = function() {
	const frag = new DocumentFragment();

	App.UI.DOM.appendNewElement("h1", frag, `预算`);

	frag.append(
		intro(),
		loans(),
		netWorth(),
	);
	if (V.difficultySwitch === 1) {
		frag.append(economy());
	}
	frag.append(settings());

	// Table of Totals
	if (!V.lastWeeksCashIncome) {
		App.UI.DOM.appendNewElement("p", frag, "财务数据目前不可用。");
	} else {
		App.UI.DOM.appendNewElement("p", frag, App.Budget.table("cash"));
	}

	errors(frag);
	return frag;

	/**
	 * @returns {DocumentFragment}
	 */
	function loans() {
		const frag = new DocumentFragment();

		frag.append(App.Budget.loans());

		return frag;
	}

	/**
	 * @returns {HTMLParagraphElement}
	 */
	function intro() {
		return App.UI.DOM.makeElement("p", `在这里，你可以查看你拱顶城的许多财务细节，${properTitle()}。维持适当的现金流，是你实现长期目标的关键。如果你发现那些挥霍无度、浪费资源的废物，就该立刻调整政策，将他们卖掉——这些人不过是拖后腿的累赘。找到下一个利润增长点，无论是投资新设备、投放广告，还是收购新的血肉资源，都要竭尽全力最大化你的资产。那些懒惰、无用的躯体，就该被榨干每一滴价值，用他们的血肉和汗水为你的帝国添砖加瓦。`, ["scene-intro"]);
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function netWorth() {
		const frag = new DocumentFragment();

		frag.append(
			App.UI.DOM.makeElement("h2", `净值`),
			`你的总净资产为${cashFormat(Math.trunc(App.Utils.totalNetWorth()))}。`
		);

		if (V.debugMode) {
			App.UI.DOM.appendNewElement("div", frag, App.UI.DOM.link(`重新计算净值`, () => {
				App.UI.reload();
			}), ['indent']);
		}

		return frag;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function economy() {
		const frag = new DocumentFragment();

		App.UI.DOM.appendNewElement("h2", frag, `经济`);

		const p = document.createElement("p");

		App.UI.DOM.appendNewElement("div", p, `本地经济分数会影响你生态中的一些价格。分数越低，价格越高。基础分数为100。`, ["detail"]);

		const grid = document.createElement("div");
		grid.className = "grid-2columns-auto";

		App.UI.DOM.appendNewElement("div", grid, "全球经济", ["cash"]);
		if (V.cheatMode && V.cheatModeM) {
			const div = document.createElement("div");
			div.append(App.UI.DOM.makeTextBox(V.economy, v => {
				V.economy = v;
				V.cheater = 1;
			}, true));
			grid.append(div);
		} else {
			App.UI.DOM.appendNewElement("div", grid, String(V.economy));
		}

		App.UI.DOM.appendNewElement("div", grid, "本地经济", ["cash"]);
		if (V.cheatMode && V.cheatModeM) {
			const div = document.createElement("div");
			div.append(App.UI.DOM.makeTextBox(V.localEcon, v => {
				V.localEcon = v;
				V.cheater = 1;
			}, true));
			grid.append(div);
		} else {
			App.UI.DOM.appendNewElement("div", grid, String(V.localEcon));
		}

		p.append(grid);

		const r = [];
		r.push("当前得分为");
		if (V.localEcon > 100) {
			let econPercent = Math.trunc(1000 - 100000 / V.localEcon) / 10;
			r.push(`将价格降低<span class="cash inc">${econPercent}%。</span>`);
		} else if (V.localEcon === 100) {
			r.push("等于基础分数。没有任何价格修正。");
		} else {
			let econPercent = Math.trunc(100000 / V.localEcon - 1000) / 10;
			r.push(`将价格提高<span class="cash dec">${econPercent}%。</span>`);
		}
		$(p).append(...App.Events.spaceSentences(r));

		frag.append(p);

		return frag;
	}

	/**
	 * @returns {HTMLParagraphElement}
	 */
	function settings() {
		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("h2", p, `每周开支`);

		let options = new App.UI.OptionsGroup();
		V.temp.showEmptyBudgetEntries = V.temp.showEmptyBudgetEntries ?? {};
		if (V.temp.showEmptyBudgetEntries.cash === undefined) {
			V.temp.showEmptyBudgetEntries.cash = 0;
		}
		options.addOption("", "cash", V.temp.showEmptyBudgetEntries)
			.addValue("正常", 0).on().addValue("显示空条目", 1);
		p.append(options.render());

		return p;
	}

	/**
	 * @param {DocumentFragment} container
	 */
	function errors(container) {
		if (V.lastWeeksCashErrors.length > 0) {
			const p = document.createElement("p");
			p.append(App.UI.DOM.passageLink("重置", "Costs Budget",
				() => { V.lastWeeksCashErrors = []; }));
			App.UI.DOM.appendNewElement("div", p, "错误：", ["error"]);
			for (const error of V.lastWeeksCashErrors) {
				App.UI.DOM.appendNewElement("div", p, error, ["error"]);
			}
			container.append(p);
		}
	}
};
