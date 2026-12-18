
/** @returns {DocumentFragment} */
App.UI.universalRules = function() {
	let fcs = App.Entity.facilities;
	const node = new DocumentFragment();
	let option;
	const tabBar = new App.UI.Tabs.TabBar("CheatArcology");
	tabBar.addTab("Permissions", "permissions", permissions());
	tabBar.addTab("Slave mods", "mods", mods());
	tabBar.addTab("Names", "names", names());
	if (V.seePreg) {
		tabBar.addTab("Babies", "babies", babies());
	}
	node.append(
		// App.UI.DOM.makeElement("h1", `Universal Rules`),
		tabBar.render()
	);
	return node;

	function permissions() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", frag, `Permissions for slaves`);

		let options = new App.UI.OptionsGroup();

		options.addOption("在操其他奴隶之前要获得同意", "universalRulesConsent")
			.addValue("Yes", 1).on()
			.addValue(`不`, 0).off();

		options.addOption("奴隶的身体改造请求为", "modRequestsAllowed")
			.addValue("Allowed", 1).on()
			.addValue(`Forbidden`, 0).off();

		options.addOption("奴隶的生长激素请求为", "expansionRequestsAllowed")
			.addValue("Allowed", 1).on()
			.addValue(`Forbidden`, 0).off();

		if (V.brothel + V.club + V.dairy + V.farmyard + App.Entity.facilities.servantsQuarters.capacity + V.arcade + V.schoolroom + V.spa + V.nursery + V.clinic + V.masterSuite + fcs.cellblock.capacity > 0) {
			options.addOption("奴隶与有人员的设施合作以提高其表现", "universalRulesFacilityWork")
				.addValue("Allow", 1).on()
				.addValue(`Stop`, 0).off();

			options.addOption("奴隶在选择分配时是否应有权将自己分配到设施", "universalRulesAssignsSelfFacility")
				.addValue("Allow", 1).on()
				.addValue(`Stop`, 0).off();
			if (V.universalRulesAssignsSelfFacility === 1 && V.farmyard !== 0) {
				options.addOption("是否应允许奴隶自行分配到农场", "farmyardSlavesAssignThemselves")
					.addValue("Allow", 1).on()
					.addValue("Stop", 0).off();
			}
		}

		options.addOption("无法行动的奴隶会保持肌肉，而不是任由自己变得松弛", "universalRulesImmobileSlavesMaintainMuscles")
			.addValue("Mandatory workouts", 1).on()
			.addValue(`Stop`, 0).off();

		frag.append(options.render());

		App.UI.DOM.appendNewElement("h2", frag, `New slaves`);
		options = new App.UI.OptionsGroup();
		options.addOption(`将规则助手应用于新获得的奴隶`, "universalRulesNewSlavesRA")
			.addValue("Yes", 1).on()
			.addValue("不", 0).off();
		frag.append(options.render());
		return frag;
	}

	function mods() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", frag, `Branding for slaves`);
		frag.append(App.UI.brandSelect("official"));

		App.UI.DOM.appendNewElement("h2", frag, `Scarring for slaves`);
		frag.append(App.UI.scarSelect("official"));

		return frag;
	}

	function names() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", frag, `Names for slaves`);

		const options = new App.UI.OptionsGroup();

		options.addOption("Slaves keep surnames", "surnamesForbidden")
			.addValue("Yes", 0).on()
			.addValue(`No going forward`, 1).off()
			.customButton(`否，并剥去所有现有姓氏`, () => {
				for (const slave of getSlaves().values()) {
					slave.slaveSurname = 0;
				}
				V.surnamesForbidden = 1;
			}, passage());

		if (V.surnamesForbidden === 0) {
			options.addOption("Surname convention", "surnameScheme")
				.addValue("Family (Patrilineal)", 0)
				.addValue("Family (Matrilineal)", 1)
				.addValue("Norse (Patronymic)", 2)
				.addValue("Norse (Matronymic)", 3)
				.addValue("Hadesha (Patronymic)", 4)
				.addValue("Hadesha (Matronymic)", 5)
				.addValue("Double-barreled", 6)
				.addValue("Hispanic", 7)
				.addValue("Lusitanic", 8)
				.addComment((() => {
					const start = "如果亚当·斯密和贝蒂·琼斯有一个女儿叫夏洛特，和一个儿子叫丹尼尔，他们的名字将是 ";
					switch (V.surnameScheme) {
						case 0:
							return start + "夏洛特·史密斯和丹尼尔·史密斯";
						case 1:
							return start + "夏洛特·琼斯和丹尼尔·琼斯";
						case 2:
							return start + "夏洛特·阿达姆斯多蒂尔和丹尼尔·阿达姆松";
						case 3:
							return start + "Charlotte Bettysdóttir 和 Daniel Bettysson";
						case 4:
							return start + "夏洛特·亚当和丹尼尔·亚当";
						case 5:
							return start + "夏洛特·贝蒂和丹尼尔·贝蒂";
						case 6:
							return start + "Charlotte Smith-Jones 和 Daniel Smith-Jones";
						case 7:
							return start + "Charlotte Smith Jones 和 Daniel Smith Jones";
						case 8:
							return start + "Charlotte Jones Smith 和 Daniel Jones Smith";
					}
				})());
			if ([0, 1, 6, 7, 8].includes(V.surnameScheme)) {
				options.addOption("将这个姓氏授予出生时没有姓氏的孩子", "surnameArcology").showTextBox();
			}
			if ([0, 1, 2, 3, 4, 5].includes(V.surnameScheme)) {
				options.addOption("覆盖您自己孩子的性别偏好", "surnamePCOverride")
					.addValue("Follow conventions", 0).on().addValue("更愿意使用你的名字", 1).addValue("避免使用你的名字", 2);
			}
		}

		options.addOption("Slave nicknames", "nicknamesAllowed")
			.addValue("Allowed", 1).on()
			.addValue(`Forbidden`, 0).off();

		if (V.FSAnnounced > 0) {
			options.addOption("未来社会新奴隶的命名", "useFSNames")
				.addValue("Applied", 1).on()
				.addValue(`Not applied`, 0).off();

			if (V.useFSNames !== 0) {
				option = options.addOption("未来社会新奴隶的命名", "FSNamePref")
					.addValue(`No direction`, 0);

				if (V.arcologies[0].FSChattelReligionist >= 20) {
					option.addValue(`Devotional`, 1);
				}
				if (V.arcologies[0].FSRomanRevivalist > 20) {
					option.addValue(`Roman`, 2);
				}
				if (V.arcologies[0].FSAztecRevivalist > 20) {
					option.addValue(`Aztec`, 3);
				}
				if (V.arcologies[0].FSEgyptianRevivalist > 20) {
					option.addValue(`Egyptian`, 4);
				}
				if (V.arcologies[0].FSEdoRevivalist > 20) {
					option.addValue(`Japanese`, 5);
				}
				if (FutureSocieties.isActive('FSDegradationist')) {
					option.addValue(`Degrading`, 6);
				}
				if (V.arcologies[0].FSPaternalist >= 20) {
					option.addValue(`Paternalist`, 7);
				}
				if (V.arcologies[0].FSIntellectualDependency >= 20) {
					option.addValue(`Simple Bimbo`, 8);
				}
				if (V.arcologies[0].FSPastoralist >= 20) {
					option.addValue(`Pastoralist`, 9);
				}
				if (V.arcologies[0].FSAntebellumRevivalist > 20) {
					option.addValue('Antebellum', 10);
				}
			}
		}
		frag.append(options.render());
		return frag;
	}

	function babies() {
		const frag = new DocumentFragment();
		const r = [];
		App.UI.DOM.appendNewElement("h2", frag, `Pregnant slaves`);
		let options = new App.UI.OptionsGroup();

		if (V.universalRulesImpregnation === "HG") {
			r.push(`有生育能力的奴隶将由你的女仆长系统性地受孕，`);
			const {he} = getPronouns(S.HeadGirl ? S.HeadGirl : {pronoun: App.Data.Pronouns.Kind.plural});
			if (!V.HeadGirlID) {
				r.push(`一旦你指定一个有能力做这件事的人。`);
			} else {
				r.push(`如果${he}能做到的话。`);
			}
		} else if (V.universalRulesImpregnation === "Stud") {
			if (!V.StudID) {
				r.push(`一旦你指定一名下属奴隶充当种奴，有生育能力的奴隶就会被种奴系统性地受孕。`);
			} else {
				const stud = getSlave(V.StudID);
				const {he} = getPronouns(stud ? stud : {pronoun: App.Data.Pronouns.Kind.plural});
				r.push(`有生育能力的奴隶将被你的种马系统性地受孕，前提是${he}能够做到。`);
			}
		} else if (V.universalRulesImpregnation === "PC") {
			r.push(`有生育能力的奴隶将由你系统性地受孕。`);
		} else if (V.universalRulesImpregnation === "Slaves") {
			r.push(`生育的奴隶将被系统性地用你的财产收集的精液进行人工授精；谁知道父亲会是谁呢？`);
		} else if (V.universalRulesImpregnation === "Citizens") {
			r.push(`有生育能力的奴隶将被${V.arcologies[0].name}的公民系统性地受孕。`);
		} else {
			r.push(`有生育能力的奴隶不会被系统性地安排怀孕。`);
		}
		option = options.addOption(r.join(" "), "universalRulesImpregnation");
		option.addValue(`No regimen`, "none", () => V.universalHGImpregnateMasterSuiteToggle = 0);
		if (isVirile(V.PC)) {
			option.addValue(`Inseminate them yourself`, "PC", () => V.universalHGImpregnateMasterSuiteToggle = 0);
		}
		if (V.seeDicks !== 0) {
			option.addValue(`Head Girl`, "HG");
		}
		option.addValue(`Stud`, "Stud");
		if (["HG", "Stud"].includes(V.universalRulesImpregnation)) {
			options.addOption(`如果能够，${V.universalRulesImpregnation}会让主套房里的奴隶怀孕`, "universalHGImpregnateMasterSuiteToggle")
				.addValue("Yes", 1).on()
				.addValue("不", 0).off();
		}
		option.addValue(`Slaves`, "Slaves", () => { V.universalRulesSuperfetationImpregnation = 0; V.universalHGImpregnateMasterSuiteToggle = 0; });
		option.addValue(`Citizens`, "Citizens", () => { V.universalRulesSuperfetationImpregnation = 0; V.universalHGImpregnateMasterSuiteToggle = 0; });
		if (["Slaves", "Citizens"].includes(V.universalRulesImpregnation)) {
			options.addOption(`允许${V.universalRulesImpregnation}让你的后宫成员受孕`, "universalHGImpregnateMasterSuiteToggle")
				.addValue("Yes", 1).on()
				.addValue("不", 0).off();
		}

		if (["HG", "PC", "Stud"].includes(V.universalRulesImpregnation)) {
			options.addOption(`使已怀孕的奴隶进一步受孕，具备超胎特质。`, `universalRulesSuperfetationImpregnation`)
				.addValue("Yes", 1).on()
				.addValue("不", 0).off();
			if (V.universalRulesSuperfetationImpregnation === 1) {
				option.addComment(`具有异期复孕特质的已怀孕奴隶将被纳入系统性受孕。`);
			} else {
				option.addComment(`具有异期复孕特质的已怀孕奴隶将被排除在系统性受孕之外。`);
			}
		}

		option = options.addOption(`每日检查重度怀孕的奴隶`, "universalRulesBirthing")
			.addValue("Yes", 1).on()
			.addValue("不", 0).off();
		if (V.universalRulesBirthing === 1) {
			option.addComment(`重孕奴隶将每天接受检查以发现临产迹象，一旦发现会立即转移到分娩区。`);
		} else {
			option.addComment(`重孕奴隶将被要求一直工作到感觉到宫缩为止。这会增加这些奴隶的维持成本`);
		}

		option = options.addOption(`Slave birth`, "universalRulesCSec")
			.addValue("C-sections", 1)
			.addValue("自然", 0);

		if (V.universalRulesCSec === 1) {
			option.addComment(`怀孕的奴隶将被实施剖腹产手术，而不是允许她们自然分娩，以尽量减少健康问题并保护她们的阴道。`);
		} else {
			option.addComment(`怀孕的奴隶会自然分娩，除非健康问题构成威胁。将减少医疗费用，代价是留下疤痕`);
		}
		frag.append(options.render());

		App.UI.DOM.appendNewElement("h2", frag, `Babies`);
		options = new App.UI.OptionsGroup();

		option = options.addOption(`婴儿将被送往`, "DefaultBirthDestination")
			.addValue("Decide individually", "individually decided fates", () => V.universalRulesChildrenBecomeBreeders = 0)
			.addValue("Slave orphanage", "an orphanage", () => V.universalRulesChildrenBecomeBreeders = 0)
			.addValue("Citizen school", "a citizen school", () => V.universalRulesChildrenBecomeBreeders = 0)
			.addValue("Private school", "a private school", () => V.universalRulesChildrenBecomeBreeders = 0);
		if (V.incubator.capacity > 0) {
			if (App.Entity.facilities.incubator.capacity - (tankSlaveCount() + FetusGlobalReserveCount("incubator")) > 0) {
				option.addValue(`${capFirstChar(V.incubator.name)}`, "the incubator", () => V.universalRulesChildrenBecomeBreeders = 0);
			} else {
				frag.append(`${capFirstChar(V.incubator.name)} 没有空罐了。要么多建一些，要么减少预留。`);
			}
		}
		if (V.nursery > 0) {
			if (V.nurseryCribs - (V.nurseryChildren + FetusGlobalReserveCount("nursery")) > 0) {
				option.addValue(`${capFirstChar(V.nurseryName)}`, "the nursery", () => V.universalRulesChildrenBecomeBreeders = 0);
			} else {
				frag.append(`${capFirstChar(V.nurseryName)} 满了。`);
			}
		}

		if (V.policies.cash4Babies > 0) {
			option.addValue("Market", "the market");
		}
		if (V.arcologies[0].FSRepopulationFocus > 40) {
			option.addValue("Breeder schools", "breeder schools", () => V.universalRulesChildrenBecomeBreeders = 1)
				.addComment(`一旦开始注册，每周将需要 ${cashFormat(50)} 的捐赠`);
		}
		option.addComment(`保留给孵化器或托儿所的儿童不会受到影响`);
		frag.append(options.render());
		return frag;
	}
};
