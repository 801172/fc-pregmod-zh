App.UI.FireBase = function() {
	const max = App.Mods.SF.upgrades.max();
	const size = App.Mods.SF.upgrades.total();
	const isBrazen = V.SF.Colonel.Core === "brazen";
	const node = document.createElement("span");
	let r = [];

	if (V.SF.FS.Tension > 100) {
		return App.UI.DOM.appendNewElement("div", node, App.Mods.SF.fsIntegration.crisis()[0]);
	} else {
		if (V.cheatMode > 0 || V.debugMode > 0) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink("编辑", "editSF"));
		}

		node.append(
			`${V.arcologies[0].name} 的火力基地 `,
			App.UI.DOM.makeTextBox(V.SF.Lower, str => { V.SF.Lower = str; }),
			`位于下层，占据着废弃的仓库空间。普通市民无法进入，但你的私人电梯可以直接抵达。当你走出电梯时，两名身穿厚重战斗装甲、守在入口检查站的士兵先是一僵，随后认出他们的元帅，立刻退到一旁，以锋利的军礼向你低头致敬。`
		);
	}

	r.push("你前往作战中心。上校正");
	if (random(1, 100) > 25) {
		r.push("在她的平板电脑和巨大的墙壁屏幕之间来回张望，偶尔做些笔记或大声下达命令。");
	} else if (random(1, 100) > 50) {
		r.push("处理一个小问题。");
	} else {
		r.push("查看一张铺有周边地区地图的桌子，策划遇袭时的行动方案。");
	}
	r.push("她注意到你进来，把注意力转向了你。");
	if (isBrazen) {
		r.push(`她行了一个标准的军礼。“${properTitle()}，我能帮您什么？”`);
	} else {
		r.push(`“嘿，老板，你需要什么？”`);
	}
	App.UI.DOM.appendNewElement("div", node, r.join(" "));

	App.UI.DOM.appendNewElement("p", node, App.UI.DOM.passageLink("Tour the firebase", "FirebaseTour"));
	if (size === max) {
		App.UI.DOM.appendNewElement("div", node, "没有更多可用的升级了。");
		delete V.SF.Upgrade;
	}
	if (V.SF.FS.Tension !== -1) {
		App.UI.DOM.appendNewElement("div", node, `上校当前的紧张度：${V.SF.FS.Tension}`);
	}

	const tabBar = new App.UI.Tabs.TabBar("SpecialForceBase");
	if (size !== max) {
		tabBar.addTab("Upgrades", "Upgrades", upgrades());
	}
	tabBar.addTab("Actions", "Actions", actions());
	tabBar.addTab("Future Societies", "FS", App.Mods.SF.fsIntegration.menu());
	node.append(tabBar.render());
	return node;

	function upgrades() {
		const cost = forceNeg(Math.ceil(10000 + ((0.03 - (size/max)/100) * V.SF.CreditsInvested)));
		const node = document.createElement("span");
		node.append(`Total upgrade progress:`);
		$(node).wiki(App.Mods.SF.progress(size, max));
		node.append(`${size}/${max}(${((size/max)*100).toFixed(2)}%)`);
		if (size < 30) {
			App.UI.DOM.appendNewElement("div", node, `还需 ${(30 - size)} 项升级才能解锁下一层级。`, "note");
		}
		if (V.SF.Upgrade > 0) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.combineNodes(
				App.UI.DOM.appendNewElement("span", node, `Spend ${cashFormat(cost)} `, ["cash", "dec"]),
				App.UI.DOM.link("以重新解锁升级。",
					() => {
						V.SF.Upgrade = 0;
						cashX(cost, "specialForcesCap");
						App.UI.reload();
					}
				))
			);
		} else if (size < 30 || size !== max) {
			App.UI.DOM.appendNewElement("div", node, App.Mods.SF.upgrades.menu());
		}
		return node;
	}

	function actions() {
		const r = [];
		const repeatTrigger = (Math.trunc(V.week/24) === (V.week/24)) && V.SF.MercCon.CanAttend === -1;
		const node = document.createElement("span");
		/**
			* @param {string} text
			* @param {number} value
			*/
		const choiceLink = (text, value) => App.UI.DOM.link(text, () => { V.SF.MercCon.CanAttend = value; App.UI.reload(); });
		/**
			* @param {string} text
			* @param {string} target
			* @param {number} value
			*/
		const assignTroopsLink = (text, target, value) => App.UI.DOM.link(text, () => { V.SF.UC[target] = value; App.UI.reload(); });

		App.UI.DOM.appendNewElement("h3", node, `Operational choices:`);
		App.UI.DOM.appendNewElement("p", node, DeploymentFocus());
		App.UI.DOM.appendNewElement("p", node, ROE());
		App.UI.DOM.appendNewElement("p", node, Accountability());
		App.Events.addParagraph(node, ["部队堕落度衡量部队士兵的残忍与冷漠程度。这会影响贸易、部队的声誉，以及在某些情况下的行事方式。数值越低，结果越理想。"]);

		if (V.SF.MercCon.CanAttend === 0 || V.SF.MercCon.History >= 1 && repeatTrigger) {
			r.push(`她的表情变了，似乎有什么触发了她的记忆。"在我们开始之前，${isBrazen ?`${properTitle()}` : 'boss'},`);
			if (V.SF.MercCon.CanAttend === 0) {
				r.push(`在我还是雇佣兵的时候，我和几个老朋友每隔几个月就会聚一聚。我们喝酒、做爱、吸毒……还有点扑克。后来这逐渐演变成了一件大事，现在我们带来最新的玩具来炫耀，也许还能靠卖设计图赚点钱。我真的希望能继续参加，为了怀念旧时光。"`);
			} else if (V.SF.MercCon.History >= 1 && repeatTrigger) {
				r.push(`半年一次的雇佣兵聚会又到了。你已经准许我参加，我只是想确认我仍然可以前往。"`);
			}
			App.UI.DOM.appendNewElement("div", node, r.join(" "));
			App.UI.DOM.appendNewElement("div", node, choiceLink("Grant leave", 1));
			App.UI.DOM.appendNewElement("div", node, choiceLink("要求她留在现场", -2));
		}

		const report = document.createElement("span");
		if (V.SF.MercCon.History >= 1) {
			App.UI.DOM.appendNewElement("div", report, App.UI.DOM.link("Mercenary meetup report",
				() => {
					App.UI.DOM.replace(report,
						App.UI.DOM.combineNodes(
							`在最近的佣兵聚会上，上校发表了`,
							App.UI.DOM.makeElement("span", ` ${cashFormat(Math.ceil(V.SF.MercCon.Income))}`, "yellowgreen"),
							` 向她的朋友们出售通用图纸，`,
							` ${num(V.SF.MercCon.Menials)}名低贱奴隶是在一场扑克牌局中赢来的，并且`,
							` ${num(V.SF.MercCon.Mercs)}名雇佣兵被说服加入${V.SF.Lower}。`,
							App.UI.DOM.makeElement("div",
								App.UI.DOM.combineNodes(
									"截至目前的总收入：",
									App.UI.DOM.makeElement("span",
										` ${cashFormat(Math.ceil(V.SF.MercCon.Revenue))}`, "yellowgreen"),
									`在收入方面，${num(V.SF.MercCon.TotalMenials)}名苦役奴隶和${num(V.SF.MercCon.TotalMercs)}名雇佣兵通过${V.SF.MercCon.History}次集会加入。`
								)
							)
						)
					);
				}));
		}
		App.UI.DOM.appendNewElement("p", node, report);

		const ratio = function() {
			if (V.SF.UC.Assign === 0) {
				return (V.SF.UC.Lock < 1 ? "No" : "Zero of");
			} else if (V.SF.UC.Assign === 1) {
				return "A small section of";
			} else if (V.SF.UC.Assign === 2) {
				return "A large section of";
			}
		};

		if (V.SF.UC.Lock < 1) {
			if (V.SF.UC.Assign >= 0) {
				App.UI.DOM.appendNewElement("div", node, `${ratio()} 名士兵正在卧底行动，这主要会推进你的文化目标，同时也会略微提升你的声望。`);
				App.UI.DOM.appendNewElement("div", node, assignTroopsLink("Full time assignment", "Lock", 1));
				App.UI.DOM.appendNewElement("div", node, assignTroopsLink("Reassign soldiers", "Assign", -1));
			} else {
				App.UI.DOM.appendNewElement("div", node, "你愿意指派士兵执行卧底任务吗？这主要会推进你的文化目标，同时也会略微提升你的声望。");
				App.UI.DOM.appendNewElement("div", node, assignTroopsLink("不要指派士兵进行卧底工作", "Assign", 0));
				App.UI.DOM.appendNewElement("div", node, assignTroopsLink("指派小批士兵执行卧底任务", "Assign", 1));
				App.UI.DOM.appendNewElement("div", node, assignTroopsLink("指派大批士兵执行卧底任务", "Assign", 2));
			}
		} else {
			App.UI.DOM.appendNewElement("span", node,
				App.UI.DOM.combineNodes(
					App.UI.DOM.makeElement("span", `${ratio()}`, ["bold"]),
					" 特种部队被指派执行卧底工作，这将主要推进你的文化目标，同时也会略微提升你的声望。"
				)
			);
			App.UI.DOM.appendNewElement("span", node, assignTroopsLink(" 重新分配单位", "Lock", 0));
		}
		App.UI.DOM.appendNewElement("div", node, "对你的文化目标和声誉的任何影响都会受到分配部队数量的修正。");

		return node;

		function DeploymentFocus() {
			const text = new DocumentFragment();
			let focus = document.createElement("span");
			App.UI.DOM.appendNewElement("span", focus, mapping());

			App.UI.DOM.appendNewElement("span", text, "Deployment focus: ");
			App.UI.DOM.appendNewElement("span", text, focus, "bold");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Recruiting and Training",
				() => {
					V.SF.Target = "recruit";
					App.UI.DOM.replace(focus, "Recruiting and Training");
				}, [], "",
				"以收入为代价增加FNGs的数量。"
			), "indent");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Securing Trade Routes",
				() => {
					V.SF.Target = "secure";
					App.UI.DOM.replace(focus, "Securing Trade Routes");
				}, [], "",
				"以收入为代价提高贸易和声望。"
			), "indent");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Raiding and Slaving",
				() => {
					V.SF.Target = "raiding";
					App.UI.DOM.replace(focus, "Raiding and Slaving");
				}, [], "",
				"以减少新兵数量和增加部队堕落为代价提高收入。"
			), "indent");

			return text;

			function mapping() {
				switch (V.SF.Target) {
					case "recruit":
						return "Recruiting and Training";
					case "secure":
						return "Securing Trade Routes";
					case "raiding":
						return "Raiding and Slaving";
				}
			}
		}

		function ROE() {
			const text = new DocumentFragment();
			let focus = document.createElement("span");
			App.UI.DOM.appendNewElement("span", focus, mapping());

			App.UI.DOM.appendNewElement("span", text, "Rules of Engagements: ");
			App.UI.DOM.appendNewElement("span", text, focus, "bold");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Hold Fire",
				() => {
					V.SF.ROE = "hold";
					App.UI.DOM.replace(focus, mapping());
				}, [], "",
				"Reduces force depravity."
			), "indent");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("limited Fire",
				() => {
					V.SF.ROE = "limited";
					App.UI.DOM.replace(focus, mapping());
				}, [], "",
				"不调整武力堕落度。"
			), "indent");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Free Fire",
				() => {
					V.SF.ROE = "free";
					App.UI.DOM.replace(focus, mapping());
				}, [], "",
				"Increases force depravity."
			), "indent");

			return text;

			function mapping() {
				switch (V.SF.ROE) {
					case "hold":
						return "Hold Fire";
					case "limited":
						return "limited Fire";
					case "free":
						return "Free Fire";
				}
			}
		}

		function Accountability() {
			const text = new DocumentFragment();
			let focus = document.createElement("span");
			App.UI.DOM.appendNewElement("span", focus, mapping());

			App.UI.DOM.appendNewElement("span", text, "Rules of Engagements: ");
			App.UI.DOM.appendNewElement("span", text, focus, "bold");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Strict Accountability",
				() => {
					V.SF.Regs = "strict";
					App.UI.DOM.replace(focus, mapping());
				}, [], "",
				"Reduces force depravity."
			), "indent");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("Some Accountability",
				() => {
					V.SF.Regs = "some";
					App.UI.DOM.replace(focus, mapping());
				}, [], "",
				"不调整武力堕落度。"
			), "indent");

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link("No Accountability",
				() => {
					V.SF.Regs = "none";
					App.UI.DOM.replace(focus, mapping());
				}, [], "",
				"Increases force depravity."
			), "indent");

			return text;

			function mapping() {
				switch (V.SF.Regs) {
					case "strict":
						return "Strict Accountability";
					case "some":
						return "Some Accountability";
					case "none":
						return "No Accountability";
				}
			}
		}
	}
};
