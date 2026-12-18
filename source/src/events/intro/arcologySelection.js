/** @param {boolean} inIntro */
App.Intro.descriptionDivForArcology = function(arcology, acceptArcology = () => {}, inIntro = false) {
	const div = document.createElement("div");
	div.classList.add("card");
	div.append(
		App.UI.DOM.makeElement("span", inIntro ? App.UI.DOM.passageLink(arcology.name, "Intro Summary", () => acceptArcology()) : arcology.name, ['bold']),
		`是位于自由城市中的一座成熟生态建筑`,
	);
	if (arcology.terrain === "urban") {
		div.append(`从${arcology.continent}的一处城区中划出。`);
	} else if (arcology.terrain === "rural") {
		div.append(`建造在${arcology.continent}的乡村地区。`);
	} else if (arcology.terrain === "marine") {
		div.append(`建在${arcology.continent}近海处。`);
	} else if (arcology.terrain === "ravine") {
		div.append(`建造在${arcology.continent}的大峡谷中。`);
	} else {
		div.append(`在大海中央。`);
	}

	function newLine(...content) {
		const line = document.createElement("div");
		line.classList.add("indent");
		line.append(...content);
		div.append(line);
	}

	if (arcology.prosperity >= 60) {
		newLine("对于一个脆弱的生态建筑而言，它异常繁荣。");
	} else if (arcology.prosperity <= 40) {
		newLine("它经济不甚繁荣，且十分脆弱。");
	}

	if (arcology.citizens > 0) {
		newLine("公民与性奴隶的比例异常高，增加了对性服务的需求。");
	} else if (arcology.citizens < 0) {
		newLine("公民与性奴隶的比例异常低，减少了对性服务的需求。");
	}

	let innerDiv = document.createElement("div");
	innerDiv.classList.add("indent");
	div.append(innerDiv);

	innerDiv.append("Its society ");
	if (arcology.FSProgress >= 50) {
		innerDiv.append("has advanced towards");
	} else if (arcology.FSProgress >= 30) {
		innerDiv.append("已将资源投入到");
	} else {
		innerDiv.append("刚刚开始采纳");
	}
	innerDiv.append(" ");
	switch (arcology.fs) {
		case "FSSupremacist":
			innerDiv.append(App.UI.DOM.makeElement("span", `${arcology.race} ${arcology.race !== "mixed race" ? "race" : ""} 的至高地位。`, ["intro", "question"]));
			break;
		case "FSSubjugationist":
			innerDiv.append(App.UI.DOM.makeElement("span", `对 ${arcology.race} ${arcology.race !== "mixed race" ? "race" : ""} 的征服。`, ["intro", "question"]));
			break;
		case "FSGenderRadicalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Gender Radicalism,`, ["intro", "question"]), "一场支持对长着鸡巴的奴隶女孩进行女性化的运动。");
			break;
		case "FSGenderFundamentalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Gender Fundamentalism,`, ["intro", "question"]), " 对现代自由放任主义的一种反抗，力图强化性别角色。");
			break;
		case "FSPaternalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Paternalism,`, ["intro", "question"]), " 一种保护并改善奴隶的乐观奴隶制流派。");
			break;
		case "FSDegradationist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Degradationism,`, ["intro", "question"]), " 现代奴隶制的一个极端分支，将奴隶视为非人。");
			break;
		case "FSAssetExpansionist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Asset Expansionism,`, ["intro", "question"]), "对身体部位，尤其是乳房的扩张的过度关注");
			break;
		case "FSSlimnessEnthusiast":
			innerDiv.append(App.UI.DOM.makeElement("span", `Slimness Enthusiasm,`, ["intro", "question"]), "一场迷恋纤细女性体态的审美运动。");
			break;
		case "FSTransformationFetishist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Transformation Fetishism,`, ["intro", "question"]), " 专注于植入物和其他类型的手术改造。");
			break;
		case "FSBodyPurist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Body Purism,`, ["intro", "question"]), " 对偏好生物培育身体的极端手术恋物癖的一种反抗。");
			break;
		case "FSMaturityPreferentialist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Maturity Preferentialism,`, ["intro", "question"]), "基于熟女情结产生的对成熟奴隶的偏好。");
			break;
		case "FSYouthPreferentialist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Youth Preferentialism,`, ["intro", "question"]), " 该频道聚焦奴隶的青春与童贞。");
			break;
		case "FSPastoralist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Pastoralism,`, ["intro", "question"]), " 对人体产物，尤其是乳汁的嗜好。");
			break;
		case "FSPhysicalIdealist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Physical Idealism,`, ["intro", "question"]), "一场崇尚肌肉与身体素质的励志运动。");
			break;
		case "FSChattelReligionist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Chattel Religionism,`, ["intro", "question"]), "现代奴隶制背景下的一场宗教复兴。");
			break;
		case "FSRomanRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Roman Revivalism,`, ["intro", "question"]), " 旨在重现古罗马昔日的辉煌。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语言：拉丁语。"));
			break;
		case "FSNeoImperialist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Neo-Imperialism,`, ["intro", "question"]), " 采纳旧世界习俗，并在专制帝国的铁腕下加以改造。");
			break;
		case "FSAztecRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Aztec Revivalism,`, ["intro", "question"]), "它渴望达到阿兹特克帝国鼎盛时期的高度。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语言：纳瓦特尔语。"));
			break;
		case "FSEgyptianRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Egyptian Revivalism,`, ["intro", "question"]), " 一场重建古埃及纪念碑与辉煌的运动。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语：古埃及语。"));
			break;
		case "FSEdoRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Edo Revivalism,`, ["intro", "question"]), " 一场孤立主义运动，专注于旧日本的文化优越性。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语言：日语。"));
			break;
		case "FSArabianRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Arabian Revivalism,`, ["intro", "question"]), " 阿拉伯历史与近东近代神话的融合。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语言：阿拉伯语。"));
			break;
		case "FSChineseRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Chinese Revivalism,`, ["intro", "question"]), "使中央王国自以为的优越性现代化。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语言：汉语。"));
			break;
		case "FSAntebellumRevivalist":
			innerDiv.append(App.UI.DOM.makeElement("span", `Antebellum Revivalism,`, ["intro", "question"]), " 试图重现美国内战前南方的那种浪漫与骑士精神。");
			innerDiv.append(App.UI.DOM.makeElement("div", "它有一种既定的通用语言：英语。"));
			break;
		case "FSRepopulationFocus":
			innerDiv.append(App.UI.DOM.makeElement("span", `Repopulationism,`, ["intro", "question"]), " 相信人类存续的关键在于每个能生育的子宫里都怀上孩子。");
			break;
		case "FSRestart":
			innerDiv.append(App.UI.DOM.makeElement("span", `Eugenics,`, ["intro", "question"]), " 世界失败的信念是由于劣等者的过度繁殖造成的，因此，只有社会的精英才应该繁殖。");
			break;
		case "FSHedonisticDecadence":
			innerDiv.append(App.UI.DOM.makeElement("span", `Decadent Hedonism,`, ["intro", "question"]), " 一场体现人生乐趣、尤其是饮食与性方面乐趣的运动。");
			break;
		case "FSIntellectualDependency":
			innerDiv.append(App.UI.DOM.makeElement("span", `Intellectual Dependency,`, ["intro", "question"]), " 基于无脑女郎癖好的、对好色愚蠢奴隶的嗜好。");
			break;
		case "FSSlaveProfessionalism":
			innerDiv.append(App.UI.DOM.makeElement("span", `Slave Professionalism,`, ["intro", "question"]), " 一种旨在寻找聪明、技艺娴熟、优雅的奴隶并将其打磨至完美的奴役形式。");
			break;
		case "FSPetiteAdmiration":
			innerDiv.append(App.UI.DOM.makeElement("span", `Petite Admiration,`, ["intro", "question"]), "它偏好奴隶比主人矮上一头还多。");
			break;
		case "FSStatuesqueGlorification":
			innerDiv.append(App.UI.DOM.makeElement("span", `Statuesque Glorification,`, ["intro", "question"]), " 对身高的一种痴迷，无论是性方面还是其他方面。");
			break;
		default:
			innerDiv.append(App.UI.DOM.makeElement("span", `Multiculturalism,`, ["intro", "question"]), " 一场对完全自由的庆典，而那正是自由城最初的宗旨。");
	}

	div.append(
		innerDiv,
		App.UI.DOM.makeElement("div", arcology.building.render(), ["intro"]),
	);

	return div;
};

App.Intro.getLanguageForArcology = function(arcology) {
	const language = App.Data.FutureSociety.records[arcology.fs].language;
	if (language) {
		return language;
	} else {
		switch (arcology.terrain) {
			case "South America":
				return "Spanish";
			case "Brazil":
				return "Portuguese";
			case "the Middle East":
			case "Africa": /* shouldn't that be Portuguese, Spanish or something? */
				return "Arabic";
			case "Asia":
				return "Chinese";
			case "Central Europe":
				return "German";
			case "Eastern Europe":
				return "Russian";
			case "Western Europe":
				return "English";
			case "Southern Europe":
				return "Italian";
			case "Scandinavia":
				return "Norwegian";
			case "Japan":
				return "Japanese";
			case "oceanic":
			case "North America":
			case "Australia":
			default:
				return "English";
		}
	}
};

App.Intro.getNameForArcology = function(arcology) {
	switch (arcology.fs) {
		case "FSSupremacist":
			switch (arcology.race) {
				case "white":
					return App.Data.ArcologyNames.SupremacistWhite.random();
				case "asian":
					return App.Data.ArcologyNames.SupremacistAsian.random();
				case "latina":
					return App.Data.ArcologyNames.SupremacistLatina.random();
				case "middle eastern":
					return App.Data.ArcologyNames.SupremacistMiddleEastern.random();
				case "black":
					return App.Data.ArcologyNames.SupremacistBlack.random();
				case "indo-aryan":
					return App.Data.ArcologyNames.SupremacistIndoAryan.random();
				case "pacific islander":
					return App.Data.ArcologyNames.SupremacistPacificIslander.random();
				case "malay":
					return App.Data.ArcologyNames.SupremacistMalay.random();
				case "amerindian":
					return App.Data.ArcologyNames.SupremacistAmerindian.random();
				case "southern european":
					return App.Data.ArcologyNames.SupremacistSouthernEuropean.random();
				case "semitic":
					return App.Data.ArcologyNames.SupremacistSemitic.random();
				default:
					return App.Data.ArcologyNames.SupremacistMixedRace.random();
			}
		case "FSSubjugationist":
			switch (arcology.race) {
				case "white":
					return App.Data.ArcologyNames.SubjugationistWhite.random();
				case "asian":
					return App.Data.ArcologyNames.SubjugationistAsian.random();
				case "latina":
					return App.Data.ArcologyNames.SubjugationistLatina.random();
				case "middle eastern":
					return App.Data.ArcologyNames.SubjugationistMiddleEastern.random();
				case "black":
					return App.Data.ArcologyNames.SubjugationistBlack.random();
				case "indo-aryan":
					return App.Data.ArcologyNames.SubjugationistIndoAryan.random();
				case "pacific islander":
					return App.Data.ArcologyNames.SubjugationistPacificIslander.random();
				case "malay":
					return App.Data.ArcologyNames.SubjugationistMalay.random();
				case "amerindian":
					return App.Data.ArcologyNames.SubjugationistAmerindian.random();
				case "southern european":
					return App.Data.ArcologyNames.SubjugationistSouthernEuropean.random();
				case "semitic":
					return App.Data.ArcologyNames.SubjugationistSemitic.random();
				default:
					return App.Data.ArcologyNames.SubjugationistMixedRace.random();
			}
		case "FSGenderRadicalist":
			return App.Data.ArcologyNames.GenderRadicalist.random();
		case "FSGenderFundamentalist":
			return App.Data.ArcologyNames.GenderFundamentalist.random();
		case "FSPaternalist":
			return App.Data.ArcologyNames.Paternalist.random();
		case "FSDegradationist":
			return App.Data.ArcologyNames.Degradationist.random();
		case "FSAssetExpansionist":
			return App.Data.ArcologyNames.AssetExpansionist.random();
		case "FSSlimnessEnthusiast":
			return App.Data.ArcologyNames.SlimnessEnthusiast.random();
		case "FSTransformationFetishist":
			return App.Data.ArcologyNames.TransformationFetishist.random();
		case "FSBodyPurist":
			return App.Data.ArcologyNames.BodyPurist.random();
		case "FSMaturityPreferentialist":
			return App.Data.ArcologyNames.MaturityPreferentialist.random();
		case "FSYouthPreferentialist":
			if (V.pedoMode === 1 || V.minimumSlaveAge < 6) {
				return App.Data.ArcologyNames.YouthPreferentialistLow.random();
			} else if (V.minimumSlaveAge < 14) {
				return App.Data.ArcologyNames.YouthPreferentialist.concat(App.Data.ArcologyNames.YouthPreferentialistLow).random();
			} else {
				return App.Data.ArcologyNames.YouthPreferentialist.random();
			}
		case "FSPastoralist":
			return App.Data.ArcologyNames.Pastoralist.random();
		case "FSPhysicalIdealist":
			return App.Data.ArcologyNames.PhysicalIdealist.random();
		case "FSChattelReligionist":
			return App.Data.ArcologyNames.ChattelReligionist.random();
		case "FSRomanRevivalist":
			return App.Data.ArcologyNames.RomanRevivalist.random();
		case "FSNeoImperialist":
			return App.Data.ArcologyNames.NeoImperialist.random();
		case "FSAztecRevivalist":
			return App.Data.ArcologyNames.AztecRevivalist.random();
		case "FSEgyptianRevivalist":
			return App.Data.ArcologyNames.EgyptianRevivalist.random();
		case "FSEdoRevivalist":
			return App.Data.ArcologyNames.EdoRevivalist.random();
		case "FSArabianRevivalist":
			return App.Data.ArcologyNames.ArabianRevivalist.random();
		case "FSChineseRevivalist":
			return App.Data.ArcologyNames.ChineseRevivalist.random();
		case "FSAntebellumRevivalist":
			return App.Data.ArcologyNames.AntebellumRevivalist.random();
		case "FSRepopulationFocus":
			return App.Data.ArcologyNames.Repopulationist.random();
		case "FSRestart":
			return App.Data.ArcologyNames.Eugenics.random();
		case "FSHedonisticDecadence":
			return App.Data.ArcologyNames.HedonisticDecadence.random();
		case "FSIntellectualDependency":
			return App.Data.ArcologyNames.IntellectualDependency.random();
		case "FSSlaveProfessionalism":
			return App.Data.ArcologyNames.SlaveProfessionalism.random();
		case "FSPetiteAdmiration":
			return App.Data.ArcologyNames.PetiteAdmiration.random();
		case "FSStatuesqueGlorification":
			return App.Data.ArcologyNames.StatuesqueGlorification.random();
		default:
			return "Arcology X-4";
	}
};

/** @param {boolean} inIntro */
App.Intro.generateEstablishedArcologies = function(inIntro = false) {
	/* setup */
	const fsAllowed = {
		FSGenderRadicalist: () => V.seeDicks !== 0,
		FSGenderFundamentalist: () => V.seeDicks !== 100,
		FSDegradationist: () => V.seeExtreme !== 0
	};
	const allowedFS = App.Data.FutureSociety.playerFSNames.filter(fs => !(fs in fsAllowed) || fsAllowed[fs]());

	let targets = 4;
	if (V.PC.career === "arcology owner") {
		targets += 2;
	}

	/* generation */
	const div = document.createElement("div");
	for (let i = 0; i < targets; i++) {
		div.append(arcologyCard());
	}
	return div;

	function arcologyCard() {
		const arcology = generateArcology();
		const div = App.Intro.descriptionDivForArcology(arcology, acceptArcology, inIntro);

		if (!inIntro) {
			// for some reason we put the acquisition link at the bottom instead of the top when moving arcologies
			const sectionPrice = {
				"spire": 2_500_000,
				"penthouse": 10_000_000,
				"shops": 1_000_000,
				"fountain": 5_000_000,
				"apartments": 500_000,
				"markets": 250_000,
				"manufacturing": 100_000,
			};
			const rows = (/** @type {App.Arcology.Section} */ section) => section.rows
				.reduce((acc, cur) => acc + cur.length * sectionPrice[section.id], 0);
			const price = arcology.building.sections.reduce((acc, cur) => acc + rows(cur), 10_000_000) || 25_000_000; // base price of ¤10,000,000

			div.append(App.UI.DOM.makeElement("div", makePurchase(`Purchase ${arcology.name}`, price, "capEx", {
				handler: () => {
					acceptArcology();
					updatePlayerArcology();
					Engine.play("Main");
				},
				prereqs: [
					[
						V.rival.state < 2 || V.rival.state > 3 || App.Events.effectiveWeek() <= 72,
						`你的拱顶城际战争阻止了你离开 ${V.arcologies[0].name}.`
					],
					[
						App.Events.effectiveWeek() < 58 || V.daughtersVictory !== 1,
						`You cannot leave ${V.arcologies[0].name} 落后，而自由女儿会仍然是个威胁。`
					],
				],
			}), ['center']));
		}

		return div;

		function acceptArcology() {
			V.targetArcology = arcology;
			V.terrain = arcology.terrain;
			V.continent = arcology.continent;
			V.language = arcology.language;
			V.building = arcology.building;

			arcology.apply();
		}

		function updatePlayerArcology() {
			V.arcologies[0].name = arcology.name;
			V.arcologies[0].weeks = 1;

			V.weatherCladding = 0;
			V.rep = 0;
			if (V.secExpEnabled && V.SecExp.core) {
				V.SecExp.core.authority = 0;
			}

			updateFS();
		}

		function updateFS() {
			const {fs} = arcology;

			App.Data.FutureSociety.fsNames.forEach(f => {
				FutureSocieties.remove(f);
			});

			if (fs) {
				V.arcologies[0][fs] = arcology.FSProgress;
			}
		}
	}

	function generateArcology() {
		const arcology = {};
		arcology.fs = getFS();
		arcology.name = App.Intro.getNameForArcology(arcology);
		arcology.FSProgress = either(10, 30, 50);
		arcology.prosperity = either(40, 50, 60);
		arcology.citizens = random(-1, 1);
		arcology.terrain = App.Data.Arcology.Terrain.random();
		arcology.continent = App.Data.Arcology.Continents.random();
		arcology.language = App.Intro.getLanguageForArcology(arcology);

		const env = {terrain: arcology.terrain, established: true, fs: arcology.fs};
		const preset = App.Arcology.randomPreset(env).construct(env);
		arcology.building = preset.building;
		arcology.apply = preset.apply;

		return arcology;

		function getFS() {
			const type = allowedFS.pluck();
			if (type === "FSSupremacist" || type === "FSSubjugationist") {
				arcology.race = App.Data.Slave.Races.random();
			}
			return type;
		}
	}
};
