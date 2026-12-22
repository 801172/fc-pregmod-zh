// cSpell:ignore misbehaviors

App.Facilities.Cellblock.cellblock = class Cellblock extends App.Facilities.Facility {
	constructor() {
		const cellblock = App.Entity.facilities.cellblock;
		const decommissionHandler = () => {
			cellblock.capacity = 0;
			cellblock.decoration = "standard";
			V.cellblockUpgrade = 0;
		};

		super(
			cellblock,
			decommissionHandler,
		);

		V.nextButton = "返回主界面";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Cellblock";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps}里充满了奴隶，但一开始很难分辨。在许多牢房中，可以目睹孤独和痛苦的场景，但没有一丝声音逃逸出来，因为害怕随之而来的惩罚。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`${this.facility.nameCaps}握着几个奴隶，但一开始很难分辨。在几个牢房中，可以目睹孤独和痛苦的场景，但没有一丝声音逃逸出来，因为害怕随之而来的惩罚。`);
		} else if (S.Wardeness) {
			text.push(`${S.Wardeness.slaveName}独自待在${this.facility.name}里，没有可以压迫的人，显得相当孤单。`);
		} else {
			text.push(`你的奴隶都没有被关在${this.facility.name}里。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `设计得仿似旧斗兽场下方的候场围栏。每当生态建筑中有战斗时，每间牢房里的屏幕都会贴心地让囚犯了解等待着那些（否则）无用的奴隶的是什么。`,
			"Neo-Imperialist": `被设计成超高科技牢房区。全息镣铐把奴隶锁在粗糙的黑色牢房里，厚重金属墙带来的完全寂静使他们彼此彻底隔离。`,
			"Aztec Revivalist": `旨在恐吓囚犯使其屈服。所有牢房都朝向设施中央，那里立着一座祭坛，装饰着仪式性的 ${FutureSocieties.isActive('FSPaternalist') ? `ropes and penetrators` : `knives, ropes and blunt instruments`}.`,
			"Egyptian Revivalist": `利用埃及的气候作为额外的不适来源。这里的空气炎热干燥，囚犯很容易想象自己被关在烘烤般的沙漠中的泥砖牢房里。`,
			"Edo Revivalist": `以极其严苛的中世纪日本风格布置。有一处精致之处，但那是一种极其残酷的精致。在大厅尽头，有一座带着传统竹制驱猪装置的喷泉。随着水渐渐注满，它撞在石头上发出咚……咚……咚……咚……`,
			"Arabian Revivalist": `装饰成想象中的阿拉伯奴隶围栏，围绕着中央的柱子布置。这个柱子顶部装有镣铐，以便奴隶可以被手铐束缚，并在所有其他奴隶的注视下被鞭打背部、臀部和大腿。`,
			"Chinese Revivalist": `布置成严酷的中世纪中国风格。有一处精巧设计，却残忍得淋漓尽致。在看不见的某处，水正一滴一滴地滴入瓮中……滴……滴……滴……`,
			"Antebellum Revivalist": `内部昏暗，由冰冷、巨大的石块砌成。入口由一扇巨大的铁加固舱门封住。奴隶们戴着铁镣，被关在漆黑一片的狭小牢房里。更深处是暗牢，最恶劣的奴隶会被扔进去并遗忘——至少他们是这么被告知的。`,
			"Chattel Religionist": `由冰冷的石头建成。大多数牢房是未加装饰的小方块，里面唯一的床就是光秃秃的地板。有几间更小，以至于囚犯既不能站立也不能平躺。`,
			"Degradationist": `简直是一场噩梦。所有东西都由金属制成，几乎所有东西上都布满钢铁尖刺。囚犯若不想被刺伤，就必须小心避开自己牢房的墙壁。`,
			"Asset Expansionist": `是一座简简单单的监狱，只有一个例外。每间牢房都有一块屏幕，显示着囚犯的扩张计划。日夜之间，囚犯们都要面对自己被改造后的模样。`,
			"Transformation Fetishist": `是一座简简单单的监狱，只有一个例外。每间牢房都有一块屏幕，显示着囚犯的扩张计划。日夜之间，囚犯们都要面对自己被改造后的模样。`,
			"Gender Radicalist": `这是一座简单直接的监狱，只有一个例外。每间牢房都配有一块屏幕，显示着囚犯的荡妇化改造计划。囚犯们日夜面对着自己的模样：被染色、穿孔、纹身、被撑开、植入假体，或者以上全部。`,
			"Gender Fundamentalist": `是一排带栅栏的牢房，其两侧能清楚地看到整个监狱，充满着令人不寒而栗的威慑力。任何人在虐待囚犯时，都必须在所有其他奴隶的注视下进行，这种公开的羞辱让这些囚犯始终处于极度恐惧之中，他们清楚地知道，下一个被虐待的可能就是自己。`,
			"Physical Idealist": `是一个由带栏杆的牢房组成的区块，其侧面提供了整个监狱的清晰视野，充满了令人毛骨悚然的压迫感。任何强奸囚犯的人都会在其他所有奴隶的注视下进行，那些女人的臀部在铁窗后暴露无遗，被无数双眼睛盯着，她们始终处于极度恐惧中，担心自己那丰满的臀部随时可能成为下一个被侵犯的目标。`,
			"Supremacist": `是一座直截了当的监狱，其威胁感来自背景——尽管微妙，却累积成噩梦。牢房外的每个人都是${V.arcologies[0].FSSupremacistRace}，而牢房内的每个人都不是。历史的黑暗在此触手可及。`,
			"Subjugationist": `是一座直截了当的监狱，其威胁感来自背景——虽然微妙，却累积成一场噩梦。牢房里的囚犯是 ${V.arcologies[0].FSSubjugationistRace}，而牢房外的每个人都不是。历史的黑暗在这里触手可及。`,
			"Repopulationist": `是一座简单的监狱，但有两个例外。一种牢房配有屏幕，显示囚犯的受孕计划；另一种则布满镜子，让囚犯观看自己怀孕的过程。日日夜夜，囚犯们都面对着自己被改变的模样。`,
			"Eugenics": `旨在向其中收容的人非常清楚地表明他们低人一等。许多展示他们无能并夹杂宣传的屏幕不停循环播放。`,
			"Paternalist": `是一座监狱，但现代化且科学化。牢房、公共区域，甚至墙壁的颜色都经过精心设计，以传达囚犯能够自我提升的感觉。`,
			"Pastoralist": `要求其囚犯尽可能多地饮用母乳。这听起来似乎是一件小事，但对于一个未曾被打破的奴隶来说，克服饮用另一个奴隶母乳的厌恶感是一个重要的步骤。`,
			"Maturity Preferentialist": `被巧妙地设计成向囚犯非常清楚地表明他们是性对象。许多播放色情内容的屏幕让这里最成熟的奴隶也清楚地知道，他们仍然是欲望的对象，会被用来满足他人的快感。`,
			"Youth Preferentialist": `经过巧妙设计，让生态城内进行的性行为之广泛对囚徒们一目了然。喧闹杂乱的色情内容让最天真的囚徒也明白，${V.seeDicks !== 100 ?`her pussy is a fuck hole, ` : ``}她的嘴是性交孔洞，她的肛门是性交孔洞，而且，事实上，${V.seeDicks !== 100 ? `all three` : `both`} can be fuck holes at once.`,
			"Body Purist": `要求其中的囚犯尽可能不停地喝过滤水。这听起来是件小事，但大多数囚犯都很清楚自己正在被冲洗。被清洁。这是一种莫名令人不安的想法。`,
			"Slimness Enthusiast": `是对胖奴隶的酷刑。那些从这里经过的胖女人很快就会明白，她们终有一天会变得苗条漂亮，但这个过程可一点都不好玩。`,
			"Hedonistic": `对瘦弱奴隶来说，这是折磨。他们首先注意到的是他们将居住的重加固的床垫。其次是将被固定在他们胃部的喂食管，这将持续整个拘留期间。被关押在这里的奴隶将被填满浓缩的奴隶食物，确保在他们服刑结束时，变成一个丰满、温顺的奴隶。`,
			"Intellectual Dependency": `是一座直截了当的监狱，只有一个例外。每间牢房都配有隔音挡板，使奴隶可以被隔绝于一切外界刺激。她们在大部分关押期间都被迫独自面对自己的思绪。`,
			"Slave Professionalism": `是对愚蠢奴隶的折磨。牢房里的每一样东西都是谜题，从食物分配器到吊床的床罩。奴隶们经常被轮换，使他们永远无法适应任何解决方案。`,
			"Petite Admiration": `设计成让高个子奴隶知道他们不受欢迎。对一个矮个子奴隶来说，这基本相当于监狱，但对一个过于高大以至于无法移动的人来说，这简直是酷刑。`,
			"Statuesque Glorification": `旨在让矮小的奴隶知道自己不受欢迎。高个奴隶只会看到一间普通牢房，而身高不足者则会发现一个难以逾越的考验，旨在教会他们自己的位置。`,
			"standard": `乍看之下像是一座现代监狱。但仔细检查就会发现，每间牢房里都有能将囚犯固定在性羞辱姿态中的束缚装置，以及迫使他们将手腕和脚踝放入其中的服从系统。`,
		};

		const res = FS[this.facility.decoration];

		if (!res) {
			throw new Error(`在 装饰项() 中发现未知的 装饰项 值 '${this.facility.decoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps}有空间严密关押${this.facility.capacity}名奴隶。在那里${this.facility.hostedSlaves() === 1
				? `is currently ${num(this.facility.hostedSlaves())} slave`
				: `are currently ${num(this.facility.hostedSlaves())} slaves`} kept in close confinement in ${this.facility.name}.`,
			removeSlave: "保持限制",
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "cellblockUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `它的合规系统是标准的。`,
						link: `升级他们以减轻奴隶缺陷`,
						cost: 20000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						handler: () => {
							V.PC.skill.engineering += 0.1;
							V.PC.skill.hacking += 0.1;
						},
					},
					{
						value: 1,
						text: `它的服从系统已经升级，使奴隶得不到任何精神上的喘息，煞费苦心地纠正最细微的不端行为，把缺陷磨成怪癖，代价是囚犯承受相当大的痛苦，无法从矫正中获得任何休息。`,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "cellblockWardenCumsInside",
				prereqs: [
					!!S.Wardeness,
					!!S.Wardeness && canPenetrate(S.Wardeness),
				],
				options: [
					{
						get text() {
							const {his} = getPronouns(S.Wardeness);
							return `${S.Wardeness.slaveName} 不被允许在 ${his} 的囚犯体内射精。`;
						},
						link: `Forbid`,
						value: 0,
					},
					{
						get text() {
							const {his, he} = getPronouns(S.Wardeness);
							return `${S.Wardeness.slaveName} 被允许在 ${his} 的囚犯体内射精，当 ${he} 训练他们时。`;
						},
						link: `Allow`,
						value: 1,
					},
				],
			},
		];
	}
};
