App.UI.inspectTankSettings = function(isFetus, isPCMother = false) {
	let incubator = App.Entity.facilities.incubator;
	let tankSetting;
	let child;
	let fetus;

	if (!isFetus) {
		child = getTankSlave(V.temp.AS);
		tankSetting = child.incubatorSettings;
	} else {
		if (isPCMother) {
			fetus = V.PC.womb[V.temp.activeFetus];
		} else {
			fetus = getSlave(V.temp.AS).womb[V.temp.activeFetus];
		}
		if ("tankSetting" in fetus === false) {
			fetus.tankSetting = fetus.genetics.gender === "XX" ? {...V.incubator.femaleSetting} : {...V.incubator.maleSetting};
		}
		tankSetting = fetus.tankSetting;
	}
	const {
		He,
		he, him, his
	} = (isFetus ? getPronouns(fetus.age >= 2 ? (fetus.genetics.gender === "XX" ? {pronoun: 0} : {pronoun: 1}) : {pronoun: 3}) : getPronouns(child));

	const container = App.UI.DOM.makeElement('span', content());

	return container;

	/**
	 * @returns {DocumentFragment}
	 */
	function content() {
		const node = new DocumentFragment();
		let section;
		let linkArray;

		App.UI.DOM.appendNewElement("h2", node, "Tank settings:");

		/* Age */
		if (isFetus) {
			let target = Math.round(tankSetting.targetAge);		// This is fine because it will only be displayed when growTime has not been depleted
			let r = [];
			r.push("释放的目标年龄：");
			r.push(
				App.UI.DOM.makeTextBox(
					target,
					(v) => {
						target = v || V.minimumSlaveAge;
						target = Math.clamp(target, V.minimumSlaveAge, V.retirementAge);
						tankSetting.targetAge = target;
						jQuery(container).empty().append(content());
					},
					true
				)
			);

			linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					`Minimum Legal Age`,
					() => {
						target = V.minimumSlaveAge;
						tankSetting.targetAge = target;
						jQuery(container).empty().append(content());
					}
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					`Average Age of Fertility`,
					() => {
						target = V.fertilityAge;
						tankSetting.targetAge = target;
						jQuery(container).empty().append(content());
					}
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					`Average Age of Potency`,
					() => {
						target = V.potencyAge;
						tankSetting.targetAge = target;
						jQuery(container).empty().append(content());
					}
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					`Legal Adulthood`,
					() => {
						target = 18;
						tankSetting.targetAge = target;
						jQuery(container).empty().append(content());
					}
				)
			);
			r.push(App.UI.DOM.generateLinksStrip(linkArray));

			App.Events.addNode(node, r, "p");
		} else {
			section = App.UI.DOM.makeElement("p");
			if (isFetus) {
				section.append(`释放目标年龄：${tankSetting.targetAge}`);
			} else {
				section.append(`释放目标年龄：${child.physicalAge}`);		// This is already set, apparently
			}
			section.append(App.UI.DOM.makeElement("div", `使用中的储罐无法更改`));
			node.append(section);
		}

		/* Weight */
		section = App.UI.DOM.makeElement("p");
		if (incubator.upgrade('weight') === 1) {
			linkArray = [];

			if (tankSetting.weight === 1) {
				section.append(`Weight ${isFetus ? `will not be` : `is not being`} properly managed; 体重过度增加的可能性很大。`);
			} else {
				linkArray.push(makeLink(`Estimate only`, () => { tankSetting.weight = 1; }));
			}

			if (tankSetting.weight === 2) {
				section.append(`Weight ${isFetus ? `will be` : `is`} being carefully managed; ${he} 将以健康的体重获释。`);
			} else {
				linkArray.push(makeLink(`Activate`, () => { tankSetting.weight = 2; }));
			}

			if (tankSetting.weight === 0) {
				section.append(`体重管理系统 ${isFetus ? `will be` : `are`} offline; ${he} will likely be malnourished.`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { tankSetting.weight = 0; }));
			}

			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
		} else {
			section.append(`目前没有任何系统来控制成长中儿童的体重；由于快速生长，${he}很可能会变得消瘦。`);
		}
		node.append(section);


		/* Muscles */
		section = App.UI.DOM.makeElement("p");
		if (incubator.upgrade('muscles') === 1) {
			linkArray = [];

			if (tankSetting.muscles === 2) {
				section.append(`Strength levels ${isFetus ? `will be` : `are`} purposefully set higher than recommended; 可能会过度增肌。`);
			} else {
				linkArray.push(makeLink(`Overload`, () => { tankSetting.muscles = 2; }));
			}

			if (tankSetting.muscles === 1) {
				section.append(`Musculature ${isFetus ? `will be` : `is`} being carefully managed; ${he} 获释时力量接近正常。`);
			} else {
				linkArray.push(makeLink(`Activate`, () => { tankSetting.muscles = 1; }));
			}

			if (tankSetting.muscles === 0) {
				section.append(`力量管理系统 ${isFetus ? `will be` : `are`} offline; ${he} 获释时很可能极度虚弱。`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { tankSetting.muscles = 0; }));
			}

			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
		} else {
			section.append(`目前没有任何系统来调控成长中孩子的肌肉发育；${he} 很可能因快速生长而变得虚弱无力。`);
		}
		node.append(section);


		/* Height */
		section = App.UI.DOM.makeElement("p");
		if (incubator.upgrade('growthStims') === 1) {
			linkArray = [];

			if (tankSetting.growthStims === 2) {
				section.append(`${He}将被注射高于推荐剂量的兴奋剂；很可能超过预期的最终身高。`);
			} else {
				linkArray.push(makeLink(`Overload`, () => { tankSetting.growthStims = 2; }));
			}

			if (tankSetting.growthStims === 1) {
				section.append(`${He}将被注射推荐剂量的刺激剂；${he}将长到${his}的预期完整身高。`);
			} else {
				linkArray.push(makeLink(`Limit`, () => { tankSetting.growthStims = 1; }));
			}

			if (tankSetting.growthStims === 0) {
				section.append(`生长刺激注射系统 ${isFetus ? `will be` : `are`} offline; ${he} will develop normally. `);
			} else {
				linkArray.push(makeLink(`Disable`, () => { tankSetting.growthStims = 0; }));
			}
			section.append(App.UI.DOM.generateLinksStrip(linkArray));
		} else {
			section.append(`目前没有用于控制成长中儿童身高的系统。`);
		}
		node.append(section);


		/* Reproduction */
		section = App.UI.DOM.makeElement("p");
		if (incubator.upgrade('reproduction') === 1) {
			linkArray = [];

			if (tankSetting.reproduction === 2) {
				section.append(`Hormone levels ${isFetus ? `will be` : `are`} purposefully set higher than recommended; 生殖系统可能过度活跃。`);
			} else {
				linkArray.push(makeLink(`Overload`, () => { tankSetting.reproduction = 2; }));
			}

			if (tankSetting.reproduction === 1) {
				section.append(`Hormone levels ${isFetus ? `will be` : `are`} being carefully managed; ${he} 将被释放，其生殖器官功能完好。`);
			} else {
				linkArray.push(makeLink(`Limit`, () => { tankSetting.reproduction = 1; }));
			}

			if (tankSetting.reproduction === 0) {
				section.append(`繁殖管理系统 ${isFetus ? `will be` : `are`} offline; ${he} will undergo normal puberty.`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { tankSetting.reproduction = 0; }));
			}
			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
		} else {
			section.append(`目前没有任何制度来控制成长中儿童的生育能力。`);
		}
		node.append(section);


		/* Pregnancy Adaptation */
		if (incubator.upgrade('reproduction') === 1 && incubator.upgrade('pregAdaptation') === 1) {
			section = App.UI.DOM.makeElement("div");
			linkArray = [];

			if (tankSetting.pregAdaptation === 1) {
				section.append(`妊娠适应系统已上线。`);
			} else {
				linkArray.push(makeLink(`Enable`, () => { tankSetting.pregAdaptation = 1; }));
			}

			if (tankSetting.pregAdaptation === 0) {
				section.append(`妊娠适应系统已离线。`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { tankSetting.pregAdaptation = 0; }));
			}

			if (isFetus) {
				section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
			}
			node.append(section);
		}

		section = App.UI.DOM.makeElement("div");
		if (incubator.upgrade('reproduction') === 1 && incubator.upgrade('pregAdaptation') === 1 && tankSetting.pregAdaptation === 1) {
			linkArray = [];

			if (tankSetting.pregAdaptationPower === 0) {
				section.append(`妊娠适应已按标准程序设定。正常妊娠对${him}应该是安全的。`);
			} else {
				linkArray.push(makeLink(`Standard`, () => { tankSetting.pregAdaptationPower = 0; }));
			}

			if (tankSetting.pregAdaptationPower === 1) {
				section.append(`妊娠适应程序已设定为高级程序。对于${him}的三胞胎妊娠应该是安全的。`);
			} else {
				linkArray.push(makeLink(`Advanced`, () => { tankSetting.pregAdaptationPower = 1; }));
			}

			if (tankSetting.pregAdaptationPower === 2) {
				section.append(`妊娠适应程序已设置为高强度操作。${him}最多可承受八胞胎妊娠。警告！可能会对健康和精神状态产生副作用。`);
			} else {
				linkArray.push(makeLink(`Intensive`, () => { tankSetting.pregAdaptationPower = 2; }));
			}

			if (tankSetting.pregAdaptationPower === 3) {
				section.append(`妊娠适应已被编程至极端程序。通常无法维持的妊娠对${him}来说可能成为可能。实际能力会因遗传和其他个体状况而异。警告！可能对健康和精神状况产生极端副作用！ `);
			} else {
				linkArray.push(makeLink(`Extreme`, () => { tankSetting.pregAdaptationPower = 3; }));
			}

			if (isFetus) {
				section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
			}
		}

		if (incubator.upgrade('reproduction') === 1 && incubator.upgrade('pregAdaptation') === 1 && !isFetus) {
			section.append(App.UI.DOM.makeElement("div", `由于该程序高度复杂且风险很大，这些设置无法对使用中的培养罐进行更改。`));
		}
		node.append(section);

		/* Imprinting */
		section = App.UI.DOM.makeElement("p");
		linkArray = [];
		if (tankSetting.imprint === "terror") {
			section.append(`印刻系统 ${isFetus ? `will be` : `is`} 专注于让 ${him} 对你忠诚却畏惧。`);
			if (isFetus) {
				if (V.bodyswapAnnounced === 1) {
					section.append(
						choice(
							`将系统切换为专注于身体交换的准备`,
							() => {
								tankSetting.imprint = "husk";
								jQuery(container).empty().append(content());
							}
						)
					);
				}
				section.append(
					choice(
						`将系统切换为专注于依恋`,
						() => {
							tankSetting.imprint = "trust";
							jQuery(container).empty().append(content());
						}
					)
				);
			} else {
				section.append(App.UI.DOM.makeElement("div", `在${he}开始生长后，你无法更改此设置。`));
			}
		} else if (tankSetting.imprint === "trust") {
			section.append(`印刻系统 ${isFetus ? `will be` : `is`} 专注于让 ${him} 对你忠诚且信任。`);
			if (isFetus) {
				if (V.bodyswapAnnounced === 1) {
					section.append(
						choice(
							`将系统切换为专注于身体交换的准备`,
							() => {
								tankSetting.imprint = "husk";
								jQuery(container).empty().append(content());
							}
						)
					);
				}
				section.append(
					choice(
						`将系统切换为专注于依赖`,
						() => {
							tankSetting.imprint = "terror";
							jQuery(container).empty().append(content());
						}
					)
				);
			} else {
				section.append(App.UI.DOM.makeElement("div", `在${he}开始生长之后，你就无法更改此设置了。`));
			}
		} else {
			section.append(`印刻系统 ${isFetus ? `will be` : `is`} 专注于培育一个完整的植物人，准备好作为身体交换的宿主。`);
			if (isFetus) {
				section.append(
					choice(
						`将系统切换为专注于依赖`,
						() => {
							tankSetting.imprint = "terror";
							jQuery(container).empty().append(content());
						}
					)
				);
				section.append(
					choice(
						`将系统切换为专注于依恋`,
						() => {
							tankSetting.imprint = "trust";
							jQuery(container).empty().append(content());
						}
					)
				);
			} else {
				section.append(App.UI.DOM.makeElement("div", `在${he}开始生长之后，你就无法更改此设置了。`));
			}
		}
		node.append(section);

		return node;
	}

	/**
	 *
	 * @param {string} title
	 * @param {function():void} func
	 * @param {string} [passage=""]
	 * @param {string} [note=""]
	 * @returns {HTMLElement}
	 */
	function choice(title, func, passage = "", note = "") {
		const div = document.createElement("div");
		div.classList.add("choices");
		div.append(
			App.UI.DOM.link(
				title,
				func,
				[],
				passage,
				note
			)
		);
		return div;
	}

	/**
	 *
	 * @param {string} title
	 * @param {function():void} func
	 */
	function makeLink(title, func) {
		return App.UI.DOM.link(
			title,
			() => {
				func();
				jQuery(container).empty().append(content());
			}
		);
	}
};
