// cSpell:ignore maiesiophiliacs

/**
 * @typedef {object} PornGenreType
 * @property {number} focusedViewershipFactor
 * @property {number} unfocusedViewershipFactor
 * @property {number} viewershipSoakingFactor
 * @property {(slave: FC.SlaveState) => number} bonusViewership
 * @property {string} name
 */

/**
 * @typedef {object} PornGenre
 * @property {string} fameVar
 * @property {string} fameName
 * @property {string} focusName
 * @property {PornGenreType} type
 * @property {string} prestigeDesc1
 * @property {string} prestigeDesc2
 * @property {string} prestigeDesc3
 * @property {(slave: FC.SlaveState) => string} hitText
 * @property {(slave: FC.SlaveState) => string} trinketShotDesc
 * @property {(slave: FC.SlaveState) => boolean} valid
 * @property {() => string} uiName
 */

/** @type {{[key: string]: PornGenreType}} */
App.Porn.GenreType = {
	paraphilia: {
		focusedViewershipFactor: 1.5,
		unfocusedViewershipFactor: 0.5,
		viewershipSoakingFactor: 0.0,
		// eslint-disable-next-line jsdoc/require-jsdoc
		bonusViewership: function(slave) { return slave.fetishStrength * 2.0; },
		name: "paraphilia"
	},
	fetish: {
		focusedViewershipFactor: 2.0,
		unfocusedViewershipFactor: 0.5,
		viewershipSoakingFactor: 1.0,
		// eslint-disable-next-line jsdoc/require-jsdoc
		bonusViewership: function(slave) { return slave.fetishStrength; },
		name: "fetish"
	},
	general: {
		focusedViewershipFactor: 4.0,
		unfocusedViewershipFactor: 0.5,
		viewershipSoakingFactor: 1.0,
		// eslint-disable-next-line jsdoc/require-jsdoc
		bonusViewership: function(slave) { return 0.0; },
		name: "general"
	},
	quirk: {
		focusedViewershipFactor: 6.0,
		unfocusedViewershipFactor: 0.5,
		viewershipSoakingFactor: 1.0,
		// eslint-disable-next-line jsdoc/require-jsdoc
		bonusViewership: function(slave) { return 0.0; },
		name: "quirk"
	},
	generic: {
		focusedViewershipFactor: 5.0,
		unfocusedViewershipFactor: 1.0,
		viewershipSoakingFactor: 0.0,
		// eslint-disable-next-line jsdoc/require-jsdoc
		bonusViewership: function(slave) { return 0.0; },
		name: "generic"
	}
};

/** @type {{[key: string]: PornGenre}} */
App.Porn.Genre = {};

/* Paraphilia genres */

App.Porn.Genre.neglectful = {
	fameVar: "neglectful",
	fameName: "orgasm denial",
	focusName: "neglectful",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人享受过 $him 无视 $his 自身快感的景象",
	prestigeDesc2: "$His的许多粉丝喜欢看$him拒绝给予$himself快感",
	prestigeDesc3: "数百万人都非常熟悉$him拒绝给$himself快感的景象",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 对于摆脱 ${getPronouns(slave).himself} 缺乏兴趣，即使在即将达到高潮时也是如此，这让 ${getPronouns(slave).him} 受到那些喜欢拒绝高潮的观众的喜爱。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示 ${getPronouns(slave).him} 依次取悦一连串伴侣却一次也没有射精`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "neglectful"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.cumAddict = {
	fameVar: "cumAddict",
	fameName: "cum addiction",
	focusName: "cum addict",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "数千人曾享受观看$him为了精液做任何事。",
	prestigeDesc2: "$His 许多粉丝喜欢看到 $him 为了精液做任何事",
	prestigeDesc3: "数以百万计的人对$him为了射精而做任何事的场景都非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 对精液的极度痴迷使 ${getPronouns(slave).him} 受到喜欢灌肠和喝精液观众的欢迎。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}在一堆精液中洗澡`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "cum addict"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.analAddict = {
	fameVar: "analAddict",
	fameName: "anal addiction",
	focusName: "anal addict",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人乐于看 $him 为了 $his 屁眼里的鸡巴而做任何事",
	prestigeDesc2: "$His 的许多粉丝喜欢看 $him 为了让阴茎插进 $his 的屁股而做任何事",
	prestigeDesc3: "数以百万计的人对 $his 熟悉的肛门景象非常了解",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 对于把东西往 ${getPronouns(slave).his} 肛门里塞的极度痴迷让 ${getPronouns(slave).him} 受到喜欢 hardcore 肛交的观众热烈欢迎。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}被一系列巨大的阴茎插入${getPronouns(slave).his}的肛门。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "anal addict" && canDoAnal(slave); },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.attentionWhore = {
	fameVar: "attentionWhore",
	fameName: "exhibition",
	focusName: "attention whore",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人乐于看$him为博关注不惜一切",
	prestigeDesc2: "$His许多粉丝喜欢看$him为了博取关注而做任何事",
	prestigeDesc3: "数百万人都熟知$him为博取关注什么都做得出来的样子",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}对成为关注中心的极度痴迷，使${getPronouns(slave).him}深受那些喜欢看${getPronouns(slave).his}频繁暴露自己的观众欢迎。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}向陌生人裸露`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "attention whore"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.breastGrowth = {
	fameVar: "breastGrowth",
	fameName: "breast expansion",
	focusName: "breast growth",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "数千人享受追踪$his乳房的成长",
	prestigeDesc2: "$His众多粉丝很喜欢看$his的胸部越来越大。",
	prestigeDesc3: "数百万人深知$his胸部增长的历史",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 对 ${getPronouns(slave).his} 胸部尺寸不断增大的痴迷使 ${getPronouns(slave).him} 受到那些喜欢巨大胸部和乳房扩张的观众欢迎。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}正在接受${getPronouns(slave).his}的乳房测量`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "breast growth"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.abusive = {
	fameVar: "abusive",
	fameName: "abuse",
	focusName: "abusive",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人享受过观看 $him 虐待他人",
	prestigeDesc2: "$His众多粉丝很喜欢看$him虐待他人。",
	prestigeDesc3: "数以百万计的人对$his的虐待倾向了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 对通过暴力获得快感的放纵取悦了那些喜欢强奸和虐待的观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}强行夺取${getPronouns(slave).he}想要的东西`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "abusive"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.malicious = {
	fameVar: "malicious",
	fameName: "sexual torture",
	focusName: "malicious",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人享受过 $him 因 $he 造成的痛苦而高潮",
	prestigeDesc2: "$His的众多粉丝乐于看到$him因$he造成的痛苦而获得快感",
	prestigeDesc3: "数百万人深知$his让他人受苦的渴望",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}对他人苦难的性欲，使${getPronouns(slave).him}成为喜爱施虐和暴力的观众的心头好。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}折磨${getPronouns(slave).his}的猎物`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "malicious"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.selfHating = {
	fameVar: "selfHating",
	fameName: "self hating",
	focusName: "self hating",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人享受过观看 $him 愉快地受苦",
	prestigeDesc2: "$His 许多粉丝很享受 $his 的痛苦",
	prestigeDesc3: "数百万人对$him受苦的景象了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}对${getPronouns(slave).his}自身福祉的完全漠视，使${getPronouns(slave).him}深受那些喜欢看${getPronouns(slave).him}受苦的观众欢迎。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}因疼痛而高潮`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "self hating"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.breeder = {
	fameVar: "breeder",
	fameName: "breeder",
	focusName: "breeder",
	type: App.Porn.GenreType.paraphilia,
	prestigeDesc1: "成千上万的人喜欢看$him痴迷于不断生孩子",
	prestigeDesc2: "$His的许多粉丝很喜欢$his对生儿育女的痴迷",
	prestigeDesc3: "数百万人对$his的怀孕执念了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}对怀孕和保持怀孕的完全痴迷，使${getPronouns(slave).him}深受各种怀孕恋物癖观众的欢迎，尤其能引起那些像${getPronouns(slave).he}一样专注于此事的人的共鸣。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) {
		if (slave.counter.births > 0) {
			return `展示 ${getPronouns(slave).him} 经历高潮时的分娩`;
		} else {
			return `展示${getPronouns(slave).him}被配种`;
		}
	},
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualFlaw === "breeder"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

/* Fetish genres */

App.Porn.Genre.sub = {
	fameVar: "sub",
	fameName: "submissive",
	focusName: "submissive",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "数千人体验过$his的臣服",
	prestigeDesc2: "$His 许多粉丝很享受 $his 的顺从",
	prestigeDesc3: "数百万人对$his的顺从非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}有顺从倾向，${getPronouns(slave).he}在恋物色情方面有明显优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).his}的顺从`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === Fetish.SUBMISSIVE; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.cumSlut = {
	fameVar: "cumSlut",
	fameName: "cum",
	focusName: "cumslut",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "数千人已经享受过 $his 的精液味道",
	prestigeDesc2: "$His 很多粉丝享受 $his 对精液的渴望",
	prestigeDesc3: "数以百万计的人对$his对精液的喜好非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}对精液的喜好，${getPronouns(slave).he}在以射精为基础的色情内容中具有明显的优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示 ${getPronouns(slave).him} 喝着一杯精液`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "cumslut"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.anal = {
	fameVar: "anal",
	fameName: "buttslut",
	focusName: "buttslut",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "成千上万的人欣赏过 $his 的臀部",
	prestigeDesc2: "$His的许多粉丝喜欢看$his的臀部",
	prestigeDesc3: "数百万人对$his臀部的模样了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于 ${getPronouns(slave).his} 对臀部的恋物癖，${getPronouns(slave).he} 在喜爱臀部的观众陪伴下找到了朋友。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}摇晃${getPronouns(slave).his}的臀部`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "buttslut"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.humiliation = {
	fameVar: "humiliation",
	fameName: "humiliating",
	focusName: "humiliation",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "成千上万的人曾享受过$him羞辱$himself",
	prestigeDesc2: "$His 许多粉丝喜爱 $his 频繁的羞辱",
	prestigeDesc3: "数以百万计的人对$his的频繁羞辱了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}有羞辱癖好，${getPronouns(slave).he}在贬低性色情内容方面有明显优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}在公共场合被羞辱`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "humiliation"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.boobs = {
	fameVar: "boobs",
	fameName: "breast",
	focusName: "boobs",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "数千人曾欣赏过 $his 的乳房",
	prestigeDesc2: "$His许多粉丝喜欢看$his的乳房",
	prestigeDesc3: "数百万人对$his的乳房非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}对乳房的癖好，${getPronouns(slave).he}在以乳房为中心的色情内容中具有明显的优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).his}裸露的胸部`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "boobs"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.dom = {
	fameVar: "dom",
	fameName: "dominant",
	focusName: "dom",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "数千人体验过$his的支配",
	prestigeDesc2: "$His 许多粉丝很享受 $his 的支配",
	prestigeDesc3: "数以百万计的人对$his的支配倾向了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}有支配倾向，${getPronouns(slave).he}在恋物色情方面有明显优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}坐在${getPronouns(slave).his}顺从的玩具上`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "dom"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.sadist = {
	fameVar: "sadist",
	fameName: "sadistic",
	focusName: "sadist",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "数千人体验过$his的施虐",
	prestigeDesc2: "$His 许多粉丝很享受 $his 的施虐",
	prestigeDesc3: "数以百万计的人对$his的施虐倾向了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}有施虐倾向，${getPronouns(slave).he}在恋物色情方面有明显优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示 ${getPronouns(slave).him} 抽打 ${getPronouns(slave).his} 的爱人`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "sadist"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.masochist = {
	fameVar: "masochist",
	fameName: "masochistic",
	focusName: "masochist",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "数千人体验过$his的受虐",
	prestigeDesc2: "$His的许多粉丝喜欢看$his的受虐表现",
	prestigeDesc3: "数以百万计的人对$his的受虐倾向了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}有受虐倾向，${getPronouns(slave).he}在恋物色情方面有明显优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}被鞭打`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "masochist"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.pregnancy = {
	fameVar: "pregnancy",
	fameName: "pregnancy fetish",
	focusName: "pregnancy",
	type: App.Porn.GenreType.fetish,
	prestigeDesc1: "成千上万的人享受过 $his 对怀孕的喜爱",
	prestigeDesc2: "$His的许多粉丝喜欢看$his喜爱怀孕的样子",
	prestigeDesc3: "数以百万计的人对$his的怀孕癖好了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `由于${getPronouns(slave).his}对一切与怀孕相关的事物有恋物癖，${getPronouns(slave).he}在恋物色情方面有明显优势。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) {
		if (slave.ovaries === 1 || slave.mpreg === 1) {
			return `展示${getPronouns(slave).him}被搞大肚子`;
		} else if (slave.dick > 0) {
			return `给${getPronouns(slave).him}看把女孩搞大肚子的场面`;
		} else {
			return `给${getPronouns(slave).him}看假装怀孕的样子`;
		}
	},
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fetish === "pregnancy"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

/* General genres */

App.Porn.Genre.fuckdoll = {
	fameVar: "fuckdoll",
	fameName: "fuckdoll",
	focusName: "fuckdoll",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "$His的粉丝很喜欢看$him被使用",
	prestigeDesc2: "$His众多粉丝很喜欢看$him被人玩弄。",
	prestigeDesc3: "数百万人深知$him被使用的景象",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 被 latex 包裹的身体吸引了各种观众，他们的品味从束缚到玩偶不等。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示它主动献身`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.fuckdoll > 0; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.rape = {
	fameVar: "rape",
	fameName: "rape",
	focusName: "rape",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "数千人享受观看$him被强奸的场面",
	prestigeDesc2: "$His的许多粉丝喜欢看到$him被强奸的场面",
	prestigeDesc3: "数百万人对看到$him被强奸的场景非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He}太过桀骜不驯，无法进行合意性行为，但${getPronouns(slave).his}观众正喜欢这样。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示出 ${getPronouns(slave).his} 被强奸的痕迹`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return (slave.devotion < -20) && (slave.counter.anal + slave.counter.vaginal > 0); },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.preggo = {
	fameVar: "preggo",
	fameName: "preggo",
	focusName: "preggo",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "成千上万的人享受过看着 $him 因怀孕而腹部隆起",
	prestigeDesc2: "$His的许多粉丝喜欢看$him怀有身孕、腹部隆起的样子",
	prestigeDesc3: "数百万人都非常熟悉$him怀胎隆起的模样",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}孕期的隆起可能让一些人反感，但恋孕妇癖者很喜欢。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}抱着${getPronouns(slave).his}的腹部`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.bellyPreg > 500; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.BBW = {
	fameVar: "BBW",
	fameName: "BBW",
	focusName: "BBW",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "成千上万的人都欣赏过$his丰腴柔软的身体",
	prestigeDesc2: "$His的许多粉丝喜欢看$his丰满柔软的身体",
	prestigeDesc3: "数百万人对 $his 厚实柔软的身体非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}的体重让${getPronouns(slave).him}对肥胖爱好者和BBW爱好者散发出强烈的诱惑力。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}用腹部侍奉`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.weight > 95; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.loli = {
	fameVar: "loli",
	fameName: "underage",
	focusName: "loli",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "成千上万的人欣赏过$his稚嫩的身体",
	prestigeDesc2: "$His 许多粉丝迷恋 $his 稚嫩的身体",
	prestigeDesc3: "数以百万计的人对$his的不成熟身体了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}年纪轻轻，给${getPronouns(slave).him}带来一种危险的锋芒，也引来不少谨慎的观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).his}的“天真”`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.visualAge <= 12; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.gainer = {
	fameVar: "gainer",
	fameName: "weight gain",
	focusName: "gainer",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "成千上万的人享受过 $him 进食并增重的景象",
	prestigeDesc2: "$His的许多粉丝很喜欢$he变得如此曲线玲珑",
	prestigeDesc3: "数百万人深知$he体重增加了多少",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}日渐增宽的腰围吸引着那些乐于见到${getPronouns(slave).girl}一边往${getPronouns(slave).his}嘴里塞个不停、一边猛长赘肉的人。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}试穿${getPronouns(slave).his}的旧衣服`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return (slave.weight > 30 && slave.diet === "fattening") || (slave.inflation > 0 && slave.inflationType === "food"); },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.stud = {
	fameVar: "stud",
	fameName: "big dick",
	focusName: "stud",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "数千人享受观看$his勃起的场面",
	prestigeDesc2: "$His 许多粉丝都很欣赏 $his 沉重的鸡巴",
	prestigeDesc3: "数百万人对看到$his坚挺的阴茎非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 强壮的勃起让看到它的人感到兴奋，尤其是在被合理利用的时候。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).his}颜射`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return canPenetrate(slave) && slave.dick > 3; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.muscle = {
	fameVar: "muscle",
	fameName: "muscle",
	focusName: "muscle",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "成千上万的人欣赏过$his结实的肌肉",
	prestigeDesc2: "$His 许多粉丝都很欣赏 $his 结实的肌肉",
	prestigeDesc3: "数百万人深知$his坚硬肌肉的景象",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}强壮的肌肉和健美运动员般的体格吸引了忠实的观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}在性爱中把${getPronouns(slave).his}伴侣抱在空中`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.muscles > 80; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.incest = {
	fameVar: "incest",
	fameName: "taboo",
	focusName: "incest",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "数千人曾乐于看到 $he 与 $his 的家人之间的爱意",
	prestigeDesc2: "$His许多粉丝喜欢看$him爱$his的家人",
	prestigeDesc3: "数百万人都熟知$him深爱$his家人的样子",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) {
		if (App.Utils.hasPartnerSex(slave) && areRelated(slave, getSlave(slave.relationshipTarget))) {
			const partner = getSlave(slave.relationshipTarget);
			return `${getPronouns(slave).His}与${getPronouns(slave).his} ${relativeTerm(slave, partner)} ${partner.slaveName}的性冒险让对乱伦关系感兴趣的观众兴奋不已。`;
		} else if (App.Utils.hasFamilySex(slave)) {
			return `${getPronouns(slave).His}与${getPronouns(slave).his}的近亲发生性事，令对乱伦着迷的观众兴奋不已。`;
		} else {
			return `${getPronouns(slave).His}与自己${getPronouns(slave).his}${relativeTerm(slave, V.PC)}的性冒险，令被乱伦关系吸引的观众兴奋不已。`;
		}
	},
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) {
		if (App.Utils.hasPartnerSex(slave) && areRelated(slave, getSlave(slave.relationshipTarget))) {
			const partner = getSlave(slave.relationshipTarget);
			return `展示 ${getPronouns(slave).him} 与 ${getPronouns(slave).his} 玩得开心 ${relativeTerm(slave, partner)} ${partner.slaveName}`;
		} else if (App.Utils.hasFamilySex(slave)) {
			return `展示${getPronouns(slave).him}与${getPronouns(slave).his}的家人乱伦取乐`;
		} else {
			return `展示${getPronouns(slave).him}与你乱伦寻欢`;
		}
	},
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) {
		return (V.seeIncest !== 0) && (
			(App.Utils.hasFamilySex(slave)) || // has sex with family
			(App.Utils.hasPartnerSex(slave) && areRelated(slave, getSlave(slave.relationshipTarget))) || // or with her partner, who is related to her
			(App.Utils.sexAllowed(slave, V.PC) && areRelated(slave, V.PC)) // or with you, and is related to you
		);
	},
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.fucker = {
	fameVar: "fucker",
	fameName: "penetrative",
	focusName: "penetrative",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "数千人曾享受目睹$his钻入阴道和肛门的技巧。",
	prestigeDesc2: "$His 许多粉丝喜欢通过观看 $him 娴熟地插入孔洞来学习新技巧",
	prestigeDesc3: "数百万人对 $his 精湛的技巧了如指掌，这种技巧通过按压她们的阴道或肛门来取悦他人",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He}用${getPronouns(slave).he}插入任何身体孔洞时那无懈可击的技巧，令${getPronouns(slave).his}观众如痴如醉。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示 ${getPronouns(slave).him} 驾驶 ${getPronouns(slave).his} 伴侣疯狂，因 ${getPronouns(slave).his} 大师级的阴茎所带来的愉悦。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return canPenetrate(slave) && slave.dick > 2 && slave.skill.penetrative >= 100; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

App.Porn.Genre.clitFucker = {
	fameVar: "clitFucker",
	fameName: "clitoral penetrative",
	focusName: "dickclit",
	type: App.Porn.GenreType.general,
	prestigeDesc1: "成千上万的人都曾享受过观看$him用仅有的$his阴蒂钻入阴道和肛门的场面。",
	prestigeDesc2: "$His 许多粉丝喜欢看到 $him 用 $his 的阴蒂去操洞",
	prestigeDesc3: "数百万人对$his的阴蒂猛烈撞击洞穴并让阴茎相形见绌的景象非常熟悉",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He} 用阴蒂代替阴茎的使用效果令观众惊叹。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).his}明显勃起的阴蒂。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.chastityVagina === 0 && slave.clit >= 3 && slave.skill.penetrative >= 60; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.fameName); }
};

/* quirk genres */

App.Porn.Genre.deepThroat = {
	fameVar: "deepThroat",
	fameName: "deepthroat",
	focusName: "gagfuck queen",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "成千上万的人喜欢$he被深喉时发出的声音",
	prestigeDesc2: "$His的许多粉丝喜欢听$he被深喉时发出的声音",
	prestigeDesc3: "数百万人都非常熟悉$he被深喉时发出的声音",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He}能吞下如此粗长的阴茎直入${getPronouns(slave).his}喉咙，令人惊叹。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}被口交`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "gagfuck queen"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.struggleFuck = {
	fameVar: "struggleFuck",
	fameName: "unwilling",
	focusName: "strugglefuck queen",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "成千上万的人享受过 $he 在性爱中挣扎的样子",
	prestigeDesc2: "$His众多粉丝很享受$he在性爱中挣扎得多么完美。",
	prestigeDesc3: "数百万人深知$he在性爱中挣扎得多么完美",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He}凭借${getPronouns(slave).his}在性爱中恰到好处的反抗能力给人留下深刻印象。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}挣扎`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "strugglefuck queen" && (canDoVaginal(slave) || canDoAnal(slave)); },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.painal = {
	fameVar: "painal",
	fameName: "hardcore anal",
	focusName: "painal queen",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "成千上万的人喜欢看$his的屁眼被撑到极限",
	prestigeDesc2: "$His的许多粉丝喜欢看$his的后穴被撑到极限",
	prestigeDesc3: "数百万人都非常熟悉看到$his的屁眼被撑到极限",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He} 以 ${getPronouns(slave).his} 能力将 ${getPronouns(slave).his} 肛门推向极限。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示 ${getPronouns(slave).him} 被一根巨大的鸡巴插进 ${getPronouns(slave).his} 的屁股`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "painal queen" && canDoAnal(slave); },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.tease = {
	fameVar: "tease",
	fameName: "softcore",
	focusName: "tease",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "成千上万的人曾欣赏过$his的淫秽脱衣舞",
	prestigeDesc2: "$His 许多粉丝喜爱 $his 淫荡的脱衣舞",
	prestigeDesc3: "数以百万计的人对$his的淫荡脱衣舞了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He}用${getPronouns(slave).his}挑逗性的动作撩拨观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}脱衣`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "tease"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.romantic = {
	fameVar: "romantic",
	fameName: "romantic",
	focusName: "romantic",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "成千上万的人享受过 $he 与 $his 伴侣之间的深厚羁绊",
	prestigeDesc2: "$His许多粉丝喜爱$he与$his伴侣之间深厚的羁绊",
	prestigeDesc3: "数百万人都熟知$he与$his伴侣之间的深厚羁绊",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).He}凭借${getPronouns(slave).his}真挚的愉悦吸引观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示 ${getPronouns(slave).him} 与 ${getPronouns(slave).his} 伴侣共享一次高潮`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "romantic"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.pervert = {
	fameVar: "pervert",
	fameName: "really perverted",
	focusName: "perverted",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "成千上万的人享受过 $his 最变态的癖好",
	prestigeDesc2: "$His的许多粉丝津津乐道于$his变态癖好的深度",
	prestigeDesc3: "数百万人对$his种种变态的深度了如指掌",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His}的变态品味以观众自己都未曾意识到的方式震惊并吸引着他们。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `展示${getPronouns(slave).him}在做变态的事`; }, /* FIXME: really, that's the best we could come up with??? */
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "perverted"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.caring = {
	fameVar: "caring",
	fameName: "voyeur",
	focusName: "caring",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "Thousands have enjoyed watching $him devote $himself to $his partners' pleasure",
	prestigeDesc2: "$His many fans relish $his devotion to $his partners' pleasure",
	prestigeDesc3: "Millions are intimately familiar with $his devotion to $his partners' pleasure",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} sincere devotion to ${getPronouns(slave).his} 伴侣的快感吸引了那些喜欢看情侣做爱的观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `showing ${getPronouns(slave).him} bringing ${getPronouns(slave).his} partner to orgasm`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "caring"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.unflinching = {
	fameVar: "unflinching",
	fameName: "unspeakable",
	focusName: "unflinching",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "Thousands have enjoyed $他愿意做那些在体面场合不便重复提及的事",
	prestigeDesc2: "$His many fans relish $他愿意做任何事，什么都愿意做",
	prestigeDesc3: "Millions are intimately familiar with $他愿意做那些在体面场合不便重复提及的事",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 愿意做任何事的态度，会吸引那些喜欢绝不该向他人提起的行为的人。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `showing ${getPronouns(slave).him} doing something unmentionable`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "unflinching"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

App.Porn.Genre.sizeQueen = {
	fameVar: "sizeQueen",
	fameName: "huge insertion",
	focusName: "size queen",
	type: App.Porn.GenreType.quirk,
	prestigeDesc1: "Thousands have enjoyed the sight of $his holes filled to their limits",
	prestigeDesc2: "$他的众多粉丝热衷于看到 $his holes filled to their limits",
	prestigeDesc3: "数百万人都对……的景象十分熟悉 $his holes filled to their limits",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return `${getPronouns(slave).His} 一心要把尽可能最大的东西塞进 ${getPronouns(slave).his} 孔洞吸引了那些对巨型插入感兴趣的观众。`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `showing ${getPronouns(slave).his} belly bulging from within`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return slave.sexualQuirk === "size queen"; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return capFirstChar(this.focusName); }
};

/* Generic porn - leave this entry last */

App.Porn.Genre.general = {
	fameVar: "general",
	fameName: "generic",
	focusName: "porn",
	type: App.Porn.GenreType.generic,
	prestigeDesc1: "Thousands have enjoyed the sight of $him being used",
	prestigeDesc2: "$他的众多粉丝热衷于看到 $him being used",
	prestigeDesc3: "数百万人都对……的景象十分熟悉 $him mid-coitus",
	// eslint-disable-next-line jsdoc/require-jsdoc
	hitText: function(slave) { return ``; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	trinketShotDesc: function(slave) { return `showing ${getPronouns(slave).him} mid-coitus`; },
	// eslint-disable-next-line jsdoc/require-jsdoc
	valid: function(slave) { return true; /* anyone can do generic porn */ },
	// eslint-disable-next-line jsdoc/require-jsdoc
	uiName: function() { return "Smut is smut"; }
};

/**
 * Returns a given genre by its fame name.
 * @param {PornGenre["fameName"]} fameName
 * @returns {PornGenre}
 */
App.Porn.getGenreByFameName = function(fameName) {
	return _.values(App.Porn.Genre).find((g) => g.fameName === fameName);
};

/**
 * Returns a given genre by its focus name.
 * @param {PornGenre["focusName"]} focusName
 * @returns {PornGenre}
 */
App.Porn.getGenreByFocusName = function(focusName) {
	return _.values(App.Porn.Genre).find((g) => g.focusName === focusName);
};

/**
 * Returns all the genres in the system.
 * @returns {PornGenre[]}
 */
App.Porn.getAllGenres = function() {
	return _.values(App.Porn.Genre);
};

/**
 * Returns all the genres with a given type.
 * @param {PornGenre["type"]} type
 * @returns {PornGenre[]}
 */
App.Porn.getGenresByType = function(type) {
	return _.values(App.Porn.Genre).filter((g) => g.type === type);
};

/** Returns the links necessary to set any valid porn genre for this slave.
 * @param {FC.SlaveState} slave
 * @param {function(FC.SlaveState) : void} callback
 * @returns {HTMLElement}
 */
App.Porn.genreChoiceLinks = function(slave, callback) {
	let makeLink = (genre) => {
		if (slave.porn.focus === genre.focusName) {
			return App.UI.DOM.disabledLink(genre.uiName(), [`Current focus`]);
		} else {
			return App.UI.DOM.link(genre.uiName(), (s, g) => {
				s.porn.focus = g.focusName;
				if (callback) {
					callback(s);
				}
			}, [slave, genre]);
		}
	};
	let links = this.getAllGenres().filter((g) => g.valid(slave)).map(makeLink);
	if (slave.porn.focus === "none") {
		links.push(App.UI.DOM.disabledLink("No focus", [`Already has no focus`]));
	} else {
		links.push(App.UI.DOM.link("No focus", (s) => {
			s.porn.focus = "none";
			if (callback) {
				callback(s);
			}
		}, [slave]));
	}
	return App.UI.DOM.generateLinksStrip(links);
};
