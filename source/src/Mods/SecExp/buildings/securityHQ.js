App.Mods.SecExp.secHub = (function() {
	return {
		init,
		GUI
	};

	function init() {
		V.SecExp.buildings.secHub = {
			menials: 0,
			coldstorage: 0,
			upgrades: {
				security: {
					nanoCams: 0,
					cyberBots: 0,
					eyeScan: 0,
					cryptoAnalyzer: 0,
				},
				crime: {
					autoTrial: 0,
					autoArchive: 0,
					worldProfiler: 0,
					advForensic: 0,
				},
				intel : {
					sensors: 0,
					radar: 0,
					signalIntercept: 0,
				},
				readiness: {
					earlyWarn: 0,
					rapidPlatforms: 0,
					pathways: 0,
					rapidVehicles: 0,
				}
			}
		};
	}
	function GUI() {
		const node = new DocumentFragment();
		V.nextButton = "Back";
		V.nextLink = "Main";
		let r = [];

		r.push("安全总部矗立在你面前。无数屏幕的光芒照亮了宏伟的中央大厅。");
		if (V.SecExp.buildings.secHub.menials > 0) {
			r.push("一些奴隶看到你进来，便停下手头的工作向你问好。");
		}
		r.push("从这里，你可以建造一座安全而繁荣的生态建筑。");
		node.append(r.join(" "));
		if (V.SecExp.core.authority < 10000 || V.SecExp.core.authority < 12000) {
			App.UI.DOM.appendNewElement("div", node, "你缺乏权限，无法获得更高级的升级。", "red");
		}

		App.UI.DOM.appendNewElement("div", node, `你在总部有${num(V.SecExp.buildings.secHub.menials)}名奴隶在工作。需要${App.Mods.SecExp.Check.reqMenials()}名，而你还有${num(V.menials)}名空闲的杂役奴隶。`);
		if (V.SecExp.buildings.secHub.menials < App.Mods.SecExp.Check.reqMenials()) {
			App.UI.DOM.appendNewElement("div", node, "你这里的奴隶不够。你将无法获得已安装升级的全部效果。");
		} else {
			App.UI.DOM.appendNewElement("div", node, "你有足够的奴隶来操作所有安保系统。");
		}
		App.UI.DOM.appendNewElement("div", node, App.UI.tradeMenials(true));

		const optionsList = [1, 5, 10, 100, 500, 1000];
		let linkArray;
		for (const flow of ["in", "out"]) {
			linkArray = [];
			for (const value of optionsList.filter(s => (flow === "in" ? V.menials : V.SecExp.buildings.secHub.menials) >= s)) {
				linkArray.push(
					App.UI.DOM.link(
						`${value}`,
						() => {
							if (flow === "in") {
								V.menials -= value;
								V.SecExp.buildings.secHub.menials += value;
							} else {
								V.menials += value;
								V.SecExp.buildings.secHub.menials -= value;
							}
							App.UI.reload();
						}
					)
				);
			}
			if (linkArray.length > 0) {
				const line = new DocumentFragment();
				line.append(`Transfer ${flow}: `, App.UI.DOM.generateLinksStrip(linkArray));
				App.UI.DOM.appendNewElement("div", node, line);
			}
		}

		if (V.SecExp.buildings.secHub.menials > 0) {
			App.UI.DOM.appendNewElement("div", node,
				App.UI.DOM.link(
					"Match the requirement",
					() => {
						if (V.menials >= App.Mods.SecExp.Check.reqMenials() - V.SecExp.buildings.secHub.menials) {
							V.menials -= App.Mods.SecExp.Check.reqMenials() - V.SecExp.buildings.secHub.menials;
							V.SecExp.buildings.secHub.menials = App.Mods.SecExp.Check.reqMenials();
						} else if (App.Mods.SecExp.Check.reqMenials() < V.SecExp.buildings.secHub.menials) {
							V.menials += App.Mods.SecExp.Check.reqMenials() - V.SecExp.buildings.secHub.menials;
							V.SecExp.buildings.secHub.menials = App.Mods.SecExp.Check.reqMenials();
						} else {
							V.SecExp.buildings.secHub.menials += V.menials;
							V.menials = 0;
						}
						App.UI.reload();
					}
				)
			);
		}

		App.Events.addParagraph(node, []);
		switch (App.Mods.SecExp.battle.recon()) {
			case 0:
				App.UI.DOM.appendNewElement("div", node, "你的侦察能力非常有限。如果生态建筑遭到攻击，可获得的信息将非常少。");
				break;
			case 1:
				App.UI.DOM.appendNewElement("div", node, "你的侦察能力有限。如果遭到攻击，你能获得的情报有限。");
				break;
			case 2:
				App.UI.DOM.appendNewElement("div", node, "你拥有良好的侦察能力。如果生态建筑遭到攻击，你将获得优质可靠的情报。");
				break;
			case 3:
				App.UI.DOM.appendNewElement("div", node, "你拥有出色的侦察能力。如果生态建筑遭到攻击，你将获得非常准确的敌方情报。");
		}

		switch (App.Mods.SecExp.battle.deploySpeed()) {
			case 1:
				App.UI.DOM.appendNewElement("div", node, "你的战备程度较低。如果遭受袭击，你将无法及时动员太多部队。");
				break;
			case 2:
				App.UI.DOM.appendNewElement("div", node, "你的战备状态尚可。你将能够集结足够的兵力来应对一次普通攻击。");
				break;
			case 3:
				App.UI.DOM.appendNewElement("div", node, "你的战备状态良好。若遭到攻击，你将能动员大量部队。");
				break;
			case 4:
				App.UI.DOM.appendNewElement("div", node, "你拥有极高的战备状态。你能在极短时间内动员起一支小军队。");
		}

		App.UI.DOM.appendNewElement("div", node, situationAnalysis("security"));
		App.UI.DOM.appendNewElement("div", node, situationAnalysis("crime"));

		if (V.SecExp.core.authority > 12000) {
			App.Events.addParagraph(node, []);
			App.UI.DOM.appendNewElement("h2", node, `Cold Data Storage Facility:`);
			if (App.Mods.SecExp.Check.reqMenials() <= 10) {
				App.UI.DOM.appendNewElement("div", node, "人员数量无法再减少。");
			} else {
				r = [];
				if (V.SecExp.buildings.secHub.coldstorage > 0) {
					r.push("你已为安保总部档案安装了一座冷藏设施，数据保存能力为");
				}
				if (V.SecExp.buildings.secHub.coldstorage > 6) {
					r.push("three years.");
				} else {
					let cost;
					let authorityGate = 19500;
					let text = ["扩建冷藏设施，将数据保留量提高至"];
					const targetValue = V.SecExp.buildings.secHub.coldstorage;
					const note = `会将所需奴隶数量降低${targetValue > 0 ? "a further" : ""}10名，但会增加维护费。其余奴隶在处理犯罪时会更有效率。`;
					if (V.SecExp.buildings.secHub.coldstorage === 6) {
						cost = 2400000;
						r.push("two years.");
						text.push("three years.");
					} else if (V.SecExp.buildings.secHub.coldstorage === 5) {
						cost = 1200000;
						r.push("one year.");
						text.push("two years.");
					} else if (V.SecExp.buildings.secHub.coldstorage === 4) {
						cost = 900000;
						r.push("nine months.");
						text.push("one year.");
					} else if (V.SecExp.buildings.secHub.coldstorage === 3) {
						authorityGate = 18000;
						cost = 600000;
						r.push("six months.");
						text.push("nine months.");
					} else if (V.SecExp.buildings.secHub.coldstorage === 2) {
						authorityGate = 16000;
						cost = 300000;
						r.push("three months.");
						text.push("six months.");
					} else if (V.SecExp.buildings.secHub.coldstorage === 1) {
						authorityGate = 14000;
						cost = 100000;
						r.push("one month.");
						text.push("three months.");
					} else if (V.SecExp.buildings.secHub.coldstorage === 0) {
						authorityGate = 12000;
						cost = 50000;
						text = ["安装冷藏设施"];
					}
					if (checkStatus(targetValue, authorityGate)) {
						App.UI.DOM.appendNewElement("div", node, makeLink(text.join(" "), cost, note, "coldstorage"));
					} else {
						App.UI.DOM.appendNewElement("div", node, `至少需要${num(authorityGate)}权限才能解锁下一层级。`, "red");
					}
				}
				if (r.length > 0) {
					App.UI.DOM.appendNewElement("div", node, r.join(" "));
				}
			}
		}

		App.Events.addParagraph(node, []);
		const tabBar = new App.UI.Tabs.TabBar("SecExpSecurityHQ");
		tabBar.addTab("Security and crime", "SecurityCrime", SecurityCrime());
		tabBar.addTab("Reconnaissance and readiness", "ReconReadiness", ReconReadiness());
		node.append(tabBar.render());

		return node;

		function SecurityCrime() {
			const z = new DocumentFragment();
			App.UI.DOM.appendNewElement("h2", z, `Security`);
			if (V.SecExp.buildings.secHub.upgrades.security.nanoCams === 0) {
				z.append(
					makeLink("安装纳米摄像头系统",
						5000,
						"将使安保的休息点提高10点，但需要在总部额外安排5名奴隶，并增加维护费用。其余奴隶处理犯罪时会更有效率。",
						"nanoCams")
				);
			} else {
				z.append("你已在生态建筑各处安装了闭路纳米摄像头，让整个生态建筑都处于你的监视之下。");
			}

			if (V.SecExp.buildings.secHub.upgrades.security.cyberBots === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("Buy cybersecurity algorithms",
						7500,
						"将使安保的休息点提高10点，但需要在总部额外安排5名奴隶，并增加维护费用。其余奴隶处理犯罪时会更有效率。",
						"cyberBots")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你购买了先进的网络安全算法，它们将保护你的生态建筑免受黑客攻击或网络诈骗。");
			}

			if (V.SecExp.core.authority > 10000) {
				if (V.SecExp.buildings.secHub.upgrades.security.eyeScan === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("安装隐形眼部扫描器",
							10000,
							"将使安保的休息点提高15点，但需要在总部额外安排10名奴隶，并增加维护费用。其余奴隶处理犯罪时会更有效率。",
							"eyeScan")
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你安装了许多隐藏的眼部扫描仪，能够准确记录生态建筑内每个人的行动。");
				}

				if (V.SecExp.buildings.secHub.upgrades.security.cryptoAnalyzer === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("购买并安装加密分析器",
							15000,
							"将使安保的休息点提高15点，但需要在总部额外安排10名奴隶，并增加维护费用。其余奴隶处理犯罪时会更有效率。",
							"cryptoAnalyzer")
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你购买并使用了精密的加密分析软件，以准确追踪并归档方舟城城墙内发生的每一笔资金流动或交易。");
				}
			}

			App.UI.DOM.appendNewElement("h2", z, `Crime`);
			if (V.SecExp.buildings.secHub.upgrades.crime.advForensic === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("安装先进法医设备",
						5000,
						"将把犯罪等级上限降低10点，但总部需要额外10名奴隶，并增加维护费用。其余奴隶在处理犯罪方面将更有效率。",
						"advForensic")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你安装了先进的取证设备，能够从任何线索中提取每一丝宝贵信息。");
			}
			if (V.SecExp.buildings.secHub.upgrades.crime.autoArchive === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("安装自动整理归档器",
						7500,
						"将把犯罪等级上限降低10点，但总部需要额外5名奴隶，并增加维护费用。其余奴隶在处理犯罪方面将更有效率。",
						"autoArchive")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你安装了自动整理归档软件，它会实时用你巨构城市中罪犯的任何新相关信息更新你的数据档案。");
			}

			if (V.SecExp.core.authority > 10000) {
				if (V.SecExp.buildings.secHub.upgrades.crime.autoTrial === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("安装自动审判软件",
							10000,
							"将把犯罪等级上限降低15点，但总部需要额外5名奴隶，并增加维护费用。其余奴隶在处理犯罪方面将更有效率。",
							"autoTrial")
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你已安装了先进的法律算法，可以更快、更准确地处理法律事务。");
				}

				if (V.SecExp.buildings.secHub.upgrades.crime.worldProfiler === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("Install worldwide profilers",
							15000,
							"将把犯罪等级上限降低15点，但总部需要额外10名奴隶，并增加维护费用。其余奴隶在处理犯罪方面将更有效率。",
							"worldProfiler")
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你已安装高级分析软件，它会不断搜索全球所有已知数据档案（无论合法与否），尽可能收集危险罪犯的信息。");
				}
			}
			return z;
		}
		function ReconReadiness() {
			const z = new DocumentFragment();
			App.UI.DOM.appendNewElement("h2", z, `Reconnaissance`);
			if (V.SecExp.buildings.secHub.upgrades.intel.sensors === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("Install perimeter sensors",
						5000,
						"会增强侦察能力，但总部需要额外5名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
						"sensors")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你安装了周边地震传感器，能够高精度探测移动。");
			}
			if (V.SecExp.buildings.secHub.upgrades.intel.signalIntercept === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("建立信号拦截枢纽",
						10000,
						"会增强侦察能力，但总部需要额外5名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
						"signalIntercept")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你已经安装了先进的信号拦截设备。");
			}

			if (V.SecExp.core.authority > 10000) {
				if (V.SecExp.buildings.secHub.upgrades.intel.radar === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("安装先进雷达设备",
							15000,
							"会增强侦察能力，但总部需要额外10名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
							"radar")
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你安装了精密的雷达设备。");
				}
			}

			App.UI.DOM.appendNewElement("h2", z, `Readiness`);
			App.UI.DOM.appendNewElement("div", z, `你最多可以部署${App.Mods.SecExp.battle.deploySpeed()}个单位，目前有${App.Mods.SecExp.battle.activeUnits()}个活跃单位。`);
			if (V.SecExp.buildings.secHub.upgrades.readiness.pathways === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("在生态建筑中建造专用通道",
						5000,
						"会将戒备度提高1，但总部需要额外5名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
						"pathways")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你在生态建筑内部修建了专用通道，以便在建筑内快速调动部队。");
			}
			if (V.SecExp.buildings.secHub.upgrades.readiness.rapidVehicles === 0) {
				App.UI.DOM.appendNewElement("div", z,
					makeLink("购买快速装甲运输车辆",
						7500,
						"会将戒备度提高2，但总部需要额外5名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
						"rapidVehicles")
				);
			} else {
				App.UI.DOM.appendNewElement("div", z, "你购买了快速装甲运输车，能比以往更快地把部队送到战场。");
			}

			if (V.SecExp.core.authority > 10000) {
				if (V.SecExp.buildings.secHub.upgrades.readiness.rapidPlatforms === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("建造快速部署平台",
							10000,
							"会将戒备度提高2，但总部需要额外10名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
							"rapidPlatforms",
							false)
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你建造了快速部署平台，能够在非常有限的时间窗口内装备并部署单位。");
				}
				if (V.SecExp.buildings.secHub.upgrades.readiness.earlyWarn === 0) {
					App.UI.DOM.appendNewElement("div", z,
						makeLink("建立预警系统",
							15000,
							"会将戒备度提高2，但总部需要额外10名奴隶，并增加维护费。其余奴隶在处理犯罪时会更有效率。",
							"earlyWarn",
							false)
					);
				} else {
					App.UI.DOM.appendNewElement("div", z, "你创建了预警系统，持续实时分析数据以判断袭击的可能性。");
				}
			}

			return z;
		}
		function situationAnalysis(state) {
			const isSecurity = state === "security";
			const variable = isSecurity ? "security" : "crimeLow";
			const colour = isSecurity ? "deepskyblue" : "orangered";
			let text = [];

			const r = new DocumentFragment();
			r.append(`你的 ${state} level (`, App.UI.DOM.makeElement("span", `${V.SecExp.core[variable]}`, colour), `)`);
			text.push(" ");
			if (V.SecExp.core[variable] <= 20) {
				text.push(`为 ${isSecurity ? "dangerously" : "very"} 低。`);
			} else if (V.SecExp.core[variable] <= 40) {
				text.push("is low.");
			} else if (V.SecExp.core[variable] <= 60) {
				text.push(`是 ${isSecurity ? "decent" : "average"}。`);
			} else if (V.SecExp.core[variable] <= 80) {
				text.push(`是 ${isSecurity ? "good" : "high"}。`);
			} else {
				text.push(`为 ${isSecurity ? "great" : "extremely high"}。`);
			}
			text.push("考虑到当前的升级");
			if (isSecurity) {
				text.push(`安保的休息水平是${Math.trunc(App.Mods.SecExp.Check.secRestPoint() * (Math.clamp(V.SecExp.buildings.secHub.menials, 0, App.Mods.SecExp.Check.reqMenials()) / App.Mods.SecExp.Check.reqMenials()))}，`);
				text.push(`而有效最高等级为 ${Math.trunc(App.Mods.SecExp.Check.reqMenials() * (Math.clamp(V.SecExp.buildings.secHub.menials, 0, App.Mods.SecExp.Check.reqMenials()) / App.Mods.SecExp.Check.reqMenials()))}。`);
			} else {
				text.push(`最高犯罪等级为${App.Mods.SecExp.Check.crimeCap()}，`);
				text.push(`而实际最高等级为${Math.trunc(Math.clamp(App.Mods.SecExp.Check.crimeCap() + (App.Mods.SecExp.Check.crimeCap() - App.Mods.SecExp.Check.crimeCap() * (V.SecExp.buildings.secHub.menials / App.Mods.SecExp.Check.reqMenials())), 0, 100))}。`);
			}
			r.append(text.join(" "));

			return r;
		}
		function checkStatus(value, authority) {
			return V.SecExp.buildings.secHub.coldstorage === value && V.SecExp.core.authority >= authority && App.Mods.SecExp.Check.reqMenials() > 10;
		}
		function makeLink(text, price, note, type, applyHacking=true) {
			const r = new DocumentFragment();
			r.append(App.UI.DOM.link(text,
				() => {
					cashX(-getCost(), "capEx");
					if (applyHacking) {
						V.PC.skill.hacking++;
					}
					switch (type) {
						case "coldstorage":
							V.SecExp.buildings.secHub.coldstorage++;
							break;
						case "nanoCams":
						case "cyberBots":
						case "eyeScan":
						case "cryptoAnalyzer":
							V.SecExp.buildings.secHub.upgrades.security[type] = 1;
							break;
						case "advForensic":
						case "autoArchive":
						case "autoTrial":
						case "worldProfiler":
							V.SecExp.buildings.secHub.upgrades.crime[type] = 1;
							break;
						case "sensors":
						case "signalIntercept":
						case "radar":
							V.SecExp.buildings.secHub.upgrades.intel[type] = 1;
							break;
						case "pathways":
						case "rapidVehicles":
						case "rapidPlatforms":
						case "earlyWarn":
							V.SecExp.buildings.secHub.upgrades.readiness[type] = 1;
							break;
					}
					App.UI.reload();
				},
			));
			r.append(App.UI.DOM.makeElement("div", `花费 ${cashFormat(getCost())}。${note}`, "note"));
			return r;

			function getCost() {
				const HistoryDiscount = ["mercenary", "gang", "slaver"].includes(V.PC.career) ? 0.5 : 1;
				return Math.trunc(price * V.upgradeMultiplierArcology * HistoryDiscount * (applyHacking ? V.HackingSkillMultiplier : 1));
			}
		}
	}
})();
