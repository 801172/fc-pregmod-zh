App.Patch.register({
	releaseID: 1299,
	descriptionOfChanges: "将 lusty 从玩家状态移至人类状态。",
	humanState: (div, actor) => {
		if (!actor.lusty) {
			actor.lusty = 0;
		}
		return actor;
	}
});
