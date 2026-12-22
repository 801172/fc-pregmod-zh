new App.DomPassage("Main",
	() => {
		V.nextButton = "结束本周";
		V.nextLink = "End Week";
		App.UI.StoryCaption.encyclopedia = "如何游玩";

		return App.MainView.full();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Future Society", () => App.UI.fsPassage(), ["jump-to-safe", "jump-from-safe"]);

new App.DomPassage("Slave FS Conformance", () => App.FSConformance.slaveConformancePassage(), ["jump-to-safe", "jump-from-safe"]);

new App.DomPassage("Manage Penthouse",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "升级的作用";
		return App.UI.managePenthouse();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Manage Personal Affairs",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "负责";
		return App.UI.managePersonalAffairs();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("pDildoVagina",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Personal Affairs";
		return App.UI.pDildoVagina();
	}, ["jump-from-safe"]
);

new App.DomPassage("pDildoAss",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Personal Affairs";
		return App.UI.pDildoAss();
	}, ["jump-from-safe"]
);

new App.DomPassage("retire",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Events.retire(getSlave(V.temp.AS));
	}
);

new App.DomPassage("Change Language",
	() => {
		V.nextButton = "确认更改";
		V.nextLink = "Main";
		return App.Arcology.changeLanguage();
	}, ["jump-from-safe"]
);

new App.DomPassage("Neighbor Arcology Cheat",
	() => {
		V.nextButton = "Continue";
		V.nextLink = "MOD_Edit Neighbor Arcology Cheat Datatype Cleanup";
		return App.UI.Cheat.neighbors();
	}
);

new App.DomPassage("Manage Corporation",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "公司";
		return App.Corporate.manage();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Manage Arcology",
	() => {
		return App.UI.manageArcology();
	}, ["jump-to-safe", "jump-from-safe"]
);


new App.DomPassage("Policies",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "未来社会";
		return App.UI.policies();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Universal Rules",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Penthouse";
		return App.UI.universalRules();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Farmyard Animals",
	() => {
		return App.Facilities.Farmyard.animals();
	}
);

new App.DomPassage("Doctor Consultation",
	() => {
		return App.UI.doctorConsultation();
	}
);

new App.DomPassage("Elective Surgery",
	() => {
		return App.UI.electiveSurgery();
	}
);

new App.DomPassage("Personal Appearance",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Personal Affairs";
		return App.UI.playerSalon(V.PC);
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Personal Wardrobe",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Personal Affairs";
		return App.UI.playerWardrobe(V.PC);
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Brothel Advertisement",
	() => {
		return App.Facilities.Brothel.ads();
	}, ["jump-from-safe"]
);

new App.DomPassage("Club Advertisement",
	() => {
		return App.Facilities.Club.ads();
	}, ["jump-from-safe"]
);

new App.DomPassage("Coursing Association",
	() => {
		V.nextButton = "返回主界面";
		V.nextLink = "Main";
		return App.UI.coursingAssociation();
	}, ["jump-from-safe"]
);

new App.DomPassage("Personal assistant options",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.UI.personalAssistantOptions();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Assistant Appearance Pack Two",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Personal assistant options";
		return App.UI.assistantAppearancePackTwo();
	}
);

new App.DomPassage("The Black Market",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		V.returnTo = "Main";
		App.UI.StoryCaption.encyclopedia = "黑市";
		return App.UI.blackMarket();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("FirebaseTour",
	() => {
		V.nextButton = "返回操作";
		V.nextLink = "Firebase";
		return App.UI.firebaseTour();
	}
);

new App.DomPassage("Prosthetic Lab",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Penthouse";
		return App.UI.prostheticLab();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Gene Lab",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Penthouse";
		App.UI.StoryCaption.encyclopedia = "制药工厂";
		return App.UI.geneLab();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Breeder Proposal",
	() => {
		V.nextButton = " ";
		V.nextLink = "Main";
		return App.UI.breederProposal();
	}
);

new App.DomPassage("Implant Manufactory",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Penthouse";
		App.UI.StoryCaption.encyclopedia = "制药工厂";
		return App.UI.implantManufactory();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Organ Farm",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Penthouse";
		App.UI.StoryCaption.encyclopedia = "制药工厂";
		return App.UI.organFarm();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Barracks",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.UI.barracks();
	}
);

new App.DomPassage("editSF",
	() => {
		V.nextButton = `返回${V.SF.Lower}的据点`;
		V.nextLink = "Firebase";
		return App.UI.editSF();
	}
);

new App.DomPassage("Firebase",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "特别部队";
		return App.UI.FireBase();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("edicts",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.Mods.SecExp.edicts();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Media Studio",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Manage Penthouse";
		App.UI.StoryCaption.encyclopedia = "媒体中心";
		return App.UI.mediaStudio();
	}, ["jump-to-safe", "jump-from-safe"]
);

new App.DomPassage("Retired Citizens",
	() => {
		V.nextButton = "Back";
		V.nextLink = "Main";
		return App.RetiredCitizens.render();
	}, ["jump-to-safe", "jump-from-safe"]
);
