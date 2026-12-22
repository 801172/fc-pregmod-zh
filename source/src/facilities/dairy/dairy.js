// cSpell:ignore intubators

App.Facilities.Dairy.dairy = class Dairy extends App.Facilities.Facility {
	constructor() {
		const dairy = App.Entity.facilities.dairy;
		const decommissionHandler = () => {
			V.dairy = 0;
			V.dairyDecoration = "standard";
			V.dairyFeedersUpgrade = 0;
			V.dairyPregUpgrade = 0;
			V.dairyStimulatorsUpgrade = 0;
			V.dairyFeedersSetting = 0;
			V.dairyPregSetting = 0;
			V.dairyStimulatorsSetting = 0;
			V.dairyHyperPregRemodel = 0;
			V.dairyRestraintsUpgrade = 0;
			V.dairyUpgradeMenials = 0;
			V.cumPipeline = 0;
			V.milkPipeline = 0;
			V.dairyPiping = 0;

			App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Manufacturing, "Dairy", "Manufacturing");
		};

		super(
			dairy,
			decommissionHandler,
		);

		V.nextButton = "返回主界面";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Dairy";

		if (V.dairyRestraintsSetting !== 2 || V.dairyRestraintsUpgrade !== 1) {
			if (V.dairyStimulatorsSetting > 1) {
				V.dairyStimulatorsSetting = 1;
			}
			if (V.dairyPregSetting > 1) {
				V.dairyPregSetting = 1;
			}
			if (V.dairyFeedersSetting > 1) {
				V.dairyFeedersSetting = 1;
			}
		}
	}

	/** @returns {HTMLDivElement} */
	get slaves() {
		const div = document.createElement("div");
		if (V.dairyRestraintsSetting < 2) {
			div.append(App.UI.SlaveList.displayManager(this.facility));
		} else {
			div.append(`当前的挤奶机设置使挤奶女工变得多余，因为自动化取代了她们的职责。`);
		}
		div.append(App.UI.SlaveList.listSJFacilitySlaves(this.facility, passage(), true));
		return div;
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(`${this.facility.nameCaps} ${V.dairyRestraintsSetting > 1 ? `是一座工业设施，但设有供访客参观的观景廊。` : ``} ${this.decorations}`);
		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps} 正在稳定运行。`);

			if (V.dairyRestraintsUpgrade === 1 && V.dairyRestraintsSetting > 1) {
				text.push(`每头奶牛都被固定在各自的挤奶机上。机器排成几排，前后交替排列，使奶牛尽可能紧密地交错在一起，却不会彼此接触。`);

				if (V.dairyFeedersUpgrade === 1 && V.dairyFeedersSetting > 0) {
					if (V.dairyFeedersSetting === 2) {
						text.push(`一根阴茎状喂食管完全塞满每头奶牛的嘴和喉咙，使那里安静得诡异。偶尔，当特别长的一股食物和药物顺着食道灌下时，其中一头奶牛会抽搐起来。`);
					} else {
						text.push(`当需要喂食时，一根阳具会伸入母牛的口中。`);
					}
				}
				if (V.dairyStimulatorsUpgrade === 1 && V.dairyStimulatorsSetting > 0) {
					if (V.dairyStimulatorsSetting === 2) {
						text.push(`每头奶牛都在被一根巨大阳具鸡奸。大多数正缓缓抽送，每次抽送都要花很长时间才能推入半${V.showInches === 2 ? `yard` : `meter`} of shaft into each slave's rectum and pull it out again. When a slave's balls are ready to give cum, however, the pace quickens, and the agonized slave wriggles in involuntary desperation to escape until they finally stiffen, squirt, and slump in exhaustion.`);
					} else {
						text.push(`每头奶牛的肛门都会定期被一根机器阳具操弄，它会直接将补水液射进她们的屁股里。当奴隶的睾丸准备射精时，她们会遭到无情的鸡奸，直到前列腺刺激迫使高潮来临。`);
					}
				}
				if (V.dairyPregUpgrade === 1 && V.dairyPregSetting > 0) {
					const DrugPlus = V.dairyPregSetting === 3;
					if (V.dairyPregSetting >= 2) {
						text.push(`可受孕母牛的阴道不断被巨大的假阳具插入，这些假阳具会射精 ${DrugPlus ? 'extra strong' : ''}生育药物${DrugPlus ? ' 进入他们逐渐膨胀的子宫' : ''}.`);
						text.push(`药物 ${DrugPlus ? '诱发强烈的兴奋和' : 'produce'} 女性淫液过多，因此持续不断的假阳具强暴填满了 ${this.facility.name}偶尔伴有汩汩的声响${DrugPlus ? ' and nonstop moaning' : ''}.`);
					} else {
						text.push(`可繁殖的母牛们明显怀孕了。`);
					}
				}
			} else {
				text.push(`一排挤奶机可供母牛使用。`);

				if (V.dairyRestraintsSetting > 0) {
					text.push(`当它们这样做时，机器会轻柔地约束它们，直到它们完全完成。`);
				}
				if (V.dairyFeedersUpgrade === 1 && V.dairyFeedersSetting > 0) {
					text.push(`机器上装有方便的阳具喂食器，让奴隶在挤奶时吸吮以获取美味的食物。`);
				}
				if (V.dairyPregUpgrade === 1 && V.dairyPregSetting > 0) {
					text.push(`可繁殖的母牛们明显怀孕了。`);
				}
				if (V.dairyStimulatorsUpgrade === 1 && V.dairyStimulatorsSetting > 0) {
					text.push(`机器温和地对需要额外营养和治疗的奶牛进行肛交，假阳具能向它们体内射入所需之物${V.seeDicks > 0 ? `, 并在它们需要帮助射精时更用力地操它们。` : ``}`);
				}
			}
		} else if (V.bioreactorsXY + V.bioreactorsXX + V.bioreactorsHerm + V.bioreactorsBarren > 0) {
			text.push(`${this.facility.nameCaps} 安静而平静。唯一的声音是微弱的吮吸声和喷涌声。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`${this.facility.nameCaps} 人口稀少。`);
		} else if (S.Milkmaid) {
			text.push(`${S.Milkmaid.slaveName}独自在 ${this.facility.name}, 除了清洁和维护设备之外无事可做。`);
		} else {
			text.push(`${this.facility.nameCaps} 空无一人，十分安静。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		let FS = null;

		if (V.dairyRestraintsSetting > 1) {
			FS = {
				"Roman Revivalist": `那里的屏幕会极其详尽地审查每名奴隶为国家贡献的体液。`,
				"Neo-Imperialist": `流线型的屏幕上显示着每名奴隶的各项生命体征与生产统计数据。`,
				"Aztec Revivalist": `挤奶机被设计成生育雕像的模样，这一奇异的景象让整个空间显得气势逼人。`,
				"Egyptian Revivalist": `那里的屏幕列出每名奴隶本季对收获的贡献统计。它们还会标出占据多奴隶挤奶机的相关奴隶，以便她们能直接互相喂食。`,
				"Edo Revivalist": `从这里望出去，是一幅奇异而矛盾的景象: 现代奴隶制与科技美丽而可怖的结合，置身于榻榻米和和纸隔扇之间。`,
				"Arabian Revivalist": `从这里望出去，是一幅奇异而矛盾的景象: 现代奴隶制与技术的美丽而可怕的结合，置身于色彩鲜亮的瓷砖墙壁之内。`,
				"Chinese Revivalist": `挤奶机令人着迷：它们被包裹在装饰性雕刻中，使奴隶们看起来仿佛被中国传统描绘的狮子、熊和龙所拥抱。`,
				"Antebellum Revivalist": `观景廊装饰华丽，宛如歌剧院包厢，提供了舒适的位置俯瞰下方的工厂车间。一面墙上，长长的粉笔线构成网格，每一行对应一头奶牛。一张小照片、奶牛的名字以及资产体量和生产力等各种统计数据填满各列。`,
				"Chattel Religionist": `它将囚犯展示为活生生的教训，让他们在由技术创造的炼狱中赎罪。`,
				"Degradationist": `那里的屏幕上，在关于每个奴隶的大量事实和数据之中，显示着他们最近的脑部扫描图。`,
				"Repopulationist": `观景廊的位置便于清楚看到每名奴隶不断胀大的乳房和日益隆起的孕腹。每名奴隶面前都醒目地显示着一块屏幕，详细列出她已生育的婴儿数量以及当前占据她子宫的数量。`,
				"Eugenics": `那里的屏幕几乎不透露里面奴隶的信息。那些信息只有社会精英才能知晓。`,
				"Asset Expansionist": `这里专为贵宾参观而设计，因为此地堪称当今扩张主义的巅峰。没有别的地方能让乳房变得如此巨大。这是一个值得自豪的地方。`,
				"Transformation Fetishist": `这里专为贵宾参观而设计，因为此地可以说是当今转化主义的巅峰。没有别处能让奴隶经历如此彻底的改变，从人类变成某种更低等的东西——以及某种更高等的东西。`,
				"Gender Radicalist": `画廊的位置便于看清每名奴隶'正面，从他们的头到什么's 于她们张开的双腿之间。`,
				"Gender Fundamentalist": `观景廊的位置便于清楚看到每名奴隶的乳房、腹部和阴部。参观者可以评头论足地比较每一处女性优势。`,
				"Physical Idealist": `观景廊的位置便于清楚看到每名奴隶的身体。尽管肌肉在这里没那么受重视，但人们对这种对人体生物学的激进改造有着浓厚兴趣。`,
				"Supremacist": `那里的屏幕提供每头奶牛的信息，但它们呈现的数据也具有预测性。它们暗示着一个愿景：一个更多次等人以这种方式服役的世界。还要多得多。`,
				"Subjugationist": `那里的屏幕提供每头奶牛的信息，但所呈现的数据也具有预测性。它们暗示着一个愿景：一个更多挤奶机拥有 ${V.arcologies[0].FSSubjugationistRace} 组件的世界。要多得多。`,
				"Paternalist": `那里的屏幕包含信息流，显示正通过机器向奴隶灌输什么媒体内容。其设计目的是提供尽可能多的精神刺激。`,
				"Pastoralist": `那里的屏幕让生产数据自己说话。外面也许有更讨喜的奶牛，但她们产奶可不如这些。`,
				"Maturity Preferentialist": `那里的屏幕显示每名奴隶的生产力，并预测其未来表现。这座设施在从成熟身体中榨取价值方面无人能及。`,
				"Youth Preferentialist": `那里的屏幕显示每名奴隶的生产力，并预测其未来表现。这里最出色的身体未来还有许许多多年的产能。`,
				"Body Purist": `那里的屏幕提供关于每个奴隶的大量数据'的产品纯度。这里药物必不可少，而每具身体'的平衡会导致产品等级不同。`,
				"Slimness Enthusiast": `那里的屏幕轮流播放栏位中那些时髦苗条奶牛的实时画面，以及有关专业技术和设备的简短宣传片 ${this.facility.name} 用于从如此小巧的乳房中挤奶。`,
				"Hedonistic": `观景廊的位置经过精心安排，可以清楚地看到每个奴隶被养肥的身体，以及挤奶器的力道在其身上引发的起伏波动${V.dairyPregSetting || V.dairyFeedersSetting || V.dairyStimulatorsSetting ? ` and other assorted tubes and dildos` : ``}.`,
				"Intellectual Dependency": `那里的屏幕显示实时扫描，展示每个奴隶不断减退的大脑活动。`,
				"Slave Professionalism": `这是对无技能、愚蠢的奴隶会遭遇什么的下场发出的严厉警告。`,
				"Petite Admiration": `画廊的位置便于看清每名奴隶'娇小的身体。那些不'不合标准挤奶装置的都被妥善藏在视线之外。`,
				"Statuesque Glorification": `画廊的位置便于看清每名奴隶'的身体。兴致勃勃的访客可以逐一审视每个奴隶'将他们生产力统计数据与对应触摸屏上的身高进行对比。`,
				"standard": `着迷的访客可以在相应的触摸屏上仔细查看每个奴隶的生产力统计数据。`,
			};
		} else {
			FS = {
				"Roman Revivalist": `功能实用且干净，尽可能采用传统方法。在长长一排隔栏的一端，有一个壁龛，里面供奉着罗马的丰饶收成女神。`,
				"Neo-Imperialist": `冷峻而工业化，配备最新的工业采集技术。奴隶们在您家族悬挂的旗帜下履行职责，提醒着他们，是谁拥有他们的身体以及他们生产的一切。`,
				"Aztec Revivalist": `洁净无菌且井然有序，尽可能采用传统方法。在长长一排隔栏的一端，有一个壁龛，里面供奉着阿兹特克的大地之神。`,
				"Egyptian Revivalist": `功能实用且干净，尽可能采用传统方法。在长长一排隔栏的一端，有一个壁龛，里面供奉着埃及的丰饶收成之神。`,
				"Edo Revivalist": `干净而传统。摊位用竹子和精心塑形的木材搭建，凡是能靠人力完成的事都用人力。奶牛会活动身体，并在木制踏轮上走动帮忙，把新鲜的水提升到${this.facility.name}。`,
				"Arabian Revivalist": `干净而传统。昏暗的石墙使其温暖异常，奶牛们赤身裸体，在挤奶间隙沐浴着炽热的阳光。`,
				"Chinese Revivalist": `干净而传统。隔栏由竹子和精心塑形的木材建造，尽可能使用人力。奶牛们会锻炼身体，并尽其所能帮忙取物和搬运。`,
				"Antebellum Revivalist": `像谷仓一样，并不特别干净。每头奶牛都有一个隔栏，配有类似马鞍的挽具，地板上铺着一层厚厚的稻草。`,
				"Chattel Religionist": `功能实用且干净。墙上写着圣书中的优美引文，还有一个小神龛，让站立困难的奶牛也能舒适地祈祷。`,
				"Degradationist": `严酷而实用主义。设有固定架，用于约束那些不挤奶时接受给药、惩罚或性使用的奶牛。到处都有赶牛棍，用来对付抗拒的奶牛、不产奶的奶牛，或任何你想听到其尖叫的奶牛。`,
				"Repopulationist": `舒适且维护良好。挤奶机经过特别设计，尽可能让怀孕的奶牛感到舒适。挤奶后，奶牛可以从多种柔软的家具中选择，舒适得大多数奶牛都会很快入睡。`,
				"Eugenics": `舒适、维护良好且监控严密。奶牛始终受到追踪，以确保没有人试图通过怀孕来提高产奶量。`,
				"Asset Expansionist": `乍看之下具有误导性的工业化外观。尽管这里的奶牛是自由放养的，但设施安装了吊索和起重机系统，让乳房巨大的奴隶可以用悬挂在天花板上的乳房四处走动。`,
				"Transformation Fetishist": `乍一看像是医疗设施。改造与生产同样重要：这里就有手术和药物注射机器。`,
				"Gender Radicalist": `舒适且维护良好。挤奶机配有肛周振动器，在奴隶射精时从肛门到阴茎进行按摩。`,
				"Gender Fundamentalist": `舒适且维护良好。挤奶机配有振动器，让奶牛在挤奶时也能达到高潮。`,
				"Physical Idealist": `可能会被误认为是配有挤奶机的健身房。这里的奶牛需要在挤奶间隙保持健康，因为最好的奶来自健康、肌肉发达且强壮的牛。`,
				"Supremacist": `简朴，因为非人奶牛只需要这些。到处都有赶牛棍，用来对付抗拒的奶牛、不产奶的奶牛，或任何你想听到其尖叫的非人奶牛。`,
				"Subjugationist": `十分简陋，因为这就是 ${V.arcologies[0].FSSubjugationistRace}奶牛所需要的。这里到处都有电击棒，用来对付顽固的奶牛、不产奶的奶牛或 ${V.arcologies[0].FSSubjugationistRace} 想听其惨叫的奶牛。`,
				"Paternalist": `十分舒适且保养良好。这里没有围栏，而是 ${this.facility.name} 采用开放式机器布局，奶牛可以自由使用，还有一个宜人的公共区域供它们事后放松。`,
				"Pastoralist": `采用了最先进的技术，但外观设计极为巧妙，看起来就像一座谷仓。所有先进机械在不使用时都会收起，让奶牛们身处干净、通风的田园天堂。这里散发着夏日的气息。`,
				"Maturity Preferentialist": `温馨宜人，像家一样。挤奶结束后，奶牛们可以从种类繁多的柔软家具中挑选，舒适得让大多数奶牛很快就沉沉睡去。`,
				"Youth Preferentialist": `实用又充满乐趣。这里有各种有趣的活动，让奶牛们在挤奶间隙保持愉悦，这些活动都巧妙地针对乳房巨大的女孩进行了改造。`,
				"Body Purist": `采用了最先进的技术，并且一尘不染。这里的一切关注点都在奶牛身上，让它们保持快乐、高效且纯净。`,
				"Slimness Enthusiast": `相当不同寻常。由于在这里挤奶的奶牛不一定拥有巨大的乳房，这里的挤奶机可以适应从任何身体中抽取乳汁。`,
				"Hedonistic": `舒适又充满乐趣。隔间里铺满了厚实柔软的枕头，供奶牛在连接挤奶机时躺卧，还有许多玩具可供挤奶时使用。这里的奶牛被期望在挤奶间隙暴饮暴食，因为最好的奶来自那些无法活动、被食物塞满且极其肥胖的牛。`,
				"Intellectual Dependency": `简单又充满乐趣。即使是再笨的奶牛也能轻松就位准备挤奶，而且有各种各样的活动让奶牛们在挤奶间隙保持愉悦。`,
				"Slave Professionalism": `实用且干净。这里有大量富有教育意义的纪录片和书籍供奶牛在挤奶机工作时阅读，以保持头脑敏锐。`,
				"Petite Admiration": `舒适且维护良好。虽然是为迷你奶牛设计的，但为巨大乳房设置的容纳空间让即使是最瘦长的牛也能使用这些机械。`,
				"Statuesque Glorification": `舒适且维护良好。虽然设计用于高大的奶牛，但对大乳房的适应性使得即使是较矮的牛也能使用这些设备；即使它们需要帮助才能到达。`,
				"standard": `舒适且维护良好。这里有舒适的休息区供奶牛挤奶后躺卧，还有健身器材让它们保持健康。`,
			};
		}

		const res = FS[V.dairyDecoration];
		if (!res) {
			throw new Error(`在 decorations() 中发现了未知的 V.dairyDecoration 值 '${fsDecoCn(V.dairyDecoration)}'。`);
		}
		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps}可容纳${V.dairy}名挤奶者。目前${V.dairyName}中${this.facility.hostedSlaves() === 1 ? 'is' : 'are'}${numberWithPluralOne(this.facility.hostedSlaves(), 'cow')}正在被挤奶。`,
			removeSlave: "被挤奶",
		};
	}

	/** @returns {FC.IUpgrade[]}*/
	get upgrades() {
		return [
			{
				property: "dairyFeedersUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps} 配备了正常喂养和清洁奴隶的设施。`,
						link: `用插管装置升级挤奶机`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护成本`],
					},
					{
						value: 1,
						text: `挤奶机可以将喂食器固定在奴隶口中，并向其体内注射药物，确保理想的营养与产量。`,
					}
				],
			},

			{
				property: "dairyPregUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}尚未准备好支持奶牛怀孕，因此不能用于出租有生育能力的奴隶的子宫。`,
						link: `升级乳品设施以支持怀孕`,
						cost: 2500 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护成本`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps} 可以支持母牛怀孕。`,
					}
				],
			},
			{
				property: "dairyStimulatorsUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps} 不会自动实施肛交。`,
						link: `用肛交器升级榨精机`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护成本`],
					},
					{
						value: 1,
						text: `挤奶机装有可往复运动的假阳具，能够对奴隶进行肛交，并输送额外的营养和药物。 ${V.seeDicks ? `前列腺刺激还有助于在适当情况下增加精液的产量。` : ``}`,
					}
				],
			},
			{
				property: "dairyPrepUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}'工业机器只能接受孔洞松弛的奴隶。`,
						link: `安装准备阶段的强奸者`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						prereqs: [
							(V.dairyPregSetting === 2 || V.dairyStimulatorsSetting === 2)
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps} 配有一个预备扩张器，旨在撑开奴隶以便整合。`,
					}
				],
			},
			{
				property: "dairyRestraintsUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps} 未配备约束不驯奶牛的装置。`,
						link: `为奶牛场安装挤奶架`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
					},
					{
						value: 1,
						text: `${this.facility.nameCaps} 配备了约束奶牛的装置。`,
					}
				],
			},
			{
				property: "dairyHyperPregRemodel",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}'其挤奶架可改造，以容纳超孕牛只。`,
						link: `扩展挤奶架`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						prereqs: [
							!!V.seeHyperPreg,
							V.dairyRestraintsSetting === 2,
							V.dairyStimulatorsSetting === 2,
							V.dairyFeedersSetting === 2,
							V.dairyPregSetting > 0,
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}'其挤奶架已改造，以便为奶牛的异常妊娠提供生长空间。`,
					}
				],
			},
			{
				property: "dairySlimMaintainUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `挤奶过程会使奶牛的乳房正常增大。`,
						link: `优化挤奶流程以保持较小的乳房尺寸`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;
							V.dairySlimMaintain = 1;
						},
						prereqs: [
							V.arcologies[0].FSSlimnessEnthusiast > 80,
						],
					},
					{
						value: 0,
						upgraded: 1,
						text: `挤奶过程会使奶牛的乳房正常增大。`,
						link: `优化挤奶流程以保持较小的乳房尺寸`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += 0.1;
							V.dairySlimMaintain = 1;
						},
						prereqs: [
							V.arcologies[0].FSSlimnessEnthusiast > 20,
							V.arcologies[0].FSSlimnessEnthusiast <= 80,
						],
					},
					{
						value: 1,
						text: V.arcologies[0].FSSlimnessEnthusiast > 20
							? `得益于生态建筑致力于追求更纤细奴隶的时尚潮流所推动的进步, ${this.facility.name} 已更新，配备针对小乳房的优化挤奶器，以及定制药物方案，可在保持时尚小乳房尺寸的同时榨取最大产量。`
							: `${this.facility.name} 已更新，配备针对小乳房优化的挤奶器和定制药物方案，可在不引起过度增长的情况下榨取最大产量。`,
					}
				],
			},
			{
				property: "dairyUpgradeMenials",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `没有为低等生物反应器挤乳的设施。`,
						link: `添加水管接口`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						prereqs: [
							!FutureSocieties.isActive('FSPaternalist'),
						],
					},
					{
						value: 1,
						text: V.menialBioreactors > 0
							? `杂役生物反应器被束缚在各处每一个闲置空间里。软管从她们的乳头${V.seeDicks > 0 ? ` and penises` : ``} 连入机器，再从机器连入她们口中${V.seeDicks > 0 ? `，肛门，以及她们孕肚下方的阴户` : ` and anuses`}.`
							: `除了标准的挤乳机之外, ${this.facility.name}包含许多软管接口，供低级生物反应器使用。如果有空间，你拥有的任何低级挤奶工都可以放置在任何空余的地方并连接上。`,
					}
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		// TODO: Add a setting to respect Virginity. Default will take virginities.
		// Variables below preserve the current setting so effects know which setting they are transitioning from.
		let currentFeederSetting = V.dairyFeedersSetting;
		let currentPregSetting = V.dairyPregSetting;
		let currentStimulatorSetting = V.dairyStimulatorsSetting;
		let currentRestraintSetting = V.dairyRestraintsSetting;
		return [
			{
				property: "dairyFeedersSetting",
				prereqs: [
					 V.dairyFeedersUpgrade > 0,
				],
				options: [
					{
						get text() { return `喂食器已被禁用。`; },
						link: `Deactivate`,
						value: 0,
						handler: App.UI.DialogHandler(() => {
							// This ensures the current settings gets updated correctly after someone selects a setting.
							const output =	this._feederEffect(currentFeederSetting);
							currentFeederSetting = 0;
							return output;
						}),
					},
					{
						get text() { return `喂食器处于活动状态。`; },
						link: `Moderate`,
						value: 1,
						handler: App.UI.DialogHandler(() => {
							const output =	this._feederEffect(currentFeederSetting);
							currentFeederSetting = 1;
							return output;
						 }),
					},
					{
						get text() { return `喂养系统是工业化的。`; },
						link: `Industrial`,
						value: 2,
						handler: App.UI.DialogHandler(() => {
							const output =	this._feederEffect(currentFeederSetting);
							currentFeederSetting = 2;
							return output;
						 }),
						prereqs: [
							V.dairyRestraintsSetting > 1,
						],
					},
				],
			},
			{
				property: "dairyPregSetting",
				prereqs: [
					V.dairyPregUpgrade > 0,
				],
				options: [
					{
						get text() { return `能生育的母牛的子宫不出租。`; },
						link: `不可出租`,
						value: 0,
						handler: App.UI.DialogHandler(() => {
							const output = this._pregEffects(currentPregSetting);
							currentPregSetting = 0;
							return output;
						}),
					},
					{
						get text() { return `多产的母牛的子宫可供出租。`; },
						link: `Moderate`,
						value: 1,
						handler: App.UI.DialogHandler(() => {
							const output = this._pregEffects(currentPregSetting);
							currentPregSetting = 1;
							return output;
						}),
						note: `${V.arcologies[0].FSGenderRadicalistResearch === 1 ? `Requires sodomizers to be active in order to impregnate anal wombs.` : ``}`

					},
					{
						get text() { return `多产的母牛的子宫被工业化利用。`; },
						link: `Industrial`,
						value: 2,
						handler: App.UI.DialogHandler(() => {
							const output = this._pregEffects(currentPregSetting);
							currentPregSetting = 2;
							return output;
						}),
						prereqs: [
							V.dairyRestraintsSetting > 1,
						],
						note: `${V.arcologies[0].FSGenderRadicalistResearch === 1 ? `需要施暴者激活才能使肛门子宫受孕。` : ``}`
					},
					{
						get text() { return `多产的母牛的子宫已被充分利用到极限。`; },
						link: `批量生产`,
						value: 3,
						handler: App.UI.DialogHandler(() => {
							const output = this._pregEffects(currentPregSetting);
							currentPregSetting = 3;
							return output;
						}),
						prereqs: [
							V.seeExtreme > 0,
							V.seeHyperPreg > 0,
							V.dairyRestraintsSetting > 1,
							V.dairyHyperPregRemodel === 1,
						],
						note: `${V.arcologies[0].FSGenderRadicalistResearch === 1 ? `Requires sodomizers to be active in order to impregnate anal wombs.` : ``}`
					},
				],
			},
			{
				property: "dairyStimulatorsSetting",
				prereqs: [
					 V.dairyStimulatorsUpgrade > 0,
				],
				options: [
					{
						get text() { return `施虐者处于非活动状态。`; },
						link: `Deactivate`,
						value: 0,
						handler: App.UI.DialogHandler(() => {
							const option = this._stimulatorEffects(currentStimulatorSetting);
							currentStimulatorSetting = 0;
							return option;
						}),
					},
					{
						get text() { return `施虐者处于活动状态。`; },
						link: `Moderate`,
						value: 1,
						handler: App.UI.DialogHandler(() => {
							const option = this._stimulatorEffects(currentStimulatorSetting);
							currentStimulatorSetting = 1;
							return option;
						}),
					},
					{
						get text() { return `鸡奸者们采用工业化手段，使用马阴茎大小的假阳具。`; },
						link: `Industrial`,
						value: 2,
						handler: App.UI.DialogHandler(() => {
							const option = this._stimulatorEffects(currentStimulatorSetting);
							currentStimulatorSetting = 2;
							return option;
						}),
						prereqs: [
							!!V.seeExtreme,
							V.dairyRestraintsSetting > 1,
						],
					},
				],
			},
			{
				property: "dairyRestraintsSetting",
				prereqs: [
					 V.dairyFeedersUpgrade > 0,
				],
				options: [
					{
						get text() { return `母牛只在必要时才被约束，让顺从的母牛得以自由活动。`; },
						link: `自由放养`,
						value: 0,
						handler: App.UI.DialogHandler(() => {
							const option = this._restraintEffects(currentRestraintSetting);
							currentRestraintSetting = 0;
							return option;
						}),
					},
					{
						get text() { return `奶牛在挤奶时会被束缚，让机器充分发挥作用。`; },
						link: `限制奶牛`,
						value: 1,
						handler: App.UI.DialogHandler(() => {
							const option = this._restraintEffects(currentRestraintSetting);
							currentRestraintSetting = 1;
							return option;
						}),
					},
					{
						get text() { return `奶牛会被永久束缚，从而可以使用连最忠心的奶牛都会退缩的工业技术。`; },
						link: `永久机械挤奶`,
						value: 2,
						handler: App.UI.DialogHandler(() => {
							const option = this._restraintEffects(currentRestraintSetting);
							currentRestraintSetting = 2;
							return option;
						}),
					},
				],
			},
			{
				property: "createBioreactors",
				prereqs: [
					V.bioreactorsAnnounced !== 0,
					V.dairyRestraintsSetting === 2,
					V.dairyStimulatorsSetting === 2,
					V.dairyFeedersSetting === 2,
				],
				options: [
					{
						get text() { return `完美化的奶牛将被保留为奴隶。`; },
						link: `Deactivate`,
						value: 0,
					},
					{
						get text() { return `完美化的奶牛将被转化为设备，永久脱离奴隶身份。`; },
						link: `Convert`,
						value: 1,
					},
				],
			},
			{
				property: "dairySlimMaintain",
				prereqs: [
					 !!V.dairySlimMaintainUpgrade,
				],
				options: [
					{
						get text() { return `挤奶将照常进行，并允许较瘦奴隶的乳房扩张。`; },
						link: `正常运作`,
						value: 0,
						note: `这不会移除现有的泌乳植入物。`
					},
					{
						get text() { return `挤奶会限制较瘦奴隶的乳房发育，同时最大化她们的产奶量。`; },
						link: `保持胸部大小`,
						value: 1,
						note: `这将允许自动施用催乳药物。`
					},
				],
			},
			{
				property: "dairyImplantsSetting",
				prereqs: [
					 V.dairySlimMaintain === 0,
				],
				options: [
					{
						get text() { return `天生泌乳的奶牛、乳房不泌乳的奶牛以及无法产生精液的奶牛将接受泌乳植入手术以提高产奶量。前列腺功能正常的奶牛将接受强化。`; },
						link: `最大化所有生产`,
						value: 0,
					},
					{
						get text() { return `所有奶牛都将接受泌乳植入手术以提高产奶量。`; },
						link: `最大化产奶量`,
						value: 1,
					},
					{
						get text() { return `奶牛不会为了最大化产量而接受外科手术。`; },
						link: `限制最大化手术`,
						value: 2,
					},
					{
						get text() { return `无法产生精液且不泌乳的奶牛将接受手动刺激，以促进自然分泌。`; },
						link: `鼓励自然泌乳`,
						value: 3,
					},
				],
			},
			{
				property: "dairyWeightSetting",
				prereqs: [],
				options: [
					{
						get text() { return `奶牛的饮食未受到监控。`; },
						link: `Deactivate`,
						value: -1,
					},
					{
						get text() { return `奶牛至少被养得胖乎乎的。`; },
						link: `Chubby`,
						value: 0,
						note: V.dairySlimMaintainUpgrade === 1 || V.arcologies[0].FSSlimnessEnthusiast > 20
							? `苗条度控制将覆盖所有体重设置。`
							: null,
					},
					{
						get text() { return `奶牛被养得过胖了。`; },
						link: `Overweight`,
						value: 1,
						note: V.dairySlimMaintainUpgrade === 1 || V.arcologies[0].FSSlimnessEnthusiast > 20
							? `苗条度控制将覆盖所有体重设置。`
							: null,
					},
					{
						get text() { return `奶牛正在被养肥。`; },
						link: `Fat`,
						value: 2,
						note: V.dairySlimMaintainUpgrade === 1 || V.arcologies[0].FSSlimnessEnthusiast > 20
							? `苗条度控制将覆盖所有体重设置。`
							: null,
					},
					{
						get text() { return `奶牛被养得非常肥。`; },
						link: `非常胖`,
						value: 3,
						note: V.dairySlimMaintainUpgrade === 1 || V.arcologies[0].FSSlimnessEnthusiast > 20
							? `苗条度控制将覆盖所有体重设置。`
							: null,
					},
					{
						get text() { return `牛被养得太肥，几乎动弹不得。`; },
						link: `Immobile`,
						value: 4,
						note: V.dairySlimMaintainUpgrade === 1 || V.arcologies[0].FSSlimnessEnthusiast > 20
							? `苗条度控制将覆盖所有体重设置。`
							: null,
					},
				],
			},
			{
				property: "milkmaidImpregnates",
				prereqs: [
					 !!S.Milkmaid,
				],
				options: [
					{
						get text() { return `${S.Milkmaid.slaveName} 不会让母牛保持怀孕 ${getPronouns(S.Milkmaid).himself}。`; },
						link: `Forbid`,
						value: 0,
					},
					{
						get text() { return `让奶牛保持怀孕是其中的一部分 ${S.Milkmaid.slaveName}'s job.`; },
						link: `Allow`,
						value: 1,
					},
				],
			},
			{
				property: "dairyHormonesSetting",
				prereqs: [],
				options: [
					{
						get text() { return `激素的使用由你自行决定。`; },
						link: `Deactivate`,
						value: -1,
					},
					{
						get text() { return `不会给奶牛使用激素。`; },
						link: `无激素`,
						value: 0,
						note: `尽可能有利于产奶。`,
					},
					{
						get text() { return `会给奶牛使用激素。`; },
						link: `常规剂量`,
						value: 1,
						note: `尽可能有利于产奶。`,
					},
					{
						get text() { return `奶牛将接受强效激素治疗。`; },
						link: `最大剂量`,
						value: 2,
						note: `尽可能有利于产奶。`,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get stats() {
		return App.UI.DOM.makeElement("div", App.Facilities.Dairy.Stats(true));
	}

	/** @returns {HTMLDivElement} */
	get warning() {
		const div = document.createElement("div");
		if (V.dairyPregSetting > 1 || V.dairyFeedersSetting > 1 || V.dairyStimulatorsSetting > 1) {
			App.Events.addNode(div, [
				`<span class="warning">当前的挤奶机设置将对奶牛的身体和心理产生剧烈且可能不可逆的影响。</span>`
			]);
		}
		return div;
	}

	/**
	 * Effects for Feeder Options
	 * @param {number} prevSetting
	 */
	_feederEffect(prevSetting) {
		const text = [];
		const cowCount = this.facility.hostedSlaves();

		// Industrial and more than 1 slave
		if (V.dairyRestraintsSetting === 2 && cowCount > 2) {
			if (prevSetting === 2) {
				text.push(`挤奶机齐刷刷地从奴隶们的喉咙里抽出喂食管。奴隶们干呕咳嗽，成串的喂食液和唾液在她们的嘴唇与喂食阳具的头部之间牵连。`);
				if (V.dairyFeedersSetting === 1) {
					text.push(`这些喂食器仍留在她们脸旁，以便奴隶们一旦饿了就能吮吸它们；她们很快就会饿的。`);
				}
				text.push(`奴隶们的嘴和舌头都非常疲惫，大多数奴隶张着嘴、吐着舌头休息。`);
			} else if (V.dairyFeedersSetting === 2 && prevSetting < 2) {
				text.push(`挤奶机齐刷刷地将喂食管插入奴隶们的口中，直抵喉咙深处。就位后，它们开始对奴隶们的嘴进行抽插，奴隶们一边干呕挣扎，一边努力适应在这种状态下如何呼吸。等到每个奴隶不再惊慌、呼吸恢复规律后，机器发出液压声响，她们头部旁装有营养液的透明储液罐开始排空。奴隶们拼命吞咽，腹部因营养和药物而开始胀大。`);
			}
		}

		return text.join(' ');
	}

	/**
	 * Effects for Pregnancy Options
	 * @param {number} prevSetting
	 */
	_pregEffects(prevSetting) {
		const text = [];
		let vaginaCount = 0;
		let fertileCount = 0;
		if (V.dairyPregSetting >= 2) { // Industrial - will ignore chastity belts as they should be removed via other actions.
			for (const slave of this.facility.employees()) {
				let removed = false;
				const {He, him, his} = getPronouns(slave);
				if (slave.vagina.isBetween(-1, 3) && V.dairyPrepUpgrade === 0) { // 0, 1, 2
					text.push(`${slave.slaveName}的挤奶机弹出了${him}，因为指定的假阳具无法塞入${his}紧窄的阴道。<span class="yellow">${He}已被逐出${this.facility.name}。</span>`);
					removeJob(slave, Job.DAIRY);
					removed = true;
				}
				WombCleanGenericReserve(slave, "incubator", 9999);
				WombCleanGenericReserve(slave, "nursery", 9999);
				if ((slave.broodmother > 0 || slave.bellyImplant !== -1) && !removed) {
					text.push(`${slave.slaveName}'s milking machine ejects ${him}, 因为它检测到异物位于 ${his} 子宫阻碍了其必需的功能。 <span class="yellow">${He} has been kicked out of ${this.facility.name}.</span>`);
					removeJob(slave, Job.DAIRY);
					removed = true;
				}
				if (!removed && slave.vagina.isBetween(-1, 3) && V.dairyPrepUpgrade === 1 ) {
					text.push(`挤奶机检测到 ${slave.slaveName}'s ${vaginaDesc(slave, true)}对于它巨大的假阳具来说太紧了，而且 <span class="change positive">mercilessly fucked and stretched</span> by the preparatory raper.`);
					if (slave.vagina === 0) {
						text.push(`This breaks in ${his} <span class="virginity loss">处女的小穴。</span>`);
					}
					slave.vagina = 3;
				}
				if (!removed && slave.vagina > -1) {
					vaginaCount++;
					// Don't need to check mPreg here as will have vagina
					if (isFertile(slave, !fertKnown(slave) && !isMenstruating(slave))) {
						fertileCount++;
					}
				}
			}
		}

		// Industrial
		if (vaginaCount > 2 && V.dairyRestraintsSetting === 2) {
			// Going from none or normal to industrial.
			if (V.dairyPregSetting >= 2 && prevSetting < 2) {
				if (prevSetting === 1) {
					text.push(`挤奶机齐刷刷地将假阳具从奴隶的阴道中抽出。`);
				}

				text.push(`辅助药物注射器嘶嘶作响，奴隶们被注入促进自然润滑的药物。奴隶们开始不自在地扭动，感觉到自己的阴道开始流出滑腻的雌性体液。一旦机器判断其奴隶的阴道已足够湿润，便会备好一根巨大的假阳具。奴隶们看不到自己的下身，但假阳具的顶端一碰到她们阴唇边缘，她们便开始了`);
				text.push(`本能地挣扎着对抗束缚${V.dairyFeedersSetting < 2 ? '，而精力更旺盛的那些开始哭泣': ''}.`);
				text.push(`当巨大的阳具开始喷射 ${fertileCount > 0 ? `生育药物和精液` : `curatives and drugs`}, 它们便将所有抵抗从这些可怜的母牛体内驱赶殆尽。`);
			} else if (V.dairyPregSetting < 2 && prevSetting >= 2) {
				text.push(`挤奶机齐刷刷地从奴隶体内抽出那些狰狞的假阳具'被拉伸的阴道。她们的阴部' 随着阳具滑出，被过度催发的天然润滑液大量分泌，每个松弛的阴道都涌出一股积压的女性体液。`);
				if (V.dairyFeedersSetting < 2) {
					text.push(`奴隶们因饱胀感骤然减轻而如释重负地呻吟。被那样贯穿肯定相当不舒服。`);
				} else {
					text.push(`奴隶们默不作声，因为她们的嘴和喉咙正被喂食器抽插着，但大多数人还是在束缚中稍稍放松了些。`);
				}
				if (V.dairyPregSetting === 1) {
					text.push(`机器确实用尺寸更合理的阳具替换了抽出的假阳具并重新开始抽插，但奴隶们还是松了一口气。`);
				}
			}
		}

		return text.join(' ');
	}

	/**
	 * Effects for Anal Stimulator Options
	 * @param {number} prevSetting
	 */
	_stimulatorEffects(prevSetting) {
		const text = [];
		let cowCount = this.facility.hostedSlaves();
		let mpregCount = 0;

		// Ignores chastity as industrial settings strip slaves.
		if (V.dairyStimulatorsSetting === 2) {
			for (const slave of this.facility.employees()) {
				if (slave.anus.isBetween(-1, 3)) {
					const {He, him, his} = getPronouns(slave);
					if (V.dairyPrepUpgrade === 0) {
						text.push(`${slave.slaveName}'s milking machine ejects ${him}, 因为它无法将其巨大的肛用假阳具塞入 ${his} 紧绷的肛门。<span class="yellow">${He} has been kicked out of ${this.facility.name}.</span>`);
						removeJob(slave, Job.DAIRY);
						cowCount--;
						continue;
					} else {
						text.push(`The milking machine detects ${slave.slaveName}'s ${anusDesc(slave, true)} 太紧，容不下其巨大的肛用假阳具，并且 <span class="change positive">mercilessly fucked and stretched</span> by the preparatory raper.`);
						if (slave.anus === 0) {
							text.push(`This breaks in ${his} <span class="virginity loss">virgin anus.</span>`);
						}
						slave.anus = 3;
					}
				}

				if (slave.mpreg === 1 && isFertile(slave, !fertKnown(slave) && !isMenstruating(slave))) {
					mpregCount++;
				}
			}
		}

		// Industrial
		if (V.dairyStimulatorsSetting === 2 && cowCount > 2) {
			// This works for both setting 0 and setting 1.
			text.push(`挤奶机齐刷刷地将假阳具深深捅入奴隶们的肛门，向她们的直肠深处射出大量润滑液。奴隶们被突如其来的温热滑腻液体惊得一愣，随后在阳具从臀部抽出时放松下来。然而她们的解脱十分短暂，因为她们的屁眼只空了片刻。尺寸尚可的假阳具被换成了马屌大小的假阳具。奴隶们一感觉到这些庞然阳具的顶端不可阻挡地顶住她们的括约肌，`);
			text.push(`他们开始 ${V.dairyFeedersSetting < 2 ? 'scream and struggle instinctively' : 'struggle wildly'}. 随着这场将在可预见的未来定义他们存在的持续肛虐正式开始，他们的 ${V.dairyFeedersSetting < 2 ? 'whining' : 'wriggling'}`);
			text.push(`随着每个奴隶筋疲力尽、瘫软在束缚装置中而逐渐减弱。机器毫不在意，继续着无情的鸡奸。`);
			if (mpregCount > 0 && V.dairyPregSetting > 0) {
				text.push(`定期地，假阳具会排出 ${V.dairyPregSetting > 1 ? `a massive amount of ` : ``}将精液和生育药物注入拥有可受孕肛门子宫的奴隶体内。`);
			}
		} else if (V.dairyStimulatorsSetting < 2 && prevSetting > 0 && cowCount > 2) {
			text.push(`挤奶机器齐刷刷地收回它们的 ${prevSetting === 2 ? 'gargantuan ' : ''}奴隶的 ${prevSetting === 2 ? 'loosened ' : ''}肛门。`);

			if (prevSetting === 2) {
				if (V.dairyFeedersSetting < 2) {
					text.push(`几个精力较充沛的奴隶开始如释重负地低声哭泣。`);
				} else {
					text.push(`奴隶们默不作声，因为他们的嘴和喉咙正被喂食器抽插，但大多数人如释重负地瘫靠在机器上。`);
				}

				if (V.dairyStimulatorsSetting === 1) {
					text.push(`随着她们的括约肌从大敞逐渐恢复到只是松弛洞开。机器把抽出的假阳具换成只是尺寸偏大的阳具，但奴隶们被插入时几乎毫无反应。经历了括约肌所受的那一切之后，一根仅仅很大的鸡巴对她们来说算不了什么。`);
				}
			}
		}

		return text.join(' ');
	}

	/**
	 * Effects for Restraint Options
	 * @param {number} prevSetting
	 */
	_restraintEffects(prevSetting) {
		const text = [];
		let cowCount = this.facility.hostedSlaves();
		const {He: HeU, he: heU, him: himU, his: hisU, himself: himselfU} = getNonlocalPronouns(V.seeDicks);

		if (V.dairyRestraintsSetting > 0) {
			for (const slave of this.facility.employees()) {
				if (slave.indentureRestrictions > 1 || (slave.indentureRestrictions > 0 && V.dairyRestraintsSetting === 1)) {
					const {He, he, him} = getPronouns(slave);
					text.push(`${slave.slaveName}'s milking machine declines to restrain ${him}, since ${he} 被登记为受契约约束的仆役，免受束缚挤奶。 <span class="yellow">${He} has been kicked out of ${this.facility.name}.</span>`);
					removeJob(slave, Job.DAIRY);
					cowCount--;
				} else if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1 && FutureSocieties.isActive('FSRestart')) {
					const {He, he, him} = getPronouns(slave);
					text.push(`${slave.slaveName}'s milking machine declines to restrain ${him}, since ${he} 是精英育种者，不符合受束缚挤奶的条件。 <span class="yellow">${He} has been kicked out of ${this.facility.name}.</span>`);
					removeJob(slave, Job.DAIRY);
					cowCount--;
				} else if (V.dairyRestraintsSetting === 2) {
					// Strip slave for Industrial Processing
					App.Facilities.Dairy.strip(slave);
				}
			}
		}
		if (cowCount > 1) {
			if (V.dairyRestraintsSetting === 1 && prevSetting === 0) {
				text.push(`下一头踉跄着走到挤奶机前被榨干的奶牛被其束缚装置轻柔而坚定地环抱住，让它得以吮吸 ${himU} 干燥并违反 ${himU} 不顾 ${hisU} feelings. Most of the cows accept this new wrinkle in their lives, since the restraints let them go afterward, and the milking machines bring temporary relief. Some, however, begin to regard the machines with concern.`);
			} else if (V.dairyRestraintsSetting === 0 && prevSetting === 1) {
				text.push(`下一头踉跄着走到挤奶机前被榨干的奶牛发现， ${hisU} 惊讶于 ${heU} 吸吮时未被束缚 ${himU} 干燥。 ${HeU} 摆动着身体进行实验，确认 ${heU} 的确可以拉 ${himselfU} away from its ministrations if ${heU}的愿望。这种行为对奶牛几乎没有实际影响，因为它们仍然需要机器提供的缓解。`);
			} else if (V.dairyRestraintsSetting === 2 && prevSetting < 2) {
				if (S.Milkmaid) {
					const {his} = getPronouns(S.Milkmaid);
					text.push(`${S.Milkmaid.slaveName} 已从 ${his} 挤奶女工一职，因为工业化的奶牛场实现了 ${his} 职责。`);
					removeJob(S.Milkmaid, Job.MILKMAID);
				}
				text.push(`下一头踉跄着走到挤奶机前被榨干的奶牛, ${hisU} 在被锁进束缚装置之前被彻底剥光。`);
				text.push(`当 ${heU} 被挤奶后试图站起来, ${heU}中移除${hisU} 突然惊恐地意识到机器不会让她 ${himU}去。它继续向 ${hisU}身体添加液体，并从 ${hisU}乳头移除它们，忽略 ${hisU}日益加剧的恐慌，${heU} 实现到它将要 ${hisU} 新的伴侣和爱人，亲密程度远超任何可能的人类关系。其他奶牛们对它们的机器心生恐惧，但乳房内不断增加的压力迫使它们在恐惧中接受被囚禁的命运。`);
			} else if (V.dairyRestraintsSetting < 2 && prevSetting === 2) {
				text.push(`下一次一头母牛结束强化挤奶期时, ${hisU} 限制装置松开了。 ${HeU} 很长时间一动不动，仿佛 ${heU} 无法相信 ${heU} 至少在即时和局部意义上是自由的。最后， ${heU} 撕开 ${himselfU} out of ${hisU} 挤奶机的怀抱，浓稠的液体成缕牵向 ${hisU} 的孔洞， ${heU} 将每一个从其对应的端口上拔下。`);
			}
		}

		return text.join(' ');
	}

	/** @returns {HTMLDivElement[]} */
	get customNodes() {
		return [
			this.warning,
		];
	}
};
