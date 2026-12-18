App.Art.GenAI.ExpressionPromptPart = class ExpressionPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		const slave = asSlave(this.slave);
		const customPrompt = slave?.custom?.aiPrompts?.expressionPositive;
		if (customPrompt) {
			return [customPrompt];
		}

		if (slave?.fuckdoll !== 0) {
			if (slave?.fuckdoll < 50) {
				return [`open mouth, clenched fists`]; // NG proxy for terrified for early adaptation
			} else {
				return [];
			}
		} else if (this.helper.hasLora("Empty Eyes - Drooling v5 - 32dim") && this.slave.fetish === Fetish.MINDBROKEN) {
			return [this.helper.lora("Empty Eyes - Drooling v5 - 32dim", 1, " empty eyes, drooling")];
		} else {
			let devotionPart;
			if (this.slave.devotion < -50) {
				devotionPart = `angry expression, hateful`;
			} else if (this.slave.devotion < -20) {
				devotionPart = `angry`;
			} else if (this.slave.devotion < 51) {
				devotionPart = null;
			} else if (this.slave.devotion < 95) {
				devotionPart = `smile, romantic`;
			} else {
				devotionPart = `smile, grin, passionate eyes, romantic`;
			}

			let trustPart;
			if (slave) {
				if (slave.trust < -90) {
					trustPart = `(scared expression:1.2), looking down, crying, tears`;
				}
				if (slave.trust < -50) {
					trustPart = `(scared expression:1.1), looking down, crying`;
				} else if (slave.trust < -20) {
					trustPart = `scared expression, looking down`;
				} else if (slave.trust < 51) {
					trustPart = `looking at viewer`;
					if (!devotionPart) {
						trustPart += `, neutral expression`;
					}
				} else if (slave.trust < 95) {
					trustPart = `looking at viewer, confident, joy`;
				} else {
					trustPart = `looking at viewer, confident, smirk, joy`;
				}
			}

			let expression = [];
			if (devotionPart) {
				expression.push(devotionPart);
			}
			if (trustPart) {
				expression.push(trustPart);
			}

			if (this.helper.isXLBased()) {
				return expression;
			}
			return [`(${expression.join(", ")})`];
		}
	}

	/**
	 * @override
	 */
	negative() {
		const slave = asSlave(this.slave);
		const customPrompt = slave?.custom?.aiPrompts?.expressionNegative;
		if (customPrompt) {
			return [customPrompt];
		}

		if (slave?.fuckdoll !== 0) {
			return [`smile, angry, confident`];
	   } else if (this.slave.fetish === Fetish.MINDBROKEN) {
			return [`smile, angry, looking at viewer, confident`];
		} else {
			let devotionPart;
			if (this.slave.devotion < -50) {
				devotionPart = `smile, loving expression`;
			} else if (this.slave.devotion < -20) {
				devotionPart = `smile`;
			} else if (this.slave.devotion < 51) {
				devotionPart = null;
			} else {
				devotionPart = `angry`;
			}

			let trustPart;
			if (slave) {
				if (slave.trust < -50) {
					trustPart = `looking at viewer, confident`;
				} else if (slave.trust < -20) {
					trustPart = null;
				} else {
					trustPart = `looking away`;
				}
			}

			let expression = [];
			if (devotionPart) {
				expression.push(devotionPart);
			}
			if (trustPart) {
				expression.push(trustPart);
			}
			return expression;
		}
	}

	/**
	 * @override
	 */
	face() {
		return this.positive();
	}
};
