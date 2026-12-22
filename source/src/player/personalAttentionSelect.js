
/** @returns {DocumentFragment} */
App.UI.Player.personalAttention = function() {
	const frag = new DocumentFragment();

	App.UI.DOM.appendNewElement("h1", frag, `亲自关注`);

	V.nextButton = "返回主界面";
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
		App.UI.DOM.appendNewElement("h2", div, `专注`);

		if (!onBedRest(V.PC, true)) {
			text.push(`这周你正在`);
		} else {
			text.push(`在完成强制卧床休息后，你`);
		}

		if (V.personalAttention.task === PersonalAttention.TRAINING) {
			const r = [];
			for (const slave of V.personalAttention.slaves) {
				slave.objective = slave.objective || getRegimen(getSlave(slave.ID));
				r.push(`<span class="slave-name">${SlaveFullName(getSlave(slave.ID))}</span> 至 <span class="bold">${App.PersonalAttention.getText(slave.objective, getSlave(slave.ID))}</span>`);
			}
			text.push(`训练 ${toSentence(r)}.`);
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
					text.push(`为金钱而战。`);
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
					text.push(`进行贸易训练。`);
					break;
				case PersonalAttention.WAR:
					text.push(`进行战争训练。`);
					break;
				case PersonalAttention.SLAVING:
					text.push(`训练奴隶。`);
					break;
				case PersonalAttention.ENGINEERING:
					text.push(`训练工程。`);
					break;
				case PersonalAttention.MEDICINE:
					text.push(`训练医学。`);
					break;
				case PersonalAttention.HACKING:
					text.push(`训练黑客。`);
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
				link: `专注于"连接"`,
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
				link: `维护你的家园`,
				value: PersonalAttention.MAID,
				prereqs: [
					() => isPCCareerInCategory("servant"),
				],
			},
			/*
			{
				link: `接受教育`,
				value: PersonalAttention.STUDY,
				prereqs: [
					() => V.PC.intelligenceImplant < 10,
				],
			},
			{
				link: `参加GED考试`,
				value: PersonalAttention.GED,
				prereqs: [
					() => (V.PC.intelligenceImplant === 10 || V.PC.intelligence >= 50),
					() => V.cash >= 5000,
				],
			},
			{
				link: `继续深造`,
				value: PersonalAttention.EDUCATION,
				prereqs: [
					() => V.PC.intelligenceImplant < 20,
					() => V.cash >= 10000,
				],
			},
			{
				link: `完成学业`,
				value: PersonalAttention.TEST,
				prereqs: [
					() => V.PC.intelligenceImplant === 20,
					() => V.cash >= 50000,
				],
			},
			*/
			{
				link: `专注事业`,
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
				link: `孤注一掷`,
				value: PersonalAttention.FIGHT,
				prereqs: [
					() => V.PC.skill.combat > 20,
					() => canWalk(V.PC),
					() => hasAnyArms(V.PC),
				],
			},
			*/
			{
				link: `支持你的女学生会长`,
				value: PersonalAttention.SUPPORT_HG,
				prereqs: [
					() => !!S.HeadGirl,
				],
			},
			{
				link: `专注性爱`,
				value: PersonalAttention.SEX,
			},
			{
				link: `休息一下`,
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
							`当前已选。`,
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
			App.UI.DOM.appendNewElement("h2", div, `公告`);

			if (V.SecExp.proclamation.cooldown === 0) {
				const options = new App.UI.OptionsGroup();
				const option = options.addOption(null, "currency", V.SecExp.proclamation);

				App.UI.DOM.appendNewElement("div", div, `你可以用这一周发布公告，这是一种强有力的工具，会对弧光城立即产生明显的效果。`, ['note']);

				App.Events.addNode(div, [
					`你正在使用<span class="bold">${V.SecExp.proclamation.currency || 'cash'}。</span>`,
				]);

				if (V.SecExp.core.authority >= 2000) {
					option.addValue(`权威`, 'authority');
				}

				if (V.rep >= 4000) {
					option.addValue(`声望`, 'reputation');
				}

				option.addValue(`现金`, 'cash');

				App.UI.DOM.appendNewElement("div", div, options.render(), ['margin-left']);

				if (V.SecExp.core.authority >= 2000 ||
					V.rep >= 4000 ||
					V.cash >= 8000) {
					if (V.personalAttention.task === PersonalAttention.PROCLAMATION) {
						if (V.SecExp.proclamation.type === "security") {
							links.push(
								App.UI.DOM.disabledLink(`发布关于治安的公告`, [
									`当前已选。`
								]),

								App.UI.DOM.link(`发布关于犯罪的公告`, () => {
									V.personalAttention.task = PersonalAttention.PROCLAMATION;
									V.SecExp.proclamation.type = "crime";

									refresh();
								},
								null, ``, `你将使用你的 ${V.SecExp.proclamation.currency === "authority"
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
									`当前已选。`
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

		App.UI.DOM.appendNewElement("h2", div, `技能`);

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
				text: `弧形生态工程师`,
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
							`当前已选。`,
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
					'当前已选。'
				]);
			} else {
				return App.UI.DOM.link(text, () => {
					V.personalAttention.slaves[index].objective = target;
					refresh();
				}, null, '', tooltip);
			}
		}

		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", frag, `奴隶`);
		if (!V.personalAttention.slaves || V.personalAttention.slaves.length === 0) {
			frag.append(`你尚未选择一名奴隶供你亲自关注。`);
		} else {
			for (let i = 0; i < V.personalAttention.slaves.length; i++) {
				const div = App.UI.DOM.appendNewElement("div", frag, null, ['margin-bottom', 'card']);
				const slave = getSlave(V.personalAttention.slaves[i].ID);
				const regimen = V.personalAttention.slaves[i].objective;
				div.id = `注意力-${slave.ID}`;	// used for scrolling back up after selecting a slave
				if (V.personalAttention.slaves.filter(s => s.ID === slave.ID).length > 1) {
					V.personalAttention.slaves = [];
				}

				const {He, him, his} = getPronouns(slave);
				let text = [];
				let links = [];
				V.personalAttention.slaves[i].objective = V.personalAttention.slaves[i].objective || getRegimen(slave);
				text.push(
					`你将给予`,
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
				App.UI.DOM.appendNewElement("h3", div, `更改训练目标`);

				// HORNY
				if (isHorny(V.PC) && !isPlayerFrigid()) {
					if (canDoAnal(slave) || canDoVaginal(slave)) {
						if (canAchieveErection(V.PC) || V.PC.clit >= 3) {
							links.push(attentionLink(i, `在${him}中满足你的欲望`, "ravish"));
						} else if (V.PC.vagina >= 0) {
							links.push(attentionLink(i, `在 ${him}在肛门中使用双头dildo满足你的欲望`, "ravish"));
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
					`当前奉献: `,
					devotionText(slave),
				]);
				if (slave.devotion <= 20 && slave.trust >= -20) {
					links.push(
						attentionLink(i, `打破 ${his} 意志`, "打破意志"),
						attentionLink(i, `使用强化调教技巧`, "严厉打破意志"),
					);
				} else {
					links.push(attentionLink(i, `建立 ${his} 奉献`, "建立奉献"));
				}

				// Sexuality
				if (!slave.fetishKnown || !slave.attrKnown) {
					links.push(attentionLink(i, `探索 ${his} 的性取向与癖好`, "探索性取向"));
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
						links.push(attentionLink(i, `Teach ${him}`, "学习技能"));
					}
				} else {
					links.push(attentionLink(i, `Teach ${him}`, "学习技能"));
				}
				if (canWalk(V.PC) && hasBothArms(V.PC) && V.PC.skill.combat > 30) {
					if (slave.assignment === Job.BODYGUARD || (slave.devotion + slave.trust >= 190 && canWalk(slave) && hasBothArms(slave))) {
						if (slave.skill.combat < V.PC.skill.combat - (130 - (V.PC.intelligence + V.PC.intelligenceImplant))) {
							links.push(attentionLink(i, `训练 ${him} 战斗`, "战斗训练"));
						} else if (slave.skill.combat > 30) {
							links.push(attentionLink(i, `与${him}切磋`, "spar"));
						}
					}
				}

				// Health
				App.Events.addNode(div, [
					`当前健康：`,
					healthText(slave),
				]);
				links.push(attentionLink(i, `照顾${him}`, "health"));
				if (!FutureSocieties.isActive('FSPaternalist')) {
					if (getPersonalAttention(null, "torture")) {
						links.push(App.UI.DOM.disabledLink(`让${him}受苦`, [
							`你一次只能折磨一个奴隶`
						]));
					} else {
						links.push(attentionLink(i, `让${him}受苦`, "torture"));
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
						r.push("当前行为特征：", App.UI.DOM.makeElement("span", `${capFirstChar(existingQuirk)}.`, ['green']));
					}
					r.push("当前行为缺陷：", App.UI.DOM.makeElement("span", `${capFirstChar(slave.behavioralFlaw)}.`, ["red"]));
					r.toNode("div");
					links.push(attentionLink(i, `移除${his}行为缺陷`, "修复行为缺陷"));

					if (slave.devotion < -20) {
						links.push(App.UI.DOM.disabledLink(`减轻 ${his} 的行为缺陷`, [
							`必须先击垮${He}，才能弱化${his}的缺陷`
						]));
					} else {
						links.push(attentionLink(i, `减轻 ${his} 的行为缺陷`, "缓和行为缺陷", existingQuirk && `将替换现有的癖好。`));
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
						type: "诱发傲慢",
						link: `Arrogance`,
					},
					{
						quirk: "cutting",
						flaw: "bitchy",
						type: "诱发刻薄",
						link: `Bitchiness`,
					},
					{
						quirk: "funny",
						flaw: "odd",
						type: "诱发怪异行为",
						link: `怪异行为`,
					},
					{
						quirk: "爱慕女性",
						flaw: "憎恨男人",
						type: "诱发对男性的憎恨",
						link: `对男性的憎恨`,
					},
					{
						quirk: "爱慕男性",
						flaw: "憎恨女人",
						type: "诱发对女性的憎恨",
						link: `对女性的憎恨`,
					},
					{
						quirk: "fitness",
						flaw: "gluttonous",
						type: "诱发暴食",
						link: `Gluttony`,
					},
					{
						quirk: "insecure",
						flaw: "anorexic",
						type: "诱发厌食",
						link: `Anorexia`,
					},
					{
						quirk: "sinful",
						flaw: "devout",
						type: "诱发宗教虔诚",
						link: `宗教虔诚`,
					},
					{
						quirk: "advocate",
						flaw: "liberated",
						type: "诱发解放",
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
						r.push("当前性癖：", App.UI.DOM.makeElement("span", `${capFirstChar(existingQuirk)}.`, ['green']));
					}
					r.push("当前性缺陷：", App.UI.DOM.makeElement("span", `${capFirstChar(slave.sexualFlaw)}.`, isParaphilia ? ["yellow"] : ["red"]));
					r.toNode("div");
					links.push(attentionLink(i, `移除${his} ${isParaphilia ? "paraphilia" : "sexual flaw"}`, "修复性缺陷"));

					if (slave.devotion < -20) {
						links.push(App.UI.DOM.disabledLink(`减轻 ${his} 的性缺陷`, [
							`必须先击垮${He}，才能弱化${his}的缺陷`
						]));
					} else if (isParaphilia) {
						links.push(App.UI.DOM.disabledLink(`减轻 ${his} 的性缺陷`, [
							`性偏好无法软化`
						]));
					} else {
						links.push(attentionLink(i, `减轻 ${his} 的性缺陷`, "缓解性缺陷", existingQuirk && `将替换现有的癖好。`));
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
						quirk: " gagfuck 皇后",
						flaw: "厌恶口交",
						type: "诱发对口交的憎恨",
						link: `厌恶口交`,
					},
					{
						quirk: "疼痛 皇后",
						flaw: "厌恶肛交",
						type: "诱发对肛门的厌恶",
						link: `厌恶肛交`,
					},
					{
						quirk: "挣扎 皇后",
						flaw: "厌恶插入",
						type: "诱发对插入的憎恨",
						link: `厌恶插入`,
					},
					{
						quirk: "tease",
						flaw: "shamefast",
						type: "诱发羞耻",
						link: `Shame`,
					},
					{
						quirk: "romantic",
						flaw: "idealistic",
						type: "诱发性理想主义",
						link: `性理想主义`,
					},
					{
						quirk: "perverted",
						flaw: "repressed",
						type: "诱导性压抑",
						link: `性压抑`,
					},
					{
						quirk: "caring",
						flaw: "apathetic",
						type: "诱导性冷漠",
						link: `性冷漠`,
					},
					{
						quirk: "unflinching",
						flaw: "crude",
						type: "诱导粗俗",
						link: `Crudity`,
					},
					{
						quirk: "尺寸 皇后",
						flaw: "judgemental",
						type: "诱导判断",
						link: `Judgment`,
					},
				);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['margin-left']);
				links = [];

				// Paraphilias
				App.UI.DOM.appendNewElement("h3", div, `诱导性癖`);
				if (slave.fetishStrength >= 95) {
					addLinks(
						slave,
						regimen,
						links,
						i,
						{
							fetish: "cumslut",
							flaw: "瘾君子",
							type: "诱导精液成瘾",
							link: `精液成瘾`,
						},
						{
							fetish: "buttslut",
							flaw: "肛交成瘾",
							type: "诱导肛门成瘾",
							link: `肛门成瘾`,
						},
						{
							fetish: "humiliation",
							flaw: "寻求关注者",
							type: "诱导注意力寻求",
							link: `注意力寻求`,
						},
						{
							fetish: "boobs",
							flaw: "乳房增长",
							type: "诱发对乳房增长的痴迷",
							link: `乳房增长痴迷`,
						},
						{
							fetish: "dom",
							flaw: "abusive",
							type: "诱导攻击性",
							link: `Abusiveness`,
						},
						{
							fetish: "sadist",
							flaw: "malicious",
							type: "诱导恶意",
							link: `Maliciousness`,
						},
						{
							fetish: "masochist",
							flaw: "自我憎恨",
							type: "诱导自我厌恶",
							link: `自我厌恶`,
						},
						{
							fetish: "submissive",
							flaw: "neglectful",
							type: "诱发性方面的自我忽视",
							link: `性自我忽视`,
						},
						{
							fetish: "pregnancy",
							flaw: "breeder",
							type: "诱导繁殖狂热",
							link: `繁殖癖`,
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
							`当前已选。`,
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
				return `修复行为缺陷`;
			} else {
				return `缓和行为缺陷`;
			}
		} else if (slave.sexualFlaw !== "none") {
			if (slave.devotion < -20 || App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) {
				return `修复性缺陷`;
			} else {
				return `缓解性缺陷`;
			}
		} else if (!slave.fetishKnown) {
			return `探索性取向`;
		} else if (slave.devotion <= 20 && slave.trust >= -20) {
			return `打破意志`;
		}
		return `建立奉献`;
	}
};
