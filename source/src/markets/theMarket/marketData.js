/**
 * @typedef {Array<market>} marketCategory
 */

/**
 * @typedef {object} market
 * @property {string} title
 * @property {FC.SlaveMarketName | FC.SpecialMarketName} [marketType]
 * @property {string} [note]
 * @property {string} [encyclopedia]
 * @property {string} [sale]
 * @property {boolean} [bulkAvailable=true] Considered true unless noted otherwise.
 * @property {boolean|string} [requirements] if requirements failed, may return string explaining why
 */

/** @type {{[key: string]: marketCategory}} */
App.Data.Markets = {
	low: [
		{
			title: "Corporate Market",
			marketType: "corporate",
			get note() { return `来自你公司的奴隶${V.corp.Market === 1 ? ` 以折扣价格购入。` : ``}`; },
			encyclopedia: "The Corporation",
			get requirements() { return (V.corp.Incorporated === 1); }
		},
		{
			title: "The Flesh Heap",
			marketType: "heap",
			note: `残破被弃的奴隶。近乎无用，但价格低廉。收到投诉后不再接受批量订单。`,
			encyclopedia: "The Flesh Heap",
			bulkAvailable: false
		},
		{
			title: "从血肉堆订购一个定制空壳奴隶",
			marketType: `Husk Slave`,
			note: `抵达时需要使用。`,
			encyclopedia: "The Flesh Heap",
			bulkAvailable: false,
			get requirements() { return (V.bodyswapAnnounced === 1); }
		},
		{
			title: "Kidnappers' Market",
			marketType: "kidnappers",
			note: `奴隶往往品质低且抗拒。`,
			encyclopedia: "Kidnapped Slaves",
			get requirements() { return (V.rep > 500) ? true : `你的声望不足以购买被绑架的奴隶。`; }
		},
		{
			title: "Runaway Hunters' Market",
			marketType: "hunters",
			note: "奴隶往往技艺娴熟但桀骜不驯。",
			encyclopedia: "Kidnapped Slaves",
			get requirements() { return (V.rep > 1000) ? true : `你的声望不足以购买被夺回的奴隶。`; }
		},
		{
			title: "Indentures Market",
			marketType: "indentures",
			note: "临时奴役及治疗方面的限制。",
			encyclopedia: "Indentured Servants",
			get requirements() { return (V.rep > 1500) ? true : `你的声望不足以购买契约仆役。`; }
		},
		{
			title: "Raiders' Market",
			marketType: "raiders",
			note: "奴隶一成年就会被立即卖掉。",
			encyclopedia: "Kidnapped Slaves",
			get requirements() { return (V.rep > 2000) ? true : `你的声望不足以购买青少年奴隶。`; }
		},
		{
			title: "Raiders' Black Market",
			marketType: "underage raiders",
			note: "Very young slaves.",
			encyclopedia: "Kidnapped Slaves",
			get requirements() {
				if (V.pedoMode === 0 && V.minimumSlaveAge > 13) {
					return false;
				} else if (V.rep <= 3000) {
					return `你的声望不足以购买未成年奴隶。`;
				} else { // if (V.pedoMode === 1 || V.minimumSlaveAge <= 13)
					return true;
				}
			}
		},
		{
			title: "Trainers' Market",
			marketType: "trainers",
			note: "奴隶往往品质良好且顺从。",
			encyclopedia: "Stables",
			get requirements() { return (V.rep > 4000) ? true : `你的声望不足以购买受过训练的奴隶。`; }
		},
		{
			title: "Wetware CPUs",
			marketType: "wetware",
			note: "身体残破但头脑敏锐。需要一些精心照料，但能以折扣价提供出色的训练。",
			encyclopedia: "Wetware CPUs",
			get requirements() { return !FutureSocieties.isActive('FSPaternalist') ? true : `你社会的家长式性质阻止了虐待性的湿件CPU制造商在你的巨构建筑内运营。`; }
		},
		{
			title: "Prisoner Sale",
			get marketType() { return V.prisonCircuit[V.prisonCircuitIndex]; },
			get note() {
				switch (V.prisonCircuit[V.prisonCircuitIndex]) {
					case "low tier criminals":
						return `奴隶往往质量偏低到中等，几乎没有可取之处。`;
					case "gangs and smugglers":
						return `奴隶往往质量低下且难以驯服，但一旦被驯服可能会很有用。`;
					case "white collar":
						return `奴隶往往质量中等至高等，并具有各种有用的背景。`;
					case "military prison":
						return `奴隶往往品质高但桀骜不驯。`;
					case "juvenile detention":
						return `奴隶往往年轻健康，但桀骜不驯。`;
					default:
						return ``;
				}
			},
			get sale() {
				let tw = "本周 ";
				switch (V.prisonCircuit[V.prisonCircuitIndex]) {
					case "low tier criminals":
						return tw + `一所小型监狱正在出售囚犯。`;
					case "gangs and smugglers":
						return tw + `一座大型监狱正在出售顽固罪犯。`;
					case "white collar":
						return tw + `一所白领监狱正在出售囚犯。`;
					case "military prison":
						return tw + `一所军事监狱正在出售囚犯。`;
					case "juvenile detention":
						return tw + `一所少年管教所正在出售其中的囚犯。`;
					default:
						return ``;
				}
			},
			get requirements() { return (V.rep > 5000) ? true : `你的声望不足以购买监狱奴隶。`; }
		},
	],
	schools: [
		{
			title: "The Slavegirl School",
			marketType: "TSS",
			note: "训练有素、性格直率的奴隶。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 100); }
		},
		{
			title: "The Utopian Orphanage",
			marketType: "TUO",
			note: "Intelligent, unspoiled slaves.",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 100); }
		},
		{
			title: "Growth Research Institute",
			marketType: "GRI",
			note: "训练不佳但身材极佳的奴隶。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 100); }
		},
		{
			title: "St. Claver Preparatory",
			marketType: "SCP",
			note: "受过基础训练且植入体可靠的奴隶。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 100); }
		},
		{
			title: "The Cattle Ranch",
			marketType: "TCR",
			note: "经精神调教的放养奶牛娘。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 100); }
		},
		{
			title: "The Hippolyta Academy",
			marketType: "HA",
			note: "体格强壮、技艺精湛的高品质奴隶。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 100); }
		},
		{
			title: "《被操学院》",
			marketType: "LDE",
			note: "奴隶被优化并训练用于肛交。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 0); }
		},
		{
			title: "The Gymnasium-Academy",
			marketType: "TGA",
			note: "训练有素的带屌奴隶。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 0); }
		},
		{
			title: "The Futanari Sisters",
			marketType: "TFS",
			note: "技艺高超、极具女性气质的雌雄同体者。",
			encyclopedia: "Slave Schools",
			get requirements() { return (V.seeDicks !== 0); }
		},
		{
			title: "Nueva Universidad de Libertad",
			marketType: "NUL",
			note: "没有生殖器的双性奴隶。",
			encyclopedia: "Slave Schools",
		},
	],
	high: [
		{
			title: "收留一名收容所奴隶",
			marketType: "Slave Shelter",
			note: "以象征性费用提供慈善病例。",
			encyclopedia: "Discarded Slaves",
			bulkAvailable: false,
			get requirements() {
				if (FutureSocieties.isActive('FSDegradationist')) {
					return `奴隶收容所不会将奴隶送入堕落主义建筑群。`;
				} else if (V.shelterAbuse > 10) {
					return `奴隶收容所因关于你的黑暗传闻而禁止你入内。`;
				} else if (V.shelterAbuse > 5) {
					return `奴隶收容所已禁止你入内，因为有传言说你转卖它的奴隶。`;
				} else if (getShelterSlave().bought === 1) {
					return `奴隶收容所直到下周才会再提供一名奴隶供安置。`;
				} else if (V.rep > 7000) {
					return true;
				} else {
					return `你的声望不足以收容庇护所的奴隶`;
				}
			}
		},
		{
			title: "咨询家产清算人",
			marketType: "Household Liquidator",
			note: "以极高的价格提供彼此关系亲密的奴隶。",
			encyclopedia: "Household Liquidations",
			bulkAvailable: false,
			get requirements() { return (V.rep > 8000) ? true : `你的声望不足以咨询家庭资产清算人。`; }
		},
		{
			title: "下达特殊订单",
			marketType: "Custom Slave",
			note: "可自定义，但非常昂贵。",
			encyclopedia: "Kidnapped Slaves",
			bulkAvailable: false,
			get requirements() { return (V.rep > 10000) ? true : `你的声望不足以订购定制奴隶。`; }
		},
		{
			title: "下达履约订单",
			marketType: "JobFulfillmentCenterOrder",
			note: "以一定代价担任领导职务。",
			encyclopedia: "The Job Fulfillment Center",
			bulkAvailable: false,
			get requirements() { return (V.rep > 10000); }
		},
		{
			title: "参加一场名贵奴隶的拍卖会",
			marketType: "Prestigious Slave",
			note: "Variable and expensive.",
			encyclopedia: "Slave Schools",
			bulkAvailable: false,
			get requirements() { return (V.rep > 12000) ? true : `你的声望不足以竞拍名贵奴隶。`; }
		},
		{
			title: "参加其他精英的库存拍卖会",
			marketType: "Elite Slave",
			note: "数量有限且非常昂贵。",
			encyclopedia: "Slave Schools",
			bulkAvailable: false,
			get requirements() { return (V.propOutcome === 1); }
		},
		{
			title: "收购其他奴隶主的存货",
			marketType: "Special Slave",
			note: "Variable and expensive.",
			encyclopedia: "Pre-Owned Slaves",
			bulkAvailable: false,
			get requirements() { return (V.rep > 14000) ? true : `你的声望不足以获取其他奴隶主的存货。`; }
		},
	]
};
