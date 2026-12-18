App.Patch.register({
	releaseID: 1263,
	descriptionOfChanges: "在进一步推进设施改造工作之前，必须将 V.incubator.upgrade 移至 V.incubator.upgrades。",
	pre: (div) => {
		V.incubator.upgrades = clone(V.incubator.upgrade);
		deleteProps(V.incubator, "upgrade");
	}
});
