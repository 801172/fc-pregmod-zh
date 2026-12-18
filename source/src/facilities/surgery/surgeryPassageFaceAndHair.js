/**
 * UI for performing surgery. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {function():void} refresh
 * @param {boolean} [cheat=false]
 * @returns {HTMLElement}
 */

App.UI.surgeryPassageHairAndFace = function(slave, refresh, cheat = false) {
	const container = document.createElement("span");
	container.append(content());
	return container;

	function content() {
		const frag = new DocumentFragment();
		const pubertyAge = Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY);
		const {
			His, He,
			his, him
		} = getPronouns(slave);
		const artificiality = faceSurgeryArtificiality();
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

		App.UI.DOM.appendNewElement("h3", frag, `Hair:`);
		frag.append(
			mainHair(), eyebrows(), armpitHair()
		);

		App.UI.DOM.appendNewElement("h3", frag, `Face:`);
		frag.append(
			faceShape(), eyes(), ears(), topEars(), hearing(), horns(), lips(), teeth(), voice(), chemosensory()
		);

		return frag;

		function mainHair() {
			const el = new DocumentFragment();
			if (slave.bald === 0 && slave.hStyle !== "bald") {
				App.UI.DOM.appendNewElement("div", el, `${He} 自然地让 ${slave.origHColor} 的头发从 ${his} 的头上长出。`);
				if (slave.indentureRestrictions > 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else {
					App.UI.DOM.appendNewElement("div", el,
						App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.HairRemoval(slave),
							refresh, cheat, facilityControlledAspects
						),
						"choices");
				}
			} else {
				App.UI.DOM.appendNewElement("div", el, `${He} 已经无法在${his}头上长出头发。`);
			}
			return el;
		}

		function eyebrows() {
			const el = new DocumentFragment();
			if (slave.eyebrowHStyle !== "bald") {
				App.UI.DOM.appendNewElement("div", el, `${He} 有 ${slave.origHColor} 的眉毛。`);
				if (slave.indentureRestrictions > 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else {
					App.UI.DOM.appendNewElement("div", el,
						App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EyebrowRemoval(slave),
							refresh, cheat, facilityControlledAspects
						),
						"choices");
				}
			} else {
				App.UI.DOM.appendNewElement("div", el, `${He}不再能够长出眉毛。`);
			}
			return el;
		}

		function armpitHair() {
			const el = new DocumentFragment();
			const r = [];
			if ((slave.underArmHStyle !== "bald" && slave.underArmHStyle !== "hairless") || (slave.pubicHStyle !== "bald" && slave.pubicHStyle !== "hairless")) {
				r.push(`${He}`);
				if (slave.physicalAge >= pubertyAge) {
					r.push(`naturally grows`);
				} else if (slave.physicalAge >= pubertyAge - 1) {
					r.push(`开始生长`);
				} else {
					r.push(`will someday grow`);
				}
				r.push(`${slave.origHColor}体毛。`);
				App.Events.addNode(el, r, "div");
				if (slave.indentureRestrictions > 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else {
					App.UI.DOM.appendNewElement("div", el,
						App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.BodyHairRemoval(slave),
							refresh, cheat, facilityControlledAspects
						),
						"indent");
				}
			} else {
				r.push(`${His} ${slave.skin} 的皮肤丝滑光滑，从 ${his} 的颈部到 ${his} 都无毛发`);
				if (!hasAnyLegs(slave)) {
					r.push(`hips.`);
				} else {
					r.push(`toes.`);
				}
				App.Events.addNode(el, r, "div");
			}
			return el;
		}

		function faceShape() {
			const el = new DocumentFragment();
			let r = [];
			r.push(`${His} ${slave.faceShape}的脸是`);
			const faceDiv = App.UI.DOM.appendNewElement("div", el);
			if (slave.face < -95) {
				r.push(`very ugly.`);
			} else if (slave.face < -40) {
				r.push(`ugly.`);
			} else if (slave.face < -10) {
				r.push(`unattractive.`);
			} else if (slave.face <= 10) {
				r.push(`quite average.`);
			} else if (slave.face <= 40) {
				r.push(`attractive.`);
			} else if (slave.face <= 95) {
				r.push(`beautiful.`);
			} else if (slave.face > 95) {
				r.push(`very beautiful.`);
			}

			if (slave.faceImplant === 0) {
				r.push(`这完全是自然的。`);
			} else if (slave.faceImplant > 5) {
				r.push(`它经过了一些改动。`);
			} else if (slave.faceImplant > 30) {
				r.push(`它已被彻底重做。`);
			}
			App.Events.addNode(faceDiv, r, "div");

			if (slave.indentureRestrictions > 1) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else if (slave.faceImplant > 95) {
				App.UI.DOM.appendNewElement("div", el, `${His} 脸部无法再承受更多整容手术`, ["choices", "note"]);
			} else {
				const linkArray = [];
				const faceMap = (slave.faceShape === "masculine") ? new Map([["normal", {}], ["androgynous", {}]]) : App.Medicine.Modification.faceShape;

				for (const [key, shape] of faceMap) {
					if (
						(shape.hasOwnProperty("requirements") && !shape.requirements) ||
						slave.faceShape === key || // Can't change to what you are
						slave.faceShape !== "androgynous" && key === "masculine" // Can't go directly to or from masculine, have to go through androgynous
					) {
						continue;
					}
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.FaceShape(slave, key),
						refresh, cheat, facilityControlledAspects
					));
				}
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.FaceAttractiveness(slave),
					refresh, cheat, facilityControlledAspects
				));
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				r = [];
				r.push(`面部手术可以重塑面容、提高吸引力，也可以只是让它更有吸引力。任何面部手术都不完美，每次手术都会让面容显得更不自然。`);
				if (V.PC.skill.medicine >= 100 && V.surgeryUpgrade) {
					r.push(`你的外科手术技巧和先进的手术室将尽可能减轻这种影响。`);
				} else if (V.PC.skill.medicine >= 100) {
					r.push(`你的外科技术会减轻这一效果。`);
				} else if (V.surgeryUpgrade) {
					r.push(`先进的手术套件会减轻这种效果。`);
				}
				if (slave.faceImplant + artificiality > 95) {
					r.push(App.UI.DOM.makeElement("span", `${(slave.faceImplant !== 0) ? `Further facial` : `Facial`} 手术会制造出严重的恐怖谷效应。`, "yellow"));
				} else if (slave.faceImplant + artificiality > 60 && slave.faceImplant <= 60) {
					r.push(App.UI.DOM.makeElement("span", `${(slave.faceImplant !== 0) ? `Further facial` : `Facial`}手术痕迹会极其明显。`, "yellow"));
				} else if (slave.faceImplant + artificiality > 30 && slave.faceImplant <= 30) {
					r.push(App.UI.DOM.makeElement("span", `${(slave.faceImplant !== 0) ? `Further facial` : `Facial`} 手术会消除自然的外观。`, "yellow"));
				} else if (slave.faceImplant + artificiality > 5 && slave.faceImplant <= 5) {
					r.push(App.UI.DOM.makeElement("span", `${(slave.faceImplant !== 0) ? `Further facial` : `Facial`} 手术会破坏完全自然的外观。`, "yellow"));
				} else {
					r.push(`单次面部手术预计不会显著影响人造感。`);
				}
				App.Events.addNode(faceDiv, r, "span", "note");
			}

			if (slave.indentureRestrictions < 2 && slave.faceImplant <= 95) {
				if (slave.ageImplant > 1) {
					App.UI.DOM.appendNewElement("div", el, `${He}做过多次面部拉皮和其他整容手术，努力保持${his}青春。`);
				} else if (slave.ageImplant > 0) {
					App.UI.DOM.appendNewElement("div", el, `${He}做过面部拉皮和其他小型整形手术，让${him}看起来更年轻。`);
				} else if (slave.physicalAge >= 25 && slave.visualAge >= 25) {
					App.UI.DOM.appendNewElement("div", el, `${He}年纪已经大到可以通过拉皮和其他小型整容手术让${him}看起来更年轻。`);
					App.UI.DOM.appendNewElement("div", el,
						App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.AgeLift(slave),
							refresh, cheat, facilityControlledAspects
						),
						"choices");
				}
			}
			return el;
		}

		function eyes() {
			const el = new DocumentFragment();
			let linkArray;
			App.UI.DOM.appendNewElement("div", el, `${He} 有 ${App.Desc.eyesType(slave)}${(hasAnyEyes(slave)) ? `, they are ${App.Desc.eyesVision(slave)}` : ``}.`);
			/* eye blur and fix */
			if (hasAnyEyes(slave)) {
				/* Blur eyes*/
				if (slave.indentureRestrictions > 1) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else {
					linkArray = [];
					if (getLeftEyeVision(slave) === 2 && getLeftEyeType(slave) === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EyeBlur(slave, "left"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (getRightEyeVision(slave) === 2 && getRightEyeType(slave) === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EyeBlur(slave, "right"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (linkArray.length === 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EyeBlur(slave, "both"),
							refresh, cheat, facilityControlledAspects
						));
					}
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}

				/* Fix eyes */
				linkArray = [];
				if (getLeftEyeVision(slave) === 1 && getLeftEyeType(slave) === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.EyeFix(slave, "left"),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (getRightEyeVision(slave) === 1 && getRightEyeType(slave) === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.EyeFix(slave, "right"),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (linkArray.length === 2) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.EyeFix(slave, "both"),
						refresh, cheat, facilityControlledAspects
					));
				}
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			}

			if (V.seeExtreme === 1) {
				if (slave.indentureRestrictions < 1) {
					/* blind */
					linkArray = [];
					if (getLeftEyeVision(slave) > 0 && getLeftEyeType(slave) === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Blind(slave, "left"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (getRightEyeVision(slave) > 0 && getRightEyeType(slave) === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Blind(slave, "right"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (linkArray.length === 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Blind(slave, "both"),
							refresh, cheat, facilityControlledAspects
						));
					}
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");

					/* remove */
					linkArray = [];
					if (hasLeftEye(slave)) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveEyes(slave, "left"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (hasRightEye(slave)) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveEyes(slave, "right"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (linkArray.length === 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveEyes(slave, "both"),
							refresh, cheat, facilityControlledAspects
						));
					}
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
					/* implant */
					if (isProstheticAvailable(slave, "ocular")) {
						linkArray = [];
						if (!hasLeftEye(slave)) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.OcularImplant(slave, "left"),
								refresh, cheat, facilityControlledAspects
							));
						}
						if (!hasRightEye(slave)) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.OcularImplant(slave, "right"),
								refresh, cheat, facilityControlledAspects
							));
						}
						if (linkArray.length === 2) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.OcularImplant(slave, "both"),
								refresh, cheat, facilityControlledAspects
							));
						}
						App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
					}
				}
			}
			return el;
		}

		function ears() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He} has`);
			if (slave.earShape === "normal") {
				r.push(`normal ears.`);
			} else if (slave.earShape === "damaged") {
				r.push(`damaged ears.`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.EarRestore(slave),
					refresh, cheat, facilityControlledAspects
				));
			} else if (slave.earShape === "pointy") {
				r.push(`small pointy ears.`);
			} else if (slave.earShape === "elven") {
				r.push(`long elf ears.`);
			} else if (slave.earShape === "orcish") {
				r.push(`distinct orcish ears.`);
			} else if (slave.earShape === "cow") {
				r.push(`耷拉的${App.Utils.translate("cow")}耳朵。`);
			} else if (slave.earShape === "sheep") {
				r.push(`cupped sheep ears.`);
			} else if (slave.earShape === "gazelle") {
				r.push(`cupped gazelle ears.`);
			} else if (slave.earShape === "deer") {
				r.push(`cupped deer ears.`);
			} else if (slave.earShape === "bird") {
				r.push(`普通的耳朵，后面长着小簇 ${slave.hColor} 色的羽毛。`);
			} else if (slave.earShape === "dragon") {
				r.push(`elongated draconic ears.`);
			} else if (slave.earShape === "none") {
				r.push(`no ears.`);
			} else {
				r.push(`耳朵出错了。你搞砸了。<span class="note">报告此问题</span>`);
			}
			App.Events.addNode(el, r, "div");

			if (slave.indentureRestrictions >= 2) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else {
				if (slave.earShape !== "normal" && slave.earShape !== "none") {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.EarRestore(slave),
						refresh, cheat, facilityControlledAspects
					));
				}

				if (slave.earShape !== "none" && V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RemoveEars(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.earShape !== "none") {
					if (slave.earShape !== "pointy") {
						if (slave.earShape !== "elven") {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.EarMinorReshape(slave, "small elfin", "pointy"),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					if (V.surgeryUpgrade === 1) {
						for (const earShape in App.Data.Slave.FancyEars) {
							if (!["robot"].includes(earShape)) {
								if (slave.earShape !== earShape) {
									linkArray.push(App.Medicine.Surgery.makeLink(
										new App.Medicine.Surgery.Procedures.EarMajorReshape(slave, App.Data.Slave.FancyEars[earShape].title, earShape),
										refresh, cheat, facilityControlledAspects
									));
								}
							}
						}
					}
				}
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function topEars() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He} has`);
			if (slave.earT === "none") {
				if (slave.earShape !== "none") {
					r.push(`只有一对耳朵。`);
				} else {
					r.push(`no secondary ears.`);
				}
			} else if (slave.earT === "normal") {
				if (slave.earShape !== "none") {
					r.push(`移植到${his}头上的第二对耳朵。`);
				} else {
					r.push(`一对移植到${his}头顶的耳朵。`);
				}
			} else if (slave.earT === "cat") {
				r.push(`一对${App.Utils.translate("cat")}耳朵装点着${his}的头。`);
			} else if (slave.earT === "leopard") {
				r.push(`一对装饰着${his}头部的豹耳朵。`);
			} else if (slave.earT === "tiger") {
				r.push(`一对装饰着${his}头部的老虎耳朵。`);
			} else if (slave.earT === "jaguar") {
				r.push(`一对装饰着${his}头部的美洲豹耳朵。`);
			} else if (slave.earT === "lion") {
				r.push(`一对装饰着${his}头部的狮子耳朵。`);
			} else if (slave.earT === "dog") {
				r.push(`一对${App.Utils.translate("dog")}耳朵装点着${his}的头。`);
			} else if (slave.earT === "wolf") {
				r.push(`一对装饰着${his}头部的狼耳朵。`);
			} else if (slave.earT === "jackal") {
				r.push(`一对装饰着${his}头部的胡狼耳朵。`);
			} else if (slave.earT === "round hyena") {
				r.push(`一对圆圆的鬣狗耳朵装饰在${his}头上。`);
			} else if (slave.earT === "pointy hyena") {
				r.push(`一对尖尖的鬣狗耳朵装饰在${his}头上。`);
			} else if (slave.earT === "fox") {
				r.push(`一对${App.Utils.translate("fox")}耳朵装点着${his}的头。`);
			} else if (slave.earT === "raccoon") {
				r.push(`一对${App.Utils.translate("raccoon")}耳朵装点着${his}的头。`);
			} else if (slave.earT === "rabbit") {
				r.push(`一对${App.Utils.translate("rabbit")}耳朵装点着${his}的头。`);
			} else if (slave.earT === "squirrel") {
				r.push(`一对${App.Utils.translate("squirrel")}耳朵点缀在${his}头上。`);
			} else if (slave.earT === "rat") {
				r.push(`一对装饰在${his}头上的小老鼠耳朵。`);
			} else if (slave.earT === "mouse") {
				r.push(`一对大老鼠耳朵装饰在${his}头上。`);
			} else if (slave.earT === "horse") {
				r.push(`一对${App.Utils.translate("horse")}耳朵装点着${his}的头。`);
			} else {
				r.push(`You done goofed.`);
				r.push(`<span class="note">举报此内容</span>`);
			}
			if (slave.indentureRestrictions >= 2) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else {
				if (slave.earT !== "none") {
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveTopEars(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "cat") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "cat"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "leopard") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "leopard"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "tiger") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "tiger"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "jaguar") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "jaguar"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "lion") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "lion"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "dog") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "dog"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "wolf") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "wolf"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "jackal") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "jackal"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "round hyena") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "round hyena"),
							refresh, cheat, facilityControlledAspects));
					}
					if (slave.earT !== "pointy hyena") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "pointy hyena"),
							refresh, cheat, facilityControlledAspects));
					}
					if (slave.earT !== "fox") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "fox"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "raccoon") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "raccoon"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "rabbit") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "rabbit"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "squirrel") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "squirrel"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earT !== "rat") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "rat"),
							refresh, cheat, facilityControlledAspects));
					}
					if (slave.earT !== "mouse") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "mouse"),
							refresh, cheat, facilityControlledAspects));
					}
					if (slave.earT !== "horse") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarReshape(slave, "horse"),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.earTColor === "hairless") {
						r.push(`他们完全光秃。`);
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarsImplantHair(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						r.push(`它们上面覆盖着大量植入的${slave.earTColor}纤维，仿若毛发。`);
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.TopEarsRemoveHair(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function hearing() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];

			if (slave.earImplant === 1) {
				r.push(`${He} 装有耳蜗植入体。`);
			} else if (slave.hears <= -2) {
				r.push(`${He} is deaf.`);
			} else {
				r.push(`${He} has working`);
				if (slave.hears === -1) {
					r.push(`内耳，但有听力障碍${(slave.earShape === "none") ? `, 可能是因为缺少外部结构` : ``}.`);
				} else {
					r.push(`耳朵和良好的听力。`);
				}
			}
			App.Events.addNode(el, r, "div");

			if (slave.earImplant !== 1) {
				if (slave.hears === -1) {
					if (slave.earShape !== "none") {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EarFix(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				} else if (slave.hears === 0) {
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EarMuffle(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}

			if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
				if (slave.earImplant === 0) {
					if (slave.hears > -2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Deafen(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (isProstheticAvailable(slave, "cochlear")) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.CochlearImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function horns() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He} has`);
			if (slave.horn === "none") {
				r.push(`no horns.`);
			} else {
				r.push(`${slave.horn}.`);
			}
			App.Events.addNode(el, r, "div");

			if (slave.indentureRestrictions >= 2) {
				App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
			} else if (slave.horn === "none") {
				/**
				 * @type {Array<[string, FC.HornType, string]>}
				 */
				const hornArray = [
					["Succubus horns", "curved succubus horns", "jet black"],
					["Backswept horns", "backswept horns", "jet black"],
					["Bovine horns", "cow horns", "ivory"],
					["One oni horn", "one long oni horn", slave.skin],
					["Two oni horns", "two long oni horns", slave.skin],
					["Small horns", "small horns", "ivory"],
				];
				for (const horn of hornArray) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Horn(slave, horn[0], horn[1], horn[2]),
						refresh, cheat, facilityControlledAspects
					));
				}
			} else {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.HornGone(slave),
					refresh, cheat, facilityControlledAspects
				));
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function lips() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He} has`);
			if (slave.lips <= 10) {
				r.push(`thin, unattractive lips.`);
			} else if (slave.lips <= 20) {
				r.push(`normal lips.`);
			} else if (slave.lips <= 40) {
				r.push(`full, attractive lips.`);
			} else if (slave.lips <= 70) {
				r.push(`plump, beestung lips.`);
			} else if (slave.lips <= 95) {
				r.push(`巨大、明显经过改造的嘴唇。`);
			} else {
				r.push(`一个阴蒂：${his}的嘴唇如此巨大，以至于中间总是略微分开，形成一个湿润且诱人的孔洞，适合插入阴茎。`);
			}
			if (slave.lipsImplant > 20) {
				r.push(`${He} 有巨大的丰唇植入物。`);
			} else if (slave.lipsImplant > 10) {
				r.push(`${He} 有较大的丰唇植入物。`);
			} else if (slave.lipsImplant > 0) {
				r.push(`${He} 做过中等程度的丰唇植入。`);
			}
			r.push(App.UI.DOM.makeElement("span", `新植入物会降低${his}的口交技能`, "note"));

			App.Events.addNode(el, r, "div");

			const surgeries = App.Medicine.Surgery.sizingProcedures.lips(slave, App.Medicine.Surgery.allSizingOptions(facilityControlledAspects));
			const surgeryLinks = surgeries.map(s => App.Medicine.Surgery.makeLink(s, refresh, cheat, facilityControlledAspects));
			App.UI.DOM.appendNewElement("div", el, (App.UI.DOM.generateLinksStrip(surgeryLinks)), ["choices"]);

			return el;
		}

		function teeth() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			switch (slave.teeth) {
				case "crooked":
					r.push(`${He} 牙齿不齐。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ApplyBraces(slave),
						refresh, cheat, facilityControlledAspects
					));
					break;
				case "gapped":
					r.push(`${He}的${his}门牙有明显缝隙。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ApplyBraces(slave),
						refresh, cheat, facilityControlledAspects
					));
					break;
				case "straightening braces":
					r.push(`${His}歪斜的牙齿戴着牙套。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RemoveBraces(slave),
						refresh, cheat, facilityControlledAspects
					));
					break;
				case "cosmetic braces":
					r.push(`${He}在${his}整齐的牙齿上戴着牙套。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RemoveCosmeticBraces(slave),
						refresh, cheat, facilityControlledAspects
					));
					break;
				case "removable":
					r.push(`${He}装有可拆卸的假牙，以便进行极限口交。`);
					break;
				case "pointy":
					r.push(`${His}的牙齿已被替换为坚固、逼真的植入体，模仿掠食者的齿列。`);
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DentalImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					break;
				case "fangs":
					r.push(`${His} 的上犬齿已换成坚固逼真的植入体，只能形容为吸血鬼式的。`);
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.FangImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DentalImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					break;
				case "fang":
					r.push(`${his}的一颗上犬齿已被替换为一颗坚固、逼真、呈獠牙状的植入牙。`);
					if (slave.lips <= 50) {
						r.push(`它偶尔会从${his}下唇上方露出来。`);
					}
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemovableTeeth(slave),
							refresh, cheat, facilityControlledAspects
						));
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.FangsImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DentalImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					break;
				case "baby":
					r.push(`${He} 长着乳牙。`);
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.DentalImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					break;
				case "mixed":
					r.push(`${He}长着乳牙和正常牙齿混杂的一口牙。`);
					break;
				default:
					r.push(`${He} 的牙齿正常健康。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.AddCosmeticBraces(slave),
						refresh, cheat, facilityControlledAspects
					));
					if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.FangImplant(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
			}
			if (V.seeExtreme === 1 && slave.indentureRestrictions < 1) {
				if (slave.teeth !== "removable") {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RemovableTeeth(slave),
						refresh, cheat, facilityControlledAspects
					));
				}

				if (slave.teeth !== "pointy") {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.SharpTeeth(slave),
						refresh, cheat, facilityControlledAspects
					));
				}

				if (slave.teeth !== "fangs" && slave.teeth !== "fang") {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.FangsImplant(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function voice() {
			const el = new DocumentFragment();
			const r = [];
			if (slave.electrolarynx === 1) {
				r.push(`${He} 有一个人工喉。`);
			} else {
				if (slave.voice === 0) {
					r.push(`${He} is mute.`);
				} else if (slave.voice === 1) {
					r.push(`${He} 声音低沉。`);
				} else if (slave.voice === 2) {
					r.push(`${He} 嗓音女性化。`);
				} else if (slave.voice === 3) {
					r.push(`${He}有着高亢娇柔的嗓音。`);
				}
				if (slave.voiceImplant >= 1) {
					r.push(`${He}做过手术改造${his}的声带，让${his}声音更尖细。`);
				} else if (slave.voiceImplant <= -1) {
					r.push(`${He}做过手术改造${his}的声带，让${his}声音更低沉。`);
				}
			}
			App.Events.addNode(el, r, "div");
			if (slave.indentureRestrictions < 1 && slave.electrolarynx !== 1) {
				const linkArray = [];
				if (slave.voice !== 0) {
					if (slave.voice < 3) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.VoiceRaise(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.voice > 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.VoiceLower(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (V.seeExtreme === 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Mute(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				} else if (isProstheticAvailable(slave, "electrolarynx")) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Electrolarynx(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			}
			return el;
		}

		function chemosensory() {
			const el = new DocumentFragment();
			const r = [];
			if (slave.smells === 0 && slave.tastes === 0) {
				r.push(`${He} 的化学感受系统运作正常。`);
			} else if (slave.smells === 0) {
				r.push(`${He} 拥有正常的嗅觉系统，但味觉系统受损。`);
			} else if (slave.tastes === 0) {
				r.push(`${He} 有正常的味觉系统，但嗅觉系统受损。`);
			} else {
				r.push(`${He} 的化学感受系统受损。`);
			}
			App.Events.addNode(el, r, "div");
			if (slave.indentureRestrictions < 1) {
				const linkArray = [];
				if (slave.smells === 0 && V.seeExtreme === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Desmell(slave),
						refresh, cheat, facilityControlledAspects
					));
				} else if (slave.smells === -1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Resmell(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.tastes === 0 && V.seeExtreme === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Detaste(slave),
						refresh, cheat, facilityControlledAspects
					));
				} else if (slave.tastes === -1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Retaste(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			}
			return el;
		}
	}
};
