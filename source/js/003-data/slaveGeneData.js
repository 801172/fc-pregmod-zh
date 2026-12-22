// cSpell:ignore prgntr, lvstck, fmilk, imrtl, grls, twns, myot, lipe, bigd, rlact, gmast, mmast, uthyp, polyhyd, supfet
// cSpell:ignore hfert, ptnt, ufce, pfce, hetchrom, ntny, dwrf

/**
 * @typedef {object} geneData
 * @property {string} title
 * @property {string} abbreviation
 * @property {string} description
 * @property {boolean} [goodTrait]
 * @property {boolean} [requirements]
 * @property {boolean} [pubertyActivated]
 * @property {boolean} [restricted]
 */
/** @type {Map.<keyof FC.GeneticQuirks, geneData>} */
App.Data.geneticQuirks = new Map([
	["albinism",
		{
			title: "albinism",
			abbreviation: "alb",
			goodTrait: true,
			description: "lack of pigmentation"
		}
	],
	["gigantism",
		{
			title: "gigantism",
			abbreviation: "gnt",
			description: "身体发育期间极快的生长速度"
		}
	],
	["dwarfism",
		{
			title: "dwarfism",
			abbreviation: "dwrf",
			description: "身体发育期间生长速度迟缓"
		}
	],
	["neoteny",
		{
			title: "neoteny",
			abbreviation: "ntny",
			description: "保留孩童般的特征",
			get requirements() { return (V.seeAge === 1); },
			pubertyActivated: true
		}
	],
	["progeria",
		{
			title: "progeria",
			abbreviation: "progeria",
			description: "rapid bodily aging",
			get requirements() { return (V.seeAge === 1); },
			pubertyActivated: true
		}
	],
	["heterochromia",
		{
			title: "heterochromia",
			abbreviation: "hetchrom",
			goodTrait: true,
			description: "mismatched eye colors",
			restricted: true
		}
	],
	["androgyny",
		{
			title: "androgyny",
			abbreviation: "andr",
			description: "缺乏天然激素分泌"
		}
	],
	["pFace",
		{
			title: "perfect face",
			abbreviation: "pfce",
			goodTrait: true,
			description: "天生无瑕的脸庞",
			restricted: true
		}
	],
	["uFace",
		{
			title: "hideous face",
			abbreviation: "ufce",
			description: "天生丑陋的脸",
			restricted: true
		}
	],
	["potent",
		{
			title: "potency",
			abbreviation: "ptnt",
			goodTrait: true,
			description: "提高的受孕率"
		}
	],
	["fertility",
		{
			title: "fertility",
			abbreviation: "fert",
			goodTrait: true,
			description: "多胎出生率升高"
		}
	],
	["hyperFertility",
		{
			title: "hyper fertility",
			abbreviation: "hfert",
			goodTrait: true,
			description: "极高的多胞胎出生率"
		}
	],
	["superfetation",
		{
			title: "superfetation",
			abbreviation: "supfet",
			description: "尽管怀孕仍继续排卵"
		}
	],
	["polyhydramnios",
		{
			title: "polyhydramnios",
			abbreviation: "polyhyd",
			description: "羊水异常生产",
			get requirements() { return (V.dangerousPregnancy === 1); }
		}
	],
	["uterineHypersensitivity",
		{
			title: "uterine hypersensitivity",
			abbreviation: "uthyp",
			description: "愉悦的怀孕和高潮分娩"
		}
	],

	["macromastia",
		{
			title: "macromastia",
			abbreviation: "mmast",
			description: "异常的乳房增长速度",
			pubertyActivated: true
		}
	],
	["gigantomastia",
		{
			title: "gigantomastia",
			abbreviation: "gmast",
			description: "异常高的乳房生长率",
			pubertyActivated: true
		}
	],
	["galactorrhea",
		{
			title: "galactorrhea",
			abbreviation: "rlact",
			description: "意外泌乳的开始",
			pubertyActivated: true
		}
	],
	["wellHung",
		{
			title: "large penile development",
			abbreviation: "bigd",
			goodTrait: true,
			description: "青春期阴茎发育增强"
		}
	],
	["rearLipedema",
		{
			title: "rear lipedema",
			abbreviation: "lipe",
			description: "臀部异常的生长速度"
		}
	],
	["wGain",
		{
			title: "hyperleptinemia",
			abbreviation: "lepti+",
			description: "constant weight gain"
		}
	],
	["wLoss",
		{
			title: "hypoleptinemia",
			abbreviation: "lepti-",
			description: "constant weight loss"
		}
	],
	["mGain",
		{
			title: "myotonic hypertrophy",
			abbreviation: "myot+",
			description: "constant muscle gain"
		}
	],
	["mLoss",
		{
			title: "myotonic dystrophy",
			abbreviation: "myot-",
			description: "constant muscle loss"
		}
	],
	["twinning",
		{
			title: "twinning",
			abbreviation: "twns",
			description: "空间允许时卵子分裂",
			restricted: true
		}
	],
	["girlsOnly",
		{
			title: "girls only",
			abbreviation: "grls",
			description: "无法生育男孩",
			restricted: true
		}
	],
]);

/** @type {Map.<FC.GeneticMods|string, geneData>} */
App.Data.geneticMods = new Map([
	["NCS",
		{
			title: "induced NCS",
			abbreviation: "ncs",
			goodTrait: true,
			description: ""
		},
	],
	["rapidCellGrowth",
		{
			title: "rapid cell growth",
			abbreviation: "rcg",
			goodTrait: true,
			description: "elasticity (plasticity) treatment"
		},
	],
	["immortality",
		{
			title: "immortal",
			abbreviation: "imrtl",
			goodTrait: true,
			description: "奴隶停止衰老。仍可能死于其他原因。"
		},
	],
	["flavoring",
		{
			title: "flavored milk",
			abbreviation: "fmilk",
			goodTrait: true,
			description: "altered milk flavor"
		},
	],
	["aggressiveSperm",
		{
			title: "enhanced potency",
			abbreviation: "pot",
			goodTrait: true,
			description: "sperm optimization treatment"
		},
	],
	["livestock",
		{
			title: "production optimization",
			abbreviation: "lvstck",
			goodTrait: true,
			description: "production optimization treatment"
		},
	],
	["progenitor",
		{
			title: "progenitor",
			abbreviation: "prgntr",
			goodTrait: true,
			description: "breeding optimization treatment"
		},
	],
]);

App.Data.milk = {
	Flavors: [
		{value: "almond"},
		{value: "apricot"},
		{value: "banana"},
		{value: "blackberry"},
		{value: "blueberry"},
		{value: "caramel"},
		{value: "cherry"},
		{value: "chocolate"},
		{value: "cinnamon"},
		{value: "coconut"},
		{value: "coffee"},
		{value: "honey"},
		{value: "mango"},
		{value: "melon"},
		{value: "mint"},
		{value: "peach"},
		{value: "peanut butter"},
		{value: "pineapple"},
		{value: "raspberry"},
		{value: "strawberry"},
		{value: "vanilla"}
	]
};
