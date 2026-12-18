/**
 * Natural-language descriptive prompt for the Anima base model when the user
 * has selected the Photorealistic style. Replaces the booru-tag chain with a
 * single flowing sentence-based description sourced from the same slave
 * properties shown on the Slave Interact "Description" page (age, eye color,
 * face, build, breast size, butt, clothing fit, bulge, etc.).
 *
 * Consumed by buildPrompt.js when V.aiBaseModel === 7 and V.aiStyle === 1.
 */
App.Art.GenAI.Anima.NaturalLanguageDescriptionPromptPart = class NaturalLanguageDescriptionPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 * @returns {string[]}
	 */
	positive() {
		const sentences = [];
		const opening = this._opening();
		if (opening) {
			sentences.push(opening);
		}

		const facial = this._facialSentence();
		if (facial) {
			sentences.push(facial);
		}

		const build = this._buildSentence();
		if (build) {
			sentences.push(build);
		}

		const chest = this._chestSentence();
		if (chest) {
			sentences.push(chest);
		}

		const rear = this._buttSentence();
		if (rear) {
			sentences.push(rear);
		}

		const clothing = this._clothingSentence();
		if (clothing) {
			sentences.push(clothing);
		}

		const crotch = this._crotchSentence();
		if (crotch) {
			sentences.push(crotch);
		}

		return sentences.length ? [sentences.join(" ")] : [];
	}

	/**
	 * @override
	 * @returns {string[]}
	 */
	negative() {
		return [];
	}

	/**
	 * @override
	 * @returns {string[]}
	 */
	face() {
		const facial = this._facialSentence();
		const opening = this._opening();
		const sentences = [];
		if (opening) {
			sentences.push(opening);
		}
		if (facial) {
			sentences.push(facial);
		}
		return sentences.length ? [sentences.join(" ")] : [];
	}

	/**
	 * @override
	 * @returns {string[]}
	 */
	detailer() {
		return [];
	}

	/* ---------- pronouns / openers ---------- */

	_subjectPronoun() {
		return this.isFeminine ? "她" : this.isMasculine ? "He" : "他们";
	}

	_personNoun() {
		const age = this.slave.visualAge;
		if (this.isFeminine) {
			if (age < 13) {
				return "girl";
			}
			if (age < 18) {
				return "teenage girl";
			}
			if (age < 30) {
				return "young woman";
			}
			if (age < 60) {
				return "woman";
			}
			return "older woman";
		}
		if (this.isMasculine) {
			if (age < 13) {
				return "boy";
			}
			if (age < 18) {
				return "teenage boy";
			}
			if (age < 30) {
				return "young man";
			}
			if (age < 60) {
				return "man";
			}
			return "older man";
		}
		if (age < 18) {
			return "young person";
		}
		return "person";
	}

	_opening() {
		const age = this.slave.visualAge;
		const noun = this._personNoun();
		const skin = this._skinTone();
		const race = this._raceDescriptor();
		const hair = this._hairDescriptor();

		// adjective-style descriptors (skin tone, racial heritage) sit before the noun;
		// hair reads as a postpositional phrase so the sentence stays grammatical.
		const adjectives = [];
		if (skin) {
			adjectives.push(skin);
		}
		if (race && !race.startsWith("of ")) {
			adjectives.push(race);
		}
		const adjectiveText = adjectives.length ? `${adjectives.join(", ")} ` : "";

		const tail = [];
		if (race && race.startsWith("of ")) {
			tail.push(race);
		}
		if (hair) {
			tail.push(hair);
		}
		const tailText = tail.length ? ` ${tail.join(", ")}` : "";

		return `Photorealistic full-body portrait of a ${age}-year-old ${adjectiveText}${noun}${tailText}.`;
	}

	_skinTone() {
		const skin = (this.slave.skin || "").toLowerCase();
		if (!skin) {
			return "";
		}
		if (this.slave.geneticQuirks && this.slave.geneticQuirks.albinism === 2) {
			return "albino";
		}
		const skinMap = {
			"pure white": "porcelain-skinned",
			"ivory": "porcelain-skinned",
			"white": "fair-skinned",
			"extremely fair": "very fair-skinned",
			"very fair": "very fair-skinned",
			"fair": "fair-skinned",
			"extremely pale": "extremely pale-skinned",
			"very pale": "very pale-skinned",
			"pale": "pale-skinned",
			"light beige": "light-skinned",
			"light": "light-skinned",
			"beige": "light-skinned",
			"sun tanned": "tanned",
			"spray tanned": "tanned",
			"tan": "tanned",
			"light olive": "olive-skinned",
			"olive": "olive-skinned",
			"dark olive": "olive-skinned",
			"bronze": "bronze-skinned",
			"dark beige": "tan-skinned",
			"light brown": "light brown-skinned",
			"brown": "brown-skinned",
			"dark": "dark-skinned",
			"dark brown": "dark brown-skinned",
			"black": "dark-skinned",
			"ebony": "ebony-skinned",
			"pure black": "ebony-skinned",
		};
		return skinMap[skin] || `${skin}-skinned`;
	}

	_raceDescriptor() {
		switch (this.slave.race) {
			case "white": return "caucasian";
			case "black": return "of african descent";
			case "latina": return "latina";
			case "asian": return "of east asian descent";
			case "middle eastern": return "of middle eastern descent";
			case "amerindian": return "of indigenous american descent";
			case "southern european": return "of southern european descent";
			case "semitic": return "of semitic descent";
			case "malay": return "of malay descent";
			case "indo-aryan": return "of south asian descent";
			case "pacific islander": return "of pacific islander descent";
			case "mixed race": return "of mixed heritage";
			default: return "";
		}
	}

	_hairDescriptor() {
		const slave = this.slave;
		if (slave.hStyle === "bald" || slave.hStyle === "shaved" || slave.hLength === 0) {
			return "with a bald head";
		}
		const lengthRatio = slave.hLength / Math.max(1, slave.height);
		let length;
		if (lengthRatio > 0.75) {
			length = "absurdly long";
		} else if (lengthRatio >= 0.5) {
			length = "very long";
		} else if (lengthRatio >= 0.2) {
			length = "long";
		} else if (slave.hLength >= 15) {
			length = "shoulder-length";
		} else {
			length = "short";
		}
		const color = slave.hColor ? `${slave.hColor} ` : "";
		return `with ${length} ${color}hair`;
	}

	/* ---------- face / eyes ---------- */

	_eyeDescriptor() {
		const slave = this.slave;
		if (!slave.eye || (!slave.eye.left && !slave.eye.right)) {
			return "";
		}
		const left = slave.eye.left;
		const right = slave.eye.right;
		const leftIris = left && left.iris;
		const rightIris = right && right.iris;
		if (leftIris && rightIris) {
			if (leftIris === rightIris) {
				return `${leftIris} eyes`;
			}
			return `heterochromatic eyes (${leftIris} on the left, ${rightIris} on the right)`;
		}
		if (leftIris) {
			return `a ${leftIris} 一只眼睛，另一只眼上戴着独眼眼罩`;
		}
		if (rightIris) {
			return `a ${rightIris} 一只眼睛，另一只眼上戴着独眼眼罩`;
		}
		return "";
	}

	_faceDescriptor() {
		const slave = this.slave;
		const shape = slave.faceShape;
		const beauty = slave.face;
		let beautyTier;
		if (beauty < -40) {
			beautyTier = "an unattractive";
		} else if (beauty < -10) {
			beautyTier = "a plain";
		} else if (beauty <= 10) {
			beautyTier = "an average";
		} else if (beauty <= 40) {
			beautyTier = "an attractive";
		} else if (beauty <= 95) {
			beautyTier = "a beautiful";
		} else {
			beautyTier = "a stunningly beautiful";
		}

		let shapeText;
		switch (shape) {
			case "masculine": shapeText = "masculine"; break;
			case "androgynous": shapeText = "androgynous"; break;
			case "cute": shapeText = "cute"; break;
			case "sensual": shapeText = "sensual"; break;
			case "exotic": shapeText = "exotic"; break;
			case "feline": shapeText = "feline"; break;
			default: shapeText = ""; break;
		}
		return shapeText ? `${beautyTier} ${shapeText} face` : `${beautyTier} face`;
	}

	_facialSentence() {
		const eyes = this._eyeDescriptor();
		const face = this._faceDescriptor();
		const subject = this._subjectPronoun();
		if (face && eyes) {
			return `${subject} has ${face} with ${eyes}.`;
		}
		if (face) {
			return `${subject} has ${face}.`;
		}
		if (eyes) {
			return `${subject} has ${eyes}.`;
		}
		return "";
	}

	/* ---------- weight / muscle ---------- */

	_weightDescriptor() {
		const w = this.slave.weight;
		if (w < -95) { return "extremely thin"; }
		if (w < -30) { return "skinny"; }
		if (w < -10) { return "slim"; }
		if (w < 10) { return "average-weight"; }
		if (w < 30) { return "curvy"; }
		if (w < 60) { return "plump"; }
		if (w < 95) { return "obese"; }
		return "extraordinarily obese";
	}

	_muscleDescriptor() {
		const m = this.slave.muscles;
		if (m > 95) { return "heavily muscled, bodybuilder-grade"; }
		if (m > 50) { return "muscular"; }
		if (m > 30) { return "toned"; }
		if (m > 5) { return "lightly toned"; }
		if (m < -30) { return "noticeably weak"; }
		if (m < -5) { return "soft and untoned"; }
		return "";
	}

	_buildSentence() {
		const subject = this._subjectPronoun();
		const weight = this._weightDescriptor();
		const muscle = this._muscleDescriptor();
		if (weight && muscle) {
			return `${subject} has ${this._articleFor(weight)} ${weight}, ${muscle} build.`;
		}
		if (weight) {
			return `${subject} has ${this._articleFor(weight)} ${weight} build.`;
		}
		if (muscle) {
			return `${subject} has ${this._articleFor(muscle)} ${muscle} build.`;
		}
		return "";
	}

	_articleFor(word) {
		return /^[aeiou]/i.test(word) ? "an" : "a";
	}

	/* ---------- breasts ---------- */

	_breastDescriptor() {
		const boobs = this.slave.boobs;
		if (boobs < 300) { return "a flat chest"; }
		if (boobs < 500) { return "small breasts"; }
		if (boobs < 800) { return "medium breasts"; }
		if (boobs < 1400) { return "large breasts"; }
		if (boobs < 3600) { return "huge breasts"; }
		if (boobs < 8500) { return "gigantic breasts"; }
		if (boobs < 15000) { return "enormous, body-dwarfing breasts"; }
		return "absurdly massive, hall-jamming breasts";
	}

	_breastShapeDescriptor() {
		const shape = (this.slave.boobShape || "").toLowerCase();
		if (this.slave.boobs < 300) {
			return "";
		}
		switch (shape) {
			case "perky": return "perky";
			case "saggy":
			case "downward-facing":
				return "sagging";
			case "torpedo-shaped": return "pointed";
			case "wide-set": return "wide-set";
			case "spherical": return "spherical";
			default: return "";
		}
	}

	_chestSentence() {
		if (this.censored) {
			return "";
		}
		const subject = this._subjectPronoun();
		const size = this._breastDescriptor();
		const shape = this._breastShapeDescriptor();
		if (!size) {
			return "";
		}
		if (shape) {
			return `${subject} has ${shape} ${size}.`;
		}
		return `${subject} has ${size}.`;
	}

	/* ---------- butt ---------- */

	_buttSentence() {
		const subject = this._subjectPronoun();
		const b = this.slave.butt;
		if (b === 0) {
			return `${subject} has a flat rear.`;
		}
		if (b === 1) {
			return `${subject} has a small rear.`;
		}
		if (b === 2) {
			return `${subject} has a plump rear.`;
		}
		if (b <= 4) {
			return `${subject} has a big bubble butt.`;
		}
		if (b <= 6) {
			return `${subject} 拥有一个极其巨大的臀部。`;
		}
		return `${subject} 有着不似人类的硕大臀部。`;
	}

	/* ---------- clothing ---------- */

	_clothingSentence() {
		const subject = this._subjectPronoun();
		const clothes = this.slave.clothes;
		if (!clothes || clothes === "no clothing") {
			return `${subject} is fully nude, with nothing covering ${this._possessivePronoun()} 身体。`;
		}
		const articleAndName = this._clothingArticleAndName(clothes);
		const interaction = this._clothingInteraction(clothes);
		// Append interaction as a separate sentence to dodge subject-verb agreement issues
		// ("leather pants, which hug" vs "a string bikini, which hugs"): a fresh subject
		// ("The outfit") is invariant across singular and plural clothing names.
		if (interaction) {
			return `${subject} is wearing ${articleAndName}. The outfit ${interaction}.`;
		}
		return `${subject} is wearing ${articleAndName}.`;
	}

	_possessivePronoun() {
		return this.isFeminine ? "her" : this.isMasculine ? "his" : "their";
	}

	_clothingArticleAndName(clothes) {
		// Most FC clothing strings already encode their article ("a string bikini"),
		// while plural/uncountable garments are stored bare ("leather pants", "jeans",
		// "chains", "harem gauze"). Trust the source and don't insert articles ourselves —
		// "She is wearing leather pants" reads cleanly without one.
		return clothes;
	}

	_clothingInteraction(clothes) {
		const helper = this.helper;
		const fragments = [];
		if (helper.tightTops(clothes)) {
			fragments.push("hugs the chest tightly with the nipples covered");
		}
		if (helper.exposesNipples(clothes)) {
			fragments.push("leaves the nipples exposed");
		} else if (helper.exposesBreasts(clothes)) {
			fragments.push("bares the breasts");
		}
		if (helper.exposesMidriff(clothes)) {
			fragments.push("bares the midriff");
		}
		if (helper.exposesCrotch(clothes)) {
			fragments.push("leaves the crotch uncovered");
		} else if (helper.exposesUnderwear(clothes)) {
			fragments.push("hugs the crotch tightly enough to show the outline beneath");
		}
		if (helper.exposesLegs(clothes) && hasAnyLegs(this.slave)) {
			fragments.push("leaves the legs bare");
		}
		if (helper.exposesArms(clothes) && hasAnyArms(this.slave)) {
			fragments.push("leaves the arms and shoulders bare");
		}
		if (!fragments.length) {
			return "";
		}
		if (fragments.length === 1) {
			return fragments[0];
		}
		const last = fragments.pop();
		return `${fragments.join(", ")} and ${last}`;
	}

	/* ---------- crotch / bulge ---------- */

	_crotchSentence() {
		if (this.censored) {
			return "";
		}
		const subject = this._subjectPronoun();
		const possessive = this._possessivePronoun();
		const possessiveCap = `${possessive.charAt(0).toUpperCase()}${possessive.slice(1)}`;
		const slave = this.slave;
		const helper = this.helper;
		const exposesCrotch = helper.exposesCrotch(slave.clothes);
		const exposesUnderwear = helper.exposesUnderwear(slave.clothes);

		if (slave.dick > 0) {
			const sizeDesc = this._dickSizeDescriptor(slave.dick);
			if (exposesCrotch) {
				return `${possessiveCap} ${sizeDesc} is fully visible.`;
			}
			if (exposesUnderwear) {
				return `${subject} shows a clear bulge from ${possessive} ${sizeDesc} pressing against the fabric.`;
			}
			return `${possessiveCap} ${sizeDesc} creates a noticeable bulge in ${possessive} 衣物。`;
		}
		if (slave.vagina >= 0 && exposesCrotch) {
			return `${possessiveCap} pussy is on full display.`;
		}
		return "";
	}

	_dickSizeDescriptor(dick) {
		if (dick <= 2) { return "tiny penis"; }
		if (dick <= 3) { return "small penis"; }
		if (dick <= 5) { return "average-sized penis"; }
		if (dick <= 7) { return "large penis"; }
		if (dick <= 8) { return "huge penis"; }
		if (dick <= 9) { return "gigantic penis"; }
		return "absurdly oversized penis";
	}
};
