App.Facilities.NurseSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Nurse) {
		f.append(`${SlaveFullName(S.Nurse)}正担任你的护士，帮助治疗你的奴隶。`);
		f.append(App.UI.DOM.link("Remove Nurse", () => {
			removeJob(S.Nurse, Job.NURSE);
		},
		[], "Clinic"
		));
	} else {
		f.append(`未指派护士，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.clinic, "Clinic"));
	return f;
};
