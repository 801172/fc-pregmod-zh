App.Corporate.manage = function() {
	const wrapper = document.createElement("div");
	wrapper.append(structure());
	return wrapper;

	/**
	 * @returns {DocumentFragment}
	 */
	function structure() {
		const f = new DocumentFragment();

		if (App.Corporate.getStored("Incorporated") === 0) {
			f.append(foundingPage());
		} else {
			App.UI.DOM.appendNewElement("h1", f, `公司概览`); // ${f.append(options.render())}
			App.UI.DOM.appendNewElement("h2", f,
				App.UI.DOM.link(V.corp.Name, () => {
					if (Dialog.isOpen()) {
						Dialog.close();
					}

					Dialog.create("Rename");

					const frag = new DocumentFragment();

					frag.append(App.UI.DOM.makeTextBox(V.corp.Name, str => { V.corp.Name = str; App.UI.reload(); }));

					$(Dialog.body()).empty().append(frag);

					Dialog.open();
				}), ["white", "margin-bottom"]
			);
			/*
			>isn't there an option to disable notification in the settings? I believe you can turn off corp notifications from there
			... Might be more noticeable if it was on the corp page itself
			App.UI.DOM.appendNewElement("tab", f,
				const options = new App.UI.OptionsGroup().customRefresh(refresh);
				options.addOption("可用的公司专精", "notifyCorp", V.sideBarOptions)
				.addValue("已启用", 1).on().addValue("已禁用", 0).off();
				App.UI.DOM.link("是否通知您有可用的专精？", () => {
					if (Dialog.isOpen()) {
						Dialog.close();
					}

					const frag = new DocumentFragment();
					const options = new App.UI.OptionsGroup();
					// const options = new App.UI.OptionsGroup().customRefresh(refresh);
					options.addOption("可用的公司专精", "notifyCorp", V.sideBarOptions)
					.addValue("已启用", 1).on().addValue("已禁用", 0).off();

					frag.append(options.render());
					$(Dialog.body()).empty().append(frag);

					Dialog.open();
				}), ["white", "margin-bottom"]
			);
			*/
			if (App.Corporate.getStored("Founded")) {
				App.UI.DOM.appendNewElement("div", f, `成立于${asDateString(App.Corporate.getStored("Founded"))}。`, ["founding"]);
			}

			f.append(App.Corporate.writeLedger(App.Corporate.ledger.old, V.week - 1));

			f.append(divisionManagement());
			f.append(expansions());
			f.append(financials());
			f.append(specializations());
			f.append(dissolveLink());
		}

		return f;
	}

	function refresh() {
		App.UI.DOM.replace(wrapper, structure());
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function foundingPage() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", el, "注册公司");
		App.UI.DOM.appendNewElement("p", el, "请考虑奴隶市场价格对您公司盈利能力的显著影响。当价格高昂时专注于收购，价格低迷时则侧重于剥削。奴隶改善是安全的选择无论哪种情况。也请注意选择8-7的股份拆分而不是普通的2-1，这会让初始投资更便宜，但留给你的股份相对较少。", ["intro"]);

		const divisionsByFoundingCost = App.Corporate.divisionList.concat().sort(function(a, b) { return a.founding.startingPrice - b.founding.startingPrice; });
		const optionsText = ["以建立奴隶公司", "适用于大多数选项", "适用于许多选项", "适用于一些选项", "适用于最后一个选项"];

		// Picking a starting division
		let personalShares = 8000;
		let publicShares = 7000;
		if (V.vanillaShareSplit === 1) {
			personalShares = 2000;
			publicShares = 1000;
		}

		for (let i = 0; i < divisionsByFoundingCost.length; i++) {
			const division = divisionsByFoundingCost[i];
			const divisionCost = App.Corporate.foundingCostToPlayer(division, personalShares, publicShares);
			if (V.cash >= divisionCost) {
				if (i === 0) {
					App.UI.DOM.appendNewElement("div", el, `你可以为奴隶公司打下基础，并选择以以下方式起步:`);
				}
				addDiv(el,
					App.UI.DOM.link(division.name, () => {
						App.Corporate.create(division.id, personalShares, publicShares);
						refresh();
					}),
					" (",
					App.UI.DOM.makeElement("span", cashFormat(divisionCost), ["cash"]),
					": 专注于 ", division.focusDescription, "."
				);
			} else {
				const r = [];
				r.push("你缺乏资金");
				r.push(optionsText[App.Utils.mapIndexBetweenLists(i, divisionsByFoundingCost, optionsText)] + ".");
				r.push(`你至少需要`);
				r.push(App.UI.DOM.makeElement("span", cashFormat(divisionCost), ["cash"]));

				if (i !== 0) {
					if (i < divisionsByFoundingCost.length - 1) {
						r.push(`用于下一个选项，最多为`);
						r.push(App.UI.DOM.makeElement("span",
							cashFormat(App.Corporate.foundingCostToPlayer(
								divisionsByFoundingCost[divisionsByFoundingCost.length - 1],
								personalShares, publicShares)),
							["cash"]));
					} else {
						r.push(`才能进行。`);
					}
				}
				App.Events.addParagraph(el, r);
				break;
			}
		}

		const options = new App.UI.OptionsGroup().customRefresh(refresh);
		options.addOption("拆股", "vanillaShareSplit")
			.addValue("2-1", 1).addValue("8-7", 0);
		el.append(options.render());
		return el;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function divisionManagement() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", el, "部门管理");

		const tabBar = new App.UI.Tabs.TabBar("ManageDivisions");

		for (let division of App.Corporate.divisionList) {
			if (!division.founded) {
				continue;
			}
			const frag = new DocumentFragment();
			if (division.foundedDate !== 0) {
				App.UI.DOM.appendNewElement("div", frag, `成立于${asDateString(division.foundedDate)}。`, ["founding"]);
			}

			App.UI.DOM.appendNewElement("div", frag, `该部门专注于${division.focusDescription}。`);

			let div = document.createElement("div");
			$(div).append(division.messageSlaveCount());
			frag.append(div);

			let divisionMaintenance = division.getDisplayMaintenanceCost();
			addDiv(frag, "运行它需要 ",
				App.UI.DOM.makeElement("span", cashFormat(Math.trunc(divisionMaintenance.cost)), ["cash", "dec"]),
				", 平均每个奴隶 ",
				App.UI.DOM.makeElement("span", cashFormat(Math.trunc(divisionMaintenance.perUnit)), ["cash", "dec"]),
				" 每名奴隶。");

			div = document.createElement("div");
			$(div).append(division.messageSlaveOutput());
			frag.append(div);

			let divSentenceStart = ["目前该部门", "它还"];
			App.UI.DOM.appendNewElement("h3", frag, "直接控制");

			if (division.fromMarket) {
				addDiv(frag, `${divSentenceStart.shift()} is ${division.slaveAction.present} `,
					App.UI.DOM.makeElement("span", numberWithPlural(division.activeSlaves, "slave"), ["green"]));

				if (division.activeSlaves < division.developmentCount) {
					let fillSlaveCount = division.availableRoom;
					addDiv(frag, `有空间容纳${division.slaveAction.future} ${numberWithPluralOne(fillSlaveCount, "more slave")}。`);

					let buySlaveArray = [
						{'name': '购买奴隶', 'count': 1},
						{'name': 'Buy x10', 'count': 10}
					];

					if (!buySlaveArray.some(function(x) { return x.count === fillSlaveCount; })) {
						buySlaveArray.push({'name': 'Fill', 'count': fillSlaveCount});
					}
					let singleSlaveCost = App.Corporate.slaveMarketPurchaseValue(division, 1);
					if (V.corp.Cash > singleSlaveCost) {
						addDiv(frag, `公司可以直接从市场购买奴隶，价格约为 `,
							cashFormatColor(singleSlaveCost), ".");

						const links = [];

						for (const slaveNum of buySlaveArray.filter(num => division.availableRoom >= num.count)) {
							let slaveSetCost = App.Corporate.slaveMarketPurchaseValue(division, slaveNum.count);
							if (V.corp.Cash < slaveSetCost) {
								continue;
							}
							links.push(App.UI.DOM.link(slaveNum.name, () => {
								App.Corporate.buySlaves(division.id, slaveNum.count);
								refresh();
							}));
						}
						frag.append(App.UI.DOM.generateLinksStrip(links));
					} else {
						addDiv(frag, App.UI.DOM.makeElement("span", "公司无力从市场购买任何奴隶。", ["note"]), "需要大约",
							App.UI.DOM.makeElement("span", cashFormat(singleSlaveCost), ["cash"]), `购买一个${asSingular(division.slaveAction.market)}。`);
					}
				} else {
					addDiv(frag, "还有", App.UI.DOM.makeElement("em", "没有空间"), `去${division.slaveAction.future}更多奴隶。`);
				}
			}
			if (division.toMarket) {
				let finishedSlaveNoun = division.nounFinishedSlave;
				if (division.heldSlaves > 0) {
					addDiv(frag, `${divSentenceStart.shift()} holds `,
						App.UI.DOM.makeElement("span", numberWithPlural(division.heldSlaves, finishedSlaveNoun), ["green"]),
						".");
					for (const nextDiv of division.relatedDivisions.to
						.filter(div => div.availableRoom > 0 &&
							!App.Corporate.ownsIntermediaryDivision(division, div))) {
						addDiv(frag, `这 ${nextDiv.name} 分割可接受最多 `, App.UI.DOM.makeElement("span", numberWithPlural(nextDiv.availableRoom, "slave"), "green"), ".");

						let sendSlaveArray = [
							{'name': '发送奴隶', 'count': 1},
							{'name': 'Send x10', 'count': 10}
						];
						if (division.heldSlaves >= nextDiv.availableRoom) {
							sendSlaveArray.push({
								'name': `填充 ${nextDiv.name} 部门`,
								'count': nextDiv.availableRoom
							});
						} else {
							sendSlaveArray.push({'name': '发送全部', 'count': division.heldSlaves});
						}
						const links = [];
						for (const slaveNum of sendSlaveArray.filter(slaveNum => slaveNum.count <= nextDiv.availableRoom && slaveNum.count <= division.heldSlaves)) {
							links.push(App.UI.DOM.link(slaveNum.name, () => {
								App.Corporate.transferSlaves(division.id, nextDiv.id, slaveNum.count);
								refresh();
							}));
						}
						frag.append(App.UI.DOM.generateLinksStrip(links));
					}

					App.UI.DOM.appendNewElement("div", frag, "公司可以将这些奴隶出售到市场。");

					let sellSlaveArray = [
						{'name': '出售奴隶', 'count': 1},
						{'name': 'Sell x10', 'count': 10},
						{'name': 'Sell x100', 'count': 100},
						{'name': '卖出全部', 'count': division.heldSlaves}
					];

					const links = [];
					for (const slaveNum of sellSlaveArray.filter(slaveNum => division.heldSlaves >= slaveNum.count)) {
						links.push(App.UI.DOM.link(slaveNum.name, () => {
							App.Corporate.sellSlaves(division.id, slaveNum.count);
							refresh();
						}));
					}
					frag.append(App.UI.DOM.generateLinksStrip(links));
				} else {
					App.UI.DOM.appendNewElement("div", frag, `该部门没有持有任何${asPlural(finishedSlaveNoun)}。`);
				}
			}

			// Division size
			const links = [];

			/* Expanding the division*/
			let depExpandCost = division.sizeCost * 1000;
			addDiv(frag, "扩大部门需要花费 ", App.UI.DOM.makeElement("span", `${cashFormat(depExpandCost)}.`, ["cash", "dec"]), " 裁员可收回80%的投资；奴隶将按现行价格出售。");

			let buyDevArray = [
				{'name': '扩大部门', 'count': 1},
				{'name': 'Expand x10', 'count': 10}
			];

			for (const buySet of buyDevArray.filter(buySet => App.Corporate.getStored("Cash") >= buySet.count * depExpandCost)) {
				links.push(App.UI.DOM.link(buySet.name, () => {
					App.Corporate.buyDevelopment(division.id, buySet.count);
					refresh();
				}));
			}

			/* Downsize the division*/
			const sellDevArray = [
				{'name': '缩减部门', 'count': 1},
				{'name': 'Downsize x10', 'count': 10}
			];

			for (const sellSet of sellDevArray.filter(divNum => division.developmentCount > divNum.count)) {
				links.push(App.UI.DOM.link(sellSet.name, () => {
					App.Corporate.sellDevelopment(division.id, sellSet.count);
					refresh();
				}));
			}

			frag.append(App.UI.DOM.generateLinksStrip(links));

			App.UI.DOM.appendNewElement("h3", frag, "规则");

			const options = new App.UI.OptionsGroup().customRefresh(refresh);
			for (const nextDiv of division.relatedDivisions.to
				.filter(nextDiv => nextDiv.founded && !App.Corporate.ownsIntermediaryDivision(division, nextDiv))) {
				// TODO: Originally this had a bit of flavor per nextDep. ie, Surgery said "以接受手术"
				const o = {send: division.getAutoSendToDivision(nextDiv)};
				options.addOption(`自动将奴隶送往${nextDiv.name}部门`, "send", o)
					.addValue("已启用", true, () => {
						App.Corporate.setAutoSendToDivision(division.id, nextDiv.id, true);
						refresh();
					}).on()
					.addValue("已禁用", false, () => {
						App.Corporate.setAutoSendToDivision(division.id, nextDiv.id, false);
						refresh();
					}).off();
			}

			if (division.toMarket) {
				const o = {send: division.getAutoSendToMarket()};
				options.addOption("自动送往市场", "send", o)
					.addValue("已启用", true, () => {
						App.Corporate.setAutoSendToMarket(division.id, 1);
						refresh();
					}).on()
					.addValue("已禁用", false, () => {
						App.Corporate.setAutoSendToMarket(division.id, 0);
						refresh();
					}).off();
			}

			if (division.fromMarket) {
				const o = {buy: division.getAutoBuyFromMarket()};
				options.addOption("自动从市场购买奴隶", "buy", o)
					.addValue("已启用", true, () => {
						App.Corporate.setAutoBuyFromMarket(division.id, 1);
						refresh();
					}).on()
					.addValue("已禁用", false, () => {
						App.Corporate.setAutoBuyFromMarket(division.id, 0);
						refresh();
					}).off();
			}
			frag.append(options.render());

			if (App.Corporate.getStored("Div") > 1) {
				// Cannot dissolve the last division
				addDiv(frag,
					App.UI.DOM.link("解散部门", () => {
						if (Dialog.isOpen()) {
							Dialog.close();
						}

						Dialog.create("解散部门");
						const frag = new DocumentFragment();
						App.UI.DOM.appendNewElement("p", frag, "解散该部门将销毁其所有资产！", ["note"]);
						App.UI.DOM.appendNewElement("p", frag, "此决定无法撤销！", ["warning", "note"]);
						frag.append(App.UI.DOM.link("解散", () => {
							App.Corporate.divisions[division.id].dissolve();
							refresh();
							Dialog.close();
						}));
						$(Dialog.body()).empty().append(frag);
						Dialog.open();
					})
				);
			}
			tabBar.addTab(division.name, division.name.replace(/\s/g, ''), frag);
		}
		el.append(tabBar.render());
		return el;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function expansions() {
		const el = new DocumentFragment();
		const numDiv = App.Corporate.divisionList.filter(x => x.founded).length;
		App.UI.DOM.appendNewElement("h1", el, "扩张");

		addDiv(el, `该企业目前有 ${numberWithPluralOne(numDiv, "division")}。`);

		if (numDiv === App.Corporate.divisionList.length) {
			addDiv(el, `已找到所有可能的划分。`);
		} else if (App.Corporate.getStored("ExpandToken") === 1) {
			addDiv(el, `公司可以通过设立与其现有业务相关的新部门来扩张 ${onlyPlural(numDiv, "division")}.`);

			for (const division of App.Corporate.divisionList.filter(x => !x.founded && x.relatedDivisions.anyFounded)) {
				const depCost = division.foundingCost * 1000;

				if (App.Corporate.getStored("Cash") >= depCost) {
					addDiv(el,
						App.UI.DOM.link("Add " + division.name + " Division", () => {
							App.Corporate.divisions[division.id].create(App.Corporate);
							refresh();
						}),
						" (",
						App.UI.DOM.makeElement("span", cashFormat(depCost), ["cash"]),
						`): 一个专注于 ${division.focusDescription} 的部门。`);
				} else {
					addDiv(el, `${division.name} (`,
						App.UI.DOM.makeElement("span", cashFormat(depCost), ["cash", "dec"]),
						`): 公司无力开设一个专注于 ${division.focusDescription}.`);
				}
			}
		} else {
			const div = App.UI.DOM.makeElement("div", "公司目前无法扩张到新的部门。");
			if (V.cheatMode === 1) {
				div.append(" ", App.UI.DOM.link("解锁扩张", () => {
					V.corp.ExpandToken++;
					refresh();
				}));
			}
			el.append(div);
		}

		return el;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function financials() {
		const el = new DocumentFragment();

		App.UI.DOM.appendNewElement("h1", el, "财务状况");
		App.UI.DOM.appendNewElement("h2", el, "股息");

		const div = document.createElement("div");
		let dividends = App.Corporate.dividendOptions;
		let index = dividends.findIndex(element => V.dividendRatio >= element);
		let dividend = dividends[index];
		if (index >= 0) {
			let nextIndex = index + 1;
			V.dividendRatio = dividend;/* Normalize */
			div.append(`${V.corp.Name} 目前正在保留 ${Math.trunc(dividend * 100)}% 其利润将作为股息派发。 `);
			const links = [];
			if (index > 0) {
				links.push(App.UI.DOM.link("提高比例", () => {
					V.dividendRatio = dividends[index - 1];
					refresh();
				}));
			}
			if (nextIndex !== dividends.length) {
				links.push(App.UI.DOM.link("降低比例", () => {
					V.dividendRatio = dividends[nextIndex];
					refresh();
				}));
			} else {
				links.push(App.UI.DOM.link("无", () => {
					V.dividendRatio = 0;
					refresh();
				}));
			}
			div.append(App.UI.DOM.generateLinksStrip(links));
		} else {
			div.append(`${V.corp.Name} 当前未预留部分利润用于支付股息。 `);
			div.append(App.UI.DOM.link("提高比例", () => {
				V.dividendRatio = dividends[dividends.length - 1];
				refresh();
			}));
		}
		el.append(div);

		if (App.Corporate.getStored("CashDividend") === 1) {
			addDiv(el, "公司将支付未使用的现金储备超过 ", App.UI.DOM.makeElement("span", cashFormat(App.Corporate.payoutAfterCash()), ["yellowgreen"]), " 作为股息。 ", App.UI.DOM.link("停止", () => {
				App.Corporate.setStored("CashDividend", 0);
				refresh();
			}));
		} else {
			addDiv(el, "你可以指示公司预留现金，超过 ", App.UI.DOM.makeElement("span", cashFormat(App.Corporate.payoutAfterCash()), ["yellowgreen"]), " 也会作为股息派发。 ", App.UI.DOM.link("派发现金储备", () => {
				App.Corporate.setStored("CashDividend", 1);
				refresh();
			}));
		}

		App.UI.DOM.appendNewElement("h2", el, "股份");
		let r = [];

		r.push(`你拥有`);
		r.push(num(V.personalShares));
		r.push(`股份数额，而另一方`);
		r.push(num(V.publicShares));
		r.push(`股票公开交易。目前市场上 1000 股的时价为`);
		r.push(App.UI.DOM.makeElement("span", `${cashFormat(corpSharePrice())}.`, ["cash"]));
		addDiv(el, ...App.Events.spaceSentences(r));

		r = [];
		r.push(`公司可以回购 1000 股，价格为`);
		r.push(App.UI.DOM.makeElement("span", cashFormat(corpSharePrice(-1000)), ["cash", "dec"]));
		r.push(`或发行 1000 股并净`);
		r.push(App.UI.DOM.makeElement("span", `${cashFormat(corpSharePrice(1000))}.`, ["cash"]));
		r.push(`公司偏好将股票数量四舍五入到最接近的 1000 并会优先为此目标发行或回购股票。`);
		addDiv(el, ...App.Events.spaceSentences(r));

		if (V.corp.Cash > corpSharePrice(-1000)) {
			if (V.publicShares <= V.personalShares - 2000 && V.publicShares > 0) {
				// It won't buy back player shares if the corporation is entirely owned by the player
				let persExtraShares = V.personalShares % 1000 || 1000;
				addDiv(el, "公司可以回购你的一部分股份。",
					App.UI.DOM.link(`回购 ${persExtraShares}`, () => {
						cashX(corpSharePrice(-persExtraShares), 'stocksTraded');
						V.corp.Cash -= corpSharePrice(-persExtraShares);
						V.personalShares -= persExtraShares;
						refresh();
					}));
			}
			if (V.publicShares >= 1000) {
				let pubExtraShares = V.publicShares % 1000 || 1000;
				addDiv(el, "公司可以回购部分公开股份。",
					App.UI.DOM.link(`回购 ${pubExtraShares}`, () => {
						V.corp.Cash -= corpSharePrice(-pubExtraShares);
						V.publicShares -= pubExtraShares;
						refresh();
					}));
			}
		}

		let persLeftoverShares = 1000 - (V.personalShares % 1000);
		if (V.cash > corpSharePrice(persLeftoverShares)) {
			addDiv(el, `公司可以向你发行${persLeftoverShares}股股份。`,
				App.UI.DOM.link(`发行 ${persLeftoverShares}`, () => {
					cashX(forceNeg(corpSharePrice(persLeftoverShares)), 'stocksTraded');
					V.corp.Cash += corpSharePrice(persLeftoverShares);
					V.personalShares += persLeftoverShares;
					refresh();
				}));
		}
		let pubLeftoverShares = 1000 - (V.publicShares % 1000);
		if (V.publicShares <= V.personalShares - 2000) {
			addDiv(el, `公司可以向股市发行${pubLeftoverShares}股份。`,
				App.UI.DOM.link(`发行 ${pubLeftoverShares}`, () => {
					V.corp.Cash += corpSharePrice(pubLeftoverShares);
					V.publicShares += pubLeftoverShares;
					refresh();
				}));
		}
		if (V.publicShares <= V.personalShares - 3000) {
			addDiv(el, `你可以在股票市场上卖掉一部分股份。`,
				App.UI.DOM.link("卖出 1000", () => {
					cashX(corpSharePrice(), "stocksTraded");
					V.personalShares -= 1000;
					V.publicShares += 1000;
					refresh();
				}));
		}

		if (V.cash > corpSharePrice() && V.publicShares >= 1000) {
			addDiv(el, "你可以从股市购买一些股份。",
				App.UI.DOM.link("买入 1000", () => {
					cashX(forceNeg(corpSharePrice()), "stocksTraded");
					V.personalShares += 1000;
					V.publicShares -= 1000;
					refresh();
				}));
		}

		App.UI.DOM.appendNewElement("h3", el, "拆股");
		// Splitting shares when they're unwieldy
		let splitFeeInitial = 10000;
		let splitFeeValue = splitFeeInitial - Math.floor((splitFeeInitial * (V.PC.skill.trading / 100.0) / 2.0) / 1000) * 1000;
		let splitStockConstants = App.Corporate.stockSplits;

		r = [];
		r.push(`${V.corp.Name} 可以进行股票拆分，以在保持所持价值不变的情况下增加股票数量。这需要支付市场手续费`);
		r.push(App.UI.DOM.makeElement("span", cashFormat(splitFeeValue), ["cash", "dec"]));
		r.push(`外加根据所进行拆分类型而定的每股费用。`);

		if (splitFeeValue < splitFeeInitial) {
			r.push(App.UI.DOM.makeElement("span", "由于你的……，你协商到了更低的费用", ["note"]));
			r.push(App.UI.DOM.makeElement("span", "商业头脑", ["skill", "player", "note"]));
		}
		addDiv(el, ...App.Events.spaceSentences(r));

		if (V.corp.SpecTimer > 0) {
			App.UI.DOM.appendNewElement("div", el, "公司最近才重组过，间隔太短。", ["note"]);
		}

		const ul = document.createElement("ul");
		for (const stockType of splitStockConstants) {
			let splitValue = stockType.cost;
			let splitDenom = stockType.oldStocks || 1;
			let splitNumerator = stockType.newStocks || 1;
			let splitMultiplier = splitNumerator / splitDenom;
			let splitTotal = splitValue * (V.publicShares + V.personalShares) + splitFeeValue;
			let splitWeek = stockType.weeks;

			const li = document.createElement("li");
			r = [];
			r.push(`${splitNumerator}-for-${splitDenom}`);
			if (splitDenom > splitNumerator) {
				r.push(`inverse`);
			}
			r.push(`股票拆分在`);
			r.push(App.UI.DOM.makeElement("span", cashFormat(splitValue), ["cash", "dec"]));
			r.push(`每股。包括市场手续费，这将使公司总共花费`);
			r.push(App.UI.DOM.makeElement("span", `${cashFormat(splitTotal)},`, ["cash", "dec"]));
			r.push(`使货品的现行价格维持在`);
			r.push(App.UI.DOM.makeElement("span", cashFormat(Math.floor(corpSharePrice(0, V.personalShares * splitMultiplier, V.publicShares * splitMultiplier))), ["cash"]));
			r.push(`每 1000 股。`);
			if (V.corp.SpecTimer === 0) {
				if (V.publicShares % splitDenom !== 0 || V.personalShares % splitDenom !== 0) {
					r.push(App.UI.DOM.makeElement("span", "股份数量无法平均拆分", "note"));
				} else if (V.corp.Cash > splitTotal) {
					r.push(App.UI.DOM.link("拆分股份", () => {
						V.corp.Cash -= splitTotal;
						V.publicShares *= splitMultiplier;
						V.personalShares *= splitMultiplier;
						V.corp.SpecTimer = splitWeek;
						refresh();
					}));
				} else {
					r.push(App.UI.DOM.makeElement("span", "公司无力支付这些费用。", ["note"]));
				}
			}
			li.append(...App.Events.spaceSentences(r));
			ul.append(li);
		}
		el.append(ul);
		return el;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function specializations() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", el, "奴隶专业化");
		if (V.corp.SpecToken > 0) {
			// Spending tokens on new specializations
			const r = [];
			if (V.corp.SpecToken > 1) {
				r.push(`${V.corp.Name} 还有 ${V.corp.SpecToken} 项专精未解锁。`);
			} else {
				r.push(`${V.corp.Name} 还有 1 项专精未解锁。`);
			}
			if (V.corp.SpecTimer > 0) {
				r.push(`你最近更改了专精方向，而公司需要`);
				if (V.corp.SpecTimer > 1) {
					r.push(`${V.corp.SpecTimer} 更多周`);
				} else {
					r.push(`再一周`);
				}

				r.push(`在它能够执行另一项指令之前。`);
				if (V.cheatMode === 1) {
					r.push(App.UI.DOM.link("跳过等待", () => {
						V.corp.SpecTimer = 0;
						refresh();
					}));
				}
				addDiv(el, ...App.Events.spaceSentences(r));
			} else {
				addDiv(el, ...App.Events.spaceSentences(r));
				addDiv(el, "选择专业化你的公司会使用一个专业化。公司可以被引导专注于以下方面：");
				if (V.corp.SpecRaces.length === 0 && (V.corp.DivExtra > 0 || V.corp.DivLegal > 0)) {
					// This used to be V.captureUpgradeRace, it is a general acquisition specialization

					const links = [];
					for (const [key, race] of App.Data.misc.filterRacesPublic) {
						if (V.arcologies[0].FSSubjugationistRace !== key || !FutureSocieties.isActive('FSSubjugationist')) {
							links.push(App.UI.DOM.link(race, () => {
								V.corp.SpecRaces = corpBlacklistRace(key, 1);
								V.corp.SpecToken -= 1;
								refresh();
							}));
						}
					}
					addDiv(el, "Slaves who are not ",
						App.UI.DOM.generateLinksStrip(links), "— ",
						App.UI.DOM.makeElement("span", "还可以排除额外的种族。 4 races per token.", ["note"]));

					if (V.corp.SpecToken >= 3) {
						const links = [];
						for (const [key, race] of App.Data.misc.filterRacesPublic) {
							if (V.arcologies[0].FSSupremacistRace !== key || !FutureSocieties.isActive('FSSupremacist')) {
								links.push(App.UI.DOM.link(race, () => {
									V.corp.SpecRaces = corpBlacklistRace(key, 0);
									V.corp.SpecToken -= 3;
									V.corp.SpecTimer = 2;
									refresh();
								}));
							}
						}
						addDiv(el, "Only slaves who are ", App.UI.DOM.generateLinksStrip(links));
					} else {
						addDiv(el, "只有特定种族的奴隶需要 3 tokens.");
					}
				}

				if ((!jsDef(V.corp.SpecNationality)) && V.corp.DivExtra > 0 && (FutureSocieties.isActive('FSEdoRevivalist') || FutureSocieties.isActive('FSChineseRevivalist'))) {
					if (FutureSocieties.isActive('FSEdoRevivalist')) {
						addDiv(el, `由于您正在推行江户复兴主义，符合以下条件的奴隶 `, App.UI.DOM.link("日本人", () => {
							V.corp.SpecNationality = "Japanese";
							V.corp.SpecToken -= 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					if (FutureSocieties.isActive('FSChineseRevivalist')) {
						addDiv(el, `由于你正在推行中华复兴主义，那些身为……的奴隶 `, App.UI.DOM.link("中国人", () => {
							V.corp.SpecNationality = "Chinese";
							V.corp.SpecToken -= 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				}
				if (V.seeDicks !== 0 && !jsDef(V.corp.SpecGender) && (V.corp.DivExtra > 0 || V.corp.DivLegal > 0)) {
					// This used to be V.captureUpgradeGender, it is a general acquisition specialization
					const links = [];
					links.push(App.UI.DOM.link("小穴", () => {
						V.corp.SpecGender = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("肉棒", () => {
						V.corp.SpecGender = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "Train only slaves with ", App.UI.DOM.generateLinksStrip(links));
				}
				if (!jsDef(V.corp.SpecHeight) && (V.corp.DivExtra > 0 || V.corp.DivLegal > 0)) {
					// This is a general acquisition specialization
					const links = [];
					links.push(App.UI.DOM.link("矮", () => {
						V.corp.SpecHeight = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("高", () => {
						V.corp.SpecHeight = 4;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "Slaves that are ", App.UI.DOM.generateLinksStrip(links), "- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecVirgin) && (V.corp.DivExtra > 0 || V.corp.DivLegal > 0)) {
					// This is a general acquisition specialization
					addDiv(el, "Slaves that are ", App.UI.DOM.link("处女", () => {
						V.corp.SpecVirgin = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				if (!jsDef(V.corp.SpecIntelligence) && V.corp.DivLegal > 0) {
					// This used to be V.entrapmentUpgradeIntelligence, it is a legal enslavement specialization
					const links = [];
					links.push(App.UI.DOM.link("愚蠢", () => {
						V.corp.SpecIntelligence = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("聪明", () => {
						V.corp.SpecIntelligence = 3;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "Slaves who are ", App.UI.DOM.generateLinksStrip(links), "- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecAge) && V.corp.DivExtra > 0) {
					// This used to be V.captureUpgradeAge, it is the extralegal enslavement specialization
					const links = [];
					links.push(App.UI.DOM.link("更年轻", () => {
						V.corp.SpecAge = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("更年长", () => {
						V.corp.SpecAge = 3;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "Slaves who are ", App.UI.DOM.generateLinksStrip(links));
				}
				if (!jsDef(V.corp.SpecWeight) && (V.corp.DivBreak > 0 || V.corp.DivSurgery > 0 || V.corp.DivTrain > 0)) {
					// This used to be V.generalUpgradeWeight, it is a general improvement specialization
					const links = [];
					links.push(App.UI.DOM.link("瘦奴隶", () => {
						V.corp.SpecWeight = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("不胖不瘦的奴隶", () => {
						V.corp.SpecWeight = 3;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("肥胖奴隶", () => {
						V.corp.SpecWeight = 5;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "管理奴隶的饮食以达到@", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecDevotion) && (V.corp.DivBreak > 0 || V.corp.DivSurgery > 0 || V.corp.DivTrain > 0)) {
					// This used to be V.entrapmentUpgradeDevotionOne/Two, it is a general improvement specialization
					const links = [];
					links.push(App.UI.DOM.link("不情愿", () => {
						V.corp.SpecDevotion = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("顺从", () => {
						V.corp.SpecDevotion = 4;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "Slaves who are ", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecAccent) && (V.corp.DivBreak > 0 || V.corp.DivSurgery > 0 || V.corp.DivTrain > 0)) {
					// This used to be V.trainingUpgradeAccent, it is a general improvement specialization
					const links = [];
					links.push(App.UI.DOM.link("会说该语言", () => {
						V.corp.SpecAccent = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("说话无口音", () => {
						V.corp.SpecAccent = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶被教导@", App.UI.DOM.generateLinksStrip(links));
				}
				if (!jsDef(V.corp.SpecHormones) && (V.corp.DivBreak > 0 || V.corp.DivSurgery > 0 || V.corp.DivTrain > 0)) {
					// This used to be V.drugUpgradeHormones, it is a general improvement specialization
					const links = [];
					links.push(App.UI.DOM.link("女性化", () => {
						V.corp.SpecHormones = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("男性化", () => {
						V.corp.SpecHormones = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶被给予荷尔蒙以@", App.UI.DOM.generateLinksStrip(links));
				}
				if (!jsDef(V.corp.SpecInjection) && (V.corp.DivBreak > 0 || V.corp.DivSurgery > 0 || V.corp.DivTrain > 0)) {
					// This used to be V.drugUpgradeInjectionOne, it is a general improvement specialization
					const links = [];
					links.push(App.UI.DOM.link("娇小", () => {
						V.corp.SpecInjection = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("有品位", () => {
						V.corp.SpecInjection = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("巨大", () => {
						V.corp.SpecInjection = 3;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶资产被制成@", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecCosmetics) && (V.corp.DivBreak > 0 || V.corp.DivSurgery > 0 || V.corp.DivTrain > 0)) {
					// This used to be V.surgicalUpgradeCosmetics, it is a general improvement specialization
					const links = [];
					links.push(App.UI.DOM.link("已应用", () => {
						V.corp.SpecCosmetics = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("未应用", () => {
						V.corp.SpecCosmetics = 0;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "直接的美容程序@", App.UI.DOM.generateLinksStrip(links));
				}
				if (!jsDef(V.corp.SpecEducation) && V.corp.DivTrain > 0) {
					// This used to be V.trainingUpgradeEducation, it is the training specialization
					const links = [];
					links.push(App.UI.DOM.link("未受教育", () => {
						V.corp.SpecEducation = 0;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("基础教育", () => {
						V.corp.SpecEducation = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶被给予@", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecImplants) && V.corp.DivSurgery > 0) {
					// This used to be V.surgicalUpgradeImplants, it is the surgery specialization
					const links = [];
					links.push(App.UI.DOM.link("已应用", () => {
						V.corp.SpecImplants = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("未应用", () => {
						V.corp.SpecImplants = 0;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶植入物@", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecGenitalia) && V.corp.DivSurgeryDev > 100) {
					// This used to be V.surgicalUpgradeGenitalia, it is the surgery specialization
					const links = [];
					links.push(App.UI.DOM.link("添加阴道", () => {
						V.corp.SpecPussy = 1;
						V.corp.SpecGenitalia = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("移除阴道", () => {
						V.corp.SpecPussy = -1;
						V.corp.SpecGenitalia = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("添加阴茎", () => {
						V.corp.SpecDick = 1;
						V.corp.SpecGenitalia = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("移除阴茎", () => {
						V.corp.SpecDick = -1;
						V.corp.SpecGenitalia = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("添加睾丸", () => {
						V.corp.SpecBalls = 1;
						V.corp.SpecGenitalia = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("移除睾丸", () => {
						V.corp.SpecBalls = -1;
						V.corp.SpecGenitalia = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶的生殖器被改造 ", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecTrust) && V.corp.DivBreak > 0) {
					// This used to be V.generalUpgradeBreaking, it is the slave breaking specific specialization
					const links = [];
					links.push(App.UI.DOM.link("残暴", () => {
						V.corp.SpecTrust = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("关怀", () => {
						V.corp.SpecTrust = 4;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "用@折磨奴隶", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecAmputee) && V.corp.DivArcade > 0 && V.corp.DivSurgeryDev > 100) {
					// This is the arcade specialization
					addDiv(el, "奴隶的四肢是明确的 ", App.UI.DOM.link("移除了", () => {
						V.corp.SpecAmputee = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				if (!jsDef(V.corp.SpecMuscle) && V.corp.DivMenial > 0) {
					// This used to be V.generalUpgradeMuscle, it is the Menial division's specialization
					const links = [];
					if (!FutureSocieties.isActive('FSPhysicalIdealist')) {
						links.push(App.UI.DOM.link("弱", () => {
							V.corp.SpecMuscle = 2;
							V.corp.SpecToken -= 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					links.push(App.UI.DOM.link("柔软", () => {
						V.corp.SpecMuscle = 3;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("紧致", () => {
						V.corp.SpecMuscle = 4;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "肌肉……的奴隶", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", "note"));
				}
				if (!jsDef(V.corp.SpecMilk) && V.corp.DivDairy > 0) {
					// This is the dairy specialization
					const links = [];
					links.push(App.UI.DOM.link("自然", () => {
						V.corp.SpecMilk = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("通过植入", () => {
						V.corp.SpecMilk = 2;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶被强迫哺乳", App.UI.DOM.generateLinksStrip(links));
				}
				if (!jsDef(V.corp.SpecSexEd) && V.corp.DivWhore > 0) {
					// This used to be V.trainingUpgradeSexEd, it is the escort division specialization
					const links = [];
					links.push(App.UI.DOM.link("一无所知", () => {
						V.corp.SpecSexEd = 0;
						V.corp.SpecToken -= 0;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					links.push(App.UI.DOM.link("称职", () => {
						V.corp.SpecSexEd = 1;
						V.corp.SpecToken -= 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
					addDiv(el, "奴隶会被性 ", App.UI.DOM.generateLinksStrip(links), " -- ", App.UI.DOM.makeElement("span", "可进一步专精", ["note"]));
				}
			}
		} else {
			const div = App.UI.DOM.makeElement("div", "你的公司目前无法选择新的专精。");
			if (V.cheatMode === 1) {
				div.append(" ", App.UI.DOM.link("解锁专精", () => {
					V.corp.Spec++;
					V.corp.SpecToken++;
					V.corp.SpecTimer = 0;
					refresh();
				}));
				div.append(" ", App.UI.DOM.link("重置计时器", () => {
					V.corp.SpecTimer = 0;
					refresh();
				}));
			}
			el.append(div);
		}

		if (V.corp.Spec > V.corp.SpecToken) {
			const p = document.createElement("p");
			// Modifying specializations
			p.append(`你已选择以下专精：`);
			App.UI.DOM.appendNewElement("div", p, `你可以选择使用额外的代币进一步专精、减少专精、结束专精，有时还可以免费调整它们。`, ["note"]);

			if (V.corp.SpecRaces.length === App.Data.misc.filterRacesPublic.size) {
				V.corp.SpecRaces = [];
			}
			if (V.corp.SpecRaces.length > 0) {
				p.append(corpRaces());
			}
			if (V.corp.SpecNationality) {
				const div = App.UI.DOM.makeElement("div", `公司训练那些${V.corp.SpecNationality}的奴隶。`);
				if (V.corp.SpecTimer === 0) {
					div.append(" ", App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecNationality;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				p.append(div);
			}

			if (V.corp.SpecGender) {
				const r = [];
				r.push("公司用……训练奴隶");
				if (V.corp.SpecGender === 1) {
					r.push("阴户。");
				} else if (V.corp.SpecGender === 2) {
					r.push("dicks。");
				}
				if (V.corp.SpecTimer === 0) {
					r.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecGender;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecHeight !== undefined) {
				const r = [];
				const links = [];
				r.push("公司正在针对");
				let tokenGain = 1;
				if (V.corp.SpecHeight === 1) {
					r.push("tiny");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("矮小奴隶", () => {
							V.corp.SpecHeight = 2;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 2;
					}
				} else if (V.corp.SpecHeight === 2) {
					r.push("short");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && ((V.corp.DivExtraDev || 0) + (V.corp.DivLegalDev || 0)) > 50) {
							links.push(App.UI.DOM.link("极小奴隶", () => {
								V.corp.SpecHeight = 1;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecHeight === 4) {
					r.push("tall");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && ((V.corp.DivExtraDev || 0) + (V.corp.DivLegalDev || 0)) > 50) {
							links.push(App.UI.DOM.link("巨人奴隶", () => {
								V.corp.SpecHeight = 5;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecHeight === 5) {
					r.push("giant");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("高大奴隶", () => {
							V.corp.SpecHeight = 4;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					tokenGain = 2;
				}
				r.push("奴隶。");
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecHeight;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecVirgin === 1) {
				const div = App.UI.DOM.makeElement("div", `公司正在确保奴隶们保持处女之身。`);
				if (V.corp.SpecTimer === 0) {
					div.append(" ", App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecVirgin;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				p.append(div);
			}

			if (V.corp.SpecTrust) {
				const r = [];
				const links = [];
				r.push("公司用……驯化奴隶");
				let tokenGain = 1;
				if (V.corp.SpecTrust === 1) {
					r.push("极端残酷。");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("减少残暴", () => {
							V.corp.SpecTrust = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecTrust === 2) {
					r.push("brutality.");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && V.arcologies[0].FSDegradationist > 20 && V.corp.DivBreakDev > 50) {
							links.push(App.UI.DOM.link("施加极端残暴", () => {
								V.corp.SpecTrust = 1;
								// Don'不觉得这值得额外花费一个代币，不像 'utmost care' one.
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecTrust === 4) {
					r.push("care.");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && V.arcologies[0].FSPaternalist > 20 && V.corp.DivBreakDev > 50) {
							links.push(App.UI.DOM.link("极其谨慎", () => {
								V.corp.SpecTrust = 5;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecTrust === 5) {
					r.push("the utmost care.");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("减少照料", () => {
							V.corp.SpecTrust = 4;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 2;
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecTrust;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecWeight) {
				const r = [];
				const links = [];
				r.push("公司");
				if (V.corp.SpecWeight === 1) {
					r.push("让奴隶遵循极其严格的饮食。");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("采用较宽松的饮食", () => {
							V.corp.SpecWeight = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecWeight === 2) {
					r.push("使奴隶节食。");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && !FutureSocieties.isActive('FSHedonisticDecadence')) {
							links.push(App.UI.DOM.link("采用严格饮食", () => {
								V.corp.SpecWeight = 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						links.push(App.UI.DOM.link("以健康体重为目标", () => {
							V.corp.SpecWeight = 3;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecWeight === 3) {
					r.push("旨在让奴隶保持健康体重。");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("控制饮食", () => {
							V.corp.SpecWeight = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						// TODO: Perhaps '增肥' is not the right phrase
						links.push(App.UI.DOM.link("让奴隶丰腴起来", () => {
							V.corp.SpecWeight = 5;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecWeight === 5) {
					r.push("旨在让奴隶变得丰满。");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && !FutureSocieties.isActive('FSPhysicalIdealist')) {
							links.push(App.UI.DOM.link("把奴隶养胖", () => {
								V.corp.SpecWeight = 6;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						links.push(App.UI.DOM.link("以健康体重为目标", () => {
							V.corp.SpecWeight = 3;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecWeight === 6) {
					r.push("旨在让奴隶变得肥胖。");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("满足于丰腴", () => {
							V.corp.SpecWeight = 5;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecWeight;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecMuscle) {
				const r = [];
				r.push("公司");
				const links = [];
				let tokenGain = 1;
				if (V.corp.SpecMuscle === 1) {
					r.push("旨在让奴隶变得瘦弱。");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("以虚弱为目标", () => {
							V.corp.SpecMuscle = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecMuscle === 2) {
					// Don't think this deserves the added cost of a token, unlike slaves getting ripped
					r.push("旨在让奴隶变得虚弱。");
					if (V.corp.SpecTimer === 0) {
						if (!FutureSocieties.isActive('FSPhysicalIdealist')) {
							links.push(App.UI.DOM.link("以孱弱为目标", () => {
								V.corp.SpecMuscle = 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecMuscle === 3) {
					r.push("目标是肌肉柔软的奴隶。");
					if (V.corp.SpecTimer === 0) {
						if (!FutureSocieties.isActive('FSPhysicalIdealist')) {
							links.push(App.UI.DOM.link("以虚弱为目标", () => {
								V.corp.SpecMuscle = 2;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						links.push(App.UI.DOM.link("以紧致为目标", () => {
							V.corp.SpecMuscle = 4;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecMuscle === 4) {
					r.push("旨在让奴隶肌肉紧实。");
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 &&
							((V.corp.DivBreakDev || 0) + (V.corp.DivSurgeryDev || 0) + (V.corp.DivTrainDev || 0) > 100)) {
							links.push(App.UI.DOM.link("以肌肉线条分明为目标", () => {
								V.corp.SpecMuscle = 5;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecMuscle === 5) {
					r.push("旨在让奴隶肌肉发达。");
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("以紧致为目标", () => {
							V.corp.SpecMuscle = 4;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 2;
					}
				}
				if (V.corp.SpecTimer === 0) {
					if (V.corp.SpecMuscle === 4 || V.corp.SpecMuscle === 2) {
						links.push(App.UI.DOM.link("以柔软为目标", () => {
							V.corp.SpecMuscle = 3;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecWeight;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecDevotion) {
				const r = [];
				const links = [];
				let tokenGain = 1;
				if (V.corp.SpecDevotion === 1) {
					r.push(`这家公司让奴隶保持极度叛逆。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("降低反抗", () => {
							V.corp.SpecDevotion = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecDevotion === 2) {
					r.push(`这家公司让奴隶们心存抵触。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("让她们反抗", () => {
							V.corp.SpecDevotion = 1;
							// Don'不觉得这值得额外花费一个代币，不像 'devoted' one
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecDevotion === 4) {
					r.push(`这家公司正在培养顺从。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && V.corp.DivTrainDev > 100) {
							links.push(App.UI.DOM.link("培养忠诚", () => {
								V.corp.SpecDevotion = 5;
								V.corp.SpecToken += 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecDevotion === 5) {
					r.push(`公司在培养忠诚度。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("满足于服从", () => {
							V.corp.SpecDevotion = 4;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecDevotion;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecIntelligence !== undefined) {
				let div = document.createElement("div");
				if (V.corp.SpecIntelligence === 1) {
					div.append(`公司养着愚蠢的奴隶。`);
				} else if (V.corp.SpecIntelligence === 3) {
					div.append(`公司养着聪明的奴隶。`);
				}
				if (V.corp.SpecTimer === 0) {
					div.append(" ", App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecIntelligence;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				p.append(div);
			}

			if (V.corp.SpecAge) {
				let div = document.createElement("div");
				if (V.corp.SpecAge === 1) {
					div.append(`公司专注于年轻奴隶。`);
				} else if (V.corp.SpecAge === 3) {
					div.append(`公司专注于年长奴隶。`);
				}
				if (V.corp.SpecTimer === 0) {
					div.append(" ", App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecAge;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				p.append(div);
			}

			if (V.corp.SpecAccent !== undefined) {
				const r = [];
				const links = [];
				if (V.corp.SpecAccent === 1) {
					r.push(`公司教奴隶说通用语。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("消除口音", () => {
							V.corp.SpecAccent = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecAccent === 2) {
					r.push(`公司教奴隶说一口不带口音的通用语。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("只教语言", () => {
							V.corp.SpecAccent = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecAccent;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecEducation !== undefined) {
				const r = [];
				const links = [];
				let tokenGain = 1;
				if (V.corp.SpecEducation === 0) {
					r.push(`公司专注于未受过教育的奴隶。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("基础教育", () => {
								V.corp.SpecEducation = 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecEducation === 1) {
					r.push(`公司确保所有奴隶都接受基础教育。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.DivTrainDev > 200 && V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("进阶教育", () => {
								V.corp.SpecEducation = 2;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						links.push(App.UI.DOM.link("未受教育", () => {
							V.corp.SpecEducation = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecEducation === 2) {
					r.push(`公司确保所有奴隶都接受高等教育。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("基础教育", () => {
							V.corp.SpecEducation = 1;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 2;
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecEducation;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecCosmetics !== undefined) {
				const r = [];
				const links = [];
				let tokenGain = 0;
				if (V.corp.SpecCosmetics === 1) {
					r.push(`公司会实施简单直接的美容手术。`);
					tokenGain = 1;
				} else if (V.corp.SpecCosmetics === 0) {
					r.push(`公司不实施美容手术。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("已应用", () => {
								V.corp.SpecCosmetics = 1;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecCosmetics;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecImplants !== undefined) {
				const r = [];
				const links = [];
				let tokenGain = 1;
				if (V.corp.SpecImplants === 1) {
					r.push(`公司会为所有奴隶植入得体的植入物。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.DivSurgeryDev > 100 && V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("荒诞植入物", () => {
								V.corp.SpecImplants = 2;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecImplants === 2) {
					r.push(`公司会为所有奴隶植入荒诞的植入物。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("得体植入物", () => {
							V.corp.SpecImplants = 1;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 2;
					}
				} else if (V.corp.SpecImplants === 0) {
					r.push(`公司让其奴隶完全不带任何植入物。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("得体植入物", () => {
								V.corp.SpecImplants = 1;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						tokenGain = 0;
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecImplants;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (!jsDef(V.corp.SpecPussy) && !jsDef(V.corp.SpecDick) && !jsDef(V.corp.SpecBalls) && V.corp.SpecGenitalia === 1) {
				delete V.corp.SpecGenitalia;
				V.corp.SpecToken += 1;
			}
			if (V.corp.SpecGenitalia === 1) {
				if (V.corp.SpecPussy === 1) {
					const div = App.UI.DOM.makeElement("div", `公司为所有奴隶添加女性生殖器。`);
					if (V.corp.SpecTimer === 0) {
						div.append(" ", App.UI.DOM.link("停止", () => {
							delete V.corp.SpecPussy;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					p.append(div);
				} else if (V.corp.SpecPussy === -1) {
					const div = App.UI.DOM.makeElement("div", `公司移除所有奴隶的女性生殖器。`);
					if (V.corp.SpecTimer === 0) {
						div.append(" ", App.UI.DOM.link("停止", () => {
							delete V.corp.SpecPussy;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					p.append(div);
				} else {
					const div = App.UI.DOM.makeElement("div", `公司没有针对女性生殖器的计划。`);
					if (V.corp.SpecTimer === 0) {
						const links = [];
						links.push(App.UI.DOM.link("添加阴道", () => {
							V.corp.SpecPussy = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						links.push(App.UI.DOM.link("移除阴道", () => {
							V.corp.SpecPussy = -1;
							V.corp.SpecToken -= 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						div.append(" ", App.UI.DOM.generateLinksStrip(links));
					}
					p.append(div);
				}
				if (V.corp.SpecDick === 1) {
					const div = App.UI.DOM.makeElement("div", `公司为所有奴隶添加男性生殖器。`);
					if (V.corp.SpecTimer === 0) {
						div.append(" ", App.UI.DOM.link("停止", () => {
							delete V.corp.SpecDick;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					p.append(div);
				} else if (V.corp.SpecDick === -1) {
					const div = App.UI.DOM.makeElement("div", `公司移除所有奴隶的男性生殖器。`);
					if (V.corp.SpecTimer === 0) {
						div.append(" ", App.UI.DOM.link("停止", () => {
							delete V.corp.SpecDick;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					p.append(div);
				} else {
					const div = App.UI.DOM.makeElement("div", `公司没有针对阴茎的计划。`);
					if (V.corp.SpecTimer === 0) {
						const links = [];
						links.push(App.UI.DOM.link("添加阴茎", () => {
							V.corp.SpecDick = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						links.push(App.UI.DOM.link("移除阴茎", () => {
							V.corp.SpecDick = -1;
							V.corp.SpecToken -= 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						div.append(" ", App.UI.DOM.generateLinksStrip(links));
					}
					p.append(div);
				}
				if (V.corp.SpecBalls === 1) {
					const div = App.UI.DOM.makeElement("div", `公司为所有奴隶添加睾丸 (penis required).`);
					if (V.corp.SpecTimer === 0) {
						div.append(" ", App.UI.DOM.link("停止", () => {
							delete V.corp.SpecBalls;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					p.append(div);
				} else if (V.corp.SpecBalls === -1) {
					const div = App.UI.DOM.makeElement("div", `公司移除所有奴隶的睾丸。`);
					if (V.corp.SpecTimer === 0) {
						div.append(" ", App.UI.DOM.link("停止", () => {
							delete V.corp.SpecBalls;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
					p.append(div);
				} else {
					const div = App.UI.DOM.makeElement("div", `公司没有针对睾丸的计划。`);
					if (V.corp.SpecTimer === 0) {
						const links = [];
						links.push(App.UI.DOM.link("添加睾丸", () => {
							V.corp.SpecBalls = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						links.push(App.UI.DOM.link("移除睾丸", () => {
							V.corp.SpecBalls = -1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						div.append(" ", App.UI.DOM.generateLinksStrip(links));
					}
					p.append(div);
				}
			}

			if (V.corp.SpecInjection) {
				const r = [];
				const links = [];
				let tokenGain = 1;
				if (V.corp.SpecInjection === 1) {
					r.push(`公司以娇小身材为目标。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("雅致尺寸", () => {
							V.corp.SpecInjection = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						links.push(App.UI.DOM.link("巨大尺寸", () => {
							V.corp.SpecInjection = 3;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecInjection === 2) {
					r.push(`该公司的目标是品味高雅的资产。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("小尺寸", () => {
							V.corp.SpecInjection = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						links.push(App.UI.DOM.link("巨大尺寸", () => {
							V.corp.SpecInjection = 3;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecInjection === 3) {
					r.push(`该公司的目标是巨大的资产。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("小尺寸", () => {
							V.corp.SpecInjection = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						links.push(App.UI.DOM.link("雅致尺寸", () => {
							V.corp.SpecInjection = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						if (V.corp.DivSurgeryDev > 100 && V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("超大尺寸", () => {
								V.corp.SpecInjection = 4;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						if (V.corp.DivDairyDev > 200 && V.corp.SpecToken > 0) {
							links.push(App.UI.DOM.link("田园尺寸", () => {
								V.corp.SpecInjection = 5;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecInjection === 4) {
					r.push(`该公司的目标是超大型资产。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("巨大尺寸", () => {
							V.corp.SpecInjection = 3;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						if (V.corp.DivDairyDev > 200) {
							links.push(App.UI.DOM.link("田园尺寸", () => {
								V.corp.SpecInjection = 5;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						tokenGain = 2;
					}
				} else if (V.corp.SpecInjection === 5) {
					r.push(`该公司的目标是田园风格的资产。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("巨大尺寸", () => {
							V.corp.SpecInjection = 3;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						if (V.corp.DivSurgeryDev > 50) {
							links.push(App.UI.DOM.link("超大尺寸", () => {
								V.corp.SpecInjection = 4;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
						tokenGain = 2;
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecInjection;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecHormones) {
				const r = [];
				const links = [];
				if (V.corp.SpecHormones === 1) {
					r.push(`该公司用激素使奴隶女性化。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("男性化", () => {
							V.corp.SpecHormones = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecHormones === 2) {
					r.push(`公司用激素使奴隶男性化。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("女性化", () => {
							V.corp.SpecHormones = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecHormones;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecAmputee === 1) {
				const div = App.UI.DOM.makeElement("div", `公司摘除其奴隶的所有四肢。`);
				if (V.corp.SpecTimer === 0) {
					div.append(" ", App.UI.DOM.link("停止", () => {
						delete V.corp.SpecAmputee;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				p.append(div);
			}

			if (V.corp.SpecMilk) {
				const r = [];
				const links = [];
				if (V.corp.SpecMilk === 1) {
					r.push(`公司确保所有奴隶自然泌乳。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("泌乳植入物", () => {
							V.corp.SpecMilk = 2;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				} else if (V.corp.SpecMilk === 2) {
					r.push(`公司为所有奴隶安装泌乳植入物。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("自然泌乳", () => {
							V.corp.SpecMilk = 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecMilk;
						V.corp.SpecToken += 1;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			if (V.corp.SpecSexEd !== undefined) {
				const r = [];
				const links = [];
				let tokenGain = 1;
				if (V.corp.SpecSexEd === 1) {
					r.push(`公司让奴隶熟悉性服务。`);
					if (V.corp.SpecTimer === 0) {
						if (V.corp.SpecToken > 0 && V.corp.DivWhoreDev > 200) {
							links.push(App.UI.DOM.link("高级训练", () => {
								V.corp.SpecSexEd = 2;
								V.corp.SpecToken -= 1;
								V.corp.SpecTimer = 2;
								refresh();
							}));
						}
					}
				} else if (V.corp.SpecSexEd === 2) {
					r.push(`公司会向其奴隶传授高级性技巧。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("基础训练", () => {
							V.corp.SpecSexEd = 1;
							V.corp.SpecToken += 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 2;
					}
				} else if (V.corp.SpecSexEd === 0) {
					r.push(`公司不会向其奴隶传授任何性技巧。`);
					if (V.corp.SpecTimer === 0) {
						links.push(App.UI.DOM.link("基础训练", () => {
							V.corp.SpecSexEd = 1;
							V.corp.SpecToken -= 1;
							V.corp.SpecTimer = 2;
							refresh();
						}));
						tokenGain = 0;
					}
				}
				if (V.corp.SpecTimer === 0) {
					links.push(App.UI.DOM.link("无重点", () => {
						delete V.corp.SpecSexEd;
						V.corp.SpecToken += tokenGain;
						V.corp.SpecTimer = 2;
						refresh();
					}));
				}
				r.push(App.UI.DOM.generateLinksStrip(links));
				App.Events.addNode(p, r, "div");
			}

			el.append(p);
		}

		return el;
	}

	/**
	 * @returns {HTMLParagraphElement}
	 */
	function dissolveLink() {
		const p = document.createElement("p");
		p.append(App.UI.DOM.link("解散公司", () => {
			if (Dialog.isOpen()) {
				Dialog.close();
			}

			Dialog.create("解散公司");
			const frag = new DocumentFragment();
			App.UI.DOM.appendNewElement("p", frag, "解散公司将销毁你公司拥有的全部资产！", ["note"]);
			App.UI.DOM.appendNewElement("p", frag, "此决定无法撤销！", ["warning", "note"]);
			frag.append(App.UI.DOM.link("解散", () => {
				cashX(Math.min(corpSharePrice() * V.personalShares / 1000, 1000000), "stocksTraded");
				App.Corporate.dissolve();
				refresh();
				Dialog.close();
			}));
			$(Dialog.body()).empty().append(frag);
			Dialog.open();
		}));
		return p;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function corpRaces() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", el, `公司奴役以下种族的人${V.corp.SpecRaces.length === 1 ? `` : `s`}:`);
		for (const [race, capRace] of App.Data.misc.filterRacesPublic) {
			const r = [];
			if (V.corp.SpecRaces.includes(race)) {
				r.push(capRace);
				if (!(FutureSocieties.isActive('FSSubjugationist') && V.arcologies[0].FSSubjugationistRace !== race)) {
					if (V.corp.SpecRaces.length > 1 && V.corp.SpecTimer === 0) {
						const blacklistLength = App.Data.misc.filterRacesPublic.size - V.corp.SpecRaces.length;
						const needsToken = blacklistLength % 4 === 0;

						if (!needsToken || V.corp.SpecToken > 0) {
							r.push(
								App.UI.DOM.link(
									"黑名单",
									() => {
										V.corp.SpecRaces = corpBlacklistRace(race, 1);
										if (needsToken) {
											V.corp.SpecToken -= 1;
										}
										if (blacklistLength % 4 === 3) {
											V.corp.SpecTimer = 1;
										}
										refresh();
									},
								)
							);
						}
					}
				}
			} else {
				r.push(App.UI.DOM.makeElement("span", capFirstChar(capRace), ["strikethrough"]));
				if (V.corp.SpecTimer === 0) {
					r.push(
						App.UI.DOM.link(
							"白名单",
							() => {
								V.corp.SpecRaces = corpBlacklistRace(race, 0);
								const blacklistLength = App.Data.misc.filterRacesPublic.size - V.corp.SpecRaces.length;
								if (blacklistLength % 4 === 0) {
									V.corp.SpecToken += 1;
									V.corp.SpecTimer = 1;
								}
								if (blacklistLength === 0) {
									V.corp.SpecRaces = [];
								}
								refresh();
							},
						)
					);
				}
			}
			App.Events.addNode(el, r, "div");
		}
		return el;
	}

	/**
	 * @param {HTMLElement|DocumentFragment} parent
	 * @param {Array<string|Node>} children
	 */
	function addDiv(parent, ...children) {
		const div = document.createElement("div");
		// @ts-ignore
		$(div).append(...children);
		parent.append(div);
	}
};
