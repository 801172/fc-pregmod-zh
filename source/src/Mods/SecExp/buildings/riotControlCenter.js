App.Mods.SecExp.riotCenter = (function() {
	return {
		init,
		GUI
	};

	function init() {
		V.SecExp.buildings.riotCenter = {
			upgrades: {
				freeMedia: 0,
				rapidUnit: 0,
				rapidUnitSpeed: 0,
			},
			fort: {
				reactor: 0,
				waterway: 0,
				assistant: 0,
			},
			sentUnitCooldown: 0,
			advancedRiotEquip: 0,
			brainImplant: -1,
			brainImplantProject: 0,
		};
	}

	function GUI() {
		const node = new DocumentFragment();
		V.nextButton = "Back";
		V.nextLink = "Main";
		node.append("防暴控制中心向你敞开了戒备森严的大门。内部的大厅被巨大的屏幕占据，上面满是重要信息以及正在测试的宣传内容。");
		App.Events.addParagraph(node, []);

		if (V.SecExp.rebellions.tension <= 33) {
			node.append("生态建筑内的紧张局势很低。针对生态建筑所有者的政治和意识形态反对几乎闻所未闻。");
		} else if (V.SecExp.rebellions.tension <= 66) {
			node.append("生态建筑内的紧张局势正在加剧；针对生态建筑所有者的政治和意识形态反对正成为这里日常生活的一部分。");
		} else {
			node.append("紧张局势高涨。对生态建筑主人的反对是许多人的共同情绪，武装抵抗正在兴起。");
		}

		if (V.SecExp.buildings.riotCenter.upgrades.freeMedia === 0) {
			App.UI.DOM.appendNewElement("div", node,
				makeLink(
					"在整座巨构城市提供免费媒体访问",
					5000,
					"将缓慢降低生态建筑内的紧张局势，但会产生维护费用。",
					"freeMedia"
				)
			);
		} else {
			App.UI.DOM.appendNewElement("div", node, "你正在生态建筑内提供许多大众媒体的免费访问。");
			if (V.SecExp.buildings.riotCenter.upgrades.freeMedia < 5) {
				App.UI.DOM.appendNewElement("div", node,
					makeLink(
						"向自由媒体项目投入更多资源以提高其效果",
						5000,
						"将加速紧张情绪消退，但会增加维护费用。",
						"freeMedia",
						true
					)
				);
			} else {
				App.UI.DOM.appendNewElement("div", node, "你将自由媒体计划升级到了极限。");
			}
		}
		App.Events.addParagraph(node, []);

		node.append(progressReport("slave"));
		App.UI.DOM.appendNewElement("div", node, progressReport("citizen"));
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.riotCenter.upgrades.rapidUnit === 0) {
			node.append(
				makeLink(
					"创建快速部署防暴部队",
					7500,
					"将允许花费权威或声望来降低叛乱的进度。",
					"rapidUnit"
				)
			);
		} else {
			node.append("你建立了一支快速部署防暴部队。");
			if (V.SecExp.buildings.riotCenter.upgrades.rapidUnit < 5) {
				App.UI.DOM.appendNewElement("div", node,
					makeLink(
						"向快速部署单位投入更多资源",
						5000,
						"将降低行动成本。",
						"rapidUnit"
					)
				);
			} else {
				App.UI.DOM.appendNewElement("div", node, "你将快速部署部队升级到了极限。");
			}

			if (V.SecExp.buildings.riotCenter.upgrades.rapidUnitSpeed < 2) {
				App.UI.DOM.appendNewElement("div", node,
					makeLink(
						"加强内部线人网络",
						5000,
						"将缩短快速部署防暴部队的冷却时间。",
						"rapidUnitSpeed"
					)
				);
			} else {
				App.UI.DOM.appendNewElement("div", node, "你把线人网络强化到了极限。");
			}

			App.Events.addParagraph(node, []);
			if (V.SecExp.buildings.riotCenter.sentUnitCooldown === 0) {
				App.UI.DOM.appendNewElement("div", node, deployUnit());
			} else {
				App.UI.DOM.appendNewElement("div", node, `该单位在${V.SecExp.buildings.riotCenter.sentUnitCooldown}周内无法再次部署。`);
			}
		}
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.riotCenter.brainImplant < 106) {
			if (V.SecExp.buildings.riotCenter.brainImplantProject === 0) {
				node.append(
					makeLink(
						"开始秘密在你的公民和常驻奴隶体内植入脑部植入物",
						0,
						`需要数周的工作，每周将花费${cashFormat(5000)}，但一旦完成，叛乱进展将慢得多。`,
						"brainImplantStart"
					)
				);
			} else if (V.SecExp.buildings.riotCenter.brainImplantProject < 5) {
				node.append(
					makeLink(
						"向该项目投入更多资源以提高其速度",
						50000,
						"将缩短完成该项目所需的时间。",
						"brainImplantProject",
						true
					)
				);
			} else {
				node.append("你将项目加速到最大限度。");
			}
			if (V.SecExp.buildings.riotCenter.brainImplant !== -1) {
				App.UI.DOM.appendNewElement("div", node, `伟大的脑植入物项目正在进行中。预计完成时间：${years(Math.trunc((100 - V.SecExp.buildings.riotCenter.brainImplant) / V.SecExp.buildings.riotCenter.brainImplantProject))}`);
			}
		} else {
			node.append("大型脑植入物项目已完成，针对你的叛乱将极难组织。");
		}
		App.Events.addParagraph(node, []);

		if (V.SecExp.buildings.riotCenter.advancedRiotEquip === 0) {
			node.append(
				makeLink(
					"开发先进的防暴装备",
					30000,
					"如果您的奴隶没有植入物，那么他们将无法在暴动时使用高级的防暴装备，这将导致您的部队在战斗中效率降低，并造成更多的附带损害。",
					"advancedRiotEquip"
				)
			);
		} else {
			node.append("你研发了先进的防暴装备，使你的部队能够在生态建筑的范围内作战，而不必担心造成重大附带损害。");
		}

		if (V.SecExp.buildings.riotCenter.fort.reactor === 0) {
			App.UI.DOM.appendNewElement("div", node,
				makeLink(
					"加固反应堆复合体",
					10000,
					"将为反应堆建筑增加防护，使其更不容易受损，并在我们的防御失败时加快修复速度。",
					"reactor"
				)
			);
		} else {
			App.UI.DOM.appendNewElement("div", node, "你在反应堆设施中安装了额外的防护层和冗余系统。");
		}

		if (V.SecExp.buildings.riotCenter.fort.waterway === 0) {
			App.UI.DOM.appendNewElement("div", node,
				makeLink(
					"Reinforce the waterways",
					10000,
					"将为水道增加保护，使其更不容易受损，并在我们的防御努力失败时加快修复速度。",
					"waterway"
				)
			);
		} else {
			App.UI.DOM.appendNewElement("div", node, "你在水道中安装了额外的防护层和冗余系统。");
		}

		if (V.SecExp.buildings.riotCenter.fort.assistant === 0) {
			App.UI.DOM.appendNewElement("div", node,
				makeLink(
					"强化助手CPU核心",
					10000,
					"将为辅助CPU核心增加保护，使其更不容易受损，并在我们的防御失败时加快修复速度。",
					"assistant"
				)
			);
		} else {
			App.UI.DOM.appendNewElement("div", node, "你在助手CPU核心中安装了额外的保护层和冗余系统。");
		}

		if (V.SF.Toggle && V.SF.Active >= 1) {
			if (V.SecExp.edicts.SFSupportLevel >= 4 && V.SF.Squad.Armoury >= 8 && !V.SecExp.rebellions.sfArmor) {
				const cost = Math.ceil(500000 * App.Mods.SF.env() * (1.15 + (V.SF.Squad.Armoury/10) ));
				App.UI.DOM.appendNewElement("div", node, makePurchase(
					`允许防暴部队使用 ${V.SF.Lower} 的战斗装甲服。`, cost, "capEx",
					{handler: () => { V.SecExp.rebellions.sfArmor = 1; }}
				));
			} else {
				App.UI.DOM.appendNewElement("div", node, `你已授予防暴部队使用 ${V.SF.Lower} 的战斗装甲服的权限。`);
			}
		}
		return node;

		function deployUnit() {
			const deploy = document.createElement("span");
			const r = [];
			App.UI.DOM.appendNewElement("div", deploy, "你可以派出小队，以减缓生态建筑内敌对团体的进展。");
			for (const type of ["authority", "reputation"]) {
				r.push(App.UI.DOM.link(
					`${capFirstChar(type)}`,
					() => {
						App.UI.DOM.replace(deploy, menu(type));
					}
				));
			}
			deploy.append("Spend: ", App.UI.DOM.generateLinksStrip(r));
			return deploy;
			/**
			 * @param {string} cost
			 * @returns {HTMLSpanElement}
			 */
			function menu(cost) {
				const text = document.createElement("span");
				App.UI.DOM.appendNewElement("div", text, `你的${cost}将被用来镇压叛军。`);
				for (const type of ["slave", "citizen"]) {
					App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link(
						`部署部队对付${type}叛军首领`,
						() => {
							const price = forceNeg(1000 + 50 * V.SecExp.buildings.riotCenter.upgrades.rapidUnit);
							(function() { cost === "reputation" ? repX(price, "war") : App.Mods.SecExp.authorityX(price); })();
							const change = random(15) + random(1, 2) * V.SecExp.buildings.riotCenter.upgrades.rapidUnit;
							V.SecExp.rebellions[type + "Progress"] = Math.clamp(V.SecExp.rebellions[type + "Progress"] - change, 0, 100);
							V.SecExp.buildings.riotCenter.sentUnitCooldown = 3 - V.SecExp.buildings.riotCenter.upgrades.rapidUnitSpeed;
							App.UI.DOM.replace(text, `${capFirstChar(type)}的叛乱进度倒退了${change}%。该单位将在${V.SecExp.buildings.riotCenter.sentUnitCooldown}周后再次部署。`);
						}
					));
				}
				return text;
			}
		}
		function makeLink(text, price, note, type, applyHacking=false) {
			const r = new DocumentFragment();
			r.append(App.UI.DOM.link(text,
				() => {
					cashX(-getCost(), "capEx");
					if (applyHacking) {
						V.PC.skill.hacking++;
					}
					switch (type) {
						case "freeMedia":
						case "rapidUnit":
						case "rapidUnitSpeed":
							V.SecExp.buildings.riotCenter.upgrades[type]++;
							break;
						case "brainImplantStart":
							V.SecExp.buildings.riotCenter.brainImplantProject = 1;
							V.SecExp.buildings.riotCenter.brainImplant = 0;
							break;
						case "brainImplantProject":
						case "advancedRiotEquip":
							V.SecExp.buildings.riotCenter[type]++;
							break;
						case "reactor":
						case "waterway":
						case "assistant":
							V.SecExp.buildings.riotCenter.fort[type]++;
					}
					App.UI.reload();
				},
			));

			if (type !== "brainImplantProject") {
				App.UI.DOM.appendNewElement("div", r, `花费 ${cashFormat(getCost())}。${note}`, "note");
			} else {
				App.UI.DOM.appendNewElement("div", r, `一次性费用为${cashFormat(getCost())}，每周额外维护费用${cashFormat(5000)}。${note}`, "note");
			}
			return r;

			function getCost() {
				if (["freeMedia", "rapidUnit", "rapidUnitSpeed"].includes(type)) {
					return Math.trunc(price * V.upgradeMultiplierArcology * (V.SecExp.buildings.riotCenter.upgrades[type] + 1) * (applyHacking ? V.HackingSkillMultiplier : 1));
				} else if (type === "brainImplantProject") {
					return Math.trunc(price * V.upgradeMultiplierArcology * (V.SecExp.buildings.riotCenter.brainImplantProject) * (applyHacking ? V.HackingSkillMultiplier : 1));
				} else if (type !== "advancedRiotEquip") {
					return Math.trunc(price * V.upgradeMultiplierArcology * (applyHacking ? V.HackingSkillMultiplier : 1));
				} else {
					return Math.trunc(price * V.upgradeMultiplierTrade);
				}
			}
		}
		function progressReport(type) {
			if (V.SecExp.rebellions[type + "Progress"] <= 25) {
				return `生态建筑中的${type + 's'}之间动荡极低。爆发叛乱的可能性微乎其微。`;
			} else if (V.SecExp.rebellions[type + "Progress"] <= 50) {
				return `${type + 's'}之间出现了一些动荡。目前尚未形成大规模运动，但或许是时候考虑预防措施了。`;
			} else if (V.SecExp.rebellions[type + "Progress"] <= 75 ) {
				return `生态建筑中的${type + 's'}之间动荡正在加剧。如果我们想防止暴力叛乱，就必须采取预防措施。`;
			}
			return `在${type + 's'}之间，不安情绪极为高涨。近期发生叛乱的可能性极高。`;
		}
	}
})();
