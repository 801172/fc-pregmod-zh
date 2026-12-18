App.Patch.register({
	releaseID: 1265,
	descriptionOfChanges: "从除 TankSlaveStates 之外的所有 HumanStates 中移除 incubatorSettings",
	humanState: (div, actor, location) => {
		if (location !== "tank slave pool" && "incubatorSettings" in actor) {
			deleteProps(actor, "incubatorSettings");
		}
		return actor;
	}
});
