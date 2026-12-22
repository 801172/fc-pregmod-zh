/**
 * @param {FC.HumanState} actor this should be a clone of the actor you want to edit
 * @returns {DocumentFragment}
 * TODO: make sure this has parity with App.UI.SlaveInteract.cheatEditSlave() and then replace App.UI.SlaveInteract.cheatEditSlave()
 * TODO: replace App.UI.editGenetics with this
 */
App.UI.Cheat.cheatEditActor = function(actor) {
	console.log(`正在编辑 ID 为 '${actor.ID}' 的角色`);
	const cheat = V.cheatMode === 1;

	const el = new DocumentFragment();

	/** null if the actor isn't a PlayerState object, otherwise a PlayerState object */
	const player = asPlayer(actor);
	/** a PlayerState object if baseActor has an ID that matches V.PC, otherwise undefined */
	const realPlayer = actor.ID === SID.PC ? player : undefined;

	/** null if the actor isn't an InfantState object, otherwise an InfantState object */
	const infant = asInfant(actor);
	/** an InfantState object if baseActor has an ID that exists in the infant slave pool, otherwise undefined */
	const realInfant = getInfant(actor.ID) !== undefined ? infant : undefined;

	/** null if the actor isn't a ChildState object, otherwise a ChildState object */
	const child = null; // TODO: replace null once ChildState is actually implemented
	/** a ChildState object if baseActor has an ID that exists in ???, otherwise undefined */
	const realChild = undefined; // TODO: replace undefined once ChildState is actually implemented

	/** null if the actor isn't a TankSlaveState object, otherwise a TankSlaveState object */
	const tankSlave = asTankSlave(actor);
	/** a TankSlaveState object if baseActor has an ID that exists in V.incubator.tanks, otherwise undefined */
	const realTankSlave = getTankSlave(actor.ID) !== undefined ? tankSlave : undefined;

	/** null if the actor isn't a SlaveState object, otherwise a SlaveState object */
	const slave = asSlave(actor);
	/** a SlaveState object if baseActor has an ID that exists in V.slaves, otherwise undefined */
	const realSlave = getSlave(actor.ID) !== undefined ? slave : undefined;

	/** null if the actor isn't a [this is a placeholder] object, otherwise a [this is a placeholder] object */
	const citizen = null; // placeholder for when/if persistent citizens are added
	/** a [this is a placeholder] object if baseActor has an ID that exists in ???, otherwise undefined */
	const realCitizen = undefined; // placeholder for when/if persistent citizens are added

	console.log(`type; player: ${player !== null}, 婴儿： ${infant !== null}, 儿童： ${child !== null}, 坦克奴隶： ${tankSlave !== null}, 奴隶： ${slave !== null}, 公民： ${citizen !== null}`);
	console.log(`real; player: ${realPlayer !== undefined}, infant: ${realInfant !== undefined}, child: ${realChild !== undefined}, tankSlave: ${realTankSlave !== undefined}, slave: ${realSlave !== undefined}, citizen: ${realCitizen !== undefined}`);

	App.UI.DOM.appendNewElement("h1", el, `作弊编辑 ${actor.slaveName}`);

	if (player) {
		el.append(App.Desc.Player.longDescription(player));
	} else if (slave) {
		el.append(App.Desc.longSlave(slave));
	} else if (child) {
		el.append(App.Facilities.Nursery.LongChildDescription(child));
	} else if (infant) {
		el.append(App.Facilities.Nursery.LongInfantDescription(infant));
	} else if (tankSlave) {
		// TODO: needs to be built in App.UI.incubator
	} else if (citizen) {
		// Futureproofing for non-slave persistent entities
	}

	const tabBar = new App.UI.Tabs.TabBar("CheatEditJS");
	tabBar.addTab("背景", "background", background());
	if (tankSlave) {
		tabBar.addTab("培养罐设置", "tank", tank());
	}
	tabBar.addTab("体格", "physical", physical());
	tabBar.addTab("面部", "face", face());
	tabBar.addTab("上层", "upper", upper());
	tabBar.addTab("更低", "lower", lower());
	if (actor.womb.length > 0) {
		tabBar.addTab(actor.womb.length > 1 ? 'Fetuses' : 'Fetus', "fetuses", analyzePregnancies(actor, true));
	}
	tabBar.addTab("基因", "genes", genes());
	tabBar.addTab("心理", "mental", mental());
	tabBar.addTab("技能", "skills", skills());
	tabBar.addTab("属性", "stats", stats());
	if (slave || citizen) {
		tabBar.addTab("色情", "porn", porn());
	}
	if (slave) { // this will all need to be redone
		tabBar.addTab("关系", "family", App.Intro.editFamily(actor, true));
	} else if (player) {
		tabBar.addTab("家庭", "family", App.Intro.editFamily(actor, true));
	}
	if (slave || citizen) {
		tabBar.addTab("身体改造", "body-mods", App.UI.bodyModification(slave ?? citizen, true));
	}
	if (player){
		tabBar.addTab("沙龙", "salon", App.UI.playerSalon(player, true));
	} else if (!infant && !tankSlave) {
		tabBar.addTab("沙龙", "salon", App.UI.salon(actor, true));
	}

	if (V.seeExtreme) {
		tabBar.addTab("极端", "extreme", extreme());
	}
	tabBar.addTab("完成", "finalize", finalize());
	el.append(tabBar.render());

	return el;

	/** @returns {DocumentFragment} */
	function background() {
		const el = new DocumentFragment();
		let options = new App.UI.OptionsGroup();
		let option;

		options.addOption("本名", "birthName", actor).showTextBox();
		options.addOption("奴隶名", "slaveName", actor).showTextBox();
		options.addOption("本姓", "birthSurname", actor).showTextBox();
		options.addOption("奴隶姓", "slaveSurname", actor).showTextBox({forceString: true});

		if (player) {
			options.addOption("头衔", "title", actor)
				.addValue("男性", 1).on()
				.addValue("女性", 0).off();
		}

		if (!tankSlave) {
			options.addOption("年龄", "actualAge", actor).showTextBox();
			options.addOption("生理年龄", "physicalAge", actor).showTextBox();
			options.addOption("外观年龄", "visualAge", actor).showTextBox();
			options.addOption("卵巢年龄", "ovaryAge", actor).showTextBox();
			options.addOption("年龄植入体", "ageImplant", actor)
				.addValue("已安装", 1).on()
				.addValue("未安装", 0).off();
			options.addOption("距生日的周数", "birthWeek", actor).showTextBox();
		}

		if (slave) {
			const {him} = getPronouns(actor);
			option = options.addOption("职业", "career", actor).showTextBox();
			/** @type {Array<string>} */
			let careers;
			let text;
			if (actor.actualAge < 16) {
				text = "非常年轻";
				careers = App.Data.Careers.General.veryYoung;
			} else {
				if (V.AgePenalty === 1) {
					if (actor.actualAge <= 24) {
						text = "young";
						careers = App.Data.Careers.General.young;
					} else if (actor.intelligenceImplant >= 15) {
						text = "educated";
						careers = App.Data.Careers.General.educated;
					} else {
						text = "uneducated";
						careers = App.Data.Careers.General.uneducated;
					}
				} else {
					if (actor.intelligenceImplant >= 15) {
						text = "educated";
						careers = App.Data.Careers.General.educated;
					} else if (actor.actualAge <= 24) {
						text = "young";
						careers = App.Data.Careers.General.young;
					} else {
						text = "uneducated";
						careers = App.Data.Careers.General.uneducated;
					}
				}
			}
			careers = careers.filter(App.StartingGirls.careerBonusFilters.get(App.StartingGirls.careerFilter));
			const niceCareers = new Map();
			for (const career of careers) {
				const nice = capFirstChar(App.Utils.removeArticles(career));
				niceCareers.set(nice, career);
			}
			for (const career of [...niceCareers.keys()].sort()) {
				option.addValue(career, niceCareers.get(career));
			}
			const optionComment = ` 可用的职业取决于年龄和教育。目前影响最大的是 ${him} 身为 ${text}。`;
			option.addComment(App.UI.DOM.combineNodes(App.StartingGirls.makeCareerFilterPulldown(), optionComment)).pulldown();

			const indenture = {active: slave.indenture > -1};
			options.addOption("法律身份", "active", indenture)
				.addValue("奴隶", false, () => {
					slave.indenture = -1;
					slave.indentureRestrictions = 0;
				})
				.addValue("契约仆役", true, () => {
					slave.indenture = 52;
				});
			if (slave.indenture > -1) {
				options.addOption("剩余周数", "indenture", actor).showTextBox();

				options.addOption("契约限制", "indentureRestrictions", actor)
					.addValueList([["无", 0], ["保护性", 1], ["限制性", 2]]);
			}
			options.addOption("拥有起始周", "weekAcquired", actor).showTextBox();
			options.addOption("可招募家人", "canRecruit", actor)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
		} else if (player) {
			options.addOption("前职业", "career", actor)
				.addValueList([
					["大量金钱", "wealth"],
					["投资者", "capitalist"],
					["雇佣兵", "mercenary"],
					["奴隶贩子", "slaver"],
					["工程师", "engineer"],
					["医生", "medicine"],
					["名人", "celebrity"],
					["护卫", "escort"],
					["仆人", "servant"],
					["帮派成员", "gang"],
					["臭名昭著的黑客", "BlackHat"],

					["信托基金继承人", "trust fund"],
					["企业家", "entrepreneur"],
					["新兵", "recruit"],
					["slave overseer", "slave overseer"],
					["建筑工人", "construction"],
					["医疗助理", "medical assistant"],
					["rising star", "rising star"],
					["妓女", "prostitute"],
					["侍女", "handmaiden"],
					["小混混", "hoodlum"],
					["黑客", "hacker"],

					["rich kid", "rich kid"],
					["商贾子弟", "business kid"],
					["child soldier", "child soldier"],
					["奴隶看管人", "slave tender"],
					["工地帮工", "worksite helper"],
					["护士", "nurse"],
					["child star", "child star"],
					["雏妓", "child prostitute"],
					["child servant", "child servant"],
					["街头流浪儿", "street urchin"],
					["script kiddy", "script kiddy"],

					["生态建筑所有者", "arcology owner"],
				])
				.pulldown();

			options.addOption("你的来历", "rumor", actor)
				.addValueList([
					["财富", "wealth"],
					["勤勉", "diligence"],
					["武力", "force"],
					["社交工程", "social engineering"],
					["运气", "luck"],
				]);
		}

		// move this
		// figure out how to apply App.Data.StartingGirlsNonNumericPresets.genes
		options.addOption("基因", "genes", actor)
			.addValueList([["男性", "XY"], ["女性", "XX"]]);

		if (slave || citizen) {
			option = options.addOption("声望", "prestige", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.prestige, true);
			options.addOption("声望描述", "prestigeDesc", actor).showTextBox({forceString: true});
		}

		if (!tankSlave) {
			options.addOption(`国籍`, "nationality", actor).showTextBox()
				.addValueList(App.Data.misc.nationalityChoices)
				.pulldown();
		}

		options.addOption(`原种族`, "origRace", actor)
			.showTextBox().pulldown()
			.addValueList(Array.from(App.Data.misc.filterRaces, (k => [k[1], k[0]])));
		options.addOption(`当前种族`, "race", actor)
			.showTextBox().pulldown()
			.addComment("如果与原种族不同，实体将被描述为经过手术改造。")
			.addValueList(Array.from(App.Data.misc.filterRaces, (k => [k[1], k[0]])));

		if (player) {
			options.addOption("传闻：接受阴茎", "penetrative", player.badRumors)
				.addValue("无", 0).off().showTextBox();
			options.addOption("传闻：不希望的生育", "birth", player.badRumors)
				.addValue("无", 0).off().showTextBox();
			options.addOption("传闻：示弱", "weakness", player.badRumors)
				.addValue("无", 0).off().showTextBox();

			App.UI.Player.refreshmentChoice(options, true);
		}

		if (slave) {
			const origin = App.StartingGirls.playerOrigin(slave).preview;
			options.addOption("出身故事", "origin", actor)
				.customButton("Customize", () => App.StartingGirls.playerOrigin(slave).apply(), "")
				.showTextBox({forceString: true})
				.addComment(origin === "" ? "没有可选来源" : pronounsForSlaveProp(actor, origin));
		}

		if (!player && !tankSlave) {
			options.addOption("描述", "desc", actor.custom).showTextBox({large: true})
				.addComment("使用完整、首字母大写并带标点符号的句子。");
			options.addOption("标签", "label", actor.custom).showTextBox().addComment("使用简短短语");
		}
		if (!tankSlave) {
			if (V.imageChoice === 4 || V.imageChoice === 6) {
				options.addOption("美术种子", "artSeed", actor.natural).showTextBox({large: true})
					.customButton("Randomize", () => actor.natural.artSeed = random(0, 10 ** 14), "")
					.addComment(`WebGL 和 AI 艺术渲染器使用艺术种子来设置次要的面部和身体参数。如果你不喜欢这个奴隶的外貌，可以更改它。`);
			}
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function physical() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;

		option = options.addOption(`自然肤色`, "origSkin", actor).showTextBox().pulldown();
		const naturalSkins = actor.race === "catgirl" ? App.Medicine.Modification.catgirlNaturalSkins : App.Medicine.Modification.naturalSkins;
		for (const skin of naturalSkins) {
			option.addValue(capFirstChar(skin), skin);
		}

		option = options.addOption(`自然发色`, "origHColor", actor)
			.showTextBox();
		for (const color of App.Medicine.Modification.Color.Primary) {
			option.addValue(capFirstChar(color.value), color.value);
		}
		option.pulldown()
			.addComment("通用发型选项请使用沙龙。");
		options.addOption("秃头", "bald", actor)
			.addValue("不", 0).off()
			.addValue("是", 1).on();

		if (!infant && !tankSlave) {
			option = options.addOption("状况", "condition", actor.health)
				.addValueList([["不健康", -40], ["健康", 0], ["非常健康", 40], ["极其健康", 80], ["异常健康", 100]])
				.showTextBox();
			options.addOption("短期损伤", "shortDamage", actor.health).showTextBox();
			options.addOption("长期损伤", "longDamage", actor.health).showTextBox();
			options.addOption("疾病", "illness", actor.health)
				.addValueList([
					["未患病", 0],
					["身体略有不适", 1],
					["轻微疾病", 2],
					["患病", 3],
					["重病", 4],
					["危重疾病", 5],
				]);
			options.addOption("疲劳", "tired", actor.health).showTextBox();
		}
		options.addOption("早产", "premature", actor)
			.addValue("不", 0).off()
			.addValue("是", 1).on();
		options.addOption("催情药成瘾", "addict", actor).showTextBox();
		options.addOption("化学物质蓄积", "chem", actor).showTextBox();
		if (player) {
			options.addOption("身体损伤", "physicalImpairment", actor)
				.addValueList([
					["无", 0],
					["行动受阻", 1],
					["残疾", 2],
				]);
			options.addOption("严重损伤", "criticalDamage", actor)
				.addValue("无", 0)
				.showTextBox();
			options.addOption("重伤", "majorInjury", actor).showTextBox();
		}
		if (!infant && !tankSlave && !player) {
			options.addOption("轻伤", "minorInjury", actor)
				.addValueList([
					["无", 0],
					["眼部淤青", "black eye"],
					["唇部裂伤", "bruise"],
					["唇部裂伤", "split lip"],
				]);
		}
		if (player) { // this could be applied to all in the future
			options.addOption("消化系统", "digestiveSystem", actor)
				.addValueList([
					["正常", "normal"],
					["萎缩", "atrophied"],
				]);
		}
		options.addOption("近亲繁殖", "inbreedingCoeff", actor).showTextBox();
		options.addOption("激素平衡", "hormoneBalance", actor)
			.addValueList([
				["极度男性化", -400],
				["极其男性化", -300],
				["高度男性化", -200],
				["非常男性化", -100],
				["男性", -20],
				["中性", 0],
				["女性", 20],
				["非常女性化", 100],
				["高度女性化", 200],
				["极其女性化", 300],
				["极度女性化", 400],
			])
			.showTextBox().pulldown();

		options.addOption(`自然成年身高：${heightToEitherUnit(actor.natural.height)}`, "height", actor.natural).showTextBox({unit: "cm"})
			.addRange(145, 150, "<", "Petite")
			.addRange(155, 160, "<", "Short")
			.addRange(165, 170, "<", "Average")
			.addRange(180, 185, "<", "Tall")
			.addRange(190, 185, ">=", "非常高");
		option = options.addCustomOption(`自然成年平均身高为 ${heightToEitherUnit(Height.mean(actor.nationality, actor.race, actor.genes, 20))}`)
			.addButton(
				"使平均",
				() => resyncSlaveHeight(actor),
				""
			);
		if (actor.geneticQuirks.dwarfism === 2) {
			option.addButton(
				"创建矮人",
				() => actor.natural.height = Height.random(actor, {limitMult: [-4, -1], spread: 0.15}),
				""
			);
		}
		if (actor.geneticQuirks.gigantism === 2) {
			option.addButton(
				"创建巨人",
				() => actor.natural.height = Height.random(actor, {limitMult: [3, 10], spread: 0.15}),
				""
			);
		}
		if (!infant) {
			options.addOption(`当前身高：${heightToEitherUnit(actor.height)}`, "height", actor).showTextBox({unit: "cm"})
				.addRange(Height.forAge(145, actor), Height.forAge(150, actor), "<", `体型偏小`)
				.addRange(Height.forAge(155, actor), Height.forAge(160, actor), "<", "体型偏矮")
				.addRange(Height.forAge(165, actor), Height.forAge(170, actor), "<", "体型适中")
				.addRange(Height.forAge(180, actor), Height.forAge(185, actor), "<", "体型偏高")
				.addRange(Height.forAge(190, actor), Height.forAge(185, actor), ">=", "年龄相称的身高");
			options.addCustomOption(`${actor.physicalAge} 岁者的平均身高为 ${heightToEitherUnit(Height.mean(actor))}`)
				.addButton(
					"根据成年身高按年龄缩放",
					() => actor.height = Height.forAge(actor.natural.height, actor),
					""
				);
		}
		if (!infant && !child && !tankSlave) {
			options.addOption("身高植入物", "heightImplant", actor)
				.addValueList([
					["-10 厘米", -1],
					["无", 0],
					["+10 厘米", 1],
				]);
		}
		option = options.addOption("体重", "weight", actor);
		App.StartingGirls.addSet(option, App.Data.StartingGirls.weight, true);
		if (!infant) {
			option = options.addOption("肌肉", "muscles", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.muscles, true);
			option = options.addOption("腰围", "waist", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.waist, true);
		}

		if (!infant && !child && !tankSlave) {
			if (V.seeExtreme === 1) {
				option = options.addOption("假肢接口", "PLimb", actor);
				option.addValueList([
					["无", 0],
					["基础", 1],
					["高级", 2],
				]);
				if (slave) {
					option.addValue("四足", 3);
				}
				for (const limb of ["arm", "leg"]) {
					for (const side of ["left", "right"]) {
						if (actor[limb][side]) {
							option = options.addOption(`${capFirstChar(side)} ${limb}：存在`, "type", actor[limb][side]);
							option.addValue("自然", 1);
							option.customButton("Amputate",
								() => {
									actor[limb][side] = null;
								},
								""
							);
							if (actor.PLimb.isBetween(0, 3)) {
								option.addValueList([
									["简易义肢", 2],
									["高级：性", 3],
									["高级：美容", 4],
									["高级：战斗", 5],
								]);
							}
							if (actor.PLimb.isBetween(1, 3)) {
								option.addValue("赛博格", 6);
							}
							if (actor.PLimb === 3) {
								option.addValueList([
									["猫科：结构", 7],
									["犬科：结构", 8],
									["猫科：战斗", 9],
									["犬科：战斗", 10],
								]);
							}
						} else {
							options.addCustomOption(`${capFirstChar(side)} ${limb}：已截肢`)
								.addButton("Restore",
									() => {
										if (limb === "arm") {
											actor[limb][side] = new App.Entity.ArmState();
										} else {
											actor[limb][side] = new App.Entity.LegState();
										}
									},
									""
								);
						}
					}
				}
			}
			options.addOption("义尾接口", "PTail", actor)
				.addValue("无", 0).off().addCallback(()=>{
					actor.tail = "none";
					actor.tailShape = "none";
				})
				.addValue("已安装", 1).on();
			if (actor.PTail) {
				options.addOption("尾巴用途", "tail", actor)
					.addValueList([
						["无", "none"],
						["模块化", "mod"],
						["性", "sex"],
						["战斗", "combat"],
						["毒刺", "stinger"],
					]);
				options.addOption("尾巴形状", "tailShape", actor)
					.addValueList([
						["无", "none"],
						["猫", "cat"],
						["豹", "leopard"],
						["虎", "tiger"],
						["美洲豹", "jaguar"],
						["狮子", "lion"],
						["狗", "dog"],
						["狼", "wolf"],
						["胡狼", "jackal"],
						["狐狸", "fox"],
						["九尾狐", "kitsune"],
						["狸猫", "tanuki"],
						["浣熊", "raccoon"],
						["兔子", "rabbit"],
						["松鼠", "squirrel"],
						["马", "horse"],
						["鸟", "bird"],
						["凤凰", "phoenix"],
						["孔雀", "peacock"],
						["渡鸦", "raven"],
						["天鹅", "swan"],
						["绵羊", "sheep"],
						["奶牛", "cow"],
						["瞪羚", "gazelle"],
						["鹿", "deer"],
						["魅魔", "succubus"],
						["龙", "dragon"],
					]);
				options.addOption("尾巴颜色", "tailColor", actor)
					.addValue (`与主要发色相符（${actor.hColor}）`, actor.hColor)
					.addValue("白色", "white").off();
			}
			options.addOption("义体背部接口", "PBack", actor)
				.addValue("无", 0).off().addCallback(()=>{
					actor.appendages = "none";
					actor.wingsShape = "none";
				})
				.addValue("已安装", 1).on();
			if (actor.PBack) {
				options.addOption("附肢类型", "appendages", actor)
					.addValueList([
						["无", "none"],
						["模块化", "mod"],
						["飞行", "flight"],
						["性", "sex"],
						["战斗：猎鹰", "falcon"],
						["战斗：蛛形", "arachnid"],
						["战斗：海怪", "kraken"],
					]);

				options.addOption("翅膀形状", "wingsShape", actor)
					.addValueList([
						["无", "none"],
						["天使", "angel"],
						["炽天使", "seraph"],
						["恶魔", "demon"],
						["龙", "dragon"],
						["凤凰", "phoenix"],
						["鸟", "bird"],
						["仙子", "fairy"],
						["蝴蝶", "butterfly"],
						["飞蛾", "moth"],
						["昆虫", "insect"],
						["邪恶", "evil"],
					]);
				options.addOption("附肢颜色", "appendagesColor", actor)
					.addValue (`与主要发色相符（${actor.hColor}）`, actor.hColor)
					.addValue("白色", "white").off();
			}
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function face() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;

		option = options.addOption("脸型", "faceShape", actor);
		for (const [key, shape] of App.Medicine.Modification.faceShape) {
			if (shape.hasOwnProperty("requirements") && !shape.requirements) {
				continue;
			}
			option.addValue(capFirstChar(key), key);
		}
		option = options.addOption("面部吸引力", "face", actor);
		App.StartingGirls.addSet(option, App.Data.StartingGirls.face, true);
		if (!infant && !tankSlave) {
			options.addOption("面部植入物", "faceImplant", actor)
				.addValueList([
					["无", 0],
					["细微改善", 15],
					["明显改动", 35],
					["大幅改造", 65],
					["恐怖谷", 100],
				])
				.showTextBox();
		}
		option = options.addOption("自然瞳色", "origColor", actor.eye)
			.showTextBox();
		for (const color of App.Medicine.Modification.eyeColor.map(color => color.value)) {
			option.addValue(capFirstChar(color), color);
		}
		option.addGlobalCallback(() => resetEyeColor(actor))
			.pulldown();

		if (!tankSlave && !infant) {
			/** @type {("left"|"right")[]} */
			const sides = ["left", "right"];
			for (const side of sides) {
				if (actor.eye[side]) { // has eye
					let option = options.addOption(`${capFirstChar(side)} 视力`, "vision", actor.eye[side]);
					option.addValueList([["正常", 2], ["近视", 1]]);
					if (V.seeExtreme === 1) {
						option.addValue("失明", 0);
					} else {
						if (actor.eye[side].vision === 0) {
							actor.eye[side].vision = 2;
						}
					}
					if (!child) {
						option = options.addOption(`${capFirstChar(side)} 眼睛类型`, "type", actor.eye[side])
							.addValueList([
								["正常", 1, () => eyeSurgery(actor, side, "normal")],
								["玻璃", 2, () => eyeSurgery(actor, side, "glass")],
							]);
						option.addValue("赛博格", 3, () => eyeSurgery(actor, side, "cybernetic"));
						if (V.seeExtreme === 1) {
							option.customButton("移除眼睛", () => eyeSurgery(actor, side, "remove"), "");
						}
					}
					option = options.addOption(`${capFirstChar(side)} 瞳孔形状`, "pupil", actor.eye[side])
						.showTextBox();
					for (const color of App.Medicine.Modification.eyeShape.map(shape => shape.value)) {
						option.addValue(capFirstChar(color), color);
					}
					option.pulldown();

					option = options.addOption(`${capFirstChar(side)} 巩膜颜色`, "sclera", actor.eye[side])
						.showTextBox();
					for (const color of App.Medicine.Modification.eyeColor.map(color => color.value)) {
						option.addValue(capFirstChar(color), color);
					}
					option.pulldown();
				} else {
					option = options.addCustomOption(`缺少 ${side} 只眼睛`)
						.addButton("恢复自然", () => eyeSurgery(actor, side, "normal"));
					if (cheat) {
						option.addButton("Cybernetic", () => eyeSurgery(actor, side, "cybernetic"));
					}
				}
			}
		}
		if (!infant && !tankSlave) { // This needs to have natural variants figured out. Right now I am considering them surgical only.
			options.addOption("角", "horn", actor)
				.addValueList([
					["无", "none"],
					["魅魔", "curved succubus horns"],
					["后掠式", "backswept horns"],
					["奶牛", "cow horns"],
					["鬼", "one long oni horn"],
					["鬼 x2", "two long oni horns"],
					["小号", "small horns"],
				]);
			options.addOption("角颜色", "hornColor", actor)
				.addValue (`与主要发色相符（${actor.hColor}）`, actor.hColor)
				.addComment(`沙龙标签页中提供更丰富的染色选项，只要这里未选择无毛即可`);

			options.addOption("耳形", "earShape", actor)
				.addValueList([
					["正常", "normal"],
					["耳洞", "holes"],
					["无/平滑", "none"],
					["受损", "damaged"],
					["尖形", "pointy"],
					["精灵式", "elven"],
					["兽人式", "orcish"],
					["奶牛", "cow"],
					["绵羊", "sheep"],
					["瞪羚", "gazelle"],
					["鹿", "deer"],
					["鸟", "bird"],
					["龙", "dragon"],
				]);

			options.addOption("顶部耳朵", "earT", actor)
				.addValueList([
					["无", "none"],
					["猫", "cat"],
					["豹", "leopard"],
					["虎", "tiger"],
					["美洲豹", "jaguar"],
					["狮子", "lion"],
					["狗", "dog"],
					["狼", "wolf"],
					["胡狼", "jackal"],
					["狐狸", "fox"],
					["浣熊", "raccoon"],
					["兔子", "rabbit"],
					["松鼠", "squirrel"],
					["马", "horse"],
				]);
			options.addOption("顶部耳朵颜色", "earTColor", actor)
				.addValue (`与主要发色相符（${actor.hColor}）`, actor.hColor)
				.addValue("无毛", "hairless").off()
				.addComment(`沙龙标签页中提供更丰富的染色选项，只要这里未选择无毛即可`);
		}

		if (!infant && !tankSlave) {
			option = options.addOption("听力", "hears", actor);
			option.addValueList([["正常", 0], ["重听", -1]]);
			if (V.seeExtreme === 1) {
				option.addValue("失聪", -2);
			} else if (actor.hears === -2) {
				actor.hears = -1;
			}
			options.addOption("耳朵植入物", "earImplant", actor)
				.addValue("已植入", 1).on()
				.addValue("无", 0).off();
		}

		if (!infant && !tankSlave) {
			option = options.addOption("嘴唇", "lips", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.lips, true);
			options.addOption("嘴唇植入物", "lipsImplant", actor)
				.addValueList([
					["无", 0],
					["正常", 10],
					["大", 20],
					["巨大", 30],
				]).showTextBox();
		}

		option = options.addOption("声音", "voice", actor);
		option.addValue("无声", 0);
		if (!infant) {
			option.addValueList([["低沉", 1], ["正常", 2]]);
		}
		option.addValue("高亢", 3);
		if (!infant && !tankSlave) {
			options.addOption("声音植入体", "voiceImplant", actor)
				.addValueList([
					["无", 0],
					["更高", 1],
					["更低", -1],
				]);
		}
		if (!infant && !tankSlave) {
			options.addOption("电子喉", "electrolarynx", actor)
				.addValue("无", 0).off()
				.addValue("已安装", 1).on();
		}

		if (!tankSlave && !infant && !player) {
			if (actor.voice !== 0) {
				options.addOption(V.language, "accent", actor)
					.addValueList([
						["无口音", 0],
						[`好听的${aNational(actor.nationality)}口音`, 1],
						[`浓重的${aNational(actor.nationality)}口音`, 2],
						["不流利", 3]
					]);
			}
		}

		if (V.seeExtreme === 1) {
			options.addOption("嗅觉能力", "smells", actor)
				.addValueList([["正常", 0], ["无", -1]]);

			options.addOption("味觉能力", "tastes", actor)
				.addValueList([["正常", 0], ["无", -1]]);
		}

		if (!infant && !tankSlave) {
			option = options.addOption("牙齿", "teeth", actor)
				.addValueList([
					["歪斜", "crooked"],
					["有缝隙", "gapped"],
					["牙套", "straightening braces"]
				]);

			if (actor.physicalAge >= 12) {
				option.addValue("整齐", "normal");
			} else if (actor.physicalAge >= 6) {
				option.addValue("成年与儿童混合", "mixed");
			} else {
				option.addValue("婴儿", "baby");
			}
			option.addValueList([
				["尖形", "pointy"],
				["尖牙", "fangs"],
				["尖牙", "fang"],
				["美容牙套", "cosmetic braces"],
				["可移除", "removable"]
			]);
		}
		options.addOption("印记", "markings", actor)
			.addValueList([
				["无", "none"],
				["beauty mark", "beauty mark"],
				["胎记", "birthmark"],
				["雀斑", "freckles"],
				["密集雀斑", "heavily freckled"]
			]);

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function upper() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;

		options.addOption("乳房", "boobs", actor).showTextBox({unit: "CCs"})
			.addRange(200, 200, "<=", "平坦（AA杯）")
			.addRange(300, 300, "<=", "小（A杯）")
			.addRange(400, 400, "<=", "中等（B杯）")
			.addRange(500, 500, "<=", "健康（C杯）")
			.addRange(800, 800, "<=", "大型（DD杯）")
			.addRange(1200, 1200, "<=", "非常大（G杯）")
			.addRange(2050, 2050, "<=", "巨大（K杯）")
			.addRange(3950, 3950, "<=", "巨大无比（Q杯）")
			.addRange(6000, 6000, "<=", "Monstrous")
			.addRange(8000, 6000, ">", "科学实验");

		options.addOption("遗传乳房大小", "boobs", actor.natural).showTextBox({unit: "CCs"})
			.addRange(200, 200, "<=", "平坦（AA杯）")
			.addRange(300, 300, "<=", "小（A杯）")
			.addRange(400, 400, "<=", "中等（B杯）")
			.addRange(500, 500, "<=", "健康（C杯）")
			.addRange(800, 800, "<=", "大型（DD杯）")
			.addRange(1200, 1200, "<=", "非常大（G杯）")
			.addRange(2050, 2050, "<=", "巨大（K杯）")
			.addRange(3950, 3950, "<=", "巨大无比（Q杯）")
			.addRange(6000, 6000, "<=", "Monstrous")
			.addRange(8000, 6000, ">", "科学实验");

		if (!infant && !tankSlave) {
			options.addOption("乳房植入物类型", "boobsImplantType", actor)
				.addValueList([
					["无", "none", () => actor.boobsImplant = 0],
					["正常", "normal", () => actor.boobsImplant = actor.boobsImplant || 200],
					["字符串", "string", () => actor.boobsImplant = actor.boobsImplant || 200],
					["可填充", "fillable", () => actor.boobsImplant = actor.boobsImplant || 200],
					["高级可填充", "高级可填充", () => actor.boobsImplant = actor.boobsImplant || 200],
					["超级可填充", "超可填充", () => actor.boobsImplant = actor.boobsImplant || 200],
				]);

			if (actor.boobsImplantType !== "none") {
				options.addOption("乳房植入物体积", "boobsImplant", actor).showTextBox({unit: "CCs"})
					.addValue("无", 0)
					.addRange(200, 200, "<=", "平坦（AA杯）")
					.addRange(300, 300, "<=", "小（A杯）")
					.addRange(400, 400, "<=", "中等（B杯）")
					.addRange(500, 500, "<=", "健康（C杯）")
					.addRange(800, 800, "<=", "大型（DD杯）")
					.addRange(1200, 1200, "<=", "非常大（G杯）")
					.addRange(2050, 2050, "<=", "巨大（K杯）")
					.addRange(3950, 3950, "<=", "巨大无比（Q杯）")
					.addRange(6000, 6000, "<=", "Monstrous")
					.addRange(8000, 6000, ">", "科学实验")
					.addGlobalCallback(() => actor.boobs = Math.max(actor.boobs, actor.boobsImplant))
					.addComment(`增加乳房体积以产生最终的乳房尺寸。`);
			}
			options.addOption("支撑性乳房网片", "breastMesh", actor)
				.addValue("无", 0).off()
				.addValue("已安装", 1).on();
		}

		option = options.addOption("自然形状", "boobShape", actor)
			.addValueList([
				["正常", "normal"],
				["挺拔", "perky"],
				["下垂", "saggy"],
				["鱼雷形", "torpedo-shaped"],
				["朝下", "downward-facing"],
				["间距宽", "wide-set"],
			]);
		// this could be gated with infant and tankSlave, but should be impossible already due to implants being blocked.
		if (actor.boobsImplant / actor.boobs >= 0.90) {
			option.addValue("球形", "spherical");
		}

		option = options.addOption("泌乳", "lactation", actor);
		if (!infant && !tankSlave) {
			option.addValue("人工", 2, () => actor.lactationDuration = 2);
		}
		option.addValue("自然", 1, () => actor.lactationDuration = 2);
		option.addValue("无", 0);

		options.addOption("泌乳适应", "lactationAdaptation", actor).showTextBox();
		if (!tankSlave) {
			options.addOption("泌乳诱导", "induceLactation", actor).showTextBox();
		}

		option = options.addOption("乳头", "nipples", actor);
		option.addValueList([
			["巨大", "huge"],
			["肿胀", "puffy"],
			["内陷", "inverted"],
			["partially inverted", "partially inverted"],
			["极小", "tiny"],
			["可爱", "cute"],
		]);
		if (!infant && !tankSlave) {
			option.addValue("可插入", "fuckable");
		}
		if (actor.boobsImplant / actor.boobs >= 0.90) {
			option.addValue("扁平", "flat");
		}

		options.addOption("乳晕", "areolae", actor)
			.addValueList([["正常", 0], ["大", 1], ["宽", 2], ["巨大", 3], ["巨大", 4]]);
		if (!infant) {
			options.addOption("乳晕形状", "areolaeShape", actor)
				.addValueList([
					["正常", "circle"],
					["心形", "heart"],
					["星形", "star"]
				])
				.showTextBox();
		}

		if (!infant) {
			options.addOption("肩部", "shoulders", actor)
				.addValueList([["非常窄", -2], ["窄", -1], ["女性", 0], ["宽", 1], ["非常宽", 2]]);
		}
		if (!infant && !tankSlave) {
			options.addOption("肩部植入物", "shouldersImplant", actor)
				.addValueList([["严重收窄", -2], ["收窄", -1], ["未改造", 0], ["已加宽", 1], ["大幅加宽", 2]]);
		}

		options.addOption("腋毛", "underArmHStyle", actor)
			.addValueList([
				["无毛", "hairless"],
				["多毛", "bushy"]
			])
			.showTextBox();

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function lower() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;

		if (!infant) {
			options.addOption("腹部植入物", "bellyImplant", actor)
				.addValueList([
					["无植入物", -1],
					["已植入但未填充", 0],
					["看起来像怀孕初期", 1500],
					["看起来怀孕", 5000],
					["看起来孕肚巨大", 10000],
					["看起来足月", 15000],
					["怀孕到非人程度", 150000],
					["超级怀孕", 300000],
				]).showTextBox();
			if (actor.bellyImplant > 0) {
				options.addOption("植入物填充量", "bellyPain", actor)
					.addValueList([
						["无", 0],
						["可忍受", 1],
						["疼痛", 2]
					]);
			}
			if (actor.bellyImplant >= 0 || (actor.ovaries === 0 && actor.mpreg === 0)) {
				option = options.addOption("植入物加注器", "cervixImplant", actor);
				option.addValue("无", 0);
				if (actor.vagina >= 0) {
					option.addValue("阴道", 1);
				}
				option.addValue("肛门", 2);
				if (actor.vagina >= 0) {
					option.addValue("二者", 3);
				}
			}
			if (actor.cervixImplant > 0) {
				options.addOption("植入喂食分配系统", "cervixImplantTubing", actor)
					.addValue("无", 0).off()
					.addValue("已安装", 1).on();
			}
		}
		if (!infant && !tankSlave) {
			options.addOption("腹部液体", "bellyFluid", actor).showTextBox({unit: "MLs"})
				.addValue("空", 0)
				.addRange(100, 100, "<=", "Bloated")
				.addRange(2000, 2000, "<=", "明显膨胀")
				.addRange(5000, 5000, "<=", "非常饱胀")
				.addRange(10000, 10000, "<=", "胀到爆开");
			options.addOption("腹部下垂", "bellySag", actor).showTextBox();
			if (V.seePreg) {
				options.addOption("因怀孕而腹部下垂", "bellySag", actor).showTextBox();
			}
		}
		if (slave) {
			options.addOption("内脏破裂", "burst", actor)
				.addValue("正常", 0).off()
				.addValue("爆裂", 1).on();
		}

		if (!infant) {
			option = options.addOption("胯部", "hips", actor)
				.addValueList([["非常窄", -2], ["窄", -1], ["正常", 0], ["宽", 1], ["非常宽", 2]]);
		}
		if (!infant && !tankSlave) {
			option.addValue("异常宽阔", 3);
			options.addOption("胯部植入物", "hipsImplant", actor)
				.addValueList([["严重收窄", -2], ["收窄", -1], ["未改造", 0], ["已加宽", 1], ["大幅加宽", 2]]);
		}

		options.addOption("臀部", "butt", actor)
			.addValueList([["扁平", 0], ["小", 1], ["丰满", 2], ["大", 3], ["巨大", 4], ["巨大", 5], ["巨大", 6], ["巨大", 7]])
			.showTextBox();

		if (!infant && !tankSlave) {
			options.addOption("臀部植入物类型", "buttImplantType", actor)
				.addValueList([
					["无", "none"],
					["正常", "normal"],
					["字符串", "string"],
					["可填充", "fillable"],
					["advanced fillable", "advanced fillable"],
					["超级可填充", "hyper fillable"],
				]);

			options.addOption("臀部植入物尺寸", "buttImplant", actor).showTextBox()
				.addValue("无", 0)
				.addValue("植入物", 1)
				.addValue("大号植入物", 2)
				.addValue("可填充植入物", 3)
				.addRange(8, 8, "<=", "高级可填充植入物")
				.addRange(9, 9, ">=", "超可填充植入物");
		}

		if (!infant && !tankSlave) {
			const oldAnus = actor.anus;
			options.addOption("肛门", "anus", actor)
				.addValue("未开发", 0, () => {
					actor.analArea = 1;
				})
				.addValue("正常", 1, () => {
					actor.analArea = Math.clamp(actor.analArea + (1 - oldAnus), 1, 3);
				})
				.addValue("经验丰富", 2, () => {
					actor.analArea = Math.clamp(actor.analArea + (2 - oldAnus), 2, 4);
				})
				.addValue("洞开", 3, () => {
					actor.analArea = Math.clamp(actor.analArea + (3 - oldAnus), 3, 5);
				});

			if (actor.anus > 0) {
				let comment;
				if (actor.analArea <= actor.anus) {
					comment = "最近被撑大到了当前尺寸。";
				} else if (actor.analArea - actor.anus === 1) {
					comment = "已适应当前尺寸。";
				} else {
					comment = "非常广泛。";
				}
				options.addOption("肛门外表", "analArea", actor)
					.addValueList([
						["近期被撑大", actor.anus],
						["已适应当前尺寸", actor.anus + 1],
						["非常宽", actor.anus + 2],
					]).addComment(comment);
			}
		}

		option = options.addOption("阴道", "vagina", actor);
		option.addValue("无阴道", -1);
		option.addValue("未开发", 0);
		if (!infant && !tankSlave) {
			option.addValue("正常", 1);
			option.addValue("经验丰富", 2);
			option.addValue("洞开", 3);
			option.addValue("损毁", 10);
		}
		if (player) {
			options.addOption("再造阴道", "newVag", actor)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
		}

		if (actor.vagina > -1) {
			if (actor.dick === 0) {
				options.addOption("阴蒂", "clit", actor)
					.addValueList([["正常", 0],
						["大", 1],
						["巨大", 2],
						["巨大", 3],
						["巨大", 4],
						["那不是阴茎！", 5]
					]).showTextBox();

				option = options.addOption("阴蒂包皮", "foreskin", actor);
				if (V.seeCircumcision === 1) {
					if (!tankSlave) {
						option.addValue("已环切", 0);
					}
					option.addValue("未环切", actor.clit + 1);
				}
				option.showTextBox();
			}

			options.addOption("阴唇", "labia", actor)
				.addValueList([["正常", 0], ["大", 1], ["巨大", 2], ["巨大下垂", 3]]);

			options.addOption("阴道湿润度", "vaginaLube", actor)
				.addValueList([["干燥", 0], ["正常", 1], ["过多", 2]]);

			options.addOption("卵巢", "ovaries", actor)
				.addValue("是", 1).on()
				.addValue("不", 0).off();

			options.addOption("化学去势", "eggType", actor)
				.addValue("是", "sterile").on()
				.addValue("不", "human").off();
			// TODO: add animal eggs here
		}

		if (!infant && !tankSlave && V.seePreg) {
			options.addOption("肛门怀孕", "mpreg", actor)
				.addValue("已安装", 1).on()
				.addValue("不", 0).off();
		}

		options.addOption("青春期", "pubertyXX", actor)
			.addValue("青春期前", 0, () => {
				actor.pubertyAgeXX = V.fertilityAge;
				actor.belly = 0;
				actor.bellyPreg = 0;
				WombFlush(actor);
			}).addValue("青春期后", 1);
		options.addOption("女性青春期年龄", "pubertyAgeXX", actor).showTextBox();

		if (V.seePreg !== 0 && (actor.mpreg !== 0 || actor.ovaries !== 0) && !tankSlave && !infant) { // Incubating slaves are not permitted to get pregnant. Yet. Try not to think about what accelerating growth would do to a fetus. Infants need more support first.
			if (actor.pubertyXX === 1) {
				option = options.addOption("怀孕", "preg", actor);
				if (V.seeHyperPreg === 1) {
					option.addValue("胀得快要撑破", 43, () => {
						actor.pregType = 150;
						actor.pregWeek = 43;
						actor.pregKnown = 1;
						actor.contraceptives = 0;
						actor.belly = 2700000;
						actor.bellyPreg = 2700000;
						actor.pubertyXX = 1;
						actor.readyOva = 0;
					});
					if (actor.preg === 43) {
						option.addComment("极端超多胎妊娠！");
					}
				}
				option.addValue("完全填满", 42, () => {
					actor.pregType = 8;
					actor.pregWeek = 42;
					actor.pregKnown = 1;
					actor.contraceptives = 0;
					actor.belly = 120000;
					actor.bellyPreg = 120000;
					actor.pubertyXX = 1;
					actor.readyOva = 0;
				}).addValue("快要临盆", 40, () => {
					actor.pregType = 1;
					actor.pregWeek = 40;
					actor.pregKnown = 1;
					actor.contraceptives = 0;
					actor.belly = 15000;
					actor.bellyPreg = 15000;
					actor.pubertyXX = 1;
					actor.readyOva = 0;
				}).addValue("高级", 34, () => {
					actor.pregType = 1;
					actor.pregWeek = 34;
					actor.pregKnown = 1;
					actor.contraceptives = 0;
					actor.belly = 10000;
					actor.bellyPreg = 10000;
					actor.pubertyXX = 1;
					actor.readyOva = 0;
				}).addValue("显怀", 27, () => {
					actor.pregType = 1;
					actor.pregWeek = 27;
					actor.pregKnown = 1;
					actor.contraceptives = 0;
					actor.belly = 5000;
					actor.bellyPreg = 5000;
					actor.pubertyXX = 1;
					actor.readyOva = 0;
				}).addValue("早期", 12, () => {
					actor.pregType = 1;
					actor.pregWeek = 12;
					actor.pregKnown = 1;
					actor.contraceptives = 0;
					actor.belly = 100;
					actor.bellyPreg = 100;
					actor.pubertyXX = 1;
					actor.readyOva = 0;
				}).addValue("无", 0, () => {
					actor.pregType = 0;
					actor.belly = 0;
					actor.bellyPreg = 0;
					actor.pregSource = SID.GENERIC;
					actor.pregWeek = 0;
					actor.pregKnown = 0;
					actor.readyOva = 0;
					WombFlush(actor);
				}).addValue("不育", -2, () => {
					actor.pregType = 0;
					actor.belly = 0;
					actor.bellyPreg = 0;
					actor.pregSource = SID.GENERIC;
					actor.pregWeek = 0;
					actor.pregKnown = 0;
					actor.contraceptives = 0;
					actor.readyOva = 0;
					WombFlush(actor);
				}).addValue("已绝育", -3, () => {
					actor.pregType = 0;
					actor.belly = 0;
					actor.bellyPreg = 0;
					actor.pregSource = SID.GENERIC;
					actor.pregWeek = 0;
					actor.pregKnown = 0;
					actor.contraceptives = 0;
					actor.readyOva = 0;
					WombFlush(actor);
				});
				if (V.seeHyperPreg && V.seeExtreme && slave) {
					option.addValue("育母", 1, () => {
						actor.broodmother = 1;
						actor.broodmotherFetuses = 1;
						actor.pregType = 1;
						actor.pregWeek = 1;
						actor.pregKnown = 1;
						actor.contraceptives = 0;
						actor.belly = 0;
						actor.bellyPreg = 0;
						actor.pubertyXX = 1;
						actor.readyOva = 0;
					});
				}
				option.showTextBox();

				if (actor.preg === 0 && (cheat || V.policies.contraceptivesBan === 0)) {
					options.addOption("避孕药", "contraceptives", actor)
						.addValue("是", 1, () => {
							actor.pregType = 0;
							actor.belly = 0;
							actor.bellyPreg = 0;
							actor.pregSource = SID.GENERIC;
							actor.pregWeek = 0;
							actor.pregKnown = 0;
							actor.readyOva = 0;
							WombFlush(actor);
						}).on()
						.addValue("不", 0).off();
				}


				options.addOption("生育次数", "birthsTotal", actor.counter).showTextBox().addComment(`绝对出生总数，而不仅限于当前游戏内。`);
				if (V.seeHyperPreg && V.seeExtreme && actor.broodmother === 1) {
					options.addOption("每周生育的婴儿数", "broodmotherFetuses", actor).showTextBox();
				}
				options.addOption("妊娠适应", "pregAdaptation", actor).showTextBox();
			}
			if (V.seePreg !== 0 && canGetPregnant(actor, true, true)) {
				options.addOption("卵子已成熟待播种", "readyOva", actor).showTextBox()
					.addComment("设置下次怀孕的婴儿数量。");
			}
			if (player) {
				options.addOption("强制生育药物", "forcedFertDrugs", actor)
					.addValue("无", 0).off()
					.showTextBox();
			}

			if (!infant && !tankSlave) {
				if (actor.ovaries || actor.mpreg) {
					options.addOption("子宫植入物", "wombImplant", actor)
						.addValueList([
							["无", 0],
							["支持", "restraint"],
						]);
					options.addOption("卵子植入物", "ovaImplant", actor)
						.addValueList([
							["无", 0],
							["生育力", "fertility"],
							["同情", "sympathy"],
							["无性恋", "asexual"],
						]);
				}
			}
			App.Interact.ActorEdit.fetusFatherSelector(actor, options, cheat);
			App.Interact.ActorEdit.fetusCount(actor, options);

			options.addOption("繁殖印记", "breedingMark", actor)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
		} else if (actor.preg !== 0) {
			options.addOption("生育力", "preg", actor)
				.addValue("恢复生育力", 0);
		}
		if (V.seePreg !== 0 && actor.mpreg !== 0 && actor.ovaries !== 0 && V.debugMode) {
			options.addOption("生育意识", "fertKnown", actor)
				.addValue("是", 1).on()
				.addValue("不", 0).off();
			options.addOption("生育周期", "fertPeak", actor).showTextBox();
		}
		if (V.seePreg !== 0) {
			if (player) {
				options.addOption("孕期情绪波动", "pregMood", actor)
					.addValueList([
						["正常", 0],
						["母性", 1],
						["好斗", 2],
					]);
			}
		}


		if (V.seeDicks !== 0 || V.makeDicks === 1) {
			options.addOption("阴茎", "dick", actor)
				.addValue("无", 0)
				.addValue("极小", 1, () => actor.clit = 0)
				.addValue("小", 2, () => actor.clit = 0)
				.addValue("正常", 3, () => actor.clit = 0)
				.addValue("大", 4, () => actor.clit = 0)
				.addValue("巨大", 5, () => actor.clit = 0)
				.addValue("巨大", 6, () => actor.clit = 0)
				.addValue("更巨大", 7, () => actor.clit = 0)
				.addValue("巨大", 8, () => actor.clit = 0)
				.addValue("骇人巨大", 9, () => actor.clit = 0)
				.addValue("大麦克巨无霸", 10, () => actor.clit = 0)
				.pulldown().showTextBox();

			if (actor.dick > 0) {
				option = options.addOption("包皮", "foreskin", actor);
				if (V.seeCircumcision === 1 && !tankSlave) {
					option.addValue("已环切", 0);
				}
				option.addValueList([["极小", 1], ["小", 2], ["正常", 3], ["大", 4], ["巨大", 5]]);
				option.showTextBox();
			}

			options.addOption("睾丸", "balls", actor)
				.addValue("无", 0)
				.addValueList([["退化", 1],
					["小", 2],
					["正常", 3],
					["大", 4],
					["巨大", 5],
					["巨大", 6],
					["更巨大", 7],
					["巨大", 8],
					["骇人巨大", 9],
					["大麦克巨无霸", 10],
				]).pulldown().showTextBox();

			options.addOption("男性青春期年龄", "pubertyAgeXY", actor).showTextBox();

			options.addOption("阴囊", "scrotum", actor)
				.addValueList([
					["无", 0],
					["极小", 1],
					["小", 2],
					["正常", 3],
					["大", 4],
					["巨大", 5],
					["巨大", 6],
					["更巨大", 7],
					["巨大", 8],
					["骇人巨大", 9],
					["大麦克巨无霸", 10],
				]).pulldown().showTextBox();

			options.addOption("男性青春期", "pubertyXY", actor)
				.addValue("青春期前", 0, () => actor.pubertyAgeXY = V.potencyAge)
				.addValue("青春期后", 1);
			options.addOption("化学去势", "ballType", actor)
				.addValue("是", "sterile").on()
				.addValue("不", "human").off();
			// TODO: add animal balls here
			if (!tankSlave && !infant) {
				options.addOption("输精管结扎", "vasectomy", actor)
					.addValue("是", 1).on()
					.addValue("不", 0).off();
			}
			if (player) { // TODO:@franklygeorge implement this for slaves
				// You know what? Let's revise this before adding it here.
				// options.addOption("睾丸植入物", "ballsImplant", V.tempSlave).text.showTextBox();
			}
		}

		option = options.addOption("前列腺", "prostate", actor)
			.addValueList([
				["无前列腺", 0],
				["有前列腺", 1]
			]);
		if (!tankSlave && !infant) {
			option.addValueList([
				["前列腺过度活跃", 2],
				["过度活跃的改造前列腺", 3],
			]);
			options.addOption("前列腺植入物", "prostateImplant", actor)
				.addValueList([
					["无", 0],
					["刺激器", "stimulator"],
				]);
		}
		options.addOption("阴毛", "pubicHStyle", actor)
			.addValueList([
				["无毛", "hairless"],
				["多毛", "bushy"]
			])
			.showTextBox();

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function mental() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;

		option = options.addOption("智力", "intelligence", actor);
		App.StartingGirls.addSet(option, App.Data.StartingGirls.intelligence, true);

		if (!tankSlave && !infant) {
			option = options.addOption("教育", "intelligenceImplant", actor);
			option.addValueList([["未受教育", 0], ["受过教育", 15]]);
			if (!child) {
				option.addValue("受过良好教育", 30);
			}
		}

		if (!infant && !player) {
			option = options.addOption("忠诚", "devotion", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.devotion, true);
			option = options.addOption("信任", "trust", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.trust, true);
		}

		if (!infant && !tankSlave && !player) {
			options.addOption("恋物癖", "fetishKnown", actor)
				.addValue("未知", 0).off()
				.addValue("已知", 1).on();
		}
		if (!player) {
			const paraphilias = [SexualFlaw.ABUSIVE, SexualFlaw.ANALADDICT, SexualFlaw.ANIMALLOVER, SexualFlaw.ATTENTION, SexualFlaw.BREASTEXP,
				SexualFlaw.BREEDER, SexualFlaw.CUMADDICT, SexualFlaw.MALICIOUS, SexualFlaw.NEGLECT, SexualFlaw.NEGLECT];
			option = options.addOption("恋物癖", "fetish", actor)
				.addValueList([["无", "none"],
					["顺从", "submissive"],
					["支配", "dom"],
					["精液荡妇", "cumslut"],
					["羞辱", "humiliation"],
					["肛交荡妇", "buttslut"],
					["乳房", "boobs"],
					["怀孕", "pregnancy"],
					["施虐狂", "sadist"],
					["受虐狂", "masochist"]
				]);
			if (V.seeBestiality) {
				option.addValue("兽交", "bestiality");
			}
			if (V.seeExtreme === 1 && !infant && !child) {
				option.addValue("心智崩溃", "mindbroken", () => {
					actor.fetishStrength = 10;
					actor.sexualFlaw = "none";
					actor.sexualQuirk = "none";
					actor.behavioralFlaw = "none";
					actor.behavioralQuirk = "none";
				});
			}
			if (actor.fetish !== Fetish.NONE && actor.fetish !== Fetish.MINDBROKEN) {
				if (paraphilias.includes(actor.sexualFlaw) && (actor.sexualFlaw !== paraphiliaForFetish(actor.fetish) || actor.fetish !== fetishForParaphilia(actor.sexualFlaw))){
					option = options.addCustomOption("匹配癖好和偏执癖")
						.addButton("将癖好匹配到当前偏执癖", () => actor.fetish = fetishForParaphilia(actor.sexualFlaw))
						.addButton("将偏执癖匹配到当前癖好", () => actor.sexualFlaw = paraphiliaForFetish(actor.fetish))
						.addComment("角色的性癖与其性偏好不一致可能会导致奇怪的互动。");
				}
				option = options.addOption("性癖强度", "fetishStrength", actor);
				App.StartingGirls.addSet(option, App.Data.StartingGirls.fetishStrength, true);
			}
		}

		if (!infant && !tankSlave && !player) {
			options.addOption("性取向", "attrKnown", actor)
				.addValue("未知", 0).off()
				.addValue("已知", 1).on();
		}
		if (!infant && !player) {
			option = options.addOption("对男性的吸引力", "attrXY", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.attr, true);
			option = options.addOption("对女性的吸引力", "attrXX", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.attr, true);
		}
		if (!infant) {
			option = options.addOption("性欲", "energy", actor);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.energy, true);
			options.addOption("性需求", "need", actor).showTextBox();
		}
		if (player) {
			options.addOption("发情", "lusty", actor)
				.addValue("不", 0).off()
				.addValue("是！", 1).on();
		}

		if (actor.fetish !== Fetish.MINDBROKEN) {
			if (!infant && !player) {
				options.addOption("行为缺陷", "behavioralFlaw", actor)
					.addValueList([["无", "none"], ["傲慢", "arrogant"], ["刻薄", "bitchy"], ["古怪", "odd"], ["厌恶男性", "hates men"],
						["厌恶女性", "hates women"], ["厌食的", "anorexic"], ["暴食的", "gluttonous"], ["虔诚的", "devout"],
						["解放的", "liberated"]]);

				options.addOption("行为怪癖", "behavioralQuirk", actor)
					.addValueList([["无", "none"], ["自信的", "confident"], ["尖刻的", "cutting"], ["风趣的", "funny"],
						["喜爱男性", "adores men"], ["喜爱女性", "adores women"], ["缺乏安全感", "insecure"], ["健身", "fitness"],
						["罪孽深重", "sinful"], ["拥护者", "advocate"]]);

				options.addOption("性方面的缺陷", "sexualFlaw", actor)
					.addValueList([["无", "none"], ["讨厌口交", "hates oral"], ["讨厌肛交", "hates anal"],
						["讨厌插入", "hates penetration"], ["压抑的", "repressed"], ["羞怯的", "shamefast"], ["冷漠的", "apathetic"],
						["粗俗的", "crude"], ["爱评判的", "judgemental"], ["性理想主义", "idealistic"]]);

				options.addOption("性癖", "sexualFlaw", actor)
					.addValueList([["无", "none"], ["虐待倾向", "abusive"], ["肛交成瘾者", "anal addict"], ["兽交爱好者", "animal lover"],
						["求关注狂", "attention whore"], ["乳房增大", "breast growth"], ["生育者", "breeder"], ["精液成瘾者", "cum addict"],
						["恶意的", "malicious"], ["疏忽的", "neglectful"], ["自我厌恶", "self hating"]]);

				options.addOption("性怪癖", "sexualQuirk", actor)
					.addValueList([["无", "none"], ["口部", "gagfuck queen"], ["肛门", "painal queen"], ["插入", "strugglefuck queen"],
						["变态", "perverted"], ["挑逗", "tease"], ["体贴", "caring"], ["毫不退缩", "unflinching"], ["尺寸控", "size queen"],
						["浪漫", "romantic"]]);
			}
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function skills() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;

		if (!infant && !tankSlave) {
			option = options.addOption("口交", "oral", actor.skill);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
			option = options.addOption("阴道性交", "vaginal", actor.skill);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
			option = options.addOption("肛交", "anal", actor.skill);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
			option = options.addOption("插入式性交", "penetrative", actor.skill);
			if (!player) {
				App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
				option = options.addOption("卖淫", "whoring", actor.skill);
				App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
				option = options.addOption("娱乐", "entertainment", actor.skill);
				App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
			}
			option = options.addOption("战斗", "combat", actor.skill);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, true);
			if (slave) {
				options.addOption("作为女班长", "headGirl", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为招募者", "recruiter", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为保镖", "bodyguard", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为老鸨", "madam", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为DJ", "DJ", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为护士", "nurse", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为教师", "teacher", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为服务员", "attendant", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为女舍监", "matron", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为空姐", "stewardess", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为挤奶女工", "milkmaid", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为农民", "farmer", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为女看守", "wardeness", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为仆人", "servant", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为艺人", "entertainer", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("作为妓女", "whore", actor.skill)
					.addValue("无", 0).off().showTextBox();
			}
			if (player) {
				options.addOption("贸易", "trading", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("战争", "warfare", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("奴役", "slaving", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("工程", "engineering", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("医学", "medicine", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("黑客技术", "hacking", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("战斗", "fighting", actor.skill)
					.addValue("无", 0).off().showTextBox();
				options.addOption("使用精液龙头", "cumTap", actor.skill)
					.addValue("无", 0).off().showTextBox();
			}
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function stats() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();

		if (!infant && !tankSlave) {
			options.addOption("口交总次数", "oral", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("阴道性交总次数", "vaginal", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("肛交总次数", "anal", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("乳交总次数", "mammary", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("插入式性交总次数", "penetrative", actor.counter)
				.addValue("无", 0).off().showTextBox();
			if (!player) {
				options.addOption("公开使用次数", "publicUse", actor.counter)
					.addValue("无", 0).off().showTextBox();
			}
		}
		if (slave || citizen) {
			if (V.seeBestiality) {
				options.addOption("兽交", "bestiality", actor.counter)
					.addValue("无", 0).off().showTextBox();
			}
		}
		if (!tankSlave) {
			options.addOption("产奶总量", "milk", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精液总量", "cum", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (slave || citizen) {
			options.addOption("角斗场胜利", "pitWins", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("角斗场失败", "pitLosses", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("角斗场击杀", "pitKills", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (!tankSlave && !player) {
			options.addOption("生育次数", "births", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (!tankSlave) {
			options.addOption("出生总数", "birthsTotal", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("分娩次数", "laborCount", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("流产次数", "miscarriages", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (!tankSlave && !infant) {
			options.addOption("堕胎次数", "abortions", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (player) {
			options.addOption("精英婴儿", "birthElite", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("主人的婴儿", "birthMaster", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("奴隶婴儿", "birthDegenerate", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("卖淫所生婴儿", "birthClient", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("生态城业主的婴儿", "birthArcOwner", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("公民婴儿", "birthCitizen", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("扶她姐妹的婴儿", "birthFutaSis", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("自体乱伦婴儿", "birthSelf", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("试管婴儿", "birthLab", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("强奸所生婴儿", "birthRape", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("其他婴儿", "birthOther", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		options.addOption("奴隶所生的孩子", "slavesFathered", actor.counter)
			.addValue("无", 0).off().showTextBox();
		if (!player) {
			options.addOption("玩家所生的孩子", "PCChildrenFathered", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		options.addOption("被授孕的奴隶", "slavesKnockedUp", actor.counter)
			.addValue("无", 0).off().showTextBox();
		if (!player) {
			options.addOption("玩家授孕次数", "PCKnockedUp", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (!tankSlave && !player) {
			if (!infant && !child) {
				options.addOption("被玩家配种次数", "timesBred", actor.counter)
					.addValue("无", 0).off().showTextBox();
			}
			options.addOption("玩家所怀的孩子", "PCChildrenBeared", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (!tankSlave && !infant) {
			options.addOption("修复处女膜次数", "reHymen", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (player) {
			options.addOption("储存的精液", "storedCum", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("被强奸次数", "raped", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精英事件 1", "moves", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精英事件 2", "quick", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精英事件 3", "crazy", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精英事件 4", "virgin", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精英事件 5", "futa", actor.counter)
				.addValue("无", 0).off().showTextBox();
			options.addOption("精英事件 6", "preggo", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}
		if (slave) {
			options.addOption("已加星的随机奴隶事件", "events", actor.counter)
				.addValue("无", 0).off().showTextBox();
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function genes() {
		const el = new DocumentFragment();
		let options = new App.UI.OptionsGroup();

		App.UI.DOM.appendNewElement("h2", el, "基因异常");
		options.addOption("白化病", "albinism", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1]
			])
			.addValue("活跃", 2, () => actor.albinismOverride = makeAlbinismOverride(actor.race))
			.addComment("你仍然需要编辑眼睛、头发和肤色。");
		options.addOption("巨人症", "gigantism", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]).addComment("启用后会在上方添加身高选项。");
		options.addOption("侏儒症", "dwarfism", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]).addComment("启用后会在上方添加身高选项。");
		if (V.seeAge) {
			options.addOption("幼态持续", "neoteny", actor.geneticQuirks)
				.addValueList([
					["不", 0],
					["携带者", 1],
					["活跃", 2],
					["不活跃", 3],
				]);
			options.addOption("早衰症", "progeria", actor.geneticQuirks)
				.addValueList([
					["不", 0],
					["携带者", 1],
					["活跃", 2],
					["不活跃", 3],
				]);
		}
		options.addOption("异色瞳", "heterochromia", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1]
			]).showTextBox({forceString:true}).addComment("在文本框中填入一种颜色以激活该特质。");
		options.addOption("中性化", "androgyny", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("完美面容", "pFace", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("丑陋面容", "uFace", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("生育力", "potent", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("易孕", "fertility", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("极易孕", "hyperFertility", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("异期复孕", "superfetation", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		if (V.seeAge) {
			options.addOption("羊水过多", "polyhydramnios", actor.geneticQuirks)
				.addValueList([
					["不", 0],
					["携带者", 1],
					["活跃", 2]
				]);
		}
		options.addOption("子宫敏感度过高", "uterineHypersensitivity", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("乳房肥大症", "macromastia", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2],
				["不活跃", 3],
			]);
		options.addOption("巨乳症", "gigantomastia", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2],
				["不活跃", 3],
			]);
		options.addOption("溢乳症", "galactorrhea", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2],
				["不活跃", 3],
			]);
		options.addOption("巨根", "wellHung", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("臀部脂肪水肿", "rearLipedema", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("高瘦素血症", "wGain", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("低瘦素血症", "wLoss", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("肌强直性肥大", "mGain", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("肌强直性营养不良", "mLoss", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("双胞胎", "twinning", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		options.addOption("仅限女孩", "girlsOnly", actor.geneticQuirks)
			.addValueList([
				["不", 0],
				["携带者", 1],
				["活跃", 2]
			]);
		if (!infant && !tankSlave) {
			el.append(options.render());
			options = new App.UI.OptionsGroup();
			App.UI.DOM.appendNewElement("h2", el, "基因改造");
			options.addOption("诱导NCS", "NCS", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
			options.addOption("细胞快速生长", "rapidCellGrowth", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
			options.addOption("永生", "immortality", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
			options.addOption("调味奶", "flavoring", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on()
				.addComment("请务必设置乳汁口味！");
			options.addOption("强势精子", "aggressiveSperm", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
			options.addOption("生产优化", "livestock", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
			options.addOption("繁育优化", "progenitor", actor.geneMods)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
		}
		if (actor.geneMods.flavoring) {
			options.addOption("奶味", "milkFlavor", actor)
				.addValueList([
					["牛奶", "none"],
					["杏仁", "almond"],
					["杏", "apricot"],
					["香蕉", "banana"],
					["黑莓", "blackberry"],
					["蓝莓", "blueberry"],
					["焦糖", "caramel"],
					["樱桃", "cherry"],
					["巧克力", "chocolate"],
					["肉桂", "cinnamon"],
					["椰子", "coconut"],
					["咖啡", "coffee"],
					["蜂蜜", "honey"],
					["芒果", "mango"],
					["甜瓜", "melon"],
					["薄荷", "mint"],
					["桃子", "peach"],
					["peanut butter", "peanut butter"],
					["菠萝", "pineapple"],
					["树莓", "raspberry"],
					["草莓", "strawberry"],
					["香草", "vanilla"]
				]).showTextBox();
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function extreme() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		if (slave) {
			options.addOption("性爱玩偶", "fuckdoll", actor)
				.addValue("不是性爱玩偶", 0).addCallback(() => {
					actor.clothes = "no clothing";
					actor.shoes = "none";
				})
				.addValue("勉强算性爱玩偶", 15).addCallback(() => beginFuckdoll(slave))
				.addValue("略微算性爱玩偶", 25).addCallback(() => beginFuckdoll(slave))
				.addValue("基础性爱玩偶", 45).addCallback(() => beginFuckdoll(slave))
				.addValue("中级性爱玩偶", 65).addCallback(() => beginFuckdoll(slave))
				.addValue("高级性爱玩偶", 85).addCallback(() => beginFuckdoll(slave))
				.addValue("彻底性爱玩偶", 100).addCallback(() => beginFuckdoll(slave))
				.showTextBox();
		}
		if (slave || citizen) {
			options.addOption("削跟高跟鞋", "heels", actor)
				.addValue("不", 0).off()
				.addValue("是", 1).on();
		}
		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function porn() {
		const el = new DocumentFragment();
		const porn = slave?.porn || citizen?.porn;
		const options = new App.UI.OptionsGroup();
		let option;
		const {him, he} = getPronouns(actor);
		options.addOption(`摄影棚正在制作${him}的色情内容`, "feed", porn)
			.addValue("关闭", 0).off()
			.addValue("开启", 1).on();
		options.addOption(`观众人数`, "viewerCount", porn).showTextBox();
		options.addOption(`消费`, "spending", porn).showTextBox();

		option = options.addOption(`${he}的色情作品以……闻名`, "fameType", porn).addValue("无", "none").pulldown();
		for (const genre of App.Porn.getAllGenres()) {
			option.addValue(genre.uiName(), genre.fameName);
		}

		if (porn.fameType !== "none") {
			options.addOption(`声望等级`, "prestige", porn)
				.addValueList([
					["无", 0],
					["有些", 1],
					["有知名度", 2],
					["世界闻名", 3],
				]);
			let genre = App.Porn.getGenreByFameName(porn.fameType);
			let descAuto = '';
			switch (porn.prestige) {
				case 1:
					descAuto = `$He。 ${genre.prestigeDesc1}.`;
					break;
				case 2:
					descAuto = `他因$his。而广为人知${genre.prestigeDesc2}.`;
					break;
				case 3:
					descAuto = `$He因他在奴隶色情业中的职业生涯。而世界闻名${genre.prestigeDesc3}.`;
					break;
			}
			options.addOption(`声望描述`, "prestigeDesc", porn)
				.addValue("禁用", 0).off()
				.addValue("自动", descAuto).off()
				.showTextBox({forceString: true});
		}

		option = options.addOption(`工作室专注的色情内容`, "focus", porn).addValue("无", "none").pulldown();
		for (const genre of App.Porn.getAllGenres()) {
			option.addValue(genre.uiName(), genre.focusName);
		}

		for (const genre of App.Porn.getAllGenres()) {
			options.addOption(`${genre.fameName} 的知名度等级`, genre.fameVar, porn.fame).addValue("无", "none").showTextBox();
		}

		el.append(options.render());
		return el;
	}

	/** @returns {DocumentFragment} */
	function tank() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();

		options.addOption(`距发布还有几周`, "growTime", tankSlave.incubatorSettings)
			.addValue("发布", 0).off()
			.showTextBox();
		// Fill this out? Is there anything other than this?

		el.append(options.render());
		return el;
	}

	/** show change, and let the player commit to them or abort */
	function finalize() {
		const el = new DocumentFragment();
		// clean data
		const verDiv = App.UI.DOM.appendNewElement("div", el);
		App.UI.DOM.appendNewElement("h3", el, "验证更改：");
		if (realPlayer) {
			App.Verify.playerState(player, `<passed to cheatEditActor; has ID ${actor.ID}>`, verDiv);
		} else if (realChild) {
			// TODO: same as the others once ChildState is implemented
		} else if (realInfant) {
			App.Verify.infantState(`<passed to cheatEditActor; has ID ${actor.ID}>`, infant, verDiv);
		} else if (realTankSlave) {
			App.Verify.tankSlaveState(`<passed to cheatEditActor; has ID ${actor.ID}>`, tankSlave, verDiv);
		} else if (realSlave) {
			App.Verify.slaveState(`<passed to cheatEditActor; has ID ${actor.ID}>`, slave, "none", verDiv);
		} else if (realCitizen) {
			// placeholder for when/if persistent citizens are added
		}

		App.UI.DOM.appendNewElement("hr", el);
		App.UI.DOM.appendNewElement("h3", el, "所有更改：");
		let returnPassage = undefined;
		if (realPlayer) {
			App.Utils.showSlaveChanges(actor, V.PC, (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
			returnPassage = "管理个人事务";
		} else if (realSlave) {
			App.Utils.showSlaveChanges(actor, getSlave(actor.ID), (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
			V.temp.AS = actor.ID;
			returnPassage = "奴隶互动";
		} else if (realChild) {
			// TODO
			// App.Utils.showSlaveChanges(actor, getChild(baseActor.ID), (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
		} else if (realInfant) {
			// TODO
			// App.Utils.showSlaveChanges(actor, getInfant(baseActor.ID), (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
		} else if (realTankSlave) {
			App.Utils.showSlaveChanges(actor, getTankSlave(actor.ID), (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
			returnPassage = "Incubator";
		} else if (realCitizen) {
			// Future
			// App.Utils.showSlaveChanges(actor, getCitizen(baseActor.ID), (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
		}

		App.UI.DOM.appendNewElement("hr", el);
		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
			"取消",
			() => { cleanup(); },
			[],
			returnPassage
		));

		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
			"应用作弊修改",
			() => {
				if (actor) {
					if (realPlayer) {
						V.PC = player;
					} else if (realSlave) {
						normalizeRelationship();
						updateGeneRecord();
						overwriteSlave(actor.ID, slave);
					} else if (realTankSlave) {
						normalizeRelationship();
						overwriteTankSlave(actor.ID, tankSlave);
					} else {
						throw new Error('尚未为这种角色类型实现最终化！');
					}
					// TODO: child/etc cleanups
					if (!realTankSlave) {
						ibc.recalculate_coeff_id(actor.ID);
					}
				}
				cleanup();
			},
			[],
			"Cheat Edit Actor Apply"
		));
		return el;
	}

	// Update the gene record attributes
	// Currently the ones that can be edited through gene editor (editGenetics.js) and whatever is referenced in generateGenetics.js
	function updateGeneRecord() {
		let geneRecord = getGenePoolRecordWriteMode(actor.ID);
		let updatedRecord = asSlave(V.temp.cheatActor);

		geneRecord.birthName = updatedRecord.birthName;
		geneRecord.birthSurname = updatedRecord.birthSurname;
		geneRecord.slaveName = updatedRecord.slaveName;
		geneRecord.slaveSurname = updatedRecord.slaveSurname;
		geneRecord.genes = updatedRecord.genes;
		geneRecord.nationality = updatedRecord.nationality;
		geneRecord.origRace = updatedRecord.origRace;
		geneRecord.career = updatedRecord.career;
		geneRecord.father = updatedRecord.father;
		geneRecord.mother = updatedRecord.mother;
		geneRecord.actualAge = updatedRecord.actualAge;
		geneRecord.birthWeek = updatedRecord.birthWeek;

		geneRecord.origSkin = updatedRecord.origSkin;
		geneRecord.markings = updatedRecord.markings;
		geneRecord.eye.origColor = updatedRecord.eye.origColor;
		geneRecord.origHColor = updatedRecord.origHColor;
		geneRecord.underArmHStyle = updatedRecord.underArmHStyle;
		geneRecord.pubicHStyle = updatedRecord.pubicHStyle;
		geneRecord.height = updatedRecord.height;
		geneRecord.natural.height = updatedRecord.natural.height;
		geneRecord.weight = updatedRecord.weight;
		geneRecord.muscles = updatedRecord.muscles;
		geneRecord.shoulders = updatedRecord.shoulders;
		geneRecord.waist = updatedRecord.waist;
		geneRecord.hips = updatedRecord.hips;
		geneRecord.butt = updatedRecord.butt;
		geneRecord.boobs = updatedRecord.boobs;
		geneRecord.boobShape = updatedRecord.boobShape;
		geneRecord.natural.boobs = updatedRecord.natural.boobs;
		geneRecord.nipples = updatedRecord.nipples;
		geneRecord.areolae = updatedRecord.areolae;
		geneRecord.face = updatedRecord.face;
		geneRecord.faceShape = updatedRecord.faceShape;
		geneRecord.lips = updatedRecord.lips;
		geneRecord.teeth = updatedRecord.teeth;
		geneRecord.voice = updatedRecord.voice;

		geneRecord.labia = updatedRecord.labia;
		geneRecord.clit = updatedRecord.clit;
		geneRecord.ovaries = updatedRecord.ovaries;
		geneRecord.eggType = updatedRecord.eggType;

		geneRecord.dick = updatedRecord.dick;
		geneRecord.balls = updatedRecord.balls;
		geneRecord.prostate = updatedRecord.prostate;
		geneRecord.ballType = updatedRecord.ballType;

		geneRecord.hormoneBalance = updatedRecord.hormoneBalance;
		geneRecord.analArea = updatedRecord.analArea;

		geneRecord.intelligence = updatedRecord.intelligence;

		geneRecord.geneticQuirks = updatedRecord.geneticQuirks;
		geneRecord.behavioralFlaw = updatedRecord.behavioralFlaw;
		geneRecord.sexualFlaw = updatedRecord.sexualFlaw;
	}

	/** cleanup any temp vars on V that we used */
	function cleanup() {
		delete V.temp.cheatActor;
	}

	function normalizeRelationship() {
		/** @type {ReadonlyDeep<FC.SlaveState>} */
		const baseSlave = getSlave(actor.ID);
		if (slave && baseSlave && (slave.relationship !== baseSlave.relationship || slave.relationshipTarget !== baseSlave.relationshipTarget)) {
			if (baseSlave.relationship > 0 && slave.relationship <= 0) {
				// broke relationship
				const friend = getSlave(baseSlave.relationshipTarget);
				if (friend) {
					friend.relationship = 0;
					friend.relationshipTarget = 0;
				}
				slave.relationshipTarget = 0;
			} else if (slave.relationship > 0 && slave.relationshipTarget !== baseSlave.relationshipTarget) {
				// new relationship target
				const oldFriend = baseSlave.relationship > 0 ? getSlave(baseSlave.relationshipTarget) : null;
				if (oldFriend) {
					// first break this actor's existing relationship, if she had one
					oldFriend.relationship = 0;
					oldFriend.relationshipTarget = 0;
				}
				const newFriend = getSlave(slave.relationshipTarget);
				if (newFriend) {
					// then break the target's existing relationship, if she had one
					const newFriendFriend = newFriend.relationship > 0 ? getSlave(newFriend.relationshipTarget) : null;
					if (newFriendFriend) {
						newFriendFriend.relationship = 0;
						newFriendFriend.relationshipTarget = 0;
					}
					// then make the new relationship bilateral
					newFriend.relationship = slave.relationship;
					newFriend.relationshipTarget = actor.ID;
				}
			} else if (slave.relationship > 0) {
				// same target, new relationship level
				const friend = getSlave(baseSlave.relationshipTarget);
				if (friend) {
					friend.relationship = slave.relationship;
				}
			}
		}
	}
	/**
	 * Returns the paraphilia for the given Fetish.
	 *
	 * @param {FC.Fetish} fetish
	 * @throws If fetish is unknown
	 * @returns {FC.SexualFlaw}
	 */
	function paraphiliaForFetish(fetish){
		switch (fetish){
			// case Fetish.NONE:
			// case Fetish.MINDBROKEN:
			// 	return SexualFlaw.NONE;
			case Fetish.BESTIALITY:
				return SexualFlaw.ANIMALLOVER;
			case Fetish.BOOBS:
				return SexualFlaw.BREASTEXP;
			case Fetish.BUTTSLUT:
				return SexualFlaw.ANALADDICT;
			case Fetish.CUMSLUT:
				return SexualFlaw.CUMADDICT;
			case Fetish.DOM:
				return SexualFlaw.ABUSIVE;
			case Fetish.HUMILIATION:
				return SexualFlaw.ATTENTION;
			case Fetish.MASOCHIST:
				return SexualFlaw.SELFHATING;
			case Fetish.PREGNANCY:
				return SexualFlaw.BREEDER;
			case Fetish.SADIST:
				return SexualFlaw.MALICIOUS;
			case Fetish.SUBMISSIVE:
				return SexualFlaw.NEGLECT;
			default:
				throw new Error(`未知的癖好传递给 'sexualFlawForFetish'：${fetish}`);
		}
	}

	/**
	 * Returns the Fetish for the given paraphilia.
	 *
	 * @param {FC.SexualFlaw} paraphilia
	 * @throws If paraphilia does not have a matching fetish
	 * @returns {FC.Fetish}
	 */
	function fetishForParaphilia(paraphilia){
		switch (paraphilia){
			case SexualFlaw.ANIMALLOVER:
				return Fetish.BESTIALITY;
			case SexualFlaw.BREASTEXP:
				return Fetish.BOOBS;
			case SexualFlaw.ANALADDICT:
				return Fetish.BUTTSLUT;
			case SexualFlaw.CUMADDICT:
				return Fetish.CUMSLUT;
			case SexualFlaw.ABUSIVE:
				return Fetish.DOM;
			case SexualFlaw.ATTENTION:
				return Fetish.HUMILIATION;
			case SexualFlaw.SELFHATING:
				return Fetish.MASOCHIST;
			case SexualFlaw.BREEDER:
				return Fetish.PREGNANCY;
			case SexualFlaw.MALICIOUS:
				return Fetish.SADIST;
			case SexualFlaw.NEGLECT:
				return Fetish.SUBMISSIVE;
			default:
				throw new Error(`未知的性缺陷传递给 'fetishForParaphilia'：${paraphilia}`);
		}
	}
};

// TODO: move code shared by starting player editor, starting girls editor, and/or the cheat actor editor to here
App.Interact.ActorEdit = {};

/**
 * @param {FC.HumanState} actor
 * @param {InstanceType<App.UI.OptionsGroup>} options
 */
App.Interact.ActorEdit.fetusCount = (actor, options) => {
	if (actor.preg > 0) {
		options.addOption("其子宫内婴儿的数量", "a", {a: actor.pregType})
			.showTextBox()
			.addGlobalCallback((count) => {
				let change = count - actor.pregType;
				actor.pregType = count;
				if (change > 0) {
					WombImpregnate(actor, change, actor.pregSource, 0);
				} else if (change < 0) {
					while (change < 0) {
						change++;
						WombRemoveFetus(actor, actor.womb.length -1);
					}
				}
			}).addComment(`将此数值设为低于当前值将移除胎儿。`);
	}
};

/**
 * @param {FC.HumanState} actor
 * @param {InstanceType<App.UI.OptionsGroup>} options
 * @param {boolean} [cheat]
 */
App.Interact.ActorEdit.fetusFatherSelector = (actor, options, cheat=(V.cheatMode === 1)) => {
	let option;
	if (actor.preg > 0) {
		// pregSource
		option = options.addOption(`将他们未来孩子的父亲设为`, "a", {a: actor.pregSource});
		if (canBreed(V.PC, actor)) {
			option.addValue(`你自己`, SID.PC);
		}
		if (canBreed(actor, actor)) {
			option.addValue(`其本人`, actor.ID);
		}
		option.addValueList([
			["未知来源", SID.GENERIC],
			["另一座生态建筑的主人", SID.ARCOWNER],
			["一名公民", SID.CITIZEN],
			["未知的强奸者", SID.RAPIST],
		]);
		if (isPCCareerInCategory("servant")) {
			option.addValue("你以前的主人", SID.FORMERMASTER);
		}
		if (isPCCareerInCategory("escort")) {
			option.addValue("你的一位客户", SID.CLIENT);
		}
		getSlaves().forEach((s) => {
			if (s.ID !== actor.ID && canBreed(s, actor)) {
				option.addValue(SlaveFullName(s), s.ID);
			}
		});
		option.pulldown();
		option.addGlobalCallback(
			/** @param {FC.HumanID} fatherID */
			(fatherID) => {
				actor.pregSource = fatherID;
			}
		);
		if (cheat) {
			option.showTextBox();
		}

		// existing children
		option = options.addOption(`设置他们现有孩子的父亲${actor.womb.length > 1 ? "ren" : ""} to`, "a", {a: -10532052305});
		option.addValue(`不更改`, -10532052305);
		if (canBreed(V.PC, actor)) {
			option.addValue(`你自己`, SID.PC);
		}
		if (canBreed(actor, actor)) {
			option.addValue(`其本人`, actor.ID);
		}
		option.addValueList([
			["未知来源", SID.GENERIC],
			["另一座生态建筑的主人", SID.ARCOWNER],
			["一名公民", SID.CITIZEN],
			["未知的强奸者", SID.RAPIST],
		]);
		if (isPCCareerInCategory("servant")) {
			option.addValue("你以前的主人", SID.FORMERMASTER);
		}
		if (isPCCareerInCategory("escort")) {
			option.addValue("你的一位客户", SID.CLIENT);
		}
		getSlaves().forEach((s) => {
			if (s.ID !== actor.ID && canBreed(s, actor)) {
				option.addValue(SlaveFullName(s), s.ID);
			}
		});
		option.pulldown();
		option.addGlobalCallback(
			/** @param {FC.HumanID} fatherID */
			(fatherID) => {
				WombForceFatherID(actor, fatherID);
			}
		);
		if (cheat) {
			option.showTextBox();
		}
	}
};
