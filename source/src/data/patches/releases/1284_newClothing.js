App.Patch.register({
	releaseID: 1284,
	descriptionOfChanges: "添加新的服装选项类别",
	pre: (div) => {
		V.boughtItem.clothing.newmisc = 0;
	},
});
