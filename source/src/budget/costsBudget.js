/**
 * Costs Budget Passage
 * @returns {DocumentFragment}
 */
App.Budget.costs = function() {
	const frag = new DocumentFragment();

	App.UI.DOM.appendNewElement("h1", frag, `Budget`);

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
		return App.UI.DOM.makeElement("p", `在这里，你可以查看你拱顶城的许多财务细节，${properTitle()}。适当的现金流对你长期目标的成功至关重要。在这里找出昂贵的浪费，你就可以调整正确的政策或卖掉偷懒的人。找到你的下一个利润中心，并投资于新设备、广告或血肉，以最大化你的资产。`, ["scene-intro"]);
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function netWorth() {
		const frag = new DocumentFragment();

		frag.append(
			App.UI.DOM.makeElement("h2", `Net worth`),
			`你的总净资产为${cashFormat(Math.trunc(App.Utils.totalNetWorth()))}。`
		);

		if (V.debugMode) {
			App.UI.DOM.appendNewElement("div", frag, App.UI.DOM.link(`Recalculate net worth`, () => {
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

		App.UI.DOM.appendNewElement("h2", frag, `Economy`);

		const p = document.createElement("p");

		App.UI.DOM.appendNewElement("div", p, `本地经济分数会影响你生态中的一些价格。分数越低，价格越高。基础分数为100。`, ["detail"]);

		const grid = document.createElement("div");
		grid.className = "grid-2columns-auto";

		App.UI.DOM.appendNewElement("div", grid, "Global Economy", ["cash"]);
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

		App.UI.DOM.appendNewElement("div", grid, "Local Economy", ["cash"]);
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
		App.UI.DOM.appendNewElement("h2", p, `Weekly costs`);

		let options = new App.UI.OptionsGroup();
		V.temp.showEmptyBudgetEntries = V.temp.showEmptyBudgetEntries ?? {};
		if (V.temp.showEmptyBudgetEntries.cash === undefined) {
			V.temp.showEmptyBudgetEntries.cash = 0;
		}
		options.addOption("", "cash", V.temp.showEmptyBudgetEntries)
			.addValue("Normal", 0).on().addValue("Show Empty Entries", 1);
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
			App.UI.DOM.appendNewElement("div", p, "Errors:", ["error"]);
			for (const error of V.lastWeeksCashErrors) {
				App.UI.DOM.appendNewElement("div", p, error, ["error"]);
			}
			container.append(p);
		}
	}
};
