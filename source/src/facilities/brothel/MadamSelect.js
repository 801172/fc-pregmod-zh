App.Facilities.MadamSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Madam) {
		f.append(`老鸨：${SlaveFullName(S.Madam)}，管理妓院。`);
		f.append(App.UI.DOM.link("Remove Madam", () => {
			removeJob(S.Madam, Job.MADAM);
		},
		[], "Brothel"
		));
	} else {
		f.append(`未指派老鸨，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.brothel, "Brothel"));
	return f;
};
