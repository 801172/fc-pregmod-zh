
/** @returns {DocumentFragment} */
App.Facilities.MilkmaidSelect = function() {
	const f = document.createDocumentFragment();

	if (S.Milkmaid) {
		f.append(`${SlaveFullName(S.Milkmaid)}正在作为你的 Milkmaid，照顾你的牲畜，帮助它们产奶${V.seeDicks > 0 ? ' and semen' : ''}。 `);
		f.append(App.UI.DOM.link("Remove Milkmaid", () => {
			removeJob(S.Milkmaid, Job.MILKMAID);
		},
		[], "Dairy"
		));
	} else {
		f.append(`未指派挤奶女工，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.dairy, "Dairy"));
	return f;
};
