App.Art.GenAI.FakeTitsPromptPart = class FakeTitsPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.censored) {
			return [];
		} else {
			if (this.slave.boobsImplant > 1) {
				return [`假乳房`];
			}
		}
		return [];
	}

	/**
	 * @override
	 */
	negative() {
		if (this.slave.boobsImplant === 0) {
			return [`假乳房`]; // Space for negative prompt if needed NG
		}
		return [];
	}
};
