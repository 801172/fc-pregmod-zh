App.Facilities.SchoolTeacherSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Schoolteacher) {
		f.append(`${SlaveFullName(S.Schoolteacher)}正担任你的教师，帮助教导你的奴隶。`);
		f.append(App.UI.DOM.link("Remove Schoolteacher", () => {
			removeJob(S.Schoolteacher, Job.TEACHER);
		},
		[], "Schoolroom"
		));
	} else {
		f.append(`未指派教师，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.schoolroom, "Schoolroom"));
	return f;
};
