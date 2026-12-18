App.Facilities.AttendantSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Attendant) {
		f.append(`${SlaveFullName(S.Attendant)}正担任你的侍从，宠爱并开导你的奴隶。`);
		f.append(App.UI.DOM.link("Remove Attendant", () => {
			removeJob(S.Attendant, Job.ATTENDANT);
		},
		[], "Spa"
		));
	} else {
		f.append(`未指派侍从，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.spa, "Spa"));
	return f;
};
