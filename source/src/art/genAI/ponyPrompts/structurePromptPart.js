App.Art.GenAI.StructurePromptPart = class StructurePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		// define stance and image composition

		const slave = asSlave(this.slave);
		const customPrompt = slave?.custom?.aiPrompts?.pose;

		const parts = [];

		parts.push('肖像，独照'); // portrait structure prompt may become unnecessary once rest of body part prompts are in?

		if (customPrompt) {
			parts.push(customPrompt);
			return parts.join(', ');
		}

		if (isQuadrupedal(this.slave)) {
			return '四肢着地'; // too hard to do anything else with this stance
		} else if (canStand(this.slave)) {
			parts.push('standing');

			if (slave?.trust < -20) {
				parts.push('避开，低头');
			} else if (slave?.devotion < -20) {
				parts.push('defiant, head up');
			}
		} else {
			parts.push('kneeling');

			if ((slave?.trust < -20) && (slave?.devotion < 51)) {
				parts.push('低头，鞠躬');
			} else if (slave?.devotion > 95) {
				parts.push('从侧面看，抬头');
			}
		}

		if (!hasAnyArms(this.slave)) {
			return parts; // no hand poses for armless amputees
		}

		if (V.arcologies[0] && (V.arcologies[0].FSChattelReligionist > 0) && (slave?.devotion > 95)) {
			parts.push('praying');
		} else if ((slave?.need > 100) && (slave?.fetishKnown === 1) && (slave?.fetishStrength > 60)) {
			switch (slave?.fetish) {
				case "boobs":
					parts.push('抱着胸部');
					break;
				case "pregnancy":
					parts.push('持有腰部');
					break;
				case "cumslut":
					parts.push('闭嘴');
					break;
				case "buttslut":
					parts.push('holding ass');
					break;
				case "dom":
					parts.push('双手叉腰');
					break;
			}
		}

		return parts;
	}
};
