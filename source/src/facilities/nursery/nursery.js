App.Facilities.Nursery.nursery = class Nursery extends App.Facilities.Facility {
	constructor() {
		const nursery = App.Entity.facilities.nursery;
		const decommissionHandler = () => {
			V.nursery = 0;
			V.nurseryCribs = 0;
			V.nurseryDecoration = "standard";
			V.nannyInfluence = 0;
			V.cribs = new Map();
		};

		super(
			nursery,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Nursery";
	}

	/** @returns {string} */
	get intro() {
		// TODO: add in effects based on number of children hosted
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps}里热闹非凡。奶妈们忙碌地来回走动，给婴儿喂奶、换尿布。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`${this.facility.nameCaps}正在稳步工作。保姆们四处走动，清理打扫，喂养饥饿的孩子们。`);
		} else if (S.Matron) {
			text.push(`${S.Matron.slaveName}独自在${this.facility.name}里，保持地方清洁并照看${getPronouns(S.Matron).himself}的孩子们。`);
		} else {
			text.push(`${this.facility.nameCaps} 空无一人且安静。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `经营时怀着罗马式梦想，敞开的宽大窗户让婴儿们暴露在自然环境中。光滑的大理石厅堂带来一种宁静与责任感，奶妈们在走廊间穿行。`,
			"Neo-Imperialist": `被设计成一个超高技术的育婴区，无处不在的先进机械监测着其中每个婴儿的心跳，机器柔和的辉光映照在沿墙排列的家族徽章旗帜上，明灭起伏。`,
			"Aztec Revivalist": `从头到脚缀满辉煌的阿兹特克黄金。微小却醒目的铭文刻在牌匾上，以纪念因分娩而死的母亲；这些母亲的孩子，无论生死，都受到不知疲倦的照看，以满足他们的一切需求。`,
			"Egyptian Revivalist": `装饰着光滑的砂岩板、黄金雕像，甚至还有更为宏伟的埃及壁画浮雕，其中许多描绘了孩子的受孕、出生和养育过程。每个婴儿都被虔诚地用亚麻布包裹着，在强大法老与繁华宫殿的故事中渐渐入睡。`,
			"Edo Revivalist": `本质上极简，但零星的樱花和鲜艳的日本枫树画作，在照料者履行职责时营造出一种宁静的氛围。`,
			"Arabian Revivalist": `整面墙都装饰着华丽的雕刻和用来保护寄养儿童的宗教哈姆萨护符。`,
			"Chinese Revivalist": `洋溢着中国风情。色彩斑斓的龙与东方图案点缀着这里的大厅、房间以及住在这里的婴儿的摇篮。`,
			"Antebellum Revivalist": `温暖而宜人。墙壁下半部分镶着雕花木板，上半部分装饰着柔和的粉彩壁纸；女孩们住的地方是柔粉色，男孩们则是淡蓝色。磨砂玻璃大窗将光线洒在浓郁的胡桃木地板上。墙边排列着手工制作的婴儿床。`,
			"Chattel Religionist": `装饰着幼稚的宗教卡通画，以及描绘奴隶俯首臣服的艺术挂毯，其主题总是带有不同程度性崇拜色彩。在大厅里走动的照管者顺从地穿着她们的修女服，从不错过任何一刻用关于她们先知的故事温柔地哄孩子们入睡。`,
			"Degradationist": `一片荒凉而阴沉。注定为奴的被忽视儿童在粗麻布覆盖物中寻求安慰的哭喊声在大厅回荡，而那些等待自由的儿童则在奢华中被抚养长大，并被教导要鄙视那些不如自己幸运的同龄人。`,
			"Repopulationist": `设计得非常开放、公开；是你方舟城人口复兴努力的昭示。对于年龄大到足以支撑它们的人，会给他们绑上巨大但能暖身的共情孕肚，以提醒他们自己的使命。`,
			"Eugenics": `质量极高，一应舒适享受俱全——当然，前提是父母拥有精英血统。虽然偶尔也有基因不佳的落后者，但总体而言，这里的儿童群体都享受着温暖的房间和大量小玩具的娇养。`,
			"Asset Expansionist": `并不那么讲究装饰，而是聪明地配备了人员。每一位路过的行人，无论是奴隶还是自由人，都会将他们摇摆的臀部和巨大的、晃动的乳房的影像烙印在孩子们的脑海中。`,
			"Transformation Fetishist": `保持简单整洁。从玩具到奶妈，婴儿们只要有可能就会接触到身体改造的奇妙之处。`,
			"Gender Radicalist": `装饰着欢快的卡通插图，描绘了各种形状、大小和生殖器的奴隶，她们无疑都是女性。护士们被不断插入时兴高采烈的微笑和尖叫声，让人对柔软、顺从的屁股心生欣赏。`,
			"Gender Fundamentalist": `设计简单，涂着柔和的女性化色彩。工作人员大力鼓励孩子们玩过家家和换装游戏，潜移默化地塑造他们符合规范的性别观念，并在他们试图违背时加以纠正。`,
			"Physical Idealist": `布置着儿童健康读物和海报；看护者煞费苦心地确保从小就把这种重要性灌输进他们脑中。他们的食物里常常掺满维生素和补充剂，让孩子们长得强壮。`,
			"Supremacist": `其设计和结构让${V.arcologies[0].FSSupremacistRace}族裔的人成为育儿室的焦点，而其他人则被分隔开来，被世界忽视。`,
			"Subjugationist": `旨在培育和抚养${V.arcologies[0].FSSubjugationistRace}族裔的幼童。每一次失败都会提醒他们的本分，并鼓励他们在年纪尚小时就顺从地遵循他们的刻板印象。`,
			"Paternalist": `物资充足，按照家长主义的习俗，不断用爱与关怀包裹孩子们。温暖的色彩和孩子们的笑声，在外行人看来，孩子们似乎真的很自由。`,
			"Pastoralist": `装饰得让孩子们从小认为以乳汁、精液和其他人体分泌物为中心的生活是常态。在他们印有奶牛图案的婴儿床上摇晃的丰满乳房无疑有助于这一点。`,
			"Maturity Preferentialist": `装饰提醒孩子们要尊重那些曲线丰满、成熟年长的人。每当孩子们试着像大人一样，替她们照顾更小的幼儿时，年长的保姆们总是很受用。`,
			"Youth Preferentialist": `让年幼的孩子成为关注的焦点，他们的房间备有大量玩具、毯子，还有随叫随到的代孕母亲。`,
			"Body Purist": `装饰得非常整洁利落、经过消毒，边角与曲线完美；象征人体。育儿女仆被鼓励展示她们天生的本钱，好让孩子们知道什么样的身体才是合适的。`,
			"Slimness Enthusiast": `不断鼓励孩子们努力保持苗条可爱的体型。为了做到这一点，他们得到精确计量的餐食。`,	// TODO: tie this in to food system
			"Hedonistic": `会让任何幼儿惊奇得流口水。每隔一小时吃饭和午睡，婴儿床里堆满玩具和毯子，毛绒奴隶二话不说地把他们抱来抱去。一层可口的婴儿肥是婴儿的理想体态，而他们再开心不过了。`,
			"Intellectual Dependency": `以某种与智力依赖相关的方式装饰着。`,	// TODO:
			"Slave Professionalism": `以某种与奴隶职业化相关的方式装饰着。`,	// TODO:
			"Petite Admiration": `墙上有大幅照片和画作，描绘着娇小玲珑的孩子们一同享受 ${this.facility.name} 的设施并玩得开心。`,
			"Statuesque Glorification": `墙上挂着大幅照片和画作，描绘高大的孩子们享用 ${this.facility.name} 的设施并一起玩乐。`,
			"standard": `舒适且适合儿童，恰到好处。它们拥有成长为合格奴隶所需的一切。`,
		};

		const res = FS[V.nurseryDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.nurseryDecoration 值 '${V.nurseryDecoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		const slaves = this.facility.hostedSlaves();
		const nannies = numberWithPluralOne(V.nursery, 'nanny', 'nannies');

		return {
			amount: 1,
			desc: `${this.facility.nameCaps}有空间供养${nannies}。那里 ${slaves === 1 ? `is currently ${num(slaves)} nanny` : `are currently ${num(slaves)} nannies`} taking care of ${numberWithPlural(V.nurseryChildren, 'child', 'children')}.`,
			maximum: 5,
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "nurseryWeight",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}仅配备最基础的监控系统。`,
						link: `升级监控系统`,
						cost: 1000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护费用`],
					},
					{
						value: 1,
						text: `监控系统已升级，可以监测儿童的食物摄入量。`,
					},
				],
			},
			{
				property: "nurseryMuscles",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.name}的一部分还有空间，可以安装一个游乐场以及各种玩具和器材，让孩子们保持健康。`,
						link: `Install a playground`,
						cost: 1000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护费用`],
					},
					{
						value: 1,
						text: `${this.facility.name} 的一部分区域安装了一个游乐场以及各种玩具和器材。`,
					},
				],
			},
			{
				property: "nurseryHormones",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `${this.facility.nameCaps}没有任何专为儿童设计的人工激素。`,
						link: `投资专门定制激素`,
						cost: 1000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += 0.1,
						notes: [`将增加维护费用`],
					},
					{
						value: 1,
						text: `专为儿童设计的激素已为 ${this.facility.name} 开发。`,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]}*/
	get rules() {
		return [
			{
				property: "MatronIgnoresFlaws",
				prereqs: [
					!!S.Matron,
				],
				options: [
					{
						get text() { return `${S.Matron.slaveName}已被指示忽略在${getPronouns(S.Matron).him}手下服务的保姆们的缺陷。`; },
						link: `Ignore flaws`,
						value: 1,
					},
					{
						get text() { return `${S.Matron.slaveName}会尝试修正服务于${getPronouns(S.Matron).him}之下的奶妈们的缺陷。`; },
						link: `Fix flaws`,
						value: 0,
					},
				],
			},
			{
				property: "nurserySex",
				prereqs: [
					!!V.extremeUnderage,
				],
				options: [
					{
						get text() { return `${capFirstChar(V.nurseryName)}的工作人员不得猥亵儿童。`; },
						link: `Forbid`,
						value: 0,
					},
					{
						get text() { return `${capFirstChar(V.nurseryName)}的员工被允许猥亵儿童。`; },
						link: `Allow`,
						value: 1,
					},
				],
			},
			// TODO: really not happy with most of these – rework these
			{
				property: "nurseryWeightSetting",
				prereqs: [
					!!V.nurseryWeight,
				],
				options: [
					{
						get text() { return `食物摄入未得到管理；孩子们可能会营养不良。`; },
						link: `Don't manage`,
						value: 0,
					},
					{
						get text() { return `食物摄入正在被管理；孩子们将以健康的体重成长。`; },
						link: `Manage`,
						value: 1,
					},
				],
			},
			{
				property: "nurseryMusclesSetting",
				prereqs: [
					!!V.nurseryMuscles,
				],
				options: [
					{
						get text() { return `孩子们没有得到任何锻炼；他们最终可能会相当虚弱。`; },
						link: `Don't manage`,
						value: 0,
					},
					{
						get text() { return `锻炼正在管理中；孩子们将以普通体能水平成长。`; },
						link: `Manage`,
						value: 1,
					},
				],
			},
			{
				property: "nurseryHormonesSetting",
				prereqs: [
					!!V.nurseryHormones,
				],
				options: [
					{
						get text() { return `未使用人工激素；儿童将经历正常的青春期发育。`; },
						link: `Don't manage`,
						value: 0,
					},
					{
						get text() { return `人工激素水平正在受到调控；儿童可能会出现性早熟。`; },
						link: `Manage`,
						value: 1,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get mothers() {
		const div = document.createElement("div");

		const text = [];

		let childrenReserved = 0;

		App.Events.addNode(div, text);

		const refreshDiv = document.createElement("div");
		refreshDiv.append(content());
		div.append(refreshDiv);

		return div;

		function content() {
			const div = document.createElement("div");

			div.append(
				// sort(),
				mothers(),
			);

			return div;
		}

		/* function sort() {
			const div = document.createElement("div");

			const sorts = [];
			let sort = 'Unsorted';

			sorts.push(App.UI.DOM.link(`Sort by Name`, () => {
				sort = 'Name';
				sortNurseryPossiblesByName();
			}));
			sorts.push(App.UI.DOM.link(`Sort by Reserved Nursery Spots`, () => {
				sort = 'Reserved Nursery Spots';
				sortNurseryPossiblesByReservedSpots();
			}));
			sorts.push(App.UI.DOM.link(`Sort by Pregnancy Week`, () => {
				sort = 'Pregnancy Week';
				sortNurseryPossiblesByPregnancyWeek();
			}));
			sorts.push(App.UI.DOM.link(`Sort by Number of Children`, () => {
				sort = 'Number of Children';
				sortNurseryPossiblesByPregnancyCount();
			}));

			div.append(
				`Sorting: ${sort}`,
				App.UI.DOM.generateLinksStrip(sorts),
			);

			return div;
		}*/ // Was not working

		function mothers() {
			const el = new DocumentFragment();
			let r = [];
			let eligibility = 0;
			let linkArray;
			const reservedChildrenN = FetusGlobalReserveCount('nursery');
			const freeRooms = V.nurseryCribs - V.nurseryChildren;
			const reservedChildrenI = FetusGlobalReserveCount('incubator');
			const incubatorSlaves = tankSlaveCount();
			const freeTanks = V.incubator.capacity - incubatorSlaves;
			r.push(`为符合条件的准妈妈预留一个房间，以便孩子出生后安置。共有 ${V.nurseryCribs} 个房间，其中 ${numberWithPlural(freeRooms, 'is', 'are')} 个未占用，${numberWithPlural(FetusGlobalReserveCount("nursery"), 'room is', 'rooms are')} 个已预留。`);
			if (V.incubator.capacity > 0) {
				r.push(`${V.incubator.capacity}个孵化槽中，有${numberWithPlural(freeTanks, 'is', 'are')}个未被占用。其中${numberWithPlural(FetusGlobalReserveCount("incubator"), 'tank is', 'tanks are')}个已预留。`);
			}

			App.Events.addNode(el, r, "div");

			const sortingOptions = new Map([
				["Name", "data-name"],
				["Reserved Nursery Spots", "预留名额-育婴室"],
				["Reserved Incubator Spots", "预留位置-孵化器"],
				["Pregnancy Week", "data-preg-week"],
				["Number of Children", "data-preg-count"],
			]);

			if (slaveCount() > 0) {
			/**
			 * @param {Map<string, string>} sortingOptions
			 */
				const sortingBarFunc = function(sortingOptions) {
					const el = new DocumentFragment();
					App.UI.DOM.appendNewElement("span", el, "Sorting: ", "note");
					const linkArray = [];
					for (const [title, attr] of sortingOptions) {
						if (V.sortIncubatorList === title) {
							linkArray.push(App.UI.DOM.makeElement("span", title, "bold"));
						} else {
							linkArray.push(
								App.UI.DOM.link(
									title,
									() => {
										V.sortIncubatorList = title;
										sortBy(attr);
										jQuery(sortingBar).empty().append(sortingBarFunc(sortingOptions));
									}
								)
							);
						}
					}
					el.append(App.UI.DOM.generateLinksStrip(linkArray));
					return el;
				};

				const sortingBar = document.createElement("div");
				sortingBar.classList.add("border-bottom");

				V.sortIncubatorList = V.sortIncubatorList || 'Unsorted';
				sortingBar.append(sortingBarFunc(sortingOptions));
				el.append(sortingBar);
			}

			const qlNursery = document.createElement("div");
			for (const slave of getSlaves().values()) {
				if (slave.preg > 0 && slave.pregKnown === 1 && slave.eggType === "human") {
					const r = [];
					const reserveDisallowed = (slave.assignment === Job.DAIRY && V.dairyPregSetting > 0) || slave.assignment === Job.AGENT || slave.assignment === Job.AGENTPARTNER;
					if (!reserveDisallowed) {
						const {
							His, his
						} = getPronouns(slave);
						const freeRooms = V.nurseryCribs - V.nurseryChildren;
						const WL = slave.womb.length;
						const reservedIncubator = WombReserveCount(slave, "incubator");
						const reservedNursery = WombReserveCount(slave, "nursery");
						const momEl = document.createElement("p");
						momEl.id = "slave-" + slave.ID;
						momEl.classList.add("possible");

						momEl.setAttribute("data-preg-count", slave.womb.length.toString());
						momEl.setAttribute("预留名额-育婴室", reservedNursery.toString());
						momEl.setAttribute("预留位置-孵化器", reservedIncubator.toString());
						momEl.setAttribute("data-preg-week", slave.pregWeek.toString());
						momEl.setAttribute("data-name", SlaveFullName(slave));

						linkArray = [];
						const choices = document.createElement("div");
						choices.classList.add("choices");
						r.push(App.UI.DOM.slaveDescriptionDialog(slave));
						r.push(`为 ${slave.pregWeek} ${(slave.pregWeek === 1) ? `week` : `weeks`} pregnant with`);
						if (slave.pregSource === SID.GENERIC || slave.preg <= 5) {
							r.push(`someone's${(slave.preg <= 5) ? `, 不过现在判断是谁的还为时过早,` : ``}`);
						} else if (slave.pregSource === SID.PC) {
							r.push(`your`);
						} else if (slave.pregSource === SID.CITIZEN) {
							r.push(`a citizen's`);
						} else if (slave.pregSource === SID.FORMERMASTER) {
							r.push(`your Master's`);
						} else if (slave.pregSource === SID.ARCOWNER) {
							r.push(`另一位弧塔拥有者的`);
						} else if (slave.pregSource === SID.CLIENT) {
							r.push(`your client's`);
						} else if (slave.pregSource === SID.ELITE) {
							r.push(`社会精英的`);
						} else if (slave.pregSource === SID.LAB) {
							r.push(`the lab's`);
						} else if (slave.pregSource === SID.FUTA) {
							r.push(`the Futanari Sisters'`);
						} else {
							const father = getSlave(slave.pregSource);
							if (father) {
								r.push(`${father.slaveName}'s`);
							} else if (WL === 1) {
								r.push("a");
							}
						}
						if (WL > 1) {
							r.push(`${WL} babies.`);
						} else {
							r.push(`baby.`);
						}
						if (reservedNursery > 0) {
							childrenReserved = 1;
							if (WL === 1) {
								r.push(`${His} child`);
							} else if (reservedNursery < WL) {
								r.push(`${reservedNursery} ${his} 个孩子的`);
							} else if (WL === 2) {
								r.push(`${his} 个孩子都`);
							} else {
								r.push(`${his}名儿童中的全部${reservedNursery}名`);
							}
							r.push(`将被放入 ${V.nurseryName}。`);
							if ((reservedIncubator + reservedNursery < WL) && (reservedChildrenN < freeRooms)) {
								if (V.pregnancyMonitoringUpgrade === 1) {
									linkArray.push(
										App.UI.DOM.link(
											`Inspect pregnancy`,
											() => {
												V.temp.AS = slave.ID;
											},
											[],
											`Analyze Pregnancy`
										)
									);
								}
								linkArray.push(
									App.UI.DOM.link(
										`把另一个孩子留在这里`,
										() => {
											WombAddToGenericReserve(slave, 'nursery', 1);
											refresh();
										}
									)
								);
								if (reservedNursery > 0) {
									linkArray.push(
										App.UI.DOM.link(
											`这里少留一个孩子`,
											() => {
												WombCleanGenericReserve(slave, 'nursery', 1);
												refresh();
											}
										)
									);
								}
								if (reservedNursery > 1) {
									linkArray.push(
										App.UI.DOM.link(
											`${his} 的孩子一个也不留在这里`,
											() => {
												WombCleanGenericReserve(slave, 'nursery', 9999);
												refresh();
											}
										)
									);
								}
								if ((reservedChildrenN + WL - reservedNursery) <= freeRooms) { // GammaNote Maths Order
									linkArray.push(
										App.UI.DOM.link(
											`把${his}的其余孩子留在这里`,
											() => {
												WombAddToGenericReserve(slave, 'nursery', 9999);
												refresh();
											}
										)
									);
								}
							} else if ((reservedNursery === WL) || (reservedChildrenN === freeRooms) || (reservedIncubator + reservedNursery === WL)) {
								if (V.pregnancyMonitoringUpgrade === 1) {
									linkArray.push(
										App.UI.DOM.link(
											`Inspect pregnancy`,
											() => {
												V.temp.AS = slave.ID;
											},
											[],
											`Analyze Pregnancy`
										)
									);
								}
								if (reservedNursery > 0) {
									linkArray.push(
										App.UI.DOM.link(
											`这里少留一个孩子`,
											() => {
												WombCleanGenericReserve(slave, 'nursery', 1);
												refresh();
											}
										)
									);
								}
								if (reservedNursery > 1) {
									linkArray.push(
										App.UI.DOM.link(
											`${his} 的孩子一个也不留在这里`,
											() => {
												WombCleanGenericReserve(slave, 'nursery', 9999);
												refresh();
											}
										)
									);
								}
							}
						} else if (reservedIncubator + reservedNursery < WL ) {
							r.push(`你有 `);
							if (freeRooms === 1) {
								r.push(`一个可用的 <span class="lime"> 老化室。</span>`);
							} else {
								r.push(`<span class="lime">可用的老化室。</span>`);
							}
							if (V.pregnancyMonitoringUpgrade === 1) {
								linkArray.push(
									App.UI.DOM.link(
										`Inspect pregnancy`,
										() => {
											V.temp.AS = slave.ID;
										},
										[],
										`Analyze Pregnancy`
									)
								);
							}
							linkArray.push(
								App.UI.DOM.link(
									`把 ${(WL > 1) ? "a" : "the"} 的孩子留在这里`,
									() => {
										WombAddToGenericReserve(slave, 'nursery', 1);
										refresh();
									}
								)
							);
							if ((WL > 1) && (reservedChildrenN + WL - reservedNursery) <= freeRooms) {
								linkArray.push(
									App.UI.DOM.link(
										`把 ${his} 的所有孩子都留在这里`,
										() => {
											WombAddToGenericReserve(slave, 'nursery', 9999);
											refresh();
										}
									)
								);
							}
						}
						if (V.incubator.capacity > 0) {
							if (reservedIncubator > 0) { // GammaNote
								childrenReserved = 1;
								if (WL === 1) {
									r.push(`${His} child`);
								} else if (reservedIncubator < WL) {
									r.push(`${reservedIncubator} ${his} 个孩子的`);
								} else if (WL === 2) {
									r.push(`${his} 个孩子都`);
								} else {
									r.push(`${his}名儿童中的全部${reservedIncubator}名`);
								}
								r.push(`将被放入 ${V.incubator.name}。`);
								if ((reservedIncubator + reservedNursery < WL) && (reservedChildrenI < freeTanks)) {
									if (V.pregnancyMonitoringUpgrade === 1) {
										linkArray.push(
											App.UI.DOM.link(
												`Inspect pregnancy`,
												() => {
													V.temp.AS = slave.ID;
												},
												[],
												`Analyze Pregnancy`
											)
										);
									}
									linkArray.push(
										App.UI.DOM.link(
											`让另一个孩子留在${V.incubator.name}里`,
											() => {
												WombAddToGenericReserve(slave, 'incubator', 1);
												refresh();
											}
										)
									);
									if (reservedIncubator > 0) {
										linkArray.push(
											App.UI.DOM.link(
												`在${V.incubator.name}少留一个孩子`,
												() => {
													WombCleanGenericReserve(slave, 'incubator', 1);
													refresh();
												}
											)
										);
									}
									if (reservedIncubator > 1) {
										linkArray.push(
											App.UI.DOM.link(
												`不让 ${his} 的任何孩子留在 ${V.incubator.name}`,
												() => {
													WombCleanGenericReserve(slave, 'incubator', 9999);
													refresh();
												}
											)
										);
									}
									if ((reservedChildrenI + WL - reservedIncubator) <= freeTanks) { // GammaNote maths order?
										linkArray.push(
											App.UI.DOM.link(
												`把${his}其余的孩子留在${V.incubator.name}`,
												() => {
													WombAddToGenericReserve(slave, 'incubator', 9999);
													refresh();
												}
											)
										);
									}
								}
							} else if ((reservedIncubator === WL) || (reservedChildrenI === freeTanks) || (reservedIncubator + reservedNursery === WL)) {
								if (V.pregnancyMonitoringUpgrade === 1) {
									linkArray.push(
										App.UI.DOM.link(
											`Inspect pregnancy`,
											() => {
												V.temp.AS = slave.ID;
											},
											[],
											`Analyze Pregnancy`
										)
									);
								}
								if (reservedIncubator > 0) {
									linkArray.push(
										App.UI.DOM.link(
											`在${V.incubator.name}少留一个孩子`,
											() => {
												WombCleanGenericReserve(slave, 'incubator', 1);
												refresh();
											}
										)
									);
								}
								if (reservedIncubator > 1) {
									linkArray.push(
										App.UI.DOM.link(
											`不让 ${his} 的任何孩子留在 ${V.incubator.name}`,
											() => {
												WombCleanGenericReserve(slave, 'incubator', 9999);
												refresh();
											}
										)
									);
								}
							} else if (reservedIncubator + reservedNursery < WL ) {
								r.push(`你有 `);
								if (freeTanks === 1) {
									r.push(`一个<span class="lime">可用的老化舱。</span>`);
								} else {
									r.push(`<span class="lime"> 可用的老化罐。</span>`);
								}
								if (V.pregnancyMonitoringUpgrade === 1) {
									linkArray.push(
										App.UI.DOM.link(
											`Inspect pregnancy`,
											() => {
												V.temp.AS = slave.ID;
											},
											[],
											`Analyze Pregnancy`
										)
									);
								}
								linkArray.push(
									App.UI.DOM.link(
										`把 ${(WL > 1) ? "a" : "the"} 的孩子留在 ${V.incubator.name}`,
										() => {
											WombAddToGenericReserve(slave, 'incubator', 1);
											refresh();
										}
									)
								);
								if ((WL > 1) && (reservedChildrenN + WL - reservedNursery) <= freeRooms) {
									linkArray.push(
										App.UI.DOM.link(
											`把 ${his} 的所有孩子都留在 ${V.incubator.name}`,
											() => {
												WombAddToGenericReserve(slave, 'incubator', 9999);
												refresh();
											}
										)
									);
								}
							}
						}
						eligibility = 1;

						App.Events.addNode(momEl, r, "div");
						choices.append(App.UI.DOM.generateLinksStrip(linkArray));
						momEl.append(choices);
						qlNursery.append(momEl);
					}
				}
			}
			sortByPreviousSort();
			el.append(qlNursery);
			if (eligibility === 0) {
				App.UI.DOM.appendNewElement("div", el, `你没有怀有合格孩子的怀孕奴隶。`, "note");
			}

			if (reservedChildrenN !== 0 || reservedChildrenI !== 0 || childrenReserved === 1) { // the oops I made it go negative somehow button
				App.UI.DOM.appendNewElement(
					"div",
					el,
					App.UI.DOM.link(
						"清除所有预留的孩子",
						() => {
							for (const slave of getSlaves().values()) {
								if (WombReserveCount(slave, "incubator") !== 0) {
									WombCleanGenericReserve(slave, 'incubator', 9999);
								}
								if (WombReserveCount(slave, "nursery") !== 0) {
									WombCleanGenericReserve(slave, 'nursery', 9999);
								}
							}
							WombCleanGenericReserve(V.PC, 'incubator', 9999);
							WombCleanGenericReserve(V.PC, 'nursery', 9999);
							refresh();
						}
					)
				);
			}
			return el;

			function refresh() {
				App.UI.reload();
			}

			function sortBy(attrName) {
				let sortedNurseryPossibles = $(qlNursery).children('p.possible').detach();
				sortedNurseryPossibles = sortDomObjects(sortedNurseryPossibles, attrName);
				$(sortedNurseryPossibles).appendTo(qlNursery);
			}

			function sortByPreviousSort() {
				const sortAttr = sortingOptions.get(V.sortIncubatorList);
				if (sortAttr) {
					sortBy(sortAttr);
				}
			}
		}
	}

	/** @returns {HTMLDivElement} */
	get children() {
		const div = document.createElement("div");

		div.append(App.Facilities.Nursery.childList());

		return div;
	}

	/** @returns {HTMLDivElement} */
	get targetAge() {
		const div = document.createElement("div");

		const links = [
			App.UI.DOM.link(`Minimum Legal Age`, () => {
				V.targetAgeNursery = V.minimumSlaveAge;

				App.UI.reload();
			}, [], '', `不会应用于正在使用的房间。`),
			App.UI.DOM.link(`Average Age of Fertility`, () => {
				V.targetAgeNursery = V.fertilityAge;

				App.UI.reload();
			}, [], '', `不会应用于正在使用的房间。`),
			App.UI.DOM.link(`Average Age of Potency`, () => {
				V.targetAgeNursery = V.potencyAge;

				App.UI.reload();
			}, [], '', `不会应用于正在使用的房间。`),
			App.UI.DOM.link(`Legal Adulthood`, () => {
				V.targetAgeNursery = 18;

				App.UI.reload();
			}, [], '', `不会应用于正在使用的房间。`),
		];

		div.append(
			`释放的目标年龄： `,
			App.UI.DOM.makeTextBox(V.targetAgeNursery, target => {
				V.targetAgeNursery = target;

				App.UI.reload();
			})
		);

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		return div;
	}

	/** @returns {HTMLDivElement} */
	get rooms() {
		const div = document.createElement("div");

		const cost = Math.trunc(5000 * V.upgradeMultiplierArcology);
		const links = [];

		div.append(`It can support ${numberWithPlural(V.nurseryCribs, 'child', 'children')}. There ${V.nurseryChildren === 1 ? `is currently` : `are currently`} ${numberWithPlural(V.nurseryChildren, 'room')} in use in ${this.facility.name}.`);

		links.push(App.UI.DOM.link(`增加可再容纳5名儿童的空间`, () => {
			cashX(forceNeg(cost), "nursery");
			V.nurseryCribs += 5;

			App.UI.reload();
		}, [], '', `花费${cashFormat(cost)}，并将提高维护费用。`));

		if (V.nurseryCribs > 1 && FetusGlobalReserveCount("nursery") < V.nurseryCribs - V.nurseryChildren) {
			links.push(App.UI.DOM.link(`Remove a room`, () => {
				cashX(forceNeg(cost / 5), "nursery");
				V.nurseryCribs -= 1;

				App.UI.reload();
			}, [], '', `花费${cashFormat(cost / 5)}，并将降低维护费用。`));
		}

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);

		return div;
	}

	/** @returns {HTMLDivElement[]} */
	get customNodes() {
		return [
			this.rooms,
			this.mothers,
			this.children,
			this.targetAge,
		];
	}
};
