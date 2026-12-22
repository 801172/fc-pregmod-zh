App.Art.GenAI.PromptHelpers = (() => {
	const SANITIZATION_REGEX = /^\s*(an?\s+)?(.*?)(\s*$)/;

	// ===!! These are base categories, must not have overlap clothes !!===
	const NAKEDISH_OUTFITS = new Set([
		"no clothing",
		"chains",
		"身体油",
		"不舒服的肩带",
		"绑缚绳",
		"俱乐部 slut 网状物",
		"女仆裙",
		"哈莱姆纱裙",
		"性感珠宝",
		"字符串比基尼"
	]);
	// Clothing with cameltoe | bulge and midriff, Legs & Arms
	const NO_COVERAGE_WITH_CAMELTOE_OUTFITS = new Set([
		"有吸引力的内衣",
		"适合孕妇的性感内衣",
		"猫咪主题内衣",
		"字符串比基尼",
		"鳞片铠甲比基尼",
		"桑巴服装",
		"蕾丝比基尼",
		"乳头比基尼",
		"运动短裤和运动文胸",
		"内裤和乳贴",
		"连体吊带和丁字裤",
	]);
	// Clothing without cameltoe | bulge but with Midriff, Legs & Arms
	const NO_COVERAGE_NO_CAMELTOE_OUTFITS = new Set([
		"一条短裤和一件T恤",
		"金发女郎服装",
		"部落服装",
		"热带服装",
		"鳞片铠甲比基尼",
		"拉拉队服装",
		"轻浮服装",
	]);
	// Clothing without tops exposing midriff, breasts, nipples, and arms
	const TOPLESS_OUTFITS = new Set([
		"jeans",
		"皮革长裤",
		"cutoffs",
		"boyshorts",
		"简陋围裙",
		"thong",
		"运动短裤",
		"条纹内裤",
		"panties",
	]);
	const BOTTOMLESS_OUTFITS = new Set([
		"纽扣衬衫",
		"sweater",
		"t-shirt",
		"tank-top",
		"bra",
		"运动文胸",
		"吊带背心",
		"oversized t恤",
		"pasties",
		"条纹文胸",
		"babydoll",
	]);

	// ************************************************************************

	// === These are concrete categories, can have overlapping clothes ===
	// === Can only reference base categories, must never reference each other ===
	// Clothing that shows cameltoe/bulge
	const CAMELTOE_VISIBLE_OUTFITS = new Set([
		"限制性乳胶",
		"乳胶连体衣",
		"舒适连体衣",
		"cybersuit",
		"连体泳衣",
		"毛衣和内裤",
		"T恤和内裤",
		"背心和内裤",
		"thong",
		"T恤和丁字裤",
		"纽扣衬衫和内裤",
		"运动短裤",
		"运动短裤和T恤",
		"burkini",
		"monokini",
		"boyshorts",
		"leotard",
		"panties",
		"暴露的女学生装",
		"性感的职业装",
		"弹性长裤和上衣",
		"超级英雄服装",
		...NO_COVERAGE_WITH_CAMELTOE_OUTFITS,
	]);

	const MIDRIFF_EXPOSING_OUTFITS = new Set([
		"西部服装",
		"huipil",
		"弹性长裤和上衣",
		"battledress",
		"cardigan",
		"街头服饰",
		"皮裤和抹胸上衣",
		"皮革裤子和乳贴",
		"运动文胸",
		"条纹文胸",
		"暴露的女学生装",
		...NO_COVERAGE_NO_CAMELTOE_OUTFITS,
		...NO_COVERAGE_WITH_CAMELTOE_OUTFITS,
		...NAKEDISH_OUTFITS,
	]);

	const NIPPLE_EXPOSING_OUTFITS = new Set([
		"限制性乳胶",
		"财产习惯",
		"monokini",
		"适合孕妇的性感内衣",
		"反向兔装",
		...NAKEDISH_OUTFITS,
		...TOPLESS_OUTFITS,
	]);

	const BREAST_EXPOSING_OUTFITS = new Set([
		"适合孕妇的性感内衣",
		"内裤和乳贴",
		"monokini",
		"pasties",
		"皮革裤子和乳贴",
		...NAKEDISH_OUTFITS,
		...TOPLESS_OUTFITS,
	]);

	const CROTCH_EXPOSING_OUTFITS = new Set([
		"玩偶装",
		"pasties",
		"反向兔装",
		"带乳贴的逆向兔女郎装",
		...NAKEDISH_OUTFITS,
		...BOTTOMLESS_OUTFITS,
	]);
	const ARM_EXPOSING_OUTFITS = new Set([
		"apron",
		"toga",
		"性感旗袍",
		"长款旗袍",
		"孕妇装",
		"弹性长裤和上衣",
		"恶魔女仆装",
		"舞会礼服",
		"吊带裙",
		"晚礼服",
		"迷你裙",
		"overalls",
		"兔女郎装",
		"反向兔装",
		"带乳贴的逆向兔女郎装",
		"性感女仆装",
		"性感护士装",
		"得体护士装",
		"连体泳衣",
		"battledress",
		"妓女装",
		"monokini",
		"leotard",
		"超级英雄服装",
		"国家服装",
		"皮革服装",
		"sundress",
		"鸡尾酒礼服",
		"魔法少女服装",
		"babydoll",
		"娇小女仆服装",
		"皮裤和抹胸上衣",
		"西部服装",
		"背心和内裤",
		"tank-top",
		"bra",
		"皮革裤子和乳贴",
		"t-shirt",
		"T恤和丁字裤",
		"T恤和牛仔裤",
		"T恤和内裤",
		"运动文胸",
		"一条短裤和一件T恤",
		"运动短裤和T恤",
		"burkini",
		"条纹文胸",
		"leotard",
		"一双套鞋和一件背心",
		...NO_COVERAGE_NO_CAMELTOE_OUTFITS,
		...NAKEDISH_OUTFITS,
		...NO_COVERAGE_WITH_CAMELTOE_OUTFITS,
		...TOPLESS_OUTFITS,
	]);

	const LEG_EXPOSING_OUTFITS = new Set([
		"apron",
		"toga",
		"huipil",
		"性感旗袍",
		"长款旗袍",
		"孕妇装",
		"恶魔女仆装",
		"堕落修女服装",
		"财产习惯",
		"条纹内裤",
		"性感的职业装",
		"得体的职业装",
		"晚礼服",
		"迷你裙",
		"兔女郎装",
		"反向兔装",
		"带乳贴的逆向兔女郎装",
		"性感女仆装",
		"性感护士装",
		"连体泳衣",
		"圣诞礼服",
		"女学生服装",
		"暴露的女学生装",
		"monokini",
		"leotard",
		"超级英雄服装",
		"sundress",
		"鸡尾酒礼服",
		"babydoll",
		"娇小女仆服装",
		"军装",
		"红军军装",
		"纽扣衬衫和内裤",
		"cutoffs",
		"毛衣和短裤",
		"毛衣和内裤",
		"T恤和内裤",
		"背心和内裤",
		"boyshorts",
		"简陋围裙",
		"thong",
		"T恤和丁字裤",
		"oversized t恤和男孩短裤",
		"运动短裤",
		"一条短裤和一件T恤",
		"运动短裤和T恤",
		"leotard",
		"panties",
		"一双套鞋和一件背心",
		"哥特洛丽塔连衣裙",
		"忏悔修女的修道袍",
		"lederhosen",
		"魔法少女服装",
		...NO_COVERAGE_NO_CAMELTOE_OUTFITS,
		...NAKEDISH_OUTFITS,
		...NO_COVERAGE_WITH_CAMELTOE_OUTFITS,
		...BOTTOMLESS_OUTFITS,
	]);

	// Tight tops with visible protrusion of nipples, opaque, nipples are not visible
	const TIGHT_TOPS = new Set([
		"性感旗袍",
		"一双套鞋和一件背心",
		"有吸引力的内衣",
		"适合孕妇的性感内衣",
		"猫咪主题内衣",
		"弹性长裤和上衣",
		"乳头比基尼",
		"拉拉队服装",
		"一条短裤和一件T恤",
		"舒适连体衣",
		"cybersuit",
		"性感护士装",
		"可爱的马驹装",
		"性感的马驹装",
		"sweater",
		"t-shirt",
		"tank-top",
		"吊带背心",
		"运动文胸",
		"pasties",
		"连体吊带和丁字裤",
		"毛衣和内裤",
		"背心和内裤",
		"T恤和丁字裤",
		"运动短裤和T恤",
		"运动短裤和运动文胸",
		"T恤和内裤",
		"内裤和乳贴",
		"毛衣和短裤",
		"皮裤和抹胸上衣",
		"T恤和牛仔裤",
		"皮革裤子和乳贴",
		"女学生服装",
		"超级英雄服装",
		"cardigan",
		"街头服饰",
		"国家服装",
		"sundress",
		"桑巴服装",
		"部落服装",
		"巴洛克风格的连衣裙",
		"babydoll",
		"蕾丝比基尼",
		"鸡尾酒礼服",
		"热带服装",
	]);

	const sanitizeDescriptor = (descriptor) => (
		/**
		 * Get's rid of leading "a" and any trailing or leading whitespace" and
		 * converts to lower-case.
		 **/
		descriptor.match(SANITIZATION_REGEX)[2].toLowerCase()
	);

	const validateAgainst = (description, targets) => targets.has(sanitizeDescriptor(description));

	const XLCheckpoint = () => V.aiBaseModel === 1;

	const ponyCheckpoint = () => V.aiBaseModel === 2;

	const illustriousCheckpoint = () => V.aiBaseModel === 6;

	const animaCheckpoint = () => V.aiBaseModel === 7;

	const isFeminine = (slave) => {
		if (V.aiGenderHint === 1) { // Hormone balance
			const hormoneTransitionThreshold = 100;
			if (slave.hormoneBalance >= hormoneTransitionThreshold) {
				return true; // transwoman (or hormone-boosted natural woman)
			}
			return slave.genes === "XX" && (slave.hormoneBalance > -hormoneTransitionThreshold); // natural woman, and NOT transman
		} else if (V.aiGenderHint === 2) { // Perceived gender
			return perceivedGender(slave) > 1;
		} else if (V.aiGenderHint === 3) { // Pronouns
			return slave.pronoun === App.Data.Pronouns.Kind.female;
		} else if (V.aiGenderHint === 4) { // Genes
			return slave.genes === "XX";
		} else {
			return false;
		}
	};

	const isMasculine = (slave) => {
		if (V.aiGenderHint === 1) { // Hormone balance
			return !isFeminine(slave);
		} else if (V.aiGenderHint === 2) { // Perceived gender
			return perceivedGender(slave) < -1;
		} else if (V.aiGenderHint === 3) { // Pronouns
			return slave.pronoun === App.Data.Pronouns.Kind.male;
		} else if (V.aiGenderHint === 4) { // Genes
			return slave.genes === "XY";
		} else {
			return false;
		}
	};

	/**
	 * @param {FC.HumanState} slave
	 * @returns {boolean} whether the slave has a tail or modular tail.
	 */
	const hasTail = (slave) => {
		if (slave.tail !== "none" || slave.tailShape !== "none") {
			return true;
		}
		return false;
	};

	/**
	 * Returns a string that allows the selected AI User Interface to use the LoRA model.
	 * Returns an empty string if {@link App.Art.GenAI.sdClient.hasLora}(loraKey) returns false.
	 * @param {string} loraKey The LoRA key as defined in {@link App.Art.GenAI.UI.Options.recommendedLoRAs}.
	 * @param {number} [strength=0.5] What strength the LoRA should have [default=0.5].
	 * @param {string} [postString=""] If provided this is added to the end of the string [default=""].
	 * @param {string} [preString=""] If provided this is added to the beginning of the string [default=""].
	 * @returns {string} The constructed string.
	 */
	const loraBuilder = (loraKey, strength = 0.5, postString = "", preString = "") => {
		if (!App.Art.GenAI.sdClient.hasLora(loraKey)) {
			return "";
		}
		strength = strength ?? 0.5;
		if (typeof strength !== "number" || Number.isNaN(strength)) {
			throw new Error(`loraBuilder: strength 必须是一个非 NaN 的数字！ got '${strength}'`);
		}
		postString = postString ?? "";
		preString = preString ?? "";
		// we want to be able to continue even if the lora isn't in recommendedLoRAs (because someone forgot to add it)
		// we don't put an error message on the console for this because App.Art.GenAI.sdClient.hasLora() above already does that for us
		let loraName = App.Art.GenAI.UI.Options.recommendedLoRAs.get(loraKey)?.name ?? loraKey;
		return `${preString}<lora:${loraName}:${strength}>${postString}`;
	};

	return {
		sanitizeDescriptor,
		exposesMidriff: (description) => validateAgainst(
			description, MIDRIFF_EXPOSING_OUTFITS
		),
		exposesNipples: (description) => validateAgainst(
			description, NIPPLE_EXPOSING_OUTFITS
		),
		exposesBreasts: (description) => validateAgainst(
			description, BREAST_EXPOSING_OUTFITS
		),
		exposesCrotch: (description) => validateAgainst(
			description, CROTCH_EXPOSING_OUTFITS
		),
		exposesUnderwear: (description) => validateAgainst(
			description, CAMELTOE_VISIBLE_OUTFITS
		),
		exposesArms: (description) => validateAgainst(
			description, ARM_EXPOSING_OUTFITS
		),
		exposesLegs: (description) => validateAgainst(
			description, LEG_EXPOSING_OUTFITS
		),
		tightTops: (description) => validateAgainst(
			description, TIGHT_TOPS
		),
		activelyExposesCrotch: (assignment) => {
			return assignment === Job.FUCKTOY ||
				assignment === Job.BROTHEL ||
				assignment === Job.CONCUBINE ||
				assignment === Job.MASTERSUITE ||
				assignment === Job.WHORE;
		},
		isXL: XLCheckpoint,
		isPony: ponyCheckpoint,
		isXLOrPony: () => {
			return (XLCheckpoint() || ponyCheckpoint());
		},
		isIll: illustriousCheckpoint,
		isXLOrIll: () => {
			return (XLCheckpoint() || illustriousCheckpoint());
		},
		isPonyOrIll: () => {
			return (ponyCheckpoint() || illustriousCheckpoint());
		},
		isAnima: animaCheckpoint,
		isIllOrAnima: () => {
			return (illustriousCheckpoint() || animaCheckpoint());
		},
		/** @returns {boolean} true if the Checkpoint is an XL checkpoint or based off of XL (Pony, Illustrious, Anima, etc) */
		isXLBased: () => {
			return XLCheckpoint() || ponyCheckpoint() || illustriousCheckpoint() || animaCheckpoint();
		},
		isFeminine,
		isMasculine,
		hasTail,
		lora: loraBuilder,
		/**
		 * @param {InternalLoraName} loraKey The name of the lora to check for as defined in {@link App.Art.GenAI.UI.Options.recommendedLoRAs}
		 * @returns {boolean} returns true if the lora name is a valid lora for the given base model and it is available for use
		 */
		hasLora: (loraKey) => {
			return App.Art.GenAI.sdClient.hasLora(loraKey);
		},
	};
})();
