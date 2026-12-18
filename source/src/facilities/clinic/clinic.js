App.Facilities.Clinic.clinic = class Clinic extends App.Facilities.Facility {
	constructor() {
		const clinic = App.Entity.facilities.clinic;
		const decommissionHandler = () => {
			V.clinic = 0;
			V.clinicDecoration = "standard";
			V.clinicUpgradeScanner = 0;
			V.clinicUpgradeFilters = 0;
			V.clinicUpgradePathogenSequencer = 0;
			V.clinicUpgradePurge = 0;
			V.clinicInflateBelly = 0;
			V.clinicSpeedGestation = 0;
		};

		super(
			clinic,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Clinic";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps}很忙。病人占了许多床位；大多数是清醒的，但有几个正在药物作用下打瞌睡，这种药物旨在通过深度休息促进愈合。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`${this.facility.nameCaps}里人不多。几名病人占着几张床；大多数人都清醒着，但有少数人在药物作用下打盹，那种药物旨在通过深度休息促进愈合。`);
		} else if (S.Nurse) {
			text.push(`${S.Nurse.slaveName} 独自在诊所里，无事可做，只能把这里保持得一尘不染，为下一位病人做好准备。`);
		} else {
			text.push(`${this.facility.nameCaps} 空无一人且安静。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `开阔通风；微风穿过空间，罗马关于自然清洁的理论展露无遗。`,
			"Neo-Imperialist": `洁白无菌，挤满了如此多的高科技机器，以至于你无法辨明它们全部的用途。这个空间让你想起实验室，由小型机器人无人机时刻费心保持清洁。`,
			"Aztec Revivalist": `开阔通风；空气中弥漫着淡淡的草药和天然油气息。一切都极其无菌，尤其是血液管理设备。`,
			"Egyptian Revivalist": `开阔通风；干净灯芯草铺散在地板上，任何人走过这片空间时都会发出轻柔的沙沙声。`,
			"Edo Revivalist": `干净简朴到毫无特色。一尘不染的榻榻米铺满地面，隔板将空间分成一个个隔间。`,
			"Arabian Revivalist": `开阔而通风；一缕轻烟随微风在空间中飘荡，来自一只燃烧着熏香的炭盆。`,
			"Chinese Revivalist": `开阔通风；一缕薄烟随微风飘过空间，来自一个燃烧着药草的火盆。`,
			"Antebellum Revivalist": `仿照疗养院设计；这里巨大的窗户确保空气流通和明亮阳光，天花板也特别高。一切都简洁干净。`,
			"Chattel Religionist": `开阔通风；遮蔽的阳光透过天窗洒下，将每张床沐浴在治愈的暖意中。`,
			"Degradationist": `干净而冰冷，全是擦洗过的瓷砖和冰凉的钢铁。床上设有显眼的束缚固定点，可将病人强行摆成任何想要的姿势。`,
			"Repopulationist": `温暖宜人，走廊宽阔，为怀孕的顾客准备了充足的座位。所有设备都设计得适合孕晚期女性使用。`,
			"Eugenics": `一侧温暖宜人，另一侧冰冷而实用。只有精英的玩物才能得到最好的照料。`,
			"Asset Expansionist": `以实用为主，丝毫不迁就样式。每一处可用的 ${V.showInches === 2 ? `inch` : `centimeter`} 的空间用于支持生长的专用设备。`,
			"Transformation Fetishist": `以实用为主，丝毫不迁就样式。每一处可用的 ${V.showInches === 2 ? `inch` : `centimeter`} 的空间用于支持大型手术的专用设备。`,
			"Gender Radicalist": `舒适而富有女性气息。弯曲的墙壁和柔和的色彩旨在给从麻醉中醒来的奴隶一种少女般的印象。`,
			"Gender Fundamentalist": `舒适而富有女性气息。其弧形墙壁和柔和色彩旨在让来这里接受女性健康护理的奴隶感到舒适惬意。`,
			"Physical Idealist": `以实用为主，丝毫不迁就样式。每一处可用的 ${V.showInches === 2 ? `inch` : `centimeter`} 的空间用于某种有助于让人体更快速或更强壮的设备。`,
			"Supremacist": `洁净而冰冷，满是擦洗过的瓷砖与冰凉的钢铁。唯一暗示其激进用途的，是墙上那些伪科学的种族主义图表。`,
			"Subjugationist": `洁净而冰冷，满是擦洗过的瓷砖与冰凉的钢铁。唯一暗示其激进用途的，是墙上那些伪科学的种族主义图表。`,
			"Paternalist": `温暖宜人，弧形墙壁与暖色调的设计让病人放松。每张床都配备了丰富的娱乐选择。`,
			"Pastoralist": `以实用为主，丝毫不迁就样式。每一处可用的 ${V.showInches === 2 ? `inch` : `centimeter`} 的空间用于专精于人类兽医学的设备。`,
			"Maturity Preferentialist": `舒适而令人放松，弧形墙壁和冷色调旨在让病人保持放松。每张床都配有精致但无一例外色情的娱乐选择。`,
			"Youth Preferentialist": `明亮欢快，弧形墙壁和柔和的色彩旨在让病人保持良好心情。每张床都配有轻度的娱乐设施。`,
			"Body Purist": `以实用为主，丝毫不迁就样式。每一处可用的 ${V.showInches === 2 ? `inch` : `centimeter`} 的空间里摆满了旨在让医疗操作尽可能低影响的设备。`,
			"Slimness Enthusiast": `温暖宜人，弧形墙壁与暖色调的设计让病人放松。每张床都配备了丰富的娱乐选择。`,
			"Hedonistic": `温暖舒适，配有格外宽大柔软的加热床和充足的吗啡。康复病房里会送入宜人的气味，有大量娱乐项目可供享用，而一位穿着过小连衣裙、端着大碗奴隶食物的胖护士只需按一下按钮就会到来。要说服病人离开可能相当困难。`,
			"Intellectual Dependency": `明亮而欢快，有许多简单的娱乐设施让无脑女分心并留在床上。复杂的锁定装置保证奴隶没有机会溜出去发泄欲望。`,
			"Slave Professionalism": `洁净而冰冷，满是擦洗过的瓷砖与冰凉的钢铁。康复上的任何耽搁，都不过是未能用来磨炼自身才能的时间。`,
			"Petite Admiration": `由于缩短床铺腾出了额外空间，显得开阔通风。为高个奴隶提供的唯一便利是一个脚凳。`,
			"Statuesque Glorification": `温暖舒适，只是有点局促；毕竟高大的奴隶需要长床。矮小的奴隶唯一的设施就是一张简陋的脚凳。`,
			"standard": `是一个设备齐全的现代化医疗设施。每位病人都有自己的区域，大量自动化设备可在完全无需人工干预的情况下为他们提供治疗。`,
		};

		const res = FS[V.clinicDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.clinicDecoration 值 '${V.clinicDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps} 有空间收治 ${num(V.clinic)} 名奴隶并为其治疗提供支持。那里 ${this.facility.hostedSlaves() === 1 ? `is currently ${num(this.facility.hostedSlaves())} slave` : `are currently ${num(this.facility.hostedSlaves())} slaves`} receiving treatment in ${V.clinicName}.`,
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "clinicUpgradeScanner",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `它搭载了强大的医疗扫描技术。`,
						link: `升级扫描仪以帮助检测基因损伤`,
						cost: 10000 * V.upgradeMultiplierArcology * Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier),
						handler: () => V.PC.skill.hacking += 0.1,
						notes: [`提高 ${V.clinicName} 的效果`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}的扫描仪已升级，配备了一套采样系统，可以估算奴隶身体受到的致癌损伤。`,
					},
				],
			},
			{
				property: "clinicUpgradeFilters",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `它包含标准透析设备。`,
						link: `安装先进血液处理设备，以帮助应对药物副作用`,
						cost: 50000 * V.upgradeMultiplierArcology * Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier),
						handler: () => {
							V.PC.skill.hacking += 0.1;

							App.UI.reload();
						},
						notes: [`提高 ${V.clinicName} 的效果`],
					},
					{
						value: 1,
						text: `${V.clinicName}下方的整层楼都被一座巨大的过滤厂占据，它不断循环抽出病人的血液以去除杂质。`,
					},
				],
			},
			{
				property: "clinicUpgradePathogenSequencer",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `它包括用于常见病原体的标准诊断设备。`,
						link: `安装一台连接到基因实验室的自动测序仪，以帮助识别致病病原体`,
						cost: 30000 * V.upgradeMultiplierArcology * Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier),
						notes: [`有助于在大量奴隶群体中预防和对抗疾病`],
						prereqs: [
							V.geneticMappingUpgrade > 0
						]
					},
					{
						value: 1,
						text: `一排先进的快速基因测序设备与基因实验室以及庞大的病原体基因数据库相连，帮助诊断并对抗疾病暴发。`,
						nodes: !S.Nurse
							? [`不过，没有护士在场时，<span class="yellow">病原体测序仪将保持闲置。</span>`]
							: null,
					}
				],
			},
			{
				property: "clinicUpgradePurge",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `添加了微型磁铁，以更好地促进从细胞中滤除杂质。`,
						link: `提高杂质清除的效果`,
						cost: 150000 * V.upgradeMultiplierArcology * Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier),
						handler: () => V.PC.skill.hacking += 0.1,
						notes: [`可能导致奴隶出现健康问题`],
						prereqs: [
							V.clinicUpgradeFilters > 0,
						],
					},
					{
						value: 1,
						upgraded: 2,
						text: `添加了微型磁铁，以更好地促进从细胞中滤除杂质。`,
						link: `利用纳米磁体进一步提高杂质清除的效果`,
						cost: 300000 * V.upgradeMultiplierArcology * Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier),
						handler: () => V.PC.skill.hacking += 0.1,
						notes: [`提高 ${V.clinicName} 的效果`],
					},
					{
						value: 2,
						text: `已加入微型磁体，以更好地促进从细胞中滤除杂质。血液被深度净化，大幅降低杂质含量，但代价是兼容性下降。患者在治疗期间很可能会生病。`,
						nodes: !S.Nurse
							? [`然而，没有护士在场，<span class="yellow">血液治疗设备便闲置着。</span>`]
							: null,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "clinicInflateBelly",
				prereqs: [
					!!S.Nurse,
				],
				options: [
					{
						get text() { return `${capFirstChar(V.clinicName)}有助于在长期程序中保持奴隶健康。${S.Nurse.slaveName}可以监督诊所奴隶在留院期间每周进行填充方案，这些奴隶带有可填充的腹部植入物，以在尽量减少健康并发症的情况下最大化增长。`; },
						link: `不填充腹部植入物`,
						value: 0,
					},
					{
						get text() { return `${capFirstChar(V.clinicName)}有助于在长期程序中保持奴隶健康。${V.clinicName}中装有可充气腹部植入物的奴隶会在${S.Nurse.slaveName}的监督下被填充，以在最大限度促进生长的同时尽量减少健康并发症。`; },
						link: `Fill belly implants`,
						value: 1,
					},
				],
			},
			{
				property: "clinicObservePregnancy",
				prereqs: [],
				options: [
					{
						text: `怀孕的患者将不会被留院观察。`,
						link: `Stop observing pregnancies`,
						value: 0,
					},
					{
						text: `高危妊娠或临近分娩的患者将被留院观察。`,
						link: `把高危孕妇和临产奴隶置于观察之下`,
						value: 1,
					},
					{
						text: `只有高危妊娠的患者才会被置于观察之下。`,
						link: `对高风险妊娠进行观察`,
						value: 2,
					},
				],
			},
			{
				property: "clinicRegularCheckups",
				prereqs: [
					!!S.Nurse,
				],
				options: [
					{
						get text() { return `${S.Nurse.slaveName}会优先帮助${V.clinicName}的病人，而不是为你其余的奴隶做检查。${V.clinicName}的奴隶会恢复得更快，但疾病可能会在其他设施中迅速爆发和传播。`; },
						link: `Stop regular checkups`,
						value: 0,
					},
					{
						get text() { return `${S.Nurse.slaveName}除了治疗${V.clinicName}的病人外，还会定期为你所有的奴隶做检查。这有助于防止新疾病扎根和传播，但${V.clinicName}的病人会恢复得更慢。`; },
						link: `Perform regular checkups`,
						value: 1,
					},
				],
			},
			{
				property: "clinicSpeedGestation",
				prereqs: [
					!!S.Nurse,
				],
				options: [
					{
						get text() { return `${capFirstChar(V.clinicName)}目前不会对怀孕的患者使用快速妊娠剂。只有被单独选中的奴隶才会接受此程序。`; },
						link: `只对选定的奴隶使用快速妊娠药剂`,
						value: 0,
					},
					{
						get text() { return `在没有持续监督的情况下加速妊娠极其危险。在${V.clinicName}，${S.Nurse.slaveName}会监控使用快速妊娠剂的奴隶；确保不断发育的患者食物需求得到满足，监测她们的皮肤和子宫，并在必要时实施紧急剖腹产。`; },
						link: `加快所有怀孕患者的妊娠`,
						value: 1,
					}
				],
			},
		];
	}
};
