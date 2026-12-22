App.Arcology.changeLanguage = function() {
	let el = document.createElement("div");
	let revivalist = {language: "", name: ""};
	let r = [];

	const options = new App.UI.OptionsGroup();
	const languageList = new Set(["English", "Spanish", "Arabic", "Chinese", "Japanese", V.temp.customLanguage, V.language]);

	if (["Australia", "North America", "Western Europe"].includes(V.continent)) {
		languageList.add("English");
	} else if (V.continent === "South America") {
		languageList.add("Spanish");
	} else if (V.continent === "Brazil") {
		languageList.add("Portuguese");
	} else if (V.continent === "Central Europe") {
		languageList.add("German");
	} else if (V.continent === "Eastern Europe") {
		languageList.add("Russian");
	} else if (V.continent === "Southern Europe") {
		languageList.add("Italian");
	} else if (V.continent === "Scandinavia") {
		languageList.add("Norwegian");
	} else if (V.continent === "the Middle East" || V.continent === "Africa") {
		languageList.add("Arabic");
	} else if (V.continent === "Asia") {
		languageList.add("Chinese");
	} else if (V.continent === "Japan") {
		languageList.add("Japanese");
	}

	for (const [FSname, FSprops] of Object.entries(App.Data.FutureSociety.records)) {
		if (FSprops.language && FutureSocieties.isActive(FSname)) {
			revivalist = {language: FSprops.language, name: FSprops.noun};
			languageList.add(FSprops.language);
		}
	}

	r.push(`生态建筑的通用语言是<span class='bold'>${App.Data.misc.languageNames[V.language] || V.language}。</span>`);
	App.Events.addParagraph(el, r);

	r = [];
	r.push(`改变生态建筑的通用语言是一个艰难的过程。`);
	r.push(`这样做会略微降低生态建筑的繁荣度，因为语言变更会给商业活动带来困难。`);
	r.push(`每拥有一名心智健全的奴隶，还将花费${cashFormat(500)}，因为必须把时间安排进他们的日程，让他们学习新语言中的基本命令。`);
	r.push(`奴隶在新语言的起始流利程度将取决于他们的智力、国籍、教育程度，以及在某些情况下，种族。`);
	r.push(`之前的语言经验不会被保存，这意味着反复更改语言会抹去奴隶之前的语言技能。`);
	App.Events.addParagraph(el, r);

	options.addOption("选择要应用的自定义语言：", "customLanguage", V.temp).showTextBox().addComment("建议使用单个首字母大写的单词。");
	el.append(options.render());

	function setLanguage(targetLanguage) {
		V.language = targetLanguage;
		V.arcologies[0].prosperity = Math.trunc(0.9 * V.arcologies[0].prosperity);
		for (const slave of getSlaves().values()) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				nationalityToAccent(slave);
				if (slave.accent >= 3) {
					if ((slave.intelligence + slave.intelligenceImplant + 100) > random(0, 100)) {
						slave.accent--;
					}
				}
				cashX(-500, "capEx");
			}
		}
	}

	for (const targetLanguage of languageList) {
		const languageLabel = App.Data.misc.languageNames[targetLanguage] || targetLanguage;
		const languageLink = (targetLanguage !== V.language)
			? App.UI.DOM.link(languageLabel, setLanguage, [targetLanguage], passage())
			: App.UI.DOM.disabledLink(languageLabel, ["这是你方舟都市目前的通用语。"]);
		const revivalistWarning = (revivalist.language !== "" && targetLanguage === revivalist.language)
			? App.UI.DOM.makeElement("span", ` 不使用这种语言会延缓${revivalist.name}的接受度。`, ["note", "noteworthy"])
			: ``;
		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.combineNodes(languageLink, revivalistWarning));
	}
	return el;
};
