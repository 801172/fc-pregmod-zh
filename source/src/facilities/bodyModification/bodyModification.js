// cSpell:ignore unpierced

/**
 * UI for the Body Modification system/studio. Refreshes without refreshing the passage.
 * @param {FC.SlaveState} slave
 * @param {boolean} [cheat=false] if true, will hide scenes, prevent damage to slaves, and keep the player from being billed for mods.
 * @param {boolean} [disableLinks=false] if true, then we will disable any links that would lead out of the current passage
 */
App.UI.bodyModification = function(slave, cheat = false, disableLinks = false) {
	const container = document.createElement("span");
	container.id = "body-modification";
	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);
	let piercingLevel = 1;
	let modReaction = "";
	/** @type {string|0} */
	let tattooChoice = "";
	let scarApplied = false;
	let brandApplied = false;
	let degradation = 0;

	container.append(createPage());
	return container;

	function createPage() {
		const el = new DocumentFragment();
		if (!cheat) {
			App.Events.drawEventArt(el, slave, 'no clothing');
			el.append(intro());
			el.append(reaction());
		}
		el.append(piercings());
		el.append(tattoos());
		el.append(branding());
		el.append(scar());
		return el;
	}

	function intro() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", el, "Body Modification Studio");
		App.UI.DOM.appendNewElement("div", el, `${SlaveFullName(slave)}被绑在你身体改造工作室的桌子上。${He}完全任你摆布。`, "scene-intro");
		return el;
	}

	function reaction() {
		const el = new DocumentFragment();
		let r = [];
		if (brandApplied || degradation || scarApplied || modReaction) {
			if (slave.fuckdoll === 0) {
				if (canSee(slave)) {
					r.push(`天花板上有一面镜子，所以 ${he} 能看到`);
				} else {
					r.push(`${He} 看不见，所以 `);
					if (canHear(slave)) {
						r.push(`你小心地描述`);
					} else {
						r.push(`${he} 必须经由${himself}来感受`);
					}
				}
				r.push(`${his} new appearance.`);
			}
			if (brandApplied) {
				r.push(`烧焦的肉体气味弥漫在空气中。被烙上 <span class="health dec"> 的印记让 ${his} 的健康稍微受到了伤害。</span>`);
				healthDamage(slave, 10);
				brandApplied = false;
			}
			if (scarApplied) {
				if (V.scarTarget.local === "entire body") {
					switch (V.scarDesign.local) {
						case "burn":
							r.push(`你的目的不是留下独特的烙印形状，而是用明火在皮肤上留下永久疤痕。`);
							break;
						case "surgical":
							if (V.PC.skill.medicine >= 100) {
								r.push(`你的医术精湛绝伦，因此创造出弗兰肯斯坦的怪物是一件蓄意而成的艺术品。`);
							} else if (V.PC.skill.medicine > 0) {
								r.push(`你的医术正在进步，而弗兰肯斯坦式的效果让你想起自己最早的尝试。`);
							} else {
								r.push(`你确实用刀子狠狠砍了一通，但小心没让${him}流血过多。`);
							}
							break;
						default:
							r.push(`让全身留下疤痕的最佳办法，是用一把传统的好鞭子。${His}的身体满是交错纵横的`);
							if (hasAnyNaturalLimbs(slave)) {
								r.push(`lines, and ${his} `);
								if (getLimbCount(slave, piercingLevel) > 1) {
									r.push(`四肢在束缚中剧烈扭曲，以至于它们也`);
								} else {
									r.push(`唯一的一条肢体在束缚中剧烈扭动，以至于它也已经`);
								}
								r.push(`become scarred.`);
							} else {
								r.push(`lines.`);
							}
					}
					r.push(`无论你选择如何施加，在${his}身体上留下如此多的疤痕已经<span class="health dec">损害了${his}的健康。</span>`);
					healthDamage(slave, 20);
				} else {
					if (App.Medicine.Modification.scarRecord(slave)[V.scarTarget.local][V.scarDesign.local] > 0) {
						r.push(`这不是 ${he} 第一次留下这样的疤痕。`);
					}
					switch (V.scarDesign.local) {
						case "whip":
							r.push(`用鞭子精准击中单一部位并不容易。你精心安排蜡烛滴落在呜咽的 ${slave.slaveName} 身上来营造气氛，然后用迅速的一下引起了 ${his} 的注意`);
							if (canSee(slave)) {
								r.push(`wave`);
							} else if (canHear(slave)) {
								r.push(`crack`);
							} else {
								r.push(`tap`);
							}
							r.push(`鞭子的。你逐一小心地熄灭蜡烛，随手弹落热蜡。停顿片刻后，你准备留下你的印记。`);
							if (["penis", "vagina"].includes(V.scarTarget.local)) {
								if (slave.dick > 4 && V.seeDicks) {
									r.push(`${His} 的阴茎足够大，要打中并不太难，`);
								} else if (slave.dick > 0 && V.seeDicks) {
									r.push(`${His} 的鸡巴是个小得颇具挑战性的目标，`);
								} else {
									if (slave.clit > 0) {
										r.push(`${His}的阴蒂是一个难以瞄准的目标，`);
									} else {
										r.push(`${His} 的阴蒂是一个难以置信的小目标，`);
									}
								}
								r.push(`但结局从未有过悬念。尖端第一次就碰到了${his}最私密的地方，让${him}陷入彻底的痛苦。`);
							} else {
								r.push(`结局\t从未有过疑问。几鞭落下便使${him}陷入剧痛，${his}的身体不会让${him}忘记。`);
							}
							break;
						case "burn":
							r.push(`你的目标不是烙出某个品牌的独特形状，而是用明火永久毁损${his} ${V.scarTarget.local}的${slave.skin}皮肤。`);
							break;
						case "surgical":
							if (V.PC.skill.medicine >= 100) {
								r.push(`你的医术精湛绝伦，因此制造出这样一道伤疤是蓄意的羞辱之举。`);
							} else if (V.PC.skill.medicine > 0) {
								r.push(`你的医术正在进步，那道粗糙的疤痕让你想起自己最早的尝试。`);
							} else {
								r.push(`你确实用刀猛砍了${V.scarTarget.local}，但小心没让${him}失血而死。`);
							}
							break;
						default:
							r.push(`你有的是用于施加疤痕的变态和医疗工具。${His} ${slave.skin} ${V.scarTarget.local}正在大量出血。`);
					}

					r.push(`无论你选择如何实施，留下伤疤<span class="health dec">稍微损害了${his}的健康。</span>`);
					healthDamage(slave, 10);
				}
				r.push(`之后你用白色医用喷雾封住伤口。多亏了你的治疗药剂，${slave.slaveName} 没有感染风险，但为了形成明显的疤痕组织，你不得不隔绝空气，并尽可能拖延正常愈合。`);
				scarApplied = false;
			}
			if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
				if (degradation > 1) {
					if (degradation > 5) {
						if (slave.devotion <= 50 && slave.trust < -50) {
							r.push(`${He}对你把${him}弄得如此淫荡不堪的景象感到震惊。${He}<span class="gold">fears</span>因此更加畏惧你，但对你恐惧至极，以至于这并未影响${his}的顺从。`);
							slave.trust -= 10;
						} else if (slave.devotion <= 50) {
							r.push(`${He}对${him}被你弄成这副淫荡模样感到震惊。为此，${He}<span class="mediumorchid">憎恨</span>你，<span class="gold">惧怕</span>你。`);
							slave.devotion -= 10;
							slave.trust -= 10;
						} else {
							r.push(`${He}对${him}被你弄成这副淫荡模样感到震惊。然而，${he}对你的意志如此顺从，以至于${he}<span class="hotpink">接受</span>奴隶`);
							if (canSee(slave)) {
								r.push(`in the mirror`);
							} else {
								r.push(`${he} pictures`);
							}
							r.push(`就是${he}如今的身份。`);
							slave.devotion += 4;
						}
					} else {
						if (slave.devotion < -20 && slave.trust < 20) {
							r.push(`${He}<span class="gold">害怕</span>${he}违背${his}意愿被永久改变，但也害怕你对任何反对的反应，并压抑了${his}厌恶。`);
							slave.trust -= 5;
						} else if (slave.devotion < -20) {
							r.push(`${He}<span class="mediumorchid">愤怒</span>且<span class="gold">害怕</span>${he}违背${his}意愿被永久改变。`);
							slave.devotion -= 5;
							slave.trust -= 5;
						} else {
							r.push(`${He}因违背${his}的意愿被改造而感到悲伤。然而，${he}意识到${he}是奴隶，所以${he}<span class="hotpink">接受</span>你的工作。`);
							slave.devotion += 2;
						}
					}
					degradation = 0;
				}
				if (modReaction) {
					r.push(modReaction);
				}
			}
			modReaction = "";
		}
		App.Events.addNode(el, r, "p");
		return el;
	}

	function piercings() {
		const el = new DocumentFragment();
		let r = [];
		const piercingLocations = Object.keys(App.Data.Piercings);
		// DESCRIPTIONS
		App.UI.DOM.appendNewElement("h2", el, "Piercings");

		let pierced = false;
		let options = new App.UI.OptionsGroup();
		for (const piercing in slave.piercing) {
			if (slave.piercing[piercing].weight > 0) {
				const option = options.addOption(`${slave.piercing[piercing].weight === 1 ? 'L': 'H'} ${capFirstChar(piercing)} `, "desc", slave.piercing[piercing]);
				if (slave.piercing[piercing].desc) {
					option.addValue("默认值", "")
						.showTextBox({large:true});
				} else {
					option.addValue("Edit", " ")
						.addComment(App.Desc.piercing(slave, piercing));
				}
				pierced = true;
			}
		}
		const chastity = App.Desc.piercing(slave, "chastity");
		if (chastity) {
			options.addComment(chastity);
			pierced = true;
		}

		if (pierced) {
			App.UI.DOM.appendNewElement("div", el, `编写自定义内容时的提醒：奴隶代词通常使用阳性形式，并以“$”开头。文本中的“$His earlobes”会变成“Her earlobes”。`, "note");
		} else {
			options.addComment(`${His}光滑的${slave.skin}皮肤上完全没有穿孔。`);
		}
		el.append(options.render());

		// Apply piercings
		r.push(`Choose piercing style:`);
		const piercingLevelNames = new Map([
			["Remove", 0],
			["Light", 1],
			["Heavy", 2],
		]);
		let linkArray = [];
		for (const [title, num] of piercingLevelNames) {
			if (piercingLevel === num) {
				linkArray.push(App.UI.DOM.disabledLink(title, ["Currently selected"]));
			} else {
				linkArray.push(
					App.UI.DOM.link(
						title,
						() => {
							piercingLevel = num;
							refresh();
						}
					)
				);
			}
		}
		r.push(App.UI.DOM.generateLinksStrip(linkArray));
		App.Events.addNode(el, r, "div");
		r = [];

		// Determine parts that cannot be pierced
		let validPiercingLocations;

		if (piercingLevel === 0) { // Sometimes a piercing winds up in a place that is no longer valid. Make sure players can always remove an existing piercing.
			validPiercingLocations = Array.from(piercingLocations);
		} else {
			validPiercingLocations = [];
			for (const location of piercingLocations) {
				const locationData = App.Data.Piercings[location];
				if (locationData.hasOwnProperty("requirements") && !locationData.requirements(slave)) {
					continue;
				} else {
					validPiercingLocations.push(location);
				}
			}
		}

		if (piercingLevel === 0) {
			r.push(`Remove piercings from:`);
		} else if (piercingLevel === 1) {
			r.push(`Lightly pierce ${his}:`);
		} else if (piercingLevel === 2) {
			r.push(`Heavily pierce ${his}:`);
		}
		// Entire body
		linkArray = [];
		linkArray.push(
			App.UI.DOM.link(
				"Entire body",
				() => {
					for (const location of validPiercingLocations) {
						if (slave.piercing[location].weight !== piercingLevel) {
							modReaction += App.Medicine.Modification.setPiercing(slave, location, piercingLevel);
							billPiercing();
							if (piercingLevel > 1) {
								degradation += 1;
							}
						}
					}
					refresh();
				}
			)
		);

		// Each individual piercing
		for (const location of validPiercingLocations) {
			if (slave.piercing[location].weight !== piercingLevel) {
				linkArray.push(
					App.UI.DOM.link(
						capFirstChar(location),
						() => {
							modReaction = App.Medicine.Modification.setPiercing(slave, location, piercingLevel);
							billPiercing();
							if (piercingLevel > 1) {
								degradation += 1;
							}
							refresh();
						}
					)
				);
			}
		}
		r.push(App.UI.DOM.generateLinksStrip(linkArray));
		App.Events.addNode(el, r, "div");
		options = new App.UI.OptionsGroup();
		if (slave.piercing.genitals.weight) {
			options.addOption(`智能振动器用于${his}的生殖器穿刺`, "smart", slave.piercing.genitals)
				.addValue("Installed", true).on().addCallback(() => billSP())
				.addValue("Empty", false).off();
		}
		el.append(options.render());
		return el;
	}

	function tattoos() {
		const el = new DocumentFragment();
		let r = [];
		let noTats;
		const tattooLocations = new Map([
			["shoulder", "shoulders"],
			["lips", "lips"],
			["breast", "boobs"],
			["upper arm", "arms"],
			["back", "back"],
			["lower back", "stamp"],
			["buttock", "butt"],
			["vagina", "vagina"],
			["dick", "dick"],
			["anus", "anus"],
			["leg", "legs"]
		]);
		// DESCRIPTIONS
		App.UI.DOM.appendNewElement("h2", el, "Tattoos");

		for (let name of tattooLocations.keys()) {
			name = (name === "leg") ? "thigh" : name; // Leg/thigh is a weird naming exception for now.
			const desc = App.Desc.tattoo(slave, name);
			if (desc) {
				r.push(App.UI.DOM.makeElement("div", desc));
			}
		}
		if (r.length === 0) {
			r.push(App.UI.DOM.makeElement("div", `${His}光滑的${slave.skin}皮肤上完全没有痕迹。`));
			noTats = true;
		}
		App.Events.addNode(el, r);
		r = [];

		el.append(analBleachRemoval());

		// Apply tattoos
		r.push(`选择纹身风格：`);
		const tattooChoiceNames = new Set([
			"tribal patterns",
			"flowers",
			"counting",
			"advertisements",
			"rude words",
			"degradation",
			"Asian art",
			"scenes",
			"bovine patterns",
			"permanent makeup",
			"sacrilege",
			"sacrament",
			"possessive",
			"paternalist",
		]);
		if (slave.vaginaTat === 0) {
			tattooChoiceNames.add("lewd crest");
		}
		if (slave.anusTat === 0) {
			tattooChoiceNames.add("bleached");
		}
		const sortedTattooChoiceNames = Array.from(tattooChoiceNames).sort((a, b) => a > b ? 1 : -1);
		let linkArray = [];
		for (const style of sortedTattooChoiceNames) {
			if (tattooChoice === style) {
				linkArray.push(App.UI.DOM.disabledLink(capFirstChar(style), ["Currently selected"]));
			} else {
				linkArray.push(
					App.UI.DOM.link(
						capFirstChar(style),
						() => {
							tattooChoice = style;
							refresh();
						}
					)
				);
			}
		}
		if (!noTats) {
			linkArray.push(
				App.UI.DOM.link(
					"Remove a tattoo",
					() => {
						tattooChoice = 0;
						refresh();
					}
				)
			);
		}
		r.push(App.UI.DOM.generateLinksStrip(linkArray));
		App.Events.addNode(el, r, "div");
		r = [];

		// Determine parts that cannot be marked
		let validTattooLocations;
		if (tattooChoice === "bleached") {
			validTattooLocations = ["anus"];
		} else if (tattooChoice === "permanent makeup") {
			validTattooLocations = ["lips"];
		} else if (tattooChoice === "lewd crest") {
			validTattooLocations = ["vagina"];
		} else {
			validTattooLocations = Array.from(tattooLocations.keys());
			if (!hasAnyNaturalArms(slave)) {
				removeTattooLocation("upper arm");
			}
			if (!hasAnyNaturalArms(slave)) {
				removeTattooLocation("thigh");
			}

			if (slave.dick === 0 || tattooChoice === "scenes") {
				removeTattooLocation("dick");
			}
			if (tattooChoice === "scenes") {
				removeTattooLocation("lips");
			}
			if ((tattooChoice === "Asian art" || tattooChoice === "scenes") || slave.anusTat === "bleached") { // leave existing bleached anus alone
				removeTattooLocation("anus");
			}
		}

		function removeTattooLocation(location) {
			const index = validTattooLocations.indexOf(location);
			validTattooLocations.splice(index, 1);
		}

		if (tattooChoice === 0) {
			r.push(`擦去${his}上的墨水：`);
		} else if (tattooChoice === "counting") {
			r.push(`将 ${his} 次性经历计入 ${his}：`);
		} else if (tattooChoice === "bleached") {
			r.push(`Bleach ${his}:`);
		} else if (tattooChoice) {
			r.push(`将 ${tattooChoice} 添加到 ${his}：`);
		}
		// Entire body
		linkArray = [];
		if (tattooChoice !== undefined && validTattooLocations.length > 1) {
			linkArray.push(
				App.UI.DOM.link(
					"Entire body",
					() => {
						for (const location of validTattooLocations) {
							if (slave[`${location}tattoo`] !== tattooChoice) {
								applyTat(location, tattooChoice);
							}
						}
						refresh();
					}
				)
			);
		}
		// Each individual tattoo
		for (const location of validTattooLocations) {
			if (slave[`${tattooLocations.get(location)}纹身`] !== tattooChoice) {
				linkArray.push(
					App.UI.DOM.link(
						capFirstChar(location),
						() => {
							applyTat(location, tattooChoice);
							refresh();
						}
					)
				);
			}
		}
		r.push(App.UI.DOM.generateLinksStrip(linkArray));
		App.Events.addNode(el, r, "div");

		el.append(oddTattoos());

		const customEl = document.createElement("div");
		customEl.id = "custom-el";
		App.UI.DOM.appendNewElement("div", customEl, App.UI.DOM.link(
			"显示自定义纹身位置",
			() => {
				jQuery("#custom-el").empty().append(customTats());
			}
		), ['indent']);
		if (V.cheatMode && cheat) { // check both cheat gates so it does not show in SG.
			const options = new App.UI.OptionsGroup();
			options.addOption("Breeding mark", "breedingMark", slave)
				.addValue("On", 1).on()
				.addValue("Off", 0).off();
			el.append(options.render());
		}
		el.append(customEl);

		return el;

		function applyTat(location, style) {
			modReaction += App.Medicine.Modification.setTattoo(slave, tattooLocations.get(location), style, cheat);
			if (!["flowers", "paternalist", "tribal patterns", 0].includes(style)) {
				degradation += 1;
			}
		}

		function analBleachRemoval() {
			const frag = new DocumentFragment();
			let linkArray = [];
			let r = [];

			if (slave.anusTat === "bleached") {
				linkArray.push(
					App.UI.DOM.link(
						"Unbleach anus",
						() => {
							tattooChoice = 0;
							modReaction += App.Medicine.Modification.setTattoo(slave, "anus", tattooChoice, cheat);
							refresh();
						}
					)
				);
			}
			r.push(App.UI.DOM.generateLinksStrip(linkArray));
			App.Events.addNode(frag, r, "div");
			return frag;
		}

		function oddTattoos() {
			const frag = new DocumentFragment();
			let linkArray = [];
			let r = [];

			// Has tat, display option to remove
			if (slave.bellyTat !== 0) {
				r.push(`${His}的肚脐上纹着${slave.bellyTat}。`);
				linkArray.push(
					App.UI.DOM.link(
						"Remove tattoos",
						() => {
							tattooChoice = 0;
							modReaction += App.Medicine.Modification.setTattoo(slave, "belly", tattooChoice, cheat);
							refresh();
						}
					)
				);
			}

			if (slave.belly >= 10000 && slave.bellyPreg < 450000 && slave.bellyFluid < 5000) {
				if (slave.bellyTat === 0) {
					const bellyTats = new Map([
						["Heart", "a heart"],
						["Star", "a star"],
						["Butterfly", "a butterfly"],
					]);
					r.push(`${He} 没有肚脐纹身。`);
					for (const [title, value] of bellyTats) {
						linkArray.push(
							App.UI.DOM.link(
								title,
								() => {
									tattooChoice = value;
									modReaction += App.Medicine.Modification.setTattoo(slave, "belly", tattooChoice, cheat);
									refresh();
								}
							)
						);
					}
				}
			} else if (slave.bellyPreg >= 450000) {
				r.push(`${His}的腹部又大又紧，足以成为以肚脐为中心的纹身的合适画布，但${his}的胎群太活跃，针无法施作。`);
			} else if (slave.bellyFluid >= 10000) {
				r.push(`${His} 的腹部又大又绷，足够当作以肚脐为重点的纹身画布，但按压 ${his} 的肚子很可能会迫使 ${him} 把里面的东西排出来。`);
			} else {
				r.push(`${His} 的中段不够大，不适合作为以肚脐为重点的纹身画布。`);
			}
			r.push(App.UI.DOM.generateLinksStrip(linkArray));
			App.Events.addNode(frag, r, "div");

			r = [];
			linkArray = [];
			if (slave.birthsTat === -1) {
				r.push(`让${him}每次${he}分娩时都接受纹身。`);
				linkArray.push(
					App.UI.DOM.link(
						"Begin keeping track",
						() => {
							slave.birthsTat = 0;
							refresh();
						}
					)
				);
			} else {
				if (slave.birthsTat > 0) {
					if (slave.birthsTat > 1) {
						r.push(`${He}的${his}腹部上有一系列${num(slave.birthsTat)}个婴儿形状的纹身；每一个都对应一次成功的`);
						if (slave.pregKnown === 1) {
							r.push(`怀孕，以及针对 ${his} 当前怀孕的临时一项。`);
						} else {
							r.push(`pregnancy.`);
						}
					} else {
						r.push(`${He}有一个婴儿形状的纹身${(slave.pregKnown === 1) ? `, and one temporary one,` : ``} adorning ${his} 胃里。`);
					}
					linkArray.push(
						App.UI.DOM.link(
							"Remove tattoos",
							() => {
								slave.birthsTat = -1;
								billMod();
								refresh();
							}
						)
					);
				} else if (slave.birthsTat === 0) {
					if (slave.pregKnown === 1) {
						r.push(`${He} 有一个婴儿形状的临时纹身，装饰着${his}的腹部。`);
						linkArray.push(
							App.UI.DOM.link(
								"Remove it",
								() => {
									slave.birthsTat = -1;
									refresh();
								}
							)
						);
					} else {
						r.push(`${He} 被安排每次 ${he} 分娩时都纹上一个纹身。`);
						linkArray.push(
							App.UI.DOM.link(
								"取消",
								() => {
									slave.birthsTat = -1;
									refresh();
								}
							)
						);
					}
				}
				if (slave.birthsTat !== slave.counter.births) {
					linkArray.push(
						App.UI.DOM.link(
							`添加纹身以对应（总）生育次数（${slave.counter.births}）`,
							() => {
								slave.birthsTat = slave.counter.births;
								billMod();
								refresh();
							}
						)
					);
				}
				if (slave.birthsTat > 1) {
					r.push(`Remove some marks:`);
					r.push(
						App.UI.DOM.makeTextBox(
							0,
							v => {
								if (slave.birthsTat > v) {
									slave.birthsTat -= v;
									if (v) {
										billMod();
									}
								}
								refresh();
							},
							true
						)
					);
				}
			}
			r.push(App.UI.DOM.generateLinksStrip(linkArray));
			App.Events.addNode(frag, r, "div");

			r = [];
			linkArray = [];
			if (slave.abortionTat === -1) {
				r.push(`让${him}为${he}的每次堕胎或流产纹一个纹身。`);
				linkArray.push(
					App.UI.DOM.link(
						"Begin keeping track",
						() => {
							slave.abortionTat = 0;
							refresh();
						}
					)
				);
			} else {
				if (slave.abortionTat > 0) {
					if (slave.abortionTat > 1) {
						r.push(`${He} 有一系列 ${num(slave.abortionTat)} 被划掉的婴儿形纹身${(slave.pregKnown === 1) ? `, and one uncrossed one,` : ``} adorning ${his} 胃里。`);
					} else {
						r.push(`${He} 有一个被划掉的婴儿形状纹身${(slave.pregKnown === 1) ? `, and one uncrossed one,` : ``} adorning ${his} 胃里。`);
					}
					linkArray.push(
						App.UI.DOM.link(
							"Remove tattoos",
							() => {
								slave.abortionTat = -1;
								billMod();
								refresh();
							}
						)
					);
				} else if (slave.abortionTat === 0) {
					if (slave.pregKnown === 1) {
						r.push(`${He} 有一个婴儿形状的临时纹身，装饰着${his}的腹部。`);
						linkArray.push(
							App.UI.DOM.link(
								"Remove it",
								() => {
									slave.abortionTat = -1;
									refresh();
								}
							)
						);
					} else {
						r.push(`每次${he}堕胎或流产时，${He}都安排要纹一个纹身。`);
						linkArray.push(
							App.UI.DOM.link(
								"取消",
								() => {
									slave.abortionTat = -1;
									refresh();
								}
							)
						);
					}
				}
				if (slave.abortionTat !== slave.counter.abortions + slave.counter.miscarriages) {
					linkArray.push(
						App.UI.DOM.link(
							`添加相匹配的纹身（总计）流产/小产（${slave.counter.abortions + slave.counter.miscarriages}）`,
							() => {
								slave.abortionTat = slave.counter.abortions + slave.counter.miscarriages;
								billMod();
								refresh();
							}
						)
					);
				}
				if (slave.abortionTat > 1) {
					r.push(`Remove some marks:`);
					r.push(
						App.UI.DOM.makeTextBox(
							0,
							v => {
								if (slave.abortionTat > v) {
									slave.abortionTat -= v;
									if (v) {
										billMod();
									}
								}
								refresh();
							},
							true
						)
					);
				}
			}

			r.push(App.UI.DOM.generateLinksStrip(linkArray));
			App.Events.addNode(frag, r, "div");
			return frag;
		}

		function customTats() {
			const frag = new DocumentFragment();
			App.UI.DOM.appendNewElement("h3", frag, "Custom Tattoos");
			const r = [];
			for (const location of validTattooLocations) {
				const varName = tattooLocations.get(location);
				if (varName) {
					r.push(App.UI.DOM.makeElement("div", `${capFirstChar(location)}: `));
					r.push(
						App.UI.DOM.makeElement(
							"div",
							App.UI.DOM.makeTextBox(
								slave[`${varName}Tat`],
								(v) => {
									modReaction += App.Medicine.Modification.setTattoo(slave, varName, v, cheat);
									refresh();
								}
							)
						)
					);
				}
			}

			r.push(App.UI.DOM.makeElement("div", `Custom: `));
			r.push(
				App.UI.DOM.makeElement(
					"div",
					App.UI.DOM.makeTextBox(
						slave.custom.tattoo,
						(v) => {
							slave.custom.tattoo = v;
							billMod();
							refresh();
						}
					)
				)
			);
			App.Events.addNode(frag, r, "div", "grid-2columns-auto");
			if (slave.custom.tattoo !== "") {
				frag.append(
					App.UI.DOM.link(
						"Remove custom Tattoo",
						() => {
							slave.custom.tattoo = "";
							billMod();
							refresh();
						}
					)
				);
			}
			return frag;
		}
	}

	function branding() {
		const el = new DocumentFragment();
		const selection = document.createElement("span");
		selection.id = "brand-selection";
		selection.append(brand());
		el.append(selection);

		if (slave.breedingMark === 1 && (V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
			const r = [];
			r.push(`${He}的${his}下腹有一处精致的纹身，暗示${he}天生就是用来生育的。`);
			r.push(
				App.UI.DOM.link(
					"Remove it",
					() => {
						slave.breedingMark = 0;
						refresh();
					}
				)
			);
			App.Events.addNode(el, r, "div");
		}
		return el;
	}

	function scar() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", el, "Scars");
		let r = [];
		const bodyPartData = App.Data.Slave.body.get(V.scarTarget.local);

		for (const scarLocation in App.Medicine.Modification.scarRecord(slave)) {
			const scarDiv = document.createElement("div");
			scarDiv.append(`${His} ${scarLocation}上标有${App.Desc.expandScarString(slave, scarLocation)}： `);
			scarDiv.append(
				App.UI.DOM.link(
					"Remove Scar",
					() => {
						scarApplied = false;
						App.Medicine.Modification.removeAllScars(slave, scarLocation);
						billSurgery();
						degradation -= 10;
						refresh();
					}
				)
			);
			r.push(scarDiv);
		}
		if (r.length > 0) {
			App.Events.addNode(el, r, "div");
		} else {
			App.UI.DOM.appendNewElement("div", el, `${His}的皮肤没有疤痕。`);
		}

		el.append(App.UI.scarSelect("local", slave, cheat));
		r = [];
		if (["exotic", "menacing"].includes(V.scarDesign.local) && !V.scarTarget.local.endsWith("cheek")) {
			r.push(`"${capFirstChar(V.scarDesign.local)}" 伤疤只能施加在脸颊上。`);
		} else if (bodyPartData && bodyPartData.isPair) {
			r.push(`选择要留疤的一侧。`);
		} else {
			if (App.Medicine.Modification.scarRecord(slave).hasOwnProperty(V.scarTarget.local)) {
				if (App.Medicine.Modification.scarRecord(slave)[V.scarTarget.local][V.scarDesign.local]) {
					r.push(`${He}的${his} ${V.scarTarget.local}上已经有${V.scarDesign.local}道疤痕了。你可以让情况变得更糟。`);
				} else {
					// check how much scarring is on this part
					const scarTotalValue = (Object.values(App.Medicine.Modification.scarRecord(slave)[V.scarTarget.local])).reduce((a, b) => a + b, 0);
					if (scarTotalValue) {
						r.push(`那会是在${his} ${V.scarTarget.local}上不断增多的伤疤中再添一种新伤疤。奴隶的生活总是可能更糟。`);
					}
				}
			}
			r.push(
				App.UI.DOM.link(
					"Scar",
					() => {
						let scarArray;
						if (V.scarTarget.local === "entire body" && V.scarDesign.local.includes("whip")) {
							// Special case for whipping scene, produces two kinds of scars
							App.Medicine.Modification.addScourged(slave);
						} else {
							// Normal entire body scarring
							if (V.scarTarget.local === "entire body") {
								scarArray = ["left breast", "right breast", "back", "lower back", "left buttock",
									"right buttock", "left upper arm", "right upper arm", "left thigh", "right thigh"];
							} else { // Single scar
								scarArray = [V.scarTarget.local];
							}
							for (const scar of scarArray) {
								App.Medicine.Modification.addScar(slave, scar, V.scarDesign.local);
								degradation += 10;
							}
						}
						billMod();
						scarApplied = true;
						degradation += 10;
						refresh();
					}
				)
			);
			r.push(`带着 ${V.scarDesign.local} 在 ${V.scarTarget.local}${(App.Medicine.Modification.scarRecord(slave)[V.scarTarget.local]) ? `, 叠加到已有的疤痕上？` : `.`}`);
		}
		App.Events.addNode(el, r, "div");

		return el;
	}

	function brand() {
		const el = new DocumentFragment();
		let p = document.createElement('p');
		let div = document.createElement('div');
		const bodyPartData = App.Data.Slave.body.get(V.brandTarget.local);

		App.UI.DOM.appendNewElement("h2", el, "Branding");

		const brands = App.Medicine.Modification.brandRecord(slave);
		for (const brandPlace in brands) {
			div = document.createElement('div');
			div.append(`${His} ${brandPlace}被标记为${brands[brandPlace]}`);
			if (brands[brandPlace] === V.brandDesign.official) {
				div.append(`, your `);
				if (disableLinks) {
					div.append("official brand");
				} else {
					div.append(App.UI.DOM.passageLink("official brand", "Universal Rules"));
				}
			}
			div.append(": ");
			div.append(
				App.UI.DOM.link(
					"Remove Brand",
					() => {
						if (!cheat) {
							brandApplied = false;
							billSurgery();
							degradation -= 10;
						}
						App.Medicine.Modification.removeBrand(slave, brandPlace);
						refresh();
					},
				)
			);
			p.append(div);
		}

		if (jQuery.isEmptyObject(brands)) {
			App.UI.DOM.appendNewElement("div", p, `${His} 的皮肤没有痕迹。`);
		}

		if (!(Object.values(brands).includes(V.brandDesign.official)) && !cheat) {
			div = document.createElement('div');
			div.append(`${He} lacks your `);
			if (disableLinks) {
				div.append("official brand");
			} else {
				div.append(App.UI.DOM.passageLink("official brand", "Universal Rules"));
			}
			div.append(`, ${V.brandDesign.official}.`);
			p.append(div);
		}

		el.append(p);
		el.append(App.UI.brandSelect("local", slave, cheat));

		p = document.createElement('p');


		if (brands[V.brandTarget.local] === V.brandDesign.local) {
			p.append(`${He}已经把${V.brandDesign.local}放在${his}的${V.brandTarget.local}上了。`);
		} else if (bodyPartData && bodyPartData.isPair) {
			p.append(`选择要烙印的一侧。`);
		} else {
			p.append(
				App.UI.DOM.link(
					"Brand",
					() => {
						if (!cheat) {
							brandApplied = true;
							billMod();
							degradation += 10;
						}
						App.Medicine.Modification.addBrand(slave, V.brandTarget.local, V.brandDesign.local);
						refresh();
					},
				)
			);
			p.append(`和${V.brandDesign.local}一起在${V.brandTarget.local}上`);
			if (brands[V.brandTarget.local]) {
				p.append(`, covering the "${brands[V.brandTarget.local]}" that is already there? `);
			} else {
				p.append(`. `);
			}
			App.UI.DOM.appendNewElement("span", p, `烙印会略微降低${his}的美貌，但可能慢慢提升你的声望。`, "note");
		}
		el.append(p);
		return el;
	}

	function refresh() {
		jQuery("#body-modification").empty().append(createPage());
	}

	function billPiercing() {
		if (!cheat) {
			cashX(forceNeg(V.modCost), "slaveMod", slave);
		}
	}

	function billSP() {
		if (!cheat) {
			cashX(forceNeg(V.SPcost), "slaveMod", slave);
		}
	}

	function billMod() {
		if (!cheat) {
			cashX(forceNeg(V.modCost), "slaveMod", slave);
		}
	}

	function billSurgery() {
		if (!cheat) {
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
		}
	}
};
/**
 * UI for the Body Modification system/studio. Refreshes without refreshing the passage.
 * @param {"local"|"official"} category
 * @param {FC.SlaveState} [slave]
 * @param {boolean} [cheat] if true, will hide scenes, prevent damage to slaves, and keep the player from being billed for mods.
 * @returns {DocumentFragment}
 */
App.UI.brandSelect = function(category, slave, cheat = false) {
	const el = new DocumentFragment();
	let r = [];
	const isOfficial = category === "official";

	r.push(`使用<strong>${V.brandDesign[category]}</strong>，或选择其他品牌：`);
	r.push(symbolOptions("personal"));
	App.Events.addNode(el, r, "div");
	r = [];

	r.push(symbolBlock("dirtyWord"));
	r.push(symbolBlock("genitalSymbol"));
	r.push(symbolBlock("silhouettes"));
	r.push(symbolBlock("FS"));
	App.Events.addNode(el, r, "div");
	r = [];

	r.push(`或者自行设计：`);
	r.push(
		App.UI.DOM.makeTextBox(
			V.brandDesign[category],
			v => {
				V.brandDesign[category] = v;
				App.UI.reload();
			},
		)
	);
	App.Events.addNode(el, r, "div");
	r = [];

	App.UI.DOM.appendNewElement("div", el, "选择烙印部位：");
	if (category === "local") {
		r.push(App.UI.bodyPartSelector(V.brandTarget, "local", slave));
	} else {
		r.push(
			App.UI.DOM.makeElement("div", `欢迎新奴隶的一种方式是给他们烙印。你希望将这些烙印施加在什么地方？`),
			App.UI.bodyPartSelector(V.brandTarget, "primary", true)
		);
		const bodyPartRoot = App.UI.bodyPartRoot(V.brandTarget.primary);
		const bodyPartData = App.Data.Slave.body.get(bodyPartRoot);
		if (bodyPartData && (bodyPartData).hasOwnProperty("requirements")) {
			r.push(`奴隶身上可能缺少 <strong>${V.brandTarget.primary}</strong>。请选择一个备用项，以备其不可用：当前备用为 <strong>${V.brandTarget.secondary}</strong>：`);
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(App.UI.bodyPartSelector(V.brandTarget, "secondary", false));
		}
	}

	App.Events.addNode(el, r, "div");
	return el;

	function symbolBlock(brandList) {
		const div = document.createElement('div');
		div.classList.add("choices");
		div.append(symbolOptions(brandList));
		return div;
	}

	function symbolOptions(brandList) {
		const list = App.Medicine.Modification.Brands[brandList];
		const sortedKeys = Object.keys(list).sort((a, b) => list[a].displayName > list[b].displayName ? 1 : -1);
		const linkArray = [];
		for (const brand of sortedKeys) {
			const frag = new DocumentFragment();
			if (!cheat && list[brand].hasOwnProperty("requirements")) {
				if (!isOfficial && !list[brand].requirements(slave)) {
					continue;
				}
			}
			if (brandList === "FS") {
				App.UI.DOM.appendNewElement("span", frag, "FS ", "note");
			}
			frag.append(
				App.UI.DOM.link(
					list[brand].displayName,
					() => {
						V.brandDesign[category] = check(brand);
						App.UI.reload();
					}
				)
			);
			linkArray.push(frag);
		}
		return App.UI.DOM.generateLinksStrip(linkArray);
	}

	function check(brand) {
		switch (brand) {
			case "a big helping of your favorite food":
				return "a big helping of " + V.PC.refreshment;
			default:
				return brand;
		}
	}
};

/**
 * @param {"local"|"official"} category
 * @param {FC.SlaveState} [slave]
 * @param {boolean} [cheat] if true, will hide scenes, prevent damage to slaves, and keep the player from being billed for mods.
 * @returns {DocumentFragment}
 */
App.UI.scarSelect = function(category, slave, cheat = false) {
	const el = new DocumentFragment();
	let r = [];
	r.push(`使用<strong>${V.scarDesign.local}</strong>，或选择其他伤疤：`);
	const scarTypes = new Set([
		"whip",
		"burn",
		"surgical",
		"menacing",
		"exotic"
	]); // Other common scars might be battle scars or c-Section, but it makes little sense to include them here
	let linkArray = [];
	for (const scarType of scarTypes) {
		linkArray.push(
			App.UI.DOM.link(
				capFirstChar(scarType),
				() => {
					V.scarDesign.local = scarType;
					App.UI.reload();
				}
			)
		);
	}
	r.push(App.UI.DOM.generateLinksStrip(linkArray));
	App.Events.addNode(el, r, "div");

	r = [];
	r.push(`Or design your own:`);
	r.push(
		App.UI.DOM.makeTextBox(
			V.scarDesign.local,
			(v) => {
				V.scarDesign.local = v;
				App.UI.reload();
			}
		)
	);
	App.Events.addNode(el, r, "div");

	r = [];
	r.push(`选择留疤部位：`);
	if (category === "local") {
		r.push(App.UI.bodyPartSelector(V.scarTarget, "local", slave));
	} else {
		r.push(
			App.UI.DOM.makeElement("div", `对新奴隶的一种“欢迎”方式是给他们留下伤疤。你想把这样的伤疤留在哪里？`),
			App.UI.bodyPartSelector(V.scarTarget, "primary", true)
		);
		const bodyPartRoot = App.UI.bodyPartRoot(V.scarTarget.primary);
		const bodyPartData = App.Data.Slave.body.get(bodyPartRoot);
		if (bodyPartData && bodyPartData.hasOwnProperty("requirements")) {
			r.push(`奴隶身上可能缺少 <strong>${V.scarTarget.primary}</strong>。请选择一个备用项，以备其不可用：当前备用为 <strong>${V.scarTarget.secondary}</strong>：`);
			App.Events.addNode(el, r, "div");
			r = [];
			r.push(App.UI.bodyPartSelector(V.scarTarget, "secondary", false));
		}
	}
	App.Events.addNode(el, r, "div");
	return el;
};

/**
 *
 * @param {object} variable
 * @param {string} property
 * @param {boolean | FC.SlaveState} selector false means missing limbs. True means no missing limbs. Slave state checks the slave.
 * @returns {HTMLElement}
 */
App.UI.bodyPartSelector = function(variable, property, selector) {
	let el = document.createElement("div");
	const links = {
		head: [],
		torso: [],
		arms: [],
		legs: [],
	};

	const makeLink = (bodyKey, bodyObj) => {
		links[bodyObj.category].push(
			App.UI.DOM.link(
				capFirstChar(bodyKey),
				() => {
					variable[property] = bodyKey;
					App.UI.reload();
				}
			)
		);
	};
	for (const [bodyKey, bodyObj] of App.Data.Slave.body) {
		if (selector === true) { // Always show all parts
			makeLink(bodyKey, bodyObj);
		} else if (selector === false) { // Looking for a backup slot for every slave, hide all parts that could be amputated
			if (!bodyObj.hasOwnProperty("requirements")) {
				makeLink(bodyKey, bodyObj);
			}
		} else if (!(bodyObj.hasOwnProperty("requirements")) || bodyObj.requirements(selector)) { // We have an actual slave here, run the check on them
			makeLink(bodyKey, bodyObj);
		}
	}
	for (const category in links) {
		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(links[category]), "choices");
	}

	// Choose a side
	const bodyPartData = App.Data.Slave.body.get(variable[property]);
	if (bodyPartData && bodyPartData.isPair) {
		const linkArray = [];
		for (const side of ["left", "right"]) {
			linkArray.push(App.UI.DOM.link(capFirstChar(side), () => {
				variable[property] = `${side} ${variable[property]}`;
				App.UI.reload();
			}));
		}
		App.UI.DOM.appendNewElement("div", el, "Side: ", "indent")
			.append(App.UI.DOM.generateLinksStrip(linkArray));
	}

	let div = document.createElement('div');
	div.append(`Or a custom site: `);
	div.append(
		App.UI.DOM.makeTextBox(
			variable[property],
			v => {
				variable[property] = v;
				App.UI.reload();
			},
		)
	);
	el.append(div);

	return el;
};

/**
 * Find the root of a string that may start with "left" or "right"
 * @param {string} bodyPart
 * @returns {string}
 */
App.UI.bodyPartRoot = function(bodyPart) {
	if (bodyPart.startsWith("left")) {
		bodyPart = (bodyPart.replace(/left /g, ""));
	} else if (bodyPart.startsWith("right")) {
		bodyPart = (bodyPart.replace(/right /g, ""));
	}
	return bodyPart;
};
