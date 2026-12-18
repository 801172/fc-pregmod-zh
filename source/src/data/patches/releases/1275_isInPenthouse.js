App.Patch.register({
	releaseID: 1275,
	descriptionOfChanges: "为设施添加一个标记，以表明其是否位于顶层公寓。",
	pre: (div) => {
		App.Patch.log("Patching facility location");
		for (const establishedFacility of Object.values(App.Entity.facilities).filter(f => f.established)) {
			let baseName = establishedFacility.desc.baseName;
			if (baseName === "dojo") {
				baseName = "armory";
			} else if (baseName === "HGSuite") {
				baseName = "headGirlSuite";
			}
			console.log(baseName, App.Data.Facilities[baseName]);
			/** @type {FC.FacilityFramework} */
			const desc = App.Data.Facilities[baseName];
			establishedFacility.isInPenthouse = desc.penthouseFacility;
		}
	}
});
