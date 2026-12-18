/**
 * UI for performing surgery. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {()=>void} refresh
 * @param {boolean} [cheat=false]
 * @returns {HTMLElement}
 */
App.UI.surgeryPassageLower = function(slave, refresh, cheat = false) {
	const container = document.createElement("span");
	container.append(content());
	return container;

	function content() {
		const frag = new DocumentFragment();
		// const pubertyAge = Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY);
		const {
			His, He,
			his, he, him
		} = getPronouns(slave);
		const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);
		// const artificiality = 25 - (5 * Math.trunc(V.PC.skill.medicine / 50)) - (5 * V.surgeryUpgrade);

		App.UI.DOM.appendNewElement("h3", frag, `Butt:`);
		frag.append(butt(), asshole());

		App.UI.DOM.appendNewElement("h3", frag, `Sex:`);
		frag.append(labia(), fertility(), sexDescription(), extraSex());
		if (slave.balls > 0) {
			frag.append(balls());
		}
		frag.append(prostate());

		return frag;

		function butt() {
			const el = new DocumentFragment();
			const r = [];
			r.push(`${He}'s got a`);
			if (slave.butt <= 1) {
				r.push(`flat and ${either("skinny", "slim", "taut")} 臀部。`);
			} else if (slave.butt <= 2) {
				r.push(`${either("rounded, small", "small but rounded", "small, sleek")} rear end.`);
			} else if (slave.butt <= 3) {
				r.push(`${either("big and healthy", "curved and plump", "healthy and plump")} derrière.`);
			} else if (slave.butt <= 4) {
				r.push(`${either("big bubble", "curvy and enticing", "juicy and large")} 臀部。`);
			} else if (slave.butt <= 5) {
				r.push(`${either("huge", "juicy and huge", "massive and undeniable")} rear end.`);
			} else if (!hasBothLegs(slave)) {
				r.push(`荒唐的屁股。它太大了，只要${he}一走就会颤晃——如果${he}走得动的话。`);
			} else {
				r.push(`荒唐的大屁股。它太大了，${he} 走路时都会晃动。`);
			}

			if (slave.buttImplant > 0) {
				r.push(`${He} has`);
				if (slave.buttImplantType === "string") {
					if (slave.buttImplant > 2) {
						r.push(`massively engorged`);
					}
				} else if (slave.buttImplantType === "normal") {
					if (slave.buttImplant === 1) {
						r.push(`moderate`);
					} else if (slave.buttImplant === 2) {
						r.push(`enormous`);
					} else {
						r.push(`absurd`);
					}
				} else if (slave.buttImplantType === "hyper fillable") {
					if (slave.buttImplant > 19) {
						r.push(`overfilled`);
					} else if (slave.buttImplant < 9) {
						r.push(`underfilled`);
					} else if (slave.buttImplant <= 5) {
						r.push(`deflated`);
					} else {
						r.push(`absurd`);
					}
				} else if (slave.buttImplantType === "advanced fillable") {
					if (slave.buttImplant > 8) {
						r.push(`overfilled`);
					} else if (slave.buttImplant < 5) {
						r.push(`underfilled`);
					} else if (slave.buttImplant <= 3) {
						r.push(`deflated`);
					} else {
						r.push(`massive`);
					}
				} else if (slave.buttImplantType === "fillable") {
					if (slave.buttImplant > 4) {
						r.push(`overfilled`);
					} else if (slave.buttImplant < 3) {
						r.push(`underfilled`);
					} else if (slave.buttImplant === 1) {
						r.push(`deflated`);
					} else {
						r.push(`massive`);
					}
				}
				if (slave.buttImplantType !== "normal") {
					r.push(`${slave.buttImplantType}`);
				}
				r.push(`butt implants.`);
				if (slave.buttImplant > 3 && slave.buttImplantType === "string") {
					r.push(App.UI.DOM.makeElement("span", "大型绳状植入物对奴隶的健康构成风险。", "yellow"));
				}
			}
			App.Events.addNode(el, r, "div");

			const surgeries = App.Medicine.Surgery.sizingProcedures.butt(slave, App.Medicine.Surgery.allSizingOptions(facilityControlledAspects));
			const surgeryLinks = surgeries.map(s => App.Medicine.Surgery.makeLink(s, refresh, cheat, facilityControlledAspects));
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(surgeryLinks), "choices");
			return el;
		}

		function asshole() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			r.push(`${He} has`);
			if (slave.anus === 0) {
				r.push(`a virgin asshole.`);
			} else if (slave.anus === 1) {
				r.push(`a tight asshole.`);
			} else if (slave.anus === 2) {
				r.push(`a loose asshole.`);
			} else if (slave.anus === 3) {
				r.push(`一个非常松弛的肛门。`);
			} else {
				r.push(`一个永久张开的肛门。`);
			}
			if (slave.anus > 3) {
				r.push(`${His} 的肛门括约肌可能需要手术修复。`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.RepairAnus(slave),
					refresh, cheat, facilityControlledAspects
				));
			} else if (V.surgeryUpgrade === 1 && slave.indentureRestrictions < 2) {
				if (slave.anus > 1) {
					r.push(`${His} 的肛门括约肌可能需要微手术 rejuvenation。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.TightenAnus(slave),
						refresh, cheat, facilityControlledAspects
					));
				} else if (slave.anus > 0) {
					r.push(`${His}的肛门相当窄，但可以收紧到未经使用的状态。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RestoreAnalVirginity(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}

			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function labia() {
			const el = new DocumentFragment();
			let r = [];
			let linkArray = [];
			if (slave.vagina > -1) {
				if (slave.labia === 0) {
					r.push(`${He} 阴唇很小。`);
				} else if (slave.labia === 1) {
					r.push(`${He} 有漂亮、明显的阴唇。`);
				} else if (slave.labia === 2) {
					r.push(`${He} 阴唇很大。`);
				} else if (slave.labia > 2) {
					r.push(`${He} 的阴唇极大。`);
				}
				if (slave.labia > 0) {
					if (slave.indentureRestrictions < 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Labiaplasty(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
				if (slave.labia < 3 && V.surgeryUpgrade === 1) {
					if (slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.IncreaseLabia(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
				App.Events.addNode(el, r, "div");
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				if (slave.dick === 0) {
					r = [];
					linkArray = [];
					r.push(`${He} has`);
					if (slave.clit === 0) {
						r.push(`a small clit`);
					} else if (slave.clit === 1) {
						r.push(`a big clit`);
					} else if (slave.clit === 2) {
						r.push(`a huge clit`);
					} else if (slave.clit > 2) {
						r.push(`an enormous clit`);
					}
					if (V.seeCircumcision === 1 && slave.foreskin > 0) {
						r.push(`with a hood.`);
					} else {
						r.push(r.pop() + `.`);
					}

					if (slave.clit > 0) {
						if (slave.indentureRestrictions < 2) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.ClitoralReduction(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					if (slave.clit < 3 && V.surgeryUpgrade === 1) {
						if (slave.indentureRestrictions < 1) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.ClitoralEnlargement(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					if (slave.foreskin > 0 && slave.clit > 0) {
						if (V.seeCircumcision === 1) {
							if (slave.indentureRestrictions < 2) {
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.RemoveClitHood(slave),
									refresh, cheat, facilityControlledAspects
								));
							}
						}
					}
					App.Events.addNode(el, r, "div");
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}
			}
			return el;
		}

		function fertility() {
			const el = new DocumentFragment();
			let r = [];
			let linkArray = [];

			if (slave.preg > -2 && slave.preg < 1 && (slave.ovaries !== 0 || slave.mpreg !== 0) && slave.pubertyXX === 0) {
				r.push(`${He}还没有来过${his}的第一次月经。`);
			} else if (slave.preg > -2 && slave.pregKnown === 0 && (slave.ovaries !== 0 || slave.mpreg !== 0)) {
				r.push(`${He} 的子宫功能正常。`);
			} else if (slave.preg <= -2 && (slave.ovaries !== 0 || slave.mpreg !== 0)) {
				r.push(`${He} 的子宫无法生育。`);
			}

			if (isFertile(slave, true) && !isMenstruating(slave) && slave.contraceptives === 0 && slave.pregKnown === 0) {
				linkArray.push(
					App.UI.DOM.passageLink(
						"Artificially inseminate",
						"Artificial Insemination"
					)
				);
			}

			if (slave.ovaries !== 0 || slave.mpreg !== 0) {
				if (slave.preg > -2 && slave.pregKnown === 0) {
					if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.Sterilize(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				} else if (slave.preg === -2) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RestoreFertility(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}

			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r = [];
				linkArray = [];
				if (slave.pubertyXX === 0) {
					r.push(`${He} has`);
					if (slave.eggType !== "human") {
						r.push(slave.eggType);
					}
					r.push(`有卵巢，但${his}还没有来过初潮。`);
				} else {
					r.push(`${He} has working`);
					if (slave.eggType !== "human") {
						r.push(slave.eggType);
					}
					r.push(`ovaries${(slave.mpreg) ? ` and a womb attached to ${his} rectum` : ``}.`);
				}

				if (slave.indentureRestrictions > 0) {
					App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
				} else {
					if (slave.ovaImplant !== OvaryImplantType.NONE) {
						switch (slave.ovaImplant) {
							case OvaryImplantType.FERTILITY:
								r.push(`它们附有生育植入物。`);
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.RemoveOvaImplant(slave),
									refresh, cheat, facilityControlledAspects
								));
								break;
							case OvaryImplantType.SYMPATHY:
								r.push(`她们通过植入物相连，并同步排卵。`);
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.RemoveOvaImplant(slave),
									refresh, cheat, facilityControlledAspects
								));
								break;
							case OvaryImplantType.ASEXUAL:
								r.push(`其中一个已被替换成用于自体受精的精子生产模拟装置。`);
						}
					} else {
						if (V.fertilityImplant === 1) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.FERTILITY),
								refresh, cheat, facilityControlledAspects
							));
						}
						if (V.sympatheticOvaries === 1) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.InstallOvaImplant(slave, OvaryImplantType.SYMPATHY),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					App.Events.addNode(el, r, "div");
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}

				if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
					r = [];
					linkArray = [];
					if (slave.ovaries === 1) {
						if (slave.preg > 0 && slave.pregKnown === 1) {
							linkArray.push(
								App.UI.DOM.disabledLink(
									"Oophorectomy",
									[`${His} 的卵巢和子宫在 ${he} 怀孕期间无法摘除。`]
								)
							);
						} else {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.Oophorectomy(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					if (slave.mpreg === 1) {
						if (slave.preg > 0 && slave.pregKnown === 1) {
							linkArray.push(
								App.UI.DOM.disabledLink(
									"移除肛交生殖器官",
									[`${His} 的肛门子宫在 ${he} 怀孕期间无法被移除。`]
								)
							);
						} else {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.RemoveMPreg(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					App.Events.addNode(el, r, "div");
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}

				if (V.seeExtreme === 1 && V.seeHyperPreg === 1 && V.seePreg !== 0 && V.permaPregImplant === 1) {
					r = [];
					linkArray = [];
					if (slave.assignment === Job.DAIRY && V.dairyPregSetting > 0) {
						r.push(`${His} 的子宫已经出租用于生育幼崽。`);
					} else if (slave.broodmother > 0) {
						r.push(`${He} 被制成了`);
						if (slave.broodmother > 1) {
							r.push(`hyper-`);
						}
						r.push(`broodmother.`);
						if (slave.womb?.length === 0) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.RemovePregGenerator(slave),
								refresh, cheat, facilityControlledAspects
							));
						} else {
							r.push(`${He}目前怀孕了，因此无法安全取出${his}的母巢植入体。`);
							if (slave.broodmother === 1 && slave.broodmotherFetuses === 1 && V.PGHack === 1) {
								// hack can be applied only one time, for type 1 broodmothers, and only if implant already present
								linkArray.push(App.Medicine.Surgery.makeLink(
									new App.Medicine.Surgery.Procedures.HackPregGenerator(slave),
									refresh, cheat, facilityControlledAspects
								));
							} else if (slave.broodmother === 1 && slave.broodmotherFetuses > 1) {
								r.push(`植入物固件已经调整过了。`);
							}
						}
					} else if (slave.indentureRestrictions > 0) {
						App.UI.DOM.appendNewElement("div", el, `${His} 的契约禁止选择性手术`, ["choices", "note"]);
					} else if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
						App.UI.DOM.appendNewElement("div", el, `${He} 免受极端手术`, ["choices", "note"]);
					} else if ((isFertile(slave, true) || (slave.preg > 0 && slave.pregKnown === 0)) && slave.ovaryAge <= 46) {
						r.push(`${He} 可以被培养成育母。`);
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ImplantPregGenerator(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else {
						r.push(`${His} 的身体无法支撑成为育母。`);
					}
					App.Events.addNode(el, r, "div");
					App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
				}
			}

			return el;
		}

		function sexDescription() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.dick === 0 && slave.vagina === -1) {
				r.push(`${He}是一个null，既没有阴茎也没有阴道。`);
			} else if (slave.dick !== 0) {
				r.push(`${He} has`);
				if (V.seeCircumcision === 1) {
					if (slave.foreskin === 0) {
						r.push(`a circumcised`);
					} else if (slave.foreskin >= 1) {
						r.push(`an uncircumcised`);
					}
				} else {
					r.push(`a`);
				}
				if (slave.vagina === -1) {
					r.push(`penis.`);
				} else if (slave.ovaries !== 0) {
					r.push(`penis and a`);
				} else if (slave.vagina !== -1) {
					r.push(`penis and`);
					if (slave.genes === "XY") {
						r.push(`an artificial`);
					} else {
						r.push(`a`);
					}
				}
			} else if (slave.dick === 0) {
				r.push(`${He} has a`);
			}

			if (slave.vagina > -1) {
				if (slave.vagina === 0) {
					r.push(`处女的小穴。`);
				} else if (slave.vagina === 1) {
					r.push(`tight pussy.`);
				} else if (slave.vagina === 2) {
					r.push(`used pussy.`);
				} else if (slave.vagina === 3) {
					r.push(`loose pussy.`);
				} else if (slave.vagina === 10) {
					r.push(`ruined cunt.`);
				} else {
					r.push(`gaping cunt.`);
				}
			}

			if (slave.dick !== 0 && (slave.ovaries !== 0 || slave.vagina !== -1)) {
				r.push(`可以移除其中任意一个，同时让 ${him} 保持性功能。`);
			}
			if (slave.vagina > -1 && V.seeExtreme === 1) {
				if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.VaginaRemoval(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}

			if (slave.indentureRestrictions < 1 && (slave.breedingMark !== 1 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
				if (slave.vagina === -1 && slave.dick !== 0) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.MaleToFemale(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.vagina === -1 && slave.dick === 0 && V.surgeryUpgrade === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.NoneToFemale(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.dick > 0 && V.seeExtreme === 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.ChopPenis(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
				if (slave.foreskin > 0 && slave.dick > 0) {
					if (slave.indentureRestrictions < 2) {
						if (V.seeCircumcision === 1) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.RemoveForeskin(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
						if (slave.foreskin - slave.dick > 0) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.ForeskinTuck(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
				}
			}

			if (slave.dick !== 0 && slave.vagina === -1 && V.surgeryUpgrade === 1) {
				if (slave.indentureRestrictions < 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Herm(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function extraSex() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.vagina > 3) {
				r.push(`${His}的阴道可能需要手术修复。`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.RepairVagina(slave),
					refresh, cheat, facilityControlledAspects
				));
			} else if (V.surgeryUpgrade === 1 && slave.indentureRestrictions < 2) {
				if (slave.vagina > 1) {
					r.push(`${His} 的阴道肌肉可能需要微手术 rejuvenation（复原）治疗。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.TightenVagina(slave),
						refresh, cheat, facilityControlledAspects
					));
				} else if (slave.vagina > 0) {
					r.push(`${His} 的阴道紧致程度堪比处女，而 ${his} 的处女膜甚至可以恢复。`);
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RestoreVirginity(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function balls() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.balls === 1) {
				r.push(`${His} 的睾丸已经退化，但 ${he} 确实有睾丸。严格来说。它们`);
			} else if (slave.balls > 1) {
				r.push(`${He} has testicles`);
			}
			if (slave.scrotum > 0) {
				r.push(`位于${his}的阴囊中。`);
			} else {
				if (slave.genes === "XY") {
					r.push(`已移至${his}腹部内，且${his}阴囊已被移除。`);
				} else {
					r.push(`植入到${his}的腹部内。`);
				}
			}
			if (slave.scrotum > 0) {
				if (slave.indentureRestrictions < 2) {
					if (slave.scrotum - slave.balls > 0) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.ScrotalTuck(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
				if (slave.indentureRestrictions < 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.RelocateBalls(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}
			if (V.seeExtreme === 1) {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.Geld(slave),
					refresh, cheat, facilityControlledAspects
				));
			}
			if (slave.ballType !== "sterile") {
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.ChemCastrate(slave),
					refresh, cheat, facilityControlledAspects
				));
			}

			if (slave.vasectomy === 1) {
				r.push(`${He}已经做了输精管结扎术，当${he}射精时只会射出空包弹${(slave.pubertyXY === 0 || slave.ballType === "sterile") ? `, or would, if ${he} were potent` : ``}.`);
				linkArray.push(App.Medicine.Surgery.makeLink(
					new App.Medicine.Surgery.Procedures.VasectomyUndo(slave),
					refresh, cheat, facilityControlledAspects
				));
			} else {
				if (slave.ballType === "sterile") {
					r.push(`${He} 的睾丸没有功能。`);
				} else {
					r.push(`${He} 的睾丸运作正常${(slave.pubertyXY === 0) ? `, though ${he} isn't potent` : ``}.`);
				}
				if (slave.indentureRestrictions < 1) {
					linkArray.push(App.Medicine.Surgery.makeLink(
						new App.Medicine.Surgery.Procedures.Vasectomy(slave),
						refresh, cheat, facilityControlledAspects
					));
				}
			}

			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}

		function prostate() {
			const el = new DocumentFragment();
			const r = [];
			const linkArray = [];
			if (slave.prostate) {
				r.push(`${He} has a`);
				if (slave.prostate > 2) {
					r.push(`hyperactive, ejaculation enhancing`);
				} else if (slave.prostate > 1) {
					r.push(`hyperactive`);
				} else {
					r.push(`normal`);
				}
				r.push(`prostate.`);
				if (slave.prostate >= 2 && V.prostateImplants === 1) {
					if (slave.prostate < 3) {
						if (slave.indentureRestrictions < 2) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.EjaculationBooster(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
					if (slave.prostate === 3) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveEjaculationBooster(slave),
							refresh, cheat, facilityControlledAspects
						));
					} else if (slave.prostate === 2) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EndPrecum(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				} else {
					if (slave.prostate > 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.EndPrecum(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
					if (slave.prostate < 2) {
						if (slave.indentureRestrictions < 2) {
							linkArray.push(App.Medicine.Surgery.makeLink(
								new App.Medicine.Surgery.Procedures.Precum(slave),
								refresh, cheat, facilityControlledAspects
							));
						}
					}
				}
				if (V.seeExtreme === 1) {
					if (slave.indentureRestrictions < 1) {
						linkArray.push(App.Medicine.Surgery.makeLink(
							new App.Medicine.Surgery.Procedures.RemoveProstate(slave),
							refresh, cheat, facilityControlledAspects
						));
					}
				}
			}

			App.Events.addNode(el, r, "div");
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray), "choices");
			return el;
		}
	}
};
