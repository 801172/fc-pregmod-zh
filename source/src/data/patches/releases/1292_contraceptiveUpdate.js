App.Patch.register({
	releaseID: 1292,
	descriptionOfChanges: `将避孕药和妊娠分离到各自的变量中。`,
	humanState: (div, actor, location) => {
		if (actor.preg === -1) {
			actor.preg = 0;
			actor.contraceptives = 1;
		} else {
			actor.contraceptives = 0;
		}
		return actor;
	}
});
