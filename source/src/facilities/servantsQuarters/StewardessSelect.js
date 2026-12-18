App.Facilities.StewardessSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Stewardess) {
		f.append(`${SlaveFullName(S.Stewardess)} 正担任你的女管家，管理仆役宿舍。`);
		f.append(App.UI.DOM.link("Remove Stewardess", () => {
			removeJob(S.Stewardess, Job.STEWARD);
		},
		[], "Servants' Quarters"
		));
	} else {
		f.append(`未指派女管家，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.servantsQuarters, "Servants' Quarters"));
	return f;
};
