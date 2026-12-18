/** @param {FC.SlaveState} slave */
App.UI.SlaveInteract.remoteSurgery = function(slave) {
	const el = new DocumentFragment();
	const {His} = getPronouns(slave);
	updateHealth(slave);

	V.surgeryType = 0;
	App.UI.StoryCaption.encyclopedia = "The Remote Surgery";
	/* get all prosthetics that are ready for this slave */
	V.adjustProsthetics = V.adjustProsthetics.filter(function(p) {
		if (p.workLeft <= 0 && p.slaveID === slave.ID) {
			addProsthetic(slave, p.id);
			return false;
		}
		return true;
	});

	App.UI.DOM.appendNewElement("h1", el, "The Remote Surgery");

	const introP = document.createElement("p");
	introP.classList.add("scene-intro");
	App.Events.addNode(introP, intro());
	el.append(introP);

	if (slave.indentureRestrictions >= 1) {
		App.UI.DOM.appendNewElement("p", el, `${His} 的契约禁止选择性手术`, ["yellow", "note"]);
	}

	const tabsDiv = document.createElement("div");
	tabsDiv.append(renderTabs());
	el.append(tabsDiv);

	return el;

	/**
	 * @returns {Array<string|HTMLElement>}
	 */
	function intro() {
		const r = [];
		r.push(`${slave.slaveName} 被绑着躺在你的桌上`);
		if (V.surgeryUpgrade === 1) {
			r.push(`经过大幅升级和定制`);
		}
		r.push(`远程手术。手术设备显示`);
		if (slave.health.health < -20) {
			r.push(App.UI.DOM.makeElement("span", `奴隶不健康，不建议手术。`, "red"));
		} else if (slave.health.health <= 20) {
			r.push(App.UI.DOM.makeElement("span", `奴隶健康，手术安全。`, "yellow"));
		} else {
			r.push(App.UI.DOM.makeElement("span", `奴隶健康，鼓励手术。`, "green"));
		}
		if (V.PC.skill.medicine >= 100) {
			r.push(`允许外科医生通过远程临场技术介入的远程手术装置处于关闭状态，自动手术系统则已准备好接收你的操控输入。对你的奴隶做手术是一种挑战，也是一种你绝不会想与人分享的乐趣。`);
		}
		return r;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function renderTabs() {
		const tabBar = new App.UI.Tabs.TabBar("RemoteSurgery");
		const f = new DocumentFragment();
		App.Events.drawEventArt(f, slave, 'no clothing');
		tabBar.customNode = f;

		tabBar.addTab("Hair and Face", "hairAndFace", App.UI.surgeryPassageHairAndFace(slave, refresh));
		tabBar.addTab("Upper", "upper", App.UI.surgeryPassageUpper(slave, refresh));
		tabBar.addTab("Lower", "lower", App.UI.surgeryPassageLower(slave, refresh));
		tabBar.addTab("Structural", "structural", App.UI.surgeryPassageStructural(slave, refresh));
		tabBar.addTab("Exotic", "exotic", App.UI.surgeryPassageExotic(slave, refresh));
		if (V.seeExtreme) {
			tabBar.addTab("Extreme", "extreme", App.UI.surgeryPassageExtreme(slave, refresh));
		}
		return tabBar.render();
	}

	function refresh() {
		$(introP).empty();
		App.Events.addNode(introP, intro());
		App.UI.DOM.replace(tabsDiv, renderTabs());
	}
};
