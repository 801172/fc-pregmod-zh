App.Mods.SecExp.weapManu = (function() {
	return {
		Init,
		baseTime,
		current,
		completed,
		GUI,
		// purchase - helper function
	};

	function Init() {
		V.SecExp.buildings.weapManu = {
			space: 500,
			menials: 0,
			productivity: 1,
			lab: 1,
			sellTo: {
				citizen: 1,
				raiders: 1,
				oldWorld: 1,
				FC: 1,
			},
			upgrades: {completed: []}
		};
	}

	/** Weeks to completion without any modification.
	 * @returns {number}
	 */
	function baseTime() { return 10; }

	/** Checks the supplied ID value and assigns values.
	 * @param {number} [upgradeID] passed ID
	 * @returns {object}
	 */
	function current(upgradeID) {
		switch (upgradeID) {
			case -3:
				return {
					dec: "高级合成合金", type: "hp",
					purpose: "survivability", cost: 10000*V.HackingSkillMultiplier,
					unit: "安全无人机"
				};
			case -2:
				return {
					dec: "自适应装甲框架", type: "defense",
					purpose: "防御能力", cost: 10000,
					unit: "安全无人机"
				};
			case -1:
				return {
					dec: "动态战斗感知 AI", type: "attack",
					purpose: "攻击力", cost: 30000,
					unit: "安全无人机"
				};
			case 0:
				return {
					dec: "磁基弹道武器", type: "attack",
					purpose: "攻击力", cost: 30000,
					unit: "我们的地面部队"
				};
			case 1:
				return {
					dec: "陶瓷金属合金", type: "defense",
					purpose: "防御能力", cost: 30000,
					unit: "我们的地面部队"
				};
			case 2:
				return {
					dec: "快速行动兴奋剂", type: "hp",
					purpose: "survivability", cost: 60000,
					unit: "我们的地面部队"
				};
			case 3:
				return {
					dec: "快速反应神经兴奋剂", type: "morale",
					purpose: "势力", cost: 60000,
					unit: "我们的地面部队"
				};
			case 4:
				return {
					dec: "通用网络增强", type: "攻击与防御",
					purpose: "攻防效能", cost: 120000*V.HackingSkillMultiplier,
					unit: "我们的地面部队"
				};
			case 5:
				return {
					dec: "远程神经连接", type: "生命值与士气",
					purpose: "士气与生存能力", cost: 120000*V.HackingSkillMultiplier,
					unit: "我们的地面部队"
				};
			case 6:
				return {
					dec: `将训练计划与 ${capFirstChar(V.SF.Lower)} 结合`, type: "攻击与防御",
					purpose: "攻防效能", cost: 0,
					unit: "我们的地面部队"
				};
			case 7:
				return {
					dec: `${capFirstChar(V.SF.Lower)}创造的一种兴奋剂混合物的变体`, type: "生命值与士气",
					purpose: "士气与生存能力", cost: 300000,
					unit: "我们的地面部队"
				};
			case 8:
				return {
					dec: `一个基于${capFirstChar(V.SF.Lower)}定制网络的网状网络`, type: "all",
					purpose: "除士气和生存能力外，还有进攻与防御效能", cost: 1000000*V.HackingSkillMultiplier,
					unit: "我们的地面部队"
				};
		}
	}

	/** Checks if the class of unit is fully upgraded.
	 * @returns {boolean}
	 */
	 function completed(check = "all") {
		let human = [0, 1, 2, 3, 4, 5];
		if (V.SF.Toggle && V.SF.Active >= 1) {
			human.push(6, 7, 8);
		}

		if (check === "human") {
			return V.SecExp.buildings.weapManu.upgrades.completed.includesAll(human);
		} else if (check === "bots") {
			return V.SecExp.buildings.weapManu.upgrades.completed.includesAll(-1, -2, -3);
		}
		return V.SecExp.buildings.weapManu.upgrades.completed.includesAll(human.concat(-1, -2, -3));
	}

	function GUI() {
		const frag = new DocumentFragment();

		V.nextButton = "Back";
		V.nextLink = "Main";
		const refreshDiv = App.UI.DOM.makeElement("div", content());

		function content() {
			const div = document.createElement("div");
			div.append(
				intro(),
				menials(),
				rules(),
				upgrades(),
				research(),
			);
			return div;
		}
		frag.append(refreshDiv);
		return frag;

		function intro() {
			const div = document.createElement("div");
			const text = [];
			const units = [];

			text.push(`生态建筑的这一区域已专门用于武器制造。这些工厂供应`);
			if (V.SecExp.units.militia.squads) {
				units.push(`你的民兵`);
			}
			if (V.SecExp.units.slaves.squads) {
				units.push(`你的奴隶士兵`);
			}
			if (V.mercenaries) {
				units.push(`你的雇佣兵`);
			}

			text.push(`${toSentence([...units, `many small old world nations`])} 因为自由城市所拥有的先进技术在其他地方很难获得。`);

			App.Events.addNode(div, text, "div", ['scene-intro']);
			App.UI.DOM.appendNewElement("div", div, App.UI.DOM.passageLink(`停用武器制造设施`, "Main", () => {
				delete V.SecExp.buildings.weapManu;

				App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Manufacturing, "武器制造", "Manufacturing");
			}), ['indent']);

			return div;
		}

		function menials() {
			const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
			App.UI.DOM.appendNewElement("h2", div, `杂役`);
			const unitCost = Math.trunc(1000 * V.upgradeMultiplierArcology * (V.SecExp.buildings.weapManu.space/100));
			let text = [];
			// let links = [];

			// Transferring
			if (V.SecExp.buildings.weapManu.menials > 0) {
				text.push(`分配到这里${V.SecExp.buildings.weapManu.menials === 1 ? `is` : `are`} ${numberWithPluralOne(V.SecExp.buildings.weapManu.menials, 'menial slave')}, 正努力生产尽可能多的装备。`);
			}
			text.push(`你 ${V.menials ? `own ${num(V.menials)}` : `don't own any`} free menial slaves. This manufacturing complex is currently housing ${num(V.SecExp.buildings.weapManu.menials)} 个${num(V.SecExp.buildings.weapManu.space)} 可能的苦力奴隶。`);
			div.append(text.join(' '));
			text = [];

			App.UI.DOM.appendNewElement("div", div, App.UI.tradeMenials(true), ['indent']);
			const optionsList = [1, 5, 10, 100, 500];
			let linkArray;
			for (const flow of ["in", "out"]) {
				linkArray = [];
				for (const value of optionsList.filter(s => (flow === "in" ? ((V.SecExp.buildings.weapManu.space - V.SecExp.buildings.weapManu.menials) >= s && V.menials >= s) : V.SecExp.buildings.weapManu.menials >= s) )) {
					linkArray.push(
						App.UI.DOM.link(
							`${value}`,
							() => {
								V.menials += (flow === "in" ? forceNeg(value) : value);
								V.SecExp.buildings.weapManu.menials += (flow === "in" ? value : forceNeg(value));
								App.UI.reload();
							}
						)
					);
				}
				if (linkArray.length > 0) {
					if (flow !== "in" || flow === "in" && V.SecExp.buildings.weapManu.menials < V.SecExp.buildings.weapManu.space) {
						const line = new DocumentFragment();
						line.append(`转移 ${flow}: `, App.UI.DOM.generateLinksStrip(linkArray));
						App.UI.DOM.appendNewElement("div", div, line);
					}
				}
			}
			// FIXME: this is unused
			// if (V.SecExp.buildings.weapManu.menials) {
			// 	links.push(App.UI.DOM.link("调出所有杂役奴隶", () => {
			// 		V.menials += V.SecExp.buildings.weapManu.menials;
			// 		V.SecExp.buildings.weapManu.menials = 0;
			// 		App.UI.reload();
			// 	}));
			// }

			// Housing
			App.UI.DOM.appendNewElement("div", div, `复合体内有足够的空间建造住所，足以再为 100 名工人提供睡觉和放松的地方。`);
			App.UI.DOM.appendNewElement("div", div, App.UI.DOM.link(`建造新住房单元`, () => {
				cashX(forceNeg(unitCost), "capEx");
				V.SecExp.buildings.weapManu.space += 100;
				App.UI.reload();
			},
			[], '', `消耗 ${cashFormat(unitCost)} 并增加住房容量 100。`), ['indent']);

			return div;
		}

		function upgrades() {
			const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
			/** @type {FC.Upgrade[]} */
			const upgrades = [
				new App.Upgrade(
					"productivity",
					[
						{
							value: 1,
							upgraded: 2,
							text: `生产完全由人类工人承担，整个设施几乎没有自动化。`,
							link: `投资于自动化该设施`,
							cost: 10000 * V.SecExp.buildings.weapManu.productivity,
							handler: () => V.PC.skill.engineering += 0.1,
							notes: [`除了加快升级生产外，还会增加收入`],
						},
						{
							value: 2,
							upgraded: 3,
							text: `生产主要由人类工人完成，少数最繁重的任务由机器人处理。`,
							link: `投资于自动化该设施`,
							cost: 10000 * V.SecExp.buildings.weapManu.productivity,
							handler: () => V.PC.skill.engineering += 0.1,
							notes: [`除了加快升级生产外，还会增加收入`],
						},
						{
							value: 3,
							upgraded: 4,
							text: `相当一部分生产由机器人完成，人类负责最复杂的任务。`,
							link: `投资于自动化该设施`,
							cost: 10000 * V.SecExp.buildings.weapManu.productivity,
							handler: () => V.PC.skill.engineering += 0.1,
							notes: [`除了加快升级生产外，还会增加收入`],
						},
						{
							value: 4,
							upgraded: 5,
							text: `几乎所有生产都由机器人完成，人类则为机器提供辅助支持。`,
							link: `投资于自动化该设施`,
							cost: 10000 * V.SecExp.buildings.weapManu.productivity,
							handler: () => V.PC.skill.engineering += 0.1,
							notes: [`除了加快升级生产外，还会增加收入`],
						},
						{
							value: 5,
							text: `这里的所有生产都由机器人处理。在这座综合设施中工作的少数人类只负责管理和质量保证。`,
						},
					],
					V.SecExp.buildings.weapManu,
				),
				new App.Upgrade(
					"lab",
					[
						{
							value: 1,
							upgraded: 2,
							text: `综合体附设了一间非常简陋的实验室，主要进行武器测试和对制造流程的小幅调整。`,
							link: `投资于研发`,
							cost: 10000 * V.SecExp.buildings.weapManu.lab,
							handler: () => V.PC.skill.engineering += 0.1,
							notes: [`除了解锁更高级的升级外，还会增加收入`],
						},
						{
							value: 2,
							upgraded: 3,
							text: `该综合设施附设有一座实验室。它主要测试武器效能和制造效率，但拥有足够的设备和人员来开发新技术。`,
							link: `投资于研发`,
							cost: 10000 * V.SecExp.buildings.weapManu.lab,
							handler: () => V.PC.skill.engineering += 0.1,
							notes: [`除了解锁更高级的升级外，还会增加收入`],
						},
						{
							value: 3,
							text: `该综合设施附设有一座大型实验室。齐全的设备和人员使其成为这个普遍无知的世界中一座军事科学的灯塔。`,
						},
					],
					V.SecExp.buildings.weapManu,
				),
			];

			App.UI.DOM.appendNewElement("h2", div, `升级`);
			upgrades.forEach(upgrade => div.append(upgrade.render()));
			return div;
		}

		function rules() {
			const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
			App.UI.DOM.appendNewElement("h2", div, `规则`);
			[
				{
					property: "citizen",
					options: [
						{
							get text() { return `我们不会向我们的公民出售武器。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `我们目前正在向生态城的国内市场出售武器。`; },
							link: `Allow`,
							value: 1,
						}
					],
					object: V.SecExp.buildings.weapManu.sellTo,
				},
				{
					property: "raiders",
					options: [
						{
							get text() { return `我们不会向掠夺者出售武器。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `我们目前正在向各种法外之徒团伙出售武器，他们也被称为掠夺者。`; },
							link: `Allow`,
							value: 1,
						}
					],
					object: V.SecExp.buildings.weapManu.sellTo,
				},
				{
					property: "oldWorld",
					options: [
						{
							get text() { return `我们不会向旧世界国家出售武器。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `我们目前正在向许多旧世界国家出售武器。`; },
							link: `Allow`,
							value: 1,
						}
					],
					object: V.SecExp.buildings.weapManu.sellTo,
				},
				{
					property: "FC",
					options: [
						{
							get text() { return `我们不向其他自由城市出售武器。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `我们目前正在向其他自由城市出售武器。`; },
							link: `Allow`,
							value: 1,
						}
					],
					object: V.SecExp.buildings.weapManu.sellTo,
				},
			].forEach(rule => {
				const options = new App.UI.OptionsGroup();
				const option = options.addOption(null, rule.property, V.SecExp.buildings.weapManu.sellTo);

				rule.options.forEach(o => {
					option.addValue(o.link, o.value);
					if (o.handler) {
						option.addCallback(o.handler);
					}
					if (o.note) {
						option.addComment(o.note);
					}

					if (_.isEqual(V.SecExp.buildings.weapManu.sellTo[rule.property], o.value)) {
						App.UI.DOM.appendNewElement("div", div, o.text);
					}
				});
				App.UI.DOM.appendNewElement("div", div, options.render(), ['indent', 'margin-bottom']);
			});
			return div;
		}

		function research() {
			const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
			const time = Math.ceil(baseTime() / V.SecExp.buildings.weapManu.productivity);
			const completedArray = V.SecExp.buildings.weapManu.upgrades.completed;

			App.UI.DOM.appendNewElement("h2", div, `研究`);
			div.append(`以我们目前的工业和科研能力，升级将在以下时间完成 ${time} 周。`);
			if (completed()) {
				delete V.SecExp.buildings.weapManu.upgrades.queue;
			} else {
				V.SecExp.buildings.weapManu.upgrades.queue = V.SecExp.buildings.weapManu.upgrades.queue || [];
				if (V.SecExp.buildings.weapManu.lab < 3) {
					div.append(`进一步升级研究设施以解锁更多升级。`);
				}
			}

			App.UI.DOM.appendNewElement("h3", div, `安保无人机`);
			if (completed("bots")) {
				div.append(`您已完全升级了安保无人机。`);
			} else {
				div.append(purchase(-1));
				if (V.SecExp.buildings.weapManu.lab > 1) {
					div.append(purchase(-2));
				}
				if (V.SecExp.buildings.weapManu.lab > 2) {
					div.append(purchase(-3));
				}
			}

			App.UI.DOM.appendNewElement("h3", div, `部队`);
			if (V.SF.Toggle && V.SF.Active >= 1 &&
				(App.Mods.SecExp.getAppliedUpgrades('human').attack >= 4 ||
					App.Mods.SecExp.getAppliedUpgrades('human').hp >= 4 ||
					App.Mods.SecExp.getAppliedUpgrades('human').morale >= 40 ||
					App.Mods.SecExp.getAppliedUpgrades('human').defense >= 4)) {
				div.append(`您已完全升级了人类部队。`);
			} else if (App.Mods.SecExp.getAppliedUpgrades('human').attack >= 2 ||
				App.Mods.SecExp.getAppliedUpgrades('human').hp >= 2 ||
				App.Mods.SecExp.getAppliedUpgrades('human').morale >= 20 ||
				App.Mods.SecExp.getAppliedUpgrades('human').defense >= 2) {
				if (V.SF.Toggle && V.SF.Active >= 1) {
					const reasons = [];
					if (V.SF.Squad.Drugs < 8) {
						reasons.push(`毒品实验室需要更先进的设备`);
					}
					if (V.SecExp.edicts.SFSupportLevel < 2 || V.SecExp.edicts.SFSupportLevel < 4 || V.SecExp.edicts.SFSupportLevel < 5) {
						reasons.push(`您需要通过更高级别的SF支持法令`);
					}
					if (V.SF.Squad.Firebase < 7) {
						reasons.push(`火力基地需要进一步扩建`);
					}

					div.append(`With support from ${V.SF.Lower}, 我们也许能够进一步升级我们的部队。`);
					if (reasons.length > 0) {
						div.append(`上校说 ${toSentence(reasons)}。`);
					}
				} else {
					div.append(`您已完全升级了人类部队。`);
				}
			}

			div.append(purchase(0));
			div.append(purchase(1));
			if (V.SecExp.buildings.weapManu.lab > 1) {
				div.append(purchase(2));
				div.append(purchase(3));
			}
			if (V.SecExp.buildings.weapManu.lab > 2) {
				div.append(purchase(4));
				div.append(purchase(5));
			}

			if (V.SF.Toggle && V.SF.Active > 0) {
				if (V.SecExp.buildings.weapManu.lab > 1 &&
					V.SecExp.edicts.SFSupportLevel > 1 &&
					V.SF.Squad.Firebase > 6) {
					div.append(purchase(6));
				}
				if (V.SecExp.buildings.weapManu.lab > 1 &&
					V.SecExp.edicts.SFSupportLevel > 3 &&
					V.SF.Squad.Firebase > 7) {
					div.append(purchase(7));
				}
				if (V.SecExp.buildings.weapManu.lab > 2 &&
					V.SecExp.edicts.SFSupportLevel > 4) {
					div.append(purchase(8));
				}
			}

			if (V.SecExp.buildings.weapManu.upgrades.queue) {
				App.Events.addParagraph(div, []);
				for (let i = 0; i < V.SecExp.buildings.weapManu.upgrades.queue.length; i++) {
					const upgrade = V.SecExp.buildings.weapManu.upgrades.queue[i];
					const latest = current(upgrade.ID);
					if (i === 0) {
						div.append(`目前正在开发`);
					} else {
						div.append(`${ordinalSuffix(i + 1)} 在队列中:`);
					}
					div.append(`为 ${latest.unit} 进行 ${latest.dec}。这将提升他们的 ${latest.purpose}。预计完成时间为 ${numberWithPluralOne(upgrade.time, "week")}。`);
					App.UI.DOM.appendNewElement("div", div);
				}
			}

			if (completedArray.length) {
				App.UI.DOM.appendNewElement("div", div, `你已完成以下项目：${toSentence(completedArray.map(u => current(u).dec))}。`, ['margin-top']);
			}
			return div;
		}
	}

	/** Prints a line that allows a user to purchase an upgrade.
	 * helper function, not callable externally
	 * @param {number} [upgradeID] ID value to when generating.
	 * @returns {Node}
	 */
	 function purchase(upgradeID) {
		let el = document.createElement("div");
		const found = V.SecExp.buildings.weapManu.upgrades.queue && V.SecExp.buildings.weapManu.upgrades.queue.find(s => s.ID === upgradeID);
		if (!V.SecExp.buildings.weapManu.upgrades.completed.includes(upgradeID)) {
			const item = current(upgradeID);
			const time = Math.ceil(baseTime() / V.SecExp.buildings.weapManu.productivity);
			if (!found) {
				el.append(App.UI.DOM.link(`开发${item.dec}。`, () => {
					V.SecExp.buildings.weapManu.upgrades.queue.push({ID: upgradeID, time: time});
					cashX(-item.cost, "capEx");
					App.UI.reload();
				}
				));
				el.append(`这将耗时 ${time} 周`);
				if (item.cost > 0) {
					el.append(`, 成本 ${cashFormat(item.cost)}`);
				}
				el.append(`并会增加 `);
				if (item.type !== "all") {
					el.append(`基础 ${item.type} 值${item.type.includes("and") ? 's' : ''}`);
				} else {
					el.append('所有基础属性');
				}
				el.append(` of ${item.unit}.`);
			} else {
				el.append(App.UI.DOM.link(`从队列中移除${item.dec}`, () => {
					V.SecExp.buildings.weapManu.upgrades.queue.deleteAt(found);
					App.UI.reload();
				}
				));
			}
		}
		return el;
	}
})();
