App.Facilities.WardenessSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Wardeness) {
		f.append(`女狱长：${SlaveFullName(S.Wardeness)}，有助于驯服你的囚犯。`);
		f.append(App.UI.DOM.link("Remove Wardeness", () => {
			removeJob(S.Wardeness, Job.WARDEN);
		},
		[], "Cellblock"
		));
	} else {
		f.append(`未指派女看守，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.cellblock, "Cellblock"));
	return f;
};
