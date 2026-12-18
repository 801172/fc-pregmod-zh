App.Patch.register({
	releaseID: 1271,
	descriptionOfChanges: "移除不再使用的孵化器临时项",
	pre: (div) => {
		App.Patch.log("Removing incubator temporaries");
		deleteProps(V.temp,	"readySlave", "newSlavePool");
		deleteProps(V.incubator, "readySlaves");
	}
});
