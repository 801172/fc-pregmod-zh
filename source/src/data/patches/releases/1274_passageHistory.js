App.Patch.register({
	releaseID: 1274,
	descriptionOfChanges: "将段落历史直接添加到 FC 中，而不再依赖 SC 补丁",
	pre: (div) => {
		V.passageHistory = V.passageHistory ?? [];
	}
});
