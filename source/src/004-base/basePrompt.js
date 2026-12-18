/** base class for prompt parts */
App.Art.GenAI.PromptPart = class PromptPart {
	/**
	 * @param {FC.HumanState} slave
	 * @param {App.Art.GenAI.PromptOptions | undefined} options
	 */
	constructor(slave, options = undefined) {
		this.slave = slave;
		this.censored = this.slave.visualAge < 18 && V.aiAgeFilter;
		this.helper = App.Art.GenAI.PromptHelpers;
		this.isFeminine = App.Art.GenAI.PromptHelpers.isFeminine(slave);
		this.isMasculine = App.Art.GenAI.PromptHelpers.isMasculine(slave);
		this.options = options;
	}

	/**
	 * Define any relevant keywords for the positive prompt
	 * @returns {Array<string>}
	 * @abstract
	 */
	positive() {
		return [];
	}

	/**
	 * Define any relevant keywords for the negative prompt
	 * @returns {Array<string>}
	 * @abstract
	 */
	negative() {
		return [];
	}

	/**
	 * Keywords for a high detail pass -- useful once the first pass has established image structure
	 * @returns {Array<string>}
	 * @abstract
	 */
	detailer() {
		return [];
	}

	/**
	 * Facial features -- separated for adetailer face pass
	 * @returns {Array<string>}
	 * @abstract
	 */
	face() {
		return [];
	}
};

App.Art.GenAI.Prompt = class Prompt {
	/**
	 * @param {App.Art.GenAI.PromptPart[]} parts
	 */
	constructor(parts) {
		this.parts = parts;
	}

	/**
	 * Strip banned tags from a comma-separated prompt string.
	 * Matching is case-insensitive and treats underscores as spaces.
	 * @param {string} joined
	 * @param {string} bannedList
	 * @returns {string}
	 */
	static _applyBanList(joined, bannedList) {
		const banned = (bannedList || "")
			.split(",")
			.map(w => w.trim().toLowerCase().replace(/_/g, " "))
			.filter(w => w.length > 0);
		if (banned.length === 0) {
			return joined;
		}
		return joined.split(",")
			.map(t => t.trim())
			.filter(t => t.length > 0 && !banned.includes(t.toLowerCase().replace(/_/g, " ")))
			.join(", ");
	}

	/**
	 * @returns {string}
	 */
	positive() {
		const joined = this.parts.map(part => part.positive()).flat().join(", ");
		return Prompt._applyBanList(joined, V.aiBannedPromptWords);
	}

	/**
	 * @returns {string}
	 */
	negative() {
		const joined = this.parts.map(part => part.negative()).flat().join(", ");
		return Prompt._applyBanList(joined, V.aiBannedNegativePromptWords);
	}

	/**
	 * @returns {string}
	 */
	detailer() {
		return this.parts.map(part => part.detailer()).flat().join(", ");
	}

	/**
	 * @returns {string}
	 */
	face() {
		return this.parts.map(part => part.face()).flat().join(", ");
	}
};
