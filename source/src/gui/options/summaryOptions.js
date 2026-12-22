
/** @returns {DocumentFragment} */
App.UI.summaryOptions = function() {
	const el = new DocumentFragment();
	let options;

	App.UI.DOM.appendNewElement("h1", el, "摘要选项");

	App.UI.DOM.appendNewElement("p", el, `这些选项将影响主菜单和设施管理界面中显示的奴隶简要信息。`, "scene-intro");

	App.UI.DOM.appendNewElement("h2", el, "主菜单功能");

	options = new App.UI.OptionsGroup();

	options.addOption("规则助手可见性", "rulesAssistantMain")
		.addValue("已显示", 1).on().addValue("隐藏", 0).off();

	options.addOption("侧边栏中的设施为", "abbreviateSidebar")
		.addValueList([["摘要", 2], ["缩写", 1]]);

	options.addOption("排序主菜单选项为", "sortSlavesMain")
		.addValue("已显示", 1).on().addValue("隐藏", 0).off();

	if (V.sortSlavesMain > 0) {
		options.addOption("排序方向", "sortSlavesOrder")
			.addValueList([["升序", "ascending"], ["降序", "descending"]]);

		options.addOption("奴隶排序依据", "sortSlavesBy")
			.addValueList(Array.from(App.Data.SlaveSorting.entries()));
	}

	el.append(options.render());

	App.UI.DOM.appendNewElement("h2", el, "单个面板");
	App.UI.DOM.appendNewElement("div", el, "示例摘要：");
	el.append(App.UI.SlaveList.render([getSlaves().randomValue().ID], [], App.UI.SlaveList.SlaveInteract.stdInteract));

	options = (new App.UI.OptionsGroup()).enableDoubleColumn();

	options.addOption("面板样式是", "slavePanelStyle")
		.addValueList([
			["无", 0],
			["线条分隔符", 1],
			["卡片", 2]
		]);

	App.UI.SlaveSummary.addOptions(options);

	options.addOption("奴隶属性的精细数值为", "summaryStats")
		.addValue("已显示", 1).on().addValue("隐藏", 0).off();

	options.addOption("主菜单分配快捷键为", "displayAssignments")
		.addValue("已显示", 1).on().addValue("隐藏", 0).off();

	if (V.showMissingSlaves) {
		options.addOption("缺失的奴隶父母", "showMissingSlavesSD")
			.addValue("已显示", true).on().addValue("隐藏", false).off();
	}

	options.addCustomOption("FC 开发者的偏好选项")
		.addButton(
			"Apply",
			() => {
				V.seeDesk = 0;
				V.seeFCNN = 0;
				V.sortSlavesBy = "devotion";
				V.sortSlavesOrder = "descending";
				V.sortSlavesMain = 0;
				V.rulesAssistantMain = 1;
				Object.assign(
					V.UI.slaveSummary.abbreviation,
					{
						devotion: 1,
						mental: 1,
						rules: 1,
						health: 1,
						diet: 1,
						drugs: 1,
						hormoneBalance: 1,
						race: 1,
						genitalia: 1,
						physicals: 1,
						skills: 1,
						nationality: 1,
						rulesets: 1,
						clothes: 0,
						origins: 0
					}
				);
				V.abbreviateSidebar = 1;
			}
		);

	el.append(options.render());

	return el;
};
