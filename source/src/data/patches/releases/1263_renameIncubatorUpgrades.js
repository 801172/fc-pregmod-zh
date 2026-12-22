App.Patch.register({
	releaseID: 1263,
	descriptionOfChanges: "在进一步推进设施改造工作之前，必须将 V.孵化器.升级 移至 V.孵化器.升级项。",
	pre: (div) => {
		V.incubator.upgrades = clone(V.incubator.upgrade);
		deleteProps(V.incubator, "upgrade");
	}
});
