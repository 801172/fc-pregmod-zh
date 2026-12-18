/**
 * Reputation budget passage
 * @returns {DocumentFragment}
 */
App.Budget.rep = function() {
	const f = new DocumentFragment();

	// App.UI.DOM.appendNewElement("h1", f, `Reputation Budget`);

	f.append(intro());
	f.append(settings());
	// Table of Totals
	if (!V.lastWeeksRepIncome) {
		App.UI.DOM.appendNewElement("p", f, "声望数据当前不可用。");
	} else {
		App.UI.DOM.appendNewElement("p", f, App.Budget.table("rep"));
	}

	errors(f);
	return f;

	/**
	 * @returns {HTMLParagraphElement}
	 */
	function intro() {
		const p = document.createElement("p");
		p.classList.add("scene-intro");
		p.append(`声誉是难以量化的东西，${properTitle()}。在这里，你可以看到生态建筑中人们感兴趣的话题概览，进而反映你自己的声誉。就像一份财务报告，你可以看到上周的选择如何让你更接近或更远离目标，并在任何问题恶化前将其遏制。`);
		if (V.assistant.power >= 3) {
			p.append(" 多亏了住区强大的动力计算机核心，才有可能以前所未有的程度追踪声望变化。");
		}
		return p;
	}

	/**
	 * @returns {HTMLParagraphElement}
	 */
	function settings() {
		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("div", p, "你每周的声望变化如下：", ["detail"]);

		let options = new App.UI.OptionsGroup();
		V.temp.showEmptyBudgetEntries = V.temp.showEmptyBudgetEntries ?? {};
		if (V.temp.showEmptyBudgetEntries.rep === undefined) {
			V.temp.showEmptyBudgetEntries.rep = 0;
		}
		options.addOption("", "rep", V.temp.showEmptyBudgetEntries)
			.addValue("Normal", 0).on().addValue("Show Empty Entries", 1);
		p.append(options.render());

		return p;
	}

	/**
	 * @param {DocumentFragment} container
	 */
	function errors(container) {
		if (V.lastWeeksRepErrors.length > 0) {
			const p = document.createElement("p");
			p.append(App.UI.DOM.passageLink("重置", "Rep Budget",
				() => { V.lastWeeksRepErrors = []; }));
			App.UI.DOM.appendNewElement("div", p, "Errors:", "error");
			for (const error of V.lastWeeksRepErrors) {
				App.UI.DOM.appendNewElement("div", p, error, "error");
			}
			container.append(p);
		}
	}
};
