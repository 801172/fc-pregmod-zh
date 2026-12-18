App.Patch.register({
	releaseID: 1289,
	descriptionOfChanges: "为ReactiveImageDB添加实验性头像功能。",
	pre: (div) => {
		setProp(V,  "aiFaceReplacer", 0);
	}
});
