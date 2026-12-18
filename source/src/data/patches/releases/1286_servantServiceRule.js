App.Patch.register({
	releaseID: 1286,
	descriptionOfChanges: "在仆人区添加一条规则，以启用或禁用性服务（默认开启）。",
	pre: (div) => {
		V.servantsQuarters.rules.sexualRelief = 1;
	},
});
