App.SlaveAssignment.SmartPiercing = {};

/* -- Normal settings -- */

App.SlaveAssignment.SmartPiercing.BASE = class {
	/** Base class for smart piercing settings; encapsulates shared logic and interface
	 * @param {FC.SlaveState} slave */
	constructor(slave) {
		this.slave = slave;
	}

	/** Activate effect for this setting at a given magnitude.
	 * @param {number} magnitude 1: vibe/piercing, 2: smart vibe, or vibe+piercing, 3: smart vibe+piercing
	 */
	effect(magnitude) {
		throw Error("abstract");
	}

	/** Return text for slave effect for this setting.
	 * @param {boolean} plural was more than one device used.
	 * @returns {string} predicate phrase for a sentence describing the results. note that the subject is provided.
	 */
	text(plural) {
		return `<span class="error">抽象</span>`;
	}

	/** Condition under which the trigger evaluates
	 * @returns {boolean} whether to evaluate the trigger
	 */
	valid() {
		return true;
	}

	/** Activate effect and return text for a slave. Typically should be inherited without changes.
	 * @param {number} magnitude 1: vibe/piercing, 2: smart vibe, or vibe+piercing, 3: smart vibe+piercing
	 * @param {boolean} plural was more than one device used.
	 * @returns {string} predicate phrase for a sentence describing the results. note that the subject is provided.
	 */
	trigger(magnitude, plural) {
		if (this.valid()) {
			const ret = this.text(plural);
			this.effect(magnitude);
			return ret;
		}
		return '';
	}
};

App.SlaveAssignment.SmartPiercing.none = class extends App.SlaveAssignment.SmartPiercing.BASE {
	effect(magnitude) {
		this.slave.devotion -= 1 + magnitude; // 2, 3, or 4
		this.slave.energy -= 10 + 3 * magnitude; // 10, 13, or 16
	}

	text(plural) {
		const {his, him} = getPronouns(this.slave);
		return `使${plural ? "disrupt" : "disrupts"}性兴奋，<span class="libido dec">降低${his}性欲</span>并<span class="devotion dec">激怒${him}。</span>`;
	}
};

App.SlaveAssignment.SmartPiercing.all = class extends App.SlaveAssignment.SmartPiercing.BASE {
	effect(magnitude) {
		this.slave.energy += 1 + 2 * magnitude; // 3, 5, or 7
	}

	valid() {
		return this.slave.energy <= 95;
	}

	text(plural) {
		const {his} = getPronouns(this.slave);
		return `${plural ? "encourage" : "encourages"}各种各样的性行为，<span class="libido inc">提高${his}的性欲。</span>`;
	}
};

App.SlaveAssignment.SmartPiercing.GENDERBASE = class extends App.SlaveAssignment.SmartPiercing.BASE {
	/** Base class for gender settings; encapsulates shared logic for attraction modification
	 * @param {FC.SlaveState} slave
	 * @param {string} property slave property to adjust
	 * @param {boolean} positive whether the impact of the attraction change is positive or negative
	 */
	constructor(slave, property, positive) {
		super(slave);
		this.property = property;
		this.positive = positive;
	}

	effect(magnitude) {
		const bonus = 2 * V.assistant.power;
		if (this.positive) {
			this.slave[this.property] += (2 + 2 * magnitude + bonus); // 4, 6, or 8, plus assistant bonus
		} else {
			this.slave[this.property] -= (2 + 2 * magnitude + bonus); // same as above
		}
		this.slave[this.property] = Math.clamp(this.slave[this.property], 0, 100);
	}

	valid() {
		if (this.positive) {
			return this.slave[this.property] < 100;
		} else {
			return this.slave[this.property] > 0;
		}
	}

	trigger(magnitude, plural) {
		if (this.valid()) {
			let ret = this.text(plural);
			this.effect(magnitude);
			// special side effect for gender settings only
			const {his} = getPronouns(this.slave);
			if (this.positive) {
				if (this.slave.energy < 80) {
					ret += ` 这会产生次要效果，略微 <span class="libido inc">增强 ${his} 的性欲。</span>`;
					this.slave.energy += (magnitude === 1 ? 1 : 2);
				}
			} else {
				if (this.slave.energy > 0) {
					ret += ` 这会产生次要效果，略微 <span class="libido dec">降低 ${his} 的性欲。</span>`;
					this.slave.energy -= (magnitude === 1 ? 1 : 2);
				}
			}
			return ret;
		}
		return '';
	}
};

App.SlaveAssignment.SmartPiercing.women = class extends App.SlaveAssignment.SmartPiercing.GENDERBASE {
	constructor(slave) {
		super(slave, "attrXX", true);
	}

	text(plural) {
		const {his, him, he} = getPronouns(this.slave);
		return `成功<span class="improvement">${plural ? "increase" : "increases"} ${his}对女孩的吸引力</span>：当${he}在她们身边时取悦${him}。`;
	}
};

App.SlaveAssignment.SmartPiercing["anti-women"] = class extends App.SlaveAssignment.SmartPiercing.GENDERBASE {
	constructor(slave) {
		super(slave, "attrXX", false);
	}

	text(plural) {
		const {his, he} = getPronouns(this.slave);
		return `成功<span class="improvement">${plural ? "suppress" : "suppresses"} ${his}对女孩的吸引力</span>：当${he}在她们身边时，让${his}的私处非常不适。`;
	}
};

App.SlaveAssignment.SmartPiercing.men = class extends App.SlaveAssignment.SmartPiercing.GENDERBASE {
	constructor(slave) {
		super(slave, "attrXY", true);
	}

	text(plural) {
		const {his, him, he} = getPronouns(this.slave);
		return `成功<span class="improvement">${plural ? "increase" : "increases"} ${his}对男人的吸引力</span>：当${he}靠近阴茎时取悦${him}。`;
	}
};

App.SlaveAssignment.SmartPiercing["anti-men"] = class extends App.SlaveAssignment.SmartPiercing.GENDERBASE {
	constructor(slave) {
		super(slave, "attrXY", false);
	}

	text(plural) {
		const {his, he} = getPronouns(this.slave);
		return `成功地<span class="improvement">${plural ? "suppress" : "suppresses"} ${his}对男人的吸引力</span>，方法是让${his}的私处在${he}在附近时非常不舒服。`;
	}
};


/* -- Fetish settings -- */

App.SlaveAssignment.SmartPiercing.FETISHBASE = class extends App.SlaveAssignment.SmartPiercing.BASE {
	/** Base class for fetish settings; encapsulates shared logic for fetishes
	 * @param {FC.SlaveState} slave
	 * @param {FC.Fetish} fetishName name of fetish controlled by this class
	 */
	constructor(slave, fetishName) {
		super(slave);
		this.fetish = fetishName;
	}

	/** Return text for slave effect for this fetish setting.
	 * @param {boolean} plural was more than one device used.
	 * @param {string} which text type to return - "decrease" (of opposing fetish), "change" (to this fetish), or "increase" (of this fetish)
	 * @returns {string} predicate phrase for a sentence describing the results. note that the subject is provided.
	 */
	fetishText(plural, which) {
		return `<span class="error">抽象</span>`;
	}

	// no point in separating effect for fetishes
	trigger(magnitude, plural) {
		if (this.slave.fetish !== this.fetish) {
			if (this.slave.fetishStrength >= 10) {
				this.slave.fetishStrength -= 15 + 5 * magnitude; // 20, 25, or 30
				return this.fetishText(plural, "decrease");
			} else if (fetishChangeChance(this.slave) > (jsRandom(0, 100) - 20 * V.assistant.power)) {
				this.slave.fetish = this.fetish;
				this.slave.fetishKnown = 1;
				this.slave.fetishStrength = 5 + 5 * magnitude;
				return this.fetishText(plural, "change");
			}
		} else if (this.slave.fetishStrength <= 95) {
			this.slave.fetishStrength += 2 + 2 * magnitude; // 4, 6, or 8
			return this.fetishText(plural, "increase");
		}
		return '';
	}
};

App.SlaveAssignment.SmartPiercing.vanilla = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.NONE);
	}

	trigger(magnitude, plural) {
		// Vanilla does NOT increase the strength of the "none" fetish, but otherwise behaves like any other fetish setting
		if (this.slave.fetish !== Fetish.NONE) {
			return super.trigger(magnitude, plural);
		}
		return '';
	}

	fetishText(plural, which) {
		const {him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"}以<span class="fetish loss">压制${his}当前的恋物癖，</span>鼓励${him}只在正常性交时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"}在直接的口交中经历了许多次高潮，而<span class="fetish loss">${his}的性欲恢复了正常。</span>`;
		}
		throw Error("Unexpected fetish effect");
	}
};

App.SlaveAssignment.SmartPiercing.oral = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.CUMSLUT);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"}以<span class="fetish loss">压制${his}当前的恋物癖，</span>鼓励${him}在${he}用${his}的嘴时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"}多次高潮，${he}进行口交时，并且<span class="fetish gain">${he}对精液产生了恋物癖。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}口交癖好。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.anal = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.BUTTSLUT);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"} 去 <span class="fetish loss"> 抑制 ${his} 当前的癖好，</span>鼓励 ${him} 在 ${his} 的后穴被操时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"} 当 ${his} 的屁股受到刺激时多次高潮，并且 <span class="fetish gain">${he} 逐渐形成做肛交受方的癖好。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"}的${his}肛门癖。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.boobs = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.BOOBS);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"} 去 <span class="fetish loss"> 抑制 ${his} 当前的癖好，</span>鼓励 ${him} 在 ${his} 的乳房被触碰时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"} 当 ${his} 的乳头受到刺激时多次高潮，并且 <span class="fetish gain">${he} 对 ${his} 的乳房产生癖好。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"}的${his}胸部癖。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.submissive = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.SUBMISSIVE);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"}去<span class="fetish loss">压制${his}当前的性癖，</span>鼓励${him}在${he}被按住并使用的时候达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"}在${he}被束缚时多次高潮，并且<span class="fetish gain">${he}形成对顺从的性癖。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}顺从倾向。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.humiliation = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.HUMILIATION);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"}去<span class="fetish loss">压制${his}当前的性癖，</span>鼓励${him}在${he}有观众在场时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"}在${he}被羞辱时多次高潮，并且<span class="fetish gain">${he}形成对羞辱的性癖。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}羞辱癖好。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.pregnancy = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.PREGNANCY);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"} 到 <span class="fetish loss">抑制 ${his} 当前癖好，</span> 鼓励 ${him} 在 ${he} 觉得 ${he} 正在被配种时达到高潮。`;
		} else if (which === "change") {
			let activities = ''; // FIXME: no text for null PCs. Is that a thing?
			if (V.PC.dick !== 0) {
				activities = "unprotected sex";
				if (V.PC.vagina !== -1) {
					activities += " and ";
				}
			}
			if (V.PC.vagina !== -1) {
				activities += "喜爱接触女性身体";
			}
			return `${plural ? "encourage" : "encourages"} 在 ${activities} 期间多次高潮，<span class="fetish gain">${he} 开始幻想怀孕。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}怀孕癖好。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.dom = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.DOM);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"} 到 <span class="fetish loss">抑制 ${his} 当前癖好，</span> 鼓励 ${him} 在另一名奴隶服侍 ${him} 时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"} 在 ${he} 担任主动、支配性的性角色时多次高潮，<span class="fetish gain">${he} 开始享受支配感。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}支配欲。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.masochist = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.MASOCHIST);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"}，<span class="fetish loss">压制${his}当前的性癖，</span>鼓励${him}在${he}受到伤害时达到高潮。`;
		} else if (which === "change") {
			return `在${he}遭到殴打时，${plural ? "encourage" : "encourages"}多次高潮，并且<span class="fetish gain">${he}开始享受疼痛。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}受虐倾向。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.sadist = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.SADIST);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"}，<span class="fetish loss">压制${his}当前的性癖，</span>鼓励${him}在${he}目睹甚至参与另一名奴隶的痛苦时达到高潮。`;
		} else if (which === "change") {
			return `在${he}参与虐待其他奴隶时，${plural ? "encourage" : "encourages"}多次高潮，并且<span class="fetish gain">${he}开始形成施虐倾向。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his}施虐倾向。</span>`;
		}
	}
};

App.SlaveAssignment.SmartPiercing.bestiality = class extends App.SlaveAssignment.SmartPiercing.FETISHBASE {
	constructor(slave) {
		super(slave, Fetish.BESTIALITY);
	}

	fetishText(plural, which) {
		const {he, him, his} = getPronouns(this.slave);
		if (which === "decrease") {
			return `${plural ? "act" : "acts"} 到 <span class="fetish loss">压制 ${his} 当前的癖好，</span> 鼓励 ${him} 在 ${he} 目睹或参与任何兽交行为时达到高潮。`;
		} else if (which === "change") {
			return `${plural ? "encourage" : "encourages"} 多次高潮，同时 ${he} 正与动物乱搞，并且 <span class="fetish gain">${he} 开始对兽交产生兴趣。</span>`;
		} else if (which === "increase") {
			return `<span class="fetish gain">${plural ? "advance" : "advances"} ${his} 对兽交的兴趣。</span>`;
		}
	}
};


/* -- Dispatch -- */

/** Apply and return description of smart piercing effects
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.saSmartPiercingEffects = function(slave) {
	const {he, his, His, him} = getPronouns(slave);
	const hasBV = slave.vaginalAccessory === "bullet vibrator" || slave.dickAccessory === "bullet vibrator";
	const hasSmartBV = dildoVibeLevel(slave) > 1 || slave.dickAccessory === "smart bullet vibrator";
	const hasDildoVibe = slave.vaginalAttachment === "vibrator";
	const hasSmartDildoVibe = slave.vaginalAttachment === "smart vibrator";
	const hasSP = slave.piercing.genitals.smart && (slave.dick > 0 || slave.vagina >= 0);
	const piercing = hasSP ? `聪明的${(slave.dick === 0) ? "clit" : "frenulum"}穿刺` : ``;
	const hasSmartVibe = hasSmartDildoVibe || hasSmartBV;
	const hasDumbVibe = hasDildoVibe || hasBV;
	const vibrator = `${hasSmartVibe ? "smart " : ""}${(hasBV || hasSmartBV) ? "bullet vibrator" : (hasDildoVibe || hasSmartDildoVibe) ? "vibrating dildo" : ""}`;

	// should we bail early because the slave can't be affected?
	if (hasSP) {
		if (slave.fuckdoll > 0) {
			return `${His} ${piercing} is slaved to ${his} stimulation systems.`;
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			return `The effects of ${his} ${piercing} cannot reach ${his} shattered mind.`;
		}
	} else if (hasSmartVibe || hasDumbVibe) {
		if (hasSmartVibe && slave.fuckdoll > 0) { // note: ordinary vibes DO affect fuckdolls
			return `${His} ${vibrator} is slaved to ${his} stimulation systems.`;
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			return `The effects of the ${vibrator} ${he} is wearing cannot reach ${his} shattered mind.`;
		}
	}

	let r = [];

	// smart toys act only when turned on
	if ((hasSP || hasSmartVibe) && slave.clitSetting !== SmartPiercingSetting.OFF) {
		r.push(doSmartToys());
	}

	// dumb toys act regardless of what the smart toys are doing
	if (hasDumbVibe) {
		r.push(doDumbToys());
	}

	return r.join(' ');

	function doSmartToys() {
		// figure out how the slave is affected by smart toys
		let magnitude = 0;
		let plural = false;
		let subjectPhrase = '';
		if (hasSP && hasSmartVibe) {
			magnitude = 3;
			plural = true;
			subjectPhrase = `${His} ${piercing} and the ${vibrator} ${he} is wearing`;
		} else if (hasSmartVibe) {
			magnitude = 2;
			subjectPhrase = `这 ${vibrator} ${he} is wearing`;
		} else if (hasSP) {
			magnitude = 1;
			subjectPhrase = `${His} ${piercing}`;
		}

		if (magnitude) {
			const ctor = App.SlaveAssignment.SmartPiercing[slave.clitSetting];
			if (typeof ctor !== "function") { // uninstantiated classes are really just functions. JS is weird.
				throw new Error(`Unrecognized smart clit/vibe setting ${slave.clitSetting}`);
			}
			/** @type {App.SlaveAssignment.SmartPiercing.BASE} */
			const setting = new ctor(slave);
			const predicatePhrase = setting.trigger(magnitude, plural);
			if (predicatePhrase !== "") { // no predicate means no sentence
				return subjectPhrase + " " + predicatePhrase;
			}
		}

		return ``;
	}

	function doDumbToys() {
		// all dumb vibrators do exactly the same thing: dampen any existing fetish, and push libido into the average (40-60) range
		const intro = `${His} ${vibrator} intermittently stimulates ${him} no matter what ${he}'s doing, which `;
		const effects = [];
		if (slave.fetish !== Fetish.NONE) {
			if (slave.fetishKnown === 1) {
				effects.push(`<span class="fetish loss">weakens</span> ${his} fetish`);
			}
			slave.fetishStrength -= Math.min(15, slave.fetishStrength);
		}
		if (slave.energy <= 40) {
			effects.push(`<span class="libido inc">increases</span> ${his} below-average sex drive`);
			slave.energy += 3;
		} else if (slave.energy >= 60) {
			effects.push(`<span class="libido dec">reduces</span> ${his} overcharged libido`);
			slave.energy -= 3;
		}
		return effects.length > 0 ? intro + toSentence(effects) + "." : "";
	}
};
