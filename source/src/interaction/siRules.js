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
			updateBreederLink("the Head Girl", "HGExclude");
		} else if (V.universalRulesImpregnation === "Stud") {
			updateBreederLink("your Stud", "StudExclude");
		} else if (V.universalRulesImpregnation === "Slaves") {
			updateBreederLink("your chattel", "inseminationExclude");
		} else if (V.universalRulesImpregnation === "Citizens") {
			updateBreederLink("the public", "inseminationExclude");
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
		App.UI.DOM.appendNewElement("span", p, `Not subject `, ["bold", "gray"]);
		App.UI.DOM.appendNewElement("span", p, `到规则助手。 `, "gray");
		array.push(
			App.UI.DOM.link(
				`Include ${him}`,
				() => {
					slave.useRulesAssistant = 1;
					refresh();
				}
			)
		);
	} else {
		App.UI.DOM.appendNewElement("h3", p, `Rules Assistant`);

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
				App.UI.DOM.appendNewElement("div", p, `Rules applied: `);
				p.append(ul);
			} else {
				App.UI.DOM.appendNewElement("div", p, `没有适用于${him}的规则。`, "gray");
			}
		}
		array.push(
			App.UI.DOM.link(
				`Apply rules`,
				() => {
					DefaultRules(slave);
					refresh();
				}
			)
		);
		array.push(
			App.UI.DOM.link(
				`Exempt ${him}`,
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
		array.push(App.UI.DOM.passageLink("Rules Assistant Options", "Rules Assistant"));
	}
	p.append(App.UI.DOM.generateLinksStrip(array));
	frag.append(p);

	p = document.createElement('p');
	App.UI.DOM.appendNewElement("h3", p, `Other Rules`);

	if (slave.fuckdoll > 0) {
		App.UI.DOM.appendNewElement("span", p, "规则对活体性玩具来说没什么意义", "note");
	} else {
		// Living
		penthouseCensus();
		p.append("Living standard: ");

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
		div.append("Sleep rules: ");
		if (facilityControlledAspects.has(FacilityControlledAspect.REST)) {
			App.UI.DOM.appendNewElement("span", div, ` ${His}的睡眠时间表由${his}分配管理。`, "note");
		} else {
			choices = [
				{value: "none", tooltip: "Never"},
				{value: "cruel", tooltip: "When Exhausted"},
				{value: "restrictive", tooltip: "When Fatigued"},
				{value: "permissive", tooltip: "When Tired"},
				{value: "mandatory", tooltip: "Every Week"},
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
		div.append("Typical punishment: ");
		choices = [
			{value: "confinement", tooltip: App.UI.DOM.combineNodes(`Increases `, App.UI.DOM.makeElement("span", `fear`, ["trust", "dec"]), `当奴隶被惩罚时。`)},
			{value: "whipping", tooltip: App.UI.DOM.combineNodes(`Significantly increases `, App.UI.DOM.makeElement("span", `fear`, ["trust", "dec"]), ` at the cost of `, App.UI.DOM.makeElement("span", `health`, ["health", "dec"]), `当奴隶被惩罚时。`)},
			{value: "chastity", tooltip: App.UI.DOM.combineNodes(`Increases both `, App.UI.DOM.makeElement("span", `fear`, ["trust", "dec"]), ` and `, App.UI.DOM.makeElement("span", `devotion`, ["devotion", "inc"]), ` at the cost of `, App.UI.DOM.makeElement("span", `libido`, ["libido", "dec"]), `当奴隶被惩罚时。`)},
			{value: "situational", tooltip: App.UI.DOM.combineNodes(`Increases `, App.UI.DOM.makeElement("span", `fear`, ["trust", "dec"]), `当奴隶被惩罚时。`)},
		];
		div.append(listChoices(choices, "punishment"));
		p.append(div);

		// Reward
		div = document.createElement("div");
		div.append("Typical reward: ");
		choices = [
			{value: "relaxation", tooltip: App.UI.DOM.combineNodes(`Improves `, App.UI.DOM.makeElement("span", `health`, ["health", "inc"]), ` 当获得奖励时。`)},
			{value: "drugs", tooltip: App.UI.DOM.combineNodes(`Significantly improves `, App.UI.DOM.makeElement("span", `devotion`, ["devotion", "inc"]), ` at the cost of `, App.UI.DOM.makeElement("span", `health`, ["health", "dec"]), ` 当获得奖励时。`)},
			{value: "orgasm", tooltip: App.UI.DOM.combineNodes(`Improves `, App.UI.DOM.makeElement("span", `devotion`, ["devotion", "inc"]), ` and raises `, App.UI.DOM.makeElement("span", `libido`, ["libido", "inc"]), ` 当获得奖励时。`)},
			{value: "situational", tooltip: App.UI.DOM.combineNodes(`Improves `, App.UI.DOM.makeElement("span", `devotion`, ["devotion", "inc"]), ` 当获得奖励时。`)},
		];
		div.append(listChoices(choices, "reward"));
		p.append(div);

		// Lactation
		if (slave.lactation !== 2) {
			div = document.createElement("div");
			div.append("Lactation maintenance: ");

			if (facilityControlledAspects.has(FacilityControlledAspect.LACTATION)) {
				App.UI.DOM.appendNewElement("span", div, ` ${His} 的泌乳由 ${his} 的分配管理。`, "note")
			} else {
				choices = [
					{
						title: "Left alone",
						value: "none",
					},
				];

				if (slave.lactation === 0) {
					choices.push(
						{
							title: "Induce lactation",
							value: "induce",
						}
					);
				} else {
					choices.push(
						{
							title: "Maintain lactation",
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
			div.append("Speech rules: ");
			choices = [
				{value: "restrictive"},
				{value: "permissive"},
			];
			if (slave.accent > 3) {
				choices.push({value: "language lessons"});
			} else if (slave.accent > 0) {
				choices.push({value: "accent elimination"});
			}
			div.append(listChoices(choices, "speech"));
			p.append(div);
		}

		div = document.createElement("div");
		div.append("Relationship rules: ");
		choices = [
			{value: "restrictive"},
			{value: "just friends"},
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
						c.tooltip ? ["Current Setting", c.tooltip] : ["Current Setting"]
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
				title: "Masturbation",
				value: "masturbation",
				enabled: `将被允许取悦${himself}`,
				disabled: `将不允许取悦 ${himself}`,
			},
			{
				title: "Partner",
				value: "partner",
				enabled: `将被允许与${his}的浪漫伴侣发生性接触`,
				disabled: `将不允许与 ${his} 恋爱对象发生性接触`,
			},
			{
				title: "Facility leaders",
				value: "facilityLeader",
				enabled: `开发设施负责人被允许在${he}被分配到其设施时满足${his}的性需求。`,
				disabled: `不允许发展设施负责人满足${his}的性需求，而${he}被分配到其设施中`,
			},
			{
				title: "Family",
				value: "family",
				enabled: `将被允许与近亲发生性接触`,
				disabled: `将不允许与近亲家庭成员发生性接触`,
			},
			{
				title: "Other slaves",
				value: "slaves",
				enabled: `将允许与其他奴隶发生性接触`,
				disabled: `将不允许与其他奴隶发生性接触`,
			},
			{
				title: "Master",
				value: "master",
				enabled: `你会在 ${he} 需要的时候去 fuck ${him}`,
				disabled: `你不会在 ${him} 需要的时候fuck ${he}`,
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
				const allow = orgasmObj.master ? `Grant` : `Allow`;
				const forbid = orgasmObj.master ? `Deny` : `Forbid`;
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
		const smartBulletVibe = dildoVibeLevel(slave) > 1 || slave.dickAccessory === "smart bullet vibrator";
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
			level.set(`No sex`, `none`);
			level.set(`All sex`, `all`);
			level.set(`Disabled`, `off`);

			// Body part
			bodyPart.set(`Vanilla`, `vanilla`);
			bodyPart.set(`Oral`, `oral`);
			bodyPart.set(`Anal`, `anal`);
			bodyPart.set(`Boobs`, `boobs`);
			if (V.seePreg !== 0) {
				bodyPart.set(`Preg`, `pregnancy`);
			}
			// BDSM
			BDSM.set(`Sub`, `submissive`);
			BDSM.set(`Dom`, `dom`);
			BDSM.set(`Masochism`, `masochist`);
			BDSM.set(`Sadism`, `sadist`);
			BDSM.set(`Humiliation`, `humiliation`);

			// Gender
			gender.set(`Men`, `men`);
			gender.set(`Women`, `women`);
			gender.set(`Anti-men`, `anti-men`);
			gender.set(`Anti-women`, `anti-women`);

			// Others
			if (V.seeBestiality) {
				others.set("Bestiality", "bestiality");
			}

			let label = null;
			if (slave.piercing.genitals.smart) {
				label = `智能的${slave.dick < 1 ? "clit" : "frenulum"}穿刺`;
				label += (smartBulletVibe || smartDildoVibe) ? `以及智能震动器设置：` : `setting: `;
			} else if (smartBulletVibe) {
				label = `Smart bullet vibrator setting: `;
			} else if (smartDildoVibe) {
				label = `智能震动阴茎附件设置： `;
			}
			let title = App.UI.DOM.appendNewElement('div', el, label);
			let selected = App.UI.DOM.appendNewElement('span', title, `${slave.clitSetting}. `);
			selected.style.fontWeight = "bold";

			choices("Level", level);
			choices("Body part", bodyPart);
			choices("BDSM", BDSM);
			choices("Gender", gender);
			if (others.size > 0) {
				choices("Others", others);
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
							["Currently selected"]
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
