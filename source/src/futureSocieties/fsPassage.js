App.UI.fsPassage = function() {
	const arc = V.arcologies[0];
	const arcInfo = new App.Utils.Arcology(arc);
	V.FSReminder = 0;
	const FSCredits = FutureSocieties.availCredits();
	setup();

	V.nextButton = "Back";
	V.nextLink = "Main";
	App.UI.StoryCaption.encyclopedia = "Future Societies";

	const f = new DocumentFragment();

	if (V.cheatMode) {
		App.UI.DOM.appendNewElement("div", f, App.UI.DOM.passageLink(
			"作弊编辑未来社会",
			"MOD_Edit Arcology Cheat",
			() => {
				V.cheater = 1;
			}
		), "cheat-menu");
	}

	App.UI.DOM.appendNewElement("h1", f, "未来社会");

	f.append(overview());
	f.append(FSPerception());
	f.append(unlocks());
	f.append(spending());
	f.append(rename());
	f.append(selectFS());

	App.UI.DOM.appendNewElement("h2", f, "设施重新装修");

	f.append(App.UI.facilityRedecoration());
	return f;

	/**
	 * FIRST FS STORING FOR RIVALRY
	 */
	function setup() {
		if (V.rival.FS.name === "") {
			if (arcInfo.fsActive('FSSubjugationist')) {
				V.rival.FS.name = "Racial Subjugationism";
				V.rival.FS.race = arc.FSSubjugationistRace;
			}
			if (arcInfo.fsActive('FSSupremacist')) {
				V.rival.FS.name = "Racial Supremacism";
				V.rival.FS.race = arc.FSSupremacistRace;
			}
			if (arcInfo.fsActive('FSGenderRadicalist')) {
				V.rival.FS.name = "Gender Radicalism";
			} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
				V.rival.FS.name = "Gender Fundamentalism";
			}
			if (arcInfo.fsActive('FSRepopulationFocus')) {
				V.rival.FS.name = "Repopulation Focus";
			} else if (arcInfo.fsActive('FSRestart')) {
				V.rival.FS.name = "Eugenics";
			}
			if (arcInfo.fsActive('FSPaternalist')) {
				V.rival.FS.name = "Paternalism";
			} else if (arcInfo.fsActive('FSDegradationist')) {
				V.rival.FS.name = "Degradationism";
			}
			if (arcInfo.fsActive('FSBodyPurist')) {
				V.rival.FS.name = "Body Purism";
			} else if (arcInfo.fsActive('FSTransformationFetishist')) {
				V.rival.FS.name = "Transformation Fetishism";
			}
			if (arcInfo.fsActive('FSYouthPreferentialist')) {
				V.rival.FS.name = "Youth Preferentialism";
			} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
				V.rival.FS.name = "Maturity Preferentialism";
			}
			if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
				V.rival.FS.name = "Slimness Enthusiasm";
			} else if (arcInfo.fsActive('FSAssetExpansionist')) {
				V.rival.FS.name = "Asset Expansionism";
			}
			if (arcInfo.fsActive('FSPastoralist')) {
				V.rival.FS.name = "Pastoralism";
			} else if (arcInfo.fsActive('FSCummunism')) {
				V.rival.FS.name = "Cummunism";
			}
			if (arcInfo.fsActive('FSHedonisticDecadence')) {
				V.rival.FS.name = "Hedonistic Decadence";
			} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
				V.rival.FS.name = "Physical Idealism";
			}
			if (arcInfo.fsActive('FSIntellectualDependency')) {
				V.rival.FS.name = "Intellectual Dependency";
			} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
				V.rival.FS.name = "Slave Professionalism";
			}
			if (arcInfo.fsActive('FSPetiteAdmiration')) {
				V.rival.FS.name = "Petite Admiration";
			} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
				V.rival.FS.name = "Statuesque Glorification";
			}
			if (arcInfo.fsActive('FSChattelReligionist')) {
				V.rival.FS.name = "Chattel Religionism";
			} else if (arcInfo.fsActive('FSNull')) {
				V.rival.FS.name = "Multiculturalism";
			}
			if (arcInfo.fsActive('FSRomanRevivalist')) {
				V.rival.FS.name = "Roman Revivalism";
			} else if (arcInfo.fsActive('FSNeoImperialist')) {
				V.rival.FS.name = "Neo-Imperialism";
			} else if (arcInfo.fsActive('FSAztecRevivalist')) {
				V.rival.FS.name = "Aztec Revivalism";
			} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
				V.rival.FS.name = "Egyptian Revivalism";
			} else if (arcInfo.fsActive('FSEdoRevivalist')) {
				V.rival.FS.name = "Edo Revivalism";
			} else if (arcInfo.fsActive('FSArabianRevivalist')) {
				V.rival.FS.name = "Arabian Revivalism";
			} else if (arcInfo.fsActive('FSChineseRevivalist')) {
				V.rival.FS.name = "Chinese Revivalism";
			}
		}
	}

	function overview() {
		const el = new DocumentFragment();
		const r = [];
		if (FSCredits > 0) {
			r.push(App.UI.DOM.makeElement("span", `${arc.name}的社会已准备好开始接受新的社会方向。`, "yellow"));
		} else if (V.FSGotRepCredits >= 3) {
			r.push(`你的社会发生了如此根本性的变化，以至于它开始有了自己的生命。关于其方向的重大决定已经做出。`);
		} else {
			r.push(`你必须进一步提升你的声望，才能让${arc.name}的社会准备好迎接新的社会方向。`);
		}
		App.Events.addNode(el, r, "div");
		return el;
	}

	function FSPerception() {
		const el = new DocumentFragment();
		for (const FS of App.Data.FutureSociety.playerFSNames) {
			if (arc[FS] !== null) {
				App.UI.DOM.appendNewElement("div", el, FutureSocieties.arcSupport(FS, arc));
			}
		}
		return el;
	}

	function unlocks() {
		const el = new DocumentFragment();
		const r = [];
		r.push(`你已解锁`);
		r.push(App.UI.DOM.makeElement("span", `${V.FSCreditCount}／${V.FSGotRepCredits}`, "note"));
		r.push(`项可能的社会自定义。`);
		App.Events.addNode(el, r, "div");
		return el;
	}

	function spending() {
		const el = new DocumentFragment();
		let r = [];
		V.FSSpending = Number(V.FSSpending) || 0;
		V.FSSpending = Math.clamp(Math.ceil(V.FSSpending / 1000) * 1000, 0, 10000);
		r.push(`你每周花费 ¤`);
		r.push(App.UI.DOM.makeTextBox(
			V.FSSpending,
			(v) => { V.FSSpending = v; },
			true
		));
		r.push(`每周以支持你的社会目标。`);
		App.Events.addNode(el, r, "div");
		if (V.FSSpending > 10000) {
			App.UI.DOM.appendNewElement("div", el, `每周花费超过${cashFormat(10000)}是浪费`, "note");
		}
		if (App.FSConformance.anyVectorsDefined()) {
			App.Events.addNode(el, [App.UI.DOM.passageLink("检查自己奴隶的顺从度", "Slave FS Conformance")]);
		}
		return el;
	}

	function rename() {
		const el = document.createElement('span');
		el.id = "mass";
		const linkArray = [];

		if (arcInfo.fsActive('FSChattelReligionist')) {
			linkArray.push(
				App.UI.DOM.link(
					"给你所有奴隶起虔诚的名字",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.chattelReligionistSlaveNames.random();
						}
						refresh();
					}
				)
			);
		}

		if (arcInfo.fsActive('FSPastoralist')) {
			linkArray.push(
				App.UI.DOM.link(
					"给所有哺乳的奴隶起牛的名字",
					() => {
						for (const slave of getSlaves().values()) {
							if (slave.lactation) {
								slave.slaveName = App.Data.misc.cowSlaveNames.random();
							}
						}
						refresh();
					}
				)
			);
		}

		if (arcInfo.fsActive('FSIntellectualDependency')) {
			linkArray.push(
				App.UI.DOM.link(
					"给你所有白痴奴隶起脱衣舞女的名字",
					() => {
						for (const slave of getSlaves().values()) {
							if (slave.intelligence < -15) {
								slave.slaveName = App.Data.misc.bimboSlaveNames.random();
							}
						}
						refresh();
					}
				)
			);
		}

		if (arcInfo.fsActive('FSRomanRevivalist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照罗马习俗为你的所有奴隶改名",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.romanSlaveNames.random();
							slave.slaveSurname = App.Data.misc.romanSlaveSurnames.random();
						}
						refresh();
					}
				)
			);
		} else if (arcInfo.fsActive('FSAztecRevivalist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照古代阿兹特克习俗为你的所有奴隶重新命名",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.aztecSlaveNames.random();
							slave.slaveSurname = 0;
						}
						refresh();
					}
				)
			);
		} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照古埃及习俗为你的所有奴隶重新命名",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.ancientEgyptianSlaveNames.random();
							slave.slaveSurname = 0;
						}
						refresh();
					}
				)
			);
		} else if (arcInfo.fsActive('FSEdoRevivalist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照日本封建时代习俗为你的所有奴隶重新命名",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.edoSlaveNames.random();
							slave.slaveSurname = App.Data.misc.edoSlaveSurnames.random();
						}
						refresh();
					}
				)
			);
		} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照老南方习俗为你的所有奴隶重新命名",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.antebellumSlaveNames.random();
							slave.slaveSurname = App.Data.misc.antebellumSlaveSurnames.random();
						}
						refresh();
					}
				)
			);
		}
		if (arcInfo.fsActive('FSDegradationist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照堕落主义习俗为你的所有奴隶改名",
					() => {
						for (const slave of getSlaves().values()) {
							DegradingName(slave);
						}
						refresh();
					}
				)
			);
		}

		if (arcInfo.fsActive('FSPaternalist')) {
			linkArray.push(
				App.UI.DOM.link(
					"按照父权主义习俗为你的顺从奴隶改名",
					() => {
						for (const slave of getSlaves().values()) {
							if (slave.devotion > 20 || (slave.devotion >= -20 && slave.trust < -20)) {
								if (!["Miss", "Ms.", "Mrs."].some(title => slave.slaveName.includes(title))) {
									if (slave.relationship > 4) {
										slave.slaveName = ("Mrs. " + slave.slaveName);
									} else if (slave.actualAge > 24) {
										slave.slaveName = ("Ms. " + slave.slaveName);
									} else {
										slave.slaveName = ("Miss " + slave.slaveName);
									}
								}
							}
						}
						refresh("顺从的奴隶已改名。");
					}
				)
			);
		}

		if (arcInfo.fsActive('FSIntellectualDependency')) {
			linkArray.push(
				App.UI.DOM.link(
					"给你所有奴隶起简单的性感傻妞名字",
					() => {
						for (const slave of getSlaves().values()) {
							slave.slaveName = App.Data.misc.bimboSlaveNames.random();
							slave.slaveSurname = 0;
						}
						refresh();
					}
				)
			);
		}

		if (linkArray.length > 0) {
			App.UI.DOM.appendNewElement("h3", el, "姓名");
			el.append(App.UI.DOM.generateLinksStrip(linkArray));
		}

		return el;

		function refresh(text = "奴隶已改名。") {
			jQuery("#mass").empty().append(text);
		}
	}

	/** Test what new social effects you'd get if a new FS were added\n\t *  这是评估你是否'll be able to make it stick or not
	 * @param {FC.FutureSociety} proposedFS
	 */
	function evaluation(proposedFS) {
		const effectCounts = new Map();
		for (const slave of App.SlaveAssignment.reportSlaves(getSlaves().asArray())) {
			const slaveEffects = App.SlaveAssignment.saSocialEffects(slave).newForFS(proposedFS);
			for (const effect of slaveEffects) {
				const curVal = effectCounts.get(effect.shortDesc);
				if (curVal) {
					effectCounts.set(effect.shortDesc, curVal + effect.magnitude);
				} else {
					effectCounts.set(effect.shortDesc, effect.magnitude);
				}
			}
		}

		const grid = document.createElement("div");
		grid.classList.add("grid-2columns-auto");
		let avg = 0;
		for (const [key, count] of effectCounts) {
			const className = count < 0 ? "red" : "green";
			App.UI.DOM.appendNewElement("div", grid, count.toString(), [className]);
			App.UI.DOM.appendNewElement("div", grid, key);
			avg += count;
		}
		avg /= slaveCount();

		const grid2 = document.createElement("div");
		grid2.classList.add("grid-2columns-auto");
		let someoneHasOpinion = false;
		for (const neighbor of V.arcologies) {
			const opinion = FutureSocieties.adoptionOpinion(proposedFS, neighbor);
			if (opinion) {
				App.UI.DOM.appendNewElement("div", grid2, neighbor.name);
				switch (opinion) {
					case -2:
						App.UI.DOM.appendNewElement("div", grid2, "深恶痛绝", ["red"]);
						break;
					case -1:
						App.UI.DOM.appendNewElement("div", grid2, "反对", ["orange"]);
						break;
					case 1:
						App.UI.DOM.appendNewElement("div", grid2, "偏好", ["yellowgreen"]);
						break;
					case 2:
						App.UI.DOM.appendNewElement("div", grid2, "支持", ["green"]);
						break;
				}
				someoneHasOpinion = true;
			}
		}

		const tip = document.createElement('div');
		tip.classList.add("tip-details");
		if (avg > 1.5) {
			tip.appendChild(document.createTextNode(`收养${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayName(proposedFS))}很可能不会太难，即使要顶着邻居的社会压力。多亏你的所作所为，你的生态建筑已经准备好朝这个方向发展，你的奴隶们也对此十分认同。`));
		} else if (avg > 0.5) {
			tip.appendChild(document.createTextNode(`采纳${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayName(proposedFS))}应该相对无痛。多亏你的行动，你的生态建筑已经愿意朝这个方向发展，你的奴隶们也与其保持一致。`));
		} else if (avg > -0.1) {
			tip.appendChild(document.createTextNode(`接纳${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayName(proposedFS))}需要投入和努力。你的生态城并不反对朝这个方向发展，但根据你过去的所作所为，它也并不期待如此。为了提高成功率，可以考虑先让你的奴隶与${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayAdj(proposedFS))}的目标保持一致，哪怕这意味着要他们跪着爬行、舔舐地板，直到他们的意志彻底被碾碎，完全服从你的每一个命令。`));
		} else {
			tip.appendChild(document.createTextNode(`在你的生态建筑处于当前状态时尝试收养${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayName(proposedFS))}很可能会失败。在批准之前，你应该认真考虑让你的奴隶与${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayAdj(proposedFS))}的目标保持一致。`));
		}
		tip.append(grid);
		if (someoneHasOpinion) {
			tip.appendChild(document.createTextNode(`你的一些邻居可能会帮助或阻挠${(App.Neighbor && App.Neighbor.fsName ? App.Neighbor.fsName(proposedFS) : FutureSocieties.displayName(proposedFS))}被接受。他们目前的想法如下：`));
			tip.append(grid2);
		}

		const span = document.createElement("span");
		span.classList.add("fs-recommend");
		if (avg > 1.5) {
			span.textContent = "已蓄势";
			span.classList.add("fs-recommend-great");
		} else if (avg > 0.5) {
			span.textContent = "容易接受";
			span.classList.add("fs-recommend-good");
		} else if (avg > -0.1) {
			span.textContent = "中立";
			span.classList.add("fs-recommend-neutral");
		} else {
			span.textContent = "抗拒";
			span.classList.add("fs-recommend-bad");
		}
		span.tabIndex = 0;
		span.classList.add("has-tooltip");
		tippy(span, {
			content: tip,
			placement: "right",
		});
		return span;
	}

	function selectFS() {
		const el = new DocumentFragment();
		let r;
		let p;

		/* Race */
		p = document.createElement("p");
		r = [];
		if (arcInfo.fsActive('FSSupremacist')) {
			r.push(pursuit());
			r.push(`${arc.FSSupremacistRace} superiority.`);
			r.push(activeFS("FSSupremacist"));
		} else {
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"种族至上主义",
						() => {
							arc.FSSupremacist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是一种信念：相信`);
				if (arc.FSSupremacistRace === 0) {
					r.push(`某个被选中种族的优越性。`);
				} else {
					r.push(`${arc.FSSupremacistRace}的优越性。`);
				}
				r.push(`选择种族：`);
				const options = [];
				for (const race of App.Utils.getRaceArrayWithoutParamRace(arc.FSSubjugationistRace)) { // Subjugation race cannot be superior, so remove
					options.push({key: race, name: capFirstChar(race)});
				}
				r.push(App.UI.DOM.makeSelect(options, arc.FSSupremacistRace, race => {
					arc.FSSupremacistRace = /** @type {FC.Race} */ (race);
					App.UI.reload();
				}));
				r.push(evaluation("FSSupremacist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Racial Supremacism:</span> a belief in the superiority of a chosen race.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (arcInfo.fsActive('FSSubjugationist')) {
			r.push(pursuit());
			r.push(`${arc.FSSubjugationistRace} 低人一等。`);
			r.push(activeFS("FSSubjugationist"));
		} else {
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"种族奴役主义",
						() => {
							arc.FSSubjugationist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是一种信念：相信`);
				if (arc.FSSubjugationistRace === 0) {
					r.push(`被选中种族的低劣。`);
				} else {
					r.push(`${arc.FSSubjugationistRace} 低人一等。`);
				}
				r.push(`选择种族：`);
				const options = [];
				for (const race of App.Utils.getRaceArrayWithoutParamRace(arc.FSSupremacistRace)) { // Superior race cannot be subj, so remove
					options.push({key: race, name: capFirstChar(race)});
				}
				r.push(App.UI.DOM.makeSelect(options, arc.FSSubjugationistRace, race => {
					arc.FSSubjugationistRace = /** @type {FC.Race} */ (race);
					App.UI.reload();
				}));
				r.push(evaluation("FSSubjugationist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Racial Subjugationism:</span> a belief in the inferiority of a subject race.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Preg vs Eugenics */
		if (V.seePreg !== 0) {
			p = document.createElement("p");
			r = [];
			if (!arcInfo.fsActive('FSRestart')) {
				if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(pursuit());
					r.push(`相信大规模繁殖将拯救人类的信念。`);
					r.push(activeFS("FSRepopulationFocus", ["boughtItem.clothing.maternityLingerie", "boughtItem.clothing.maternityDress", "boughtItem.clothing.belly"]));
				} else {
					if (FSCredits > 0) {
						r.push(
							App.UI.DOM.link(
								"鼓励生育措施",
								() => {
									arc.FSRepopulationFocus = 4 + arc.FSRepopulationFocusInterest - arc.FSEugenicsInterest;
									arc.FSRepopulationFocusPregPolicy = 0;
									arc.FSRepopulationFocusMilfPolicy = 0;
									App.UI.reload();
								}
							)
						);
						r.push(`重点是大规模繁殖，以重建未来世界的人口。`);
						r.push(evaluation("FSRepopulationFocus"));
					} else {
						/* <span class="note"><span style="font-weight:Bold">Repopulation Efforts:</span> societal fetishization of pregnancy.</span>*/
					}
				}
			}
			App.Events.addNode(p, r, "div");
			r = [];
			if (!arcInfo.fsActive('FSRepopulationFocus')) {
				if (arcInfo.fsActive('FSRestart')) {
					if (arc.FSRestartDecoration !== 100) {
						r.push(pursuit());
						r.push(`Eugenics.`);
						r.push(activeFS("FSRestart"));
					} else {
						r.push(App.UI.DOM.makeElement("span", "你已建立", "bold"));
						r.push(`Eugenics.`);
						r.push(activeFS("FSRestart"));
						r.push(`社会精英作为最高阶层存在，让你能获得各种好处。`);
					}
				} else {
					if (FSCredits > 0) {
						r.push(
							App.UI.DOM.link(
								"优生学",
								() => {
									arc.FSRestart = 4 + arc.FSEugenicsInterest - arc.FSRepopulationFocusInterest;
									arc.FSRepopulationFocusPregPolicy = 0;
									arc.FSRepopulationFocusMilfPolicy = 0;
									App.UI.reload();
								}
							)
						);
						r.push(`正在使用专为社会精英保留的限制性繁殖计划来重建社会。`);
						r.push(evaluation("FSRestart"));
					} else {
						/* <span class="note"><span style="font-weight:Bold">Complete Societal Reconstruction:</span> rebuilding society based off the elite.</span>*/
					}
				}
			}
			App.Events.addNode(p, r, "div");
			el.append(p);
		}

		/* Pro vs Dependent */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSSlaveProfessionalism')) {
			if (arcInfo.fsActive('FSIntellectualDependency')) {
				r.push(pursuit());
				r.push(`智力依赖：一种认为奴隶应当头脑空虚、好色，并且完全依赖其主人的观念。`);
				r.push(activeFS("FSIntellectualDependency", ["boughtItem.clothing.bimbo"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"智力依赖",
							() => {
								arc.FSIntellectualDependency = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是一种认为奴隶应该头脑空空、性欲旺盛且完全依赖主人的信念。`);
					r.push(evaluation("FSIntellectualDependency"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Intellectual Dependency:</span> a belief that slaves should be airheaded, horny and fully dependent on their owners.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSIntellectualDependency')) {
			if (arcInfo.fsActive('FSSlaveProfessionalism')) {
				r.push(pursuit());
				r.push(`奴隶专业素养，专注于聪明、优雅、十全十美的奴隶。`);
				r.push(activeFS("FSSlaveProfessionalism", ["boughtItem.clothing.courtesan"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"奴隶职业化",
							() => {
								arc.FSSlaveProfessionalism = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是对聪明、文雅、十全十美的奴隶的兴趣增加。`);
					r.push(evaluation("FSSlaveProfessionalism"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Slave Professionalism:</span> increased interest in smart, refined, altogether perfect slaves.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Gender */
		p = document.createElement("p");
		r = [];
		if (V.seeDicks !== 0 || V.makeDicks === 1) {
			if (!arcInfo.fsActive('FSGenderFundamentalist')) {
				if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(pursuit());
					r.push(`一种对性别的激进重新定义，将有权势的人认定为男性，其余所有人认定为女性。`);
					r.push(activeFS("FSGenderRadicalist"));
				} else {
					if (FSCredits > 0) {
						r.push(
							App.UI.DOM.link(
								"性别激进主义",
								() => {
									arc.FSGenderRadicalist = 4;
									App.UI.reload();
								}
							)
						);
						r.push(`是一种对性别的激进重新定义，将有权势者认定为男性，其余所有人认定为女性。`);
						r.push(evaluation("FSGenderRadicalist"));
					} else {
						/* <span class="note"><span style="font-weight:Bold">Gender radicalism:</span> a radical redefinition of gender that identifies powerful people as male, and everyone else as female.</span>*/
					}
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSGenderRadicalist')) {
			if (arcInfo.fsActive('FSGenderFundamentalist')) {
				r.push(pursuit());
				r.push(`性别传统主义，包括社会对女性奴隶的偏好${(V.seePreg !== 0) ? `，并支持奴隶怀孕` : ``}。`);
				r.push(activeFS("FSGenderFundamentalist", ["boughtItem.clothing.bunny"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"性别传统主义",
							() => {
								arc.FSGenderFundamentalist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`社会更偏好女性化的奴隶${(V.seePreg !== 0) ? `，并支持奴隶怀孕` : ``}。`);
					r.push(evaluation("FSGenderFundamentalist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Gender traditionalism:</span> a societal preference for feminine slaves
						if (V.seePreg !== 0) {
							r.push(`以及对奴隶怀孕的支持`);
						}
						r.push(`.</span>`);*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Deg vs Paternalist */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSDegradationist')) {
			if (arcInfo.fsActive('FSPaternalist')) {
				r.push(pursuit());
				r.push(`一个奴隶改良的愿景，包括奴隶的健康、心理福祉和教育。`);
				r.push(activeFS("FSPaternalist", ["boughtItem.clothing.conservative"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"父权主义",
							() => {
								arc.FSPaternalist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是对奴隶提升的愿景，包括奴隶的健康、心理健康和教育。`);
					r.push(evaluation("FSPaternalist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Paternalism:</span> a vision of slave improvement, including slaves' health, mental well-being, and education.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSPaternalist')) {
			if (arcInfo.fsActive('FSDegradationist')) {
				r.push(pursuit());
				r.push(`奴隶贬低化，认为奴隶不是人，不应受到体面对待。`);
				r.push(activeFS("FSDegradationist", ["boughtItem.clothing.chains"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"堕落主义",
							() => {
								arc.FSDegradationist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是一种认为奴隶不是人、不应受到体面对待的观念。`);
					r.push(evaluation("FSDegradationist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Degradation:</span> a belief that slaves are not human and should not be treated decently.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* TF vs Purist */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSTransformationFetishist')) {
			if (arcInfo.fsActive('FSBodyPurist')) {
				r.push(pursuit());
				r.push(`社会对植入手术的不认可。`);
				r.push(activeFS("FSBodyPurist"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"身体纯净主义",
							() => {
								arc.FSBodyPurist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是社会对植入手术的不认可。`);
					r.push(evaluation("FSBodyPurist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Body Purism:</span> societal disapproval of implant surgery.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSBodyPurist')) {
			if (arcInfo.fsActive('FSTransformationFetishist')) {
				r.push(pursuit());
				r.push(`社会对植入手术的迷恋。`);
				r.push(activeFS("FSTransformationFetishist"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"身体改造恋物癖",
							() => {
								arc.FSTransformationFetishist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是社会对植入手术的迷恋。`);
					r.push(evaluation("FSTransformationFetishist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Transformation Fetishism:</span> societal fetishization of implant surgery.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Maturity vs Youth */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSMaturityPreferentialist')) {
			if (arcInfo.fsActive('FSYouthPreferentialist')) {
				r.push(pursuit());
				r.push(`社会对更年轻奴隶的偏好被强化了。`);
				r.push(activeFS("FSYouthPreferentialist"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"青年偏好主义",
							() => {
								arc.FSYouthPreferentialist = 4;
								if (V.idealAge >= 30) {
									V.idealAge = 29;
								}
								if (V.targetIdealAge >= 30) {
									V.targetIdealAge = 29;
								}
								if (V.targetIdealAge !== 18) {
									V.policies.idealAge = 1;
								}
								App.UI.reload();
							}
						)
					);
					r.push(`对刚过成年年龄的女孩的兴趣增加。`);
					r.push(evaluation("FSYouthPreferentialist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Youth Preferentialism:</span> increased interest in girls just past their majority.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSYouthPreferentialist')) {
			if (arcInfo.fsActive('FSMaturityPreferentialist')) {
				r.push(pursuit());
				r.push(`社会对年长女性的偏好。`);
				r.push(activeFS("FSMaturityPreferentialist"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"成熟偏好主义",
							() => {
								arc.FSMaturityPreferentialist = 4;
								if (V.idealAge < 30) {
									V.idealAge = 30;
								}
								if (V.targetIdealAge < 30) {
									V.targetIdealAge = 30;
								}
								V.policies.idealAge = 1;
								App.UI.reload();
							}
						)
					);
					r.push(`对成熟奴隶的兴趣增加。`);
					r.push(evaluation("FSMaturityPreferentialist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Maturity Preferentialism:</span> increased interest in mature slaves.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Statuesque vs Petite */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSStatuesqueGlorification')) {
			if (arcInfo.fsActive('FSPetiteAdmiration')) {
				r.push(pursuit());
				r.push(`社会对矮个奴隶的偏好更加明显。`);
				r.push(activeFS("FSPetiteAdmiration"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"娇小崇拜",
							() => {
								arc.FSPetiteAdmiration = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`对矮个奴隶的兴趣增加了。`);
					r.push(evaluation("FSPetiteAdmiration"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Petite Admiration:</span> increased interest in short slaves.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSPetiteAdmiration')) {
			if (arcInfo.fsActive('FSStatuesqueGlorification')) {
				r.push(pursuit());
				r.push(`社会对高个子的执念。`);
				r.push(activeFS("FSStatuesqueGlorification"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"高挑健美颂扬",
							() => {
								arc.FSStatuesqueGlorification = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是对高个子的社会执念。`);
					r.push(evaluation("FSStatuesqueGlorification"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Statuesque Glorification:</span> societal fixation on tallness.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Expand vs Slim */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSAssetExpansionist')) {
			if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
				r.push(App.UI.DOM.makeElement("span", "你正在支持", "bold"));
				r.push(`对少女体型奴隶的热情。`);
				r.push(activeFS("FSSlimnessEnthusiast"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"苗条热衷",
							() => {
								arc.FSSlimnessEnthusiast = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是崇尚少女体型奴隶的风尚。`);
					r.push(evaluation("FSSlimnessEnthusiast"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Slimness Enthusiasm:</span> a fashion for slaves with girlish figures.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSSlimnessEnthusiast')) {
			if (arcInfo.fsActive('FSAssetExpansionist')) {
				r.push(pursuit());
				r.push(`社会对巨大身材的渴求。`);
				r.push(activeFS("FSAssetExpansionist"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"资产扩张主义",
							() => {
								arc.FSAssetExpansionist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是社会对不论出处的巨大身材的渴求。`);
					r.push(evaluation("FSAssetExpansionist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Asset Expansionism:</span> societal hunger for huge assets of whatever origin.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Milking stands alone */
		r = [];
		if (arcInfo.fsActive('FSPastoralist')) {
			r.push(pursuit());
			r.push(`挤取奴隶乳汁的社会常态化。`);
			r.push(activeFS("FSPastoralist", ["boughtItem.clothing.western"]));
		} else {
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"奴隶畜牧主义",
						() => {
							arc.FSPastoralist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是社会对乳汁等奴隶产品的接纳。`);
				r.push(evaluation("FSPastoralist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Slave Pastoralism:</span> societal acceptance of slave products like milk.</span>*/
			}
		}
		App.Events.addNode(el, r, "p");

		/* Physical Idealist vs Hedonist */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSHedonisticDecadence')) {
			if (arcInfo.fsActive('FSPhysicalIdealist')) {
				r.push(pursuit());
				r.push(`社会对理想化人类形体的崇敬，包括身高、健康和肌肉。`);
				r.push(activeFS("FSPhysicalIdealist", ["boughtItem.clothing.oil"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"身体理想主义",
							() => {
								arc.FSPhysicalIdealist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是社会对理想化人体形态的崇敬，包括身高、健康和肌肉。`);
					r.push(evaluation("FSPhysicalIdealist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Physical Idealism:</span> societal reverence for the idealized human form, including height, health and muscle.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSPhysicalIdealist')) {
			if (arcInfo.fsActive('FSHedonisticDecadence')) {
				r.push(pursuit());
				r.push(`使过度放纵和即时满足在社会中常态化。无论是食物、饮品、性、毒品，还是任何个人欲望。`);
				r.push(activeFS("FSHedonisticDecadence"));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"享乐颓废主义",
							() => {
								arc.FSHedonisticDecadence = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是社会对过度放纵和即时满足的接纳。无论是食物、饮品、性、毒品，还是任何个人欲望。`);
					r.push(evaluation("FSHedonisticDecadence"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">HedonisticDecadence:</span> societal acceptance of over indulgence, particularly of food, drink, sex and drugs.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		/* Chattel religionist vs Multicultural */
		p = document.createElement("p");
		r = [];
		if (!arcInfo.fsActive('FSNull')) {
			if (arcInfo.fsActive('FSChattelReligionist')) {
				r.push(pursuit());
				r.push(`一种强调宗教历史中蓄奴部分的新宗教流派。`);
				r.push(activeFS("FSChattelReligionist", ["boughtItem.clothing.habit"]));
			} else {
				if (FSCredits > 0) {
					r.push(
						App.UI.DOM.link(
							"动产宗教主义",
							() => {
								arc.FSChattelReligionist = 4;
								App.UI.reload();
							}
						)
					);
					r.push(`是一种新兴的宗教流派，强调宗教历史中蓄奴的部分。`);
					r.push(evaluation("FSChattelReligionist"));
				} else {
					/* <span class="note"><span style="font-weight:Bold">Chattel Religionism:</span> a new strain of religion that emphasizes the slaveholding portions of religious history.</span>*/
				}
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (!arcInfo.fsActive('FSChattelReligionist')) {
			if (arcInfo.fsActive('FSNull')) {
				const freedomArray = [`你正在允许`];
				if (arc.FSNull <= 25) {
					freedomArray.push(`基本的`);
				} else if (arc.FSNull <= 50) {
					freedomArray.push(`可观的`);
				} else if (arc.FSNull <= 75) {
					freedomArray.push(`高级的`);
				} else {
					freedomArray.push(`绝对的`);
				}
				r.push(App.UI.DOM.makeElement("span", freedomArray.join(" "), "bold"));
				r.push(`你的生态建筑中的文化自由。`);
			}
			if (V.FSCreditCount === 4) {
				if (arcInfo.fsActive('FSNull')) {
					r.push(activeFS("FSChattelReligionist"));
					if (arc.FSNull <= 25) {
						r.push(abandonRel());
					} else {
						r.push(withdrawRel(25));
					}
					if (FSCredits > 0) {
						if (arc.FSNull < V.FSLockinLevel) {
							r.push("/", advanceRel(25));
						}
					}
				} else {
					if (FSCredits > 0) {
						r.push(MulticulturalismRel(25));
					}
				}
			} else if (V.FSCreditCount === 6) {
				if (arcInfo.fsActive('FSNull')) {
					if (arc.FSNull <= 20) {
						r.push(abandonRel());
					} else {
						r.push(withdrawRel(17));
					}
					if (FSCredits > 0) {
						if (arc.FSNull < V.FSLockinLevel) {
							r.push("/", advanceRel(17));
						}
					}
				} else {
					if (FSCredits > 0) {
						r.push(MulticulturalismRel(17));
					}
				}
			} else if (V.FSCreditCount === 7) {
				if (arcInfo.fsActive('FSNull')) {
					if (arc.FSNull <= 20) {
						r.push(abandonRel());
					} else {
						r.push(withdrawRel(15));
					}
					if (FSCredits > 0) {
						if (arc.FSNull < V.FSLockinLevel) {
							r.push("/", advanceRel(15));
						}
					}
				} else {
					if (FSCredits > 0) {
						r.push(MulticulturalismRel(15));
					}
				}
			} else {
				if (arcInfo.fsActive('FSNull')) {
					if (arc.FSNull <= 20) {
						r.push(abandonRel());
					} else {
						r.push(withdrawRel(20));
					}
					if (FSCredits > 0) {
						if (arc.FSNull < V.FSLockinLevel) {
							r.push("/", advanceRel(20));
						}
					}
				} else {
					if (FSCredits > 0) {
						r.push(MulticulturalismRel(20));
					}
				}
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		function withdrawRel(num) {
			return App.UI.DOM.link(
				"撤回",
				() => {
					if (arcInfo.fsActive('FSNull')) {
						arc.FSNull -= num;
					}
					App.UI.reload();
				}
			);
		}

		function abandonRel() {
			return App.UI.DOM.link(
				"放弃",
				() => {
					FutureSocieties.remove("FSNull");
					App.UI.reload();
				}
			);
		}

		function advanceRel(num) {
			const f = new DocumentFragment();
			f.append(App.UI.DOM.link("推进", () => {
				if (arcInfo.fsActive('FSNull')) {
					arc.FSNull += num;
				}
				App.UI.reload();
			}));
			App.UI.DOM.appendNewElement("span", f, " 进一步履行你允许生态建筑公民享有文化自由的承诺。", ["note"]);
			return f;
		}

		function MulticulturalismRel(num) {
			const f = new DocumentFragment();
			f.append(App.UI.DOM.link("多元文化主义", () => {
				arc.FSNull = num;
				App.UI.reload();
			}));
			f.append(` 是允许你的生态建筑公民享有文化自由的承诺。它是社会进步的另一种选择，且不会自然推进。`);
			return f;
		}

		/* Revival section */
		p = document.createElement("p");
		r = [];

		// at most one revivalist FS can be active
		const activeRevivalFS = arcInfo.revivalSociety();

		if (activeRevivalFS === RevivalSociety.ROMAN) {
			r.push(pursuit());
			r.push(`新罗马的愿景。`);
			r.push(activeFS("FSRomanRevivalist", ["boughtItem.clothing.toga"]));
		} else if (activeRevivalFS === null) {
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"罗马复兴主义",
						() => {
							arc.FSRomanRevivalist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是新罗马的愿景。`);
				r.push(evaluation("FSRomanRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Roman Revivalism:</span> a vision of a new Rome.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];

		if (activeRevivalFS === RevivalSociety.NEO_IMPERIAL) {
			r.push(pursuit());
			r.push(`一个全新帝国社会的愿景。`);
			r.push(activeFS("FSNeoImperialist", ["boughtItem.clothing.imperialarmor", "boughtItem.clothing.imperialsuit"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"新帝国主义",
						() => {
							arc.FSNeoImperialist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是一个全新帝国社会的愿景，在你的绝对统治铁腕之下，将高科技与旧世界文化融为一体。`);
				r.push(evaluation("FSNeoImperialist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Neo-Imperialism:</span> a vision of a new Imperial Society, integrating high technology and old-world culture under the iron fist of your absolute rule.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (activeRevivalFS === RevivalSociety.AZTEC) {
			r.push(pursuit());
			r.push(`一个全新阿兹特克帝国的愿景。`);
			r.push(activeFS("FSAztecRevivalist", ["boughtItem.clothing.huipil"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"阿兹特克复兴主义",
						() => {
							arc.FSAztecRevivalist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是一个全新阿兹特克帝国的愿景。`);
				r.push(evaluation("FSAztecRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Aztec Revivalism:</span> a vision of a new Aztec Empire.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (activeRevivalFS === RevivalSociety.EGYPTIAN) {
			r.push(pursuit());
			r.push(`一个法老时代埃及的幻象。`);
			r.push(activeFS("FSEgyptianRevivalist", ["boughtItem.clothing.egypt"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"埃及复兴主义",
						() => {
							arc.FSEgyptianRevivalist = 4 + arc.FSEgyptianRevivalistInterest;
							arc.FSEgyptianRevivalistIncestPolicy = 0;
							App.UI.reload();
						}
					)
				);
				r.push(`是法老时代埃及的幻象。`);
				r.push(evaluation("FSEgyptianRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Egyptian Revivalism:</span> a vision of Pharaoh's Egypt.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (activeRevivalFS === RevivalSociety.EDO) {
			r.push(pursuit());
			r.push(`江户日本的愿景。`);
			r.push(activeFS("FSEdoRevivalist", ["boughtItem.clothing.kimono"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"江户复兴主义",
						() => {
							arc.FSEdoRevivalist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是江户日本的愿景。`);
				r.push(evaluation("FSEdoRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Edo Revivalism:</span> a vision of Edo Japan.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (activeRevivalFS === RevivalSociety.ARABIAN) {
			r.push(pursuit());
			r.push(`一个昔日苏丹国的幻象。`);
			r.push(activeFS("FSArabianRevivalist", ["boughtItem.clothing.harem"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"阿拉伯复兴主义",
						() => {
							arc.FSArabianRevivalist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是昔日苏丹国的幻象。`);
				r.push(evaluation("FSArabianRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Arabian Revivalism:</span> a vision of the Sultanate of old.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (activeRevivalFS === RevivalSociety.CHINESE) {
			r.push(pursuit());
			r.push(`古代中国的愿景。`);
			r.push(activeFS("FSChineseRevivalist", ["boughtItem.clothing.qipao"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"中国复兴主义",
						() => {
							arc.FSChineseRevivalist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是古代中国的幻象。`);
				r.push(evaluation("FSChineseRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Chinese Revivalism:</span> a vision of ancient China.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		r = [];
		if (activeRevivalFS === RevivalSociety.ANTEBELLUM) {
			r.push(pursuit());
			r.push(`一幅美国南北战争前南方的景象。`);
			r.push(activeFS("FSAntebellumRevivalist", ["boughtItem.clothing.antebellum"]));
		} else if (activeRevivalFS === null){
			if (FSCredits > 0) {
				r.push(
					App.UI.DOM.link(
						"战前复兴主义",
						() => {
							arc.FSAntebellumRevivalist = 4;
							App.UI.reload();
						}
					)
				);
				r.push(`是一幅美国南北战争前南方的景象。`);
				r.push(evaluation("FSAntebellumRevivalist"));
			} else {
				/* <span class="note"><span style="font-weight:Bold">Antebellum South:</span> a vision of the Antebellum South.</span>*/
			}
		}
		App.Events.addNode(p, r, "div");
		el.append(p);

		return el;

		function pursuit() {
			return App.UI.DOM.makeElement("span", "你正在追求", "bold");
		}

		/**
		 *
		 * @param {FC.FutureSociety} FS
		 * @param {Array} [itemArray]
		 */
		function activeFS(FS, itemArray) {
			const el = new DocumentFragment();
			const r = [];

			// Abandon
			if (FS === "FSRestart" && V.eugenicsFullControl !== 1) {
				r.push(`社会精英不会允许你放弃优生学。`);
			} else {
				r.push(
					App.UI.DOM.link(
						"放弃",
						() => {
							FutureSocieties.remove(FS);
							App.UI.reload();
						}
					)
				);
			}

			// Decoration
			if (FS !== "FSNull") {
				r.push(App.UI.FSChangeDecoration(FS, itemArray));
			}

			// Assistant
			if (V.policies.publicPA === 1) {
				if (App.Data.Assistant.appearanceForFS.get(FS).includes(V.assistant.appearance)) {
					const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('A');
					r.push(`随着${hisA}${V.assistant.appearance}的外观，`);
					r.push(
						App.UI.DOM.passageLink(V.assistant.name, "Personal assistant options")
					);
					r.push(`是实现这一目标的良好公众代言形象。`);
				}
			}

			App.Events.addNode(el, r);
			return el;
		}
	}
};
