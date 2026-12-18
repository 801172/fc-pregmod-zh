App.Patch.register({
	releaseID: 1290,
	descriptionOfChanges: "添加 WebGL 自定义服装。",
	pre: (div) => {
		V.customOutfits = {};
	},
	humanState: (div, actor, location) => {
		actor.customOutfit = "";
		return actor;
	}
});
