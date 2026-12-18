App.Patch.register({
	releaseID: 1278,
	descriptionOfChanges: "添加收入退休政策。",
	pre: (div) => {
		V.policies.retirement.income = 0;
	},
});
