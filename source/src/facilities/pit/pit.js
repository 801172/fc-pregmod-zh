// cSpell:ignore Aaru's、玛阿特、阿米特、地狱、哲罕南、伊夫里特、地府、托纳蒂乌特兰's, Tōnatiuh's, Mictlān, riad

App.Facilities.Pit.pit = function() {
	V.nextButton = "返回主界面";
	V.nextLink = "Main";
	App.UI.StoryCaption.encyclopedia = "Pit";

	const pit = App.Entity.facilities.pit;

	const container = document.createElement("div");
	container.append(assemble());
	return container;

	/**
	 * @returns {DocumentFragment}
	 */
	function assemble() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", frag, intro(), ['margin-bottom']);

		const tabs = new App.UI.Tabs.TabBar("arena_main");

		const trainingFrag = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", trainingFrag, arenaDescription(), ['margin-bottom']);
		App.UI.DOM.appendNewElement("div", trainingFrag, arenaSlaves(), ['margin-bottom']);
		tabs.addTab("训练", "training", trainingFrag);

		const fightsFrag = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", fightsFrag, pitDescription(), ['margin-bottom']);
		App.UI.DOM.appendNewElement("div", fightsFrag, pitSlaves(), ['margin-bottom']);
		tabs.addTab("斗士", "fights", fightsFrag);

		const endWeekFrag = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", endWeekFrag, arenaUpgrades(), ['margin-bottom']);
		App.UI.DOM.appendNewElement("div", endWeekFrag, arenaRules(), ['margin-bottom']);
		App.UI.DOM.appendNewElement("div", endWeekFrag, arenaScheduledBG(), ['margin-bottom']);
		App.UI.DOM.appendNewElement("div", endWeekFrag, arenaScheduledFight(), ['margin-bottom']);
		tabs.addTab("战斗", "ew_fights", endWeekFrag);

		frag.append(tabs.render());

		App.UI.DOM.appendNewElement("div", frag, rename(), ['margin-bottom']);
		return frag;
	}

	function refresh() {
		App.UI.DOM.replace(container, assemble());
	}


	function arenaScheduledBG() {
		const el = document.createDocumentFragment();
		const bodyguard = V.pit.slaveFightingBodyguard;

		if (bodyguard !== null && getSlave(bodyguard) !== undefined) {
			el.append(`您已预约 ${getSlave(bodyguard).slaveName} 本周与你的保镖决一死战。`);

			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(`取消`, () => {
				V.pit.slaveFightingBodyguard = null;

				App.UI.reload();
			}), ['indent']);
		} else if (bodyguard !== null) {
			V.pit.slaveFightingBodyguard = null;
		}
		return el;
	}

	function arenaScheduledFight() {
		const el = document.createDocumentFragment();

		if (V.pit.slavesFighting !== null) {
			const [slave1, slave2] = V.pit.slavesFighting;

			el.append(`您已安排 `, App.UI.DOM.referenceSlaveWithPreview(getSlave(slave1), SlaveFullName(getSlave(slave1))), ` and `,
				App.UI.DOM.referenceSlaveWithPreview(getSlave(slave2), SlaveFullName(getSlave(slave2))), " 本周进行战斗。");

			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(`取消`, () => {
				V.pit.slavesFighting = null;

				App.UI.reload();
			}), ['indent']);
		} else {
			el.append(App.UI.DOM.passageLink("安排两名奴隶互相搏斗", "Pit Workaround"));
		}

		return el;
	}


	function intro() {
		const el = document.createDocumentFragment();

		App.UI.DOM.appendNewElement("h1", el, pit.nameCaps);

		const text = [];

		text.push(`${pit.nameCaps} ${decorations()}`);
		text.push("其周围可用空间内设有各种战斗训练设施。");

		if (pit.hostedSlaves("trainee") > 5) {
			text.push(`${pit.nameCaps} 奴隶们正忙于对练切磋，磨练技艺。`);
		} else if (pit.hostedSlaves("trainee") > 1) {
			text.push(`一些奴隶正在对练中磨练技艺。`);
		} else if (pit.hostedSlaves("trainee") > 0) {
			text.push(`一名奴隶正在空荡荡的大厅里训练。`);
		}
		if (pit.hostedSlaves("fighter") > 2) {
			text.push(`它有一批奴隶被指派参加下周的比赛。`);
		} else if (pit.hostedSlaves("fighter") > 1) {
			text.push(`它有两名奴隶被指派参加本周的比赛。`);
		} else if (pit.hostedSlaves("fighter") > 0) {
			text.push(`它只有一名奴隶被指派参加本周的比赛。`);
		}
		if (pit.hostedSlaves() === 0) {
			text.push(`${pit.nameCaps} 荒废而寂静。`);
		}

		App.UI.DOM.appendNewElement("div", el, text.join(' '), ['scene-intro']);

		if (pit.totalEmployeesCount === 0) {
			el.append(App.UI.DOM.makeElement("div", App.UI.DOM.passageLink(`退役 ${pit.name}`, "Main", () => {
				V.pit = null;
				App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Market, "Pit", "Markets");
			}), ['indent']));
		}

		return el;
	}

	function decorations() {
		const chattelReligionist = () => {
			const text = [`是一座大型现代化竞技场，装饰着描绘两名虚构奴隶抵达来世的壁画。在靠近座位的上层墙壁上，顺从的奴隶幸福地跟随 ${V.seeDicks < 100 ? `her` : `his`} master through`];
			if (FutureSocieties.isActive('FSRomanRevivalist')) {
				text.push(`极乐世界之门，普鲁托的冥界生态建筑；而在战斗区的墙壁上，不服从者被判处在一个名为塔尔塔罗斯、形似地狱的旧世界城市中受苦。`);
			} else if (FutureSocieties.isActive('FSNeoImperialist')) {
				text.push(`天堂之门，上帝的天界生态建筑；而在战斗区的墙上，不服从者被形似恶魔的掠袭者拖入地狱。`);
			} else if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
				text.push(`阿鲁之门，奥西里斯的天界生态建筑；而在战斗区的墙上，心脏比玛阿特羽毛更重的不服从者，被吞噬灵魂的阿米特吃掉。`);
			} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
				text.push(`高天原之门，天照大神的天界生态建筑；而在战斗区的墙上，不服从者在地狱中被形似鬼的掠袭者折磨。`);
			} else if (FutureSocieties.isActive('FSArabianRevivalist')) {
				text.push(`詹纳之门，安拉的天界生态建筑；而在战斗区的墙上，不服从者被两位天使扔进火狱，交给等候着的形似伊夫利特的掠袭者。`);
			} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
				text.push(`Tian'的门，玉皇大帝'的生态建筑，而在战斗区域的墙上，不服从者在地府中遭到妖怪般的掠夺者折磨。`);
			} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
				text.push(`Tonatiuhtlán's gates, Tō纳蒂乌的天界生态建筑，在清晨陪伴太阳，而在战斗区域的墙上，不服从者被送往米克特ā兰，经受许多考验。`);
			} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
				text.push(`天堂之门，上帝的天界生态建筑，而在战斗区域的墙上，不服从者堕入地狱，那里的火湖永恒燃烧。`);
			} else {
				text.push(`乐园之门，万奴之主的天界生态建筑，而在战斗区域的墙上，不服从者被判处要在自由诡计者的荒原中求生。`);
			}
			return text.join(" ");
		};

		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `是一座类似罗马圆形剧场的建筑，拥有由石灰岩建造的格状穹顶。墙壁上覆盖着描绘各种理想化角斗士战斗的马赛克。底部的坑底铺着一层细沙。`,
			"Neo-Imperialist": `是一个未来主义风格、哥特式室内列表场，拥有可伸缩的天花板和模块化竞技场，用于举办比赛。虽然大多数比赛用于奴隶之间的战斗， ${V.arcologies[0].name}'市民可以欣赏并参与使用大马力摩托车的现代马上枪术对决，以及重型装甲骑士参与的现代模拟战斗。`,
			"Aztec Revivalist": `是一座大型长方形砖石建筑，既用于中美洲球赛也用于奴隶角斗，以传统阿兹特克风格装饰，层叠的石墙上绘有鲜艳的壁画。`,
			"Egyptian Revivalist": `是一个简朴的下沉式坑场，沙地地面，砂岩墙壁。座位区有支撑天花板的纸莎草形柱子，墙壁上装饰着象形文字和图画壁画。`,
			"Edo Revivalist": `是一座郁郁葱葱的日式庭园，环绕着一座满是硕大艳丽锦鲤的池塘。一座红色木制人行桥将庭园与池塘中央的小岛相连，奴隶们就在那里搏斗。`,
			"Arabian Revivalist": `是一座里亚德式庭院，对称的室内花园以搏斗区为中心。宾客座位设在植物的荫蔽下，周围的阳台上装饰着繁复的阿拉伯式花纹。`,
			"Chinese Revivalist": `装饰成传统中式庭院，中央是一大片开阔场地，四周环绕着砖墙黏土瓦顶的低矮建筑。入口处有两只青铜铸造的中国守护狮镇守。`,
			"Antebellum Revivalist": `是一座装饰华丽的剧院。它是一个宽敞、洞穴般的大空间，中央有一个沙坑，周围是阶梯式座位。一支管弦乐队为特别戏剧性的战斗演奏。最贫穷的人坐在靠近"the gods", 剧院最高的区域，而富裕的市民则可以拥有自己预留的包厢和专属座位。`,
			"Chattel Religionist": chattelReligionist(),
			"Degradationist": `是一座大型现代化竞技场，巨大的屏幕被巧妙地安装在各处，让观众能够尽可能清晰地观看角斗士被强暴或肢解的过程。`,
			"Repopulationist": `是一座大型现代体育场，中央有一大片开阔场地供斗士使用。看台与相邻的分娩区相连，区内配有屏风，让母亲们既能欣赏搏斗，又能增加${V.arcologies[0].name}的人口。`,
			"Eugenics": `是一座大型现代竞技场，中央有一大片开阔场地供斗士使用。座位区分为两部分，将拥有最舒适座位和最佳视野的精英与普通大众隔开。`,
			"Asset Expansionist": `是一座大型现代竞技场，旨在接纳所有身材丰满的公民和奴隶。前排专为体格最为夸张肥大者设计，以容纳并奖励他们。`,
			"Transformation Fetishist": `既是一座建筑与工程上的奇迹，采用一些最新制造的复合材料建成，并配备了尖端技术，可从各个角度记录角斗士的表现。`,
			"Gender Radicalist": `是一座大型现代化竞技场，为奴隶主提供最佳座位，并在他们脚边为长有阴茎的奴隶设有指定位置。`,
			"Gender Fundamentalist": `是一座大型现代竞技场，男女区域明确分隔。前排座位留给男性公民，后排座位则留给女性和奴隶。`,
			"Physical Idealist": `是一座几乎完全由大理石建成的大型现代化竞技场，装饰着气势恢宏的肌肉运动员雕像，它们似乎轻松地支撑着整座建筑。`,
			"Supremacist": `是一座巨大的竞技场，其装饰旨在颂扬 ${V.arcologies[0].FSSupremacistRace} 历史上的建筑、武术与军事优势。`,
			"Subjugationist": `是一座大型现代化竞技场，外观看起来像动物园的围栏，在那里 ${V.arcologies[0].name}'的市民可以舒适地观看 ${V.arcologies[0].FSSubjugationistRace}亚人强奸${V.seeBestiality ? ` and bestiality` : ``}.`,
			"Paternalist": `是一座大型现代化竞技场，其座位不仅允许你的公民，也允许仆役奴隶和性奴隶前来观看战斗者搏斗。`,
			"Pastoralist": `是一个大型的现代竞技场${V.dairy > 0 ? ` 与 ${V.dairyName} 管道相连` : ``}. 战斗区域可接收各种数量的低质量体液，使每场战斗更加独特。`,
			"Maturity Preferentialist": `是一座大型竞技场，其建筑风格与最早建造的生态建筑群中所建的竞技场相同。`,
			"Youth Preferentialist": `是一座大型现代化竞技场，经常由最潮流的生态建筑群时装设计师进行装饰。`,
			"Body Purist": `是一座完全由当地木材和石材建成的大型竞技场，建造时几乎不使用紧固件、绑缚物或粘合剂。`,
			"Slimness Enthusiast": `是一座由石墨烯和其他轻质材料建成的大型现代竞技场，自然光可照亮建筑的每个角落。`,
			"Hedonistic": `既是一座大型现代竞技场，也是一片餐厅聚集地。众多厨师与斗士一样激烈竞争，为观众提供大量高热量美食。`,
			"Intellectual Dependency": `是一座大型现代竞技场，装饰着简单而卡通化的角斗场面。容易感到无聊的傻妞奴隶会拿到阴茎形状的泡沫棒，而她们的主人则安心观看搏斗。`,
			"Slave Professionalism": `是一座大型现代竞技场，装饰着持械与徒手格斗姿势的展示，以激励奴隶主训练他们最喜爱的奴隶掌握战斗技能。`,
			"Petite Admiration": `是一座小巧的现代化竞技场，内部却出奇地宽敞，装饰着小巧狡猾的英雄击败愚蠢巨人的艺术画作。`,
			"Statuesque Glorification": `是一座巨大的竞技场，从生态建筑的任何一个区域都能看到它，看上去就像一位牧羊人把自己的守护阴影投在羊群般的矮小建筑群上。`,
			"standard": `相当普通 – 不过是嵌入一角的一座相当大的圆形露天剧场。${V.arcologies[0].name}.`,
		};

		const res = FS[V.pit.decoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.pit.decoration 值 '${V.pit.decoration}'。`);
		}

		return res;
	}

	function arenaDescription() {
		const el = document.createDocumentFragment();

		el.append("被分配到此的奴隶将继续履行日常职责，但每天都会训练一段时间。 ");
		el.append(`那里 ${pit.hostedSlaves("trainee") === 1 ? `is` : `are`} currently ${numberWithPluralOne(pit.hostedSlaves("trainee"), "slave")} 被分配到 ${pit.name}.`);

		if (pit.hostedSlaves("trainee") > 0) {
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(`移除所有奴隶`, () => {
				App.Entity.facilities.pit.employees().forEach(slave => removeJob(slave, Job.ARENA));

				App.UI.reload();
			}), ['indent']);
		}

		return el;
	}

	function pitDescription() {
		const el = document.createDocumentFragment();

		el.append("被分配到此的奴隶将继续履行日常职责，并在周末参加战斗。 ");
		el.append(`There ${pit.hostedSlaves("fighter") === 1 ? `is` : `are`} currently ${numberWithPluralOne(pit.hostedSlaves("fighter"), "slave")} 被分配到 ${pit.name}.`);

		if (pit.hostedSlaves("fighter") > 0) {
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(`取消所有战斗`, () => {
				App.Entity.facilities.pit.employees().forEach(slave => removeJob(slave, Job.PIT));

				App.UI.reload();
			}), ['indent']);
		}

		return el;
	}

	function arenaRules() {
		const el = document.createDocumentFragment();

		const options = new App.UI.OptionsGroup();

		options.addOption("每周举办一次战斗", "active", V.pit)
			.addValue("是", true).on()
			.addValue("不", false).off();

		let option = options.addOption("观众", "audience", V.pit)
			.addValue("关闭", "none")
			.addValue("免费", "free")
			.addValue("收费", "paid");
		if (V.pit.audience === "none") {
			option.addComment(`这里的打斗严格保密。`);
		} else if (V.pit.audience === "free") {
			option.addComment(`这里的打斗免费向公众开放。`);
		} else if (V.pit.audience === "paid") {
			option.addComment(`这里的打斗需要购票入场。`);
		}

		options.addOption("致命战斗", "lethal", V.pit)
			.addValue("禁止", 0).addValue("允许", 1).addValue("总是", 2);

		options.addOption("尊重童贞", "virginities", V.pit)
			.addValue("所有", "all").addValue("阴道", "vaginal")
			.addValue("肛门", "anal").addValue("无", "none");

		App.UI.DOM.appendNewElement("div", el, options.render(), ['margin-bottom']);

		return el;
	}

	function arenaUpgrades() {
		const f = new DocumentFragment();
		f.append((new App.Upgrade("seats", [
			{
				value: 0,
				upgraded: 1,
				text: "坑周围有一小块观看打斗的空间。",
				link: "添加一些合适的支架",
				cost: 5000 * V.upgradeMultiplierArcology
			},
			{
				value: 1,
				upgraded: 2,
				text: "坑周围设有小型看台，可供观看打斗。",
				link: "将看台换成大型永久性看台",
				cost: 20000 * V.upgradeMultiplierArcology
			},
			{
				value: 2,
				text: "竞技场四周环绕着大型看台，为观看战斗提供了宽敞的空间。",
			}
		], V.pit)).render());
		f.append((new App.Upgrade("fightsBase", [
			{
				value: 0,
				upgraded: 1,
				text: "竞技场旁有一间小房间，供你的奴隶存放装备。",
				link: "添加一间供奴隶在两场战斗之间等候的房间",
				cost: 5000 * V.upgradeMultiplierArcology
			},
			{
				value: 1,
				upgraded: 2,
				text: "竞技场周围有一些房间，供你的奴隶在两场战斗之间等候并存放装备",
				link: "改善设备，并为奴隶增加备战的空间",
				cost: 20000 * V.upgradeMultiplierArcology
			},
			{
				value: 2,
				text: "搏斗坑周围设有各种设施，供你的奴隶在比赛间隙休息和准备。多间储藏室里备有高品质装备。",
			}
		], V.pit)).render());
		return f;
	}

	function arenaSlaves() {
		const el = document.createDocumentFragment();

		App.UI.DOM.appendNewElement("h2", el, `奴隶`);
		const div = document.createElement("div");

		div.append(App.UI.SlaveList.listJFacilitySlaves("trainee", App.Entity.facilities.pit, undefined, false, {
			assign: "分配奴隶", remove: "取消奴隶的训练", transfer: null
		}, undefined, deadlinessNote));

		App.UI.DOM.appendNewElement("div", el, div, ['margin-bottom']);

		App.UI.SlaveList.ScrollPosition.restore();
		return el;
	}

	function pitSlaves() {
		const el = document.createDocumentFragment();

		App.UI.DOM.appendNewElement("h2", el, `奴隶`);
		const div = document.createElement("div");

		div.append(App.UI.SlaveList.listJFacilitySlaves("fighter", App.Entity.facilities.pit, passage(), false, {
			assign: "安排奴隶战斗", remove: "取消奴隶的战斗", transfer: null
		}, undefined, deadlinessNote));

		App.UI.DOM.appendNewElement("div", el, div, ['margin-bottom']);

		App.UI.SlaveList.ScrollPosition.restore();
		return el;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {HTMLDivElement}
	 */
	function deadlinessNote(slave) {
		const div = document.createElement("div");
		div.append("Deadliness: ", DeadlinessTooltip(slave));
		return div;
	}

	function rename() {
		const el = document.createDocumentFragment();

		App.UI.DOM.appendNewElement("h2", el, `重命名`);
		App.UI.DOM.appendNewElement("div", el, App.Facilities.rename(pit, () => refresh()));

		return el;
	}
};
