App.Facilities.DJSelect = function() {
	const f = document.createDocumentFragment();
	V.nextButton = "Back";
	V.nextLink = "Club";
	App.UI.StoryCaption.encyclopedia = "DJ";

	if (S.DJ) {
		f.append(`${SlaveFullName(S.DJ)}正担任你的DJ，管理${V.clubName}的娱乐活动。`);
		f.append(App.UI.DOM.link("Remove DJ", () => {
			removeJob(S.DJ, Job.DJ);
		},
		[], "Club"
		));
	} else {
		f.append(`未指派 DJ，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.club, "Club"));
	return f;
};
