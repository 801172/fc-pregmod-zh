
/**
 * UI for performing surgery. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {function():void} refresh
 * @param {boolean} [cheat=false]
 * @returns {HTMLElement}
 */
App.UI.surgeryPassageStructural = function(slave, refresh, cheat = false) {
	const container = document.createElement("span");
	container.append(content());
	return container;

	/** @returns {DocumentFragment} */
	function content() {
		const frag = new DocumentFragment();
		const {
			His, He,
			he, him
		} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

		frag.append(shoulders(), hips());
		if (hasAnyNaturalLegs(slave)) {
			frag.append(limbLength(), tendons());
		} else if (hasAnyNaturalArms(slave)) {
			frag.append(limbLength());
		}
		App.UI.DOM.appendNewElement("h3", frag, `Amputation`);
		if (slave.indenture < 0) {
			frag.append(amputate());
		} else {
			App.UI.DOM.appendNewElement("div", frag, `${His} 的契约禁止毁容性手术。`);
		}
		App.UI.DOM.appendNewElement("h3", frag, `Prosthetics`);
		frag.append(prostheticInterface(), tail(), back(), App.Medicine.OrganFarm.fullMenu(slave, refresh, cheat));

		return frag;

		/** @returns {DocumentFragment} */
		function shoulders() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];

			if (slave.shoulders < -1) {
				r.push(`${He} 的肩膀很窄。`);
			} else if (slave.shoulders < 0) {
				r.push(`${He} 肩膀狭窄。`);
			} else if (slave.shoulders < 1) {
				r.push(`${He} 的肩膀宽度适中。`);
			} else if (slave.shoulders < 2) {
				r.push(`${He} 的肩膀宽阔。`);
			} else if (slave.shoulders === 2) {
				r.push(`${He} 的肩膀很宽。`);
			}
			if (slave.shouldersImplant === 0) {
				r.push(`${He}有自然的肩部结构。`);
			} else if (slave.shouldersImplant > 3) {
				r.push(`${His}的肩膀已被完全重塑，变得极其宽阔。`);
			} else if (slave.shouldersImplant > 2) {
				r.push(`${His} 的肩膀经过了大幅改造，使其更宽。`);
			} else if (slave.shouldersImplant > 1) {
				r.push(`${His} 的肩膀经过了多次改造，使其更宽。`);
			} else if (slave.shouldersImplant > 0) {
				r.push(`${His}的肩膀经过了改造以使其变宽。`);
			} else if (slave.shouldersImplant < -3) {
				r.push(`${His}的肩膀已被完全重塑，变得极其狭窄。`);
			} else if (slave.shouldersImplant < -2) {
				r.push(`${His} 的肩膀经过了大幅改造，使其更窄。`);
			} else if (slave.shouldersImplant < -1) {
				r.push(`${His} 的肩膀经过了多次改造，使其更窄。`);
			} else if (slave.shouldersImplant < 0) {
				r.push(`${His}的肩膀经过了改造以使其变窄。`);
			}
			if (slave.indentureRestrictions > 0) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else {
				if (slave.shouldersImplant === 0 || V.surgeryUpgrade === 1) {
					if (slave.shoulders < 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.BroadenShoulders(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.shoulders > -2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.NarrowShoulders(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		/** @returns {DocumentFragment} */
		function hips() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.hips < -1) {
				r.push(`${He} 的臀部很窄。`);
			} else if (slave.hips < 0) {
				r.push(`${He} 臀部狭窄。`);
			} else if (slave.hips < 1) {
				r.push(`${He} 的臀部大小适中。`);
			} else if (slave.hips < 2) {
				r.push(`${He} 的臀部宽大。`);
			} else if (slave.hips < 3) {
				r.push(`${He} 的臀部很宽。`);
			} else if (slave.hips === 3) {
				r.push(`${He} 的胯部宽得能卡住门框。`);
			}
			if (slave.hipsImplant === 0) {
				r.push(`它们未被改造。`);
			} else if (slave.hipsImplant > 3) {
				r.push(`${His}的骨盆已被完全重塑，变得极其宽阔。`);
			} else if (slave.hipsImplant > 2) {
				r.push(`${His} 骨盆已被大幅加宽。`);
			} else if (slave.hipsImplant > 1) {
				r.push(`${His}骨盆已被反复拓宽。`);
			} else if (slave.hipsImplant > 0) {
				r.push(`${His}的骨盆被撑宽了。`);
			} else if (slave.hipsImplant < -3) {
				r.push(`${His}的骨盆已被完全重塑，变得极其狭窄。`);
			} else if (slave.hipsImplant < -2) {
				r.push(`${His}的骨盆明显变窄了。`);
			} else if (slave.hipsImplant < -1) {
				r.push(`${His}骨盆已被反复收窄。`);
			} else if (slave.hipsImplant < 0) {
				r.push(`${His}的骨盆变窄了。`);
			}
			if (slave.indentureRestrictions > 0) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else {
				if (slave.hipsImplant === 0 || V.surgeryUpgrade === 1) {
					if (slave.hips < 2 || (slave.hips < 3 && V.surgeryUpgrade === 1)) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.BroadenPelvis(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.hips > -2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.NarrowPelvis(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}

			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		/** @returns {DocumentFragment} */
		function limbLength() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];

			if (slave.heightImplant === 0) {
				r.push(`${He} 的股骨和肱骨正常。`);
			} else if (slave.heightImplant > 0) {
				r.push(`${His}的股骨、肱骨和其他主要骨骼已被 `);
				if (slave.heightImplant >= 1) {
					r.push(`considerably `);
				}
				r.push(`lengthened.`);
			} else if (slave.heightImplant < 0) {
				r.push(`${His}的股骨、肱骨和其他主要骨骼已被 `);
				if (slave.heightImplant <= -1) {
					r.push(`considerably `);
				}
				r.push(`shortened.`);
			}
			if (slave.indentureRestrictions < 1) {
				if (slave.heightImplant === 0) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.IncreaseHeight(slave),
						refresh, cheat, facilityControlledAspects
					));
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.DecreaseHeight(slave),
						refresh, cheat, facilityControlledAspects
					));
				} else if (slave.heightImplant >= 1) {
					if (slave.height < (Height.mean(slave) + 15) && V.surgeryUpgrade === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.IncreaseHeight(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.heightImplant === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DecreaseHeight(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else if (V.surgeryUpgrade === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DecreaseHeight(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				} else if (slave.heightImplant <= -1) {
					if (slave.height >= (Height.mean(slave) - 15) && V.surgeryUpgrade === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DecreaseHeight(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.heightImplant === -1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.IncreaseHeight(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else if (V.surgeryUpgrade === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.IncreaseHeight(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}

			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		/** @returns {DocumentFragment} */
		function tendons() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.heels === 0 && hasAnyNaturalLegs(slave)) {
				r.push(`${He} 小腿结实健康。`);
			} else if (slave.heels === 1 && hasAnyNaturalLegs(slave)) {
				r.push(`${His}的小腿已被改造，以至于${he}只能穿非常高的高跟鞋行走。`);
			}
			if (slave.heels === 0 && hasAnyNaturalLegs(slave) && V.seeExtreme === 1) {
				if (slave.indentureRestrictions < 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ShortenTendons(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			if (slave.heels === 1) {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.ReplaceTendons(slave),
					refresh, cheat, facilityControlledAspects
				));
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		/** @returns {DocumentFragment} */
		function amputate() {
			const el = new DocumentFragment();
			const r = [];
			r.push(App.Desc.limbs(slave));
			if (isAmputee(slave)) {
				if (slave.PLimb === 1) {
					r.push(`${He} 已植入基础型 PLimb 接口。`);
				} else if (slave.PLimb === 2) {
					r.push(`${He} 已植入高级 PLimb 接口。`);
				} else if (slave.PLimb === 3) {
					r.push(`${He} 已植入四足假体接口。`);
				}
			}
			App.Events.addNode(el, r, "div");

			if (V.seeExtreme === 1 && slave.indentureRestrictions < 1 && hasAnyNaturalLimbs(slave)) {
				el.append(amputateSelector());
			}
			return el;
		}

		/**
		 * @returns {HTMLDivElement}
		 */
		function amputateSelector() {
			const outerDiv = document.createElement("div");
			outerDiv.classList.add("choices");
			const linkContainer = document.createElement("div");

			const allLimbs = makeCheckbox("all-limbs");
			/**
			 * @type {Array<HTMLInputElement>}
			 */
			const limbs = [];
			if (getLeftArmID(slave) === 1) {
				limbs.push(makeCheckbox("left-arm"));
			}
			if (getRightArmID(slave) === 1) {
				limbs.push(makeCheckbox("right-arm"));
			}
			if (getLeftLegID(slave) === 1) {
				limbs.push(makeCheckbox("left-leg"));
			}
			if (getRightLegID(slave) === 1) {
				limbs.push(makeCheckbox("right-leg"));
			}

			allLimbs.onchange = () => {
				const checked = allLimbs.checked;
				limbs.forEach(l => l.checked = checked);
				App.UI.DOM.replace(linkContainer, link(limbs.length));
			};

			const checkAllBox = function() {
				let checkedCount = 0;
				limbs.forEach(l => {
					if (l.checked) {
						checkedCount++;
					}
				});

				if (checkedCount === 0) {
					allLimbs.checked = false;
					allLimbs.indeterminate = false;
				} else if (checkedCount === limbs.length) {
					allLimbs.checked = true;
					allLimbs.indeterminate = false;
				} else {
					allLimbs.checked = false;
					allLimbs.indeterminate = true;
				}
				App.UI.DOM.replace(linkContainer, link(checkedCount));
			};

			limbs.forEach(l => l.onchange = checkAllBox);

			/**
			 * @type {Map<string, string>}
			 */
			const idToName = new Map([
				["left-arm", "Left arm"],
				["right-arm", "Right arm"],
				["left-leg", "Left leg"],
				["right-leg", "Right leg"]
			]);

			appendCheckBox(outerDiv, allLimbs, "All limbs");
			const div = document.createElement("div");
			div.classList.add("choices");
			limbs.forEach(l => appendCheckBox(div, l, idToName.get(l.id)));
			outerDiv.append(div);

			linkContainer.append(link(0));
			outerDiv.append(linkContainer);

			/**
			 * @param {number} checkedCount
			 * @returns {HTMLAnchorElement|HTMLSpanElement}
			 */
			function link(checkedCount) {
				const newLimbs = {
					"left-arm": false,
					"right-arm": false,
					"left-leg": false,
					"right-leg": false,
				};
				limbs.forEach(l => {
					newLimbs[l.id] = l.checked;
				});
				return App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.Amputate(slave,
						newLimbs["left-arm"], newLimbs["right-arm"], newLimbs["left-leg"], newLimbs["right-leg"]),
					refresh, cheat, facilityControlledAspects
				);
			}

			/**
			 * @param {string} id must be unique
			 * @returns {HTMLInputElement}
			 */
			function makeCheckbox(id) {
				const checkbox = document.createElement("input");
				checkbox.id = id;
				checkbox.setAttribute("type", "checkbox");
				checkbox.checked = false;
				return checkbox;
			}

			/**
			 * @param {HTMLElement} container
			 * @param {HTMLInputElement} box
			 * @param {string} name
			 */
			function appendCheckBox(container, box, name) {
				const label = document.createElement("label");
				label.append(box, " ", name);
				App.UI.DOM.appendNewElement("div", container, label);
			}

			return outerDiv;
		}

		/** @returns {DocumentFragment} */
		function prostheticInterface() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (!hasAllNaturalLimbs(slave)) {
				if (slave.PLimb === 0 && isProstheticAvailable(slave, "interfaceP1")) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.BasicPLimbInterface(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.PLimb !== 2 && isProstheticAvailable(slave, "interfaceP2")) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.AdvancedPLimbInterface(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.PLimb !== 3 && isProstheticAvailable(slave, "interfaceP3")) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.QuadrupedalPLimbInterface(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		/** @returns {DocumentFragment} */
		function tail() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.PTail === 1) {
				r.push(`${He}有一个可连接尾巴的神经接口。`);
			} else if (isProstheticAvailable(slave, "interfaceTail")) {
				r.push(`${He}缺少可连接尾巴的神经接口。`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.TailInterface(slave),
					refresh, cheat, facilityControlledAspects
				));
			} else {
				r.push(`${He}缺少可安装尾巴的神经接口，而你也没有为${him}准备好任何尾巴。`);
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		/** @returns {DocumentFragment} */
		function back() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.PBack === 1) {
				r.push(`${He} 有一个神经背部接口，可以连接背侧附肢。`);
			} else if (isProstheticAvailable(slave, "interfaceBack")) {
				r.push(`${He}缺少可安装背部附肢的神经背接口。`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.BackInterface(slave),
					refresh, cheat, facilityControlledAspects
				));
			} else {
				r.push(`${He}缺少可连接背部附肢的神经背接口，而你也没有为${him}准备好任何可用附肢。`);
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}
	}
};
