/**
 * do not change order, order = display order
 *
 * @type {FC.prostheticID[]}
 */
App.Data.prostheticIDs =
	["interfaceP1", "interfaceP2", "interfaceP3", "basicL", "sexL", "beautyL", "combatL", "felidaeL", "canidaeL", "felidaeCL", "canidaeCL", "bovineL", "vulpineL", "equineL", "cyberneticL", "ocular", "cochlear",
		"electrolarynx", "interfaceTail", "modT", "sexT", "combatT", "combatT2", /* "erectile",*/"interfaceBack", "modW", "flightW", "sexA", "combatW", "combatA1", "combatA2"];
/**
 * @typedef {object} prosthetics
 * @property {string} name expected to singular and lowercase
 * @property {number} adjust time required to adjust an existing prosthetic to a slave
 * @property {number} craft time required to create a new, not to a specific slave fitted prosthetic
 * @property {number} research time required to research the prosthetic
 * @property {number} level minimum level the prosthetics lab needs to research/craft the prosthetic
 * @property {number} costs cash required to buy the prosthetic
 *
 * For all time values: 10 = 1 week without upgrades
 */

/**
 * @type {Record<FC.prostheticID, prosthetics>}
 */
App.Data.prosthetics = {
	interfaceP1: {
		name: "basic prosthetic interface",
		adjust: 40,
		craft: 50,
		research: 100,
		level: 1,
		costs: 5000
	},
	interfaceP2: {
		name: "advanced prosthetic interface",
		adjust: 80,
		craft: 80,
		research: 160,
		level: 2,
		costs: 10000
	},
	interfaceP3: {
		name: "高级四足假体接口",
		adjust: 60,
		craft: 60,
		research: 140,
		level: 4,
		costs: 10000
	},
	basicL: {
		name: "一套基础义肢",
		adjust: 40,
		craft: 40,
		research: 80,
		level: 1,
		costs: 7000
	},
	sexL: {
		name: "一套高级性爱义肢",
		adjust: 60,
		craft: 70,
		research: 140,
		level: 2,
		costs: 15000
	},
	beautyL: {
		name: "一套高级美体义肢",
		adjust: 60,
		craft: 70,
		research: 140,
		level: 2,
		costs: 15000
	},
	combatL: {
		name: "一套高级战斗义肢",
		adjust: 60,
		craft: 70,
		research: 140,
		level: 2,
		costs: 15000
	},
	felidaeL: {
		name: "一套四足猫科义肢",
		adjust: 60,
		craft: 70,
		research: 140,
		level: 4,
		costs: 20000
	},
	canidaeL: {
		name: "一套四足犬科义肢",
		adjust: 60,
		craft: 80,
		research: 140,
		level: 4,
		costs: 15000
	},
	felidaeCL: {
		name: "一套猫科战斗义肢",
		adjust: 100,
		craft: 80,
		research: 180,
		level: 4,
		costs: 15000
	},
	canidaeCL: {
		name: "一套犬科战斗义肢",
		adjust: 100,
		craft: 80,
		research: 180,
		level: 4,
		costs: 20000
	},
	bovineL: {
		name: "一套四足牛科义肢",
		adjust: 60,
		craft: 80,
		research: 140,
		level: 4,
		costs: 18000
	},
	vulpineL: {
		name: "一套四足狐科义肢",
		adjust: 60,
		craft: 70,
		research: 140,
		level: 4,
		costs: 18000
	},
	equineL: {
		name: "一套四足马科义肢",
		adjust: 70,
		craft: 90,
		research: 160,
		level: 4,
		costs: 25000
	},
	cyberneticL: {
		name: "一套赛博义肢",
		adjust: 80,
		craft: 150,
		research: 250,
		level: 3,
		costs: 25000
	},
	ocular: {
		name: "ocular implant",
		adjust: 60,
		craft: 80,
		research: 150,
		level: 2,
		costs: 20000
	},
	cochlear: {
		name: "cochlear implant",
		adjust: 40,
		craft: 40,
		research: 80,
		level: 1,
		costs: 5000
	},
	electrolarynx: {
		name: "electrolarynx",
		adjust: 40,
		craft: 40,
		research: 40,
		level: 1,
		costs: 5000
	},
	interfaceTail: {
		name: "prosthetic tail interface",
		adjust: 50,
		craft: 60,
		research: 120,
		level: 1,
		costs: 5000
	},
	modT: {
		name: "modular tail",
		adjust: 40,
		craft: 40,
		research: 80,
		level: 1,
		costs: 5000
	},
	combatT: {
		name: "combat tail",
		adjust: 70,
		craft: 70,
		research: 140,
		level: 2,
		costs: 15000
	},
	combatT2: {
		name: `战斗尾巴，类型“Stinger”`,
		adjust: 70,
		craft: 70,
		research: 140,
		level: 3,
		costs: 15000
	},
	sexT: {
		name: "pleasure tail",
		adjust: 60,
		craft: 60,
		research: 120,
		level: 2,
		costs: 10000
	},
	/*
	erectile: {
		name: "erectile implant",
		adjust: 40,
		craft: 50,
		research: 100,
		level: 1,
		costs: 7000
	},
	*/
	interfaceBack: {
		name: "prosthetic back interface",
		adjust: 100,
		craft: 120,
		research: 240,
		level: 2,
		costs: 10000
	},
	modW: {
		name: "模块化的一对翅膀",
		adjust: 80,
		craft: 80,
		research: 120,
		level: 2,
		costs: 10000
	},
	flightW: {
		name: "一对可飞行的翅膀",
		adjust: 120,
		craft: 120,
		research: 240,
		level: 2,
		costs: 20000
	},
	sexA: {
		name: "一套情趣附肢",
		adjust: 120,
		craft: 120,
		research: 240,
		level: 2,
		costs: 20000
	},
	combatW: {
		name: `一套战斗附肢，类型“猎鹰”`,
		adjust: 140,
		craft: 140,
		research: 280,
		level: 3,
		costs: 30000
	},
	combatA1: {
		name: `一套战斗附肢，类型“蛛形纲”`,
		adjust: 140,
		craft: 140,
		research: 280,
		level: 3,
		costs: 30000
	},
	combatA2: {
		name: `一套战斗附肢，类型“海妖”`,
		adjust: 140,
		craft: 140,
		research: 280,
		level: 3,
		costs: 30000
	}
};
/**
 * @type {Map<FC.TailShape, {animal: string, desc: string}>}
 */
App.Data.modTails = new Map([
	["cat", {animal: "Cat", desc: `一条细长的猫尾巴`}],
	["leopard", {animal: "Leopard", desc: "一条长而蓬松的豹尾巴"}],
	["tiger", {animal: "Tiger", desc: "一条长而蓬松的老虎尾巴"}],
	["jaguar", {animal: "Jaguar", desc: "一条长而蓬松的美洲豹尾巴"}],
	["lion", {animal: "Lion", desc: "一条细长的狮子尾巴"}],
	["dog", {animal: "Dog", desc: `a bushy dog tail`}],
	["wolf", {animal: "Wolf", desc: "一条长而蓬松的狼尾巴"}],
	["jackal", {animal: "Jackal", desc: "a bushy jackal tail"}],
	["hyenaspotted", {animal: "Spotted Hyena", desc: "一条刷子般的鬣狗尾巴"}],
	["hyenastriped", {animal: "Striped Hyena", desc: "a bushy hyena tail"}],
	["fox", {animal: "Fox", desc: "一条柔软蓬松的狐狸尾巴"}],
	["kitsune", {animal: "Kitsune", desc: `九条极其柔软蓬松的狐尾`}],
	["tanuki", {animal: "Tanuki", desc: `一条长而蓬松的狸猫尾巴`}],
	["raccoon", {animal: "Raccoon", desc: `一条长而蓬松的浣熊尾巴`}],
	["rabbit", {animal: "Rabbit", desc: `a short rabbit tail`}],
	["squirrel", {animal: "Squirrel", desc: `一条大松鼠尾巴`}],
	["rat", {animal: "Rat", desc: "一条又长又粗的老鼠尾巴"}],
	["mouse", {animal: "Mouse", desc: "一条又长又细的老鼠尾巴"}],
	["horse", {animal: "Horse", desc: `a long horse tail`}],
	["bird", {animal: "Bird", desc: "一束尾羽"}],
	["phoenix", {animal: "Phoenix", desc: "一束华丽的发光尾羽"}],
	["peacock", {animal: "Peacock", desc: "一束华丽的孔雀尾羽"}],
	["raven", {animal: "Raven", desc: "一束乌鸦尾羽"}],
	["swan", {animal: "Swan", desc: "一小束短天鹅尾羽"}],
	["sheep", {animal: "Sheep", desc: "一条短而毛茸茸的绵羊尾巴"}],
	["cow", {animal: "Cow", desc: `a long cow tail`}],
	["gazelle", {animal: "Gazelle", desc: "一条短而丝滑的瞪羚尾巴"}],
	["deer", {animal: "Deer", desc: "a short deer tail"}],
	["succubus", {animal: "Succubus", desc: "一条细长的魅魔尾巴"}],
	["dragon", {animal: "Dragon", desc: "一条粗长的龙尾"}]
]);
/**
 * @type {Map<FC.WingsShape, {animal: string, desc: string}>}
 */

App.Data.modWings = new Map([
	["angel", {animal: "Angel", desc: "一对优雅的天使翅膀"}],
	["seraph", {animal: "Seraph", desc: "三对气势恢宏的天使翅膀"}],
	["demon", {animal: "Demon", desc: "一对性感而光滑的恶魔翅膀"}],
	["dragon", {animal: "Dragon", desc: "一对威严的龙翼"}],
	["phoenix", {animal: "Phoenix", desc: "一对华丽发光的凤凰翅膀"}],
	["bird", {animal: "Bird", desc: "一对羽翼"}],
	["fairy", {animal: "Fairy", desc: "一对半透明、叶片状的精灵翅膀"}],
	["butterfly", {animal: "Butterfly", desc: "一对美丽的蝴蝶翅膀"}],
	["moth", {animal: "Moth", desc: "一对柔软的蛾翅"}],
	["insect", {animal: "Insect", desc: "一对透明的昆虫翅膀"}],
	["evil", {animal: "Fiend", desc: "一对恶魔翅膀"}]


]);
/**
 * @typedef {object} prostheticLimb
 * @property {string} short
 * @property {FC.prostheticID} prostheticKey
 * @property {number[]} allowedInterfaces
 */

/**
 * @type {Map<number, prostheticLimb>}
 */
App.Data.prostheticLimbs = new Map([
	[2, {
		short: "basic prosthetic",
		prostheticKey: "basicL",
		allowedInterfaces: [1, 2]
	}],
	[3, {
		short: "advanced sex",
		prostheticKey: "sexL",
		allowedInterfaces: [1, 2]
	}],
	[4, {
		short: "advanced beauty",
		prostheticKey: "beautyL",
		allowedInterfaces: [1, 2]
	}],
	[5, {
		short: "advanced combat",
		prostheticKey: "combatL",
		allowedInterfaces: [1, 2]
	}],
	[6, {
		short: "cybernetic",
		prostheticKey: "cyberneticL",
		allowedInterfaces: [2]
	}],
	[7, {
		short: "quadruped feline",
		prostheticKey: "felidaeL",
		allowedInterfaces: [3]
	}],
	[8, {
		short: "quadruped canine",
		prostheticKey: "canidaeL",
		allowedInterfaces: [3]
	}],
	[9, {
		short: "feline combat",
		prostheticKey: "felidaeCL",
		allowedInterfaces: [3]
	}],
	[10, {
		short: "canine combat",
		prostheticKey: "canidaeCL",
		allowedInterfaces: [3]
	}],
	[11, {
		short: "quadruped bovine",
		prostheticKey: "bovineL",
		allowedInterfaces: [3]
	}],
	[12, {
		short: "quadruped vulpine",
		prostheticKey: "vulpineL",
		allowedInterfaces: [3]
	}],
	[13, {
		short: "quadruped equine",
		prostheticKey: "equineL",
		allowedInterfaces: [3]
	}],
]);

