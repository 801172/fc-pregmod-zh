App.Patch.register({
	releaseID: 1280,
	descriptionOfChanges: "为 fertKnown 和 pregKnown 添加控制器，并添加展示政策",
	pre: (div) => {
		V.menstruationKnown = 0;
		V.pregnancyKnown = 0;
		V.boughtItem.toys.chastity = 1;
		V.policies.contraceptivesBan = 0;
		V.scenarios = {};
		V.scenarios.contraceptivesBan = 0;
	},
});
