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
				return [`张开嘴，紧握拳头`]; // NG proxy for terrified for early adaptation
			} else {
				return [];
			}
		} else if (this.helper.hasLora("Empty Eyes - Drooling v5 - 32dim") && this.slave.fetish === Fetish.MINDBROKEN) {
			return [this.helper.lora("Empty Eyes - Drooling v5 - 32dim", 1, " empty eyes, drooling")];
		} else {
			let devotionPart;
			if (this.slave.devotion < -50) {
				devotionPart = `愤怒的表情，充满憎恨`;
			} else if (this.slave.devotion < -20) {
				devotionPart = `angry`;
			} else if (this.slave.devotion < 51) {
				devotionPart = null;
			} else if (this.slave.devotion < 95) {
				devotionPart = `微笑，浪漫`;
			} else {
				devotionPart = `微笑，咧嘴笑，充满激情的眼神，浪漫`;
			}

			let trustPart;
			if (slave) {
				if (slave.trust < -90) {
					trustPart = `(害怕的表情:1.2)，低头，哭泣，流泪`;
				}
				if (slave.trust < -50) {
					trustPart = `(害怕的表情:1.1)，低头，哭泣`;
				} else if (slave.trust < -20) {
					trustPart = `害怕的表情，低头`;
				} else if (slave.trust < 51) {
					trustPart = `正在查看观众`;
					if (!devotionPart) {
						trustPart += `，中性表情`;
					}
				} else if (slave.trust < 95) {
					trustPart = `看着观众，自信，喜悦`;
				} else {
					trustPart = `看着观众，自信，得意，喜悦`;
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
			return [`微笑，愤怒，自信`];
	   } else if (this.slave.fetish === Fetish.MINDBROKEN) {
			return [`微笑，愤怒，看着观众，自信`];
		} else {
			let devotionPart;
			if (this.slave.devotion < -50) {
				devotionPart = `微笑，爱意表情`;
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
					trustPart = `看着观众，自信`;
				} else if (slave.trust < -20) {
					trustPart = null;
				} else {
					trustPart = `看向别处`;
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
