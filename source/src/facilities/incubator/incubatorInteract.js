App.UI.incubator = function() {
	V.nextButton = "Back to Main";
	V.nextLink = "Main";
	V.returnTo = "Incubator";
	App.UI.StoryCaption.encyclopedia = "The Incubation Facility";
	let incubator = App.Entity.facilities.incubator;
	const tankMultiplier = [1, 5, 10, 20, 100, 500];

	const el = new DocumentFragment();
	let childrenReserved;
	const incubatorNameCaps = capFirstChar(V.incubator.name);

	const introDiv = App.UI.DOM.appendNewElement("div", el, intro());

	const showPC = (V.PC.pregKnown === 1 &&
		(!FutureSocieties.isActive('FSRestart') ||
			V.eugenicsFullControl === 1 ||
			(V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE)
		));
	const mothersContent = App.UI.DOM.makeElement('span', mothers());
	const pcContent = App.UI.DOM.makeElement('span', PC());
	const tanksContent = App.UI.DOM.makeElement('span', tankBabies());
	const settingsContent = App.UI.DOM.makeElement('span', tankSettings());

	const tabBar = new App.UI.Tabs.TabBar("Incubator");
	tabBar.addTab("Mothers", "mothers", mothersContent);
	if (showPC) {
		tabBar.addTab("你", "pc", pcContent);
	}
	tabBar.addTab("Tanks", "tanks", tanksContent);
	tabBar.addTab("Default Settings", "settings", settingsContent);
	el.append(tabBar.render());

	introDiv.after(release()); // run me late.

	return el;

	/**
	 * @returns {DocumentFragment}
	 */
	function intro() {
		const el = new DocumentFragment();
		let r = [];
		let tankBulkOptions = [];
		let price;
		const incubatorSlaves = tankSlaveCount();
		const freeTanks = V.incubator.capacity - incubatorSlaves;
		const reservedChildren = FetusGlobalReserveCount("incubator");
		el.append(App.UI.DOM.makeElement("h1", incubatorNameCaps));

		r.push(`${incubatorNameCaps}是一间干净而寒冷的大厅，设计用于排列槽罐及其相连的监控系统。`);

		if (incubatorSlaves > 2 && (incubatorSlaves > freeTanks / 2 || (incubatorSlaves > 11 && incubatorSlaves > freeTanks / 3))) {
			r.push(`这里使用得很充分。运转中的槽罐发出的嗡嗡声弥漫在空气中。`);
		} else if (incubatorSlaves > 0) {
			r.push(`它几乎未被使用；大多数储罐都处于闲置状态。`);
		} else {
			r.push(`它空荡而安静。`);
			r.push(
				choice(
					"Decommission the incubator",
					() => {
						App.Facilities.Incubator.init('decommission');
					},
					"Main"
				)
			);
		}
		App.Events.addNode(el, r, "div", ["scene-intro"]);

		const tankP = document.createElement("p");
		r = [];
		r.push(`它能够供养${num(V.incubator.capacity)}名孩子${(V.incubator.capacity > 1) ? "ren" : ""}成长。`);
		if (incubatorSlaves === 1) {
			r.push(`目前有1个罐`);
		} else {
			r.push(`目前有${num(incubatorSlaves)}个储罐`);
		}
		r.push(`在 ${V.incubator.name} 中使用。`);
		App.Events.addNode(tankP, r, "div");

		for (const multiplier of tankMultiplier) {
			const price = Math.trunc((60000 * multiplier) * V.upgradeMultiplierArcology);
			tankBulkOptions.push(
				App.UI.DOM.link(
					`x${multiplier}`,
					() => {
						cashX(-price, "capEx");
						V.incubator.capacity += multiplier;
					},
					[], passage()
				)
			);
		}
		price = Math.trunc(60000 * V.upgradeMultiplierArcology);
		App.UI.DOM.appendNewElement("div", tankP, `添加一个坦克需要花费 ${cashFormat(price)}，并会增加维护费。 `).append(App.UI.DOM.generateLinksStrip(tankBulkOptions));

		const empty = freeTanks - reservedChildren;
		if (empty > 0) {
			tankBulkOptions = [];
			for (const multiplier of tankMultiplier) {
				const price = Math.trunc((10000 * multiplier) * V.upgradeMultiplierArcology);
				if (empty >= multiplier && V.incubator.capacity - multiplier > 0) {
					tankBulkOptions.push(
						App.UI.DOM.link(
							`x${multiplier}`,
							() => {
								cashX(-price, "capEx");
								V.incubator.capacity -= multiplier;
							},
							[], passage()
						)
					);
				}
			}
			price = Math.trunc(10000 * V.upgradeMultiplierArcology);
			App.UI.DOM.appendNewElement("div", tankP, `目前有 ${empty} 个培育舱为空。${(V.incubator.capacity !== 1) ? ` Removing a tank costs ${cashFormat(price)} and will reduce upkeep.` : ``} `).append(App.UI.DOM.generateLinksStrip(tankBulkOptions));
		}

		if (freeTanks === 0) {
			tankP.append(`目前所有培养舱都被正在发育的孩子们占用了。`);
		}

		el.append(tankP);

		/* Bulk or individual release */
		let section = document.createElement("p");
		if (V.incubator.bulkRelease === 1) {
			section.append(`获释的孩子将批量处理，不会得到个别关注。`);
			section.append(
				App.UI.DOM.link(
					`Individual release`,
					() => {
						V.incubator.bulkRelease = 0;
						refresh();
					}
				)
			);
		} else {
			section.append(`获释的孩子们将由您亲自过目。 `);
			section.append(
				App.UI.DOM.link(
					`Bulk release`,
					() => {
						V.incubator.bulkRelease = 1;
						refresh();
					}
				)
			);
		}
		el.append(section);

		return el;

		function refresh() {
			jQuery(introDiv).empty().append(intro());
		}
	}

	function mothers() {
		const el = new DocumentFragment();
		let r = [];
		let eligibility = 0;
		let linkArray;
		const reservedChildren = FetusGlobalReserveCount("incubator");
		const incubatorSlaves = tankSlaveCount();
		const freeTanks = V.incubator.capacity - incubatorSlaves;
		r.push(`预留一名符合条件的待产母亲的孩子，使其出生后放入罐中。在${num(V.incubator.capacity)}个罐中，${num(freeTanks)}`);
		if (freeTanks === 1) {
			r.push(`is`);
		} else {
			r.push(`are`);
		}
		r.push(`空置的。其中，${num(reservedChildren)}`);
		if (reservedChildren === 1) {
			r.push(`tank is`);
		} else {
			r.push(`tanks are`);
		}
		r.push(`reserved.`);
		App.Events.addNode(el, r, "div");

		const sortingOptions = new Map([
			["Name", "data-name"],
			["Reserved Incubator Spots", "data-reserved-spots"],
			["Pregnancy Week", "data-preg-week"],
			["Number of Children", "data-preg-count"],
		]);

		if (slaveCount() > 0) {
			/**
			 * @param {Map<string, string>} sortingOptions
			 */
			const sortingBarFunc = function(sortingOptions) {
				const el = new DocumentFragment();
				App.UI.DOM.appendNewElement("span", el, "Sorting: ", ["note"]);
				const linkArray = [];
				for (const [title, attr] of sortingOptions) {
					if (V.sortIncubatorList === title) {
						linkArray.push(App.UI.DOM.makeElement("span", title, ["bold"]));
					} else {
						linkArray.push(
							App.UI.DOM.link(
								title,
								() => {
									V.sortIncubatorList = title;
									sortBy(attr);
									jQuery(sortingBar).empty().append(sortingBarFunc(sortingOptions));
								}
							)
						);
					}
				}
				el.append(App.UI.DOM.generateLinksStrip(linkArray));
				return el;
			};

			const sortingBar = document.createElement("div");
			sortingBar.classList.add("border-bottom");

			V.sortIncubatorList = V.sortIncubatorList || 'Unsorted';
			sortingBar.append(sortingBarFunc(sortingOptions));
			el.append(sortingBar);
		}

		const qlIncubator = document.createElement("div");
		for (const slave of getSlaves().values()) {
			if (slave.preg > 0 && slave.pregKnown === 1 && slave.eggType === "human") {
				const r = [];
				const reserveDisallowed = (slave.assignment === Job.DAIRY && V.dairyPregSetting > 0) || slave.assignment === Job.AGENT || slave.assignment === Job.AGENTPARTNER;
				if (!reserveDisallowed) {
					const {
						His, his
					} = getPronouns(slave);
					const freeTanks = V.incubator.capacity - incubatorSlaves;
					const WL = slave.womb.length;
					const reservedIncubator = WombReserveCount(slave, "incubator");
					const reservedNursery = WombReserveCount(slave, "nursery");
					const momEl = document.createElement("p");
					momEl.id = "slave-" + slave.ID;
					momEl.classList.add("possible");

					momEl.setAttribute("data-preg-count", slave.womb.length.toString());
					momEl.setAttribute("data-reserved-spots", reservedIncubator.toString());
					momEl.setAttribute("data-preg-week", slave.pregWeek.toString());
					momEl.setAttribute("data-name", SlaveFullName(slave));

					linkArray = [];
					const choices = document.createElement("div");
					choices.classList.add("choices");
					r.push(App.UI.DOM.slaveDescriptionDialog(slave));
					r.push(`为 ${slave.pregWeek} ${(slave.pregWeek === 1) ? `week` : `weeks`} pregnant with`);
					if (slave.pregSource === SID.GENERIC || slave.preg <= 5) {
						r.push(`someone's${(slave.preg <= 5) ? `, 不过现在判断是谁的还为时过早,` : ``}`);
					} else if (slave.pregSource === SID.PC) {
						r.push(`your`);
					} else if (slave.pregSource === SID.CITIZEN) {
						r.push(`a citizen's`);
					} else if (slave.pregSource === SID.FORMERMASTER) {
						r.push(`your Master's`);
					} else if (slave.pregSource === SID.ARCOWNER) {
						r.push(`另一位弧塔拥有者的`);
					} else if (slave.pregSource === SID.CLIENT) {
						r.push(`your client's`);
					} else if (slave.pregSource === SID.ELITE) {
						r.push(`社会精英的`);
					} else if (slave.pregSource === SID.LAB) {
						r.push(`the lab's`);
					} else if (slave.pregSource === SID.FUTA) {
						r.push(`the Futanari Sisters'`);
					} else {
						const father = getSlave(slave.pregSource);
						if (father) {
							r.push(`${father.slaveName}'s`);
						} else if (WL === 1) {
							r.push("a");
						}
					}
					if (WL > 1) {
						r.push(`${WL} babies.`);
					} else {
						r.push(`baby.`);
					}

					if (reservedIncubator > 0) {
						childrenReserved = 1;
						if (WL === 1) {
							r.push(`${His} child`);
						} else if (reservedIncubator < WL) {
							r.push(`${reservedIncubator} ${his} 个孩子的`);
						} else if (WL === 2) {
							r.push(`${his} 个孩子都`);
						} else {
							r.push(`${his}名儿童中的全部${reservedIncubator}名`);
						}
						r.push(`将被放入 ${V.incubator.name}。`);
						if ((reservedIncubator + reservedNursery < WL) && (reservedChildren < freeTanks)) {
							if (V.pregnancyMonitoringUpgrade === 1) {
								linkArray.push(
									App.UI.DOM.link(
										`Inspect pregnancy`,
										() => {
											V.temp.AS = slave.ID;
										},
										[],
										`Analyze Pregnancy`
									)
								);
							}
							linkArray.push(
								App.UI.DOM.link(
									`Keep another child`,
									() => {
										WombAddToGenericReserve(slave, 'incubator', 1);
										refresh();
									}
								)
							);
							if (reservedIncubator > 0) {
								linkArray.push(
									App.UI.DOM.link(
										`Keep one less child`,
										() => {
											WombCleanGenericReserve(slave, 'incubator', 1);
											refresh();
										}
									)
								);
							}
							if (reservedIncubator > 1) {
								linkArray.push(
									App.UI.DOM.link(
										`不留下 ${his} 的任何孩子`,
										() => {
											WombCleanGenericReserve(slave, 'incubator', 9999);
											refresh();
										}
									)
								);
							}
							if ((reservedChildren + WL - reservedIncubator) <= freeTanks) {
								linkArray.push(
									App.UI.DOM.link(
										`留下 ${his} 其余的孩子们`,
										() => {
											WombAddToGenericReserve(slave, 'incubator', 9999);
											refresh();
										}
									)
								);
							}
						} else if ((reservedIncubator === WL) || (reservedChildren === freeTanks) || (reservedIncubator + reservedNursery === WL)) {
							if (V.pregnancyMonitoringUpgrade === 1) {
								linkArray.push(
									App.UI.DOM.link(
										`Inspect pregnancy`,
										() => {
											V.temp.AS = slave.ID;
										},
										[],
										`Analyze Pregnancy`
									)
								);
							}
							linkArray.push(
								App.UI.DOM.link(
									`Keep one less child`,
									() => {
										WombCleanGenericReserve(slave, 'incubator', 1);
										refresh();
									}
								)
							);
							if (reservedIncubator > 1) {
								linkArray.push(
									App.UI.DOM.link(
										`不留下 ${his} 的任何孩子`,
										() => {
											WombCleanGenericReserve(slave, 'incubator', 9999);
											refresh();
										}
									)
								);
							}
						}
					} else if (reservedChildren < freeTanks) {
						if (WL - reservedNursery === 0) {
							r.push(App.UI.DOM.makeElement("span", `${His}孩子们已被预留给${V.nurseryName}。`, "note"));
							if (V.pregnancyMonitoringUpgrade === 1) {
								linkArray.push(
									App.UI.DOM.link(
										`Inspect pregnancy`,
										() => {
											V.temp.AS = slave.ID;
										},
										[],
										`Analyze Pregnancy`
									)
								);
							}
							linkArray.push(
								App.UI.DOM.link(
									`改为把${his} ${((WL > 1) ? "children" : "child")}留在这里`,
									() => {
										WombChangeReserveType(slave, 'nursery', 'incubator');
										refresh();
									}
								)
							);
						} else {
							r.push(`你有`);
							if (freeTanks === 1) {
								r.push(`一个可用的 <span class="lime"> 老化槽。</span>`);
							} else {
								r.push(`<span class="lime"> 可用的老化罐。</span>`);
							}
							if (V.pregnancyMonitoringUpgrade === 1) {
								if (V.pregnancyMonitoringUpgrade === 1) {
									linkArray.push(
										App.UI.DOM.link(
											`Inspect pregnancy`,
											() => {
												V.temp.AS = slave.ID;
											},
											[],
											`Analyze Pregnancy`
										)
									);
								}
							}
							linkArray.push(
								App.UI.DOM.link(
									`留下 ${(WL > 1) ? "a" : "the"} 的孩子`,
									() => {
										WombAddToGenericReserve(slave, 'incubator', 1);
										refresh();
									}
								)
							);
							if ((WL > 1) && (reservedChildren + WL - reservedIncubator) <= freeTanks) {
								linkArray.push(
									App.UI.DOM.link(
										`留下 ${his} 的所有孩子`,
										() => {
											WombAddToGenericReserve(slave, 'incubator', 9999);
											refresh();
										}
									)
								);
							}
						}
					} else if (reservedChildren === freeTanks) {
						if (V.pregnancyMonitoringUpgrade === 1) {
							linkArray.push(
								App.UI.DOM.link(
									`Inspect pregnancy`,
									() => {
										V.temp.AS = slave.ID;
									},
									[],
									`Analyze Pregnancy`
								)
							);
						}
						const noRoom = new DocumentFragment();
						noRoom.append(`你有 `);
						App.UI.DOM.appendNewElement("span", noRoom, `没有空间留给${his}的后代。`, ["red"]);
						linkArray.push(noRoom);
					}
					eligibility = 1;

					App.Events.addNode(momEl, r, "div");
					choices.append(App.UI.DOM.generateLinksStrip(linkArray));
					momEl.append(choices);
					qlIncubator.append(momEl);
				}
			}
		}
		sortByPreviousSort();
		el.append(qlIncubator);
		if (eligibility === 0) {
			App.UI.DOM.appendNewElement("div", el, `你没有怀有合格孩子的怀孕奴隶。`, ["note"]);
		}

		if (reservedChildren !== 0 || childrenReserved === 1) { // the oops I made it go negative somehow button
			App.UI.DOM.appendNewElement(
				"div",
				el,
				App.UI.DOM.link(
					"清除所有预留的孩子",
					() => {
						for (const slave of getSlaves().values()) {
							if (WombReserveCount(slave, "incubator") !== 0) {
								WombCleanGenericReserve(slave, 'incubator', 9999);
							}
						}
						WombCleanGenericReserve(V.PC, 'incubator', 9999);
						refresh();
					}
				)
			);
		}
		return el;

		function refresh() {
			jQuery(mothersContent).empty().append(mothers());
			jQuery(pcContent).empty().append(PC());
			jQuery(introDiv).empty().append(intro());
			jQuery(tanksContent).empty().append(tankBabies());
		}

		function sortBy(attrName) {
			let sortedIncubatorPossibles = $(qlIncubator).children('p.possible').detach();
			sortedIncubatorPossibles = sortDomObjects(sortedIncubatorPossibles, attrName);
			$(sortedIncubatorPossibles).appendTo(qlIncubator);
		}

		function sortByPreviousSort() {
			const sortAttr = sortingOptions.get(V.sortIncubatorList);
			if (sortAttr) {
				sortBy(sortAttr);
			}
		}
	}

	function PC() {
		const el = new DocumentFragment();
		if (!showPC) {
			return el;
		}

		let r = [];
		let linkArray = [];
		const reservedChildren = FetusGlobalReserveCount("incubator");
		const incubatorSlaves = tankSlaveCount();
		const freeTanks = V.incubator.capacity - incubatorSlaves;
		const WL = V.PC.womb.length;
		const reservedIncubator = WombReserveCount(V.PC, "incubator");
		const reservedNursery = WombReserveCount(V.PC, "nursery");
		r.push(`${num(V.incubator.capacity)} 辆坦克中，${num(freeTanks)}`);
		if (freeTanks === 1) {
			r.push(`is`);
		} else {
			r.push(`are`);
		}
		r.push(`空置的。其中，${num(reservedChildren)}`);
		if (reservedChildren === 1) {
			r.push(`tank is`);
		} else {
			r.push(`tanks are`);
		}
		r.push(`reserved.`);
		App.Events.addNode(el, r, "div");
		r = [];
		r.push(App.UI.DOM.makeElement("span", `你是 ${V.PC.pregWeek} ${(V.PC.pregWeek === 1) ? `week` : `weeks`} pregnant`, ["pink", "bold"]));
		if (WL === 1) {
			r.push(`with a baby.`);
		} else {
			r.push(`with ${pregNumberName(WL, 2)}.`);
		}

		if (reservedChildren < freeTanks) {
			if (freeTanks === 1) {
				r.push(`并有一个<span class="lime">可用的陈化罐。</span>`);
			} else {
				r.push(`并有<span class="lime">${freeTanks - reservedChildren}个可用的老化罐。</span>`);
			}
		} else if (reservedChildren >= freeTanks) {
			r.push(`而<span class='red'>已经没有空间容纳你的后代了。</span>`);
		}

		if (V.pregnancyMonitoringUpgrade === 1) {
			r.push(
				App.UI.DOM.link(
					`Inspect pregnancy`,
					() => { },
					[],
					`Analyze PC Pregnancy`
				)
			);
		}

		App.Events.addNode(el, r, "div");
		r = [];

		let choices = document.createElement("div");
		choices.classList.add("choices");
		if (reservedIncubator > 0) {
			childrenReserved = 1;
			if (WL === 1) {
				r.push(`Your child is `);
			} else if (reservedIncubator < WL) {
				r.push(`你的孩子中有${reservedIncubator}个是 `);
			} else if (WL === 2) {
				r.push(`你的两个孩子都`);
			} else {
				r.push(`你的${reservedIncubator}个孩子都`);
			}
			r.push(`已为${V.incubator.name}预留`);
		}
		App.Events.addNode(el, r, "div");
		r = [];

		if (reservedChildren < freeTanks) {
			if (WL - reservedNursery === 0) {
				r.push(
					App.UI.DOM.makeElement(
						"span",
						`你的 ${(WL === 1) ? `child is` : `children are`} already reserved for ${V.nurseryName}`,
						["note"]
					)
				);
				linkArray.push(
					App.UI.DOM.link(
						`Keep your ${(WL === 1) ? `child` : `children`} here instead`,
						() => {
							WombChangeReserveType(V.PC, 'nursery', 'incubator');
							refresh();
						}
					)
				);
			} else {
				linkArray.push(
					App.UI.DOM.link(
						`请将 ${(WL > 1) ? reservedIncubator > 0 ? `another` : `a` : `your`} child`,
						() => {
							WombAddToGenericReserve(V.PC, 'incubator', 1);
							refresh();
						}
					)
				);

				const availableChildren = reservedChildren + WL - reservedIncubator;
				if (WL > 1 && (availableChildren <= freeTanks)) {
					linkArray.push(
						App.UI.DOM.link(
							`留下你其余的孩子们`,
							() => {
								WombAddToGenericReserve(V.PC, 'incubator', 9999);
								refresh();
							}
						)
					);
				}
			}
			choices.append(App.UI.DOM.generateLinksStrip(linkArray));
			el.append(choices);
		}

		App.Events.addNode(el, r, "div");

		choices = document.createElement("div");
		choices.classList.add("choices");
		linkArray = [];
		if (reservedIncubator > 0) {
			linkArray.push(
				App.UI.DOM.link(
					`Keep one less child`,
					() => {
						WombCleanGenericReserve(V.PC, 'incubator', 1);
						refresh();
					}
				)
			);
		}
		if (reservedIncubator > 1) {
			linkArray.push(
				App.UI.DOM.link(
					`不留下你的任何孩子`,
					() => {
						WombCleanGenericReserve(V.PC, 'incubator', 9999);
						refresh();
					}
				)
			);
		}

		choices.append(App.UI.DOM.generateLinksStrip(linkArray));
		el.append(choices);

		return el;

		function refresh() {
			jQuery(mothersContent).empty().append(mothers());
			jQuery(pcContent).empty().append(PC());
			jQuery(introDiv).empty().append(intro());
			jQuery(tanksContent).empty().append(tankBabies());
		}
	}

	function tankBabies() {
		const el = new DocumentFragment();
		let row;
		let linkArray;
		const reservedChildren = FetusGlobalReserveCount("incubator");
		const incubatorSlaves = tankSlaveCount();
		if (incubatorSlaves > 0) {
			App.UI.DOM.appendNewElement("h2", el, `${V.incubator.name}中的儿童`);

			for (const tank of getTankSlaves().values()) {
				const p = document.createElement("p");
				p.classList.add("card");
				let r = [];
				const {
					He, His,
					he, him, his
				} = getPronouns(tank);
				r.push(App.UI.DOM.makeElement("span", SlaveFullName(tank), ["pink"]));
				r.push(`occupies this tank.`);
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`${He} is a`);
					if (tank.genes === "XX") {
						r.push(`female`);
					} else {
						r.push(`male`);
					}
					r.push(`拥有 ${tank.race} 血统，${App.Desc.eyesColor(tank)}，${tank.hColor} 色头发和 ${tank.skin} 色皮肤。鉴于 ${his} 的出身，${he} 被视为 ${tank.nationality}。`);
				} else {
					r.push(`${He} appears to be`);
					if (tank.genes === "XX") {
						r.push(`a natural girl,`);
					} else {
						r.push(`a natural boy,`);
					}
					r.push(`with ${tank.hColor}`);
					if (getBestVision(tank) !== 0) {
						r.push(`头发和${App.Desc.eyesColor(tank)}。`);
					} else {
						r.push(`头发。${He} 很可能会失明。`);
					}
				}
				if (tank.preg > 0) {
					r.push(`<span class="red">警告！对象可能怀孕！可能出现意外生长！</span>`);
				}
				r.push(`统计预测表明，${he}一旦获释，身高将在${heightToEitherUnit(tank.height + random(-5, 5))}左右。${he}很可能是`);
				if (tank.weight <= 30 && tank.weight >= -30) {
					r.push(`处于健康体重并且`);
				} else if (tank.weight >= 31 && tank.weight <= 95) {
					r.push(`quite overweight and`);
				} else if (tank.weight >= 96) {
					r.push(`very overweight and`);
				} else if (tank.weight <= -31 && tank.weight >= -95) {
					r.push(`quite thin and`);
				} else if (tank.weight <= -96) {
					r.push(`very thin and`);
				}
				if (tank.muscles <= 5 && tank.muscles >= -5) {
					r.push(`肌肉发育正常。`);
				} else if (tank.muscles >= 6 && tank.muscles <= 30) {
					r.push(`quite toned.`);
				} else if (tank.muscles >= 31 && tank.muscles <= 95) {
					r.push(`quite muscular.`);
				} else if (tank.muscles >= 96) {
					r.push(`有着强壮的肌肉。`);
				} else if (tank.muscles <= -6 && tank.muscles >= -30) {
					r.push(`quite weak.`);
				} else if (tank.muscles <= -31 && tank.muscles >= -95) {
					r.push(`very weak.`);
				} else if (tank.muscles <= -96) {
					r.push(`extremely weak.`);
				}
				r.push(`${His}的乳房预计会是`);
				if (tank.boobs <= 299) {
					r.push(`of small size,`);
				} else if (tank.boobs <= 799) {
					r.push(`of normal size,`);
				} else if (tank.boobs <= 1799) {
					r.push(`of generous size,`);
				} else if (tank.boobs <= 3249) {
					r.push(`of incredible size,`);
				} else {
					r.push(`of humongous size,`);
				}
				r.push(`而${his}的后部将会`);
				if (tank.butt <= 1) {
					r.push(`flat.`);
				} else if (tank.butt <= 3) {
					r.push(`a healthy size.`);
				} else if (tank.butt <= 6) {
					r.push(`quite impressive.`);
				} else if (tank.butt <= 9) {
					r.push(`very impressive.`);
				} else {
					r.push(`immense.`);
				}
				if (tank.dick > 0) {
					if (tank.dick <= 3) {
						r.push(`最新分析报告称${his}的阴茎最终会处于平均水平左右`);
					} else if (tank.dick >= 4 && tank.dick <= 6) {
						r.push(`最新分析报告称，${his}的阴茎最终将高于平均水平`);
					} else if (tank.dick >= 7 && tank.dick <= 9) {
						r.push(`最新分析报告称，${his}的阴茎最终将远超平均水平`);
					} else {
						r.push(`最新分析报告称${his}的阴茎最终会大得惊人`);
					}
				}
				if (tank.balls > 0) {
					if (tank.balls <= 3) {
						r.push(`而${his}的睾丸会达到正常大小。`);
					} else if (tank.balls >= 4 && tank.balls <= 6) {
						r.push(`而且${his}的睾丸会大得惊人。`);
					} else if (tank.balls >= 7 && tank.balls <= 9) {
						r.push(`而${his}的睾丸会变得相当可观。`);
					} else {
						r.push(`而${his}的睾丸会变得巨大无比。`);
					}
				}
				if (tank.pubertyXX === 1 && tank.ovaries === 1) {
					r.push(`扫描仪报告：${his} 的子宫处于可受孕状态。`);
				} else {
					r.push(`扫描仪报告 ${he} 不具备生育能力，`);
					if (tank.pubertyXX === 0) {
						r.push(`因为${he}尚未进入青春期。`);
					} else {
						r.push(`因为${his}的子宫似乎是不育的。`);
					}
				}
				if (tank.incubatorSettings.pregAdaptation === 1) {
					r.push(`有探针和管子插在 ${his} 的生殖器官内，以便 ${V.incubator.name} 对其进行操作。`);
					const safeCC = (tank.pregAdaptation - 5) * 2000;
					if (safeCC > 300000) {
						/* Some bigger size descriptions may be unreachable by normal game mechanics, so they are here just in case.*/
						r.push(`${His}臃肿的形态看起来更像一个过度充气、由${his}腹部过度拉伸的皮肤制成的沙滩球，${his}相对瘦小的身体附着在其一侧。如今${He}已完全被它支配。这一过程已经走得太远，因此${his}的身体已无法维持腹部作为腹腔一部分的形态。如今${his}的皮肤、组织和肌肉已被拉伸到足以让${his}的腹部突破任何身体界限向外膨胀，看起来更像是附着在${his}身体上的附属物，而不是身体的一部分。`);
					} else if (safeCC > 150000) {
						r.push(`${His}的身体看起来几乎呈球形，因插入${his}体内的刺激囊而怪异地膨胀起来。孵化器不断在${him}内部维持高压，迫使${his}的器官移位，并拉伸皮肤、组织和肌肉。甚至${his}的胸部也被迫成为${his}腹部顶部的一部分，被内部压倒性的体积向前推挤。`);
					} else if (safeCC > 75000) {
						r.push(`${His} 的肚子已经大得堪比一位即将生下五胞胎的女人。内部的孵化器探针施加的压力让它阵阵搏动。`);
					} else if (safeCC > 45000) {
						r.push(`${His}的肚子在当前状态下，放在一个即将生下三胞胎的女人身上会显得正常。但在${his}仍在发育的身体上，就完全不同寻常了。`);
					} else if (safeCC > 30000) {
						r.push(`${His} 的肚子看起来像是怀了足月的双胞胎，随时要分娩。`);
					} else if (safeCC > 15000) {
						r.push(`${His} 的肚子已经达到了足月妊娠的大小。`);
					} else if (safeCC > 10000) {
						r.push(`${His}的肚子已胀到足月妊娠般大小；皮肤因绷紧而泛着光泽。`);
					} else if (safeCC > 5000) {
						r.push(`${His}的肚子像怀孕中期；可扩张囊袋的胀缩顶动着孵化器探针，使其微微起伏。`);
					} else if (safeCC > 1500) {
						r.push(`${His}的腹部微微鼓起，并随着${his}刺激的节奏有规律地膨胀和收缩，因为孵化器正使其探针上的可膨胀囊袋在${his}体腔内充气与放气。施以正确的血清后，这应能让${his}腹部的皮肤、组织和肌肉得到拉伸，从而更好地承受胎儿生长造成的内脏移位。`);
					}
				}
				App.Events.addNode(p, r, "div");
				if (tank.incubatorSettings.growTime <= 0) {
					appendRow(p, `${He}已准备好从${his}罐中释放。`);
				} else {
					const weekDisplay = Math.ceil(tank.incubatorSettings.growTime / incubator.upgrade('speed'));
					appendRow(p, `${His} 的成长目前正在加速。${He} 大约会在 ${weekDisplay} ${(weekDisplay > 1) ? `weeks` : `week`}.`);
				}

				if (tank.tankBaby !== 3) {
					r = [];
					r.push(`培养舱正在向${him}灌输基本生活和性技能，不过${he}被释放时仍会非常天真且缺乏经验。`);
					if (tank.tankBaby === 2) {
						r.push(`${his}的灌输大部分内容都是把世界描绘成一个可怕的地方，如果${he}不服从${his}主人，等待${him}的就只有恐怖。`);
					} else {
						r.push(`${his}的灌输大部分内容都是把世界描绘成一个美好之地，前提是${he}无条件忠于并绝对信任${his}的主人。`);
					}
					App.Events.addNode(p, r, "div");
				} else {
					appendRow(p, `罐体让${him}成为脑死亡的躯壳，完全依靠生命维持系统。`);
				}


				if (incubator.upgrade('weight') === 1) {
					if (tank.incubatorSettings.weight === 1) {
						appendRow(p, `${His}的体重没有得到妥善管理，虽然节省了开支，但很可能导致体重过度增加。`);
					} else if (tank.incubatorSettings.weight === 2) {
						appendRow(p, `${His} 的体重正被小心管理；${he}将在健康体重时被释放。`);
					} else if (tank.incubatorSettings.weight === 0) {
						appendRow(p, `体重管理系统离线；${he}可能会营养不良。`);
					}
				}
				if (incubator.upgrade('muscles') === 1) {
					if (tank.incubatorSettings.muscles === 2) {
						appendRow(p, `${His} 力量值被刻意设定得高于推荐水平；${he} 很可能肌肉过于发达。`);
					} else if (tank.incubatorSettings.muscles === 1) {
						appendRow(p, `${His} 的肌肉组织正受到精心调控；${he} 获释时将拥有接近正常的力量。`);
					} else if (tank.incubatorSettings.muscles === 0) {
						appendRow(p, `力量管理系统已离线；${he}获释时可能会极度虚弱。`);
					}
				}
				if (incubator.upgrade('growthStims') === 1) {
					if (tank.incubatorSettings.growthStims === 2) {
						appendRow(p, `${He}正被注射高于推荐剂量的兴奋剂；${he}可能会比预期高得多。`);
					} else if (tank.incubatorSettings.growthStims === 1) {
						appendRow(p, `${He}被注射了推荐剂量的兴奋剂；${he}将长到${his}预期完全身高。`);
					} else if (tank.incubatorSettings.growthStims === 0) {
						appendRow(p, `生长刺激剂注射系统已离线；${he}将正常发育。`);
					}
				}
				if (incubator.upgrade('reproduction') === 1) {
					if (tank.incubatorSettings.reproduction === 2) {
						appendRow(p, `${His} 的激素水平被刻意设定得高于建议值；${his} 的生殖系统很可能过度活跃。`);
					} else if (tank.incubatorSettings.reproduction === 1) {
						appendRow(p, `${His} 的激素水平正被精心调控；${he} 将被释放，且生殖器官功能完好。`);
					} else if (tank.incubatorSettings.reproduction === 0) {
						appendRow(p, `生殖管理系统离线；${he}将经历正常的青春期。`);
					}
					if (tank.incubatorSettings.pregAdaptation === 1) {
						/* Should be visible only after incubator.setting.reproduction is installed and activated*/
						r = [];
						r.push(`${His}的生殖器官正变得`);
						if (tank.incubatorSettings.pregAdaptationPower === 1) {
							r.push(`an advanced`);
						} else if (tank.incubatorSettings.pregAdaptationPower === 2) {
							r.push(`an intensive`);
						} else if (tank.incubatorSettings.pregAdaptationPower === 3) {
							r.push(`an extreme`);
						} else {
							r.push(`a standard`);
						}
						r.push(`通过一系列机械和激素治疗来适应未来用途。`);
						App.Events.addNode(p, r, "div");
					}
				}
				r = [];
				r.push(`Rename ${him}:`);
				r.push(
					App.UI.DOM.makeTextBox(
						tank.slaveName,
						(v) => {
							tank.slaveName = v;
							tank.birthName = tank.slaveName;
							refresh();
						}
					)
				);
				r.push(App.UI.DOM.makeElement("span", `Given name only`, [`note`]));
				App.Events.addNode(p, r, "div");

				if (V.cheatMode === 1) {
					row = document.createElement("div");
					App.UI.DOM.appendNewElement("span", row, `Cheatmode: `, ["bold"]);
					let links = [
						App.UI.DOM.link(
							"Retrieve immediately",
							() => {
								V.temp.AS = tank.ID;
							},
							[],
							"Incubator Retrieval Workaround"
						),
						App.UI.DOM.passageLink("Edit slave", "Cheat Edit Actor", () => {
							App.Verify.tankSlaveState(`getTankSlave(${tank.ID})`, tank);
							V.temp.cheatActor = clone(tank);
						})
					];
					row.append(App.UI.DOM.generateLinksStrip(links));
					p.append(row);
				}
				if ((incubator.upgrade('organs') === 1) && (tank.tankBaby !== 3)) {
					r = [];
					r.push(`你可以提取样本并准备一个新器官，供${him}在${he}离开${his}罐后植入。`);
					const tankOrgans = {
						ovaries: 0,
						penis: 0,
						testicles: 0,
						rightEye: 0,
						leftEye: 0,
						voiceBox: 0,
						cochleae: 0
					};
					for (const organ of V.incubator.organs) {
						if (tank.ID === organ.ID) {
							tankOrgans[organ.type] = 1;
						}
					}

					if (tank.genes === "XX") {
						r.push(`作为一个自然的女孩，${he}拥有功能正常的阴道和卵巢。你可以：`);
					} else {
						r.push(`作为一个自然的男孩，${he}拥有功能正常的阴茎和睾丸。你可以：`);
					}
					App.Events.addNode(p, r, "div");

					linkArray = [];
					if (tank.ovaries === 0) {
						if (tankOrgans.ovaries !== 1) {
							linkArray.push(
								makeLink(
									"Prepare ovaries",
									() => {
										App.Medicine.OrganFarm.growIncubatorOrgan(tank, "ovaries");
									},
									refresh
								)
							);
						} else {
							linkArray.push(App.UI.DOM.makeElement("span", `卵巢已准备就绪。`, ["detail"]));
						}
					}
					if (tank.dick === 0 && (V.seeDicks > 0 || V.makeDicks > 0)) {
						if (tankOrgans.penis !== 1) {
							linkArray.push(
								makeLink("Prepare penis", () => { App.Medicine.OrganFarm.growIncubatorOrgan(tank, "penis"); }, refresh)
							);
						} else {
							linkArray.push(App.UI.DOM.makeElement("span", `已经准备好一个阴茎`, ["detail"]));
						}
					}
					if (tank.balls === 0) {
						if (tankOrgans.testicles !== 1) {
							linkArray.push(makeLink("Prepare testicles", () => { App.Medicine.OrganFarm.growIncubatorOrgan(tank, "testicles"); }, refresh));
						} else {
							linkArray.push(App.UI.DOM.makeElement("span", `睾丸已经准备好了。`, ["detail"]));
						}
					}
					const vision = {
						left: getLeftEyeVision(tank),
						right: getRightEyeVision(tank)
					};
					if (vision.left === 0 || vision.right === 0) {
						if (vision.left === 0 && vision.right === 0) {
							linkArray.push(App.UI.DOM.makeElement("span", `${He} 似乎双目失明：`));
						} else if (vision.left === 0) {
							linkArray.push(App.UI.DOM.makeElement("span", `${He}似乎${his}左眼失明：`));
						} else {
							linkArray.push(App.UI.DOM.makeElement("span", `${He}似乎${his}右眼失明：`));
						}
						if (vision.left === 0 && tankOrgans.leftEye !== 1) {
							linkArray.push(makeLink("Prepare left eye", () => { App.Medicine.OrganFarm.growIncubatorOrgan(tank, "leftEye"); }, refresh));
						}
						if (vision.right === 0 && tankOrgans.rightEye !== 1) {
							linkArray.push(makeLink("Prepare right eye", () => { App.Medicine.OrganFarm.growIncubatorOrgan(tank, "rightEye"); }, refresh));
						}
						if (vision.left === 0 && vision.right === 0 && tankOrgans.leftEye !== 1 && tankOrgans.rightEye !== 1) {
							linkArray.push(
								makeLink(
									"Prepare both eyes",
									() => {
										App.Medicine.OrganFarm.growIncubatorOrgan(tank, "rightEye");
										App.Medicine.OrganFarm.growIncubatorOrgan(tank, "leftEye");
									},
									refresh
								)
							);
						}
						if (vision.left === 0 && vision.right === 0 && tankOrgans.leftEye === 1 && tankOrgans.rightEye === 1) {
							linkArray.push(App.UI.DOM.makeElement("span", `双眼均已准备就绪。`, [`detail`]));
						} else if (tankOrgans.leftEye === 1) {
							linkArray.push(App.UI.DOM.makeElement("span", `左眼已经准备好了。`, [`detail`]));
						} else if (tankOrgans.rightEye === 1) {
							linkArray.push(App.UI.DOM.makeElement("span", `右眼已经准备好了。`, [`detail`]));
						}
					}
					App.UI.DOM.appendNewElement("div", p, App.UI.DOM.generateLinksStrip(linkArray));
					if (tank.voice === 0) {
						r = [];
						r.push(`${He} 似乎哑了：`);
						if (tankOrgans.voicebox !== 1) {
							r.push(makeLink("Prepare vocal cords", () => { App.Medicine.OrganFarm.growIncubatorOrgan(tank, "voicebox"); }, refresh));
						} else {
							r.push(App.UI.DOM.makeElement("span", `声带已经准备就绪。`, [`detail`]));
						}
						App.Events.addNode(p, r, "div");
					}
					if (tank.hears === -2) {
						r = [];
						r.push(`${He} 似乎耳聋：`);
						if (tankOrgans.cochleae !== 1) {
							r.push(makeLink("Prepare cochleae", () => { App.Medicine.OrganFarm.growIncubatorOrgan(tank, "cochleae"); }, refresh));
						} else {
							r.push(App.UI.DOM.makeElement("span", `耳蜗已经准备好了。`, [`detail`]));
						}
						App.Events.addNode(p, r, "div");
					}
				}

				App.UI.DOM.appendNewElement(
					"div",
					p,
					App.UI.DOM.link(
						`Inspect tank settings`,
						() => {
							V.temp.AS = tank.ID;
						},
						[],
						`Inspect Tank Settings`
					)
				);

				if (tank.incubatorSettings.growTime <= 0) {
					App.UI.DOM.appendNewElement(
						"div",
						p,
						App.UI.DOM.link(
							`Release ${him}`,
							() => {
								V.temp.AS = tank.ID;
							},
							[],
							`Incubator Retrieval Workaround`
						)
					);
				}

				el.append(p);
			}
		}

		for (let i = 0; i < reservedChildren; i++) {
			const empty = document.createElement("div");
			empty.classList.add("card", "note");
			empty.append("该槽位当前已被保留");
			el.append(empty);
		}

		return el;

		function refresh() {
			jQuery(tanksContent).empty().append(tankBabies());
			jQuery(introDiv).empty().append(intro());
		}
	}

	function tankSettings() {
		const el = new DocumentFragment();

		/* Growth acceleration */
		let section = document.createElement("p");
		if (incubator.upgrade('speed') === 52) {
			section.append(`它已用完善的生长促进剂升级；儿童生长速度达到1周相当于1年。`);
		} else if (incubator.upgrade('speed') === 18) {
			const cost = Math.trunc(500000 * V.upgradeMultiplierArcology);
			section.append(`它已用先进的实验性生长促进剂升级；儿童以 3 周相当于 1 年的速度生长。`);
			section.append(
				makePurchase(`资助关于最大化生长速度的探索性研究`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('speed', 52);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		} else if (incubator.upgrade('speed') === 9) {
			const cost = Math.trunc(75000 * V.upgradeMultiplierArcology);
			section.append(`它已用先进的生长促进剂升级；儿童生长速度达到6周相当于1年。`);
			section.append(
				makePurchase(`资助进一步提高生长速率的研究`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('speed', 18);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		} else if (incubator.upgrade('speed') === 6) {
			const cost = Math.trunc(30000 * V.upgradeMultiplierArcology);
			section.append(`它已用生长促进剂进行升级；儿童以9周相当于1年的速度成长。`);
			section.append(
				makePurchase(`用专门的干细胞进一步升级培育舱以加速生长`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('speed', 9);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		} else if (incubator.upgrade('speed') === 5) {
			const cost = Math.trunc(30000 * V.upgradeMultiplierArcology);
			section.append(`孵化罐是基础型；儿童以12周相当于1年的速度成长。`);
			section.append(
				makePurchase(`为孵化器升级生长加速药物`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('speed', 6);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		}
		el.append(section);


		/* Weight monitoring */
		section = document.createElement("p");
		if (incubator.upgrade('weight') === 1) {
			section.append(`储罐中已安装先进的热量监测系统，用于监测并维持发育中孩子的体重。`);
		} else {
			const cost = Math.trunc(20000 * V.upgradeMultiplierArcology);
			section.append(`目前没有任何系统来控制成长中儿童的体重；由于快速生长，他们很可能会变得消瘦。`);
			section.append(
				makePurchase(`用体重监测系统升级生长舱`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('weight', 1);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		}
		el.append(section);


		/* Muscles */
		section = document.createElement("p");
		if (incubator.upgrade('muscles') === 1) {
			section.append(`培养槽中已安装高级监测和类固醇注射系统，以监测并维持发育中孩子的肌肉组织。`);
		} else {
			const cost = Math.trunc(20000 * V.upgradeMultiplierArcology);
			section.append(`目前没有控制成长中儿童肌肉系统的措施；他们很可能因快速生长而变得虚弱瘦弱。`);
			section.append(
				makePurchase(`用肌肉监测系统升级生长舱`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('muscles', 1);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		}
		el.append(section);


		/* Height */
		section = document.createElement("p");
		if (incubator.upgrade('growthStims') === 1) {
			section.append(`培养槽中已安装高级监测和兴奋剂注射系统，以监测并维持发育中孩子的身高。`);
		} else if (V.growthStim === 1) {
			const cost = Math.trunc(20000 * V.upgradeMultiplierArcology);
			section.append(`目前没有用于控制成长中儿童身高的系统。`);
			section.append(
				makePurchase(`用兴奋剂注射系统升级生长舱`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('growthStims', 1);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		} else {
			App.UI.DOM.appendNewElement("span", section, `目前没有可控制发育中儿童身高的系统，你也缺乏制造生长刺激剂的能力。`, ["note"]);
		}
		el.append(section);


		/* Reproductive system */
		section = document.createElement("p");
		if (incubator.upgrade('reproduction') === 1) {
			section.append(`罐中已安装先进的监测和激素注射系统，用于影响发育中胎儿的生殖器官。`);
		} else {
			const cost = Math.trunc(50000 * V.upgradeMultiplierArcology);
			section.append(`目前没有任何制度来控制成长中儿童的生育能力。`);
			section.append(
				makePurchase(`用激素监测系统升级生长舱`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('reproduction', 1);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		}
		el.append(section);


		/* Preg adaptation */
		if (V.minimumSlaveAge <= 6 && (V.arcologies[0].FSRepopulationFocus >= 60 || V.BlackmarketPregAdaptation === 1)) {
			/* Main prerequisite - stable repopulation FS OR documentation purchased from black market. And age gate. */
			let div = document.createElement("div");
			section = document.createElement("div");
			if (incubator.upgrade('pregAdaptation') === 1) {
				section.append(`培育箱已升级，配备了一套特殊的机械臂、探针、喷嘴和注射器，并与特定程序联动，利用加速生长来提高可育的生殖能力。这些包括注射特殊血清，以及对生殖系统及相关组织、器官、肌肉和骨骼进行机械操作。`);
			} else {
				section.append(`培育管内部高度受控的环境，加上大幅加速的生长过程，是突破身体维持妊娠能力极限的绝佳机会。这将包括注射特殊血清，并通过一套由强大监控程序监督的专用机械手、探针、喷嘴和注射器，对其生殖系统进行机械操作。维护成本高昂。`);
				div.append(section);

				section = document.createElement("div");
				if (incubator.upgrade('reproduction') < 1) {
					/* Now with reports - what is lacking for construction */
					section.append(`${incubatorNameCaps}缺少先进的监测与激素注射系统。无法建造。`);
				} else if (incubator.upgrade('organs') < 1) {
					section.append(`${incubatorNameCaps}缺少提取组织样本的能力。无法建造。`);
				} else if (V.dispensaryUpgrade < 1) {
					section.append(`${incubatorNameCaps} 缺少与先进制药制造机的连接。需要尖端靶向血清生产作为组成部分。无法建造。`);
				} else if (V.bellyImplants < 1) {
					section.append(`${incubatorNameCaps} 缺少与植入物制造商的联系，无法制造可填充的腹部植入物来模拟膨胀。无法建造。`);
				} else if (incubator.upgrade('growthStims') < 1) {
					section.append(`${incubatorNameCaps}缺少先进的监测与兴奋剂注射系统。无法建造。`);
				} else {
					const cost = Math.trunc(2000000 * V.upgradeMultiplierArcology);
					section.append(
						makePurchase(`制造并安装此子系统`, cost, "capEx", {
							handler: () => {
								incubator.setUpgrade('pregAdaptation', 1);
								refresh();
							},
							notes: [`将增加维护费用`]
						})
					);
				}
			}
			div.append(section);
			el.append(div);
		}


		/* Tissue sampling */
		section = document.createElement("p");
		if (incubator.upgrade('organs') === 1) {
			section.append(`罐体中已添加手术工具，以便从其中的人身上提取组织样本。`);
		} else if (V.organFarmUpgrade >= 1) {
			const cost = Math.trunc(10000 * V.upgradeMultiplierArcology);
			section.append(`这些培育槽缺乏提取组织样本供器官制造机使用的能力。`);
			section.append(
				makePurchase(`用手术提取工具升级生长舱`, cost, "capEx", {
					handler: () => {
						incubator.setUpgrade('organs', 1);
						refresh();
					},
					notes: [`将增加维护费用`]
				})
			);
		} else {
			App.UI.DOM.appendNewElement("span", section, `培养舱缺乏提取组织样本的能力，而医疗室也缺乏利用这些样本制造器官的能力。`, ["note"]);
		}
		el.append(section);


		/* Rename */
		section = document.createElement("p");
		section.append(App.Facilities.rename(App.Entity.facilities.incubator, () => refresh()));
		el.append(section);

		const tabBar = new App.UI.Tabs.TabBar("SettingsGender");
		tabBar.addTab("Male Settings", "male", tankSettingsContent("XY"));
		tabBar.addTab("Female Settings", "female", tankSettingsContent("XX"));
		el.append(tabBar.render());

		return el;

		function refresh() {
			jQuery(settingsContent).empty().append(tankSettings());
			jQuery(introDiv).empty().append(intro());
			jQuery(tanksContent).empty().append(tankBabies());
		}
	}

	function tankSettingsContent(genes) {
		const el = new DocumentFragment();
		let r = [];
		let section;
		let linkArray;
		const setting = (genes === "XX" ? V.incubator.femaleSetting : V.incubator.maleSetting);

		/* Release age */
		r.push("释放的目标年龄：");
		r.push(
			App.UI.DOM.makeTextBox(
				setting.targetAge,
				(v) => {
					setting.targetAge = v || V.minimumSlaveAge;
					setting.targetAge = Math.clamp(setting.targetAge, V.minimumSlaveAge, V.retirementAge);
					refresh();
				},
				true
			)
		);
		linkArray = [];
		linkArray.push(
			App.UI.DOM.link(
				`Minimum Legal Age`,
				() => {
					setting.targetAge = V.minimumSlaveAge;
					refresh();
				}
			)
		);
		linkArray.push(
			App.UI.DOM.link(
				`Average Age of Fertility`,
				() => {
					setting.targetAge = V.fertilityAge;
					refresh();
				}
			)
		);
		linkArray.push(
			App.UI.DOM.link(
				`Average Age of Potency`,
				() => {
					setting.targetAge = V.potencyAge;
					refresh();
				}
			)
		);
		linkArray.push(
			App.UI.DOM.link(
				`Legal Adulthood`,
				() => {
					setting.targetAge = 18;
					refresh();
				}
			)
		);
		r.push(App.UI.DOM.generateLinksStrip(linkArray));
		r.push(App.UI.DOM.makeElement("div", `在坦克的第一周之后便无法修改。`, "note"));
		App.Events.addNode(el, r, "p");


		/* Weight */
		if (incubator.upgrade('weight') === 1) {
			section = document.createElement("p");
			linkArray = [];

			if (setting.weight === 1) {
				section.append(`体重没有得到妥善管理；很可能会出现体重过度增加。`);
			} else {
				linkArray.push(makeLink(`Estimate only`, () => { setting.weight = 1; }, refresh));
			}

			if (setting.weight === 2) {
				section.append(`体重正在被精心管理；孩子们将在健康的体重下被放出。`);
			} else {
				linkArray.push(makeLink(`Activate`, () => { setting.weight = 2; }, refresh));
			}

			if (setting.weight === 0) {
				section.append(`体重管理系统离线；孩子们可能会营养不良。`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { setting.weight = 0; }, refresh));
			}

			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
			el.append(section);
		}


		/* Muscles */
		if (incubator.upgrade('muscles') === 1) {
			section = document.createElement("p");
			linkArray = [];

			if (setting.muscles === 2) {
				section.append(`力量等级被故意设定得高于推荐值；很可能会过度增长肌肉。`);
			} else {
				linkArray.push(makeLink(`Overload`, () => { setting.muscles = 2; }, refresh));
			}

			if (setting.muscles === 1) {
				section.append(`肌肉发育正受到精心调控；孩子出生时将具有接近正常的力气。`);
			} else {
				linkArray.push(makeLink(`Activate`, () => { setting.muscles = 1; }, refresh));
			}

			if (setting.muscles === 0) {
				section.append(`力量管理系统离线；孩子们获释时可能会极度虚弱。`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { setting.muscles = 0; }, refresh));
			}

			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
			el.append(section);
		}


		/* Height */
		if (incubator.upgrade('growthStims') === 1) {
			section = document.createElement("p");
			linkArray = [];

			if (setting.growthStims === 2) {
				section.append(`儿童被注射超过推荐剂量的兴奋剂；最终身高很可能超出预期。`);
			} else {
				linkArray.push(makeLink(`Overload`, () => { setting.growthStims = 2; }, refresh));
			}

			if (setting.growthStims === 1) {
				section.append(`儿童被注射了推荐剂量的兴奋剂；他们将长到预期的完整身高。`);
			} else {
				linkArray.push(makeLink(`Limit`, () => { setting.growthStims = 1; }, refresh));
			}

			if (setting.growthStims === 0) {
				section.append(`生长刺激剂注射系统已离线；孩子们将正常发育。`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { setting.growthStims = 0; }, refresh));
			}

			section.append(App.UI.DOM.generateLinksStrip(linkArray));
			el.append(section);
		}


		/* Reproductive system */
		if (incubator.upgrade('reproduction') === 1) {
			section = document.createElement("p");
			linkArray = [];

			if (setting.reproduction === 2) {
				section.append(`激素水平被有意设定得高于推荐值；生殖系统很可能会过度活跃。`);
			} else {
				linkArray.push(makeLink(`Overload`, () => { setting.reproduction = 2; }, refresh));
			}

			if (setting.reproduction === 1) {
				section.append(`激素水平正受到谨慎调控；孩子们释放时将拥有功能完整的生殖器官。`);
			} else {
				linkArray.push(makeLink(`Limit`, () => { setting.reproduction = 1; }, refresh));
			}

			if (setting.reproduction === 0) {
				section.append(`生殖管理系统离线；孩子们将经历正常的青春期。`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { setting.reproduction = 0; }, refresh));
			}

			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
			el.append(section);
		}


		/* Preg adaptation */
		if (incubator.upgrade('reproduction') === 1 && incubator.upgrade('pregAdaptation') === 1) {
			section = document.createElement("div");
			linkArray = [];

			if (setting.pregAdaptation === 1) {
				section.append(`妊娠适应系统在线：${genes === "XX" ? `females` : `males`}.`);
			} else {
				linkArray.push(makeLink(`Enable`, () => { setting.pregAdaptation = 1; }, refresh));
			}

			if (setting.pregAdaptation === 0) {
				section.append(`妊娠适应系统离线：${genes === "XX" ? `females` : `males`}.`);
			} else {
				linkArray.push(makeLink(`Disable`, () => { setting.pregAdaptation = 0; }, refresh));
			}

			section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
			el.append(section);

			if (setting.pregAdaptation > 0) {
				section = document.createElement("div");
				linkArray = [];

				if (setting.pregAdaptationPower === 0) {
					section.append(`妊娠适应已按标准程序设定。正常妊娠对这些对象应该是安全的。`);
				} else {
					linkArray.push(makeLink(`Standard`, () => { setting.pregAdaptationPower = 0; }, refresh));
				}

				if (setting.pregAdaptationPower === 1) {
					section.append(`妊娠适应程序已设定为高级程序。三胞胎妊娠对受试者来说应该是安全的。`);
				} else {
					linkArray.push(makeLink(`Advanced`, () => { setting.pregAdaptationPower = 1; }, refresh));
				}

				if (setting.pregAdaptationPower === 2) {
					section.append(`妊娠适应程序用于高强度程序。受试者最多可怀八胞胎。警告！可能会对健康和精神状况产生副作用。`);
				} else {
					linkArray.push(makeLink(`Intensive`, () => { setting.pregAdaptationPower = 2; }, refresh));
				}

				if (setting.pregAdaptationPower === 3) {
					section.append(`妊娠适应性被编程至极端程序。通常无法维持的妊娠对某些对象而言可能成为可能。实际能力会因遗传和其他个体状况而异。警告！可能对健康和心理健康产生极端副作用！ `);
				} else {
					linkArray.push(makeLink(`Extreme`, () => { setting.pregAdaptationPower = 3; }, refresh));
				}

				section.append(" ", App.UI.DOM.generateLinksStrip(linkArray));
				el.append(section);
			}

			section = document.createElement("div");
			App.UI.DOM.appendNewElement("div", section, `由于该程序高度复杂且风险很大，这些设置在培育槽的第一周之后便无法更改。`, "note");
			el.append(section);
		}


		/* Imprinting */
		section = document.createElement("p");
		if (setting.imprint === "terror") {
			section.append(`印刻系统目前专注于让他们对你忠诚但恐惧。印刻周期在培养槽的第一周后锁定。`);
			if (V.bodyswapAnnounced === 1) {
				section.append(
					choice(
						`将系统切换为专注于身体交换的准备`,
						() => {
							setting.imprint = "husk";
							refresh();
						}
					)
				);
			}
			section.append(
				choice(
					`将系统切换为专注于依恋`,
					() => {
						setting.imprint = "trust";
						refresh();
					}
				)
			);
		} else if (setting.imprint === "trust") {
			section.append(`印刻系统目前专注于让他们对你忠诚且信任。印刻周期在培养槽的第一周后锁定。`);
			if (V.bodyswapAnnounced === 1) {
				section.append(
					choice(
						`将系统切换为专注于身体交换的准备`,
						() => {
							setting.imprint = "husk";
							refresh();
						}
					)
				);
			}
			section.append(
				choice(
					`将系统切换为专注于依赖`,
					() => {
						setting.imprint = "terror";
						refresh();
					}
				)
			);
		} else {
			section.append(`印刻系统目前专注于培育完整的植物人，准备用作身体交换的宿主。印刻周期在一个培养槽的第一周后锁定。`);
			section.append(
				choice(
					`将系统切换为专注于依赖`,
					() => {
						setting.imprint = "terror";
						refresh();
					}
				)
			);
			section.append(
				choice(
					`将系统切换为专注于依恋`,
					() => {
						setting.imprint = "trust";
						refresh();
					}
				)
			);
		}
		el.append(section);
		return el;

		function refresh() {
			jQuery(settingsContent).empty().append(tankSettings());
			jQuery(introDiv).empty().append(intro());
			jQuery(tanksContent).empty().append(tankBabies());
		}
	}

	/** Release any slaves that are fully grown */
	function release() {
		const readySlaves = App.Facilities.Incubator.readySlaves();
		const multiple = (V.incubator.bulkRelease === 1) && readySlaves > 1;
		const getTanks = () => {
			if (!multiple) {
				V.temp.AS = getTankSlaves().find(t => t.incubatorSettings.growTime <= 0)?.key;
			} else {
				delete V.temp.AS; // make sure it's cleared if we're batch-releasing
			}
		};
		if (readySlaves > 0) {
			return App.UI.DOM.passageLink(`释放已就绪的 ${multiple ? "tanks": "tank"}`, "Incubator Retrieval Workaround", getTanks);
		}
		return new DocumentFragment();
	}

	/**
	 *
	 * @param {string} title
	 * @param {function():void} func
	 * @param {function():void} refresh
	 */
	function makeLink(title, func, refresh) {
		return App.UI.DOM.link(
			title,
			() => {
				func();
				refresh();
			}
		);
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

	function appendRow(node, text) {
		return App.UI.DOM.appendNewElement("div", node, text);
	}
};
