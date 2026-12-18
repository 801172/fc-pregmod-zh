/**
 * Builds the arcology management page.
 *
 * @returns {DocumentFragment}
 */
App.UI.manageArcology = function() {
	const frag = new DocumentFragment();

	V.nextButton = "Back";
	V.nextLink = "Main";
	App.UI.StoryCaption.encyclopedia = "The X-Series Arcology";

	const arcologyName = V.arcologies[0].name;

	frag.append(
		description(),
		ownership(),
		construction(),
		weather(),
		sexualServices(),
		language(),
		upgrades(),
		records(),
	);

	if (V.eventResults.foodCrisis) {
		frag.append(
			foodMarket()
		);
	}

	if (V.secExpEnabled) {
		frag.append(
			security(),
			military(),
		);
	}

	if (V.experimental.dinnerParty === 1 && V.seeExtreme === 1) {
		frag.append(
			events(),
		);
	}

	return frag;

	/**
	 * Renders arcology overview details and rename controls.
	 *
	 * @returns {HTMLDivElement}
	 */
	function description() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		if (V.cheatMode === 1) {
			App.UI.DOM.appendNewElement("div", div,
				App.UI.DOM.passageLink(`Cheat Edit Arcology`, "MOD_Edit Arcology Cheat"),
				["cheat-menu"]);
		}

		App.UI.DOM.appendNewElement("h1", div,
			App.UI.DOM.link(`${V.arcologies[0].name}`, () => {
				if (Dialog.isOpen()) {
					Dialog.close();
				}
				Dialog.create("Rename");

				const frag = new DocumentFragment();

				frag.append(App.UI.DOM.makeTextBox(V.arcologies[0].name, str => { V.arcologies[0].name = str; App.UI.reload(); }));
				$(Dialog.body()).empty().append(frag);
				Dialog.open();
			})
			, ["white", "center"]
		);

		App.UI.DOM.appendNewElement("div", div, V.building.render());

		if (V.seeArcology === 1) {
			div.append(App.Desc.playerArcology(
				App.UI.DOM.link(`Hide`, () => {
					V.seeArcology = 0;
					App.UI.reload();
				})
			));
		}

		return div;
	}

	/**
	 * Renders arcology ownership status and societal direction notice.
	 *
	 * @returns {HTMLDivElement}
	 */
	function ownership() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.Arcology.updateOwnership();

		App.UI.DOM.appendNewElement("h2", div, "Arcology Ownership");
		div.append(ownershipReport(false));

		if (FutureSocieties.availCredits() > 0) {
			App.UI.DOM.appendNewElement("span", div, ` 社会已准备好开始接受新的社会方向。`, ['noteworthy']);
		}

		return div;
	}

	/**
	 * Renders major construction upgrades and infrastructure projects.
	 *
	 * @returns {HTMLDivElement}
	 */
	function construction() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("h2", div, "Construction");

		if (V.arcologyUpgrade.drones !== 1) {
			App.UI.DOM.appendNewElement("div", div, `所需的第一项重大升级是安装无人机安保系统，这样高等公民若选择移民，就会感到安全并受到保护。`);
			div.append(makePurchase(`安装无人机安保系统`, 5000 * V.upgradeMultiplierArcology, "capEx", {
				notes: [`increases upkeep`],
				handler: () => {
					V.arcologyUpgrade.drones = 1;
					V.PC.skill.engineering++;
				},
			}));
		} else {
			App.UI.DOM.appendNewElement("div", div, `一套基于无人机的安保系统已安装在整个 ${arcologyName}。`);

			if (V.arcologyUpgrade.hydro !== 1) {
				App.UI.DOM.appendNewElement("div", div, `下一项所需重大升级是安装更好的水回收系统，让居民能够获得更便宜的水和水培食物。`);
				div.append(makePurchase(`升级水回收系统`, 10000 * V.upgradeMultiplierArcology, "capEx", {
					notes: [`increases upkeep`],
					handler: () => {
						V.arcologyUpgrade.hydro = 1;
						V.PC.skill.engineering++;
					},
				}));
			} else {
				App.UI.DOM.appendNewElement("div", div, `先进水回收系统的大型管道偶尔会蜿蜒穿过管道系统。`);

				if (V.arcologyUpgrade.apron !== 1) {
					App.UI.DOM.appendNewElement("div", div, `下一项需要进行的重大升级是在穹顶城底部安装更宽阔的平台，以增加其表面积并收集更多太阳能。目前，耗电量大的租户不得不从外部输入电力。`);
					div.append(makePurchase(`Install solar apron`, 20000 * V.upgradeMultiplierArcology, "capEx", {
						notes: [`increases upkeep`],
						handler: () => {
							V.arcologyUpgrade.apron = 1;
							V.PC.skill.engineering++;
						},
					}));
				} else {
					App.UI.DOM.appendNewElement("div", div, `${arcologyName}的外墙上安装了大片太阳能电池板，几乎覆盖了所有非玻璃或入口的部分。`);

					if (V.arcologyUpgrade.grid !== 1) {
						App.UI.DOM.appendNewElement("div", div, `下一项所需重大升级是改进生态建筑的输电线路，以高效利用太阳能裙板产生的额外电力。`);
						div.append(makePurchase(`Upgrade transmission lines`, 50000 * V.upgradeMultiplierArcology, "capEx", {
							notes: [`increases upkeep`],
							handler: () => {
								V.arcologyUpgrade.grid = 1;
								V.PC.skill.engineering++;
							},
						}));
					} else {
						App.UI.DOM.appendNewElement("div", div, `在你生态建筑的某些部分，裸露的天花板上可以看到有你前臂那么粗的电缆。`);
						App.UI.DOM.appendNewElement("div", div, App.Arcology.upgrades(V.building));
					}
				}
			}
		}

		const text = [];

		if (V.weatherCladding === 0) {
			text.push(`极端天气在全球日益常见。生态建筑的外墙可以加固，以减少恶劣天气造成的损坏，但这会稍微降低其美观度。你的公民们`);

			if (V.weatherAwareness === 0) {
				text.push(`可能会认为这一措施是危言耸听而反对。`);
			} else {
				text.push(App.UI.DOM.makeElement("span", `担心这项措施还没有被采取。`, ['noteworthy']));
			}

			App.Events.addNode(div, text, "div");

			div.append(makePurchase(`Apply weather cladding`, 50000 * V.upgradeMultiplierArcology, "capEx", {
				handler: () => {
					V.weatherCladding++;
					V.PC.skill.engineering++;
				},
			}));
		} else {
			text.push(`生态建筑的外墙覆盖着 ${V.weatherCladding === 1 ? "unsightly but sturdy" : "gorgeously sculpted and fully functional"} 耐候覆层。`);

			App.Events.addNode(div, text, "div");

			if (V.weatherCladding === 1 && V.building.sections.length > 0) {
				div.append(
					`你的生态建筑如此繁荣，以至于将外立面改造成美观样子已有可能。这个庞大的工程无疑会让你的生态建筑成为世界奇迹之一。`,
					makePurchase(`Remodel weather cladding`, 3_500_000 * V.upgradeMultiplierArcology, "capEx", {
						handler: () => {
							V.weatherCladding++;
							V.PC.skill.engineering++;
						},
					})
				);
			}
		}

		if (V.FCTV.receiver > -1 && !V.FCTV.weekEnabled) {
			App.UI.DOM.appendNewElement("div", div, "你尚未安装 FCTV 接收器。");

			div.append(
				`你可以购买一个接收器并自行承担费用。`,
				makePurchase(`No subsidy`, 25000 * V.upgradeMultiplierArcology, "capEx", {
					handler: () => {
						V.FCTV.receiver = 1;
						V.FCTV.weekEnabled = V.week;
						FCTV.initChannels();

						repX(500, "capEx");
					},
				}),
				`你也可以改为让市民承担部分费用。`,
				makePurchase(`Minor subsidy`, 20000 * V.upgradeMultiplierArcology, "capEx", {
					handler: () => {
						V.FCTV.receiver = 1;
						V.FCTV.weekEnabled = V.week;
						FCTV.initChannels();
					},
				}),
				`你也可以选择让你的市民承担大部分费用。`,
				makePurchase(`Major subsidy`, 15000 * V.upgradeMultiplierArcology, "capEx", {
					notes: [`将令你的市民不满`],
					handler: () => {
						V.FCTV.receiver = 1;
						V.FCTV.weekEnabled = V.week;
						FCTV.initChannels();

						repX(-1500, "capEx");
					},
				}),
			);
		} else {
			const text = [];

			text.push(`你安装了FCTV接收器，可以收看FCTV的全部节目。`);

			if (V.FCTV.receiver === 3) {
				text.push(`公民中较高的收视率让你更容易实现社会目标。`);
			} else if (V.FCTV.receiver === 2) {
				text.push(`在公民中相当不错的收视率，让你追求社会目标稍微容易一些。`);
			} else if (V.FCTV.receiver === 1) {
				text.push(`市民收视率偏低，限制了FCTV对你的社会目标所产生的影响。`);
			}

			App.UI.DOM.appendNewElement("div", div, text.join(' '));
		}

		if (V.PC.skill.engineering >= 100 || V.PC.career === "arcology owner") {
			const innerDiv = App.UI.DOM.appendNewElement("div", div, "由于你的 ，生态建筑升级费用更低");

			App.UI.DOM.appendNewElement("span", innerDiv, V.PC.career === "arcology owner" ? `在自由城市中的经历。` : `arcology engineering training.`, ["player", "skill"]);
		}

		return div;
	}

	/**
	 * Renders weather-related status and mitigation upgrades.
	 *
	 * @returns {HTMLDivElement}
	 */
	function weather() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("h2", div, "Weather");

		if (V.difficultySwitch === 1) {
			if (V.econWeatherDamage > 0) {
				div.append(
					`最近的恶劣天气损坏了当地的基础设施。这 `,
					App.UI.DOM.makeElement("span", `将当地经济分数降低${num(V.econWeatherDamage)}。`, ['warning'])
				);

				if (V.disasterResponse === 0) {
					div.append(
						`当地人会尽力自行修复损坏，但建立灾难响应单位将改善关键基础设施的恢复，这些设施对保持货物、人员和信息顺畅进出你的生态建筑至关重要。`,
						makePurchase(`创建一支灾难响应部队`, 50000 * V.upgradeMultiplierArcology, "capEx", {
							notes: [`increases upkeep`],
							handler: () => {
								V.disasterResponse++;
								V.PC.skill.engineering++;
							}
						}),
					);
				} else if (V.disasterResponse === 1) {
					div.append(
						` 你正派遣灾难应对小组修复关键基础设施。他们正在竭尽所能。`,
						makePurchase(`为反应部队购买专用全天候装备`, 100_000 * V.upgradeMultiplierArcology, "capEx", {
							notes: [`increases upkeep`],
							handler: () => {
								V.disasterResponse++;
								V.PC.skill.engineering++;
							}
						}),
					);
				} else {
					App.UI.DOM.appendNewElement("div", div, "你能干的灾害应对小队正在迅速修复天气造成的损坏。");
				}
			} else if (V.disasterResponse > 0) {
				App.UI.DOM.appendNewElement("div", div, "你的灾难应急小组目前闲置。本周不会产生任何维护费用。");
			}
		}

		if (V.weatherAwareness > 0) {
			if (V.antiWeatherFreeze === 0) {
				div.append(
					`极端天气会损害你的弧形城市的功能。加强你的乘客终端可以提高它们在恶劣天气下运行的范围。`,
					makePurchase(`加固客运航站楼`, 50000 * V.upgradeMultiplierArcology, "capEx", {
						notes: [`increases upkeep`],
						handler: () => {
							V.antiWeatherFreeze++;
							V.PC.skill.engineering++;
						}
					}),
				);
			} else if (V.antiWeatherFreeze === 1) {
				div.append("你已加强你的乘客终端，使其即使在恶劣天气下也能正常运行。你可以投资建设一种全天候的交通系统，无论天气如何都能保持运行。");
				div.append(
					makePurchase(`投资建设重装甲运输系统`, 100_000 * V.upgradeMultiplierArcology, "capEx", {
						notes: [`increases upkeep`],
						handler: () => {
							V.antiWeatherFreeze++;
							V.PC.skill.engineering++;
						}
					}),
				);
			} else if (V.antiWeatherFreeze === 2) {
				App.UI.DOM.appendNewElement("div", div, "你的生态建筑客运航站楼即使在最极端的天气下也能完全正常运作。");
			}
		} else {
			div.append(`目前，生态建筑外的天气完全可控。`);
		}

		return div;
	}

	/**
	 * Renders sexual service policy controls and rent management.
	 *
	 * @returns {HTMLDivElement}
	 */
	function sexualServices() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		const societyClasses = ["lower", "middle", "upper", "top"];

		App.UI.DOM.appendNewElement("h2", div, "Sexual Service Policies");
		App.UI.DOM.appendNewElement("div", div, "如有需要，你的助手可以帮助你操控你的生态建筑内的商业环境。");
		App.UI.DOM.appendNewElement("div", div, "按社会阶层划分的外部方提供的性服务明细。");

		for (const s of societyClasses) {
			const classType = s === "top" ? `millionaires` : `${s} class`;
			App.UI.DOM.appendNewElement("div", div, `${capFirstChar(classType)}: ${V.NPCMarketShare[s + "Class"]/10}%`);
		}
		App.UI.DOM.appendNewElement("div", div);

		for (const s of societyClasses) {
			App.UI.DOM.appendNewElement("div", div, societalView(s, "policies"));
		}

		div.append(rent());

		return div;

		/**
		 * Renders population composition and rent controls by class.
		 *
		 * @returns {HTMLDivElement}
		 */
		function rent() {
			const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

			const asPercentage = (v) => Math.trunc((v / (V.ACitizens + V.ASlaves)) * 1000) / 10;

			App.UI.DOM.appendNewElement("h2", div, "Population and Rent");
			App.UI.DOM.appendNewElement("div", div, `${arcologyName}是以下内容的所在地：`);

			for (const s of societyClasses) {
				App.UI.DOM.appendNewElement("div", div, societalView(s, "rent"));
			}

			App.UI.DOM.appendNewElement("div", div, `奴隶 | ${num(V.ASlaves)} | ${asPercentage(V.ASlaves)}%`);

			return div;
		}

		/**
		 * Builds class-specific policy or rent controls.
		 *
		 * @param {string} s
		 * @param {"policies"|"rent"} type
		 * @returns {DocumentFragment}
		 */
		function societalView(s, type) {
			const frag = new DocumentFragment();

			const classType = s === "top" ? "Millionaires" : `${capFirstChar(s)} Class`;
			const calRent = (v) => Math.trunc(V.rent[v] * (1 + (5 - V.baseDifficulty) / 20) / 0.25) / 100;
			const classStr = s + "Class";
			/**
			 * Creates an action link that updates class policy or rent values.
			 *
			 * @param {string} text
			 * @param {string} type
			 * @param {number} value
			 * @param {number} [value2=0]
			 * @param {number} [value3=0]
			 * @returns {HTMLElement}
			 */
			function link(text, type, value, value2 = 0, value3 = 0) {
				return App.UI.DOM.link(`${text}`, () => {
					if (type !== "rent") {
						V[type][classStr] = value;
						if (type === "sexSupplyBarriers") {
							repX(-1000, "subsidiesAndBarriers");
						}
					} else {
						V.rent[classStr] = V.rentDefaults[classStr] * value;
						if (s === "lower") {
							V.rentEffectL = value2;
						} else if (s === "middle") {
							V.rentEffectM = value2;
						} else if (s === "upper") {
							V.rentEffectU = value2;
						} else if (s === "top") {
							V.rentEffectT = value2;
						}
						V.whoreBudget[classStr] *= value3;
					}

					App.UI.reload();
				});
			}

			let choices = [];

			if (type === "policies") {
				if (V.sexSubsidies[classStr] === 0) {
					frag.append(`你可以为那些向${classType}提供性服务的人提供少量补贴。`);
					choices.push(link(`Minor Subsidy`, "sexSubsidies", 1));
				} else if (V.sexSubsidies[classStr] === 1) {
					frag.append(`你正在为向${classType}提供性服务的人提供少量补贴。`);
					choices.push(link(`Cancel Subsidy`, "sexSubsidies", 0));
					choices.push(link(`Moderate Subsidy`, "sexSubsidies", 2));
				} else if (V.sexSubsidies[classStr] === 2) {
					frag.append(`你正在为向${classType}提供性服务的人提供适度补贴。`);
					choices.push(link(`Minor Subsidy`, "sexSubsidies", 1));
					choices.push(link(`Substantial Subsidy`, "sexSubsidies", 3));
				} else if (V.sexSubsidies[classStr] === 3) {
					frag.append(`你正在为那些向${classType}提供性服务的人提供可观的补贴。`);
					choices.push(link(`Moderate Subsidy`, "sexSubsidies", 2));
					choices.push(link(`Gratuitous Subsidy`, "sexSubsidies", 4));
				} else {
					frag.append(`你正在为向${classType}提供性服务的人提供无偿补贴。`);
					choices.push(link(`Substantial Subsidy`, "sexSubsidies", 3));
				}

				App.UI.DOM.appendNewElement("span", frag, "维护费用取决于其他各方提供的数量。", ['note']);
				App.UI.DOM.appendNewElement("span", frag, App.UI.DOM.generateLinksStrip(choices));
				App.UI.DOM.appendNewElement("div", frag);

				choices = [];
				if (V.sexSupplyBarriers[classStr] === 0) {
					frag.append(
						`另外，如果你愿意花费${num(1000)}声望并支付固定维护费，行政上的“意外”也可能发生，费用为`,	// TODO: the actual effects of this aren't clear to the player
						App.UI.DOM.makeElement("span", ` ${cashFormat(1000)}. `, ['cash'])
					);
					choices.push(link(`Create Bureaucracy`, "sexSupplyBarriers", 1));
				} else if (V.sexSupplyBarriers[classStr] === 1) {
					frag.append(
						`你强加了一些不必要的官僚程序，让事情变得更麻烦了一些。
						If you are willing to spend ${num(1000)} 声誉，你可以更改此政策。
						进一步增加官僚机构将产生固定维护费用`,
						App.UI.DOM.makeElement("span", ` ${cashFormat(5000)}. `, ['cash'])
					);
					choices.push(link(`Abolish Bureaucracy`, "sexSupplyBarriers", 0));
					choices.push(link(`Increase Bureaucracy`, "sexSupplyBarriers", 2));
				} else if (V.sexSupplyBarriers[classStr] === 2) {
					frag.append(
						`你强制推行了相当庞大的官僚机构，使事情变得更困难了一些。
						If you are willing to spend ${num(1000)} 声誉，你可以更改此政策。
						进一步增加官僚机构将产生固定维护费用`,
						App.UI.DOM.makeElement("span", ` ${cashFormat(20000)}. `, ['cash'])
					);
					choices.push(link(`Reduce Bureaucracy`, "sexSupplyBarriers", 1));
					choices.push(link(`Increase Bureaucracy`, "sexSupplyBarriers", 3));
				} else if (V.sexSupplyBarriers[classStr] === 3) {
					frag.append(
						`你强制推行了令人窒息的官僚机构，使事情变得更困难了一些。
						If you are willing to spend ${num(1000)} 声誉，你可以更改此政策。
						进一步增加官僚机构将产生固定维护费用`,
						App.UI.DOM.makeElement("span", ` ${cashFormat(60000)}. `, ['cash'])
					);
					choices.push(link(`Reduce Bureaucracy`, "sexSupplyBarriers", 2));
					choices.push(link(`Increase Bureaucracy`, "sexSupplyBarriers", 4));
				} else {
					frag.append(
						`你强制推行了令人窒息的官僚机构，使事情变得更困难了一些。
						If you are willing to spend ${num(1000)} 声誉，你可以更改此政策。`
					);
					choices.push(link(`Reduce Bureaucracy`, "sexSupplyBarriers", 3));
				}
			} else if (type === "rent") {
				const asPercentage = (v) => Math.trunc((v / (V.ACitizens + V.ASlaves)) * 1000) / 10;

				frag.append(
					`${classType} | ${num(V[classStr])} | ${asPercentage(V[classStr])}% | Rent: `,
					App.UI.DOM.makeElement("span", `${cashFormat(calRent(classStr))} `, ['cash'])
				);

				if (V.rent[classStr] > V.rentDefaults[classStr] * 1.5) {
					frag.append(`Very High. `);
					choices.push(link(`Decrease`, "rent", 1.5, 0.94, 9 / 8));
				} else if (V.rent[classStr] > V.rentDefaults[classStr]) {
					frag.append(`High. `);
					choices.push(link(`Increase`, "rent", 2, 0.85, 8 / 9));
					choices.push(link(`Decrease`, "rent", 1, 1, 10 / 9));
				} else if (V.rent[classStr] > V.rentDefaults[classStr] * 0.5) {
					frag.append(`Average. `);
					choices.push(link(`Increase`, "rent", 1.5, 0.94, 9 / 10));
					choices.push(link(`Decrease`, "rent", 0.5, 1.04, 11 / 10));
				} else if (V.rent[classStr] > 0) {
					frag.append(`Low. `);
					choices.push(link(`Increase`, "rent", 1, 1, 10 / 11));
					choices.push(link(`Free Rent`, "rent", 0, 1.1, 12 / 11));
				} else {
					frag.append(`Free. `);
					choices.push(link(`Increase`, "rent", 0.5, 1.04, 11 / 12));
				}
			}

			if (type === "policies" && V.rep > 1000 || type === "rent") {
				App.UI.DOM.appendNewElement("span", frag, App.UI.DOM.generateLinksStrip(choices));
			} else {
				App.UI.DOM.appendNewElement("div", frag, `你的声望不够高。`);
			}

			return frag;
		}
	}

	/**
	 * Renders current language and language configuration entry point.
	 *
	 * @returns {HTMLDivElement}
	 */
	function language() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("h2", div, "Language");
		div.append(
			`这座生态建筑的通用语是 `,
			App.UI.DOM.makeElement("span", `${V.language}.`, ["strong"]),
			App.UI.DOM.makeElement("div", App.UI.DOM.link(`Language options`, () => {
				V.temp.customLanguage = V.language;
			}, [], "Change Language"), ['indent']),
		);

		return div;
	}

	/**
	 * Renders special arcology upgrades and assistant personality effects.
	 *
	 * @returns {HTMLDivElement}
	 */
	function upgrades() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("h2", div, "Special Arcology Upgrades");

		if (V.personalArms === 0 && V.mercenaries === 0 && V.assistant.personality <= 0) {
			div.append(`${arcologyName} has no special upgrades.`);
		} else {
			if (V.personalArms > 0) {
				const text = [];

				text.push(`你拥有一台原型动力外骨骼，它搭载了装甲和智能迫击炮系统，前臂上还安装了步枪。`);
				if (V.personalArms > 1) {
					text.push(`此外，必要时你的安保无人机可以重新配备小口径枪械。`);
				}

				App.UI.DOM.appendNewElement("div", div, text.join(' '));
			}

			if (V.mercenaries > 0) {
				const text = [];

				if (V.mercenaries.isBetween(1, 5)) {
					text.push(`一个 ${V.mercenaries === 1 ? `squad` : `full platoon`} of mercenaries is permanently quartered in ${arcologyName}.`);
				} else if (V.mercenaries >= 5) {
					text.push(`你已将一整连雇佣兵永久安置在 ${arcologyName} as your ${V.mercenariesTitle}.`);
				}

				text.push(`They are grim men and women${V.mercenaries < 5 ? `, heavily armed and armored` : ` 他们很欣赏这里的奢华生活，并刻苦训练以保持使用其原型装甲的娴熟技能`}.`);

				App.UI.DOM.appendNewElement("div", div, text.join(' '));
			}
		}

		if (V.assistant.personality > 0) {
			const text = [];

			const {hisA, heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

			text.push(`${capFirstChar(V.assistant.name)} 正在使用另一个人格设定，以撩人、性感的声音说话，并且说话的口吻仿佛顶层公寓的性玩具是 ${hisA} 身体。`);

			if (V.assistant.personality > 1) {
				text.push(`${heA} 还负责管理整个生态建筑中的所有智能穿孔饰品，并且正在使用 ${hisA} 为提升性服务效果所作的调适。`);
			}

			App.UI.DOM.appendNewElement("div", div, text.join(' '));
		}

		return div;
	}

	/**
	 * Renders cumulative activity records for the arcology.
	 *
	 * @returns {HTMLDivElement}
	 */
	function records() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("h2", div, "Records");

		const total = V.oralTotal + V.vaginalTotal + V.analTotal;
		const text = [];

		if (total > 0) {
			text.push(`Your slaves have participated in approximately ${num(total)} sexual encounters: ${num(V.oralTotal)} primarily oral, ${num(V.vaginalTotal)} vanilla, ${num(V.mammaryTotal)} mammary, ${num(V.analTotal)} anal, and ${num(V.penetrativeTotal)} 由奴隶插入另一人。`);
		} else {
			text.push(`你的奴隶尚未有过任何性接触。`);
		}

		if (V.milkTotal > 0 || V.birthsTotal > 0 || (V.cumTotal > 0 && V.seeDicks !== 0)) {
			text.push(`They have produced about ${num(V.milkTotal)} liters of marketable milk, ${V.seeDicks !== 0 ? `about ${num(V.cumTotal)} deciliters of marketable cum,` : ``} and have given birth ${num(V.birthsTotal)} times.`);
		}

		if (V.abortionsTotal > 0 && V.miscarriagesTotal > 0) {
			text.push(`They have had a total of ${num(V.abortionsTotal)} abortions and ${num(V.miscarriagesTotal)} miscarriages.`);
		} else if (V.abortionsTotal > 0) {
			text.push(`They have had a total of ${num(V.abortionsTotal)} abortions.`);
		} else if (V.miscarriagesTotal > 0) {
			text.push(`They have had a total of ${num(V.miscarriagesTotal)} miscarriages.`);
		}
		if (V.fuckdollsSold > 0) {
			text.push(`${V.fuckdollsSold} 精神崩溃的街机奴隶已被改造成性爱玩偶。`);
		}

		App.UI.DOM.appendNewElement("div", div, text.join(' '));

		if (V.pitFightsTotal > 0 && V.pitKillsTotal > 0) {
			App.UI.DOM.appendNewElement("div", div, `${arcologyName} has hosted ${numberWithPluralOne(V.pitFightsTotal, "pit fight")}, and ${numberWithPluralOne(V.pitKillsTotal, "slave")} slaves ${V.pitKillsTotal === 1 ? `has` : `have`} died in your pit.`);
		} else if (V.pitFightsTotal > 0) {
			App.UI.DOM.appendNewElement("div", div, `${arcologyName} has hosted ${numberWithPluralOne(V.pitFightsTotal, "pit fight")}.`);
		}

		return div;
	}

	/**
	 * Renders food market setup and management controls.
	 *
	 * @returns {HTMLDivElement}
	 */
	function foodMarket() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		if (V.mods.food.enabled && V.mods.food.market) {
			App.UI.DOM.appendNewElement("h2", div, "Food Management");
			div.append(App.UI.foodMarket.main());
		} else if (V.eventResults.foodCrisis && !V.mods.food.rations) {
			const price = V.PC.skill.trading >= 50 && ["capitalist", "entrepreneur", "business kid"].includes(V.PC.career) || V.PC.skill.trading >= 100 ? 112_500 : 150_000;

			div.append(
				`如果你愿意，可以再次为你的居民设立食品市场。`,
				makePurchase(`Set it up`, price, "capEx", {
					handler: () => {
						V.mods.food.market = true;
						repX(6500, "food");
						App.UI.reload();
					}
				}),
			);
		}

		return div;
	}

	/**
	 * Renders security infrastructure setup and status.
	 *
	 * @returns {HTMLDivElement}
	 */
	function security() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("h2", div, "Security");

		const cost = 5000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier;

		if (V.SecExp.buildings.propHub) {
			const innerDiv = document.createElement("div");

			innerDiv.append(`这 `, App.UI.DOM.passageLink(`Propaganda Hub`, "propagandaHub"), ` 已准备好听从你的命令操纵现实。`);

			div.append(innerDiv);
		} else {
			App.UI.DOM.appendNewElement("div", div, `专门用于管理权威的建筑。`, ["detail"]);
			div.append(makePurchase(`Set up the propaganda hub`, cost, "capEx", {
				notes: [`increases upkeep`],
				handler: App.Mods.SecExp.propHub.init,
			}));
		}

		if (V.SecExp.buildings.secHub) {
			const innerDiv = document.createElement("div");

			innerDiv.append(`这 `, App.UI.DOM.passageLink(`security HQ`, "securityHQ"), ` 一直致力于保护你的生态建筑。`);

			div.append(innerDiv);
		} else {
			App.UI.DOM.appendNewElement("div", div, `专精于治安与犯罪管理的建筑。`, ["detail"]);
			div.append(makePurchase(`Set up the security headquarters`, cost, "capEx", {
				notes: [`increases upkeep`],
				handler: App.Mods.SecExp.secHub.init,
			}));
		}

		if (V.SecExp.buildings.barracks) {
			const innerDiv = document.createElement("div");

			innerDiv.append(`这 `, App.UI.DOM.passageLink(`barracks`, "secBarracks"), ` patiently await your orders.`);

			div.append(innerDiv);
		} else {
			App.UI.DOM.appendNewElement("div", div, `专精于武装部队管理的建筑。`, ["detail"]);
			div.append(makePurchase(`Set up the barracks`, cost, "capEx", {
				notes: [`increases upkeep`],
				handler: App.Mods.SecExp.barracks.init,
			}));
		}

		if (V.SecExp.buildings.riotCenter && V.SecExp.settings.rebellion.enabled === 1) {
			const innerDiv = document.createElement("div");

			innerDiv.append(`这 `, App.UI.DOM.passageLink(`Riot Control Center`, "riotControlCenter"), ` stands ready for action.`);

			div.append(innerDiv);
		} else if (V.SecExp.settings.rebellion.enabled === 1) {
			App.UI.DOM.appendNewElement("div", div, `专精于叛乱管理与镇压的建筑。`, ["detail"]);
			div.append(makePurchase(`Set up the control center`, cost, "capEx", {
				notes: [`increases upkeep`],
				handler: App.Mods.SecExp.riotCenter.init,
			}));
		}

		return div;
	}

	/**
	 * Renders military force summary and campaign records.
	 *
	 * @returns {HTMLDivElement}
	 */
	function military() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		const victories = (x) => V.SecExp[x].victories;
		const losses = (x) => V.SecExp[x].losses;
		const count = (x) => victories(x) + losses(x);
		const SF = V.SF.Toggle && V.SF.Active >= 1 ? V.SF.ArmySize : 0;
		const unitsLost = Array.from(App.Mods.SecExp.unit.list().keys()).slice(1).reduce((acc, cur) => acc + V.SecExp.units[cur].dead, 0);

		App.UI.DOM.appendNewElement("h2", div, "Military");

		const text = [];

		text.push(`Your army counts ${num(App.Mods.SecExp.unit.squads("human").reduce((acc, s) => acc + s.troops, 0) + SF)} total soldiers${(V.SF.Toggle && V.SF.Active >= 1) ? `，其中 ${num(V.SF.ArmySize)} 隶属于特种部队指挥链，其余由你直接控制` : ``}.`);

		if (V.SecExp.settings.battle.enabled === 1 && count('battles') > 0) {
			text.push(`Your troops were involved in ${num(count('battles'))} battles, of which ${num(V.SecExp.battles.major)} were major engagements. You won`);

			if (count('battles') === victories('battles')) {
				text.push(`all of them.`);
			} else if (count('battles') === losses('battles')) {
				text.push(`none of them.`);
			} else {
				text.push(`${num(victories('battles'))} 其中，而敌人在另一场中占了上风 ${num(losses('battles'))}.`);
			}

			text.push(`You lost a total of ${num(unitsLost)} men, while scoring a total of ${num(V.SecExp.core.totalKills)} kills.`);
		}

		if (V.SecExp.settings.rebellion.enabled === 1 && count('rebellions') > 0) {
			text.push(`Your arcology was involved in ${numberWithPluralOne(count('rebellions'), "rebellion")}${count('rebellions') > 1
				? `。你赢得了其中${num(victories('rebellions'))}场，而叛军在${num(losses('rebellions'))}击败了你的部队`
				: `, which you ${victories('rebellions') === 1 ? `won` : `lost`}`
			}.`);
		}

		App.UI.DOM.appendNewElement("div", div, text.join(' '));

		return div;
	}

	/**
	 * Renders optional arcology event actions.
	 *
	 * @returns {HTMLDivElement}
	 */
	function events() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.passageLink(`Host Dinner Party`, "Dinner Party Preparations"), ['indent']);

		return div;
	}
};
