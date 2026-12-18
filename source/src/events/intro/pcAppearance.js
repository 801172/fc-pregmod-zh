// cSpell:ignore glowy

App.UI.Player = {};

App.UI.Player.appearance = function(options, summary = false) {
	let option;

	options.addOption("Your nationality is", "nationality", V.PC).showTextBox()
		.addValueList(App.Data.misc.baseNationalities)
		.addComment("为获得最佳效果，请将其首字母大写。").pulldown();

	options.addOption(`你目前的族裔是`, "race", V.PC).showTextBox()
		.addValueList(Array.from(App.Data.misc.filterRacesBase, (k => [k[1], k[0]])));

	if (V.cheatMode) {
		options.addOption("你原本的族裔是", "origRace", V.PC).showTextBox()
			.addValueList(Array.from(App.Data.misc.filterRacesBase, (k => [k[1], k[0]])));
	}

	options.addOption("You are genetically", "genes", V.PC)
		.addValue("XY").addValue("XX");

	if (V.PC.physicalAge >= 20) {
		options.addOption(`You are`, "height", V.PC.natural).showTextBox({unit: "cm"})
			.addRange(145, 150, "<", "Petite")
			.addRange(155, 160, "<", "Short")
			.addRange(165, 170, "<", "Average")
			.addRange(180, 185, "<", "Tall")
			.addRange(190, 185, ">=", "Very tall")
			.addComment(`平均身高为 ${heightToEitherUnit(Height.mean(V.PC))}`)
			.addGlobalCallback(() => V.PC.height = V.PC.natural.height);
	} else {
		options.addOption(`长大成熟后，你会是`, "height", V.PC.natural).showTextBox({unit: "cm"})
			.addRange(145, 150, "<", "Petite")
			.addRange(155, 160, "<", "Short")
			.addRange(165, 170, "<", "Average")
			.addRange(180, 185, "<", "Tall")
			.addRange(190, 185, ">=", "Very tall");
	}
	option = options.addCustomOption()
		.addButton(
			"Make average",
			() => resyncSlaveHeight(V.PC),
			""
		);
	if (V.PC.physicalAge < 20) {
		options.addOption(`但现在，你是`, "height", V.PC).showTextBox({unit: "cm"})
			.addRange(Height.forAge(145, V.PC), Height.forAge(150, V.PC), "<", "Petite for your age")
			.addRange(Height.forAge(155, V.PC), Height.forAge(160, V.PC), "<", "Short for your age")
			.addRange(Height.forAge(165, V.PC), Height.forAge(170, V.PC), "<", "同龄人平均水平")
			.addRange(Height.forAge(180, V.PC), Height.forAge(185, V.PC), "<", "Tall for your age")
			.addRange(Height.forAge(190, V.PC), Height.forAge(185, V.PC), ">=", "以你的年龄来说个子很高")
			.addComment(`${V.PC.physicalAge}岁者的平均身高是${heightToEitherUnit(Height.mean(V.PC))}`);
		option = options.addCustomOption()
			.addButton(
				"根据成年身高按年龄缩放",
				() => V.PC.height = Height.forAge(V.PC.natural.height, V.PC),
				""
			);
	}

	options.addOption("Your skin tone is", "skin", V.PC).showTextBox()
		.addValueList(makeAList(V.PC.race === "catgirl" ? App.Medicine.Modification.catgirlNaturalSkins : App.Medicine.Modification.naturalSkins));

	if (V.cheatMode) {
		options.addOption("你的基因肤色是", "origSkin", V.PC).showTextBox()
			.addValueList(makeAList(V.PC.race === "catgirl" ? App.Medicine.Modification.catgirlNaturalSkins : App.Medicine.Modification.naturalSkins));
	}

	if (V.cheatMode) {
		options.addOption("你原本的头发是", "origHColor", V.PC).showTextBox()
			.addValueList(makeAList(App.Medicine.Modification.Color.Primary.map(color => color.value)));
	} else {
		options.addOption("Your hair is", "hColor", V.PC).showTextBox()
			.addValueList(makeAList(App.Medicine.Modification.Color.Primary.map(color => color.value)));
	}

	options.addOption("你的基因瞳色是", "origColor", V.PC.eye).showTextBox()
		.addValueList(makeAList(App.Medicine.Modification.eyeColor.map(color => color.value)));

	options.addOption("你", "vision", V.PC.eye.right)
		.addValueList([
			["需要眼镜才能看清", 1, () => { V.PC.eye.right.vision = 1; V.PC.eye.left.vision = 1; }],
			["have normal vision", 2, () => { V.PC.eye.right.vision = 2; V.PC.eye.left.vision = 2; }]
		]);

	options.addOption("Your face is", "faceShape", V.PC)
		.addValueList([
			["Normal", "normal"],
			["Androgynous", "androgynous"],
			["Masculine", "masculine"],
			["Cute", "cute"],
			["Sensual", "sensual"],
			["Exotic", "exotic"]
		]);

	options.addOption("Your body", "markings", V.PC)
		.addValueList([["无瑕疵", "none"], ["Has light freckling", "freckles"], ["Has heavy freckling", "heavily freckled"]]);

	if (V.PC.geneticQuirks.albinism === 2 || V.PC.skin === "pure white" || V.PC.eye.origColor === "red" || V.PC.hColor === "white") {
		options.addOption("You are", "albinism", V.PC.geneticQuirks)
			.addValueList([
				["An albino", 2],
				["Not an albino", 0],
			])
			.addGlobalCallback((val) => induceAlbinism(V.PC, val))
			.addComment("一旦设定好，你就可以随意更改头发/眼睛/皮肤。你将以白化病患者的形象生成。");
	}

	options.addOption("你有", "lips", V.PC).addValue("Thin lips", 5)
		.addValueList([
			["Normal lips", 15],
			["Kissable lips", 25],
			["Plush lips", 45],
		]);

	options.addOption("You are", "weight", V.PC)
		.addValueList([
			["Thin", -20],
			["Healthy", 0],
			["Curvy", 20],
			["Chubby", 60],
		]);

	option = options.addOption("Your shoulders are", "shoulders", V.PC).addValue("Very narrow", -2);
	option.addValueList([
		["Narrow", -1],
		["Average", 0],
	]);
	if (V.PC.physicalAge > 13) {
		option.addValue("Broad", 1);
	}
	if (V.PC.physicalAge > 18) {
		option.addValue("Very broad", 2);
	}

	options.addOption(`Your armpits`, "underArmHStyle", V.PC)
		.addValueList([["Are naturally hairless", "hairless"], ["Can grow hair", "neat"]]);

	if (V.PC.boobs >= 200 || summary) {
		if (V.PC.title === 1 && V.PC.boobs <= 200) {
			option = options.addOption("Your chest is", "boobs", V.PC).addValue("Manly", 200, () => { V.PC.boobsImplant = 0; V.PC.boobsImplantType = "none"; });
		} else {
			option = options.addOption("Your breasts are", "boobs", V.PC).addValue("Non-existent", 200, () => { V.PC.boobsImplant = 0; V.PC.boobsImplantType = "none"; });
		}
		option.addValueList([
			["A-cups", 300],
			["B-cups", 400],
			["C-cups", 500],
		]);
		if (V.PC.physicalAge <= 13) {
			option.addValueList([
				["hefty D-cups", 650],
				["heavy DD-cups", 900],
			]);
		} else {
			option.addValueList([
				["D-cups", 650],
				["DD-cups", 900],
				["F-cups", 1100],
				["G-cups", 1300]
			]);
		}
		option.showTextBox({unit: "CCs"});
		option.addCallback(() => V.PC.natural.boobs = V.PC.boobs);
		if (V.PC.boobs >= 500) {
			options.addOption("Your breasts are", "boobsImplant", V.PC)
				.addValueList([
					["All natural", 0, () => { V.PC.boobsImplant = 0; V.PC.boobsImplantType = "none"; }],
					["Fake", V.PC.boobs / 2, () => V.PC.boobsImplantType = "normal"]
				]);
		}
		if (V.PC.boobsImplant > 0) {
			option = options.addOption("你有", "boobsImplantType", V.PC).addValue("Regular implants", "normal");
			if (V.PC.boobsImplant > 400) {
				option.addValue("string implants", "string");
			}
			if (V.PC.boobsImplant > 600) {
				option.addValue("Fillable implants", "fillable");
			}
		}
		if (V.PC.boobs >= 300) {
			option = options.addOption("Your nipples are", "nipples", V.PC).addValue("Tiny", "tiny");
			option.addValue("Cute", "cute");
			if (V.PC.boobs >= 500) {
				option.addValue("Puffy", "puffy");
				option.addValue("Partially inverted", "partially inverted");
			}
			if (V.PC.boobs >= 1000) {
				option.addValue("Inverted", "inverted");
				option.addValue("Huge", "huge");
			}
		}
		if (V.PC.genes === "XY" && V.PC.boobs <= 200) {
			option = options.addOption("如果你是个女人，毫无疑问你的乳房会是", "boobs", V.PC.natural);
		} else if (V.PC.physicalAge < 18) {
			option = options.addOption("当你成长结束时，你会感觉自己的乳房会", "boobs", V.PC.natural);
		} else {
			option = options.addOption("如果你能重新长大，你的乳房会是", "boobs", V.PC.natural);
		}
		option.addValueList([
			["non-existent", 200],
			["A-cups", 300],
			["B-cups", 400],
			["C-cups", 500],
			["D-cups", 650],
			["DD-cups", 900],
			["F-cups", 1100],
			["G-cups", 1300],
			["H-cups", 1500],
			["I-cups", 1700],
			["J-cups", 2000]
		]);
		option.showTextBox({unit: "CCs"});
		option.addComment(`你的基因乳房大小`);
	}

	option = options.addOption("Your hips are", "hips", V.PC).addValue("Very narrow", -2);
	option.addValueList([
		["Narrow", -1],
		["Average", 0],
	]);
	if (V.PC.physicalAge > 13) {
		option.addValue("Wide", 1);
	}
	if (V.PC.physicalAge > 18) {
		option.addValue("Very Wide", 2);
	}


	option = options.addOption("Your butt is", "butt", V.PC).addValue("Flat", 0, () => { V.PC.buttImplant = 0; V.PC.buttImplantType = "none"; });
	option.addValueList([
		["Small", 1],
		["Plump", 2],
		["Big", 3],
	]);
	if (V.PC.physicalAge > 13) {
		option.addValue("Huge", 4);
	}
	if (V.PC.physicalAge > 18) {
		option.addValueList([
			["Enormous", 5],
			["Gigantic", 6],
		]);
	}
	if (V.PC.butt >= 3) {
		options.addOption("Your ass is", "buttImplant", V.PC)
			.addValueList([
				["All natural", 0, () => V.PC.buttImplantType = "none"],
				["Fake", Math.round(V.PC.butt / 2), () => V.PC.buttImplantType = "normal"]
			]);
	}
	if (V.PC.buttImplant > 0) {
		option = options.addOption("你有", "buttImplantType", V.PC).addValue("Regular implants", "normal");
		if (V.PC.buttImplant > 1) {
			option.addValue("string implants", "string");
			option.addValue("Fillable implants", "fillable");
		}
	}

	if (V.PC.dick !== 0) {
		option = options.addOption("Your dick is", "dick", V.PC).addValue("Tiny", 1, () => V.PC.foreskin = 2);
		option.addValueList([
			["Small", 2, () => V.PC.foreskin = 3],
			["Average", 3, () => V.PC.foreskin = 3],
			["Big", 4, () => V.PC.foreskin = 4],
		]);
		if (V.PC.physicalAge > 13) {
			option.addValue("Huge", 5, () => V.PC.foreskin = 5);
		}
		if (V.PC.physicalAge > 18) {
			option.addValue("Gigantic", 6, () => V.PC.foreskin = 5);
		}
		options.addOption("You are", "foreskin", V.PC)
			.addValueList([
				["Cut", 0],
				["Uncut", V.PC.dick]
			])
			.showTextBox()
			.addComment("任何大于0的值都表示未割包皮。为舒适起见，保持等于或比阴茎尺寸大1。");
	}

	if (V.PC.balls !== 0) {
		option = options.addOption("Your balls are", "balls", V.PC).addValue("Small", 2, () => V.PC.scrotum = 2);
		option.addValueList([
			["Average", 3, () => V.PC.scrotum = 4],
			["Large", 4, () => V.PC.scrotum = 5],
		]);
		if (V.PC.physicalAge > 13) {
			option.addValue("Huge", 5, () => V.PC.scrotum = 5);
		}
		if (V.PC.physicalAge > 18) {
			option.addValue("Massive", 6, () => V.PC.scrotum = 6);
		}
		option.addComment("小球可能位于体内。");
		if (V.PC.balls <= 2) {
			options.addOption("Your balls are", "scrotum", V.PC)
				.addValueList([
					["Internal", 0],
					["External", V.PC.balls]
				])
				.showTextBox()
				.addComment("任何大于0的值都表示外置。为舒适起见，保持等于或比睾丸尺寸大1。");
		}
		if (V.PC.physicalAge < 14) {
			options.addOption("You are", "pubertyXY", V.PC)
				.addValueList([["尚未产生有活力的精子", 0], ["Producing potent sperm", 1]]);
		}
		if (V.PC.pubertyXY === 1) {
			options.addOption("你经历青春期时年纪是", "pubertyAgeXY", V.PC).showTextBox({unit: "years old."});
		}
	}

	if (V.PC.vagina !== -1) {
		if (V.PC.dick === 0 && V.PC.physicalAge > 13) {
			options.addOption("Your clit is", "clit", V.PC)
				.addValueList([["Normal", 0, () => V.PC.foreskin = 1],
					["Large", 1, () => V.PC.foreskin = 2],
					["Huge", 2, () => V.PC.foreskin = 3],
					["Enormous", 3, () => V.PC.foreskin = 4]
				]);
			options.addOption("Its hood is", "foreskin", V.PC)
				.addValueList([
					["因割礼而暴露", 0],
					["Covered by a hood", V.PC.clit + 1]
				])
				.showTextBox()
				.addComment("任何大于0的值都表示未割包皮。包皮过长会降低快感，而没有包皮或包皮过短则可能导致过度刺激。");
		}
		if (V.PC.physicalAge <= 18) {
			options.addOption("You are", "vagina", V.PC)
				.addValueList([["A virgin", 0], ["Not a virgin", 1]]);
			if (V.PC.physicalAge < 14 && V.PC.preg <= 0) {
				options.addOption("你有", "pubertyXX", V.PC)
					.addValueList([["尚未经历初潮", 0], ["经历了第一次月经", 1]]);
			}
		}
		if (V.PC.pubertyXX === 1) {
			options.addOption(`你${V.PC.pubertyXY === 1 ? "had your first period" : "went through puberty"}，那时你`, "pubertyAgeXX", V.PC).showTextBox({unit: "years old."});
		}
	}

	options.addOption(`你`, "pubicHStyle", V.PC)
		.addValueList([["Are naturally hairless", "hairless"], ["Can grow pubic hair", "neat"]]);

	options.addOption(`Your pubic hair ${V.PC.physicalAge >= Math.min(V.PC.pubertyAgeXX, V.PC.pubertyAgeXY) - 2 && !["bald", "hairless", "waxed"].includes(V.PC.pubicHStyle) ? "is" : "would be"}`, "pubicHColor", V.PC).showTextBox()
		.addValueList(makeAList(App.Medicine.Modification.Color.Primary.map(color => color.value)))
		.addValue("Match the drapes", V.PC.hColor);

	options.addOption("You are", "anus", V.PC)
		.addValueList([["An anal virgin", 0], ["Not an anal virgin", 1]]);

	if (V.PC.vagina > -1) {
		options.addOption("你更愿意被插入的部位是", "preferredHole", V.PC)
			.addValueList([["No preference", -1], ["Vagina", 1], ["Anus", 0]]);
	}

	function makeAList(iterable) {
		return Array.from(iterable, (k => [capFirstChar(k), k]));
	}
};

App.UI.Player.syncAgeBasedParameters = function() {
	V.PC.actualAge = Math.clamp(V.PC.actualAge, 10, 80);
	V.PC.physicalAge = V.PC.actualAge;
	V.PC.visualAge = V.PC.actualAge;
	V.PC.ovaryAge = V.PC.actualAge;
	V.PC.height = Height.forAge(V.PC.natural.height, V.PC);
	if (V.PC.genes === "XY") {
		if (V.PC.physicalAge <= 13) {
			V.PC.hips = -2;
			V.PC.shoulders = -1;
			V.PC.butt = 0;
			V.PC.boobs = 100;
			if (V.PC.vagina !== -1) {
				V.PC.vagina = 0;
				V.PC.vaginaLube = 0;
				if (V.PC.preg <= 0) {
					V.PC.pubertyXX = 0;
				}
			}
			V.PC.pregAdaptation = 10;
			if (V.PC.dick !== 0) {
				V.PC.dick = 2;
				V.PC.balls = 2;
				V.PC.scrotum = V.PC.balls + 1;
				V.PC.foreskin = V.PC.dick;
				V.PC.pubertyXY = 0;
			}
		} else if (V.PC.physicalAge <= 18) {
			V.PC.hips = -2;
			V.PC.shoulders = 0;
			V.PC.butt = 1;
			V.PC.boobs = 200;
			if (V.PC.vagina !== -1) {
				V.PC.vagina = 1;
				V.PC.vaginaLube = 0;
				V.PC.pubertyXX = 1;
			}
			V.PC.pregAdaptation = 15;
			if (V.PC.dick !== 0) {
				V.PC.dick = 3;
				V.PC.balls = 3;
				V.PC.scrotum = V.PC.balls;
				V.PC.foreskin = V.PC.dick;
				V.PC.pubertyXY = 1;
			}
		} else {
			V.PC.hips = -1;
			V.PC.shoulders = 1;
			V.PC.butt = 2;
			V.PC.boobs = 200;
			if (V.PC.vagina !== -1) {
				V.PC.vagina = 1;
				V.PC.vaginaLube = 1;
				V.PC.pubertyXX = 1;
			}
			V.PC.pregAdaptation = 20;
			if (V.PC.dick !== 0) {
				V.PC.dick = 4;
				V.PC.balls = 3;
				V.PC.scrotum = V.PC.balls + 1;
				V.PC.foreskin = V.PC.dick;
				V.PC.pubertyXY = 1;
			}
		}
	} else {
		if (V.PC.physicalAge <= 13) {
			V.PC.hips = -2;
			V.PC.shoulders = -2;
			V.PC.butt = 0;
			V.PC.boobs = 350;
			if (V.PC.vagina !== -1) {
				V.PC.vagina = 0;
				V.PC.vaginaLube = 0;
				if (V.PC.preg <= 0) {
					V.PC.pubertyXX = 0;
				}
			}
			V.PC.pregAdaptation = 30;
			if (V.PC.dick !== 0) {
				V.PC.dick = 2;
				V.PC.balls = 2;
				V.PC.scrotum = V.PC.balls + 1;
				V.PC.foreskin = V.PC.dick;
				V.PC.pubertyXY = 0;
			}
		} else if (V.PC.physicalAge <= 18) {
			V.PC.hips = 0;
			V.PC.shoulders = -1;
			V.PC.butt = 1;
			V.PC.boobs = 600;
			if (V.PC.vagina !== -1) {
				V.PC.vagina = 1;
				V.PC.vaginaLube = 1;
				V.PC.pubertyXX = 1;
			}
			V.PC.pregAdaptation = 50;
			if (V.PC.dick !== 0) {
				V.PC.dick = 3;
				V.PC.balls = 3;
				V.PC.scrotum = V.PC.balls;
				V.PC.foreskin = V.PC.dick;
				V.PC.pubertyXY = 1;
			}
		} else {
			V.PC.hips = 1;
			V.PC.shoulders = 0;
			V.PC.butt = 2;
			V.PC.boobs = 900;
			if (V.PC.vagina !== -1) {
				V.PC.vagina = 1;
				V.PC.vaginaLube = 1;
				V.PC.pubertyXX = 1;
			}
			V.PC.pregAdaptation = 50;
			if (V.PC.dick !== 0) {
				V.PC.dick = 4;
				V.PC.balls = 3;
				V.PC.scrotum = V.PC.balls + 1;
				V.PC.foreskin = V.PC.dick;
				V.PC.pubertyXY = 1;
			}
		}
		if (V.PC.dick === 0 && V.PC.vagina >= 0) {
			V.PC.foreskin = V.PC.clit + 1;
		}
		if (V.PC.boobs < 250) {
			V.PC.nipples = "tiny";
		} else if (V.PC.boobs < 1000) {
			V.PC.nipples = "cute";
		} else {
			V.PC.nipples = "puffy";
		}
	}
};

App.UI.Player.assignCareerByAge = function(selection) {
	let career;

	if (V.disableForcedCareers) {
		career = selection;
	} else {
		for (const data of App.Data.player.career.values()) {
			if (Object.values(data).includes(selection)) {
				if (V.PC.actualAge <= 13) {
					career = data.child;
				} else if (V.PC.actualAge <= 21) {
					career = data.apprentice;
				}
				career = career || data.master;
			}
		}
	}

	V.disableForcedCareers = null;

	return career;
};

/**
 * @param {InstanceType<App.UI.OptionsGroup>} options
 * @param {boolean} blackMarket if true then black market exclusive refreshments will be listed for selection
 */
App.UI.Player.refreshmentChoice = function(options, blackMarket = false) {
	let option = options.addOption("你偏好的饮品是", "refreshmentType", V.PC);
	for (const [key, value] of App.Data.player.refreshmentType) {
		option.addValue(value.name, key, () => { V.PC.refreshment = value.suggestions.values().next().value; } );
	}
	let comment = `${blackMarket && (V.PC.ovaries === 1 || V.PC.mpreg === 1) ? "" : "Flavor only; no mechanical effect. "}如果输入自定义茶点，请指定合适的用途。`;
	if (V.PC.refreshmentType === 0) {
		comment += ` “Smoked”必须能填入以下句子：“I smoked a ${V.PC.refreshment}”，才能让事件正常匹配。`;
	} else if (V.PC.refreshmentType === 5) {
		comment += `“Popped”必须能恰当地放进以下句子：“I shook the bottle of ${V.PC.refreshment}”，以使事件合理。`;
	} else if (V.PC.refreshmentType === 6) {
		comment += `“口服溶解”必须能恰当地套入下面这句话：“我把一片${V.PC.refreshment}放在舌下”，以便事件正确对应。`;
	}
	option.addComment(comment);

	option = options.addOption("Specifically", "refreshment", V.PC).showTextBox().pulldown();
	for (const refreshment of App.Data.player.refreshmentType.get(V.PC.refreshmentType).suggestions) {
		option.addValue(capFirstChar(refreshment), refreshment);
	}
	if (V.PC.refreshmentType === 1 && blackMarket && (V.PC.ovaries === 1 || V.PC.mpreg === 1)) {
		option.addValue("Fertility Syrup", "fertility syrup");
	} else if (V.PC.refreshmentType === 4 && blackMarket && (V.PC.ovaries === 1 || V.PC.mpreg === 1)) {
		option.addValue("Fertility Booster", "fertility booster");
	}
};

/**
 * @param {InstanceType<App.UI.OptionsGroup>} options
 */
App.UI.Player.names = function(options) {
	options.addCustomOption(`大家都叫你 <b>${PlayerName()}。</b>`);
	options.addOption("Your given name is", "slaveName", V.PC).showTextBox();

	if (V.cheatMode) {
		options.addOption("Birth Name", "birthName", V.PC).showTextBox();
	}

	if (V.PC.slaveSurname === 0) {
		options.addOption("And no surname", "slaveSurname", V.PC)
			.addValue("Add a surname", "Anon")
			.addComment("在游戏过程中，除非特殊情况，否则无法更改姓氏。");
	} else {
		options.addOption("And your surname is", "slaveSurname", V.PC).showTextBox()
			.addValue("Go by a single name", 0)
			.addComment("在游戏过程中，除非特殊情况，否则无法更改姓氏。");
		if (V.cheatMode) {
			options.addOption("Birth Surname", "birthSurname", V.PC).showTextBox();
		}
	}
};

App.UI.Player.design = function() {
	const el = new DocumentFragment();
	let options = new App.UI.OptionsGroup();
	let option;
	let r;
	let linkArray;
	const allowEdits = (V.freshPC === 1 || V.saveImported === 0 || V.cheatMode);

	// Title / age
	if (allowEdits) {
		options.addOption("You are a", "title", V.PC)
			.addValue("Masculine Master", 1, () => V.PC.genes = "XY").addValue("Feminine Mistress", 0, () => V.PC.genes = "XX");

		App.UI.Player.names(options);

		V.PC.physicalAge = V.PC.actualAge;
		V.PC.visualAge = V.PC.actualAge;
		V.PC.ovaryAge = V.PC.actualAge;
		if (V.cheatMode) {
			options.addOption("Actual Age", "actualAge", V.PC).showTextBox();
			options.addOption("Physical Age", "physicalAge", V.PC).showTextBox();
			options.addOption("Visual Age", "visualAge", V.PC).showTextBox();
			options.addOption("Ovary Age", "ovaryAge", V.PC).showTextBox();
			options.addOption("Age Implant", "ageImplant", V.PC).addValue("Age altering surgery", 1).on().addValue("No surgery", 0).off();
		} else {
			options.addOption("You are", "actualAge", V.PC).showTextBox()
				.addRange(25, 35, "<", "Surprisingly young").addRange(40, 50, "<", "Entering middle age")
				.addRange(55, 65, "<", "已步入中年").addRange(70, 65, ">=", "Old");

			options.addOption(`你的生日是在<strong>${V.PC.birthWeek}</strong>周前。`, "birthWeek", V.PC).showTextBox();
			option = options.addCustomOption("")
				.addButton(
					"调整身体以匹配年龄",
					() => App.UI.Player.syncAgeBasedParameters(),
					""
				);
		}
	} else {
		r = [];
		r.push(`You are a`);
		if (V.PC.title === 1) {
			r.push(`阳刚的<strong>主人</strong>`);
		} else {
			r.push(`女性化的 <strong>女主人</strong>`);
		}
		r.push(`而所有重要的人都称你为\t${PlayerName()}。`);

		r.push(`你${V.PC.actualAge}岁，这`);
		if (V.PC.actualAge >= 65) {
			r.push(`<strong>old</strong>.`);
		} else if (V.PC.actualAge >= 50) {
			r.push(`<strong>已步入中年</strong>。`);
		} else if (V.PC.actualAge >= 35) {
			r.push(`<strong>步入中年</strong>。`);
		} else if (V.PC.actualAge >= 22) {
			r.push(`<strong>出奇地年轻</strong>。`);
		} else if (V.PC.actualAge >= 14) {
			r.push(`<strong>异常年轻</strong>。`);
		} else {
			r.push(`<strong>只是个孩子</strong>。`);
		}
		App.Events.addNode(el, r, "p");
	}

	option = options.addOption("Player aging is", "playerAging")
		.addValue("Enabled", 2).on().addValue("庆祝生日，但不增长年龄。", 1).addValue("Disabled", 0).off();
	if (!V.cheatMode) {
		option.addComment("此选项在游戏过程中无法更改。");
	}

	if (V.PC.customTitle) {
		options.addOption("Custom title", "customTitle", V.PC).showTextBox()
			.addValue("Reset to default", "", () => {
				delete V.PC.customTitle;
				delete V.PC.customTitleLisp;
			});

		options.addOption("Lisped custom title", "customTitleLisp", V.PC).showTextBox()
			.addComment('如果使用自定义头衔，请选择 Master 或 Mistress 来设定头衔的性别。请务必将你的 "s" 替换为 "th"，这样你的口齿不清头衔才能正常显示口齿不清效果。');
	} else {
		options.addCustomOption("Custom title")
			.addButton("Set custom title", () => {
				V.PC.customTitle = "Master";
				V.PC.customTitleLisp = 'Mather';
			});
	}

	// Appearance
	if (allowEdits) {
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			State.temporary.vaginaPenis = 2;
		} else if (V.PC.vagina !== -1) {
			State.temporary.vaginaPenis = 1;
		} else {
			State.temporary.vaginaPenis = 0;
		}

		option = options.addOption("You have a", "vaginaPenis", State.temporary)
			.addValue("Penis", 0, () => {
				V.PC.preg = 0;
				V.PC.pregType = 0;
				V.PC.dick = 4;
				V.PC.balls = 3;
				V.PC.scrotum = 3;
				V.PC.prostate = 1;
				V.PC.vagina = -1;
				V.PC.ovaries = 0;
			}).addValue("Vagina", 1, () => {
				V.PC.dick = 0;
				V.PC.balls = 0;
				V.PC.scrotum = 0;
				V.PC.prostate = 0;
				V.PC.vagina = 1;
				V.PC.ovaries = 1;
			}).addValue("Penis and Vagina", 2, () => {
				V.PC.dick = 4;
				V.PC.balls = 3;
				V.PC.scrotum = 3;
				V.PC.prostate = 1;
				V.PC.vagina = 1;
				V.PC.ovaries = 1;
			});
		if (State.temporary.vaginaPenis === 0) {
			option.addComment("标准性爱场景；最容易维持名声。");
		} else if (State.temporary.vaginaPenis === 1) {
			option.addComment("性爱场景变体；最难维持声誉。");
		} else {
			option.addComment("性爱场景变化；更难维持声誉；一些独特的机遇，尤其是与乳房有关的。");
		}
		App.UI.Player.appearance(options, true);
	} else {
		r = [];

		r.push(`你是一名${heightToEitherUnit(V.PC.height)}高挑的${V.PC.nationality} ${V.PC.race}，有着`);
		if (V.PC.markings === "heavily freckled") {
			r.push(`heavily freckled`);
		} else if (V.PC.markings === "freckles") {
			r.push(`lightly freckled`);
		} else {
			r.push(`clear`);
		}
		r.push(`${V.PC.skin}的皮肤，${V.PC.hColor}的头发以及${App.Desc.eyesColor(V.PC)}。你有一个${V.PC.faceShape}`);
		if (V.PC.lips > 95) {
			r.push(`嘴唇过于丰厚，你已经无法正常合拢嘴。`);
		} else if (V.PC.lips > 70) {
			r.push(`嘴唇格外厚实的脸。`);
		} else if (V.PC.lips > 40) {
			r.push(`有着饱满嘴唇的脸。`);
		} else if (V.PC.lips > 20) {
			r.push(`有着丰满嘴唇的脸。`);
		} else {
			r.push(`脸上。`);
		}
		App.Events.addNode(el, r, "p");
	}

	// Refresh
	App.UI.Player.refreshmentChoice(options);

	// History
	if (allowEdits) {
		option = options.addOption("在你来到自由城之前，你曾是一名", "career", V.PC);
		// option.addValue("Test subject", "test subject");
		if (V.PC.career === "arcology owner") {
			option.addValue("Arcology owner", "arcology owner");
		} else {
			option.addValueList([
				["闲置富裕阶层的一员", "wealth"],
				["Business leader", "capitalist"],
				["Mercenary", "mercenary"],
				["Slaver", "slaver"],
				["Engineer", "engineer"],
				["Doctor", "medicine"],
				["Hacker", "BlackHat"],
				["Minor celebrity", "celebrity"],
				["Escort", "escort"],
				["Servant", "servant"],
				["Gang leader", "gang"]]
			);
			if (PCCareerTier() === "child") {
				option.addValueList([
					["带着一大笔钱的小子", "rich kid"],
					["Business kid", "business kid"],
					["Child soldier", "child soldier"],
					["Slave tender", "slave tender"],
					["Worksite helper", "worksite helper"],
					["Nurse", "nurse"],
					["Wannabe hacker", "script kiddy"],
					["Child star", "child star"],
					["Child prostitute", "child prostitute"],
					["Child servant", "child servant"],
					["Street urchin", "street urchin"]]
				);
			} else if (PCCareerTier() === "apprentice") {
				option.addValueList([
					["Trust funder", "trust fund"],
					["Entrepreneur", "entrepreneur"],
					["Mercenary recruit", "recruit"],
					["Slaver overseer", "slave overseer"],
					["Construction worker", "construction"],
					["Medical assistant", "medical assistant"],
					["Minor hacker", "hacker"],
					["Rising star", "rising star"],
					["Prostitute", "prostitute"],
					["Handmaiden", "handmaiden"],
					["Hoodlum", "hoodlum"]]
				);
			}
			option = options.addCustomOption("")
				.addButton(
					"根据年龄调整职业",
					() => V.PC.career = App.UI.Player.assignCareerByAge(V.PC.career),
					""
				);
			if (V.secExpEnabled > 0) {
				if (isPCCareerInCategory("capitalist")) {
					option.addComment(`<div><span class="yellowgreen">宣传中心的升级将更便宜。</span></div>`);
				} else if (isPCCareerInCategory("mercenary")) {
					option.addComment(`<div><span class="positive">更容易维持治安</span>，且<span class="yellowgreen">安保总部的升级会更便宜。</span></div>`);
				} else if (isPCCareerInCategory("slaver")) {
					option.addComment(`<div><span class="positive">更容易维持权威</span>，且<span class="yellowgreen">安保总部的升级会更便宜。</span></div>`);
				} else if (isPCCareerInCategory("engineer")) {
					option.addComment(`<div><span class="yellowgreen">设施的建设与升级将更便宜。</span></div>`);
				} else if (isPCCareerInCategory("medicine")) {
					option.addComment(`<div><span class="yellowgreen">药物升级将更便宜。</span></div>`);
				} else if (isPCCareerInCategory("celebrity")) {
					option.addComment(`<div><span class="yellowgreen">宣传中心的升级将更便宜。</span></div>`);
				} else if (isPCCareerInCategory("escort")) {
					option.addComment(`<div><span class="red">更难维持权威。</span></div>`);
				} else if (isPCCareerInCategory("servant")) {
					option.addComment(`<div><span class="red">更难维持权威。</span></div>`);
				} else if (isPCCareerInCategory("gang")) {
					option.addComment(`<div><span class="positive">更容易维持权威</span>，且<span class="yellowgreen">安保总部的升级会更便宜。</span></div>`);
				} else if (isPCCareerInCategory("BlackHat")) {
					option.addComment(`<div><span class="red">更难维持权威。</span></div>`);
				} else {
					option.addComment(`<div><span class="red">更难维持权威，</span>但<span class="yellowgreen">宣传中心的升级会更便宜。</span></div>`);
				}
			}
		}

		options.addOption("有传言说你获得弧城是通过", "rumor", V.PC)
			.addValueList([
				["Wealth", "wealth"],
				["Hard work", "diligence"],
				["Force", "force"],
				["Social engineering", "social engineering"],
				["Blind luck", "luck"]
			]);

		el.append(options.render());
	} else {
		r = [];
		switch (V.PC.career) {
			case "wealth":
			case "trust fund":
			case "rich kid":
				r.push(`在成为生态建筑所有者之前，你是闲适富裕阶层的一员。`);
				break;
			case "capitalist":
				r.push(`在成为生态建筑所有者之前，你曾是商业领袖。`);
				break;
			case "entrepreneur":
			case "business kid":
				r.push(`在成为生态建筑所有者之前，你曾是个精明的企业家。`);
				break;
			case "mercenary":
			case "recruit":
				r.push(`成为生态建筑所有者之前，你曾是雇佣兵。`);
				break;
			case "child soldier":
				r.push(`在成为生态建筑所有者之前，你是一名可随意牺牲的征召兵。`);
				break;
			case "slaver":
			case "slave overseer":
				r.push(`成为生态建筑所有者之前，你曾是奴隶贩子。`);
				break;
			case "slave tender":
				r.push(`在成为生态建筑所有者之前，你是一名奴隶贩子，负责看管新捕获的奴隶。`);
				break;
			case "engineer":
				r.push(`成为生态建筑所有者之前，你曾是工程师。`);
				break;
			case "construction":
			case "worksite helper":
				r.push(`在成为生态建筑所有者之前，你建造过建筑。`);
				break;
			case "medicine":
				r.push(`成为生态建筑所有者之前，你曾是外科医生。`);
				break;
			case "medical assistant":
				r.push(`成为生态建筑所有者之前，你曾协助手术。`);
				break;
			case "nurse":
				r.push(`成为生态建筑所有者之前，你曾是护士。`);
				break;
			case "celebrity":
				r.push(`在成为生态建筑所有者之前，你是一名小有名气的名人。`);
				break;
			case "rising star":
				r.push(`在成为生态建筑所有者之前，你是一颗冉冉升起的新星。`);
				break;
			case "child star":
				r.push(`在成为生态建筑所有者之前，你曾是童星。`);
				break;
			case "BlackHat":
			case "hacker":
			case "script kiddy":
				r.push(`在成为生态建筑所有者之前，你专精于入侵数据库和戏弄网络安全。`);
				break;
			case "arcology owner":
				r.push(`成为生态建筑的所有者如今定义了你的人生。`);
				break;
			case "escort":
			case "prostitute":
				r.push(`在成为生态建筑所有者之前，你懂得如何靠自己的容貌和身体生存。`);
				break;
			case "child prostitute":
				r.push(`在成为生态建筑所有者之前，你别无选择，只能出卖身体以求生存。`);
				break;
			case "servant":
			case "handmaiden":
			case "child servant":
				r.push(`在成为生态建筑所有者之前，你曾侍奉过一位富裕的`);
				if (V.PC.counter.birthMaster >= 8) {
					r.push(`作为其繁殖者的主人。`);
				} else if (V.PC.counter.birthMaster >= 2) {
					r.push(`主人并为他生了几个孩子。`);
				} else if (V.PC.counter.birthMaster >= 1) {
					r.push(`主人并为他生了一个孩子。`);
				} else {
					r.push(`master.`);
				}
				break;
			case "gang":
				r.push(`在成为生态建筑所有者之前，你是一个冷酷帮派的头目。`);
				break;
			case "hoodlum":
				r.push(`在成为生态建筑所有者之前，你是帮派里的捣蛋鬼。`);
				break;
			case "street urchin":
				r.push(`在成为生态建筑所有者之前，你曾在街头过着艰难的生活。`);
				break;
		}

		r.push(`生态建筑群里传言说你是通过以下方式获得的`);
		switch (V.PC.rumor) {
			case "wealth":
				r.push(`一笔相当荒谬的钱。`);
				break;
			case "diligence":
				r.push(`sheer effort.`);
				break;
			case "force":
				r.push(`brutal force.`);
				break;
			case "social engineering":
				r.push(`clever social manipulation.`);
				break;
			case "luck":
				r.push(`blind luck.`);
				break;
		}
		App.Events.addNode(el, r, "p");
	}

	// Sexuality
	App.UI.DOM.appendNewElement("h2", el, "Sexuality");

	if (allowEdits) {
		options = new App.UI.OptionsGroup();

		// obsolete?
		if (V.cheatMode) {
			options.addOption("Vagina", "vagina", V.PC).showTextBox();
			options.addOption("New vagina", "newVag", V.PC).showTextBox();
			options.addOption("Dick", "dick", V.PC).showTextBox();
			options.addOption("Balls", "balls", V.PC).addValueList([
				["Normal", 3],
				["Big", 5],
				["Huge", 9],
				["Monstrous", 30]
			])
				.showTextBox();
			options.addOption("Balls implant", "ballsImplant", V.PC).showTextBox();
		}

		if (V.PC.vagina !== -1 && V.PC.pubertyXX === 1) {
			option = options.addOption("You are", "preg", V.PC)
				.addValue("Not Pregnant", 0, () => { V.PC.pregType = 0; V.PC.labor = 0; })
				.addRange(16, 37, "<=", "Pregnant").addCallback(() => { V.PC.pregType = 1; V.PC.labor = 0; })
				.addRange(40, 42, "<=", "Ready to drop").addCallback(() => { V.PC.pregType = 1; V.PC.labor = 0; })
				.addRange(43, 42, ">", "即将产下八胞胎").addCallback(() => { V.PC.pregType = 8; V.PC.labor = 1; });
			const r =[];
			options.addOption("You are", "contraceptives", V.PC)
				.addValue("Taking contraceptives", 1, () => { V.PC.pregType = 0; V.PC.labor = 0; V.PC.preg = 0; })
				.addValue("Not taking contraceptives", 0);

			if (V.cheatMode) {
				option.showTextBox();
				r.push(`怀孕进度（pregMood 在 24+ 周时生效）—— -2：不孕，0：未怀孕，1 - 42：怀孕中，43+：分娩中。`);
			}
			if (V.PC.contraceptives === 1) {
				r.push("你不会怀孕，但生活开支会略有增加。");
			}

			if (V.PC.counter.birthsTotal > 0) {
				r.push(`你已经生下了<strong>${V.PC.counter.birthsTotal}</strong>个婴儿。`);
			}
			if (r.length >0) {
				option.addComment(r.join(" "));
			}

			option = options.addOption("Hormone effects", "pregMood", V.PC)
				.addValueList([
					["None", 0],
					["Caring and motherly", 1],
					["Aggressive and domineering", 2]
				]);
			if (V.PC.pregMood === 1) {
				option.addComment("性爱场景改动；奴隶会更信任你，但可能会试图利用你的仁慈。");
			} else if (V.PC.pregMood === 2) {
				option.addComment("性场景改动；奴隶会更害怕你，但也会对你更加顺从。");
			}

			if (V.cheatMode) {
				options.addOption("Fetus Count", "pregType", V.PC).showTextBox().addComment(`你要生几个（1-8）`);
				options.addOption("Pregnancy Source", "pregSource", V.PC)
					.addValueList([
						["Unknown", SID.GENERIC],
						["Self-impregnation", SID.PC],
						["Citizen", SID.CITIZEN],
						["Former Master", SID.FORMERMASTER],
						["Male arc owner", SID.ARCOWNER],
						["Client", SID.CLIENT],
						["Societal Elite", SID.ELITE],
						["Designer baby", SID.LAB],
						["Futanari Sister", SID.FUTA],
						["Rapist", SID.RAPIST],
					])
					.showTextBox()
					.pulldown();
			}
		}

		el.append(options.render());
	} else {
		r = [];

		if (V.PC.boobs >= 300) {
			r.push(`You have a`);
			if (V.PC.title > 0) {
				r.push(`masculine`);
			} else {
				r.push(`feminine`);
			}
			r.push(`body with`);
			if (V.PC.shoulders > 1) {
				r.push(`very broad shoulders`);
			} else if (V.PC.shoulders > 0) {
				r.push(`broad shoulders`);
			} else if (V.PC.shoulders < -1) {
				r.push(`very narrow shoulders`);
			} else if (V.PC.shoulders < 0) {
				r.push(`narrow shoulders`);
			}
			if (V.PC.shoulders !== 0) {
				r.push(`and`);
			}
			let breastShapeDesc = "";
			if (V.PC.boobShape === "saggy") {
				breastShapeDesc = ` that sag a bit`;
			} else if (V.PC.boobShape === "spherical") {
				breastShapeDesc = ` 现在可能植入物有点太多了。`;
			}
			if (V.PC.boobs >= 1400) {
				r.push(`巨大${(V.PC.boobsImplant !== 0) ? `, fake` : ``} cow tits${breastShapeDesc}.`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`huge`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts${breastShapeDesc}.`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`big`);
				if (V.PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts${breastShapeDesc}.`);
			} else if (V.PC.boobs >= 800) {
				r.push(`noticeable breasts${breastShapeDesc}.`);
			} else if (V.PC.boobs >= 650) {
				r.push(`unremarkable breasts${breastShapeDesc}.`);
			} else if (V.PC.boobs >= 500) {
				r.push(`average breasts${breastShapeDesc}.`);
			} else {
				r.push(`small breasts${breastShapeDesc}.`);
			}
		} else {
			if (V.PC.title > 0) {
				r.push(`你有一副结实的胸膛。`);
			} else {
				r.push(`你平得像块木板。`);
			}
		}
		r.push(`在后院，你有`);
		if (V.PC.butt > 10) {
			r.push(`一处比例失调的肉体肿胀`);
		} else if (V.PC.butt > 7) {
			r.push(`大得离谱的屁股`);
		} else if (V.PC.butt > 6) {
			r.push(`a ridiculous ass`);
		} else if (V.PC.butt > 5) {
			r.push(`a gigantic ass`);
		} else if (V.PC.butt > 4) {
			r.push(`an enormous ass`);
		} else if (V.PC.butt > 3) {
			r.push(`a huge ass`);
		} else if (V.PC.butt > 2) {
			r.push(`a big butt`);
		} else if (V.PC.butt > 1) {
			r.push(`a shapely rear`);
		} else if (V.PC.butt > 0) {
			r.push(`a trim rear`);
		} else {
			r.push(`a flat ass`);
		}
		r.push(`连接着一对`);
		if (V.PC.hips > 2) {
			r.push(`inhumanly wide hips.`);
		} else if (V.PC.hips > 1) {
			r.push(`very wide hips.`);
		} else if (V.PC.hips > 0) {
			r.push(`wide hips.`);
		} else if (V.PC.hips > -1) {
			r.push(`average hips.`);
		} else if (V.PC.hips > -2) {
			r.push(`narrow hips.`);
		} else {
			r.push(`very narrow hips.`);
		}

		r.push(`在你的双腿之间，你有`);
		if (V.PC.dick !== 0) {
			if (V.PC.dick === 1) {
				r.push(`a tiny, humiliating`);
			} else if (V.PC.dick === 2) {
				r.push(`a small`);
			} else if (V.PC.dick === 3) {
				r.push(`an average`);
			} else if (V.PC.dick === 4) {
				r.push(`a big`);
			} else if (V.PC.dick === 5) {
				r.push(`a huge`);
			} else if (V.PC.dick === 6) {
				r.push(`a pussy wrecking`);
			} else if (V.PC.dick === 7) {
				r.push(`a massive, unusable`);
			} else if (V.PC.dick === 8) {
				r.push(`一只气派却无法使用的`);
			} else if (V.PC.dick === 9) {
				r.push(`a monster of a`);
			} else if (V.PC.dick === 10) {
				r.push(`an inhuman`);
			} else {
				r.push(`一块无法使用的敏感肉片，你称之为`);
			}
			r.push(`dick`);
			if (V.PC.balls !== 0) {
				r.push(r.pop() + ",");
			}
			if (V.PC.balls === 1) {
				if (V.PC.scrotum === 0) {
					r.push(`一对小小的内置球`);
				} else {
					r.push(`vestigial testicles`);
				}
			} else if (V.PC.balls === 2) {
				if (V.PC.scrotum === 0) {
					r.push(`一对内置球`);
				} else {
					r.push(`一对小睾丸`);
				}
			} else if (V.PC.balls === 3) {
				r.push(`一对大小普通的睾丸`);
			} else if (V.PC.balls === 4) {
				r.push(`一对下垂的大睾丸`);
			} else if (V.PC.balls === 5) {
				r.push(`一对下垂的沉重睾丸`);
			} else if (V.PC.balls === 6) {
				r.push(`一对沉重巨大的睾丸`);
			} else if (V.PC.balls === 7) {
				r.push(`一对沉重巨大的睾丸`);
			} else if (V.PC.balls === 8) {
				r.push(`一对沉重庞大的睾丸`);
			} else if (V.PC.balls === 9) {
				r.push(`一对巨大的睾丸`);
			} else {
				r.push(`一对非人的睾丸`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`and`);
			} else {
				r.push(r.pop() + ".");
			}
		}
		if (V.PC.vagina !== -1) {
			if (V.PC.vagina === 0) {
				r.push(`an unsullied`);
			} else if (V.PC.vagina === 1 || V.PC.newVag === 1) {
				// nothing
			} else if (V.PC.vagina === 2) {
				r.push(`an experienced`);
			} else if (V.PC.vagina === 3) {
				r.push(`a loose`);
			} else if (V.PC.vagina === 4) {
				r.push(`一个见多识广的`);
			} else {
				r.push(`a ruined`);
			}
			r.push(`vagina.`);
		}
		if (V.PC.vagina !== -1 && V.PC.mpreg !== 0) {
			r.push(`You are`);
			if (V.PC.pregWeek < 0) {
				r.push(`目前正在从上次怀孕中恢复。`);
			} else if (V.PC.preg === -2) {
				r.push(`无法生育，不能怀孕。`);
			} else if (V.PC.contraceptives === 1) {
				r.push(`服用避孕药以避免意外怀孕。`);
			} else if (V.PC.preg === 0) {
				if (V.PC.pubertyXX === 0) {
					r.push(`not yet fertile.`);
				} else {
					r.push(`有生育能力，能够怀孕。`);
				}
			} else if (V.PC.preg > 37) {
				r.push(`怀孕极重，可能很快就要生产。`);
			} else if (V.PC.preg > 0) {
				r.push(`currently pregnant.`);
			}

			linkArray = [];
			if (V.PC.preg > 20 || V.PC.counter.birthsTotal > 0) {
				if (V.PC.pregMood === 1) {
					r.push(`你怀孕时往往体贴又富有母性。`);
					linkArray.push(noChange(), aggressive());
				} else if (V.PC.pregMood === 0) {
					r.push(`怀孕并不会真正影响您的心情。`);
					linkArray.push(motherly(), aggressive());
				} else {
					r.push(`怀孕时，你往往非常苛刻且暴躁。`);
					linkArray.push(noChange(), motherly());
				}
			} else {
				if (V.PC.pregMood === 1) {
					r.push(`你在荷尔蒙旺盛时往往体贴又富有母性。`);
					linkArray.push(noChange(), aggressive());
				} else if (V.PC.pregMood === 0) {
					r.push(`你的情绪不与你的荷尔蒙挂钩。`);
					linkArray.push(motherly(), aggressive());
				} else {
					r.push(`受激素影响时，你往往非常苛刻且暴躁。`);
					linkArray.push(noChange(), motherly());
				}
			}

			r.push(App.UI.DOM.generateLinksStrip(linkArray));
			if (V.PC.counter.birthsTotal > 0) {
				r.push(`你已生下 ${V.PC.counter.birthsTotal} 个婴儿。`);
			}
		}

		App.Events.addNode(el, r, "p");
	}


	if (V.cheatMode) {
		// Skills
		App.UI.DOM.appendNewElement("h2", el, "Skills");
		options = new App.UI.OptionsGroup();
		options.addOption(`Trading: ${tradingDescription()}`, "trading", V.PC.skill).addValueList([
			["Economics master", 100],
			["Economics expert", 90],
			["Skilled in economics", 70],
			["Amateur economist", 50],
			["Economics beginner", 30],
			["Basic trader", 0],
			["Haggler", -10],
			["Shopper", -30],
			["Weak saver", -50],
			["Money sieve", -70],
			["What's a trading?", -90],
		]).showTextBox();

		options.addOption(`Warfare: ${warfareDescription()}`, "warfare", V.PC.skill).addValueList([
			["Warfare master", 100],
			["Warfare expert", 90],
			["Skilled in warfare", 70],
			["Amateur combatant", 50],
			["Combat beginner", 30],
			["Basic fighter", 0],
			["Gun haver", -10],
			["Knife holder", -30],
			["Throat puncher", -50],
			["Groin kicker?", -70],
			["最可能被强奸", -90]
		]).showTextBox();

		options.addOption(`Slaving: ${slavingDescription()}`, "slaving", V.PC.skill).addValueList([
			["Master slaver", 100],
			["Expert slaver", 90],
			["Skilled in slaving", 70],
			["Amateur slaver", 50],
			["Slaving beginner", 30],
			["Basic slaver", 0],
			["不能把我变成奴隶", -10],
			["Can read contracts", -30],
			["Careful now", -50],
			["别相信那家伙", -70],
			["Potential slave", -90]
		]).showTextBox();

		options.addOption(`Engineering: ${engineeringDescription()}`, "engineering", V.PC.skill).addValueList([
			["Master engineer", 100],
			["Expert engineer", 90],
			["Skilled in engineering", 70],
			["Amateur engineer", 50],
			["Engineering beginner", 30],
			["Basic engineer", 0],
			["Gingerbread house", -10],
			// cSpell:disable-next-line
			["Knot tyer", -30],
			["You can use glue", -50],
			["You aren't handy", -70],
			["我的气垫船里全是鳗鱼", -90]
		]).showTextBox();

		options.addOption(`Medicine: ${medicineDescription()}`, "medicine", V.PC.skill).addValueList([
			["Master surgeon", 100],
			["Expert surgeon", 90],
			["Skilled in medicine", 70],
			["Amateur surgeon", 50],
			["Medical beginner", 30],
			["Basic medic", 0],
			["Can treat wounds", -10],
			["First-aid kit user", -30],
			["Band-aid applier", -50],
			["MEDIC!", -70],
			["再给我一杯啤酒", -90]
		]).showTextBox();

		options.addOption(`Hacking: ${hackingDescription()}`, "hacking", V.PC.skill).addValueList([
			["Master hacker", 100],
			["Expert hacker", 90],
			["Skilled hacker", 70],
			["Amateur hacker", 50],
			["Hacking beginner", 30],
			["Basic hacker", 0],
			["Mouse clicker", -10],
			["You can press Enter", -30],
			[`“any”键在哪儿？`, -50],
			["主屏幕开启？", -70],
			["哇，好酷的发光小玩意儿！", -90]
		]).showTextBox();

		el.append(options.render());

		// Potential
		App.UI.DOM.appendNewElement("h2", el, "Misc");
		options = new App.UI.OptionsGroup();
		options.addOption(`Cum Tap`, "cumTap", V.PC.skill).showTextBox();
		options.addOption(`Stored Cum`, "storedCum", V.PC.counter).showTextBox();
		options.addOption(`Forced Fertility Drugs`, "forcedFertDrugs", V.PC).showTextBox();
		el.append(options.render());
	}

	return el;

	function noChange() {
		return App.UI.DOM.link(
			"Change to no change",
			() => { V.PC.pregMood = 0; },
			[],
			"Intro Summary"
		);
	}

	function motherly() {
		return App.UI.DOM.link(
			"Change to motherly",
			() => { V.PC.pregMood = 1; },
			[],
			"Intro Summary"
		);
	}

	function aggressive() {
		return App.UI.DOM.link(
			"Change to aggressive",
			() => { V.PC.pregMood = 2; },
			[],
			"Intro Summary"
		);
	}

	function tradingDescription() {
		if (V.PC.skill.trading >= 100) {
			return `你是经济和贸易方面的大师。`;
		} else if (V.PC.skill.trading >= 80) {
			return `你是经济和贸易方面的专家。`;
		} else if (V.PC.skill.trading >= 60) {
			return `你擅长经济和贸易。`;
		} else if (V.PC.skill.trading >= 40) {
			return `你懂一些经济学和贸易方面的知识。`;
		} else if (V.PC.skill.trading >= 20) {
			return `你是经济学初学者。`;
		} else if (V.PC.skill.trading >= 0) {
			return `你只懂交易的基础知识。`;
		} else if (V.PC.skill.trading >= -20) {
			return `你知道怎么稍微讨价还价。`;
		} else if (V.PC.skill.trading >= -40) {
			return `你懂得如何货比三家。`;
		} else if (V.PC.skill.trading >= -60) {
			return `你知道不要按标价付钱。`;
		} else if (V.PC.skill.trading >= -80) {
			return 	`人们总是给你打折，但你从来存不下钱。`;
		} else {
			return `他们说这是熊市，那熊在哪儿呢？`;
		}
	}

	function warfareDescription() {
		if (V.PC.skill.warfare >= 100) {
			return `你是战争大师。`;
		} else if (V.PC.skill.warfare >= 80) {
			return `你是战术和战略方面的专家。`;
		} else if (V.PC.skill.warfare >= 60) {
			return `你精通战斗。`;
		} else if (V.PC.skill.warfare >= 40) {
			return `你对战斗略知一二。`;
		} else if (V.PC.skill.warfare >= 20) {
			return `你在战术和战略方面是个初学者。`;
		} else if (V.PC.skill.warfare >= 0) {
			return `你只懂战斗的基础知识。`;
		} else if (V.PC.skill.warfare >= -20) {
			return `你知道怎么拿枪。`;
		} else if (V.PC.skill.warfare >= -40) {
			return `你知道如何用刀刺击。`;
		} else if (V.PC.skill.warfare >= -60) {
			return `Go for the throat?`;
		} else if (V.PC.skill.warfare >= -80) {
			return `就踢他们的蛋蛋，对吧？`;
		} else {
			return `像你这样的人通常是在战争中第一个被强奸的人。`;
		}
	}

	function slavingDescription() {
		if (V.PC.skill.slaving >= 100) {
			return `你是一名奴役大师。`;
		} else if (V.PC.skill.slaving >= 80) {
			return `你是奴役专家。`;
		} else if (V.PC.skill.slaving >= 60) {
			return `你精通奴役。`;
		} else if (V.PC.skill.slaving >= 40) {
			return `你知道一些获取奴隶的方法。`;
		} else if (V.PC.skill.slaving >= 20) {
			return `你是奴役初学者。`;
		} else if (V.PC.skill.slaving >= 0) {
			return `你只懂奴役他人的基础知识。`;
		} else if (V.PC.skill.slaving >= -20) {
			return `你知道如何避免成为奴隶。`;
		} else if (V.PC.skill.slaving >= -40) {
			return `你知道签合同前要先阅读。`;
		} else if (V.PC.skill.slaving >= -60) {
			return `你知道要小心。`;
		} else if (V.PC.skill.slaving >= -80) {
			return `你知道不该轻信任何人。`;
		} else {
			return `奴役你会很容易。`;
		}
	}

	function engineeringDescription() {
		if (V.PC.skill.engineering >= 100) {
			return `你是一名工程大师。`;
		} else if (V.PC.skill.engineering >= 80) {
			return `你是工程学专家。`;
		} else if (V.PC.skill.engineering >= 60) {
			return `你精通工程。`;
		} else if (V.PC.skill.engineering >= 40) {
			return `你对工程学略知一二。`;
		} else if (V.PC.skill.engineering >= 20) {
			return `你是工程学初学者。`;
		} else if (V.PC.skill.engineering >= 0) {
			return `你只懂工程学的基础知识。`;
		} else if (V.PC.skill.engineering >= -20) {
			return `你能建造不会倒塌的姜饼屋。`;
		} else if (V.PC.skill.engineering >= -40) {
			return `你可以打个紧结，这算吗？`;
		} else if (V.PC.skill.engineering >= -60) {
			return `胶水是你的好朋友；多用点。`;
		} else if (V.PC.skill.engineering >= -80) {
			return `你知道最好连尝试建造什么东西都别做。`;
		} else {
			return `你会做饭；那也算是在造东西对吧？`;
		}
	}

	function medicineDescription() {
		if (V.PC.skill.medicine >= 100) {
			return `你是一名外科大师。`;
		} else if (V.PC.skill.medicine >= 80) {
			return `你是医学和外科手术方面的专家。`;
		} else if (V.PC.skill.medicine >= 60) {
			return `你精通外科。`;
		} else if (V.PC.skill.medicine >= 40) {
			return `你对医学略知一二。`;
		} else if (V.PC.skill.medicine >= 20) {
			return `你是医学初学者。`;
		} else if (V.PC.skill.medicine >= 0) {
			return `你懂处理伤口的基础知识。`;
		} else if (V.PC.skill.medicine >= -20) {
			return `你可以防止伤口感染。`;
		} else if (V.PC.skill.medicine >= -40) {
			return `纱布是你的朋友。继续包扎就行。`;
		} else if (V.PC.skill.medicine >= -60) {
			return `你知道如何贴创可贴。`;
		} else if (V.PC.skill.medicine >= -80) {
			return `万灵药真是奇妙。可为什么商店里不卖呢？`;
		} else {
			return `酒精能止痛，对吧？`;
		}
	}

	function hackingDescription() {
		if (V.PC.skill.hacking >= 100) {
			return `你是黑客技术大师。`;
		} else if (V.PC.skill.hacking >= 80) {
			return `你是黑客高手。`;
		} else if (V.PC.skill.hacking >= 60) {
			return `你精通黑客技术。`;
		} else if (V.PC.skill.hacking >= 40) {
			return `你对黑客技术略知一二。`;
		} else if (V.PC.skill.hacking >= 20) {
			return `你是黑客技术初学者。`;
		} else if (V.PC.skill.hacking >= 0) {
			return `你只懂黑客技术的基础知识。`;
		} else if (V.PC.skill.hacking >= -20) {
			return `你知道怎么点击鼠标。`;
		} else if (V.PC.skill.hacking >= -40) {
			return `Enter does something?`;
		} else if (V.PC.skill.hacking >= -60) {
			return `“any”键在哪里？`;
		} else if (V.PC.skill.hacking >= -80) {
			return `你可以按下电源按钮，干得好。`;
		} else {
			return `这个黑盒子似的东西很神奇。`;
		}
	}
};
