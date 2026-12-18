App.Facilities.FarmerSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Farmer) {
		f.append(`农夫：${SlaveFullName(S.Farmer)}，照料你的庄稼和牲畜。`);
		f.append(App.UI.DOM.link("Remove Farmer", () => {
			removeJob(S.Farmer, Job.FARMER);
		},
		[], "Farmyard"
		));
	} else {
		f.append(`未指派农夫，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.farmyard, "Farmyard"));
	return f;
};
