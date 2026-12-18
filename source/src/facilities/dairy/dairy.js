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

		V.nextButton = "Back to Main";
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
			text.push(`${this.facility.nameCaps} is working steadily.`);

			if (V.dairyRestraintsUpgrade === 1 && V.dairyRestraintsSetting > 1) {
				text.push(`Each cow is strapped into their own milking machine. The machines are set up in rows, alternating forward and backward so that the cows are interleaved as closely as possible without touching.`);

				if (V.dairyFeedersUpgrade === 1 && V.dairyFeedersSetting > 0) {
					if (V.dairyFeedersSetting === 2) {
						text.push(`A phallic feeding tube completely fills each cow's mouth and throat, making it eerily quiet in there. Occasionally one of the cows convulses when a particularly long rush of food and drugs flows down their gullet.`);
					} else {
						text.push(`当需要喂食时，一根阳具会伸入母牛的口中。`);
					}
				}
				if (V.dairyStimulatorsUpgrade === 1 && V.dairyStimulatorsSetting > 0) {
					if (V.dairyStimulatorsSetting === 2) {
						text.push(`Every cow is being sodomized by a massive phallus. Most are pumping away gently, the strokes taking a long time to push the half-${V.showInches === 2 ? `yard` : `meter`} of shaft into each slave's rectum and pull it out again. When a slave's balls are ready to give cum, however, the pace quickens, and the agonized slave wriggles in involuntary desperation to escape until they finally stiffen, squirt, and slump in exhaustion.`);
					} else {
						text.push(`Each cow's anus is periodically fucked by a machine phallus that ejaculates hydration directly up their butt. When a slave's balls are ready to give cum, they are mercilessly sodomized until prostate stimulation forces an orgasm.`);
					}
				}
				if (V.dairyPregUpgrade === 1 && V.dairyPregSetting > 0) {
					const DrugPlus = V.dairyPregSetting === 3;
					if (V.dairyPregSetting >= 2) {
						text.push(`可受孕母牛的阴道不断被巨大的假阳具插入，这些假阳具会射精 ${DrugPlus ? 'extra strong' : ''} fertility drugs${DrugPlus ? ' 进入他们逐渐膨胀的子宫' : ''}.`);
						text.push(`The drugs ${DrugPlus ? '诱发强烈的兴奋和' : 'produce'} 女性淫液过多，因此持续不断的假阳具强暴填满了 ${this.facility.name} with occasional gushing noises${DrugPlus ? ' and nonstop moaning' : ''}.`);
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
			text.push(`${this.facility.nameCaps} is sparsely populated.`);
		} else if (S.Milkmaid) {
			text.push(`${S.Milkmaid.slaveName} is alone in ${this.facility.name}, 除了清洁和维护设备之外无事可做。`);
		} else {
			text.push(`${this.facility.nameCaps} is empty and quiet.`);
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
				"Egyptian Revivalist": `The screens there list a tally of each slave's contributions to the harvest this season. They also identify related slaves who occupy multi-slave milking machines so that they may feed each other directly.`,
				"Edo Revivalist": `从这里望出去，是一幅奇异而矛盾的景象: 现代奴隶制与科技美丽而可怖的结合，置身于榻榻米和和纸隔扇之间。`,
				"Arabian Revivalist": `从这里望出去，是一幅奇异而矛盾的景象: 现代奴隶制与技术的美丽而可怕的结合，置身于色彩鲜亮的瓷砖墙壁之内。`,
				"Chinese Revivalist": `The milking machines are fascinating: 它们被包裹在装饰性雕刻中，使奴隶们看起来仿佛被中国传统描绘的狮子、熊和龙所拥抱。`,
				"Antebellum Revivalist": `The gallery is richly decorated like an opera box, providing a comfortable spot to view the factory floor below. On one wall, long lines of chalk form a grid, with each row corresponding to one of the cattle. A little photograph, the cow's name, and various stats, such as asset volume and productivity, fill out the columns.`,
				"Chattel Religionist": `它将囚犯展示为活生生的教训，让他们在由技术创造的炼狱中赎罪。`,
				"Degradationist": `那里的屏幕上，在关于每个奴隶的大量事实和数据之中，显示着他们最近的脑部扫描图。`,
				"Repopulationist": `The gallery is placed for a good view of each slave's swelling breasts and growing pregnancy. A screen is prominently displayed before each slave, detailing the number of babies she produced and the current number occupying their womb.`,
				"Eugenics": `The screens there tell very little about the slaves within. That information is privy only to Society's Elite.`,
				"Asset Expansionist": `It's designed for VIP visits, since this place is arguably the present apogee of expansionism. Nowhere else can breasts become so large. This is a place for pride.`,
				"Transformation Fetishist": `这里专为贵宾参观而设计，因为此地可以说是当今转化主义的巅峰。没有别处能让奴隶经历如此彻底的改变，从人类变成某种更低等的东西——以及某种更高等的东西。`,
				"Gender Radicalist": `画廊的位置便于看清每名奴隶'正面，从他们的头到什么's 于她们张开的双腿之间。`,
				"Gender Fundamentalist": `The gallery is placed for a good view of each slave's breasts, belly, and cunt. Visitors can critically compare each feminine advantage.`,
				"Physical Idealist": `The gallery is placed for a good view of each slave's body. Though muscles are at a lower premium here, there is intense interest in such radical changes to human biology.`,
				"Supremacist": `The screens there give information about each cow, but the data they present is also predictive. They imply a vision for a world in which more subhumans serve in this way. Many more.`,
				"Subjugationist": `那里的屏幕提供每头奶牛的信息，但所呈现的数据也具有预测性。它们暗示着一个愿景：一个更多挤奶机拥有 ${V.arcologies[0].FSSubjugationistRace} 组件的世界。要多得多。`,
				"Paternalist": `The screens there include feeds that show what media is being pumped into the slaves through their machines. It's designed to provide as much mental stimulation as possible.`,
				"Pastoralist": `The screens there let the production figures speak for themselves. There may be more personable cows out there, but they don't produce milk like these do.`,
				"Maturity Preferentialist": `The screens there give each slave's productivity and forecast it into the future. The facility is unmatched at extracting value from mature bodies.`,
				"Youth Preferentialist": `The screens there give each slave's productivity and forecast it into the future. The best bodies here have many, many years of productivity ahead of them.`,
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
				"Roman Revivalist": `is functional and clean, using traditional methods wherever possible. At one end of the long row of stalls there is an alcove with a shrine to the Roman goddess of bountiful harvests.`,
				"Neo-Imperialist": `is cold and industrial, filled with the latest in industrial harvesting technology. The slaves do their duty underneath the hanging banners of your house, reminding them who owns their very bodies and all they produce.`,
				"Aztec Revivalist": `is sterile and organized, using traditional methods wherever possible. At one end of the long row of stalls there is an alcove with a shrine to the Aztec god of the Earth.`,
				"Egyptian Revivalist": `is functional and clean, using traditional methods wherever possible. At one end of the long row of stalls there is an alcove with a shrine to the Egyptian god of bountiful harvests.`,
				"Edo Revivalist": `干净而传统。摊位用竹子和精心塑形的木材搭建，凡是能靠人力完成的事都用人力。奶牛会活动身体，并在木制踏轮上走动帮忙，把新鲜的水提升到${this.facility.name}。`,
				"Arabian Revivalist": `is clean and traditional. Its dusky stone walls keep it so warm that the cows go nude, basking in the hot sun between milkings.`,
				"Chinese Revivalist": `is clean and traditional. The stalls are constructed of bamboo and carefully shaped wood, and muscle power is used wherever possible. Cows exercise and help out by fetching and carrying as best they can.`,
				"Antebellum Revivalist": `is like a barn, and isn't kept especially clean. Each cow has a stall fitted with a harness, not unlike a saddle, and the floor is covered with a healthy layer of straw.`,
				"Chattel Religionist": `is functional and clean. There are nice quotations from the holy book on the walls, and there is a little shrine designed to allow a cow who has difficulty standing to make their devotions comfortably.`,
				"Degradationist": `is harsh and utilitarian. There are stands to restrain cows who aren't being milked for dosing, punishment, or sexual use. There are cattle prods here and there to use on resistant cows, unproductive cows, or cows one wishes to hear scream.`,
				"Repopulationist": `is comfortable and well-kept. The milking machines are specially designed to maximize a pregnant cow's comfort. After a milking, cows have a wide selection of soft furniture to choose from, so comfortable that most fall fast asleep.`,
				"Eugenics": `is comfortable, well-kept and well-monitored. Cows are kept track of at all times to make sure no-one tries to increase milk production via pregnancy.`,
				"Asset Expansionist": `looks misleadingly industrial at first glance. Though the cows here are free-range, the facility mounts a system of slings and cranes to allow slaves with massive udders to walk around with their tits suspended from the ceiling.`,
				"Transformation Fetishist": `looks like a medical facility at first glance. Transformation is just as much a priority as production: 这里就有手术和药物注射机器。`,
				"Gender Radicalist": `is comfortable and well-kept. The milking machines include perianal vibrators to massage slaves from butthole to cock while they give cum.`,
				"Gender Fundamentalist": `is comfortable and well-kept. The milking machines include vibrators so that cows can get off while they're milked.`,
				"Physical Idealist": `could be mistaken for a gym with milking machines. Cows here are expected to keep fit between milkings, since the best milk comes from cattle who are healthy, muscular, and strong.`,
				"Supremacist": `is spartan, since that's all subhuman cows need. There are cattle prods here and there to use on resistant cows, unproductive cows, or subhuman cows one wishes to hear scream.`,
				"Subjugationist": `is spartan, since that's all ${V.arcologies[0].FSSubjugationistRace} cows need. There are cattle prods here and there to use on resistant cows, unproductive cows, or ${V.arcologies[0].FSSubjugationistRace} 想听其惨叫的奶牛。`,
				"Paternalist": `is comfortable and well-kept. Rather than stalls, ${this.facility.name} 采用开放式机器布局，奶牛可以自由使用，还有一个宜人的公共区域供它们事后放松。`,
				"Pastoralist": `is state of the art, but is also brilliantly designed to look like a barn. All the advanced machinery retracts when not in use, leaving the cows in a clean, airy pastoral paradise. It smells of summer.`,
				"Maturity Preferentialist": `is inviting and homelike. After a milking, cows have a wide selection of soft furniture to choose from, so comfortable that most fall fast asleep.`,
				"Youth Preferentialist": `is functional, but fun. There are all sorts of fun activities to keep the cows amused between milkings, cleverly adapted for girls with massive mammaries.`,
				"Body Purist": `is state of the art, and spotlessly clean. All attention here is on the cows, to keep them happy, productive, and pure.`,
				"Slimness Enthusiast": `is quite unusual. Since the cows it milks may not necessarily have gigantic boobs, the milking machines here can adapt to drain cream from any body.`,
				"Hedonistic": `is comfortable and fun. The stalls are filled with thick, soft pillows to lounge on while hooked to the milking machines and with plenty of toys to make use of while getting milked. Cows here are expected to binge eat between milkings, since the best milk comes from cattle who are immobile, stuffed with food and hugely fat.`,
				"Intellectual Dependency": `is simple and fun. Getting situated for milking is easy enough for even the dumbest cow to figure out and there are all sorts of activities to keep the cows amused between milkings.`,
				"Slave Professionalism": `is functional and clean. A wide selection of informative documentaries and books are available for cows to keep their minds sharp while the milker does its business.`,
				"Petite Admiration": `is comfortable and well-kept. While designed for miniature cows, accommodations for large udders allow even the lankiest of cattle to make use of the machinery.`,
				"Statuesque Glorification": `is comfortable and well-kept. While designed for towering cows, accommodations for large udders allow even the shortest of cattle to make use of the machinery; 即使它们需要帮助才能到达。`,
				"standard": `is comfortable and well-kept. It features nice rest areas for cows to lounge in after a milking, and exercise equipment to keep them healthy.`,
			};
		}

		const res = FS[V.dairyDecoration];
		if (!res) {
			throw new Error(`Unknown V.dairyDecoration value of '${V.dairyDecoration}' found in decorations().`);
		}
		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps}可容纳${V.dairy}名挤奶者。目前${V.dairyName}中${this.facility.hostedSlaves() === 1 ? 'is' : 'are'}${numberWithPluralOne(this.facility.hostedSlaves(), 'cow')}正在被挤奶。`,
			removeSlave: "get milked",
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
						notes: [`will increase upkeep costs`],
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
						text: `${this.facility.nameCaps} is not prepared to support cow pregnancies, and therefore cannot be used to contract out fertile slaves' wombs.`,
						link: `升级乳品设施以支持怀孕`,
						cost: 2500 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`will increase upkeep costs`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps} can support cow pregnancies.`,
					}
				],
			},
			{
				property: "dairyStimulatorsUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps} does not automatically sodomize.`,
						link: `用肛交器升级榨精机`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`will increase upkeep costs`],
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
						link: `Install a preparatory raper`,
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
						link: `Expand the milking racks`,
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
						link: `Add hose hookups`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						prereqs: [
							!FutureSocieties.isActive('FSPaternalist'),
						],
					},
					{
						value: 1,
						text: V.menialBioreactors > 0
							? `Menial Bioreactors are restrained here and there, in every unused space. Hoses run from their nipples${V.seeDicks > 0 ? ` and penises` : ``} 连入机器，再从机器连入她们口中${V.seeDicks > 0 ? `，肛门，以及她们孕肚下方的阴户` : ` and anuses`}.`
							: `除了标准的挤乳机之外, ${this.facility.name} includes numerous hose hookups for menial Bioreactors. When there's space, any menial milkers you own can be placed in any empty space and connected.`,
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
						get text() { return `The feeders are active.`; },
						link: `Moderate`,
						value: 1,
						handler: App.UI.DialogHandler(() => {
							const output =	this._feederEffect(currentFeederSetting);
							currentFeederSetting = 1;
							return output;
						 }),
					},
					{
						get text() { return `The feeders are industrial.`; },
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
						link: `Not for hire`,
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
						note: `${V.arcologies[0].FSGenderRadicalistResearch === 1 ? `需要 sodomizers 激活才能使肛门子宫受孕。` : ``}`
					},
					{
						get text() { return `多产的母牛的子宫已被充分利用到极限。`; },
						link: `Mass production`,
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
						get text() { return `The sodomizers are inactive.`; },
						link: `Deactivate`,
						value: 0,
						handler: App.UI.DialogHandler(() => {
							const option = this._stimulatorEffects(currentStimulatorSetting);
							currentStimulatorSetting = 0;
							return option;
						}),
					},
					{
						get text() { return `The sodomizers are active.`; },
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
						link: `Free range`,
						value: 0,
						handler: App.UI.DialogHandler(() => {
							const option = this._restraintEffects(currentRestraintSetting);
							currentRestraintSetting = 0;
							return option;
						}),
					},
					{
						get text() { return `奶牛在挤奶时会被束缚，让机器充分发挥作用。`; },
						link: `Restrain cows`,
						value: 1,
						handler: App.UI.DialogHandler(() => {
							const option = this._restraintEffects(currentRestraintSetting);
							currentRestraintSetting = 1;
							return option;
						}),
					},
					{
						get text() { return `奶牛会被永久束缚，从而可以使用连最忠心的奶牛都会退缩的工业技术。`; },
						link: `Permanent machine milking`,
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
						link: `Normal operation`,
						value: 0,
						note: `这不会移除现有的泌乳植入物。`
					},
					{
						get text() { return `挤奶会限制较瘦奴隶的乳房发育，同时最大化她们的产奶量。`; },
						link: `Preserve breast sizes`,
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
						get text() { return `Naturally lactating cows, cows with non-lactating breasts, and cows incapable of producing cum will undergo lactation implant surgery to increase their milk output. Cows with working prostates will have them enhanced.`; },
						link: `Maximize all production`,
						value: 0,
					},
					{
						get text() { return `所有奶牛都将接受泌乳植入手术以提高产奶量。`; },
						link: `Maximize milk production`,
						value: 1,
					},
					{
						get text() { return `奶牛不会为了最大化产量而接受外科手术。`; },
						link: `Restrict maximization surgery`,
						value: 2,
					},
					{
						get text() { return `Non-lactating cows incapable of producing cum will undergo manual stimulation to promote natural production.`; },
						link: `Encourage natural lactation`,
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
						get text() { return `Cows are being kept fat.`; },
						link: `Fat`,
						value: 2,
						note: V.dairySlimMaintainUpgrade === 1 || V.arcologies[0].FSSlimnessEnthusiast > 20
							? `苗条度控制将覆盖所有体重设置。`
							: null,
					},
					{
						get text() { return `奶牛被养得非常肥。`; },
						link: `Very fat`,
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
						link: `No hormones`,
						value: 0,
						note: `尽可能有利于产奶。`,
					},
					{
						get text() { return `会给奶牛使用激素。`; },
						link: `Normal dosage`,
						value: 1,
						note: `尽可能有利于产奶。`,
					},
					{
						get text() { return `奶牛将接受强效激素治疗。`; },
						link: `Maximum dosage`,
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
				text.push(`In unison, the milking machines withdraw their feeders from the slaves' throats. The slaves gag and cough, strings of feeding fluid and saliva running between their lips and the heads of the feeding phalli.`);
				if (V.dairyFeedersSetting === 1) {
					text.push(`这些喂食器仍留在她们脸旁，以便奴隶们一旦饿了就能吮吸它们；她们很快就会饿的。`);
				}
				text.push(`奴隶们的嘴和舌头都非常疲惫，大多数奴隶张着嘴、吐着舌头休息。`);
			} else if (V.dairyFeedersSetting === 2 && prevSetting < 2) {
				text.push(`In unison, the milking machines press their feeding phalli into the slaves' mouths and down their throats. Once situated, they begin to facefuck the slaves, who gag and struggle as they figure out how to breathe while this is going on. Once each slave is no longer panicking and is inhaling and exhaling regularly, there is a hydraulic sound and the transparent reservoir of feeding fluid near their head begins to drain. The slaves swallow desperately, their bellies beginning to swell with nutrition and drugs.`);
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
					text.push(`${slave.slaveName}'s milking machine ejects ${him}, since it cannot fit the mandated dildo into ${his} tight cunt. <span class="yellow">${He} has been kicked out of ${this.facility.name}.</span>`);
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
					text.push(`The milking machine detects ${slave.slaveName}'s ${vaginaDesc(slave, true)} 对于它巨大的假阳具来说太紧了，而且 <span class="change positive">mercilessly fucked and stretched</span> by the preparatory raper.`);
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

				text.push(`The auxiliary drug injectors hiss as the slaves are filled with drugs that promote natural lubrication. The slaves begin to shift awkwardly as they feel their pussies begin to drool slick female fluids. Once a machine judges that its slave's cunt is sufficiently wet, it readies a gigantic dildo. The slaves cannot see their own groins, but as soon as the heads of the dildos touch their pussylips, they begin to`);
				text.push(`struggle instinctively against their restraints${V.dairyFeedersSetting < 2 ? '，而精力更旺盛的那些开始哭泣': ''}.`);
				text.push(`当巨大的阳具开始喷射 ${fertileCount > 0 ? `生育药物和精液` : `curatives and drugs`}, 它们便将所有抵抗从这些可怜的母牛体内驱赶殆尽。`);
			} else if (V.dairyPregSetting < 2 && prevSetting >= 2) {
				text.push(`挤奶机齐刷刷地从奴隶体内抽出那些狰狞的假阳具'被拉伸的阴道。她们的阴部' 随着阳具滑出，被过度催发的天然润滑液大量分泌，每个松弛的阴道都涌出一股积压的女性体液。`);
				if (V.dairyFeedersSetting < 2) {
					text.push(`The slaves moan with relief at the sudden reduction in fullness. Being penetrated like that must be quite uncomfortable.`);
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
						text.push(`${slave.slaveName}'s milking machine ejects ${him}, 因为它无法将其巨大的肛用假阳具塞入 ${his} tight asshole. <span class="yellow">${He} has been kicked out of ${this.facility.name}.</span>`);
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
			text.push(`In unison, the milking machines shove their dildos deep into slaves' anuses, ejaculating large quantities of lubricant deep inside their rectums. The slaves start in surprise at the sudden rush of warm slick fluid, and then relax as the phalli withdraw themselves from their butts. Their relief is short-lived, however, as their assholes are only empty for a moment. The reasonably sized dildos are replaced with dildos the size of horse cocks. As soon as the slaves feel the heads of these monstrous phalli press inexorably against their sphincters,`);
			text.push(`they begin to ${V.dairyFeedersSetting < 2 ? 'scream and struggle instinctively' : 'struggle wildly'}. 随着这场将在可预见的未来定义他们存在的持续肛虐正式开始，他们的 ${V.dairyFeedersSetting < 2 ? 'whining' : 'wriggling'}`);
			text.push(`gradually diminishes as each slave is exhausted and slumps within their restraints. The machines take no notice, and continue the relentless sodomy.`);
			if (mpregCount > 0 && V.dairyPregSetting > 0) {
				text.push(`Periodically, the dildos expel ${V.dairyPregSetting > 1 ? `a massive amount of ` : ``}将精液和生育药物注入拥有可受孕肛门子宫的奴隶体内。`);
			}
		} else if (V.dairyStimulatorsSetting < 2 && prevSetting > 0 && cowCount > 2) {
			text.push(`挤奶机器齐刷刷地收回它们的 ${prevSetting === 2 ? 'gargantuan ' : ''}dildos from the slaves' ${prevSetting === 2 ? 'loosened ' : ''} anuses.`);

			if (prevSetting === 2) {
				if (V.dairyFeedersSetting < 2) {
					text.push(`几个精力较充沛的奴隶开始如释重负地低声哭泣。`);
				} else {
					text.push(`奴隶们默不作声，因为他们的嘴和喉咙正被喂食器抽插，但大多数人如释重负地瘫靠在机器上。`);
				}

				if (V.dairyStimulatorsSetting === 1) {
					text.push(`As their sphincters gradually recover from wide open to merely gaping. The machines switch out the withdrawn dildos for phalli that are just large, but the slaves barely react at all as they are penetrated. After what their sphincters have been through, a merely big dick is nothing to them.`);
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
				text.push(`下一头踉跄着走到挤奶机前被榨干的奶牛被其束缚装置轻柔而坚定地环抱住，让它得以吮吸 ${himU} dry and violate ${himU} without any regard for ${hisU} feelings. Most of the cows accept this new wrinkle in their lives, since the restraints let them go afterward, and the milking machines bring temporary relief. Some, however, begin to regard the machines with concern.`);
			} else if (V.dairyRestraintsSetting === 0 && prevSetting === 1) {
				text.push(`下一头踉跄着走到挤奶机前被榨干的奶牛发现， ${hisU} surprise that ${heU} is not restrained while it sucks ${himU} dry. ${HeU} wiggles around experimentally, verifying that ${heU} is indeed free to pull ${himselfU} away from its ministrations if ${heU} wishes. There'对奶牛几乎没有实际影响' 这种行为，因为它们仍然需要机器提供的缓解。`);
			} else if (V.dairyRestraintsSetting === 2 && prevSetting < 2) {
				if (S.Milkmaid) {
					const {his} = getPronouns(S.Milkmaid);
					text.push(`${S.Milkmaid.slaveName} has been removed from ${his} 挤奶女工一职，因为工业化的奶牛场实现了 ${his} 职责。`);
					removeJob(S.Milkmaid, Job.MILKMAID);
				}
				text.push(`下一头踉跄着走到挤奶机前被榨干的奶牛, ${hisU} 在被锁进束缚装置之前被彻底剥光。`);
				text.push(`当 ${heU} 被挤奶后试图站起来, ${heU} finds to ${hisU} 突然惊恐地意识到机器不会让她 ${himU} go. It continues to add fluids to ${hisU} body, and remove them from ${hisU} nipples, ignoring ${hisU} mounting panic as ${heU} realizes that it's to be ${hisU} new partner and lover, on a level far more intimate than any possible human relationship. The other cows approach their machines with trepidation, but the mounting pressure in their udders forces them to embrace their immurement despite their terror.`);
			} else if (V.dairyRestraintsSetting < 2 && prevSetting === 2) {
				text.push(`下一次一头母牛结束强化挤奶期时, ${hisU} restraints loosen. ${HeU} 很长时间一动不动，仿佛 ${heU} is unable to believe that ${heU} is, at least in an immediate and local sense, free. Finally, ${heU} prises ${himselfU} out of ${hisU} 挤奶机的怀抱，浓稠的液体成缕牵向 ${hisU} orifices as ${heU} 将每一个从其对应的端口上拔下。`);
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
