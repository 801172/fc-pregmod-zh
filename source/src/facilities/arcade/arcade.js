// cSpell:ignore Fuckdollification

App.Facilities.Arcade.arcade = class Arcade extends App.Facilities.Facility {
	constructor() {
		const arcade = App.Entity.facilities.arcade;
		const decommissionHandler = () => {
			V.arcade = 0;
			V.arcadeDecoration = "standard";
			V.arcadePrice = 2;
			V.arcadeUpgradeCollectors = 0;
			V.arcadeUpgradeFuckdolls = 0;
			V.arcadeUpgradeHealth = -1;
			V.arcadeUpgradeInjectors = 0;

			App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Market, "Arcade", "Markets");
		};

		super(
			arcade,
			decommissionHandler,
		);

		V.nextButton = "返回主界面";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Arcade";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`这里很忙。顾客进进出出，在收费机上留下一些 ¤，并在洞口留下大量精液。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`这里人手不足；仅有的几个洞前排起了队。`);
		} else {
			text.push(`它空荡而安静。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `被布置成一家罗马街头餐馆，酒吧里关着囚犯。市民们可以在酒吧两侧自娱自乐，一边享用葡萄酒和橄榄，一边谈论当天的事情。`,
			"Neo-Imperialist": `被改建为一座新帝国风格的神庙，你家族以及其他几位显赫贵族家族的旗帜在囚犯们扭动、挣扎的身体上方飘扬。一侧设有一间热闹的酒吧和桌椅，市民们在不享受与被俘奴隶互动时，便可以在这里饮酒放松。`,
			"Aztec Revivalist": `被建成阿兹特克石庙的样子，一段短短的石阶引导人们径直走向等在场所前的奴隶。一条小水渠将流下的血引到后方并排出建筑。`,
			"Egyptian Revivalist": `建造得像一座古埃及神庙，长长的祭祀祭坛兼作关押囚徒的墙壁。不协调的是，上面堆满了鲜花。`,
			"Edo Revivalist": `建造成江户时代温泉的样子，隐蔽的隔断让市民在使用这里的服务时能保有一点隐私。这里还设有浴池，方便他们事后清洗身体。`,
			"Arabian Revivalist": `建造得像一座奇幻的阿拉伯地牢，囚犯被关在铁笼里，笼子固定住他们的孔穴以便使用。`,
			"Chinese Revivalist": `被布置成古代中国城市中的一家粗犷酒吧的样子，囚犯们被关押在酒吧本身之中。喧闹的市民可以在这里喝酒并与奴隶的头部上方进行性交，一边大喊大叫，一边吹嘘。`,
			"Antebellum Revivalist": `建得像一间变态酒馆。囚犯被固定在精致的木镶板墙里，屁股露在外面，足够让人抚摸和虐待，彼此之间用小木隔板隔开，就像小便池之间的隔板一样，这样公民们可以在自己不方便时仍进行礼貌的交谈。`,
			"Chattel Religionist": `装饰着严肃的宗教图像，因为这个地方对公民来说是一个虽不体面但尚可接受的寻求慰藉之所，只要他们记得在这里使用的奴隶所提供的服务。`,
			"Degradationist": `只不过是一套挽具系统，将奴隶固定在她们在普通自由城性爱拱廊中通常会保持的姿势。这样一来，她们在这里的堕落丝毫不会被遗漏。`,
			"Asset Expansionist": `建造方式使奴隶们仰面躺在弧形通道内。墙壁本身只到腰部高度，因此他们的乳房会露在外面，供人抚摸，同时他们可以从两端被使用。`,
			"Transformation Fetishist": `比典型的自由城市性爱游乐场暴露了更多囚犯的身体。这里毫不掩饰喂养装置或注射管线，因为在这里，被改造成人类性玩具被视为令人兴奋的事。`,
			"Repopulationist": `建造方式使奴隶们仰面躺在弧形通道内。上方有一个洞口，使他们的腹部有空间向上突出，以便被性交至怀孕。`,
			"Eugenics": `设计有内置的各种避孕用品分配器。墙上布满提醒不要使次等人怀孕的标语，还有邀请顾客加入精英行列的告示。`,
			"Gender Radicalist": `旨在尽可能展露囚犯的腹部、臀部、腹股沟和大腿。这里的奴隶无论两腿之间有什么，都可以被操、玩弄或虐待。`,
			"Gender Fundamentalist": `设计上遮挡了被关押者臀部的下半部分，使其既不可见也不可使用。因此，里面的奴隶在此只能以肛门提供服务，但任何奴隶都可以在 ${V.arcadeName} 中被处理掉，而不会触犯原教旨主义者的敏感。`,
			"Physical Idealist": `记录顾客的表现，供他们自己参考。它会跟踪个人最佳成绩和所有时间的最高分，并向那些比前一位记录保持者更快、更用力或更长时间地进行性行为的顾客发放现金奖励。`,
			"Supremacist": `被设计成让囚犯的整个头都从口墙里伸出来，不过他们仍戴着面具，下颚被环形口塞撑开。毕竟，看到这里亚人的痛苦是主要吸引力之一。`,
			"Subjugationist": `的构造让囚犯的整个头部从口墙中探出，脸部完全暴露在外，尽管仍戴着面具，下颚被粗大的环形口塞强行撑开，舌头被拉出嘴外，不断滴落着口水与血珠。毕竟，看到这里 ${V.arcologies[0].FSSubjugationistRace} 奴隶被折磨时扭曲的面孔、撕裂的喉咙与不断涌出的体液，是主要吸引力之一。`,
			"Paternalist": `被建造得完全看不到奴隶的任何部分。性爱拱廊只是一排孔洞。这样，善良、家长式的市民就能光顾自由城的性爱拱廊，而无需直面自己的所作所为。`,
			"Pastoralist": `被建造得让奴隶们躺在回廊内，面朝上。如果奴隶正在泌乳，她的乳房将保持裸露，并接受乳汁药物的最大可持续剂量，这样任何对她孔洞的穿透都会产生有趣的乳汁喷射。`,
			"Maturity Preferentialist": `的结构使得只能看到奴隶们的洞穴。这使得在表面上提供 MILF 的同时，利用${V.arcadeName}来从无用的年轻母狗的洞穴中获取价值成为可能。`,
			"Youth Preferentialist": `的结构设计使得只能看到奴隶的孔洞。这使得在表面上只提供年轻奴隶的同时，利用 ${V.arcadeName} 来从老母狗的孔洞中获取价值成为可能。`,
			"Body Purist": `其建造方式使得奴隶的臀部和面孔比标准的自由城市性爱游乐场中暴露得更多。这样一来，在使用她们的孔洞之前检查她们是否纯洁就容易多了。`,
			"Slimness Enthusiast": `与标准的自由城市性爱游乐场几乎没有什么区别。不过，区别倒挺有趣：从墙里伸出来的屁股比通常瘦得多，因此没有赘肉挡着，可以把自己整根没入洞中，甚至能感受到那些紧致的肌肉随着插入的力度而收缩，滑腻的体液顺着缝隙渗出，沾湿了你的手指和手臂。`,
			"Hedonistic": `是这样建造的，使得奴隶的臀部、大腿、胸部和腹部几乎完全暴露出来，任由顾客随意抚摸、揉捏、撕扯和玩弄。无数的杯架和台面遍布四周，供人们在尽情享用美食与美酒的同时，肆意地将手指、舌头或器具探入他们选择的那处洞穴，感受其中的温热与湿润。`,
			"Intellectual Dependency": `几乎与标准的自由城市性爱游乐场没有区别。不同之处在于有趣：${V.arcadeName}会记录每个摊位每天经历的高潮总数，并显示当前的领先者以鼓励竞争。`,
			"Slave Professionalism": `其构造使得除了奴隶的孔洞之外什么都看不见。里面奴隶的细节一概不露，也不允许她们的心智感知周围发生的事。`,
			"Petite Admiration": `与标准的自由之城性爱游乐场几乎难以区分。不过区别相当显著：由于它要接待各种体型的顾客，隔间可以轻松调节到最合适的高度。`,
			"Statuesque Glorification": `是这样建造的，使奴隶的洞口对齐，正好适合较高的客户。这使得在表面上只提供高个子奴隶的同时，利用${V.arcadeName}从矮小奴隶的洞口获取价值成为可能。`,
			"standard": `是一座标准的自由城性爱拱廊：两条走廊从入口向外延伸，两侧排列着像公共厕所里那样的无门隔间。一条走廊提供口交，另一条 ${V.seeDicks !== 100 ?`vaginas and ` : ``}anuses.`,
		};

		const res = FS[V.arcadeDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.arcadeDecoration 值 '${fsDecoCn(V.arcadeDecoration)}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `它可以容纳 ${num(V.arcade)} 名囚犯。那里 ${this.facility.hostedSlaves() === 1 ? `is` : `are`} currently ${numberWithPluralOne(this.facility.hostedSlaves(), "slave")} incarcerated in ${V.arcadeName}.`,
			removeSlave: "经营光荣孔",
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "arcadeUpgradeInjectors",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `这是一个标准游乐场。它可以升级为要么以囚犯的健康为代价最大化来访者的快感，要么保持他们健康（即使不快乐）并榨取有用的体液。`,
						link: `用侵入式性能增强系统升级游戏厅`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += .1;

							App.UI.reload();
						},
						notes: [
							`增加维护成本`,
							`与收集器互斥`,
						],
						prereqs: [
							V.arcadeUpgradeCollectors < 1,
						],
					},
					{
						value: 1,
						upgraded: 2,
						text: `它已升级并配备了电击装置。她们是否享受并不重要；无论如何，她们都会被电击以收紧穴口。你还可以使用催情剂来进一步提升表现。`,
						link: `使用催情剂`,
						handler: () => V.PC.skill.engineering += .1,
						prereqs: [
							V.arcadeUpgradeCollectors < 1,
						],
					},
					{
						value: 2,
						text: `它已升级为配备春药注射系统和电击装置。如果春药无法迫使囚犯达到高潮，他们将被电击以收紧他们的孔洞，不管怎样。`,
					},
				],
			},
			{
				property: "arcadeUpgradeCollectors",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `这里囚犯产生的体液可以收集并出售。`,
						link: `改造街机厅以收集有用的液体`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += .1;

							App.UI.reload();
						},
						notes: [
							`增加维护成本`,
							`与注射器互斥`,
						],
						prereqs: [
							V.arcadeUpgradeInjectors < 1,
						],
					},
					{
						value: 1,
						text: `它已经被改装，可以挤出哺乳奴隶的乳汁${V.seeDicks !== 0 ? ` and cockmilk slaves capable of ejaculating` : ``}，但效率不如专用设施。`,
					},
				],
			},
			{
				property: "arcadeUpgradeHealth",
				tiers: [
					{
						value: -1,
						upgraded: 0,
						text: `街机厅可以升级，加入治疗注射器，以防止囚犯在遭受严酷折磨时崩溃。可以保证，囚犯在街机厅的时光只会更加痛苦；这纯粹是为了让他们保持身体机能完好，随时可以被使用。它配备了两种设置。`,
						link: `安装治疗注射器`,
						cost: 10000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += .1;

							App.UI.reload();
						},
						notes: [`将增加维护费用`],
					},
				],
			},
			{
				property: "arcadeUpgradeFuckdolls",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${capFirstChar(V.arcadeName)}未装备将囚犯转化为标准Fuckdolls的装置。`,
						link: `升级街机以制造假人娃娃`,
						cost: 5000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += .1;

							App.UI.reload();
						},
						notes: [`将增加维护费用`],
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "arcadeUpgradeFuckdolls",
				prereqs: [
					V.arcadeUpgradeFuckdolls > 0,
					App.Entity.facilities.arcade.hostedSlaves() > 0,
				],
				options: [
					{
						get text() {
							return `你决定本周将最不受欢迎的囚犯转化为标准的 fuckdoll。`;
						},
						link: `Activate`,
						value: 2,
					},
					{
						get text() {
							return `游戏厅有自动的 fuckdollification 功能，你可以在每周结束时决定将你最不受欢迎的奴隶进行转换。`;
						},
						link: `Deactivate`,
						value: 1,
					},
				],
				nodes: [
					V.arcade > App.Entity.facilities.arcade.hostedSlaves() && V.fuckdolls > 0
						? `街机厅里还有空间容纳 ${V.arcade - App.Entity.facilities.arcade.hostedSlaves()} menial Fuckdolls. ${V.fuckdolls > 1
							? `他们在街机厅里会更有效率，所以你把她们约束在这里。`
							: `你的性爱玩偶在街机厅服务会更有效率，所以你把它送到这里。`}`
						: ``,
				],
			},
			{
				property: "arcadeUpgradeHealth",
				prereqs: [
					V.arcadeUpgradeHealth > -1,
				],
				options: [
					{
						get text() {
							return `它已经过升级，配备了治疗注射器，但它们目前处于关闭状态。`;
						},
						link: `Deactivate`,
						value: 0,
					},
					{
						get text() {
							return `它已经升级了治疗注射器，目前工作正常。囚犯们将保持存活并具有生产力，因此可以被锁在原地任意长时间，随时可供使用。`;
						},
						link: `常规功率`,
						value: 1,
					},
					{
						get text() {
							return `它已经升级了治疗注射器，并设定到最大功率。囚犯们将保持相当健康，因此可以被锁在原地任意长时间，同时始终保持生产力。`;
						},
						link: `最大功率`,
						value: 2,
					},
				],
			},
			{
				property: "arcadeUpgradeFuckdolls",
				prereqs: [
					V.arcadeUpgradeFuckdolls > 0,
				],
				options: [
					{
						get text() {
							return `${capFirstChar(V.arcadeName)}已配备将囚犯转化为标准 Fuckdolls 的装置。您可以在需要时启动转换器。`;
						},
						link: `Deactivate`,
						value: 1,
					},
					{
						get text() {
							return `${capFirstChar(V.arcadeName)} 被配备了将囚犯转化为标准 Fuckdolls 的设备。目前转换器处于活动状态，将在每周结束时将最不受欢迎的女孩进行转换。`;
						},
						link: `单次转换`,
						value: 2,
					},
					{
						get text() {
							return `${capFirstChar(V.arcadeName)}配备了将囚犯转化为标准Fuckdolls的装置。转换器目前处于活动状态，将在本周周末将表现不佳的女孩进行转换。`;
						},
						link: `批量转换`,
						value: 3,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get stats() {
		return App.UI.DOM.makeElement("div", App.Facilities.Arcade.Stats(true));
	}
};
