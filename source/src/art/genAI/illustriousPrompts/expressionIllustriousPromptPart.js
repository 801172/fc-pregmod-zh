App.Art.GenAI.Ill.ExpressionPromptPart = class ExpressionPromptPart extends App.Art.GenAI.PromptPart {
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
				return ["expressionless"];
			}
		}
		if (this.slave.fetish === Fetish.MINDBROKEN) {
			return ["mind break, saliva, empty eyes"];
		}

		let prompts = [];

		if (this.slave.devotion < -50) {
			prompts.push(`生气，皱眉`);
		} else if (this.slave.devotion < -20) {
			prompts.push(`angry`);
		} else if (this.slave.devotion < 51) {
			prompts.push("expressionless");
		} else if (!(slave?.assignment === Job.PUBLIC || slave?.assignment === Job.ARCADE || slave?.assignment === Job.CLUB)) {
			if (this.slave.devotion < 95 && this.slave.mouthAccessory === "none") {
				prompts.push(`诱惑的微笑`);
			} else if (this.slave.mouthAccessory === "none") {
				prompts.push(`诱惑的微笑，嘴唇分开，开心`);
			}
		}

		if (slave) {
			// When slave not very devoted, allow crying expression
			// When slave is devoted, crying paired with smile creates a weird expression
			if (this.slave.devotion < 51) {
				if (slave.trust < -90) {
					prompts.push(`害怕，低头，移开视线，哭泣，泪水`);
				} else if (slave.trust < -50) {
					prompts.push(`害怕，低头，避开视线，哭泣`);
				} else if (slave.trust < -20) {
					prompts.push(`害怕，低头，避开视线`);
				} else if (slave.trust < 51) {
					prompts.push("looking down, looking away");
				} else {
					prompts.push("looking at viewer");
				}
			} else {
				if (slave.trust < -20) {
					prompts.push("looking down, looking away");
				} else {
					prompts.push("looking at viewer");
				}
			}
		}

		return prompts;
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

		return [];
	}

	/**
	 * @override
	 */
	face() {
		return this.positive();
	}
};
