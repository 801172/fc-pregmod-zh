App.Patch.register({
	releaseID: 1283,
	descriptionOfChanges: "将 missingParentTag 从已分离奴隶的 actors 移至其 stats",
	pre: (div) => {
		App.Patch.log("正在将 missingParentTag 从已分离奴隶的 actors 移至其 stats");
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
