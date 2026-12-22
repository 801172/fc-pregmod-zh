/**
 * @typedef {object} itemFS
 * @property {FC.FutureSociety} [unlocks] Automatically unlocked with this FS.
 * @property {Set<FC.FutureSociety>} [loves] FS loves to see this outfit.
 * @property {Set<FC.FutureSociety>} [tolerates] FS tolerates this outfit.
 * @property {Set<FC.FutureSociety>} [hates] FS hates to see this outfit.
 */


/**
 * @typedef {object} clothingDescription
 * @property {function(FC.SlaveState):string} [summary] General description of the outfit, tailored to the slave, but not hyper focused on a body part like boobs or butt.
 * @property {function(FC.SlaveState):string} [upperFace]
 * @property {function(FC.SlaveState):string} [hStyle]
 * @property {function(FC.SlaveState):string} [earPiercing]
 * @property {function(FC.SlaveState):string} [corsetPiercing]
 * @property {function(FC.SlaveState):string} [bellyImplant]
 * @property {function(FC.SlaveState):string} [belly]
 * @property {function(FC.SlaveState):string} [inflation]
 * @property {function(FC.SlaveState):string} [crotch]
 * @property {function(FC.SlaveState):string} [butt]
 * @property {function(FC.SlaveState):string} [buttplug]
 * @property {function(FC.SlaveState):string} [clothingCorset]
 * @property {function(FC.SlaveState):string} [boobs]
 */

/**
 * @typedef {object} clothes
 * @property {string} name
 * @property {0|1|2|3|4} exposure 0: Modest, 1: Acceptable, 2: Slutty, 3: Humiliating (exposes genitals), 4: Might as well be nude
 * @property {itemFS} [fs]
 * @property {boolean} [requirements]
 * @property {boolean} [harsh]
 * @property {boolean} [topless]
 * @property {boolean} [fuckdoll]
 * @property {string} [note]
 * @property {clothingDescription} [desc]
 */

/** @type {Map.<FC.Clothes, clothes>} The string here will be what is applied to the relevant slave property. Slave.clothes = "a bunny outfit", not "Bunny outfit".*/
App.Data.clothes = (new Map())
	.set("a Fuckdoll suit",
		{
			name: "玩偶装",
			exposure: 3,
			fuckdoll: true
		}
	)
	.set("孕妇穿的迷人内衣",
		{
			name: "孕妇内衣",
			fs: {
				unlocks: "FSRepopulationFocus",
				loves: new Set(["FSIntellectualDependency", "FSRepopulationFocus"]),
			},
			get requirements() { return V.boughtItem.clothing.maternityLingerie === 1; },
			exposure: 2
		}
	)
	.set("a bunny outfit",
		{
			name: "兔女郎服装",
			fs: {
				unlocks: "FSGenderFundamentalist",
				loves: new Set(["FSGenderFundamentalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.bunny === 1; },
			exposure: 1
		}
	)
	.set("一套逆兔女郎装",
		{
			name: "反向兔女郎装",
			fs: {
				unlocks: "FSGenderFundamentalist",
				loves: new Set(["FSGenderFundamentalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return (V.boughtItem.clothing.bunny === 1 && V.boughtItem.clothing.newmisc === 1); },
			exposure: 4
		}
	)
	.set("带有乳贴的反向兔女郎装",
		{
			name: "配乳贴的反向兔女郎装",
			fs: {
				unlocks: "FSGenderFundamentalist",
				loves: new Set(["FSGenderFundamentalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return (V.boughtItem.clothing.bunny === 1 && V.boughtItem.clothing.newmisc === 1); },
			exposure: 3
		}
	)
	.set("body oil",
		{
			name: "身体按摩油",
			fs: {
				unlocks: "FSPhysicalIdealist",
				loves: new Set(["FSPhysicalIdealist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.oil === 1; },
			exposure: 4
		}
	)
	.set("a chattel habit",
		{
			name: "奴隶装",
			fs: {
				unlocks: "FSChattelReligionist",
				loves: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.habit === 1; },
			exposure: 3
		}
	)
	.set("conservative clothing",
		{
			name: "保守服装",
			fs: {
				unlocks: "FSPaternalist",
				loves: new Set(["FSPaternalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.conservative === 1; },
			exposure: 0
		}
	)
	.set("harem gauze",
		{
			name: "哈arem纱裙",
			fs: {
				unlocks: "FSArabianRevivalist",
				loves: new Set(["FSArabianRevivalist"]),
			},
			get requirements() { return V.boughtItem.clothing.harem === 1; },
			exposure: 1
		}
	)
	.set("a huipil",
		{
			name: "胡皮尔",
			fs: {
				unlocks: "FSAztecRevivalist",
				loves: new Set(["FSAztecRevivalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.huipil === 1; },
			exposure: 0
		}
	)
	.set("a kimono",
		{
			name: "和服",
			fs: {
				unlocks: "FSEdoRevivalist",
				loves: new Set(["FSEdoRevivalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return (V.boughtItem.clothing.kimono === 1 || V.continent === "Japan"); },
			exposure: 0
		}
	)
	.set("a maternity dress",
		{
			name: "孕妇裙",
			fs: {
				unlocks: "FSRepopulationFocus",
				loves: new Set(["FSRepopulationFocus"]),
			},
			get requirements() { return V.boughtItem.clothing.maternityDress === 1; },
			exposure: 0,
		}
	)
	.set("a slutty qipao",
		{
			name: "旗袍（性感）",
			fs: {
				unlocks: "FSChineseRevivalist",
				loves: new Set(["FSChineseRevivalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.qipao === 1; },
			exposure: 2
		}
	)
	.set("a long qipao",
		{
			name: "旗袍（长款）",
			fs: {
				unlocks: "FSChineseRevivalist",
				loves: new Set(["FSChineseRevivalist"]),
			},
			get requirements() { return V.boughtItem.clothing.cultural === 1; },
			exposure: 0
		}
	)
	.set("Imperial Plate",
		{
			name: "帝国板甲",
			fs: {
				unlocks: "FSNeoImperialist",
				loves: new Set(["FSNeoImperialist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.imperialarmor === 1; },
			exposure: 0
		}
	)
	.set("一件紧身的帝国式连体衣",
		{
			name: "帝国紧身衣",
			fs: {
				unlocks: "FSNeoImperialist",
				loves: new Set(["FSNeoImperialist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.imperialsuit === 1; },
			exposure: 2
		}
	)
	.set("紧身长裤和短款上衣",
		{
			name: "紧身长裤和短上衣",
			fs: {
				unlocks: "FSHedonisticDecadence",
				loves: new Set(["FSHedonisticDecadence"]),
			},
			get requirements() { return V.boughtItem.clothing.lazyClothes === 1; },
			exposure: 0
		}
	)
	.set("a toga",
		{
			name: "托加长袍",
			fs: {
				unlocks: "FSRomanRevivalist",
				loves: new Set(["FSRomanRevivalist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.toga === 1; },
			exposure: 1
		}
	)
	.set("Western clothing",
		{
			name: "西式服装",
			fs: {
				unlocks: "FSPastoralist",
				loves: new Set(["FSPastoralist"]),
			},
			get requirements() { return V.boughtItem.clothing.western === 1; },
			exposure: 3
		}
	)
	.set("a courtesan dress",
		{
			name: "交际花礼服",
			fs: {
				unlocks: "FSSlaveProfessionalism",
				loves: new Set(["FSSlaveProfessionalism"]),
			},
			get requirements() { return V.boughtItem.clothing.courtesan === 1; },
			exposure: 1
		}
	)
	.set("a bimbo outfit",
		{
			name: "萌妹装",
			fs: {
				unlocks: "FSIntellectualDependency",
				loves: new Set(["FSIntellectualDependency"]),
			},
			get requirements() { return V.boughtItem.clothing.bimbo === 1; },
			exposure: 2
		}
	)
	.set("petite admi outfit",
		{
			name: "娇小女仆装",
			fs: {
				unlocks: "FSPetiteAdmiration",
				loves: new Set(["FSPetiteAdmiration"]),
			},
			get requirements() { return V.boughtItem.clothing.petite === 1; },
			exposure: 0
		}
	)
	.set("battlearmor",
		{
			name: "战斗装甲",
			get requirements() { return V.boughtItem.clothing.military === 1; },
			exposure: 0
		}
	)
	.set("a military uniform",
		{
			name: "军装",
			fs: {
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.military === 1; },
			exposure: 0
		}
	)
	.set("a red army uniform",
		{
			name: "红军制服",
			get requirements() { return V.boughtItem.clothing.military === 1; },
			exposure: 0
		}
	)
	.set("battledress",
		{
			name: "战斗服",
			get requirements() { return V.boughtItem.clothing.military === 1; },
			exposure: 0
		}
	)
	.set("a biyelgee costume",
		{
			name: "比耶尔格服饰",
			get requirements() { return V.boughtItem.clothing.cultural === 1; },
			exposure: 0
		}
	)
	.set("a dirndl",
		{
			name: "女式传统服装",
			get requirements() { return V.boughtItem.clothing.cultural === 1; },
			exposure: 0
		}
	)
	.set("lederhosen",
		{
			name: "男式传统服装",
			get requirements() { return V.boughtItem.clothing.cultural === 1; },
			exposure: 0
		}
	)
	.set("a mounty outfit",
		{
			name: "山地装",
			get requirements() { return V.boughtItem.clothing.cultural === 1; },
			exposure: 0
		}
	)
	.set("a hanbok",
		{
			name: "韩服",
			get requirements() { return V.boughtItem.clothing.cultural === 1; },
			exposure: 0
		}
	)
	.set("a burqa",
		{
			name: "布卡",
			fs: {
				loves: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.middleEastern === 1 || V.continent === "the Middle East"; },
			exposure: 0
		}
	)
	.set("a niqab and abaya",
		{
			name: "尼卡布和阿巴雅",
			fs: {
				loves: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.middleEastern === 1 || V.continent === "the Middle East"; },
			exposure: 0
		}
	)
	.set("a hijab and blouse",
		{
			name: "头巾和衬衫",
			fs: {
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return (V.boughtItem.clothing.conservative === 1 || V.continent === "the Middle East"); },
			exposure: 0
		}
	)
	.set("a burkini",
		{
			name: "布基尼",
			get requirements() { return V.boughtItem.clothing.swimwear === 1 && (V.boughtItem.clothing.swimwear === 1 || V.continent === "the Middle East"); },
			exposure: 1
		}
	)
	.set("a Santa dress",
		{
			name: "圣诞连衣裙",
			get requirements() { return V.boughtItem.clothing.costume === 1; },
			exposure: 2
		}
	)
	.set("a klan robe",
		{
			name: "三K党长袍",
			get requirements() { return V.boughtItem.clothing.pol === 1; },
			exposure: 0
		}
	)
	.set("a slutty klan robe",
		{
			name: "性感三K党长袍",
			get requirements() { return V.boughtItem.clothing.pol === 1; },
			exposure: 2
		}
	)
	.set("a schutzstaffel uniform",
		{
			name: "保护队制服",
			get requirements() { return V.boughtItem.clothing.pol === 1; },
			exposure: 0
		}
	)
	.set("一个性感的党卫军制服",
		{
			name: "性感保护队制服",
			get requirements() { return V.boughtItem.clothing.pol === 1; },
			exposure: 2
		}
	)
	.set("nice business attire",
		{
			name: "得体的商务装",
			get requirements() { return V.boughtItem.clothing.career === 1; },
			exposure: 0,
			fs: {
				loves: new Set(["FSMaturityPreferentialist", "FSSlaveProfessionalism"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
		}
	)
	.set("a nice nurse outfit",
		{
			name: "护士（得体）",
			fs: {
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.career === 1; },
			exposure: 0
		}
	)
	.set("a police uniform",
		{
			name: "警察制服",
			get requirements() { return V.boughtItem.clothing.career === 1; },
			exposure: 0
		}
	)
	.set("a nice maid outfit",
		{
			name: "女仆（友善）",
			get requirements() { return V.boughtItem.clothing.career === 1 || V.PC.career === "servant" || V.PC.career === "handmaiden" || V.PC.career === "child servant"; },
			exposure: 0,
			fs: {
				loves: new Set(["FSMaturityPreferentialist", "FSSlaveProfessionalism"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
		}
	)
	.set("a ball gown",
		{
			name: "舞会礼服",
			get requirements() { return V.boughtItem.clothing.dresses === 1; },
			exposure: 0,
			fs: {
				loves: new Set(["FSAntebellumRevivalist"])
			}
		}
	)
	.set("一件哥特洛丽塔连衣裙",
		{
			name: "哥特洛丽塔裙",
			get requirements() { return V.boughtItem.clothing.dresses === 1; },
			exposure: 0,
			fs: {
				tolerates: new Set(["FSAntebellumRevivalist"])
			}
		}
	)
	.set("a cybersuit",
		{
			name: "机甲服",
			fs: {loves: new Set(["FSTransformationFetishist"])},
			get requirements() { return V.boughtItem.clothing.bodysuits === 1; },
			exposure: 0
		}
	)
	.set("a latex catsuit",
		{
			name: "乳胶猫耳装",
			get requirements() { return V.boughtItem.clothing.bodysuits === 1; },
			exposure: 1
		}
	)
	.set("一件系扣衬衫和内裤",
		{
			name: "系扣衬衫和内裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2
		}
	)
	.set("a button-up shirt",
		{
			name: "纽扣衬衫",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 3
		}
	)
	.set("cutoffs",
		{
			name: "短裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2
		}
	)
	.set("jeans",
		{
			name: "牛仔裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2,
			topless: true
		}
	)
	.set("皮裤和抹胸",
		{
			name: "皮裤和抹胸",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 1
		}
	)
	.set("leather pants",
		{
			name: "皮裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2,
			topless: true
		}
	)
	.set("一件超大号T恤",
		{
			name: "oversized t恤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 3
		}
	)
	.set("一件毛衣和一条毛边短裤",
		{
			name: "毛衣和短裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 0
		}
	)
	.set("一件毛衣和内裤",
		{
			name: "毛衣和内裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2
		}
	)
	.set("a sweater",
		{
			name: "毛衣",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 3
		}
	)
	.set("a t-shirt and jeans",
		{
			name: "t恤和牛仔裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 0
		}
	)
	.set("T恤和内裤",
		{
			name: "t恤和内裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2
		}
	)
	.set("a t-shirt",
		{
			name: "t恤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 3
		}
	)
	.set("背心和内裤",
		{
			name: "背心和内裤",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 2
		}
	)
	.set("a tank-top",
		{
			name: "背心",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 3
		}
	)
	.set("a tube top",
		{
			name: "吊带背心",
			get requirements() { return V.boughtItem.clothing.casual === 1; },
			exposure: 3
		}
	)
	.set("boyshorts",
		{
			name: "男式短裤",
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 2,
			topless: true
		}
	)
	.set("a bra",
		{
			name: "布拉",
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 3
		}
	)
	.set("kitty lingerie",
		{
			name: "猫咪内衣",
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 2
		}
	)
	.set("panties and pasties",
		{
			name: "内裤和胸贴",
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 2
		}
	)
	.set("a skimpy loincloth",
		{
			name: "露骨的短裤",
			fs: {
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 3
		}
	)
	.set("a thong",
		{
			name: "丁字裤",
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 3,
			topless: true
		}
	)
	.set("pasties",
		{
			name: "胸贴",
			get requirements() { return V.boughtItem.clothing.underwear === 1; },
			exposure: 3
		}
	)
	.set("皮裤和乳贴",
		{
			name: "皮裤和乳贴",
			get requirements() { return V.boughtItem.clothing.underwear === 1 && V.boughtItem.clothing.casual === 1; },
			exposure: 2,
		}
	)
	.set("a t-shirt and thong",
		{
			name: "T恤和丁字裤",
			get requirements() { return V.boughtItem.clothing.underwear === 1 && V.boughtItem.clothing.casual === 1; },
			exposure: 3,
		}
	)
	.set("抹胸和丁字裤",
		{
			name: "吊带背心和丁字裤",
			get requirements() { return V.boughtItem.clothing.underwear === 1 && V.boughtItem.clothing.casual === 1; },
			exposure: 3,
		}
	)
	.set("一件超大号T恤和平角短裤",
		{
			name: "超大号T恤和平角短裤",
			get requirements() { return V.boughtItem.clothing.underwear === 1 && V.boughtItem.clothing.casual === 1; },
			exposure: 0,
		}
	)
	.set("穿着短裤和运动内衣",
		{
			name: "运动短裤和运动胸罩",
			get requirements() { return V.boughtItem.clothing.sports === 1; },
			exposure: 1,
		}
	)
	.set("sport shorts",
		{
			name: "运动短裤",
			get requirements() { return V.boughtItem.clothing.sports === 1; },
			exposure: 2,
			topless: true
		}
	)
	.set("a sports bra",
		{
			name: "运动文胸",
			get requirements() { return V.boughtItem.clothing.sports === 1; },
			exposure: 3
		}
	)
	.set("穿着短裤和T恤",
		{
			name: "运动短裤和T恤",
			get requirements() { return V.boughtItem.clothing.sports === 1 && V.boughtItem.clothing.casual === 1; },
			exposure: 0
		}
	)
	.set("a nice pony outfit",
		{
			name: "小马装（漂亮）",
			get requirements() { return V.boughtItem.clothing.pony === 1; },
			exposure: 1
		}
	)
	.set("一个性感的小马装",
		{
			name: "小马装（性感）",
			get requirements() { return V.boughtItem.clothing.pony === 1; },
			exposure: 2
		}
	)
	.set("a monokini",
		{
			name: "单件比基尼",
			get requirements() { return V.boughtItem.clothing.swimwear === 1; },
			exposure: 3,
			note: "Boob fetishists enjoy."
		}
	)
	.set("一件连体泳衣",
		{
			name: "连体泳衣",
			get requirements() { return V.boughtItem.clothing.swimwear === 1; },
			exposure: 1
		}
	)
	.set("a striped bra",
		{
			name: "条纹胸罩",
			get requirements() { return V.boughtItem.clothing.pantsu === 1 || V.continent === "Japan"; },
			exposure: 3
		}
	)
	.set("striped panties",
		{
			name: "条纹内裤",
			get requirements() { return V.boughtItem.clothing.pantsu === 1 || V.continent === "Japan"; },
			exposure: 2,
			topless: true
		}
	)
	.set("striped underwear",
		{
			name: "条纹内衣",
			get requirements() { return V.boughtItem.clothing.pantsu === 1 || V.continent === "Japan"; },
			exposure: 2,
		}
	)
	.set("邦联军制服",
		{
			name: "邦联军队制服",
			get requirements() { return V.boughtItem.clothing.antebellum === 1; },
			exposure: 0,
			fs: {
				loves: new Set(["FSAntebellumRevivalist"])
			}
		}
	)
	.set("an evening dress",
		{
			name: "晚礼服",
			get requirements() { return V.boughtItem.clothing.antebellum === 1; },
			exposure: 1,
			fs: {
				loves: new Set(["FSAntebellumRevivalist"])
			}
		}
	)
	.set("一套性感的魔法少女服装",
		{
			name: "魔法少女服装（色情）",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.costume === 1); },
		}
	)

	// Begin NewMisc Outfits --- All outfits are WIP, missing descriptions and are intended to use with AI-Art Generation
	.set("a superhero outfit",
		{
			name: "超级英雄服装",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a cardigan",
		{
			name: "开衫",
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a streetwear outfit",
		{
			name: "街头风格服装",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a country outfit",
		{
			name: "乡村女孩服装",
			fs: {loves: new Set(["FSPastoralist"])},
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a leather outfit",
		{
			name: "皮革服装",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("一件高领毛衣和一条迷你裙",
		{
			name: "高领毛衣服装",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a sundress",
		{
			name: "连衣裙",
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("一套东欧风格的服装",
		{
			name: "东欧服装",
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a samba outfit",
		{
			name: "桑巴服装",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a tribal outfit",
		{
			name: "部落服装",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a tropical outfit",
		{
			name: "热带服装",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a valkyrie outfit",
		{
			name: "女武神装束",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("一套红色女祭司服装",
		{
			name: "红女祭司装束",
			fs: {loves: new Set(["FSChattelReligionist"])},
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a baroque dress",
		{
			name: "巴洛克礼服",
			fs: {loves: new Set(["FSAntebellumRevivalist"])},
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a cocktail dress",
		{
			name: "鸡尾酒礼服",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("an ice queen outfit",
		{
			name: "冰女王装束",
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("一套魔法少女服装",
		{
			name: "魔法少女服装",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a wedding dress",
		{
			name: "婚纱",
			exposure: 1,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("an armored dress",
		{
			name: "铠甲礼服",
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a babydoll",
		{
			name: "Babydoll",
			exposure: 3,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a coat and corset",
		{
			name: "外套和束胸",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	.set("a frilly bikini",
		{
			name: "蕾丝比基尼",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
		}
	)
	// End NewMisc

	// "Normal" things:
	.set("an apron",
		{
			name: "围裙",
			exposure: 2,
			note: "仅对顺从者、羞辱恋物者和明显怀孕的怀孕恋物者增加虔诚度，不论其虔诚度等级如何。"
		}
	)
	.set("slutty jewelry",
		{
			name: "手镯",
			exposure: 3,
			fs: {loves: new Set(["FSEgyptianRevivalist", "FSArabianRevivalist"])}
		}
	)
	.set("clubslut netting",
		{
			name: "俱乐部 slut 网状物",
			exposure: 3,
			fs: {loves: new Set(["FSBodyPurist", "FSIntellectualDependency"])},
		}
	)
	.set("毛边短裤和T恤",
		{
			name: "剪短的短裤和一件T恤",
			exposure: 0
		}
	)
	.set("a comfortable bodysuit",
		{
			name: "连体衣",
			exposure: 1,
			fs: {loves: new Set(["FSBodyPurist"])},
		}
	)
	.set("a cheerleader outfit",
		{
			name: "啦啦队",
			exposure: 2,
			fs: {loves: new Set(["FSGenderFundamentalist", "FSYouthPreferentialist"])},
		}
	)
	.set("a fallen nuns habit",
		{
			name: "修女服",
			fs: {
				loves: new Set(["FSChattelReligionist"]),
			},
			exposure: 3
		}
	)
	.set("a hijab and abaya",
		{
			name: "头巾和长袍",
			fs: {
				loves: new Set(["FSChattelReligionist"]),
			},
			exposure: 0
		}
	)
	.set("a leotard",
		{
			name: "连体泳衣",
			exposure: 1,
			fs: {loves: new Set(["FSBodyPurist"])},
		}
	)
	.set("一个性感的女仆装",
		{
			name: "女仆（性感）",
			exposure: 2,
			fs: {loves: new Set(["FSSlaveProfessionalism", "FSIntellectualDependency"])},
		}
	)
	.set("a mini dress",
		{
			name: "迷你裙",
			exposure: 2
		}
	)
	.set("attractive lingerie",
		{
			name: "性感内衣",
			exposure: 2
		}
	)
	.set("一个性感的护士装",
		{
			name: "护士（性感）",
			exposure: 2
		}
	)
	.set("overalls",
		{
			name: "工装裤",
			fs: {loves: new Set(["FSPastoralist"])},
			exposure: 1
		}
	)
	.set("overalls and flannel",
		{
			name: "工装裤和法兰绒",
			fs: {
				unlocks: "FSPastoralist",
				loves: new Set(["FSPastoralist"]),
			},
			get requirements() { return V.boughtItem.clothing.western === 1; },
			exposure: 1
		}
	)
	.set("panties",
		{
			name: "内裤",
			exposure: 2,
			topless: true
		}
	)
	.set("a scalemail bikini",
		{
			name: "鳞甲比基尼",
			exposure: 2
		}
	)
	.set("a schoolgirl outfit",
		{
			name: "女学生",
			exposure: 1,
			fs: {loves: new Set(["FSGenderFundamentalist", "FSYouthPreferentialist"])},
		}
	)
	.set("一套暴露的女学生装",
		{
			name: "学生装（暴露）",
			exposure: 2,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
			fs: {loves: new Set(["FSGenderFundamentalist", "FSYouthPreferentialist"])},
		}
	)
	.set("保守的女学生装",
		{
			name: "学生装（保守）",
			exposure: 0,
			get requirements() { return (V.boughtItem.clothing.newmisc === 1); },
			fs: {loves: new Set(["FSPaternalist"])},
		}
	)
	.set("a slutty outfit",
		{
			name: "性感装扮",
			exposure: 2,
			fs: {loves: new Set(["FSIntellectualDependency"])},
		}
	)
	.set("腿套和背心",
		{
			name: "紧身短裤和背心",
			exposure: 0
		}
	)
	.set("a string bikini",
		{
			name: "吊带比基尼",
			exposure: 3,
			fs: {loves: new Set(["FSBodyPurist", "FSIntellectualDependency"])},
		}
	)
	.set("a nipple bikini",
		{
			name: "乳头比基尼",
			exposure: 3,
			fs: {loves: new Set(["FSBodyPurist", "FSIntellectualDependency", "FSAssetExpansionist"])},
		}
	)
	.set("a succubus outfit",
		{
			name: "恶魔女妖服装",
			fs: {
				loves: new Set(["FSChattelReligionist"]),
			},
			exposure: 3
		}
	)
	.set("slutty business attire",
		{
			name: "套装（性感）",
			exposure: 2,
			fs: {
				loves: new Set(["FSMaturityPreferentialist", "FSSlaveProfessionalism"])
			},
		}
	)
	.set("a halter top dress",
		{
			name: "吊带裙",
			exposure: 0,
			fs: {loves: new Set(["FSBodyPurist", "FSSlaveProfessionalism"])},
		}
	)
	.set("chains",
		{
			name: "锁链",
			fs: {
				unlocks: "FSDegradationist",
				loves: new Set(["FSDegradationist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			get requirements() { return V.boughtItem.clothing.chains === 1; },
			exposure: 4,
			harsh: true,
			note: "对不服从且未处于恐惧状态的奴隶增加忠诚与恐惧。至少态度中立的受虐狂会获得忠诚，也可能导致受虐倾向。"
		}
	)
	.set("no clothing",
		{
			name: "赤裸",
			exposure: 4,
			harsh: true,
			fs: {
				loves: new Set(["FSPhysicalIdealist", "FSIntellectualDependency"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
		}
	)
	.set("一件忏悔修女袍",
		{
			name: "忏悔修女",
			fs: {
				loves: new Set(["FSChattelReligionist"]),
			},
			exposure: 0,
			harsh: true,
			note: "增加虔诚和恐惧，但损害健康，可能导致受虐倾向。"
		}
	)
	.set("restrictive latex",
		{
			name: "限制性乳胶",
			fs: {loves: new Set(["FSBodyPurist"])},
			exposure: 3,
			harsh: true,
			note: "提高抗拒型奴隶的恐惧与忠诚，并仅提高顺从且未受惊的奴仆的忠诚。"
		}
	)
	.set("shibari ropes",
		{
			name: "绑缚绳",
			fs: {
				loves: new Set(["FSDegradationist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			exposure: 4,
			harsh: true,
			note: "提高抗拒型奴隶的恐惧与忠诚，并仅提高顺从且未受惊的奴仆的忠诚。"
		}
	)
	.set("uncomfortable straps",
		{
			name: "不舒服的肩带",
			exposure: 3,
			harsh: true,
			fs: {
				loves: new Set(["FSDegradationist"]),
				tolerates: new Set(["FSChattelReligionist"]),
			},
			note: "对不服从且未处于恐惧状态的奴隶增加忠诚与恐惧。至少态度中立的受虐狂会获得忠诚，也可能导致受虐倾向。"
		}
	)
	.set("slave rags",
		{
			name: "破布",
			fs: {loves: new Set(["FSDegradationist"])},
			exposure: 3,
			note: "对反抗的奴隶增加恐惧，对自我厌恶者增加虔诚。"
		}
	);

/**
 * @typedef {object} slaveWear
 * @property {string} name
 * @property {itemFS} [fs]
 * @property {boolean} [requirements]
 * @property {boolean} [harsh]
 * @property {string} [note]
 */

/**
 * @typedef {Map<string, slaveWear>} slaveWearCategory
 */

/** @type {{[key: string]: slaveWearCategory}} string should be the slave property being modified.*/
App.Data.slaveWear = {
	collar: new Map([
		["stylish leather", {name: "时尚皮革"}],
		["satin choker", {name: "缎面吊带"}],
		["silk ribbon", {name: "丝绸丝带"}],
		["heavy gold", {name: "沉重的黄金"}],
		["pretty jewelry", {name: "漂亮的首饰"}],
		["nice retirement counter",
			{
				name: "不错的退休柜台",
				get requirements() {
					return V.seeAge === 1;
				}
			}
		],
		["preg biometrics",
			{
				name: "妊娠生物特征",
				get requirements() {
					return V.seePreg === 1;
				},
				note: "增加有羞辱癖好者和有生育能力的怀孕癖好者的忠诚度。否则，顺从的奴隶获得忠诚度，矛盾的奴隶获得恐惧和忠诚度，抗拒的奴隶失去忠诚度并获得恐惧。"
			}
		],
		["bell collar",
			{
				name: "钟",
				note: "对不听话的奴隶会大幅降低恐惧，并略微降低忠诚。"
			},
		],
		["leather with cowbell",
			{
				name: "牛铃",
				note: "对顺从的奴隶，如果她们有胸部的癖好，会增加忠诚度；对不顺从的奴隶，会大幅减少恐惧，稍微减少忠诚度。"
			}
		],
		["bowtie",
			{
				name: "领结领",
				fs: {
					unlocks: "FSGenderFundamentalist",
					loves: new Set(["FSGenderFundamentalist"]),
				},
				get requirements() {
					return V.boughtItem.clothing.bunny === 1;
				}
			}
		],
		["neck tie",
			{
				name: "领带",
				fs: {
					unlocks: "FSPaternalist",
					loves: new Set(["FSPaternalist"]),
				},
				get requirements() {
					return V.boughtItem.clothing.conservative === 1;
				}
			}
		],
		["ancient Egyptian",
			{
				name: "古埃及",
				fs: {
					unlocks: "FSEgyptianRevivalist",
					loves: new Set(["FSEgyptianRevivalist"]),
				},
				get requirements() {
					return V.boughtItem.clothing.egypt === 1;
				}
			}
		],
		["tight steel",
			{
				name: "紧钢",
				fs: {
					loves: new Set(["FSChattelReligionist"])
				},
				harsh: true
			}
		],
		["cruel retirement counter",
			{
				name: "残酷退休计数器",
				fs: {
					loves: new Set(["FSChattelReligionist"])
				},
				get requirements() {
					return V.seeAge === 1;
				},
				harsh: true
			}
		],
		["uncomfortable leather",
			{
				name: "不舒服的皮革",
				fs: {
					loves: new Set(["FSChattelReligionist"])
				},
				harsh: true
			}
		],
		["shock punishment",
			{
				name: "震惊惩罚",
				harsh: true,
				note: "对不服从的奴隶：大幅增加恐惧并降低忠诚；对反抗的非“古怪”奴隶：一次性更大幅度地影响两者，并赋予“古怪”缺陷。"
			}
		],
		["neck corset",
			{
				name: "颈束",
				harsh: true
			}
		],
		["dog collar",
			{
				name: "狗项圈",
				note: "对顺从的奴隶会提高忠诚，对不服从的奴隶会提高恐惧并略微降低忠诚。顺从的顺从型奴隶喜欢佩戴它。"

			}
		],
		["狗项圈和一条皮带",
			{
				name: "狗项圈和一条皮带",
				note: "对顺从的奴隶会提高忠诚度，对不顺从的奴隶会提高恐惧并略微降低忠诚度。顺从的受虐狂和羞辱癖好者喜欢佩戴它。"

			}
		],
		["附魔颈环",
			{
				name: "附魔颈环",
				note: "黑市来的颈饰。不限量、不用库存；戴上时弹出附魔的效果文本，之后每周按附魔囚具结算。"
			}
		],
	]),

	faceAccessory: new Map([
		["porcelain mask",
			{
				name: "瓷面具",
				note: "遮住面部，并增加不听话奴隶的恐惧和忠诚。顺从者和色情狂也喜欢佩戴。"
			}
		],
		["cat ears",
			{
				name: "猫耳朵",
				note: "增加不听话奴隶的恐惧和忠诚。顺从者和淫女也喜欢佩戴。"
			}
		],
	]),

	vaginalAttachment: new Map([
		["none", {name: "无"}],
		["vibrator",
			{
				name: "振动附件",
				get requirements() {
					return V.boughtItem.toys.vaginalAttachments === 1;
				},
				vibrates: 1
			}
		],
		["smart vibrator",
			{
				name: "智能振动附件",
				get requirements() {
					return V.boughtItem.toys.smartVaginalAttachments === 1;
				},
				vibrates: 2
			}
		]
	]),

	dickAccessory: new Map([
		["none", {name: "无"}],
		["bullet vibrator",
			{
				name: "子弹振动器",
				get requirements() {
					return V.boughtItem.toys.dildos === 1;
				},
				vibrates: 1,
			}
		],
		["smart bullet vibrator",
			{
				name: "智能子弹振动器",
				get requirements() {
					return V.boughtItem.toys.smartVibes === 1;
				},
				vibrates: 2,
			}
		]
	]),

	buttplugAttachment: new Map([
		["none", {name: "无"}],
		["tail",
			{
				name: "尾巴",
				get requirements() {
					return V.boughtItem.toys.buttPlugTails === 1;
				}
			}
		],
		["fox tail",
			{
				name: "狐狸尾巴",
				get requirements() {
					return V.boughtItem.toys.buttPlugTails === 1;
				}
			}
		],
		["cat tail",
			{
				name: "猫尾巴",
				get requirements() {
					return V.boughtItem.toys.buttPlugTails === 1;
				}
			}
		],
		["cow tail",
			{
				name: "牛尾巴",
				get requirements() {
					return V.boughtItem.toys.buttPlugTails === 1;
				}
			}
		]
	]),

	armAccessory: new Map([
		// ["none", {name: "无"}],
		["hand gloves", {name: "手部手套"}],
		["elbow gloves", {name: "肘部手套"}]

	]),

	legAccessory: new Map([
		// ["none", {name: "无"}],
		["short stockings", {name: "短袜"}],
		["long stockings", {name: "长筒袜"}],
		["stirrup thighhighs", {name: "骑马绑腿"}],
		["stirrup pantyhose", {name: "骑马连裤袜"}],
		["friendship anklets", {name: "友谊脚踝链"}],
		["beaded anklets", {name: "珠饰脚踝链"}],
		["leather anklets", {name: "皮革脚踝链"}],
		["cuff anklets", {name: "环形脚踝链"}],
		["gold anklets", {name: "金色脚踝链"}],
		["silver anklets", {name: "银脚链"}],
		["wrap anklets", {name: "缠绕脚链"}],
		["toe ring anklets", {name: "脚趾环脚链"}],
		["sea shells anklets", {name: "贝壳脚链"}],
		["beaded flower anklets", {name: "珠花脚链"}],
		["leather spiked anklets", {name: "皮革尖刺脚链"}],
	]),
};

/**
 * @typedef {object} mouthAccessory
 * @property {string} name
 * @property {boolean} [requirements]
 * @property {string} [note]
 */

/** @type {Map<FC.MouthAccessory, mouthAccessory>} */
App.Data.mouthAccessory = new Map([
	["ball gag",
		{
			name: "球形咬具",
			note: "增加不听话奴隶的恐惧和忠诚，顺从者和淫女也喜欢佩戴。"
		}
	],
	["bit gag",
		{
			name: "衔咬器",
			note: "增加不听话奴隶的恐惧和忠诚，顺从者和淫女也喜欢佩戴。"
		}
	],
	["ring gag",
		{
			name: "戒指 gag",
			note: "增加不听话奴隶的恐惧和忠诚，顺从者和淫女也喜欢佩戴。"
		}
	],
	["massive dildo gag",
		{
			name: "巨大 假阴茎 gag",
			get requirements() {
				return V.boughtItem.toys.gags === 1;
			},
			note: "将口交技能提升到一定程度，并使不听话的奴隶产生恐惧。"
		}
	],
	["dildo gag",
		{
			name: "假阴茎 gag",
			note: "将口交技能提升到一定程度，并使不听话的奴隶产生恐惧。"
		}
	],
]);

/**
 * @typedef {object} slaveShoes
 * @property {string} name
 * @property {itemFS} [fs]
 * @property {boolean} [requirements]
 * @property {boolean} [harsh]
 * @property {number} heelHeight height in cm. Over 4cm they may totter. 21cm and over (8 inch heels) will be painful/extreme
 * @property {number} platformHeight height in cm. Adds to heel height.
 */

/**
 * @type {Map<FC.WithNone<FC.Shoes>, slaveShoes>} slaveShoesCategory
 */
App.Data.shoes = new Map([ // TODO: add lift property
	["none",
		{
			name: "赤脚",
			heelHeight: 0,
			platformHeight: 0
		}
	],
	["flats",
		{
			name: "平底鞋",
			heelHeight: 0,
			platformHeight: 0
		}
	],
	["pumps",
		{
			name: "尖头鞋",
			heelHeight: 5, // 2 inch heels
			platformHeight: 0
		}
	],
	["heels",
		{
			name: "高跟鞋",
			heelHeight: 13, // 5 inch heels
			platformHeight: 0
		}
	],
	["boots",
		{
			name: "大腿靴",
			heelHeight: 13, // 5 inch heels
			platformHeight: 0
		}
	],
	["extreme heels",
		{
			name: "痛苦的高跟鞋",
			heelHeight: 21, // 8 inch heels
			platformHeight: 0
		}
	],
	["platform shoes",
		{
			name: "平台",
			fs: {
				unlocks: "FSStatuesqueGlorification",
				loves: new Set(["FSStatuesqueGlorification"])
			},
			get requirements() {
				return (V.boughtItem.shoes.heels === 1);
			},
			heelHeight: 0,
			platformHeight: 8 // 3 inch platform, no heels
		}
	],
	["platform heels",
		{
			name: "平台高跟鞋",
			fs: {
				unlocks: "FSStatuesqueGlorification",
				loves: new Set(["FSStatuesqueGlorification"])
			},
			get requirements() {
				return (V.boughtItem.shoes.heels === 1);
			},
			heelHeight: 13, // 8 inches, but not painful like extremes (3 inch platforms)
			platformHeight: 8
		}
	],
	["extreme platform heels",
		{
			name: "痛到极致的超高厚底高跟鞋",
			fs: {
				unlocks: "FSStatuesqueGlorification",
				loves: new Set(["FSStatuesqueGlorification"])
			},
			get requirements() {
				return (V.boughtItem.shoes.heels === 1);
			},
			heelHeight: 21, // 12 inches! 8 inch heel, 4 inch platform
			platformHeight: 10
		}
	],
]);

/**
 * @typedef {object} slaveButtplugs
 * @property {string} name
 * @property {itemFS} [fs]
 * @property {boolean} [requirements]
 * @property {0|1|2|3} width
 * @property {0|1|2} length
 */

/**
 * @type {Map<string, slaveButtplugs>}
 */
App.Data.buttplug = new Map([
	["none",
		{
			name: "无",
			width: 0,
			length: 0
		}
	],
	["plug",
		{
			name: "标准插头",
			width: 1,
			length: 1
		}
	],
	["long plug",
		{
			name: "长插头",
			get requirements() {
				return V.boughtItem.toys.buttPlugs === 1;
			},
			width: 1,
			length: 2
		}
	],
	["large plug",
		{
			name: "大插头",
			width: 2,
			length: 1
		}
	],
	["long, large plug",
		{
			name: "又长又大的插头",
			get requirements() {
				return V.boughtItem.toys.buttPlugs === 1;
			},
			width: 2,
			length: 2
		}
	],
	["huge plug",
		{
			name: "巨大的插头",
			width: 3,
			length: 1
		}
	],
	["long, huge plug",
		{
			name: "长而粗的插头",
			get requirements() {
				return V.boughtItem.toys.buttPlugs === 1;
			},
			width: 3,
			length: 2
		}
	]
]);
/**
 * @typedef {object} vaginalAccessories
 * @property {string} name
 * @property {itemFS} [fs]
 * @property {boolean} [requirements]
 * @property {0|1|2|3} width
 * @property {0|1|2} length
 * @property {0|1|2} [vibrates=0] 0: none, 1: standard, 2: "smart" vibe
 */

/**
 * @type {Map<string, vaginalAccessories>}
 */
App.Data.vaginalAccessory = new Map([
	["none",
		{
			name: "无",
			width: 0,
			length: 0
		}
	],
	["bullet vibrator",
		{
			name: "子弹振动器",
			width: 0,
			length: 1,
			vibrates: 1
		}
	],
	["smart bullet vibrator",
		{
			name: "智能子弹振动器",
			get requirements() {
				return V.boughtItem.toys.smartVibes === 1;
			},
			width: 0,
			length: 1,
			vibrates: 2
		}
	],
	["dildo",
		{
			name: "丁丁",
			width: 1,
			length: 1
		}
	],
	["long dildo",
		{
			name: "长丁丁",
			get requirements() {
				return V.boughtItem.toys.dildos === 1;
			},
			width: 1,
			length: 2
		}
	],
	["large dildo",
		{
			name: "大丁丁",
			width: 2,
			length: 1
		}
	],
	["long, large dildo",
		{
			name: "又长又大的丁丁",
			get requirements() {
				return V.boughtItem.toys.dildos === 1;
			},
			width: 2,
			length: 2
		}
	],
	["huge dildo",
		{
			name: "巨大的丁丁",
			get requirements() {
				return V.boughtItem.toys.dildos === 1;
			},
			width: 3,
			length: 1
		}
	],
	["long, huge dildo",
		{
			name: "又长又巨大的丁丁",
			get requirements() {
				return V.boughtItem.toys.dildos === 1;
			},
			width: 3,
			length: 2
		}
	]
]);

/**
 * @typedef {slaveWear} bellyAccessory
 * @property {1|2|3|4} [empathyBelly]
 */
/** @type {Map<FC.BellyAccessory, bellyAccessory>} */
App.Data.bellyAccessory = new Map([
	["none", {name: "无"}],
	["a corset",
		{
			name: "紧身束腰",
			note: "通过女性化缓慢收窄腰部，开始形成蜂腰沙漏身形。"
		}
	],
	["an extreme corset",
		{
			name: "极端束身",
			note: "将腰围收窄至蜂腰乃至荒谬的程度；如果腰部偏女性化或更宽，过程会非常痛苦（增加反抗奴隶的服从与恐惧），但若孕肚变得过大，则有流产风险。"
		}
	],
	["a support band",
		{
			name: "支撑带",
			note: "减轻怀孕的痛苦并降低流产几率。"
		}
	],
	["一个小型共情孕肚",
		{
			name: "第一孕期腹部",
			fs: {
				unlocks: "FSRepopulationFocus",
				loves: new Set(["FSRepopulationFocus"])
			},
			get requirements() {
				return V.boughtItem.clothing.belly === 1;
			},
			empathyBelly: 1
		}
	],
	["一个中等共情肚",
		{
			name: "第二孕期腹部",
			fs: {
				unlocks: "FSRepopulationFocus",
				loves: new Set(["FSRepopulationFocus"])
			},
			get requirements() {
				return V.boughtItem.clothing.belly === 1;
			},
			empathyBelly: 2
		}
	],
	["一个大型共情孕肚",
		{
			name: "第三孕期腹部",
			fs: {
				unlocks: "FSRepopulationFocus",
				loves: new Set(["FSRepopulationFocus"])
			},
			get requirements() {
				return V.boughtItem.clothing.belly === 1;
			},
			empathyBelly: 3
		}
	],
	["一个巨大的共情孕肚",
		{
			name: "孕晚期双胞胎肚子",
			fs: {
				unlocks: "FSRepopulationFocus",
				loves: new Set(["FSRepopulationFocus"])
			},
			get requirements() {
				return V.boughtItem.clothing.belly === 1;
			},
			empathyBelly: 4
		}
	]
]);
/**
 * @typedef {object} slaveWearChastity
 * @property {string} name
 * @property {object} updateSlave
 * @property {string} [note]
 * @property {itemFS} [fs]
 */

/** @type {Map<string, slaveWearChastity>} */
App.Data.chastity = new Map([
	// '.value' must be a string, so using update slave so I can update multiple values.
	["none",
		{
			name: "无",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 0,
				chastityPenis: 0,
				chastityVagina: 0
			},
		}
	],
	["anal chastity",
		{
			name: "肛门贞洁",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 1,
				chastityPenis: 0,
				chastityVagina: 0
			},
			note: "防止失去肛交处女膜。"
		}
	],
	["chastity belt",
		{
			name: "贞洁带",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 0,
				chastityPenis: 0,
				chastityVagina: 1
			},
			note: "防止失去童贞，具有多种效果；顺从的处女、肛交奴以及性欲相对较高者受影响最大。"
		}
	],
	["combined chastity belt",
		{
			name: "组合式贞洁带",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 1,
				chastityPenis: 0,
				chastityVagina: 1
			},
			note: "防止失去童贞，具有多种效果；顺从的处女、肛交奴以及性欲相对较高者受影响最大。"
		}
	],
	["chastity cage",
		{
			name: "贞洁笼",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 0,
				chastityPenis: 1,
				chastityVagina: 0
			},
			note: "Prevents using penis, has various effects, devotion, trust and sex drive of unresistant slaves with healthy sex drive all suffer from wearing one unless they're a masochist, nympho, neglectful, buttslut, sterile or lack balls."
		}
	],
	["combined chastity cage",
		{
			name: "组合贞洁笼",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 1,
				chastityPenis: 1,
				chastityVagina: 0
			},
			note: "Protects both penis and anus from sex, has various effects, devotion and trust and sex drive of unresistant slaves with healthy sex drive all suffer from wearing one unless they're a masochist, nympho, neglectful, buttslut, sterile or lack balls."
		}
	],
	["genital chastity",
		{
			name: "生殖器贞洁",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 0,
				chastityPenis: 1,
				chastityVagina: 1
			},
			note: "保护阴茎和阴道免受性行为影响，具有多种效果。"
		}
	],
	["full chastity",
		{
			name: "全身贞洁",
			updateSlave: {
				choosesOwnChastity: 0,
				chastityAnus: 1,
				chastityPenis: 1,
				chastityVagina: 1
			},
			note: "保护阴茎、阴道和肛门，具有各种效果。"
		}
	],
	["choose own chastity",
		{
			name: "自选贞洁",
			fs: {unlocks: "FSRestart"},
			updateSlave: {
				choosesOwnChastity: 1
			},
		}
	],
	["撤销自行选择贞操",
		{
			name: "撤销自行选择贞操",
			fs: {unlocks: "FSRestart"},
			updateSlave: {
				choosesOwnChastity: 0
			},
		}
	]
]);
