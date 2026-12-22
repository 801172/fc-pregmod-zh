App.Art.GenAI.AmputationPromptPart = class AmputationPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let parts = [];
		if (isAmputee(this.slave)) {
			if (!this.helper.isXLBased()) {
				parts.push(this.helper.lora("amputee-000003", 1));
			} else if (this.helper.isPony()) {
				parts.push(this.helper.lora("amputee_XL_pony", 0.75));
			}
			parts.push("amputee arms, amputee legs, amputee limbs, amputee, quadruple amputee");
		}
		return parts;
	}

	/**
	 * @override
	 */
	negative() {
		let parts = [];
		if (isAmputee(this.slave) && this.helper.hasLora("amputee-000003")) {
			// parts.push(); // Space for negative prompt if needed NG
		}
		return parts;
	}
};
