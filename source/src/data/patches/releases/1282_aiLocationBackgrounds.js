App.Patch.register({
	releaseID: 1282,
	descriptionOfChanges: "添加地点背景变量",
	pre: (div) => {
		V.aiLocationBackgrounds = 0;
	},
});
