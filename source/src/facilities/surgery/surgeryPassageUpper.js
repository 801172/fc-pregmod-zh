// cSpell:ignore ACUP

/**
 * UI for performing surgery. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {()=>void} refresh
 * @param {boolean} [cheat=false]
 * @returns {HTMLElement}
 */
App.UI.surgeryPassageUpper = function(slave, refresh, cheat = false) {
	const container = document.createElement("span");
	container.append(content());
	return container;

	function content() {
		const frag = new DocumentFragment();
		const {
			His, He,
			his, he
		} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);
		/** @type {HTMLAnchorElement[]} */

		App.UI.DOM.appendNewElement("h3", frag, `Chest:`);
		frag.append(
			boobDesc(),
			boobImplants(),
			nipples(),
			areolae(),
			lactation()
		);

		App.UI.DOM.appendNewElement("h3", frag, `Midriff:`);

		frag.append(
			fat(),
			moreFat(),
			belly(),
			wombImplant(),
			bellySag()
		);

		return frag;

		function boobDesc() {
			const el = new DocumentFragment();
			const r = [];
			r.push(`${His}`);
			if (slave.boobs < 300) {
				r.push(`${either("androgynous", "flat")} chest is barely there.`);
			} else if (slave.boobs < 400) {
				r.push(`${either("pointy", "tiny")}, ${slave.boobs}cc chest only fill A-cups.`);
			} else if (slave.boobs < 8500) {
				if (V.showBoobCCs === 1) {
					r.push(App.Desc.boobBits.format("%ADJ %NOUN，%VOLUME CCs，会填满 %ACUP。", slave.boobs));
				} else {
					r.push(App.Desc.boobBits.format("%ADJ %NOUN，会填满 %ACUP。", slave.boobs));
				}
			} else {
				r.push(App.Desc.boobBits.format("%ADJ %NOUN, %VOLUME CCs, ", slave.boobs));
				r.push(`填满一个巨大的定制胸罩；${his}的胸部主导了${his}整个框架。`);
			}
			App.Events.addNode(el, r, "div");
			return el;
		}

		function boobImplants() {
			const el = new DocumentFragment();
			let r = [];
			r.push(`${He} has`);
			if (["fillable", "advanced fillable", "hyper fillable"].includes(slave.boobsImplantType)) {
				if (slave.boobsImplantType === "hyper fillable") {
					if (slave.boobsImplant < 20000) {
						r.push(`underfilled,`);
					} else {
						r.push(`enormous,`);
					}
				} else if (slave.boobsImplantType === "advanced fillable") {
					if (slave.boobsImplant <= 1000) {
						r.push(`deflated,`);
					} else if (slave.boobsImplant < 2200) {
						r.push(`underfilled,`);
					} else if (slave.boobsImplant > 10000) {
						r.push(`massively overfilled,`);
					} else {
						r.push(`massive,`);
					}
				} else {
					if (slave.boobsImplant <= 500) {
						r.push(`deflated,`);
					} else if (slave.boobsImplant < 800) {
						r.push(`underfilled,`);
					} else if (slave.boobsImplant > 1800) {
						r.push(`massively overfilled,`);
					} else if (slave.boobsImplant > 1000) {
						r.push(`massive,`);
					} else if (slave.boobsImplant >= 800) {
						r.push(`giant,`);
					}
				}
				r.push(`${slave.boobsImplant}cc ${slave.boobsImplantType} 乳房植入物。`);
			} else if (slave.boobsImplantType !== "none") {
				if (slave.boobsImplant > 1000) {
					r.push(`巨大，${slave.boobsImplant}cc`);
				} else if (slave.boobsImplant > 800) {
					r.push(`巨大，${slave.boobsImplant}cc`);
				} else if (slave.boobsImplant > 600) {
					r.push(`巨大，${slave.boobsImplant}cc`);
				} else if (slave.boobsImplant > 400) {
					r.push(`大号，${slave.boobsImplant}cc`);
				} else if (slave.boobsImplant > 200) {
					r.push(`中等，${slave.boobsImplant}cc`);
				} else if (slave.boobsImplant > 0) {
					r.push(`小巧，${slave.boobsImplant}cc`);
				}
				if (slave.boobsImplantType !== "normal") {
					r.push(`${slave.boobsImplantType}`);
				}
				r.push(`breast implants.`);
				if (slave.boobsImplant > 8000 && slave.boobsImplantType === "string") {
					r.push(`<span class="yellow">大型串珠植入物会危害奴隶的健康。</span>`);
				}
			} else {
				r.push(`no implants.`);
			}
			App.Events.addNode(el, r, "div");
			const surgeries = App.Medicine.Surgery.sizingProcedures.boobs(slave, App.Medicine.Surgery.allSizingOptions(facilityControlledAspects));
			const surgeryLinks = surgeries.map(s => App.Medicine.Surgery.makeLink(s, refresh, cheat, facilityControlledAspects));
			App.UI.DOM.appendNewElement("div", el, (App.UI.DOM.generateLinksStrip(surgeryLinks)), "choices");

			r = [];
			const linkArray = [];
			if (slave.boobsImplant !== 0) {
				r.push(`${his} 乳房的形状由 ${his} 的植入物决定`);
			} else {
				if (slave.boobs <= 250) {
					r.push(`${He}的胸部如此平坦，以至于${his}的乳房几乎没有形状。`);
				} else {
					switch (slave.boobShape) {
						case "perky":
							r.push(`它们挺拔，乳头略微向上翘起`);
							break;
						case "torpedo-shaped":
							r.push(`它们呈鱼雷形，从 ${his} 的胸前突出了一段距离。`);
							break;
						case "wide-set":
							r.push(`它们分布较宽，乳头指向远离${his}胸骨的方向。`);
							break;
						case "downward-facing":
						case "saggy":
							r.push(`它们形状并不吸引人，有${his}个乳头朝下指向。`);
							break;
						default:
							r.push(`它们圆润好看，自然垂落。`);
					}
					if (slave.indentureRestrictions >= 2) {
						r.push(`<span class="note">${His}的契约不允许胸部重塑。</span>`);
					} else if (slave.breastMesh === 1) {
						r.push(`<span class="note">${His}的支撑网片植入物阻止重建</span>`);
					} else {
						if (slave.boobShape === "saggy" || slave.boobShape === "downward-facing") {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.BreastLift(slave),
								refresh, cheat, facilityControlledAspects
							));
							if (slave.preg > slave.pregData.normalBirth / 1.42 || (slave.boobs >= 5000 && slave.boobs < 8000)) {
								r.push(`<span class="note">${His} 当前状态可能导致 ${his} 乳房再次下垂</span>`);
							}
						} else {
							if (slave.boobShape === "normal") {
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.BreastReconstruction(slave, "perky"),
									refresh, cheat, facilityControlledAspects
								));
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.BreastReconstruction(slave, "torpedo-shaped"),
									refresh, cheat, facilityControlledAspects
								));
							} else {
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.BreastReconstruction(slave, "normal"),
									refresh, cheat, facilityControlledAspects
								));
							}
							if (slave.boobs >= 2000 && slave.boobsImplant === 0 && V.meshImplants === 1 && V.surgeryUpgrade === 1) {
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.BreastShapePreservation(slave),
									refresh, cheat, facilityControlledAspects
								));
							}
						}
					}
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function nipples() {
			const el = new DocumentFragment();
			if (V.surgeryUpgrade === 1) {
				App.UI.DOM.appendNewElement("div", el, `${He} 有 ${slave.nipples} 个乳头。`);
				if (slave.indentureRestrictions >= 2) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else if (slave.indentureRestrictions === 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 契约禁止极端身体改造`, ["choices", "note"]);
				} else { /* split for possible dicknips later on, should lcd wish to attempt it again. */
					const linkArray = [];
					if (slave.nipples === "fuckable") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RestoreNipples(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						if (slave.boobs - slave.boobsMilk < 500) {
							App.UI.DOM.appendNewElement("div", el, `${His}的乳房太小，无法支撑将${his}的乳头重塑成可插入的形态。`, ["choices", "note"]);
						} else if (App.Medicine.fleshSize(slave, 'boobs') < 500) {
							App.UI.DOM.appendNewElement("div", el, `${His}的植入物太大，无法支撑将${his}的乳头重塑成可插入的形态。`, ["choices", "note"]);
						} else if (slave.nipples !== "huge") {
							App.UI.DOM.appendNewElement("div", el, `${His} 的乳头太小，无法被做成可交配的`, ["choices", "note"]);
						} else {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.NippleCunts(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}
			}
			return el;
		}

		function areolae() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.areolae === 0) {
				r.push(`${His} 的乳晕很小`);
				if (slave.areolaeShape !== "circle") {
					r.push(`并已通过手术改造为${slave.areolaeShape}形状。`);
				} else {
					r.push(`and fairly normal.`);
				}
			} else if (slave.areolae === 1) {
				r.push(`${His} 的乳晕很大`);
				if (slave.areolaeShape !== "circle") {
					r.push(`并已通过手术改造为${slave.areolaeShape}形状。`);
				} else {
					r.push(`但仍相当正常。`);
				}
			} else if (slave.areolae > 1) {
				r.push(`${He} has`);
				if (slave.areolae === 2) {
					r.push(`wide`);
				} else if (slave.areolae === 3) {
					r.push(`huge`);
				} else if (slave.areolae === 4) {
					r.push(`massive`);
				}
				r.push(`乳晕${(slave.areolaeShape !== "circle") ? `, 经过手术改造，使其成为 ${slave.areolaeShape}-shaped` : ``}.`);
			}
			if (slave.indentureRestrictions < 2) {
				if (slave.areolaeShape !== "circle") {
					r.push(`${His} ${slave.areolaeShape}形状的乳晕可被规整或重塑：`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ReshapeAreolae(slave, "circle"),
						refresh, cheat, facilityControlledAspects
					));
					if (slave.areolaeShape !== "heart") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ReshapeAreolae(slave, "heart"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.areolaeShape !== "star") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ReshapeAreolae(slave, "star"),
							refresh, cheat, facilityControlledAspects
						));
					}
				} else {
					if (slave.areolae > 0 && slave.areolaeShape === "circle") {
						r.push(`它们足够大，可以重塑成某种图案。移植皮肤来制作 ${his} 乳晕：`);
					}
					if (slave.areolae > 0 && slave.areolaeShape === "circle") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ReshapeAreolae(slave, "heart"),
							refresh, cheat, facilityControlledAspects
						));
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ReshapeAreolae(slave, "star"),
							refresh, cheat, facilityControlledAspects
						));
					}
				}

				if (slave.areolae > 0) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ResizeAreolae(slave, -1),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.areolae < 4) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ResizeAreolae(slave, +1),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function lactation() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.lactation === 0) {
				r.push(`${He}没有泌乳。`);
			} else if (slave.lactation === 2) {
				r.push(`${He}植入了缓慢释放的促进泌乳药物。`);
			} else {
				r.push(`${He}自然地在泌乳。`);
			}
			if (slave.lactation < 2) {
				if (slave.indentureRestrictions < 2) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Lactation(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			if (slave.lactation > 1) {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.EndLactation(slave),
					refresh, cheat, facilityControlledAspects
				));
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function fat() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.indentureRestrictions >= 2 && slave.weight > 30) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else if (slave.weight > 30) {
				if (slave.weight > 190) {
					r.push(`${He} 极度肥胖。`);
				} else if (slave.weight > 130) {
					r.push(`${He} is fat.`);
				} else if (slave.weight > 30) {
					r.push(`${He} is overweight.`);
				}
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.Liposuction(slave),
					refresh, cheat, facilityControlledAspects
				));
				if (V.surgeryUpgrade === 1) {
					linkArray.push(App.UI.DOM.link("Fat grafting",
						() => App.UI.SlaveInteract.fatGraft(slave, refresh)));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function moreFat() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He} has`);
			if (slave.waist > 95) {
				r.push(`a masculine`);
			} else if (slave.waist > 40) {
				r.push(`an ugly`);
			} else if (slave.waist > 10) {
				r.push(`an unattractive`);
			} else if (slave.waist >= -10) {
				r.push(`an average`);
			} else if (slave.waist >= -40) {
				r.push(`a feminine`);
			} else if (slave.waist >= -95) {
				r.push(`an hourglass`);
			} else {
				r.push(`an absurd`);
			}
			r.push(`waist.`);
			App.Events.addNode(el, r, "div");
			if (slave.waist >= -75) {
				if (slave.indentureRestrictions < 2) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.WaistReduction(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			if (slave.waist >= -95 && slave.waist < -75 && V.seeExtreme === 1) {
				if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Ribs(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function belly() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He}'s`);
			if (slave.pregKnown > 0) {
				r.push(`pregnant.`);
			} else if (slave.womb.length === 0 && slave.broodmother > 0) {
				r.push(`在${his}的子宫里植入了一个休眠的育母植入体。`);
			} else if (V.pregnancyKnown === 0 && slave.pregKnown === 0 && slave.preg > 0) {
				r.push(`在检查${his}的肚子时表现出不寻常的不适。快速检测显示<span class="lime">${he}怀孕了。</span>`);
				discoverPregnancy(slave, true);
			} else if (slave.bellyImplant > 0) {
				r.push(`在${his}腹部有一个${slave.bellyImplant}cc的充液植入物。`);
				if (slave.cervixImplant === 1) {
					r.push(`${He}还在${his}的子宫颈中安装了一个微型泵过滤器，将之接入植入体。`);
				} else if (slave.cervixImplant === 2) {
					r.push(`${He}还在${his}的直肠中安装了一个微型泵过滤器，将之接入植入体。`);
				} else if (slave.cervixImplant === 3) {
					r.push(`${He}的两个${his}孔洞中也安装了微型泵过滤器，接入植入体。`);
				}
				if (slave.cervixImplantTubing) {
					r.push(`它的管道在${his}体内形成复杂的血管系统，将填充物输送到${he}拥有的任何可填充植入物。`);
				}
				if (slave.bellyFluid >= 1500) {
					r.push(`${He} 对${slave.inflationType}也憋了一肚子火。`);
				}
			} else if (slave.bellyImplant === 0) {
				r.push(`在${his}的腹部有一个空的、可填充的植入物。`);
				if (slave.cervixImplant === 1) {
					r.push(`${He}还在${his}的子宫颈中安装了一个微型泵过滤器，将之接入植入体。`);
				} else if (slave.cervixImplant === 2) {
					r.push(`${He}还在${his}的直肠中安装了一个微型泵过滤器，将之接入植入体。`);
				} else if (slave.cervixImplant === 3) {
					r.push(`${He}的两个${his}孔洞中也安装了微型泵过滤器，接入植入体。`);
				}
				if (slave.cervixImplantTubing) {
					r.push(`它的管道在${his}体内形成复杂的血管系统，将填充物输送到${he}拥有的任何可填充植入物。`);
				}
				if (slave.bellyFluid >= 1500) {
					r.push(`${He} 对${slave.inflationType}也憋了一肚子火。`);
				}
			} else if (slave.bellyFluid >= 1500) {
				r.push(`被${slave.inflationType}塞了一肚子。`);
			} else {
				r.push(`恢复了正常的腹部。`);
			}
			if (slave.bellyImplant < 0 && slave.cervixImplant && slave.cervixImplantTubing) {
				if (slave.cervixImplant === 1) {
					r.push(`${He}的${his}子宫颈安装了微型泵过滤器`);
				} else if (slave.cervixImplant === 2) {
					r.push(`${He}的${his}直肠安装了微型泵过滤器`);
				} else if (slave.cervixImplant === 3) {
					r.push(`${He} 的两个${his}孔洞中都安装了微型泵过滤器`);
				}
				if (slave.cervixImplantTubing) {
					r.push(`接入贯穿${his}全身的复杂血管系统，将填充物输送到需要的位置。`);
				}
			}
			App.Events.addNode(el, r, "div");
			if (slave.indentureRestrictions >= 2) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
				App.UI.DOM.appendNewElement("div", el, `你被禁止影响 ${his} 的生育能力`, ["choices", "note"]);
			} else if ((slave.preg > 0 && slave.pregKnown === 1) || slave.inflation > 0 || slave.broodmother > 0) {
				App.UI.DOM.appendNewElement("div", el, `${He}目前无法支持腹部植入物`, ["choices", "note"]);
			} else if (slave.bellyImplant >= 750000) {
				App.UI.DOM.appendNewElement("div", el, `${His}的腹部植入物已远远超出其最大限制，有破裂风险`, ["choices", "note"]);
			} else if (slave.bellyImplant >= 600000) {
				App.UI.DOM.appendNewElement("div", el, `${His}的腹部植入物已远远超出其最大极限`, ["choices", "note"]);
			} else if (slave.bellyImplant >= 450000) {
				App.UI.DOM.appendNewElement("div", el, `${His}的腹部植入物充得过满`, ["choices", "note"]);
			} else if (slave.bellyImplant >= 400000) {
				App.UI.DOM.appendNewElement("div", el, `${His}的腹部植入物已达容量上限`, ["choices", "note"]);
			} else if (slave.bellyImplant > 130000 && V.arcologies[0].FSTransformationFetishistResearch !== 1) {
				App.UI.DOM.appendNewElement("div", el, `${His}的腹部植入物已达容量上限`, ["choices", "note"]);
			} else if (slave.bellyImplant === -1 && V.bellyImplants === 1) {
				if (slave.ovaries === 1 || slave.mpreg === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.BellyIn(slave),
						refresh, cheat, facilityControlledAspects
					));
				} else {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.BellyInMale(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			} else if (slave.bellyPain === 2) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的身体本周无法再承受更多填充物`, ["choices", "note"]);
			} else if (slave.bellyImplant > -1) {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.BellyUp(slave),
					refresh, cheat, facilityControlledAspects
				));
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.BellyUpLarge(slave),
					refresh, cheat, facilityControlledAspects
				));
			}
			if (slave.bellyImplant > -1) {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.BellyDown(slave),
					refresh, cheat, facilityControlledAspects
				));
				if (slave.bellyImplant >= 500) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.BellyDownLarge(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.indentureRestrictions < 2) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.BellyOut(slave),
						refresh, cheat, facilityControlledAspects
					));
					if (slave.cervixImplant !== 1 && slave.cervixImplant !== 3 && V.cervixImplants >= 1 && slave.vagina > -1) { /* slave should have vagina */
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.CervixPump(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.cervixImplant !== 2 && slave.cervixImplant !== 3 && V.cervixImplants === 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.CervixPumpAnus(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			} else if (slave.ovaries === 0 && slave.mpreg === 0) { // while intended for the belly implant, the tubing allows for far more options. It may only be applied if the slave DOES NOT have a womb! Which, naturally, is poorly tracked.
				if (slave.cervixImplant !== 1 && slave.cervixImplant !== 3 && V.cervixImplants >= 1 && slave.vagina > -1) { /* slave should have vagina */
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.CervixPump(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.cervixImplant !== 2 && slave.cervixImplant !== 3 && V.cervixImplants === 2) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.CervixPumpAnus(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			if (slave.cervixImplant > 0 && slave.cervixImplantTubing === 0 && V.cervixImplantUpgrade > 0) {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.CervixPumpTubing(slave),
					refresh, cheat, facilityControlledAspects
				));
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function wombImplant() {
			const el = new DocumentFragment();
			const linkArray = [];
			if (slave.wombImplant === "none" && (V.UterineRestraintMesh === 1) && (slave.ovaries === 1 || slave.mpreg === 1)) {
				App.UI.DOM.appendNewElement("div", el, `${He}有正常的子宫${(slave.mpreg === 1) ? `, though slightly repositioned` : ``}.`);
				if (slave.indentureRestrictions >= 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else if (slave.bellyImplant > 0 || (slave.preg > 0 && slave.pregKnown === 1)) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的子宫目前正在使用中，手术不安全`, ["choices", "note"]);
				} else {
					if (V.surgeryUpgrade === 1) {
						if (V.UterineRestraintMesh === 1) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.InstallMesh(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
				}
			} else if (slave.wombImplant === "restraint") {
				App.UI.DOM.appendNewElement("div", el, `${He}有网状加固的子宫。`);
				if (slave.indentureRestrictions >= 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else if (slave.bellyImplant > 0 || (slave.preg > 0 && slave.pregKnown === 1)) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的子宫目前正在使用中，手术不安全`, ["choices", "note"]);
				} else {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RemoveMesh(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function bellySag() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.bellySagPreg > 0) {
				if (slave.belly >= 1500) {
					r.push(`${He}的腹部下垂，因过度怀孕而损毁。目前它被${his}肿胀的腹部撑满，无法安全操作。`);
				} else {
					r.push(`${He}的腹部松弛下垂，因多次怀孕而毁坏了。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.TummyTuck(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			} else if (slave.bellySag > 0) {
				if (slave.belly >= 1500) {
					r.push(`${He}的腹部下垂，因过度膨胀而损毁。目前它被${his}肿胀的腹部撑满，无法安全操作。`);
				} else {
					r.push(`${He}的腹部松弛下垂，因过度膨胀而毁坏了。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.TummyTuck(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}
	}
};
