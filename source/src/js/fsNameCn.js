/* 未来社会（FS）装饰/名称的显示层中文映射。
 * 数据层（App.Data.FutureSociety、V.*Decoration）必须保持英文枚举值，
 * 这里只负责把枚举值渲染成中文给玩家看。
 */
globalThis.FS_DECO_CN = {
	"Roman Revivalist": "罗马复兴主义者",
	"Neo-Imperialist": "新帝国主义者",
	"Aztec Revivalist": "阿兹特克复兴者",
	"Egyptian Revivalist": "埃及复兴派",
	"Edo Revivalist": "江户复兴主义者",
	"Arabian Revivalist": "阿拉伯复兴主义者",
	"Chinese Revivalist": "中国复兴者",
	"Antebellum Revivalist": "内战前复兴派",
	"Chattel Religionist": "物化宗教主义者",
	"Degradationist": "退化主义者",
	"Asset Expansionist": "资产扩张主义者",
	"Transformation Fetishist": "变形癖好者",
	"Repopulationist": "复制主义者",
	"Eugenics": "优生主义者",
	"Gender Radicalist": "性别激进主义者",
	"Gender Fundamentalist": "性别原教旨主义者",
	"Physical Idealist": "身体理想主义者",
	"Supremacist": "至上主义者",
	"Subjugationist": "征服主义者",
	"Paternalist": "家长主义者",
	"Pastoralist": "田园主义者",
	"Maturity Preferentialist": "成熟优先主义者",
	"Youth Preferentialist": "青年优先主义者",
	"Body Purist": "身体纯粹主义者",
	"Slimness Enthusiast": "苗条爱好者",
	"Hedonistic": "享乐主义者",
	"Intellectual Dependency": "智力依赖",
	"Slave Professionalism": "奴隶职业化",
	"Petite Admiration": "娇小崇拜",
	"Statuesque Glorification": "高挑健美颂扬",
	"standard": "标准"
};

globalThis.fsDecoCn = function(s) {
	if (!s) { return s; }
	return FS_DECO_CN[s] || s;
};
