App.Art.GenAI.WeightPromptPart = class WeightPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.helper.isXLOrPony()) {
			if (this.slave.weight < -95) {
				return ['瘦削，骨瘦如柴'];
			} else if (this.slave.weight < -30) {
				return ['skinny'];
			} else if (this.slave.weight < -10) {
				return [`slim`];
			} else if (this.slave.weight < 10) {
				return [];
			} else if (this.slave.weight < 30) {
				return [`curvy`];
			} else if (this.slave.weight < 60) {
				return ['fat'];
			} else if (this.slave.weight < 95) {
				return ['obese'];
			} else {
				return ['肥胖，臃肿'];
			}
		}
		if (this.slave.weight < -95) {
			return [`骨瘦如柴，非常瘦，瘦削`];
		} else if (this.slave.weight < -30) {
			return [`非常瘦，瘦削`];
		} else if (this.slave.weight < -10) {
			return [`slim`];
		} else if (this.slave.weight < 10) {
			return [];
		} else if (this.slave.weight < 30) {
			return [`curvy`];
		} else if (this.slave.weight < 95) {
			return [`丰满，丰腴`];
		} else {
			return [`肥胖的，臃肿的，丰满的`];
		}
	}

	/**
	 * @override
	 */
	negative() {
		const parts = [];
		if (this.helper.isXLOrPony()) {
			if (this.slave.weight < -30) {
				parts.push('fat');
			}
		}
		if (this.slave.weight < -30) {
			parts.push(`丰满，丰腴`);
		} else if (this.slave.weight < 50) {
			// do nothing
		} else {
			parts.push(`瘦的，消瘦的`);
		}
		return parts;
	}

	/**
	 * @override
	 */
	face() {
		return this.positive();
	}
};
