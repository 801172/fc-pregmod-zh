App.Facilities.Brothel.brothel = class Brothel extends App.Facilities.Facility {
	constructor() {
		const brothel = App.Entity.facilities.brothel;
		const decommissionHandler = () => {
			V.brothel = 0;
			V.brothelUpgradeDrugs = 0;
			V.brothelDecoration = "standard";
			V.brothelAdsSpending = 0;

			App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Shop, "Brothel", "Shops");
		};

		super(
			brothel,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Brothel";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `被装饰成罗马妓院。饮品在吧台供应，有人在后面演奏着管乐器。`,
			"Neo-Imperialist": `装饰成科技与传统无缝交融的样式。身穿紧身连体衣和暴露纳米织物的奴隶，在光滑墙壁的辉光与飘动的封建旗帜下穿梭。`,
			"Aztec Revivalist": `装饰成阿兹特克风格，颂扬生育与自然。客人可以献出一点血来敬奉污秽女神，或在加入他们选择的女孩之前参加生育仪式。`,
			"Egyptian Revivalist": `装饰成古埃及生育神庙。顾客被请到流水旁的躺椅上放松，以便奴隶们跳舞来诱惑他们。`,
			"Edo Revivalist": `布置成江户时代的妓院，以当时的标准来看颇为低俗。不过，女孩们通常会穿着衣服，直到把客人领到纸拉门后面，尽管这并不能阻止里面活动的剪影映在门上。`,
			"Arabian Revivalist": `布置成阿拉伯肉市的样子，货物站在小台子上，价格清晰可见。顾客可以先抚摸，再做决定，然后把女孩拖到帘子后面。`,
			"Chinese Revivalist": `布置成旧式中国青楼的模样，每个女孩都有自己的低矮房间。她们站在门外，逐个把客人招揽回去。`,
			"Antebellum Revivalist": `布置成老式南方妓院，全是深色木材和红色天鹅绒。穿着束身衣的交际花们在门厅里慵懒地扇着扇子，招徕顾客。`,
			"Chattel Religionist": `被装饰成一个肉欲崇拜的场所。空气中弥漫着香料的气息，这里的奴隶即使在公共场合被肛交时，也保持着一种神圣的氛围。`,
			"Degradationist": `装饰得像地牢一样。装潢用了大量黑色皮革和抛光钢材，提供的奴隶大多被锁链拴在床上和墙上。`,
			"Repopulationist": `内部干净整洁，摆放着许多柔软的沙发和椅子，供怀孕的妓女们躺卧，展示她们的资产。几个房间已经准备就绪，允许妓女在观众面前分娩。新鲜挤出的母乳在自动出水口供应。`,
			"Eugenics": `装饰得像一个俱乐部。响亮的音乐正在播放，没有顾客的妓女们在舞台上脱衣舞表演。鼓励安全的性行为。真正的行动发生在几个专门保留的房间中，因为响亮的音乐掩盖了私人谈话。`,
			"Asset Expansionist": `装饰得像是一家俱乐部。响亮的音乐正在播放，那些没有和顾客在一起的妓女正在舞台上脱衣舞表演。`,
			"Transformation Fetishist": `是无菌且干净的。墙壁上的互动屏幕以临床细节列出妓女及其改造。`,
			"Gender Radicalist": `装饰得像旧世界妓院。华丽的装潢包括情色摄影和色情雕像，描绘人类性交的各种可能组合。`,
			"Gender Fundamentalist": `装饰得像一个旧世界的妓院。墙上的屏幕播放着妓女的色情片，每次性行为后都会显示价格。`,
			"Physical Idealist": `装饰得像一个俱乐部。有响亮的音乐在播放，那些没有接待顾客的妓女正在舞台上脱衣舞。这里弥漫着明显的汗水味，对舞者的肌肉和胸部同样重视。`,
			"Supremacist": `装饰得像旧世界的绅士俱乐部。墙上的画描绘了地球上除 ${V.arcologies[0].FSSupremacistRace} 人之外每个种族的堕落。`,
			"Subjugationist": `装饰得旨在庆祝 ${V.arcologies[0].FSSubjugationistRace} 妓女的堕落。妓女们用典型的 ${V.arcologies[0].FSSubjugationistRace} 口音迎接顾客。`,
			"Paternalist": `装饰得像一家时髦的酒吧。妓女被鼓励与顾客喝一杯饮料，先稍微了解他们一些，然后再回到私人房间。`,
			"Pastoralist": `装饰得像一个乳制品工厂。虽然它不是，但这里对乳房和泌乳有强烈的性关注，所有妓女的尺寸和产量都自豪地张贴出来。`,
			"Maturity Preferentialist": `装饰得像雅致的酒吧。有一排坚固的无靠背吧凳，正好让精选的丰腴熟女们栖坐。`,
			"Youth Preferentialist": `装饰得像旧世界学生在春假时会去的那种酒吧。肤浅的音乐正在播放，当妓女不与顾客在一起时，她们会跳舞并互相亲吻以吸引一些人。`,
			"Body Purist": `装饰得像旧世界的妓院。华丽的装饰包括色情摄影和色情雕像，描绘理想化的人体在做爱时的形态。`,
			"Slimness Enthusiast": `装饰得像旧世界妓院。华丽的装潢包括情色摄影和色情雕像，描绘纤细少女般的身影嬉戏、跳舞和做爱。`,
			"Hedonistic": `这里很舒适，有许多柔软的沙发和椅子，供其肥胖的妓女在客户之间休息时使用 ${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ? `and enjoy a plate of snacks` : `并享用一大杯奴隶食物`}。新鲜烘焙食品的香气被泵入设施，以掩盖汗味。客户直接在选定的沙发上与妓女做爱并不罕见，因为移动太费劲。`,
			"Intellectual Dependency": `装饰得像一个俱乐部。充满性暗示的氛围让妓女们变得兴奋，互相亲吻。顾客被期望进来，挑选一个符合自己口味的金发女郎，然后带她去享受一番。`,
			"Slave Professionalism": `装饰得像高级妓院。交际花们要迎接并引诱顾客，与他们共度难忘之夜。`,
			"Petite Admiration": `装饰得像一间旧世界的妓院。妓女们有自己的平台，供身高较高的顾客检视。`,
			"Statuesque Glorification": `装饰成旧世界妓院的样子。华丽的装饰以色情雕像为特色，描绘着高大的人体交欢姿态。`,
			"standard": `是实用主义的。有一个商务风格的大厅，有一个供商品站立的区域。顾客选择（或选择多个）商品后，会带领妓女回到小房间。`,
		};

		const res = FS[V.brothelDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.brothelDecoration 值 '${V.brothelDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		const is = num => num === 1 ? `is` : `are`;
		const text = [];

		text.push(`它可以支持${num(V.brothel)}妓女。那里${is(this.facility.hostedSlaves())}目前有${numberWithPluralOne(this.facility.hostedSlaves(), 'whore')}在${V.brothelName}工作。`);

		if (V.brothelAdsSpending > 0) {
			text.push(`入口外的屏幕正在播放色情内容来为${V.brothelName}做广告。`);

			if (V.brothelAdsOld === 1) {
				text.push(`特别出演的奴隶女演员全都是熟女。`);
			} else if (V.brothelAdsOld === -1) {
				text.push(`参演的奴隶女演员个个都年轻漂亮。`);
			} else if (V.brothelAdsOld === -2) {
				text.push(`特别出演的奴隶女演员全都是少女。`);
			} else if (V.brothelAdsOld === -3) {
				text.push(`特别出演的奴隶女演员全都是萝莉。`);
			} else {
				text.push(`特别出演的奴隶女演员年龄各异。`);
			}

			if (V.brothelAdsStacked === 1) {
				text.push(`许多弹跳的乳房和臀部`);
			} else if (V.brothelAdsStacked === -1) {
				text.push(`许多修剪过的乳房和匀称的臀部`);
			} else {
				text.push(`各种大小和形状的乳房和臀部`);
			}

			text.push(`are on display, and`);

			if (V.brothelAdsImplanted === 1) {
				text.push(`其中大部分都通过植入物得到了增强。`);
			} else if (V.brothelAdsImplanted === -1) {
				text.push(`它们都是天然的。`);
			} else {
				text.push(`有些经过植入物强化。`);
			}

			if (V.seePreg) {
				if (V.brothelAdsPreg === 1) {
					text.push(`大多数奴隶的腹部紧实圆润。`);
				} else if (V.brothelAdsPreg === -1) {
					text.push(`大多数奴隶的腹部紧实平坦。`);
				} else {
					text.push(`部分奴隶怀孕了。`);
				}
			}

			if (V.brothelAdsModded === 1) {
				text.push(`全身上下都打了许多孔，并有许多纹身。`);
			} else if (V.brothelAdsModded === -1) {
				text.push(`身上没有任何纹身和穿孔。`);
			} else {
				text.push(`这些资产中有些有纹身和穿孔，有些则没有。`);
			}

			text.push(`广告中的奴隶们`);

			if (V.brothelAdsXX === 1) {
				text.push(`吸吮阴茎，并在他们的阴道和肛门中接受插入`);
			} else if (V.brothelAdsXX === -1) {
				text.push(`吸吮阴茎，并在他们的阴道和肛门中接受插入`);
			} else {
				if (V.brothelAdsXX) {
					text.push(`吸吮阴茎，同时被肛交，他们的阴茎四处摇晃`);
				} else {
					text.push(`吸吮阴茎和接受肛交，而那些有阴道的人也被在那里性交。`);
				}
			}

			text.push(`广告在${V.arcologies[0].name}的媒体上播放。`);

			if (V.brothelAdsXX === 1 && V.brothelAdsImplanted === 1 && V.brothelAdsStacked === 1) {
				text.push(`因此，${V.brothelName}被公认为理想去处，如果你想租一个${V.brothelAdsPreg ? ` pregnant` : ``} bimbo's pussy.`);
			} else if (V.brothelAdsXX === 1 && V.brothelAdsOld === 1) {
				text.push(`因此，${V.brothelName}被公认为理想去处，如果你想租一个${V.brothelAdsPreg ? ` pregnant` : ``} MILF's tits.`);
			} else if (V.brothelAdsXX === 1 && V.brothelAdsOld === -3) {
				text.push(`因此，如果你想租用，${V.brothelName}是公认的首选之地${V.brothelAdsPreg ? ` a pregnant` : ``}${V.brothelAdsStacked ? V.brothelAdsPreg !== 1 ? ` an` : `` : `oppai`} loli.`);
			} else if (V.brothelAdsXX === 1 && V.brothelAdsPreg === 1) {
				text.push(`因此，${V.brothelName}被称为如果你想猛插一个怀孕的子宫时该去的地方。`);
			} else if (V.brothelAdsXX === -1 && V.brothelAdsStacked === 1) {
				text.push(`因此，如果你想租一个人妖的屁眼，${V.brothelName}是众所周知的好去处。`);
			} else if (V.brothelAdsXX === -1 && V.brothelAdsStacked === -1) {
				text.push(`因此，如果你想租用一个伪娘紧致的屁股，${V.brothelName}就是众所周知的好去处。`);
			}
		}

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${capFirstChar(V.brothelName)}里热闹非凡。客人来来往往，女奴们展示着自己的身体。当某位奴隶引起客人的注意，他便把她领进后面的小隔间。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`${capFirstChar(V.brothelName)}正稳定地运作。有顾客在场，也有女奴可供挑选。当一名奴隶引起顾客注意时，他便把她领进后面的小隔间。`);
		} else if (S.Madam) {
			text.push(`${S.Madam.slaveName}独自在${V.brothelName}里，除了保持地方清洁和规划未来的销售工作之外无事可做。`);
		} else {
			text.push(`${capFirstChar(V.brothelName)} 空荡而荒凉。`);
		}

		const desc = text.join(' ');

		return {
			desc,
			removeSlave: "whore",
		};
	}

	/** @returns {FC.IUpgrade[]}*/
	get upgrades() {
		return [
			{
				property: "brothelUpgradeDrugs",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `这是一家标准妓院。`,
						link: `为妓院升级催情注射系统`,
						cost: 10000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier,
						handler: () => V.PC.skill.engineering += .1,
						notes: [`将增加维护费用`],
					},
					{
						value: 0.1,
						text: `它已经升级为一个注射系统，可以在瞬间让妓女保持兴奋和准备交配的状态。`,
					},
					{
						value: 1,
						text: `它已经升级为一个注射系统，可以在瞬间让妓女保持兴奋和准备交配的状态。`,
					},
					{
						value: 2,
						text: `它已经升级为一个注射系统，可以在瞬间让妓女保持兴奋和准备交配的状态。`,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "brothelUpgradeDrugs",
				prereqs: [
					V.brothelUpgradeDrugs > 0,
				],
				options: [
					{
						get text() {
							return `它已经升级了催情注射系统，这些系统会监控妓女并调整剂量，以保持她们健康但极度渴望和绝望地成瘾。目前催情系统处于关闭状态。`;
						},
						link: `Deactivate`,
						value: 0.1,
					},
					{
						get text() {
							return `它已经升级为带有春药注射系统的装置，这些系统会监控妓女并调整剂量，以保持她们健康但极度渴望和绝望地成瘾。目前，春药系统正在施加中等剂量的春药。`;
						},
						link: `Standard`,
						value: 1,
					},
					{
						get text() {
							return `它已经升级为带有春药注射系统的装置，这些系统会监控妓女并调整剂量，以保持她们健康但极度渴望和绝望地成瘾。目前，春药系统正在施加极端剂量的春药。`;
						},
						link: `Extreme`,
						value: 2,
					},
				],
			},
			{
				property: "MadamIgnoresFlaws",
				prereqs: [
					!!S.Madam,
				],
				options: [
					{
						get text() {
							const {him} = getPronouns(S.Madam);
							return `${S.Madam.slaveName} 将尝试修复在 ${him} 名下服务的妓女的缺陷。`;
						},
						link: `Fix flaws`,
						value: 0,
					},
					{
						get text() {
							const {him} = getPronouns(S.Madam);
							return `${S.Madam.slaveName} 被指示忽略在 ${him} 下服务的妓女的缺点。`;
						},
						link: `Ignore flaws`,
						value: 1,
					},
				],
			},
			{
				property: "MadamNoSex",
				prereqs: [
					!!S.Madam,
				],
				options: [
					{
						get text() {
							const {he, him, himself} = getPronouns(S.Madam);
							return `${S.Madam.slaveName} 将会把 ${himself} 卖淫，当 ${he} 没有足够的妓女在 ${him} 的手下服务时。`;
						},
						link: `Serve clients`,
						value: 0,
					},
					{
						get text() {
							const {he, himself} = getPronouns(S.Madam);
							return `${S.Madam.slaveName} 不会把 ${himself} 卖出去，即使 ${he} 有时间。`;
						},
						link: `Don't serve clients`,
						value: 1,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get stats() {
		return App.UI.DOM.makeElement("div", App.Facilities.Brothel.Stats(true));
	}

	/** @returns {HTMLDivElement} */
	get ads() {
		const div = document.createElement("div");

		const profit = V.lastWeeksCashIncome.brothelAds + V.lastWeeksCashExpenses.brothelAds;

		App.Events.addNode(div, [`${capFirstChar(V.brothelName)} ${V.brothelAdsSpending > 0 ? `是一场正在进行的广告宣传的主题。` : `通过口碑进行宣传。`} Last week this ${profit > 0
			? `made you an extra <span class="cash inc">${cashFormat(profit)},</span>${this.facility.hostedSlaves() > 0
				? `以及增加你妓女的生意。` : ``}`
			: profit < 0
				? `cost you <span class="cash dec">${cashFormat(profit)},</span>${this.facility.hostedSlaves() > 0
					? ` 但仍然为你的妓女带来了更多的生意。` : ``}`
				: `didn'不会让你多赚任何钱，但没有't lose you any, either.`}`]);

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.passageLink(`Manage brothel advertisements`, 'Brothel Advertisement', () => {
			V.nextLink = passage();
			V.nextButton = "Back";
		}), ['indent']);

		return div;
	}

	/** @returns {HTMLDivElement} */
	get attention() {
		const div = document.createElement("div");
		const options = new App.UI.OptionsGroup();

		App.UI.DOM.appendNewElement("h2", div, `Personal Attention`);
		div.append(`${capFirstChar(V.brothelName)} 如果你开始花些时间在妓院，而不是像平常那样花在公共场所，可能会更加有利可图。你的声誉会受到影响，但付费顾客可能会因为你愿意倾听而找上门来。`);

		options.addOption(null, "selected", V.brothelBoost)
			.addValue(`None`, 0)
			.addValue(`5%`, 1)
			.addValue(`10%`, 2)
			.addValue(`15%`, 3)
			.addValue(`20%`, 4)
			.addValue(`25%`, 5)
			.addValue(`30%`, 6)
			.addValue(`35%`, 7)
			.addValue(`40%`, 8)
			.addValue(`45%`, 9)
			.addValue(`50%`, 10);

		options.addComment(`你每尝试提升5%收入，也会使顾客数量增加2%，并额外消耗50声望。至少需要2500声望，每提升一级，所需声望再增加500。你可以随意选择等级；任何时候只会使用你符合条件的最高等级。`);

		App.UI.DOM.appendNewElement("div", div, options.render(), ['indent']);

		return div;
	}

	/** @returns {HTMLDivElement[]}*/
	get customNodes() {
		return [
			this.attention,
		];
	}
};
