/**
 * @param {FC.HumanID} slaveID
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.mainPage = function(slaveID) {
	const el = new DocumentFragment();
	if (!slaveID) {
		throw new Error(`上一段（“${lastPassage()}”）未能正确设置 V.temp.AS`);
	}
	const slave = getSlave(slaveID);

	if (!assignmentVisible(slave)) {
		switch (slave.assignment) {
			case "work in the brothel":
			case "be the Madam":
				V.nextLink = "Brothel";
				break;
			case "be confined in the arcade":
				V.nextLink = "Arcade";
				break;
			case "serve in the club":
			case "be the DJ":
				V.nextLink = "Club";
				break;
			case "work in the dairy":
			case "be the Milkmaid":
				V.nextLink = "Dairy";
				break;
			case "work as a farmhand":
			case "be the Farmer":
				V.nextLink = "Farmyard";
				break;
			case "rest in the spa":
			case "be the Attendant":
				V.nextLink = "Spa";
				break;
			case "work as a nanny":
			case "be the Matron":
				V.nextLink = "Nursery";
				break;
			case "learn in the schoolroom":
			case "be the Schoolteacher":
				V.nextLink = "Schoolroom";
				break;
			case "work as a servant":
			case "be the Stewardess":
				V.nextLink = "Servants' Quarters";
				break;
			case "serve in the master suite":
			case "be your Concubine":
				V.nextLink = "Master Suite";
				break;
			case "be confined in the cellblock":
			case "be the Wardeness":
				V.nextLink = "Cellblock";
				break;
			case "get treatment in the clinic":
			case "be the Nurse":
				V.nextLink = "Clinic";
				break;
			case "live with your Head Girl":
				V.nextLink = "Head Girl Suite";
				break;
			case "be your agent":
			case "live with your agent":
				V.nextLink = "Neighbor Interact";
		}
	}

	App.UI.StoryCaption.encyclopedia = either("费用摘要", "自由之城的疾病", "药物及其效果", "从叛逆到忠诚", "Gender", "现代肛门", "Nymphomania", "奴隶时尚");
	if (slave.dick > 0) {
		App.UI.StoryCaption.encyclopedia = "Gender";
	}
	App.Utils.scheduleSidebarRefresh();

	el.append(App.UI.SlaveInteract.navigation(slave));

	/**
	 * @typedef {object} siCategory
	 * @property {string} title
	 * @property {string} id
	 * @property {DocumentFragment|HTMLElement} node
	 */

	/** @type {Array<siCategory>} */
	const tabs = [
		{
			title: "描述",
			id: "description",
			get node() { return App.UI.SlaveInteract.description(slave); }
		},
		{
			title: "改造",
			id: "modify",
			get node() { return App.UI.SlaveInteract.modify(slave); }
		},
		{
			title: "工作",
			id: "work",
			get node() { return App.UI.SlaveInteract.work(slave, refresh); }
		},
		{
			title: "外观",
			id: "appearance",
			get node() { return App.UI.SlaveInteract.wardrobe(slave, refresh); }
		},
		{
			title: "身体调理",
			id: "physical-regimen",
			get node() { return App.UI.SlaveInteract.physicalRegimen(slave, refresh); }
		},
		{
			title: "规则",
			id: "rules",
			get node() { return App.UI.SlaveInteract.rules(slave, refresh); }
		},
		{
			title: "分类",
			id: "quick-labels",
			get node() { return App.UI.SlaveInteract.slaveLabels(slave, refresh); }
		},
		{
			title: "信仰",
			id: "religion-tab",
			get node() { return App.UI.SlaveInteract.religion(slave, refresh); }
		},
		{
			title: "记录",
			id: "records",
			get node() { return App.UI.SlaveInteract.records(slave, refresh); }
		},
		{
			title: "自定义",
			id: "customize",
			get node() { return App.UI.SlaveInteract.custom(slave, refresh); }
		},
		{
			title: "家庭",
			id: "family-tab",
			get node() { return App.UI.SlaveInteract.family(slave); }
		}
	];

	if (V.aiChat === 1) {
		tabs.push({
			title: "聊天",
			id: "chat-tab",
			get node() { return App.UI.SlaveInteract.chat(slave); }
		});
	}

	const contentHolder = document.createElement("span");
	contentHolder.append(content());
	el.append(contentHolder);

	return el;

	/** @returns {DocumentFragment} */
	function content() {
		if (V.slaveInteractLongForm) {
			return displayWithoutTabs();
		} else {
			return displayWithTabs();
		}
	}

	function refresh() {
		jQuery(contentHolder).empty().append(content());
	}

	/** @returns {DocumentFragment} */
	function displayWithTabs() {
		const tabBar = new App.UI.Tabs.TabBar("SlaveInteract");
		const f = new DocumentFragment();
		App.Events.drawEventArt(f, slave);
		tabBar.customNode = f;

		for (const tab of tabs) {
			tabBar.addTab(tab.title, tab.id, tab.node);
		}
		return tabBar.render();
	}

	/** @returns {DocumentFragment} */
	function displayWithoutTabs() {
		const el = new DocumentFragment();
		App.Events.drawEventArt(el, slave);
		for (const tab of tabs) {
			App.UI.DOM.appendNewElement("h2", el, tab.title);
			el.append(tab.node);
		}
		return el;
	}
};
