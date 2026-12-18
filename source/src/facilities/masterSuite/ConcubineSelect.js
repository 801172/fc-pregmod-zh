App.Facilities.ConcubineSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Concubine) {
		f.append(`${SlaveFullName(S.Concubine)} 是你的妾室，主动负责满足你的欲望。 `);
		f.append(App.UI.DOM.link("Remove Concubine", () => {
			removeJob(S.Concubine, Job.CONCUBINE);
		},
		[], "Master Suite"
		));
	} else {
		f.append(`未指派妃嫔，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.masterSuite, "Master Suite"));
	return f;
};
