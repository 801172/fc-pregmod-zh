App.Art.GenAI.HairPromptPart = class HairPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.slave.hStyle === "bald" || this.slave.hStyle === "shaved" || this.slave.hLength === 0) {
			return [`bald`];
		}

		const styleObj = App.Medicine.Modification.hairStyles.Normal.find(hs => hs.value === this.slave.hStyle);
		let styleStr = (styleObj?.title || this.slave.hStyle).toLowerCase();
		const stylePostfix = styleStr.startsWith("in") || styleStr === "up";

		const heightVhLength = this.slave.hLength / this.slave.height;
		let hairLength = '';
		if (heightVhLength > 0.9) {
			if (this.helper.isPony()) {
				hairLength = `异常长`;
			} else {
				hairLength = `(非常长:1.2)`;
			}
		} else if (heightVhLength > 0.7) {
			if (this.helper.isPony()) {
				hairLength = `极其长`;
			} else {
				hairLength = `(非常长:1.1)`;
			}
		} else if (heightVhLength >= 0.4) {
			hairLength = `非常长`;
		} else if (heightVhLength >= 0.2) {
			hairLength = `long`;
		} else if (this.slave.hLength >= 15) {
			hairLength = `medium`;
		} else {
			hairLength = `short`;
		}
		const parts = [];
		if (stylePostfix) {
			parts.push(`${hairLength} ${this.slave.hColor} hair ${styleStr}`);
		} else if (this.helper.isXLBased()) {
			parts.push(`${hairLength} ${this.slave.hStyle}头发，${this.slave.hColor}头发`);
		} else {
			parts.push(`${this.slave.hStyle}头发，${hairLength} ${this.slave.hColor}头发`);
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
