App.Intro.newGamePlus = function() {
	const node = new DocumentFragment();
	V.ui = "start";
	V.temp.slavesToImportMax = V.temp.slavesToImportMax || 5;

	const fee = 50000 + (V.temp.slavesToImportMax * 10000);
	setupLastWeeksCash();
	setupLastWeeksRep();

	App.UI.DOM.appendNewElement("p", node, `你已决定重新开始，并且可以带走一些东西：几名奴隶、你当前金钱储备的一小部分，甚至可能还有你作为生态城市所有者的经验，这会为你提供非常强大的职业背景。你的许多其他自定义内容和设置将作为新游戏的默认值保留下来，但可以自由修改。`);

	if (V.cash >= fee) {
		App.Events.addNode(node, [`你已拨款，最多可招募 ${V.temp.slavesToImportMax} slaves with you (or your equivalent) to a new arcology. It will cost <span class="yellowgreen">${cashFormat(fee)}</span> to ensure another slave's safe transfer. You have <span class="yellowgreen">${cashFormat(V.cash)}</span> to spend.`], "div");
		App.UI.DOM.appendNewElement("div", node, makePurchase(
			"奴隶进口容量增加1。", fee, "capEx",
			{handler: () => { V.temp.slavesToImportMax++; }}
		));
	} else {
		App.Events.addNode(node, [`你缺少<span class="yellowgreen">${cashFormat(fee)}</span>，无法携带超过${V.temp.slavesToImportMax}名奴隶（或等价物）前往新的生态建筑。`], "div");
	}

	V.ngpParams = {nationality: getRevivalistNationality(), prosperity: (250 * V.arcologies[0].prosperity * V.arcologies[0].ownership)};
	if (V.freshPC === 0) {
		if (V.retainCareer === 1 && V.PC.career !== "arcology owner") {
			if (V.week > 52 || (V.PC.skill.slaving >= 100 && V.PC.skill.trading >= 100 && V.PC.skill.warfare >= 100 && V.PC.skill.engineering >= 100 && V.PC.skill.medicine >= 100 && V.PC.skill.hacking >= 100)) {
				App.Events.addNode(node, [`在作为生态建筑主人的这段时间里，你已经积累了相当多关于生态建筑及其日常管理的知识，这使你获得了<span class="orange">“生态建筑主人”</span>的资格！好处包括：`], "div");
				for (const text of [
					`建造费用降低20%。`,
					`免费获得额外初始声望，且声望维护更容易。`,
					`Reduced mercenary costs.`,
					`对红发奴隶有眼光。`,
					`在数据方面拥有优势。`
				]) {
					App.UI.DOM.appendNewElement("div", node, text, ["lime"]);
				}
				V.oldCareer = V.PC.career;
				if (V.retainCareer === 1) {
					App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
						"Change career.",
						() => {
							V.retainCareer = 0;
							V.PC.career = "arcology owner";
							App.UI.reload();
						}
					));
				}
			} else {
				App.UI.DOM.appendNewElement("div", node, `你缺乏转职为“生态建筑所有者”所需的经验。`);
			}
		}
		if (V.retainCareer === 0 && V.PC.career === "arcology owner") {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"不要更换职业。",
				() => {
					V.retainCareer = 1;
					V.PC.career = V.oldCareer;
					App.UI.reload();
				}
			));
		}
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"以新的玩家角色重新开始。",
			() => {
				V.freshPC = 1;
				V.retainCareer = 1;
				App.UI.reload();
			}
		));
	} else {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"使用现有玩家角色。",
			() => {
				V.freshPC = 0;
				App.UI.reload();
			}
		));
	}

	if (V.cheatMode === 1) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"DEBUG：将所有奴隶添加到导入列表",
			() => {
				getSlaves().forEach(s => assignJob(s, Job.IMPORTED));
				App.UI.reload();
			}
		));
	}
	App.UI.DOM.appendNewElement("div", node, App.Events.makeNode([
		`选择至多 ${V.temp.slavesToImportMax} 名奴隶导入新游戏，然后点击`,
		App.UI.DOM.link(
			"here.",
			() => {
				V.saveImported = 1;
				V.oldCareer = "undefined";
			}, [], "Alpha disclaimer",
		)
	]));
	node.append(App.UI.SlaveList.listNGPSlaves());

	return node;
};
