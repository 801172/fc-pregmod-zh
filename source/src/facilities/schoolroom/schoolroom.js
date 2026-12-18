App.Facilities.Schoolroom.schoolroom = class Schoolroom extends App.Facilities.Facility {
	constructor() {
		const schoolroom = App.Entity.facilities.schoolroom;
		const decommissionHandler = () => {
			V.schoolroom = 0;
			V.schoolroomDecoration = "standard";
			V.schoolroomUpgradeSkills = 0;
			V.schoolroomUpgradeLanguage = 0;
			V.schoolroomUpgradeRemedial = 0;
			V.schoolroomRemodelBimbo = 0;
		};

		super(
			schoolroom,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Schoolroom";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(`${this.facility.nameCaps}设备齐全，配有用于显示课程的壁屏。这些目前`, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps}正忙着处理奴隶，大声重复他们的课程，以加深他们的记忆。有几个学生被罚站在角落里，保持不舒服的姿势。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`${this.facility.nameCaps}人烟稀少，少数学生大声重复课程内容以加深记忆。一名奴隶因工作表现不佳而被罚站在角落保持一个不舒服的姿势。`);
		} else if (S.Schoolteacher) {
			const {his} = getPronouns(S.Schoolteacher);
			text.push(`${S.Schoolteacher.slaveName}独自待在${V.schoolroomName}里，除了制定${his}的课程计划外无事可做。`);
		} else {
			text.push(`你在 ${V.schoolroomName} 中没有奴隶在学习。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `讲述一位著名罗马奴隶的故事，她为了自己的${properMaster()}而牺牲了自己的生命。`,
			"Neo-Imperialist": `展示着许多农奴为他们帝国的${properMaster()}建造宏伟纪念碑的劳作，并强调他们共同建立的社会之美。`,
			"Aztec Revivalist": `上演着一个传奇故事的重演：一名奴隶通过向诸神献上自己的鲜血而飞升，并被赐予永生。`,
			"Egyptian Revivalist": `展示了一种对埃及历史的解读，将许多伟大纪念碑归因于开明地使用奴隶劳动。`,
			"Edo Revivalist": `展示了一种对日本文化史的解读，强调农奴对其社会上级的义务。`,
			"Arabian Revivalist": `展现了一种聚焦于繁荣的奴隶市场和充满活力的后宫的阿拉伯文化史解读。`,
			"Chinese Revivalist": `展示了一种聚焦于纳妾、宫廷礼仪和社会秩序的中国文化史解读。`,
			"Antebellum Revivalist": `放映一部影片，展示你生态建筑中的奴隶过得有多好，以及其他种植园里的奴隶主如何可怕地虐待自己的财产。`,
			"Chattel Religionist": `展示一段支持奴隶制的圣书经文。`,
			"Degradationist": `像是在机械地背诵奴隶应如何正确接受自己低人一等的地位。`,
			"Repopulationist": `审阅多种性交体位，以照顾身怀六甲的女孩。`,
			"Eugenics": `一边审视提升主人地位的方法，一边穿插着以奴隶怀孕为主题的夸张怀孕恐怖故事。`,
			"Asset Expansionist": `正在查看允许两名巨乳奴隶互相检查并滋润彼此难以触及部位的技术。`,
			"Transformation Fetishist": `提供关于手术恢复的简短入门指南，以及加快恢复的实用技巧。`,
			"Gender Radicalist": `讲解如何让自己的后穴随时为性交做好准备，包括如何安排定期灌肠和提前润滑。`,
			"Gender Fundamentalist": `依次进行性奴的标准三连击：口交，接着是阴道性交，最后是肛交。`,
			"Physical Idealist": `简要介绍拱顶城市的营养系统，让奴隶们能够自行核对蛋白质摄入量。`,
			"Supremacist": `审阅关于${V.arcologies[0].FSSupremacistRace}优越性的科学证据。`,
			"Subjugationist": `正在审阅关于${V.arcologies[0].FSSubjugationistRace}低劣性的科学证据。`,
			"Paternalist": `复习一节关于时间管理技巧的课程，学生们正用自己的平板做笔记。`,
			"Pastoralist": `正在回顾如何帮助拥有巨大、哺乳乳房的奴隶同伴。`,
			"Maturity Preferentialist": `每天进行成套的锻炼，旨在让成熟奴隶的孔穴尽可能紧致。`,
			"Youth Preferentialist": `复习那些从成年起就一直为奴的年轻奴隶可能不理解的社交暗示。`,
			"Body Purist": `提供一份关于生态建筑营养系统的简要入门说明，让奴隶们可以自行核对热量摄入。`,
			"Slimness Enthusiast": `提供一份关于生态建筑营养系统的简要入门说明，让奴隶们可以自行核对热量摄入。`,
			"Hedonistic": `让奴隶体验新奇而迷人的快感；既是为了他人，也是为了她们自己。`,
			"Intellectual Dependency": `审阅各种性交体位，学生们正彼此练习。`,
			"Slave Professionalism": `复习一堂关于社交暗示以及何时据此行动的复杂课程，以便更好地让事态向 ${properTitle()} 有利的方向发展。`,
			"Petite Admiration": `探索取悦比自己高得多的伴侣的方法。`,
			"Statuesque Glorification": `审视为何高个子通常被认为更有吸引力。`,
			"standard": `审视如何称呼除主人之外的公民这一往往复杂的话题。`,
		};

		const res = FS[V.schoolroomDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.schoolroomDecoration 值 '${V.schoolroomDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps} 有空间在 ${numberWithPluralOne(V.schoolroom, "slave")} 学习期间收容他们。那里 ${this.facility.hostedSlaves() === 1 ? `is ${num(this.facility.hostedSlaves())} slave` : `are ${num(this.facility.hostedSlaves())} slaves`} learning in ${V.schoolroomName}.`,
			removeSlave: "take classes",
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "schoolroomUpgradeSkills",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}灌输性奴隶所需的基本技能。`,
						link: `升级课程以涵盖一些中级技能`,
						cost: 10000 * V.upgradeMultiplierArcology,
						notes: [`提高 ${V.schoolroomName} 的效果`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}为奴隶提供一些中级技能，包括扎实的性爱基础、高效且安全的卖淫技巧，以及交际花的基本技艺。`,
					},
				],
			},
			{
				property: "schoolroomUpgradeLanguage",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}的课程中只包含基础语言课程。`,
						link: `安装先进的语言接口，以高效教授弧城的通用语`,
						cost: 5000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						notes: [`提高 ${V.schoolroomName} 的效果`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}拥有最先进的语言接口，能够以更高的成功率教授弧塔通用语的基础知识。`,
					},
				],
			},
			{
				property: "schoolroomRemodelBimbo",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}专为聪慧的奴隶而设计，并试图通过提供教育来使奴隶变得更聪明。`,
						link: `重新设计课程，废除烦人的教育并使奴隶迟钝，同时让头脑最简单的人受益`,
						cost: 7500 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						handler: () => {
							V.schoolroomUpgradeRemedial = 0;

							App.UI.reload();
						},
						prereqs: [
							V.arcologies[0].FSIntellectualDependency > 80,
						],
					},
					{
						value: 1,
						upgraded: 0,
						text: `${this.facility.nameCaps}是为愚笨的奴隶设计的，旨在通过提供混乱、自相矛盾的教育来让奴隶变蠢，这种教育会削弱决策能力，并抵消他们已有的学业成果。`,
						link: `将课程恢复为标准课程`,
						cost: 7500 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						handler: () => {
							V.schoolroomUpgradeRemedial = 0;

							App.UI.reload();
						},
					},
				],
			},
			{
				property: "schoolroomUpgradeRemedial",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps} 用其改良方法教导那些聪明得令人惋惜的奴隶。`,
						link: `购买专用材料，帮助聪明的奴隶走上正轨`,
						cost: 5000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						notes: [`提高 ${V.schoolroomName} 的效果`],
						prereqs: [
							V.schoolroomRemodelBimbo > 0,
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}已升级了先进的教学工具，帮助即使是最聪明的奴隶也能以可接受的速度学习。愚蠢的奴隶因此不会学得快多少，但聪明人将受益匪浅。`,
						prereqs: [
							V.schoolroomRemodelBimbo > 0,
						],
					},
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}用标准方法教导蠢货。`,
						link: `购买专用材料帮助愚蠢奴隶学好`,
						cost: 5000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						handler: () => V.schoolroomRemodelBimbo = 0,
						notes: [`提高 ${V.schoolroomName} 的效果`],
						prereqs: [
							V.schoolroomRemodelBimbo === 0,
						],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}已升级了先进的教学工具，帮助即使是最愚蠢的奴隶也能以可接受的速度学习。聪明的奴隶因此不会学得快多少，但白痴将受益匪浅。`,
						prereqs: [
							V.schoolroomRemodelBimbo === 0,
						],
					},
				],
			},
		];
	}
};
