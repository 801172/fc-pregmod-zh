App.Art.GenAI.WaistPromptPart = class WaistPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.censored) {
			return [];
		}
		if (this.slave.waist > 95) {
			return [`非常宽的腰围`];
		} else if (this.slave.waist > 10) {
			return [`宽腰围`];
		} else if (this.slave.waist > -40) {
			return [];
		} else if (this.slave.waist > -95) {
			return [`细腰`];
		} else {
			return [`(细腰:1.1)`];
		}
	}

	/**
	 * @override
	 */
	negative() {
		if (this.slave.waist > 30) {
			return [`细腰`];
		} else if (this.slave.waist > -30) {
			return [];
		} else if (this.slave.waist > -95) {
			return [`宽腰围`];
		}
	}
};
