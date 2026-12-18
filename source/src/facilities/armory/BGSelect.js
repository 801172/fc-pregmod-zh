App.Facilities.BGSelect = function() {
	let div = document.createElement("div");
	const f = document.createDocumentFragment();

	App.UI.DOM.appendNewElement("h1", f, "Bodyguard Management");

	if (S.Bodyguard) {
		f.append(`${SlaveFullName(S.Bodyguard)}正担任你的保镖，始终紧跟在你的身边，护卫着你的人身安全。 `);
		f.append(App.UI.DOM.link("Remove Bodyguard", () => {
			removeJob(S.Bodyguard, Job.BODYGUARD);
		},
		[], "Main"
		));

		div.append(App.UI.DOM.makeCheckbox("bodyguardTrains"), " 可以训练潜在的继承人。");
		f.append(div);
	} else {
		f.append(`未指派保镖，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.armory, "BG Select", deadlinessNote));
	return f;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {HTMLDivElement}
	 */
	function deadlinessNote(slave) {
		const div = document.createElement("div");
		div.append("Deadliness: ", DeadlinessTooltip(slave));
		return div;
	}
};
