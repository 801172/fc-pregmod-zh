App.Data.WardrobeShopping = {};

App.Data.WardrobeShopping.Clothing = {
	/**
	 * @typedef {object} wardrobeItem
	 * @property {string} title
	 * @property {number} cost
	 * @property {string} [note] italicize note about a purchase
	 * @property {FC.Clothes[]} contains
	 * @property {string} owned
	 * @property {object} [modelUpdate]
	 * @property {boolean} [requirements] requirements met
	 */

	/**
	 * @type {{[key: string]: wardrobeItem}} String will be the property checked to see if the item is owned. So for "bunny", it will check V.boughtItem.clothing["bunny"].
	 */
	FS: {
		"bunny": {
			title: "一批兔女郎套装",
			cost: 7500,
			contains: ["a bunny outfit"],
			owned: "你备有经典的兔女郎装和领结。",
		},
		"conservative": {
			title: "一批保守服饰",
			cost: 7500,
			contains: ["conservative clothing"],
			owned: "你的朴素服装库存充足。",
		},
		"bimbo": {
			title: "一批适合无脑美人的服装",
			cost: 7500,
			contains: ["a bimbo outfit"],
			owned: "你的荡妇服装库存充足。",
		},
		"courtesan": {
			title: "一批高级交际花连衣裙",
			cost: 7500,
			contains: ["a courtesan dress"],
			owned: "你的交际花礼服库存充足。",
		},
		"chains": {
			title: "一批锁链",
			cost: 7500,
			contains: ["chains"],
			owned: "你备有各种长度的束缚链。",
		},
		"western": {
			title: "一批西式服装",
			cost: 7500,
			contains: ["Western clothing"],
			owned: "你的女牛仔装库存充足。",
		},
		"oil": {
			title: "一批身体油",
			cost: 7500,
			contains: ["body oil"],
			owned: "你储备了各种身体油。",
		},
		"lazyClothes": {
			title: "一批舒适且弹性颇佳的衣物",
			cost: 7500,
			contains: ["stretch pants and a crop-top"],
			owned: "你备有各种舒适长裤和相当紧身的露脐上衣，库存充足。",
		},
		"habit": {
			title: "一批奴隶服",
			cost: 7500,
			contains: ["a chattel habit"],
			owned: "你备有奴隶宗教的修道服。",
		},
		"maternityDress": {
			title: "一批孕妇连衣裙",
			cost: 7500,
			contains: ["a maternity dress"],
			owned: "你备有大量专为孕妇量身定制的连衣裙。",
		},
		"maternityLingerie": {
			title: "一批孕妇内衣",
			cost: 7500,
			contains: ["attractive lingerie for a pregnant woman"],
			owned: "你储备了专为孕妇设计的性感丝绸内衣。",
		},
	},
	FSrevivalist: {
		"egypt": {
			title: "一批埃及项链",
			cost: 7500,
			contains: ["no clothing"],
			owned: "你储备了大量古埃及项链。",
			modelUpdate: {collar: "ancient Egyptian"}
		},
		"toga": {
			title: "一批托加袍和斯托拉袍",
			cost: 7500,
			contains: ["a toga"],
			owned: "你备有大量精美的罗马式托加袍和斯托拉长袍。",
		},
		"huipil": {
			title: "一批惠皮尔衫",
			cost: 7500,
			contains: ["a huipil"],
			owned: "你储备了大量精美的阿兹特克罩衫。",
		},
		"kimono": {
			title: "一批和服",
			cost: 7500,
			contains: ["a kimono"],
			owned: "你储备了大量优雅的日本和服。",
		},
		"harem": {
			title: "一批后宫服饰",
			cost: 7500,
			contains: ["harem gauze"],
			owned: "你备有大量用最上等丝绸制成的阿拉伯后宫服饰。",
		},
		"qipao": {
			title: "一批旗袍",
			cost: 7500,
			contains: ["a slutty qipao"],
			owned: "你储备了大量性感的中式旗袍。",
		},
		"imperialarmor": {
			title: "一批笨重的帝国盔甲",
			cost: 12500,
			contains: ["Imperial Plate"],
			owned: "你储备了充足的备用重型动力装甲，与你的帝国骑士所穿的型号相同。",
		},
		"imperialsuit": {
			title: "一批紧身帝国连体衣",
			cost: 7500,
			contains: ["a tight Imperial bodysuit"],
			owned: "你备有大量紧身赛博义体服，上面清楚印着你的家族纹章。",
		},
		"antebellum": {
			title: "一批战前风格的连衣裙",
			cost: 7500,
			contains: ["a confederate army uniform", "an evening dress"],
			owned: "你储备了大量奢华的南北战争前风格连衣裙。"
		}
	},
	other: {
		"military": {
			title: "一批军事主题服装",
			cost: 5000,
			contains: ["a military uniform", "a red army uniform", "battlearmor", "battledress"],
			owned: "你储备了各种军事主题的服装。",
		},
		"cultural": {
			title: "一批文化服饰",
			cost: 15000,
			contains: ["a biyelgee costume", "a dirndl", "a hanbok", "a long qipao", "a mounty outfit", "lederhosen"],
			owned: "你储备了来自多个国家的各种标志性服装。",
		},
		"middleEastern": {
			title: "一批布卡罩袍和类似服饰",
			cost: 5000,
			contains: ["a burqa", "a niqab and abaya"],
			owned: "你储备了大量波卡长袍及类似服装。",
		},
		"casual": {
			title: "一大批休闲服装",
			cost: 5000,
			contains: ["a button-up shirt and panties", "a button-up shirt", "a sweater and cutoffs", "a sweater and panties", "a sweater", "a t-shirt and jeans", "a t-shirt and panties", "a t-shirt", "a tank-top and panties", "a tank-top", "a tube top", "an oversized t-shirt", "cutoffs", "jeans", "leather pants and a tube top", "leather pants"],
			owned: "你的休闲服装库存充足。",
		},
		"career": {
			title: "一批职业装",
			cost: 2500,
			contains: ["a nice nurse outfit", "a police uniform", "nice business attire"],
			owned: "你备有各种职业套装。",
		},
		"dresses": {
			title: "一批专业定制的连衣裙",
			cost: 15000,
			contains: ["a ball gown", "a gothic lolita dress"],
			owned: "你备有各式精美的连衣裙。",
		},
		"bodysuits": {
			title: "一批异域风情紧身衣",
			cost: 7500,
			contains: ["a cybersuit", "a latex catsuit"],
			owned: "你备有充足的各式紧身衣。",
		},
		"underwear": {
			title: "一批内衣",
			cost: 5000,
			contains: ["a bra", "a skimpy loincloth", "a thong", "boyshorts", "kitty lingerie", "panties and pasties", "pasties"],
			owned: "你的内衣储备充足。",
		},
		"sports": {
			title: "一批运动服",
			cost: 2500,
			contains: ["a sports bra", "sport shorts and a sports bra", "sport shorts"],
			owned: "你的运动装库存充足。",
		},
		"swimwear": {
			title: "一批泳装",
			cost: 3500,
			contains: ["a monokini", "a one-piece swimsuit"],
			owned: "你的泳衣储备充足。",
		},
		"pony": {
			title: "一批专用的乳胶小马女套装",
			cost: 10000,
			contains: ["a nice pony outfit", "a slutty pony outfit"],
			owned: "你的小马女连体紧身衣库存充足。",
		},
		"pol": {
			title: "一批政治不正确的服装",
			cost: 15000,
			contains: ["a klan robe", "a schutzstaffel uniform", "a slutty klan robe", "a slutty schutzstaffel uniform"],
			owned: "你储备了一批曾被认为不雅的服装。",
		},
		"costume": {
			title: "一批色彩艳丽、暴露的服装",
			cost: 15000,
			contains: ["a Santa dress"],
			owned: "你储备了各种化装派对用品。",
		},
		"pantsu": {
			title: "一大箱来自日本的内裤",
			cost: 2500,
			contains: ["a striped bra", "striped panties", "striped underwear"],
			owned: "你收藏了一大批内裤和其他条纹内衣，这些衣物可能曾经被穿过，也可能没有。",
		},


		"newmisc": {
			title: "一大箱崭新的各式衣物",
			cost: 15000,
			contains: ["a superhero outfit", "a cardigan", "a streetwear outfit", "a country outfit", "a leather outfit", "a turtleneck and miniskirt", "a sundress", "an eastern european outfit", "a samba outfit", "a tribal outfit", "a tropical outfit", "a valkyrie outfit",
				"a red priestess outfit", "a baroque dress", "a cocktail dress", "an ice queen outfit", "a magical girl costume", "a wedding dress", "an armored dress", "a babydoll", "a coat and corset", "a frilly bikini"],
			owned: "你现在拥有适合各种场合的丰富服装选择。",
		},
	}
};
/**
 * @type {{[key: string]: wardrobeItem}} String will be the property checked to see if the item is owned. So for "bunny", it will check V.boughtItem.clothing["bunny"].
 */
App.Data.WardrobeShopping.Accessories = {
	"shoes.heels": {
		title: "一批厚底鞋",
		cost: 7500,
		contains: ["platform heels"],
		owned: "你有专门用来摆放你收藏的厚底鞋的架子。",
	},
	"clothing.belly": {
		title: "一批假孕肚",
		cost: 15000,
		contains: ["a small empathy belly"],
		owned: "你备有按不同体型女性仿制的硅胶孕肚，库存充足。",
	},
	"toys.dildos": {
		title: "一批额外长的 dildo 和子弹 vibe",
		cost: 10000,
		contains: ["long dildo"],
		owned: "你储备了大量各种尺寸的超长阴茎玩具，以及相当数量的子弹震动器。",
	},
	"toys.smartVibes": {
		title: `“智能”型子弹振动器的变种`,
		cost: 5000,
		contains: ["long dildo"],
		get requirements() { return V.boughtItem.toys.dildos !== 0; },
		owned: `有些子弹的震动是"智能"类型的，已连接到摩天大楼的系统中。`,
	},
	"toys.vaginalAttachments": {
		title: "一批振动的 dildo 附件",
		cost: 10000,
		contains: [],
		owned: "你配备了大量附件，可以让假阴茎振动。",
	},
	"toys.smartVaginalAttachments": {
		title: `“智能”款震动 dildo 附件`,
		cost: 5000,
		contains: [],
		get requirements() { return V.boughtItem.toys.vaginalAttachments !== 0; },
		owned: `一些振动 dildo 配件属于 "智能" 类型，连接到摩天大楼的系统。`,
	},
	"toys.buttPlugs": {
		title: "一批超长肛塞",
		cost: 10000,
		contains: [],
		owned: "你备有各种尺寸的超长肛塞，库存充足。",
	},
	"toys.buttPlugTails": {
		title: "一批可附着的尾巴",
		cost: 5000,
		contains: [],
		owned: "你备有大量可安装在肛塞上的尾巴。",
	},
	"toys.gags": {
		title: "一批巨大的 dildo 嘴罩",
		cost: 5000,
		contains: [],
		owned: "你储备了大量用于 gag 的 dildo。",
	},
	"toys.chastity": {
		title: "一批各种贞操装置",
		note: `由于异常的市场状况，价格已达到完全无法接受的水平。`,
		cost: 500000,
		contains: [],
		get requirements() { return (V.scenarios.contraceptivesBan !== 0); },
		owned: "你的贞操装置库存充足。",
	},
	"toys.buckets": {
		title: "强行喂食奴隶所需的一切",
		note: `只需从食堂拿些补给，再稍微调整喂食器设置即可。`,
		cost: 0,
		contains: [],
		owned: "你在一个地方拥有强行喂食奴隶所需的一切。你还调整了喂食器，以低成本生产填充食物来省钱。然而，这种食物只是空热量，而且可能对奴隶的腰围不利。",
	},
	"toys.enema": {
		title: "enema supplies",
		cost: 5000,
		contains: [],
		owned: "你储备了充足的特制液体，可安全用于长期灌肠，还有让奴隶长时间保持腹胀所需的工具。",
	},
	"toys.medicalEnema": {
		title: `medical enema supplies`,
		cost: 5000,
		contains: [],
		get requirements() { return (V.boughtItem.toys.enema !== 0); },
		owned: "你还备有充足的药物，可与灌肠用水混合，用于医疗灌肠。",
	},
};
