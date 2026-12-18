App.Patch.register({
	releaseID: 1272,
	descriptionOfChanges: "移除奴隶池索引",
	pre: (div) => {
		App.Patch.log("移除奴隶池索引");
		deleteProps(V,
			"slaveIndices",
			"cribsIndices",
		);
		deleteProps(V.incubator, "tankIndices");
		App.Patch.log("正在将奴隶池转换为映射");
		const slaves = new Map();
		const cribs = new Map();
		const tanks = new Map();
		V.slaves.forEach(s => { if (s !== null) { slaves.set(s.ID, s); } });
		V.cribs.forEach(s => { if (s !== null) { cribs.set(s.ID, s); } });
		V.incubator.tanks.forEach(s => { if (s !== null) { tanks.set(s.ID, s); } });
		V.slaves = slaves;
		V.cribs = cribs;
		V.incubator.tanks = tanks;
	}
});
