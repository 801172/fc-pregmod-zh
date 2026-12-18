App.Patch.register({
	releaseID: 1276,
	descriptionOfChanges: "添加奴隶历史记录以追踪数据。",
	pre: (div) => {
		setProp(V, "slaveHistory", 0);
	},
	slaveState: (div, actor, location) => {
		actor.history = actor.history ?? [];
		return actor;
	}
});
