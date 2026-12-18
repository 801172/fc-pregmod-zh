App.UI.descriptionOptions = function() {
	const f = document.createDocumentFragment();
	App.UI.DOM.appendNewElement("h1", f, "描述选项");

	App.UI.DOM.appendNewElement("p", f,
		"这些选项将同时影响每名奴隶的详细描述以及主菜单中可用的迷你场景。",
		"scene-intro");

	const options = new App.UI.OptionsGroup();

	options.addOption("", "surnameOrder")
		.addValue("允许国籍姓名顺序", 0).customDescription("按“原籍国”排列名字。")
		.addValue("强制名字在前 姓氏在后", 1).customDescription("姓名将始终为“名 姓”。")
		.addValue("强制姓氏在前 名字在后", 2).customDescription("姓名将始终为“姓 名”。");

	options.addOption("", "seeRace")
		.addValue("禁用大多数种族提及", 0).off()
		.customDescription("族裔将''几乎从不''被提及。")
		.addValue("启用种族提及", 1).on().customDescription("种族将''偶尔''被提及。");

	options.addOption("", "seeNationality")
		.addValue("禁用大多数国籍提及", 0).off()
		.customDescription("国籍将“几乎从不”被提及。")
		.addValue("启用国籍提及", 1).on()
		.customDescription("国籍会“偶尔”被提及。");

	options.addOption("植入物的效果是", "showImplantEffects")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("服装主要是", "showClothing")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("详细的奴隶年龄信息是", "showAgeDetail")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("大致身高是", "showHeightCMs")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("美容性身体改造是", "showBodyMods")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("性经历是", "showSexualHistory")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("吸引力与性魅力评分为", "showScores")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("胸部的体积，以CC为单位", "showBoobCCs")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off();

	options.addOption("身高和长度单位为", "showInches")
		.addValueList([["Metric", 0], ["二者", 1], ["帝国", 2]]);

	options.addOption("潜在的体型（身高、乳房）是", "showPotentialSizes")
		.addValue("Shown", 1).on().addValue("Hidden", 0).off()
		.addComment("这还需要购买“基础基因测序仪”");

	if (V.seeDicks > 0) {
		options.addOption("阴茎和睾丸的大致尺寸为", "showDickCMs")
			.addValue("Shown", 1).on().addValue("Hidden", 0).off();
	}

	options.addOption("数字显示为", "showNumbers")
		.addValueList([["整数", 2], ["二者", 1], ["Words", 0]]);

	if (V.showNumbers === 1) {
		options.addOption(`只有不超过${V.showNumbersMax}的数字才会以文字显示`, "showNumbersMax")
			.addValue("默认值 (20)", 20).showTextBox();
	}

	App.UI.DOM.appendNewElement("p", f, options.render());

	return f;
};
