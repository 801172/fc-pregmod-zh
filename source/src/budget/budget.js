/**
 *
 * @param {"cash"|"rep"} budgetType
 * @returns {HTMLDivElement}
 */
App.Budget.table = function(budgetType) {
	// Set up object to track calculated displays
	const income = (budgetType === "cash") ? "lastWeeksCashIncome" : "lastWeeksRepIncome";
	const expenses = (budgetType === "cash") ? "lastWeeksCashExpenses" : "lastWeeksRepExpenses";
	if (V.temp.showEmptyBudgetEntries[budgetType] === undefined) {
		V.temp.showEmptyBudgetEntries[budgetType] = 0;
	}

	// Make the total 0 first, otherwise it gets counted as part of the new total
	V[income].Total = 0;
	V[income].Total = hashSum(V[income]);
	V[expenses].Total = 0;
	V[expenses].Total = hashSum(V[expenses]);

	const tableDiv = document.createElement("div");
	tableDiv.classList.add("budget");

	// HEADER
	generateHeader();

	// HEADER: FACILITIES
	createSectionHeader("Facilities");

	const F = App.Entity.facilities; // shortcut

	if (budgetType === "cash") {
		// PENTHOUSE
		addToggle(generateRowGroup("Penthouse", "PENTHOUSE"), [
			...generateRowCategory("休息的奴隶", "slaveAssignmentRest"),
			...generateRowCategory("休息的维恩", "slaveAssignmentRestVign"),
			...generateRowCategory("Fucktoys", "slaveAssignmentFucktoy"),
			...generateRowCategory("上课中", "slaveAssignmentClasses"),
			...generateRowCategory("家仆", "slaveAssignmentHouse"),
			...generateRowCategory("家仆维恩", "slaveAssignmentHouseVign"),
			...generateRowCategory("Whores", "slaveAssignmentWhore"),
			...generateRowCategory("妓女维恩", "slaveAssignmentWhoreVign"),
			...generateRowCategory("公共妓女", "slaveAssignmentPublic"),
			...generateRowCategory("公共妓女维恩", "slaveAssignmentPublicVign"),
			...generateRowCategory("附属奴隶", "slaveAssignmentSubordinate"),
			...generateRowCategory("Milked", "slaveAssignmentMilked"),
			...generateRowCategory("MilkedVign", "slaveAssignmentMilkedVign"),
			...generateRowCategory("ExtraMilk", "slaveAssignmentExtraMilk"),
			...generateRowCategory("ExtraMilkVign", "slaveAssignmentExtraMilkVign"),
			...generateRowCategory("Gloryhole", "slaveAssignmentGloryhole"),
			...generateRowCategory("被拘禁的奴隶", "slaveAssignmentConfinement")
		]);
		// Other
		generateRowCategory("自主选择任务", "slaveAssignmentChoice");

		// LEADERSHIP ROLES

		// HEAD GIRL
		// find passage name for HGSuite
		addToggle(generateRowGroup(F.headGirlSuite.nameCaps, "HEADGIRLSUITE"), [
			...generateRowCategory("女领班", "slaveAssignmentHeadgirl"),
			...generateRowCategory("女仆长的玩物", "slaveAssignmentHeadgirlsuite")
		]);

		// RECRUITER
		addToggle(generateRowGroup("Recruiter", "RECRUITER"), [
			...generateRowCategory("Recruiter", "slaveAssignmentRecruiter")
		]);

		// BODYGUARD
		// find passage name for Armory
		addToggle(generateRowGroup(F.armory.nameCaps, "DOJO"), [
			...generateRowCategory("Bodyguard", "slaveAssignmentBodyguard")
		]);

		// CONCUBINE
		addToggle(generateRowGroup(F.masterSuite.nameCaps, "MASTERSUITE"), [
			...generateRowCategory("主人套房操作", "masterSuite"),
			...generateRowCategory("主人套房妾室", "slaveAssignmentConcubine"),
			...generateRowCategory("主人套房玩物", "slaveAssignmentMastersuite")
		]);

		// AGENT
		addToggle(generateRowGroup("Agent", "AGENT"), [
			...generateRowCategory("Agent", "slaveAssignmentAgent"),
			...generateRowCategory("特工的伴侣", "slaveAssignmentAgentPartner")
		]);

		// ARCADE
		addToggle(generateRowGroup(F.arcade.nameCaps, "ARCADE"), [
			...generateRowCategory("街机运营", "arcade"),
			...generateRowCategory("街机玩偶", "slaveAssignmentArcade")
		]);

		// BROTHEL
		addToggle(generateRowGroup(F.brothel.nameCaps, "BROTHEL"), [
			...generateRowCategory("妓院运营", "brothel"),
			...generateRowCategory("妓院鸨母", "slaveAssignmentMadam"),
			...generateRowCategory("妓院鸨母插图", "slaveAssignmentMadamVign"),
			...generateRowCategory("妓院妓女", "slaveAssignmentBrothel"),
			...generateRowCategory("妓院妓女插图", "slaveAssignmentBrothelVign"),
			...generateRowCategory("妓院广告", "brothelAds")
		]);

		// CELLBLOCK
		addToggle(generateRowGroup(F.cellblock.nameCaps, "CELLBLOCK"), [
			...generateRowCategory("牢房区行动", "cellblock"),
			...generateRowCategory("牢房区看守", "slaveAssignmentWarden"),
			...generateRowCategory("牢房区奴隶", "slaveAssignmentCellblock")
		]);

		// CLUB
		addToggle(generateRowGroup(F.club.nameCaps, "CLUB"), [
			...generateRowCategory("俱乐部行动", "club"),
			...generateRowCategory("俱乐部DJ", "slaveAssignmentDj"),
			...generateRowCategory("俱乐部DJ特写", "slaveAssignmentDjVign"),
			...generateRowCategory("俱乐部妓女", "slaveAssignmentClub"),
			...generateRowCategory("俱乐部妓女特写", "slaveAssignmentClubVign"),
			...generateRowCategory("俱乐部广告", "clubAds")
		]);

		// CLINIC
		addToggle(generateRowGroup(F.clinic.nameCaps, "CLINIC"), [
			...generateRowCategory("诊所运营", "clinic"),
			...generateRowCategory("诊所护士", "slaveAssignmentNurse"),
			...generateRowCategory("诊所奴隶", "slaveAssignmentClinic")
		]);

		// DAIRY
		addToggle(generateRowGroup(F.dairy.nameCaps, "DAIRY"), [
			...generateRowCategory("乳制品运营", "dairy"),
			...generateRowCategory("乳制品挤奶女工", "slaveAssignmentMilkmaid"),
			...generateRowCategory("乳制品奶牛", "slaveAssignmentDairy"),
			...generateRowCategory("乳制品奶牛插图", "slaveAssignmentDairyVign")
		]);

		// FARMYARD
		addToggle(generateRowGroup(F.farmyard.nameCaps, "FARMYARD"), [
			...generateRowCategory("农场作业", "farmyard"),
			...generateRowCategory("农场农夫", "slaveAssignmentFarmer"),
			...generateRowCategory("农场帮工", "slaveAssignmentFarmyard"),
			...generateRowCategory("农场帮工特写", "slaveAssignmentFarmyardVign")
		]);

		// INCUBATOR
		addToggle(generateRowGroup(F.incubator.nameCaps, "INCUBATOR"), [
			...generateRowCategory("孵化器作业", "incubator"),
			...generateRowCategory("孵化器幼崽", "incubatorSlaves")
		]);

		// NURSERY
		addToggle(generateRowGroup(F.nursery.nameCaps, "NURSERY"), [
			...generateRowCategory("育婴室作业", "nursery"),
			...generateRowCategory("育婴室主管", "slaveAssignmentMatron"),
			...generateRowCategory("育婴室保姆", "slaveAssignmentNursery"),
			...generateRowCategory("育婴室保姆Vign", "slaveAssignmentNurseryVign")
		]);

		// PIT
		addToggle(generateRowGroup(F.pit.nameCaps, "PIT"), [
			...generateRowCategory("矿坑作业", "pit")
		]);

		// PROSTHETIC LAB
		addToggle(generateRowGroup("义肢实验室", "PROSTHETICLAB"), [
			...generateRowCategory("义肢实验室作业", "lab"),
			...generateRowCategory("义肢实验室研究", "labResearch"),
			...generateRowCategory("义肢实验室科学家", "labScientists"),
			...generateRowCategory("义肢实验室杂工", "labMenials")
		]);

		// SCHOOLROOM
		addToggle(generateRowGroup(F.schoolroom.nameCaps, "SCHOOLROOM"), [
			...generateRowCategory("教室作业", "school"),
			...generateRowCategory("教室教师", "slaveAssignmentTeacher"),
			...generateRowCategory("教室学生", "slaveAssignmentSchool")
		]);

		// SERVANTS' QUARTERS
		addToggle(generateRowGroup(F.servantsQuarters.nameCaps, "SERVANTSQUARTERS"), [
			...generateRowCategory("仆人宿舍运营", "servantsQuarters"),
			...generateRowCategory("仆人宿舍管理员", "slaveAssignmentSteward"),
			...generateRowCategory("仆人宿舍仆人", "slaveAssignmentQuarter"),
			...generateRowCategory("仆人宿舍仆人Vign", "slaveAssignmentQuarterVign")
		]);

		// SPA
		addToggle(generateRowGroup(F.spa.nameCaps, "SPA"), [
			...generateRowCategory("温泉运营", "spa"),
			...generateRowCategory("温泉服务员", "slaveAssignmentAttendant"),
			...generateRowCategory("水疗奴隶", "slaveAssignmentSpa")
		]);

		// HEADER: ARCOLOGY
		createSectionHeader("Arcology");

		// SLAVES
		addToggle(generateRowGroup("奴隶杂项", "SLAVES"), [
			...generateRowCategory("奴隶色情", "porn"),
			...generateRowCategory("奴隶改造", "slaveMod"),
			...generateRowCategory("奴隶手术", "slaveSurgery"),
			...generateRowCategory("奴隶生育", "birth")
		]);

		// MENIAL LABOR
		addToggle(generateRowGroup("苦力劳动", "LABOR"), [
			...generateRowCategory("苦力：奴隶", "menialTrades"),
			...generateRowCategory("杂役：玩偶", "fuckdolls"),
			...generateRowCategory("杂役：生物反应器", "menialBioreactors")
		]);

		// FLIPPING
		addToggle(generateRowGroup("Flipping", "FLIPPING"), [
			...generateRowCategory("奴隶转移", "slaveTransfer"),
			...generateRowCategory("契约续签", "indentureRenewal"),
			...generateRowCategory("Menials", "menialTransfer"),
			...generateRowCategory("Fuckdolls", "fuckdollsTransfer"),
			...generateRowCategory("Bioreactors", "menialBioreactorsTransfer"),
			...generateRowCategory("助手：杂役", "menialTransferA"),
			...generateRowCategory("助手：玩偶", "fuckdollsTransferA"),
			...generateRowCategory("助手：生物反应器", "menialBioreactorsTransferA"),
			...generateRowCategory("杂役退休", "menialRetirement"),
			...generateRowCategory("科学家转移", "labScientistsTransfer"),
			...generateRowCategory("奴隶婴儿", "babyTransfer")
		]);

		// FINANCIALS
		addToggle(generateRowGroup("Financials", "FINANCIALS"), [
			...generateRowCategory("Weather", "weather"),
			...generateRowCategory("Rents", "rents"),
			...generateRowCategory("Fines", "fines"),
			...generateRowCategory("Events", "event"),
			...generateRowCategory("资本支出", "capEx"),
			...generateRowCategory("未来社会塑造", "futureSocieties"),
			...generateRowCategory("学校补贴", "schoolBacking"),
			...generateRowCategory("生态穹顶冲突", "war"),
			...generateRowCategory("Cheating", "cheating")
		]);

		// POLICIES
		addToggle(generateRowGroup("Policies", "POLICIES"), [
			...generateRowCategory("Policies", "policies"),
			...generateRowCategory("补贴与障碍", "subsidiesAndBarriers")
		]);

		if (V.scenarios.contraceptivesBan) {
			addToggle(generateRowGroup("Abortions", "ABORTIONS"), [
				...generateRowCategory("Abortions", "abortions")
			]);
		}

		// EDICTS
		addToggle(generateRowGroup("Edicts", "EDICTS"), [
			...generateRowCategory("Edicts", "edicts")
		]);

		// PERSONAL FINANCE
		addToggle(generateRowGroup("个人理财", "PERSONALFINANCE"), [
			...generateRowCategory("个人事务", "personalBusiness"),
			...generateRowCategory("个人生活开支", "personalLivingExpenses"),
			...generateRowCategory("你的技能", "PCSkills"),
			...generateRowCategory("你的培训开支", "PCtraining"),
			...generateRowCategory("你的食物开支", "PCdiet"),
			...generateRowCategory("你的药物开支", "PCdrugs"),
			...generateRowCategory("你的医疗开支", "PCmedical"),
			...generateRowCategory("你的美容开支", "PCcosmetics"),
			...generateRowCategory("市民孤儿院", "citizenOrphanage"),
			...generateRowCategory("私立孤儿院", "privateOrphanage"),
			...generateRowCategory("股票分红", "stocks"),
			...generateRowCategory("股票交易", "stocksTraded")
		]);

		// SECURITY
		addToggle(generateRowGroup("Security", "SECURITY"), [
			...generateRowCategory("Mercenaries", "mercenaries"),
			...generateRowCategory("安全扩展", "securityExpansion"),
			...generateRowCategory("特种部队", "specialForces"),
			...generateRowCategory("特种部队资本支出", "specialForcesCap"),
			...generateRowCategory("Peacekeepers", "peacekeepers")
		]);
	} else if (budgetType === "rep") {
		// PENTHOUSE
		addToggle(generateRowGroup("Penthouse", "PENTHOUSE"), [
			...generateRowCategory("Fucktoys", "fucktoy"),
			...generateRowCategory("公务员", "publicServant"),
			...generateRowCategory("自由 glory holes", "gloryhole"),
			...generateRowCategory("Concubine", "concubine"),
			...generateRowCategory("班长", "headGirl"),
			...generateRowCategory("Bodyguard", "bodyguard"),
			...generateRowCategory("Recruiter", "recruiter"),
		]);

		// ARCADE
		addToggle(generateRowGroup(F.arcade.nameCaps, "ARCADE"), [
			...generateRowCategory("街机运营", "arcade"),
			...generateRowCategory("免费游乐场", "gloryholeArcade")
		]);

		// BROTHEL
		addToggle(generateRowGroup(F.brothel.nameCaps, "BROTHEL"), [
			...generateRowCategory("妓院运营", "brothel"),
		]);

		// CLUB
		addToggle(generateRowGroup(F.club.nameCaps, "CLUB"), [
			...generateRowCategory("俱乐部行动", "club"),
			...generateRowCategory("俱乐部仆人", "publicServantClub"),
			...generateRowCategory("俱乐部广告", "clubAds"),
		]);

		// PIT
		addToggle(generateRowGroup(F.pit.nameCaps, "PIT"), [
			...generateRowCategory("矿坑作业", "pit")
		]);

		// SERVANTS' QUARTERS
		addToggle(generateRowGroup(F.servantsQuarters.nameCaps, "SERVANTSQUARTERS"), [
			...generateRowCategory("仆人宿舍运营", "servantsQuarters"),
		]);

		// SPA
		addToggle(generateRowGroup(F.spa.nameCaps, "SPA"), [
			...generateRowCategory("温泉运营", "spa"),
		]);

		// FARMYARD
		addToggle(generateRowGroup(F.farmyard.nameCaps, "FARMYARD"), [
			...generateRowCategory("Shows", "shows"),
		]);

		// HEADER: ARCOLOGY
		createSectionHeader("Arcology");

		// SLAVES
		addToggle(generateRowGroup("奴隶杂项", "SLAVES"), [
			...generateRowCategory("奴隶的信任与忠诚", "slavesViewOfPC"),
			...generateRowCategory("有声望的奴隶", "prestigiousSlave"),
			...generateRowCategory("Porn", "porn"),
			...generateRowCategory("出售/购买主要奴隶", "slaveTransfer"),
			...generateRowCategory("公共繁殖者", "publicBreeding"),
			...generateRowCategory("贩卖婴儿", "babyTransfer"),
			...generateRowCategory("Birth", "birth"),
			...generateRowCategory("奴隶退休", "retirement"),
			...generateRowCategory("Vignettes", "vignette"),
			...generateRowCategory("免费人偶", "fuckdolls"),
		]);

		// POLICIES
		addToggle(generateRowGroup("Policies", "POLICIES"), [
			...generateRowCategory("资本支出", "capEx"),
			...generateRowCategory("补贴与障碍", "subsidiesAndBarriers"),
			...generateRowCategory("社会塑造", "futureSocieties"),
			...generateRowCategory("Food", "food"),
		]);

		// EDICTS
		addToggle(generateRowGroup("Edicts", "EDICTS"), [
			...generateRowCategory("Edicts", "edicts")
		]);

		// PERSONAL FINANCE
		addToggle(generateRowGroup("个人理财", "PERSONALFINANCE"), [
			...generateRowCategory("个人事务", "personalBusiness"),
			...generateRowCategory("你的外貌", "PCappearance"),
			...generateRowCategory("你的行为", "PCactions"),
			...generateRowCategory("你的技能", "PCRelationships"),
			...generateRowCategory("奴隶关系", "SlaveRelationships"),
			...generateRowCategory("Events", "event"),
		]);

		// SECURITY
		addToggle(generateRowGroup("Security", "SECURITY"), [
			...generateRowCategory("安全扩展", "securityExpansion"),
			...generateRowCategory("特种部队", "specialForces"),
			...generateRowCategory("Conflict", "war"),
			...generateRowCategory("Peacekeepers", "peacekeepers")
		]);

		addToggle(generateRowGroup("Waste", "WASTE"), [
			...generateRowCategory("声誉衰减", "multiplier"),
			...generateRowCategory("溢出（你的声望不能高于 2 万）", "overflow"),
			...generateRowCategory("收入曲线", "curve")
		]);
	}

	// BUDGET REPORT
	generateSummary();

	return tableDiv;

	function generateHeader() {
		App.UI.DOM.appendNewElement("div", tableDiv, (budgetType === "cash") ? "Budget Overview" : "声望概览", ["header"]);
		App.UI.DOM.appendNewElement("div", tableDiv, "收入", ["header"]);
		App.UI.DOM.appendNewElement("div", tableDiv, "支出", ["header"]);
		App.UI.DOM.appendNewElement("div", tableDiv, "总计", ["header"]);
	}

	function generateSummary() {
		createSectionHeader("摘要报告");

		App.UI.DOM.appendNewElement("div", tableDiv, "已跟踪总计");

		App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(Math.trunc(V[income].Total)), ["number",
			"final-result"]);
		App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(Math.trunc(V[expenses].Total)),
			["number", "final-result"]);
		App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(Math.trunc(V[income].Total + V[expenses].Total)),
			["number", "final-result"]);

		if (budgetType === "cash") {
			App.UI.DOM.appendNewElement("div", tableDiv, `第 ${V.week + 1} 周支出预算`);
			tableDiv.append(document.createElement("div"));
			App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(-V.costs), ["number"]);
			tableDiv.append(document.createElement("div"));
		}

		App.UI.DOM.appendNewElement("div", tableDiv, `上周实际值`);
		tableDiv.append(document.createElement("div"));
		tableDiv.append(document.createElement("div"));
		if (budgetType === "cash") {
			App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(V.cash - V.cashLastWeek), ["number"]);
		} else {
			App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(V.rep - V.repLastWeek), ["number"]);
		}

		if (
			(budgetType === "cash" && (V.cash - V.cashLastWeek) === (V.lastWeeksCashIncome.Total + V.lastWeeksCashExpenses.Total)) ||
			(budgetType === "rep" && (V.rep - V.repLastWeek) === (V.lastWeeksRepIncome.Total + V.lastWeeksRepExpenses.Total))
		) {
			App.UI.DOM.appendNewElement("div", tableDiv, `账目已平衡，${properTitle()}！`, ["green",
				"last-row"]);
			tableDiv.append(document.createElement("div"));
			tableDiv.append(document.createElement("div"));
			tableDiv.append(document.createElement("div"));
		} else {
			App.UI.DOM.appendNewElement("div", tableDiv, "交易追踪偏差", ["red", "last-row"]);
			tableDiv.append(document.createElement("div"));
			tableDiv.append(document.createElement("div"));
			if (budgetType === "cash") {
				App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(
					(V.cash - V.cashLastWeek) - (V.lastWeeksCashIncome.Total + V.lastWeeksCashExpenses.Total)
				), ["number"]);
			} else {
				App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(
					(V.rep - V.repLastWeek) - (V.lastWeeksRepIncome.Total + V.lastWeeksRepExpenses.Total)
				), ["number"]);
			}
		}
	}

	/**
	 * Appends a section divider row to the budget table.
	 *
	 * @param {string} text
	 * @returns {void}
	 */
	function createSectionHeader(text) {
		App.UI.DOM.appendNewElement("div", tableDiv, text, ["section"]);
		App.UI.DOM.appendNewElement("div", tableDiv, null, ["section"]);
		App.UI.DOM.appendNewElement("div", tableDiv, null, ["section"]);
		App.UI.DOM.appendNewElement("div", tableDiv, null, ["section"]);
	}

	/**
	 * Appends a category row if values are non-empty or forced visible.
	 *
	 * @param {string} node
	 * @param {string} category
	 * @returns {HTMLDivElement[]}
	 */
	function generateRowCategory(node, category) {
		const r = [];
		if (V[income][category] || V[expenses][category] || V.temp.showEmptyBudgetEntries[budgetType]) {
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, node, ["entry"]));
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(V[income][category]),
				["number", "entry"]));
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(-Math.abs(V[expenses][category])),
				["number", "entry"]));
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(V[income][category] + V[expenses][category]),
				["number", "entry"]));
		}
		return r;
	}

	/**
	 * Appends a grouped summary row for related budget categories.
	 *
	 * @param {string} title
	 * @param {string} name
	 * @returns {HTMLDivElement[]}
	 */
	function generateRowGroup(title, name) {
		/** @type {string[]} */
		const members = (budgetType === "cash" ? CategoryAssociatedGroup[name] : CategoryAssociatedGroupRep[name]);
		const groupIn = members.map((k) => V[income][k]).reduce((acc, cur) => acc + cur);
		const groupEx = members.map((k) => V[expenses][k]).reduce((acc, cur) => acc + cur);

		const r = [];
		if (groupIn || groupEx || V.temp.showEmptyBudgetEntries[budgetType]) {
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, title, ["group"]));
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(groupIn), ["group", "number"]));
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(groupEx), ["group", "number"]));
			r.push(App.UI.DOM.appendNewElement("div", tableDiv, formatNumber(groupIn + groupEx),
				["group", "number"]));
		}
		return r;
	}

	/**
	 * @param {Array<HTMLDivElement>} heads
	 * @param {Array<HTMLDivElement>} content
	 */
	function addToggle(heads, content) {
		heads = heads.filter(e => !!e);
		if (heads.length === 0) {
			return;
		}
		content = content.filter(e => !!e);
		if (content.length === 0) {
			return;
		}
		// Based on App.UI.DOM.elementToggle(), which only allows one toggle element
		for (let htmlElement of heads) {
			htmlElement.classList.add("accordion", "closed");
		}
		for (let htmlElement of content) {
			htmlElement.classList.add("accordion-content", "hidden");
		}
		const toggle = () => {
			for (let htmlElement of heads) {
				htmlElement.classList.toggle("closed");
			}
			for (let htmlElement of content) {
				htmlElement.classList.toggle("hidden");
			}
		};
		for (let htmlElement of heads) {
			htmlElement.onclick = toggle;
		}
	}

	/**
	 * Formats a numeric value as cash or reputation with color classes.
	 *
	 * @param {number} num
	 * @param {boolean} [invert=false]
	 * @returns {HTMLSpanElement}
	 */
	function formatNumber(num, invert = false) {
		if (invert) {
			num = -1 * num;
		}
		let span = document.createElement('span');
		span.append(budgetType === "cash" ? cashFormat(num) : repFormat(num, V.assistant.power < 3));
		if (num === 0) {
			// num overwrites gray, so we don't use it here.
			span.classList.add("gray");
		} else {
			span.classList.add((budgetType === "cash") ? "cash" : "reputation");
			// Display red if the value is negative, unless invert is true
			if (num < 0) {
				span.classList.add("dec");
				// Yellow for positive
			} else if (num > 0) {
				span.classList.add("inc");
				// Gray for exactly zero
			}
		}
		return span;
	}
};
