/**
 * Renders loan management, repayment, and borrowing controls.
 *
 * @returns {DocumentFragment}
 */
App.Budget.loans = function() {
	/** @typedef {('bank'|'shark')} Lender */

	const frag = new DocumentFragment();

	const loan = (/** @type {Lender} */ name) => V.loans.find(loan => loan.name === name);

	App.UI.DOM.appendNewElement("h2", frag, `Loans`);

	if (V.loans.length) {
		frag.append(pay());
	}

	frag.append(
		bank(),
		loanshark(),
	);

	return frag;

	/**
	 * Renders active loan payoff information and actions.
	 *
	 * @returns {HTMLDivElement}
	 */
	function pay() {
		const div = document.createElement("div");
		const links = [];
		const text = [];

		text.push(`你`);
		if (loan('bank')) {
			text.push(`仍欠银行${cashFormat(Math.trunc(loan('bank').full))}`);
			if (loan('shark')) {
				text.push(`and`);
			}
		}
		if (loan('shark')) {
			text.push(`让${years(loan('shark').deadline - V.week)}偿还欠鲨鱼的${cashFormat(Math.trunc(loan('shark').full))}`);
		}
		text.push(text.pop() + `.`);
		text.push(`你可以在这里还清贷款。`);

		if (loan('bank')) {
			const bank = loan('bank');
			if (V.cash > bank.full) {
				links.push(App.UI.DOM.link(`还清你的银行贷款`, () => {
					cashX(forceNeg(bank.full), "loan");
					V.loans.deleteAll(bank);

					App.UI.reload();
				}));
			} else {
				links.push(App.UI.DOM.disabledLink(`还清你的银行贷款`, [
					`你缺乏足够的资金来偿还这笔贷款`,
				]));
			}
		}
		if (loan('shark')) {
			const shark = loan('shark');
			if (V.cash > shark.full) {
				links.push(App.UI.DOM.link(`还清高利贷者的债务`, () => {
					cashX(forceNeg(shark.full), "loan");
					V.loans.deleteAll(shark);

					App.UI.reload();
				}));
			} else {
				links.push(App.UI.DOM.disabledLink(`还清高利贷者的债务`, [
					`你缺乏足够的资金来偿还这笔贷款`,
				]));
			}
		}

		div.append(text.join(' '));
		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		return div;
	}

	/**
	 * Renders bank loan offers and acceptance links.
	 *
	 * @returns {HTMLDivElement}
	 */
	function bank() {
		const div = document.createElement("div");
		const values = [10000, 100000, 1000000];
		const disabledReasons = [];
		const links = [];

		div.append(`如果你有足够声誉让他们信任你，你可以从自由城的一家信用合作社贷款。`);
		App.UI.DOM.appendNewElement("div", div,
			`如果由于任何原因你缺少信用点，${V.arcologies[0].name}的部分区域将被用来代替付款。`,
			["note", "indent"]);

		if (V.rep < 10000) {
			disabledReasons.push(`你需要至少${num(10000)}声望才能从这位放贷者处贷款。`);
		}
		if (loan('bank')) {
			disabledReasons.push(`你已经从该放贷者处借过一笔贷款。`);
		}

		if (disabledReasons.length === 0) {
			for (const amount of values) {
				const loan = createLoan("bank", amount);
				const f = new DocumentFragment();
				f.append(App.UI.DOM.link(cashFormat(amount), () => {
					V.loans.push(loan);
					cashX(amount, "loan");
					App.UI.reload();
				}));
				const info = new DocumentFragment();
				App.Events.addNode(info, [`${cashFormatColor(loan.full)} 超过 ${num(loan.deadline - V.week)} 周`]);
				f.append(" – ", App.UI.DOM.spanWithTooltip(info, terms("bank", loan)));
				links.push(f);
			}
		} else {
			values.map(val => links.push(App.UI.DOM.disabledLink(cashFormat(val), disabledReasons)));
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		return div;
	}

	/**
	 * Renders loan-shark offers and acceptance links.
	 *
	 * @returns {HTMLDivElement}
	 */
	function loanshark() {
		const div = document.createElement("div");
		const values = [10000, 100000, 1000000];
		const disabledReasons = [];
		const links = [];

		div.append(`如果你的声望不够高，你也可以向当地的高利贷者借钱。`);
		App.UI.DOM.appendNewElement("div", div,
			`如果你因任何原因未能付款，放贷人会派手下前来收账——必要时会动用武力。`,
			["note", "indent"]);

		if (V.rep < 2000) {
			disabledReasons.push(`你需要至少${num(2000)}声望才能从这位放贷者处贷款。`);
		}
		if (loan('shark')) {
			disabledReasons.push(`你已经从该放贷者处借过一笔贷款。`);
		}

		if (disabledReasons.length === 0) {
			for (const amount of values) {
				const loan = createLoan("shark", amount);
				const f = new DocumentFragment();
				f.append(App.UI.DOM.link(cashFormat(amount), () => {
					V.loans.push(loan);
					cashX(amount, "loan");

					App.UI.reload();
				}));
				const info = new DocumentFragment();
				App.Events.addNode(info, [`${cashFormatColor(loan.full)} ${num(loan.deadline - V.week)} 周后`]);
				f.append(" – ", App.UI.DOM.spanWithTooltip(info, terms("shark", loan)));
				links.push(f);
			}
		} else {
			values.map(val => links.push(App.UI.DOM.disabledLink(cashFormat(val), disabledReasons)));
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		return div;
	}

	/**
	 * @param {"bank"|"shark"}lender
	 * @param {number} amount
	 * @returns {FC.Loan}
	 */
	function createLoan(lender, amount) {
		const term = Math.max(amount / 50000, 4);
		const apr = Math.max(Math.abs((V.rep - 20000) / 500), 5);
		let interest;
		let installments;
		if (lender === "shark") {
			interest = (amount * (term / 52) * (apr / 100)) * 3;
			installments = 1;
		} else {
			interest = amount * (term / 52) * (apr / 100);
			installments = term;
		}
		const full = amount + interest;

		return {
			name: lender,
			principal: amount,
			deadline: V.week + term,
			installments,
			apr,
			interest,
			full: Math.trunc(full),
		};
	}

	/**
	 * @param {Lender} lender
	 * @param {FC.Loan} loan
	 */
	function terms(lender, loan) {
		if (lender === 'bank') {
			return `你每周将支付约${cashFormat(Math.trunc(loan.full / (loan.deadline - V.week)))}，共${num(loan.deadline - V.week)}周，直到还清全部余额。算上利息，你最终将偿还约${cashFormat(Math.trunc(loan.full))}。`;
		} else {
			return `你将有${num(loan.deadline - V.week)}周时间付清全款。算上利息，你最终要偿还大约${cashFormat(Math.trunc(loan.full))}。`;
		}
	}
};
