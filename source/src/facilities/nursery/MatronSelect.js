App.Facilities.MatronSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Matron) {
		f.append(`${SlaveFullName(S.Matron)} 正担任你的护士长，管理育婴室。 `);
		f.append(App.UI.DOM.link("Remove Matron", () => {
			removeJob(S.Matron, Job.MATRON);
		},
		[], "Nursery"
		));
	} else {
		f.append(`未指派女管事，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.nursery, "Nursery"));
	return f;
};
