App.Patch.register({
	releaseID: 1260,
	descriptionOfChanges: "添加 V.incubator.tanks 的索引，使其与 V.slaves 和 V.cribs 相匹配",
	pre: (div) => {
		if (V.incubator.capacity > 0) {
			App.Patch.log("正在添加 V.孵化器.舱体索引");
			// @ts-expect-error V.incubator.tanks was an array at this point
			V.incubator.tankIndices = V.incubator.tanks.reduce((acc, tank, i) => { acc[tank.ID] = i; return acc; }, {});
		}
	}
});
