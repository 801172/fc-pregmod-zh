App.Mods.SecExp.barracks = (function() {
	return {
		init,
		GUI
	};

	function init() {
		V.SecExp.buildings.barracks = {
			size: 0,
			luxury: 0,
			training: 0,
			loyaltyMod: 0
		};
	}

	function GUI() {
		const node = new DocumentFragment();
		V.nextButton = "Back";
		V.nextLink = "Main";
		let r = [];
		let text;

		node.append(`虽然这在${V.arcologies[0].name}许多市民眼中十分碍眼，但兵营依然傲然矗立在你面前。`);
		App.UI.DOM.appendNewElement("h1", node, "Upgrades", ["underline"]);
		switch (V.SecExp.buildings.barracks.size) {
			case 0: r.push("该建筑相对较小，只能容纳有限数量的单元。"); break;
			case 1: r.push("建筑已扩建，现在可以更舒适地容纳更多单位。"); break;
			case 2: r.push("建筑已进一步扩建，现在可容纳大量居住单元。"); break;
			case 3: r.push("这座建筑已大幅扩建，现在可容纳一支规模可观的军队。"); break;
			case 4: r.push("建筑已大幅扩建，现在可容纳一支小型军队。"); break;
			case 5: r.push("这座建筑已大幅扩建，如今可容纳一支堪比旧世界国家的军队。"); break;
		}
		App.UI.DOM.appendNewElement("div", node, toSentence(r, " ", " "));
		r = [];

		if (V.SecExp.buildings.barracks.luxury === 0) {
			node.append("兵营是一座简朴的建筑，几乎没有什么能让你的士兵的日常生活变得舒适。");
		} else {
			r.push("兵营因……而变得更舒适");
			if (V.SecExp.buildings.barracks.luxury >= 1) {
				r.push("安装高科技家具");
			}
			if (V.SecExp.buildings.barracks.luxury >= 2) {
				r.push("以及先进的厨房设施");
			}
			if (V.SecExp.buildings.barracks.luxury >= 3) {
				r.push("它还提供对任何数字媒体的免费访问");
			}
			if (V.SecExp.buildings.barracks.luxury >= 4) {
				r.push("该建筑中新增了一间出入受限的小型妓院");
			}
			App.UI.DOM.appendNewElement("div", node, toSentence(r));
		}

		if (V.SecExp.buildings.barracks.training === 0) {
			App.UI.DOM.appendNewElement("div", node, "建筑缺乏训练单位所需的空间和设备。");
		} else if (V.SecExp.buildings.barracks.training === 1) {
			App.UI.DOM.appendNewElement("div", node, "已设立一座训练设施，让你的部队能随时间提升技能。");
		} else {
			App.UI.DOM.appendNewElement("div", node, "训练设施里配备了专业设备和熟练的训练师。");
		}

		if (V.SecExp.buildings.barracks.loyaltyMod === 0) {
			App.UI.DOM.appendNewElement("div", node, "营房缺少教化设施。");
		} else if (V.SecExp.buildings.barracks.loyaltyMod === 1) {
			App.UI.DOM.appendNewElement("div", node, "营房已配备了灌输设施。");
		} else {
			App.UI.DOM.appendNewElement("div", node, "兵营已配备先进的灌输设施。");
		}
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.barracks.size < 5) {
			const cost = Math.trunc(5000 * (V.SecExp.buildings.barracks.size + 1) * V.upgradeMultiplierArcology);
			node.append(App.UI.DOM.link("扩大兵营规模", () => {
				cashX(-cost, "capEx");
				V.SecExp.buildings.barracks.size++;
				App.UI.reload();
			}
			));
			App.UI.DOM.appendNewElement("div", node, `花费 ${cashFormat(cost)}，并将单位数量上限增加 2`, ["note"]);
		} else {
			const activeSF = V.SF.Toggle && V.SF.Active >= 1;
			const sectionSF = activeSF && V.SF.Squad.Firebase > 5 && V.SecExp.edicts.SFSupportLevel >= 4 && App.Mods.SecExp.battle.maxUnits() === 18 && App.Mods.SecExp.battle.deploySpeed() <= 10;
			const reasons = [];
			if (activeSF) {
				if (V.SF.Squad.Firebase < 5) {
					reasons.push('火基地已扩建');
				}
				if (V.SecExp.edicts.SFSupportLevel < 4) {
					reasons.push('支援契约/法令的范围已扩大');
				}
			}

			if (reasons.length > 0 || sectionSF) {
				const capSF = capFirstChar(V.SF.Lower || "the Special Force");
				if (reasons.length > 0) {
					App.UI.DOM.appendNewElement("div", node, `上校说${capSF}也许能提供协助，前提是${toSentence(reasons)}。`);
				}
				const cost = Math.trunc( (750000 * (1.15 + (App.Mods.SF.upgrades.total() / 1000)) * (1.15 + (V.SF.Squad.Firebase / 10))) * App.Mods.SF.env() );
				if (sectionSF && !V.SecExp.sectionInFirebase) {
					node.append(App.UI.DOM.link(`指示${capSF}在火力基地中为安保部队提供专属区域 `, () => {
						V.SecExp.sectionInFirebase = 1;
						cashX(-cost, "specialForcesCap");
						App.UI.reload();
					}
					));
					App.UI.DOM.appendNewElement("span", node, `Costs ${cashFormat(cost)}`, ["cash", "dec"]);
				}
			} else {
				App.UI.DOM.appendNewElement("div", node, "你已经将兵营扩建到了最大规模。");
			}
		}

		if (V.SecExp.buildings.barracks.luxury < 4) {
			let cost;
			switch (V.SecExp.buildings.barracks.luxury) {
				case 0:
					cost = Math.trunc(5000 * V.upgradeMultiplierTrade);
					text = "通过安装高科技家具和电器来提高士兵的生活质量";
					break;
				case 1:
					cost = Math.trunc(10000 * V.upgradeMultiplierTrade);
					text = "通过安装先进的厨房设备和雇用熟练厨师，进一步提高您的士兵的生活质量";
					break;
				case 2:
					cost = Math.trunc(10000 * V.upgradeMultiplierTrade);
					text = "通过提供高速、免费的数字媒体访问，进一步提高您的士兵的生活质量";
					break;
				case 3:
					cost = Math.trunc(15000 * V.upgradeMultiplierTrade);
					text = "通过在该建筑中增设并配备一间专属妓院，进一步提高士兵的生活质量";
			}

			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(text, () => {
				cashX(forceNeg(cost), "capEx");
				V.SecExp.buildings.barracks.luxury++;
				App.UI.reload();
			}
			));
			App.UI.DOM.appendNewElement(
				"div",
				node,
				`花费${cashFormat(cost)}，并将提供5%的士气加成${V.SecExp.buildings.barracks.luxury === 0 ? "." : ` for a total of +${(V.SecExp.buildings.barracks.luxury + 1) * 5}.`}`,
				["note"]
			);
		} else {
			App.UI.DOM.appendNewElement("div", node, "你已经让兵营里的生活尽可能尽善尽美了。");
		}

		if (V.SecExp.buildings.barracks.training < 2) {
			let cost;
			switch (V.SecExp.buildings.barracks.training) {
				case 0:
					cost = Math.trunc(10000 * V.upgradeMultiplierArcology);
					text = "在兵营中添加训练设施";
					break;
				case 1:
					cost = Math.trunc(20000 * V.upgradeMultiplierTrade);
					text = "用现代化设备和熟练人员改进训练设施";
			}

			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(text, () => {
				cashX(forceNeg(cost), "capEx");
				V.SecExp.buildings.barracks.training++;
				App.UI.reload();
			}
			));
			App.UI.DOM.appendNewElement("div", node, `花费${cashFormat(cost)}，并使单位每周积累${V.SecExp.buildings.barracks.training === 0 ? "some" : "additional"}经验。`, ["note"]);
		} else {
			App.UI.DOM.appendNewElement("div", node, "你已将训练设施改进到了极限。");
		}

		if (V.SecExp.buildings.barracks.loyaltyMod < 2) {
			let cost;
			switch (V.SecExp.buildings.barracks.loyaltyMod) {
				case 0:
					cost = Math.trunc(10000 * V.upgradeMultiplierArcology);
					text = "在兵营中添加灌输设施";
					break;
				case 1:
					cost = Math.trunc(20000 * V.upgradeMultiplierTrade);
					text = "用先进设备和熟练人员改进教化设施";
			}

			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(text, () => {
				cashX(forceNeg(cost), "capEx");
				V.SecExp.buildings.barracks.loyaltyMod++;
				App.UI.reload();
			}
			));
			App.UI.DOM.appendNewElement("div", node, `花费 ${cashFormat(cost)}，并将 ${V.SecExp.buildings.barracks.loyaltyMod === 0 ? "slowly raise loyalty of all units" : "raise loyalty of all units faster"}。`, "note");
		} else {
			App.UI.DOM.appendNewElement("div", node, "你已将教化设施改进到了极限。");
		}

		App.UI.DOM.appendNewElement("h1", node, "Units", "underline");
		node.append(`${App.Mods.SecExp.battle.activeUnits()}/${App.Mods.SecExp.battle.maxUnits()} are active, totalling ${num(App.Mods.SecExp.unit.squads().reduce((acc, t) => acc += t.troops, 0))} troops `);
		if (App.Mods.SecExp.battle.activeUnits() <= 2 * App.Mods.SecExp.battle.deploySpeed()) {
			node.append(`并且全都可以部署。`);
		} else {
			node.append(`然而由于战备度低，只能部署${2 * App.Mods.SecExp.battle.deploySpeed()}个单位。`);
		}
		if (V.SecExp.buildings.barracks.luxury > 0) {
			node.append(` 发生战斗时，兵营提供${V.SecExp.buildings.barracks.luxury * 5}%的士气加成。`);
		}
		if (V.SecExp.buildings.barracks.training > 0) {
			node.append(" 训练设施会随时间提升你部队的效能。");
		}

		const options = new App.UI.OptionsGroup();
		options.addOption("Unit descriptions are", "unitDescriptions", V.SecExp.settings)
			.addValue("Abbreviated", 1).on().addValue("Summarized", 0).off();
		node.append(options.render());
		if (App.Mods.SecExp.battle.activeUnits() >= App.Mods.SecExp.battle.maxUnits()) {
			App.UI.DOM.appendNewElement("div", node, "你已达到单位数量上限。你必须解散一个单位或扩建兵营，才能组建新单位。");
		}
		node.append(App.Mods.SecExp.unit.replenishAll());

		const tabBar = new App.UI.Tabs.TabBar("SecExpBarracks");
		for (const [unit, data] of App.Mods.SecExp.unit.list()) {
			if (data.unlock) {
				tabBar.addTab(`${capFirstChar(data.name || unit)}: ${(V.SecExp.units[unit].squads.length)}`, unit, page(unit));
			} else {
				App.UI.DOM.appendNewElement("div", node, data.lockedText);
			}
		}
		node.append(tabBar.render());
		return node;

		function page(u) {
			const r = new DocumentFragment();
			switch (u) {
				case "slaves":
					App.UI.DOM.appendNewElement("div", r, `你可以自由地将杂役奴隶编成战斗单位。目前你有 ${num(V.menials)} 名可用奴隶，而 ${num(App.Mods.SecExp.Manpower.employedSlave)} 名已被用作士兵。在所有战斗中你总共损失了 ${num(V.SecExp.units.slaves.dead)} 名。`);
					break;
				case "militia":
					App.UI.DOM.appendNewElement("div", r, `你创立了 ${V.arcologies[0].name} 自由民兵。现在你可以将市民组织成战斗单位。`);
					switch (V.SecExp.edicts.defense.militia) {
						case 2:
							App.UI.DOM.appendNewElement("div", r, `民兵完全由志愿者组成，你的人力是生态建筑公民人口的${num(App.Mods.SecExp.militiaCap()*100)}%。`);
							break;
						case 3:
							App.UI.DOM.appendNewElement("div", r, `随着征兵制度的建立，你的可用人力现已增加到拱城公民人口的${num(App.Mods.SecExp.militiaCap()*100)}%。`);
							break;
						case 4:
							App.UI.DOM.appendNewElement("div", r, `通过设立获取公民身份所必需的义务兵役，你将人力储备扩大到生态建筑公民人口的${num(App.Mods.SecExp.militiaCap()*100)}%。`);
							break;
						case 5:
							App.UI.DOM.appendNewElement("div", r, `随着军国主义社会的采用，你的可用人力已膨胀至生态建筑市民人口的${num(App.Mods.SecExp.militiaCap()*100)}%。`);
					}
					App.UI.DOM.appendNewElement("div", r, `你当前的总人力为${num(App.Mods.SecExp.Manpower.totalMilitia)}，其中${num(App.Mods.SecExp.Manpower.employedMilitia)}处于现役。你总共损失了${num(V.SecExp.units.militia.dead)}名公民，剩余${num(V.SecExp.units.militia.free)}名可用公民。`);
					break;
				case "mercs":
					App.UI.DOM.appendNewElement("div", r, `随着一家佣兵公司入驻生态建筑，许多其他人也被你的自由之城吸引，希望与你签订合同。`);
					App.UI.DOM.appendNewElement("div", r, `你能够把他们编成小队，用于保卫生态建筑。除去你建立的防御部队，你的生态建筑中有 ${num(App.Mods.SecExp.Manpower.totalMerc)} 名雇佣兵，其中 ${num(App.Mods.SecExp.Manpower.employedMerc)} 名正在受雇，${num(V.SecExp.units.mercs.free)} 名尚未签约。总共有 ${num(V.SecExp.units.mercs.dead)} 名雇佣兵在保卫你的生态建筑时死亡。`);
					break;
			}

			App.UI.DOM.appendNewElement("div", r, App.Mods.SecExp.unit.barracksList(u));
			return r;
		}
	}
})();
