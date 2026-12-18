App.Patch.register({
	releaseID: 1293,
	descriptionOfChanges: `添加点状有向图家族树样式。`,
	pre: (_) => {
		V.familyTreeStyle = 0;
	},
});
