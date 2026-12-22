App.Patch.register({
	releaseID: 1283,
	descriptionOfChanges: "将缺失父级标签从已分离奴隶的演员移至其统计数据",
	pre: (div) => {
		App.Patch.log("正在将缺失父级标签从已分离奴隶的演员移至其统计数据");
		const traitor = getTraitor();
		const boomerang = getBoomerang();
		if (typeof boomerang.stats === "number") {
			boomerang.stats = {};
		}
		if (typeof traitor.stats === "number") {
			traitor.stats = {};
		}
		if (traitor.actor && getProp(traitor.actor, "missingParentTag", undefined)) {
			traitor.stats = traitor.stats ?? {};
			traitor.stats.missingParentTag = getProp(traitor.actor, "missingParentTag", undefined);
			deleteProps(traitor.actor, "missingParentTag");
		}
		if (boomerang.actor && getProp(boomerang.actor, "missingParentTag", undefined)) {
			boomerang.stats = boomerang.stats ?? {};
			boomerang.stats.missingParentTag = getProp(boomerang.actor, "missingParentTag", undefined);
			deleteProps(boomerang.actor, "missingParentTag");
		}
	},
});
