/* 选项标签/枚举显示名中文映射（只影响显示，值仍是英文枚举）。
 * optLabelCn(s)：先查精确表，再按 siDescription 词表做短语/词替换。
 */
globalThis.OPT_LABELS_CN = {
	// 族裔
	"Amerindian": "美洲原住民", "Asian": "亚洲人", "Black": "黑人", "Indo-Aryan": "印度-雅利安人",
	"Latina": "拉丁裔", "Malay": "马来人", "Middle Eastern": "中东人", "Mixed Race": "混血",
	"Pacific Islander": "太平洋岛民", "Semitic": "闪米特人", "Southern European": "南欧人",
	"White": "白人", "catgirl": "猫娘", "catboy": "猫少年",
	// 体型
	"Petite": "娇小", "Short": "矮小", "Average": "中等", "Tall": "高挑",
	"Very short": "非常矮", "Very tall": "非常高", "Towering": "极为高大",
	// 肤色（naturalSkins）
	"pure white": "纯白", "ivory": "象牙白", "white": "白色", "extremely pale": "极苍白",
	"very pale": "很苍白", "pale": "苍白", "extremely fair": "极白皙", "very fair": "很白皙",
	"fair": "白皙", "light": "浅", "light olive": "浅橄榄色", "tan": "小麦色", "olive": "橄榄色",
	"bronze": "古铜色", "dark olive": "深橄榄色", "dark": "深", "light beige": "浅米色",
	"beige": "米色", "dark beige": "深米色", "light brown": "浅棕色", "brown": "棕色",
	"dark brown": "深棕色", "black": "黑色", "ebony": "乌木黑", "pure black": "纯黑",
	// 常见发色/瞳色/阴毛色
	"amber": "琥珀色", "amaranth": "苋红色", "amethyst": "紫水晶色", "aquamarine": "蓝绿色",
	"azure": "天蓝色", "blue": "蓝色", "citrine": "黄水晶色", "crimson": "深红色",
	"emerald": "翠绿色", "gold": "金色", "green": "绿色", "hazel": "淡褐色", "jade": "玉色",
	"orange": "橙色", "pale-grey": "淡灰色", "pink": "粉色", "platinum": "白金色",
	"onyx": "缟玛瑙黑", "red": "红色", "silver": "银色", "blue-violet": "蓝紫色",
	"neon blue": "霓虹蓝", "neon green": "霓虹绿", "neon pink": "霓虹粉", "purple": "紫色",
	"rainbow": "彩虹色", "sea green": "海绿色", "dark orchid": "深兰花紫",
	"blazing red": "炽红色", "deep red": "深红色", "dark blue": "深蓝色",
	"chestnut": "栗色", "auburn": "红褐色", "ginger": "姜黄色", "burgundy": "酒红色",
	"strawberry-blonde": "草莓金", "blonde": "金色", "platinum blonde": "白金色",
	"honey blonde": "蜂蜜金", "straw blonde": "稻草金", "gray": "灰色", "grey": "灰色",
	"chocolate brown": "巧克力棕", "copper": "铜色", "jet black": "乌黑", "golden": "金色",
	"green-yellow": "黄绿色", "ruby": "宝石红", "sapphire": "蓝宝石色", "sky-blue": "天蓝色",
	"turquoise": "绿松石色", "yellow": "黄色", "black hair": "黑发",
	// 饮品/药物摄取方式
	"Smoked": "吸食", "Drunk": "饮用", "Eaten": "食用", "Snorted": "鼻吸", "Injected": "注射",
	"Popped": "口服", "Dissolved orally": "舌下溶解",
	// 具体饮品/药物
	"cigar": "雪茄", "cigarette": "香烟", "blunt": "大麻烟卷", "whiskey": "威士忌",
	"rum": "朗姆酒", "wine": "葡萄酒", "sake": "清酒", "vodka": "伏特加", "beer": "啤酒",
	"bourbon": "波本威士忌", "scotch": "苏格兰威士忌", "steak": "牛排", "edibles": "食品大麻",
	"stimulants": "兴奋剂", "cocaine": "可卡因", "heroin": "海洛因", "amphetamines": "安非他命",
	"ecstasy": "摇头丸", "LSD": "迷幻剂",
	// 出身/职业
	"wealth": "富有", "trust fund": "信托基金", "rich kid": "富家子弟",
	"capitalist": "资本家", "entrepreneur": "创业者", "business kid": "商业家庭孩子",
	"mercenary": "雇佣兵", "recruit": "新兵", "child soldier": "娃娃兵",
	"slaver": "奴隶贩子", "slave overseer": "奴隶监工", "slave tender": "奴隶照管人",
	"engineer": "工程师", "construction": "建筑工", "worksite helper": "工地帮工",
	"medicine": "医生", "medical assistant": "医疗助理", "nurse": "护士",
	"celebrity": "名人", "rising star": "新星", "child star": "童星",
	"escort": "陪侍", "prostitute": "妓女", "child prostitute": "童妓",
	"servant": "仆役", "handmaiden": "侍女", "child servant": "童仆",
	"gang": "帮派分子", "hoodlum": "混混", "street urchin": "街头流浪儿",
	"BlackHat": "黑客", "hacker": "骇客", "script kiddy": "脚本小子",
	"arcology owner": "生态建筑主人"
};

globalThis.OPT_LABELS_LOWER = {};
for (const k of Object.keys(globalThis.OPT_LABELS_CN)) {
	globalThis.OPT_LABELS_LOWER[k.toLowerCase()] = globalThis.OPT_LABELS_CN[k];
}

globalThis.optLabelCn = function(s) {
	if (!s || typeof s !== "string") { return s; }
	if (globalThis.OPT_LABELS_CN[s]) { return globalThis.OPT_LABELS_CN[s]; }
	const lower = s.toLowerCase();
	if (globalThis.OPT_LABELS_LOWER[lower]) { return globalThis.OPT_LABELS_LOWER[lower]; }
	// 再交给描述词表（短语 -> 词）
	if (typeof globalThis.descTermsFixMulti === "function") {
		const m = globalThis.descTermsFixMulti(s);
		if (m && m !== s) { return m; }
	}
	if (typeof globalThis.descTermsFix === "function") {
		const m = globalThis.descTermsFix(s);
		if (m && m !== s) { return m; }
	}
	return s;
};
