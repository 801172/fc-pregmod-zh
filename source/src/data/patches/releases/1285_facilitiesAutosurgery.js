App.Patch.register({
	releaseID: 1285,
	descriptionOfChanges: "添加一个选项，可对顶层公寓外的奴隶施行自动手术",
	pre: (div) => {
		V.rulesAssistantFacilitiesAutosurgery = false;
	},
});
