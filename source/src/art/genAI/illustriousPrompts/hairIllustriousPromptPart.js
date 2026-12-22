App.Art.GenAI.Ill.HairPromptPart = class HairPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.slave.hStyle === "bald" || this.slave.hStyle === "shaved" || this.slave.hLength === 0) {
			return [`bald`];
		}

		const styleObj = App.Medicine.Modification.hairStyles.Normal.find(hs => hs.value === this.slave.hStyle);
		let styleStr = (styleObj?.title || this.slave.hStyle).toLowerCase();

		const heightVhLength = this.slave.hLength / this.slave.height;
		let hairLength = '';
		if (heightVhLength > 0.75) {
			hairLength = `荒谬地长的头发`;
		} else if (heightVhLength >= 0.5) {
			hairLength = `非常长的头发`;
		} else if (heightVhLength >= 0.2) {
			hairLength = `长发`;
		} else if (this.slave.hLength >= 15) {
			hairLength = `中长发`;
		} else {
			hairLength = `短发`;
		}

		const parts = [hairLength];
		parts.push(`${this.slave.hColor} hair`);

		parts.push(`${styleStr} hair`);

		if (this.slave.hEffect.includes(`undercoloring`) || this.slave.hEffect.includes(`highlights`)) {
			parts.push(`${this.slave.hEffect} hair`); // color is already included in hEffect
		} else if (this.slave.hEffect.includes(`stripes`)) {
			parts.push(`${this.slave.hEffect}在头发中`);
		}

		return parts;
	}

	/**
	 * @override
	 */
	negative() {
		if (this.slave.hStyle === "bald" || this.slave.hStyle === "shaved" || this.slave.hLength === 0) {
			return [`头发，长发，短发`];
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
