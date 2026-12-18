App.Facilities.Spa.spa = class Spa extends App.Facilities.Facility {
	constructor() {
		const spa = App.Entity.facilities.spa;
		const decommissionHandler = () => {
			V.spa = 0;
			V.spaDecoration = "standard";
			V.spaUpgrade = 0;
			V.spaFix = 0;
		};

		super(
			spa,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Spa";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		const spaUtilization = V.spaSpots / (V.spa * 20);

		text.push(this.facility.nameCaps, this.decorations);

		if (spaUtilization >= 1) {
			text.push(`这里很拥挤。奴隶们在温水中放松，拍水嬉戏或只是漂浮着。偶尔有一些更性饥渴的正处于性交的早期阶段，但大多数人更愿意从这一切中抽空休息。不幸的是，没有足够的空间让你所有的奴隶都享受水疗。`);
		} else if (spaUtilization >= 0.5 || (this.facility.hostedSlaves() / V.spa > 0.5)) {
			text.push(`这里很热闹。奴隶们在温水里放松，有的泼水嬉戏，有的就那样漂浮着。偶尔有几个性饥渴的已经进入了交媾的前戏阶段，不过大多数还是更愿意暂时把这一切搁在一边，歇一歇。`);
		} else if (spaUtilization > 0 || this.facility.hostedSlaves() > 0) {
			text.push(`这里人烟稀少；虽然这里的少数奴隶没什么同伴，但她们喜欢独占水源。`);
		} else if (S.Attendant) {
			const {his} = getPronouns(S.Attendant);
			text.push(`${S.Attendant.slaveName}独自在这里，除了保持这个地方（以及${his}自己柔软湿润的身体）一尘不染之外无事可做。`);
		} else {
			text.push(`它空荡而安静。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `建成罗马浴场的样子。地板因现代化改造的火炕供暖而温暖宜人，上面铺着描绘奴隶享受性爱的马赛克。`,
			"Neo-Imperialist": `被建成一座现代帝国花园。鲜亮的绿色植物与高科技的脉动灯光交织，清澈光滑的窗户被中央浴池的蒸汽蒙上雾气，浴池由最新的液压技术加热。`,
			"Aztec Revivalist": `建成阿兹特克式浴场。房间中央的水冒着热气，空气中弥漫着草药和香精的浓郁气味。门边的神像因水汽而闪闪发亮。`,
			"Egyptian Revivalist": `装饰得像埃及水景花园。除最热的池子外，其余池边都长着水生植物，空气中弥漫着浓郁香气。`,
			"Edo Revivalist": `装饰成传统温泉的样子。石砌水池周围是精心打理的花园，并有按古老日本风格沐浴的适当设施。`,
			"Arabian Revivalist": `看起来像梦幻中的阿拉伯宫殿花园。每一处表面都铺着色彩鲜艳的华丽瓷砖，黎凡特香水的迷人芬芳弥漫在空气中。`,
			"Chinese Revivalist": `阴暗而炎热，弥漫着压抑的蒸汽，立刻让人感官迟钝。虽然在这里放松是可能的，也确实容易，但那是一种令人麻木的放松，其潮湿的温暖似乎压制着独立性。`,
			"Antebellum Revivalist": `潮湿而昏暗，如同丛林地面。悬挂的花盆中，异域花朵将美丽的花冠垂在铺着精美马赛克的蒸汽水池上方。构成天花板和墙壁的绿色玻璃板镶有闪亮的卷曲装饰，并被蒸汽熏得模糊不清。`,
			"Chattel Religionist": `致力于身体和精神的净化。池子的安排是为了完成自我净化程序，包括仪式性的自慰。`,
			"Degradationist": `是实用主义的。整个水疗馆内设有防水摄像头，以便任何人都可以观看裸体奴隶。一面墙上有屏幕显示当前观看人数，以让奴隶们意识到这一点。`,
			"Asset Expansionist": `以实用为主。配备了各种装置，帮助奴隶护理巨大的资产，包括帮助他们进出水中的升降装置，以及帮助清洁和滋润难以触及部位的环绕式淋浴。`,
			"Transformation Fetishist": `以实用为主。它配备了帮助加速手术恢复的特殊装置，包括一系列旨在防止留疤的浴池。`,
			"Repopulationist": `十分舒适，水池内壁铺有防水垫。它配备了各种辅助怀孕奴隶的设备，包括帮助她们进出水中的升降装置、专供足部的浴盆，以及帮助清洁和滋润难以触及部位的全方位淋浴器。`,
			"Eugenics": `很舒适，但一分为二。一侧供下层阶级的奴隶使用，另一侧供精英及其宠物使用。`,
			"Gender Radicalist": `是舒适的，池边铺有防水的软垫。墙壁上安装了屏幕，播放着各种不同生殖器的奴隶女孩被插入而达到高潮的画面，以时刻提醒奴隶们这一观念。`,
			"Gender Fundamentalist": `很舒适，水池内衬有防水垫。墙上的屏幕播放着轻松的娱乐节目，里面有许多俊男美女，供奴隶们消遣。`,
			"Physical Idealist": `不是健身房，但确实有一些健身器材，大多是旨在加速恢复的低冲击器械。还有特殊的热水浴来缓解肌肉酸痛。`,
			"Supremacist": `十分舒适，水池内衬有防水软垫。墙上的屏幕播放着以${V.arcologies[0].FSSupremacistRace}为主角的轻松娱乐节目。`,
			"Subjugationist": `舒适，水池内衬有防水垫。墙上的屏幕播放由 ${V.arcologies[0].FSSubjugationistRace} 角色担任喜剧配角的轻松娱乐节目。`,
			"Paternalist": `舒适宜人，池边铺着防水软垫。墙上的屏幕播放着轻松娱乐节目，由聪明忠诚的奴隶创作，也为他们而设。`,
			"Pastoralist": `以实用为主。配备了各种装置，帮助奴隶护理巨大的资产，包括帮助他们进出水中的升降装置，以及帮助清洁和滋润难以触及部位的环绕式淋浴。`,
			"Maturity Preferentialist": `舒适，但出乎意料地务实。这里一切都围绕美化；有令人眼花缭乱的泥浴、休息池和按摩设施，全都旨在让成熟奴隶保持最佳容貌。`,
			"Youth Preferentialist": `舒适又有趣。有供想放松的奴隶使用的热水浴池和按摩床，但也有供想玩耍的奴隶使用的较冷泳池和泳池玩具。甚至还有一个小型水上滑梯。`,
			"Body Purist": `舒适宜人，池边铺着防水软垫。一切都为奴隶的舒适而设计；甚至还有特殊的泥浴来让肌肤臻于清透。`,
			"Slimness Enthusiast": `舒适宜人，池边铺着防水软垫。一切都为奴隶的舒适而设计；甚至还有特殊的泥浴来让肌肤臻于清透。`,
			"Hedonistic": `很舒适，泳池内衬有防水软垫。这里配备了各种辅助肥胖奴隶的装置，包括帮助他们进出水中的升降设备、保持皮肤健康光滑的专用保湿剂，以及帮助清洁难以触及的部位和褶皱之间的全方位淋浴。${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ? `浴缸周围备有装满食物和点心的托盘，放松的奴隶无需费力就能拿到吃食` : `连接着奴隶食物储备的喂食器沿着水池排开，这样在此放松的奴隶就永远不必费力地吸食来填饱肚子`}.`,
			"Intellectual Dependency": `舒适、有趣，最重要的是安全；即使最愚笨的奴隶也能享受水池，而不必担心 ${properTitle()}。墙上的屏幕播放着简单的娱乐节目，其设计更重在激起欲望而非仅仅撩拨。`,
			"Slave Professionalism": `舒适，池边衬有防水垫。这是一个疲惫的奴隶在辛苦一天后可以放松心神的地方。墙上的屏幕播放着面向聪明、熟练奴隶的纪录片。`,
			"Petite Admiration": `很舒适，但设计时考虑的是矮个奴隶。水池很浅，进出容易；较高的奴隶可能会觉得它们更令人沮丧而不是愉快。`,
			"Statuesque Glorification": `很舒适，但设计时考虑的是身材高大的奴隶。水池很深，对矮小的奴隶来说深得无法放松。`,
			"standard": `设施齐全，有按摩床、热水浴池和冷水池。`,
		};

		const res = FS[V.spaDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.spaDecoration 值 '${V.spaDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps}可以在这里收容${numberWithPluralOne(V.spa, "slave")}，让他们在此休养。那里有 ${this.facility.hostedSlaves() === 1 ? `is currently ${num(this.facility.hostedSlaves())} slave` : `are currently ${num(this.facility.hostedSlaves())} slaves`} recuperating in ${V.spaName}.`,
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "spaUpgrade",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps} 是标准水疗中心。`,
						link: `为${V.spaName}增设桑拿房、蒸汽室和矿泉水浴`,
						cost: 1000 * V.upgradeMultiplierArcology,
						notes: [`提高 ${V.spaName} 的效果`],
					},
					{
						value: 1,
						text: `${this.facility.nameCaps}已经升级了最先进的温度治疗选项，从冷热矿泉池到烘烤式桑拿和浓密蒸汽室。`,
					}
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "spaFix",
				prereqs: [
					!!S.Attendant,
				],
				options: [
					{
						get text() {
							const {he} = getPronouns(S.Attendant);

							return `${S.Attendant.slaveName}没有接到任何特殊命令，正按照${he}认为合适的方式照料你的奴隶。`;
						},
						link: `Free rein`,
						value: 0,
					},
					{
						get text() {
							const {his} = getPronouns(S.Attendant);

							return `${S.Attendant.slaveName} 正专注于 ${his} 照管下的奴隶的健康与福祉，并试图让精神崩溃的奴隶恢复过来，同时无视奴隶可能有的任何心理障碍。`;
						},
						link: `Only mindbroken slaves`,
						value: 1,
					},
					{
						get text() {
							const {his} = getPronouns(S.Attendant);

							return `${S.Attendant.slaveName}只专注于${his}照管下奴隶的健康与福祉，服从你的命令，不去试图纠正精神缺陷。`;
						},
						link: `Don't fix any flaws`,
						value: 2,
					},
				],
			},
			{
				property: "spaAggroSpermBan",
				prereqs: [
					!!S.Attendant,
					V.optimizedSpermFormula > 0,
				],
				options: [
					{
						get text() {
							return `${S.Attendant.slaveName}是允许所有奴隶进入主水池，无论其基因改造如何。`;
						},
						link: `Free rein`,
						value: 0,
					},
					{
						get text() {
							return `${S.Attendant.slaveName}已禁止接受增强精子治疗的奴隶进入主池${V.seePreg ? "and causing random pregnancies" : "and clogging up the filters"}。`;
						},
						link: `No optimized sperm`,
						value: 1,
					},
					{
						get text() {
							return `${S.Attendant.slaveName} 会确保没有任何增强的精子能到达你的繁殖后宫。`;
						},
						link: `Protect your harem`,
						value: 2,
						prereqs: [
							V.propOutcome === 1,
						],
					},
				],
			},
		];
	}
};
