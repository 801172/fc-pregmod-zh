/**
 * @param {FC.SlaveState} slave
 * @param {function():void} refresh
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.rules = function(slave, refresh) {
	const frag = new DocumentFragment();
	let p;
	let div;
	let array;
	/**
	 * @type {Array<listChoice>}
	 */
	let choices;
	const {
		He, His,
		he, him, his, himself
	} = getPronouns(slave);
	const facilityControlledAspects = App.Utils.assignmentControlledAspects(slave);

	if (V.seePreg !== 0) {
		if (V.universalRulesImpregnation === "PC") {
			updateBreederLink("you", "PCExclude");
		} else if (V.universalRulesImpregnation === "HG") {
			updateBreederLink("头女孩", "HGExclude");
		} else if (V.universalRulesImpregnation === "Stud") {
			updateBreederLink("你的 studs", "StudExclude");
		} else if (V.universalRulesImpregnation === "Slaves") {
			updateBreederLink("你的财产", "inseminationExclude");
		} else if (V.universalRulesImpregnation === "Citizens") {
			updateBreederLink("公众", "inseminationExclude");
		}
	}

	/**
	 * @param {string} breeder
	 * @param {"PCExclude" | "HGExclude" | "StudExclude" | "inseminationExclude"} exclude
	 */
	function updateBreederLink(breeder, exclude) {
		p = document.createElement('p');
		const exempt = slave[exclude] ? "Include" : "Exempt";

		p.append(`将在可受孕时由 ${breeder} 为 ${slave[exclude] ? "not " : ""} 配种。 `);
		p.append(
			App.UI.DOM.link(`${exempt} ${him}`, () => {
				slave[exclude] = slave[exclude] ^ 1; // switch 0 and 1
				refresh();
			})
		);
		frag.append(p);
	}

	p = document.createElement('p');

	array = [];
	if (slave.useRulesAssistant === 0) {
		App.UI.DOM.appendNewElement("span", p, `非适用对象 `, ["bold", "gray"]);
		App.UI.DOM.appendNewElement("span", p, `到规则助手。 `, "gray");
		array.push(
			App.UI.DOM.link(
				`包含${him}`,
				() => {
					slave.useRulesAssistant = 1;
					refresh();
				}
			)
		);
	} else {
		App.UI.DOM.appendNewElement("h3", p, `规则助手`);

		if (slave.hasOwnProperty("currentRules") && slave.currentRules.length > 0) {
			const ul = document.createElement("UL");
			ul.style.margin = "0";
			V.defaultRules.filter(
				x => ruleApplied(slave, x)
			).map(
				x => {
					const li = document.createElement('li');
					li.append(x.name);
					ul.append(li);
				}
			);

			// set up rules display
			if ($("ul").has("li").length) {
				App.UI.DOM.appendNewElement("div", p, `已应用规则：`);
				p.append(ul);
			} else {
				App.UI.DOM.appendNewElement("div", p, `没有适用于${him}的规则。`, "gray");
			}
		}
		array.push(
			App.UI.DOM.link(
				`应用规则`,
				() => {
					DefaultRules(slave);
					refresh();
				}
			)
		);
		array.push(
			App.UI.DOM.link(
				`豁免${him}`,
				() => {
					slave.useRulesAssistant = 0;
					refresh();
				}
			)
		);
		array.push(
			App.UI.DOM.link(
				`再次对${him}应用所有规则`,
				() => {
					removeFromRulesToApplyOnce(slave);
					DefaultRules(slave);
					refresh();
				}
			)
		);
		array.push(App.UI.DOM.passageLink("规则助手选项", "Rules Assistant"));
	}
	p.append(App.UI.DOM.generateLinksStrip(array));
	frag.append(p);

	p = document.createElement('p');
	App.UI.DOM.appendNewElement("h3", p, `其他规则`);

	if (slave.fuckdoll > 0) {
		App.UI.DOM.appendNewElement("span", p, "规则对活体性玩具来说没什么意义", "note");
	} else {
		// Living
		penthouseCensus();
		p.append("生活水平： ");

		if (facilityControlledAspects.has(FacilityControlledAspect.LIVING_RULES)) {
			if (slave.assignment === Job.HEADGIRL) {
				App.UI.DOM.appendNewElement("span", p, ` ${He}在顶层公寓里有${his}自己的小豪华房间，里面有一切让${he}成为合格首席女孩所需的东西。`, ["note"]);
			} else if (slave.assignment === Job.BODYGUARD) {
				App.UI.DOM.appendNewElement("span", p, ` ${He} 在军械库里有一间舒适的房间作为 ${his} 自己的空间。`, ["note"]);
			} else {
				App.UI.DOM.appendNewElement("span", p, ` ${His}的生活条件由${his}分配管理。`, ["note"]);
			}
		} else {
			choices = [
				{value: "spare"},
				{value: "normal"},
			];
			if (canMoveToRoom(slave) || slave.rules.living === "luxurious") {
				choices.push({value: "luxurious"});
			} else {
				choices.push({
					value: "luxurious",
					disabled: ["没有可用的豪华房间"]
				});
			}

			p.append(listChoices(choices, "living"));
		}

		// Rest
		div = document.createElement("div");
		div.append("睡眠规则： ");
		if (facilityControlledAspects.has(FacilityControlledAspect.REST)) {
			App.UI.DOM.appendNewElement("span", div, ` ${His}的睡眠时间表由${his}分配管理。`, "note");
		} else {
			choices = [
				{value: "none", tooltip: "从不"},
				{value: "cruel", tooltip: "当疲惫时"},
				{value: "restrictive", tooltip: "当疲劳时"},
				{value: "permissive", tooltip: "当疲惫时"},
				{value: "mandatory", tooltip: "每周"},
			];
			div.append(listChoices(choices, "rest"));
		}
		p.append(div);

		// Mobility Aids
		if (!canWalk(slave) && canMove(slave)) {
			div = document.createElement("div");
			div.append("助行器具的使用：");
			choices = [
				{value: "restrictive"},
				{value: "permissive"},
			];
			div.append(listChoices(choices, "mobility"));
			p.append(div);
		}

		// Punishment
		div = document.createElement("div");
		div.append("典型惩罚： ");
		choices = [
			{value: "confinement", tooltip: App.UI.DOM.combineNodes(`Increases `, App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]), `当奴隶被惩罚时。`)},
			{value: "whipping", tooltip: App.UI.DOM.combineNodes(`显著增加@`, App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]), `的代价是@`, App.UI.DOM.makeElement("span", `健康`, ["health", "dec"]), `当奴隶被惩罚时。`)},
			{value: "chastity", tooltip: App.UI.DOM.combineNodes(`同时增加@`, App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]), ` and `, App.UI.DOM.makeElement("span", `忠诚`, ["devotion", "inc"]), `的代价是@`, App.UI.DOM.makeElement("span", `性欲`, ["libido", "dec"]), `当奴隶被惩罚时。`)},
			{value: "situational", tooltip: App.UI.DOM.combineNodes(`Increases `, App.UI.DOM.makeElement("span", `恐惧`, ["trust", "dec"]), `当奴隶被惩罚时。`)},
		];
		div.append(listChoices(choices, "punishment"));
		p.append(div);

		// Reward
		div = document.createElement("div");
		div.append("典型奖励： ");
		choices = [
			{value: "relaxation", tooltip: App.UI.DOM.combineNodes(`Improves `, App.UI.DOM.makeElement("span", `健康`, ["health", "inc"]), ` 当获得奖励时。`)},
			{value: "drugs", tooltip: App.UI.DOM.combineNodes(`显著改善@`, App.UI.DOM.makeElement("span", `忠诚`, ["devotion", "inc"]), `的代价是@`, App.UI.DOM.makeElement("span", `健康`, ["health", "dec"]), ` 当获得奖励时。`)},
			{value: "orgasm", tooltip: App.UI.DOM.combineNodes(`Improves `, App.UI.DOM.makeElement("span", `忠诚`, ["devotion", "inc"]), `并提高@`, App.UI.DOM.makeElement("span", `性欲`, ["libido", "inc"]), ` 当获得奖励时。`)},
			{value: "situational", tooltip: App.UI.DOM.combineNodes(`Improves `, App.UI.DOM.makeElement("span", `忠诚`, ["devotion", "inc"]), ` 当获得奖励时。`)},
		];
		div.append(listChoices(choices, "reward"));
		p.append(div);

		// Lactation
		if (slave.lactation !== 2) {
			div = document.createElement("div");
			div.append("泌乳维持： ");

			if (facilityControlledAspects.has(FacilityControlledAspect.LACTATION)) {
				App.UI.DOM.appendNewElement("span", div, ` ${His} 的泌乳由 ${his} 的分配管理。`, "note")
			} else {
				choices = [
					{
						title: "任其发展",
						value: "none",
					},
				];

				if (slave.lactation === 0) {
					choices.push(
						{
							title: "催乳",
							value: "induce",
						}
					);
				} else {
					choices.push(
						{
							title: "维持泌乳",
							value: "maintain",
						}
					);
				}
				div.append(listChoices(choices, "lactation"));
			}
			p.append(div);
		}

		p.append(orgasm(slave));

		if (slave.voice !== 0) {
			div = document.createElement("div");
			div.append("言语规则： ");
			choices = [
				{value: "restrictive"},
				{value: "permissive"},
			];
			if (slave.accent > 3) {
				choices.push({value: "语言课程"});
			} else if (slave.accent > 0) {
				choices.push({value: "口音消除"});
			}
			div.append(listChoices(choices, "speech"));
			p.append(div);
		}

		div = document.createElement("div");
		div.append("关系规则： ");
		choices = [
			{value: "restrictive"},
			{value: "只是朋友"},
			{value: "permissive"},
		];
		div.append(listChoices(choices, "relationship"));
		p.append(div);

		p.append(smartSettings(slave));
	}
	frag.append(p);
	// pregnancy notice
	if (slave.ovaries === 1 || slave.mpreg === 1) {
		frag.append(App.Events.PregnancyNotice.options(slave));
	} else {
		App.UI.DOM.appendNewElement("span", frag, `该奴隶的怀孕通知选项已禁用，因为她没有功能正常的子宫。`);
	}
	return frag;

	/**
	 * @typedef {object} listChoice
	 * @property {string} value
	 * @property {string} [title]
	 * @property {string|HTMLElement|DocumentFragment} [tooltip]
	 * @property {Array<string>} [disabled]
	 */

	/**
	 * @param {Array<listChoice>} choices
	 * @param {string} property
	 * @returns {HTMLUListElement}
	 */
	function listChoices(choices, property) {
		const links = [];
		for (const c of choices) {
			const title = c.title || capFirstChar(c.value);
			if (c.disabled) {
				links.push(
					App.UI.DOM.disabledLink(
						title, c.disabled
					)
				);
			} else if (slave.rules[property] === c.value) {
				links.push(
					App.UI.DOM.disabledLink(
						title,
						c.tooltip ? ["当前设置", c.tooltip] : ["当前设置"]
					)
				);
			} else {
				links.push(
					App.UI.DOM.link(
						title,
						() => {
							slave.rules[property] = c.value;
							refresh();
						},
						[],
						"",
						c.tooltip ? c.tooltip : ""
					)
				);
			}
		}
		return App.UI.DOM.generateLinksStrip(links);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {HTMLDivElement}
	 */
	function orgasm(slave) {
		const el = document.createElement('div');

		const title = document.createElement('div');
		title.textContent = `非指派高潮规则： `;
		el.append(title);

		/** @typedef {{title: string, value: string, enabled: string, disabled: string, master?: boolean}} orgasmChoices */

		/** @type {orgasmChoices[]} */
		const choices = [
			{
				title: "自慰",
				value: "masturbation",
				enabled: `将被允许取悦${himself}`,
				disabled: `将不允许取悦 ${himself}`,
			},
			{
				title: "伴侣",
				value: "partner",
				enabled: `将被允许与${his}的浪漫伴侣发生性接触`,
				disabled: `将不允许与 ${his} 恋爱对象发生性接触`,
			},
			{
				title: "设施领导者",
				value: "facilityLeader",
				enabled: `开发设施负责人被允许在${he}被分配到其设施时满足${his}的性需求。`,
				disabled: `不允许发展设施负责人满足${his}的性需求，而${he}被分配到其设施中`,
			},
			{
				title: "家庭",
				value: "family",
				enabled: `将被允许与近亲发生性接触`,
				disabled: `将不允许与近亲家庭成员发生性接触`,
			},
			{
				title: "其他奴隶",
				value: "slaves",
				enabled: `将允许与其他奴隶发生性接触`,
				disabled: `将不允许与其他奴隶发生性接触`,
			},
			{
				title: "主人",
				value: "master",
				enabled: `你会在 ${he} 需要的时候去 操 ${him}`,
				disabled: `你不会在 ${him} 需要的时候操 ${he}`,
				master: true
			},
		];

		for (const orgasmObj of choices) {
			const row = document.createElement("div");
			row.classList.add("choices");
			row.append(`${orgasmObj.title}: `);
			App.UI.DOM.appendNewElement("span", row, makeLinks(orgasmObj));
			el.append(row);
		}

		return el;

		/**
		 * @param {orgasmChoices} orgasmObj
		 * @returns {HTMLUListElement}
		 */
		function makeLinks(orgasmObj) {
			const linkArray = [];
			makeLinks();

			return App.UI.DOM.generateLinksStrip(linkArray);

			function makeLinks() {
				const allow = orgasmObj.master ? `准许` : `允许`;
				const forbid = orgasmObj.master ? `拒绝` : `禁止`;
				if (!slave.rules.release[orgasmObj.value]) {
					linkArray.push(App.UI.DOM.link(allow, () => {
						slave.rules.release[orgasmObj.value] = 1;
						refresh();
					}));
					linkArray.push(App.UI.DOM.disabledLink(forbid, [orgasmObj.disabled]));
				} else {
					linkArray.push(App.UI.DOM.disabledLink(allow, [orgasmObj.enabled]));
					linkArray.push(App.UI.DOM.link(forbid, () => {
						slave.rules.release[orgasmObj.value] = 0;
						refresh();
					}));
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {HTMLDivElement}
	 */
	function smartSettings(slave) {
		let el = document.createElement('div');
		const smartBulletVibe = dildoVibeLevel(slave) > 1 || slave.dickAccessory === "Smart bullet vibrator";
		const smartDildoVibe = slave.vaginalAttachment === "smart vibrator";

		if (slave.piercing.genitals.smart || smartBulletVibe || smartDildoVibe) {
			/** @type {Map<string, FC.SmartPiercingSetting>} */
			const level = new Map();
			/** @type {Map<string, FC.SmartPiercingSetting>} */
			const bodyPart = new Map();
			/** @type {Map<string, FC.SmartPiercingSetting>} */
			const BDSM = new Map();
			/** @type {Map<string, FC.SmartPiercingSetting>} */
			const gender = new Map();
			/** @type {Map<string, FC.SmartPiercingSetting>} */
			const others = new Map();

			// Level
			level.set(`无性行为`, `none`);
			level.set(`全部性行为`, `all`);
			level.set(`禁用`, `off`);

			// Body part
			bodyPart.set(`普通`, `vanilla`);
			bodyPart.set(`口交`, `oral`);
			bodyPart.set(`肛交`, `anal`);
			bodyPart.set(`乳房`, `boobs`);
			if (V.seePreg !== 0) {
				bodyPart.set(`怀孕`, `pregnancy`);
			}
			// BDSM
			BDSM.set(`顺从`, `submissive`);
			BDSM.set(`支配`, `dom`);
			BDSM.set(`受虐`, `masochist`);
			BDSM.set(`施虐`, `sadist`);
			BDSM.set(`羞辱`, `humiliation`);

			// Gender
			gender.set(`男性`, `men`);
			gender.set(`女性`, `women`);
			gender.set(`厌男`, `anti-men`);
			gender.set(`厌女`, `anti-women`);

			// Others
			if (V.seeBestiality) {
				others.set("兽交", "bestiality");
			}

			let label = null;
			if (slave.piercing.genitals.smart) {
				label = `智能的${slave.dick < 1 ? "clit" : "阴蒂系带"}穿刺`;
				label += (smartBulletVibe || smartDildoVibe) ? `以及智能震动器设置：` : `设置：`;
			} else if (smartBulletVibe) {
				label = `智能子弹震动器设置： `;
			} else if (smartDildoVibe) {
				label = `智能震动阴茎附件设置： `;
			}
			let title = App.UI.DOM.appendNewElement('div', el, label);
			let selected = App.UI.DOM.appendNewElement('span', title, `${slave.clitSetting}. `);
			selected.style.fontWeight = "bold";

			choices("等级", level);
			choices("身体部位", bodyPart);
			choices("BDSM", BDSM);
			choices("性别", gender);
			if (others.size > 0) {
				choices("其他", others);
			}
		}

		return el;

		/**
		 * @param {string} title
		 * @param {Map<string, FC.SmartPiercingSetting>} map
		 */
		function choices(title, map) {
			const row = document.createElement("div");
			row.classList.add("choices");
			row.append(`${title}: `);

			const linkArray = [];
			for (const [text, value] of map) {
				if (slave.clitSetting === value) {
					linkArray.push(
						App.UI.DOM.disabledLink(
							text,
							["当前选中"]
						)
					);
				} else {
					linkArray.push(
						App.UI.DOM.link(
							text,
							() => {
								slave.clitSetting = value;
								refresh();
							}
						)
					);
				}
			}
			row.append(App.UI.DOM.generateLinksStrip(linkArray));
			el.append(row);
		}
	}
};
