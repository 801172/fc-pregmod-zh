/**
 * @param {FC.SlaveState} slave
 * @param {function():void} refresh
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.records = function(slave, refresh) {
	const el = new DocumentFragment();
	let r;
	let linkArray;
	const {
		He, His,
		his, him
	} = getPronouns(slave);

	if (V.studio === 1) {
		App.UI.DOM.appendNewElement("h3", el, "Media");
		slave.porn.spending = Math.clamp(Math.ceil(slave.porn.spending / 1000) * 1000, 0, 5000);

		if (slave.porn.prestige === 3) {
			App.UI.DOM.appendNewElement("div", el, `${He}在${slave.porn.fameType}色情领域声名显赫，以至于${his}的名气已能自我维持。`, ["note"]);
		} else {
			if (slave.porn.feed === 0) {
				r = [];
				r.push(`媒体中心没有发布${his}性生活的精彩片段。`);
				r.push(
					App.UI.DOM.link(
						"Release",
						() => {
							slave.porn.feed = 1;
							refresh();
						}
					)
				);
				App.Events.addNode(el, r, "div");
			} else {
				r = [];
				r.push(`媒体中心正在发布${his}性生活的精彩集锦`);
				if (slave.porn.spending < 500) {
					r.push(`给那些能找到它的人。`);
				} else if (slave.porn.spending < 2500) {
					r.push(`on several websites.`);
				} else if (slave.porn.spending > 5000) {
					r.push(`通过你以前的经销商。`);
				} else {
					r.push(`on many websites.`);
				}
				if (slave.porn.spending === 0) {
					linkArray = [];
					linkArray.push(
						App.UI.DOM.link(
							"Halt",
							() => {
								slave.porn.feed = 0;
								slave.porn.focus = "none";
								refresh();
							}
						)
					);
					linkArray.push(
						App.UI.DOM.link(
							"Publicize",
							() => {
								slave.porn.spending += 1000;
								refresh();
							},
							[],
							"",
							`每周将花费${cashFormat(1000)}。`
						)
					);
					r.push(App.UI.DOM.generateLinksStrip(linkArray));
					App.Events.addNode(el, r, "div");
				} else {
					r.push(
						App.UI.DOM.makeTextBox(
							slave.porn.spending,
							v => {
								slave.porn.spending = Math.clamp(v, 0, 5000);
								refresh();
							},
							true
						)
					);
					r.push(`每周都花费在宣传它们上。`);

					linkArray = [];
					linkArray.push(
						App.UI.DOM.link(
							"Halt",
							() => {
								slave.porn.spending = 0;
								slave.porn.feed = 0;
								slave.porn.focus = "none";
								refresh();
							}
						)
					);
					if (slave.porn.spending <= 4000) {
						linkArray.push(
							App.UI.DOM.link(
								"Increase",
								() => {
									slave.porn.spending += 1000;
									refresh();
								},
								[],
								"",
								`每周花费超过${cashFormat(5000)}将不会有效果。`
							)
						);
					}
					linkArray.push(
						App.UI.DOM.link(
							"Decrease",
							() => {
								slave.porn.spending -= 1000;
								refresh();
							}
						)
					);
					r.push(App.UI.DOM.generateLinksStrip(linkArray));
					App.Events.addNode(el, r, "div");
				}
				if (V.studioFeed === 1) {
					r = [];
					if (slave.porn.viewerCount < 100) {
						r.push(`${He}在色情领域的名气不足，无法看清${his}的信息流被标上了什么标签。`);
					} else {
						if (slave.porn.prestige > 0) {
							r.push(`${He}以${slave.porn.fameType === "generic" ? `standard, vanilla` : slave.porn.fameType} 色情${(slave.porn.prestige > 1) ? ` 而观众也已经习惯了期待 ${him}` : ``}.`);
						}
						if (slave.porn.focus === "none") {
							r.push(`你正允许${his}名观众引导${his}内容的方向。`);
						} else {
							r.push(`你正把注意力集中在${his}内容的${slave.porn.focus}方面。`);
						}
						r.push(App.Porn.genreChoiceLinks(slave, () => refresh()));
					}
					App.Events.addNode(el, r, "div");
				}
			}
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.combineNodes(App.Porn.makeFameProgressChart(slave)));
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.combineNodes("Current viewership breakdown:", App.Porn.makeViewershipChart(slave)));
		}
	}
	App.UI.DOM.appendNewElement("h3", el, "Financial");
	App.UI.DOM.appendNewElement("p", el, slaveExpenses(slave));

	App.UI.DOM.appendNewElement("h3", el, `Statistics`);
	App.UI.DOM.appendNewElement("p", el, statistics());

	if (V.debugMode === 1) {
		App.UI.DOM.appendNewElement("h3", el, `Recent Sex Acts`);
		const recentDiv = App.UI.DOM.appendNewElement('div', el);
		App.Events.addNode(recentDiv, App.Desc.recentSexualHistory(slave));
	}

	if (V.experimental.slaveHistory) {
		App.UI.DOM.appendNewElement("h3", el, `History Graph`);
		App.UI.DOM.appendNewElement("p", el, slaveHistoryGraph(slave));
	}

	/**
	 * @returns {HTMLDivElement}
	 */
	function statistics() {
		const div = document.createElement("div");
		const text = [];

		const slaves = [...slave.partners].filter(i => i > 0);
		const ownedSlaves = slaves.filter(s => getSlave(s));
		const unownedSlaves = slaves.length - ownedSlaves.length;
		const other = [];

		const ownedSlavesSpan = document.createElement("span");

		for (let i = 0; i < ownedSlaves.length; i++) {
			const innerSpan = document.createElement("span");
			const target = getSlave(ownedSlaves[i]);

			innerSpan.style.display = 'inline-block';	// hack to prevent span breaking line and giving unusable tooltip
			innerSpan.style.marginRight = '4px';

			if (ownedSlaves.length > 1) {
				if (i === ownedSlaves.length - 1) {
					innerSpan.append(
						` and `,
						contextualIntro(slave, target, true),
					);

					if (unownedSlaves > 0) {
						innerSpan.append(`, 以及你目前尚未拥有的${numberWithPlural(unownedSlaves, 'slave')}`);
					}

					innerSpan.append(`.`);
				} else {
					innerSpan.append(contextualIntro(slave, target, true));

					if (ownedSlaves.length > 2) {
						innerSpan.append(`, `);
					}
				}
			} else {
				innerSpan.append(
					contextualIntro(slave, target, true, true),
					`.`,
				);
			}

			ownedSlavesSpan.append(innerSpan);
		}

		const partners = new Map([
			[SID.PC, "you"],
			[SID.CITIZEN, `${V.arcologies[0].name}的公民`],
			[SID.FORMERMASTER, `your former master`],
			[SID.ARCOWNER, `another arcology owner`],
			[SID.ELITE, `社会精英成员`],
			[SID.ANIMAL, `your animals`],
			[SID.FUTA, `扶她姐妹会成员`],
		]);

		for (const [ID, name] of partners) {
			if (slave.partners.has(ID)) {
				other.push(name);
			}
		}

		const link = App.UI.DOM.link(`${numberWithPluralOne(slaves.length, 'other slave')}`, () => {
			const innerDiv = document.createElement("div");

			innerDiv.append(
				`${slave.slaveName}有 ${other.length > 0 ? `been fucked by ${toSentence(other)}, as well as ` : `slept with `}`,
				ownedSlavesSpan
			);

			App.UI.DOM.replace(div, innerDiv);
		});

		if (slaves.length > 0) {
			text.push(
				`${He} 已经和...发生过性关系`,
				link,
				`so far.`,
			);
		}

		if (other.length > 0) {
			text.push(`${He} 有 ${slaves.length > 0 ? `also` : `only`} had sex with ${toSentence(other)}.`);
		}

		if (V.showSexualHistory === 1 && V.ui !== "start") {
			text.push(App.Desc.sexualHistory(slave));
		}

		App.Events.addNode(div, text);

		return div;
	}

	r = [];
	linkArray = [];
	if (V.slaveCostFactor > 1) {
		r.push(App.UI.DOM.makeElement("span", `奴隶市场行情走高；奴隶价格高昂。`, ["yellow"]));
	} else if (V.slaveCostFactor < 1) {
		r.push(App.UI.DOM.makeElement("span", `奴隶市场行情走低；奴隶价格低廉。`, ["yellow"]));
	}

	if (slaveCount() < 2) {
		r.push("你不能卖掉你最后一个奴隶");
	} else if (slave.origin === "你从弃尸场买下了$him，她已彻底崩溃。" && (V.week - slave.weekAcquired <= 8)) {
		r.push(`被弃置的奴隶在出售前必须至少留置两个月以确保健康。`);
	} else {
		if (slave.accent < 4) {
			linkArray.push(
				App.UI.DOM.link(
					`Sell ${him}`,
					() => {
						cashX(-500, "personalBusiness", slave);
					},
					[],
					"Sell Slave",
					`将${him}挂牌出售将花费${cashFormat(500)}`
				)
			);
		} else {
			r.push(`${His}缺乏语言和基本生活技能，对大多数奴隶鉴定师来说是个危险信号。${He}必须不能表现得像个孩子，才能在不引起怀疑的情况下被卖掉。`);
		}
		if ((V.seeAge !== 0) && (slave.indenture < 1)) {
			linkArray.push(
				App.UI.DOM.passageLink(
					`Retire ${him}`,
					"retire",
				)
			);
		}
		linkArray.push(
			App.UI.DOM.passageLink(
				`Discard ${him}`,
				"Discard Confirm",
			)
		);
		if (V.seeExtreme) {
			if (V.threatened[0].includes(slave.ID)) {
				linkArray.push(
					App.UI.DOM.disabledLink(
						`Threaten ${his} life`,
						[
							`这周你已经威胁过${him}了。`,
						]
					)
				);
			} else {
				linkArray.push(
					App.UI.DOM.passageLink(
						`Threaten ${his} life`,
						"KillSlave",
						() => {
							V.threatened[0].push(slave.ID);
						}
					)
				);
			}
		}
	}
	linkArray.push(
		App.UI.DOM.passageLink(
			`Export this slave`,
			"Export Slave",
		)
	);
	if (V.slaveBotGeneration) {
		linkArray.push(
			App.UI.DOM.passageLink(
				`Create slave bot`,
				"Create Slave Bot",
			)
		);
	}
	if (V.cheatMode) {
		linkArray.push(
			App.UI.DOM.passageLink(
				`Import a slave`,
				"Import Slave",
			)
		);

		linkArray.push(
			App.UI.DOM.passageLink(
				`Import from Character Card`,
				"Import Slave CC",
			)
		);
	}


	r.push(App.UI.DOM.generateLinksStrip(linkArray));
	App.Events.addNode(el, r, "p");
	return el;
};
