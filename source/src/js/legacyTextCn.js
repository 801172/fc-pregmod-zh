/* 旧存档自由文本（prestigeDesc / custom.desc / custom.tattoo）显示层翻译。
 * 老存档里这些字段保存的是英文原文，这里只做显示映射，绝不改写存档数据。
 * 键使用存档里的原始写法（含 $He/$his/$him 等代词标记），译文同样保留这些标记，
 * 由调用处的 pronounsForSlaveProp 统一做代词展开。
 */
globalThis.LEGACY_CN = {
	// 王室出身（prestigiousSlave.js 的声望描述）
	"$He was born a $daughter of royalty, but $his family was overthrown when $he was still young. $He is a graduate cum laude of the world's most renowned slave school.":
		"$He出生时是王室千金，但$his家族在$he年幼时就被推翻了。$He以优等成绩毕业于世界最著名的奴隶学校。",
	"$He was born a child of royalty, but $his family was overthrown when $he was still young. $He is a graduate cum laude of the world's most renowned slave school.":
		"$He出生于王室，但$his家族在$he年幼时就被推翻了。$He以优等成绩毕业于世界最著名的奴隶学校。",
	// 可辨识的面容 + 被推翻王室后裔
	"$His recognizable face marks $him as a descendant of an overthrown royal family.":
		"$his可辨识的面容表明$him是一个被推翻的王室家族的后裔。",
	// 家族纹章
	"$His family crest is tattooed on $his cheek.": "$his家徽纹在$his的脸颊上。",
	"A small tattoo of the crest of an old world sorority is visible on $his left shoulder blade.":
		"在$his的左肩胛骨上可以看到一个旧世界姐妹会纹章的小纹身。",
	"A small tattoo of the crest of an old world fraternity is visible on $his left shoulder blade.":
		"在$his的左肩胛骨上可以看到一个旧世界兄弟会纹章的小纹身。",
	// 拍卖会出身
	"You bought her at auction.": "你是在拍卖会上买下她的。",
	"You bought $him at auction.": "你是在拍卖会上买下$him的。",
	"You bought him at auction.": "你是在拍卖会上买下他的。"
};

globalThis.LEGACY_NORM = {};
for (const k of Object.keys(LEGACY_CN)) {
	LEGACY_NORM[k.replace(/[ \t\n\r]+/g, " ").trim()] = LEGACY_CN[k];
}

/** 旧文本里常见的英文句子/片段：按顺序替换，命中即改。 */
globalThis.LEGACY_RULES = [
	// 王室出身整句（含 but / is a graduate）
	[/\$He was born a \$daughter of royalty, but \$his family was overthrown when \$he was still young\.?\s*/i,
		"$He出生时是王室千金，但$his家族在$he年幼时就被推翻了。"],
	[/\$He was born a child of royalty, but \$his family was overthrown when \$he was still young\.?\s*/i,
		"$He出生于王室，但$his家族在$he年幼时就被推翻了。"],
	[/\$He is a graduate cum laude of the world's most renowned slave school\.?\s*/i,
		"$He以优等成绩毕业于世界最著名的奴隶学校。"],
	// 无标记 / 已展开代词的变体（允许前面残留的 "$"）
	[/\$?\b(He|She)\b was born a (daughter|\$daughter) of royalty, but (his|her|\$his) family was overthrown when (he|she|\$he) was still young\.?\s*/i,
		"$He出生时是王室千金，但$his家族在$he年幼时就被推翻了。"],
	[/\$?\b(He|She)\b was born a child of royalty, but (his|her|\$his) family was overthrown when (he|she|\$he) was still young\.?\s*/i,
		"$He出生于王室，但$his家族在$he年幼时就被推翻了。"],
	// 可辨识面容
	[/\$His recognizable face marks \$him as a descendant of an overthrown royal family\.?/i,
		"$his可辨识的面容表明$him是一个被推翻的王室家族的后裔。"],
	[/(?:His|Her) recognizable face marks (?:him|her) as a descendant of an overthrown royal family\.?/i,
		"$his可辨识的面容表明$him是一个被推翻的王室家族的后裔。"],
	// 家族纹章
	[/\$His family crest is tattooed on \$his cheek\.?/i, "$his家徽纹在$his的脸颊上。"],
	[/(?:His|Her) family crest is tattooed on (?:his|her) cheek\.?/i, "$his家徽纹在$his的脸颊上。"],
	// 通用词
	[/family crest/i, "家徽"],
	[/tattooed on/i, "纹在"],
	[/left shoulder blade/i, "左肩胛骨"],
	[/right shoulder blade/i, "右肩胛骨"],
	[/old world sorority/i, "旧世界姐妹会"],
	[/old world fraternity/i, "旧世界兄弟会"],
	[/graduate cum laude/i, "以优等成绩毕业"],
	[/world's most renowned slave school/i, "世界最著名的奴隶学校"],
	[/slave school/i, "奴隶学校"],
	[/royal family/i, "王室家族"],
	[/overthrown/i, "被推翻"]
];

globalThis.legacyCn = function(s) {
	if (!s || typeof s !== "string") { return s; }
	if (LEGACY_CN[s]) { return LEGACY_CN[s]; }
	const norm = s.replace(/[ \t\n\r]+/g, " ").trim();
	if (LEGACY_NORM[norm]) { return LEGACY_NORM[norm]; }
	let out = s;
	for (const [re, rep] of LEGACY_RULES) {
		out = out.replace(re, rep);
	}
	return out;
};
