App.Patch.register({
	releaseID: 1281,
	descriptionOfChanges: "重构了饰品数据的存储方式，希望能有所改善。还从V中移除了几个未使用的变量。",
	pre: (div) => {
		App.Patch.log("正在转换V.trinkets的数据结构");
		V.trinkets.forEach((trinket, desc, map) => {
			if (typeof trinket === "number") {
				if (trinket > 0) {
					map.set(desc, {
						slaveTrinket: false,
						count: trinket,
					});
				} else {
					map.delete(desc);
				}
			} else if (Array.isArray(trinket)) {
				map.set(desc, {
					slaveTrinket: true,
					data: new Set(trinket),
				});
			} else {
				throw new Error(`未处理的饰物 "${trinket}"，类型为 "${typeof trinket}"，键为 "${desc}"`);
			}
		});
		App.Patch.log("Removing old variables");
		deleteProps(V, "deathIDs", "burstIDs", "birthIDs", "induceIDs");
	},
});
