
/** @returns {DocumentFragment} */
App.UI.Player.personalAttention = function() {
	const frag = new DocumentFragment();

	App.UI.DOM.appendNewElement("h1", frag, `Personal Attention`);

	V.nextButton = "Back to Main";
	V.nextLink = "Main";

	// set up div for refreshing options
	const refreshDiv = App.UI.DOM.appendNewElement("div", frag, content());

	return frag;

	/** @returns {DocumentFragment} */
	function content() {
		const frag = new DocumentFragment();

		// ensure only the maximum number of slaves are being trained
		if (V.personalAttention.slaves && V.personalAttention.slaves.length > (V.PC.skill.slaving >= 100 ? 2 : 1)) {
			V.personalAttention.slaves.shift();
		}

		frag.append(
			focus(),
			proclamations(),
			skills(),
			attention(),
			slaves(),
		);

		return frag;
	}

	/** @returns {HTMLDivElement} */
	function focus() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
		const text = [];
		const links = [];
		App.UI.DOM.appendNewElement("h2", div, `Focus`);

		if (!onBedRest(V.PC, true)) {
			text.push(`This week you are`);
		} else {
			text.push(`在完成强制卧床休息后，你`);
		}

		if (V.personalAttention.task === PersonalAttention.TRAINING) {
			const r = [];
			for (const slave of V.personalAttention.slaves) {
				slave.objective = slave.objective || getRegimen(getSlave(slave.ID));
				r.push(`<span class="slave-name">${SlaveFullName(getSlave(slave.ID))}</span> to <span class="bold">${App.PersonalAttention.getText(slave.objective, getSlave(slave.ID))}</span>`);
			}
			text.push(`training ${toSentence(r)}.`);
		} else {
			switch (V.personalAttention.task) {
				case PersonalAttention.WHORING:
					if (isPCCareerInCategory("escort")) {
						text.push(`用自己的身体赚些外快。`);
					} else {
						text.push(`为了急需的钱出卖自己的身体。`);
					}
					break;
				case PersonalAttention.MAID:
					text.push(`运用你的持家技能帮助降低家中的维护费用。`);
					break;
				case PersonalAttention.BUSINESS:
					text.push(`运用你的商业头脑赚点外快。`);
					break;
				case PersonalAttention.IMAGE:
					text.push(`会改善你的公众形象。`);
					break;
				case PersonalAttention.SMUGGLING:
					text.push(`打算试着赚点轻松（但不干净）的钱。`);
					break;
				case PersonalAttention.SURVEY:
					text.push(`亲自勘察${V.arcologies[0].name}的防御。`);
					break;
				case PersonalAttention.DEVELOPMENT:
					text.push(`将尝试通过为当地发展项目贡献你的才能，来帮助提升${V.arcologies[0].name}的繁荣度。`);
					break;
				case PersonalAttention.TECH:
					text.push(`外包你的黑客技能来赚点外快。`);
					break;
				case PersonalAttention.FIGHT:
					text.push(`fighting for money.`);
					break;
				case PersonalAttention.SUPPORT_HG:
					text.push(`去在${getPronouns(S.HeadGirl).his}的日常起居中照顾${S.HeadGirl.slaveName}。`);
					break;
				case PersonalAttention.SEX:
					text.push(`要尽可能多地做爱。`);
					break;
				case PersonalAttention.RELAX:
					text.push(`什么都不做，享受你的休息时间。`);
					break;
				case PersonalAttention.STUDY:
					text.push(`致力于你的通识教育。`);
					break;
				case PersonalAttention.GED:
					text.push(`努力完成你的通识教育。`);
					break;
				case PersonalAttention.EDUCATION:
					text.push(`致力于继续深造。`);
					break;
				case PersonalAttention.TEST:
					text.push(`证明自己以获得受认可的文凭。`);
					break;
				case PersonalAttention.TRADE:
					text.push(`training in trade.`);
					break;
				case PersonalAttention.WAR:
					text.push(`training in warfare.`);
					break;
				case PersonalAttention.SLAVING:
					text.push(`training in slaving.`);
					break;
				case PersonalAttention.ENGINEERING:
					text.push(`training in engineering.`);
					break;
				case PersonalAttention.MEDICINE:
					text.push(`training in medicine.`);
					break;
				case PersonalAttention.HACKING:
					text.push(`training in hacking.`);
					break;
				case PersonalAttention.PROCLAMATION:
					if (V.SecExp.proclamation.type === "security") {
						text.push(`颁布关于${V.arcologies[0].name}安全的新公告。`);
					} else {
						text.push(`就 ${V.arcologies[0].name} 的犯罪问题发布新的公告。`);
					}
					break;
				default:
					throw new Error(`未知的 V.personalAttention.task 值 '${V.personalAttention.task}'。请报告此问题。`);
			}
		}

		App.Events.addNode(div, text);

		addFocusLinks(links,
			{
				link: `Focus on "connecting"`,
				value: PersonalAttention.WHORING,
				prereqs: [
					() => isPCCareerInCategory("escort"),
				],
			},
			{
				link: `出卖身体换取一些快钱 ¤`,
				value: PersonalAttention.WHORING,
				prereqs: [
					() => !isPCCareerInCategory("escort"),
					() => V.cash < -5000
				],
			},
			{
				link: `Maintain your home`,
				value: PersonalAttention.MAID,
				prereqs: [
					() => isPCCareerInCategory("servant"),
				],
			},
			/*
			{
				link: `Get an education`,
				value: PersonalAttention.STUDY,
				prereqs: [
					() => V.PC.intelligenceImplant < 10,
				],
			},
			{
				link: `Take a GED exam`,
				value: PersonalAttention.GED,
				prereqs: [
					() => (V.PC.intelligenceImplant === 10 || V.PC.intelligence >= 50),
					() => V.cash >= 5000,
				],
			},
			{
				link: `Further your education`,
				value: PersonalAttention.EDUCATION,
				prereqs: [
					() => V.PC.intelligenceImplant < 20,
					() => V.cash >= 10000,
				],
			},
			{
				link: `Finish your education`,
				value: PersonalAttention.TEST,
				prereqs: [
					() => V.PC.intelligenceImplant === 20,
					() => V.cash >= 50000,
				],
			},
			*/
			{
				link: `Focus on business`,
				value: PersonalAttention.BUSINESS,
				prereqs: [
					() => ((!isPCCareerInCategory("escort") && !isPCCareerInCategory("servant")) || V.PC.skill.trading > 50),
				],
			},
			{
				link: `帮人“传递”东西`,
				value: PersonalAttention.SMUGGLING,
				prereqs: [
					() => isPCCareerInCategory("gang"),
				],
			},
			/*
			{
				link: `改善你的公众形象`,
				value: PersonalAttention.IMAGE,
				prereqs: [
					() => isMovable(V.PC),
					() => !isTrapped(V.PC),
				],
			},
			*/
			{
				link: `亲自视察你的生态建筑防御`,
				value: PersonalAttention.SURVEY,
				prereqs: [
					() => V.PC.skill.warfare > 25,
				],
			},
			{
				link: `为本地开发项目做出贡献`,
				value: PersonalAttention.DEVELOPMENT,
				prereqs: [
					() => V.PC.skill.engineering > 25,
					() => V.arcologies[0].prosperity + 1 * (1 + Math.ceil(V.PC.skill.engineering / 100)) < V.AProsperityCap,
				],
			},
			{
				link: `出售你的入侵服务`,
				value: PersonalAttention.TECH,
				prereqs: [
					() => V.PC.skill.hacking > 25,
				],
			},
			/*
			{
				link: `Bet on your fists`,
				value: PersonalAttention.FIGHT,
				prereqs: [
					() => V.PC.skill.combat > 20,
					() => canWalk(V.PC),
					() => hasAnyArms(V.PC),
				],
			},
			*/
			{
				link: `Support your Head Girl`,
				value: PersonalAttention.SUPPORT_HG,
				prereqs: [
					() => !!S.HeadGirl,
				],
			},
			{
				link: `Focus on sex`,
				value: PersonalAttention.SEX,
			},
			{
				link: `Take a break`,
				value: PersonalAttention.RELAX,
			},
		);

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);

		return div;

		/**
		 * @param {Array<HTMLSpanElement|HTMLAnchorElement>} links
		 * @param {{link: string, value: PersonalAttention, prereqs?: Array<function():boolean>}[]} args
		 */
		function addFocusLinks(links, ...args) {
			args.forEach(link => {
				if (!link.prereqs || link.prereqs.every(prereq => prereq())) {
					if (V.personalAttention.task === link.value) {
						links.push(App.UI.DOM.disabledLink(link.link, [
							`Currently selected.`,
						]));
					} else {
						links.push(App.UI.DOM.link(link.link, () => {
							V.personalAttention = {task: link.value};

							refresh();
						}));
					}
				}
			});
		}
	}

	/** @returns {HTMLDivElement} */
	function proclamations() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);

		const links = [];

		if (V.secExpEnabled) {
			App.UI.DOM.appendNewElement("h2", div, `Proclamations`);

			if (V.SecExp.proclamation.cooldown === 0) {
				const options = new App.UI.OptionsGroup();
				const option = options.addOption(null, "currency", V.SecExp.proclamation);

				App.UI.DOM.appendNewElement("div", div, `你可以用这一周发布公告，这是一种强有力的工具，会对弧光城立即产生明显的效果。`, ['note']);

				App.Events.addNode(div, [
					`你正在使用<span class="bold">${V.SecExp.proclamation.currency || 'cash'}。</span>`,
				]);

				if (V.SecExp.core.authority >= 2000) {
					option.addValue(`Authority`, 'authority');
				}

				if (V.rep >= 4000) {
					option.addValue(`Reputation`, 'reputation');
				}

				option.addValue(`Cash`, 'cash');

				App.UI.DOM.appendNewElement("div", div, options.render(), ['margin-left']);

				if (V.SecExp.core.authority >= 2000 ||
					V.rep >= 4000 ||
					V.cash >= 8000) {
					if (V.personalAttention.task === PersonalAttention.PROCLAMATION) {
						if (V.SecExp.proclamation.type === "security") {
							links.push(
								App.UI.DOM.disabledLink(`发布关于治安的公告`, [
									`Currently selected.`
								]),

								App.UI.DOM.link(`发布关于犯罪的公告`, () => {
									V.personalAttention.task = PersonalAttention.PROCLAMATION;
									V.SecExp.proclamation.type = "crime";

									refresh();
								},
								null, ``, `You will use your ${V.SecExp.proclamation.currency === "authority"
									? `control over the arcology`
									: V.SecExp.proclamation.currency === "reputation"
										? `great influence`
										: `vast financial means`
								} 强制逮捕嫌疑公民，而无需经过正常的法律程序。`),
							);
						} else {
							links.push(
								App.UI.DOM.link(`发布关于治安的公告`, () => {
									V.personalAttention.task = PersonalAttention.PROCLAMATION;
									V.SecExp.proclamation.type = "security";

									refresh();
								},
								null, ``, `You will use your ${V.SecExp.proclamation.currency === "authority"
									? `control over the arcology`
									: V.SecExp.proclamation.currency === "reputation"
										? `great influence`
										: `vast financial means`
								} 为了生态建筑的利益，强迫公民交出敏感信息。`),

								App.UI.DOM.disabledLink(`发布关于犯罪的公告`, [
									`Currently selected.`
								]),
							);
						}
					} else {
						links.push(
							App.UI.DOM.link(`发布关于治安的公告`, () => {
								V.personalAttention.task = PersonalAttention.PROCLAMATION;
								V.SecExp.proclamation.type = "security";

								refresh();
							},
							null, ``, `You will use your ${V.SecExp.proclamation.currency === "authority"
								? `control over the arcology`
								: V.SecExp.proclamation.currency === "reputation"
									? `great influence`
									: `vast financial means`
							} 为了生态建筑的利益，强迫公民交出敏感信息。`),

							App.UI.DOM.link(`发布关于犯罪的公告`, () => {
								V.personalAttention.task = PersonalAttention.PROCLAMATION;
								V.SecExp.proclamation.type = "crime";

								refresh();
							},
							null, ``, `You will use your ${V.SecExp.proclamation.currency === "authority"
								? `control over the arcology`
								: V.SecExp.proclamation.currency === "reputation"
									? `great influence`
									: `vast financial means`
							} 强制逮捕嫌疑公民，而无需经过正常的法律程序。`),
						);
					}

					App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
				}
			} else {
				App.UI.DOM.appendNewElement("div", div, `现在发布另一项公告还为时过早。下一项将在 ${numberWithPluralOne(V.SecExp.proclamation.cooldown, "week")} 后可用。`, ['note']);
			}
		}

		return div;
	}

	/** @returns {HTMLDivElement} */
	function skills() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
		const cost = 10000 * V.AgeEffectOnTrainerPricingPC;

		App.UI.DOM.appendNewElement("h2", div, `Skills`);

		div.append(addSkills(
			{
				skill: "trading",
				text: `trader`,
				link: {
					value: PersonalAttention.TRADE,
					text: `雇佣一名商人训练你的商业`,
				},
			},
			{
				skill: "warfare",
				text: `tactician`,
				link: {
					value: PersonalAttention.WAR,
					text: `雇佣一名佣兵训练你的战技`,
				},
			},
			{
				skill: "slaving",
				text: `slaver`,
				link: {
					value: PersonalAttention.SLAVING,
					text: `雇佣一名奴隶贩训练你的奴役技巧`,
				},
			},
			{
				skill: "engineering",
				text: `arcology engineer`,
				link: {
					value: PersonalAttention.ENGINEERING,
					text: `雇一名工程师教你生态建筑学`,
				},
			},
			{
				skill: "medicine",
				text: `surgeon`,
				link: {
					value: PersonalAttention.MEDICINE,
					text: `雇佣一名医生训练你的医术`,
				},
			},
			{
				skill: "hacking",
				text: `hacker`,
				link: {
					value: PersonalAttention.HACKING,
					text: `雇佣一名专家训练你的黑客技术`,
				},
			},
		));

		return div;

		/**
		 * @param {Array<{skill: string, text: string, link: {value: FC.PersonalAttention, text: string}}>} args
		 * @returns {HTMLDivElement}
		 */
		function addSkills(...args) {
			const div = document.createElement("div");
			const skillMaster = [];

			args.forEach(skill => {
				div.append(
					addSkill(skill.skill, skill.text, {
						value: skill.link.value,
						text: skill.link.text,
					}),
				);
			});

			if (skillMaster.length > 0) {
				div.append(`你是${toSentence(skillMaster)}大师。`);
			}
			return div;

			/**
			 * @param {string} skill
			 * @param {string} text
			 * @param {{value: PersonalAttention, text: string}} link
			 */
			function addSkill(skill, text, link) {
				const div = document.createElement("div");

				if (V.PC.skill[skill] >= 100) {
					skillMaster.push(`${text}`);
				} else {
					if (V.PC.skill[skill] > 60) {
						div.append(`你是一名 ${text} 专家。`);
					} else if (V.PC.skill[skill] > 30) {
						div.append(`你具备作为 ${addA(text)} 的一定技能。`);
					} else if (V.PC.skill[skill] > 10) {
						div.append(`你具备作为 ${addA(text)} 的基础知识。`);
					} else {
						div.append(`你完全没有作为 ${addA(text)} 的知识。`);
					}

					addLink(div, {
						value: link.value,
						link: link.text,
					});
				}

				return div;

				/**
				 * @param {HTMLDivElement} div
				 * @param {{value: PersonalAttention, link: string}} skill
				 */
				function addLink(div, skill) {
					if (V.personalAttention.task === skill.value) {
						App.UI.DOM.appendNewElement("div", div, App.UI.DOM.disabledLink(skill.link, [
							`Currently selected.`,
						]), ['margin-left']);
					} else {
						App.UI.DOM.appendNewElement("div", div, App.UI.DOM.link(skill.link, () => {
							V.personalAttention = {task: skill.value};

							refresh();
						}, null, '', `训练每周将花费${cashFormat(cost)}。`), ['margin-left']);
					}
				}
			}
		}
	}

	/** @returns {DocumentFragment} */
	function attention() {
		/**
		 * @param {number} index
		 * @param {string} text
		 * @param {FC.PersonalAttentionTrainingObjective} target
		 * @param {string} [tooltip]
		 * @returns {HTMLSpanElement|HTMLAnchorElement}
		 */
		function attentionLink(index, text, target, tooltip) {
			if (V.personalAttention.slaves[index].objective === target) {
				return App.UI.DOM.disabledLink(text, [
					'Currently selected.'
				]);
			} else {
				return App.UI.DOM.link(text, () => {
					V.personalAttention.slaves[index].objective = target;
					refresh();
				}, null, '', tooltip);
			}
		}

		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", frag, `Slaves`);
		if (!V.personalAttention.slaves || V.personalAttention.slaves.length === 0) {
			frag.append(`你尚未选择一名奴隶供你亲自关注。`);
		} else {
			for (let i = 0; i < V.personalAttention.slaves.length; i++) {
				const div = App.UI.DOM.appendNewElement("div", frag, null, ['margin-bottom', 'card']);
				const slave = getSlave(V.personalAttention.slaves[i].ID);
				const regimen = V.personalAttention.slaves[i].objective;
				div.id = `attention-${slave.ID}`;	// used for scrolling back up after selecting a slave
				if (V.personalAttention.slaves.filter(s => s.ID === slave.ID).length > 1) {
					V.personalAttention.slaves = [];
				}

				const {He, him, his} = getPronouns(slave);
				let text = [];
				let links = [];
				V.personalAttention.slaves[i].objective = V.personalAttention.slaves[i].objective || getRegimen(slave);
				text.push(
					`You will give`,
					App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)),
					`你本周对${App.PersonalAttention.getText(V.personalAttention.slaves[i].objective, slave)}给予了亲自关注。`,
					App.UI.DOM.link(`停止`, () => {
						if (V.personalAttention.slaves.length === 1) {
							V.personalAttention = {task: PersonalAttention.SEX};
						} else {
							V.personalAttention.slaves.deleteAt(i);
						}
						refresh();
					}),
				);
				App.Events.addNode(div, text);
				App.UI.DOM.appendNewElement("h3", div, `Change training objective`);

				// HORNY
				if (isHorny(V.PC) && !isPlayerFrigid()) {
					if (canDoAnal(slave) || canDoVaginal(slave)) {
						if (canAchieveErection(V.PC) || V.PC.clit >= 3) {
							links.push(attentionLink(i, `在${him}中满足你的欲望`, "ravish"));
						} else if (V.PC.vagina >= 0) {
							links.push(attentionLink(i, `在 ${him} 的肛门中使用双头 dildo 满足你的欲望`, "ravish"));
						} else if (V.PC.dick > 0) {
							links.push(App.UI.DOM.disabledLink(`在${him}中满足你的欲望`, [
								`你想蹂躏${him}，却硬不起来。真他妈扯淡！`
							]));
						}
					}
					if (V.PC.vagina >= 0) {
						if (canPenetrate(slave)) {
							links.push(attentionLink(i, `直到你满意为止，接受被操`, "ravished"));
						} else if (!canAchieveErection(slave) && slave.dick > 0) {
							links.push(App.UI.DOM.disabledLink(`直到你满意为止，接受被操`, [
								`你需要鸡巴，但${his}完全没用！`
							]));
						}
					}
				}

				// Devotion
				App.Events.addNode(div, [
					`Current devotion: `,
					devotionText(slave),
				]);
				if (slave.devotion <= 20 && slave.trust >= -20) {
					links.push(
						attentionLink(i, `Break ${his} will`, "break will"),
						attentionLink(i, `使用强化调教技巧`, "harshly break will"),
					);
				} else {
					links.push(attentionLink(i, `Build ${his} devotion`, "build devotion"));
				}

				// Sexuality
				if (!slave.fetishKnown || !slave.attrKnown) {
					links.push(attentionLink(i, `探索 ${his} 的性取向与癖好`, "explore sexuality"));
				} else {
					links.push(App.UI.DOM.disabledLink(`探索 ${his} 的性取向与癖好`, [
						`你已经了解 ${his} 的性取向。`
					]));
				}

				// Education
				const whoreSkillCap = isPCCareerInCategory("escort") ? 60 : 30;
				if (slave.devotion <= 20 && slave.trust >= -20) {
					links.push(App.UI.DOM.disabledLink(`Teach ${him}`, [
						`${He} 太不听话了，学不了性技巧`
					]));
				} else if (slave.skill.anal >= 100 &&
					slave.skill.oral >= 100 &&
					slave.skill.penetrative >= 30 &&
					slave.skill.whoring >= whoreSkillCap &&
					slave.skill.entertainment >= whoreSkillCap) {
					if (slave.skill.vaginal >= 100) {
						links.push(App.UI.DOM.disabledLink(`Teach ${him}`, [
							`${He}已掌握你能教授的所有技能`
						]));
					} else if (slave.vagina < 0) {
						links.push(App.UI.DOM.disabledLink(`Teach ${him}`, [
							`${He}知道你可以教奴隶所有没有阴道的技能。`
						]));
					} else {
						links.push(attentionLink(i, `Teach ${him}`, "learn skills"));
					}
				} else {
					links.push(attentionLink(i, `Teach ${him}`, "learn skills"));
				}
				if (canWalk(V.PC) && hasBothArms(V.PC) && V.PC.skill.combat > 30) {
					if (slave.assignment === Job.BODYGUARD || (slave.devotion + slave.trust >= 190 && canWalk(slave) && hasBothArms(slave))) {
						if (slave.skill.combat < V.PC.skill.combat - (130 - (V.PC.intelligence + V.PC.intelligenceImplant))) {
							links.push(attentionLink(i, `训练 ${him} 战斗`, "combat training"));
						} else if (slave.skill.combat > 30) {
							links.push(attentionLink(i, `Spar with ${him}`, "spar"));
						}
					}
				}

				// Health
				App.Events.addNode(div, [
					`Current health: `,
					healthText(slave),
				]);
				links.push(attentionLink(i, `Care for ${him}`, "health"));
				if (!FutureSocieties.isActive('FSPaternalist')) {
					if (getPersonalAttention(null, "torture")) {
						links.push(App.UI.DOM.disabledLink(`Make ${him} suffer`, [
							`你一次只能折磨一个奴隶`
						]));
					} else {
						links.push(attentionLink(i, `Make ${him} suffer`, "torture"));
					}
				}
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
				links = [];

				// Behavioral Flaws
				if (slave.behavioralFlaw !== "none") {
					const existingQuirk = slave.behavioralQuirk !== 'none' ? slave.behavioralQuirk : '';
					const r = new SpacedTextAccumulator(div);

					div.append(
						App.UI.DOM.makeElement("h3", `纠正行为缺陷`)
					);

					if (existingQuirk) {
						r.push("Current behavioral quirk:", App.UI.DOM.makeElement("span", `${capFirstChar(existingQuirk)}.`, ['green']));
					}
					r.push("Current behavioral flaw:", App.UI.DOM.makeElement("span", `${capFirstChar(slave.behavioralFlaw)}.`, ["red"]));
					r.toNode("div");
					links.push(attentionLink(i, `移除${his}行为缺陷`, "fix behavioral flaw"));

					if (slave.devotion < -20) {
						links.push(App.UI.DOM.disabledLink(`减轻 ${his} 的行为缺陷`, [
							`必须先击垮${He}，才能弱化${his}的缺陷`
						]));
					} else {
						links.push(attentionLink(i, `减轻 ${his} 的行为缺陷`, "soften behavioral flaw", existingQuirk && `将替换现有的癖好。`));
					}

					App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
					links = [];
				}

				div.append(
					App.UI.DOM.makeElement("h3", `诱发行为缺陷`),
				);
				addLinks(
					slave,
					regimen,
					links,
					i,
					{
						quirk: "confident",
						flaw: "arrogant",
						type: "induce arrogance",
						link: `Arrogance`,
					},
					{
						quirk: "cutting",
						flaw: "bitchy",
						type: "induce bitchiness",
						link: `Bitchiness`,
					},
					{
						quirk: "funny",
						flaw: "odd",
						type: "induce odd behavior",
						link: `Odd behavior`,
					},
					{
						quirk: "adores women",
						flaw: "hates men",
						type: "诱发对男性的憎恨",
						link: `Hatred of men`,
					},
					{
						quirk: "adores men",
						flaw: "hates women",
						type: "诱发对女性的憎恨",
						link: `Hatred of women`,
					},
					{
						quirk: "fitness",
						flaw: "gluttonous",
						type: "induce gluttony",
						link: `Gluttony`,
					},
					{
						quirk: "insecure",
						flaw: "anorexic",
						type: "induce anorexia",
						link: `Anorexia`,
					},
					{
						quirk: "sinful",
						flaw: "devout",
						type: "induce religious devotion",
						link: `Religious devotion`,
					},
					{
						quirk: "advocate",
						flaw: "liberated",
						type: "induce liberation",
						link: `Liberation`,
					},
				);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
				links = [];

				// Sexual Flaws
				if (slave.sexualFlaw !== "none") {
					const isParaphilia = App.Data.misc.paraphiliaList.includes(slave.sexualFlaw);
					const existingQuirk = slave.sexualQuirk !== 'none' ? slave.sexualQuirk : '';
					const r = new SpacedTextAccumulator(div);

					div.append(
						App.UI.DOM.makeElement("h3", `纠正性缺陷`)
					);

					if (existingQuirk) {
						r.push("Current sexual quirk:", App.UI.DOM.makeElement("span", `${capFirstChar(existingQuirk)}.`, ['green']));
					}
					r.push("Current sexual flaw:", App.UI.DOM.makeElement("span", `${capFirstChar(slave.sexualFlaw)}.`, isParaphilia ? ["yellow"] : ["red"]));
					r.toNode("div");
					links.push(attentionLink(i, `移除${his} ${isParaphilia ? "paraphilia" : "sexual flaw"}`, "fix sexual flaw"));

					if (slave.devotion < -20) {
						links.push(App.UI.DOM.disabledLink(`减轻 ${his} 的性缺陷`, [
							`必须先击垮${He}，才能弱化${his}的缺陷`
						]));
					} else if (isParaphilia) {
						links.push(App.UI.DOM.disabledLink(`减轻 ${his} 的性缺陷`, [
							`性偏好无法软化`
						]));
					} else {
						links.push(attentionLink(i, `减轻 ${his} 的性缺陷`, "soften sexual flaw", existingQuirk && `将替换现有的癖好。`));
					}

					App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
					links = [];
				}


				div.append(
					App.UI.DOM.makeElement("h3", `诱发性缺陷`),
				);
				addLinks(
					slave,
					regimen,
					links,
					i,
					{
						quirk: "gagfuck queen",
						flaw: "hates oral",
						type: "诱发对口交的憎恨",
						link: `Hatred of oral`,
					},
					{
						quirk: "painal queen",
						flaw: "hates anal",
						type: "诱发对肛门的厌恶",
						link: `Hatred of anal`,
					},
					{
						quirk: "strugglefuck queen",
						flaw: "hates penetration",
						type: "诱发对插入的憎恨",
						link: `Hatred of penetration`,
					},
					{
						quirk: "tease",
						flaw: "shamefast",
						type: "induce shame",
						link: `Shame`,
					},
					{
						quirk: "romantic",
						flaw: "idealistic",
						type: "induce sexual idealism",
						link: `Sexual idealism`,
					},
					{
						quirk: "perverted",
						flaw: "repressed",
						type: "induce sexual repression",
						link: `Sexual repression`,
					},
					{
						quirk: "caring",
						flaw: "apathetic",
						type: "induce sexual apathy",
						link: `Sexual apathy`,
					},
					{
						quirk: "unflinching",
						flaw: "crude",
						type: "induce crudity",
						link: `Crudity`,
					},
					{
						quirk: "size queen",
						flaw: "judgemental",
						type: "induce judgement",
						link: `Judgment`,
					},
				);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
				links = [];

				// Paraphilias
				App.UI.DOM.appendNewElement("h3", div, `Induce a paraphilia`);
				if (slave.fetishStrength >= 95) {
					addLinks(
						slave,
						regimen,
						links,
						i,
						{
							fetish: "cumslut",
							flaw: "cum addict",
							type: "induce cum addiction",
							link: `Cum addiction`,
						},
						{
							fetish: "buttslut",
							flaw: "anal addict",
							type: "induce anal addiction",
							link: `Anal addiction`,
						},
						{
							fetish: "humiliation",
							flaw: "attention whore",
							type: "induce attention whoring",
							link: `Attention whoring`,
						},
						{
							fetish: "boobs",
							flaw: "breast growth",
							type: "诱发对乳房增长的痴迷",
							link: `Breast growth obsession`,
						},
						{
							fetish: "dom",
							flaw: "abusive",
							type: "induce abusiveness",
							link: `Abusiveness`,
						},
						{
							fetish: "sadist",
							flaw: "malicious",
							type: "induce maliciousness",
							link: `Maliciousness`,
						},
						{
							fetish: "masochist",
							flaw: "self hating",
							type: "induce self hatred",
							link: `Self hatred`,
						},
						{
							fetish: "submissive",
							flaw: "neglectful",
							type: "诱发性方面的自我忽视",
							link: `Sexual self neglect`,
						},
						{
							fetish: "pregnancy",
							flaw: "breeder",
							type: "induce breeding obsession",
							link: `Breeding obsession`,
						},
					);
					App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
					links = [];
				} else {
					App.UI.DOM.appendNewElement("div", div, `强烈的恋物癖可以诱发性倒错。`, ['note', 'margin-left']);
				}
			}
		}

		return frag;

		/**
		 * @typedef Link
		 *
		 * @property {FC.SexualFlaw|FC.BehavioralFlaw} flaw
		 * @property {FC.SexualQuirk|FC.BehavioralQuirk} [quirk]
		 * @property {FC.Fetish} [fetish]
		 * @property {FC.PersonalAttentionTrainingObjective} type
		 * @property {string} link
		 */

		/**
		 *
		 * @param {FC.SlaveState} slave
		 * @param {string} regimen
		 * @param {Array<HTMLAnchorElement|HTMLSpanElement>} links
		 * @param {number} index
		 * @param {Link[]} args
		 */
		function addLinks(slave, regimen, links, index, ...args) {
			args.forEach(link => {
				if (slave.sexualFlaw !== link.flaw &&
					slave.behavioralFlaw !== link.flaw &&
					(!link.quirk || slave.sexualQuirk !== link.quirk &&
						slave.behavioralQuirk !== link.quirk) &&
					(!link.fetish || slave.fetish === link.fetish)) {
					if (regimen === link.type) {
						links.push(App.UI.DOM.disabledLink(link.link, [
							`Currently selected.`,
						]));
					} else {
						links.push(App.UI.DOM.link(link.link, () => {
							V.personalAttention.slaves[index].objective = link.type;

							refresh();
						}, null, '', `诱导缺陷很困难，而且不利于奴隶的服从。`));
					}
				}
			});
		}
	}

	/** @returns {HTMLDivElement} */
	function slaves() {
		const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
		App.UI.DOM.appendNewElement("h3", div, `选择一名要训练的奴隶`);
		if (V.PC.skill.slaving >= 100) {
			App.Events.addNode(div, [
				`你的<span class="skill player">奴役经验</span>使你每周能将注意力分配给不止一个奴隶，效率略有降低。`
			], "div", ['note', 'margin-left']);
		}

		div.append(App.UI.SlaveList.slaveSelectionList(
			s => (assignmentVisible(s) || App.Entity.facilities.masterSuite.isHosted(s)) && s.fuckdoll === 0,
			s => App.UI.DOM.link(SlaveFullName(s),
				(id) => { selectSlave(id); }, [s.ID]
			),
		));

		return div;
	}

	function refresh() {
		App.UI.DOM.replace(refreshDiv, content());
	}

	/** @param {FC.HumanID} id */
	function selectSlave(id) {
		if (!V.personalAttention.slaves) { // first PA target
			V.personalAttention = {
				task: PersonalAttention.TRAINING,
				slaves: [{
					ID: id,
					objective: getRegimen(getSlave(id)),
				}]
			};
		} else {
			const paIndex = V.personalAttention.slaves.findIndex(s => s.ID === id);
			if (paIndex === -1) { // not already a PA target; add
				V.personalAttention.task = PersonalAttention.TRAINING; // make sure
				V.personalAttention.slaves.push({
					ID: id,
					objective: getRegimen(getSlave(id)),
				});
			} else { // already a PA target; remove
				V.personalAttention.slaves.deleteAt(paIndex);
				if (V.personalAttention.slaves.length === 0) {
					V.personalAttention = {task: PersonalAttention.SEX};
				}
			}
		}

		refresh();

		if (V.personalAttention.task === PersonalAttention.TRAINING && V.personalAttention.slaves.includes(id)) {
			document.getElementById(`attention-${id}`).scrollIntoView();
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {DocumentFragment}
	 */
	function devotionText(slave) {
		const frag = new DocumentFragment();

		App.UI.SlaveSummaryImpl.helpers.makeRatedStyledSpan(frag, App.Data.SlaveSummary.long.mental.devotion, slave.devotion, 100, true);

		return frag;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {DocumentFragment}
	 */
	function healthText(slave) {
		const frag = new DocumentFragment();

		App.UI.SlaveSummaryImpl.helpers.makeRatedStyledSpan(frag, App.Data.SlaveSummary.long.health.health, slave.health.condition, 100, true);

		return frag;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {FC.PersonalAttentionTrainingObjective}
	 */
	function getRegimen(slave) {
		if (slave.health.condition < -20) {
			return `health`;
		} else if (slave.behavioralFlaw !== "none") {
			if (slave.devotion < -20) {
				return `fix behavioral flaw`;
			} else {
				return `soften behavioral flaw`;
			}
		} else if (slave.sexualFlaw !== "none") {
			if (slave.devotion < -20 || App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) {
				return `fix sexual flaw`;
			} else {
				return `soften sexual flaw`;
			}
		} else if (!slave.fetishKnown) {
			return `explore sexuality`;
		} else if (slave.devotion <= 20 && slave.trust >= -20) {
			return `break will`;
		}
		return `build devotion`;
	}
};
