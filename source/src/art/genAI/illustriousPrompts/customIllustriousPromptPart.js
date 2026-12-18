App.Art.GenAI.Ill.CustomPromptPart = class CustomPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let parts = [];
		const slave = asSlave(this.slave);
		if (slave && slave.useRulesAssistant === 1 && slave.custom.aiPrompts?.positiveRA) {
			parts.push(slave.custom.aiPrompts.positiveRA);
		}

		if (this.slave.custom.aiPrompts?.positive) {
			parts.push(this.slave.custom.aiPrompts.positive);
		}

		return parts;
	}

	/**
	 * @override
	 */
	negative() {
		let parts = [];
		const slave = asSlave(this.slave);
		if (slave && slave.useRulesAssistant === 1 && slave.custom.aiPrompts?.negativeRA) {
			parts.push(slave.custom.aiPrompts.negativeRA);
		}

		if (this.slave.custom.aiPrompts?.negative) {
			parts.push(this.slave.custom.aiPrompts.negative);
		}
		return parts;
	}

	/**
	 * @override
	 */
	face() {
		let parts = [];
		const slave = asSlave(this.slave);
		if (slave && slave.useRulesAssistant === 1 && slave.custom.aiPrompts?.facePromptRA) {
			parts.push(slave.custom.aiPrompts.facePromptRA);
		}

		if (this.slave.custom.aiPrompts?.facePrompt) {
			parts.push(this.slave.custom.aiPrompts.facePrompt);
		}
		return parts;
	}
};
