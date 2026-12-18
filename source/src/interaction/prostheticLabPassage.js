
/** @returns {DocumentFragment} */
App.UI.prostheticLab = function() {
	const node = new DocumentFragment();

	let r = [];
	V.researchLab.speed = ((V.researchLab.hired * 3) + V.researchLab.menials) * V.researchLab.aiModule;
	const staff = V.researchLab.hired + V.researchLab.menials;
	let linkArray = [];

	App.UI.DOM.appendNewElement("h1", node, "The Prosthetics Lab");

	if (V.adjustProsthetics.some(p => p.workLeft > 0)) {
		App.UI.DOM.appendNewElement("h2", node, "External contract workers");
		App.UI.DOM.appendNewElement("div", node, `当前正在调整的义体：`);
		const speed = prostheticsWorkSpeed();
		for (const p of V.adjustProsthetics) {
			if (p.workLeft > 0) {
				const timeRemaining = Math.ceil(p.workLeft / speed);
				App.UI.DOM.appendNewElement("div", node,
					`${SlaveFullName(getSlave(p.slaveID))}的${capFirstChar(App.Data.prosthetics[p.id].name)}：预计剩余${timeRemaining}周。`,
					"indent"
				);
			}
		}
	}

	if (V.researchLab.level > 0) {
		App.UI.DOM.appendNewElement("h2", node, "Research Department");
		App.UI.DOM.appendNewElement("div", node, "你把办公室的一块屏幕切换到研究设施的实时画面。", "note");

		App.UI.DOM.appendNewElement("h3", node, "Personnel");

		if (V.researchLab.aiModule === 1) {
			const div = document.createElement("div");
			div.append(App.UI.DOM.link("购买并安装研究模块", () => {
				cashX(forceNeg(35000 * V.upgradeMultiplierArcology), "capEx");
				V.researchLab.aiModule = 2;
				App.UI.reload();
			}));
			App.Events.addNode(div, [` 花费 ${cashFormatColor(35000 * V.upgradeMultiplierArcology)}`]);
			node.append(div);
			App.UI.DOM.appendNewElement("div", node,
				`这个模块让你的私人助理能够协助员工并指挥分配到研究设施的下人，提高效率。`,
				["note", "indent"]);
		}
		if ((staff) === 0) {
			App.UI.DOM.appendNewElement("div", node, "该设施目前没有员工。");
		} else {
			r.push(`你有`);
			if (V.researchLab.hired === 1) {
				r.push(`one scientist`);
			} else if (V.researchLab.hired > 1) {
				r.push(`${V.researchLab.hired} 科学家`);
			}
			if (V.researchLab.hired > 0 && V.researchLab.menials > 0) {
				r.push(`and`);
			}
			if (V.researchLab.menials === 1) {
				r.push(`one menial slave`);
			} else if (V.researchLab.menials > 1) {
				r.push(`${V.researchLab.menials} 仆役`);
			}
			r.push(`在你的实验室里工作。`);
			const {
				heA
			} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
			if (V.researchLab.aiModule > 1) {
				r.push(`偶尔你会听到助手的声音，${heA}在帮忙指导和安排工作。`);
			}
			App.Events.addNode(node, r, "div");
			r = [];
		}

		App.UI.DOM.appendNewElement("div", node, `目前，该设施可雇用 ${V.researchLab.maxSpace} 人。`, ["indent",
			"note"]);
		if (V.researchLab.maxSpace >= 5) { // Exists
			if (V.researchLab.maxSpace < 50) { // Can upgrade
				const maxSpace = [5, 10, 20, 30, 40, 50];
				const upgrade = maxSpace[maxSpace.indexOf(V.researchLab.maxSpace) + 1];
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"Expand facility",
					() => {
						cashX(forceNeg(Math.trunc(500 * upgrade * V.upgradeMultiplierArcology)), "capEx");
						V.researchLab.maxSpace = upgrade;
						App.UI.reload();
					}), ["indent"]
				);
			}
		}

		// <div style="padding-top:1em">
		if (staff < V.researchLab.maxSpace) {
			const space = (V.researchLab.maxSpace - (staff));
			linkArray = [];
			for (const num of [1, 5, 10]) {
				if (space >= num) {
					linkArray.push(App.UI.DOM.link(
						`${num}x`,
						() => {
							V.researchLab.hired += num;
							cashX(forceNeg(2000 * num), "labScientistsTransfer");
							App.UI.reload();
						}
					));
				} else {
					break;
				}
			}
			App.Events.addNode(node, ["雇佣", App.UI.DOM.generateLinksStrip(linkArray), "scientists."]);
			App.Events.addNode(node, [`每位科学家需要 ${cashFormatColor(2000)} 的初始费用，每周产生 ${cashFormatColor(300)} 的开销。`], "div", ["indent",
				"note"]);

			if (V.menials > 0) {
				const space = (V.researchLab.maxSpace - (staff));
				linkArray = [];
				for (const num of [1, 5, 10]) {
					if (space >= num && V.menials >= num) {
						linkArray.push(App.UI.DOM.link(
							`${num}x`,
							() => {
								V.researchLab.menials += num;
								V.menials -= num;
								App.UI.reload();
							}
						));
					} else {
						break;
					}
				}
				App.Events.addNode(node, ["Assign", App.UI.DOM.generateLinksStrip(linkArray), "实验室的卑微奴隶。"]);
			} else {
				App.UI.DOM.appendNewElement("div", node, `你没有任何未分配的杂役奴隶。`);
			}
			App.Events.addNode(node, [`使用低等奴隶比雇佣科学家便宜得多，但效率较低。每名奴隶每周花费${cashFormatColor(100)}。`],
				"div", ["indent", "note"]);
		} else {
			App.UI.DOM.appendNewElement("div", node, "设施人员已满。", ["indent", "note"]);
		}

		if (V.researchLab.hired > 0) {
			linkArray = [];
			for (const num of [1, 5, 10]) {
				if (V.researchLab.hired >= num) {
					linkArray.push(App.UI.DOM.link(
						`${num}x`,
						() => {
							V.researchLab.hired -= num;
							App.UI.reload();
						}
					));
				} else {
					break;
				}
			}
			App.Events.addNode(node, ["解雇", App.UI.DOM.generateLinksStrip(linkArray), "scientists."]);
		}
		if (V.researchLab.menials > 0) {
			linkArray = [];
			for (const num of [1, 5, 10]) {
				if (V.researchLab.menials >= num) {
					linkArray.push(App.UI.DOM.link(
						`${num}x`,
						() => {
							V.researchLab.menials -= num;
							V.menials += num;
							App.UI.reload();
						}
					));
				} else {
					break;
				}
			}
			App.Events.addNode(node, ["Dismiss", App.UI.DOM.generateLinksStrip(linkArray), "menial slaves."]);
		}

		App.UI.DOM.appendNewElement("h3", node, "Tasks");

		if (V.researchLab.tasks.length > 0) {
			let j = 0;
			if (V.researchLab.speed > 0) {
				App.UI.DOM.appendNewElement("div", node, `以下任务已排队：`);
			} else {
				App.UI.DOM.appendNewElement("div", node, `你已规划了项目，但没有研究员就无法推进它们：`);
			}

			const taskDiv = document.createElement("div");
			taskDiv.classList.add("grid-3columns-auto");

			for (let i = 0; i < V.researchLab.tasks.length; i++) {
				let r = [];
				switch (V.researchLab.tasks[i].type) {
					case "research":
						r.push(`你`);
						if (i === 0) {
							r.push(`are researching`);
						} else {
							r.push(`plan to research`);
						}
						break;
					case "craft":
						r.push(`你`);
						if (i === 0) {
							r.push(`are constructing`);
						} else {
							r.push(`plan to construct`);
						}
						break;
					case "craftFit":
						r.push(`对于 <span class="noteworthy">${SlaveFullName(getSlave(V.researchLab.tasks[i].slaveID))}</span> 你`);
						if (i === 0) {
							r.push(`are constructing`);
						} else {
							r.push(`plan to construct`);
						}
						break;
					default:
						r.push(`<span class="error">Error: Unknown V.researchLab.tasks[_i].type: ${V.researchLab.tasks[i].type}</span > `);
				}
				j += V.researchLab.tasks[i].workLeft;
				r.push(`<span class="noteworthy">${capFirstChar(App.Data.prosthetics[V.researchLab.tasks[i].id].name)}.</span>`);
				App.Events.addNode(taskDiv, r, "div", "indent");
				r = [];
				if (V.researchLab.speed > 0) {
					r.push(`大约在 ${(Math.floor(j / V.researchLab.speed) + 1)} 周内完成。`);
				}
				App.Events.addNode(taskDiv, r, "div");
				r = [];

				r.push(App.UI.DOM.link(
					(V.researchLab.tasks[i].type === "research") ? "取消：将不会返还投资。" : "Cancel",
					() => {
						if (V.researchLab.tasks[i].type === "research") {
							V.prosthetics[V.researchLab.tasks[i].id].research = 0;
						}
						V.researchLab.tasks.deleteAt(i);
						App.UI.reload();
					}
				));
				App.Events.addNode(taskDiv, r, "div");
			}

			node.append(taskDiv);
		} else {
			App.UI.DOM.appendNewElement("div", node, `目前研究实验室没有任何计划中的任务。`, "note");
		}

		App.UI.DOM.appendNewElement("h3", node, "Research");

		App.UI.DOM.appendNewElement("div", node, `Available research projects:`);
		const researchDiv = document.createElement("div");
		researchDiv.classList.add("grid-2columns-auto");
		for (let p of App.Data.prostheticIDs) {
			if (V.prosthetics[p].research === 0) {
				if (App.Data.prosthetics[p].level <= V.prostheticsUpgrade) {
					App.UI.DOM.appendNewElement("div", researchDiv, App.UI.DOM.link(`对${addA(App.Data.prosthetics[p].name)}进行逆向工程`,
						() => {
							cashX(forceNeg(App.Data.prosthetics[p].costs), "labResearch");
							V.prosthetics[p].research = -1;
							V.researchLab.tasks.push({
								type: "research",
								id: p,
								workLeft: App.Data.prosthetics[p].research
							});
							App.UI.reload();
						}
					), ["indent"]);
					App.Events.addNode(researchDiv, [` 花费 ${cashFormatColor(App.Data.prosthetics[p].costs)} 的初始投资。`], "div");
				} else {
					App.UI.DOM.appendNewElement("div", researchDiv, `你需要更好的契约，才能获得逆向工程${addA(App.Data.prosthetics[p].name)}所需的研究材料。`, ["note",
						"grid-all-columns"]);
				}
			}
		}
		node.append(researchDiv);

		App.UI.DOM.appendNewElement("h3", node, "Manufacture");

		r.push(`Available building projects:`);
		for (let p of App.Data.prostheticIDs) {
			if (V.prosthetics[p].research === 1) {
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					`建造${addA(App.Data.prosthetics[p].name)}`,
					() => {
						V.researchLab.tasks.push({type: "craft", id: p, workLeft: App.Data.prosthetics[p].craft});
						App.UI.reload();
					}
				), "indent");
			}
		}

		App.UI.DOM.appendNewElement("h3", node, "Prepared prosthetics");
		App.Events.addParagraph(node, [getProstheticsStockpile()]);
	}

	return node;
};
