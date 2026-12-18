/**
 * @returns {DocumentFragment}
 */
App.UI.View.mainLinks = function() {
	"use strict";
	const PA = V.personalAttention.task === PersonalAttention.TRAINING ? V.personalAttention.slaves.map(x => getSlave(x.ID)) : [];
	let fragment = document.createDocumentFragment();

	if (onBedRest(V.PC, true)) {
		if (V.PC.majorInjury > 0) {
			fragment.append(`你卧床休养，直到伤势痊愈。`);
		} else if (V.PC.health.condition < -90) {
			fragment.append(`你的健康状况正在恶化，因此你必须卧床休息直到康复。`);
		} else if (V.PC.preg > V.PC.pregData.normalBirth / 1.05 && V.PC.pregControl !== "labor suppressors") { // consider if the player should be able to ignore contractions
			fragment.append(`你计划本周生产。`);
		} else if (isInduced(V.PC)) {
			fragment.append(`你本周就要生产了。`);
		} else if (V.PC.geneMods.rapidCellGrowth !== 1 && V.PC.bellyPreg >= 100000 && V.PC.belly > (V.PC.pregAdaptation * 3200) && (V.PC.bellyPreg >= 500000 || V.PC.wombImplant !== "restraint")) {
			fragment.append(`你只能卧床休息，直到分娩。`);
		}
	} else {
		switch (V.personalAttention.task) {
			case PersonalAttention.BUSINESS:
				fragment.append(`你计划这周专注于生意。`);
				break;
			case PersonalAttention.WHORING:
				fragment.append(`你打算本周专注于赚取外快。`);
				break;
			case PersonalAttention.MAID:
				fragment.append(`你打算本周专注于打扫顶层公寓。`);
				break;
			case PersonalAttention.IMAGE:
				fragment.append(`你计划本周改善自己的公众形象。`);
				break;
			case PersonalAttention.SURVEY:
				fragment.append(`你计划本周亲自勘察${V.arcologies[0].name}的防御。`);
				break;
			case PersonalAttention.DEVELOPMENT:
				fragment.append(`你计划本周为当地的一个发展项目做出贡献。`);
				break;
			case PersonalAttention.SMUGGLING:
				fragment.append(`你计划本周赚点轻松（但肮脏）的钱。`);
				break;
			case PersonalAttention.FIGHT:
				fragment.append(`你打算这周参加一场拳赛，挣点来得快（但希望别太血腥）的钱。`);
				break;
			case PersonalAttention.SUPPORT_HG:
				fragment.append(`你计划本周支持你的女班长， `);
				if (S.HeadGirl) {
					const {he, his} = getPronouns(S.HeadGirl);
					fragment.append(`这样${he}就能给更多奴隶${his}关注。`);
				} else {
					fragment.append(`如果你指派一个的话。`);
				}
				break;
			case PersonalAttention.SEX:
				fragment.append(`你计划本周尽可能多地与你的奴隶做爱。`);
				break;
			case PersonalAttention.RELAX:
				fragment.append(`你计划这周轻松一下。`);
				break;
			case PersonalAttention.STUDY:
				fragment.append(`本周你将努力接受通识教育。`);
				break;
			case PersonalAttention.GED:
				fragment.append(`本周你将参加一项测试，以证明你接受过通识教育。`);
				break;
			case PersonalAttention.EDUCATION:
				fragment.append(`本周你正在接受高等教育。`);
				break;
			case PersonalAttention.TEST:
				fragment.append(`本周你正试图完成你的高等教育。`);
				break;
			case PersonalAttention.TRADE:
				fragment.append(`本周你将学习贸易。`);
				break;
			case PersonalAttention.WAR:
				fragment.append(`本周你将学习现代战斗战术。`);
				break;
			case PersonalAttention.SLAVING:
				fragment.append(`本周你将学习奴役。`);
				break;
			case PersonalAttention.ENGINEERING:
				fragment.append(`本周你将学习工程学。`);
				break;
			case PersonalAttention.MEDICINE:
				fragment.append(`本周你将学习医学。`);
				break;
			case PersonalAttention.HACKING:
				fragment.append(`本周你将学习黑客技术。`);
				break;
			case PersonalAttention.PROCLAMATION:
				fragment.append(`本周你计划就${V.SecExp.proclamation.type}发布一项公告。`);
				break;
			case PersonalAttention.TECH:
				fragment.append(`本周你计划将自己的技术才能卖给出价最高者。`);
				break;
			default:
				if (PA.length > 0) {
					fragment.append(`You plan to train `);

					const trainees = [];
					PA.forEach((trainee, i) => {
						trainees.push(
							App.UI.DOM.combineNodes(
								App.UI.DOM.makeElement("span", App.UI.DOM.referenceSlaveWithPreview(trainee, SlaveFullName(trainee)), "slave-name"),
								` 达到${App.PersonalAttention.getText(V.personalAttention.slaves[i].objective, trainee)}`,
							),
						);
					});
					fragment.append(App.UI.DOM.toSentence(trainees));

					fragment.append(` this week.`);
				}
				break;
		}
		const link = App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Change plans", "Personal Attention Select"), "major-link");
		link.id = "managePA";
		fragment.append(" ", link, " ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("Personal Attention Select"), "hotkey"));
	}

	if (V.useSlaveSummaryOverviewTab === 0) {
		let div = document.createElement("div");
		if (S.HeadGirl) {
			div.append(App.UI.DOM.makeElement("span", SlaveFullName(S.HeadGirl), "slave-name"), "正担任你的女班长");
			if (V.arcologies[0].FSEgyptianRevivalistLaw === 1) {
				div.append(` and Consort`);
			}
			div.append(". ",
				App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Manage Head Girl", "Head Girl Select"), "major-link"),
				" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("Head Girl Select"), "hotkey"));
			div.id = "manageHG";
		} else if (slaveCount() > 1) {
			div.append(`你尚未选择首席女奴`);
			if (V.arcologies[0].FSEgyptianRevivalistLaw === 1) {
				div.append(` and Consort`);
			}
			div.append(". ",
				App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Select One", "Head Girl Select"), "major-link"),
				" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("Head Girl Select"), "hotkey"));
			div.id = "manageHG";
		} else {
			div.append(App.UI.DOM.makeElement("span", "你的奴隶不够多，无法保有一名女总管", "note"));
		}
		fragment.append(div);

		div = document.createElement("div");
		if (V.RecruiterID) {
			div.append(App.UI.DOM.makeElement("span", SlaveFullName(S.Recruiter), "slave-name"), " 正在努力招募女孩。",
				App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Manage Recruiter", "Recruiter Select"), "major-link"));
		} else {
			div.append("你尚未选择招募者。 ",
				App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Select one", "Recruiter Select"), "major-link"));
		}
		div.append(" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("Recruiter Select"), "hotkey"));
		div.id = "manageRecruiter";
		fragment.append(div);

		if (V.dojo) {
			div = document.createElement("div");
			if (V.BodyguardID !== 0) {
				div.append(App.UI.DOM.makeElement("span", SlaveFullName(S.Bodyguard), "slave-name"), " 正担任你的保镖。 ",
					App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Manage Bodyguard", "BG Select"), "major-link"));
			} else {
				div.append("你尚未选择保镖。 ",
					App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Select one", "BG Select"), "major-link"));
			}
			div.append(" ", App.UI.DOM.makeElement("span", App.UI.Hotkeys.hotkeys("BG Select"), "hotkey"));
			div.id = "manageBG";
			fragment.append(div);
		}
	}

	if (V.completedOrgans.length > 0) {
		/* first remove any organs with no corresponding slave */
		V.completedOrgans = V.completedOrgans.filter(organ => {
			return (typeof organ === 'object' && getSlave(organ.ID) !== undefined);
		});
		/* cycle through slaves, for each slave cycle through completed organs and track how many are of the interrogated slave (and if organs have a slaves to be implanted on) */
		for (const slave of getSlaves().values()) {
			const slaveOrgans = V.completedOrgans.reduce((acc, organ) => organ.ID === slave.ID ? acc + 1 : acc, 0);
			/* if the interrogated slave has one or more organs ready: */
			if (slaveOrgans > 0) {
				const div = document.createElement("div");
				div.classList.add("yellow");
				div.append("制造机已完成 ");
				if (slaveOrgans > 1) {
					div.append(`${slaveOrgans} organs`);
				} else {
					div.append('an organ');
				}
				div.append(" for ",
					App.UI.DOM.makeElement(
						"span",
						App.UI.DOM.link(
							slave.slaveName,
							() => {
								V.temp.AS = slave.ID;
								V.tabChoice.RemoteSurgery = "Structural";
							},
							[],
							"Remote Surgery")
						, "clear-formatting"
					),
					" which ");
				if (slaveOrgans > 1) {
					div.append('are');
				} else {
					div.append('is');
				}
				div.append(' 可供植入。');
				fragment.append(div);
			}
		}
	}

	let prostheticsReady = 0;
	for (let j = 0; j < V.adjustProsthetics.length; j++) {
		const slave = getSlave(V.adjustProsthetics[j].slaveID);
		if (slave) {
			if (V.adjustProsthetics[j].workLeft <= 0) {
				const div = document.createElement("div");
				div.classList.add("yellow");
				div.append(`实验室已完成${addA(App.Data.prosthetics[V.adjustProsthetics[j].id].name)}，用于 `,
					App.UI.DOM.makeElement("span", App.UI.DOM.link(SlaveFullName(slave), () => { V.temp.AS = slave.ID; }, [], "Slave Interact"), "clear-formatting"),
					" 已准备好安装。");
				fragment.append(div);
				prostheticsReady++;
			}
		} else {
			V.adjustProsthetics.splice(j, 1);
			j--;
		}
	}

	if (V.completedOrgans.length > 0 && prostheticsReady > 0) {
		const div = document.createElement("div");
		div.append(App.UI.DOM.passageLink("Implant and Attach", "Multiple Organ Implant"),
			App.UI.DOM.makeElement("span", " 所有已就绪的器官和假体。", "yellow"));
		fragment.append(div);
	} else if (V.completedOrgans.length > 1) {
		const div = document.createElement("div");
		div.append(App.UI.DOM.passageLink("Implant", "Multiple Organ Implant"),
			App.UI.DOM.makeElement("span", " 所有可供植入的器官。", "yellow"));
		fragment.append(div);
	} else if (prostheticsReady > 1) {
		const div = document.createElement("div");
		div.append(App.UI.DOM.passageLink("Attach", "Multiple Organ Implant"),
			App.UI.DOM.makeElement("span", " 所有可以安装的义体。", "yellow"));
		fragment.append(div);
	}

	const div = App.UI.DOM.makeElement("div", null, ['margin-bottom']);
	if (V.slaveCostFactor === 1) {
		div.append("奴隶市场行情稳定；奴隶价格中等。");
	} else {
		let r;
		if (V.slaveCostFactor > 1) {
			if (V.slaveCostFactor > 1.05) {
				r = "奴隶市场处于牛市；奴隶价格非常高。";
			} else {
				r = "奴隶市场行情走高；奴隶价格高昂。";
			}
		} else {
			if (V.slaveCostFactor < 0.95) {
				r = "奴隶市场行情低迷；奴隶价格非常低。";
			} else {
				r = "奴隶市场行情走低；奴隶价格低廉。";
			}
		}
		div.append(App.UI.DOM.makeElement("span", r, "yellow"));
	}

	const buySlaves = App.UI.DOM.makeElement("span", App.UI.DOM.passageLink("Buy Slaves", "Buy Slaves"), "major-link");
	buySlaves.id = "buySlaves";
	div.append(" ", buySlaves, " ", App.UI.DOM.makeElement("span", "[S]", "hotkey"));

	fragment.append(div);

	for (const [SCH, schObj] of App.Data.misc.schools) {
		if (!schObj.requirements || V[SCH].schoolSale === 0) {
			continue;
		}
		const div = document.createElement("div");
		div.append(App.UI.DOM.makeElement("span", "作为你的第一次购买，", "yellow"),
			App.UI.DOM.passageLink(
				schObj.title,
				"Market",
				() => {
					V.market = new App.Markets.Global(SCH);
					V.nextButton = "Back to Main";
					V.nextLink = "Main";
					V.returnTo = "Main";
				}),
			App.UI.DOM.makeElement("span", " 本周将半价出售。", "yellow"));
		fragment.append(div);
	}
	return fragment;
};
