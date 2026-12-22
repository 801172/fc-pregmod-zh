/**
 * @param {FC.SlaveState} slave
 * @returns {HTMLDivElement}
 */
App.MainView.useFucktoy = function(slave) {
	const {him, his} = getPronouns(slave);

	const div = document.createElement("div");
	div.classList.add("note");

	div.append(App.Interact.ToyChest(slave));

	div.append("在接下来的一周里，你打算专注于 ");

	if (slave.toyHole !== "all her holes") {
		div.append(`${his} ${slave.toyHole}`);
	} else {
		div.append(`${his} 的每一个洞都同样`);
	}

	if (slave.fuckdoll === 0) {
		div.append(", but for now:");

		const showScene = (passage, ...args) => $(linkDiv).empty().append(App.Interact[passage](slave, ...args));

		const linkArray = [];

		linkArray.push(
			App.UI.DOM.link(`Use ${his} mouth`, showScene, ["fLips"]),
			App.UI.DOM.link(`玩弄 ${his} 的乳房`, showScene, ["fBoobs"])
		);

		if (canDoVaginal(slave)) {
			linkArray.push(App.UI.DOM.link(`Fuck ${him}`, showScene, ["fVagina"]));
			if (canDoAnal(slave)) {
				linkArray.push(App.UI.DOM.link(`Use ${his} holes`, showScene, ["fButt"]));
			}
		}
		if (canDoAnal(slave)) {
			linkArray.push(App.UI.DOM.link(`Fuck ${his} ass`, showScene, ["fAnus"]));
		}
		if (canDoVaginal(slave) || canDoAnal(slave)) {
			if (slave.belly >= 300000) {
				linkArray.push(App.UI.DOM.link(`在 ${his} 的腹部上方与 ${him} 交配`, showScene, ["fBellyFuck"]));
			}
		}
		if (slave.dick > 0 && !slave.chastityPenis) {
			if (V.experimental.interactions) {
				linkArray.push(App.UI.DOM.link(`Suck ${him}`, showScene, ["fSuckDick"]));
			}
		}
		if (canPenetrate(slave)) {
			linkArray.push(App.UI.DOM.link(`Ride ${him}`, showScene, ["fDick"]));
		}
		linkArray.push(App.UI.DOM.link(`Abuse ${him}`, showScene, ["fAbuse"]));

		const linkDiv = App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(linkArray), "indent");
	} else {
		div.append(".");
	}

	return div;
};

/**
 * @returns {HTMLDivElement}
 */
App.MainView.useGuard = function() {
	const guard = S.Bodyguard;

	const outerDiv = document.createElement("div");

	if (!guard || guard.assignment !== Job.BODYGUARD) {
		return outerDiv;
	}

	App.UI.DOM.appendNewElement("span", outerDiv, App.Interact.guardPose(guard), "scene-intro");

	const showScene = (passage, ...args) => $(linkDiv).empty().append(App.Interact[passage](guard, ...args));

	const {him, his} = getPronouns(guard);
	const linkArray = [];

	linkArray.push(
		App.UI.DOM.link(`Use ${his} mouth`, showScene, ["fLips"]),
		App.UI.DOM.link(`玩弄 ${his} 的乳房`, showScene, ["fBoobs"])
	);

	if (canDoVaginal(guard)) {
		linkArray.push(App.UI.DOM.link(`Fuck ${him}`, showScene, ["fVagina"]));
		if (canDoAnal(guard)) {
			linkArray.push(App.UI.DOM.link(`Use ${his} holes`, showScene, ["fButt"]));
		}
	}
	if (canDoAnal(guard)) {
		linkArray.push(App.UI.DOM.link(`Fuck ${his} ass`, showScene, ["fAnus"]));
	}
	if (canDoVaginal(guard) || canDoAnal(guard)) {
		if (guard.belly >= 300000) {
			linkArray.push(App.UI.DOM.link(`在 ${his} 的腹部上方与 ${him} 交配`, showScene, ["fBellyFuck"]));
		}
	}
	if (guard.dick > 0 && !guard.chastityPenis) {
		if (V.experimental.interactions) {
			linkArray.push(App.UI.DOM.link(`Suck ${him}`, showScene, ["fSuckDick"]));
		}
	}
	if (canPenetrate(guard)) {
		linkArray.push(App.UI.DOM.link(`Ride ${him}`, showScene, ["fDick"]));
	}
	linkArray.push(App.UI.DOM.passageLink(`Abuse ${him}`, "Gameover", () => { V.temp.gameover = "idiot ball"; }));
	const linkDiv = App.UI.DOM.appendNewElement("div", outerDiv, App.UI.DOM.generateLinksStrip(linkArray), "indent");

	return outerDiv;
};

/** @returns {DocumentFragment} */
App.MainView.full = function() {
	/** @returns {DocumentFragment} */
	function errors() {
		const fragment = document.createDocumentFragment();

		/**
		 * @returns {HTMLParagraphElement}
		 */
		function newError() {
			const error = document.createElement("p");
			fragment.append(error);
			return error;
		}

		// check for correct version
		if (V.releaseID >= 1000 || ["0.9", "0.8", "0.7", "0.6"].includes(V.ver)) {
			if (V.releaseID < App.Version.release) {
				newError().append(App.UI.DOM.makeElement("span", "INCOMPATIBILITY WARNING:", "major-warning"),
					` 你的存档创建时所用版本：${V.ver}，发行版：${V.releaseID}${("commitHash" in V && V.commitHash !== "") ? `, commit ${V.commitHash}` : ""}. You must run `,
					App.UI.DOM.passageLink("Backwards Compatibility", "Backwards Compatibility"));
			}
		} else {
			newError().append(App.UI.DOM.makeElement("span", "INCOMPATIBLE SAVE WARNING:", "major-warning"),
				`你的存档创建于版本：${V.ver}，而你正在使用更新的版本，New Game Plus 无法兼容。请开始新游戏。`);
		}

		// check for correct rules
		if (V.defaultRules.length > 0 && (V.defaultRules[0].condition === undefined || V.defaultRules[0].set === undefined)) {
			const error = newError();
			error.append(App.UI.DOM.makeElement("span", "INCOMPATIBILITY WARNING:", "major-warning"),
				" 规则助手的格式已更改。请在选项菜单中 ");
			const ra = document.createElement("strong");
			ra.append("Reset RA Rules");
			error.append(ra);
		}

		// check for NaN
		if (V.NaNArray.length > 0) {
			const error = newError();
			error.id = "NaNArray";
			error.append(App.UI.DOM.makeElement("span", "错误：以下变量为 NaN！请报告此问题。", "error"));
			V.NaNArray.forEach(e => {
				const div = document.createElement("div");
				div.append(e);
				error.append(div);
			});
			error.append(App.UI.DOM.link("隐藏 NaN 变量直到下周",
				() => {
					error.outerHTML = "";
					V.NaNArray = [];
				})
			);
		}

		// check custom slaves
		if (App.Utils.IsCustomSlaveMutated(V.customSlave)) {
			newError().append(App.UI.DOM.makeElement("span", "错误：你的自定义奴隶订单发生了变异，自行其是，已被就地枪决。如有必要，请重新提交你的自定义奴隶订单；如果再次看到此消息，请通知相关当局。", "error"));
			V.customSlave = new App.Entity.CustomSlaveOrder();
		}
		if (App.Utils.IsCustomSlaveMutated(V.huskSlave)) {
			newError().append(App.UI.DOM.makeElement("span", "错误：你的空壳奴隶订单发生了变异，自行其是，已被就地枪决。如有必要，请重新提交你的空壳奴隶订单；如果再次看到此消息，请通知相关当局。", "error"));
			V.huskSlave = new App.Entity.CustomSlaveOrder();
		}

		// check whether all the slaves are actually slaves
		const badSlaves = getSlaves().filter(s => !isSlave(s));
		if (badSlaves.size > 0) {
			/**
			 * @param {FC.SlaveState} s
			 * @returns {string}
			 */
			const getSafeSlaveIdentifier = (s) => {
				try {
					const name = SlaveFullName(s);
					return name;
				} catch {
					try {
						return String(s.ID);
					} catch {
						return 'unknown';
					}
				}
			};
			newError().append(App.UI.DOM.makeElement("span", `错误：奴隶列表中的以下条目似乎不是有效的奴隶：${toSentence(badSlaves.map(s => getSafeSlaveIdentifier(s)))}。请尝试运行向后兼容性检查，如果错误仍然发生，请报告此错误。`));
		}

		return fragment;
	}

	/**
	 * All main passage logic that should be performed at the beginning of the passage but generate no visual output.
	 */
	function cleanup() {
		if (V.tabChoice.SlaveInteract !== "Description") {
			V.tabChoice.SlaveInteract = "Description";
		}

		penthouseCensus();
		V.costs = Math.trunc(calculateCosts.predict());
		if (V.defaultRules.length > 0) {
			V.currentRule = V.defaultRules[0].ID;
		} else {
			V.currentRule = null;
		}
		SlaveSort.slaves();

		App.UI.SlaveList.ScrollPosition.restore();
	}

	/**
	 * @returns {HTMLDivElement}
	 */
	function mainMenu() {
		const div = document.createElement("div");

		const links = [];

		App.UI.DOM.appendNewElement("h2", div, `Main Menu`, ['margin-top', 'uppercase', 'center']);

		if (V.rulesAssistantMain) {
			const RALink = App.UI.DOM.passageLink("Rules Assistant Options", "Rules Assistant");

			RALink.append(' ', App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("Rules Assistant"), "hotkey"));
			links.push(RALink);

			if (V.rulesAssistantAuto !== 1) {
				links.push(App.UI.DOM.link(`在周末应用规则助手`, () => {
					V.rulesAssistantAuto = 1;

					App.UI.reload();
				}));
			} else {
				links.push(App.UI.DOM.link(`周末时停止应用规则助理`, () => {
					V.rulesAssistantAuto = 0;

					App.UI.reload();
				}));
			}

			links.push(App.UI.DOM.link(`Re-apply Rules Assistant now`, () => {
				for (const slave of getSlaves().values()) {
					if (assignmentVisible(slave) && slave.useRulesAssistant === 1) {
						DefaultRules(slave);
					}
				}

				App.UI.reload();
			}, null, '', `这只会检查顶层公寓中的奴隶。`));
		}

		if ((V.retiredCitizens || []).length > 0) {
			links.push(App.UI.DOM.passageLink("Retired Citizens", "Retired Citizens"));
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['center', 'margin-bottom']);

		return div;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function useFucktoys() {
		const fragment = document.createDocumentFragment();
		for (const slave of getSlaves().values()) {
			if (slave.assignment !== Job.FUCKTOY) {
				continue;
			}
			fragment.append(App.MainView.useFucktoy(slave));
		}
		return fragment;
	}

	/**
	 * @returns {HTMLDivElement}
	 */
	function walkPast() {
		const outerDiv = document.createElement("div");
		outerDiv.id = "walkpast";

		const slave = getSlaves().filter(s => ![Job.BODYGUARD, Job.FUCKTOY].includes(s.assignment) && (!getPersonalAttention(s.ID, "torture") || onBedRest(V.PC, true))).randomValue();
		if (slave) {
			App.UI.DOM.appendNewElement("span", outerDiv, globalThis.walkPast(slave), "scene-intro");
		}

		return outerDiv;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function assemble() {
		const fragment = new DocumentFragment();

		App.UI.DOM.appendNewElement("h1", fragment, V.arcologies[0].name, ['margin-bottom', 'center']);

		if (V.newModelUI === 1) {
			fragment.append(V.building.render());
		}

		if (V.seeArcology === 1) {
			fragment.append(App.Desc.playerArcology(
				App.UI.DOM.passageLink("Hide", "Main", () => { V.seeArcology = 0; })));
		}

		if (V.seeDesk === 1) {
			fragment.append(App.Desc.officeDescription(
				App.UI.DOM.passageLink("Hide", "Main", () => { V.seeDesk = 0; })));
		}

		if (V.seeFCNN === 1) {
			const div = document.createElement("div");
			div.classList.add("main-fcnn");
			div.append(App.FCNN.getText(), App.UI.DOM.passageLink("Hide", passage(), () => { V.seeFCNN = 0; })
			);
			fragment.append(div);
		}

		fragment.append(mainMenu());

		if (typeof App.Religion !== "undefined" && typeof App.Religion.mainPanel === "function") {
			fragment.append(App.Religion.mainPanel());
		}

		fragment.append(App.UI.SlaveList.penthousePage());

		if (V.fucktoyInteractionsPosition === 0) {
			fragment.append(useFucktoys());
		}
		if (V.useSlaveSummaryOverviewTab === 0) {
			fragment.append(App.MainView.useGuard());
		}
		fragment.append(walkPast());

		return fragment;
	}

	const fragment = document.createDocumentFragment();

	fragment.append(errors());

	// wrap everything in a try/catch statement, so App.MainView.errors() always gets shown. At the end print error out
	// as well.
	try {
		cleanup();

		fragment.append(assemble());
	} catch (ex) {
		fragment.append(App.UI.DOM.formatException(ex));
	}

	return fragment;
};
