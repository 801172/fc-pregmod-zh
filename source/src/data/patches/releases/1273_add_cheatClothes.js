App.Patch.register({
	releaseID: 1273,
	descriptionOfChanges: "为作弊模式添加衣物开关",
	pre: (div) => {
		if (V.cheatMode === 1) {
			V.cheatClothes = 1;
		} else {
			V.cheatClothes = 0;
		}
	}
});
